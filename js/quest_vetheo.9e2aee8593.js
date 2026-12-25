// ===== Nhiệm vụ "Hoạ Sĩ Từng Bước" (vetheo) — vẽ tranh từ hình cơ bản: tô từng hình, đoán hình tiếp theo, vẽ nửa đối xứng =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), one = a => any(a, 1)[0];
  const cir = (x, y, r) => `M${x + r * .71} ${y - r * .71}A${r} ${r} 0 1 0 ${x + r * .72} ${y - r * .7}Z`;
  const box = (x, y, w, h) => `M${x} ${y}V${y + h}H${x + w}V${y}H${x}Z`;
  const SH = {
    tron: { t: 'hình tròn', d: cir(50, 50, 32), why: 'Hình tròn thì cong đều, không có góc.' }, vuong: { t: 'hình vuông', d: box(20, 20, 60, 60), why: 'Hình vuông có bốn cạnh bằng nhau.' },
    tam: { t: 'hình tam giác', d: 'M50 16L16 82H84Z', why: 'Hình tam giác có ba cạnh, ba góc.' }, nhat: { t: 'hình chữ nhật', d: box(10, 28, 80, 44), why: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.' },
    thang: { t: 'nét thẳng' }, cong: { t: 'nét cong' }, cham: { t: 'dấu chấm' },
  };
  // tranh: các phần theo thứ tự vẽ { s: hình, d: nét, f: màu tô, t: phần của tranh }
  const PIC = {
    nha: { t: 'ngôi nhà', parts: [{ s: 'vuong', d: box(26, 42, 48, 48), f: '#ffd98a', t: 'thân nhà' }, { s: 'tam', d: 'M50 10L16 42H84Z', f: '#ff7a5c', t: 'mái nhà' }, { s: 'nhat', d: box(42, 62, 16, 28), f: '#9a6238', t: 'cửa ra vào' }, { s: 'tron', d: cir(86, 14, 9), f: '#ffd23f', t: 'mặt trời' }, { s: 'thang', d: 'M6 91H94', t: 'mặt đất' }] },
    kem: { t: 'cây kem', parts: [{ s: 'tam', d: 'M30 48L50 94L70 48Z', f: '#e8b06a', t: 'ốc quế' }, { s: 'tron', d: cir(50, 34, 19), f: '#ffb3d1', t: 'viên kem' }, { s: 'tron', d: cir(50, 9, 6.5), f: '#ff5c6c', t: 'quả anh đào' }, { s: 'thang', d: 'M58 52L42 72', t: 'vân bánh' }, { s: 'cong', d: 'M38 34Q50 48 62 34', t: 'miệng cười' }] },
    ca: { t: 'con cá', parts: [{ s: 'tron', d: cir(44, 54, 27), f: '#ffb347', t: 'thân cá' }, { s: 'tam', d: 'M70 54L94 34V74Z', f: '#ff7a5c', t: 'đuôi cá' }, { s: 'cham', d: 'M32 47v.1', t: 'mắt cá' }, { s: 'cong', d: 'M26 62Q34 70 42 62', t: 'miệng cá' }, { s: 'tron', d: cir(14, 18, 8), f: '#bfe9ff', t: 'bong bóng' }] },
    robot: { t: 'con robot', parts: [{ s: 'vuong', d: box(33, 12, 34, 30), f: '#a9d6ff', t: 'đầu robot', no: 'nhat' }, { s: 'nhat', d: box(22, 46, 56, 32), f: '#3f8fff', t: 'thân robot', no: 'vuong' }, { s: 'tron', d: cir(34, 86, 9), f: '#ffd23f', t: 'bánh xe trái' }, { s: 'tron', d: cir(66, 86, 9), f: '#ffd23f', t: 'bánh xe phải' }, { s: 'cham', d: 'M43 26v.1', t: 'mắt trái' }, { s: 'cham', d: 'M57 26v.1', t: 'mắt phải' }], ask: [1, 2, 3] },
    tenlua: { t: 'tên lửa', parts: [{ s: 'nhat', d: box(36, 32, 28, 46), f: '#e8ecf6', t: 'thân tên lửa', no: 'vuong' }, { s: 'tam', d: 'M50 6L36 32H64Z', f: '#ff5c6c', t: 'mũi tên lửa' }, { s: 'tron', d: cir(50, 50, 8.5), f: '#7fd3ff', t: 'cửa sổ' }, { s: 'tam', d: 'M36 58L16 82H36Z', f: '#ff9a3d', t: 'cánh trái' }, { s: 'tam', d: 'M64 58L84 82H64Z', f: '#ff9a3d', t: 'cánh phải' }], ask: [1, 2, 3] },
    oto: { t: 'ô tô tải', parts: [{ s: 'nhat', d: box(6, 32, 56, 38), f: '#4fc46a', t: 'thùng xe', no: 'vuong' }, { s: 'vuong', d: box(64, 42, 28, 28), f: '#ff5c6c', t: 'đầu xe', no: 'nhat' }, { s: 'tron', d: cir(24, 76, 10), f: '#6b6485', t: 'bánh sau' }, { s: 'tron', d: cir(76, 76, 10), f: '#6b6485', t: 'bánh trước' }], ask: [0, 1, 2] },
  };
  // nửa trái của hình đối xứng, nét đi từ trên xuống; chỉ dùng toạ độ tuyệt đối để lật được
  const SYM = {
    tim: { t: 'trái tim', f: '#ff7a9c', d: 'M50 28Q42 8 26 11Q8 16 11 38Q16 62 50 90' }, thong: { t: 'cây thông', f: '#4fc46a', d: 'M50 8L26 38L39 38L18 64L33 64L10 90L50 90' },
    mat: { t: 'mặt robot', f: '#a9d6ff', d: 'M50 16L22 16L22 36L10 36L10 58L22 58L22 82L50 82' }, buom: { t: 'con bướm', f: '#c9a3ff', d: 'M50 34Q36 6 16 14Q2 26 24 48Q6 60 18 78Q34 90 50 60' },
    lau: { t: 'lâu đài', f: '#ffd98a', d: 'M50 26L36 26L36 40L28 40L28 14L10 14L10 90L50 90' }, ly: { t: 'cái ly', f: '#bfe9ff', d: 'M50 10L20 10L28 54L45 60L45 82L26 90L50 90' },
  };
  const flip = d => d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${100 - x} ${y}`), move = d => d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${+x + 48} ${y}`);
  const P = {
    dot: 'Con bắt đầu từ chấm xanh.', next: 'Con chọn hình nào để vẽ?', half: 'Hình này mới có một nửa.', which: 'Nửa nào ghép vào thì vừa?', draw: 'Bây giờ con vẽ nửa còn lại nhé.', fold: 'Gấp đôi lại thì hai nửa phải trùng nhau.', same: 'Nửa này quay cùng chiều, nên không trùng.', other: 'Nửa này là của hình khác.',
    match: 'Hai nửa giống nhau, quay ngược chiều nhau.', yes: 'Vẽ đẹp lắm!', end: 'Tranh của con đẹp như hoạ sĩ vẽ! Con treo lên tường nhé!',
  };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const what = p => `Mình vẽ ${PIC[p].t} nhé.`, step = p => `Vẽ ${SH[p.s].t} làm ${p.t}.`, need = p => `Mình cần vẽ ${p.t}.`, is = p => `${cap(p.t)} là ${SH[p.s].t}.`, chose = s => `Con chọn ${SH[s].t}.`, done = t => `${cap(t)} xong rồi!`;
  const shape = (p, op = 1) => p.s === 'cham' ? `<path d="${p.d}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` : `<path d="${p.d}" fill="${p.f || 'none'}" opacity="${op}" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  const AXIS = `<path d="M50 2V98" stroke="#ff9a3d" stroke-width="1.2" stroke-dasharray="4 3"/>`;

  function rounds(c, lv) {
    const paper = inner => { const b = G.el('div', 'XK-paper', `<svg viewBox="0 0 100 100">${inner}</svg>`); b.style.cssText = 'width:330px;height:330px'; return b; };
    // tô phần thứ i của tranh; order: thứ tự các phần đã có trước
    const tr = (id, i, have) => () => {
      const pic = PIC[id], p = pic.parts[i], before = have.map(k => shape(pic.parts[k])).join('');
      return X.trace(c, {
        key: `${id}-${i}`, label: `Vẽ ${p.t} (${SH[p.s].t})`, skill: 've.hinh', strokes: [p.d], color: K, width: 4, under: k => before + (k ? shape(p) : ''),
        ask: async r => { if (!i && !r && lv === 1) await c.say(what(id)); await c.say(step(p)); if (!i || r) await c.say(P.dot); },
        after: async svg => { if (have.length === pic.parts.length - 1) { svg.classList.add('VT-joy'); await c.say(done(pic.t)); } else await c.nap(200); },
      });
    };
    const ch = (id, i, have, first) => () => {
      const pic = PIC[id], p = pic.parts[i], hole = `<path d="${p.d}" fill="#fff6cf" stroke="#ff9a3d" stroke-width="0"/><text x="${mid(p.d)[0]}" y="${mid(p.d)[1] + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#ff9a3d">?</text>`;
      const bads = G.shuffle(['tron', 'vuong', 'tam', 'nhat'].filter(s => s !== p.s && s !== p.no)).slice(0, 2), sc = paper(have.map(k => shape(pic.parts[k])).join('') + hole);
      return c.choice({
        key: `chon-${id}-${i}`, label: `${cap(p.t)} là hình gì`, skill: 've.hinh', scene: sc,
        options: [p.s, ...bads].map(s => ({ s, ok: s === p.s, cls: 'pic', html: `<span class="K3-p"><svg viewBox="0 0 100 100"><path d="${SH[s].d}" fill="${p.f}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></svg></span>` })),
        ask: async () => { if (first) await c.say(what(id)); await c.say(need(p)); await c.say(P.next); },
        explain: async o => { await c.say(chose(o.s)); await c.say(SH[o.s].why); await c.say(is(p)); },
        brief: () => c.say(is(p)), after: () => c.say(is(p)),
      });
    };
    const mid = d => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const n = e.getTotalLength(); let x = 0, y = 0; for (let k = 0; k < 24; k++) { const q = e.getPointAtLength(n * k / 24); x += q.x / 24; y += q.y / 24; } return [x, y]; };
    const symC = (k, o) => () => {
      const s = SYM[k], left = `<path d="${s.d}" fill="${s.f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`, sc = paper(left + AXIS + '<g></g>'), g = sc.querySelector('g');
      const D = { ok: flip(s.d), same: move(s.d), other: flip(SYM[o].d) }, put = d => { g.innerHTML = `<path d="${d}" fill="${s.f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`; };
      return c.choice({
        key: 'nua-' + k, label: `Nửa còn lại của ${s.t}`, skill: 've.doixung', scene: sc,
        options: ['ok', 'same', 'other'].map(w => ({ w, ok: w === 'ok', cls: 'pic', html: `<span class="K3-p"><svg viewBox="44 0 60 100"><path d="${D[w]}" fill="${s.f}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></span>` })),
        ask: () => c.say([P.half, P.which]),
        explain: async x => { put(D[x.w]); await c.say(P[x.w]); await c.say(P.fold); g.innerHTML = ''; },
        brief: () => c.say(P.fold), after: async () => { put(D.ok); await c.say(P.match); },
      });
    };
    const symT = k => () => { const s = SYM[k], h = d => `<path d="${d}" fill="${s.f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`; return X.trace(c, { key: 've-' + k, label: `Vẽ nửa còn lại của ${s.t}`, skill: 've.doixung', mode: 'dots', color: K, width: 4, back: AXIS, strokes: [flip(s.d)], under: n => h(s.d) + (n ? h(flip(s.d)) : ''), ask: () => c.say(P.draw), after: async svg => { svg.classList.add('VT-joy'); await c.say(done(s.t)); } }); };
    if (lv === 1) { const id = one(['nha', 'kem', 'ca']); return PIC[id].parts.map((_, i) => tr(id, i, [...Array(i).keys()])); }
    if (lv === 2) {
      const id = one(['robot', 'tenlua', 'oto']), all = PIC[id].parts.map((_, i) => i), have = all.filter(i => !PIC[id].ask.includes(i)), out = [];
      PIC[id].ask.forEach((i, n) => { out.push(ch(id, i, [...have], !n), tr(id, i, [...have])); have.push(i); }); return out;
    }
    const ks = any(Object.keys(SYM), 4); return [0, 1, 2].flatMap(i => [symC(ks[i], ks[i + 1]), symT(ks[i])]);
  }
  const parts = Object.values(PIC).flatMap(p => p.parts);
  G.Q.add({
    id: 'vetheo', kid: 'bum', area: 've', skill: 've.hinh', trains: ['toan.hinh'],
    title: 'Hoạ Sĩ Từng Bước', icon: '🖼️', who: '👩‍🎨',
    story: h => `${h} ơi, tường phòng tranh còn trống. Con vẽ giúp cô nhé!`,
    goals: ['Mình vẽ tranh, mỗi lần một hình thôi.', 'Con đoán xem vẽ tiếp hình nào nhé.', 'Thử thách đây! Mình vẽ nửa còn lại nhé.'],
    end: P.end, bg: X.BG.ve, rounds,
    css: X.CSS + '.q_vetheo3 .K3-card.pic .K3-p{width:176px;height:176px}.VT-joy{animation:VT-joy .4s 4 alternate ease-in-out}@keyframes VT-joy{to{transform:scale(1.06) rotate(2deg)}}',
    lines: () => [...Object.values(P), ...X.lines(), ...Object.keys(PIC).flatMap(k => [what(k), done(PIC[k].t)]), ...Object.values(SYM).map(s => done(s.t)), ...parts.flatMap(p => [step(p), need(p), is(p)]), ...['tron', 'vuong', 'tam', 'nhat'].flatMap(s => [chose(s), SH[s].why])],
  });
})();


// ===== Nhiệm vụ "Biển Số Nhà" (vietso): viết chữ số đúng chiều nét, nhận số viết ngược, nghe và ghép số đến 20, số liền trước, liền sau, đếm lùi =====
(function () {
  const X = G.XK, K = X.K, N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);
  G.learn.SKILLS['so.vietso'] = 'Đọc, viết số đến 20, liền trước, liền sau';
  // nét viết theo đúng thứ tự, khung 100x110
  const D = [
    ['M52 12C22 12 24 94 50 94C76 94 78 12 52 12'], ['M34 36L56 12V94'], ['M29 34A21 21 0 0 1 71 33Q70 52 28 94H74'], ['M29 26A21 19 0 1 1 47 50A23 22 0 1 1 26 78'],
    ['M54 12L22 68H80', 'M62 44V94'], ['M34 14H70', 'M34 14L32 48Q74 34 74 68Q72 94 48 94Q32 94 26 82'], ['M66 13Q30 30 28 68A22 24 0 1 0 72 70A22 22 0 0 0 31 62'],
    ['M28 14H74L44 94', 'M38 54H70'], ['M66 28C62 8 32 8 32 30C32 52 72 48 72 72C72 100 28 100 28 72C28 50 68 50 66 28'], ['M71 32A21 22 0 1 0 71 35V68Q70 94 50 94Q36 94 29 84'],
  ];
  const HOW = ['Số không là một vòng cong kín.', 'Số một hất lên rồi kéo thẳng xuống.', 'Số hai cong ở trên, gạch ngang ở dưới.', 'Số ba có hai nét cong.', 'Số bốn kéo xiên, sang ngang, rồi kẻ dọc.', 'Số năm gạch ngang, kéo xuống, rồi vòng cong.', 'Số sáu kéo cong xuống rồi khép vòng.', 'Số bảy gạch ngang, kéo xiên, rồi gạch giữa.', 'Số tám lượn như hai vòng tròn.', 'Số chín vòng tròn trước, rồi kéo xuống.'];
  // dời nét sang phải để viết số có hai chữ số
  const shift = (d, dx) => d.replace(/([MLHVQCA])([^MLHVQCA]*)/g, (_, k, s) => { const v = s.match(/-?[\d.]+/g).map(Number), m = v.map((x, i) => k === 'V' ? x : k === 'H' ? x + dx : k === 'A' ? (i % 7 === 5 ? x + dx : x) : i % 2 ? x : x + dx); return k + m.join(' '); });
  const strokes = n => String(n).split('').flatMap((k, i) => D[k].map(d => shift(d, i * 60)));
  const wide = n => String(n).length * 60 + 40;
  const ink = (n, col = K, w = 9) => strokes(n).map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const face = (n, h, flip, col) => `<svg class="VT-n" viewBox="0 0 ${wide(n)} 106" style="height:${h}px;width:${h * wide(n) / 106}px${flip ? ';transform:scaleX(-1)' : ''}">${ink(n, col)}</svg>`;
  // nhà có biển số; n null là biển trống, '?' là dấu hỏi
  const HUE = ['#ffb3a7', '#ffe08a', '#a9e0b0', '#a9d6ff', '#d9c2ff', '#ffc9e3'], ROOF = ['#e2584b', '#e08a2c', '#3f9c57', '#3f7fd0', '#8457c9', '#d65a98'];
  function house(n, i, o = {}) {
    const st = `stroke="${K}" stroke-width="5" stroke-linejoin="round"`, k = i % 6, w = n == null || n === '?' ? 0 : wide(n), s = .62;
    const dots = o.dots ? Array.from({ length: o.dots }, (_, j) => `<circle cx="${40 + (j % 5) * 25}" cy="${166 + Math.floor(j / 5) * 24}" r="9" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`).join('') : `<rect x="28" y="160" width="32" height="32" rx="5" fill="#e8f6ff" ${st}/><rect x="120" y="160" width="32" height="32" rx="5" fill="#e8f6ff" ${st}/><path d="M74 214V174a16 16 0 0 1 32 0v40z" fill="${ROOF[k]}" ${st}/>`;
    return `<svg viewBox="0 0 180 220"><path d="M14 66h152v148H14z" fill="${HUE[k]}" ${st}/><path d="M4 66L34 12H146L176 66Z" fill="${ROOF[k]}" ${st}/><rect x="36" y="74" width="108" height="74" rx="12" fill="#fff" ${st} ${o.hot ? 'class="VT-hot"' : ''}/>${n === '?' ? `<text x="90" y="133" text-anchor="middle" font-size="62" font-weight="900" fill="${o.hot ? '#e2403a' : '#a79cc0'}">?</text>` : w ? `<g class="VT-pl"><g transform="translate(${90 - w * s / 2} 78) scale(${s})">${ink(n)}</g></g>` : ''}${dots}</svg>`;
  }
  const P = {
    two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', write: 'Con viết biển số này nhé.', nice: 'Biển số đẹp lắm!',
    right: 'Biển nào viết đúng số này?', flip: 'Số này quay mặt nhầm bên rồi.', find: 'Con tìm hai biển số viết ngược nhé.', good: 'Biển này viết đúng rồi.', turned: 'Quay lại là đúng rồi!',
    mail: 'Thư này gửi đến nhà số mấy? Con nghe nhé.', hear: 'Con nghe kĩ từng tiếng nhé.', join: 'Con ghép biển số này nhé.', rev: 'Chữ số chỉ chục đứng trước nhé.', up: 'Con xếp số từ bé đến lớn nhé.', least: 'Trong các số còn lại, số nào bé nhất?',
    down: 'Con đếm lùi, xếp số từ lớn đến bé nhé.', most: 'Trong các số còn lại, số nào lớn nhất?', after: 'Liền sau là thêm một.', before: 'Liền trước là bớt một.', swap: 'Biển nào viết đổi chỗ hai chữ số?', street: 'Nhà ở phố này đánh số liền nhau.',
    row: 'Nhà có dấu hỏi đỏ là số mấy?', rowUp: 'Con đếm tiếp từng nhà nhé.', rowDown: 'Phố này đếm lùi. Con bớt một ở mỗi nhà.', secret: 'Số bí mật là số nào?', both: 'Số phải đúng cả hai manh mối.', equal: 'Con so số này với từng manh mối nhé.',
    end: 'Nhà nào cũng có biển số đẹp! Bác đưa thư cảm ơn con!',
  };
  const num = n => `Số ${N[n]}.`, gom = n => n === 20 ? 'Hai mươi là hai chục.' : n === 10 ? 'Mười là một chục.' : `${cap(N[n])} là một chục và ${N[n - 10]} đơn vị.`;
  const askS = n => `Số liền sau của ${N[n]} là số mấy?`, askT = n => `Số liền trước của ${N[n]} là số mấy?`, whyS = n => `Con biết vì ${N[n]} thêm một là ${N[n + 1]}.`, whyT = n => `Con biết vì ${N[n]} bớt một là ${N[n - 1]}.`;
  const big = n => `Số bí mật lớn hơn ${N[n]}.`, small = n => `Số bí mật bé hơn ${N[n]}.`;
  const LS = [11, 12, 13, 14, 16, 18], LT = [10, 13, 15, 16, 18, 20], CLUE = [[12, 16], [14, 18], [11, 15], [15, 19]], FLIP = [2, 3, 5, 6, 7, 9];
  const NEAR = { 12: [20, 2], 20: [12, 10], 15: [5, 14], 14: [4, 15], 13: [3, 12], 19: [9, 16], 17: [7, 11] };

  const CSS = X.CSS + `
.q_vietso3 .VT-n{overflow:visible;display:block;transition:transform .6s}
.q_vietso3 .K3-card.VT-c{min-width:0;width:210px;height:172px;padding:0}
.q_vietso3 .K3-card.VT-s{min-width:0;width:136px;height:136px;padding:0}
.q_vietso3 .K3-card.pic{width:220px;height:260px}.q_vietso3 .K3-card.pic .K3-p{width:196px;height:236px}
.VT-r{display:flex;gap:10px;align-items:flex-end;justify-content:center}
.VT-h{width:150px;height:184px;background:none;border:0;padding:0;display:block;border-radius:20px}.VT-h svg{width:100%;height:100%;overflow:visible}
.VT-r.few .VT-h{width:220px;height:269px}
.VT-g{display:grid;grid-template-columns:repeat(3,200px);gap:16px 24px}
.VT-g .VT-h{width:200px;height:244px}
.VT-pl{transition:transform .6s;transform-box:fill-box;transform-origin:center}.VT-pl.flip{transform:scaleX(-1)}
.VT-hot{fill:#fff1a8}
.VT-plate{display:flex;gap:12px;background:#3f7fd0;border:7px solid ${K};border-radius:34px;padding:20px 26px;box-shadow:0 9px 0 ${K}}
.VT-sl{width:144px;height:176px;border-radius:22px;border:5px dashed ${K};background:#fff;display:flex;align-items:center;justify-content:center;padding:0}
.VT-tl{display:flex;gap:22px}.VT-tl button{width:128px;height:136px;border-radius:26px;border:6px solid ${K};background:#ffe8a3;box-shadow:0 8px 0 ${K};display:flex;align-items:center;justify-content:center;padding:0}
.VT-tl button.used{opacity:.2}
.VT-env{font-size:150px;line-height:1.1;transition:transform .7s ease-in}
.VT-clue{display:flex;gap:28px}.VT-clue .K3-panel{gap:12px;padding:20px 30px}.VT-q{font-size:110px;line-height:1;color:#e2403a}.VT-m{font-size:90px;line-height:1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeeff"/><g fill="#fff"><ellipse cx="190" cy="180" rx="80" ry="28"/><ellipse cx="236" cy="158" rx="46" ry="30"/><ellipse cx="1130" cy="400" rx="80" ry="26"/></g><g fill="#a8d5ea">${[0, 150, 1000, 1140].map((x, i) => `<path d="M${x} 620V${430 + i % 2 * 50}l70-60 70 60V620z"/>`).join('')}</g><path d="M0 610H1280V800H0Z" fill="#9bd67f"/><path d="M0 690H1280V800H0Z" fill="#8f94a8"/><path d="M0 690H1280" stroke="${K}" stroke-width="5"/><path d="M20 750H1280" stroke="#fff" stroke-width="9" stroke-dasharray="70 50"/></svg>`;

  function rounds(c, lv) {
    const col = () => one(['#3f8fff', '#e2505f', '#8457c9', '#2f9c55']);
    const line = w => `<path d="M0 94H${w}" stroke="#bcd9f5" stroke-width="1.4"/><path d="M0 12H${w}" stroke="#e4eefa" stroke-width="1.4"/>`;
    const card = n => ({ n, cls: 'VT-c', html: face(n, 116) }), hcard = (n, i) => ({ n, cls: 'pic', html: `<span class="K3-p">${house(n, i)}</span>` });
    const row = (list, few) => { const r = G.el('div', 'VT-r' + (few ? ' few' : '')); list.forEach(([n, o], i) => r.append(G.el('div', 'VT-h', house(n, i + (list.length > 3 ? 0 : 2), o)))); return r; };

    const viet = (n, mode) => () => X.trace(c, { key: 'viet-' + n, label: `Viết số ${n}`, w: wide(n), h: 106, px: n > 9 ? 400 : 560, back: line(wide(n)), strokes: strokes(n), mode, width: 8, color: col(), ask: async () => { await c.say([P.write, num(n)]); await c.say(mode === 'ends' ? P.two : HOW[n]); }, after: () => c.say([num(n), P.nice]) });
    // biển viết đúng và biển viết ngược (nhà có n bóng đèn làm gợi ý)
    const nguoc = n => () => {
      const sc = row([[null, { dots: n }]], 1);
      return c.choice({
        key: 'nguoc-' + n, label: `Chọn số ${n} viết đúng chiều`, scene: sc, options: [0, 1].map(f => ({ ok: !f, cls: 'VT-c', html: face(n, 116, f) })), ask: () => c.say([num(n), P.right]),
        explain: async (o, el) => { await c.lit(el, P.flip); await c.say(HOW[n]); }, brief: () => c.say(HOW[n]), after: async () => { sc.firstChild.innerHTML = house(n, 2, { dots: n }); await c.say(num(n)); },
      });
    };
    const tim = () => {
      const g = G.el('div', 'VT-g'), T = any(FLIP, 6).map((n, i) => { const el = G.el('button', 'VT-h', house(n, i)); if (i < 2) el.querySelector('.VT-pl').classList.add('flip'); return { n, ok: i < 2, el }; }), mix = () => G.shuffle([...T]).forEach(t => g.append(t.el)); mix();
      return c.tap({ key: 'tim-nguoc', label: 'Tìm hai biển số viết ngược', scene: g, targets: T, reshuffle: mix, ask: () => c.say(P.find), explain: t => c.lit(t.el, [num(t.n), P.good]), brief: () => c.say(P.flip), found: async t => { t.el.querySelector('.VT-pl').classList.remove('flip'); await c.say(P.turned); }, after: () => c.say(P.nice) });
    };
    // nghe số rồi đưa thư tới đúng nhà
    const nghe = (n, bads) => () => {
      const env = G.el('div', 'VT-env', '✉️');
      return c.choice({
        key: 'nghe-' + n, label: `Nghe số ${n}, chọn đúng nhà`, scene: env, options: [n, ...bads].map((x, i) => ({ ...hcard(x, i * 2 + n), ok: !i })), ask: () => c.say([P.mail, num(n)]),
        explain: async (o, el) => { await c.lit(el, num(o.n)); await c.say(n > 9 ? [P.hear, gom(n)] : [P.hear, num(n)]); }, brief: () => c.say(n > 9 ? gom(n) : num(n)),
        after: async el => { const a = env.getBoundingClientRect(), b = el.getBoundingClientRect(); env.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.4)`; await c.nap(750); await c.say(n > 9 ? gom(n) : num(n)); },
      });
    };
    // ghép hai chữ số thành biển; q: câu hỏi, why: câu nói sau khi đúng
    const ghep = (n, key, label, q, why, top) => () => {
      const k = n - 10, ex = any([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== 1 && x !== k && Math.abs(x - k) <= 2), 2); let v = [], S = [], T = [];
      const show = () => { S.forEach((s, i) => { s.innerHTML = v[i] == null ? '' : face(T[v[i]].n, 146, 0, '#2f6fe0'); }); T.forEach((t, i) => t.el.classList.toggle('used', v.includes(i))); };
      const put = l => { v = l.map(x => T.findIndex(t => t.n === x)); show(); };
      return c.make({
        key, label,
        build(host, api) {
          const pl = G.el('div', 'VT-plate'), tl = G.el('div', 'VT-tl');
          S = [0, 1].map(i => { const s = G.el('button', 'VT-sl'); s.setAttribute('aria-label', 'Ô chữ số'); pl.append(s); return api.on(s, () => { v.splice(i, 1); show(); }); });
          T = G.shuffle([1, k, ...ex]).map((x, i) => { const el = G.el('button', '', face(x, 96)); tl.append(el); api.on(el, () => { if (v.includes(i)) v.splice(v.indexOf(i), 1); else if (v.length < 2) v.push(i); show(); }); return { n: x, el }; });
          if (top) { const r = G.el('div', 'VT-r'); r.append(pl); r[top.left ? 'prepend' : 'append'](G.el('div', 'VT-h', house(top.n, 3))); host.append(r, tl); } else host.append(pl, tl);
        },
        ready: () => v.length === 2, check: () => { const [a, b] = v.map(i => T[i].n); return a === 1 && b === k ? true : a === k && b === 1 ? 'rev' : 'gom'; },
        reset: () => put([]), wrong: () => put([k, 1]), async solve(fast) { put([1]); if (!fast) { G.sfx('pop'); await c.nap(600); } put([1, k]); if (!fast) { G.sfx('pop'); await c.nap(400); } },
        ask: () => c.say(q), explain: r => c.say(r === 'rev' ? (top ? P.rev : [P.rev, gom(n)]) : top ? (top.left ? P.after : P.before) : gom(n)), brief: () => c.say(gom(n)), after: () => c.say(why),
      });
    };
    const lien = (n, s) => () => {
      const ok = n + s, bads = [n - s, ok + s, n + 3 * s].filter(x => x > 0 && x <= 20 && x !== ok).slice(0, 2), known = [n, {}], sc = row(s > 0 ? [known, ['?', { hot: 1 }]] : [['?', { hot: 1 }], known], 1), hole = sc.children[s > 0 ? 1 : 0], q = s > 0 ? askS(n) : askT(n), why = s > 0 ? whyS(n) : whyT(n), rule = s > 0 ? P.after : P.before;
      return c.choice({ key: `${s > 0 ? 'sau' : 'truoc'}-${n}`, label: `Số liền ${s > 0 ? 'sau' : 'trước'} của ${n}`, scene: sc, options: [ok, ...bads].map((x, i) => ({ ...card(x), ok: !i })), ask: () => c.say(q), explain: async o => { await c.say(num(o.n)); await c.lit(hole, rule); }, brief: () => c.say(why), after: async () => { hole.innerHTML = house(ok, s > 0 ? 3 : 2); G.sfx('pop'); await c.say(why); } });
    };
    const xep = (list, dn) => () => { const l = [...list].sort((a, b) => dn ? b - a : a - b), w = l.length > 4 ? 128 : 148; return c.order({ key: `${dn ? 'lui' : 'xep'}-${l.join('-')}`, label: `${dn ? 'Đếm lùi' : 'Xếp từ bé đến lớn'}: ${l.join(', ')}`, slots: l.map(() => ''), slotSize: [w, w], items: l.map((n, pos) => ({ n, pos, cls: 'VT-s', html: face(n, 88) })), ask: () => c.say(dn ? P.down : P.up), explain: it => c.say([num(it.n), dn ? P.most : P.least]), brief: (it, pos) => c.say(num(l[pos])), placed: it => c.say(num(it.n)), after: () => c.say(P.nice) }); };
    // phố số liền nhau, một biển bị đổi chỗ hai chữ số
    const doicho = () => {
      const s = one([12, 13, 14, 15]), bad = s + one([1, 2, 3]), r = G.el('div', 'VT-r'), T = Array.from({ length: 5 }, (_, i) => { const n = s + i, ok = n === bad, el = G.el('button', 'VT-h', house(ok ? (n % 10) * 10 + 1 : n, i)); r.append(el); return { n, i, ok, el }; });
      return c.tap({ key: 'doi-' + bad, label: `Tìm biển ${bad} viết nhầm thành ${bad % 10}1`, scene: r, targets: T, ask: () => c.say([P.street, P.swap]), explain: t => c.lit(t.el, [num(t.n), P.good]), brief: () => c.say([P.street, P.rowUp]), found: async t => { t.el.innerHTML = house(t.n, t.i); await c.say([num(t.n), gom(t.n)]); } });
    };
    const day = s => () => {
      const a = s > 0 ? one([11, 12, 13, 14, 15]) : one([20, 19, 18, 17, 16]), hot = one([1, 2]), ok = a + s * hot, sc = row([0, 1, 2, 3].map(i => i === 1 || i === 2 ? ['?', { hot: i === hot }] : [a + s * i, {}])), bads = [a + s * (3 - hot), a - s, a + s * 4].filter(x => x > 0 && x <= 20).slice(0, 2);
      return c.choice({ key: `day-${a}-${s > 0 ? 'tien' : 'lui'}-${hot}`, label: `Dãy ${[0, 1, 2, 3].map(i => i === hot ? '?' : i === 3 - hot ? '_' : a + s * i).join(', ')}`, scene: sc, options: [ok, ...bads].map((x, i) => ({ ...card(x), ok: !i })), ask: () => c.say(P.row), explain: async o => { await c.say(num(o.n)); await c.say(s > 0 ? P.rowUp : P.rowDown); for (let i = 0; i <= hot; i++) await c.lit(sc.children[i], i < hot ? num(a + s * i) : ''); }, brief: () => c.say(num(ok)), after: async () => { for (let i = 0; i < 4; i++) { sc.children[i].innerHTML = house(a + s * i, i); await c.lit(sc.children[i], num(a + s * i)); } } });
    };
    const mat = ([a, b]) => () => {
      const ok = a + one([1, 2, 3]), box = G.el('div', 'VT-clue'), p = [[a, '&gt;'], [b, '&lt;']].map(([x, m]) => { const e = G.el('div', 'K3-panel', `<span class="VT-q">?</span><span class="VT-m">${m}</span>${face(x, 110)}`); box.append(e); return e; });
      return c.choice({ key: `mat-${a}-${b}`, label: `Số lớn hơn ${a}, bé hơn ${b}`, scene: box, options: [ok, one([a, a - 1]), one([b, b + 1])].map((x, i) => ({ ...hcard(x, i + a), ok: !i })), ask: async () => { await c.lit(p[0], big(a)); await c.lit(p[1], small(b)); await c.say(P.secret); }, explain: async o => { await c.say([num(o.n), P.equal]); await (o.n <= a ? c.lit(p[0], big(a)) : c.lit(p[1], small(b))); }, brief: () => c.say(P.both), after: () => c.say([num(ok), P.both]) });
    };

    if (lv === 1) { const [p, q, r] = any(FLIP, 3), n = one([4, 5, 6, 7]); return [viet(p, 'full'), nguoc(q), xep(any([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4)), viet(one([r, 4, 8]), 'full'), nghe(n, [n - 3, n + 3])]; }
    if (lv === 2) { const [g, h] = any([12, 13, 14, 15, 17, 19], 2), e = one([12, 20, 15, 14, 13].filter(x => x !== g)), w = one([12, 13, 15, 16, 17, 19]); return [ghep(g, 'ghep-' + g, `Ghép số ${g}`, [P.join, num(g)], gom(g)), nghe(e, NEAR[e]), one([tim, xep(any([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 4))]), lien(one(LS), 1), lien(one(LT), -1), viet(w, 'ends')]; }
    const [u, v] = any(CLUE, 2), s = one([1, -1]), n = one(s > 0 ? [12, 13, 14, 16, 18] : [13, 15, 16, 18, 20]), t = one([20, 19, 18, 17]);
    return [mat(u), doicho, ghep(n + s, `ghep-${s > 0 ? 'sau' : 'truoc'}-${n}`, `Ghép số liền ${s > 0 ? 'sau' : 'trước'} của ${n}`, s > 0 ? askS(n) : askT(n), s > 0 ? whyS(n) : whyT(n), { n, left: s > 0 }), day(one([1, -1])), xep([0, 1, 2, 3, 4].map(i => t - i), 1), mat(v)];
  }

  G.Q.add({
    id: 'vietso', fresh: true, area: 'so', skill: 'so.vietso', trains: ['so.sosanh', 'so.chuc', 'so.tia'],
    title: 'Biển Số Nhà', icon: '🏘️', who: '📮',
    story: h => `${h} ơi, biển số nhà rơi hết rồi! Bác đưa thư không tìm được nhà.`,
    goals: ['Mình viết biển số thật đúng nhé.', 'Mình ghép số và tìm nhà bên cạnh nhé.', 'Thử thách khó đây! Mình tìm số bí mật nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...X.lines(), ...N.slice(1, 21).map((_, i) => num(i + 1)), ...[2, 3, 4, 5, 6, 7, 8, 9].map(i => HOW[i]), ...[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(gom), ...LS.flatMap(n => [askS(n), whyS(n)]), ...LT.flatMap(n => [askT(n), whyT(n)]), ...CLUE.flatMap(([a, b]) => [big(a), small(b)])],
  });
})();


// ===== Nhiệm vụ "Bút Chì Đánh Thức Tranh" (viettu): tô cả từ ngắn trên dòng kẻ, chữ cao, chữ thấp, chữ có đuôi, chỗ đặt bút, dấu viết sau cùng =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  G.learn.SKILLS['tv.viettu'] = 'Viết từ ngắn: đúng nét, đúng dòng, đúng dấu';
  // Khung chữ: một ô li cao 20. Dòng đỏ (chân chữ) y = 104, chữ thấp tới 64, chữ cao tới 4, đuôi chữ tới 164. x: [mép vào, mép ra] để nối chữ.
  const OV = 'M58 71C46 56 26 64 26 84C26 110 62 110 62 84C62 78 61 74 58 71', MOC = 'M62 64V94Q62 104 70 104Q78 102 82 92', TAIL = 'M62 64V142Q62 164 47 164Q32 162 35 146Q42 126 82 92';
  const L = {
    a: { x: [26, 82], d: [OV, MOC] }, o: { x: [26, 72], d: ['M54 66C40 60 26 68 26 84C26 110 62 110 62 84C62 74 59 69 54 66'] }, c: { x: [31, 74], d: ['M66 73Q56 60 43 65Q30 71 31 86Q34 104 52 104Q64 103 74 92'] },
    d: { x: [26, 82], d: [OV, 'M62 24V94Q62 104 70 104Q78 102 82 92'] }, e: { x: [28, 78], d: ['M28 92Q48 90 60 77Q67 64 54 63Q36 64 35 86Q36 104 54 104Q68 103 78 92'] },
    m: { x: [12, 92], d: ['M12 74Q23 58 29 72V104', 'M29 80Q45 56 51 72V104', 'M51 80Q67 56 73 72V94Q75 104 82 103Q88 101 92 92'] },
    b: { x: [18, 74], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V88Q31 104 46 104Q63 102 63 82Q63 68 56 66Q60 76 74 72'] },
    h: { x: [18, 78], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V104', 'M30 82Q46 56 55 71V94Q57 104 65 103Q73 101 78 92'] },
    l: { x: [18, 62], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V90Q31 104 43 104Q55 103 62 92'] },
    g: { x: [26, 82], d: [OV, TAIL] }, y: { x: [18, 82], d: ['M18 78L30 64V90Q32 104 44 104Q58 102 62 86', TAIL] },
  };
  const NAME = { b: 'bờ', c: 'cờ', d: 'dờ', g: 'gờ', h: 'hờ', l: 'lờ', m: 'mờ', y: 'i dài' }, nm = k => NAME[k] || k;
  const KIND = { b: 'cao', h: 'cao', l: 'cao', d: 'cao', g: 'duoi', y: 'duoi' }, kind = k => KIND[k] || 'thap';
  // mũ và dấu, vẽ quanh tâm chữ x = 0
  const M = { mu: 'M-12 56L0 43L12 56', huyen: 'M-10 36L6 48', sac: 'M9 35L-5 48', nang: 'M0 117v.1', hoi: 'M8 25Q12 16 19 19Q26 24 20 31Q16 34 16 40' };
  const MID = { a: 46, o: 44, e: 52 };
  // từ: [chữ, dấu theo thứ tự viết, hình, cách tranh sống dậy]
  const W = {
    'ba': ['ba', [], '👨', 'hop'], 'mẹ': ['me', ['nang'], '👩', 'hop'], 'cá': ['ca', ['sac'], '🐟', 'swim'], 'bà': ['ba', ['huyen'], '👵', 'hop'], 'bé': ['be', ['sac'], '👶', 'hop'], 'bò': ['bo', ['huyen'], '🐄', 'swim'],
    'cô': ['co', ['mu'], '👩‍🏫', 'hop'], 'lá': ['la', ['sac'], '🍃', 'fly'], 'hổ': ['ho', ['mu', 'hoi'], '🐅', 'swim'], 'dê': ['de', ['mu'], '🐐', 'hop'], 'gà': ['ga', ['huyen'], '🐓', 'hop'],
  };
  const ALL = Object.keys(W), slug = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16));
  const shift = (d, dx) => d.replace(/([MLHVQCv])([^MLHVQCv]*)/g, (_, k, s) => { const v = s.match(/-?[\d.]+/g).map(Number); return k + v.map((n, i) => k === 'V' || k === 'v' ? n : i % 2 ? n : n + dx).join(' '); });
  // các phần của từ theo thứ tự viết: [{ k, d: [nét] }], rộng w. on: chữ thứ mấy mang dấu (mặc định chữ cuối)
  function parts(w, on) {
    const [ls, ms] = W[w], P = []; let x = 16, at = 0; const n = on == null ? ls.length - 1 : on;
    [...ls].forEach((k, i) => { const dx = x - L[k].x[0]; P.push({ k, d: L[k].d.map(d => shift(d, dx)) }); if (i === n) at = dx + (MID[k] || (k === 'c' ? 50 : 52)); x = dx + L[k].x[1]; });
    ms.forEach(m => P.push({ k: m, mark: 1, d: [shift(M[m], at)] }));
    return { P, w: x + 16 };
  }
  const RED = '#ff5f7a';
  const rule = (w, tail, x = 0) => `<g fill="none">${[4, 24, 44, 64, 84, 124, ...(tail ? [144, 164] : [])].map(y => `<path d="M${x} ${y}H${x + w}" stroke="${y === 64 ? '#7fb4ea' : '#cfe3f6'}" stroke-width="${y === 64 ? 1.6 : 1}"/>`).join('')}<path d="M${x} 104H${x + w}" stroke="${RED}" stroke-width="2.4"/></g>`;
  const ink = (ds, col = '#2f5fd0', s = 6.5) => ds.map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${/v.1$/.test(d) ? 9 : s}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  // o: { dy (lệch dòng), on, up (đổi dấu trên dưới), flip (lật chữ đầu) }
  function word(w, h, o = {}) {
    const { P, w: wd } = parts(w, o.on), lo = o.tail || w === 'gà', y0 = o.room ? -24 : 0, H = (lo ? 170 : 128) - y0 + (o.room ? 20 : 0);
    const g = P.map((p, i) => { let t = ''; if (o.flip && !i) { const [a, b] = L[p.k].x, dx = 16 - a; t = ` transform="translate(${2 * dx + a + b} 0) scale(-1 1)"`; } if (o.up && p.mark) t = ` transform="translate(0 ${p.k === 'nang' ? -72 : 74})"`; return `<g${t}>${ink(p.d)}</g>`; }).join('');
    return `<svg class="VU-w" viewBox="0 ${y0} ${wd} ${H}" style="height:${h}px;width:${h * wd / H}px">${rule(wd, lo)}<g class="VU-mv" style="transform:translateY(${o.dy || 0}px)">${g}</g></svg>`;
  }
  const glyph = (k, o = {}) => `<svg class="VU-g" viewBox="0 -2 100 ${o.short ? 130 : 172}">${rule(100, !o.short)}${ink(L[k].d)}</svg>`;
  const BLK = { cao: [4, 100], thap: [64, 40], duoi: [64, 100] }, BC = { cao: '#ffb03a', thap: '#5cc46a', duoi: '#a37be8' };
  const block = (kd, x = 24, w = 52) => `<rect x="${x}" y="${BLK[kd][0]}" width="${w}" height="${BLK[kd][1]}" rx="9" fill="${BC[kd]}" stroke="${K}" stroke-width="4"/>`;

  const FEAT = Object.fromEntries(Object.keys(L).map(k => [k, `Chữ ${nm(k)} ${{ cao: 'cao, vươn lên trên', thap: 'thấp, thân tròn nhỏ', duoi: 'có đuôi xuống dưới dòng đỏ' }[kind(k)]}.`]));
  FEAT.m = 'Chữ mờ thấp, có ba nét móc.';
  // chỗ đặt bút: chấm đúng trước, rồi hai chấm sai
  const PEN = {
    b: { p: [[18, 84], [40, 4], [46, 104]], t: 'Chữ bờ bắt đầu ở bên trái, rồi vòng lên.' }, h: { p: [[18, 84], [40, 4], [78, 92]], t: 'Chữ hờ bắt đầu ở bên trái, rồi vòng lên.' }, l: { p: [[18, 84], [40, 4], [62, 92]], t: 'Chữ lờ bắt đầu ở bên trái, rồi vòng lên.' },
    a: { p: [[58, 68], [26, 90], [82, 96]], t: 'Chữ a bắt đầu ở phía trên, vòng sang trái.' }, c: { p: [[66, 71], [30, 86], [66, 104]], t: 'Chữ cờ bắt đầu ở phía trên, vòng sang trái.' }, m: { p: [[12, 74], [51, 74], [92, 94]], t: 'Chữ mờ bắt đầu ở bên trái.' },
  };
  const P = {
    dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', blind: 'Con tự nhớ chữ và viết từ chấm xanh nhé.', show: 'Nét mờ hiện ra giúp con rồi đây.', last: 'Mình viết chữ trước, thêm dấu sau cùng.', alive: 'Tranh thức dậy rồi!',
    hi: 'Chữ này cao, thấp, hay có đuôi?', hi2: 'Chữ này cao hay thấp?', pen: 'Viết chữ này, con đặt bút ở chấm nào?', penNo: 'Chấm này không phải chỗ bắt đầu.', order: 'Khi viết từ này, con viết gì trước?', next: 'Chữ viết từ trái sang phải.',
    stand: 'Từ nào đứng đúng trên dòng đỏ?', float: 'Từ này bay lên khỏi dòng đỏ rồi.', sink: 'Từ này chìm xuống dưới dòng đỏ rồi.', feet: 'Chân chữ chạm đúng dòng đỏ.', belly: 'Chữ bờ có bụng ở bên phải.', flip: 'Chữ này quay mặt nhầm bên rồi.', dbel: 'Đây là chữ dờ, bụng ở bên trái.',
    line: 'Con tìm hai từ viết sai dòng nhé.', fine: 'Từ này viết đúng rồi.', back: 'Đứng đúng dòng rồi!', mark: 'Con tìm hai từ đặt dấu sai chỗ nhé.', vow: 'Dấu phải đi cùng chữ a, o hoặc e.', under: 'Chỉ dấu nặng nằm ở dưới chữ.', markOk: 'Dấu về đúng chỗ rồi!',
    shade: 'Bóng này là của từ nào?', shade2: 'Con nhìn chữ đầu: cao, thấp, hay có đuôi?', put: 'Con chạm từng chữ để đưa về đúng dòng.', putOk: 'Ba chữ đứng đúng dòng rồi!', nice: 'Con viết đẹp lắm!', end: 'Tranh trong vở thức dậy hết rồi! Bút chì cảm ơn con!',
  };
  const wr = w => `Con viết từ ${w} nhé.`, is = w => `Đây là từ ${w}.`, right = w => `Từ ${w} nào viết đúng?`, BW = ['ba', 'bà', 'bé', 'bò'];

  const CSS = X.CSS + `
.q_viettu3 .VU-row{flex-direction:row;gap:26px;width:auto}
.VU-pic{width:190px;height:230px;flex:none;position:relative;font-size:150px;line-height:230px;text-align:center}
.VU-pic b{display:block;font-weight:400;filter:grayscale(1);opacity:.4}.VU-pic i{position:absolute;right:0;top:-8px;font-size:56px;line-height:60px;font-style:normal}
.VU-pic.up b{filter:none;opacity:1}.VU-pic.up i{animation:VU-zz .5s forwards}
.VU-pic.up.VU-hop b{animation:VU-hop .55s 5 alternate ease-out}.VU-pic.up.VU-swim b{animation:VU-swim .8s 4 alternate ease-in-out}.VU-pic.up.VU-fly b{animation:VU-fly 1.6s 2 ease-in-out}
@keyframes VU-zz{to{opacity:0;transform:translateY(-40px)}}
@keyframes VU-hop{to{transform:translateY(-46px) rotate(6deg)}}
@keyframes VU-swim{from{transform:translateX(16px) rotate(-5deg)}to{transform:translateX(-22px) rotate(5deg)}}
@keyframes VU-fly{40%{transform:translate(20px,-60px) rotate(40deg)}75%{transform:translate(-20px,-24px) rotate(-30deg)}}
.VU-blind .XK-k{opacity:0!important}.VU-blind .XK-m path{display:none}
.VU-w,.VU-g{display:block;overflow:hidden}.VU-mv{transition:transform .6s}
.q_viettu3 .K3-card.VU-c{min-width:0;width:228px;height:216px;padding:0;background:#fff;overflow:hidden}
.q_viettu3 .K3-card.VU-s{min-width:0;width:170px;height:216px;padding:0;background:#fff;overflow:hidden}.VU-s .VU-g{height:180px}
.q_viettu3 .Q-item{height:300px;width:190px;background:#fff}.q_viettu3 .Q-item .VU-g{height:270px}
.q_viettu3 .Q-bin .VU-b{height:132px;display:block}
.VU-pad{position:relative;width:370px;height:480px;background:#fff;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K}}.VU-pad>svg{position:absolute;left:0;top:0;width:358px;height:468px}
.VU-dot{position:absolute;width:80px;height:80px;margin:-40px 0 0 -40px;border-radius:50%;border:0;background:none;padding:0}.VU-dot:after{content:'';position:absolute;inset:18px;border-radius:50%;background:#ffd23f;border:5px solid ${K}}
.q_viettu3 .VU-dot.found{outline:0}.VU-dot.found:after{background:#3ddc68}.q_viettu3 .VU-dot.glow{border-radius:50%}
.VU-4{display:grid;grid-template-columns:repeat(2,290px);gap:22px 28px}
.VU-t{width:290px;height:236px;border-radius:28px;border:6px solid ${K};background:#fff;box-shadow:0 8px 0 ${K};display:flex;align-items:center;justify-content:center;padding:0;overflow:hidden}
.VU-line{position:relative;width:640px;height:500px;background:#fff;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K};overflow:hidden}.VU-line>svg{position:absolute;inset:0;width:628px;height:488px}
.VU-l{position:absolute;top:0;width:190px;height:488px;background:none;border:0;padding:0}.VU-l svg{width:190px;height:488px;overflow:visible;transition:transform .35s}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9bf"/><g stroke="#f3d295" stroke-width="3">${Array.from({ length: 16 }, (_, i) => `<path d="M0 ${40 + i * 44}H1280"/>`).join('')}</g><path d="M0 690H1280V800H0Z" fill="#c9905a"/><path d="M0 690H1280" stroke="${K}" stroke-width="5"/><g transform="translate(1180 520) rotate(14)" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M-24 150V-90L0-140 24-90V150Z" fill="#ffc93c"/><path d="M-24-90L0-140 24-90Z" fill="#f7dcb4"/><path d="M-8-123L0-140 8-123Z" fill="${K}"/><path d="M-24 118H24V150Q0 166-24 150Z" fill="#ff8fa8"/></g><g transform="translate(120 330)" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M-60-34H40L64 0V34H-60Z" fill="#9fd3ff"/><path d="M-60-34H-16V34H-60Z" fill="#fff"/></g></svg>`;

  function rounds(c, lv) {
    const col = () => one(['#2f6fe0', '#e2505f', '#8457c9', '#2f9c55']);
    const pic = (w, up) => G.el('div', 'VU-pic VU-' + W[w][3] + (up ? ' up' : ''), `<b>${W[w][2]}</b><i>💤</i>`);
    // tô cả từ. mode 'blind': chỉ có chấm bắt đầu, lạc nét thì nét mờ của nét đó mới hiện
    const viet = (w, mode) => async () => {
      const { P: ps, w: wd } = parts(w), lo = w === 'gà', H = lo ? 170 : 128, s = Math.min(3.9, 580 / wd, 500 / H), p = pic(w), blind = mode === 'blind', ds = ps.flatMap(x => x.d); let box;
      const run = X.trace(c, {
        key: `viet-${slug(w)}${blind ? '-nho' : ''}`, label: `${blind ? 'Tự viết' : 'Tô'} từ ${w}`, w: wd, h: H, px: Math.round(s * H), back: rule(wd, lo), strokes: ds, mode: blind ? 'dots' : mode, width: 6.5, color: col(),
        ask: async () => { await c.say(wr(w)); await c.say(blind ? P.blind : mode === 'ends' ? P.two : P.dot); },
        after: async () => { box.classList.remove('VU-blind'); p.classList.add('up'); G.sfx('pop'); await c.say(is(w)); await c.say(P.alive); if (ps.some(x => x.mark)) await c.say(P.last); },
      });
      box = c.main.querySelector('.XK-paper');
      box.parentNode.classList.add('VU-row'); box.parentNode.prepend(p);
      if (blind) {
        const svg = box.firstChild, Ks = [...svg.querySelectorAll('.XK-k')], Is = [...svg.querySelectorAll('.XK-i')], cur = () => Ks.filter(e => e.style.opacity === '0').length, ink = i => Is[i] ? parseFloat(Is[i].getAttribute('stroke-dasharray')) : 0;
        let shown = -1, was = 0, ci = 0, far = 0, lx = 0, ly = 0, act = false, told = false; box.classList.add('VU-blind');
        const open = () => { if (shown === cur()) return; shown = cur(); box.classList.remove('VU-blind'); if (!told) { told = true; G.say(P.show); } };
        const sync = () => { if (shown !== cur()) box.classList.add('VU-blind'); };
        svg.addEventListener('pointerdown', e => { const m = G.Q._make; act = !!(m && m.open); sync(); ci = cur(); was = ink(ci); far = 0; lx = e.clientX; ly = e.clientY; });
        svg.addEventListener('pointermove', e => { if (!act) return; sync(); const i = cur(), n = ink(i); if (i !== ci || n > was) { ci = i; was = n; far = 0; } else far += Math.hypot(e.clientX - lx, e.clientY - ly) / s; lx = e.clientX; ly = e.clientY; if (far > 26) { far = 0; open(); } });
        for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { if (act && cur() === ci && ci < Ks.length && far > 4) open(); act = false; });
      }
      return run;
    };
    const caothap = kinds => () => c.sort({
      key: 'cao-thap-' + kinds.length, label: kinds.length > 2 ? 'Chữ cao, chữ thấp, chữ có đuôi' : 'Chữ cao, chữ thấp',
      bins: kinds.map(id => ({ id, html: `<svg class="VU-b" viewBox="0 -2 100 172">${rule(100, 1)}${block(id)}</svg><span>${{ cao: 'Cao', thap: 'Thấp', duoi: 'Có đuôi' }[id]}</span>` })),
      items: (kinds.length > 2 ? ['g', 'y', ...any('bhl', 1), ...any('aomec', 2)] : [...any('bhl', 2), ...any('aomec', 2)]).map(k => ({ k, bin: kind(k), html: glyph(k) })),
      ask: () => c.say(kinds.length > 2 ? P.hi : P.hi2), explain: (it, b, api) => c.lit(api.el, FEAT[it.k]), placed: it => c.say(FEAT[it.k]), after: () => c.say(P.nice),
    });
    const datbut = k => () => {
      const pad = G.el('div', 'VU-pad', `<svg viewBox="-3 -10 106 138.6">${rule(106, 0, -3)}<g opacity=".3">${ink(L[k].d, '#8d80ab', 8)}</g><g class="VU-i"></g></svg>`), z = 358 / 106;
      const T = PEN[k].p.map(([x, y], i) => { const el = G.el('button', 'VU-dot'); el.setAttribute('aria-label', 'Chấm'); el.style.left = (x + 3) * z + 'px'; el.style.top = (y + 10) * z + 'px'; pad.append(el); return { el, ok: !i }; });
      return c.tap({
        key: 'dat-but-' + k, label: `Chỗ đặt bút chữ ${k}`, scene: pad, targets: T, ask: () => c.say(P.pen), explain: async () => { await c.say(P.penNo); await c.say(PEN[k].t); }, brief: () => c.say(PEN[k].t),
        found: async () => { T.slice(1).forEach(t => { t.el.style.visibility = 'hidden'; }); const g = pad.querySelector('.VU-i'); for (const d of L[k].d) { g.insertAdjacentHTML('beforeend', ink([d], '#2f6fe0', 8)); const e = g.lastChild, n = e.getTotalLength(); for (let i = 0; i <= 14; i++) { e.setAttribute('stroke-dasharray', `${n * i / 14} 9999`); await c.nap(45); } } await c.say(PEN[k].t); },
      });
    };
    const dong = w => () => {
      const sc = pic(w, 1), dys = lv === 1 ? [0, one([-24, 24])] : [0, -24, 24];
      return c.choice({ key: 'dong-' + slug(w), label: `Từ ${w} đứng đúng dòng`, scene: sc, options: dys.map(dy => ({ dy, ok: !dy, cls: 'VU-c', html: word(w, 200, { dy, room: 1 }) })), ask: () => c.say(P.stand), explain: async (o, el) => { await c.lit(el, o.dy < 0 ? P.float : P.sink); await c.say(P.feet); }, brief: () => c.say(P.feet), after: () => c.say([is(w), P.feet]) });
    };
    // chữ b, chữ b quay mặt, chữ d
    const bd = w => () => {
      const dw = (() => { const [ls, ms] = W[w]; W['~'] = ['d' + ls[1], ms]; const h = word('~', 190); delete W['~']; return h; })();
      return c.choice({ key: 'bd-' + slug(w), label: `Từ ${w} viết đúng chữ b`, scene: pic(w, 1), options: [{ ok: true, html: word(w, 190) }, { t: P.flip, html: word(w, 190, { flip: 1 }) }, { t: P.dbel, html: dw }].map(o => ({ ...o, cls: 'VU-c' })), ask: () => c.say(right(w)), explain: async (o, el) => { await c.lit(el, o.t); await c.say(P.belly); }, brief: () => c.say(P.belly), after: () => c.say(P.belly) });
    };
    const thutu = w => () => {
      const { P: ps, w: wd } = parts(w), box = G.el('div', 'VU-row', ''), hg = 230; box.style.cssText = 'display:flex;align-items:center'; let n = 0;
      const pap = G.el('div'), p = pic(w), draw = () => { pap.innerHTML = `<svg class="VU-w" viewBox="0 0 ${wd} 128" style="height:${hg}px;width:${hg * wd / 128}px;background:#fff;border-radius:24px;border:5px solid ${K}">${rule(wd)}${ps.map((q, i) => ink(q.d, i < n ? '#2f6fe0' : '#ddd7ea')).join('')}</svg>`; }; draw(); box.append(p, pap);
      const one1 = q => { if (!q.mark) return glyph(q.k, { short: 1 }); return `<svg class="VU-g" viewBox="0 -2 100 130">${rule(100)}<ellipse cx="46" cy="84" rx="18" ry="20" fill="none" stroke="#c9c0dd" stroke-width="3" stroke-dasharray="6 6"/>${ink([shift(M[q.k], 46)], '#e2403a', 8)}</svg>`; };
      return c.order({ key: 'thu-tu-' + slug(w), label: `Thứ tự viết từ ${w}`, scene: box, slots: ps.map(() => ''), slotSize: [100, 112], items: ps.map((q, pos) => ({ pos, mark: q.mark, cls: 'VU-s', html: one1(q) })), ask: () => c.say([is(w), P.order]), explain: it => c.say(it.mark ? P.last : P.next), brief: (it, pos) => c.say(ps[pos].mark ? P.last : P.next), placed: async () => { n++; draw(); await c.nap(300); }, after: async () => { p.classList.add('up'); await c.say(P.last); } });
    };
    const grid = T => { const g = G.el('div', 'VU-4'), mix = () => G.shuffle([...T]).forEach(t => g.append(t.el)); mix(); return [g, mix]; };
    const saidong = () => {
      const T = any(ALL.filter(w => w !== 'gà'), 4).map((w, i) => { const dy = [-24, 24, 0, 0][i]; return { w, dy, ok: i < 2, el: G.el('button', 'VU-t', word(w, 216, { dy, room: 1 })) }; }), [g, mix] = grid(T);
      return c.tap({ key: 'sai-dong', label: 'Tìm hai từ viết sai dòng', scene: g, targets: T, reshuffle: mix, ask: () => c.say(P.line), explain: t => c.lit(t.el, [is(t.w), P.feet]), brief: () => c.say(P.feet), found: async t => { await c.say(t.dy < 0 ? P.float : P.sink); t.el.querySelector('.VU-mv').style.transform = 'none'; await c.nap(500); await c.say(P.back); }, after: () => c.say(P.nice) });
    };
    const saidau = () => {
      const a = one(['cá', 'mẹ']), b = one(['bà', 'lá', 'bé', 'bò'].filter(x => x !== a)), ok = any(['cá', 'mẹ', 'bà', 'lá', 'bé', 'bò', 'hổ'].filter(x => x !== a && x !== b), 2);
      const T = [[a, { on: 0 }, P.vow], [b, { up: 1 }, P.under], [ok[0], {}], [ok[1], {}]].map(([w, o, t], i) => ({ w, t, ok: i < 2, el: G.el('button', 'VU-t', word(w, 200, o)) })), [g, mix] = grid(T);
      return c.tap({ key: 'sai-dau', label: 'Tìm hai từ đặt dấu sai chỗ', scene: g, targets: T, reshuffle: mix, ask: () => c.say(P.mark), explain: t => c.lit(t.el, [is(t.w), P.fine]), brief: () => c.say([P.vow, P.under]), found: async t => { await c.say(t.t); t.el.innerHTML = word(t.w, 200); await c.say(P.markOk); }, after: () => c.say(P.nice) });
    };
    // bóng khối của từ: khối cao, khối thấp, khối có đuôi
    const bong = () => {
      const set = G.shuffle([one(['bà', 'bé', 'bò', 'lá', 'hổ']), one(['mẹ', 'cá', 'cô']), 'gà']), w = set[0], f = W[w][0][0], pn = G.el('div', 'K3-panel', `<svg viewBox="0 -4 150 176" style="height:330px;width:281px">${rule(150, 1)}${block(kind(f), 18)}${block('thap', 80)}</svg>`);
      return c.choice({ key: 'bong-' + slug(w), label: `Bóng của từ ${w}`, scene: pn, options: set.map((x, i) => ({ x, ok: !i, cls: 'VU-c', html: word(x, 204, { tail: 1 }) })), ask: () => c.say(P.shade), explain: async (o, el) => { await c.lit(el, FEAT[W[o.x][0][0]]); await c.lit(pn, P.shade2); }, brief: () => c.lit(pn, P.shade2), after: async () => { pn.innerHTML = word(w, 320, { tail: 1 }); await c.say([is(w), FEAT[f]]); } });
    };
    // đưa ba chữ về đúng dòng: mỗi lần chạm, chữ nhảy sang nấc khác
    const vedong = () => {
      const ks = G.shuffle([one('gy'), one('bhl'), one('aomc')]), ST = [-40, 40, 0], start = ks.map(() => one([0, 1])); let v = [...start], S = [];
      const show = () => S.forEach((e, i) => { e.firstChild.style.transform = `translateY(${ST[v[i]] * 1.876}px)`; });
      return c.make({
        key: 've-dong-' + [...ks].sort().join(''), label: `Đưa chữ ${ks.join(', ')} về đúng dòng`,
        build(host, api) {
          const box = G.el('div', 'VU-line', `<svg viewBox="0 -44 334.8 260">${rule(335, 1)}</svg>`); host.append(box);
          S = ks.map((k, i) => { const e = G.el('button', 'VU-l', `<svg viewBox="0 -44 101.3 260">${ink(L[k].d, ['#2f6fe0', '#e2505f', '#2f9c55'][i], 7.5)}</svg>`); e.setAttribute('aria-label', 'Chữ ' + nm(k)); e.style.left = 20 + i * 200 + 'px'; box.append(e); return api.on(e, () => { v[i] = (v[i] + 1) % 3; show(); }); }); show();
        },
        check: () => { const i = v.findIndex(x => x !== 2); return i < 0 ? true : { i }; }, reset() { v = [...start]; show(); }, wrong() { v = [2, 2, 2]; v[ks.findIndex(k => kind(k) === 'duoi')] = 0; show(); },
        async solve(fast) { for (let i = 0; i < 3; i++) { v[i] = 2; show(); if (!fast) { G.sfx('pop'); await c.nap(500); } } },
        ask: () => c.say(P.put), explain: r => c.lit(S[r.i], kind(ks[r.i]) === 'duoi' ? FEAT[ks[r.i]] : [FEAT[ks[r.i]], P.feet]), brief: r => c.lit(S[r.i], kind(ks[r.i]) === 'duoi' ? FEAT[ks[r.i]] : P.feet), after: () => c.say(P.putOk),
      });
    };

    if (lv === 1) { const [p, q] = any(['ba', 'cá', 'lá', 'bé', 'bò'], 2); return [viet(p, 'full'), caothap(['cao', 'thap']), datbut(one(['b', 'l', 'a', 'c'])), dong(one(['mẹ', 'cô', 'bà'])), viet(q, 'full')]; }
    if (lv === 2) { const [p, q] = any(['mẹ', 'bà', 'bò', 'cô'], 2); return [caothap(['cao', 'thap', 'duoi']), viet(p, 'ends'), thutu(one(['bà', 'cá', 'dê', 'lá', 'bé'])), bd(one(BW)), datbut(one(['h', 'm', 'a', 'b'])), viet(q, 'ends')]; }
    const [p, q] = [one(['ba', 'cá', 'bé', 'lá', 'cô']), one(['hổ', 'mẹ', 'dê', 'gà', 'bà', 'bò'])];
    return [viet(p, 'blind'), saidong, bong, vedong, saidau, viet(q, 'blind')];
  }

  G.Q.add({
    id: 'viettu', fresh: true, area: 'tv', skill: 'tv.viettu', trains: ['tv.kieu', 'tv.dau', 've.net'].filter(k => G.learn.SKILLS[k]),
    title: 'Bút Chì Đánh Thức Tranh', icon: '✏️', who: '✏️',
    story: h => `${h} ơi, tranh trong vở ngủ quên hết rồi!`,
    goals: ['Con viết từ để gọi tranh dậy nhé.', 'Mình viết chữ trước, thêm dấu sau nhé.', 'Thử thách đây! Con tự nhớ và viết từ nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...X.lines(), ...ALL.flatMap(w => [wr(w), is(w)]), ...BW.map(right), ...Object.values(FEAT), ...Object.values(PEN).map(p => p.t)],
  });
})();


// ===== Nhiệm vụ "Cầu Nối Câu" (vinen): hai tranh ở hai bờ, từ nối là nhịp cầu: vì, nên, rồi, và, nhưng; chọn lý do, đổi chiều câu, tìm cầu nói ngược, nối ba tranh =====
// Từ "và", "rồi" rất dễ hợp với nhiều câu, nên mỗi cặp tranh ghi sẵn bộ thẻ được đưa ra (offer). Trong bộ đó chỉ MỘT từ hợp. Đừng thêm thẻ tuỳ ý.
(function () {
  G.learn.SKILLS['tv.noicau'] = 'Nối hai ý: vì, nên, nhưng, và, rồi';
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1);

  // ---------- tranh, khung 160x120
  const R = (c, y = 96, g = '#9bd67a') => `<path d="M0 0H160V120H0z" fill="${c}"/><path d="M0 ${y}H160V120H0z" fill="${g}"/>`;
  const SKY = R('#d3f0ff'), ROOM = R('#fff0d0', 96, '#d9a878');
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const cloud = (x, y, f = '#fff') => `<path d="M${x} ${y}q-12-1-10-11t14-8q6-12 18-6t10 12q10 0 9 7t-11 6z" fill="${f}" ${S}/>`;
  const limb = (d, f) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SKIN = '#ffd9b5', MO = {
    vui: `<path d="M-6 7q6 8 12 0z" fill="#b8324a" ${S} stroke-width="2"/>`, buon: `<path d="M-6 13q6-8 12 0" fill="none" ${S}/>`, thuong: `<path d="M-4 9h8" ${S}/>`, tho: `<circle cy="9" r="4.500" fill="#b8324a" ${S} stroke-width="2"/>`,
    khat: `<path d="M-7 6h14v3q-7 5-14 0z" fill="#7a2036" ${S} stroke-width="2"/><path d="M-3 9h8v8q-4 5-8 0z" fill="#ff8fa3" ${S} stroke-width="2"/>`,
  };
  // bé: chân ở y = 106. o: { c màu áo, m miệng, l, r (nét tay trái, phải), top (vẽ sau đầu), hat (vẽ trên đầu) }
  const kid = (x, o = {}) => `<g transform="translate(${x} 0)"><path d="M-7 84V104M7 84V104" ${S} stroke-width="8"/>${o.top || ''}<path d="M-11 62H11L18 92H-18z" fill="${o.c || '#ff8a5c'}" ${S}/>${limb(o.l || 'M-12 67L-22 82', o.s || o.c || SKIN)}${limb(o.r || 'M12 67L22 82', o.s || o.c || SKIN)}
    <g transform="translate(0 44)"><circle r="20" fill="${SKIN}" ${S}/>${o.hood ? '' : `<path d="M-20-1Q-20-23 0-23T20-1Q12-12 2-12T-20-1z" fill="#5b3a24" ${S}/>`}<circle cx="-7" cy="0" r="2.600" fill="${K}"/><circle cx="7" cy="0" r="2.600" fill="${K}"/><circle cx="-12" cy="6" r="3" fill="#ff9aa8" opacity=".7"/><circle cx="12" cy="6" r="3" fill="#ff9aa8" opacity=".7"/>${MO[o.m || 'vui']}${o.hat || ''}</g></g>`;
  const coat = m => ({ c: '#ffd23f', m, hood: 1, hat: `<path d="M-21 8Q-30-28 0-30T21 8L15 10Q20-15 0-16T-15 10z" fill="#ffd23f" ${S}/>` });
  const HAT = `<path d="M-16-10Q-16-32 0-32T16-10z" fill="#3f8fff" ${S}/><path d="M-30-10q30-9 60 0q-30 8-60 0z" fill="#3f8fff" ${S}/>`;
  const lamp = (x, y, on) => `<g transform="translate(${x} ${y})">${on ? '<circle cy="-34" r="34" fill="#fff06a" opacity=".75"/>' : ''}<path d="M0 0V-24M-12 0H12" ${S} stroke-width="5"/><path d="M-10-46H10L20-22H-20z" fill="#ff5c6c" ${S}/></g>`;
  const table = (x, w, y = 72) => `<path d="M${x + 6} ${y + 6}V106M${x + w - 6} ${y + 6}V106" ${S} stroke-width="6"/><path d="M${x} ${y}h${w}v9h${-w}z" fill="#b97a3d" ${S}/>`;
  const leaf = (x, y, r, f) => `<path d="M0 0Q12-16 30-6Q18 10 0 0z" transform="translate(${x} ${y}) rotate(${r})" fill="${f}" ${S}/>`;
  const pot = (x, y = 106) => `<path d="M${x - 20} ${y - 30}h40l-6 30h-28z" fill="#ff9a3d" ${S}/><path d="M${x - 24} ${y - 38}h48v10h-48z" fill="#ff9a3d" ${S}/>`;
  const plant = (x, y = 106) => `<g transform="translate(${x} ${y}) scale(.86) translate(${-x} ${-y})"><path d="M${x} ${y - 38}V${y - 78}" stroke="#2f8f3f" stroke-width="5" stroke-linecap="round"/>${leaf(x, y - 50, 0, '#5fc95a')}${leaf(x, y - 58, 180, '#5fc95a')}${leaf(x, y - 76, -80, '#5fc95a')}${pot(x, y)}</g>`;
  const droop = (x, y = 106) => `<path d="M${x} ${y - 38}V${y - 62}Q${x} ${y - 84} ${x + 20} ${y - 74}T${x + 30} ${y - 50}" fill="none" stroke="#a08a3a" stroke-width="5" stroke-linecap="round"/>${leaf(x + 30, y - 52, 80, '#c9a94a')}${leaf(x, y - 60, 110, '#c9a94a')}${pot(x, y)}`;
  const drop = (x, y, s = 1) => `<path d="M0-9Q9 4 0 8Q-9 4 0-9z" transform="translate(${x} ${y}) scale(${s})" fill="#3fa9f5" stroke="${K}" stroke-width="2"/>`;
  const balloon = (x, y, r) => `<path d="M${x} ${y + r * 1.15}q-8 12 0 24" fill="none" ${S} stroke-width="2.500"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#ff5c6c" ${S}/><ellipse cx="${x - r * .35}" cy="${y - r * .4}" rx="${r * .2}" ry="${r * .3}" fill="#fff" opacity=".8"/>`;
  const box = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#d9a05c" ${S}/><path d="M${x + w * .4} ${y}h${w * .2}v${h}h${-w * .2}z" fill="#f3d9a8" ${S}/>`;
  const heart = (x, y) => em('❤️', x, y, 26), swatch = f => `<path d="M112 12h34v34h-34z" fill="${f}" ${S}/>`;
  const house = `<path d="M34 104V56H106V104z" fill="#ffe08a" ${S}/><path d="M24 58L70 18L116 58z" fill="#e8636f" ${S}/><path d="M46 104V74H66V104z" fill="#9a6238" ${S}/><path d="M78 70h18v16h-18z" fill="#aee6ff" ${S}/>`;
  const thought = a => `<circle cx="94" cy="50" r="4" fill="#fff" ${S}/><circle cx="103" cy="43" r="5" fill="#fff" ${S}/><circle cx="128" cy="32" r="25" fill="#fff" ${S}/>${a}`;
  const glass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10-14H10L7 14H-7z" fill="#fff" ${S}/><path d="M-9-4H9L7 13H-7z" fill="#3fa9f5"/><path d="M-10-14H10L7 14H-7z" fill="none" ${S}/></g>`;
  const puddle = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .22}" fill="#5cc0ff" ${S}/><path d="M${x - w * .5} ${y - 1}q${w * .25}-5 ${w * .5} 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const wind = `<path d="M8 30h44q12 0 10-10t-14-5M4 46h66M14 62h34" fill="none" stroke="#7fa3c4" stroke-width="5" stroke-linecap="round"/>`;

  const ART = {
    'trời mưa': `<path d="M0 0H160V120H0z" fill="#8fa9c4"/><path d="M0 100H160V120H0z" fill="#6fae66"/>${cloud(20, 36, '#5d6c85')}${cloud(66, 30, '#5d6c85')}${cloud(112, 36, '#5d6c85')}<path d="${Array.from({ length: 18 }, (_, i) => `M${10 + (i % 6) * 27} ${48 + Math.floor(i / 6) * 20 + (i % 2) * 6}l-4 11`).join('')}" stroke="#e2f4ff" stroke-width="4" stroke-linecap="round"/>`,
    'bé mặc áo mưa': SKY + kid(80, coat('vui')),
    'trời nắng': `${R('#9fe0ff')}<g stroke="#ffb000" stroke-width="6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M80 8V-2" transform="rotate(${i * 30} 80 50)"/>`).join('')}</g><circle cx="80" cy="50" r="31" fill="#ffd23f" ${S}/>`,
    'bé đội mũ': SKY + kid(80, { hat: HAT }),
    'phòng tối': `<path d="M0 0H160V120H0z" fill="#262a4d"/><path d="M0 96H160V120H0z" fill="#1b1d38"/><path d="M96 14h46v44H96z" fill="#3c4a86" stroke="#0f1024" stroke-width="4"/><path d="M119 14V58M96 36H142" stroke="#0f1024" stroke-width="4"/><path d="M112 22a9 9 0 1 0 0 14a7 7 0 0 1 0-14z" fill="#ffe98a"/><path d="M14 104V72q0-8 10-8h40q10 0 10 8v32z" fill="#15162d"/><circle cx="36" cy="80" r="6" fill="#fff"/><circle cx="54" cy="80" r="6" fill="#fff"/><circle cx="37" cy="81" r="3"/><circle cx="53" cy="81" r="3"/>`,
    'bé bật đèn': ROOM + table(92, 54) + lamp(119, 70, 1) + kid(56, { r: 'M12 67L34 60L44 64' }),
    'trời lạnh': `${R('#a9cdf2', 92, '#f4fbff')}<path d="M118 92L138 40L158 92zM8 92L26 50L44 92z" fill="#e8f5ff" ${S}/>${em('❄️', 40, 44, 30)}${em('❄️', 82, 76, 46)}${em('❄️', 116, 34, 24)}`,
    'bé mặc áo ấm': SKY + kid(80, { c: '#c0455e', top: `<path d="M-18 60H18L26 96H-26z" fill="#c0455e" ${S}/>`, hat: `<path d="M-21-6Q-20-30 0-30T21-6z" fill="#2fae9a" ${S}/><path d="M-23-9h46v9h-46z" fill="#fff" ${S}/><circle cy="-33" r="7" fill="#fff" ${S}/><path d="M-19 16h38v10h-38z" fill="#ffd23f" ${S}/><path d="M6 24h11v22H6z" fill="#ffd23f" ${S}/>` }),
    'bé khát': ROOM + kid(54, { m: 'khat' }) + drop(26, 34) + drop(82, 22, .8) + thought(glass(128, 32)),
    'bé uống nước': ROOM + kid(80, { m: 'thuong', r: 'M12 67L30 74L18 58' }) + glass(88, 54, .95),
    'tay bẩn': `<path d="M0 0H160V120H0z" fill="#fff0d0"/>${[44, 116].map((x, i) => `<g transform="translate(${x} 62) scale(${i ? -1 : 1} 1)"><path d="M-22 40V8L-24-20q0-7 6-7t6 7l2 14V-34q0-7 6-7t6 7v26l3-24q1-7 7-6t6 8l-3 28 8-9q5-5 9-1t0 9L8 28V44z" fill="${SKIN}" ${S}/><g fill="#7a4a22"><circle cx="-6" cy="14" r="9"/><circle cx="8" cy="4" r="6"/><circle cx="-14" cy="-4" r="5"/><circle cx="2" cy="30" r="6"/><circle cx="0" cy="-26" r="4"/></g></g>`).join('')}`,
    'bé rửa tay': ROOM + `<path d="M84 74h66l-8 22H92z" fill="#fff" ${S}/><path d="M112 96h12v14h-12z" fill="#fff" ${S}/><path d="M132 74V44q0-8-10-8h-6v10" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M132 74V44q0-8-10-8h-6v10" fill="none" stroke="#b8c4d6" stroke-width="5" stroke-linecap="round"/><path d="M115 50V74" stroke="#3fa9f5" stroke-width="6" stroke-linecap="round"/>${kid(56, { l: 'M-6 70L36 66', r: 'M12 66L54 62' })}<g fill="#fff" stroke="#7ab8e6" stroke-width="2.500"><circle cx="104" cy="60" r="8"/><circle cx="96" cy="48" r="6"/><circle cx="118" cy="68" r="6"/></g>`,
    'cây héo': SKY + `<g transform="translate(-8 0) translate(80 106) scale(1.15) translate(-80 -106)">${droop(80)}</g>`,
    'bé tưới cây': SKY + plant(124) + kid(44, { r: 'M12 67L34 58' }) + `<path d="M72 34h26v26H72z" fill="#3f8fff" ${S}/><path d="M98 52L112 38" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M72 40q-14 8 0 18" fill="none" ${S} stroke-width="5"/>${drop(116, 48, .7)}${drop(126, 46, .7)}${drop(120, 60, .7)}`,
    'bóng bay mất': `${R('#a9e3ff', 104)}${cloud(22, 40)}${cloud(112, 66)}${balloon(82, 34, 20)}<path d="M60 84V74M82 90V80M104 84V74" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${em('🌳', 24, 108, 26)}${em('🌳', 140, 108, 26)}`,
    'bé khóc': ROOM + kid(80, { m: 'buon', l: 'M-12 67L-26 62L-22 50', r: 'M12 67L26 62L22 50' }) + drop(64, 60, 1.1) + drop(97, 60, 1.1) + drop(52, 80) + drop(109, 80),
    'đường trơn': `<path d="M0 0H160V120H0z" fill="#b9d3e6"/><path d="M52 34H108L156 120H4z" fill="#7d8799" ${S}/><path d="M80 38V50M80 60V74M80 86V108" stroke="#fff" stroke-width="5"/>${puddle(56, 98, 26)}${puddle(108, 76, 20)}<g transform="translate(130 34)"><path d="M0-26L26 18H-26z" fill="#ffd23f" ${S}/><path d="M0-12V4M0 11v1" ${S} stroke-width="6"/></g>`,
    'bé ngã': SKY + `<g transform="translate(24 24) rotate(-72 70 78)">${kid(80, { m: 'tho', l: 'M-12 67L-26 54', r: 'M12 67L28 58' })}</g>${em('💫', 126, 60, 32)}`,
    'bé gieo hạt': `${R('#d3f0ff', 90, '#9a6238')}${kid(50, { r: 'M12 67L38 56' })}<g fill="#5b3a24" stroke="${K}" stroke-width="2"><ellipse cx="92" cy="66" rx="4" ry="6"/><ellipse cx="102" cy="78" rx="4" ry="6"/><ellipse cx="90" cy="84" rx="4" ry="6"/></g><path d="M74 96q20-10 44 0z" fill="#7a4a22" ${S}/>`,
    'cây mọc lên': `${R('#d3f0ff', 90, '#9a6238')}<path d="M80 96V44" stroke="#2f8f3f" stroke-width="7" stroke-linecap="round"/>${leaf(80, 74, -12, '#5fc95a')}${leaf(80, 66, 190, '#5fc95a')}${leaf(80, 46, -40, '#5fc95a')}${leaf(80, 48, 220, '#5fc95a')}<path d="M54 98q26-14 52 0z" fill="#7a4a22" ${S}/><path d="M134 76V34M122 46l12-13 12 13" fill="none" stroke="#2fae5a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    'bé mở hộp': ROOM + kid(46, { r: 'M12 67L36 64' }) + `<path d="M84 72h54v34H84z" fill="#ff8fb8" ${S}/><path d="M84 70L66 48L118 40L138 70z" fill="#ffc2d8" ${S}/><path d="M106 72h10v34h-10z" fill="#ffd23f" ${S}/>`,
    'bé lấy quà ra': ROOM + `<path d="M104 78h46v28h-46z" fill="#ff8fb8" ${S}/><path d="M122 78h10v28h-10z" fill="#ffd23f" ${S}/>` + kid(60, { l: 'M-12 67L-26 46', r: 'M12 67L26 46' }) + em('🧸', 100, 62, 44),
    'bé thổi bóng': SKY + kid(62, { m: 'tho', r: 'M12 67L30 60' }) + `<circle cx="84" cy="54" r="10" fill="#ff5c6c" ${S}/><path d="M104 42l10-6M106 54h12M104 66l10 6" stroke="#7fa3c4" stroke-width="4" stroke-linecap="round"/>`,
    'bóng to lên': SKY + kid(40, { r: 'M12 67L30 60' }) + `<circle cx="106" cy="52" r="42" fill="#ff5c6c" ${S}/><ellipse cx="90" cy="34" rx="9" ry="13" fill="#fff" opacity=".8"/>`,
    'bé thích táo': ROOM + kid(48, { r: 'M12 67L30 56' }) + em('🍎', 110, 92, 50) + heart(108, 34),
    'bé thích chuối': ROOM + kid(48, { r: 'M12 67L30 56' }) + em('🍌', 110, 92, 50) + heart(108, 34),
    'nhà có mèo': SKY + house + em('🐈', 122, 108, 44), 'nhà có chó': SKY + house + em('🐕', 122, 108, 44),
    'rùa đi chậm': `${R('#d3f0ff', 84, '#e8cf9a')}${em('🐢', 112, 98, 50)}${em('🐌', 34, 100, 32)}${cloud(28, 36)}`,
    'rùa vẫn về đích': `${R('#d3f0ff', 84, '#e8cf9a')}<path d="M18 100V22M142 100V22" ${S} stroke-width="6"/><path d="M18 20H142V42H18z" fill="#fff" ${S}/><path d="${Array.from({ length: 12 }, (_, i) => `M${20 + i * 10} ${i % 2 ? 31 : 21}h10v10h-10z`).join('')}" fill="${K}"/>${em('🐢', 80, 98, 50)}${em('🎉', 118, 68, 26)}`,
    'kiến nhỏ': SKY + `<g transform="translate(6 -8) rotate(-24 60 60) scale(2.900)"><path d="M9 25Q21 9 39 19Q27 35 9 25z" fill="#5fc95a" stroke="${K}" stroke-width="1.200"/><path d="M13 24L33 20" stroke="#2f8f3f" stroke-width="1.200"/></g>${em('🐜', 128, 106, 17)}<circle cx="128" cy="100" r="17" fill="none" stroke="#ff5c6c" stroke-width="4"/>`,
    'kiến khoẻ': SKY + em('🐜', 80, 108, 44) + em('🍞', 80, 66, 60) + em('💪', 136, 100, 28),
    'hộp to': ROOM + box(66, 16, 84, 88) + kid(32, { m: 'tho' }),
    'hộp nhẹ': ROOM + `<g transform="translate(18 27) scale(.76)">${kid(80, { l: 'M-12 67L-26 80', r: 'M12 67L32 44L26 14' })}<g transform="translate(0 -16)">${box(38, -8, 84, 32)}</g></g><path d="M124 50c14-10 22-2 14 6s-4 14 6 10" fill="none" stroke="#7fa3c4" stroke-width="4" stroke-linecap="round"/>`,
    'bé không khóc': SKY + kid(74, { r: 'M12 67L30 54' }) + em('👍', 114, 58, 34) + `<path d="M60 88h14v9H60z" fill="#fff" ${S} stroke-width="2.500"/><path d="M67 90v5M64.500 92.500h5" stroke="#e8323f" stroke-width="2"/>`,
    'đèn màu đỏ': ROOM + `<g transform="translate(-10 0) translate(70 104) scale(1.600) translate(-70 -104)">${lamp(70, 104, 0)}</g>${swatch('#ff5c6c')}`,
    'đèn ở trên bàn': ROOM + table(34, 92, 66) + lamp(80, 64, 0) + `<path d="M140 22V54M130 44l10 12 10-12" fill="none" stroke="#3f8fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    'chậu cây màu cam': ROOM + plant(64) + swatch('#ff9a3d'),
    'cây có ba lá': ROOM + plant(80) + [[116, 60, 1], [42, 56, 2], [98, 24, 3]].map(([x, y, n]) => `<text x="${x}" y="${y}" font-size="22" font-weight="900" text-anchor="middle" fill="#3f6fd0">${n}</text>`).join(''),
    'xà phòng màu hồng': ROOM + `<path d="M28 74q0-14 14-14h40q14 0 14 14v8q0 14-14 14H42q-14 0-14-14z" fill="#ff9fc8" ${S}/><path d="M42 70h34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${swatch('#ff9fc8')}`,
    'bé có hai tay': ROOM + kid(80, { l: 'M-12 67L-34 42', r: 'M12 67L34 42' }) + em('✋', 38, 40, 28) + em('✋', 122, 40, 28),
    'chân vẫn ướt': `${R('#b9d3e6', 90, '#8fc47a')}${puddle(80, 104, 54)}${kid(80, coat('buon'))}${drop(52, 88)}${drop(108, 88)}${drop(40, 74, .8)}${drop(120, 74, .8)}<path d="M58 106q22 10 44 0" fill="none" stroke="#fff" stroke-width="3"/>`,
    'gió thổi bay mũ': SKY + wind + kid(66, { m: 'tho', r: 'M12 67L34 46' }) + `<g transform="translate(126 40) rotate(24)">${HAT}</g>`,
  };
  const art = t => `<svg class="NC-a" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">${ART[t]}</svg>`;
  const say1 = t => cap(t) + '.', join = (a, w, b) => `${cap(a)} ${w} ${b}.`;

  // ---------- từ nối: mỗi từ một màu, một kí hiệu
  const AR = 'fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"';
  const W = {
    'vì': ['#8d5be0', `<path d="M50 30H12M26 14L10 30L26 46" ${AR}/>`], 'nên': ['#2a9d52', `<path d="M10 30H48M34 14L50 30L34 46" ${AR}/>`],
    'rồi': ['#2f7fe8', `<g fill="#fff"><circle cx="15" cy="30" r="13"/><circle cx="46" cy="30" r="13"/></g><g font-size="20" font-weight="900" text-anchor="middle" fill="${K}"><text x="15" y="37">1</text><text x="46" y="37">2</text></g>`],
    'và': ['#d9731a', `<path d="M30 10V50M10 30H50" ${AR}/>`], 'nhưng': ['#d8315b', `<path d="M10 44V26q0-12 12-12h8q12 0 12 12v20M30 36L42 48L54 36" ${AR}/>`],
  };
  const word = w => `<span class="NC-in" style="background:${W[w][0]}"><svg viewBox="0 0 60 60">${W[w][1]}</svg><b>${w}</b></span>`;

  // ---------- kho câu
  // [kết quả, lý do]. no: những lý do khác cũng nghe được, không đem làm thẻ sai
  const VI = [
    { k: 'mua', e: 'bé mặc áo mưa', c: 'trời mưa', no: ['lanh'] }, { k: 'nang', e: 'bé đội mũ', c: 'trời nắng', no: ['mua', 'lanh'] }, { k: 'toi', e: 'bé bật đèn', c: 'phòng tối', no: ['mua'] },
    { k: 'lanh', e: 'bé mặc áo ấm', c: 'trời lạnh', no: ['mua', 'toi'] }, { k: 'khat', e: 'bé uống nước', c: 'bé khát', no: ['nang'] }, { k: 'ban', e: 'bé rửa tay', c: 'tay bẩn', no: [] }, { k: 'heo', e: 'bé tưới cây', c: 'cây héo', no: ['nang'] },
  ];
  // chuyện buồn kéo theo chuyện buồn: ở đây "nhưng" sai hẳn, nên được bày đủ ba thẻ
  const BUON = [{ k: 'khoc', e: 'bé khóc', c: 'bóng bay mất' }, { k: 'nga', e: 'bé ngã', c: 'đường trơn' }];
  const ALL = [...VI, ...BUON], fits = (e, c) => e === c || e.no.includes(c.k);
  const ROI = [['bé gieo hạt', 'cây mọc lên'], ['bé mở hộp', 'bé lấy quà ra'], ['bé thổi bóng', 'bóng to lên']].map(p => [...p, 'rồi', ['vì', 'nhưng']]);
  const VA = [['bé thích táo', 'bé thích chuối'], ['nhà có mèo', 'nhà có chó']].map(p => [...p, 'và', ['vì', 'nên']]);
  const NHUNG = [['rùa đi chậm', 'rùa vẫn về đích', ['vì', 'nên']], ['kiến nhỏ', 'kiến khoẻ', ['vì', 'rồi']], ['hộp to', 'hộp nhẹ', ['nên', 'rồi']], ['bé ngã', 'bé không khóc', ['vì', 'nên']]].map(([a, b, o]) => [a, b, 'nhưng', o]);
  const CHUOI = [
    { k: 'mua', p: ['trời mưa', 'bé mặc áo mưa', 'chân vẫn ướt'], w: ['nên', 'nhưng'], x: 'vì' }, { k: 'mu', p: ['trời nắng', 'bé đội mũ', 'gió thổi bay mũ'], w: ['nên', 'nhưng'], x: 'vì' },
    { k: 'tron', p: ['đường trơn', 'trời mưa', 'bé ngã'], w: ['vì', 'nên'], x: 'nhưng' },
  ];
  const TOT = [['toi', 'đèn màu đỏ', 'đèn ở trên bàn'], ['heo', 'chậu cây màu cam', 'cây có ba lá'], ['ban', 'xà phòng màu hồng', 'bé có hai tay']];
  const NGUOC = ['mua', 'nang', 'lanh', 'toi'], by = k => ALL.find(x => x.k === k);
  const chain = q => `${cap(q.p[0])} ${q.w[0]} ${q.p[1]} ${q.w[1]} ${q.p[2]}.`;

  const MEAN = { 'vì': 'Sau từ vì là lý do.', 'nên': 'Sau từ nên là kết quả.', 'rồi': 'Từ rồi nói việc trước, việc sau.', 'và': 'Từ và gộp hai điều lại.', 'nhưng': 'Sau từ nhưng là điều bất ngờ.' };
  const NOT = { 'vì': 'Tranh này không phải lý do.', 'nên': 'Tranh này không phải kết quả.', 'rồi': 'Ở đây không có trước, sau.', 'nhưng': 'Ở đây không có gì bất ngờ.' }, NAME = w => `Từ ${w}.`;
  const P = {
    why: 'Vì sao thế? Con chọn lý do nhé.', then: 'Vậy bé làm gì?', which: 'Từ nào nối được hai tranh này?', match: 'Con đưa mỗi lý do về đúng cầu nhé.', bug: 'Có một cầu nói ngược. Con tìm nhé.', fine: 'Cầu này nói đúng rồi.',
    three: 'Con tìm hai từ để nối ba tranh nhé.', best: 'Lý do nào đúng nhất?', fact: 'Điều này đúng, nhưng chưa nói vì sao.', talk: 'Con nói lại cả câu nhé.', end: 'Cầu nào cũng nối xong rồi! Con nói câu thật đủ ý!',
  };

  const CSS = `
.q_vinen3 .NC-a{display:block;width:100%;height:100%;border-radius:16px}
.NC-p{border:6px solid ${K};border-radius:24px;background:#fff;overflow:hidden;box-sizing:border-box;flex:none}
.NC-p.q{background:#fffaf0;border-style:dashed;display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:#a99bc8}
.q_vinen3 .NC-p.Q-lit{transform:scale(1.05);border-color:#ff9a1f}
.q_vinen3 .over{background:#fff1a8}
.NC-in{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:100%;border-radius:18px;color:#fff;font-size:50px;font-weight:900;line-height:1;box-sizing:border-box;padding:0 8px}
.NC-in svg{width:52px;height:52px;flex:none}
.NC-s{position:relative;width:820px;height:440px}
.NC-s .NC-p{position:absolute;top:0;width:270px;height:206px}
.NC-land{position:absolute;left:0;top:270px;width:820px;height:170px}
.NC-pl{position:absolute;left:285px;top:278px;width:250px;height:96px;border:6px dashed #fff;border-radius:24px;box-sizing:border-box;background:rgba(255,255,255,.35)}
.NC-pl.on,.NC-w.on{border:6px solid ${K};background:#fff}
.NC-h{position:absolute;left:110px;top:206px;font-size:66px;line-height:76px;transition:transform 1.5s ease-in-out}
.NC-h i{display:block;font-style:normal;transform:scaleX(-1)}
.NC-h.no i{animation:NC-no .5s 2}
@keyframes NC-no{25%{transform:scaleX(-1) rotate(12deg)}75%{transform:scaleX(-1) rotate(-12deg)}}
.q_vinen3 .K3-card.NC-c{width:244px;min-width:0;height:190px;padding:0;overflow:hidden;border-radius:26px}
.q_vinen3 .K3-card.NC-k{width:224px;min-width:0;height:136px;padding:8px;border-radius:28px}
.NC-k .NC-in{font-size:40px;gap:6px;padding:0}.NC-k .NC-in svg{width:40px;height:40px}
.NC-r{display:flex;align-items:center;gap:0}
.NC-r .NC-p{width:236px;height:180px}
.NC-w{width:176px;height:92px;margin:0 -3px;border:6px solid ${K};box-sizing:border-box;border-radius:20px;background:#fff;flex:none}
.NC-col{display:flex;flex-direction:column;gap:18px;align-items:center;margin-right:60px}
.q_vinen3 .NC-sl{border:6px dashed ${K};border-radius:24px;background:rgba(255,255,255,.6);box-sizing:border-box;flex:none}
.NC-r .NC-sl{width:236px;height:180px}
.NC-m{padding:0;border:6px solid ${K};border-radius:24px;background:#fff;box-sizing:border-box;overflow:hidden;color:${K};font-family:inherit;flex:none;cursor:grab}
.NC-m.pi{width:236px;height:180px}.NC-m.wo{width:188px;height:100px}
.NC-m.wo .NC-in{font-size:36px;gap:5px;padding:0;border-radius:16px}.NC-m.wo svg{width:36px;height:36px}
.NC-sl .NC-m{margin:-6px}
.NC-t{display:flex;gap:18px;align-items:center}
.NC-ch{position:relative;width:824px;height:400px}
.NC-ch .NC-p{position:absolute;top:0;width:256px;height:194px}.NC-ch .NC-sl{position:absolute;top:226px;width:188px;height:100px}
.NC-ch svg.NC-ar{position:absolute;left:0;top:190px;width:824px;height:120px}
.NC-b{padding:10px 14px;border:6px solid ${K};border-radius:30px;background:#bfeaff;box-shadow:0 8px 0 ${K};display:flex;align-items:center;font-family:inherit}
.NC-b .NC-p{width:220px;height:166px;transition:transform .7s}.NC-b .NC-w{width:180px;height:84px}.NC-b .NC-in{font-size:44px}
.NC-joy .NC-p{animation:NC-hop .5s 2}
@keyframes NC-hop{50%{transform:translateY(-10px)}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c6ecff"/><circle cx="120" cy="190" r="52" fill="#ffe37a"/><g fill="#fff" opacity=".9"><path d="M940 170q-28-2-22-26t34-18q14-28 42-14t22 28q24 0 20 16t-24 14z"/><path d="M90 330q-22-2-18-20t28-14q10-22 32-10t18 22q18 0 16 12t-20 10z"/></g><path d="M0 430q200-90 420-20t460-30 400 40V800H0z" fill="#b5e39a"/><path d="M0 560q260-60 620-10t660-30V800H0z" fill="#95d179"/><g fill="#fff"><circle cx="80" cy="500" r="8"/><circle cx="1180" cy="560" r="8"/><circle cx="1120" cy="700" r="8"/><circle cx="1220" cy="460" r="7"/></g></svg>`;
  const LAND = `<svg class="NC-land" viewBox="0 0 820 170"><path d="M170 60H650V150q-60 20-240 20T170 150z" fill="#4ab4f0"/><path d="M230 126q20-12 40 0t40 0M430 140q20-12 40 0t40 0M330 150q16-10 32 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g ${S} stroke-width="5"><path d="M4 12H200q-2 60 34 150H4z" fill="#a9713e"/><path d="M816 12H620q2 60-34 150H816z" fill="#a9713e"/><path d="M4 12H204v20H4zM816 12H616v20H816z" fill="#67b84a"/><path d="M196 14H292V38H196zM528 14H624V38H528z" fill="#d9a05c"/></g></svg>`;

  function rounds(c, lv) {
    let turn = 0;
    // sau mỗi hai câu thì mời bé nói lại
    const full = async t => { await c.say(t); if (turn++ % 2 === 0) { await c.say(P.talk); await c.nap(2400); } };
    const pc = (t, cls = '') => G.el('div', 'NC-p ' + cls, t ? art(t) : '?');
    // sân khấu cây cầu: hai tranh, một nhịp giữa, nhím đi qua
    const stage = (a, b, w) => {
      const el = G.el('div', 'NC-s', LAND), L = pc(a), Rr = pc(b, b ? '' : 'q'), pl = G.el('div', 'NC-pl'), h = G.el('div', 'NC-h', '<i>🦔</i>'); L.style.left = 0; Rr.style.right = 0; el.append(L, Rr, pl, h);
      const setW = x => { pl.innerHTML = x ? word(x) : ''; pl.classList.toggle('on', !!x); }, setR = x => { Rr.innerHTML = x ? art(x) : '?'; Rr.classList.toggle('q', !x); };
      const go = async () => { h.style.transform = 'translateX(480px)'; G.sfx('pop'); await c.nap(1500); }, back = async () => { h.style.transform = 'translateX(110px)'; await c.nap(900); c.retrigger(h, 'no'); G.sfx('wrong'); await c.nap(700); h.style.transform = ''; };
      setW(w); return { el, L, R: Rr, pl, setW, setR, go, back };
    };
    // thẻ lựa chọn cũng kéo được vào chỗ trống; thả hụt không tính sai
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')];
    const pull = target => {
      const row = c.main.querySelector('.K3-cards'); let skip = false;
      row.addEventListener('click', e => { if (skip && e.isTrusted) { e.stopPropagation(); e.preventDefault(); } }, true);
      cards().forEach(el => c.drag(el, { targets: () => [target], can: () => !el.disabled && !el.classList.contains('g-locked'), drop: t => { skip = true; setTimeout(() => { skip = false; }, 60); if (t) el.click(); } }));
    };
    const first = (r, f) => { if (!r && !G.CITY_RUN) pull(f); };          // trong phố thì bé đi bộ tới thẻ, không kéo

    // chọn tranh lý do (w = 'vì') hoặc tranh kết quả (w = 'nên')
    const chon = (p, n, w = 'vì') => () => {
      const vi = w === 'vì', a = vi ? p.e : p.c, b = x => vi ? x.c : x.e, st = stage(a, null, w), bads = any(VI.filter(x => vi ? !fits(p, x) : !fits(x, p)), n - 1);
      return c.choice({
        key: `${vi ? 'lydo' : 'ketqua'}-${p.k}`, label: join(a, w, b(p)), scene: st.el, options: [p, ...bads].map(x => ({ t: b(x), ok: x === p, cls: 'NC-c', html: art(b(x)) })),
        ask: async r => { first(r, st.R); await c.lit(st.L, say1(a)); await c.say(vi ? P.why : P.then); },
        explain: async o => { st.setR(o.t); await c.say(say1(o.t)); await st.back(); await c.lit(st.R, NOT[w]); st.setR(null); }, brief: () => c.say(join(a, w, b(p))),
        after: async () => { st.setR(b(p)); await st.go(); await full(join(a, w, b(p))); },
      });
    };
    // chọn từ nối cho hai tranh
    const noi = ([a, b, w, off]) => () => {
      const st = stage(a, b);
      return c.choice({
        key: `noi-${w === 'vì' ? 'vi' : w === 'nên' ? 'nen' : w === 'rồi' ? 'roi' : w === 'và' ? 'va' : 'nhung'}-${ID[a]}`, label: join(a, w, b), scene: st.el, pair: [a, b], options: [w, ...off].map(x => ({ w: x, ok: x === w, cls: 'NC-k', html: word(x) })),
        ask: async r => { first(r, st.pl); await c.lit(st.L, say1(a)); await c.lit(st.R, say1(b)); await c.say(P.which); for (const el of cards()) await c.lit(el, NAME(el._o.w)); },
        explain: async o => { st.setW(o.w); await c.say(MEAN[o.w]); await st.back(); await c.lit(st.R, NOT[o.w]); st.setW(null); }, brief: () => c.say(join(a, w, b)),
        after: async () => { st.setW(w); await st.go(); await full(join(a, w, b)); },
      });
    };
    const viQ = (p, off) => noi([p.e, p.c, 'vì', off]), nenQ = (p, off) => noi([p.c, p.e, 'nên', off]);
    // đồ rời đặt vào chỗ trống: kéo, hoặc chạm để vào chỗ trống đầu tiên, chạm lại để lấy ra
    const xep = (q, items, kind, scene, slots) => {
      let M = [], tray; const at = i => slots[i].firstChild, home = m => tray.append(m);
      const put = (m, s) => { if (s === tray) return home(m); if (s.firstChild && s.firstChild !== m) { const o = s.firstChild, from = m.parentNode; from === tray ? home(o) : from.append(o); } s.append(m); };
      const want = i => M.find(m => m._v === q.ans[i]);
      return c.make({
        ...q,
        build(host, api) {
          host.append(scene); tray = G.el('div', 'NC-t'); api.row.append(tray);
          M = G.shuffle(items).map(v => { const m = G.el('button', 'NC-m ' + kind, kind === 'wo' ? word(v) : art(v)); m._v = v; tray.append(m); return api.drag(m, { targets: () => [...slots, tray], drop: t => t && put(m, t), tap: () => { if (m.parentNode !== tray) return home(m); const s = slots.find(x => !x.firstChild); if (s) put(m, s); } }); });
          q.tray = () => M;
        },
        ready: () => slots.every(s => s.firstChild), check: () => { const i = slots.findIndex((s, k) => at(k)._v !== q.ans[k]); return i < 0 || { i, v: at(i)._v }; },
        reset: () => M.forEach(home), async solve(fast) { M.forEach(home); for (let i = 0; i < slots.length; i++) { put(want(i), slots[i]); if (!fast) { G.sfx('pop'); await c.nap(700); } } }, wrong() { M.forEach(home); put(want(0), slots[1]); put(want(1), slots[0]); },
      });
    };
    // hai cầu "vì", hai lý do
    const doi = () => {
      let p, q; do { [p, q] = any(VI, 2); } while (fits(p, q) || fits(q, p));
      const col = G.el('div', 'NC-col'), S2 = [p, q].map(x => { const r = G.el('div', 'NC-r'), s = G.el('div', 'NC-sl'); r.append(pc(x.e), G.el('div', 'NC-w', word('vì')), s); col.append(r); return s; }), rows = [...col.children];
      return xep({
        key: `doi-${p.k}-${q.k}`, label: `Hai lý do: ${p.e}, ${q.e}`, ans: [p.c, q.c],
        ask: async () => { await c.lit(rows[0].children[0], say1(p.e)); await c.lit(rows[1].children[0], say1(q.e)); await c.say(P.match); },
        explain: async r => { await c.lit(S2[r.i], say1(r.v)); await c.lit(S2[r.i], NOT['vì']); }, after: async () => { for (const [i, x] of [p, q].entries()) { rows[i].classList.add('NC-joy'); await c.say(join(x.e, 'vì', x.c)); } },
      }, [p.c, q.c], 'pi', col, S2);
    };
    // ba tranh, hai từ nối
    const chuoi = q => () => {
      const el = G.el('div', 'NC-ch', `<svg class="NC-ar" viewBox="0 0 824 120"><path d="M110 8Q112 86 186 86M320 86Q386 86 394 8M430 8Q438 86 504 86M638 86Q712 86 714 8" fill="none" stroke="#a9713e" stroke-width="16" stroke-linecap="round"/></svg>`), pics = q.p.map((t, i) => { const e = pc(t); e.style.left = i * 284 + 'px'; el.append(e); return e; }), S2 = [0, 1].map(i => { const s = G.el('div', 'NC-sl'); s.style.left = 176 + i * 284 + 'px'; el.append(s); return s; });
      const Q = {
        key: 'chuoi-' + q.k, label: chain(q), ans: q.w, pics: q.p, words: [...q.w, q.x],
        ask: async r => { for (const [i, e] of pics.entries()) await c.lit(e, say1(q.p[i])); await c.say(P.three); if (!r) for (const m of Q.tray()) await c.lit(m, NAME(m._v)); },
        explain: async r => { await c.lit(S2[r.i], MEAN[r.v]); await c.lit(pics[r.i + 1], NOT[r.v]); }, after: async () => { el.classList.add('NC-joy'); await c.say(chain(q)); await c.say(P.talk); await c.nap(2800); },
      };
      return xep(Q, Q.words, 'wo', el, S2);
    };
    // ba cầu, một cầu nói ngược
    const nguoc = () => {
      const [x, y, z] = any(NGUOC, 3).map(by), col = G.el('div', 'NC-col'); col.style.marginRight = '44px';
      const T = G.shuffle([[x.c, 'vì', x.e, 1], [y.e, 'vì', y.c], [z.c, 'nên', z.e]]).map(([a, w, b, ok]) => { const el = G.el('button', 'NC-b'); el.append(pc(a), G.el('div', 'NC-w', word(w)), pc(b)); col.append(el); return { el, ok: !!ok, s: join(a, w, b) }; });
      return c.tap({
        key: 'nguoc-' + x.k, label: 'Tìm câu nói ngược: ' + join(x.c, 'vì', x.e), scene: col, targets: T, reshuffle: () => G.shuffle(T).forEach(t => col.append(t.el)),
        ask: async () => { await c.say(P.bug); for (const el of [...col.children]) await c.lit(el, T.find(t => t.el === el).s); },
        explain: t => c.lit(t.el, [t.s, P.fine]), brief: () => c.say(MEAN['vì']),
        after: async () => { const el = T.find(t => t.ok).el, [l, , r] = el.children; l.style.transform = 'translateX(394px)'; r.style.transform = 'translateX(-394px)'; G.sfx('pop'); await c.nap(800); await c.say(join(x.e, 'vì', x.c)); },
      });
    };
    // cả ba điều đều đúng, chỉ một điều là lý do
    const tot = ([k, f, g]) => () => {
      const p = by(k), st = stage(p.e, null, 'vì');
      return c.choice({
        key: 'tot-' + k, label: `Lý do đúng nhất: ${p.e} vì ${p.c}`, scene: st.el, options: [p.c, f, g].map((t, i) => ({ t, ok: !i, cls: 'NC-c', html: art(t) })),
        ask: async r => { first(r, st.R); await c.lit(st.L, say1(p.e)); await c.say(P.best); for (const el of cards()) await c.lit(el, say1(el._o.t)); },
        explain: async o => { st.setR(o.t); await c.say(say1(o.t)); await st.back(); await c.say(P.fact); st.setR(null); }, brief: () => c.say(join(p.e, 'vì', p.c)), after: async () => { st.setR(p.c); await st.go(); await full(join(p.e, 'vì', p.c)); },
      });
    };

    const mixQ = () => { const b = one(BUON); return Math.random() < .5 ? nenQ(b, ['vì', 'nhưng']) : viQ(b, ['nên', 'nhưng']); };
    if (lv === 1) { const s = any(VI, 4); return [chon(s[0], 2), chon(s[1], 2), doi, chon(s[2], 3), chon(s[3], 3)]; }
    if (lv === 2) {
      const s = any(VI, 3), flip = G.shuffle([nenQ(s[0], ['vì']), viQ(s[0], ['nên'])]);       // cùng hai tranh, đổi chỗ thì đổi từ
      return [...flip, chon(s[1], 3, 'nên'), noi(one(ROI)), noi(one(VA)), mixQ()];
    }
    return [noi(one(NHUNG)), nguoc, chuoi(CHUOI[2]), ...G.shuffle([mixQ(), tot(one(TOT))]), chuoi(one(CHUOI.slice(0, 2)))];
  }
  // mã câu không dấu cho sổ học
  const ID = {}; Object.keys(ART).forEach(t => { ID[t] = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/ /g, ''); });

  const uniq = a => [...new Set(a)];
  G.Q.add({
    id: 'vinen', fresh: true, area: 'tv', skill: 'tv.noicau', trains: ['tv.cau'],
    title: 'Cầu Nối Câu', icon: '🌉', who: '🦔',
    story: h => `${h} ơi, nhím muốn qua cầu. Cầu cần từ nối!`,
    goals: ['Mình tìm lý do cho từ vì nhé.', 'Mình chọn từ nối hai tranh nhé.', 'Thử thách khó đây! Mình tìm cầu nói ngược nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => uniq([...Object.values(P), ...Object.values(MEAN), ...Object.values(NOT), ...Object.keys(W).map(NAME), ...Object.keys(ART).map(say1), ...ALL.flatMap(p => [join(p.e, 'vì', p.c), join(p.c, 'nên', p.e)]), ...NGUOC.map(by).map(p => join(p.c, 'vì', p.e)), ...[...ROI, ...VA, ...NHUNG].map(([a, b, w]) => join(a, w, b)), ...CHUOI.map(chain)]),
  });
})();


// ===== Nhiệm vụ "Thám Tử Vì Sao" (visao) — nói được lý do "Con biết vì…": gộp cho đủ mười, đổi chỗ hai số, dùng phép cộng để biết phép trừ =====
(function () {
  const X = G.XK, K = X.K, N = G.NUM, any = (a, n) => G.shuffle(a).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1);
  G.learn.SKILLS['toan.visao'] = 'Giải thích "Con biết vì…"';
  const A = '#3f8fff', B = '#ff9a3d';
  // khung mười: a ô xanh, b ô cam; quá mười thì sang khung thứ hai
  const frame = (a, b, w = 200) => { const n = a + b > 10 ? 2 : 1, H = n * 88 + (n - 1) * 10; let o = ''; for (let i = 0; i < n * 10; i++) { const f = Math.floor(i / 10), x = 4 + (i % 5) * 38, y = 4 + Math.floor((i % 10) / 5) * 40 + f * 98; o += `<rect x="${x}" y="${y}" width="38" height="40" fill="#fff" stroke="${K}" stroke-width="3"/>${i < a + b ? `<circle cx="${x + 19}" cy="${y + 20}" r="13" fill="${i < a ? A : B}" stroke="${K}" stroke-width="3"/>` : ''}`; } return `<svg viewBox="0 0 198 ${H}" style="width:${w}px;height:${w * H / 198}px">${o}</svg>`; };
  const SMALL = [[3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 2], [6, 3], [5, 4], [7, 2]], TEN = [[9, 2], [9, 3], [9, 4], [9, 5], [8, 3], [8, 4], [8, 5], [8, 6], [7, 4], [7, 5], [7, 6]], SUB = [[11, 9], [12, 9], [13, 9], [11, 8], [12, 8], [13, 8], [14, 8], [11, 7], [12, 7], [13, 7]];
  const eq = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, why1 = (a, b) => `Con biết vì ${N[a]} với ${N[b]} là ${N[a + b]}.`, ten = (a, b) => `Con biết vì ${N[a]} thêm ${N[10 - a]} là mười.`, more = (a, b) => `Mười thêm ${N[a + b - 10]} là ${N[a + b]}.`;
  const split = (b, k) => `Mình tách ${N[b]} thành ${N[k]} và ${N[b - k]}.`, ask = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng mấy?`, swap = (a, b) => `Con biết vì đổi chỗ hai số thì tổng vẫn là ${N[a + b]}.`, sub = (t, a) => `${cap(N[t])} trừ ${N[a]} bằng ${N[t - a]}.`, inv = (t, a) => `Con biết vì ${N[t - a]} cộng ${N[a]} bằng ${N[t]}.`, count = (x, y) => `Tranh này có ${N[x]} chấm xanh và ${N[y]} chấm cam.`, need = a => `${cap(N[a])} cần thêm ${N[10 - a]} mới đủ mười.`;
  const P = {
    proof: 'Tranh nào giúp con giải thích?', fill: 'Con chạm chấm cam để lấp đầy khung mười.', full: 'Khung mười chưa đầy. Con nhìn ô còn trống nhé.', over: 'Còn bao nhiêu ở ngoài thì cộng thêm vào mười.', known: 'Con đã biết phép tính ở trên rồi.', swapQ: 'Vậy phép tính bên dưới bằng mấy?', swapW: 'Hai số vẫn như cũ, chỉ đổi chỗ thôi.',
    invQ: 'Phép cộng nào giúp con biết điều này?', invW: 'Con tìm phép cộng có đủ ba số giống phép trừ.', bug: 'Quái giải thích sai một bước. Con tìm bước sai nhé.', fine: 'Bước này đúng rồi.', bugA: 'Quái tách số bị nhầm.', half: 'Dấu bằng nghĩa là hai bên bằng nhau.', miss: 'Mười cộng mấy thì bằng bên kia?',
    talk: 'Con nói theo mình nhé.', end: 'Con giải thích hay quá! Thám tử nào cũng cần biết vì sao!',
  };
  const CSS = X.CSS + `
.q_visao3 .K3-card.VS-c{height:236px;min-width:0;width:222px;padding:0}
.VS-eq{font-size:76px;letter-spacing:4px;line-height:1.15}.VS-col{flex-direction:column;gap:6px}
.VS-w{display:flex;gap:40px;align-items:center}.VS-f{display:grid;grid-template-columns:repeat(5,72px);background:#fff;border:5px solid ${K};border-radius:14px;overflow:hidden}
.VS-f i{height:76px;border:2px solid ${K};display:flex;align-items:center;justify-content:center}.VS-f i b,.VS-d{width:54px;height:54px;border-radius:50%;border:4px solid ${K};display:block;padding:0}
.VS-p{display:grid;grid-template-columns:repeat(3,84px);gap:12px;background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:14px;min-height:190px;align-content:center}
.VS-d{width:84px;height:84px;background:${B}}
.VS-st{display:grid;gap:18px}.VS-st button{width:560px;height:118px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};font-size:58px;font-weight:900;color:${K}}
.VS-talk{font-size:120px;line-height:1.1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#e8ddff"/><g opacity=".5" fill="none" stroke="#b9a3ec" stroke-width="16"><circle cx="120" cy="300" r="60"/><path d="M164 344l50 50" stroke-linecap="round"/><circle cx="1150" cy="470" r="50"/><path d="M1186 506l42 42" stroke-linecap="round"/></g><g fill="#cdbbf5" font-family="Arial" font-weight="900" font-size="120"><text x="60" y="210">?</text><text x="1180" y="420">?</text></g><path d="M0 680H1280V800H0Z" fill="#a98be0"/><path d="M0 680H1280" stroke="${K}" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    // mời bé nói lý do bằng lời của mình
    const noi = async lines => { await c.say(P.talk); await c.say(lines); await c.nap(2200); };
    const panel = (...l) => G.el('div', 'K3-panel VS-col', l.map(x => `<div class="VS-eq">${x}</div>`).join(''));
    // chọn tranh chứng minh
    const tranh = ([a, b]) => () => {
      const big = a + b > 10, bads = any([[a - 1, b], [a + 1, b], [a, b + 1], [a, b - 1]].filter(([x, y]) => x > 0 && y > 0 && x + y <= 20 && (big ? x + y > 10 : x + y <= 10)), 2);
      return c.choice({
        key: `tranh-${a}-${b}`, label: `Tranh giải thích ${a} + ${b} = ${a + b}`, scene: panel(`${a} + ${b} = ${a + b}`), options: [[a, b], ...bads].map(([x, y], i) => ({ x, y, ok: !i, cls: 'VS-c', html: frame(x, y, big ? 150 : 200) })),
        ask: () => c.say([eq(a, b), P.proof]), explain: async (o, el) => { await c.lit(el, count(o.x, o.y)); await c.say(eq(a, b)); }, brief: () => c.say(count(a, b)), after: () => noi(big ? [ten(a, b), more(a, b)] : why1(a, b)),
      });
    };
    // lấp đầy khung mười bằng chấm cam (số đầu là 7 hoặc 8; với 9 thì chạm một lần là đủ, không có gì để nghĩ)
    const lap = ([a, b]) => () => {
      let n = 0, f, p, D = []; const k = 10 - a;
      const show = () => { f.innerHTML = Array.from({ length: 10 }, (_, i) => `<i>${i < a + n ? `<b style="background:${i < a ? A : B}"></b>` : ''}</i>`).join(''); D.forEach((d, i) => { d.style.visibility = i < b - n ? '' : 'hidden'; }); };
      return c.make({
        key: `lap-${a}-${b}`, label: `Gộp đủ mười: ${a} + ${b}`,
        build(host, api) {
          const w = G.el('div', 'VS-w'); f = G.el('div', 'VS-f'); p = G.el('div', 'VS-p'); w.append(f, p); host.append(panel(`${a} + ${b} = ?`), w);
          D = Array.from({ length: b }, () => { const d = G.el('button', 'VS-d'); d.setAttribute('aria-label', 'Chấm cam'); p.append(d); return api.on(d, () => { if (n < k) { n++; show(); } }); }); show();
        },
        ready: () => n > 0, check: () => n === k || 'full', reset() { n = 0; show(); }, wrong() { n = k - 1; show(); }, async solve(fast) { while (n < k) { n++; show(); if (!fast) { G.sfx('pop'); await c.nap(450); } } },
        ask: r => c.say(r ? P.fill : [ask(a, b), P.fill]), explain: () => c.lit(f, [P.full, need(a)]), brief: () => c.say(need(a)), after: async () => { await c.say(split(b, k)); await noi([ten(a, b), more(a, b)]); },
      });
    };
    const num = (key, label, scene, ok, bads, q, w, end) => () => c.choice({ key, label, scene, options: [ok, ...bads].map(x => ({ x, ok: x === ok, cls: 'num', html: x })), ask: () => c.say(q), explain: () => c.say(w), brief: () => c.say(end), after: () => noi(end) });
    const doi = ([a, b]) => num(`doi-${a}-${b}`, `${a} + ${b} = ${a + b}, vậy ${b} + ${a}`, panel(`${a} + ${b} = ${a + b}`, `${b} + ${a} = ?`), a + b, [a + b - 1, a + b + 1], [eq(a, b), P.swapQ], [P.known, P.swapW], swap(a, b));
    const bang = ([a, b]) => num(`bang-${a}-${b}`, `${a} + ${b} = 10 + mấy`, panel(`${a} + ${b} = 10 + ?`), a + b - 10, any([b, a + b - 9, a + b - 11].filter((x, i, l) => x > 0 && x !== a + b - 10 && l.indexOf(x) === i), 2), [P.half, P.miss], [need(a), P.over], [ten(a, b), more(a, b)]);
    const nguoc = ([t, a]) => () => {
      const d = t - a;
      return c.choice({ key: `nguoc-${t}-${a}`, label: `Phép cộng giúp biết ${t} − ${a}`, scene: panel(`${t} − ${a} = ${d}`), options: [[d, a], [10, a], [d + 1, a]].map(([x, y], i) => ({ ok: !i, html: `${x} + ${y}` })), ask: () => c.say([sub(t, a), P.invQ]), explain: () => c.say(P.invW), brief: () => c.say(inv(t, a)), after: () => noi(inv(t, a)) });
    };
    const buoc = ([a, b]) => () => {
      const k = 10 - a, box = G.el('div', 'VS-st'), T = [[`${a} + ${k} = 10`], [`${b} = ${k} + ${b - k + 1}`, 1], [`10 + ${b - k} = ${a + b}`]].map(([h, ok]) => { const el = G.el('button', '', h); box.append(el); return { el, ok: !!ok }; }), sc = G.el('div', 'Q-stack'); sc.append(panel(`${a} + ${b} = ${a + b}`), box);
      return c.tap({ key: `buoc-${a}-${b}`, label: `Tìm bước sai: ${a} + ${b}`, scene: sc, targets: T, ask: () => c.say([eq(a, b), P.bug]), explain: t => c.lit(t.el, P.fine), after: async () => { await c.say(P.bugA); T[1].el.textContent = `${b} = ${k} + ${b - k}`; G.sfx('pop'); await c.say(split(b, k)); } });
    };
    if (lv === 1) { const s = any(SMALL, 4); return [tranh(s[0]), doi(s[1]), tranh(s[2]), doi(s[3]), lap([8, any([3, 4], 1)[0]])]; }
    if (lv === 2) { const [p, q] = any(TEN.filter(x => x[0] < 9), 2), s = any(TEN.filter(x => x !== p && x !== q), 4); return [lap(p), tranh(s[0]), bang(s[1]), lap(q), doi(s[2]), bang(s[3])]; }
    const s = any(TEN.filter(x => x[1] > 10 - x[0]), 4), m = any(SUB, 2);
    return [bang(s[0]), nguoc(m[0]), buoc(s[1]), tranh(s[2]), nguoc(m[1]), buoc(s[3])];
  }

  const uniq = a => [...new Set(a)];
  G.Q.add({
    id: 'visao', fresh: true, area: 'toan', skill: 'toan.visao', trains: ['toan.cong', 'toan.tru', 'so.tach'],
    title: 'Thám Tử Vì Sao', icon: '🕵️', who: '🕵️',
    story: h => `${h} ơi, thám tử giỏi luôn nói được vì sao!`,
    goals: ['Mình nhìn tranh rồi nói vì sao nhé.', 'Mình gộp cho đủ mười rồi giải thích nhé.', 'Thử thách khó đây! Mình tìm bước giải thích sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => {
      const cnt = new Set(); for (const [a, b] of [...SMALL, ...TEN]) for (const [x, y] of [[a, b], [a - 1, b], [a + 1, b], [a, b + 1], [a, b - 1]]) if (x > 0 && y > 0 && (a + b > 10 ? x + y > 10 : x + y <= 10)) cnt.add(count(x, y));
      return uniq([...Object.values(P), ...cnt, ...SMALL.flatMap(p => [eq(...p), why1(...p), swap(...p)]), ...TEN.flatMap(([a, b]) => [eq(a, b), ask(a, b), ten(a, b), more(a, b), swap(a, b), split(b, 10 - a), need(a)]), ...SUB.flatMap(p => [sub(...p), inv(...p)])]);
    },
  });
})();


// ===== Nhiệm vụ "Ốc Sên Giao Quà" (voicho) — with và for: for my mum (dành cho), with a spoon (dùng), with my grandma (đi cùng, làm cùng) =====
(function () {
  const { EN, pic, card } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['en.voicho'] = 'Cùng với, dành cho (tiếng Anh)';
  // người vẽ tay, khung 100x140. o: { s: da, h: kiểu tóc, hc, t: áo, b: quần hoặc váy, g: bạn gái, gl: kính }; mood: vui | buon | noi
  const man = (o, mood = 'vui', extra = '') => {
    const cap = { ngan: 'M26 38Q22 9 50 9T74 38Q68 24 54 26L48 20 42 27Q30 26 26 38Z', dinh: 'M26 38L24 18 35 20 38 6 49 15 60 5 63 19 76 18 74 38Q66 26 50 26T26 38Z', mai: 'M25 42Q20 9 50 9T75 42Q72 28 60 25 40 34 25 42Z' }, k = o.h === 'duoi' || o.h === 'dai' || o.h === 'bui' ? 'mai' : o.h;
    const back = o.h === 'duoi' ? `<path d="M26 34Q4 34 8 64 24 62 30 42ZM74 34Q96 34 92 64 76 62 70 42Z" fill="${o.hc}" ${st}/>` : o.h === 'dai' ? `<path d="M25 34Q16 60 24 78H76Q84 60 75 34Z" fill="${o.hc}" ${st}/>` : o.h === 'bui' ? `<circle cx="50" cy="8" r="11" fill="${o.hc}" ${st}/>` : '';
    const hair = o.h === 'hoi' ? `<path d="M26 42Q16 30 28 22L32 34ZM74 42Q84 30 72 22L68 34Z" fill="${o.hc}" ${st}/>` : `<path d="${cap[k]}" fill="${o.hc}" ${st}/>`;
    const mouth = mood === 'buon' ? `<path d="M41 56q9-9 18 0" fill="none" ${st}/>` : mood === 'noi' ? `<ellipse cx="50" cy="53" rx="8" ry="8" fill="#e2485a" ${st} style="stroke-width:2.5"/>` : `<path d="M38 50q12 16 24 0z" fill="#e2485a" ${st} style="stroke-width:2.5"/>`;
    const arm = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.s}" stroke-width="6" stroke-linecap="round"/>`;
    return `${back}<path d="M41 108v20M59 108v20" stroke="${K}" stroke-width="14"/><path d="M41 108v20M59 108v20" stroke="${o.s}" stroke-width="7"/><path d="M29 134q0-9 10-9h7v9zM71 134q0-9-10-9h-7v9z" fill="${o.b}" ${st} stroke-width="3"/>${arm('M36 74L22 94')}${arm('M64 74L78 94')}<path d="${o.g ? 'M37 64H63L74 112H26Z' : 'M34 64H66L68 98H32Z'}" fill="${o.t}" ${st}/>${o.g ? '' : `<path d="M32 96H68V114H54L50 106 46 114H32Z" fill="${o.b}" ${st}/>`}<circle cx="26" cy="42" r="6" fill="${o.s}" ${st}/><circle cx="74" cy="42" r="6" fill="${o.s}" ${st}/><circle cx="50" cy="39" r="25" fill="${o.s}" ${st}/>${hair}<circle cx="41" cy="42" r="3.600" fill="${K}"/><circle cx="59" cy="42" r="3.600" fill="${K}"/><circle cx="34" cy="49" r="4" fill="#ff8f8f" opacity=".6"/><circle cx="66" cy="49" r="4" fill="#ff8f8f" opacity=".6"/>${o.gl ? `<circle cx="41" cy="42" r="8" fill="none" ${st} style="stroke-width:2.5"/><circle cx="59" cy="42" r="8" fill="none" ${st} style="stroke-width:2.5"/>` : ''}${mouth}${extra}`;
  };
  const F = {
    mum: { v: 'mẹ', g: 1, s: '#ffd9b8', h: 'dai', hc: '#5a3222', t: '#ff7aa8', b: '#8a2f6a' }, dad: { v: 'bố', s: '#f3c08f', h: 'ngan', hc: '#2f2a3d', t: '#3f8fff', b: '#3a4a7a', x: `<path d="M38 53q12-9 24 0-12 5-24 0z" fill="#2f2a3d"/>` },
    grandma: { v: 'bà', g: 1, s: '#ffe0c4', h: 'bui', hc: '#d9d6e4', t: '#a782ea', b: '#5a4a8a', gl: 1 }, grandpa: { v: 'ông', s: '#ffd9b8', h: 'hoi', hc: '#d9d6e4', t: '#6fbf73', b: '#8a6a4a', gl: 1, x: `<path d="M36 54q14-10 28 0-6 5-14 2-8 3-14-2z" fill="#e9e6f2" ${st} style="stroke-width:2"/>` },
    brother: { v: 'em trai', s: '#ffd2a8', h: 'dinh', hc: '#8a4b22', t: '#ff9a3d', b: '#e2403a', sm: 1 },
  }, FS = Object.keys(F), ME = { g: 1, s: '#ffdcbc', h: 'duoi', hc: '#f0b429', t: '#ffe04d', b: '#e2403a' };
  const guy = (o, m) => o.sm ? `<g transform="translate(14 38) scale(.72)">${man(o, m)}</g>` : man(o, m, o.x || ''), body = (o, m) => `<svg viewBox="0 0 100 140">${guy(o, m)}</svg>`;
  const face = o => `<svg viewBox="4 -4 92 74" style="overflow:hidden">${man(o, 'vui', o.x || '')}</svg>`;
  const GIFT = { cake: '🎂', ball: '⚽', book: '📕', hat: '👒', flower: '🌷' }, GS = Object.keys(GIFT);
  const brush = `<path d="M14 78L70 22" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M14 78L70 22" stroke="#4fa8ff" stroke-width="9" stroke-linecap="round"/><path d="M58 20L74 36 88 22 72 6Z" fill="#fff" ${st}/><path d="M64 14l15 15M69 9l15 15" stroke="#8fdcff" stroke-width="3"/>`;
  const spade = `<path d="M50 8V56" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M50 8V56" stroke="#d9a066" stroke-width="7"/><path d="M34 8H66" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M34 8H66" stroke="#ff5c6c" stroke-width="7" stroke-linecap="round"/><path d="M28 50H72V72Q70 90 50 97 30 90 28 72Z" fill="#b9c2d6" ${st}/>`;
  const teeth = `<circle cx="50" cy="50" r="42" fill="#ffd2a8" ${st}/><circle cx="34" cy="36" r="5" fill="${K}"/><circle cx="66" cy="36" r="5" fill="${K}"/><path d="M22 52H78Q74 84 50 84T22 52Z" fill="#c22f3a" ${st}/><path d="M25 53H75L72 66H28Z" fill="#fff" ${st} stroke-width="3"/><path d="M37 53v13M50 53v13M63 53v13" ${st} stroke-width="2"/>`;
  const hole = `<path d="M2 62Q50 44 98 62V96H2Z" fill="#c98f4e" ${st}/><ellipse cx="42" cy="72" rx="28" ry="11" fill="#4a2f1c" ${st}/><path d="M66 60Q80 26 96 60Z" fill="#e0ab68" ${st}/>`;
  // [việc, câu mở đầu, hình việc, đồ dùng, hình đồ, đồ gây cười, không lấy làm nhiễu]
  const T = {
    soup: ['I eat soup', '🍲', 'a spoon', '🥄', 'draw'], cut: ['I cut paper', '📄', 'scissors', '✂️', 'soup'], door: ['I open the door', '🚪', 'a key', '🔑', 'photo'], teeth: ['I brush my teeth', teeth, 'a toothbrush', brush, 'dig'],
    draw: ['I draw a picture', '🖼️', 'a crayon', '🖍️', 'door'], photo: ['I take a photo', '🏞️', 'a camera', '📷', 'teeth'], cot: ['I eat noodles', '🍜', 'chopsticks', '🥢', 'cut'], dig: ['I dig a hole', hole, 'a spade', spade, 'draw'],
  }, TS = Object.keys(T);
  const PL = { park: '🌳', beach: '🏖️', zoo: '🦁', shop: '🛒' }, PS = Object.keys(PL), MK = { cake: ['I make a cake', '🎂'], song: ['I sing a song', '🎵'] };
  const give = (g, f) => `This ${g} is for my ${f}.`, use = (t, u = t) => `${T[t][0]} with ${T[u][2]}.`, go = (p, f) => `I go to the ${p} with my ${f}.`, mk = (m, w, f) => `${MK[m][0]} ${w} my ${f}.`, my = f => `my ${f}`;
  const isF = f => `Từ này là ${F[f].v}.`;
  const P = {
    give: 'Con nghe, rồi giao quà đúng người nhé.', gave: 'Con giao cho', tool: 'Con nghe, rồi chọn đồ dùng nhé.', tool2: 'Con chọn đồ để làm việc này nhé.', cant: 'Món này không làm được việc đó.', go: 'Con chọn nơi đến và người đi cùng nhé.', place: 'Con nghe lại nơi đến nhé.', pal: 'Con nghe lại người đi cùng nhé.',
    ord: 'Con nghe câu, rồi ghép lại nhé.', chose: 'Con chọn', need: 'Bây giờ mình cần', vs: 'Làm cùng nhau, hay làm để tặng? Con nghe nhé.', for: 'Từ này là dành cho ai đó.', wT: 'Từ này là dùng món đó.', wP: 'Từ này là cùng với ai đó.', isW: 'Tranh này là hai người cùng làm.', isF: 'Tranh này là làm để tặng.', who: 'Con nghe lại tên người nhé.',
    silly: 'Câu này đúng, hay buồn cười? Con nghe nhé.', ha: 'Làm thế thì buồn cười quá!', ok: 'Câu này đúng rồi, làm được mà.', end: 'Giao quà xong rồi! Ốc Sên cảm ơn con nhé!',
  };
  const snail = `<path d="M8 86H84Q96 84 92 62L88 40" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 86H84Q96 84 92 62L88 40" fill="none" stroke="#ffe08a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 32L78 14M94 32L100 14" ${st}/><circle cx="78" cy="12" r="5" fill="#fff" ${st}/><circle cx="100" cy="12" r="5" fill="#fff" ${st}/><circle cx="44" cy="54" r="32" fill="#ff8a5c" ${st}/><path d="M44 54q8-2 6 7-6 10-16 2-6-14 8-22 20-4 24 14 0 22-20 24" fill="none" ${st}/><path d="M84 46q5 5 10 0" fill="none" ${st} stroke-width="3"/>`;
  const CSS = `
.VC-row{display:flex;gap:14px;align-items:flex-end;justify-content:center}
.VC-h{position:relative;width:176px;height:320px;flex:none}.VC-h>svg.r{position:absolute;left:0;top:0;width:100%;height:100%}.VC-h>.m{position:absolute;left:28px;bottom:10px;width:120px;height:168px}.VC-h.over>svg.r,.VC-h.Q-lit>svg.r{filter:brightness(1.15)}.VC-h.Q-lit{background:none!important}.VC-m svg{width:100%;height:100%;overflow:visible}
.VC-d{position:absolute;left:38px;bottom:2px;width:100px;height:100px;z-index:3;display:flex;align-items:center;justify-content:center}
.VC-w{display:flex;gap:18px;height:118px;align-items:center;justify-content:center;min-width:320px;margin-top:10px}
.VC-g{width:106px;height:106px;border-radius:26px;border:5px solid ${K};background:#fffaf0;box-shadow:0 5px 0 ${K};font-size:70px;line-height:94px;text-align:center;box-sizing:border-box;position:relative;z-index:20;touch-action:none;cursor:grab;flex:none}.VC-g.sel{background:#ffd23f;transform:translateY(-8px)}.VC-d .VC-g{background:none;border-color:transparent;box-shadow:none;font-size:74px}
.VC-go{animation:VC-h .3s 6 alternate ease-out}@keyframes VC-h{to{transform:translateY(-20px)}}
.VC-t{position:relative;width:420px;height:290px;padding:0!important}.VC-t .a{width:230px;height:230px}.VC-t .b{position:absolute;right:16px;bottom:16px;width:150px;height:150px;border-radius:32px;border:6px dashed #a89cc4;background:#fff;box-sizing:border-box;padding:10px}.VC-t svg{width:100%;height:100%;overflow:visible}.VC-t .b.in{border:6px solid ${K};background:#d9ffc9;animation:VC-u .25s 6 alternate}@keyframes VC-u{to{transform:translate(-26px,-14px) rotate(-12deg)}}.VC-t .a{margin-right:120px}
.VC-s{position:relative;width:470px;height:250px;border:6px solid ${K};border-radius:36px;background:linear-gradient(#bfeaff 70%,#a5dd7c 70%);overflow:hidden;display:flex;align-items:flex-end;justify-content:center}.VC-s .e{position:absolute;left:18px;top:14px;font-size:120px;line-height:1.1}.VC-s .m{width:132px;height:184px;margin:0 -9px 8px}.VC-s .q{font-size:110px;width:120px;text-align:center;font-weight:900;color:#fff}
.VC-s .p{margin-left:150px;display:flex;align-items:flex-end}
.VC-k{display:flex;gap:12px;margin-top:12px}.VC-k button{width:106px;height:98px;border-radius:24px;border:5px solid ${K};background:#fffaf0;box-shadow:0 5px 0 ${K};padding:3px;font-size:62px;line-height:1;overflow:hidden}.VC-k button.on{background:#ffd23f;transform:translateY(4px);box-shadow:0 1px 0 ${K}}.VC-k svg{width:92px;height:82px}
.q_voicho3 .K3-ear{right:-70px}.q_voicho3 .K3-card.pic.v{width:244px;height:226px}.q_voicho3 .K3-cards:has(.v){gap:12px;transform:translateX(26px)}.q_voicho3 .v svg{width:226px;height:200px}
.q_voicho3 .K3-card.o{min-width:0;width:200px;height:158px;font-size:26px;padding:0 4px}.q_voicho3 .K3-card.o .K3-p,.q_voicho3 .K3-slot .K3-p{width:88px;height:88px}.q_voicho3 .o b,.q_voicho3 .K3-slot b{font-size:60px}.q_voicho3 .K3-slot i{flex-direction:column;font-size:26px}
.VC-sn{width:170px;height:150px}.VC-sn svg{width:100%;height:100%;overflow:visible}
.q_voicho3 .Q-item{width:420px;height:200px;flex-direction:row;gap:26px}.q_voicho3 .Q-item .K3-p{width:150px;height:150px}.q_voicho3 .Q-bin{font-size:100px}.q_voicho3 .K3-cards .K3-card.pic .K3-p{width:176px;height:176px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe3c2"/><g ${st}><path d="M20 520V330L110 250 200 330V520Z" fill="#ffb3a0"/><path d="M4 340L110 236 216 340Z" fill="#e2605a"/><rect x="80" y="420" width="56" height="100" fill="#8a5a3a"/><path d="M1090 560V390L1180 310 1270 390V560Z" fill="#b7d8ff"/><path d="M1074 400L1180 296 1286 400Z" fill="#5a7fc0"/><rect x="1150" y="460" width="56" height="100" fill="#8a5a3a"/></g><path d="M0 510Q320 480 640 510T1280 540V800H0Z" fill="#b5e08c"/><path d="M0 650Q400 590 760 640T1280 620V800H0Z" fill="#f2d9a0" stroke="#d9b878" stroke-width="6"/></svg>`;
  const HOUSE = ['#ff8f8f', '#7cc4ff', '#ffd05c', '#a5df85', '#c9a8ff'].map(a => `<svg class="r" viewBox="0 0 176 320"><path d="M14 112H162V314H14Z" fill="${a}" ${st}/><path d="M34 140H142V314H34Z" fill="#fff6e0" ${st}/><path d="M88 26L172 116H4Z" fill="#8a5a3a" ${st}/><circle cx="88" cy="82" r="15" fill="#fff6b8" ${st}/></svg>`);

  function rounds(c, lv) {
    const col = G.shuffle([0, 1, 2, 3, 4]), wv = f => f ? P.wP : P.wT;
    // giao quà: kéo, hoặc chạm quà rồi chạm nhà
    const giveQ = (n, m) => () => {
      const fs = some(FS, m), gs = some(GS, n); let at = gs.map(() => null), sel = null, E, tray, H;
      const draw = () => gs.forEach((g, i) => { const h = at[i] === null ? tray : H[at[i]].lastChild; if (E[i].parentNode !== h) h.append(E[i]); E[i].classList.toggle('sel', sel === i); }), put = (i, s) => { if (s !== null) at = at.map(x => x === s ? null : x); at[i] = s; sel = null; draw(); };
      const order = G.shuffle(fs.map((f, i) => i)), speak = async i => { E[i].classList.add('sel'); await c.say(EN(give(gs[i], fs[i]))); await c.nap(200); E[i].classList.remove('sel'); };
      return c.make({
        key: `giao-${gs.map((g, i) => g + '-' + fs[i]).join('-')}`, label: gs.map((g, i) => give(g, fs[i])).join(' '),
        build(host, api) {
          const row = G.el('div', 'VC-row'); H = fs.map((f, i) => { const e = G.el('div', 'VC-h', `${HOUSE[col[i]]}<div class="m VC-m">${body(F[f])}</div><div class="VC-d"></div>`); e.setAttribute('aria-label', f); return api.on(e, () => { if (sel !== null) put(sel, i); }); }); order.forEach(i => row.append(H[i]));
          tray = G.el('div', 'VC-w'); E = gs.map((g, i) => api.drag(G.el('div', 'VC-g', GIFT[g]), { targets: () => H, drop: h => { if (h) put(i, H.indexOf(h)); }, tap: () => { if (at[i] !== null) { if (sel !== null) put(sel, at[i]); else put(i, null); } else { sel = sel === i ? null : i; draw(); if (sel === i) G.say(EN(give(gs[i], fs[i]))); } } })); tray.append(...G.shuffle([...E])); host.append(row, tray);
        },
        ready: () => at.every(x => x !== null), check: () => { const i = at.findIndex((x, j) => x !== j); return i < 0 || { i }; }, reset: () => { at = at.map((x, i) => x === i ? x : null); sel = null; draw(); }, wrong: () => { gs.forEach((g, i) => put(i, i)); if (m > n) put(0, n); else { at[0] = 1; at[1] = 0; draw(); } },
        solve: async fast => { at = gs.map(() => null); for (let i = 0; i < n; i++) { if (!fast) await speak(i); put(i, i); if (!fast) await c.nap(300); } },
        ask: async () => { await c.say(P.give); for (let i = 0; i < n; i++) await speak(i); },
        explain: async r => { const x = at[r.i]; await c.lit(H[x], [P.gave, EN(my(fs[x]))]); await c.say([EN(my(fs[r.i])), isF(fs[r.i])]); await c.say(EN(give(gs[r.i], fs[r.i]))); }, brief: r => c.say([EN(my(fs[r.i])), isF(fs[r.i])]),
        after: async () => { for (let i = 0; i < n; i++) { H[i].classList.add('VC-go'); await c.say(EN(give(gs[i], fs[i]))); } },
      });
    };
    // đồ dùng: tell = đọc cả câu; không thì bé tự nghĩ ra đồ
    const toolQ = tell => () => {
      const t = one(TS), eat = ['soup', 'cot'], us = [t, ...some(TS.filter(x => x !== t && !(eat.includes(t) && eat.includes(x)) && !(t === 'dig' && x === 'soup')), 2)], s = G.el('div', 'K3-panel VC-t', `<div class="a">${pic(T[t][1])}</div><div class="b">${pic('❔')}</div>`), b = s.lastChild;
      return c.choice({
        key: `do-${t}`, label: use(t), scene: s, options: us.map(u => ({ u, ok: u === t, cls: 'pic', html: card(T[u][3]) })), ask: () => c.say(tell ? [P.tool, EN(use(t))] : [P.tool2, EN(T[t][0])]),
        explain: async o => { b.innerHTML = pic(T[o.u][3]); await c.say([EN(T[o.u][2]), P.cant]); b.innerHTML = pic('❔'); await c.say(EN(tell ? use(t) : T[t][0])); }, brief: () => c.say(EN(use(t))), after: async () => { b.innerHTML = pic(T[t][3]); b.classList.add('in'); await c.say(EN(use(t))); await c.nap(600); },
      });
    };
    // đi chơi: chọn nơi và người đi cùng
    const goQ = (n, m) => () => {
      const fs = some(FS, n), ps = some(PS, m), f = fs[0], p = ps[0]; let x = null, y = null, s, B;
      const draw = () => { s.innerHTML = `<div class="e">${y ? PL[y] : ''}</div><div class="p"><div class="m VC-m">${body(ME)}</div>${x ? `<div class="m VC-m">${body(F[x])}</div>` : '<div class="q">?</div>'}</div>`; B.forEach(b => b.classList.toggle('on', b.v === x || b.v === y)); }, set = (a, b) => { x = a; y = b; draw(); };
      return c.make({
        key: `di-${p}-${f}`, label: go(p, f),
        build(host, api) { s = G.el('div', 'VC-s'); const r1 = G.el('div', 'VC-k'), r2 = G.el('div', 'VC-k'), b = (r, v, h, fn) => { const e = G.el('button', '', h); e.v = v; e.setAttribute('aria-label', v); r.append(e); return api.on(e, fn); }; B = [...G.shuffle([...ps]).map(v => b(r1, v, PL[v], () => set(x, v))), ...G.shuffle([...fs]).map(v => b(r2, v, face(F[v]), () => set(v, y)))]; host.style.gap = '4px'; host.append(s, r1, r2); draw(); },
        ready: () => !!(x && y), check: () => y !== p ? 'p' : x !== f ? 'f' : true, reset: () => set(x === f ? x : null, y === p ? y : null), wrong: () => one([0, 1]) ? set(fs[1], p) : set(f, ps[1]), solve: async fast => { if (!fast) { set(null, p); await c.say(EN(p)); set(f, p); await c.say(EN(my(f))); } else set(f, p); },
        ask: () => c.say([P.go, EN(go(p, f))]), explain: r => c.say(r === 'p' ? [P.chose, EN(y), P.place, EN(p)] : [P.chose, EN(my(x)), P.pal, EN(my(f)), isF(f)]), brief: r => c.say(EN(r === 'p' ? p : my(f))),
        after: async () => { s.lastChild.classList.add('VC-go'); await c.say(EN(go(p, f))); await c.nap(500); },
      });
    };
    // ghép câu có with hoặc for
    const ordQ = kind => () => {
      const f = one(FS), g = one(GS), t = one(TS), L = kind === 'for' ? [[`This ${g} is`, GIFT[g]], ['for'], [my(f), f]] : [[T[t][0], T[t][1]], ['with'], [T[t][2], T[t][3]]], text = kind === 'for' ? give(g, f) : use(t), w = kind === 'for' ? P.for : P.wT;
      const htm = a => a.length < 2 ? `<b>${a[0]}</b>` : F[a[1]] ? `<span class="K3-p">${face(F[a[1]])}</span><span>${a[0]}</span>` : card(a[1], a[0]), sn = G.el('div', 'VC-sn', `<svg viewBox="0 0 108 100">${snail}</svg>`), items = L.map((a, pos) => ({ a, pos, cls: 'o', html: htm(a) })); items.push({ a: [kind === 'for' ? 'with' : 'for'], cls: 'o', html: htm([kind === 'for' ? 'with' : 'for']) });
      const need = async (pos, api) => { api.slots[pos].classList.add('lit'); await c.say([P.need, EN(L[pos][0])]); if (pos === 1) await c.say(w); api.slots[pos].classList.remove('lit'); };
      return c.order({ key: `ghep-${kind}-${kind === 'for' ? g + '-' + f : t}`, label: `Ghép câu: ${text}`, scene: sn, slots: ['', '', ''], slotSize: [204, 160], items, ask: () => c.say([P.ord, EN(text)]), explain: async (o, pos, api) => { await c.say([P.chose, EN(o.a[0])]); await need(pos, api); await c.say(EN(text)); }, brief: (o, pos, api) => need(pos, api), placed: o => c.say(EN(o.a[0])), after: async () => { sn.classList.add('VC-go'); await c.say(EN(text)); } });
    };
    // làm cùng, hay làm để tặng
    const vsPic = (m, w, f) => { const e = (x, y, z) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${MK[m][1]}</text>`; return w === 'with' ? `<svg viewBox="0 0 236 200"><g transform="translate(8 22) scale(1.12)">${man(ME, m === 'song' ? 'noi' : 'vui')}</g><g transform="translate(116 22) scale(1.12)">${guy(F[f], m === 'song' ? 'noi' : 'vui')}</g>${m === 'song' ? e(116, 48, 52) : `<path d="M34 150H202V190H34Z" fill="#d9a066" ${st}/>${e(118, 158, 70)}`}</svg>` : `<svg viewBox="0 0 236 200"><g transform="translate(-8 34) scale(1.05)">${man(ME, m === 'song' ? 'noi' : 'vui')}</g><g transform="translate(140 34) scale(1.05)">${guy(F[f])}</g><path d="M80 122H142" stroke="#ff5c6c" stroke-width="8" stroke-linecap="round"/><path d="M138 108L158 122 138 136Z" fill="#ff5c6c" ${st} stroke-width="3"/>${e(114, 102, 58)}<text x="116" y="38" font-size="36" text-anchor="middle">🎁</text></svg>`; };
    const vsQ = n => () => {
      const m = one(Object.keys(MK)), w = one(['with', 'for']), o = w === 'with' ? 'for' : 'with', [f, g] = some(FS, 2), L = [[w, f], [o, f], [w, g]].slice(0, n), gl = w === 'for' ? P.for : P.wP;
      return c.choice({ key: `cung-tang-${m}-${w}-${f}`, label: mk(m, w, f), options: L.map((a, i) => ({ a, ok: !i, cls: 'pic v', html: vsPic(m, ...a) })), scene: G.el('div', 'VC-sn', `<svg viewBox="0 0 108 100">${snail}</svg>`), ask: () => c.say([P.vs, EN(mk(m, w, f))]), explain: async x => { if (x.a[0] !== w) await c.say([x.a[0] === 'with' ? P.isW : P.isF, EN(w), gl]); else await c.say([P.who, EN(my(f)), isF(f)]); await c.say(EN(mk(m, w, f))); }, brief: () => c.say([EN(w), gl]), after: async k => { k.classList.add('VC-go'); await c.say(EN(mk(m, w, f))); } });
    };
    const sillyQ = () => { const ts = some(TS, 4), ys = G.shuffle([1, 1, 0, 0]); return c.sort({ key: 'dung-cuoi', label: 'Câu đúng hay buồn cười (with)', bins: [{ id: 1, html: '👍' }, { id: 0, html: '😂' }], items: ts.map((t, i) => ({ t, bin: ys[i], u: ys[i] ? t : T[t][4], html: `<span class="K3-p">${pic(T[t][1])}</span>` })), ask: () => c.say(P.silly), show: x => c.say(EN(use(x.t, x.u))), explain: async (x, b, api) => { api.el.insertAdjacentHTML('beforeend', `<span class="K3-p">${pic(T[x.u][3])}</span>`); await c.say([EN(T[x.u][2]), x.bin ? P.ok : P.cant]); }, brief: x => c.say(x.bin ? P.ok : P.cant), placed: x => x.bin ? c.nap(350) : c.say(P.ha) }); };
    if (lv === 1) return [giveQ(1, 3), toolQ(true), goQ(2, 2), giveQ(2, 3), toolQ(true)];
    if (lv === 2) return [giveQ(3, 4), toolQ(false), ordQ('for'), goQ(4, 3), vsQ(2), ordQ('with')];
    return [vsQ(3), giveQ(4, 4), sillyQ, ordQ(one(['for', 'with'])), goQ(5, 4), vsQ(3)];
  }

  G.Q.add({
    id: 'voicho', fresh: true, area: 'en', skill: 'en.voicho', trains: ['en.tu', 'en.hoidap'],
    title: 'Ốc Sên Giao Quà', icon: '🎁', who: '🐌',
    story: h => `${h} ơi, Ốc Sên có nhiều quà lắm! Con giúp bạn giao nhé.`,
    goals: ['Mình nghe xem quà dành cho ai nhé.', 'Mình nghe thêm hai từ nhỏ rất quan trọng nhé.', 'Thử thách khó đây! Làm cùng khác làm để tặng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...FS.map(isF), ...['with', 'for', ...PS, ...FS.map(my), ...GS.flatMap(g => [`This ${g} is`, ...FS.map(f => give(g, f))]), ...TS.flatMap(t => [T[t][0], T[t][2], use(t), use(t, T[t][4])]), ...PS.flatMap(p => FS.map(f => go(p, f))), ...Object.keys(MK).flatMap(m => ['with', 'for'].flatMap(w => FS.map(f => mk(m, w, f))))].map(EN)],
  });
})();


// ===== Nhiệm vụ "Vườn Thí Nghiệm" (vuon) — bộ phận của cây, cây cần gì và lớn lên thế nào, thí nghiệm công bằng =====
(function () {
  const { card, pic, EN } = G.K3, K = '#2b2140', pick = (a, n) => G.shuffle(a).slice(0, n), one = a => pick(a, 1)[0];
  const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const two = (d, w, f) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const flower = (x, y, r, f = '#ffc929', m = '#8a5230') => `<g transform="translate(${x} ${y})">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="${-r * .68}" rx="${r * .24}" ry="${r * .34}" fill="${f}" stroke="${K}" stroke-width="3" transform="rotate(${i * 36})"/>`).join('')}<circle r="${r * .46}" fill="${m}" ${S}/></g>`;
  // lá: gốc (x, y), dài l, xoay a độ
  const leaf = (x, y, l, a, f) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q${l * .4} ${-l * .42} ${l} 0Q${l * .4} ${l * .42} 0 0z" fill="${f}" ${S}/><path d="M4 0H${l * .75}" stroke="${K}" stroke-width="2.5" opacity=".5"/></g>`;

  // ---------- bốn bộ phận: khung [trái, trên, rộng, cao] trên tấm vườn 420x500, mặt đất ở y = 330
  const PART = {
    hoa: { n: 'Hoa', en: 'flower', e: '🐝', box: [138, 4, 144, 144], a: flower(72, 72, 68) },
    la: { n: 'Lá', en: 'leaf', e: '☀️', box: [40, 178, 340, 116], a: leaf(166, 72, 150, -168, '#5cc13f') + leaf(174, 60, 150, -12, '#6fd04e') },
    than: { n: 'Thân', en: 'stem', e: '💧', box: [170, 132, 80, 206], a: two('M40 8Q34 100 40 200', 14, '#4fae3a') },
    re: { n: 'Rễ', en: 'root', e: '💧', box: [100, 334, 220, 154], a: two('M110 6Q104 70 112 140M108 30Q70 40 40 82M110 28Q150 40 182 78M108 66Q80 84 72 126M110 64Q140 84 150 124', 9, '#f0d3a0') },
  };
  const partSvg = k => `<svg viewBox="0 0 ${PART[k].box[2]} ${PART[k].box[3]}">${PART[k].a}</svg>`;
  const partPic = k => { if (k === 'la') return leaf(8, 66, 90, -20, '#6fd04e'); const [, , w, h] = PART[k].box; return `<svg width="100" height="100" viewBox="0 0 ${w} ${h}">${PART[k].a}</svg>`; };
  const at = ([x, y, w, h]) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const plot = () => G.el('div', 'VUO-plot', `<svg viewBox="0 0 420 500"><rect width="420" height="500" fill="#c9efff"/><circle cx="372" cy="50" r="30" fill="#ffd23f" ${S}/><path d="M30 70q4-24 28-20 14-20 34-4 24-4 22 24z" fill="#fff"/><path d="M0 330H420V500H0z" fill="#9a6238"/><path d="M0 330q15-16 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V346H0z" fill="#6cc644"/>${[[40, 400], [90, 466], [340, 460], [382, 390], [60, 440]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="7" fill="#7b4a28"/>`).join('')}</svg>`);
  function putPart(host, k, tag) { const e = G.el(tag, 'VUO-part VUO-' + k, partSvg(k)); e.style.cssText = at(PART[k].box); host.appendChild(e); return e; }

  // ---------- cây trong chậu, gốc ở (0, 0). st: non, tot, heo (thiếu nước), vang (thiếu nắng), nho (chậu chật), ung (ngập nước)
  const PLANT = {
    non: two('M0 0Q-3-24 0-48', 8, '#58b83f') + leaf(0, -44, 34, -28, '#7ed957') + leaf(0, -44, 34, -152, '#7ed957'),
    tot: two('M0 0Q-6-70 0-128', 9, '#4fae3a') + leaf(-2, -30, 56, -18, '#5cc13f') + leaf(-2, -42, 56, -162, '#6fd04e') + leaf(-1, -74, 46, -30, '#6fd04e') + leaf(-1, -84, 46, -150, '#5cc13f') + flower(0, -146, 36),
    heo: two('M0 0Q-6-66 22-92Q50-108 58-66', 8, '#a08b45') + leaf(-1, -30, 48, 58, '#b79a4c') + leaf(-1, -40, 48, 122, '#b79a4c') + leaf(8, -76, 38, 142, '#c4a65a') + flower(60, -48, 24, '#c99a4a', '#6b4a34'),
    vang: two('M0 0Q-4-70 26-122', 4, '#dfe08a') + leaf(0, -40, 26, -8, '#f0eb9a') + leaf(1, -66, 24, -160, '#f0eb9a') + leaf(14, -98, 22, 4, '#f0eb9a') + leaf(26, -122, 20, -60, '#f0eb9a'),
    ung: two('M0 0Q-6-50 16-84', 8, '#c2b84a') + leaf(-1, -30, 48, 40, '#e0cf58') + leaf(-1, -40, 48, 140, '#e0cf58') + leaf(14, -82, 36, 50, '#e0cf58'),
  };
  PLANT.nho = `<g transform="scale(.55)">${PLANT.tot}</g>`;
  const cup = (big, wet) => { const w = big ? 62 : 36, h = big ? 78 : 50; return `<path d="M${-w + 6} ${-h + 14}H${w - 6}L${w - 16} 0H${-w + 16}z" fill="#e8743b" ${S}/><rect x="${-w}" y="${-h}" width="${w * 2}" height="18" rx="6" fill="#ff8f52" ${S}/><ellipse cx="0" cy="${-h}" rx="${w - 8}" ry="8" fill="${wet ? '#5b3a22' : '#dcb988'}" ${S}/>${wet ? '' : `<path d="M${-w / 2} ${-h - 3}l8 5M4 ${-h - 4}l-5 8M${w / 2 - 4} ${-h - 2}l-8 4" stroke="${K}" stroke-width="2.5"/>`}`; };
  const can = `<g transform="translate(52 62) rotate(24)"><path d="M-30-20H16V24H-30z" fill="#5aa9ff" ${S}/><path d="M16 8L46-14" stroke="${K}" stroke-width="13"/><path d="M16 8L45-13" stroke="#5aa9ff" stroke-width="6"/><path d="M-30-10Q-52-4-30 16" fill="none" stroke="${K}" stroke-width="6"/><path d="M40-26L56-6" ${S}/></g>${[[104, 92], [94, 112], [110, 122], [98, 138]].map(([x, y]) => `<path d="M${x} ${y}q9 13 0 17q-9-4 0-17z" fill="#2f8fe6" stroke="#fff" stroke-width="2"/>`).join('')}`;
  // một chậu với hoàn cảnh: g = { nang, nuoc, chau } (1 có / to, 0 không / nhỏ), flood = ngập
  const potSvg = (g, st) => `<svg viewBox="0 0 260 320"><rect width="260" height="320" fill="${g.nang ? '#bfeaff' : '#3b3163'}"/>${g.nang ? `<path d="M214 46L70 320H260V100z" fill="#fff3a8" opacity=".55"/><circle cx="212" cy="48" r="28" fill="#ffd23f" ${S}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M212 10v-9" stroke="#ffb300" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 212 48)"/>`).join('')}` : `<path d="M65 0V280M130 0V280M195 0V280" stroke="#2a2150" stroke-width="5"/><path d="M260 0Q214 6 212 48M260 48H212M260 22Q236 24 212 48" fill="none" stroke="#8d80ab" stroke-width="2.5"/>`}<path d="M0 282H260V320H0z" fill="${g.nang ? '#d99a5b' : '#6b4a50'}" ${S}/><g transform="translate(136 ${g.chau ? 226 : 254})">${PLANT[st]}</g><g transform="translate(136 304)">${cup(g.chau, g.nuoc)}</g>${g.flood ? `<path d="M76 222Q136 204 196 222L192 238H80z" fill="#4fb8f5" opacity=".9" ${S}/><path d="M78 236q-10 40-14 56M194 236q10 40 14 56" stroke="#4fb8f5" stroke-width="9" stroke-linecap="round"/><ellipse cx="136" cy="306" rx="106" ry="11" fill="#4fb8f5" opacity=".85"/>` : g.nuoc ? can : ''}</svg>`;
  const slash = '<path d="M14 14L86 86" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M14 14L86 86" stroke="#e2403a" stroke-width="10" stroke-linecap="round"/>';
  const ICON = { nang: '☀️', nuoc: '💧' }, VARS = ['nang', 'nuoc', 'chau'];
  const icon = (v, on) => v === 'chau' ? `<svg viewBox="0 0 100 100"><g transform="translate(50 ${on ? 94 : 80}) scale(${on ? .76 : .9})">${cup(on, 1)}</g></svg>` : `<svg viewBox="0 0 100 100"><text x="50" y="78" text-anchor="middle" font-size="74" opacity="${on ? 1 : .4}">${ICON[v]}</text>${on ? '' : slash}</svg>`;
  const fate = g => !g.nuoc ? 'heo' : !g.nang ? 'vang' : !g.chau ? 'nho' : 'tot';

  // ---------- câu đọc
  const P = {
    build: 'Con lắp rễ, lá và hoa vào đúng chỗ của cây nhé.', build2: 'Con kéo từng miếng vào ô trống.', here: 'Mình xem lại miếng này nhé.',
    re: 'Rễ bám vào đất và uống nước.', than: 'Thân đỡ cây và đưa nước lên lá.', la: 'Lá hứng nắng để làm thức ăn cho cây.', hoa: 'Hoa gọi ong bướm đến, rồi tạo ra hạt.',
    qre: 'Bộ phận nào uống nước trong đất?', qthan: 'Bộ phận nào đỡ cây và đưa nước lên lá?', qla: 'Bộ phận nào hứng nắng để làm thức ăn?', qhoa: 'Bộ phận nào gọi ong bướm đến?',
    miss: 'Thỏ vẽ cây mà quên mất một bộ phận. Đó là gì?', has: 'Bộ phận này Thỏ vẽ rồi.',
    sort: 'Phần này của cây ở trên hay ở dưới mặt đất?', up: 'ở trên mặt đất.', down: 'ở dưới mặt đất.', carrot: 'Củ cà rốt', apple: 'Quả táo', carrotR: 'Củ cà rốt chính là rễ to của cây.',
    order: 'Cây lớn lên thế nào? Con xếp từ đầu đến cuối nhé.', early: 'Nhưng trước đó còn một bước nữa.',
    s0: 'Hạt nằm trong đất.', s1: 'Mầm nhỏ nhú lên.', s2: 'Cây lớn, có nhiều lá.', s3: 'Cây nở hoa.', s4: 'Hoa thành quả.',
    b0: 'Cây này bắt đầu từ một hạt nhỏ.', b1: 'Mầm nhỏ mọc trước, rồi mới thành cây lớn.', b2: 'Cây phải lớn, có nhiều lá, rồi mới nở hoa.', b3: 'Hoa nở trước, rồi hoa mới thành quả.',
    care: 'Cây con đang yếu lắm. Con chọn những thứ cây cần nhé.', dry: 'Cây còn khát. Rễ chưa có nước để uống.', dark: 'Chỗ này tối quá. Lá chưa có nắng.', sweet: 'Cây không ăn kẹo, không uống nước ngọt đâu.', needs: 'Cây cần nước, ánh nắng và không khí.',
    diag: 'Cây này không khoẻ. Mình giúp cây thế nào?', cdry: 'Con nhìn đất nhé. Đất khô nứt, lá rũ xuống.', cdark: 'Con nhìn quanh chậu nhé. Trong tủ tối om, lá vàng nhạt.', cflood: 'Con nhìn chậu nhé. Nước ngập, rễ không thở được.', sunOk: 'Ở đây đủ nắng rồi.', wetOk: 'Đất ẩm vừa đủ rồi.', well: 'Cây khoẻ lại rồi!',
    bean: 'Hạt đậu nứt vỏ rồi! Cái gì chui ra trước tiên?', beanLa: 'Lá mọc sau, khi mầm đã lên khỏi mặt đất.', beanHoa: 'Hoa nở sau rất lâu, khi cây đã lớn.', beanRe: 'Rễ ra trước để uống nước cho hạt.', drink: 'Hạt đang khát, phải uống nước trước đã.',
    roots: 'Mình ăn cả rễ cây đấy! Con tìm ba món là rễ nhé.', under: 'Rễ thì mọc ở dưới đất.',
    fair: 'Thí nghiệm công bằng là hai chậu chỉ khác nhau một điều.', pair: 'Cặp chậu nào là công bằng?', set: 'Con chỉnh chậu viền cam, cho hai chậu chỉ khác điều đó.',
    tnang: 'Thỏ muốn biết cây có cần nắng không.', tnuoc: 'Thỏ muốn biết cây có cần nước không.', tchau: 'Thỏ muốn biết chậu to có giúp cây lớn hơn không.',
    same: 'Hai chậu giống hệt nhau, nên không so sánh được.', many: 'Hai chậu khác hai điều, nên không biết tại điều nào.', other: 'Cặp này khác một điều, nhưng không phải điều Thỏ muốn thử.', extra: 'Chỗ này cũng phải giống nhau thì mới công bằng.', want: 'Đây là điều muốn thử, nên phải khác nhau.', equal: 'Chỗ này hai chậu giống nhau rồi.',
    fix: 'Nhưng có một chỗ chưa công bằng. Con tìm chỗ cần sửa nhé.', days: 'Nhiều ngày trôi qua.',
    guess: 'Sau nhiều ngày, hai chậu sẽ thế nào?', full: 'Chậu này có đủ nước và nắng.', lnuoc: 'Chậu này không được tưới nước.', lnang: 'Chậu này ở trong tủ tối.', both: 'Cây cần cả nước và nắng mới khoẻ.',
    why: 'Hai cây lớn khác nhau. Con nhìn xem, tại điều gì?', only: 'Hai chậu chỉ khác một điều, nên mình biết chắc.',
    knuoc: 'Thiếu nước thì cây héo. Vậy cây cần nước.', knang: 'Thiếu nắng thì cây vàng và yếu. Vậy cây cần nắng.', kchau: 'Chậu to thì rễ có chỗ mọc, nên cây lớn hơn.',
    end: 'Khu vườn xanh tốt rồi! Con là nhà khoa học của vườn cây!',
  };
  const FOOD = {
    carot: [1, 'Cà rốt là rễ.', '🥕'], khoai: [1, 'Khoai lang là rễ.', '🍠'],
    cucai: [1, 'Củ cải là rễ.', `<g transform="rotate(20 50 50)">${leaf(50, 34, 40, -120, '#5cc13f')}${leaf(50, 34, 42, -62, '#6fd04e')}<path d="M50 28Q82 26 76 54Q70 78 50 98Q30 78 24 54Q18 26 50 28z" fill="#ff6f9c" ${S}/><path d="M34 68Q50 76 66 68Q60 84 50 97Q40 84 34 68z" fill="#fff"/><path d="M36 42q2-6 8-7" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></g>`],
    rau: [0, 'Rau cải này là lá.', '🥬'], tao: [0, 'Táo là quả.', '🍎'], chuoi: [0, 'Chuối là quả.', '🍌'], suplo: [0, 'Súp lơ xanh là nụ hoa.', '🥦'],
  };
  const soil = `<path d="M0 62H100V100H0z" fill="#9a6238"/><path d="M0 62H100" ${S}/>`, grow = (k, y = 64, s = .4) => `<g transform="translate(50 ${y}) scale(${s})">${PLANT[k]}</g>`;
  const bigPlant = `${two('M0 0Q-6-60 0-110', 9, '#4fae3a')}${[[-24, -18], [-36, -162], [-60, -26], [-70, -154], [-104, -50], [-104, -130]].map(([y, a]) => leaf(-1, y, 50, a, '#6fd04e')).join('')}`;
  const tomato = (x, y) => `<circle cx="${x}" cy="${y}" r="19" fill="#e8403a" ${S}/><path d="M${x - 9} ${y - 17}L${x} ${y - 12}L${x + 9} ${y - 17}" stroke="#2f7d2b" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const STAGE = [
    `${soil}<ellipse cx="50" cy="80" rx="17" ry="11" fill="#e8c07a" ${S}/>`, soil + grow('non', 62, .62),
    `${soil}<g transform="translate(50 62) scale(.4)">${bigPlant}</g>`,
    `${soil}<g transform="translate(50 62) scale(.4)">${bigPlant}${[[0, -112, 28], [-50, -50, 22], [52, -56, 22]].map(a => flower(...a, '#ffe95c', '#f5b323')).join('')}</g>`,
    `${soil}<g transform="translate(50 62) scale(.4)">${bigPlant}${tomato(-44, -44)}${tomato(46, -50)}${tomato(4, -100)}</g>`,
  ];
  const bean = root => `<svg viewBox="0 0 420 300"><rect width="420" height="300" rx="30" fill="#9a6238"/><path d="M0 60V30Q0 0 30 0H390Q420 0 420 30V60z" fill="#c9efff"/><path d="M0 60H420" stroke="#6cc644" stroke-width="16"/>${root ? `<g class="VUO-out">${two('M214 180Q206 220 216 282M212 220Q190 232 178 256M213 226Q236 238 250 262', 9, '#f0d3a0')}</g>` : ''}<path d="M140 140Q150 90 214 98Q288 106 284 152Q280 190 236 184Q212 178 196 188Q144 206 140 140z" fill="#c9574a" ${S}/><path d="M196 188Q212 172 236 184" fill="none" stroke="#fff3d8" stroke-width="8" stroke-linecap="round"/><path d="M168 124Q186 110 210 114" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></svg>`;
  const UD = d => `<rect x="4" y="4" width="92" height="92" rx="14" fill="#c9efff"/><path d="M4 52H96V82Q96 96 82 96H18Q4 96 4 82z" fill="#9a6238"/><path d="M4 52H96" stroke="#6cc644" stroke-width="8"/><path d="${d ? 'M50 60V86M38 76l12 12 12-12' : 'M50 42V14M38 26l12-12 12 12'}" fill="none" stroke="${d ? '#ffd23f' : '#e2403a'}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;

  const CSS = `
.VUO-plot{position:relative;width:420px;height:500px;flex:none;border:6px solid ${K};border-radius:34px;overflow:hidden;box-sizing:content-box}
.VUO-plot.sm{zoom:.84}
.VUO-plot>svg{position:absolute;inset:0;width:100%;height:100%}
.VUO-part{position:absolute;background:none;border:0;padding:0;border-radius:26px;z-index:2}
.VUO-part svg,.VUO-ic svg,.VUO-food svg{width:100%;height:100%;display:block;overflow:visible}
.VUO-than{z-index:3}
.K3-root .VUO-part.g-locked,.K3-root .VUO-pc.g-locked,.K3-root .VUO-ic.g-locked,.K3-root .VUO-hole.g-locked{opacity:1;filter:none}
.K3-root .VUO-part.Q-lit{background:rgba(255,230,128,.85)!important;transform:scale(1.05)}
.VUO-fx{position:absolute;z-index:6;font-size:56px;line-height:1;pointer-events:none;animation:VUO-fx 1.3s ease-in-out both}
@keyframes VUO-fx{from{transform:translateY(var(--d));opacity:0}40%{opacity:1}to{transform:none;opacity:1}}
.VUO-asm{display:flex;gap:22px;align-items:center;margin-right:108px}
.VUO-asm .VUO-plot{overflow:visible}.VUO-asm .VUO-plot>svg{border-radius:28px}
.VUO-tray.four{width:352px;display:grid;grid-template-columns:170px 170px;gap:26px 12px;height:auto}
.K3-root .VUO-food.g-locked{opacity:1;filter:none}
.VUO-tray{width:190px;height:500px;display:flex;flex-direction:column;justify-content:space-around;align-items:center}
.VUO-pc{width:170px;height:146px;border-radius:28px;background:#fffaf0;border:6px solid ${K};padding:8px;z-index:5;position:relative}
.VUO-pc>svg{width:100%;height:100%;overflow:visible}
.VUO-pc.sel{background:#ffe680}
.VUO-pc.bad{background:#ffd0da}
.VUO-hole{position:absolute;border:6px dashed #fff;background:rgba(255,255,255,.4);border-radius:28px;padding:0;z-index:1}
.VUO-hole.over{background:#fff1a8}
.VUO-hole .VUO-pc{position:absolute;inset:-6px;width:auto;height:auto;background:none;border:0;padding:0}
.VUO-hole.Q-lit{transform:none!important}
.VUO-two{margin-right:110px;display:flex;gap:44px;align-items:flex-start;justify-content:center}
.VUO-pot{display:flex;flex-direction:column;align-items:center;gap:12px;border-radius:30px}
.VUO-pot>div:first-child{border:6px solid ${K};border-radius:28px;overflow:hidden;background:#fff;position:relative}
.VUO-pot.me>div:first-child{border-color:#ff7a1a;box-shadow:0 0 0 6px #ffd23f}
.VUO-pot>div:first-child>svg{display:block;height:var(--h);width:calc(var(--h)*.8125)}
.VUO-ics{display:flex;gap:10px}
.VUO-ic{width:88px;height:88px;border-radius:22px;background:#fffaf0;border:5px solid ${K};padding:6px}
button.VUO-ic{box-shadow:0 7px 0 #ff7a1a;border-color:#ff7a1a}
.VUO-two.sm .VUO-ic{width:64px;height:64px;border-width:4px}
.VUO-day::after{content:"";position:absolute;inset:0;background:#1d1748;animation:VUO-day .7s 3 both}
@keyframes VUO-day{0%,100%{opacity:0}50%{opacity:.7}}
.VUO-new svg>g:first-of-type{animation:K3-swap .5s}
.VUO-food{width:180px;height:172px;border-radius:32px;background:#fffaf0;border:6px solid ${K};padding:18px}
.VUO-grid{display:grid;grid-template-columns:repeat(3,180px);gap:26px;background:#c98a4e;border:6px solid ${K};border-radius:36px;padding:26px}
.VUO-bean{width:520px}.VUO-bean svg{width:100%;display:block}
.VUO-out{animation:VUO-out 1.2s ease-out both;transform-origin:214px 180px}
@keyframes VUO-out{from{transform:scale(1,0)}}
.VUO-q{display:flex;align-items:center;gap:20px;font-size:120px;line-height:1}.VUO-q svg{width:130px;height:130px}
.q_vuon3 .K3-card.pic{width:226px}
.q_vuon3 .K3-cards.wide .K3-card.pic{width:182px;height:182px}
.q_vuon3 .K3-slot i svg{width:134px;height:134px}
.q_vuon3 .K3-card.pic.VUO-pr{width:244px;height:226px}
.q_vuon3 .VUO-pr>div{display:flex;gap:8px}
.q_vuon3 .K3-cards:has(.VUO-pr){gap:14px}
.VUO-mi{display:flex;margin-top:4px}.VUO-mi svg{width:35px;height:35px}
.q_vuon3 .VUO-pr>div>div>svg{display:block;width:106px;height:auto;border:4px solid ${K};border-radius:14px}
`;
  const tree = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-60" width="24" height="70" fill="#a5683a"/><circle cx="0" cy="-104" r="56" fill="${f}"/><circle cx="-38" cy="-74" r="36" fill="${f}"/><circle cx="38" cy="-74" r="36" fill="${f}"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d5f3ff"/><circle cx="170" cy="190" r="54" fill="#ffe27a"/><path d="M0 460Q300 330 640 430T1280 400V800H0z" fill="#b7e59a"/>${tree(70, 480, 1, '#7cc95f')}${tree(1190, 470, 1.1, '#7cc95f')}${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 60 + 6} 560V470l20-20 20 20V560z" fill="#fffaf0" stroke="#d9c8a8" stroke-width="4"/>`).join('')}<path d="M0 490h1280v14H0zM0 530h1280v14H0z" fill="#fffaf0"/><path d="M0 556H1280V800H0z" fill="#8fd46b"/><path d="M0 700Q640 660 1280 700V800H0z" fill="#7bc557"/>${[[1130, 640], [1200, 690], [1140, 760], [1235, 600]].map(([x, y]) => `<path d="M${x} ${y}v44" stroke="#4fae3a" stroke-width="8"/>${flower(x, y, 26)}`).join('')}</svg>`;

  function rounds(c, lv) {
    const fx = async (el, k) => { const b = PART[k].box, n = ['re', 'than'].includes(k) ? 3 : 1; for (let i = 0; i < n; i++) { const e = G.el('span', 'VUO-fx', PART[k].e); e.style.cssText = `left:${b[0] + b[2] / 2 + (n > 1 ? (i - 1) * 46 : 50) - 28}px;top:${b[1] + b[3] / 2 - 28}px;--d:${k === 'la' || k === 'hoa' ? -90 : 90}px`; el.appendChild(e); await c.nap(180); } };
    const learnEn = k => c.say([PART[k].n, EN(PART[k].en)]);
    // lắp cây: kéo miếng vào ô, hoặc chạm miếng rồi chạm ô
    const buildQ = () => {
      const ks = ['re', 'la', 'hoa'], hole = {}, pc = {}; let tray, box, sel = null;
      const choose = k => { sel = k; ks.forEach(x => pc[x].classList.toggle('sel', x === k)); };
      const put = (k, h) => { const old = h && h.querySelector('.VUO-pc'); if (old && old !== pc[k]) tray.appendChild(old); (h || tray).appendChild(pc[k]); choose(null); };
      const bad = () => ks.find(k => pc[k].parentNode !== hole[k]);
      return c.make({
        key: 'lap-cay', label: 'Lắp rễ, lá, hoa vào cây',
        build(host, api) {
          const w = G.el('div', 'VUO-asm'); tray = G.el('div', 'VUO-tray'); box = plot(); w.append(tray, box); host.appendChild(w);
          ks.forEach(k => { const h = hole[k] = G.el('div', 'VUO-hole'); h.style.cssText = at(PART[k].box); box.appendChild(h); api.on(h, () => { if (sel) put(sel, h); }); });
          putPart(box, 'than', 'div').style.pointerEvents = 'none';
          G.shuffle(ks).forEach(k => { const e = pc[k] = G.el('button', 'VUO-pc', partSvg(k)); tray.appendChild(e); e.addEventListener('click', ev => ev.stopPropagation()); api.drag(e, { targets: () => [...ks.map(x => hole[x]), tray], drop: t => { if (t) put(k, t === tray ? null : t); }, tap: () => { if (sel && sel !== k && e.parentNode !== tray) put(sel, e.parentNode); else if (e.parentNode !== tray) put(k, null); else choose(sel === k ? null : k); } }); });
        },
        ready: () => ks.every(k => pc[k].parentNode !== tray), check: () => bad() || true, reset: () => ks.forEach(k => put(k, null)),
        wrong: () => { put('re', hole.hoa); put('la', hole.la); put('hoa', hole.re); },
        solve: async fast => { for (const k of ks) { put(k, hole[k]); if (!fast) { G.sfx('pop'); await c.lit(hole[k], P[k]); } } },
        ask: () => c.say([P.build, P.build2]),
        explain: async k => { pc[k].classList.add('bad'); await c.say(P.here); await c.say(P[k]); pc[k].classList.remove('bad'); await c.lit(hole[k], [PART[k].n, k === 're' ? P.down : P.up]); },
        after: async () => { for (const k of ['re', 'than', 'la', 'hoa']) await c.lit(k === 'than' ? box.querySelector('.VUO-than') : hole[k], [PART[k].n, EN(PART[k].en)]); },
      });
    };
    // chạm bộ phận theo việc nó làm
    const partQ = k => () => {
      const box = plot(), T = Object.keys(PART).map(x => ({ k: x, ok: x === k, el: putPart(box, x, 'button') }));
      return c.tap({ key: 'viec-' + k, label: 'Việc của ' + PART[k].n.toLowerCase(), scene: box, targets: T, ask: () => c.say(P['q' + k]), explain: t => c.lit(t.el, P[t.k]), found: () => fx(box, k), after: async () => { await c.say(P[k]); await learnEn(k); } });
    };
    const missQ = k => () => {
      const box = plot(), el = {}; box.classList.add('sm'); Object.keys(PART).forEach(x => { if (x !== k) el[x] = putPart(box, x, 'div'); });
      return c.choice({
        key: 'thieu-' + k, label: 'Cây thiếu ' + PART[k].n.toLowerCase(), scene: box, options: [k, ...pick(Object.keys(el), 2)].map(x => ({ k: x, ok: x === k, cls: 'pic', html: card(partPic(x), PART[x].n) })),
        ask: () => c.say(P.miss), explain: async o => { await c.lit(el[o.k], [PART[o.k].n, P.has]); await c.say(P[o.k]); }, brief: o => c.lit(el[o.k], P.has),
        after: async () => { const e = putPart(box, k, 'div'); G.sfx('pop'); await c.lit(e, P[k]); await learnEn(k); },
      });
    };
    const sortQ = () => c.sort({
      key: 'tren-duoi', label: 'Phần trên và dưới mặt đất', bins: [{ id: 0, html: card(UD(0), 'Trên') }, { id: 1, html: card(UD(1), 'Dưới') }],
      items: [['Rễ', 1, partPic('re'), P.re], ['Hoa', 0, partPic('hoa'), P.hoa], ['Lá', 0, partPic('la'), P.la], [P.carrot, 1, '🥕', P.carrotR], [P.apple, 0, '🍎']].map(([n, bin, a, w]) => ({ n, bin, w, html: card(a) })),
      ask: () => c.say(P.sort), show: it => c.say(it.n), explain: async (it, b, api) => { if (it.w) await c.lit(api.el, it.w); await c.say([it.n, it.bin ? P.down : P.up]); }, brief: it => c.say([it.n, it.bin ? P.down : P.up]),
    });
    const orderQ = L => () => c.order({
      key: 'lon-len-' + L[0], label: L[0] ? 'Thứ tự: mầm, cây, hoa, quả' : 'Thứ tự: hạt, mầm, cây, hoa', slots: ['', '', '', ''], slotSize: [150, 150], items: L.map((s, pos) => ({ s, pos, cls: 'pic', html: pic(STAGE[s]).replace('<svg', '<svg width="158" height="158"') })),
      ask: () => c.say(P.order), explain: async (it, pos) => { await c.say([P['s' + it.s], P.early]); await c.say(P['b' + L[pos]]); }, brief: (it, pos) => c.say(P['b' + L[pos]]),
      placed: it => c.say(P['s' + it.s]),
    });

    // ---------- chậu cây: có hàng biểu tượng nắng, nước, chậu ở dưới
    function pot(g, st, h, ics, tag = 'div') {
      const el = G.el('div', 'VUO-pot'), v = G.el('div'), row = G.el('div', 'VUO-ics'), ic = {}; el.style.setProperty('--h', h + 'px'); el.appendChild(v); if (ics) el.appendChild(row);
      const t = { el, g, st, ic, draw(s = t.st) { t.st = s; v.innerHTML = potSvg(t.g, s); VARS.forEach(x => { if (ic[x]) ic[x].innerHTML = icon(x, t.g[x]); }); }, async days(s) { v.classList.add('VUO-day'); await c.nap(1100); t.draw(s); await c.nap(1000); v.classList.remove('VUO-day'); } };
      if (ics) VARS.forEach(x => { ic[x] = G.el(tag, 'VUO-ic'); row.appendChild(ic[x]); });
      t.draw(); return t;
    }
    const duo = (a, b, sm) => { const e = G.el('div', 'VUO-two' + (sm ? ' sm' : '')); e.append(a.el, b.el); return e; };
    const pass = async (...ps) => { const s = c.say(P.days); await Promise.all(ps.map(p => p.days(fate(p.g)))); await s; };
    const full = () => ({ nang: 1, nuoc: 1, chau: 1 }), but = (...v) => { const g = full(); v.forEach(x => { g[x] = 0; }); return g; };

    // chăm cây: bật những thứ cây cần
    const SODA = `<path d="M56 30L66 4H82" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 30L66 4H82" fill="none" stroke="#ff5d8f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 24H80L72 94H28z" fill="#fff" ${S}/><path d="M23 40H77L71 91H29z" fill="#ff8a1f"/><path d="M20 24H80L72 94H28z" fill="none" ${S}/><g fill="#fff" opacity=".85"><circle cx="38" cy="54" r="4"/><circle cx="58" cy="50" r="5"/><circle cx="48" cy="68" r="5"/><circle cx="62" cy="76" r="4"/><circle cx="38" cy="80" r="4"/></g>`;
    const careQ = () => {
      let p, on = {}; const ks = ['nuoc', 'nang', 'keo', 'ngot'], face = { nuoc: '💧', nang: '☀️', keo: '🍭', ngot: SODA }, B = {};
      const set = (k, v) => { on[k] = v; B[k].classList.toggle('sel', !!v); if (p.g[k] != null) p.g[k] = v ? 1 : 0; p.draw(); };
      return c.make({
        key: 'cham-cay', label: 'Chọn thứ cây cần',
        build(host, api) {
          const w = G.el('div', 'VUO-asm'), l = G.el('div', 'VUO-tray four'); p = pot({ nang: 0, nuoc: 0, chau: 1 }, 'non', 430); w.append(l, p.el); host.appendChild(w);
          G.shuffle(ks).forEach(k => { B[k] = G.el('button', 'VUO-pc', pic(face[k])); l.appendChild(B[k]); api.on(B[k], () => set(k, on[k] ? 0 : 1)); });
        },
        ready: () => ks.some(k => on[k]), check: () => on.keo || on.ngot ? 'sweet' : !on.nuoc ? 'dry' : !on.nang ? 'dark' : true,
        reset: () => ks.forEach(k => set(k, 0)), wrong: () => { set('nuoc', 1); set('keo', 1); }, solve: async fast => { for (const k of ['nuoc', 'nang']) { set(k, 1); if (!fast) { G.sfx('pop'); await c.nap(700); } } if (!fast) await c.say(P.needs); },
        ask: () => c.say(P.care), explain: async r => { await c.lit(r === 'sweet' ? ['keo', 'ngot'].filter(k => on[k]).map(k => B[k]) : p.el, P[r]); },
        after: async () => { await pass(p); await c.say(P.needs); },
      });
    };
    // cây ốm: nhìn dấu hiệu, chọn cách giúp
    const SICK = { dry: [{ nang: 1, nuoc: 0, chau: 1 }, 'heo', 'nuoc'], dark: [{ nang: 0, nuoc: 1, chau: 1 }, 'vang', 'nang'], flood: [{ nang: 1, nuoc: 1, chau: 1, flood: 1 }, 'ung', 'bot'] };
    const HELP = { nuoc: ['💧', 'Tưới nước'], nang: ['☀️', 'Ra nắng'], bot: [`<text x="50" y="78" text-anchor="middle" font-size="74" opacity=".55">💧</text>${slash}`, 'Bớt nước'] };
    const sickQ = s => () => {
      const [g, st, ok] = SICK[s], p = pot({ ...g }, st, 410);
      return c.choice({
        key: 'om-' + s, label: { dry: 'Cây khô: tưới nước', dark: 'Cây trong tối: đưa ra nắng', flood: 'Cây ngập: bớt nước' }[s], scene: p.el, options: Object.keys(HELP).map(k => ({ k, ok: k === ok, cls: 'pic', html: card(...HELP[k]) })),
        ask: () => c.say(P.diag), explain: async o => { if (o.k === 'nang') await c.say(P.sunOk); else if (s === 'dark') await c.say(P.wetOk); await c.lit(p.el, P['c' + s]); }, brief: () => c.lit(p.el, P['c' + s]),
        after: async () => { p.g = full(); p.draw(); await pass(p); await c.say(P.well); },
      });
    };
    const beanQ = () => {
      const box = G.el('div', 'VUO-bean', bean(0));
      return c.choice({
        key: 'mam-dau', label: 'Hạt nảy mầm: rễ ra trước', scene: box, options: ['re', 'la', 'hoa'].map(k => ({ k, ok: k === 're', cls: 'pic', html: card(partPic(k), PART[k].n) })),
        ask: () => c.say(P.bean), explain: async o => { await c.say(o.k === 'la' ? P.beanLa : P.beanHoa); await c.say(P.drink); }, brief: o => c.say(o.k === 'la' ? P.beanLa : P.beanHoa),
        after: async () => { box.innerHTML = bean(1); await c.nap(1200); await c.say(P.beanRe); },
      });
    };
    const rootsQ = () => {
      const box = G.el('div', 'VUO-grid'), T = G.shuffle([...Object.values(FOOD).filter(f => f[0]), ...pick(Object.values(FOOD).filter(f => !f[0]), 3)]).map(f => { const el = G.el('button', 'VUO-food', pic(f[2])); box.appendChild(el); return { f, el, ok: !!f[0] }; });
      return c.tap({ key: 'an-re', label: 'Tìm món ăn là rễ cây', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)), ask: () => c.say(P.roots), explain: t => c.lit(t.el, [t.f[1], P.under]), found: t => c.say(t.f[1]) });
    };

    // ---------- thí nghiệm công bằng
    const others = v => VARS.filter(x => x !== v);
    const pairQ = v => () => {
      const o = one(others(v)), mini = (a, b) => `<div>${G.shuffle([a, b]).map(g => `<div>${potSvg(g, 'non')}<div class="VUO-mi">${VARS.map(x => icon(x, g[x])).join('')}</div></div>`).join('')}</div>`;
      const opts = [{ ok: 1, a: but(v) }, { why: 'many', a: but(v, o) }, Math.random() < .5 ? { why: 'same', a: full() } : { why: 'other', a: but(one(others(v))) }];
      return c.choice({
        key: 'cap-' + v, label: `Chọn cặp chậu công bằng (thử ${v === 'nang' ? 'nắng' : 'nước'})`, scene: G.el('div', 'K3-panel VUO-q', `<span>🐰</span>${icon(v, 1)}<span>❓</span>`),
        options: opts.map(x => ({ ...x, cls: 'pic VUO-pr', html: mini(full(), x.a) })),
        ask: () => c.say([P['t' + v], P.fair, P.pair]), explain: x => c.say(P[x.why]), after: () => c.say(P.only),
      });
    };
    // chỉnh chậu bên phải cho công bằng, rồi xem kết quả
    const fairQ = v => () => {
      const start = () => but(...others(v)); let a, b;
      const diff = () => VARS.filter(x => a.g[x] !== b.g[x]), set = g => { b.g = g; b.draw(); };
      return c.make({
        key: 'dung-' + v, label: 'Tự dựng thí nghiệm công bằng: ' + { nang: 'nắng', nuoc: 'nước', chau: 'chậu to, nhỏ' }[v],
        build(host, api) { a = pot(full(), 'non', 400, 1); b = pot(start(), 'non', 400, 1, 'button'); b.el.classList.add('me'); host.appendChild(duo(a, b)); VARS.forEach(x => api.on(b.ic[x], () => { b.g[x] = 1 - b.g[x]; b.draw(); })); },
        check: () => { const d = diff(); return d.length === 1 && d[0] === v || (d.length ? 'extra' : 'same'); },
        reset: () => set(start()), wrong: () => set(but(...others(v), v)),
        solve: async fast => { if (fast) return set(but(v)); for (const x of VARS) { b.g[x] = x === v ? 0 : 1; b.draw(); G.sfx('pop'); await c.lit([a.ic[x], b.ic[x]], x === v ? P.want : P.equal); } },
        ask: () => c.say([P['t' + v], P.set]),
        explain: async r => { if (r === 'same') await c.say(P.same); else for (const x of diff().filter(x => x !== v).slice(0, 1)) await c.lit([a.ic[x], b.ic[x]], P.extra); await c.lit([a.ic[v], b.ic[v]], P.want); },
        after: async () => { await pass(a, b); await c.say(P['k' + v]); },
      });
    };
    // đoán kết quả của hai chậu
    const predictQ = (x, y) => () => {
      const G2 = G.shuffle([x ? but(x) : full(), but(y)]), ps = G2.map(g => pot(g, 'non', 330, 1)), low = i => fate(G2[i]) === 'tot' ? 'heo' : fate(G2[i]), bad = G2.map(g => fate(g) !== 'tot');
      const truth = bad.join(), all = [[false, true], [true, false], [true, true], [false, false]];
      return c.choice({
        key: 'doan-' + (x || 'du') + '-' + y, label: 'Đoán kết quả hai chậu', scene: duo(...ps, 1),
        options: [bad, ...pick(all.filter(o => o.join() !== truth), 2)].map(o => ({ o, ok: o === bad, cls: 'pic VUO-pr', html: `<svg viewBox="0 -22 240 220" style="width:222px;height:204px">${o.map((z, i) => `<g transform="translate(${60 + i * 116} 192) scale(.8)">${cup(1, G2[i].nuoc)}<g transform="translate(0 -78)">${PLANT[z ? low(i) : 'tot']}</g></g>`).join('')}</svg>` })),
        ask: () => c.say(P.guess),
        explain: async ({ o }) => { const i = o.findIndex((z, j) => z !== bad[j]); await c.lit(ps[i].el, bad[i] ? P[G2[i].nuoc ? 'lnang' : 'lnuoc'] : P.full); await c.say(P.both); },
        after: async () => { await pass(...ps); for (const v of [x, y]) if (v) await c.say(P['k' + v]); },
      });
    };
    // thí nghiệm có một chỗ chưa công bằng: tìm chỗ phải sửa ở chậu bên phải
    const fixQ = v => () => {
      const o = one(others(v)), a = pot(full(), 'non', 380, 1), b = pot(but(v, o), 'non', 380, 1, 'button'), box = duo(a, b); b.el.classList.add('me'); box.style.marginRight = '60px';
      return c.tap({
        key: `sua-${v}-${o}`, label: 'Tìm chỗ chưa công bằng', scene: box, targets: VARS.map(x => ({ x, el: b.ic[x], ok: x === o })),
        ask: () => c.say([P['t' + v], P.fix]), explain: t => c.lit([a.ic[t.x], b.ic[t.x]], t.x === v ? P.want : P.equal),
        found: async () => { b.g[o] = 1; b.draw(); await c.lit([a.ic[o], b.ic[o]], P.equal); }, after: async () => { await pass(a, b); await c.say(P['k' + v]); },
      });
    };
    // nhìn kết quả, tìm nguyên nhân
    const whyQ = v => () => {
      const ps = G.shuffle([full(), but(v)]).map(g => pot(g, fate(g), 330, 1));
      return c.choice({
        key: 'tai-' + v, label: 'Rút ra kết luận từ thí nghiệm', scene: duo(...ps, 1), options: VARS.map(x => ({ x, ok: x === v, cls: 'pic', html: card(x === 'chau' ? `<g transform="translate(50 92) scale(.76)">${cup(1, 1)}</g>` : ICON[x], { nang: 'Nắng', nuoc: 'Nước', chau: 'Chậu' }[x]) })),
        ask: () => c.say(P.why), explain: o => c.lit(ps.map(p => p.ic[o.x]), P.equal), after: async () => { await c.lit(ps.map(p => p.ic[v]), P.only); await c.say(P['k' + v]); },
      });
    };
    if (lv === 1) { const [a, b] = pick(['re', 'la', 'hoa'], 2); return [buildQ, partQ(a), sortQ, partQ(b), missQ(one(['re', 'la', 'than'].filter(k => k !== b)))]; }
    if (lv === 2) { const s = pick(['dry', 'dark', 'flood'], 2); return [orderQ(one([[0, 1, 2, 3], [1, 2, 3, 4]])), careQ, sickQ(s[0]), rootsQ, sickQ(s[1]), Math.random() < .5 ? beanQ : partQ('than')]; }
    const [v, w] = pick(['nang', 'nuoc'], 2), pr = one([[null, 'nang'], [null, 'nuoc'], ['nang', 'nuoc']]);
    return [pairQ(v), fairQ(w), predictQ(...pr), fixQ(v), whyQ(w), fairQ('chau')];
  }

  G.Q.add({
    id: 'vuon', area: 'kh', skill: 'kh.cay', trains: ['kh.cay'], title: 'Vườn Thí Nghiệm', icon: '🌻', who: '🐰',
    story: (h, s) => `${h} ơi, ${s} ơi! Thỏ mới có một khu vườn. Giúp Thỏ trồng cây với!`,
    goals: ['Mình tìm hiểu rễ, thân, lá và hoa nhé.', 'Mình xem cây lớn lên và cần những gì nhé.', 'Thử thách khó đây! Mình làm thí nghiệm công bằng với hai chậu cây nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    finale: () => G.el('div', 'Q-stack', `<svg viewBox="0 -70 700 370" width="800">${[90, 260, 430, 600].map((x, i) => `<g transform="translate(${x} 290) scale(${i % 2 ? 1.1 : 1.3})">${cup(1, 1)}<g transform="translate(0 -78)">${PLANT.tot}</g></g>`).join('')}</svg>`),
    lines: () => [...Object.values(P), ...Object.values(PART).flatMap(p => [p.n, EN(p.en)]), ...Object.values(FOOD).map(f => f[1])],
  });
})();


// ===== Nhiệm vụ "Con Sâu Chở Câu" (xepcau) : mỗi đốt sâu là một từ; xếp đốt thành câu đúng với tranh, chữ hoa đầu câu, dấu ở cuối câu =====
// Đầu sâu = đầu câu, đuôi sâu = cuối câu. Chạm từ nào nghe từ đó; cả câu chỉ được đọc khi bé đã làm đúng hoặc đã sai hai lần.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`, G4 = G.K3;
  G.learn.SKILLS['tv.xepcau'] = 'Xếp từ thành câu, dấu chấm';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1);

  // ---------- hình vẽ, khung 260x150, mặt đất y = 144
  const em = (e, x, y, s, flip) => `<text ${flip ? `transform="translate(${2 * x} 0) scale(-1 1)" ` : ''}x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const MAN = {   // chiều cao, màu áo, tóc
    'bé': [82, '#ffd23f', (y, r) => `<path d="M${-r} ${y}A${r} ${r} 0 0 1 ${r} ${y}Q0 ${y - r * .8} ${-r} ${y}Z" fill="#4a3428" ${S}/><path d="M0 ${y - r}q-3-9 6-10" fill="none" ${S}/>`],
    'mẹ': [124, '#ff8fb8', (y, r) => `<path d="M${-r} ${y}A${r} ${r} 0 0 1 ${r} ${y}Q4 ${y - r * .4} ${-r * .3} ${y - r * .6}T${-r} ${y}Z" fill="#6b3f22" ${S}/>`, (y, r) => `<path d="M${-r - 3} ${y}A${r + 3} ${r + 3} 0 0 1 ${r + 3} ${y}L${r + 7} ${y + 30}H${-r - 7}Z" fill="#6b3f22" ${S}/>`],
    'bà': [116, '#a988e8', (y, r) => `<path d="M${-r} ${y - 2}A${r} ${r} 0 0 1 ${r} ${y - 2}Q0 ${y - r} ${-r} ${y - 2}Z" fill="#d9d9e2" ${S}/><circle cx="-6.5" cy="${y + 1}" r="5.5" fill="#fff" fill-opacity=".5" stroke="${K}" stroke-width="2"/><circle cx="6.5" cy="${y + 1}" r="5.5" fill="#fff" fill-opacity=".5" stroke="${K}" stroke-width="2"/>`, (y, r) => `<circle cx="0" cy="${y - r - 5}" r="9" fill="#d9d9e2" ${S}/>`],
    'bố': [130, '#5aa9f5', (y, r) => `<path d="M${-r} ${y - 1}Q${-r - 1} ${y - r - 6} 2 ${y - r - 5}T${r} ${y - 1}Q${r - 4} ${y - 9} 2 ${y - 9}T${-r} ${y - 1}Z" fill="#2f2a3a" ${S}/><path d="M-6 ${y + 5}q6-4 12 0" fill="none" stroke="#2f2a3a" stroke-width="4" stroke-linecap="round"/>`],
  };
  // người: k, x, hands [[dx, y]…] (điểm đặt bàn tay), o: { kick, hat, front: vẽ trước thân nhưng sau tay, y }
  function man(k, x, hands, o = {}) {
    const [h, col, hair, back] = MAN[k], r = k === 'bé' ? 17 : 18, g = o.y || 144, hy = g - h + r + 2, ny = hy + r - 1, hip = g - h * (k === 'bố' ? .42 : .27), w = k === 'bé' ? 13 : 16, sk = '#ffd9b8';
    const legs = o.kick ? `<path d="M-6 ${hip}V${g - 3}M6 ${hip}L30 ${g - 12}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-6 ${hip}V${g - 3}M6 ${hip}L30 ${g - 12}" stroke="#6d7fb8" stroke-width="5" stroke-linecap="round"/>`
      : `<path d="M-6 ${hip}V${g - 3}M6 ${hip}V${g - 3}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-6 ${hip}V${g - 3}M6 ${hip}V${g - 3}" stroke="#6d7fb8" stroke-width="5" stroke-linecap="round"/>`;
    const arm = hands.map(([dx, y]) => { const d = `M${dx < 0 ? -w + 4 : w - 4} ${ny + 9}L${dx} ${y}`; return `<path d="${d}" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="${d}" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`; }).join('');
    const hat = o.hat ? `<path d="M${-r + 1} ${hy - 7}Q${-r + 1} ${hy - r - 16} 0 ${hy - r - 16}T${r - 1} ${hy - 7}Z" fill="${o.hat}" ${S}/><path d="M${-r - 9} ${hy - 6}H${r + 9}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${-r - 9} ${hy - 6}H${r + 9}" stroke="${o.hat}" stroke-width="4.5" stroke-linecap="round"/>` : '';
    return `<g transform="translate(${x} 0)">${back ? back(hy, r) : ''}${legs}<path d="M${-w + 3} ${ny}H${w - 3}L${w + 4} ${hip + 6}H${-w - 4}Z" fill="${o.col || col}" ${S}/><circle cx="0" cy="${hy}" r="${r}" fill="${sk}" ${S}/>${hair(hy, r)}<circle cx="-6" cy="${hy + 2}" r="2.2" fill="${K}"/><circle cx="6" cy="${hy + 2}" r="2.2" fill="${K}"/><path d="M-4 ${hy + 9}q4 4 8 0" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>${hat}${o.front || ''}${arm}</g>`;
  }
  const ANI = { 'mèo': '🐈', 'chó': '🐕', 'gà': '🐓', 'bò': '🐄', 'cá': '🐟' }, HAT = { 'đỏ': '#ff4d5e', 'xanh': '#3f8fff' };
  const book = (y, s = 1) => `<g transform="translate(0 ${y}) scale(${s})"><path d="M0 0Q-14-9-28-3V19Q-14 13 0 22Q14 13 28 19V-3Q14-9 0 0Z" fill="#ff7a5c" ${S}/><path d="M0 0V22" ${S}/></g>`;
  const read = (k, x) => { const y = 144 - MAN[k][0] * .52; return man(k, x, [[-24, y + 9], [24, y + 9]], { front: book(y, k === 'bé' ? .85 : 1) }); };
  const stall = `<path d="M176 60V144M250 60V144" ${S} stroke-width="6"/><rect x="170" y="100" width="86" height="42" rx="4" fill="#d98f52" ${S}/><path d="M166 62L176 36H250L260 62Z" fill="#ff7a7a" ${S}/><path d="M194 37L190 62M213 37V62M232 37L236 62" ${S}/>${em('🍎', 188, 99, 22)}${em('🥕', 212, 99, 24)}${em('🍌', 237, 99, 24)}`;
  const shop = (k, x) => man(k, x, [[-20, 100], [24, 104]], { front: k === 'bé' ? '' : em('🧺', 26, 128, 30) });
  const ball = x => em('⚽', x, 142, 30) + `<path d="M${x - 24} 112l-9-4M${x - 20} 104l-6-8" stroke="#8d80ab" stroke-width="4" stroke-linecap="round"/>`;
  const hold = k => k === 'bé' ? `<g transform="translate(12 12) scale(.62)">${man('bé', 0, [[-18, 96], [18, 96]], { y: 160 })}</g>` : em(ANI[k], 8, 116, 46);
  const table = `<path d="M70 82V143M190 82V143" ${S} stroke-width="10"/><rect x="52" y="72" width="156" height="14" rx="5" fill="#d98f52" ${S}/>`;
  const grass = x => `<path d="M${x - 22} 144Q${x - 24} 122 ${x - 30} 116Q${x - 14} 122 ${x - 12} 134Q${x - 8} 112 ${x - 2} 106Q${x + 4} 118 ${x + 4} 134Q${x + 10} 118 ${x + 22} 114Q${x + 14} 126 ${x + 14} 144Z" fill="#4fc46a" ${S}/>`;

  // ---------- kho câu. w: các từ; r: vai của từng từ (để giảng); kind: nhóm; two = "A và B" đổi chỗ vẫn đúng
  const D = [], add = (kind, r, w, svg) => { const two = kind === 'va', q = { kind, r, w, svg, say: cap(w.join(' ')) + '.' }; q.ans = two ? [w, [w[2], 'và', w[0], w[3]]] : [w]; q.id = w.join('-').replace(/ /g, '-').replace(/đ/g, 'dd').normalize('NFD').replace(/[\u0300-\u036f]/g, m => ({ '\u0300': 'f', '\u0301': 's', '\u0309': 'r', '\u0303': 'x', '\u0323': 'j', '\u0302': 'z', '\u0306': 'w', '\u031b': 'w' }[m] || '')); D.push(q); };
  const R3 = ['ai', 'lam', 'gi'];
  for (const k of ['bố', 'bé']) add('doc', R3, [k, 'đọc', 'sách'], () => read(k, 130));
  for (const k of ['bé', 'bố']) add('da', R3, [k, 'đá', 'bóng'], () => man(k, 104, [[-28, 84], [26, 80]], { kick: 1 }) + ball(166));
  for (const [a, b] of [['mẹ', 'bé'], ['bà', 'bé'], ['bé', 'mèo'], ['mẹ', 'mèo']]) add('be', R3, [a, 'bế', b], () => a === 'bé' ? man(a, 130, [[-18, 122], [22, 122]], { col: '#a5d8ff', front: em(ANI[b], 3, 131, 34) }) : man(a, 126, [[-10, 104], [30, 104]], { front: hold(b) }));
  for (const [k, m] of [['bé', 'đỏ'], ['bé', 'xanh'], ['mẹ', 'đỏ']]) add('mu', ['ai', 'lam', 'vat', 'mau'], [k, 'đội', 'mũ', m], () => man(k, 130, k === 'bé' ? [[-28, 112], [28, 112]] : [[-30, 100], [30, 100]], { hat: HAT[m] }));
  add('cho', ['ai', 'lam', 'dau'], ['mẹ', 'đi', 'chợ'], () => stall + shop('mẹ', 96));
  add('an', ['conan', 'lam', 'gi'], ['mèo', 'ăn', 'cá'], () => em(ANI['mèo'], 166, 130, 92) + `<ellipse cx="86" cy="138" rx="38" ry="8" fill="#fff" ${S}/>` + em('🐟', 86, 136, 40));
  add('an', ['conan', 'lam', 'gi'], ['bò', 'ăn', 'cỏ'], () => em(ANI['bò'], 160, 128, 104) + grass(88) + grass(62));
  for (const [a, b] of [['chó', 'mèo'], ['mèo', 'chó'], ['mèo', 'gà'], ['chó', 'gà']]) add('duoi', ['duoi', 'lam', 'chay'], [a, 'đuổi', b], () => em(ANI[a], 78, 132, 74, 1) + em(ANI[b], 200, 134, 62, 1) + `<path d="M30 84H8M28 104H2M32 124H12M150 92h-14M150 108h-18" stroke="#8d80ab" stroke-width="5" stroke-linecap="round"/>`);
  for (const [k, p] of [['mèo', 'ở trên'], ['mèo', 'ở dưới'], ['gà', 'ở trên'], ['chó', 'ở dưới']]) add('vitri', ['con', 'noi', 'gi'], [k, p, 'bàn'], () => table + em(ANI[k], 130, p === 'ở trên' ? 62 : 136, p === 'ở trên' ? 64 : 50));
  for (const [a, b] of [['bé', 'gà'], ['bà', 'gà'], ['bé', 'bò'], ['bà', 'chó']]) add('choan', ['ai', 'chov', 'duoc', 'an'], [a, 'cho', b, 'ăn'], () => man(a, 66, [[-20, 112], [34, 96]], { front: `<path d="M22 92h26q-2 14-13 14t-13-14z" fill="#fff" ${S}/>` }) + `<g fill="#f0a020" stroke="${K}" stroke-width="1.5">${[[112, 104], [120, 116], [128, 128], [122, 142], [134, 140], [143, 143], [112, 141]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6"/>`).join('')}</g>` + em(ANI[b], b === 'gà' ? 186 : 196, b === 'gà' ? 133 : 130, b === 'gà' ? 68 : 88));
  const V4 = ['hai', 'va', 'hai', 'viec'];
  add('va', V4, ['bà', 'và', 'bé', 'đi chợ'], () => stall + shop('bà', 52) + shop('bé', 122));
  add('va', V4, ['bố', 'và', 'bé', 'đá bóng'], () => man('bố', 58, [[-28, 84], [26, 80]], { kick: 1 }) + ball(130) + `<g transform="translate(260 0) scale(-1 1)">${man('bé', 58, [[-26, 90], [24, 88]], { kick: 1 })}</g>`);
  add('va', V4, ['mẹ', 'và', 'bé', 'đọc sách'], () => read('mẹ', 88) + read('bé', 176));
  const of = (...ks) => D.filter(q => ks.includes(q.kind)), WORDS = [...new Set(D.flatMap(q => q.w))];

  const ASKS = ['Ai bế bé?', 'Mèo ở đâu?', 'Bò ăn gì?', 'Bé có mũ không?'];
  const TELL = ['Mẹ bế bé.', 'Mèo ở trên bàn.', 'Bò ăn cỏ.', 'Bé đọc sách.'];

  const P = {
    dien: 'Con nhìn tranh rồi tìm từ còn thiếu nhé.', xep: 'Con nhìn tranh rồi xếp từ thành câu nhé.', tap: 'Chạm vào từ thì nghe được từ đó.', extra: 'Có một từ thừa, con đừng dùng.',
    ao: 'Chạm vào từ cần viết hoa, rồi chạm chỗ đặt dấu chấm.', chon: 'Câu nào đúng với tranh? Con đọc rồi chọn nhé.', chose: 'Câu con chọn là',
    old: 'Câu này đúng với tranh cũ.', doi: 'Tranh đổi rồi! Con đổi một từ cho đúng tranh nhé.', first: 'Con chạm vào từ cần đổi trước nhé.',
    thua: 'Câu này thừa một từ. Con chạm vào từ thừa nhé.', need: 'Bỏ từ này thì câu không đúng với tranh nữa.',
    hoi: 'Con chọn dấu cuối câu nhé. Câu này kể hay hỏi?', ke: 'Câu này kể cho mình nghe, nên có dấu chấm.', ask: 'Câu này hỏi, nên có dấu chấm hỏi.',
    hear: 'Mình đọc câu của con nhé.', look: 'Con nhìn lại tranh nhé.', cap: 'Chữ đầu câu phải viết hoa.', only: 'Chỉ chữ đầu câu viết hoa thôi.', dot: 'Dấu chấm đứng ở cuối câu.', hoaDau: 'Từ có chữ hoa đứng ở đầu câu.',
    end: 'Con sâu chở được bao nhiêu câu hay! Con xếp câu giỏi quá!',
  };
  const ROLE = {
    ai: 'Ai đang làm việc này? Người đó đứng đầu câu.', lam: 'Tiếp theo là từ chỉ việc đang làm.', gi: 'Cuối câu là người hay vật trong tranh.', vat: 'Từ mũ đứng ngay sau từ đội.', mau: 'Mũ màu gì? Từ chỉ màu đứng sau từ mũ.', dau: 'Cuối câu là nơi đi tới.',
    duoi: 'Ai chạy phía sau để đuổi? Bạn đó đứng đầu câu.', chay: 'Ai đang bị đuổi? Bạn đó đứng cuối câu.', conan: 'Con nào đang ăn? Con đó đứng đầu câu.', con: 'Trong tranh có con gì? Con vật đứng đầu câu.', noi: 'Con vật ở trên hay ở dưới?',
    chov: 'Sau tên người là từ cho.', duoc: 'Con vật nào được cho ăn?', an: 'Từ ăn đứng cuối câu.', hai: 'Trong tranh có hai người nào?', va: 'Từ và đứng giữa hai người.', viec: 'Cuối câu là việc hai người cùng làm.',
  };

  // ---------- từ gây nhiễu: sai rõ với tranh, không tạo câu dữ
  const MEN = ['bố', 'mẹ', 'bà', 'bé'], BEAST = ['mèo', 'chó', 'gà', 'bò'];
  function bads(q, i) {
    const w = q.w[i], no = x => x.filter(y => !q.w.includes(y)), live = MEN.concat(BEAST).includes(q.w[q.w.length - 1]);
    if (w === 'ở trên') return ['ở dưới']; if (w === 'ở dưới') return ['ở trên'];
    if (w === 'bàn') return ['mũ'];      // tránh “bàn sách”, “bóng bàn” nghe vẫn có nghĩa
    if (w === 'đỏ') return ['xanh']; if (w === 'xanh') return ['đỏ'];
    if (MEN.includes(w) && i !== q.w.length - 1) return no(MEN);
    if (BEAST.includes(w) && (i !== q.w.length - 1 || q.kind === 'duoi')) return no(BEAST);
    if (q.r[i] === 'lam') return no(live || q.kind === 'an' ? ['đọc', 'đội'] : ['đọc', 'đội', 'bế']);
    return no(['sách', 'bóng', 'mũ']);
  }
  const okSeq = (q, s) => q.ans.some(a => a.length === s.length && a.every((x, i) => x === s[i]));
  const near = (q, s) => q.ans.map(a => [a, a.filter((x, i) => x === s[i]).length]).sort((a, b) => b[1] - a[1])[0][0];
  // câu có đúng một từ khác (cùng nhóm), để đổi từ và để làm thẻ gây nhiễu
  const diff = (a, b) => a.w.length === b.w.length ? a.w.map((x, i) => i).filter(i => a.w[i] !== b.w[i]) : [];
  const nears = q => D.filter(z => z !== q && z.kind === q.kind && diff(q, z).length === 1);

  // ---------- con sâu
  const GR = ['#a5e06b', '#ffe07a', '#9fdcff', '#ffc0d8', '#d3c0ff'];
  const head = `<svg viewBox="0 0 104 124"><path d="M40 32Q32 12 20 10M62 30Q66 10 78 8" fill="none" ${S} stroke-width="5"/><circle cx="19" cy="10" r="7" fill="#ff7a7a" ${S}/><circle cx="79" cy="8" r="7" fill="#ff7a7a" ${S}/><circle cx="52" cy="70" r="43" fill="#7ed957" ${S} stroke-width="5"/><circle cx="36" cy="62" r="10" fill="#fff" ${S}/><circle cx="64" cy="62" r="10" fill="#fff" ${S}/><circle cx="34" cy="63" r="4.5" fill="${K}"/><circle cx="62" cy="63" r="4.5" fill="${K}"/><path d="M34 86q15 14 30 0" fill="none" ${S} stroke-width="5"/><circle cx="24" cy="80" r="6" fill="#ffb0b0"/><circle cx="78" cy="80" r="6" fill="#ffb0b0"/></svg>`;
  const CSS = `
.q_xepcau3 .K3-ear{top:18px;bottom:auto}
.q_xepcau3 .Q-stack{gap:14px;justify-content:space-evenly}
.XC-pic{padding:8px 22px;height:262px;box-sizing:border-box}.XC-pic svg{height:236px;width:410px;overflow:visible}.XC-pic.s{height:232px}.XC-pic.s svg{height:206px;width:358px}
.XC-pic.new{animation:K3-swap .5s}
.XC-worm{display:flex;align-items:flex-end;justify-content:center;height:134px}
.XC-h{width:104px;height:124px;flex:none;margin-right:-10px;position:relative;z-index:3}
.XC-h svg{width:100%;height:100%;overflow:visible}
.XC-s{min-width:104px;height:92px;margin:0 -3px 6px;padding:0 19px;box-sizing:border-box;border-radius:44px;border:6px solid ${K};font-family:inherit;font-size:42px;font-weight:900;color:${K};display:flex;align-items:center;justify-content:center;white-space:nowrap;position:relative;transition:transform .2s}
.XC-s:before,.XC-s:after{content:'';position:absolute;bottom:-15px;width:9px;height:12px;border-radius:0 0 8px 8px;background:${K}}.XC-s:before{left:28%}.XC-s:after{right:28%}
.XC-s.no{background:#fff9!important;border-style:dashed;border-color:#8d80ab}.XC-s.no:before,.XC-s.no:after{display:none}
.XC-s.over{border-color:#ffb800;transform:scale(1.08)}.XC-s.pop{animation:K3-swap .3s}
.XC-s.g-locked{opacity:1}.XC-s b{color:#e0245e}
.XC-tail{min-width:62px;height:62px;margin:0 0 6px -3px;border-radius:50%;border:6px solid ${K};background:#7ed957;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:900;line-height:1;color:${K}}
.XC-tail i,.XC-d i{width:15px;height:15px;border-radius:50%;background:${K}}
.XC-d{width:78px;height:78px;margin:0 0 13px -1px;border-radius:50%;border:6px dashed #8d80ab;background:#fffc;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:0}
.XC-d.on{border:6px solid ${K};background:#ffd23f}.XC-d.g-locked{opacity:1}
.XC-tray{display:flex;gap:14px;justify-content:center;min-height:98px}
.XC-t{min-width:100px;height:88px;padding:0 18px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 7px 0 ${K};font-family:inherit;font-size:42px;font-weight:900;color:${K};white-space:nowrap;touch-action:none;position:relative;z-index:20}
.XC-t.used{visibility:hidden}
.XC-go .XC-h,.XC-go .XC-s,.XC-go .XC-tail{animation:XC-go .5s infinite alternate ease-in-out}
.XC-go>:nth-child(2n){animation-delay:.25s!important}
@keyframes XC-go{to{transform:translateY(-20px)}}
.XC-worm.walk{animation:XC-walk 1.6s ease-in-out}@keyframes XC-walk{50%{transform:translateX(-46px)}}
.XC-s.fly{animation:XC-fly .6s forwards}@keyframes XC-fly{to{transform:translateY(-150px) rotate(50deg);opacity:0}}
.XC-col .K3-cards{flex-direction:column;gap:17px;padding-bottom:12px}
.XC-col .K3-card{height:86px;min-width:430px;font-size:42px;border-radius:44px}
.q_xepcau3 .Q-item{font-size:52px;height:130px}
.XC-end{width:96px;height:96px;border-radius:50%;border:6px solid ${K};background:#7ed957;display:flex;align-items:center;justify-content:center;font-size:74px;line-height:1}.XC-end i{width:24px;height:24px;border-radius:50%;background:${K}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9efff"/><path d="M0 470Q320 380 640 450T1280 430V800H0Z" fill="#b9e58a"/><path d="M0 610Q400 550 760 610T1280 590V800H0Z" fill="#9bd66a"/><g fill="#fff" opacity=".85"><path d="M60 210a34 34 0 0 1 60-24 40 40 0 0 1 72 24z"/><path d="M1100 380a26 26 0 0 1 46-18 32 32 0 0 1 56 18z"/></g><g stroke="#3d8b2f" stroke-width="7" fill="#5cbf46"><path d="M1190 800Q1180 690 1210 590" fill="none"/><path d="M1200 690Q1130 680 1120 620Q1190 620 1202 680ZM1206 640Q1270 620 1270 560Q1210 570 1206 630Z"/></g><g fill="#ff9fc8">${[[1140, 740], [220, 500], [90, 430]].map(([x, y]) => `<circle cx="${x - 12}" cy="${y}" r="11"/><circle cx="${x + 12}" cy="${y}" r="11"/><circle cx="${x}" cy="${y - 12}" r="11"/><circle cx="${x}" cy="${y + 12}" r="11"/><circle cx="${x}" cy="${y}" r="8" fill="#ffd23f"/>`).join('')}</g></svg>`;

  function rounds(c, lv) {
    const picOf = (q, cls = '') => G.el('div', 'K3-panel XC-pic ' + cls, `<svg viewBox="${q.w[0] === 'bé' && ['doc', 'da', 'be', 'mu'].includes(q.kind) ? '43 45 174 101' : '0 0 260 150'}">${q.svg()}</svg>`);
    const seg = (w, i, big) => { const b = G.el('button', 'XC-s', w ? (big && !i ? `<span><b>${cap(w)[0]}</b>${w.slice(1)}</span>` : w) : ''); b.style.background = GR[i % 5]; if (!w) b.classList.add('no'); return b; };
    const tail = t => G.el('div', 'XC-tail', t === '.' ? '<i></i>' : t || '');
    const start = col => c.root.classList.toggle('XC-col', !!col);
    // sâu bò đi, đọc cả câu
    const go = async (worm, q, s) => { worm.classList.add('XC-go', 'walk'); await c.say(cap((s || q.w).join(' ')) + '.'); await c.nap(400); worm.classList.remove('XC-go', 'walk'); };
    const whole = (worm, w) => { worm.innerHTML = ''; worm.append(G.el('div', 'XC-h', head), ...w.map((x, i) => { const e = seg(x, i, 1); e.disabled = true; return e; }), tail('.')); };

    // Con sâu có ô trống. have: từ có sẵn (null = trống); tray: các từ rời; big: từ đầu hiện chữ hoa ngay từ đầu
    const build = (q, o) => () => {
      start(); let host, worm, tray, S, T, apiX;
      const show = (w, i) => o.big && (w === q.w[0] || (o.key === 'dien' && o.have[0] === null && i !== 1 && i !== 2)) ? cap(w) : w;   // thiếu từ đầu thì thẻ nào cũng viết hoa, khỏi lộ
      const seq = () => S.map(t => t === null ? null : typeof t === 'number' ? T[t].w : t);
      const segs = () => [...worm.querySelectorAll('.XC-s')];
      const paint = pop => {
        worm.innerHTML = ''; worm.append(G.el('div', 'XC-h', head));
        seq().forEach((w, i) => { const e = seg(w && show(w, i), i); if (w && i === pop) e.classList.add('pop'); worm.append(e); if (w && typeof S[i] === 'number') apiX.on(e, () => { G.say(w); S[i] = null; paint(); }); else if (w) { apiX.on(e, () => G.say(w)); } });
        worm.append(tail(o.big ? '.' : '')); T.forEach((t, k) => t.el.classList.toggle('used', S.includes(k)));
      };
      const put = (k, i) => { if (S.includes(k)) return; if (i == null || i < 0) i = S.indexOf(null); if (i < 0) i = o.have.lastIndexOf(null); if (o.have[i] !== null) return; S[i] = k; G.say(T[k].w); paint(i); };
      const find = (w, used) => T.findIndex((t, k) => t.w === w && !used.includes(k));
      const fill = async (want, slow) => { S = [...o.have]; paint(); for (let i = 0; i < S.length; i++) if (S[i] === null) { S[i] = find(want[i], S); paint(i); if (slow) { await c.say(want[i]); await c.nap(150); } } };
      const wrongSeq = () => { const free = o.have.map((x, i) => x === null ? i : -1).filter(i => i >= 0); if (free.length === 1) { const s = [...o.have]; s[free[0]] = T.find(t => t.w !== q.w[free[0]]).w; return s; } const s = [...q.w]; [s[0], s[1]] = [s[1], s[0]]; return s; };
      return c.make({
        key: `${o.key}-${q.id}`, label: `${o.label}: ${q.say}`,
        build(h, api) {
          host = h; apiX = api; S = [...o.have]; worm = G.el('div', 'XC-worm'); tray = G.el('div', 'XC-tray');
          let ws = G.shuffle([...o.tray]); for (let n = 0; n < 30 && ws.length > 2 && q.ans.some(a => ws.filter(w => a.includes(w)).join() === a.join()); n++) ws = G.shuffle([...o.tray]);
          T = ws.map((w, k) => { const e = G.el('button', 'XC-t', show(w)); tray.append(e); api.drag(e, { targets: segs, can: () => !S.includes(k), drop: t => put(k, t ? segs().indexOf(t) : -1), tap: () => put(k) }); return { w, el: e }; });
          host.append(picOf(q), worm, tray); paint();
        },
        ready: () => !S.includes(null), check: () => okSeq(q, seq()) || { s: seq() }, reset() { S = [...o.have]; paint(); }, wrong: () => fill(wrongSeq()),
        solve: fast => fill(q.w, !fast),
        ask: async again => { await c.say(o.ask); if (o.more) await c.say(o.more); if (!again && !rounds.told) { rounds.told = 1; await c.say(P.tap); } },
        explain: async r => {
          const best = near(q, r.s), i = r.s.findIndex((w, k) => w !== best[k]), e = segs();
          await c.say(P.hear); for (let k = 0; k < r.s.length; k++) await c.lit(e[k], r.s[k]);
          await c.lit(e[i], i === 0 && o.big && o.key === 'xep' ? P.hoaDau : ROLE[q.r[i]]);
        },
        brief: () => c.say(q.say),
        after: async () => { const s = seq(); whole(worm, s); tray.innerHTML = ''; await go(worm, q, s); if (lv > 1 && o.key === 'xep') await c.say([P.cap, P.dot]); },
      });
    };
    const dien = (q, i) => build(q, { key: 'dien', label: 'Tìm từ còn thiếu', big: 1, have: q.w.map((w, k) => k === i ? null : w), tray: [q.w[i], ...any(bads(q, i), 2)], ask: P.dien });
    const xep = (q, extra) => build(q, { key: extra ? 'xepthua' : 'xep', label: 'Xếp câu', big: lv === 1, have: q.w.map(() => null), tray: [...q.w, ...(extra ? [extra] : [])], ask: P.xep, more: extra && P.extra });

    // chữ hoa đầu câu, dấu chấm cuối câu
    const ao = q => () => {
      start(); let worm, C, d, A;
      const paint = pop => {
        worm.innerHTML = ''; worm.append(G.el('div', 'XC-h', head));
        q.w.forEach((w, i) => {
          const e = seg(C[i] ? `<span><b>${cap(w)[0]}</b>${w.slice(1)}</span>` : w, i); if (pop === i) e.classList.add('pop');
          const b = G.el('button', 'XC-d' + (d === i ? ' on' : ''), d === i ? '<i></i>' : ''); b.setAttribute('aria-label', 'Chỗ đặt dấu chấm'); worm.append(e, b);
          A.on(e, () => { C[i] = !C[i]; G.say(w); paint(i); }); A.on(b, () => { d = d === i ? -1 : i; paint(); });
        });
      };
      const n = q.w.length, zero = () => { C = q.w.map(() => false); d = -1; };
      return c.make({
        key: 'ao-' + q.id, label: 'Chữ hoa, dấu chấm: ' + q.say,
        build(h, api) { A = api; zero(); worm = G.el('div', 'XC-worm'); h.append(picOf(q), worm); paint(); },
        ready: () => d >= 0 && C.includes(true), check: () => !C[0] ? { m: 'cap', i: 0 } : C.indexOf(true, 1) > 0 ? { m: 'only', i: C.indexOf(true, 1) } : d !== n - 1 ? { m: 'dot' } : true,
        reset() { zero(); paint(); }, wrong() { zero(); C[1] = true; d = 0; paint(); },
        solve: async fast => { zero(); C[0] = true; paint(0); if (!fast) await c.say(P.cap); d = n - 1; paint(); if (!fast) await c.say(P.dot); },
        ask: () => c.say(P.ao), explain: async r => { const s = [...worm.querySelectorAll('.XC-s')]; if (r.i != null) await c.lit(s[r.i], P[r.m]); if (d !== n - 1) await c.lit(s[n - 1], P.dot); },
        brief: () => c.say([P.cap, P.dot]), after: async () => { whole(worm, q.w); await go(worm, q); },
      });
    };

    // chọn câu đúng với tranh
    const chon = q => () => {
      const op = lv === 1 ? [one(D.filter(z => z.kind !== q.kind && z.kind !== 'va' && z.w[0] !== q.w[0]))] : (() => { const back = D.find(z => z.kind === 'duoi' && q.kind === 'duoi' && z.w[0] === q.w[2] && z.w[2] === q.w[0]), ns = G.shuffle(nears(q)); return [...(back ? [back] : []), ...ns].slice(0, 2); })();
      start(1); if (lv > 1 && op.length < 2) op.push(one(D.filter(z => z.kind !== q.kind && z.kind !== 'va' && !op.includes(z))));
      return c.choice({
        key: 'chon-' + q.id, label: 'Chọn câu đúng với tranh: ' + q.say, scene: picOf(q, 's'), options: [q, ...op].map(z => ({ z, ok: z === q, html: z.say })),
        ask: () => c.say(P.chon), explain: async o => { await c.say([P.chose, o.z.say]); const f = q.w.findIndex((w, i) => w !== o.z.w[i]); await c.say([P.look, ROLE[q.r[f]]]); }, brief: () => c.say(q.say), after: el => c.lit(el, q.say),
      });
    };

    // tranh đổi, đổi đúng một từ trong câu
    const doi = q => () => {
      start(); const to = one(nears(q)), at = diff(q, to)[0], right = to.w[at];
      const other = [...new Set([...G.shuffle(nears(q).flatMap(z => diff(q, z).map(i => z.w[i]))), ...G.shuffle(bads(to, at)), ...G.shuffle(bads(to, 0)), 'sách', 'bóng'])].filter(w => w !== right && !q.w.includes(w)).slice(0, 2);
      let worm, tray, pan, S, T, A, h0;
      const segs = () => [...worm.querySelectorAll('.XC-s')], free = i => { S = [...q.w]; if (i != null) S[i] = null; };
      const paint = pop => { worm.innerHTML = ''; worm.append(G.el('div', 'XC-h', head)); S.forEach((w, i) => { const e = seg(w && (i ? w : cap(w)), i); if (i === pop) e.classList.add('pop'); worm.append(e); if (w) A.on(e, () => { G.say(w); free(S[i] !== q.w[i] ? null : i); paint(); }); }); worm.append(tail('.')); T.forEach(t => t.el.classList.toggle('used', S.includes(t.w))); };
      const put = (w, i) => { if (i == null || i < 0) i = S.indexOf(null); if (i < 0) { G.say(P.first); return; } free(i); S[i] = w; G.say(w); paint(i); };
      return c.make({
        key: `doi-${q.id}-${to.id}`, label: `Đổi một từ: ${q.say} thành ${to.say}`,
        build(h, api) { A = api; h0 = h; S = [...q.w]; pan = picOf(q); worm = G.el('div', 'XC-worm'); tray = G.el('div', 'XC-tray'); T = G.shuffle([right, ...other]).map(w => { const e = G.el('button', 'XC-t', w); tray.append(e); api.drag(e, { targets: segs, can: () => !S.includes(w), drop: t => put(w, t ? segs().indexOf(t) : -1), tap: () => put(w) }); return { w, el: e }; }); tray.style.visibility = 'hidden'; h.append(pan, worm, tray); paint(); },
        ready: () => !S.includes(null) && S.some((w, i) => w !== q.w[i]), check: () => okSeq(to, S) || { s: [...S] }, reset() { free(); paint(); },
        wrong() { free(at); S[at] = other[0]; paint(at); },
        solve: async fast => { free(at); paint(); if (!fast) await c.nap(600); S[at] = right; paint(at); if (!fast) await c.say(right); },
        ask: async again => { if (!again) { await c.say([P.old, q.say]); const n = picOf(to, 'new'); pan.replaceWith(n); pan = n; G.sfx('pop'); tray.style.visibility = ''; } await c.say(P.doi); },
        explain: async r => { const e = segs(), i = r.s.findIndex((w, k) => w !== q.w[k]); await c.lit(e[i], r.s[i]); await c.lit(e[at], ROLE[to.r[at]]); },
        brief: () => c.say(to.say), after: async () => { whole(worm, to.w); tray.innerHTML = ''; await go(worm, to); },
      });
    };

    // tìm từ thừa
    const thua = q => () => {
      start(); const i = 1 + (Math.random() * (q.w.length - 1) | 0), x = one(bads(q, i)), at = i + (Math.random() < .5 && i > 1 ? 0 : 1), ws = [...q.w]; ws.splice(at, 0, x);
      const box = G.el('div', 'Q-stack'), worm = G.el('div', 'XC-worm'); box.append(picOf(q), worm); worm.append(G.el('div', 'XC-h', head));
      const T = ws.map((w, k) => { const e = seg(k ? w : cap(w), k); worm.append(e); return { w, el: e, ok: k === at }; }); worm.append(tail('.'));
      return c.tap({
        key: `thua-${q.id}`, label: `Tìm từ thừa: ${cap(ws.join(' '))}`, scene: box, targets: T, ask: () => c.say(P.thua), reask: P.look,
        explain: async t => { await c.lit(t.el, t.w); await c.say(P.need); }, brief: () => c.say(q.say),
        found: async t => { await c.say(t.w); t.el.classList.add('fly'); G.sfx('whoosh'); await c.nap(600); t.el.remove(); }, after: () => { whole(worm, q.w); return go(worm, q); },
      });
    };

    // câu kể hay câu hỏi
    const hoi = () => {
      start(); const n = one([2, 3]);
      return c.sort({
        key: 'ke-hoi', label: 'Dấu chấm hay dấu chấm hỏi',
        bins: [{ id: 'ke', html: '<span class="XC-end"><i></i></span><span>kể</span>' }, { id: 'hoi', html: '<span class="XC-end">?</span><span>hỏi</span>' }],
        items: [...any(TELL, 5 - n).map(s => ({ s, bin: 'ke' })), ...any(ASKS, n).map(s => ({ s, bin: 'hoi' }))].map(o => ({ ...o, html: `<span>${o.s.slice(0, -1)} <span style="color:#8d80ab">…</span></span>` })),
        ask: () => c.say(P.hoi), show: it => c.say(it.s), explain: (it, b, api) => c.lit(api.el, [it.s, it.bin === 'ke' ? P.ke : P.ask]), brief: it => c.say(it.bin === 'ke' ? P.ke : P.ask),
      });
    };

    rounds.told = 0;
    const kinds = (n, ...ks) => any(ks, n).map(k => one(of(k)));
    if (lv === 1) { const [a, b, d, e, f] = kinds(5, 'doc', 'da', 'be', 'cho', 'an', 'duoi'); return [dien(a, 0), xep(b), chon(d), dien(e, 1 + (Math.random() * 2 | 0)), xep(f)]; }
    if (lv === 2) { const [a, b] = kinds(2, 'choan', 'mu', 'vitri'), [d, e] = kinds(2, 'doc', 'da', 'an', 'cho'), [f, g] = G.shuffle([one(of('be')), one(of('duoi'))]); return [xep(f), ao(d), chon(g), xep(a), ao(e), xep(one(of('va')))]; }
    const [a, b, d, e] = kinds(4, 'mu', 'vitri', 'choan', 'duoi', 'be'), v = one(of('va')), AT = { mu: 3, vitri: 1, choan: 2, duoi: 2, be: 0, va: 0 }, pool = q => one(bads(q, AT[q.kind]));   // từ thừa cùng nhóm với từ ở chỗ này
    return [doi(a), thua(b), hoi, xep(d, pool(d)), doi(e), xep(v, pool(v))];
  }

  G.Q.add({
    id: 'xepcau', fresh: true, area: 'tv', skill: 'tv.xepcau', trains: ['tv.xepcau', 'tv.cau', 'tv.hoa'],
    title: 'Con Sâu Chở Câu', icon: '🐛', who: '🐛',
    story: h => `${h} ơi, mình là sâu. Các từ trên lưng mình rơi hết rồi!`,
    goals: ['Mình giúp sâu ghép từ thành câu nhé.', 'Mình xếp câu, rồi thêm chữ hoa và dấu chấm nhé.', 'Thử thách khó đây! Mình sửa câu cho đúng tranh nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, _t: { picOf: q => q.svg(), D, bads, nears, diff, okSeq },
    lines: () => [...Object.values(P), ...Object.values(ROLE), ...WORDS, 'sách', 'bóng', ...D.flatMap(q => q.ans.map(a => cap(a.join(' ')) + '.')), ...ASKS, ...TELL],
  });
})();

