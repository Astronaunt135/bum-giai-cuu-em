// ===== Bài chữ: 'cards' (Rừng Thẻ Chữ) + 'hunt' (Hang Khủng Long) =====
(function () {
  const G = window.G;
  const STOP = { stop: true };

  // ---------- tiện ích dùng chung
  const NAME = { e: 'e', 'ê': 'ê', 'ă': 'á', 'â': 'ớ', 'ư': 'ư', a: 'a', o: 'o', 'ô': 'ô', 'ơ': 'ơ', u: 'u', i: 'i', y: 'i dài',
    b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', g: 'gờ', h: 'hờ', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', p: 'pờ', q: 'quờ', r: 'rờ', s: 'sờ', t: 'tờ', v: 'vờ', x: 'xờ' };
  // bỏ dấu thanh, giữ dấu mũ/trăng/móc: "ế" -> "ê", "ậ" -> "â"
  const base = ch => ch.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
  const PAIRS = {
    ee: ['e', 'ê'],
    aa: ['ă', 'â'],
    au: ['â', 'ư'],
  };
  const WORDS = {
    'e': [['bé', '👶'], ['mèo', '🐱'], ['mẹ', '👩'], ['chè', '🍧'], ['xe', '🚗'], ['kẹo', '🍬'], ['kéo', '✂️'], ['kem', '🍦'], ['đèn', '💡'], ['tre', '🎋']],
    'ê': [['bê', '🐮'], ['dế', '🦗'], ['ghế', '🪑'], ['lê', '🍐'], ['dê', '🐐'], ['nến', '🕯️'], ['đêm', '🌙'], ['bếp', '🍳'], ['lều', '⛺'], ['khế', '⭐']],
    'ă': [['khăn', '🧣'], ['trăng', '🌙'], ['mắt', '👀'], ['bắp', '🌽'], ['cặp', '🎒'], ['tắm', '🛁'], ['răng', '🦷'], ['rắn', '🐍'], ['chăn', '🛏️'], ['bắt', '🤲']],
    'â': [['cân', '⚖️'], ['sâu', '🐛'], ['gấu', '🐻'], ['mây', '☁️'], ['cây', '🌳'], ['chân', '🦶'], ['nấm', '🍄'], ['dâu', '🍓'], ['cầu', '🌉'], ['sấm', '⛈️']],
    'ư': [['cưa', '🪚'], ['sữa', '🥛'], ['mưa', '🌧️'], ['dừa', '🥥'], ['ngựa', '🐴'], ['cửa', '🚪'], ['lửa', '🔥'], ['trứng', '🥚'], ['rừng', '🌲'], ['gừng', '🫚']],
  };
  // Cặp chữ dễ nhầm: bố mẹ chọn cố định trong cài đặt (state.pairFix), không thì mỗi lần chơi xong tự đổi sang cặp kế.
  const TURN = { cards: ['ee', 'aa', 'au'], hunt: ['ee', 'aa'] };       // hunt tìm chữ ê hoặc â nên chỉ cần hai cặp
  const turnOf = id => (G.LS.get('pair_turn', {}) || {})[id] | 0;
  const curPair = id => (G.state.pairFix && PAIRS[G.state.pair] ? G.state.pair : TURN[id][turnOf(id) % TURN[id].length]);
  const turning = (id, api) => Object.assign({}, api, { done: r => { G.LS.set('pair_turn', { ...G.LS.get('pair_turn', {}), [id]: turnOf(id) + 1 }); return api.done(r); } });

  // ---------- dạy khi sai: tách tiếng, vẽ chữ có mũ/râu rời để làm nổi bật
  const ONS = ['ngh', 'ng', 'nh', 'ch', 'tr', 'kh', 'gh', 'ph', 'th', 'gi', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
  const ONAME = { ngh: 'ngờ', ng: 'ngờ', nh: 'nhờ', ch: 'chờ', tr: 'trờ', kh: 'khờ', gh: 'gờ', ph: 'phờ', th: 'thờ', gi: 'giờ', qu: 'quờ', k: 'cờ' };
  const split = w => { const o = ONS.find(x => w.startsWith(x)) || ''; return [o, w.slice(o.length)]; };
  const onName = o => ONAME[o] || NAME[o] || o;
  const DECOMP = { 'ê': ['e', 'hat'], 'â': ['a', 'hat'], 'ô': ['o', 'hat'], 'ă': ['a', 'breve'], 'ư': ['u', 'horn'], 'ơ': ['o', 'horn'] };
  const MARK = {
    hat: '<svg class="mk mk-hat" viewBox="0 0 100 60"><polyline points="12,54 50,10 88,54"/></svg>',
    breve: '<svg class="mk mk-breve" viewBox="0 0 100 60"><path d="M12 12 Q50 72 88 12"/></svg>',
    horn: '<svg class="mk mk-horn" viewBox="0 0 50 60"><path d="M6 56 Q8 16 42 8"/></svg>',
  };
  // chữ lớn: thân chữ + dấu mũ/trăng/râu là hình riêng (tô hồng, nhún nhảy)
  const lv = (ch, cls = '') => { const d = DECOMP[ch]; return `<span class="LL-lv ${cls}"><span class="lb">${d ? d[0] : ch}</span>${d ? MARK[d[1]] : ''}</span>`; };
  const SPAM = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const FAST_MS = 600;
  const AGAIN_FIND = 'Con tìm lại nhé.';
  const POINT = 'Con tìm trong câu này nhé.';

  function artInto(el, place, fallback) {
    let r = null;
    try { if (window.ART && ART.bg) r = ART.bg(place); } catch (e) { r = null; }
    if (r == null || r === '') { el.style.background = fallback; return; }
    if (typeof r === 'string') {
      if (r.trim().startsWith('<')) { const d = G.el('div', 'LL-bg', r); el.prepend(d); }
      else el.style.background = r;
    } else if (r instanceof Node) { const d = G.el('div', 'LL-bg'); d.appendChild(r); el.prepend(d); }
  }
  function dino(el) {
    let r = null;
    try { if (window.ART && ART.dino) r = ART.dino(); } catch (e) { r = null; }
    if (typeof r === 'string' && r.trim()) el.innerHTML = r.trim().startsWith('<') ? r : r;
    else if (r instanceof Node) el.appendChild(r);
    else el.innerHTML = '<div class="LL-dinoemo">🦖</div>';
  }

  const CSS = `
.LL-root{position:absolute;inset:0;overflow:hidden;font-family:inherit}
.LL-bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.LL-bg>svg,.LL-bg>img{width:100%;height:100%;display:block;object-fit:cover}
.LL-home{position:absolute;left:16px;top:14px;z-index:20;width:88px;height:88px;border-radius:50%;background:#fffaf0;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.LL-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.85);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.LL-prog span{font-size:36px;filter:grayscale(1) opacity(.35);transition:filter .3s,transform .3s}
.LL-prog span.on{filter:none;transform:scale(1.15)}
.LL-dino{position:absolute;z-index:6;width:230px;height:230px;pointer-events:none}
.LL-dino>svg,.LL-dino>img{width:100%;height:100%}
.LL-dino.talk{animation:LL-bob .5s infinite alternate}
@keyframes LL-bob{to{transform:translateY(-8px) rotate(-2deg)}}
.LL-dinoemo{font-size:170px;line-height:230px;text-align:center;transform:scaleX(-1)}
.LL-big{position:absolute;z-index:12;font-size:44px;font-weight:900}
/* cards */
.LL-branch{position:absolute;left:150px;right:150px;top:150px;height:40px;border-radius:30px;background:linear-gradient(#a0652e,#7a4a1e);box-shadow:0 6px 0 rgba(0,0,0,.2);z-index:3}
.LL-branch::before,.LL-branch::after{content:"🍃";position:absolute;top:-30px;font-size:46px}
.LL-branch::before{left:30px}.LL-branch::after{right:30px;transform:scaleX(-1)}
.LL-cards{position:absolute;top:170px;left:0;right:0;display:flex;justify-content:center;gap:120px;z-index:4}
.LL-cardw{display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:LL-swing 3s ease-in-out infinite alternate}
.LL-cardw:nth-child(2){animation-delay:-1.5s}
@keyframes LL-swing{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.LL-rope{width:8px;height:50px;background:#8a5a2b;border-radius:4px}
.LL-card{width:280px;height:330px;border-radius:40px;background:#fffaf0;border:10px solid #2b2140;font-size:240px;font-weight:900;line-height:300px;text-align:center;box-shadow:0 12px 0 rgba(0,0,0,.2);font-family:"Nunito","Arial Rounded MT Bold",Arial,sans-serif;padding:0;color:#2b2140}
.LL-card.c0{background:#fff1a8}.LL-card.c1{background:#ffd3e0}
.LL-card.ok{background:#b8f5a0!important;animation:LL-pop .5s}
.LL-card.no{animation:g-shake .35s}
.LL-card.hint{animation:LL-glow 1s infinite alternate}
@keyframes LL-glow{to{box-shadow:0 0 0 18px rgba(255,210,63,.8),0 12px 0 rgba(0,0,0,.2)}}
@keyframes LL-pop{50%{transform:scale(1.12)}}
.LL-word{position:absolute;right:40px;bottom:30px;z-index:8;width:250px;height:250px;border-radius:50%;background:#fffaf0;border:8px solid #ffd23f;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 8px 0 rgba(0,0,0,.15)}
.LL-word .em{font-size:110px;line-height:1.05}
.LL-word .tx{min-height:60px;font-size:52px;font-weight:900;font-family:"Nunito",Arial,sans-serif}
.LL-word.show{animation:LL-pop .5s}
.LL-ear{position:absolute;right:300px;bottom:70px;z-index:8;width:110px;height:110px;border-radius:50%;background:#ffd23f;font-size:56px;box-shadow:0 6px 0 rgba(0,0,0,.2)}
/* hunt */
.LL-page{position:absolute;left:290px;right:24px;top:112px;bottom:22px;z-index:5;background:#fffaf0;border-radius:36px;border:8px solid #2b2140;box-shadow:0 12px 0 rgba(0,0,0,.25);padding:18px 28px;display:flex;overflow:hidden}
.LL-story{margin:auto 0;font-size:46px;line-height:1.65;font-weight:800;font-family:"Nunito",Arial,sans-serif;color:#2b2140}
.LL-sent{display:block;border-radius:16px;padding:0 8px;transition:background .3s}
.LL-sent.reading{background:#fff1a8}
.LL-w{display:inline-block;white-space:nowrap;margin-right:.32em}
.LL-ch{display:inline-block;position:relative;padding:0 1px;border-radius:12px;cursor:pointer}
.LL-ch.found{color:#d6336c}
.LL-ch.found::after{content:"";position:absolute;left:-10px;right:-10px;top:4px;bottom:0;border:6px solid #ff7aa2;border-radius:50%;animation:LL-circ .45s ease-out}
@keyframes LL-circ{from{transform:scale(2.2);opacity:0}to{transform:scale(1);opacity:1}}
.LL-ch.nope{animation:g-shake .35s;color:#999}
.LL-ch.wig{animation:LL-wig .5s 4;background:#fff1a8}
@keyframes LL-wig{25%{transform:rotate(-14deg) scale(1.2)}75%{transform:rotate(14deg) scale(1.2)}}
.LL-story.g-locked{opacity:1;filter:none}
.LL-side{position:absolute;left:14px;top:120px;width:272px;bottom:24px;z-index:5;display:flex;flex-direction:column;align-items:center;gap:10px}
.LL-target{width:160px;height:160px;border-radius:32px;background:#fffaf0;border:8px solid #ff7aa2;font-size:130px;font-weight:900;line-height:140px;text-align:center;font-family:"Nunito",Arial,sans-serif;box-shadow:0 8px 0 rgba(0,0,0,.2)}
.LL-scene{font-size:46px;background:rgba(255,250,240,.8);border-radius:24px;padding:4px 10px;text-align:center;line-height:1.2}
.LL-hint{width:110px;height:110px;border-radius:50%;background:#ffd23f;font-size:60px;box-shadow:0 6px 0 rgba(0,0,0,.2)}
.LL-side .LL-dino{position:relative;width:200px;height:200px}
.LL-side .LL-dinoemo{font-size:140px;line-height:200px}
/* dạy khi sai */
.LL-lv{position:relative;display:inline-block;font-size:var(--s,150px);line-height:1;font-weight:900;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:#2b2140}
.LL-lv .lb{display:inline-block}
.LL-lv .mk{position:absolute;overflow:visible;fill:none;stroke:#e8457a;stroke-width:13;stroke-linecap:round;stroke-linejoin:round;animation:LL-mk .7s ease-in-out infinite alternate}
.LL-lv .mk-hat,.LL-lv .mk-breve{left:50%;width:.42em;height:.25em;margin-left:-.21em;top:.1em}
.LL-lv .mk-horn{right:-.16em;top:.2em;width:.2em;height:.24em}
@keyframes LL-mk{from{transform:translateY(0) scale(1)}to{transform:translateY(-.08em) scale(1.18)}}
.LL-lv.dim{opacity:.35}
.LL-ex{position:absolute;left:200px;right:200px;top:118px;z-index:25;background:#fffaf0;border:8px solid #2b2140;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.25);padding:14px 24px 18px;display:flex;flex-direction:column;align-items:center;gap:6px;animation:LL-pop .45s}
.LL-ex.out{opacity:0;transform:scale(.9);transition:all .25s}
.LL-exw{display:flex;align-items:center;gap:26px}
.LL-exw .em{font-size:120px;line-height:1}
.LL-word2{font-size:150px;line-height:1.05;font-weight:900;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:#2b2140;display:flex}
.LL-word2>span{border-radius:26px;padding:0 10px;transition:background .2s,transform .2s}
.LL-word2>span.lit{background:#fff1a8;transform:translateY(-8px)}
.LL-word2 .k{display:inline-block;color:#e8457a}
.LL-word2 .k.bob{animation:LL-wig .5s 3}
.LL-exc{display:flex;gap:70px;align-items:flex-end}
.LL-exc>div{display:flex;flex-direction:column;align-items:center;border-radius:30px;padding:4px 30px 8px;border:6px solid transparent;transition:all .2s}
.LL-exc>div.lit{border-color:#ffd23f;background:#fff6cc;transform:scale(1.08)}
.LL-exc .cap{font-size:44px;line-height:1}
.LL-hand{position:absolute;z-index:26;font-size:96px;pointer-events:none;animation:LL-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes LL-hand{from{transform:translateY(0)}to{transform:translateY(-24px)}}
.LL-cardw.reshuf{animation:LL-reshuf .5s ease-out}
@keyframes LL-reshuf{0%{transform:translateY(-60px) scale(.8);opacity:0}100%{transform:none;opacity:1}}
.LL-sent.point{background:#fff1a8;animation:LL-point .6s ease-in-out infinite alternate}
@keyframes LL-point{from{box-shadow:0 0 0 2px #ffd23f}to{box-shadow:0 0 0 9px #ffd23f}}
.LL-ch.wig{animation:LL-wig .5s 6;background:#fff1a8;color:#e8457a;box-shadow:0 0 0 6px #ffd23f}
.LL-cmp{position:absolute;left:330px;right:60px;top:170px;z-index:25;background:#fffaf0;border:8px solid #2b2140;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.3);padding:16px;display:flex;justify-content:center;gap:90px;animation:LL-pop .45s}
.LL-cmp>div{display:flex;flex-direction:column;align-items:center;border-radius:30px;padding:0 34px 10px;border:6px solid transparent;transition:all .2s}
.LL-cmp>div.lit{border-color:#ffd23f;background:#fff6cc;transform:scale(1.06)}
.LL-cmp .cap{font-size:64px;line-height:1}
.LL-toast{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:30;font-size:150px;pointer-events:none;animation:LL-pop .6s}
`;
  function ensureCss() { if (!document.getElementById('LL-css')) { const s = document.createElement('style'); s.id = 'LL-css'; s.textContent = CSS; document.head.appendChild(s); } }

  // khung bài: nút nhà, an toàn khi thoát giữa chừng
  function frame(stage, api, place, fallback) {
    ensureCss();
    stage.innerHTML = '';
    const root = G.el('div', 'LL-root'); stage.appendChild(root);
    artInto(root, place, fallback);
    let dead = false;
    const home = G.el('button', 'LL-home', '🏠'); root.appendChild(home);
    home.onclick = () => { dead = true; G.stop(); G.sfx('tap'); api.quit(); };
    const chk = () => { if (dead || !root.isConnected) throw STOP; };
    const dEl = G.el('div', 'LL-dino');
    const wrap = fn => async (...a) => { chk(); dEl.classList.add('talk'); try { await fn(...a); } finally { dEl.classList.remove('talk'); } chk(); };
    const F = {
      root, dEl, chk,
      say: wrap(t => G.say(t)), ask: wrap((t, b, o) => G.askWait(t, b, o)),
      cheer: wrap(() => G.cheer()), retry: wrap(() => G.retry()),
      sleep: async ms => { chk(); await G.sleep(ms); chk(); },
      prog(icon, n) { const p = G.el('div', 'LL-prog'); for (let i = 0; i < n; i++) p.appendChild(G.el('span', '', icon)); root.appendChild(p); return k => [...p.children].forEach((s, i) => s.classList.toggle('on', i < k)); },
      go(main) { main().catch(e => { if (e !== STOP) console.error(e); }); },
    };
    dino(dEl);
    return F;
  }

  // ======================= BÀI 1: RỪNG THẺ CHỮ =======================
  const C = {
    intro: p => `Rừng Thẻ Chữ! Trên cành cây có hai thẻ chữ: chữ ${NAME[PAIRS[p][0]]} và chữ ${NAME[PAIRS[p][1]]}.`,
    how: 'Con nghe tiếng thật kỹ, rồi chạm vào thẻ chữ có trong tiếng đó nhé.',
    q: (p, w) => `Tiếng ${w}. Tiếng ${w} có chữ ${NAME[PAIRS[p][0]]} hay chữ ${NAME[PAIRS[p][1]]}?`,
    again: w => `Con nghe lại nhé: tiếng ${w}.`,
    hint: (w, v) => `Tiếng ${w} có chữ ${NAME[v]}. Con chạm vào thẻ chữ ${NAME[v]} nhé.`,
    after: (w, v) => `Đúng rồi, tiếng ${w} có chữ ${NAME[v]}.`,
    end: 'Con giỏi quá! Mình đã đi qua Rừng Thẻ Chữ rồi!',
    word: w => `Tiếng ${w}.`,
    has: (w, v) => `Tiếng ${w} có chữ ${NAME[v]}.`,
  };
  // so sánh hai chữ của cặp (đọc lần lượt, chữ tương ứng sáng lên)
  const CONTRAST = {
    ee: ['Chữ e không có mũ.', 'Chữ ê có cái mũ nhọn.'],
    aa: ['Chữ á có mũ hình trăng khuyết.', 'Chữ ớ có mũ nhọn.'],
    au: ['Chữ ớ có mũ nhọn.', 'Chữ ư có cái râu.'],
  };
  const ROUNDS = 10;
  const ASK_CARD = 'Tiếng này có chữ nào?';

  // Sổ học (LEARN.md): mỗi tiếng một câu. Thẻ ôn vẫn nghe tiếng rồi chọn chữ.
  // ă, â, ư luôn đứng chung một bộ (chữ nào cũng có lúc đúng); e, ê thêm một chữ lạ đổi theo từng tiếng.
  const chHtml = (t, px) => `<span style="font-size:${px}px;font-weight:900;line-height:1.15;color:#2b2140;white-space:nowrap">${t}</span>`;
  const CLUE = { e: CONTRAST.ee[0], 'ê': CONTRAST.ee[1], 'ă': CONTRAST.aa[0], 'â': CONTRAST.aa[1], 'ư': CONTRAST.au[1] };
  const wordLv = (w, v) => (/[uy]$/.test(w) && v === 'â' ? 3 : 'eê'.includes(v) && base(w).endsWith(v) ? 1 : 2);   // âu, ây khó nghe ra chữ â nhất
  G.learn.bank('cards', {
    items: () => Object.keys(WORDS).flatMap(v => WORDS[v].map(([w]) => ({ id: 'cards:' + w, skill: 'tv.chu', label: `Nghe tiếng “${w}”: chữ ${v}`, lv: wordLv(w, v) }))),
    card: id => {
      const w = id.split(':')[1], v = Object.keys(WORDS).find(k => WORDS[k].some(x => x[0] === w)), i = WORDS[v].findIndex(x => x[0] === w);
      const set = 'eê'.includes(v) ? ['e', 'ê', ['i', 'a', 'ư'][i % 3]] : ['ă', 'â', 'ư'], [o, rime] = split(w);
      return {
        ask: [C.word(w), ASK_CARD],
        show: `<span style="font-size:170px;line-height:1.15">${WORDS[v][i][1]}</span>`,
        opts: set.map(x => ({ html: chHtml(x, 120), ok: x === v })),
        why: [onName(o), rime, C.has(w, v), CLUE[v]],
        brief: [C.has(w, v), CLUE[v]],
      };
    },
  });

  G.registerLesson({
    id: 'cards', title: 'Rừng Thẻ Chữ', place: 'forest', icon: '🌳',
    phrases() {
      const out = ['Mình làm xong việc này đã!', C.how, C.end, ASK_CARD];
      for (const p of Object.keys(PAIRS)) {
        out.push(C.intro(p));
        out.push(...CONTRAST[p]);
        for (const v of PAIRS[p]) for (const [w] of WORDS[v]) {
          const [o, r] = split(w);
          out.push(C.word(w), C.q(p, w), C.hint(w, v), C.after(w, v), C.has(w, v), w, r);
          if (o) out.push(onName(o));
        }
      }
      out.push(SPAM);
      return [...new Set(out)];
    },
    run(stage, api) {
      api = turning('cards', api);
      const F = frame(stage, api, 'forest', 'linear-gradient(#7fd3ff 0%,#bdeaff 55%,#7ed957 56%,#4fb83a 100%)');
      const { root } = F;
      const p = curPair('cards'), [v0, v1] = PAIRS[p];
      root.appendChild(G.el('div', 'LL-branch'));
      const cardsBox = G.el('div', 'LL-cards'); root.appendChild(cardsBox);
      const cards = [v0, v1].map((v, i) => {
        const w = G.el('div', 'LL-cardw'); w.appendChild(G.el('div', 'LL-rope'));
        const b = G.el('button', 'LL-card c' + i, v); b.dataset.v = v; w.appendChild(b); cardsBox.appendChild(w); return b;
      });
      F.dEl.style.cssText = 'left:20px;bottom:10px'; root.appendChild(F.dEl);
      const wordBox = G.el('div', 'LL-word', '<div class="em">👂</div><div class="tx"></div>'); root.appendChild(wordBox);
      const ear = G.el('button', 'LL-ear', '🔊'); root.appendChild(ear);
      const setProg = F.prog('🍃', ROUNDS);
      let curWord = null, pick = null;
      ear.onclick = () => { if (curWord && !G.isSpeaking()) G.say(`Tiếng ${curWord}.`); };
      cards.forEach(b => b.onclick = () => { if (b.disabled || !pick) return; G.sfx('tap'); const f = pick; pick = null; f(b); });
      const waitCard = () => new Promise(r => { pick = r; });

      // chọn 5 từ mỗi nguyên âm, trộn
      const list = G.shuffle([...G.shuffle(WORDS[v0]).slice(0, 5).map(x => [...x, v0]), ...G.shuffle(WORDS[v1]).slice(0, 5).map(x => [...x, v1])]);
      const lockC = on => cards.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      let openAt = 0, spamWarned = false, hand = null;
      const dropHand = () => { if (hand) { hand.remove(); hand = null; } };

      // giảng giải: tách tiếng + chữ khoá nhún nhảy + so sánh mũ/râu
      async function explain(w, em, v) {
        const [o, r] = split(w);
        const ki = [...r].findIndex(ch => base(ch) === v);
        const rHtml = [...r].map((ch, i) => i === ki ? `<span class="k">${ch}</span>` : ch).join('');
        const ex = G.el('div', 'LL-ex', `<div class="LL-exw"><div class="em">${em}</div><div class="LL-word2">${o ? `<span class="on">${o}</span>` : ''}<span class="ri">${rHtml}</span></div></div>
          <div class="LL-exc">${[v0, v1].map(x => `<div data-x="${x}">${lv(x, x === v ? '' : 'dim')}<div class="cap">${x === v ? '✅' : '❌'}</div></div>`).join('')}</div>`);
        root.appendChild(ex);
        const W = ex.querySelector('.LL-word2'), parts = [...W.children], lit = els => parts.forEach(e => e.classList.toggle('lit', els.includes(e)));
        lit(parts); await F.say(C.word(w));
        if (o) { lit([parts[0]]); await F.say(onName(o)); }
        lit([parts[parts.length - 1]]); await F.say(r);
        lit(parts); await F.say(w); lit([]);
        const k = W.querySelector('.k'); if (k) k.classList.add('bob');
        await F.say(C.has(w, v));
        const boxes = [...ex.querySelectorAll('.LL-exc>div')];
        for (let j = 0; j < 2; j++) {
          boxes.forEach((b, q) => { b.classList.toggle('lit', q === j); b.querySelector('.LL-lv').classList.toggle('dim', q !== j); });
          await F.say(CONTRAST[p][j]);
        }
        ex.classList.add('out'); await F.sleep(260); ex.remove();
      }
      // đổi chỗ thẻ (ngẫu nhiên) để bấm theo thứ tự cũ không ăn
      async function reshuffle() {
        const ws = [...cardsBox.children];
        G.shuffle(ws).forEach(x => { cardsBox.appendChild(x); x.classList.remove('reshuf'); void x.offsetWidth; x.classList.add('reshuf'); });
        G.sfx('pop'); await F.sleep(520); ws.forEach(x => x.classList.remove('reshuf'));
      }
      const asked = async (t) => { await F.ask(t, cards); openAt = performance.now(); };

      F.go(async () => {
        lockC(true);
        await F.say(['Mình làm xong việc này đã!', C.intro(p), C.how]);
        let firstTry = 0;
        for (let i = 0; i < list.length; i++) {
          const [w, em, v] = list[i];
          curWord = w;
          wordBox.querySelector('.em').textContent = em; wordBox.querySelector('.tx').textContent = ''; wordBox.dataset.ans = v;
          wordBox.classList.remove('show'); void wordBox.offsetWidth; wordBox.classList.add('show');
          cards.forEach(b => b.classList.remove('ok', 'no', 'hint'));
          G.learn.q('cards:' + w);
          await asked(C.q(p, w));
          let wrong = 0, guided = false;
          for (;;) {
            const b = await waitCard(); F.chk();
            if (performance.now() - openAt < FAST_MS) {          // chạm quá nhanh: không tính
              if (!spamWarned) { spamWarned = true; lockC(true); await F.say(SPAM); lockC(false); }
              openAt = performance.now(); continue;
            }
            if (b.dataset.v === v) {
              b.classList.add('ok'); if (!wrong) firstTry++; wordBox.querySelector('.tx').textContent = w;
              dropHand(); lockC(true); b.classList.remove('g-locked');
              await F.cheer(); await F.say(C.after(w, v));
              break;
            }
            b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
            if (guided) { G.sfx('wrong'); continue; }          // đang chỉ tay: chỉ lắc, không phạt thêm
            wrong++;
            lockC(true);
            await F.retry();                                      // Quái Mây tấn công (battle.js)
            await explain(w, em, v);
            if (wrong >= 2) {
              guided = true;
              const good = cards.find(c => c.dataset.v === v); good.classList.add('hint');
              hand = G.el('div', 'LL-hand', '👆'); good.parentElement.appendChild(hand);
              hand.style.cssText = 'left:50%;margin-left:-44px;top:372px';
              good.parentElement.style.position = 'relative';
              await asked(C.hint(w, v));
            } else {
              await reshuffle();
              await asked(C.q(p, w));
            }
          }
          setProg(i + 1);
          await F.sleep(400);
        }
        curWord = null;
        G.sfx('win'); G.burst();
        await F.say(C.end);
        api.done({ stars: firstTry >= 9 ? 3 : firstTry >= 6 ? 2 : 1 });
      });
    },
  });

  // ======================= BÀI 2: HANG KHỦNG LONG (săn chữ) =======================
  const STORY = [
    'Khủng long con tên là Bông.',
    'Bông thích ăn lá cây mềm và quả lê.',
    'Đêm đến, Bông nằm ngủ bên chân mẹ.',
    'Sáng ra, Bông dậy đi tìm bạn gấu.',
    'Bông thấy mây trên trời và vui lắm.',
  ];
  const NEED = 5;
  const tgtOf = p => (p === 'ee' ? 'ê' : 'â');
  const H = {
    intro: 'Hang Khủng Long! Con nghe truyện về bạn khủng long Bông nhé.',
    find: t => `Bây giờ con tìm chữ ${NAME[t]} trong truyện nhé. Tìm đủ năm chữ ${NAME[t]} là được năm quả trứng khủng long!`,
    got: t => `Đúng rồi, chữ ${NAME[t]}!`,
    wrong: (x, t) => `Chữ này là chữ ${NAME[x]}, con tìm chữ ${NAME[t]} nhé.`,
    hint: t => `Con nhìn chữ đang nhún nhảy nhé. Đó là chữ ${NAME[t]}.`,
    left: (n, t) => `Còn ${G.NUM[n]} chữ ${NAME[t]} nữa.`,
    end: t => `Con tìm đủ năm chữ ${NAME[t]} rồi! Năm quả trứng khủng long đã nở!`,
  };
  // đặc điểm từng chữ (khi bé chạm nhầm) + đặc điểm chữ cần tìm
  const HAS_HAT = { 'ê': 'e', 'â': 'a', 'ô': 'o' };
  const FEAT = x => {
    if (x === 'ă') return 'Chữ á có mũ hình trăng khuyết.';
    if (x === 'ơ' || x === 'ư') return `Chữ ${NAME[x]} có cái râu.`;
    if (HAS_HAT[x]) return `Chữ ${NAME[x]} cũng có mũ nhọn, nhưng thân là chữ ${NAME[HAS_HAT[x]]}.`;
    if ('aeiouy'.includes(x)) return `Chữ ${NAME[x]} không có mũ.`;
    return null;                                    // phụ âm: chỉ gọi tên
  };
  const TFEAT = { 'ê': 'Chữ ê là chữ e đội mũ nhọn.', 'â': 'Chữ ớ là chữ a đội mũ nhọn.' };
  const THIS = x => `Đây là chữ ${NAME[x]}.`;
  const storyLetters = () => { const s = new Set(); for (const ch of STORY.join('')) { const b = base(ch); if (NAME[b]) s.add(b); } return [...s]; };

  // Sổ học: mỗi lượt tìm được một chữ là một câu.
  // Tìm đúng ngay: ghi theo tiếng có chữ đó ('hunt:lê'). Chạm nhầm trước: ghi theo chữ bị nhầm ('hunt:ê-e'), để hôm sau ôn đúng chỗ nhầm.
  const HTGT = ['ê', 'â'];
  const ASK_HUNT = t => `Thẻ nào có chữ ${NAME[t]}?`;
  const isVow = x => !!FEAT(x);
  const mixId = (t, x) => `hunt:${t}-${isVow(x) ? x : 'pa'}`;                    // pa: mọi phụ âm
  const cleanW = w => w.toLowerCase().replace(/[.,!?]/g, '');
  const storyWords = t => [...new Set(STORY.join(' ').split(' ').map(cleanW))].filter(w => [...w].some(ch => base(ch) === t));
  // tiếng gần giống để bé phải nhìn kỹ dấu mũ và thân chữ
  const NEARW = {
    'tên': ['tem', 'tôn'], 'lê': ['le', 'lo'], 'mềm': ['mèo', 'mồm'], 'đêm': ['đem', 'đốm'], 'đến': ['đen', 'đón'], 'bên': ['bé', 'bón'], 'trên': ['tre', 'trơn'],
    'cây': ['cay', 'cô'], 'chân': ['chăn', 'chổi'], 'dậy': ['dạy', 'dội'], 'gấu': ['gạo', 'gối'], 'thấy': ['thay', 'thổi'], 'mây': ['may', 'môi'],
  };
  const NEARL = { 'ê': ['e', 'ô', 'â'], 'â': ['a', 'ă', 'ê'] };
  const MARKED = 'ăâêôơư';
  G.learn.bank('hunt', {
    items: () => HTGT.flatMap(t => [
      ...storyWords(t).map(w => ({ id: 'hunt:' + w, skill: 'tv.chu', label: `Tìm chữ ${t} trong “${w}”`, lv: w !== base(w) ? 3 : 2 })),
      ...storyLetters().filter(x => x !== t && isVow(x)).map(x => ({ id: mixId(t, x), skill: 'tv.chu', label: `Tìm chữ ${t}, không nhầm ${x}`, lv: MARKED.includes(x) ? 2 : 1 })),
      { id: `hunt:${t}-pa`, skill: 'tv.chu', label: `Tìm chữ ${t}, không nhầm phụ âm`, lv: 1 },
    ]),
    card: id => {
      const [k, x] = id.split(':')[1].split('-');
      let t = k, right = k, bad, px = 120;
      if (!x) { t = HTGT.find(h => storyWords(h).includes(k)); bad = NEARW[k]; px = 72; }
      else if (x === 'pa') bad = t === 'ê' ? ['c', 'ô'] : ['d', 'ă'];
      else { bad = [x, NEARL[t][MARKED.includes(x) ? 0 : 1 + x.charCodeAt(0) % 2]]; }   // luôn còn một chữ có dấu khác, để không đoán theo mũ
      const vow = w => [...w].map(base).find(isVow);
      const why = [TFEAT[t], ...new Set(bad.map(vow).filter(Boolean).map(FEAT))];
      return {
        ask: ASK_HUNT(t),
        show: '<span style="font-size:170px;line-height:1.15">🦕</span>',
        opts: [{ html: chHtml(right, px), ok: true }, ...bad.map(y => ({ html: chHtml(y, px) }))],
        why, brief: [TFEAT[t]],
      };
    },
  });

  G.registerLesson({
    id: 'hunt', title: 'Hang Khủng Long', place: 'cave', icon: '🦕',
    phrases() {
      const out = ['Mình làm xong việc này đã!', H.intro, ...STORY];
      for (const t of ['ê', 'â']) {
        out.push(H.find(t), H.got(t), H.hint(t), H.end(t));
        for (let n = 1; n < NEED; n++) out.push(H.left(n, t));
        out.push(TFEAT[t], ASK_HUNT(t));
        for (const x of storyLetters()) if (x !== t) { out.push(THIS(x)); const f = FEAT(x); if (f) out.push(f); }
      }
      out.push(AGAIN_FIND, POINT, SPAM);
      return [...new Set(out)];
    },
    run(stage, api) {
      api = turning('hunt', api);
      const F = frame(stage, api, 'cave', 'radial-gradient(ellipse at 50% 30%,#8a6fb0 0%,#5b4683 55%,#2b2140 100%)');
      const { root } = F;
      const t = tgtOf(curPair('hunt'));
      const setProg = F.prog('🥚', NEED);
      // cột trái
      const side = G.el('div', 'LL-side'); root.appendChild(side);
      side.appendChild(G.el('div', 'LL-target', t));
      side.appendChild(F.dEl);
      side.appendChild(G.el('div', 'LL-scene', '🌿🍐🌙<br>🐻☁️'));
      const hintB = G.el('button', 'LL-hint', '💡'); side.appendChild(hintB);
      // trang truyện
      const page = G.el('div', 'LL-page'); root.appendChild(page);
      const story = G.el('div', 'LL-story'); page.appendChild(story);
      const sents = STORY.map(s => {
        const se = G.el('span', 'LL-sent');
        for (const word of s.split(' ')) {
          const we = G.el('span', 'LL-w');
          for (const ch of word) {
            const c = G.el('span', 'LL-ch', ch); const b = base(ch);
            c.dataset.b = b; if (b === t) c.dataset.t = '1';
            we.appendChild(c);
          }
          se.appendChild(we);
        }
        story.appendChild(se); return se;
      });
      let found = 0, wrongN = 0, wrongRow = 0, open = false, busy = false, finish, openAt = 0, spamWarned = false;
      let asking = false;                              // sổ học: lượt này đã có lần chạm nhầm
      const reopen = () => { openAt = performance.now(); };
      const allDone = new Promise(r => { finish = r; });
      const unfound = () => [...story.querySelectorAll('.LL-ch[data-t]:not(.found)')];
      // so sánh chữ bé chạm nhầm với chữ cần tìm
      async function explain(x) {
        const cmp = G.el('div', 'LL-cmp', `<div>${lv(x)}<div class="cap">❌</div></div><div>${lv(t)}<div class="cap">✅</div></div>`);
        cmp.querySelectorAll('.LL-lv').forEach(e => e.style.setProperty('--s', '190px'));
        root.appendChild(cmp);
        const [bx, bt] = cmp.children;
        bx.classList.add('lit'); await F.say(THIS(x));
        const f = FEAT(x); if (f) await F.say(f);
        bx.classList.remove('lit'); bt.classList.add('lit'); await F.say(TFEAT[t]);
        cmp.remove();
      }
      story.addEventListener('click', async e => {
        const c = e.target.closest('.LL-ch'); if (!c || !open || busy) return;
        if (c.classList.contains('found')) { G.sfx('pop'); return; }
        const b = c.dataset.b;
        if (!NAME[b]) return;           // dấu câu
        if (performance.now() - openAt < FAST_MS) {          // chạm vội ngay sau khi mở: không tính
          if (!spamWarned) { spamWarned = true; busy = true; try { await F.say(SPAM); } catch (er) { return; } finally { busy = false; } }
          reopen(); return;
        }
        if (c.dataset.t) {
          wrongRow = 0;
          // chữ đang nhún nhảy là đã được chỉ sẵn: không tính là tự tìm ra
          if (!asking && !c.classList.contains('wig')) { G.learn.q('hunt:' + cleanW(c.closest('.LL-w').textContent)); asking = true; }
          if (asking) G.learn.answer(true);
          asking = false;
          story.querySelectorAll('.point').forEach(x => x.classList.remove('point'));
          c.classList.remove('wig'); c.classList.add('found'); found++; setProg(found);
          G.sfx('correct'); const r = c.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
          if (found >= NEED) { open = false; finish(); return; }
          busy = true;
          try { await F.say([H.got(t), H.left(NEED - found, t)]); } catch (er) { return; } finally { busy = false; reopen(); }
        } else {
          wrongN++; wrongRow++;
          if (!asking) { asking = true; G.learn.q(mixId(t, b)); }
          c.classList.remove('nope'); void c.offsetWidth; c.classList.add('nope'); setTimeout(() => c.classList.remove('nope'), 700);
          busy = true; hintB.disabled = true;
          try {
            await F.retry();                                  // Quái Mây tấn công (battle.js)
            await explain(b);
            story.querySelectorAll('.point').forEach(x => x.classList.remove('point'));
            const left = unfound();
            if (wrongRow >= 2) {                              // sai 2 lần liền: chỉ hẳn một chữ
              const mine = left.filter(x => x.closest('.LL-sent') === c.closest('.LL-sent'));
              const g = (mine.length ? mine : left)[0];
              if (g) { story.querySelectorAll('.wig').forEach(x => x.classList.remove('wig')); void g.offsetWidth; g.classList.add('wig'); }
              await F.say(H.hint(t));
            } else {                                          // chỉ câu còn chữ cần tìm (không lộ chữ)
              const sentOf = x => x.closest('.LL-sent');
              const here = left.find(x => sentOf(x) === sentOf(c));
              const sn = sentOf(here || left[0]);
              if (sn) { void sn.offsetWidth; sn.classList.add('point'); }
              await F.say([POINT, AGAIN_FIND]);
            }
          } catch (er) { return; } finally { busy = false; hintB.disabled = false; reopen(); }
        }
      });
      hintB.onclick = async () => {
        if (!open || busy) return;
        G.sfx('tap');
        const c = G.shuffle([...story.querySelectorAll('.LL-ch[data-t]:not(.found)')])[0]; if (!c) return;
        story.querySelectorAll('.wig').forEach(x => x.classList.remove('wig'));
        void c.offsetWidth; c.classList.add('wig'); wrongN += 0.5;
        busy = true;
        try { await F.say(H.hint(t)); } catch (er) { return; } finally { busy = false; reopen(); }
      };
      F.go(async () => {
        hintB.disabled = true; hintB.classList.add('g-locked');
        await F.say(['Mình làm xong việc này đã!', H.intro]);
        for (let i = 0; i < sents.length; i++) {
          sents.forEach((s, j) => s.classList.toggle('reading', j === i));
          await F.say(STORY[i]);
        }
        sents.forEach(s => s.classList.remove('reading'));
        await F.ask(H.find(t), [hintB, story]);
        open = true; reopen();
        await allDone; F.chk();
        G.sfx('win');
        const toast = G.el('div', 'LL-toast', '🐣🐣🐣🐣🐣'); root.appendChild(toast);
        await F.say(H.end(t));
        await F.sleep(600);
        api.done({ stars: wrongN <= 2 ? 3 : wrongN <= 5 ? 2 : 1 });
      });
    },
  });
})();


// ===== Bài "Làng Ghép Chữ" (id: build) — ghép chữ cái + dấu thành tiếng: ba, mẹ, cá, bà, bé, cờ ... =====
(function () {
  // [từ, hình, các ô đúng, chữ gây nhiễu]
  const WORDS = [
    { w: 'ba', pic: '👨', parts: ['b', 'a'], extra: ['m', 'à'] },
    { w: 'mẹ', pic: '👩', parts: ['m', 'ẹ'], extra: ['b', 'e'] },
    { w: 'cá', pic: '🐟', parts: ['c', 'á'], extra: ['a', 'b'] },
    { w: 'bà', pic: '👵', parts: ['b', 'à'], extra: ['á', 'm'] },
    { w: 'bé', pic: '👶', parts: ['b', 'é'], extra: ['ẹ', 'c'] },
    { w: 'cờ', pic: '🚩', parts: ['c', 'ờ'], extra: ['ơ', 'm'] },
    { w: 'bò', pic: '🐄', parts: ['b', 'ò'], extra: ['o', 'c'] },
  ];
  // tên đọc của từng chữ (mỗi chữ là một câu đọc riêng)
  const SOUND = { b: 'bờ', m: 'mờ', c: 'cờ', a: 'a', 'á': 'á', 'à': 'à', e: 'e', 'é': 'é', 'ẹ': 'ẹ', o: 'o', 'ò': 'ò', 'ơ': 'ơ', 'ờ': 'ờ' };
  const TRAY = ['b', 'm', 'c', 'a', 'á', 'à', 'e', 'é', 'ẹ', 'o', 'ò', 'ơ', 'ờ'];
  const DICT = { ba: '👨', 'bà': '👵', 'bá': '', 'bé': '👶', 'bò': '🐄', 'bơ': '🥑', 'bờ': '🏞️', me: '🌰', 'mẹ': '👩', 'má': '👩', 'mà': '', 'mò': '', 'mơ': '🍑', 'mờ': '', ca: '🎤', 'cá': '🐟', 'cà': '🍆', co: '', 'cò': '🦩', 'cơ': '', 'cờ': '🚩' };
  const FREE_TRIES = 3;

  const P = {
    hello: h => `Chào ${h}! Đây là Làng Ghép Chữ.`,
    how: 'Con nhìn hình, nghe đọc, rồi đặt chữ vào ô nhé.',
    howTap: 'Con kéo chữ vào ô, hoặc chạm vào chữ cũng được.',
    listen: w => `Con nghe nhé: ${w}.`,
    build: w => `Con ghép chữ ${w} nhé.`,
    readAlong: w => `Con đọc to theo nhé: ${w}.`,
    freeIntro: 'Bây giờ con tự ghép từ mới nhé!',
    freeHow: 'Con chọn hai chữ, rồi bấm nút xanh.',
    needTwo: 'Con đặt đủ hai ô nhé.',
    got: 'Con ghép được:',
    gotWord: w => `Con ghép được chữ ${w}!`,
    strange: 'Chữ này lạ quá, con thử chữ khác nhé.',
    again: 'Con ghép thêm chữ nữa nào.',
    end: 'Con giỏi quá! Xong Làng Ghép Chữ rồi!',
    first: s => `Chữ đầu là ${s}.`,
    second: s => `Chữ sau là ${s}.`,
    redo: 'Con ghép lại nhé.',
    glow: 'Con chạm vào chữ đang sáng nhé.',
    spam: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    // tự ghép: vì sao chưa thành tiếng (chữ đen = phụ âm, chữ hồng = vần)
    noPink: 'Hai chữ đều màu đen. Cần một chữ màu hồng ở ô sau nhé.',
    noBlack: 'Hai chữ đều màu hồng. Cần một chữ màu đen ở ô đầu nhé.',
    swap: 'Chữ màu đen phải đứng trước, chữ màu hồng đứng sau nhé.',
    // thẻ ôn (quái cũ quay lại)
    askSpell: 'Con chọn cách viết đúng nhé.',
  };
  const FAST_MS = 600;
  const hero = () => (G.state && G.state.heroName) || 'Bum';

  function phrases() {
    const out = ['Mình làm xong việc này đã!', P.hello(hero()), P.how, P.howTap, P.freeIntro, P.freeHow, P.needTwo, P.got, P.strange, P.again, P.end,
      P.redo, P.glow, P.spam, P.noPink, P.noBlack, P.swap, P.askSpell, ...Object.values(WHY)];
    for (const o of WORDS) out.push(P.first(SOUND[o.parts[0]]), P.second(SOUND[o.parts[1]]));
    for (const o of WORDS) out.push(o.w, P.listen(o.w), P.build(o.w), P.readAlong(o.w));
    for (const k of Object.keys(DICT)) out.push(k, P.gotWord(k));
    for (const k of Object.keys(SOUND)) out.push(SOUND[k]);
    return [...new Set(out)];
  }

  // ---------- kho câu hỏi cho sổ học: một từ = một câu ----------
  // thẻ ôn: nghe tiếng, thấy hình, chọn cách viết đúng.
  // van: nhiễu sai chữ đầu hoặc quên/thừa dấu; dau (bà, bé): khay có hai dấu dễ lẫn nên nhiễu chỉ khác nhau ở dấu
  // miss có 3 tiếng thì mỗi lần bốc 2: có lúc phải nghe chữ đầu, có lúc phải nghe dấu, không đoán mẹo được
  const CARD = {
    ba: { skill: 'tv.van', lv: 1, tone: 'ngang', miss: ['ma', 'bà', 'mà'] },
    'mẹ': { skill: 'tv.van', lv: 2, tone: 'nang', miss: ['bẹ', 'me', 'be'] },
    'cá': { skill: 'tv.van', lv: 1, tone: 'sac', miss: ['bá', 'ca', 'ba'] },
    'bà': { skill: 'tv.dau', lv: 2, tone: 'huyen', miss: ['bá', 'ba'] },
    'bé': { skill: 'tv.dau', lv: 2, tone: 'sac', miss: ['bẹ', 'be'] },
    'cờ': { skill: 'tv.van', lv: 2, tone: 'huyen', miss: ['mờ', 'cơ', 'mơ'] },
    'bò': { skill: 'tv.van', lv: 2, tone: 'huyen', miss: ['cò', 'bo', 'co'] },
  };
  const WHY = {
    ngang: 'Con biết vì giọng đọc đều đều, nên không có dấu.',
    sac: 'Con biết vì giọng đi lên, nên có dấu sắc.',
    huyen: 'Con biết vì giọng đi xuống, nên có dấu huyền.',
    nang: 'Con biết vì giọng rơi xuống rồi dừng ngay, nên có dấu nặng.',
  };
  const qid = o => 'build:' + o.w;
  const spell = w => `<span style="font-size:84px;font-weight:800;line-height:1.2;color:#2b2140">${w[0]}<span style="color:#e8457a">${w.slice(1)}</span></span>`;
  G.learn.bank('build', {
    items: () => WORDS.map(o => ({ id: qid(o), skill: CARD[o.w].skill, label: 'Ghép chữ: ' + o.w, lv: CARD[o.w].lv })),
    card: id => {
      const o = WORDS.find(x => qid(x) === id), c = CARD[o.w];
      return {
        ask: [P.listen(o.w), o.w, P.askSpell],
        show: `<span style="font-size:170px;line-height:1.1">${o.pic}</span>`,
        opts: [{ html: spell(o.w), ok: true }, ...G.shuffle([...c.miss]).slice(0, 2).map(w => ({ html: spell(w) }))],
        why: [P.first(SOUND[o.parts[0]]), P.second(SOUND[o.parts[1]]), WHY[c.tone], o.w],
        brief: [SOUND[o.parts[0]], SOUND[o.parts[1]], o.w],
      };
    },
  });

  const CSS = `
.LB-root{position:absolute;inset:0;overflow:hidden}
.LB-bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.LB-bg>svg,.LB-bg>img{width:100%;height:100%;display:block;object-fit:cover}
.LB-home{position:absolute;left:16px;top:14px;z-index:30;width:88px;height:88px;border-radius:50%;background:#fffaf0;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.LB-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:8px;background:rgba(255,250,240,.88);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.LB-prog span{font-size:38px;filter:grayscale(1) opacity(.35);transition:filter .3s,transform .3s}
.LB-prog span.done{filter:none}
.LB-prog span.on{filter:none;transform:scale(1.25)}
.LB-dino{position:absolute;left:10px;bottom:6px;z-index:6;width:220px;height:220px;pointer-events:none}
.LB-dino>svg,.LB-dino>img{width:100%;height:100%}
.LB-dinoemo{font-size:160px;line-height:220px;text-align:center;transform:scaleX(-1)}
.LB-dino.hop{animation:LB-hop .6s}
@keyframes LB-hop{40%{transform:translateY(-40px)}}
.LB-main{position:absolute;left:0;right:0;top:110px;bottom:0;z-index:10;display:flex;flex-direction:column;align-items:center}
.LB-top{display:flex;align-items:center;gap:34px;height:300px}
.LB-pic{width:230px;height:230px;border-radius:40px;background:#fffaf0;box-shadow:0 8px 0 rgba(0,0,0,.15);font-size:150px;display:flex;align-items:center;justify-content:center;position:relative}
.LB-ear{position:absolute;right:-30px;bottom:-24px;width:96px;height:96px;border-radius:50%;background:#ffd23f;font-size:50px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.LB-slots{display:flex;gap:22px;padding:22px;border-radius:36px;background:rgba(255,250,240,.6)}
.LB-slot{width:150px;height:170px;border-radius:30px;border:8px dashed #2b2140;background:rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;transition:background .2s,border-color .2s}
.LB-slot.hot{background:#fff4b8;border-color:#ff7aa2}
.LB-slot.ok{border-style:solid;border-color:#7ed957}
.LB-tray{display:flex;flex-wrap:wrap;justify-content:center;gap:20px;max-width:1000px;margin-top:26px;padding:0 0 0 120px}
.LB-tray.free{gap:14px;max-width:1080px;margin-top:14px}
.LB-tile{width:120px;height:132px;border-radius:26px;background:#fffaf0;box-shadow:0 7px 0 #c9b88f;font-family:"Nunito","Arial",sans-serif;font-size:92px;font-weight:800;line-height:1;color:#2b2140;display:flex;align-items:center;justify-content:center;touch-action:none;padding:0 0 12px;position:relative;z-index:2}
.LB-tile.vow{color:#e8457a}
.LB-tile.drag{z-index:50;box-shadow:0 16px 18px rgba(0,0,0,.25);transform-origin:center}
.LB-tile.fly{transition:transform .32s cubic-bezier(.3,1.4,.6,1)}
.LB-tile.bounce{animation:LB-bounce .45s}
@keyframes LB-bounce{20%{transform:translateY(-26px) rotate(-8deg)}50%{transform:translateY(0) rotate(8deg)}75%{transform:rotate(-4deg)}}
.LB-tile.glow{animation:LB-glow 1s infinite}
@keyframes LB-glow{50%{box-shadow:0 0 0 10px #ffd23f,0 7px 0 #c9b88f}}
.LB-slot .LB-tile{box-shadow:none;background:transparent}
.LB-tile.g-locked{opacity:.6}
.LB-big{margin-top:30px;min-height:120px;padding:10px 46px;border-radius:60px;background:#7ed957;color:#fff;font-size:46px;font-weight:900;box-shadow:0 8px 0 #4f9e33;display:flex;align-items:center;gap:14px;text-shadow:0 3px 0 rgba(0,0,0,.2)}
.LB-big .e{font-size:62px}
.LB-ok{width:130px;height:130px;border-radius:50%;background:#7ed957;color:#fff;font-size:80px;font-weight:900;box-shadow:0 8px 0 #4f9e33;display:flex;align-items:center;justify-content:center;margin-left:16px}
.LB-slot.bad{animation:LB-bad .5s 3 alternate;border-color:#ff4d6d}
@keyframes LB-bad{to{background:#ffd0da;transform:scale(1.06)}}
.LB-slot.lit{background:#fff4b8;border-color:#ffd23f;border-style:solid}
.LB-ghost{position:fixed;z-index:60;pointer-events:none;width:120px;height:132px;border-radius:26px;background:rgba(255,250,240,.7);border:5px dashed #ffd23f;font-family:"Baloo 2","Nunito",Arial,sans-serif;font-size:92px;font-weight:800;line-height:1;color:rgba(43,33,64,.55);display:flex;align-items:center;justify-content:center;padding-bottom:12px;box-sizing:border-box;transition:transform .9s cubic-bezier(.4,.1,.3,1),opacity .3s}
.LB-ghost.vow{color:rgba(232,69,122,.6)}
.LB-ghost .h{position:absolute;font-size:80px;right:-40px;bottom:-60px;color:initial}
.LB-sl-ghost{font-family:"Baloo 2","Nunito",Arial,sans-serif;font-size:92px;font-weight:800;color:rgba(43,33,64,.35);pointer-events:none;animation:g-pulse .5s}
.LB-sl-ghost.vow{color:rgba(232,69,122,.45)}
.LB-hand{position:fixed;z-index:61;font-size:90px;pointer-events:none;animation:LB-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes LB-hand{from{transform:translateY(0)}to{transform:translateY(-22px)}}
.LB-tray>div.reshuf{animation:LB-reshuf .45s ease-out}
@keyframes LB-reshuf{from{transform:translateY(40px) scale(.7);opacity:0}to{transform:none;opacity:1}}
.LB-word{font-family:"Nunito","Arial",sans-serif;font-size:120px;font-weight:900;color:#2b2140;background:#fffaf0;border-radius:36px;padding:0 40px;box-shadow:0 8px 0 rgba(0,0,0,.15);animation:g-pulse .6s}
`;

  function artBg(el) {
    let r = null;
    try { if (window.ART && ART.bg) r = ART.bg('village'); } catch (e) { r = null; }
    const fb = 'linear-gradient(#7fd3ff 0%,#bfe9ff 52%,#7ed957 52%,#5cc23d 100%)';
    if (r == null || r === '') { el.style.background = fb; return; }
    if (typeof r === 'string') {
      if (r.trim().startsWith('<')) el.prepend(G.el('div', 'LB-bg', r));
      else el.style.background = r;
    } else if (r instanceof Node) { const d = G.el('div', 'LB-bg'); d.appendChild(r); el.prepend(d); }
    else el.style.background = fb;
  }
  function dino(el) {
    let r = null;
    try { if (window.ART && ART.dino) r = ART.dino(); } catch (e) { r = null; }
    if (typeof r === 'string' && r.trim()) el.innerHTML = r;
    else if (r instanceof Node) el.appendChild(r);
    else el.innerHTML = '<div class="LB-dinoemo">🦖</div>';
  }

  async function run(stage, api) {
    let alive = true;
    const isVow = l => !'bmc'.includes(l);
    stage.innerHTML = '';
    const root = G.el('div', 'LB-root'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    artBg(root);
    const home = G.el('button', 'LB-home', '🏠');
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    root.appendChild(home);
    const prog = G.el('div', 'LB-prog'); root.appendChild(prog);
    const ROUNDS = WORDS.slice(0, 6);
    const dots = [...ROUNDS.map(o => o.pic), '✨'].map(e => { const s = G.el('span', null, e); prog.appendChild(s); return s; });
    const dz = G.el('div', 'LB-dino'); dino(dz); root.appendChild(dz);
    const main = G.el('div', 'LB-main'); root.appendChild(main);
    const hop = () => { dz.classList.remove('hop'); void dz.offsetWidth; dz.classList.add('hop'); };
    const setDot = i => dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); });
    const guard = async p => { await p; if (!alive) throw 'quit'; };

    // ---------- di chuyển chữ (FLIP) ----------
    function moveTo(tile, parent, fromRect) {
      const a = fromRect || tile.getBoundingClientRect();
      parent.appendChild(tile);
      const b = tile.getBoundingClientRect();
      tile.classList.remove('fly');
      tile.style.transform = `translate(${a.left - b.left}px,${a.top - b.top}px)`;
      void tile.offsetWidth;
      tile.classList.add('fly'); tile.style.transform = '';
      return G.sleep(340).then(() => tile.classList.remove('fly'));
    }

    // board: trả về {slots, tiles, onPlace}
    // mode 'word': kiểm tra đúng; mode 'free': nhận mọi chữ
    function makeBoard(letters, nSlots, opts) {
      const slotsBox = G.el('div', 'LB-slots');
      const slots = [];
      for (let i = 0; i < nSlots; i++) { const s = G.el('div', 'LB-slot'); s.dataset.i = i; slotsBox.appendChild(s); slots.push(s); }
      const tray = G.el('div', 'LB-tray' + (opts.free ? ' free' : ''));
      const homes = [];        // mỗi chữ có ô nhà riêng trong khay để quay về đúng chỗ
      const tiles = letters.map((l, k) => {
        const h = G.el('div'); h.style.cssText = 'width:120px;height:132px'; tray.appendChild(h); homes.push(h);
        const t = G.el('button', 'LB-tile' + (isVow(l) ? ' vow' : ''), l);
        t.dataset.l = l; t.dataset.k = k; h.appendChild(t);
        return t;
      });
      let busy = false;
      const slotOf = t => slots.find(s => s.contains(t));
      const home = t => homes[+t.dataset.k];
      const nextEmpty = () => slots.find(s => !s.querySelector('.LB-tile'));
      async function place(t, slot, fromRect) {
        if (busy) { if (fromRect) moveTo(t, home(t), fromRect); return; }
        busy = true;
        try {
          if (!slot || slot.querySelector('.LB-tile')) { await moveTo(t, home(t), fromRect); return; }
          G.sfx('tap');
          await moveTo(t, slot, fromRect);
          if (opts.check) {
            const ok = opts.check(t.dataset.l, +slot.dataset.i);
            if (!ok) {
              t.classList.remove('bounce'); void t.offsetWidth; t.classList.add('bounce');
              await G.sleep(450); t.classList.remove('bounce');
              await moveTo(t, home(t));
              await opts.onWrong(+slot.dataset.i);
              return;
            }
            slot.classList.add('ok');
          }
          await opts.onPlace();
        } finally { busy = false; }
      }
      async function unplace(t) {
        if (busy) return; busy = true;
        const s = slotOf(t); if (s) s.classList.remove('ok');
        G.sfx('pop'); await moveTo(t, home(t)); busy = false;
        if (opts.onChange) opts.onChange();
      }
      // kéo thả + chạm
      tiles.forEach(t => {
        let st = null;
        t.addEventListener('pointerdown', e => {
          if (t.disabled || busy || st) return;
          if (opts.canTap && !opts.canTap()) return;
          st = { x: e.clientX, y: e.clientY, id: e.pointerId, drag: false, r: t.getBoundingClientRect() };
          try { t.setPointerCapture(e.pointerId); } catch (_) {}
        });
        t.addEventListener('pointermove', e => {
          if (!st || e.pointerId !== st.id) return;
          const dx = e.clientX - st.x, dy = e.clientY - st.y;
          if (!st.drag && Math.hypot(dx, dy) > 12) { st.drag = true; t.classList.add('drag'); }
          if (st.drag) {
            t.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`;
            const hot = hitSlot(e.clientX, e.clientY);
            slots.forEach(s => s.classList.toggle('hot', s === hot));
          }
        });
        const end = e => {
          if (!st || e.pointerId !== st.id) return;
          const s0 = st; st = null;
          slots.forEach(s => s.classList.remove('hot'));
          if (!s0.drag) {                         // chạm
            if (e.type === 'pointercancel') return;
            if (slotOf(t)) unplace(t); else place(t, nextEmpty());
            return;
          }
          const from = t.getBoundingClientRect(); t.classList.remove('drag'); t.style.transform = '';
          if (e.type === 'pointercancel') { moveTo(t, slotOf(t) || home(t), from); return; }
          const target = hitSlot(e.clientX, e.clientY);
          const cur = slotOf(t);
          if (target && target === cur) { moveTo(t, cur, from); return; }
          if (cur) { cur.classList.remove('ok'); }
          if (target) place(t, target, from);
          else { moveTo(t, home(t), from); if (cur && opts.onChange) opts.onChange(); }
        };
        t.addEventListener('pointerup', end);
        t.addEventListener('pointercancel', end);
      });
      function hitSlot(x, y) {                       // hút vào ô gần nhất (trong 130px)
        let best = null, bd = 130;
        for (const s of slots) {
          const r = s.getBoundingClientRect(); const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
          if (d < bd) { bd = d; best = s; }
        }
        return best;
      }
      async function reshuffle() {                     // đổi chỗ chữ trong khay
        const cur = [...tray.children];
        let nw = G.shuffle(cur);
        for (let k = 0; k < 12 && nw.every((h, j) => h === cur[j]); k++) nw = G.shuffle(cur);
        nw.forEach(h => { tray.appendChild(h); h.classList.remove('reshuf'); void h.offsetWidth; h.classList.add('reshuf'); });
        G.sfx('pop'); await G.sleep(470); homes.forEach(h => h.classList.remove('reshuf'));
      }
      return { slotsBox, tray, slots, tiles, reshuffle, inSlot: t => !!slotOf(t), built: () => slots.map(s => { const t = s.querySelector('.LB-tile'); return t ? t.dataset.l : ''; }) };
    }

    const lock = (els, on) => els.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });

    // ---------- một vòng ghép từ ----------
    let mistakes = 0, firstTry = 0, spamWarned = false, openAt = 0;
    async function wordRound(o, i) {
      setDot(i);
      main.innerHTML = '';
      const top = G.el('div', 'LB-top'); main.appendChild(top);
      const pic = G.el('div', 'LB-pic', o.pic); top.appendChild(pic);
      const ear = G.el('button', 'LB-ear', '🔊'); pic.appendChild(ear);
      let finish; const doneP = new Promise(r => (finish = r));
      let wrongAt = 0, wordWrong = 0, guided = null, hand = null, teaching = false;
      const all = () => [...board.tiles, ear];
      const setAns = () => { const k = board.built().findIndex(x => !x); if (k >= 0) board.slotsBox.dataset.ans = o.parts[k]; else delete board.slotsBox.dataset.ans; };
      const clearGuide = () => { if (hand) { hand.remove(); hand = null; } board.tiles.forEach(t => t.classList.remove('glow')); guided = null; };
      const askNow = async t => { await guard(G.askWait(t, all())); openAt = performance.now(); };
      const freeTile = l => board.tiles.find(t => t.dataset.l === l && !board.inSlot(t));
      const rectOf = e => e.getBoundingClientRect();
      // giảng giải: đọc từng chữ (chữ mờ hiện trong ô), rồi chữ đúng bay vào ô sai
      async function explain(si) {
        teaching = true; lock(all(), true);
        const slot = board.slots[si];
        slot.classList.add('bad');
        await guard(G.retry());                             // Quái Mây tấn công (battle.js)
        slot.classList.remove('bad');
        const ghosts = [];
        await guard(G.say(o.w));
        for (let k = 0; k < o.parts.length; k++) {
          const sl = board.slots[k]; sl.classList.add('lit');
          if (!sl.querySelector('.LB-tile')) { const g = G.el('div', 'LB-sl-ghost' + (isVow(o.parts[k]) ? ' vow' : ''), o.parts[k]); sl.appendChild(g); ghosts.push(g); }
          await guard(G.say(SOUND[o.parts[k]]));
          sl.classList.remove('lit');
        }
        await guard(G.say(o.w));
        ghosts.forEach(g => g.remove());
        // bóng chữ đúng bay từ khay vào ô
        const t = freeTile(o.parts[si]);
        let fly = null;
        if (t) {
          const a = rectOf(t), z = rectOf(slot);
          fly = G.el('div', 'LB-ghost' + (isVow(o.parts[si]) ? ' vow' : ''), o.parts[si] + '<span class="h">👆</span>');
          fly.style.left = a.left + 'px'; fly.style.top = a.top + 'px'; root.appendChild(fly);
          void fly.offsetWidth;
          fly.style.transform = `translate(${z.left + (z.width - a.width) / 2 - a.left}px,${z.top + (z.height - a.height) / 2 - a.top}px)`;
        }
        slot.classList.add('lit');
        await guard(G.say(si === 0 ? P.first(SOUND[o.parts[0]]) : P.second(SOUND[o.parts[si]])));
        await G.sleep(400);
        slot.classList.remove('lit');
        if (fly) { fly.style.opacity = '0'; await G.sleep(300); fly.remove(); }
        teaching = false;
      }
      const board = makeBoard(G.shuffle([...o.parts, ...o.extra]), o.parts.length, {
        check: (l, si) => l === o.parts[si],
        canTap: () => {
          if (teaching) return false;
          if (performance.now() - openAt >= FAST_MS) return true;
          if (!spamWarned) {                                 // chạm vội ngay khi mở: không tính
            spamWarned = true; teaching = true; lock(all(), true);
            G.say(P.spam).then(() => { if (!alive) return; teaching = false; lock(all(), false); openAt = performance.now(); });
          } else openAt = performance.now();
          return false;
        },
        onWrong: async si => {
          if (guided) { G.sfx('wrong'); return; }           // đang chỉ tay: không phạt thêm
          mistakes++; wrongAt++; wordWrong++;
          await explain(si);
          if (wrongAt >= 2) {                                // lần 2: chữ đúng sáng + tay chỉ, phải chạm đúng
            const k = board.built().findIndex(x => !x);
            const t = freeTile(o.parts[k >= 0 ? k : si]);
            if (t) {
              guided = t; t.classList.add('glow');
              const r = rectOf(t);
              hand = G.el('div', 'LB-hand', '👆'); hand.style.left = (r.left + r.width / 2 - 30) + 'px'; hand.style.top = (r.bottom - 20) + 'px';
              root.appendChild(hand);
            }
            await askNow(P.glow);
          } else {
            await board.reshuffle();
            await askNow(P.redo);
          }
        },
        onPlace: async () => {
          clearGuide(); wrongAt = 0; setAns();
          if (board.built().join('') === o.parts.join('')) finish();
        },
        onChange: setAns,
      });
      setAns();
      top.appendChild(board.slotsBox);
      main.appendChild(board.tray);
      ear.onclick = () => { if (!teaching) G.say(o.w); };
      lock(all(), true);
      await guard(G.say(P.listen(o.w)));
      await guard(G.say(o.w));
      G.learn.q(qid(o));                         // sổ học: mỗi từ ghi một lần
      await askNow(P.build(o.w));
      await doneP; if (!alive) throw 'quit';
      G.learn.answer(true);                      // ghi ngay khi ghép đủ, phòng khi bé thoát trước nút đọc xong
      if (!wordWrong) firstTry++;
      clearGuide();
      // xong: đánh vần + đọc lại
      lock(all(), true);
      board.slots.forEach(s => s.querySelectorAll('.LB-tile').forEach(t => t.classList.remove('g-locked')));
      G.sfx('correct'); hop();
      board.tray.style.visibility = 'hidden';
      await guard(G.say([SOUND[o.parts[0]], SOUND[o.parts[1]], o.w]));
      board.tray.remove();
      const btn = G.el('button', 'LB-big', '<span class="e">🗣️</span> Con đọc xong rồi');
      main.appendChild(btn);
      await guard(G.askWait(P.readAlong(o.w), [btn]));
      await new Promise(r => (btn.onclick = r)); if (!alive) throw 'quit';
      btn.disabled = true;
      G.burst(innerWidth / 2, 300); hop();
      await guard(G.cheer());
    }

    // ---------- vòng tự ghép ----------
    async function freeRound() {
      setDot(ROUNDS.length);
      main.innerHTML = '';
      const top = G.el('div', 'LB-top'); top.style.height = '250px'; main.appendChild(top);
      const pic = G.el('div', 'LB-pic', '✨'); pic.style.cssText = 'width:200px;height:200px;font-size:120px'; top.appendChild(pic);
      const okBtn = G.el('button', 'LB-ok', '✓');
      let press; const next = () => new Promise(r => (press = r));
      const board = makeBoard(TRAY, 2, { free: true, onPlace: async () => { pic.textContent = '✨'; }, onChange: () => { pic.textContent = '✨'; } });
      top.appendChild(board.slotsBox); top.appendChild(okBtn);
      main.appendChild(board.tray);
      okBtn.onclick = () => press && press();
      const all = [...board.tiles, okBtn];
      lock(all, true);
      await guard(G.say(P.freeIntro));
      await guard(G.say(P.freeHow));
      lock(all, false);
      let made = 0;
      while (made < FREE_TRIES) {
        await next(); if (!alive) throw 'quit';
        const b = board.built();
        lock(all, true);
        board.slots.forEach(s => s.querySelectorAll('.LB-tile').forEach(t => t.classList.remove('g-locked')));
        if (b.some(x => !x)) { await guard(G.say(P.needTwo)); lock(all, false); continue; }
        const w = b.join('');
        made++;
        if (Object.prototype.hasOwnProperty.call(DICT, w)) {
          pic.textContent = DICT[w] || '⭐';
          await guard(G.say(w));
          await guard(G.say(P.gotWord(w)));
          G.learn.clear();                       // tự ghép tự do: không ghi sổ
          hop(); await guard(G.cheer());
        } else {
          pic.textContent = '🤔';
          await guard(G.say([P.got, SOUND[b[0]], SOUND[b[1]]]));
          const v0 = isVow(b[0]), v1 = isVow(b[1]);
          const why = !v0 && !v1 ? P.noPink : v0 && v1 ? P.noBlack : v0 && !v1 ? P.swap : P.strange;
          board.slots.forEach((s, k) => s.classList.toggle('lit', why === P.noPink ? k === 1 : why === P.noBlack ? k === 0 : why === P.swap));
          await guard(G.say(why));
          board.slots.forEach(s => s.classList.remove('lit'));
        }
        if (made < FREE_TRIES) {
          // trả chữ về khay
          for (const s of board.slots) { const t = s.querySelector('.LB-tile'); if (t) { s.classList.remove('ok'); t.disabled = false; t.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 99 })); t.dispatchEvent(new PointerEvent('pointerup', { pointerId: 99 })); await G.sleep(360); } }
          pic.textContent = '✨';
          await guard(G.say(P.again));
          lock(all, false);
        }
      }
    }

    try {
      main.innerHTML = '<div style="margin-top:110px;display:flex;gap:30px;align-items:center"><div class="LB-pic">🏡</div><div class="LB-tile">b</div><div style="font-size:90px">+</div><div class="LB-tile vow">a</div></div>';
      await guard(G.say(['Mình làm xong việc này đã!', P.hello(hero()), P.how, P.howTap]));
      for (let i = 0; i < ROUNDS.length; i++) await wordRound(ROUNDS[i], i);
      await freeRound();
      setDot(dots.length);
      main.innerHTML = '<div style="font-size:170px;margin-top:80px">🏆</div>';
      G.sfx('win'); G.burst(); hop();
      await guard(G.say(P.end));
      const stars = firstTry >= ROUNDS.length - 1 ? 3 : firstTry >= 3 ? 2 : 1;
      api.done({ stars });
    } catch (e) { if (e !== 'quit') throw e; }
  }

  G.registerLesson({ id: 'build', title: 'Làng Ghép Chữ', place: 'village', icon: '🧩', phrases, run });
})();


// ===== Bài "Núi Que Tính" (id 'math') — cộng/bớt trong phạm vi 20, giải thích bằng que tính =====
(function () {
  const G = window.G;
  const N = i => G.NUM[i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const HERO = () => (G.state && G.state.heroName) || 'Bum';

  // ---------- dữ liệu bài toán (tập hữu hạn, dùng chung cho run & phrases)
  // level 1: cộng tổng ≤10 (số thêm 1..4) ; level 2: tổng 11..14 ; level 3: tổng 15..19 (mỗi số ≤10)
  // bớt: a 3..10, b 1..min(4, a-1)
  function allProblems() {
    const add1 = [], add2 = [], add3 = [], sub = [];
    for (let a = 2; a <= 9; a++) for (let b = 1; b <= 4; b++) if (a + b <= 10) add1.push({ op: '+', a, b });
    for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) {
      const s = a + b; if (s >= 11 && s <= 14) add2.push({ op: '+', a, b }); else if (s >= 15 && s <= 19) add3.push({ op: '+', a, b });
    }
    for (let a = 3; a <= 10; a++) for (let b = 1; b <= Math.min(4, a - 1); b++) sub.push({ op: '-', a, b });
    return { add1, add2, add3, sub };
  }
  const ans = p => p.op === '+' ? p.a + p.b : p.a - p.b;
  const qText = p => cap(N(p.a)) + (p.op === '+' ? ' thêm ' : ' bớt ') + N(p.b) + ' là mấy?';
  // câu giải thích (cố định theo mẫu) -> { intro, steps:[số đọc từng que], bundle, final }
  function explain(p) {
    const r = ans(p);
    if (p.op === '-') return { kind: 'down', intro: 'Con biết vì: ' + N(p.a) + ' que, bớt ' + N(p.b) + ' que, đếm lùi:', steps: range(p.a - 1, r, -1).map(N), final: cap(N(r)) + '!' };
    if (r <= 10) return { kind: 'on', intro: 'Con biết vì: ' + N(p.a) + ' que, thêm ' + N(p.b) + ' que, đếm tiếp:', steps: range(p.a + 1, r, 1).map(N), final: cap(N(r)) + '!' };
    return { kind: 'ten', intro: 'Con biết vì: ' + N(p.a) + ' que, thêm ' + N(p.b) + ' que.', bundle: 'Gộp mười que thành một bó, còn ' + N(r - 10) + ' que.', final: cap(N(r)) + '!' };
  }
  function range(from, to, step) { const o = []; for (let i = from; step > 0 ? i <= to : i >= to; i += step) o.push(i); return o; }

  const T = {
    intro: ['Mình làm xong việc này đã!', 'Chào mừng con đến Núi Que Tính!', 'Mình cùng làm toán với que tính để leo lên đỉnh núi nhé.'],
    tapOn: 'Con chạm vào từng que để đếm tiếp nhé.',
    tapDown: 'Con chạm vào từng que để bớt đi nhé.',
    tapAll: 'Con chạm vào từng que để đếm nhé.',
    bundled: 'Gộp mười que thành một bó!',
    wrongCount: 'Mình cùng đếm que tính, rồi con chọn lại nhé.',
    understood: 'Con hiểu rồi thì bấm nút này nhé.',
    levelUp: 'Giỏi lắm! Mình leo cao hơn nhé.',
    end: 'Con leo tới đỉnh Núi Que Tính rồi!',
    starsSay: n => 'Con được ' + N(n) + ' sao!',
    // ---- dạy khi sai
    less: 'Con đếm thiếu một que rồi.',
    more: 'Con đếm thừa một que rồi.',
    forgotAdd: 'Con quên thêm que rồi.',
    forgotSub: 'Mình phải bớt đi, không phải thêm vào.',
    have: a => 'Con có ' + N(a) + ' que.',
    addB: b => 'Thêm ' + N(b) + ' que.',
    countOn: 'Mình đếm tiếp nhé.',
    subB: b => 'Bớt ' + N(b) + ' que, mình đếm lùi nhé.',
    tenBundle: 'Gộp thành một bó mười!',
    so: p => 'Vậy ' + N(p.a) + (p.op === '+' ? ' thêm ' : ' bớt ') + N(p.b) + ' là ' + N(ans(p)) + '.',
    again: 'Mình đếm lại nhanh nhé.',
    tapThis: r => 'Con chạm vào số ' + N(r) + ' nhé.',
    askAgain: 'Con chọn lại nào.',
    fast: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
  };

  // ---------- giao diện
  const CSS = `
  .LM{position:absolute;inset:0;overflow:hidden;font-family:inherit}
  .LM-bg{position:absolute;inset:0;z-index:0}
  .LM-bg.fb{background:linear-gradient(#7fd3ff 0%,#bfe9ff 55%,#7ed957 55%,#5fc23e 100%)}
  .LM-bg.fb:before{content:"";position:absolute;left:-5%;right:-5%;bottom:45%;height:46%;background:#8fa6c9;clip-path:polygon(0 100%,18% 30%,30% 60%,48% 0,64% 55%,78% 20%,100% 100%)}
  .LM-bg.fb:after{content:"";position:absolute;left:41%;bottom:79%;width:14%;height:12%;background:#fff;clip-path:polygon(50% 0,100% 100%,70% 70%,50% 95%,30% 70%,0 100%);opacity:.9}
  .LM-top{position:absolute;top:14px;left:14px;right:14px;height:96px;display:flex;align-items:center;gap:18px;z-index:5}
  .LM-home{width:92px;height:92px;border-radius:50%;font-size:48px;background:#fffaf0;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .LM-prog{flex:1;display:flex;gap:10px;justify-content:center;align-items:center;background:rgba(255,250,240,.85);border-radius:48px;padding:10px 20px;height:76px}
  .LM-pi{width:54px;height:54px;border-radius:50%;background:#e6e0d4;display:flex;align-items:center;justify-content:center;font-size:32px;border:4px solid #fff}
  .LM-pi.done{background:#fff3c4;border-color:#ffd23f}.LM-pi.cur{background:#ff7aa2;transform:scale(1.15)}
  .LM-main{position:absolute;top:122px;left:0;right:0;bottom:0;z-index:2}
  .LM-dino{position:absolute;left:20px;top:10px;width:200px;height:200px;display:flex;align-items:flex-end;justify-content:center;font-size:150px;line-height:1}
  .LM-dino svg,.LM-dino img{width:100%;height:100%}
  .LM-q{position:absolute;left:240px;right:40px;top:16px;height:150px;background:#fffaf0;border:6px solid #2b2140;border-radius:40px;display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;letter-spacing:6px;color:#2b2140;box-shadow:0 8px 0 rgba(0,0,0,.15)}
  .LM-q:before{content:"";position:absolute;left:-34px;top:50px;border:18px solid transparent;border-right:30px solid #2b2140}
  .LM-q .op{color:#ff7aa2}.LM-q .qm{color:#3aa0e0}
  .LM-sticks{position:absolute;left:40px;right:40px;top:215px;height:205px;display:flex;align-items:flex-end;justify-content:center;gap:46px}
  .LM-grp{display:flex;align-items:flex-end;gap:16px;position:relative;padding-bottom:44px}
  .LM-grp .lbl{position:absolute;bottom:0;left:0;right:0;text-align:center;font-size:36px;font-weight:900;color:#2b2140}
  .LM-st{width:22px;height:124px;transform-origin:50% 100%;border-radius:11px;border:4px solid #7a4a12;background:linear-gradient(90deg,#ffd27a,#ffb347 60%,#e8952e);position:relative;transition:transform .35s,opacity .35s,filter .2s;flex:none;padding:0}
  .LM-st:before{content:"";position:absolute;top:-4px;left:-4px;right:-4px;height:20px;border-radius:11px 11px 4px 4px;background:#ff5d5d;border:4px solid #7a4a12}
  .LM-st.art{border:0;background:none;width:30px}.LM-st.art:before{display:none}.LM-st.art>*{width:100%;height:100%}
  .LM-st.b{filter:hue-rotate(-30deg) saturate(1.3)}
  .LM-st.tap{cursor:pointer;animation:LM-wig 1.2s infinite}
  .LM-st.on{transform:translateY(-16px);filter:drop-shadow(0 0 10px #fff) brightness(1.15)}
  .LM-st.gone{opacity:.18;transform:translateY(-60px) rotate(25deg)}
  .LM-st.squeeze{transform:scale(.6);opacity:0}
  .LM-st .n{position:absolute;top:-46px;left:50%;transform:translateX(-50%);font-size:24px;font-weight:900;color:#2b2140;background:#fffaf0;border-radius:14px;padding:0 8px;white-space:nowrap}
  @keyframes LM-wig{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}
  .LM-bundle{position:relative;display:flex;gap:0;padding:0 6px;animation:LM-pop .5s}
  .LM-bundle .LM-st{margin-left:-6px}
  .LM-band{position:absolute;left:-10px;right:-10px;top:62px;height:26px;border-radius:13px;background:#ff3d7f;border:4px solid #8a1240;animation:LM-band .7s cubic-bezier(.3,1.8,.5,1) both;z-index:2}
  .LM-bundle .ten{position:absolute;top:-56px;left:50%;transform:translateX(-50%);font-size:40px;font-weight:900;background:#ffd23f;border-radius:20px;padding:0 14px;border:4px solid #2b2140}
  @keyframes LM-band{0%{transform:scaleX(2.2) scaleY(.4);opacity:0}100%{transform:none;opacity:1}}
  @keyframes LM-pop{0%{transform:scale(.3)}70%{transform:scale(1.1)}100%{transform:none}}
  .LM-ans{position:absolute;left:0;right:0;bottom:30px;display:flex;justify-content:center;gap:34px}
  .LM-a{width:230px;height:200px;border-radius:36px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:6px}
  .LM-a:active{transform:translateY(5px);box-shadow:0 3px 0 rgba(0,0,0,.2)}
  .LM-a .d{font-size:92px;font-weight:900;line-height:1}
  .LM-a .tf{display:flex;gap:10px}
  .LM-a .fr{display:grid;grid-template-columns:repeat(5,15px);gap:4px;padding:4px;border:2px solid #c9bfae;border-radius:6px}
  .LM-a .dot{width:15px;height:15px;border-radius:50%;background:#eee6d8}.LM-a .dot.f{background:#ff7aa2}
  .LM-a:nth-child(2) .dot.f{background:#3aa0e0}.LM-a:nth-child(3) .dot.f{background:#5fc23e}.LM-a:nth-child(4) .dot.f{background:#f0a020}
  .LM-a.no{opacity:.35;filter:grayscale(1);background:#ddd;transform:scale(.9);pointer-events:none}
  .LM-a.yes{background:#c9f7b0;transform:scale(1.08)}
  .LM-ok{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);min-width:420px;height:150px;border-radius:75px;background:#7ed957;border:6px solid #2b2140;box-shadow:0 8px 0 rgba(0,0,0,.2);font-size:52px;font-weight:900;display:flex;align-items:center;justify-content:center;gap:16px;animation:LM-pop .5s;z-index:6}
  .LM-x{position:absolute;left:0;right:0;top:440px;text-align:center;font-size:64px;font-weight:900;color:#2b2140;text-shadow:0 3px 0 #fff}
  .LM-cap{position:absolute;left:0;right:0;top:440px;text-align:center;font-size:58px;font-weight:900;color:#2b2140;z-index:4;pointer-events:none}
  .LM-cap span{display:inline-block;background:#fffaf0;border:5px solid #2b2140;border-radius:30px;padding:2px 26px;box-shadow:0 6px 0 rgba(0,0,0,.15);animation:LM-pop .4s}
  .LM-cap .hl{color:#ff3d7f}
  .LM-teach{position:absolute;left:236px;top:4px;font-size:70px;z-index:4;animation:LM-pop .5s;pointer-events:none}
  .LM-st.pop{animation:LM-pop .5s}
  .LM-st.fly{opacity:0;transform:translate(60px,-260px) rotate(70deg) scale(.5);transition:transform .7s ease-in,opacity .7s}
  .LM-a.g-locked{opacity:.45}
  .LM-a.guide{animation:LM-glow 1s ease-in-out infinite;border-color:#ffbf00;background:#fff3c4}
  @keyframes LM-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.9),0 8px 0 rgba(0,0,0,.2);transform:scale(1)}50%{box-shadow:0 0 0 22px rgba(255,191,0,0),0 8px 0 rgba(0,0,0,.2);transform:scale(1.07)}}
  .LM-hand{position:absolute;font-size:96px;z-index:8;pointer-events:none;animation:LM-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes LM-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  .LM-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:7;background:rgba(255,250,240,.6)}
  .LM-end .big{font-size:180px;animation:LM-pop .6s}.LM-end .stars{font-size:110px;letter-spacing:10px}
  `;

  function art(fn, ...args) {
    try { if (window.ART && typeof ART[fn] === 'function') { const v = ART[fn](...args); if (v != null && v !== '') return v; } } catch (e) {}
    return null;
  }
  function put(el, v) { if (v instanceof Node) el.appendChild(v); else el.innerHTML = String(v); }

  function run(stage, api) {
    stage.innerHTML = '';
    const root = G.el('div', 'LM'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    const bg = G.el('div', 'LM-bg'); root.appendChild(bg);
    const bgv = art('bg', 'mountain');
    if (bgv == null) bg.classList.add('fb');
    else if (bgv instanceof Node || /^\s*</.test(bgv)) put(bg, bgv); else bg.style.background = bgv;

    let alive = true;
    const top = G.el('div', 'LM-top'); root.appendChild(top);
    const home = G.el('button', 'LM-home', '🏠'); top.appendChild(home);
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    const prog = G.el('div', 'LM-prog'); top.appendChild(prog);
    const main = G.el('div', 'LM-main'); root.appendChild(main);

    const TOTAL = 9;
    const pis = [];
    for (let i = 0; i < TOTAL; i++) { const p = G.el('div', 'LM-pi', i === TOTAL - 1 ? '🚩' : ''); prog.appendChild(p); pis.push(p); }
    const setProg = i => pis.forEach((p, k) => { p.className = 'LM-pi' + (k < i ? ' done' : k === i ? ' cur' : ''); if (k < i) p.textContent = '⭐'; else if (k === i) p.textContent = '🦖'; else p.textContent = k === TOTAL - 1 ? '🚩' : ''; });

    const say = async t => { if (alive) await G.say(t); };
    const P = allProblems();
    const used = new Set();
    function pick(pool) {
      let c = pool.filter(p => !used.has(p.op + p.a + '_' + p.b)); if (!c.length) c = pool;
      const p = c[Math.floor(Math.random() * c.length)]; used.add(p.op + p.a + '_' + p.b); return p;
    }
    function choices(p) {
      const r = ans(p), set = new Set([r]);
      const cand = G.shuffle([r + 1, r - 1, r + 2, r - 2, p.op === '+' ? p.a : p.a + p.b, r + 3, r - 3]).filter(x => x >= 1 && x <= 20);
      for (const x of cand) { if (set.size >= 4) break; set.add(x); }
      return G.shuffle([...set]);
    }
    function dots(n) {
      const fr = k => '<div class="fr">' + Array.from({ length: 10 }, (_, i) => `<div class="dot${i < k ? ' f' : ''}"></div>`).join('') + '</div>';
      return '<div class="tf">' + (n <= 10 ? fr(n) : fr(10) + fr(n - 10)) + '</div>';
    }
    function mkStick(cls) {
      const b = G.el('button', 'LM-st ' + (cls || ''));
      const v = art('stick');
      if (v != null) { b.classList.add('art'); put(b, v); }
      return b;
    }

    // ---------- vùng que tính
    let sticksBox = null;
    function drawSticks(p) {
      if (sticksBox) sticksBox.remove();
      sticksBox = G.el('div', 'LM-sticks'); main.appendChild(sticksBox);
      const gA = G.el('div', 'LM-grp'), gB = G.el('div', 'LM-grp');
      const A = [], B = [];
      for (let i = 0; i < p.a; i++) { const s = mkStick('a'); gA.appendChild(s); A.push(s); }
      gA.appendChild(G.el('div', 'lbl', String(p.a)));
      sticksBox.appendChild(gA);
      if (p.op === '+') {
        for (let i = 0; i < p.b; i++) { const s = mkStick('b'); gB.appendChild(s); B.push(s); }
        gB.appendChild(G.el('div', 'lbl', '+' + p.b));
        sticksBox.appendChild(gB);
      }
      return { A, B, gA, gB };
    }
    const mark = (s, n) => { s.classList.add('on'); const t = G.el('div', 'n', String(n)); s.appendChild(t); };

    // gộp 10 que thành bó (hiệu ứng dây thun)
    async function bundle(S, p) {
      const all = [...S.A, ...S.B];
      const ten = all.slice(0, 10), rest = all.slice(10);
      ten.forEach(s => s.classList.add('squeeze'));
      await G.sleep(450);
      sticksBox.innerHTML = '';
      const bd = G.el('div', 'LM-bundle');
      for (let i = 0; i < 10; i++) bd.appendChild(mkStick('a'));
      bd.appendChild(G.el('div', 'LM-band')); bd.appendChild(G.el('div', 'ten', '10'));
      const g1 = G.el('div', 'LM-grp'); g1.appendChild(bd); g1.appendChild(G.el('div', 'lbl', 'một bó'));
      const g2 = G.el('div', 'LM-grp');
      rest.forEach(() => g2.appendChild(mkStick('b')));
      g2.appendChild(G.el('div', 'lbl', String(rest.length)));
      sticksBox.appendChild(g1); sticksBox.appendChild(g2);
      G.sfx('pop');
      return [...g2.querySelectorAll('.LM-st')];
    }

    // giải thích tự động
    async function showWhy(p, S) {
      const e = explain(p);
      await say(e.intro);
      if (e.kind === 'on') {
        S.A.forEach(s => s.classList.add('on'));
        for (let i = 0; i < e.steps.length; i++) { G.sfx('tap'); mark(S.B[i], p.a + i + 1); await say(e.steps[i]); }
      } else if (e.kind === 'down') {
        for (let i = 0; i < e.steps.length; i++) { G.sfx('tap'); S.A[p.a - 1 - i].classList.add('gone'); await say(e.steps[i]); }
      } else {
        await bundle(S, p);
        await say(e.bundle);
      }
      await say(e.final);
    }
    // giải thích tương tác: bé chạm từng que
    function tapWhy(p, S) {
      return new Promise(async resolve => {
        const e = explain(p);
        await say(e.intro);
        let k = 0;
        const targets = p.op === '+' ? S.B : S.A.slice().reverse().slice(0, p.b);
        if (p.op === '+') S.A.forEach(s => s.classList.add('on'));
        targets.forEach(s => s.classList.add('tap'));
        await say(p.op === '+' ? T.tapOn : T.tapDown);
        let busy = false;
        targets.forEach(s => s.onclick = async () => {
          if (busy || !s.classList.contains('tap')) return;
          busy = true; s.classList.remove('tap'); s.onclick = null; G.sfx('tap'); k++;
          if (p.op === '+') { mark(s, p.a + k); await say(N(p.a + k)); if (p.a + k === 10 && ans(p) > 10) { await say(T.bundled); } }
          else { s.classList.add('gone'); await say(N(p.a - k)); }
          busy = false;
          if (k === targets.length) {
            if (e.kind === 'ten') { await bundle(S, p); await say(e.bundle); }
            await say(e.final); resolve();
          }
        });
      });
    }
    // sau khi sai: bé chạm que để đếm tất cả
    function freeCount(S) {
      let c = 0;
      [...S.A, ...S.B].forEach(s => { s.classList.add('tap'); s.onclick = () => { if (!s.classList.contains('tap')) return; s.classList.remove('tap'); c++; G.sfx('tap'); mark(s, c); if (!G.isSpeaking()) G.say(N(c)); }; });
    }

    async function waitOk() {
      const b = G.el('button', 'LM-ok', '👍 Con hiểu rồi'); main.appendChild(b);
      say(T.understood);
      await new Promise(r => b.onclick = () => { G.sfx('tap'); r(); });
      G.stop(); b.remove();
    }

    // ---------- chống bấm bừa: khoá nút khi đang nói; chạm < 0.6s sau khi mở khoá không tính
    let unlockAt = 0, fastWarned = false, gateBusy = false;
    const lock = bs => bs.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    const unlock = bs => { bs.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); }); unlockAt = performance.now(); };
    async function ask(text, bs) { gateBusy = true; await G.askWait(text, bs); gateBusy = false; unlockAt = performance.now(); }
    function waitTap(bs) {
      return new Promise(res => bs.forEach(b => b.onclick = async () => {
        if (!alive || gateBusy || b.disabled || b.classList.contains('no')) return;
        if (performance.now() - unlockAt < 600) {               // chạm quá nhanh -> không tính
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          if (!fastWarned) { fastWarned = true; gateBusy = true; lock(bs); await say(T.fast); unlock(bs); gateBusy = false; }
          return;
        }
        bs.forEach(x => x.onclick = null); res(+b.dataset.n);
      }));
    }

    // ---------- dạy lại bằng que tính khi bé chọn sai
    async function teach(p, picked, brief) {
      const r = ans(p);
      const cap = G.el('div', 'LM-cap'); main.appendChild(cap);
      const setCap = h => { cap.innerHTML = '<span>' + h + '</span>'; };
      const S = drawSticks(p);
      [...S.A, ...S.B].forEach(s => s.style.visibility = 'hidden');
      const speak = async t => { if (!alive) return; await say(t); };
      if (!brief) {
        if (picked === r - 1) await speak(T.less);
        else if (picked === r + 1) await speak(T.more);
        else if (p.op === '+' && picked === p.a) await speak(T.forgotAdd);
        else if (p.op === '-' && picked === p.a + p.b) await speak(T.forgotSub);
      } else await speak(T.again);
      if (!alive) return;
      // A que
      S.A.forEach((s, k) => setTimeout(() => { s.style.visibility = ''; s.classList.add('pop', 'on'); }, k * 50));
      setCap(String(p.a));
      if (!brief) await speak(T.have(p.a)); else await G.sleep(500);
      if (!alive) return;
      if (p.op === '+') {
        S.B.forEach((s, k) => setTimeout(() => { s.style.visibility = ''; s.classList.add('pop'); }, k * 60));
        setCap(p.a + ' <span class="hl" style="border:0;box-shadow:none;padding:0;background:none">+ ' + p.b + '</span>');
        if (!brief) { await speak(T.addB(p.b)); await speak(T.countOn); } else await G.sleep(500);
        let queue = S.B.slice(), k = p.a, bundled = false;
        const seq = [String(p.a)];
        const maybeBundle = async () => {
          if (k === 10 && r > 10 && !bundled) {
            bundled = true; const rest = await bundle(S, p);
            queue = rest.slice(rest.length - queue.length);
            seq[seq.length - 1] = '<b class="hl">🎀10</b>'; setCap(seq.join(', '));
            if (!brief) await speak(T.tenBundle); else await G.sleep(500);
          }
        };
        await maybeBundle();
        while (queue.length && alive) {
          const s = queue.shift(); k++; G.sfx('tap'); mark(s, k);
          seq.push('<b class="hl">' + k + '</b>'); setCap(seq.join(', '));
          if (!brief) await speak(N(k)); else await G.sleep(380);
          await maybeBundle();
        }
      } else {
        setCap(p.a + ' − ' + p.b);
        if (!brief) await speak(T.subB(p.b)); else await G.sleep(500);
        const seq = [String(p.a)];
        for (let i = 0; i < p.b && alive; i++) {
          const s = S.A[p.a - 1 - i]; G.sfx('pop'); s.classList.remove('on'); s.classList.add('fly');
          const k = p.a - 1 - i; seq.push('<b class="hl">' + k + '</b>'); setCap(seq.join(', '));
          if (!brief) await speak(N(k)); else await G.sleep(420);
        }
      }
      if (!alive) return;
      setCap(p.a + (p.op === '+' ? ' + ' : ' − ') + p.b + ' = <b class="hl">' + r + '</b>');
      await speak(T.so(p));
      return cap;
    }

    async function question(i, p, interactive) {
      main.innerHTML = ''; sticksBox = null; setProg(i);
      const dino = G.el('div', 'LM-dino'); const dv = art('dino'); if (dv != null) put(dino, dv); else dino.textContent = '🦖';
      main.appendChild(dino);
      const q = G.el('div', 'LM-q', `${p.a} <span class="op">${p.op === '+' ? '+' : '−'}</span> ${p.b} = <span class="qm">?</span>`); main.appendChild(q);
      const box = G.el('div', 'LM-ans'); main.appendChild(box);
      let nums = choices(p), btns = [];
      const makeBtns = () => {
        box.innerHTML = '';
        btns = nums.map(n => { const b = G.el('button', 'LM-a', `<div class="d">${n}</div>${dots(n)}`); b.dataset.n = n; if (n === ans(p)) b.dataset.ok = '1'; box.appendChild(b); return b; });
      };
      const reshuffle = () => { const old = nums.join(); for (let t = 0; t < 8 && nums.join() === old; t++) nums = G.shuffle(nums); makeBtns(); };
      makeBtns();
      G.learn.q(qid(p));                         // sổ học: mỗi câu ghi một lần
      await ask(qText(p), btns);
      if (!alive) return false;
      let first = true, wrong = 0, hand = null;
      while (true) {
        const n = await waitTap(btns);
        if (!alive) return false;
        if (n === ans(p)) break;
        first = false; wrong++;
        lock(btns); gateBusy = true;
        const wb = btns.find(b => +b.dataset.n === n); wb.classList.add('no');
        await G.retry();
        if (!alive) return false;
        box.style.visibility = 'hidden';
        const cap = await teach(p, n, wrong >= 2);
        if (!alive) return false;
        await G.sleep(600);
        if (cap) cap.remove();
        reshuffle(); box.style.visibility = '';
        if (wrong >= 2) {                          // dẫn tay: nút đúng sáng + 👆, các nút khác mờ
          const right = btns.find(b => +b.dataset.n === ans(p));
          btns.forEach(b => { if (b !== right) b.classList.add('no'); });
          right.classList.add('guide');
          lock(btns); await say(T.tapThis(ans(p))); unlock(btns);
          hand = G.el('div', 'LM-hand', '👆'); main.appendChild(hand);
          const rr = right.getBoundingClientRect(), mr = main.getBoundingClientRect();
          hand.style.left = (rr.left - mr.left + rr.width / 2 - 40) + 'px'; hand.style.top = (rr.top - mr.top + rr.height - 70) + 'px';
          gateBusy = false;
        } else {
          gateBusy = false;
          await ask([T.askAgain, qText(p)], btns);
        }
        if (!alive) return false;
      }
      if (hand) hand.remove();
      sticksBox && sticksBox.remove(); sticksBox = null;
      const right = btns.find(b => +b.dataset.n === ans(p));
      btns.forEach(b => { b.onclick = null; b.classList.remove('guide'); if (b !== right) b.classList.add('no'); }); right.classList.add('yes');
      q.innerHTML = `${p.a} <span class="op">${p.op === '+' ? '+' : '−'}</span> ${p.b} = <span class="qm">${ans(p)}</span>`;
      const r = right.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
      await G.cheer();
      if (!alive) return false;
      box.remove();
      const S = drawSticks(p);
      if (interactive && first) await tapWhy(p, S); else await showWhy(p, S);
      if (!alive) return false;
      await waitOk();
      return first;
    }

    (async () => {
      setProg(0);
      const dino0 = G.el('div', 'LM-dino'); const dv0 = art('dino'); if (dv0 != null) put(dino0, dv0); else dino0.textContent = '🦖';
      main.appendChild(dino0); main.appendChild(G.el('div', 'LM-q', '⛰️ ➕ ➖'));
      await say(T.intro);
      let level = Math.min(3, Math.max(1, +(G.state.mathStart || 1))), streak = 0, good = 0;   // mathStart: chỉ để test
      // thứ tự: bớt ở câu 4 và 7; tương tác ở câu 3, 6, 8
      const subAt = new Set([3, 6]), interAt = new Set([2, 5, 7]);
      for (let i = 0; i < TOTAL && alive; i++) {
        const pool = subAt.has(i) ? P.sub : level === 1 ? P.add1 : level === 2 ? P.add2 : P.add3;
        const p = pick(pool);
        const ok = await question(i, p, interAt.has(i));
        if (!alive) return;
        if (ok) { good++; if (!subAt.has(i)) streak++; } else streak = 0;
        if (streak >= 2 && level < 3 && i < TOTAL - 1) { level++; streak = 0; await say(T.levelUp); }
        if (!ok && level > 1 && !subAt.has(i)) { level--; }
      }
      if (!alive) return;
      setProg(TOTAL);
      const stars = good >= 7 ? 3 : good >= 4 ? 2 : 1;
      main.innerHTML = '';
      const end = G.el('div', 'LM-end', `<div class="big">🏔️🦖</div><div class="stars">${'⭐'.repeat(stars)}</div>`); main.appendChild(end);
      G.sfx('win'); G.burst();
      await say([T.end, T.starsSay(stars)]);
      if (alive) api.done({ stars });
    })();
  }

  function phrases() {
    const P = allProblems(), out = new Set();
    T.intro.forEach(s => out.add(s));
    [T.tapOn, T.tapDown, T.tapAll, T.bundled, T.wrongCount, T.understood, T.levelUp, T.end].forEach(s => out.add(s));
    [1, 2, 3].forEach(n => out.add(T.starsSay(n)));
    [T.askAgain, T.less, T.more, T.forgotAdd, T.forgotSub, T.countOn, T.tenBundle, T.again, T.fast].forEach(s => out.add(s));
    for (let i = 1; i <= 20; i++) { out.add(T.have(i)); out.add(T.addB(i)); out.add(T.subB(i)); out.add(T.tapThis(i)); }
    for (const p of [...P.add1, ...P.add2, ...P.add3, ...P.sub]) {
      const e = explain(p);
      out.add(qText(p)); out.add(T.so(p)); out.add(e.intro); out.add(e.final);
      if (e.bundle) out.add(e.bundle);
      (e.steps || []).forEach(s => out.add(s));
    }
    for (let i = 0; i <= 20; i++) out.add(N(i));
    return [...out];
  }

  // ---------- kho câu hỏi cho sổ học (quái cũ quay lại)
  const qid = p => 'math:' + p.a + p.op + p.b;
  // mức: cộng tới 10 dễ, tới 14 hoặc 10 + mấy vừa, tới 19 khó; bớt 1-2 dễ, bớt 3-4 vừa
  const lvOf = p => p.op === '-' ? (p.b <= 2 ? 1 : 2) : ans(p) <= 10 ? 1 : ans(p) <= 14 || p.a === 10 || p.b === 10 ? 2 : 3;
  // nhiễu: thiếu/thừa một que, quên thêm, thêm thay vì bớt; đáp án đúng lúc nhỏ nhất, lúc giữa, lúc lớn nhất
  function wrongs(p) {
    const r = ans(p), add = p.op === '+';
    const c = [[r - 1, r + 1], [r - 1, add ? p.a : r - 2, r - 2], [r + 1, add ? r + 2 : p.a + p.b]][(p.a + p.b * 2) % 3];
    return [...new Set([...c, r + 1, r - 1, r + 2])].filter(x => x >= 1 && x <= 20 && x !== r).slice(0, 2);
  }
  // đề và que tính (tự đủ style); phép bớt chỉ vẽ số que lúc đầu, để bé tự bớt
  function cardShow(p) {
    const stick = (i, c) => `<div style="width:20px;height:104px;box-sizing:border-box;flex:none;border:4px solid #7a4a12;border-radius:10px;margin-left:${i && i % 5 === 0 ? 18 : i ? 5 : 0}px;background:linear-gradient(#ff5d5d 0 14px,#7a4a12 14px 18px,${c} 18px)"></div>`;
    const grp = (n, c) => `<div style="display:flex">${Array.from({ length: n }, (_, i) => stick(i, c)).join('')}</div>`;
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:18px;color:#2b2140;font-weight:900">
      <div style="font-size:92px;line-height:1.1;letter-spacing:4px;white-space:nowrap">${p.a} <span style="color:#ff7aa2">${p.op === '+' ? '+' : '−'}</span> ${p.b} = <span style="color:#3aa0e0">?</span></div>
      <div style="display:flex;gap:56px">${grp(p.a, '#ffb347')}${p.op === '+' ? grp(p.b, '#ff8f6b') : ''}</div></div>`;
  }
  G.learn.bank('math', {
    items: () => {
      const P = allProblems();
      return [...P.add1, ...P.add2, ...P.add3, ...P.sub].map(p => ({ id: qid(p), skill: p.op === '+' ? 'toan.cong' : 'toan.tru', label: p.a + (p.op === '+' ? ' + ' : ' − ') + p.b, lv: lvOf(p) }));
    },
    card: id => {
      const m = /^math:(\d+)([+-])(\d+)$/.exec(id), p = { op: m[2], a: +m[1], b: +m[3] }, e = explain(p);
      return {
        ask: qText(p), show: cardShow(p),
        opts: [{ html: String(ans(p)), ok: true }, ...wrongs(p).map(n => ({ html: String(n) }))],
        why: [e.intro, ...(e.bundle ? [e.bundle] : e.steps), T.so(p)],
        brief: [T.so(p)],
      };
    },
  });

  G.registerLesson({ id: 'math', title: 'Núi Que Tính', place: 'mountain', icon: '⛰️', phrases, run });
})();


// ===== Bài "Đảo Nghe Hết Câu" (id: listen) — nghe hết câu, đếm thầm 1-2-3 rồi mới đáp =====
(function () {
  const hero = () => (window.G && G.state && G.state.heroName) || 'Bum';

  // Dữ liệu câu hỏi (hàm, để lấy tên bé mới nhất). Thông tin quan trọng nằm ở CUỐI câu.
  // id, lv, label: cho sổ học; clue: đoạn câu (thứ tự theo chunks) có chỗ mấu chốt; cw: đáp án nhiễu riêng cho thẻ ôn
  // kind: 'num' -> đáp án là số (chữ số + chấm); 'pic' -> emoji; 'color' -> mảng màu
  function questions() {
    const H = hero();
    return [
      { id: 'cam', lv: 2, label: 'Nghe: mấy quả cam', clue: 0,
        q: 'Trong rổ có ba quả táo và hai quả cam, hỏi có mấy quả cam?', kind: 'num', ok: 2, wrong: [3, 5],
        hl: ['hai quả cam', 'mấy quả cam'], ex: ['Câu hỏi hỏi con về quả cam, không phải quả táo.', 'Có hai quả cam.'] },
      { id: 'meo', lv: 2, label: 'Nghe: mèo thích ăn gì', clue: 1, cw: ['🌿', '🍌'],
        q: 'Khủng long Đốm thích ăn lá cây, còn bạn mèo thì thích ăn gì?', kind: 'pic', ok: '🐟', wrong: ['🥕', '🍌'],
        hl: ['bạn mèo thì thích ăn gì'], ex: ['Câu hỏi hỏi con về bạn mèo, không phải khủng long.', 'Bạn mèo thích ăn cá.'] },
      { id: 'lon', lv: 2, label: 'Nghe: bạn lợn màu gì', clue: 2,
        q: 'Bạn gà màu vàng, bạn ếch màu xanh, còn bạn lợn màu gì?', kind: 'color', ok: '#ff9ec4', wrong: ['#ffd23f', '#5cc94a'],
        hl: ['bạn lợn màu gì'], ex: ['Câu hỏi hỏi con về màu của bạn lợn.', 'Bạn lợn màu hồng.'] },
      { id: 'mat', lv: 1, label: 'Nghe: con có mấy mắt', clue: 2,
        q: 'Con có hai tai, một cái mũi, hỏi con có mấy mắt?', kind: 'num', ok: 2, wrong: [1, 3],
        hl: ['mấy mắt'], ex: ['Câu hỏi hỏi con có mấy mắt, không phải tai hay mũi.', 'Con có hai mắt.'] },
      { id: 'dem', lv: 1, label: 'Nghe: ban đêm trên trời có gì', clue: 1,
        q: 'Ban ngày có ông mặt trời, còn ban đêm thì trên trời có gì?', kind: 'pic', ok: '🌙', wrong: ['☀️', '🌈'],
        hl: ['ban đêm'], ex: ['Câu hỏi hỏi con về ban đêm, không phải ban ngày.', 'Ban đêm trên trời có ông trăng.'] },
      { id: 'cho', lv: 3, label: 'Nghe: mấy con chó', clue: 1,
        q: 'Trên cây có bốn con chim, dưới đất có một con chó, hỏi dưới đất có mấy con chó?', kind: 'num', ok: 1, wrong: [4, 5],
        hl: ['một con chó', 'mấy con chó'], ex: ['Câu hỏi hỏi con về con chó, không phải con chim.', 'Dưới đất có một con chó.'] },
      { id: 'ngu', lv: 3, label: 'Nghe: đi ngủ ôm gì', clue: 2,
        q: 'Trời mưa thì con mang ô, trời nắng thì con đội mũ, còn đi ngủ thì con ôm gì?', kind: 'pic', ok: '🧸', wrong: ['☂️', '🧢'],
        hl: ['đi ngủ thì con ôm gì'], ex: ['Câu hỏi hỏi con lúc đi ngủ.', 'Đi ngủ thì con ôm gấu bông.'] },
      { id: 'bi', lv: 3, label: 'Nghe: mấy viên bi xanh', clue: 0, cw: [5, 2],
        q: H + ' có năm viên bi đỏ và ba viên bi xanh, hỏi ' + H + ' có mấy viên bi xanh?', kind: 'num', ok: 3, wrong: [5, 8],
        hl: ['ba viên bi xanh', 'mấy viên bi xanh'], ex: ['Câu hỏi hỏi con về bi xanh, không phải bi đỏ.', H + ' có ba viên bi xanh.'] },
    ];
  }
  const INTRO = () => [
    'Mình làm xong việc này đã!',
    'Chào mừng con đến Đảo Nghe Hết Câu!',
    'Bạn khủng long sẽ hỏi con. Con nghe hết câu, đếm thầm một, hai, ba, rồi mới trả lời nhé.',
  ];
  const REMIND = 'Con nghe hết câu đã nhé.';
  const PATIENT = 'Con chờ giỏi lắm, được một ngôi sao kiên nhẫn!';
  const SLOW = 'Mình nghe lại thật chậm nhé.';
  const RULE = 'Con nhớ nhé: nghe hết câu, đếm thầm một, hai, ba, rồi mới chạm.';
  const AGAIN = 'Mình nghe lại nhanh nhé.';
  const TAPTHIS = 'Con chạm vào đây nhé.';
  const FAST = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  // cắt câu theo dấu phẩy để đọc chậm từng đoạn
  const chunks = q => q.split(/(?<=,)\s+/);
  const END = () => ['Con nghe hết câu giỏi quá!', 'Con được chìa khoá của Đảo Nghe Hết Câu rồi!'];

  const CSS = `
  .LN{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#8fdcff 0%,#c8eeff 55%,#fff3c9 78%,#ffe39a 100%)}
  .LN-bg{position:absolute;inset:0;z-index:0}
  .LN-bg>*{width:100%;height:100%}
  .LN-sea{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(#6fd0f5,#3fb4e6);z-index:0}
  .LN-sand{position:absolute;left:-10%;right:-10%;bottom:40px;height:150px;border-radius:50% 50% 0 0;background:#ffe39a;z-index:0}
  .LN-cloud{position:absolute;background:#fff;border-radius:60px;opacity:.9;z-index:0}
  .LN-top{position:absolute;top:16px;left:16px;right:16px;height:96px;display:flex;align-items:center;gap:18px;z-index:5}
  .LN-home{width:92px;height:92px;border-radius:28px;font-size:50px;background:#fffaf0;box-shadow:0 6px 0 rgba(0,0,0,.18);flex:none}
  .LN-prog{display:flex;gap:10px;background:rgba(255,250,240,.85);padding:12px 18px;border-radius:40px;box-shadow:0 4px 0 rgba(0,0,0,.1)}
  .LN-dot{width:40px;height:40px;border-radius:50%;background:#e4dccd;display:flex;align-items:center;justify-content:center;font-size:26px;transition:transform .3s}
  .LN-dot.cur{background:#ffd23f;transform:scale(1.2);box-shadow:0 0 0 4px #fff}
  .LN-dot.done{background:#7ed957}
  .LN-pat{margin-left:auto;display:flex;align-items:center;gap:4px;background:rgba(255,250,240,.85);padding:10px 16px;border-radius:40px;box-shadow:0 4px 0 rgba(0,0,0,.1)}
  .LN-pat .lbl{font-size:40px;margin-right:6px}
  .LN-ps{font-size:36px;color:#d9d0c0;transition:transform .3s,color .3s;line-height:1}
  .LN-ps.on{color:#ffbf00;text-shadow:0 2px 0 #c98a00;animation:LN-pop .6s}
  @keyframes LN-pop{0%{transform:scale(.3)}60%{transform:scale(1.6)}100%{transform:scale(1)}}
  .LN-scene{position:absolute;left:40px;right:40px;top:126px;height:330px;display:flex;align-items:center;gap:26px;z-index:2}
  .LN-dino{width:280px;height:300px;flex:none;display:flex;align-items:flex-end;justify-content:center;font-size:220px;line-height:1;filter:drop-shadow(0 8px 0 rgba(0,0,0,.12))}
  .LN-dino>*{max-width:100%;max-height:100%}
  .LN-dino.talk{animation:LN-bob .5s ease-in-out infinite alternate}
  @keyframes LN-bob{to{transform:translateY(-10px) rotate(-2deg)}}
  .LN-bubble{position:relative;flex:1;background:#fffaf0;border:6px solid #2b2140;border-radius:40px;padding:26px 34px;font-size:38px;font-weight:800;line-height:1.3;min-height:150px;display:flex;align-items:center}
  .LN-bubble:before{content:"";position:absolute;left:-34px;top:50%;margin-top:-20px;border:20px solid transparent;border-right:30px solid #2b2140;border-left:0}
  .LN-bubble:after{content:"";position:absolute;left:-23px;top:50%;margin-top:-13px;border:13px solid transparent;border-right:20px solid #fffaf0;border-left:0}
  .LN-ear{position:absolute;left:40px;top:452px;display:flex;align-items:center;gap:10px;background:#2b2140;color:#fff;padding:10px 26px 10px 16px;border-radius:40px;font-size:34px;font-weight:800;z-index:4;opacity:0;transform:scale(.6);transition:opacity .25s,transform .25s;pointer-events:none}
  .LN-ear.on{opacity:1;transform:scale(1)}
  .LN-ear .e{font-size:50px;display:inline-block;animation:LN-ear 0.9s ease-in-out infinite}
  @keyframes LN-ear{0%,100%{transform:rotate(-12deg) scale(1)}50%{transform:rotate(12deg) scale(1.2)}}
  .LN-ear .w{display:inline-flex;gap:5px;align-items:flex-end;height:30px}
  .LN-ear .w i{width:7px;background:#7fd3ff;border-radius:4px;animation:LN-wave .8s ease-in-out infinite}
  .LN-ear .w i:nth-child(2){animation-delay:.15s}.LN-ear .w i:nth-child(3){animation-delay:.3s}
  @keyframes LN-wave{0%,100%{height:8px}50%{height:30px}}
  .LN-tip{position:absolute;left:470px;top:452px;background:#ff7aa2;color:#fff;font-size:36px;font-weight:800;padding:10px 28px;border-radius:30px;z-index:6;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}
  .LN-tip.on{opacity:1}
  .LN-ans{position:absolute;left:0;right:0;bottom:44px;display:flex;justify-content:center;gap:56px;z-index:3}
  .LN-b{width:230px;height:230px;border-radius:40px;background:#fffaf0;box-shadow:0 10px 0 rgba(0,0,0,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:transform .1s,opacity .2s,filter .2s;border:6px solid #fff}
  .LN-b:active:not(.g-locked){transform:translateY(6px);box-shadow:0 4px 0 rgba(0,0,0,.2)}
  .LN-b .pic{font-size:140px;line-height:1}
  .LN-b .dig{font-size:110px;font-weight:900;line-height:1;color:#2b2140}
  .LN-b .dots{display:grid;grid-template-columns:repeat(5,22px);gap:8px;margin-top:8px;justify-content:center}
  .LN-b .dots i{width:22px;height:22px;border-radius:50%;background:#ff7aa2}
  .LN-b .sw{width:150px;height:150px;border-radius:50%;border:6px solid rgba(0,0,0,.15)}
  .LN-b.LN-hold{pointer-events:none;opacity:.55}
  .LN-b.LN-hold.right{opacity:1}
  .LN-b.right{border-color:#7ed957;background:#eaffdf;transform:scale(1.08)}
  .LN-b.no{animation:g-shake .35s;opacity:.5}
  .LN-bubble .ck{transition:opacity .2s}
  .LN-bubble.slow .ck{opacity:.4}
  .LN-bubble.slow .ck.cur{opacity:1}
  .LN-bubble .ck.cur{opacity:1;text-decoration:underline 5px #7fd3ff;text-underline-offset:8px}
  .LN-bubble.slow .ck.done{opacity:1}
  .LN-bubble mark{background:#ffd23f;border-radius:10px;padding:0 4px;-webkit-box-decoration-break:clone;box-decoration-break:clone;color:#2b2140;box-shadow:0 0 0 3px #ff7aa2}
  .LN-b.guide{border-color:#ffbf00;background:#fff3c4;animation:LN-glow 1s ease-in-out infinite}
  @keyframes LN-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,191,0,.9),0 10px 0 rgba(0,0,0,.2);transform:scale(1)}50%{box-shadow:0 0 0 24px rgba(255,191,0,0),0 10px 0 rgba(0,0,0,.2);transform:scale(1.07)}}
  .LN-b.dim{opacity:.3;filter:grayscale(1);pointer-events:none}
  .LN-hand{position:absolute;font-size:100px;z-index:8;pointer-events:none;animation:LN-tap .9s ease-in-out infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
  @keyframes LN-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
  .LN-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:9;background:rgba(255,250,240,.88)}
  .LN-end .row{display:flex;align-items:flex-end;gap:30px;font-size:180px;line-height:1}.LN-end .row>*{max-height:220px}
  .LN-end .big{font-size:180px;animation:LN-pop .8s}
  .LN-end .st{font-size:110px;color:#ffbf00;text-shadow:0 5px 0 #c98a00;letter-spacing:10px}
  `;

  function dinoHTML() {
    try {
      if (window.ART && ART.dino) {
        const d = typeof ART.dino === 'function' ? ART.dino() : ART.dino;
        if (typeof d === 'string' && d) return d;
        if (d && d.nodeType) return d.outerHTML;
      }
    } catch (e) {}
    return '🦖';
  }
  function bgHTML() {
    try {
      if (window.ART && typeof ART.bg === 'function') {
        const b = ART.bg('island');
        if (typeof b === 'string' && b) return b;
        if (b && b.nodeType) return b.outerHTML;
      }
    } catch (e) {}
    return '';
  }
  function dots(n) { let s = ''; for (let i = 0; i < n; i++) s += '<i></i>'; return '<div class="dots">' + s + '</div>'; }
  function face(kind, v) {
    if (kind === 'num') return '<div class="dig">' + v + '</div>' + dots(v);
    if (kind === 'color') return '<div class="sw" style="background:' + v + '"></div>';
    return '<div class="pic">' + v + '</div>';
  }

  // ---------- sổ học: thẻ ôn câu từng sai. Bé phải NGHE câu hỏi, giữa thẻ chỉ có cái tai, không gợi ý gì.
  function cardFace(kind, v) {                                   // như face() nhưng tự đủ style
    if (kind === 'color') return '<div style="width:130px;height:130px;box-sizing:border-box;border-radius:50%;border:6px solid rgba(0,0,0,.15);background:' + v + '"></div>';
    if (kind === 'pic') return '<div style="font-size:120px;line-height:1">' + v + '</div>';
    const dot = '<i style="width:20px;height:20px;border-radius:50%;background:#ff7aa2"></i>';
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div style="font-size:100px;font-weight:900;line-height:1">' + v +
      '</div><div style="display:flex;gap:7px">' + dot.repeat(v) + '</div></div>';
  }
  G.learn.bank('listen', {
    items: () => questions().map(x => ({ id: 'listen:' + x.id, skill: 'kn.nghe', label: x.label, lv: x.lv })),
    card: id => {
      const x = questions().find(o => 'listen:' + o.id === id);
      return {
        ask: x.q, show: '<div style="font-size:170px;line-height:1.2">👂</div>',
        opts: [{ html: cardFace(x.kind, x.ok), ok: true }, ...(x.cw || x.wrong).map(v => ({ html: cardFace(x.kind, v) }))],
        why: [SLOW, chunks(x.q)[x.clue], ...x.ex],               // nghe lại đúng đoạn mấu chốt rồi mới giảng
        brief: [x.ex[1]],
      };
    },
  });

  G.registerLesson({
    id: 'listen', title: 'Đảo Nghe Hết Câu', place: 'island', icon: '👂',
    phrases() {
      const qs = questions();
      return [...INTRO(), ...qs.map(x => x.q), ...qs.flatMap(x => chunks(x.q)), ...qs.flatMap(x => x.ex),
        REMIND, PATIENT, SLOW, RULE, AGAIN, TAPTHIS, FAST, ...END()];
    },
    run(stage, api) {
      let alive = true;
      const log = (...a) => { try { (window.__log = window.__log || []).push(a); } catch (e) {} };
      stage.innerHTML = '';
      const root = G.el('div', 'LN');
      root.innerHTML = '<style>' + CSS + '</style>' +
        (bgHTML() ? '<div class="LN-bg">' + bgHTML() + '</div>' :
          '<div class="LN-cloud" style="left:120px;top:150px;width:180px;height:60px"></div><div class="LN-cloud" style="left:900px;top:110px;width:240px;height:70px"></div><div class="LN-sand"></div><div class="LN-sea"></div>') +
        '<div class="LN-top"><button class="LN-home" aria-label="về bản đồ">🏠</button><div class="LN-prog"></div>' +
        '<div class="LN-pat"><span class="lbl">🐢</span></div></div>' +
        '<div class="LN-scene"><div class="LN-dino"></div><div class="LN-bubble"></div></div>' +
        '<div class="LN-ear"><span class="e">👂</span><span>đang nghe…</span><span class="w"><i></i><i></i><i></i></span></div>' +
        '<div class="LN-tip">👂 Nghe hết câu đã nhé!</div>' +
        '<div class="LN-ans"></div>';
      stage.appendChild(root);
      const $ = s => root.querySelector(s);
      $('.LN-dino').innerHTML = dinoHTML();
      $('.LN-home').onclick = () => { if (!alive) return; alive = false; G.stop(); G.sfx('tap'); api.quit(); };

      const QS = questions(), N = QS.length;
      const prog = $('.LN-prog'), pat = $('.LN-pat');
      QS.forEach(() => prog.appendChild(G.el('div', 'LN-dot', '')));
      const pstars = []; for (let i = 0; i < N; i++) { const s = G.el('span', 'LN-ps', '★'); pat.appendChild(s); pstars.push(s); }
      const dino = $('.LN-dino'), bubble = $('.LN-bubble'), ear = $('.LN-ear'), tip = $('.LN-tip'), ansBox = $('.LN-ans');

      let patience = 0, wrongs = 0;
      let early = false, remindPending = false, remindedThisQ = false, tipT = 0;
      let unlockAt = 0, fastWarned = false, teaching = false;

      async function speak(t) { dino.classList.add('talk'); await G.say(t); dino.classList.remove('talk'); }

      // hỏi (có khoá nút + đếm 1-2-3) — dùng lại khi trả lời sai
      async function ask(q, btns) {
        ear.classList.add('on'); dino.classList.add('talk');
        await G.askWait(q, btns);
        dino.classList.remove('talk'); ear.classList.remove('on');
        if (!alive) return;
        if (remindPending) {        // nhắc bằng giọng sau khi đọc xong (không cắt ngang câu hỏi)
          remindPending = false;
          btns.forEach(b => b.classList.add('g-locked'));
          await speak(REMIND);
          btns.forEach(b => b.classList.remove('g-locked'));
        }
      }

      async function question(i) {
        const Q = QS[i];
        [...prog.children].forEach((d, k) => { d.className = 'LN-dot' + (k < i ? ' done' : k === i ? ' cur' : ''); d.textContent = k < i ? '✓' : ''; });
        early = false; remindedThisQ = false; remindPending = false;
        bubble.textContent = Q.q;
        ansBox.innerHTML = '';
        let opts = G.shuffle([{ v: Q.ok, ok: true }, ...Q.wrong.map(v => ({ v, ok: false }))]);
        let resolve = null, busy = true, btns = [];
        const makeBtns = () => {
          ansBox.innerHTML = '';
          btns = opts.map(o => {
            const b = G.el('div', 'LN-b', face(Q.kind, o.v));
            b.setAttribute('role', 'button'); b.dataset.ok = o.ok ? '1' : '0';
            b.addEventListener('pointerdown', async () => {
              if (!alive) return;
              if (b.classList.contains('g-locked')) {          // bấm sớm khi đang nghe
                if (!teaching) {
                  early = true; log('early', i);
                  tip.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => tip.classList.remove('on'), 1600);
                  if (!remindedThisQ) { remindedThisQ = true; remindPending = true; }
                }
                return;
              }
              if (busy || !resolve || b.classList.contains('dim')) return;
              if (performance.now() - unlockAt < 600) {       // chạm quá nhanh sau khi mở khoá: không tính
                b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); log('fast', i);
                if (!fastWarned) {
                  fastWarned = true; busy = true; btns.forEach(x => x.classList.add('g-locked'));
                  await speak(FAST);
                  btns.forEach(x => x.classList.remove('g-locked')); unlockAt = performance.now(); busy = false;
                }
                return;
              }
              busy = true; G.sfx('tap'); const r = resolve; resolve = null; r({ b, ok: o.ok });
            });
            ansBox.appendChild(b); return b;
          });
        };
        const reshuffle = () => {
          const key = () => opts.map(o => o.v).join();
          const old = key(); for (let t = 0; t < 8 && key() === old; t++) opts = G.shuffle(opts);
          makeBtns();
        };
        makeBtns();
        let wrongHere = 0, guided = false;
        G.learn.q('listen:' + Q.id);                     // sổ học: mỗi câu ghi một lần
        while (alive) {
          const p = new Promise(r => (resolve = r));
          if (guided) { busy = false; unlockAt = performance.now(); }
          else { busy = true; await ask(Q.q, btns); busy = false; unlockAt = performance.now(); }
          if (!alive) return;
          const r = await p;
          if (!alive) return;
          btns.forEach(b => b.classList.add('LN-hold'));
          if (r.ok) {
            hideHand();
            r.b.classList.remove('guide'); r.b.classList.add('right'); log('right', i);
            bubble.textContent = Q.q;
            const rect = r.b.getBoundingClientRect(); G.burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
            await G.cheer();
            if (!alive) return;
            if (!early && !wrongHere) { patience++; pstars[patience - 1].classList.add('on'); G.sfx('star'); log('patience', patience); await speak(PATIENT); }
            return;
          }
          wrongs++; wrongHere++; log('wrong', i);
          r.b.classList.remove('no'); void r.b.offsetWidth; r.b.classList.add('no');
          btns.forEach(b => b.classList.add('g-locked'));
          teaching = true;
          await G.retry();
          if (!alive) return;
          r.b.classList.remove('no');
          await teach(Q, wrongHere >= 2);
          if (!alive) return;
          reshuffle();
          if (wrongHere >= 2) {                           // dẫn tay: nút đúng sáng + 👆
            guided = true;
            const right = btns.find(b => b.dataset.ok === '1');
            btns.forEach(b => { if (b !== right) b.classList.add('dim'); b.classList.add('g-locked'); });
            right.classList.add('guide');
            await speak(TAPTHIS);
            btns.forEach(b => b.classList.remove('g-locked'));
            showHand(right);
          }
          teaching = false;
        }
      }

      // ---- dạy lại khi bé trả lời sai: đọc chậm từng đoạn, tô từ khoá, giải thích, nhắc luật
      function markHTML(text, hl) {
        let h = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        for (const k of hl) h = h.split(k).join('<mark>' + k + '</mark>');
        return h;
      }
      async function teach(Q, brief) {
        const cs = chunks(Q.q);
        bubble.innerHTML = '<div>' + cs.map(c => '<span class="ck">' + markHTML(c, Q.hl) + '</span>').join(' ') + '</div>';
        const spans = [...bubble.querySelectorAll('.ck')];
        bubble.classList.add('slow');
        if (!brief) {
          await speak(SLOW);
          for (let k = 0; k < spans.length && alive; k++) {
            spans.forEach((s, j) => { s.classList.toggle('cur', j === k); s.classList.toggle('done', j < k); });
            await speak(cs[k]);
            await G.sleep(700);
          }
          spans.forEach(s => { s.classList.remove('cur'); s.classList.add('done'); });
          if (!alive) return;
          await speak(Q.ex);
          if (!alive) return;
          await speak(RULE);
        } else {
          spans.forEach(s => s.classList.add('done'));
          await speak(AGAIN);
          if (!alive) return;
          await speak(Q.ex[1]);
        }
        bubble.classList.remove('slow');
      }
      let hand = null;
      function showHand(b) {
        hideHand(); hand = G.el('div', 'LN-hand', '👆'); root.appendChild(hand);
        const r = b.getBoundingClientRect(), rr = root.getBoundingClientRect();
        hand.style.left = (r.left - rr.left + r.width / 2 - 40) + 'px'; hand.style.top = (r.top - rr.top + r.height - 80) + 'px';
      }
      function hideHand() { if (hand) { hand.remove(); hand = null; } }

      (async () => {
        bubble.textContent = '👋 👂 1 · 2 · 3 🙂';
        await speak(INTRO()); if (!alive) return;
        for (let i = 0; i < N && alive; i++) { await question(i); await G.sleep(400); }
        if (!alive) return;
        [...prog.children].forEach(d => { d.className = 'LN-dot done'; d.textContent = '✓'; });
        const acc = N / (N + wrongs);
        const stars = (patience >= 7 && acc >= 0.75) ? 3 : (patience >= 4 && acc >= 0.5) ? 2 : 1;
        log('end', { patience, wrongs, stars });
        ansBox.innerHTML = ''; bubble.style.visibility = 'hidden'; dino.style.visibility = 'hidden';
        const end = G.el('div', 'LN-end', '<div class="row"><div class="big" style="font-size:200px">' + dinoHTML() + '</div><div class="big">🗝️</div></div><div class="st">' + '★'.repeat(stars) + '<span style="color:#d9d0c0;text-shadow:none">' + '★'.repeat(3 - stars) + '</span></div>');
        root.appendChild(end); G.sfx('win'); G.burst();
        await speak(END()); if (!alive) return;
        await G.sleep(800);
        if (alive) { alive = false; api.done({ stars }); }
      })();
    },
  });
})();


// ===== Bài "Vườn Đậu Thần" (id: beans) — quan sát cây đậu ảo lớn theo NGÀY THẬT =====
// Ngày 1: đào lỗ, thả 3 hạt, lấp đất. Mỗi ngày: tưới nước (kéo bình), mở rèm cho nắng, ghi sổ quan sát (💧 ☀️ + hình cây),
// vài câu hỏi "Cây cần gì để lớn?"… Cây lớn 1 giai đoạn mỗi ngày bé chăm (hạt → rễ → mầm → lá → cây lớn → ra hoa).
// Lưu: G.LS 'beans' = {sow, days:[ngày…]}, mỗi ngày G.LS 'beans_<yyyy-mm-dd>' = {water, sun, pick, stage}. Test: G.BEANS_DAY = '2026-12-25'.
(function () {
  const INK = '#2b2140';
  const FAST_MS = 600;
  const MAXSTAGE = 5;
  const P = {
    self: 'Mình làm xong việc này đã!',
    hello: h => `Chào ${h}! Đây là Vườn Đậu Thần.`,
    sowIntro: 'Hôm nay mình gieo hạt đậu nhé!',
    dig: 'Con chạm vào đất để đào lỗ nhé.',
    digMore: 'Đào thêm nữa nào.',
    drop: 'Con thả ba hạt đậu vào lỗ nhé.',
    cover: 'Con chạm vào đất để lấp hạt lại nhé.',
    sleep: 'Hạt đậu đang ngủ trong đất. Mỗi ngày con quay lại chăm cây nhé!',
    back: h => `Chào ${h}! Mình xem cây đậu hôm nay nhé.`,
    grew: 'Ồ! Cây đậu lớn hơn hôm qua rồi!',
    again: 'Hôm nay con chăm cây rồi. Mình chăm thêm nhé!',
    water: 'Cây khát nước rồi. Con kéo bình tưới vào cây nhé.',
    drank: 'Cây uống nước rồi!',
    sunAsk: 'Phòng tối quá. Con chạm vào rèm để mở cửa sổ nhé.',
    sunIn: 'Nắng vào rồi! Cây thích nắng lắm.',
    chartIntro: 'Mình ghi vào sổ quan sát nhé.',
    chartAsk: 'Hôm nay mình đã cho cây gì? Con chạm hai hình đúng nhé.',
    chartOne: 'Còn một hình nữa.',
    chartTeach1: 'Hôm nay mình đã tưới nước, và mở rèm cho nắng vào.',
    chartTeach2: 'Mình không cho cây kẹo hay đồ chơi đâu.',
    heightAsk: 'Hôm nay cây trông thế nào? Con chọn hình giống cây thật nhé.',
    look: 'Con nhìn kỹ cây thật nè.',
    thisPic: 'Hình con chọn:',
    ourPlant: 'Còn cây của mình:',
    reask: 'Con nghĩ rồi chọn lại nhé.',
    glow: 'Con chạm vào hình đang sáng nhé.',
    spam: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    chartDone: 'Đây là sổ quan sát của con. Ngày nào mình cũng ghi nhé.',
    mission: 'Con gieo hạt đậu thật vào cốc và mỗi ngày vẽ cây nhé!',
    missionBtn: 'Xong rồi con chạm nút xanh nhé.',
    tomorrow: 'Mai con quay lại tưới cây nhé!',
    end: 'Con chăm cây giỏi quá!',
  };
  const DAYN = n => `Cây đậu được ${G.NUM[n]} ngày rồi!`;
  const STAGE = [
    'Hạt đậu đang ngủ trong đất.',
    'Hạt đậu mọc rễ nhỏ xuống đất.',
    'Cây có mầm nhỏ nhô lên.',
    'Cây có hai lá non.',
    'Cây lớn, có nhiều lá.',
    'Cây ra hoa và có quả đậu!',
  ];
  const NEED = ['Cây cần nước, nắng và đất để lớn.', 'Kẹo và đồ chơi là của bạn nhỏ, cây không cần đâu.'];
  // câu hỏi: dễ trước, khó sau
  const QS = [
    { id: 'nuoc', label: 'Cây cần nước', lv: 1, q: 'Cây cần gì để lớn?', pic: '🌱❓', opts: [['💧', 'nước', 1], ['🍬', 'kẹo'], ['🧸', 'đồ chơi']], teach: NEED, tpic: 'need' },
    { id: 'nang', label: 'Cây cần nắng', lv: 1, q: 'Cây cần gì để lớn?', pic: '🌱❓', opts: [['☀️', 'nắng', 1], ['📺', 'ti vi'], ['🍭', 'kẹo mút']], teach: NEED, tpic: 'need' },
    { id: 'dat', label: 'Cây cần đất', lv: 2, q: 'Cây cần gì để lớn?', pic: '🌱❓', opts: [['soil', 'đất', 1], ['🧸', 'đồ chơi'], ['🍬', 'kẹo']], teach: NEED, tpic: 'need' },
    { id: 'hat', label: 'Cây mọc lên từ hạt đậu', lv: 1, q: 'Cây đậu mọc lên từ đâu?', pic: '🌱❓', opts: [['🫘', 'hạt đậu', 1], ['🥚', 'quả trứng'], ['🍬', 'kẹo']], teach: ['Cây đậu mọc lên từ hạt đậu.', 'Hạt đậu nằm trong đất, uống nước rồi nảy mầm.'], tpic: 'seed' },
    { id: 're', label: 'Rễ mọc dưới đất', lv: 2, q: 'Rễ cây mọc ở đâu?', pic: 'root?', opts: [['⬇️', 'dưới đất', 1], ['☁️', 'trên mây'], ['🍃', 'trên lá']], teach: ['Rễ mọc xuống dưới đất.', 'Rễ giúp cây hút nước.'], tpic: 'root' },
    { id: 'la', label: 'Lá non màu xanh lá', lv: 1, q: 'Lá cây non màu gì?', pic: '🍃❓', opts: [['🟢', 'xanh lá', 1], ['🔴', 'đỏ'], ['🟣', 'tím']], teach: ['Lá cây non màu xanh lá.', 'Lá xanh giúp cây hứng nắng.'], tpic: 'leaf' },
    { id: 'heo', label: 'Thiếu nước, cây bị héo', lv: 2, q: 'Nếu không tưới nước, cây sẽ thế nào?', pic: '🚫💧', opts: [['wilt', 'héo', 1], ['big', 'lớn nhanh']], teach: ['Không có nước, cây bị héo.', 'Mình phải tưới cây mỗi ngày nhé.'], tpic: 'wilt' },
    { id: 'cho', label: 'Cây thích chỗ có nắng', lv: 2, q: 'Cây thích ở chỗ nào?', pic: '🌱❓', opts: [['☀️', 'chỗ có nắng', 1], ['🌑', 'chỗ tối'], ['🧊', 'tủ lạnh']], teach: ['Cây thích chỗ có nắng.', 'Lá cây quay về phía có nắng.'], tpic: 'sun' },
  ];
  // câu riêng cho thẻ "quái cũ quay lại": đủ hai thứ cây cần (câu sổ quan sát) và nhận ra từng giai đoạn của cây
  const PAIRASK = 'Con chọn hình có đủ hai thứ cây cần nhé.';
  const STAGEQ = [
    'Hình nào hạt đậu chưa mọc rễ?',
    'Hình nào hạt đậu có rễ rồi, mà chưa có mầm?',
    'Hình nào cây mới có mầm, chưa có lá?',
    'Hình nào cây mới có hai lá non?',
    'Hình nào cây có nhiều lá, mà chưa có hoa?',
    'Hình nào cây có hoa và quả đậu?',
  ];
  const CLUE = [
    'Con nhìn dưới đất nè, chỉ có hạt, chưa có rễ trắng.',
    'Con nhìn dưới đất nè, rễ trắng mọc ra rồi, mà trên mặt đất chưa có gì.',
    'Con nhìn trên mặt đất nè, có mầm xanh cong cong, chưa có lá.',
    'Con đếm lá trên cây nè: một, hai.',
    'Con nhìn khắp cây nè, nhiều lá lắm, mà chưa có hoa.',
    'Con nhìn trên ngọn cây nè, có hoa màu hồng và quả đậu xanh.',
  ];
  const STAGELB = ['Hạt đậu chưa mọc rễ', 'Hạt đậu mọc rễ', 'Cây có mầm nhỏ', 'Cây có hai lá non', 'Cây lớn, nhiều lá', 'Cây ra hoa, có quả'];
  // hình nhiễu cho từng giai đoạn: hay nhầm nhất là giai đoạn liền trước hoặc liền sau
  const STAGENEAR = [[1, 2], [0, 2], [1, 3], [2, 4], [3, 5], [4, 3]];
  const hero = () => (G.state && G.state.heroName) || 'Bum';

  function phrases() {
    const out = [P.hello(hero()), P.back(hero())];
    for (const k of Object.keys(P)) if (typeof P[k] === 'string') out.push(P[k]);
    for (let n = 2; n <= 20; n++) out.push(DAYN(n));
    out.push(...STAGE);
    for (const q of QS) out.push(q.q, ...q.teach);
    out.push(PAIRASK, ...STAGEQ, ...CLUE);
    return [...new Set(out)];
  }

  // ---------- ngày & lưu trữ
  const pad = n => String(n).padStart(2, '0');
  const today = () => { if (G.BEANS_DAY) return G.BEANS_DAY; const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const loadMeta = () => { const m = G.LS.get('beans', null); return m && Array.isArray(m.days) ? m : { sow: null, days: [] }; };
  const loadDay = d => G.LS.get('beans_' + d, null);

  // ---------- hình cây đậu trong cốc trong suốt (viewBox 200x300)
  // o: {stage:-1..5, hole:0..3, seedsTop:0..3, wet, wilt}
  function plantSVG(o = {}) {
    const st = o.stage == null ? 0 : o.stage;
    const s = [];
    const L = `stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
    const leaf = (x, y, rx, ry, rot, c = '#5fc13a') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${c}" ${L}/><path d="M${x - rx * 0.7 * Math.cos(rot * Math.PI / 180)} ${y - rx * 0.7 * Math.sin(rot * Math.PI / 180)} L${x + rx * 0.7 * Math.cos(rot * Math.PI / 180)} ${y + rx * 0.7 * Math.sin(rot * Math.PI / 180)}" stroke="#3d8f22" stroke-width="3"/>`;
    const bean = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#f3d9a4" ${L}/><path d="M${x - 4} ${y - 3} q4 4 8 0" stroke="${INK}" stroke-width="2.5" fill="none"/></g>`;
    // cốc
    s.push(`<path d="M30 168 L170 168 L152 292 L48 292 Z" fill="#dff3ff" opacity=".9"/>`);
    // đất
    const wet = o.wet ? '#6a4128' : '#8a5a3b';
    s.push(`<path d="M36 196 Q100 186 164 196 L153 286 L47 286 Z" fill="${wet}"/>`);
    for (const [x, y] of [[60, 250], [90, 270], [130, 262], [145, 220], [70, 215], [118, 238]]) s.push(`<circle cx="${x}" cy="${y}" r="3.5" fill="#5b3a24"/>`);
    // lỗ đào
    if (o.hole) s.push(`<ellipse cx="100" cy="196" rx="${14 + o.hole * 8}" ry="${4 + o.hole * 3}" fill="#3e2617" ${L}/>`);
    if (o.seedsTop) for (let i = 0; i < o.seedsTop; i++) s.push(bean(84 + i * 16, 196 + (i % 2) * 4, i * 30 - 20));
    if (st >= 0) {
      // hạt trong đất (nhìn qua cốc)
      const seeds = [[78, 232, -20], [104, 240, 15], [128, 230, 40]];
      // rễ
      if (st >= 1) {
        const rl = Math.min(4, st) * 9;
        for (const [x, y] of seeds) s.push(`<path d="M${x} ${y + 6} q${-6} ${rl * 0.5} ${2} ${rl + 8} M${x} ${y + 14} q8 ${rl * 0.4} 10 ${rl * 0.7}" stroke="#fff6e6" stroke-width="4" fill="none" stroke-linecap="round"/>`);
      }
      seeds.forEach(([x, y, r], i) => { if (!(st >= 2 && i === 1)) s.push(bean(x, y, r)); });
      if (st >= 2) {
        // thân mọc từ hạt giữa
        const top = [0, 0, 150, 112, 62, 26][st];
        const stem = st === 2 ? `M104 236 Q100 200 104 ${top + 12} Q110 ${top - 4} 120 ${top + 10}` : `M104 236 Q96 ${(236 + top) / 2} 104 ${top}`;
        s.push(`<path d="${stem}" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${stem}" stroke="#7ed957" stroke-width="7" fill="none" stroke-linecap="round"/>`);
        s.push(bean(104, 240, 0).replace('#f3d9a4', '#ecc98a'));
        if (st === 2) s.push(`<ellipse cx="121" cy="${top + 12}" rx="9" ry="7" fill="#b6e88f" ${L}/>`);
        if (st >= 3) { s.push(leaf(82, top + 4, 24, 12, -25), leaf(126, top + 4, 24, 12, 25)); }
        if (st >= 4) { s.push(leaf(76, top + 52, 28, 13, -15), leaf(132, top + 46, 28, 13, 15)); }
        if (st >= 5) {
          s.push(leaf(70, top + 92, 30, 14, -10), leaf(138, top + 88, 30, 14, 10));
          for (const [x, y] of [[90, top - 6], [122, top + 22]]) s.push(`<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${x + 7 * Math.cos(a * Math.PI / 180)}" cy="${y + 7 * Math.sin(a * Math.PI / 180)}" r="6" fill="#ff9ec0" stroke="${INK}" stroke-width="2.5"/>`).join('')}<circle cx="${x}" cy="${y}" r="4" fill="#ffd23f"/></g>`);
          s.push(`<path d="M112 ${top + 64} q26 6 28 40 q-16 -6 -28 -40 z" fill="#8fd65c" ${L}/>`);
        }
      }
    }
    // viền cốc + vành
    s.push(`<path d="M30 168 L170 168 L152 292 L48 292 Z" fill="rgba(255,255,255,.12)" ${L.replace('5', '6')}/>`);
    s.push(`<path d="M40 178 L52 280" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`);
    if (o.wilt) return `<svg viewBox="0 0 200 300"><path d="M30 168 L170 168 L152 292 L48 292 Z" fill="#dff3ff"/><path d="M36 196 Q100 186 164 196 L153 286 L47 286 Z" fill="#b08a62"/><path d="M104 196 Q100 140 118 120 Q140 110 146 140" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M104 196 Q100 140 118 120 Q140 110 146 140" stroke="#b5b04a" stroke-width="7" fill="none" stroke-linecap="round"/>${leaf(150, 156, 22, 10, 80, '#c9b65a')}${leaf(94, 160, 22, 10, 100, '#c9b65a')}<path d="M30 168 L170 168 L152 292 L48 292 Z" fill="none" ${L}/></svg>`;
    return `<svg viewBox="${o.crop ? '0 120 200 180' : '0 0 200 300'}">${s.join('')}</svg>`;
  }
  const soilSVG = `<svg viewBox="0 0 120 90"><path d="M8 80 Q20 30 60 22 Q100 30 112 80 Z" fill="#8a5a3b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="45" cy="55" r="4" fill="#5b3a24"/><circle cx="75" cy="45" r="4" fill="#5b3a24"/><circle cx="70" cy="66" r="4" fill="#5b3a24"/></svg>`;
  const canSVG = `<svg viewBox="0 0 170 130"><path d="M40 40 Q70 8 100 40" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 40 Q70 8 100 40" stroke="#4fb6ff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M118 70 L160 38 L166 50 L126 88 Z" fill="#4fb6ff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="162" cy="44" rx="8" ry="11" transform="rotate(40 162 44)" fill="#bfe6ff" stroke="${INK}" stroke-width="4"/><rect x="22" y="40" width="104" height="80" rx="18" fill="#4fb6ff" stroke="${INK}" stroke-width="6"/><circle cx="74" cy="80" r="16" fill="#bfe6ff" stroke="${INK}" stroke-width="4"/><path d="M74 70 q-8 12 0 18 q8 -6 0 -18z" fill="#4fb6ff"/></svg>`;
  const BEAN = `<svg viewBox="0 0 60 44" style="width:74px;height:56px"><ellipse cx="30" cy="22" rx="25" ry="16" fill="#f3d9a4" stroke="${INK}" stroke-width="5"/><path d="M24 17 q6 6 12 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const ICON = e => e === 'soil' ? soilSVG : e === 'wilt' ? plantSVG({ wilt: 1 }) : e === 'big' ? plantSVG({ stage: 5 }) : e;

  // ---------- kho câu hỏi cho sổ học
  function cardOf(id) {
    const k = id.slice(6);
    const pic = (h, w) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="min-height:104px;display:flex;align-items:center;gap:4px;font-size:84px;line-height:1">${h}</div>${w ? `<div style="font-size:28px;font-weight:800;line-height:1.1">${w}</div>` : ''}</div>`;
    const size = (svg, w, h) => svg.replace('<svg', `<svg style="width:${w}px;height:${h}px"`);
    const row = h => `<div style="display:flex;align-items:center;gap:14px;font-size:130px;line-height:1">${h}</div>`;
    if (k === 'so') {
      const two = (a, b) => `<div style="display:flex;gap:6px;font-size:72px;line-height:1">${a}${b}</div>`;
      return { ask: [QS[0].q, PAIRASK], show: row('🌱❓'), opts: [{ html: two('💧', '☀️'), ok: true }, { html: two('💧', '🍬') }, { html: two('🧸', '☀️') }], why: NEED, brief: NEED[0] };
    }
    if (/^cay\d$/.test(k)) {
      const n = +k[3], all = [n, ...STAGENEAR[n]], crop = Math.max(...all) <= 2;   // cây còn thấp: phóng to phần cốc cho thấy rõ rễ
      return { ask: STAGEQ[n], opts: all.map(s => ({ html: crop ? size(plantSVG({ stage: s, crop }), 180, 162) : size(plantSVG({ stage: s }), 120, 180), ok: s === n })), why: [STAGE[n], CLUE[n]], brief: CLUE[n] };
    }
    const Q = QS.find(x => x.id === k);
    const icon = e => e === 'soil' ? size(soilSVG, 124, 96) : e === 'wilt' ? size(plantSVG({ wilt: 1 }), 92, 138) : e === 'big' ? size(plantSVG({ stage: 4 }), 92, 138) : e;
    // đề không để lộ đáp án: câu hỏi rễ không vẽ rễ, câu hỏi màu lá thì lá màu xám
    const show = k === 're' ? '🌱❓' : k === 'la' ? '<span style="filter:grayscale(1)">🍃</span>❓'
      : k === 'heo' ? `<span style="position:relative">💧<span style="position:absolute;left:0;right:0;top:0;text-align:center;color:#ff3d6a">✖</span></span>${size(plantSVG({ stage: 3 }), 150, 225)}❓` : Q.pic;
    const opts = Q.opts.map(([e, w, ok]) => ({ html: pic(icon(e), w), ok: !!ok }));
    if (k === 'heo') opts.push({ html: pic(size(plantSVG({ stage: 5 }), 92, 138), 'ra hoa') });
    return { ask: Q.q, show: row(show), opts, why: Q.teach, brief: Q.teach[0] };
  }
  G.learn.bank('beans', {
    items: () => [
      { id: 'beans:so', skill: 'kh.cay', label: 'Cây cần cả nước và nắng', lv: 2 },
      ...STAGELB.map((label, n) => ({ id: 'beans:cay' + n, skill: 'kh.cay', label, lv: n === 1 || n === 2 || n === 4 ? 2 : 1 })),
      ...QS.map(q => ({ id: 'beans:' + q.id, skill: 'kh.cay', label: q.label, lv: q.lv })),
    ],
    card: cardOf,
  });

  const CSS = `
.BN-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#ffe9c7 0,#ffdcae 70%,#c98d5a 70%,#b97c4b 100%);font-family:"Baloo 2","Nunito",Arial,sans-serif;color:${INK}}
.BN-home{position:absolute;left:16px;top:14px;z-index:40;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.BN-win{position:absolute;left:400px;top:80px;width:480px;height:380px;border:12px solid #fff2dc;outline:6px solid ${INK};border-radius:22px;overflow:hidden;background:linear-gradient(#7fd3ff,#cdeeff);box-sizing:border-box}
.BN-win:before,.BN-win:after{content:"";position:absolute;background:#fff2dc;z-index:2}
.BN-win:before{left:50%;top:0;bottom:0;width:12px;margin-left:-6px}
.BN-win:after{top:50%;left:0;right:0;height:12px;margin-top:-6px}
.BN-sun{position:absolute;right:50px;top:40px;width:110px;height:110px;border-radius:50%;background:#ffd23f;border:6px solid ${INK};box-shadow:0 0 0 18px rgba(255,210,63,.35),0 0 0 40px rgba(255,210,63,.18);z-index:1}
.BN-hill{position:absolute;left:-40px;right:-40px;bottom:-60px;height:150px;border-radius:50%;background:#7ed957;border:6px solid ${INK};z-index:1}
.BN-cur{position:absolute;top:66px;width:250px;height:420px;z-index:5;border:6px solid ${INK};box-sizing:border-box;background:repeating-linear-gradient(90deg,#ff7aa2 0 34px,#ff98b8 34px 60px);transition:transform 1s cubic-bezier(.5,.1,.3,1);cursor:pointer}
.BN-cur.l{left:390px;border-radius:24px 6px 40px 24px;transform-origin:left}
.BN-cur.r{left:640px;border-radius:6px 24px 24px 40px;transform-origin:right}
.BN-root.open .BN-cur.l{transform:translateX(-150px) scaleX(.35)}
.BN-root.open .BN-cur.r{transform:translateX(150px) scaleX(.35)}
.BN-rod{position:absolute;left:360px;top:56px;width:560px;height:18px;border-radius:9px;background:#a06a3e;border:5px solid ${INK};z-index:6}
.BN-dim{position:absolute;inset:0;background:rgba(30,20,60,.42);z-index:7;pointer-events:none;transition:opacity 1s}
.BN-root.open .BN-dim{opacity:0}
.BN-rays{position:absolute;left:470px;top:120px;width:420px;height:560px;z-index:8;pointer-events:none;opacity:0;transition:opacity 1.2s;background:linear-gradient(200deg,rgba(255,236,140,.55),rgba(255,236,140,0) 70%);clip-path:polygon(70% 0,100% 0,60% 100%,10% 100%)}
.BN-root.open .BN-rays{opacity:1}
.BN-shelf{position:absolute;left:300px;right:300px;top:574px;height:30px;background:#e8b27c;border:6px solid ${INK};border-radius:14px;z-index:8}
.BN-plant{position:absolute;left:520px;top:236px;width:240px;height:360px;z-index:9;transition:left .6s,top .6s,transform .6s}
.BN-plant svg{width:100%;height:100%;overflow:visible}
.BN-plant.grow{animation:BN-grow .9s}
@keyframes BN-grow{0%{transform:scale(1)}40%{transform:scale(1.12,1.18)}70%{transform:scale(.96)}100%{transform:scale(1)}}
.BN-spot{position:absolute;left:575px;top:436px;width:130px;height:70px;border-radius:50%;z-index:12;background:rgba(255,230,120,.0);border:6px dashed #ffd23f;animation:BN-pulse 1s infinite alternate}
@keyframes BN-pulse{to{transform:scale(1.12);border-color:#fff}}
.BN-seed{position:absolute;z-index:13;width:110px;height:110px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};box-shadow:0 6px 0 ${INK};font-size:62px;display:flex;align-items:center;justify-content:center;touch-action:none}
.BN-can{position:absolute;left:880px;top:420px;width:190px;height:150px;z-index:14;touch-action:none;transition:transform .2s;background:rgba(255,250,240,.0);border:none;padding:0}
.BN-can svg{width:100%;height:100%;pointer-events:none;transform:scaleX(-1)}
.BN-can.fly{transition:left .6s,top .6s,transform .6s}
.BN-can.pour{transform:rotate(35deg)}
.BN-drop{position:absolute;z-index:13;width:16px;height:22px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#4fb6ff;border:3px solid ${INK};animation:BN-drop .7s linear forwards}
@keyframes BN-drop{to{transform:translateY(120px);opacity:.2}}
.BN-hand{position:absolute;z-index:61;font-size:92px;pointer-events:none;animation:BN-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes BN-hand{from{transform:translateY(0)}to{transform:translateY(-22px)}}
.BN-glow{animation:BN-glow 1s infinite}
@keyframes BN-glow{50%{box-shadow:0 0 0 12px #ffd23f,0 8px 0 ${INK}}}
.BN-panel{position:absolute;left:270px;width:760px;top:100px;height:370px;z-index:20;background:#fffaf0;border:6px solid ${INK};border-radius:36px;box-shadow:0 10px 0 rgba(43,33,64,.35);display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:14px}
.BN-panel.enter,.BN-opt.enter{animation:BN-in .45s ease-out}
.BN-veil{position:absolute;inset:0;z-index:19;background:rgba(255,236,205,.82);pointer-events:none;animation:BN-fade .4s}
@keyframes BN-fade{from{opacity:0}}
.BN-panel:before{content:"";position:absolute;left:18px;top:24px;bottom:24px;width:10px;background:repeating-linear-gradient(#ff7aa2 0 18px,transparent 18px 34px);border-radius:5px}
@keyframes BN-in{from{transform:translateY(-30px) scale(.9);opacity:0}to{transform:none;opacity:1}}
.BN-chart{display:grid;gap:8px;align-items:center;justify-items:center}
.BN-chart .h{font-size:30px;font-weight:800;background:#ffe9c7;border-radius:14px;padding:0 12px;white-space:nowrap}
.BN-chart .h.t{background:#ffd23f}
.BN-chart .rl{font-size:56px;line-height:1}
.BN-cell{width:96px;height:84px;border:4px dashed #c9b88f;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:54px;background:#fff}
.BN-cell.tall{height:130px}
.BN-cell.t{border-color:#ffb800;border-style:solid}
.BN-cell svg{height:118px;width:80px}
.BN-cell.pop{animation:BN-in .4s}
.BN-opts{position:absolute;left:270px;width:760px;top:500px;height:220px;z-index:20;display:flex;gap:26px;align-items:center;justify-content:center}
.BN-opt{width:170px;height:200px;border-radius:32px;background:#fffaf0;border:6px solid ${INK};box-shadow:0 8px 0 ${INK};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:inherit;color:${INK};position:relative}
.BN-opt .e{font-size:92px;line-height:1.05;height:112px;display:flex;align-items:center}
.BN-opt .e svg{height:112px;width:100px}
.BN-opt .w{font-size:28px;font-weight:800;line-height:1}
.BN-opt.tall{width:150px;height:220px}
.BN-opt.tall .e{height:200px}
.BN-opt.tall .e svg{height:200px;width:136px}
.BN-opt.bad{background:#ffd0da;animation:BN-shake .45s}
.BN-opt.ok{background:#d9ffc9}
.BN-opt.g-locked{filter:saturate(.8)}
.BN-ref{width:170px;height:220px;border-radius:32px;background:#e9f9ff;border:6px dashed ${INK};display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
.BN-ref svg{height:180px;width:130px}
.BN-ref .b{position:absolute;top:-30px;left:50%;transform:translateX(-50%);font-size:46px;background:#ffd23f;border:4px solid ${INK};border-radius:24px;padding:0 10px;line-height:52px}
.BN-ref.lit{box-shadow:0 0 0 12px #ffd23f}
@keyframes BN-shake{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
.BN-q{display:flex;flex-direction:column;align-items:center;gap:6px}
.BN-q .big{font-size:150px;line-height:1.1;display:flex;gap:10px;align-items:center}
.BN-q .big svg{height:220px;width:150px}
.BN-teach{display:flex;align-items:center;gap:18px;font-size:96px;line-height:1}
.BN-teach svg{height:240px;width:160px}
.BN-teach .x,.BN-q .x{position:relative;opacity:.8}
.BN-teach .x:after,.BN-q .x:after{content:"✖";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ff3d6a;font-size:110px;-webkit-text-stroke:4px ${INK}}
.BN-teach .ar{font-size:70px}
.BN-teach.sm{gap:8px;font-size:80px}.BN-teach.sm svg{width:130px;height:210px}.BN-teach.sm .ar{font-size:56px}
.BN-teach .lbl{display:flex;flex-direction:column;align-items:center;font-size:30px;font-weight:800;gap:4px}
.BN-teach .lbl>span:first-child{font-size:90px}
.BN-mission{position:absolute;left:290px;width:700px;top:110px;height:440px;z-index:25;background:#fff7c2;border:7px solid ${INK};border-radius:40px;box-shadow:0 12px 0 rgba(43,33,64,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;animation:BN-in .5s ease-out}
.BN-mission .t{font-size:46px;font-weight:900}
.BN-mission .row{display:flex;gap:12px;align-items:center;font-size:80px}
.BN-mission .row .ar{font-size:50px}
.BN-ok{position:absolute;left:540px;top:590px;z-index:26;width:200px;height:130px;border-radius:65px;background:#7ed957;border:6px solid ${INK};box-shadow:0 8px 0 ${INK};font-size:80px;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;-webkit-text-stroke:3px ${INK}}
.BN-ok.g-locked{filter:saturate(.6)}
`;

  async function run(stage, api) {
    let alive = true;
    stage.innerHTML = '';
    const root = G.el('div', 'BN-root'); stage.appendChild(root);
    root.appendChild(G.el('style', null, CSS));
    const home = G.el('button', 'BN-home', '🏠');
    home.onclick = () => { alive = false; G.stop(); api.quit(); };
    root.appendChild(home);
    const guard = async p => { await p; if (!alive) throw 'quit'; };
    const say = t => guard(G.say(t));
    const lock = (els, on) => els.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
    const retrigger = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
    let hand = null;
    const showHand = el => { hideHand(); const r = el.getBoundingClientRect(), z = root.getBoundingClientRect(); hand = G.el('div', 'BN-hand', '👆'); hand.style.left = (r.left - z.left + r.width / 2 - 34) + 'px'; hand.style.top = (r.bottom - z.top - 30) + 'px'; root.appendChild(hand); };
    const hideHand = () => { if (hand) { hand.remove(); hand = null; } };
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

    // ---------- dữ liệu ngày
    const day = today();
    const meta = loadMeta();
    const prevDays = meta.days.filter(d => d < day);
    const isNew = !meta.sow;
    const replay = meta.days.includes(day) && !isNew;
    const stageNow = isNew ? 0 : Math.min(MAXSTAGE, prevDays.length);
    const stagePrev = Math.max(0, stageNow - 1);
    const dayNo = prevDays.length + 1;
    const rec = Object.assign({ water: false, sun: false, pick: null, stage: stageNow }, loadDay(day) || {}, { stage: stageNow });

    // ---------- cảnh: cửa sổ, rèm, kệ, cây
    const win = G.el('div', 'BN-win', '<div class="BN-sun"></div><div class="BN-hill"></div>'); root.appendChild(win);
    root.appendChild(G.el('div', 'BN-rays'));
    const curL = G.el('div', 'BN-cur l'), curR = G.el('div', 'BN-cur r'); root.appendChild(curL); root.appendChild(curR);
    root.appendChild(G.el('div', 'BN-rod'));
    root.appendChild(G.el('div', 'BN-shelf'));
    const dim = G.el('div', 'BN-dim'); root.appendChild(dim);
    const plant = G.el('div', 'BN-plant'); root.appendChild(plant);
    let look = isNew ? { stage: -1 } : { stage: replay ? stageNow : stagePrev };
    const draw = () => { plant.innerHTML = plantSVG(look); };
    draw();

    // chờ chạm (hoặc kéo) một phần tử hành động; trả Promise
    function waitTap(el, extra = []) {
      return new Promise(res => {
        const els = [el, ...extra];
        el.dataset.ok = '1';
        const h = () => { if (el.classList.contains('g-locked') || tooFast(els)) return; el.removeEventListener('click', h); delete el.dataset.ok; res(); };
        el.addEventListener('click', h);
        open(els);
      });
    }

    // sổ học: chỉ ghi lượt đầu trong ngày (chăm thêm lần nữa, hoặc bỏ dở rồi vào lại, thì câu đã ghi không ghi nữa)
    const logQ = k => {
      const id = 'beans:' + k, d = G.learn.today();
      if (replay || G.learn.events({ from: d, to: d, lesson: 'beans' }).some(e => e.id === id)) G.learn.clear();
      else G.learn.q(id);
    };

    let firstTry = 0, asked = 0, misses = 0;

    // ---------- NGÀY 1: gieo hạt
    async function sow() {
      await say(P.sowIntro);
      const spot = G.el('button', 'BN-spot'); root.appendChild(spot);
      lock([spot], true);
      await say(P.dig);
      look = { stage: -1, hole: 0 };
      for (let k = 1; k <= 3; k++) {
        showHand(spot);
        await waitTap(spot); hideHand();
        G.sfx('pop'); look.hole = k; draw(); retrigger(plant, 'grow');
        if (k < 3) { lock([spot], true); await say(P.digMore); }
      }
      spot.remove();
      await say(P.drop);
      const seeds = [];
      for (let i = 0; i < 3; i++) { const b = G.el('button', 'BN-seed', BEAN); b.style.left = (850 + (i % 2) * 120) + 'px'; b.style.top = (300 + i * 82) + 'px'; root.appendChild(b); seeds.push(b); }
      let n = 0;
      await new Promise(res => {
        seeds.forEach(b => {
          b.dataset.ok = '1';
          const fin = () => { if (b.dataset.done) return; b.dataset.done = 1; delete b.dataset.ok; G.sfx('tap'); b.style.transition = 'left .45s,top .45s,transform .45s'; b.style.left = '585px'; b.style.top = '416px'; b.style.transform = 'scale(.4)'; setTimeout(() => { b.remove(); look.seedsTop = ++n; draw(); G.sfx('pop'); if (n === 3) res(); }, G.MUTE ? 80 : 460); };
          dragOrTap(b, fin, () => plantCenter(), seeds);
        });
        open(seeds);
      });
      await G.sleep(300);
      const spot2 = G.el('button', 'BN-spot'); root.appendChild(spot2);
      lock([spot2], true);
      await say(P.cover);
      showHand(spot2);
      await waitTap(spot2); hideHand(); spot2.remove();
      G.sfx('pop');
      look = { stage: 0 }; draw(); retrigger(plant, 'grow');
      await say(P.sleep);
    }
    const plantCenter = () => { const r = plant.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.6 }; };
    // kéo phần tử tới cây (thả gần cây) hoặc chạm = tự bay tới
    function dragOrTap(el, done, target, group) {
      let st = null;
      el.addEventListener('pointerdown', e => {
        if (el.classList.contains('g-locked') || el.dataset.done) return;
        if (tooFast(group || [el])) return;
        st = { x: e.clientX, y: e.clientY, id: e.pointerId, drag: false };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });
      el.addEventListener('pointermove', e => {
        if (!st || e.pointerId !== st.id) return;
        const dx = e.clientX - st.x, dy = e.clientY - st.y;
        if (!st.drag && Math.hypot(dx, dy) > 12) st.drag = true;
        if (st.drag) el.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`;
      });
      const end = e => {
        if (!st || e.pointerId !== st.id) return;
        const s0 = st; st = null;
        if (e.type === 'pointercancel') { el.style.transform = ''; return; }
        if (!s0.drag) { done(); return; }
        const t = target(), d = Math.hypot(e.clientX - t.x, e.clientY - t.y);
        if (d < 190) { done(true); return; }
        el.style.transition = 'transform .3s'; el.style.transform = '';
        setTimeout(() => { el.style.transition = ''; }, 320);
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    }

    // ---------- tưới nước
    async function water() {
      const can = G.el('button', 'BN-can', canSVG); root.appendChild(can);
      lock([can], true);
      await say(P.water);
      showHand(can);
      await new Promise(res => {
        can.dataset.ok = '1';
        dragOrTap(can, () => { if (can.dataset.done) return; can.dataset.done = 1; delete can.dataset.ok; res(); }, plantCenter, [can]);
        open([can]);
      });
      hideHand(); lock([can], true);
      can.style.transform = ''; can.classList.add('fly'); can.style.left = '650px'; can.style.top = '250px';
      await G.sleep(620);
      can.classList.add('pour');
      for (let i = 0; i < 14; i++) {
        const d = G.el('div', 'BN-drop'); d.style.left = (612 + Math.random() * 50) + 'px'; d.style.top = (360 + Math.random() * 30) + 'px';
        root.appendChild(d); setTimeout(() => d.remove(), 760); await G.sleep(70);
      }
      look = Object.assign({}, look, { wet: 1 }); draw();
      await G.sleep(400);
      can.classList.remove('pour'); can.style.left = '880px'; can.style.top = '420px';
      rec.water = true;
      await say(P.drank);
      await G.sleep(300); can.remove();
    }
    // ---------- mở rèm
    async function sun() {
      lock([curL, curR], true);
      await say(P.sunAsk);
      showHand(curR);
      await new Promise(res => {
        const go = () => { if (curL.classList.contains('g-locked') || tooFast([curL, curR])) return; delete curL.dataset.ok; delete curR.dataset.ok; curL.onclick = curR.onclick = null; res(); };
        curL.dataset.ok = '1'; curR.dataset.ok = '1';
        curL.onclick = curR.onclick = go;
        open([curL, curR]);
      });
      hideHand(); G.sfx('correct');
      root.classList.add('open');
      await G.sleep(1000);
      rec.sun = true;
      await say(P.sunIn);
    }

    // ---------- khung câu hỏi
    const panel = G.el('div', 'BN-panel'); const opts = G.el('div', 'BN-opts');
    const veil = G.el('div', 'BN-veil');
    const enter = e => { retrigger(e, 'enter'); setTimeout(() => e.classList.remove('enter'), 480); };
    function showPanel(html) { panel.innerHTML = html; if (!panel.parentNode) { root.appendChild(veil); root.appendChild(panel); enter(panel); } }
    function hideQuiz() { panel.remove(); veil.remove(); opts.remove(); opts.innerHTML = ''; }

    // hỏi 1 câu nhiều lựa chọn. items: [{html, ok, cls, key}], need = số đáp án đúng phải chạm.
    // teach(n, wrongItem) giảng giải (n = lần sai 1|2); onRight(item) khi chạm đúng.
    async function ask({ q, items, need = 1, teach, onRight, before }) {
      if (!opts.parentNode) root.appendChild(opts);
      let wrong = 0, guided = null, busy = true, got = 0, finish;
      const doneP = new Promise(r => (finish = r));
      const btns = items.map(it => {
        const b = G.el('button', 'BN-opt' + (it.cls ? ' ' + it.cls : ''), it.html); b.__it = it; if (it.ok) b.dataset.ok = '1'; return b;
      });
      const live = () => btns.filter(b => !b.__used);
      const layout = () => {
        const cur = [...opts.querySelectorAll('.BN-opt')]; let nw = G.shuffle(live());
        for (let k = 0; k < 10 && nw.length > 1 && nw.every((c, j) => c === cur[j]); k++) nw = G.shuffle(live());
        [...opts.children].forEach(c => { if (c.classList.contains('BN-opt')) c.remove(); });
        nw.forEach(b => { opts.appendChild(b); enter(b); });
      };
      if (before) before(opts);
      layout();
      lock(btns, true);
      btns.forEach(b => b.onclick = async () => {
        if (busy || b.disabled || tooFast(live())) return;
        G.sfx('tap');
        if (b.__it.ok) {
          busy = true; hideHand(); b.classList.remove('BN-glow'); b.classList.add('ok'); delete b.dataset.ok; lock(live(), true);
          got++; if (onRight) await guard(onRight(b.__it));
          b.__used = true;
          if (got >= need) { finish(); return; }
          await G.sleep(300); b.remove(); guided = null;
          await say(P.chartOne);
          busy = false; open(live()); return;
        }
        if (guided) { G.sfx('wrong'); retrigger(b, 'bad'); return; }
        busy = true; wrong++; misses++; lock(live(), true);
        retrigger(b, 'bad');
        await guard(G.retry());
        await guard(teach(wrong, b.__it));
        b.classList.remove('bad');
        if (wrong === 1) { layout(); G.sfx('pop'); await G.sleep(450); await say(P.reask); }
        else {
          guided = live().find(x => x.__it.ok);
          guided.classList.add('BN-glow'); showHand(guided);
          await say(P.glow);
        }
        busy = false; open(live());
      });
      await say(q);
      busy = false; open(live());
      await doneP; if (!alive) throw 'quit';
      asked++; if (!wrong) firstTry++;
      return wrong === 0;
    }

    // ---------- sổ quan sát
    function chartHTML(todayPick) {
      const list = [...prevDays.slice(-4), day];
      const cols = list.length;
      const cell = (txt, t, tall) => `<div class="BN-cell${t ? ' t' : ''}${tall ? ' tall' : ''}">${txt}</div>`;
      let h = `<div class="BN-chart" style="grid-template-columns:90px repeat(${cols},104px)"><div></div>`;
      list.forEach(d => { const n = prevDays.indexOf(d) >= 0 ? prevDays.indexOf(d) + 1 : dayNo; h += `<div class="h${d === day ? ' t' : ''}">Ngày ${n}</div>`; });
      const r = d => d === day ? rec : (loadDay(d) || {});
      h += `<div class="rl">💧</div>` + list.map(d => cell(r(d).water ? '💧' : '', d === day)).join('');
      h += `<div class="rl">☀️</div>` + list.map(d => cell(r(d).sun ? '☀️' : '', d === day)).join('');
      h += `<div class="rl">🌱</div>` + list.map(d => { const p = d === day ? todayPick : r(d).pick; return cell(p == null ? '' : plantSVG({ stage: p }), d === day, true); }).join('');
      return h + '</div>';
    }
    async function chartQ() {
      const saved = { water: rec.water, sun: rec.sun };
      rec.water = false; rec.sun = false;                       // ô hôm nay trống, bé tự ghi
      showPanel(chartHTML(null));
      await say(P.chartIntro);
      const items = G.shuffle([
        { html: '<span class="e">💧</span><span class="w">nước</span>', ok: 1, key: 'water' },
        { html: '<span class="e">☀️</span><span class="w">nắng</span>', ok: 1, key: 'sun' },
        { html: '<span class="e">🍬</span><span class="w">kẹo</span>' },
        { html: '<span class="e">🧸</span><span class="w">đồ chơi</span>' },
      ]);
      logQ('so');
      const ok = await ask({
        q: P.chartAsk, items, need: 2,
        onRight: async it => { rec[it.key] = true; showPanel(chartHTML(null)); const c = panel.querySelectorAll('.BN-cell.t')[it.key === 'water' ? 0 : 1]; if (c) retrigger(c, 'pop'); G.sfx('pop'); await G.sleep(350); },
        teach: async n => {
          const keep = panel.innerHTML;
          showPanel(`<div class="BN-teach"><div class="lbl"><span>💧</span>nước</div><span class="ar">+</span><div class="lbl"><span>☀️</span>nắng</div><span class="ar">→</span>${plantSVG({ stage: Math.max(2, stageNow) })}<span class="x">🍬</span><span class="x">🧸</span></div>`);
          await say(n === 1 ? [P.chartTeach1, P.chartTeach2] : P.chartTeach1);
          showPanel(keep);
        },
      });
      Object.assign(rec, { water: rec.water || saved.water, sun: rec.sun || saved.sun });
      await guard(G.cheer());
      return ok;
    }
    async function heightQ() {
      let others = [0, 1, 2, 3, 4, 5].filter(s => s !== stageNow);
      others = G.shuffle(others.filter(s => Math.abs(s - stageNow) >= 2)).concat(G.shuffle(others.filter(s => Math.abs(s - stageNow) < 2)));
      const nOpt = misses >= 2 ? 2 : 3;
      const choices = [stageNow, ...others.slice(0, nOpt - 1)];
      const items = choices.map(s => ({ html: `<span class="e">${plantSVG({ stage: s })}</span>`, ok: s === stageNow ? 1 : 0, cls: 'tall', s }));
      let ref = null;
      logQ('cay' + stageNow);
      const ok = await ask({
        q: P.heightAsk, items,
        before: box => { ref = G.el('div', 'BN-ref', `<span class="b">👀</span>${plantSVG({ stage: stageNow, wet: 1 })}`); box.appendChild(ref); },
        onRight: async it => { rec.pick = it.s; showPanel(chartHTML(it.s)); const c = panel.querySelectorAll('.BN-cell.t')[2]; if (c) retrigger(c, 'pop'); G.sfx('pop'); await G.sleep(350); },
        teach: async (n, it) => {
          ref.classList.add('lit');
          if (n === 1) {
            const keep = panel.innerHTML;
            showPanel(`<div class="BN-teach"><div class="lbl" style="opacity:.75"><span>👆</span></div>${plantSVG({ stage: it.s })}<span class="ar">≠</span>${plantSVG({ stage: stageNow })}<div class="lbl"><span>👀</span></div></div>`);
            await say([P.thisPic, STAGE[it.s], P.ourPlant, STAGE[stageNow]]);
            showPanel(keep);
          } else await say([P.look, STAGE[stageNow]]);
          ref.classList.remove('lit');
        },
      });
      opts.innerHTML = '';
      await guard(G.cheer());
      return ok;
    }
    const tpicHTML = k => ({
      need: `<div class="BN-teach"><div class="lbl"><span>💧</span>nước</div><div class="lbl"><span>☀️</span>nắng</div><div class="lbl"><span>${soilSVG.replace('<svg', '<svg style="width:96px;height:80px"')}</span>đất</div><span class="ar">→</span>${plantSVG({ stage: 4 })}<span class="x">🍬</span><span class="x">🧸</span></div>`,
      seed: `<div class="BN-teach"><span>🫘</span><span class="ar">→</span>${plantSVG({ stage: 1, crop: 1 })}<span class="ar">→</span>${plantSVG({ stage: 3 })}</div>`,
      root: `<div class="BN-teach">${plantSVG({ stage: 2, crop: 1 })}<span class="ar">⬇️</span><div class="lbl"><span>💧</span>rễ hút nước</div></div>`,
      leaf: `<div class="BN-teach">${plantSVG({ stage: 3 })}<span>🟢</span><span class="ar">+</span><span>☀️</span></div>`,
      wilt: `<div class="BN-teach sm"><span class="x">💧</span><span class="ar">→</span>${plantSVG({ wilt: 1 })}<span class="ar">|</span><span>💧</span><span class="ar">→</span>${plantSVG({ stage: 4 })}</div>`,
      sun: `<div class="BN-teach"><span>☀️</span><span class="ar">⬅️</span>${plantSVG({ stage: 4 })}<span class="x">🌑</span></div>`,
    }[k]);
    async function poolQ(Q) {
      const big = Q.pic === 'root?' ? `${plantSVG({ stage: 2, crop: 1 })}<span>❓</span>` : Q.pic === '🚫💧' ? `<span class="x" style="position:relative">💧</span>${plantSVG({ stage: 3 })}<span>❓</span>` : Q.pic;
      showPanel(`<div class="BN-q"><div class="big">${big}</div></div>`);
      let o = Q.opts.map(([e, w, ok]) => ({ html: `<span class="e">${ICON(e)}</span><span class="w">${w}</span>`, ok: ok ? 1 : 0 }));
      if (misses >= 3 && o.length > 2) { const bad = o.filter(x => !x.ok); o = [o.find(x => x.ok), bad[0]]; }   // sai nhiều → bớt lựa chọn
      const keep = () => panel.innerHTML;
      logQ(Q.id);
      const ok = await ask({
        q: Q.q, items: o,
        teach: async n => {
          const k = keep();
          showPanel(tpicHTML(Q.tpic));
          await say(n === 1 ? Q.teach : Q.teach[0]);
          showPanel(k);
        },
      });
      opts.innerHTML = '';
      await guard(G.cheer());
      return ok;
    }

    try {
      await say(P.self);
      if (isNew) {
        await say(P.hello(hero()));
        await sow();
      } else {
        await say(P.back(hero()));
        if (replay) { await say(P.again); }
        else {
          await G.sleep(500);
          look = { stage: stageNow }; draw(); retrigger(plant, 'grow'); G.sfx('star');
          await say(P.grew);
          if (dayNo >= 2 && dayNo <= 20) await say(DAYN(dayNo));
          await say(STAGE[stageNow]);
        }
      }
      await water();
      await sun();
      // vào sổ quan sát + câu hỏi
      await chartQ();
      await heightQ();
      const start = isNew ? 0 : (dayNo * 3) % QS.length;
      const list = isNew ? [QS[0], QS[1], QS[3], QS[6]] : [0, 1, 2, 3].map(k => QS[(start + k * 2 + (k > 1 ? 1 : 0)) % QS.length]);
      const uniq = [...new Set(list)];
      for (let k = 0; uniq.length < 4 && k < QS.length; k++) if (!uniq.includes(QS[k])) uniq.push(QS[k]);
      for (const Q of uniq.slice(0, 4)) await poolQ(Q);
      // xem lại sổ
      showPanel(chartHTML(rec.pick)); opts.innerHTML = '';
      await say(P.chartDone);
      await G.sleep(600);
      // lưu ngày hôm nay
      if (!meta.sow) meta.sow = day;
      if (!meta.days.includes(day)) meta.days.push(day);
      meta.days.sort();
      G.LS.set('beans', meta);
      G.LS.set('beans_' + day, { water: !!rec.water, sun: !!rec.sun, pick: rec.pick, stage: stageNow });
      hideQuiz();
      // thẻ nhiệm vụ đời thật
      const card = G.el('div', 'BN-mission', `<div class="t">Nhiệm vụ thật</div><div class="row"><span>🫘</span><span class="ar">+</span><span>🥤</span><span class="ar">→</span><span>🌱</span><span class="ar">+</span><span>✏️</span></div><div class="row" style="font-size:64px">💧 ☀️ 📒</div>`);
      root.appendChild(card);
      const okb = G.el('button', 'BN-ok', '✔'); root.appendChild(okb);
      lock([okb], true);
      G.sfx('star');
      await say([P.mission, P.tomorrow, P.missionBtn]);
      await waitTap(okb);
      card.remove(); okb.remove();
      G.sfx('win'); G.burst();
      await say(P.end);
      const r = asked ? firstTry / asked : 1;
      api.done({ stars: r >= 0.85 ? 3 : r >= 0.6 ? 2 : 1 });
    } catch (e) { if (e !== 'quit') throw e; }
  }

  G.registerLesson({ id: 'beans', title: 'Vườn Đậu Thần', icon: '🌱', chapter: 2, phrases, run });
})();


// ===== Chương 2: "Bến Thuyền Chữ" (id: boat) — phân biệt o/ô/ơ, a/ă/â, e/ê, u/ư, d/đ =====
(function () {
  const G = window.G;
  const STOP = { stop: true };
  const P = 'B2bo';
  const FAST_MS = 600;
  const SPAM = 'Con nghe xong, nghĩ rồi mới chạm nhé.';
  const SELF = 'Mình làm xong việc này đã!';

  const FAM = { e: ['e', 'ê'], u: ['u', 'ư'], d: ['d', 'đ'], o: ['o', 'ô', 'ơ'], a: ['a', 'ă', 'â'] };
  const ALL = [].concat(...Object.values(FAM));
  const famOf = x => Object.keys(FAM).find(k => FAM[k].includes(x));
  const NAME = { o: 'o', 'ô': 'ô', 'ơ': 'ơ', a: 'a', 'ă': 'á', 'â': 'ớ', e: 'e', 'ê': 'ê', u: 'u', 'ư': 'ư', d: 'dờ', 'đ': 'đờ' };
  const BASE = { 'ô': 'o', 'ơ': 'o', 'ă': 'a', 'â': 'a', 'ê': 'e', 'ư': 'u', 'đ': 'd' };
  const FEAT = {
    o: 'Chữ o tròn xoe, không có mũ, không có râu.',
    'ô': 'Chữ ô là chữ o đội mũ nhọn.',
    'ơ': 'Chữ ơ là chữ o có râu.',
    a: 'Chữ a không đội mũ.',
    'ă': 'Chữ á là chữ a đội mũ trăng khuyết.',
    'â': 'Chữ ớ là chữ a đội mũ nhọn.',
    e: 'Chữ e không đội mũ.',
    'ê': 'Chữ ê là chữ e đội mũ nhọn.',
    u: 'Chữ u không có râu.',
    'ư': 'Chữ ư là chữ u có râu.',
    d: 'Chữ dờ không có gạch ngang.',
    'đ': 'Chữ đờ có gạch ngang trên thân.',
  };
  const T = {
    intro: 'Bến Thuyền Chữ! Mỗi chiếc thuyền mang một chữ trên cánh buồm.',
    how: 'Con nghe chữ, rồi chạm đúng thuyền nhé. Thuyền đúng sẽ ra khơi!',
    q: x => `Chữ ${NAME[x]} ở thuyền nào?`,
    thisB: y => `Thuyền này là chữ ${NAME[y]}.`,
    need: x => `Con cần tìm chữ ${NAME[x]}.`,
    glow: x => `Thuyền chữ ${NAME[x]} đang sáng. Con chạm vào nhé.`,
    go: x => `Thuyền chữ ${NAME[x]} ra khơi!`,
    look: 'Con nhìn kỹ cái mũ, cái râu nhé.',
    end: 'Tất cả thuyền đã ra khơi! Con giỏi quá!',
  };
  const ROUNDS = 9;

  function phrases() {
    const out = [SELF, SPAM, T.intro, T.how, T.look, T.end];
    for (const x of ALL) out.push(T.q(x), T.thisB(x), T.need(x), T.glow(x), T.go(x), FEAT[x]);
    return [...new Set(out)];
  }

  // ---------- sổ học: một chữ = một câu (nghe tên chữ, chọn đúng thuyền)
  const qid = x => 'boat:' + x;
  const LV = { o: 2, 'ô': 2, 'ơ': 2, a: 2, 'ă': 3, 'â': 3 };       // họ 3 chữ khó hơn; ă, â tên đọc khác mặt chữ nên khó nhất
  // họ 2 chữ thì thêm một chữ lạ: cùng cái mũ, cái râu hoặc cùng nét tròn
  const ODD = { e: 'o', 'ê': 'ô', u: 'ơ', 'ư': 'ơ', d: 'a', 'đ': 'a' };
  const mini = (x, c) => `<svg viewBox="0 0 190 290" width="116" height="177" style="display:block;overflow:visible">
    <rect x="92" y="6" width="9" height="210" rx="4" fill="#7a4a1e" stroke="#2b2140" stroke-width="3"/>
    <path d="M100 10 L184 52 L184 176 Q100 188 6 176 L6 52 Z" fill="#fff" stroke="#2b2140" stroke-width="7" stroke-linejoin="round"/>
    <text x="95" y="156" text-anchor="middle" font-size="140" font-weight="900" fill="#2b2140" font-family="Nunito,'Baloo 2',Arial,sans-serif">${x}</text>
    <path d="M8 212 L182 212 Q170 270 128 274 L62 274 Q20 270 8 212 Z" fill="${c}" stroke="#2b2140" stroke-width="7" stroke-linejoin="round"/></svg>`;
  G.learn.bank('boat', {
    items: () => ALL.map(x => ({ id: qid(x), skill: 'tv.chu', label: `Nghe tên, tìm chữ ${x} (${FAM[famOf(x)].join(', ')})`, lv: LV[x] || 1 })),
    card: id => {
      const x = id.split(':')[1], sib = FAM[famOf(x)].filter(c => c !== x), odd = ODD[x];
      const near = odd ? [...sib, odd] : sib;
      return {
        ask: T.q(x),
        show: '<span style="font-size:150px;line-height:1.2">👂</span>',   // không hiện chữ: bé phải nghe
        opts: [x, ...near].map(c => ({ html: mini(c, '#5cc8ff'), ok: c === x })),
        // chữ cần tìm có gì, rồi các chữ dễ nhầm khác ở đâu
        why: [T.need(x), FEAT[x], ...near.filter(c => c !== 'a' || famOf(x) === 'a').map(c => FEAT[c])],
        brief: [FEAT[x]],
      };
    },
  });

  // chữ lớp đôi: chữ đầy đủ màu hồng ở dưới, thân chữ màu mực đè lên -> chỉ lộ mũ/râu/gạch màu hồng
  const lt = x => BASE[x] ? `<span class="${P}-lt"><span class="pk">${x}</span><span class="bs">${BASE[x]}</span></span>` : `<span class="${P}-lt"><span class="bs0">${x}</span></span>`;

  const HULL = ['#ff7aa2', '#ffd23f', '#5cc8ff', '#7ed957'];
  const CSS = `
.${P}-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#7fd3ff 0%,#c9efff 40%,#5bc0eb 41%,#2f8fd0 100%)}
.${P}-bg{position:absolute;inset:0;pointer-events:none;z-index:0}
.${P}-bg svg{width:100%;height:100%;display:block}
.${P}-home{position:absolute;left:16px;top:14px;z-index:30;width:96px;height:96px;border-radius:50%;background:#fffaf0;font-size:48px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.${P}-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.88);border-radius:40px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.${P}-prog span{font-size:36px;filter:grayscale(1) opacity(.35);transition:filter .3s,transform .3s}
.${P}-prog span.on{filter:none}
.${P}-sea{position:absolute;left:280px;right:200px;top:250px;height:400px;z-index:5}
.${P}-boat{position:absolute;top:0;width:190px;height:300px;margin-left:-95px;background:none;padding:0;transition:left .45s ease}
.${P}-boat .bob{position:absolute;inset:0;animation:${P}-bob 2.4s ease-in-out infinite alternate}
.${P}-boat:nth-child(2) .bob{animation-delay:-.8s}.${P}-boat:nth-child(3) .bob{animation-delay:-1.6s}.${P}-boat:nth-child(4) .bob{animation-delay:-.4s}
@keyframes ${P}-bob{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(14px) rotate(3deg)}}
.${P}-boat svg{position:absolute;left:0;top:0;width:190px;height:300px;overflow:visible}
.${P}-sail{position:absolute;left:22px;top:26px;width:150px;height:150px;display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;line-height:1;color:#2b2140;font-family:"Nunito","Baloo 2",Arial,sans-serif;padding-bottom:10px}
.${P}-boat.g-locked{opacity:.75;filter:saturate(.6)}
.${P}-boat.no .bob{animation:g-shake .35s}
.${P}-boat.hint .sailbg{stroke:#ffd23f;stroke-width:16;animation:${P}-glow .6s infinite alternate}
@keyframes ${P}-glow{from{stroke-width:9}to{stroke-width:20}}
.${P}-boat.away{left:1500px!important;transition:left 1.8s ease-in}
.${P}-boat.away .bob{animation:${P}-tilt .4s ease-in-out infinite alternate}
@keyframes ${P}-tilt{from{transform:rotate(-6deg)}to{transform:rotate(4deg) translateY(6px)}}
.${P}-boat.in{animation:${P}-in .7s ease-out}
@keyframes ${P}-in{from{transform:translateY(-120px);opacity:0}to{transform:none;opacity:1}}
.${P}-splash{position:absolute;z-index:8;font-size:70px;pointer-events:none;animation:${P}-spl 1s ease-out forwards}
@keyframes ${P}-spl{0%{transform:scale(.3);opacity:0}30%{opacity:1}100%{transform:translateY(-60px) scale(1.4);opacity:0}}
.${P}-hand{position:absolute;z-index:26;font-size:96px;pointer-events:none;animation:${P}-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes ${P}-hand{from{transform:translateY(0)}to{transform:translateY(-24px)}}
.${P}-ex{position:absolute;left:300px;right:250px;top:120px;z-index:25;background:#fffaf0;border:8px solid #2b2140;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.25);padding:10px 20px 14px;display:flex;justify-content:center;gap:60px;animation:${P}-pop .4s}
@keyframes ${P}-pop{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.05)}100%{transform:none;opacity:1}}
.${P}-ex>div{display:flex;flex-direction:column;align-items:center;border-radius:30px;padding:0 30px 8px;border:6px solid transparent;transition:all .2s;opacity:.45}
.${P}-ex>div.lit{border-color:#ffd23f;background:#fff6cc;transform:scale(1.06);opacity:1}
.${P}-ex .cap{font-size:60px;line-height:1}
.${P}-lt{position:relative;display:inline-block;font-size:230px;line-height:1.05;font-weight:900;font-family:"Nunito","Baloo 2",Arial,sans-serif}
.${P}-lt .pk{color:#ff3d7f;animation:${P}-mk .5s ease-in-out infinite alternate}
.${P}-lt .bs{position:absolute;left:0;top:0;color:#2b2140;-webkit-text-stroke:6px #2b2140}
.${P}-lt .bs0{color:#2b2140}
@keyframes ${P}-mk{from{color:#ff3d7f}to{color:#ffb21f}}
.${P}-ex>div.lit .${P}-lt{animation:${P}-wig .9s ease-in-out infinite}
@keyframes ${P}-wig{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
`;

  G.registerLesson({
    id: 'boat', title: 'Bến Thuyền Chữ', icon: '⛵', chapter: 2, place: 'harbor',
    phrases,
    run(stage, api) {
      if (!document.getElementById(P + '-css')) { const s = document.createElement('style'); s.id = P + '-css'; s.textContent = CSS; document.head.appendChild(s); }
      stage.innerHTML = '';
      const root = G.el('div', P + '-root'); stage.appendChild(root);
      root.appendChild(G.el('div', P + '-bg', `<svg viewBox="0 0 1280 800" preserveAspectRatio="none">
        <circle cx="200" cy="120" r="60" fill="#ffd23f" stroke="#2b2140" stroke-width="6"/>
        <g fill="#fff" stroke="#2b2140" stroke-width="5"><ellipse cx="520" cy="190" rx="70" ry="28"/><ellipse cx="570" cy="170" rx="50" ry="34"/><ellipse cx="900" cy="140" rx="60" ry="24"/></g>
        <g fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round">
          <path d="M300 420 q20 -14 40 0 t40 0"/><path d="M700 470 q20 -14 40 0 t40 0"/><path d="M1000 600 q20 -14 40 0 t40 0"/><path d="M520 700 q20 -14 40 0 t40 0"/><path d="M880 740 q20 -14 40 0 t40 0"/></g>
        <g stroke="#2b2140" stroke-width="6"><rect x="1120" y="300" width="70" height="230" rx="10" fill="#fffaf0"/><rect x="1120" y="350" width="70" height="40" fill="#ff7aa2"/><rect x="1120" y="440" width="70" height="40" fill="#ff7aa2"/>
          <rect x="1108" y="262" width="94" height="44" rx="12" fill="#ffd23f"/><path d="M1100 266 L1155 222 L1210 266 Z" fill="#ff7aa2"/><path d="M1080 540 q75 -40 150 0 z" fill="#a0652e"/></g>
        <g stroke="#2b2140" stroke-width="6" fill="#a0652e"><rect x="-10" y="560" width="290" height="34" rx="8"/><rect x="40" y="590" width="24" height="200"/><rect x="200" y="590" width="24" height="200"/></g>
      </svg>`));
      let dead = false;
      const home = G.el('button', P + '-home', '🏠'); root.appendChild(home);
      home.onclick = () => { dead = true; G.stop(); G.sfx('tap'); api.quit(); };
      const chk = () => { if (dead || !root.isConnected) throw STOP; };
      const say = async t => { chk(); await G.say(t); chk(); };
      const sleep = async ms => { chk(); await G.sleep(ms); chk(); };
      const prog = G.el('div', P + '-prog'); for (let i = 0; i < ROUNDS; i++) prog.appendChild(G.el('span', '', '⛵')); root.appendChild(prog);
      const setProg = k => [...prog.children].forEach((s, i) => s.classList.toggle('on', i < k));
      const sea = G.el('div', P + '-sea'); root.appendChild(sea);

      // ---- chọn & chống bấm bừa
      let pending = null, openAt = 0, spamWarned = false, boats = [], hand = null;
      const lock = on => boats.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      const open = () => { lock(false); openAt = performance.now(); };
      const pick = () => new Promise(r => { pending = r; });
      const dropHand = () => { if (hand) { hand.remove(); hand = null; } boats.forEach(b => b.classList.remove('hint')); };

      function makeBoat(x, i) {
        const b = G.el('button', P + '-boat');
        b.dataset.x = x;
        b.innerHTML = `<div class="bob"><svg viewBox="0 0 190 300">
          <rect x="92" y="10" width="9" height="210" rx="4" fill="#7a4a1e" stroke="#2b2140" stroke-width="3"/>
          <path d="M100 14 L176 60 L176 168 Q100 178 22 168 L22 60 Z" fill="#fffaf0" stroke="#2b2140" stroke-width="7" stroke-linejoin="round" class="sailbg"/>
          <path d="M101 6 L130 16 L101 26 Z" fill="#ff7aa2" stroke="#2b2140" stroke-width="3"/>
          <path d="M8 212 L182 212 Q170 270 128 274 L62 274 Q20 270 8 212 Z" fill="${HULL[i % 4]}" stroke="#2b2140" stroke-width="7" stroke-linejoin="round"/>
          <circle cx="60" cy="238" r="9" fill="#fffaf0" stroke="#2b2140" stroke-width="4"/><circle cx="95" cy="238" r="9" fill="#fffaf0" stroke="#2b2140" stroke-width="4"/><circle cx="130" cy="238" r="9" fill="#fffaf0" stroke="#2b2140" stroke-width="4"/>
          <path d="M-6 282 q24 -12 48 0 t48 0 t48 0 t48 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
        </svg><div class="${P}-sail">${x}</div></div>`;
        b.onclick = () => {
          if (b.disabled || !pending) return;
          G.sfx('tap');
          const r = pending; pending = null; r(b);
        };
        return b;
      }
      function layout(list) {
        const n = list.length, W = sea.clientWidth || 800;
        const pos = G.shuffle(list.map((_, i) => i));
        list.forEach((b, i) => { b.style.left = ((pos[i] + 0.5) * W / n) + 'px'; b.style.top = (pos[i] % 2 ? 70 : 0) + 'px'; });
      }
      async function reshuffle() {
        const before = boats.map(b => b.style.left).join();
        for (let k = 0; k < 5; k++) { layout(boats); if (boats.map(b => b.style.left).join() !== before) break; }
        G.sfx('pop'); await sleep(500);
      }
      function setBoats(letters) {
        sea.innerHTML = '';
        boats = letters.map((x, i) => makeBoat(x, i));
        boats.forEach(b => { sea.appendChild(b); b.classList.add('in'); });
        layout(boats);
      }
      // ---- giảng giải: hai chữ to, dấu phân biệt màu hồng nhấp nháy
      async function teach(y, x, short) {
        const ex = G.el('div', P + '-ex');
        const cells = (short ? [x] : [y, x]).map(c => G.el('div', '', `${lt(c)}<div class="cap">${c === x ? '✅' : '❌'}</div>`));
        cells.forEach(c => ex.appendChild(c)); root.appendChild(ex);
        const lit = i => cells.forEach((c, j) => c.classList.toggle('lit', j === i));
        if (short) { lit(0); await say(FEAT[x]); }
        else {
          lit(0); await say([T.thisB(y), FEAT[y]]);
          lit(1); await say([T.need(x), FEAT[x]]);
        }
        await sleep(400);
        ex.remove();
      }
      function point(b) {
        dropHand(); b.classList.add('hint');
        hand = G.el('div', P + '-hand', '👆');
        const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
        hand.style.left = (br.left - rr.left + br.width / 2 - 40) + 'px'; hand.style.top = (br.bottom - rr.top - 20) + 'px';
        root.appendChild(hand);
      }

      // ---- kế hoạch: 3 thuyền đôi -> 2 họ 3 chữ -> trộn thêm chữ lạ
      const plan = [...G.shuffle(['e', 'u', 'd']), ...G.shuffle(['o', 'a'])];
      while (plan.length < ROUNDS) plan.push(G.shuffle(Object.keys(FAM))[0]);
      let lastX = null, wrongTotal = 0, firstTry = 0;

      (async () => {
        lock(true);
        await say([SELF, T.intro, T.how]);
        for (let r = 0; r < ROUNDS; r++) {
          const fam = plan[r];
          let letters = FAM[fam].slice();
          if (r >= 5 && wrongTotal < 3) {               // khó hơn: thêm 1 thuyền chữ họ khác
            const other = G.shuffle(ALL.filter(c => famOf(c) !== fam))[0]; letters.push(other);
          }
          if (wrongTotal >= 4 && letters.length > 2) {  // sai nhiều: bớt thuyền
            letters = letters.slice(0, 2);
          }
          const x = G.shuffle(FAM[fam].filter(c => letters.includes(c) && c !== lastX))[0] || FAM[fam][0];
          lastX = x;
          setBoats(letters); lock(true);
          boats.forEach(b => { if (b.dataset.x === x) b.dataset.ok = '1'; });
          await sleep(700);
          G.learn.q(qid(x));
          await say(T.q(x)); open();
          let wrong = 0, guided = false;
          for (;;) {
            const b = await pick(); chk();
            if (performance.now() - openAt < FAST_MS) {
              if (!spamWarned) { spamWarned = true; lock(true); await say(SPAM); }
              open(); continue;
            }
            if (b.dataset.x === x) {
              if (!wrong) firstTry++;
              dropHand(); lock(true); b.classList.remove('g-locked');
              const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
              for (let k = 0; k < 3; k++) {
                const s = G.el('div', P + '-splash', '💦'); s.style.left = (br.left - rr.left + 20 + k * 50) + 'px'; s.style.top = (br.bottom - rr.top - 70) + 'px';
                s.style.animationDelay = k * 0.15 + 's'; root.appendChild(s); setTimeout(() => s.remove(), 1400);
              }
              b.classList.add('away');
              await G.cheer(); chk();
              await say(T.go(x));
              break;
            }
            b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
            if (guided) { G.sfx('wrong'); continue; }       // đang chỉ tay: chỉ rung
            wrong++; wrongTotal++;
            lock(true);
            await G.retry(); chk();                          // Quái Mây phản công
            await teach(b.dataset.x, x, wrong >= 2);
            if (wrong >= 2) {
              guided = true;
              point(boats.find(c => c.dataset.x === x));
              await say(T.glow(x));
            } else {
              await reshuffle();
              await say(T.q(x));
            }
            open();
          }
          setProg(r + 1);
          await sleep(1000);
        }
        sea.innerHTML = ''; boats = [];
        G.sfx('win'); G.burst();
        await say(T.end);
        const ratio = firstTry / ROUNDS;
        api.done({ stars: ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1 });
      })().catch(e => { if (e !== STOP) console.error(e); });
    },
  });
})();

