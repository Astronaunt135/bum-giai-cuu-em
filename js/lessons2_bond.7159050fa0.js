// ===== Bài "Cầu Tách Số" (id 'bond') — tách/gộp số với khung mười: Quái Mây giấu kẹo dưới chén =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  const T = {
    intro: ['Mình làm xong việc này đã!', 'Chào mừng con đến Cầu Tách Số!', 'Quái Mây nghịch ngợm giấu kẹo dưới chén.', 'Con đoán xem dưới chén có mấy viên kẹo nhé.'],
    have: t => 'Con có ' + N(t) + ' viên kẹo.',
    hide: 'Quái Mây giấu kẹo dưới chén!',
    qA: (t, v) => cap(N(t)) + ' gồm ' + N(v) + ' và mấy?',
    qB: (t, v) => 'Mấy với ' + N(v) + ' là ' + N(t) + '?',
    because: (a, b, t) => 'Con biết vì ' + N(a) + ' với ' + N(b) + ' là ' + N(t) + '.',
    lift: 'Mở chén ra nào!',
    levelUp: 'Giỏi lắm! Giờ mình chơi với nhiều kẹo hơn nhé.',
    levelDown: 'Mình chơi với ít kẹo hơn một chút nhé.',
    // dạy khi sai
    frame: 'Mình dùng khung mười nhé.',
    slots: t => 'Có ' + N(t) + ' ô cho ' + N(t) + ' viên kẹo.',
    putOut: v => 'Đặt ' + N(v) + ' viên kẹo ở ngoài vào.',
    fullTen: 'Một khung đầy là mười.',
    countEmpty: 'Đếm ô trống nào.',
    empty: h => 'Còn ' + N(h) + ' ô trống.',
    gom: (t, v, h) => cap(N(t)) + ' gồm ' + N(v) + ' và ' + N(h) + '.',
    tapThis: h => 'Con chạm vào số ' + N(h) + ' nhé.',
    askAgain: 'Con chọn lại nào.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    understood: 'Con hiểu rồi thì bấm nút này nhé.',
    end: 'Con qua hết Cầu Tách Số rồi! Giỏi quá!',
    starsSay: n => 'Con được ' + N(n) + ' sao!',
    // chỉ dùng ở thẻ ôn (quái cũ quay lại)
    outside: v => 'Ở ngoài còn ' + N(v) + ' viên kẹo.',
  };

  // ---------- dữ liệu: {t, v, h} với v = số kẹo ở ngoài, h = số kẹo dưới chén
  function pools() {
    const l1 = [], l2 = [];
    for (let t = 5; t <= 10; t++) for (let h = 1; h < t; h++) l1.push({ t, v: t - h, h });
    for (let t = 11; t <= 20; t++) for (let h = 1; h <= t - 10 && h <= 9; h++) l2.push({ t, v: t - h, h });
    return { l1, l2 };
  }

  const O = '#2b2140';
  const CANDY = ['#ff7aa2', '#ffd23f', '#5cc8ff', '#7ed957', '#c58bff', '#ff9f43'];
  function candy(i) {
    const c = CANDY[i % CANDY.length];
    return `<svg viewBox="0 0 100 60" class="bnd-cv"><path d="M 26 30 L 4 12 L 8 30 L 4 48 Z M 74 30 L 96 12 L 92 30 L 96 48 Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="30" rx="27" ry="22" fill="${c}" stroke="${O}" stroke-width="4.5"/>
      <path d="M 36 16 Q 50 30 40 46 M 52 10 Q 64 30 56 50" fill="none" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>
      <ellipse cx="38" cy="22" rx="6" ry="4" fill="#fff" opacity=".8"/></svg>`;
  }
  function cup() {
    return `<svg viewBox="0 0 220 170" class="bnd-cupsvg">
      <path d="M 14 150 C 14 60 60 22 110 22 C 160 22 206 60 206 150 Z" fill="#fffaf0" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M 30 112 Q 110 128 190 112" fill="none" stroke="#3aa0e0" stroke-width="9" stroke-linecap="round"/>
      <path d="M 40 84 Q 110 98 180 84" fill="none" stroke="#3aa0e0" stroke-width="5" stroke-linecap="round"/>
      <rect x="8" y="142" width="204" height="20" rx="10" fill="#cfe9ff" stroke="${O}" stroke-width="6"/>
      <rect x="80" y="8" width="60" height="20" rx="8" fill="#cfe9ff" stroke="${O}" stroke-width="6"/>
      <circle cx="74" cy="60" r="8" fill="#ff7aa2" opacity=".5"/></svg>`;
  }

  const CSS = `
  .bnd{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#a8e4ff 0%,#d9f4ff 40%,#8fd2f2 40%,#62b7e6 62%,#7ed957 62%,#5fc23e 100%)}
  .bnd-home{position:absolute;left:14px;top:14px;width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18);z-index:9}
  .bnd-prog{position:absolute;left:124px;right:250px;top:22px;height:76px;display:flex;gap:8px;justify-content:center;align-items:center;background:rgba(255,250,240,.88);border-radius:40px;z-index:5}
  .bnd-pi{width:50px;height:50px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:28px;border:4px solid #fff}
  .bnd-pi.done{background:#fff3c4;border-color:#ffd23f}.bnd-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  /* sơ đồ tách số = cây cầu */
  .bnd-bridge{position:absolute;left:390px;width:500px;top:106px;height:196px;z-index:3}
  .bnd-bridge svg.arch{position:absolute;inset:0}
  .bnd-ball{position:absolute;width:96px;height:96px;border-radius:50%;border:6px solid ${O};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${O};box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .bnd-ball.w{left:202px;top:0;background:#ffd23f}
  .bnd-ball.p1{left:40px;top:94px;background:#fffaf0}
  .bnd-ball.p2{left:364px;top:94px;background:#fffaf0;color:#3aa0e0}
  .bnd-ball.pop{animation:bnd-pop .5s}
  .bnd-scene{position:absolute;left:280px;right:20px;top:316px;height:250px;display:flex;align-items:flex-end;justify-content:center;gap:28px;z-index:3}
  .bnd-frames{display:flex;gap:18px;align-items:flex-end}
  .bnd-fr{display:grid;grid-template-columns:repeat(5,62px);grid-template-rows:repeat(2,62px);gap:5px;padding:8px;background:#b8743a;border:6px solid ${O};border-radius:18px;box-shadow:0 8px 0 rgba(0,0,0,.2)}
  .bnd-cell{background:#fffaf0;border-radius:10px;display:flex;align-items:center;justify-content:center;position:relative}
  .bnd-cell.slot{background:#ffe6ef;outline:4px dashed #ff3d7f;outline-offset:-5px}
  .bnd-cell.off{background:#d9cbb8}
  .bnd-cell .bnd-cv{width:58px;height:40px}
  .bnd-cell .k{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#ff3d7f}
  .bnd-cell.lit{background:#fff3a0;animation:bnd-pop .35s}
  .bnd-cv{display:block;overflow:visible}
  .bnd-cv.in{animation:bnd-pop .35s}
  .bnd-cupbox{position:relative;width:230px;height:240px;flex:none}
  .bnd-cupbox .under{position:absolute;left:16px;right:16px;bottom:6px;height:120px;display:flex;flex-wrap:wrap-reverse;justify-content:center;align-content:flex-start;gap:2px}
  .bnd-cupbox .under .bnd-cv{width:56px;height:36px}
  .bnd-cup{position:absolute;left:5px;bottom:0;width:220px;height:170px;transition:transform .8s cubic-bezier(.3,1.4,.5,1);z-index:2}
  .bnd-cup.up{transform:translate(70px,-170px) rotate(28deg)}
  .bnd-cup.away{transform:translate(500px,-420px) rotate(40deg);transition:none}
  .bnd-cup .q{position:absolute;left:0;right:0;top:46px;text-align:center;font-size:70px;font-weight:900;color:#ff3d7f;text-shadow:0 3px 0 #fff}
  .bnd-cupsvg{width:100%;height:100%;display:block}
  .bnd-fly{position:fixed;width:58px;height:40px;z-index:8;transition:transform .55s ease-in-out;pointer-events:none}
  .bnd-ans{position:absolute;left:300px;right:40px;bottom:22px;height:180px;display:flex;justify-content:center;gap:30px;z-index:4}
  .bnd-a{width:180px;height:170px;border-radius:36px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:110px;font-weight:900;color:${O};font-family:inherit;padding:0}
  .bnd-a:active{transform:translateY(5px)}
  .bnd-a.no{opacity:.35;filter:grayscale(1);transform:scale(.9);pointer-events:none}
  .bnd-a.yes{background:#c9f7b0;transform:scale(1.08)}
  .bnd-a.g-locked{opacity:.55}
  .bnd-a.guide{animation:bnd-glow 1s ease-in-out infinite;border-color:#ffbf00;background:#fff3c4}
  @keyframes bnd-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.9),0 8px 0 rgba(0,0,0,.2)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.2)}}
  .bnd-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:bnd-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes bnd-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes bnd-pop{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:none}}
  .bnd-capt{position:absolute;left:290px;right:30px;bottom:40px;text-align:center;z-index:6;pointer-events:none}
  .bnd-capt span{display:inline-block;background:#fffaf0;border:5px solid ${O};border-radius:30px;padding:6px 30px;font-size:64px;font-weight:900;color:${O};animation:bnd-pop .4s;box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .bnd-capt .hl{color:#ff3d7f}
  .bnd-ok{position:absolute;left:50%;margin-left:-70px;bottom:36px;transform:translateX(-50%);min-width:400px;height:140px;border-radius:70px;background:#7ed957;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:60px;z-index:7;animation:bnd-pop .5s}
  .bnd-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.55)}
  .bnd-end .big{font-size:170px;animation:bnd-pop .6s}.bnd-end .stars{font-size:110px;letter-spacing:10px}
  `;

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'bnd'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    let alive = true;
    const home = G.el('button', 'bnd-home', '🏠'); root.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const TOTAL = 10;
    const prog = G.el('div', 'bnd-prog'); root.appendChild(prog);
    const pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'bnd-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'bnd-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '🍬' : k === TOTAL - 1 ? '🌉' : ''; });
    // cây cầu tách số
    const bridge = G.el('div', 'bnd-bridge'); root.appendChild(bridge);
    bridge.innerHTML = `<svg class="arch" viewBox="0 0 500 196"><path d="M 88 150 Q 250 -10 412 150" fill="none" stroke="#ff9f43" stroke-width="22" stroke-linecap="round"/><path d="M 88 150 Q 250 -10 412 150" fill="none" stroke="${O}" stroke-width="5" stroke-dasharray="4 26" stroke-linecap="round"/>
      <path d="M 250 60 L 88 142 M 250 60 L 412 142" stroke="${O}" stroke-width="8" stroke-linecap="round"/></svg>`;
    const bW = G.el('div', 'bnd-ball w'), bP1 = G.el('div', 'bnd-ball p1'), bP2 = G.el('div', 'bnd-ball p2');
    bridge.append(bW, bP1, bP2);
    const setBalls = (w, a, b) => { [[bW, w], [bP1, a], [bP2, b]].forEach(([e, v]) => { if (e.textContent !== String(v)) { e.textContent = v; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } }); };
    const main = G.el('div'); root.appendChild(main);
    const say = async t => { if (alive) await G.say(t); };

    // ---- chống bấm bừa
    let unlockAt = 0, fastWarned = false, gateBusy = false;
    const lock = bs => bs.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = bs => { bs.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text, bs) { gateBusy = true; lock(bs); await G.askWait(text, bs); unlock(bs); gateBusy = false; }
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    function waitTap(bs, guided) {
      return new Promise(res => bs.forEach(b => b.onclick = async () => {
        if (!alive || gateBusy || b.disabled) return;
        if (b.classList.contains('no')) { if (guided) shake(b); return; }
        if (performance.now() - unlockAt < 600) {
          shake(b);
          if (!fastWarned) { fastWarned = true; gateBusy = true; lock(bs); await say(T.fast); unlock(bs); gateBusy = false; }
          return;
        }
        bs.forEach(x => x.onclick = null); res(+b.dataset.n);
      }));
    }
    function pointAt(b) {
      const h = G.el('div', 'bnd-hand', '👆'); root.appendChild(h);
      const r = b.getBoundingClientRect(), rr = root.getBoundingClientRect();
      h.style.left = (r.left - rr.left + r.width - 46) + 'px'; h.style.top = (r.top - rr.top + r.height / 2 - 10) + 'px';
      return h;
    }
    async function waitOk() {
      const b = G.el('button', 'bnd-ok', '👍'); root.appendChild(b);
      say(T.understood);
      await new Promise(r => b.onclick = () => { G.sfx('tap'); r(); });
      G.stop(); b.remove();
    }

    // ---- khung mười
    function frames(nFrames) {
      const box = G.el('div', 'bnd-frames'), cells = [];
      for (let f = 0; f < nFrames; f++) {
        const fr = G.el('div', 'bnd-fr'); box.appendChild(fr);
        for (let i = 0; i < 10; i++) { const c = G.el('div', 'bnd-cell'); fr.appendChild(c); cells.push(c); }
      }
      return { box, cells };
    }
    const putCandy = (cell, i, anim) => { cell.innerHTML = candy(i); if (anim) cell.firstChild.classList.add('in'); };
    // bay 1 viên kẹo từ ô -> chỗ khác (hiệu ứng)
    async function fly(fromEl, toEl, i) {
      const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
      const f = G.el('div', 'bnd-fly', candy(i)); f.style.left = (a.left + a.width / 2 - 29) + 'px'; f.style.top = (a.top + a.height / 2 - 20) + 'px';
      document.body.appendChild(f); void f.offsetWidth;
      f.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px)`;
      setTimeout(() => f.remove(), 560); await G.sleep(560);        // thoát bài giữa chừng thì G.sleep đứng im, kẹo vẫn phải được gỡ
    }

    // ---- dạy lại bằng khung mười (sai lần 1: đầy đủ; lần 2: ngắn)
    async function teach(p, S, brief) {
      const capt = G.el('div', 'bnd-capt'); root.appendChild(capt);
      const setCap = h => capt.innerHTML = '<span>' + h + '</span>';
      const cells = S.cells;
      // xoá kẹo trong khung, đánh dấu T ô
      cells.forEach((c, i) => { c.innerHTML = ''; c.className = 'bnd-cell' + (i < p.t ? ' slot' : ' off'); });
      if (brief) {
        for (let i = 0; i < p.v; i++) putCandy(cells[i], i);
        for (let k = 0; k < p.h; k++) { const c = cells[p.v + k]; c.classList.add('lit'); c.innerHTML = `<div class="k">${k + 1}</div>`; }
        setCap(`${p.t} = ${p.v} + <b class="hl">${p.h}</b>`);
        await say(T.gom(p.t, p.v, p.h));
        return capt;
      }
      await say(T.frame);
      setCap(`${p.t}`);
      await say(T.slots(p.t));
      if (!alive) return capt;
      await say(T.putOut(p.v));
      for (let i = 0; i < p.v && alive; i++) {
        putCandy(cells[i], i, true); G.sfx('tap');
        if (p.v <= 10) await say(N(i + 1)); else { await G.sleep(160); if (i === 9) await say(T.fullTen); }
      }
      if (p.v > 10) await say(N(p.v));
      if (!alive) return capt;
      setCap(`${p.t} = ${p.v} + <b class="hl">?</b>`);
      await say(T.countEmpty);
      for (let k = 0; k < p.h && alive; k++) {
        const c = cells[p.v + k]; c.classList.add('lit'); c.innerHTML = `<div class="k">${k + 1}</div>`; G.sfx('pop');
        await say(N(k + 1));
      }
      if (!alive) return capt;
      await say(T.empty(p.h));
      setCap(`${p.t} = ${p.v} + <b class="hl">${p.h}</b>`);
      await say(T.gom(p.t, p.v, p.h));
      return capt;
    }

    function choices(p) {
      const set = new Set([p.h]);
      for (const x of G.shuffle([p.h + 1, p.h - 1, p.h + 2, p.h - 2, p.v, p.t, p.h + 3])) { if (set.size >= 4) break; if (x >= 1 && x <= 20) set.add(x); }
      return G.shuffle([...set]);
    }

    async function question(i, p, type) {
      main.innerHTML = ''; setProg(i);
      setBalls(p.t, '', '');
      const scene = G.el('div', 'bnd-scene'); main.appendChild(scene);
      const S = frames(p.t > 10 ? 2 : 1); scene.appendChild(S.box);
      const cb = G.el('div', 'bnd-cupbox'); scene.appendChild(cb);
      const under = G.el('div', 'under'); cb.appendChild(under);
      const cupEl = G.el('div', 'bnd-cup away', cup() + '<div class="q">?</div>'); cb.appendChild(cupEl);
      cupEl.querySelector('.q').style.visibility = 'hidden';
      // 1) cho xem toàn bộ kẹo
      for (let k = 0; k < p.t; k++) putCandy(S.cells[k], k, true);
      G.sfx('pop');
      await say(T.have(p.t));
      if (!alive) return false;
      // 2) Quái Mây úp chén: kẹo cuối bay vào dưới chén
      const sayHide = say(T.hide);
      for (let k = p.t - 1; k >= p.v && alive; k--) {
        const tgt = G.el('div', null, candy(k)).firstChild; tgt.style.visibility = 'hidden'; under.appendChild(tgt);
        const from = S.cells[k]; from.innerHTML = '';
        await fly(from, tgt, k); tgt.style.visibility = '';
      }
      cupEl.classList.remove('away'); void cupEl.offsetWidth; cupEl.style.transition = 'transform .6s cubic-bezier(.4,1.6,.6,1)';
      G.sfx('pop');
      await G.sleep(650); cupEl.querySelector('.q').style.visibility = '';
      await sayHide;
      if (!alive) return false;
      setBalls(p.t, p.v, '?');
      // 3) hỏi
      const qt = type === 'A' ? T.qA(p.t, p.v) : T.qB(p.t, p.v);
      const box = G.el('div', 'bnd-ans'); main.appendChild(box);
      let nums = choices(p), btns = [];
      const make = () => { box.innerHTML = ''; btns = nums.map(n => { const b = G.el('button', 'bnd-a', String(n)); b.dataset.n = n; if (n === p.h) b.dataset.ok = '1'; box.appendChild(b); return b; }); };
      make();
      G.learn.q(qid(p));
      await ask(qt, btns);
      let wrong = 0, hand = null;
      while (alive) {
        const n = await waitTap(btns, wrong >= 2);
        if (!alive) return false;
        if (n === p.h) break;
        wrong++;
        lock(btns); gateBusy = true;
        btns.find(b => +b.dataset.n === n).classList.add('no');
        await G.retry();
        if (!alive) return false;
        box.style.visibility = 'hidden';
        const capt = await teach(p, S, wrong >= 2);
        if (!alive) return false;
        await G.sleep(800); capt.remove();
        // trả khung về như lúc hỏi
        S.cells.forEach((c, k) => { c.className = 'bnd-cell'; c.innerHTML = ''; if (k < p.v) putCandy(c, k); });
        const old = nums.join(); for (let t = 0; t < 8 && nums.join() === old; t++) nums = G.shuffle(nums);
        make(); box.style.visibility = '';
        if (wrong >= 2) {
          const right = btns.find(b => +b.dataset.n === p.h);
          btns.forEach(b => { if (b !== right) b.classList.add('no'); }); right.classList.add('guide');
          lock(btns); await say(T.tapThis(p.h)); unlock(btns);
          hand = pointAt(right); gateBusy = false;
        } else { gateBusy = false; await ask([T.askAgain, qt], btns); }
      }
      if (hand) hand.remove();
      if (!alive) return false;
      const right = btns.find(b => +b.dataset.n === p.h);
      btns.forEach(b => { b.onclick = null; b.classList.remove('guide'); if (b !== right) b.classList.add('no'); }); right.classList.add('yes');
      setBalls(p.t, p.v, p.h);
      const r = right.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
      await G.cheer();
      if (!alive) return false;
      // mở chén, kẹo về khung
      const sl = say(T.lift);
      cupEl.style.transition = ''; cupEl.classList.add('up'); cupEl.querySelector('.q').style.visibility = 'hidden';
      await G.sleep(800); await sl;
      if (!alive) return false;
      const us = [...under.children].reverse();
      for (let k = 0; k < us.length && alive; k++) { const c = S.cells[p.v + k]; await fly(us[k], c, p.v + k); us[k].style.visibility = 'hidden'; putCandy(c, p.v + k, true); c.classList.add('lit'); G.sfx('tap'); }
      await say(type === 'A' ? T.because(p.v, p.h, p.t) : T.because(p.h, p.v, p.t));
      if (wrong) { box.style.visibility = 'hidden'; await waitOk(); }
      return wrong === 0;
    }

    (async () => {
      setProg(0); setBalls('', '', '');
      await say(T.intro);
      const P = pools(), used = new Set();
      const pick = (pool, f) => { let c = pool.filter(p => !used.has(p.t + '_' + p.v) && (!f || f(p))); if (!c.length) c = pool; const p = c[Math.floor(Math.random() * c.length)]; used.add(p.t + '_' + p.v); return p; };
      let level = Math.min(2, Math.max(1, +(G.state.bondStart || 1))), streak = 0, good = 0, missL2 = 0;  // bondStart: chỉ để test
      for (let i = 0; i < TOTAL && alive; i++) {
        // cấp 1: nửa số câu là 10 (đúng bài cô dạy), còn lại 5..9
        const p = level === 1 ? pick(P.l1, i % 2 === 0 ? (q => q.t === 10) : (q => q.t < 10)) : pick(P.l2);
        const ok = await question(i, p, i % 2 === 0 ? 'A' : 'B');
        if (!alive) return;
        if (ok) { good++; streak++; } else { streak = 0; if (level === 2) missL2++; }
        if (level === 1 && streak >= 3 && i < TOTAL - 1) { level = 2; streak = 0; missL2 = 0; await say(T.levelUp); }
        else if (level === 2 && missL2 >= 2) { level = 1; missL2 = 0; await say(T.levelDown); }
      }
      if (!alive) return;
      setProg(TOTAL); main.innerHTML = '';
      const stars = good >= 8 ? 3 : good >= 5 ? 2 : 1;
      main.appendChild(G.el('div', 'bnd-end', `<div class="big">🌉🍬</div><div class="stars">${'⭐'.repeat(stars)}</div>`));
      G.sfx('win'); G.burst();
      await say([T.end, T.starsSay(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  // ---------- kho câu hỏi cho sổ học: một cặp (có t viên, ở ngoài v viên) = một câu, hỏi kiểu A hay B cũng là nó
  const qid = p => 'bond:' + p.t + '-' + p.v;
  // 1 dễ: tới 7, hoặc chỉ giấu một viên; 2 vừa: 8 tới 10, mười và mấy; 3 khó: 11 tới 20
  const lvOf = p => (p.t <= 7 || (p.t <= 10 && p.h === 1) ? 1 : p.t <= 10 || p.v === 10 || p.h === 1 ? 2 : 3);
  // nhiễu: đếm lệch một; lấy luôn số ở ngoài (tới 10) hoặc số lẻ của t (15 gồm 12 và mấy -> 5)
  function wrongs(p) {
    const near = (p.t + p.v) % 2 && p.h > 1 ? [p.h - 1, p.h + 1] : [p.h + 1, p.h - 1];
    const bait = p.t > 10 ? p.t - 10 : p.v;
    if (p.h >= 3 && (p.t * 2 + p.v) % 3 === 0) return [p.h - 1, bait < p.h - 1 ? bait : p.h - 2];   // để đáp án có lúc là số lớn nhất
    return [...new Set([near[0], bait, near[1], p.h + 2])].filter(x => x >= 1 && x !== p.h).slice(0, 2);
  }
  // hình thẻ: cầu tách số + kẹo ở ngoài (xếp hàng 5, không vẽ ô trống để khỏi lộ số bị giấu) + chén úp
  function cardShow(p) {
    const sized = (svg, css) => svg.replace(/ class="[^"]*"/, ` style="display:block;${css}"`);
    const ball = (x, y, txt, bg, col) => `<circle cx="${x}" cy="${y}" r="42" fill="${bg}" stroke="${O}" stroke-width="6"/><text x="${x}" y="${y + 17}" text-anchor="middle" font-size="48" font-weight="900" fill="${col}">${txt}</text>`;
    const bridge = `<svg viewBox="0 0 280 230" style="width:280px;height:230px;flex:none;font-family:inherit"><path d="M 140 50 L 50 178 M 140 50 L 230 178" stroke="${O}" stroke-width="8" stroke-linecap="round"/>
      ${ball(140, 50, p.t, '#ffd23f', O)}${ball(50, 178, p.v, '#fffaf0', O)}${ball(230, 178, '?', '#fffaf0', '#ff3d7f')}</svg>`;
    const w = p.v > 10 ? 46 : 54, h = Math.round(w * .66);
    let out = '';
    for (let i = 0; i < p.v; i++) out += sized(candy(i), `width:${w}px;height:${h}px;overflow:visible`);
    return `<div style="display:flex;align-items:center;justify-content:center;gap:24px;height:250px">${bridge}
      <div style="display:grid;grid-template-columns:repeat(${Math.min(5, p.v)},${w}px);gap:10px 4px">${out}</div>
      <div style="position:relative;width:180px;height:140px;flex:none">${sized(cup(), 'width:180px;height:140px')}<div style="position:absolute;left:0;right:0;top:36px;text-align:center;font-size:62px;line-height:1;font-weight:900;color:#ff3d7f">?</div></div></div>`;
  }
  G.learn.bank('bond', {
    items: () => { const P = pools(); return [...P.l1, ...P.l2].map(p => ({ id: qid(p), skill: 'so.tach', label: `${p.t} gồm ${p.v} và ${p.h}`, lv: lvOf(p) })); },
    card: id => {
      const [t, v] = id.split(':')[1].split('-').map(Number), p = { t, v, h: t - v };
      return {
        ask: [T.have(t), T.hide, T.qA(t, v)],
        show: cardShow(p),
        opts: [{ html: String(p.h), say: N(p.h), ok: true }, ...wrongs(p).map(n => ({ html: String(n), say: N(n) }))],
        why: [T.have(t), T.outside(v), T.because(v, p.h, t)],
        brief: [T.gom(t, v, p.h)],
      };
    },
  });

  function phrases() {
    const out = new Set(), P = pools();
    [...T.intro, T.hide, T.lift, T.levelUp, T.levelDown, T.frame, T.fullTen, T.countEmpty, T.askAgain, T.fast, T.understood, T.end].forEach(s => out.add(s));
    [1, 2, 3].forEach(n => out.add(T.starsSay(n)));
    for (const p of [...P.l1, ...P.l2]) {
      out.add(T.have(p.t)); out.add(T.qA(p.t, p.v)); out.add(T.qB(p.t, p.v));
      out.add(T.because(p.v, p.h, p.t)); out.add(T.because(p.h, p.v, p.t));
      out.add(T.slots(p.t)); out.add(T.putOut(p.v)); out.add(T.empty(p.h)); out.add(T.gom(p.t, p.v, p.h)); out.add(T.tapThis(p.h)); out.add(T.outside(p.v));
    }
    for (let i = 0; i <= 20; i++) out.add(N(i));
    return [...out];
  }

  G.registerLesson({ id: 'bond', title: 'Cầu Tách Số', icon: '🌉', chapter: 2, phrases, run });
})();


// ===== Chương 2: "Chữ Hoa Chữ Thường" (id: caps) — ghép cặp chữ hoa/thường, viết hoa tên riêng, tô chữ hoa =====
(function () {
  const G = window.G;
  const STOP = { stop: true };
  const P = 'B2cp';
  const FAST_MS = 600;
  const SPAM = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const SELF = 'Mình làm xong việc này đã!';

  const LOW = ['a', 'ă', 'â', 'b', 'đ', 'e', 'ê', 'm', 'o', 'ô', 'ơ', 'u', 'ư'];
  const POOL = [...LOW, 'd'];                         // d: bẫy cho Đ
  const NAME = { a: 'a', 'ă': 'á', 'â': 'ớ', b: 'bờ', d: 'dờ', 'đ': 'đờ', e: 'e', 'ê': 'ê', m: 'mờ', o: 'o', 'ô': 'ô', 'ơ': 'ơ', u: 'u', 'ư': 'ư' };
  const BASE = { 'ă': 'a', 'â': 'a', 'ê': 'e', 'ô': 'o', 'ơ': 'o', 'ư': 'u', 'đ': 'd' };
  const MK = { 'ă': 'mũ trăng khuyết', 'â': 'mũ nhọn', 'ê': 'mũ nhọn', 'ô': 'mũ nhọn', 'ơ': 'râu', 'ư': 'râu', 'đ': 'gạch ngang' };
  const FEAT = {
    a: 'Chữ a không đội mũ.', 'ă': 'Chữ á đội mũ trăng khuyết.', 'â': 'Chữ ớ đội mũ nhọn.',
    b: 'Chữ bờ có nét thẳng và cái bụng tròn.', d: 'Chữ dờ không có gạch ngang.', 'đ': 'Chữ đờ có gạch ngang.',
    e: 'Chữ e không đội mũ.', 'ê': 'Chữ ê đội mũ nhọn.', m: 'Chữ mờ có hai cái cầu nhỏ.',
    o: 'Chữ o tròn xoe, không có mũ, không có râu.', 'ô': 'Chữ ô đội mũ nhọn.', 'ơ': 'Chữ ơ có râu.',
    u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.',
  };
  // chữ hoa và chữ thường hay bị nhầm (cùng họ)
  const FAMS = [['a', 'ă', 'â'], ['e', 'ê'], ['o', 'ô', 'ơ'], ['u', 'ư'], ['đ', 'd', 'b'], ['b', 'd', 'm'], ['m', 'u', 'b']];
  const up = x => x.toLocaleUpperCase('vi');
  const hero = () => (G.state && G.state.heroName) || 'Bum';
  const friend = () => (G.state && G.state.friendName) || 'Miu';
  const T = {
    intro: 'Chữ Hoa Chữ Thường! Mỗi chữ có một bạn chữ hoa to, và một bạn chữ thường nhỏ.',
    howA: 'Con nhìn chữ hoa, rồi chạm chữ thường giống nó nhé.',
    qA: x => `Chữ ${NAME[x]} hoa đi với chữ thường nào?`,
    upper: x => `Đây là chữ ${NAME[x]} hoa.`,
    pair: x => MK[x] ? `Chữ ${NAME[x]} hoa có ${MK[x]}, nên chữ thường cũng có ${MK[x]}.` : `Chữ ${NAME[x]} hoa và chữ ${NAME[x]} thường cùng một tên.`,
    picked: y => `Con chọn chữ ${NAME[y]}.`,
    glowA: x => `Chữ ${NAME[x]} thường đang sáng. Con chạm vào nhé.`,
    howB: 'Tên riêng của người phải viết hoa chữ cái đầu.',
    qMe: 'Tên của con viết thế nào cho đúng?',
    qFr: f => `Tên bạn ${f} viết thế nào cho đúng?`,
    rule: 'Tên riêng viết hoa chữ cái đầu.',
    first: 'Chữ đầu tiên phải là chữ hoa.',
    only: 'Chỉ chữ đầu tiên viết hoa thôi.',
    glowB: 'Cách viết đang sáng là đúng. Con chạm vào nhé.',
    trace: 'Bây giờ con dùng ngón tay tô chữ hoa đầu tên con nhé.',
    traceMore: 'Con tô kín theo nét chấm nhé.',
    traceOk: 'Con viết chữ hoa đẹp quá!',
    end: 'Con biết chữ hoa, chữ thường rồi! Giỏi quá!',
  };
  const ROUNDS_A = 7;

  function phrases() {
    const out = [SELF, SPAM, T.intro, T.howA, T.howB, T.qMe, T.qFr(friend()), T.rule, T.first, T.only, T.glowB, T.trace, T.traceMore, T.traceOk, T.end];
    for (const x of LOW) out.push(T.qA(x), T.upper(x), T.pair(x), T.glowA(x));
    for (const y of POOL) out.push(T.picked(y), FEAT[y]);
    return [...new Set(out)];
  }

  const nameVariants = n => {
    const low = n.toLocaleLowerCase('vi'), right = up(n[0]) + low.slice(1);
    const odd = low.length > 1 ? low.slice(0, -1) + up(low.slice(-1)) : up(low) + up(low);
    return { right, all: [...new Set([right, low, odd])] };
  };

  // ---------- sổ học: 13 chữ ghép hoa/thường + 2 câu tên riêng (tên lấy từ G.state nên id không chứa tên)
  const qChu = x => 'caps:' + x, Q_ME = 'caps:ten-minh', Q_FR = 'caps:ten-ban';
  // mỗi chữ vài bộ nhiễu: cùng thân khác mũ/râu, cùng mũ/râu khác thân, dáng gần giống
  const NEAR = {
    a: ['ăâ', 'âo', 'ăe'], 'ă': ['aâ', 'âa'], 'â': ['aă', 'ăô', 'aê'], b: ['dđ', 'dm'], 'đ': ['db', 'da'],
    e: ['êa', 'êo'], 'ê': ['eô', 'eâ'], m: ['ub', 'uo', 'ưb'], o: ['ôơ', 'ơa', 'ôu'], 'ô': ['oơ', 'oâ', 'ơê'], 'ơ': ['oô', 'oư', 'ôư'],
    u: ['ưm', 'ưo'], 'ư': ['uơ', 'um'],
  };
  const cased = s => up(s) !== s.toLocaleLowerCase('vi');                   // tên toàn số, ký hiệu thì không có chữ hoa để hỏi
  const any = a => a[Math.floor(Math.random() * a.length)];
  const FF = 'font-family:Nunito,\'Baloo 2\',Arial,sans-serif;font-weight:900;color:#2b2140;line-height:1';
  G.learn.bank('caps', {
    items: () => [
      ...LOW.map(x => ({ id: qChu(x), skill: 'tv.hoa', label: `Chữ hoa ${up(x)}, chữ thường ${x}`, lv: x === 'đ' ? 3 : MK[x] ? 2 : 1 })),
      { id: Q_ME, skill: 'tv.hoa', label: 'Viết hoa chữ đầu tên của con', lv: 2, noCard: !cased(hero()) },
      { id: Q_FR, skill: 'tv.hoa', label: 'Viết hoa chữ đầu tên bạn', lv: 2, noCard: !cased(friend()) },
    ],
    card: id => {
      if (id === Q_ME || id === Q_FR) {
        const me = id === Q_ME, nm = me ? hero() : friend(), V = nameVariants(nm), size = nm.length > 5 ? 44 : 68;
        const face = s => `<span style="${FF};font-size:${size}px">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`;
        const two = /\s/.test(nm.trim());                                  // tên hai tiếng (Minh Anh): tiếng nào cũng viết hoa
        const right = two ? V.right.trim().split(/\s+/).map(s => up(s[0]) + s.slice(1)).join(' ') : V.right;
        const bad = two ? [nm.trim().toLocaleLowerCase('vi'), V.right] : V.all.filter(s => s !== right);
        if (nm.length > 1 && Math.random() < 0.5) bad.splice(1, 1, up(nm));  // lúc thì hoa chữ cuối, lúc thì hoa hết
        const opts = [...new Set(bad)].filter(s => s && s !== right);
        return {
          ask: me ? T.qMe : T.qFr(friend()),
          show: `<span style="font-size:170px;line-height:1.1">${me ? '🧒' : '👧'}</span>`,
          opts: [{ html: face(right), ok: true }, ...opts.map(s => ({ html: face(s) }))],
          why: two ? [T.howB] : [T.howB, T.first, T.only], brief: two ? [T.rule] : [T.first, T.only],
        };
      }
      const x = id.split(':')[1], face = c => `<span style="${FF};font-size:120px">${c}</span>`;
      return {
        ask: T.qA(x),
        show: `<div style="position:relative;width:210px;height:210px;margin-bottom:26px;box-sizing:border-box;border-radius:40px;background:#fffaf0;border:8px solid #2b2140;display:flex;align-items:center;justify-content:center"><span style="${FF};font-size:160px">${up(x)}</span>
          <span style="position:absolute;bottom:-28px;left:50%;transform:translateX(-50%);background:#ff7aa2;color:#fff;font:900 28px/38px Nunito,Arial,sans-serif;border:4px solid #2b2140;border-radius:18px;padding:0 14px">HOA</span></div>`,
        opts: [{ html: face(x), ok: true }, ...[...any(NEAR[x])].map(y => ({ html: face(y) }))],
        why: MK[x] ? [T.upper(x), T.pair(x)] : [T.upper(x), T.pair(x), FEAT[x]], brief: [T.pair(x)],
      };
    },
  });

  // chữ lớp đôi: chữ đủ (hồng) dưới, thân chữ (mực) đè lên -> mũ/râu/gạch hiện màu hồng
  const lt = (x) => { const b = BASE[x.toLowerCase()]; if (x === 'Đ') return `<span class="${P}-lt"><span class="pk" style="-webkit-text-stroke:4px #2b2140">Đ</span></span>`; if (!b) return `<span class="${P}-lt"><span class="bs0">${x}</span></span>`; const bb = x === x.toLowerCase() ? b : up(b); return `<span class="${P}-lt"><span class="pk">${x}</span><span class="bs">${bb}</span></span>`; };

  const CSS = `
.${P}-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#cdeeff 0%,#eaf8ff 58%,#ffe3a3 58.2%,#ffd06b 100%)}
.${P}-bg{position:absolute;inset:0;pointer-events:none;z-index:0}.${P}-bg svg{width:100%;height:100%;display:block}
.${P}-home{position:absolute;left:16px;top:14px;z-index:30;width:96px;height:96px;border-radius:50%;background:#fffaf0;font-size:48px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.${P}-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.9);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.${P}-prog span{font-size:34px;filter:grayscale(1) opacity(.35)}.${P}-prog span.on{filter:none}
.${P}-main{position:absolute;left:280px;right:230px;top:110px;bottom:40px;z-index:8;display:flex;flex-direction:column;align-items:center;gap:30px}
.${P}-big{width:250px;height:250px;border-radius:44px;background:#fffaf0;border:9px solid #2b2140;box-shadow:0 12px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;font-size:200px;position:relative}
.${P}-big::after{content:"HOA";position:absolute;bottom:-26px;left:50%;transform:translateX(-50%);background:#ff7aa2;color:#fff;font-size:30px;font-weight:900;border:4px solid #2b2140;border-radius:18px;padding:0 14px;line-height:40px}
.${P}-row{display:flex;gap:34px;justify-content:center}
.${P}-big.nohoa::after{display:none}
.${P}-opt{min-width:160px;height:180px;border-radius:34px;background:#fff6d6;border:8px solid #2b2140;box-shadow:0 9px 0 rgba(0,0,0,.2);font-size:130px;padding:0 16px;transition:transform .2s}
.${P}-opt.name{font-size:86px;min-width:200px;padding:0 22px;background:#e8f7ff}
.${P}-row:has(.name){gap:20px}
.${P}-opt.g-locked{opacity:.75;filter:saturate(.6)}
.${P}-opt.no{animation:g-shake .35s}
.${P}-opt.yes{background:#d6f7c4;animation:${P}-pop .6s}
.${P}-opt.hint{animation:${P}-glow .6s infinite alternate}
.${P}-opt.in{animation:${P}-in .5s ease-out}
@keyframes ${P}-in{from{transform:translateY(60px);opacity:0}to{transform:none;opacity:1}}
@keyframes ${P}-glow{from{box-shadow:0 0 0 6px #ffd23f,0 9px 0 rgba(0,0,0,.2)}to{box-shadow:0 0 0 18px #ffd23f,0 9px 0 rgba(0,0,0,.2)}}
@keyframes ${P}-pop{0%{transform:scale(.7)}70%{transform:scale(1.1)}100%{transform:none}}
.${P}-hand{position:absolute;z-index:26;font-size:96px;pointer-events:none;animation:${P}-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes ${P}-hand{from{transform:translateY(0)}to{transform:translateY(-24px)}}
.${P}-lt{position:relative;display:inline-block;line-height:1;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140}
.${P}-lt .pk{color:#ff3d7f;animation:${P}-mk .5s ease-in-out infinite alternate}
.${P}-lt .bs{position:absolute;left:0;top:0;color:#2b2140;-webkit-text-stroke:5px #2b2140}
@keyframes ${P}-mk{from{color:#ff3d7f}to{color:#ffb21f}}
.${P}-nm{font-family:"Nunito","Baloo 2",Arial,sans-serif;font-weight:900;line-height:1}
.${P}-nm .cap{color:#e8457a}
.${P}-ex{position:absolute;left:290px;right:240px;top:112px;z-index:25;background:#fffaf0;border:8px solid #2b2140;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.25);padding:14px 20px 18px;display:flex;justify-content:center;gap:40px;animation:${P}-pop .4s}
.${P}-ex .cell{display:flex;flex-direction:column;align-items:center;border-radius:30px;padding:6px 24px;border:6px solid transparent;opacity:.45;transition:all .2s}
.${P}-ex .cell.lit{opacity:1;border-color:#ffd23f;background:#fff6cc}
.${P}-ex .pr{display:flex;align-items:flex-end;gap:16px;font-size:180px}
.${P}-ex .pr .sm{font-size:150px}
.${P}-ex .cap2{font-size:56px;line-height:1}
.${P}-ex .nmrow{font-size:120px}
.${P}-tr{position:relative;width:460px;height:460px;border-radius:40px;background:#fffaf0;border:9px solid #2b2140;box-shadow:0 12px 0 rgba(0,0,0,.2);touch-action:none}
.${P}-tr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;border-radius:32px}
.${P}-tr.done{animation:${P}-pop .6s;background:#e9ffd9}
.${P}-namebar{font-size:90px;background:rgba(255,250,240,.9);border-radius:30px;padding:0 30px;border:6px solid #2b2140}
`;

  G.registerLesson({
    id: 'caps', title: 'Chữ Hoa Chữ Thường', icon: '🔠', chapter: 2, place: 'school',
    phrases,
    run(stage, api) {
      if (!document.getElementById(P + '-css')) { const s = document.createElement('style'); s.id = P + '-css'; s.textContent = CSS; document.head.appendChild(s); }
      stage.innerHTML = '';
      const root = G.el('div', P + '-root'); stage.appendChild(root);
      root.appendChild(G.el('div', P + '-bg', `<svg viewBox="0 0 1280 800" preserveAspectRatio="none">
        <rect x="300" y="60" width="0" height="0"/>
        <g font-size="70" font-weight="900" font-family="Arial" opacity=".16" fill="#2b2140"><text x="150" y="220">A</text><text x="1150" y="420">b</text><text x="120" y="420">Ê</text><text x="1170" y="600">ơ</text><text x="300" y="760">Đ</text><text x="1000" y="770">m</text></g>
      </svg>`));
      let dead = false;
      const home = G.el('button', P + '-home', '🏠'); root.appendChild(home);
      home.onclick = () => { dead = true; G.stop(); G.sfx('tap'); api.quit(); };
      const chk = () => { if (dead || !root.isConnected) throw STOP; };
      const say = async t => { chk(); await G.say(t); chk(); };
      const sleep = async ms => { chk(); await G.sleep(ms); chk(); };
      const NQ = ROUNDS_A + 3;
      const prog = G.el('div', P + '-prog'); for (let i = 0; i < NQ; i++) prog.appendChild(G.el('span', '', '🔠')); root.appendChild(prog);
      const setProg = k => [...prog.children].forEach((s, i) => s.classList.toggle('on', i < k));
      const main = G.el('div', P + '-main'); root.appendChild(main);

      let pending = null, openAt = 0, spamWarned = false, opts = [], hand = null, row = null;
      const lock = on => opts.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      const open = () => { lock(false); openAt = performance.now(); };
      const pick = () => new Promise(r => { pending = r; });
      const dropHand = () => { if (hand) { hand.remove(); hand = null; } opts.forEach(b => b.classList.remove('hint')); };
      function setOpts(list, cls, face) {
        row.innerHTML = '';
        opts = list.map(k => {
          const b = G.el('button', `${P}-opt in ${cls || ''}`, face ? face(k) : lt(k)); b.dataset.k = k;
          b.onclick = () => { if (b.disabled || !pending) return; G.sfx('tap'); const r = pending; pending = null; r(b); };
          row.appendChild(b); return b;
        });
      }
      async function reshuffle() {
        const order = opts.map(b => b.dataset.k).join();
        let sh; for (let k = 0; k < 6; k++) { sh = G.shuffle(opts); if (sh.map(b => b.dataset.k).join() !== order) break; }
        sh.forEach(b => { row.appendChild(b); b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); });
        G.sfx('pop'); await sleep(500);
      }
      function point(b) {
        dropHand(); b.classList.add('hint');
        hand = G.el('div', P + '-hand', '👆');
        const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
        hand.style.left = (br.left - rr.left + br.width / 2 - 40) + 'px'; hand.style.top = (br.bottom - rr.top - 50) + 'px';
        root.appendChild(hand);
      }
      // vòng hỏi chung: trả về true nếu đúng ngay lần đầu
      async function quiz(okKey, ask, teach, glowLine) {
        opts.forEach(b => { if (b.dataset.k === okKey) b.dataset.ok = '1'; });
        lock(true);
        await ask(); open();
        let wrong = 0, guided = false;
        for (;;) {
          const b = await pick(); chk();
          if (performance.now() - openAt < FAST_MS) {
            if (!spamWarned) { spamWarned = true; lock(true); await say(SPAM); }
            open(); continue;
          }
          if (b.dataset.k === okKey) {
            dropHand(); lock(true); b.classList.remove('g-locked'); b.classList.add('yes');
            await G.cheer(); chk();
            return wrong === 0;
          }
          b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
          if (guided) { G.sfx('wrong'); continue; }
          wrong++; wrongTotal++;
          lock(true);
          await G.retry(); chk();
          await teach(b.dataset.k, wrong >= 2);
          if (wrong >= 2) { guided = true; point(opts.find(x => x.dataset.k === okKey)); await say(glowLine); }
          else { await reshuffle(); await ask(); }
          open();
        }
      }
      // giảng: cặp hoa–thường đúng (dấu hồng) và chữ bé chọn
      async function teachA(x, y, short) {
        const ex = G.el('div', P + '-ex');
        const good = G.el('div', 'cell', `<div class="pr">${lt(up(x))}<span class="sm">${lt(x)}</span></div><div class="cap2">✅</div>`);
        const bad = G.el('div', 'cell', `<div class="pr"><span class="sm">${lt(y)}</span></div><div class="cap2">❌</div>`);
        if (!short) ex.appendChild(bad);
        ex.appendChild(good); root.appendChild(ex);
        if (!short) { bad.classList.add('lit'); await say([T.picked(y), FEAT[y]]); bad.classList.remove('lit'); }
        good.classList.add('lit');
        await say(short ? T.pair(x) : [T.upper(x), T.pair(x)]);
        await sleep(300); ex.remove();
      }
      const nameFace = s => `<span class="${P}-nm">${s}</span>`;
      async function teachB(right, y, short) {
        const ex = G.el('div', P + '-ex');
        const r = `<span class="cap">${right[0]}</span>${right.slice(1)}`;
        const good = G.el('div', 'cell', `<div class="${P}-nm nmrow">${r}</div><div class="cap2">✅</div>`);
        const bad = G.el('div', 'cell', `<div class="${P}-nm nmrow">${y}</div><div class="cap2">❌</div>`);
        if (!short) ex.appendChild(bad);
        ex.appendChild(good); root.appendChild(ex);
        if (!short) {
          bad.classList.add('lit');
          const lowFirst = y[0] !== right[0];
          await say(lowFirst ? T.first : T.only);
          bad.classList.remove('lit');
        }
        good.classList.add('lit'); await say(T.rule);
        await sleep(300); ex.remove();
      }

      // ---- tô chữ hoa: điểm kiểm tra lấy từ hình chữ, dung sai rộng
      async function traceLetter(L) {
        main.innerHTML = '';
        const nb = G.el('div', P + '-namebar ' + P + '-nm', `<span class="cap">${L}</span>${hero().slice(1)}`); main.appendChild(nb);
        const box = G.el('div', P + '-tr'); main.appendChild(box);
        const cv = document.createElement('canvas'); const S = 440; cv.width = S; cv.height = S; box.appendChild(cv);
        const ctx = cv.getContext('2d');
        const font = `900 390px "Nunito","Baloo 2",Arial,sans-serif`;
        const glyph = (c, fill) => { c.font = font; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const m = c.measureText(L); const h = (m.actualBoundingBoxAscent || 240) - (m.actualBoundingBoxDescent || 0); const y = S / 2 + h / 2; if (fill) c.fillText(L, S / 2, y); return y; };
        // điểm kiểm tra
        const off = document.createElement('canvas'); off.width = S; off.height = S; const oc = off.getContext('2d');
        oc.fillStyle = '#000'; glyph(oc, true);
        const data = oc.getImageData(0, 0, S, S).data, pts = [];
        for (let y = 10; y < S; y += 22) for (let x = 10; x < S; x += 22) if (data[(y * S + x) * 4 + 3] > 128) pts.push([x, y]);
        cv.dataset.pts = JSON.stringify(pts);
        const hit = new Array(pts.length).fill(false);
                const draw0 = () => {
          ctx.clearRect(0, 0, S, S);
          ctx.fillStyle = '#efe9ff'; glyph(ctx, true);
          dots();
        };
        // nét chấm: mỗi điểm kiểm tra là một chấm tím, tô qua thì thành chấm xanh
        const dots = () => { for (let i = 0; i < pts.length; i++) { ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], hit[i] ? 7 : 6, 0, Math.PI * 2); ctx.fillStyle = hit[i] ? '#3fbf3a' : '#8a6fd1'; ctx.fill(); } };
        draw0();
        let down = false, pid = null, last = null, finish,   // pid: ngón đang tô, ngón khác chạm vào thì bỏ qua
           lastMove = performance.now(), done = false;
        const fin = new Promise(r => { finish = r; });
        const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * S / r.width, (e.clientY - r.top) * S / r.height]; };
        const mark = ([x, y]) => { for (let i = 0; i < pts.length; i++) if (!hit[i]) { const dx = pts[i][0] - x, dy = pts[i][1] - y; if (dx * dx + dy * dy < 38 * 38) hit[i] = true; } };
        const cover = () => hit.filter(Boolean).length / Math.max(1, pts.length);
        cv.addEventListener('pointerdown', e => { if (done || down) return; down = true; pid = e.pointerId; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (er) {} mark(last); lastMove = performance.now(); });
        cv.addEventListener('pointermove', e => {
          if (!down || done || e.pointerId !== pid) return; const p = pos(e);
          ctx.strokeStyle = '#ff5c95'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
          const n = Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / 10); for (let k = 1; k <= n; k++) mark([last[0] + (p[0] - last[0]) * k / n, last[1] + (p[1] - last[1]) * k / n]);
          last = p; lastMove = performance.now(); dots();
          if (cover() >= 0.75) { done = true; finish(); }
        });
        const up_ = e => { if (e.pointerId === pid) down = false; };
        cv.addEventListener('pointerup', up_); cv.addEventListener('pointercancel', up_);
        await say(T.trace);
        // nhắc khi bé dừng lâu
        let nag = 0;
        while (!done) {
          await sleep(500);
          if (!done && !down && performance.now() - lastMove > 9000 && nag < 3) { nag++; lastMove = performance.now(); await say(T.traceMore); }
        }
        await fin;
        box.classList.add('done');
        ctx.fillStyle = '#ff5c95'; glyph(ctx, true);
        G.burst();
        G.learn.clear();                                  // tô chữ không phải câu hỏi, không ghi sổ
        await G.cheer(); chk();
        await say(T.traceOk);
      }

      let wrongTotal = 0, firstTry = 0, q = 0;
      (async () => {
        await say([SELF, T.intro, T.howA]);
        // ---- A: ghép chữ hoa – chữ thường
        const targets = G.shuffle(LOW.filter(x => x !== 'đ')).slice(0, ROUNDS_A - 1);
        targets.splice(3 + Math.floor(Math.random() * 3), 0, 'đ');    // luôn có câu bẫy Đ–d
        for (let r = 0; r < ROUNDS_A; r++) {
          const x = targets[r];
          const n = wrongTotal >= 4 ? 2 : r < 2 ? 2 : 3;
          const fam = FAMS.filter(f => f.includes(x)).flat().filter(c => c !== x);
          const ds = [...new Set([...G.shuffle(fam), ...G.shuffle(POOL)])].filter(c => c !== x).slice(0, n - 1);
          if (x === 'đ' && !ds.includes('d')) ds[0] = 'd';
          main.innerHTML = '';
          main.appendChild(G.el('div', P + '-big', lt(up(x))));
          row = G.el('div', P + '-row'); main.appendChild(row);
          setOpts(G.shuffle([x, ...ds]));
          await sleep(400);
          G.learn.q(qChu(x));
          if (await quiz(x, () => say(T.qA(x)), (y, short) => teachA(x, y, short), T.glowA(x))) firstTry++;
          setProg(++q); await sleep(700);
        }
        // ---- B: tên riêng viết hoa chữ cái đầu
        await say(T.howB);
        for (const [nm, qq, id] of [[hero(), T.qMe, Q_ME], [friend(), T.qFr(friend()), Q_FR]]) {
          const V = nameVariants(nm);
          main.innerHTML = '';
          main.appendChild(G.el('div', P + '-big', `<span style="font-size:150px">${nm === hero() ? '🧒' : '👧'}</span>`)).classList.add('nohoa');
          main.lastChild.style.cssText = 'width:200px;height:200px';
          row = G.el('div', P + '-row'); main.appendChild(row);
          setOpts(G.shuffle(V.all), 'name', nameFace);
          await sleep(400);
          G.learn.q(id);
          if (await quiz(V.right, () => say(qq), (y, short) => teachB(V.right, y, short), T.glowB)) firstTry++;
          setProg(++q); await sleep(700);
        }
        // ---- C: tô chữ hoa đầu tên
        await traceLetter(up(hero()[0]));
        setProg(++q);
        await sleep(600);
        main.innerHTML = '';
        G.sfx('win'); G.burst();
        await say(T.end);
        const ratio = firstTry / (ROUNDS_A + 2);
        api.done({ stars: ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1 });
      })().catch(e => { if (e !== STOP) console.error(e); });
    },
  });
})();


// ===== Bài "Khủng Long Ăn Số" (id 'compare') — so sánh nhiều hơn / ít hơn, lớn hơn / bé hơn, dấu > < = =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- câu đọc
  const T = {
    intro: ['Mình làm xong việc này đã!', 'Chào mừng con đến Đầm Khủng Long!', 'Bé khủng long đói bụng lắm.', 'Bé chỉ ăn phần nhiều hơn thôi.'],
    qPileBig: 'Phần nào nhiều hơn?',
    qPileSmall: 'Phần nào ít hơn?',
    qNumBig: 'Số nào lớn hơn?',
    qNumSmall: 'Số nào bé hơn?',
    qSign: 'Chọn dấu nào cho đúng?',
    numIntro: 'Bây giờ bé khủng long ăn số. Bé chọn số lớn hơn.',
    smallIntro: 'Bé khủng long no rồi. Giờ bé chỉ ăn phần ít hơn thôi.',
    signIntro: ['Bây giờ miệng khủng long là dấu so sánh!', 'Miệng khủng long luôn há về phía số lớn hơn.', 'Hai số bằng nhau thì dùng dấu bằng.'],
    mouthRule: 'Miệng khủng long luôn há về phía số lớn hơn.',
    equalRule: 'Hai số bằng nhau thì dùng dấu bằng.',
    yum: 'Ngon quá!',
    pairUp: 'Mình xếp thành từng cặp nhé.',
    countTop: 'Đếm hàng trên nào.',
    countBot: 'Đếm hàng dưới nào.',
    pairs: 'Ghép từng cặp một.',
    extra: k => 'Hàng này còn thừa ' + N(k) + '.',
    noExtra: 'Không thừa cái nào. Hai số bằng nhau.',
    more: (x, y) => cap(N(x)) + ' nhiều hơn ' + N(y) + '.',
    less: (x, y) => cap(N(x)) + ' ít hơn ' + N(y) + '.',
    gt: (x, y) => cap(N(x)) + ' lớn hơn ' + N(y) + '.',
    lt: (x, y) => cap(N(x)) + ' bé hơn ' + N(y) + '.',
    eq: x => cap(N(x)) + ' bằng ' + N(x) + '.',
    useGt: 'Dùng dấu lớn hơn.', useLt: 'Dùng dấu bé hơn.', useEq: 'Dùng dấu bằng.',
    tapPile: 'Con chạm vào phần này nhé.',
    tapNum: n => 'Con chạm vào số ' + N(n) + ' nhé.',
    tapGt: 'Con chạm vào dấu lớn hơn nhé.', tapLt: 'Con chạm vào dấu bé hơn nhé.', tapEq: 'Con chạm vào dấu bằng nhé.',
    askAgain: 'Con chọn lại nào.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    understood: 'Con hiểu rồi thì bấm nút này nhé.',
    end: 'Bé khủng long no căng bụng rồi! Cảm ơn con!',
    // lời giảng riêng cho thẻ ôn (quái cũ quay lại)
    whyPile: k => 'Con biết vì ghép từng cặp một, phần nhiều hơn còn thừa ' + N(k) + '.',
    whyBig: 'Con biết vì khi đếm, số nào đến sau thì lớn hơn.',
    whySmall: 'Con biết vì khi đếm, số nào đến trước thì bé hơn.',
    whyEq: 'Con biết vì hai bên là cùng một số.',
    starsSay: n => 'Con được ' + N(n) + ' sao!',
  };

  // ---------- dữ liệu (tập hữu hạn)
  function pools() {
    const pile = [], num10 = [], num20 = [], eq = [];
    for (let x = 2; x <= 10; x++) for (let y = 1; y < x; y++) { pile.push([x, y]); num10.push([x, y]); }
    for (let x = 11; x <= 20; x++) for (let y = x - 6; y < x; y++) num20.push([x, y]);
    for (let x = 3; x <= 20; x++) eq.push([x, x]);
    return { pile, num10, num20, eq };
  }
  const FOODS = ['🍎', '🍓', '🍌', '🥕', '🍪', '🍇', '🍉', '🥦'];

  // ---------- đồ hoạ
  const O = '#2b2140';
  // miệng khủng long: '>' há về bên trái, '<' há về bên phải, '=' ngậm (2 thanh)
  function chomper(sign, size = 120) {
    let s;
    if (sign === '=') {
      s = `<rect x="14" y="26" width="92" height="24" rx="12" fill="#6fcf5a" stroke="${O}" stroke-width="6"/>
           <rect x="14" y="70" width="92" height="24" rx="12" fill="#6fcf5a" stroke="${O}" stroke-width="6"/>
           <circle cx="92" cy="38" r="5" fill="${O}"/><circle cx="92" cy="82" r="5" fill="${O}"/>`;
    } else {
      const jaw = `<path d="M 14 14 L 110 54 L 104 66 L 8 30 Z" fill="#6fcf5a" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M 14 106 L 110 66 L 104 54 L 8 90 Z" fill="#4fae3c" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M 22 31 l 6 10 l 6 -6 Z M 42 39 l 6 10 l 6 -6 Z M 62 47 l 5 9 l 6 -5 Z M 22 89 l 6 -10 l 6 6 Z M 42 81 l 6 -10 l 6 6 Z M 62 73 l 5 -9 l 6 5 Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="86" cy="36" r="9" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="84" cy="36" r="4.5" fill="${O}"/>`;
      s = sign === '>' ? jaw : `<g transform="translate(120 0) scale(-1 1)">${jaw}</g>`;
    }
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}">${s}</svg>`;
  }
  // bé khủng long (tự vẽ). Lớp trên .cmp-dino: open (chờ ăn), wide (há to), shut (ngậm), chew (nhai), happy (mắt cười)
  // --fat: độ to của bụng (1 = bình thường)
  function babyDino() {
    const eye = x => `<ellipse cx="${x}" cy="40" rx="12" ry="13" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="${x + 1}" cy="43" r="7" fill="${O}"/><circle cx="${x - 2}" cy="39" r="2.6" fill="#fff"/>`;
    return `<svg viewBox="0 0 220 190" class="cmp-dsvg">
      <path class="cmp-tail" d="M 150 140 Q 200 140 212 104 Q 216 98 214 112 Q 206 162 150 164 Z" fill="#6fcf5a" stroke="${O}" stroke-width="5"/>
      <path d="M 78 172 Q 76 188 92 188 Q 104 188 102 172 Z M 118 172 Q 116 188 132 188 Q 146 188 142 172 Z" fill="#6fcf5a" stroke="${O}" stroke-width="4"/>
      <g class="cmp-tum">
        <ellipse cx="110" cy="138" rx="56" ry="42" fill="#6fcf5a" stroke="${O}" stroke-width="5"/>
        <ellipse cx="110" cy="146" rx="34" ry="28" fill="#fff3c4" stroke="${O}" stroke-width="4"/>
        <circle class="cmp-lump" cx="110" cy="112" r="15" fill="#ffe08a" stroke="${O}" stroke-width="3"/>
      </g>
      <path class="cmp-arm" d="M 62 122 Q 44 128 50 144 Q 60 150 70 138 Z" fill="#6fcf5a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path class="cmp-arm r" d="M 158 122 Q 176 128 170 144 Q 160 150 150 138 Z" fill="#6fcf5a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 84 76 L 80 112 H 140 L 136 76" fill="#6fcf5a" stroke="${O}" stroke-width="5"/><rect x="84" y="98" width="52" height="18" fill="#6fcf5a"/>
      <g class="cmp-hd">
        <g class="cmp-mouth">
          <path d="M 54 64 Q 56 114 110 114 Q 164 114 166 64 Z" fill="#5fbf4a" stroke="${O}" stroke-width="5" vector-effect="non-scaling-stroke"/>
          <path d="M 64 64 Q 68 102 110 102 Q 152 102 156 64 Z" fill="#9e2f3d"/>
          <path d="M 82 94 Q 92 80 110 86 Q 128 80 138 94 Q 126 102 110 102 Q 94 102 82 94 Z" fill="#ff8fa3"/>
        </g>
        <path d="M 70 66 l 8 13 l 8 -11 Z M 92 68 l 7 11 l 7 -11 Z M 114 68 l 7 11 l 7 -11 Z M 134 68 l 8 11 l 8 -13 Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M 92 12 l 8 -15 l 10 12 l 10 -12 l 8 15 Z" fill="#ffb03a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 52 66 C 46 26 80 10 110 10 C 142 10 174 26 168 66 Q 110 78 52 66 Z" fill="#6fcf5a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
        <g class="cmp-eo">${eye(86)}${eye(134)}</g>
        <path class="cmp-eh" d="M 74 44 Q 86 26 98 44 M 122 44 Q 134 26 146 44" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="103" cy="55" r="2.5" fill="${O}"/><circle cx="117" cy="55" r="2.5" fill="${O}"/>
        <ellipse class="cmp-ck" cx="62" cy="60" rx="10" ry="6" fill="#ff8fa3" opacity=".75"/><ellipse class="cmp-ck r" cx="158" cy="60" rx="10" ry="6" fill="#ff8fa3" opacity=".75"/>
      </g>
      <path class="cmp-drool" d="M 146 84 q 9 14 0 19 q -9 -5 0 -19 Z" fill="#9fe0ff" stroke="${O}" stroke-width="2.5"/>
    </svg>`;
  }

  // ---------- tiếng nhai / nuốt / ợ (WebAudio, không cần file)
  let ac = null;
  function eatSfx(kind) {
    if (G.MUTE) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime, out = ac.createGain(); out.connect(ac.destination);
      if (kind === 'crunch') {
        const n = Math.floor(ac.sampleRate * .11), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2) * (Math.random() < .35 ? 1 : .35);
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = buf; s.playbackRate.value = .85 + Math.random() * .4;
        f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .7; out.gain.value = .5; s.connect(f).connect(out); s.start(t);
        return;
      }
      const o = ac.createOscillator(), len = kind === 'gulp' ? .24 : .42;
      if (kind === 'gulp') { o.type = 'sine'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(110, t + .13); o.frequency.exponentialRampToValueAtTime(230, t + len); }
      else { o.type = 'sawtooth'; for (let i = 0; i <= 8; i++) o.frequency.linearRampToValueAtTime(i % 2 ? 105 : 78, t + i * len / 8); }
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = kind === 'gulp' ? 1200 : 480;
      out.gain.setValueAtTime(.001, t); out.gain.linearRampToValueAtTime(.24, t + .03); out.gain.exponentialRampToValueAtTime(.001, t + len);
      o.connect(f).connect(out); o.start(t); o.stop(t + len + .02);
    } catch (e) {}
  }
  // vết cắn: phần còn lại sau khi mất `cut` (0..1) tính từ trên xuống, mép lượn hình răng
  function biteClip(cut) {
    const p = []; for (let x = 0; x <= 100; x += 4) p.push(`${x}% ${(cut * 100 + 9 * Math.abs(Math.sin(x / 100 * Math.PI * 3))).toFixed(1)}%`);
    return `polygon(${p.join(',')},100% 100%,0% 100%)`;
  }

  const CSS = `
  .cmp{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#8fdcff 0%,#c9f0ff 46%,#9be27a 46%,#6fcf5a 100%)}
  .cmp:before{content:"";position:absolute;left:0;right:0;top:44%;height:60px;background:radial-gradient(ellipse at 30% 100%,#5fc23e 0 40%,transparent 41%),radial-gradient(ellipse at 75% 100%,#5fc23e 0 35%,transparent 36%)}
  .cmp-pond{position:absolute;left:34%;right:20%;bottom:-40px;height:150px;border-radius:50%;background:#6cc8ef;border:6px solid #4aa8d6;opacity:.7}
  .cmp-home{position:absolute;left:14px;top:14px;width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;border:0;box-shadow:0 6px 0 rgba(0,0,0,.18);z-index:9}
  .cmp-prog{position:absolute;left:124px;right:250px;top:22px;height:76px;display:flex;gap:8px;justify-content:center;align-items:center;background:rgba(255,250,240,.88);border-radius:40px;z-index:5}
  .cmp-pi{width:50px;height:50px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:28px;border:4px solid #fff}
  .cmp-pi.done{background:#fff3c4;border-color:#ffd23f}.cmp-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .cmp-dino{position:absolute;left:540px;top:108px;width:220px;height:190px;z-index:4;--fat:1;transform-origin:50% 100%;transition:transform .32s cubic-bezier(.3,1.5,.5,1);pointer-events:none}
  .cmp-dsvg{width:100%;height:100%;overflow:visible}
  .cmp-dsvg>*,.cmp-hd *{transform-box:view-box}
  .cmp-mouth{transform-origin:110px 64px;transform:scaleY(.62);transition:transform .09s}
  .cmp-hd{transform-origin:110px 80px;transition:transform .09s}
  .cmp-tum{transform-origin:110px 176px;transform:scale(var(--fat),calc(1 + (var(--fat) - 1)*.55));transition:transform .25s cubic-bezier(.3,1.8,.5,1)}
  .cmp-arm{transform-origin:70px 126px}.cmp-arm.r{transform-origin:150px 126px}
  .cmp-tail{transform-origin:150px 152px;animation:cmp-wag 1.1s ease-in-out infinite alternate}
  .cmp-eh,.cmp-lump,.cmp-drool{opacity:0}
  .cmp-ck{transform-origin:62px 60px}.cmp-ck.r{transform-origin:158px 60px}
  .cmp-dino.open .cmp-mouth{animation:cmp-hungry .8s ease-in-out infinite alternate}
  .cmp-dino.open .cmp-drool{animation:cmp-drool 1.6s ease-in infinite}
  .cmp-dino.wide .cmp-mouth{animation:none;transform:scaleY(1.55)}.cmp-dino.wide .cmp-hd{transform:translateY(-12px)}
  .cmp-dino.shut .cmp-mouth{animation:none;transform:scaleY(.3)}.cmp-dino.shut .cmp-hd{transform:translateY(16px)}.cmp-dino.chew .cmp-hd{transform:translateY(12px)}
  .cmp-dino.happy .cmp-eo{opacity:0}.cmp-dino.happy .cmp-eh{opacity:1}
  .cmp-dino.happy .cmp-arm{animation:cmp-pat .24s ease-in-out infinite alternate}.cmp-dino.happy .cmp-arm.r{animation-name:cmp-patr}
  .cmp-dino.chew .cmp-mouth{animation:cmp-chew .2s ease-in-out infinite alternate}
  .cmp-dino.chew .cmp-ck{animation:cmp-puff .4s ease-in-out infinite alternate}.cmp-dino.chew .cmp-ck.r{animation-delay:-.4s}
  .cmp-dino.gulp .cmp-lump{animation:cmp-lump .42s ease-in}
  .cmp-dino.dance .cmp-dsvg{animation:cmp-dance .5s ease-in-out infinite}
  .cmp-dino.sad .cmp-dsvg{animation:cmp-nope .3s ease-in-out 3}
  .cmp-dsvg{transform-origin:50% 100%}
  @keyframes cmp-wag{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
  @keyframes cmp-hungry{from{transform:scaleY(.75)}to{transform:scaleY(1.1)}}
  @keyframes cmp-drool{0%,20%{opacity:0;transform:translateY(-4px)}40%{opacity:1}100%{opacity:0;transform:translateY(46px)}}
  @keyframes cmp-chew{from{transform:scaleY(.3) translateX(-4px)}to{transform:scaleY(.55) translateX(4px)}}
  @keyframes cmp-puff{from{transform:scale(1)}to{transform:scale(2,2.4)}}
  @keyframes cmp-lump{0%{opacity:1;transform:translateY(-14px)}80%{opacity:1}100%{opacity:0;transform:translateY(34px)}}
  @keyframes cmp-pat{from{transform:rotate(0)}to{transform:rotate(-26deg)}}@keyframes cmp-patr{from{transform:rotate(0)}to{transform:rotate(26deg)}}
  @keyframes cmp-dance{0%,100%{transform:rotate(-5deg)}25%,75%{transform:translateY(-12px) scale(.98,1.04)}50%{transform:rotate(5deg)}}
  @keyframes cmp-nope{0%,100%{transform:none}25%{transform:translateX(-12px) rotate(-4deg)}75%{transform:translateX(12px) rotate(4deg)}}
  .cmp-fly{position:absolute;left:0;top:0;z-index:5;font-size:48px;line-height:56px;pointer-events:none;will-change:transform}
  .cmp-cookie{position:absolute;left:0;top:0;width:150px;height:150px;border-radius:50%;z-index:5;pointer-events:none;box-sizing:border-box;border:6px solid ${O};background:radial-gradient(circle at 22% 30%,#8a5a33 0 7px,transparent 8px),radial-gradient(circle at 78% 24%,#8a5a33 0 6px,transparent 7px),radial-gradient(circle at 82% 72%,#8a5a33 0 7px,transparent 8px),radial-gradient(circle at 20% 76%,#8a5a33 0 6px,transparent 7px),#f3c47c;display:flex;align-items:center;justify-content:center;font-size:92px;font-weight:900;color:${O};transition:transform .4s cubic-bezier(.4,0,.4,1)}
  .cmp-crumb{position:absolute;left:0;top:0;z-index:6;border-radius:40% 60% 50% 50%;border:2px solid ${O};pointer-events:none;box-sizing:border-box}
  .cmp-puffb{position:absolute;z-index:7;pointer-events:none;font-size:64px;font-weight:900;color:#e8457a;-webkit-text-stroke:8px #fff;paint-order:stroke fill}
  .cmp-card.fed{opacity:.45;transform:scale(.94)}
  .cmp-slot{transition:transform .25s}
  .cmp-slot.snap svg{animation:cmp-snap .32s ease-in-out 3}
  .cmp-slot.snapeq svg{animation:cmp-dance .5s ease-in-out 2}
  @keyframes cmp-snap{0%,100%{transform:none}50%{transform:scale(1.18,.5)}}
  .cmp-card.nib{animation:cmp-nib .32s ease-in-out 3}
  @keyframes cmp-nib{0%,100%{transform:none}50%{transform:rotate(3deg) scale(.95)}}
  .cmp-row{position:absolute;left:280px;right:40px;top:318px;height:300px;display:flex;justify-content:center;align-items:center;gap:30px;z-index:3}
  .cmp-card{width:330px;height:290px;border-radius:40px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px;position:relative;transition:transform .5s,opacity .5s,filter .3s;font-family:inherit;color:${O}}
  .cmp-card:active{transform:translateY(5px)}
  .cmp-items{display:grid;grid-template-columns:repeat(5,56px);gap:4px;justify-content:center;min-height:120px;align-content:center}
  .cmp-items span{font-size:48px;line-height:56px;text-align:center}
  .cmp-card .lbl{font-size:64px;font-weight:900;line-height:1}
  .cmp-card .big{font-size:170px;font-weight:900;line-height:1}
  .cmp-card.no{opacity:.35;filter:grayscale(1);transform:scale(.9);pointer-events:none}
  .cmp-card.guide,.cmp-sb.guide{animation:cmp-glow 1s ease-in-out infinite;border-color:#ffbf00;background:#fff3c4}
  @keyframes cmp-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.9),0 8px 0 rgba(0,0,0,.2)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.2)}}
  .cmp-card.g-locked,.cmp-sb.g-locked{opacity:.55}
  .cmp-slot{width:170px;height:170px;border-radius:30px;border:6px dashed ${O};background:rgba(255,250,240,.7);display:flex;align-items:center;justify-content:center;font-size:110px;font-weight:900;color:#3aa0e0}
  .cmp-slot.fill{border-style:solid;background:#c9f7b0;animation:cmp-pop .5s}
  .cmp-signs{position:absolute;left:300px;right:60px;bottom:26px;height:170px;display:flex;justify-content:center;gap:40px;z-index:3}
  .cmp-sb{width:200px;height:160px;border-radius:36px;background:#fffaf0;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;padding:0}
  .cmp-sb.no{opacity:.35;filter:grayscale(1);transform:scale(.9);pointer-events:none}
  .cmp-sb.yes{background:#c9f7b0;transform:scale(1.08)}
  .cmp-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:cmp-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes cmp-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  @keyframes cmp-pop{0%{transform:scale(.3)}70%{transform:scale(1.1)}100%{transform:none}}
  .cmp-teach{position:absolute;left:290px;right:24px;top:316px;height:330px;background:rgba(255,250,240,.96);border:6px solid ${O};border-radius:40px;z-index:6;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:0;padding:10px 16px;animation:cmp-pop .4s}
  .cmp-tr{display:flex;align-items:center;height:76px}
  .cmp-tr .nm{width:80px;flex:none;font-size:60px;font-weight:900;text-align:center;color:${O}}
  .cmp-tr.a .nm{color:#e8457a}.cmp-tr.b .nm{color:#2f8fd0}
  .cmp-cells{display:flex;gap:5px}
  .cmp-c{width:34px;height:62px;display:flex;align-items:center;justify-content:center;font-size:30px;position:relative;flex:none}
  .cmp-c.gap{margin-left:16px}
  .cmp-dot{width:30px;height:30px;border-radius:50%;border:4px solid ${O};visibility:hidden}
  .cmp-tr.a .cmp-dot{background:#ff7aa2}.cmp-tr.b .cmp-dot{background:#3aa0e0}
  .cmp-c .it{visibility:hidden}
  .cmp-c.on .cmp-dot,.cmp-c.on .it{visibility:visible;animation:cmp-pop .3s}
  .cmp-c .k{position:absolute;top:-8px;left:50%;transform:translateX(-50%);font-size:16px;font-weight:900;color:${O}}
  .cmp-teach.wide .cmp-c{width:62px;font-size:52px;height:74px}.cmp-teach.wide .cmp-lk .cmp-c{height:46px}.cmp-teach.wide .cmp-dot{width:50px;height:50px}.cmp-teach.wide .cmp-tr{height:84px}.cmp-teach.wide .cmp-c .k{top:-14px;font-size:20px}
  .cmp-c.left{animation:cmp-glow2 .9s ease-in-out infinite;border-radius:14px;background:#ffe36e}
  @keyframes cmp-glow2{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}
  .cmp-lk{height:46px}
  .cmp-lk .cmp-c{height:46px}
  .cmp-bar{width:8px;height:0;background:#ffbf00;border-radius:4px;border:2px solid ${O};transition:height .15s;opacity:0}
  .cmp-bar.on{height:44px;opacity:1}
  .cmp-capt{position:absolute;left:290px;right:24px;top:656px;text-align:center;z-index:6;pointer-events:none}
  .cmp-capt span{display:inline-block;background:#fffaf0;border:5px solid ${O};border-radius:30px;padding:4px 28px;font-size:60px;font-weight:900;color:${O};animation:cmp-pop .4s;box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .cmp-capt svg{vertical-align:middle}
  .cmp-ok{position:absolute;left:50%;margin-left:-70px;bottom:40px;transform:translateX(-50%);min-width:400px;height:140px;border-radius:70px;background:#7ed957;border:6px solid ${O};box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:50px;font-weight:900;z-index:7;animation:cmp-pop .5s;color:${O}}
  .cmp-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.55)}
  .cmp-end .cmp-dino{position:relative;left:auto;top:auto;width:380px;height:328px}.cmp-end .stars{font-size:110px;letter-spacing:10px}
  .cmp-demo{position:absolute;left:290px;right:40px;top:330px;display:flex;justify-content:center;align-items:center;gap:30px;z-index:3;font-size:150px;font-weight:900;color:${O}}
  `;

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'cmp'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    root.appendChild(G.el('div', 'cmp-pond'));
    let alive = true;
    const home = G.el('button', 'cmp-home', '🏠'); root.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const TOTAL = 10;
    const prog = G.el('div', 'cmp-prog'); root.appendChild(prog);
    const pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'cmp-pi'); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'cmp-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); p.textContent = k < i ? '⭐' : k === i ? '🦖' : k === TOTAL - 1 ? '🏁' : ''; });
    const dino = G.el('div', 'cmp-dino', babyDino()); root.appendChild(dino);
    const main = G.el('div', null); root.appendChild(main);
    const say = async t => { if (alive) await G.say(t); };

    // ---- chống bấm bừa
    let unlockAt = 0, fastWarned = false, gateBusy = false;
    const lock = bs => bs.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = bs => { bs.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text, bs) { gateBusy = true; lock(bs); await G.askWait(text, bs); unlock(bs); gateBusy = false; }
    function waitTap(bs, guided) {
      return new Promise(res => bs.forEach(b => b.onclick = async () => {
        if (!alive || gateBusy || b.disabled) return;
        if (b.classList.contains('no')) { if (guided) shake(b); return; }
        if (performance.now() - unlockAt < 600) {
          shake(b);
          if (!fastWarned) { fastWarned = true; gateBusy = true; lock(bs); await say(T.fast); unlock(bs); gateBusy = false; }
          return;
        }
        bs.forEach(x => x.onclick = null); res(b);
      }));
    }
    const shake = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    function pointAt(b) {
      const h = G.el('div', 'cmp-hand', '👆'); root.appendChild(h);
      const r = b.getBoundingClientRect(), rr = root.getBoundingClientRect();
      h.style.left = (r.left - rr.left + r.width / 2 - 40) + 'px'; h.style.top = (r.top - rr.top + r.height - 70) + 'px';
      return h;
    }
    async function waitOk() {
      const b = G.el('button', 'cmp-ok', '👍'); root.appendChild(b);
      say(T.understood);
      await new Promise(r => b.onclick = () => { G.sfx('tap'); r(); });
      G.stop(); b.remove();
    }

    // ---- cảnh ăn
    let meals = 0;
    const DINO = ['open', 'wide', 'shut', 'chew', 'happy', 'gulp', 'dance', 'sad'];
    const face = (...cs) => { DINO.forEach(c => dino.classList.toggle(c, cs.includes(c))); };
    const setFat = extra => dino.style.setProperty('--fat', Math.min(1.5, 1 + meals * .045 + extra).toFixed(3));
    const at = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return [r.left - o.left + r.width * fx, r.top - o.top + r.height * fy]; };
    const mouthAt = () => at(dino.querySelector('.cmp-mouth'), .5, .4);
    const fx = (el, kf, ms, o = {}) => { const a = el.animate(kf, { duration: G.MUTE ? 50 : ms, fill: 'forwards', ...o }); return a; };
    function crumbs(x, y, cols, n = 5) {
      for (let i = 0; i < n; i++) {
        const c = G.el('div', 'cmp-crumb'), s = 9 + Math.random() * 13; c.style.width = c.style.height = s + 'px'; c.style.background = cols[i % cols.length]; root.appendChild(c);
        const dx = (Math.random() * 2 - 1) * 130, up = 8 + Math.random() * 36, rot = Math.random() * 500 - 250;
        fx(c, [{ transform: `translate(${x}px,${y}px)`, easing: 'ease-out' }, { transform: `translate(${x + dx * .55}px,${y - up}px) rotate(${rot / 2}deg)`, offset: .35, easing: 'ease-in' },
          { transform: `translate(${x + dx}px,${y + 150}px) rotate(${rot}deg)`, opacity: 1, offset: .85 }, { transform: `translate(${x + dx}px,${y + 165}px) rotate(${rot}deg)`, opacity: 0 }], 650 + Math.random() * 200).onfinish = () => c.remove();
      }
    }
    function puff(txt, x, y, ms = 1000) {
      const p = G.el('div', 'cmp-puffb', txt); p.style.left = x + 'px'; p.style.top = y + 'px'; root.appendChild(p);
      fx(p, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.15) rotate(-6deg)', opacity: 1, offset: .25 }, { transform: 'translateY(-30px) rotate(4deg)', opacity: 1, offset: .75 }, { transform: 'translateY(-60px)', opacity: 0 }], ms).onfinish = () => p.remove();
    }
    // một miếng cắn: ngậm "rộp" rồi há ra
    function bite(cols, again = true) {
      const [x, y] = mouthAt(); face('shut'); eatSfx('crunch'); crumbs(x, y, cols);
      fx(dino.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.07,.9)' }, { transform: 'none' }], 150, { fill: 'none' });
      if (again) setTimeout(() => { if (alive && dino.classList.contains('shut')) face('wide'); }, G.MUTE ? 10 : 85);
    }
    async function swallow(burp) {
      face('chew', 'happy'); await G.sleep(480); if (!alive) return;
      meals++; face('shut', 'happy', 'gulp'); eatSfx('gulp'); await G.sleep(330); if (!alive) return;
      setFat(.2); await G.sleep(160); if (!alive) return; setFat(0);
      const [x, y] = mouthAt();
      if (burp) { face('wide', 'happy'); eatSfx('burp'); puff('Ợ!', x + 90, y - 70); puff('💨', x + 150, y - 10, 1200); await G.sleep(480); if (!alive) return; }
      else { puff('💚', x - 150, y - 60); puff('💚', x + 100, y - 90, 1200); }
      dino.style.transform = ''; face('happy', 'dance');
      await say(T.yum);
    }
    const lean = (card, y, k) => { const [cx] = at(card); dino.style.transform = `translate(${((cx - 650) * .6).toFixed(0)}px,${y}px) scale(${k})`; };
    const FCOL = { '🍎': ['#ff5a5a', '#fff3d6'], '🍓': ['#ff4d6d', '#ffd23f'], '🍌': ['#ffe45c', '#fff6c9'], '🥕': ['#ff9a3d', '#7ed957'], '🍪': ['#d99a55', '#7a4a28'], '🍇': ['#a16bdc', '#d9b8ff'], '🍉': ['#ff5a6e', '#5fc23e'], '🥦': ['#5fbf4a', '#bff0a0'] };
    // đống đồ ăn: từng miếng bay vào miệng, mỗi miếng một lần cắn
    async function eatPile(card, food, burp) {
      G.sfx('tap'); face('wide'); lean(card, 50, 1.25); await G.sleep(340); if (!alive) return;
      const [mx, my] = mouthAt(), its = [...card.querySelectorAll('.cmp-items span')], gap = Math.max(150, Math.min(260, 1700 / its.length)), T0 = 360;
      for (const s of its) {
        if (!alive) return;
        const [x, y] = at(s, 0, 0), w = s.offsetWidth / 2, f = G.el('div', 'cmp-fly', food); f.style.width = s.offsetWidth + 'px'; f.style.textAlign = 'center'; root.appendChild(f); s.style.visibility = 'hidden';
        const ex = mx - w, ey = my - 28;
        fx(f, [{ transform: `translate(${x}px,${y}px)`, easing: 'ease-out' }, { transform: `translate(${(x + ex) / 2}px,${Math.min(y, ey) - 40}px) scale(1.35) rotate(140deg)`, offset: .55, easing: 'ease-in' }, { transform: `translate(${ex}px,${ey}px) scale(.7) rotate(300deg)` }], T0)
          .onfinish = () => { f.remove(); if (alive) { bite(FCOL[food] || ['#ffd23f']); meals += .02; setFat(0); } };
        await G.sleep(gap);
      }
      await G.sleep(T0 + 60); if (!alive) return;
      card.classList.add('fed'); await swallow(burp);
    }
    // số: thành chiếc bánh quy in số, khủng long cầm và gặm từ trên xuống
    async function eatNumber(card, n, burp) {
      G.sfx('tap'); const [cx, cy] = at(card), ck = G.el('div', 'cmp-cookie', String(n)), COL = ['#f3c47c', '#8a5a33', '#ffe0a8'];
      const put = (x, y, k = 1) => { ck.style.transform = `translate(${x - 75}px,${y - 75}px) scale(${k})`; };
      put(cx, cy, 1.25); root.appendChild(ck); card.firstElementChild.style.visibility = 'hidden'; card.classList.add('fed');
      face('wide'); lean(card, 95, 1.35); await G.sleep(380); if (!alive) return;
      const [mx, my] = mouthAt(); put(mx, my + 72); await G.sleep(430); if (!alive) return;
      ck.style.transitionDuration = '.12s';
      for (let i = 1; i <= 3; i++) {
        ck.style.clipPath = biteClip(i * .23); bite(COL); await G.sleep(150); if (!alive) return;
        put(mx, my + 72 - i * 30); await G.sleep(170); if (!alive) return;
      }
      put(mx, my, .3); await G.sleep(110); ck.remove(); if (!alive) return;
      bite(COL, false); await G.sleep(110); if (!alive) return;
      await swallow(burp);
      card.firstElementChild.style.visibility = '';   // hiện lại số để bé nhìn khi nghe câu so sánh
    }

    // ---- minh hoạ ghép cặp 1-1
    // q: {a, b, food} ; hàng trên = a (thẻ trái), hàng dưới = b (thẻ phải)
    async function pairTeach(q, brief) {
      const box = G.el('div', 'cmp-teach'); root.appendChild(box);
      if (Math.max(q.a, q.b) <= 10) box.classList.add('wide');
      const capt = G.el('div', 'cmp-capt'); root.appendChild(capt);
      const setCap = h => capt.innerHTML = '<span>' + h + '</span>';
      const cols = Math.max(q.a, q.b, 1);
      const mkRow = (cls, n) => {
        const r = G.el('div', 'cmp-tr ' + cls), nm = G.el('div', 'nm', brief ? String(n) : ''), cs = G.el('div', 'cmp-cells');
        r.appendChild(nm); r.appendChild(cs);
        const cells = [];
        for (let i = 0; i < cols; i++) {
          const c = G.el('div', 'cmp-c' + (i === 10 ? ' gap' : ''), q.food ? `<span class="it">${q.food}</span>` : '<div class="cmp-dot"></div>');
          if (i >= n) c.style.visibility = 'hidden';
          cs.appendChild(c); cells.push(c);
        }
        return { r, nm, cells: cells.slice(0, n) };
      };
      const A = mkRow('a', q.a);
      const lk = G.el('div', 'cmp-tr cmp-lk'); lk.appendChild(G.el('div', 'nm'));
      const lcs = G.el('div', 'cmp-cells'); lk.appendChild(lcs);
      const bars = [];
      for (let i = 0; i < cols; i++) { const c = G.el('div', 'cmp-c' + (i === 10 ? ' gap' : '')); const b = G.el('div', 'cmp-bar'); c.appendChild(b); lcs.appendChild(c); bars.push(b); }
      const B = mkRow('b', q.b);
      box.appendChild(A.r); box.appendChild(lk); box.appendChild(B.r);
      const m = Math.min(q.a, q.b), big = Math.max(q.a, q.b), small = m;
      const word = q.food ? 'more' : 'gt';
      if (brief) {
        A.cells.forEach(c => c.classList.add('on')); B.cells.forEach(c => c.classList.add('on'));
        for (let i = 0; i < m; i++) bars[i].classList.add('on');
        const longer = q.a > q.b ? A : q.b > q.a ? B : null;
        if (longer) longer.cells.slice(m).forEach(c => c.classList.add('left'));
      } else {
        await say(T.pairUp);
        // đếm hàng trên rồi hàng dưới
        for (const [R, n, line] of [[A, q.a, T.countTop], [B, q.b, T.countBot]]) {
          if (!alive) return;
          await say(line);
          for (let i = 0; i < n && alive; i++) {
            const c = R.cells[i]; c.classList.add('on'); c.appendChild(G.el('div', 'k', String(i + 1))); G.sfx('tap');
            R.nm.textContent = String(i + 1);
            if (n <= 10) await say(N(i + 1)); else await G.sleep(170);
          }
          if (n > 10) await say(N(n));
        }
        if (!alive) return;
        await say(T.pairs);
        for (let i = 0; i < m && alive; i++) { bars[i].classList.add('on'); G.sfx('pop'); await G.sleep(140); }
        const longer = q.a > q.b ? A : q.b > q.a ? B : null;
        if (longer) { longer.cells.slice(m).forEach(c => c.classList.add('left')); await say(T.extra(big - small)); }
        else await say(T.noExtra);
      }
      if (!alive) return;
      return { box, capt, setCap, word };
    }

    function cleanup(t) { if (t) { t.box.remove(); t.capt.remove(); } }

    // ---- câu hỏi chọn 1 trong 2 thẻ (đống đồ ăn / số)
    // q: {kind:'pile'|'num', want:'big'|'small', a, b, food}
    async function pickQuestion(i, q) {
      main.innerHTML = ''; setProg(i);
      const row = G.el('div', 'cmp-row'); main.appendChild(row);
      const qt = q.kind === 'pile' ? (q.want === 'big' ? T.qPileBig : T.qPileSmall) : (q.want === 'big' ? T.qNumBig : T.qNumSmall);
      const target = q.want === 'big' ? Math.max(q.a, q.b) : Math.min(q.a, q.b);
      let order = G.shuffle([q.a, q.b]), btns = [];
      const make = () => {
        row.innerHTML = '';
        btns = order.map(n => {
          const b = G.el('button', 'cmp-card');
          b.innerHTML = q.kind === 'pile' ? `<div class="cmp-items">${Array.from({ length: n }, () => `<span>${q.food}</span>`).join('')}</div><div class="lbl">${n}</div>` : `<div class="big">${n}</div>`;
          b.dataset.n = n; if (n === target) b.dataset.ok = '1';
          row.appendChild(b); return b;
        });
      };
      make();
      face('open');
      G.learn.q(qid(q));
      await ask(qt, btns);
      let wrong = 0, hand = null;
      while (alive) {
        const b = await waitTap(btns, wrong >= 2);
        if (!alive) return false;
        if (+b.dataset.n === target) break;
        wrong++;
        lock(btns); gateBusy = true;
        b.classList.add('no'); face('sad');
        await G.retry();
        if (!alive) return false;
        face('open');
        row.style.visibility = 'hidden';
        // minh hoạ: hàng trên = thẻ trái hiện tại
        const t = await pairTeach({ a: order[0], b: order[1], food: q.kind === 'pile' ? q.food : null }, wrong >= 2);
        if (!alive) return false;
        const big = Math.max(q.a, q.b), small = Math.min(q.a, q.b);
        if (q.want === 'big') { t.setCap(`${big} &gt; ${small}`); await say(q.kind === 'pile' ? T.more(big, small) : T.gt(big, small)); }
        else { t.setCap(`${small} &lt; ${big}`); await say(q.kind === 'pile' ? T.less(small, big) : T.lt(small, big)); }
        if (!alive) return false;
        await G.sleep(700); cleanup(t);
        const old = order.join(); order = order.slice().reverse(); if (order.join() === old) order = G.shuffle(order);
        make(); row.style.visibility = '';
        if (wrong >= 2) {
          const right = btns.find(x => +x.dataset.n === target);
          btns.forEach(x => { if (x !== right) x.classList.add('no'); }); right.classList.add('guide');
          lock(btns); await say(q.kind === 'pile' ? T.tapPile : T.tapNum(target)); unlock(btns);
          hand = pointAt(right); gateBusy = false;
        } else {
          gateBusy = false;
          await ask([T.askAgain, qt], btns);
        }
      }
      if (hand) hand.remove();
      if (!alive) return false;
      const right = btns.find(x => +x.dataset.n === target);
      btns.forEach(x => { x.onclick = null; x.classList.remove('guide'); if (x !== right) x.classList.add('no'); });
      // khủng long ăn
      if (q.kind === 'pile') await eatPile(right, q.food, i === 2); else await eatNumber(right, target, i === 4);
      if (!alive) return false;
      const rr = dino.getBoundingClientRect(); G.burst(rr.left + rr.width / 2, rr.top + rr.height / 2);
      await G.cheer();
      if (!alive) return false;
      const big = Math.max(q.a, q.b), small = Math.min(q.a, q.b);
      await say(q.want === 'big' ? (q.kind === 'pile' ? T.more(big, small) : T.gt(big, small)) : (q.kind === 'pile' ? T.less(small, big) : T.lt(small, big)));
      face();
      if (wrong) await waitOk();
      return wrong === 0;
    }

    // ---- câu hỏi chọn dấu
    async function signQuestion(i, q) {
      main.innerHTML = ''; setProg(i);
      const sign = q.a > q.b ? '>' : q.a < q.b ? '<' : '=';
      const row = G.el('div', 'cmp-row'); main.appendChild(row);
      const ca = G.el('div', 'cmp-card', `<div class="big">${q.a}</div>`), cb = G.el('div', 'cmp-card', `<div class="big">${q.b}</div>`);
      ca.style.width = cb.style.width = '250px'; ca.style.height = cb.style.height = '240px';
      const slot = G.el('div', 'cmp-slot', '?');
      row.style.top = '300px'; row.style.height = '260px';
      row.appendChild(ca); row.appendChild(slot); row.appendChild(cb);
      const sb = G.el('div', 'cmp-signs'); main.appendChild(sb);
      let order = G.shuffle(['>', '<', '=']), btns = [];
      const make = () => {
        sb.innerHTML = '';
        btns = order.map(s => { const b = G.el('button', 'cmp-sb', chomper(s, 130)); b.dataset.s = s; if (s === sign) b.dataset.ok = '1'; sb.appendChild(b); return b; });
      };
      make();
      G.learn.q(qid(q, true));
      await ask(T.qSign, btns);
      let wrong = 0, hand = null;
      const stmt = () => sign === '>' ? T.gt(q.a, q.b) : sign === '<' ? T.lt(q.a, q.b) : T.eq(q.a);
      const use = () => sign === '>' ? T.useGt : sign === '<' ? T.useLt : T.useEq;
      while (alive) {
        const b = await waitTap(btns, wrong >= 2);
        if (!alive) return false;
        if (b.dataset.s === sign) break;
        wrong++;
        lock(btns); gateBusy = true; b.classList.add('no'); face('sad');
        await G.retry();
        if (!alive) return false;
        face('open');
        row.style.visibility = 'hidden'; sb.style.visibility = 'hidden';
        const t = await pairTeach({ a: q.a, b: q.b, food: null }, wrong >= 2);
        if (!alive) return false;
        t.setCap(`${q.a} ${chomper(sign, 70)} ${q.b}`);
        await say(stmt());
        if (!wrong || wrong < 2) await say(sign === '=' ? T.equalRule : T.mouthRule);
        await say(use());
        if (!alive) return false;
        await G.sleep(700); cleanup(t);
        const old = order.join(); for (let k = 0; k < 8 && order.join() === old; k++) order = G.shuffle(order);
        make(); row.style.visibility = ''; sb.style.visibility = '';
        if (wrong >= 2) {
          const right = btns.find(x => x.dataset.s === sign);
          btns.forEach(x => { if (x !== right) x.classList.add('no'); }); right.classList.add('guide');
          lock(btns); await say(sign === '>' ? T.tapGt : sign === '<' ? T.tapLt : T.tapEq); unlock(btns);
          hand = pointAt(right); gateBusy = false;
        } else { gateBusy = false; await ask([T.askAgain, T.qSign], btns); }
      }
      if (hand) hand.remove();
      if (!alive) return false;
      const right = btns.find(x => x.dataset.s === sign);
      btns.forEach(x => { x.onclick = null; x.classList.remove('guide'); if (x !== right) x.classList.add('no'); });
      right.classList.add('yes');
      slot.innerHTML = chomper(sign, 140); slot.classList.add('fill');
      const r = slot.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
      // miệng khủng long (dấu) ngoạm về phía số lớn hơn; số vẫn hiện để bé nhìn
      const bigCard = sign === '>' ? ca : sign === '<' ? cb : null;
      if (bigCard) {
        slot.style.transform = `translateX(${sign === '>' ? -34 : 34}px)`; await G.sleep(220); if (!alive) return false;
        slot.classList.add('snap'); bigCard.classList.add('nib');
        const [x, y] = at(bigCard, sign === '>' ? 1 : 0);
        for (let k = 0; k < 3; k++) { await G.sleep(160); if (!alive) return false; crumbs(x, y, ['#ffd23f', '#ff7aa2', '#7ae0ff']); bite(['#ffd23f', '#ff7aa2']); await G.sleep(160); if (!alive) return false; }
        slot.style.transform = '';
      } else slot.classList.add('snapeq');
      face('happy', 'dance');
      await G.cheer();
      if (!alive) return false;
      await say(stmt());
      face();
      if (wrong) await waitOk();
      return wrong === 0;
    }

    (async () => {
      setProg(0);
      await say(T.intro);
      const P = pools(), used = new Set();
      const pick = (pool, f) => {
        let c = pool.filter(p => !used.has(p.join()) && (!f || f(p))); if (!c.length) c = pool.filter(p => !f || f(p)); if (!c.length) c = pool;
        const p = c[Math.floor(Math.random() * c.length)]; used.add(p.join()); return p;
      };
      const mk = (p, kind, want) => { const [x, y] = G.shuffle(p); return { kind, want, a: x, b: y, food: FOODS[Math.floor(Math.random() * FOODS.length)] }; };
      let good = 0, miss = 0;   // miss: số câu sai gần đây -> giảm độ khó
      const plan = ['pb', 'pb', 'pb', 'nb', 'nb', 'ps', 'ns', 's', 's', 's'];
      for (let i = 0; i < TOTAL && alive; i++) {
        const t = plan[i], easy = miss > 0;
        if (i === 3) await say(T.numIntro);
        if (i === 5) await say(T.smallIntro);
        if (i === 7) {
          main.innerHTML = ''; setProg(i);
          const d = G.el('div', 'cmp-demo', `<span>8</span>${chomper('>', 150)}<span>5</span>`); main.appendChild(d);
          await say(T.signIntro[0]); await say(T.signIntro[1]);
          d.innerHTML = `<span>7</span>${chomper('=', 150)}<span>7</span>`;
          await say(T.signIntro[2]);
        }
        if (!alive) return;
        let ok;
        if (t === 'pb' || t === 'ps') {
          const f = easy || i < 2 ? (p => p[0] - p[1] >= 3) : (p => p[0] - p[1] <= 2);
          ok = await pickQuestion(i, mk(pick(P.pile, f), 'pile', t === 'pb' ? 'big' : 'small'));
        } else if (t === 'nb' || t === 'ns') {
          const p = (easy || i === 3) ? pick(P.num10, p => p[0] - p[1] >= 2) : pick(P.num20);
          ok = await pickQuestion(i, mk(p, 'num', t === 'nb' ? 'big' : 'small'));
        } else {
          const p = i === 9 && !easy ? pick(P.eq) : (easy ? pick(P.num10) : pick(P.num20));
          const q = mk(p, 'num'); ok = await signQuestion(i, q);
        }
        if (!alive) return;
        if (ok) { good++; miss = Math.max(0, miss - 1); } else miss = 2;
      }
      if (!alive) return;
      setProg(TOTAL); main.innerHTML = '';
      const stars = good >= 8 ? 3 : good >= 5 ? 2 : 1;
      main.appendChild(G.el('div', 'cmp-end', `<div class="cmp-dino happy dance" style="--fat:1.5">${babyDino()}</div><div class="stars">${'⭐'.repeat(stars)}</div>`));
      dino.style.display = 'none'; G.sfx('win'); G.burst(); setTimeout(() => { if (alive) { eatSfx('burp'); puff('Ợ!', 830, 190, 1400); } }, G.MUTE ? 20 : 900);
      await say([T.end, T.starsSay(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const out = new Set();
    const P = pools();
    [...T.intro, ...T.signIntro, T.qPileBig, T.qPileSmall, T.qNumBig, T.qNumSmall, T.qSign, T.numIntro, T.smallIntro, T.mouthRule, T.equalRule, T.yum, T.whyBig, T.whySmall, T.whyEq,
      T.pairUp, T.countTop, T.countBot, T.pairs, T.noExtra, T.useGt, T.useLt, T.useEq, T.tapPile, T.tapGt, T.tapLt, T.tapEq, T.askAgain, T.fast, T.understood, T.end].forEach(s => out.add(s));
    [1, 2, 3].forEach(n => out.add(T.starsSay(n)));
    for (let k = 1; k <= 9; k++) out.add(T.whyPile(k));
    for (let k = 1; k <= 20; k++) { out.add(T.extra(k)); out.add(T.tapNum(k)); }
    for (const [x, y] of P.pile) { out.add(T.more(x, y)); out.add(T.less(y, x)); }
    for (const [x, y] of [...P.num10, ...P.num20]) { out.add(T.gt(x, y)); out.add(T.lt(y, x)); }
    for (const [x] of P.eq) out.add(T.eq(x));
    for (let i = 0; i <= 20; i++) out.add(N(i));
    return [...out];
  }

  // ---------- sổ học: kho câu hỏi và thẻ ôn
  // id: compare:<dạng>:<số>-<số>. pb/ps: phần nhiều/ít hơn, nb/ns: số lớn/bé hơn (viết số lớn trước, trái phải không quan trọng);
  // s: chọn dấu (giữ đúng thứ tự trái-phải vì đổi chỗ thì đổi dấu)
  function qid(q, sign) {
    if (sign) return `compare:s:${q.a}-${q.b}`;
    return `compare:${q.kind === 'pile' ? 'p' : 'n'}${q.want === 'big' ? 'b' : 's'}:${Math.max(q.a, q.b)}-${Math.min(q.a, q.b)}`;
  }
  function items() {
    const P = pools(), out = [];
    const add = (k, x, y, label, lv) => out.push({ id: `compare:${k}:${x}-${y}`, skill: 'so.sosanh', label, lv });
    for (const [x, y] of P.pile) {
      const lv = x - y >= 3 ? 1 : 2;
      add('pb', x, y, `Phần nhiều hơn: ${x} và ${y}`, lv); add('ps', x, y, `Phần ít hơn: ${x} và ${y}`, lv);
    }
    for (const [x, y] of [...P.num10.filter(p => p[0] - p[1] >= 2), ...P.num20]) {   // số trong 10 cách nhau 1 không được hỏi ở dạng này
      const lv = x <= 10 ? 1 : 2;
      add('nb', x, y, `Số lớn hơn: ${x} và ${y}`, lv); add('ns', x, y, `Số bé hơn: ${x} và ${y}`, lv);
    }
    for (const [x, y] of [...P.num10, ...P.num20]) for (const [a, b] of [[x, y], [y, x]]) add('s', a, b, `Chọn dấu: ${a} … ${b}`, x <= 10 ? 2 : 3);
    for (const [x] of P.eq) add('s', x, x, `Chọn dấu: ${x} … ${x}`, 2);
    return out;
  }
  function card(id) {
    const [, k, pr] = id.split(':'), [a, b] = pr.split('-').map(Number);
    if (k === 's') {
      const sign = a > b ? '>' : a < b ? '<' : '=';
      const stmt = sign === '>' ? T.gt(a, b) : sign === '<' ? T.lt(a, b) : T.eq(a), use = sign === '>' ? T.useGt : sign === '<' ? T.useLt : T.useEq;
      const box = (t, st) => `<div style="width:190px;height:180px;box-sizing:border-box;border-radius:34px;border:6px ${st};display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;line-height:1">${t}</div>`;
      const num = n => box(n, `solid ${O};background:#fffaf0;color:${O}`);
      return {
        ask: T.qSign,
        show: `<div style="display:flex;align-items:center;gap:24px">${num(a)}${box('?', `dashed ${O};background:rgba(255,250,240,.7);color:#3aa0e0`)}${num(b)}</div>`,
        opts: ['>', '<', '='].map(s => ({ html: chomper(s, 130), ok: s === sign })),
        why: sign === '=' ? [T.whyEq, stmt, use] : [stmt, T.whyBig, T.mouthRule, use],
        brief: sign === '=' ? [stmt, use] : [stmt, T.mouthRule, use],
      };
    }
    // a là số lớn, b là số bé; thẻ chỉ có 2 đáp án như trong bài vì câu hỏi là "nào hơn"
    const pile = k[0] === 'p', big = k[1] === 'b', food = FOODS[(a * 3 + b) % FOODS.length];
    const face = n => !pile ? `<div style="font-size:120px;font-weight:900;line-height:1;min-width:170px;text-align:center">${n}</div>`
      : `<div style="width:230px;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="height:88px;display:grid;grid-template-columns:repeat(5,42px);gap:2px;justify-content:center;align-content:center">${`<span style="font-size:34px;line-height:42px;text-align:center">${food}</span>`.repeat(n)}</div><div style="font-size:56px;font-weight:900;line-height:1">${n}</div></div>`;
    const stmt = pile ? (big ? T.more(a, b) : T.less(b, a)) : (big ? T.gt(a, b) : T.lt(b, a));
    return {
      ask: pile ? (big ? T.qPileBig : T.qPileSmall) : (big ? T.qNumBig : T.qNumSmall),
      show: '<div style="font-size:170px;line-height:1.2">🦖</div>',
      opts: [{ html: face(a), ok: big }, { html: face(b), ok: !big }],
      why: pile ? [T.whyPile(a - b), stmt] : [big ? T.whyBig : T.whySmall, stmt],
      brief: stmt,
    };
  }
  G.learn.bank('compare', { items, card });

  G.registerLesson({ id: 'compare', title: 'Khủng Long Ăn Số', icon: '🦖', chapter: 2, phrases, run });
})();

