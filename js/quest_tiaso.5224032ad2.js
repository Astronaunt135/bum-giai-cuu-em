// ===== Nhiệm vụ "Chưởng Trúng Tia Số" (tiaso) — tìm chỗ, nhảy tới, nhảy lùi, ước lượng trên tia số tới 20 =====
(function () {
  const K = '#2b2140', N = G.NUM, W = 830, H = 400, LY = 296;      // LY: độ cao của tia số trong bảng
  const rnd = a => G.shuffle(a)[0], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ---------- câu đọc
  const P = {
    tapTo: 'Con chạm vào quái đang đứng ở đó nhé.', aim: 'Con đưa tâm ngắm tới đúng chỗ đó nhé.', land: 'Con ngắm chỗ quái sẽ đáp xuống nhé.', blank: 'Tia số này mất nhiều số rồi. Con đoán chỗ nhé.',
    right: 'Số con tìm lớn hơn, nên ở bên phải.', left: 'Số con tìm nhỏ hơn, nên ở bên trái.', mid10: 'Chính giữa số không và số mười là số năm.', mid20: 'Chính giữa số mười và số hai mươi là số mười lăm.',
    fwd: 'Nhảy tới thì đi sang phải, số lớn dần.', back: 'Nhảy lùi thì đi sang trái, số nhỏ dần.', own: 'Ô đang đứng thì không tính. Mình tính từ ô kế bên.', soon: 'Chỗ này chưa đủ số ô.', far: 'Chỗ này đi quá xa rồi.',
    after: 'Ngay sau là ô kế bên phải.', before: 'Ngay trước là ô kế bên trái.', close: 'Con ngắm rất gần rồi!',
    midAsk: 'Con ngắm đúng chính giữa hai bạn quái nhé.', nearL: 'Chỗ này gần quái bên trái hơn.', nearR: 'Chỗ này gần quái bên phải hơn.', meet: 'Hai bạn cùng nhảy vào giữa nhé.', midWhy: 'Con biết vì hai bên cách đều nhau.',
    manyAsk: 'Quái đã nhảy mấy ô?', own2: 'Ô đang đứng thì không tính. Chỉ tính bước nhảy thôi.', less: 'Còn thiếu bước nhảy.', join: 'Con gộp hai phần đó lại nhé.',
    lieAsk: 'Quái nói đúng hay sai?', check: 'Mình nhảy thử để kiểm tra nhé.', lie: 'Quái tính cả ô đang đứng nên bị sai.', truth: 'Lần này quái nói đúng.',
    turn: 'Bây giờ mình nhảy lùi.', half: 'Con mới nhảy tới thôi. Còn phải nhảy lùi nữa.', backFew: 'Chỗ này nhảy lùi chưa đủ ô.', backFar: 'Chỗ này nhảy lùi quá xa rồi.', last: 'Còn một ô cuối, con nhảy nốt nhé.', bigAsk: 'Bắt đầu từ số nào thì nhảy ít ô nhất?', long: 'Bắt đầu ở đây thì phải nhảy nhiều ô lắm.', bigWhy: 'Đứng ở số lớn rồi nhảy tiếp thì nhanh hơn.',
    end: 'Quái chạy hết rồi! Chưởng của con trúng tia số thật giỏi!',
  };
  // mảnh câu, đọc nối với số trong G.NUM
  const F = {
    at: 'Quái trốn ở số', chose: 'Con chọn số', aim: 'Con đang ngắm số', start: 'Mình bắt đầu từ số', here: 'Ở đây là số', ans: 'Đáp án là số', stand: 'Quái đứng ở số', fwd: 'Quái sắp nhảy tới, số ô là', back: 'Quái sắp nhảy lùi, số ô là', then: 'Rồi quái nhảy lùi, số ô là',
    hideA: 'Quái trốn ngay sau số', hideB: 'Quái trốn ngay trước số', what: 'Đó là số mấy?', big: 'Con tìm hết quái đứng ở số lớn hơn', small: 'Con tìm hết quái đứng ở số nhỏ hơn', bigA: 'Số lớn hơn thì ở bên phải.', smallA: 'Số nhỏ hơn thì ở bên trái.',
    both: 'Hai bạn quái đứng ở số', and: 'và số', mid: 'Số ở chính giữa là', from: 'Quái nhảy từ số', to: 'tới số', part: 'Từ số', cells: 'số ô là', claim: 'Quái khoe thế này.', sum: 'Mình tính trên tia số nhé.', know: 'Con biết vì',
  };
  const num = k => n => [F[k], N[n]], at = num('at'), chose = num('chose'), aimAt = num('aim'), start = num('start'), here = num('here'), ans = num('ans');
  const calc = (a, d) => `${N[a]} ${d > 0 ? 'cộng' : 'trừ'} ${N[Math.abs(d)]}`, is = n => `bằng ${N[n]}.`, fact = (a, d) => [calc(a, d), is(a + d)], why = (a, d) => [F.know, ...fact(a, d)];
  const go = (a, d) => [F.stand, N[a], d > 0 ? F.fwd : F.back, N[Math.abs(d)]], trip = ([a, b, d]) => [...go(a, b), F.then, N[d]];
  const next = (p, s) => [s > 0 ? F.hideA : F.hideB, N[p], F.what];
  const cmp = (p, s) => [s > 0 ? F.big : F.small, N[p]], cmpA = s => s > 0 ? F.bigA : F.smallA;
  const two = ([a, b]) => [F.both, N[a], F.and, N[b]], twoA = ([a, b]) => [F.mid, N[(a + b) / 2]];
  const many = ([a, b]) => [F.from, N[a], F.to, N[b]], part = (a, b) => [F.part, N[a], F.to, N[b], F.cells, N[b - a]];
  const claim = ([a, d, v]) => [F.claim, calc(a, d), is(v)], sum = ([s, b]) => [F.sum, calc(s, b)];

  // ---------- kho câu
  const HOP1 = [[4, 2], [3, 3], [5, 2], [6, 2], [2, 3], [7, 2], [6, 3], [5, 3]], FWD = [[9, 4], [8, 5], [11, 3], [13, 4], [12, 5], [14, 3], [9, 3], [7, 5]], BACK = [[15, -3], [12, -4], [17, -3], [13, -4], [16, -5], [14, -5], [18, -4], [11, -3]];
  const MID = [[12, 16], [6, 10], [8, 12], [14, 18], [10, 16], [5, 11], [4, 10], [11, 17]], MANY = [[8, 13], [7, 12], [9, 13], [9, 12], [8, 12], [7, 13]], BIG = [[3, 9], [2, 11], [4, 8], [3, 12]];
  // LIE, TRIP dùng lại phép tính của HOP1, FWD, BACK, MANY để không thêm câu đọc
  const LIE = [[8, 5, 12], [9, 4, 12], [12, 5, 16], [16, -5, 12], [12, -4, 9], [7, 6, 13], [9, 3, 12], [14, -5, 9]], TRIP = [[9, 3, 4], [8, 5, 4], [12, 5, 3], [11, 3, 5], [7, 5, 4], [13, 4, 3]];
  const NEXT1 = range(2, 8).map(p => [p, 1]), NEXT2 = range(12, 18).flatMap(p => [[p, 1], [p, -1]]), CMP = range(8, 12).flatMap(p => [[p, 1], [p, -1]]), EST = [4, 6, 7, 13, 14, 16, 17];

  const CSS = `
.q_tiaso3 .TS{position:relative;width:${W}px;height:${H}px;flex:none;margin-bottom:56px}
.TS.tap{margin-bottom:150px}
.TS-aim.home{opacity:.5}
.TS>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.TS-top{position:absolute;left:50%;top:0;transform:translateX(-50%);height:76px;padding:0 30px;border-radius:38px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};font-size:46px;font-weight:900;display:flex;align-items:center;gap:14px;white-space:nowrap}
.TS-m{position:absolute;top:172px;width:112px;height:206px;margin-left:-56px;padding:0;background:none;border:0;display:flex;align-items:flex-start;justify-content:center;transition:left .4s,opacity .25s}
.TS-m svg{width:112px;height:124px;overflow:visible;display:block;animation:TS-bob 1.3s ease-in-out infinite}
.TS-m.sm{width:94px;margin-left:-47px;top:192px;height:186px}.TS-m.sm svg{width:94px;height:104px}
.TS.teach .TS-m,.TS.teach .TS-aim{opacity:.3}
.TS-m.g-locked{filter:none;opacity:1}
.q_tiaso3 .TS-m.Q-hit.found{outline:0}
.TS-p{position:absolute;top:320px;transform:translateX(-50%);min-width:38px;height:44px;border-radius:12px;background:#fffaf0;border:3px solid ${K};font-size:27px;line-height:38px;font-weight:900;text-align:center;pointer-events:none}
.TS.big .TS-p{min-width:58px;height:58px;font-size:42px;line-height:52px;border-radius:16px;border-width:4px}
.TS-p.on{background:#ffd23f;z-index:3}
.TS-say{position:absolute;top:92px;z-index:9;transform:translateX(-50%);min-width:80px;height:70px;border-radius:24px;background:#ffd23f;border:5px solid ${K};font-size:48px;line-height:60px;font-weight:900;text-align:center}
.TS-say:after{content:"";position:absolute;left:50%;top:64px;width:5px;height:66px;margin-left:-2px;background:${K}}
.TS-track{position:absolute;left:0;top:160px;width:100%;height:220px;touch-action:none;cursor:pointer;z-index:4}
.TS-aim{position:absolute;top:186px;width:104px;height:114px;margin-left:-52px;z-index:5;pointer-events:none;transition:left .16s,opacity .25s}
.TS-aim svg{width:100%;height:100%;overflow:visible}
.TS-ball{position:absolute;z-index:12;width:84px;height:84px;margin:-42px;pointer-events:none}
.TS-boom{position:absolute;z-index:11;font-size:120px;line-height:120px;width:120px;margin-left:-60px;top:170px;pointer-events:none}
.q_tiaso3 .TS-btn{min-width:150px;width:150px;height:112px;font-size:58px;background:#8fd8ff}
@keyframes TS-bob{50%{transform:translateY(-7px)}}
`;
  const bamboo = (x, w, h) => `<g stroke="#2f7a4a" stroke-width="3"><rect x="${x}" y="${-10}" width="${w}" height="${h}" fill="#63b96b"/>${range(1, 6).map(i => `<path d="M${x - 3} ${i * 110}h${w + 6}" stroke-width="6"/>`).join('')}</g>${range(0, 3).map(i => `<path d="M${x + w} ${70 + i * 130}q46 -30 78 10q-46 14 -78 -10z" fill="#4aa35a"/>`).join('')}`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tiasoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb48a"/><stop offset=".55" stop-color="#ffe3b8"/><stop offset="1" stop-color="#fff3d8"/></linearGradient></defs><rect width="1280" height="800" fill="url(#tiasoSky)"/><circle cx="920" cy="190" r="92" fill="#fff4c9"/><path d="M0 520L190 250L330 420L520 200L720 450L900 300L1090 480L1280 330V640H0z" fill="#d9a7c0" opacity=".65"/><path d="M470 256L520 200L576 268L540 254L516 276z" fill="#fff"/><path d="M0 590Q260 470 560 560T1280 520V660H0z" fill="#a9cf8f"/><g stroke="${K}" stroke-width="4" fill="#e2574c" opacity=".55"><rect x="596" y="410" width="16" height="170"/><rect x="744" y="410" width="16" height="170"/><rect x="576" y="436" width="204" height="14"/><path d="M556 392q122 26 244 0v20q-122 22 -244 0z"/></g><path d="M0 622h1280v178H0z" fill="#d79a62"/><path d="M0 622h1280v16H0z" fill="#a9643a"/>${range(0, 7).map(i => `<path d="M${640 + (i - 3.5) * 150} 638L${640 + (i - 3.5) * 260} 800" stroke="#b97a48" stroke-width="4"/>`).join('')}${bamboo(18, 34, 640)}${bamboo(112, 26, 632)}${bamboo(1190, 34, 640)}</svg>`;

  // quái: ba dáng, bụng có thể mang số
  const SKIN = [['#9b7bff', '#e4dbff', 'M26 34L18 8L42 24zM74 34L82 8L58 24z'], ['#4fc7a1', '#d7fff0', 'M44 22Q50 -8 56 22z'], ['#ff8a5c', '#ffe6d6', 'M20 40L6 18L36 24zM80 40L94 18L64 24zM42 20L50 2L58 20z']];
  const mon = (k, txt = '') => { const [c, b, h] = SKIN[k % 3]; return `<svg viewBox="0 0 100 110"><g stroke="${K}" stroke-width="4" stroke-linejoin="round"><path d="${h}" fill="#ffe08a"/><path d="M50 16C82 16 92 44 90 74C88 100 76 104 66 98Q58 108 50 99Q42 108 34 98C24 104 12 100 10 74C8 44 18 16 50 16z" fill="${c}"/><circle cx="35" cy="38" r="11" fill="#fff"/><circle cx="65" cy="38" r="11" fill="#fff"/><ellipse cx="50" cy="75" rx="27" ry="20" fill="${b}"/></g><circle cx="37" cy="40" r="5" fill="${K}"/><circle cx="63" cy="40" r="5" fill="${K}"/>${txt === '' ? `<path d="M36 70Q50 86 64 70z" fill="#c2405a" stroke="${K}" stroke-width="3"/>` : `<text x="50" y="86" text-anchor="middle" font-size="33" font-weight="900" fill="${K}">${txt}</text>`}</svg>`; };
  const CLOUD = `<svg viewBox="0 0 100 110"><path d="M24 92C4 92 2 66 20 62C16 38 46 28 56 46C76 34 94 54 84 68C102 76 92 94 76 92z" fill="#fff" stroke="${K}" stroke-width="4"/><text x="50" y="86" text-anchor="middle" font-size="42" font-weight="900" fill="#e2574c">?</text></svg>`;
  const AIM = `<svg viewBox="0 0 104 114"><circle cx="52" cy="50" r="40" fill="#ff5a5f" fill-opacity=".14" stroke="#fff" stroke-width="14"/><circle cx="52" cy="50" r="40" fill="none" stroke="#e2333a" stroke-width="7"/><path d="M52 2V32M52 68V98M4 50H34M70 50H100" stroke="#e2333a" stroke-width="7" stroke-linecap="round"/><path d="M52 112L38 90H66z" fill="#e2333a" stroke="#fff" stroke-width="3"/></svg>`;
  const BALL = '<svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" fill="#7ae0ff" opacity=".45"/><circle cx="42" cy="42" r="27" fill="#3aa8ff" stroke="#fff" stroke-width="5"/><path d="M30 44a13 13 0 1 1 13 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>';

  function rounds(c, lv) {
    // bảng tia số: số từ lo tới hi; labels: các số có ghi; ticks = false thì tia trống
    function board({ lo = 0, hi = 20, labels = [0, 5, 10, 15, 20], ticks = true, top = '' }) {
      const step = (W - 82) / (hi - lo), x = n => 36 + (n - lo) * step, big = hi - lo <= 10, el = G.el('div', 'TS' + (big ? ' big' : ''));
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><path d="M4 ${LY - 9}H${W - 34}V${LY - 24}L${W} ${LY}L${W - 34} ${LY + 24}V${LY + 9}H4z" fill="#ffd27a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${range(lo, hi).filter(n => ticks || labels.includes(n)).map(n => `<path d="M${x(n)} ${LY - 15}V${LY + 17}" stroke="${K}" stroke-width="${labels.includes(n) ? 7 : 4}" stroke-linecap="round"/>`).join('')}<g class="TS-arc" fill="none" stroke-linecap="round"></g></svg>${top !== '' ? `<div class="TS-top">${top}</div>` : ''}`;
      const add = (cls, n, html, tag = 'div') => { const e = G.el(tag, cls, html); e.style.left = x(n) + 'px'; el.appendChild(e); return e; };
      labels.forEach(n => add('TS-p', n, n));
      const arcs = el.querySelector('.TS-arc'); let temp = [];
      const B = {
        el, x, aim: null,
        mon: (n, k, txt, tag) => add('TS-m' + (big ? '' : ' sm'), n, k === 'may' ? CLOUD : mon(k, txt), tag),
        mon2: (n, k = n) => { if (!labels.includes(n)) add('TS-p', n, n); return B.mon(n, k, n); },
        mark: n => { const e = add('TS-p on', n, n); temp.push(e); return e; },
        clear: () => { arcs.innerHTML = ''; temp.forEach(e => e.remove()); temp = []; el.classList.remove('teach'); },
        arc: (a, b, col = '#1f8fff') => { const h = big ? 74 : 60, d = `M${x(a)} ${LY - 16}Q${(x(a) + x(b)) / 2} ${LY - 16 - h * 1.6} ${x(b)} ${LY - 16}`; arcs.insertAdjacentHTML('beforeend', `<path d="${d}" stroke="#fff" stroke-width="12"/><path d="${d}" stroke="${col}" stroke-width="7"/>`); },
        // nhảy từng ô từ a tới b, đọc SỐ CỦA Ô vừa đáp xuống
        async walk(a, b, { quiet, col } = {}) {
          el.classList.add('teach'); B.mark(a);
          const bub = G.el('div', 'TS-say', a), s = b > a ? 1 : -1; bub.style.left = x(a) + 'px'; el.appendChild(bub);
          for (let n = a; n !== b;) { B.arc(n, n + s, col); n += s; bub.textContent = n; bub.style.left = x(n) + 'px'; B.mark(n); G.sfx('pop'); if (quiet) await c.nap(260); else await c.say(N[n]); }
          await c.nap(350); bub.remove();
        },
        // tung chưởng tới số n, quái m bay đi
        async fire(n, m) {
          const e = G.el('div', 'TS-ball', BALL), X = x(n), at0 = (p, s) => ({ left: p[0] + 'px', top: p[1] + 'px', transform: `scale(${s}) rotate(${s * 500}deg)` });
          el.appendChild(e); G.sfx('star'); e.animate([at0([-50, 440], .5), at0([X * .5, 150], 1), at0([X, 236], 1.25)], { duration: 520, fill: 'forwards', easing: 'ease-in' });
          await c.nap(520); e.remove(); G.sfx('pop');
          const b = G.el('div', 'TS-boom', '💥'); b.style.left = X + 'px'; el.appendChild(b); b.animate([{ transform: 'scale(.3)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)', opacity: 0 }], { duration: 650, fill: 'forwards' });
          if (m) m.querySelector('svg').animate([{ transform: 'none' }, { transform: 'translate(120px,-330px) rotate(760deg) scale(.2)', opacity: 0 }], { duration: 800, fill: 'forwards', easing: 'ease-out' });
          await c.nap(700); b.remove();
        },
      };
      return B;
    }
    const near = n => 5 * Math.round(n / 5);                              // mốc gần nhất: 0, 5, 10, 15, 20
    const midSay = n => c.say(near(n) === 5 ? P.mid10 : P.mid20);
    // chỉ đường tới số n từ mốc gần nhất
    const guide = async (B, n) => { const s = lv === 1 ? 5 * Math.floor(n / 5) : near(n); if (lv === 3 && s % 10) { B.mark(s); await midSay(n); } await c.say(start(s)); await B.walk(s, n); };
    // lần sai đầu: nhảy mẫu gần tới đích, chừa ô cuối cho bé tự nhảy
    const almost = async (B, a, b, o) => { await B.walk(a, b - Math.sign(b - a), o); await c.say(P.last); };

    // ---- cách 1: chạm trúng quái đứng đúng số
    const spots = (good, bad, k, gap) => { let r; for (let i = 0; i < 600; i++) { r = [...G.shuffle(good).slice(0, k[0]), ...G.shuffle(bad).slice(0, k[1])]; if (r.every((a, p) => r.every((b, q) => p === q || Math.abs(a - b) >= gap))) break; } return r; };
    function tapMon(q, B, good, bad, k, gap) {
      const T = spots(good, bad, k, gap).map((n, i) => ({ n, ok: i < k[0], el: B.mon(n, i, '', 'button') }));
      const face = () => { const f = G.shuffle([0, 1, 2]); T.forEach((t, i) => { if (!t.got) t.el.innerHTML = mon(f[i % 3]); }); };
      face(); B.el.classList.add('tap');
      return c.tap({ ...q, scene: B.el, targets: T, found: t => B.fire(t.n, t.el).then(() => { t.el.style.visibility = 'hidden'; }),
        reshuffle: () => {                                                // quái còn lại chạy sang chỗ khác, giữ nguyên luật đúng sai
          B.clear(); const got = T.filter(t => t.got).map(t => t.n), L = T.filter(t => !t.got), g = L.filter(t => t.ok).length;
          const nw = spots(good.filter(n => got.every(m => Math.abs(m - n) >= gap)), bad, [g, L.length - g], gap);
          L.forEach((t, i) => { t.n = nw[i]; t.el.style.left = B.x(t.n) + 'px'; }); face();
        } });
    }
    const strike = n => () => {
      const easy = lv === 1, B = board(easy ? { hi: 10, labels: range(0, 10), top: `🎯 ${n}` } : { labels: [0, 10, 20], ticks: false, top: `🎯 ${n}` });
      return tapMon({
        key: 'tim-' + n, label: `Tìm số ${n} trên tia số${easy ? '' : ' trống'}`,
        ask: () => c.say([...at(n), ...(easy ? [] : [P.blank]), P.tapTo]),
        explain: async t => { await c.say([...chose(t.n), t.n < n ? P.right : P.left]); await guide(B, n); },
        brief: async () => { B.mark(n); await c.say(here(n)); B.clear(); },
        after: () => { B.mark(n); return c.say(here(n)); },
      }, B, [n], range(1, easy ? 10 : 19).filter(m => easy || (m > 1 && m < 19 && Math.abs(m - 10) > 1)), [1, 2], easy ? 2 : 4);
    };
    const compare = ([p, s]) => () => {
      const B = board({ top: `${s > 0 ? 'lớn' : 'nhỏ'} hơn ${p}` }), side = k => range(0, 20).filter(n => (n - p) * k >= 2);
      return tapMon({
        key: `${s > 0 ? 'lon' : 'nho'}-hon-${p}`, label: `Tìm số ${s > 0 ? 'lớn' : 'nhỏ'} hơn ${p}`, skill: 'so.sosanh',
        ask: () => c.say(cmp(p, s)),
        explain: async t => { B.el.classList.add('teach'); B.mark(p); await c.say([...chose(t.n), ...here(p), cmpA(s)]); B.clear(); },
        brief: async () => { B.mark(p); await c.say(cmpA(s)); B.clear(); },
        after: () => { B.mark(p); return c.say(cmpA(s)); },
      }, B, side(s), side(-s), [2, 2], 3);
    };

    // ---- cách 2: tự đưa tâm ngắm tới đích rồi bấm ✔. want: đích, from: chỗ đặt tâm lúc đầu, tol: được lệch mấy ô
    function shoot({ B, want, from, tol = 0, bad, teach, after, ...q }) {
      let pos = from, aim, hidden, hit = null; const lo = 0, hi = B.hi || 20;
      const put = n => { pos = Math.max(lo, Math.min(hi, n)); aim.style.left = B.x(pos) + 'px'; aim.classList.toggle('home', pos === from); };
      const boom = () => (hit = hit || (async () => { hidden = B.mon(want, want); await B.fire(want, hidden); })());
      return c.make({
        ...q,
        build(host, api) {
          host.appendChild(B.el); aim = G.el('div', 'TS-aim', AIM); B.el.appendChild(aim); put(from);
          const tr = G.el('div', 'TS-track'); B.el.appendChild(tr); tr.classList.add('Q-ctl'); api.ctl.add(tr);
          let held = null; const to = e => { const r = B.el.getBoundingClientRect(), X = (e.clientX - r.left) * W / r.width, n = Math.round((X - B.x(0)) / (B.x(1) - B.x(0))); if (n !== pos) { put(n); G.sfx('tap'); } };
          tr.addEventListener('pointerdown', e => { if (tr.disabled || held !== null || c.tooFast([...api.ctl])) return; held = e.pointerId; try { tr.setPointerCapture(e.pointerId); } catch (x) {} to(e); });
          tr.addEventListener('pointermove', e => { if (e.pointerId === held && !tr.disabled) to(e); });
          ['pointerup', 'pointercancel'].forEach(t => tr.addEventListener(t, e => { if (e.pointerId === held) held = null; }));
          [['◀', -1, 'Lùi một ô'], ['▶', 1, 'Tới một ô']].forEach(([t, d, a]) => { const b = G.el('button', 'K3-card TS-btn', t); b.setAttribute('aria-label', a); api.row.appendChild(b); api.on(b, () => put(pos + d)); });
        },
        ready: () => pos !== from,
        check: () => { if (Math.abs(pos - want) <= tol) { boom(); return true; } return { at: pos }; },
        reset: () => { B.clear(); put(from); },
        solve: async fast => { if (!fast) { await teach(); B.clear(); } put(want); },
        wrong: () => put(bad),
        explain: async r => { await c.say(aimAt(r.at)); await q.explain(r.at); await teach(true); },
        brief: () => c.say(ans(want)),
        after: async () => { const off = pos !== want; await boom(); aim.style.opacity = 0; B.clear(); if (off) await c.say(P.close); B.mark(want); await after(off); },
      });
    }
    const side = (r, n) => c.say(r < n ? P.right : P.left);
    const aimQ = n => () => {
      const est = lv === 3, B = board({ labels: est ? [0, 10, 20] : undefined, ticks: !est, top: `🎯 ${n}` });
      return shoot({
        B, want: n, from: 0, tol: est ? 1 : 0, bad: n > 10 ? n - 5 : n + 5, key: (est ? 'uoc-' : 'ngam-') + n, label: est ? `Ước lượng chỗ của số ${n}` : `Ngắm số ${n} trên tia số`,
        ask: () => c.say([...at(n), ...(est ? [P.blank] : []), P.aim]), explain: r => side(r, n),
        teach: async first => { if (!first) return guide(B, n); const s = near(n); B.mark(s); if (est) return midSay(n); await c.say(start(s)); await almost(B, s, n); }, after: () => c.say(here(n)),
      });
    };
    const hopQ = ([a, d]) => () => {
      const e = a + d, B = board({ hi: lv === 1 ? 10 : 20, labels: lv === 1 ? range(0, 10) : undefined, top: `${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)}` }); B.hi = lv === 1 ? 10 : 20; B.mon2(a);
      return shoot({
        B, want: e, from: a, bad: e - Math.sign(d), key: `${d > 0 ? 'cong' : 'tru'}-${a}-${Math.abs(d)}`, label: `${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)}`, skill: lv === 1 ? 'so.tia' : d > 0 ? 'toan.cong' : 'toan.tru',
        ask: () => c.say([...go(a, d), P.land]),
        explain: r => { const k = (r - a) * Math.sign(d), m = Math.abs(d); return c.say(k < 0 ? (d > 0 ? P.fwd : P.back) : k === m - 1 ? P.own : k < m ? P.soon : P.far); },
        teach: async first => { await c.say(start(a)); await (first ? almost(B, a, e) : B.walk(a, e)); }, after: () => c.say(why(a, d)),
      });
    };
    const tripQ = t => () => {
      const [a, b, d] = t, m = a + b, e = m - d, B = board({ labels: [0, 10, 20], top: `${a} + ${b} − ${d}` }); B.mon2(a);
      return shoot({
        B, want: e, from: a, bad: m, key: `hai-buoc-${a}-${b}-${d}`, label: `${a} + ${b} − ${d}`, skill: 'toan.cong',
        ask: () => c.say([...trip(t), P.land]), explain: r => c.say(r === m ? P.half : r > m ? P.far : r > e ? P.backFew : P.backFar),
        teach: async first => { await c.say(start(a)); await B.walk(a, m); await c.say(P.turn); await (first ? almost : B.walk)(...(first ? [B] : []), m, e, { col: '#ff6b3d' }); },
        after: () => c.say([...why(a, b), ...fact(m, -d)]),
      });
    };
    const midQ = p => () => {
      const [a, b] = p, m = (a + b) / 2, B = board({ labels: [0, 10, 20], top: `${a} … <span style="color:#e2333a">?</span> … ${b}` }); B.mon2(a, 1); B.mon2(b, 2);
      return shoot({
        B, want: m, from: a, bad: m + 1, key: `giua-${a}-${b}`, label: `Số chính giữa ${a} và ${b}`,
        ask: () => c.say([...two(p), P.midAsk]), explain: r => c.say(r < m ? P.nearL : P.nearR),
        teach: async first => { await c.say(P.meet); B.el.classList.add('teach'); B.mark(a); B.mark(b); for (let k = 1; a + k <= m - (first ? 1 : 0); k++) { for (const [n, s, col] of [[a + k, 1, '#1f8fff'], [b - k, -1, '#ff6b3d']]) { B.arc(n - s, n, col); if (s > 0 || n !== m) { B.mark(n); await c.say(N[n]); } } } await c.nap(500); },
        after: () => c.say([...twoA(p), P.midWhy]),
      });
    };

    // ---- cách 3: thẻ chọn
    const nums = (list, ok) => list.map(x => ({ x, ok: x === ok, cls: 'num', html: x }));
    const nextQ = ([p, s]) => () => {
      const h = p + s, easy = lv === 1, B = board(easy ? { hi: 10, labels: range(0, 10).filter(n => n !== h), top: `sau ${p}` } : { lo: 10, labels: [...new Set([10, p, 20])].filter(n => n !== h), top: `${s > 0 ? 'sau' : 'trước'} ${p}` }), m = B.mon(h, 'may');
      return c.choice({
        key: `ngay-${s > 0 ? 'sau' : 'truoc'}-${p}`, label: `Số ngay ${s > 0 ? 'sau' : 'trước'} ${p}`, scene: B.el, options: nums([h, p - s, p + 2 * s], h),
        ask: () => c.say(next(p, s)),
        explain: async o => { B.el.classList.add('teach'); await c.lit(B.mark(o.x), chose(o.x)); B.clear(); B.mark(p); await c.say([...here(p), s > 0 ? P.after : P.before]); B.clear(); },
        brief: () => c.say(ans(h)), after: async () => { m.innerHTML = mon(h); await B.fire(h, m); B.mark(h); await c.say([s > 0 ? P.after : P.before, ...here(h)]); },
      });
    };
    const bigQ = t => () => {
      const [s, b] = t, e = s + b, B = board({ top: `${s} + ${b}` }); B.mon2(s); B.mon2(b, s + 1);
      return c.choice({
        key: `tu-so-lon-${s}-${b}`, label: `${s} + ${b}: đếm tiếp từ số lớn`, skill: 'toan.cong', scene: B.el, options: nums([b, s, 0], b),
        ask: () => c.say([...sum(t), P.bigAsk]),
        explain: async o => { await c.say([...chose(o.x), P.long]); await B.walk(o.x, e, { quiet: true, col: '#ff6b3d' }); await c.nap(400); B.clear(); },
        brief: () => c.say(ans(b)), after: async () => { await c.say(P.bigWhy); await B.walk(b, e); await B.fire(e, B.mon(e, e)); await c.say(fact(s, b)); },
      });
    };
    const manyQ = p => () => {
      const [a, b] = p, d = b - a, B = board({ labels: [0, 10, 20], top: `${a} + <span style="color:#e2333a">?</span> = ${b}` }); B.mon2(a, a); const m = B.mon2(b, a);
      const parts = async () => { B.el.classList.add('teach'); for (const [u, v, col] of [[a, 10, '#1f8fff'], [10, b, '#ff6b3d']]) { await B.walk(u, v, { quiet: true, col }); await c.say(part(u, v)); } };
      return c.choice({
        key: `may-o-${a}-${b}`, label: `${a} + ? = ${b}`, skill: 'toan.cong', scene: B.el, options: nums([d, d + 1, d - 1], d),
        ask: () => c.say([...many(p), P.manyAsk]),
        explain: async o => { await c.say([...chose(o.x), o.x > d ? P.own2 : P.less]); await parts(); await c.say(P.join); B.clear(); },
        brief: () => c.say(ans(d)), after: async () => { await B.fire(b, m); await parts(); await c.say(why(a, d)); },
      });
    };
    const lieQ = t => () => {
      const [a, d, v] = t, e = a + d, B = board({ top: `${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${v}`, labels: [0, 10, 20] }), m = B.mon2(a);
      return c.choice({
        key: `soat-${a}-${Math.abs(d)}-${v}`, label: `Soát lỗi: ${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${v}`, skill: d > 0 ? 'toan.cong' : 'toan.tru', scene: B.el,
        options: [[true, '👍', 'Đúng'], [false, '👎', 'Sai']].map(([y, i, w]) => ({ y, ok: y === (e === v), html: `<span style="font-size:62px;line-height:76px">${i}</span>${w}` })),
        ask: () => c.say([...claim(t), P.lieAsk]),
        explain: async () => { await c.say([P.check, ...start(a)]); await B.walk(a, e); B.clear(); },
        brief: () => c.say(e === v ? P.truth : P.lie), after: async () => { await B.fire(a, m); await B.walk(a, e, { quiet: true }); await c.say([e === v ? P.truth : P.lie, ...why(a, d)]); },
      });
    };

    if (lv === 1) { const [a, b] = G.shuffle([2, 3, 4, 6, 7, 8, 9]), [h, k] = G.shuffle(HOP1); return [strike(a), nextQ(rnd(NEXT1)), hopQ(h), strike(b), hopQ(k)]; }
    if (lv === 2) return [aimQ(rnd([3, 7, 8, 12, 13, 17, 18])), nextQ(rnd(NEXT2)), hopQ(rnd(FWD)), compare(rnd(CMP)), hopQ(rnd(BACK)), bigQ(rnd(BIG))];
    const [e, f] = G.shuffle(EST); return [strike(e), aimQ(f), midQ(rnd(MID)), manyQ(rnd(MANY)), lieQ(rnd(LIE)), tripQ(rnd(TRIP))];
  }

  G.Q.add({
    id: 'tiaso', area: 'so', skill: 'so.tia', trains: ['so.tia', 'so.sosanh', 'toan.cong'],
    title: 'Chưởng Trúng Tia Số', icon: '🎯', who: '🐼',
    story: (h, s) => `${h} ơi, ${s} ơi! Quái trốn đầy trên tia số của sư phụ Gấu Trúc. Giúp sư phụ với!`,
    goals: ['Mình tìm đúng số rồi tung chưởng nhé.', 'Tia số bị mất bớt số. Mình đếm tiếp và đếm lùi nhé.', 'Thử thách khó đây! Tia số gần như trống trơn.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(F), ...N, ...[...HOP1, ...FWD, ...BACK, ...BIG, ...MANY.map(([a, b]) => [a, b - a])].flatMap(([a, d]) => fact(a, d)),
      ...LIE.flatMap(t => [...claim(t), ...fact(t[0], t[1])]), ...TRIP.flatMap(([a, b, d]) => [...fact(a, b), ...fact(a + b, -d)])])],
  });
})();


// ===== Nhiệm vụ "Cửa Hàng Đồ Chơi" (tien) — trả tiền bằng xu 1, 2, 5, 10 (xu tưởng tượng): đếm xu, trả đúng giá, ít xu nhất, tiền thừa =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const cap = s => s[0].toUpperCase() + s.slice(1), one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);
  const sum = a => a.reduce((x, y) => x + y, 0), X = n => `${N[n]} xu.`;

  // ---------- đồ chơi (khung 100x100)
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
  const wheel = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4a4560" ${S}/><circle cx="${x}" cy="${y}" r="${r * .35}" fill="#fff"/>`;
  const TOYS = {
    gau: ['Gấu bông', `<g fill="#c98a5a" ${S}><circle cx="28" cy="20" r="11"/><circle cx="72" cy="20" r="11"/><ellipse cx="22" cy="66" rx="10" ry="14"/><ellipse cx="78" cy="66" rx="10" ry="14"/><ellipse cx="34" cy="90" rx="14" ry="8"/><ellipse cx="66" cy="90" rx="14" ry="8"/><ellipse cx="50" cy="70" rx="26" ry="23"/><circle cx="50" cy="35" r="27"/></g><ellipse cx="50" cy="73" rx="15" ry="13" fill="#f3d3ac"/><ellipse cx="50" cy="44" rx="13" ry="10" fill="#f3d3ac"/>${eye(39, 31)}${eye(61, 31)}<ellipse cx="50" cy="40" rx="5" ry="3.5" fill="${K}"/><path d="M44 47q6 5 12 0" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`],
    oto: ['Ô tô', `<path d="M24 46L36 22H66L80 46z" fill="#bfe8ff" ${S}/><path d="M50 22V46" ${S}/><path d="M6 46H88q8 2 8 14v14H4V56q0-8 2-10z" fill="#f0524f" ${S}/><circle cx="90" cy="58" r="5" fill="#ffe680" stroke="${K}" stroke-width="3"/><path d="M44 58h12" ${S}/>${wheel(25, 76, 12)}${wheel(74, 76, 12)}`],
    bong: ['Quả bóng', `<circle cx="50" cy="50" r="42" fill="#fff" ${S}/><path d="M50 50L50 8A42 42 0 0 1 86.400 29z" fill="#f0524f"/><path d="M50 50L86.400 71A42 42 0 0 1 50 92z" fill="#ffd23f"/><path d="M50 50L13.600 71A42 42 0 0 1 13.600 29z" fill="#4aa8ee"/><path d="M50 50V8M50 50L86.400 71M50 50L13.600 71M50 50L86.400 29M50 50V92M50 50L13.600 29" stroke="${K}" stroke-width="3"/><circle cx="50" cy="50" r="42" fill="none" ${S}/><circle cx="50" cy="50" r="9" fill="#fff" ${S}/>`],
    robot: ['Rô bốt', `<path d="M50 18V8" ${S}/><circle cx="50" cy="7" r="5" fill="#f0524f" stroke="${K}" stroke-width="3"/><g fill="#8fb7e8" ${S}><rect x="8" y="54" width="14" height="28" rx="7"/><rect x="78" y="54" width="14" height="28" rx="7"/><rect x="30" y="82" width="14" height="14" rx="3"/><rect x="56" y="82" width="14" height="14" rx="3"/><rect x="24" y="52" width="52" height="32" rx="7"/><rect x="22" y="17" width="56" height="34" rx="10"/></g><rect x="30" y="24" width="40" height="19" rx="8" fill="#fff"/>${eye(40, 33, 5)}${eye(60, 33, 5)}<circle cx="38" cy="67" r="5" fill="#ffd23f"/><circle cx="50" cy="67" r="5" fill="#58c43a"/><circle cx="62" cy="67" r="5" fill="#f0524f"/>`],
    vit: ['Vịt nhựa', `<path d="M10 58q14 6 26-2 4-4 2-10a22 22 0 1 1 38-6q-2 8 6 14 12 10 6 24-6 14-30 14H38Q12 92 10 58z" fill="#ffd83d" ${S}/><path d="M76 32q16-2 18 5-6 8-19 6z" fill="#ff8a3c" ${S}/>${eye(63, 27, 5)}<path d="M36 68q14 14 30-2" fill="none" ${S}/>`],
    dieu: ['Con diều', `<path d="M46 66q-16 8-6 16t-10 14" fill="none" ${S}/><path d="M54 4L86 36 46 70 18 28z" fill="#a56de2" ${S}/><path d="M54 4L46 70 18 28z" fill="#ff8fc0"/><path d="M54 4L46 70M18 28L86 36" ${S}/><path d="M54 4L86 36 46 70 18 28z" fill="none" ${S}/><path d="M34 76l12 4-10 8zM46 84l-10-4-2 11z" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`],
    tau: ['Tàu hỏa', `<path d="M66 38V20h12v18" fill="#ffd23f" ${S}/><circle cx="82" cy="10" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="8" y="20" width="38" height="52" rx="5" fill="#4aa8ee" ${S}/><rect x="17" y="29" width="20" height="18" rx="3" fill="#fff6c9" ${S}/><rect x="44" y="38" width="46" height="34" rx="8" fill="#58c43a" ${S}/><path d="M4 18H50" stroke="${K}" stroke-width="8" stroke-linecap="round"/>${wheel(24, 78, 14)}${wheel(56, 82)}${wheel(80, 82)}`],
    thuyen: ['Thuyền buồm', `<path d="M48 8V68" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M54 12Q86 36 86 60H54z" fill="#fff" ${S}/><path d="M42 22Q22 42 18 60H42z" fill="#ffd23f" ${S}/><path d="M6 68H94L80 90H22z" fill="#f0524f" ${S}/><circle cx="36" cy="79" r="4" fill="#fff"/><circle cx="50" cy="79" r="4" fill="#fff"/><circle cx="64" cy="79" r="4" fill="#fff"/>`],
  };
  const IDS = Object.keys(TOYS), toy = (id, p) => `<span class="K3-p">${pic(TOYS[id][1])}</span><span class="TIEN-tag">${p} xu</span>`, price = (id, p) => [`${TOYS[id][0]} giá`, X(p)];
  // ---------- đồng xu: số to ở giữa, quanh viền có đúng bấy nhiêu chấm
  const COL = { 1: ['#c9784c', '#f0b48c'], 2: ['#8fa2b8', '#dfe8f1'], 5: ['#3fa877', '#aeeccd'], 10: ['#eda31c', '#ffe38a'] }, SIZE = { 1: 84, 2: 90, 5: 96, 10: 100 };
  const coin = v => `<svg viewBox="0 0 100 100" style="width:${SIZE[v]}%;height:${SIZE[v]}%"><circle cx="50" cy="50" r="47" fill="${COL[v][0]}" ${S}/><circle cx="50" cy="50" r="30" fill="${COL[v][1]}"/>${Array.from({ length: v }, (_, i) => { const a = (i / v - .25) * 2 * Math.PI; return `<circle cx="${(50 + 38 * Math.cos(a)).toFixed(1)}" cy="${(50 + 38 * Math.sin(a)).toFixed(1)}" r="4.600" fill="#fff" stroke="${K}" stroke-width="1.500"/>`; }).join('')}<text x="50" y="66" text-anchor="middle" font-size="${v > 9 ? 40 : 46}" font-weight="900" fill="${K}">${v}</text></svg>`;
  const pile = a => `<span class="TIEN-pile">${[...a].sort((x, y) => y - x).map(v => `<i class="TIEN-c" data-v="${v}">${coin(v)}</i>`).join('')}</span>`;
  const candies = n => ({ 1: [[50, 50]], 2: [[28, 50], [72, 50]], 5: [[24, 22], [76, 22], [50, 50], [24, 78], [76, 78]] })[n].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.86)" stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M-10 0l-13-9v18zM10 0l13-9v18z" fill="#ffd23f"/><circle r="12" fill="#ff6fa5"/><path d="M-6-4q6-6 12 0" fill="none" stroke="#fff"/></g>`).join('');

  const P = {
    pay: 'Con đưa đúng số tiền vào khay nhé.', inTray: 'Trong khay có', inBag: 'Túi này có', all: 'Tất cả là', less: 'Như vậy còn thiếu tiền.', more: 'Như vậy là thừa tiền.', lots: 'Nhiều quá, hơn hai mươi xu rồi!',
    each: 'Con đếm từng đồng xu, tới đúng giá thì dừng nhé.', big: 'Con bắt đầu từ xu to nhất, rồi đếm tiếp nhé.', just: 'Vừa đủ tiền rồi!',
    count: 'Trong túi có mấy xu?', once: 'Con chỉ vào từng đồng xu, mỗi đồng đếm một lần nhé.', chose: 'Con chọn',
    bag: 'Túi nào có vừa đủ tiền mua món này?', candy: 'Một cái kẹo giá một xu. Đồng xu này mua được mấy cái kẹo?', dots: 'Con nhìn số và đếm chấm trên đồng xu nhé.', bin: 'Rổ con chọn có',
    total: 'Chỗ xu này là mấy xu?', notCount: 'Đó là số đồng xu. Mình phải cộng các số ghi trên xu.', rest: 'Con cộng nốt đồng xu cuối nhé.',
    buy: 'Món nào giá vừa đúng bằng số tiền này?', dear: 'Món con chọn đắt hơn số tiền này.', cheap: 'Mua món con chọn thì vẫn thừa tiền.', picked: 'Món con chọn giá',
    most: 'Túi nào có nhiều tiền nhất?', many: 'Túi này nhiều đồng xu, nhưng số trên xu lại nhỏ.', still: 'Vẫn còn túi nhiều tiền hơn.', worth: 'Con biết vì mình cộng số ghi trên xu.',
    find: 'Con tìm hết các túi có đúng', few: 'Con trả đúng giá, mà dùng ít đồng xu nhất nhé.', fewer: 'Đúng tiền rồi. Nhưng vẫn có cách dùng ít đồng xu hơn.', swap: 'Con chọn trước đồng xu to nhất mà không quá giá nhé.', only: 'Chỉ cần',
    gave: 'Khách đưa', back: 'Con trả lại tiền thừa cho khách nhé.', on: 'Con đếm tiếp từ giá tiền, tới số tiền khách đưa.', steps: 'Đếm thêm mấy số thì trả lại bấy nhiêu xu.',
    two: 'Mình muốn mua cả hai món. Tiền có đủ không?', yes: 'Đủ', no: 'Không đủ', have: 'Mình có', cmp: 'Con so xem, tiền mình có ít hơn giá hai món không?', enough: 'Vậy là đủ tiền mua cả hai món.', short: 'Vậy là thiếu tiền mua cả hai món.',
    check: 'Có hai khay trả sai tiền. Con tìm giúp bà nhé.', fine: 'Khay này trả đúng rồi. Con tìm khay trả sai nhé.',
    got: 'Bà trả lại', rev: 'Món đồ này giá mấy xu?', take: 'Từ số tiền khách đưa, mình bớt đi tiền trả lại.', remain: 'Con đếm phần còn sáng nhé. Đó là giá tiền.',
    next: 'Mua xong, tiền còn lại đủ mua món nào nữa?', left: 'Con lấy số tiền có, trừ đi giá món đầu.', over: 'Tiền còn lại không đủ mua món đó.',
    end: 'Khách nào cũng vui! Con trả tiền và tính tiền giỏi lắm!',
  };
  const candy = n => `${N[n]} cái kẹo.`, coinName = n => `Đồng xu số ${N[n]}.`, only = n => `${N[n]} đồng xu.`;
  const plus = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, minus = (a, b) => `${cap(N[a])} trừ ${N[b]} bằng ${N[a - b]}.`;
  const SUB = [[10, 7], [10, 6], [10, 8], [10, 4], [20, 17], [20, 16], [20, 18]];
  const TWO = [[[10], 6, 5], [[10], 4, 5], [[10, 2], 7, 5], [[10, 2], 8, 5], [[10, 5], 9, 7], [[10, 5], 8, 6]];
  const FIND = [[6, [[5, 1], [2, 2, 2], [2, 2, 1, 1]], [[5, 2], [2, 2, 1], [5]]], [7, [[5, 2], [5, 1, 1], [2, 2, 2, 1]], [[5, 1], [2, 2, 2], [5, 2, 1]]], [8, [[5, 2, 1], [2, 2, 2, 2], [5, 1, 1, 1]], [[5, 2], [5, 2, 2], [2, 2, 2, 1]]], [10, [[10], [5, 5], [5, 2, 2, 1]], [[5, 2, 2], [5, 5, 1], [5, 2, 1, 1]]]];
  const BAD = [[12, [[10, 2], [5, 5, 2], [10, 1, 1], [5, 5, 1, 1]], [[10, 1], [5, 5, 2, 1], [10, 2, 1]]], [13, [[10, 2, 1], [5, 5, 2, 1], [10, 1, 1, 1], [5, 5, 1, 1, 1]], [[10, 2], [5, 5, 2, 2], [10, 2, 2]]], [15, [[10, 5], [5, 5, 5], [10, 2, 2, 1], [5, 5, 2, 2, 1]], [[10, 2, 2], [5, 5, 2, 2], [10, 5, 1]]]];
  const MOST = [[[5], [1, 1, 1, 1], [2, 1]], [[5, 2], [2, 2, 2], [1, 1, 1, 1, 1]], [[10], [5, 2, 1], [2, 2, 2, 2]], [[5, 5], [2, 2, 2, 1, 1], [5, 1, 1]]];
  const SUMS = [[5, 2], [5, 1, 1], [5, 2, 2], [5, 5, 2], [10, 2, 1], [10, 5]], BUY = [[5, 2, 1], [5, 5, 1], [10, 2, 2], [5, 2, 2], [10, 5, 1]];

  const CSS = `
.q_tien3 .K3-main{right:200px}
.TIEN-c,.TIEN-coin{display:flex;align-items:center;justify-content:center;border-radius:50%;transition:transform .25s;font-style:normal}
.TIEN-coin{width:80px;height:80px;padding:0;border:0;background:none;touch-action:none}
.TIEN-c{width:64px;height:64px}
.TIEN-c svg,.TIEN-coin svg{display:block;filter:drop-shadow(0 4px 0 rgba(43,33,64,.35))}
.TIEN-pile{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:center}
.TIEN-big .TIEN-c{width:112px;height:112px}
.TIEN-purse{background:#b77be8;border:6px solid ${K};border-radius:40px 40px 64px 64px;box-shadow:0 9px 0 ${K};padding:44px 34px 26px;position:relative;max-width:640px}
.TIEN-purse:before{content:"";position:absolute;left:26px;right:26px;top:14px;border-top:6px dashed #fff;opacity:.8}
.TIEN-tag{background:#ffd23f;border:5px solid ${K};border-radius:14px 26px 26px 14px;padding:0 20px 0 16px;font-size:38px;line-height:46px;font-weight:900;color:${K};white-space:nowrap}
.TIEN-toy{width:206px;height:226px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#fffaf0;border:6px solid ${K};border-radius:32px;box-shadow:0 9px 0 ${K};box-sizing:border-box;flex:none;transition:transform .25s}
.TIEN-toy .K3-p{width:142px;height:142px}
.TIEN-row{display:flex;gap:16px;align-items:center;justify-content:center}
.TIEN-tray{width:596px;height:226px;box-sizing:border-box;border:6px solid ${K};border-radius:36px;background:#8fe0d2;box-shadow:inset 0 10px 0 rgba(43,33,64,.18),0 9px 0 ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center;padding:6px}
.TIEN-tray.over{background:#fff1a8}
.TIEN-wal{box-sizing:border-box;background:#b77be8;border:6px solid ${K};border-radius:26px 26px 50px 50px;box-shadow:0 9px 0 ${K};padding:12px 24px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:560px}
.TIEN-hole{width:80px;height:80px;border-radius:50%;background:rgba(43,33,64,.22)}
.q_tien3 .K3-card.pic{width:236px;height:226px}
.q_tien3 .K3-card.pic .K3-p{width:138px;height:138px}
.q_tien3 .Q-bin>.K3-p{width:164px;height:164px}
.TIEN-cust{display:flex;align-items:center;gap:12px;font-size:64px;line-height:80px;background:#fffaf0;border:5px solid ${K};border-radius:44px;padding:0 24px}
.TIEN-cust .TIEN-c{width:72px;height:72px}
.TIEN-grid{display:grid;grid-template-columns:repeat(3,216px);gap:22px 16px;align-self:flex-start;margin-left:36px}
.TIEN-bag{height:172px;background:#d9b3f7;border:6px solid ${K};border-radius:30px 30px 52px 52px;box-shadow:0 8px 0 ${K};padding:6px;display:flex;align-items:center;justify-content:center}
.TIEN-bag.tray{background:#8fe0d2;border-radius:30px}
.K3-root .TIEN-bag.found{pointer-events:none;border-radius:34px}
.TIEN-bag .TIEN-c{width:58px;height:58px}
.TIEN-fr{display:grid;grid-template-columns:repeat(10,46px);gap:8px;background:#fffaf0;border:6px solid ${K};border-radius:26px;padding:14px 18px;z-index:40}
.TIEN-fr.over{position:absolute;left:50%;bottom:60px;transform:translateX(-50%) scale(1.15);box-shadow:0 0 0 900px rgba(43,33,64,.25)}
.TIEN-fr i{width:46px;height:46px;border-radius:50%;box-sizing:border-box;border:4px solid ${K};background:#ffc93c;transition:.3s}
.TIEN-fr i.t{background:#ff7aa8}.TIEN-fr i.off{background:#eee;opacity:.35;transform:scale(.7)}
.TIEN-goal{background:#fffaf0;border:6px solid ${K};border-radius:30px;padding:4px 34px;font-size:64px;font-weight:900;line-height:76px}
`;
  const shelf = (x, y, w, ids) => `<g>${ids.map((id, i) => `<svg x="${x + 8 + i * 100}" y="${y - 90}" width="88" height="88" viewBox="0 0 100 100">${TOYS[id][1]}</svg>`).join('')}<rect x="${x}" y="${y}" width="${w}" height="18" rx="6" fill="#b8733f" ${S}/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeefd"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 120}" y="0" width="60" height="800" fill="#bfe6fa"/>`).join('')}${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 0h80v62a40 34 0 0 1-80 0z" fill="${i % 2 ? '#fff' : '#ff8a5c'}" stroke="${K}" stroke-width="4"/>`).join('')}<g opacity=".8">${shelf(14, 250, 212, ['gau', 'tau'])}${shelf(14, 400, 212, ['bong', 'dieu'])}${shelf(1090, 430, 180, ['vit'])}${shelf(1090, 570, 180, ['robot'])}</g><path d="M0 664h1280v136H0z" fill="#d99a5f"/><path d="M0 650h1280v26H0z" fill="#b8733f" stroke="${K}" stroke-width="4"/>${[160, 480, 800, 1120].map(x => `<path d="M${x} 676V800" stroke="#b8733f" stroke-width="6"/>`).join('')}</svg>`;

  function rounds(c, lv) {
    const bag = G.shuffle(IDS); let bi = 0; const T = () => bag[bi++ % bag.length];
    const coinsOf = el => [...el.querySelectorAll('.TIEN-c,.TIEN-coin')].sort((a, b) => b.dataset.v - a.dataset.v);
    // đếm dồn: sáng từng xu và đọc tổng tới lúc đó
    const tally = async (els, stop = 0) => { let t = 0; for (const e of stop ? els.slice(0, -stop) : els) { t += +e.dataset.v; if (t > 20) return; await c.lit(e, N[t]); } };
    const purse = a => G.el('div', 'TIEN-purse TIEN-big', pile(a)), toyEl = (id, p) => G.el('div', 'TIEN-toy', toy(id, p));
    const frame = (n, a, over) => { const f = G.el('div', 'TIEN-fr' + (over ? ' over' : ''), Array.from({ length: n }, (_, i) => `<i class="${i < a ? 't' : ''}"></i>`).join('')); return f; };

    // Tự trả tiền. mode: pay | few (ít xu nhất) | back (trả lại tiền thừa; paid = khách đưa)
    const pay = (n, mode = 'pay', paid = 0) => () => {
      const id = T(), goal = paid ? paid - n : n, vals = lv === 1 ? Array(8).fill(1) : paid ? [10, 5, 2, 2, 2, 1, 1, 1] : [10, 5, 5, 2, 2, 2, 1, 1, 1, 1];
      let all = [], tray, wal, box;
      const home = e => e._hole.appendChild(e), inn = () => all.filter(e => e.parentNode === tray), tot = () => sum(inn().map(e => +e.dataset.v)), put = e => tray.appendChild(e);
      const best = () => { let r = goal; return all.filter(e => +e.dataset.v <= r && (r -= +e.dataset.v, true)); };   // xu 1, 2, 5, 10: lấy to trước là ít xu nhất
      const least = best0(goal);
      return c.make({
        key: `${mode}-${paid ? paid + '-' : ''}${n}`, label: paid ? `Trả lại tiền: ${paid} - ${n}` : `Trả ${n} xu` + (mode === 'few' ? ', ít đồng xu nhất' : lv === 1 ? ' bằng xu 1' : ''), skill: paid ? 'toan.tru' : undefined,
        build(host, api) {
          box = host; const row = G.el('div', 'TIEN-row'); tray = G.el('div', 'TIEN-tray'); wal = G.el('div', 'TIEN-wal'); row.append(toyEl(id, n), tray);
          if (paid) host.appendChild(G.el('div', 'TIEN-cust', '🙋' + pile(Array(paid / 10).fill(10))));
          host.append(row, wal);
          wal.style.width = vals.length === 8 ? '406px' : '492px';
          all = vals.map(v => {
            const e = G.el('button', 'TIEN-coin', coin(v)); e.dataset.v = v; e.setAttribute('aria-label', v + ' xu'); e._hole = G.el('div', 'TIEN-hole'); wal.appendChild(e._hole); home(e);
            return api.drag(e, { targets: () => [tray, wal], drop: t => { if (t === tray) put(e); else if (t === wal) home(e); }, tap: () => (e.parentNode === tray ? home : put)(e) });
          });
        },
        ready: () => inn().length > 0,
        check: () => tot() !== goal ? { s: tot() } : mode !== 'few' || inn().length === least || { many: 1 },
        reset: () => all.forEach(home),
        wrong: () => { all.forEach(home); if (mode !== 'few') return put(all[all.length - 1]), goal === 1 && put(all[all.length - 2]); let r = goal; const small = [...all].reverse(); for (let m = 1; m < 1 << all.length; m++) { const s = small.filter((e, i) => m >> i & 1); if (sum(s.map(e => +e.dataset.v)) === goal && s.length > least) return s.forEach(put); } put(all[r > 1 ? all.length - 1 : 0]); },
        solve: async fast => { all.forEach(home); let t = 0; for (const e of best()) { put(e); t += +e.dataset.v; if (!fast) { G.sfx('pop'); await c.lit(e, N[t]); } } },
        ask: () => c.say(paid ? [...price(id, n), P.gave, X(paid), P.back] : [...price(id, n), mode === 'few' ? P.few : P.pay]),
        explain: async r => {
          if (r.many) { await c.lit(inn(), P.fewer); await c.say(P.swap); return; }
          if (r.s > 20) await c.say(P.lots); else { await tally(coinsOf(tray)); await c.say([P.inTray, X(r.s), r.s < goal ? P.less : P.more]); }
          if (!paid) return c.say(lv === 1 ? P.each : P.big);
          const f = frame(paid, n, true); box.appendChild(f); await c.say(P.on); for (let i = n; i < paid; i++) await c.lit(f.children[i], N[i + 1]); await c.say(P.steps); f.remove();
        },
        brief: async r => { if (r.many) await c.say(P.fewer); else if (r.s > 20) await c.say(P.lots); else await c.say([P.inTray, X(r.s), r.s < goal ? P.less : P.more]); },
        after: async () => { if (paid) return c.lit(tray, minus(paid, n)); await tally(coinsOf(tray)); await c.say(mode === 'few' ? [P.only, only(least)] : P.just); },
      });
    };
    function best0(g) { let k = 0; for (const v of [10, 5, 2, 1]) while (g >= v) { g -= v; k++; } return k; }

    // mức 1: đếm xu 1 trong ví
    const countQ = n => () => {
      const box = purse(Array(n).fill(1));
      return c.choice({
        key: 'dem-' + n, label: `Đếm ${n} đồng xu 1`, scene: box, options: [n, n + 1, n - 1].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say(P.count), explain: async o => { await c.say([P.chose, N[o.x], P.once]); await tally(coinsOf(box)); }, brief: () => tally(coinsOf(box)), after: () => c.lit(coinsOf(box), [P.all, X(n)]),
      });
    };
    const bagQ = n => () => {
      const id = T(), t = toyEl(id, n);
      return c.choice({
        key: 'tui-' + n, label: `Chọn túi có ${n} xu`, scene: t, options: [n, n - 2, n + 2].map(x => ({ x, ok: x === n, cls: 'pic', html: pile(Array(x).fill(1)) })),
        ask: () => c.say([...price(id, n), P.bag]), explain: async (o, el) => { await tally(coinsOf(el)); await c.say([P.inBag, X(o.x), o.x < n ? P.less : P.more]); },
        brief: o => c.say([P.inBag, X(o.x), o.x < n ? P.less : P.more]), after: async el => { await tally(coinsOf(el)); await c.say(P.just); },
      });
    };
    const candyQ = () => c.sort({
      key: 'keo', label: 'Giá trị của xu 1, 2, 5', bins: [1, 2, 5].map(v => ({ id: v, html: `<span class="K3-p">${pic(candies(v))}</span>` })),
      items: [1, 2, 5, ...some([2, 5], 1)].map(v => ({ bin: v, html: `<span class="K3-p">${coin(v)}</span>` })), ask: () => c.say(P.candy), show: it => c.say(coinName(it.bin)),
      explain: async (it, bin, api) => { await c.say([P.bin, candy(bin.id)]); await c.lit(api.el, P.dots); }, placed: it => c.say(candy(it.bin)),
    });
    // mức 2
    const sumQ = a => () => {
      const n = sum(a), box = purse(a), opts = [n, a.length, n - 1];
      return c.choice({
        key: 'tong-' + a.join('-'), label: a.join(' + '), skill: 'toan.cong', scene: box, options: opts.map(x => ({ x, ok: x === n, cls: 'num', html: x })), ask: () => c.say(P.total),
        explain: async o => { await c.say([P.chose, N[o.x], o.x === a.length ? P.notCount : P.big]); await tally(coinsOf(box), 1); await c.lit(coinsOf(box).pop(), P.rest); },
        brief: () => tally(coinsOf(box)), after: async () => { await tally(coinsOf(box)); await c.say([P.all, X(n)]); },
      });
    };
    const buyQ = a => () => {
      const n = sum(a), box = purse(a), t = some(IDS, 3);
      return c.choice({
        key: 'mua-' + n, label: `Có ${a.join(' + ')} xu, mua vừa hết`, scene: box, options: [n, n + 2, n - 1].map((x, i) => ({ x, ok: x === n, cls: 'pic', html: toy(t[i], x) })), ask: () => c.say(P.buy),
        explain: async o => { await c.say([P.picked, X(o.x), P.big]); await tally(coinsOf(box)); await c.say(o.x > n ? P.dear : P.cheap); }, brief: o => c.say(o.x > n ? P.dear : P.cheap), after: () => c.lit(coinsOf(box), [P.all, X(n), P.just]),
      });
    };
    const mostQ = L => () => c.choice({
      key: 'nhieu-' + L[0].join('-'), label: `Túi nhiều tiền nhất (${sum(L[0])} xu)`, options: L.map((a, i) => ({ a, ok: !i, cls: 'pic', html: pile(a) })), ask: () => c.say(P.most),
      explain: async (o, el) => { await tally(coinsOf(el)); await c.say([P.inBag, X(sum(o.a)), o.a.length > L[0].length ? P.many : P.still]); }, brief: () => c.say(P.still),
      after: async el => { await tally(coinsOf(el)); await c.say(P.worth); },
    });
    // tìm túi đúng tiền (mức 2) hoặc khay sai tiền (mức 3)
    const findQ = ([n, good, bad], wrongOnes) => () => {
      const id = T(), box = G.el('div', 'Q-stack'), grid = G.el('div', 'TIEN-grid');
      const L = wrongOnes ? [...good.map(a => [a, 0]), ...some(bad, 2).map(a => [a, 1])] : [...good.map(a => [a, 1]), ...bad.map(a => [a, 0])];
      const tg = G.shuffle(L).map(([a, ok]) => { const el = G.el('button', 'TIEN-bag' + (wrongOnes ? ' tray' : ''), pile(a)); grid.appendChild(el); return { a, el, ok: !!ok }; });
      box.append(wrongOnes ? toyEl(id, n) : G.el('div', 'TIEN-goal', n + ' xu'), grid);
      const tell = async t => { const s = sum(t.a); await tally(coinsOf(t.el)); await c.say([wrongOnes ? P.inTray : P.inBag, X(s)]); return s; };
      return c.tap({
        key: (wrongOnes ? 'saikhay-' : 'timtui-') + n, label: wrongOnes ? `Tìm khay trả sai ${n} xu` : `Tìm các túi có ${n} xu`, scene: box, targets: tg, reshuffle: () => G.shuffle(tg).forEach(t => grid.appendChild(t.el)),
        ask: () => c.say(wrongOnes ? [...price(id, n), P.check] : [P.find, X(n)]),
        explain: async t => { const s = await tell(t); await c.say(wrongOnes ? P.fine : s < n ? P.less : P.more); }, brief: t => c.say(wrongOnes ? P.fine : sum(t.a) < n ? P.less : P.more),
        found: async t => { const s = await tell(t); if (wrongOnes) await c.say(s < n ? P.less : P.more); }, after: () => c.say(P.worth),
      });
    };
    // mức 3
    const twoQ = ([m, a, b]) => () => {
      const M = sum(m), ok = M >= a + b, i = T(), j = T(), box = G.el('div', 'Q-stack'), row = G.el('div', 'TIEN-row'), ta = toyEl(i, a), tb = toyEl(j, b), pu = purse(m); pu.style.padding = '34px 34px 18px';
      row.append(ta, G.el('div', 'TIEN-goal', '+'), tb); box.append(row, pu);
      return c.choice({
        key: `haimon-${M}-${a}-${b}`, label: `Có ${M} xu, mua món ${a} và ${b}`, skill: 'toan.cong', scene: box,
        options: [[1, '👍', P.yes], [0, '👎', P.no]].map(([v, e, t]) => ({ ok: !!v === ok, html: `<span style="font-size:70px;line-height:80px">${e}</span><span>${t}</span>` })),
        ask: async () => { await c.lit(ta, price(i, a)); await c.lit(tb, price(j, b)); await c.lit(pu, [P.have, X(M)]); await c.say(P.two); },
        explain: async () => { await c.lit([ta, tb], plus(a, b)); await c.lit(coinsOf(pu), [P.have, X(M)]); await c.say(P.cmp); },
        brief: () => c.say([plus(a, b), P.have, X(M)]), after: () => c.say([plus(a, b), ok ? P.enough : P.short]),
      });
    };
    const cust = n => G.el('div', 'TIEN-cust', '🙋' + pile(Array(n / 10).fill(10)));
    const revQ = ([paid, n]) => () => {
      let rest = paid - n; const back = rest, id = T(), box = G.el('div', 'Q-stack'), row = G.el('div', 'TIEN-row'), g = [5, 2, 1].flatMap(v => { const r = []; while (rest >= v) { r.push(v); rest -= v; } return r; });
      const a = cust(paid), b = G.el('div', 'TIEN-cust', '👵' + pile(g)); row.append(a, toyEl(id, '❓'), b); box.appendChild(row); let f = null;
      const show = async () => { if (f) f.remove(); f = frame(paid, paid); box.appendChild(f); await c.lit(a, P.take); for (let i = paid - 1; i >= n; i--) { f.children[i].classList.add('off'); G.sfx('pop'); await c.nap(260); } await c.say(P.remain); };
      return c.choice({
        key: `gia-${paid}-${back}`, label: `Đưa ${paid}, trả lại ${back}, giá mấy`, skill: 'toan.tru', scene: box, options: [n, back, n + 1].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: async () => { await c.lit(a, [P.gave, X(paid)]); await c.lit(b, [P.got, X(back)]); await c.say(P.rev); }, explain: async o => { await c.say([P.chose, N[o.x]]); await show(); }, brief: () => c.say(P.remain), after: () => c.say(minus(paid, back)),
      });
    };
    const nextQ = ([m, n]) => () => {
      const left = m - n, id = T(), t = some(IDS.filter(x => x !== id), 3), box = G.el('div', 'TIEN-row'), a = purse(Array(m / 10).fill(10)), b = toyEl(id, n); a.style.padding = '44px 24px 26px'; box.append(a, G.el('div', 'TIEN-goal', '➜'), b);
      return c.choice({
        key: `conlai-${m}-${n}`, label: `Có ${m}, mua món ${n}, còn mua được gì`, skill: 'toan.tru', scene: box, options: [left, left + 1, left + 3].map((x, i) => ({ x, ok: !i, cls: 'pic', html: toy(t[i], x) })),
        ask: async () => { await c.lit(a, [P.have, X(m)]); await c.lit(b, price(id, n)); await c.say(P.next); }, explain: async o => { await c.say([P.picked, X(o.x), P.left, minus(m, n)]); await c.say(P.over); }, brief: () => c.say([minus(m, n), P.over]), after: () => c.say(minus(m, n)),
      });
    };

    const R = some(SUB, 2);
    if (lv === 1) { const [a, b] = some([3, 4, 5, 6, 7], 2); return [countQ(one([3, 4, 5, 6])), pay(Math.min(a, b)), bagQ(one([3, 4])), candyQ, pay(Math.max(a, b))]; }
    if (lv === 2) return [sumQ(one(SUMS)), pay(one([6, 7, 8, 9])), mostQ(one(MOST)), buyQ(one(BUY)), pay(one([11, 12, 13, 14, 16, 17])), findQ(one(FIND))];

    return [pay(one([6, 7, 11, 12, 15]), 'few'), pay(R[0][1], 'back', R[0][0]), twoQ(one(TWO)), findQ(one(BAD), true), one([revQ, nextQ])(R[1]), pay(one([8, 9, 13, 14, 16, 17]), 'few')];
  }

  G.Q.add({
    id: 'tien', area: 'toan', skill: 'toan.tien', trains: ['toan.cong', 'toan.tru'],
    title: 'Cửa Hàng Đồ Chơi', icon: '🧸', who: '👵',
    story: (h, s) => `${h} ơi, ${s} ơi! Cửa hàng đông khách quá. Giúp bà tính tiền với!`,
    goals: ['Mình tập đếm xu để mua đồ chơi nhé.', 'Mình cộng các đồng xu khác nhau để trả đúng giá nhé.', 'Thử thách khó đây! Mình trả thật ít xu và tính tiền thừa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Array.from({ length: 20 }, (_, i) => X(i + 1)), ...IDS.map(i => `${TOYS[i][0]} giá`), ...[1, 2, 5].flatMap(v => [candy(v), coinName(v)]), ...[2, 3, 4].map(only), ...TWO.map(([, a, b]) => plus(a, b)), ...SUB.flatMap(([a, b]) => [minus(a, b), minus(a, a - b)])])],
  });
})();


// ===== Nhiệm vụ "Phiên Chợ Quê" (tienviet) — nhận tờ một, hai, năm, mười, hai mươi nghìn đồng; so giá trị; trả đúng giá; đổi tiền; thối tiền =====
// Tờ tiền vẽ cách điệu: chỉ có nền gần màu tờ thật, số to và ngôi sao trò chơi. Mọi số trong mã tính bằng nghìn đồng.
(function () {
  const { pic } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['toan.tienviet'] = 'Nhận tiền Việt Nam';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], sum = a => a.reduce((x, y) => x + y, 0);
  const X = n => `${N[n]} nghìn.`;

  // ---------- tờ tiền: 1 tím, 2 nâu, 5 xanh lơ sẫm, 10 nâu trên nền vàng xanh, 20 xanh lam
  const COL = { 1: ['#b995dc', '#e6d6f6'], 2: ['#b98563', '#ecd3bf'], 5: ['#5f9fae', '#cbe5ea'], 10: ['#c3b840', '#f3eeb0'], 20: ['#3f86e8', '#c5defd'] }, INK = { 1: '#4d2377', 2: '#5a2d12', 5: '#0f4653', 10: '#59330b', 20: '#0c3a86' };
  const note = v => `<svg viewBox="0 0 200 110"><rect x="4" y="4" width="192" height="102" rx="18" fill="${COL[v][0]}" ${S}/><rect x="17" y="17" width="166" height="76" rx="11" fill="${COL[v][1]}"/><path transform="translate(-26 62) scale(.75)" d="M168 21l3.500 7 7.500 1-5.500 5.300 1.300 7.700-6.800-3.600-6.800 3.600 1.300-7.700-5.500-5.300 7.500-1z" fill="#ffd23f" stroke="${K}" stroke-width="1.500"/><text x="100" y="${v > 9 ? 68 : 72}" text-anchor="middle" font-size="${v > 9 ? 46 : 62}" font-weight="900" fill="${INK[v]}">${v}.000</text></svg>`;
  const bill = v => `<i class="TV-n" data-v="${v}">${note(v)}</i>`, pile = a => `<span class="TV-pile">${a.map(bill).join('')}</span>`;

  // ---------- hàng ở chợ: [hình, tên, giá thấp nhất, giá cao nhất]
  const GOODS = { keo: ['🍬', 'Cái kẹo', 1, 2], chuoi: ['🍌', 'Quả chuối', 2, 3], trung: ['🥚', 'Quả trứng', 3, 4], but: ['✏️', 'Bút chì', 3, 6], kem: ['🍦', 'Cây kem', 5, 10], ngo: ['🌽', 'Bắp ngô', 5, 10], bong: ['🎈', 'Bóng bay', 6, 12], vo: ['📒', 'Quyển vở', 7, 14], nuoc: ['🥤', 'Cốc nước', 8, 15], mi: ['🥖', 'Bánh mì', 10, 18], dua: ['🍉', 'Dưa hấu', 15, 20] };
  const fit = n => Object.keys(GOODS).filter(k => GOODS[k][2] <= n && n <= GOODS[k][3]);
  // chọn món hợp giá, cố không trùng món
  const goods = ps => { let r; for (let t = 0; t < 60; t++) { r = ps.map(p => one(fit(p))); if (new Set(r).size === r.length) break; } return r; };
  const price = (g, n) => [`${GOODS[g][1]} giá`, X(n)];
  const ware = (g, n) => `<span class="K3-p">${pic(GOODS[g][0])}</span><span class="TV-tag">${n} nghìn</span>`;

  const P = {
    which: 'Con đưa tờ tiền nào?', chose: 'Con chọn tờ', look: 'Con nhìn số đứng trước dấu chấm nhé.', blue: 'Hai tờ xanh gần giống nhau. Con nhìn kỹ số nhé.', zeros: 'Trước dấu chấm có hai chữ số.', know: 'Con biết vì con đọc số trên tờ tiền.',
    wind: 'Gió thổi bay tiền rồi! Con nhặt hết các tờ', here: 'Đây là tờ', all: 'Tất cả là',
    bin: 'Món này trả bằng tờ nào?', binNo: 'Giá và tờ tiền phải cùng số.',
    big: 'Tờ nào có giá trị lớn nhất?', bigNo: 'Vẫn còn tờ lớn hơn.', bigWhy: 'Số càng lớn thì mua được càng nhiều.',
    more: 'Chồng nào có nhiều tiền nhất?', pileIs: 'Chồng này có', moreNo: 'Vẫn còn chồng nhiều tiền hơn.', many: 'Nhiều tờ chưa chắc đã nhiều tiền.', moreWhy: 'Con biết vì con cộng tiền, không đếm số tờ.',
    pay: 'Con đặt đúng số tiền vào khay nhé.', tray: 'Trong khay có', less: 'Như vậy còn thiếu tiền.', over: 'Như vậy là thừa tiền.', lots: 'Nhiều quá, hơn hai mươi nghìn rồi!', tip: 'Con đặt tờ lớn trước, rồi thêm tờ nhỏ.', payWhy: 'Con biết vì cộng các tờ lại vừa bằng giá.',
    swap: 'Con đổi tờ này lấy các tờ nhỏ hơn nhé.', swapTip: 'Hai bên phải bằng tiền nhau.', swapWhy: 'Nhiều tờ hơn, mà số tiền vẫn bằng nhau.', noteIs: 'Đây là tờ',
    way: 'Đây là cách một. Con trả bằng cách khác nhé.', same: 'Cách này giống cách một rồi.', sameTip: 'Con đổi một tờ lấy vài tờ nhỏ nhé.', wayWhy: 'Hai cách khác nhau, mà số tiền bằng nhau.',
    need: 'Con đưa thêm tờ nào cho vừa đủ?', needTip: 'Con đếm tiếp từ số tiền trong khay tới giá.', needWhy: 'Con biết vì thêm tờ này là vừa bằng giá.', add: 'Thêm',
    order: 'Con xếp từ ít tiền đến nhiều tiền nhé.', orderNo: 'Con tìm chồng ít tiền nhất còn lại.',
    gave: 'Khách đưa', back: 'Con thối lại tiền thừa cho khách nhé.', on: 'Mình đếm tiếp từ giá, tới số khách đưa.', backWhy: 'Con biết vì giá cộng tiền thừa bằng tiền khách đưa.',
    have: 'Mình có', cart: 'Mình mua đủ được giỏ nào?', cartNo: 'Giỏ này đắt hơn tiền mình có.', cartWhy: 'Con biết vì giỏ này không quá số tiền mình có.',
    end: 'Phiên chợ vui quá! Con nhận tiền và trả tiền giỏi lắm!',
  };

  // ---------- kho câu
  const CMP = [[5, 2, 1], [10, 5, 2], [20, 5, 1], [10, 2, 1], [20, 10, 5]];
  const MORE = [[[5], [2, 2], [1, 1, 1, 1]], [[10], [2, 2, 2, 2], [5, 2, 1, 1]], [[20], [5, 5, 5], [10, 5, 2, 1]], [[5, 5], [2, 2, 2, 2], [5, 1, 1, 1]], [[2, 2, 2], [5], [1, 1, 1, 1]], [[5, 5, 2], [10], [2, 2, 2, 2]]];
  const WAYS = [[5, [5]], [6, [5, 1]], [7, [5, 2]], [9, [5, 2, 2]], [10, [10]], [12, [10, 2]], [15, [10, 5]]];
  const NEED = [[7, [2, 2, 1]], [9, [5, 2]], [8, [5, 2]], [12, [5, 5]], [12, [5, 2]], [14, [2, 2]], [16, [10, 1]], [17, [5, 2]], [15, [10, 2, 1]], [16, [5, 5, 1]]];
  const ORD = [[[1, 1, 1], [2, 2], [5]], [[2, 2, 2], [5, 2], [10]], [[2, 2, 2, 2], [10], [5, 5, 2]], [[1, 1, 1, 1], [5], [2, 2, 2]], [[5, 2, 1, 1], [10, 5], [20]]];
  const BACK = [[5, 3], [5, 2], [10, 7], [10, 6], [10, 8], [10, 5], [20, 17], [20, 16], [20, 18], [20, 15]];
  const CART = [[[10], [3, 6], [5, 7], [4, 8]], [[5, 5], [2, 7], [5, 6], [3, 9]], [[10, 5], [10, 4], [12, 5], [8, 9]], [[10, 2], [5, 6], [3, 10], [7, 8]], [[5, 2, 1], [3, 5], [6, 3], [4, 7]]];

  const CSS = `
.TV-n{display:block;font-style:normal;width:104px;height:57px;flex:none;transition:transform .25s;border-radius:12px}
.TV-n svg,.TV-b svg{display:block;width:100%;height:100%}
.TV-pile{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-content:center}
.q_tienviet3 .K3-card.pic{width:240px;height:216px}
.q_tienviet3 .K3-card.TV-one .TV-n{width:212px;height:117px}
.q_tienviet3 .Q-bin .TV-n{width:204px;height:112px}
.q_tienviet3 .Q-item .K3-p{width:112px;height:112px}
.TV-tag{background:#ffd23f;border:4px solid ${K};border-radius:12px 24px 24px 12px;padding:0 16px 0 12px;font-size:32px;line-height:42px;font-weight:900;color:${K};white-space:nowrap}
.TV-ware{width:190px;height:196px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#fffaf0;border:6px solid ${K};border-radius:30px;box-shadow:0 8px 0 ${K};flex:none;transition:transform .25s}
.TV-ware .K3-p{width:116px;height:116px}
.TV-ware.big{width:270px;height:280px}.TV-ware.big .K3-p{width:184px;height:184px}.TV-ware.big .TV-tag{font-size:46px;line-height:58px}
.TV-ware .TV-n{width:166px;height:91px}
.TV-row{display:flex;gap:16px;align-items:center;justify-content:center}
.TV-tray{width:590px;height:196px;box-sizing:border-box;border:6px solid ${K};border-radius:32px;background:#e9c48c;box-shadow:inset 0 9px 0 rgba(43,33,64,.18),0 8px 0 ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:6px 4px;padding:4px}
.TV-tray.over{background:#fff1a8}
.TV-tray>.TV-n{width:150px;height:82px}
.TV-wal{width:592px;box-sizing:border-box;background:#8fc79a;border:6px solid ${K};border-radius:28px;box-shadow:0 8px 0 ${K};padding:8px 6px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 4px}
.TV-hole{width:136px;height:78px;border-radius:14px;background:rgba(43,33,64,.16)}
.TV-b{width:136px;height:78px;padding:0;border:0;background:none;touch-action:none;border-radius:14px;transition:transform .25s}
.TV-top{display:flex;align-items:center;gap:14px;background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:4px 22px;font-size:46px;font-weight:900;line-height:62px;transition:transform .25s}
.TV-top .TV-pile{flex-wrap:nowrap}
.TV-wind{display:grid;grid-template-columns:repeat(4,176px);gap:34px 20px}
.TV-w{width:176px;height:97px;padding:0;border:0;background:none;border-radius:18px}
.TV-w .TV-n{width:176px;height:97px}
.TV-w:nth-child(odd) .TV-n{transform:rotate(-5deg)}.TV-w:nth-child(3n+2) .TV-n{transform:rotate(6deg)}
.TV-w.found .TV-n{transform:none}
.TV-strips{display:flex;flex-direction:column;gap:14px}
.TV-strip{display:flex;align-items:center;gap:12px}
.TV-strip b{display:grid;grid-template-columns:repeat(10,38px);gap:4px}
.TV-strip b u{width:38px;height:38px;border-radius:8px;border:3px solid ${K};box-sizing:border-box;animation:K3-swap .4s}
.TV-line{display:grid;grid-template-columns:repeat(5,46px);gap:6px;background:#fffaf0;border:6px solid ${K};border-radius:24px;padding:12px 16px;position:absolute;left:0;right:0;width:max-content;margin:0 auto;bottom:60px;z-index:40;box-shadow:0 0 0 900px rgba(43,33,64,.25)}
.TV-line i{width:46px;height:46px;border-radius:10px;box-sizing:border-box;border:4px solid ${K};background:#fff;transition:transform .25s}
.TV-line i.t{background:#ff9a5c}.TV-line i.n{background:#7ed957}
.TV-cart{display:flex;gap:2px}.TV-cart span.TV-g{display:flex;flex-direction:column;align-items:center;gap:2px;transition:transform .25s;border-radius:18px}
.q_tienviet3 .K3-card.pic .TV-cart .K3-p{width:92px;height:92px}
.TV-cart .TV-tag{font-size:22px;line-height:36px;padding:0 8px 0 6px}
.q_tienviet3 .K3-slot i .TV-n{border:0;border-radius:0;background:none;width:104px;height:57px}
.TV-purse .TV-n{width:180px;height:99px}
.TV-purse{padding:24px 30px;font-size:80px}
.TV-in{animation:K3-swap .5s}
`;
  const stall = (x, y, a, b, em) => `<g transform="translate(${x} ${y})"><path d="M14 40V210M186 40V210" stroke="#9a6a3a" stroke-width="12"/><rect x="0" y="130" width="200" height="80" rx="8" fill="#c98f55" ${S}/><path d="M0 150H200M0 176H200" stroke="#a9713c" stroke-width="4"/>${em.map((e, i) => `<text x="${40 + i * 60}" y="128" text-anchor="middle" font-size="48">${e}</text>`).join('')}${[0, 1, 2, 3, 4].map(i => `<path d="M${-10 + i * 44} 10h44v38a22 18 0 0 1-44 0z" fill="${i % 2 ? b : a}" ${S}/>`).join('')}</g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeffb"/><circle cx="1010" cy="70" r="44" fill="#ffe27a"/><path d="M0 330Q200 210 420 320T860 300T1280 320V800H0z" fill="#a6dba0"/><path d="M0 420Q320 340 660 410T1280 400V800H0z" fill="#8bcb84"/><g stroke="#6fb56a" stroke-width="5" fill="none">${[0, 1, 2, 3].map(i => `<path d="M${280 + i * 40} 470q340 -40 ${660 - i * 40} 0" opacity=".5" transform="translate(0 ${i * 26})"/>`).join('')}</g><g stroke="#5d9c4d" stroke-width="9" stroke-linecap="round" fill="none"><path d="M250 330q-10-120 20-210M272 330q0-100 40-160"/></g><g fill="#74b85f"><ellipse cx="286" cy="130" rx="30" ry="9" transform="rotate(20 286 130)"/><ellipse cx="250" cy="160" rx="30" ry="9" transform="rotate(-24 250 160)"/><ellipse cx="326" cy="176" rx="28" ry="9" transform="rotate(24 326 176)"/></g><path d="M0 610H1280V800H0z" fill="#e3bd84"/><path d="M0 610H1280" ${S}/><g opacity=".85">${stall(20, 330, '#ff8a5c', '#fff', ['🍌', '🥬', '🍅'])}${stall(1074, 400, '#58b7e8', '#fff', ['🌽', '🥚', '🍉'])}</g></svg>`;

  function rounds(c, lv) {
    const vOf = el => [...el.querySelectorAll('[data-v]')].sort((a, b) => b.dataset.v - a.dataset.v);
    // cộng dồn: sáng từng tờ, đọc tổng tới lúc đó
    const tally = async els => { let t = 0; for (const e of els) { t += +e.dataset.v; if (t > 20) return; await c.lit(e, X(t)); } };
    const wareEl = (g, n, big) => G.el('div', 'TV-ware' + (big ? ' big' : ''), ware(g, n));
    const one1 = v => ({ v, cls: 'pic TV-one', html: bill(v) });

    // đưa đúng một tờ
    const pick = (v, opts) => () => {
      const g = one(fit(v)), w = wareEl(g, v, true);
      return c.choice({
        key: 'to-' + v + (lv === 2 ? '-khong' : ''), label: `Nhận tờ ${v}.000`, scene: w, options: opts.map(x => ({ ...one1(x), ok: x === v })),
        ask: () => c.say([...price(g, v), P.which]),
        explain: async (o, el) => { await c.lit(el.querySelector('.TV-n'), [P.chose, X(o.v)]); await c.say(v === 20 && o.v === 5 ? P.blue : P.look); },
        brief: (o, el) => c.lit(el.querySelector('.TV-n'), [P.chose, X(o.v)]), after: () => c.say(v > 9 ? [P.zeros, P.know] : P.know),
      });
    };
    // gió thổi: nhặt hết các tờ cùng loại, đếm dồn tiền
    const wind = v => () => {
      const grid = G.el('div', 'TV-wind'), rest = [1, 2, 5, 10].filter(x => x !== v); let got = 0;
      const T = G.shuffle([v, v, v, ...rest, ...some(rest, 2)]).map(x => { const el = G.el('button', 'TV-w', bill(x)); grid.appendChild(el); return { v: x, el, ok: x === v }; });
      return c.tap({
        key: 'nhat-' + v, label: `Nhặt hết tờ ${v}.000`, scene: grid, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => grid.appendChild(t.el)),
        ask: () => c.say([P.wind, X(v)]), explain: t => c.lit(t.el, [P.here, X(t.v), P.look]), brief: t => c.lit(t.el, [P.here, X(t.v)]),
        found: t => { got += v; return c.lit(t.el, X(got)); }, after: () => c.say([P.all, X(got)]),
      });
    };
    // món hàng nào trả bằng tờ nào
    const sortQ = vs => () => {
      const ps = [...vs, one(vs.filter(v => v < 20))], gs = goods(ps);
      return c.sort({
        key: 'giato-' + vs.join('-'), label: 'Ghép giá với tờ ' + vs.map(v => v + '.000').join(', '), bins: vs.map(v => ({ id: v, html: bill(v) })), items: ps.map((p, i) => ({ bin: p, g: gs[i], html: ware(gs[i], p) })),
        ask: () => c.say(P.bin), show: it => c.say(price(it.g, it.bin)),
        explain: async (it, b, api) => { await c.say([P.chose, X(b.id)]); await c.lit(api.el, P.binNo); }, placed: it => c.say(X(it.bin)),
      });
    };
    // tờ nào lớn nhất: mỗi tờ hiện ra bấy nhiêu ô, mỗi ô là một nghìn
    const strip = v => `<div class="TV-strip">${bill(v)}<b>${`<u style="background:${COL[v][0]}"></u>`.repeat(v)}</b></div>`;
    const cmp = vs => () => {
      const top = vs[0], box = G.el('div', 'TV-strips', `<div class="Q-who">👩‍🌾</div>`), show = l => { box.innerHTML = l.map(strip).join(''); };
      return c.choice({
        key: 'lonnhat-' + vs.join('-'), label: 'Tờ lớn nhất: ' + vs.map(v => v + '.000').join(', '), scene: box, options: vs.map(v => ({ ...one1(v), ok: v === top })), ask: () => c.say(P.big),
        explain: async o => { show([o.v]); await c.say([P.chose, X(o.v)]); show([o.v, top]); await c.say(P.bigNo); }, brief: () => c.say(P.bigNo), after: async () => { show([...vs].reverse()); await c.say([X(top), P.bigWhy]); },
      });
    };
    // chồng nào nhiều tiền nhất
    const more = L => () => {
      const best = L[0];
      return c.choice({
        key: 'chong-' + best.join('-') + '-' + L[1].join('-'), label: 'Nhiều tiền nhất: ' + L.map(a => sum(a) + '.000').join(', '), options: L.map(a => ({ a, ok: a === best, cls: 'pic', html: pile(a) })), ask: () => c.say(P.more),
        explain: async (o, el) => { await tally(vOf(el)); await c.say([P.pileIs, X(sum(o.a)), o.a.length > best.length ? P.many : P.moreNo]); }, brief: (o, el) => c.say([P.pileIs, X(sum(o.a))]),
        after: async el => { await tally(vOf(el)); await c.say(P.moreWhy); },
      });
    };

    // Tự đặt tiền vào khay. mode: pay (trả đúng giá n) | swap (đổi tờ n) | way (trả cách khác với ex) | back (thối lại, khách đưa paid)
    const lay = (mode, n, vals, { ex, paid } = {}) => () => {
      const goal = mode === 'back' ? paid - n : n, g = mode === 'swap' ? null : one(fit(n)), sig = a => [...a].sort((x, y) => y - x).join();
      let all = [], tray, wal, left, top, box;
      const val = e => +e.dataset.v, home = e => e._hole.appendChild(e), inn = () => all.filter(e => e.parentNode === tray), put = e => tray.appendChild(e);
      const judge = els => { const s = sum(els.map(val)); return s !== goal ? { s } : ex && sig(els.map(val)) === sig(ex) ? { s, same: 1 } : true; };
      const sets = () => Array.from({ length: (1 << all.length) - 1 }, (_, m) => all.filter((e, i) => m + 1 >> i & 1)).sort((a, b) => a.length - b.length);
      const state = r => r.s > 20 ? c.say(P.lots) : c.say([P.tray, X(r.s), r.s < goal ? P.less : P.over]);
      const ask1 = { pay: () => c.say([...price(g, n), P.pay]), swap: () => c.say([P.noteIs, X(n), P.swap]), way: async () => { await c.say(price(g, n)); await c.lit(top, P.way); }, back: async () => { await c.say(price(g, n)); await c.lit(top, [P.gave, X(paid)]); await c.say(P.back); } }[mode];
      return c.make({
        key: `${mode}-${paid ? paid + '-' : ''}${n}`, label: { pay: `Trả đúng ${n}.000`, swap: `Đổi tờ ${n}.000 lấy tờ nhỏ`, way: `Trả ${n}.000 bằng cách khác`, back: `Khách đưa ${paid}.000, mua ${n}.000, thối lại` }[mode], 
        build(host, api) {
          box = host; const row = G.el('div', 'TV-row'); tray = G.el('div', 'TV-tray'); wal = G.el('div', 'TV-wal');
          left = mode === 'swap' ? G.el('div', 'TV-ware', bill(n) + '<span style="font-size:56px;line-height:60px">🔄</span>') : wareEl(g, n); row.append(left, tray);
          if (ex) host.appendChild(top = G.el('div', 'TV-top', '1️⃣' + pile(ex)));
          if (paid) host.appendChild(top = G.el('div', 'TV-top', '🙋' + pile([paid])));
          host.append(row, wal);
          all = vals.filter(v => mode !== 'swap' || v < n).map(v => {
            const e = G.el('button', 'TV-b', note(v)); e.dataset.v = v; e.setAttribute('aria-label', v + ' nghìn'); e._hole = G.el('div', 'TV-hole'); wal.appendChild(e._hole); home(e);
            return api.drag(e, { targets: () => [tray, wal], drop: t => { if (t === tray) put(e); else if (t === wal) home(e); }, tap: () => (e.parentNode === tray ? home : put)(e) });
          });
        },
        ready: () => inn().length > 0, check: () => judge(inn()), reset: () => all.forEach(home),
        wrong: () => { all.forEach(home); const L = sets(); (ex && L.find(s => judge(s).same) || L.find(s => judge(s) !== true)).forEach(put); },
        solve: async fast => { all.forEach(home); let t = 0; for (const e of sets().find(s => judge(s) === true).sort((a, b) => val(b) - val(a))) { put(e); t += val(e); if (!fast) { G.sfx('pop'); await c.lit(e, X(t)); } } },
        ask: ask1,
        explain: async r => {
          if (r.same) { await c.lit([top, tray], P.same); return c.say(P.sameTip); }
          if (r.s <= 20) await tally(vOf(tray)); await state(r);
          if (mode !== 'back') return c.say(mode === 'swap' ? P.swapTip : P.tip);
          const f = G.el('div', 'TV-line', Array.from({ length: paid }, (_, i) => `<i class="${i < n ? 't' : ''}"></i>`).join('')); f.style.gridTemplateColumns = `repeat(${Math.min(paid, 10)},46px)`; box.appendChild(f); await c.say(P.on);
          for (let i = n; i < paid; i++) { f.children[i].classList.add('n'); await c.lit(f.children[i], X(i + 1)); } f.remove();
        },
        brief: r => r.same ? c.say(P.same) : state(r),
        after: async () => { await tally(vOf(tray)); await c.say({ pay: P.payWhy, swap: P.swapWhy, way: P.wayWhy, back: P.backWhy }[mode]); },
      });
    };

    // còn thiếu mấy nghìn: chọn đúng một tờ để bù
    const need = ([n, t]) => () => {
      const m = n - sum(t), g = one(fit(n)), row = G.el('div', 'TV-row'), tray = G.el('div', 'TV-tray', t.map(bill).join('')), w = wareEl(g, n); row.append(w, tray);
      const opts = [m, ...some([1, 2, 5, 10].filter(x => x !== m && sum(t) + x <= 20), 2)];
      return c.choice({
        key: `thieu-${n}-${sum(t)}`, label: `Giá ${n}.000, có ${sum(t)}.000, thêm mấy`, scene: row, options: opts.map(v => ({ ...one1(v), ok: v === m })),
        ask: async () => { await c.lit(w, price(g, n)); await c.lit(tray, [P.tray, X(sum(t))]); await c.say(P.need); },
        explain: async o => { const e = G.el('i', 'TV-n TV-in', note(o.v)); tray.appendChild(e); await c.say([P.add, X(o.v), P.all, X(sum(t) + o.v), sum(t) + o.v < n ? P.less : P.over]); e.remove(); await c.say(P.needTip); },
        brief: () => c.say(P.needTip), after: async () => { const e = G.el('i', 'TV-n TV-in', note(m)); tray.appendChild(e); await c.say([P.all, X(n), P.needWhy]); },
      });
    };
    const orderQ = L => () => c.order({
      key: 'xep-' + L.map(sum).join('-'), label: 'Xếp ít đến nhiều: ' + L.map(a => sum(a) + '.000').join(', '), slots: ['1', '2', '3'], slotSize: [240, 158], items: L.map((a, pos) => ({ a, pos, cls: 'pic', html: pile(a) })),
      ask: () => c.say(P.order), explain: async (o, pos, api) => { await tally(vOf(api.cards.find(e => e._o === o))); await c.say([P.pileIs, X(sum(o.a)), P.orderNo]); }, brief: () => c.say(P.orderNo),
      placed: o => c.say(X(sum(o.a))), after: () => c.say([P.many, P.moreWhy]),
    });
    // có bấy nhiêu tiền, mua trọn được giỏ nào
    const cart = ([m, ...L]) => () => {
      const M = sum(m), gs = goods(L.flat()), pu = G.el('div', 'K3-panel TV-purse', '👛' + pile(m));
      const add = async (o, el) => { const e = el.querySelectorAll('.TV-g'); await c.lit(e[0], X(o.p[0])); await c.lit(e[1], [P.add, X(o.p[1])]); await c.say([P.all, X(sum(o.p))]); };
      return c.choice({
        key: `gio-${M}-${L[0].join('-')}`, label: `Có ${M}.000, giỏ nào mua đủ`, scene: pu, options: L.map((p, i) => ({ p, ok: !i, cls: 'pic', html: `<span class="TV-cart">${p.map((x, j) => `<span class="TV-g">${ware(gs[i * 2 + j], x)}</span>`).join('')}</span>` })),
        ask: async () => { await c.lit(pu, [P.have, X(M)]); await c.say(P.cart); }, explain: async (o, el) => { await add(o, el); await c.say(P.cartNo); }, brief: () => c.say(P.cartNo), after: async el => { await add({ p: L[0] }, el); await c.say(P.cartWhy); },
      });
    };

    if (lv === 1) { const v = one([1, 2, 5]); return [pick(v, [1, 2, 5]), wind(one([1, 2, 5])), sortQ([1, 2, 5]), cmp(one(CMP)), lay('pay', one([3, 4]), [2, 2, 1, 1, 1])]; }
    const V = [10, 5, 5, 2, 2, 1, 1, 1];
    if (lv === 2) return [pick(...one([[10, [10, 1, 20]], [20, [20, 2, 5]]])), lay('pay', one([6, 7, 8, 9]), V), more(one(MORE)), lay('swap', one([5, 10]), [5, 5, 2, 2, 2, 1, 1, 1]), sortQ([2, 10, 20]), lay('pay', one([11, 12, 13, 14, 15, 16, 17]), V)];
    const [w1, w2] = some(WAYS, 2);
    return [lay('way', w1[0], [10, 5, 5, 2, 2, 2, 1, 1], { ex: w1[1] }), need(one(NEED)), orderQ(one(ORD)), (([p, n]) => lay('back', n, [5, 2, 2, 1, 1, 1], { paid: p }))(one(BACK)), cart(one(CART)), one([lay('swap', 20, [10, 5, 5, 5, 2, 2, 1, 1]), lay('way', w2[0], [10, 5, 5, 2, 2, 2, 1, 1], { ex: w2[1] })])];
  }

  G.Q.add({
    id: 'tienviet', area: 'toan', skill: 'toan.tienviet', trains: ['toan.tien', 'toan.cong'], fresh: true,
    title: 'Phiên Chợ Quê', icon: '💵', who: '👩‍🌾',
    story: (h, s) => `${h} ơi, ${s} ơi! Chợ quê đông vui quá. Giúp cô bán hàng với!`,
    goals: ['Mình tập nhận mặt các tờ tiền nhé.', 'Mình trả đúng giá và đổi tiền nhé.', 'Thử thách khó đây! Mình tìm cách trả khác và thối tiền nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, lines: () => [...new Set([...Object.values(P), ...Array.from({ length: 20 }, (_, i) => X(i + 1)), ...Object.values(GOODS).map(g => g[1] + ' giá')])],
  });
})();


// ===== Nhiệm vụ "Bút Thần Tô Chữ" (tochu) — tô nét cơ bản, viết chữ đúng thứ tự nét, thêm mũ và râu cho chữ =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), INK = ['#3f8fff', '#ff5c6c', '#9a63e0', '#2fae5a', '#ff8a2f'];
  const O = 'M65 57A22 22 0 1 0 66 58', RND = 'M71 62A22 22 0 1 0 71 82', E = 'M29 72H71A21 21 0 1 0 66 87', HAT = 'M35 41L50 27L65 41', BR = 'M35 27Q50 46 65 27', HO = 'M66 57Q82 54 81 38', HU = 'M70 50Q85 48 84 34', ARCH = 'M30 72A20 20 0 0 1 70 70V94';
  // mỗi chữ: nét theo đúng thứ tự viết, khung 100x110
  const L = {
    i: ['M50 50V94', 'M50 31v.1'], l: ['M50 12V94'], o: [O], c: ['M67 58A22 22 0 1 0 67 86'], t: ['M48 26V94', 'M32 50H66'],
    a: [RND, 'M72 50V94'], d: [RND, 'M72 12V94'], 'đ': [RND, 'M72 12V94', 'M59 27H86'], b: ['M30 12V94', 'M30 62A22 22 0 1 1 30 82'], e: [E], n: ['M30 50V94', ARCH], h: ['M30 12V94', ARCH],
    m: ['M16 50V94', 'M16 68A17 17 0 0 1 50 67V94', 'M50 68A17 17 0 0 1 84 67V94'], u: ['M30 50V74A20 20 0 0 0 70 74', 'M70 50V94'],
    'ô': [O, HAT], 'ơ': [O, HO], 'ê': [E, HAT], 'â': [RND, 'M72 50V94', HAT], 'ă': [RND, 'M72 50V94', BR], 'ư': ['M30 50V74A20 20 0 0 0 70 74', 'M70 50V94', HU],
  };
  const NAME = { b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', h: 'hờ', l: 'lờ', m: 'mờ', n: 'nờ', t: 'tờ' }, nm = k => NAME[k] || k;
  const NET = {
    thang: { d: 'M50 12V94', t: 'nét thẳng', how: 'Con kéo từ trên xuống.' }, ngang: { d: 'M12 54H88', t: 'nét ngang', how: 'Con kéo từ trái sang phải.' },
    xien: { d: 'M74 14L26 94', t: 'nét xiên', how: 'Con kéo chéo xuống.' }, cong: { d: 'M70 30A30 30 0 1 0 70 80', t: 'nét cong', how: 'Con kéo vòng như trăng khuyết.' },
    moc: { d: 'M34 14V70A18 18 0 0 0 70 72V60', t: 'nét móc', how: 'Con kéo xuống rồi hất lên.' }, song: { d: 'M10 54Q24 24 38 54T66 54T92 50', t: 'nét lượn sóng', how: 'Con kéo lên rồi xuống như sóng.' },
  };
  const MARK = { mu: { d: HAT, t: 'dấu mũ', of: ['ô', 'ê', 'â'] }, rau: { d: HO, t: 'dấu râu', of: ['ơ', 'ư'] }, trang: { d: BR, t: 'mũ trăng khuyết', of: ['ă'] }, gach: { d: 'M59 27H86', t: 'gạch ngang', of: ['đ'] } };
  const markOf = k => Object.keys(MARK).find(m => MARK[m].of.includes(k));
  const P = {
    dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', miss: 'Chữ này còn thiếu một nét. Con chọn nét nào?', now: 'Bây giờ con viết cả chữ nhé.', nice: 'Nét chữ đẹp lắm!', end: 'Chữ con viết sáng lấp lánh rồi! Bút thần cảm ơn con!',
  };
  const tr = t => `Mình tô ${t} nhé.`, wr = k => `Con viết chữ ${nm(k)} nhé.`, is = k => `Đây là chữ ${nm(k)}.`, has = k => `Chữ ${nm(k)} có ${MARK[markOf(k)].t}.`, pick = m => `Con chọn ${MARK[m].t}.`, want = k => `Mình cần chữ ${nm(k)}.`;
  const LINES = `<path d="M0 50H100M0 94H100" stroke="#bcd9f5" stroke-width="1"/><path d="M0 12H100" stroke="#e4eefa" stroke-width="1"/>`;
  const draw = (ds, col, w = 8) => ds.map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

  function rounds(c, lv) {
    const ink = () => any(INK, 1)[0];
    const net = k => () => X.trace(c, { key: 'net-' + k, label: `Tô ${NET[k].t}`, skill: 've.net', h: 110, back: LINES, strokes: [NET[k].d], color: ink(), ask: async r => { await c.say(tr(NET[k].t)); await c.say(r ? P.dot : NET[k].how); }, after: () => c.say(P.nice) });
    const chu = (k, mode) => () => X.trace(c, { key: 'chu-' + k, label: `Viết chữ ${k}`, skill: 've.net', h: 110, back: LINES, strokes: L[k], mode, color: ink(), ask: async () => { await c.say(wr(k)); await c.say(mode === 'ends' ? P.two : P.dot); }, after: () => c.say(is(k)) });
    // chữ thiếu dấu: chọn dấu cần thêm
    const thieu = k => () => {
      const m = markOf(k), base = L[k].slice(0, -1), box = G.el('div', 'XK-paper', `<svg viewBox="0 0 100 110">${LINES}${draw(base, '#3f8fff')}<g></g></svg>`); box.style.cssText = 'width:300px;height:330px';
      const show = (d, col) => { box.querySelector('g').innerHTML = draw([d], col); };
      const bads = G.shuffle(Object.keys(MARK).filter(x => x !== m && x !== 'gach')).slice(0, 2);
      return c.choice({
        key: 'dau-' + k, label: `Chữ ${k} thiếu nét nào`, skill: 've.net', scene: box,
        options: [m, ...bads].map(x => ({ x, ok: x === m, cls: 'pic', html: `<span class="K3-p"><svg viewBox="${x === 'mu' ? '28 12 44 44' : x === 'rau' ? '52 26 44 44' : '28 16 44 44'}">${draw([MARK[x].d], K, 6)}</svg></span>` })),
        ask: async () => { await c.say(want(k)); await c.say(P.miss); },
        explain: async o => { show(MARK[o.x].d, '#ff5c6c'); await c.say(pick(o.x)); show(L[k][L[k].length - 1], '#4fc46a'); await c.say(has(k)); await c.nap(400); box.querySelector('g').innerHTML = ''; },
        brief: () => c.say(has(k)),
        after: async () => { show(L[k][L[k].length - 1], '#ff5c6c'); await c.say(is(k)); },
      });
    };
    if (lv === 1) return [...any(Object.keys(NET), 3).map(net), ...any(['i', 'l', 'o', 'c', 't'], 2).map(k => chu(k, 'full'))];
    if (lv === 2) return any(['a', 'b', 'd', 'đ', 'n', 'h', 'm', 'u', 't', 'e'], 6).map(k => chu(k, 'ends'));
    return any(['ô', 'ơ', 'ê', 'â', 'ă', 'ư', 'đ'], 3).flatMap(k => [thieu(k), chu(k, 'dots')]);
  }

  const all = Object.keys(L);
  G.Q.add({
    id: 'tochu', kid: 'bum', area: 've', skill: 've.net', trains: ['tv.chu'],
    title: 'Bút Thần Tô Chữ', icon: '✏️', who: '🖍️',
    story: h => `${h} ơi, mình là bút thần. Chữ của mình bay mất rồi!`,
    goals: ['Mình tô nét theo mũi tên nhé.', 'Mình viết chữ, bắt đầu cho đúng chỗ nhé.', 'Thử thách đây! Mình thêm mũ, thêm râu cho chữ nhé.'],
    end: P.end, css: X.CSS, bg: X.BG.ve, rounds,
    lines: () => [...Object.values(P), ...X.lines(), ...Object.values(NET).flatMap(n => [tr(n.t), n.how]), ...all.flatMap(k => [wr(k), is(k)]), ...all.filter(markOf).flatMap(k => [has(k), want(k)]), ...Object.keys(MARK).map(pick)],
  });
})();


// ===== Nhiệm vụ "Chiếc Gương Ngược" (traingia) : gương thần luôn làm ngược lại; cặp từ trái nghĩa, từ đi cùng (con, cái, quả, chiếc, bông), nhóm từ =====
// Mỗi vật có t từ 0 đến 1: t = 1 là từ đầu (cao), t = 0 là từ ngược lại (thấp). Gương vẽ cùng vật với 1 - t.
// "Trái táo" và "quả táo" đều đúng, "chiếc" và "cái" hay thay nhau được: không đặt cạnh nhau làm thẻ sai.
(function () {
  G.learn.SKILLS['tv.tu'] = 'Vốn từ: trái nghĩa, nhóm từ, con, cái, quả';
  const K = '#2b2140', S = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], { card } = G.K3;
  const cap = s => s[0].toUpperCase() + s.slice(1), mix = (a, b, t) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t))})`, rail = (x1, y1, x2, y2) => `<path class="TN-r" d="M${x1} ${y1}L${x2} ${y2}" stroke="#cfc3e6" stroke-width="12" stroke-linecap="round"/>`;

  // n: tên ngắn, w: [từ ở t = 1, từ ở t = 0], h: [vị trí chấm vàng ở t = 0, ở t = 1], d(t): hình trong khung 200x240
  const V = {
    cay: { n: 'cây', w: ['cao', 'thấp'], h: [[100, 158], [100, 34]], d: t => { const y = 158 - 124 * t, r = 34 + 8 * t; return `<path d="M8 222H192" ${S}/><path d="M92 222V${y + 14}H108V222Z" fill="#a9643a" ${S}/><circle cx="${100 - r * .7}" cy="${y + 24}" r="${r * .72}" fill="#4fb548" ${S}/><circle cx="${100 + r * .7}" cy="${y + 24}" r="${r * .72}" fill="#4fb548" ${S}/><circle cx="100" cy="${y + 6}" r="${r * .8}" fill="#6fcf5a" ${S}/><path d="M16 222V178l8-9 8 9V222M36 222V178l8-9 8 9V222" fill="#ffe2a8" ${S}/>`; } },
    coc: { n: 'cốc nước', w: ['đầy', 'vơi'], h: [[160, 188], [160, 62]], d: t => { const y = 188 - 126 * t, m = (y - 44) / 172 * 14; return `<path d="M${24 + m} ${y}H${136 - m}L122 214H38Z" fill="#6cc4ff"/><path d="M${24 + m} ${y}H${136 - m}" stroke="#2f8fe0" stroke-width="6"/><path d="M22 44L37 216H123L138 44" fill="none" ${S}/><path d="M48 70L55 160" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`; } },
    cua: { n: 'cửa', w: ['mở', 'đóng'], h: [[142, 130], [62, 130]], d: t => { const x = 158 - 84 * t, k = 20 * t; return `<rect x="34" y="26" width="132" height="194" rx="6" fill="#a9643a" ${S}/><rect x="44" y="38" width="112" height="182" fill="#bfe9ff"/><circle cx="128" cy="76" r="15" fill="#ffd23f"/><path d="M44 184Q90 158 156 184V220H44Z" fill="#7ed957"/><path d="M44 38L${x} ${38 + k}V${220 + k * .6}L44 220Z" fill="#ff8a5c" ${S}/><path d="M${44 + (x - 44) * .2} 62L${44 + (x - 44) * .78} ${62 + k * .7}V${110 + k * .5}L${44 + (x - 44) * .2} 110Z" fill="#ffc09b" ${S}/>`; } },
    bong: { n: 'quả bóng', w: ['to', 'nhỏ'], h: [[128, 126], [172, 172]], d: t => { const r = 20 + 60 * t, x = 100, y = 104; return `<path d="M${x} ${y + r}Q${x - 14} ${y + r + 20} ${x} 228" fill="none" ${S}/><path d="M${x} ${y + r - 3}l-9 15h18z" fill="#e2403a" ${S}/><circle cx="${x}" cy="${y}" r="${r}" fill="#ff5c6c" ${S}/><ellipse cx="${x - r * .36}" cy="${y - r * .4}" rx="${r * .2}" ry="${r * .28}" fill="#fff" opacity=".75"/>`; } },
    be: { n: 'em bé', w: ['vui', 'buồn'], h: [[172, 192], [172, 46]], d: t => { const b = (t - .5) * 2, y = 146 - b * 8; return `${rail(172, 46, 172, 192)}<circle cx="78" cy="120" r="66" fill="#ffd9b0" ${S}/><path d="M60 58Q78 30 98 56" fill="none" ${S}/><path d="M42 ${90 - b * -2}Q52 ${86 - b * 7} 62 ${86 - b * -6}M114 ${90 - b * -2}Q104 ${86 - b * 7} 94 ${86 - b * -6}" ${S}/><circle cx="54" cy="112" r="7" fill="${K}"/><circle cx="102" cy="112" r="7" fill="${K}"/><path d="M50 ${y}Q78 ${y + b * 38} 106 ${y}${b > .4 ? 'Z' : ''}" fill="${b > .4 ? '#c8324a' : 'none'}" ${S}/>${b < -.3 ? `<path d="M46 124q-10 18 0 22q10-4 0-22z" fill="#5cb8ff" opacity="${-b}"/>` : `<circle cx="36" cy="134" r="10" fill="#ff9fb5" opacity="${Math.max(0, b)}"/><circle cx="120" cy="134" r="10" fill="#ff9fb5" opacity="${Math.max(0, b)}"/>`}`; } },
    phong: { n: 'căn phòng', w: ['sáng', 'tối'], h: [[172, 192], [172, 46]], d: t => `${rail(172, 46, 172, 192)}<rect x="8" y="24" width="136" height="194" rx="12" fill="${mix([44, 38, 84], [255, 244, 190], t)}" ${S}/><path d="M76 24V62" ${S}/><path d="M50 88Q52 62 76 62T102 88Z" fill="${mix([92, 84, 130], [255, 138, 92], t)}" ${S}/><circle cx="76" cy="94" r="12" fill="${mix([70, 62, 110], [255, 220, 40], t)}" ${S}/><path d="M50 112L22 210H130L102 112Z" fill="#fff" opacity="${t * .75}"/><path d="M34 212V166H72V212M34 184H72M96 212V178H128" fill="none" stroke="${mix([20, 14, 50], [120, 80, 50], t)}" stroke-width="7" stroke-linecap="round"/>` },
    nuoc: { n: 'nước', w: ['nóng', 'lạnh'], h: [[172, 192], [172, 46]], d: t => { const h = Math.max(0, t * 2 - 1), l = Math.max(0, 1 - t * 2); return `${rail(172, 46, 172, 192)}<path d="M124 122q36 2 26 34q-8 22-34 20" fill="none" ${S}/><path d="M14 104H128V184Q128 216 98 216H44Q14 216 14 184Z" fill="${mix([92, 190, 255], [255, 96, 80], t)}" ${S}/><g opacity="${h}" fill="none" stroke="#ff7a4a" stroke-width="7" stroke-linecap="round"><path d="M40 86q-12-14 0-28t0-28M71 86q-12-14 0-28t0-28M102 86q-12-14 0-28t0-28"/></g><g opacity="${l}" ${S}><rect x="28" y="80" width="38" height="38" rx="7" fill="#e4f7ff" transform="rotate(-10 47 99)"/><rect x="76" y="82" width="36" height="36" rx="7" fill="#e4f7ff" transform="rotate(12 94 100)"/><path d="M71 26v34M56 34l30 18M86 34L56 52" stroke="#4aa8ee" fill="none"/></g>`; } },
    sau: { n: 'con sâu', w: ['dài', 'ngắn'], h: [[70, 92], [166, 92]], d: t => { const x = 60 + 104 * t, n = 2 + Math.round(5 * t); return `<path d="M8 196H192" ${S}/>${Array.from({ length: n }, (_, i) => `<circle cx="${26 + (x - 26) * i / n}" cy="${172 - (i % 2) * 7}" r="21" fill="${i % 2 ? '#a5e36a' : '#6fcf5a'}" ${S}/>`).join('')}<path d="M${x - 6} 144l-8-20M${x + 8} 144l8-20" ${S}/><circle cx="${x}" cy="162" r="27" fill="#ffd23f" ${S}/><circle cx="${x + 5}" cy="156" r="5" fill="${K}"/><path d="M${x} 171q8 7 15-1" fill="none" ${S}/>`; } },
    ao: { n: 'cái áo', w: ['sạch', 'bẩn'], h: [[36, 208], [164, 208]], d: t => `${rail(36, 208, 164, 208)}<path d="M66 28L18 58L36 94L54 84V172H146V84L164 94L182 58L134 28Q100 54 66 28Z" fill="#8fd4ff" ${S}/><g fill="#7a4a2a" opacity="${1 - t}"><path d="M70 78q16-16 28 0q18 8 4 22q-10 16-26 6q-18-8-6-28z"/><circle cx="124" cy="124" r="16"/><circle cx="112" cy="138" r="10"/><circle cx="74" cy="142" r="12"/><circle cx="44" cy="68" r="8"/><circle cx="140" cy="62" r="9"/></g><g fill="#fff" opacity="${Math.max(0, t * 2 - 1)}"><path d="M76 68l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM122 114l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/></g>` },
  };
  const ALL = Object.keys(V), EASY = ['cay', 'coc', 'cua', 'bong', 'be', 'phong'], svg = (k, t) => `<svg viewBox="0 0 200 240">${V[k].d(t)}</svg>`;
  const wd = (k, t) => V[k].w[t ? 0 : 1], st = (k, t) => `${cap(V[k].n)} ${wd(k, t)}.`, pull = (k, t) => `Con làm cho ${V[k].n} ${wd(k, t)} nhé.`, pair = k => `${cap(V[k].w[0])} ngược với ${V[k].w[1]}.`;
  const READ = { cay: 'cây', cua: 'cửa', bong: 'bóng', be: 'bé', coc: 'cốc' };

  // từ đi cùng; bad: các từ chắc chắn sai để làm thẻ nhiễu
  const T = {
    'mèo': ['con', '🐱', ['cái', 'quả']], 'gà': ['con', '🐔', ['cái', 'quả']], 'cá': ['con', '🐟', ['quả', 'bông']], 'voi': ['con', '🐘', ['quả', 'cái']],
    'táo': ['quả', '🍎', ['con', 'bông']], 'cam': ['quả', '🍊', ['con', 'bông']], 'lê': ['quả', '🍐', ['con', 'bông']],
    'ghế': ['cái', '🪑', ['con', 'quả']], 'áo': ['cái', '👕', ['con', 'quả']], 'túi': ['cái', '👜', ['con', 'quả']],
    'xe': ['chiếc', '🚗', ['quả', 'bông']], 'hoa': ['bông', '🌷', ['con', 'quả']],
  };
  const NOUN = Object.keys(T), CL = ['con', 'cái', 'quả', 'chiếc', 'bông'], full = n => `${T[n][0]} ${n}`, of = cl => NOUN.filter(n => T[n][0] === cl);
  const RULE = { con: 'Từ con hay đi với con vật.', 'cái': 'Từ cái hay đi với đồ vật.', 'quả': 'Từ quả hay đi với trái cây.', 'chiếc': 'Từ chiếc hay đi với xe.', 'bông': 'Từ bông hay đi với hoa.' };
  const SLIP = [['cái', 'mèo'], ['cái', 'gà'], ['quả', 'voi'], ['quả', 'ghế'], ['con', 'táo']];
  const GR = { vat: ['Đây là con vật.', '🐱🐔🐟🐘🐶'], cay: ['Đây là trái cây.', '🍎🍊🍐🍌🍇'], mac: ['Đây là đồ để mặc.', '👕👖👗🧦'], xe: ['Đây là xe để đi.', '🚗🚌🚲🚒'] };
  // ghép cặp: hai vật khác nhau nhưng từ thì ngược nhau. [bạn đứng chờ, các bạn ngược lại, câu cặp từ]
  const M = [[['🐘', 'Voi to.'], [['🐜', 'Kiến nhỏ.']], pair('bong')], [['🔥', 'Lửa nóng.'], [['🍦', 'Kem lạnh.'], ['⛄', 'Người tuyết lạnh.']], pair('nuoc')], [['🐇', 'Thỏ nhanh.'], [['🐢', 'Rùa chậm.'], ['🐌', 'Ốc sên chậm.']], 'Nhanh ngược với chậm.']];
  const word = s => s.slice(0, -1).split(' ').pop();

  const P = {
    mir: 'Con nhìn gương kìa, ngược lại rồi!', dot: 'Con kéo chấm vàng nhé.', mid: 'Chưa tới nơi. Con kéo thêm nhé.', which: 'Hình nào ngược lại?', same: 'Hình này giống hệt rồi, chưa ngược lại.',
    opp: 'Con làm trong gương ngược lại nhé.', fog: 'Gương mờ này luôn làm ngược lại.', want: 'Con làm sao để trong gương thành thế này?', see: 'Con xem trong gương nhé.', other: 'Con kéo về phía bên kia nhé.',
    cq: 'Bạn này là con hay quả?', both: 'Nói quả táo hay trái táo đều đúng.', cl: 'Từ nào đi cùng hình này?', mate: 'Bạn này ngược với ai?', odd: 'Bạn nào không cùng nhóm?', three: 'Ba bạn này cùng nhóm.',
    two: 'Hình nào ngược lại cả hai?', half: 'Chỗ này vẫn giống, chưa ngược lại.', read: 'Con đọc hai chữ này rồi chọn hình nhé.', spell: 'Con đọc lại từng chữ nhé.', slip: 'Bạn nào nói nhầm?', fine: 'Bạn này nói đúng rồi.', must: 'Mình nói thế này mới đúng.',
    end: 'Gương thần vui lắm! Con biết nhiều cặp từ ngược nhau rồi!',
  };

  const CSS = `
.TN-row{display:flex;gap:34px;align-items:center;justify-content:center}
.TN-v{position:relative;width:282px;height:348px;border:6px solid ${K};border-radius:32px;background:#fffaf0;box-shadow:0 9px 0 ${K};box-sizing:border-box}
.TN-v .TN-s{position:absolute;left:0;top:6px;width:270px;height:324px}.TN-v svg{width:100%;height:100%;display:block}
.TN-m{border-color:#c98a1a;border-radius:130px 130px 32px 32px;background:linear-gradient(135deg,#e6f6ff,#fff 45%,#d8ecff);box-shadow:0 0 0 7px #ffd23f,0 9px 0 7px ${K};overflow:visible}
.TN-m .TN-s{transform:scale(.86);top:14px}
.TN-r{display:none}.TN-s.live .TN-r{display:inline}
.TN-fog{position:absolute;inset:0;border-radius:124px 124px 26px 26px;background:radial-gradient(circle at 40% 35%,#f6f2ff,#b9a8dc);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:96px;font-weight:900;color:${K};transition:opacity .5s;z-index:2}
.TN-fog small{font-size:28px;background:#fffaf0;border:4px solid ${K};border-radius:20px;padding:0 8px;white-space:nowrap}
.TN-h{position:absolute;width:80px;height:80px;margin:-40px 0 0 -40px;border-radius:50%;background:#ffd23fd9;border:5px solid ${K};box-shadow:0 5px 0 ${K};font-size:38px;font-weight:900;line-height:1;padding:0;color:${K};touch-action:none;cursor:grab;z-index:5}
.TN-h.g-locked{opacity:.55!important}
.TN-one .TN-v{width:236px;height:290px}.TN-one .TN-s{width:224px;height:268px}
.q_traingia3 .K3-card.TN-c{width:230px;min-width:0;height:264px;padding:4px}.TN-c svg{width:200px;height:240px;display:block}
.q_traingia3 .K3-card.TN-d{width:238px;min-width:0;height:182px;padding:4px;flex-direction:row;gap:2px}.TN-d span{display:block;border-radius:18px}.TN-d svg{width:109px;height:131px;display:block}
.TN-d .Q-lit{transform:none!important}
.TN-big{font-size:120px;line-height:150px;padding:10px 50px;gap:44px}
.TN-n{display:flex;align-items:center;gap:20px;font-size:84px}.TN-n .K3-p{width:210px;height:210px}.TN-n i{font-style:normal;min-width:190px;border-bottom:8px dashed #8d80ab;line-height:100px;color:#2f6fe0}
.TN-g{display:grid;grid-template-columns:repeat(2,204px);gap:26px}
.TN-t{width:204px;height:204px;border-radius:36px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};padding:16px}
.TN-t svg{width:100%;height:100%}
.q_traingia3 .K3-card.num{font-size:66px}
.q_traingia3 .K3-card.pic{width:230px;font-size:38px}
.q_traingia3 .Q-bin{font-size:40px}
.q_traingia3 .Q-item{height:200px}
`;
  const MIR = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="74" fill="#d9f0ff" stroke="${c}" stroke-width="14"/><path d="M${x - 22} ${y + 24}L${x + 20} ${y - 40}M${x - 2} ${y + 34}L${x + 26} ${y - 10}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdbcf0"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 120}" y="0" width="60" height="660" fill="#c3b0ea"/>`).join('')}<rect y="650" width="1280" height="150" fill="#8e6bb8"/><rect y="640" width="1280" height="18" fill="#6d4c97"/><ellipse cx="665" cy="730" rx="430" ry="46" fill="#a988d0"/><g opacity=".75">${MIR(110, 250, '#e8b13a')}${MIR(180, 440, '#ff9fb5')}${MIR(1180, 420, '#7ed0a0')}${MIR(1130, 580, '#e8b13a')}</g></svg>`;

  function rounds(c, lv) {
    // Bàn gương. mode: 'lam' (kéo vật, gương hiện ngay cái ngược), 'guong' (vật đứng yên, kéo hình trong gương), 'mo' (kéo vật, gương bị mờ)
    // want: t phải đạt ở phía bé kéo
    const mirror = (mode, k, want) => () => {
      let t, touched, me, twin, h, fog, run = 0;
      const inGlass = mode === 'guong', start = mode === 'lam' ? 1 - want : .5;
      const set = x => {
        t = Math.max(0, Math.min(1, x)); me.innerHTML = svg(k, t); if (!inGlass) twin.innerHTML = svg(k, 1 - t);
        const [a, b] = V[k].h, f = inGlass ? .86 : 1, X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t;
        h.style.left = 135 + (X * 1.35 - 135) * f + 'px'; h.style.top = (inGlass ? 14 : 6) + 162 + (Y * 1.35 - 162) * f + 'px';
      };
      const glide = async (to, ms = 420) => { const id = ++run, from = t, n = Math.max(1, Math.round(ms / 30)); for (let i = 1; i <= n && id === run; i++) { set(from + (to - from) * i / n); await new Promise(r => setTimeout(r, 30)); } };
      const reset = () => { run++; touched = false; set(start); if (fog) fog.style.opacity = 1; };
      const other = inGlass ? 1 - want : want;      // trạng thái của vật thật khi làm đúng
      return c.make({
        key: `${mode}-${k}-${want}`, label: mode === 'lam' ? `Làm cho ${V[k].n} ${wd(k, want)}` : mode === 'guong' ? `Ngược với ${wd(k, 1 - want)} là gì` : `Gương mờ: muốn trong gương ${wd(k, 1 - want)}`,
        build(host, api) {
          const row = G.el('div', 'TN-row', `<div class="TN-v"><div class="TN-s"></div></div><div class="TN-v TN-m"><div class="TN-s"></div></div>`), [L, R] = row.children; host.append(row);
          const box = inGlass ? R : L; me = box.firstChild; me.classList.add('live'); twin = (inGlass ? L : R).firstChild;
          const [a, b] = V[k].h, dx = b[0] - a[0], dy = b[1] - a[1], len = dx * dx + dy * dy;
          h = G.el('button', 'TN-h Q-ctl', Math.abs(dx) > 10 && Math.abs(dy) > 10 ? '⤡' : Math.abs(dx) > 10 ? '↔' : '↕'); h.setAttribute('aria-label', 'Kéo'); box.append(h); api.ctl.add(h);
          if (inGlass) twin.innerHTML = svg(k, other);
          if (mode === 'mo') { fog = G.el('div', 'TN-fog', `?<small>${V[k].n} ${wd(k, 1 - want)}</small>`); R.append(fog); }
          let id = null, sx, sy, t0, moved;
          h.addEventListener('pointerdown', e => { if (id !== null || h.disabled) return; id = e.pointerId; run++; sx = e.clientX; sy = e.clientY; t0 = t; moved = false; try { h.setPointerCapture(id); } catch (x) {} });
          h.addEventListener('pointermove', e => { if (e.pointerId !== id || h.disabled) return; const ax = e.clientX - sx, ay = e.clientY - sy; if (Math.hypot(ax, ay) > 10) moved = touched = true; if (moved) { const s = L.getBoundingClientRect().width / 282 * 1.35 * (inGlass ? .86 : 1); set(t0 + (ax * dx + ay * dy) / s / len); } });
          const up = e => { if (e.pointerId !== id) return; id = null; if (h.disabled) return; G.sfx('pop'); touched = true; if (!moved) glide(t < .5 || (t === .5 && Math.random() < .5) ? 1 : 0); else if (t > .74) glide(1, 120); else if (t < .26) glide(0, 120); };
          h.addEventListener('pointerup', up); h.addEventListener('pointercancel', e => { if (e.pointerId === id) id = null; });
          reset();
        },
        ready: () => touched,
        check: () => { if (t > .26 && t < .74) return 'mid'; const s = t > .5 ? 1 : 0; run++; set(s); return s === want || 'same'; },
        reset, solve: async fast => { touched = true; if (fast) { run++; set(want); } else { await glide(want, 1100); await c.nap(300); } }, wrong: () => { touched = true; run++; set(1 - want); },
        ask: async () => { if (mode === 'lam') await c.say([pull(k, want), P.dot]); else if (inGlass) { await c.lit(twin.parentNode, st(k, other)); await c.say(P.opp); } else { await c.say([P.fog, P.want]); await c.lit(fog.lastChild, st(k, 1 - want)); } },
        explain: async r => {
          if (r === 'mid') { await c.say(P.mid); return; }
          if (mode === 'mo') { fog.style.opacity = 0; await c.say([P.see, st(k, want), P.other]); return; }
          await c.say(st(k, 1 - want)); await c.say(inGlass ? P.same : P.other);
        },
        brief: () => c.say(pair(k)),
        after: async () => { if (fog) { fog.style.opacity = 0; await c.nap(400); } if (mode === 'lam') await c.say(P.mir); await c.lit([me.parentNode, twin.parentNode], pair(k)); },
      });
    };
    const flip = (k, t) => () => {
      const box = G.el('div', 'TN-one', `<div class="TN-v"><div class="TN-s">${svg(k, t)}</div></div>`);
      return c.choice({
        key: `nguoc-${k}-${t}`, label: `Hình ngược với ${wd(k, t)}`, scene: box,
        options: [1 - t, t].map(x => ({ x, ok: x !== t, cls: 'TN-c', html: svg(k, x) })),
        ask: async () => { await c.lit(box.firstChild, st(k, t)); await c.say(P.which); },
        explain: async (o, el) => { await c.lit(el, st(k, o.x)); await c.say(P.same); }, brief: () => c.say(pair(k)), after: async el => { await c.lit(el, st(k, 1 - t)); await c.say(pair(k)); },
      });
    };
    const binHtml = (e, w) => `${card(e)}<span>${w}</span>`;
    const conQua = () => c.sort({
      key: 'con-qua', label: 'Từ đi cùng: con hay quả', bins: [{ id: 'con', html: binHtml('🐾', 'con') }, { id: 'quả', html: binHtml('🧺', 'quả') }],
      items: [...any(of('con'), 2), ...any(of('quả'), 2)].map(n => ({ n, bin: T[n][0], html: card(T[n][1], n) })),
      ask: () => c.say(P.cq), explain: async (it, b, api) => { await c.say(RULE[b.id]); await c.lit(api.el, RULE[it.bin]); }, brief: it => c.say(RULE[it.bin]), placed: it => c.say(full(it.n)), after: () => c.say(P.both),
    });
    const word1 = n => () => {
      const [cl, e, bad] = T[n], box = G.el('div', 'K3-panel TN-n', `${card(e)}<i>?</i><span>${n}</span>`);
      return c.choice({
        key: 'loai-' + NOUN.indexOf(n), label: `Từ đi cùng: … ${n}`, scene: box, options: [cl, ...bad].map(x => ({ x, ok: x === cl, cls: 'num', html: x })),
        ask: async () => { await c.say(P.cl); for (const el of c.main.querySelectorAll('.K3-cards .K3-card')) await c.lit(el, el._o.x); },
        explain: (o, el) => c.lit(el, RULE[o.x]), brief: () => c.say(RULE[cl]), after: async () => { box.querySelector('i').textContent = cl; await c.lit(box, full(n)); },
      });
    };
    const extra = one([1, 2]), mates = () => c.sort({
      key: 'ghep-cap', label: 'Ghép cặp trái nghĩa', bins: M.map(([[e, s]], i) => ({ id: i, s, html: binHtml(e, word(s)) })),
      items: M.flatMap(([, l], i) => any(l, extra === i ? 2 : 1).map(([e, s]) => ({ bin: i, s, html: card(e, word(s)) }))),
      ask: () => c.say(P.mate), show: it => c.say(it.s), explain: async (it, b, api) => { await c.lit(api.bins.find(x => x._o.id === b.id), b.s); await c.lit(api.el, it.s); }, brief: it => c.say(M[it.bin][2]), placed: it => c.say(M[it.bin][2]),
    });
    const oddOne = () => {
      const [g, o] = any(Object.keys(GR), 2), box = G.el('div', 'TN-g'), of = (k, n) => any([...GR[k][1]], n).map(e => ({ k, ok: k === o, el: G.el('button', 'TN-t', G.K3.pic(e)) })), L = G.shuffle([...of(g, 3), ...of(o, 1)]);
      L.forEach(x => box.append(x.el));
      return c.tap({
        key: `nhom-${g}-${o}`, label: 'Tìm bạn không cùng nhóm', scene: box, targets: L, reshuffle: () => { const ok = L.find(x => x.ok).el, was = [...box.children].indexOf(ok); do G.shuffle(L).forEach(x => box.append(x.el)); while ([...box.children].indexOf(ok) === was); },
        ask: () => c.say(P.odd), explain: async x => { await c.lit(x.el, GR[g][0]); await c.lit(L.filter(y => !y.ok).map(y => y.el), P.three); }, found: x => c.lit(x.el, GR[o][0]), after: () => c.lit(L.filter(y => !y.ok).map(y => y.el), GR[g][0]),
      });
    };
    // hai câu cùng lúc: phải lật cả hai mới là ngược lại
    const twoFlip = (a, b) => () => {
      const s = one([0, 1]), u = one([0, 1]), box = G.el('div', 'TN-row TN-one', [[a, s], [b, u]].map(([k, t]) => `<div class="TN-v"><div class="TN-s">${svg(k, t)}</div></div>`).join(''));
      return c.choice({
        key: `hai-${a}-${b}`, label: `Ngược với: ${V[a].n} ${wd(a, s)}, ${V[b].n} ${wd(b, u)}`, scene: box,
        options: [[1 - s, 1 - u], [1 - s, u], [s, 1 - u]].map(([x, y], i) => ({ x, y, ok: !i, cls: 'TN-d', html: `<span>${svg(a, x)}</span><span>${svg(b, y)}</span>` })),
        ask: async () => { await c.lit(box.children[0], st(a, s)); await c.lit(box.children[1], st(b, u)); await c.say(P.two); },
        explain: async (o, el) => { const i = o.x === s ? 0 : 1; await c.lit(el.children[i], i ? st(b, u) : st(a, s)); await c.lit([el.children[i], box.children[i]], P.half); },
        brief: () => c.say([pair(a), pair(b)]), after: async el => { await c.lit(el.children[0], st(a, 1 - s)); await c.lit(el.children[1], st(b, 1 - u)); },
      });
    };
    const readIt = k => () => {
      const t = one([0, 1]), z = one(Object.keys(READ).filter(x => x !== k)), box = G.el('div', 'K3-panel TN-big', `<span>${READ[k]}</span><span>${wd(k, t)}</span>`);
      return c.choice({
        key: `doc-${k}-${t}`, label: `Đọc: ${READ[k]} ${wd(k, t)}`, scene: box, reask: P.spell, options: [[k, t], [k, 1 - t], [z, one([0, 1])]].map(([x, y], i) => ({ x, y, ok: !i, cls: 'TN-c', html: svg(x, y) })),
        ask: () => c.say(P.read), explain: (o, el) => c.lit(el, st(o.x, o.y)), brief: () => c.lit(box, st(k, t)), after: () => c.lit(box, st(k, t)),
      });
    };
    const slip = ([cl, n]) => () => {
      const right = any(NOUN.filter(x => x !== n && T[x][0] !== T[n][0]), 8).filter((x, i, a) => a.findIndex(y => T[y][0] === T[x][0]) === i).slice(0, 2);
      return c.choice({
        key: `nham-${SLIP.findIndex(s => s[1] === n)}`, label: `Tìm từ dùng sai: ${cl} ${n}`,
        options: [[`${cl} ${n}`, n], ...right.map(x => [full(x), x])].map(([s, x], i) => ({ s, x, ok: !i, cls: 'pic', html: card(T[x][1], s) })),
        ask: async () => { await c.say(P.slip); for (const el of c.main.querySelectorAll('.K3-cards .K3-card')) await c.lit(el, el._o.s); },
        explain: async (o, el) => { await c.lit(el, P.fine); await c.say(RULE[T[o.x][0]]); }, brief: () => c.say(RULE[cl]),
        after: async el => { await c.say(P.must); el.lastElementChild.textContent = full(n); await c.lit(el, full(n)); },
      });
    };
    const bit = () => one([0, 1]);
    if (lv === 1) { const [a, b, d, e] = any(EASY, 4); return [mirror('lam', a, bit()), flip(b, bit()), mirror('lam', d, bit()), flip(e, bit()), conQua]; }
    if (lv === 2) { const [a, b] = any(ALL, 2), [n] = any([...of('con'), ...of('cái'), ...of('quả')], 1), m = one(['xe', 'hoa']); return [mirror('guong', a, bit()), word1(n), mates, oddOne, mirror('guong', b, bit()), word1(m)]; }
    const [a, b, d, e] = any(ALL, 4), [p, q] = any(SLIP, 2);
    return [mirror('mo', a, bit()), slip(p), twoFlip(d, e), mirror('mo', b, bit()), readIt(one(Object.keys(READ))), slip(q)];
  }

  G.Q.add({
    id: 'traingia', fresh: true, area: 'tv', skill: 'tv.tu', trains: ['tv.cau', 'kn.nghe'],
    title: 'Chiếc Gương Ngược', icon: '🪞', who: '🧙',
    story: h => `${h} ơi, gương thần của ông biến mọi thứ thành ngược lại!`,
    goals: ['Mình kéo thử xem gương làm gì nhé.', 'Mình tìm từ ngược lại và từ đi cùng nhau nhé.', 'Thử thách khó đây! Gương bị mờ, con phải nghĩ trước nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ALL.flatMap(k => [st(k, 1), st(k, 0), pair(k)]), ...EASY.flatMap(k => [pull(k, 1), pull(k, 0)]), ...NOUN.map(full), ...CL, ...Object.values(RULE), ...SLIP.map(s => s.join(' ')), ...Object.values(GR).map(g => g[0]), ...M.flatMap(([a, l, s]) => [a[1], ...l.map(x => x[1]), s])],
  });
})();


// ===== Nhiệm vụ "Mèo Mun Chuyển Nhà" (traiphai) — trái, phải, trên, dưới, ở giữa, trong, ngoài, trước, sau: đặt đồ lên kệ, dắt mèo trên bản đồ, tìm theo hai điều, đổi mốc, tìm câu tả sai =====
// Trái, phải luôn tính theo phía bé nhìn màn hình. Mèo làm mốc được vẽ từ sau lưng, nên bên trái của mèo cũng là bên trái của bé.
(function () {
  const K = '#2b2140', { pic, card } = G.K3, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['toan.vitri'] = 'Vị trí: trái, phải, trên, dưới, ở giữa';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], seq = n => Array.from({ length: n }, (_, i) => i), cap = s => s[0].toUpperCase() + s.slice(1);

  // ---------- đồ chơi và ba cái mốc
  const TOY = { bong: ['⚽', 'quả bóng'], gau: ['🧸', 'gấu bông'], xe: ['🚗', 'ô tô'], chuoi: ['🍌', 'quả chuối'], sach: ['📕', 'quyển sách'], mu: ['🎩', 'cái mũ'], ken: ['🎺', 'cái kèn'] };
  const CAT = `<path d="M70 84q24 6 22-18-1-14-10-12" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M70 84q24 6 22-18-1-14-10-12" fill="none" stroke="#5b5480" stroke-width="8" stroke-linecap="round"/><path d="M50 42q28 6 28 36 0 16-28 16T22 78q0-30 28-36z" fill="#5b5480" ${S}/><path d="M28 30L26 6l16 10h16L74 6l-2 24q4 22-22 22T28 30z" fill="#5b5480" ${S}/><path d="M50 18v14M42 20v9M58 20v9M50 60v18M41 64v11M59 64v11" stroke="#3d3763" stroke-width="4" stroke-linecap="round"/>`;
  const LAMP = `<path d="M50 40v44" stroke="${K}" stroke-width="10"/><path d="M50 42v40" stroke="#ffb347" stroke-width="4"/><path d="M28 94q0-14 22-14t22 14z" fill="#ff8a5c" ${S}/><path d="M34 8h32l16 38H18z" fill="#ffe14d" ${S}/><path d="M38 16l-8 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const MARK = { cay: ['🪴', 'cái cây'], meo: [CAT, 'con mèo'], den: [LAMP, 'cái đèn'] };
  const TS = Object.keys(TOY), MS = Object.keys(MARK), nameOf = o => (TOY[o] || MARK[o])[1], art = o => (TOY[o] || MARK[o])[0], svg = o => pic(art(o));
  const inSvg = (o, x, y, s) => /^\s*</.test(art(o)) ? `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})">${art(o)}</g>` : `<text x="${x}" y="${y + s * .33}" text-anchor="middle" font-size="${s * .88}">${art(o)}</text>`;
  // bàn tay úp xuống: tay trái có ngón cái ở bên phải
  const hand = d => `<svg viewBox="0 0 100 100"><g ${d === 'R' ? 'transform="translate(100 0) scale(-1 1)"' : ''}><path d="M22 56V30q0-7 7-7t7 7V18q0-7 7-7t7 7v-4q0-7 7-7t7 7v16-6q0-6 6-6t6 6v32l8-9q6-5 10 0t0 11L78 82q-6 12-24 12-32 0-32-38z" transform="translate(-4 0)" fill="${d === 'L' ? '#5fb4ff' : '#ff9a3d'}" ${S}/></g></svg>`;

  // ---------- câu đọc, ghép từ hai mảnh: [ai] + [ở đâu]
  const D = { L: { v: [-1, 0], near: 'bên trái', go: 'sang trái', op: 'R' }, R: { v: [1, 0], near: 'bên phải', go: 'sang phải', op: 'L' }, U: { v: [0, -1], near: 'phía trên', go: 'lên trên', op: 'D' }, D: { v: [0, 1], near: 'phía dưới', go: 'xuống dưới', op: 'U' } };
  const near = (d, m) => `ở ngay ${D[d].near} ${nameOf(m)}.`, side = (d, m) => `ở ${D[d].near} ${nameOf(m)}.`, put = o => `Con đặt ${nameOf(o)}`, who = o => cap(nameOf(o));
  const btw = (a, b) => { const [x, y] = MS.filter(m => m === a || m === b); return `ở giữa ${nameOf(x)} và ${nameOf(y)}.`; }, which = m => `Vậy món này ở bên nào ${nameOf(m)}?`;
  const ROW = ['ở hàng trên cùng.', 'ở hàng giữa.', 'ở hàng dưới cùng.'], COL = ['phía bên trái.', 'ngay chính giữa.', 'phía bên phải.'];
  const go = d => `Mèo đi ${D[d].go}.`, then = d => `Rồi mèo đi ${D[d].go}.`, BOX = { in: 'ở trong cái hộp.', out: 'ở ngoài cái hộp.', front: 'ở phía trước cái hộp.', back: 'ở phía sau cái hộp.' };
  const WHY = { L: 'Con biết vì đây là phía tay trái.', R: 'Con biết vì đây là phía tay phải.', U: 'Con biết vì chỗ này cao hơn.', D: 'Con biết vì chỗ này thấp hơn.', in: 'Con biết vì cái hộp bao quanh món này.', front: 'Con biết vì món này che cái hộp.', back: 'Con biết vì cái hộp che món này.' };
  const P = {
    left: 'Phía này là bên trái.', right: 'Phía này là bên phải.', it: 'Món này', house: 'Nhà này', find: 'Con tìm món đồ', and: 'Món đó cũng', again: 'Con nghe lại nhé.', hands: 'Con nhìn hai bàn tay nhé.',
    rows: 'Con đếm từ hàng cao xuống hàng thấp nhé.', sort: 'Món này ở trong hộp hay ở ngoài hộp?', step: 'Mèo đi nhầm từ chỗ này.', short: 'Mèo chưa đi hết lời dặn.', to: 'Mèo đi tới nhà', to2: 'Rồi mèo đi tới nhà', mark: 'Con tìm mốc trước, rồi nhìn sát bên cạnh.', more: 'Mèo còn một nhà nữa.',
    mid: 'Ở giữa thì hai bên đều có bạn.', both: 'Món đúng phải hợp cả hai điều.', whyMid: 'Con biết vì nó nằm giữa hai mốc.', moc: 'Con đổi sang nhìn mốc đang sáng.', whyMoc: 'Con biết vì mình đã nhìn đúng mốc.',
    clue: 'Con xếp ba món theo lời tả nhé.', clueX: 'Câu này chưa đúng với kệ.', clueY: 'Kệ còn chỗ trống.', whyClue: 'Con biết vì cả hai câu đều đúng.',
    bug: 'Có một câu tả sai. Con tìm câu đó nhé.', fine: 'Câu này tả đúng, mình không chọn.', real: 'Tả đúng phải là:',
    back: 'Con dắt mèo về chỗ lúc đầu nhé.', from: 'Lúc nãy mèo đi hai bước.', rev: 'Lúc về thì mèo đi ngược lại.', revLR: 'Sang phải thì về bằng cách sang trái.', revRL: 'Sang trái thì về bằng cách sang phải.', revUD: 'Lên trên thì về bằng cách xuống dưới.', revDU: 'Xuống dưới thì về bằng cách lên trên.',
    end: 'Nhà mới gọn đẹp quá! Mèo Mun cảm ơn con!',
  };
  const REV = { R: P.revLR, L: P.revRL, U: P.revUD, D: P.revDU };

  // ---------- sinh đề (thuần dữ liệu, thử được ngoài trình duyệt). Ô trên lưới 3x3: hàng * 3 + cột
  const step = (p, d) => { const x = p % 3 + D[d].v[0], y = (p / 3 | 0) + D[d].v[1]; return x < 0 || y < 0 || x > 2 || y > 2 ? -1 : y * 3 + x; };
  const KEYS = Object.keys(D);
  const gen = {
    side: () => { const d = one(['L', 'R']); return { m: one(MS), want: [{ o: one(TS), d }] }; },
    two: () => { const [a, b] = any(TS, 2); return { m: one(MS), want: G.shuffle([{ o: a, d: one(['L', 'R']) }, { o: b, d: one(['U', 'D']) }]) }; },
    // hàng năm món, đúng một món nằm giữa hai mốc
    mid: () => { const [a, b] = any(MS, 2), t = any(TS, 3), k = one([0, 1, 2]); const row = [t[1], t[2]]; row.splice(k, 0, a, t[0], b); return { row, a, b, ok: t[0] }; },
    // hàng sáu món, phải dùng cả hai điều mới ra một món
    both: () => { const [a, b] = any(MS, 2), t = any(TS, 4), k = one([1, 2]); const row = [t[1], t[2], t[3]]; row.splice(k, 0, a, t[0], b); return { row, ok: t[0], cond: G.shuffle([['R', a], ['L', b]]) }; },
    moc: () => { const [a, b] = any(MS, 2), t = one(TS), row = G.shuffle([a, b, t]), dir = m => row.indexOf(t) < row.indexOf(m) ? 'L' : 'R'; return { row, t, a, b, da: dir(a), db: dir(b) }; },
    clue: () => {
      for (;;) {
        const [a, b] = any(MS, 2), t = one(TS), set = [t, a, b], row = G.shuffle([...set]), dir = (r, x, y) => r.indexOf(x) < r.indexOf(y) ? 'L' : 'R';
        const cl = any([[t, a], [t, b], one([[a, b], [b, a]])], 2).map(([x, y]) => [x, dir(row, x, y), y]);
        const perms = set.flatMap(x => set.filter(y => y !== x).map(y => [x, y, set.find(z => z !== x && z !== y)]));
        if (perms.filter(r => cl.every(([x, d, y]) => dir(r, x, y) === d)).length === 1) return { set, row, cl };
      }
    },
    visit: () => {
      for (;;) {
        const ms = ['cay', 'den'], at = any(seq(9), 2), all = ms.flatMap((m, i) => KEYS.map(d => ({ m, d, cell: step(at[i], d) }))).filter(s => s.cell >= 0 && !at.includes(s.cell));
        const s1 = one(all), s2 = one(all.filter(s => s.m !== s1.m && s.cell !== s1.cell)); if (!s1 || !s2) continue;
        return { ms, at, stops: [s1, s2], from: one(seq(9).filter(p => !at.includes(p) && p !== s1.cell && p !== s2.cell)) };
      }
    },
    // hai bước rẽ, một ngang một dọc
    walk: () => { for (;;) { const from = one(seq(9)), ds = G.shuffle([one(['L', 'R']), one(['U', 'D'])]), a = step(from, ds[0]), b = a < 0 ? -1 : step(a, ds[1]); if (b >= 0) return { from, ds, path: [from, a, b] }; } },
    bug: () => {
      for (;;) {
        const ms = any(MS, 2), at = any(seq(9), 2), cells = Array(9).fill(null); ms.forEach((m, i) => { cells[at[i]] = m; });
        const t = G.shuffle([...TS]); seq(9).forEach(p => { if (!cells[p]) cells[p] = t.pop(); });
        const pairs = G.shuffle(ms.flatMap((m, i) => KEYS.map(d => ({ m, d, p: step(at[i], d) }))).filter(x => x.p >= 0 && TOY[cells[x.p]])), st = [];
        for (const x of pairs) if (st.length < 3 && !st.some(y => y.p === x.p)) st.push(x);
        if (st.length < 3 || new Set(st.map(x => x.m)).size < 2) continue;
        return { cells, st: st.map((x, i) => ({ o: cells[x.p], m: x.m, p: x.p, d: x.d, say: i ? x.d : D[x.d].op, ok: !i })) };
      }
    },
  };

  const CSS = `
.TP-w{display:flex;align-items:center;justify-content:center;gap:14px}
.TP-h{width:92px;flex:none;text-align:center;font-size:30px;font-weight:900;border-radius:24px;padding:6px 0;visibility:hidden}
.TP-h svg{width:80px;height:80px;display:block;margin:auto}.TP-w.on .TP-h{visibility:visible}
.TP-g{position:relative;display:grid;gap:10px;padding:14px;border-radius:26px;background:#b9773f;border:6px solid ${K};box-shadow:0 9px 0 ${K};flex:none}
.TP-g.free{background:none;border-color:transparent;box-shadow:none;padding:0}
.TP-c{width:108px;height:108px;box-sizing:border-box;border-radius:18px;border:4px solid #7c4a22;background:#ffe9c9;padding:4px;display:flex;align-items:center;justify-content:center;position:relative;transition:background .2s,transform .2s}
.TP-g.six .TP-c{width:90px;height:98px}.TP-g.six{gap:7px;padding:10px}
.TP-c svg{width:90%;height:90%;display:block;pointer-events:none;overflow:visible}
.TP-c.no{visibility:hidden}.TP-c.m{background:#fff6b8;border-color:${K}}
.TP-c.TP-e{border:4px dashed #8d80ab;background:#fffaf0}.TP-c.over{background:#ffe680}
.TP-t{display:flex;gap:18px;min-width:200px;height:112px;padding:0 20px;align-items:center;justify-content:center;background:#fffaf0;border:6px solid ${K};border-radius:30px}
.TP-i{width:92px;height:92px;padding:4px;background:none;border:0;border-radius:20px;touch-action:none;flex:none}
.TP-i svg{width:100%;height:100%;display:block;pointer-events:none;overflow:visible}
.TP-i.sel{background:#ffe680;box-shadow:0 0 0 5px #ff8a00}.TP-c .TP-i{width:84px;height:84px;margin:-4px}
.TP-g:has(.Q-drag){z-index:40}.K3-root .TP-i.Q-lit{transform:scale(1.12)}
.TP-g.map{background:#8fd16a;gap:22px;padding:16px}
.map .TP-c{background:#e9d3a0;border:0;overflow:visible}.map .TP-c.m{background:#c4ec9f}
.map .TP-c.r:after{content:"";position:absolute;left:100%;top:40px;width:22px;height:28px;background:#e9d3a0}
.map .TP-c.d:before{content:"";position:absolute;top:100%;left:40px;height:22px;width:28px;background:#e9d3a0}
.TP-cat{position:absolute;width:78px;height:78px;z-index:6;transition:left .35s,top .35s;pointer-events:none;filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 3px #fff)}
.TP-cat svg{width:100%;height:100%;overflow:visible}
.TP-c b{position:absolute;right:-6px;top:-8px;width:38px;height:38px;border-radius:50%;background:#ff5c6c;color:#fff;border:4px solid ${K};font-size:24px;line-height:30px;text-align:center;box-sizing:border-box;z-index:4}
.TP-c.foot{box-shadow:0 0 0 6px #ffd23f}
.TP-r{position:relative;width:640px;height:440px;border:6px solid ${K};border-radius:30px;overflow:hidden;box-shadow:0 9px 0 ${K};margin-right:90px}
.TP-r>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.TP-b{position:absolute;width:132px;height:132px;padding:0;background:none;border:0}.TP-b svg{width:100%;height:100%;display:block;pointer-events:none;overflow:visible}
.q_traiphai3 .Q-item{height:230px}.q_traiphai3 .Q-item .K3-p{width:200px;height:200px}
.q_traiphai3 .K3-card.pic{width:220px;height:214px}.q_traiphai3 .K3-card.pic .K3-p{width:190px;height:190px}
.q_traiphai3 .K3-card.TP-s{height:190px}.TP-s .K3-p{width:116px;height:116px}.K3-card.TP-L{order:-1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cfeadf"/>${seq(17).map(i => `<path d="M${i * 80 - 20} 0v640" stroke="#bfe0d2" stroke-width="22"/>`).join('')}<path d="M0 640h1280v160H0z" fill="#d9a066"/><path d="M0 628h1280v24H0z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M0 700h1280M0 752h1280" stroke="#c48a50" stroke-width="4"/><g ${S}><path d="M44 330h150v120H44z" fill="#e2ab68"/><path d="M106 330h26v44h-26z" fill="#fff3cf"/><path d="M1120 500h130v128h-130z" fill="#e2ab68"/><path d="M1172 500h26v40h-26z" fill="#fff3cf"/><path d="M1136 392h100v108h-100z" fill="#eebd80"/></g></svg>`;
  const HOUSE = ['#ff8a8a', '#7ec8ff', '#ffd23f', '#c79bff', '#8fe08a', '#ffb06b'], house = i => `<svg viewBox="0 0 100 100"><path d="M20 48h60v44H20z" fill="#fffaf0" ${S}/><path d="M8 52L50 12l42 40z" fill="${HOUSE[i % 6]}" ${S}/><path d="M42 92V66h16v26z" fill="#a9643a" ${S}/></svg>`;
  const boxArt = (o, inside, k) => { const b = k ? 2 : 38; return inside ? `<rect x="14" y="16" width="72" height="72" rx="8" fill="#c99159" ${S}/>${inSvg(o, 50, 52, 52)}<path d="M14 70h72v12q0 6-8 6H22q-8 0-8-6z" fill="#e2ab68" fill-opacity=".85" ${S}/>` : `<rect x="${b}" y="30" width="58" height="58" rx="8" fill="#c99159" ${S}/><path d="M${b} 70h58v12q0 6-8 6H${b + 8}q-8 0-8-6z" fill="#e2ab68" ${S}/>${inSvg(o, k ? 81 : 17, 70, 36)}`; };
  const mini = s => { const [x, y] = D[s.say].v; return card(`<rect x="1" y="1" width="98" height="98" rx="12" fill="#ffe9c9"/><path d="M34 2v96M66 2v96M2 34h96M2 66h96" stroke="#dcb98a" stroke-width="2"/>${inSvg(s.m, 50, 50, 31)}${inSvg(s.o, 50 + x * 32, 50 + y * 32, 30)}`); };

  function rounds(c, lv) {
    // lưới ô: content[i] = món | mốc | null (ô trống) | undefined (không có ô)
    const board = (cols, content, cls = '') => {
      const w = G.el('div', 'TP-w' + (lv === 1 && cols > 1 ? ' on' : '')), g = G.el('div', 'TP-g ' + cls), hs = ['L', 'R'].map(d => G.el('div', 'TP-h', hand(d) + (d === 'L' ? 'Trái' : 'Phải')));
      g.style.gridTemplateColumns = `repeat(${cols},auto)`;
      const cells = content.map(o => { const e = G.el(o === undefined ? 'div' : 'button', 'TP-c' + (o === undefined ? ' no' : o === null ? ' TP-e' : MARK[o] ? ' m' : ''), o ? svg(o) : ''); e._o = o; g.appendChild(e); return e; });
      w.append(hs[0], g, hs[1]); return { w, g, cells, hs, show: () => w.classList.add('on') };
    };
    // nhắc hai bàn tay rồi giảng
    const useHands = async B => { B.show(); await c.lit(B.hs, P.hands); };
    const intro = async B => { await c.lit(B.hs[0], P.left); await c.lit(B.hs[1], P.right); };

    // Đặt đồ vào ô trống. want: [{ o, cell, say }], tell(cell): lời tả ô đó
    const place = q => () => {
      const B = board(q.cols, q.cells, q.cls), tray = G.el('div', 'TP-t'), spots = B.cells.filter(e => e._o === null), its = G.shuffle(q.items).map(o => { const e = G.el('button', 'TP-i', svg(o)); e._o = o; return e; }); let sel = null;
      const inTray = () => its.filter(e => e.parentNode === tray), at = o => B.cells.indexOf(its.find(e => e._o === o).parentNode);
      const pick = e => { sel = e || null; its.forEach(x => x.classList.toggle('sel', x === sel)); };
      const move = (e, t) => { if (t !== tray && t.firstChild && t.firstChild !== e) tray.appendChild(t.firstChild); t.appendChild(e); pick(inTray()[0]); };
      const reset = () => { its.forEach(e => tray.appendChild(e)); pick(its[0]); };
      return c.make({
        key: q.key, label: q.label,
        build(host, api) {
          host.append(B.w, tray);
          its.forEach(e => { api.drag(e, { targets: () => [...spots, tray], drop: t => t && move(e, t), tap: () => pick(e) }); e.addEventListener('click', ev => ev.stopPropagation()); });
          spots.forEach(s => api.on(s, () => { if (sel) move(sel, s); })); reset();
        },
        ready: () => inTray().length < its.length, reset, check: () => q.check(at, inTray().length),
        async solve(fast) { reset(); for (const [o, i] of q.sol) { move(its.find(e => e._o === o), B.cells[i]); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        wrong() { reset(); q.bad.forEach(([o, i]) => move(its.find(e => e._o === o), B.cells[i])); },
        ask: async r => { if (!r && q.intro) await intro(B); await c.say(q.text); },
        explain: async r => { await q.explain(r, B, its); await c.say([P.again, ...q.text]); }, brief: () => c.say(q.text), after: () => q.after(B, its),
      });
    };
    const cellQ = q => place({
      ...q, items: q.want.map(w => w.o), text: q.want.flatMap(w => [put(w.o), ...w.say]), sol: q.want.map(w => [w.o, w.cell]), bad: q.want.map((w, i) => [w.o, i ? w.cell : q.badCell]),
      check: (at, left) => { const w = q.want.find(w => at(w.o) >= 0 && at(w.o) !== w.cell); return w ? { w, cell: at(w.o) } : left ? { w: q.want.find(w => at(w.o) < 0) } : true; },
      explain: async (r, B) => { if (r.cell == null) return; await c.lit(B.cells[r.cell], [P.it, ...q.tell(r.cell)]); await q.tip(B); },
    });
    const CROSS = [undefined, null, undefined, null, 0, null, undefined, null, undefined], DC = { L: 3, R: 5, U: 1, D: 7 }, CD = { 3: 'L', 5: 'R', 1: 'U', 7: 'D' };
    const aroundQ = g => {
      const want = g.want.map(w => ({ ...w, cell: DC[w.d], say: [near(w.d, g.m)] }));
      return cellQ({
        key: `quanh-${g.m}-${g.want.map(w => w.d).join('')}`, label: `Đặt đồ ${g.want.map(w => D[w.d].near).join(', ')} ${nameOf(g.m)}`, cols: 3, cls: 'free', want, badCell: DC[D[want[0].d].op],
        cells: CROSS.map(x => x === 0 ? g.m : x), tell: i => [near(CD[i], g.m)], tip: useHands,
        after: async (B, its) => { for (const w of want) await c.lit(its.find(e => e._o === w.o), WHY[w.d]); },
      });
    };
    const flatQ = (g, first) => { const w = g.want[0], i = w.d === 'L' ? 0 : 2; return cellQ({ key: `ben-${g.m}-${w.d}`, label: `Đặt đồ ${D[w.d].near} ${nameOf(g.m)}`, cols: 3, cells: [null, g.m, null], want: [{ ...w, cell: i, say: [near(w.d, g.m)] }], badCell: 2 - i, intro: first, tell: k => [near(k ? 'R' : 'L', g.m)], tip: useHands, after: (B, its) => c.lit(its[0], WHY[w.d]) }); };
    const rowQ = () => { const r = one([0, 1, 2]), o = one(TS); return cellQ({ key: 'hang-' + r, label: 'Đặt đồ ' + ROW[r].slice(0, -1), cols: 1, cells: [null, null, null], want: [{ o, cell: r, say: [ROW[r]] }], badCell: (r + 1) % 3, tell: i => [ROW[i]], tip: () => c.say(P.rows), after: (B, its) => c.lit(its[0], [who(o), ROW[r]]) }); };
    const whereRC = i => [ROW[i / 3 | 0], COL[i % 3]];
    const corner = () => one([0, 1, 2, 3, 5, 6, 7, 8]);
    const gridQ = () => { const k = corner(), o = one(TS), full = any(seq(9).filter(i => i !== k), 4), deco = any([...TS.filter(x => x !== o)], 4), cells = seq(9).map(i => full.includes(i) ? deco[full.indexOf(i)] : null); return cellQ({ key: 'o-' + k, label: `Đặt đồ ${whereRC(k).join(' ').replace(/\./g, '')}`, cols: 3, cells, want: [{ o, cell: k, say: whereRC(k) }], badCell: seq(9).find(i => i !== k && !full.includes(i)), tell: whereRC, tip: async B => { await c.say(P.rows); await useHands(B); }, after: (B, its) => c.lit(its[0], [who(o), ...whereRC(k)]) }); };
    const clueQ = () => {
      const g = gen.clue(), text = g.cl.flatMap(([x, d, y]) => [who(x), side(d, y)]);
      return place({
        key: `manhmoi-${g.cl.map(x => x[1]).join('')}`, label: 'Xếp ba món theo hai câu tả', cols: 3, cells: [null, null, null], items: g.set, text: [P.clue, ...text], sol: g.row.map((o, i) => [o, i]), bad: [...g.row].reverse().map((o, i) => [o, i]),
        check: (at, left) => left ? { left } : g.cl.find(([x, d, y]) => (at(x) < at(y) ? 'L' : 'R') !== d) || true,
        explain: async (r, B, its) => { if (r.left) { await c.say(P.clueY); return; } await useHands(B); await c.lit([r[0], r[2]].map(o => its.find(e => e._o === o)), [who(r[0]), side(r[1], r[2]), P.clueX]); },
        after: () => c.say(P.whyClue),
      });
    };

    // Tìm món trên kệ
    const findQ = q => () => {
      const B = board(q.cols, q.cells, q.cls), T = B.cells.filter(e => q.all || !MARK[e._o]).map(el => ({ el, ok: el._o === q.ok }));
      return c.tap({ key: q.key, label: q.label, scene: B.w, targets: T, ask: () => c.say(q.text), explain: async t => { await q.explain(t.el, B); await c.say([P.again, ...q.text]); }, brief: () => c.say(q.text), after: () => q.after(B, T.find(t => t.ok).el) });
    };
    const findRC = () => { const k = corner(), cells = any([...TS, ...MS], 9); return findQ({ key: 'timo-' + k, label: `Tìm món ${whereRC(k).join(' ').replace(/\./g, '')}`, cols: 3, cells, all: true, ok: cells[k], text: [P.find, ...whereRC(k)], explain: async (e, B) => { await c.lit(e, [P.it, ...whereRC(B.cells.indexOf(e))]); await useHands(B); }, after: (B, e) => c.lit(e, [who(cells[k]), ...whereRC(k)]) }); };
    const sideOf = (row, o, m) => row.indexOf(o) < row.indexOf(m) ? 'L' : 'R', marks = (B, l) => B.cells.filter(e => l.includes(e._o));
    const midQ = () => { const g = gen.mid(); return findQ({ key: `giua-${[g.a, g.b].sort().join('-')}`, label: `Tìm món ${btw(g.a, g.b).slice(0, -1)}`, cols: 5, cells: g.row, ok: g.ok, text: [P.find, btw(g.a, g.b)], explain: async (e, B) => { await c.lit(e, [P.it, ...(m => [side(sideOf(g.row, e._o, m), m)])(sideOf(g.row, e._o, g.a) === 'L' ? g.a : g.b)]); await c.lit(marks(B, [g.a, g.b]), P.mid); }, after: (B, e) => c.lit([e, ...marks(B, [g.a, g.b])], P.whyMid) }); };
    const bothQ = () => {
      const g = gen.both(), [[d1, m1], [d2, m2]] = g.cond;
      return findQ({ key: `haidieu-${m1}-${m2}`, label: `Tìm món ${D[d1].near} ${nameOf(m1)}, ${D[d2].near} ${nameOf(m2)}`, cols: 6, cls: 'six', cells: g.row, ok: g.ok, text: [P.find, side(d1, m1), P.and, side(d2, m2)], explain: async (e, B) => { const [, m] = g.cond.find(([d, m]) => sideOf(g.row, e._o, m) !== d); await useHands(B); await c.lit([e, ...marks(B, [m])], [P.it, side(sideOf(g.row, e._o, m), m)]); await c.say(P.both); }, after: (B, e) => c.lit([e, ...marks(B, [m1, m2])], P.whyMid) });
    };
    const mocQ = () => {
      const g = gen.moc(), B = board(3, g.row), at = o => B.cells.find(e => e._o === o); B.cells.forEach(e => { e.style.pointerEvents = 'none'; });
      const q = async () => { await c.lit([at(g.t), at(g.a)], [who(g.t), side(g.da, g.a)]); await c.lit([at(g.t), at(g.b)], which(g.b)); };
      return c.choice({
        key: `doimoc-${g.a}-${g.b}-${g.db}`, label: `Đổi mốc: ${nameOf(g.t)} ở bên nào ${nameOf(g.b)}`, scene: B.w, options: ['L', 'R'].map(d => ({ d, ok: d === g.db, cls: 'TP-s TP-' + d, html: `<span class="K3-p">${hand(d)}</span><span>${d === 'L' ? 'Trái' : 'Phải'}</span>` })), ask: q,
        explain: async () => { await useHands(B); await c.lit(at(g.b), P.moc); await c.lit([at(g.t), at(g.b)], which(g.b)); }, brief: () => c.lit([at(g.t), at(g.b)], [who(g.t), side(g.db, g.b)]), after: () => c.lit([at(g.t), at(g.b)], [who(g.t), side(g.db, g.b), P.whyMoc]),
      });
    };
    const bugQ = () => {
      const g = gen.bug(), B = board(3, g.cells); B.cells.forEach(e => { e.style.pointerEvents = 'none'; });
      const cardOf = s => [...c.main.querySelectorAll('.K3-card')].find(e => e._o.s === s), line = s => [who(s.o), near(s.say, s.m)], on = s => [B.cells[s.p], ...marks(B, [s.m])];
      const read = async () => { for (const e of [...c.main.querySelectorAll('.K3-card')]) await c.lit(e, line(e._o.s)); };
      return c.choice({
        key: `sai-${g.st[0].d}-${g.st[0].m}`, label: `Tìm câu tả sai: ${nameOf(g.st[0].o)} ${near(g.st[0].say, g.st[0].m).slice(0, -1)}`, scene: B.w, options: g.st.map(s => ({ s, ok: s.ok, cls: 'pic', html: mini(s) })),
        ask: async () => { await c.say(P.bug); await read(); }, explain: async o => { await c.lit(on(o.s), [...line(o.s), P.fine]); await c.say(P.bug); }, brief: o => c.lit(on(o.s), [...line(o.s), P.fine]),
        after: async () => { const s = g.st[0]; await c.lit([cardOf(s), ...on(s)].filter(Boolean), [P.real, who(s.o), near(s.d, s.m)]); },
      });
    };

    // Hộp: trong, trước, sau (chạm đúng món)
    const boxQ = () => {
      const w = one(['in', 'front', 'back']), t = any(TS, 3), r = G.el('div', 'TP-r', `<svg viewBox="0 0 640 440"><rect width="640" height="440" fill="#fff1d6"/><path d="M0 236h640v204H0z" fill="#e9c08c"/><path d="M0 236h640" ${S}/><ellipse cx="495" cy="330" rx="60" ry="12" opacity=".2"/></svg>`);
      const POS = { back: [420, 200, 1], in: [330, 176, 3], front: [120, 292, 5] }, T = ['back', 'in', 'front'].map((k, i) => { const e = G.el('button', 'TP-b', svg(t[i])), [x, y, z] = POS[k]; Object.assign(e.style, { left: x + 'px', top: y + 'px', zIndex: z }); if (k === 'in') e.style.width = e.style.height = '116px'; r.appendChild(e); return { el: e, ok: k === w, k }; });
      const bx = G.el('div', '', `<svg viewBox="0 0 640 440"><path fill-rule="evenodd" d="M160 130h330v220H160zM184 154v148h282V154z" fill="#e2ab68" ${S}/><path d="M160 302h330v48H160z" fill="#d1954f" ${S}/></svg>`), dim = G.el('div', '', `<svg viewBox="0 0 640 440"><path d="M180 150h290v156H180z" fill="#a8743f"/></svg>`);
      [[bx, 4], [dim, 2]].forEach(([e, z]) => { Object.assign(e.style, { position: 'absolute', inset: 0, zIndex: z, pointerEvents: 'none' }); e.firstChild.style.cssText = 'width:100%;height:100%;display:block'; r.appendChild(e); });
      return c.tap({ key: 'hop-' + w, label: 'Tìm món ' + BOX[w].slice(0, -1), scene: r, targets: T, ask: () => c.say([P.find, BOX[w]]), explain: async x => { await c.lit(x.el, [P.it, BOX[x.k]]); await c.say([P.again, P.find, BOX[w]]); }, brief: () => c.say([P.find, BOX[w]]), after: () => c.lit(T.find(x => x.ok).el, WHY[w]) });
    };
    const inOut = () => {
      const t = any(TS, 4);
      return c.sort({
        key: 'trongngoai', label: 'Phân loại trong hộp, ngoài hộp', bins: [['in', 'Trong', 'bong'], ['out', 'Ngoài', 'bong']].map(([id, n]) => ({ id, html: `<span class="K3-p">${pic(id === 'in' ? '<rect x="12" y="14" width="76" height="76" rx="8" fill="#c99159" ' + S + '/><circle cx="50" cy="52" r="15" fill="#ff5c6c" ' + S + '/>' : '<rect x="40" y="26" width="58" height="62" rx="8" fill="#c99159" ' + S + '/><circle cx="18" cy="70" r="15" fill="#ff5c6c" ' + S + '/>')}</span>${n}` })),
        items: t.map((o, i) => ({ bin: i < 2 ? 'in' : 'out', html: card(boxArt(o, i < 2, i % 2)) })), ask: () => c.say(P.sort), explain: async (it, b, api) => { await c.lit(api.el, [P.it, BOX[it.bin]]); }, placed: it => c.say([P.it, BOX[it.bin]]),
      });
    };

    // Bản đồ: at/ms là các mốc, còn lại là nhà. go(i) di chuyển mèo tới ô i
    const town = (from, ms = [], at = []) => {
      const B = board(3, seq(9).map(i => at.includes(i) ? ms[at.indexOf(i)] : 'bong'), 'map'), cat = G.el('div', 'TP-cat', pic(CAT)), off = one(seq(6));
      B.cells.forEach((e, i) => { if (i % 3 < 2) e.classList.add('r'); if (i < 6) e.classList.add('d'); if (!at.includes(i)) e.innerHTML = house(i + off); else if (ms[at.indexOf(i)] === 'cay') e.innerHTML = pic('🌳'); });
      B.g.appendChild(cat); B.go = i => { const e = B.cells[i]; cat.style.left = e.offsetLeft + 15 + 'px'; cat.style.top = e.offsetTop + 32 + 'px'; };
      B.homes = seq(9).filter(i => !at.includes(i)); setTimeout(() => B.go(B.now), 0); B.now = from; return B;
    };
    // đi từng ô: chạm nhà sát bên để mèo bước tới; chạm lại ô vừa qua là lùi một bước
    const walkQ = back => () => {
      const g = gen.walk(), A = back ? g.path[2] : g.path[0], B = town(A), goal = back ? g.path[0] : g.path[2]; let path = [A];
      const show = () => { B.now = path[path.length - 1]; B.go(B.now); B.cells.forEach((e, i) => e.classList.toggle('foot', path.includes(i))); };
      const toGo = back ? [...g.path].reverse() : g.path, text = [...(back ? [P.from] : []), go(g.ds[0]), then(g.ds[1]), ...(back ? [P.back] : [])];
      const reset = () => { path = [A]; show(); };
      return c.make({
        key: `${back ? 've' : 'di'}-${g.ds.join('')}`, label: `${back ? 'Dắt mèo về, lúc đi' : 'Dắt mèo đi'} ${g.ds.map(d => D[d].go).join(', ')}`,
        build(host, api) { host.append(B.w); B.cells.forEach((e, i) => api.on(e, () => { if (i === path[path.length - 2]) path.pop(); else if (KEYS.some(d => step(B.now, d) === i) && !path.includes(i)) path.push(i); else { c.retrigger(e, 'bad'); return; } show(); })); show(); },
        ready: () => path.length > 1, reset,
        check: () => { if (back ? B.now === goal : path.join() === toGo.join()) return true; const i = path.findIndex((p, k) => p !== toGo[k]); return i < 0 ? { short: 1 } : { p: path[i] }; },
        async solve(fast) { reset(); for (const p of toGo.slice(1)) { path.push(p); show(); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        wrong() { const d = KEYS.find(d => step(A, d) >= 0 && step(A, d) !== toGo[1]); path = [A, step(A, d)]; show(); },
        ask: async r => { if (!r && !back) await intro(B); await c.say(text); },
        explain: async r => { if (back) await c.say([P.rev, REV[g.ds[1]], REV[g.ds[0]]]); else if (r.short) await c.say(P.short); else { await c.lit(B.cells[r.p], P.step); await useHands(B); } await c.say([P.again, ...text]); },
        brief: () => c.say(back ? [REV[g.ds[1]], REV[g.ds[0]]] : text), after: () => c.say(back ? P.rev : [go(g.ds[0]), then(g.ds[1])]),
      });
    };
    // ghé hai nhà theo mốc
    const visitQ = () => {
      const g = gen.visit(), B = town(g.from, g.ms, g.at), text = [P.to, near(g.stops[0].d, g.stops[0].m), P.to2, near(g.stops[1].d, g.stops[1].m)]; let s = [];
      const show = () => { B.cells.forEach((e, i) => { const b = e.querySelector('b'); if (b) b.remove(); e.classList.toggle('foot', s.includes(i)); if (s.includes(i)) e.appendChild(G.el('b', '', s.indexOf(i) + 1)); }); B.now = s.length ? s[s.length - 1] : g.from; B.go(B.now); };
      const reset = () => { s = []; show(); }, tell = i => { for (const w of g.stops.map(x => x.m)) for (const d of KEYS) if (step(g.at[g.ms.indexOf(w)], d) === i) return near(d, w); return null; };
      return c.make({
        key: `ghe-${g.stops.map(x => x.m + x.d).join('-')}`, label: `Đi tới nhà ${g.stops.map(x => near(x.d, x.m).slice(7, -1)).join(', rồi ')}`,
        build(host, api) { host.append(B.w); B.homes.forEach(i => api.on(B.cells[i], () => { if (s.includes(i)) s = s.slice(0, s.indexOf(i)); else { if (s.length === 2) s.pop(); s.push(i); } show(); })); show(); },
        ready: () => s.length > 0, reset, check: () => { const k = s.findIndex((p, i) => p !== g.stops[i].cell); return k >= 0 ? { p: s[k] } : s.length < 2 ? { more: 1 } : true; },
        async solve(fast) { reset(); for (const x of g.stops) { s.push(x.cell); show(); if (!fast) { G.sfx('pop'); await c.nap(800); } } }, wrong() { s = [B.homes.find(i => i !== g.stops[0].cell && i !== g.from)]; show(); },
        ask: () => c.say(text),
        explain: async r => { if (r.more) await c.say(P.more); else { const t = tell(r.p); if (t) await c.lit(B.cells[r.p], [P.house, t]); await c.lit(marks(B, g.ms), P.mark); if (t) await useHands(B); } await c.say([P.again, ...text]); },
        brief: () => c.say(text), after: async () => { for (const x of g.stops) await c.lit([B.cells[x.cell], ...marks(B, [x.m])], [P.house, near(x.d, x.m)]); },
      });
    };

    if (lv === 1) return [flatQ(gen.side(), true), rowQ(), boxQ, inOut, walkQ()];
    if (lv === 2) return [aroundQ(gen.two()), findRC(), midQ(), visitQ, gridQ(), visitQ];
    return [bothQ(), mocQ, clueQ(), bugQ, walkQ(true), bugQ];
  }

  G.Q.add({
    id: 'traiphai', fresh: true, area: 'toan', skill: 'toan.vitri', trains: ['toan.hinh', 'kn.nghe'],
    title: 'Mèo Mun Chuyển Nhà', icon: '📦', who: '🐈‍⬛', gen,
    story: h => `${h} ơi, Mèo Mun mới chuyển nhà. Đồ đạc lộn xộn quá!`,
    goals: ['Con nghe rồi đặt đồ đúng chỗ nhé.', 'Con nhớ nhìn cái mốc trước nhé.', 'Thử thách khó đây! Con nghe hết lời tả nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(WHY), ...Object.values(BOX), ...ROW, ...COL, ...TS.flatMap(o => [put(o), who(o)]), ...MS.flatMap(m => [who(m), which(m), ...KEYS.map(d => near(d, m)), side('L', m), side('R', m)]), btw('cay', 'meo'), btw('cay', 'den'), btw('meo', 'den'), ...KEYS.flatMap(d => [go(d), then(d)])])],
  });
})();


// ===== Nhiệm vụ "Rạp Chuyện Cổ" (truyenco) — nghe kể chuyện cổ từng cảnh rồi trả lời: ai, ở đâu, việc nào trước, vì sao; ai nói câu nào; tìm câu kể sai; rút bài học =====
// Mỗi mức một truyện dân gian, kể lại bằng lời tự viết: 1 Dê Đen và Dê Trắng, 2 Cóc kiện Trời, 3 Cây khế. Truyện kể dần qua các câu, nên thứ tự câu trong rounds là thứ tự truyện.
(function () {
  G.learn.SKILLS['tv.nghehieu'] = 'Nghe kể chuyện và trả lời';
  const K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const L = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const at = (x, y, s, h, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${h}</g>`, an = (c, h) => `<g class="TC-${c}">${h}</g>`;
  const emo = (e, x, y, z) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${e}</text>`;
  const eyes = (x, y, d, m) => m === 'gian' ? `<path d="M${x - d - 5} ${y - 8}l8 4M${x + d + 5} ${y - 8}l-8 4" ${L}/><circle cx="${x - d}" cy="${y}" r="2.800" fill="${K}"/><circle cx="${x + d}" cy="${y}" r="2.800" fill="${K}"/>` : `<circle cx="${x - d}" cy="${y}" r="2.800" fill="${K}"/><circle cx="${x + d}" cy="${y}" r="2.800" fill="${K}"/>`;
  const mouth = (x, y, m) => m === 'vui' ? `<path d="M${x - 6} ${y}q6 9 12 0z" fill="#c8384e" stroke="${K}" stroke-width="2"/>` : m === 'ngac' ? `<ellipse cx="${x}" cy="${y + 3}" rx="4" ry="5" fill="#c8384e" stroke="${K}" stroke-width="2"/>` : `<path d="M${x - 6} ${y + 4}q6 -7 12 0" fill="none" ${L}/>`;

  // ---- nhân vật: gốc toạ độ ở chân, nhìn sang phải, cao khoảng 80
  const goat = (f, m = 'vui') => { const d = f === 'den', c = d ? '#5a5468' : '#fffdf6', h = d ? '#ffd98a' : '#c98a4b'; return `<path d="M-26 -24V0M-14 -22V0M10 -22V0M22 -24V0" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-26 -24V-1M-14 -22V-1M10 -22V-1M22 -24V-1" stroke="${c}" stroke-width="5"/><path d="M-34 -44l-9 -9 3 15z" fill="${c}" ${L}/><rect x="-36" y="-50" width="66" height="32" rx="16" fill="${c}" ${L}/><path d="M34 -72q-2 -18 -16 -18M42 -72q2 -16 -8 -22" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M34 -72q-2 -18 -16 -18M42 -72q2 -16 -8 -22" fill="none" stroke="${h}" stroke-width="4" stroke-linecap="round"/><path d="M42 -40l4 14 6 -14z" fill="${c}" ${L}/><path d="M24 -44q-6 -30 14 -30q12 0 18 14q8 4 6 12q-3 8 -16 7l-10 3z" fill="${c}" ${L}/><path d="M26 -66l-15 1 13 9z" fill="#ffb7c0" ${L}/><circle cx="42" cy="-60" r="3.200" fill="${d ? '#fff' : K}"/>${d ? `<circle cx="43" cy="-60" r="1.700" fill="${K}"/>` : ''}<path d="${m === 'vui' ? 'M48 -48q5 4 10 0' : 'M48 -46q5 -5 10 0'}" fill="none" stroke="${d ? '#fff' : K}" stroke-width="2.500" stroke-linecap="round"/>${m === 'gian' ? `<path d="M36 -70l10 5" stroke="${d ? '#fff' : K}" stroke-width="3" stroke-linecap="round"/>` : ''}`; };
  const fish = `<path d="M-20 0l-18 -13v26z" fill="#ff9a3d" ${L}/><ellipse rx="24" ry="15" fill="#ffb74d" ${L}/><path d="M-4 -14q-3 14 0 28" fill="none" ${L}/><circle cx="12" cy="-3" r="3" fill="${K}"/><path d="M14 6q4 2 7 -1" fill="none" stroke="${K}" stroke-width="2"/>`;
  const toad = (m = 'vui') => `<ellipse cx="-25" cy="-6" rx="14" ry="8" fill="#a8824a" ${L}/><ellipse cx="25" cy="-6" rx="14" ry="8" fill="#a8824a" ${L}/><path d="M-30 -14q-2 -36 30 -36t30 36q-2 14 -30 14t-30 -14z" fill="#b8935a" ${L}/><ellipse cy="-10" rx="18" ry="9" fill="#f0dba8"/><circle cx="-15" cy="-49" r="10" fill="#b8935a" ${L}/><circle cx="15" cy="-49" r="10" fill="#b8935a" ${L}/>${eyes(0, -50, 15, m)}<path d="${m === 'vui' ? 'M-15 -30q15 13 30 0' : 'M-13 -25q13 -9 26 0'}" fill="none" ${L}/><g fill="#8a6a38"><circle cx="-22" cy="-24" r="3"/><circle cx="22" cy="-22" r="3"/><circle cy="-43" r="2.500"/></g>`;
  const limb = (d, f) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round"/>`;
  // người: c màu áo, hat: khan | bui | mu | set | toc, m nét mặt, up giơ tay
  const man = (c, hat, m = 'vui', up) => `<path d="M-9 -16V-2M9 -16V-2" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M-9 -16V-2M9 -16V-2" stroke="#6d5a86" stroke-width="7"/>${limb(up ? 'M-14 -40L-29 -58' : 'M-14 -40L-24 -24', c)}${limb(up ? 'M14 -40L29 -58' : 'M14 -40L24 -24', c)}<path d="M-14 -47h28l7 34h-42z" fill="${c}" ${L}/><circle cy="-62" r="19" fill="#ffd9b0" ${L}/>${eyes(0, -62, 7, m)}${mouth(0, -54, m)}` + ({
    khan: `<path d="M-19 -66q0 -17 19 -17t19 17q-19 -9 -38 0z" fill="#8a5a34" ${L}/>`, bui: `<circle cy="-86" r="7" fill="${K}"/><path d="M-19 -66q0 -17 19 -17t19 17q-19 -9 -38 0z" fill="${K}" ${L}/>`,
    mu: `<path d="M-20 -73l-3 -21 12 9 11 -15 11 15 12 -9 -3 21z" fill="#ffd23f" ${L}/><path d="M-12 -45q12 28 24 0q-12 7 -24 0z" fill="#fff" ${L}/>`, set: `<path d="M-20 -68l-6 -20 14 8 4 -14 10 13 10 -11 3 14 12 -5 -8 16q-19 -9 -39 -1z" fill="#ff6a3d" ${L}/>`, toc: `<path d="M-19 -62q-3 -21 19 -21t19 21q-9 -10 -19 -9t-19 9z" fill="${K}"/>`,
  })[hat];
  const EM = (m, up) => man('#5fc46a', 'khan', m, up), ANH = (m, up) => man('#d9465a', 'bui', m, up), TROI = (m, up) => man('#ffb52e', 'mu', m, up), SET = (m, up) => man('#4a7de0', 'set', m, up);
  // chim lớn đang bay sang phải, tâm ở thân
  const bird = (m = 'vui') => `<path d="M-46 4l-42 -16 10 16 -14 10 44 6z" fill="#ff7f50" ${L}/><path d="M34 -10q14 -34 34 -30q20 4 18 22q-2 14 -22 16z" fill="#3fa7d6" ${L}/><path d="M84 -28l22 9 -22 8z" fill="#ffc53a" ${L}/><path d="M62 -40q-8 -16 -20 -14q10 4 8 12M70 -41q0 -16 -10 -20" fill="none" stroke="#ff7f50" stroke-width="5" stroke-linecap="round"/><ellipse rx="52" ry="25" fill="#3fa7d6" ${L}/><ellipse cx="6" cy="9" rx="34" ry="12" fill="#c5edff"/><circle cx="70" cy="-24" r="3.500" fill="${K}"/>${m === 'met' ? `<path d="M62 -34l12 3" ${L}/><path d="M50 -22q-6 8 0 11q6 -3 0 -11z" fill="#bfe9ff" stroke="${K}" stroke-width="2"/>` : ''}` + an('flap', `<path d="M-26 -4q-22 -62 -2 -64q28 6 44 62z" fill="#7fd0f0" ${L}/><path d="M-24 -38q12 4 20 32M-20 -56q18 8 24 46" fill="none" stroke="${K}" stroke-width="2.500"/>`);
  const star5 = (x, y, r, f) => `<path d="${[...Array(10)].map((_, i) => { const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .55 : r; return (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('')}z" fill="${f}" ${L}/>`;
  const khe = (x, y, r = 10) => star5(x, y, r, '#e8e23c');
  const gold = (x, y, s = 1) => at(x, y, s, `<path d="M-14 6l4 -14 12 -4 13 6 2 12 -9 6h-16z" fill="#ffcf2e" ${L}/><path d="M-6 -4l7 -3" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);
  const bag = (x, y, s) => at(x, y, s, `<path d="M-11 -30q-24 14 -20 32q20 10 42 10t20 -12q2 -20 -20 -30z" fill="#c98a5a" ${L}/><path d="M-15 -40l5 9h20l5 -9q-14 6 -30 0z" fill="#e6b06b" ${L}/>`);
  const drops = (c = '#dff3ff') => an('mua', seq(24, i => `<path d="M${(i * 53) % 310 + 6} ${50 + (i * 29) % 125}l-4 14" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`));
  const cloud = (x, y, s = 1, f = '#fff') => at(x, y, s, `<path d="M-40 14a16 16 0 0 1 4 -31a24 24 0 0 1 44 -6a19 19 0 0 1 30 18a11 11 0 0 1 0 19z" fill="${f}" ${L}/>`);
  const tree = (x, y, s, fr) => at(x, y, s, `<path d="M-9 0L-6 -60H6L9 0z" fill="#96603a" ${L}/><path d="M-46 -58a24 24 0 0 1 8 -44a36 34 0 0 1 72 0a24 24 0 0 1 12 44q-46 14 -92 0z" fill="#4fb558" ${L}/>${fr ? khe(-26, -72) + khe(4, -92) + khe(28, -70) + khe(0, -62) : ''}`);
  const house = (x, y, s, f = '#fff1c9') => at(x, y, s, `<path d="M-30 0V-34H30V0z" fill="${f}" ${L}/><path d="M-42 -32Q0 -46 0 -66Q0 -46 42 -32z" fill="#d98b4a" ${L}/><path d="M-9 0V-24H9V0z" fill="#96603a" ${L}/>`);
  const say = (x, y, e) => an('pop', `<path d="M${x - 34} ${y + 2}l-16 12 16 4z" fill="#fff" ${L}/><rect x="${x - 36}" y="${y - 26}" width="72" height="48" rx="14" fill="#fff" ${L}/>` + emo(e, x, y + 10, 32));

  // ---- phông cảnh 320x200
  const sky = f => `<rect width="320" height="200" fill="${f}"/>`, ground = (f = '#8fd86f', y = 150) => `<path d="M0 ${y}q80 -14 160 -4t160 -2V200H0z" fill="${f}" ${L}/>`;
  const river = sky('#bfeaff') + cloud(70, 36, .7) + `<rect y="146" width="320" height="60" fill="#4fbbee"/><path d="M96 170q10 -7 20 0t20 0M190 182q10 -7 20 0t20 0M150 192q8 -6 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-4 128H78q12 30 4 76H-4zM324 128H242q-12 30 -4 76H324z" fill="#7ccc62" ${L}/>`;
  const plank = `<path d="M66 122H254V132H66z" fill="#c98a4b" ${L}/><path d="M96 122v10M128 122v10M160 122v10M192 122v10M224 122v10" stroke="${K}" stroke-width="2"/>`;
  const grass = (x, y) => `<path d="M${x - 16} ${y}l-6 -18 12 10 2 -20 9 18 8 -16 2 16 10 -8 -5 18z" fill="#2f9e4f" ${L}/>`;
  const heaven = sky('#ffe3f0') + cloud(50, 40, .8) + cloud(276, 34, .7) + `<path d="M0 156a26 26 0 0 1 46 -8a30 30 0 0 1 56 -2a30 30 0 0 1 56 0a30 30 0 0 1 56 0a30 30 0 0 1 56 2a26 26 0 0 1 50 10V200H0z" fill="#fff" ${L}/>`;
  const sea = (top = '#9fe0ff') => sky(top) + `<rect y="140" width="320" height="60" fill="#2f9fe0"/><path d="M20 160q12 -9 24 0t24 0M130 178q12 -9 24 0t24 0M240 162q12 -9 24 0t24 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const jar = `<path d="M-20 -46h40q22 22 -4 46h-32q-26 -24 -4 -46z" fill="#c1693c" ${L}/><ellipse cy="-46" rx="22" ry="6" fill="#7cc8ee" ${L}/>`, door = `<path d="M-30 0V-84H30V0z" fill="#7a2f3c" ${L}/><path d="M-22 0V-76H22V0z" fill="#d9465a" ${L}/><circle cx="12" cy="-38" r="4" fill="#ffd23f" ${L}/>`;
  const splash = (x, y) => an('pop', `<path d="M${x - 34} ${y}q-10 -22 -18 -20M${x - 14} ${y - 6}q-4 -26 -14 -32M${x + 14} ${y - 6}q4 -26 14 -32M${x + 34} ${y}q10 -22 18 -20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  const cut = (x, y, s, h, cl, flip) => `<clipPath id="tc-${cl}"><rect x="0" y="0" width="320" height="${cl}"/></clipPath><g clip-path="url(#tc-${cl})">${at(x, y, s, h, flip)}</g>`;
  const drum = `<path d="M-26 -44q-10 22 0 44h52q10 -22 0 -44z" fill="#d9465a" ${L}/><ellipse cy="-44" rx="26" ry="9" fill="#fff1c9" ${L}/><path d="M-26 -8q26 10 52 0" fill="none" stroke="#ffd23f" stroke-width="5"/>`;

  // ---- ba truyện: mỗi cảnh { h: hình, s: [câu kể] }
  const sc = (h, ...s) => ({ h, s });
  const DE = [
    sc(river + plank + grass(276, 130) + grass(302, 132) + an('trai', at(42, 128, .85, goat('den'))), 'Dê Đen qua cầu để tìm cỏ non.'),
    sc(river + plank + house(32, 128, .7) + an('phai', at(272, 128, .85, goat('trang'), 1)), 'Dê Trắng qua cầu để thăm bà.'),
    sc(river + plank + an('trai', at(112, 122, .85, goat('den'))) + an('phai', at(212, 122, .85, goat('trang'), 1)), 'Hai bạn gặp nhau giữa cây cầu hẹp.'),
    sc(river + plank + at(108, 122, .8, goat('den', 'gian')) + at(216, 122, .8, goat('trang', 'gian'), 1) + an('nhun', at(150, 176, .9, fish)) + say(222, 160, '🤝'), 'Cá bảo nhường nhau.', 'Nhưng không ai chịu nhường.'),
    sc(river + plank + an('roi', cut(112, 200, .8, goat('den', 'buon'), 176) + cut(212, 200, .8, goat('trang', 'buon'), 176, 1)) + splash(118, 176) + splash(206, 176) + emo('💥', 160, 112, 40), 'Hai bạn húc nhau, rơi tõm xuống suối.'),
  ];
  const COC = [
    sc(sky('#ffd98a') + `<circle cx="258" cy="44" r="24" fill="#ff8a2b" ${L}/>` + an('quay', `<g stroke="#ff8a2b" stroke-width="6" stroke-linecap="round">${seq(8, i => `<path d="M258 12v-9" transform="rotate(${i * 45} 258 44)"/>`)}</g>`) + ground('#c79a5f') + `<path d="M30 166l24 10 -8 22M54 176l34 -8M190 164l20 14 -6 20M210 178l40 -6 20 14M130 180l16 18" fill="none" stroke="#6f4a28" stroke-width="4" stroke-linecap="round"/><path d="M258 158q-4 -26 8 -34M258 142l-12 -10" fill="none" stroke="#8a6a38" stroke-width="5" stroke-linecap="round"/>` + at(120, 164, 1, toad('buon')), 'Lâu lắm rồi trời không mưa.'),
    sc(sky('#bfeaff') + ground() + cloud(262, 34, .8) + an('trai', at(236, 168, .8, toad()) + emo('🦀', 172, 168, 38) + emo('🐝', 128, 118, 34) + emo('🐅', 66, 166, 62)), 'Cóc rủ Cua, Ong và Cọp lên gặp Trời.'),
    sc(heaven + at(60, 172, .95, jar) + emo('🦀', 60, 126, 32) + at(160, 166, 1, door) + an('nhun', emo('🐝', 206, 100, 32)) + emo('🐯', 266, 146, 46) + cloud(264, 160, .9, '#eef6ff'), 'Cua nấp trong chum nước.', 'Ong nấp sau cánh cửa.', 'Cọp nấp sau đám mây.'),
    sc(heaven + an('nhun', at(116, 166, 1.1, toad('gian'))) + at(206, 172, 1.1, drum) + `<path d="M156 128L190 116" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` + an('pop', emo('💥', 226, 96, 36)), 'Cóc đánh trống, gọi Trời thật to.'),
    sc(heaven + an('rung', at(164, 170, 1.15, SET('ngac', 1))) + emo('🐝', 214, 82, 34) + emo('🦀', 118, 176, 34) + emo('🐯', 270, 160, 56) + at(52, 170, .8, toad()) + `<path d="M116 40l-14 24h12l-8 20 22 -28h-12l10 -16z" fill="#ffd23f" ${L}/>`, 'Thần Sét ra đuổi Cóc.', 'Ong đốt, Cua kẹp, Cọp gầm, Thần Sét thua.'),
    sc(sky('#8fb4d6') + cloud(60, 34, .9, '#6d84a3') + cloud(262, 36, .9, '#6d84a3') + ground('#5fbf57') + at(160, 92, .8, TROI('vui', 1)) + cloud(162, 96, .9, '#dfeaf6') + grass(40, 172) + grass(280, 176) + grass(236, 168) + an('nhun', at(130, 188, .85, toad())) + drops(), 'Trời đành cho mưa xuống.', 'Đồng ruộng xanh trở lại.'),
  ];
  const lang = sky('#c9f0ff') + ground();
  const KHE = [
    sc(lang + `<path d="M176 160h140v36H164z" fill="#e8d25a" ${L}/><path d="M184 172h128M178 184h134" stroke="#b69a2a" stroke-width="4" stroke-dasharray="7 6"/>` + house(272, 154, .9) + at(212, 178, .85, ANH('vui', 1)) + tree(48, 172, 1, 1) + at(108, 182, .8, EM('buon')), 'Anh lấy hết ruộng, em chỉ có cây khế.'),
    sc(lang + tree(86, 176, 1.25, 1) + an('phai', at(206, 72, .8, bird(), 1)) + khe(114, 62, 9) + at(274, 184, .85, EM('ngac', 1)), 'Chim to đến ăn khế của em.', 'Chim hứa trả vàng, dặn em may túi nhỏ.'),
    sc(sea() + an('trai', at(120, 104, 1, `<g transform="translate(-6 -18)">${at(0, 0, .68, EM('vui', 1))}</g>` + bird()) + bag(100, 92, .55)) + `<path d="M226 166q20 -44 48 -44t54 44z" fill="#e8cf84" ${L}/>` + gold(254, 142, .8) + gold(278, 132, .9) + gold(300, 146, .8), 'Chim chở em ra đảo vàng.'),
    sc(lang + tree(286, 162, .7, 1) + at(76, 180, .95, EM()) + bag(132, 168, .8) + an('nhun', gold(166, 128)) + at(202, 182, .8, man('#c9b79a', 'toc', 'vui', 1)) + at(250, 184, .65, man('#e6a0b8', 'toc', 'vui', 1)), 'Em lấy vừa đủ, rồi chia cho người nghèo.'),
    sc(lang + house(48, 160, .95, '#ffc9a0') + tree(276, 172, 1.05, 1) + at(118, 182, .95, ANH('vui', 1)) + at(208, 182, .85, EM('ngac')) + an('pop', `<path d="M146 62h34l-8 -9M180 80h-34l8 9" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`), 'Anh đòi đổi nhà lấy cây khế.'),
    sc(sea('#ffe2b0') + `<path d="M-10 200q20 -80 170 -80t180 80z" fill="#e8cf84" ${L}/>` + bag(196, 158, 2) + gold(170, 86, .9) + gold(196, 78, 1) + gold(222, 88, .9) + at(110, 178, 1.05, ANH('vui', 1)) + gold(46, 172) + gold(268, 176) + gold(74, 180, .8), 'Anh mang túi thật to đi lấy vàng.'),
    sc(sea('#a9b9d6') + at(98, 66, .85, `<g transform="rotate(16)">${bird('met')}</g>`) + an('roi', cut(214, 192, 1, ANH('ngac', 1), 166) + gold(268, 118) + gold(170, 104, .9) + gold(262, 78, .8)) + splash(214, 164), 'Túi nặng quá, anh rơi tõm xuống biển.'),
    sc(lang + `<path d="M0 168q60 -10 90 34H0z" fill="#2f9fe0" ${L}/>` + tree(274, 168, .9, 1) + at(120, 182, 1, ANH('buon')) + at(196, 182, .95, EM()) + an('pop', emo('❤️', 158, 78, 34)), 'Anh bơi vào bờ và xin lỗi em.'),
  ];
  const S = (h, vb = '0 0 320 200') => { const n = S.n = (S.n || 0) + 1; return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${h.replace(/tc-(\d+)/g, `tc-$1-${n}`)}</svg>`; };   // clipPath cần tên riêng cho từng hình
  const FACE = { den: ['Dê Đen', S(at(-10, 0, 1, goat('den')), '-54 -98 108 104')], trang: ['Dê Trắng', S(at(-10, 0, 1, goat('trang')), '-54 -98 108 104')], ca: ['Cá', S(at(5, 0, 1.2, fish), '-46 -44 92 88')], coc: ['Cóc', S(toad(), '-46 -76 92 88')], ong: ['Ong', S(emo('🐝', 0, 28, 76), '-46 -44 92 88')], cua: ['Cua', S(emo('🦀', 0, 28, 76), '-46 -44 92 88')], cop: ['Cọp', S(emo('🐯', 0, 28, 76), '-46 -44 92 88')], troi: ['Trời', S(TROI(), '-52 -104 104 108')] };

  // ---- câu hỏi chọn thẻ: a = [câu trả lời, hình], đáp án đúng đứng đầu; from = cảnh giúp nhớ lại; tell = cảnh kể trước khi hỏi
  const big = (e, bg = '#fff3d6') => sky(bg) + emo(e, 160, 142, 116), wood = sky('#cdeec0') + ground('#6fbf5c') + tree(66, 178, 1.1) + tree(160, 170, 1.2) + tree(256, 180, 1.1), room = sky('#ffe1ee') + `<path d="M0 150H320V200H0z" fill="#d9a066" ${L}/><rect x="206" y="40" width="70" height="60" rx="6" fill="#bfeaff" ${L}/><path d="M241 40v60M206 70h70" ${L}/><path d="M40 156v-30h110v30M34 126h122" fill="none" stroke="#96603a" stroke-width="12" stroke-linecap="round"/>`;
  const broad = river.replace(/<path d="M96 170.*?\/>/, '') + `<path d="M56 116H264L300 176H20z" fill="#d9d2e6" ${L}/><path d="M56 116L20 176M264 116L300 176" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M50 136H270M40 154H280" stroke="#b3a9c6" stroke-width="4"/>`;
  const SLEEP = ['Vì buồn ngủ quá.', big('😴')], DARK = ['Vì trời tối quá.', big('🌙', '#4b4a86')];
  const kid = (c, x, m, up) => at(x, 184, 1.1, man(c, 'toc', m, up));
  const Q = {
    dau: { q: 'Hai bạn dê gặp nhau ở đâu?', from: DE[2], a: [['Trên cây cầu.', river + plank], ['Trong khu rừng.', wood], ['Trong nhà.', room]] },
    cau: { q: 'Cây cầu trong truyện thế nào?', from: DE[2], a: [['Cây cầu hẹp.', river + plank], ['Cây cầu rộng.', broad]] },
    kien: { q: 'Vì sao Cóc lên gặp Trời?', from: COC[0], a: [['Vì lâu quá không có mưa.', COC[0].h], SLEEP, DARK] },
    thua: { q: 'Vì sao Thần Sét thua?', from: COC[4], a: [['Vì các bạn cùng giúp Cóc.', sky('#fff3d6') + at(80, 176, 1, toad()) + emo('🐝', 150, 96, 56) + emo('🦀', 172, 178, 60) + emo('🐯', 254, 160, 84)], SLEEP, DARK] },
    trong: { q: 'Cóc gọi Trời bằng cách nào?', from: COC[3], a: [['Cóc đánh trống.', sky('#fff3d6') + at(160, 180, 2.3, drum)], ['Cóc thổi kèn.', big('🎺')], ['Cóc gõ cửa.', sky('#fff3d6') + at(160, 188, 1.9, door)]] },
    tra: { q: 'Vì sao chim trả vàng cho em?', from: KHE[1], a: [['Vì chim đã ăn khế của em.', sky('#e2f6d8') + khe(66, 100, 38) + khe(126, 142, 26) + at(226, 118, .9, bird(), 1)], ['Vì em bắt được chim.', sky('#ffe6c9') + at(160, 110, 1.05, bird('met')) + `<path d="M40 184V16M80 184V16M120 184V16M160 184V16M200 184V16M240 184V16M280 184V16M24 16H296M24 184H296" stroke="#8a6a38" stroke-width="8" stroke-linecap="round"/>`], ['Vì em cho chim cái nhà.', sky('#e6e0ff') + house(90, 176, 1.5) + at(232, 100, .75, bird(), 1)]] },
    doan: { q: 'Con đoán xem, chim chở anh thế nào?', from: KHE[5], hint: 'Con nhớ lại cái túi của anh nhé.', a: [['Chim bay không nổi.', sea('#d5dcec') + at(150, 116, 1.1, `<g transform="rotate(14)">${bird('met')}</g>`) + `<path d="M280 40v64M266 90l14 18 14 -18" fill="none" stroke="#e2403a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`], ['Chim bay nhanh hơn.', sea() + at(196, 76, .95, bird()) + `<path d="M14 50h70M6 76h84M18 102h66" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`], ['Chim xin thêm vàng.', sky('#e2f6d8') + at(120, 104, 1, bird()) + an('pop', gold(256, 86, 1.8)) + gold(232, 150, 1.4) + gold(280, 154, 1.4)]] },
    hoc: { q: 'Truyện khuyên mình điều gì?', from: KHE[6], a: [['Lấy vừa đủ, đừng tham lam.', sky('#e2f6d8') + bag(108, 136, 2) + emo('👍', 226, 136, 82)], ['Lấy càng nhiều càng tốt.', sky('#ffe6c9') + bag(160, 148, 2.6) + gold(118, 40, 1.5) + gold(160, 30, 1.7) + gold(202, 42, 1.5) + gold(52, 172, 1.4) + gold(268, 172, 1.4)], ['Đừng trồng cây khế.', sky('#ffdfe2') + tree(160, 190, 1.45, 1) + `<path d="M84 24L236 184" stroke="#e2403a" stroke-width="13" stroke-linecap="round"/>`]] },
    giong: { q: 'Bạn nào giống người em?', from: KHE[3], a: [['Bạn này lấy một cái, chia bạn một cái.', lang + kid('#5fa8f0', 84, 'vui') + kid('#ffb02e', 236, 'vui') + emo('🍪', 128, 158, 40) + emo('🍪', 192, 158, 40)], ['Bạn này ôm hết đồ chơi.', room + kid('#d9465a', 160, 'gian') + emo('🧸', 118, 170, 54) + emo('🚗', 208, 176, 54) + emo('⚽', 160, 186, 40)], ['Bạn này giành hết bánh.', lang + kid('#9a63e0', 96, 'vui', 1) + emo('🍪', 60, 112, 36) + emo('🍪', 134, 112, 36) + emo('🍪', 96, 78, 36) + kid('#ffb02e', 246, 'buon')]] },
  };
  // ai: đáp án đúng đầu tiên, số = cảnh kể về bạn đó
  const AI = { co: ['Ai đi tìm cỏ non?', ['den', DE[0]], ['trang', DE[1]]], ba: ['Ai đi thăm bà?', ['trang', DE[1]], ['den', DE[0]]] };
  const LOI = {
    de: { who: ['den', 'trang', 'ca'], l: [['Tôi muốn ăn cỏ non.', 'den', '🌿', DE[0]], ['Tôi muốn thăm bà.', 'trang', '👵', DE[1]], ['Cầu hẹp lắm, hai bạn nhường nhau đi!', 'ca', '🤝', DE[3]]] },
    coc: { who: ['coc', 'ong', 'troi'], l: [['Các bạn ơi, mình đi gặp Trời nhé!', 'coc', '👋', COC[1]], ['Thùng thùng! Trời ơi, cho mưa đi!', 'coc', '🥁', COC[3]], ['Vo ve! Tôi đốt đây!', 'ong', '💢', COC[4]], ['Được rồi, ta cho mưa ngay.', 'troi', '🌧️', COC[5]]] },
  };
  const NAP = { cua: ['chum', 'Cua nấp ở đâu?', 0], ong: ['cua', 'Ong nấp ở đâu?', 1], cop: ['may', 'Cọp nấp ở đâu?', 2] };
  const CHO = { chum: S(at(0, 0, 1.4, jar), '-52 -84 104 90'), cua: S(door, '-52 -90 104 96'), may: S(cloud(2, 0, 1.15), '-52 -48 104 90') };
  const SAI = [[1, 'Con mèo đến ăn khế của em.'], [2, 'Em cưỡi ngựa ra đảo vàng.'], [4, 'Anh đòi đổi nhà lấy con gà.'], [5, 'Anh mang túi bé xíu đi lấy vàng.']];
  const P = {
    more: 'Con nghe tiếp nhé.', again: 'Mình nghe lại cảnh này nhé.', other: 'Bạn này làm việc khác.', lay: 'Người em có giành hết không nhỉ?', no: 'Truyện không kể như vậy.',
    put: 'Con xếp tranh theo thứ tự nhé.', self: 'Con nhớ truyện và tự xếp tranh nhé.', late: 'Việc này xảy ra sau.',
    first: 'Việc nào xảy ra trước nhất?', last: 'Việc nào xảy ra sau cùng?', noFirst: 'Còn một việc xảy ra trước nữa.', noLast: 'Còn một việc xảy ra sau nữa.',
    who: 'Ai nói câu này?', noWho: 'Bạn này không nói câu đó.', hide: 'Con đưa từng bạn vào chỗ nấp.', noHide: 'Bạn ấy không nấp ở đây.',
    cross: 'Con chạm dê để hai bạn qua cầu.', stuck: 'Cầu hẹp, chỉ một bạn đi được thôi.', notYet: 'Còn bạn chưa qua cầu.', yield: 'Một bạn lùi lại cho bạn kia qua trước.', both: 'Nhường nhau thì ai cũng qua được.',
    fill: 'Con xếp vàng vừa đầy túi nhỏ.', heavy: 'Túi nặng quá, chim bay không nổi.', room: 'Túi vẫn còn chỗ trống.', fly: 'Túi vừa đủ, chim bay lên rồi!',
    bug: 'Mình kể lại, có một câu kể sai.', find: 'Con chạm tranh bị kể sai nhé.', fine: 'Tranh này kể đúng rồi.', fix: 'Phải kể thế này mới đúng.',
  };

  const CSS = `
.TC-st{position:relative;width:496px;height:310px;border:10px solid #b9823f;outline:4px solid ${K};border-radius:22px;overflow:hidden;background:#3c2f66;box-shadow:0 12px 0 4px rgba(20,12,40,.4);flex:none}
.TC-st.sm{width:432px;height:270px}
.TC-st svg,.TC-c svg,.TC-g svg,.q_truyenco3 .K3-slot i svg{width:100%;height:100%;display:block}
.TC-v{position:absolute;inset:0}.TC-v.new{animation:TC-new .4s}
.TC-st>em{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:130px;font-style:normal;background:repeating-linear-gradient(#d9465a 0 26px,#c23a4e 26px 34px);transition:transform .5s;z-index:2}
.TC-st.open>em{transform:translateY(-101%)}
.TC-dots{position:absolute;left:0;right:0;bottom:6px;display:flex;gap:7px;justify-content:center;z-index:3}.TC-dots i{width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid ${K}}.TC-dots i.on{background:#ffd23f;transform:scale(1.3)}
.q_truyenco3 .K3-card.TC-c{width:240px;min-width:0;height:156px;padding:0;overflow:hidden}
.q_truyenco3 .K3-card.TC-o{width:188px;height:124px}
.q_truyenco3 .K3-slot i{overflow:hidden}
.q_truyenco3 .K3-card.pic{width:236px;height:214px}
.TC-hi .K3-ear{bottom:auto;top:200px}
.q_truyenco3 .Q-item{height:134px;min-width:150px;border-radius:44px;padding:4px 26px}
.q_truyenco3 .Q-item .K3-p{width:104px;height:104px}
.TC-g{display:grid;grid-template-columns:repeat(2,304px);gap:26px;margin-right:112px}
.TC-g button{width:304px;height:194px;padding:0;border:7px solid ${K};border-radius:28px;overflow:hidden;background:#fff}
.TC-br{position:relative;width:704px;height:380px;border:8px solid #b9823f;outline:4px solid ${K};border-radius:26px;overflow:hidden;margin-right:112px;background:#bfeaff}
.TC-br>svg{position:absolute;inset:0;width:100%;height:100%}
.TC-br button{position:absolute;top:104px;width:112px;height:120px;background:none;border:0;padding:0;transition:left .7s ease-in-out;border-radius:26px}
.TC-br button svg{width:100%;height:100%;overflow:visible}
.TC-au{width:560px;height:350px;border:8px solid #b9823f;outline:4px solid ${K};border-radius:26px;overflow:hidden;margin-right:112px;background:#9fe0ff}
.TC-au svg{width:100%;height:100%}.TC-au .TC-b{transition:transform .5s}
.q_truyenco3 .K3-card.TC-k{min-width:0;width:170px;height:112px;font-size:60px;flex-direction:row}
.TC-k svg{width:92px;height:80px}
.TC-st g[class^="TC-"]{transform-box:fill-box;transform-origin:center}
.TC-st .TC-trai{animation:TC-trai 1.6s ease-out}.TC-st .TC-phai{animation:TC-phai 1.6s ease-out}.TC-st .TC-roi{animation:TC-roi .9s ease-in}.TC-st .TC-pop{animation:TC-pop .5s .7s backwards}
.TC-st .TC-nhun{animation:TC-nhun .7s infinite alternate ease-in-out}.TC-st .TC-rung{animation:TC-rung .25s infinite alternate}.TC-st .TC-quay{animation:TC-quay 9s linear infinite}.TC-st .TC-mua{animation:TC-mua .5s linear infinite}
.TC-st g.TC-flap[class],.TC-au .TC-flap{transform-box:fill-box;transform-origin:50% 100%;animation:TC-flap .45s infinite alternate ease-in-out}
@keyframes TC-new{from{opacity:.2;transform:scale(1.06)}}
@keyframes TC-trai{from{transform:translateX(-110px)}}@keyframes TC-phai{from{transform:translateX(110px)}}
@keyframes TC-roi{from{transform:translateY(-90px)}}@keyframes TC-pop{from{transform:scale(0)}}
@keyframes TC-nhun{to{transform:translateY(-9px)}}@keyframes TC-rung{from{transform:translateX(-4px)}to{transform:translateX(4px)}}
@keyframes TC-quay{to{transform:rotate(360deg)}}@keyframes TC-mua{to{transform:translate(-4px,14px)}}@keyframes TC-flap{to{transform:scaleY(.55)}}
`;
  // sân đình đêm trăng, đèn lồng
  const lan = (x, y, f) => `<path d="M${x} 0V${y - 30}" stroke="${K}" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="34" ry="30" fill="${f}" stroke="${K}" stroke-width="5"/><path d="M${x - 12} ${y - 28}q-10 28 0 56M${x + 12} ${y - 28}q10 28 0 56" fill="none" stroke="${K}" stroke-width="2.500" opacity=".5"/><path d="M${x} ${y + 30}v26" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#2f2c63"/>${G.K3.stars(60, 420)}<circle cx="1010" cy="96" r="54" fill="#fff0b8"/><path d="M-20 420Q200 360 260 250Q330 360 640 372Q950 360 1020 250Q1080 360 1300 420L1300 470H-20z" fill="#7a3648" stroke="${K}" stroke-width="6"/><path d="M60 470H1220V700H60z" fill="#5a4486"/>${[90, 1130].map(x => `<rect x="${x}" y="466" width="56" height="240" fill="#a3423f" stroke="${K}" stroke-width="5"/>`).join('')}<path d="M0 690H1280V800H0z" fill="#8f6a4c" stroke="${K}" stroke-width="5"/>${seq(9, i => `<path d="M${i * 160} 690l-30 110" stroke="${K}" stroke-width="3" opacity=".4"/>`)}${lan(190, 200, '#ff6b5e')}${lan(1130, 380, '#ffb52e')}${lan(232, 420, '#ffb52e')}</svg>`;

  function rounds(c, lv) {
    // rạp nhỏ: kể từng cảnh, kể xong hạ màn để bé nhớ lại
    const rap = sm => {
      const el = G.el('div', 'TC-st' + (sm ? ' sm' : ''), '<div class="TC-v"></div><em>🏮</em><div class="TC-dots"></div>'), v = el.firstChild, d = el.lastChild;
      const show = async s => { v.innerHTML = S(s.h); c.retrigger(v, 'new'); el.classList.add('open'); await c.nap(350); for (const t of s.s) { await c.say(t); await c.nap(150); } };
      const close = async () => { el.classList.remove('open'); d.innerHTML = ''; await c.nap(450); };
      const tell = async l => { for (let i = 0; i < l.length; i++) { d.innerHTML = l.length > 1 ? l.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('') : ''; await show(l[i]); await c.nap(250); } };
      return { el, show, close, tell, once: async (...l) => { await tell(l); await close(); } };
    };
    const opening = async (r, l, replay, from) => { if (replay) { await r.once(...from); return; } if (!l.length) return; if (l[0] !== DE[0] && l[0] !== COC[0] && l[0] !== KHE[0]) await c.say(P.more); await r.once(...l); };
    const readCards = async () => { for (const e of c.main.querySelectorAll('.K3-card')) await c.lit(e, e._o.s); };
    // nghe rồi chọn: câu trả lời được đọc và sáng lên từng thẻ
    const chon = (id, l, after) => () => {
      const w = Q[id], r = rap();
      return c.choice({
        key: 'hoi-' + id, label: w.q, scene: r.el, options: w.a.map(([s, h], i) => ({ s, ok: !i, cls: 'TC-c', html: S(h) })),
        ask: async replay => { await opening(r, l, replay, [w.from]); await c.say(w.q); await readCards(); },
        explain: async (o, el) => { await c.lit(el, o.s); if (id !== 'hoc') await c.say(w.hint || (id === 'giong' ? P.lay : P.no)); await c.say(P.again); await r.once(w.from); await c.say(w.q); },
        brief: () => r.once(w.from), after: async card => { await c.lit(card, w.a[0][0]); if (after) await r.tell(after); },
      });
    };
    const ai = (id, l) => () => {
      const [q, ok, no] = AI[id], r = rap();
      return c.choice({
        key: 'ai-' + id, label: q, scene: r.el, options: [ok, no].map(([k, s], i) => ({ k, s, ok: !i, cls: 'pic', html: `<span class="K3-p">${FACE[k][1]}</span><span>${FACE[k][0]}</span>` })),
        ask: async replay => { await opening(r, l, replay, l); await c.say(q); }, explain: async (o, el) => { await c.lit(el, P.other); await r.once(o.s); await c.say(q); }, brief: () => r.once(ok[1]), after: () => r.show(ok[1]),
      });
    };
    // xếp tranh; self: không kể lại trước
    const xep = (key, l, all, idx, self) => () => {
      const r = rap(), T = idx.map(i => all[i]); setTimeout(() => r.el.parentNode && r.el.parentNode.classList.add('TC-hi'), 0);
      return c.order({
        key: 'xep-' + key, label: `Xếp ${T.length} tranh theo truyện`, scene: r.el, slots: T.map(() => ''), slotSize: [176, 110], items: T.map((s, i) => ({ s, pos: i, cls: 'TC-c TC-o', html: S(s.h) })),
        ask: async replay => { await opening(r, l, replay, all); await c.say(self ? P.self : P.put); },
        explain: async it => { await r.once(it.s); await c.say(P.late); }, brief: (it, pos) => r.once(T[pos]),
        placed: (it, k) => r.once(T[k]),
      });
    };
    const truoc = l => () => {
      const r = rap(), last = Math.random() < .5, T = any([1, 2, 3, 4], 3).sort(), ok = last ? T[2] : T[0], q = last ? P.last : P.first;
      return c.choice({
        key: (last ? 'sau-' : 'truoc-') + T.join(''), label: q, scene: r.el, options: T.map(i => ({ i, ok: i === ok, cls: 'TC-c', html: S(COC[i].h) })),
        ask: async replay => { await opening(r, l, replay, COC.slice(1, 5)); await c.say(q); }, explain: async o => { await r.once(COC[o.i]); await c.say([last ? P.noLast : P.noFirst, q]); }, brief: () => r.once(COC[ok]), after: () => r.show(COC[ok]),
      });
    };
    // nghe câu nói, đưa bong bóng lời cho đúng bạn; đúng thì cảnh đó hiện ra, thành ra kể lại cả truyện
    const loi = id => () => {
      const w = LOI[id], r = rap(1), line = it => c.lit(c.main.querySelector('.Q-item'), it.t);
      return c.sort({
        key: 'loi-' + id, label: 'Ai nói câu nào?', scene: r.el, keep: true, bins: w.who.map(k => ({ id: k, html: `<span class="K3-p">${FACE[k][1]}</span><span>${FACE[k][0]}</span>` })),
        items: w.l.map(([t, bin, e, s]) => ({ t, bin, s, html: `<span class="K3-p">${G.K3.pic(e)}</span>` })), ask: async () => {}, show: async it => { await line(it); await c.say(P.who); },
        explain: async (it, b, api) => { await c.lit(api.bins.find(e => e._o.id === b.id), P.noWho); await c.say(P.again); await r.once(it.s); await line(it); }, brief: it => r.once(it.s),
        placed: async it => { r.el.querySelector('.TC-v').innerHTML = S(it.s.h); r.el.classList.add('open'); await c.say(it.t); await r.close(); },
      });
    };
    const nap = l => () => {
      const r = rap(1);
      return c.sort({
        key: 'nap', label: 'Cua, Ong, Cọp nấp ở đâu?', scene: r.el, bins: ['chum', 'cua', 'may'].map(id => ({ id, html: `<span class="K3-p">${CHO[id]}</span>` })), items: Object.entries(NAP).map(([k, [bin, q, i]]) => ({ q, bin, i, html: `<span class="K3-p">${FACE[k][1]}</span>` })),
        ask: async replay => { await opening(r, l, replay, l); await c.say(P.hide); }, show: it => c.say(it.q), explain: async (it, b, api) => { await c.lit(api.bins.find(e => e._o.id === b.id), P.noHide); await c.say(P.again); await r.once(COC[2]); await c.say(it.q); },
        brief: it => c.say(COC[2].s[it.i]), placed: it => c.say(COC[2].s[it.i]),
      });
    };
    // hai dê kẹt giữa cầu: chạm bạn đang kẹt thì bạn ấy lùi, chạm khi cầu trống thì bạn ấy qua (0 bờ mình, 1 giữa cầu, 2 bờ kia)
    const quaCau = () => {
      const X = { den: [2, 238, 460], trang: [574, 344, 116] }, st = { den: 1, trang: 1 }, el = {}; let moved = false;
      const draw = () => { for (const k in el) el[k].style.left = X[k][st[k]] + 'px'; };
      const step = k => { const o = k === 'den' ? 'trang' : 'den'; moved = true; if (st[k] === 1) st[k] = st[o] === 1 ? 0 : 2; else if (st[k] === 0) st[k] = st[o] === 1 ? 1 : 2; draw(); };
      return c.make({
        key: 'nhuong', label: 'Giúp hai dê nhường nhau qua cầu',
        build(host, api) {
          const b = G.el('div', 'TC-br', `<svg viewBox="0 0 704 380"><rect width="704" height="380" fill="#bfeaff"/><circle cx="600" cy="50" r="26" fill="#ffd23f" ${L}/><rect y="262" width="704" height="120" fill="#4fbbee"/><path d="M280 306q14 -10 28 0t28 0M380 346q14 -10 28 0t28 0M250 354q14 -10 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${at(470, 330, 1.2, fish, 1)}<path d="M-6 220H226q24 60 8 170H-6zM710 220H478q-24 60 -8 170H710z" fill="#7ccc62" stroke="${K}" stroke-width="5"/><path d="M212 214H492V230H212z" fill="#c98a4b" stroke="${K}" stroke-width="5"/>${grass(500, 262)}${grass(660, 268)}${house(52, 292, .8)}</svg>`);
          host.append(b); for (const k in X) { const e = el[k] = G.el('button', '', k === 'den' ? FACE.den[1] : S(at(10, 0, 1, goat('trang'), 1), '-54 -98 108 104')); e.setAttribute('aria-label', FACE[k][0]); b.append(e); api.on(e, () => step(k)); } draw();
        },
        ready: () => moved, check: () => st.den === 2 && st.trang === 2 || (st.den === 1 && st.trang === 1 ? 'stuck' : 'notYet'), reset() { st.den = st.trang = 1; moved = false; draw(); }, wrong() { step('den'); },
        async solve(fast) { for (const k of ['den', 'trang', 'den']) { step(k); if (!fast) { G.sfx('pop'); await c.nap(900); } } },
        ask: () => c.say(P.cross), explain: async e => { await c.say(P[e]); if (e === 'notYet') await c.say(P.stuck); }, brief: () => c.say(P.yield), after: () => c.say(P.both),
      });
    };
    // túi nhỏ có n chỗ: bỏ quá thì vàng tràn ra và chim chìm xuống
    const tui = l => () => {
      const n = one([3, 4]), r = rap(); let k = 0, box, done = false;
      const draw = () => {
        const x0 = 160 - (n - 1) * 16, over = Math.max(0, k - n), dy = done ? -24 : k * 3 + over * 22;
        box.innerHTML = `<svg viewBox="0 0 320 200">${sea()}<g class="TC-b" style="transform:translateY(${dy}px)">${at(150, 60, .8, at(0, -16, .66, EM(over ? 'ngac' : 'vui', !over)) + bird(over ? 'met' : 'vui'))}<path d="M126 78L136 96M190 78L184 96" ${L}/><path d="M${x0 - 24} 96h${(n - 1) * 32 + 48}q8 36 -12 36h-${(n - 1) * 32 + 24}q-20 0 -12 -36z" fill="#c98a5a" ${L}/>${seq(n, i => i < k ? gold(x0 + i * 32, 115, .85) : `<circle cx="${x0 + i * 32}" cy="114" r="11" fill="#e8bd92" stroke="${K}" stroke-width="2.500" stroke-dasharray="5 4"/>`)}${seq(over, i => gold(x0 + 16 + i * 32, 92, .85))}</g></svg>`;
      };
      const q = c.make({
        key: 'tui-' + n, label: `Xếp vàng vừa đầy túi (${n} chỗ)`,
        build(host, api) {
          box = G.el('div', 'TC-au'); host.append(box);
          const add = G.el('button', 'K3-card TC-k', `<svg viewBox="-20 -18 40 34">${gold(0, 0)}</svg>`), sub = G.el('button', 'K3-card TC-k', '↩️'); add.setAttribute('aria-label', 'Thêm vàng'); sub.setAttribute('aria-label', 'Bỏ bớt vàng');
          api.row.append(add, sub); api.on(add, () => { if (k < n + 2) { k++; draw(); } }); api.on(sub, () => { if (k) { k--; draw(); } }); draw();
        },
        ready: () => k > 0, check: () => k === n || (k > n ? 'heavy' : 'room'), reset() { k = 0; draw(); }, wrong() { k = n + 2; draw(); }, async solve(fast) { k = 0; while (k < n) { k++; draw(); if (!fast) { G.sfx('pop'); await c.nap(500); } } },
        ask: async replay => { if (!replay) { box.replaceWith(r.el); r.el.style.marginRight = '112px'; await opening(r, l, false); r.el.replaceWith(box); } await c.say(P.fill); }, explain: e => c.say(P[e]), brief: e => c.say(P[e]),
        after: async () => { done = true; draw(); await c.say(P.fly); await c.nap(300); box.replaceWith(r.el); await r.tell([KHE[3]]); },
      });
      return q;
    };
    const keSai = () => {
      const [bad, lie] = one(SAI), box = G.el('div', 'TC-g'), T = G.shuffle(SAI).map(([i]) => { const el = G.el('button', '', S(KHE[i].h)); box.append(el); return { el, i, ok: i === bad }; });
      const read = async () => { for (const el of [...box.children]) { const t = T.find(x => x.el === el); await c.lit(el, t.ok && !t.got ? lie : KHE[t.i].s[0]); } };
      return c.tap({
        key: 'sai-' + bad, label: 'Tìm câu kể sai: ' + lie, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async () => { await c.say(P.bug); await read(); await c.say(P.find); }, explain: async t => { await c.lit(t.el, KHE[t.i].s[0]); await c.say(P.fine); }, brief: t => c.lit(t.el, P.fine),
        after: async () => { const t = T.find(x => x.ok); await c.say(P.fix); await c.lit(t.el, KHE[bad].s[0]); },
      });
    };

    if (lv === 1) return [ai(one(['co', 'ba']), DE.slice(0, 2)), chon(one(['dau', 'cau']), DE.slice(2, 3)), xep('de', DE.slice(3), DE, [0, 2, 4]), loi('de'), quaCau];
    if (lv === 2) return [chon('kien', COC.slice(0, 2)), nap(COC.slice(2, 3)), truoc(COC.slice(3, 5)), xep('coc', COC.slice(5), COC, [0, 1, 3, 5]), loi('coc'), chon(one(['thua', 'trong']), [])];
    return [chon('tra', KHE.slice(0, 2)), tui(KHE.slice(2, 3)), chon('doan', KHE.slice(4, 6), KHE.slice(6)), keSai, xep('khe', [], KHE, one([[1, 3, 4, 6], [0, 2, 4, 5], [1, 2, 5, 7]]), 1), chon(one(['hoc', 'giong']), [])];
  }

  G.Q.add({
    id: 'truyenco', fresh: true, area: 'tv', skill: 'tv.nghehieu', trains: ['kn.truyen'],
    title: 'Rạp Chuyện Cổ', icon: '🏮', who: '🏮',
    story: h => `${h} ơi, rạp chuyện cổ mở màn rồi!`,
    goals: ['Mình nghe chuyện Dê Đen và Dê Trắng nhé.', 'Mình nghe chuyện Cóc lên gặp Trời nhé.', 'Thử thách khó đây! Mình nghe chuyện cây khế nhé.'],
    end: 'Con nghe chuyện giỏi quá! Tối nay con kể cho cả nhà nhé!', css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...[...DE, ...COC, ...KHE].flatMap(s => s.s), ...Object.values(Q).flatMap(w => [w.q, w.hint, ...w.a.map(a => a[0])]).filter(Boolean), ...Object.values(AI).map(a => a[0]), ...Object.values(LOI).flatMap(w => w.l.map(x => x[0])), ...Object.values(NAP).map(x => x[1]), ...SAI.map(x => x[1])])],
  });
})();

