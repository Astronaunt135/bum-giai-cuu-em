// ===== Nhiệm vụ "Đạo Diễn Toán Học" (datde) — xem cảnh rồi ghép phép tính; cho phép tính rồi dựng cảnh; chọn câu hỏi hợp với cảnh =====
(function () {
  const K = '#2b2140', N = G.NUM, sh = G.shuffle, one = l => l[Math.floor(Math.random() * l.length)], rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  G.learn.SKILLS['toan.datde'] = 'Từ tranh ra phép tính, tự đặt đề toán';
  const S = `stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`, eye = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${x + 2}" cy="${y}" r="3.4" fill="${K}"/>`;
  const BLUE = ['#5fb4ff', '#d5ecff'], ORG = ['#ff9a3d', '#ffe3c2'];

  // diễn viên: xanh là nhóm có từ đầu, cam là nhóm mới đến. Hình quay sang phải.
  const ACT = {
    chim: { co: 'Trên cành có', chu: 'chú chim.', den: 'chú chim bay đến.', di: 'chú chim bay đi.', gh: 'Con ghép phép tính về các chú chim.', svg: ([a, b]) => `<path d="M24 56L4 42l4 22z" fill="${a}" ${S}/><path d="M42 86v9M56 86v9" ${S} stroke="#d9741a"/><ellipse cx="48" cy="58" rx="30" ry="28" fill="${a}" ${S}/><ellipse cx="54" cy="68" rx="18" ry="15" fill="${b}"/><path d="M76 48l18 8-18 8z" fill="#ffd23f" ${S}/><path class="DT-w" d="M22 54q14-8 28 6q-12 16-28-6z" fill="${b}" ${S}/>${eye(62, 46)}` },
    ca: { co: 'Dưới hồ có', chu: 'chú cá.', den: 'chú cá bơi đến.', di: 'chú cá bơi đi.', svg: ([a, b]) => `<path class="DT-w" d="M28 52L4 30q8 22 0 44z" fill="${a}" ${S}/><path d="M42 30q12-18 26 0z" fill="${a}" ${S}/><ellipse cx="56" cy="52" rx="36" ry="25" fill="${a}" ${S}/><path d="M46 32q12 20 0 40" fill="none" ${S} stroke="${b}" stroke-width="7"/><path d="M80 62q-6 4-11 0" fill="none" ${S}/>${eye(74, 46)}` },
    ech: { co: 'Trên bờ có', chu: 'chú ếch.', den: 'chú ếch nhảy đến.', di: 'chú ếch nhảy đi.', gh: 'Con ghép phép tính về các chú ếch.', svg: ([a, b]) => `<path class="DT-w" d="M20 62q-16 14-6 26h28M80 62q16 14 6 26H58" fill="${a}" ${S}/><ellipse cx="50" cy="62" rx="32" ry="26" fill="${a}" ${S}/><ellipse cx="50" cy="72" rx="20" ry="14" fill="${b}"/><circle cx="32" cy="32" r="13" fill="${a}" ${S}/><circle cx="68" cy="32" r="13" fill="${a}" ${S}/>${eye(33, 32)}${eye(69, 32)}<path d="M34 56q16 12 32 0" fill="none" ${S}/>` },
  };
  const IDS = Object.keys(ACT), body = (k, c) => `<svg viewBox="0 0 100 100">${ACT[k].svg(c)}</svg>`;

  const P = {
    roi: 'Rồi', cong: 'cộng', tru: 'trừ', bang: 'bằng', viCong: 'Con biết vì có thêm, nên mình cộng.', viTru: 'Con biết vì có bớt, nên mình trừ.',
    ghep: 'Con ghép phép tính cho cảnh này nhé.', dau: 'Đến thêm thì dấu cộng, đi bớt thì dấu trừ.', mine: 'Phép tính của con thì diễn thế này.', khac: 'Không giống cảnh lúc nãy rồi.', so: 'Có số chưa khớp với cảnh.', xem: 'Mình xem lại cảnh nhé.', thu: 'Số lúc đầu phải đứng trước dấu trừ.', kq: 'Số cuối là số chú sau khi diễn xong.',
    dung: 'Con dựng cảnh cho phép tính này nhé.', dir: 'Các chú đến hay đi?', may: 'Mấy chú vậy con?', dien: 'Diễn thôi!', dCong: 'Dấu cộng là có thêm, nên các chú đến.', dTru: 'Dấu trừ là bớt đi, nên các chú đi.', dDau: 'Số đứng trước là số chú lúc đầu.', dSau: 'Số đứng sau là số chú đến hoặc đi.', viDung: 'Con biết vì cảnh khớp với phép tính.',
    con: 'Còn lại mấy chú?', tat: 'Có tất cả mấy chú?', dadi: 'Mấy chú đã đi?', moi: 'Mấy chú mới đến?', hoi: 'Phép tính này trả lời câu hỏi nào?',
    xTat: 'Có chú đi rồi, nên mình không hỏi tất cả.', xCon: 'Không có chú nào đi cả.', xDi: 'Mấy chú đã đi thì mình biết rồi.', xMoi: 'Mấy chú mới đến thì mình biết rồi.', viCon: 'Con biết vì trừ là tìm số còn lại.', viTat: 'Con biết vì cộng là gộp tất cả.',
    xanh: 'Tranh này có', cX: 'chú xanh.', cC: 'chú cam.', va: 'Và có', haiC: 'Tranh đã có hai phép cộng.', timT: 'Con ghép một phép trừ cho tranh nhé.', cu: 'Đó là phép cộng. Mình cần dấu trừ.', trCa: 'Phép trừ bắt đầu từ cả đàn.', nho: 'Cả đàn bớt nhóm này thì còn nhóm kia.', bon: 'Một tranh kể được bốn phép tính!',
    co: 'Dưới cỏ có', rua: 'chú bọ rùa.', xRua: 'Bọ rùa không đến, không đi. Mình không dùng số đó.',
    sai: 'Cảnh này diễn sai phép tính rồi.', sua: 'Con sửa cảnh cho đúng nhé.',
    hai: 'Cảnh có hai việc. Con ghép theo thứ tự nhé.', viec: 'Việc nào xảy ra trước thì ghép trước.', viHai: 'Con biết vì mình kể lần lượt từng việc.',
    end: 'Các cảnh đều diễn đúng phép tính! Đạo diễn giỏi quá!',
  };

  const CSS = `
.DT{display:flex;flex-direction:column;align-items:center;gap:12px}
.DT-s{position:relative;width:800px;height:270px;border:6px solid ${K};border-radius:30px;overflow:hidden;box-shadow:0 8px 0 ${K};flex:none;box-sizing:content-box}
.DT-s>svg{position:absolute;inset:0;width:100%;height:100%}
.DT-a{position:absolute;width:72px;height:72px;transition:left .95s ease-in-out,top .95s ease-in-out,opacity .5s,transform .3s}
.DT-a svg{width:100%;height:100%;overflow:visible;display:block}
.DT-a .DT-w{transform-box:fill-box;transform-origin:60% 40%}
.DT-a.mv .DT-w{animation:DT-f .18s infinite alternate}.DT-a.mv svg{animation:DT-h .3s infinite alternate ease-out}
.DT-a.back{transform:scaleX(-1)}.DT-a.gone{opacity:.6}.DT-a.pick svg{animation:DT-h .4s infinite alternate}
.DT-a.hot{filter:drop-shadow(0 0 6px #fff200) drop-shadow(0 0 4px #ff9d00)}
@keyframes DT-f{to{transform:rotate(22deg) scaleY(.6)}}@keyframes DT-h{to{transform:translateY(-10px)}}
.DT-o{position:absolute;width:44px;height:44px;border:4px dashed #6b6390;border-radius:50%;opacity:.7;box-sizing:border-box}
.DT-ar{position:absolute;left:602px;top:158px;width:170px;height:44px;opacity:0;transition:opacity .3s}.DT-ar.on{opacity:1}.DT-ar.l{transform:scaleX(-1)}
.DT-b{position:absolute;font-size:36px;line-height:44px;top:216px}
.DT-eq{display:flex;gap:10px;align-items:center;justify-content:center;font-size:66px;font-weight:900;color:${K};line-height:1}
.DT-eq.pn{background:#fffaf0;border:5px solid ${K};border-radius:24px;padding:6px 34px;min-height:70px}
.DT-sl{width:92px;height:88px;border-radius:22px;border:5px dashed ${K};background:#ffe680;font:inherit;color:${K};padding:0;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.DT-sl.f{background:#fffaf0;border-style:solid}.DT-sl.sg{border-radius:50%;width:88px}
.DT-pl{display:flex;gap:14px;align-items:center;justify-content:center}
.DT-t{min-width:88px;height:84px;border-radius:20px;border:5px solid ${K};background:#d5ecff;box-shadow:0 6px 0 ${K};font-size:58px;font-weight:900;line-height:1;color:${K};padding:0 8px}
.DT-t.sg{background:#ffd9c2;border-radius:42px}.DT-t:active{transform:translateY(4px)}
.DT-st{display:flex;align-items:center;gap:6px;background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:5px;font-size:58px;font-weight:900;color:${K}}
.DT-st b{width:70px;text-align:center}.DT-st .DT-t{min-width:78px;height:78px;box-shadow:none;padding:0}
.DT-d{width:128px;height:92px;border-radius:26px;border:5px solid ${K};background:#fff;box-shadow:0 6px 0 ${K};padding:4px}
.DT-d svg{width:100%;height:100%}.DT-d.on{background:#ffe14d;box-shadow:0 0 0 6px #ff9d00}
.DT-full{gap:8px;transform:translateX(-32px)}.DT-full .DT-st{padding:3px;gap:0;font-size:46px}.DT-full .DT-st b{width:54px}.DT-full .DT-d{width:104px;height:88px}
.DT-two{display:flex;gap:14px}.DT-two .DT-eq{font-size:46px;min-height:54px;padding:4px 20px}
.q_datde3 .K3-card.DT-q{width:220px;min-width:0;height:180px;padding:6px;font-size:46px}.DT-q svg{width:196px;height:152px}
`;
  const arrow = `<svg viewBox="0 0 170 44"><path d="M4 14h112V2l50 20-50 20V30H4z" fill="#ff5c6c" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const SET = {
    chim: `<rect width="800" height="270" fill="#c9eeff"/><path d="M0 216h800v60H0z" fill="#9bdc6a"/><g stroke="#8a5a3b" stroke-width="13" stroke-linecap="round"><path d="M-10 84H556M-10 176H556"/></g><g fill="#5fb548"><ellipse cx="560" cy="80" rx="18" ry="9"/><ellipse cx="562" cy="172" rx="18" ry="9"/></g><path d="M0 216h800" stroke="#6fb544" stroke-width="5"/>`,
    ca: `<rect width="800" height="270" fill="#8fd8f5"/><path d="M0 14q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M0 236q200-26 400 0t400 0v40H0z" fill="#f5dc9a"/><g fill="none" stroke="#3fa866" stroke-width="9" stroke-linecap="round"><path d="M40 246q-14-20 0-38M64 246q12-16 0-30M756 246q-14-20 0-38"/></g>`,
    ech: `<rect width="800" height="270" fill="#c6f0df"/><path d="M572 0h228v216H590q-30-100-18-216z" fill="#8fd8f5"/><path d="M0 74h560v18H0zM0 166h566v18H0z" fill="#b98a56" stroke="${K}" stroke-width="3"/><path d="M0 216h800v60H0z" fill="#9bdc6a"/>`,
  };
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#fbe3b8"/><g fill="#f5d59b">${rep(8, i => `<circle cx="${i * 180 + 30}" cy="${230 + (i % 2) * 190}" r="26"/>`).join('')}</g><path d="M0 690H1280V800H0Z" fill="#c98a55"/><path d="M0 690H1280" stroke="${K}" stroke-width="5"/>${rep(9, i => `<path d="M${i * 160} 692L${i * 190 - 110} 800" stroke="#a96f3f" stroke-width="4"/>`).join('')}<g stroke="${K}" stroke-width="5"><path d="M-6 0H150Q130 330 30 560L-6 580z" fill="#e2485c"/><path d="M1286 0H1130Q1150 330 1250 560L1286 580z" fill="#e2485c"/><path d="M0 0H1280V44${rep(8, i => `Q${1200 - i * 160} 92 ${1120 - i * 160} 44`).join('')}z" fill="#c93449"/></g><path d="M44 60Q40 280 10 470M96 60Q84 260 44 440M1236 60Q1240 280 1270 470M1184 60Q1196 260 1236 440" stroke="#b22c40" stroke-width="9" fill="none"/></svg>`;

  function rounds(c, lv) {
    const say = c.say, sg = op => op > 0 ? '+' : '−', eqS = (a, op, b) => [N[a], op > 0 ? P.cong : P.tru, N[b], P.bang, N[a + op * b]], eqT = (a, op, b) => `${a} ${sg(op)} ${b} = ${a + op * b}`;

    // ---------- sân khấu
    function stage(k) {
      const A = ACT[k], el = G.el('div', 'DT-s', `<svg viewBox="0 0 800 270" preserveAspectRatio="none">${SET[k]}</svg>`), ar = G.el('div', 'DT-ar', arrow); el.append(ar);
      let blue = [], org = [], gone = [], seats = 0, junk = [];
      const seat = i => [12 + (i % 8) * 68, 8 + Math.floor(i / 8) * 92], wing = i => [588 + (i % 3) * 66, 4 + Math.floor(i / 3) * 72], at = (a, [x, y]) => { a.style.left = x + 'px'; a.style.top = y + 'px'; };
      const mk = (col, p) => { const a = G.el('div', 'DT-a', body(k, col)); at(a, p); el.append(a); return a; };
      const fly = async (l, to) => { l.forEach(a => a.classList.add('mv')); void el.offsetWidth; l.forEach((a, i) => { a.style.transitionDelay = i * .12 + 's'; at(a, to(i)); }); await c.nap(980 + l.length * 120); l.forEach(a => { a.classList.remove('mv', 'back'); a.style.transitionDelay = ''; }); };
      const arr = d => { ar.className = 'DT-ar' + (d ? ' on' : '') + (d > 0 ? ' l' : ''); };
      const F = {
        el, k, arr,
        set(a) { [...blue, ...org, ...gone, ...junk].forEach(e => e.remove()); org = []; gone = []; junk = []; arr(0); blue = rep(a, i => mk(BLUE, seat(i))); seats = a; },
        wait(n) { org = rep(n, i => { const a = mk(ORG, wing(i)); a.classList.add('back'); return a; }); arr(1); },              // đứng chờ ở cánh gà
        pick(n) { blue.slice(-n).forEach(a => a.classList.add('pick')); arr(-1); },
        async come(n) { if (!org.length) org = rep(n, i => { const a = mk(ORG, [810 + i * 20, 60]); a.classList.add('back'); return a; }); arr(1); const s = seats; seats += n; await fly(org, i => seat(s + i)); },
        async go(n) { arr(-1); const l = blue.splice(-n); l.forEach(a => { a.classList.remove('pick'); const o = G.el('div', 'DT-o'); at(o, [parseFloat(a.style.left) + 14, parseFloat(a.style.top) + 20]); el.insertBefore(o, ar); junk.push(o); }); gone = l; await fly(l, i => wing(i)); l.forEach(a => a.classList.add('gone')); },
        group(n) { org = rep(n, i => mk(ORG, seat(seats + i))); seats += n; },
        bugs(n) { rep(n, i => { const b = G.el('div', 'DT-b', '🐞'); b.style.left = 200 + i * 60 + 'px'; el.append(b); junk.push(b); }); },
        get who() { return { blue, org, gone }; },
        async hot(l, t) { l.forEach(a => a.classList.add('hot')); await say(t); l.forEach(a => a.classList.remove('hot')); },
      };
      // diễn cả chuyện: steps = [[op, n], …]
      F.play = async (a, steps, bug) => {
        F.set(a); if (bug) F.bugs(bug); await say([A.co, N[a], A.chu]); if (bug) await say([P.co, N[bug], P.rua]);
        for (const [op, n] of steps) { const m = op > 0 ? F.come(n) : F.go(n); await say([P.roi, N[n], op > 0 ? A.den : A.di]); await m; }
      };
      return F;
    }

    // ---------- bàn ghép thẻ: form ví dụ 'nsn' (số, dấu, số), 'nsnn' (có ô kết quả), 'nsnsn'
    function board(host, api, form, nums, tail) {
      const row = G.el('div', 'DT-eq'), pal = G.el('div', 'DT-pl'), v = [...form].map(() => null), sl = [];
      const paint = () => sl.forEach((e, i) => { e.textContent = v[i] == null ? '' : typeof v[i] === 'number' ? v[i] : v[i] === 'p' ? '+' : '−'; e.classList.toggle('f', v[i] != null); });
      [...form].forEach((t, i) => { if (form === 'nsnn' && i === 3) row.append(G.el('span', '', '=')); const e = G.el('button', 'DT-sl' + (t === 's' ? ' sg' : '')); e.setAttribute('aria-label', 'Ô trống'); sl.push(e); row.append(e); api.on(e, () => { v[i] = null; paint(); }); });
      const tl = G.el('span', '', tail || ''); row.append(tl);
      const add = (t, x, html, cls) => { const e = G.el('button', 'DT-t ' + cls, html); pal.append(e); api.on(e, () => { const i = [...form].findIndex((f, j) => f === t && v[j] == null); if (i < 0) { c.retrigger(e, 'bad'); return; } v[i] = x; paint(); }); };
      [...new Set(nums)].sort((x, y) => x - y).forEach(n => add('n', n, n, '')); add('s', 'p', '+', 'sg'); add('s', 'm', '−', 'sg');
      host.append(row, pal);
      return { v, sl, tl, full: () => v.every(x => x != null), put(l) { l.forEach((x, i) => { v[i] = x; }); paint(); }, clear() { v.fill(null); paint(); }, async slow(l) { this.clear(); for (let i = 0; i < l.length; i++) { v[i] = l[i]; paint(); G.sfx('pop'); await c.nap(420); } } };
    }
    const wrap = (...e) => { const w = G.el('div', 'DT'); w.append(...e.filter(Boolean)); return w; }, sym = op => op > 0 ? 'p' : 'm';
    const asm = (F, form, nums, tail, ans, bad, q) => { let B; return c.make({ build(host, api) { const w = wrap(F.el, q.top); host.append(w); B = board(w, api, form, nums, tail); if (q.init) q.init(); }, ready: () => B.full(), check: () => q.test(B.v), reset: () => B.clear(), wrong: () => B.put(bad), solve: async fast => { if (fast) B.put(ans); else await B.slow(ans); }, ...q, after: () => q.end(B) }); };
    const why = op => say(op > 0 ? P.viCong : P.viTru);

    // xem cảnh -> ghép phép tính (ex: số bọ rùa thừa)
    const ghep = (k, a, op, b, ex) => () => {
      const F = stage(k), r = a + op * b, big = lv > 1 && !ex, nums = [a, b]; if (big) nums.push(r); if (ex) nums.push(ex); else nums.push(sh([r + 1, r + 2, a + 1, b + 1]).find(x => !nums.includes(x) && x !== r));
      const ans = [a, sym(op), b, ...(big ? [r] : [])]; let mine;
      return asm(F, big ? 'nsnn' : 'nsn', nums, big ? '' : ex ? '= ?' : `= ${r}`, ans, [a, sym(-op), b, ...(big ? [r] : [])], {
        key: `${ex ? 'thua' : 'ghep'}-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `Xem cảnh, ghép ${a} ${sg(op)} ${b}${ex ? ` (thừa số ${ex})` : ''}`,
        test(v) { const [x, s, y, z] = mine = [...v]; if (ex && (x === ex || y === ex)) return 'rua'; if (s !== sym(op)) return 'dau'; if (op < 0 && x === b && y === a) return 'thu'; if (!(x === a && y === b) && !(op > 0 && x === b && y === a)) return 'so'; return !big || z === r ? true : 'kq'; },
        ask: async () => { await F.play(a, [[op, b]], ex); await say(ex ? ACT[k].gh : P.ghep); },
        explain: async e => {
          if (e === 'dau') { const [x, , y] = mine; if (op > 0 ? x >= y : x + y <= 16) { await say(P.mine); F.set(x); await (op > 0 ? F.go(y) : F.come(y)); await say(P.khac); } await F.play(a, [[op, b]], ex); await say(P.dau); return; }
          await say(e === 'rua' ? P.xRua : e === 'thu' ? P.thu : e === 'kq' ? P.kq : P.so); const w = F.who;
          if (e === 'kq') await F.hot([...w.blue, ...w.org], N[r]); else { await say(P.xem); await F.play(a, [[op, b]], ex); }
        },
        brief: () => say(eqS(a, op, b)),
        end: async B => { if (!big) B.tl.textContent = `= ${r}`; await say(eqS(a, op, b)); await why(op); },
      });
    };

    // hai việc nối nhau
    const hai = (k, a, op, b, d) => () => {
      const F = stage(k), r = a + op * b - op * d, st = [[op, b], [-op, d]], ans = [a, sym(op), b, sym(-op), d];
      return asm(F, 'nsnsn', [a, b, d], '= ?', ans, [a, sym(op), d, sym(-op), b], {
        key: `hai-${a}-${op > 0 ? 'cong' : 'tru'}-${b}-${d}`, label: `Hai việc: ${a} ${sg(op)} ${b} ${sg(-op)} ${d}`,
        test(v) { const ok = v.every((x, i) => x === ans[i]) || (op > 0 && v[0] === b && v[1] === 'p' && v[2] === a && v[3] === 'm' && v[4] === d); return ok || (v[1] === ans[1] && v[3] === ans[3] ? 'so' : v[1] === ans[3] && v[3] === ans[1] ? 'viec' : 'dau'); },
        ask: async () => { await F.play(a, st); await say(P.hai); }, explain: async e => { await say(e === 'so' ? P.so : e === 'dau' ? P.dau : P.viec); await say(P.xem); await F.play(a, st); }, brief: e => say(e === 'dau' ? P.dau : P.viec),
        end: async B => { B.tl.textContent = `= ${r}`; await say(eqS(a, op, b)); await say(eqS(a + op * b, -op, d)); await say(P.viHai); },
      });
    };

    // một tranh, nhiều phép tính
    const nhieu = (k, a, b) => () => {
      const F = stage(k), r = a + b, top = G.el('div', 'DT-two', [[a, b], [b, a]].map(([x, y]) => `<div class="DT-eq pn">${eqT(x, 1, y)}</div>`).join(''));
      const show = () => { F.set(a); F.group(b); };
      return asm(F, 'nsnn', [a, b, r, r + 1], '', [r, 'm', b, a], [a, 'p', b, r], {
        top, init: show, key: `nhieu-${a}-${b}`, label: `Tìm phép trừ trong tranh ${a} và ${b}`,
        test: ([x, s, y, z]) => s !== 'm' ? 'cu' : x !== r ? 'ca' : (y === a && z === b) || (y === b && z === a) ? true : 'nho',
        ask: async () => { show(); await F.hot(F.who.blue, [P.xanh, N[a], P.cX]); await F.hot(F.who.org, [P.va, N[b], P.cC]); await say([P.haiC, P.timT]); },
        explain: async e => { if (e === 'cu') await say(P.cu); if (e !== 'nho') { await F.hot([...F.who.blue, ...F.who.org], P.trCa); } await F.hot(F.who.blue, P.nho); }, brief: () => say(eqS(r, -1, b)),
        end: async B => { const y = B.v[2], z = B.v[3]; await say(eqS(r, -1, y)); top.innerHTML += `<div class="DT-eq pn">${eqT(r, -1, z)}</div>`; G.sfx('pop'); await say(eqS(r, -1, z)); await say(P.bon); },
      });
    };

    // cho phép tính -> dựng cảnh. bad = cảnh dựng sẵn bị sai, bé phải sửa
    const dung = (k, a, op, b, bad) => () => {
      const F = stage(k), all = lv > 1, first = bad || { a: all ? 1 : a, dir: 0, n: 1 }; let s, ui = {};
      const show = () => { F.set(s.a); if (s.dir > 0) F.wait(s.n); else if (s.dir < 0) F.pick(Math.min(s.n, s.a)); if (ui.a) ui.a.textContent = s.a; ui.n.textContent = s.n; ui.den.classList.toggle('on', s.dir > 0); ui.di.classList.toggle('on', s.dir < 0); };
      const tip = e => e === 'a' ? P.dDau : e === 'n' ? P.dSau : op > 0 ? P.dCong : P.dTru;
      const run = async () => { const m = Math.min(s.n, s.a); F.set(s.a); if (s.dir > 0) F.wait(s.n); await say([ACT[k].co, N[s.a], ACT[k].chu]); const n = s.dir > 0 ? s.n : m, mv = s.dir > 0 ? F.come(n) : F.go(n); await say([P.roi, N[n], s.dir > 0 ? ACT[k].den : ACT[k].di]); await mv; };
      return c.make({
        key: `${bad ? 'sua' : 'dung'}-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `${bad ? 'Sửa' : 'Dựng'} cảnh cho ${a} ${sg(op)} ${b}`,
        build(host, api) {
          const row = G.el('div', 'DT-pl' + (all ? ' DT-full' : '')), step = (key, lo, hi) => { const w = G.el('div', 'DT-st'), m = G.el('button', 'DT-t', '‹'), t = G.el('b'), p = G.el('button', 'DT-t', '›'); m.setAttribute('aria-label', 'Bớt'); p.setAttribute('aria-label', 'Thêm'); w.append(m, t, p); api.on(m, () => { s[key] = Math.max(lo, s[key] - 1); show(); }); api.on(p, () => { s[key] = Math.min(hi, s[key] + 1); show(); }); ui[key] = t; row.append(w); };
          const dirB = (id, d) => { const e = G.el('button', 'DT-d', `<svg viewBox="0 0 170 100"><g transform="translate(${d > 0 ? 0 : 0} 4)">${d > 0 ? `<g transform="translate(166 0) scale(-.92 .92)">${ACT[k].svg(ORG)}</g><path d="M66 40H34V26L4 50l30 24V60h32z" fill="#ff5c6c" ${S}/>` : `<g transform="scale(.92)">${ACT[k].svg(BLUE)}</g><path d="M104 40h32V26l30 24-30 24V60h-32z" fill="#ff5c6c" ${S}/>`}</g></svg>`); e.setAttribute('aria-label', d > 0 ? 'Đến' : 'Đi'); ui[id] = e; row.append(e); api.on(e, () => { s.dir = d; show(); }); };
          if (all) step('a', 1, 12); dirB('den', 1); dirB('di', -1); step('n', 1, 6);
          host.append(wrap(G.el('div', 'DT-eq pn', `${a} ${sg(op)} ${b}`), F.el, row)); s = { ...first }; show();
        },
        ready: () => s.dir !== 0, check: () => s.dir !== op ? 'dir' : (s.a === a && s.n === b) || (op > 0 && s.a === b && s.n === a) ? true : s.a !== a ? 'a' : 'n',
        reset() { s = { ...first }; show(); }, wrong() { s = { a, dir: -op, n: b }; show(); },
        async solve(fast) { if (!fast) { s.a = a; show(); await c.nap(500); s.dir = op; show(); await c.nap(500); while (s.n !== b) { s.n += s.n < b ? 1 : -1; show(); G.sfx('pop'); await c.nap(350); } } s = { a, dir: op, n: b }; show(); },
        ask: async () => { if (bad) { const was = s; s = { ...bad }; await say(P.sai); await run(); s = was; show(); await say([N[a], op > 0 ? P.cong : P.tru, N[b]]); await say(P.sua); } else { await say(P.dung); await say([N[a], op > 0 ? P.cong : P.tru, N[b]]); await say([P.dir, P.may]); } },
        explain: async e => { await run(); await say(P.khac.replace('cảnh lúc nãy', 'phép tính')); await say(tip(e)); }, brief: e => say(tip(e)),
        after: async () => { await say(P.dien); await run(); await say(eqS(s.a, op, s.n)); await say(P.viDung); },
      });
    };

    // chọn câu hỏi hợp với phép tính. Vòng tròn đỏ là nhóm được hỏi.
    const hoi = (k, a, op, b) => () => {
      const F = stage(k), pn = G.el('div', 'DT-eq pn', `${a} ${sg(op)} ${b} = ?`);
      const p = (x, y, col, o = 1) => `<g transform="translate(${x} ${y}) scale(.5)" opacity="${o}">${ACT[k].svg(col)}</g>`, ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#fff3a6" stroke="#e2403a" stroke-width="6"/>`;
      const L = (x, d) => `<path d="M${x} 28h22V18l18 16-18 16V40H${x}z" fill="#ff5c6c" stroke="${K}" stroke-width="3" ${d < 0 ? `transform="translate(${2 * x + 40} 0) scale(-1 1)"` : ''}/>`;
      const icon = { con: ring(4, 8, 116, 72) + p(10, 18, BLUE) + p(62, 18, BLUE) + L(126, 1) + p(168, 10, BLUE, .5), dadi: p(10, 18, BLUE) + p(58, 18, BLUE) + L(112, 1) + ring(156, 8, 62, 72) + p(162, 18, BLUE), tat: ring(6, 8, 208, 72) + p(12, 18, BLUE) + p(62, 18, BLUE) + p(112, 18, ORG) + p(160, 18, ORG), moi: p(6, 18, BLUE) + p(56, 18, BLUE) + L(110, -1) + ring(154, 8, 64, 72) + p(162, 18, ORG) };
      const X = { con: P.xCon, tat: P.xTat, dadi: P.xDi, moi: P.xMoi }, ok = op > 0 ? 'tat' : 'con', bads = op > 0 ? ['con', 'moi'] : ['tat', 'dadi'];
      return c.choice({
        key: `hoi-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `Câu hỏi cho ${a} ${sg(op)} ${b}`, scene: wrap(F.el, pn), options: [ok, ...(lv > 1 ? bads : [bads[0]])].map((id, i) => ({ id, ok: !i, cls: 'DT-q', html: `<svg data-q="${id}" viewBox="0 0 224 130">${icon[id]}<text x="112" y="126" text-anchor="middle" font-size="46" font-weight="900" fill="${K}">?</text></svg>` })),
        ask: async () => { await F.play(a, [[op, b]]); await c.lit(pn, P.hoi); for (const e of [...c.main.querySelectorAll('[data-q]')]) await c.lit(e.closest('.K3-card'), P[e.dataset.q]); },
        explain: async o => { await say(X[o.id]); await c.lit(pn, op > 0 ? P.dCong : P.dTru); }, brief: () => say(P[ok]), after: async () => { pn.textContent = eqT(a, op, b); await say(P[ok]); await say(eqS(a, op, b)); await say(op > 0 ? P.viTat : P.viCon); },
      });
    };

    const [k1, k2, k3] = sh([...IDS]), land = sh(['chim', 'ech']);
    if (lv === 1) return [ghep(k1, ...one([[3, 1, 2], [4, 1, 1], [4, 1, 2], [2, 1, 3]])), dung(k2, ...one([[5, -1, 2], [4, -1, 3], [6, -1, 2], [5, -1, 3]])), ghep(k3, ...one([[5, -1, 1], [6, -1, 4], [5, -1, 2], [7, -1, 2]])), dung(k1, ...one([[3, 1, 2], [4, 1, 3], [5, 1, 2], [2, 1, 4]])), hoi(k2, ...one([[6, -1, 2], [5, -1, 2], [4, 1, 2], [5, 1, 3]]))];
    if (lv === 2) { const f = one([1, -1]); return [ghep(k1, ...one([[5, 1, 3], [6, 1, 2], [4, 1, 5], [7, 1, 3]])), dung(k2, ...one([[7, -1, 3], [8, -1, 5], [6, -1, 4], [9, -1, 4]])), hoi(k3, ...(f > 0 ? one([[5, 1, 4], [6, 1, 3], [7, 1, 2]]) : one([[7, -1, 3], [8, -1, 2], [9, -1, 5]]))), ghep(k2, ...one([[8, -1, 3], [9, -1, 5], [7, -1, 4], [10, -1, 3]])), dung(k3, ...one([[4, 1, 3], [6, 1, 2], [5, 1, 4], [3, 1, 5]])), hoi(k1, ...(f < 0 ? one([[4, 1, 5], [6, 1, 4], [3, 1, 4]]) : one([[10, -1, 4], [8, -1, 3], [7, -1, 5]])))]; }
    const [a, op, b] = one([[8, -1, 3], [9, 1, 4], [11, -1, 4], [7, 1, 5]]), [x, o2, y] = one([[10, -1, 4], [9, 1, 3], [8, 1, 5], [9, -1, 5]]);
    return [
      nhieu(k1, ...one([[7, 4], [8, 3], [6, 5], [9, 4], [8, 5]])), dung(k2, a, op, b, { a, dir: -op, n: b }),
      ghep(land[0], ...one([[9, -1, 4, 3], [11, -1, 5, 2], [8, 1, 4, 5], [9, 1, 3, 6], [12, -1, 4, 5]])), hai(k3, ...one([[7, 1, 4, 3], [8, 1, 5, 2], [9, 1, 5, 4], [10, 1, 3, 5]])),
      dung(k1, x, o2, y, { a: x, dir: o2, n: y + one([1, -1, -2]) }), hai(k2, ...one([[9, -1, 4, 3], [10, -1, 5, 2], [8, -1, 2, 5], [12, -1, 5, 3]])),
    ];
  }

  G.Q.add({
    id: 'datde', fresh: true, area: 'toan', skill: 'toan.datde', trains: ['toan.loivan', 'toan.cong', 'toan.tru'],
    title: 'Đạo Diễn Toán Học', icon: '🎬', who: '🎬',
    story: h => `${h} ơi, đoàn phim cần một đạo diễn giỏi toán!`,
    goals: ['Mình xem cảnh rồi ghép phép tính nhé.', 'Mình ghép phép tính và tự dựng cảnh nhé.', 'Thử thách khó đây! Có cảnh diễn sai, con sửa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), P.khac.replace('cảnh lúc nãy', 'phép tính'), ...IDS.flatMap(k => [ACT[k].co, ACT[k].chu, ACT[k].den, ACT[k].di, ACT[k].gh]).filter(Boolean)])],
  });
})();


// ===== Nhiệm vụ "Chợ Dấu Thanh" (dau) — gió thổi bay dấu trên biển hàng; nghe giọng lên xuống rồi gắn lại đúng dấu =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const Cap = s => s[0].toUpperCase() + s.slice(1), pick = (l, n) => G.shuffle([...l]).slice(0, n), one = l => pick(l, 1)[0];
  const T = [   // c: dấu ghép, m: nét dấu, w: đường giọng đi (khung 200x80), hint: giọng đi thế nào
    { id: 'ngang', name: 'Không dấu', col: '#7a7390', c: '', m: '<circle cx="50" cy="50" r="26" stroke-width="7" stroke-dasharray="11 10"/>', w: 'M14 32H186', hint: 'Giọng đi ngang, đều đều.' },
    { id: 'huyen', name: 'Dấu huyền', col: '#2f7de1', c: '\u0300', m: '<path d="M24 32L76 68"/>', w: 'M14 26C80 34 130 52 186 68', hint: 'Giọng đi xuống thấp dần.' },
    { id: 'sac', name: 'Dấu sắc', col: '#e2403a', c: '\u0301', m: '<path d="M24 68L76 32"/>', w: 'M14 52C80 50 130 38 186 10', hint: 'Giọng đi lên cao.' },
    { id: 'hoi', name: 'Dấu hỏi', col: '#1f9d55', c: '\u0309', m: '<path d="M32 34C38 16 70 18 70 38C70 54 50 52 50 74"/>', w: 'M14 28C60 34 70 70 105 70S150 48 186 32', hint: 'Giọng đi xuống rồi vòng lên.' },
    { id: 'nga', name: 'Dấu ngã', col: '#9a4fd0', c: '\u0303', m: '<path d="M18 60C28 26 44 38 52 50S76 66 82 36"/>', w: 'M14 40C50 42 70 48 88 62M112 50C140 38 160 24 186 8', hint: 'Giọng gãy một cái rồi vút lên.' },
    { id: 'nang', name: 'Dấu nặng', col: '#e07a10', c: '\u0323', m: '<circle cx="50" cy="56" r="13" fill="currentColor"/>', w: 'M14 32C50 36 80 46 104 70', hint: 'Giọng rơi xuống thật nhanh.' },
  ];
  const mark = t => `<g style="color:${T[t].col}" fill="none" stroke="${T[t].col}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${T[t].m}</g>`;
  const E = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // hình của từng tiếng: [cụm từ để đọc rõ nghĩa, hình]
  const RAW = {
    ba: ['số ba', `<rect x="12" y="10" width="76" height="80" rx="18" fill="#ffd23f" ${S}/><text x="50" y="76" font-size="72" font-weight="900" text-anchor="middle" fill="${K}">3</text>`],
    'bà': ['bà ngoại', '👵'], 'bò': ['con bò', '🐮'], 'bó': ['bó hoa', '💐'], 'gà': ['con gà', '🐔'], 'cá': ['con cá', '🐟'], 'cà': ['quả cà', '🍆'],
    ca: ['cái ca', `<path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="${K}" stroke-width="13"/><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="#5cc8f2" stroke-width="5"/><path d="M14 20h54v58q0 10-10 10H24q-10 0-10-10z" fill="#5cc8f2" ${S}/><ellipse cx="41" cy="21" rx="27" ry="8" fill="#e9f8ff" ${S}/>`],
    'lá': ['chiếc lá', `<path d="M14 88C10 40 40 12 88 12C92 60 62 92 14 88z" fill="#5fc34a" ${S}/><path d="M6 96L70 30M36 66V42M50 52V30M36 66H60" fill="none" ${S}/>`],
    
    'dê': ['con dê', '🐐'], hoa: ['bông hoa', '🌸'], 
    'dưa': ['quả dưa', '🍉'], 'dừa': ['quả dừa', '🥥'], 'dứa': ['quả dứa', '🍍'], 'mèo': ['con mèo', '🐱'], 'chó': ['con chó', '🐶'],
    'cò': ['con cò', `<path d="M46 66V96M58 66V96M46 96h-9M58 96h-9" fill="none" ${S}/><path d="M34 60C36 44 66 38 92 56C80 72 40 78 34 60z" fill="#fff" ${S}/><path d="M66 52L96 58L74 68z" fill="${K}"/><path d="M40 58C24 48 44 34 32 22" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M41 58C24 48 44 34 32 22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M26 16L0 30L28 28z" fill="#ff9d2e" ${S}/><circle cx="32" cy="19" r="10" fill="#fff" ${S}/><circle cx="30" cy="18" r="2.6" fill="${K}"/>`],
    'cỏ': ['bụi cỏ', `<ellipse cx="50" cy="86" rx="44" ry="9" fill="#a9743f" ${S}/>${[[16, 6, 34], [30, 22, 14], [44, 40, 4], [56, 62, 8], [68, 82, 18], [80, 96, 38]].map(([x, a, b]) => `<path d="M${x - 7} 84Q${x - 3} 50 ${a} ${b}Q${x + 11} 52 ${x + 8} 84z" fill="#58c43a" ${S}/>`).join('')}`],
    'cọ': ['cái cọ', `<path d="M92 8L44 56" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M92 8L44 56" stroke="#e0a45c" stroke-width="8" stroke-linecap="round"/><path d="M50 40L62 52L48 66L36 54z" fill="#c9d2dc" ${S}/><path d="M36 54L48 66C42 84 24 90 6 94C12 78 18 60 36 54z" fill="#e2403a" ${S}/>`],
    'hổ': ['con hổ', '🐯'],
    'hồ': ['hồ nước', `<path d="M0 46L26 16L46 40L66 22L100 46z" fill="#7cc66a" ${S}/><ellipse cx="50" cy="66" rx="48" ry="26" fill="#4db8f0" ${S}/><path d="M22 60q8-7 16 0t16 0M46 76q8-7 16 0t16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    'hố': ['cái hố', `<path d="M2 40h96v54H2z" fill="#c98a5a" ${S}/><path d="M2 40h96v12H2z" fill="#6cc04a" ${S}/><path d="M24 40h52L68 84H32z" fill="#3a2418" ${S}/><path d="M50 4v24M40 20l10 11l10-11" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`],
    'thỏ': ['con thỏ', '🐰'], 'khỉ': ['con khỉ', '🐵'],
    'tủ': ['cái tủ', `<path d="M24 88v8M76 88v8" ${S}/><rect x="14" y="6" width="72" height="82" rx="6" fill="#d99a55" ${S}/><path d="M50 6V62M14 62H86" ${S}/><circle cx="42" cy="36" r="4" fill="${K}"/><circle cx="58" cy="36" r="4" fill="${K}"/><path d="M42 75h16" ${S}/>`],
    'sửa': ['sửa xe', E('🚗', 44, 66, 74) + E('🔧', 72, 96, 48)], 'sữa': ['cốc sữa', '🥛'],
    'sứa': ['con sứa', `<path d="M26 54q-8 14 0 24t-2 18M42 54q-8 16 0 26t-1 18M58 54q8 16 0 26t1 18M74 54q8 14 0 24t2 18" fill="none" stroke="#c46bdc" stroke-width="7" stroke-linecap="round"/><path d="M10 54C8 -8 92 -8 90 54Q80 62 70 54Q60 62 50 54Q40 62 30 54Q20 62 10 54z" fill="#f0a8ff" ${S}/><circle cx="38" cy="34" r="4" fill="${K}"/><circle cx="62" cy="34" r="4" fill="${K}"/><path d="M42 42q8 7 16 0" fill="none" ${S}/>`],
    'mũ': ['cái mũ', '🧢'], 'đũa': ['đôi đũa', '🥢'], 'võ': ['tập võ', '🥋'],
    'vỏ': ['vỏ trứng', `<path d="M10 58l13-12l12 12l14-14l14 14l13-12l14 12C90 84 72 96 50 96S10 84 10 58z" fill="#fff3dc" ${S}/><path d="M24 34C28 14 44 4 58 6C74 8 84 22 86 36L74 28L62 38L48 26L36 38z" fill="#fff3dc" ${S}/>`],
    'gỗ': ['khúc gỗ', `<path d="M20 30H76V74H20z" fill="#a9683a"/><path d="M20 30H76M20 74H76M42 44H66M36 60H58" ${S}/><ellipse cx="78" cy="52" rx="15" ry="22" fill="#ffd9a0" ${S}/><ellipse cx="78" cy="52" rx="7" ry="11" fill="none" stroke="#a9683a" stroke-width="4"/><path d="M20 30C4 30 4 74 20 74" fill="#a9683a" ${S}/>`],
    'vẽ': ['vẽ tranh', `<rect x="6" y="10" width="74" height="80" rx="5" fill="#fff" ${S}/><circle cx="60" cy="30" r="9" fill="#ffc52e"/><path d="M18 78V54L34 38L50 54V78z" fill="#ff9f6b" ${S}/><path d="M96 34L66 64L60 80L76 74L104 44z" fill="#ffd23f" ${S}/>`],
    've': ['con ve', `<path d="M46 36L8 88Q36 96 50 60zM54 36L92 88Q64 96 50 60z" fill="#d5f2ff" ${S}/><ellipse cx="50" cy="54" rx="15" ry="34" fill="#7a8f3a" ${S}/><path d="M36 50h28M37 62h26M40 74h20" ${S}/><circle cx="34" cy="22" r="8" fill="#e2403a" ${S}/><circle cx="66" cy="22" r="8" fill="#e2403a" ${S}/>`],
    'vé': ['tấm vé', '🎫'], 'kẹo': ['viên kẹo', '🍬'], 'vịt': ['con vịt', '🦆'], 'lợn': ['con lợn', '🐷'],
  };
  const W = {};
  for (const k in RAW) {
    const l = [...k.normalize('NFC')], tone = ch => T.findIndex(t => t.c && ch.normalize('NFD').includes(t.c));
    let i = l.findIndex(ch => tone(ch) > 0); const t = i < 0 ? 0 : tone(l[i]); if (i < 0) i = l.findIndex(ch => /[aeiouưăâêôơ]/.test(ch));
    W[k] = { k, t, pre: l.slice(0, i).join(''), v: l[i].normalize('NFD').replace(T[t].c, '').normalize('NFC'), post: l.slice(i + 1).join(''), art: RAW[k][1], say: `${Cap(k)}. ${Cap(RAW[k][0])}.` };
    W[k].key = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('đ', 'd') + '-' + T[t].id;
  }
  const ws = s => s.split(' ').map(k => W[k]), of = (list, t) => list.filter(w => w.t === t);
  const put = (w, t) => w.pre + (w.v + T[t].c).normalize('NFC') + w.post, syl = (w, t) => Cap(put(w, t)) + '.';
  // chữ trên biển: t = null là biển mất dấu (vòng nét đứt), col = tô màu nguyên âm theo dấu
  const word = (w, t, col) => t == null ? `<b class="DAU-w">${w.pre}<i class="gap">${w.v}</i>${w.post}</b>` : `<b class="DAU-w">${w.pre}<i${col ? ` style="color:${T[t].col}"` : ''}>${(w.v + T[t].c).normalize('NFC')}</i>${w.post}</b>`;

  const POOL = {
    easy: ws('bà gà bò cò cá lá ba ca'), six: ws('hổ cỏ cọ thỏ'), six2: ws('sữa sứa võ vỏ'), fix: ws('hổ thỏ sữa võ vẽ'),
    all: ws('dê hoa dưa bà gà bò mèo dừa cá lá chó dứa hổ thỏ khỉ cỏ tủ mũ đũa sữa võ kẹo vịt lợn cọ'),
    hear1: ['dưa dừa dứa', 'ca cà cá', 'bò bó', 'ba bà'].map(ws), trio2: ['cò cỏ cọ', 'hồ hổ hố', 'dưa dừa dứa'].map(ws), trio3: ['sữa sửa sứa', 'võ vỏ', 'vẽ vé ve'].map(ws),
    signs: ws('cá gà bò hổ thỏ khỉ mũ dừa sữa gỗ'),
  };
  // Các tiếng đi theo họ (ba bà bá, co cò có cỏ cõ cọ…) để nhiều câu dùng chung giọng đọc.
  const BAD = { 'cá': 1, 'gà': 2, 'bò': 2, 'hổ': 1, 'thỏ': 5, 'khỉ': 2, 'mũ': 2, 'dừa': 2, 'sữa': 2, 'gỗ': 1 };   // biển viết sai thành dấu này
  const SIX = [0, 1, 2, 3, 4, 5], swap = t => 7 - t;

  const P = {
    put: 'Con nghe tiếng này, rồi kéo dấu lên biển cho đúng nhé.', trio: 'Các biển này viết giống nhau, chỉ khác dấu. Con gắn dấu cho đúng hình nhé.', fix: 'Biển này viết sai dấu rồi. Con đổi dấu khác cho đúng hình nhé.', now: 'Biển đang ghi là:', pic: 'Còn hình là:',
    hear: 'Con nghe nhé. Hình nào đúng với tiếng này?', this: 'Hình con chọn là:', need: 'Mình cần tiếng này:', note: 'Con để ý nhé.', read: 'Đọc là:', which: 'Tiếng nào có dấu này?', find: 'Con tìm hết các tiếng có dấu này nhé.', listen: 'Con nghe kĩ lại nhé.', sort: 'Con nghe từng tiếng, rồi cho vào rổ có đúng dấu nhé.',
    bad: 'Có hai biển viết sai dấu. Con nghe tên từng hình, rồi tìm nhé.', okSign: 'Biển này viết đúng rồi. Con đọc cùng mình nhé.', fixed: 'Đúng rồi, phải viết lại là:',
    seek: 'Mình đang tìm:', order: 'Con xếp mỗi hình vào ô có đúng dấu. Mình đi từ trái sang phải nhé.', slot: 'Ô đang sáng cần:', end: 'Biển hàng nào cũng có dấu rồi! Tai con thính lắm!',
  };
  // lời về dấu ghép từ tên dấu và đường giọng; gợi ý lần đầu chỉ nói đường giọng, không nói tên dấu
  const short = t => T[t].name + '.', feel = t => [short(t), T[t].hint], hint = t => [P.note, T[t].hint], has = t => [short(t), P.read];
  const which = t => [P.which, short(t)], find = t => [P.find, short(t), T[t].hint];

  const CSS = `
.DAU-w{white-space:nowrap;font-size:1em;line-height:1.35;font-weight:900;letter-spacing:1px}.DAU-w i{font-style:normal;position:relative;display:inline-block}
.DAU-w i.gap::before{content:"";position:absolute;left:50%;top:-.08em;width:.28em;height:.28em;margin-left:-.19em;border:max(3px,.045em) dashed #e2403a;border-radius:50%;background:#fffaf0}
.DAU-w i.new{animation:K3-swap .4s}
.DAU-row{display:flex;gap:20px;justify-content:center;margin-right:0}
.DAU-st{position:relative;padding:58px 16px 10px;background:#fffaf0;border:6px solid ${K};border-radius:20px;box-shadow:0 9px 0 ${K};display:flex;flex-direction:column;align-items:center;font-family:inherit;color:${K};font-size:88px}
.DAU-st::before{content:"";position:absolute;left:-16px;right:-16px;top:-10px;height:52px;border:5px solid ${K};border-radius:14px 14px 24px 24px;background:repeating-linear-gradient(90deg,var(--a) 0 34px,#fff 34px 68px)}
.DAU-st .K3-p{width:150px;height:150px}.DAU-st .DAU-w{line-height:1.25}
.DAU-st.act{background:#fff1a8}
.DAU-st.one{flex-direction:row;gap:34px;padding:62px 40px 12px;font-size:170px}.DAU-st.one .K3-p{width:210px;height:210px}
.DAU-side{display:flex;flex-direction:column;align-items:center;min-width:330px}.DAU-st.one .DAU-w{line-height:1.2}
.DAU-wave{width:210px;height:84px;background:#e8f6ff;border:4px solid ${K};border-radius:18px;padding:2px 6px;box-sizing:border-box}
.DAU-wave svg{display:block;width:100%;height:100%;overflow:visible}.DAU-wave path{fill:none;stroke-width:10;stroke-linecap:round;stroke-dasharray:260;animation:DAU-go 1.2s ease-out both}
@keyframes DAU-go{from{stroke-dashoffset:260}to{stroke-dashoffset:0}}
.DAU-tray{display:flex;gap:8px;justify-content:center;margin-right:110px;min-height:118px}
.DAU-m{width:100px;height:116px;border-radius:24px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};padding:0;font-family:inherit;font-size:25px;font-weight:900;color:${K};display:flex;flex-direction:column;align-items:center;white-space:nowrap}
.DAU-m svg{width:76px;height:76px;margin-top:2px}.DAU-m.used{visibility:hidden}
.DAU-say{display:flex;align-items:center;gap:26px}.DAU-say .big{font-size:150px;line-height:1.1}
.DAU-say .DAU-wave{width:380px;height:170px;border-width:6px;border-radius:40px;padding:12px 20px;background:#fffaf0}
.DAU-gr{display:grid;gap:34px 20px;margin-right:84px}
.DAU-gr .DAU-st{width:154px;height:216px;box-sizing:border-box;padding:46px 4px 4px;font-size:50px}.DAU-gr .DAU-st::before{height:38px;left:-12px;right:-12px}
.DAU-gr .DAU-st .K3-p{width:92px;height:92px}
.DAU-gr.g3 .DAU-st{width:200px;height:266px;font-size:68px}.DAU-gr.g3 .K3-p{width:122px!important;height:122px!important}
.q_dau3 .K3-card.pic{width:236px;height:248px;font-size:58px}.q_dau3 .K3-card.pic .DAU-w{line-height:1.2}
.q_dau3 .K3-card.pic.solo .K3-p{width:190px;height:190px}
.q_dau3 .K3-card.sm{width:182px;height:232px;font-size:52px}.q_dau3 .K3-slot .K3-p{width:112px;height:112px}.q_dau3 .K3-slot i{flex-direction:column;font-size:46px;font-weight:900}.q_dau3 .K3-slot i i{display:inline-block;border:0;background:none;border-radius:0}
.q_dau3 .K3-slot>span svg{width:84px;height:84px}.q_dau3 .K3-slot>span{background:#fffaf0;border:4px solid ${K};border-radius:20px;height:84px}
.q_dau3 .Q-item{height:226px;min-width:230px;font-size:66px}.q_dau3 .Q-item .DAU-w{line-height:1.2}.q_dau3 .Q-item .K3-p{width:124px;height:124px}
`;
  const roof = (x, w, a, y) => `<path d="M${x + 12} ${y}V640M${x + w - 12} ${y}V640" stroke="#8a5a3b" stroke-width="12"/><path d="M${x} ${y}l22-62h${w - 44}l22 62z" fill="${a}" ${S}/>${Array.from({ length: 4 }, (_, i) => `<path d="M${x + i * w / 4} ${y}h${w / 4}v10a${w / 8} 22 0 0 1-${w / 4} 0z" fill="${i % 2 ? '#fff' : a}" ${S}/>`).join('')}<path d="M${x - 4} 540h${w + 8}v100H${x - 4}z" fill="#d99a55" ${S}/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dauSky" x2="0" y2="1"><stop offset="0" stop-color="#8fdcff"/><stop offset="1" stop-color="#fff3d1"/></linearGradient></defs><rect width="1280" height="800" fill="url(#dauSky)"/><g fill="#fff" opacity=".85"><ellipse cx="330" cy="150" rx="90" ry="26"/><ellipse cx="380" cy="130" rx="54" ry="30"/><ellipse cx="960" cy="180" rx="100" ry="26"/><ellipse cx="910" cy="160" rx="50" ry="28"/></g><path d="M0 520Q200 400 430 490T860 470T1280 500V700H0z" fill="#a8dc8c"/><g opacity=".7">${roof(20, 210, '#ff8fa8', 380)}${roof(1090, 180, '#6cc5f0', 400)}</g><path d="M0 640h1280v160H0z" fill="#efc98f"/><path d="M0 640h1280" stroke="#c99a5c" stroke-width="8"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M250 250h170q36 0 36-26t-26-24t-20 20M860 330h150q30 0 30-24t-24-20"/></g><path d="M0 70Q320 130 640 84T1280 70" fill="none" stroke="${K}" stroke-width="4"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 100} ${86 + (i % 6 ? 8 : 0)}h40l-20 36z" fill="${['#ff7a9c', '#ffd23f', '#7ed957', '#6cc5f0'][i % 4]}" ${S}/>`).join('')}</svg>`;
  const ROOF = ['#ff7a9c', '#4db8f0', '#7ed957', '#ffb02e'];

  function rounds(c, lv) {
    const wave = () => { const e = G.el('div', 'DAU-wave'); e.play = t => { e.innerHTML = t == null ? '<svg viewBox="0 0 200 80"><text x="100" y="66" font-size="72" font-weight="900" text-anchor="middle" fill="#b9aed0">?</text></svg>' : `<svg viewBox="0 0 200 80"><path d="${T[t].w}" stroke="${T[t].col}"/></svg>`; }; e.play(null); return e; };
    const stall = (w, i, html, cls = '') => { const e = G.el('button', 'DAU-st ' + cls, `<span class="K3-p">${pic(w.art)}</span>${html}`); e.style.setProperty('--a', ROOF[i % 4]); return e; };
    const names = async list => { for (const [el, w] of list) await c.lit(el, w.say); };

    // gắn dấu lên một hay nhiều biển; start = dấu sai có sẵn trên biển
    const dress = (list, tones, start) => () => {
      const solo = list.length === 1, on = list.map(() => (start == null ? null : start)); let st, marks, act = 0, tell, wv;
      const draw = () => {
        list.forEach((w, i) => { const b = st[i].querySelector('.DAU-w'); b.outerHTML = word(w, on[i], 1); st[i].classList.toggle('act', !solo && i === act); });
        marks.forEach(m => m.classList.toggle('used', on.includes(m._t)));
      };
      const next = () => { const k = on.indexOf(null); act = k < 0 ? -1 : k; };
      const set = (i, t) => { const j = on.indexOf(t); if (j >= 0) on[j] = null; on[i] = t; next(); draw(); const v = st[i].querySelector('.DAU-w i'); if (v) v.classList.add('new'); if (wv) wv.play(t); };
      const place = async (i, t) => { if (i < 0) return; set(i, t); await tell(() => c.say(syl(list[i], t))); };
      const reset = () => { list.forEach((w, i) => { if (on[i] !== w.t) on[i] = start == null ? null : start; }); next(); draw(); if (wv) wv.play(start); };
      const ask = async () => {
        await c.say(start != null ? P.fix : solo ? P.put : P.trio);
        if (start != null) { const t = on[0] ?? start; wv.play(t); await c.say([P.now, syl(list[0], t), P.pic]); }
        await names(list.map((w, i) => [st[i], w]));
      };
      return c.make({
        key: (start != null ? 'sua-' : solo ? 'gan-' : 'bo-') + list.map(w => w.key).join('_'), label: `${start != null ? 'Sửa dấu' : 'Gắn dấu'}: ${list.map(w => w.k).join(', ')}`,
        build(host, api) {
          // khoá mọi nút trong lúc đọc tiếng bé vừa ghép
          tell = async f => { const all = [...api.ctl, api.row.querySelector('.Q-ok'), host.parentNode.querySelector('.K3-ear')]; c.lock(all, true); await f(); c.open(all); };
          const row = G.el('div', 'DAU-row'), tray = G.el('div', 'DAU-tray'); host.append(row, tray);
          st = list.map((w, i) => {
            const e = stall(w, i, word(w, on[i], 1), solo ? 'one' : ''); row.appendChild(e);
            if (solo) { const s = G.el('div', 'DAU-side'); wv = wave(); s.append(e.querySelector('.DAU-w'), wv); e.appendChild(s); }
            else api.on(e, () => { on[i] = null; act = i; draw(); });
            return e;
          });
          marks = tones.map(t => {
            const m = G.el('button', 'DAU-m', `<svg viewBox="0 0 100 100">${mark(t)}</svg>${T[t].name.split(' ')[t ? 1 : 0].toLowerCase()}`); m._t = t; tray.appendChild(m);
            const go = i => place(i, t).catch(() => {});      // rời bài giữa chừng thì thôi
            return api.drag(m, { targets: () => st, drop: s => s && go(st.indexOf(s)), tap: () => go(solo ? 0 : act) });
          });
          draw(); if (wv) wv.play(start);
        },
        ready: () => !on.includes(null),
        check: () => { const k = list.findIndex((w, i) => on[i] !== w.t); return k < 0 || { k, t: on[k] }; },
        reset, wrong: () => { if (solo) set(0, tones.find(t => t !== list[0].t)); else list.forEach((w, i) => set(i, list[(i + 1) % list.length].t)); },
        solve: async fast => { for (let i = 0; i < list.length; i++) { if (on[i] === list[i].t) continue; set(i, list[i].t); if (!fast) await c.say(syl(list[i], list[i].t)); } },
        ask,
        explain: async r => {
          const w = list[r.k], e = st[r.k];
          if (wv) wv.play(r.t); await c.say(has(r.t)); await c.lit(e, syl(w, r.t));
          await c.say(P.need); if (wv) wv.play(w.t); await c.lit(e, w.say); await c.say(hint(w.t));
        },
        after: async () => { for (let i = 0; i < list.length; i++) await c.lit(st[i], list[i].say); if (solo) await c.say(feel(list[0].t)); },
      });
    };

    // nghe một tiếng, chọn hình: các tiếng chỉ khác nhau ở dấu
    const hear = list => () => {
      const w = one(list), box = G.el('div', 'DAU-say', '<span class="big">👂</span>'), wv = wave(); box.appendChild(wv);
      return c.choice({
        key: 'nghe-' + w.key, label: `Nghe: ${w.k} (${list.map(x => x.k).join(', ')})`, scene: box,
        options: list.map(x => ({ x, ok: x === w, cls: 'pic' + (lv > 1 ? ' solo' : ''), html: card(x.art) + (lv > 1 ? '' : word(x, x.t, 1)) })),
        ask: async () => { await c.say(P.hear); if (lv === 1) wv.play(w.t); await c.say(syl(w, w.t)); },
        explain: async o => { wv.play(o.x.t); await c.say([P.this, o.x.say, P.need]); wv.play(w.t); await c.say([syl(w, w.t), ...hint(w.t)]); },
        after: async () => { wv.play(w.t); await c.say([w.say, ...feel(w.t)]); },
      });
    };

    const sort = (tones, n) => () => {
      const full = w => card(w.art) + word(w, w.t, 1), items = tones.flatMap(t => pick(of(POOL.all, t), Math.ceil(n / tones.length)));
      while (items.length > n) items.splice(Math.floor(Math.random() * items.length), 1);
      return c.sort({
        key: 'ro-' + tones.map(t => T[t].id).join('-'), label: 'Phân loại: ' + tones.map(t => T[t].name.toLowerCase()).join(', '),
        bins: tones.map(t => ({ id: t, html: card(mark(t), T[t].name) })),
        items: items.map(w => ({ w, bin: w.t, html: lv === 1 ? full(w) : card(w.art) + word(w, null) })),
        ask: async () => { await c.say(P.sort); for (const b of c.main.querySelectorAll('.Q-bin')) await c.lit(b, short(b._o.id)); },
        show: it => c.say(it.w.say),
        explain: async (it, bin, api) => { await c.lit(api.bins.find(b => b._o === bin), feel(bin.id)); await c.say(P.listen); await c.lit(api.el, it.w.say); await c.say(hint(it.bin)); },
        placed: async (it, api) => { api.el.innerHTML = full(it.w); api.el.style.visibility = ''; await c.nap(750); },
      });
    };

    const tapTone = t => () => {
      const list = G.shuffle([...pick(of(POOL.all, t), 3), ...pick(POOL.all.filter(w => w.t !== t), 5)]), box = G.el('div', 'DAU-gr'); box.style.gridTemplateColumns = 'repeat(4,154px)';
      const X = list.map((w, i) => { const el = stall(w, i, word(w, w.t)); box.appendChild(el); return { el, w, ok: w.t === t }; });
      return c.tap({
        key: 'tim-' + T[t].id, label: `Tìm tiếng có ${T[t].name.toLowerCase()}`, scene: box, targets: X, reshuffle: () => G.shuffle([...X]).forEach(x => box.appendChild(x.el)),
        ask: () => c.say(find(t)), found: x => c.say(x.w.say),
        explain: async x => { await c.lit(x.el, x.w.say); await c.say([...feel(x.w.t), P.seek, short(t)]); },
      });
    };

    // hai biển viết sai dấu so với hình
    const tapBad = () => {
      const list = pick(POOL.signs, 6), box = G.el('div', 'DAU-gr g3'); box.style.gridTemplateColumns = 'repeat(3,200px)';
      const X = list.map((w, i) => ({ w, ok: i < 2, t: i < 2 ? BAD[w.k] : w.t })); G.shuffle([...X]).forEach((x, i) => { x.el = stall(x.w, i, word(x.w, x.t)); box.appendChild(x.el); });
      return c.tap({
        key: 'bien-sai', label: 'Tìm biển viết sai dấu', scene: box, targets: X, reshuffle: () => G.shuffle([...X]).forEach(x => box.appendChild(x.el)),
        ask: async () => { await c.say(P.bad); await names([...box.children].map(e => [e, X.find(x => x.el === e).w])); },
        found: async x => { await c.say([...has(x.t), syl(x.w, x.t), P.fixed]); x.el.querySelector('.DAU-w').outerHTML = word(x.w, x.w.t, 1); await c.say(x.w.say); },
        explain: async x => { await c.say(P.okSign); await c.lit(x.el, x.w.say); await c.say(feel(x.w.t)); },
      });
    };

    // chỉ nghe tên, chữ không có dấu: tiếng nào mang dấu này?
    const nameQ = t => () => {
      const w = one(of(POOL.all, t)), near = one(of(POOL.all, swap(t))), far = one(POOL.all.filter(x => x.t === 1 || x.t === 5));
      const cards = () => [...c.main.querySelectorAll('.K3-card')];
      return c.choice({
        key: 'ten-' + w.key, label: `Tiếng nào có ${T[t].name.toLowerCase()}: ${w.k}, ${near.k}, ${far.k}`, scene: G.el('div', 'DAU-say', `<span class="K3-panel"><svg viewBox="0 0 100 100" width="190" height="190">${mark(t)}</svg></span>`),
        options: [w, near, far].map(x => ({ x, ok: x === w, cls: 'pic', html: card(x.art) + word(x, null) })),
        ask: async () => { await c.say(which(t)); await names(cards().map(e => [e, e._o.x])); },
        explain: async (o, el) => { await c.lit(el, o.x.say); await c.say([...feel(o.x.t), P.seek, ...feel(t)]); },
        after: async el => { el.querySelector('.DAU-w').outerHTML = word(w, t, 1); await c.say([w.say, ...feel(t)]); },
      });
    };

    const line = () => {
      const tones = pick([1, 2, 3, 4, 5].filter(t => t !== 3 && t !== 4), 1).concat(3, 4), list = G.shuffle(tones).map(t => one(of(POOL.all, t)));
      const light = k => c.main.querySelectorAll('.K3-slot').forEach((s, i) => s.classList.toggle('lit', i === k)); let at = 0;
      return c.order({
        key: 'xep-dau', label: 'Xếp tiếng theo dấu: ' + list.map(w => w.k).join(', '), slotSize: [170, 196], scene: G.el('div'),
        slots: list.map(w => `<svg viewBox="0 0 100 100">${mark(w.t)}</svg>`), items: list.map((w, pos) => ({ w, pos, cls: 'pic sm', html: card(w.art) + word(w, null) })),
        ask: async () => { await c.say(P.order); await names([...c.main.querySelectorAll('.K3-card')].map(e => [e, e._o.w])); light(at); await c.say([P.slot, short(list[at].t)]); },
        explain: async it => { await c.say([P.this, it.w.say, ...feel(it.w.t), P.slot, ...feel(list[at].t)]); },
        placed: async (it, k, api) => { const s = api.slots[k]; s.querySelector('.DAU-w').outerHTML = word(it.w, it.w.t, 1); at = k + 1; light(at); if (at < list.length) await c.say([P.slot, short(list[at].t)]); },
      });
    };

    const free = (list, ...l) => list.filter(w => !l.flat().includes(w));      // không hỏi lại từ vừa gặp
    if (lv === 1) { const h = pick(POOL.hear1, 2), a = one(free(POOL.easy, ...h)), b = one(free(POOL.easy, ...h).filter(w => w.t !== a.t)); return [dress([a], [0, 1, 2]), hear(h[0]), sort([1, 2], 4), dress([b], [0, 1, 2]), hear(h[1])]; }
    if (lv === 2) { const h = pick(POOL.trio2, 2); return [dress([one(free(POOL.six, ...h))], SIX), hear(h[0]), dress(h[1], G.shuffle(h[1].map(w => w.t))), sort(one([[1, 3, 5], [2, 3, 5]]), 5), tapTone(one([1, 2, 3, 5])), dress([one(POOL.six2)], SIX)]; }
    const l = one(POOL.trio3), f = one(free(POOL.fix, l)), ex = [2, 5, 3, 4].filter(t => !l.some(w => w.t === t)).slice(0, 4 - l.length);
    return [sort([3, 4], 5), dress([f], [2, 3, 4, 5], swap(f.t)), tapBad, dress(l, G.shuffle([...l.map(w => w.t), ...ex])), nameQ(one([3, 4])), line];
  }

  G.Q.add({
    id: 'dau', area: 'tv', skill: 'tv.dau', trains: ['tv.dau', 'tv.chu', 'tv.van'],
    title: 'Chợ Dấu Thanh', icon: '🛒', who: '👩‍🌾',
    story: (h, s) => `${h} ơi, ${s} ơi! Gió thổi bay hết dấu trên biển hàng rồi. Gắn lại giúp cô với!`,
    goals: ['Mình nghe giọng đi lên, đi xuống rồi gắn dấu nhé.', 'Hôm nay có đủ các dấu. Mình nghe thật kĩ nhé.', 'Thử thách khó đây! Dấu hỏi và dấu ngã nghe gần giống nhau.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...SIX.flatMap(feel), ...Object.values(W).map(w => w.say), ...POOL.easy.flatMap(w => [0, 1, 2].map(t => syl(w, t))), ...[...POOL.hear1, ...POOL.trio2, ...POOL.trio3].flat().map(w => syl(w, w.t)),
      ...[...POOL.six, ...POOL.six2].flatMap(w => SIX.map(t => syl(w, t))), ...POOL.fix.flatMap(w => [2, 3, 4, 5].map(t => syl(w, t))), ...POOL.trio3.flatMap(l => [2, 3, 4, 5].map(t => syl(l[0], t))), ...POOL.signs.map(w => syl(w, BAD[w.k]))],
  });
})();


// ===== Nhiệm vụ "Đẩy Hay Kéo?" (daykeo) — đẩy, kéo là lực; mạnh, nhẹ; dừng, rẽ; đoán rồi thử, thử nghiệm công bằng =====
(function () {
  const { card, pic, EN } = G.K3, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], coin = () => Math.random() < .5;
  G.learn.SKILLS['kh.luc'] = 'Lực đẩy và lực kéo';
  const st = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  // ---- hình: quái (gốc ở bàn chân, f = hướng nhìn), tay, mũi tên lực
  const mon = (x, y, s, col, f, lean = 0) => `<g transform="translate(${x} ${y}) rotate(${lean}) scale(${s})"><path d="M-7-12V-1h${f * 5}M7-12V-1h${f * 5}" fill="none" ${st}/><path d="M-10-42L-14-55L-2-46M10-42L14-55L2-46" fill="#fff3c9" ${st}/><path d="M-16-15Q-17-47 0-47T16-15Q15-8 0-8T-16-15Z" fill="${col}" ${st}/><circle cx="${f * 4}" cy="-32" r="7.5" fill="#fff" stroke="${K}" stroke-width="2.6"/><circle cx="${f * 7}" cy="-32" r="3.4" fill="${K}"/><path d="M${f * 1}-19q${f * 5} 5 ${f * 10} 0" fill="none" ${st}/></g>`;
  // tay: palm = lòng bàn tay áp vào vật (đẩy), không thì nắm lại (kéo)
  const arm = (x1, y1, x2, y2, col, palm, w = 1) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K}" stroke-width="${10 * w}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${4.6 * w}" stroke-linecap="round"/>${palm ? `<rect x="${x2 - 3 * w}" y="${y2 - 8 * w}" width="${6 * w}" height="${16 * w}" rx="${3 * w}" fill="${col}" stroke="${K}" stroke-width="${2.6 * w}"/>` : `<circle cx="${x2}" cy="${y2}" r="${5.4 * w}" fill="${col}" stroke="${K}" stroke-width="${2.6 * w}"/>`}`;
  const arr = (x1, y1, x2, y2, w = 1) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, h = 13 * w; return `<path transform="translate(${x1} ${y1}) rotate(${a})" d="M0 ${-4.5 * w}H${L - h}V${-10 * w}L${L} 0L${L - h} ${10 * w}V${4.5 * w}H0Z" fill="#ff3d4f" stroke="${K}" stroke-width="${2.6 * w}" stroke-linejoin="round"/>`; };
  const wh = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4a4560" ${st}/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#fff"/>`;
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const crate = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="3" fill="#e0a35e" ${st}/><path d="M${x} ${y}l${s} ${s}M${x + s} ${y}l${-s} ${s}" ${st}/>`;
  const A = '#7ed957', B = '#b58cff', C = '#5ec8ff', D = '#ff9fc8';

  // việc hằng ngày. p = 1 đẩy, 0 kéo; vi = lời giảng; en = câu tiếng Anh
  const IT = {
    thung: { p: 1, t: 'Thùng gỗ', vi: 'Tay đẩy cái thùng ra xa mình.', en: 'Push the box.', d: crate(48, 52, 40) + mon(20, 92, 1, A, 1, 9) + arm(30, 66, 45, 68, A, 1) + arr(46, 32, 88, 32) },
    xenoi: { p: 1, t: 'Xe nôi', vi: 'Tay đẩy xe nôi đi về phía trước.', en: 'Push the pram.', d: `${em('👶', 60, 53, 20)}<path d="M66 54V28A25 25 0 0 1 91 54Z" fill="#ff8fb3" ${st}/><path d="M46 53H92Q90 76 69 76T46 53Z" fill="#ffc2d6" ${st}/><path d="M46 54L36 44" ${st}/>${wh(57, 85)}${wh(81, 85)}` + mon(17, 92, 1, B, 1, 7) + arm(27, 66, 36, 48, B, 1) + arr(42, 14, 84, 14) },
    xichdu: { p: 1, t: 'Xích đu', vi: 'Tay đẩy lưng bạn ra xa.', en: 'Push the swing.', d: `<path d="M44 5H98" ${st} stroke-width="6"/><path d="M58 6L68 68M68 6L82 66" ${st}/>${mon(74, 71, .74, '#ffd23f', 1, -8)}<path d="M61 72L91 67" ${st} stroke-width="6"/>` + mon(20, 94, 1, D, 1, 7) + arm(31, 66, 58, 53, D, 1) + arr(52, 88, 92, 88) },
    bong: { p: 1, t: 'Đá bóng', vi: 'Chân đẩy quả bóng ra xa.', en: 'A kick is a push.', d: mon(24, 88, 1.1, A, 1, -8) + `<path d="M31 76L50 80" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M31 76L48 80" stroke="${A}" stroke-width="5" stroke-linecap="round"/><path d="M46 70L55 72L56 88H43Z" fill="#ff7a2f" ${st}/>${em('⚽', 73, 90, 30)}<path d="M6 94H96" ${st}/>` + arr(52, 48, 94, 48) },
    chuong: { p: 1, t: 'Chuông cửa', vi: 'Ngón tay đẩy cái nút vào trong.', en: 'Push the button.', d: `<path d="M76 6H98V94H76Z" fill="#ffe0a8" ${st}/><rect x="70" y="36" width="8" height="38" rx="2" fill="#dfe6ee" ${st}/><rect x="61" y="45" width="10" height="20" rx="4" fill="#ff5c6c" ${st}/>${em('🔔', 87, 34, 18)}<path d="M2 48H20V74H2Z" fill="${C}" ${st}/><path d="M20 46Q28 42 34 48L58 50Q63 55 58 60L42 61Q44 74 34 76H20Z" fill="#ffd3b0" ${st}/>` + arr(18, 24, 60, 24) },
    ngankeo: { p: 0, t: 'Tủ', vi: 'Tay kéo ngăn kéo về phía mình.', en: 'Pull the drawer.', d: `<path d="M4 26H42V92H4Z" fill="#c98a5a" ${st}/><path d="M42 48H62V66H42Z" fill="#e6b27a" ${st}/><path d="M42 48L48 42H62V48" fill="#fff3d6" ${st}/><path d="M4 47H42M4 69H42" ${st}/>${em('🧦', 53, 48, 14)}` + mon(85, 92, 1, B, -1, 7) + arm(74, 66, 66, 57, B, 0) + arr(48, 20, 90, 20) },
    khoa: { p: 0, t: 'Khoá áo', vi: 'Tay nắm khoá áo rồi kéo lên.', en: 'Pull up the zip.', d: `<path d="M32 16L42 8H58L68 16L92 50L78 60L72 50V94H28V50L22 60L8 50Z" fill="#3f8fff" ${st}/><path d="M41 9L50 56L59 9Z" fill="#fff7e0" ${st}/><path d="M50 56V94" stroke="${K}" stroke-width="8"/><path d="M50 58V94" stroke="#ffd23f" stroke-width="5" stroke-dasharray="3 2.4"/><rect x="46" y="50" width="8" height="11" rx="2" fill="#ffd23f" ${st}/>` + arm(16, 90, 44, 60, '#ffd3b0', 0, 1.25) + arr(67, 74, 67, 28) },
    keoco: { p: 0, t: 'Sợi dây', vi: 'Hai bạn cùng kéo dây về phía mình.', en: 'Pull the rope.', d: `<path d="M22 66H78" stroke="${K}" stroke-width="8"/><path d="M22 66H78" stroke="#f2cf8e" stroke-width="4"/><path d="M50 66V82L42 77Z" fill="#ff5c6c" ${st}/>` + mon(20, 92, 1, A, 1, -16) + mon(80, 92, 1, D, -1, 16) + arm(20, 64, 36, 66, A, 0) + arm(80, 64, 64, 66, D, 0) + arr(44, 22, 8, 22) + arr(56, 22, 92, 22) },
    vali: { p: 0, t: 'Va li', vi: 'Tay kéo va li đi theo mình.', en: 'Pull the suitcase.', d: `<path d="M30 52L50 62" stroke="${K}" stroke-width="5"/><g transform="rotate(-14 22 66)"><rect x="8" y="46" width="28" height="40" rx="6" fill="#ff9a3d" ${st}/><path d="M17 47V85M27 47V85" ${st}/></g>${wh(17, 91, 4.5)}${wh(34, 88, 4.5)}` + mon(78, 92, 1, C, 1, 8) + arm(69, 66, 52, 63, C, 0) + arr(12, 24, 54, 24) },
    carot: { p: 0, t: 'Cà rốt', vi: 'Tay kéo củ cà rốt lên khỏi đất.', en: 'Pull up the carrot.', d: `<path d="M0 72H100V100H0Z" fill="#a9743f" ${st}/><path d="M30 58H50L41 94Z" fill="#ff8a2f" ${st}/><path d="M34 68H42M39 78H45" ${st}/><path d="M40 58Q26 46 30 34Q38 40 40 56Q36 36 43 28Q49 38 42 56Q48 40 54 40Q54 52 42 58Z" fill="#4fc46a" ${st}/>` + mon(80, 73, 1, B, -1, 9) + arm(68, 47, 48, 47, B, 0) + arr(14, 66, 14, 22) },
  };
  const IDS = Object.keys(IT), DAY = IDS.filter(k => IT[k].p), KEO = IDS.filter(k => !IT[k].p);
  const KEOTHUNG = crate(6, 52, 38) + `<path d="M44 70H60" ${st}/>` + mon(82, 92, 1, A, -1, 9) + arm(72, 66, 60, 70, A, 0) + arr(46, 32, 88, 32);
  const art = (k, flip) => flip ? `<g transform="translate(100 0) scale(-1 1)">${IT[k].d}</g>` : IT[k].d;

  const P = {
    day: 'Đây là đẩy.', keo: 'Đây là kéo.', qday: 'Hình nào cũng đang đẩy?', qkeo: 'Hình nào cũng đang kéo?', rday: 'Đẩy là làm vật đi ra xa mình.', rkeo: 'Kéo là làm vật đi về phía mình.',
    flag: 'Mình đưa xe nhỏ tới lá cờ nhé.', dir: 'Con chọn đẩy hay kéo?', str: 'Mình đẩy xe. Con chọn nhẹ hay mạnh?', both: 'Con chọn hai nút rồi bấm Chạy nhé.', manh: 'Mạnh', nhe: 'Nhẹ',
    wday: 'Con đẩy, nên xe đi ra xa quái.', wkeo: 'Con kéo, nên xe lại gần quái.', side: 'Lá cờ lại ở phía bên kia.', over: 'Lực mạnh quá, xe đi qua cờ rồi.', under: 'Lực nhẹ quá, xe chưa tới cờ.', got: 'Xe tới đúng cờ rồi!',
    sort: 'Con nhìn mũi tên rồi chọn đẩy hay kéo nhé.', tday: 'Con tìm hết các hình đang đẩy nhé.', tkeo: 'Con tìm hết các hình đang kéo nhé.',
    force: 'Lực nào làm xe chạy như thế?', far: 'Xe đi xa là nhờ lực mạnh.', near: 'Xe đi một chút là do lực nhẹ.',
    pond: 'Bóng sắp lăn xuống nước. Đẩy thế nào để bóng dừng?', goal: 'Đẩy thế nào để bóng vào lưới nhanh hơn?', turn: 'Đẩy thế nào để bóng rẽ tới lá cờ?', bNguoc: 'Đẩy ngược lại thì bóng chậm dần rồi dừng.', bTheo: 'Đẩy từ phía sau thì bóng lăn nhanh hơn.', bBen: 'Đẩy từ bên cạnh thì bóng rẽ sang bên kia.',
    rule: 'Mạnh đi hai ô, nhẹ đi một ô.', first: 'Lần một.', then: 'Lần hai.', where: 'Xe dừng ở lá cờ màu nào?', mid: 'Sau lần một, xe mới ở đây.',
    fair: 'Mình thử xem đường nào xe đi xa hơn.', fair2: 'Muốn công bằng, chỉ con đường được khác nhau.', fair3: 'Con chỉnh xe ở dưới nhé.', fStr: 'Hai lực đẩy chưa giống nhau.', fLoad: 'Hai xe chở đồ chưa giống nhau.',
    same: 'Ba xe được đẩy mạnh như nhau.', qfar: 'Con đoán xem xe nào đi xa nhất?', qnear: 'Con đoán xem xe nào dừng sớm nhất?', go: 'Mình chạy thử nhé!', san: 'Sàn trơn nên bánh xe lăn dễ.', tham: 'Thảm xù xì, giữ bánh xe lại một chút.', cat: 'Cát mềm, bánh xe bị lún nên đi khó.',
    ramp: 'Mình thả ba xe từ trên dốc xuống.', cao: 'Dốc cao thì xe lao nhanh, đi rất xa.', vua: 'Dốc này cao vừa thôi.', thap: 'Dốc thấp thì xe chậm, dừng sớm.',
    end: 'Công trường xong việc rồi! Con dùng lực giỏi quá!',
  };
  const MV = { 2: ['Đẩy mạnh', 'A big push!'], 1: ['Đẩy nhẹ', 'A small push!'], '-1': ['Kéo nhẹ', 'A small pull!'], '-2': ['Kéo mạnh', 'A big pull!'] };
  // nút lệnh: bàn tay và mũi tên (quái đứng bên trái xe)
  const HAND = p => arm(4, 66, p ? 34 : 38, 66, A, p, 1.5) + (p ? crate(42, 46, 40) : `<path d="M44 66H56" ${st}/>` + crate(56, 46, 40));
  const mv = m => { const w = Math.abs(m) === 2; return HAND(m > 0) + (m > 0 ? arr(w ? 14 : 34, 24, w ? 92 : 64, 24, w ? 1.6 : .85) : arr(w ? 92 : 66, 24, w ? 14 : 36, 24, w ? 1.6 : .85)); };

  const CSS = `
.q_daykeo3 .K3-card.pic{width:238px;height:240px}.q_daykeo3 .K3-card.pic .K3-p{width:172px;height:172px}
.q_daykeo3 .Q-item{height:274px;min-width:250px}.q_daykeo3 .Q-item .K3-p{width:196px;height:196px}.q_daykeo3 .Q-bin>.K3-p{width:132px;height:132px}
.DK-box{width:826px;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K};overflow:hidden;background:#cfeeff;flex:none}.DK-box>svg{display:block;width:100%}
.q_daykeo3 .K3-card.DK-b{min-width:0;width:140px;height:144px;padding:4px;font-size:32px;gap:0}.DK-b svg{width:86px;height:86px}
.q_daykeo3 .K3-card.DK-b.on{background:#ffe680;transform:translateY(-8px)}
.q_daykeo3 .K3-card.DK-run{background:#7ed957;min-width:0;width:150px;height:144px;padding:4px;font-size:34px;color:${K}}.DK-run i{font-style:normal;font-size:56px;line-height:1}
.q_daykeo3 .DK-auto .Q-ok:not(.glow){display:none}.q_daykeo3 .K3-cards{gap:18px}
.DK-hint{display:flex;align-items:center;gap:24px}.DK-hint .K3-p{width:290px;height:290px}.DK-hint b{font-size:88px}
.DK-gr{display:grid;grid-template-columns:repeat(3,236px);gap:22px}.DK-gr button{height:236px;border:6px solid ${K};border-radius:30px;background:#fffaf0;padding:22px}.DK-gr svg{width:100%;height:100%;overflow:visible}
.DK-cmd{display:flex;gap:26px;justify-content:center}.DK-cmd div{height:118px;padding:0 18px 0 8px;border-radius:26px;border:6px solid ${K};background:#fffaf0;display:flex;align-items:center;gap:8px;font-size:34px;font-weight:900;transition:transform .2s}.DK-cmd svg{width:100px;height:100px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9b8"/><circle cx="1130" cy="200" r="60" fill="#ffc93d"/><path d="M0 520Q200 400 420 520T860 500T1280 520V800H0Z" fill="#f0b86c"/><g opacity=".75" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M70 640V150H96V640M70 210L96 250M96 210L70 250M70 330L96 370M96 330L70 370M70 450L96 490M96 450L70 490" fill="#ffd23f"/><path d="M20 150H330V172H20Z" fill="#ffd23f"/><path d="M290 172V260" fill="none"/><path d="M262 260H318V300H262Z" fill="#e0725c"/></g><path d="M0 660H1280V800H0Z" fill="#b9793f"/><path d="M0 660H1280" stroke="${K}" stroke-width="5"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 96 - 10} 690h48l-28 34h-48z" fill="${i % 2 ? '#ffd23f' : '#4a4560'}" opacity=".5"/>`).join('')}</svg>`;

  // ---- xe nhỏ (gốc ở giữa, sát đường)
  const cart = (full, col = '#ffc93d') => `${full ? `${crate(-34, -84, 30)}${crate(2, -84, 30)}` : ''}<path d="M-46-56H46L36-20H-36Z" fill="${col}" ${st} stroke-width="5"/><path d="M-46-48H-60" ${st} stroke-width="6"/>${wh(-22, -11, 11)}${wh(22, -11, 11)}`;
  const flagS = (x, y, f = '#ff3d4f') => `<path d="M${x} ${y}V${y - 128}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M${x} ${y - 126}L${x + 50} ${y - 106}L${x} ${y - 86}Z" fill="${f}" ${st}/>`;
  const X0 = 500, STEP = 116, GY = 262, sx = m => X0 + m * STEP;
  const ease = t => 1 - (1 - t) ** 2.4;
  // đường ray 5 ô: quái tay dài đứng bên trái. flags: [{ at, col }]; hide = giấu mũi tên lực
  function track(c, flags, hide) {
    const el = G.el('div', 'DK-box'); let pos = 0, hand = 0;
    el.innerHTML = `<svg viewBox="0 0 860 330"><path d="M0 ${GY}H860V330H0Z" fill="#c98f55"/><path d="M0 ${GY}H860" stroke="${K}" stroke-width="6"/>${[-2, -1, 0, 1, 2].map(m => `<rect x="${sx(m) - 50}" y="${GY + 14}" width="100" height="24" rx="12" fill="${m ? '#ffe9b8' : '#fff'}" stroke="${K}" stroke-width="4"/>`).join('')}${flags.map(f => flagS(sx(f.at) + 8, GY, f.col)).join('')}<g class="m"></g><g class="c">${cart(0)}</g><g class="a"></g></svg>`;
    const M = el.querySelector('.m'), T = el.querySelector('.c'), R = el.querySelector('.a');
    const draw = (m = 0, on = 0) => {
      const x = sx(pos), h = m > 0 ? hand : x - 60, lean = m > 0 ? 10 * on : m < 0 ? -12 * on : 0;
      M.innerHTML = mon(82, GY, 2.7, A, 1, lean);
      T.setAttribute('transform', `translate(${x} ${GY})`);
      R.innerHTML = arm(112, GY - 62, h - (m > 0 ? 4 : 0), GY - 48, A, m > 0, 1.9) + (on && !hide ? (w => m > 0 ? arr(x - (w ? 70 : 30), 92, x + (w ? 70 : 30), 92, w ? 2.6 : 1.5) : arr(x + (w ? 70 : 30), 92, x - (w ? 70 : 30), 92, w ? 2.6 : 1.5))(Math.abs(m) === 2) : '');
    };
    const go = async m => {
      const from = pos, to = pos + m, h0 = sx(from) - 60, n = 30; hand = h0;
      draw(m, .4); await c.nap(300); G.sfx('pop');
      for (let i = 1; i <= n; i++) { pos = from + (to - from) * ease(i / n); hand = Math.min(sx(pos) - 60, h0 + 46); draw(m, 1); await c.nap(30); }
      pos = to; draw(); await c.nap(200);
    };
    draw();
    return { el, go, set(p) { pos = p; draw(); } };
  }
  // các làn đường đua. L: [{ surf, big, full, d }]; dốc: { h, d }
  const SURF = {
    san: { t: 'Sàn trơn', f: '#ffd9a0', d: 590, deco: y => `<path d="M0 ${y + 22}H860M150 ${y}V${y + 22}M420 ${y}V${y + 22}M690 ${y}V${y + 22}" stroke="#d39a52" stroke-width="3"/><path d="M230 ${y + 11}h70M520 ${y + 11}h90" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` },
    tham: { t: 'Thảm dày', f: '#e2506a', d: 330, deco: y => `<path d="M0 ${y + 2}${Array.from({ length: 72 }, () => 'l6-9 6 9').join('')}" fill="#e2506a" stroke="#8f2238" stroke-width="2.5"/><path d="M0 ${y + 22}H860" stroke="#ffd23f" stroke-width="7" stroke-dasharray="16 12"/>` },
    cat: { t: 'Cát', f: '#f3cf6b', d: 140, deco: y => `<path d="M0 ${y + 4}${Array.from({ length: 18 }, () => 'q12-16 24 0t24 0').join('')}V${y + 30}H0Z" fill="#f3cf6b" stroke="#b98a25" stroke-width="2.5"/>${Array.from({ length: 44 }, (_, i) => `<circle cx="${i * 20 + 8}" cy="${y + 14 + (i * 7) % 16}" r="2.6" fill="#a87527"/>`).join('')}` },
  };
  const sPic = s => `<svg x="4" y="8" width="92" height="84" viewBox="120 40 150 137" style="overflow:hidden"><rect x="120" y="110" width="150" height="67" fill="${SURF[s].f}"/><g transform="translate(0 110)">${SURF[s].deco(0)}${s === 'san' ? '' : `<g transform="translate(0 26)">${SURF[s].deco(0)}</g>`}</g><g transform="translate(196 ${s === 'cat' ? 116 : 110})">${cart(0)}</g></svg>`;
  function lanes(c, L, H) {
    const el = G.el('div', 'DK-box'), y = i => H * (i + 1) - 34, X = 196; let k = 0;
    const at = (l, t) => l.h && !t ? [38, -l.h, 0] : l.h ? (t < .35 ? [70 + 200 * (t / .35) ** 1.6, -l.h * (1 - (t / .35) ** 1.6), Math.atan2(l.h, 200) * 57.3] : [270 + l.d * ease((t - .35) / .65), 0, 0]) : [X + l.d * ease(t), 0, 0];
    const draw = () => {
      el.innerHTML = `<svg viewBox="0 0 860 ${H * L.length}">${L.map((l, i) => {
        const [x, dy, r] = at(l, k), S = SURF[l.surf], Y = y(i);
        return `<rect y="${H * i}" width="860" height="${H}" fill="${i % 2 ? '#e2f5ff' : '#cfeeff'}"/><rect y="${Y}" width="860" height="34" fill="${S ? S.f : '#c9c4dd'}"/><path d="M0 ${Y}H860" stroke="${K}" stroke-width="4"/>${S ? S.deco(Y) : ''}${l.h ? `<path d="M0 ${Y}V${Y - l.h}H70L270 ${Y}Z" fill="${l.col}" ${st}/>` : mon(60, Y, 1.5, A, 1, k ? 8 : 0) + arm(78, Y - 34, k ? 146 : X - 48, Y - 32, A, 1, 1.2) + (k ? '' : arr(X + 60, Y - 40, X + (l.big ? 170 : 104), Y - 40, l.big ? 2 : 1))}<g transform="translate(${x} ${Y + dy + (l.surf === 'cat' ? 4 : 0)}) rotate(${r}) scale(${l.h ? .62 : .8})">${cart(l.full, l.cc)}</g>${i ? `<path d="M0 ${H * i}H860" stroke="${K}" stroke-width="5"/>` : ''}`;
      }).join('')}</svg>`;
    };
    draw();
    return { el, draw, async run() { G.sfx('pop'); for (let i = 1; i <= 46; i++) { k = i / 46; draw(); await c.nap(32); } await c.nap(250); } };
  }

  function rounds(c, lv) {
    const btn = (svg, t) => G.el('button', 'K3-card DK-b', pic(svg) + `<span>${t}</span>`);
    const BUT = () => ({ p: btn(HAND(1) + arr(28, 24, 76, 24, 1.3), 'Đẩy'), k: btn(HAND(0) + arr(76, 24, 28, 24, 1.3), 'Kéo'), n: btn('🪶', 'Nhẹ'), m: btn('💪', 'Mạnh') });
    // đưa xe tới cờ. mode: dir (chỉ chọn đẩy/kéo), str (chỉ chọn nhẹ/mạnh), both
    const chay = (goal, mode) => () => {
      const T = track(c, [{ at: goal, col: '#ff3d4f' }]), box = T.el; let d = 0, s = 0, B, run, row, busy = false, res = null;
      const fresh = () => { d = mode === 'str' ? 1 : 0; s = mode === 'dir' ? 2 : 0; res = null; paint(); T.set(0); };
      const paint = () => { B.p.classList.toggle('on', d === 1); B.k.classList.toggle('on', d === -1); B.n.classList.toggle('on', s === 1); B.m.classList.toggle('on', s === 2); };
      const fire = async () => { const ear = box.closest('.K3-scene').querySelector('.K3-ear'); busy = ear.disabled = true; await T.go(d * s); res = d * s; busy = ear.disabled = false; row.querySelector('.Q-ok').click(); };
      G.Q._saidDone = true;
      return c.make({
        key: `xe-${mode}-${goal}`, label: `Đưa xe tới cờ: ${MV[goal][0].toLowerCase()}`,
        build(host, api) {
          host.append(box); row = api.row; row.classList.add('DK-w'); row.parentNode.classList.add('DK-auto'); B = BUT();
          const pick = (b, f, say) => api.on(b, async () => { if (busy || res !== null) return; f(); paint(); G.say(say); if (mode !== 'both') await fire(); });
          pick(B.p, () => { d = 1; }, EN('push')); pick(B.k, () => { d = -1; }, EN('pull')); pick(B.n, () => { s = 1; }, P.nhe); pick(B.m, () => { s = 2; }, P.manh);
          if (mode !== 'str') row.append(B.p, B.k); if (mode !== 'dir') row.append(B.n, B.m);
          if (mode === 'both') {
            run = G.el('button', 'K3-card DK-run', '<i>▶</i>Chạy'); row.append(run);
            api.on(run, async () => { if (busy || res !== null) return; if (!d || !s) { G.sfx('wrong'); (d ? [B.n, B.m] : [B.p, B.k]).forEach(b => c.retrigger(b, 'bad')); return; } await fire(); });
          }
          fresh();
        },
        ready: () => res !== null, check: () => res === goal || { d, s, m: res }, reset: fresh,
        wrong() { d = mode === 'str' ? 1 : goal > 0 ? -1 : 1; s = mode === 'dir' ? 2 : 3 - Math.abs(goal); if (mode === 'both' && coin()) d = -d; res = d * s; paint(); T.set(res); },
        async solve(fast) { d = Math.sign(goal); s = Math.abs(goal); paint(); if (fast) T.set(goal); else { if (run) run.remove(); await T.go(goal); } res = goal; },
        ask: () => c.say([P.flag, P[mode]]),
        explain: async r => { await c.lit(r.d > 0 ? B.p : B.k, r.d > 0 ? P.wday : P.wkeo); await c.say(r.d !== Math.sign(goal) ? P.side : r.s > Math.abs(goal) ? P.over : P.under); },
        brief: r => c.say(r.d !== Math.sign(goal) ? P.side : r.s > Math.abs(goal) ? P.over : P.under),
        after: async () => { box.parentNode.closest('.DK-auto').classList.remove('DK-auto'); row.style.visibility = 'hidden'; await c.say([P.got, EN(MV[goal][1])]); },
      });
    };
    // chọn hình cùng loại với hình mẫu
    const chon = (p, k) => () => {
      const o = one(p ? KEO : DAY);
      return c.choice({
        key: `hinh-${p ? 'day' : 'keo'}-${k}`, label: `Chọn hình đang ${p ? 'đẩy' : 'kéo'}`, scene: G.el('div', 'K3-panel DK-hint', `<span class="K3-p">${pic(p ? IT.thung.d : KEOTHUNG)}</span><b>${p ? 'push' : 'pull'}</b>`),
        options: [k, o].map(x => ({ x, ok: x === k, cls: 'pic', html: card(art(x, coin()), IT[x].t) })),
        ask: () => c.say([p ? P.day : P.keo, EN(p ? 'push' : 'pull'), p ? P.qday : P.qkeo]), explain: async (e, el) => { await c.lit(el, IT[e.x].vi); await c.say(p ? P.rday : P.rkeo); }, brief: () => c.say(p ? P.rday : P.rkeo), after: () => c.say([IT[k].vi, EN(IT[k].en)]),
      });
    };
    const xep = ks => () => c.sort({
      key: 'phan-loai', label: 'Phân loại đẩy và kéo', bins: [{ id: 1, html: `<span class="K3-p">${pic(IT.thung.d)}</span>Đẩy` }, { id: 0, html: `<span class="K3-p">${pic(KEOTHUNG)}</span>Kéo` }],
      items: ks.map(k => ({ k, bin: IT[k].p, html: card(art(k, coin()), IT[k].t) })), ask: () => c.say(P.sort),
      explain: async (it, b, api) => { await c.lit(api.el, IT[it.k].vi); await c.say(it.bin ? P.rday : P.rkeo); }, brief: it => c.say(IT[it.k].vi), placed: it => c.say(EN(IT[it.k].en)),
    });
    const tim = p => () => {
      const box = G.el('div', 'DK-gr'), T = G.shuffle([...any(DAY, 3), ...any(KEO, 3)]).map(k => ({ k, ok: IT[k].p === p, el: G.el('button', '', pic(art(k, coin()))) })); T.forEach(t => box.append(t.el));
      return c.tap({ key: 'tim-' + (p ? 'day' : 'keo'), label: `Tìm hết hình đang ${p ? 'đẩy' : 'kéo'}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)), ask: () => c.say([p ? P.tday : P.tkeo, EN(p ? 'push' : 'pull')]), explain: async t => { await c.lit(t.el, IT[t.k].vi); await c.say(p ? P.rday : P.rkeo); }, found: t => c.say(EN(IT[t.k].en)) });
    };
    // xem xe chạy, đoán lực
    const doan = m => () => {
      const T = track(c, [], true), why = o => c.say(o.x === -m ? (m > 0 ? P.rday : P.rkeo) : Math.abs(m) === 2 ? P.far : P.near), show = async () => { T.set(0); await c.nap(250); await T.go(m); };
      return c.choice({
        key: 'doan-luc-' + m, label: `Xem xe chạy, đoán lực: ${MV[m][0].toLowerCase()}`, scene: T.el, options: [m, -m, Math.sign(m) * (3 - Math.abs(m))].map(x => ({ x, ok: x === m, cls: 'pic', html: card(mv(x), MV[x][0]) })),
        ask: async () => { await show(); await c.say(P.force); },
        explain: async o => { await show(); await why(o); }, brief: why, after: () => c.say(EN(MV[m][1])),
      });
    };
    // bóng đang lăn: dừng, nhanh hơn, rẽ
    const bong = kind => () => {
      const up = coin() ? -1 : 1, V = { nguoc: [-1, 0], theo: [1, 0], tren: [0, -1], duoi: [0, 1] }, side = up < 0 ? 'tren' : 'duoi', ok = { pond: 'nguoc', goal: 'theo', turn: side }[kind];
      const el = G.el('div', 'DK-box'), deco = kind === 'pond' ? `<path d="M650 60Q760 20 840 80T830 300Q740 350 670 290T650 60Z" fill="#4db4ff" ${st}/><path d="M700 130q20-14 40 0t40 0M690 220q20-14 40 0t40 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` : kind === 'goal' ? `<path d="M740 60H830V300H740" fill="#fff" fill-opacity=".6" ${st} stroke-width="9"/><path d="M765 60V300M790 60V300M812 60V300M740 100H830M740 140H830M740 180H830M740 220H830M740 260H830" stroke="${K}" stroke-width="2"/>` : flagS(400, up < 0 ? 134 : 352);
      el.innerHTML = `<svg viewBox="0 0 860 360"><rect width="860" height="360" fill="#8fdc6e"/>${[0, 2, 4].map(i => `<rect x="${i * 172}" width="172" height="360" fill="#7fd05e"/>`).join('')}${deco}<g class="t"><path d="M60 158H240M30 180H250M60 202H240" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="46 20"/></g><g class="b"></g></svg>`;
      const b = el.querySelector('.b'), at = (x, y, h) => { b.innerHTML = `<g transform="translate(${x} ${y})">${em('⚽', 0, 29, 80)}</g>${h || ''}`; };
      const START = 300; at(START, 180);
      const kick = (x, y, v) => { const [a, d] = V[v]; return arr(x - a * 150, y - d * 150, x - a * 48, y - d * 48, 2.4); };
      const run = async v => {
        for (let i = 0; i < 12; i++) { at(START + i * 8, 180); await c.nap(35); }
        const x0 = START + 96, [a, d] = V[v]; G.sfx('pop'); at(x0, 180, kick(x0, 180, v)); await c.nap(500);
        for (let i = 1; i <= 26; i++) { const t = i / 26; at(v === 'theo' ? x0 + (kind === 'goal' ? 390 : 260) * t : v === 'nguoc' ? x0 + 34 * ease(t) : x0 + 20 * t, 180 + d * 105 * t); await c.nap(v === 'theo' ? 18 : 32); }
      };
      const CP = v => { const [a, d] = V[v], hx = 50 - a * 40, hy = 50 - d * 40; return em('⚽', 50 + a * 26, 62 + d * 26, 36) + arr(hx - a * 6, hy - d * 6, 50 + a * 6, 50 + d * 6, 1.7); };
      const why = v => v === 'nguoc' ? P.bNguoc : v === 'theo' ? P.bTheo : P.bBen;
      return c.choice({
        key: `bong-${kind}`, label: `Đẩy bóng để ${{ pond: 'dừng lại', goal: 'nhanh hơn', turn: 'rẽ hướng' }[kind]}`, scene: el, options: (kind === 'turn' ? ['tren', 'duoi', 'theo'] : ['nguoc', 'theo', side]).map(v => ({ v, ok: v === ok, cls: 'pic', html: card(CP(v)) })),
        ask: () => c.say(P[kind]), explain: async o => { await run(o.v); await c.say(why(o.v)); at(START, 180); }, brief: o => c.say(why(o.v)), after: async () => { await run(ok); await c.say(why(ok)); },
      });
    };
    // hai lần lực: xe dừng ở đâu
    const hai = (a, b) => () => {
      const end = a + b, w = [end, a], rest = [b, -end, 1, -1, 2, -2].filter(x => !w.includes(x) && x); w.push(rest[0]);
      const FC = any(['#ff3d4f', '#3f8fff', '#ffd23f'], 3), T = track(c, w.map((at, i) => ({ at, col: FC[i] }))), box = G.el('div', 'Q-stack'), cmd = G.el('div', 'DK-cmd'), ch = [a, b].map(m => G.el('div', '', pic(mv(m)) + MV[m][0])); cmd.append(...ch); box.append(cmd, T.el);
      const tell = async () => { await c.say(P.first); await c.lit(ch[0], MV[a][0]); await c.say(P.then); await c.lit(ch[1], MV[b][0]); };
      return c.choice({
        key: `hai-${a}-${b}`, label: `${MV[a][0]} rồi ${MV[b][0].toLowerCase()}: xe dừng ở đâu`, scene: box, options: w.map((at, i) => ({ at, ok: !i, cls: 'num', html: `<svg viewBox="0 0 70 134" width="80" height="128"><g transform="translate(0 2)">${flagS(12, 130, FC[i])}</g></svg>` })),
        ask: async () => { await tell(); await c.say([P.rule, P.where]); }, explain: async () => { await T.go(a); await c.lit(ch[0], P.mid); await c.lit(ch[1], MV[b][0]); T.set(0); }, brief: () => c.say(P.rule), after: async () => { await T.go(a); await T.go(b); await c.say(P.got); },
      });
    };
    // thử nghiệm công bằng: chỉnh xe dưới giống xe trên, chỉ đường khác
    const congbang = s2 => () => {
      const top = { surf: 'san', big: coin(), full: coin() }, low = { surf: s2, big: !top.big, full: !top.full, cc: '#7fd3ff' }, start = { ...low }; let R, B;
      const dist = l => SURF[l.surf].d * (l.big ? 1 : .55); [top, low].forEach(l => { l.d = 0; });
      const set = o => { Object.assign(low, o); R.draw(); B.n.classList.toggle('on', !low.big); B.m.classList.toggle('on', low.big); B.e.classList.toggle('on', !low.full); B.f.classList.toggle('on', low.full); };
      return c.make({
        key: 'cong-bang-' + s2, label: 'Thử nghiệm công bằng: chỉ đổi mặt đường',
        build(host, api) {
          R = lanes(c, [top, low], 172); host.append(R.el); const svg = f => `<g transform="translate(50 92) scale(.86)">${cart(f, '#7fd3ff')}</g>`;
          B = { ...BUT(), e: btn(svg(0), 'Trống'), f: btn(svg(1), 'Chở đồ') };
          [[B.n, { big: false }], [B.m, { big: true }], [B.e, { full: false }], [B.f, { full: true }]].forEach(([b, o]) => { api.row.append(b); api.on(b, () => set(o)); }); set({});
        },
        check: () => low.big !== top.big ? 'fStr' : low.full !== top.full ? 'fLoad' : true, reset: () => set({ big: start.big, full: start.full }), wrong: () => set(coin() ? { big: top.big, full: !top.full } : { big: !top.big, full: top.full }),
        async solve(fast) { if (!fast) await c.nap(400); set({ big: top.big }); if (!fast) await c.nap(700); set({ full: top.full }); },
        ask: () => c.say([P.fair, P.fair2, P.fair3]), explain: r => c.say([P[r], P.fair2]), brief: r => c.say(P[r]),
        after: async () => { [top, low].forEach(l => { l.d = dist(l); }); await c.say(P.go); await R.run(); await c.say(P.san); await c.say(P[s2]); },
      });
    };
    // đoán trước rồi thử: ba mặt đường hoặc ba dốc
    const dua = (doc, far) => () => {
      const L = doc ? [['cao', 64, 500, '#ff9a3d'], ['vua', 40, 300, '#ffd23f'], ['thap', 18, 130, '#7ed957']].map(([id, h, d, col]) => ({ id, h, d, col })) : Object.keys(SURF).map(id => ({ id, surf: id, big: 1, d: SURF[id].d }));
      const ok = far ? L[0] : L[2], R = lanes(c, G.shuffle([...L]), doc ? 142 : 124);
      return c.choice({
        key: `${doc ? 'doc' : 'duong'}-${far ? 'xa' : 'gan'}`, label: `${doc ? 'Dốc' : 'Mặt đường'} nào xe ${far ? 'đi xa nhất' : 'dừng sớm nhất'}`, scene: R.el,
        options: L.map(l => ({ l, ok: l === ok, cls: 'pic', html: doc ? card(`<path d="M4 88V${88 - l.h * 1.05}H22L78 88Z" fill="${l.col}" ${st}/><path d="M2 88H98" ${st}/><g transform="translate(19 ${88 - l.h * 1.05}) scale(.28)">${cart(0)}</g>`) : card(sPic(l.surf), SURF[l.surf].t) })),
        ask: () => c.say([doc ? P.ramp : P.same, far ? P.qfar : P.qnear]), explain: (o, el) => c.lit(el, P[o.l.id]), brief: () => c.say(P[ok.id]), after: async () => { await c.say(P.go); await R.run(); await c.say(P[ok.id]); },
      });
    };
    const h2 = any([[2, -1], [-2, 1], [1, 1], [-1, -1], [1, -2], [-1, 2]], 2), g2 = one([[1, -2], [2, -1], [1, -1], [2, -2]]);
    if (lv === 1) return [chon(1, one(DAY.filter(k => k !== 'thung'))), chay(coin() ? 2 : -2, 'dir'), chay(one([1, 2]), 'str'), chon(0, one(KEO)), xep([...any(DAY, 2), ...any(KEO, 2)])];
    if (lv === 2) return [chay(g2[0], 'both'), xep(coin() ? [...any(DAY, 3), ...any(KEO, 2)] : [...any(DAY, 2), ...any(KEO, 3)]), doan(one([2, 1, -1, -2])), chay(g2[1], 'both'), tim(coin() ? 1 : 0), bong(one(['pond', 'goal']))];
    return [hai(...h2[0]), dua(0, coin()), congbang(one(['tham', 'cat'])), bong(one(['turn', 'pond'])), dua(1, coin()), hai(...h2[1])];
  }

  G.Q.add({
    id: 'daykeo', fresh: true, area: 'kh', skill: 'kh.luc', trains: ['kh.vatlieu', 'en.tu'],
    title: 'Đẩy Hay Kéo?', icon: '🛒', who: '👷',
    story: h => `${h} ơi, xe nhỏ cần tới đúng chỗ. Giúp quái với!`,
    goals: ['Mình tập đẩy và kéo nhé.', 'Mình chọn cả hướng và lực nhé.', 'Thử thách khó đây! Mình đoán trước rồi chạy thử nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...IDS.flatMap(k => [IT[k].vi, EN(IT[k].en)]), ...Object.values(MV).flatMap(([v, e]) => [v, EN(e)]), EN('push'), EN('pull')],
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

