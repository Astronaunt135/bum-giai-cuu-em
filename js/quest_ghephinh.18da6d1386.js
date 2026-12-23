// ===== Nhiệm vụ "Thợ Ghép Hình" (ghephinh) — kéo, xoay mảnh cho khít bóng hình; mảnh thừa, ít mảnh nhất; khối lăn, khối xếp chồng =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['toan.ghephinh'] = 'Ghép, tách hình; khối lăn, khối xếp';

  // ---- mảnh ghép, đơn vị là một ô. Mỗi lần xoay quay thêm một phần tư vòng theo chiều kim đồng hồ ----
  // tam: tam giác vuông nửa ô vuông; can: tam giác cân rộng hai ô (bằng hai tam); nua: nửa tròn rộng hai ô
  const SZ = { vuong: [1, 1], nhat: [2, 1], tron: [1, 1], tam: [1, 1], can: [2, 1], nua: [2, 1] }, SYM = { vuong: 1, tron: 1, nhat: 2, tam: 4, can: 4, nua: 4 };
  const COL = { vuong: '#6ec6ff', nhat: '#8fdc7a', tron: '#ffd23f', tam: '#ff9a5c', can: '#ff7a8a', nua: '#c7a5ff' };
  const arc = (cx, cy, r, a, b) => Array.from({ length: 33 }, (_, i) => { const t = a + (b - a) * i / 32; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
  const RAW = { vuong: [[0, 0], [1, 0], [1, 1], [0, 1]], nhat: [[0, 0], [2, 0], [2, 1], [0, 1]], tam: [[0, 0], [1, 1], [0, 1]], can: [[1, 0], [2, 1], [0, 1]], tron: arc(.5, .5, .5, 0, 2 * Math.PI), nua: arc(1, 1, 1, Math.PI, 2 * Math.PI) };
  const dim = (k, r) => r % 2 ? [SZ[k][1], SZ[k][0]] : SZ[k];
  const pts = (k, r) => { let p = RAW[k], h = SZ[k][1], w = SZ[k][0]; for (let i = 0; i < r % 4; i++) { p = p.map(([x, y]) => [h - y, x]); [w, h] = [h, w]; } return p; };
  const dOf = (s, u = 1) => 'M' + pts(s.k, s.r).map(([x, y]) => `${((x + s.x) * u).toFixed(2)} ${((y + s.y) * u).toFixed(2)}`).join('L') + 'Z';
  const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
  const covers = (s, x, y) => inside(pts(s.k, s.r), x - s.x, y - s.y);
  const sl = t => t.trim().split(/\s*;\s*/).map(a => { const [k, x, y, r] = a.split(/\s+/); return { k, x: +x, y: +y, r: +r || 0 }; });
  const box = L => { const x = Math.max(...L.map(s => s.x + dim(s.k, s.r)[0])), y = Math.max(...L.map(s => s.y + dim(s.k, s.r)[1])); return [x, y]; };
  // bóng hình: tô viền cùng màu để không thấy khe giữa các mảnh; line = vẽ thêm đường chia
  const shade = (L, u, line, col = '#6d6690') => `<g fill="${col}" stroke="${col}" stroke-width="2">${L.map(s => `<path d="${dOf(s, u)}"/>`).join('')}</g>${line ? `<g fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 8">${L.map(s => `<path d="${dOf(s, u)}"/>`).join('')}</g>` : ''}`;
  const art = (L, px, body) => { const [w, h] = box(L); return `<svg viewBox="-3 -3 ${w * 100 + 6} ${h * 100 + 6}" style="width:${w * px}px;height:${h * px}px;overflow:visible;display:block">${body(100)}</svg>`; };

  const PICS = {
    nha: { t: 'ngôi nhà', L: sl('can 1 0;nhat 1 1;vuong 1 2;vuong 2 2;tron 4 0') },
    thuyen: { t: 'chiếc thuyền', L: sl('tam 0 3 2;nhat 1 3;tam 3 3 1;can 2 1 1;tron 4 0') },
    ca: { t: 'con cá', L: sl('nua 1 1 0;nua 1 2 2;can 3 1 3;tron 0 0') },
    tenlua: { t: 'tên lửa', L: sl('can 1.5 0;nhat 1.5 1 1;nhat 2.5 1 1;tam .5 2 3;tam 3.5 2 0;tron 2 3') },
    cay: { t: 'cây thông', L: sl('can 1.5 0;can 1.5 1;vuong 2 2;nhat 1.5 3') },
    xe: { t: 'xe tải', L: sl('nhat .5 1;nhat .5 2;vuong 2.5 2;tam 2.5 1 0;tron .5 3;tron 2.5 3') },
  };
  const JOIN = { vuong: { t: 'hình vuông', L: sl('tam 1 .5 0;tam 1 .5 2') }, can: { t: 'tam giác lớn', L: sl('tam .5 .5 3;tam 1.5 .5 0') }, nhat: { t: 'hình chữ nhật', L: sl('vuong .5 .5;tam 1.5 .5 0;tam 1.5 .5 2') } };
  // chọn hai mảnh: bóng cần ghép, cặp đúng (đủ diện tích), hai cặp sai
  const PAIR = {
    vuong: [sl('tam 0 0;tam 0 0 2'), ['tam tam', 'nua nua', 'nua tam']], tron: [sl('nua 0 0;nua 0 1 2'), ['nua nua', 'can can', 'vuong nua']],
    nhat: [sl('vuong 0 0;vuong 1 0'), ['vuong vuong', 'nua nua', 'vuong tam']], tam: [sl('tam 0 0 3;tam 1 0'), ['tam tam', 'vuong tam', 'nua tam']],
    nha: [sl('can 0 0;nhat 0 1'), ['can nhat', 'nua nhat', 'can vuong']], kem: [sl('nua 0 0;can 0 1 2'), ['nua can', 'nua nhat', 'nua nua']],
  };
  const PT = { vuong: 'hình vuông', tron: 'hình tròn', nhat: 'chữ nhật', tam: 'tam giác lớn', nha: 'ngôi nhà', kem: 'cây kem' };
  const EXTRA = [['tam giác lớn', sl('tam .5 0;vuong .5 1;tam 1.5 1'), 'nhat'], ['chữ nhật dài', sl('vuong 0 .5;tam 1 .5;tam 1 .5 2;vuong 2 .5'), 'nua'], ['hình nghiêng', sl('tam 0 .5 3;vuong 1 .5;tam 2 .5 1'), 'nua'], ['ngôi nhà', sl('can .5 0;vuong .5 1;vuong 1.5 1'), 'nua']];
  // ít mảnh nhất: lời giải ngắn, lời giải dài (khít nhưng nhiều mảnh), các mảnh thêm trong khay
  const FEW = [['hình vuông lớn', sl('nhat .5 0;nhat .5 1'), sl('nhat .5 0;vuong .5 1;vuong 1.5 1'), 'vuong vuong tam tam'], ['ngôi nhà', sl('can .5 0;nhat .5 1'), sl('can .5 0;vuong .5 1;vuong 1.5 1'), 'vuong vuong tam tam'], ['hình thang', sl('tam 0 .5 3;nhat 1 .5'), sl('tam 0 .5 3;vuong 1 .5;vuong 2 .5'), 'vuong vuong']];
  const MANY = [['hình thang', sl('tam 0 0 3;tam 1 0 0;tam 1 0 2')], ['chữ nhật', sl('tam 0 0;tam 0 0 2;tam 1 0;tam 1 0 2')], ['tam giác to', sl('tam 0 0;tam 0 1;tam 0 1 2;tam 1 1')], ['chữ nhật vát góc', sl('tam 0 0;tam 0 0 2;tam 1 0;tam 1 0 2;tam 2 0')], ['ngôi nhà', sl('tam 0 0 3;tam 1 0;tam 0 1;tam 0 1 2;tam 1 1;tam 1 1 2')]];

  // ---- khối ----
  const cube = (c, x = '') => `<path d="M8 32L30 10H92L70 32Z" fill="${c}" ${S}/><path d="M8 32L30 10H92L70 32Z" fill="#fff" opacity=".45"/><path d="M70 32L92 10V72L70 94Z" fill="${c}" ${S}/><path d="M70 32L92 10V72L70 94Z" fill="${K}" opacity=".22"/><rect x="8" y="32" width="62" height="62" fill="${c}" ${S}/>${x}`;
  const SO = {
    cau: (c = '#ff9a3d') => `<g class="GP-r"><circle cx="50" cy="50" r="44" fill="${c}" ${S}/><path d="M6 50H94M50 6V94M19 19Q48 50 19 81M81 19Q52 50 81 81" fill="none" stroke="${K}" stroke-width="3"/></g>`,
    lap: (c = '#6ec6ff') => cube(c),
    hop: (c = '#c7a5ff') => `<path d="M4 56L22 38H98L80 56Z" fill="${c}" ${S}/><path d="M4 56L22 38H98L80 56Z" fill="#fff" opacity=".45"/><path d="M80 56L98 38V76L80 94Z" fill="${c}" ${S}/><rect x="4" y="56" width="76" height="38" fill="${c}" ${S}/>`,
    tru: (c = '#8fdc7a') => `<path d="M16 18V84A34 11 0 0 0 84 84V18Z" fill="${c}" ${S}/><ellipse cx="50" cy="18" rx="34" ry="11" fill="#e9fbe2" ${S}/>`,
    nam: (c = '#8fdc7a') => `<path d="M14 36L46 8A28 28 0 0 1 90 48L60 84Z" fill="${c}" ${S}/><g class="GP-r"><circle cx="38" cy="62" r="32" fill="#e9fbe2" ${S}/><path d="M38 34V62L56 74" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`,
    non: (c = '#ffd23f') => `<path d="M50 6L88 82A38 12 0 0 1 12 82Z" fill="${c}" ${S}/>`,
  };
  const FACT = { cau: 'Khối cầu tròn đều nên lăn được.', lap: 'Khối lập phương có mặt phẳng nên đứng yên.', hop: 'Khối hộp có mặt phẳng nên đứng yên.', nam: 'Khối trụ nằm thì lăn được.' };
  const PILE = { cau: 'Khối cầu không có mặt phẳng nên rơi xuống.', non: 'Đầu khối nón nhọn nên khối trên bị rơi.', lap: 'Khối lập phương có mặt phẳng nên xếp được.', hop: 'Khối hộp có mặt phẳng nên xếp được.', tru: 'Khối trụ đứng có mặt phẳng nên xếp được.' };
  const CAN = { lan: 'Khối cầu chỉ lăn, không xếp chồng được.', xep: 'Khối này xếp chồng được, không lăn được.', hai: 'Khối trụ nằm thì lăn, đứng thì xếp được.' };

  const P = {
    j1: 'Con kéo các mảnh cho kín bóng hình.', j2: 'Con kéo mảnh vào, chạm để xoay nhé.', ho: 'Chỗ này còn hở. Con tìm mảnh vừa chỗ đó nhé.', ra: 'Mảnh này thò ra ngoài bóng rồi.', de: 'Hai mảnh đang đè lên nhau.', turn: 'Con chạm vào mảnh để xoay nó nhé.', fit: 'Các mảnh khít nhau, không hở, không đè.',
    pair: 'Hai mảnh nào ghép kín bóng này?', pairW: 'Hai mảnh này ghép lại không vừa bóng.', pairS: 'Con nhìn đường chia trên bóng nhé.', pairY: 'Đúng rồi, hai mảnh này vừa khít!',
    ext: 'Có một mảnh thừa. Con ghép kín bóng nhé.', extY: 'Mảnh còn lại là mảnh thừa.', few: 'Con ghép kín bóng bằng ít mảnh nhất nhé.', fewW: 'Khít rồi, nhưng con dùng nhiều mảnh quá.', fewT: 'Mảnh to thì cần ít mảnh hơn.', fewY: 'Con biết vì mảnh to thay được hai mảnh nhỏ.',
    many: 'Cần mấy tam giác nhỏ để kín hình này?', cut: 'Một hình vuông bằng hai tam giác nhỏ.', see: 'Con nhìn đường chia rồi đếm nhé.',
    roll: 'Khối nào lăn được xuống dốc?', pile: 'Khối nào xếp chồng lên nhau được?', try: 'Mình thả thử nhé.', sort: 'Thả lên dốc thì khối này lăn hay đứng yên?', sort3: 'Khối này lăn được, xếp được, hay cả hai?',
    end: 'Con là thợ ghép hình siêu khéo!',
  };
  const madeL = t => `Con ghép được ${t} rồi!`, triL = n => `Hình này cần ${N[n]} tam giác nhỏ.`;

  const CSS = `
.q_ghephinh3 .GP-w{display:flex;gap:18px;align-items:center;margin-right:50px}
.GP-b{position:relative;background:#fffaf0;border:6px solid ${K};border-radius:26px;box-sizing:content-box}
.GP-b>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.GP-t{display:grid;grid-template-columns:124px 124px;grid-auto-rows:102px;background:#d9a36c;border:6px solid ${K};border-radius:26px;padding:6px;min-height:204px;box-sizing:content-box}
.GP-t>div{display:flex;align-items:center;justify-content:center}
.GP-p{width:120px;height:98px;display:flex;align-items:center;justify-content:center;position:relative;z-index:3;cursor:grab;touch-action:none}
.GP-p svg{display:block;overflow:visible;pointer-events:none;flex:none}
.GP-b>.GP-p{position:absolute;pointer-events:none;z-index:2}.GP-b>.GP-p path{pointer-events:auto}.GP-b>.GP-p svg{pointer-events:none}
.q_ghephinh3 .GP-p.Q-lit{background:none!important;transform:none;filter:drop-shadow(0 0 10px #ff2d62) drop-shadow(0 0 5px #ff2d62);z-index:6}
.GP-p.spin svg{animation:GP-s .28s}@keyframes GP-s{from{transform:rotate(-90deg)}}
.GP-p.snap svg{animation:GP-n .3s}@keyframes GP-n{50%{transform:scale(1.08)}}
.GP-h{position:absolute;width:64px;height:64px;margin:-32px;border:7px solid #ff2d62;border-radius:50%;z-index:9;animation:GP-n .5s infinite}
.GP-done{animation:GP-j .7s 2}@keyframes GP-j{40%{transform:translateY(-16px) rotate(-2deg)}}
.q_ghephinh3 .K3-card.GP-c{width:232px;min-width:0;height:200px;padding:0}.GP-two{display:flex;gap:14px;align-items:center;justify-content:center}
.GP-d{position:relative;width:560px;height:236px;margin-right:50px}.GP-d>svg{position:absolute;inset:0;width:100%;height:100%}
.GP-d.big{height:300px}.GP-o{position:absolute;width:92px;height:92px;left:0;top:0}.GP-o svg{width:100%;height:100%;overflow:visible}.GP-r{transform-box:fill-box;transform-origin:center}
.GP-tri{display:flex;gap:46px;align-items:center;padding:26px 40px;margin-right:50px}.GP-tri .f path{opacity:0;transition:opacity .25s}.GP-tri .f path.on{opacity:1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe6e0"/><g opacity=".45" fill="#8fcfc6"><path d="M60 330L150 180L240 330Z"/><circle cx="1180" cy="420" r="56"/><rect x="40" y="410" width="90" height="90" transform="rotate(14 85 455)"/><path d="M1120 610A60 60 0 0 1 1240 610Z"/></g><path d="M0 690H1280V800H0Z" fill="#c98d58"/><path d="M0 690H1280M0 744H1280" stroke="${K}" stroke-opacity=".5" stroke-width="4"/></svg>`;

  function rounds(c, lv) {
    // bàn ghép: L = lời giải; o: { key, label, t, spin, line, extra, alt, few, u, W, H, ask, done }
    const table = (L, o) => () => {
      const { u, W, H } = o; let bd, tray, ps, over; const pieces = [...L.map(s => s.k), ...(o.extra || [])];
      const on = () => ps.filter(p => p._s), draw = p => {
        const k = p._k, r = p._r, [w, h] = dim(k, r), s = p._s, z = s ? u : 48;   // khay vẽ mọi mảnh cùng tỉ lệ, để thấy chữ nhật to bằng hai hình vuông
        p.innerHTML = `<svg width="${w * z}" height="${h * z}" viewBox="0 0 ${w * 100} ${h * 100}"><path d="${dOf({ k, r, x: 0, y: 0 }, 100)}" fill="${COL[k]}" stroke="${K}" stroke-width="${360 / z}" stroke-linejoin="round"/></svg>`;
        p.style.cssText = s ? `left:${s.x * u}px;top:${s.y * u}px;width:${w * u}px;height:${h * u}px;touch-action:none` : 'touch-action:none';
      };
      const home = p => { p._s = null; p._h.appendChild(p); draw(p); };
      const put = (p, s) => { p._r = s.r; p._s = { k: p._k, r: s.r, x: s.x, y: s.y }; bd.appendChild(p); draw(p); c.retrigger(p, 'snap'); };
      const mid = s => { const [w, h] = dim(s.k, s.r); return [s.x + w / 2, s.y + h / 2]; };
      // hút: trước hết vào chỗ cùng dạng còn trống ở gần, không thì vào lưới nửa ô
      const snap = (p, cx, cy) => {
        const near = s => { const [a, b] = mid(s); return Math.hypot(a - cx, b - cy); }, same = (a, b) => { const x = mid(a), y = mid(b); return a.k === b.k && Math.hypot(x[0] - y[0], x[1] - y[1]) < .1; };
        const free = [...L, ...(o.alt || [])].filter(s => s.k === p._k && on().filter(q => q !== p && same(q._s, s)).length < L.filter(t => same(t, s)).length + (L.some(t => same(t, s)) ? 0 : 1)).sort((a, b) => near(a) - near(b));
        const [w, h] = dim(p._k, p._r), fit = free.find(s => s.r % SYM[s.k] === p._r % SYM[s.k] && near(s) < .75), hit = fit || free.find(s => near(s) < .5);
        let x = cx - w / 2, y = cy - h / 2; if (hit) { const [a, b] = mid(hit); x = a - w / 2; y = b - h / 2; } else { x = Math.max(0, Math.min(W - w, Math.round(x * 2) / 2)); y = Math.max(0, Math.min(H - h, Math.round(y * 2) / 2)); }
        put(p, { r: p._r, x, y });
      };
      const check = () => {
        let hole = null, bad = null, dup = null; const A = on();
        for (let y = .07; y < H; y += .1) for (let x = .05; x < W; x += .1) { const T = L.some(s => covers(s, x, y)), C = A.filter(p => covers(p._s, x, y)); if (!T && C.length) bad = bad || C[0]; if (C.length > 1) dup = dup || C; if (T && !C.length) (hole = hole || []).push([x, y]); }
        return bad ? { e: 'ra', el: [bad] } : dup ? { e: 'de', el: dup } : hole ? { e: 'ho', at: hole[hole.length >> 1] } : o.few && A.length > L.length ? { e: 'fewW', el: A } : true;
      };
      const reset = () => { if (over) over.remove(); over = null; ps.forEach(p => { p._r = p._r0; home(p); }); };
      const fill = async (S, fast) => { reset(); for (const s of S) { put(ps.find(p => !p._s && p._k === s.k), s); if (!fast) { G.sfx('pop'); await c.nap(480); } } };
      const tell = async r => {
        if (r.at) { over = G.el('div', 'GP-h'); over.style.left = r.at[0] * u + 'px'; over.style.top = r.at[1] * u + 'px'; bd.appendChild(over); await c.say(P.ho); over.remove(); over = null; } else await c.lit(r.el, P[r.e]);
      };
      return c.make({
        key: o.key, label: o.label,
        build(host, api) {
          const w = G.el('div', 'GP-w'); bd = G.el('div', 'GP-b', `<svg viewBox="0 0 ${W * u} ${H * u}">${shade(L, u, o.line)}</svg>`); bd.style.width = W * u + 'px'; bd.style.height = H * u + 'px'; tray = G.el('div', 'GP-t'); w.append(bd, tray); host.append(w);
          let li = 0; const spec = pieces.map((k, i) => ({ k, r: i < L.length ? L[i].r : 0 }));
          ps = G.shuffle(spec).map(({ k, r }) => {
            const p = G.el('div', 'GP-p'), cell = G.el('div'); tray.append(cell); p._h = cell; p._k = k; p._r0 = p._r = o.spin && SYM[k] > 1 ? (r + 1 + (li++ % (SYM[k] - 1 || 1))) % 4 : r;
            let q = null; p.addEventListener('pointerup', () => { q = p.getBoundingClientRect(); });   // ghi chỗ thả trước khi khung trả mảnh về
            api.drag(p, {
              targets: () => [], drop() { const b = bd.getBoundingClientRect(), z = b.width / (W * u + 12), x = ((q.left + q.right) / 2 - b.left) / z - 6, y = ((q.top + q.bottom) / 2 - b.top) / z - 6; if (x < -40 || y < -40 || x > W * u + 40 || y > H * u + 40) home(p); else snap(p, x / u, y / u); },
              tap: () => { if (!o.spin || SYM[p._k] < 2) return; const m = p._s && mid(p._s); p._r = (p._r + 1) % 4; if (m) snap(p, ...m); else draw(p); c.retrigger(p, 'spin'); },
            });
            home(p); return p;
          });
        },
        ready: () => on().length > 0, check, reset, wrong: () => { fill(o.alt || L.slice(0, -1), true); }, solve: fast => fill(L, fast),
        ask: () => c.say(o.ask), explain: async r => { await tell(r); await c.say(r.e === 'fewW' ? P.fewT : o.spin ? P.turn : P.fit); }, brief: tell,
        after: async () => { bd.classList.add('GP-done'); if (o.after) await o.after(ps.filter(p => !p._s)); else await c.say(madeL(o.t)); },
      });
    };
    const picQ = (id, spin) => table(PICS[id].L, { key: `tranh-${id}${spin ? '-xoay' : ''}`, label: `Ghép ${PICS[id].t}`, t: PICS[id].t, spin, line: !spin, u: 88, W: 5, H: 4, ask: spin ? P.j2 : P.j1 });
    const joinQ = (id, spin) => table(JOIN[id].L, { key: `ghep-${id}${spin ? '-xoay' : ''}`, label: `Ghép mảnh nhỏ thành ${JOIN[id].t}`, t: JOIN[id].t, spin, u: 140, W: 3, H: 2, line: !spin, ask: spin ? P.j2 : P.j1, after: () => c.say([madeL(JOIN[id].t), ...(id === 'vuong' ? [P.cut] : [P.fit])]) });
    const extQ = ([t, L, x]) => table(L, { key: 'thua-' + EXTRA.findIndex(e => e[0] === t), label: `Ghép ${t}, tìm mảnh thừa`, spin: true, u: 140, W: 3, H: 2, extra: [x], ask: P.ext, after: async r => { if (r.length) await c.lit(r, P.extY); } });
    const fewQ = ([t, L, alt, x]) => table(L, { key: 'itmanh-' + FEW.findIndex(e => e[0] === t), label: `Ghép ${t} bằng ít mảnh nhất`, spin: true, u: 140, W: 3, H: 2, extra: x.split(' '), alt, few: true, ask: P.few, after: () => c.say(P.fewY) });

    const pairQ = id => () => {
      const [L, O] = PAIR[id], [, h] = box(L), px = h > 1 ? 130 : 170, sc = G.el('div', 'K3-panel', art(L, px, u => shade(L, u))); sc.style.marginRight = '50px';
      const pc = (k, i, r = 0) => art([{ k, r, x: 0, y: 0 }], 50, u => `<path d="${dOf({ k, r, x: 0, y: 0 }, u)}" fill="${['#ffb04d', '#6ec6ff'][i]}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
      const show = async colored => { sc.innerHTML = art(L, px, u => colored ? L.map((s, i) => `<path d="${dOf(s, u)}" fill="${['#ffb04d', '#6ec6ff'][i]}" ${S}/>`).join('') : shade(L, u, true)); };
      return c.choice({
        key: 'cap-' + id, label: `Hai mảnh nào ghép thành ${PT[id]}`, scene: sc, options: O.map((o, i) => ({ ok: !i, cls: 'GP-c', html: `<div class="GP-two">${o.split(' ').map((k, j) => pc(k, j)).join('')}</div>` })),
        ask: () => c.say(P.pair), explain: async (o, el) => { await c.lit(el, P.pairW); show(); await c.say(P.pairS); }, brief: () => c.say(P.pairS), after: async () => { show(true); G.sfx('pop'); await c.say(P.pairY); },
      });
    };
    const manyQ = i => () => {
      const [t, L] = MANY[i], n = L.length, px = 150, sc = G.el('div', 'K3-panel GP-tri', `<div class="big">${art(L, px, u => shade(L, u) + '<g class="ln"></g><g class="f">' + L.map((s, j) => `<path d="${dOf(s, u)}" fill="${['#ff9a5c', '#ffd23f'][j % 2]}" ${S}/>`).join('') + '</g>')}</div>${art([{ k: 'tam', x: 0, y: 0, r: 0 }], px, u => `<path d="${dOf({ k: 'tam', x: 0, y: 0, r: 0 }, u)}" fill="#ff9a5c" ${S}/>`)}`);
      const lines = () => { sc.querySelector('.ln').innerHTML = shade(L, 100, true); }, full = async () => { for (const p of sc.querySelectorAll('.f path')) { p.classList.add('on'); G.sfx('pop'); await c.nap(380); } };
      return c.choice({
        key: 'may-' + i, label: `${t} cần mấy tam giác nhỏ`, scene: sc, options: [n, n - 1, n + 1].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say(P.many), explain: async () => { await c.say(P.cut); lines(); await c.say(P.see); }, brief: () => c.say(triL(n)), after: async () => { await full(); await c.say(triL(n)); },
      });
    };

    // ---- dốc và chồng khối ----
    const ramp = big => {
      const d = G.el('div', 'GP-d' + (big ? ' big' : ''), `<svg viewBox="0 0 560 ${big ? 300 : 236}"><path d="M20 ${big ? 120 : 96}L400 ${big ? 270 : 226}H550V${big ? 292 : 234}H20Z" fill="#e0ad72" ${S}/></svg>`); d._y = big ? [120, 270] : [96, 226];
      // lăn thì xuống tận chân dốc và quay; không lăn thì nghiêng theo dốc, đứng yên
      d.drop = async (html, rolls) => {
        d.querySelectorAll('.GP-o').forEach(e => e.remove()); const [a, b] = d._y, ang = Math.atan2(b - a, 380), D = ang * 180 / Math.PI, R = 44, x0 = 90, y0 = a + (x0 - 20) * (b - a) / 380, cx = x0 + Math.sin(ang) * R - 46, cy = y0 - Math.cos(ang) * R - 46;
        const o = G.el('div', 'GP-o', pic(html).replace('K3-p', 'GP-x')); o.style.transform = `translate(${cx}px,${cy}px) rotate(${rolls ? 0 : D}deg)`; d.append(o); G.sfx('pop'); await c.nap(250);
        if (rolls) {
          const at = [[0, cx, cy], [.7, 400 - 46, b - 90], [1, 490, b - 90]], g = o.querySelector('.GP-r'); if (g) g.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(560deg)' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' });
          o.animate(at.map(([f, x, y]) => ({ offset: f, transform: `translate(${x}px,${y}px)` })), { duration: 1300, easing: 'ease-in', fill: 'forwards' }); await c.nap(1350);
        } else { o.animate([0, 5, -5, 3, 0].map(z => ({ transform: `translate(${cx}px,${cy}px) rotate(${D + z}deg)` })), { duration: 500 }); await c.nap(650); }
      };
      return d;
    };
    const rollQ = () => {
      const d = ramp(true), ok = one(['cau', 'nam']);
      return c.choice({
        key: 'lan-' + ok, label: ok === 'cau' ? 'Khối cầu lăn được' : 'Khối trụ nằm lăn được', scene: d, options: [ok, 'lap', 'hop'].map(k => ({ k, ok: k === ok, cls: 'pic', html: card(SO[k]()) })),
        ask: () => c.say(P.roll), explain: async o => { await c.say(P.try); await d.drop(SO[o.k](), false); await c.say(FACT[o.k]); }, brief: () => c.say(FACT[ok]), after: async () => { await d.drop(SO[ok](), true); await c.say(FACT[ok]); },
      });
    };
    const pileQ = () => {
      const ok = one(['lap', 'hop', 'tru']), d = G.el('div', 'GP-d big', `<svg viewBox="0 0 560 300"><path d="M60 270H500V292H60Z" fill="#e0ad72" ${S}/></svg>`);
      const drop = async (k, stay) => {
        d.querySelectorAll('.GP-o').forEach(e => e.remove()); const mk = (y, c0) => { const o = G.el('div', 'GP-o', pic(SO[k](c0)).replace('K3-p', 'GP-x')); o.style.transform = `translate(234px,${y}px)`; d.append(o); return o; };
        const h = { lap: 58, hop: 36, tru: 66, cau: 84, non: 78 }[k], lo = mk(180), up = mk(180 - h, '#ffb0c4'); lo.style.zIndex = 1; up.style.zIndex = 2; G.sfx('pop');
        up.animate([{ transform: 'translate(234px,-20px)' }, { transform: `translate(234px,${180 - h}px)` }], { duration: 450, easing: 'ease-in' }); await c.nap(550);
        if (!stay) { up.animate([{ transform: `translate(234px,${180 - h}px)` }, { transform: 'translate(320px,130px) rotate(60deg)', offset: .5 }, { transform: 'translate(380px,180px) rotate(110deg)' }], { duration: 800, easing: 'ease-in', fill: 'forwards' }); await c.nap(850); }
      };
      return c.choice({
        key: 'xep-' + ok, label: 'Khối nào xếp chồng được: ' + { lap: 'lập phương', hop: 'khối hộp', tru: 'khối trụ' }[ok], scene: d, options: [ok, 'cau', 'non'].map(k => ({ k, ok: k === ok, cls: 'pic', html: card(SO[k]()) })),
        ask: () => c.say(P.pile), explain: async o => { await c.say(P.try); await drop(o.k, false); await c.say(PILE[o.k]); }, brief: () => c.say(PILE[ok]), after: async () => { await drop(ok, true); await c.say(PILE[ok]); },
      });
    };
    const ICON = { lan: `<path d="M4 50L96 88V96H4Z" fill="#e0ad72" ${S}/><g transform="translate(34 14) scale(.5)">${SO.cau()}</g>`, yen: `<path d="M4 50L96 88V96H4Z" fill="#e0ad72" ${S}/><g transform="translate(26 14) rotate(22 25 45) scale(.48)">${SO.lap()}</g>`, xep: `<g transform="translate(24 44) scale(.54)">${SO.lap()}</g><g transform="translate(24 8) scale(.54)">${SO.lap('#ffb0c4')}</g>` };
    const both = `<g transform="translate(-2 20) scale(.52)">${SO.cau()}</g><g transform="translate(54 20) scale(.5)">${ICON.xep}</g>`;
    const sortQ = () => {
      const d = ramp(), rolls = k => k === 'cau' || k === 'nam', KS = [['cau', '#ff9a3d'], ['nam', '#8fdc7a'], ['lap', '#6ec6ff'], ['hop', '#c7a5ff'], one([['cau', '#ff8fc0'], ['lap', '#ffd23f']])];
      return c.sort({
        key: 'lan-dung', label: 'Khối lăn, khối đứng yên', scene: d, bins: [{ id: 'lan', html: card(ICON.lan, 'Lăn') }, { id: 'yen', html: card(ICON.yen, 'Đứng yên') }], items: KS.map(([k, col]) => ({ k, col, bin: rolls(k) ? 'lan' : 'yen', html: card(SO[k](col)) })),
        ask: () => c.say(P.sort), explain: async it => { await c.say(P.try); await d.drop(SO[it.k](it.col), rolls(it.k)); await c.say(FACT[it.k]); }, brief: it => c.say(FACT[it.k]), placed: it => d.drop(SO[it.k](it.col), rolls(it.k)),
      });
    };
    const sort3 = () => {
      const T = { cau: 'lan', lap: 'xep', hop: 'xep', tru: 'hai', nam: 'hai' }, KS = [['cau'], [one(['lap', 'hop'])], ['tru'], ['nam', '#ffb0c4']];
      return c.sort({
        key: 'lan-xep', label: 'Khối chỉ lăn, chỉ xếp, hay cả hai', bins: [{ id: 'lan', html: card(ICON.lan, 'Chỉ lăn') }, { id: 'xep', html: card(ICON.xep, 'Chỉ xếp') }, { id: 'hai', html: card(both, 'Cả hai') }], items: KS.map(([k, col]) => ({ k, bin: T[k], html: card(SO[k](col)) })),
        ask: () => c.say(P.sort3), explain: async (it, b, api) => c.lit(api.el, CAN[it.bin]), brief: it => c.say(CAN[it.bin]), after: () => c.say(CAN.hai),
      });
    };

    if (lv === 1) { const [a, b] = some(['nha', 'thuyen', 'ca', 'cay'], 2); return [picQ(a), rollQ, joinQ('vuong'), pileQ, picQ(b)]; }
    if (lv === 2) { const [a, b] = some(['tenlua', 'ca', 'xe', 'thuyen'], 2), [p, q] = some(Object.keys(PAIR), 2); return [joinQ(one(['vuong', 'can', 'nhat']), true), pairQ(p), picQ(a, true), sortQ, pairQ(q), picQ(b, true)]; }
    const e = one(EXTRA), [f, g] = some(FEW, 2), [m, n] = some([0, 1, 2, 3, 4], 2);
    return [manyQ(m), extQ(e), fewQ(f), sort3, manyQ(n), fewQ(g)];
  }

  G.Q.add({
    id: 'ghephinh', fresh: true, area: 'toan', skill: 'toan.ghephinh', trains: ['toan.hinh'],
    title: 'Thợ Ghép Hình', icon: '🧩', who: '👷',
    story: h => `${h} ơi, tranh bị rơi vỡ thành nhiều mảnh rồi!`,
    goals: ['Mình ghép các mảnh lại thành tranh nhé.', 'Mình xoay từng mảnh cho thật khít nhé.', 'Thử thách khó đây! Mình tìm cách ghép ít mảnh nhất nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([P, FACT, PILE, CAN].flatMap(Object.values).concat([...Object.values(PICS), ...Object.values(JOIN)].map(p => madeL(p.t)), MANY.map(m => triL(m[1].length))))],
  });
})();


// ===== Nhiệm vụ "Hộp Bí Mật Năm Giác Quan" (giacquan) — cơ thể, năm giác quan, vật liệu, an toàn, nam châm, đẩy kéo =====
(function () {
  const { card, pic, EN } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n);

  // ---- đồ vật: n tên, d lời tả, h cứng(1) mềm(0), r nhám(1) trơn(0) ----
  const O = {
    da: { n: 'Hòn đá', d: 'Hòn đá cứng và sờ thấy nhám.', h: 1, r: 1, a: `<path d="M10 78l9-36 25-22 30 9 17 30-5 21z" fill="#a19bab" ${S}/><path d="M34 46l9 8M59 38l7 12M28 66h8M55 66l8-4M73 66h5M46 32h5" stroke="#6d6877" stroke-width="5" stroke-linecap="round"/>` },
    goi: { n: 'Cái gối', d: 'Cái gối mềm và có màu xanh.', h: 0, a: `<path d="M12 28q38 9 76 0 9 22 0 46-38 9-76 0-9-24 0-46z" fill="#a9c8ff" ${S}/><path d="M28 42q9 6 7 15M72 42q-9 6-7 15" stroke="#6f94dd" stroke-width="4" fill="none"/>` },
    gau: { n: 'Gấu bông', d: 'Gấu bông mềm và có màu nâu.', h: 0, a: `<g fill="#b9804e" ${S}><circle cx="28" cy="20" r="11"/><circle cx="72" cy="20" r="11"/><ellipse cx="50" cy="74" rx="26" ry="22"/><circle cx="20" cy="66" r="11"/><circle cx="80" cy="66" r="11"/><circle cx="50" cy="35" r="27"/></g><ellipse cx="50" cy="43" rx="13" ry="10" fill="#f3d6b0"/><ellipse cx="50" cy="76" rx="14" ry="13" fill="#f3d6b0"/><circle cx="40" cy="30" r="4" fill="${K}"/><circle cx="60" cy="30" r="4" fill="${K}"/><ellipse cx="50" cy="39" rx="5" ry="3.5" fill="${K}"/><path d="M44 46q6 5 12 0" fill="none" stroke="${K}" stroke-width="3"/>` },
    bot: { n: 'Miếng bọt biển', d: 'Miếng bọt biển mềm, bóp vào là lõm.', h: 0, a: `<rect x="8" y="26" width="84" height="50" rx="13" fill="#ffd94a" ${S}/><g fill="#dca41e"><circle cx="26" cy="42" r="6"/><circle cx="48" cy="38" r="4"/><circle cx="70" cy="44" r="7"/><circle cx="38" cy="60" r="7"/><circle cx="60" cy="62" r="4"/><circle cx="80" cy="62" r="4"/><circle cx="20" cy="62" r="4"/></g>` },
    go: { n: 'Khúc gỗ', d: 'Khúc gỗ cứng, vỏ nâu và nhám.', h: 1, r: 1, a: `<path d="M24 30h58a15 22 0 0 1 0 44H24z" fill="#a06a3f" ${S}/><ellipse cx="24" cy="52" rx="16" ry="22" fill="#e6bd8a" ${S}/><ellipse cx="24" cy="52" rx="8" ry="11" fill="none" stroke="#a9764a" stroke-width="3"/><path d="M50 40h16M54 53h28M48 64h18M74 42h8" stroke="#6b4426" stroke-width="5" stroke-linecap="round"/>` },
    thia: { n: 'Cái thìa', d: 'Cái thìa cứng, trơn và sáng bóng.', h: 1, r: 0, a: `<g transform="rotate(38 50 50)"><path d="M46 44h8l3 50q-7 5-14 0z" fill="#dfe6ee" ${S}/><ellipse cx="50" cy="26" rx="17" ry="23" fill="#dfe6ee" ${S}/><path d="M41 20q2-10 10-10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>` },
    coc: { n: 'Cốc nhựa', d: 'Cốc nhựa cứng và trơn.', h: 1, r: 0, a: `<path d="M22 16h56l-8 74H30z" fill="#ff7a5c" ${S}/><rect x="17" y="10" width="66" height="13" rx="6" fill="#ff9d84" ${S}/><path d="M28 46h44l-2 16H30z" fill="#ffe066"/>` },
    bi: { n: 'Viên bi', d: 'Viên bi trơn và tròn như quả bóng.', h: 1, r: 0, a: `<circle cx="50" cy="52" r="36" fill="#3fb8e8" ${S}/><path d="M22 62q22-34 56-24-6 40-56 24z" fill="#ff8a3d"/><path d="M34 74q26 0 42-26" stroke="#ffe066" stroke-width="7" fill="none"/><ellipse cx="38" cy="32" rx="10" ry="6" fill="#fff" transform="rotate(-35 38 32)"/>` },
    chuong: { n: 'Cái chuông', d: 'Cái chuông cứng và kêu leng keng.', h: 1, a: `<circle cx="50" cy="82" r="9" fill="#b97a12" ${S}/><path d="M50 12c-24 0-22 34-26 48l-10 16h72L76 60c-4-14-2-48-26-48z" fill="#ffc933" ${S}/><circle cx="50" cy="11" r="6" fill="#ffc933" ${S}/><path d="M36 32q-4 12-5 24" stroke="#fff3c0" stroke-width="7" fill="none" stroke-linecap="round"/>` },
    dua: { n: 'Quả dứa', d: 'Quả dứa ăn được, vỏ nhám.', r: 1, a: `<path d="M50 38C30 26 30 12 34 4c8 4 10 10 12 14 0-8 2-12 5-16 4 4 5 10 4 16 3-5 6-10 13-12 3 10 0 22-18 32z" fill="#4fb548" ${S}/><ellipse cx="50" cy="65" rx="27" ry="31" fill="#f7b52c" ${S}/><path d="M30 48l38 40M46 36l30 30M25 66l24 28M70 48L32 88M54 36L24 66M76 66L52 94" stroke="#b9761a" stroke-width="4"/>` },
  };
  const NC = {   // vật cho nam châm: fe = 1 bằng sắt
    dinh: { n: 'Đinh sắt', fe: 1, a: `<g transform="rotate(35 50 50)"><path d="M44 18h12v56l-6 18-6-18z" fill="#aab4c2" ${S}/><rect x="32" y="8" width="36" height="12" rx="4" fill="#8794a6" ${S}/></g>` },
    kep: { n: 'Kẹp giấy bằng sắt', fe: 1, a: `<path d="M36 34v36a14 14 0 0 0 28 0V26a20 20 0 0 0-40 0v46a26 26 0 0 0 52 0V32" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round" transform="translate(0 -4)"/><path d="M36 34v36a14 14 0 0 0 28 0V26a20 20 0 0 0-40 0v46a26 26 0 0 0 52 0V32" fill="none" stroke="#b9c4d2" stroke-width="6" stroke-linecap="round" transform="translate(0 -4)"/>` },
    oc: { n: 'Ốc vít bằng sắt', fe: 1, a: `<path d="M30 10h40l14 20-14 20H30L16 30z" fill="#8794a6" ${S}/><rect x="38" y="50" width="24" height="42" fill="#b9c4d2" ${S}/><path d="M36 60l28 6M36 72l28 6M36 84l28 6" stroke="${K}" stroke-width="4"/>` },
    tay: { n: 'Cục tẩy', a: `<g transform="rotate(-18 50 50)"><rect x="10" y="32" width="80" height="38" rx="9" fill="#ff9fc0" ${S}/><path d="M42 32h39q9 0 9 9v20q0 9-9 9H42z" fill="#4a90e2" ${S}/></g>` },
    la: { n: 'Chiếc lá', a: `<path d="M14 86C6 40 40 10 88 12c4 46-24 80-66 66z" fill="#66c14e" ${S}/><path d="M10 92L68 32M34 68V46M34 68h24M50 50V34M50 50h18" stroke="#2f7d2c" stroke-width="4" fill="none" stroke-linecap="round"/>` },
    go: O.go, coc: O.coc,
  };
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="38" ry="34" fill="#fff" ${S}/><circle cx="${x}" cy="${y + 2}" r="20" fill="#6a4a2f"/><circle cx="${x}" cy="${y + 2}" r="10" fill="${K}"/><circle cx="${x + 7}" cy="${y - 6}" r="6" fill="#fff"/>`;
  const SKIN = '#ffd2a8';
  const EAR = f => `<g transform="translate(50 50) scale(${f} 1)"><path d="M-22-14C-20-50 28-50 28-10c0 22-16 24-16 40 0 14-30 16-32-2z" fill="${SKIN}" ${S}/><path d="M-6-14c2-18 20-14 18 2-2 12-14 12-14 26" fill="none" stroke="#d68a5a" stroke-width="5" stroke-linecap="round"/></g>`;
  const NOSE = `<path d="M50 14c-6 26-28 38-24 54 4 12 16 8 24 12 8-4 20 0 24-12 4-16-18-28-24-54z" fill="#ffb98a" ${S}/><circle cx="40" cy="68" r="4" fill="${K}"/><circle cx="60" cy="68" r="4" fill="${K}"/>`;
  const MOUTH = `<path d="M8 22h84q-4 44-42 44T8 22z" fill="#8a2f45" ${S}/><path d="M32 44q18-10 36 0v30q0 20-18 20T32 74z" fill="#ff7f9a" ${S}/><path d="M50 50v26" stroke="#d4506e" stroke-width="4" stroke-linecap="round"/>`;
  const HAND = `<path d="M30 92V64L12 46q-5-9 4-11 5 0 9 5l8 8V18q1-8 7-8t7 8v22-28q1-8 7-8t7 8v28-22q1-7 7-7t6 7v24-14q1-6 6-6t6 6v36q0 20-16 28z" fill="${SKIN}" ${S}/>`;
  const EYES = `<g transform="translate(-9 14) scale(.62)">${eye(56, 58)}${eye(134, 58)}</g>`;
  // giác quan: w = để làm gì, m = vì sao đúng
  const SE = {
    mat: { a: EYES, t: 'Mắt', w: 'Mắt để nhìn.', m: 'Màu và hình thì mình nhìn bằng mắt.' },
    tai: { a: EAR(1), t: 'Tai', w: 'Tai để nghe.', m: 'Tiếng kêu thì mình nghe bằng tai.' },
    mui: { a: NOSE, t: 'Mũi', w: 'Mũi để ngửi.', m: 'Mùi thơm thì mình ngửi bằng mũi.' },
    luoi: { a: MOUTH, t: 'Lưỡi', w: 'Lưỡi để nếm.', m: 'Vị ngọt, vị chua thì mình nếm bằng lưỡi.' },
    tay: { a: HAND, t: 'Tay', w: 'Da trên bàn tay để sờ.', m: 'Mềm hay lạnh thì mình sờ bằng tay.' },
  };
  const USE = { tai: ['🔔', 'Mình dùng gì để nghe tiếng chuông?'], mui: ['🌹', 'Mình dùng gì để ngửi hoa thơm?'], luoi: ['🍦', 'Mình dùng gì để nếm vị kem?'], mat: ['🌈', 'Mình dùng gì để nhìn cầu vồng?'], tay: ['🐱', 'Mình dùng gì để sờ lông mèo mềm?'] };
  const FEELS = [['🥁', 'Tiếng trống', 'tai'], ['🐦', 'Tiếng chim hót', 'tai'], ['🌹', 'Mùi hoa hồng', 'mui'], ['🍪', 'Mùi bánh nướng', 'mui'], ['🍦', 'Vị kem ngọt', 'luoi'], ['🍋', 'Vị chanh chua', 'luoi'], ['🌈', 'Màu của cầu vồng', 'mat'], ['⭐', 'Hình ngôi sao', 'mat'], ['🐱', 'Lông mèo mềm', 'tay'], ['🧊', 'Đá lạnh buốt', 'tay']];
  // bộ phận: ô chạm [x, y, rộng, cao] trên hình 440 x 660
  const BODY = { dau: ['cái đầu', 'head', [125, 8, 190, 176]], vai: ['đôi vai', 'shoulders', [125, 194, 190, 78]], bung: ['cái bụng', 'tummy', [150, 284, 140, 100]], tay: ['bàn tay', 'hand', [8, 318, 96, 96], [336, 318, 96, 96]], goi: ['đầu gối', 'knee', [128, 470, 184, 84]], chan: ['bàn chân', 'foot', [92, 574, 256, 84]] };
  const HARD = 'Vật này cứng, gối vào đau đầu.', WET = 'Vật này gặp nước thì ướt hết.', SHUT = 'Vật này che kín, không nhìn xuyên qua được.';
  const JOBS = [
    { k: 'goi', q: 'Gấu muốn ngủ. Gối làm bằng gì thì êm?', i: '😴', o: [['Bông', '☁️', 'Bông mềm, gối đầu rất êm.', 1], ['Đá', O.da.a, HARD], ['Gỗ', O.go.a, HARD]] },
    { k: 'mua', q: 'Trời mưa rồi! Áo mưa làm bằng gì thì không ướt?', i: '🌧️', o: [['Nhựa', O.coc.a, 'Nước trôi trên nhựa, không thấm vào.', 1], ['Giấy', '📄', WET], ['Len', '🧶', WET]] },
    { k: 'cua', q: 'Cửa sổ làm bằng gì để nhìn thấy bên ngoài?', i: '🏠', o: [['Kính', `<rect x="12" y="10" width="76" height="80" rx="5" fill="#bfeaff" ${S}/><circle cx="66" cy="34" r="10" fill="#ffd23f"/><path d="M14 74q20-22 38-6t34-6v26H14z" fill="#7ed957"/><path d="M22 40l20-20M24 58l38-38" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`, 'Kính trong suốt, nhìn xuyên qua được.', 1], ['Gỗ', O.go.a, SHUT], ['Đá', O.da.a, SHUT]] },
  ];
  const BLIND = { tai: ['📱', 'Con nhắm mắt lại. Làm sao con biết điện thoại reo?'], mui: ['🍞', 'Con nhắm mắt lại. Làm sao con biết bánh mì thơm?'], tay: ['🎒', 'Trong túi tối có hai quả bóng. Quả nào mềm hơn?'] };
  const CASES = [
    { a: 'gau', c: ['Nó mềm.', 'Nó màu nâu.'], no: ['goi', 'go', 'thia', 'bi'] }, { a: 'chuong', c: ['Nó cứng.', 'Nó kêu leng keng.'], no: ['da', 'goi', 'gau', 'bot'] },
    { a: 'bi', c: ['Nó trơn.', 'Nó tròn như quả bóng.'], no: ['da', 'thia', 'coc', 'go'] }, { a: 'dua', c: ['Nó nhám.', 'Mình ăn được nó.'], no: ['da', 'go', 'bi', 'coc'] },
  ];
  const LA = 'Vật lạ có thể làm con đau bụng. Con hỏi người lớn nhé.', OKE = 'Việc này an toàn, con làm được.';
  const SAFE = [['🍬', 'Nếm viên kẹo lạ nhặt dưới đất.', 0, LA], ['🔥', 'Sờ tay vào bếp đang nóng.', 0, 'Bếp nóng làm bỏng tay đấy.'], ['☀️', 'Nhìn thẳng vào Mặt Trời.', 0, 'Mặt Trời chói lắm, làm hại mắt.'], ['🧸', 'Ôm gấu bông mềm.', 1, OKE], ['🍎', 'Ăn quả táo mẹ đã rửa sạch.', 1, OKE]];
  const P = {
    face: 'Con gắn mắt, mũi, lưỡi và tai vào đúng chỗ nhé.', f_mat: 'Mắt ở phía trên mũi.', f_mui: 'Mũi ở giữa khuôn mặt.', f_luoi: 'Lưỡi ở trong miệng, dưới mũi.', f_tai: 'Tai ở hai bên đầu.',
    on: 'Con chạm vào bộ phận đó trên hình nhé.', touch: 'Con chạm vào', here: 'Đây là',
    sense: 'Mình dùng giác quan nào? Con thả vào đúng rổ nhé.', hs: 'Vật nào cứng, vật nào mềm? Con phân loại nhé.', rs: 'Vật nào nhám, vật nào trơn? Con phân loại nhé.',
    r: 'Tay mình sờ thấy nhám, gồ ghề.', s: 'Tay mình vuốt thấy trơn, không gồ ghề.', m: 'Tay mình bóp thấy mềm, êm.', what: 'Vật nào ở trong hộp?',
    cut: 'Con gạch bỏ hết những vật không đúng.', keep: 'Vật này đúng cả hai manh mối, mình giữ lại.', blind: 'Giác quan nào giúp con?',
    safe: 'Việc nào an toàn, việc nào không nên làm?', mag: 'Con chọn hết những vật mà nam châm hút được nhé.', fe: 'Vật này bằng sắt. Nam châm hút sắt.', nofe: 'Vật này không có sắt. Nam châm không hút.',
    push: 'Bạn thỏ muốn đẩy thùng tới lá cờ.', pull: 'Bạn thỏ muốn kéo thùng tới lá cờ.', side: 'Thỏ đứng bên nào của thùng?', back: 'Ôi, thùng đi ngược mất rồi!', pushW: 'Đẩy thì thùng đi ra xa mình.', pullW: 'Kéo thì thùng đi về phía mình.',
    end: 'Hộp bí mật mở ra rồi! Con dùng năm giác quan giỏi lắm!',
  };

  const abs = ([x, y, w, h]) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const CSS = `
.q_giacquan3 .K3-card.pic{width:226px;height:214px}
.GQ-fig{position:relative;flex:none}.GQ-fig>svg{position:absolute;inset:0;width:100%;height:100%}
.GQ-z{position:absolute;border:0;background:transparent;border-radius:40px;padding:0}
.K3-root .GQ-z.Q-lit{background:rgba(255,214,40,.55)!important;transform:none}
.GQ-z.bad{background:rgba(255,80,110,.45)}.GQ-z.found{border-radius:40px;background:rgba(120,230,90,.3)}
.GQ-row{display:flex;align-items:center;gap:34px}
.GQ-obj{width:210px;height:210px;border-radius:50%;background:#fffaf0;border:6px solid ${K};padding:26px;box-sizing:border-box}
.GQ-s{position:absolute;border:5px dashed #8b5a3a;border-radius:26px;background:rgba(255,255,255,.55);box-sizing:border-box;cursor:pointer}
.GQ-s:has(.GQ-pc){border-color:transparent;background:none}
.GQ-tray{display:grid;grid-template-columns:134px 134px;grid-auto-rows:124px;gap:16px;padding:20px;min-width:284px;min-height:264px;align-content:start}
.GQ-pc{width:134px;height:124px;border-radius:26px;background:#fff;border:5px solid ${K};box-sizing:border-box;padding:4px;cursor:grab}
.GQ-pc svg{width:100%;height:100%;pointer-events:none}.GQ-pc.sel{background:#ffe680;box-shadow:0 0 0 7px #ffb800}
.GQ-s .GQ-pc{width:100%;height:100%;border:0;background:none;padding:0}
.GQ-s .GQ-pc svg{overflow:visible}.GQ-s [data-k=mat] svg{transform:scale(2.1)}.GQ-s [data-k=luoi] svg{transform:scale(1.6)}.GQ-s [data-k=mui] svg{transform:scale(1.25)}.GQ-s [data-k=tai] svg{transform:scale(1.4)}
.GQ-box{position:relative;width:330px;height:330px;flex:none}.GQ-box>svg{width:100%;height:100%;overflow:visible}
.GQ-lid{transition:transform .6s}.GQ-box.open .GQ-lid{transform:translate(70px,-46px) rotate(24deg)}
.GQ-in{position:absolute;left:85px;top:30px;width:160px;height:160px;transform:translateY(90px) scale(.2);opacity:0;transition:all .7s}.GQ-box.open .GQ-in{transform:translateY(-34px);opacity:1}.GQ-box.open .GQ-arm{opacity:0}
.GQ-tex{width:250px;height:250px;border-radius:50%;overflow:hidden;border:10px solid ${K};box-shadow:0 0 0 8px #ffd23f;flex:none}.GQ-tex svg{width:100%;height:100%;display:block}
.Q-bin .GQ-tex{width:104px;height:104px;border-width:5px;box-shadow:none}
.GQ-clues{display:flex;flex-direction:column;gap:18px}.GQ-clues .K3-panel{font-size:38px;padding:14px 26px}
.GQ-it{width:154px;height:166px;border-radius:28px;background:#fffaf0;border:6px solid ${K};padding:12px;box-sizing:border-box;position:relative;transition:transform .6s,background .2s}
.GQ-it svg{width:100%;height:100%;pointer-events:none}.GQ-it.pk{background:#b9f29a;box-shadow:0 0 0 7px #48b52a}
.GQ-cut{padding:0 0 110px 32px;box-sizing:border-box}.GQ-cut .GQ-it{width:146px}
.q_giacquan3 .Q-item{width:240px;height:236px;box-sizing:border-box}.q_giacquan3 .Q-item .K3-p{width:184px;height:184px}
.GQ-cut .GQ-it.found{outline:0;background:#cfc9d6;opacity:.75}.GQ-cut .GQ-it.found::after{content:'✕';position:absolute;inset:0;font-size:150px;line-height:146px;color:#e23d4f;font-weight:900}
.GQ-dark{position:relative;width:620px;height:340px;border-radius:40px;background:#241b45;border:6px solid ${K};overflow:hidden}.GQ-dark>svg{width:100%;height:100%}
.GQ-mag{width:170px;height:150px;transition:transform .8s}.GQ-six{display:grid;grid-template-columns:repeat(3,154px);gap:16px 22px}
.GQ-yard{position:relative;width:800px;height:470px}.GQ-yard>*{position:absolute}
.GQ-sp{width:150px;height:190px;bottom:110px;border:6px dashed #fff;border-radius:30px;background:rgba(255,255,255,.35)}
.GQ-crate{width:170px;height:170px;left:315px;bottom:110px;transition:transform 1.2s;z-index:2}.GQ-flag{font-size:100px;line-height:1;bottom:120px}
.GQ-tho{width:130px;height:170px;font-size:104px;line-height:170px;text-align:center;transition:transform 1.2s;cursor:grab;z-index:3}
.GQ-sp .GQ-tho{position:absolute;left:4px;bottom:-4px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#6b4fb0"/><g fill="#7c60c2">${Array.from({ length: 8 }, (_, i) => `<path d="M640 330L${i * 200 - 160} -80h100z"/>`).join('')}</g>${G.K3.stars(40, 520, 11)}<path d="M0 0h150q-20 330-150 480zM1280 0h-150q20 330 150 480z" fill="#e2506e" stroke="${K}" stroke-width="5"/><path d="M50 0q0 250-50 330M100 0q0 270-70 420M1230 0q0 250 50 330M1180 0q0 270 70 420" stroke="#b53351" stroke-width="7" fill="none"/><path d="M0 640h1280v160H0z" fill="#f0b45e"/><path d="M0 630h1280v18H0z" fill="#c9812f" stroke="${K}" stroke-width="4"/><path d="M0 700h1280M0 756h1280" stroke="#d6943f" stroke-width="4"/></svg>`;
  const TEX = {
    r: `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#a38a72"/>${Array.from({ length: 36 }, (_, i) => { const x = (i % 6) * 18 + (Math.floor(i / 6) % 2) * 8, y = Math.floor(i / 6) * 18 + 6; return `<path d="M${x - 8} ${y + 8}l${6 + i % 3}-14 11 13z" fill="${['#c9b096', '#7d6652', '#b89c80'][i % 3]}" stroke="#4d3b2c" stroke-width="2"/>`; }).join('')}</svg>`,
    s: `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#8fd3f4"/><path d="M-10 70L70-10h22L-10 92zM30 110L110 30v14L44 110z" fill="#d9f4ff"/><ellipse cx="32" cy="26" rx="13" ry="7" fill="#fff" transform="rotate(-40 32 26)"/></svg>`,
    m: `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ffc3d8"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i % 6) * 20 + (Math.floor(i / 6) % 2) * 10}" cy="${Math.floor(i / 6) * 22 + 6}" r="15" fill="${i % 2 ? '#ffe3ee' : '#fff3f8'}" stroke="#f3a5c2" stroke-width="2"/>`).join('')}</svg>`,
  };
  const press = soft => `<path d="M6 92V54${soft ? 'q0-8 10-8h14q8 26 20 26t20-26h14q10 0 10 8' : 'q0-8 8-8h72q8 0 8 8'}V92z" fill="${soft ? '#ffb3cf' : '#a19bab'}" ${S}/><text x="50" y="${soft ? 60 : 40}" text-anchor="middle" font-size="42">👇</text>`;
  const box = (inner, arm) => G.el('div', 'GQ-box', `<svg viewBox="0 0 330 330"><path d="M40 120h250v190H40z" fill="#3aa6a0" stroke="${K}" stroke-width="7"/><path d="M145 120h40v190h-40z" fill="#ffd23f"/><path d="M40 120h250v190H40z" fill="none" stroke="${K}" stroke-width="7"/></svg><div class="GQ-in">${pic(inner)}</div><svg viewBox="0 0 330 330" style="position:absolute;inset:0"><path d="M43 190h244v117H43z" fill="#3aa6a0"/><path d="M145 190h40v117h-40z" fill="#ffd23f"/><circle cx="165" cy="225" r="54" fill="${K}"/>${arm ? `<g class="GQ-arm"><path d="M-10 330q80-10 130-80l34 26Q90 360-10 380z" fill="#ff8a3d" stroke="${K}" stroke-width="6"/><path d="M116 254q22-44 60-34 14 6 2 18 8 14-22 38z" fill="${SKIN}" stroke="${K}" stroke-width="6"/></g>` : '<text x="165" y="252" text-anchor="middle" font-size="78" font-weight="900" fill="#ffd23f">?</text>'}<g class="GQ-lid" style="transform-origin:290px 120px"><path d="M24 78h282v46H24z" fill="#2f8a85" stroke="${K}" stroke-width="7"/><path d="M145 78h40v46h-40z" fill="#ffd23f"/><path d="M165 76q-60-60-72-20 0 24 72 20 60-60 72-20 0 24-72 20z" fill="#ffd23f" stroke="${K}" stroke-width="6"/></g></svg>`);

  const g = (x, y, k, a) => `<g transform="translate(${x} ${y}) scale(${k})">${a}</g>`;
  const HEAD = `<circle cx="240" cy="290" r="180" fill="${SKIN}" stroke="${K}" stroke-width="7"/><path d="M62 268Q60 96 240 96t178 172q-40-20-60-76-60 40-150 26-90-4-146 50z" fill="#5a3a26" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="122" cy="352" r="24" fill="#ff9f9f" opacity=".6"/><circle cx="358" cy="352" r="24" fill="#ff9f9f" opacity=".6"/>`;
  const KID = `<svg viewBox="0 0 440 660"><g stroke="${K}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M165 430h48v170h-48zM227 430h48v170h-48z" fill="${SKIN}"/><path d="M213 604v44H112q-8-36 40-44zM227 604v44h101q8-36-40-44z" fill="#e2403a"/><path d="M148 215L62 330l32 26 70-70zM292 215l86 115-32 26-70-70z" fill="#ffb02e"/><path d="M150 206q70-22 140 0l-8 190H158z" fill="#ffb02e"/><path d="M156 384h128l4 78h-60l-8-30-8 30h-60z" fill="#3f7fd9"/><circle cx="62" cy="362" r="32" fill="${SKIN}"/><circle cx="378" cy="362" r="32" fill="${SKIN}"/><circle cx="220" cy="108" r="82" fill="${SKIN}"/><path d="M138 100Q140 18 220 18t82 82q-26-8-36-32-50 22-128 32z" fill="#5a3a26"/></g><path d="M174 512q15 12 30 0M236 512q15 12 30 0" stroke="#c9784a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="192" cy="116" r="10" fill="${K}"/><circle cx="248" cy="116" r="10" fill="${K}"/><path d="M196 146q24 22 48 0" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M220 326l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#fff"/></svg>`;

  function rounds(c, lv) {
    const names = async (els, list) => { for (let i = 0; i < els.length; i++) await c.lit(els[i], list[i].n); };
    // vùng chạm trong suốt trên hình; bộ phận có hai bên thì bên nào cũng tính
    const zones = (fig, map, okId) => Object.entries(map).map(([id, rs]) => {
      const [el, twin] = rs.map(r => { const z = G.el('button', 'GQ-z'); z.style.cssText = abs(r); z.setAttribute('aria-label', id); fig.appendChild(z); return z; });
      if (twin) twin.onclick = () => el.click();
      return { id, el, ok: id === okId };
    });
    const faceQ = () => {
      const POS = { mat: [105, 122, 210, 88], mui: [160, 212, 100, 80], luoi: [145, 294, 130, 82], tai: [352, 130, 88, 134] }, ids = Object.keys(POS);
      let tray, slot = {}, pc = {}, sel = null;
      const pick = p => { if (sel) sel.classList.remove('sel'); sel = p; if (p) p.classList.add('sel'); };
      const put = (p, s) => { if (s !== tray && s.firstChild && s.firstChild !== p) tray.appendChild(s.firstChild); s.appendChild(p); pick(null); };
      const fill = async fast => { for (const i of ids) { put(pc[i], slot[i]); if (!fast) { G.sfx('pop'); await c.say(P['f_' + i]); } } };
      return c.make({
        key: 'ghep-mat', label: 'Gắn mắt, mũi, lưỡi, tai lên khuôn mặt',
        build(host, api) {
          const row = G.el('div', 'GQ-row'), fig = G.el('div', 'GQ-fig', `<svg viewBox="30 90 440 400">${g(4, 224, 1.24, EAR(-1))}${HEAD}</svg>`); fig.style.cssText = 'width:440px;height:400px';
          tray = G.el('div', 'K3-panel GQ-tray'); tray.style.display = 'grid'; row.append(fig, tray); host.appendChild(row);
          ids.forEach(i => { const s = slot[i] = G.el('div', 'GQ-s'); s.style.cssText = abs(POS[i]); fig.appendChild(s); api.on(s, () => { if (sel) put(sel, s); }); });
          G.shuffle([...ids]).forEach(i => { const p = pc[i] = G.el('div', 'GQ-pc', pic(SE[i].a)); p._i = i; p.dataset.k = i; tray.appendChild(p); api.drag(p, { targets: () => [...Object.values(slot), tray], drop: t => t && put(p, t), tap: () => { if (p.parentNode === tray) pick(p); else if (sel) put(sel, p.parentNode); else put(p, tray); } }); });
        },
        ready: () => !tray.children.length,
        check: () => ids.find(i => !slot[i].firstChild || slot[i].firstChild._i !== i) || true,
        reset: () => { pick(null); ids.forEach(i => tray.appendChild(pc[i])); },
        solve: fill, wrong: () => { put(pc.mat, slot.luoi); put(pc.luoi, slot.mat); put(pc.mui, slot.mui); put(pc.tai, slot.tai); },
        ask: () => c.say(P.face),
        explain: async r => { for (const i of ids) if (slot[i].firstChild && slot[i].firstChild._i !== i) await c.lit(Object.values(slot).find(s => s.firstChild === pc[i]) || tray, P['f_' + i]); },
        after: async () => { for (const i of ids) await c.lit(slot[i], SE[i].w); },
      });
    };
    const useQ = id => () => {
      const row = G.el('div', 'GQ-row', `<div class="GQ-obj">${pic(USE[id][0])}</div>`), fig = G.el('div', 'GQ-fig', `<svg viewBox="0 0 500 560">${g(-6, 224, 1.24, EAR(-1))}${g(362, 224, 1.24, EAR(1))}${HEAD}${eye(170, 238)}${eye(310, 238)}${g(188, 268, 1.04, NOSE)}${g(172, 362, 1.36, MOUTH)}${g(-14, 420, 1.34, HAND)}</svg>`);
      fig.style.cssText = 'width:500px;height:560px'; row.appendChild(fig);
      const T = zones(fig, { mat: [[112, 188, 256, 92]], tai: [[2, 218, 92, 136], [390, 218, 92, 136]], mui: [[196, 284, 88, 74]], luoi: [[164, 374, 152, 124]], tay: [[-10, 424, 130, 134]] }, id);
      return c.tap({
        key: 'dung-' + id, label: `Giác quan: ${USE[id][1].slice(16, -1)}`, scene: row, targets: T,
        ask: r => c.say(r ? USE[id][1] : [USE[id][1], P.on]),
        explain: async t => { await c.lit(t.el, SE[t.id].w); await c.say(USE[id][1]); },
        brief: () => c.say(SE[id].w), after: () => c.lit(T.find(t => t.ok).el, SE[id].w),
      });
    };
    const bodyQ = id => () => {
      const fig = G.el('div', 'GQ-fig', KID), [vi, en] = BODY[id]; fig.style.cssText = 'width:440px;height:660px';
      const T = zones(fig, Object.fromEntries(Object.entries(BODY).map(([k, v]) => [k, v.slice(2)])), id), ask = () => c.say([P.touch, vi, EN(en)]);
      return c.tap({ key: 'cothe-' + id, label: `Bộ phận: ${vi} (${en})`, scene: fig, targets: T, ask, explain: async t => { t.el.classList.add('Q-lit'); await c.say([P.here, BODY[t.id][0]]); t.el.classList.remove('Q-lit'); await ask(); }, after: () => c.say([P.here, vi, EN(en)]) });
    };
    const senseSort = () => {
      const ids = some(Object.keys(SE), 3), its = ids.flatMap((id, i) => some(FEELS.filter(f => f[2] === id), i < 2 ? 2 : 1));
      return c.sort({
        key: 'xep-giac-quan', label: 'Xếp tiếng, mùi, vị, màu vào giác quan', bins: ids.map(id => ({ id, html: card(SE[id].a, SE[id].t) })), items: its.map(([a, n, bin]) => ({ bin, n, html: card(a) })),
        ask: () => c.say(P.sense), show: it => c.say(it.n), explain: async (it, bin) => { await c.say(SE[bin.id].w); await c.say(SE[it.bin].m); }, brief: it => c.say(SE[it.bin].m),
      });
    };
    const matSort = (key, label, prop, ask, bins, pool) => () => c.sort({
      key, label, skill: 'kh.vatlieu', bins, items: [1, 0].flatMap(v => some(pool.filter(i => O[i][prop] === v), 2)).map(i => ({ i, bin: O[i][prop], html: card(O[i].a) })),
      ask: () => c.say(ask), show: it => c.say(O[it.i].n), explain: (it, b, api) => c.lit(api.el, O[it.i].d),
    });
    const hardSort = matSort('cung-mem', 'Phân loại cứng và mềm', 'h', P.hs, [{ id: 1, html: card(press(0), 'Cứng') }, { id: 0, html: card(press(1), 'Mềm') }], ['da', 'goi', 'gau', 'bot', 'go', 'thia', 'coc']);
    const roughSort = matSort('nham-tron', 'Phân loại nhám và trơn', 'r', P.rs, [{ id: 1, html: `<span class="GQ-tex">${TEX.r}</span>Nhám` }, { id: 0, html: `<span class="GQ-tex">${TEX.s}</span>Trơn` }], ['da', 'go', 'dua', 'thia', 'coc', 'bi']);
    // thò tay vào hộp, sờ thấy thế nào thì đoán vật
    const boxQ = t => () => {
      const [good, bad] = { r: [['da', 'go', 'dua'], ['thia', 'coc', 'bi']], s: [['thia', 'coc', 'bi'], ['da', 'go', 'dua']], m: [['gau', 'goi', 'bot'], ['da', 'coc', 'thia', 'go']] }[t], a = some(good, 1)[0];
      const row = G.el('div', 'GQ-row'), bx = box(O[a].a, 1), tex = G.el('div', 'GQ-tex', TEX[t]); row.append(bx, tex);
      return c.choice({
        key: `hop-${t}-${a}`, label: `Sờ trong hộp: ${{ r: 'nhám', s: 'trơn', m: 'mềm' }[t]}`, skill: 'kh.vatlieu', scene: row,
        options: [a, ...some(bad, 2)].map(i => ({ i, ok: i === a, cls: 'pic', html: card(O[i].a) })),
        ask: () => c.say([P[t], P.what]), explain: async o => { await c.say(O[o.i].d); await c.say(P[t]); },
        after: async () => { bx.classList.add('open'); G.sfx('pop'); await c.say(O[a].d); },
      });
    };
    const jobQ = J => () => c.choice({
      key: 'vatlieu-' + J.k, label: J.q, skill: 'kh.vatlieu', scene: G.el('div', 'GQ-row', `<div class="GQ-obj" style="width:290px;height:290px">${pic(J.i)}</div>`),
      options: J.o.map(([n, a, w, ok]) => ({ w, ok: !!ok, cls: 'pic', html: card(a, n) })), ask: () => c.say(J.q),
      explain: async o => { await c.say(o.w); await c.say(J.q); }, brief: o => c.say(o.w), after: () => c.say(J.o[0][2]),
    });
    // hai manh mối: gạch hết vật sai, còn lại là vật trong hộp
    const cutQ = k => () => {
      const sc = G.el('div', 'Q-stack GQ-cut'), top = G.el('div', 'GQ-row'), bx = box(O[k.a].a), cl = G.el('div', 'GQ-clues', k.c.map((t, i) => `<div class="K3-panel">${i ? '🔎' : '🔍'} ${t}</div>`).join('')), row = G.el('div', 'GQ-row'); row.style.gap = '12px';
      top.append(bx, cl); sc.append(top, row);
      const T = G.shuffle([k.a, ...k.no]).map(i => { const el = G.el('button', 'GQ-it', pic(O[i].a)); row.appendChild(el); return { i, el, ok: i !== k.a }; });
      const clues = async () => { for (let i = 0; i < 2; i++) await c.lit(cl.children[i], k.c[i]); };
      return c.tap({
        key: 'manhmoi-' + k.a, label: `Hai manh mối: ${O[k.a].n.toLowerCase()}`, scene: sc, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => row.appendChild(t.el)),
        ask: async () => { await clues(); await c.say(P.cut); },
        found: t => c.say(O[t.i].d), explain: async t => { await c.lit(t.el, O[t.i].d); await c.say(P.keep); }, brief: () => c.say(P.keep),
        after: async () => { bx.classList.add('open'); G.sfx('pop'); await c.say(O[k.a].d); },
      });
    };
    const blindQ = id => () => {
      const [ic, q] = BLIND[id];
      const s = G.el('div', 'GQ-dark', `<svg viewBox="0 0 620 340"><rect width="620" height="340" fill="#2d2358"/><path d="M60 40h110v110H60z" fill="#141031" stroke="#5a4a94" stroke-width="7"/><path d="M130 62a28 28 0 1 0 16 46 32 32 0 0 1-16-46z" fill="#ffe680"/><path d="M0 270h620v70H0z" fill="#463a7a"/><text x="310" y="240" text-anchor="middle" font-size="170">${ic}</text><text x="510" y="140" text-anchor="middle" font-size="90">🙈</text></svg>`);
      return c.choice({
        key: 'bit-mat-' + id, label: q, scene: s, options: [id, 'mat', some(Object.keys(SE).filter(i => i !== id && i !== 'mat'), 1)[0]].map(i => ({ i, ok: i === id, cls: 'pic', html: card(SE[i].a, SE[i].t) })),
        ask: () => c.say([q, P.blind]), explain: async o => { await c.say(SE[o.i].w); await c.say(q); }, brief: () => c.say(SE[id].m), after: () => c.say(SE[id].m),
      });
    };
    const safeSort = () => c.sort({
      key: 'an-toan', label: 'Việc an toàn và việc không nên làm', bins: [{ id: 1, html: card(`<circle cx="50" cy="50" r="44" fill="#58c43a" ${S}/><path d="M28 52l16 17 30-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`, 'An toàn') }, { id: 0, html: card(`<path d="M32 6h36l26 26v36L68 94H32L6 68V32z" fill="#e2403a" ${S}/><path d="M32 32l36 36M68 32L32 68" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`, 'Không nên') }],
      items: [...SAFE].map(([a, n, bin, w]) => ({ bin, n, w, html: card(a) })),
      ask: () => c.say(P.safe), show: it => c.say(it.n), explain: it => c.say(it.w),
    });
    // đoán vật bị hút rồi cho nam châm chạy thử
    const magQ = () => {
      const fe = some([2, 3], 1)[0], its = G.shuffle([...some(Object.keys(NC).filter(k => NC[k].fe), fe), ...some(Object.keys(NC).filter(k => !NC[k].fe), 6 - fe)]).map(k => NC[k]); let els = [], mag;
      const on = (i, v) => els[i].classList.toggle('pk', v), has = i => els[i].classList.contains('pk'), bad = () => its.map((x, i) => i).filter(i => has(i) !== !!its[i].fe);
      return c.make({
        key: 'nam-cham', label: 'Chọn vật nam châm hút được', skill: 'kh.vatlieu',
        build(host, api) {
          mag = G.el('div', 'GQ-mag', `<svg viewBox="0 0 170 150"><path d="M20 140V70a65 62 0 0 1 130 0v70h-42V72a23 22 0 0 0-46 0v68z" fill="#e2403a" stroke="${K}" stroke-width="7"/><path d="M20 108h42v32H20zM108 108h42v32h-42z" fill="#eef2f7" stroke="${K}" stroke-width="7"/></svg>`);
          const grid = G.el('div', 'GQ-six'); host.append(mag, grid);
          els = its.map((x, i) => { const e = G.el('button', 'GQ-it', pic(x.a)); e.setAttribute('aria-label', x.n); grid.appendChild(e); return api.on(e, () => on(i, !has(i))); });
        },
        ready: () => els.some((e, i) => has(i)), check: () => bad().length ? bad() : true, reset: () => els.forEach((e, i) => on(i, false)),
        solve: async fast => { for (let i = 0; i < 6; i++) { on(i, !!its[i].fe); if (!fast && its[i].fe) { G.sfx('pop'); await c.nap(450); } } },
        wrong: () => els.forEach((e, i) => on(i, !its[i].fe)),
        ask: async () => { await c.say(P.mag); await names(els, its); },
        explain: async r => { for (const i of r.slice(0, 2)) { await c.lit(els[i], its[i].n); await c.lit(els[i], its[i].fe ? P.fe : P.nofe); } }, brief: async r => c.lit(els[r[0]], its[r[0]].fe ? P.fe : P.nofe),
        after: async () => {
          const m = mag.getBoundingClientRect(); let k = 0;
          els.forEach((e, i) => { if (!its[i].fe) return; const r = e.getBoundingClientRect(); e.style.zIndex = 5; e.style.transform = `translate(${m.left + m.width / 2 - r.left - r.width / 2 + (k++ - (fe - 1) / 2) * 100}px,${m.bottom - r.top - 50}px) scale(.62)`; });
          G.sfx('pop'); await c.nap(700); await c.say(P.fe);
        },
      });
    };
    // đặt thỏ đúng bên để đẩy hoặc kéo thùng tới cờ
    const pushQ = (act, dir) => () => {
      let tho, sp, crate, home, rope; const want = act === 'push' ? -dir : dir, at = () => sp.indexOf(tho.parentNode), side = () => at() ? 1 : -1;
      const put = s => { s.appendChild(tho); rope.style.display = act === 'pull' && s !== home ? '' : 'none'; if (s !== home) { rope.style.left = side() < 0 ? '225px' : '455px'; tho.firstChild.style.transform = `scaleX(${side() < 0 === (act === 'push') ? -1 : 1})`; } };
      const move = async d => { [tho, crate, rope].forEach(e => { e.style.transform = `translateX(${d}px)`; }); await c.nap(1300); };
      return c.make({
        key: `${act === 'push' ? 'day' : 'keo'}-${dir > 0 ? 'phai' : 'trai'}`, label: `${act === 'push' ? 'Đẩy' : 'Kéo'} thùng tới lá cờ`,
        build(host, api) {
          const y = G.el('div', 'GQ-yard', `<svg viewBox="0 0 800 470" style="inset:0"><rect x="3" y="3" width="794" height="464" rx="36" fill="#aee4ff" stroke="${K}" stroke-width="6"/><path d="M6 340h788v90q0 34-34 34H40q-34 0-34-34z" fill="#7ccf5c" stroke="${K}" stroke-width="5"/><circle cx="400" cy="70" r="34" fill="#ffd23f"/><path d="M110 90q10-34 46-24 30-24 54 6 34 0 30 26H112zM590 100q8-28 38-20 26-20 46 6 28 0 26 22H592z" fill="#fff"/></svg>`);
          sp = [-1, 1].map(d => { const s = G.el('div', 'GQ-sp'); s.style.left = d < 0 ? '148px' : '502px'; y.appendChild(s); return api.on(s, () => put(s)); });
          crate = G.el('div', 'GQ-crate', pic(`<rect x="4" y="4" width="92" height="92" rx="6" fill="#d99a55" ${S}/><path d="M4 28h92M4 72h92M10 72L90 28" ${S}/>`));
          rope = G.el('div', '', `<svg width="120" height="20"><path d="M4 10h112" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M4 10h112" stroke="#ffe066" stroke-width="6" stroke-dasharray="10 6"/></svg>`); rope.style.cssText = 'bottom:165px;z-index:4;transition:transform 1.2s';
          const f = G.el('div', 'GQ-flag', '🚩'); f.style.left = dir < 0 ? '24px' : '676px';
          home = G.el('div'); home.style.cssText = 'left:335px;bottom:2px;width:130px;height:104px'; tho = G.el('div', 'GQ-tho', '<div style="font-size:92px;line-height:104px">🐇</div>'); tho.style.height = '104px';
          y.append(crate, rope, f, home); host.appendChild(y); put(home);
          api.drag(tho, { targets: () => sp, drop: t => t && put(t), tap: () => {} });
        },
        ready: () => tho.parentNode !== home, check: () => side() === want || 'nguoc', reset: () => { [tho, crate, rope].forEach(e => { e.style.transform = ''; }); put(home); },
        solve: async fast => { put(sp[want < 0 ? 0 : 1]); if (!fast) await c.say(P[act + 'W']); }, wrong: () => put(sp[want < 0 ? 1 : 0]),
        ask: () => c.say([P[act], P.side]), explain: async () => { await move(-dir * 130); await c.say(P.back); await c.say(P[act + 'W']); }, brief: () => c.say(P[act + 'W']),
        after: async () => { G.sfx('pop'); await move(dir * 130); await c.say(P[act + 'W']); },
      });
    };
    if (lv === 1) { const u = some(Object.keys(USE), 2), b = some(Object.keys(BODY), 2); return [faceQ, useQ(u[0]), bodyQ(b[0]), useQ(u[1]), bodyQ(b[1])]; }
    if (lv === 2) { const t = some(['r', 's', 'm'], 2); return [senseSort, boxQ(t[0]), hardSort, boxQ(t[1]), roughSort, jobQ(some(JOBS, 1)[0])]; }
    const k = some(CASES, 2);
    return [cutQ(k[0]), blindQ(some(Object.keys(BLIND), 1)[0]), magQ, safeSort, pushQ(some(['push', 'pull'], 1)[0], some([1, -1], 1)[0]), cutQ(k[1])];
  }

  G.Q.add({
    id: 'giacquan', area: 'kh', skill: 'kh.giacquan', trains: ['kh.giacquan', 'kh.vatlieu', 'kh.amthanh'],
    title: 'Hộp Bí Mật Năm Giác Quan', icon: '🎁', who: '🧙',
    story: (h, s) => `${h} ơi, ${s} ơi! Hộp bí mật chỉ mở khi mình dùng đủ năm giác quan. Giúp ông với!`,
    goals: ['Mình tìm các bộ phận cơ thể và giác quan nhé.', 'Mình sờ, nghe, ngửi để đoán đồ vật nhé.', 'Thử thách khó đây! Mình suy luận từ các manh mối nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(O).flatMap(o => [o.n, o.d]), ...Object.values(NC).map(o => o.n), ...Object.values(SE).flatMap(s => [s.w, s.m]), ...Object.values(USE).map(u => u[1]), ...FEELS.map(f => f[1]),
      ...Object.values(BODY).flatMap(b => [b[0], EN(b[1])]), ...JOBS.flatMap(j => [j.q, ...j.o.map(o => o[2])]), ...Object.values(BLIND).map(b => b[1]), ...CASES.flatMap(k => k.c), ...SAFE.flatMap(s => [s[1], s[3]])])],
  });
})();


// ===== Nhiệm vụ "Bạn Giống, Bạn Khác" (giongkhac) — con người giống nhau ở đâu, khác nhau ở đâu; so tóc, kính, chiều cao, vân tay =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  Object.assign(G.learn.SKILLS, { 'kh.connguoi': 'Con người giống và khác nhau', 'kh.ghichep': 'Ghi quan sát bằng hình, bảng' });
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const SKIN = ['#ffd9b8', '#eab68a', '#a86b43'], SHIRT = { do: '#ff6b7d', xanh: '#4aa8ff', vang: '#ffcf3f' }, HAIR = ['dai', 'ngan', 'xoan'], HC = ['#2f2636', '#7a4524', '#d9902f'];
  // khuôn mặt, khung 100x100. f: { h kiểu tóc, hc màu tóc, k kính, a áo, s màu da }
  function face(f) {
    const c = HC[f.hc || 0], back = f.h === 'dai' ? `<path d="M22 46Q18 10 50 10T78 46V78H22Z" fill="${c}" ${st}/>` : f.h === 'xoan' ? [[24, 40], [22, 27], [32, 16], [46, 10], [60, 11], [72, 19], [79, 31], [76, 43]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${c}" ${st}/>`).join('') : '';
    const top = f.h === 'xoan' ? [[33, 27], [45, 22], [57, 22], [68, 28]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8.5" fill="${c}"/>`).join('') : f.h === 'dai' ? `<path d="M27 42Q26 16 50 16T73 42Q62 34 50 24 40 36 27 42Z" fill="${c}" ${st}/>` : `<path d="M26 38Q24 12 50 12T74 38Q66 26 58 30 50 24 42 30 34 26 26 38Z" fill="${c}" ${st}/>`;
    return `${back}<path d="M18 99Q20 78 50 78T82 99Z" fill="${SHIRT[f.a || 'xanh']}" ${st}/><path d="M43 68H57V80Q50 86 43 80Z" fill="${SKIN[f.s]}" ${st}/><circle cx="50" cy="48" r="25" fill="${SKIN[f.s]}" ${st}/>${top}<circle cx="41" cy="48" r="3.4" fill="${K}"/><circle cx="59" cy="48" r="3.4" fill="${K}"/><path d="M42 60q8 7 16 0" fill="none" ${st}/>${f.k ? `<circle cx="40" cy="48" r="9" fill="#dff4ff" fill-opacity=".55" ${st} stroke="#c22f5a"/><circle cx="60" cy="48" r="9" fill="#dff4ff" fill-opacity=".55" ${st} stroke="#c22f5a"/><path d="M49 47h2" ${st} stroke="#c22f5a"/>` : ''}`;
  }
  const kid = (h, i) => { const y = 96 - h; return `<svg viewBox="0 0 70 100"><path d="M35 ${y + 26}V80M35 80L26 96M35 80L44 96" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M22 ${y + 28}H48L51 82H19Z" fill="${Object.values(SHIRT)[i % 3]}" ${st}/><circle cx="35" cy="${y + 15}" r="14" fill="${SKIN[i % 3]}" ${st}/><path d="M21 ${y + 13}Q22 ${y - 1} 35 ${y}T49 ${y + 13}Q35 ${y + 5} 21 ${y + 13}Z" fill="${HC[i % 2]}" ${st}/><circle cx="30" cy="${y + 17}" r="2" fill="${K}"/><circle cx="40" cy="${y + 17}" r="2" fill="${K}"/></svg>`; };
  // vân tay: xoáy, quai, cung
  const PR = {
    xoay: [5, 11, 17, 23, 29].map(r => `<ellipse cx="50" cy="52" rx="${r}" ry="${r * 1.25}"/>`).join(''),
    quai: [0, 1, 2, 3, 4].map(i => `<path d="M${40 - i * 5} 90V${50 - i * 2}Q${40 - i * 5} ${38 - i * 7} 50 ${38 - i * 7}T${60 + i * 5} ${50 - i * 2}Q${62 + i * 4} ${66 + i * 3} ${72 + i * 2} ${76 + i * 2}"/>`).join(''),
    cung: [0, 1, 2, 3, 4].map(i => `<path d="M18 ${40 + i * 12}Q36 ${40 + i * 12} 50 ${22 + i * 12}T82 ${40 + i * 12}"/>`).join(''),
  }, PK = Object.keys(PR);
  const print = k => `<rect x="12" y="4" width="76" height="92" rx="36" fill="#ffe9d6" ${st}/><g fill="none" stroke="#8a4a5e" stroke-width="3.4" stroke-linecap="round" clip-path="url(#GKfp)">${PR[k]}</g><clipPath id="GKfp"><rect x="14" y="6" width="72" height="88" rx="34"/></clipPath>`;
  const P = {
    hair: 'Bạn nào có kiểu tóc giống bạn này?', hairWhy: 'Con nhìn kiểu tóc thôi nhé.', dai: 'Bạn này tóc dài thẳng.', ngan: 'Bạn này tóc ngắn.', xoan: 'Bạn này tóc xoăn.', kinh: 'Bạn này đeo kính.', khong: 'Bạn này không đeo kính.',
    draw: 'Con vẽ chân dung giống bạn này nhé.', tapit: 'Con chạm từng nút để đổi.', eH: 'Kiểu tóc chưa giống.', eK: 'Con nhìn lại mắt bạn, có kính không?', eA: 'Màu áo chưa giống.', like: 'Giống quá! Bạn thích lắm!',
    sort: 'Ai cũng cần, hay mỗi người một khác?', all: 'Ai cũng cần', diff: 'Mỗi người khác', allWhy: 'Việc này ai cũng cần để sống.', diffWhy: 'Cái này mỗi người một khác.',
    glasses: 'Con tìm mọi bạn đeo kính nhé.', both: 'Con tìm bạn tóc xoăn và đeo kính nhé.', noGl: 'Bạn này không đeo kính mà.', noCurl: 'Tóc bạn này không xoăn.',
    tall: 'Con xếp các bạn từ thấp đến cao nhé.', line: 'Con so đỉnh đầu các bạn với vạch.', low: 'Vẫn còn bạn thấp hơn bạn này.', grow: 'Mỗi người cao lên một cách khác nhau.',
    who: 'Bạn bí mật là ai?', clue: 'Con nghe từng manh mối nhé.', miss: 'Bạn này chưa đúng hết manh mối.',
    print: 'Vân tay nào giống hệt vân tay này?', lines: 'Con nhìn đường ở giữa vân tay nhé.', uniq: 'Vân tay mỗi người một khác.', end: 'Mỗi người một khác, và ai cũng đáng quý!',
  };
  const NEED = { an: ['🍚', 'Ăn'], ngu: ['😴', 'Ngủ'], nuoc: ['💧', 'Uống nước'], tho: ['🌬️', 'Thở'] }, DIF = { toc: ['✂️', 'Kiểu tóc'], cao: ['📏', 'Chiều cao'], mon: ['🍜', 'Món mình thích'], giong: ['🎤', 'Giọng nói'], ao: ['👕', 'Áo mình chọn'] };
  const CSS = `
.GK-f{width:300px;height:290px}.GK-f svg,.GK-s svg{width:100%;height:100%;overflow:visible}.K3-panel.GK-p{padding:14px 30px;position:relative}
.q_giongkhac3 .K3-card.pic .K3-p{width:190px;height:190px}.q_giongkhac3 .K3-card.Q-bin{font-size:26px}.GK-duo{display:flex;gap:34px;align-items:center}
.GK-ctl{display:flex;gap:18px}.GK-ctl button{width:132px;height:100px;border-radius:26px;border:5px solid ${K};background:#ffe27a;box-shadow:0 6px 0 ${K};font-size:54px;line-height:1}
.GK-gr{display:grid;grid-template-columns:repeat(3,178px);gap:18px}.GK-gr button{width:178px;height:178px;border-radius:28px;border:5px solid ${K};background:#fffaf0;padding:6px}.GK-gr svg{width:100%;height:100%}
.q_giongkhac3 .K3-card.kid{min-width:0;width:150px;height:226px;padding:4px;background:repeating-linear-gradient(#fffaf0 0 34px,#e6ddf5 34px 38px)}.kid svg{width:140px;height:204px}
.q_giongkhac3 .K3-slot svg{width:140px;height:204px}.q_giongkhac3 .K3-slot i{background:repeating-linear-gradient(#fffaf0 0 34px,#e6ddf5 34px 38px)}
.GK-ck{display:flex;gap:14px}.GK-ck span{width:120px;height:120px;border:5px solid ${K};border-radius:26px;background:#fffaf0;display:flex;align-items:center;justify-content:center;font-size:66px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe6b8"/><g stroke="${K}" stroke-width="5"><rect x="40" y="180" width="150" height="190" rx="12" fill="#c9f0ff"/><rect x="1100" y="340" width="140" height="170" rx="12" fill="#d9f3c4"/></g><circle cx="115" cy="262" r="36" fill="#ff9fb5"/><path d="M64 366q50-70 102 0z" fill="#ff9fb5"/><path d="M1124 490l46-90 46 90z" fill="#7cc65b"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 100 + 6} 0h88l-44 56z" fill="${['#ff8fa5', '#7fd0ff', '#ffd65c', '#9be07a'][i % 4]}" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M0 650h1280v150H0z" fill="#e8a568"/><path d="M0 650h1280" stroke="${K}" stroke-width="5"/><path d="M0 700h1280M0 750h1280" stroke="#cf8b4e" stroke-width="4"/></svg>`;

  function rounds(c, lv) {
    const F = o => Object.assign({ h: one(HAIR), hc: one([0, 1, 2]), k: Math.random() < .5, a: one(Object.keys(SHIRT)), s: one([0, 1, 2]) }, o), P1 = f => `<div class="GK-f">${pic(face(f))}</div>`;
    const tell = f => [P[f.h], f.k ? P.kinh : P.khong];
    // cùng kiểu tóc, mọi thứ khác đều đổi, để bé chỉ so một điều
    const hairQ = h => () => {
      const A = F({ h, hc: 0, k: false, a: 'xanh', s: 0 }), oth = HAIR.filter(x => x !== h), ops = [{ h, hc: 1, s: 1, a: 'do', k: lv > 1 }, ...some(oth, lv === 1 ? 1 : 2).map((x, i) => ({ h: x, hc: 0, s: i, a: 'xanh', k: false }))];
      const s = G.el('div', 'K3-panel GK-p', P1(A));
      return c.choice({
        key: 'toc-' + h, label: 'Tìm bạn cùng kiểu tóc', scene: s, options: ops.map((f, i) => ({ f, ok: !i, cls: 'pic', html: card(face(f)) })),
        ask: () => c.say(P.hair), explain: async (o, el) => { await c.lit(el, P[o.f.h]); await c.lit(s, P[h]); await c.say(P.hairWhy); }, brief: () => c.lit(s, P[h]), after: () => c.say(P[h]),
      });
    };
    const drawQ = () => {
      const T = F(), start = { h: HAIR.find(x => x !== T.h), hc: T.hc, k: !T.k, a: Object.keys(SHIRT).find(x => x !== T.a), s: T.s }; let f, me;
      const show = () => { me.innerHTML = pic(face(f)); }, reset = () => { f = { ...start }; show(); };
      const nx = (L, v) => L[(L.indexOf(v) + 1) % L.length];
      return c.make({
        key: `ve-${T.h}-${T.k ? 'kinh' : 'khong'}`, label: 'Dựng chân dung giống bạn',
        build(h, api) {
          const row = G.el('div', 'GK-duo'), a = G.el('div', 'K3-panel GK-p', P1(T)), b = G.el('div', 'K3-panel GK-p', '<div class="GK-f"></div>'); me = b.firstChild; b.style.background = '#e9f7ff'; row.append(a, G.el('div', '', '<span style="font-size:70px">➜</span>'), b);
          const ctl = G.el('div', 'GK-ctl');
          [['💇', () => { f.h = nx(HAIR, f.h); }], ['👓', () => { f.k = !f.k; }], ['👕', () => { f.a = nx(Object.keys(SHIRT), f.a); }]].forEach(([t, fn]) => ctl.append(api.on(G.el('button', '', t), () => { fn(); show(); })));
          h.append(row, ctl); reset();
        },
        check: () => (f.h !== T.h ? 'eH' : f.k !== T.k ? 'eK' : f.a !== T.a ? 'eA' : true), reset, wrong: () => { f = { ...T, h: start.h }; show(); },
        solve: async fast => { for (const k of ['h', 'k', 'a']) { f[k] = T[k]; show(); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        ask: r => c.say(r ? P.draw : [P.draw, P.tapit]), explain: async r => c.say(r === 'eH' ? [P.eH, P[T.h]] : P[r]), brief: r => c.say(P[r]), after: () => c.say(P.like),
      });
    };
    const sortQ = () => c.sort({
      key: 'can-khac', label: 'Ai cũng cần, hay mỗi người một khác', bins: [{ id: 'all', html: card('👨‍👩‍👧‍👦', P.all) }, { id: 'diff', html: card('🎨', P.diff) }],
      items: [...some(Object.entries(NEED), 2).map(([, v]) => ({ v, bin: 'all' })), ...some(Object.entries(DIF), lv === 1 ? 2 : 3).map(([, v]) => ({ v, bin: 'diff' }))].map(o => ({ ...o, html: card(...o.v) })),
      ask: () => c.say(P.sort), show: it => c.say(it.v[1]), explain: async (it, b, api) => c.lit(api.el, it.bin === 'all' ? P.allWhy : P.diffWhy),
    });
    const findQ = both => () => {
      const L = both ? [{ h: 'xoan', k: true }, { h: 'xoan', k: true }, { h: 'xoan', k: false }, { h: 'dai', k: true }, { h: 'ngan', k: true }, { h: 'xoan', k: false }] : [{ k: true }, { k: true }, { k: true }, { k: false }, { k: false }, { k: false }];
      const g = G.el('div', 'GK-gr'), T = G.shuffle(L).map(o => { const f = F(o), el = G.el('button', '', pic(face(f))); return { el, f, ok: f.k && (!both || f.h === 'xoan') }; }), lay = () => G.shuffle(T).forEach(t => g.append(t.el)); lay();
      return c.tap({ key: both ? 'tim-hai' : 'tim-kinh', label: both ? 'Tìm bạn tóc xoăn và đeo kính' : 'Tìm bạn đeo kính', scene: g, targets: T, reshuffle: lay, ask: () => c.say(both ? P.both : P.glasses), explain: t => c.lit(t.el, t.f.k ? P.noCurl : P.noGl) });
    };
    const tallQ = n => () => {
      const hs = n === 3 ? [54, 72, 92] : [50, 64, 78, 92], ids = G.shuffle([0, 1, 2, 3]);
      return c.order({
        key: 'cao-' + n, label: `Xếp ${n} bạn từ thấp đến cao`, slots: hs.map(() => ''), slotSize: [150, 214], items: hs.map((h, pos) => ({ pos, cls: 'kid', html: kid(h, ids[pos]) })),
        ask: () => c.say(P.tall), explain: () => c.say([P.low, P.line]), brief: () => c.say(P.low), after: () => c.say(P.grow),
      });
    };
    let was = null;                                         // mức 3 hỏi hai lần: lần sau phải là bạn khác
    const whoQ = () => {
      let T = F(); while (was && T.h === was.h && T.k === was.k) T = F();
      was = T; const o1 = F({ h: T.h, k: !T.k }), o2 = F({ h: HAIR.filter(x => x !== T.h)[one([0, 1])], k: T.k }), s = G.el('div', 'K3-panel GK-p GK-ck', '<span>🕵️</span><span>💇</span><span>👓</span>');
      const clue = async () => { const e = s.querySelectorAll('span'); await c.lit(e[1], P[T.h]); await c.lit(e[2], T.k ? P.kinh : P.khong); };
      return c.choice({
        key: `ai-${T.h}-${T.k ? 'kinh' : 'khong'}`, label: 'Đoán bạn bí mật từ hai manh mối', scene: s, options: [T, o1, o2].map((f, i) => ({ f, ok: !i, cls: 'pic', html: card(face(f)) })),
        ask: async () => { await c.say([P.who, P.clue]); await clue(); }, explain: async (o, el) => { await c.lit(el, o.f.h !== T.h ? P[o.f.h] : o.f.k ? P.kinh : P.khong); await c.say(P.miss); await clue(); }, brief: clue,
      });
    };
    const printQ = k => () => {
      const s = G.el('div', 'K3-panel GK-p', `<div class="GK-f">${pic(print(k))}</div>`);
      return c.choice({
        key: 'van-' + k, label: 'Tìm vân tay giống hệt', scene: s, options: [k, ...PK.filter(x => x !== k)].map(x => ({ x, ok: x === k, cls: 'pic', html: card(print(x)) })),
        ask: () => c.say(P.print), explain: async (o, el) => { await c.lit(el, P.lines); await c.lit(s); }, after: () => c.say(P.uniq),
      });
    };
    const hs = G.shuffle(HAIR), ps = G.shuffle(PK);
    if (lv === 1) return [hairQ(hs[0]), findQ(false), drawQ, tallQ(3), sortQ];
    if (lv === 2) return [hairQ(hs[0]), drawQ, sortQ, printQ(ps[0]), tallQ(4), findQ(false)];
    return [whoQ, printQ(ps[0]), findQ(true), tallQ(4), drawQ, whoQ];
  }

  G.Q.add({
    id: 'giongkhac', fresh: true, area: 'kh', skill: 'kh.connguoi', trains: ['kh.giacquan', 'kh.ghichep'],
    title: 'Bạn Giống, Bạn Khác', icon: '🧒', who: '👧',
    story: (h, s) => `${h} ơi, ${s} ơi! Lớp mình vẽ tranh cả lớp. Giúp mình nhé!`,
    goals: ['Mình xem các bạn giống và khác ở đâu nhé.', 'Mình so tóc, chiều cao và vân tay nhé.', 'Thử thách khó đây! Mình nghe manh mối và tìm bạn nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, lines: () => [...Object.values(P), ...[...Object.values(NEED), ...Object.values(DIF)].map(v => v[1])],
  });
})();


// ===== Nhiệm vụ "Hai Chữ Bắt Tay" (haichu) — ee, oo, ai, oa: hai chữ cái bắt tay thì đọc thành một âm dài =====
(function () {
  G.learn.SKILLS['ph.dai'] = 'Hai chữ một âm dài (ee, oo, ai, oa)';
  const { EN, card, pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);
  const SND = { ee: 'eee', oo: 'ooo', ai: 'aiii', oa: 'ohh' }, S = t => EN(SND[t]);
  const COL = { e: '#8fe07a', o: '#ffb35c', a: '#ff9cc0', i: '#7fc8ff', u: '#c9a8ff' };

  // ---- hình tự vẽ (khung 100x100) ----
  const FEET = [0, 1].map(i => `<g transform="${i ? 'translate(100 0) scale(-1 1)' : ''}"><path d="M14 40Q12 24 26 24q17 0 18 20 0 14-4 24-1 22-13 22-13 0-11-20 1-10-2-30z" fill="#ffcfa3" ${L}/><circle cx="40" cy="22" r="7.5" fill="#ffcfa3" ${L}/><circle cx="28" cy="14" r="5.5" fill="#ffcfa3" ${L}/><circle cx="17" cy="17" r="5" fill="#ffcfa3" ${L}/><circle cx="9" cy="26" r="4.5" fill="#ffcfa3" ${L}/></g>`).join('');
  const GREEN = `<path d="M16 40h68l-6 52H22z" fill="#e9eef5" ${L}/><path d="M12 32h76v14q-6 0-7 12-2 12-9 11-6-1-6-12-1-8-7-8-7 0-8 14 0 16-8 16t-8-18q0-14-8-14-6 0-7 8-1 9-8 1z" fill="#35b34a" ${L}/><ellipse cx="50" cy="30" rx="38" ry="13" fill="#4fd165" ${L}/>`;
  const ZOO = `<path d="M6 94V34h14v60zM80 94V34h14v60z" fill="#c98a5a" ${L}/><path d="M4 36Q50-14 96 36l-10 6Q50 6 14 42z" fill="#7ed957" ${L}/><text x="50" y="58" font-size="34" text-anchor="middle">🦁</text><text x="50" y="93" font-size="34" text-anchor="middle">🐘</text>`;
  const TAIL = `<path d="M70 66Q88 62 84 44 78 28 88 14 100 20 98 42 98 74 72 80z" fill="#ffd23f" ${L}/><path d="M85 34l13-2M85 52l12 5" ${L}/><path d="M26 54h38q12 0 12 14v26H62V80H40v14H26z" fill="#c98a5a" ${L}/><path d="M8 34l2-18 13 9h10l13-9 2 18q4 26-20 26T8 34z" fill="#c98a5a" ${L}/><circle cx="20" cy="38" r="3.5" fill="${K}"/><circle cx="36" cy="38" r="3.5" fill="${K}"/><path d="M22 48q6 5 12 0" fill="none" ${L}/><path d="M52 18h16" stroke="#e8343f" stroke-width="8" stroke-linecap="round"/><path d="M66 7l15 11-15 11z" fill="#e8343f"/>`;
  const NAIL = `<g transform="rotate(28 50 50)"><path d="M43 18h14v58l-7 20-7-20z" fill="#b9c3d2" ${L}/><path d="M26 6h48v13H26z" fill="#dfe6ef" ${L}/><path d="M50 26v44" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  const SOAP = `<rect x="8" y="46" width="78" height="42" rx="18" fill="#ff9cc0" ${L}/><rect x="20" y="56" width="54" height="20" rx="10" fill="#ffc6db" stroke="#e56a98" stroke-width="3"/>${[[30, 30, 13], [56, 22, 17], [82, 34, 11], [74, 8, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9f3ff" ${L}/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#fff"/>`).join('')}`;
  const ROAD = `<rect x="3" y="6" width="94" height="88" rx="10" fill="#a8e0ff" ${L}/><path d="M5 42h90v42q0 8-8 8H13q-8 0-8-8z" fill="#7ed957"/><path d="M42 42h16l26 50H16z" fill="#6b6680" ${L}/><path d="M50 48v8M50 63v10M50 80v10" stroke="#fff" stroke-width="5"/><circle cx="78" cy="22" r="8" fill="#ffd23f"/>`;
  const COT = `<path d="M12 60h76v18H12z" fill="#fff" ${L}/><path d="M16 60q4-14 18-12 34-2 50 12z" fill="#7fc8ff" ${L}/><circle cx="28" cy="50" r="10" fill="#ffd9b8" ${L}/><path d="M8 22v72M92 22v72" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M8 22v72M92 22v72" stroke="#e6b06b" stroke-width="6" stroke-linecap="round"/>${[22, 36, 50, 64, 78].map(x => `<path d="M${x} 34v50" stroke="#c98a5a" stroke-width="4"/>`).join('')}<path d="M8 32h84M8 84h84" stroke="${K}" stroke-width="10"/><path d="M8 32h84M8 84h84" stroke="#e6b06b" stroke-width="5"/>`;

  // từ: [trước, cặp chữ, sau, hình, dễ nhận khi không nghe tên]
  const W = {}; const word = (pre, t, post, art, clear) => { W[pre + t + post] = { w: pre + t + post, pre, t, post, art, clear }; };
  word('b', 'ee', '', '🐝', 1); word('f', 'ee', 't', FEET, 1); word('tr', 'ee', '', '🌳', 1); word('sh', 'ee', 'p', '🐑', 1); word('gr', 'ee', 'n', GREEN);
  word('m', 'oo', 'n', '🌙', 1); word('sp', 'oo', 'n', '🥄', 1); word('b', 'oo', 't', '👢', 1); word('z', 'oo', '', ZOO); word('f', 'oo', 'd', '🍲');
  word('r', 'ai', 'n', '🌧️', 1); word('tr', 'ai', 'n', '🚂', 1); word('sn', 'ai', 'l', '🐌', 1); word('t', 'ai', 'l', TAIL); word('n', 'ai', 'l', NAIL, 1);
  word('b', 'oa', 't', '⛵', 1); word('g', 'oa', 't', '🐐', 1); word('c', 'oa', 't', '🧥', 1); word('s', 'oa', 'p', SOAP, 1); word('r', 'oa', 'd', ROAD, 1);
  const TEAMS = Object.keys(SND), ofT = t => Object.keys(W).filter(w => W[w].t === t);
  // từ âm ngắn: hình và âm giữa
  const SHORT = { ship: ['🚢', 'ih'], cot: [COT, 'aw'], sock: ['🧦', 'aw'], fish: ['🐟', 'ih'], dog: ['🐶', 'aw'], bus: ['🚌', 'uh'], bed: ['🛏️', 'eh'], cat: ['🐱', 'aa'], shell: ['🐚', 'eh'] };
  const art = w => (W[w] ? W[w].art : SHORT[w][0]);
  const TWIN = { sheep: ['ship', 'shoop', 'oo', 'ih'], goat: ['got', 'gait', 'ai', 'aw'], rain: ['ran', 'reen', 'ee', 'aa'], coat: ['cot', 'cait', 'ai', 'aw'], road: ['rod', 'reed', 'ee', 'aw'] };
  const READ3 = [['sheep', 'ship', 'shell'], ['ship', 'sheep', 'shell'], ['coat', 'cot', 'cat'], ['cot', 'coat', 'cat']];
  const STRAY = { ee: ['o', 'i', 'u'], oo: ['a', 'e', 'i'], ai: ['o', 'e', 'u'], oa: ['i', 'e', 'u'] };

  const P = {
    team: 'Hai chữ bắt tay, đọc thành một âm dài.', has: 'Mình nghe âm này trong từ', which: 'Cặp chữ nào đọc là', these: 'Hai chữ này đọc là', but: 'Mình cần cặp chữ đọc là',
    word: 'Từ của mình là', join: 'Con mời hai chữ vào ô trống nhé.', need: 'Mình cần âm dài', not: 'Hai chữ này chưa hợp với từ của mình.', flip: 'Đúng hai chữ rồi, nhưng đứng ngược chỗ.', first: 'Chữ đứng trước là', second: 'Chữ đứng sau là',
    sort: 'Con nghe từ rồi đưa về đúng nhà âm nhé.', house: 'Nhà con chọn đọc là', inside: 'Từ này có âm', listen: 'Con nghe thật kỹ từng từ nhé.',
    tap: 'Con tìm hết các hình có âm', noTap: 'Mình đang tìm âm',
    read: 'Con đọc từ này rồi chọn hình nhé.', pic: 'Hình con chọn là', look: 'Con nhìn hai chữ đang bắt tay nhé.', alone: 'Ở đây chỉ có một chữ, nên đọc ngắn.',
    hear: 'Con nghe rồi chọn từ viết đúng nhé.', card: 'Thẻ con chọn đọc là', long: 'Từ của mình có âm dài',
    now: 'Đây là từ', add: 'Con mời thêm một chữ để thành từ', fix: 'Từ này viết sai rồi. Con sửa lại nhé.', out: 'Con chạm vào chữ để mời bạn ấy ra.',
    tapL: 'Con tìm hết các từ có âm dài nhé.', short: 'Từ này có âm ngắn', end: 'Các bạn chữ bắt tay nhau hết rồi! Con đọc âm dài giỏi lắm!',
  };

  // ---- bạn chữ có tay chân; reach: l / r = tay đang đưa ra bắt ----
  const body = (ch, reach = '') => {
    const arm = (x, d, up, out) => `<g class="up"><path d="${up}" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="${d * 44 + 50}" cy="46" r="6" fill="${COL[ch]}" ${L}/></g><path class="out" d="${out}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
    return `<g class="HC-man ${reach}"><path d="M36 106v16h-9M64 106v16h9" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><g class="la">${arm(20, -1, 'M18 74Q6 68 6 54', 'M18 78H-6')}</g><g class="ra">${arm(80, 1, 'M82 74q12-6 12-20', 'M82 78h24')}</g>
<rect x="16" y="22" width="68" height="86" rx="28" fill="${COL[ch]}" ${L}/><circle cx="38" cy="22" r="11" fill="#fff" ${L}/><circle cx="62" cy="22" r="11" fill="#fff" ${L}/><circle cx="40" cy="24" r="4.5" fill="${K}"/><circle cx="60" cy="24" r="4.5" fill="${K}"/><text x="50" y="93" text-anchor="middle" font-size="68" font-weight="900" fill="${K}">${ch}</text></g>`;
  };
  const man = ch => `<svg viewBox="0 0 100 126">${body(ch)}</svg>`;
  const pair = t => `<svg viewBox="-4 0 208 126">${body(t[0], 'r')}<g transform="translate(100 0)">${body(t[1], 'l')}</g><circle cx="100" cy="78" r="10" fill="#ffd23f" ${L}/></svg>`;
  const house = t => `<svg viewBox="0 0 150 120"><path d="M22 50h106v66H22z" fill="#fff" ${L}/><path d="M8 54L75 6l67 48z" fill="${COL[t[0]]}" ${L}/><text x="75" y="106" text-anchor="middle" font-size="60" font-weight="900" fill="${K}">${t}</text></svg>`;
  const txt = w => (W[w] ? `${W[w].pre}<b>${W[w].t}</b>${W[w].post}` : w);

  const CSS = `
.HC-man .out{display:none}
.HC-man.l .la .out,.HC-man.r .ra .out,.HC-hug .HC-s0 .ra .out,.HC-hug .HC-s1 .la .out{display:block}
.HC-man.l .la .up,.HC-man.r .ra .up,.HC-hug .HC-s0 .ra .up,.HC-hug .HC-s1 .la .up{display:none}
.q_haichu3 svg{overflow:visible}
.q_haichu3 .HC-c.K3-card{width:240px;min-width:0;height:180px;padding:8px}
.HC-c svg{width:100%;height:100%}
.HC-word{display:flex;align-items:flex-end;justify-content:center;gap:8px;position:relative;margin-right:90px}
.HC-l{position:relative;z-index:1;font-size:100px;line-height:126px;font-weight:900;padding:0 4px;color:${K}}
.HC-duo{display:flex;position:relative;border-radius:34px;padding:4px;transition:background .3s,box-shadow .3s}
.HC-duo.HC-hug{background:#fff1a8;box-shadow:0 0 0 7px #ffd23f,0 0 44px 16px #ffe680}
.HC-duo.HC-hug:after{content:"";position:absolute;left:50%;top:58%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#ffd23f;border:4px solid ${K};box-sizing:border-box}
.HC-hug .HC-m{animation:HC-hop .5s 2}
.HC-slot{width:108px;height:130px;box-sizing:border-box;border:6px dashed #6f6390;border-radius:28px;background:rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;margin:0 3px}
.HC-slot:has(.HC-m){border-color:transparent;background:none}
.HC-slot.over,.HC-yard.over{background:#fff1a8}
.HC-m{width:104px;height:126px;padding:0;border:0;background:none;flex:none;touch-action:none;cursor:grab}
.HC-m svg{width:100%;height:100%;pointer-events:none}
.HC-slot .HC-m{margin:0 -3px}
.HC-yard{display:flex;gap:26px;justify-content:center;align-items:center;min-width:480px;min-height:138px;border-radius:40px;background:rgba(255,250,240,.75);border:5px solid ${K};margin-right:90px;padding:2px 20px}
.HC-top{padding:6px 26px;margin-right:90px}
.HC-top .K3-p{width:142px;height:142px}
.HC-top .HC-old{font-size:80px;line-height:1}
.HC-read{font-size:130px;line-height:1.15;padding:10px 60px;margin-right:90px;letter-spacing:4px}
.HC-read b,.HC-gap b,.HC-t b{color:#e2403a}
.HC-gap{font-size:44px;line-height:1}
.HC-t{font-size:62px;letter-spacing:2px}
.q_haichu3 .Q-bin svg{width:180px;height:144px}
.q_haichu3 .Q-bin .Q-got svg{width:28px;height:28px}
.HC-gr{display:grid;grid-template-columns:repeat(3,206px);gap:26px;margin-right:110px}
.HC-gr.two{grid-template-columns:repeat(2,226px)}
.HC-box{height:206px;border-radius:32px;background:#fffaf0;border:6px solid ${K};padding:0;display:flex;align-items:center;justify-content:center}
.HC-box .K3-p{width:150px;height:150px}
.HC-stage{display:flex;align-items:center;justify-content:center;gap:34px;margin-right:90px;height:300px}
.HC-stage .HC-duo{padding:12px 16px}
.HC-stage .HC-m{width:170px;height:212px}
.HC-stage .HC-s0{animation:HC-runL 1s ease-out}
.HC-stage .HC-s1{animation:HC-runR 1s ease-out}
.HC-stage .HC-ex{width:210px;height:210px}
.HC-q{font-size:200px;line-height:1;animation:K3-swap .5s}
@keyframes HC-hop{50%{transform:translateY(-14px)}}
@keyframes HC-runL{from{transform:translateX(-330px)}25%,75%{margin-top:-24px}50%{margin-top:0}}
@keyframes HC-runR{from{transform:translateX(330px)}25%,75%{margin-top:-24px}50%{margin-top:0}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c5ecff"/><g fill="none" stroke-width="26" opacity=".5"><path d="M130 640a510 510 0 0 1 1020 0" stroke="#ff9c9c"/><path d="M156 640a484 484 0 0 1 968 0" stroke="#ffd98a"/><path d="M182 640a458 458 0 0 1 916 0" stroke="#a9e59a"/><path d="M208 640a432 432 0 0 1 864 0" stroke="#a5c8ff"/></g><path d="M0 610Q220 480 480 590t440-20 360 30v200H0z" fill="#a4e08a"/><path d="M0 690q320-80 660-20t620-20v150H0z" fill="#7fcb68"/>${[[70, 200], [1130, 380], [1010, 70], [210, 90]].map(([x, y]) => `<g fill="#fff"><circle cx="${x}" cy="${y}" r="26"/><circle cx="${x + 32}" cy="${y - 12}" r="32"/><circle cx="${x + 68}" cy="${y}" r="24"/></g>`).join('')}${[[40, 740, '#ff9cc0'], [1110, 730, '#ffd23f'], [1210, 660, '#ff9cc0'], [1180, 770, '#fff'], [640, 780, '#ffd23f']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="13" fill="${f}"/><circle cx="${x}" cy="${y}" r="5" fill="#ff9f3f"/>`).join('')}</svg>`;

  function rounds(c, lv) {
    const stack = (...k) => { const e = G.el('div', 'Q-stack'); e.append(...k); return e; };
    const twice = async w => { await c.say(EN(w)); await c.nap(250); await c.say(EN(w)); };

    // 1) hai chữ chạy tới bắt tay; bé nhớ cặp nào đọc âm nào
    const meetQ = (t, ts, teach) => () => {
      const st = G.el('div', 'HC-stage'), idle = () => { st.innerHTML = '<div class="HC-q">👂</div>'; };
      const show = async (x, full) => {
        const w = W[ofT(x)[0]];
        st.innerHTML = `<div class="HC-duo"><div class="HC-s0"><div class="HC-m">${man(x[0])}</div></div><div class="HC-s1"><div class="HC-m">${man(x[1])}</div></div></div>`;
        // chờ chạy tới nơi thật (máy chậm thì hoạt hình trễ hơn đồng hồ)
        await c.guard(Promise.race([G.sleep(2500), Promise.all(st.firstChild.getAnimations({ subtree: true }).map(a => a.finished)).catch(() => {})])); st.firstChild.classList.add('HC-hug'); G.sfx('pop');
        if (full) await c.say(P.team);
        await c.say(S(x)); await c.nap(200);
        st.appendChild(G.el('div', 'HC-ex', pic(w.art))); await c.say(P.has); await c.say(EN(w.w));
      };
      idle();
      return c.choice({
        key: 'cap-' + t, label: `Cặp chữ nào đọc âm ${t}`, scene: st,
        options: ts.map(x => ({ t: x, ok: x === t, cls: 'HC-c', html: pair(x) })),
        ask: async re => { if (!re) { for (const [i, x] of teach.entries()) { await show(x, !i); await c.nap(300); } idle(); } await c.say(P.which); await c.say(S(t)); },
        explain: async o => { await c.say(P.these); await c.say(S(o.t)); await c.say(P.but); await c.say(S(t)); },
        after: () => show(t, true),
      });
    };

    // 2) mời hai chữ vào từ. pre = hai chữ đứng sẵn (sửa từ sai, hoặc thêm bạn cho từ ngắn)
    const joinQ = (w, extra, pre, from) => () => {
      const o = W[w], start = pre || [null, null], bag = [...o.t]; start.forEach(s => { const i = bag.indexOf(s); if (i >= 0) bag.splice(i, 1); });
      const kind = from ? 'them' : pre ? 'sua' : 'ghep', wrongWord = o.pre + start.join('') + o.post;
      let yard, slots, duo, all;
      const at = i => slots[i].firstElementChild, now = () => [0, 1].map(i => (at(i) ? at(i)._s : '')).join(''), hug = () => duo.classList.toggle('HC-hug', !!SND[now()]);
      const put = (e, s) => { const was = s.firstElementChild; if (was === e) return; if (was) { const m = G.el('i'); e.replaceWith(m); s.appendChild(e); m.replaceWith(was); } else s.appendChild(e); };
      const home = () => { all.forEach(e => yard.appendChild(e)); all.forEach(e => { if (e._at != null) slots[e._at].appendChild(e); }); hug(); };
      // đủ hai chữ mà bắt tay được thì đọc âm ngay, để bé tự nghe và so với từ
      const move = (e, t) => {
        if (!t || t === e.parentNode) return;
        t === yard ? yard.appendChild(e) : put(e, t); hug();
        if (t !== yard && SND[now()]) { const b = [...all, G.Q._make.ok, c.main.querySelector('.K3-ear')]; c.lock(b, true); c.say(S(now())).then(() => c.lock(b, false), () => {}); }
      };
      const need = async () => { await c.say(P.need); await c.say(S(o.t)); };
      const solve = async fast => {
        all.forEach(e => yard.appendChild(e)); hug();
        for (const i of [0, 1]) { put(all.find(e => e._s === o.t[i] && e.parentNode === yard), slots[i]); if (!fast) { G.sfx('pop'); await c.nap(500); } }
        hug(); if (!fast) { await c.say(S(o.t)); await c.say(EN(w)); }
      };
      return c.make({
        key: `${kind}-${w}` + (kind === 'sua' ? '-' + start.join('') : ''), label: kind === 'them' ? `Thêm một chữ: ${from} thành ${w}` : kind === 'sua' ? `Sửa ${wrongWord} thành ${w}` : `Ghép ${o.t} vào từ ${w}`,
        build(host, api) {
          duo = G.el('div', 'HC-duo'); slots = [0, 1].map(i => G.el('div', 'HC-slot HC-s' + i)); duo.append(...slots);
          const line = G.el('div', 'HC-word'), lt = s => [...s].forEach(x => line.appendChild(G.el('span', 'HC-l', x))); lt(o.pre); line.appendChild(duo); lt(o.post);
          yard = G.el('div', 'HC-yard');
          const mk = (s, i) => { const e = G.el('button', 'HC-m', man(s)); e._s = s; e._at = i; return api.drag(e, { targets: () => [...slots, yard], drop: t => move(e, t), tap: () => { if (e.parentNode !== yard) move(e, yard); else { const s0 = slots.find(x => !x.firstElementChild); if (s0) move(e, s0); else c.retrigger(e, 'bad'); } } }); };
          all = [...start.flatMap((s, i) => (s ? [mk(s, i)] : [])), ...G.shuffle([...bag, ...extra]).map(s => mk(s, null))];
          host.append(G.el('div', 'K3-panel HC-top', (from ? `<span class="HC-old">${from}</span><span>➜</span>` : '') + card(o.art)), line, yard); home();
        },
        ready: () => now().length === 2 && now() !== start.join(''),
        check: () => now() === o.t || { now: now() },
        reset: home, solve,
        wrong: () => { all.forEach(e => yard.appendChild(e)); put(all.find(e => e._s === extra[0]), slots[1]); put(all.find(e => e._s === o.t[0] && e.parentNode === yard), slots[0]); hug(); },
        ask: async re => {
          if (from) { await c.say(P.now); await c.say(EN(from)); await c.say(P.add); await twice(w); return; }
          if (pre) await c.say(P.fix); else await c.say(P.join);
          await c.say(P.word); await twice(w); if (pre && !re) await c.say(P.out);
        },
        explain: async r => {
          if (r.now === o.t[1] + o.t[0]) { await c.say(P.flip); await c.lit(slots[0], P.first); await c.say(EN('letter ' + o.t[0].toUpperCase())); return; }
          if (SND[r.now]) { await c.lit(slots, P.these); await c.say(S(r.now)); } else await c.lit(slots, P.not);
          await c.say(P.word); await c.say(EN(w)); await need();
        },
        brief: async () => { await need(); await c.say(P.first); await c.say(EN('letter ' + o.t[0].toUpperCase())); await c.say(P.second); await c.say(EN('letter ' + o.t[1].toUpperCase())); },
        after: async () => { hug(); await c.say(P.team); await c.say(S(o.t)); await c.say(EN(w)); },
      });
    };

    // 3) chia từ về nhà âm
    const sortQ = ts => () => {
      const first = ts.flatMap(t => some(ofT(t), 2).map(w => ({ w, bin: t })));
      return c.sort({
        key: 'nha-' + ts.join('-'), label: 'Đưa từ về nhà âm ' + ts.join(', '), bins: ts.map(t => ({ id: t, html: house(t) })),
        items: some(first, 5).map(x => ({ ...x, html: card(art(x.w), `<span class="HC-gap">${W[x.w].pre}<b>__</b>${W[x.w].post}</span>`) })),
        ask: () => c.say(P.sort), show: it => c.say(EN(it.w)),
        explain: async (it, bin) => { await c.say(P.house); await c.say(S(bin.id)); await c.say(P.word); await c.say(EN(it.w)); await c.say(P.inside); await c.say(S(it.bin)); },
        brief: async it => { await c.say(P.inside); await c.say(S(it.bin)); },
        placed: async (it, api) => { api.el.querySelector('b').textContent = it.bin; api.el.style.visibility = ''; await c.lit(api.el, [S(it.bin), EN(it.w)]); api.el.style.visibility = 'hidden'; },
      });
    };

    // 4) tìm mọi hình có âm: đọc tên từng hình trước, bé chỉ cần nghe
    const tapQ = (o, good, bad) => () => {
      const box = G.el('div', 'HC-gr' + (good.length + bad.length < 5 ? ' two' : ''));
      const T = G.shuffle([...good, ...bad]).map(w => { const el = G.el('button', 'HC-box', card(art(w))); box.appendChild(el); return { el, w, ok: good.includes(w) }; });
      const names = async () => { for (const t of T) if (!t.got) { await c.lit(t.el, EN(t.w)); await c.nap(120); } };
      return c.tap({
        key: o.key, label: o.label, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)),
        ask: async re => { if (!re) await c.say(P.listen); await names(); await o.ask(); },
        explain: async t => { await c.lit(t.el, EN(t.w)); if (W[t.w]) { await c.say(P.inside); await c.say(S(W[t.w].t)); } else { await c.say(P.short); await c.say(EN(SHORT[t.w][1])); } if (o.t) { await c.say(P.noTap); await c.say(S(o.t)); } },
        found: t => c.say([S(W[t.w].t), EN(t.w)]),
      });
    };
    const teamTap = (t, n, m) => tapQ({ t, key: 'tim-' + t, label: `Tìm hình có âm ${t}`, ask: async () => { await c.say(P.tap); await c.say(S(t)); } }, some(ofT(t), n), some(Object.keys(W).filter(w => W[w].t !== t), m));
    const longTap = () => tapQ({ key: 'tim-dai', label: 'Nghe và tìm từ có âm dài', ask: () => c.say(P.tapL) }, some(['sheep', 'goat', 'coat', 'rain', 'moon', 'boat', 'tail'], 3), ['ship', ...some(['cot', 'sock', 'fish', 'dog', 'bus', 'bed'], 2)]);

    // 5) đọc từ viết, chọn hình
    const readQ = (w, others) => () => {
      const say = async x => { await c.say(P.inside); await c.say(W[x] ? S(W[x].t) : EN(SHORT[x][1])); };
      return c.choice({
        key: 'doc-' + w, label: `Đọc từ ${w}, chọn hình`, scene: G.el('div', 'K3-panel HC-read', `<span>${txt(w)}</span>`),
        options: [w, ...others].map(x => ({ x, ok: x === w, cls: 'pic', html: card(art(x)) })),
        ask: () => c.say(P.read),
        explain: async o => { await c.say(P.pic); await c.say(EN(o.x)); await c.lit(c.main.querySelector('.HC-read'), W[w] ? P.look : P.alone); await say(w); },
        brief: () => say(w),
        after: () => c.say(EN(w)),
      });
    };

    // 6) nghe từ, chọn chữ viết đúng: ngắn, dài, hoặc nhầm cặp
    const hearQ = w => () => {
      const [sh, odd, ot, v] = TWIN[w];
      return c.choice({
        key: 'nghe-' + w, label: `Nghe ${w}, chọn chữ (khác ${sh})`, scene: G.el('div', 'K3-panel HC-top', card(art(w))),
        options: [{ x: w, ok: true, html: txt(w) }, { x: sh, html: sh }, { x: odd, ot, html: odd.replace(ot, `<b>${ot}</b>`) }].map(o => ({ ...o, html: `<span class="HC-t">${o.html}</span>` })),
        ask: async () => { await c.say(P.hear); await twice(w); },
        explain: async o => { if (o.ot) { await c.say(P.these); await c.say(S(o.ot)); } else { await c.say(P.card); await c.say(EN(sh)); await c.say(P.alone); await c.say(EN(v)); } await c.say(P.long); await c.say(S(W[w].t)); },
        brief: async () => { await c.say(P.long); await c.say(S(W[w].t)); },
        after: async () => { await c.say(EN(sh)); await c.nap(250); await c.say(EN(w)); },
      });
    };

    const strays = (t, n) => some(STRAY[t], n), clear = t => ofT(t).filter(w => W[w].clear);
    if (lv === 1) {
      const [p, q] = G.shuffle(['ee', 'oo']);
      return [meetQ(p, ['ee', 'oo'], [p, q]), joinQ(one(ofT(p)), strays(p, 1)), meetQ(q, ['ee', 'oo'], [q]), joinQ(one(ofT(q)), strays(q, 1)), teamTap(one([p, q]), 2, 2)];
    }
    if (lv === 2) {
      const [p, q] = G.shuffle(['ai', 'oa']), r = one(['ee', 'oo']), ts = G.shuffle(TEAMS), [a, b, d] = ts.map(t => one(clear(t)));
      return [meetQ(p, ['ai', 'oa', r], [q, p]), joinQ(one(ofT(p)), strays(p, 2)), joinQ(one(ofT(q)), strays(q, 2)), sortQ(['ai', 'oa', r]), teamTap(one(TEAMS), 3, 3), readQ(a, [b, d])];
    }
    const [h, k] = some(Object.keys(TWIN), 2), add = one(['goat', 'coat', 'rain', 'road'].filter(w => w !== h)), used = [h, k, add];
    const rev = one([...ofT('ai'), ...ofT('oa')].filter(w => !used.includes(w))), mix = one(Object.keys(W).filter(w => !used.includes(w) && w !== rev && W[w].t !== W[rev].t)), mt = W[mix].t, bad = one(TEAMS.filter(t => t !== mt && !(mix === 'feet' && t === 'oo')));
    return [
      hearQ(h), joinQ(add, strays(W[add].t, 2), [W[add].t[0], null], TWIN[add][0]), joinQ(rev, strays(W[rev].t, 1), [W[rev].t[1], W[rev].t[0]]),
      (([w, ...o]) => readQ(w, o))(one(READ3)), longTap(), joinQ(mix, strays(mt, 1), [...bad]),
    ];
  }

  G.Q.add({
    id: 'haichu', area: 'phonics', skill: 'ph.dai', trains: ['ph.ghep', 'ph.doi'], fresh: true,
    title: 'Hai Chữ Bắt Tay', icon: '🤝', who: '🐻',
    story: (h, s) => `${h} ơi, ${s} ơi! Các bạn chữ muốn bắt tay nhau. Giúp mình nhé!`,
    goals: ['Mình xem hai chữ bắt tay thì đọc thế nào nhé.', 'Mình tìm bạn bắt tay cho các chữ nhé.', 'Thử thách khó đây! Mình phân biệt âm ngắn và âm dài nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...TEAMS.map(S), ...['aa', 'eh', 'ih', 'aw', 'uh', 'letter A', 'letter E', 'letter I', 'letter O', ...Object.keys(W), ...Object.keys(SHORT), ...Object.values(TWIN).map(t => t[0])].map(EN)],
  });
})();


// ===== Nhiệm vụ "Thám Tử Hình" (hinh) — hình phẳng, đếm cạnh góc, hình giả, hình khối, ghép hình =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`;
  const cap = s => s[0].toUpperCase() + s.slice(1), one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);

  // ---- hình phẳng ----
  const NAME = { tron: 'hình tròn', tam: 'hình tam giác', vuong: 'hình vuông', nhat: 'hình chữ nhật' };
  const TINT = { tron: '#ff8fa8', tam: '#ffd23f', vuong: '#6ec6ff', nhat: '#8fdc7a' };
  const FACT = { tron: 'Hình tròn cong đều, không có góc nào.', tam: 'Hình tam giác có ba cạnh thẳng và ba góc.', vuong: 'Hình vuông có bốn góc vuông, bốn cạnh bằng nhau.', nhat: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.' };
  const flat = (s, w, h, col = TINT[s]) => s === 'tron' ? `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 3}" ry="${h / 2 - 3}" fill="${col}" ${S}/>` : s === 'tam' ? `<path d="M${w / 2} 4L${w - 4} ${h - 4}H4Z" fill="${col}" ${S}/>` : `<rect x="3" y="3" width="${w - 6}" height="${h - 6}" fill="${col}" ${S}/>`;
  const F = (s, col) => s === 'nhat' ? `<g transform="translate(2 22)">${flat(s, 96, 56, col)}</g>` : s === 'tam' ? `<g transform="translate(2 8)">${flat(s, 96, 84, col)}</g>` : `<g transform="translate(8 8)">${flat(s, 84, 84, col)}</g>`;
  // đa giác: mỗi cạnh (.e) và góc (.v) sáng riêng được khi đếm
  const poly = (pts, col = '#ffc46b') => { const p = pts.trim().split(' ').map(a => a.split(',')); return `<path d="M${p.map(a => a.join(' ')).join('L')}Z" fill="${col}" ${S}/>${p.map((a, i) => `<path class="e" d="M${a.join(' ')}L${p[(i + 1) % p.length].join(' ')}"/>`).join('')}${p.map(a => `<circle class="v" cx="${a[0]}" cy="${a[1]}" r="8"/>`).join('')}`; };
  const TRI = ['50,12 92,84 8,84', '8,16 92,16 50,88', '4,62 96,62 60,40', '40,6 62,6 52,96', '14,10 14,88 88,88', '10,22 92,50 22,90', '90,10 90,86 12,54'];
  const SQ = ['16,16 84,16 84,84 16,84', '50,4 96,50 50,96 4,50', '32,8 92,32 68,92 8,68', '28,28 72,28 72,72 28,72'];
  const path = (d, col = 'none') => `<path d="${d}" fill="${col}" ${S} stroke-linecap="round"/>`;
  const FAKE = {
    tam: [['ho', path('M44 20L10 84H90L60 26', 'none')], ['ho', path('M40 86H10L50 14L90 86H66')], ['cong', path('M50 10L92 74Q50 104 8 74Z', '#ffc46b')], ['cong', path('M50 10Q56 60 94 86H6Q44 60 50 10Z', '#ffc46b')], ['bon', poly('34,18 66,18 94,84 6,84')], ['bon', poly('50,8 82,46 50,94 18,46')], ['bon', poly('12,24 88,14 78,84 24,70')]],
    vuong: [['ho', path('M56 16H16V84H84V16H78')], ['ho', path('M84 40V16H16V84H84V66')], ['dai', poly('6,30 94,30 94,72 6,72')], ['dai', poly('34,4 66,4 66,96 34,96')], ['bep', poly('50,24 96,50 50,76 4,50')], ['bep', poly('30,22 98,22 70,80 2,80')], ['cong', path('M16 16H84V84Q50 58 16 84Z', '#ffc46b')]],
  };
  const WHY = { ho: 'Hình này bị hở một chỗ. Các cạnh phải nối kín nhau.', cong: 'Hình này có cạnh bị cong. Cạnh phải thẳng cơ.', bon: 'Con đếm xem, hình này có tới bốn cạnh.', dai: 'Hình này có cạnh dài, cạnh ngắn. Chưa bằng nhau.', bep: 'Hình này bị nghiêng bẹp đi. Góc của nó không vuông.' };
  const STILL = { tam: 'Dẹt hay xoay ngược, ba cạnh thẳng vẫn là tam giác.', vuong: 'To, nhỏ hay xoay nghiêng, hình vuông vẫn là hình vuông.' };
  const MANY = { tam: [3, 'tam giác', TRI[5]], thang: [4, 'hình thang', '30,18 70,18 95,82 5,82'], nhat: [4, 'chữ nhật xoay', '16,34 80,8 94,44 30,70'], nha: [5, 'hình ngôi nhà', '50,6 90,42 90,92 10,92 10,42'], ngu: [5, 'ngũ giác', '50,6 94,38 77,90 23,90 6,38'], luc: [6, 'lục giác', '28,10 72,10 96,50 72,90 28,90 4,50'] };

  // ---- tranh ghép từ hình (mức 1): [hình, x, y, rộng, cao, màu] ----
  const ART = {
    nha: [['tam', 165, 40, 300, 138, '#ff7a6b'], ['vuong', 195, 176, 240, 240, '#ffe3b0'], ['vuong', 214, 194, 80, 80, '#8fd8ff'], ['tron', 332, 192, 84, 84, '#8fd8ff'], ['nhat', 272, 288, 80, 128, '#b9794a'], ['tron', 520, 14, 106, 106, '#ffd23f'], ['nhat', 62, 292, 76, 124, '#a9643a'], ['tam', 14, 120, 172, 176, '#58b84a'], ['tron', 500, 210, 92, 92, '#ff8fc0'], ['nhat', 470, 338, 156, 78, '#c98a5a']],
    robot: [['tam', 255, 0, 130, 84, '#ff7a6b'], ['vuong', 263, 82, 114, 114, '#b9e4ff'], ['vuong', 230, 194, 180, 180, '#8fb6ff'], ['tron', 276, 240, 88, 88, '#ffd23f'], ['nhat', 98, 214, 134, 78, '#c7b5ff'], ['nhat', 408, 214, 134, 78, '#c7b5ff'], ['tron', 16, 212, 82, 82, '#ff9f6b'], ['tron', 542, 212, 82, 82, '#ff9f6b'], ['tron', 236, 356, 80, 80, '#8d80ab'], ['tron', 324, 356, 80, 80, '#8d80ab'], ['tam', 50, 30, 120, 104, '#8fdc7a'], ['tam', 470, 30, 120, 104, '#8fdc7a']],
    tau: [['tam', 40, 74, 200, 96, '#ff7a6b'], ['vuong', 60, 168, 160, 160, '#ffb35c'], ['tron', 100, 200, 80, 80, '#d6f3ff'], ['nhat', 302, 96, 76, 136, '#8d80ab'], ['nhat', 218, 228, 192, 100, '#6ec6ff'], ['vuong', 450, 168, 160, 160, '#8fdc7a'], ['tam', 450, 74, 160, 96, '#ffd23f'], ['tron', 82, 320, 92, 92, '#6b5a8c'], ['tron', 270, 320, 92, 92, '#6b5a8c'], ['tron', 484, 320, 92, 92, '#6b5a8c'], ['tron', 376, 8, 84, 84, '#f3eefc']],
  };
  const extra = { nha: '', robot: `<g fill="${K}"><circle cx="298" cy="130" r="9"/><circle cx="342" cy="130" r="9"/></g><path d="M296 160q24 18 48 0" fill="none" ${S}/>`, tau: `<path d="M410 300h42" stroke="${K}" stroke-width="10"/>` };
  // đồ thật phẳng
  const THING = {
    tron: [F('tron', '#fff') + `<path d="M50 24V50L68 60" fill="none" ${S} stroke-linecap="round"/><g fill="${K}"><circle cx="50" cy="17" r="3"/><circle cx="83" cy="50" r="3"/><circle cx="50" cy="83" r="3"/><circle cx="17" cy="50" r="3"/></g>`, F('tron', '#6b5a8c') + `<circle cx="50" cy="50" r="24" fill="#e8e2f4" ${S}/><path d="M50 26V74M26 50H74" ${S}/>`, F('tron', '#ff8fc0') + `<circle cx="50" cy="50" r="29" fill="none" stroke="#fff" stroke-width="4"/>${[[41, 41], [59, 41], [41, 59], [59, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${K}"/>`).join('')}`],
    vuong: [F('vuong', '#8fd8ff') + `<path d="M50 12V88M12 50H88" stroke="#fff" stroke-width="9"/><path d="M50 12V88M12 50H88" ${S}/>`, F('vuong', '#ff7a6b') + '<path d="M50 13V87M13 50H87" stroke="#ffd23f" stroke-width="13"/><circle cx="50" cy="50" r="12" fill="#fff3a8" stroke="#2b2140" stroke-width="4"/>', F('vuong', '#fff') + [0, 2, 5, 7, 8, 10, 13, 15].map(i => `<rect x="${14 + i % 4 * 18}" y="${14 + (i >> 2) * 18}" width="18" height="18" fill="#8d80ab"/>`).join('')],
    tam: [F('tam', '#ffd23f') + `<path d="M50 38V62" stroke="${K}" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="76" r="5.500" fill="${K}"/>`, F('tam', '#ff9f6b') + `<path d="M50 40L66 90H34Z" fill="#7a3d2a" ${S}/>`, `<path d="M14 4V98" stroke="#a9643a" stroke-width="8" stroke-linecap="round"/><path d="M16 10L94 40L16 70Z" fill="#ff7a9c" ${S}/>`],
  };

  // ---- hình khối ----
  const solid = {
    cau: (c = '#ff8a5c', x = '') => `<circle cx="50" cy="50" r="42" fill="${c}" ${S}/>${x}<path d="M84 62A38 38 0 0 1 30 83A46 46 0 0 0 84 62Z" fill="${K}" opacity=".22"/><ellipse cx="35" cy="30" rx="11" ry="7" fill="#fff" opacity=".75" transform="rotate(-35 35 30)"/>`,
    lap: (c = '#6ec6ff', x = '') => `<path d="M8 32L30 10H92L70 32Z" fill="${c}" ${S}/><path d="M8 32L30 10H92L70 32Z" fill="#fff" opacity=".45"/><path d="M70 32L92 10V72L70 94Z" fill="${c}" ${S}/><path d="M70 32L92 10V72L70 94Z" fill="${K}" opacity=".22"/><rect x="8" y="32" width="62" height="62" fill="${c}" ${S}/>${x}`,
    tru: (c = '#8fdc7a', x = '') => `<path d="M20 20V82A30 11 0 0 0 80 82V20Z" fill="${c}" ${S}/>${x}<path d="M66 28V91Q78 88 78 82V24Z" fill="${K}" opacity=".18"/><ellipse cx="50" cy="19" rx="30" ry="11" fill="${c}" ${S}/><ellipse cx="50" cy="19" rx="28" ry="9" fill="#fff" opacity=".5"/>`,
    non: (c = '#ffc93f', x = '') => `<path d="M50 6L88 80A38 13 0 0 1 12 80Z" fill="${c}" ${S}/>${x}<path d="M50 9L86 80Q80 88 64 91Z" fill="${K}" opacity=".18"/>`,
    hop: (c = '#c7a5ff') => `<path d="M4 50L22 32H98L80 50Z" fill="${c}" ${S}/><path d="M4 50L22 32H98L80 50Z" fill="#fff" opacity=".45"/><path d="M80 50L98 32V66L80 84Z" fill="${c}" ${S}/><path d="M80 50L98 32V66L80 84Z" fill="${K}" opacity=".22"/><rect x="4" y="50" width="76" height="34" fill="${c}" ${S}/>`,
  };
  const dot = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;
  const REAL = {
    cau: [solid.cau('#ff9a3d', `<path d="M8 50H92M50 8V92M20 20Q48 50 20 80M80 20Q52 50 80 80" fill="none" stroke="${K}" stroke-width="3"/>`), solid.cau('#5ab8f0', `<path d="M20 26Q40 14 48 28Q50 44 36 48Q22 46 16 36ZM58 46Q78 40 84 56Q76 78 62 76Q52 62 58 46Z" fill="#6ccb5a"/>`), solid.cau('#fff', '<path d="M10 40Q50 62 90 40L91 56Q50 80 9 56Z" fill="#ff7a9c"/>')],
    lap: [solid.lap('#fff', [[24, 48], [54, 48], [39, 63], [24, 78], [54, 78]].map(a => dot(...a)).join('') + dot(50, 21, 4)), solid.lap('#ffd23f', `<rect x="8" y="32" width="21" height="21" fill="#ff7a6b"/><rect x="29" y="53" width="21" height="21" fill="#6ec6ff"/><rect x="49" y="32" width="21" height="21" fill="#8fdc7a"/><rect x="8" y="73" width="21" height="21" fill="#fff"/><path d="M29 32V94M49.500 32V94M8 53H70M8 73.500H70" stroke="${K}" stroke-width="3"/><rect x="8" y="32" width="62" height="62" fill="none" ${S}/>`)],
    tru: [solid.tru('#ff6b6b', '<path d="M22 40Q50 58 78 40V62Q50 80 22 62Z" fill="#fff"/><circle cx="46" cy="58" r="8" fill="#ffd23f"/>'), solid.tru('#ffb35c', `<path d="M21 34L33 88L45 41L57 92L69 38L79 80" fill="none" stroke="#fff" stroke-width="4"/>`), solid.tru('#f4f0ff', '<path d="M20 60Q50 78 80 60" fill="none" stroke="#c9bfe0" stroke-width="3" stroke-dasharray="5 5"/>') + `<ellipse cx="50" cy="19" rx="11" ry="4.500" fill="#a9643a" stroke="${K}" stroke-width="3"/>`],
    non: [solid.non('#ff8fc0', '<g fill="#fff"><circle cx="48" cy="40" r="5"/><circle cx="38" cy="66" r="6"/><circle cx="60" cy="68" r="6"/></g>') + `<circle cx="50" cy="9" r="8" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`, solid.non('#ff8a3d', '<path d="M38 32Q50 38 62 32L70 47Q50 56 30 47ZM24 60Q50 72 76 60L82 72Q50 88 18 72Z" fill="#fff"/>')],
  };
  const SN = { cau: 'khối cầu', lap: 'khối lập phương', tru: 'khối trụ', non: 'khối nón' };
  const SF = { cau: 'Khối cầu tròn như quả bóng, lăn về mọi phía.', lap: 'Khối lập phương như viên xúc xắc, mặt nào cũng vuông.', tru: 'Khối trụ như lon nước, hai đầu là hai mặt tròn.', non: 'Khối nón có một đầu nhọn và một mặt tròn.' };
  const CLUE = { cau: ['Mình lăn được về mọi phía.', 'Mình không có mặt phẳng nào.'], lap: ['Mình đứng rất vững, không lăn được.', 'Mặt nào của mình cũng là hình vuông.'], tru: ['Mình nằm thì lăn được, dựng lên thì đứng vững.', 'Hai đầu của mình là hai mặt tròn phẳng.'], non: ['Mình đứng được trên một mặt tròn phẳng.', 'Đầu kia của mình thì nhọn.'] };
  const FOOT = { lap: 'Khối lập phương in ra dấu hình vuông.', tru: 'Khối trụ đứng thì in ra dấu hình tròn.', non: 'Khối nón đứng thì in ra dấu hình tròn.', hop: 'Khối hộp này in ra dấu hình chữ nhật.' };
  const PRINT = [['vuong', 'lap', ['tru', 'non']], ['tron', 'tru', ['lap', 'hop']], ['tron', 'non', ['lap', 'hop']], ['nhat', 'hop', ['lap', 'tru']]];
  // hai mảnh ghép: [kết quả, đáp án nhiễu, mảnh trái, mảnh phải, tên]; mỗi mảnh vẽ trong khung ghép 200x200, trượt ra ngoài khi chưa ghép
  const half = d => `<path d="${d}" fill="#ffc46b" ${S}/>`;
  const JOIN = { 'nua-tron': ['tron', ['vuong', 'tam'], half('M100 20A80 80 0 0 0 100 180Z'), half('M100 20A80 80 0 0 1 100 180Z'), 'Hai nửa tròn'], 'hai-tam': ['vuong', ['tron', 'nhat'], half('M25 25V175H175Z'), half('M25 25H175V175Z'), 'Hai tam giác'], 'hai-vuong': ['nhat', ['vuong', 'tron'], half('M10 55H100V145H10Z'), half('M100 55H190V145H100Z'), 'Hai hình vuông'], 'hai-nhat': ['vuong', ['tron', 'tam'], half('M20 20H100V180H20Z'), half('M100 20H180V180H100Z'), 'Hai chữ nhật'] };

  const P = {
    more: 'Còn nữa đấy, con tìm tiếp nhé.', found: 'Tìm được hết rồi! Mắt thám tử tinh quá!',
    lock: 'Con đặt mỗi mảnh vào đúng ổ khoá của nó để mở két nhé.', opened: 'Két mở rồi! Có viên ngọc sáng lấp lánh!',
    things: 'Món đồ này có dạng hình gì? Con bỏ vào đúng rổ nhé.', like: 'Món đồ này có giống như vậy không?', trace: 'Con lấy ngón tay vẽ theo viền của nó nhé.',
    peek: 'Có hình gì đang trốn sau bụi cây thế nhỉ?', seeTop: 'Con nhìn phần ló ra khỏi bụi cây nhé.',
    top_tron: 'Phần ló ra cong tròn, không có góc.', top_tam: 'Phần ló ra có một góc nhọn ở trên.', top_vuong: 'Phần ló ra có cạnh thẳng và hai góc vuông.',
    fake_tam: 'Có hình giả trà trộn! Con tìm hết các tam giác thật nhé.', fake_vuong: 'Có hình giả trà trộn! Con tìm hết các hình vuông thật nhé.',
    canh: 'Hình này có mấy cạnh?', goc: 'Hình này có mấy góc?', count: 'Mình đếm từng cái một nhé.', same: 'Con thấy không, số cạnh bằng số góc.',
    sides: 'Con đếm cạnh của từng hình, rồi bỏ vào đúng rổ nhé.', s3: 'Hình này có ba cạnh thẳng.', s4: 'Hình này có bốn cạnh thẳng.', s0: 'Hình này cong, không có cạnh thẳng nào.',
    b_tam: 'Con chạm vào đinh để căng dây thành một hình tam giác nhé.', b_vuong: 'Con chạm vào đinh để căng dây thành một hình vuông nhé.',
    n_tam: 'Tam giác có ba góc, nên cần đúng ba cái đinh.', n_vuong: 'Hình vuông có bốn góc, nên cần đúng bốn cái đinh.',
    line: 'Ba cái đinh này thẳng hàng, nên dây chưa thành tam giác.', long: 'Góc vuông rồi, nhưng cạnh dài, cạnh ngắn chưa bằng nhau.', skew: 'Có góc chưa vuông như góc quyển vở.',
    solids: 'Món đồ này là khối gì? Con bỏ vào đúng rổ nhé.', who: 'Đố con, mình là khối nào?', again: 'Con nghe lại manh mối này nhé.',
    foot: 'Khối nào đã đứng ở đây và để lại dấu này?', join: 'Hai mảnh này ghép sát lại thì thành hình gì?', slide: 'Con xem hai mảnh trượt lại gần nhau nhé.',
    t_tam: 'Con chạm để xoay hai mảnh, ghép thành một tam giác lớn nhé.', t_vuong: 'Con chạm để xoay bốn mảnh, ghép thành một hình vuông lớn nhé.', turn: 'Mảnh này quay chưa đúng chiều.', ghost: 'Mình vẽ đường chấm cho con nhìn theo nhé.',
    pat: 'Các hình xếp hàng theo quy luật. Hình nào đang trốn ở chỗ dấu hỏi?', group: 'Con nhìn ba hình đầu nhé. Nhóm này cứ lặp lại.', next: 'Hết nhóm này thì lại bắt đầu nhóm mới.',
    end: 'Phá án thành công! Con là thám tử hình siêu giỏi!',
  };
  const findL = s => s === 'nhat' ? 'Con tìm hết hình chữ nhật, hai cạnh dài, hai cạnh ngắn nhé.' : `Con tìm hết ${NAME[s]} trong bức tranh nhé.`;
  const isL = s => `Đây là ${NAME[s]}.`, holeL = s => `Ổ khoá này cần ${NAME[s]}.`, binL = s => `Rổ con chọn là ${NAME[s] || SN[s]}.`, footL = s => `Trên cát có dấu ${NAME[s]}.`, madeL = s => `Ghép lại thành ${NAME[s]}.`, patL = s => `Chỗ dấu hỏi là ${NAME[s]}.`, chose = n => `Con chọn ${N[n]}.`, hasL = (n, w) => `Hình này có ${N[n]} ${w === 'goc' ? 'góc' : 'cạnh'}.`;

  const CSS = `
.q_hinh3 .K3-card.pic .K3-p{width:150px;height:150px}
.q_hinh3 .e{fill:none;stroke:none}.q_hinh3 .e.on{stroke:#ff3d6e;stroke-width:9;stroke-linecap:round}
.q_hinh3 .v{fill:none}.q_hinh3 .v.on{fill:#ff3d6e;stroke:#fff;stroke-width:3}
.q_hinh3 .Q-hit.g-locked{opacity:1;filter:none}
.HI-art{position:relative;width:640px;height:440px;border-radius:30px;border:6px solid ${K};background:linear-gradient(#cdeeff 0 82%,#a6dd8a 82%);transition:transform .5s;margin-right:60px}
.HI-art.flip{transform:scaleX(-1)}
.HI-art>svg{position:absolute;inset:0;pointer-events:none}
.HI-part{position:absolute;pointer-events:none}
.HI-part svg{display:block;overflow:visible}.HI-part svg *{pointer-events:auto}
.q_hinh3 .HI-part.found,.q_hinh3 .HI-part.found svg *{outline:0;pointer-events:none}
.HI-part.found svg{filter:drop-shadow(0 0 5px #fff) drop-shadow(0 0 9px #2fae1a) drop-shadow(0 0 5px #2fae1a)}
.HI-part.found:after{content:"✅";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:40px}
.q_hinh3 .HI-part.glow{box-shadow:none;animation:none}.HI-part.glow svg{animation:HI-g .8s infinite alternate}
@keyframes HI-g{to{filter:drop-shadow(0 0 6px #ff3d6e) drop-shadow(0 0 14px #ff3d6e)}}
.q_hinh3 .HI-part.Q-lit,.q_hinh3 .HI-tile.Q-lit{background:none!important;transform:scale(1.05);filter:drop-shadow(0 0 10px #ff3d6e);z-index:5}
.HI-safe{background:#8c9bb8;border:7px solid ${K};border-radius:36px;padding:22px 34px;display:flex;gap:24px;box-shadow:inset 0 0 0 9px #b4c0d6}
.HI-hole{width:150px;height:150px;border-radius:26px;position:relative;background:#6b7a99;border:5px solid ${K}}
.HI-hole>svg{position:absolute;inset:9px;width:122px;height:122px}.HI-hole.over{background:#ffe680}
.HI-tray{min-height:134px;display:flex;gap:26px}
.HI-pc{width:122px;height:122px;background:none;border:0;padding:0;position:relative;z-index:20}.HI-pc svg{width:100%;height:100%;display:block;overflow:visible}
.HI-hole .HI-pc{position:absolute;left:9px;top:9px}
.HI-gem{font-size:150px;animation:K3-swap .6s}
.HI-bush{position:relative;width:560px;height:420px;overflow:hidden}
.HI-bush .h{position:absolute;left:180px;top:80px;width:200px;height:200px;transition:transform .7s}.HI-bush .h svg{width:100%;height:100%}.HI-bush.up .h{transform:translateY(-76px)}
.HI-bush>svg{position:absolute;left:0;top:170px;width:560px;height:250px}
.HI-gr{display:grid;grid-template-columns:repeat(4,150px);gap:26px 18px;background:#c98a5a;border:7px solid ${K};border-radius:28px;padding:28px 22px 22px;margin-right:56px}
.HI-ph{width:150px;height:160px;background:#fffdf5;border:4px solid ${K};padding:12px 14px 16px;box-sizing:border-box;border-radius:8px;position:relative}
.HI-ph svg{width:100%;height:100%;overflow:visible}.HI-ph:before{content:"";position:absolute;left:62px;top:-13px;width:20px;height:20px;border-radius:50%;background:#ff5a5a;border:3px solid ${K}}
.HI-big{width:330px;height:330px}.HI-big svg{width:100%;height:100%;overflow:visible}
.HI-bd{position:relative;width:580px;height:350px;background:#e6b98a;border:8px solid ${K};border-radius:32px}
.HI-bd svg{position:absolute;inset:0;width:580px;height:350px}
.HI-peg{position:absolute;width:80px;height:80px;background:none;border:0;padding:0;display:flex;align-items:center;justify-content:center}
.HI-peg i{width:34px;height:34px;border-radius:50%;background:#fffaf0;border:6px solid ${K};transition:transform .15s}.HI-peg.on i{background:#ff3d6e;transform:scale(1.3)}
.q_hinh3 .HI-peg.Q-lit{background:none!important}
.HI-cur{width:420px;height:350px;position:relative;border:8px solid ${K};border-radius:30px 30px 0 0;background:#fff1c9;overflow:hidden;display:flex;align-items:center;justify-content:center}
.HI-cur .s{width:210px;height:210px}.HI-cur .s svg{width:100%;height:100%;overflow:visible}
.HI-cur b{position:absolute;top:0;bottom:0;width:50%;background:repeating-linear-gradient(90deg,#d8405f 0 26px,#b52c4b 26px 52px);transition:transform .9s}.HI-cur b.l{left:0}.HI-cur b.r{right:0}
.HI-cur.open b.l{transform:translateX(-88%)}.HI-cur.open b.r{transform:translateX(88%)}
.HI-cur em{position:absolute;font-style:normal;font-size:140px}.HI-cur.open em{display:none}
.HI-sand{width:600px;height:330px;border-radius:40px;border:7px solid ${K};background:#f6d79a;position:relative;overflow:hidden}
.HI-join{width:560px;height:300px}.HI-join svg{width:100%;height:100%}.HI-join g{transition:transform 1s}.HI-join .l{transform:translateX(-62px)}.HI-join .r{transform:translateX(62px)}.HI-join.on g{transform:none}
.HI-tb{position:relative;display:grid;background:#fffaf0;border:7px solid ${K};border-radius:20px;padding:20px}
.HI-tile{width:168px;height:168px;padding:0;border:0;background:#efe6f8;outline:2px dashed #b9a9d6}
.HI-tile svg{width:100%;height:100%;display:block;transition:transform .3s;overflow:visible}
.HI-tb .gh{position:absolute;left:20px;top:20px;pointer-events:none;display:none;overflow:visible}.HI-tb.hint .gh{display:block}
.HI-pat{gap:8px;padding:20px 22px}.HI-pat span{width:84px;height:84px;border-radius:16px;transition:transform .3s;display:flex;align-items:center;justify-content:center;font-size:62px}.HI-pat svg{width:76px;height:76px;overflow:visible}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#4b4a94"/><path d="M0 380h1280v420H0z" fill="#6a63b5"/>${G.K3.stars(46, 340, 11)}<circle cx="1130" cy="400" r="58" fill="#fff3b8"/><circle cx="1112" cy="388" r="50" fill="#6a63b5" opacity=".28"/>${[[0, 330, 130, '#3c3a7d'], [130, 420, 110, '#48458f'], [240, 360, 120, '#3c3a7d'], [900, 470, 120, '#48458f'], [1020, 520, 120, '#3c3a7d'], [1140, 480, 140, '#48458f']].map(([x, y, w, c], i) => `<path d="M${x} 800V${y}${i % 2 ? `l${w / 2} -56l${w / 2} 56` : `h${w}`}V800z" fill="${c}"/>${[0, 1, 2, 3].map(k => `<rect x="${x + 22 + k % 2 * (w - 72)}" y="${y + 26 + (k >> 1) * 70}" width="28" height="34" rx="3" fill="${(k + i) % 3 ? '#ffd76b' : '#6f6ab8'}"/>`).join('')}`).join('')}<path d="M0 700h1280v100H0z" fill="#35336d"/><path d="M0 744h1280" stroke="#ffd76b" stroke-width="7" stroke-dasharray="54 40"/></svg>`;
  const BUSH = `<svg viewBox="0 0 560 250"><path d="M40 246Q10 246 10 210V80Q20 20 80 40Q110-10 170 22Q220-20 280 18Q340-20 392 22Q450-10 482 40Q544 20 550 80V210Q550 246 520 246Z" fill="#4fae48" ${S}/><g fill="#7ed957">${[[70, 90], [170, 74], [290, 90], [400, 74], [490, 100], [120, 160], [240, 170], [360, 160], [460, 190]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="13"/>`).join('')}</g><g fill="#ff8fc0" stroke="${K}" stroke-width="3">${[[120, 110], [330, 130], [440, 130], [210, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g></svg>`;

  function rounds(c, lv) {
    const lookEdges = async (el, w = 'canh', voice) => { const L = [...el.querySelectorAll(w === 'goc' ? '.v' : '.e')]; for (let i = 0; i < L.length; i++) { L[i].classList.add('on'); G.sfx('pop'); await (voice ? c.say(cap(N[i + 1]) + '.') : c.nap(260)); } await c.nap(250); L.forEach(e => e.classList.remove('on')); };
    const found = T => () => T.some(t => t.ok && !t.got) ? c.say(P.more) : c.nap(300);

    // ---- mức 1 ----
    const artQ = (id, s) => () => {
      const box = G.el('div', 'HI-art');
      const T = ART[id].map(([k, x, y, w, h, col]) => { const el = G.el('div', 'HI-part', `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${flat(k, w, h, col)}</svg>`); el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; box.appendChild(el); return { el, k, ok: k === s }; });
      box.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 640 440" width="640" height="440">${extra[id]}</svg>`);
      return c.tap({
        key: `tranh-${s}`, label: `Tìm ${NAME[s]} trong tranh`, scene: box, targets: T, reshuffle: () => box.classList.toggle('flip'),
        ask: () => c.say(findL(s)), found: found(T),
        explain: async t => { await c.lit(t.el, isL(t.k)); await c.say(FACT[s]); }, brief: t => c.lit(t.el, isL(t.k)), after: () => c.say(P.found),
      });
    };
    const lockQ = () => {
      const kinds = some(Object.keys(NAME), 3); let tray, holes, pcs, safe;
      const home = p => tray.appendChild(p), empty = () => holes.find(h => !h.querySelector('.HI-pc')), put = (p, h) => { const old = h.querySelector('.HI-pc'); if (old && old !== p) home(old); h.appendChild(p); };
      const bad = () => holes.find(h => { const p = h.querySelector('.HI-pc'); return p && p._k !== h._k; });
      return c.make({
        key: 'o-khoa', label: 'Đặt hình vào ổ khoá cùng dạng',
        build(host, api) {
          safe = G.el('div', 'HI-safe'); tray = G.el('div', 'HI-tray'); host.append(safe, tray); host.style.gap = '34px';
          holes = kinds.map(k => { const h = G.el('div', 'HI-hole', pic(F(k, K))); h._k = k; safe.appendChild(h); return h; });
          let o = G.shuffle([...kinds]); while (o.every((k, i) => k === kinds[i])) o = G.shuffle([...kinds]);
          pcs = o.map(k => { const p = G.el('button', 'HI-pc', pic(F(k))); p._k = k; return api.drag(p, { targets: () => [...holes, tray], drop: t => t === tray ? home(p) : t && put(p, t), tap: () => { const e = empty(); p.parentNode === tray && e ? put(p, e) : home(p); } }); });
          pcs.forEach(home);
        },
        ready: () => !tray.children.length, check: () => bad() || true, reset: () => pcs.forEach(home), wrong: () => pcs.forEach((p, i) => holes[i].appendChild(p)),
        solve: async fast => { pcs.forEach(home); for (const h of holes) { h.appendChild(pcs.find(p => p._k === h._k)); if (!fast) { G.sfx('pop'); await c.nap(500); } } },
        ask: () => c.say(P.lock),
        explain: async h => { await c.lit(h.querySelector('.HI-pc'), isL(h.querySelector('.HI-pc')._k)); await c.lit(h, holeL(h._k)); await c.say(FACT[h._k]); },
        after: async () => { safe.innerHTML = '<div class="HI-gem">💎</div>'; G.sfx('win'); await c.say(P.opened); },
      });
    };
    const thingQ = () => {
      const ks = ['tron', 'vuong', 'tam'], [a, b] = some(ks, 2);
      return c.sort({
        key: 'do-vat', label: 'Đồ vật có dạng tròn, vuông, tam giác',
        bins: ks.map(k => ({ id: k, html: card(F(k), cap(NAME[k].replace('hình ', ''))) })),
        items: ks.flatMap(k => some(THING[k], k === a || k === b ? 2 : 1).map(h => ({ bin: k, html: card(h) }))),
        ask: () => c.say(P.things),
        explain: async (it, bin, api) => { await c.say([binL(bin.id), FACT[bin.id]]); await c.lit(api.el, P.trace); await c.say(P.like); }, brief: it => c.say(isL(it.bin)),
      });
    };
    const peekQ = () => {
      const s = one(['tron', 'tam', 'vuong']), box = G.el('div', 'HI-bush', `<div class="h">${pic(F(s, '#c7a5ff'))}</div>${BUSH}`);
      return c.choice({
        key: 'tron-' + s, label: `Đoán ${NAME[s]} chỉ thấy một phần`, scene: box,
        options: ['tron', 'tam', 'vuong'].map(k => ({ k, ok: k === s, cls: 'pic', html: card(F(k)) })),
        ask: () => c.say(P.peek), explain: async (o, el) => { await c.lit(el, FACT[o.k]); await c.say([P.seeTop, P['top_' + s]]); }, brief: () => c.say(P['top_' + s]),
        after: async () => { box.classList.add('up'); G.sfx('pop'); await c.nap(500); await c.say(isL(s)); },
      });
    };

    // ---- mức 2 ----
    const fakeQ = s => () => {
      const box = G.el('div', 'HI-gr'), R = Object.keys(WHY).flatMap(w => some(FAKE[s].filter(f => f[0] === w), 1)), more = some(FAKE[s].filter(f => !R.includes(f)), 5 - R.length);
      const T = G.shuffle([...some(s === 'tam' ? TRI.slice(1) : SQ, 3).map(p => [0, poly(p)]), ...R, ...more]).map(([w, a]) => { const el = G.el('button', 'HI-ph', pic(a)); box.appendChild(el); return { el, w, ok: !w }; });
      return c.tap({
        key: 'gia-' + s, label: `Tìm ${NAME[s]} thật, loại hình giả`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)),
        ask: () => c.say(P['fake_' + s]), found: found(T),
        explain: async t => { await c.lit(t.el, WHY[t.w]); if (t.w === 'bon') await lookEdges(t.el); await c.say(FACT[s]); }, brief: t => c.lit(t.el, WHY[t.w]), after: () => c.say(STILL[s]),
      });
    };
    const countQ = () => {
      const id = one(Object.keys(MANY)), w = one(['canh', 'goc']), [n, name, pts] = MANY[id], box = G.el('div', 'K3-panel', `<div class="HI-big">${pic(poly(pts, '#8fd8ff'))}</div>`);
      return c.choice({
        key: `${w}-${id}`, label: `${name}: mấy ${w === 'goc' ? 'góc' : 'cạnh'}`, scene: box,
        options: [n, n + 1, n - 1].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say(P[w]), explain: async o => { await c.say([chose(o.x), P.count]); await lookEdges(box, w, true); }, brief: () => c.say(hasL(n, w)),
        after: async () => { await c.say(hasL(n, w)); await lookEdges(box, 'canh'); await lookEdges(box, 'goc'); await c.say(P.same); },
      });
    };
    const sideQ = () => c.sort({
      key: 'xep-canh', label: 'Xếp hình theo số cạnh',
      bins: [{ id: 3, html: card(poly(TRI[0], TINT.tam), '3 cạnh') }, { id: 4, html: card(poly(SQ[0], TINT.vuong), '4 cạnh') }, { id: 0, html: card(F('tron'), 'Cong') }],
      items: [...some(TRI.slice(1), 2).map(p => ({ bin: 3, html: card(poly(p)) })), ...some([MANY.thang[2], MANY.nhat[2], SQ[1], '50,22 96,50 50,78 4,50'], 2).map(p => ({ bin: 4, html: card(poly(p)) })), { bin: 0, html: card(one([`<ellipse cx="50" cy="50" rx="46" ry="26" fill="#ffc46b" ${S}/>`, `<ellipse cx="50" cy="50" rx="24" ry="45" fill="#ffc46b" ${S}/>`])) }],
      ask: () => c.say(P.sides), explain: async (it, b, api) => { if (it.bin) { await c.say(P.count); await lookEdges(api.el, 'canh', true); } await c.lit(api.el, P['s' + it.bin]); }, brief: it => c.say(P['s' + it.bin]),
    });
    // bảng đinh 5 x 3: căng dây qua các đinh
    const boardQ = s => () => {
      let pegs, line; const need = s === 'tam' ? 3 : 4, xy = i => [i % 5, i / 5 | 0], at = i => [70 + i % 5 * 106, 61 + (i / 5 | 0) * 106], on = () => pegs.map((p, i) => i).filter(i => pegs[i].classList.contains('on'));
      const ring = () => { const L = on(), m = [0, 1].map(k => L.reduce((t, i) => t + xy(i)[k], 0) / L.length); return L.sort((a, b) => Math.atan2(xy(a)[1] - m[1], xy(a)[0] - m[0]) - Math.atan2(xy(b)[1] - m[1], xy(b)[0] - m[0])); };
      const draw = () => { line.setAttribute('d', on().length > 1 ? 'M' + ring().map(i => at(i).join(' ')).join('L') + 'Z' : ''); }, set = L => { pegs.forEach((p, i) => p.classList.toggle('on', L.includes(i))); draw(); };
      return c.make({
        key: 'dinh-' + s, label: `Căng dây thành ${NAME[s]}`,
        build(host, api) {
          const bd = G.el('div', 'HI-bd', `<svg viewBox="0 0 580 350"><path fill="#ffd23f" fill-opacity=".6" stroke="#ff3d6e" stroke-width="10" stroke-linejoin="round"/></svg>`); host.appendChild(bd); line = bd.querySelector('path');
          pegs = Array.from({ length: 15 }, (_, i) => { const p = G.el('button', 'HI-peg', '<i></i>'); p.style.left = at(i)[0] - 40 + 'px'; p.style.top = at(i)[1] - 40 + 'px'; bd.appendChild(p); return api.on(p, () => { p.classList.toggle('on'); draw(); }); });
        },
        ready: () => on().length > 1,
        check() {
          const L = ring().map(xy); if (L.length !== need) return 'n_' + s;
          const e = L.map((a, i) => { const b = L[(i + 1) % need]; return [b[0] - a[0], b[1] - a[1]]; });
          if (s === 'tam') return e[0][0] * e[1][1] !== e[0][1] * e[1][0] || 'line';
          if (e.some((a, i) => { const b = e[(i + 1) % 4]; return a[0] * b[0] + a[1] * b[1]; })) return 'skew';
          return Math.hypot(...e[0]) === Math.hypot(...e[1]) || 'long';
        },
        reset: () => set([]), wrong: () => set(s === 'tam' ? [5, 6, 8] : [0, 3, 5, 8]),
        solve: async fast => { const L = s === 'tam' ? [2, 10, 14] : [1, 3, 13, 11]; if (!fast) for (let i = 1; i < need; i++) { set(L.slice(0, i)); G.sfx('pop'); await c.nap(450); } set(L); if (!fast) await c.say(isL(s)); },
        ask: () => c.say(P['b_' + s]), explain: async r => { await c.lit(on().map(i => pegs[i]), P[r]); await c.say(FACT[s]); }, brief: r => c.say(P[r]), after: () => c.say(FACT[s]),
      });
    };

    // ---- mức 3 ----
    const solidQ = () => {
      const ks = some(Object.keys(SN), 3), [a, b] = ks;
      return c.sort({
        key: 'do-khoi', label: 'Đồ vật thuộc khối nào: ' + ks.map(k => SN[k].slice(5)).join(', '),
        bins: ks.map(k => ({ id: k, html: card(solid[k](), cap(SN[k].slice(5))) })), items: ks.flatMap(k => some(REAL[k], k === a || k === b ? 2 : 1).map(h => ({ bin: k, html: card(h) }))),
        ask: () => c.say(P.solids), explain: async (it, bin, api) => { await c.say([binL(bin.id), SF[bin.id]]); await c.lit(api.el, P.like); }, brief: it => c.say(SF[it.bin]),
      });
    };
    const clueQ = () => {
      const s = one(Object.keys(SN)), box = G.el('div', 'HI-cur', `<div class="s">${pic(solid[s]())}</div><b class="l"></b><b class="r"></b><em>❓</em>`);
      return c.choice({
        key: 'manh-moi-' + s, label: `Nghe hai manh mối, đoán ${SN[s]}`, scene: box,
        options: [s, ...some(Object.keys(SN).filter(k => k !== s), 2)].map(k => ({ k, ok: k === s, cls: 'pic', html: card(solid[k]()) })),
        ask: () => c.say([...CLUE[s], P.who]), explain: async (o, el) => { await c.lit(el, SF[o.k]); await c.say([P.again, CLUE[s][1]]); }, brief: () => c.say(SF[s]),
        after: async () => { box.classList.add('open'); G.sfx('pop'); await c.nap(700); await c.say(SF[s]); },
      });
    };
    const printQ = () => {
      const [f, s, no] = one(PRINT), mark = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r} 65 65) scale(1.3)" opacity=".85">${F(f, '#c99a55')}</g>`;
      const box = G.el('div', 'HI-sand', `<svg viewBox="0 0 586 316" width="100%" height="100%"><g fill="#e3bd78">${Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 97 % 580}" cy="${i * 61 % 312}" r="4"/>`).join('')}</g>${mark(40, 150, -8)}${mark(225, 40, 6)}${mark(410, 150, -4)}</svg>`);
      return c.choice({
        key: `dau-${f}-${s}`, label: `Dấu ${NAME[f]} do khối nào in ra`, scene: box, options: [s, ...no].map(k => ({ k, ok: k === s, cls: 'pic', html: card(solid[k]()) })),
        ask: () => c.say([footL(f), P.foot]), explain: async (o, el) => { await c.lit(el, FOOT[o.k]); await c.say(footL(f)); }, brief: () => c.say(FOOT[s]), after: el => c.lit(el, FOOT[s]),
      });
    };
    const joinQ = () => {
      const id = one(Object.keys(JOIN)), [s, no, l, r, name] = JOIN[id], box = G.el('div', 'K3-panel HI-join', `<svg viewBox="-90 0 380 200"><g class="l">${l}</g><g class="r">${r}</g></svg>`);
      return c.choice({
        key: 'ghep-' + id, label: `${name} ghép thành hình gì`, scene: box, options: [s, ...no].map(k => ({ k, ok: k === s, cls: 'pic', html: card(F(k)) })),
        ask: () => c.say(P.join), explain: async (o, el) => { await c.lit(el, FACT[o.k]); await c.say(P.slide); box.classList.add('on'); await c.nap(2000); box.classList.remove('on'); }, brief: () => c.say(madeL(s)),
        after: async () => { box.classList.add('on'); await c.nap(900); await c.say([madeL(s), FACT[s]]); },
      });
    };
    // xoay các mảnh tam giác vuông: 0 góc vuông ở trái dưới, mỗi lần chạm quay thêm một phần tư vòng
    const turnQ = s => () => {
      const goals = s === 'tam' ? [[3, 0], [2, 1]] : [[3, 0, 2, 1]], n = goals[0].length; let tiles, tb, start;
      const fits = g => tiles.filter((t, i) => t._r % 4 === g[i]).length, show = (t, r) => { t._r = r; t.firstChild.style.transform = `rotate(${r * 90}deg)`; };
      return c.make({
        key: 'xoay-' + s, label: s === 'tam' ? 'Xoay hai mảnh thành tam giác lớn' : 'Xoay bốn mảnh thành hình vuông lớn',
        build(host, api) {
          tb = G.el('div', 'HI-tb'); tb.style.gridTemplateColumns = '168px 168px'; host.appendChild(tb);
          tiles = Array.from({ length: n }, (_, i) => { const t = G.el('button', 'HI-tile', `<svg viewBox="0 0 100 100"><path d="M0 0V100H100Z" fill="${['#ff8a5c', '#6ec6ff', '#8fdc7a', '#ffd23f'][i]}" ${S}/></svg>`); tb.appendChild(t); return api.on(t, () => show(t, t._r + 1)); });
          tb.insertAdjacentHTML('beforeend', `<svg class="gh" width="336" height="${n * 84}" viewBox="0 0 200 ${n * 50}"><path d="${s === 'tam' ? 'M100 0L200 100H0Z' : 'M100 0L200 100L100 200L0 100Z'}" fill="none" stroke="#ff3d6e" stroke-width="7" stroke-dasharray="10 8"/></svg>`);
          start = goals[0].map((g, i) => (g + 1 + (i + (Math.random() * 3 | 0)) % 3) % 4); if (goals.some(g => g.every((v, i) => v === start[i]))) start[0] = 0;
          tiles.forEach((t, i) => show(t, start[i]));
        },
        check: () => goals.some(g => fits(g) === n) || tiles.find((t, i) => t._r % 4 !== goals[0][i]),
        reset: () => tiles.forEach((t, i) => show(t, start[i])), wrong: () => tiles.forEach(t => show(t, 0)),
        solve: async fast => { for (let i = 0; i < n; i++) { while (tiles[i]._r % 4 !== goals[0][i]) { show(tiles[i], tiles[i]._r + 1); if (!fast) { G.sfx('pop'); await c.nap(380); } } } },
        ask: () => c.say(P['t_' + s]), explain: async t => { await c.lit(t, P.turn); tb.classList.add('hint'); await c.say(P.ghost); }, brief: t => c.lit(t, P.turn),
        after: () => c.say([madeL(s), ...(s === 'vuong' ? [STILL.vuong] : [FACT.tam])]),
      });
    };
    const patQ = () => {
      const [a, b, d] = some(['tron', 'tam', 'vuong'], 3), [id, g] = one([['abb', [a, b, b]], ['aab', [a, a, b]], ['abc', [a, b, d]]]), hole = 3 + (Math.random() * 3 | 0), row = G.el('div', 'K3-panel HI-pat');
      const sp = Array.from({ length: 7 }, (_, i) => { const e = G.el('span', '', i === hole ? '❓' : pic(F(g[i % 3], '#c7a5ff'))); row.appendChild(e); return e; }), s = g[hole % 3];
      return c.choice({
        key: `quyluat-${id}-${hole + 1}`, label: `Quy luật hình ${id.toUpperCase()}, thiếu hình thứ ${hole + 1}`, skill: 'toan.quyluat', scene: row,
        options: [a, b, d].map(k => ({ k, ok: k === s, cls: 'pic', html: card(F(k, '#c7a5ff')) })),
        ask: () => c.say(P.pat), explain: async () => { await c.lit(sp.slice(0, 3), P.group); for (let i = 0; i < 3; i++) await c.lit(sp[i], cap(NAME[g[i]]) + '.'); await c.lit(sp.slice(3, 6), P.next); }, brief: () => c.say(patL(s)),
        after: async () => { sp[hole].innerHTML = pic(F(s, '#ffd23f')); G.sfx('pop'); await c.say(isL(s)); },
      });
    };
    if (lv === 1) { const [p, q] = some(Object.keys(ART), 2), [s, t] = some(Object.keys(NAME), 2); return [artQ(p, s), lockQ, thingQ, artQ(q, t), peekQ]; }
    if (lv === 2) return [fakeQ('tam'), countQ, boardQ('tam'), sideQ, fakeQ('vuong'), boardQ('vuong')];
    return [solidQ, turnQ(one(['tam', 'vuong'])), clueQ, joinQ, printQ, patQ];
  }

  G.Q.add({
    id: 'hinh', area: 'toan', skill: 'toan.hinh', trains: ['toan.quyluat'],
    title: 'Thám Tử Hình', icon: '🔺', who: '🕵️',
    story: (h, s) => `${h} ơi, ${s} ơi! Các hình đang chơi trốn tìm khắp phố. Làm thám tử giúp mình nhé!`,
    goals: ['Mình đi tìm hình tròn, hình vuông, tam giác và chữ nhật nhé.', 'Có hình giả trà trộn! Mình đếm cạnh, đếm góc để phá án nhé.', 'Vụ án khó đây! Mình truy tìm các khối và ghép hình nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [P, FACT, WHY, STILL, SF, FOOT].flatMap(Object.values).concat(Object.values(CLUE).flat(), Object.keys(NAME).flatMap(s => [findL(s), isL(s), holeL(s), binL(s), footL(s), madeL(s), patL(s), cap(NAME[s]) + '.']), Object.keys(SN).map(binL), [1, 2, 3, 4, 5, 6].map(n => cap(N[n]) + '.'), [2, 3, 4, 5, 6, 7].map(chose), [3, 4, 5, 6].flatMap(n => [hasL(n, 'canh'), hasL(n, 'goc')])),
  });
})();

