// ===== Nhiệm vụ "Đội Bóng Chữ Hoa" (hoa) — đội trưởng mặc chữ hoa, đồng đội mặc chữ thường; mức 3 sửa chỗ viết hoa sai =====
(function () {
  const { card, hero } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const up = s => s.toLocaleUpperCase('vi'), low = s => s.toLocaleLowerCase('vi'), Cap = s => up(s[0]) + s.slice(1);
  const pick = (l, n) => G.shuffle([...l]).slice(0, n), one = l => pick(l, 1)[0], ascii = s => low(s).replace(/đ/g, 'dd').normalize('NFD').replace(/\u0302/g, 'z').replace(/\u031b/g, 'w').replace(/\u0306/g, 'y').replace(/[\u0300-\u036f.]/g, '').replace(/\s+/g, '-');
  const NAME = { a: 'a', 'ă': 'á', 'â': 'ớ', b: 'bờ', d: 'dờ', 'đ': 'đờ', e: 'e', 'ê': 'ê', g: 'gờ', h: 'hờ', m: 'mờ', o: 'o', 'ô': 'ô', 'ơ': 'ơ', r: 'rờ', u: 'u', 'ư': 'ư' };
  const BASE = { 'ă': 'a', 'â': 'a', 'ê': 'e', 'ô': 'o', 'ơ': 'o', 'ư': 'u', 'đ': 'd' };
  const TIE = {   // mức 1: hình chữ hoa và chữ thường khác nhau chỗ nào
    a: 'Chữ a hoa như mái nhà, chữ a thường có cái bụng tròn.', b: 'Chữ bờ hoa có hai cái bụng, chữ bờ thường có một cái bụng.',
    'đ': 'Bụng chữ đờ hoa ở bên phải, bụng chữ đờ thường ở bên trái.', 'ê': 'Chữ ê hoa có ba nét ngang, chữ ê thường cong tròn.',
    g: 'Chữ gờ hoa như vòng tròn hở, chữ gờ thường có cái đuôi.', h: 'Chữ hờ hoa có hai cột cao, chữ hờ thường có một cột cao.',
    m: 'Chữ mờ hoa có hai cột thẳng, chữ mờ thường có hai cái cầu.', r: 'Chữ rờ hoa có bụng và chân, chữ rờ thường như cái móc.',
  };
  const EASY = Object.keys(TIE), F3 = [['a', 'ă', 'â'], ['o', 'ô', 'ơ']], F4 = [['e', 'ê', 'u', 'ư'], ['d', 'đ', 'u', 'ư'], ['d', 'đ', 'e', 'ê']], NEAR = [['ư', 'u', 'ơ'], ['ê', 'e', 'â'], ['đ', 'd', 'b'], ['ơ', 'ư', 'o']];
  const M = { none: 'Chữ này không có mũ, không có râu.', d: 'Chữ này không có gạch ngang.', gach: 'Chữ này có gạch ngang.', rau: 'Chữ này có râu.', nhon: 'Chữ này đội mũ nhọn.', trang: 'Chữ này đội mũ trăng khuyết.' };
  const MK = { 'ă': 'trang', 'â': 'nhon', 'ê': 'nhon', 'ô': 'nhon', 'ơ': 'rau', 'ư': 'rau', 'đ': 'gach' };
  const mark = (x, y) => M[MK[x] || (y === 'đ' ? 'd' : 'none')];
  const hoa = x => `Chữ ${NAME[x]} hoa.`, thuong = x => `Chữ ${NAME[x]} thường.`;

  const WORDS = [['b', 'bò', '🐮', 'Con bò.'], ['b', 'bướm', '🦋', 'Con bướm.'], ['d', 'dê', '🐐', 'Con dê.'], ['d', 'dừa', '🥥', 'Quả dừa.'], ['đ', 'đèn', '💡', 'Cái đèn.'], ['đ', 'đũa', '🥢', 'Đôi đũa.']];
  const THINGS = [[1, 'Nam', '👦', 'Bạn này tên là Nam.'], [1, 'Lan', '👧', 'Bạn này tên là Lan.'], [1, 'Đốm', '🐶', 'Chú chó này tên là Đốm.'], [1, 'Mun', '🐈', 'Chú mèo này tên là Mun.'], [0, 'bóng', '⚽', 'Đây là quả bóng.'], [0, 'áo', '👕', 'Đây là cái áo.'], [0, 'mèo', '🐱', 'Đây là con mèo.'], [0, 'gà', '🐔', 'Đây là con gà.']];
  const NAMES = ['Nam', 'Đức', 'Ân', 'Lan', 'Huy'], FACE = { Nam: '👦', 'Đức': '👦', 'Ân': '👧', Lan: '👧', Huy: '👦' };
  const SENT = [['👦 ⚽', 'Bạn Nam đá bóng.', 1], ['👧 🐱', 'Bé Lan bế mèo.', 1], ['🐶 🦴', 'Chó Đốm gặm xương.', 1], ['👦 🏊', 'Anh Đức đi bơi.', 1], ['👧 🍚', 'Chị Ân ăn cơm.', 1], ['👩 👶', 'Mẹ ru Bi ngủ.', 2], ['👨 👦 😄', 'Bố ôm Huy cười.', 2], ['👵 👧 🍎', 'Bà cho Lan táo.', 2]];

  const P = {
    low: 'Con tìm bạn chữ thường cùng đội nhé.', cap: 'Con tìm đội trưởng chữ hoa của bạn này nhé.', here: 'Trên áo là:', chose: 'Con chọn:', need: 'Mình cần tìm bạn cho:', shape: 'Hai chữ này có nét khác nhau. Con nhìn kĩ thân chữ nhé.', team: 'Cùng một đội rồi!', pass: 'Chuyền bóng nào!',
    pair: 'Con đưa mỗi bạn chữ thường về đứng cạnh đội trưởng chữ hoa nhé.', put: 'Bạn này đứng nhầm đội rồi.', capt: 'Đội trưởng là:',
    sort: 'Chữ hoa vào rổ chữ hoa, chữ thường vào rổ chữ thường nhé.', isUp: 'Chữ hoa', isLow: 'Chữ thường',
    word: 'Con nhìn chữ đầu của mỗi từ, rồi đưa về đúng đội trưởng nhé.', begin: 'Chữ đầu tiên là:', dTie: 'Bụng chữ dờ hoa ở bên phải, bụng chữ dờ thường ở bên trái.',
    find: 'Con tìm hết các bạn đội này, cả chữ hoa và chữ thường nhé.', seek: 'Mình đang tìm:',
    name: 'Tên trên áo viết sai rồi. Con chạm vào từng chữ để đổi hoa, thường nhé.', n1: 'Chữ đầu tiên của tên phải viết hoa.', n2: 'Chữ này không đứng đầu tên, nên phải viết thường.', nOk: 'Tên riêng chỉ viết hoa chữ đầu tiên.',
    sent: 'Câu này viết sai chỗ hoa, thường. Con chạm vào từ để sửa nhé.', s0: 'Từ này đứng đầu câu, phải viết hoa.', s1: 'Từ này là tên riêng, phải viết hoa.', s2: 'Từ này không đứng đầu câu, không phải tên riêng, nên viết thường.', sOk: 'Đầu câu viết hoa, tên riêng cũng viết hoa.',
    bad: 'Trọng tài ơi! Câu này có hai từ viết sai chỗ hoa, thường. Con tìm nhé.', fine: 'Từ này viết đúng rồi.',
    kind: 'Từ nào cần viết hoa, từ nào viết thường? Con nghe rồi chọn rổ nhé.', isName: 'Đây là tên riêng, nên phải viết hoa chữ đầu.', isThing: 'Đây không phải tên riêng, nên viết thường.', wUp: 'Viết hoa', wLow: 'Viết thường',
    why: 'Vì sao từ đang sáng được viết hoa?', w0: 'Vì từ này đứng đầu câu.', w1: 'Vì từ này là tên riêng.', no0: 'Đầu câu ở chỗ này cơ.', no1: 'Từ này không phải tên của ai cả.', end: 'Đội bóng chữ hoa thắng rồi! Con viết hoa giỏi lắm!',
  };

  // chữ trên áo: phần mũ, râu, gạch ngang tô đỏ khi hot
  const ink = (x, hot) => { const b = BASE[low(x)]; return hot && b ? `<b class="HOA-l"><i class="hot">${x}</i><i>${x === low(x) ? b : up(b)}</i></b>` : `<b class="HOA-l"><i>${x}</i></b>`; };
  const COL = ['#ffd23f', '#7cd3ff', '#ffa9c4', '#b8ec8a'], SKIN = ['#ffd9b0', '#f2bd8c', '#e0a070'];
  const HAIR = ['M36 16C34 -4 66 -4 64 16C58 8 44 8 36 16z', 'M34 26C28 -6 72 -6 66 26L62 12Q50 6 38 12z', 'M36 15L38 2L45 5L50 -1L55 5L62 2L64 15Q50 7 36 15z'];
  // cầu thủ: chữ hoa là đội trưởng (băng tay có sao)
  const kid = (x, col = '#fff', i = 0, hot = 0) => {
    const cap = x !== low(x);
    return `<circle cx="50" cy="16" r="14" fill="${SKIN[i % 3]}" ${S}/><path d="${HAIR[i % 3]}" fill="${['#5a3826', '#2b2140', '#b5651d'][i % 3]}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="45" cy="17" r="2" fill="${K}"/><circle cx="55" cy="17" r="2" fill="${K}"/><path d="M45 22q5 5 10 0" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M26 32L40 28Q50 37 60 28L74 32L98 50L88 66L80 60V98H20V60L12 66L2 50z" fill="${col}" ${S}/>${cap ? `<path d="M84 40L98 50L88 66L79 58z" fill="#e2403a" ${S}/><path d="M88 46l2 4h4l-3 3l1 5l-4-3l-4 3l1-5l-3-3h4z" fill="#fff"/>` : ''}
<foreignObject x="18" y="${cap ? 34 : 32}" width="64" height="64"><div xmlns="http://www.w3.org/1999/xhtml" class="HOA-f">${ink(x, hot)}</div></foreignObject>`;
  };
  const fig = (...a) => `<span class="K3-p">${G.K3.pic(kid(...a))}</span>`;
  const GHOST = `<span class="K3-p">${G.K3.pic(`<g fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"><circle cx="50" cy="16" r="14"/><path d="M26 32L40 28Q50 37 60 28L74 32L98 50L88 66L80 60V98H20V60L12 66L2 50z"/></g><text x="50" y="86" font-size="50" font-weight="900" text-anchor="middle" fill="${K}">?</text>`)}</span>`;

  const CSS = `
.HOA-f{width:64px;height:64px;display:flex;align-items:center;justify-content:center;color:${K};font:900 52px/64px "Nunito","Baloo 2",Arial,sans-serif}
.HOA-l{display:inline-grid;justify-items:start}.HOA-l i{grid-area:1/1;font-style:normal}.HOA-l i.hot{color:#f0203a}
.q_hoa3 .K3-card.pic{width:236px;height:236px;background:#e4f7d8}.q_hoa3 .K3-card.pic .K3-p{width:204px;height:204px}
.q_hoa3 .K3-card.pic.why{height:200px;background:#fffaf0;font-size:36px}.q_hoa3 .K3-card.pic.why .K3-p{width:190px;height:118px}
.HOA-duo{display:flex;align-items:flex-end;gap:120px;position:relative;margin-top:26px}.HOA-duo>span>.K3-p{width:290px;height:290px}.HOA-duo>.sm>.K3-p{width:240px;height:240px}
.HOA-ball{position:absolute;left:50%;bottom:-14px;margin-left:-38px;font-size:76px;line-height:76px;transition:transform .45s ease-in-out}
.HOA-ball.a{transform:translateX(-120px) rotate(-360deg)}.HOA-ball.b{transform:translateX(120px) rotate(360deg)}
.HOA-cols{display:flex;gap:18px}.HOA-col{width:196px;height:322px;border-radius:30px;border:6px dashed rgba(255,255,255,.85);background:rgba(255,255,255,.22);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:12px 0 8px;box-sizing:border-box}
.HOA-col.act{border:6px solid #ffd23f;background:rgba(255,240,150,.55)}.HOA-col.over{background:#fff1a8}.HOA-col>.K3-p{width:164px;height:164px}
.HOA-in{height:124px;min-width:120px;display:flex;justify-content:center;border-radius:20px}
.HOA-tray{height:124px;display:flex;gap:16px;justify-content:center;margin-right:110px}
.HOA-p{width:124px;height:124px;background:none;border:0;padding:0;border-radius:22px}.HOA-p .K3-p{width:124px;height:124px}
.HOA-cols.n4{gap:12px}.HOA-cols.n4 .HOA-col{width:182px}
.HOA-gr{display:grid;grid-template-columns:repeat(4,164px);gap:20px 12px;margin-right:66px}.HOA-gr button{width:164px;height:174px;background:none;border:0;padding:0;border-radius:26px;display:flex;align-items:flex-end;justify-content:center}
.HOA-gr .K3-p{width:160px;height:160px}.HOA-gr .sm .K3-p{width:134px;height:134px}
.q_hoa3 .Q-item{height:236px;min-width:236px;font-size:64px;line-height:1.2}.q_hoa3 .Q-item .K3-p{width:204px;height:204px}.q_hoa3 .Q-item.wd .K3-p{width:120px;height:120px}
.q_hoa3 .Q-bin{background:#e4f7d8}.q_hoa3 .Q-bin.solo{padding-bottom:36px}.q_hoa3 .Q-bin.solo>.K3-p{width:168px;height:168px}
.HOA-w{white-space:nowrap;font-weight:900}.HOA-w u{text-decoration:none;color:#d8341f}.HOA-w s{display:inline-block;width:.8em;height:.95em;border:5px dashed #d8341f;border-radius:12px;vertical-align:-.12em;margin-right:4px}
.HOA-shirt{position:relative;width:700px;height:390px;display:flex;align-items:center;justify-content:center;gap:10px;padding-top:70px;box-sizing:border-box}.HOA-shirt>svg{position:absolute;inset:0;width:100%;height:100%}
.HOA-t{position:relative;min-width:92px;height:150px;padding:0 10px;border:5px solid ${K};border-radius:24px;background:#fffaf0;box-shadow:0 7px 0 ${K};font:900 104px/138px "Nunito","Baloo 2",Arial,sans-serif;color:${K}}
.HOA-t.flip{animation:HOA-flip .35s}@keyframes HOA-flip{from{transform:rotateX(90deg) scale(1.15)}}
.HOA-s{display:flex;gap:14px;justify-content:center;padding:20px 16px 26px;margin-bottom:76px;background:#2f8f4e;border:8px solid #fff;border-radius:30px;box-shadow:0 0 0 6px ${K}}.HOA-s .HOA-t{height:122px;font-size:58px;line-height:108px;padding:0 13px;min-width:80px}.HOA-s .HOA-t u{text-decoration:none;color:#d8341f}
.HOA-s .HOA-t.key{background:#ffe04a;box-shadow:0 0 0 7px #ff8a1f}.HOA-pic{font-size:104px;line-height:118px;height:118px;white-space:nowrap}.HOA-pic.f{font-size:100px;height:110px;line-height:110px}
`;
  const net = (x, f) => `<g transform="translate(${x} 330) scale(${f} 1)"><path d="M0 0H150L190 200H0z" fill="rgba(255,255,255,.35)"/>${[30, 60, 90, 120].map(a => `<path d="M${a} 0L${a * 1.27} 200" stroke="#fff" stroke-width="3"/>`).join('')}${[40, 80, 120, 160].map(a => `<path d="M0 ${a}H${150 + a / 5}" stroke="#fff" stroke-width="3"/>`).join('')}<path d="M0 0H150L190 200" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#9fe0ff"/><path d="M0 96H1280V300H0z" fill="#6a79c9"/>${Array.from({ length: 96 }, (_, i) => { const r = Math.floor(i / 32); return `<circle cx="${(i % 32) * 41 + (r % 2 ? 20 : 0)}" cy="${140 + r * 50}" r="15" fill="${['#ffd9b0', '#f2bd8c', '#e0a070'][i * 7 % 3]}"/><path d="M${(i % 32) * 41 + (r % 2 ? 20 : 0) - 19} ${176 + r * 50}q19-34 38 0z" fill="${['#ff8fa8', '#ffd23f', '#8fe08a', '#fff', '#ffb070'][(i * 3 + r) % 5]}"/>`; }).join('')}<path d="M0 96H1280V300H0z" fill="#5b6cc0" opacity=".45"/><path d="M0 284H1280V330H0z" fill="#fff" ${S}/>${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 80 + 8}" y="294" width="64" height="26" rx="8" fill="${['#ff7a9c', '#ffd23f', '#7ed957', '#6cc5f0'][i % 4]}"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${330 + i * 60}H1280V${390 + i * 60}H0z" fill="${i % 2 ? '#63c24f' : '#72cf5c'}"/>`).join('')}<ellipse cx="660" cy="560" rx="300" ry="110" fill="none" stroke="#fff" stroke-width="7" opacity=".55"/>${net(0, 1)}${net(1280, -1)}</svg>`;
  const SHIRT = `<svg viewBox="0 0 700 390"><path d="M190 30L290 10Q350 60 410 10L510 30L690 130L640 230L590 200V384H110V200L60 230L10 130z" fill="#7cd3ff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M290 10Q350 60 410 10" fill="none" stroke="#fff" stroke-width="12"/></svg>`;
  const WHY = [card(`<g ${S}><rect x="-26" y="34" width="44" height="40" rx="8" fill="#ffd23f"/><rect x="28" y="42" width="38" height="32" rx="8" fill="#fff"/><rect x="76" y="42" width="38" height="32" rx="8" fill="#fff"/></g><path d="M-4 2v20M-13 14l9 10l9-10" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round"/>`, 'Đầu câu'),
    card(`<rect x="-14" y="24" width="128" height="66" rx="12" fill="#7cd3ff" ${S}/><path d="M36 24V8H64V24" fill="none" ${S}/><circle cx="16" cy="50" r="12" fill="#ffd9b0" ${S}/><path d="M-2 82q18-32 36 0z" fill="#ff7a9c" ${S}/><path d="M48 48H98M48 68H84" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`, 'Tên riêng')];

  function rounds(c, lv) {
    const hot = lv === 1 ? 1 : 0, cards = () => [...c.main.querySelectorAll('.K3-card')];
    // vì sao y không cùng đội với x
    const differ = async (x, y) => { if (lv === 1) return c.say(TIE[x]); const a = mark(y, x), b = mark(x, y); return a === b ? c.say(P.shape) : c.say(b); };

    // tìm đồng đội: big = áo trên sân là chữ hoa (đáp án chữ thường), hoặc ngược lại
    const mate = (x, others, big) => () => {
      const f = big ? up : low, g = big ? low : up, said = big ? hoa : thuong, ans = big ? thuong : hoa;
      const box = G.el('div', 'HOA-duo', `<span class="${big ? '' : 'sm'}">${fig(f(x), COL[0], 0, hot)}</span><span class="${big ? 'sm' : ''}">${GHOST}</span><span class="HOA-ball a">⚽</span>`), ball = box.lastChild;
      return c.choice({
        key: (big ? 'thuong-' : 'hoa-') + ascii(x), label: `Tìm chữ ${big ? 'thường' : 'hoa'} của ${f(x)}`, scene: box,
        options: [x, ...others].map((y, i) => ({ y, ok: y === x, cls: 'pic', html: fig(g(y), '#fff', i, hot) })),
        ask: () => c.say([P.here, said(x), big ? P.low : P.cap]),
        explain: async (o, el) => {
          el.innerHTML = fig(g(o.y), '#fff', 1, 1); await c.say([P.chose, ans(o.y)]); if (lv > 1 && mark(o.y, x) !== mark(x, o.y)) await c.say(mark(o.y, x));
          box.children[0].innerHTML = fig(f(x), COL[0], 0, 1); await c.say([P.need, said(x)]); await differ(x, o.y);
        },
        after: async () => {
          box.children[1].innerHTML = fig(g(x), COL[0], 1, 1); box.children[0].innerHTML = fig(f(x), COL[0], 0, 1);
          const go = c.say([P.team, P.pass]); for (const k of ['b', 'a', 'b']) { ball.className = 'HOA-ball ' + k; await c.nap(470); } await go; await c.say([hoa(x), thuong(x)]);
        },
      });
    };

    // đưa các bạn chữ thường về cạnh đội trưởng
    const pair = list => () => {
      const L = G.shuffle([...list]), n = L.length; let cols, men, tray, act = 0;
      const inn = k => cols[k].lastChild, at = k => inn(k).firstChild, draw = () => { act = cols.findIndex((_, k) => !at(k)); cols.forEach((e, k) => e.classList.toggle('act', k === act)); };
      const put = (m, k) => { if (k < 0) return; const old = at(k); if (old && old !== m) tray.appendChild(old); inn(k).appendChild(m); draw(); }, back = m => { tray.appendChild(m); draw(); };
      const man = x => men.find(m => m._x === x), wrongs = () => L.map((x, k) => k).filter(k => at(k) && at(k)._x !== L[k]);
      return c.make({
        key: 'doi-' + [...list].map(ascii).join('-'), label: 'Ghép đội: ' + list.map(x => up(x) + x).join(', '),
        build(host, api) {
          const row = G.el('div', 'HOA-cols n' + n); tray = G.el('div', 'HOA-tray'); host.append(row, tray);
          cols = L.map((x, k) => { const e = G.el('div', 'HOA-col', fig(up(x), COL[k], k, hot) + '<div class="HOA-in"></div>'); row.appendChild(e); return e; });
          let o = G.shuffle([...L]); while (o.every((x, k) => x === L[k])) o = G.shuffle([...L]);
          men = o.map((x, k) => { const m = G.el('button', 'HOA-p', fig(x, '#fff', k + 1, hot)); m._x = x; tray.appendChild(m); return api.drag(m, { targets: () => cols, drop: t => (t ? put(m, cols.indexOf(t)) : back(m)), tap: () => (m.parentNode === tray ? put(m, act) : back(m)) }); });
          draw();
        },
        ready: () => cols.every((_, k) => at(k)), check: () => { const w = wrongs(); return !w.length || w[0]; },
        reset: () => { wrongs().forEach(k => tray.appendChild(at(k))); draw(); },
        wrong: () => L.forEach((x, k) => put(man(L[(k + 1) % n]), k)),
        solve: async fast => { for (let k = 0; k < n; k++) { if (at(k) === man(L[k])) continue; put(man(L[k]), k); if (!fast) { G.sfx('pop'); await c.lit(cols[k], thuong(L[k])); } } },
        ask: async () => { await c.say(P.pair); for (let k = 0; k < n; k++) await c.lit(cols[k], hoa(L[k])); },
        explain: async k => { const x = L[k], m = at(k), y = m._x; m.innerHTML = fig(y, '#fff', 1, 1); await c.lit(m, [P.put, thuong(y)]); if (lv > 1 && mark(y, x) !== mark(x, y)) await c.say(mark(y, x)); await c.lit(cols[k], [P.capt, hoa(x)]); await differ(x, y); },
        after: async () => { cols.forEach((e, k) => { at(k).innerHTML = fig(L[k], COL[k], k + 1, 1); }); await c.say(P.team); },
      });
    };

    const sortCase = () => {
      const X = pick(EASY, 4);
      return c.sort({
        key: 'ro-hoa-thuong', label: 'Phân loại chữ hoa, chữ thường: ' + X.map((x, i) => (i < 2 ? up(x) : x)).join(' '),
        bins: [{ id: 1, html: card(`<text x="50" y="84" font-size="104" font-weight="900" text-anchor="middle" fill="#d8341f">A</text>`, P.isUp) }, { id: 0, html: card(`<text x="50" y="84" font-size="104" font-weight="900" text-anchor="middle" fill="#2f6fd0">a</text>`, P.isLow) }],
        items: X.map((x, i) => ({ x, bin: i < 2 ? 1 : 0, html: fig(i < 2 ? up(x) : x, COL[i], i, 0) })),
        ask: async () => { await c.say(P.sort); for (const e of cards()) await c.lit(e, e._o.id ? P.isUp : P.isLow); },
        explain: async (it, bin, api) => {   // đặt hai dạng chữ cạnh nhau cho bé so
          await c.lit(api.el, it.bin ? hoa(it.x) : thuong(it.x)); api.el.innerHTML = `<div style="display:flex">${fig(up(it.x), COL[0], 0)}${fig(it.x, '#fff', 1)}</div>`; await c.say(TIE[it.x]); api.el.innerHTML = it.html;
        },
        placed: it => c.say(it.bin ? hoa(it.x) : thuong(it.x)),
      });
    };

    // chữ đầu của từ (chữ thường) về đội B, D, Đ
    const sortWord = () => c.sort({
      key: 'dau-tu-b-d-dd', label: 'Chữ đầu của từ về đội B, D, Đ',
      bins: ['b', 'd', 'đ'].map((x, i) => ({ id: x, cls: 'solo', html: fig(up(x), COL[i], i) })),
      items: G.shuffle([...WORDS]).slice(0, 5).map(w => ({ w, bin: w[0], cls: 'wd', html: card(w[2]) + `<span class="HOA-w"><u>${w[1][0]}</u>${w[1].slice(1)}</span>` })),
      ask: () => c.say(P.word), show: it => c.say(it.w[3]),
      explain: async (it, bin, api) => { const x = it.bin, y = bin.id; await c.lit(api.el, [P.begin, thuong(x)]); await c.lit(api.bins.find(b => b._o === bin), [P.chose, hoa(y)]); await c.say(x === 'b' ? TIE.b : x === 'd' && y === 'b' ? P.dTie : mark(x, 'đ')); },
      placed: it => c.say(hoa(it.bin)),
    });

    // tìm cả đội: một chữ hoa và hai chữ thường giữa các chữ gần giống
    const team = (x, fam) => () => {
      const o = fam.filter(y => y !== x), all = [up(x), x, x, up(o[0]), o[0], up(o[1]), o[1], one(o)], box = G.el('div', 'HOA-gr');
      const T = G.shuffle(all.map((t, i) => ({ t, y: low(t), ok: low(t) === x, i }))); T.forEach((t, i) => { t.el = G.el('button', t.t === t.y ? 'sm' : '', fig(t.t, COL[i % 4], i)); box.appendChild(t.el); });
      return c.tap({
        key: 'ca-doi-' + ascii(x), label: `Tìm cả đội ${up(x)} ${x}`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => box.appendChild(t.el)),
        ask: () => c.say([P.find, hoa(x), thuong(x), mark(x)]), found: t => c.say(t.t === t.y ? thuong(x) : hoa(x)),
        explain: async t => { await c.lit(t.el, [P.chose, t.t === t.y ? thuong(t.y) : hoa(t.y), mark(t.y)]); await c.say([P.seek, thuong(x), mark(x)]); },
      });
    };

    // bật tắt hoa / thường. T: [{ w, up, why }]; bắt đầu ở trạng thái sai
    const toggle = (o, T, start) => () => {
      let on = [...start], el, touched = false;
      const show = (i, flip) => { const w = on[i] ? Cap(T[i].w) : low(T[i].w); el[i].innerHTML = o.name ? w : `<u>${w[0]}</u>${w.slice(1)}`; if (flip) c.retrigger(el[i], 'flip'); };
      const set = (i, v) => { on[i] = v; show(i, 1); }, bad = () => T.map((t, i) => i).filter(i => on[i] !== T[i].up);
      return c.make({
        key: o.key, label: o.label,
        build(host, api) {
          const box = G.el('div', o.name ? 'HOA-shirt' : 'HOA-s', o.name ? SHIRT : ''); host.append(G.el('div', 'HOA-pic' + (o.name ? ' f' : ''), o.pic), box);
          el = T.map((t, i) => { const e = G.el('button', 'HOA-t'); box.appendChild(e); return api.on(e, () => { touched = true; set(i, !on[i]); }); }); T.forEach((_, i) => show(i));
        },
        ready: () => touched, check: () => !bad().length || bad(), reset: () => { on = [...start]; touched = false; T.forEach((_, i) => show(i)); }, wrong: () => { touched = true; },
        solve: async fast => { touched = true; for (const i of bad()) { set(i, T[i].up); if (!fast) { G.sfx('pop'); await c.lit(el[i], T[i].why); } } },
        ask: () => c.say([o.ask, o.say]),
        explain: async r => { for (const i of r.slice(0, 2)) await c.lit(el[i], T[i].why); },
        after: async () => { await c.lit(el.filter((_, i) => T[i].up), o.rule); await c.say(o.say); },
      });
    };
    const nameQ = (n, self) => { const l = [...n], k = 1 + Math.floor(Math.random() * (l.length - 1)); return toggle({ name: 1, key: self ? 'ten-be' : 'ten-' + ascii(n), label: 'Sửa tên: ' + n, pic: FACE[n] || '🧒', ask: P.name, say: n + '.', rule: P.nOk }, l.map((w, i) => ({ w, up: !i, why: i ? P.n2 : P.n1 })), l.map((_, i) => i === k)); };
    const parse = s => s[1].split(' ').map((w, i) => ({ w, up: !i || i === s[2], why: !i ? P.s0 : i === s[2] ? P.s1 : P.s2 }));
    const commons = T => T.map((_, i) => i).filter(i => !T[i].up);
    const sentQ = (s, hard) => { const T = parse(s), k = hard ? one(commons(T)) : -1; return toggle({ key: 'cau-' + ascii(s[1]), label: 'Sửa câu: ' + s[1], pic: s[0], ask: P.sent, say: s[1], rule: P.sOk }, T, T.map((_, i) => i === k)); };

    const board = (s, T, st) => { const w = G.el('div', 'Q-stack', `<div class="HOA-pic">${s[0]}</div>`), r = G.el('div', 'HOA-s'); w.appendChild(r); const el = T.map((t, i) => { const x = st[i] ? Cap(t.w) : low(t.w), e = G.el('button', 'HOA-t', `<u>${x[0]}</u>${x.slice(1)}`); r.appendChild(e); return e; }); return { w, el }; };
    const referee = s => () => {
      const T = parse(s), a = one([0, s[2]]), b = one(commons(T)), st = T.map((t, i) => (i === a || i === b ? !t.up : t.up)), { w, el } = board(s, T, st);
      return c.tap({
        key: 'trong-tai-' + ascii(s[1]), label: 'Tìm chỗ viết hoa sai: ' + s[1], scene: w, targets: el.map((e, i) => ({ el: e, i, ok: i === a || i === b })),
        ask: () => c.say([P.bad, s[1]]),
        found: async t => { const x = T[t.i].up ? Cap(T[t.i].w) : low(T[t.i].w); t.el.innerHTML = `<u>${x[0]}</u>${x.slice(1)}`; c.retrigger(t.el, 'flip'); await c.say(T[t.i].why); },
        explain: async t => { await c.lit(t.el, [P.fine, !T[t.i].up ? P.s2 : t.i ? P.isName : P.w0]); }, after: () => c.say(s[1]),
      });
    };
    const whyQ = (s, k) => () => {
      const T = parse(s), { w, el } = board(s, T, T.map(t => t.up)), i = k ? s[2] : 0; el.forEach(e => { e.tabIndex = -1; e.style.pointerEvents = 'none'; }); el[i].classList.add('key');
      return c.choice({
        key: `vi-sao-${k ? 'ten' : 'dau'}-` + ascii(s[1]), label: `Vì sao viết hoa "${Cap(T[i].w).replace('.', '')}": ${s[1]}`, scene: w, options: [0, 1].map(j => ({ j, ok: j === k, cls: 'pic why', html: WHY[j] })),
        ask: async () => { await c.say([s[1], P.why]); for (const e of cards().sort((a, b) => a.offsetLeft - b.offsetLeft)) await c.lit(e, e._o.j ? P.w1 : P.w0); },
        explain: async o => { if (o.j) await c.lit(el[0], [P.no1, P.w0]); else { await c.lit(el[0], P.no0); await c.lit(el[i], P.w1); } },
        after: () => c.lit(el[i], k ? P.w1 : P.w0),
      });
    };
    const kindQ = () => {
      const full = (w, hide) => card(w[2]) + `<span class="HOA-w">${hide ? '<s></s>' : `<u>${w[1][0]}</u>`}${w[1].slice(1)}</span>`;
      return c.sort({
        key: 'ten-rieng', label: 'Từ nào cần viết hoa', bins: [{ id: 1, html: card(`<text x="50" y="84" font-size="96" font-weight="900" text-anchor="middle" fill="#d8341f">Aa</text>`, P.wUp) }, { id: 0, html: card(`<text x="50" y="84" font-size="96" font-weight="900" text-anchor="middle" fill="#2f6fd0">aa</text>`, P.wLow) }],
        items: G.shuffle([...pick(THINGS.filter(t => t[0]), 3), ...pick(THINGS.filter(t => !t[0]), 2)]).map(w => ({ w, bin: w[0], cls: 'wd', html: full(w, 1) })),
        ask: async () => { await c.say(P.kind); for (const e of cards()) await c.lit(e, e._o.id ? P.wUp : P.wLow); }, show: it => c.say(it.w[3]),
        explain: (it, bin, api) => c.lit(api.el, [it.w[3], it.bin ? P.isName : P.isThing]),
        placed: async (it, api) => { api.el.innerHTML = full(it.w); api.el.style.visibility = ''; await c.nap(900); },
      });
    };

    if (lv === 1) {
      const E = G.shuffle([...EASY]), far = x => pick(EASY.filter(y => y !== x && !(x === 'b' && y === 'đ') && !(x === 'đ' && y === 'b')), 2);
      return [mate(E[0], far(E[0]).slice(0, 1), 1), pair(E.slice(1, 4)), sortCase, mate(E[4], far(E[4]), 1), pair([...E.slice(5), E[0]].slice(0, 3))];
    }
    if (lv === 2) {
      const [A, B] = G.shuffle([...F3]), x = one(B), t = one(A.filter(y => MK[y])), [n, ...o] = one(NEAR);
      return [pair(A), mate(x, B.filter(y => y !== x), 0), sortWord, team(t, A), pair(one(F4)), mate(n, o, 1)];
    }
    const h = hero(), own = /^\p{L}{2,6}$/u.test(h), s = pick(SENT, 4), n = own && Math.random() < .5 ? h : one(NAMES);
    return [nameQ(own && n === h ? Cap(low(h)) : n, n === h), kindQ, sentQ(s[0], 0), whyQ(s[1], one([0, 1])), referee(s[2]), sentQ(s[3], 1)];
  }

  G.Q.add({
    id: 'hoa', area: 'tv', skill: 'tv.hoa', trains: ['tv.hoa', 'tv.chu'],
    title: 'Đội Bóng Chữ Hoa', icon: '⚽', who: '🧑‍🏫',
    story: (h, s) => `${h} ơi, ${s} ơi! Các cầu thủ chữ cái lạc đội hết rồi. Giúp huấn luyện viên với!`,
    goals: ['Mình tìm bạn chữ thường cho đội trưởng chữ hoa nhé.', 'Nhiều áo gần giống nhau lắm. Con nhìn kĩ mũ và râu nhé.', 'Thử thách khó đây! Mình sửa những chỗ viết hoa sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: h => [...new Set([...Object.values(P), ...Object.values(TIE), ...Object.values(M), ...Object.keys(NAME).flatMap(x => [hoa(x), thuong(x)]), ...WORDS.map(w => w[3]), ...THINGS.map(w => w[3]), ...SENT.map(s => s[1]), ...[...NAMES, Cap(low(h || 'a'))].map(n => n + '.')])],
  });
})();


// ===== Nhiệm vụ "Đài Phát Thanh Tí Hon" (hoidap) — nghe câu hỏi tiếng Anh, hiểu từ để hỏi rồi trả lời đúng =====
(function () {
  const { EN, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0], P3 = a => `<span class="K3-p">${pic(a)}</span>`;
  const emo = (e, x = 50, y = 82, s = 88) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;

  // ---- đồ vật tô được màu ----
  const HUE = { red: '#f0525c', blue: '#4a90f0', green: '#5cc244', yellow: '#ffd23f' };
  const OBJ = {
    car: f => `<path d="M22 46l12-22h30l14 22z" fill="#d9f1ff" ${S}/><path d="M6 48q0-6 8-6h70q10 2 10 14v14H6z" fill="${f}" ${S}/><path d="M48 25v17" ${S}/><circle cx="27" cy="72" r="11" fill="#555" ${S}/><circle cx="73" cy="72" r="11" fill="#555" ${S}/><circle cx="27" cy="72" r="4" fill="#fff"/><circle cx="73" cy="72" r="4" fill="#fff"/>`,
    ball: f => `<circle cx="50" cy="50" r="38" fill="${f}" ${S}/><path d="M16 34q34 22 68 0M16 66q34-22 68 0" fill="none" stroke="#fff" stroke-width="7"/><circle cx="50" cy="50" r="38" fill="none" ${S}/>`,
    star: f => `<path d="M50 8l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z" fill="${f}" ${S}/><circle cx="41" cy="50" r="4" fill="${K}"/><circle cx="59" cy="50" r="4" fill="${K}"/><path d="M43 60q7 7 14 0" fill="none" ${S}/>`,
    fish: f => `<path d="M68 50l26-22q-8 22 0 44z" fill="${f}" ${S}/><path d="M4 52q32-46 72-2-40 46-72 2z" fill="${f}" ${S}/><path d="M35 31q10 19 0 40" fill="none" stroke="#fff" stroke-width="6"/><circle cx="21" cy="46" r="4.5" fill="${K}"/>`,
  };
  const splat = f => `<path d="M50 10q14-6 18 10 16-6 18 10 14 8 2 20 10 14-6 20-2 18-18 12-10 14-22 2-18 6-20-10Q4 68 14 54 2 40 16 32q0-18 18-12 4-12 16-10z" fill="${f}" ${S}/>`;
  const itIs = c => EN(`It is ${c}.`), theyAre = c => EN(`They are ${c}.`), aIs = o => EN(`It is a ${o}.`), are = n => EN(`There are ${['', '', 'two', 'three', 'four'][n]}.`), plural = o => o === 'fish' ? o : o + 's';

  // ---- mèo và cái hộp ----
  const crate = `<path d="M14 52h54v40H14z" fill="#e0a05a" ${S}/><path d="M14 65h54M41 65v27" stroke="#a9643a" stroke-width="4"/>`;
  const WHERE = {
    'in the box': emo('🐱', 41, 58, 44) + crate, 'on the box': crate + emo('🐱', 41, 47, 44), 'next to the box': `<g transform="translate(-10 0)">${crate}</g>` + emo('🐱', 79, 90, 40),
  }, at = w => EN(`It is ${w}.`);

  // ---- khách mời, món ăn ----
  const FOOD = { apples: '🍎', milk: '🥛', carrots: '🥕', eggs: '🥚' };
  const guest = (mood, food) => `<svg viewBox="0 0 200 140"><path d="M52 40l-14-24 26 12M108 28l26-12-14 24" fill="#ffd23f" ${S}/><path d="M34 140q-8-112 52-112t52 112z" fill="#b48cf2" ${S}/><circle cx="66" cy="66" r="13" fill="#fff" ${S}/><circle cx="106" cy="66" r="13" fill="#fff" ${S}/>${mood === 'yes'
    ? `<circle cx="70" cy="66" r="6" fill="${K}"/><circle cx="110" cy="66" r="6" fill="${K}"/><path d="M62 90q24 34 48 0z" fill="#e2403a" ${S}/><path d="M76 103q10 10 20 0" fill="#ff9fb5"/>`
    : mood === 'no' ? `<path d="M56 60l18 8M116 60l-18 8" ${S} stroke-width="5"/><path d="M64 104q11-14 22 0t22-2" fill="none" ${S} stroke-width="5"/><path d="M50 82q-9 14 0 16 9-2 0-16z" fill="#8fd4ff" ${S} stroke-width="2.5"/>`
      : `<circle cx="66" cy="66" r="6" fill="${K}"/><circle cx="106" cy="66" r="6" fill="${K}"/><ellipse class="HD-talk" cx="86" cy="98" rx="15" ry="11" fill="#e2403a" ${S}/>`}${food ? emo(FOOD[food], 166, 108, 58) : `<path d="M160 140V96" ${S} stroke-width="8"/><rect x="145" y="50" width="30" height="50" rx="15" fill="#9aa3b5" ${S}/><path d="M146 66h28M146 78h28" ${S}/>`}</svg>`;

  // ---- cảnh trong truyện ----
  const room = (bg, more) => `<rect x="2" y="2" width="96" height="96" rx="14" fill="${bg}"/>${more}<rect x="2" y="2" width="96" height="96" rx="14" fill="none" ${S}/>`, grass = '<path d="M4 66h92v18q0 12-12 12H16Q4 96 4 84z" fill="#7ed06a"/>';
  const flower = (x, y, f) => `<path d="M${x} ${y}v14" stroke="#3f9a4e" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="${f}" ${S} stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`;
  const PLACE = {
    garden: room('#bdeaff', grass + '<path d="M8 50h84M8 60h84M16 42v26M34 42v26M52 42v26M70 42v26M86 42v26" stroke="#fff" stroke-width="6"/>' + flower(16, 74, '#ff7a9c') + flower(84, 72, '#ffb020') + flower(66, 80, '#b48cf2') + flower(36, 78, '#f0525c')),
    kitchen: room('#ffe9bd', `<path d="M4 72h92v12q0 12-12 12H16Q4 96 4 84z" fill="#e0a05a"/><rect x="10" y="44" width="36" height="42" fill="#eef3f8" ${S}/><rect x="16" y="58" width="24" height="18" rx="3" fill="#5b6880"/><path d="M16 44v-12h22v12M38 36h10" fill="#f0525c" ${S}/><rect x="62" y="16" width="28" height="68" rx="5" fill="#8fd4ff" ${S}/><path d="M62 42h28M68 30v6M68 50v10" ${S}/>`),
    beach: room('#9fe0ff', `<path d="M4 46h92v20H4z" fill="#3fa9f5"/><path d="M4 64q46-12 92 0v20q0 12-12 12H16Q4 96 4 84z" fill="#ffe2a0"/><path d="M70 82L60 30" ${S} stroke-width="5"/><path d="M34 40q18-28 52-8z" fill="#f0525c" ${S}/><circle cx="20" cy="22" r="10" fill="#ffd23f"/>`),
    school: room('#bdeaff', grass + `<rect x="16" y="42" width="68" height="40" fill="#ffb98a" ${S}/><path d="M10 44l40-24 40 24z" fill="#e2574c" ${S}/><rect x="42" y="60" width="16" height="22" fill="#8a5a3b" ${S}/><rect x="23" y="52" width="12" height="12" fill="#fff" ${S}/><rect x="65" y="52" width="12" height="12" fill="#fff" ${S}/><path d="M50 20V6l14 5-14 5" fill="#ffd23f" ${S}/>`),
    bed: room('#cdbdf5', `<path d="M12 40v46M88 58v28" ${S} stroke-width="7"/><rect x="12" y="60" width="76" height="18" rx="5" fill="#fff" ${S}/><path d="M40 60h48v18H40z" fill="#5b8def" ${S}/><rect x="16" y="48" width="24" height="14" rx="6" fill="#fff" ${S}/>`),
    tree: room('#bdeaff', grass + `<path d="M43 86q6-20 2-40h12q-4 20 2 40z" fill="#9a6a42" ${S}/><path d="M18 50Q6 30 26 24q8-20 28-14 24-4 26 14 16 14 0 28-16 10-30 4-20 8-32-6z" fill="#4fae5a" ${S}/>`),
  };
  const WHO = { cat: '🐱', dog: '🐶', frog: '🐸', rabbit: '🐰', monkey: '🐵', bear: '🐻' };
  const WHY = { rain: '🌧️', bone: '🦴', sun: '☀️', book: '📖', banana: '🍌', moon: '🌙' };
  // [con vật, chỗ, vì sao, câu chỗ, câu vì sao] x 2; ba câu hỏi: [loại, câu hỏi, bạn được hỏi 0|1]; hình nhiễu ngoài truyện
  const TALES = [
    { a: [['cat', 'garden', 'rain', 'The cat is in the garden.', 'The cat is sad because it is raining.'], ['dog', 'kitchen', 'bone', 'The dog is in the kitchen.', 'The dog is happy because it has a bone.']], q: [['Who is in the kitchen?', 1], ['Where is the cat?', 0], ['Why is the cat sad?', 0]], out: ['frog', 'beach', 'banana'] },
    { a: [['rabbit', 'beach', 'sun', 'The rabbit is at the beach.', 'The rabbit is hot because it is sunny.'], ['frog', 'school', 'book', 'The frog is at school.', 'The frog is happy because it has a book.']], q: [['Who is at school?', 1], ['Where is the rabbit?', 0], ['Why is the frog happy?', 1]], out: ['cat', 'bed', 'bone'] },
    { a: [['monkey', 'tree', 'banana', 'The monkey is in the tree.', 'The monkey is happy because it has a banana.'], ['bear', 'bed', 'moon', 'The bear is in bed.', 'The bear is sleepy because it is late.']], q: [['Who is in the tree?', 0], ['Where is the bear?', 1], ['Why is the bear sleepy?', 1]], out: ['dog', 'kitchen', 'rain'] },
  ];

  // ---- câu đọc ----
  const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], COL = ['#ff7f8f', '#ffae4d', '#ffe04d', '#7ed957', '#5cc8ff', '#8f9bff', '#d58cff'];
  const Q = { what: 'What is it?', whats: 'What are they?', col: 'What colour is it?', cols: 'What colour are they?', many: 'How many are there?', cat: 'Where is the cat?', ball: 'Where is the ball?', cars: 'How many cars?', today: 'What day is it today?', next: 'What day is it tomorrow?', prev: 'What day was it yesterday?' };
  const KIND = { col: ['What colour?', 'Câu này hỏi màu gì.'], many: ['How many?', 'Câu này hỏi có bao nhiêu.'], where: ['Where?', 'Câu này hỏi ở đâu.'], day: ['What day?', 'Câu này hỏi thứ mấy.'] };
  const P = {
    call: 'Có bạn gọi tới đài! Con nghe câu hỏi và nhìn hình nhé.', what: 'Câu này hỏi đó là cái gì.', robo: 'Con nghe các bạn rô-bốt trả lời. Bạn nào nói đúng?', notPic: 'Câu này nghĩa là thế này. Nó chưa đúng với hình trên đài.', other: 'Câu này đúng, nhưng để trả lời câu hỏi khác.',
    plug: 'Điện thoại reo rồi! Con đưa mỗi câu hỏi về đúng phòng nhé.', back: 'Đây là các câu trả lời. Mỗi câu trả lời cho câu hỏi nào?', again: 'Mình nghe lại câu này nhé.',
    like: 'Khách tới đài chơi! Con nhìn mặt khách rồi trả lời giúp nhé.', yum: 'Mặt khách đang cười. Khách thích món này.', yuck: 'Mặt khách đang nhăn. Khách không thích món này.',
    menu: 'Khách kể về món ăn. Con đưa cho khách những món khách thích nhé.', nope: 'Câu này nghĩa là khách không thích món này.',
    dial: 'Con vặn đài tới đúng ngày nhé.', next: 'Ngày mai là ngày ngay sau hôm nay.', prev: 'Hôm qua là ngày ngay trước hôm nay.',
    truth: 'Con nhìn lại hình nhé. Câu này chưa đúng.', word: 'Câu hỏi và câu trả lời phải có chung từ này.',
    tale: 'Đài kể chuyện đây! Con nghe thật kỹ nhé.', who: 'Câu này hỏi về ai.', where: KIND.where[1], why: 'Câu này hỏi vì sao.', notIn: 'Hình này không có trong truyện.', them: 'Câu này nói về bạn khác.', away: 'Bạn này ở chỗ khác.',
    end: 'Đài phát sóng xong rồi! Con hỏi đáp tiếng Anh hay như phát thanh viên!',
  };
  const doQ = f => `Do you like ${f}?`, likes = f => EN(`I like ${f}.`), hates = f => EN(`I don't like ${f}.`);
  const ANS = { is: ['Yes, it is.', "No, it isn't."], can: ['Yes, it can.', "No, it can't."], do: ['Yes, I do.', "No, I don't."] };
  // câu yes/no: [từ chung, hình, câu hỏi, 0 = yes | 1 = no]
  const YN = [['is', 'fish', 'Is it a fish?', 0], ['is', 'car', 'Is it a fish?', 1], ['can', 'fish', 'Can it swim?', 0], ['can', 'fish', 'Can it fly?', 1], ...Object.keys(FOOD).flatMap(f => [['do', f, doQ(f), 0], ['do', f, doQ(f), 1]])];

  // ---- hình nhỏ ----
  const num = '<rect x="4" y="22" width="92" height="56" rx="14" fill="#fff" ' + S + '/><g font-size="42" font-weight="900" text-anchor="middle"><text x="24" y="65" fill="#f0525c">1</text><text x="50" y="65" fill="#3f9a4e">2</text><text x="76" y="65" fill="#3b7de0">3</text></g>';
  const ICON = {
    col: `<path d="M50 12q42 0 42 34 0 20-24 18-12 0-8 12 2 14-14 14Q8 88 8 52q2-38 42-40z" fill="#e8c79a" ${S}/>${[[30, 40, 'red'], [52, 28, 'yellow'], [74, 40, 'green'], [28, 64, 'blue']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${HUE[c]}" ${S} stroke-width="2.5"/>`).join('')}`,
    many: num, where: `<path d="M6 74l28-12 32 12 28-12v26L66 96 34 88 6 96z" fill="#a8e08c" ${S}/><path d="M50 76Q24 46 24 32a26 26 0 0 1 52 0q0 14-26 44z" fill="#f0525c" ${S}/><circle cx="50" cy="32" r="10" fill="#fff" ${S}/>`,
    day: `<rect x="10" y="18" width="80" height="74" rx="10" fill="#fff" ${S}/><path d="M10 40V28q0-10 10-10h60q10 0 10 10v12z" fill="#f0525c" ${S}/><path d="M30 10v16M70 10v16" ${S} stroke-width="6"/>${COL.map((c, i) => `<circle cx="${23 + (i % 4) * 18}" cy="${i > 3 ? 76 : 56}" r="6.5" fill="${c}"/>`).join('')}`,
  };
  const phone = f => `<path d="M20 90q2-42 16-46h28q14 4 16 46z" fill="${f}" ${S}/><circle cx="50" cy="68" r="14" fill="#fff" ${S}/><path d="M50 60v1M58 68h1M50 76v1M41 68h1" ${S} stroke-width="5"/><path d="M8 42q-4-26 42-26t42 26q-2 8-18 4 0-12-6-14-18-4-36 0-6 2-6 14-16 4-18-4z" fill="${f}" ${S}/>`;
  const bubble = f => `<path d="M12 12h76q8 0 8 10v42q0 10-8 10H48L26 94l2-20H12q-8 0-8-10V22q0-10 8-10z" fill="${f}" ${S}/><path d="M26 36v14M38 28v30M50 34v18M62 24v38M74 36v14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  const BOTS = ['<rect x="18" y="26" width="64" height="58" rx="10" fill="#7fd6cf" ', '<circle cx="50" cy="55" r="34" fill="#ffb3cf" ', '<path d="M50 18q6 0 10 8l28 48q4 12-8 12H20q-12 0-8-12l28-48q4-8 10-8z" fill="#ffc98a" '].map((h, i) => { const y = i === 2 ? 58 : 50; return `<path d="M50 24V10" ${S}/><circle cx="50" cy="8" r="6" fill="#ffd23f" ${S}/>${h}${S}/><circle cx="38" cy="${y}" r="7" fill="#fff" ${S}/><circle cx="62" cy="${y}" r="7" fill="#fff" ${S}/><rect class="HD-talk" x="38" y="${y + 13}" width="24" height="10" rx="4" fill="${K}"/>`; });

  const CSS = `
.HD-radio{position:relative;width:600px;height:372px;margin:40px 90px 0 0;box-sizing:border-box;background:linear-gradient(#ff8f6b,#e8604c);border:6px solid ${K};border-radius:44px;box-shadow:0 10px 0 ${K};display:flex;align-items:center;padding:22px;gap:20px}
.HD-radio:before{content:"";position:absolute;left:90px;top:-54px;width:9px;height:54px;background:${K};transform:rotate(-14deg);transform-origin:50% 100%}
.HD-radio:after{content:"";position:absolute;left:68px;top:-66px;width:24px;height:24px;border-radius:50%;background:#ffd23f;border:5px solid ${K};box-sizing:border-box;animation:HD-dot 1.3s infinite}
@keyframes HD-dot{0%{box-shadow:0 0 0 0 rgba(255,210,63,.9)}100%{box-shadow:0 0 0 26px rgba(255,210,63,0)}}
.HD-scr{flex:1;height:100%;box-sizing:border-box;background:#fffaf0;border:6px solid ${K};border-radius:28px;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:8px 14px;padding:10px}
.HD-scr>svg{height:100%;max-width:100%}
.HD-scr span{width:118px;height:118px;border-radius:20px;transition:transform .2s}.HD-scr span.big{width:240px;height:240px}
.HD-scr span svg{width:100%;height:100%;overflow:visible}
.HD-side{width:104px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.HD-side b{width:100px;height:190px;border-radius:24px;border:5px solid ${K};box-sizing:border-box;background:radial-gradient(circle,${K} 0 5px,transparent 6px) 0 0/22px 22px #ffd9a0}
.HD-side i{width:74px;height:74px;border-radius:50%;background:#ffd23f;border:5px solid ${K};box-sizing:border-box;position:relative}
.HD-side i:after{content:"";position:absolute;left:29px;top:4px;width:7px;height:26px;border-radius:4px;background:${K}}
.HD-talk{animation:HD-talk .42s infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes HD-talk{to{transform:scaleY(.4)}}
.q_hoidap3 .K3-card.pic{width:222px;height:222px}.q_hoidap3 .K3-card.pic .K3-p{width:176px;height:176px}
.q_hoidap3 .K3-card.pic.say .K3-p{width:146px;height:146px}
.q_hoidap3 .Q-item .K3-p{width:150px;height:150px}.q_hoidap3 .Q-bin>.K3-p{width:150px;height:150px}
.q_hoidap3 .K3-card.tall{width:222px;height:222px;font-size:120px}
.HD-air{width:430px;height:190px;margin-right:90px}.HD-air svg{width:100%;height:100%;overflow:visible}
.HD-air .lt{animation:HD-lt 1s infinite alternate}@keyframes HD-lt{to{fill:#ffd23f}}
.q_hoidap3 .Q-item{margin-right:90px}
.HD-ring .K3-p svg{animation:HD-ring .5s infinite alternate}@keyframes HD-ring{0%{transform:rotate(-6deg)}100%{transform:rotate(6deg)}}
.HD-foods{display:flex;gap:22px;margin-right:90px}
.HD-food{width:150px;height:150px;border-radius:34px;background:#fffaf0;border:6px solid ${K};padding:14px;box-sizing:border-box}.HD-food svg{width:100%;height:100%}
.HD-dial{position:relative;width:620px;height:470px;margin-right:90px}
.HD-dial .face{position:absolute;inset:0}.HD-dial .face svg{width:100%;height:100%;overflow:visible}
.HD-dial .nd{transition:transform .35s;transform-origin:310px 235px}
.HD-d{position:absolute;width:116px;height:92px;border-radius:30px;border:6px solid ${K};font-size:34px;font-weight:900;color:${K};font-family:inherit;padding:0;transition:transform .2s}
.HD-d.sel{transform:scale(1.14);box-shadow:0 0 0 8px #fff,0 0 0 13px ${K}}
.HD-d.now:before{content:"⭐";position:absolute;left:-20px;top:-30px;font-size:42px}
.HD-board{display:flex;flex-direction:column;align-items:center;gap:18px;margin-right:90px;padding:22px 26px 26px;background:linear-gradient(#ff8f6b,#e8604c);border:6px solid ${K};border-radius:44px;box-shadow:0 10px 0 ${K}}
.HD-lamps{display:flex;gap:26px}.HD-lamps i{width:44px;height:44px;border-radius:50%;background:#8a3b35;border:5px solid ${K};box-sizing:border-box}
.HD-lamps i.Q-lit{box-shadow:0 0 22px 8px #ffe680}.HD-lamps i.on{background:#ffd23f}
.HD-fr{display:flex;gap:16px}.HD-fr span{width:184px;height:184px;border-radius:28px;background:#fffaf0;border:6px solid ${K};padding:6px;box-sizing:border-box;opacity:.6}
.HD-fr span.on{opacity:1;background:#fff1a8;box-shadow:0 0 0 7px #ffd23f}.HD-fr span.full{opacity:1}.HD-fr svg{width:100%;height:100%}
`;
  const AIR = `<svg viewBox="0 0 430 190"><path d="M130 0v52M300 0v52" stroke="${K}" stroke-width="7"/><rect x="40" y="50" width="350" height="118" rx="30" fill="#e2403a" stroke="${K}" stroke-width="7"/><rect x="58" y="68" width="314" height="82" rx="18" fill="#fffaf0" stroke="${K}" stroke-width="5"/><text x="240" y="129" text-anchor="middle" font-size="54" font-weight="900" fill="#e2403a">ON AIR</text><circle class="lt" cx="94" cy="109" r="17" fill="#e2403a" stroke="${K}" stroke-width="5"/>${emo('🦜', 385, 70, 84)}</svg>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#2f7f86"/>${Array.from({ length: 13 }, (_, r) => Array.from({ length: 17 }, (_, i) => `<path d="M${i * 80 + (r % 2) * 40 - 20} ${r * 50 + 8}l20 14-20 14-20-14z" fill="#38909a"/>`).join('')).join('')}<rect x="46" y="150" width="170" height="210" rx="20" fill="#1f2a5c" stroke="${K}" stroke-width="7"/><circle cx="170" cy="198" r="20" fill="#fff3c4"/><path d="M50 330l40-40 36 30 40-46 46 56v24H50z" fill="#35508c"/><path d="M110 340l20-110 20 110M116 306h28M121 276h18" fill="none" stroke="#ffd23f" stroke-width="5"/><path d="M108 222q22-26 44 0M96 210q34-42 68 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M131 154v202" stroke="${K}" stroke-width="5" opacity=".35"/><g stroke="${K}" stroke-width="5"><circle cx="1180" cy="400" r="58" fill="#3a3354"/><circle cx="1180" cy="400" r="20" fill="#ff8f6b"/><circle cx="1130" cy="520" r="46" fill="#3a3354"/><circle cx="1130" cy="520" r="16" fill="#ffd23f"/></g><path d="M1180 360a40 40 0 0 1 40 40M1130 490a30 30 0 0 1 30 30" stroke="#8d80ab" stroke-width="4" fill="none"/><path d="M0 610h1280v190H0z" fill="#b8743f"/><path d="M0 604h1280v24H0z" fill="#e0a05a" stroke="${K}" stroke-width="5"/><g transform="translate(1160 640)"><path d="M0 110V20" stroke="${K}" stroke-width="12"/><rect x="-28" y="-60" width="56" height="92" rx="28" fill="#c3cede" stroke="${K}" stroke-width="6"/><path d="M-26-24h52M-26 0h52" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="114" rx="50" ry="13" fill="${K}"/></g></svg>`;

  function rounds(c, lv) {
    const easy = lv === 1;
    const radio = inner => G.el('div', 'HD-radio', `<div class="HD-scr">${inner}</div><div class="HD-side"><b></b><i></i></div>`);
    const things = (o, col, n = 1) => radio(Array.from({ length: n }, () => `<span${n === 1 ? ' class="big"' : ''}>${pic(OBJ[o](HUE[col]))}</span>`).join(''));
    const cards = () => [...c.main.querySelectorAll('.K3-card')];
    const count = async sc => { let i = 0; for (const e of sc.querySelectorAll('.HD-scr span')) await c.lit(e, G.NUM[++i]); };

    // mức 1: hỏi màu, hỏi mấy cái
    const colour = () => {
      const o = one(Object.keys(OBJ)), cs = pick(Object.keys(HUE), easy ? 2 : 3), sc = things(o, cs[0]);
      return c.choice({
        key: `mau-${o}-${cs[0]}`, label: `What colour is it? (${cs[0]})`, scene: sc, options: cs.map((x, i) => ({ x, ok: !i, cls: 'pic', html: P3(splat(HUE[x])) })),
        ask: async again => { if (!again) await c.say(P.call); await c.say([EN(Q.col), KIND.col[1]]); },
        explain: (o2, el) => c.lit(el, [itIs(o2.x), P.notPic]), brief: () => c.say([EN(Q.col), KIND.col[1]]), after: () => c.say(itIs(cs[0])),
      });
    };
    const many = () => {
      const o = one(Object.keys(OBJ)), n = one([2, 3, 4]), sc = things(o, one(Object.keys(HUE)), n);
      return c.choice({
        key: 'may-' + n, label: `How many are there? (${n})`, scene: sc, options: pick([2, 3, 4].filter(x => x !== n), 1).concat(n).map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say([EN(Q.many), KIND.many[1]]),
        explain: async (o2, el) => { await c.lit(el, are(o2.x)); await count(sc); }, brief: () => count(sc), after: () => c.say(are(n)),
      });
    };
    // các rô-bốt nói câu trả lời, bé chọn bạn nói đúng. opts: [{ say, face, ok, text }]
    const robots = (key, label, sc, q, opts, more) => {
      const list = opts.map((o, i) => ({ ...o, cls: 'pic say', html: P3(BOTS[i]) + `<span>${o.text || ''}</span>` })), hear = async () => { for (const o of list) { const el = cards().find(e => e._o === o); await c.lit(el, EN(o.say)); await c.nap(200); } };
      return c.choice({
        key, label, scene: sc, options: list, ask: async again => { if (!again) await c.say(more.intro); await c.say(EN(q)); if (more.vi) await c.say(more.vi); await hear(); },
        explain: more.explain || (async (o, el) => { const p = el.querySelector('.K3-p'), was = p.innerHTML; p.innerHTML = pic(o.face); await c.lit(el, [EN(o.say), P.notPic]); p.innerHTML = was; }),
        brief: more.brief || (() => hear()), reask: [EN(q), 'Con nghĩ lại và chọn nhé.'], after: () => c.say([EN(q), EN(list.find(o => o.ok).say)]),
      });
    };
    const whatIs = () => { const os = pick(Object.keys(OBJ), 2), col = one(Object.keys(HUE)); return robots('gi-' + os[0], `What is it? (${os[0]})`, things(os[0], col), Q.what, os.map((o, i) => ({ say: `It is a ${o}.`, face: OBJ[o](HUE[col]), ok: !i })), { intro: P.robo, vi: P.what }); };
    const whereIs = () => { const ws = pick(Object.keys(WHERE), 3); return robots('dau-' + ws[0].split(' ')[0], `Where is the cat? (${ws[0]})`, radio(`<span class="big">${pic(WHERE[ws[0]])}</span>`), Q.cat, ws.map((w, i) => ({ say: `It is ${w}.`, face: WHERE[w], ok: !i })), { intro: P.robo }); };

    // cùng một hình, ba câu trả lời đều đúng: phải hiểu từ để hỏi
    const same = kind => () => {
      const o = one(['car', 'star', 'fish']), col = one(Object.keys(HUE)), n = one([2, 3, 4]), sc = things(o, col, n), q = { col: Q.cols, many: Q.many, what: Q.whats }[kind], vi = kind === 'what' ? P.what : KIND[kind][1];
      const say = { many: are(n), col: theyAre(col), what: theyAre(plural(o)) };
      return c.choice({
        key: 'mot-hinh-' + kind, label: `${n} ${plural(o)} (${col}): ${q}`, scene: sc,
        options: [{ k: 'many', cls: 'num tall', html: n }, { k: 'col', cls: 'pic', html: P3(splat(HUE[col])) }, { k: 'what', cls: 'pic', html: P3(OBJ[o]('#e9e3d6')) }].map(x => ({ ...x, ok: x.k === kind })),
        ask: async again => { if (!again) await c.say(P.call); await c.say(EN(q)); },
        explain: async (x, el) => { await c.lit(el, [say[x.k], P.other]); await c.say([EN(q), vi]); }, brief: () => c.say([EN(q), vi]), after: () => c.say([EN(q), say[kind]]),
      });
    };

    // tổng đài: đưa câu hỏi (hoặc câu trả lời) về đúng phòng
    const plug = (kinds, items, back) => () => {
      const short = k => [EN(KIND[k][0])];
      return c.sort({
        key: back ? 'tim-cau-hoi' : 'tong-dai-' + kinds.length, label: back ? 'Nghe câu trả lời, tìm câu hỏi' : `Phân loại câu hỏi: ${kinds.map(k => KIND[k][0]).join(' / ')}`,
        scene: G.el('div', 'HD-air', AIR), bins: kinds.map(k => ({ id: k, html: P3(ICON[k]) })), items: items().map(([bin, s], i) => ({ bin, s, cls: back ? '' : 'HD-ring', html: P3(back ? bubble('#8f7be0') : phone(COL[(i * 2) % 7])) })),
        ask: async again => { if (!again) await c.say(back ? P.back : P.plug); for (const k of kinds) await c.lit([...c.main.querySelectorAll('.Q-bin')].filter(e => e._o.id === k), easy ? [...short(k), KIND[k][1]] : short(k)); },
        show: it => c.say(it.s),
        explain: async (it, b, api) => { await c.lit(api.bins.filter(e => e._o.id === b.id), [...short(b.id), KIND[b.id][1]]); await c.lit(api.el, [P.again, it.s]); },
        brief: it => c.say([it.s, ...short(it.bin), KIND[it.bin][1]]),
      });
    };
    const asks = { col: [Q.col, Q.cols], many: [Q.many, Q.cars], where: [Q.cat, Q.ball] };
    const callIn = ks => () => ks.flatMap(k => asks[k].map(s => [k, EN(s)])).slice(0, 6), replies = () => {   // năm câu khác nhau, đủ ba loại
      const d = pick(D, 2), n = pick([2, 3, 4], 2), h = pick(Object.keys(HUE), 2);
      return [['col', itIs(h[0])], ['many', are(n[0])], ['day', itIs(d[0])], ...pick([['day', itIs(d[1])], ['many', are(n[1])], ['col', theyAre(h[1])]], 2)];
    };

    // khách thích món này không
    const like = () => {
      const f = one(Object.keys(FOOD)), no = Math.random() < .5 ? 1 : 0;
      const lit = async () => { for (const e of cards().sort((a, b) => a._o.i - b._o.i)) await c.lit(e, EN(ANS.do[e._o.i])); };
      return c.choice({
        key: `thich-${f}-${no ? 'no' : 'yes'}`, label: `${doQ(f)} ${ANS.do[no]}`, scene: radio(guest(no ? 'no' : 'yes', f)),
        options: [0, 1].map(i => ({ i, ok: i === no, cls: 'num', html: `<span style="color:${i ? '#d8342e' : '#2f9e3c'}">${i ? '✘' : '✔'}</span>` })),
        ask: async again => { if (!again) await c.say(P.like); await c.say(EN(doQ(f))); await lit(); },
        explain: (o, el) => c.lit(el, [EN(ANS.do[o.i]), no ? P.yuck : P.yum]), after: () => c.say([EN(ANS.do[no]), (no ? hates : likes)(f)]),
      });
    };
    // khách kể món mình thích, bé đưa đúng món
    const menu = () => {
      const fs = pick(Object.keys(FOOD), 4), good = fs.slice(0, 2), say = f => (good.includes(f) ? likes : hates)(f), order = G.shuffle([...fs]), row = G.el('div', 'HD-foods'), box = G.el('div', 'Q-stack'); box.append(radio(guest('talk')), row); box.style.gap = '34px';
      const T = G.shuffle([...fs]).map(f => { const el = G.el('button', 'HD-food', pic(FOOD[f])); row.appendChild(el); return { el, f, ok: good.includes(f) }; });
      return c.tap({
        key: 'mon-khach-thich', label: 'Nghe I like / I don\'t like rồi đưa món', scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => row.appendChild(t.el)),
        ask: async again => { if (!again) await c.say(P.menu); for (const f of order) { await c.say(say(f)); await c.nap(250); } },
        explain: t => c.lit(t.el, [hates(t.f), P.nope]), found: t => c.say(likes(t.f)),
      });
    };
    // vặn đài tới một thứ trong tuần
    const dial = (mode, day) => () => {
      const goal = (day + { today: 0, next: 1, prev: 6 }[mode]) % 7, start = mode === 'today' ? -1 : day; let sel = start, bs = [], nd;
      const show = () => { bs.forEach((b, i) => b.classList.toggle('sel', i === sel)); nd.style.transform = `rotate(${sel < 0 ? 0 : sel * 360 / 7}deg)`; nd.style.opacity = sel < 0 ? .25 : 1; }, set = i => { sel = i; show(); };
      const facts = mode === 'today' ? [EN(Q.today), itIs(D[day])] : [EN(Q.today), itIs(D[day]), EN(Q[mode])];
      return c.make({
        key: `${mode}-${D[day].toLowerCase()}`, label: `${mode === 'today' ? 'Nghe rồi chọn thứ' : `${D[day]}. ${Q[mode]}`} (${D[goal]})`, skill: 'en.ngay',
        build(host, api) {
          const box = G.el('div', 'HD-dial', `<div class="face"><svg viewBox="0 0 620 470"><ellipse cx="310" cy="235" rx="306" ry="231" fill="#e8604c" stroke="${K}" stroke-width="7"/><ellipse cx="310" cy="235" rx="158" ry="116" fill="#ffd9a0" stroke="${K}" stroke-width="6"/><path d="M246 186a92 66 0 0 1 128 0M374 186l-4-22M374 186l-23 0" fill="none" stroke="#c9733f" stroke-width="8" stroke-linecap="round"/><g class="nd"><path d="M299 235l11-92 11 92z" fill="#e2403a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><circle cx="310" cy="235" r="27" fill="#ffd23f" stroke="${K}" stroke-width="6"/></svg></div>`); nd = box.querySelector('.nd');
          bs = D.map((d, i) => { const a = i * Math.PI * 2 / 7, b = G.el('button', 'HD-d' + (i === start ? ' now' : ''), d.slice(0, 3)); b.style.cssText = `left:${310 + 232 * Math.sin(a) - 58}px;top:${235 - 172 * Math.cos(a) - 46}px;background:${COL[i]}`; api.on(b, () => { set(i); return c.say(itIs(d)); }); box.appendChild(b); return b; });
          host.append(box); show();
        },
        ready: () => sel !== start, check: () => sel === goal || 'sai', reset: () => set(start), wrong: () => set((goal + 2) % 7),
        solve: async fast => { set(goal); if (!fast) { await c.nap(500); await c.say(itIs(D[goal])); } },
        ask: async again => { if (!again) await c.say(P.dial); await c.say(facts); },
        explain: async () => { await c.lit(bs[sel], itIs(D[sel])); if (mode === 'today') await c.say([P.again, ...facts]); else await c.lit(bs[day], [itIs(D[day]), P[mode], EN(Q[mode])]); },
        brief: () => c.say(facts), after: () => mode !== 'prev' && c.say([EN(Q[mode]), itIs(D[goal])]),
      });
    };
    // yes/no đúng ngữ pháp: một câu sai từ, một câu sai sự thật
    const yesNo = () => {
      const [w, x, q, no] = one([...YN.slice(0, 4), ...YN.slice(0, 4), ...YN.slice(4)]), off = one(w === 'do' ? ['is', 'can'] : ['do', w === 'is' ? 'can' : 'is']), sc = w === 'do' ? radio(guest(no ? 'no' : 'yes', x)) : things(x, one(Object.keys(HUE)));
      return robots(`yes-no-${w}-${x}-${no}`, `${q} ${ANS[w][no]}`, sc, q, [[w, no], [off, no], [w, 1 - no]].map(([a, n]) => ({ a, n, ok: a === w && n === no, say: ANS[a][n], text: ANS[a][n] })), {
        intro: P.robo, explain: async (o, el) => { await c.lit(el, EN(o.say)); if (o.a !== w) await c.say([EN(q), P.word, EN(w)]); else await c.say(P.truth); }, brief: o => c.say(o.a !== w ? [EN(q), P.word, EN(w)] : [EN(q), P.truth]),
      });
    };
    // truyện hai bạn, bốn câu: who, where, why. Khung nào trả lời xong thì hiện hình
    const story = t => {
      const say = [t.a[0][3], t.a[1][3], t.a[0][4], t.a[1][4]].map(EN), art = ([w, p, y], why) => pic(PLACE[p] + emo(WHO[w], why ? 34 : 50, 88, 46) + (why ? emo(WHY[y], 72, 46, 40) : '')), done = [];
      const icons = [emo('👤', 50, 78, 74), ICON.where, `<circle cx="50" cy="50" r="40" fill="#b48cf2" ${S}/><path d="M37 40q0-14 14-14 13 0 13 12 0 9-13 15v6M51 72v1" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`];
      return ['who', 'where', 'why'].map((k, j) => () => {
        const [q, h] = t.q[j], a = t.a[h], b = t.a[1 - h], show = x => pic([emo(WHO[x]), PLACE[x], emo(WHY[x])][j] || ''), line = i => say[(j === 2 ? 2 : 0) + i];
        const fr = i => `<span class="${i === j ? 'on' : done[i] ? 'full' : ''}">${done[i] || pic(icons[i])}</span>`, sc = G.el('div', 'HD-board', `<div class="HD-lamps">${'<i></i>'.repeat(4)}</div><div class="HD-fr">${[0, 1, 2].map(fr).join('')}</div>`), lamps = [...sc.querySelectorAll('i')];
        const tell = async i => { await c.lit(lamps[i], say[i]); lamps[i].classList.add('on'); await c.nap(250); };
        return c.choice({
          key: `truyen-${t.a[0][0]}-${k}`, label: `Nghe truyện: ${q}`, scene: sc,
          options: [a[j], b[j], t.out[j]].map((x, i) => ({ x, i, ok: !i, cls: 'pic', html: `<span class="K3-p">${show(x)}</span>` })),
          ask: async again => { if (!j && !again) await c.say(P.tale); lamps.forEach(e => e.classList.remove('on')); for (const i of j === 0 ? [0, 1, 2, 3] : j === 1 ? [0, 1] : [2, 3]) await tell(i); await c.say(EN(q)); },
          explain: async (o, el) => { if (o.i === 2) await c.lit(el, P.notIn); else await c.lit(el, [line(1 - h), j ? P.them : P.away]); await c.say([EN(q), P[k]]); },
          brief: () => c.lit(lamps[(j === 2 ? 2 : 0) + h], line(h)),
          after: async () => { const f = sc.querySelectorAll('.HD-fr span')[j]; done[j] = f.innerHTML = art(a, j === 2); f.className = 'full'; G.sfx('pop'); await c.say(line(h)); },
        });
      });
    };
    if (lv === 1) return [colour, many, whatIs, plug(['col', 'many'], callIn(['col', 'many'])), like];
    if (lv === 2) { const ks = pick(['col', 'many', 'what'], 2); return [same(ks[0]), whereIs, plug(['col', 'many', 'where'], () => pick(callIn(['col', 'many', 'where'])(), 5)), same(ks[1]), menu, dial('today', G.shuffle([1, 2, 3, 4, 5, 6])[0])]; }
    return [...story(one(TALES)), yesNo, plug(['col', 'many', 'day'], replies, true), dial(one(['next', 'next', 'prev']), Math.random() * 7 | 0)];
  }

  G.Q.add({
    id: 'hoidap', area: 'en', skill: 'en.hoidap', trains: ['en.ngay'],
    title: 'Đài Phát Thanh Tí Hon', icon: '📻', who: '🦜',
    story: (h, s) => `${h} ơi, ${s} ơi! Nhiều bạn gọi tới đài hỏi bằng tiếng Anh. Trả lời giúp tớ với!`,
    goals: ['Mình nghe câu hỏi ngắn rồi trả lời nhé.', 'Mình nghe xem câu hỏi về màu, về số hay về chỗ nhé.', 'Thử thách khó đây! Mình nghe truyện và tìm câu trả lời nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([
      ...Object.values(P), ...Object.values(KIND).flatMap(([q, v]) => [EN(q), v]), ...Object.values(Q).map(EN), ...G.NUM.slice(1, 5), ...['is', 'can', 'do'].map(EN),
      ...Object.keys(HUE).flatMap(x => [itIs(x), theyAre(x)]), ...Object.keys(OBJ).map(aIs), ...['car', 'star', 'fish'].map(o => theyAre(plural(o))), ...[2, 3, 4].map(are), ...Object.keys(WHERE).map(at), ...D.map(itIs),
      ...Object.keys(FOOD).flatMap(f => [EN(doQ(f)), likes(f), hates(f)]), ...Object.values(ANS).flat().map(EN), ...YN.map(y => EN(y[2])), ...TALES.flatMap(t => [...t.a.flatMap(a => [a[3], a[4]]), ...t.q.map(q => q[0])].map(EN)),
    ])],
  });
})();


// ===== Nhiệm vụ "Hai Tháp Khối" (honkem): nối từng đôi khối của hai tháp để thấy phần dư; nhiều hơn mấy, ít hơn mấy, làm cho bằng nhau =====
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  G.learn.SKILLS['toan.honkem'] = 'Nhiều hơn, ít hơn bao nhiêu';
  const TEN = { X: 'xanh', C: 'cam' }, kia = t => t === 'X' ? 'C' : 'X';

  // ---------- kho câu: [tháp cao, tháp thấp]
  const TAP = [[4, 2], [5, 3], [4, 3], [5, 4], [5, 2], [3, 1]], EASY = [[5, 3], [6, 4], [6, 3], [4, 3], [5, 2], [6, 5]], MID = [[8, 5], [9, 6], [7, 3], [10, 7], [9, 5], [8, 6], [10, 6], [10, 5], [9, 4]];
  const XAY = [[4, 2], [5, 2], [5, 3], [6, 3], [4, 4], [6, 2]];              // [tháp có sẵn, dư]
  const NGUOC = [[8, 3], [9, 4], [10, 3], [10, 5], [7, 2], [9, 2]];
  const CHUYEN = [[8, 4], [9, 5], [7, 3], [10, 6], [6, 4], [8, 6], [9, 7]], SAI = [[9, 6], [8, 4], [10, 7], [11, 7], [12, 9], [7, 5]];
  const HAI = [[4, 7], [5, 7], [6, 4], [6, 7], [5, 9], [6, 9], [7, 4], [8, 5]];  // [tháp biết, tháp phải tìm]

  // ---------- câu đọc
  const P = {
    hold: 'Mỗi khối nắm tay một bạn.', find: 'Con chạm hết các khối không có bạn nhé.', has: 'Khối này có bạn rồi.', none: 'Mình tìm khối không có bạn cơ.',
    whole: 'Đó là cả một tháp.', only: 'Mình chỉ đếm phần dư thôi.', join: 'Mình nối từng đôi xem nhé.', count: 'Con đếm các khối đang sáng nhé.',
    add: 'Con thêm khối cho hai tháp bằng nhau nhé.', cut: 'Con bớt khối cho hai tháp bằng nhau nhé.', low: 'Tháp này còn thấp quá.', high: 'Tháp này cao quá rồi.', even: 'Khối nào cũng có bạn. Hai tháp bằng nhau!',
    lie: 'Có một câu sai. Con tìm câu sai nhé.', isTrue: 'Câu này đúng với hai tháp.', isLie: 'Câu này sai. Nói đúng là thế này.',
    move: 'Con chuyển khối từ tháp cao sang tháp thấp.', moveQ: 'Chuyển mấy khối thì hai tháp bằng nhau?', tryIt: 'Mình chuyển thử nhé.', still: 'Hai tháp vẫn chưa bằng nhau.', flip: 'Ôi, tháp kia lại cao hơn mất rồi.', moveWhy: 'Mỗi lần chuyển, bên này bớt một, bên kia thêm một.',
    both: 'Cả hai tháp có mấy khối?', half: 'Đó mới là một tháp thôi.', first: 'Mình tìm tháp bị che trước, rồi cộng.', sumLow: 'Số đó chưa đủ hai tháp.', sumHigh: 'Số đó nhiều quá.',
    end: 'Hai tháp đẹp quá! Con so nhiều hơn, ít hơn giỏi lắm!',
  };
  const has = (t, n) => `Tháp ${TEN[t]} có ${N[n]} khối.`, fact = (t, more, d) => `Tháp ${TEN[t]} ${more ? 'nhiều' : 'ít'} hơn tháp ${TEN[kia(t)]} ${N[d]} khối.`, quest = (t, more) => `Tháp ${TEN[t]} ${more ? 'nhiều' : 'ít'} hơn tháp ${TEN[kia(t)]} mấy khối?`;
  const know = d => `Con biết vì dư ${N[d]} khối.`, fix = (more, d) => `${more ? 'Thêm' : 'Bớt'} ${N[d]} khối là bằng nhau.`, build = t => `Con xếp tháp ${TEN[t]} nhé.`, must = (t, more) => `Tháp ${TEN[t]} phải ${more ? 'cao' : 'thấp'} hơn.`, sum = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, moved = k => `Chuyển ${N[k]} khối là bằng nhau.`;

  const CSS = `
.HK{display:flex;align-items:flex-end;justify-content:center;position:relative;padding:0 14px}
.HK-t{width:138px;display:flex;flex-direction:column;align-items:center;border-radius:20px}
.HK-s{display:flex;flex-direction:column-reverse;align-items:center;width:100%}
.HK-b{display:block;width:118px;height:var(--u);box-sizing:border-box;border:3px solid ${K};border-radius:9px;padding:0;position:relative;transition:transform .45s}
.HK-b:before{content:"";position:absolute;left:8px;right:8px;top:12%;height:18%;border-radius:6px;background:rgba(255,255,255,.55)}
.HK-X .HK-b{background:#3f9bff}.HK-C .HK-b{background:#ff9a3d}
.HK-X .HK-b.alt{background:#1f74d1}.HK-C .HK-b.alt{background:#e2701a}
.HK .HK-b.du{background:#ffe24d;box-shadow:0 0 0 4px #fff,0 0 16px 6px #ffb300;z-index:2}
.HK-b.in{animation:HK-in .35s ease-out}
@keyframes HK-in{from{transform:translateY(-70px);opacity:.3}}
.HK-n{width:138px;height:60px;box-sizing:border-box;border:5px solid ${K};border-radius:16px;background:#fffaf0;font-size:44px;line-height:49px;font-weight:900;text-align:center;color:${K}}
.HK-X .HK-n{background:#d9ecff}.HK-C .HK-n{background:#ffe3c9}
.HK-m{width:150px;display:flex;flex-direction:column-reverse;padding-bottom:60px}
.HK-m i{display:block;height:var(--u);position:relative}
.HK-m i:before{content:"";position:absolute;left:-10px;right:-10px;top:50%;height:10px;margin-top:-5px;border-radius:5px;background:#58c43a;border:2px solid ${K};box-sizing:border-box;animation:HK-br .35s}
.HK-m i.hot:before{background:#ff4d6d;height:16px;margin-top:-8px}
@keyframes HK-br{from{transform:scaleX(0)}}
.HK-q{width:122px;height:270px;box-sizing:border-box;border:5px dashed ${K};border-radius:20px 20px 0 0;background:repeating-linear-gradient(90deg,#a06bea 0 20px,#bb8cf7 20px 40px);display:flex;align-items:center;justify-content:center;font-size:110px;font-weight:900;color:#fff;-webkit-text-stroke:3px ${K}}
.q_honkem3 .HK-t.Q-lit{transform:none;background:rgba(255,230,128,.9)!important;box-shadow:0 0 0 8px #ffe680}
.q_honkem3 .HK-k{min-width:0;width:138px;height:112px;padding:4px;display:flex;flex-direction:row;align-items:center;justify-content:center;gap:4px;font-size:58px;line-height:1}
.q_honkem3 .HK-k.min{background:#ffd9c2}
.HK-i{display:inline-block;width:46px;height:34px;border:4px solid ${K};border-radius:9px;box-sizing:border-box;flex:none}
.HK-i.X{background:#3f9bff}.HK-i.C{background:#ff9a3d}
.HK-5{display:flex;flex-direction:column}.HK-5 .HK-i{height:15px;width:44px;border-width:2px;border-radius:4px}
.q_honkem3 .HK-l{min-width:0;width:232px;height:150px;padding:4px}
.HK-l u{display:flex;align-items:center;gap:8px;text-decoration:none;font-size:62px;line-height:1}
.HK-l u .HK-i{width:58px;height:46px}
.HK-l em{font-style:normal;font-size:56px;line-height:60px}
`;
  const crane = (x, f) => `<g transform="translate(${x} 0) scale(${f} 1)" stroke="${K}" stroke-width="4" stroke-linejoin="round"><path d="M0 640V190h26v450z" fill="#ffc93f"/><path d="M0 590l26-50-26-50 26-50-26-50 26-50-26-50 26-50" fill="none"/><path d="M-40 176h190v20H-40z" fill="#ffc93f"/><path d="M120 196v58" /><rect x="96" y="254" width="48" height="32" rx="6" fill="#ff8fb0"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeffd"/><g fill="#fff" opacity=".85"><ellipse cx="390" cy="130" rx="80" ry="24"/><ellipse cx="900" cy="170" rx="96" ry="26"/></g><path d="M0 560Q320 470 640 550T1280 530V800H0z" fill="#bfe6a8"/><g opacity=".8">${crane(70, 1)}${crane(1236, -1)}</g><path d="M0 640h1280v160H0z" fill="#e9cf9c"/><path d="M0 632h1280v16H0z" fill="#c9a566" stroke="${K}" stroke-width="3"/>${rep(9, i => `<ellipse cx="${70 + i * 145}" cy="${716 + i % 2 * 40}" rx="30" ry="9" fill="#d9ba80"/>`).join('')}</svg>`;

  const ic = t => `<i class="HK-i ${t}"></i>`;
  // hai tháp: n = { X, C }; top = số khối lớn nhất có thể thấy (để tính cỡ khối, không lộ đáp án)
  function towers(n, top, big) {
    const u = big ? 78 : Math.min(58, Math.floor(365 / top)), el = G.el('div', 'HK'), mid = G.el('div', 'HK-m'), T = {}; el.style.setProperty('--u', u + 'px'); el.style.minHeight = u * top + 60 + 'px';   // giữ nền tháp đứng yên khi tháp cao lên
    let order = G.shuffle(['X', 'C']);
    for (const t of ['X', 'C']) { const e = G.el('div', 'HK-t HK-' + t), s = G.el('div', 'HK-s'), k = G.el('div', 'HK-n'); e.append(s, k); T[t] = { el: e, s, k, n: 0 }; }
    const place = () => el.append(T[order[0]].el, mid, T[order[1]].el);
    const o = {
      el, T, n: t => T[t].n, flip() { order.reverse(); place(); },
      set(t, v, hush) { const q = T[t]; while (q.n > v) { q.s.lastChild.remove(); q.n--; } while (q.n < v) { q.s.append(G.el(big ? 'button' : 'i', 'HK-b' + (Math.floor(q.n / 5) % 2 ? ' alt' : '') + (hush ? '' : ' in'))); q.n++; } q.k.textContent = big ? '' : v; },
      cover(t) { T[t].s.innerHTML = '<div class="HK-q">?</div>'; T[t].k.textContent = '?'; T[t].n = 0; },
      open(t, v) { T[t].s.innerHTML = ''; T[t].n = 0; o.set(t, v); },
      off() { mid.innerHTML = ''; el.querySelectorAll('.du').forEach(e => e.classList.remove('du')); },
      // nối từng đôi rồi làm sáng phần dư (glow = false thì chỉ nối)
      async link(c, slow, glow = true) {
        o.off(); const m = Math.min(T.X.n, T.C.n);
        for (let i = 0; i < m; i++) { mid.append(G.el('i')); if (slow) { G.sfx('pop'); await c.nap(180); } }
        if (glow) for (const t of ['X', 'C']) [...T[t].s.children].slice(m).forEach(e => e.classList.add('du'));
        await c.nap(300);
      },
      hot(i, on) { if (mid.children[i]) mid.children[i].classList.toggle('hot', on); },
    };
    o.set('X', n.X, true); o.set('C', n.C, true); place(); return o;
  }
  const opts = (ok, bad) => [ok, ...[...new Set(bad)].filter(x => x > 0 && x !== ok).slice(0, 2)].map(x => ({ x, ok: x === ok, cls: 'num', html: x }));
  const two = (t, a, b) => ({ [t]: a, [kia(t)]: b });

  function rounds(c, lv) {
    // chạm các khối không có bạn
    const le = ([a, b]) => () => {
      const t = one(['X', 'C']), W = towers(two(t, a, b), 5, true); let first = true;
      const T = ['X', 'C'].flatMap(k => [...W.T[k].s.children].map((el, i) => ({ el, i, ok: i >= b })));
      return c.tap({
        key: `le-${a}-${b}`, label: `Tìm khối dư: ${a} và ${b}`, scene: W.el, targets: T, reshuffle: W.flip,
        ask: async () => { if (first) { first = false; await Promise.all([c.say(P.hold), W.link(c, true, false)]); } await c.say(P.find); },
        explain: async x => { W.hot(x.i, true); await c.say([P.has, P.none]); W.hot(x.i, false); }, brief: () => c.say(P.none),
        after: async () => { await W.link(c, false); await c.say(fact(t, true, a - b)); },
      });
    };
    // nhiều hơn mấy, ít hơn mấy
    const hon = ([a, b], more) => () => {
      const d = a - b, t = one(['X', 'C']), s = more ? t : kia(t), W = towers(two(t, a, b), lv === 1 ? 6 : 10); let first = true;
      return c.choice({
        key: `${more ? 'hon' : 'kem'}-${a}-${b}`, label: `${more ? a : b} ${more ? 'nhiều' : 'ít'} hơn ${more ? b : a} mấy`, scene: W.el, options: opts(d, lv === 1 ? [d + 1, any([a, d + 2], 1)[0]] : [more ? a : b, one([d + 1, d - 1 || d + 1]), d + 2]),
        ask: async () => { if (lv === 1 && first) { first = false; await Promise.all([c.say(P.hold), W.link(c, true)]); } await c.lit(W.T[s].el, quest(s, more)); },
        explain: async o => { if (o.x === a || o.x === b) await c.say([P.whole, P.only]); else await c.say(P.join); await W.link(c, true); await c.say(P.count); },
        brief: () => c.say(fact(s, more, d)), after: async () => { await W.link(c, false); await c.say([fact(s, more, d), know(d)]); },
      });
    };
    // khung chung: xếp thêm, bớt khối ở tháp t cho tới khi có `goal` khối
    const lam = o => {
      const { W, t, start, goal } = o, set = v => W.set(t, Math.max(o.min || 0, Math.min(o.max, v)));
      return c.make({
        key: o.key, label: o.label,
        build(host, api) {
          host.append(W.el);
          const mk = (cls, html, name, k) => { const e = G.el('button', 'K3-card HK-k ' + cls, html), go = () => { W.off(); set(W.n(t) + k); }; e.setAttribute('aria-label', name); if (k > 0) api.drag(e, { targets: () => [W.T[t].el], drop: x => x && go(), tap: go }); else api.on(e, go); return e; };
          api.row.append(mk('min', '−' + ic(t), 'Bớt một khối', -1), mk('', '+' + ic(t), 'Thêm một khối', 1)); if (o.five) api.row.append(mk('', `+<span class="HK-5">${rep(5, () => ic(t)).join('')}</span>`, 'Thêm năm khối', 5));
        },
        ready: () => W.n(t) !== start, check: () => W.n(t) === goal || (W.n(t) < goal ? 'low' : 'high'), reset() { W.off(); set(start); }, wrong: () => set(goal + (goal + 1 === start || goal >= o.max ? -1 : 1)),
        async solve(fast) { while (W.n(t) !== goal) { set(W.n(t) + (W.n(t) < goal ? 1 : -1)); if (!fast) { G.sfx('pop'); await c.nap(300); } } },
        ask: o.ask, explain: o.explain, brief: o.brief, after: async () => { await W.link(c, false); await c.say(o.end); },
      });
    };
    const bang = ([a, b], add) => () => {
      const t = one(['X', 'C']), s = add ? kia(t) : t, W = towers(two(t, a, b), lv === 1 ? 8 : 11);
      return lam({
        key: `${add ? 'them' : 'bot'}-${a}-${b}`, label: `${add ? 'Thêm' : 'Bớt'} cho bằng nhau: ${a} và ${b}`, W, t: s, start: add ? b : a, goal: add ? a : b, max: a + (add ? 2 : 0), min: add ? b : 1,
        ask: () => c.lit(W.T[s].el, add ? P.add : P.cut), explain: async r => { await W.link(c, true); await c.lit(W.T[s].el, P[r]); }, brief: () => c.say(fix(add, a - b)), end: [P.even, fix(add, a - b)],
      });
    };
    // nghe manh mối rồi tự xếp tháp kia. nguoc: câu nói về tháp có sẵn, nên phải nghĩ ngược
    const xay = ([a, d], more, nguoc) => () => {
      const g = one(['X', 'C']), s = kia(g), goal = more ? a + d : a - d, said = nguoc ? fact(g, !more, d) : fact(s, more, d), W = towers(two(g, a, 0), lv === 3 ? 15 : 11);
      return lam({
        key: `xay-${nguoc ? 'nguoc-' : ''}${a}-${goal}`, label: `Có ${a}, ${nguoc ? `${more ? 'ít' : 'nhiều'} hơn tháp kia ${d}` : `xếp tháp ${more ? 'nhiều' : 'ít'} hơn ${d}`}`, W, t: s, start: 0, goal, max: lv === 3 ? 15 : 11, five: lv === 3,
        ask: async () => { await c.lit(W.T[g].el, has(g, a)); await c.say(said); await c.lit(W.T[s].el, build(s)); },
        explain: async () => { const v = W.n(s); await W.link(c, true); if (v === a || (v > a) !== more) await c.lit(W.T[s].el, must(s, more)); else await c.say(P.count); await c.say(said); },
        brief: () => c.say(must(s, more)), end: [fact(s, more, d), know(d)],
      });
    };
    // ba câu nói về hai tháp, một câu sai
    const sai = ([a, b]) => () => {
      const d = a - b, t = one(['X', 'C']), l = kia(t), W = towers(two(t, a, b), 12);
      const near = one([d + 1, d - 1].filter(x => x > 0 && x < 6)), lie = one([[l, true, d], [t, false, d], [t, true, near], [l, false, near]]);
      const card = ([k, m, x], ok) => ({ ok, st: [k, m, x], cls: 'HK-l', html: `<u>${ic(k)}${m ? '▲' : '▼'}</u><em>${x}</em>` }), O = G.shuffle([card(lie, true), card([t, true, d], false), card([l, false, d], false)]);
      return c.choice({
        key: `sai-${a}-${b}`, label: `Tìm câu sai về ${a} và ${b}`, scene: W.el, options: O,
        ask: async () => { await c.say(P.lie); for (const e of [...W.el.closest('.K3-main').querySelectorAll('.HK-l')]) await c.lit(e, fact(...e._o.st)); },
        explain: async o => { await W.link(c, true); await c.say([fact(...o.st), P.isTrue]); }, brief: () => c.say(P.isTrue),
        after: async () => { await W.link(c, false); await c.say([P.isLie, fact(lie[0], lie[0] === t, d)]); },
      });
    };
    // chuyển khối từ tháp cao sang tháp thấp
    const chuyen = ([a, b]) => () => {
      const d = a - b, k = d / 2, t = one(['X', 'C']), l = kia(t), W = towers(two(t, a, b), 14);
      const go = async m => { for (let i = 0; i < m; i++) { W.set(t, a - i - 1); W.set(l, b + i + 1); G.sfx('pop'); await c.nap(420); } };
      return c.choice({
        key: `chuyen-${a}-${b}`, label: `Chuyển mấy khối để ${a} và ${b} bằng nhau`, scene: W.el, options: opts(k, [d, k === 1 ? 3 : one([k - 1, k + 1])]),
        ask: async () => { await c.lit(W.T[t].el, P.move); await c.say(P.moveQ); },
        explain: async o => { await c.say(P.tryIt); await go(o.x); await c.say(o.x < k ? P.still : P.flip); W.set(t, a); W.set(l, b); },
        brief: () => c.say(P.moveWhy), after: async () => { await go(k); await W.link(c, false); await c.say([moved(k), P.moveWhy]); },
      });
    };
    // hai bước: tìm tháp bị che, rồi cộng cả hai
    const hai = ([a, b]) => () => {
      const g = one(['X', 'C']), s = kia(g), more = b > a, d = Math.abs(a - b), tot = a + b, W = towers(two(g, a, 0), 9); W.cover(s);
      return c.choice({
        key: `hai-buoc-${a}-${b}`, label: `Tháp này ${a}, tháp kia ${more ? 'nhiều' : 'ít'} hơn ${d}, cả hai mấy`, scene: W.el, options: opts(tot, [b, one([tot + 1, tot - 1])]),
        ask: async () => { await c.lit(W.T[g].el, has(g, a)); await c.lit(W.T[s].el, fact(s, more, d)); await c.lit([W.T[g].el, W.T[s].el], P.both); },
        explain: async o => { await c.say(o.x === b ? P.half : o.x < tot ? P.sumLow : P.sumHigh); await c.lit(W.T[s].el, P.first); },
        brief: async () => { W.open(s, b); await c.say(sum(a, b)); }, after: async () => { W.open(s, b); await c.nap(400); await c.say([sum(a, b), P.first]); },
      });
    };
    if (lv === 1) { const s = any(TAP, 2), e = any(EASY, 3); return [le(s[0]), hon(e[0], true), bang(e[1], true), le(s[1]), hon(e[2], true)]; }
    if (lv === 2) { const s = any(MID, 4), x = one(XAY), up = Math.random() < .5; return [hon(s[0], true), bang(s[1], false), hon(s[2], false), xay(x, up || x[0] - x[1] < 1), hon(s[3], Math.random() < .5), xay(one(XAY.filter(y => y !== x && y[0] > y[1])), !up)]; }
    const s = any(NGUOC, 2), f = any(SAI, 2);
    return [xay(s[0], false, true), sai(f[0]), chuyen(one(CHUYEN)), xay(s[1], true, true), hai(one(HAI)), sai(f[1])];
  }

  const lines = () => { const two = f => ['X', 'C'].flatMap(f), D = [1, 2, 3, 4, 5]; return [...new Set([
    ...Object.values(P), ...two(t => [...new Set([...XAY, ...NGUOC, ...HAI].map(x => x[0]))].map(n => has(t, n))), ...two(t => D.flatMap(d => [fact(t, true, d), fact(t, false, d)])), ...two(t => [quest(t, true), quest(t, false), build(t), must(t, true), must(t, false)]),
    ...D.map(know), ...EASY.map(([a, b]) => fix(true, a - b)), ...MID.map(([a, b]) => fix(false, a - b)), ...CHUYEN.map(([a, b]) => moved((a - b) / 2)), ...HAI.map(([a, b]) => sum(a, b)),
  ])]; };
  G.Q.add({
    id: 'honkem', fresh: true, area: 'toan', skill: 'toan.honkem', trains: ['so.sosanh', 'toan.tru', 'toan.loivan'],
    title: 'Hai Tháp Khối', icon: '🏗️', who: '🦫',
    story: h => `${h} ơi! Hải ly xây hai tháp mà chưa biết so.`,
    goals: ['Mình tìm khối dư của hai tháp nhé.', 'Mình xem tháp nào hơn mấy khối nhé.', 'Thử thách khó đây! Nghe kỹ rồi xếp tháp nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, lines,
  });
})();


// ===== Nhiệm vụ "Rạp Xiếc Kể Chuyện" (ke) — nghe truyện, xếp tranh, ai, ở đâu, vì sao, đoán tiếp, cảm xúc, dựng sân khấu =====
(function () {
  const K = '#2b2140', L = `stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const NAME = { gau: 'Gấu', tho: 'Thỏ', meo: 'Mèo', voi: 'Voi', khi: 'Khỉ' };
  const FUR = { gau: '#c08552', tho: '#fff6f0', meo: '#ffb24d', voi: '#a3bbe0', khi: '#a86b42' };

  // ---- hình: mỗi tranh 160x120, nhân vật có gốc toạ độ ở chân, cao khoảng 60
  const at = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  const limb = (d, f, w = 5) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
  const two = f => f(-1) + f(1);
  const FACE = {
    vui: () => `<circle cx="-6" cy="-45" r="2.6" fill="${K}"/><circle cx="6" cy="-45" r="2.6" fill="${K}"/><path d="M-6 -38q6 9 12 0z" fill="#b8324a" ${L}/>`,
    buon: () => `<circle cx="-6" cy="-44" r="2.6" fill="${K}"/><circle cx="6" cy="-44" r="2.6" fill="${K}"/><path d="M-10 -49l6 -3M10 -49l-6 -3M-5 -33q5 -6 10 0" fill="none" ${L}/><path d="M9 -40q5 7 0 9q-5 -2 0 -9z" fill="#5cc8ff" stroke="${K}" stroke-width="1.2"/>`,
    so: () => two(d => `<circle cx="${d * 7}" cy="-45" r="5.4" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="${d * 7}" cy="-45" r="1.8" fill="${K}"/><path d="M${d * 10} -55l${d * -6} -2" ${L}/>`) + `<path d="M-7 -34l3.500 -3 3.500 3 3.500 -3 3.500 3" fill="none" ${L}/>`,
    gian: () => two(d => `<circle cx="${d * 6}" cy="-44" r="2.6" fill="${K}"/><path d="M${d * 11} -52L${d * 3} -48" ${L}/><circle cx="${d * 11}" cy="-38" r="4" fill="#ff5a4a" opacity=".75"/>`) + `<path d="M-6 -33q6 -5 12 0" fill="none" ${L}/>`,
    ngac: () => `<circle cx="-6" cy="-46" r="3" fill="${K}"/><circle cx="6" cy="-46" r="3" fill="${K}"/><ellipse cx="0" cy="-36" rx="3.500" ry="4.500" fill="#b8324a" ${L}/>`,
    ngu: () => `<path d="M-10 -44q4 4 7 0M3 -44q4 4 7 0M-3 -36h6" fill="none" ${L}/>`,
    q: () => `<circle cy="-42" r="14" fill="#fff" stroke="${K}" stroke-width="2"/><text y="-34" font-size="23" font-weight="900" text-anchor="middle" fill="#e2403a">?</text>`,
  };
  const EAR = {
    gau: f => two(d => `<circle cx="${d * 13}" cy="-56" r="6.500" fill="${f}" ${L}/>`),
    tho: f => two(d => `<ellipse cx="${d * 7}" cy="-67" rx="5" ry="14" fill="${f}" ${L}/><ellipse cx="${d * 7}" cy="-66" rx="2" ry="9" fill="#ffb3c4"/>`),
    meo: f => two(d => `<path d="M${d * 16} -48L${d * 15} -67L${d * 3} -57z" fill="${f}" ${L}/>`),
    voi: f => two(d => `<ellipse cx="${d * 20}" cy="-43" rx="11" ry="14" fill="${f}" ${L}/><ellipse cx="${d * 21}" cy="-42" rx="6" ry="9" fill="#ffc9d6"/>`),
    khi: f => two(d => `<circle cx="${d * 17}" cy="-43" r="7" fill="${f}" ${L}/><circle cx="${d * 17}" cy="-43" r="3.500" fill="#ffdcb8"/>`),
  };
  // arm: 'up' giơ hai tay, 'one' giơ tay phải; plus: hình vẽ thêm trên người
  const A = (k, x, mood, o = {}) => {
    const f = FUR[k], up = o.arm === 'up', one = up || o.arm === 'one';
    return at(x, o.y || 108, o.s || 1, EAR[k](f) + two(d => `<ellipse cx="${d * 7}" cy="-3" rx="7" ry="4.500" fill="${f}" ${L}/>`) + `<ellipse cy="-17" rx="14" ry="15" fill="${f}" ${L}/><ellipse cy="-14" rx="8" ry="9" fill="#fff" opacity=".5"/>` +
      limb(up ? 'M-11 -23L-23 -36' : 'M-11 -23L-18 -13', f) + limb(one ? 'M11 -23L23 -36' : 'M11 -23L18 -13', f) + `<circle cy="-42" r="17" fill="${f}" ${L}/>` + (k === 'khi' && mood !== 'q' ? '<ellipse cy="-41" rx="13" ry="12" fill="#ffdcb8"/>' : '') +
      two(d => `<circle cx="${d * 11}" cy="-38" r="3" fill="#ff8fa3" opacity=".6"/>`) + FACE[mood]() + (k === 'voi' && mood !== 'q' ? limb(o.trunk || 'M0 -41q14 2 13 16', f, 4) : '') + (o.plus || ''));
  };
  const field = `<rect width="160" height="120" fill="#a9e3ff"/><path d="M0 88q50 -14 90 -4t70 -4v40H0z" fill="#8fd86f"/>`;
  const cloud = (x, y, f = '#fff') => `<g fill="${f}"><circle cx="${x}" cy="${y}" r="10"/><circle cx="${x + 13}" cy="${y - 5}" r="12"/><circle cx="${x + 27}" cy="${y}" r="10"/><rect x="${x}" y="${y - 2}" width="27" height="12"/></g>`;
  const sun = `<circle cx="136" cy="22" r="12" fill="#ffd23f" ${L}/>`;
  const day = field + cloud(14, 24) + sun;
  const tent = `<rect width="160" height="120" fill="#ffe9b8"/>${[0, 1, 2, 3].map(i => `<path d="M${i * 40} 0h20v92h-20z" fill="#ffc2b0"/>`).join('')}<path d="M0 90h160v30H0z" fill="#e8b36f"/><ellipse cx="80" cy="107" rx="68" ry="10" fill="#f7d49a"/>`;
  const room = `<rect width="160" height="120" fill="#ffe1ee"/><path d="M0 92h160v28H0z" fill="#d9a066"/><path d="M0 92h160" ${L}/>`;
  const rain = `<rect width="160" height="120" fill="#90a8c2"/><path d="M0 90q80 -12 160 0v30H0z" fill="#6fae66"/>` + cloud(10, 18, '#5d6c85') + cloud(62, 14, '#5d6c85') + cloud(114, 18, '#5d6c85') + Array.from({ length: 22 }, (_, i) => `<path d="M${(i * 37) % 156 + 4} ${34 + (i * 23) % 66}l-3 9" stroke="#e2f4ff" stroke-width="2.600" stroke-linecap="round"/>`).join('');
  const balloon = (x, y, a, b, s = 1) => `<path d="M${x} ${y + 15 * s}Q${x + 5} ${(y + b) / 2 + 8} ${a} ${b}" fill="none" stroke="${K}" stroke-width="1.800"/><ellipse cx="${x}" cy="${y}" rx="${13 * s}" ry="${15 * s}" fill="#ff4d5e" ${L}/><ellipse cx="${x - 4 * s}" cy="${y - 5 * s}" rx="3" ry="5" fill="#fff" opacity=".7"/>`;
  const tree = (x, s = 1) => at(x, 106, s, `<path d="M-6 0L-4 -44H4L6 0z" fill="#96603a" ${L}/><path d="M-26 -46a15 15 0 0 1 6 -26a21 21 0 0 1 40 0a15 15 0 0 1 6 26q-26 8 -52 0z" fill="#4fb558" ${L}/>`);
  const hat = (x, y, s = 1) => at(x, y, s, `<path d="M-9 0V-14H9V0z" fill="#e2403a" ${L}/><path d="M-9 -4H9" stroke="#ffd23f" stroke-width="4"/><path d="M-15 0H15" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`);
  const chair = x => at(x, 108, 1, `<path d="M-20 0V-28M20 0V-28M-20 -28V-62M20 -28V-62" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M-20 0V-28M20 0V-28M-20 -28V-62M20 -28V-62" stroke="#5cc8ff" stroke-width="3" stroke-linecap="round"/><rect x="-23" y="-34" width="46" height="8" rx="3" fill="#5cc8ff" ${L}/><rect x="-20" y="-60" width="40" height="10" rx="3" fill="#5cc8ff" ${L}/>`);
  const kite = (x, y) => `<path d="M${x} ${y - 16}L${x + 12} ${y}L${x} ${y + 16}L${x - 12} ${y}z" fill="#ffd23f" ${L}/><path d="M${x} ${y - 16}V${y + 16}M${x - 12} ${y}h24" stroke="#e2403a" stroke-width="2.400"/><path d="M${x} ${y + 16}q-6 6 0 10t-3 9" fill="none" stroke="#e2403a" stroke-width="3"/>`;
  const letter = (x, y, s = 1) => at(x, y, s, `<rect x="-12" y="-8" width="24" height="17" rx="2" fill="#fff" ${L}/><path d="M-12 -8L0 2L12 -8" fill="none" ${L}/><circle cy="3" r="3" fill="#ff4d5e"/>`);
  const flower = (x, y, s = 1) => at(x, y, s, `<path d="M0 0V-34" stroke="#3f9a48" stroke-width="5"/><path d="M0 -8q14 -12 16 0q-8 6 -16 0zM0 -14q-14 -12 -16 0q8 6 16 0z" fill="#58b85f" stroke="${K}" stroke-width="1.500"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-50" rx="7" ry="10" transform="rotate(${a} 0 -39)" fill="#ff7fae" ${L}/>`).join('')}<circle cy="-39" r="7" fill="#ffd23f" ${L}/>`);
  const mound = x => `<path d="M${x - 18} 108q18 -18 36 0z" fill="#96603a" ${L}/>`;
  const cake = (x, y, s = 1) => at(x, y, s, `<path d="M-17 0V-14q17 -12 34 0V0z" fill="#e6a157" ${L}/><path d="M-17 -12q17 -14 34 0q-4 8 -9 1q-4 8 -9 1q-4 7 -8 0q-5 6 -8 -2z" fill="#ff9fc4" ${L}/><circle cy="-22" r="4" fill="#e2403a" ${L}/>`);
  const mud = `<g fill="#6f4526"><circle cx="-9" cy="-52" r="5"/><circle cx="10" cy="-34" r="4"/><circle cx="-6" cy="-20" r="6"/><circle cx="8" cy="-10" r="5"/><circle cx="-13" cy="-36" r="3"/><circle cx="4" cy="-56" r="3.500"/></g>`;
  const splash = `<ellipse cx="80" cy="106" rx="50" ry="11" fill="#7d5030" ${L}/>`;
  const box = x => at(x, 108, 1, `<rect x="-20" y="-28" width="40" height="28" rx="3" fill="#c98a5a" ${L}/><path d="M-24 -28h48" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M-24 -28h48" stroke="#e6b06b" stroke-width="3" stroke-linecap="round"/>`);
  const mailbox = x => at(x, 108, 1, `<path d="M0 0V-28" stroke="${K}" stroke-width="8"/><path d="M-20 -28V-48a14 14 0 0 1 14 -14H20V-28z" fill="#ff5a5a" ${L}/><path d="M-13 -45H8" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`);
  const oven = (x, in_) => at(x, 108, 1, `<rect x="-26" y="-56" width="52" height="56" rx="5" fill="#b9c4d6" ${L}/><rect x="-19" y="-38" width="38" height="28" rx="4" fill="#ff9f3f" ${L}/><circle cx="-14" cy="-47" r="3" fill="${K}"/><circle cy="-47" r="3" fill="${K}"/><circle cx="14" cy="-47" r="3" fill="${K}"/>${in_ || ''}`);
  const cave = x => `<path d="M${x - 58} 110q0 -86 58 -86t58 86z" fill="#8b8794" ${L}/><path d="M${x - 40} 110q0 -62 40 -62t40 62z" fill="#4a4458"/>`;
  const table = x => at(x, 108, 1, `<path d="M-24 0V-24M24 0V-24" stroke="${K}" stroke-width="6"/><rect x="-32" y="-30" width="64" height="8" rx="3" fill="#c98a5a" ${L}/>`);
  const bow = [['#ff5a5a', 58], ['#ffd23f', 51], ['#58c43a', 44], ['#5c9bff', 37]].map(([f, r]) => `<path d="M${80 - r} 78a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${f}" stroke-width="7"/>`).join('');
  const tower = (x, n, s = 1) => at(x, 108, s, Array.from({ length: n }, (_, i) => `<rect x="${i % 2 ? -8 : -10}" y="${-16 * (i + 1)}" width="18" height="16" rx="2" fill="${['#ff7f8f', '#ffd23f', '#5cc8ff', '#7ed957'][i % 4]}" ${L}/>`).join(''));
  const cream = (x, y, s = 1) => at(x, y, s, `<rect x="-3" y="0" width="6" height="18" rx="3" fill="#e6b06b" ${L}/><path d="M-12 2V-20a12 12 0 0 1 24 0V2z" fill="#ff9fc4" ${L}/><path d="M-5 -18V-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`);
  const S = h => `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">${h}</svg>`;
  const hold = A('voi', 104, 'vui', { trunk: 'M0 -41q-18 2 -18 -16' });

  // ---- truyện: mỗi dòng [câu kể, tranh]. la = tranh lạc cùng nhân vật nhưng ở truyện khác
  const T4 = {
    mu: { ten: 'Voi tìm mũ', t: [
      ['Voi đội mũ đỏ, tập xiếc trong lều.', tent + A('voi', 80, 'vui', { arm: 'up', plus: hat(0, -57) }) + `<circle cx="26" cy="96" r="12" fill="#ffd23f" ${L}/><path d="M15 96h22" stroke="#e2403a" stroke-width="4"/>`],
      ['Ngủ dậy, Voi không thấy mũ đâu.', room + `<rect x="8" y="80" width="54" height="20" rx="6" fill="#8f9bff" ${L}/><rect x="8" y="72" width="18" height="12" rx="5" fill="#fff" ${L}/>` + A('voi', 104, 'buon') + `<text x="138" y="42" font-size="28" font-weight="900" fill="#e2403a">?</text>`],
      ['Khỉ tìm thấy mũ ở dưới ghế.', room + chair(104) + hat(104, 107, .9) + A('khi', 48, 'vui', { arm: 'one' })],
      ['Voi cảm ơn Khỉ và đội mũ lên.', room + A('voi', 52, 'vui', { plus: hat(0, -57) }) + A('khi', 112, 'vui') + `<path d="M82 34c-5 -8 -16 -2 -9 6l9 9 9 -9c7 -8 -4 -14 -9 -6z" fill="#ff4d5e" ${L}/>`]],
      ai: ['Ai tìm thấy chiếc mũ?', 2, 'khi', 'voi', 'meo'], dau: ['Chiếc mũ ở đâu?', 2, 'ghe', 'cay', 'hop'] },
    mua: { ten: 'Mèo và Gấu gặp mưa', t: [
      ['Mèo và Gấu ra đồng cỏ chơi bóng.', day + A('meo', 40, 'vui', { arm: 'one' }) + A('gau', 122, 'vui') + `<circle cx="82" cy="70" r="11" fill="#ff7f8f" ${L}/><path d="M72 66q10 8 20 0" fill="none" stroke="#fff" stroke-width="3"/>`],
      ['Bỗng nhiên, trời đổ mưa to.', rain + A('meo', 50, 'ngac', { arm: 'up' }) + A('gau', 108, 'ngac', { arm: 'up' })],
      ['Hai bạn chạy vào hang trú mưa.', rain + cave(80) + A('meo', 62, 'vui', { s: .78 }) + A('gau', 98, 'vui', { s: .78 })],
      ['Mưa tạnh, cầu vồng hiện ra.', field + bow + A('meo', 44, 'vui', { arm: 'up', s: .9 }) + A('gau', 116, 'vui', { arm: 'up', s: .9 })]],
      ai: ['Ai đi chơi cùng Mèo?', 0, 'gau', 'tho', 'voi'], dau: ['Hai bạn trú mưa ở đâu?', 2, 'hang', 'hop', 'ghe'] },
    dieu: { ten: 'Thỏ thả diều', t: [
      ['Một mình Thỏ thả diều.', day + `<path d="M61 72Q80 70 96 38" fill="none" stroke="${K}" stroke-width="1.500"/>` + kite(96, 24) + A('tho', 38, 'vui', { arm: 'one' })],
      ['Diều bị mắc trên cây.', field + cloud(10, 22) + tree(108, 1.3) + kite(114, 30) + A('tho', 36, 'buon')],
      ['Khỉ trèo lên cây gỡ diều.', field + cloud(10, 22) + tree(104, 1.3) + kite(134, 26) + A('khi', 104, 'vui', { y: 72, arm: 'one', s: .85 }) + A('tho', 34, 'ngac', { arm: 'up' })],
      ['Thỏ và Khỉ cùng nhau thả diều.', day + `<path d="M58 72Q76 60 84 38" fill="none" stroke="${K}" stroke-width="1.500"/>` + kite(84, 24) + A('tho', 36, 'vui', { arm: 'one' }) + A('khi', 122, 'vui', { arm: 'up' })]],
      ai: ['Ai gỡ diều xuống?', 2, 'khi', 'tho', 'gau'], dau: ['Diều bị mắc ở đâu?', 1, 'cay', 'hang', 'thu'] },
    thu: { ten: 'Lá thư của Gấu', t: [
      ['Gấu ngồi viết một lá thư.', room + A('gau', 76, 'vui', { y: 94 }) + table(80) + `<rect x="66" y="66" width="28" height="13" fill="#fff" ${L}/><path d="M71 71h14M71 75h9" stroke="#5c9bff" stroke-width="2"/><path d="M98 78L110 58" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M98 78L110 58" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>`],
      ['Gấu bỏ thư vào hòm thư.', day + mailbox(110) + A('gau', 50, 'vui', { arm: 'one' }) + letter(84, 66)],
      ['Chim mang thư bay đến nhà Thỏ.', day + at(118, 108, 1, `<rect x="-24" y="-38" width="48" height="38" fill="#fff1c9" ${L}/><path d="M-30 -36L0 -64L30 -36z" fill="#ff7f8f" ${L}/><rect x="-8" y="-24" width="16" height="24" fill="#96603a" ${L}/>`) + at(48, 48, 1.2, `<ellipse rx="16" ry="11" fill="#5c9bff" ${L}/><path d="M-4 -4q-4 -20 -18 -18q2 14 12 20z" fill="#9cc4ff" ${L}/><circle cx="8" cy="-3" r="2.200" fill="${K}"/><path d="M15 -3l10 3 -10 4z" fill="#ffb300" ${L}/>`) + letter(82, 56)],
      ['Thỏ đọc thư và cười thật tươi.', room + A('tho', 80, 'vui', { s: 1.1 }) + `<rect x="64" y="76" width="32" height="21" rx="2" fill="#fff" ${L}/><path d="M80 91c-4 -6 -11 -2 -6 3l6 0 6 0c5 -5 -2 -9 -6 -3z" fill="#ff4d5e"/><path d="M69 81h22" stroke="#5c9bff" stroke-width="2"/>`]],
      ai: ['Gấu gửi thư cho ai?', 3, 'tho', 'voi', 'meo'], dau: ['Gấu bỏ thư vào đâu?', 1, 'thu', 'hop', 'ghe'] },
  };
  const T3 = {
    bong: { ten: 'Bóng bay của Gấu', la: ['thu', 1], t: [
      ['Gấu cầm một quả bóng bay đỏ.', day + balloon(92, 34, 83, 72) + A('gau', 60, 'vui', { arm: 'one' })],
      ['Gió thổi bóng bay lên trời.', field + cloud(4, 26) + balloon(122, 24, 116, 60) + `<path d="M62 30h28q8 0 6 -8M70 42h30M58 54h24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + A('gau', 50, 'buon', { arm: 'up' })],
      ['Voi dùng vòi lấy bóng cho Gấu.', day + balloon(84, 28, 86, 51) + hold + A('gau', 42, 'vui', { arm: 'up' })]] },
    hoa: { ten: 'Thỏ trồng hoa', la: ['dieu', 1], t: [
      ['Thỏ gieo một hạt giống.', day + mound(110) + `<ellipse cx="96" cy="78" rx="4" ry="6" fill="#ffd23f" ${L}/><path d="M97 88v8" stroke="${K}" stroke-width="2" stroke-dasharray="3 3"/>` + A('tho', 62, 'vui', { arm: 'one' })],
      ['Thỏ tưới nước, mầm cây mọc lên.', day + mound(116) + `<path d="M116 100V86M116 88q10 -10 12 0q-6 5 -12 0q-10 -10 -12 0q6 5 12 0" fill="#58b85f" ${L}/>` + A('tho', 48, 'vui', { arm: 'one' }) + `<path d="M70 62h20v16h-20zM90 72l12 -10M70 64q-10 6 0 12" fill="#5c9bff" ${L}/><path d="M106 66l3 7M112 68l3 7M101 70l2 7" stroke="#2f8fe0" stroke-width="3" stroke-linecap="round"/>`],
      ['Cây nở một bông hoa thật to.', day + mound(112) + flower(112, 102, 1.35) + A('tho', 48, 'vui', { arm: 'up' })]] },
    bun: { ten: 'Mèo nghịch bùn', la: ['mua', 2], t: [
      ['Mèo chạy đến vũng bùn để nghịch.', day + `<ellipse cx="116" cy="106" rx="36" ry="9" fill="#7d5030" ${L}/>` + A('meo', 46, 'vui', { arm: 'up' }) + `<path d="M8 70h12M4 82h14M10 94h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
      ['Người Mèo dính đầy bùn.', day + splash + A('meo', 80, 'ngac', { arm: 'up', plus: mud })],
      ['Mèo đi tắm cho sạch bùn.', `<rect width="160" height="120" fill="#c9f0ff"/><path d="M0 100h160v20H0z" fill="#8ccfe6"/>` + A('meo', 80, 'vui', { y: 96, arm: 'up', plus: mud }) + `<path d="M36 74h88q0 36 -20 36H56q-20 0 -20 -36z" fill="#fff" ${L}/>` + [[46, 72, 8], [60, 68, 10], [78, 72, 8], [96, 68, 10], [112, 72, 8], [34, 40, 6], [126, 34, 7], [118, 52, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#6db9d9" stroke-width="2"/>`).join('')]] },
    banh: { ten: 'Khỉ làm bánh', la: ['dieu', 2], t: [
      ['Khỉ trộn bột làm bánh.', room + A('khi', 72, 'vui', { y: 92 }) + table(80) + `<path d="M62 60h36q-2 18 -18 18t-18 -18z" fill="#5cc8ff" ${L}/><ellipse cx="80" cy="60" rx="18" ry="4" fill="#fff6d8" ${L}/><path d="M86 60L100 40" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`],
      ['Khỉ nướng bánh trong lò.', room + oven(108, cake(0, -13, .75)) + A('khi', 48, 'vui', { arm: 'one' })],
      ['Bánh chín, Khỉ mời Voi ăn.', room + A('khi', 32, 'vui') + A('voi', 128, 'vui') + table(80) + cake(80, 78, 1.1)]] },
  };
  const PLACE = { ghe: ['dưới ghế', room + chair(80)], cay: ['trên cây', day + tree(80, 1.35)], hop: ['trong hộp', room + at(80, -76, 1.7, box(0))], hang: ['trong hang', field + cave(80)], thu: ['hòm thư', day + mailbox(80)] };
  const sleepy = k => room + A(k, 80, 'ngu') + `<text x="104" y="48" font-size="22" font-weight="900" fill="#5c6cff">z</text><text x="118" y="34" font-size="30" font-weight="900" fill="#5c6cff">Z</text>`;
  const hungry = k => room + A(k, 56, 'buon') + `<path d="M84 20h64v46H102l-12 12 2 -12h-8z" fill="#fff" ${L}/>` + cake(117, 58, 1.2);
  const WHY = [
    { id: 'mua', s: T4.mua, n: 3, q: 'Vì sao hai bạn chạy vào hang?', a: 'Vì trời mưa to.', who: 'meo' }, { id: 'bun', s: T3.bun, n: 3, q: 'Vì sao Mèo đi tắm?', a: 'Vì người dính bùn.', who: 'meo' },
    { id: 'dieu', s: T4.dieu, n: 3, q: 'Vì sao Khỉ trèo lên cây?', a: 'Vì diều bị mắc.', who: 'khi' }, { id: 'mu', s: T4.mu, n: 2, q: 'Vì sao Voi buồn?', a: 'Vì mất chiếc mũ.', who: 'voi' },
  ];
  const HUNGRY = 'Vì đói bụng.', SLEEPY = 'Vì buồn ngủ.';
  const NEXT = [
    { id: 'thap', t: [['Khỉ xếp một cái tháp cao.', room + tower(108, 5) + A('khi', 58, 'vui', { arm: 'one' })], ['Voi chạy nhanh, đụng mạnh vào tháp.', room + tower(116, 5) + A('voi', 78, 'ngac') + `<path d="M14 70h22M8 84h26M14 98h22" stroke="#8f7fb0" stroke-width="4" stroke-linecap="round"/><path d="M100 60l8 -8M98 70l-2 -14" stroke="#e2403a" stroke-width="4" stroke-linecap="round"/>`]], why: 'Tháp cao bị đụng mạnh thì sẽ đổ.', no: 'Voi đụng mạnh thế, tháp không đứng vững được.',
      o: [['Tháp đổ.', room + [[30, 100, 10], [58, 104, -14], [84, 96, 30], [110, 103, 8], [134, 100, -24]].map(([x, y, r], i) => `<rect x="-11" y="-10" width="22" height="19" rx="2" transform="translate(${x} ${y}) rotate(${r})" fill="${['#ff7f8f', '#ffd23f', '#5cc8ff', '#7ed957', '#ff7f8f'][i]}" ${L}/>`).join('')], ['Tháp cao thêm.', room + tower(80, 7, .95)], ['Tháp đứng yên.', room + tower(80, 4)]] },
    { id: 'kem', t: [['Trời nắng nóng quá.', `<rect width="160" height="120" fill="#ffe08a"/><path d="M0 92h160v28H0z" fill="#f2c063"/><circle cx="80" cy="50" r="24" fill="#ff9f1f" ${L}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M80 18V6" transform="rotate(${a} 80 50)" stroke="#ff7a1f" stroke-width="6" stroke-linecap="round"/>`).join('')}`], ['Thỏ để quên que kem ngoài nắng.', day + table(108) + cream(108, 60) + A('tho', 44, 'vui')]], why: 'Kem gặp nóng thì chảy ra.', no: 'Trời nóng thì kem không to thêm, cũng không đóng băng.',
      o: [['Kem chảy ra.', day + table(80) + `<path d="M44 79q2 -12 20 -10q16 -14 30 0q20 -2 22 10z" fill="#ff9fc4" ${L}/><path d="M56 80v14M98 80v20" stroke="#ff9fc4" stroke-width="7" stroke-linecap="round"/><rect x="66" y="60" width="34" height="6" rx="3" transform="rotate(-14 80 62)" fill="#e6b06b" ${L}/>`], ['Kem to thêm.', day + table(80) + cream(80, 54, 1.45)], ['Kem đóng băng.', day + table(80) + `<rect x="54" y="26" width="52" height="52" rx="6" fill="#d8f5ff" ${L}/>` + cream(80, 56, .95) + `<path d="M60 36l10 -6M94 72l8 -8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`]] },
    { id: 'bong', t: [['Gấu thổi bóng bay to, thật to.', room + A('gau', 44, 'ngac') + `<ellipse cx="98" cy="68" rx="32" ry="28" fill="#ff4d5e" ${L}/><path d="M66 68l-10 3" ${L}/>`], ['Bóng căng lắm rồi, Gấu vẫn thổi.', room + A('gau', 34, 'ngac', { s: .9 }) + `<ellipse cx="102" cy="60" rx="50" ry="46" fill="#ff4d5e" ${L}/><path d="M53 68l-8 5" ${L}/><path d="M78 34q8 -8 18 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`]], why: 'Bóng căng quá thì sẽ nổ.', no: 'Gấu vẫn thổi, mà vỏ bóng chỉ căng được thế thôi.',
      o: [['Bóng nổ.', room + `<path d="M80 14l9 22 22 -14 -8 24 28 4 -24 14 14 22 -25 -7 -5 25 -14 -21 -21 14 4 -26 -28 -3 23 -15 -14 -21 25 6z" fill="#ffd23f" ${L}/><g fill="#ff4d5e" ${L}><path d="M66 50l14 4 -6 12z"/><path d="M90 48l12 8 -13 6z"/><path d="M76 74l14 -2 -4 12z"/></g>`], ['Bóng nhỏ xíu lại.', room + A('gau', 54, 'vui') + `<ellipse cx="80" cy="70" rx="9" ry="8" fill="#ff4d5e" ${L}/>`], ['Bóng to hơn cả ngôi nhà.', day + `<ellipse cx="98" cy="58" rx="52" ry="50" fill="#ff4d5e" ${L}/><path d="M74 28q10 -10 22 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>` + at(30, 110, .8, `<rect x="-20" y="-30" width="40" height="30" fill="#fff1c9" ${L}/><path d="M-27 -29L0 -54L27 -29z" fill="#5c9bff" ${L}/><rect x="-7" y="-19" width="14" height="19" fill="#96603a" ${L}/>`)]] },
  ];
  const night = `<rect width="160" height="120" fill="#38376f"/><path d="M0 94h160v26H0z" fill="#5b4a7a"/><path d="M120 6L104 36h14L106 62L138 28H122L134 6z" fill="#ffd23f" ${L}/>`;
  const FEEL = [
    { id: 'kem', lv: 1, k: 'gau', m: 'buon', no: ['vui', 'so'], t: [['Gấu lỡ làm rơi cây kem ngon.', day + A('gau', 58, 'q') + `<path d="M92 107q16 -12 34 0z" fill="#ff9fc4" ${L}/>` + at(112, 98, 1, `<path d="M-8 -4L10 -22L14 0z" fill="#e6b06b" ${L}/>`)]] },
    { id: 'votay', lv: 1, k: 'khi', m: 'vui', no: ['buon', 'gian'], t: [['Khỉ múa đẹp, các bạn vỗ tay khen.', tent + A('khi', 80, 'q', { arm: 'up' }) + `<text x="16" y="60" font-size="26">👏</text><text x="118" y="60" font-size="26">👏</text><text x="26" y="112" font-size="22">👏</text><text x="112" y="112" font-size="22">👏</text>`]] },
    { id: 'sam', k: 'tho', m: 'so', no: ['vui', 'gian'], t: [['Đêm tối, sấm nổ rất to.', night], ['Thỏ run run, trốn trong chăn.', night + A('tho', 62, 'q') + `<path d="M30 112q2 -32 32 -32t32 32z" fill="#ff9f6b" ${L}/><path d="M26 74l-6 6 6 6M98 74l6 6 -6 6" fill="none" stroke="#fff" stroke-width="3"/>`]] },
    { id: 'but', k: 'meo', m: 'gian', no: ['vui', 'so'], t: [['Khỉ giật mất bút vẽ của Mèo.', room + A('meo', 46, 'q') + A('khi', 114, 'vui', { arm: 'up' }) + `<path d="M86 78L96 60" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M86 78L96 60" stroke="#5cc8ff" stroke-width="4" stroke-linecap="round"/>`], ['Mèo giậm chân và hét lên.', room + A('meo', 80, 'q', { arm: 'up' }) + `<path d="M52 104l-10 6M108 104l10 6M50 94h-12M110 94h12" stroke="#e2403a" stroke-width="4" stroke-linecap="round"/><path d="M112 40l12 -8M114 50h14M46 40l-12 -8M44 50h-14" stroke="#e2403a" stroke-width="4" stroke-linecap="round"/>`]] },
  ];
  const MOOD = { vui: ['vui', 'Vui là khi gặp chuyện mình thích.', 'đang vui.'], buon: ['buồn', 'Buồn là khi mất thứ mình thích.', 'đang buồn.'], so: ['sợ', 'Sợ là khi thấy có gì nguy hiểm.', 'đang sợ.'], gian: ['giận', 'Giận là khi bị ai làm mình bực.', 'đang giận.'] };
  // chỗ đứng trên sân khấu: câu có, câu không, độ cao chân, hình sau, hình trước
  const SPOT = {
    buc: ['đứng trên bục đỏ.', 'không đứng trên bục đỏ.', 92, `<path d="M18 288L34 200H146L162 288z" fill="#e2403a" ${L}/><ellipse cx="90" cy="200" rx="58" ry="12" fill="#ff8a8a" ${L}/><path d="M30 226h120" stroke="#ffd23f" stroke-width="9"/>`, ''],
    hop: ['ngồi trong hộp.', 'không ngồi trong hộp.', 44, `<path d="M20 196h140v20H20z" fill="#7a4d2c" ${L}/>`, `<rect x="20" y="208" width="140" height="80" rx="6" fill="#d9a066" ${L}/><path d="M20 236h140" stroke="#b67a42" stroke-width="5"/><path d="M90 222l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#ffd23f" ${L}/>`],
    cay: ['đứng dưới gốc cây.', 'không đứng dưới gốc cây.', 8, `<path d="M72 288L78 90H104L112 288z" fill="#96603a" ${L}/><path d="M22 116a34 34 0 0 1 6 -62a62 50 0 0 1 124 0a34 34 0 0 1 6 62q-68 20 -136 0z" fill="#4fb558" ${L}/><circle cx="54" cy="70" r="8" fill="#ff5a5a" ${L}/><circle cx="122" cy="82" r="8" fill="#ff5a5a" ${L}/><circle cx="94" cy="44" r="8" fill="#ff5a5a" ${L}/>`, ''],
  };
  const P = {
    watch: 'Mở màn! Con xem và nghe truyện nhé.', put: 'Con xếp tranh theo đúng thứ tự nhé.', later: 'Việc này xảy ra sau.', start: 'Truyện bắt đầu bằng việc khác.', prev: 'Ngay trước đó là:', then: 'Rồi đến chuyện gì nhỉ?',
    self: 'Con tự đoán truyện và xếp ba tranh nhé.', extra: 'Có một tranh lạc, con đừng dùng.', other: 'Tranh này ở truyện khác.', odd: 'Ba tranh cùng một truyện, một tranh đi lạc. Tranh nào lạc?', same: 'Tranh này không lạc.', pair: 'Hai tranh này cùng một truyện.',
    notIn: 'không có trong truyện này.', isIn: 'có trong truyện, nhưng làm việc khác.', noPlace: 'Truyện không kể chỗ đó.', noWhy: 'Truyện không kể như vậy.', notWhy: 'Chuyện đó có thật, nhưng không phải lý do.', hear: 'Mình nghe lại chỗ này nhé.', guess: 'Con đoán xem, tiếp theo là gì?',
    feel: 'đang thấy thế nào?', stage: 'Con nghe rồi đưa các bạn vào đúng chỗ nhé.', miss: 'chưa vào chỗ.', spare: 'không có trong lời kể.', badSpot: 'chưa đứng đúng chỗ.', rest: 'ở chỗ còn lại.', sure: 'Con đặt bạn biết chắc chỗ trước.', cut: 'Bỏ chỗ không đúng đi, chỉ còn một chỗ.', good: 'Sân khấu đúng như lời kể rồi.',
  };

  const CSS = `
.q_ke3 .K3-ear{bottom:auto;top:210px}
.KE-st{position:relative;width:432px;height:324px;border:9px solid #ffc53a;outline:5px solid ${K};border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 12px 0 5px rgba(43,33,64,.35)}
.KE-st svg,.KE-c svg,.K3-slot i svg{width:100%;height:100%;display:block}
.KE-st>b{position:absolute;top:0;bottom:0;width:52%;background:repeating-linear-gradient(90deg,#d92f45 0 22px,#b81f38 22px 38px);transition:transform .55s;z-index:2}
.KE-st>b:first-of-type{left:0;border-right:4px solid ${K}}.KE-st>b:last-of-type{right:0;border-left:4px solid ${K}}
.KE-st.open>b:first-of-type{transform:translateX(-94%)}.KE-st.open>b:last-of-type{transform:translateX(94%)}
.KE-st>em{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;font-size:130px;font-style:normal;transition:opacity .3s}
.KE-st.open>em{opacity:0}
.q_ke3 .K3-card.KE-c{width:232px;min-width:0;height:188px;padding:0;overflow:hidden;font-size:32px;gap:0}
.q_ke3 .K3-card.KE-c.cap svg{height:138px}.KE-c.cap span{line-height:44px}
.q_ke3 .K3-card.KE-o{width:184px;height:142px}
.q_ke3 .K3-slot i{overflow:hidden}
.q_ke3 .K3-card.KE-a svg{width:150px;height:140px}
.KE-g{display:grid;grid-template-columns:repeat(2,288px);gap:26px;margin-right:110px}
.KE-g .KE-c{width:288px;height:220px;border:6px solid ${K};border-radius:26px;overflow:hidden;background:#fff}
.KE-set{display:flex;gap:12px;padding:0 14px;border:9px solid #ffc53a;outline:5px solid ${K};border-radius:24px;background:linear-gradient(#ffe9b8 0 82%,#e8b36f 82%);margin-right:110px}
.KE-sp{position:relative;width:180px;height:304px;border-radius:20px}
.KE-sp.over,.KE-sp.can{background:rgba(255,255,255,.75)}
.KE-sp>svg{position:absolute;left:0;top:0;width:180px;height:304px;pointer-events:none}
.KE-sp>svg.ft{z-index:3}
.KE-p{width:118px;height:148px;position:relative;z-index:2;border-radius:24px}
.KE-p svg{width:100%;height:100%;overflow:visible}
.KE-p.sel{background:#ffe680}
.KE-sp .KE-p{position:absolute;left:31px;bottom:var(--b)}
.KE-tray{display:flex;gap:20px;min-height:152px;min-width:430px;justify-content:center;background:rgba(255,250,240,.9);border:6px solid ${K};border-radius:30px;padding:0 20px;margin-right:110px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#4b3a8c"/>${Array.from({ length: 13 }, (_, i) => `<path d="M640 -160L${i * 107 - 54} 660h${i % 2 ? 0 : 107}z" fill="#6a52b3"/>`).join('')}<path d="M0 640h1280v160H0z" fill="#f0b96b"/><ellipse cx="640" cy="760" rx="600" ry="100" fill="#ffd694"/><path d="M0 610h1280v44H0z" fill="#e2403a" stroke="${K}" stroke-width="5"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${40 + i * 80}" cy="632" r="10" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`).join('')}<path d="M0 66Q320 130 640 70T1280 66" fill="none" stroke="${K}" stroke-width="4"/>${Array.from({ length: 16 }, (_, i) => { const x = 20 + i * 80, y = x < 640 ? 66 + 34 * Math.sin(x / 640 * Math.PI) : 68; return `<path d="M${x} ${y}h40l-20 36z" fill="${['#ff7f8f', '#ffd23f', '#5cc8ff', '#7ed957'][i % 4]}" stroke="${K}" stroke-width="3"/>`; }).join('')}</svg>`;

  const face = (k, m) => `<svg viewBox="${k === 'tho' ? '-31 -84 62 62' : '-31 -72 62 54'}">${A(k, 0, m, { y: 1 })}</svg>`;
  const pup = (k, mood = 'vui') => `<svg viewBox="-36 -84 72 88">${A(k, 0, mood, { y: 1 })}</svg>`;
  const take = (l, n) => G.shuffle(l).slice(0, n);

  function rounds(c, lv) {
    const theatre = () => {
      const el = G.el('div', 'KE-st', '<div style="height:100%"></div><b></b><b></b><em>❓</em>'), v = el.firstChild;
      const show = async (h, text) => { v.innerHTML = S(h); el.classList.add('open'); await c.say(text); };
      return { el, show, set: h => { v.innerHTML = S(h); el.classList.add('open'); }, close: async () => { el.classList.remove('open'); await c.nap(450); }, tell: async t => { for (const [s, h] of t) { await show(h, s); await c.nap(250); } } };
    };
    // xếp tranh; mức 3 không kể trước, có một tranh lạc
    const orderQ = (id, s) => () => {
      const th = theatre(), self = lv === 3, n = s.t.length, ex = self && T4[s.la[0]].t[s.la[1]];
      const items = s.t.map((x, i) => ({ x, pos: i, cls: 'KE-c KE-o', html: S(x[1]) })); if (ex) items.push({ x: ex, cls: 'KE-c KE-o', html: S(ex[1]) });
      return c.order({
        key: (self ? 'tuxep-' : 'xep-') + id, label: `Xếp ${n} tranh: ${s.ten}`, scene: th.el, slots: s.t.map(() => ''), slotSize: [172, 129], items,
        ask: async () => { if (self) return c.say([P.self, P.extra]); await c.say(P.watch); await th.tell(s.t); await th.close(); await c.say(P.put); },
        explain: async (it, pos) => {
          await th.show(it.x[1], it.x[0]); await c.say(it.pos == null ? P.other : P.later);
          if (pos) { await c.say(P.prev); await th.show(s.t[pos - 1][1], s.t[pos - 1][0]); await c.say(P.then); } else await c.say(P.start);
          await th.close();
        },
        brief: async (it, pos) => { await th.show(s.t[pos][1], s.t[pos][0]); await th.close(); },
        placed: self ? (it, k) => c.say(s.t[k][0]) : null,
        after: self ? null : async () => { await th.tell(s.t); },
      });
    };
    // hỏi về truyện vừa nghe: ai, ở đâu
    const askQ = (id, s, kind) => () => {
      const th = theatre(), [q, i, ...o] = s[kind], ai = kind === 'ai', inStory = k => id === 'mu' ? k === 'voi' : id === 'dieu' && k === 'tho';
      const again = async () => { await th.show(s.t[i][1], s.t[i][0]); await c.nap(200); await th.close(); };
      return c.choice({
        key: kind + '-' + id, label: q, scene: th.el,
        options: o.map((k, j) => ({ k, ok: !j, cls: 'KE-c cap' + (ai ? ' KE-a' : ''), html: (ai ? pup(k) : S(PLACE[k][1])) + `<span>${ai ? NAME[k] : PLACE[k][0]}</span>` })),
        ask: async replay => { if (replay) { await th.tell(s.t); await th.close(); } await c.say(q); },
        explain: async x => { await c.say(ai ? [NAME[x.k], inStory(x.k) ? P.isIn : P.notIn] : P.noPlace); await c.say(P.hear); await again(); await c.say(q); },
        brief: again, after: again,
      });
    };
    const readCards = async () => { for (const e of c.main.querySelectorAll('.K3-card')) await c.lit(e, e._o.s); };
    const whyQ = w => () => {
      const th = theatre(), t = w.s.t, t2 = t.slice(0, w.n);
      return c.choice({
        key: 'visao-' + w.id, label: w.q, scene: th.el,
        options: [[w.a, t[1][1]], [HUNGRY, hungry(w.who)], w.id === 'bun' ? [SLEEPY, sleepy(w.who)] : [...t[0], 1]].map(([s, h, real], j) => ({ s, real, ok: !j, cls: 'KE-c', html: S(h) })),
        ask: async () => { await c.say(P.watch); await th.tell(t2); await th.close(); await c.say(w.q); await readCards(); },
        explain: async (o, el) => { await c.lit(el, o.real ? P.notWhy : P.noWhy); await c.say(P.hear); await th.tell(t2.slice(1)); await th.close(); await c.say(w.q); },
        brief: () => th.show(t[1][1], t[1][0]), after: () => th.show(t[1][1], w.a),
      });
    };
    const nextQ = w => () => {
      const th = theatre();
      return c.choice({
        key: 'tiep-' + w.id, label: 'Đoán chuyện tiếp theo: ' + w.o[0][0], scene: th.el, options: w.o.map(([s, h], j) => ({ s, h, ok: !j, cls: 'KE-c', html: S(h) })),
        ask: async () => { await c.say(P.watch); await th.tell(w.t); await c.say(P.guess); await readCards(); },
        explain: async (o, el) => { await c.lit(el, o.s); await c.say(w.no); await c.say(P.hear); await th.tell(w.t); },
        brief: () => c.say(w.why), after: () => th.show(w.o[0][1], w.why),
      });
    };
    const feelQ = f => () => {
      const th = theatre(); th.set(f.t[0][1]);
      return c.choice({
        key: 'camxuc-' + f.id, label: `${NAME[f.k]} thấy thế nào? (${MOOD[f.m][0]})`, scene: th.el,
        options: [f.m, ...f.no].slice(0, lv === 1 ? 2 : 3).map((m, j) => ({ m, ok: !j, cls: 'KE-c cap KE-a', html: face(f.k, m) + `<span>${MOOD[m][0]}</span>` })),
        ask: async () => { await th.tell(f.t); await c.say([NAME[f.k], P.feel]); },
        explain: async (o, el) => { await c.lit(el, MOOD[o.m][1]); await c.say(P.hear); await th.tell(f.t); await c.say([NAME[f.k], P.feel]); },
        brief: () => c.say(MOOD[f.m][1]), after: () => c.say([NAME[f.k], MOOD[f.m][2]]),
      });
    };
    const oddQ = (id, s) => () => {
      const ex = T4[s.la[0]].t[s.la[1]], box = G.el('div', 'KE-g');
      const T = G.shuffle([...s.t, ex]).map(x => { const el = G.el('button', 'KE-c', S(x[1])); box.appendChild(el); return { el, x, ok: x === ex }; });
      return c.tap({
        key: 'lac-' + id, label: `Tìm tranh lạc: ${s.ten}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)),
        ask: () => c.say(P.odd),
        explain: async t => { await c.lit(t.el, t.x[0]); await c.say(P.same); const y = T.find(z => !z.ok && z !== t); await c.lit([t.el, y.el], y.x[0]); await c.say(P.pair); },
        brief: t => c.lit(t.el, P.same),
        after: async () => { const t = T.find(y => y.ok); await c.lit(t.el, t.x[0]); await c.say(P.other); },
      });
    };
    // dựng sân khấu theo lời kể: n bạn có trong câu; mức 3 phải suy luận chỗ của hai bạn
    const stageQ = n => () => {
      const who = take(Object.keys(NAME), 3), sp = take(Object.keys(SPOT), 3), want = who.slice(0, n).map((k, i) => [k, sp[i]]), hard = n === 3;
      const say = hard ? [[NAME[who[1]], SPOT[sp[2]][1]], [NAME[who[0]], SPOT[sp[0]][0]], [NAME[who[2]], P.rest]] : want.map(([k, s]) => [NAME[k], SPOT[s][0]]);
      let sel = null, tray; const pups = {}, spots = {};
      const mark = p => { sel = p; Object.values(pups).forEach(e => e.classList.toggle('sel', e === p)); Object.values(spots).forEach(e => e.classList.toggle('can', !!p)); };
      const put = (p, t) => { const old = t !== tray && t.querySelector('.KE-p'); if (old && old !== p) tray.appendChild(old); t.appendChild(p); mark(null); };
      const reset = () => { who.forEach(k => tray.appendChild(pups[k])); mark(null); };
      const where = k => Object.keys(spots).find(s => spots[s].contains(pups[k]));
      const tell = async () => { for (const s of say) await c.say(s); };
      return c.make({
        key: `sankhau-${n}`, label: ['', 'Nghe một câu, đặt một bạn đúng chỗ', 'Nghe hai câu, đặt hai bạn đúng chỗ', 'Suy luận chỗ đứng của ba bạn'][n],
        build(host, api) {
          const set = G.el('div', 'KE-set'); tray = G.el('div', 'KE-tray'); host.append(set, tray);
          G.shuffle(sp).forEach(s => { const [, , b, back, front] = SPOT[s], e = spots[s] = G.el('div', 'KE-sp', `<svg viewBox="0 0 180 304">${back}</svg>${front ? `<svg class="ft" viewBox="0 0 180 304">${front}</svg>` : ''}`); e.style.setProperty('--b', b + 'px'); set.appendChild(e); api.on(e, () => { if (sel) put(sel, e); }); });
          G.shuffle(who).forEach(k => {
            const p = pups[k] = G.el('div', 'KE-p', pup(k)); tray.appendChild(p);
            api.drag(p, { targets: () => [...Object.values(spots), tray], drop: t => t && put(p, t), tap: () => { const home = p.parentNode; if (home === tray) mark(sel === p ? null : p); else if (sel) { const x = sel; setTimeout(() => put(x, home), 0); } else put(p, tray); } });
          });
        },
        ready: () => who.some(where),
        check: () => { for (const [k, s] of want) if (where(k) !== s) return { k, e: where(k) ? 'badSpot' : 'miss' }; const x = who.slice(n).find(where); return x ? { k: x, e: 'spare' } : true; },
        reset, wrong: () => put(pups[who[0]], spots[sp[1]]),
        solve: async fast => { reset(); for (const [k, s] of want) { put(pups[k], spots[s]); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        ask: async () => { await c.say(P.stage); await tell(); },
        explain: async r => { await c.lit(pups[r.k], [NAME[r.k], P[r.e]]); if (hard) { await c.say(P.sure); await c.say(say[1]); await c.say(say[0]); await c.say(P.cut); } else await tell(); },
        after: () => c.say(P.good),
      });
    };
    // truyện bóng bay có thể xếp hai cách nên không cho tự đoán
    const s3 = take(Object.entries(T3), 3), solo = s3.slice(0, 2).sort((a, b) => (b[0] === 'bong') - (a[0] === 'bong')), s4 = take(Object.entries(T4), 2);
    if (lv === 1) return [orderQ(...s3[0]), stageQ(1), orderQ(...s3[1]), feelQ(take(FEEL.filter(f => f.lv), 1)[0]), orderQ(...s3[2])];
    if (lv === 2) return [orderQ(...s4[0]), askQ(...s4[0], 'ai'), askQ(...s4[0], 'dau'), stageQ(2), orderQ(...s4[1]), askQ(...s4[1], take(['ai', 'dau'], 1)[0])];
    return [oddQ(...solo[0]), whyQ(take(WHY.filter(w => w.id !== solo[0][0] && w.id !== solo[1][0]), 1)[0]), nextQ(take(NEXT, 1)[0]), stageQ(3), feelQ(take(FEEL.filter(f => !f.lv), 1)[0]), orderQ(...solo[1])];
  }

  const told = l => l.flatMap(s => s.t.map(x => x[0]));
  G.Q.add({
    id: 'ke', area: 'tv', skill: 'kn.truyen', trains: ['kn.truyen', 'tv.cau'],
    title: 'Rạp Xiếc Kể Chuyện', icon: '🎪', who: '🤡',
    story: (h, s) => `${h} ơi, ${s} ơi! Tranh kể chuyện của rạp xiếc bị lộn xộn hết rồi. Giúp chú hề với!`,
    goals: ['Mình nghe truyện rồi xếp ba tranh nhé.', 'Mình xếp bốn tranh, nhớ xem ai làm và ở đâu nhé.', 'Thử thách khó đây! Mình tìm lý do và đoán truyện nhé.'],
    end: 'Cả rạp vỗ tay! Con nghe và kể truyện giỏi lắm!', css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(NAME), ...told([...Object.values(T3), ...Object.values(T4), ...NEXT, ...FEEL]), ...Object.values(T4).flatMap(s => [s.ai[0], s.dau[0]]),
      ...WHY.flatMap(w => [w.q, w.a]), HUNGRY, SLEEPY, ...NEXT.flatMap(w => [w.why, w.no, ...w.o.map(o => o[0])]), ...Object.values(MOOD).flatMap(m => m.slice(1)), ...Object.values(SPOT).flatMap(s => s.slice(0, 2))])],
  });
})();


// ===== Nhiệm vụ "Chữ Thay Áo" (kieuchu) — một chữ có ba kiểu: in hoa, in thường, viết thường; phân biệt ă â ư, e ê; tô chữ viết thường =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n);
  G.learn.SKILLS['tv.kieu'] = 'Ba kiểu chữ: in hoa, in thường, viết thường';
  const OV = 'M69 60A20 22 0 1 0 70 70', MOC = 'M71 50V84Q71 94 80 94Q88 92 92 82', HAT = 'M38 40L52 27L66 40', BR = 'M38 27Q52 45 66 27';
  const UA = 'M20 66L34 50V82Q34 94 46 94Q60 92 66 76', UB = 'M66 50V84Q66 94 76 94Q84 92 88 82', EE = 'M22 80Q46 78 60 62Q66 50 54 49Q36 50 35 74Q36 94 54 94Q68 93 78 80';
  // chữ viết thường: nét theo thứ tự viết, khung 100x110; x: [mép vào, mép ra] để nối chữ thành từ
  const L = {
    a: { x: [30, 92], d: [OV, MOC] }, 'ă': { x: [30, 92], d: [OV, MOC, BR] }, 'â': { x: [30, 92], d: [OV, MOC, HAT] },
    e: { x: [22, 78], d: [EE] }, 'ê': { x: [22, 78], d: [EE, 'M36 40L50 27L64 40'] },
    u: { x: [20, 88], d: [UA, UB] }, 'ư': { x: [20, 88], d: [UA, UB, 'M66 50Q80 48 80 34'] },
    b: { x: [24, 84], d: ['M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 52 94Q70 92 70 70Q70 56 62 53Q66 64 84 60'] },
    c: { x: [31, 74], d: ['M66 60Q56 46 42 52Q30 60 31 74Q34 94 52 94Q64 93 74 80'] },
    d: { x: [30, 92], d: [OV, 'M71 18V84Q71 94 80 94Q88 92 92 82'] }, 'đ': { x: [30, 92], d: [OV, 'M71 18V84Q71 94 80 94Q88 92 92 82', 'M58 31H86'] },
    h: { x: [20, 86], d: ['M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 68Q50 42 60 58V84Q62 94 71 93Q80 91 86 82'] },
    m: { x: [10, 92], d: ['M10 62Q22 44 28 58V94', 'M28 66Q44 40 50 58V94', 'M50 66Q66 40 72 58V84Q74 94 82 93Q88 91 92 82'] },
  };
  const ALL = Object.keys(L), NAME = { 'ă': 'á', 'â': 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', h: 'hờ', m: 'mờ' }, nm = k => NAME[k] || k;
  const FEAT = {
    a: 'Chữ a không có mũ.', 'ă': 'Chữ á có mũ cong như trăng khuyết.', 'â': 'Chữ ớ có mũ nhọn.', e: 'Chữ e không có mũ.', 'ê': 'Chữ ê có mũ nhọn.', u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.',
    b: 'Chữ bờ có nét cao và nét thắt nhỏ.', c: 'Chữ cờ cong và hở một bên.', d: 'Chữ dờ có bụng tròn và nét cao.', 'đ': 'Chữ đờ có gạch ngang.', h: 'Chữ hờ có nét cao và nét móc.', m: 'Chữ mờ có ba nét móc.',
  };
  const FAR = { a: ['m', 'b'], 'ă': ['h', 'e'], 'â': ['b', 'u'], e: ['m', 'd'], 'ê': ['h', 'a'], u: ['b', 'c'], 'ư': ['e', 'd'], b: ['a', 'm'], h: ['a', 'e'], m: ['e', 'd'], 'đ': ['e', 'm'] };      // mức 1: khác hẳn
  const NEAR = { a: ['ă', 'â'], 'ă': ['â', 'a'], 'â': ['ă', 'ư'], e: ['ê', 'c'], 'ê': ['e', 'â'], u: ['ư', 'a'], 'ư': ['u', 'â'], d: ['đ', 'a'], 'đ': ['d', 'â'], b: ['h', 'd'], h: ['b', 'm'] };     // mức 2: hay nhầm
  const WORD = { 'bà': ['ba', '👵', 'M44 24L58 38'], 'mẹ': ['me', '👩', 'M50 107v.1'], 'cá': ['ca', '🐟', 'M46 38L60 24'], 'bé': ['be', '👶', 'M44 38L58 24'], 'dê': ['dê', '🐐', ''], 'ba': ['ba', '👨', ''] };
  const KIND = {
    hoa: { t: 'In hoa', say: 'Đây là chữ in hoa, dáng to và cao.' }, thuong: { t: 'In thường', say: 'Đây là chữ in thường, giống chữ trong sách.' }, viet: { t: 'Viết thường', say: 'Đây là chữ viết thường, nét mềm như chữ viết tay.' },
  };
  const P = {
    three: 'Mỗi chữ có ba kiểu áo.', same: 'Con chọn kiểu viết thường của chữ này.', sort: 'Con cất mỗi chữ vào đúng tủ áo nhé.', look: 'Con nhìn kĩ nét chữ nhé.', dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?',
    word: 'Đây là từ viết thường. Con đọc rồi chọn hình nhé.', sound: 'Con đọc từng chữ rồi ghép lại nhé.', nice: 'Nét chữ mềm mại lắm!', end: 'Các chữ đều có áo đẹp rồi! Con nhận ra cả ba kiểu chữ!',
  };
  const find = k => `Đây là chữ ${nm(k)}.`, chose = k => `Con chọn chữ ${nm(k)}.`, fam = k => `Con tìm ba kiểu áo của chữ ${nm(k)} nhé.`, not = k => `Đây là chữ ${nm(k)}, không phải bạn mình tìm.`, wr = k => `Con viết chữ ${nm(k)} nhé.`, read = w => `Đây là từ ${w}.`, picked = w => `Con chọn hình ${w}.`;

  const RULE = (x, w) => `<path d="M${x} 50H${x + w}M${x} 94H${x + w}" stroke="#bcd9f5" stroke-width="1.2"/>`;
  const ink = (ds, col = '#2f6fe0', w = 6) => ds.map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const cur = k => `<svg viewBox="4 0 100 112">${RULE(4, 100)}${ink(L[k].d)}</svg>`, curCard = k => `<span class="K3-p">${cur(k)}</span>`;
  function wordSvg(w) {
    let x = 14, o = ''; const [ls, , tone] = WORD[w];
    [...ls].forEach((k, i) => { const dx = x - L[k].x[0]; o += `<g transform="translate(${dx} 0)">${ink(L[k].d)}${tone && i === ls.length - 1 ? ink([tone], '#2f6fe0', w === 'mẹ' ? 9 : 6) : ''}</g>`; x = L[k].x[1] + dx; });
    return `<svg viewBox="0 0 ${x + 14} 116" style="height:260px">${RULE(0, x + 14)}${o}</svg>`;
  }
  const face = (k, kind) => kind === 'viet' ? curCard(k) : `<b class="KC-b">${kind === 'hoa' ? k.toUpperCase() : k}</b>`;

  const CSS = X.CSS + `
.q_kieuchu3 .KC-b{font-size:120px;line-height:150px;font-weight:700}
.q_kieuchu3 .K3-card.pic{width:220px;height:220px}.q_kieuchu3 .K3-card.pic .K3-p{width:180px;height:190px}
.q_kieuchu3 .Q-item{min-width:200px;height:210px}.q_kieuchu3 .Q-item .K3-p{width:170px;height:180px}
.q_kieuchu3 .Q-bin .KC-b{font-size:90px;line-height:104px}
.KC-gr{display:grid;grid-template-columns:repeat(4,168px);gap:22px}
.KC-t{width:168px;height:176px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};display:flex;align-items:center;justify-content:center;padding:0;color:${K}}
.KC-t .K3-p{width:140px;height:150px}.KC-t .KC-b{font-size:100px;line-height:130px}
.KC-show{gap:50px}.KC-show .KC-b{font-size:190px;line-height:230px}
`;

  function rounds(c, lv) {
    const col = () => any(['#3f8fff', '#ff5c6c', '#9a63e0', '#2fae5a'], 1)[0];
    // cho thấy chữ in, tìm chữ viết thường
    const doi = (k, bads) => () => {
      const box = G.el('div', 'K3-panel KC-show', face(k, 'hoa') + face(k, 'thuong'));
      return c.choice({
        key: 'doi-' + k, label: `Chữ in ${k}, tìm chữ viết thường`, scene: box,
        options: [k, ...bads].map(x => ({ x, ok: x === k, cls: 'pic', html: curCard(x) })),
        ask: () => c.say([find(k), P.same]),
        explain: async o => { await c.say([chose(o.x), FEAT[o.x]]); await c.lit(box, FEAT[k]); },
        brief: () => c.say(FEAT[k]), after: () => c.say(FEAT[k]),
      });
    };
    const tu = () => c.sort({
      key: 'tu-ao', label: 'Xếp chữ in hoa, in thường, viết thường',
      bins: Object.keys(KIND).map(id => ({ id, html: (id === 'viet' ? `<span class="K3-p">${cur('b')}</span>` : face('b', id)) + `<span>${KIND[id].t}</span>` })),
      items: any(['a', 'â', 'e', 'ê', 'đ', 'h', 'm', 'ă'], 5).map((k, i) => { const bin = ['hoa', 'thuong', 'viet', 'viet', 'hoa'][i]; return { bin, html: face(k, bin) }; }),
      ask: () => c.say(P.sort), explain: async (it, b, api) => { await c.lit(api.el, KIND[it.bin].say); }, after: () => c.say(P.three),
    });
    // tìm đủ ba kiểu của một chữ giữa các chữ gần giống
    const nha = k => () => {
      const box = G.el('div', 'KC-gr'), [p, q] = NEAR[k], list = [[k, 'hoa'], [k, 'thuong'], [k, 'viet'], [p, 'hoa'], [p, 'thuong'], [p, 'viet'], [q, 'viet'], [q, 'hoa']];
      const T = G.shuffle(list.map(([x, kind]) => ({ x, kind, ok: x === k, el: G.el('button', 'KC-t', face(x, kind)) }))); T.forEach(t => box.append(t.el));
      return c.tap({
        key: 'nha-' + k, label: `Tìm ba kiểu của chữ ${k}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: () => c.say([fam(k), FEAT[k]]), explain: async t => { await c.lit(t.el, not(t.x)); await c.say(FEAT[t.x]); }, found: t => c.say(KIND[t.kind].say), after: () => c.say(P.three),
      });
    };
    const viet = (k, mode) => () => X.trace(c, { key: 'viet-' + k, label: `Viết thường chữ ${k}`, h: 112, back: RULE(0, 100), strokes: L[k].d, mode, width: 7, color: col(), ask: async () => { await c.say(wr(k)); await c.say(mode === 'ends' ? P.two : P.dot); }, after: () => c.say(P.nice) });
    const doc = w => () => {
      const box = G.el('div', 'K3-panel', wordSvg(w));
      return c.choice({
        key: 'doc-' + w.normalize('NFD').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16)), label: `Đọc từ viết thường: ${w}`, scene: box, reask: P.sound,
        options: [w, ...any(Object.keys(WORD).filter(x => x !== w), 2)].map(x => ({ x, ok: x === w, cls: 'pic', html: G.K3.card(WORD[x][1]) })),
        ask: () => c.say(P.word), explain: async o => { await c.say(picked(o.x)); for (const k of WORD[w][0]) await c.say(find(k)); }, brief: () => c.lit(box, read(w)), after: () => c.lit(box, read(w)),
      });
    };
    if (lv === 1) return [...any(Object.keys(FAR), 3).map(k => doi(k, FAR[k])), ...any(['a', 'e', 'c', 'u'], 2).map(k => viet(k, 'full'))];
    if (lv === 2) { const [p, q, r] = any(['ă', 'â', 'ư', 'ê', 'e', 'd', 'b'], 3).map(k => doi(k, NEAR[k])); return [tu, p, q, r, ...any(['a', 'u', 'd', 'h', 'm'], 2).map(k => viet(k, 'ends'))]; }
    const [f, g] = any(['ă', 'â', 'ư', 'ê', 'đ'], 2), [w, v] = any(Object.keys(WORD), 2);
    return [nha(f), doc(w), nha(g), doc(v), ...any(['ă', 'â', 'ê', 'ư', 'đ', 'b'], 2).map(k => viet(k, 'dots'))];
  }

  G.Q.add({
    id: 'kieuchu', fresh: true, area: 'tv', skill: 'tv.kieu', trains: ['tv.hoa', 'tv.chu', 've.net'],
    title: 'Chữ Thay Áo', icon: '👕', who: '🧵',
    story: h => `${h} ơi, tủ áo của các chữ bị lộn xộn hết rồi!`,
    goals: ['Mình tìm áo viết thường cho từng chữ nhé.', 'Có chữ rất giống nhau. Con nhìn kĩ mũ và râu nhé.', 'Thử thách khó đây! Mình tìm đủ ba kiểu áo và đọc chữ viết nhé.'],
    end: P.end, css: CSS, bg: X.BG.ve, rounds,
    lines: () => [...Object.values(P), ...X.lines(), ...Object.values(KIND).map(k => k.say), ...ALL.flatMap(k => [find(k), chose(k), not(k), FEAT[k], wr(k)]), ...['ă', 'â', 'ư', 'ê', 'đ'].map(fam), ...Object.keys(WORD).flatMap(w => [read(w), picked(w)])],
  });
})();


// ===== Nhiệm vụ "Bảy Ngôi Nhà" (lich) — tuần là con phố bảy nhà, mỗi đêm Sóc sang một nhà: thứ tự các thứ, hôm qua, hôm nay, ngày mai, xé lịch, buổi trong ngày, đọc tờ lịch, kế hoạch tuần =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`;
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), mod = i => (i + 7) % 7;
  G.learn.SKILLS['toan.lich'] = 'Các thứ trong tuần, hôm qua, ngày mai';
  const D = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'], NO = ['2', '3', '4', '5', '6', '7', 'CN'], COL = ['#ff8a80', '#ffb74d', '#ffe04d', '#8fdc6a', '#5cc8ff', '#9aa5ff', '#e59bff'], SLUG = ['t2', 't3', 't4', 't5', 't6', 't7', 'cn'];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const name = i => cap(D[i]) + '.', today = i => `Hôm nay là ${D[i]}.`, tmr = i => `Ngày mai là ${D[i]}.`, yest = i => `Hôm qua là ${D[i]}.`, find = i => `Nhà nào là nhà ${D[i]}?`, colQ = i => `Con tìm hết các ngày ${D[i]} trên tờ lịch.`, dateQ = n => `Ngày ${N[n]} là thứ mấy?`, swim = i => `Sóc đi bơi vào ${D[i]}.`, tear = k => `${cap(N[k])} ngày trôi qua rồi. Con xé lịch nhé.`;
  const TOI = [2, 3], DATES = range(12, 19), SWIM = range(1, 5);
  // bốn buổi: tên, lời tả, nền trời, chỗ của Mặt Trời trên bầu trời, vật gợi ý
  const BUOI = [
    { id: 'sang', t: 'sáng', d: 'Buổi sáng, Mặt Trời vừa mọc.', sky: '#ffcfe0', x: 50, y: 176, e: '🐓' },
    { id: 'trua', t: 'trưa', d: 'Buổi trưa, Mặt Trời ở trên cao.', sky: '#8fdcff', x: 290, y: 18, e: '🍚' },
    { id: 'chieu', t: 'chiều', d: 'Buổi chiều, Mặt Trời xuống thấp.', sky: '#ffb070', x: 500, y: 150, e: '🪁' },
    { id: 'toi', t: 'tối', d: 'Buổi tối, Mặt Trời lặn, trăng lên.', sky: '#3a3578', x: 590, y: 286, e: '🛏️' },
  ];
  const toB = i => `Con đưa Mặt Trời đến buổi ${BUOI[i].t} nhé.`;
  const PLAY = { bong: ['⚽', 'đá bóng'], ve: ['🎨', 'vẽ tranh'] }, aft = a => `Sóc ${PLAY[a][1]} ngay sau hôm đi bơi.`, bef = a => `Sóc ${PLAY[a][1]} ngay trước hôm đi bơi.`;
  const P = {
    fix: 'Biển nhà rơi rồi. Con gắn lại theo thứ tự nhé.', fixW: 'Biển này chưa đúng chỗ.', from: 'Mình đọc lần lượt từ thứ Hai nhé.', week: 'Một tuần có bảy ngày.',
    number: 'Con nhìn số trên biển nhà nhé.', sun: 'Nhà có chữ C và chữ N là Chủ nhật.',
    mai: 'Ngày mai là thứ mấy?', qua: 'Hôm qua là thứ mấy?', now: 'Hôm nay là thứ mấy?', two: 'Hai ngày nữa là thứ mấy?',
    maiR: 'Ngày mai là nhà ngay sau hôm nay.', quaR: 'Hôm qua là nhà ngay trước hôm nay.', twoR: 'Mình đi từng nhà, mỗi ngày một nhà.',
    isNow: 'Nhà này mới là hôm nay.', isMai: 'Nhà này mới là ngày mai.', isBef: 'Nhà này ở trước hôm nay.', isAft: 'Nhà này ở sau hôm nay.', far: 'Nhà này không ở sát hôm nay.', three: 'Nhà này cách hôm nay ba ngày.',
    whyM: 'Con biết vì ngày mai ở ngay sau hôm nay.', whyQ: 'Con biết vì hôm qua ở ngay trước hôm nay.', wrap: 'Hết Chủ nhật lại đến thứ Hai.',
    test: 'Mình thử xem nhé.', no: 'Chưa khớp với câu hỏi rồi.', mid: 'Giữa hôm qua và ngày mai là hôm nay.',
    tearR: 'Mỗi ngày trôi qua, mình xé một tờ.', many: 'Con xé nhiều tờ quá.', few: 'Con xé chưa đủ tờ.',
    parts: 'Con xếp các buổi từ sáng đến tối nhé.', partW: 'Còn buổi khác đến trước buổi này.', partA: 'Sáng, trưa, chiều, tối. Vậy là hết một ngày.',
    cal: 'Con tìm số, rồi dò thẳng lên trên.', colW: 'Số này ở cột khác.', colA: 'Các ngày cùng cột thì cùng một thứ.',
    plan: 'Con xếp tranh vào đúng ngày nhé.', planA: 'Kế hoạch tuần của Sóc xong rồi!', end: 'Bảy ngôi nhà, bảy ngày trong tuần. Con nhớ giỏi lắm!',
  };

  const CSS = `
.LI-st{position:relative;width:770px;height:318px;flex:none}
.LI-h{position:absolute;top:18px;width:106px;height:164px;padding:0;border:0;background:none;border-radius:20px;font-family:inherit;transition:transform .25s,background .2s}
.LI-h>svg{position:absolute;inset:0;width:106px;height:164px}
.LI-s{position:absolute;box-sizing:border-box;width:76px;height:76px;padding:0;border:5px solid ${K};border-radius:18px;font-family:inherit;font-size:46px;font-weight:900;line-height:1;color:${K};display:flex;align-items:center;justify-content:center}
.LI-h .LI-s{left:15px;top:62px}.LI-s.cn{font-size:36px}
.LI-h.shut .LI-s{background:#e9e4f2!important;color:#8d80ab}
.LI-h.now{background:#fff6b8;box-shadow:0 0 0 6px #ffb800}
.LI-sq{position:absolute;top:186px;width:106px;text-align:center;font-size:70px;line-height:82px;transition:left .7s ease-in-out,opacity .3s;pointer-events:none;z-index:4}
.LI-sq.hop span{display:block;animation:LI-hop .35s 2 alternate}@keyframes LI-hop{to{transform:translateY(-30px)}}
.LI-road{position:absolute;left:0;top:180px;width:770px;height:138px;z-index:0}
.LI-n{position:absolute;inset:-12px;border-radius:30px;background:#1f1b4d;opacity:0;transition:opacity .35s;pointer-events:none;z-index:6;font-size:90px;display:flex;align-items:center;justify-content:center}.LI-n.on{opacity:.82}
.LI-tray{display:flex;gap:18px;min-height:108px;min-width:320px;box-sizing:border-box;justify-content:center;align-items:center;background:#fffaf0;border:6px solid ${K};border-radius:30px;padding:10px 24px}
.LI-tray .LI-s,.LI-tray .LI-a{position:relative;left:0;top:0}
.LI-a{position:absolute;left:12px;top:172px;width:82px;height:82px;padding:0;border:5px solid ${K};border-radius:22px;background:#fffaf0;font-size:54px;line-height:1;display:flex;align-items:center;justify-content:center}
.LI-s.sel,.LI-a.sel{outline:7px solid #ffb800}
.LI-h.over{background:#fff1a8}
.q_lich3 .K3-card.LI-c{width:190px;min-width:0;height:160px;padding:0;gap:4px;font-size:34px}.LI-c b{display:flex;align-items:center;justify-content:center;width:100px;height:84px;border:5px solid ${K};border-radius:20px;font-size:58px;line-height:1}
.LI-w{display:flex;align-items:center;gap:56px}
.LI-pad{position:relative;width:270px;height:330px}
.LI-p{position:absolute;inset:0;box-sizing:border-box;width:270px;height:330px;padding:0;border:6px solid ${K};border-radius:22px;background:#fffdf6;overflow:hidden;font-family:inherit;font-weight:900;color:${K};box-shadow:0 8px 0 ${K}}
.LI-p i{display:block;height:64px;border-bottom:6px solid ${K}}.LI-p b{display:block;font-size:150px;line-height:176px}.LI-p span{font-size:38px;line-height:50px}
.LI-p.fly{z-index:5;pointer-events:none;box-shadow:none;transition:transform .55s ease-in,opacity .55s;transform:translate(300px,120px) rotate(34deg) scale(.3);opacity:0}
.LI-bin{width:330px;height:250px;box-sizing:border-box;border:6px dashed #8d80ab;border-radius:30px;background:rgba(255,255,255,.7);display:flex;flex-wrap:wrap;gap:12px;align-content:center;justify-content:center;padding:10px;font-family:inherit}
.LI-bin em{width:84px;height:100px;box-sizing:border-box;border:4px solid ${K};border-radius:10px;font-style:normal;font-weight:900;font-size:46px;display:flex;align-items:center;justify-content:center;color:${K};transform:rotate(-5deg)}.LI-bin em:nth-child(2n){transform:rotate(6deg)}
.LI-sky{position:relative;margin-right:116px;width:710px;height:400px;box-sizing:border-box;border:6px solid ${K};border-radius:36px;overflow:hidden;transition:background .6s}
.LI-sky>svg{position:absolute;inset:0;width:100%;height:100%}
.LI-dot{position:absolute;width:92px;height:92px;box-sizing:border-box;border-radius:50%;border:5px dashed ${K};background:rgba(255,255,255,.45);padding:0;z-index:3}
.LI-sun{position:absolute;width:92px;height:92px;padding:0;border:0;background:none;z-index:4;transition:left .6s,top .6s}.LI-sun svg{width:100%;height:100%;overflow:visible}
.LI-e{position:absolute;left:250px;top:236px;width:180px;text-align:center;font-size:110px;line-height:130px;z-index:2}
.LI-moon{position:absolute;left:120px;top:24px;font-size:100px;line-height:1.1;opacity:0;transition:opacity .5s}
.q_lich3 .K3-card.LI-b{width:164px;min-width:0;height:182px;padding:6px;font-size:32px;gap:2px}.LI-b .K3-p{width:118px;height:118px}.q_lich3 .K3-slot i{flex-direction:column;font-size:28px}.q_lich3 .K3-slot .K3-p{width:108px;height:108px}
.LI-cal{display:grid;grid-template-columns:repeat(7,80px);background:#fffdf6;border:6px solid ${K};border-radius:26px;overflow:hidden;flex:none}
.LI-cal>*{height:76px;box-sizing:border-box;border:2px solid #cfc6e0;background:none;padding:0;font-family:inherit;font-size:36px;font-weight:900;color:${K};display:flex;align-items:center;justify-content:center;border-radius:0}
.LI-cal .hd{height:62px;border-bottom:5px solid ${K}}.LI-cal .path{background:#fff1a8}.LI-cal .Q-lit{transform:none}.LI-cal .hd.Q-lit{outline:6px solid #ff5c6c;outline-offset:-6px}.LI-cal .Q-hit.found{border-radius:0;outline-offset:-8px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeeff"/><g fill="#fff" opacity=".9"><path d="M130 190q10-50 60-34 34-40 72 0 48-8 44 34z"/><path d="M880 150q10-40 52-28 30-34 62 0 42-6 38 28z"/></g><path d="M0 430Q260 330 560 420T1280 400V800H0Z" fill="#c4ebaa"/><path d="M0 610Q340 540 700 600T1280 580V800H0Z" fill="#9bd97c"/><g ${S}><path d="M1170 560v-70" stroke-width="12"/><circle cx="1170" cy="450" r="52" fill="#6fbf5f"/><path d="M90 520v-60" stroke-width="12"/><circle cx="90" cy="420" r="44" fill="#6fbf5f"/></g></svg>`;
  const SUN = `<svg viewBox="0 0 100 100"><path d="M50 2v14M50 84v14M2 50h14M84 50h14M16 16l10 10M74 74l10 10M84 16L74 26M26 74L16 84" stroke="#ff9d00" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="50" r="29" fill="#ffd23f" ${S}/><path d="M40 46v5M60 46v5M39 58q11 10 22 0" fill="none" ${S} stroke-linecap="round"/></svg>`;
  const house = c => `<svg viewBox="0 0 106 164"><path d="M76 30V8h14v34" fill="#b9a3a3" ${S}/><path d="M12 56h82v104H12z" fill="#fff4e0" ${S}/><path d="M3 60L53 10l50 50z" fill="${c}" ${S}/><path d="M42 160v-18h22v18" fill="${c}" ${S}/></svg>`;
  const GREY = '#c9c2d8', sign = (i, tag = 'span') => { const e = G.el(tag, 'LI-s' + (i === 6 ? ' cn' : ''), NO[i]); e.style.background = COL[i]; return e; };
  const dayCard = (i, ok, x) => ({ i, x, ok, cls: 'LI-c', html: `<b style="background:${COL[i]}">${NO[i]}</b><span>${cap(D[i])}</span>` });
  const partPic = i => { const b = BUOI[i], sx = [18, 50, 80, 0][i], sy = [62, 24, 56, 0][i]; return `<rect x="2" y="2" width="96" height="96" rx="14" fill="${b.sky}" stroke="${K}" stroke-width="3"/>${i < 3 ? `<circle cx="${sx}" cy="${sy}" r="13" fill="#ffd23f" stroke="${K}" stroke-width="3"/>` : '<path d="M30 12a16 16 0 1 0 14 24 14 14 0 0 1-14-24z" fill="#fff3c4"/><circle cx="66" cy="20" r="2.5" fill="#fff"/><circle cx="82" cy="36" r="2.5" fill="#fff"/>'}<path d="M3 70q46-16 94 0v14a13 13 0 0 1-13 13H16A13 13 0 0 1 3 84z" fill="${i < 3 ? '#8fd672' : '#3f7d5a'}" stroke="${K}" stroke-width="3"/><text x="50" y="92" text-anchor="middle" font-size="36">${b.e}</text>`; };

  // Con phố bảy nhà. open: các nhà đang mở biển; now: nhà Sóc đang ở (hôm nay)
  function Street({ open = range(0, 6), now = -1, tag = 'div' } = {}) {
    const el = G.el('div', 'LI-st', `<svg class="LI-road" viewBox="0 0 770 138"><path d="M8 82H762" stroke="#b98d62" stroke-width="22" stroke-linecap="round"/><path d="M26 82H736" stroke="#fff" stroke-width="4" stroke-dasharray="16 14"/><path d="M724 98Q700 124 640 124H120Q74 124 58 108" fill="none" stroke="#b98d62" stroke-width="6" stroke-dasharray="12 9"/><path d="M48 122L54 100L76 108z" fill="#b98d62"/></svg>`);
    const X = i => i * 110 + 2, H = range(0, 6).map(i => { const h = G.el(tag, 'LI-h'); h.style.left = X(i) + 'px'; el.append(h); return h; });
    const sq = G.el('div', 'LI-sq', '<span>🐿️</span>'), night = G.el('div', 'LI-n', '🌙'); el.append(sq, night); sq.style.opacity = 0;
    const T = {
      el, H, sq,
      open(i) { H[i].classList.remove('shut'); H[i].innerHTML = house(COL[i]); H[i].append(sign(i)); },
      shut(i) { H[i].classList.add('shut'); H[i].innerHTML = house(GREY) + '<span class="LI-s">?</span>'; },
      bare(i) { H[i].innerHTML = house(GREY); },
      stand(i) { sq.style.left = X(i) + 'px'; sq.style.opacity = 1; H.forEach((h, k) => h.classList.toggle('now', k === i)); },
      async hop(c, i, dark = true) { if (dark) { night.classList.add('on'); await c.nap(650); } sq.classList.add('hop'); T.stand(i); G.sfx('pop'); await c.nap(420); night.classList.remove('on'); await c.nap(450); sq.classList.remove('hop'); },
    };
    range(0, 6).forEach(i => (open.includes(i) ? T.open(i) : T.shut(i))); if (now >= 0) T.stand(now);
    return T;
  }

  function rounds(c, lv) {
    const read = async (T, to = 6) => { for (let i = 0; i <= to; i++) await c.lit(T.H[i], name(i)); };
    // xếp món vào nhà. items: [{ el, at }]
    const xep = (T, items, q) => {
      const tray = G.el('div', 'LI-tray'); let sel = null, t0 = 0;
      const pick = x => { sel = x; items.forEach(y => y.el.classList.toggle('sel', y === x)); }, inn = h => items.find(x => x.el.parentNode === h), where = x => T.H.indexOf(x.el.parentNode), home = x => tray.append(x.el);
      const free = h => q.slots.includes(T.H.indexOf(h)), put = (x, i) => { const o = inn(T.H[i]); if (o && o !== x) home(o); T.H[i].append(x.el); pick(null); G.sfx('pop'); }, reset = () => { pick(null); items.forEach(home); };
      return c.make({
        ...q, build(host, api) {
          host.style.gap = '22px'; host.append(T.el, tray); G.shuffle(items).forEach(home);
          items.forEach(x => api.drag(x.el, { targets: () => [...T.H.filter(free), tray], drop: t => { t0 = performance.now(); if (t === tray) home(x); else if (t) put(x, T.H.indexOf(t)); }, tap: () => { if (where(x) >= 0) { t0 = performance.now(); home(x); } pick(x); } }));
          T.H.forEach((h, i) => { if (free(h)) { h.setAttribute('aria-label', 'Nhà ' + (i + 1)); api.on(h, () => { if (performance.now() - t0 < 250 || inn(h)) return; const x = sel || (tray.children.length === 1 && inn(tray)); if (x) put(x, i); }); } });
        },
        ready: () => !tray.children.length, reset, check: () => items.every(x => where(x) === x.at) || { bad: items.filter(x => where(x) !== x.at).sort((a, b) => where(a) - where(b)), where },
        wrong: () => items.forEach((x, i) => put(x, items[(i + 1) % items.length].at)),
        async solve(fast) { reset(); for (const x of [...items].sort((a, b) => a.at - b.at)) { put(x, x.at); if (!fast) await c.nap(500); } },
      });
    };
    const bien = n => () => {
      const gone = lv === 1 ? one([[1, 3], [2, 4], [3, 5], [2, 5]]) : any(range(1, 6), n).sort((a, b) => a - b), T = Street({ tag: 'button' }); gone.forEach(T.bare);
      const items = gone.map(i => { const el = sign(i, 'button'); el.setAttribute('aria-label', D[i]); return { el, at: i }; });
      return xep(T, items, {
        key: 'bien-' + n, label: `Gắn lại ${n} biển nhà theo thứ tự trong tuần`, slots: gone, ask: () => c.say(P.fix),
        explain: async r => { const x = r.bad[0], w = r.where(x); await c.lit(x.el, P.fixW); await c.say(P.from); for (let i = 0; i < w; i++) await c.lit(T.H[i], name(i)); }, brief: () => c.say(P.from), after: async () => { await read(T); await c.say(P.week); },
      });
    };
    const tim = i => () => {
      const T = Street({ tag: 'button' }), tg = T.H.map((el, k) => ({ el, k, ok: k === i }));
      return c.tap({ key: 'tim-' + SLUG[i], label: `Tìm nhà ${D[i]}`, scene: T.el, targets: tg, ask: () => c.say(find(i)), reask: find(i), explain: async t => { await c.lit(t.el, name(t.k)); await c.say(i === 6 ? P.sun : P.number); }, found: t => c.lit(t.el, name(i)), after: () => read(T) });
    };
    // vì sao nhà k chưa phải: d = số ngày tính từ hôm nay
    const why = (k, now, two) => { const d = mod(k - now); return d === 0 ? P.isNow : two && d === 1 ? P.isMai : two ? P.three : d === 1 ? P.isAft : d === 6 ? P.isBef : P.far; };
    const rule = s => (s > 0 ? P.maiR : P.quaR), ansSay = (s, i) => (s > 0 ? tmr(i) : yest(i)), circ = (s, now) => (s > 0 ? now === 6 : now === 0);
    // mức 1: biển mở, chạm vào nhà của ngày mai hoặc hôm qua
    const buoc = (s, now) => () => {
      const T = Street({ now, tag: 'button' }), ok = now + s, q = s > 0 ? P.mai : P.qua, tg = T.H.map((el, k) => ({ el, k, ok: k === ok }));
      return c.tap({
        key: (s > 0 ? 'mai-' : 'qua-') + SLUG[now], label: `Hôm nay ${D[now]}, ${s > 0 ? 'ngày mai' : 'hôm qua'}`, scene: T.el, targets: tg, ask: async () => { await c.lit(T.H[now], today(now)); await c.say(q); }, reask: q,
        explain: async t => { await c.lit(t.el, why(t.k, now)); await c.say(rule(s)); }, brief: () => c.say(rule(s)), found: async () => { if (s > 0) await T.hop(c, ok); else await c.nap(200); await c.lit(T.H[ok], ansSay(s, ok)); }, after: () => c.say(s > 0 ? P.whyM : P.whyQ),
      });
    };
    // mức 2, 3: biển che, phải nhớ thứ tự
    const kin = (s, now) => () => {
      const T = Street({ open: [now], now }), ok = mod(now + s), two = s === 2, q = two ? P.two : s > 0 ? P.mai : P.qua, bad = two ? [now + 1, now + 3] : s > 0 ? [now - 1, now + 2] : [now + 1, now - 2];
      return c.choice({
        key: (two ? 'hai-ngay-nua-' : s > 0 ? 'mai-kin-' : 'qua-kin-') + SLUG[now], label: `Hôm nay ${D[now]}, ${two ? 'hai ngày nữa' : s > 0 ? 'ngày mai' : 'hôm qua'}`, scene: T.el, options: [ok, ...bad.map(mod)].map((i, n) => dayCard(i, !n)),
        ask: async () => { await c.lit(T.H[now], today(now)); await c.say(q); }, reask: [today(now), q],
        explain: async o => { T.open(o.i); await c.lit(T.H[o.i], [name(o.i), why(o.i, now, two)]); await c.say(two ? P.twoR : circ(s, now) ? P.wrap : rule(s)); }, brief: () => c.say(two ? P.twoR : rule(s)),
        after: async () => {
          if (s < 0) { T.open(ok); await c.lit(T.H[ok], yest(ok)); } else for (let k = 1; k <= s; k++) { const i = mod(now + k); T.open(i); await T.hop(c, i); await c.lit(T.H[i], two ? name(i) : tmr(i)); }
          await c.say(two ? P.twoR : s > 0 ? P.whyM : P.whyQ); if (two ? now > 4 : circ(s, now)) await c.say(P.wrap);
        },
      });
    };
    // mức 3, hỏi ngược. mai = true: biết ngày mai, hỏi hôm nay. mai = false: biết hôm qua, hỏi ngày mai
    const nguoc = (mai, x) => () => {
      const T = Street({ open: [x] }), ok = mod(mai ? x - 1 : x + 2), bad = (mai ? [x + 1, x - 2] : [x + 1, x - 1]).map(mod), given = mai ? tmr(x) : yest(x), q = mai ? P.now : P.mai;
      const walk = async (from, l) => { T.open(from); T.stand(from); await c.lit(T.H[from], l[0]); const j = mod(from + 1); T.open(j); await T.hop(c, j); await c.lit(T.H[j], l[1]); };
      return c.choice({
        key: (mai ? 'nguoc-mai-' : 'nguoc-qua-') + SLUG[x], label: mai ? `Ngày mai ${D[x]}, hôm nay là gì` : `Hôm qua ${D[x]}, ngày mai là gì`, scene: T.el, options: [ok, ...bad].map((i, n) => dayCard(i, !n)),
        ask: async () => { await c.lit(T.H[x], given); await c.say(q); }, reask: [given, q],
        explain: async o => {
          await c.say(P.test);
          if (mai) { await walk(o.i, [today(o.i), tmr(mod(o.i + 1))]); await c.say(P.no); T.sq.style.opacity = 0; T.H.forEach((h, i) => { h.classList.remove('now'); if (i !== x) T.shut(i); }); }
          else { T.open(o.i); await c.lit(T.H[o.i], [name(o.i), o.i === mod(x + 1) ? P.isNow : P.isBef]); await c.say(P.mid); }
        },
        brief: () => c.say(mai ? P.maiR : P.mid),
        after: async () => { if (mai) { await walk(ok, [today(ok), tmr(x)]); await c.say(P.whyM); } else { await walk(x, [yest(x), today(mod(x + 1))]); T.open(ok); await T.hop(c, ok); await c.lit(T.H[ok], tmr(ok)); await c.say(P.mid); } },
      });
    };
    // xé lịch: mỗi ngày một tờ; chạm ô bên phải thì dán lại tờ cuối
    const xe = (now, k) => () => {
      let n = 0, pad, bin, top, t0 = 0;
      const sheet = i => { const b = G.el('button', 'LI-p', `<i style="background:${COL[i]}"></i><b>${NO[i]}</b><span>${cap(D[i])}</span>`); b.setAttribute('aria-label', 'Tờ lịch'); return b; };
      const face = () => { const s = sheet(mod(now + n)); top.innerHTML = s.innerHTML; bin.innerHTML = range(0, n - 1).slice(0, n).map(j => `<em style="background:${COL[mod(now + j)]}">${NO[mod(now + j)]}</em>`).join(''); };
      const rip = () => { if (n >= 6) return; const f = sheet(mod(now + n)); f.disabled = true; pad.append(f); n++; face(); G.sfx('pop'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add('fly'))); setTimeout(() => f.remove(), 620); };
      return c.make({
        key: `xe-${SLUG[now]}-${k}`, label: `Hôm nay ${D[now]}, xé lịch qua ${k} ngày`,
        build(host, api) { const w = G.el('div', 'LI-w'); pad = G.el('div', 'LI-pad'); top = sheet(now); bin = G.el('button', 'LI-bin'); bin.setAttribute('aria-label', 'Dán lại một tờ'); pad.append(top); w.append(pad, bin); host.append(w); api.on(top, () => { if (performance.now() - t0 < 250) return; t0 = performance.now(); rip(); }); api.on(bin, () => { if (n) { n--; face(); } }); },
        ready: () => n > 0, check: () => n === k || (n > k ? 'many' : 'few'), reset() { n = 0; face(); }, wrong() { n = k - 1; face(); }, async solve(fast) { n = 0; face(); while (n < k) { if (fast) { n++; face(); } else { rip(); await c.nap(750); } } },
        ask: r => c.say(r ? tear(k) : [today(now), P.tearR, tear(k)]), reask: tear(k), explain: async r => { await c.lit(bin, P[r]); await c.say(P.tearR); }, brief: () => c.say(P.tearR), after: () => c.lit(top, today(mod(now + k))),
      });
    };
    // đưa Mặt Trời đến đúng buổi
    const troi = goal => () => {
      let at = 0, sky, sun, e, moon, dots;
      const go = i => { at = i; const b = BUOI[i]; sky.style.background = b.sky; sun.style.left = b.x + 'px'; sun.style.top = b.y + 'px'; e.textContent = b.e; moon.style.opacity = i === 3 ? 1 : 0; };
      return c.make({
        key: 'buoi-' + BUOI[goal].id, label: `Đưa Mặt Trời đến buổi ${BUOI[goal].t}`,
        build(host, api) {
          sky = G.el('div', 'LI-sky', `<svg viewBox="0 0 698 388"><path d="M96 222Q180 64 336 64T546 196Q600 260 636 332" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/><path d="M0 290Q200 220 420 270T698 262V388H0Z" fill="#8fd672" ${S}/></svg>`);
          moon = G.el('div', 'LI-moon', '🌙'); e = G.el('div', 'LI-e'); sun = G.el('button', 'LI-sun', SUN); sun.setAttribute('aria-label', 'Mặt Trời');
          dots = BUOI.map((b, i) => { const d = G.el('button', 'LI-dot'); d.setAttribute('aria-label', 'Buổi ' + b.t); d.style.left = b.x + 'px'; d.style.top = b.y + 'px'; return api.on(d, () => { go(i); G.sfx('pop'); }) || d; });
          sky.append(moon, e, ...dots, sun); host.append(sky); api.drag(sun, { targets: () => dots, drop: t => { if (t) { go(dots.indexOf(t)); G.sfx('pop'); } } }); go(0);
        },
        ready: () => at > 0, check: () => at === goal || { at }, reset: () => go(0), wrong: () => go(goal === 1 ? 2 : 1), async solve(fast) { if (fast) go(goal); else for (let i = 0; i <= goal; i++) { go(i); await c.say(BUOI[i].d); } },
        ask: () => c.say(toB(goal)), reask: toB(goal), explain: async r => { await c.lit(sun, BUOI[r.at].d); }, brief: () => c.say(toB(goal)), after: () => c.lit(sun, BUOI[goal].d),
      });
    };
    const xepBuoi = () => c.order({
      key: 'xep-buoi', label: 'Xếp sáng, trưa, chiều, tối', slots: ['', '', '', ''], slotSize: [160, 176], items: BUOI.map((b, i) => ({ html: card(partPic(i), b.t), cls: 'LI-b', pos: i, i })),
      ask: () => c.say(P.parts), reask: P.parts, explain: async it => { await c.say([BUOI[it.i].d, P.partW]); }, brief: (it, pos) => c.say(BUOI[pos].d), placed: it => c.say(BUOI[it.i].d), after: () => c.say(P.partA),
    });
    // tờ lịch nhỏ tới ngày 20; off = ngày 1 rơi vào cột nào
    const Cal = (off, tag) => {
      const el = G.el('div', 'LI-cal'), hd = range(0, 6).map(i => { const h = G.el('div', 'hd', NO[i]); h.style.background = COL[i]; el.append(h); return h; }), cell = {};
      for (let i = 0; i < Math.ceil((20 + off) / 7) * 7; i++) { const n = i - off + 1; if (n > 0 && n < 21) { cell[n] = G.el(tag, '', n); el.append(cell[n]); } else el.append(G.el('span')); }
      const col = n => (n - 1 + off) % 7, up = async (n, end) => { const p = []; for (let k = n; k > 0; k -= 7) { cell[k].classList.add('path'); p.push(cell[k]); G.sfx('pop'); await c.nap(350); } if (end) await c.lit(hd[col(n)], name(col(n))); p.forEach(x => x.classList.remove('path')); };
      return { el, hd, cell, col, up };
    };
    const ngay = (n, off) => () => {
      const L = Cal(off, 'div'), ok = L.col(n), q = dateQ(n);
      return c.choice({ key: 'ngay-' + n, label: `Đọc lịch: ngày ${n} là thứ mấy`, scene: L.el, options: [ok, mod(ok + 1), mod(ok - 1)].map((i, k) => dayCard(i, !k)), ask: () => c.say(q), reask: q, explain: async o => { await c.lit(L.hd[o.i], name(o.i)); await c.say(P.cal); await c.lit(L.cell[n]); }, brief: async () => { await c.say(P.cal); await L.up(n, true); }, after: async () => { L.cell[n].classList.add('path'); await L.up(n, true); } });
    };
    const cot = (d, off) => () => {
      const L = Cal(off, 'button'), tg = Object.entries(L.cell).map(([n, el]) => ({ el, n: +n, ok: L.col(+n) === d }));
      return c.tap({ key: 'cot-' + SLUG[d], label: `Tìm hết các ngày ${D[d]} trên lịch`, scene: L.el, targets: tg, ask: () => c.say(colQ(d)), reask: colQ(d), explain: async t => { await c.lit(t.el, P.colW); await c.lit(L.hd[L.col(t.n)], name(L.col(t.n))); }, brief: async () => { await c.lit(L.hd[d], name(d)); }, after: () => c.lit(L.hd[d], P.colA) });
    };
    const kehoach = () => {
      const d = one(SWIM), [a, b] = any(['bong', 've'], 2), T = Street({ tag: 'button' }), mk = (e, at, clue) => { const el = G.el('button', 'LI-a', e); el.setAttribute('aria-label', 'Tranh'); return { el, at, clue }; };
      const items = [mk('🏊', d, swim(d)), mk(PLAY[a][0], d + 1, aft(a)), mk(PLAY[b][0], d - 1, bef(b))];
      return xep(T, items, {
        key: 'kehoach-' + SLUG[d], label: `Kế hoạch tuần: bơi ${D[d]}, ${PLAY[a][1]} hôm sau, ${PLAY[b][1]} hôm trước`, slots: range(0, 6), ask: async () => { await c.say(P.plan); for (const x of items) await c.lit(x.el, x.clue); }, reask: P.plan,
        explain: async r => { const x = items.find(y => r.bad.includes(y)); await c.lit(T.H[r.where(x)], name(r.where(x))); await c.say(P.no); await c.lit(x.el, x.clue); }, brief: async () => { for (const x of items) await c.lit(x.el, x.clue); }, after: async () => { for (const x of [...items].sort((p, q) => p.at - q.at)) await c.lit(T.H[x.at], name(x.at)); await c.say(P.planA); },
      });
    };

    if (lv === 1) { const [p, q] = any(range(1, 5), 2); return [bien(2), tim(one(range(1, 6))), buoc(1, p), troi(one([1, 2, 3])), buoc(-1, q)]; }
    if (lv === 2) { const w = Math.random() < .5, [p, q] = any(range(1, 5), 2); return [bien(5), kin(1, w ? 6 : p), xepBuoi, kin(-1, w ? q : 0), xe(one(range(0, 6)), one(TOI)), kin(one([1, -1]), one(range(1, 5).filter(i => i !== p && i !== q)))]; }
    const [p, q, r] = any(range(0, 6), 3);
    return [kin(2, p), ngay(one(DATES), one(range(0, 6))), nguoc(true, q), kehoach, cot(one(range(0, 6)), one(range(0, 6))), nguoc(false, r)];
  }

  const all = range(0, 6);
  G.Q.add({
    id: 'lich', fresh: true, area: 'toan', skill: 'toan.lich', trains: ['so.tia', 'kn.kehoach'],
    title: 'Bảy Ngôi Nhà', icon: '📅', who: '🐿️',
    story: h => `${h} ơi, mỗi đêm Sóc ngủ ở một nhà. Giúp Sóc nhé!`,
    goals: ['Mình tìm nhà của hôm qua và ngày mai nhé.', 'Biển nhà bị che. Mình nhớ thứ tự các ngày nhé.', 'Thử thách khó đây! Mình đọc lịch và xếp kế hoạch nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...all.flatMap(i => [name(i), today(i), tmr(i), yest(i), colQ(i)]), ...range(1, 6).map(find), ...DATES.map(dateQ), ...SWIM.map(swim), ...TOI.map(tear), ...BUOI.map(b => b.d), ...[1, 2, 3].map(toB), ...['bong', 've'].flatMap(a => [aft(a), bef(a)])])],
  });
})();

