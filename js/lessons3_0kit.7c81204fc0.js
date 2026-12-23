// ===== Bộ khung chung cho các bài Chương 3 (G.K3) — nạp TRƯỚC các file lessons3_<id>.js =====
// Lo phần giống nhau của mọi bài: nền, nút về nhà, chấm tiến độ, khoá nút, chống chạm bừa,
// sai lần 1 giảng rồi hỏi lại (đổi chỗ đáp án), sai lần 2 thì đáp án sáng + 👆, chấm sao.
(function () {
  const FAST_MS = 600;
  const EN = s => '[en]' + s;
  const hero = () => (G.state && G.state.heroName) || 'Bum';
  const sib = () => (G.state && G.state.sibName) || 'Bean';

  const P = {
    self: 'Mình làm xong việc này đã!',
    spam: 'Con nghe xong, nghĩ rồi mới chạm nhé.',
    glow: 'Con chạm vào chỗ đang sáng nhé.',
    reask: 'Con nghĩ lại và chọn nhé.',
  };

  const CSS = `
.K3-root{position:absolute;inset:0;overflow:hidden;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140}
.K3-bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.K3-bg>svg{width:100%;height:100%;display:block}
.K3-home{position:absolute;left:16px;top:14px;z-index:30;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.K3-prog{position:absolute;top:18px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:9px;background:rgba(255,250,240,.92);border:4px solid #2b2140;border-radius:40px;padding:8px 18px}
.K3-prog span{width:28px;height:28px;border-radius:50%;background:#ddd3c0;border:3px solid #2b2140;transition:transform .3s,background .3s}
.K3-prog span.done{background:#7ed957}
.K3-prog span.on{background:#ffd23f;transform:scale(1.3)}
.K3-main{position:absolute;left:250px;right:200px;top:88px;bottom:16px;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.K3-scene{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;position:relative}
.K3-ear{position:absolute;right:0;bottom:14px;width:96px;height:96px;border-radius:50%;background:#ffd23f;border:5px solid #2b2140;box-shadow:0 6px 0 #2b2140;font-size:50px;display:flex;align-items:center;justify-content:center;z-index:12}
.K3-cards{display:flex;gap:26px;justify-content:center;padding:6px 0 16px}
.K3-card{min-width:214px;height:150px;padding:0 20px;border-radius:32px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 9px 0 #2b2140;font-family:inherit;font-size:42px;font-weight:900;color:#2b2140;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;transition:transform .2s,background .2s;white-space:nowrap}
.K3-card.bad{background:#ffd0da;animation:K3-shake .45s}
.K3-card.ok{background:#d9ffc9}
.K3-card.focus,.K3-card.focus.g-locked{opacity:1!important;filter:none!important;z-index:5;transform:translateY(-10px)}
.K3-card.g-locked,.K3-ear.g-locked{filter:saturate(.75);opacity:.82}
.K3-card.swap{animation:K3-swap .45s ease-out}
.K3-card.glow{animation:K3-glow 1s infinite;opacity:1!important;filter:none!important}
.K3-card.pic{width:214px;min-width:0;height:226px;padding:6px;gap:4px;font-size:31px}
.K3-card.pic .K3-p{width:136px;height:136px}
.K3-p{display:flex;align-items:center;justify-content:center}
.K3-p svg{width:100%;height:100%;overflow:visible}
.K3-panel{background:#fffaf0;border:6px solid #2b2140;border-radius:36px;box-shadow:0 9px 0 #2b2140;padding:14px 30px;display:flex;align-items:center;justify-content:center;gap:22px;font-size:54px;font-weight:900;text-align:center}
.K3-slots{display:flex;gap:18px;justify-content:center}
.K3-slot{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:30px;font-weight:900}
.K3-slot i{display:flex;align-items:center;justify-content:center;border:6px dashed #8d80ab;border-radius:30px;background:rgba(255,255,255,.75);font-style:normal;transition:background .2s,border-color .2s}
.K3-slot.lit i{background:#fff1a8;border:6px solid #ffb800}
.K3-slot.full i{background:#d9ffc9;border:6px solid #2b2140}
.K3-cards.wide{gap:18px}
@keyframes K3-swap{from{transform:translateY(40px) scale(.7);opacity:0}to{transform:none;opacity:1}}
@keyframes K3-shake{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
@keyframes K3-glow{50%{box-shadow:0 0 0 13px #ffd23f,0 9px 0 #2b2140}}
.K3-hand{position:fixed;z-index:61;font-size:92px;pointer-events:none;animation:K3-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}
@keyframes K3-hand{from{transform:translateY(0)}to{transform:translateY(-22px)}}
.K3-big{margin:auto;font-size:170px;animation:K3-swap .6s}
`;

  const retrigger = (e, c) => { e.classList.remove(c); void e.getBoundingClientRect(); e.classList.add(c); };

  // def: { id, title, icon, css, bg (chuỗi svg), hello(h) , how[], end, lines[] (mọi câu đọc), total, rounds(ctx) -> [async () => đúngNgayLầnĐầu] }
  const defs = {};
  function lesson(def) { defs[def.id] = def; G.registerLesson(make(def)); }
  // dựng bài mà không đưa vào thư viện (nhiệm vụ phụ dùng, xem quest_0kit.js)
  function make(def) {
    async function run(stage, api) {
      let alive = true;
      stage.innerHTML = '';
      const root = G.el('div', 'K3-root ' + def.id + '3'); stage.appendChild(root);
      root.appendChild(G.el('style', null, CSS + (def.css || '')));
      root.appendChild(G.el('div', 'K3-bg', def.bg));
      const home = G.el('button', 'K3-home', '🏠');
      home.onclick = () => { alive = false; G.stop(); api.quit(); };
      root.appendChild(home);
      const main = G.el('div', 'K3-main'); root.appendChild(main);
      const guard = async p => { const r = await p; if (!alive || !root.isConnected) throw 'quit'; return r; };
      const say = t => guard(G.say(t));
      const nap = ms => guard(G.sleep(ms));
      const lock = (els, on) => els.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });

      let hand = null;
      const hideHand = () => { if (hand) { hand.remove(); hand = null; } };
      const showHand = el => {
        hideHand(); const r = el.getBoundingClientRect();
        hand = G.el('div', 'K3-hand', '👆');
        hand.style.left = (r.right - 62) + 'px'; hand.style.top = Math.min(r.bottom - 60, innerHeight - 125) + 'px';
        root.appendChild(hand);
      };

      // chạm trong 0.6 s đầu sau khi mở nút thì bỏ qua (lần đầu nhắc một câu)
      let openAt = 0, warned = false, warning = false;
      const open = els => { lock(els, false); openAt = performance.now(); };
      function tooFast(els) {
        if (warning) return true;
        if (performance.now() - openAt >= FAST_MS) return false;
        if (warned) { openAt = performance.now(); return true; }
        warned = warning = true; lock(els, true);
        G.say(P.spam).then(() => { warning = false; if (alive && root.isConnected) open(els); });
        return true;
      }

      // Một câu chọn đáp án.
      // q: { id: khoá trong kho câu hỏi, scene: phần tử | null, options: [{ html, ok, cls, ... }], ask(), explain(opt, card), brief(opt, card), reask, after(card) }
      async function choice(q) {
        main.innerHTML = ''; hideHand();
        const sc = G.el('div', 'K3-scene'); if (q.scene) sc.appendChild(q.scene); main.appendChild(sc);
        const ear = G.el('button', 'K3-ear', '🔊'); ear.setAttribute('aria-label', 'Nghe lại'); sc.appendChild(ear);
        const box = G.el('div', 'K3-cards'); main.appendChild(box);
        const cards = q.options.map(o => {
          const c = G.el('button', 'K3-card' + (o.cls ? ' ' + o.cls : ''), o.html);
          c._o = o; if (o.ok) c.dataset.ok = '1'; return c;
        });
        const okCard = cards.find(c => c._o.ok);
        const layout = () => {
          const was = [...box.children].indexOf(okCard);
          let nw = G.shuffle([...cards]);
          for (let k = 0; k < 30 && was >= 0 && nw.indexOf(okCard) === was; k++) nw = G.shuffle([...cards]);
          nw.forEach(c => { box.appendChild(c); retrigger(c, 'swap'); setTimeout(() => c.classList.remove('swap'), 480); });
        };
        layout();
        const all = [...cards, ear];
        lock(all, true);
        let wrong = 0, guided = false, busy = true, finish, fail;
        const done = new Promise((r, j) => { finish = r; fail = j; });
        const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
        ear.onclick = safe(async () => { if (busy || tooFast(all)) return; busy = true; lock(all, true); await q.ask(true); busy = false; open(all); });
        cards.forEach(c => c.onclick = safe(async () => {
          if (busy || c.disabled || tooFast(all)) return;
          G.sfx('tap');
          if (c._o.ok) { busy = true; hideHand(); c.classList.remove('glow'); c.classList.add('ok', 'focus'); lock(all, true); finish(); return; }
          if (guided) { G.sfx('wrong'); retrigger(c, 'bad'); return; }
          busy = true; wrong++; lock(all, true); retrigger(c, 'bad');
          await guard(G.retry());
          c.classList.add('focus');
          if (wrong === 1) {
            await q.explain(c._o, c);
            c.classList.remove('bad', 'focus');
            layout(); G.sfx('pop'); await nap(500);
            await say(q.reask || P.reask);
          } else {
            await (q.brief || q.explain)(c._o, c);
            c.classList.remove('bad', 'focus');
            guided = true; okCard.classList.add('glow'); showHand(okCard);
            await say(P.glow);
          }
          busy = false; open(all);
        }));
        if (q.id && G.learn) G.learn.q(q.id);                       // sổ học: xem LEARN.md
        await q.ask(false);
        busy = false; open(all);
        await guard(done);
        await guard(G.cheer());
        if (q.after) await q.after(okCard);
        return wrong === 0;
      }

      // Một câu xếp thứ tự: chạm lần lượt các viên vào ô.
      // q: { id, scene, slots: [nhãn], slotSize: [w,h], items: [{ html, cls, pos }] (pos = vị trí đúng, viên nhiễu không có pos),
      //      ask(), explain(item, pos, api), brief(item, pos, api), placed(item, pos), reask, after(api) }
      async function order(q) {
        main.innerHTML = ''; hideHand();
        const sc = G.el('div', 'K3-scene'); sc.style.flexDirection = 'column'; sc.style.gap = '20px'; main.appendChild(sc);
        if (q.scene) sc.appendChild(q.scene);
        const row = G.el('div', 'K3-slots'); sc.appendChild(row);
        const slots = q.slots.map(t => {
          const s = G.el('div', 'K3-slot', (t ? `<span>${t}</span>` : '') + '<i></i>'); const i = s.querySelector('i');
          i.style.width = q.slotSize[0] + 'px'; i.style.height = q.slotSize[1] + 'px'; row.appendChild(s); return s;
        });
        const ear = G.el('button', 'K3-ear', '🔊'); ear.setAttribute('aria-label', 'Nghe lại'); sc.appendChild(ear);
        const box = G.el('div', 'K3-cards wide'); main.appendChild(box);
        const cards = q.items.map(o => { const c = G.el('button', 'K3-card' + (o.cls ? ' ' + o.cls : ''), o.html); c._o = o; return c; });
        let pos = 0, wrong = 0, here = 0, guided = false, busy = true, finish, fail;
        const left = () => cards.filter(c => !c._used), all = () => [...left(), ear], right = () => left().find(c => c._o.pos === pos);
        const mark = () => cards.forEach(c => { if (!c._used && c._o.pos === pos) c.dataset.ok = '1'; else delete c.dataset.ok; });
        const layout = () => {
          const was = [...box.children].indexOf(right()), n = left().length;
          let nw = G.shuffle(left());
          for (let k = 0; k < 30 && n > 1 && (was >= 0 ? nw.indexOf(right()) === was : nw.every((c, j) => c._o.pos === j)); k++) nw = G.shuffle(left());
          nw.forEach(c => { box.appendChild(c); retrigger(c, 'swap'); setTimeout(() => c.classList.remove('swap'), 480); });
        };
        mark(); layout(); lock(all(), true);
        const api = { slots, cards, row };
        const done = new Promise((r, j) => { finish = r; fail = j; });
        const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
        ear.onclick = safe(async () => { if (busy || tooFast(all())) return; busy = true; lock(all(), true); await q.ask(true); busy = false; open(all()); });
        cards.forEach(c => c.onclick = safe(async () => {
          if (busy || c._used || c.disabled || tooFast(all())) return;
          G.sfx('tap');
          if (c._o.pos === pos) {
            busy = true; hideHand(); guided = false; here = 0; c._used = true; lock(all(), true); delete c.dataset.ok; c.classList.remove('glow');
            const k = pos, s = slots[k], i = s.querySelector('i'); i.innerHTML = c.innerHTML; s.classList.add('full'); c.remove(); G.sfx('pop');
            if (q.placed) await q.placed(c._o, k, api);
            pos++;
            if (pos === slots.length) { finish(); return; }
            mark(); busy = false; open(all()); return;
          }
          if (guided) { G.sfx('wrong'); retrigger(c, 'bad'); return; }
          busy = true; wrong++; here++; lock(all(), true); retrigger(c, 'bad');
          await guard(G.retry());
          c.classList.add('focus');
          await (here === 1 ? q.explain : q.brief || q.explain)(c._o, pos, api);
          c.classList.remove('bad', 'focus');
          if (here === 1) { layout(); G.sfx('pop'); await nap(500); await say(q.reask || P.reask); }
          else { guided = true; const r = right(); r.classList.add('glow'); showHand(r); await say(P.glow); }
          busy = false; open(all());
        }));
        if (q.id && G.learn) G.learn.q(q.id);
        await q.ask(false);
        busy = false; open(all());
        await guard(done);
        await guard(G.cheer());
        if (q.after) await q.after(api);
        return wrong === 0;
      }

      const ctx = { root, main, guard, say, nap, choice, order, retrigger, lock, open, tooFast, showHand, hideHand, EN };
      try {
        const rounds = def.rounds(ctx);
        const prog = G.el('div', 'K3-prog'); root.appendChild(prog);
        const dots = rounds.map(() => { const s = G.el('span'); prog.appendChild(s); return s; });
        const setDot = i => dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); });
        main.appendChild(def.cover ? def.cover(ctx) : G.el('div', 'K3-big', def.icon));
        await say(P.self);
        await say(def.hello(hero(), sib()));
        let first = 0;
        for (let i = 0; i < rounds.length; i++) {
          setDot(i);
          if (await rounds[i]()) first++;
          hideHand();
          await nap(300);
        }
        setDot(rounds.length);
        main.innerHTML = '';
        main.appendChild(def.finale ? def.finale(ctx) : G.el('div', 'K3-big', '🏆'));
        G.sfx('win'); G.burst();
        if (def.finaleRun) await def.finaleRun(ctx);
        await say(def.end);
        const r = first / rounds.length;
        api.done({ stars: r >= 0.85 ? 3 : r >= 0.6 ? 2 : 1, first, total: rounds.length });
      } catch (e) { if (e !== 'quit') throw e; }
    }
    const phrases = () => [...new Set([...Object.values(P), ...[].concat(def.hello(hero(), sib())), def.end, ...def.lines()])];
    return { id: def.id, title: def.title, icon: def.icon, chapter: 3, phrases, run };
  }

  // hình trong khung 100x100: truyền chuỗi svg, hoặc một emoji
  const pic = a => `<svg viewBox="0 0 100 100">${/^\s*</.test(a) ? a : `<text x="50" y="82" text-anchor="middle" font-size="88">${a}</text>`}</svg>`;
  const card = (a, text) => `<span class="K3-p">${pic(a)}</span>${text ? `<span>${text}</span>` : ''}`;

  // các mảnh hình dùng chung cho nền Chương 3
  const stars = (n, h, seed = 7) => { let s = seed, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const x = r() * 1280, y = r() * h, k = 1.2 + r() * 2.6; o += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${k.toFixed(1)}" fill="#fff" opacity="${(.45 + r() * .5).toFixed(2)}"/>`; } return o; };

  G.K3 = { lesson, make, defs, pic, card, EN, retrigger, stars, hero, sib };
})();


// ===== Khung cho bài nghe tiếng Anh Chương 3 (G.K3.english) — nạp sau lessons3_0kit.js =====
// Mỗi bài chỉ khai báo hình và câu. Hai kiểu câu: nghe câu tiếng Anh rồi chọn hình; nghe First, Next, Last rồi xếp hình.
// d: { id, title, icon, skill, css, bg, hello, end, lead,
//      pics:    { khoá: { a: svg 100x100, en, vi, t: chữ ngắn dưới hình khi xếp } },
//      listens: [{ k: khoá hình đúng, q: câu tiếng Anh, key: từ cần nghe, mean: nghĩa tiếng Việt, or: [khoá hình nhiễu], lv }],
//      orders:  [{ id, name, ask, en: [3 câu], it: [3 khoá hình theo thứ tự], bad: [câu giảng khi sai ô đầu, khi sai ô sau] }],
//      stage(n): cảnh trong khung khi đang hỏi (n = số câu đã qua), stageOk(khoá, n): cảnh sau khi trả lời đúng,
//      plan(L, O): trả về danh sách câu của một lượt chơi, L(khoá) và O(id) lấy câu theo khoá }
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140', FNL = ['First', 'Next', 'Last'];
  Object.assign(G.learn.SKILLS, { 'en.truyen': 'Nghe kể chuyện tiếng Anh', 'en.lenh': 'Làm theo câu tiếng Anh' });
  const P = { you: 'Con chọn', again: 'Mình nghe lại từ này nhé.', need: 'Bây giờ mình cần', done: 'Đúng thứ tự rồi.' };
  const CSS = `
.EK-pan{flex-direction:column;gap:6px;padding:12px 24px 14px;font-size:38px}
.EK-st{width:600px;height:292px;border-radius:24px;overflow:hidden;border:4px solid ${K}}
.EK-st svg{width:100%;height:100%;display:block}
.K3-card.EK-c{width:226px;min-width:0;height:226px;padding:6px}
.EK-c .K3-p{width:198px;height:198px}
.K3-card.EK-o{width:226px;min-width:0;height:206px;font-size:24px;gap:2px;padding:4px}
.EK-o .K3-p,.EK-root .K3-slot .K3-p{width:140px;height:140px}
.K3-slot span{color:#fff;text-shadow:0 2px 0 ${K},0 0 6px ${K};font-size:34px}
.K3-slot i{flex-direction:column;text-align:center}.K3-slot i span{color:${K};text-shadow:none;font-size:22px}
`;
  const svg = (a, px) => `<span style="display:block;width:${px}px;height:${px}px">${pic(a).replace('<svg ', '<svg style="width:100%;height:100%;overflow:visible" ')}</span>`;
  const ARROW = `<svg viewBox="0 0 12 20" style="width:8px;height:14px;flex:none"><path d="M2 2l8 8-8 8" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  G.K3.english = d => {
    const lid = l => `${d.id}:nghe-${l.k}`, oid = o => `${d.id}:thutu-${o.id}`;
    const L = k => d.listens.find(l => l.k === k), O = id => d.orders.find(o => o.id === id);
    const chosen = k => [P.you, EN(d.pics[k].en), d.pics[k].vi], word = l => [EN(l.key), l.mean];
    const opts = l => [l.k, ...G.shuffle(l.or.slice()).slice(0, 2)];

    G.learn.bank(d.id, {
      items: () => [
        ...d.listens.map(l => ({ id: lid(l), skill: d.skill, label: `Nghe: ${l.q.replace(/^The (.)/, (_, c) => c.toUpperCase())}`, lv: l.lv || 1 })),
        ...d.orders.map(o => ({ id: oid(o), skill: d.skill, label: `Xếp: ${o.name}`, lv: 3 })),
      ],
      card: id => {
        const l = d.listens.find(x => lid(x) === id);
        if (l) return {
          ask: [d.lead, EN(l.q)],
          show: `<div style="padding:26px 44px;border:6px solid ${K};border-radius:32px;background:#fffaf0;color:${K};font-size:42px;font-weight:900;text-align:center">${l.q}</div>`,
          opts: opts(l).map(k => ({ ok: k === l.k, say: chosen(k), html: svg(d.pics[k].a, 150) })),
          why: [...word(l), EN(l.q)], brief: word(l),
        };
        const o = d.orders.find(x => oid(x) === id), rows = [[0, 1, 2], ...G.shuffle([[1, 0, 2], [0, 2, 1], [2, 1, 0], [1, 2, 0], [2, 0, 1]]).slice(0, 2)];
        return {
          ask: [o.pick, ...o.en.map(EN)],
          show: `<div style="display:flex;gap:18px">${FNL.map((f, i) => `<div style="width:170px;padding:16px 0;border:6px dashed ${K};border-radius:28px;background:#fffaf0;color:${K};text-align:center;font-size:44px;font-weight:900;line-height:1.3">${f}<br>${i + 1}</div>`).join('')}</div>`,
          opts: rows.map((r, i) => ({ ok: !i, html: `<div style="display:flex;align-items:center;gap:3px">${r.map(j => svg(d.pics[o.it[j]].a, 58)).join(ARROW)}</div>` })),
          why: [...new Set(o.bad)], brief: o.en.map(EN),
        };
      },
    });

    function rounds(c) {
      c.root.classList.add('EK-root');
      let n = 0;
      const listen = l => () => {
        const s = G.el('div', 'K3-panel EK-pan', `<div class="EK-st">${d.stage(n)}</div><span>${l.q}</span>`), st = s.querySelector('.EK-st');
        return c.choice({
          id: lid(l), scene: s,
          options: opts(l).map(k => ({ k, ok: k === l.k, cls: 'EK-c', html: card(d.pics[k].a) })),
          ask: async replay => { if (!replay) await c.say(d.lead); await c.say(EN(l.q)); if (!replay) { await c.nap(350); await c.say(EN(l.q)); } },
          explain: async o => { await c.say(chosen(o.k)); await c.say(P.again); await c.say(word(l)); await c.say(EN(l.q)); },
          brief: () => c.say([EN(l.q), ...word(l)]),
          after: async () => { st.innerHTML = d.stageOk(l.k, ++n); await c.say([EN(l.q), l.mean]); await c.nap(500); },
        });
      };
      const order = o => () => {
        const need = async (pos, api) => { api.slots[pos].classList.add('lit'); await c.say([P.need, EN(o.en[pos])]); api.slots[pos].classList.remove('lit'); };
        return c.order({
          id: oid(o), slots: FNL, slotSize: [196, 184],
          items: o.it.map((k, i) => ({ k, pos: i, cls: 'EK-o', html: card(d.pics[k].a, d.pics[k].t) })),
          ask: async () => { await c.say(o.ask); for (const [i, t] of o.en.entries()) { const s = c.main.querySelectorAll('.K3-slot')[i]; s.classList.add('lit'); await c.say(EN(t)); s.classList.remove('lit'); } },
          explain: async (it, pos, api) => { await c.say(chosen(it.k)); await c.say(o.bad[Math.min(pos, 1)]); await need(pos, api); },
          brief: (it, pos, api) => need(pos, api),
          placed: (it, pos) => c.say(EN(o.en[pos])),
          after: async () => { n++; await c.say(P.done); },
        });
      };
      return d.plan(L, O).map(x => (x.q ? listen(x) : order(x)));
    }

    G.K3.lesson({
      id: d.id, title: d.title, icon: d.icon, css: CSS + (d.css || ''), bg: d.bg, hello: d.hello, end: d.end, rounds,
      finale: () => G.el('div', 'K3-panel EK-pan', `<div class="EK-st" style="width:760px;height:440px">${d.stageOk('end', 8)}</div>`),
      lines: () => [...Object.values(P), d.lead, ...Object.keys(d.pics).flatMap(k => chosen(k)), ...d.listens.flatMap(l => [EN(l.q), ...word(l)]),
        ...d.orders.flatMap(o => [o.ask, o.pick, ...o.bad, ...o.en.map(EN)])],
    });
  };
})();


// ===== Bài "Tháp Đồng Hồ" (id: clock, Chương 3) — đọc giờ đúng và giờ rưỡi: 3 o'clock, half past 8 =====
// Cần lessons3_0kit.js nạp trước. Kim dài màu xanh, kim ngắn màu đỏ. Mỗi câu xong tháp sáng thêm một ô cửa sổ và tỉnh dần.
(function () {
  const { EN, retrigger, stars } = G.K3;
  const EW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const VW = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'];
  const INK = '#2b2140', LONG = '#1f78d1', SHORT = '#e23d4f';
  const N = 8;

  // t = { h: 1..12, half: bool }
  const same = (a, b) => a.h === b.h && !!a.half === !!b.half;
  const label = t => t.half ? `half past ${t.h}` : `${t.h} o'clock`;
  const voice = t => EN(t.half ? `half past ${EW[t.h]}` : `${EW[t.h]} o'clock`);
  const nx = h => h % 12 + 1, pv = h => (h + 10) % 12 + 1;

  const P = {
    ask: 'Tháp đồng hồ đang chỉ mấy giờ?',
    askPic: 'Con nghe giờ rồi chọn đồng hồ đúng nhé.',
    teach: 'Kim ngắn chỉ giờ. Kim dài chỉ số mười hai là giờ đúng.',
    teachHalf: 'Bây giờ có thêm giờ rưỡi. Kim dài chỉ xuống số sáu là giờ rưỡi.',
    you: 'Con chọn',
    longO: 'Kim dài màu xanh chỉ số mười hai, là giờ đúng.',
    longH: 'Kim dài màu xanh chỉ số sáu, là giờ rưỡi.',
    look: 'Bây giờ mình nhìn kim ngắn màu đỏ.',
    itIs: 'Vậy đây là',
    youClock: 'Đồng hồ con chọn là',
    find: 'Mình cần tìm',
    again: 'Con nhìn hai kim rồi chọn lại nhé.',
    end: 'Tháp đồng hồ dậy rồi! Con đọc giờ giỏi lắm!',
  };
  const shortAt = t => t.half ? `Kim ngắn vừa đi qua số ${VW[t.h]}, chưa tới số ${VW[nx(t.h)]}.` : `Kim ngắn chỉ đúng số ${VW[t.h]}.`;
  const allT = () => { const o = []; for (let h = 1; h <= 12; h++) o.push({ h }, { h, half: true }); return o; };

  // mặt đồng hồ, tâm 0,0, bán kính 100
  function face(t) {
    let s = `<circle r="100" fill="#fffdf4" stroke="${INK}" stroke-width="9"/>`;
    for (let m = 0; m < 60; m++) { const a = m * 6 * Math.PI / 180, b = m % 5 ? 90 : 86; s += `<line x1="${(Math.sin(a) * b).toFixed(1)}" y1="${(-Math.cos(a) * b).toFixed(1)}" x2="${(Math.sin(a) * 94).toFixed(1)}" y2="${(-Math.cos(a) * 94).toFixed(1)}" stroke="${INK}" stroke-width="${m % 5 ? 1 : 3.4}" opacity="${m % 5 ? .45 : 1}"/>`; }
    for (let h = 1; h <= 12; h++) { const a = h * 30 * Math.PI / 180; s += `<text class="CK-n" data-n="${h}" x="${(Math.sin(a) * 73).toFixed(1)}" y="${(-Math.cos(a) * 73 + 8.5).toFixed(1)}" text-anchor="middle" font-size="24" font-weight="900" fill="${INK}">${h}</text>`; }
    const ha = t.h % 12 * 30 + (t.half ? 15 : 0), ma = t.half ? 180 : 0;
    s += `<g class="CK-short" style="transform:rotate(${ha}deg)"><path d="M-5.5 10 L-5.5 -22 L-12 -22 L0 -40 L12 -22 L5.5 -22 L5.5 10Z" fill="${SHORT}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></g>`;
    s += `<g class="CK-long" style="transform:rotate(${ma}deg)"><path d="M-3.6 14 L-3.6 -46 L-8.5 -46 L0 -62 L8.5 -46 L3.6 -46 L3.6 14Z" fill="${LONG}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
    return s + `<circle r="7.5" fill="#ffd23f" stroke="${INK}" stroke-width="3"/>`;
  }

  // tháp: awake 0..N = số ô cửa đã sáng, mắt mở dần
  function tower(t, awake) {
    const open = awake / N, eye = x => open >= 1
      ? `<path d="M${x - 11} 47 q11 -15 22 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="44" rx="11" ry="${(2 + open * 11).toFixed(1)}" fill="${open < .2 ? INK : '#fff'}" stroke="${INK}" stroke-width="4"/>${open < .2 ? '' : `<circle cx="${x}" cy="44" r="${(1.5 + open * 4.5).toFixed(1)}" fill="${INK}"/>`}`;
    let win = '';
    for (let i = 0; i < N; i++) { const L = i < N / 2, k = i % (N / 2), x = L ? 42 : 402, y = 128 + k * 68; win += `<path d="M${x} ${y + 40}v-24a18 18 0 0 1 36 0v24z" fill="${i < awake ? '#ffe36b' : '#4a3f7a'}" stroke="${INK}" stroke-width="4"/>${i < awake ? `<path d="M${x + 18} ${y - 2}v42M${x} ${y + 18}h36" stroke="${INK}" stroke-width="2.5"/>` : ''}`; }
    return `<svg class="CK-tower${awake >= N ? ' up' : ''}" viewBox="0 0 480 440">
<path d="M22 440V112h76v328zM382 440V112h76v328z" fill="#b79cf0" stroke="${INK}" stroke-width="6"/>
<path d="M12 116L60 62l48 54zM372 116l48-54 48 54z" fill="#ff9f6b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
<path d="M98 440V92h284v348z" fill="#d8c5ff" stroke="${INK}" stroke-width="6"/>
<path d="M82 96Q240 -78 398 96z" fill="#ff7f8f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
<path d="M240 9V-12" stroke="${INK}" stroke-width="6"/><circle cx="240" cy="-14" r="9" fill="#ffd23f" stroke="${INK}" stroke-width="4"/>
${eye(205)}${eye(275)}<path d="${open < .5 ? 'M230 68q10 7 20 0' : 'M224 63q16 21 32 0z'}" fill="${open < .5 ? 'none' : '#fff'}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="180" cy="66" r="9" fill="#ffb3c6"/><circle cx="300" cy="66" r="9" fill="#ffb3c6"/>
${win}<g transform="translate(240 262) scale(1.38)">${face(t)}</g>
${open < .5 ? `<g class="CK-zz" font-weight="900" fill="#fff" stroke="${INK}" stroke-width="1.5"><text x="330" y="34" font-size="34">z</text><text x="358" y="8" font-size="44">Z</text></g>` : ''}</svg>`;
  }
  const el = html => { const d = G.el('div', 'CK-wrap', html); return d; };

  const CSS = `
.CK-wrap{height:100%;display:flex;align-items:flex-end;justify-content:center}
.CK-tower{height:100%;max-height:470px;overflow:visible}
.CK-tower.up{animation:CK-hop .7s ease-in-out infinite alternate}
@keyframes CK-hop{to{transform:translateY(-16px)}}
.CK-zz{animation:CK-z 2s ease-in-out infinite}
@keyframes CK-z{50%{transform:translate(8px,-10px);opacity:.55}}
.CK-long,.CK-short{transition:transform .5s,filter .2s,opacity .3s}
.CK-dim{opacity:.2}
.CK-hot path{paint-order:stroke;stroke:#ffb800;stroke-width:6px;animation:CK-hot .55s ease-in-out infinite alternate}
@keyframes CK-hot{to{stroke-width:15px}}
.CK-n.hot{fill:#e23d4f;font-size:33px}
.CK-n.hotl{fill:#1f78d1;font-size:33px}
.K3-card.CK-pic{width:236px;height:236px;padding:0}
.CK-pic svg{width:206px;height:206px;overflow:visible}
.K3-card.CK-txt{min-width:236px;height:132px}
.CK-sign{background:#fffaf0;border:6px solid #2b2140;border-radius:36px;padding:16px 44px 22px;box-shadow:0 9px 0 #2b2140;text-align:center;font-size:76px;font-weight:900}
.CK-sign small{display:block;font-size:78px;line-height:1.1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ck3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2a6b"/><stop offset=".55" stop-color="#6a4fa8"/><stop offset="1" stop-color="#ff9e8a"/></linearGradient></defs>
<rect width="1280" height="800" fill="url(#ck3sky)"/>${stars(70, 420)}
<circle cx="175" cy="235" r="52" fill="#fff3c4"/><circle cx="198" cy="222" r="46" fill="#4a3d8c"/>
<path d="M0 560q180-90 360-20t380-30 540 40v250H0z" fill="#4b3c8f"/>
<path d="M0 640q240-70 520-10t760-20v190H0z" fill="#3f7d5a"/><path d="M0 720q300-50 640-10t640-10v100H0z" fill="#56a86b"/></svg>`;

  // ---------- sổ học: xem tháp đọc giờ (doc) và nghe giờ chọn đồng hồ (nghe), giờ đúng "3", giờ rưỡi "3r"
  const HE = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11], HS = [1, 2, 3, 4, 7, 8, 9, 10, 11];
  const qid = (kind, t) => `clock:${kind}-${t.h}${t.half ? 'r' : ''}`;
  const viT = t => `${t.h} giờ${t.half ? ' rưỡi' : ''}`;
  const any = a => a[Math.floor(Math.random() * a.length)];
  // thẻ ôn: đổi kiểu nhiễu giữa các lần để không đoán được bằng mẹo
  function cardWrong(t, pics) {
    const half = !!t.half, near = any([nx(t.h), pv(t.h)].filter(h => h !== 12 && !(h === 6 && (half || pics))));     // 12 giờ, 6 rưỡi: hai kim chồng nhau
    const sets = [
      [{ h: t.h, half: !half }, { h: near, half }],                                   // nhầm giờ đúng với giờ rưỡi, nhầm giờ bên cạnh
      [{ h: near, half }, { h: near, half: !half }],
      [{ h: t.h, half: !half }, { h: near, half: !half }],
    ];
    if (!pics) sets.push([{ h: half ? 6 : 12, half }, { h: near, half }]);            // đọc theo kim dài
    return any(sets);
  }
  const bare = (t, px) => `<svg viewBox="-108 -108 216 216" style="width:${px}px;height:${px}px;display:block">${face(t).replace(/ class="[^"]*"/g, '')}</svg>`;
  G.learn.bank('clock', {
    items: () => [['doc', 'Xem đồng hồ', 1], ['nghe', 'Nghe, chọn đồng hồ', 2]].flatMap(([k, name, lv]) =>
      [...HE.map(h => ({ h })), ...HS.map(h => ({ h, half: true }))].map(t => ({ id: qid(k, t), skill: 'toan.gio', label: `${name}: ${viT(t)}`, lv: lv + (t.half ? 1 : 0) }))),
    card: id => {
      const [, k, h, r] = id.match(/^clock:(\w+)-(\d+)(r?)$/), t = { h: +h, half: !!r }, long = t.half ? P.longH : P.longO;
      const doc = k === 'doc', all = [t, ...cardWrong(t, !doc)];
      return {
        ask: doc ? P.ask : [P.askPic, voice(t)],
        show: doc ? bare(t, 262) : `<div style="background:#fffaf0;border:6px solid ${INK};border-radius:36px;padding:14px 44px 20px;text-align:center;font-size:72px;font-weight:900;line-height:1.15;color:${INK};white-space:nowrap">🔔<br>${label(t)}</div>`,
        opts: all.map(x => ({ ok: x === t, say: doc ? [P.you, voice(x)] : [P.youClock, voice(x)], html: doc ? `<span style="font-size:38px;white-space:nowrap">${label(x)}</span>` : bare(x, 172) })),
        why: doc ? [long, shortAt(t), P.itIs, voice(t)] : [P.find, voice(t), long, shortAt(t)],
        brief: [long, shortAt(t)],
      };
    },
  });

  // làm nổi một kim trong svg; which: 'long' | 'short' | null
  function spot(svg, which, t) {
    if (!svg) return;
    const L = svg.querySelector('.CK-long'), S = svg.querySelector('.CK-short');
    L.classList.toggle('CK-hot', which === 'long'); S.classList.toggle('CK-hot', which === 'short');
    L.classList.toggle('CK-dim', which === 'short'); S.classList.toggle('CK-dim', which === 'long');
    svg.querySelectorAll('.CK-n').forEach(n => {
      const k = +n.dataset.n;
      n.classList.toggle('hotl', which === 'long' && k === (t.half ? 6 : 12));
      n.classList.toggle('hot', which === 'short' && (k === t.h || (!!t.half && k === nx(t.h))));
    });
  }

  function rounds(c) {
    // chọn giờ ngẫu nhiên, không lặp; tránh 12 và 6 ở các câu đầu vì hai kim dễ chồng nhau
    const easy = G.shuffle([...HE]), hs = G.shuffle([...HS]);
    const T = [{ h: easy[0] }, { h: easy[1] }, { h: easy[2] },
      { h: hs[0], half: true }, { h: easy[3] }, { h: hs[1], half: true },
      { h: easy[4] }, { h: hs[2], half: true }];
    let awake = 0;

    // nhiễu theo lỗi bé hay mắc: nhầm giờ bên cạnh, nhầm giờ đúng với giờ rưỡi
    function distract(t, i) {
      if (t.half) return [{ h: nx(t.h), half: true }, { h: t.h }];
      if (i < 3) return [{ h: 12 }, { h: G.shuffle([nx(t.h), pv(t.h)]).find(h => h !== 12) }];
      return [{ h: t.h, half: true }, { h: G.shuffle([nx(t.h), pv(t.h)])[0] }];
    }

    async function teachHands(svg, t, full) {
      spot(svg, 'long', t); await c.say(t.half ? P.longH : P.longO); await c.nap(200);
      if (full) await c.say(P.look);
      spot(svg, 'short', t); await c.say(shortAt(t)); await c.nap(200);
      spot(svg, null, t);
    }

    const read = (t, i) => async () => {
      const w = el(tower(t, awake)), svg = w.firstChild;
      const ok = await c.choice({
        id: qid('doc', t), scene: w, reask: P.again,
        options: [t, ...distract(t, i)].map(x => ({ t: x, ok: x === t, cls: 'CK-txt', html: label(x) })),
        ask: async replay => {
          if (!replay && i === 0) { await c.say(P.teach); }
          if (!replay && i === 3) { spot(svg, 'long', t); await c.say(P.teachHalf); spot(svg, null, t); }
          await c.say(P.ask);
        },
        explain: async o => { await c.say([P.you, voice(o.t)]); await teachHands(svg, t, true); },
        brief: async () => { await teachHands(svg, t, false); await c.say([P.itIs, voice(t)]); },
        after: async () => { awake++; w.innerHTML = tower(t, awake); G.sfx('star'); await c.say(voice(t)); },
      });
      return ok;
    };

    const find = (t, i) => async () => {
      const sign = G.el('div', 'CK-sign', `🔔<small>${label(t)}</small>`);
      return c.choice({
        id: qid('nghe', t), scene: sign, reask: P.again,
        options: [t, ...distract(t, i)].map(x => ({ t: x, ok: x === t, cls: 'CK-pic', html: `<svg viewBox="-108 -108 216 216">${face(x)}</svg>` })),
        ask: async replay => { if (!replay) await c.say(P.askPic); await c.say(voice(t)); await c.nap(250); await c.say(voice(t)); },
        explain: async (o, card) => {
          await c.say([P.youClock, voice(o.t)]);
          await teachHands(card.querySelector('svg'), o.t, false);
          await c.say([P.find, voice(t)]);
          await c.say(t.half ? P.longH : P.longO);
        },
        brief: async (o, card) => { await c.say([P.find, voice(t)]); await c.say([t.half ? P.longH : P.longO, shortAt(t)]); },
        after: async () => { awake++; await c.say(voice(t)); },
      });
    };
    return T.map((t, i) => i < 6 ? read(t, i) : find(t, i));
  }

  G.K3.lesson({
    id: 'clock', title: 'Tháp Đồng Hồ', icon: '🕰️', css: CSS, bg: BG,
    hello: (h, s) => [`Chào ${h}! Tháp đồng hồ đang ngủ.`, `${h} đọc đúng giờ để giúp ${s} gọi tháp dậy nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...allT().map(voice), ...allT().map(shortAt)],
    cover: () => el(tower({ h: 10 }, 0)),
    finale: () => el(tower({ h: 7 }, N)),
    rounds,
  });
})();


// ===== Bài "Một Ngày Của Bum" (id: day, Chương 3) — sáng, chiều, tối; bảy ngày trong tuần; First, Next, Last =====
// Cần lessons3_0kit.js nạp trước.
(function () {
  const { EN, card, pic } = G.K3;
  const K = '#2b2140';
  const PART = {
    morning: { en: 'morning', vi: 'Buổi sáng, Mặt Trời vừa mọc. Mình thức dậy và đi học.', x: 16, y: 60 },
    afternoon: { en: 'afternoon', vi: 'Buổi chiều, sau bữa trưa. Tan học rồi mình về nhà.', x: 50, y: 24 },
    evening: { en: 'evening', vi: 'Buổi tối, trời tối và có Mặt Trăng. Mình ăn tối rồi đi ngủ.', x: 84, y: 60 },
  };
  const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`;
  const PA = {
    morning: `<rect x="1" y="1" width="98" height="98" rx="16" fill="#ffd9b0"/>${sun(50, 62, 22)}<path d="M50 30v-12M24 40l-9-9M76 40l9-9" stroke="#ffb300" stroke-width="6" stroke-linecap="round"/><path d="M1 64q48-14 98 0v20a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#7ed06a" stroke="${K}" stroke-width="3"/>`,
    afternoon: `<rect x="1" y="1" width="98" height="98" rx="16" fill="#8fd8ff"/>${sun(66, 30, 17)}<ellipse cx="30" cy="34" rx="18" ry="9" fill="#fff"/><path d="M1 66q48-14 98 0v18a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#7ed06a" stroke="${K}" stroke-width="3"/><path d="M26 66V48l14-12 14 12v18z" fill="#ff9f6b" stroke="${K}" stroke-width="3"/>`,
    evening: `<rect x="1" y="1" width="98" height="98" rx="16" fill="#34306e"/><path d="M64 14a22 22 0 1 0 18 34 18 18 0 0 1-18-34z" fill="#fff3c4" stroke="${K}" stroke-width="3"/><circle cx="24" cy="22" r="3" fill="#fff"/><circle cx="38" cy="42" r="2.5" fill="#fff"/><path d="M1 72q48-14 98 0v12a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#3f7d5a" stroke="${K}" stroke-width="3"/>`,
  };
  // [hình, câu đọc, khoá trong sổ học]
  const ACT = {
    morning: [['⏰', 'Bum vừa ngủ dậy.', 'day'], ['🎒', 'Bum đeo cặp tới trường.', 'truong'], ['🥣', 'Bum ăn sáng.', 'ansang']],
    afternoon: [['🏠', 'Tan học, Bum về nhà.', 've'], ['⚽', 'Sau giờ học, Bum đá bóng.', 'bong']],
    evening: [['🛏️', 'Bum lên giường đi ngủ.', 'ngu'], ['📖', 'Bum nghe kể chuyện trước khi ngủ.', 'truyen'], ['🍲', 'Bum ăn tối.', 'antoi']],
  };
  const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const VD = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
  const COL = ['#ff7f8f', '#ffae4d', '#ffe04d', '#7ed957', '#5cc8ff', '#8f9bff', '#d58cff'];
  const ORD = [
    { id: 'wash', name: 'Rửa tay', pick: 'Bean rửa tay. Con chọn hàng xếp đúng thứ tự nhé.', ask: 'Bean rửa tay. Con xếp ba việc theo thứ tự nhé.', it: [
      { a: `<path d="M20 18h40v14H46v12H34V32H20z" fill="#c3cede" stroke="${K}" stroke-width="3.5"/><path d="M40 48v12M34 50v8M46 50v8" stroke="#3fa9f5" stroke-width="4" stroke-linecap="round"/><path d="M14 74q26-20 60 0l-8 20H22z" fill="#ffcfa3" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><rect x="66" y="44" width="26" height="18" rx="6" fill="#ff9fc0" stroke="${K}" stroke-width="3.5"/>`, t: 'lấy xà phòng', s: 'Làm ướt tay và lấy xà phòng.' },
      { a: `<path d="M8 60q20-26 46-14l24 12-16 24q-30 12-54-22z" fill="#ffcfa3" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M92 46Q66 30 44 48" stroke="${K}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M92 46Q66 30 44 48" stroke="#ffdcb8" stroke-width="10" stroke-linecap="round" fill="none"/><g fill="#fff" stroke="#7fc6f0" stroke-width="3"><circle cx="26" cy="36" r="10"/><circle cx="46" cy="24" r="13"/><circle cx="68" cy="26" r="9"/><circle cx="74" cy="76" r="9"/></g>`, t: 'chà tay', s: 'Chà hai tay thật kỹ.' },
      { a: `<path d="M20 8h40v14H46v10H34V22H20z" fill="#c3cede" stroke="${K}" stroke-width="3.5"/><path d="M40 34v26M32 36v22M48 36v22" stroke="#3fa9f5" stroke-width="5" stroke-linecap="round"/><path d="M12 72q28-22 64 0l-8 20H20z" fill="#ffcfa3" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M84 40v16M76 48h16M88 72v10M83 77h10" stroke="#ffb800" stroke-width="4" stroke-linecap="round"/>`, t: 'xả nước', s: 'Xả nước cho sạch.' }],
      bad: ['Phải có xà phòng trước, rồi mới chà và xả nước.', 'Nếu xả nước trước khi chà, xà phòng trôi hết mà tay vẫn còn bẩn.'] },
    { id: 'shoe', name: 'Đi giày ra sân', pick: 'Bum chuẩn bị ra ngoài chơi. Con chọn hàng xếp đúng thứ tự nhé.', ask: 'Bum chuẩn bị ra ngoài chơi. Con xếp ba việc theo thứ tự nhé.', it: [
      { a: '🧦', t: 'mang tất', s: 'Mang tất vào chân.' }, { a: '👟', t: 'mang giày', s: 'Mang giày vào.' }, { a: '🛝', t: 'ra sân chơi', s: 'Ra sân chơi.' }],
      bad: ['Tất ở bên trong giày, nên phải mang tất trước.', 'Chưa mang giày mà ra sân thì tất sẽ bẩn và chân sẽ đau.'] },
  ];
  // cầu trượt tự vẽ (emoji 🛝 còn mới, tablet cũ có thể thiếu)
  ORD[1].it[2].a = `<path d="M26 92V26M42 92V26M26 40h16M26 56h16M26 72h16" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M42 26q12 0 18 24t34 36" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M42 26q12 0 18 24t34 36" stroke="#ff7f8f" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="34" cy="14" r="9" fill="#ffcfa3" stroke="${K}" stroke-width="3"/>`;
  const FNL = ['First', 'Next', 'Last'];

  const P = {
    when: 'Đó là buổi nào trong ngày?', you: 'Con chọn', watch: 'Mình xem Mặt Trời đi nhé.',
    today: 'Hôm nay là', tomorrow: 'Vậy ngày mai là thứ mấy?', yest: 'Vậy hôm qua là thứ mấy?', miss: 'Đoàn tàu bị thiếu một toa. Đó là ngày nào?',
    train: 'Mình đọc cả đoàn tàu nhé.', next: 'Ngày mai là toa ngay phía sau hôm nay.', prev: 'Hôm qua là toa ngay phía trước hôm nay.',
    fnl: 'Đầu tiên, tiếp theo, rồi cuối cùng.', need: 'Bây giờ mình cần tìm việc', done: 'Đúng thứ tự rồi.',
    before: 'Toa ngay phía trước nó là', head: 'Đây là toa đầu tiên của tuần.', so: 'Vậy đáp án là',      // cho thẻ ôn
    end: 'Một ngày thật vui! Con xếp ngày giờ giỏi lắm!',
  };
  const CSS = `
.DY-act{flex-direction:column;gap:4px;font-size:44px;padding:18px 48px}
.DY-act .K3-p{width:190px;height:190px}
.DY-arc{position:relative;width:760px;height:380px;border:6px solid ${K};border-radius:36px;overflow:hidden;background:#8fd8ff}
.DY-arc svg{position:absolute;inset:0;width:100%;height:100%}
.day3 .K3-card.pic{width:226px;height:216px}
.DY-train{display:flex;align-items:flex-end;gap:7px;margin-left:-40px}
.DY-car{width:101px;height:116px;border:5px solid ${K};border-radius:16px 16px 8px 8px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900;position:relative;transition:transform .25s}
.DY-car::before,.DY-car::after{content:'';position:absolute;bottom:-20px;width:24px;height:24px;border-radius:50%;background:#fffaf0;border:5px solid ${K}}
.DY-car::before{left:8px}.DY-car::after{right:8px}
.DY-car.q{background:#fff!important;border-style:dashed;font-size:64px;color:#e23d4f}
.DY-car.today{outline:7px solid #fff;outline-offset:3px}
.DY-car.today b::after{content:'hôm nay';position:absolute;left:-14px;right:-14px;top:-50px;font-size:22px;background:#fffaf0;border:4px solid ${K};border-radius:14px;text-align:center}
.DY-car.K3-lit{transform:translateY(-22px) scale(1.12);z-index:3}
.DY-car.hid{background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.62) 0 9px,transparent 9px 18px)!important}
.DY-eng{width:92px;height:140px}
.DY-eng svg{width:100%;height:100%;overflow:visible}
.K3-card.DY-day{min-width:230px;font-size:38px;height:130px}
.K3-card.DY-step{width:230px;min-width:0;height:206px;font-size:25px;gap:2px;padding:4px}
.DY-step .K3-p,.K3-slot .K3-p{width:128px;height:128px}
.K3-slot span{color:#fff;text-shadow:0 2px 0 ${K},0 0 6px ${K};font-size:34px}
.K3-slot i{flex-direction:column;font-size:21px;text-align:center}.K3-slot i span{color:${K};text-shadow:none;font-size:21px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#79c9f2"/><circle cx="1010" cy="90" r="0"/>
<g fill="#fff" opacity=".85"><ellipse cx="190" cy="200" rx="90" ry="34"/><ellipse cx="240" cy="176" rx="50" ry="34"/><ellipse cx="1090" cy="380" rx="80" ry="28"/></g>
<path d="M0 520q220-90 460-30t420-20 400-10v340H0z" fill="#8fdc7a"/><path d="M0 620q340-60 700-14t580-20v214H0z" fill="#5fbf5a"/>
<g stroke="${K}" stroke-width="5"><path d="M60 500V390l62-56 62 56v110z" fill="#ffe2b0"/><path d="M46 396l76-70 76 70z" fill="#ff7f8f" stroke-linejoin="round"/><path d="M106 500v-56h32v56z" fill="#8a5a3c"/></g></svg>`;

  const ENG = `<svg viewBox="0 0 92 140" style="width:100%;height:100%;overflow:visible"><path d="M14 112V54h26V26h44v86z" fill="#e23d4f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M50 38h22v24H50z" fill="#cdefff" stroke="${K}" stroke-width="4"/><path d="M20 54V32h12v22" fill="#ffd23f" stroke="${K}" stroke-width="4"/><circle cx="26" cy="118" r="14" fill="#fffaf0" stroke="${K}" stroke-width="5"/><circle cx="66" cy="118" r="14" fill="#fffaf0" stroke="${K}" stroke-width="5"/></svg>`;
  // kind: 'next' ngày mai | 'miss' toa thiếu | 'prev' hôm qua
  const ansOf = (kind, t) => kind === 'next' ? t + 1 : kind === 'prev' ? t - 1 : t;
  // Hai ngày nhiễu. Toa của chúng được kéo rèm, để đáp án không phải là tên duy nhất vắng mặt trên tàu.
  // Toa thiếu: chừa lại một toa sát bên (toa trước, hoặc thứ Ba khi thiếu thứ Hai) cho bé dựa vào.
  function dayWrong(kind, t) {
    const ans = ansOf(kind, t), keep = kind === 'miss' ? (ans ? ans - 1 : 1) : t;
    const near = G.shuffle(D.map((_, i) => i).filter(i => i !== ans && i !== keep));
    const out = [kind === 'next' && t > 0 ? t - 1 : kind === 'prev' && t < 6 ? t + 1 : near[0]];
    for (const x of near) if (out.length < 2 && !out.includes(x)) out.push(x);
    return out;
  }

  // ---------- sổ học: 8 việc theo buổi, 18 câu thứ trong tuần, 2 câu xếp thứ tự
  const DK = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], KIND = { next: 'mai', prev: 'qua', miss: 'thieu' };
  const qAct = x => 'day:buoi-' + x[2], qDay = (kind, t) => `day:${KIND[kind]}-${DK[t]}`, qOrd = o => 'day:thutu-' + o.id;
  const short = t => { const s = t.replace('Bum ', '').replace(/\.$/, ''); return s[0].toUpperCase() + s.slice(1); };
  const T6 = [0, 1, 2, 3, 4, 5];
  const svg = (a, px) => `<span style="display:block;width:${px}px;height:${px}px">${pic(a).replace('<svg ', '<svg style="width:100%;height:100%;overflow:visible" ')}</span>`;
  const col = (px, inner) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:${px}px;font-weight:900;line-height:1.2;color:${K};white-space:nowrap">${inner}</div>`;
  function trainCard(kind, t, hid) {
    const ans = ansOf(kind, t), wheel = x => `<i style="position:absolute;bottom:-20px;${x}:8px;width:24px;height:24px;box-sizing:border-box;border-radius:50%;background:#fffaf0;border:5px solid ${K}"></i>`;
    return `<div style="display:flex;align-items:flex-end;gap:6px;padding:50px 0 22px"><div style="width:80px;height:122px">${ENG}</div>` + D.map((d, i) => {
      const q = i === ans, now = kind !== 'miss' && i === t;
      return `<div style="position:relative;box-sizing:border-box;width:98px;height:112px;border:5px ${q ? 'dashed' : 'solid'} ${K};border-radius:16px 16px 8px 8px;display:flex;align-items:center;justify-content:center;font-size:${q ? 62 : 16}px;font-weight:900;color:${q ? '#e23d4f' : K};background:${q ? '#fff' : hid.includes(i) ? `repeating-linear-gradient(90deg,rgba(255,255,255,.62) 0 9px,transparent 9px 18px),${COL[i]}` : COL[i]}${now ? ';outline:6px solid #fff' : ''}">${q ? '?' : hid.includes(i) ? '' : d}${wheel('left')}${wheel('right')}${now ? `<span style="position:absolute;left:-10px;right:-10px;top:-50px;font-size:21px;line-height:1.35;background:#fffaf0;border:4px solid ${K};border-radius:14px;text-align:center">hôm nay</span>` : ''}</div>`;
    }).join('') + '</div>';
  }
  G.learn.bank('day', {
    items: () => [
      ...Object.keys(PART).flatMap(k => ACT[k].map(x => ({ id: qAct(x), skill: 'en.ngay', label: `${short(x[1])}: ${k}`, lv: 1 }))),
      ...T6.map(t => ({ id: qDay('miss', t), skill: 'en.ngay', label: `Toa tàu còn thiếu: ${D[t]}`, lv: 2 })),
      ...T6.map(t => ({ id: qDay('next', t), skill: 'en.ngay', label: `Hôm nay ${D[t]}, ngày mai?`, lv: 2 })),
      ...T6.map(t => ({ id: qDay('prev', t + 1), skill: 'en.ngay', label: `Hôm nay ${D[t + 1]}, hôm qua?`, lv: 3 })),
      ...ORD.map(o => ({ id: qOrd(o), skill: 'en.ngay', label: `${o.name}: First, Next, Last`, lv: 2 })),
    ],
    card: id => {
      const [a, b] = id.split(':')[1].split('-');
      if (a === 'buoi') {
        const k = Object.keys(PART).find(p => ACT[p].some(x => x[2] === b)), x = ACT[k].find(y => y[2] === b);
        return {
          ask: [x[1], P.when],
          show: col(42, svg(x[0], 170) + `<span>${x[1]}</span>`),
          opts: Object.keys(PART).map(p => ({ ok: p === k, say: [P.you, EN(PART[p].en)], html: col(31, svg(PA[p], 130) + `<span>${p}</span>`) })),
          why: [x[1], PART[k].vi, EN('in the ' + k)], brief: [PART[k].vi, EN(PART[k].en)],
        };
      }
      if (a === 'thutu') {
        const o = ORD.find(y => y.id === b), rows = [[0, 1, 2], ...G.shuffle([[1, 0, 2], [0, 2, 1], [2, 1, 0], [1, 2, 0], [2, 0, 1]]).slice(0, 2)];
        return {
          ask: [o.pick, ...FNL.map(EN)],
          show: `<div style="display:flex;gap:18px">${FNL.map((f, i) => `<div style="width:170px;padding:16px 0;border:6px dashed ${K};border-radius:28px;background:#fffaf0;color:${K};text-align:center;font-size:44px;font-weight:900;line-height:1.3">${f}<br>${i + 1}</div>`).join('')}</div>`,
          opts: rows.map((r, i) => ({ ok: !i, html: `<div style="display:flex;align-items:center;gap:3px">${r.map(j => svg(o.it[j].a, 58)).join(`<svg viewBox="0 0 12 20" style="width:8px;height:14px;flex:none"><path d="M2 2l8 8-8 8" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}</div>` })),
          why: o.bad, brief: o.it.map(x => x.s),
        };
      }
      const kind = Object.keys(KIND).find(n => KIND[n] === a), t = DK.indexOf(b), ans = ansOf(kind, t), wrong = dayWrong(kind, t);
      return {
        ask: kind === 'miss' ? P.miss : [P.today, EN(D[t]), kind === 'next' ? P.tomorrow : P.yest],
        show: trainCard(kind, t, wrong),
        opts: [ans, ...wrong].map(i => ({ ok: i === ans, say: [P.you, EN(D[i])], html: `<span style="font-size:36px">${D[i]}</span>` })),
        why: [...(kind === 'next' ? [P.next] : kind === 'prev' ? [P.prev] : ans ? [P.before, EN(D[ans - 1])] : [P.head]), P.so, EN(D[ans])],
        brief: [P.so, EN(D[ans]), `Đó là ${VD[ans]}.`],
      };
    },
  });

  const div = (cls, html) => G.el('div', cls, html || '');
  const arc = () => div('DY-arc', `<svg viewBox="0 0 760 380"><rect class="n" width="760" height="380" fill="#2c2966" opacity="0" style="transition:opacity .8s"/><g style="transition:transform 1s ease-in-out;transform:translate(110px,240px)" class="s"><circle r="46" fill="#ffd23f" stroke="${K}" stroke-width="6"/></g><path class="m" d="M650 90a50 50 0 1 0 40 78 42 42 0 0 1-40-78z" fill="#fff3c4" stroke="${K}" stroke-width="5" opacity="0" style="transition:opacity .8s"/><path d="M0 290q380-60 760 0v90H0z" fill="#7ed06a" stroke="${K}" stroke-width="6"/></svg>`);

  function rounds(c) {
    const pick = k => ({ k, x: G.shuffle(ACT[k])[0] });
    const acts = G.shuffle(['morning', 'afternoon', 'evening'].map(pick));

    const actQ = a => () => {
      const mk = () => `<div class="K3-panel DY-act"><span class="K3-p">${pic(a.x[0])}</span><span>${a.x[1]}</span></div>`;
      const s = div('', mk());
      const showDay = async only => {
        const A = arc(); s.innerHTML = ''; s.appendChild(A);
        const S = A.querySelector('.s'), pos = { morning: 'translate(110px,240px)', afternoon: 'translate(440px,84px)', evening: 'translate(700px,430px)' };
        for (const k of only ? [a.k] : Object.keys(PART)) {
          S.style.transform = pos[k]; A.querySelector('.n').style.opacity = k === 'evening' ? .88 : 0; A.querySelector('.m').style.opacity = k === 'evening' ? 1 : 0;
          await c.nap(700); await c.say(EN(PART[k].en)); await c.say(PART[k].vi); await c.nap(200);
        }
        s.innerHTML = mk();
      };
      return c.choice({
        id: qAct(a.x), scene: s,
        options: Object.keys(PART).map(k => ({ k, ok: k === a.k, cls: 'pic', html: card(PA[k], k) })),
        ask: async () => { await c.say([a.x[1], P.when]); },
        explain: async o => { await c.say([P.you, EN(PART[o.k].en)]); await c.say(P.watch); await showDay(false); await c.say(a.x[1]); },
        brief: () => showDay(true),
        after: async () => { await c.say(EN('in the ' + a.k)); },
      });
    };

    const base = G.shuffle([0, 1, 2, 3, 4, 5]);
    const dayQ = (kind, t) => () => {
      const ans = ansOf(kind, t), other = dayWrong(kind, t);
      const s = div('DY-train', `<div class="DY-eng">${ENG}</div>`
        + D.map((d, i) => `<div class="DY-car${i === ans ? ' q' : ''}${kind !== 'miss' && i === t ? ' today' : ''}${other.includes(i) ? ' hid' : ''}" style="background:${COL[i]}"><b>${i === ans ? '?' : other.includes(i) ? '' : d}</b></div>`).join(''));
      const cars = [...s.querySelectorAll('.DY-car')];
      const run = async (from, to) => { for (let i = from; i <= to; i++) { cars[i].classList.add('K3-lit'); if (i === ans) { cars[i].firstChild.textContent = D[i]; cars[i].style.fontSize = '17px'; } if (other.includes(i)) cars[i].firstChild.textContent = D[i]; await c.say(EN(D[i])); await c.nap(120); cars[i].classList.remove('K3-lit'); if (other.includes(i)) cars[i].firstChild.textContent = ''; } if (cars[ans]) { cars[ans].firstChild.textContent = '?'; cars[ans].style.fontSize = ''; } };
      return c.choice({
        id: qDay(kind, t), scene: s,
        options: [ans, ...other].map(i => ({ i, ok: i === ans, cls: 'DY-day', html: D[i] })),
        ask: async () => { if (kind === 'miss') await c.say(P.miss); else { cars[t].classList.add('K3-lit'); await c.say([P.today, EN(D[t])]); cars[t].classList.remove('K3-lit'); await c.say(kind === 'next' ? P.tomorrow : P.yest); } },
        explain: async o => { await c.say([P.you, EN(D[o.i])]); await c.say(P.train); await run(0, 6); if (kind !== 'miss') await c.say(kind === 'next' ? P.next : P.prev); },
        brief: () => run(Math.max(0, ans - 1), Math.min(6, ans + 1)),
        after: async () => { cars[ans].classList.remove('q'); cars[ans].firstChild.textContent = D[ans]; for (const i of other) { cars[i].classList.remove('hid'); cars[i].firstChild.textContent = D[i]; } cars[ans].classList.add('K3-lit'); await c.say(EN(D[ans])); await c.say(`Đó là ${VD[ans]}.`); },
      });
    };

    const ordQ = o => () => c.order({
      id: qOrd(o), slots: FNL, slotSize: [196, 172],
      items: o.it.map((x, i) => ({ x, pos: i, cls: 'DY-step', html: card(x.a, x.t) })),
      ask: async replay => { await c.say(o.ask); if (!replay) await c.say(P.fnl); },
      explain: async (it, pos, api) => {
        await c.say([P.you, it.x.s]); await c.say(o.bad[Math.min(pos, 1)]);
        api.slots[pos].classList.add('lit'); await c.say([P.need, EN(FNL[pos])]); api.slots[pos].classList.remove('lit');
      },
      brief: async (it, pos, api) => { api.slots[pos].classList.add('lit'); await c.say(EN(FNL[pos])); await c.say(o.it[pos].s); api.slots[pos].classList.remove('lit'); },
      placed: async (it, pos) => { await c.say(EN(FNL[pos])); await c.say(it.x.s); },
      after: async () => { await c.say(P.done); },
    });
    return [...acts.map(actQ), dayQ('next', base[0]), dayQ('miss', base[1]), dayQ('prev', base[2] + 1), ...ORD.map(ordQ)];
  }

  G.K3.lesson({
    id: 'day', title: 'Một Ngày Của Bum', icon: '🚂', css: CSS, bg: BG,
    hello: (h, s) => [`Chào ${h}! Mình cùng đi một ngày với đoàn tàu nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...Object.keys(PART).flatMap(k => [EN(k), EN('in the ' + k), PART[k].vi, ...ACT[k].map(x => x[1])]),
      ...D.map(EN), ...VD.map(v => `Đó là ${v}.`), ...FNL.map(EN), ...ORD.flatMap(o => [o.ask, o.pick, ...o.bad, ...o.it.map(x => x.s)])],
    rounds,
  });
})();


// ===== Bài "Trạm Trái Đất" (id: earth, Chương 3) — Sun, Earth, Moon; đất và nước; Mặt Trời giúp gì =====
// Cần lessons3_0kit.js nạp trước. Bé đứng ở trạm quan sát, nhìn Trái Đất qua ô cửa tròn.
(function () {
  const { EN, pic, card, stars } = G.K3;
  const K = '#2b2140';
  const rays = (x, y, r, R) => Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<line x1="${(x + Math.cos(a) * r).toFixed(1)}" y1="${(y + Math.sin(a) * r).toFixed(1)}" x2="${(x + Math.cos(a) * R).toFixed(1)}" y2="${(y + Math.sin(a) * R).toFixed(1)}" stroke="#ffb300" stroke-width="6" stroke-linecap="round"/>`; }).join('');
  const SUN = `${rays(50, 50, 38, 47)}<circle cx="50" cy="50" r="31" fill="#ffd23f" stroke="${K}" stroke-width="4"/>`;
  const EARTH = `<circle cx="50" cy="50" r="42" fill="#3fa9f5" stroke="${K}" stroke-width="4"/><path d="M22 34q10-16 26-14 6 8-2 14 4 10-8 12-10-4-16-12zM56 50q14-6 24 4 2 14-12 24-12-6-10-16zM30 62q10 0 12 10-6 8-14 2z" fill="#63c755" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const MOON = `<circle cx="50" cy="50" r="40" fill="#e9e6da" stroke="${K}" stroke-width="4"/><circle cx="36" cy="38" r="9" fill="#cbc6b4"/><circle cx="63" cy="58" r="12" fill="#cbc6b4"/><circle cx="60" cy="28" r="5" fill="#cbc6b4"/><circle cx="36" cy="68" r="6" fill="#cbc6b4"/>`;
  const SKY = [
    { id: 'sun', art: SUN, en: 'the Sun', why: 'Mặt Trời màu vàng, toả sáng và rất nóng.' },
    { id: 'earth', art: EARTH, en: 'the Earth', why: 'Trái Đất có nước màu xanh dương và đất màu xanh lá. Mình sống ở đây.' },
    { id: 'moon', art: MOON, en: 'the Moon', why: 'Mặt Trăng màu xám trắng, có nhiều hố tròn.' },
  ];

  // cảnh trong ô cửa tròn, khung 400x400
  const PLACES = [
    { id: 'sea', en: 'the sea', water: true, why: 'Biển đầy nước. Thuyền chạy được trên nước.',
      art: `<rect width="400" height="400" fill="#bfe9ff"/><rect y="170" width="400" height="230" fill="#2f8fdc"/><path d="M0 200q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0M0 270q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0M0 340q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#9ad6ff" stroke-width="8" fill="none"/>` },
    { id: 'lake', en: 'a lake', water: true, why: 'Hồ là chỗ trũng chứa đầy nước. Thuyền chạy được trên nước.',
      art: `<rect width="400" height="400" fill="#bfe9ff"/><path d="M0 190q100-70 200-20t200-10v240H0z" fill="#7ed06a"/><ellipse cx="200" cy="282" rx="150" ry="66" fill="#3fa9f5" stroke="#2f7fc0" stroke-width="6"/><path d="M110 270q20-12 40 0t40 0M200 306q20-12 40 0t40 0" stroke="#bfe9ff" stroke-width="7" fill="none"/><path d="M50 210l22-60 22 60zM330 196l20-54 20 54z" fill="#2f8f3a"/>` },
    { id: 'mountain', en: 'a mountain', water: false, why: 'Núi là đất đá cao. Mình đi bộ được trên đất.',
      art: `<rect width="400" height="400" fill="#bfe9ff"/><path d="M20 330L160 90l70 110 50-60 110 190z" fill="#8c7a6b" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M160 90l-42 72 26-10 18 20 20-22 20 14z" fill="#fff"/><path d="M0 320h400v80H0z" fill="#7ed06a"/>` },
    { id: 'desert', en: 'a desert', water: false, why: 'Sa mạc toàn cát khô, rất ít nước. Mình đi bộ được trên cát.',
      art: `<rect width="400" height="400" fill="#ffe9b8"/><path d="M0 250q100-70 210-10t190-20v180H0z" fill="#f2c063"/><path d="M0 320q130-50 260-6t140-14v100H0z" fill="#e0a548"/><path d="M296 262v-86m0 46h-26v-30m26 48h26v-36" stroke="#3f9a4a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { id: 'river', en: 'a river', water: true, why: 'Sông là dòng nước chảy dài. Thuyền chạy được trên nước.',
      art: `<rect width="400" height="400" fill="#bfe9ff"/><path d="M0 150h400v250H0z" fill="#7ed06a"/><path d="M190 150q-60 60 20 110t-60 140h170q40-90-40-140t-50-110z" fill="#3fa9f5" stroke="#2f7fc0" stroke-width="6"/>` },
    { id: 'forest', en: 'a forest', water: false, why: 'Rừng mọc trên đất. Mình đi bộ được trên đất.',
      art: `<rect width="400" height="400" fill="#bfe9ff"/><path d="M0 250h400v150H0z" fill="#8b6a45"/>${[60, 150, 250, 340].map((x, i) => `<path d="M${x - 8} 290v-50h16v50z" fill="#6b4a2f"/><path d="M${x - 50} 250L${x} ${110 + i % 2 * 30}l50 ${140 - i % 2 * 30}z" fill="#2f8f3a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('')}` },
  ];
  const LAND = `<path d="M8 40q42-22 84 0v44q-42 12-84 0z" fill="#a9764a" stroke="${K}" stroke-width="4"/><path d="M8 40q42-22 84 0-20 14-42 8T8 40z" fill="#7ed06a" stroke="${K}" stroke-width="4"/>`;
  const WATER = `<path d="M50 8q34 40 34 58a34 30 0 0 1-68 0q0-18 34-58z" fill="#3fa9f5" stroke="${K}" stroke-width="4"/><path d="M34 62q2 16 16 18" stroke="#d6efff" stroke-width="6" fill="none" stroke-linecap="round"/>`;

  // kem: m = 0 còn nguyên, 1 đã tan
  const cone = m => `<path d="M34 50h32L50 96z" fill="#e8a653" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>${m
    ? `<path d="M30 50q4-14 20-13t20 13q3 10-3 18-5 0-5-8-4 16-10 14-3-4-3-14-8 14-13 4z" fill="#ff9fc0" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="50" cy="97" rx="26" ry="4.5" fill="#ff9fc0"/>`
    : `<circle cx="50" cy="32" r="21" fill="#ff9fc0" stroke="${K}" stroke-width="3.5"/><circle cx="43" cy="25" r="4" fill="#fff"/>`}`;
  const tree = `<path d="M44 96V50h12v46z" fill="#8b5a35" stroke="${K}" stroke-width="3"/><circle cx="50" cy="32" r="29" fill="#4fbf4a" stroke="${K}" stroke-width="3.5"/>`;
  const g = (a, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${a}</g>`;
  const inSun = m => `<rect x="1" y="1" width="98" height="98" rx="16" fill="#fff2b0"/>${g(SUN, 4, 2, .4)}${g(cone(m), 34, 34, .64)}`;
  const inShade = m => `<rect x="1" y="1" width="98" height="98" rx="16" fill="#b9d8c4"/>${g(tree, -4, 2, .96)}${g(cone(m), 44, 42, .56)}`;
  const plant = ok => ok
    ? `<path d="M50 74V28" stroke="#3f9a4a" stroke-width="6"/><path d="M50 56q-26 2-28-20 24-2 28 20zM50 46q26 0 28-22-26 0-28 22z" fill="#63c755" stroke="${K}" stroke-width="3"/><circle cx="50" cy="22" r="11" fill="#ffd23f" stroke="${K}" stroke-width="3"/><path d="M28 72h44l-6 25H34z" fill="#e2784a" stroke="${K}" stroke-width="3.5"/>`
    : `<path d="M50 74q0-24 16-30" stroke="#b2a553" stroke-width="5" fill="none"/><path d="M66 44q14 0 14 18-14 0-14-18zM56 54q-16 0-18 14 16 2 18-14z" fill="#d8c65e" stroke="${K}" stroke-width="3"/><path d="M28 72h44l-6 25H34z" fill="#e2784a" stroke="${K}" stroke-width="3.5"/>`;
  const plantSun = `<rect x="1" y="1" width="98" height="98" rx="16" fill="#fff2b0"/>${g(SUN, 0, 0, .36)}${g(plant(true), 24, 24, .74)}`;
  const plantBox = seen => `<rect x="1" y="1" width="98" height="98" rx="16" fill="#8f86a8"/><path d="M12 28h76v64H12z" fill="${seen ? '#4a4260' : '#c89058'}" stroke="${K}" stroke-width="4"/>${seen ? g(plant(false), 20, 30, .6) : `<path d="M12 28l12-14h52l12 14z" fill="#dba96e" stroke="${K}" stroke-width="4"/><path d="M50 28v64" stroke="${K}" stroke-width="3"/><text x="50" y="74" text-anchor="middle" font-size="26" font-weight="900" fill="${K}">🌱</text>`}`;
  const DARK = `<rect x="1" y="1" width="98" height="98" rx="16" fill="#2d2a5b"/><path d="M0 74q50-18 100 0v10a15 15 0 0 1-15 15H15a15 15 0 0 1-15-15z" fill="#46406e"/><text x="50" y="62" text-anchor="middle" font-size="46">🥶</text><circle cx="20" cy="20" r="2.5" fill="#fff"/><circle cx="78" cy="16" r="2.5" fill="#fff"/>`;
  const BRIGHT = `<rect x="1" y="1" width="98" height="98" rx="16" fill="#aee6ff"/>${g(SUN, 52, 2, .42)}<path d="M0 74q50-18 100 0v10a15 15 0 0 1-15 15H15a15 15 0 0 1-15-15z" fill="#7ed06a"/><text x="38" y="74" text-anchor="middle" font-size="42">😊</text>`;
  const BOW = `<rect x="1" y="1" width="98" height="98" rx="16" fill="#d9f2ff"/>${['#ff5a6e', '#ffb03a', '#ffe14d', '#6fd06a', '#4aa8f0'].map((c, i) => `<path d="M${10 + i * 7} 82a${40 - i * 7} ${50 - i * 7} 0 0 1 ${80 - i * 14} 0" fill="none" stroke="${c}" stroke-width="7"/>`).join('')}`;

  const P = {
    find: 'Con chạm vào', youSky: 'Con vừa chọn', needSky: 'Mình đang tìm',
    window: 'Nhìn qua ô cửa tròn, mình thấy', lw: 'Đây là đất hay là nước?',
    eyes: 'Con nhớ nhé, không nhìn thẳng vào Mặt Trời, vì sẽ hại mắt.',
    dark: 'Nếu không có Mặt Trời, trời sẽ thế nào?',
    sunGive: 'Mặt Trời cho mình ánh sáng và hơi ấm.', noSun: 'Tắt Mặt Trời đi thì hết ánh sáng, hết hơi ấm.', darkAns: 'Vậy trời sẽ tối và lạnh.',
    ice: 'Một cây kem ở ngoài nắng, một cây kem ở trong bóng râm. Cây nào tan trước?',
    iceShade: 'Trong bóng râm mát hơn, nên kem tan chậm.', iceSun: 'Ngoài nắng, Mặt Trời làm kem nóng lên và chảy ra.',
    plant: 'Một cây có nắng, một cây ở trong hộp tối. Cây nào lớn khoẻ?',
    plantBox: 'Mình mở hộp ra xem nhé. Không có ánh nắng, cây bị vàng và yếu.', plantSun: 'Cây cần ánh nắng để lớn.',
    boxWhy: 'Trong hộp tối không có ánh nắng, nên cây bị vàng và yếu.',   // thẻ ôn: không có cảnh mở hộp
    end: 'Trạm quan sát xong việc rồi! Con biết nhiều về Trái Đất lắm!',
  };
  const LWA = { land: EN('land'), water: EN('water') };

  // kho câu hỏi cho sổ học và quái cũ (xem LEARN.md)
  const VI = { sun: 'Mặt Trời', earth: 'Trái Đất', moon: 'Mặt Trăng', sea: 'Biển', lake: 'Hồ', mountain: 'Núi', desert: 'Sa mạc', river: 'Sông', forest: 'Rừng' };
  const box = (a, n, t) => `<span style="display:flex;flex-direction:column;align-items:center"><span style="display:block;width:${n}px;height:${n}px">${pic(a).replace('<svg', '<svg style="display:block;overflow:visible"')}</span>${t ? `<span style="font-size:26px;line-height:1.1;white-space:nowrap">${t}</span>` : ''}</span>`;
  G.learn.bank('earth', {
    items: () => [
      ...SKY.map(x => ({ id: 'earth:' + x.id, skill: 'en.tu', label: `Nghe: ${x.en} (${VI[x.id]})`, lv: 1 })),
      ...PLACES.map(p => ({ id: 'earth:' + p.id, skill: 'kh.traidat', label: `${VI[p.id]} là ${p.water ? 'nước' : 'đất'}`, lv: p.id === 'desert' || p.id === 'lake' ? 2 : 1 })),
      { id: 'earth:toi', skill: 'kh.traidat', label: 'Không có Mặt Trời thì tối và lạnh', lv: 2 },
      { id: 'earth:kem', skill: 'kh.traidat', label: 'Kem ngoài nắng tan trước', lv: 2 },
      { id: 'earth:cay', skill: 'kh.traidat', label: 'Cây cần ánh nắng để lớn', lv: 2 },
    ],
    card: id => {
      const k = id.slice(6), t = SKY.find(x => x.id === k), p = PLACES.find(x => x.id === k);
      if (t) return {
        ask: [P.find, EN(t.en)],
        opts: SKY.map(x => (x === t ? { html: box(x.art, 140), ok: true } : { html: box(x.art, 140), say: [P.youSky, EN(x.en), x.why] })),
        why: [P.needSky, EN(t.en), t.why], brief: [t.why],
      };
      if (p) return {
        ask: [P.window, EN(p.en), P.lw],
        show: `<div style="width:256px;height:256px;box-sizing:border-box;border-radius:50%;border:14px solid #c9c3dd;outline:5px solid ${K};overflow:hidden"><svg viewBox="0 0 400 400" style="display:block;width:100%;height:100%">${p.art}</svg></div>`,
        opts: [['land', LAND], ['water', WATER]].map(([w, a]) => ((w === 'water') === p.water ? { html: box(a, 124, w), ok: true } : { html: box(a, 124, w), say: [P.youSky, LWA[w]] })),
        why: [p.why],
      };
      if (k === 'toi') return {
        ask: P.dark, show: box(SUN + `<path d="M14 14L86 86M86 14L14 86" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M14 14L86 86M86 14L14 86" stroke="#e23d4f" stroke-width="9" stroke-linecap="round"/>`, 240),   // gạch chéo: không có Mặt Trời
        opts: [{ html: box(DARK, 124, 'tối và lạnh'), ok: true }, { html: box(BRIGHT, 124, 'sáng và ấm') }, { html: box(BOW, 124, 'có cầu vồng') }],
        why: [P.sunGive, P.noSun, P.darkAns], brief: [P.noSun, P.darkAns],
      };
      // câu hỏi đã tả đủ hai hình, nên hình nằm luôn trên đáp án
      return k === 'kem'
        ? { ask: P.ice, opts: [{ html: box(inSun(0), 150), ok: true }, { html: box(inShade(0), 150) }], why: [P.iceShade, P.iceSun], brief: [P.iceSun] }
        : { ask: P.plant, opts: [{ html: box(plantSun, 150), ok: true }, { html: box(plantBox(false), 150) }], why: [P.boxWhy, P.plantSun], brief: [P.plantSun] };
    },
  });

  const CSS = `
.ER-port{width:372px;height:372px;border-radius:50%;border:20px solid #c9c3dd;outline:6px solid ${K};box-shadow:0 0 0 6px ${K} inset;overflow:hidden;position:relative;background:#0f1238}
.ER-port svg{width:100%;height:100%;display:block}
.ER-go{position:absolute;font-size:92px;line-height:1;left:0;bottom:70px;animation:ER-go 2.6s linear forwards}
@keyframes ER-go{from{transform:translateX(20px)}to{transform:translateX(210px)}}
.ER-word{font-size:66px;padding:18px 54px}
.ER-show{width:330px;height:330px}
.ER-pair{display:flex;gap:40px}
.ER-pair .K3-p{width:270px;height:270px}
.earth3 .K3-card.pic{width:236px;height:216px}
.K3-card.ER-two{width:300px!important}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="er3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10143f"/><stop offset="1" stop-color="#3d3a86"/></linearGradient></defs><rect width="1280" height="800" fill="url(#er3)"/>${stars(90, 600, 31)}
<circle cx="1180" cy="430" r="58" fill="#e9e6da" opacity=".85"/><circle cx="1160" cy="415" r="12" fill="#cbc6b4"/><circle cx="1198" cy="446" r="16" fill="#cbc6b4"/>
<path d="M0 640h1280v160H0z" fill="#8f88b8"/><path d="M0 640h1280v16H0z" fill="#b9b3da"/>${[80, 300, 520, 740, 960, 1180].map(x => `<circle cx="${x}" cy="672" r="7" fill="#6a6396"/>`).join('')}
<g transform="translate(96 420)"><path d="M56 80L20 226M56 80l36 146M56 80v146" stroke="#4a4478" stroke-width="12"/><path d="M-20 60L110 0l22 44L4 106z" fill="#ff9f6b" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M110 0l24-10 26 52-28 12z" fill="#ffd23f" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g></svg>`;

  const wrap = (cls, html) => G.el('div', cls, html);

  function rounds(c) {
    const sky = G.shuffle(['sun', 'moon']);
    const land = G.shuffle(PLACES.filter(p => !p.water)), water = G.shuffle(PLACES.filter(p => p.water));
    const places = G.shuffle([land[0], water[0], G.shuffle([land[1], water[1]])[0]]);

    const skyQ = (id, i) => () => {
      const t = SKY.find(x => x.id === id);
      return c.choice({
        id: 'earth:' + id,
        scene: wrap('K3-panel ER-word', `🔭 ${t.en}`),
        options: SKY.map(x => ({ x, ok: x === t, cls: 'pic', html: card(x.art, '') })),
        ask: async () => { await c.say([P.find, EN(t.en)]); },
        explain: async o => { await c.say([P.youSky, EN(o.x.en)]); await c.say(o.x.why); await c.say([P.needSky, EN(t.en)]); await c.say(t.why); },
        brief: async () => { await c.say(t.why); },
        after: async () => { await c.say(EN(t.en)); if (id === 'sun') await c.say(P.eyes); },
      });
    };

    const placeQ = p => () => {
      const port = wrap('ER-port', `<svg viewBox="0 0 400 400">${p.art}</svg>`);
      const show = async () => { const m = G.el('div', 'ER-go', p.water ? '⛵' : '🚶'); port.appendChild(m); await c.say(p.why); await c.nap(300); m.remove(); };
      return c.choice({
        id: 'earth:' + p.id,
        scene: port,
        options: [{ k: 'land', art: LAND }, { k: 'water', art: WATER }].map(o => ({ k: o.k, ok: (o.k === 'water') === p.water, cls: 'pic ER-two', html: card(o.art, o.k) })),
        ask: async replay => { if (!replay) { await c.say([P.window, EN(p.en)]); } else await c.say(EN(p.en)); await c.say(P.lw); },
        explain: async o => { await c.say([P.youSky, LWA[o.k]]); await show(); },
        brief: show,
        after: async () => { await c.say([EN(p.en), LWA[p.water ? 'water' : 'land']]); },
      });
    };

    const darkQ = () => {
      const s = wrap('K3-p ER-show', pic(BRIGHT));
      return c.choice({
        id: 'earth:toi',
        scene: s,
        options: [{ a: DARK, ok: true, t: 'tối và lạnh' }, { a: BRIGHT, t: 'sáng và ấm' }, { a: BOW, t: 'có cầu vồng' }].map(o => ({ ok: o.ok, cls: 'pic', html: card(o.a, o.t) })),
        ask: async () => { await c.say(P.dark); },
        explain: async () => { s.innerHTML = pic(BRIGHT); await c.say(P.sunGive); s.innerHTML = pic(DARK); G.sfx('pop'); await c.say(P.noSun); await c.nap(400); s.innerHTML = pic(BRIGHT); },
        brief: async () => { s.innerHTML = pic(DARK); await c.say([P.noSun, P.darkAns]); },
        after: async () => { await c.say(P.sunGive); },
      });
    };

    // so sánh hai hình: hình lớn ở trên đổi trạng thái khi giảng
    const pairQ = (id, ask, A, B, eA, eB) => () => {
      const mk = seen => `<span class="K3-p">${pic(A.art(seen))}</span><span class="K3-p">${pic(B.art(seen))}</span>`;
      const s = wrap('ER-pair', mk(false));
      const teach = async () => { s.innerHTML = mk(true); G.sfx('pop'); await c.say(eB); await c.say(eA); await c.nap(300); };
      return c.choice({
        id,
        scene: s,
        options: [{ ok: true, x: A }, { x: B }].map(o => ({ ok: o.ok, cls: 'K3-txt', html: o.x.t })),
        ask: async () => { await c.say(ask); },
        explain: async () => { await teach(); s.innerHTML = mk(false); },
        brief: teach,
        after: async () => { s.innerHTML = mk(true); await c.say(eA); },
      });
    };

    return [skyQ('earth', 0), skyQ(sky[0], 1), ...places.map(placeQ), darkQ,
      pairQ('earth:kem', P.ice, { t: '☀️ ngoài nắng', art: inSun }, { t: '🌳 bóng râm', art: () => inShade(0) }, P.iceSun, P.iceShade),
      pairQ('earth:cay', P.plant, { t: '☀️ có nắng', art: () => plantSun }, { t: '📦 hộp tối', art: plantBox }, P.plantSun, P.plantBox)];
  }

  G.K3.lesson({
    id: 'earth', title: 'Trạm Trái Đất', icon: '🌍', css: CSS, bg: BG,
    hello: (h, s) => [`Chào ${h}! Đây là Trạm Trái Đất.`, `${h} và ${s} cùng quan sát Trái Đất, Mặt Trăng và Mặt Trời nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...SKY.flatMap(x => [EN(x.en), x.why]), ...PLACES.flatMap(x => [EN(x.en), x.why]), LWA.land, LWA.water],
    cover: () => wrap('K3-p', `<div style="width:380px;height:380px">${pic(EARTH)}</div>`),
    finale: () => wrap('ER-pair', [SUN, EARTH, MOON].map(a => `<span class="K3-p" style="width:210px">${pic(a)}</span>`).join('')),
    rounds,
  });
})();


// ===== Bài "Ba Chú Dê Qua Cầu" (id: goats, Chương 3) — nghe truyện cổ tích bằng tiếng Anh: to nhỏ, vị trí, việc đang làm =====
// Truyện dân gian Na Uy, kể lại bằng câu riêng. Cần lessons3_1enkit.js.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  // dê đứng, chân chạm (0,0), cao khoảng 60
  const goat = (x, y, k = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})"><g ${S}>
<path d="M-17-20V-1M-9-18V-1M9-18V-1M16-20V-1" stroke-width="7"/><path d="M-17-20V-2M-9-18V-2M9-18V-2M16-20V-2" stroke="${o.c || '#fff6e4'}" stroke-width="3"/>
<path d="M-24-34l-7-6 3 11z" fill="${o.c || '#fff6e4'}"/><rect x="-25" y="-40" width="46" height="24" rx="12" fill="${o.c || '#fff6e4'}"/>
<g transform="${o.head || ''}"><path d="M20-54q-2-13-12-15M27-55q0-13-8-18" fill="none" stroke="#a0693a" stroke-width="5"/><path d="M12-32l3-20q8-8 17-1l7 9q1 7-7 8l-9 1-2 7z" fill="${o.c || '#fff6e4'}"/>
<path d="M30-36l-1 9 5-8" fill="#e8d3ae"/><path d="M14-51l-9 2 8 5" fill="#ffc9b5"/>${o.zz ? '<path d="M22-47q3 3 6 0" fill="none"/>' : `<circle cx="26" cy="-47" r="2.4" fill="${K}" stroke="none"/>`}</g></g></g>`;
  const troll = (x, y, k = 1, f = 'angry') => {
    const eye = f === 'happy' ? '<path d="M-10-34q4-5 8 0M4-34q4-5 8 0" fill="none"/>' : `<circle cx="-6" cy="-33" r="5" fill="#fff"/><circle cx="8" cy="-33" r="5" fill="#fff"/><circle cx="-5" cy="-32" r="2" fill="${K}"/><circle cx="7" cy="-32" r="2" fill="${K}"/>`;
    const brow = f === 'angry' ? '<path d="M-14-43l12 5M16-43l-12 5" stroke-width="4"/>' : f === 'sad' ? '<path d="M-13-38l9-5M15-38l-9-5"/><path d="M-9-26v6M11-26v6" stroke="#3fa9f5" stroke-width="4"/>' : '';
    const mouth = f === 'happy' ? '<path d="M-9-19q10 13 20 0z" fill="#ff7f8f"/>' : f === 'sad' ? '<path d="M-6-12q7-7 14 0" fill="none"/>' : '<path d="M-9-12q10-9 20 0z" fill="#fff"/><path d="M-4-15v4M5-16v5" stroke-width="2"/>';
    return `<g transform="translate(${x} ${y}) scale(${k})" ${S}><path d="M-24-40l-11-7 4 15zM26-40l11-7-4 15z" fill="#7cc46a"/><path d="M-25-8q-6-46 26-46t26 46q-6 9-26 9t-26-9z" fill="#7cc46a"/><path d="M-12-52l-5-10 11 5 4-10 5 9 10-6-3 11" fill="#e2683c"/>${eye}${brow}<ellipse cx="1" cy="-24" rx="6" ry="4.5" fill="#5aa04b"/>${mouth}</g>`;
  };
  const box = (sky, inner) => `<rect x="1.5" y="1.5" width="97" height="97" rx="16" fill="${sky}" stroke="${K}" stroke-width="3"/>${inner}`;
  const grass = y => `<path d="M3 ${y}h94v${82 - y}q0 14-14 14H17Q3 96 3 82z" fill="#7ed06a"/>`;
  const tuft = (x, y) => `<path d="M${x - 6} ${y}l-3-10 6 6 2-11 4 11 5-7-2 11z" fill="#3fae55" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;
  // cầu nhỏ trong thẻ 100x100: mặt cầu ở y = 52
  const river = '<path d="M3 82V74h94v8q0 14-14 14H17Q3 96 3 82z" fill="#5cc8ff"/><path d="M12 86q7-5 14 0t14 0M60 88q7-5 14 0t14 0" stroke="#fff" stroke-width="2.5" fill="none"/>';
  const bridge = `<path d="M3 52h94v9H3z" fill="#c98a4b" ${S}/><path d="M20 52v9M36 52v9M52 52v9M68 52v9M84 52v9" stroke="${K}" stroke-width="2"/><path d="M8 61v20M92 61v20" stroke="${K}" stroke-width="8"/><path d="M8 61v19M92 61v19" stroke="#a0693a" stroke-width="4"/>`;
  const tree = x => `<path d="M${x - 6} 90V54h12v36z" fill="#a0693a" ${S}/><circle cx="${x}" cy="36" r="25" fill="#4fb35a" ${S}/>`;
  const size = k => box('#cdefff', grass(82) + `<path d="M8 86V58M20 86V58M80 86V58M92 86V58M3 66h22M75 66h22" stroke="#fff" stroke-width="5"/>` + goat(49, 88, k));
  const pics = {
    small: { a: size(.46), en: 'The small goat.', vi: 'Đây là chú dê nhỏ.', t: 'small' },
    medium: { a: size(.76), en: 'The medium goat.', vi: 'Đây là chú dê cỡ vừa.', t: 'medium' },
    big: { a: size(1.06), en: 'The big goat.', vi: 'Đây là chú dê to.', t: 'big' },
    under: { a: box('#cdefff', river + troll(50, 92, .55) + bridge), en: 'Under the bridge.', vi: 'Yêu quái đang ở dưới cầu.' },
    on: { a: box('#cdefff', river + bridge + troll(50, 53, .72)), en: 'On the bridge.', vi: 'Yêu quái đang ở trên cầu.' },
    behind: { a: box('#cdefff', grass(80) + troll(70, 88, .85) + tree(42)), en: 'Behind the tree.', vi: 'Yêu quái đang ở sau cái cây.' },
    eat: { a: box('#cdefff', grass(76) + goat(42, 86, .95, { head: 'rotate(58 14 -36) translate(4 -3)' }) + tuft(76, 88) + tuft(88, 92)), en: 'Eating grass.', vi: 'Dê đang ăn cỏ.', t: 'eat grass' },
    walk: { a: box('#cdefff', river + bridge + goat(48, 53, .72)), en: 'Walking over the bridge.', vi: 'Dê đang đi qua cầu.', t: 'walk' },
    sleep: { a: box('#3b3672', `<path d="M78 12a13 13 0 1 0 10 20 11 11 0 0 1-10-20z" fill="#fff3c4"/><path d="M3 76h94v6q0 14-14 14H17Q3 96 3 82z" fill="#3f7d5a"/><g ${S}><path d="M14 74q-3-24 24-24h16q18 0 20 24 0 12-14 12H28q-14 0-14-12z" fill="#fff6e4"/><path d="M58 60q14-9 24 2l5 10q-2 9-14 8-16-1-15-20z" fill="#fff6e4"/><path d="M62 56q-3-10-13-10" fill="none" stroke="#a0693a" stroke-width="5"/><path d="M70 68q4 4 8 0" fill="none"/></g><text x="44" y="42" font-size="20" font-weight="900" fill="#fff">z</text><text x="32" y="28" font-size="15" font-weight="900" fill="#fff">z</text>`), en: 'Sleeping.', vi: 'Dê đang ngủ.' },
    angry: { a: box('#ffd9b0', troll(49, 90, 1.25, 'angry')), en: 'Angry.', vi: 'Yêu quái đang tức giận.' },
    happy: { a: box('#fff1a8', troll(49, 90, 1.25, 'happy')), en: 'Happy.', vi: 'Yêu quái đang vui.' },
    sad: { a: box('#cfd8f5', troll(49, 90, 1.25, 'sad')), en: 'Sad.', vi: 'Yêu quái đang buồn.' },
    fall: { a: box('#cdefff', `<path d="M3 60h94v22q0 14-14 14H17Q3 96 3 82z" fill="#5cc8ff"/><g transform="rotate(158 50 44)">${troll(50, 72, .85, 'sad').replace(/<path d="M-9-26[^>]*>/, '')}</g><path d="M12 62q8-22 14-6 4-26 14-4M88 62q-8-22-14-6-4-26-14-4" fill="#fff" ${S}/><path d="M10 78q8-6 16 0t16 0 16 0 16 0 16 0" stroke="#fff" stroke-width="3" fill="none"/>`), en: 'Falling into the water.', vi: 'Yêu quái ngã xuống nước.', t: 'splash' },
  };
  const L = (k, q, key, mean, or, lv) => ({ k, q, key, mean, or, lv });
  const SZ = ['small', 'medium', 'big'], PO = ['under', 'on', 'behind'], AC = ['eat', 'walk', 'sleep'], FE = ['angry', 'happy', 'sad'], but = (a, k) => a.filter(x => x !== k);
  const listens = [
    L('small', 'Find the small goat.', 'small', 'Nghĩa là nhỏ.', but(SZ, 'small')), L('medium', 'Find the medium goat.', 'medium', 'Nghĩa là cỡ vừa.', but(SZ, 'medium')), L('big', 'Find the big goat.', 'big', 'Nghĩa là to.', but(SZ, 'big')),
    L('under', 'The troll is under the bridge.', 'under', 'Nghĩa là ở bên dưới.', but(PO, 'under'), 2), L('on', 'The troll is on the bridge.', 'on', 'Nghĩa là ở bên trên.', but(PO, 'on'), 2), L('behind', 'The troll is behind the tree.', 'behind', 'Nghĩa là ở phía sau.', but(PO, 'behind'), 2),
    L('eat', 'The goat is eating grass.', 'eating', 'Nghĩa là đang ăn.', but(AC, 'eat'), 2), L('walk', 'The goat is walking over the bridge.', 'walking', 'Nghĩa là đang đi.', but(AC, 'walk'), 2), L('sleep', 'The goat is sleeping.', 'sleeping', 'Nghĩa là đang ngủ.', but(AC, 'sleep'), 2),
    L('angry', 'The troll is angry.', 'angry', 'Nghĩa là tức giận.', but(FE, 'angry')), L('happy', 'The troll is happy.', 'happy', 'Nghĩa là vui.', but(FE, 'happy')), L('sad', 'The troll is sad.', 'sad', 'Nghĩa là buồn.', but(FE, 'sad')),
  ];
  // cảnh lớn: ba chú dê lần lượt qua cầu sang bãi cỏ, mỗi câu đúng thì đi thêm một đoạn
  const stage = (n, moving) => {
    const at = i => { const s = Math.max(0, Math.min(3, n - i * 2)); return [[118 - i * 44, 206], [225, 176], [372, 176], [566 - i * 46, 206]][s]; };
    const g = [.8, 1.05, 1.35].map((k, i) => { const [x, y] = at(i), p = moving && n - i * 2 > 0 && n - i * 2 < 4 ? at(i) : null; return `<g${p ? ' style="animation:GT-hop .5s 2"' : ''}>${goat(x, y, k, { c: ['#fff6e4', '#ffe0b0', '#e9ded2'][i] })}</g>`; });
    return `<svg viewBox="0 0 600 292" preserveAspectRatio="xMidYMid slice"><rect width="600" height="292" fill="#bfe8ff"/><circle cx="530" cy="46" r="26" fill="#ffd23f"/><path d="M0 170q90-40 180-10t240-6 180 0v138H0z" fill="#a5e08f"/>
<path d="M170 210h260v82H170z" fill="#5cc8ff"/><path d="M190 250q14-9 28 0t28 0M320 264q14-9 28 0t28 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M0 200h176q14 40-8 92H0zM600 200H424q-14 40 8 92h168z" fill="#6cc65c" ${S}/>
<path d="M150 200q150-52 300 0v16q-150-52-300 0z" fill="#c98a4b" ${S} stroke-width="4"/>${tuft(460, 236)}${tuft(500, 262)}${tuft(560, 250)}${g.reverse().join('')}</svg>`;
  };

  G.K3.english({
    id: 'goats', title: 'Ba Chú Dê Qua Cầu', icon: '🐐', skill: 'en.truyen',
    css: '@keyframes GT-hop{50%{transform:translateY(-16px)}}',
    lead: 'Con nghe câu tiếng Anh, rồi chọn hình đúng nhé.',
    hello: h => [`Chào ${h}! Ba chú dê muốn qua cầu để ăn cỏ.`, 'Nhưng có một yêu quái canh cầu. Con nghe tiếng Anh rồi giúp dê nhé.'],
    end: 'Ba chú dê qua cầu hết rồi! Con nghe tiếng Anh giỏi lắm!',
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#8fd8ff"/><g fill="#fff" opacity=".85"><ellipse cx="170" cy="210" rx="90" ry="32"/><ellipse cx="226" cy="186" rx="50" ry="32"/><ellipse cx="1130" cy="180" rx="80" ry="28"/></g>
<path d="M0 470L180 260l150 190 130-120 220 200 200-230 190 180 210-170v490H0z" fill="#a9c8e8"/><path d="M0 560q300-90 640-30t640-20v290H0z" fill="#8fdc7a"/><path d="M0 660q340-50 700-10t580-16v166H0z" fill="#5fbf5a"/></svg>`,
    pics, listens, stage: n => stage(n), stageOk: (k, n) => stage(n, true),
    orders: [
      { id: 'dequacau', name: 'Ba chú dê qua cầu', ask: 'Ba chú dê lần lượt qua cầu. Con nghe rồi xếp theo thứ tự nhé.', pick: 'Ba chú dê lần lượt qua cầu. Con chọn hàng đúng thứ tự nhé.',
        it: SZ, en: ['First, the small goat.', 'Next, the medium goat.', 'Last, the big goat.'], bad: ['Chú dê nhỏ nhất đi đầu tiên.', 'Chú dê to nhất đi sau cùng, để đuổi yêu quái.'] },
      { id: 'cauchuyen', name: 'Kể lại chuyện ba chú dê', ask: 'Con nghe câu chuyện rồi xếp hình theo thứ tự nhé.', pick: 'Con nghe câu chuyện, rồi chọn hàng đúng thứ tự nhé.',
        it: ['walk', 'fall', 'eat'], en: ['First, the goat walks over the bridge.', 'Next, the troll falls into the water.', 'Last, the goat eats grass.'], bad: ['Dê phải lên cầu trước, rồi mới gặp yêu quái.', 'Yêu quái ngã xuống nước rồi, dê mới qua được để ăn cỏ.'] },
    ],
    plan: (L, O) => { const s = G.shuffle(SZ.slice()), p = G.shuffle(PO.slice()); return [L(s[0]), L(s[1]), O('dequacau'), L(p[0]), L(p[1]), L(G.shuffle(FE.slice())[0]), L(G.shuffle(AC.slice())[0]), O('cauchuyen')]; },
  });
})();


// ===== Bài "Bệ Phóng Tàu Vũ Trụ" (id: launch, Chương 3) — đích của chương: ôn trộn 5 đảo + bạn của 20, xong thì phóng tàu =====
// Cần lessons3_0kit.js và các bài clock, sounds, earth, day, senses nạp trước (thiếu bài nào thì bỏ câu của bài đó).
(function () {
  const { defs, stars } = G.K3;
  const K = '#2b2140';
  const VN = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
  const Cap = s => s[0].toUpperCase() + s.slice(1);
  // câu lấy từ mỗi đảo (chỉ số trong danh sách câu của đảo)
  const PICK = { clock: [[1, 2], [6, 7]], earth: [[1, 2, 3], [5, 6, 7]], sounds: [[2, 3], [7, 8]], day: [[0, 1, 2], [3, 4]], senses: [[0, 1], [5, 6]] };
  const BOND = [11, 12, 13, 14, 15, 16, 17];
  const P = {
    fuel: 'Tàu cần đủ hai mươi viên năng lượng.', how: 'Phải thêm mấy viên nữa?', count: 'Mình đếm thêm cho tới hai mươi nhé.', you: 'Con chọn',
    go: 'Đủ năng lượng rồi! Tàu cất cánh!', end: 'Con đã ôn xong cả chương! Con giỏi lắm!',
  };
  const have = n => `Tàu đang có ${VN[n]} viên.`, sum = (n, m) => `${Cap(VN[n])} cộng ${VN[m]} bằng hai mươi.`;

  const left = m => `Còn ${VN[m]} ô trống.`;
  // hai số nhiễu cạnh đáp án; đáp án có lúc nhỏ nhất, có lúc ở giữa, có lúc lớn nhất
  const near = m => {
    const k = G.shuffle([0, 1, 2].filter(i => m - i + 2 <= 10))[0];      // k số nhỏ hơn đáp án; không vượt mười
    return [0, 1, 2].map(i => m - k + i).filter(x => x !== m);
  };

  // ---------- kho câu hỏi cho sổ học (LEARN.md): chỉ câu "bạn của 20", câu lấy từ các đảo mang id của bài gốc ----------
  const qid = n => `launch:${n}+${20 - n}`;
  G.learn.bank('launch', {
    items: () => BOND.map(n => ({ id: qid(n), skill: 'so.tach', label: `${n} + ${20 - n} = 20`, lv: 20 - n > 5 ? 3 : 2 })),
    card: id => {
      const n = parseInt(id.split(':')[1], 10), m = 20 - n;
      const dot = i => `<i style="width:36px;height:36px;border-radius:50%;box-sizing:border-box;border:4px ${i < n ? `solid ${K};background:#ffc83f` : 'dashed #a79fc0'}"></i>`;
      const ten = k => `<div style="display:grid;grid-template-columns:repeat(5,36px);gap:6px;background:#fffaf0;border:6px solid ${K};border-radius:22px;padding:10px">${Array.from({ length: 10 }, (_, i) => dot(k * 10 + i)).join('')}</div>`;
      return {
        ask: [P.fuel, have(n), P.how],
        show: `<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div style="background:#fffaf0;border:6px solid ${K};border-radius:32px;padding:4px 36px 8px;font-size:60px;line-height:1.2;font-weight:900;color:${K};white-space:nowrap">${n} + ? = 20</div><div style="display:flex;gap:16px">${ten(0)}${ten(1)}</div></div>`,
        opts: [m, ...near(m)].map(x => ({ html: String(x), say: `Số ${VN[x]}.`, ok: x === m })),
        why: [have(n), left(m), sum(n, m)],
        brief: [sum(n, m)],
      };
    },
  });

  const CSS = `
.LC-fr{display:flex;gap:18px;align-items:center}
.LC-ten{display:grid;grid-template-columns:repeat(5,54px);gap:7px;background:#fffaf0;border:6px solid ${K};border-radius:24px;padding:12px}
.LC-ten i{width:54px;height:54px;border-radius:50%;border:4px dashed #a79fc0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:26px}
.LC-ten i.f{background:#ffc83f;border:4px solid ${K}}
.LC-ten i.n{background:#5cc8ff;border:4px solid ${K};animation:K3-swap .3s}
.LC-eq{font-size:70px;padding:4px 44px 10px}
.LC-col{margin-right:70px;display:flex;flex-direction:column;align-items:center;gap:24px}
.K3-card.LC-num{min-width:180px;font-size:84px}
.LC-ship{height:520px}.LC-ship svg{height:100%;overflow:visible}
.LC-ship.go svg{animation:LC-go 4.5s .5s cubic-bezier(.6,0,.9,.6) forwards}
.LC-ship .fire{opacity:0}.LC-ship.go .fire{opacity:1;animation:LC-fire .12s infinite alternate}
@keyframes LC-go{8%{transform:translate(-5px,2px)}16%{transform:translate(5px,-3px)}24%{transform:translate(-3px,-8px)}to{transform:translateY(-1000px)}}
@keyframes LC-fire{to{transform:scaleY(1.25)}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lc3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1440"/><stop offset=".7" stop-color="#3f4a9e"/><stop offset="1" stop-color="#f08a7c"/></linearGradient></defs><rect width="1280" height="800" fill="url(#lc3)"/>${stars(110, 520, 99)}
<circle cx="150" cy="230" r="56" fill="#ff9f6b"/><ellipse cx="150" cy="230" rx="92" ry="18" fill="none" stroke="#ffd9a0" stroke-width="9" transform="rotate(-18 150 230)"/>
<path d="M0 680h1280v120H0z" fill="#6d7194"/><path d="M0 680h1280v14H0z" fill="#9ba0c6"/>
<g stroke="#c9552f" stroke-width="10" fill="none"><path d="M1150 680V380M1220 680V380M1150 380h70M1150 460l70 70M1220 460l-70 70M1150 580l70 70M1220 580l-70 70M1150 530h70"/></g></svg>`;
  const SHIP = `<svg viewBox="0 0 240 420"><g class="fire" style="transform-origin:120px 350px"><path d="M84 346q36 130 72 0z" fill="#ff9f2f"/><path d="M100 346q20 76 40 0z" fill="#ffe36b"/></g>
<path d="M62 250L18 330v34l48-24zM178 250l44 80v34l-48-24z" fill="#ff5a6e" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
<path d="M120 10q66 74 62 200 0 80-22 138H80q-22-58-22-138Q54 84 120 10z" fill="#fffaf0" stroke="${K}" stroke-width="7"/><path d="M120 10q36 40 50 96H70q14-56 50-96z" fill="#ff5a6e" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
<circle cx="120" cy="168" r="36" fill="#9be2ff" stroke="${K}" stroke-width="8"/><path d="M100 160q6-16 20-16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="120" cy="262" r="22" fill="#ffd23f" stroke="${K}" stroke-width="7"/><path d="M76 348h88v18H76z" fill="#b9b3da" stroke="${K}" stroke-width="7"/></svg>`;

  function rounds(c) {
    const bond = n => () => {
      const m = 20 - n, s = G.el('div', 'LC-col', `<div class="K3-panel LC-eq">${n} + <span class="q">?</span> = 20</div><div class="LC-fr">${[0, 1].map(k => `<div class="LC-ten">${Array.from({ length: 10 }, (_, i) => `<i class="${k * 10 + i < n ? 'f' : ''}"></i>`).join('')}</div>`).join('')}</div>`);
      const dots = [...s.querySelectorAll('i')], q = s.querySelector('.q');
      const clear = () => dots.slice(n).forEach(d => { d.className = ''; d.textContent = ''; });
      const count = async () => { for (let i = n; i < 20; i++) { dots[i].className = 'n'; dots[i].textContent = i - n + 1; await c.say(Cap(VN[i + 1]) + '.'); } await c.nap(300); };
      return c.choice({
        id: qid(n), scene: s,
        options: [m, ...near(m)].map(x => ({ x, ok: x === m, cls: 'LC-num', html: x })),
        ask: async () => { await c.say([P.fuel, have(n), P.how]); },
        explain: async o => { await c.say([P.you, `Số ${VN[o.x]}.`]); await c.say(P.count); await count(); clear(); },
        brief: async () => { await count(); await c.say(sum(n, m)); clear(); },
        after: async () => { for (let i = n; i < 20; i++) dots[i].className = 'n'; q.textContent = m; await c.say(sum(n, m)); },
      });
    };
    const first = [], second = [];
    for (const id of G.shuffle(Object.keys(PICK))) {
      if (!defs[id]) continue;
      const rs = defs[id].rounds(c), wrap = r => () => { c.root.classList.add(id + '3'); return r().finally(() => c.root.classList.remove(id + '3')); };
      first.push(wrap(rs[G.shuffle(PICK[id][0])[0]])); second.push(wrap(rs[G.shuffle(PICK[id][1])[0]]));
    }
    const b = G.shuffle(BOND);
    return [...first, bond(b[0]), ...second, bond(b[1])];
  }

  G.K3.lesson({
    id: 'launch', title: 'Bệ Phóng Tàu Vũ Trụ', icon: '🚀', bg: BG,
    get css() { return Object.keys(PICK).map(id => defs[id] ? defs[id].css : '').join('') + CSS; },
    hello: (h, s) => [`Chào phi hành gia ${h}!`, `${h} và ${s} trả lời đúng để nạp năng lượng cho tàu nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...BOND.flatMap(n => [have(n), sum(n, 20 - n), left(20 - n)]), ...VN.slice(12).map(x => Cap(x) + '.'), ...VN.slice(1, 11).map(x => `Số ${x}.`),
      ...Object.keys(PICK).flatMap(id => defs[id] ? defs[id].lines() : [])],
    cover: () => G.el('div', 'LC-ship', SHIP),
    finale: () => G.el('div', 'LC-ship go', SHIP),
    finaleRun: async c => { await c.say(P.go); await c.nap(2600); },
    rounds,
  });
})();


// ===== Bài "Quái Tập Thể Dục" (id: moves, Chương 3) — nghe lệnh tiếng Anh: bộ phận cơ thể và động tác =====
// Cần lessons3_1enkit.js.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const limb = (d, w = 8) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#b58cff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffd23f" ${S}/>`;
  const shoe = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#ff7f8f" ${S}/>`;
  const burst = (x, y, r = 9) => `<path d="${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI * (i / 4), c = Math.cos(a), s = Math.sin(a); return `M${(x + c * r).toFixed(1)} ${(y + s * r).toFixed(1)}L${(x + c * (r + 7)).toFixed(1)} ${(y + s * (r + 7)).toFixed(1)}`; }).join('')}" stroke="#ff9f2f" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
  // quái con: thân tròn, hai tai to, mũi đỏ; tay và chân đổi theo động tác
  function mon(o = {}) {
    const dy = o.dy || 0, lg = o.legs || 'M42 70V88M58 70V88', sh = o.shoes || [[40, 91], [60, 91]];
    return `<ellipse cx="50" cy="95" rx="${o.dy ? 16 : 26}" ry="3" fill="${K}" opacity=".18"/><g transform="translate(0 ${dy})">${limb(lg)}${sh.map(p => shoe(...p)).join('')}${o.back ? limb(o.back) : ''}
<circle cx="27" cy="36" r="8" fill="#ff9fc0" ${S}/><circle cx="73" cy="36" r="8" fill="#ff9fc0" ${S}/><path d="M44 19l6-13 6 13z" fill="#ffd23f" ${S}/><rect x="28" y="17" width="44" height="58" rx="21" fill="#b58cff" ${S}/><ellipse cx="50" cy="62" rx="12" ry="9" fill="#dcc6ff"/>
<circle cx="42" cy="33" r="5.5" fill="#fff" ${S} stroke-width="2.5"/><circle cx="58" cy="33" r="5.5" fill="#fff" ${S} stroke-width="2.5"/><circle cx="42.5" cy="33.5" r="2.3" fill="${K}"/><circle cx="57.5" cy="33.5" r="2.3" fill="${K}"/><circle cx="50" cy="41" r="4" fill="#ff5a5a" ${S} stroke-width="2.5"/><path d="M43 48q7 6 14 0" fill="none" ${S}/>
${o.arms ? limb(o.arms, 6) : ''}${(o.hands || []).map(p => hand(...p)).join('')}${o.fx || ''}</g>`;
  }
  const box = (c, inner) => `<rect x="1.5" y="1.5" width="97" height="97" rx="16" fill="${c}" stroke="${K}" stroke-width="3"/>${inner}`;
  const DOWN = 'M30 54L20 68M70 54L80 68';
  const POSE = {
    stand: { arms: DOWN, hands: [[19, 69], [81, 69]] },
    head: { arms: 'M30 52L15 38L38 17M70 52L85 38L62 17', hands: [[40, 16], [60, 16]] },
    nose: { arms: 'M30 54L20 68M70 54L82 58L57 43', hands: [[19, 69], [55, 42]] },
    ears: { arms: 'M30 54L12 54L20 38M70 54L88 54L80 38', hands: [[22, 36], [78, 36]] },
    knees: { arms: 'M30 52L20 66L36 78M70 52L80 66L64 78', hands: [[38, 79], [62, 79]], legs: 'M42 68L36 79L42 89M58 68L64 79L58 89' },
    clap: { arms: 'M30 52L22 64L46 58M70 52L78 64L54 58', hands: [[47, 57], [53, 57]], fx: burst(50, 53) },
    stomp: { arms: 'M30 54L16 48M70 54L84 48', hands: [[14, 47], [86, 47]], legs: 'M42 70V88M58 68L76 72L74 80', shoes: [[40, 91], [77, 84]], fx: `<path d="M68 92l-4 4M78 94v4M88 91l4 4" stroke="#ff9f2f" stroke-width="3.5" stroke-linecap="round"/><path d="M90 66v12M95 68v8" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>` },
    jump: { dy: -7, arms: 'M30 48L14 30M70 48L86 30', hands: [[13, 28], [87, 28]], legs: 'M42 70L34 80M58 70L66 80', shoes: [[31, 83], [69, 83]], fx: `<path d="M40 88v8M50 86v10M60 88v8" stroke="#ff9f2f" stroke-width="3.5" stroke-linecap="round"/>` },
    sit: { dy: 6, arms: 'M30 52L24 64M70 52L76 64', hands: [[24, 66], [76, 66]], legs: 'M42 72L30 80M58 72L70 80', shoes: [[25, 82], [75, 82]] },
    wave: { arms: 'M30 54L20 68M70 50L84 40L82 22', hands: [[19, 69], [82, 20]], fx: '<path d="M70 14q4-6 9-7M94 14q-2-5-6-7" stroke="#ff9f2f" stroke-width="3.5" stroke-linecap="round" fill="none"/>' },
    turn: { arms: 'M30 52L14 58M70 52L86 58', hands: [[12, 59], [88, 59]], fx: '<path d="M12 80q38 20 76 0" fill="none" stroke="#ff9f2f" stroke-width="5" stroke-linecap="round"/><path d="M91 70l-2 13-12-4z" fill="#ff9f2f"/>' },
  };
  const stool = `<path d="M34 84h32v6H34z" fill="#c98a4b" ${S}/><path d="M38 90v6M62 90v6" ${S}/>`;
  const art = k => (k === 'sit' ? stool : '') + mon(POSE[k]);
  // khoá: [câu lệnh, từ cần nghe, nghĩa, câu tả hình, chữ ngắn, độ khó]
  const M = {
    head: ['Touch your head.', 'head', 'Nghĩa là đầu.', 'Quái đang chạm vào đầu.', 'head', 1], nose: ['Touch your nose.', 'nose', 'Nghĩa là mũi.', 'Quái đang chạm vào mũi.', 'nose', 1],
    ears: ['Touch your ears.', 'ears', 'Nghĩa là tai.', 'Quái đang chạm vào tai.', 'ears', 1], knees: ['Touch your knees.', 'knees', 'Nghĩa là đầu gối.', 'Quái đang chạm vào đầu gối.', 'knees', 2],
    clap: ['Clap your hands.', 'clap', 'Nghĩa là vỗ tay.', 'Quái đang vỗ tay.', 'clap', 1], stomp: ['Stomp your feet.', 'stomp', 'Nghĩa là giậm chân.', 'Quái đang giậm chân.', 'stomp', 1],
    jump: ['Jump up high.', 'jump', 'Nghĩa là nhảy lên.', 'Quái đang nhảy lên cao.', 'jump', 1], sit: ['Sit down.', 'sit', 'Nghĩa là ngồi.', 'Quái đang ngồi xuống.', 'sit', 1],
    wave: ['Wave your hand.', 'wave', 'Nghĩa là vẫy tay.', 'Quái đang vẫy tay.', 'wave', 2], turn: ['Turn around.', 'turn around', 'Nghĩa là quay một vòng.', 'Quái đang quay một vòng.', 'turn', 2],
  };
  const BODY = ['head', 'nose', 'ears', 'knees'], ACT = ['clap', 'stomp', 'jump', 'sit', 'wave', 'turn'], COL = ['#cdefff', '#fff1c9', '#d9f3c4', '#ffe0ea', '#e4e0ff'];
  const pics = {}, listens = [];
  Object.keys(M).forEach((k, i) => {
    const [q, key, mean, vi, t, lv] = M[k], set = BODY.includes(k) ? BODY : ACT;
    pics[k] = { a: box(COL[i % 5], art(k)), en: q, vi, t };
    listens.push({ k, q, key, mean, or: set.filter(x => x !== k), lv });
  });
  const low = s => s[0].toLowerCase() + s.slice(1);
  const seq = (id, name, it) => ({
    id, name, it, en: it.map((k, i) => `${['First', 'Next', 'Last'][i]}, ${low(M[k][0])}`),
    ask: 'Con nghe ba động tác, rồi xếp đúng thứ tự nhé.', pick: 'Con nghe ba động tác, rồi chọn hàng đúng thứ tự nhé.',
    bad: ['Động tác này không phải động tác đầu tiên.', 'Động tác này không nằm ở ô đang sáng.'],
  });
  // cảnh lớn: sân tập, quái làm theo đúng động tác vừa nghe
  const stage = k => `<svg viewBox="0 0 600 292" preserveAspectRatio="xMidYMid slice"><rect width="600" height="292" fill="#5b4fa8"/><path d="M90 0l70 232H20zM510 0l70 232H440z" fill="#fff" opacity=".12"/><path d="M300-20l170 262H130z" fill="#fff3a8" opacity=".25"/>
<path d="M0 216h600v76H0z" fill="#ff9ec4"/><path d="M0 216h600" stroke="${K}" stroke-width="5"/><g ${S}><rect x="34" y="136" width="70" height="104" rx="10" fill="#3b3672"/><circle cx="69" cy="206" r="22" fill="#8d80ab"/><circle cx="69" cy="158" r="11" fill="#8d80ab"/><rect x="496" y="136" width="70" height="104" rx="10" fill="#3b3672"/><circle cx="531" cy="206" r="22" fill="#8d80ab"/><circle cx="531" cy="158" r="11" fill="#8d80ab"/></g>
<g transform="translate(174 8) scale(2.52)"><g class="MV-m${k ? ' go' : ''}">${art(k || 'stand')}</g></g>${k ? '<text x="150" y="96" font-size="54" fill="#ffd23f">♪</text><text x="420" y="82" font-size="62" fill="#7fe0d0">♫</text>' : ''}</svg>`;

  G.K3.english({
    id: 'moves', title: 'Quái Tập Thể Dục', icon: '🤸', skill: 'en.lenh',
    css: '.MV-m{transform-origin:50px 92px}.MV-m.go{animation:MV-bop .42s ease-in-out infinite alternate}@keyframes MV-bop{from{transform:none}to{transform:translateY(-5px) scale(1.03,.98)}}',
    lead: 'Quái phải làm động tác nào? Con nghe rồi chọn nhé.',
    hello: h => [`Chào ${h}! Quái Con muốn tập thể dục bằng tiếng Anh.`, 'Con nghe rồi chỉ cho Quái Con nhé. Con đứng lên làm theo cũng được.'],
    end: 'Quái Con tập giỏi quá, nhờ con nghe tiếng Anh giỏi đó!',
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#7f6fd1"/><g fill="#fff" opacity=".1"><path d="M120-20l220 640H-40zM1160-20l150 640H900z"/></g>${G.K3.stars(40, 420, 11)}<path d="M0 600h1280v200H0z" fill="#4e4391"/><path d="M0 600h1280" stroke="${K}" stroke-width="6"/><g fill="#5c50a3"><path d="M160 604h200L240 800H-20zM560 604h180l40 196H520zM940 604h180l200 196h-260z"/></g></svg>`,
    pics, listens, stage: () => stage(), stageOk: k => stage(M[k] ? k : 'jump'),
    orders: [
      seq('dau-vo-dam', 'Đầu, vỗ tay, giậm chân', ['head', 'clap', 'stomp']), seq('mui-nhay-ngoi', 'Mũi, nhảy, ngồi', ['nose', 'jump', 'sit']),
      seq('vay-quay-goi', 'Vẫy tay, quay, đầu gối', ['wave', 'turn', 'knees']), seq('dam-tai-vo', 'Giậm chân, tai, vỗ tay', ['stomp', 'ears', 'clap']),
    ],
    plan: (L, O) => { const b = G.shuffle(BODY.slice()), a = G.shuffle(ACT.slice()), o = G.shuffle(['dau-vo-dam', 'mui-nhay-ngoi', 'vay-quay-goi', 'dam-tai-vo']); return [L(b[0]), L(a[0]), L(b[1]), L(a[1]), O(o[0]), L(b[2]), L(a[2]), O(o[1])]; },
  });
})();


// ===== Bài "Ba Chú Heo Xây Nhà" (id: pigs, Chương 3) — nghe truyện cổ tích bằng tiếng Anh: vật liệu, số lượng, sói ở đâu, đang làm gì =====
// Truyện dân gian Anh, kể lại bằng câu riêng. Cần lessons3_1enkit.js.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  // heo đứng, chân ở (0,0), cao khoảng 58
  const pig = (x, y, k = 1, shirt = '#5cc8ff') => `<g transform="translate(${x} ${y}) scale(${k})" ${S}><path d="M-8-8v7M8-8v7" stroke-width="8"/><path d="M-15-24q15-9 30 0l2 17q-17 7-34 0z" fill="${shirt}"/><path d="M-16-50l-4-10 13 4zM16-50l4-10-13 4z" fill="#ff9fb5"/><circle cy="-38" r="19" fill="#ffc0cf"/><ellipse cy="-33" rx="8" ry="6" fill="#ff9fb5"/><circle cx="-3" cy="-33" r="1.6" fill="${K}" stroke="none"/><circle cx="3" cy="-33" r="1.6" fill="${K}" stroke="none"/><circle cx="-8" cy="-42" r="2.4" fill="${K}" stroke="none"/><circle cx="8" cy="-42" r="2.4" fill="${K}" stroke="none"/><path d="M-5-24q5 4 10 0" fill="none" stroke-width="2.5"/></g>`;
  // đầu sói nhìn nghiêng sang phải, tâm (0,0)
  const head = (o = {}) => `<path d="M-16-12l-4-20 14 10zM0-18l6-17 8 17z" fill="#8a93a8"/><path d="M-20 2q-2-22 18-22 14 0 18 11l20 8q3 6-4 9l-18 4q-8 9-20 7Q-19 17-20 2z" fill="#a7b0c4"/><path d="M36-1l-3 6-6-3" fill="${K}"/>${o.zz ? '<path d="M3-5q4 4 8 0" fill="none"/>' : `<circle cx="8" cy="-7" r="3" fill="${K}" stroke="none"/><path d="M1-15l11 4" stroke-width="3.5"/>`}${o.blow ? '<ellipse cx="25" cy="10" rx="4.5" ry="5" fill="#5b2a3c"/>' : '<path d="M30 9q-9 5-17 1" fill="none"/>'}`;
  const wolf = (x, y, k = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})" ${S}><path d="M-14-16q-22 4-20-18 8 9 20 4z" fill="#8a93a8"/><path d="M-7-10v9M9-10v9" stroke-width="8"/><path d="M-16-6q-4-34 14-36 20 0 18 36-16 6-32 0z" fill="#8a93a8"/><path d="M-5-8q-1-22 8-23 7 4 5 23z" fill="#dfe4ee" stroke="none"/><g transform="translate(2 -50) scale(.86)">${head(o)}</g></g>`;
  const FILL = {
    straw: ['#ffe07a', '<path d="M24 50v36M32 54v32M40 50v36M60 54v32M68 50v36M76 54v32" stroke="#c99a1e" stroke-width="2.5"/>', '#f2c64a'],
    sticks: ['#c98a4b', '<path d="M20 58h60M20 68h60M20 78h60" stroke="#6b4423" stroke-width="3"/><path d="M30 50l-6 36M72 50l6 36" stroke="#6b4423" stroke-width="3"/>', '#8a5a3c'],
    bricks: ['#e2683c', '<path d="M20 58h60M20 68h60M20 78h60M34 48v10M54 48v10M70 48v10M27 58v10M72 58v10M34 68v10M68 68v10M27 78v10M74 78v10" stroke="#ffe2d0" stroke-width="2.5"/>', '#9b3d2a'],
  };
  const house = (m, x = 0, y = 0, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="20" y="46" width="60" height="42" fill="${FILL[m][0]}" ${S}/>${FILL[m][1]}<rect x="20" y="46" width="60" height="42" fill="none" ${S}/><path d="M10 48L50 14l40 34z" fill="${FILL[m][2]}" ${S}/>${m === 'straw' ? '<path d="M50 20l-26 24M50 20l-10 26M50 20l8 26M50 20l28 25" stroke="#c99a1e" stroke-width="2.5"/>' : ''}<path d="M42 88V68q8-9 16 0v20z" fill="#6b4423" ${S}/></g>`;
  const box = (sky, inner, g = '#7ed06a') => `<rect x="1.5" y="1.5" width="97" height="97" rx="16" fill="${sky}" stroke="${K}" stroke-width="3"/><path d="M3 82h94q0 14-14 14H17Q3 96 3 82z" fill="${g}"/>${inner}`;
  const wind = '<path d="M62 44q12-8 20 0t14-2M64 54h30M62 64q12 8 20 0t14 2" stroke="#4a9fe0" stroke-width="4" fill="none" stroke-linecap="round"/>';
  const N3 = [[50, 90, 1.25, '#5cc8ff'], [74, 88, 1, '#ffd23f'], [50, 64, .8, '#7ed957']];
  const pics = {
    straw: { a: box('#cdefff', house('straw')), en: 'The straw house.', vi: 'Đây là nhà bằng rơm.', t: 'straw' },
    sticks: { a: box('#cdefff', house('sticks')), en: 'The stick house.', vi: 'Đây là nhà bằng cành cây.', t: 'sticks' },
    bricks: { a: box('#cdefff', house('bricks')), en: 'The brick house.', vi: 'Đây là nhà bằng gạch.', t: 'bricks' },
    one: { a: box('#fff1c9', pig(...N3[0])), en: 'One pig.', vi: 'Đây là một chú heo.' },
    two: { a: box('#fff1c9', pig(28, 90, 1.05, '#5cc8ff') + pig(72, 90, 1.05, '#ffd23f')), en: 'Two pigs.', vi: 'Đây là hai chú heo.' },
    three: { a: box('#fff1c9', pig(50, 62, .85, '#7ed957') + pig(26, 92, .92, '#5cc8ff') + pig(74, 92, .92, '#ffd23f')), en: 'Three pigs.', vi: 'Đây là ba chú heo.' },
    blow: { a: box('#cdefff', wolf(36, 90, 1, { blow: 1 }) + wind), en: 'Blowing.', vi: 'Sói đang thổi thật mạnh.', t: 'blow' },
    run: { a: box('#cdefff', `<g transform="rotate(12 50 60)">${wolf(56, 88, .95)}</g><path d="M4 50h16M4 62h12M4 74h18" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/><path d="M12 90q4-8 10-2M26 92q4-8 10-2" fill="#fff" stroke="${K}" stroke-width="2"/>`), en: 'Running away.', vi: 'Sói đang chạy trốn.' },
    sleep: { a: box('#3b3672', `<path d="M80 10a13 13 0 1 0 10 20 11 11 0 0 1-10-20z" fill="#fff3c4"/><g ${S}><path d="M10 88q-4-26 24-28 22 0 24 28z" fill="#8a93a8"/><g transform="translate(58 72) scale(.95)">${head({ zz: 1 })}</g></g><text x="42" y="42" font-size="20" font-weight="900" fill="#fff">z</text><text x="30" y="28" font-size="15" font-weight="900" fill="#fff">z</text>`, '#3f7d5a'), en: 'Sleeping.', vi: 'Sói đang ngủ.' },
    roof: { a: box('#cdefff', house('bricks', 8, 18, .8) + wolf(48, 34, .46)), en: 'On the roof.', vi: 'Sói đang ở trên mái nhà.' },
    door: { a: box('#cdefff', house('bricks', -6, 6, .92) + wolf(74, 90, .82, { flip: 1 })), en: 'At the door.', vi: 'Sói đang ở trước cửa.' },
    pot: { a: box('#ffe2c4', `<g transform="translate(46 44)" ${S}>${head()}</g><path d="M14 56h72q2 34-18 36H32Q12 90 14 56z" fill="#5d6785" ${S}/><path d="M10 56h80" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M34 92l-6 5M66 92l6 5" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`, '#d9a877'), en: 'In the pot.', vi: 'Sói đang ở trong nồi.' },
    fall: { a: box('#cdefff', `<g transform="rotate(-14 50 80)"><path d="M12 66L48 42l36 24z" fill="${FILL.straw[2]}" ${S}/></g><path d="M12 88l16-14 10 10 14-16 12 14 14-10 12 16z" fill="${FILL.straw[0]}" ${S}/><path d="M20 30l8 6M74 24l-6 9M50 16v10M88 50l-9 3" stroke="#c99a1e" stroke-width="4" stroke-linecap="round"/>`), en: 'The house falls down.', vi: 'Nhà bị đổ rồi.', t: 'fall down' },
    safe: { a: box('#cdefff', house('bricks', 26, 16, .78) + pig(24, 90, .95, '#ffd23f') + `<path d="M3 60h8M3 70h6" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`), en: 'The pig runs to the brick house.', vi: 'Heo chạy tới nhà gạch.', t: 'run' },
  };
  const L = (k, q, key, mean, or, lv) => ({ k, q, key, mean, or, lv });
  const HO = ['straw', 'sticks', 'bricks'], NU = ['one', 'two', 'three'], WO = ['blow', 'run', 'sleep'], AT = ['roof', 'door', 'pot'], but = (a, k) => a.filter(x => x !== k);
  const listens = [
    L('straw', 'This house is made of straw.', 'straw', 'Nghĩa là rơm.', but(HO, 'straw'), 2), L('sticks', 'This house is made of sticks.', 'sticks', 'Nghĩa là cành cây.', but(HO, 'sticks'), 2), L('bricks', 'This house is made of bricks.', 'bricks', 'Nghĩa là gạch.', but(HO, 'bricks'), 2),
    L('one', 'I see one pig.', 'one', 'Nghĩa là một.', but(NU, 'one')), L('two', 'I see two pigs.', 'two', 'Nghĩa là hai.', but(NU, 'two')), L('three', 'I see three pigs.', 'three', 'Nghĩa là ba.', but(NU, 'three')),
    L('blow', 'The wolf is blowing.', 'blowing', 'Nghĩa là đang thổi.', but(WO, 'blow'), 2), L('run', 'The wolf is running away.', 'running away', 'Nghĩa là đang chạy trốn.', but(WO, 'run'), 2), L('sleep', 'The wolf is sleeping.', 'sleeping', 'Nghĩa là đang ngủ.', but(WO, 'sleep'), 2),
    L('roof', 'The wolf is on the roof.', 'on the roof', 'Nghĩa là ở trên mái nhà.', but(AT, 'roof'), 2), L('door', 'The wolf is at the door.', 'at the door', 'Nghĩa là ở trước cửa.', but(AT, 'door'), 2), L('pot', 'The wolf is in the pot.', 'in the pot', 'Nghĩa là ở trong nồi.', but(AT, 'pot'), 2),
  ];
  // cảnh lớn: ngôi nhà gạch xây dần, mỗi câu đúng thêm một hàng gạch, đủ thì có mái và cửa
  const stage = (n, moving) => {
    let w = '';
    for (let r = 0; r < Math.min(6, n); r++) for (let i = 0; i < 6; i++) w += `<rect x="${190 + i * 38 - (r % 2 ? 9 : 0)}" y="${222 - r * 22}" width="36" height="20" rx="3" fill="${(i + r) % 3 ? '#e2683c' : '#f0875c'}" stroke="${K}" stroke-width="3"${moving && r === n - 1 ? ` style="animation:PG-drop .5s ${i * .07}s backwards"` : ''}/>`;
    const roof = n >= 7 ? `<path d="M158 118L304 22l146 96z" fill="#9b3d2a" ${S} stroke-width="5"/>` : '', door = n >= 6 ? `<path d="M278 242v-62q26-26 52 0v62z" fill="#6b4423" ${S} stroke-width="4"/>` : '';
    return `<svg viewBox="0 0 600 292" preserveAspectRatio="xMidYMid slice"><rect width="600" height="292" fill="#cdefff"/><circle cx="66" cy="50" r="26" fill="#ffd23f"/><path d="M0 190q150-46 300-12t300-10v124H0z" fill="#a5e08f"/><path d="M0 242h600v50H0z" fill="#6cc65c"/>
<path d="M172 242h258" stroke="${K}" stroke-width="7" stroke-linecap="round"/>${w}${door}${roof}
<g ${S}>${[[478, 0], [516, 0], [497, 20]].map(([x, y]) => `<rect x="${x}" y="${222 - y}" width="36" height="20" rx="3" fill="#e2683c"/>`).join('')}<path d="M60 250l-10-46h84l-10 46z" fill="#c3cede"/><path d="M58 206q34-22 68 0" fill="#e8e0d4"/></g>${n >= 8 ? pig(120, 270, 1.7, '#5cc8ff') + pig(470, 274, 1.7, '#ffd23f') + pig(545, 270, 1.6, '#7ed957') : ''}</svg>`;
  };

  G.K3.english({
    id: 'pigs', title: 'Ba Chú Heo Xây Nhà', icon: '🐷', skill: 'en.truyen',
    css: '@keyframes PG-drop{from{transform:translateY(-90px);opacity:0}}',
    lead: 'Con nghe câu tiếng Anh, rồi chọn hình đúng nhé.',
    hello: h => [`Chào ${h}! Ba chú heo đang xây nhà.`, 'Có một con sói muốn thổi đổ nhà. Con nghe tiếng Anh rồi giúp heo nhé.'],
    end: 'Nhà gạch xây xong rồi, sói thổi mãi không đổ! Con giỏi lắm!',
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffd9b8"/><circle cx="1090" cy="190" r="70" fill="#fff1c9"/><g fill="#fff" opacity=".7"><ellipse cx="200" cy="220" rx="100" ry="30"/><ellipse cx="900" cy="150" rx="80" ry="24"/></g>
<g fill="#4f9a6a"><path d="M40 560l70-250 70 250zM150 580l60-200 60 200zM1080 570l70-260 70 260zM1190 590l60-210 60 210z"/></g><path d="M0 540q300-70 640-24t640-16v300H0z" fill="#a9d982"/><path d="M0 650q340-50 700-10t580-16v176H0z" fill="#7cc05e"/></svg>`,
    pics, listens, stage: n => stage(n), stageOk: (k, n) => stage(n, true),
    orders: [
      { id: 'banha', name: 'Ba ngôi nhà của heo', ask: 'Ba chú heo xây ba ngôi nhà. Con nghe rồi xếp theo thứ tự nhé.', pick: 'Ba chú heo xây ba ngôi nhà. Con chọn hàng đúng thứ tự nhé.',
        it: HO, en: ['First, the straw house.', 'Next, the stick house.', 'Last, the brick house.'], bad: ['Nhà rơm nhẹ và dễ làm nhất, nên heo làm trước tiên.', 'Nhà gạch lâu nhất và chắc nhất, nên heo làm sau cùng.'] },
      { id: 'cauchuyen', name: 'Kể lại chuyện ba chú heo', ask: 'Con nghe câu chuyện rồi xếp hình theo thứ tự nhé.', pick: 'Con nghe câu chuyện, rồi chọn hàng đúng thứ tự nhé.',
        it: ['blow', 'fall', 'safe'], en: ['First, the wolf blows.', 'Next, the house falls down.', 'Last, the pig runs to the brick house.'], bad: ['Sói phải thổi trước thì nhà mới đổ.', 'Nhà đổ rồi thì heo mới phải chạy đi.'] },
    ],
    plan: (L, O) => { const h = G.shuffle(HO.slice()), a = G.shuffle(AT.slice()), one = x => L(G.shuffle(x.slice())[0]); return [one(NU), L(h[0]), L(h[1]), O('banha'), one(WO), L(a[0]), L(a[1]), O('cauchuyen')]; },
  });
})();

