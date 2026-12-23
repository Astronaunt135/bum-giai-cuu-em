// ===== Bài "Đường Nhảy Số" (id 'hop') — tia số 0–20 trên đá qua suối, nhảy thêm / nhảy lùi =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- dữ liệu (hữu hạn, dùng chung cho run & phrases)
  function allProblems() {
    const out = [];
    for (let s = 0; s <= 20; s++) for (let k = 1; k <= 5; k++) {
      if (s + k <= 20) out.push({ s, k, d: 1 });
      if (s - k >= 0) out.push({ s, k, d: -1 });
    }
    return out;
  }
  const tgt = p => p.s + p.d * p.k;
  // pool theo hướng + mức độ
  function pool(d, lv) {
    return allProblems().filter(p => {
      if (p.d !== d) return false;
      const t = tgt(p);
      if (d === 1) return lv === 1 ? p.k <= 3 && t <= 10 && p.s >= 1 : lv === 2 ? p.k >= 2 && p.k <= 4 && t >= 8 : p.k >= 3 && t >= 10;
      return lv === 1 ? p.k <= 2 && p.s <= 10 : lv === 2 ? p.k >= 2 && p.k <= 3 : p.k >= 3;
    });
  }

  const T = {
    start: 'Mình làm xong việc này đã!',
    intro: ['Chào mừng con đến Đường Nhảy Số!', 'Mỗi hòn đá là một số.'],
    right: 'Nhảy thêm thì đi sang phải, số to hơn.',
    left: 'Nhảy lùi thì đi sang trái, số nhỏ hơn.',
    q: p => 'Bạn ếch đang ở số ' + N(p.s) + ', ' + (p.d > 0 ? 'nhảy thêm ' : 'nhảy lùi ') + N(p.k) + ' bước thì tới số mấy?',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    // giảng khi sai
    wrongDirR: 'Nhảy thêm là đi sang phải nhé.',
    wrongDirL: 'Nhảy lùi là đi sang trái nhé.',
    stay: 'Bạn ếch phải nhảy đi chứ, không đứng yên.',
    less: 'Con nhảy thiếu một bước rồi.',
    more: 'Con nhảy thừa một bước rồi.',
    countSteps: 'Mình cùng đếm từng bước nhé.',
    quick: 'Mình đếm lại nhanh nhé.',
    why: 'Con biết vì mình đếm đúng số bước nhảy.',
    so: p => cap(N(p.s)) + (p.d > 0 ? ' nhảy thêm ' : ' nhảy lùi ') + N(p.k) + ' bước là ' + N(tgt(p)) + '.',
    askAgain: 'Con chọn lại nào.',
    skipHere: 'Hòn đá bạn ếch đang đứng thì không đếm, mình đếm từ hòn đá kế bên.',   // thẻ ôn
    tapThis: t => 'Con chạm vào đá số ' + N(t) + ' nhé.',
    levelUp: 'Giỏi lắm! Mình nhảy xa hơn nhé.',
    end: 'Bạn ếch qua suối rồi!',
    stars: n => 'Con được ' + N(n) + ' sao!',
  };

  const FROG = `<svg viewBox="0 0 120 100" width="100%" height="100%"><g stroke="#2b2140" stroke-width="5" stroke-linejoin="round">
    <ellipse cx="22" cy="86" rx="18" ry="9" fill="#5cc94a"/><ellipse cx="98" cy="86" rx="18" ry="9" fill="#5cc94a"/>
    <ellipse cx="60" cy="66" rx="44" ry="28" fill="#6fd65a"/>
    <ellipse cx="60" cy="74" rx="26" ry="15" fill="#fff3c4" stroke-width="3.5"/>
    <circle cx="36" cy="34" r="17" fill="#6fd65a"/><circle cx="84" cy="34" r="17" fill="#6fd65a"/>
    <circle cx="36" cy="33" r="9" fill="#fff" stroke-width="3"/><circle cx="84" cy="33" r="9" fill="#fff" stroke-width="3"/></g>
    <circle cx="38" cy="34" r="5" fill="#2b2140"/><circle cx="86" cy="34" r="5" fill="#2b2140"/>
    <circle cx="40" cy="31" r="2" fill="#fff"/><circle cx="88" cy="31" r="2" fill="#fff"/>
    <path d="M 44 58 Q 60 70 76 58" fill="none" stroke="#2b2140" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="30" cy="60" rx="7" ry="4" fill="#ff9ec4"/><ellipse cx="90" cy="60" rx="7" ry="4" fill="#ff9ec4"/></svg>`;

  const CSS = `
  .H2{position:absolute;inset:0;overflow:hidden;font-family:inherit;color:#2b2140}
  .H2-bg{position:absolute;inset:0;background:linear-gradient(#7fd3ff 0%,#c6ecff 36%,#7ed957 36%,#5fc23e 100%)}
  .H2-river{position:absolute;left:-20px;right:-20px;top:445px;height:120px;background:linear-gradient(#5ab8f0,#3a96d8);border-top:6px solid #2b2140;border-bottom:6px solid #2b2140;border-radius:30px}
  .H2-river:before,.H2-river:after{content:"";position:absolute;left:0;right:0;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 40px,transparent 40px 110px);animation:H2-flow 3s linear infinite}
  .H2-river:before{top:24px}.H2-river:after{top:84px;animation-duration:4.4s}
  @keyframes H2-flow{from{background-position:0 0}to{background-position:220px 0}}
  .H2-top{position:absolute;top:14px;left:14px;height:96px;display:flex;align-items:center;gap:18px;z-index:5;right:240px}
  .H2-home{width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .H2-prog{flex:1;display:flex;gap:10px;justify-content:center;align-items:center;background:rgba(255,250,240,.85);border-radius:48px;padding:10px 20px;height:76px}
  .H2-pi{width:52px;height:52px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:30px;border:4px solid #fff}
  .H2-pi.done{background:#fff3c4;border-color:#ffd23f}.H2-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .H2-q{position:absolute;left:250px;right:250px;top:130px;height:140px;background:#fffaf0;border:6px solid #2b2140;border-radius:40px;display:flex;align-items:center;justify-content:center;gap:26px;font-size:96px;font-weight:900;box-shadow:0 8px 0 rgba(0,0,0,.15);z-index:3}
  .H2-q .op{color:#ff3d7f;display:flex;align-items:center;gap:8px}.H2-q .op.l{color:#7a4cff}.H2-q .qm{color:#3aa0e0}
  .H2-q .ar{font-size:70px}
  .H2-row{position:absolute;left:0;right:0;top:300px;height:260px;z-index:4}
  .H2-stones{position:absolute;left:0;right:0;bottom:0;height:120px;display:flex;justify-content:center;gap:6px}
  .H2-st{width:100px;height:112px;border-radius:50% 50% 46% 46%/55% 55% 45% 45%;background:radial-gradient(circle at 35% 30%,#e9eef5,#b7c3d3 60%,#93a2b8);border:5px solid #2b2140;box-shadow:0 8px 0 rgba(0,0,0,.22);font-size:50px;font-weight:900;color:#2b2140;display:flex;align-items:flex-end;justify-content:center;padding:0 0 14px;position:relative;transition:transform .2s,background .2s}
  .H2-st:active{transform:translateY(4px)}
  .H2-st.here{background:radial-gradient(circle at 35% 30%,#fff6c9,#ffd23f 70%)}
  .H2-st.bad{background:radial-gradient(circle at 35% 30%,#ffd0d0,#ff8a8a 70%)}
  .H2-st.lit{background:radial-gradient(circle at 35% 30%,#e6ffd8,#8fe36a 70%)}
  .H2-st.yes{background:radial-gradient(circle at 35% 30%,#e6ffd8,#5fd13e 70%);transform:scale(1.08)}
  .H2-st.no{opacity:.45;filter:grayscale(.8)}
  .H2-st.guide{animation:H2-glow 1s ease-in-out infinite;background:radial-gradient(circle at 35% 30%,#fff6c9,#ffbf00 70%);z-index:2}
  @keyframes H2-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.95),0 8px 0 rgba(0,0,0,.22);transform:scale(1)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.22);transform:scale(1.1)}}
  .H2-st.g-locked{opacity:.85;filter:none}
  .H2-frog{position:absolute;left:0;bottom:78px;width:100px;height:84px;z-index:6;pointer-events:none;filter:drop-shadow(0 5px 0 rgba(0,0,0,.18))}
  .H2-arc{position:absolute;bottom:150px;height:90px;border:8px dashed #ff3d7f;border-bottom:0;border-radius:50% 50% 0 0/100% 100% 0 0;z-index:5;pointer-events:none;animation:H2-pop .35s}
  .H2-arc.l{border-color:#7a4cff}
  .H2-arc b{position:absolute;left:50%;top:-34px;transform:translateX(-50%);width:52px;height:52px;border-radius:50%;background:#ffd23f;border:4px solid #2b2140;font-size:32px;display:flex;align-items:center;justify-content:center}
  .H2-steps{position:absolute;left:280px;right:280px;top:600px;height:130px;display:flex;align-items:center;justify-content:center;gap:16px;z-index:4;pointer-events:none}
  .H2-chip{width:110px;height:110px;border-radius:30px;background:#fffaf0;border:5px solid #2b2140;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;font-weight:900;animation:H2-pop .35s;box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .H2-chip b{font-size:52px;line-height:1;color:#ff3d7f}.H2-chip.l b{color:#7a4cff}
  .H2-sum{background:#fffaf0;border:5px solid #2b2140;border-radius:30px;padding:6px 28px;font-size:64px;font-weight:900;animation:H2-pop .4s;box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .H2-sum .hl{color:#ff3d7f}
  .H2-hint{position:absolute;left:280px;right:280px;top:600px;height:130px;display:flex;align-items:center;justify-content:center;gap:40px;font-size:56px;font-weight:900;z-index:4;pointer-events:none}
  .H2-hint div{background:#fffaf0;border:5px solid #2b2140;border-radius:30px;padding:8px 26px;animation:H2-pop .4s}
  .H2-bean{position:absolute;right:30px;bottom:30px;font-size:64px;line-height:1.2;text-align:right;z-index:3;pointer-events:none}
  .H2-bean svg{width:100%;height:100%}.H2-bean.hop{animation:H2-bj .5s 2}
  @keyframes H2-bj{50%{transform:translateY(-30px)}}
  .H2-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:H2-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes H2-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes H2-pop{0%{transform:scale(.3)}70%{transform:scale(1.1)}100%{transform:none}}
  .H2-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.6)}
  .H2-end .big{width:240px;height:200px;animation:H2-pop .6s}.H2-end .stars{font-size:110px;letter-spacing:10px}
  .shake{animation:H2-sh .35s}@keyframes H2-sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  `;

  function art(fn, ...a) { try { if (window.ART && typeof ART[fn] === 'function') { const v = ART[fn](...a); if (v != null && v !== '') return v; } } catch (e) {} return null; }

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'H2'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    root.appendChild(G.el('div', 'H2-bg'));
    root.appendChild(G.el('div', 'H2-river'));
    let alive = true;
    const say = async t => { if (alive) await G.say(t); };
    const top = G.el('div', 'H2-top'); root.appendChild(top);
    const home = G.el('button', 'H2-home', '🏠'); top.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const prog = G.el('div', 'H2-prog'); top.appendChild(prog);
    const TOTAL = 9, pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'H2-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'H2-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '🐸' : k === TOTAL - 1 ? '🏁' : ''; });
    const bean = G.el('div', 'H2-bean', '<div>🌷🌼</div><div>🪷🐞🌷</div>');   // trang trí bờ suối (Bum + Bean đã ở góc trái)
    root.appendChild(bean);
    const beanHop = () => { bean.classList.remove('hop'); void bean.offsetWidth; bean.classList.add('hop'); };

    const qCard = G.el('div', 'H2-q'); root.appendChild(qCard);
    const row = G.el('div', 'H2-row'); root.appendChild(row);
    const stonesBox = G.el('div', 'H2-stones'); row.appendChild(stonesBox);
    const frog = G.el('div', 'H2-frog', FROG); row.appendChild(frog);
    const bottom = G.el('div', 'H2-steps'); root.appendChild(bottom);

    let stones = [], lo = 0;
    const stoneOf = n => stones.find(b => +b.dataset.n === n);
    const cx = n => { const b = stoneOf(n); return b.offsetLeft + b.offsetWidth / 2; };
    const frogAt = n => { frog.getAnimations().forEach(a => a.cancel()); frog.style.transform = `translateX(${cx(n) - 50}px)`; };
    function drawStones(from, p) {
      lo = from; stonesBox.innerHTML = ''; stones = [];
      for (let n = lo; n <= lo + 10; n++) {
        const b = G.el('button', 'H2-st', String(n)); b.dataset.n = n;
        if (p && n === tgt(p)) b.dataset.ok = '1';
        stonesBox.appendChild(b); stones.push(b);
      }
      row.querySelectorAll('.H2-arc').forEach(a => a.remove());
    }
    async function hop(from, to, ms) {
      const x0 = cx(from) - 50, x1 = cx(to) - 50, d = G.MUTE ? 160 : ms;
      G.sfx('pop');
      const a = frog.animate([{ transform: `translateX(${x0}px)` }, { transform: `translate(${(x0 + x1) / 2}px,-80px) scale(1.08,.95)` }, { transform: `translateX(${x1}px)` }], { duration: d, easing: 'ease-in-out', fill: 'forwards' });
      await new Promise(r => { a.onfinish = r; setTimeout(r, d + 60); });
      frog.style.transform = `translateX(${x1}px)`; a.cancel();
    }
    function arc(from, to, j, left) {
      const a = Math.min(cx(from), cx(to)), w = Math.abs(cx(to) - cx(from));
      const e = G.el('div', 'H2-arc' + (left ? ' l' : ''), '<b>' + j + '</b>');
      e.style.left = (a + 6) + 'px'; e.style.width = (w - 12) + 'px'; row.appendChild(e);
    }
    function setQ(p, ans) {
      qCard.innerHTML = `<span>🐸${p.s}</span><span class="op${p.d < 0 ? ' l' : ''}"><span class="ar">${p.d > 0 ? '➡️' : '⬅️'}</span>${p.d > 0 ? '+' : '−'}${p.k}</span><span>=</span><span class="qm">${ans == null ? '?' : ans}</span>`;
    }
    function pickLo(p, avoid) {
      const a = Math.min(p.s, tgt(p)), b = Math.max(p.s, tgt(p));
      let opts = []; for (let l = Math.max(0, b - 10); l <= Math.min(10, a); l++) opts.push(l);
      const inner = opts.filter(l => l < a && l + 10 > b); if (inner.length) opts = inner;     // chừa 1 đá hai bên
      if (avoid != null && opts.length > 1) opts = opts.filter(l => l !== avoid);
      return opts[Math.floor(Math.random() * opts.length)];
    }

    // ---------- chống bấm bừa
    let unlockAt = 0, fastWarned = false, gate = false;
    const lock = () => stones.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = () => { stones.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text) { gate = true; await G.askWait(text, stones); gate = false; unlockAt = performance.now(); }
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    function waitTap(guideN) {
      return new Promise(res => stones.forEach(b => b.onclick = async () => {
        if (!alive || gate || b.disabled) return;
        if (guideN != null && +b.dataset.n !== guideN) { shake(b); G.sfx('tap'); return; }   // đang dẫn tay: chỉ rung
        if (performance.now() - unlockAt < 600) {
          shake(b);
          if (!fastWarned) { fastWarned = true; gate = true; lock(); await say(T.fast); unlock(); gate = false; }
          return;
        }
        stones.forEach(x => x.onclick = null); res(+b.dataset.n);
      }));
    }

    // ---------- giảng giải: ếch nhảy từng bước, đếm to
    async function teach(p, picked, brief) {
      const t = tgt(p);
      if (!brief) {
        if (picked === p.s) await say(T.stay);
        else if ((picked - p.s) * p.d < 0) await say(p.d > 0 ? T.wrongDirR : T.wrongDirL);
        else if (Math.abs(picked - p.s) === p.k - 1) await say(T.less);
        else if (Math.abs(picked - p.s) === p.k + 1) await say(T.more);
        if (!alive) return;
        await say(T.countSteps);
      } else await say(T.quick);
      if (!alive) return;
      stones.forEach(b => b.classList.remove('bad'));
      stoneOf(p.s).classList.add('here');
      bottom.innerHTML = '';
      for (let j = 1; j <= p.k && alive; j++) {
        const a = p.s + p.d * (j - 1), b = a + p.d;
        arc(a, b, j, p.d < 0);
        await hop(a, b, 520);
        stoneOf(b).classList.add('lit');
        bottom.appendChild(G.el('div', 'H2-chip' + (p.d < 0 ? ' l' : ''), '<span>👣</span><b>' + j + '</b>'));
        if (!brief) await say(N(j)); else await G.sleep(350);
      }
      if (!alive) return;
      bottom.innerHTML = `<div class="H2-sum">${p.s} ${p.d > 0 ? '+' : '−'} ${p.k} = <span class="hl">${t}</span></div>`;
      await say(brief ? T.so(p) : [T.so(p), T.why]);
      await G.sleep(500);
      bottom.innerHTML = '';
    }

    async function question(i, p) {
      setProg(i); setQ(p); bottom.innerHTML = '';
      drawStones(pickLo(p), p); frogAt(p.s); stoneOf(p.s).classList.add('here');
      G.learn.q(pid(p));
      await ask(T.q(p));
      if (!alive) return false;
      let first = true, wrong = 0, hand = null, guideN = null;
      while (true) {
        const n = await waitTap(guideN);
        if (!alive) return false;
        if (n === tgt(p)) break;
        first = false; wrong++;
        lock(); gate = true;
        stoneOf(n).classList.add('bad');
        await G.retry();
        if (!alive) return false;
        await teach(p, n, wrong >= 2);
        if (!alive) return false;
        // hỏi lại: dời đoạn đá (vị trí các đá đổi), ếch về chỗ cũ
        drawStones(pickLo(p, lo), p); frogAt(p.s); stoneOf(p.s).classList.add('here');
        if (wrong >= 2) {
          const r = stoneOf(tgt(p)); guideN = tgt(p);
          stones.forEach(b => { if (b !== r && b.dataset.n != p.s) b.classList.add('no'); });
          r.classList.add('guide');
          lock(); await say(T.tapThis(tgt(p))); unlock();
          hand = G.el('div', 'H2-hand', '👆'); row.appendChild(hand);
          hand.style.left = (cx(tgt(p)) - 40) + 'px'; hand.style.top = '215px';
          gate = false;
        } else {
          gate = false;
          await ask([T.askAgain, T.q(p)]);
        }
        if (!alive) return false;
      }
      if (hand) hand.remove();
      const r = stoneOf(tgt(p));
      stones.forEach(b => { b.onclick = null; b.classList.remove('guide', 'no'); });
      lock();
      for (let j = 1; j <= p.k && alive; j++) { const a = p.s + p.d * (j - 1); await hop(a, a + p.d, 300); }
      r.classList.add('yes'); setQ(p, tgt(p)); beanHop();
      const rr = r.getBoundingClientRect(); G.burst(rr.left + rr.width / 2, rr.top + rr.height / 2);
      await G.cheer();
      return first;
    }

    (async () => {
      setProg(0);
      qCard.innerHTML = '<span>🐸</span><span class="op"><span class="ar">➡️</span>+</span><span class="op l"><span class="ar">⬅️</span>−</span>';
      drawStones(5); frogAt(10); stoneOf(10).classList.add('here'); lock();
      await say(T.start);
      await say(T.intro);
      if (!alive) return;
      bottom.className = 'H2-hint'; bottom.innerHTML = '<div>➡️ + &nbsp;5 → 15</div>';
      await hop(10, 11, 350); await hop(11, 12, 350);
      await say(T.right);
      bottom.innerHTML = '<div style="color:#7a4cff">⬅️ − &nbsp;15 → 5</div>';
      await hop(12, 11, 350); await hop(11, 10, 350); await hop(10, 9, 350);
      await say(T.left);
      bottom.className = 'H2-steps'; bottom.innerHTML = '';
      if (!alive) return;
      const dirs = [1, 1, -1, 1, -1, 1, -1, 1, -1];
      const used = new Set();
      let level = 1, streak = 0, good = 0;
      for (let i = 0; i < TOTAL && alive; i++) {
        let c = pool(dirs[i], level).filter(p => !used.has(p.s + '_' + p.k + '_' + p.d));
        if (!c.length) c = pool(dirs[i], level);
        const p = c[Math.floor(Math.random() * c.length)]; used.add(p.s + '_' + p.k + '_' + p.d);
        const ok = await question(i, p);
        if (!alive) return;
        if (ok) { good++; streak++; } else { streak = 0; if (level > 1) level--; }
        if (streak >= 2 && level < 3 && i < TOTAL - 1) { level++; streak = 0; await say(T.levelUp); }
      }
      if (!alive) return;
      setProg(TOTAL);
      const stars = good >= 7 ? 3 : good >= 4 ? 2 : 1;
      const end = G.el('div', 'H2-end', `<div class="big">${FROG}</div><div class="stars">${'⭐'.repeat(stars)}</div>`); root.appendChild(end);
      G.sfx('win'); G.burst(); beanHop();
      await say([T.end, T.stars(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  // ---------- kho câu hỏi cho sổ học (learn.js): 'hop:7+3', 'hop:10-3'
  const pid = p => 'hop:' + p.s + (p.d > 0 ? '+' : '-') + p.k;
  // độ khó thật: trong phạm vi 10 bước ngắn 1; bước dài hoặc ở khoảng 10–20 là 2; qua mốc 10 từ 3 bước, hoặc 4–5 bước ngoài 10 là 3
  function hard(p) {
    const a = Math.min(p.s, tgt(p)), b = Math.max(p.s, tgt(p));
    if (b <= 10) return p.k <= (p.d > 0 ? 3 : 2) ? 1 : 2;
    return p.k >= 4 || (p.k === 3 && a < 10) ? 3 : 2;
  }
  function bankItems() {
    const seen = new Map();
    for (const d of [1, -1]) for (const lv of [1, 2, 3]) for (const p of pool(d, lv)) seen.set(pid(p), p);
    return [...seen.values()].map(p => ({ id: pid(p), skill: 'so.tia', label: p.s + (p.d > 0 ? ' + ' : ' − ') + p.k, lv: hard(p) }));
  }
  // đoạn 11 đá quanh ếch (tự đủ style, không dựa CSS của bài)
  function lineSVG(p) {
    const lo = Math.max(0, Math.min(10, p.s - 5)), W = 74, col = p.d > 0 ? '#ff3d7f' : '#7a4cff';
    let g = `<rect x="2" y="92" width="${W * 11 + 2}" height="58" rx="26" fill="#5ab8f0" stroke="#2b2140" stroke-width="4"/>`;
    for (let i = 0; i <= 10; i++) {
      const x = 3 + W * i + W / 2, here = lo + i === p.s;
      g += `<ellipse cx="${x}" cy="118" rx="33" ry="38" fill="${here ? '#ffd23f' : '#d3dbe6'}" stroke="#2b2140" stroke-width="4"/>
        <text x="${x}" y="131" text-anchor="middle" font-size="36" font-weight="900" fill="#2b2140">${lo + i}</text>`;
    }
    const fx = 3 + W * (p.s - lo) + W / 2;
    g += `<svg x="${fx - 45}" y="4" width="90" height="78">${FROG}</svg>`;
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;color:#2b2140;font-weight:900">
      <div style="display:flex;align-items:center;gap:20px;font-size:68px;line-height:1.1"><span>${p.s}</span><span style="color:${col}">${p.d > 0 ? '+' : '−'} ${p.k}</span><span style="font-size:54px">${p.d > 0 ? '➡️' : '⬅️'}</span><span>=</span><span style="color:#3aa0e0">?</span></div>
      <svg viewBox="0 0 ${W * 11 + 6} 160" width="${W * 11 + 6}" height="160" style="max-width:100%;overflow:visible;font-family:inherit">${g}</svg></div>`;
  }
  function card(id) {
    const m = /^hop:(\d+)([+-])(\d+)$/.exec(id), p = { s: +m[1], k: +m[3], d: m[2] === '+' ? 1 : -1 }, t = tgt(p);
    const land = []; for (let j = 1; j <= p.k; j++) land.push(N(p.s + p.d * j));      // đếm tiếp: tám, chín, mười
    // nhiễu: đếm cả đá đang đứng (thiếu một bước); nhảy ngược hướng hoặc thừa một bước (xen kẽ theo câu)
    const back = p.s - p.d * p.k, over = t + p.d, in20 = n => n >= 0 && n <= 20;
    const third = ((p.s + p.k) % 2 ? [back, over] : [over, back]).concat(t - 2 * p.d).find(n => in20(n) && n !== t - p.d);
    return {
      ask: T.q(p), show: lineSVG(p),
      opts: [{ html: String(t), ok: true }, { html: String(t - p.d) }, { html: String(third) }],
      why: [p.d > 0 ? T.wrongDirR : T.wrongDirL, T.skipHere, ...land, T.so(p)],
      brief: [...land, T.so(p)],
    };
  }

  function phrases() {
    const out = new Set([T.start, ...T.intro, T.right, T.left, T.fast, T.wrongDirR, T.wrongDirL, T.stay, T.less, T.more, T.countSteps, T.quick, T.skipHere, T.askAgain, T.levelUp, T.end]);
    [1, 2, 3].forEach(n => out.add(T.stars(n)));
    for (let i = 0; i <= 20; i++) out.add(T.tapThis(i));
    for (let i = 0; i <= 20; i++) out.add(N(i));   // đếm bước, và số các đá đáp xuống (thẻ ôn)
    for (const p of allProblems()) { out.add(T.q(p)); out.add(T.so(p)); }
    return [...out];
  }

  G.learn.bank('hop', { items: bankItems, card });
  G.registerLesson({ id: 'hop', title: 'Đường Nhảy Số', icon: '🐸', chapter: 2, phrases, run });
})();


// ===== Bài "Lật Thẻ Tìm Đôi" (id 'memory') — trò nhớ: chữ cái ↔ hình, số ↔ chấm =====
// Lật sai khi chưa từng thấy thẻ đôi: chỉ úp lại. Thẻ đôi đã từng lật mà quên: G.retry (Quái Mây phản công); quên 2 lần liền: thẻ đôi sáng lên. Đúng đôi: G.cheer + giảng vì sao.
// Hook test: mỗi thẻ có data-pair (thẻ cùng đôi cùng giá trị); lưới có data-ready="1" khi đang chờ bé chạm.
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  const WORDS = [
    { l: 'b', ln: 'bờ', w: 'bò', say: 'con bò', e: '🐄' }, { l: 'c', ln: 'cờ', w: 'cá', say: 'con cá', e: '🐟' },
    { l: 'm', ln: 'mờ', w: 'mèo', say: 'con mèo', e: '🐱' }, { l: 'l', ln: 'lờ', w: 'lá', say: 'cái lá', e: '🍃' },
    { l: 'h', ln: 'hờ', w: 'hổ', say: 'con hổ', e: '🐯' }, { l: 'đ', ln: 'đờ', w: 'đèn', say: 'cái đèn', e: '🏮' },
    { l: 'g', ln: 'gờ', w: 'gà', say: 'con gà', e: '🐔' }, { l: 't', ln: 'tờ', w: 'táo', say: 'quả táo', e: '🍎' },
    { l: 'n', ln: 'nờ', w: 'nho', say: 'chùm nho', e: '🍇' }, { l: 'v', ln: 'vờ', w: 'voi', say: 'con voi', e: '🐘' },
    { l: 'x', ln: 'xờ', w: 'xe', say: 'xe ô tô', e: '🚗' }, { l: 'r', ln: 'rờ', w: 'rùa', say: 'con rùa', e: '🐢' },
  ];

  const T = {
    start: 'Mình làm xong việc này đã!',
    intro: ['Chào mừng con đến Lật Thẻ Tìm Đôi!', 'Con lật hai thẻ để tìm đôi.'],
    demo1: 'Chữ bờ đi với con bò, vì bò bắt đầu bằng chữ bờ.',
    demo2: 'Bây giờ tìm số đi với chấm nhé. Số ba đi với ba chấm.',
    go: 'Con nhớ chỗ thẻ nhé. Bắt đầu nào!',
    why: w => cap(w.w) + ' bắt đầu bằng chữ ' + w.ln + '.',
    dots: n => cap(N(n)) + ' chấm là số ' + N(n) + '.',
    notPair: 'Chưa phải đôi rồi.',
    hint: 'Con lật thẻ đang sáng nhé.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    board: 'Con tìm đủ đôi rồi!',
    end: 'Con nhớ giỏi quá!',
    stars: n => 'Con được ' + N(n) + ' sao!',
    num: n => 'số ' + N(n),
    dot: n => N(n) + ' chấm',
  };
  const flipSay = c => c.k === 'L' ? c.w.ln : c.k === 'P' ? c.w.say : c.k === 'N' ? T.num(c.n) : T.dot(c.n);

  // sổ học: mỗi đôi một câu, chỉ ghi kết quả nhớ chỗ thẻ (noCard: hỏi lại bằng thẻ chọn đáp án thì không còn là trí nhớ nữa)
  G.learn.bank('memory', {
    items: () => [
      ...WORDS.map(w => ({ id: 'memory:' + w.l, skill: 'kn.nho', label: 'Nhớ chỗ thẻ: chữ ' + w.l + ' và ' + w.say, lv: 1, noCard: true })),
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => ({ id: 'memory:n' + n, skill: 'kn.nho', label: `Nhớ chỗ thẻ: số ${n} và ${n} chấm`, lv: n > 6 ? 2 : 1, noCard: true })),
    ],
    card: () => null,
  });

  // xếp chấm kiểu xúc xắc / khung 10
  const DOTPOS = {
    1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]],
    5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 22], [70, 22], [30, 50], [70, 50], [30, 78], [70, 78]],
  };
  function dotsSVG(n) {
    let pos = DOTPOS[n];
    if (!pos) { pos = []; for (let i = 0; i < n; i++) pos.push([14 + (i % 5) * 18, i < 5 ? 34 : 66]); }
    const r = n <= 6 ? 10 : 7.5;
    return `<svg viewBox="0 0 100 100" width="100%" height="100%">${pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff5c7a" stroke="#2b2140" stroke-width="3"/>`).join('')}</svg>`;
  }

  const CSS = `
  .M2{position:absolute;inset:0;overflow:hidden;font-family:inherit;color:#2b2140}
  .M2-bg{position:absolute;inset:0;background:linear-gradient(#bfe6ff 0%,#e6f6ff 60%,#c9f0b0 60%,#9fdf7c 100%)}
  .M2-bg:before{content:"";position:absolute;left:250px;right:210px;top:116px;bottom:96px;border-radius:44px;background:#c98b4f;border:6px solid #2b2140;box-shadow:inset 0 0 0 14px #a86b33,0 10px 0 rgba(0,0,0,.18)}
  .M2-top{position:absolute;top:14px;left:14px;right:240px;height:96px;display:flex;align-items:center;gap:18px;z-index:5}
  .M2-home{width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .M2-prog{flex:1;display:flex;gap:12px;justify-content:center;align-items:center;background:rgba(255,250,240,.88);border-radius:48px;padding:10px 20px;height:76px;font-size:40px}
  .M2-pp{width:56px;height:56px;border-radius:50%;background:#e6e0d4;border:4px solid #fff;display:flex;align-items:center;justify-content:center;font-size:32px}
  .M2-pp.got{background:#fff3c4;border-color:#ffd23f;animation:M2-pop .4s}
  .M2-grid{position:absolute;left:290px;top:134px;width:700px;display:grid;grid-template-columns:repeat(4,160px);grid-auto-rows:170px;gap:16px 20px;z-index:3}
  .M2-card{position:relative;width:160px;height:170px;border:0;padding:0;background:none;perspective:900px;transition:transform .2s}
  .M2-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .38s}
  .M2-card.up .M2-in,.M2-card.got .M2-in{transform:rotateY(180deg)}
  .M2-f,.M2-b{position:absolute;inset:0;border-radius:26px;border:6px solid #2b2140;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 7px 0 rgba(0,0,0,.25)}
  .M2-b{background:repeating-linear-gradient(45deg,#8a5cff 0 16px,#7a4cf0 16px 32px);font-size:70px}
  .M2-b span{width:96px;height:96px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;display:flex;align-items:center;justify-content:center;font-size:58px;font-weight:900;color:#7a4cff}
  .M2-f{background:#fffaf0;transform:rotateY(180deg)}
  .M2-f .let{font-size:120px;font-weight:900;line-height:1;color:#e8336b;font-family:"Nunito","Quicksand","Baloo 2",system-ui,sans-serif}
  .M2-f .pic{font-size:96px;line-height:1}
  .M2-f .wd{font-size:34px;font-weight:900;margin-top:4px;height:40px}
  .M2-f .wd b{color:#e8336b}
  .M2-f .numc{font-size:120px;font-weight:900;color:#3a7bff;line-height:1}
  .M2-f .dots{width:130px;height:130px}
  .M2-card.got .M2-f{background:#dcffc9;border-color:#2b8a1e}
  .M2-card.got{animation:M2-pop .45s}
  .M2-card.miss .M2-f{background:#ffe0e0}
  .M2-card.glow .M2-b{animation:M2-glow 1s ease-in-out infinite;border-color:#ffbf00;background:repeating-linear-gradient(45deg,#ffcf3f 0 16px,#ffbf00 16px 32px)}
  .M2-card.glow{animation:M2-pulse 1s ease-in-out infinite;z-index:2}@keyframes M2-pulse{50%{transform:scale(1.08)}}
  @keyframes M2-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.95),0 7px 0 rgba(0,0,0,.25)}50%{box-shadow:0 0 0 22px rgba(255,191,0,0),0 7px 0 rgba(0,0,0,.25)}}
  @keyframes M2-pop{0%{transform:scale(.8)}60%{transform:scale(1.12)}100%{transform:none}}
  .M2-demo{position:absolute;left:290px;top:300px;width:700px;display:flex;justify-content:center;align-items:center;gap:40px;z-index:4;font-size:90px}
  .M2-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.6)}
  .M2-end .big{font-size:170px;animation:M2-pop .6s}.M2-end .stars{font-size:110px;letter-spacing:10px}
  .shake{animation:M2-sh .35s}@keyframes M2-sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  `;

  function faceHTML(c, done) {
    if (c.k === 'L') return `<div class="let">${c.w.l}</div>`;
    if (c.k === 'P') return `<div class="pic">${c.w.e}</div><div class="wd">${done ? '<b>' + (c.w.w.startsWith('đ') ? 'đ' : c.w.w[0]) + '</b>' + c.w.w.slice(1) : ''}</div>`;
    if (c.k === 'N') return `<div class="numc">${c.n}</div>`;
    return `<div class="dots">${dotsSVG(c.n)}</div>`;
  }

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'M2'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    root.appendChild(G.el('div', 'M2-bg'));
    let alive = true;
    const say = async t => { if (alive) await G.say(t); };
    const top = G.el('div', 'M2-top'); root.appendChild(top);
    const home = G.el('button', 'M2-home', '🏠'); top.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const prog = G.el('div', 'M2-prog'); top.appendChild(prog);
    const grid = G.el('div', 'M2-grid'); root.appendChild(grid);

    let pps = [];
    function setProg(round, got) {
      prog.innerHTML = '<span>' + (round === 1 ? '🔤' : '🔢') + '</span>';
      pps = []; for (let i = 0; i < 6; i++) { const p = G.el('div', 'M2-pp' + (i < got ? ' got' : ''), i < got ? '⭐' : ''); prog.appendChild(p); pps.push(p); }
    }
    function mkCard(c, faceUp) {
      const b = G.el('button', 'M2-card' + (faceUp ? ' up' : ''));
      b.innerHTML = `<div class="M2-in"><div class="M2-b"><span>?</span></div><div class="M2-f">${faceHTML(c, faceUp)}</div></div>`;
      b._c = c; b.dataset.pair = c.pair; return b;
    }

    // ---------- một bàn chơi (6 đôi). Trả về số lần lật đôi (mỗi lần = 2 thẻ)
    function playBoard(round, cards) {
      return new Promise(async resolve => {
        grid.innerHTML = ''; setProg(round, 0);
        const els = G.shuffle(cards).map(c => { const b = mkCard(c); grid.appendChild(b); return b; });
        const seen = new Set();               // thẻ đã từng lật
        const logged = new Set();             // đôi đã ghi vào sổ học
        // Thẻ thứ nhất vừa mở: chỉ là câu hỏi trí nhớ khi thẻ đôi đã từng lật. Mỗi đôi ghi một lần; đôi cuối cùng không thể sai nên bỏ.
        const logQ = b => {
          const p = b._c.pair, mate = els.find(x => x !== b && x._c.pair === p), id = 'memory:' + p;
          if (!logged.has(p) && seen.has(mate) && found < 5) { logged.add(p); G.learn.q(id); }
          else if (G.learn.current !== id) G.learn.clear();   // trúng nhờ may, hoặc đôi đã ghi: không ghi nhầm sang câu khác
        };
        let open = [], busy = true, tries = 0, found = 0, missRow = 0, forgetRow = 0, unlockAt = 0, fastWarned = false;
        const ready = v => { busy = !v; if (v) { grid.dataset.ready = '1'; unlockAt = performance.now(); } else delete grid.dataset.ready; };
        const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
        els.forEach(b => b.onclick = async () => {
          if (!alive || busy || b.classList.contains('up') || b.classList.contains('got')) { if (!b.classList.contains('got')) shake(b); return; }
          if (performance.now() - unlockAt < 600) {
            shake(b);
            if (!fastWarned) { fastWarned = true; ready(false); await say(T.fast); ready(true); }
            return;
          }
          ready(false);
          els.forEach(x => x.classList.remove('glow'));
          G.sfx('tap'); b.classList.add('up'); if (!open.length) logQ(b); seen.add(b); open.push(b);
          await G.sleep(200);
          await say(flipSay(b._c));
          if (!alive) return;
          if (open.length < 2) { ready(true); return; }
          const [a, c] = open; open = []; tries++;
          if (a._c.pair === c._c.pair) {
            missRow = 0; forgetRow = 0; found++;
            [a, c].forEach(x => { x.classList.remove('up'); x.classList.add('got'); x.onclick = null; x.querySelector('.M2-f').innerHTML = faceHTML(x._c, true); });
            pps[found - 1].classList.add('got'); pps[found - 1].textContent = '⭐';
            const r = c.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
            const w = a._c.w || c._c.w;
            await say(round === 1 ? T.why(w) : T.dots(a._c.n));
            if (!alive) return;
            await G.cheer();
            if (!alive) return;
            if (found === 6) { delete grid.dataset.ready; resolve(tries); return; }
            ready(true);
          } else {
            missRow++;
            [a, c].forEach(x => x.classList.add('miss'));
            const mate = els.find(x => x !== a && x._c.pair === a._c.pair), forgot = seen.has(mate);
            if (forgot) { forgetRow++; await G.retry(); if (!alive) return; }   // đã từng thấy thẻ đôi: Quái Mây phản công
            // giảng nhẹ: nếu là 1 chữ + 1 hình (hoặc 1 số + 1 chấm) thì nói hình/chấm đó đi với chữ/số nào
            const pic = [a, c].find(x => x._c.k === 'P' || x._c.k === 'D'), oth = [a, c].find(x => x !== pic);
            if (pic && oth && oth._c.k !== pic._c.k) await say(pic._c.k === 'P' ? T.why(pic._c.w) : T.dots(pic._c.n));
            else await say(T.notPair);
            if (!alive) return;
            await G.sleep(700);
            [a, c].forEach(x => x.classList.remove('up', 'miss'));
            await G.sleep(400);
            if (forgot && forgetRow >= 2) {           // quên 2 lần liền: chỉ thẻ đôi
              missRow = 0; forgetRow = 0; mate.classList.add('glow');
              await say(T.hint);
            } else if (missRow >= 3) {                // gợi ý: thẻ có bạn đôi đã từng được lật
              missRow = 0;
              const left = els.filter(x => !x.classList.contains('got'));
              const cand = left.filter(x => left.some(y => y !== x && y._c.pair === x._c.pair && seen.has(y)) && !seen.has(x));
              const g = (cand.length ? cand : left.filter(x => left.some(y => y !== x && y._c.pair === x._c.pair && seen.has(y))))[0] || left[0];
              g.classList.add('glow');
              await say(T.hint);
            }
            ready(true);
          }
        });
        ready(true);
      });
    }

    async function demo(round) {
      grid.style.visibility = 'hidden';
      const d = G.el('div', 'M2-demo'); root.appendChild(d);
      const a = round === 1 ? { k: 'L', w: WORDS[0], pair: 'x' } : { k: 'N', n: 3, pair: 'x' };
      const b = round === 1 ? { k: 'P', w: WORDS[0], pair: 'x' } : { k: 'D', n: 3, pair: 'x' };
      const ca = mkCard(a, true), cb = mkCard(b, true); ca.disabled = cb.disabled = true; ca.removeAttribute('data-pair'); cb.removeAttribute('data-pair');
      d.appendChild(ca); d.appendChild(G.el('div', null, '🤝')); d.appendChild(cb);
      await say(round === 1 ? T.demo1 : T.demo2);
      ca.classList.add('got'); cb.classList.add('got'); G.sfx('correct');
      await G.sleep(800);
      d.remove(); grid.style.visibility = '';
      await say(T.go);
    }

    (async () => {
      setProg(1, 0);
      await say(T.start);
      await say(T.intro);
      if (!alive) return;
      await demo(1);
      if (!alive) return;
      const ws = G.shuffle(WORDS.slice(1)).slice(0, 5); ws.push(WORDS[0]);
      const c1 = []; ws.forEach(w => { c1.push({ k: 'L', w, pair: w.l }); c1.push({ k: 'P', w, pair: w.l }); });
      const t1 = await playBoard(1, c1);
      if (!alive) return;
      G.sfx('win'); await say(T.board);
      await demo(2);
      if (!alive) return;
      const ns = G.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6);
      const c2 = []; ns.forEach(n => { c2.push({ k: 'N', n, pair: 'n' + n }); c2.push({ k: 'D', n, pair: 'n' + n }); });
      const t2 = await playBoard(2, c2);
      if (!alive) return;
      const tries = t1 + t2;                 // tối thiểu 12
      const stars = tries <= 22 ? 3 : tries <= 32 ? 2 : 1;
      grid.innerHTML = '';
      const end = G.el('div', 'M2-end', `<div class="big">🃏🧠</div><div class="stars">${'⭐'.repeat(stars)}</div>`); root.appendChild(end);
      G.sfx('win'); G.burst();
      await say([T.board, T.end, T.stars(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const out = new Set([T.start, ...T.intro, T.demo1, T.demo2, T.go, T.notPair, T.hint, T.fast, T.board, T.end]);
    [1, 2, 3].forEach(n => out.add(T.stars(n)));
    for (const w of WORDS) { out.add(w.ln); out.add(w.say); out.add(T.why(w)); }
    for (let n = 1; n <= 10; n++) { out.add(T.num(n)); out.add(T.dot(n)); out.add(T.dots(n)); }
    return [...out];
  }

  G.registerLesson({ id: 'memory', title: 'Lật Thẻ Tìm Đôi', icon: '🃏', chapter: 2, phrases, run });
})();


// ===== Bài "Chuỗi Hạt Quy Luật" (id 'pattern') — tìm hạt tiếp theo theo quy luật AB, AAB, ABB, ABC, dãy số =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const FRIEND = () => (G.state && G.state.friendName) || 'Miu';

  // ---------- dữ liệu
  const COLORS = [
    { id: 'đỏ', c: '#ff4d5e', d: '#c22a3c' }, { id: 'xanh', c: '#3d9bff', d: '#1f62c4' }, { id: 'vàng', c: '#ffd23f', d: '#d19a00' },
    { id: 'hồng', c: '#ff8fc8', d: '#d24f93' }, { id: 'tím', c: '#9b6bff', d: '#5f36c4' },
  ];
  const SHAPES = ['tròn', 'vuông', 'sao', 'tim'];
  const KINDS = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2] };
  const nameOf = (it) => it.t === 'num' ? N(it.v) : it.v;      // tên đọc khi xướng
  const finalName = (it) => it.t === 'num' ? 'số ' + N(it.v) : it.t === 'shape' ? 'hình ' + it.v : 'hạt ' + it.v;

  const T = {
    start: 'Mình làm xong việc này đã!',
    intro: f => ['Chào mừng con đến Chuỗi Hạt Quy Luật!', 'Mình xâu vòng hạt tặng bạn ' + f + ' nhé.', T.look],
    look: 'Con nhìn quy luật, rồi chọn hạt tiếp theo.',
    qBead: 'Hạt tiếp theo là hạt gì?',
    qShape: 'Hạt tiếp theo là hình gì?',
    qNum: 'Số tiếp theo là số mấy?',
    numIntro: 'Bây giờ là chuỗi số nhé!',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    chant: 'Mình cùng đọc chuỗi hạt nhé.',
    chantNum: 'Mình cùng đọc các số nhé.',
    quick: 'Mình đọc lại nhanh nhé.',
    unit: u => 'Cứ ' + u.map(nameOf).join(', ') + ', rồi lặp lại.',
    step: k => 'Mỗi lần thêm ' + N(k) + '.',
    so: it => 'Vậy tiếp theo là ' + finalName(it) + '.',
    askAgain: 'Con chọn lại nào.',
    tapThis: it => 'Con chạm vào ' + finalName(it) + ' nhé.',
    // lời giảng cho thẻ "quái cũ quay lại"
    whyNew: 'Con biết vì nhóm cuối đủ rồi, mình quay lại hạt đầu tiên.',
    whyMore: 'Con biết vì nhóm cuối còn thiếu, mình xâu tiếp cho đủ.',
    whyNum: (a, k) => 'Con biết vì ' + N(a) + ' thêm ' + N(k) + ' là ' + N(a + k) + '.',
    end: f => 'Vòng hạt đẹp quá! Tặng bạn ' + f + ' nào!',
    stars: n => 'Con được ' + N(n) + ' sao!',
  };

  // ---------- vẽ hạt (SVG)
  const O = '#2b2140';
  const SHAPE_COL = { c: '#ff9f43', d: '#c46a10' };
  function beadSVG(it) {
    let inner = '';
    if (it.t === 'color') {
      const k = COLORS.find(x => x.id === it.v);
      inner = `<circle cx="50" cy="50" r="40" fill="${k.c}" stroke="${O}" stroke-width="6"/><ellipse cx="36" cy="34" rx="11" ry="7" fill="#fff" opacity=".75" transform="rotate(-30 36 34)"/><circle cx="50" cy="50" r="7" fill="${k.d}" stroke="${O}" stroke-width="3"/>`;
    } else if (it.t === 'shape') {
      const f = `fill="${SHAPE_COL.c}" stroke="${O}" stroke-width="6" stroke-linejoin="round"`;
      if (it.v === 'tròn') inner = `<circle cx="50" cy="50" r="40" ${f}/>`;
      else if (it.v === 'vuông') inner = `<rect x="13" y="13" width="74" height="74" rx="10" ${f}/>`;
      else if (it.v === 'sao') inner = `<path d="M50 6 L62 37 L95 38 L69 58 L78 91 L50 72 L22 91 L31 58 L5 38 L38 37 Z" ${f}/>`;
      else inner = `<path d="M50 88 C14 64 6 38 22 24 C34 14 46 20 50 32 C54 20 66 14 78 24 C94 38 86 64 50 88 Z" ${f}/>`;
      inner += `<circle cx="50" cy="52" r="6" fill="${SHAPE_COL.d}" stroke="${O}" stroke-width="3"/>`;
    } else {
      inner = `<circle cx="50" cy="50" r="42" fill="#fffaf0" stroke="${O}" stroke-width="6"/><text x="50" y="66" text-anchor="middle" font-size="${it.v >= 10 ? 44 : 50}" font-weight="900" fill="${O}" font-family="system-ui,sans-serif">${it.v}</text>`;
    }
    return `<svg viewBox="0 0 100 100" width="100%" height="100%">${inner}</svg>`;
  }

  // ---------- sinh câu hỏi
  // mã câu trong sổ học: kiểu quy luật + các hạt của một nhóm, ví dụ 'pattern:AAB:đỏ-xanh'; dãy số 'pattern:so:2+2'
  const beadId = (kind, vs) => 'pattern:' + kind + ':' + vs.join('-');
  const numId = (start, k) => 'pattern:so:' + start + '+' + k;
  function makeBeadQ(type, kind, first) {                  // first: các hạt cho sẵn (thẻ ôn), không có thì bốc ngẫu nhiên
    const pat = KINDS[kind], L = pat.length;
    const src = type === 'color' ? G.shuffle(COLORS.map(c => c.id)) : G.shuffle(SHAPES);
    if (first) src.sort((a, b) => (first.includes(a) ? first.indexOf(a) : 9) - (first.includes(b) ? first.indexOf(b) : 9));
    const unit = pat.map(i => ({ t: type, v: src[i] }));
    const shown = 2 * L + Math.floor(Math.random() * L);   // 2 lần đủ + phần dư
    const seq = []; for (let i = 0; i < shown; i++) seq.push(unit[i % L]);
    const ans = unit[shown % L];
    const others = src.filter(v => v !== ans.v);
    const used = [...new Set(unit.map(u => u.v))].filter(v => v !== ans.v);
    const pool = [...used, ...others.filter(v => !used.includes(v))];
    const choices = G.shuffle([ans, ...pool.slice(0, 2).map(v => ({ t: type, v }))]);
    return { id: beadId(kind, src.slice(0, Math.max(...pat) + 1)), type, kind, unit, seq, ans, choices };
  }
  const NUMQ = [[2, 2], [1, 2], [5, 5], [10, 2], [3, 1], [11, 1], [4, 2], [0, 5]];  // [bắt đầu, bước]
  function makeNumQ(start, k) {
    const seq = [0, 1, 2].map(i => ({ t: 'num', v: start + i * k }));
    const ans = { t: 'num', v: start + 3 * k };
    const cand = G.shuffle([ans.v + 1, ans.v - 1, ans.v + k, seq[2].v + 1].filter(x => x !== ans.v && x >= 0 && x <= 20 && x !== seq[2].v));
    const choices = G.shuffle([ans, ...[...new Set(cand)].slice(0, 2).map(v => ({ t: 'num', v }))]);
    return { id: numId(start, k), type: 'num', step: k, seq, ans, choices };
  }
  // kho câu hỏi cho sổ học: mọi nhóm hạt bài có thể ra, và các dãy số
  const BANKED = [['color', 'AB', 1], ['shape', 'AB', 1], ['color', 'AAB', 2], ['color', 'ABB', 2], ['shape', 'AAB', 2], ['color', 'ABC', 3], ['shape', 'ABC', 3]];
  const picks = (src, n) => n ? picks(src, n - 1).flatMap(a => src.filter(v => !a.includes(v)).map(v => [...a, v])) : [[]];
  function items() {
    const out = [];
    for (const [type, kind, lv] of BANKED) {
      const pat = KINDS[kind];
      for (const vs of picks(type === 'color' ? COLORS.map(c => c.id) : SHAPES, Math.max(...pat) + 1))
        out.push({ id: beadId(kind, vs), skill: 'toan.quyluat', lv, label: (type === 'color' ? 'Hạt ' : 'Hình ') + pat.map(i => vs[i]).join(', ') + ' lặp lại' });
    }
    for (const [s, k] of NUMQ) out.push({ id: numId(s, k), skill: 'toan.quyluat', lv: k === 1 ? 1 : s % k || s >= 10 ? 3 : 2, label: 'Dãy số ' + [0, 1, 2].map(i => s + i * k).join(', ') + ', …' });
    return out;
  }
  // nhiễu dãy số cho thẻ: nhỏ hơn (lặp số cuối, chỉ đếm thêm một) và lớn hơn (đếm dư, nhảy hai bước); đáp án lúc bé nhất, lúc giữa, lúc lớn nhất
  function numWrong(last, k) {
    const a = last + k, lo = G.shuffle([...new Set([last, last + 1, a - 1])].filter(v => v < a)), hi = G.shuffle(k === 1 ? [a + 1, a + 2] : [a + 1, a + k]);
    return G.shuffle([[lo[0], hi[0]], lo.length > 1 ? [lo[0], lo[1]] : [lo[0], hi[0]], [hi[0], hi[1]]])[0];
  }
  function card(id) {
    const [, kind, rest] = id.split(':');
    let q, ask, why, wrong;
    if (kind === 'so') {
      const [s, k] = rest.split('+').map(Number);
      q = makeNumQ(s, k);
      wrong = numWrong(q.seq[2].v, k).map(v => ({ t: 'num', v }));
      ask = [T.qNum]; why = [T.step(k), T.whyNum(q.seq[2].v, k), T.so(q.ans)];
    } else {
      const vs = rest.split('-'), type = SHAPES.includes(vs[0]) ? 'shape' : 'color';
      q = makeBeadQ(type, kind, vs);
      wrong = q.choices.filter(c => !same(c, q.ans));
      ask = [T.look, type === 'shape' ? T.qShape : T.qBead];
      why = [T.unit(q.unit), q.seq.length % q.unit.length ? T.whyMore : T.whyNew, T.so(q.ans)];
    }
    const box = (w, h, more) => `<div style="width:${w}px;height:${w}px;flex:none;box-sizing:border-box;${more || ''}">${h}</div>`;
    const w = q.type === 'num' ? 120 : 82;
    const show = `<div style="display:flex;align-items:center;justify-content:center;gap:6px;padding:26px 14px;border-radius:36px;background:linear-gradient(transparent 47%,#b06b2e 47% 53%,transparent 53%),#fffaf0">${q.seq.map(it => box(w, beadSVG(it))).join('')}${box(w, '?', `border:6px dashed #ff3d7f;border-radius:50%;background:#fff;color:#ff3d7f;font-weight:900;font-size:${w * .6}px;line-height:1;display:flex;align-items:center;justify-content:center`)}</div>`;
    return { ask, show, opts: [q.ans, ...wrong].map((it, i) => ({ html: box(130, beadSVG(it)), ok: i === 0 })), why, brief: [why[0], T.so(q.ans)] };
  }
  const same = (a, b) => a.t === b.t && a.v === b.v;

  const CSS = `
  .P2{position:absolute;inset:0;overflow:hidden;font-family:inherit;color:#2b2140}
  .P2-bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 120%,#ffe7f2 0 30%,transparent 31%),linear-gradient(#ffd9ec 0%,#fff3d6 55%,#ffe1b3 100%)}
  .P2-bg:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#ffffff 3px,transparent 4px);background-size:60px 60px;opacity:.6}
  .P2-top{position:absolute;top:14px;left:14px;right:240px;height:96px;display:flex;align-items:center;gap:18px;z-index:5}
  .P2-home{width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .P2-prog{flex:1;display:flex;gap:10px;justify-content:center;align-items:center;background:rgba(255,250,240,.85);border-radius:48px;padding:10px 20px;height:76px}
  .P2-pi{width:52px;height:52px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:30px;border:4px solid #fff}
  .P2-pi.done{background:#fff3c4;border-color:#ffd23f}.P2-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .P2-board{position:absolute;left:150px;right:150px;top:200px;height:270px;background:rgba(255,250,240,.9);border:6px solid #2b2140;border-radius:44px;box-shadow:0 8px 0 rgba(0,0,0,.15);z-index:2}
  .P2-row{position:absolute;left:0;right:0;top:250px;height:150px;display:flex;justify-content:center;align-items:center;gap:8px;z-index:3}
  .P2-thread{position:absolute;left:190px;right:190px;top:323px;height:8px;border-radius:4px;background:#b06b2e;border:2px solid #2b2140;z-index:3}
  .P2-b{width:100px;height:100px;flex:none;position:relative;z-index:4;transition:transform .2s}
  .P2-b.bnc{animation:P2-bnc .45s}
  @keyframes P2-bnc{40%{transform:translateY(-36px) scale(1.15)}}
  .P2-b.dim{opacity:.35}
  .P2-slot{width:100px;height:100px;flex:none;border-radius:50%;border:6px dashed #ff3d7f;background:#fff;display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:#ff3d7f;z-index:4;animation:P2-pulse 1.4s infinite}
  .P2-slot.fill{border:0;background:none;animation:P2-pop .4s}
  @keyframes P2-pulse{50%{transform:scale(1.08)}}
  .P2-br{position:absolute;top:402px;height:36px;border:6px solid #ff3d7f;border-top:0;border-radius:0 0 22px 22px;z-index:4;animation:P2-pop .35s;pointer-events:none}
  .P2-br.part{border-style:dashed;border-color:#7a4cff}
  .P2-br b{position:absolute;left:50%;bottom:-40px;transform:translateX(-50%);font-size:28px;background:#ff3d7f;color:#fff;border-radius:16px;padding:0 10px}
  .P2-br.part b{background:#7a4cff}
  .P2-arc{position:absolute;top:212px;height:40px;border:5px solid #3aa0e0;border-bottom:0;border-radius:50% 50% 0 0/100% 100% 0 0;z-index:4;animation:P2-pop .35s;pointer-events:none}
  .P2-arc b{position:absolute;left:50%;top:-34px;transform:translateX(-50%);font-size:30px;font-weight:900;color:#3aa0e0;background:#fffaf0;border-radius:12px;padding:0 6px}
  .P2-ch{position:absolute;left:300px;right:260px;top:520px;height:200px;display:flex;justify-content:center;align-items:center;gap:44px;z-index:5}
  .P2-c{width:180px;height:180px;border-radius:40px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 8px 0 rgba(0,0,0,.2);padding:26px;transition:transform .2s}
  .P2-c:active{transform:translateY(5px)}
  .P2-c.g-locked{opacity:.6;filter:none}
  .P2-c.no{opacity:.3;filter:grayscale(1);transform:scale(.9)}
  .P2-c.bad{background:#ffd0d0}
  .P2-c.yes{background:#c9f7b0;transform:scale(1.08)}
  .P2-c.guide{animation:P2-glow 1s ease-in-out infinite;border-color:#ffbf00;background:#fff3c4}
  @keyframes P2-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.95),0 8px 0 rgba(0,0,0,.2);transform:scale(1)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.2);transform:scale(1.08)}}
  .P2-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:P2-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes P2-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes P2-pop{0%{transform:scale(.3)}70%{transform:scale(1.1)}100%{transform:none}}
  .P2-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;z-index:7;background:rgba(255,250,240,.6)}
  .P2-end .neck{display:flex;gap:4px;animation:P2-pop .6s}.P2-end .neck div{width:70px;height:70px}
  .P2-end .stars{font-size:110px;letter-spacing:10px}
  .shake{animation:P2-sh .35s}@keyframes P2-sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  `;

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'P2'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    root.appendChild(G.el('div', 'P2-bg'));
    let alive = true;
    const say = async t => { if (alive) await G.say(t); };
    const top = G.el('div', 'P2-top'); root.appendChild(top);
    const home = G.el('button', 'P2-home', '🏠'); top.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const prog = G.el('div', 'P2-prog'); top.appendChild(prog);
    const TOTAL = 9, pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'P2-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'P2-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '📿' : k === TOTAL - 1 ? '🎁' : ''; });
    root.appendChild(G.el('div', 'P2-board'));
    root.appendChild(G.el('div', 'P2-thread'));
    const row = G.el('div', 'P2-row'); root.appendChild(row);
    const chBox = G.el('div', 'P2-ch'); root.appendChild(chBox);
    const deco = []; const kept = [];          // hạt đã xâu (cho vòng cuối bài)

    let beads = [], slot = null, btns = [];
    function drawSeq(q) {
      row.innerHTML = ''; root.querySelectorAll('.P2-br,.P2-arc').forEach(e => e.remove());
      beads = q.seq.map(it => { const b = G.el('div', 'P2-b', beadSVG(it)); row.appendChild(b); return b; });
      slot = G.el('div', 'P2-slot', '?'); row.appendChild(slot);
    }
    function drawChoices(q) {
      chBox.innerHTML = '';
      btns = q.choices.map(it => { const b = G.el('button', 'P2-c', beadSVG(it)); b._it = it; if (same(it, q.ans)) b.dataset.ok = '1'; chBox.appendChild(b); return b; });
    }
    const bounce = b => { b.classList.remove('bnc'); void b.offsetWidth; b.classList.add('bnc'); };
    const rel = el => { const r = el.getBoundingClientRect(), R = root.getBoundingClientRect(); return { l: r.left - R.left, w: r.width, t: r.top - R.top, h: r.height }; };
    function bracket(i0, i1, label, part) {
      const a = rel(i0), b = rel(i1);
      const e = G.el('div', 'P2-br' + (part ? ' part' : ''), '<b>' + label + '</b>');
      e.style.left = (a.l - 2) + 'px'; e.style.width = (b.l + b.w - a.l + 4) + 'px'; root.appendChild(e);
    }
    function stepArc(i0, i1, k) {
      const a = rel(i0), b = rel(i1);
      const e = G.el('div', 'P2-arc', '<b>+' + k + '</b>');
      e.style.left = (a.l + a.w / 2) + 'px'; e.style.width = (b.l + b.w / 2 - a.l - a.w / 2) + 'px'; root.appendChild(e);
    }

    // ---------- chống bấm bừa
    let unlockAt = 0, fastWarned = false, gate = false;
    const lock = () => btns.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = () => { btns.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text) { gate = true; await G.askWait(text, btns); gate = false; unlockAt = performance.now(); }
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    function waitTap(guide) {
      return new Promise(res => btns.forEach(b => b.onclick = async () => {
        if (!alive || gate || b.disabled) return;
        if (guide && b !== guide) { shake(b); G.sfx('tap'); return; }
        if (performance.now() - unlockAt < 600) {
          shake(b);
          if (!fastWarned) { fastWarned = true; gate = true; lock(); await say(T.fast); unlock(); gate = false; }
          return;
        }
        btns.forEach(x => x.onclick = null); res(b);
      }));
    }
    const qText = q => q.type === 'num' ? T.qNum : q.type === 'shape' ? T.qShape : T.qBead;

    // ---------- giảng: xướng từng hạt (hạt nảy lên), rồi khoanh nhóm lặp lại
    async function teach(q, brief) {
      chBox.style.visibility = 'hidden';
      root.querySelectorAll('.P2-br,.P2-arc').forEach(e => e.remove());
      await say(brief ? T.quick : q.type === 'num' ? T.chantNum : T.chant);
      if (!alive) return;
      for (let i = 0; i < beads.length && alive; i++) {
        bounce(beads[i]); G.sfx('pop');
        if (q.type === 'num' && i > 0) stepArc(beads[i - 1], beads[i], q.step);
        if (!brief) await say(nameOf(q.seq[i])); else await G.sleep(380);
      }
      if (!alive) return;
      if (q.type === 'num') {
        stepArc(beads[beads.length - 1], slot, q.step);
        await say(T.step(q.step));
      } else {
        const L = q.unit.length;
        let g = 0;
        for (let i = 0; i + L <= beads.length; i += L) { g++; bracket(beads[i], beads[i + L - 1], g, false); G.sfx('pop'); await G.sleep(350); }
        const restStart = g * L;
        bracket(restStart < beads.length ? beads[restStart] : slot, slot, g + 1, true);
        await say(T.unit(q.unit));
      }
      if (!alive) return;
      slot.classList.add('fill'); slot.innerHTML = beadSVG(q.ans); bounce(slot);
      await say(T.so(q.ans));
      await G.sleep(700);
      slot.classList.remove('fill'); slot.textContent = '?';
      chBox.style.visibility = '';
    }

    async function question(i, q, extra) {
      setProg(i); drawSeq(q); drawChoices(q);
      // hạt xuất hiện lần lượt
      beads.forEach((b, k) => { b.style.opacity = 0; setTimeout(() => { b.style.opacity = ''; bounce(b); }, k * 90); });
      G.learn.q(q.id);                           // sổ học: mỗi câu ghi một lần
      await ask(extra ? [extra, qText(q)] : qText(q));
      if (!alive) return false;
      let first = true, wrong = 0, hand = null, guide = null;
      while (true) {
        const b = await waitTap(guide);
        if (!alive) return false;
        if (same(b._it, q.ans)) break;
        first = false; wrong++;
        lock(); gate = true; b.classList.add('bad');
        await G.retry();
        if (!alive) return false;
        await teach(q, wrong >= 2);
        if (!alive) return false;
        // hỏi lại: đổi chỗ lựa chọn
        const old = q.choices.map(c => c.v).join();
        for (let t = 0; t < 8 && q.choices.map(c => c.v).join() === old; t++) q.choices = G.shuffle(q.choices);
        drawChoices(q);
        if (wrong >= 2) {
          guide = btns.find(x => same(x._it, q.ans));
          btns.forEach(x => { if (x !== guide) x.classList.add('no'); });
          guide.classList.add('guide');
          lock(); await say(T.tapThis(q.ans)); unlock();
          hand = G.el('div', 'P2-hand', '👆'); root.appendChild(hand);
          const r = rel(guide); hand.style.left = (r.l + r.w / 2 - 40) + 'px'; hand.style.top = (r.t + r.h - 60) + 'px';
          gate = false;
        } else {
          gate = false;
          await ask([T.askAgain, qText(q)]);
        }
        if (!alive) return false;
      }
      if (hand) hand.remove();
      const right = btns.find(x => same(x._it, q.ans));
      btns.forEach(x => { x.onclick = null; x.classList.remove('guide'); if (x !== right) x.classList.add('no'); });
      right.classList.add('yes');
      slot.classList.add('fill'); slot.innerHTML = beadSVG(q.ans);
      kept.push(q.ans);
      const r = rel(slot); G.burst(r.l + r.w / 2, r.t + r.h / 2);
      await G.cheer();
      await G.sleep(300);
      return first;
    }

    (async () => {
      setProg(0); btns = [];
      // màn mở đầu: một chuỗi mẫu
      drawSeq({ seq: [0, 1, 2, 3].map(i => ({ t: 'color', v: ['đỏ', 'xanh'][i % 2] })) });
      await say(T.start);
      await say(T.intro(FRIEND()));
      if (!alive) return;
      // kế hoạch: dễ -> khó; nếu phải dẫn tay thì câu sau lùi về AB
      const plan = [['color', 'AB'], ['shape', 'AB'], ['color', 'AAB'], ['color', 'ABB'], ['shape', 'AAB'], ['color', 'ABC'], ['shape', 'ABC'], ['num'], ['num']];
      const nq = G.shuffle(NUMQ);
      let good = 0, easy = false;
      for (let i = 0; i < TOTAL && alive; i++) {
        const pl = plan[i];
        let q, extra = null;
        if (pl[0] === 'num') { const [s, k] = nq[i - 7] || nq[0]; q = makeNumQ(s, k); if (i === 7) extra = T.numIntro; }
        else q = makeBeadQ(pl[0], easy ? 'AB' : pl[1]);
        const ok = await question(i, q, extra);
        if (!alive) return;
        if (ok) good++;
        easy = !ok && pl[0] !== 'num';
      }
      if (!alive) return;
      setProg(TOTAL);
      const stars = good >= 7 ? 3 : good >= 4 ? 2 : 1;
      chBox.innerHTML = '';
      const end = G.el('div', 'P2-end', `<div class="neck">${kept.map(it => '<div>' + beadSVG(it) + '</div>').join('')}</div><div style="font-size:120px">🎁</div><div class="stars">${'⭐'.repeat(stars)}</div>`);
      root.appendChild(end);
      G.sfx('win'); G.burst();
      await say([T.end(FRIEND()), T.stars(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const f = FRIEND();
    const out = new Set([T.start, ...T.intro(f), T.qBead, T.qShape, T.qNum, T.numIntro, T.fast, T.chant, T.chantNum, T.quick, T.askAgain, T.whyNew, T.whyMore, T.end(f)]);
    [1, 2, 3].forEach(n => out.add(T.stars(n)));
    [1, 2, 5].forEach(k => out.add(T.step(k)));
    NUMQ.forEach(([s, k]) => out.add(T.whyNum(s + 2 * k, k)));
    const all = [...COLORS.map(c => ({ t: 'color', v: c.id })), ...SHAPES.map(v => ({ t: 'shape', v }))];
    for (let n = 0; n <= 20; n++) all.push({ t: 'num', v: n });
    for (const it of all) { out.add(nameOf(it)); out.add(T.so(it)); out.add(T.tapThis(it)); }
    for (const [type, src] of [['color', COLORS.map(c => c.id)], ['shape', SHAPES]])
      for (const pat of Object.values(KINDS))
        for (const a of src) for (const b of src) for (const c of src) {
          const pick = [a, b, c];
          if (new Set(pick.slice(0, Math.max(...pat) + 1)).size !== Math.max(...pat) + 1) continue;
          if (Math.max(...pat) < 2 && c !== src[0]) continue;     // bỏ trùng khi chỉ cần 2 phần tử
          out.add(T.unit(pat.map(i => ({ t: type, v: pick[i] }))));
        }
    return [...out];
  }

  G.learn.bank('pattern', { items, card });
  G.registerLesson({ id: 'pattern', title: 'Chuỗi Hạt Quy Luật', icon: '📿', chapter: 2, phrases, run });
})();


// ===== Bài "Ghép Âm Tiếng Anh" (id: phonics) — nghe 3 âm, ghép thành từ CVC: c-a-t, cat! =====
// (a) nghe ghép âm → chạm đúng hình; (b) nghe từ → chạm 3 chữ theo thứ tự. Giọng Việt hướng dẫn, giọng Anh ("[en]…") đọc âm/từ.
(function () {
  const WORDS = [
    { w: 'cat', pic: '🐱' }, { w: 'sun', pic: '☀️' }, { w: 'dog', pic: '🐶' }, { w: 'pig', pic: '🐷' },
    { w: 'hat', pic: '👒' }, { w: 'bus', pic: '🚌' }, { w: 'cup', pic: '☕' }, { w: 'bed', pic: '🛏️' },
    { w: 'fox', pic: '🦊' }, { w: 'hen', pic: '🐔' }, { w: 'map', pic: '🗺️' }, { w: 'pen', pic: '🖊️' },
  ];
  // âm của từng chữ — tts.py đổi các cách viết này sang IPA (EN_IPA) cho giọng Anh
  const SND = { c: 'kuh', a: 'aa', t: 'tuh', d: 'duh', o: 'aw', g: 'guh', s: 'ssss', u: 'uh', n: 'nnn', h: 'huh',
    p: 'puh', i: 'ih', b: 'buh', e: 'eh', f: 'ffff', x: 'ks', m: 'mmm' };
  const LETTERS = Object.keys(SND);
  const VOW = 'aeiou';
  const EN = s => '[en]' + s;
  const S = l => EN(SND[l]);
  const TYPES = ['a', 'a', 'b', 'a', 'b', 'a', 'b', 'b'];           // 8 câu, xen kẽ, khó dần
  const FAST_MS = 600;

  const P = {
    self: 'Mình làm xong việc này đã!',
    hello: h => `Chào ${h}! Đây là Ghép Âm Tiếng Anh.`,
    how: 'Con nghe và ghép âm nhé.',
    howA: 'Con nghe từng âm, rồi chạm vào hình đúng nhé.',
    howB: 'Con nghe từ, rồi chạm ba chữ theo thứ tự nhé.',
    listen: 'Con nghe từng âm nè.',
    tapPic: 'Con chạm vào hình đúng nhé.',
    hearWord: 'Con nghe từ này.',
    build: 'Con chạm ba chữ theo thứ tự nhé.',
    spam: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    slow: 'Mình ghép lại thật chậm nhé.',
    picked: 'Hình con chọn là',
    starts: 'bắt đầu bằng âm',
    need: 'Từ mình cần bắt đầu bằng âm',
    reask: 'Con nghe lại và chọn nhé.',
    glow: 'Con chạm vào chỗ đang sáng nhé.',
    youTap: 'Con chọn âm',
    eachSound: 'Mình nghe từng âm nhé.',
    first: 'Âm đầu tiên là',
    next: 'Âm tiếp theo là',
    last: 'Âm cuối cùng là',
    redo: 'Con ghép tiếp nhé.',
    sayAlong: 'Con đọc to theo nhé.',
    end: 'Con giỏi quá! Con ghép âm tiếng Anh hay lắm!',
    // thẻ ôn (quái cũ quay lại)
    askPic: 'Ghép ba âm lại là hình nào?',
    askSpell: 'Con chọn cách viết đúng nhé.',
    whyStart: 'Con biết vì từ này bắt đầu bằng âm',
    whySpell: 'Con biết vì mỗi âm viết bằng một chữ.',
  };
  const hero = () => (G.state && G.state.heroName) || 'Bum';

  function phrases() {
    const out = [P.self, P.hello(hero())];
    for (const k of Object.keys(P)) if (typeof P[k] === 'string') out.push(P[k]);
    for (const o of WORDS) out.push(EN(o.w));
    for (const l of LETTERS) out.push(S(l));
    return [...new Set(out)];
  }

  // ---------- kho câu hỏi cho sổ học: mỗi từ hai câu (ghep: nghe âm chọn hình, xep: xếp chữ) ----------
  // hình nhiễu: một từ trùng âm đầu, một từ trùng âm cuối (không có thì trùng âm giữa) → phải ghép đủ âm mới chọn đúng
  const NEAR = { cat: ['cup', 'hat'], sun: ['bus', 'hen'], dog: ['fox', 'pig'], pig: ['pen', 'dog'], hat: ['hen', 'cat'], bus: ['bed', 'sun'],
    cup: ['cat', 'map'], bed: ['bus', 'hen'], fox: ['dog', 'cup'], hen: ['hat', 'pen'], map: ['cat', 'cup'], pen: ['pig', 'hen'] };
  // cách viết nhiễu: nhầm nguyên âm, nhầm phụ âm gần giống. Nửa số từ có hai cách sai cùng một nguyên âm,
  // để chữ đúng không luôn là chữ giống hai chữ kia nhất (bé đoán được mà không cần nghe)
  const MISS = { cat: ['cot', 'cop'], sun: ['san', 'sum'], dog: ['dig', 'dip'], pig: ['peg', 'big'], hat: ['hut', 'hug'], bus: ['bas', 'bug'],
    cup: ['cap', 'cat'], bed: ['bad', 'ded'], fox: ['fix', 'fog'], hen: ['hin', 'hit'], map: ['mop', 'mob'], pen: ['pin', 'pem'] };
  const HARD = ['bed', 'fox', 'hen', 'pen'];                        // e dễ lẫn với i, x là hai âm liền
  const qid = (kind, o) => `phonics:${kind}-${o.w}`;
  const spell = (w, px) => `<span style="font-size:${px}px;font-weight:900;line-height:1;letter-spacing:4px;color:#2b2140">${[...w].map(l => VOW.includes(l) ? `<span style="color:#e8457a">${l}</span>` : l).join('')}</span>`;
  const picHtml = (e, px) => `<span style="font-size:${px}px;line-height:1.1">${e}</span>`;
  G.learn.bank('phonics', {
    items: () => WORDS.flatMap(o => {
      const h = HARD.includes(o.w) ? 1 : 0;
      return [
        { id: qid('ghep', o), skill: 'ph.ghep', label: `Nghe ${[...o.w].join('-')}, chọn hình ${o.w}`, lv: 1 + h },
        { id: qid('xep', o), skill: 'ph.xep', label: `Xếp chữ: ${o.w}`, lv: 2 + h },
      ];
    }),
    card: id => {
      const [kind, w] = id.split(':')[1].split('-'), o = WORDS.find(x => x.w === w), snd = [...w].map(S);
      if (kind === 'ghep') return {
        // chỉ đọc âm rời, không đọc cả từ: bé phải tự ghép
        ask: [P.listen, ...snd, P.askPic],
        show: `<div style="display:flex;gap:22px">${[...w].map(l => `<div style="width:136px;height:150px;border-radius:30px;background:#fffaf0;border:6px solid #2b2140;box-sizing:border-box;padding-bottom:14px;display:flex;align-items:center;justify-content:center">${spell(l, 108).replace('letter-spacing:4px;', '')}</div>`).join('')}</div>`,
        opts: [{ html: picHtml(o.pic, 110), ok: true }, ...NEAR[w].map(n => ({ html: picHtml(WORDS.find(x => x.w === n).pic, 110) }))],
        why: [P.whyStart, snd[0], P.last, snd[2], P.slow, ...snd, EN(w)],
        brief: [P.slow, ...snd, EN(w)],
      };
      return {
        ask: [P.hearWord, EN(w), ...snd, EN(w), P.askSpell],
        show: picHtml(o.pic, 170),
        opts: [{ html: spell(w, 76), ok: true }, ...MISS[w].map(n => ({ html: spell(n, 76) }))],
        why: [P.whySpell, P.first, snd[0], P.next, snd[1], P.last, snd[2], EN(w)],
        brief: [P.eachSound, ...snd, EN(w)],
      };
    },
  });

  const CSS = `
.PH-root{position:absolute;inset:0;overflow:hidden;font-family:"Nunito","Baloo 2",Arial,sans-serif}
.PH-bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.PH-bg>svg{width:100%;height:100%;display:block}
.PH-veil{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 50% 48%,rgba(255,250,240,.72) 0,rgba(255,250,240,.35) 55%,rgba(255,250,240,0) 80%)}
.PH-home{position:absolute;left:16px;top:14px;z-index:30;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.PH-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:10px;background:rgba(255,250,240,.92);border:4px solid #2b2140;border-radius:40px;padding:8px 18px}
.PH-prog span{width:30px;height:30px;border-radius:50%;background:#ddd3c0;border:3px solid #2b2140;transition:transform .3s,background .3s}
.PH-prog span.done{background:#7ed957}
.PH-prog span.on{background:#ffd23f;transform:scale(1.3)}
.PH-main{position:absolute;left:250px;right:230px;top:100px;bottom:20px;z-index:10;display:flex;flex-direction:column;align-items:center}
.PH-row{display:flex;align-items:center;justify-content:center;gap:22px}
.PH-tile{width:136px;height:150px;border-radius:30px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 8px 0 #2b2140;font-size:108px;font-weight:900;line-height:1;color:#2b2140;display:flex;align-items:center;justify-content:center;padding-bottom:14px;box-sizing:border-box;position:relative;transition:background .2s,transform .2s}
.PH-tile.vow{color:#e8457a}
.PH-tile.lit{background:#ffe680;transform:translateY(-14px) scale(1.08)}
.PH-tile.bounce{animation:PH-bounce .55s}
@keyframes PH-bounce{25%{transform:translateY(-34px) rotate(-8deg)}55%{transform:translateY(0) rotate(7deg)}80%{transform:rotate(-3deg)}}
.PH-tile.bad{background:#ffc2cf;animation:PH-shake .45s}
.PH-tile.glow,.PH-card.glow{animation:PH-glow 1s infinite}
@keyframes PH-glow{50%{box-shadow:0 0 0 12px #ffd23f,0 8px 0 #2b2140}}
@keyframes PH-shake{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
.PH-tile.used{visibility:hidden}
.PH-ear{width:104px;height:104px;border-radius:50%;background:#ffd23f;border:5px solid #2b2140;box-shadow:0 6px 0 #2b2140;font-size:54px;display:flex;align-items:center;justify-content:center;margin-left:10px}
.PH-cards{display:flex;gap:30px;margin-top:46px}
.PH-card{width:200px;height:220px;border-radius:36px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 9px 0 #2b2140;font-size:130px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;transition:transform .2s}
.PH-card.bad{background:#ffd0da;animation:PH-shake .45s}
.PH-card.ok{background:#d9ffc9}
.PH-card.swap{animation:PH-swap .45s ease-out}
@keyframes PH-swap{from{transform:translateY(40px) scale(.7);opacity:0}to{transform:none;opacity:1}}
.PH-mini{position:absolute;bottom:-34px;left:50%;transform:translateX(-50%);display:flex;gap:4px;background:#fffaf0;border:4px solid #2b2140;border-radius:20px;padding:0 12px;font-size:52px;font-weight:900;line-height:62px;color:#2b2140;animation:PH-swap .4s}
.PH-mini b{padding:0 2px;border-radius:10px}
.PH-mini b.v{color:#e8457a}
.PH-mini b.lit{background:#ffe680}
.PH-slots{display:flex;gap:18px;padding:16px 20px;border-radius:36px;background:rgba(255,250,240,.75);border:5px dashed #2b2140}
.PH-slot{width:136px;height:150px;border-radius:30px;border:6px dashed #9a8fb0;background:rgba(255,255,255,.8);display:flex;align-items:center;justify-content:center;box-sizing:border-box;transition:background .2s,border-color .2s}
.PH-slot.lit{background:#fff1a8;border:6px solid #ffb800}
.PH-slot .PH-tile{box-shadow:none;border:none;background:transparent}
.PH-slot .PH-tile.lit{background:#ffe680;border-radius:24px}
.PH-ghost{font-size:108px;font-weight:900;color:rgba(43,33,64,.35);padding-bottom:14px}
.PH-ghost.vow{color:rgba(232,69,122,.45)}
.PH-pic{width:190px;height:190px;border-radius:36px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 8px 0 #2b2140;font-size:120px;display:flex;align-items:center;justify-content:center;position:relative}
.PH-pic .PH-ear{position:absolute;right:-34px;bottom:-30px;width:88px;height:88px;font-size:46px;margin:0}
.PH-tray{display:flex;gap:22px;margin-top:44px;justify-content:center}
.PH-tray .PH-tile{width:124px;height:138px;font-size:96px}
.PH-tray>div.swap{animation:PH-swap .45s ease-out}
.PH-hand{position:fixed;z-index:61;font-size:92px;pointer-events:none;animation:PH-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes PH-hand{from{transform:translateY(0)}to{transform:translateY(-22px)}}
.PH-fly{position:fixed;z-index:50;pointer-events:none;transition:transform .35s cubic-bezier(.3,1.3,.6,1)}
.PH-focus,.PH-focus.g-locked{opacity:1!important;filter:none!important;z-index:5}
.PH-ear.g-locked,.PH-card.g-locked,.PH-tile.g-locked{filter:saturate(.75)}
.PH-big{font-size:150px;margin-top:40px;animation:PH-swap .6s}
.PH-word{margin-top:26px;font-size:110px;font-weight:900;color:#2b2140;background:#fffaf0;border:6px solid #2b2140;border-radius:36px;padding:0 44px;box-shadow:0 8px 0 #2b2140;animation:PH-swap .5s}
`;

  function setBg(root) {
    let r = null;
    try { if (window.ART && ART.bg) r = ART.bg('home'); } catch (e) { r = null; }
    if (typeof r === 'string' && r.trim().startsWith('<')) root.prepend(G.el('div', 'PH-bg', r));
    else root.style.background = 'linear-gradient(#7fd3ff 0%,#bfe9ff 55%,#7ed957 55%,#5cc23d 100%)';
  }

  async function run(stage, api) {
    let alive = true;
    stage.innerHTML = '';
    const root = G.el('div', 'PH-root'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    setBg(root); root.appendChild(G.el('div', 'PH-veil'));
    const home = G.el('button', 'PH-home', '🏠');
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    root.appendChild(home);
    const prog = G.el('div', 'PH-prog'); root.appendChild(prog);
    const dots = TYPES.map(() => { const s = G.el('span'); prog.appendChild(s); return s; });
    const setDot = i => dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); });
    const main = G.el('div', 'PH-main'); root.appendChild(main);
    const guard = async p => { await p; if (!alive) throw 'quit'; };
    const say = t => guard(G.say(t));
    const lock = (els, on) => els.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
    const retrigger = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
    let hand = null;
    const showHand = el => { hideHand(); const r = el.getBoundingClientRect(); hand = G.el('div', 'PH-hand', '👆'); hand.style.left = (r.left + r.width / 2 - 34) + 'px'; hand.style.top = (r.bottom - 26) + 'px'; root.appendChild(hand); };
    const hideHand = () => { if (hand) { hand.remove(); hand = null; } };
    const tile = l => { const t = G.el('div', 'PH-tile' + (VOW.includes(l) ? ' vow' : ''), l); t.dataset.l = l; return t; };

    // chống bấm bừa: chạm trong 0.6 s đầu sau khi mở nút → bỏ qua (lần đầu nhắc)
    let openAt = 0, spamWarned = false, spamBusy = false;
    function tooFast(els) {
      if (performance.now() - openAt >= FAST_MS) return false;
      if (!spamWarned && !spamBusy) {
        spamWarned = true; spamBusy = true; lock(els, true);
        G.say(P.spam).then(() => { if (!alive) return; spamBusy = false; lock(els, false); openAt = performance.now(); });
      } else if (!spamBusy) openAt = performance.now();
      return true;
    }
    const open = els => { lock(els, false); openAt = performance.now(); };

    // đọc 3 âm, chữ sáng lần lượt; slow = nảy chữ + nghỉ lâu hơn; rồi đọc liền cả từ
    // quiet: chỉ đọc âm rời, để bé tự ghép ra từ
    async function blend(tiles, o, slow, quiet) {
      for (const t of tiles) {
        t.classList.add('lit'); if (slow) retrigger(t, 'bounce');
        await say(S(t.dataset.l));
        await G.sleep(slow ? 450 : 200);
        t.classList.remove('lit');
      }
      if (quiet) return;
      for (const t of tiles) t.classList.add('lit');
      await say(EN(o.w));
      await G.sleep(250);
      for (const t of tiles) t.classList.remove('lit', 'bounce');
    }

    let level = 0, firstTry = 0;
    const used = new Set();
    function pickWord(i) {
      // từ dễ (cat, sun, dog, pig…) đứng trước; sau đó trộn
      const pool = WORDS.filter(o => !used.has(o.w));
      const o = i < 3 ? pool[0] : G.shuffle(pool)[0];
      used.add(o.w); return o;
    }

    // ---------- (a) nghe ghép âm → chạm hình ----------
    async function roundA(o) {
      main.innerHTML = '';
      const row = G.el('div', 'PH-row'); main.appendChild(row);
      const tiles = [...o.w].map(l => { const t = tile(l); row.appendChild(t); return t; });
      const ear = G.el('button', 'PH-ear', '🔊'); row.appendChild(ear);
      const nOpt = (level >= 2) ? 4 : 3;
      const others = G.shuffle(WORDS.filter(x => x.w !== o.w && x.w[0] !== o.w[0]));
      const dist = [];
      if (level >= 1) dist.push(...NEAR[o.w].map(n => WORDS.find(x => x.w === n)));      // đã quen: hình nhiễu trùng âm đầu hoặc âm cuối, phải ghép đủ ba âm
      for (const x of others) { if (dist.length >= nOpt - 1) break; if (!dist.some(d => d.w[0] === x.w[0] || d === x)) dist.push(x); }
      const opts = [o, ...dist];
      const cardsBox = G.el('div', 'PH-cards'); main.appendChild(cardsBox);
      const cards = opts.map(x => { const c = G.el('button', 'PH-card', x.pic); c.dataset.w = x.w; if (x === o) c.dataset.ok = '1'; return c; });
      const layout = () => { const cur = [...cardsBox.children]; let nw = G.shuffle(cards); for (let k = 0; k < 10 && cur.length && nw.every((c, j) => c === cur[j]); k++) nw = G.shuffle(cards); nw.forEach(c => { cardsBox.appendChild(c); retrigger(c, 'swap'); setTimeout(() => c.classList.remove('swap'), 480); }); };
      layout();
      const all = [...cards, ear];
      lock(all, true);
      let wrong = 0, guided = false, busy = true, finish;
      const doneP = new Promise(r => (finish = r));
      ear.onclick = async () => { if (busy || tooFast(all)) return; busy = true; lock(all, true); await guard(blend(tiles, o, false, true)); busy = false; open(all); };
      cards.forEach(c => c.onclick = async () => {
        if (busy || c.disabled || tooFast(all)) return;
        G.sfx('tap');
        if (c.dataset.w === o.w) { busy = true; hideHand(); c.classList.remove('glow'); c.classList.add('ok'); lock(all, true); finish(); return; }
        if (guided) { G.sfx('wrong'); retrigger(c, 'bad'); return; }   // đang chỉ tay: chỉ rung
        busy = true; wrong++; lock(all, true);
        retrigger(c, 'bad');
        await guard(G.retry());
        const x = WORDS.find(q => q.w === c.dataset.w);
        if (wrong === 1) {
          // giảng: hình con chọn là "dog", bắt đầu bằng /d/; từ cần bắt đầu bằng /k/ → ghép lại chậm
          const mini = G.el('div', 'PH-mini', [...x.w].map(l => `<b class="${VOW.includes(l) ? 'v' : ''}">${l}</b>`).join(''));
          c.appendChild(mini); c.classList.add('PH-focus');
          await say([P.picked, EN(x.w)]);
          const k = [...o.w].findIndex((l, i) => l !== x.w[i]);          // âm đầu tiên khác nhau
          mini.children[k].classList.add('lit');
          if (k === 0) await say([P.starts, S(x.w[0])]);
          tiles[k].classList.add('lit'); retrigger(tiles[k], 'bounce');
          await say([[P.need, P.next, P.last][k], S(o.w[k])]);
          tiles[k].classList.remove('lit');
          await say(P.slow);
          await guard(blend(tiles, o, true, true));
          mini.remove(); c.classList.remove('bad', 'PH-focus');
          layout(); G.sfx('pop'); await G.sleep(500);
          await say(P.reask);
        } else {
          c.classList.remove('bad');
          await guard(blend(tiles, o, true));
          const ok = cards.find(q => q.dataset.w === o.w);
          guided = true; ok.classList.add('glow'); showHand(ok);
          await say(P.glow);
        }
        busy = false; open(all);
      });
      G.learn.q(qid('ghep', o));
      await say(P.listen);
      await guard(blend(tiles, o, true, true));
      await guard(blend(tiles, o, false, true));
      await say(P.askPic);
      busy = false; open(all);
      await doneP; if (!alive) throw 'quit';
      const first = wrong === 0;
      await guard(blend(tiles, o, false));                              // đúng rồi mới nghe cả từ
      return first;
    }

    // ---------- (b) nghe từ → chạm 3 chữ theo thứ tự ----------
    async function roundB(o) {
      main.innerHTML = '';
      const row = G.el('div', 'PH-row'); row.style.gap = '44px'; main.appendChild(row);
      const pic = G.el('div', 'PH-pic', o.pic); row.appendChild(pic);
      const ear = G.el('button', 'PH-ear', '🔊'); pic.appendChild(ear);
      const slotsBox = G.el('div', 'PH-slots'); row.appendChild(slotsBox);
      const slots = [...o.w].map(() => { const s = G.el('div', 'PH-slot'); slotsBox.appendChild(s); return s; });
      const nDist = (level >= 2) ? 2 : 1;
      const dl = G.shuffle(LETTERS.filter(l => !o.w.includes(l)));
      // chữ nhiễu: một nguyên âm khác nếu được (khó hơn), còn lại phụ âm
      const dv = dl.filter(l => VOW.includes(l)), dc = dl.filter(l => !VOW.includes(l));
      const dists = nDist === 2 ? [dv[0], dc[0]] : [dc[0]];
      const tray = G.el('div', 'PH-tray'); main.appendChild(tray);
      const homes = [], ttiles = [];
      for (const l of [...o.w, ...dists]) { const h = G.el('div'); const t = tile(l); t.setAttribute('role', 'button'); h.appendChild(t); homes.push(h); ttiles.push(t); }
      const reshuffle = () => { const cur = [...tray.children]; let nw = G.shuffle(homes); for (let k = 0; k < 10 && cur.length && nw.every((h, j) => h === cur[j]); k++) nw = G.shuffle(homes); nw.forEach(h => { tray.appendChild(h); retrigger(h, 'swap'); setTimeout(() => h.classList.remove('swap'), 480); }); };
      reshuffle();
      let pos = 0, wrong = 0, wrongHere = 0, guided = null, busy = true, finish;
      const doneP = new Promise(r => (finish = r));
      const placed = [];
      const all = () => [...ttiles.filter(t => !t.classList.contains('used')), ear];
      const setOk = () => ttiles.forEach(t => { if (!t.classList.contains('used') && t.dataset.l === o.w[pos]) t.dataset.ok = '1'; else delete t.dataset.ok; });
      ear.onclick = async () => { if (busy || tooFast(all())) return; busy = true; lock(all(), true); await say(EN(o.w)); busy = false; open(all()); };
      async function fly(t, slot) {
        const a = t.getBoundingClientRect(), b = slot.getBoundingClientRect();
        const f = tile(t.dataset.l); f.classList.add('PH-fly'); f.style.left = a.left + 'px'; f.style.top = a.top + 'px'; f.style.width = a.width + 'px'; f.style.height = a.height + 'px'; f.style.fontSize = '96px';
        root.appendChild(f); t.classList.add('used'); delete t.dataset.ok; void f.offsetWidth;
        f.style.transform = `translate(${b.left + (b.width - a.width) / 2 - a.left}px,${b.top + (b.height - a.height) / 2 - a.top}px)`;
        await G.sleep(380); f.remove();
        const nt = tile(t.dataset.l); slot.appendChild(nt); placed.push(nt);
      }
      ttiles.forEach(t => t.addEventListener('click', async () => {
        if (busy || t.classList.contains('used') || t.classList.contains('g-locked') || tooFast(all())) return;
        const l = t.dataset.l;
        if (l === o.w[pos]) {
          busy = true; hideHand(); t.classList.remove('glow'); guided = null; wrongHere = 0;
          G.sfx('tap'); lock(all(), true);
          await fly(t, slots[pos]);
          await say(S(l));
          pos++;
          if (pos === o.w.length) { finish(); return; }
          setOk(); busy = false; open(all());
          return;
        }
        if (guided) { G.sfx('wrong'); retrigger(t, 'bad'); return; }
        busy = true; wrong++; wrongHere++; lock(all(), true);
        retrigger(t, 'bad');
        await guard(G.retry());
        const lead = pos === 0 ? P.first : pos === o.w.length - 1 ? P.last : P.next;
        if (wrongHere === 1) {
          t.classList.add('lit', 'PH-focus');
          await say([P.youTap, S(l)]);
          t.classList.remove('lit', 'bad', 'PH-focus');
          await say(P.eachSound);
          // chữ mờ hiện trong ô trống, đọc từng âm, rồi cả từ
          const ghosts = [];
          for (let k = 0; k < slots.length; k++) {
            slots[k].classList.add('lit');
            const pt = slots[k].querySelector('.PH-tile');
            if (pt) pt.classList.add('lit');
            else { const g = G.el('div', 'PH-ghost' + (VOW.includes(o.w[k]) ? ' vow' : ''), o.w[k]); slots[k].appendChild(g); ghosts.push(g); }
            await say(S(o.w[k])); await G.sleep(300);
            slots[k].classList.remove('lit'); if (pt) pt.classList.remove('lit');
          }
          await say(EN(o.w));
          ghosts.forEach(g => g.remove());
          slots[pos].classList.add('lit');
          await say([lead, S(o.w[pos])]);
          slots[pos].classList.remove('lit');
          reshuffle(); G.sfx('pop'); await G.sleep(500);
          await say(P.redo);
        } else {
          t.classList.remove('bad');
          slots[pos].classList.add('lit');
          await say([lead, S(o.w[pos])]);
          slots[pos].classList.remove('lit');
          guided = ttiles.find(q => !q.classList.contains('used') && q.dataset.l === o.w[pos]);
          guided.classList.add('glow'); showHand(guided);
          await say(P.glow);
        }
        busy = false; open(all());
      }));
      lock(all(), true); setOk();
      G.learn.q(qid('xep', o));
      await say(P.hearWord);
      await say(EN(o.w)); await G.sleep(300); await say(EN(o.w));
      await say(P.build);
      busy = false; open(all());
      await doneP; if (!alive) throw 'quit';
      lock(all(), true);
      tray.style.visibility = 'hidden';
      await G.sleep(250);
      await guard(blend(placed, o, false));
      await say(P.sayAlong); await say(EN(o.w));
      return wrong === 0;
    }

    try {
      main.innerHTML = '<div class="PH-big">🔤</div>';
      await say(P.self);
      await say([P.hello(hero()), P.how]);
      let shownA = false, shownB = false;
      for (let i = 0; i < TYPES.length; i++) {
        setDot(i);
        const o = pickWord(i);
        if (TYPES[i] === 'a' && !shownA) { shownA = true; main.innerHTML = ''; await say(P.howA); }
        if (TYPES[i] === 'b' && !shownB) { shownB = true; main.innerHTML = ''; await say(P.howB); }
        const ok = TYPES[i] === 'a' ? await roundA(o) : await roundB(o);
        hideHand();
        if (ok) { firstTry++; level++; } else level = Math.max(0, level - 1);
        await guard(G.cheer());
        await guard(G.sleep(300));
      }
      setDot(TYPES.length);
      main.innerHTML = '<div class="PH-big">🏆</div>';
      G.sfx('win'); G.burst();
      await say(P.end);
      const r = firstTry / TYPES.length;
      api.done({ stars: r >= 0.85 ? 3 : r >= 0.6 ? 2 : 1 });
    } catch (e) { if (e !== 'quit') throw e; }
  }

  G.registerLesson({ id: 'phonics', title: 'Ghép Âm Tiếng Anh', icon: '🔤', chapter: 2, phrases, run });
})();


// ===== Chương 2: "Thư Viện Câu Ngắn" (id: read) — đọc câu ngắn, chọn hình đúng =====
(function () {
  const G = window.G;
  const STOP = { stop: true };
  const P = 'B2rd';
  const FAST_MS = 600;
  const SPAM = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const SELF = 'Mình làm xong việc này đã!';

  const EM = { 'bé': '👶', 'bà': '👵', 'mẹ': '👩', 'bò': '🐄', 'dê': '🐐', 'cò': '🦩', 'cá': '🐟', 'cờ': '🚩', 'cỏ': '🌿' };
  const SENTS = [
    ['bé có cá', ['bé có cờ', 'bà có cá']],
    ['bà bế bé', ['mẹ bế bé', 'bà bế bò']],
    ['mẹ có cờ', ['mẹ có cá', 'bé có cờ']],
    ['bò ăn cỏ', ['dê ăn cỏ', 'bò ăn cá']],
    ['bé ê a', ['bà ê a', 'bò ê a']],
    ['mẹ bế bé', ['bà bế bé', 'mẹ bế bò']],
    ['cò ăn cá', ['cò ăn cỏ', 'bò ăn cá']],
    ['bà có cờ', ['bà có cá', 'bé có cờ']],
  ];
  // từ khác nhau giữa câu đúng và câu của hình sai
  const diff = (s, alt) => { const a = s.split(' '), b = alt.split(' '); const i = a.findIndex((w, k) => w !== b[k]); return [i, a[i], b[i]]; };
  const T = {
    intro: 'Thư Viện Câu Ngắn! Mình cùng đọc câu nhé.',
    tapAll: 'Con chạm từng chữ để nghe, chạm hết các chữ nhé.',
    selfRead: 'Con tự đọc câu này nhé. Cần thì chạm vào chữ.',
    q: 'Hình nào đúng với câu này?',
    readAgain: 'Mình đọc lại từng chữ nhé.',
    notThis: (b, a) => `Hình này là ${b}, không phải ${a}.`,
    has: a => `Câu có chữ ${a}.`,
    glow: 'Hình đang sáng là đúng. Con chạm vào nhé.',
    end: 'Con đọc hết sách rồi! Giỏi quá!',
  };
  const ROUNDS = SENTS.length;

  // thẻ ôn (G.learn): độ khó và lời giảng riêng cho từng câu
  const ASK = 'Con tự đọc câu này nhé.';
  const CARD = {
    'bé có cá': { lv: 1, why: 'Có chữ bé và chữ cá, nên hình phải có em bé và con cá.' },
    'bà bế bé': { lv: 2, why: 'Có chữ bà và chữ bé, nên hình phải là bà bế em bé.' },
    'mẹ có cờ': { lv: 1, why: 'Có chữ mẹ và chữ cờ, nên hình phải có mẹ và lá cờ.' },
    'bò ăn cỏ': { lv: 2, why: 'Có chữ bò và chữ cỏ, nên hình phải là con bò ăn cỏ.' },
    'bé ê a': { lv: 1, why: 'Chữ đầu tiên là bé, nên hình phải là em bé đang ê a.' },
    'mẹ bế bé': { lv: 2, why: 'Có chữ mẹ và chữ bé, nên hình phải là mẹ bế em bé.' },
    'cò ăn cá': { lv: 2, why: 'Có chữ cò và chữ cá, nên hình phải là con cò ăn cá.' },
    'bà có cờ': { lv: 1, why: 'Có chữ bà và chữ cờ, nên hình phải có bà và lá cờ.' },
  };
  const qid = s => 'read:' + s;

  function phrases() {
    const out = [SELF, SPAM, T.intro, T.tapAll, T.selfRead, T.q, T.readAgain, T.glow, T.end, ASK, ...SENTS.map(([s]) => CARD[s].why)];
    for (const [s, alts] of SENTS) {
      out.push(s, ...s.split(' '));
      for (const alt of alts) { const [, a, b] = diff(s, alt); out.push(T.notThis(b, a), T.has(a), a, b); }
    }
    return [...new Set(out)];
  }

  // vẽ hình cho câu: chủ thể + hành động + đồ vật
  function picHtml(s) {
    const w = s.split(' '), sub = EM[w[0]], verb = w[1];
    if (verb === 'ê') return `<span class="sub">${sub}</span><span class="o o-sing">🎶</span><span class="o o-book">📖</span>`;
    const obj = EM[w[2]];
    if (verb === 'bế') return `<span class="sub">${sub}</span><span class="o o-hug">${obj}</span><span class="o o-heart">💗</span>`;
    if (verb === 'ăn') return `<span class="sub">${sub}</span><span class="o o-eat">${obj}</span><span class="o o-yum">😋</span>`;
    return `<span class="sub">${sub}</span><span class="o o-has">${obj}</span>`;
  }

  // hình thu nhỏ cho thẻ ôn, tự đủ style: [chữ, trái, trên, cỡ]
  function miniPic(s) {
    const w = s.split(' '), sub = EM[w[0]], obj = EM[w[2]];
    const parts = w[1] === 'ê' ? [[sub, 22, 26, 92], ['🎶', 108, 0, 40], ['📖', 92, 104, 50]]
      : w[1] === 'bế' ? [[sub, 14, 12, 90], [obj, 72, 92, 64], ['💗', 116, 2, 36]]
      : w[1] === 'ăn' ? [[sub, 40, 22, 92], [obj, 0, 102, 58], ['😋', 116, 0, 38]]
      : [[sub, 16, 14, 96], [obj, 90, 96, 60]];
    return `<span style="position:relative;display:block;width:160px;height:164px">${parts.map(([e, x, y, z]) => `<span style="position:absolute;left:${x}px;top:${y}px;font-size:${z}px;line-height:1">${e}</span>`).join('')}</span>`;
  }
  // nhiễu: đổi chữ đầu, đổi chữ cuối, hoặc đổi cả hai. Bốc 2 trong 3 để hình đúng không luôn là hình "giống cả hai hình kia"
  function cardAlts([s, alts]) {
    const [i, , b] = diff(s, alts[0]), [j] = diff(s, alts[1]);
    if (i === j) return alts;
    const both = alts[1].split(' '); both[i] = b;
    return G.shuffle([...alts, both.join(' ')]).slice(0, 2);
  }
  G.learn.bank('read', {
    items: () => SENTS.map(([s]) => ({ id: qid(s), skill: 'tv.cau', label: 'Đọc: ' + s, lv: CARD[s].lv })),
    card: id => {
      const row = SENTS.find(([s]) => qid(s) === id), s = row[0];
      return {
        ask: [ASK, T.q],                 // không đọc hộ câu: bé phải tự đọc
        show: `<span style="font-size:120px;line-height:1.2;white-space:nowrap;word-spacing:.12em">${s}</span>`,
        opts: [{ html: miniPic(s), ok: true }, ...cardAlts(row).map(a => ({ html: miniPic(a) }))],
        why: [T.readAgain, ...s.split(' '), CARD[s].why],
        brief: [s, CARD[s].why],
      };
    },
  });

  const CSS = `
.${P}-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#ffe9c7 0%,#ffd9a8 62%,#c98a4b 62.2%,#a86d35 100%)}
.${P}-bg{position:absolute;inset:0;pointer-events:none;z-index:0}.${P}-bg svg{width:100%;height:100%;display:block}
.${P}-home{position:absolute;left:16px;top:14px;z-index:30;width:96px;height:96px;border-radius:50%;background:#fffaf0;font-size:48px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.${P}-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.9);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.${P}-prog span{font-size:36px;filter:grayscale(1) opacity(.35)}.${P}-prog span.on{filter:none}
.${P}-book{position:absolute;left:290px;right:230px;top:112px;height:200px;z-index:10;background:#fffaf0;border:8px solid #2b2140;border-radius:36px;box-shadow:0 10px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;gap:22px}
.${P}-book::before{content:"";position:absolute;left:50%;top:10px;bottom:10px;width:0;border-left:4px dashed rgba(43,33,64,.15)}
.${P}-w{position:relative;min-width:140px;height:150px;padding:0 18px;border-radius:28px;background:#e8f7ff;border:6px solid #2b2140;box-shadow:0 7px 0 rgba(0,0,0,.18);font-size:96px;font-weight:900;line-height:1;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140;transition:transform .2s,background .2s}
.${P}-w.heard{background:#d6f7c4}
.${P}-w.heard::after{content:"✓";position:absolute;right:-12px;top:-16px;width:40px;height:40px;border-radius:50%;background:#7ed957;border:4px solid #2b2140;font-size:26px;line-height:32px;color:#fff}
.${P}-w.lit{background:#fff1a8;transform:translateY(-12px) scale(1.06)}
.${P}-w.key{background:#ffd3e0;color:#d6336c;box-shadow:0 0 0 8px #ff7aa2,0 7px 0 rgba(0,0,0,.18)}
.${P}-w.nudge{animation:${P}-nudge .6s ease-in-out 3}
@keyframes ${P}-nudge{50%{transform:translateY(-14px)}}
.${P}-pics{position:absolute;left:290px;right:230px;top:350px;height:330px;z-index:8;display:flex;justify-content:center;gap:30px}
.${P}-pic{position:relative;width:230px;height:290px;border-radius:34px;background:#fffaf0;border:8px solid #2b2140;box-shadow:0 10px 0 rgba(0,0,0,.2);padding:0;transition:transform .2s,opacity .2s}
.${P}-pic.two{width:260px}
.${P}-pic .sub{position:absolute;left:50%;top:40px;transform:translateX(-58%);font-size:130px;line-height:1}
.${P}-pic .o{position:absolute;line-height:1}
.${P}-pic .o-has{left:128px;top:150px;font-size:76px}
.${P}-pic .o-hug{left:76px;top:132px;font-size:72px}
.${P}-pic .o-heart{right:22px;top:22px;font-size:46px}
.${P}-pic .o-eat{left:14px;top:150px;font-size:80px}
.${P}-pic .o-yum{right:16px;top:20px;font-size:50px}
.${P}-pic .o-sing{right:12px;top:14px;font-size:56px}
.${P}-pic .o-book{left:120px;top:168px;font-size:64px}
.${P}-pic .lab{position:absolute;left:50%;bottom:-48px;transform:translateX(-50%);min-width:120px;padding:2px 18px;border-radius:24px;background:#ff7aa2;border:5px solid #2b2140;color:#fff;font-size:52px;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif;white-space:nowrap;animation:${P}-pop .4s}
.${P}-pic.g-locked{opacity:.8;filter:saturate(.7)}
.${P}-pic.cmpw{opacity:1;filter:none;box-shadow:0 0 0 10px #ff7aa2,0 10px 0 rgba(0,0,0,.2)}
.${P}-pic.no{animation:g-shake .35s}
.${P}-pic.yes{background:#d6f7c4;animation:${P}-pop .6s}
.${P}-pic.hint{animation:${P}-glow .6s infinite alternate}
@keyframes ${P}-glow{from{box-shadow:0 0 0 6px #ffd23f,0 10px 0 rgba(0,0,0,.2)}to{box-shadow:0 0 0 18px #ffd23f,0 10px 0 rgba(0,0,0,.2)}}
@keyframes ${P}-pop{0%{transform:scale(.7)}70%{transform:scale(1.08)}100%{transform:none}}
.${P}-pic.in{animation:${P}-in .5s ease-out}
@keyframes ${P}-in{from{transform:translateY(80px);opacity:0}to{transform:none;opacity:1}}
.${P}-hand{position:absolute;z-index:26;font-size:96px;pointer-events:none;animation:${P}-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes ${P}-hand{from{transform:translateY(0)}to{transform:translateY(-24px)}}
`;

  G.registerLesson({
    id: 'read', title: 'Thư Viện Câu Ngắn', icon: '📖', chapter: 2, place: 'library',
    phrases,
    run(stage, api) {
      if (!document.getElementById(P + '-css')) { const s = document.createElement('style'); s.id = P + '-css'; s.textContent = CSS; document.head.appendChild(s); }
      stage.innerHTML = '';
      const root = G.el('div', P + '-root'); stage.appendChild(root);
      const shelf = (y, x0, x1) => { let h = ''; const cols = ['#ff7aa2', '#5cc8ff', '#ffd23f', '#7ed957', '#b48cff', '#ff9f43']; let x = x0, i = 0; while (x < x1 - 30) { const w = 26 + (i * 7) % 18, hh = 70 + (i * 13) % 30; h += `<rect x="${x}" y="${y - hh}" width="${w}" height="${hh}" rx="5" fill="${cols[i % 6]}" stroke="#2b2140" stroke-width="4"/>`; x += w + 4; i++; } return h + `<rect x="${x0 - 10}" y="${y}" width="${x1 - x0 + 20}" height="16" rx="6" fill="#8a5a2b" stroke="#2b2140" stroke-width="4"/>`; };
      root.appendChild(G.el('div', P + '-bg', `<svg viewBox="0 0 1280 800" preserveAspectRatio="none">
        ${shelf(130, 140, 270)}${shelf(260, 20, 270)}${shelf(400, 20, 270)}${shelf(400, 1070, 1270)}${shelf(320, 1080, 1270)}
        <rect x="560" y="0" width="160" height="10" fill="#c98a4b"/>
        <g font-size="44"><text x="1100" y="560">🪴</text><text x="330" y="770">🧸</text><text x="1150" y="770">📚</text></g>
      </svg>`));
      let dead = false;
      const home = G.el('button', P + '-home', '🏠'); root.appendChild(home);
      home.onclick = () => { dead = true; G.stop(); G.sfx('tap'); api.quit(); };
      const chk = () => { if (dead || !root.isConnected) throw STOP; };
      const say = async t => { chk(); await G.say(t); chk(); };
      const sleep = async ms => { chk(); await G.sleep(ms); chk(); };
      const prog = G.el('div', P + '-prog'); for (let i = 0; i < ROUNDS; i++) prog.appendChild(G.el('span', '', '📖')); root.appendChild(prog);
      const setProg = k => [...prog.children].forEach((s, i) => s.classList.toggle('on', i < k));
      const book = G.el('div', P + '-book'); root.appendChild(book);
      const picsBox = G.el('div', P + '-pics'); root.appendChild(picsBox);

      let pending = null, openAt = 0, spamWarned = false, pics = [], words = [], hand = null, wordsOn = false, onAllHeard = null;
      const lock = on => pics.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      const open = () => { lock(false); openAt = performance.now(); wordsOn = true; };
      const pick = () => new Promise(r => { pending = r; });
      const dropHand = () => { if (hand) { hand.remove(); hand = null; } pics.forEach(b => b.classList.remove('hint')); };

      function setSentence(s) {
        book.innerHTML = '';
        words = s.split(' ').map(w => {
          const b = G.el('button', P + '-w', w);
          b.onclick = async () => {
            if (!wordsOn || G.isSpeaking()) return;
            G.sfx('tap'); b.classList.add('lit', 'heard');
            await G.say(w); b.classList.remove('lit');
            if (onAllHeard && words.every(x => x.classList.contains('heard'))) { const f = onAllHeard; onAllHeard = null; f(); }
          };
          book.appendChild(b); return b;
        });
      }
      function setPics(list) {
        picsBox.innerHTML = '';
        pics = list.map(s => {
          const b = G.el('button', P + '-pic in' + (list.length < 3 ? ' two' : ''), picHtml(s));
          b.dataset.s = s;
          b.onclick = () => { if (b.disabled || !pending) return; G.sfx('tap'); const r = pending; pending = null; r(b); };
          picsBox.appendChild(b); return b;
        });
      }
      async function reshuffle() {
        const order = pics.map(b => b.dataset.s).join();
        let sh; for (let k = 0; k < 6; k++) { sh = G.shuffle(pics); if (sh.map(b => b.dataset.s).join() !== order) break; }
        sh.forEach(b => { picsBox.appendChild(b); b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); });
        G.sfx('pop'); await sleep(500);
      }
      function point(b) {
        dropHand(); b.classList.add('hint');
        hand = G.el('div', P + '-hand', '👆');
        const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
        hand.style.left = (br.left - rr.left + br.width / 2 - 40) + 'px'; hand.style.top = (br.bottom - rr.top - 70) + 'px';
        root.appendChild(hand);
      }
      const clearMarks = () => { words.forEach(w => w.classList.remove('key', 'lit')); pics.forEach(p => { p.classList.remove('cmpw'); const l = p.querySelector('.lab'); if (l) l.remove(); }); };
      // giảng giải: đọc từng chữ có tô sáng, rồi chỉ ra chữ làm hình khác đi
      async function teach(s, wrongPic, short) {
        const [i, a, b] = diff(s, wrongPic.dataset.s);
        if (!short) {
          await say(T.readAgain);
          for (const w of words) { w.classList.add('lit'); await say(w.textContent); w.classList.remove('lit'); await sleep(120); }
          words.forEach(w => w.classList.add('lit')); await say(s); words.forEach(w => w.classList.remove('lit'));
          wrongPic.classList.add('cmpw'); wrongPic.appendChild(G.el('span', 'lab', b));
          words[i].classList.add('key');
          await say(T.notThis(b, a));
          await say(T.has(a));
          await sleep(300);
        } else {
          words[i].classList.add('key');
          await say(T.has(a));
        }
        clearMarks();
      }

      const order = G.shuffle(SENTS.slice(0, 4)).concat(G.shuffle(SENTS.slice(4)));
      let wrongTotal = 0, firstTry = 0;

      (async () => {
        await say([SELF, T.intro]);
        for (let r = 0; r < ROUNDS; r++) {
          const [s, alts] = order[r];
          const two = wrongTotal >= 4;
          setSentence(s);
          setPics(G.shuffle([s, ...G.shuffle(alts).slice(0, two ? 1 : 2)]));
          pics.forEach(b => { if (b.dataset.s === s) b.dataset.ok = '1'; });
          lock(true); wordsOn = false;
          await sleep(500);
          if (r < 2) {                      // hai câu đầu: chạm hết các chữ rồi mới chọn hình
            await say(T.tapAll);
            words.forEach(w => w.classList.add('nudge'));
            const heard = new Promise(res => { onAllHeard = res; });
            wordsOn = true;
            await heard; chk();
            words.forEach(w => w.classList.remove('nudge'));
            while (G.isSpeaking()) await sleep(100);
            wordsOn = false;
            await say(T.q);
          } else {
            await say([T.selfRead, T.q]);
          }
          G.learn.q(qid(s));
          open();
          let wrong = 0, guided = false;
          for (;;) {
            const b = await pick(); chk();
            if (performance.now() - openAt < FAST_MS) {
              if (!spamWarned) { spamWarned = true; lock(true); wordsOn = false; await say(SPAM); }
              open(); continue;
            }
            if (b.dataset.s === s) {
              if (!wrong) firstTry++;
              dropHand(); lock(true); wordsOn = false; b.classList.remove('g-locked'); b.classList.add('yes');
              await G.cheer(); chk();
              words.forEach(w => w.classList.add('lit')); await say(s); words.forEach(w => w.classList.remove('lit'));
              break;
            }
            b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
            if (guided) { G.sfx('wrong'); continue; }
            wrong++; wrongTotal++;
            lock(true); wordsOn = false;
            await G.retry(); chk();
            await teach(s, b, wrong >= 2);
            if (wrong >= 2) {
              guided = true;
              point(pics.find(x => x.dataset.s === s));
              await say(T.glow);
            } else {
              await reshuffle();
              await say(T.q);
            }
            open();
          }
          setProg(r + 1);
          await sleep(900);
        }
        picsBox.innerHTML = ''; book.innerHTML = ''; pics = []; words = [];
        G.sfx('win'); G.burst();
        await say(T.end);
        const ratio = firstTry / ROUNDS;
        api.done({ stars: ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1 });
      })().catch(e => { if (e !== STOP) console.error(e); });
    },
  });
})();


// ===== Chương 2: "Vườn Ghép Vần" (id: rhyme) — phụ âm + nguyên âm (+ dấu thanh) thành tiếng =====
(function () {
  const G = window.G;
  const STOP = { stop: true };
  const P = 'B2rh';
  const FAST_MS = 600;
  const SPAM = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const SELF = 'Mình làm xong việc này đã!';

  const CN = { b: 'bờ', m: 'mờ', c: 'cờ', l: 'lờ', h: 'hờ' };
  const VW = ['a', 'e', 'o', 'ô', 'ơ', 'i'];
  const TONES = ['', 'huyền', 'sắc', 'nặng', 'hỏi', 'ngã'];
  const TMARK = { '': '', 'huyền': '\u0300', 'sắc': '\u0301', 'nặng': '\u0323', 'hỏi': '\u0309', 'ngã': '\u0303' };
  const TFEAT = {
    '': 'Chữ này không có dấu.',
    'huyền': 'Dấu huyền nghiêng sang trái.',
    'sắc': 'Dấu sắc nghiêng sang phải.',
    'nặng': 'Dấu nặng là cái chấm ở dưới.',
    'hỏi': 'Dấu hỏi giống cái móc câu.',
    'ngã': 'Dấu ngã như con sóng nhỏ.',
  };
  const ok = (c, v) => !(c === 'c' && (v === 'e' || v === 'i'));      // "ce", "ci" sai chính tả
  const syl = (c, v, t = '') => (c + v + TMARK[t]).normalize('NFC');
  const SYLS = []; for (const c of Object.keys(CN)) for (const v of VW) if (ok(c, v)) SYLS.push([c, v]);
  // phần B: tiếng có dấu
  const TONED = [['m', 'e', 'nặng'], ['m', 'e', 'huyền'], ['b', 'a', 'huyền'], ['b', 'o', 'huyền'], ['c', 'a', 'sắc'], ['c', 'o', 'hỏi'], ['l', 'a', 'sắc'], ['h', 'ô', 'hỏi'], ['b', 'e', 'sắc'], ['c', 'ơ', 'huyền']];
  // phần C: đọc chữ -> chọn hình
  const PICS = [
    ['m', 'e', 'nặng', '👩', 'mẹ'], ['c', 'a', 'sắc', '🐟', 'con cá'], ['b', 'o', 'huyền', '🐄', 'con bò'], ['l', 'a', 'sắc', '🍃', 'chiếc lá'],
    ['h', 'ô', 'hỏi', '🐯', 'con hổ'], ['b', 'e', 'sắc', '👶', 'em bé'], ['b', 'a', 'huyền', '👵', 'bà'], ['c', 'o', 'hỏi', '🌿', 'cây cỏ'],
    ['c', 'a', 'huyền', '🍆', 'quả cà'], ['b', 'ơ', '', '🥑', 'quả bơ'], ['c', 'ơ', 'huyền', '🚩', 'lá cờ'],
  ];
  const T = {
    intro: 'Vườn Ghép Vần! Mình ghép chữ thành tiếng, hoa sẽ nở.',
    howA: 'Con nghe ghép tiếng, rồi chạm bông hoa đúng nhé.',
    qA: 'Bông hoa nào đúng?',
    howB: 'Bây giờ có thêm dấu. Con nhìn kỹ dấu nhé.',
    qB: s => `Bông hoa nào là chữ ${s}?`,
    howC: 'Bây giờ con tự đọc chữ, rồi chọn hình đúng nhé.',
    qC: 'Con đọc chữ này. Hình nào đúng?',
    tapPiece: 'Con chạm vào chữ để nghe nhé.',
    is: s => `Đây là chữ ${s}.`,
    need: s => `Mình cần chữ ${s}.`,
    pic: cap => `Hình ${cap}.`,
    picWrong: cap => `Hình con chọn là ${cap}.`,
    glowF: 'Bông hoa đang sáng là đúng. Con chạm vào nhé.',
    glowP: 'Hình đang sáng là đúng. Con chạm vào nhé.',
    qCard: 'Con chạm vào chữ đúng nhé.',                              // câu hỏi trên thẻ ôn (không có bông hoa)
    end: 'Cả vườn hoa đã nở! Con ghép vần giỏi quá!',
  };
  const spell = (c, v, t) => t ? [CN[c], v, syl(c, v), t, syl(c, v, t)] : [CN[c], v, syl(c, v)];
  const ROUNDS = 9;

  function phrases() {
    const out = [SELF, SPAM, T.intro, T.howA, T.qA, T.howB, T.howC, T.qC, T.tapPiece, T.glowF, T.glowP, T.qCard, T.end];
    out.push(...Object.values(CN), ...VW, ...TONES.filter(Boolean), ...Object.values(TFEAT));
    const all = new Set();
    for (const [c, v] of SYLS) all.add(syl(c, v));
    for (const [c, v] of [...TONED, ...PICS]) for (const t of TONES) all.add(syl(c, v, t));
    for (const s of all) out.push(s, T.is(s), T.need(s), T.qB(s));
    for (const p of PICS) out.push(T.pic(p[4]), T.picWrong(p[4]));
    return [...new Set(out)];
  }

  // ---------- kho câu hỏi cho sổ học (learn.js) và thẻ "quái cũ quay lại"
  const qid = (kind, it) => `rhyme:${kind}-${syl(it[0], it[1], it[2])}`;
  // nhiễu gần giống: chữ dễ nhìn nhầm, dấu dễ nhầm; hình thì tên có chung chữ hoặc chung dấu
  const NEAR_C = { b: ['h', 'l'], m: ['h', 'b'], c: ['m', 'h'], l: ['b', 'h'], h: ['b', 'm'] };
  const NEAR_V = { a: ['o', 'e'], e: ['a', 'o'], o: ['ô', 'ơ'], 'ô': ['ơ', 'o'], 'ơ': ['ô', 'o'], i: ['e', 'a'] };
  const NEAR_T = { 'huyền': ['sắc', 'hỏi'], 'sắc': ['huyền', ''], 'nặng': ['hỏi', 'sắc'], 'hỏi': ['ngã', 'nặng'] };
  const NEAR_P = {
    'mẹ': ['bé', 'lá'], 'cá': ['cà', 'lá'], 'bò': ['cỏ', 'bơ'], 'lá': ['cá', 'bà'], 'hổ': ['bò', 'cỏ'], 'bé': ['mẹ', 'bà'],
    'bà': ['cà', 'bò'], 'cỏ': ['bò', 'cờ'], 'cà': ['cá', 'bà'], 'bơ': ['cờ', 'bò'], 'cờ': ['bơ', 'cỏ'],
  };
  // đổi kiểu nhiễu theo từng câu, để không đoán được bằng cách tìm chữ "có mặt nhiều nhất"
  function nearSyl(c, v) {
    const [v1, v2] = NEAR_V[v].filter(x => ok(c, x)).concat('ơ'), [c1, c2] = NEAR_C[c].filter(x => ok(x, v));
    return [
      [syl(c, v1), syl(c1, v)],
      [syl(c, v1), syl(c, v2)],
      [syl(c, v1), syl(c1, v1)],
      [syl(c1, v), syl(c2, v)],
    ][SYLS.findIndex(s => s[0] === c && s[1] === v) % 4];
  }
  G.learn.bank('rhyme', {
    items: () => [
      ...SYLS.map(s => ({ id: qid('ghep', s), skill: 'tv.van', label: `Ghép: ${s[0]} + ${s[1]} = ${syl(...s)}`, lv: 'oôơ'.includes(s[1]) ? 2 : 1 })),
      ...TONED.map(s => ({ id: qid('dau', s), skill: 'tv.dau', label: `Dấu ${s[2]}: ${syl(...s)}`, lv: s[2] === 'hỏi' ? 3 : 2 })),
      ...PICS.map(p => ({ id: qid('doc', p), skill: 'tv.van', label: `Đọc: ${syl(p[0], p[1], p[2])}`, lv: ['cá', 'cà', 'bơ', 'cờ'].includes(syl(p[0], p[1], p[2])) ? 3 : 2 })),
    ],
    card: id => {
      const kind = id.split(':')[1].split('-')[0], [c, v, t, em, cap] = { ghep: SYLS, dau: TONED, doc: PICS }[kind].find(x => qid(kind, x) === id);
      const w = syl(c, v, t), font = 'font-family:Nunito,\'Baloo 2\',Arial,sans-serif;font-weight:900;line-height:1.2;color:#2b2140';
      const face = k => `<span style="${font};font-size:84px">${k}</span>`, ear = '<span style="font-size:150px;line-height:1.2">👂</span>';
      if (kind === 'doc') {
        // bé tự đọc: không đọc to chữ này trước khi bé chọn
        const pic = p => `<span style="font-size:110px;line-height:1.1">${p[3]}</span>`;
        return {
          ask: T.qC,
          show: `<span style="${font};font-size:150px;background:#fffaf0;border:7px solid #2b2140;border-radius:36px;padding:4px 44px 12px">${w}</span>`,
          opts: [{ html: pic([c, v, t, em]), ok: true }, ...NEAR_P[w].map(k => PICS.find(p => syl(p[0], p[1], p[2]) === k)).map(p => ({ html: pic(p), say: T.picWrong(p[4]) }))],
          why: [...spell(c, v, t), T.pic(cap)], brief: [w, T.pic(cap)],
        };
      }
      const wrong = kind === 'dau' ? NEAR_T[t].map(x => syl(c, v, x)) : nearSyl(c, v);
      return {
        ask: kind === 'dau' ? [T.need(w), T.qCard] : [...spell(c, v), T.qCard],
        show: ear,
        opts: [{ html: face(w), ok: true }, ...wrong.map(k => ({ html: face(k), say: T.is(k) }))],
        why: kind === 'dau' ? [...spell(c, v, t).slice(2), TFEAT[t]] : [T.need(w), ...spell(c, v)],
        brief: kind === 'dau' ? [w, TFEAT[t]] : spell(c, v),
      };
    },
  });

  // hình dấu thanh (SVG)
  const TSVG = {
    'huyền': '<line x1="30" y1="22" x2="70" y2="78"/>',
    'sắc': '<line x1="30" y1="78" x2="70" y2="22"/>',
    'nặng': '<circle cx="50" cy="56" r="13" class="fill"/>',
    'hỏi': '<path d="M32 34 Q34 14 52 14 Q70 14 68 32 Q66 46 50 50 L50 74"/>',
    'ngã': '<path d="M18 58 Q30 32 46 46 Q60 60 72 40 Q78 30 84 34"/>',
  };
  const toneTile = t => `<span class="${P}-tile tone" data-k="t">${t ? `<svg viewBox="0 0 100 100">${TSVG[t]}</svg>` : ''}</span>`;
  // tiếng lớp đôi: chữ đủ dấu màu hồng ở dưới, tiếng không dấu màu mực đè lên -> chỉ lộ dấu thanh màu hồng
  const big = (c, v, t) => t ? `<span class="${P}-lt"><span class="pk">${syl(c, v, t)}</span><span class="bs">${syl(c, v)}</span></span>` : `<span class="${P}-lt"><span class="bs0">${syl(c, v)}</span></span>`;
  const PETAL = ['#ff7aa2', '#ffd23f', '#b48cff', '#ff9f43'];
  const flowerSvg = i => `<svg viewBox="0 0 220 300"><path d="M110 170 Q104 240 110 300" stroke="#3f9e2f" stroke-width="12" fill="none"/>
    <path d="M110 250 Q60 230 52 196 Q96 200 110 240 Z" fill="#7ed957" stroke="#2b2140" stroke-width="5"/>
    <g fill="${PETAL[i % 4]}" stroke="#2b2140" stroke-width="6" class="pet">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="110" cy="40" rx="38" ry="46" transform="rotate(${a} 110 105)"/>`).join('')}</g>
    <circle cx="110" cy="105" r="68" fill="#fffaf0" stroke="#2b2140" stroke-width="7" class="ctr"/></svg>`;

  const CSS = `
.${P}-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#9fe0ff 0%,#d8f4ff 45%,#8be36a 46%,#4fb83a 100%)}
.${P}-bg{position:absolute;inset:0;pointer-events:none;z-index:0}.${P}-bg svg{width:100%;height:100%;display:block}
.${P}-home{position:absolute;left:16px;top:14px;z-index:30;width:96px;height:96px;border-radius:50%;background:#fffaf0;font-size:48px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.${P}-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.88);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.${P}-prog span{font-size:36px;filter:grayscale(1) opacity(.35)}.${P}-prog span.on{filter:none}
.${P}-bar{position:absolute;left:290px;right:240px;top:112px;height:200px;z-index:10;display:flex;align-items:center;justify-content:center;gap:16px}
.${P}-tile{display:inline-flex;align-items:center;justify-content:center;min-width:120px;height:150px;padding:0 14px;border-radius:30px;background:#fffaf0;border:7px solid #2b2140;box-shadow:0 8px 0 rgba(0,0,0,.18);font-size:110px;font-weight:900;line-height:1;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140;transition:transform .2s,background .2s}
.${P}-tile.v{color:#e8457a}
.${P}-tile.tone svg{width:100px;height:100px;fill:none;stroke:#e8457a;stroke-width:12;stroke-linecap:round;stroke-linejoin:round}
.${P}-tile.tone svg .fill{fill:#e8457a;stroke:none}
.${P}-tile.lit{background:#fff1a8;transform:translateY(-12px) scale(1.06);border-color:#ff7aa2}
.${P}-tile.res{min-width:220px}
.${P}-tile.q{background:#e8f7ff;color:#5b8fb0}
.${P}-op{font-size:70px;font-weight:900;color:#2b2140}
button.${P}-tile{cursor:pointer}
.${P}-bed{position:absolute;left:290px;right:220px;top:350px;height:330px;z-index:8;display:flex;justify-content:center;align-items:flex-start;gap:40px}
.${P}-fl{position:relative;width:210px;height:290px;background:none;padding:0;transition:transform .2s}
.${P}-bed.four{gap:14px}.${P}-bed.four .${P}-fl{width:180px;height:250px}.${P}-bed.four .${P}-fl .tx{top:40px;height:105px;font-size:70px}
.${P}-fl svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.${P}-fl .tx{position:absolute;left:0;right:0;top:48px;height:120px;display:flex;align-items:center;justify-content:center;font-size:82px;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140;line-height:1}
.${P}-fl .tx.em{font-size:92px}
.${P}-fl .sway{position:absolute;inset:0;transform-origin:50% 100%;animation:${P}-sway 3s ease-in-out infinite alternate}
.${P}-fl:nth-child(2) .sway{animation-delay:-1s}.${P}-fl:nth-child(3) .sway{animation-delay:-2s}
@keyframes ${P}-sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.${P}-fl.g-locked{opacity:.7;filter:saturate(.6)}
.${P}-fl.no{animation:g-shake .35s}
.${P}-fl.yes{animation:${P}-bloom .8s}
.${P}-fl.yes .pet{animation:${P}-spin 1s ease-out}
@keyframes ${P}-bloom{40%{transform:scale(1.2) translateY(-20px)}}
@keyframes ${P}-spin{from{transform:rotate(0)}to{transform:rotate(120deg)}}
.${P}-fl .pet{transform-origin:110px 105px}
.${P}-fl.hint .ctr{stroke:#ffd23f;stroke-width:14;animation:${P}-glow .6s infinite alternate}
@keyframes ${P}-glow{from{stroke-width:8}to{stroke-width:18}}
.${P}-fl.in{animation:${P}-grow .6s ease-out}
@keyframes ${P}-grow{from{transform:scale(.2) translateY(200px);opacity:0}to{transform:none;opacity:1}}
.${P}-hand{position:absolute;z-index:26;font-size:96px;pointer-events:none;animation:${P}-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes ${P}-hand{from{transform:translateY(0)}to{transform:translateY(-24px)}}
.${P}-ex{position:absolute;left:290px;right:240px;top:108px;z-index:25;background:#fffaf0;border:8px solid #2b2140;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.25);padding:16px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;animation:${P}-pop .4s}
@keyframes ${P}-pop{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.05)}100%{transform:none;opacity:1}}
.${P}-ex .row{display:flex;align-items:center;gap:10px}
.${P}-ex .row .${P}-tile{min-width:96px;height:124px;font-size:92px;border-width:6px;border-radius:24px}.${P}-ex .row .${P}-tile.res{min-width:170px}.${P}-ex .row .${P}-tile.tone svg{width:80px;height:80px}.${P}-ex .row .${P}-op{font-size:56px}
.${P}-ex .cmp{display:flex;gap:40px;align-items:center}
.${P}-ex .cell{display:flex;align-items:center;gap:10px;border-radius:26px;padding:4px 20px;border:6px solid transparent;opacity:.5;transition:all .2s;font-size:56px}
.${P}-ex .cell.lit{opacity:1;border-color:#ffd23f;background:#fff6cc}
.${P}-ex .cell .w{font-size:80px;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif}
.${P}-ex .cell .pic{font-size:90px;line-height:1}
.${P}-lt{position:relative;display:inline-block;line-height:1;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif}
.${P}-lt .pk{color:#ff3d7f;animation:${P}-mk .5s ease-in-out infinite alternate}
.${P}-lt .bs{position:absolute;left:0;top:0;color:#2b2140;-webkit-text-stroke:5px #2b2140}
.${P}-lt .bs0{color:#2b2140}
@keyframes ${P}-mk{from{color:#ff3d7f}to{color:#ffb21f}}
`;

  G.registerLesson({
    id: 'rhyme', title: 'Vườn Ghép Vần', icon: '🌻', chapter: 2, place: 'garden',
    phrases,
    run(stage, api) {
      if (!document.getElementById(P + '-css')) { const s = document.createElement('style'); s.id = P + '-css'; s.textContent = CSS; document.head.appendChild(s); }
      stage.innerHTML = '';
      const root = G.el('div', P + '-root'); stage.appendChild(root);
      root.appendChild(G.el('div', P + '-bg', `<svg viewBox="0 0 1280 800" preserveAspectRatio="none">
        <circle cx="210" cy="130" r="58" fill="#ffd23f" stroke="#2b2140" stroke-width="6"/>
        <g fill="#fff" stroke="#2b2140" stroke-width="5"><ellipse cx="560" cy="80" rx="60" ry="22" opacity=".9"/><ellipse cx="1000" cy="60" rx="50" ry="20"/></g>
        <g stroke="#2b2140" stroke-width="5" fill="#a0652e"><rect x="270" y="330" width="16" height="70"/><rect x="1060" y="330" width="16" height="70"/></g>
        <path d="M270 345 H1076 M270 380 H1076" stroke="#c98a4b" stroke-width="10"/>
        <ellipse cx="660" cy="720" rx="420" ry="70" fill="#8a5a2b" opacity=".35"/>
        <g font-size="40">${[[330, 760], [980, 770], [1150, 640], [300, 470], [1200, 450]].map(([x, y], i) => `<text x="${x}" y="${y}">${['🌼', '🌷', '🍄', '🌱', '🦋'][i]}</text>`).join('')}</g>
      </svg>`));
      let dead = false;
      const home = G.el('button', P + '-home', '🏠'); root.appendChild(home);
      home.onclick = () => { dead = true; G.stop(); G.sfx('tap'); api.quit(); };
      const chk = () => { if (dead || !root.isConnected) throw STOP; };
      const say = async t => { chk(); await G.say(t); chk(); };
      const sleep = async ms => { chk(); await G.sleep(ms); chk(); };
      const prog = G.el('div', P + '-prog'); for (let i = 0; i < ROUNDS; i++) prog.appendChild(G.el('span', '', '🌻')); root.appendChild(prog);
      const setProg = k => [...prog.children].forEach((s, i) => s.classList.toggle('on', i < k));
      const bar = G.el('div', P + '-bar'); root.appendChild(bar);
      const bed = G.el('div', P + '-bed'); root.appendChild(bed);

      let pending = null, openAt = 0, spamWarned = false, fls = [], hand = null, barOpen = false;
      const lock = on => fls.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      const open = () => { lock(false); openAt = performance.now(); barOpen = true; };
      const pick = () => new Promise(r => { pending = r; });
      const dropHand = () => { if (hand) { hand.remove(); hand = null; } fls.forEach(b => b.classList.remove('hint')); };
      // chạm chữ trên thanh ghép để nghe (chỉ khi đang chờ trả lời)
      bar.addEventListener('click', e => {
        const t = e.target.closest('[data-say]'); if (!t || !barOpen || G.isSpeaking()) return;
        G.sfx('tap'); t.classList.add('lit'); G.say(t.dataset.say).then(() => t.classList.remove('lit'));
      });

      function setFlowers(opts, isPic) {
        bed.innerHTML = ''; bed.classList.toggle('four', opts.length > 3);
        fls = opts.map((o, i) => {
          const b = G.el('button', P + '-fl in', `<div class="sway">${flowerSvg(i)}<div class="tx${isPic ? ' em' : ''}">${o.face}</div></div>`);
          b.dataset.k = o.key;
          b.onclick = () => { if (b.disabled || !pending) return; G.sfx('tap'); const r = pending; pending = null; r(b); };
          bed.appendChild(b); return b;
        });
      }
      async function reshuffle() {
        const order = fls.map(b => b.dataset.k).join();
        let sh; for (let k = 0; k < 6; k++) { sh = G.shuffle(fls); if (sh.map(b => b.dataset.k).join() !== order) break; }
        sh.forEach(b => { bed.appendChild(b); b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); });
        G.sfx('pop'); await sleep(600);
      }
      function point(b) {
        dropHand(); b.classList.add('hint');
        hand = G.el('div', P + '-hand', '👆');
        const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
        hand.style.left = (br.left - rr.left + br.width / 2 - 40) + 'px'; hand.style.top = (br.top - rr.top + 150) + 'px';
        root.appendChild(hand);
      }
      // thanh ghép: [c] + [v] (+ [dấu]) = [kết quả]
      function setBar(c, v, t, res) {
        bar.innerHTML = `<span class="${P}-tile" data-say="${CN[c]}">${c}</span><span class="${P}-op">+</span><span class="${P}-tile v" data-say="${v}">${v}</span>` +
          (t ? `<span class="${P}-op">+</span>${toneTile(t).replace('data-k="t"', `data-say="${t}"`)}` : '') +
          `<span class="${P}-op">=</span><span class="${P}-tile res${res == null ? ' q' : ''}">${res == null ? '?' : res}</span>`;
      }
      // giảng giải: đánh vần từng mảnh có tô sáng, rồi so sánh với lựa chọn sai
      async function teach(item, wrongKey, short, mode) {
        const [c, v, t] = item;
        const ex = G.el('div', P + '-ex');
        const w = syl(c, v, t);
        ex.innerHTML = `<div class="row"><span class="${P}-tile">${c}</span><span class="${P}-op">+</span><span class="${P}-tile v">${v}</span>` +
          (t ? `<span class="${P}-op">+</span>${toneTile(t)}` : '') + `<span class="${P}-op">=</span><span class="${P}-tile res">${big(c, v, t)}</span></div>`;
        const cmp = G.el('div', 'cmp'); ex.appendChild(cmp);
        root.appendChild(ex);
        const tiles = [...ex.querySelectorAll('.row .' + P + '-tile')];
        const lit = els => tiles.forEach(x => x.classList.toggle('lit', els.includes(x)));
        const res = tiles[tiles.length - 1];
        const seq = spell(c, v, t);
        // các bước: c, v, (tiếng không dấu, dấu), tiếng
        const steps = t ? [[tiles[0]], [tiles[1]], [tiles[0], tiles[1]], [tiles[2]], [res]] : [[tiles[0]], [tiles[1]], [res]];
        const pace = short ? [seq.length - 1] : seq.map((_, i) => i);
        if (short) { for (let i = 0; i < seq.length; i++) { lit(steps[i]); await say(seq[i]); } }
        else for (const i of pace) { lit(steps[i]); await say(seq[i]); await sleep(150); }
        lit([res]);
        if (mode === 'B' && !short) await say(TFEAT[t]);
        if (!short) {
          // so sánh với lựa chọn sai
          if (mode === 'C') {
            const pw = PICS.find(p => p[4] === wrongKey), pr = PICS.find(p => syl(p[0], p[1], p[2]) === w);
            cmp.innerHTML = `<div class="cell"><span class="pic">${pw[3]}</span>❌</div><div class="cell"><span class="pic">${pr[3]}</span>✅</div>`;
            const [a, b] = cmp.children;
            a.classList.add('lit'); await say(T.picWrong(pw[4])); a.classList.remove('lit');
            b.classList.add('lit'); await say(T.pic(pr[4]));
          } else {
            const yt = TONES.find(x => syl(c, v, x) === wrongKey);
            cmp.innerHTML = `<div class="cell"><span class="w">${wrongKey}</span>❌</div><div class="cell"><span class="w">${w}</span>✅</div>`;
            const [a, b] = cmp.children;
            a.classList.add('lit'); await say(T.is(wrongKey)); if (mode === 'B' && yt != null) await say(TFEAT[yt]); a.classList.remove('lit');
            b.classList.add('lit'); await say(T.need(w));
          }
        }
        await sleep(400); ex.remove();
      }

      // ---- kế hoạch: 3 câu ghép (A), 3 câu dấu (B), 3 câu đọc-chọn-hình (C)
      const A = G.shuffle(SYLS.filter(([c, v]) => v !== 'i' || c !== 'c')).slice(0, 3);
      const B = G.shuffle(TONED).slice(0, 3);
      const C = G.shuffle(PICS).slice(0, 3);
      let wrongTotal = 0, firstTry = 0;
      const nOpt = () => (wrongTotal >= 4 ? 2 : 3);

      async function ask(r) {
        let item, mode, opts, okKey, isPic = false, q;
        const n = nOpt(r);
        if (r < 3) {
          mode = 'A'; const [c, v] = A[r]; item = [c, v, ''];
          okKey = syl(c, v);
          const pool = SYLS.filter(([c2, v2]) => (c2 === c) !== (v2 === v)).map(([c2, v2]) => syl(c2, v2));
          opts = [okKey, ...G.shuffle(pool).slice(0, n - 1)];
          setBar(c, v, '', null);
          q = async () => { const tl = [...bar.querySelectorAll('.' + P + '-tile')]; tl[0].classList.add('lit'); await say(CN[c]); tl[0].classList.remove('lit'); tl[1].classList.add('lit'); await say(v); tl[1].classList.remove('lit'); tl[0].classList.add('lit'); tl[1].classList.add('lit'); await say(okKey); tl[0].classList.remove('lit'); tl[1].classList.remove('lit'); await say(T.qA); };
          opts = opts.map(k => ({ key: k, face: k }));
        } else if (r < 6) {
          mode = 'B'; item = B[r - 3]; const [c, v, t] = item;
          okKey = syl(c, v, t);
          const others = G.shuffle(TONES.filter(x => x !== t));
          const pickT = r >= 5 && wrongTotal < 3 ? others.slice(0, n) : others.slice(0, n - 1);   // câu khó: 4 bông
          opts = [okKey, ...pickT.map(x => syl(c, v, x))].map(k => ({ key: k, face: k }));
          bar.innerHTML = `<span class="${P}-tile" style="font-size:80px" data-say="${T.qB(okKey)}">👂</span><span class="${P}-op">?</span>`;
          q = async () => { await say(T.qB(okKey)); };
        } else {
          mode = 'C'; item = C[r - 6]; const [c, v, t, em, cap] = item;
          okKey = cap; isPic = true;
          const same = PICS.filter(p => p !== item && (p[0] === c || p[1] === v));
          const rest = PICS.filter(p => p !== item && !same.includes(p));
          const ds = [...G.shuffle(same), ...G.shuffle(rest)].slice(0, n - 1);
          opts = [item, ...ds].map(p => ({ key: p[4], face: p[3] }));
          setBar(c, v, t, syl(c, v, t));
          q = async () => { await say(T.qC); };
        }
        return { id: qid({ A: 'ghep', B: 'dau', C: 'doc' }[mode], item), item, mode, opts: G.shuffle(opts), okKey, isPic, q };
      }

      (async () => {
        await say([SELF, T.intro]);
        for (let r = 0; r < ROUNDS; r++) {
          if (r === 0) await say(T.howA);
          if (r === 3) await say(T.howB);
          if (r === 6) await say([T.howC]);
          const Q = await ask(r);
          setFlowers(Q.opts, Q.isPic);
          fls.forEach(b => { if (b.dataset.k === Q.okKey) b.dataset.ok = '1'; });
          lock(true); barOpen = false;
          await sleep(600);
          G.learn.q(Q.id);
          await Q.q();
          if (r === 6) await say(T.tapPiece);
          open();
          let wrong = 0, guided = false;
          for (;;) {
            const b = await pick(); chk();
            if (performance.now() - openAt < FAST_MS) {
              if (!spamWarned) { spamWarned = true; lock(true); await say(SPAM); }
              open(); continue;
            }
            if (b.dataset.k === Q.okKey) {
              if (!wrong) firstTry++;
              dropHand(); lock(true); barOpen = false; b.classList.remove('g-locked'); b.classList.add('yes');
              if (Q.mode === 'B') bar.innerHTML = `<span class="${P}-tile res">${big(...Q.item)}</span>`;
              await G.cheer(); chk();
              await say(spell(...Q.item));
              if (Q.mode === 'C') await say(T.pic(Q.item[4]));
              break;
            }
            b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
            if (guided) { G.sfx('wrong'); continue; }
            wrong++; wrongTotal++;
            lock(true); barOpen = false;
            await G.retry(); chk();
            await teach(Q.item, b.dataset.k, wrong >= 2, Q.mode);
            if (wrong >= 2) {
              guided = true;
              point(fls.find(x => x.dataset.k === Q.okKey));
              await say(Q.isPic ? T.glowP : T.glowF);
            } else {
              await reshuffle();
              await Q.q();
            }
            open();
          }
          setProg(r + 1);
          await sleep(900);
        }
        bed.innerHTML = ''; bar.innerHTML = ''; fls = [];
        G.sfx('win'); G.burst();
        await say(T.end);
        const ratio = firstTry / ROUNDS;
        api.done({ stars: ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1 });
      })().catch(e => { if (e !== STOP) console.error(e); });
    },
  });
})();


// ===== Bài "Nghe Và Làm Theo" (id: simon, chương 2) — nghe lệnh 1 đến 4 bước, chạm đúng đồ vật/màu/thứ tự =====
// Bốn mức: 1) một rồi hai việc  2) ba việc  3) bốn việc  4) chỉ nghe, không hiện chữ. Trong mức 2 đến 4, số việc tự tăng khi con đúng, tự giảm khi con sai.
(function () {
  const O = '#2b2140';
  const COL = { do: { n: 'đỏ', c: '#ff5a5a' }, xanh: { n: 'xanh', c: '#4aa8ff' }, vang: { n: 'vàng', c: '#ffd23f' } };
  const KIND = { ca: 'con cá', meo: 'con mèo', chim: 'con chim', sao: 'ngôi sao', bong: 'quả bóng', hoa: 'bông hoa' };
  const H = () => (G.state && G.state.heroName) || 'Bum';
  const SB = () => (G.state && G.state.sibName) || 'Bean';

  // ---- hình SVG tự vẽ (viewBox 100x100), màu c
  function art(kind, c) {
    const w = 4.5, st = `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
    const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${O}"/><circle cx="${x - 1.6}" cy="${y - 1.8}" r="1.8" fill="#fff"/>`;
    const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#ff8fa3" opacity=".6"/>`;
    let s = '';
    if (kind === 'ca') s = `<path d="M70 50 L93 30 Q88 50 93 70 Z" fill="${c}" ${st}/><ellipse cx="44" cy="50" rx="32" ry="23" fill="${c}" ${st}/>` +
      `<path d="M40 30 Q50 18 60 30" fill="${c}" ${st}/><path d="M48 40 Q56 50 48 60" fill="none" ${st} stroke-width="3"/>` + eye(28, 45) + blush(28, 58) + `<path d="M16 55 Q20 59 24 55" fill="none" ${st} stroke-width="3"/>`;
    else if (kind === 'meo') s = `<path d="M22 44 L24 12 L44 30 Z M78 44 L76 12 L56 30 Z" fill="${c}" ${st}/><path d="M28 34 L28 20 L38 30 Z M72 34 L72 20 L62 30 Z" fill="#ffb3c4"/>` +
      `<circle cx="50" cy="56" r="34" fill="${c}" ${st}/>` + eye(37, 52) + eye(63, 52) + blush(28, 64) + blush(72, 64) +
      `<path d="M46 62 L54 62 L50 67 Z" fill="#ff7aa2" ${st} stroke-width="2.5"/><path d="M44 71 Q50 76 56 71" fill="none" ${st} stroke-width="3"/>` +
      `<path d="M18 62 L32 64 M18 70 L32 68 M82 62 L68 64 M82 70 L68 68" ${st} stroke-width="2.5"/>`;
    else if (kind === 'chim') s = `<path d="M44 84 L42 94 M56 84 L58 94" ${st} stroke="#ff9a2e" stroke-width="4"/><path d="M30 34 Q34 18 46 26" fill="${c}" ${st}/>` +
      `<circle cx="50" cy="56" r="32" fill="${c}" ${st}/><path d="M78 50 L96 56 L78 63 Z" fill="#ff9a2e" ${st} stroke-width="3.5"/>` +
      `<path d="M26 60 Q40 50 52 64 Q40 80 26 60 Z" fill="#fff" opacity=".5" ${st} stroke-width="3"/>` + eye(62, 46) + blush(66, 60);
    else if (kind === 'sao') s = `<path d="M50 6 L62 36 L95 38 L69 58 L78 91 L50 72 L22 91 L31 58 L5 38 L38 36 Z" fill="${c}" ${st}/>` +
      eye(41, 50) + eye(59, 50) + `<path d="M44 61 Q50 67 56 61" fill="none" ${st} stroke-width="3"/>`;
    else if (kind === 'bong') s = `<circle cx="50" cy="52" r="40" fill="${c}" ${st}/><path d="M12 44 Q50 62 88 44 M14 64 Q50 82 86 64" fill="none" stroke="#fff" stroke-width="6" opacity=".85"/>` +
      `<path d="M30 26 Q38 18 48 18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/><circle cx="50" cy="52" r="40" fill="none" ${st}/>`;
    else if (kind === 'hoa') {
      s = `<path d="M50 62 Q48 82 52 98" fill="none" stroke="#3fa34d" stroke-width="6" stroke-linecap="round"/><path d="M51 84 Q66 74 74 82 Q64 92 51 86 Z" fill="#7ed957" ${st} stroke-width="3"/>`;
      for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; s += `<circle cx="${(50 + Math.cos(a) * 22).toFixed(1)}" cy="${(40 + Math.sin(a) * 22).toFixed(1)}" r="16" fill="${c}" ${st}/>`; }
      s += `<circle cx="50" cy="40" r="14" fill="${c === COL.vang.c ? '#ff9a2e' : '#ffe680'}" ${st}/>` + eye(45, 39) + eye(55, 39);
    }
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }

  // ---- dữ liệu: mỗi vòng = cảnh 6 đồ vật + các bước (theo thứ tự). item = 'kind:col'
  const nameOf = (it, withCol) => { const [k, c] = it.split(':'); return KIND[k] + (withCol ? ' màu ' + COL[c].n : ''); };
  function R(scene, steps, withCol) {
    const parts = steps.map(s => nameOf(s, withCol));
    const text = parts.length === 1 ? 'Chạm vào ' + parts[0] + '.' : parts.length === 2 ? 'Chạm vào ' + parts[0] + ', rồi chạm vào ' + parts[1] + '.'
      : 'Chạm vào ' + parts[0] + ', rồi ' + parts.slice(1).join(', rồi ') + '.';
    return { scene, steps, withCol, text, parts };
  }
  const ROUNDS = () => [
    R(['ca:do', 'ca:xanh', 'meo:do', 'chim:vang', 'sao:vang', 'bong:xanh'], ['ca:do'], true),
    R(['meo:xanh', 'meo:vang', 'ca:xanh', 'chim:do', 'bong:do', 'hoa:vang'], ['meo:xanh'], true),
    R(['bong:vang', 'bong:do', 'sao:vang', 'ca:xanh', 'meo:do', 'chim:xanh'], ['bong:vang'], true),
    R(['sao:vang', 'meo:do', 'ca:xanh', 'chim:vang', 'bong:do', 'hoa:xanh'], ['sao:vang', 'meo:do'], false),
    R(['chim:xanh', 'bong:vang', 'meo:vang', 'ca:do', 'sao:do', 'hoa:do'], ['chim:xanh', 'bong:vang'], false),
    R(['ca:xanh', 'hoa:do', 'ca:do', 'hoa:vang', 'meo:xanh', 'sao:xanh'], ['ca:xanh', 'hoa:do'], true),
    R(['bong:do', 'chim:vang', 'bong:xanh', 'chim:do', 'sao:vang', 'meo:xanh'], ['bong:do', 'chim:vang'], true),
    R(['meo:vang', 'ca:vang', 'meo:do', 'ca:xanh', 'hoa:vang', 'bong:do'], ['meo:vang', 'ca:vang'], true),
  ];
  // bản dễ cho 2 vòng cuối khi bé sai nhiều (chỉ tên, không màu)
  const EASY = () => [
    R(['bong:do', 'chim:vang', 'hoa:xanh', 'ca:xanh', 'sao:vang', 'meo:do'], ['hoa:xanh', 'ca:xanh'], false),
    R(['meo:vang', 'sao:do', 'chim:xanh', 'ca:do', 'hoa:vang', 'bong:xanh'], ['meo:vang', 'sao:do'], false),
  ];
  // lệnh 3 và 4 việc: mỗi chuỗi là chữ cái đầu của đồ vật (c cá, m mèo, h chim, s sao, b bóng, o hoa); cảnh có đủ 6 món, màu xoay vòng
  const LET = { c: 'ca', m: 'meo', h: 'chim', s: 'sao', b: 'bong', o: 'hoa' };
  const LONG = { 3: ['csm', 'bhc', 'mos', 'hbo', 'smb', 'och', 'cbs', 'hmo'], 4: ['mcbs', 'ohsc', 'bmoh', 'schb', 'cobm', 'hsmo', 'bohc', 'smco'] };
  const long = n => LONG[n].map((w, i) => {
    const col = {}; Object.keys(LET).forEach((l, j) => { col[l] = LET[l] + ':' + ['do', 'xanh', 'vang'][(i + j) % 3]; });
    return R(Object.values(col), [...w].map(l => col[l]), false);
  });
  const pool = n => (n === 2 ? [...ROUNDS().filter(r => r.steps.length === 2), ...EASY()] : long(n));
  const ALL = () => [...ROUNDS(), ...EASY(), ...long(3), ...long(4)];
  // min, max: số việc ít nhất và nhiều nhất của mức
  const LEVELS = [{ icon: '①②' }, { icon: '①②③', min: 2, max: 3 }, { icon: '①②③④', min: 3, max: 4 }, { icon: '👂', min: 2, max: 4, ear: true }];
  const chunks = t => t.split(/(?<=,)\s+/);
  // đọc chậm từng việc; lệnh dài thì mỗi việc là một câu riêng nên dùng lại được giọng
  const slowParts = r => (r.steps.length < 3 ? chunks(r.text) : r.parts.map((p, i) => (i ? 'Rồi ' : 'Chạm vào ') + p + '.'));

  const INTRO = () => ['Mình làm xong việc này đã!', 'Chào mừng ' + H() + ' và ' + SB() + ' đến Đồi Nghe Và Làm Theo!', 'Bạn Đốm nói, con nghe hết câu, rồi chạm đúng nhé.'];
  const TWO = 'Bây giờ khó hơn: hai việc, làm theo đúng thứ tự nhé.';
  const SLOW = 'Mình nghe lại thật chậm nhé.';
  const AGAIN = 'Mình nghe lại nhanh nhé.';
  const RULE = 'Con nhớ: nghe hết câu rồi mới làm nhé.';
  const TIP_COL = 'Con nghe cả tên và màu nhé.';
  const TIP_ORDER = 'Việc thứ nhất làm trước, rồi mới đến việc thứ hai.';
  const TIP_KIND = 'Con nghe kỹ tên đồ vật nhé.';
  const TAPTHIS = 'Con chạm vào đây nhé.';
  const FAST = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const ONE = 'Một rồi! Còn việc thứ hai.';
  const PICK = 'Con chọn mức đang sáng nhé.';
  const MANY = { 3: 'Bây giờ là ba việc. Con nghe hết câu, rồi làm lần lượt nhé.', 4: 'Bây giờ là bốn việc. Con nghe hết câu, rồi làm lần lượt nhé.' };
  const EAR = 'Lần này không có chữ. Con lắng nghe thật kỹ nhé.';
  const ECHO = 'Nghe xong, con nói nhỏ lại cả câu, rồi mới chạm nhé.';
  const TIP_MANY = 'Con làm lần lượt, đúng thứ tự con nghe nhé.';
  const UP = 'Lần sau con thử mức khó hơn nhé!';
  const END = () => ['Con nghe và làm theo giỏi quá!', H() + ' và ' + SB() + ' được chìa khoá rồi!'];

  // ---- sổ học + kho câu hỏi: một vòng = một câu, id theo lệnh: 'simon:ca-do', 'simon:sao-vang+meo-do'
  const qid = r => 'simon:' + r.steps.map(s => s.replace(':', '-')).join('+');
  const WHICH = 'Thẻ nào vẽ đúng thứ tự con vừa nghe?';
  const whyOf = r => r.steps.length < 2
    ? 'Con biết thẻ nào đúng, vì câu nói có tên ' + r.parts[0].replace(' màu ', ' và có cả màu ') + '.'
    : r.steps.length > 2 ? 'Thứ tự đúng là ' + r.parts.join(', ') + '.'
    : 'Con biết ' + r.parts[0] + ' đứng trước, vì câu nói ' + r.parts[0] + ' trước, rồi mới đến ' + r.parts[1] + '.';
  // Đáp án nhiễu của thẻ, mỗi đáp án là một dãy hình. Lệnh 1 bước: nhầm màu, nhầm tên. Lệnh 2 bước: đảo thứ tự, nhầm một món.
  // Đổi kiểu giữa các câu để không đoán được đáp án nhờ so các thẻ với nhau.
  const WRONG = {
    'simon:ca-do': ['ca:xanh', 'meo:do'],
    'simon:meo-xanh': ['meo:vang', 'ca:vang'],
    'simon:bong-vang': ['hoa:vang', 'hoa:do'],
    'simon:sao-vang+meo-do': ['meo:do sao:vang', 'sao:vang ca:xanh'],
    'simon:chim-xanh+bong-vang': ['bong:vang chim:xanh', 'bong:vang hoa:do'],
    'simon:ca-xanh+hoa-do': ['hoa:do ca:xanh', 'hoa:vang ca:xanh'],
    'simon:bong-do+chim-vang': ['chim:vang bong:do', 'bong:do chim:do'],
    'simon:meo-vang+ca-vang': ['ca:vang meo:vang', 'ca:vang meo:do'],
    'simon:hoa-xanh+ca-xanh': ['ca:xanh hoa:xanh', 'chim:vang ca:xanh'],
    'simon:meo-vang+sao-do': ['sao:do meo:vang', 'chim:xanh meo:vang'],
  };
  // lệnh dài: đổi chỗ hai việc liền nhau, hoặc thay một việc bằng món không có trong lệnh
  function wrongOf(r, i) {
    const st = r.steps, n = st.length, other = r.scene.filter(x => !st.includes(x));
    const swap = k => { const a = st.slice(); [a[k], a[k + 1]] = [a[k + 1], a[k]]; return a.join(' '); };
    const put = k => { const a = st.slice(); a[k] = other[i % other.length]; return a.join(' '); };
    return i % 2 ? [swap(0), swap(n - 2)] : [swap(i % (n - 1)), put((i + 1) % n)];
  }
  [3, 4].forEach(n => long(n).forEach((r, i) => { WRONG[qid(r)] = wrongOf(r, i); }));
  function cardOpt(steps) {
    if (steps.length > 2) {
      const sz = steps.length > 3 ? 56 : 72;
      return '<span style="display:flex;gap:6px">' + steps.map((it, i) => {
        const [k, c] = it.split(':');
        return '<span style="display:block;width:' + sz + 'px"><span style="display:block;height:' + sz + 'px">' + art(k, COL[c].c) + '</span>' +
          '<b style="display:block;margin:8px auto 0;width:32px;height:32px;border-radius:50%;background:' + O + ';color:#fff;font-size:21px;line-height:32px;text-align:center">' + (i + 1) + '</b></span>';
      }).join('') + '</span>';
    }
    const pic = (it, i) => {
      const [k, c] = it.split(':'), two = steps.length > 1, sz = two ? 84 : 140;
      return '<span style="position:relative;display:block;width:' + sz + 'px;height:' + sz + 'px;flex:none">' + art(k, COL[c].c) +
        (two ? '<b style="position:absolute;left:50%;bottom:-42px;margin-left:-18px;width:36px;height:36px;border-radius:50%;background:' + O + ';color:#fff;font-size:24px;line-height:36px;text-align:center">' + (i + 1) + '</b>' : '') + '</span>';
    };
    return '<span style="display:flex;align-items:center;gap:8px' + (steps.length > 1 ? ';padding-bottom:36px' : '') + '">' +
      steps.map(pic).join('<span style="font-size:32px;line-height:1;color:' + O + '">➜</span>') + '</span>';
  }
  if (G.learn) G.learn.bank('simon', {
    items: () => ALL().map(r => ({
      id: qid(r), skill: 'kn.nghe', lv: r.steps.length < 2 ? 1 : r.withCol || r.steps.length > 2 ? 3 : 2,
      label: 'Nghe: ' + r.steps.map(s => KIND[s.split(':')[0]].split(' ')[1] + (r.withCol ? ' ' + COL[s.split(':')[1]].n : '')).join(r.steps.length > 2 ? ', ' : ', rồi '),
    })),
    card(id) {
      const r = ALL().find(x => qid(x) === id), two = r.steps.length > 1;
      return {
        ask: two ? [r.text, WHICH] : [r.text],
        show: '<div style="font-size:120px;line-height:1.2">👂</div>',
        opts: [{ html: cardOpt(r.steps), ok: true }, ...WRONG[id].map(w => ({ html: cardOpt(w.split(' ')) }))],
        why: two ? [SLOW, ...slowParts(r), whyOf(r)] : [r.text, whyOf(r)],
        brief: [r.text],
      };
    },
  });

  const CSS = `
  .B2-simon{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#8fdcff 0%,#c8f0ff 30%,#b6ee8f 31%,#8ede62 100%);touch-action:none;user-select:none}
  .B2-simon-hill{position:absolute;border-radius:50%;background:#a6e67c}
  .B2-simon-cloud{position:absolute;background:#fff;border-radius:60px;opacity:.9}
  .B2-simon-home{position:absolute;left:16px;top:16px;width:92px;height:92px;border-radius:28px;font-size:50px;background:#fffaf0;border:none;box-shadow:0 6px 0 rgba(0,0,0,.18);z-index:6}
  .B2-simon-prog{position:absolute;left:124px;top:26px;display:flex;gap:8px;background:rgba(255,250,240,.88);padding:10px 16px;border-radius:40px;z-index:5}
  .B2-simon-dot{width:34px;height:34px;border-radius:50%;background:#e4dccd;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#fff}
  .B2-simon-dot.cur{background:#ffd23f;transform:scale(1.2);box-shadow:0 0 0 4px #fff}
  .B2-simon-dot.done{background:#7ed957}
  .B2-simon-card{position:absolute;left:130px;top:96px;width:900px;min-height:112px;box-sizing:border-box;background:#fffaf0;border:6px solid ${O};border-radius:36px;padding:14px 24px;display:flex;align-items:center;gap:18px;z-index:5;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .B2-simon-ear{font-size:58px;flex:none}
  .B2-simon-ear.on{animation:B2-simon-wig .8s ease-in-out infinite}
  @keyframes B2-simon-wig{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg) scale(1.15)}}
  .B2-simon-txt{flex:1;font-size:34px;font-weight:800;color:${O};line-height:1.35}
  .B2-simon-txt .ck{transition:opacity .2s}
  .B2-simon-txt.slow .ck{opacity:.35}.B2-simon-txt.slow .ck.cur,.B2-simon-txt.slow .ck.done{opacity:1}
  .B2-simon-txt .ck.cur{text-decoration:underline 5px #7fd3ff;text-underline-offset:8px}
  .B2-simon-txt mark{border-radius:10px;padding:0 6px;color:${O};background:#fff3a0;box-shadow:0 0 0 3px #ff7aa2;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .B2-simon-txt mark.c{color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);box-shadow:0 0 0 3px ${O}}
  .B2-simon-steps{display:flex;gap:12px;flex:none}
  .B2-simon-step{width:96px;height:96px;border-radius:24px;background:#efe7d6;border:4px dashed #b9ab8f;position:relative;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:#b9ab8f}
  .B2-simon-step.full{background:#eaffdf;border:4px solid #7ed957}
  .B2-simon-step.show{background:#fff;border:4px solid #ffbf00}
  .B2-simon-step.lit{box-shadow:0 0 0 6px #7fd3ff;transform:scale(1.08)}
  .B2-simon-step svg{width:80px;height:80px}
  .B2-simon-step b{position:absolute;left:-12px;top:-14px;width:38px;height:38px;border-radius:50%;background:${O};color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center}
  .B2-simon-steps.many{gap:8px}.B2-simon-steps.many .B2-simon-arrow{display:none}
  .B2-simon-steps.many .B2-simon-step{width:78px;height:78px}.B2-simon-steps.many .B2-simon-step svg{width:64px;height:64px}
  .B2-simon-txt.long{font-size:28px}
  .B2-simon-again{position:absolute;left:946px;top:8px;width:80px;height:80px;border-radius:50%;border:5px solid ${O};background:#fffaf0;font-size:38px;line-height:1;z-index:6;box-shadow:0 5px 0 rgba(0,0,0,.18);cursor:pointer}
  .B2-simon-again:disabled{opacity:.35}
  .B2-simon-pick{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:28px;z-index:4;padding-top:60px}
  .B2-simon-lv{width:220px;height:240px;border-radius:40px;border:6px solid ${O};background:#fffaf0;color:${O};font-weight:900;font-size:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;box-shadow:0 10px 0 rgba(43,33,64,.2);cursor:pointer}
  .B2-simon-lv i{font-style:normal;font-size:33px;letter-spacing:-1px;white-space:nowrap}.B2-simon-lv:last-child i{font-size:60px}
  .B2-simon-lv.on{background:#fff3c4;animation:B2-simon-glow 1.2s ease-in-out infinite}
  .B2-simon-arrow{font-size:40px;align-self:center;color:${O}}
  .B2-simon-it{position:absolute;width:190px;height:190px;margin:-95px 0 0 -95px;border-radius:50%;background:rgba(255,250,240,.75);box-shadow:0 10px 0 rgba(43,33,64,.18),inset 0 -8px 0 rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;transition:left .45s cubic-bezier(.5,1.4,.6,1),top .45s cubic-bezier(.5,1.4,.6,1),transform .12s,opacity .2s;z-index:3;cursor:pointer}
  .B2-simon-it>svg{width:150px;height:150px;pointer-events:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.12))}
  .B2-simon-it:active{transform:scale(.94)}
  .B2-simon-it.picked{background:#eaffdf;box-shadow:0 0 0 8px #7ed957,0 10px 0 rgba(43,33,64,.18)}
  .B2-simon-it .n{position:absolute;right:6px;top:4px;width:50px;height:50px;border-radius:50%;background:#7ed957;color:#fff;font-size:32px;font-weight:900;display:flex;align-items:center;justify-content:center;border:4px solid #fff}
  .B2-simon-it.no{animation:g-shake .35s;background:#ffd6de}
  .B2-simon-it.dim{opacity:.3;filter:grayscale(1)}
  .B2-simon-it.guide{background:#fff3c4;animation:B2-simon-glow 1s ease-in-out infinite}
  @keyframes B2-simon-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.95),0 10px 0 rgba(0,0,0,.18)}50%{box-shadow:0 0 0 30px rgba(255,191,0,0),0 10px 0 rgba(0,0,0,.18)}}
  .B2-simon-it.hop{animation:B2-simon-hop .5s}
  @keyframes B2-simon-hop{40%{transform:translateY(-24px) scale(1.1)}}
  .B2-simon-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:B2-simon-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes B2-simon-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
  .B2-simon-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:9;background:rgba(255,250,240,.9)}
  .B2-simon-end .row{display:flex;align-items:flex-end;gap:24px}.B2-simon-end .row svg{height:200px;width:auto}
  .B2-simon-end .st{font-size:110px;color:#ffbf00;text-shadow:0 5px 0 #c98a00;letter-spacing:10px}
  `;

  // vị trí 6 ô (tránh góc dưới trái & trên phải của lớp trận đánh)
  const SLOTS = [[440, 370], [730, 360], [1020, 380], [440, 640], [730, 650], [1020, 630]];

  G.registerLesson({
    id: 'simon', title: 'Nghe Và Làm Theo', icon: '🎧', chapter: 2, place: 'meadow',
    phrases() {
      const rs = ALL();
      return [...INTRO(), TWO, ...rs.map(r => r.text), ...rs.flatMap(slowParts), PICK, ...Object.values(MANY), EAR, ECHO, TIP_MANY, UP,
        SLOW, AGAIN, RULE, TIP_COL, TIP_ORDER, TIP_KIND, TAPTHIS, FAST, ONE, ...END(), WHICH, ...rs.map(whyOf)];
    },
    run(stage, api) {
      let alive = true;
      stage.innerHTML = '';
      const root = G.el('div', 'B2-simon');
      root.innerHTML = '<style>' + CSS + '</style>' +
        '<div class="B2-simon-hill" style="left:-200px;top:230px;width:900px;height:300px"></div><div class="B2-simon-hill" style="left:600px;top:250px;width:1000px;height:320px;background:#9be070"></div>' +
        '<div class="B2-simon-cloud" style="left:1060px;top:240px;width:150px;height:50px;opacity:.5"></div>' +
        '<button class="B2-simon-home" aria-label="về bản đồ">🏠</button><div class="B2-simon-prog"></div>' +
        '<div class="B2-simon-card"><div class="B2-simon-ear">🦖</div><div class="B2-simon-txt"></div><div class="B2-simon-steps"></div></div><button class="B2-simon-again" aria-label="nghe lại" style="display:none">🔁</button>';
      stage.appendChild(root);
      const $ = s => root.querySelector(s);
      $('.B2-simon-home').onclick = () => { if (!alive) return; alive = false; G.stop(); G.sfx('tap'); api.quit(); };
      try { if (window.ART && ART.dino) $('.B2-simon-ear').innerHTML = '<div style="width:80px;height:80px">' + ART.dino({ mood: 'happy' }).replace('<svg ', '<svg style="width:80px;height:80px" ') + '</div>'; } catch (e) {}
      const ear = $('.B2-simon-ear'), txt = $('.B2-simon-txt'), stepsBox = $('.B2-simon-steps'), prog = $('.B2-simon-prog');

      let rounds = ROUNDS(), lv = LEVELS[0], heardAgain = false, replay = null;
      const again = $('.B2-simon-again'); again.onclick = () => replay && replay();
      const N = rounds.length;
      for (let i = 0; i < N; i++) prog.appendChild(G.el('div', 'B2-simon-dot', ''));
      let firstOK = 0, wrongs = 0, fastWarned = false, unlockAt = 0, hand = null;

      const speak = async t => { ear.classList.add('on'); await G.say(t); ear.classList.remove('on'); };
      const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      function markText(r) {          // tô từ khoá: tên đồ vật + màu
        let h = esc(r.text);
        r.steps.forEach(it => {
          const [k, c] = it.split(':');
          const full = nameOf(it, r.withCol);
          let rep = '<mark>' + KIND[k] + '</mark>' + (r.withCol ? ' màu <mark class="c" style="background:' + COL[c].c + '">' + COL[c].n + '</mark>' : '');
          h = h.split(full).join(rep);
        });
        return h;
      }
      function hideHand() { if (hand) { hand.remove(); hand = null; } }
      function showHand(el) {
        hideHand(); hand = G.el('div', 'B2-simon-hand', '👆'); root.appendChild(hand);
        hand.style.left = (parseFloat(el.style.left) - 30) + 'px'; hand.style.top = (parseFloat(el.style.top) + 40) + 'px';
      }

      const showText = r => { txt.className = 'B2-simon-txt' + (r.steps.length > 2 ? ' long' : ''); txt.textContent = lv.ear ? '👂 👂 👂' : r.text; };

      async function round(ri) {
        const r = rounds[ri];
        [...prog.children].forEach((d, k) => { d.className = 'B2-simon-dot' + (k < ri ? ' done' : k === ri ? ' cur' : ''); d.textContent = k < ri ? '✓' : ''; });
        showText(r);
        stepsBox.innerHTML = '';
        const stepEls = r.steps.map((s, i) => {
          if (i) stepsBox.appendChild(G.el('div', 'B2-simon-arrow', '➜'));
          const e = G.el('div', 'B2-simon-step', '?<b>' + (i + 1) + '</b>'); stepsBox.appendChild(e); return e;
        });
        stepsBox.classList.toggle('many', r.steps.length > 2);
        if (r.steps.length < 2) stepsBox.style.display = 'none'; else stepsBox.style.display = '';
        root.querySelectorAll('.B2-simon-it').forEach(e => e.remove());
        let order = G.shuffle(SLOTS.map((_, i) => i));
        const items = r.scene.map((it, i) => {
          const [k, c] = it.split(':');
          const e = G.el('div', 'B2-simon-it', art(k, COL[c].c));
          e.setAttribute('role', 'button'); e.dataset.it = it;
          root.appendChild(e); return e;
        });
        const place = () => items.forEach((e, i) => { const p = SLOTS[order[i]]; e.style.left = (p[0] + (Math.random() * 30 - 15)) + 'px'; e.style.top = (p[1] + (Math.random() * 20 - 10)) + 'px'; });
        place();
        let next = 0, busy = true, guided = false, wrongHere = 0, resolve = null;
        const setOk = () => items.forEach(e => { if (e.dataset.it === r.steps[next]) e.dataset.ok = '1'; else delete e.dataset.ok; });
        const resetProgress = () => {
          next = 0; items.forEach(e => { e.classList.remove('picked', 'guide', 'dim'); const n = e.querySelector('.n'); if (n) n.remove(); });
          stepEls.forEach(s => { s.className = 'B2-simon-step'; s.innerHTML = '?<b>' + (stepEls.indexOf(s) + 1) + '</b>'; });
          setOk();
        };
        resetProgress();
        items.forEach(e => e.addEventListener('pointerdown', async () => {
          if (!alive || busy || e.classList.contains('g-locked') || e.classList.contains('picked')) return;
          if (performance.now() - unlockAt < 600) {
            e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake');
            if (!fastWarned) {
              fastWarned = true; busy = true; items.forEach(x => x.classList.add('g-locked'));
              await speak(FAST); if (!alive) return;
              items.forEach(x => x.classList.remove('g-locked')); unlockAt = performance.now(); busy = false;
            }
            return;
          }
          const want = r.steps[next];
          if (e.dataset.it === want) {
            G.sfx('tap'); e.classList.remove('guide'); e.classList.add('picked', 'hop');
            setTimeout(() => e.classList.remove('hop'), 520);
            e.appendChild(G.el('div', 'n', String(next + 1)));
            if (stepEls[next]) { stepEls[next].className = 'B2-simon-step full'; stepEls[next].innerHTML = art(...(() => { const [k, c] = want.split(':'); return [k, COL[c].c]; })()) + '<b>' + (next + 1) + '</b>'; }
            next++;
            if (next >= r.steps.length) { busy = true; hideHand(); delete e.dataset.ok; const f = resolve; resolve = null; f && f({ ok: true }); return; }
            setOk();
            if (guided) { const g = items.find(x => x.dataset.ok === '1'); g.classList.add('guide'); g.classList.remove('dim'); showHand(g); }
            else if (r.steps.length > 1 && ri === firstTwo && !onceOne) { onceOne = true; busy = true; items.forEach(x => x.classList.add('g-locked')); await speak(ONE); if (!alive) return; items.forEach(x => x.classList.remove('g-locked')); unlockAt = performance.now() - 600; busy = false; }
            return;
          }
          if (guided) { e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 400); return; }
          busy = true;
          const [k] = e.dataset.it.split(':'), [wk] = want.split(':');
          const why = r.steps.slice(next + 1).includes(e.dataset.it) ? 'order' : (k === wk ? 'col' : 'kind');
          e.classList.remove('no'); void e.offsetWidth; e.classList.add('no');
          const f = resolve; resolve = null; f && f({ ok: false, why, el: e });
        }));

        // nghe lại cả câu bao nhiêu lần cũng được; việc đã làm đúng vẫn giữ
        heardAgain = false;
        replay = async () => {
          if (!alive || busy || guided) return;
          heardAgain = true; busy = true; again.disabled = true; items.forEach(x => x.classList.add('g-locked'));
          await speak(r.text); if (!alive) return;
          items.forEach(x => x.classList.remove('g-locked')); unlockAt = performance.now(); busy = false; again.disabled = false;
        };
        again.style.display = '';
        G.learn && G.learn.q(qid(r));
        while (alive) {
          const p = new Promise(res => (resolve = res));
          if (!guided) {
            busy = true; again.disabled = true; ear.classList.add('on');
            await G.askWait(r.text, items, { count: true });
            ear.classList.remove('on');
            if (!alive) return;
          }
          busy = false; unlockAt = performance.now(); again.disabled = guided;
          const res = await p;
          again.disabled = true;
          if (!alive) return;
          if (res.ok) {
            items.forEach(x => { if (!x.classList.contains('picked')) x.classList.add('dim'); });
            await G.cheer(); if (!alive) return;
            if (!wrongHere) firstOK++;
            await G.sleep(500);
            return !wrongHere;
          }
          wrongs++; wrongHere++;
          if (wrongs >= 5) G.LS.set('simon_lv', Math.max(1, LEVELS.indexOf(lv)));   // sắp hết tim: lần sau gợi ý mức dưới
          items.forEach(x => x.classList.add('g-locked'));
          await G.retry(); if (!alive) return;
          res.el.classList.remove('no');
          await teach(r, res.why, wrongHere >= 2, stepEls);
          if (!alive) return;
          // xếp lại chỗ đồ vật rồi hỏi lại
          const old = order.join(); for (let t = 0; t < 10 && order.join() === old; t++) order = G.shuffle(order);
          resetProgress(); place();
          showText(r);
          await G.sleep(500);
          items.forEach(x => x.classList.remove('g-locked'));
          if (wrongHere >= 2) {
            guided = true;
            const g = items.find(x => x.dataset.ok === '1');
            g.classList.add('guide');
            items.forEach(x => x.classList.add('g-locked'));
            await speak(TAPTHIS); if (!alive) return;
            items.forEach(x => x.classList.remove('g-locked'));
            showHand(g);
          }
        }
      }

      async function teach(r, why, brief, stepEls) {
        const cs = slowParts(r);
        // thẻ lời nói: tô từ khoá; ô bước hiện hình minh hoạ đúng thứ tự
        const html = markText(r);
        const parts = html.split(/(?<=,)\s+/);
        txt.innerHTML = parts.map(c => '<span class="ck">' + c + '</span>').join(' ');
        const spans = [...txt.querySelectorAll('.ck')];
        stepsBox.style.display = '';
        if (!stepEls.length || r.steps.length < 2) {
          stepsBox.innerHTML = '';
          r.steps.forEach((s, i) => { const [k, c] = s.split(':'); const e = G.el('div', 'B2-simon-step show', art(k, COL[c].c)); stepsBox.appendChild(e); });
        } else {
          stepEls.forEach((e, i) => { const [k, c] = r.steps[i].split(':'); e.className = 'B2-simon-step show'; e.innerHTML = art(k, COL[c].c) + '<b>' + (i + 1) + '</b>'; });
        }
        const shown = [...stepsBox.querySelectorAll('.B2-simon-step')];
        const tip = why === 'order' ? (r.steps.length > 2 ? TIP_MANY : TIP_ORDER) : why === 'col' ? TIP_COL : TIP_KIND;
        if (!brief) {
          txt.classList.add('slow');
          await speak(SLOW); if (!alive) return;
          for (let k = 0; k < spans.length && alive; k++) {
            spans.forEach((s, j) => { s.classList.toggle('cur', j === k); s.classList.toggle('done', j < k); });
            shown.forEach((s, j) => s.classList.toggle('lit', j === k));
            await speak(cs[k]); await G.sleep(600);
          }
          spans.forEach(s => { s.classList.remove('cur'); s.classList.add('done'); }); shown.forEach(s => s.classList.remove('lit'));
          if (!alive) return;
          await speak([tip, RULE]);
        } else {
          await speak([AGAIN, r.text]);
        }
        if (!alive) return;
        await G.sleep(700);
        if (r.steps.length < 2) stepsBox.style.display = 'none';
      }

      let firstTwo = rounds.findIndex(r => r.steps.length > 1), onceOne = false;
      // con chọn mức; mức vừa sức thì sáng lên. Mức nào cũng mở được.
      async function pick() {
        const best = Math.min(LEVELS.length, Math.max(1, +G.LS.get('simon_lv', 1) || 1));
        const box = G.el('div', 'B2-simon-pick');
        const btns = LEVELS.map((l, i) => { const b = G.el('button', 'B2-simon-lv' + (i + 1 === best ? ' on' : ''), 'Mức ' + (i + 1) + '<i>' + l.icon + '</i>'); box.appendChild(b); return b; });
        root.appendChild(box);
        const got = new Promise(res => btns.forEach((b, i) => { b.onclick = () => { if (!b.classList.contains('g-locked')) { G.sfx('tap'); res(i); } }; }));
        await G.askWait(PICK, btns, { count: false });
        const i = await got; box.remove();
        return i;
      }

      // mức 2 đến 4: đúng hai câu liền thì thêm một việc, sai hai câu liền thì bớt một việc
      async function climb(level) {
        const bag = {}, draw = n => { if (!bag[n] || !bag[n].length) bag[n] = G.shuffle(pool(n)); return bag[n].pop(); };
        let n = lv.min, up = 0, down = 0, told = 0, pure = 0;
        firstTwo = -1;
        if (lv.ear) { await speak(EAR); if (!alive) return; }
        await speak(ECHO); if (!alive) return;
        for (let i = 0; i < N && alive; i++) {
          if (n > 2 && n > told) { told = n; txt.className = 'B2-simon-txt'; txt.textContent = '①②③④'.slice(0, n); await speak(MANY[n]); if (!alive) return; }
          rounds[i] = draw(n);
          const ok = await round(i); if (!alive) return;
          if (ok && n === lv.max && !heardAgain) pure++;
          if (ok) { up++; down = 0; } else { down++; up = 0; }
          if (up >= 2 && n < lv.max) { n++; up = 0; }
          if (down >= 2 && n > 2) { n--; down = 0; }
        }
        // làm đúng ngay, không cần nghe lại, 3 câu dài nhất thì lần sau gợi ý mức trên; sai quá nửa thì gợi ý mức dưới
        return pure >= 3 ? level + 1 : firstOK < N / 2 ? level - 1 : level;
      }

      (async () => {
        txt.textContent = '👂 ➜ 👆';
        await speak(INTRO()); if (!alive) return;
        const li = await pick(); if (!alive) return;
        lv = LEVELS[li];
        let nextLv = 1;
        if (lv.max) { nextLv = await climb(li + 1); if (!alive) return; }
        else {
          for (let i = 0; i < N && alive; i++) {
            if (i === firstTwo) { txt.textContent = '① ➜ ②'; await speak(TWO); if (!alive) return; }
            if (i === N - 2 && wrongs >= 3) rounds = rounds.slice(0, N - 2).concat(EASY());   // giảm độ khó
            await round(i); if (!alive) return;
          }
          nextLv = firstOK >= N * .75 ? 2 : 1;
        }
        nextLv = Math.min(LEVELS.length, Math.max(1, nextLv));
        G.LS.set('simon_lv', nextLv);
        again.style.display = 'none';
        [...prog.children].forEach(d => { d.className = 'B2-simon-dot done'; d.textContent = '✓'; });
        const acc = firstOK / N;
        const stars = acc >= 0.85 ? 3 : acc >= 0.6 ? 2 : 1;
        root.querySelectorAll('.B2-simon-it').forEach(e => e.remove());
        let row = art('sao', COL.vang.c).replace('<svg ', '<svg style="height:200px;width:200px" ');
        try { if (window.ART && ART.hero && ART.sibling) row = ART.hero(G.state.look, { mood: 'cheer' }) + ART.sibling({ mood: 'happy' }) + row; } catch (e) {}
        const end = G.el('div', 'B2-simon-end', '<div class="row">' + row + '</div><div class="st">' + '★'.repeat(stars) + '<span style="color:#d9d0c0;text-shadow:none">' + '★'.repeat(3 - stars) + '</span></div>');
        root.appendChild(end); G.sfx('win'); G.burst();
        await speak(nextLv > li + 1 ? [...END(), UP] : END()); if (!alive) return;
        await G.sleep(800);
        if (alive) { alive = false; api.done({ stars }); }
      })();
    },
  });
})();


// ===== Bài "Săn Đồ Vật" (id 'sort') — khoa học: xếp đồ theo vật liệu (gỗ / nhựa / kim loại) + tìm đồ phát ra tiếng =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const O = '#2b2140';
  const sw = `stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- vật liệu
  const MATS = {
    go: { name: 'gỗ', clue: 'Gỗ có vân, cầm nhẹ, gõ kêu cộc cộc.', icon: '🪵' },
    nhua: { name: 'nhựa', clue: 'Nhựa nhẹ, nhiều màu, gõ kêu lộp bộp.', icon: '🧴' },
    kl: { name: 'kim loại', clue: 'Kim loại sáng bóng, cứng, gõ kêu keng.', icon: '🔩' },
  };
  // ---------- đồ vật (SVG đơn giản, viewBox 100x100)
  const WOOD = '#c98a4b', WOODD = '#8a5523', STEEL = '#cfd8e3', STEELD = '#8796a8';
  const grain = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q ${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2} ${x2} ${y2}" fill="none" stroke="${WOODD}" stroke-width="3"/>`;
  const shine = (x, y) => `<path d="M${x} ${y} l6 -10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const OBJ = [
    { id: 'thia', name: 'cái thìa', m: 'kl', svg: `<ellipse cx="50" cy="28" rx="18" ry="22" fill="${STEEL}" ${sw}/><rect x="45" y="48" width="10" height="44" rx="5" fill="${STEEL}" ${sw}/>${shine(42, 30)}` },
    { id: 'khoa', name: 'chìa khoá', m: 'kl', svg: `<circle cx="32" cy="50" r="20" fill="#ffd23f" ${sw}/><circle cx="32" cy="50" r="7" fill="#fff" ${sw}/><path d="M52 46 h38 v9 h-8 v10 h-8 v-10 h-6 v8 h-8 v-8 h-8 Z" fill="#ffd23f" ${sw}/>${shine(24, 42)}` },
    { id: 'noi', name: 'cái nồi', m: 'kl', svg: `<path d="M14 40 h72 v34 q0 14 -14 14 h-44 q-14 0 -14 -14 Z" fill="${STEEL}" ${sw}/><rect x="10" y="32" width="80" height="10" rx="5" fill="${STEELD}" ${sw}/><path d="M4 48 h10 M86 48 h10" ${sw}/><rect x="42" y="22" width="16" height="10" rx="4" fill="${O}"/>${shine(24, 62)}` },
    { id: 'dinh', name: 'cái đinh', m: 'kl', svg: `<rect x="26" y="14" width="48" height="12" rx="5" fill="${STEEL}" ${sw}/><path d="M44 26 h12 v50 l-6 16 l-6 -16 Z" fill="${STEEL}" ${sw}/>${shine(46, 52)}` },
    { id: 'dua', name: 'đôi đũa', m: 'go', svg: `<path d="M30 8 L42 92" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M30 8 L42 92" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/><path d="M62 8 L54 92" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M62 8 L54 92" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>` },
    { id: 'khoi', name: 'khối xếp hình', m: 'go', svg: `<path d="M20 34 L50 20 L82 34 L82 72 L50 88 L20 72 Z" fill="${WOOD}" ${sw}/><path d="M20 34 L50 48 L82 34 M50 48 V88" fill="none" ${sw}/>${grain(26, 50, 44, 76)}${grain(58, 58, 76, 46)}${grain(36, 34, 64, 32)}` },
    { id: 'butchi', name: 'cái bút chì', m: 'go', svg: `<path d="M14 64 L70 20 L84 36 L28 80 Z" fill="#ffd23f" ${sw}/><path d="M14 64 L28 80 L6 90 Z" fill="#f3c48a" ${sw}/><path d="M6 90 L10 84 L13 88 Z" fill="${O}"/><path d="M70 20 L78 14 L92 30 L84 36 Z" fill="#ff7aa2" ${sw}/>` },
    { id: 'thuoc', name: 'cái thước kẻ', m: 'go', svg: `<rect x="6" y="36" width="88" height="28" rx="4" fill="${WOOD}" ${sw}/>${[18, 30, 42, 54, 66, 78].map((x, i) => `<path d="M${x} 38 v${i % 2 ? 8 : 14}" stroke="${O}" stroke-width="3"/>`).join('')}${grain(14, 58, 50, 56)}${grain(52, 60, 88, 56)}` },
    { id: 'coc', name: 'cái cốc', m: 'nhua', svg: `<path d="M22 18 h56 l-8 72 h-40 Z" fill="#7fd3ff" ${sw}/><path d="M26 40 h48" stroke="#ff7aa2" stroke-width="8"/><path d="M30 62 h40" stroke="#ffd23f" stroke-width="8"/>` },
    { id: 'vit', name: 'con vịt đồ chơi', m: 'nhua', svg: `<path d="M14 60 q0 -18 22 -18 h20 q-8 -10 -2 -22 q10 -14 24 -4 q8 8 2 20 l12 2 q-2 10 -14 8 q8 30 -30 32 q-34 2 -34 -18 Z" fill="#ffd23f" ${sw}/><circle cx="68" cy="26" r="4" fill="${O}"/><path d="M84 38 l12 -2 l-10 8 Z" fill="#ff9f43" ${sw}/>` },
    { id: 'chai', name: 'cái chai nước', m: 'nhua', svg: `<rect x="40" y="6" width="20" height="12" rx="3" fill="#ff7aa2" ${sw}/><path d="M42 18 h16 q0 10 12 16 v52 q0 8 -8 8 h-24 q-8 0 -8 -8 v-52 q12 -6 12 -16 Z" fill="#a8e6ff" ${sw}/><rect x="30" y="48" width="40" height="20" fill="#7ed957" ${sw}/>` },
    { id: 'luoc', name: 'cái lược', m: 'nhua', svg: `<rect x="8" y="28" width="84" height="20" rx="8" fill="#b06bff" ${sw}/>${[16, 26, 36, 46, 56, 66, 76, 86].map(x => `<path d="M${x} 48 v30" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M${x} 48 v28" stroke="#b06bff" stroke-width="3" stroke-linecap="round"/>`).join('')}` },
  ];
  // ---------- phần 2: đồ phát ra tiếng
  const SND = [
    { id: 'chuong', name: 'cái chuông', noisy: true, say: 'Chuông kêu leng keng!', svg: `<path d="M50 12 q26 0 26 34 v18 l10 12 h-72 l10 -12 v-18 q0 -34 26 -34 Z" fill="#ffd23f" ${sw}/><circle cx="50" cy="84" r="8" fill="#ff9f43" ${sw}/><circle cx="50" cy="10" r="5" fill="#ff9f43" ${sw}/>${shine(36, 40)}` },
    { id: 'trong', name: 'cái trống', noisy: true, say: 'Trống kêu tùng tùng!', svg: `<path d="M14 34 v34 q36 18 72 0 v-34" fill="#ff5d5d" ${sw}/><ellipse cx="50" cy="34" rx="36" ry="12" fill="#fffaf0" ${sw}/><path d="M18 44 l16 24 l16 -24 l16 24 l16 -24" fill="none" stroke="#fff" stroke-width="4"/><path d="M60 6 l20 22 M84 8 l-6 24" stroke="${WOODD}" stroke-width="6" stroke-linecap="round"/>` },
    { id: 'lac', name: 'cái xúc xắc', noisy: true, say: 'Xúc xắc kêu xoạch xoạch!', svg: `<circle cx="50" cy="36" r="26" fill="#ff7aa2" ${sw}/><circle cx="42" cy="30" r="4" fill="#fff"/><circle cx="58" cy="40" r="4" fill="#fff"/><circle cx="46" cy="46" r="4" fill="#fff"/><rect x="44" y="60" width="12" height="32" rx="6" fill="#7fd3ff" ${sw}/><path d="M14 20 q-6 8 0 16 M86 20 q6 8 0 16" fill="none" ${sw}/>` },
    { id: 'noi2', name: 'cái nồi', noisy: true, say: 'Gõ nồi kêu keng keng!', svg: OBJ[2].svg },
    { id: 'coi', name: 'cái còi', noisy: true, say: 'Còi kêu tuýt tuýt!', svg: `<path d="M10 40 h44 q30 0 30 24 q0 22 -24 22 q-22 0 -24 -20 h-26 Z" fill="#3aa0e0" ${sw}/><circle cx="62" cy="64" r="9" fill="#fff" ${sw}/><path d="M74 30 l10 -10 M84 40 l12 -4 M66 26 l2 -14" stroke="${O}" stroke-width="4" stroke-linecap="round"/>` },
    { id: 'goi', name: 'cái gối', noisy: false, say: 'Cái gối mềm, không kêu.', svg: `<path d="M12 30 q38 -14 76 0 q8 20 0 40 q-38 14 -76 0 q-8 -20 0 -40 Z" fill="#fffaf0" ${sw}/><path d="M30 40 q20 8 40 0" fill="none" stroke="#c9bfae" stroke-width="3"/><circle cx="50" cy="52" r="5" fill="#ff9ec4"/>` },
    { id: 'khan', name: 'cái khăn', noisy: false, say: 'Cái khăn mềm, không kêu.', svg: `<path d="M18 16 h64 v56 q-16 10 -32 0 q-16 -10 -32 0 Z" fill="#7ed957" ${sw}/><path d="M18 28 h64 M18 58 h64" stroke="#fff" stroke-width="5"/><path d="M24 76 v10 M36 74 v10 M48 76 v10 M60 76 v10 M72 76 v10" ${sw}/>` },
    { id: 'gau', name: 'con gấu bông', noisy: false, say: 'Gấu bông mềm, không kêu.', svg: `<circle cx="28" cy="22" r="11" fill="#d9a066" ${sw}/><circle cx="72" cy="22" r="11" fill="#d9a066" ${sw}/><circle cx="50" cy="40" r="26" fill="#d9a066" ${sw}/><ellipse cx="50" cy="80" rx="24" ry="16" fill="#d9a066" ${sw}/><ellipse cx="50" cy="48" rx="10" ry="7" fill="#f3d1a8" ${sw}/><circle cx="40" cy="36" r="3.5" fill="${O}"/><circle cx="60" cy="36" r="3.5" fill="${O}"/>` },
  ];
  const svgOf = s => `<svg viewBox="0 0 100 100" width="100%" height="100%">${s}</svg>`;

  // ---------- âm thanh tổng hợp (WebAudio)
  let ac = null;
  function playSnd(id) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime;
      const tone = (f, d, type, v, at = 0, f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + d); g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(0.001, t + at + d); o.connect(g).connect(ac.destination); o.start(t + at); o.stop(t + at + d); };
      const noise = (d, v, at = 0, hp = 2000) => { const n = ac.createBufferSource(), buf = ac.createBuffer(1, Math.floor(ac.sampleRate * d), ac.sampleRate), a = buf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length); n.buffer = buf; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = ac.createGain(); g.gain.value = v; n.connect(f).connect(g).connect(ac.destination); n.start(t + at); };
      if (id === 'chuong') { [0, 0.45].forEach(a => { tone(1320, 1.2, 'sine', 0.2, a); tone(2640, 0.8, 'sine', 0.06, a); tone(1980, 0.6, 'sine', 0.05, a); }); }
      else if (id === 'trong') { [0, 0.3].forEach(a => { tone(140, 0.35, 'sine', 0.5, a, 60); noise(0.08, 0.15, a, 800); }); }
      else if (id === 'lac') { [0, 0.15, 0.3, 0.45].forEach(a => noise(0.09, 0.35, a, 3500)); }
      else if (id === 'noi2' || id === 'kl') { [0, 0.35].forEach(a => { tone(820, 0.7, 'square', 0.05, a); tone(1270, 0.6, 'sine', 0.12, a); tone(2110, 0.4, 'sine', 0.06, a); }); }
      else if (id === 'coi') { [0, 0.35].forEach(a => tone(2400, 0.25, 'sine', 0.15, a, 2600)); }
      else if (id === 'go') { [0, 0.22].forEach(a => { tone(420, 0.09, 'triangle', 0.35, a, 300); noise(0.03, 0.1, a, 1500); }); }
      else if (id === 'nhua') { [0, 0.2].forEach(a => { tone(260, 0.07, 'triangle', 0.3, a, 200); }); }
      else { noise(0.12, 0.05, 0, 400); }                                   // đồ mềm: chỉ tiếng phụp nhỏ
    } catch (e) {}
  }

  const T = {
    start: 'Mình làm xong việc này đã!',
    intro: ['Chào mừng con đến Săn Đồ Vật!', 'Mình xếp đồ vào ba cái rổ: gỗ, nhựa, kim loại.'],
    basket: k => 'Rổ ' + MATS[k].name + '.',
    q: o => cap(o.name) + ' làm bằng gì?',
    is: o => cap(o.name) + ' làm bằng ' + MATS[o.m].name + '.',
    clue: k => MATS[k].clue,
    notThis: k => 'Không phải ' + MATS[k].name + ' đâu.',
    askAgain: 'Con chọn lại nào.',
    tapThis: k => 'Con chạm vào rổ ' + MATS[k].name + ' nhé.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    part2: ['Giỏi lắm! Bây giờ mình đi săn âm thanh.', 'Con chạm vào đồ vật nào phát ra tiếng nhé.'],
    left: n => 'Còn ' + N(n) + ' cái nữa.',
    soft: 'Đồ mềm thì không kêu. Mình tìm đồ cứng, gõ hay lắc được nhé.',
    tapSnd: 'Con chạm vào đồ đang sáng nhé.',
    mission: 'Con đi quanh nhà tìm năm thứ phát ra tiếng nhé!',
    end: 'Con là nhà khoa học nhí rồi!',
    stars: n => 'Con được ' + N(n) + ' sao!',
    // câu chỉ dùng cho thẻ ôn
    pencil: 'Bút chì sơn màu ở ngoài, chỗ gọt nhọn thì thấy gỗ bên trong.',
    which: w => 'Đồ vật nào kêu ' + w + '?',
    quiet: 'Đồ vật nào không kêu?',
  };

  // ---------- kho câu hỏi cho sổ học: 'sort:thia' = làm bằng gì, 'sort:san' = cả lượt săn âm thanh, 'sort:keu-goi' = có phát ra tiếng không (chỉ cho thẻ)
  const HARD = ['khoa', 'butchi', 'coc', 'luoc'];                          // màu sơn dễ làm bé nhầm vật liệu
  // thẻ âm thanh: hai đồ nhiễu; có w thì hỏi theo tiếng kêu (một nhiễu cũng kêu, để không đoán bằng cách loại đồ mềm)
  const KEU = {
    chuong: { w: 'leng keng', no: ['trong', 'khan'] }, trong: { w: 'tùng tùng', no: ['coi', 'gau'] }, coi: { w: 'tuýt tuýt', no: ['chuong', 'goi'] },
    lac: { no: ['goi', 'gau'] }, noi2: { no: ['khan', 'goi'] },
    goi: { no: ['trong', 'coi'] }, khan: { no: ['chuong', 'lac'] }, gau: { no: ['lac', 'chuong'] },
  };
  const MATBG = { go: 'repeating-linear-gradient(100deg,#e0a868 0 14px,#c98a4b 14px 18px,#e0a868 18px 34px)', nhua: 'linear-gradient(90deg,#ff9ec4,#ffd23f,#7fd3ff,#9dff7a)', kl: 'linear-gradient(135deg,#f4f7fb 0%,#b4c0cf 45%,#f4f7fb 55%,#9aa8b9 100%)' };
  const matTag = k => `<div style="width:176px;height:134px;border-radius:24px;border:5px solid ${O};background:${MATBG[k]};color:${O};display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:36px;font-weight:900;line-height:1.2;white-space:nowrap"><span style="font-size:52px">${MATS[k].icon}</span>${MATS[k].name}</div>`;
  const pic = (o, px) => `<div style="width:${px}px;height:${px}px">${svgOf(o.svg)}</div>`;
  G.learn.bank('sort', {
    items: () => [
      ...OBJ.map(o => ({ id: 'sort:' + o.id, skill: 'kh.vatlieu', label: cap(o.name) + ': ' + MATS[o.m].name, lv: HARD.includes(o.id) ? 2 : 1 })),
      { id: 'sort:san', skill: 'kh.amthanh', label: 'Tìm đồ phát ra tiếng, không nhầm đồ mềm' },
      ...SND.map(s => ({ id: 'sort:keu-' + s.id, skill: 'kh.amthanh', label: cap(s.name) + ' có kêu không', lv: !s.noisy || KEU[s.id].w ? 2 : 1 })),
    ],
    card: id => {
      const k = id.slice(5);
      if (k === 'san') {
        const some = (noisy, n) => G.shuffle(SND.filter(s => s.noisy === noisy)).slice(0, n), [s] = some(true, 1);
        return {
          ask: T.part2[1], opts: [{ html: pic(s, 140), ok: true }, ...some(false, 2).map(x => ({ html: pic(x, 140), say: x.say }))],
          why: [s.say, T.soft], brief: [s.say],
        };
      }
      if (k.startsWith('keu-')) {
        const of = i => SND.find(s => s.id === i), s = of(k.slice(4)), { w, no } = KEU[s.id];
        return {
          ask: !s.noisy ? T.quiet : w ? T.which(w) : T.part2[1],
          opts: [{ html: pic(s, 140), ok: true }, ...no.map(of).map(x => ({ html: pic(x, 140), say: x.say }))],
          why: s.noisy && !w ? [s.say, T.soft] : [s.say], brief: [s.say],
        };
      }
      const o = OBJ.find(x => x.id === k);
      return {
        ask: T.q(o), show: pic(o, 240),
        opts: Object.keys(MATS).map(m => (m === o.m ? { html: matTag(m), ok: true } : { html: matTag(m), say: T.notThis(m) })),
        why: [T.is(o), o.id === 'butchi' ? T.pencil : T.clue(o.m)], brief: [T.is(o)],
      };
    },
  });

  const CSS = `
  .S2{position:absolute;inset:0;overflow:hidden;font-family:inherit;color:${O}}
  .S2-bg{position:absolute;inset:0;background:linear-gradient(#ffe9c7 0%,#fff6e3 58%,#e8c79a 58%,#d9b27c 100%)}
  .S2-bg:before{content:"";position:absolute;left:0;right:0;top:58%;height:10px;background:#b8895a}
  .S2-top{position:absolute;top:14px;left:14px;right:240px;height:96px;display:flex;align-items:center;gap:18px;z-index:5}
  .S2-home{width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .S2-prog{flex:1;display:flex;gap:10px;justify-content:center;align-items:center;background:rgba(255,250,240,.88);border-radius:48px;padding:10px 20px;height:76px}
  .S2-pi{width:50px;height:50px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:28px;border:4px solid #fff}
  .S2-pi.done{background:#fff3c4;border-color:#ffd23f}.S2-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .S2-obj{position:absolute;left:50%;top:122px;width:250px;height:250px;margin-left:-125px;border-radius:50%;background:radial-gradient(circle,#fffaf0 55%,#ffe7a8 56%,#ffe7a8 64%,transparent 65%);padding:40px;z-index:3;transition:transform .55s cubic-bezier(.5,-.3,.6,1),opacity .55s}
  .S2-obj.in{animation:S2-pop .5s}
  .S2-obj.fly{opacity:0}
  .S2-clue{position:absolute;left:280px;right:280px;top:385px;height:72px;display:flex;align-items:center;justify-content:center;gap:14px;font-size:46px;font-weight:900;z-index:4;pointer-events:none}
  .S2-clue span{background:#fffaf0;border:5px solid ${O};border-radius:26px;padding:2px 18px;animation:S2-pop .4s}
  .S2-bk{position:absolute;left:290px;right:250px;top:470px;height:300px;display:flex;justify-content:center;align-items:flex-end;gap:36px;z-index:5}
  .S2-b{width:220px;height:270px;border:0;background:none;padding:0;position:relative;transition:transform .2s}
  .S2-b:active{transform:translateY(5px)}
  .S2-b .tag{position:absolute;left:10px;right:10px;top:0;height:96px;border-radius:24px;border:5px solid ${O};display:flex;align-items:center;justify-content:center;gap:8px;font-size:34px;font-weight:900;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .S2-b .tag i{font-style:normal;font-size:44px}
  .S2-b.go .tag{background:repeating-linear-gradient(100deg,#e0a868 0 14px,#c98a4b 14px 18px,#e0a868 18px 34px)}
  .S2-b.nhua .tag{background:linear-gradient(90deg,#ff9ec4,#ffd23f,#7fd3ff,#9dff7a)}
  .S2-b.kl .tag{background:linear-gradient(135deg,#f4f7fb 0%,#b4c0cf 45%,#f4f7fb 55%,#9aa8b9 100%)}
  .S2-b .bs{position:absolute;left:0;right:0;bottom:0;height:160px;border-radius:0 0 40px 40px;border:6px solid ${O};background:repeating-linear-gradient(0deg,#e8b765 0 16px,#d49a45 16px 20px),#e8b765;box-shadow:0 8px 0 rgba(0,0,0,.2)}
  .S2-b .bs:before{content:"";position:absolute;left:-14px;right:-14px;top:-18px;height:28px;border-radius:14px;background:#c98a3a;border:6px solid ${O}}
  .S2-b .in{position:absolute;left:20px;right:20px;bottom:30px;height:90px;display:flex;justify-content:center;align-items:flex-end;flex-wrap:wrap;gap:0}
  .S2-b .in div{width:62px;height:62px;margin:-8px -6px}
  .S2-b.g-locked{opacity:.75;filter:none}
  .S2-b.no{opacity:.3;filter:grayscale(1)}
  .S2-b.bad .bs{background:#ff9a9a}
  .S2-b.yes{transform:scale(1.06)}
  .S2-b.guide{animation:S2-glow 1s ease-in-out infinite;z-index:2}
  .S2-b.guide .bs,.S2-b.guide .tag{box-shadow:0 0 0 10px #ffbf00}
  @keyframes S2-glow{50%{transform:scale(1.08)}}
  .S2-grid{position:absolute;left:290px;top:130px;width:700px;display:grid;grid-template-columns:repeat(4,160px);grid-auto-rows:170px;gap:22px 20px;z-index:4}
  .S2-it{width:160px;height:170px;border-radius:30px;background:#fffaf0;border:6px solid ${O};box-shadow:0 7px 0 rgba(0,0,0,.2);padding:20px;position:relative;transition:transform .2s}
  .S2-it:active{transform:translateY(4px)}
  .S2-it.g-locked{opacity:.8;filter:none}
  .S2-it.ring{animation:S2-ring .5s 2}
  @keyframes S2-ring{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
  .S2-it.got{background:#dcffc9;border-color:#2b8a1e}
  .S2-it.got:after{content:"🔊";position:absolute;right:-14px;top:-18px;font-size:44px}
  .S2-it.soft{background:#eee;opacity:.55}
  .S2-it.soft:after{content:"🔇";position:absolute;right:-14px;top:-18px;font-size:44px}
  .S2-it.guide{animation:S2-glow 1s ease-in-out infinite;box-shadow:0 0 0 12px #ffbf00;z-index:2}
  .S2-found{position:absolute;left:290px;width:700px;top:540px;height:110px;display:flex;justify-content:center;gap:16px;z-index:4}
  .S2-found div{width:100px;height:100px;border-radius:24px;border:5px dashed #b8895a;background:rgba(255,250,240,.7);padding:10px}
  .S2-found div.on{border:5px solid ${O};background:#fffaf0;animation:S2-pop .4s}
  .S2-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:S2-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes S2-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes S2-pop{0%{transform:scale(.3)}70%{transform:scale(1.1)}100%{transform:none}}
  .S2-mis{position:absolute;left:300px;right:260px;top:140px;bottom:110px;background:#fffaf0;border:7px solid ${O};border-radius:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:6;animation:S2-pop .5s;box-shadow:0 10px 0 rgba(0,0,0,.18)}
  .S2-mis .ic{font-size:110px}.S2-mis .bx{display:flex;gap:16px}.S2-mis .bx div{width:80px;height:80px;border:5px dashed #b8895a;border-radius:20px}
  .S2-mis .st{font-size:80px;letter-spacing:8px}
  .shake{animation:S2-sh .35s}@keyframes S2-sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  `;

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'S2'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    root.appendChild(G.el('div', 'S2-bg'));
    let alive = true;
    const say = async t => { if (alive) await G.say(t); };
    const top = G.el('div', 'S2-top'); root.appendChild(top);
    const home = G.el('button', 'S2-home', '🏠'); top.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const prog = G.el('div', 'S2-prog'); top.appendChild(prog);
    const NA = 6, NB = 5, TOTAL = NA + 1, pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'S2-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'S2-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '🔍' : k === TOTAL - 1 ? '🔊' : ''; });
    const rel = el => { const r = el.getBoundingClientRect(), R = root.getBoundingClientRect(); return { l: r.left - R.left, t: r.top - R.top, w: r.width, h: r.height }; };
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };

    // ---------- chống bấm bừa (dùng chung)
    let btns = [], unlockAt = 0, fastWarned = false, gate = false;
    const lock = () => btns.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = () => { btns.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text) { gate = true; await G.askWait(text, btns); gate = false; unlockAt = performance.now(); }
    function waitTap(guide, skip) {
      return new Promise(res => btns.forEach(b => b.onclick = async () => {
        if (!alive || gate || b.disabled || (skip && skip(b))) return;
        if (guide && b !== guide) { shake(b); G.sfx('tap'); return; }
        if (performance.now() - unlockAt < 600) {
          shake(b);
          if (!fastWarned) { fastWarned = true; gate = true; lock(); await say(T.fast); unlock(); gate = false; }
          return;
        }
        btns.forEach(x => x.onclick = null); res(b);
      }));
    }
    let hand = null;
    function pointAt(b) { hand = G.el('div', 'S2-hand', '👆'); root.appendChild(hand); const r = rel(b); hand.style.left = (r.l + r.w / 2 - 40) + 'px'; hand.style.top = (r.t + r.h - 70) + 'px'; }
    const unpoint = () => { if (hand) hand.remove(); hand = null; };

    // ================= PHẦN 1: xếp vào rổ =================
    const objBox = G.el('div', 'S2-obj'); const clue = G.el('div', 'S2-clue'); const bk = G.el('div', 'S2-bk');
    let order = ['go', 'nhua', 'kl'];
    const bEls = {};
    function drawBaskets(guess) {
      bk.innerHTML = '';
      btns = order.map(k => {
        const b = G.el('button', 'S2-b ' + k, `<div class="tag"><i>${MATS[k].icon}</i>${MATS[k].name}</div><div class="bs"><div class="in"></div></div>`);
        b.dataset.m = k; if (guess && k === guess.m) b.dataset.ok = '1';
        (bEls[k] || []).forEach(o => b.querySelector('.in').appendChild(G.el('div', null, svgOf(o.svg))));
        bk.appendChild(b); return b;
      });
    }
    const showClue = k => { clue.innerHTML = { go: '<span>🪵 vân gỗ</span><span>🪶 nhẹ</span><span>🔈 cộc</span>', nhua: '<span>🌈 nhiều màu</span><span>🪶 nhẹ</span>', kl: '<span>✨ sáng bóng</span><span>💪 cứng</span><span>🔔 keng</span>' }[k]; };

    async function sortQ(i, o) {
      setProg(i); clue.innerHTML = '';
      objBox.className = 'S2-obj'; objBox.style.transform = ''; void objBox.offsetWidth; objBox.classList.add('in'); objBox.innerHTML = svgOf(o.svg);
      drawBaskets(o);
      G.learn.q('sort:' + o.id);
      await ask(T.q(o));
      if (!alive) return false;
      let first = true, wrong = 0, guide = null;
      while (true) {
        const b = await waitTap(guide);
        if (!alive) return false;
        if (b.dataset.m === o.m) break;
        first = false; wrong++;
        lock(); gate = true; b.classList.add('bad');
        await G.retry();
        if (!alive) return false;
        // giảng: dấu hiệu nhận biết + gõ thử nghe tiếng
        if (wrong < 2) await say(T.notThis(b.dataset.m));
        showClue(o.m); playSnd(o.m); objBox.classList.remove('in'); void objBox.offsetWidth; objBox.classList.add('in');
        await say(T.is(o));
        if (wrong < 2) await say(T.clue(o.m));
        await G.sleep(400);
        // hỏi lại: đổi chỗ rổ
        const old = order.join(); for (let t = 0; t < 8 && order.join() === old; t++) order = G.shuffle(order);
        drawBaskets(o);
        if (wrong >= 2) {
          guide = btns.find(x => x.dataset.m === o.m);
          btns.forEach(x => { if (x !== guide) x.classList.add('no'); }); guide.classList.add('guide');
          lock(); await say(T.tapThis(o.m)); unlock(); pointAt(guide); gate = false;
        } else { gate = false; await ask([T.askAgain, T.q(o)]); }
        if (!alive) return false;
      }
      unpoint();
      const right = btns.find(x => x.dataset.m === o.m);
      btns.forEach(x => { x.onclick = null; x.classList.remove('guide', 'no'); });
      right.classList.add('yes'); lock(); right.classList.remove('g-locked');
      // đồ vật bay vào rổ
      const a = rel(objBox), r = rel(right);
      objBox.style.transform = `translate(${r.l + r.w / 2 - (a.l + a.w / 2)}px,${r.t + 150 - (a.t + a.h / 2)}px) scale(.3)`; objBox.classList.add('fly');
      playSnd(o.m);
      (bEls[o.m] = bEls[o.m] || []).push(o);
      setTimeout(() => right.querySelector('.in').appendChild(G.el('div', null, svgOf(o.svg))), 450);
      G.burst(r.l + r.w / 2, r.t + 150);
      await G.cheer();
      await G.sleep(300);
      return first;
    }

    // ================= PHẦN 2: săn âm thanh =================
    async function soundHunt(stepBase) {
      root.querySelectorAll('.S2-obj,.S2-clue,.S2-bk').forEach(e => e.remove());
      setProg(NA);
      const grid = G.el('div', 'S2-grid'); root.appendChild(grid);
      const found = G.el('div', 'S2-found'); root.appendChild(found);
      for (let i = 0; i < NB; i++) found.appendChild(G.el('div'));
      let items = G.shuffle(SND.slice());
      const state = {};                                  // id -> 'got' | 'soft'
      const draw = () => {
        grid.innerHTML = '';
        btns = items.map(s => { const b = G.el('button', 'S2-it' + (state[s.id] ? ' ' + state[s.id] : ''), svgOf(s.svg)); b._s = s; if (s.noisy && !state[s.id]) b.dataset.ok = '1'; grid.appendChild(b); return b; });
      };
      draw();
      await say(T.part2);
      let good = 0, nFound = 0, noted = false;                // noted: lượt săn đã ghi vào sổ học
      const skip = b => !!state[b._s.id];
      while (nFound < NB && alive) {
        unlock();
        let first = true, wrong = 0, guide = null, b;
        while (true) {
          b = await waitTap(guide, skip);
          if (!alive) return good;
          // sổ học: cả lượt săn là một câu, sai khi chạm đồ mềm lần đầu, đúng khi tìm đủ mà không nhầm lần nào
          if (!noted && (!b._s.noisy || nFound === NB - 1)) { noted = true; G.learn.q('sort:san'); }
          if (b._s.noisy) break;
          first = false; wrong++;
          lock(); gate = true;
          playSnd('soft'); b.classList.add('soft'); state[b._s.id] = 'soft';
          await G.retry();
          if (!alive) return good;
          await say(b._s.say);
          if (wrong < 2) await say(T.soft);
          // đổi chỗ đồ vật
          items = G.shuffle(items); draw(); lock();
          if (wrong >= 2) {
            guide = btns.find(x => x._s.noisy && !state[x._s.id]); guide.classList.add('guide');
            await say(T.tapSnd); unlock(); pointAt(guide);
          } else { await say(T.left(NB - nFound)); unlock(); }
          gate = false;
        }
        unpoint();
        lock(); gate = true;
        b.classList.remove('guide'); b.classList.add('ring'); delete b.dataset.ok;
        playSnd(b._s.id);
        state[b._s.id] = 'got'; b.classList.add('got');
        const slot = found.children[nFound]; slot.classList.add('on'); slot.innerHTML = svgOf(b._s.svg);
        nFound++; if (first) good++;
        await say(b._s.say);
        if (!alive) return good;
        await G.cheer();
        if (!alive) return good;
        if (nFound < NB) await say(T.left(NB - nFound));
        gate = false;
      }
      grid.remove(); found.remove();
      return good;
    }

    (async () => {
      setProg(0);
      root.appendChild(objBox); root.appendChild(clue); root.appendChild(bk);
      objBox.innerHTML = '<div style="font-size:150px;text-align:center;line-height:170px">🔍</div>';
      drawBaskets(null); lock();
      await say(T.start);
      await say(T.intro);
      for (const k of ['go', 'nhua', 'kl']) {                // giới thiệu từng rổ + dấu hiệu
        if (!alive) return;
        const b = btns.find(x => x.dataset.m === k); b.classList.add('guide'); showClue(k); playSnd(k);
        await say([T.basket(k), T.clue(k)]);
        b.classList.remove('guide');
      }
      clue.innerHTML = '';
      if (!alive) return;
      const pick = m => G.shuffle(OBJ.filter(o => o.m === m)).slice(0, 2);
      const objs = G.shuffle([...pick('go'), ...pick('nhua'), ...pick('kl')]);
      let good = 0;
      for (let i = 0; i < NA && alive; i++) { if (await sortQ(i, objs[i])) good++; }
      if (!alive) return;
      good += await soundHunt();
      if (!alive) return;
      setProg(TOTAL);
      const stars = good >= 9 ? 3 : good >= 6 ? 2 : 1;
      const mis = G.el('div', 'S2-mis', `<div class="ic">🏠🔍👂</div><div class="bx">${'<div></div>'.repeat(5)}</div><div class="st">${'⭐'.repeat(stars)}</div>`);
      root.appendChild(mis);
      G.sfx('win'); G.burst();
      await say([T.mission, T.end, T.stars(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const out = new Set([T.start, ...T.intro, T.askAgain, T.fast, ...T.part2, T.soft, T.tapSnd, T.mission, T.end, T.pencil, T.quiet]);
    for (const k of Object.keys(MATS)) { out.add(T.basket(k)); out.add(T.clue(k)); out.add(T.notThis(k)); out.add(T.tapThis(k)); }
    for (const o of OBJ) { out.add(T.q(o)); out.add(T.is(o)); }
    for (const s of SND) { out.add(s.say); if (KEU[s.id].w) out.add(T.which(KEU[s.id].w)); }
    for (let n = 1; n <= 5; n++) out.add(T.left(n));
    [1, 2, 3].forEach(n => out.add(T.stars(n)));
    return [...out];
  }

  G.registerLesson({ id: 'sort', title: 'Săn Đồ Vật', icon: '🔍', chapter: 2, phrases, run });
})();


// ===== Bài "Kể Lại Truyện" (id: story, chương 2) — nghe truyện tranh, xếp tranh đúng thứ tự, kể lại, hiểu bài học =====
(function () {
  const O = '#2b2140';
  const H = () => (G.state && G.state.heroName) || 'Bum';
  const st = (w = 3) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const g = (x, y, s, inner, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
  const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${O}"/><circle cx="${x - 0.8}" cy="${y - 0.9}" r="${r * 0.35}" fill="#fff"/>`;
  const shut = (x, y) => `<path d="M${x - 3} ${y} Q${x} ${y + 2.5} ${x + 3} ${y}" fill="none" ${st(1.8)}/>`;
  const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" fill="#ff8fa3" opacity=".7"/>`;

  // ---- nhân vật (gốc toạ độ ở chân, cao ~80)
  function rabbit(mode) {
    if (mode === 'sleep') return `<ellipse cx="0" cy="-12" rx="26" ry="13" fill="#fff" ${st()}/><ellipse cx="-30" cy="-6" rx="16" ry="4" fill="#fff" ${st(2.5)} transform="rotate(-8 -30 -6)"/>` +
      `<ellipse cx="-34" cy="-14" rx="5" ry="15" fill="#fff" ${st(2.5)} transform="rotate(-70 -34 -14)"/><circle cx="-22" cy="-18" r="13" fill="#fff" ${st()}/>` + shut(-26, -19) + shut(-17, -19) + cheek(-27, -13) +
      `<text x="0" y="-40" font-size="16" font-weight="900" fill="#4aa8ff">z</text><text x="10" y="-52" font-size="22" font-weight="900" fill="#4aa8ff">Z</text>`;
    let s = `<ellipse cx="-7" cy="-72" rx="5" ry="17" fill="#fff" ${st(2.5)}/><ellipse cx="7" cy="-72" rx="5" ry="17" fill="#fff" ${st(2.5)}/><ellipse cx="-7" cy="-72" rx="2" ry="11" fill="#ffb3c4"/><ellipse cx="7" cy="-72" rx="2" ry="11" fill="#ffb3c4"/>` +
      `<ellipse cx="0" cy="-22" rx="15" ry="19" fill="#fff" ${st()}/><ellipse cx="-7" cy="-2" rx="8" ry="4" fill="#fff" ${st(2.5)}/><ellipse cx="7" cy="-2" rx="8" ry="4" fill="#fff" ${st(2.5)}/>` +
      `<circle cx="0" cy="-48" r="15" fill="#fff" ${st()}/>` + eye(-5, -50) + eye(5, -50) + cheek(-9, -44) + cheek(9, -44) + `<circle cx="0" cy="-45" r="1.8" fill="#ff7aa2"/>`;
    if (mode === 'laugh') s += `<path d="M-6 -41 Q0 -34 6 -41 Z" fill="#9e2f3d" ${st(1.8)}/><path d="M14 -28 L26 -36" ${st(4)} fill="none"/><circle cx="27" cy="-37" r="4" fill="#fff" ${st(2)}/>`;
    else if (mode === 'oops') s += `<ellipse cx="0" cy="-40" rx="3" ry="4" fill="#9e2f3d" ${st(1.8)}/><path d="M20 -60 Q24 -54 20 -50" fill="#7fd3ff" ${st(1.5)}/>`;
    else if (mode === 'hurt') s += `<path d="M-4 -38 Q0 -42 4 -38" fill="none" ${st(1.8)}/><path d="M-12 -46 Q-16 -39 -12 -37 Q-8 -39 -12 -46 Z" fill="#7fd3ff" ${st(1.5)}/>` +
      `<ellipse cx="16" cy="-7" rx="15" ry="9" fill="#fff" ${st(2.5)}/><path d="M9 -14 L9 0 M17 -16 L17 2" fill="none" stroke="#ff7a7a" stroke-width="4"/><path d="M36 -14 L44 -20 M37 -6 L47 -6 M32 -21 L36 -29" fill="none" stroke="#ff5a5a" stroke-width="3.5" stroke-linecap="round"/>`;
    else s += `<path d="M-4 -41 Q0 -38 4 -41" fill="none" ${st(1.8)}/>`;
    if (mode === 'run' || mode === 'oops') s += `<path d="M-26 -30 L-44 -30 M-24 -20 L-48 -20 M-26 -10 L-40 -10" ${st(2.5)} stroke="#7fa8c9"/>`;
    return s;
  }
  function turtle(mode) {
    let s = `<ellipse cx="-14" cy="-4" rx="6" ry="5" fill="#a5d86e" ${st(2.5)}/><ellipse cx="14" cy="-4" rx="6" ry="5" fill="#a5d86e" ${st(2.5)}/>` +
      `<path d="M24 -14 Q38 -20 38 -32 Q38 -42 28 -40 Q22 -36 20 -22 Z" fill="#a5d86e" ${st(2.5)}/>` +
      `<path d="M-30 -8 Q-30 -40 0 -40 Q30 -40 30 -8 Z" fill="#5cb85c" ${st()}/><path d="M-14 -9 L-10 -24 L10 -24 L14 -9 M-10 -24 L-4 -37 M10 -24 L4 -37" fill="none" stroke="#3d8c3d" stroke-width="2.5"/>` +
      `<path d="M-32 -8 L32 -8" ${st(3)}/>` + eye(31, -33, 2.4) + `<path d="M30 -26 Q34 -24 37 -27" fill="none" ${st(1.6)}/>` + cheek(27, -27);
    if (mode === 'sweat') s += `<path d="M40 -46 Q44 -40 40 -36 Q36 -40 40 -46 Z" fill="#7fd3ff" ${st(1.5)}/>`;
    if (mode === 'fast') s += `<path d="M-38 -30 L-60 -30 M-36 -18 L-64 -18 M-38 -6 L-56 -6" ${st(2.5)} stroke="#ff7aa2"/><path d="M-30 -44 L-22 -56 L-18 -44 Z" fill="#ffd23f" ${st(2)}/>`;
    if (mode === 'win') s += `<circle cx="0" cy="-52" r="9" fill="#ffd23f" ${st(2.5)}/><path d="M-5 -61 L-8 -70 M5 -61 L8 -70" ${st(2.5)} stroke="#ff5a5a"/><text x="-4" y="-48" font-size="11" font-weight="900" fill="${O}">1</text>`;
    return s;
  }
  function pig(mode) {
    let s = `<ellipse cx="0" cy="-18" rx="17" ry="16" fill="#ffb3c4" ${st()}/><rect x="-11" y="-6" width="7" height="8" rx="3" fill="#ffb3c4" ${st(2.2)}/><rect x="4" y="-6" width="7" height="8" rx="3" fill="#ffb3c4" ${st(2.2)}/>` +
      `<path d="M-15 -58 L-18 -70 L-6 -62 Z M15 -58 L18 -70 L6 -62 Z" fill="#ff9ab0" ${st(2.2)}/><circle cx="0" cy="-48" r="16" fill="#ffc4d2" ${st()}/>` +
      `<ellipse cx="0" cy="-43" rx="7" ry="5" fill="#ff8fa3" ${st(2.2)}/><circle cx="-2.5" cy="-43" r="1.3" fill="${O}"/><circle cx="2.5" cy="-43" r="1.3" fill="${O}"/>` + eye(-7, -52) + eye(7, -52) + cheek(-11, -45) + cheek(11, -45);
    s += mode === 'scared' ? `<ellipse cx="0" cy="-35" rx="3" ry="2.5" fill="#9e2f3d"/>` : `<path d="M-4 -36 Q0 -32 4 -36" fill="none" ${st(1.8)}/>`;
    if (mode === 'build') s += `<path d="M14 -24 L30 -40" ${st(3.5)} stroke="#a0673a"/><rect x="24" y="-48" width="14" height="8" rx="2" fill="#8a8f9c" ${st(2)} transform="rotate(-45 31 -44)"/><rect x="-40" y="-14" width="22" height="12" fill="#e0604f" ${st(2.2)}/>`;
    if (mode === 'run') s += `<path d="M-22 -30 L-36 -30 M-22 -18 L-40 -18" ${st(2.5)} stroke="#7fa8c9"/>`;
    return s;
  }
  function wolf(mode) {   // sói ngộ nghĩnh
    let s = `<path d="M18 -20 Q38 -26 40 -42 Q32 -34 18 -30 Z" fill="#9aa3b5" ${st(2.5)}/><ellipse cx="0" cy="-20" rx="18" ry="20" fill="#9aa3b5" ${st()}/><ellipse cx="0" cy="-16" rx="10" ry="12" fill="#e6e9f0"/>`;
    const head = mode === 'blow' ? 21 : 17;
    s += `<path d="M-14 -66 L-18 -86 L-4 -72 Z M14 -66 L18 -86 L4 -72 Z" fill="#9aa3b5" ${st(2.5)}/><circle cx="0" cy="-58" r="${head}" fill="#9aa3b5" ${st()}/><ellipse cx="0" cy="-50" rx="10" ry="8" fill="#e6e9f0" ${st(2)}/><ellipse cx="0" cy="-55" rx="4" ry="3" fill="${O}"/>`;
    if (mode === 'tired') s += `<path d="M-11 -64 a3 3 0 1 1 3 3 M11 -64 a3 3 0 1 1 -3 3" fill="none" ${st(1.8)}/><path d="M-4 -46 Q0 -48 4 -46" fill="none" ${st(1.8)}/><path d="M22 -74 Q26 -68 22 -64 Q18 -68 22 -74 Z" fill="#7fd3ff" ${st(1.5)}/>`;
    else if (mode === 'sleep') s += shut(-8, -64) + shut(8, -64) + `<text x="16" y="-80" font-size="18" font-weight="900" fill="#4aa8ff">Z</text>`;
    else s += eye(-8, -64, 3.4) + eye(8, -64, 3.4);
    if (mode === 'blow') s += `<circle cx="0" cy="-44" r="3.5" fill="#9e2f3d"/>` + cheek(-14, -52) + cheek(14, -52) +
      `<path d="M8 -44 Q30 -50 52 -44 M8 -40 Q34 -38 60 -32 M8 -48 Q28 -60 50 -60" fill="none" stroke="#bfe0ff" stroke-width="4" stroke-linecap="round"/>`;
    else if (mode !== 'tired' && mode !== 'sleep') s += `<path d="M-6 -46 Q0 -42 6 -46" fill="none" ${st(1.8)}/>`;
    return s;
  }
  const sky = (c1 = '#bfe9ff') => `<rect width="240" height="180" fill="${c1}"/><rect y="128" width="240" height="52" fill="#8ede62"/><path d="M0 128 Q60 120 120 128 T240 128" fill="#7ed957"/>`;
  const sun = (x = 210, y = 26) => `<circle cx="${x}" cy="${y}" r="14" fill="#ffd23f" ${st(2.5)}/>`;
  const tree = (x, y) => `<rect x="${x - 6}" y="${y - 40}" width="12" height="40" fill="#a0673a" ${st(2.5)}/><circle cx="${x}" cy="${y - 52}" r="24" fill="#5cc94a" ${st()}/><circle cx="${x - 16}" cy="${y - 40}" r="14" fill="#5cc94a" ${st()}/><circle cx="${x + 16}" cy="${y - 40}" r="14" fill="#5cc94a" ${st()}/>`;
  const flag = (x, y) => `<path d="M${x} ${y} L${x} ${y - 70}" ${st(3)}/><path d="M${x} ${y - 70} L${x + 30} ${y - 62} L${x} ${y - 52} Z" fill="#ff5a5a" ${st(2.5)}/>`;
  const road = `<path d="M0 150 L240 150" stroke="#e8d7a8" stroke-width="16"/>`;
  function house(kind, x, y, s = 1, broken) {
    const fill = { rom: '#f5d26b', go: '#c68642', gach: '#e0604f' }[kind], roof = { rom: '#e6b93c', go: '#8b5a2b', gach: '#8b4a3c' }[kind];
    let b = `<rect x="-26" y="-44" width="52" height="44" fill="${fill}" ${st()}/>`;
    if (kind === 'rom') b += `<path d="M-18 -40 L-18 -4 M-8 -40 L-8 -4 M8 -40 L8 -4 M18 -40 L18 -4" stroke="#c99a2a" stroke-width="2"/>`;
    if (kind === 'go') b += `<path d="M-26 -30 L26 -30 M-26 -16 L26 -16" stroke="#8b5a2b" stroke-width="2.5"/>`;
    if (kind === 'gach') b += `<path d="M-26 -33 L26 -33 M-26 -22 L26 -22 M-26 -11 L26 -11 M-12 -44 L-12 -33 M10 -44 L10 -33 M-2 -33 L-2 -22 M18 -33 L18 -22 M-14 -22 L-14 -11 M6 -22 L6 -11" stroke="#a83e30" stroke-width="2"/>`;
    b += `<rect x="-7" y="-20" width="14" height="20" rx="6" fill="#7a4a2a" ${st(2.2)}/><path d="M-34 -42 L0 -70 L34 -42 Z" fill="${roof}" ${st()}/>`;
    if (broken) b = `<g transform="rotate(${broken} 0 0)">${b}</g>`;
    return g(x, y, s, b);
  }
  const straws = `<path d="M150 50 l14 -6 M170 70 l12 4 M190 40 l10 -8 M160 90 l14 -2 M200 64 l12 6 M182 22 l8 -10" stroke="#e6b93c" stroke-width="5" stroke-linecap="round"/>`;
  const planks = `<rect x="150" y="96" width="34" height="8" fill="#c68642" ${st(2)} transform="rotate(-25 167 100)"/><rect x="180" y="112" width="34" height="8" fill="#c68642" ${st(2)} transform="rotate(20 197 116)"/>`;
  const svg = inner => `<svg viewBox="0 0 240 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // ---- hai truyện (lời kể ngắn, tự viết)
  const STORIES = [
    { id: 'rua', title: 'Chuyện: Thỏ và Rùa.',
      cap: ['Thỏ chê Rùa chậm, hai bạn thi chạy.', 'Thỏ chạy nhanh, rồi nằm ngủ dưới gốc cây.', 'Rùa đi chậm, nhưng đi mãi không nghỉ.', 'Rùa về đích trước. Thỏ thức dậy thì đã muộn.'],
      pic: [
        () => sky() + sun() + road + flag(40, 150) + g(80, 150, 0.9, rabbit('laugh')) + g(150, 152, 0.9, turtle()),
        () => sky() + sun() + road + tree(70, 132) + g(84, 150, 1, rabbit('sleep')) + g(200, 150, 0.6, turtle()),
        () => sky() + sun(40, 26) + road + tree(40, 132) + g(50, 150, 0.6, rabbit('sleep')) + g(150, 152, 1, turtle('sweat')),
        () => sky() + sun() + road + flag(150, 150) + `<path d="M150 80 L150 150" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>` + g(170, 152, 0.95, turtle('win')) + g(50, 150, 0.8, rabbit('oops')),
      ],
      q: 'Vì sao Rùa thắng?',
      ok: { say: 'Vì Rùa cố gắng, không bỏ cuộc.', pic: () => sky() + road + flag(200, 150) + g(110, 152, 1.1, turtle('sweat')) + `<path d="M40 156 l10 0 M60 156 l10 0" ${st(3)} stroke="#c9b27a"/>` },
      no: { say: 'Vì Rùa chạy nhanh hơn Thỏ.', pic: () => sky() + road + g(140, 152, 1.1, turtle('fast')) },
      ex: ['Rùa đi chậm thôi, không nhanh hơn Thỏ đâu.', 'Rùa thắng vì Rùa cố gắng đi mãi, không bỏ cuộc.'],
      // riêng cho thẻ ôn: thêm một lý do sai, và vì sao tranh k đứng ở chỗ đó
      no2: { say: 'Vì Thỏ bị đau chân.', pic: () => sky() + road + g(120, 154, 1.2, rabbit('hurt')) },
      why: ['Con biết vì hai bạn phải rủ nhau thi, rồi mới bắt đầu chạy.', 'Con biết vì Thỏ ngủ rồi, Rùa mới đi vượt qua Thỏ được.', 'Con biết vì Rùa phải đi hết đường, rồi mới về tới đích.'],
      moral: 'Làm việc gì cũng cố gắng đến cùng, như bạn Rùa nhé.' },
    { id: 'heo', title: 'Chuyện: Ba chú heo con.',
      cap: ['Ba chú heo xây nhà: nhà rơm, nhà gỗ và nhà gạch.', 'Sói tới thổi phù, nhà rơm bay mất.', 'Sói thổi tiếp, nhà gỗ cũng đổ. Các chú heo chạy sang nhà gạch.', 'Nhà gạch thật chắc. Sói thổi mệt quá, đành bỏ đi.'],
      pic: [
        () => sky() + sun() + house('rom', 40, 136, 0.8) + house('go', 120, 136, 0.8) + house('gach', 200, 136, 0.8) + g(64, 160, 0.55, pig()) + g(144, 160, 0.55, pig()) + g(224, 160, 0.55, pig('build')),
        () => sky() + g(70, 158, 1, wolf('blow')) + straws + g(200, 160, 0.6, pig('scared')),
        () => sky() + g(60, 158, 0.9, wolf('blow')) + house('go', 160, 150, 0.8, 35) + planks + house('gach', 210, 140, 0.6) + g(130, 164, 0.5, pig('run')) + g(170, 168, 0.5, pig('run')),
        () => sky() + sun() + house('gach', 150, 140, 1.3) + `<circle cx="130" cy="96" r="7" fill="#ffc4d2" ${st(2)}/><circle cx="150" cy="96" r="7" fill="#ffc4d2" ${st(2)}/><circle cx="170" cy="96" r="7" fill="#ffc4d2" ${st(2)}/>` + g(50, 162, 0.85, wolf('tired')),
      ],
      q: 'Vì sao nhà gạch không đổ?',
      ok: { say: 'Vì chú heo chăm chỉ xây nhà thật chắc.', pic: () => sky() + house('gach', 80, 150, 1.1) + g(180, 160, 1.1, pig('build')) },
      no: { say: 'Vì sói ngủ quên.', pic: () => sky('#c7d4ff') + `<circle cx="200" cy="30" r="14" fill="#fff6c4" ${st(2.5)}/>` + g(110, 160, 1.15, wolf('sleep')) },
      ex: ['Sói không ngủ quên, sói thổi mãi đấy.', 'Nhà gạch không đổ vì chú heo chịu khó xây thật chắc.'],
      no2: { say: 'Vì sói không thổi nhà gạch.', pic: () => sky() + sun(120, 26) + g(70, 160, 1, wolf()) + house('gach', 175, 148, 1.1) },
      why: ['Con biết vì phải xây nhà xong, rồi sói mới tới thổi.', 'Con biết vì nhà rơm bay mất rồi, sói mới thổi tiếp nhà gỗ.', 'Con biết vì nhà gỗ đổ rồi, các chú heo mới chạy sang nhà gạch.'],
      moral: 'Làm việc gì cũng làm cẩn thận, đến nơi đến chốn nhé.' },
  ];
  const ORD = ['Đầu tiên', 'Sau đó', 'Tiếp theo', 'Cuối cùng'];
  const lower1 = s => s; // tên riêng giữ hoa
  const ordLine = (k, cap) => ORD[k] + ', ' + lower1(cap);
  const ASK = ['Chuyện gì xảy ra đầu tiên? Con chạm vào tranh đó.', 'Sau đó thì sao? Con chọn tranh tiếp nhé.', 'Tiếp theo là tranh nào?', 'Cuối cùng là tranh nào?'];
  const RET = ['Tranh một: lúc đầu thế nào?', 'Tranh hai: sau đó thì sao?', 'Tranh ba: tiếp theo thế nào?', 'Tranh bốn: cuối cùng thế nào?'];
  const SELF = 'Mình làm xong việc này đã!';
  const INTRO = () => ['Hôm nay mình nghe kể chuyện, rồi ' + H() + ' kể lại nhé.', 'Con nói theo nhé: ' + SELF];
  const LISTEN = 'Con nghe kể chuyện nhé.';
  const MESS = 'Ôi, Quái Mây làm lộn xộn các tranh rồi! Con xếp lại đúng thứ tự nhé.';
  const LATER = 'Tranh con chọn là chuyện xảy ra sau.';
  const THINK = 'Con nghĩ xem chuyện nào xảy ra trước nhé.';
  const LOOK = 'Đây này, con nhìn tranh này.';
  const RETELL = 'Bây giờ con kể lại nhé! Nhìn tranh, kể to cho bố mẹ nghe. Kể xong thì chạm nút xanh.';
  const RETOK = 'Con kể hay lắm!';
  const QTIME = 'Một câu hỏi nhỏ nè.';
  const TAPTHIS = 'Con chạm vào đây nhé.';
  const FAST = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const NEXT = 'Xong một truyện rồi! Sang truyện thứ hai nào.';
  const END = () => ['Con kể chuyện giỏi quá!', H() + ' được chìa khoá Kể Lại Truyện rồi!'];

  const CSS = `
  .B2-story{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#ffe9c7,#ffd9e6);user-select:none;touch-action:none}
  .B2-story-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.55) 3px,transparent 4px);background-size:36px 36px}
  .B2-story-home{position:absolute;left:16px;top:16px;width:92px;height:92px;border-radius:28px;font-size:50px;background:#fffaf0;border:none;box-shadow:0 6px 0 rgba(0,0,0,.18);z-index:6}
  .B2-story-card{position:absolute;left:130px;top:22px;width:900px;min-height:110px;box-sizing:border-box;background:#fffaf0;border:6px solid ${O};border-radius:36px;padding:12px 24px;display:flex;align-items:center;gap:16px;z-index:5;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .B2-story-card .who{width:84px;height:84px;flex:none;font-size:64px;display:flex;align-items:center;justify-content:center}
  .B2-story-card .who svg{width:84px;height:84px}
  .B2-story-card .who.on{animation:B2-story-bob .5s ease-in-out infinite alternate}
  @keyframes B2-story-bob{to{transform:translateY(-6px) rotate(-4deg)}}
  .B2-story-card .t{flex:1;font-size:32px;font-weight:800;color:${O};line-height:1.3}
  .B2-story-card .t b{background:#ffd23f;border-radius:10px;padding:0 6px;box-shadow:0 0 0 3px #ff7aa2}
  .B2-story-area{position:absolute;inset:0;z-index:3}
  .B2-story-p{position:absolute;width:200px;height:150px;border-radius:22px;background:#fff;border:5px solid ${O};box-shadow:0 8px 0 rgba(43,33,64,.25);overflow:hidden;transition:left .45s cubic-bezier(.5,1.3,.6,1),top .45s cubic-bezier(.5,1.3,.6,1),transform .25s,opacity .25s,width .4s,height .4s;box-sizing:border-box}
  .B2-story-p svg{display:block}
  .B2-story-p .num{position:absolute;left:6px;top:6px;width:40px;height:40px;border-radius:50%;background:${O};color:#fff;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center}
  .B2-story-p.dim{opacity:.35}
  .B2-story-p.lit{transform:scale(1.12);box-shadow:0 0 0 8px #ffd23f,0 10px 0 rgba(43,33,64,.25);z-index:2}
  .B2-story-p.tapme{cursor:pointer}
  .B2-story-p.no{animation:g-shake .35s;border-color:#ff5a5a}
  .B2-story-p.show{box-shadow:0 0 0 8px #7ed957,0 10px 0 rgba(43,33,64,.25);animation:B2-story-hop .7s 2}
  @keyframes B2-story-hop{40%{transform:translateY(-18px) scale(1.06)}}
  .B2-story-p.guide{animation:B2-story-glow 1s ease-in-out infinite}
  @keyframes B2-story-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.95),0 8px 0 rgba(43,33,64,.25)}50%{box-shadow:0 0 0 26px rgba(255,191,0,0),0 8px 0 rgba(43,33,64,.25)}}
  .B2-story-slot{position:absolute;width:200px;height:150px;border-radius:22px;border:5px dashed #b48ab0;background:rgba(255,255,255,.45);box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:80px;font-weight:900;color:#c9a6c5}
  .B2-story-slot.next{border-color:#ff7aa2;background:rgba(255,255,255,.8);color:#ff7aa2;animation:B2-story-pulse 1.2s ease-in-out infinite}
  @keyframes B2-story-pulse{50%{transform:scale(1.04)}}
  .B2-story-big{position:absolute;left:300px;top:170px;width:640px;height:480px;border-radius:30px;border:7px solid ${O};background:#fff;overflow:hidden;box-shadow:0 12px 0 rgba(43,33,64,.25)}
  .B2-story-big .num{position:absolute;left:12px;top:12px;width:60px;height:60px;border-radius:50%;background:${O};color:#fff;font-size:38px;font-weight:900;display:flex;align-items:center;justify-content:center}
  .B2-story-ok{position:absolute;left:990px;top:420px;width:170px;height:170px;border-radius:50%;border:none;background:#7ed957;color:#fff;font-size:110px;font-weight:900;box-shadow:0 10px 0 #4fae3c;z-index:4}
  .B2-story-ok:active{transform:translateY(6px);box-shadow:0 4px 0 #4fae3c}
  .B2-story-hint{position:absolute;left:1015px;top:260px;width:120px;height:120px;border-radius:50%;border:none;background:#fffaf0;font-size:64px;box-shadow:0 8px 0 rgba(0,0,0,.18);z-index:4}
  .B2-story-mic{position:absolute;left:300px;top:660px;width:640px;text-align:center;font-size:52px}
  .B2-story-ch{position:absolute;top:220px;width:330px;height:300px;border-radius:30px;border:6px solid ${O};background:#fff;overflow:hidden;box-shadow:0 10px 0 rgba(43,33,64,.25);cursor:pointer;transition:transform .15s,opacity .2s,left .4s;box-sizing:border-box}
  .B2-story-ch .pic{height:230px}
  .B2-story-ch .lab{height:64px;display:flex;align-items:center;justify-content:center;font-size:58px;background:#fff3c4;border-top:4px solid ${O}}
  .B2-story-ch.lit{transform:scale(1.07);box-shadow:0 0 0 8px #7fd3ff,0 10px 0 rgba(43,33,64,.25)}
  .B2-story-ch.no{animation:g-shake .35s;border-color:#ff5a5a}
  .B2-story-ch.right{box-shadow:0 0 0 10px #7ed957,0 10px 0 rgba(43,33,64,.25)}
  .B2-story-ch.dim{opacity:.35}
  .B2-story-ch.guide{animation:B2-story-glow 1s ease-in-out infinite}
  .B2-story-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:B2-story-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes B2-story-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
  .B2-story-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:9;background:rgba(255,250,240,.92)}
  .B2-story-end .row{display:flex;align-items:flex-end;gap:20px;font-size:150px}.B2-story-end .row svg{height:200px;width:auto}
  .B2-story-end .st{font-size:110px;color:#ffbf00;text-shadow:0 5px 0 #c98a00;letter-spacing:10px}
  `;
  const ROWX = [290, 520, 750, 980];          // 4 cột (tránh góc trái dưới / phải trên)

  // ---- kho câu hỏi cho sổ học (learn.js): 'story:rua1'..'rua3' (tranh thứ mấy), 'story:ruavs' (vì sao)
  // Không có câu cho tranh thứ tư và phần kể lại: hai chỗ đó không thể sai.
  const qid = (S, k) => 'story:' + S.id + (k === 'vs' ? 'vs' : k + 1);
  const NAME = { rua: 'Thỏ và Rùa', heo: 'Ba chú heo' };
  const bankItems = () => STORIES.flatMap(S => [
    ...[0, 1, 2].map(k => ({ id: qid(S, k), skill: 'kn.truyen', label: NAME[S.id] + ': tranh thứ ' + ['nhất', 'hai', 'ba'][k], lv: k ? 2 : 1 })),
    { id: qid(S, 'vs'), skill: 'kn.truyen', label: { rua: 'Vì sao Rùa thắng', heo: 'Vì sao nhà gạch không đổ' }[S.id], lv: 3 },
  ]);
  // khung tranh nhỏ, tự đủ style để thẻ ôn không dựa vào CSS của bài
  const frame = (inner, w, css) => `<span style="display:flex;align-items:center;justify-content:center;width:${w}px;height:${w * 0.75}px;box-sizing:border-box;border-radius:18px;overflow:hidden;font-size:${w * 0.4}px;font-weight:900;${css}">${inner}</span>`;
  const shot = (pic, w) => frame(svg(pic()), w, `border:4px solid ${O};background:#fff`);
  function bankCard(id) {
    const [, sid, k] = id.match(/^story:([a-z]{3})(\d|vs)$/), S = STORIES.find(x => x.id === sid);
    const tale = [S.title, ...S.cap];                                   // kể lại ngắn trước, để bé không cần nhớ hôm qua
    if (k === 'vs') {
      const all = sid === 'rua' ? [S.no, S.ok, S.no2] : [S.no2, S.no, S.ok];
      return { ask: [...tale, S.q, ...all.map(o => o.say)], show: shot(S.pic[3], 300),
        opts: all.map(o => ({ html: shot(o.pic, 186), say: o.say, ok: o === S.ok })), why: S.ex, brief: [S.ex[1]], again: [S.q, ...all.map(o => o.say)] };
    }
    const n = +k - 1;
    // bốn ô: ô ngay trước có tranh làm mốc, ô cần tìm có dấu hỏi
    const strip = [0, 1, 2, 3].map(j => (j === n - 1 ? shot(S.pic[j], 184) : j === n ? frame('?', 184, 'border:6px dashed #ff7aa2;background:#fff;color:#ff7aa2') : frame(j + 1, 184, 'border:4px dashed #b48ab0;background:rgba(255,255,255,.45);color:#c9a6c5'))).join('');
    const picks = [[0, 1, 3], [1, 2, 3], [0, 2, 3]][n];                 // nhiễu: chuyện xảy ra trước hoặc sau đó
    return { ask: [...tale, ...(n ? [ordLine(n - 1, S.cap[n - 1])] : []), ASK[n]], show: `<span style="display:flex;gap:14px">${strip}</span>`,
      opts: picks.map(j => ({ html: shot(S.pic[j], 186), say: S.cap[j], ok: j === n })), why: [ordLine(n, S.cap[n]), S.why[n]], brief: [ordLine(n, S.cap[n])], again: [ASK[n]] };
  }
  G.learn.bank('story', { items: bankItems, card: bankCard });

  G.registerLesson({
    id: 'story', title: 'Kể Lại Truyện', icon: '📚', chapter: 2, place: 'library',
    phrases() {
      const out = [...INTRO(), SELF, LISTEN, MESS, LATER, THINK, LOOK, RETELL, RETOK, QTIME, TAPTHIS, FAST, NEXT, ...ASK, ...RET, ...END()];
      for (const S of STORIES) out.push(S.title, ...S.cap, ...S.cap.map((c, k) => ordLine(k, c)), S.q, S.ok.say, S.no.say, ...S.ex, S.moral, S.no2.say, ...S.why);
      return out;
    },
    run(stage, api) {
      let alive = true, hand = null, unlockAt = 0, fastWarned = false;
      let firstOK = 0, total = 0;
      stage.innerHTML = '';
      const root = G.el('div', 'B2-story');
      root.innerHTML = '<style>' + CSS + '</style><div class="B2-story-dots"></div><button class="B2-story-home" aria-label="về bản đồ">🏠</button>' +
        '<div class="B2-story-card"><div class="who">📖</div><div class="t"></div></div><div class="B2-story-area"></div>';
      stage.appendChild(root);
      const $ = s => root.querySelector(s);
      const who = $('.who'), tx = $('.t'), area = $('.B2-story-area');
      const dinoSVG = (() => { try { if (window.ART && ART.dino) return ART.dino({ mood: 'happy' }); } catch (e) {} return '🦖'; })();
      const heroSVG = (() => { try { if (window.ART && ART.hero) return ART.hero(G.state.look, { mood: 'cheer' }); } catch (e) {} return '🦸'; })();
      $('.B2-story-home').onclick = () => { if (!alive) return; alive = false; G.stop(); G.sfx('tap'); hideHand(); api.quit(); };
      const speak = async (t, w) => { who.innerHTML = w || dinoSVG; who.classList.add('on'); await G.say(t); who.classList.remove('on'); };
      const card = h => { tx.innerHTML = h; };
      function hideHand() { if (hand) { hand.remove(); hand = null; } }
      function showHand(el) {
        hideHand(); hand = G.el('div', 'B2-story-hand', '👆'); root.appendChild(hand);
        const r = el.getBoundingClientRect(); hand.style.left = (r.left + r.width / 2 - 36) + 'px'; hand.style.top = (r.top + r.height / 2) + 'px';
      }
      const lock = els => els.forEach(e => e.classList.add('g-locked'));
      const unlock = els => { els.forEach(e => e.classList.remove('g-locked')); unlockAt = performance.now(); };
      // chạm quá nhanh sau khi mở nút: bỏ qua (lần đầu nhắc)
      async function tooFast(els, e) {
        if (performance.now() - unlockAt >= 600) return false;
        e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake');
        if (!fastWarned) { fastWarned = true; lock(els); await speak(FAST); if (alive) unlock(els); }
        return true;
      }
      const panel = (S, k, x, y) => {
        const p = G.el('div', 'B2-story-p', svg(S.pic[k]()));
        p.style.left = x + 'px'; p.style.top = y + 'px'; p.dataset.k = k; area.appendChild(p); return p;
      };

      // ---- 1) nghe kể
      async function tell(S) {
        area.innerHTML = '';
        card('📖 ' + S.title.replace('Chuyện: ', '').replace('.', ''));
        const ps = S.cap.map((c, k) => panel(S, k, ROWX[k], 360));
        ps.forEach(p => p.classList.add('dim'));
        await speak([LISTEN, S.title]); if (!alive) return;
        for (let k = 0; k < 4 && alive; k++) {
          ps.forEach((p, j) => { p.classList.toggle('lit', j === k); p.classList.toggle('dim', j > k); });
          p_num(ps[k], k + 1);
          card(S.cap[k]);
          await speak(S.cap[k]); await G.sleep(500);
        }
        ps.forEach(p => p.classList.remove('lit', 'dim'));
        await G.sleep(600);
      }
      const p_num = (p, n) => { if (!p.querySelector('.num')) p.appendChild(G.el('div', 'num', String(n))); };

      // ---- 2) xếp tranh
      async function order(S) {
        area.innerHTML = '';
        const slots = [0, 1, 2, 3].map(k => { const s = G.el('div', 'B2-story-slot', String(k + 1)); s.style.left = ROWX[k] + 'px'; s.style.top = '305px'; area.appendChild(s); return s; });
        let rest = [0, 1, 2, 3]; for (let t = 0; t < 10 && rest.join() === '0,1,2,3'; t++) rest = G.shuffle([0, 1, 2, 3]);
        const ps = {}; rest.forEach((k, i) => { ps[k] = panel(S, k, ROWX[i], 500); });
        Object.values(ps).forEach(p => { p.classList.add('tapme'); p.setAttribute('role', 'button'); });
        card('🔀 1 ➜ 2 ➜ 3 ➜ 4');
        await speak(MESS); if (!alive) return;
        const layout = () => rest.forEach((k, i) => { ps[k].style.left = ROWX[i] + 'px'; ps[k].style.top = '500px'; });
        for (let slot = 0; slot < 4 && alive; slot++) {
          slots.forEach((s, j) => s.classList.toggle('next', j === slot));
          const setOk = () => rest.forEach(k => { if (k === slot) ps[k].dataset.ok = '1'; else delete ps[k].dataset.ok; });
          setOk();
          let wrongHere = 0, guided = false;
          if (slot < 3) G.learn.q(qid(S, slot)); else G.learn.clear();   // tranh cuối chỉ còn một: không ghi
          while (alive) {
            const els = rest.map(k => ps[k]);
            card('<b>' + (slot + 1) + '</b> ' + ['Đầu tiên?', 'Sau đó?', 'Tiếp theo?', 'Cuối cùng?'][slot]);
            if (!guided) { await G.askWait(ASK[slot], els); if (!alive) return; unlockAt = performance.now(); }
            const res = await new Promise(resolve => {
              els.forEach(p => { p.onpointerdown = async () => {
                if (!alive || p.classList.contains('g-locked')) return;
                if (await tooFast(els, p)) return;
                const k = +p.dataset.k;
                if (guided && k !== slot) { p.classList.remove('no'); void p.offsetWidth; p.classList.add('no'); return; }
                els.forEach(x => (x.onpointerdown = null)); resolve({ k, p });
              }; });
            });
            if (!alive) return;
            if (res.k === slot) {
              hideHand(); res.p.classList.remove('guide', 'tapme'); res.p.removeAttribute('role'); delete res.p.dataset.ok; res.p.onpointerdown = null;
              rest = rest.filter(k => k !== slot);
              res.p.style.left = ROWX[slot] + 'px'; res.p.style.top = '305px'; p_num(res.p, slot + 1);
              slots[slot].classList.remove('next');
              if (slot < 3) total++, (wrongHere || firstOK++);
              await G.cheer(); if (!alive) return;
              layout();
              break;
            }
            // sai
            wrongHere++;
            lock(els); res.p.classList.remove('no'); void res.p.offsetWidth; res.p.classList.add('no');
            await G.retry(); if (!alive) return;
            res.p.classList.remove('no');
            const right = ps[slot];
            if (wrongHere < 2) {
              card('<b>' + ORD[slot] + '</b>, ' + S.cap[slot]);
              await speak([LATER, THINK]); if (!alive) return;
              right.classList.add('show');
              await speak([LOOK, ordLine(slot, S.cap[slot])]); if (!alive) return;
              right.classList.remove('show');
              const old = rest.join(); for (let t = 0; t < 10 && rest.join() === old && rest.length > 1; t++) rest = G.shuffle(rest);
              layout(); await G.sleep(500);
            } else {
              card('<b>' + ORD[slot] + '</b>, ' + S.cap[slot]);
              await speak(ordLine(slot, S.cap[slot])); if (!alive) return;
              guided = true; right.classList.add('guide');
              await speak(TAPTHIS); if (!alive) return;
              unlock(rest.map(k => ps[k])); showHand(right);
            }
          }
        }
        await G.sleep(500);
      }

      // ---- 3) kể lại (không chấm điểm)
      async function retell(S) {
        area.innerHTML = '';
        await speak(RETELL); if (!alive) return;
        for (let k = 0; k < 4 && alive; k++) {
          area.innerHTML = '';
          const big = G.el('div', 'B2-story-big', svg(S.pic[k]()) + '<div class="num">' + (k + 1) + '</div>'); area.appendChild(big);
          const mic = G.el('div', 'B2-story-mic', '🗣️ 💬'); area.appendChild(mic);
          const hint = G.el('button', 'B2-story-hint', '💡'); area.appendChild(hint);
          const ok = G.el('button', 'B2-story-ok', '✓'); ok.dataset.ok = '1'; area.appendChild(ok);
          card('🗣️ ' + RET[k]);
          lock([ok, hint]);
          await speak(RET[k]); if (!alive) return;
          unlock([ok, hint]);
          hint.onclick = async () => { if (hint.classList.contains('g-locked')) return; lock([ok, hint]); await speak(S.cap[k]); if (alive) unlock([ok, hint]); };
          await new Promise(res => { ok.onclick = async () => { if (!alive || ok.classList.contains('g-locked')) return; if (await tooFast([ok, hint], ok)) return; ok.onclick = null; G.sfx('correct'); G.burst(1075, 505); res(); }; });
          if (!alive) return;
          await G.sleep(300);
        }
        area.innerHTML = '';
        await speak(RETOK, heroSVG);
      }

      // ---- 4) câu hỏi bài học
      async function lesson(S) {
        area.innerHTML = '';
        await speak(QTIME); if (!alive) return;
        let opts = G.shuffle([{ ...S.ok, ok: true }, { ...S.no, ok: false }]);
        const xs = [330, 760];
        const chs = opts.map((o, i) => {
          const c = G.el('div', 'B2-story-ch', '<div class="pic">' + svg(o.pic()) + '</div><div class="lab">' + (o.ok ? '' : '') + (i ? '🅱️' : '🅰️') + '</div>');
          c.setAttribute('role', 'button'); c.style.left = xs[i] + 'px'; if (o.ok) c.dataset.ok = '1'; c._o = o; area.appendChild(c); return c;
        });
        const relabel = () => chs.forEach(c => { c.querySelector('.lab').textContent = parseFloat(c.style.left) < 500 ? '🅰️' : '🅱️'; });
        let wrongHere = 0, guided = false;
        G.learn.q(qid(S, 'vs'));
        while (alive) {
          card('❓ ' + S.q);
          if (!guided) {
            lock(chs);
            await speak(S.q); if (!alive) return;
            const sorted = chs.slice().sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left));
            for (const c of sorted) { c.classList.add('lit'); await speak(c._o.say); c.classList.remove('lit'); if (!alive) return; }
            unlock(chs);
          }
          const res = await new Promise(resolve => chs.forEach(c => { c.onpointerdown = async () => {
            if (!alive || c.classList.contains('g-locked')) return;
            if (await tooFast(chs, c)) return;
            if (guided && !c._o.ok) { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); return; }
            chs.forEach(x => (x.onpointerdown = null)); resolve(c);
          }; }));
          if (!alive) return;
          if (res._o.ok) {
            hideHand(); res.classList.remove('guide'); res.classList.add('right'); chs.forEach(c => c !== res && c.classList.add('dim'));
            total++; if (!wrongHere) firstOK++;
            await G.cheer(); if (!alive) return;
            await speak(S.moral); if (!alive) return;
            await G.sleep(400); return;
          }
          wrongHere++; lock(chs); res.classList.add('no');
          await G.retry(); if (!alive) return;
          res.classList.remove('no');
          const right = chs.find(c => c._o.ok);
          card('💡 ' + S.ex[1]);
          if (wrongHere < 2) {
            res.classList.add('dim'); right.classList.add('lit');
            await speak(S.ex); if (!alive) return;
            res.classList.remove('dim'); right.classList.remove('lit');
            // đổi chỗ 2 lựa chọn rồi hỏi lại
            const a = chs[0].style.left; chs[0].style.left = chs[1].style.left; chs[1].style.left = a; relabel();
            await G.sleep(500);
          } else {
            await speak(S.ex[1]); if (!alive) return;
            guided = true; right.classList.add('guide');
            await speak(TAPTHIS); if (!alive) return;
            unlock(chs); showHand(right);
          }
        }
      }

      (async () => {
        card('🙋 ' + SELF);
        await speak(INTRO()[0]); if (!alive) return;
        await speak(INTRO()[1], heroSVG); if (!alive) return;
        for (let i = 0; i < STORIES.length && alive; i++) {
          const S = STORIES[i];
          if (i) { area.innerHTML = ''; card('📚 2'); await speak(NEXT); if (!alive) return; card('🙋 ' + SELF); await speak(SELF, heroSVG); if (!alive) return; }
          await tell(S); if (!alive) return;
          await order(S); if (!alive) return;
          await retell(S); if (!alive) return;
          await lesson(S); if (!alive) return;
        }
        const acc = total ? firstOK / total : 1;
        const stars = acc >= 0.85 ? 3 : acc >= 0.6 ? 2 : 1;
        area.innerHTML = '';
        const end = G.el('div', 'B2-story-end', '<div class="row">' + heroSVG + '<span>📚</span></div><div class="st">' + '★'.repeat(stars) + '<span style="color:#d9d0c0;text-shadow:none">' + '★'.repeat(3 - stars) + '</span></div>');
        root.appendChild(end); G.sfx('win'); G.burst();
        await speak(END(), heroSVG); if (!alive) return;
        await G.sleep(800);
        if (alive) { alive = false; api.done({ stars }); }
      })();
    },
  });
})();


// ===== Bài "Xưởng Bó Que" (id 'tens') — số 11..19 = một bó mười que + que lẻ =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  const T = {
    intro: ['Mình làm xong việc này đã!', 'Chào mừng con đến Xưởng Bó Que!', 'Ở đây, mười que buộc thành một bó.', 'Một bó là mười que.'],
    qPick: n => 'Hình nào là ' + N(n) + '?',
    qDecomp: n => cap(N(n)) + ' gồm mấy bó và mấy que?',
    qCompose: k => 'Một bó và ' + N(k) + ' que là mấy?',
    qBuild: n => 'Con làm số ' + N(n) + ' nhé.',
    buildHow: ['Chạm vào que để buộc một bó mười que.', 'Rồi thêm que lẻ. Xong thì bấm nút xanh.'],
    tied: 'Đủ mười que, buộc thành một bó!',
    is: (n, k) => cap(N(n)) + ' là một bó và ' + N(k) + ' que.',
    unit: (n, k) => cap(N(n)) + ' gồm một chục và ' + N(k) + ' đơn vị.',
    tooMany: 'Nhiều que quá rồi.',
    tooFew: 'Còn thiếu que rồi.',
    noBundle: 'Chưa đủ mười que để buộc bó.',
    // dạy khi sai
    letCount: 'Mình cùng bó que và đếm nhé.',
    countTen: 'Đếm mười que trước.',
    tieIt: 'Mười que buộc thành một bó.',
    countOn: 'Đếm tiếp que lẻ nào.',
    looseIs: k => 'Có ' + N(k) + ' que lẻ.',
    tapNum: n => 'Con chạm vào số ' + N(n) + ' nhé.',
    tapPic: 'Con chạm vào hình này nhé.',
    tapBK: k => 'Con chạm vào một bó và ' + N(k) + ' que nhé.',
    tapStick: 'Con chạm vào que có ngón tay nhé.',
    tapDone: 'Bấm nút xanh nào.',
    again: n => 'Con làm lại số ' + N(n) + ' nhé.',
    askAgain: 'Con chọn lại nào.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    understood: 'Con hiểu rồi thì bấm nút này nhé.',
    end: 'Xưởng Bó Que xong việc rồi! Con giỏi quá!',
    starsSay: n => 'Con được ' + N(n) + ' sao!',
    // thẻ hỏi lại hôm sau (quái cũ)
    addMore: 'Có một bó rồi, con thêm mấy que lẻ nữa?',
    because: 'Con biết vì một bó là mười que.',
  };

  const O = '#2b2140';
  const CSS = `
  .tns{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#ffe7b8 0%,#ffd99a 52%,#d79a5c 52%,#c4864a 100%)}
  .tns:before{content:"";position:absolute;left:0;right:0;top:0;height:52%;background:repeating-linear-gradient(90deg,transparent 0 158px,rgba(160,100,40,.18) 158px 166px)}
  .tns-home{position:absolute;left:14px;top:14px;width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18);z-index:9}
  .tns-prog{position:absolute;left:124px;right:250px;top:22px;height:76px;display:flex;gap:8px;justify-content:center;align-items:center;background:rgba(255,250,240,.9);border-radius:40px;z-index:5}
  .tns-pi{width:50px;height:50px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:28px;border:4px solid #fff}
  .tns-pi.done{background:#fff3c4;border-color:#ffd23f}.tns-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .tns-st{display:inline-block;flex:none;width:16px;height:120px;border-radius:8px;border:3px solid #7a4a12;background:linear-gradient(90deg,#ffd27a,#ffb347 60%,#e8952e);position:relative;vertical-align:bottom}
  .tns-st:before{content:"";position:absolute;top:-3px;left:-3px;right:-3px;height:16px;border-radius:8px 8px 3px 3px;background:#ff5d5d;border:3px solid #7a4a12}
  .tns-bd{display:inline-flex;position:relative;padding:0 8px;flex:none;vertical-align:bottom}
  .tns-bd .tns-st{margin-left:-9px}.tns-bd .tns-st:first-child{margin-left:0}
  .tns-bd .rb{position:absolute;left:-6px;right:-6px;top:46%;height:22px;border-radius:11px;background:#ff3d7f;border:4px solid #8a1240;z-index:2}
  .tns-bd .rb:after{content:"🎀";position:absolute;left:50%;top:-24px;transform:translateX(-50%);font-size:38px}
  .tns-bd.tie .rb{animation:tns-band .7s cubic-bezier(.3,1.8,.5,1) both}
  @keyframes tns-band{0%{transform:scaleX(2.2) scaleY(.4);opacity:0}100%{transform:none;opacity:1}}
  .tns-pic{display:flex;align-items:flex-end;justify-content:center;gap:14px}
  .tns-pic.sm .tns-st{width:11px;height:86px;border-width:2.5px}.tns-pic.sm .tns-st:before{height:11px;border-width:2.5px}
  .tns-pic.sm .tns-bd .tns-st{margin-left:-6px}.tns-pic.sm .tns-bd .tns-st:first-child{margin-left:0}
  .tns-pic.sm .tns-bd .rb{height:16px;border-width:3px}.tns-pic.sm .tns-bd .rb:after{font-size:28px;top:-20px}
  .tns-pic .lo{display:flex;gap:8px;align-items:flex-end}
  .tns-top{position:absolute;left:300px;right:250px;top:112px;height:196px;display:flex;align-items:center;justify-content:center;gap:24px;z-index:3}
  .tns-num{min-width:200px;height:180px;padding:0 30px;border-radius:40px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;font-size:140px;font-weight:900;color:${O}}
  .tns-num .q{color:#3aa0e0}
  .tns-board{height:190px;padding:14px 30px;border-radius:36px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.18);display:flex;align-items:flex-end}
  .tns-ch{position:absolute;left:290px;right:24px;top:330px;height:260px;display:flex;align-items:center;justify-content:center;gap:30px;z-index:3}
  .tns-cb{min-width:270px;height:240px;border-radius:36px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;padding:14px 18px;font-family:inherit;color:${O}}
  .tns-cb .bk{display:flex;align-items:center;gap:10px;font-size:84px;font-weight:900}
  .tns-cb .bk .tns-pic{gap:0}
  .tns-nums{position:absolute;left:300px;right:40px;bottom:24px;height:180px;display:flex;justify-content:center;gap:30px;z-index:3}
  .tns-a{width:180px;height:170px;border-radius:36px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:100px;font-weight:900;color:${O};font-family:inherit;padding:0}
  .tns-a:active,.tns-cb:active{transform:translateY(5px)}
  .tns-a.no,.tns-cb.no{opacity:.35;filter:grayscale(1);transform:scale(.9);pointer-events:none}
  .tns-a.yes,.tns-cb.yes{background:#c9f7b0;transform:scale(1.06)}
  .tns-a.g-locked,.tns-cb.g-locked,.tns-done.g-locked{opacity:.55}
  .guide.tns-a,.guide.tns-cb,.guide.tns-done{animation:tns-glow 1s ease-in-out infinite;border-color:#ffbf00;background:#fff3c4}
  .tns-done.guide{background:#7ed957}
  @keyframes tns-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.9),0 8px 0 rgba(0,0,0,.2)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.2)}}
  /* xưởng: khay que + 2 vùng */
  .tns-ws{position:absolute;left:290px;right:200px;top:322px;height:250px;display:flex;gap:24px;justify-content:center;z-index:3}
  .tns-zone{position:relative;border-radius:30px;border:6px dashed ${O};background:rgba(255,250,240,.75);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px 50px}
  .tns-zone.bz{width:300px}.tns-zone.lz{width:360px}
  .tns-zone.full{border-style:solid;background:#fff3c4}
  .tns-zone .zl{position:absolute;left:0;right:0;bottom:4px;text-align:center;font-size:36px;font-weight:900;color:${O}}
  .tns-zone .zin{display:flex;align-items:flex-end;gap:6px}
  .tns-zone.bz .zin .tns-st{margin-left:-4px}
  .tns-done{position:absolute;right:30px;top:360px;width:150px;height:150px;border-radius:50%;background:#7ed957;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:80px;z-index:4;padding:0;color:#fff}
  .tns-tray{position:absolute;left:290px;right:24px;bottom:14px;height:200px;border-radius:30px;background:#9b5f2a;border:6px solid ${O};display:flex;align-items:center;justify-content:center;gap:4px;z-index:3}
  .tns-tb{width:46px;height:176px;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center;position:relative}
  .tns-tb .tns-st{height:140px}
  .tns-tb.used{visibility:hidden}
  .tns-tb.no .tns-st{filter:grayscale(.8);opacity:.5}
  .tns-tb.nx .tns-st{filter:drop-shadow(0 0 10px #fff) brightness(1.2);transform:translateY(-8px)}
  .tns-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:tns-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes tns-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes tns-pop{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:none}}
  .tns-teach{position:absolute;left:290px;right:24px;top:318px;height:300px;background:rgba(255,250,240,.97);border:6px solid ${O};border-radius:40px;z-index:6;display:flex;align-items:flex-end;justify-content:center;padding:0 20px 56px;gap:14px;animation:tns-pop .4s}
  .tns-teach .w{position:relative;display:inline-flex;flex:none}
  .tns-teach .tns-st{width:20px;height:150px;transition:transform .3s,filter .3s}
  .tns-teach .tns-bd .tns-st{margin-left:-12px}.tns-teach .tns-bd .tns-st:first-child{margin-left:0}
  .tns-teach .on .tns-st,.tns-teach .tns-st.on{transform:translateY(-14px);filter:drop-shadow(0 0 8px #fff) brightness(1.15)}
  .tns-teach .k{position:absolute;bottom:-46px;left:50%;transform:translateX(-50%);font-size:28px;font-weight:900;color:${O}}
  .tns-teach .sq{transform:scale(.4);opacity:0;transition:transform .4s,opacity .4s}
  .tns-teach .tns-bd{animation:tns-pop .5s}
  .tns-teach .tns-bd .ten{position:absolute;bottom:-50px;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;background:#ffd23f;border-radius:16px;padding:0 12px;border:4px solid ${O}}
  .tns-capt{position:absolute;left:290px;right:24px;top:640px;text-align:center;z-index:6;pointer-events:none}
  .tns-capt span{display:inline-block;background:#fffaf0;border:5px solid ${O};border-radius:30px;padding:4px 28px;font-size:58px;font-weight:900;color:${O};animation:tns-pop .4s;box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .tns-capt .hl{color:#ff3d7f}
  .tns-ok{position:absolute;left:50%;margin-left:-70px;bottom:36px;transform:translateX(-50%);min-width:400px;height:140px;border-radius:70px;background:#7ed957;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:60px;z-index:7;animation:tns-pop .5s}
  .tns-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.55)}
  .tns-end .big{font-size:170px;animation:tns-pop .6s}.tns-end .stars{font-size:110px;letter-spacing:10px}
  `;

  const stick = () => '<i class="tns-st"></i>';
  const bundleH = (tie) => `<span class="tns-bd${tie ? ' tie' : ''}">${stick().repeat(10)}<span class="rb"></span></span>`;
  const pic = (b, k, sm) => `<div class="tns-pic${sm ? ' sm' : ''}">${bundleH().repeat(b)}<span class="lo">${stick().repeat(k)}</span></div>`;

  // ---------- kho câu hỏi cho sổ học (LEARN.md): 4 kiểu câu x 9 số, id như 'tens:hinh13'
  const NS = [11, 12, 13, 14, 15, 16, 17, 18, 19];
  const KIND = {   // lv: số trên 15 thì khó hơn một bậc
    pick: { key: 'hinh', lv: 1, label: n => 'Chọn hình ' + n + ' que' },
    compose: { key: 'gop', lv: 1, label: n => '1 bó và ' + (n - 10) + ' que là ' + n },
    decomp: { key: 'tach', lv: 2, label: n => n + ' gồm 1 bó và ' + (n - 10) + ' que' },
    build: { key: 'lam', lv: 2, label: n => 'Làm số ' + n + ' bằng bó và que' },
  };
  const qid = (type, n) => 'tens:' + KIND[type].key + n;
  // hình cho thẻ: SVG tự đủ, không cần CSS của bài. b bó, k que lẻ, h = chiều cao (px)
  function cardPic(b, k, h) {
    let x = 3, o = '';
    const st = () => { o += `<rect x="${x}" y="24" width="12" height="92" rx="6" fill="#ffb347" stroke="#7a4a12" stroke-width="3"/><rect x="${x}" y="24" width="12" height="15" rx="5" fill="#ff5d5d" stroke="#7a4a12" stroke-width="3"/>`; };
    for (let j = 0; j < b; j++) {
      const x0 = x; for (let i = 0; i < 10; i++) { st(); x += 7; }
      const w = x - x0 + 5, c = x0 + w / 2;
      o += `<rect x="${x0 - 1}" y="66" width="${w + 2}" height="18" rx="9" fill="#ff3d7f" stroke="#8a1240" stroke-width="3"/><path d="M${c} 66l-17-12v24zM${c} 66l17-12v24z" fill="#ff7aa2" stroke="#8a1240" stroke-width="3" stroke-linejoin="round"/><circle cx="${c}" cy="66" r="6" fill="#ff3d7f" stroke="#8a1240" stroke-width="3"/>`;
      x += 19;
    }
    for (let i = 0; i < k; i++) { st(); x += 19; }
    const W = x - 4;
    return `<svg viewBox="0 20 ${W} 100" width="${Math.round(W * h / 100)}" height="${h}" style="display:block;flex:none">${o}</svg>`;
  }
  const cardRow = (h, gap) => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px">${h}</div>`;
  const cardNum = v => `<span style="display:inline-block;min-width:150px;padding:0 26px;border-radius:36px;background:#fffaf0;border:6px solid ${O};font-size:120px;line-height:160px;font-weight:900;color:${O};text-align:center">${v}</span>`;

  G.learn.bank('tens', {
    items: () => Object.keys(KIND).flatMap(t => NS.map(n => ({ id: qid(t, n), skill: 'so.chuc', label: KIND[t].label(n), lv: KIND[t].lv + (n > 15 ? 1 : 0) }))),
    card: id => {
      const n = +id.slice(-2), k = n - 10, type = Object.keys(KIND).find(t => qid(t, n) === id);
      const near = k === 1 || (k < 9 && k % 2) ? 1 : -1;       // lệch một que: khi thừa, khi thiếu
      const why = [T.because, T.looseIs(k), T.is(n, k)], brief = [T.is(n, k)];
      const mk = (vals, html, say) => vals.map((v, i) => Object.assign({ html: html(v) }, say ? { say: N(v) } : {}, i ? {} : { ok: true }));   // đáp án đúng đứng đầu, bên ngoài trộn
      if (type === 'pick') return { ask: [T.qPick(n)], show: cardNum(n), opts: mk([n, n + near, k], v => cardPic(v > 10 ? 1 : 0, v % 10, 100)), why, brief };   // k: quên bó
      if (type === 'compose') return { ask: [T.qCompose(k)], show: cardRow(cardPic(1, k, 170), 0), opts: mk([n, n + near, k], String, true), why, brief };
      if (type === 'decomp') return {
        ask: [T.qDecomp(n)], show: cardNum(n), why: [T.because, T.is(n, k), T.unit(n, k)], brief,
        opts: mk([[1, k], [1, k + near], k === 1 ? [2, 1] : [k, 1]], ([b, q]) => cardRow(`${b}${cardPic(1, 0, 84)}<span style="width:12px"></span>${q}${cardPic(0, 1, 84)}`, 8)),   // k_1: lẫn chục với đơn vị
      };
      return { ask: [T.qBuild(n), T.addMore], show: cardRow(cardNum(n) + cardPic(1, 0, 150) + `<span style="font-size:110px;font-weight:900;color:#3aa0e0">+ ?</span>`, 34), opts: mk([k, k + near, n], String, true), why: [T.because, T.is(n, k)], brief };   // n: tưởng phải thêm cả số
    },
  });

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'tns'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    let alive = true;
    const home = G.el('button', 'tns-home', '🏠'); root.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const TOTAL = 10;
    const prog = G.el('div', 'tns-prog'); root.appendChild(prog);
    const pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'tns-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'tns-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '🎀' : k === TOTAL - 1 ? '🏭' : ''; });
    const main = G.el('div'); root.appendChild(main);
    const say = async t => { if (alive) await G.say(t); };

    // ---- chống bấm bừa
    let unlockAt = 0, fastWarned = false, gateBusy = false;
    const lock = bs => bs.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = bs => { bs.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text, bs) { gateBusy = true; lock(bs); await G.askWait(text, bs); unlock(bs); gateBusy = false; }
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    async function tooFast(b, bs) {
      if (performance.now() - unlockAt >= 600) return false;
      shake(b);
      if (!fastWarned) { fastWarned = true; gateBusy = true; lock(bs); await say(T.fast); unlock(bs); gateBusy = false; }
      return true;
    }
    function waitTap(bs, guided) {
      return new Promise(res => bs.forEach(b => b.onclick = async () => {
        if (!alive || gateBusy || b.disabled) return;
        if (b.classList.contains('no')) { if (guided) shake(b); return; }
        if (await tooFast(b, bs)) return;
        bs.forEach(x => x.onclick = null); res(b);
      }));
    }
    let hand = null;
    function pointAt(b, side) {
      if (hand) hand.remove();
      hand = G.el('div', 'tns-hand', '👆'); root.appendChild(hand);
      const r = b.getBoundingClientRect(), rr = root.getBoundingClientRect();
      if (side) { hand.style.left = (r.left - rr.left + r.width - 46) + 'px'; hand.style.top = (r.top - rr.top + r.height / 2 - 10) + 'px'; }
      else { hand.style.left = (r.left - rr.left + r.width / 2 - 40) + 'px'; hand.style.top = (r.top - rr.top + r.height - 60) + 'px'; }
    }
    const unhand = () => { if (hand) { hand.remove(); hand = null; } };
    async function waitOk() {
      const b = G.el('button', 'tns-ok', '👍'); root.appendChild(b);
      say(T.understood);
      await new Promise(r => b.onclick = () => { G.sfx('tap'); r(); });
      G.stop(); b.remove();
    }

    // ---- dạy: xếp n que, đếm 10 que -> buộc bó -> đếm tiếp que lẻ
    async function teach(n, brief) {
      const k = n - 10;
      const box = G.el('div', 'tns-teach'); root.appendChild(box);
      const capt = G.el('div', 'tns-capt'); root.appendChild(capt);
      const setCap = h => capt.innerHTML = '<span>' + h + '</span>';
      const done = () => ({ remove: () => { box.remove(); capt.remove(); } });
      if (brief) {
        box.innerHTML = `<span class="w">${bundleH(true)}<span class="k" style="bottom:-50px">10</span></span>` + Array.from({ length: k }, (_, i) => `<span class="w">${stick()}<span class="k">${11 + i}</span></span>`).join('');
        setCap(`${n} = 🎀 + <b class="hl">${k}</b>`);
        await say(T.is(n, k));
        return done();
      }
      const ws = [];
      for (let i = 0; i < n; i++) { const w = G.el('span', 'w', stick()); box.appendChild(w); ws.push(w); }
      await say(T.letCount);
      await say(T.countTen);
      for (let i = 0; i < 10 && alive; i++) {
        ws[i].classList.add('on'); ws[i].appendChild(G.el('span', 'k', String(i + 1))); G.sfx('tap');
        await say(N(i + 1));
      }
      if (!alive) return done();
      ws.slice(0, 10).forEach(w => w.classList.add('sq'));
      await G.sleep(450);
      ws.slice(0, 10).forEach(w => w.remove());
      const bw = G.el('span', 'w', bundleH(true)); bw.firstChild.appendChild(G.el('span', 'ten', '10'));
      box.insertBefore(bw, box.firstChild); G.sfx('pop');
      setCap('🎀 = 10');
      await say(T.tieIt);
      if (!alive) return done();
      await say(T.countOn);
      for (let i = 0; i < k && alive; i++) {
        const w = ws[10 + i]; w.classList.add('on'); w.appendChild(G.el('span', 'k', String(11 + i))); G.sfx('tap');
        await say(N(11 + i));
      }
      if (!alive) return done();
      await say(T.looseIs(k));
      setCap(`${n} = 🎀 + <b class="hl">${k}</b>`);
      await say(T.is(n, k));
      return done();
    }

    // ---- câu hỏi chọn (pick / decomp / compose)
    async function choiceQ(i, type, n) {
      main.innerHTML = ''; setProg(i);
      const k = n - 10;
      const top = G.el('div', 'tns-top'); main.appendChild(top);
      let qt, opts, render, okVal, guideLine, wrap, btnCls;
      if (type === 'pick') {
        top.innerHTML = `<div class="tns-num">${n}</div>`;
        qt = T.qPick(n);
        opts = G.shuffle([n, k > 1 ? n - 1 : n + 1, k]);       // đúng, lệch 1 que, quên bó
        if (k === 1) opts = G.shuffle([n, n + 1, k]);
        render = v => v >= 10 ? pic(1, v - 10, true) : pic(0, v, true);
        okVal = n; guideLine = T.tapPic; btnCls = 'tns-cb';
        wrap = G.el('div', 'tns-ch');
      } else if (type === 'decomp') {
        top.innerHTML = `<div class="tns-num">${n}</div>`;
        qt = T.qDecomp(n);
        const alt = k < 9 ? k + 1 : k - 1;
        opts = G.shuffle(['1_' + k, '1_' + alt, k + '_1'].filter((v, j, a) => a.indexOf(v) === j));
        if (k === 1) opts = G.shuffle(['1_1', '1_2', '2_1']);
        const mini = '<div class="tns-pic sm">' + bundleH() + '</div>';
        render = v => { const [b, q] = v.split('_'); return `<div class="bk">${b}${mini}<span style="width:10px"></span>${q}<span class="tns-pic sm">${stick()}</span></div>`; };
        okVal = '1_' + k; guideLine = T.tapBK(k); btnCls = 'tns-cb';
        wrap = G.el('div', 'tns-ch');
      } else {   // compose
        top.innerHTML = `<div class="tns-board">${pic(1, k)}</div><div class="tns-num" style="min-width:150px"><span class="q">?</span></div>`;
        qt = T.qCompose(k);
        const set = new Set([n]);
        for (const x of G.shuffle([n + 1, n - 1, k, k + 1])) { if (set.size >= 4) break; if (x >= 1 && x <= 20 && x !== 10) set.add(x); }
        opts = G.shuffle([...set]);
        render = v => String(v); okVal = n; guideLine = T.tapNum(n); btnCls = 'tns-a';
        wrap = G.el('div', 'tns-nums');
      }
      main.appendChild(wrap);
      let btns = [];
      const make = () => { wrap.innerHTML = ''; btns = opts.map(v => { const b = G.el('button', btnCls, render(v)); b.dataset.n = v; if (String(v) === String(okVal)) b.dataset.ok = '1'; wrap.appendChild(b); return b; }); };
      make();
      G.learn.q(qid(type, n));
      await ask(qt, btns);
      let wrong = 0;
      while (alive) {
        const b = await waitTap(btns, wrong >= 2);
        if (!alive) return false;
        if (b.dataset.n === String(okVal)) break;
        wrong++;
        lock(btns); gateBusy = true; b.classList.add('no');
        await G.retry();
        if (!alive) return false;
        wrap.style.visibility = 'hidden';
        const t = await teach(n, wrong >= 2);
        if (!alive) return false;
        await G.sleep(800); t.remove();
        const old = opts.join(); for (let z = 0; z < 8 && opts.join() === old; z++) opts = G.shuffle(opts);
        make(); wrap.style.visibility = '';
        if (wrong >= 2) {
          const right = btns.find(x => x.dataset.n === String(okVal));
          btns.forEach(x => { if (x !== right) x.classList.add('no'); }); right.classList.add('guide');
          lock(btns); await say(guideLine); unlock(btns);
          pointAt(right, type === 'compose'); gateBusy = false;
        } else { gateBusy = false; await ask([T.askAgain, qt], btns); }
      }
      unhand();
      if (!alive) return false;
      const right = btns.find(x => x.dataset.n === String(okVal));
      btns.forEach(x => { x.onclick = null; x.classList.remove('guide'); if (x !== right) x.classList.add('no'); }); right.classList.add('yes');
      if (type === 'compose') top.lastChild.innerHTML = String(n);
      const r = right.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
      await G.cheer();
      if (!alive) return false;
      await say(type === 'decomp' ? [T.is(n, k), T.unit(n, k)] : T.is(n, k));
      if (wrong) { wrap.style.visibility = 'hidden'; await waitOk(); }
      return wrong === 0;
    }

    // ---- câu hỏi làm số: chạm que để bó + thêm que lẻ, rồi bấm ✅
    async function buildQ(i, n, first) {
      main.innerHTML = ''; setProg(i);
      const k = n - 10;
      const top = G.el('div', 'tns-top'); main.appendChild(top);
      top.innerHTML = `<div class="tns-num">${n}</div>`;
      const ws = G.el('div', 'tns-ws'); main.appendChild(ws);
      const bz = G.el('div', 'tns-zone bz', '<div class="zin"></div><div class="zl">🎀</div>'), lz = G.el('div', 'tns-zone lz', '<div class="zin"></div><div class="zl">0</div>');
      ws.append(bz, lz);
      const doneB = G.el('button', 'tns-done', '✔'); doneB.dataset.n = 'done'; main.appendChild(doneB);
      const tray = G.el('div', 'tns-tray'); main.appendChild(tray);
      let sticks = [], count = 0, guided = false;
      const all = () => [...sticks, doneB];
      const markOk = () => {
        sticks.forEach(s => { delete s.dataset.ok; s.classList.remove('nx'); }); delete doneB.dataset.ok;
        if (count < n) { const s = sticks.find(x => !x.classList.contains('used')); if (s) { s.dataset.ok = '1'; if (guided) { s.classList.add('nx'); pointAt(s); } } }
        else { doneB.dataset.ok = '1'; if (guided) { doneB.classList.add('guide'); pointAt(doneB); } }
      };
      const reset = () => {
        count = 0; tray.innerHTML = ''; bz.querySelector('.zin').innerHTML = ''; lz.querySelector('.zin').innerHTML = '';
        bz.classList.remove('full'); lz.querySelector('.zl').textContent = '0'; doneB.classList.remove('guide');
        sticks = Array.from({ length: 19 }, () => { const b = G.el('button', 'tns-tb', stick()); tray.appendChild(b); return b; });
        markOk();
      };
      reset();
      const tapStick = async s => {
        if (!alive || gateBusy || s.disabled || s.classList.contains('used')) return;
        if (count === 0 && await tooFast(s, all())) return;
        if (guided && count >= n) { shake(s); return; }
        if (count >= 19) return;
        s.classList.add('used'); count++; G.sfx('tap');
        if (count <= 10) {
          bz.querySelector('.zin').insertAdjacentHTML('beforeend', stick());
          if (count === 10) {
            bz.querySelector('.zin').innerHTML = bundleH(true); bz.classList.add('full'); G.sfx('pop');
            markOk(); gateBusy = true; await say(T.tied); gateBusy = false; unlockAt = 0; return;
          }
        } else { lz.querySelector('.zin').insertAdjacentHTML('beforeend', stick()); lz.querySelector('.zl').textContent = String(count - 10); }
        markOk();
        G.say(N(count)).then(() => { if (alive && guided && count === n) G.say(T.tapDone); });
      };
      const wire = () => { sticks.forEach(s => s.onclick = () => tapStick(s)); };
      wire();
      G.learn.q(qid('build', n));
      await ask(first ? [T.qBuild(n), ...T.buildHow] : T.qBuild(n), all());
      let wrong = 0;
      while (alive) {
        // chờ bấm ✅
        await new Promise(res => doneB.onclick = async () => {
          if (!alive || gateBusy || doneB.disabled) return;
          if (guided && count !== n) { shake(doneB); return; }
          if (await tooFast(doneB, all())) return;
          doneB.onclick = null; res();
        });
        if (!alive) return false;
        if (count === n) break;
        wrong++;
        lock(all()); gateBusy = true;
        await G.retry();
        if (!alive) return false;
        await say(count < 10 ? T.noBundle : count > n ? T.tooMany : T.tooFew);
        ws.style.visibility = 'hidden'; tray.style.visibility = 'hidden'; doneB.style.visibility = 'hidden';
        const t = await teach(n, wrong >= 2);
        if (!alive) return false;
        await G.sleep(800); t.remove();
        ws.style.visibility = ''; tray.style.visibility = ''; doneB.style.visibility = '';
        if (wrong >= 2) guided = true;
        reset(); wire();
        if (guided) { lock(all()); await say(T.tapStick); unlock(all()); gateBusy = false; markOk(); }
        else { gateBusy = false; await ask(T.again(n), all()); }
      }
      unhand();
      if (!alive) return false;
      sticks.forEach(s => s.onclick = null); doneB.classList.remove('guide');
      const r = doneB.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
      await G.cheer();
      if (!alive) return false;
      await say(T.is(n, k));
      if (wrong) { tray.style.visibility = 'hidden'; await waitOk(); }
      return wrong === 0;
    }

    (async () => {
      setProg(0);
      const demo = G.el('div', 'tns-top'); demo.innerHTML = `<div class="tns-board">${pic(1, 0)}</div><div class="tns-num">10</div>`; main.appendChild(demo);
      await say(T.intro);
      const plan = ['compose', 'pick', 'build', 'decomp', 'compose', 'pick', 'build', 'decomp', 'pick', 'build'];
      let pool = G.shuffle([11, 12, 13, 14, 15, 16, 17, 18, 19]), good = 0, built = false, miss = 0;
      const next = () => {
        if (!pool.length) pool = G.shuffle([11, 12, 13, 14, 15, 16, 17, 18, 19]);
        if (miss) { const j = pool.findIndex(x => x <= 15); if (j >= 0) return pool.splice(j, 1)[0]; }   // sai -> số nhỏ hơn
        return pool.pop();
      };
      for (let i = 0; i < TOTAL && alive; i++) {
        const n = next(), t = plan[i];
        const ok = t === 'build' ? await buildQ(i, n, !built) : await choiceQ(i, t, n);
        if (t === 'build') built = true;
        if (!alive) return;
        if (ok) { good++; miss = 0; } else miss = 1;
      }
      if (!alive) return;
      setProg(TOTAL); main.innerHTML = '';
      const stars = good >= 8 ? 3 : good >= 5 ? 2 : 1;
      main.appendChild(G.el('div', 'tns-end', `<div class="big">🎀🏭</div><div class="stars">${'⭐'.repeat(stars)}</div>`));
      G.sfx('win'); G.burst();
      await say([T.end, T.starsSay(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const out = new Set();
    [...T.intro, ...T.buildHow, T.tied, T.tooMany, T.tooFew, T.noBundle, T.letCount, T.countTen, T.tieIt, T.countOn, T.tapPic, T.tapStick, T.tapDone, T.askAgain, T.fast, T.understood, T.end, T.addMore, T.because].forEach(s => out.add(s));
    [1, 2, 3].forEach(n => out.add(T.starsSay(n)));
    for (let n = 11; n <= 19; n++) {
      const k = n - 10;
      [T.qPick(n), T.qDecomp(n), T.qCompose(k), T.qBuild(n), T.is(n, k), T.unit(n, k), T.looseIs(k), T.tapNum(n), T.tapBK(k), T.again(n)].forEach(s => out.add(s));
    }
    for (let i = 0; i <= 20; i++) out.add(N(i));
    return [...out];
  }

  G.registerLesson({ id: 'tens', title: 'Xưởng Bó Que', icon: '🎀', chapter: 2, phrases, run });
})();

