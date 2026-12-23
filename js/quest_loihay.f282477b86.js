// ===== Nhiệm vụ "Trạm Lời Hay" (loihay) — nói và nghe: chọn lời hợp cảnh, xếp lượt nói, nghe hết rồi mới nói, sửa lời, trả lời đủ câu =====
// Thẻ lời nói: chạm để nghe và chọn thử, đổi ý được, bấm dấu tích mới chốt.
(function () {
  G.learn.SKILLS['tv.noinghe'] = 'Nói và nghe: chào hỏi, cảm ơn, xin lỗi, nhờ giúp, hỏi lại';
  const { pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];

  // ---- người: đầu và vai, ba nét mặt (w chờ, j vui, s chưa vui)
  const two = f => f(-1) + f(1);
  const W = {
    ong: ['ông', '#ffdcbc', '#6fa8dc', `<path d="M36 70Q34 44 50 34q-6 22 -4 40zM124 70Q126 44 110 34q6 22 4 40z" fill="#fff" ${L}/>`, `<path d="M56 98q12 -12 24 -3q12 -9 24 3q-10 8 -24 2q-14 6 -24 -2z" fill="#fff" ${L} stroke-width="3"/>${two(d => `<circle cx="${80 + d * 18}" cy="74" r="14" fill="none" ${L} stroke-width="3"/>`)}<path d="M76 72q4 -3 8 0" fill="none" ${L} stroke-width="3"/>`],
    ba: ['bà', '#ffdcbc', '#b48cf2', `<circle cx="80" cy="20" r="17" fill="#d5d3de" ${L}/><path d="M36 80Q30 28 80 28t44 52q-8 -30 -44 -34q-36 4 -44 34z" fill="#d5d3de" ${L}/>`, two(d => `<circle cx="${80 + d * 18}" cy="74" r="14" fill="none" ${L} stroke-width="3"/>`)],
    co: ['cô', '#ffe0c4', '#ff8fb0', `<path d="M36 78Q30 26 80 26t44 52q-4 -20 -20 -28q-30 8 -54 0q-10 8 -14 28z" fill="#4a2f28" ${L}/>`, ''],
    chu: ['chú', '#f6c9a0', '#58b86a', `<path d="M36 66Q34 30 80 28t44 38q-10 -14 -16 -16q-30 6 -56 0q-8 4 -16 16z" fill="#33303f" ${L}/><path d="M34 46Q40 14 80 14t46 32z" fill="#ffb13d" ${L}/><path d="M28 47h104" ${L} stroke-width="8"/>`, ''],
    ban: ['bạn', '#ffe0c4', '#ffc93d', `<path d="M36 72Q30 28 80 26t44 46q-8 -14 -14 -20q-10 6 -18 -4q-14 10 -28 2q-14 4 -28 22z" fill="#6b3d22" ${L}/>`, ''],
    ban2: ['bạn', '#f6c9a0', '#5fc6a4', `<circle cx="30" cy="60" r="16" fill="#33303f" ${L}/><circle cx="130" cy="60" r="16" fill="#33303f" ${L}/><path d="M36 72Q30 28 80 26t44 46q-14 -22 -44 -24q-30 2 -44 24z" fill="#33303f" ${L}/>`, ''],
  };
  const face = k => { const [, f, s, h, x] = W[k]; return `<svg viewBox="0 0 160 170"><path d="M20 170q2 -48 60 -48t60 48z" fill="${s}" ${L}/>${k === 'co' ? `<path d="M34 78q-8 44 6 56h80q14 -12 6 -56z" fill="#4a2f28" ${L}/>` : ''}<ellipse cx="80" cy="80" rx="44" ry="42" fill="${f}" ${L}/>${h}${x}${two(d => `<circle cx="${80 + d * 31}" cy="93" r="7" fill="#ff8fa3" opacity=".6"/>`)}<g class="w">${two(d => `<circle cx="${80 + d * 18}" cy="75" r="5.500" fill="${K}"/>`)}<path d="M70 106q10 6 20 0" fill="none" ${L}/></g><g class="j">${two(d => `<path d="M${72 + d * 18} 77q8 -11 16 0" fill="none" ${L} stroke-width="5"/>`)}<path d="M64 102q16 22 32 0z" fill="#b8324a" ${L}/></g><g class="s">${two(d => `<circle cx="${80 + d * 18}" cy="77" r="5.500" fill="${K}"/><path d="M${80 + d * 10} 60l${d * 16} 5" ${L}/>`)}<path d="M70 110q10 -9 20 0" fill="none" ${L}/></g></svg>`; };

  // ---- lời nói: [câu, hình, loại lời, nói với ai]
  const ACT = {
    chao: ['👋', 'Lời chào là khi mình gặp nhau.'], camon: ['💝', 'Lời cảm ơn là khi được tặng, được giúp.'], xinloi: ['🙇', 'Lời xin lỗi là khi mình lỡ làm sai.'],
    ngu: ['🌙', 'Lời chúc ngủ ngon là trước giờ đi ngủ.'], nho: ['🤲', 'Lời nhờ là khi mình cần giúp.'], lai: ['👂', 'Lời hỏi lại là khi nghe chưa rõ.'],
  };
  const V = { chao: 'chào', camon: 'cảm ơn', xinloi: 'xin lỗi' }, NHO = { chu: 'Chú lấy giúp con với ạ.', ba: 'Bà mở giúp con với ạ.' };
  const U = (a, w) => ({ a, w, e: ACT[a][0], t: a === 'nho' ? NHO[w] : a === 'lai' ? 'Cô nói lại giúp con với ạ.' : a === 'ngu' ? 'Con chúc ông ngủ ngon ạ.' : w === 'ban' ? `Tớ ${V[a]} bạn.` : `Con ${V[a]} ${W[w][0]} ạ.` });
  const toWho = w => `Lời này để nói với ${W[w][0]}.`;
  // cảnh: [khoá, người, hình, câu tả, lời đúng, hai lời chưa hợp] (mức 1 chỉ lấy lời chưa hợp đầu)
  const SCENE = [
    ['cam', 'ba', '🍊', 'Bà tặng con một quả cam.', 'camon', ['xinloi', 'ba'], ['camon', 'chu']],
    ['nuoc', 'ban', '💦', 'Con lỡ làm đổ nước của bạn.', 'xinloi', ['camon', 'ban'], ['chao', 'ban']],
    ['cong', 'co', '🏫', 'Buổi sáng, con gặp cô ở cổng trường.', 'chao', ['xinloi', 'co'], ['chao', 'ong']],
    ['ngu', 'ong', '🛏️', 'Tối rồi, con chào ông để đi ngủ.', 'ngu', ['xinloi', 'ong'], ['camon', 'ong']],
    ['bong', 'chu', '🎈', 'Bóng bay cao quá, con nhờ chú lấy.', 'nho', ['xinloi', 'chu'], ['nho', 'ba']],
    ['but', 'ban', '✏️', 'Bạn cho con mượn bút chì.', 'camon', ['xinloi', 'ban'], ['camon', 'co']],
    ['hop', 'ba', '🫙', 'Nắp lọ chặt quá, con nhờ bà mở.', 'nho', ['xinloi', 'ba'], ['nho', 'chu']],
  ];
  // chuyện của bạn, nghe từng lượt; [lời đáp hợp, lời chưa hợp…]
  const TALK = {
    voi: ['ban', ['Hôm qua tớ đi vườn thú.', 'Tớ thấy một con voi to.', 'Còn bạn thích con gì?'], ['🐘', '🐘', '❓'], [['🐱', 'Tớ thích con mèo.'], ['🚲', 'Tớ đi bằng xe đạp.'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn hỏi con thích con vật nào.'],
    xe: ['ban2', ['Sáng nay tớ dậy sớm.', 'Bố đưa tớ đi học.', 'Còn bạn đi học bằng gì?'], ['⏰', '👨‍👧', '❓'], [['🚲', 'Tớ đi bằng xe đạp.'], ['🐱', 'Tớ thích con mèo.'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn hỏi con đi học bằng gì.'],
    nga: ['ban', ['Hôm qua tớ chạy ở sân.', 'Tớ bị ngã một cái.', 'Chân tớ vẫn còn đau.'], ['🏃', '🤕', '🩹'], [['🤗', 'Bạn ngồi nghỉ đi, tớ giúp nhé.'], ['🎉', 'Vui quá, chúc mừng bạn!'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn đang đau. Mình hỏi thăm bạn nhé.'],
  };
  // hội thoại: hai người nói luân phiên
  const DIA = {
    but: ['ban', 'ban2', [['✏️', 'Bạn cho tớ mượn bút nhé?'], ['👌', 'Ừ, bút đây.'], ['💝', 'Tớ cảm ơn bạn.'], ['😊', 'Không có gì đâu.']]],
    khoe: ['ban', 'co', [['👋', 'Con chào cô ạ.'], ['💬', 'Cô chào con. Con khoẻ không?'], ['💪', 'Con khoẻ ạ.'], ['😊', 'Thế thì cô vui lắm.']]],
    chan: ['ban2', 'ban', [['🦶', 'Ôi, bạn giẫm vào chân tớ!'], ['🙇', 'Tớ xin lỗi bạn.'], ['👌', 'Không sao đâu.'], ['⚽', 'Vậy mình chơi tiếp nhé!']]],
  };
  const FIX = { nuoc: ['ba', '🥤', 'Bà ơi,', 'bà lấy nước giúp con', 'Bà ơi, bà lấy nước giúp con với ạ.'], cua: ['chu', '🚪', 'Chú ơi,', 'chú mở cửa giúp con', 'Chú ơi, chú mở cửa giúp con với ạ.'] };
  const FULL = {
    qua: ['Con thích ăn quả gì?', '🍽️', ['🍌', 'Con thích ăn quả chuối ạ.'], ['🍌', 'Chuối.'], ['🧩', 'Con thích chơi xếp hình ạ.']],
    choi: ['Con thích chơi gì?', '🧸', ['🧩', 'Con thích chơi xếp hình ạ.'], ['🧩', 'Xếp hình.'], ['🍌', 'Con thích ăn quả chuối ạ.']],
  };
  const VOL = [['👶', 'Em bé đang ngủ.', 0], ['📚', 'Con ở trong thư viện.', 0], ['🙋', 'Con phát biểu trước lớp.', 1], ['🏞️', 'Con gọi bạn ở xa.', 1]];
  const RUDE = 'Này!', FAST = 'nhanh lên!', SOFT = 'với ạ.';
  const P = {
    say: 'Con nên nói lời nào?', tip: 'Con chạm từng thẻ để nghe nhé.', notyet: 'Lời này để dành lúc khác nhé.', yay: 'Lời của con làm người nghe vui!',
    who: 'Lời này nói với ai?', listen: 'Con chạm cái tai, nghe bạn nói hết nhé.', reply: 'Bạn nói xong rồi. Con đáp lời nào?', early: 'Bạn chưa nói xong. Mình nghe hết đã nhé.',
    order: 'Con xếp các lời nói cho đúng lượt nhé.', first: 'Lời nào mở đầu câu chuyện?', next: 'Nghe lời này xong thì đáp lại thế nào?', turn: 'Lời này chưa tới lượt.',
    noisy: 'Cô dặn con, nhưng ồn quá, con nghe không rõ.', heard: 'Con nghe rõ rồi ạ.', nothear: 'Con chưa nghe rõ mà. Mình hỏi lại nhé.',
    fix: 'Con đổi thành lời hay hơn nhé.', call: 'Mình gọi người lớn trước nhé.', soft: 'Cuối câu, mình nói thật nhẹ nhàng nhé.',
    full: 'Câu nào trả lời đúng và đầy đủ?', short: 'Lời này hơi ngắn. Mình nói cả câu nhé.',
    vol: 'Lúc này con nói khẽ hay nói to?', v0: 'Ở đây cần yên tĩnh, mình nói khẽ.', v1: 'Mình nói to và rõ để mọi người nghe.',
    end: 'Cả trạm đều vui! Con nói hay và nghe giỏi lắm!',
  };

  const CSS = `
.LH-sc{display:flex;align-items:center;gap:34px}
.LH-p{width:250px;height:266px;flex:none}.LH-p svg{width:100%;height:100%;overflow:visible}
.LH-p .j,.LH-p .s,.LH-p.joy .w,.LH-p.sad .w{display:none}.LH-p.joy .j,.LH-p.sad .s{display:inline}
.LH-p.joy{animation:LH-hop .45s ease-in-out infinite alternate}
@keyframes LH-hop{to{transform:translateY(-16px)}}
.LH-b{position:relative;min-width:220px;height:200px;box-sizing:border-box;background:#fff;border:6px solid ${K};border-radius:40px;padding:10px 26px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:118px;line-height:1.2}
.LH-b::before{content:"";position:absolute;left:-19px;top:50%;width:26px;height:26px;margin-top:-13px;background:#fff;border:solid ${K};border-width:0 0 6px 6px;transform:rotate(45deg)}
.LH-b.th::before{display:none}
.LH-b small{font-size:76px;letter-spacing:4px}
.q_loihay3 .K3-card.Q-ok{width:124px}
.K3-card.LH-c{width:184px;min-width:0;height:206px;padding:8px 10px;font-size:24px;line-height:1.15;white-space:normal;text-align:center;gap:6px;border-radius:34px}
.K3-card.LH-c b{font-size:76px;line-height:1.15;font-weight:400}
.K3-card.LH-c::after{content:"🔊";position:absolute;right:8px;top:6px;font-size:22px}
.K3-card.LH-c.sel{background:#ffe680;transform:translateY(-10px);outline:6px solid #ff9f1f}
.LH-ear{width:130px;height:130px;border-radius:50%;background:#8fe0ff;border:6px solid ${K};box-shadow:0 8px 0 ${K};font-size:74px;line-height:1;padding:0;flex:none}
.LH-ear.off{visibility:hidden}
.q_loihay3 .K3-cards{gap:20px}
.LH-row{display:flex;gap:14px;align-items:flex-end}
.LH-sl{width:164px;display:flex;flex-direction:column;align-items:center;gap:6px}
.LH-sl .LH-p{width:104px;height:110px}.LH-sl.r .LH-p{transform:none}
.LH-sl i{display:flex;width:160px;height:176px;border:6px dashed #8d80ab;border-radius:30px;background:rgba(255,255,255,.75);box-sizing:border-box;align-items:center;justify-content:center;font-style:normal;font-size:60px;font-weight:900;color:#b5a9cc}
.K3-card.LH-c.d{width:142px;height:166px;font-size:18px;padding:4px 6px;border-width:5px;border-radius:26px;box-shadow:none;color:${K}}
.K3-card.LH-c.d b{font-size:42px}
.LH-pool{height:178px;display:flex;gap:12px;justify-content:center}
.LH-dc{display:flex;flex-direction:column;align-items:center;gap:22px;padding-bottom:10px}
.LH-fx{display:flex;align-items:center;gap:14px}
.LH-col{display:flex;flex-direction:column;gap:18px}
.LH-t{width:214px;height:104px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 7px 0 ${K};font:900 30px/1.1 Nunito,Arial,sans-serif;color:${K};padding:4px 8px}
.LH-t.sel{background:#ffe680;outline:6px solid #ff9f1f}
.LH-mid{width:230px;font-size:30px;line-height:1.2;font-weight:900;text-align:center;background:#d8f0ff;border:6px solid ${K};border-radius:28px;padding:22px 10px;box-sizing:border-box}
.q_loihay3 .LH-it{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:28px}.LH-it b{font-size:92px;line-height:1.15;font-weight:400}
.q_loihay3 .Q-bin .LH-p{width:128px;height:128px}
.q_loihay3 .Q-bin .LH-v{font-size:96px;line-height:1.2}
.LH-end{margin:auto;display:flex;gap:6px}.LH-end .LH-p{width:160px;height:170px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeeff"/><circle cx="1010" cy="60" r="0"/><g fill="#fff"><ellipse cx="150" cy="190" rx="90" ry="30"/><ellipse cx="190" cy="168" rx="50" ry="30"/><ellipse cx="1180" cy="370" rx="80" ry="26"/><ellipse cx="1150" cy="350" rx="44" ry="26"/></g><path d="M0 560q200 -110 420 -30t460 -20t400 10v280H0z" fill="#b9e6a0"/><path d="M0 650h1280v150H0z" fill="#e6cfa8"/><path d="M0 650h1280" stroke="${K}" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 180 - 20} 800l60 -150" stroke="#cdb287" stroke-width="5"/>`).join('')}<g ${L}><path d="M60 650V400M200 650V400" stroke-width="10"/><path d="M30 400h200l-28 -52H58z" fill="#ff8f7a"/><path d="M1190 650V470" stroke-width="10"/><path d="M1130 420h120q14 0 14 14v44q0 14 -14 14h-70l-26 24v-24h-24q-14 0 -14 -14v-44q0 -14 14 -14z" fill="#ffd23f"/><path d="M1176 446q-12 -12 -20 0q-4 12 20 26q24 -14 20 -26q-8 -12 -20 0z" fill="#ff5c7a" transform="translate(14 -4)"/></g></svg>`;

  function rounds(c, lv) {
    let tipped = false;
    const person = k => G.el('div', 'LH-p', face(k)), mood = (p, m) => { p.classList.remove('joy', 'sad'); if (m) p.classList.add(m); };
    const cardOf = (o, small) => { const b = G.el('button', 'K3-card LH-c' + (small ? ' d' : ''), `<b>${o.e}</b><span>${o.t}</span>`); b._o = o; b.setAttribute('aria-label', o.t); return b; };
    // đọc khi bé chạm: khoá tạm các nút cho tới khi đọc xong
    const talk = async t => { const els = [...c.root.querySelectorAll('.Q-ctl,.Q-ok,.K3-ear')].filter(e => !e.disabled); c.lock(els, true); await c.say(t); c.lock(els, false); };
    const tip = async re => { if (!re && !tipped) { tipped = true; await c.say(P.tip); } };

    // ---- chọn lời: thẻ nghe thử rồi mới chốt. q: { key, label, p, scene, opts (đầu là đúng), ask, why(o) , yes, extra: { build, early, hearAll } }
    const speak = q => {
      let cards = [], row, sel = null; const x = q.extra;
      const mark = b => { sel = b; cards.forEach(e => e.classList.toggle('sel', e === b)); if (!b) mood(q.p); };
      const mix = () => { const was = cards.map(e => [...row.children].indexOf(e)); let n = G.shuffle([...cards]); for (let i = 0; i < 20 && was[0] >= 0 && n.indexOf(cards[0]) === was[0]; i++) n = G.shuffle([...cards]); n.reverse().forEach(e => row.prepend(e)); };
      return c.make({
        key: q.key, label: q.label,
        build(host, api) { row = api.row; host.append(q.scene); cards = q.opts.map(o => { const b = cardOf(o); row.appendChild(b); return api.on(b, () => { mark(b); return talk(o.t); }); }); mix(); if (x) x.build(api); },
        ready: () => !!sel,
        check: () => x && !x.done() ? { early: true, el: sel } : sel === cards[0] || { o: sel._o, el: sel },
        reset() { mark(null); mix(); },
        wrong() { mark(cards[1]); }, async solve(fast) { if (x) await x.all(fast); mark(cards[0]); if (!fast) await c.say(cards[0]._o.t); },
        ask: async re => { await q.ask(re); await tip(re); },
        explain: async r => { if (r.early) return c.say(P.early); mood(q.p, 'sad'); await c.lit(r.el, [r.o.t, ...q.why(r.o)]); mood(q.p); if (q.recall) await c.say(q.recall); },
        brief: r => c.say(r.early ? P.early : q.why(r.o)),
        after: async () => { mood(q.p, 'joy'); G.sfx('pop'); await c.say(q.yes || P.yay); },
      });
    };
    const bubble = (p, h, th) => { const s = G.el('div', 'LH-sc'); const b = G.el('div', 'LH-b' + (th ? ' th' : ''), h); s.append(p, b); return s; };

    const scene = ([id, w, e, t, a, n1, n2]) => () => {
      const p = person(w);
      return speak({ key: 'canh-' + id, label: t, p, scene: bubble(p, e, true), opts: [U(a, w), U(...n1), U(...n2)].slice(0, lv === 1 ? 2 : 3), ask: () => c.say([t, P.say]), why: o => o.w !== w ? [toWho(o.w)] : [ACT[o.a][1], P.notyet], recall: t });
    };
    const again = () => { const p = person('co'); return speak({ key: 'hoi-lai', label: 'Nghe không rõ thì hỏi lại', p, scene: bubble(p, '🚜<small>❓</small>'), opts: [U('lai', 'co'), { e: '👍', t: P.heard, h: 1 }, U('camon', 'co')], ask: () => c.say([P.noisy, P.say]), why: o => o.h ? [P.nothear] : [ACT.camon[1], P.nothear], yes: ACT.lai[1] }); };
    const full = id => () => { const [t, e, a, b, d] = FULL[id], p = person('co'); return speak({ key: 'du-cau-' + id, label: 'Trả lời đủ câu: ' + t, p, scene: bubble(p, e + '<small>❓</small>'), opts: [a, b, d].map(([e, t], i) => ({ e, t, i })), ask: () => c.say([t, P.full]), why: o => [o.i === 1 ? P.short : P.notyet], recall: t }); };

    // ---- nghe hết lượt bạn rồi mới đáp
    const listen = id => () => {
      const [w, parts, em, ans, hint] = TALK[id], p = person(w), s = bubble(p, '<small>💬</small>'), b = s.lastChild, ear = G.el('button', 'LH-ear', '👂'); s.append(ear); ear.setAttribute('aria-label', 'Nghe tiếp'); let n = 0;
      const show = () => { b.innerHTML = em[n - 1] + (n < parts.length ? '<small>…</small>' : ''); ear.classList.toggle('off', n >= parts.length); if (id === 'nga' && n > 1) mood(p, 'sad'); };
      const step = async quiet => { n++; show(); if (!quiet) await c.say(parts[n - 1]); };
      return speak({
        key: 'nghe-het-' + id, label: 'Nghe bạn nói hết rồi đáp: ' + parts[2], p, scene: s, opts: ans.slice(0, lv === 1 ? 2 : 3).map(([e, t]) => ({ e, t })),
        ask: async re => { if (n >= parts.length) return c.say([...parts, P.reply]); if (re) for (const x of parts.slice(0, n)) await c.say(x); await c.say(P.listen); },
        why: () => [P.notyet, hint],
        extra: { done: () => n >= parts.length, all: async fast => { while (n < parts.length) await step(fast); }, build: api => api.on(ear, async () => { if (n >= parts.length) return; n++; show(); await talk(n < parts.length ? parts[n - 1] : [parts[n - 1], P.reply]); }) },
      });
    };

    // ---- xếp hội thoại đúng lượt
    const dialog = (id, n) => () => {
      const [w1, w2, all] = DIA[id], D = all.slice(0, n); let slots, pool, cards, ps;
      const within = s => s.querySelector('.LH-c'), home = () => G.shuffle([...cards]).forEach(b => pool.appendChild(b)), put = (b, i) => { slots[i].textContent = ''; slots[i].appendChild(b); };
      const tidy = () => slots.forEach((s, i) => { if (!within(s)) s.textContent = i + 1; });
      return c.make({
        key: `luot-${id}-${n}`, label: `Xếp ${n} lượt nói: ${D[0][1]}`,
        build(host, api) {
          const box = G.el('div', 'LH-dc'), row = G.el('div', 'LH-row'); pool = G.el('div', 'LH-pool');
          ps = []; slots = D.map((_, i) => { const s = G.el('div', 'LH-sl', '<i></i>'), p = person(i % 2 ? w2 : w1); ps.push(p); s.prepend(p); row.appendChild(s); return s.querySelector('i'); });
          cards = D.map(([e, t], i) => { const b = cardOf({ e, t, i }, true); return api.on(b, () => { if (b.parentNode === pool) { const k = slots.findIndex(s => !within(s)); put(b, k); } else { pool.appendChild(b); } tidy(); return talk(t); }); });
          box.append(row); host.append(box); api.row.appendChild(pool); home(); tidy();
        },
        ready: () => slots.every(within),
        check() { const i = slots.findIndex((s, i) => within(s)._o.i !== i); return i < 0 || { i, el: within(slots[i]) }; },
        reset() { home(); tidy(); }, wrong() { home(); cards.forEach((b, i) => put(b, (i + 1) % n)); },
        async solve(fast) { home(); tidy(); for (let i = 0; i < n; i++) { put(cards[i], i); if (!fast) { G.sfx('pop'); await c.say(D[i][1]); } } },
        ask: async re => { await c.say(P.order); await tip(re); },
        explain: async r => { await c.lit(r.el, [D[r.el._o.i][1], P.turn]); if (r.i) await c.lit(cards[r.i - 1], [D[r.i - 1][1], P.next]); else await c.say(P.first); },
        brief: () => c.say(P.turn),
        after: async () => { for (let i = 0; i < n; i++) { mood(ps[i], 'joy'); await c.lit(cards[i], D[i][1]); } await c.say(P.yay); },
      });
    };

    // ---- sửa lời: đổi mảnh đầu và mảnh cuối
    const fix = id => () => {
      const [w, e, call, mid, whole] = FIX[id], p = person(w), T = [[call, RUDE], [mid], [SOFT, FAST]], cur = [1, 0, 1]; let B = [], say;
      const show = () => { B.forEach(b => b.classList.toggle('sel', cur[b._s] === b._i)); }, line = () => [T[0][cur[0]], mid, T[2][cur[2]]];
      const set = (a, z) => { cur[0] = a; cur[2] = z; show(); };
      return c.make({
        key: 'sua-loi-' + id, label: 'Sửa thành lời hay: ' + whole,
        build(host, api) {
          const top = bubble(p, e, true), f = G.el('div', 'LH-fx'), col = s => { const k = G.el('div', 'LH-col'); G.shuffle(T[s].map((t, i) => { const b = G.el('button', 'LH-t', t); b._s = s; b._i = i; api.on(b, () => { cur[s] = i; show(); return talk(t); }); B.push(b); return b; })).forEach(b => k.appendChild(b)); return k; };
          f.append(col(0), G.el('div', 'LH-mid', mid), col(2)); top.style.zoom = '.8'; host.style.justifyContent = 'flex-start'; host.append(top); f.style.marginBottom = '6px'; host.append(f); show(); mood(p, 'sad');
        },
        check: () => cur[0] ? { call: 1 } : cur[2] ? { end: 1 } : true, reset() { set(1, 1); mood(p, 'sad'); }, wrong() { set(Math.random() < .5 ? 0 : 1, 1); },
        async solve(fast) { set(0, 0); if (!fast) await c.say(whole); },
        ask: async () => { await c.say([...line(), P.fix]); },
        explain: async r => { await c.lit(B.find(b => b._s === (r.call ? 0 : 2) && b._i === 1), r.call ? [RUDE, P.call] : [FAST, P.soft]); }, brief: r => c.say(r.call ? P.call : P.soft),
        after: async () => { mood(p, 'joy'); await c.say([whole, P.yay]); },
      });
    };

    // ---- lời này nói với ai; nói khẽ hay nói to
    const item = (e, t) => `<span class="LH-it"><b>${e}</b><span>${t}</span></span>`;
    const whom = ws => () => {
      const all = ws.flatMap(w => ['chao', 'camon', 'xinloi'].map(a => U(a, w))), must = ws.map(w => one(all.filter(u => u.w === w))), its = [...must, ...some(all.filter(u => !must.includes(u)), 4 - ws.length)];
      return c.sort({ key: 'noi-voi-' + ws.length, label: 'Lời này nói với ai: ' + ws.map(w => W[w][0]).join(', '), bins: ws.map(w => ({ id: w, html: `<span class="LH-p">${face(w)}</span>${W[w][0]}` })), items: its.map(u => ({ u, bin: u.w, html: item(u.e, u.t) })), ask: () => c.say(P.who), show: i => c.say(i.u.t), explain: (i, b, api) => c.lit(api.el, [i.u.t, toWho(i.bin)]), brief: i => c.say(toWho(i.bin)), after: () => c.say(P.yay) });
    };
    const volume = () => c.sort({ key: 'giong-noi', label: 'Nói khẽ hay nói to', bins: [{ id: 0, html: '<span class="LH-v">🤫</span>Nói khẽ' }, { id: 1, html: '<span class="LH-v">📣</span>Nói to' }], items: VOL.map(([e, t, v]) => ({ t, bin: v, html: item(e, t) })), ask: () => c.say(P.vol), show: i => c.say(i.t), explain: (i, b, api) => c.lit(api.el, [i.t, P['v' + i.bin]]), brief: i => c.say(P['v' + i.bin]) });

    const S = G.shuffle([...SCENE]), d = G.shuffle(Object.keys(DIA)), old = some(['ong', 'ba', 'co', 'chu'], 3);
    if (lv === 1) { const a = S[0], b = S.find(x => x[4] !== a[4]), e = S.find(x => x[4] !== a[4] && x[4] !== b[4]); return [scene(a), whom([old[0], 'ban']), scene(b), listen(one(['voi', 'xe'])), scene(e)]; }
    if (lv === 2) { const a = S[0], b = S.find(x => x[4] !== a[4]); return [scene(a), dialog(d[0], 3), whom(old), listen(one(['voi', 'xe'])), scene(b), dialog(d[1], 3)]; }
    return [again, fix(one(Object.keys(FIX))), dialog(d[0], 4), full(one(Object.keys(FULL))), volume, listen('nga')];
  }

  G.Q.add({
    id: 'loihay', fresh: true, area: 'tv', skill: 'tv.noinghe', trains: ['kn.nghe', 'tv.cau'], title: 'Trạm Lời Hay', icon: '💬', who: '🧑‍✈️',
    story: (h, s) => `${h} ơi, ${s} ơi! Trạm này cần thật nhiều lời hay. Giúp mình với!`,
    goals: ['Mình tập chào, cảm ơn và xin lỗi nhé.', 'Mình tập nói đúng lượt, đúng người nhé.', 'Thử thách khó đây! Hỏi lại, sửa lời, nói đủ câu.'],
    end: P.end, css: CSS, bg: BG, rounds, finale: () => G.el('div', 'LH-end', ['ong', 'ba', 'co', 'chu', 'ban'].map(k => `<div class="LH-p joy">${face(k)}</div>`).join('')),
    lines: () => [...new Set([
      ...Object.values(P), ...['chao', 'camon', 'xinloi', 'lai'].map(a => ACT[a][1]), ...['ong', 'ba', 'co', 'chu', 'ban'].flatMap(w => [toWho(w), ...Object.keys(V).map(a => U(a, w).t)]), U('ngu', 'ong').t, U('nho', 'chu').t, U('nho', 'ba').t, U('lai', 'co').t,
      ...SCENE.map(s => s[3]), ...Object.values(TALK).flatMap(t => [...t[1], ...t[3].map(x => x[1]), t[4]]), ...Object.values(DIA).flatMap(d => d[2].map(x => x[1])),
      ...Object.values(FIX).flatMap(f => f.slice(2)), RUDE, FAST, SOFT, ...Object.values(FULL).flatMap(f => [f[0], ...f.slice(2).map(x => x[1])]), ...VOL.map(v => v[1]),
    ])],
  });
})();


// ===== Nhiệm vụ "Nông Trại Toán" (loivan) — bài toán có lời, kể bằng cảnh con vật chạy đến, chạy đi =====
(function () {
  const { pic } = G.K3, K = '#2b2140', N = G.NUM;
  const any = l => l[Math.floor(Math.random() * l.length)], sh = G.shuffle;
  const S = `stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`, eye = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${K}"/><circle cx="${x + 1.5}" cy="${y - 1.5}" r="1.5" fill="#fff"/>`;

  // con vật tự vẽ, quay mặt sang phải
  const PET = {
    ga: { name: 'gà con', svg: `<path d="M42 84v11M58 84v11" ${S} stroke="#e07a1a"/><circle cx="50" cy="54" r="33" fill="#ffd93b" ${S}/><path d="M46 21q-2-12 6-14q0 8 6 13" fill="#ffd93b" ${S}/><path d="M81 46l15 7-15 7z" fill="#ff8a2b" ${S}/><path d="M22 56q14 22 30 4q-14-10-30-4z" fill="#ffb92e" ${S}/><circle cx="66" cy="62" r="6" fill="#ff9d7a"/>${eye(66, 44)}` },
    vit: { name: 'vịt con', svg: `<path d="M38 86v9M54 86v9" ${S} stroke="#e07a1a"/><path d="M8 52q8 36 40 36q34 0 30-34a22 22 0 1 0-36-14q0 18-12 20q-14 0-22-8z" fill="#fff" ${S}/><path d="M82 30h15q0 12-16 12z" fill="#ff8a2b" ${S}/><path d="M26 64q14 18 30 2q-14-9-30-2z" fill="#cfe8ff" ${S}/>${eye(68, 28)}` },
    heo: { name: 'heo con', svg: `<path d="M30 78v14M44 80v12M62 80v12" ${S} stroke-width="9"/><path d="M12 46q-10-4-5-12" fill="none" ${S} stroke="#e0709a"/><ellipse cx="44" cy="58" rx="34" ry="27" fill="#ffb3cb" ${S}/><path d="M54 26l2-16 14 11zM84 26l4-15-14 9z" fill="#ff8fb3" ${S}/><circle cx="70" cy="42" r="23" fill="#ffc4d7" ${S}/><ellipse cx="78" cy="49" rx="11" ry="8" fill="#ff8fb3" ${S}/><circle cx="75" cy="49" r="2" fill="${K}"/><circle cx="82" cy="49" r="2" fill="${K}"/>${eye(62, 36)}${eye(79, 35)}` },
    cuu: { name: 'cừu con', svg: `<path d="M30 76v17M46 78v15M60 76v17" ${S} stroke-width="8"/><path d="M14 62q-10-12 4-20q0-16 16-14q10-12 22 0q16-2 16 14q10 10 0 20q0 14-16 12q-10 10-22 0q-18 4-20-12z" fill="#fff" ${S}/><ellipse cx="76" cy="44" rx="15" ry="18" fill="#6b5a7d" ${S}/><path d="M62 34q-12-2-12 8q8 4 13-2z" fill="#6b5a7d" ${S}/><path d="M66 28q8-12 20 0" fill="#fff" ${S}/><circle cx="74" cy="42" r="5" fill="#fff"/><circle cx="85" cy="42" r="4" fill="#fff"/><circle cx="75" cy="43" r="2.5" fill="${K}"/><circle cx="86" cy="43" r="2" fill="${K}"/>` },
  };
  const IDS = Object.keys(PET), chu = k => `chú ${PET[k].name}.`, askAll = k => `Cô muốn biết có tất cả mấy chú ${PET[k].name}.`, need = k => `Số này đếm ${PET[k].name}, nên mình cần dùng.`;
  const P = {
    san: 'Trên sân có', chuong: 'Trong chuồng có', them: 'Rồi thêm', roi: 'Rồi', den: 'chú nữa chạy đến.', vao: 'chú nữa chạy vào chuồng.', di: 'chú chạy đi chơi.', ra: 'chú chạy ra ngoài.',
    qSan: 'Bây giờ trên sân có mấy chú?', qCon: 'Trên sân còn lại mấy chú?', qTat: 'Có tất cả mấy chú?', qTrong: 'Trong chuồng còn lại mấy chú?', qCuoi: 'Cuối cùng trong chuồng có mấy chú?', qDau: 'Lúc đầu trong chuồng có mấy chú?',
    bi: 'Trong chuồng có một số chú, mà chưa ai đếm.', now: 'Bây giờ trong chuồng có', c: 'chú.',
    chon: 'Con chọn', cong: 'cộng', tru: 'trừ', bang: 'bằng', viCong: 'Con biết vì có thêm, nên mình cộng.', viTru: 'Con biết vì có bớt, nên mình trừ.',
    quenDen: 'Đó là số lúc đầu. Mình còn mấy chú mới đến nữa.', quenDi: 'Đó là số lúc đầu. Có mấy chú đi rồi mà.', soDi: 'Đó là số chú đã đi, không phải số chú còn lại.',
    maTru: 'Con bớt đi rồi. Các chú đến thêm thì phải nhiều hơn.', nhieu: 'Số đó hơi nhiều. Mình đếm lại thật chậm nhé.', it: 'Số đó hơi ít. Mình đếm lại thật chậm nhé.',
    tiep: 'Mình đếm tiếp từ', conTiep: 'Con đếm tiếp nhé.', mo: 'Chú mờ là chú không còn ở đây. Con đếm các chú còn lại nhé.',
    b1ra: 'Con mới làm bước một. Sau đó có mấy chú chạy ra nữa.', b1vao: 'Con mới làm bước một. Sau đó có mấy chú chạy vào nữa.', b2ra: 'Bước hai các chú chạy ra, nên mình phải bớt.', b2vao: 'Bước hai các chú chạy vào, nên mình phải thêm.', b1: 'Mình làm từng bước nhé. Bước một.', b2: 'Bây giờ đến bước hai.', viHai: 'Con biết vì mình làm lần lượt từng bước.',
    soNow: 'Đó là số bây giờ. Cô hỏi số lúc đầu cơ.', dauIt: 'Lúc đầu chưa có mấy chú mới vào, nên phải ít hơn bây giờ.', dauNhieu: 'Lúc đầu chưa có ai chạy ra, nên phải nhiều hơn bây giờ.', raLai: 'Mình cho mấy chú mới vào đi ra lại nhé.', veLai: 'Mình cho mấy chú chạy ra quay về nhé.',
    dua: 'Con đưa thêm', duaRa: 'chú từ chuồng ra sân nhé.', dua2: 'Con đưa', duaVe: 'chú từ sân về chuồng nhé.', moi: 'Con đưa được', chuaDu: 'chú. Như vậy chưa đủ.', qua: 'chú. Như vậy nhiều quá.', nguoc: 'Con đưa ngược chiều mất rồi.', nho: 'Cô nhờ con đưa đúng',
    muon: 'Cô muốn trong chuồng có đủ', duaVao: 'Con đưa thêm các chú vào chuồng cho đủ nhé.', dem: 'Con thêm từng chú, đếm đến', dung: 'thì dừng lại.', thanh: 'Trong chuồng thành',
    bangNhau: 'Vịt nhiều hơn gà. Con đưa thêm gà ra cho hai hàng bằng nhau nhé.', doi: 'Mình nối từng đôi nhé. Chú nào không có bạn là phần hơn.', moiBan: 'Mỗi chú vịt cần một bạn gà.', dai: 'Đó là số chú ở hàng dài. Cô chỉ hỏi phần hơn thôi.', ngan: 'Đó là số chú ở hàng ngắn. Cô chỉ hỏi phần hơn thôi.', viHon: 'Con biết vì từng ấy chú không có bạn ghép đôi.',
    dau: 'Có thêm thì vào rổ dấu cộng. Mất bớt thì vào rổ dấu trừ.', len: 'Chuyện này làm nhiều lên, nên là dấu cộng.', xuong: 'Chuyện này làm ít đi, nên là dấu trừ.',
    gan: 'Gần đó có', cay: 'cây táo.', hoa: 'bông hoa.', xep: 'Trên sân còn mấy chú? Con xếp phép tính nhé.', thu: 'Số lúc đầu đứng trước, rồi đến dấu, rồi đến số chú đi.', khong: 'Số này không đếm con vật, nên mình không cần dùng.', dauTru: 'Các chú đi bớt, nên mình dùng dấu trừ.',
    thua: 'Có một số mình không cần dùng. Con chạm vào số đó nhé.', bo: 'Đúng là số này không cần dùng.', end: 'Các bạn thú về đủ cả rồi! Con giải toán giỏi lắm!',
  };
  const CMP = [['vit', 'ga', 'Vịt con nhiều hơn gà con mấy chú?'], ['ga', 'vit', 'Vịt con ít hơn gà con mấy chú?'], ['cuu', 'heo', 'Cừu con nhiều hơn heo con mấy chú?'], ['heo', 'cuu', 'Cừu con ít hơn heo con mấy chú?']];
  const TALE = [[1, '🥚', 'Gà mẹ vừa đẻ mấy quả trứng nữa.'], [1, 'cuu', 'Mấy chú cừu mới đến ở cùng đàn.'], [1, '🍄', 'Mưa xong, mấy cây nấm mới mọc lên.'], [0, '🥕', 'Thỏ ăn mất mấy củ cà rốt.'], [0, 'vit', 'Mấy chú vịt rời đàn bơi đi xa.'], [0, '🍎', 'Cô bán đi mấy quả táo.']];

  const CSS = `
.NT-f{position:relative;width:800px;height:430px;border:6px solid ${K};border-radius:36px;overflow:hidden;box-shadow:0 9px 0 ${K};flex:none}
.NT-f>svg{position:absolute;inset:0;width:100%;height:100%}
.NT-barn{transition:opacity .4s}.NT-f.see .NT-barn{opacity:.3}
.NT-sign{position:absolute;left:78px;top:142px;width:124px;height:88px;border-radius:18px;background:#fffaf0;border:5px solid ${K};font-size:66px;line-height:78px;font-weight:900;text-align:center;box-sizing:border-box}
.NT-a{position:absolute;width:74px;height:74px;transition:left .8s ease-in-out,top .8s ease-in-out,opacity .5s,transform .3s}
.NT-a svg,.NT-m svg{width:100%;height:100%;overflow:visible;display:block}
.NT-a.go svg{animation:NT-w .22s infinite alternate}.NT-a.dim{opacity:.25!important;filter:grayscale(1)}.NT-a.hot{transform:translateY(-8px) scale(1.12);filter:drop-shadow(0 0 7px #fff200) drop-shadow(0 0 5px #ff9d00)}
.NT-pop{animation:K3-swap .4s}
@keyframes NT-w{from{transform:rotate(-8deg)}to{transform:rotate(8deg) translateY(-6px)}}
.NT-top{position:absolute;left:290px;right:14px;top:12px;height:78px;display:flex;gap:10px;justify-content:center;align-items:center}
.NT-top>*{background:#fffaf0;border:5px solid ${K};border-radius:20px;padding:0 14px;height:70px;display:flex;align-items:center;gap:6px;font-size:46px;font-weight:900;animation:K3-swap .4s}
.NT-top small{font-size:32px;letter-spacing:-4px}.NT-top .eq{background:#d9ffc9;font-size:50px;padding:0 28px;white-space:pre}
.NT-z{display:flex;align-items:flex-start;gap:16px}
.NT-pen,.NT-yard{box-sizing:border-box;border:6px solid ${K};border-radius:26px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;padding:12px;transition:filter .2s}
.NT-pen{width:276px;height:280px;background:repeating-linear-gradient(90deg,#c9583f 0 40px,#b94c35 40px 44px);border-radius:0 0 22px 22px;gap:2px;padding:7px}
.NT-yard{width:474px;height:280px;margin-top:90px;background:#9bdc6a}
.NT-pen.over,.NT-yard.over{filter:brightness(1.18)}
.NT-roof{display:block;width:276px;height:90px;overflow:visible}
.NT-m{width:78px;height:78px;padding:0;background:none;border:0;position:relative}
.NT-row{width:770px;height:102px;flex-wrap:nowrap;margin:0;gap:4px;padding:6px 10px}.NT-row .NT-m{min-width:0;flex:0 1 78px}.NT-row.NT-pen{width:560px;border-radius:22px;align-self:center}
.NT-num{width:100%;height:78px;display:flex;justify-content:center;align-items:center;gap:8px;font-size:52px;font-weight:900;background:#fffaf0;border:4px solid ${K};border-radius:16px;box-sizing:border-box}
.NT-info{width:220px;height:230px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 9px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:76px;line-height:84px;font-weight:900;position:relative;transition:transform .2s,background .2s;font-family:inherit;color:${K}}
.NT-info .K3-p{width:112px;height:112px}.NT-info.away .K3-p{animation:NT-aw 1.8s infinite}.NT-info.come .K3-p{animation:NT-co 1.8s infinite}
.q_loivan3 .NT-info.g-locked{opacity:1;filter:none}
.NT-sm .NT-info{height:184px;font-size:62px;line-height:66px}.NT-sm .NT-info .K3-p{width:96px;height:96px}
@keyframes NT-aw{0%,30%{transform:none;opacity:1}90%,100%{transform:translateX(90px);opacity:0}}
@keyframes NT-co{0%{transform:translateX(-90px);opacity:0}60%,100%{transform:none;opacity:1}}
.q_loivan3 .Q-item .NT-mv{width:300px;height:140px}.NT-mv .in{animation:NT-in 2.4s infinite}.NT-mv .out{animation:NT-out 2.4s infinite}
@keyframes NT-in{0%{transform:translateX(90px);opacity:0}55%,100%{transform:none;opacity:1}}
@keyframes NT-out{0%,35%{transform:none;opacity:1}90%,100%{transform:translateX(90px);opacity:0}}
.q_loivan3 .K3-card.Q-bin{font-size:110px;line-height:120px}.q_loivan3 .K3-card.Q-bin .Q-got{font-size:22px}
.q_loivan3 .K3-slot i{font-size:66px}
.q_loivan3 .K3-slots+.K3-ear{bottom:6px}
`;
  const hill = `<rect width="800" height="430" fill="#bfeaff"/><circle cx="716" cy="66" r="34" fill="#ffe27a"/><path d="M0 130q200-70 400-20t400-20v340H0z" fill="#a9e07a"/><path d="M0 190q300-50 800-10v250H0z" fill="#8fd35e"/>`;
  const fence = `<g fill="#fff" stroke="${K}" stroke-width="3">${Array.from({ length: 13 }, (_, i) => `<path d="M${292 + i * 42} 162v-46l8-9 8 9v46z"/>`).join('')}<path d="M280 124h530v9H280zM280 144h530v9H280z"/></g>`;
  const barn = `<g class="NT-barn"><path d="M26 150h228v210H26z" fill="#d1573f" ${S}/><path d="M8 156L56 74l84-42 84 42 48 82z" fill="#8a3b52" ${S}/><path d="M78 246h124v114H78z" fill="#6b2f22" ${S}/><path d="M78 246l124 114M202 246L78 360" ${S} stroke="#f7e3c8" stroke-width="7"/><circle cx="140" cy="92" r="19" fill="#ffe9a8" ${S}/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdf0ff"/><g fill="#fff"><ellipse cx="180" cy="190" rx="70" ry="26"/><ellipse cx="220" cy="170" rx="44" ry="28"/><ellipse cx="1130" cy="350" rx="66" ry="24"/></g><path d="M0 420q320-130 640-30t640-50v460H0z" fill="#b8e68a"/><path d="M0 560q400-90 1280-30v270H0z" fill="#93d162"/>${[0, 1, 2].map(i => `<path d="M0 ${650 + i * 54}q640-60 1280 0" fill="none" stroke="#7dbb4c" stroke-width="12"/>`).join('')}<g transform="translate(1160 420)"><path d="M0 60v110" stroke="#8a5a3b" stroke-width="22"/><circle cy="20" r="66" fill="#5fb548" stroke="${K}" stroke-width="5"/><circle cx="-24" cy="6" r="10" fill="#e2403a"/><circle cx="22" cy="-8" r="10" fill="#e2403a"/><circle cx="8" cy="42" r="10" fill="#e2403a"/></g></svg>`;

  function rounds(c, lv) {
    const say = c.say, eq = (a, op, b) => [N[a], op > 0 ? P.cong : P.tru, N[b], P.bang, N[a + op * b]], eqT = (a, op, b) => `${a} ${op > 0 ? '+' : '−'} ${b} = ${a + op * b}`;
    // chọn đáp án đúng và hai số sai hợp lí [số, lời giảng] đầu tiên không trùng
    const opts = (ok, bad) => { const l = [{ x: ok, ok: true }]; for (const [x, why] of bad) if (l.length < 3 && x > 0 && x <= 20 && !l.some(o => o.x === x)) l.push({ x, why }); return l.map(o => ({ ...o, cls: 'num', html: o.x })); };
    const near = r => sh([[r + 1, P.nhieu], [r - 1, P.it]]);

    // sân trại: con vật đứng thành hàng năm
    function farm(k, sign) {
      const el = G.el('div', 'NT-f', `<svg viewBox="0 0 800 430" preserveAspectRatio="none">${hill}${fence}${barn}</svg>`), top = G.el('div', 'NT-top'); el.append(top);
      const sg = sign == null ? null : G.el('div', 'NT-sign', sign); if (sg) el.append(sg);
      let herd = [];
      const at = (i, n) => [296 + (i % 5) * 81, 172 + Math.floor(i / 5) * (n > 15 ? 60 : 76)];
      const move = (a, x, y, o = 1) => { a.style.left = x + 'px'; a.style.top = y + 'px'; a.style.opacity = o; };
      const walk = async (list, to) => { list.forEach(a => a.classList.add('go')); void el.offsetWidth; list.forEach((a, i) => { a.style.transitionDelay = i * .09 + 's'; move(a, ...to(i)); }); await c.nap(850 + list.length * 90); list.forEach(a => { a.classList.remove('go'); a.style.transitionDelay = ''; }); };
      const make = (n, x, y, o) => Array.from({ length: n }, () => { const a = G.el('div', 'NT-a', pic(PET[k].svg)); move(a, x, y, o); el.append(a); herd.push(a); return a; });
      const F = {
        el, top, get herd() { return herd; },
        clear(t) { herd.forEach(a => a.remove()); herd = []; el.classList.remove('see'); top.innerHTML = ''; if (sg) { sg.style.display = ''; sg.textContent = t == null ? sign : t; } },
        show(n, tot) { make(n, 0, 0, 1).forEach((a, i) => move(a, ...at(i, tot || n))); },
        come: (n, tot) => { const s = herd.length; return walk(make(n, 830, 300, 1), i => at(s + i, tot)); },      // từ bên phải chạy đến
        out: (n, tot) => walk(make(n, 104, 280, 0), i => at(i, tot || n)),                                          // từ chuồng chạy ra
        leave: list => walk(list, () => [840, 300]), home: list => walk(list, () => [104, 280, 0]),
        sign(t) { sg.textContent = t; c.retrigger(sg, 'NT-pop'); },
        chip(t) { top.append(G.el('div', '', t)); },
        see(n, live) { F.clear(); el.classList.add('see'); if (sg) sg.style.display = 'none'; F.show(n); herd.forEach((a, i) => a.classList.toggle('dim', i >= live)); },
        eq(t) { top.innerHTML = ''; top.append(G.el('div', 'eq', t)); },
        async on(a) { await say([P.tiep, N[a]]); for (let i = a; i < herd.length; i++) { herd[i].classList.add('hot'); G.sfx('pop'); await (i === a ? say(N[a + 1]) : c.nap(260)); } await say(P.conTiep); },
      };
      return F;
    }
    // giảng chung: cộng thì đếm tiếp, trừ thì làm mờ các chú đã đi
    const teach = async (F, o, a, op, b) => { await say([P.chon, N[o.x]]); await say(o.why); if (op > 0) { F.see(a + b, a + b); await F.on(a); } else { F.see(a, a - b); await say(P.mo); } };
    const close = async (F, a, op, b, why) => { F.eq(eqT(a, op, b)); await say(eq(a, op, b)); await say(why || (op > 0 ? P.viCong : P.viTru)); };

    // một bước. inBarn: số lúc đầu nằm trong chuồng đóng cửa (không đếm hết được)
    const oneQ = (k, a, op, b) => () => {
      const inBarn = lv > 1, r = a + op * b, F = farm(k, inBarn ? a : null);
      return c.choice({
        key: `${op > 0 ? 'cong' : 'tru'}-${a}-${b}`, label: `${PET[k].name}: ${a} ${op > 0 ? '+' : '−'} ${b}`, skill: 'toan.loivan', scene: F.el,
        options: opts(r, op > 0 ? (inBarn ? [any([[a, P.quenDen], [a - b, P.maTru]]), ...near(r)] : [[a, P.quenDen], [r + 2, P.nhieu]]) : inBarn ? [any([[b, P.soDi], [a, P.quenDi]]), ...near(r)] : [[a, P.quenDi], [b, P.soDi], [r + 2, P.nhieu]]),
        ask: async () => {
          F.clear(); if (!inBarn) F.show(a, op > 0 ? r : a);
          await say([inBarn ? P.chuong : P.san, N[a], chu(k)]);
          const mv = op > 0 ? F.come(b, inBarn ? b : r) : inBarn ? F.out(b) : F.leave(F.herd.slice(-b));
          await say(op > 0 ? [P.them, N[b], P.den] : [P.roi, N[b], inBarn ? P.ra : P.di]); await mv;
          await say(op > 0 ? (inBarn ? P.qTat : P.qSan) : inBarn ? P.qTrong : P.qCon);
        },
        explain: o => teach(F, o, a, op, b), brief: () => say(eq(a, op, b)), after: () => close(F, a, op, b),
      });
    };
    // hai bước: vào rồi ra, hoặc ra rồi vào
    const twoQ = (k, a, op, b, d) => () => {
      const m = a + op * b, r = m - op * d, F = farm(k, a), inn = '🏠⬅️', out = '🏠➡️';
      const go = async (o, n) => { let mv; F.chip(`<small>${o > 0 ? inn : out}</small>${n}`); if (o > 0) mv = (async () => { await F.come(n, n); await F.home(F.herd.slice(-n)); })(); else mv = (async () => { await F.out(n); await F.leave(F.herd.slice(-n)); })(); await say(o > 0 ? [P.them, N[n], P.vao] : [P.roi, N[n], P.ra]); await mv; };
      return c.choice({
        key: `hai-${a}-${op > 0 ? 'cong' : 'tru'}-${b}-${d}`, label: `Hai bước: ${a} ${op > 0 ? `+ ${b} − ${d}` : `− ${b} + ${d}`}`, scene: F.el,
        options: opts(r, [[m, op > 0 ? P.b1ra : P.b1vao], [m + op * d, op > 0 ? P.b2ra : P.b2vao], ...near(r)]),
        ask: async () => { F.clear(); F.chip(`<small>🏠</small>${a}`); await say([P.chuong, N[a], chu(k)]); await go(op, b); await go(-op, d); await say(P.qCuoi); },
        explain: async o => {
          await say([P.chon, N[o.x]]); await say(o.why);
          F.see(op > 0 ? m : a, m); F.eq(eqT(a, op, b)); await say(P.b1); await say(eq(a, op, b)); await say(P.b2);
          if (op > 0) { F.herd.slice(-d).forEach(e => e.classList.add('dim')); await say(P.mo); } else { F.see(r, r); await F.on(m); }
        },
        brief: async () => { await say(eq(a, op, b)); await say(eq(m, -op, d)); },
        after: async () => { F.eq(`${a} ${op > 0 ? '+' : '−'} ${b} ${op > 0 ? '−' : '+'} ${d} = ${r}`); await say(eq(m, -op, d)); await say(P.viHai); },
      });
    };
    // tìm số lúc đầu: op là chuyện đã xảy ra
    const startQ = (k, op, b, now) => () => {
      const r = now - op * b, F = farm(k, '?');
      return c.choice({
        key: `dau-${op > 0 ? 'cong' : 'tru'}-${b}-${now}`, label: `? ${op > 0 ? '+' : '−'} ${b} = ${now}`, scene: F.el,
        options: opts(r, [[now, P.soNow], [now + op * b, op > 0 ? P.dauIt : P.dauNhieu], ...near(r)]),
        ask: async () => {
          F.clear(); F.chip('<small>🏠</small>❓'); await say(P.bi);
          F.chip(`<small>${op > 0 ? '🏠⬅️' : '🏠➡️'}</small>${b}`);
          const mv = (async () => { if (op > 0) { await F.come(b, b); await F.home(F.herd); } else { await F.out(b); await F.leave(F.herd); } })();
          await say(op > 0 ? [P.them, N[b], P.vao] : [P.roi, N[b], P.ra]); await mv;
          F.sign(now); F.chip(`<small>🏠</small>${now}`); await say([P.now, N[now], P.c]); await say(P.qDau);
        },
        explain: async o => { await say([P.chon, N[o.x]]); await say(o.why); if (op > 0) { await say(P.raLai); F.see(now, r); await say(P.mo); } else { await say(P.veLai); F.see(r, r); await F.on(now); } },
        brief: () => say(eq(now, -op, b)), after: () => close(F, now, -op, b, op > 0 ? P.dauIt : P.dauNhieu),
      });
    };

    // tự đưa con vật từ chỗ này sang chỗ kia. o.need: số chú phải đưa
    const moveQ = o => () => {
      let from, to, base, mine;
      const moved = () => to.querySelectorAll('.NT-m').length - base, put = (l, z) => l.forEach(b => z.appendChild(b)), reset = () => { put(mine.slice(0, o.from), from); put(mine.slice(o.from), to); };
      const solve = async fast => { reset(); for (let i = 0; i < o.need; i++) { to.appendChild(mine[i]); if (!fast) { G.sfx('pop'); await c.nap(420); } } };
      return c.make({
        key: o.key, label: o.label, reset, solve, check: () => moved() === o.need || moved(), ready: () => moved() !== 0, wrong: () => { reset(); put(mine.slice(0, o.need + (o.over ? 1 : -1)), to); },
        build(host, api) {
          const pen = G.el('div', 'NT-pen'), yard = G.el('div', 'NT-yard');
          if (o.ducks) { const r = G.el('div', 'NT-yard NT-row', `<div class="NT-m">${pic(PET.vit.svg)}</div>`.repeat(o.ducks)); pen.classList.add('NT-row'); yard.classList.add('NT-row'); host.append(pen, r, yard); o.duckRow = r; }
          else { const w = G.el('div', 'NT-z'), l = G.el('div', '', `<svg class="NT-roof" viewBox="0 0 276 90"><path d="M-8 90L40 36 138 4l98 32 48 54z" fill="#8a3b52" ${S} stroke-width="6"/><circle cx="138" cy="50" r="17" fill="#ffe9a8" ${S}/></svg>`); l.append(pen); w.append(l, yard); host.append(w); if (o.sign) pen.append(G.el('div', 'NT-num', o.sign)); }
          [from, to] = o.dir === 'ra' ? [pen, yard] : [yard, pen]; base = o.to;
          mine = Array.from({ length: o.from + o.to }, () => { const b = G.el('button', 'NT-m', pic(PET[o.k].svg)), go = z => { if (z && z !== b.parentNode) z.appendChild(b); }; return api.drag(b, { targets: () => [from, to], drop: go, tap: () => go(b.parentNode === from ? to : from) }); });
          reset(); o.yard = yard;
        },
        ask: o.ask, explain: async m => { await o.explain(m); }, brief: o.brief, after: o.after,
      });
    };
    const tooMany = async (m, n) => { if (m < 1) await say(P.nguoc); else await say([P.moi, N[m], m < n ? P.chuaDu : P.qua]); await say([P.nho, N[n], P.c]); };
    const act = (k, a, op, b) => moveQ({
      k, dir: op > 0 ? 'ra' : 've', from: op > 0 ? b + 2 : a, to: op > 0 ? a : 0, need: b, over: a % 2, key: `dua-${op > 0 ? 'cong' : 'tru'}-${a}-${b}`, label: `Tự làm ${PET[k].name}: ${a} ${op > 0 ? '+' : '−'} ${b}`,
      ask: async () => { await say([P.san, N[a], chu(k)]); await say(op > 0 ? [P.dua, N[b], P.duaRa] : [P.dua2, N[b], P.duaVe]); },
      explain: m => tooMany(m, b), after: async () => { await say(eq(a, op, b)); await say(op > 0 ? P.viCong : P.viTru); },
    });
    const fill = (k, a, t) => moveQ({
      k, dir: 'vao', from: t - a + 1, to: 0, need: t - a, over: a % 2, key: `du-${a}-${t}`, label: `${a} + ? = ${t}`, sign: `<span>${a}</span><span>→</span><span style="color:#d6371f">${t}</span>`,
      ask: async () => { await say([P.chuong, N[a], chu(k)]); await say([P.muon, N[t], P.c]); await say(P.duaVao); },
      explain: async m => { if (m < 1) await say(P.nguoc); else await say([P.thanh, N[a + m], m < t - a ? P.chuaDu : P.qua]); await say([P.tiep, N[a]]); await say([P.dem, N[t], P.dung]); },
      after: async () => { await say(eq(a, 1, t - a)); },
    });
    const even = (v, g) => { const o = { k: 'ga', ducks: v, dir: 'ra', from: v - g + 1, to: g, need: v - g, over: 0, key: `bang-${v}-${g}`, label: `Cho ${g} gà bằng ${v} vịt`, ask: () => say(P.bangNhau), explain: async m => { await say(m < 1 ? P.nguoc : [P.moi, N[m], m < v - g ? P.chuaDu : P.qua]); await say(P.moiBan); }, after: async () => { await say(eq(g, 1, v - g)); await say(P.viCong); } }; return moveQ(o); };

    // so hơn kém: hai hàng, nối từng đôi
    const cmpQ = ([hi, lo, q], a, b) => () => {
      const el = G.el('div', 'NT-f', `<svg viewBox="0 0 800 430">${hill}<g></g></svg>`), r = a - b, g = el.querySelector('g'), top = G.el('div', 'NT-top'); top.style.left = '14px'; el.append(top); el.style.height = '360px';
      const put = (k, n, y) => Array.from({ length: n }, (_, i) => { const e = G.el('div', 'NT-a', pic(PET[k].svg)); e.style.cssText = `left:${24 + i * 84}px;top:${y}px`; el.append(e); return e; }), A = put(hi, a, 104); put(lo, b, 232);
      const pair = async () => { g.innerHTML = ''; for (let i = 0; i < b; i++) { g.innerHTML += `<path d="M${61 + i * 84} 182v46" stroke="#e2403a" stroke-width="9" stroke-linecap="round"/>`; G.sfx('pop'); await c.nap(170); } A.slice(b).forEach(e => e.classList.add('hot')); };
      el.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMin slice');
      return c.choice({
        key: `hon-${a}-${b}`, label: `So sánh ${a} và ${b}: hơn kém mấy`, skill: 'toan.loivan', scene: el,
        options: opts(r, sh([[a, P.dai], [b, P.ngan], near(r)[0]])),
        ask: () => say(q), explain: async o => { await say([P.chon, N[o.x]]); await say(o.why); const p = pair(); await say(P.doi); await p; }, brief: () => say(eq(a, -1, b)),
        after: async () => { await pair(); top.append(G.el('div', 'eq', eqT(a, -1, b))); await say(eq(a, -1, b)); await say(P.viHon); },
      });
    };
    // chuyện này là dấu cộng hay dấu trừ: vật trượt vào hoặc trượt đi
    const signQ = () => {
      const art = (s, x) => `<g transform="translate(${x} 12) scale(.62)">${PET[s] ? PET[s].svg : `<text x="50" y="82" text-anchor="middle" font-size="84">${s}</text>`}</g>`;
      const mv = (up, s) => `<span class="K3-p NT-mv"><svg viewBox="0 0 270 90">${[0, 52, 104].map(x => art(s, x)).join('')}<g class="${up ? 'in' : 'out'}">${art(s, 156)}${art(s, 208)}</g></svg></span>`;
      const pick = v => sh(TALE.filter(t => t[0] === v)).slice(0, 2);
      return c.sort({
        key: 'dau-cong-tru', label: 'Chọn dấu cộng hay dấu trừ', skill: 'toan.loivan', bins: [{ id: 1, html: '+' }, { id: 0, html: '−' }],
        items: [...pick(1), ...pick(0)].map(([bin, s, t]) => ({ bin, t, html: mv(bin, s) })),
        ask: () => say(P.dau), show: it => say(it.t), explain: it => say([it.t, it.bin ? P.len : P.xuong]),
      });
    };
    // thẻ tin: hình + số
    const info = (art, n, cls = '') => G.el('button', 'NT-info ' + cls, `<span class="K3-p">${pic(art)}</span><span>${n}</span>`);
    const xepQ = (k, a, b, ex, [ic, txt]) => () => {
      const box = G.el('div', 'K3-slots NT-sm'), T = [info(PET[k].svg, a), info(ic, ex), info(PET[k].svg, b, 'away')]; T.forEach(t => { t.disabled = true; box.append(t); });
      return c.order({
        key: `xep-${a}-${b}`, label: `Xếp ${a} − ${b} (thừa số ${ex})`, scene: box, slots: ['', '', ''], slotSize: [130, 100],
        items: [{ html: a, pos: 0 }, { html: '−', pos: 1 }, { html: b, pos: 2 }, { html: '+', plus: 1 }, { html: ex, ex: 1 }].map(o => ({ ...o, cls: 'NT-k' })),
        ask: async () => { await c.lit(T[0], [P.san, N[a], chu(k)]); await c.lit(T[1], [P.gan, N[ex], txt]); await c.lit(T[2], [P.roi, N[b], P.di]); await say(P.xep); },
        explain: (it, pos) => it.ex ? c.lit(T[1], P.khong) : say(it.plus && pos === 1 ? P.dauTru : P.thu), after: async () => { await say(eq(a, -1, b)); await say(P.viTru); },
      });
    };
    const thuaQ = (k, a, b, ex, oth) => () => {
      const box = G.el('div', 'K3-slots'), A = info(PET[k].svg, a), B = info(PET[k].svg, b, 'come'), X = info(PET[oth].svg, ex), T = [{ el: A }, { el: X, ok: true }, { el: B }]; T.forEach(t => box.append(t.el));
      return c.tap({
        key: `thua-${a}-${b}`, label: `Tìm số thừa (${a} + ${b}, thừa ${ex})`, scene: box, targets: T, reshuffle: () => { const w = [...box.children].indexOf(X); let l = sh([...T]); while (l.findIndex(t => t.ok) === w) l = sh([...T]); l.forEach(t => box.append(t.el)); },
        ask: async () => { await c.lit(A, [P.san, N[a], chu(k)]); await c.lit(X, [P.san, N[ex], chu(oth)]); await c.lit(B, [P.them, N[b], chu(k)]); await say([askAll(k), P.thua]); },
        explain: t => c.lit(t.el, need(k)), found: () => say(P.bo), after: async () => { await c.lit([A, B], eq(a, 1, b)); await say(P.viCong); },
      });
    };

    const [k1, k2, k3, k4] = sh([...IDS]);
    if (lv === 1) return [act(k1, ...any([[4, 1, 2], [3, 1, 3], [5, 1, 2], [4, 1, 3]])), oneQ(k2, ...any([[5, 1, 2], [4, 1, 4], [6, 1, 3], [5, 1, 4]])), oneQ(k3, ...any([[6, -1, 2], [7, -1, 3], [8, -1, 3], [5, -1, 2]])), act(k4, ...any([[7, -1, 2], [6, -1, 3], [8, -1, 4], [7, -1, 4]])), oneQ(k1, ...any([[9, -1, 4], [10, -1, 4], [3, 1, 4], [7, 1, 3]]))];
    if (lv === 2) return [oneQ(k1, ...any([[8, 1, 4], [9, 1, 3], [10, 1, 5], [8, 1, 5]])), signQ, cmpQ(any(CMP), ...any([[8, 5], [9, 5], [7, 5], [9, 6]])), oneQ(k2, ...any([[12, -1, 4], [13, -1, 3], [15, -1, 5], [14, -1, 3]])), even(...any([[8, 5], [9, 6], [7, 3], [9, 5]])), oneQ(k3, ...any([[13, 1, 4], [12, 1, 6], [17, -1, 5], [11, -1, 4]]))];
    return sh([
      twoQ(k1, ...any([[8, 1, 4, 3], [9, 1, 5, 2], [7, 1, 5, 4], [10, 1, 4, 3]])),
      fill(k2, ...any([[7, 12], [8, 12], [9, 14], [6, 10]])),
      startQ(k3, 1, ...any([[4, 11], [3, 12], [5, 13], [4, 10]])),
      xepQ(k4, ...any([[12, 4, 3], [14, 5, 2], [11, 3, 6], [13, 4, 5]]), any([['🌳', P.cay], ['🌷', P.hoa]])),
      any([twoQ(k2, ...any([[10, -1, 4, 3], [12, -1, 5, 2]])), startQ(k2, -1, ...any([[3, 9], [4, 8], [5, 10]]))]),
      thuaQ(k3, ...any([[6, 5, 2], [8, 4, 3], [7, 6, 4], [9, 3, 5]]), k1),
    ]);
  }

  G.Q.add({
    id: 'loivan', area: 'toan', skill: 'toan.loivan', trains: ['toan.cong', 'toan.tru'],
    title: 'Nông Trại Toán', icon: '🐔', who: '👩‍🌾', css: CSS + '.q_loivan3 .K3-card.NT-k{min-width:0;width:132px;height:128px;font-size:72px;padding:0}', bg: BG,
    story: (h, s) => `${h} ơi, ${s} ơi! Các bạn thú cứ chạy ra chạy vào. Giúp cô đếm với!`,
    goals: ['Mình xem các bạn thú đến và đi, rồi đếm nhé.', 'Mình nghe chuyện, rồi nghĩ xem cộng hay trừ nhé.', 'Thử thách khó đây! Con nghe thật kĩ rồi nghĩ từng bước nhé.'],
    end: P.end, rounds,
    lines: () => [...Object.values(P), ...IDS.flatMap(k => [chu(k), askAll(k), need(k)]), ...CMP.map(x => x[2]), ...TALE.map(t => t[2])],
  });
})();


// ===== Nhiệm vụ "Tủ Đồ Của Quái" (macdo) — nghe tiếng Anh rồi mặc đúng món, đúng màu cho quái con; tìm quái theo lời tả, có câu phủ định =====
(function () {
  G.learn.SKILLS['en.quanao'] = 'Quần áo, màu sắc (tiếng Anh)';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], { EN } = G.K3, K = '#2b2140';
  const st = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, thin = `fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const C = { red: ['#f5404f', 'đỏ'], blue: ['#2f7df0', 'xanh dương'], green: ['#35b552', 'xanh lá'], yellow: ['#ffd021', 'vàng'] }, COL = Object.keys(C);
  const mir = s => s + `<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
  const limb = (d, f, w) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const TORSO = 'M94 140Q120 158 146 140L166 148L160 224Q120 234 80 224L74 148Z', ARM = 'M82 158L42 194';
  // mỗi món: từ, nghĩa, vùng trên người (r), khung cắt làm biểu tượng (v), cách vẽ
  const W = {
    hat: { vi: 'cái mũ', r: 'h', v: '52 -8 136 76', d: f => `<path d="M82 42Q80 2 120 2T158 42Z" fill="${f}" ${st}/><path d="M83 32Q120 22 157 32V44H83Z" fill="#fff" ${st}/><path d="M60 46Q120 32 180 46Q178 62 120 60T60 46Z" fill="${f}" ${st}/>` },
    'T-shirt': { vi: 'áo phông', r: 't', v: '38 130 164 108', d: f => `<path d="M94 140Q120 160 146 140L168 148L194 178L172 196L160 184V224Q120 232 80 224V184L68 196L46 178L72 148Z" fill="${f}" ${st}/><path d="M120 172l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` },
    jacket: { vi: 'áo khoác', r: 't', v: '22 126 196 112', d: f => mir(limb(ARM, f, 28)) + `<path d="${TORSO}" fill="${f}" ${st}/><path d="M120 156V230" ${st} stroke-dasharray="1 9"/><path d="M94 138L120 158L104 178L84 144Z" fill="#fff" ${st}/><path d="M146 138L120 158L136 178L156 144Z" fill="#fff" ${st}/><path d="M88 200H106V214M152 200H134V214" ${thin} stroke-width="4"/>` },
    dress: { vi: 'váy liền thân', r: 'tb', v: '40 130 160 136', d: f => `<path d="M94 138Q120 162 146 138L158 144L152 192L190 250Q120 270 50 250L88 192L82 144Z" fill="${f}" ${st}/><path d="M88 188Q120 196 152 188V200Q120 208 88 200Z" fill="#fff" ${st}/>${[[88, 234], [120, 226], [152, 234], [104, 250], [136, 250]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff"/>`).join('')}` },
    skirt: { vi: 'chân váy', r: 'b', v: '44 200 152 68', d: f => `<path d="M80 210H160L186 252Q120 270 54 252Z" fill="${f}" ${st}/><path d="M98 224L88 256M120 224V260M142 224L152 256" ${thin}/><path d="M80 206H160V220H80Z" fill="#fff" ${st}/>` },
    trousers: { vi: 'quần dài', r: 'b', v: '54 200 132 106', d: f => `<path d="M80 210H160L170 298H128L120 240L112 298H70Z" fill="${f}" ${st}/><path d="M80 208H160V220H80Z" fill="#fff" ${st}/><path d="M91 232L86 288M149 232L154 288" ${thin}/>` },
    socks: { vi: 'đôi tất', r: 'f', v: '58 262 124 62', d: f => mir(`<g transform="translate(0 30)"><path d="M86 242H112V276Q112 288 98 288H78Q66 288 68 278Q70 270 86 268Z" fill="${f}" ${st}/><path d="M112 270V276Q112 288 98 288H94Q98 274 112 270ZM74 269Q82 278 78 288Q66 288 68 278Q70 271 74 269Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M85 236H113V246H85Z" fill="${f}" ${st}/><path d="M92 238V244M99 238V244M106 238V244" stroke="${K}" stroke-width="2.5"/><path d="M89 253H109M89 261H109" stroke="#fff" stroke-width="4"/></g>`) },
    shoes: { vi: 'đôi giày', r: 'f', v: '48 280 144 48', d: f => mir(`<g transform="translate(0 30)"><path d="M86 256H114V288H58Q54 272 74 270Q84 268 86 256Z" fill="${f}" ${st}/><path d="M56 284H115V294H56Z" fill="#fff" ${st}/><path d="M80 268L88 276M88 262L96 270" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`) },
    scarf: { vi: 'khăn quàng cổ', r: 'n', v: '66 128 108 92', d: f => `<path d="M132 150L160 154L158 210H134Z" fill="${f}" ${st}/><path d="M134 188H159M133 200H158" stroke="#fff" stroke-width="5"/><path d="M76 136Q120 158 164 136Q174 148 164 158Q120 178 76 158Q66 148 76 136Z" fill="${f}" ${st}/><path d="M96 147L92 163M120 152V168M144 147L148 163" stroke="#fff" stroke-width="5"/>` },
  };
  const ITEMS = Object.keys(W), WEARS = ITEMS.filter(i => i !== 'dress' && i !== 'skirt'), Z = ['socks', 'trousers', 'T-shirt', 'skirt', 'dress', 'jacket', 'shoes', 'scarf', 'hat'], FUR = ['#b795f5', '#ff9fcf', '#d9c3a5'];
  const share = (a, b) => [...W[a].r].some(x => W[b].r.includes(x)), clash = (a, b) => share(a, b) || [a, b].sort().join() === 'socks,trousers', same = (a, b) => a[0] === b[0] && a[1] === b[1];
  // quái con; w = [[màu, món]]
  const mon = (fur, w, v) => {
    const on = i => w.some(x => x[1] === i), wear = f => Z.filter(f).map(i => w.filter(x => x[1] === i).map(x => `<g data-i="${i}">${W[i].d(C[x[0]][0])}</g>`).join('')).join('');
    return `<svg viewBox="${v || '18 -8 204 342'}"><g class="MD-b">
${mir(`<g class="MD-a">${limb(ARM, fur, 18)}<circle cx="36" cy="198" r="13" fill="${fur}" ${st}/></g>`)}
${mir(`<path d="M86 210V306H72Q62 308 64 320H112V210Z" fill="${fur}" ${st}/>`)}<path d="${TORSO}" fill="${fur}" ${st}/><ellipse cx="120" cy="192" rx="24" ry="22" fill="#fff" opacity=".6"/>
${wear(i => i !== 'hat' && i !== 'scarf')}
${on('hat') ? '' : `<path d="M120 42Q112 16 124 12M112 42Q100 26 102 18M130 42Q142 28 140 20" ${thin} stroke-width="5"/>`}
${mir(`<path d="M66 66Q40 52 44 30Q68 32 86 50Z" fill="#fff3c9" ${st}/>`)}
<path d="M120 40Q184 40 184 96Q184 146 120 146T56 96Q56 40 120 40Z" fill="${fur}" ${st}/>
${mir(`<circle cx="96" cy="86" r="17" fill="#fff" ${st}/><circle cx="99" cy="88" r="8" fill="${K}"/><circle cx="102" cy="84" r="3" fill="#fff"/><circle cx="74" cy="112" r="8" fill="#ff7a9c" opacity=".6"/>`)}
<path d="M94 112Q120 122 146 112Q142 136 120 136T94 112Z" fill="#7a2440" ${st} stroke-width="4"/><path d="M104 115L109 124L114 117M126 117L131 124L136 115" fill="#fff" stroke="${K}" stroke-width="2"/>
${wear(i => i === 'hat' || i === 'scarf')}</g></svg>`;
  };
  const icon = ([c, i]) => `<svg viewBox="${W[i].v}">${W[i].d(C[c][0])}</svg>`;

  // câu tiếng Anh
  const pl = i => /s$/.test(i) && i !== 'dress', np = ([c, i]) => (pl(i) ? '' : 'a ') + `${c} ${i}`;
  const put = x => EN(`Put on the ${x[0]} ${x[1]}.`), wear = x => EN(`He is wearing ${np(x)}.`), not = i => EN(`He is not wearing ${pl(i) ? '' : 'a '}${i}.`);
  const PAIR = ['red hat+blue shoes', 'green scarf+yellow T-shirt', 'blue jacket+red trousers', 'yellow hat+green socks', 'red scarf+blue hat', 'green T-shirt+red shoes', 'blue trousers+yellow scarf', 'yellow jacket+green hat', 'red socks+blue T-shirt', 'green trousers+yellow shoes', 'blue scarf+red jacket', 'yellow trousers+blue T-shirt', 'green shoes+red scarf', 'blue socks+yellow hat'].map(s => s.split('+').map(x => x.split(' ')));
  const put2 = p => EN(`Put on the ${p[0].join(' ')} and the ${p[1].join(' ')}.`), wear2 = p => EN(`He is wearing ${np(p[0])} and ${np(p[1])}.`);
  const P = {
    dress: 'Con nghe rồi mặc đồ cho quái nhé.', pick: 'Quái cần món nào? Con nghe nhé.', find: 'Con nghe rồi tìm đúng bạn quái nhé.', all: 'Con tìm hết món này trong tủ nhé.', every: 'Con tìm hết các bạn quái đúng lời nhé.', two: 'Lần này có hai món.', clue: 'Con nghe cả hai câu rồi mới chọn nhé.', fix: 'Quái mặc nhầm rồi. Con sửa cho đúng nhé.', off: 'Con chạm món đang mặc để cởi ra.',
    chose: 'Con chọn', here: 'Bạn này thế này:', none: 'Bạn này không có món đó.', has: 'Bạn này vẫn mặc món đó.', no: 'Mình tìm bạn không mặc món đó.', miss: 'Quái còn thiếu món này.', extra: 'Món này quái không cần.', ear: 'Con nghe lại nhé.', again: 'Con nghe lại từng món nhé.',
    sort: 'Trong hộp có một món đồ. Con nghe xem mặc vào đâu nhé.', open: 'Mình mở hộp ra xem nhé.', b_h: 'Đầu', b_t: 'Mình', b_f: 'Bàn chân', end: 'Quái con mặc đẹp quá! Con nghe tiếng Anh giỏi lắm!',
  };
  const mi = i => `Nghĩa là ${W[i].vi}.`, mc = c => `Nghĩa là màu ${C[c][1]}.`;

  const CSS = `
.MD-m{display:block}.MD-m svg{width:100%;height:100%;overflow:visible;display:block}
.MD-w{display:flex;gap:18px;align-items:center;margin-right:96px}
.MD-mon{width:290px;height:436px;border-radius:40px}.MD-mon.over{background:#fff7}
.q_macdo3 .MD-c .MD-mon{width:260px;height:400px}
.MD-tu{display:grid;grid-template-columns:repeat(3,124px);gap:12px;padding:20px 22px 24px;background:#a9683c;border:7px solid ${K};border-radius:22px;box-shadow:inset 0 0 0 8px #c98a55,0 9px 0 ${K}}
.MD-i{width:124px;height:118px;padding:10px;border-radius:18px;border:5px solid ${K};background:#fff6e2}
.MD-i svg{width:100%;height:100%;overflow:visible;display:block}
.MD-i.on{background:#ffe680;border-style:dashed}.MD-i.on svg{opacity:.3}
.q_macdo3 .K3-card.pic{width:236px;height:236px;padding:16px}.q_macdo3 .K3-card.pic .MD-m{width:190px;height:180px}
.q_macdo3 .K3-card.pic.q{width:236px;height:312px;padding:8px}.q_macdo3 .K3-card.pic.q .MD-m{width:200px;height:290px}
.MD-g{display:grid;gap:18px 22px}.MD-g .MD-p{width:226px;height:318px;padding:10px;border-radius:30px;background:#fff6e2;border:6px solid ${K};box-shadow:0 8px 0 ${K}}
.MD-g.s .MD-p{width:216px;height:292px}.MD-g.f .MD-p{width:186px;height:300px;padding:6px}.MD-g.f{gap:18px;margin-left:50px}.MD-g.s{margin-right:36px}
.MD-g .MD-p svg{width:100%;height:100%;display:block}
.MD-g .MD-i{width:180px;height:160px}
.q_macdo3 .Q-item{width:210px;height:200px}.MD-box{font-size:130px;line-height:1}.q_macdo3 .Q-item .MD-m{width:170px;height:150px}
.q_macdo3 .MD-bi{width:170px;height:122px;flex:none}.q_macdo3 .MD-bi svg{overflow:hidden}
.MD-dance .MD-b{transform-origin:120px 320px;animation:MD-d .6s 4 ease-in-out}
.MD-dance .MD-a{transform-origin:82px 158px;animation:MD-w .3s 8 alternate ease-in-out}
.MD-kin{width:210px;height:210px}
.MD-put svg{animation:K3-swap .4s ease-out}
@keyframes MD-d{0%,100%{transform:none}25%{transform:translateY(-16px) rotate(-7deg)}50%{transform:scale(1.05,.93)}75%{transform:translateY(-16px) rotate(7deg)}}
@keyframes MD-w{to{transform:rotate(34deg)}}
`;
  // tủ khép hờ, có mắt nhìn ra
  const TU = `<svg viewBox="0 0 220 220"><path d="M20 14H200V200H20Z" fill="#4a2a3f" ${st}/><circle cx="96" cy="90" r="13" fill="#fff"/><circle cx="126" cy="90" r="13" fill="#fff"/><circle cx="98" cy="92" r="6" fill="${K}"/><circle cx="124" cy="92" r="6" fill="${K}"/><path d="M20 14H76V200H20ZM146 14H200V200H146Z" fill="#c98a55" ${st}/><path d="M32 28H64V96H32ZM32 112H64V186H32ZM158 28H188V96H158ZM158 112H188V186H158Z" fill="#a9683c" ${st} stroke-width="3"/><path d="M12 6H208V22H12ZM28 200H50V214H28ZM170 200H192V214H170Z" fill="#8a5a3b" ${st}/></svg>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe9e4"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i % 10) * 140 + (i / 10 & 1) * 70}" cy="${(i / 10 | 0) * 150 + 60}" r="16" fill="#fff" opacity=".45"/>`).join('')}<path d="M0 0H1280V34H0Z" fill="#8a5a3b" stroke="${K}" stroke-width="4"/>${[70, 170, 1090, 1190].map((x, i) => `<g transform="translate(${x} 34)"><path d="M0 0V22M-36 44L0 22L36 44Z" fill="none" stroke="${K}" stroke-width="5"/><path d="M-34 44H34L42 ${130 + i % 2 * 30}H-42Z" fill="${['#ffb3c8', '#c9b3ff', '#ffd9a0', '#a8d8ff'][i]}" stroke="${K}" stroke-width="4"/></g>`).join('')}<path d="M0 670H1280V800H0Z" fill="#e7b684" stroke="${K}" stroke-width="4"/><ellipse cx="660" cy="742" rx="420" ry="44" fill="#ff9fb5" stroke="${K}" stroke-width="4"/><ellipse cx="660" cy="742" rx="350" ry="30" fill="#ffd0dc"/></svg>`;

  function rounds(c, lv) {
    const col = (...no) => one(COL.filter(x => !no.includes(x))), F = () => one(FUR), dance = async (el, t) => { el.classList.add('MD-dance'); G.sfx('pop'); await c.say(t || EN("Let's dance!")); await c.nap(1300); el.classList.remove('MD-dance'); };
    const m = (fur, w) => `<span class="MD-m">${mon(fur, w)}</span>`;
    // so món vừa chọn với món cần: nói đúng chỗ khác nhau
    const tell = async (t, x) => { if (!x || x[1] !== t[1]) await c.say([EN(t[1]), mi(t[1])]); if (!x || x[0] !== t[0]) await c.say([EN(t[0]), mc(t[0])]); };
    // nghe lệnh, chọn món, quái mặc thử luôn
    const nghe = (t, opts) => () => {
      const fur = F(), d = G.el('div', 'MD-mon'), w = G.el('div', 'MD-c', ''); w.appendChild(d);
      const wearIt = x => { d.innerHTML = mon(fur, x ? [x] : []); c.retrigger(d, 'MD-put'); };
      d.innerHTML = mon(fur, []);
      return c.choice({
        key: `nghe-${t.join('-')}`, label: `Nghe: Put on the ${t.join(' ')}`, scene: w, reask: P.ear, options: [t, ...opts].map((x, i) => ({ x, ok: !i, cls: 'pic', html: `<span class="MD-m">${icon(x)}</span>` })),
        ask: () => c.say([P.pick, put(t)]), explain: async (o, el) => { wearIt(o.x); await c.lit(el, [P.chose, EN(o.x[0]), EN(o.x[1])]); wearIt(); await tell(t, o.x); await c.say(put(t)); }, brief: () => tell(t),
        after: async () => { wearIt(t); await dance(d, WEARS.includes(t[1]) ? wear(t) : null); },
      });
    };
    // tủ đồ: T = món cần, ST = món đang mặc sẵn, closet = các món trong tủ
    const mac = (key, label, T, closet, say, ST = [], ban) => () => {
      const fur = F(); let on = [...ST], d, B = [], hit = null;
      const show = () => { d.classList.remove('MD-put'); d.innerHTML = mon(fur, on); B.forEach(b => b.classList.toggle('on', on.some(x => same(x, b._x)))); };
      const wearIt = x => { on = [...on.filter(y => !share(x[1], y[1])), x]; show(); c.retrigger(d, 'MD-put'); }, off = i => { on = on.filter(y => y[1] !== i); show(); };
      const flip = b => on.some(x => same(x, b._x)) ? off(b._x[1]) : wearIt(b._x);
      return c.make({
        key, label,
        build(host, api) {
          const w = G.el('div', 'MD-w'), tu = G.el('div', 'MD-tu'); d = G.el('div', 'MD-mon'); w.append(d, tu); host.appendChild(w);
          d.addEventListener('pointerdown', e => { const g = e.target.closest && e.target.closest('[data-i]'); hit = g && g.dataset.i; });
          api.on(d, () => { if (hit) off(hit); hit = null; });
          B = G.shuffle(closet).map(x => { const b = G.el('button', 'MD-i', icon(x)); b._x = x; tu.appendChild(b); return api.drag(b, { targets: () => [d], drop: t => { if (t) wearIt(x); }, tap: () => flip(b) }); });
          show();
        },
        ready: () => ST.length ? on.length !== ST.length || on.some(x => !ST.some(y => same(x, y))) : on.length > 0,
        check() {
          for (const t of T) if (!on.some(x => same(x, t))) { const x = on.find(y => y[1] === t[1]) || on.find(y => !T.some(z => same(y, z)) && y[1] !== ban); return { t, x }; }
          const x = on.find(y => !T.some(t => same(y, t))); return x ? { x } : true;
        },
        reset: () => { on = [...ST]; show(); }, wrong: () => { if (ST.length) off(ban); else wearIt(closet.find(x => !T.some(t => same(t, x)))); },
        solve: async fast => { if (ban) { if (!fast) await c.say(not(ban)); off(ban); } if (!ST.length) on = []; for (const t of T) { if (!fast) await c.say(put(t)); wearIt(t); if (!fast) await c.nap(500); } },
        ask: say,
        explain: async r => {
          if (r.x) await c.say([P.chose, EN(r.x[0]), EN(r.x[1])]);
          if (r.t) { if (!r.x) await c.say(P.miss); await tell(r.t, r.x); await c.say(ban ? wear(r.t) : put(r.t)); }
          else if (r.x[1] === ban) await c.say([P.has, not(ban), P.off]); else await c.say([P.extra, P.off]);
        },
        after: () => dance(d),
      });
    };
    const others = (T, n) => any(ITEMS.filter(i => !T.some(t => t[1] === i)), n).map(i => [col(), i]);
    const mot = (t, near) => mac(`mac-${t.join('-')}`, `Mặc đồ: ${t.join(' ')}`, [t], near ? [t, ...any(COL.filter(x => x !== t[0]), 2).map(x => [x, t[1]]), ...others([t], 3).map((o, i) => i < 2 ? [t[0], o[1]] : o)] : [t, ...others([t], 2)].map((x, i) => i ? [COL.filter(y => y !== t[0])[i], x[1]] : x), () => c.say([P.dress, put(t)]));
    const haiLenh = (a, b) => mac(`hailenh-${a[1]}-${b[1]}`, `Hai lệnh: ${a.join(' ')}, ${b.join(' ')}`, [a, b], [a, b, [col(a[0]), a[1]], [col(b[0]), b[1]], ...others([a, b], 2)], async () => { await c.say([P.two, put(a)]); await c.nap(400); await c.say(put(b)); });
    const motCau = p => { const z = col(p[0][0], p[1][0]); return mac(`haimon-${p[0][1]}-${p[1][1]}`, `Một câu hai món: ${p.map(x => x.join(' ')).join(' + ')}`, p, [...p, [p[1][0], p[0][1]], [p[0][0], p[1][1]], [z, p[0][1]], [z, p[1][1]], ...others(p, 3)], () => c.say([P.dress, put2(p)])); };
    const sua = (t, j) => { const x = [col(t[0]), t[1]], y = [col(), j]; return mac(`sua-${t.join('-')}-${j}`, `Sửa: wearing ${t.join(' ')}, not wearing ${j}`, [t], [t, x, y, [col(t[0], x[0]), t[1]], ...others([t, y], 2)], async () => { await c.say([P.fix, wear(t)]); await c.nap(300); await c.say(not(j)); }, [x, y], j); };
    // nghe lời tả, chọn một trong ba bạn quái
    const ta = t => () => {
      const fur = F(), o = one(WEARS.filter(i => i !== t[1]));
      return c.choice({
        key: `ta-${t.join('-')}`, label: `Tìm bạn: wearing ${t.join(' ')}`, scene: G.el('div', 'MD-kin', TU), reask: P.ear, options: [t, [col(t[0]), t[1]], [t[0], o]].map((x, i) => ({ x, ok: !i, cls: 'pic q', html: m(fur, [x]) })),
        ask: () => c.say([P.find, wear(t)]), explain: async (e, el) => { await c.lit(el, [P.here, wear(e.x)]); await tell(t, e.x); await c.say(wear(t)); }, brief: () => tell(t), after: el => dance(el),
      });
    };
    // bảng nhiều bạn quái để chạm
    const bang = (cols, cls, L, q) => {
      const box = G.el('div', 'MD-g ' + cls); box.style.gridTemplateColumns = `repeat(${cols},auto)`;
      const T = G.shuffle(L).map(o => { const el = G.el('button', o.i ? 'MD-i' : 'MD-p', o.html); box.appendChild(el); return { ...o, el }; });
      return c.tap({ ...q, scene: box, targets: T, reask: P.ear, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)) });
    };
    const timMon = i => () => bang(3, '', [...any(COL, 3).map(k => [k, i]), ...any(ITEMS.filter(x => x !== i), 3).map(o => [col(), o])].map(x => ({ x, i: 1, ok: x[1] === i, html: icon(x) })), {
      key: `tim-${i}`, label: `Tìm hết: ${i}`, ask: () => c.say([P.all, EN(i)]), explain: async t => { await c.lit(t.el, [P.chose, EN(t.x[1]), mi(t.x[1])]); await c.say([EN(i), mi(i)]); }, found: t => c.say([EN(t.x[0]), EN(i)]),
    });
    // bốn bạn gần giống nhau, tả hai món một câu
    const ta2 = p => () => {
      const [a, b] = p, z = col(a[0], b[0]), fur = F();
      return bang(4, 'f', [[a, b], [[z, a[1]], b], [a, [z, b[1]]], [[b[0], a[1]], [a[0], b[1]]]].map((w, i) => ({ w, ok: !i, html: mon(fur, w) })), {
        key: `ta2-${a[1]}-${b[1]}`, label: `Tìm bạn: ${p.map(x => x.join(' ')).join(' + ')}`, ask: () => c.say([P.find, wear2(p)]),
        explain: async t => { const k = p.findIndex(x => !t.w.some(y => same(x, y))); await c.lit(t.el, [P.here, wear(t.w[k])]); await tell(p[k], t.w[k]); await c.say(wear2(p)); }, brief: () => c.say([P.again, wear(a), wear(b)]), found: t => dance(t.el),
      });
    };
    // câu phủ định: tìm hết bạn KHÔNG mặc
    const khong = i => () => {
      const pool = WEARS.filter(x => x !== i && x !== 'jacket' && !(i === 'jacket' && x === 'T-shirt')), L = Array.from({ length: 6 }, (_, k) => {
        let w = k < 3 ? [] : [[col(), i]]; for (const o of G.shuffle(pool)) if (w.length < (k < 3 ? 2 : 3) && !w.some(x => clash(x[1], o))) w.push([col(), o]);
        return { w, ok: k < 3, html: mon(FUR[k % 3], w) };
      });
      return bang(3, 's', L, { key: `khong-${i}`, label: `Tìm hết bạn: not wearing ${i}`, ask: () => c.say([P.every, not(i)]), explain: async t => { await c.lit(t.el, [P.here, wear(t.w[0])]); await c.say([P.no, not(i)]); }, found: () => c.say(not(i)) });
    };
    // hai manh mối: có món này, không có món kia
    const manh = (t, j) => () => {
      const z = [col(t[0]), t[1]], y = [col(), j], e = [col(), one(WEARS.filter(i => !clash(i, t[1]) && !clash(i, j)))], fur = F();
      return bang(4, 'f', [[t, e], [t, y, e], [z, e], [z, y, e]].map((w, i) => ({ w, ok: !i, html: mon(fur, w) })), {
        key: `manh-${t.join('-')}-${j}`, label: `Hai manh mối: ${t.join(' ')}, not ${j}`, ask: async () => { await c.say([P.clue, wear(t)]); await c.nap(300); await c.say(not(j)); },
        explain: async o => { if (!same(o.w[0], t)) { await c.lit(o.el, [P.here, wear(o.w[0])]); await tell(t, o.w[0]); await c.say(wear(t)); } else await c.lit(o.el, [P.has, wear(y), not(j)]); }, brief: () => c.say([wear(t), not(j)]), found: o => dance(o.el),
      });
    };
    // hộp quà kín: nghe tên món, đoán mặc vào đâu
    const hop = () => c.sort({
      key: 'hop', label: 'Nghe tên đồ, xếp theo chỗ mặc', reask: P.ear,
      bins: [['h', '50 6 140 144'], ['t', '20 134 200 104'], ['f', '46 250 148 80']].map(([id, v]) => ({ id, html: `<span class="MD-m MD-bi">${mon(FUR[0], [], v)}</span>${P['b_' + id]}` })),
      items: ['hat', 'shoes', 'socks', 'T-shirt', one(['jacket', 'dress'])].map(i => ({ i, bin: W[i].r[0], html: '<span class="MD-box">🎁</span>' })),
      ask: () => c.say(P.sort), show: it => c.say(EN(it.i)),
      explain: async (it, b, api) => { await c.say(P.open); api.el.innerHTML = `<span class="MD-m">${icon([col(), it.i])}</span>`; G.sfx('pop'); await c.say([EN(it.i), mi(it.i)]); },
    });
    const rt = (a = ITEMS) => [col(), one(a)];
    if (lv === 1) {
      const I = any(ITEMS.filter(i => i !== 'skirt'), 7), q = any(COL, 4);
      return [nghe([q[0], I[0]], [[q[1], I[1]]]), mot([q[2], I[2]]), nghe([q[3], I[3]], [[q[3], I[4]], [q[3], I[5]]].slice(0, 2)), timMon(I[6]), mot([q[1], I[4]])];
    }
    if (lv === 2) {
      const I = any(WEARS, 2), pr = () => { let a = rt(), b; do b = rt(); while (clash(a[1], b[1]) || a[0] === b[0]); return [a, b]; };
      return [ta([col(), I[0]]), mot(rt(), 1), hop, haiLenh(...pr()), ta([col(), I[1]]), haiLenh(...pr())];
    }
    const p = any(PAIR, 3), neg = any(['hat', 'scarf', 'shoes', 'T-shirt', 'trousers'], 3), w = j => [col(), one(WEARS.filter(i => !clash(i, j) && !neg.slice(1).includes(i)))];
    return [motCau(p[0]), ta2(p[1]), khong(neg[0]), sua(w(neg[1]), neg[1]), manh(w(neg[2]), neg[2]), motCau(p[2])];
  }

  const cross = (a, f) => a.flatMap(i => COL.map(k => f([k, i])));
  G.Q.add({
    id: 'macdo', area: 'en', skill: 'en.quanao', trains: ['en.tu', 'en.manhmoi'], fresh: true,
    title: 'Tủ Đồ Của Quái', icon: '👕', who: `<span style="display:inline-block;width:.8em;height:1.1em;vertical-align:middle">${mon(FUR[0], [['red', 'hat'], ['blue', 'shoes'], ['yellow', 'scarf']])}</span>`,
    story: (h, s) => `${h} ơi, ${s} ơi! Quái con sắp đi dự tiệc mà chưa biết mặc gì!`,
    goals: ['Mình nghe tiếng Anh rồi lấy đồ cho quái nhé.', 'Mình nghe thật kỹ cả món và màu nhé.', 'Thử thách khó đây! Mình nghe hai món một lúc nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.entries(P).filter(([k]) => !/^b_/.test(k)).map(x => x[1]), ...ITEMS.map(mi), ...COL.map(mc), EN("Let's dance!"), ...[...ITEMS, ...COL].map(EN), ...cross(ITEMS, put), ...cross(WEARS, wear), ...WEARS.map(not), ...PAIR.flatMap(p => [put2(p), wear2(p)])],
  });
})();


// ===== Nhiệm vụ "Thắp Sáng Robot" (mach) — đồ vật cần điện, mạch kín thì đèn sáng, xoay dây nối mạch, tìm chỗ hở, vật cho điện đi qua =====
(function () {
  const X = G.XK, K = X.K, { card, pic } = G.K3, any = (a, n) => G.shuffle(a).slice(0, n), one = a => any(a, 1)[0];
  const S = {
    pin: `<rect x="30" y="16" width="40" height="72" rx="8" fill="#4fc46a" stroke="${K}" stroke-width="5"/><rect x="41" y="7" width="18" height="11" rx="3" fill="#c9c4dd" stroke="${K}" stroke-width="4"/><path d="M50 28v14M43 35h14M43 72h14" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    den: on => `${on ? '<circle cx="50" cy="42" r="47" fill="#ffe14d" opacity=".55"/>' : ''}<path d="M50 12a28 28 0 0 1 16 51v9H34v-9a28 28 0 0 1 16-51z" fill="${on ? '#ffe14d' : '#eef0f8'}" stroke="${K}" stroke-width="5"/><path d="M42 56l-4-16 12 8 12-8-4 16" fill="none" stroke="${on ? '#ff7a2f' : '#a3a3b0'}" stroke-width="4" stroke-linejoin="round"/><rect x="36" y="72" width="28" height="18" rx="5" fill="#8d80ab" stroke="${K}" stroke-width="4"/>`,
    robot: on => X.robot({ ...X.mine(), eyes: on ? 2 : 0, hc: on ? 'nhat' : 'xam' }),
  };
  // đồ vật: e = cần điện, m = cho điện đi qua
  const TH = {
    tivi: { i: '📺', t: 'Tivi', e: 1 }, may: { i: '💻', t: 'Máy tính', e: 1 }, den: { i: S.den(1), t: 'Bóng đèn', e: 1 }, quat: { i: `<circle cx="50" cy="40" r="32" fill="#e8f1ff" stroke="${K}" stroke-width="5"/>${[0, 120, 240].map(a => `<ellipse cx="50" cy="24" rx="9" ry="16" fill="#3f8fff" stroke="${K}" stroke-width="3" transform="rotate(${a} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="6" fill="#ffd23f" stroke="${K}" stroke-width="3"/><path d="M50 72v16M30 90h40" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`, t: 'Quạt máy', e: 1 }, tulanh: { i: `<rect x="26" y="6" width="48" height="86" rx="8" fill="#bfe9ff" stroke="${K}" stroke-width="5"/><path d="M26 38H74M36 20v10M36 48v16" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`, t: 'Tủ lạnh', e: 1 },
    sach: { i: '📖', t: 'Quyển sách' }, bong: { i: '⚽', t: 'Quả bóng' }, ghe: { i: '🪑', t: 'Cái ghế' }, giay: { i: '👟', t: 'Đôi giày' },
    chia: { i: '🔑', t: 'Chìa khoá kim loại', m: 1 }, thia: { i: '🥄', t: 'Thìa kim loại', m: 1 }, xu: { i: `<circle cx="50" cy="50" r="38" fill="#ffd23f" stroke="${K}" stroke-width="5"/><circle cx="50" cy="50" r="28" fill="none" stroke="#c99a1e" stroke-width="4"/><path d="M50 32l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#c99a1e"/>`, t: 'Đồng xu', m: 1 },
    go: { i: '🪵', t: 'Khúc gỗ' }, vit: { i: `<path d="M14 58q0 32 36 32t38-34q-14 6-26 0 8-8 6-20a20 20 0 0 0-40 2q0 10 6 16-14-2-20 4z" fill="#ffd23f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M28 36l-18 6 18 8z" fill="#ff8a2f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="34" r="4.5" fill="${K}"/>`, t: 'Vịt nhựa' }, tay: { i: `<g transform="rotate(-24 50 50)"><rect x="12" y="32" width="76" height="36" rx="8" fill="#ff9fc8" stroke="${K}" stroke-width="5"/><path d="M42 32v36" stroke="${K}" stroke-width="5"/><rect x="42" y="32" width="46" height="36" rx="8" fill="#3f8fff" stroke="${K}" stroke-width="5"/></g>`, t: 'Cục tẩy' },
  };
  const P = {
    need: 'Đồ nào cần điện mới chạy được?', yesE: 'Cần điện', noE: 'Không cần', safe: 'Pin nhỏ thì an toàn. Ổ điện thì con không chạm vào nhé.', lit: 'Đèn nào sáng?', ring: 'Dây nối kín một vòng thì đèn mới sáng.', gap: 'Dây bị hở, điện không đi qua được.', nopin: 'Không có pin thì không có điện.',
    turn: 'Con chạm vào dây để xoay nhé.', close: 'Nối dây thành một vòng kín.', stuck: 'Điện đi tới đây thì bị tắc.', spin: 'Con xoay mảnh dây này nhé.', find: 'Dây bị hở ở đâu? Con chạm vào nhé.', ok: 'Dây chỗ này vẫn liền.',
    metal: 'Vật nào cho điện đi qua?', yesM: 'Cho qua', noM: 'Không cho', which: 'Lấp chỗ hở bằng gì thì robot sáng mắt?', rule: 'Kim loại cho điện đi qua.', plast: 'Gỗ, nhựa và cao su không cho điện đi qua.', yes: 'Sáng rồi! Điện chạy hết một vòng.', end: 'Cả xưởng sáng trưng! Con là thợ điện robot tài giỏi!',
  };
  const eS = t => `${t.t} ${t.e ? 'cần điện mới chạy' : 'không cần điện'}.`, mS = t => `${t.t} ${t.m ? 'cho điện đi qua' : 'không cho điện đi qua'}.`;

  // vòng dây W x H ô: các ô viền theo chiều kim đồng hồ
  const ringOf = (W, H) => { const r = []; for (let x = 0; x < W; x++) r.push([x, 0]); for (let y = 1; y < H; y++) r.push([W - 1, y]); for (let x = W - 2; x >= 0; x--) r.push([x, H - 1]); for (let y = H - 2; y > 0; y--) r.push([0, y]); return r; };
  // góc: rot 0 nối phải + dưới; thẳng: rot 0 nối ngang
  const kind = (W, H, [x, y]) => { const cx = x === 0 || x === W - 1, cy = y === 0 || y === H - 1; return cx && cy ? { k: 'goc', r: x === 0 ? (y === 0 ? 0 : 3) : (y === 0 ? 1 : 2) } : { k: 'thang', r: cy ? 0 : 1 }; };
  const wire = (k, on, cut) => { const col = on ? '#ffb800' : '#ff5c6c', d = k === 'goc' ? 'M100 50H64Q50 50 50 64V100' : cut ? 'M0 50H28M72 50H100' : 'M0 50H100'; return `<svg viewBox="0 0 100 100"><path d="${d}" fill="none" stroke="${K}" stroke-width="22"/><path d="${d}" fill="none" stroke="${col}" stroke-width="12"/>${cut ? `<path d="M28 50l7-7M28 50l7 7M72 50l-7-7M72 50l-7 7" stroke="${K}" stroke-width="4" stroke-linecap="round"/>` : ''}</svg>`; };

  function rounds(c, lv) {
    const bin = (id, t, em) => ({ id, html: `<span class="K3-p">${pic(em)}</span>${t}` });
    const sort = (k, list, bins, ask, line) => () => c.sort({ key: 'xep-' + k, label: k === 'dien' ? 'Phân loại đồ cần điện' : 'Phân loại vật dẫn điện', skill: 'rb.mach', bins, items: list.map(t => ({ t: TH[t], bin: TH[t][k === 'dien' ? 'e' : 'm'] ? 1 : 0, html: card(TH[t].i) })), ask: () => c.say(ask), explain: async it => { await c.say(line(it.t)); if (k !== 'dien') await c.say(it.t.m ? P.rule : P.plast); }, after: () => c.say(k === 'dien' ? P.safe : P.rule) });
    const need = () => sort('dien', [...any(['tivi', 'may', 'quat', 'den', 'tulanh'], 2), ...any(['sach', 'bong', 'ghe', 'giay'], 2)], [bin(1, P.yesE, `<path d="M56 6L22 56h22l-8 38 42-54H54z" fill="#ffd23f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`), bin(0, P.noE, `<path d="M56 6L22 56h22l-8 38 42-54H54z" fill="#e4e2ee" stroke="#a3a3b0" stroke-width="5" stroke-linejoin="round"/><path d="M14 14L86 86" stroke="#ff5c6c" stroke-width="10" stroke-linecap="round"/>`)], P.need, eS)();
    const conduct = () => sort('dan', [...any(['chia', 'thia', 'xu'], 2), ...any(['go', 'vit', 'tay'], 3)], [bin(1, P.yesM, S.den(1)), bin(0, P.noM, S.den(0))], P.metal, mS)();
    // bốn mạch nhỏ: kín, hở trên, hở dưới, thiếu pin
    const mini = w => { const g = w === 'gap', h = w === 'gap2'; return `<svg viewBox="0 0 160 120"><g fill="none" stroke-linecap="round">${[[K, 11], ['#ff5c6c', 5]].map(([s, n]) => `<g stroke="${s}" stroke-width="${n}"><path d="M28 60V20H${g ? '62' : '132'}V20${g ? 'M98 20H132V60' : 'V60'}"/><path d="M28 60V102H${h ? '62M98 102H132V60' : '132V60'}"/></g>`).join('')}</g>${w === 'nopin' ? `<rect x="10" y="38" width="36" height="46" rx="8" fill="#fffaf0" stroke="${K}" stroke-width="4" stroke-dasharray="6 5"/>` : `<g transform="translate(3 34) scale(.52)">${S.pin}</g>`}<g transform="translate(104 24) scale(.6)">${S.den(w === 'ok')}</g></svg>`; };
    const lit = bads => () => c.choice({
      key: 'den-' + bads.join('-'), label: 'Chọn mạch điện làm đèn sáng', skill: 'rb.mach',
      options: ['ok', ...bads].map(w => ({ w, ok: w === 'ok', cls: 'pic', html: `<span class="K3-p">${mini(w).replace(/#ffe14d/g, '#eef0f8').replace('#ff7a2f', '#a3a3b0').replace(/<circle cx="50" cy="42" r="47"[^>]*>/, '')}</span>` })),
      ask: () => c.say(P.lit), explain: async o => { await c.say(o.w === 'nopin' ? P.nopin : P.gap); await c.say(P.ring); }, brief: () => c.say(P.ring), after: async el => { el.querySelector('.K3-p').innerHTML = mini('ok'); G.sfx('star'); await c.say(P.yes); },
    });
    // bảng mạch: pin ở giữa cạnh trái, đèn robot ở giữa cạnh phải
    function board(W, H, z) {
      const R = ringOf(W, H), el = G.el('div', 'MA-b'); el.style.cssText = `width:${W * z + 28}px;height:${H * z + 28}px`; const mid = Math.floor(H / 2), out = [];
      const order = []; const iPin = R.findIndex(([x, y]) => x === 0 && y === mid); for (let i = 1; i < R.length; i++) order.push(R[(iPin + i) % R.length]);
      const put = (h, [x, y], cls) => { const e = G.el(cls.includes('MA-w') ? 'button' : 'div', cls, h); e.style.cssText = `left:${x * z + 14}px;top:${y * z + 14}px;width:${z}px;height:${z}px`; el.appendChild(e); return e; };
      const up = wire('thang'); put(`<div style="transform:rotate(90deg)">${up}</div><div class="MA-i">${pic(S.pin)}</div>`, [0, mid], 'MA-f');
      const bot = put(`<div style="transform:rotate(90deg)">${up}</div><div class="MA-i MA-bot">${S.robot(0)}</div>`, [W - 1, mid], 'MA-f');
      order.forEach(([x, y]) => { if (x === W - 1 && y === mid) return; const k = kind(W, H, [x, y]), e = put(wire(k.k), [x, y], 'MA-w'); const t = { e, k: k.k, want: k.r, r: k.r, cut: false }; out.push(t); });
      const center = G.el('div', 'MA-c', pic(`<path d="M56 6L22 56h22l-8 38 42-54H54z" fill="#fff" opacity=".5"/>`)); el.appendChild(center);
      const V = {
        el, T: out, good: t => !t.cut && (t.k === 'goc' ? (t.r - t.want) % 4 === 0 : (t.r - t.want) % 2 === 0),
        draw() { out.forEach(t => { t.e.innerHTML = wire(t.k, t.on, t.cut); t.e.style.transform = `rotate(${t.r * 90}deg)`; }); },
        async flow() { for (const t of out) { if (!V.good(t)) return t; t.on = true; V.draw(); G.sfx('pop'); await c.nap(150); } bot.querySelector('.MA-bot').innerHTML = S.robot(1); el.classList.add('on'); G.sfx('star'); await c.nap(500); return null; },
        off() { out.forEach(t => { t.on = false; }); V.draw(); },
      };
      V.draw(); return V;
    }
    const xoay = (W, H, n) => () => {
      const V = board(W, H, W > 3 ? 132 : 152), mix = any(V.T, Math.min(n, V.T.length)), spin = () => mix.forEach(t => { do t.r = t.want + 1 + Math.floor(Math.random() * 3); while (V.good(t)); }); spin(); V.draw();
      return c.make({
        key: `xoay-${W}x${H}-${n}`, label: `Xoay ${n} mảnh dây cho kín mạch`, skill: 'rb.mach',
        build(host, api) { host.appendChild(V.el); V.T.forEach(t => { if (mix.includes(t)) t.e.classList.add('mv'); api.on(t.e, () => { t.r++; V.draw(); }); }); },
        check: () => V.T.every(V.good) || 'ho', reset: () => V.off(),
        async solve(fast) { for (const t of V.T) if (!V.good(t)) { while (!V.good(t)) t.r++; V.draw(); if (!fast) { G.sfx('pop'); await c.nap(320); } } }, wrong() { spin(); V.draw(); },
        ask: async again => { await c.say(P.close); if (!again || lv === 1) await c.say(P.turn); },
        explain: async () => { const t = await V.flow(); await c.lit(t.e, P.stuck); await c.say(P.spin); },
        brief: async () => { await V.flow(); await c.say(P.stuck); }, after: async () => { V.off(); await V.flow(); await c.say(P.yes); },
      });
    };
    const tim = (W, H) => () => {
      const V = board(W, H, W > 3 ? 132 : 152), bad = one(V.T.filter(t => t.k === 'thang')); bad.cut = true; V.draw(); const T = V.T.map(t => ({ el: t.e, t, ok: t === bad }));
      return c.tap({ key: `ho-${W}x${H}`, label: 'Tìm chỗ dây bị hở', skill: 'rb.mach', scene: V.el, targets: T, ask: () => c.say(P.find), explain: async x => { await c.lit(x.el, P.ok); await V.flow(); await c.say(P.stuck); V.off(); }, brief: async () => { await V.flow(); await c.say(P.stuck); V.off(); }, after: async () => { bad.cut = false; V.draw(); await V.flow(); await c.say(P.yes); } });
    };
    const lap = () => {
      const V = board(3, 3, 128), bad = one(V.T.filter(t => t.k === 'thang')); bad.cut = true; V.draw(); const g = one(['chia', 'thia', 'xu']);
      return c.choice({
        key: 'lap-' + g, label: `Lấp chỗ hở bằng ${TH[g].t.toLowerCase()}`, skill: 'rb.mach', scene: V.el, options: [g, ...any(['go', 'vit', 'tay'], 2)].map(k => ({ k, ok: k === g, cls: 'pic', html: card(TH[k].i) })),
        ask: () => c.say(P.which), explain: async o => { await c.say(mS(TH[o.k])); await c.say(P.rule); }, brief: () => c.say([mS(TH[g]), P.rule]), after: async () => { bad.cut = false; await V.flow(); await c.say(mS(TH[g])); },
      });
    };
    if (lv === 1) return [need, lit(['gap']), xoay(3, 3, 2), lit(['nopin', 'gap2']), xoay(3, 3, 3)];
    if (lv === 2) return [xoay(3, 3, 4), tim(3, 3), lap, xoay(3, 3, 6), lit(['gap', 'gap2']), tim(4, 3)];
    return [conduct, xoay(4, 3, 6), lap, tim(4, 3), xoay(4, 3, 8), lit(['gap', 'nopin'])];
  }
  const L = Object.values(TH);
  G.Q.add({
    id: 'mach', kid: 'bum', area: 'rb', skill: 'rb.mach', trains: ['kh.vatlieu'],
    title: 'Thắp Sáng Robot', icon: '💡', who: '👷',
    story: h => `${h} ơi, đèn trong xưởng tắt hết rồi! Nối dây giúp chú nhé.`,
    goals: ['Mình tìm hiểu điện và nối dây nhé.', 'Mình tìm chỗ dây bị hở nhé.', 'Thử thách đây! Mạch lớn hơn nhiều nhé.'],
    end: P.end, bg: X.BG.robot, rounds,
    css: X.CSS + `
.MA-b{position:relative;flex:none;background:#35506b;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K};background-image:radial-gradient(#4b6a89 3px,transparent 3.5px);background-size:32px 32px}
.MA-w,.MA-f{position:absolute;padding:0;background:none;border-radius:20px}.MA-w{transition:transform .22s}.MA-w svg,.MA-f>div>svg{width:100%;height:100%;display:block}
.MA-w.mv{box-shadow:inset 0 0 0 4px rgba(255,255,255,.4);background:rgba(255,255,255,.12)}
.K3-root .MA-w.g-locked{opacity:1;filter:none}.K3-root .MA-w.Q-lit{transform:none;background:rgba(255,230,128,.55)!important}
.MA-f>div{position:absolute;inset:0}.MA-i{padding:8px;display:flex;align-items:center;justify-content:center;background:rgba(191,224,245,.95);border-radius:22px;border:4px solid ${K};margin:9px}.MA-i svg{width:100%;height:100%}
.MA-c{position:absolute;left:50%;top:50%;width:90px;height:90px;transform:translate(-50%,-50%)}.MA-b.on .MA-c path{fill:#ffe14d;opacity:1}.MA-b.on{box-shadow:0 9px 0 ${K},0 0 60px 16px #ffe14d}
.q_mach3 .K3-card.pic{width:236px}.q_mach3 .K3-card.pic .K3-p{width:200px;height:170px}
`,
    lines: () => [...Object.values(P), ...L.filter(t => !t.m && !['go', 'vit', 'tay'].some(k => TH[k] === t)).map(eS), ...['chia', 'thia', 'xu', 'go', 'vit', 'tay'].map(k => mS(TH[k]))],
  });
})();


// ===== Nhiệm vụ "Câu Cá Nam Châm" (namcham) — thả nam châm xuống ao, xem vật nào dính; hai đầu nam châm hút, đẩy; hút xuyên qua giấy =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['kh.namcham'] = 'Nam châm hút gì';
  const FE = '#a9b6c6', FD = '#7f8da0', RED = '#ff4d5e', BLUE = '#3f8fff';
  const spoon = (f, d) => `<g transform="rotate(38 50 50)"><path d="M45 44h10l3 50q-8 6-16 0z" fill="${f}" ${S}/><ellipse cx="50" cy="26" rx="18" ry="23" fill="${f}" ${S}/>${d}</g>`;
  const key = (f, d) => `<g transform="rotate(-32 50 50)"><path d="M44 42H94V58H86V70H76V58H68V66H58V58H44z" fill="${f}" ${S}/><circle cx="27" cy="50" r="22" fill="${f}" ${S}/><circle cx="25" cy="50" r="8" fill="#fff" ${S}/>${d}</g>`;
  const CLIP = 'M36 34v36a14 14 0 0 0 28 0V26a20 20 0 0 0-40 0v46a26 26 0 0 0 52 0V32';

  // vật: n = tên có chất liệu, m = chất liệu
  const I = {
    dinh: { n: 'Đinh sắt', m: 'sat', a: `<g transform="rotate(35 50 50)"><path d="M44 18h12v56l-6 20-6-20z" fill="${FE}" ${S}/><rect x="30" y="7" width="40" height="13" rx="4" fill="${FD}" ${S}/></g>` },
    kep: { n: 'Kẹp giấy bằng sắt', m: 'sat', a: `<g transform="rotate(20 50 50) translate(0 -4)" fill="none" stroke-linecap="round"><path d="${CLIP}" stroke="${K}" stroke-width="14"/><path d="${CLIP}" stroke="${FE}" stroke-width="7"/></g>` },
    thia: { n: 'Thìa sắt', m: 'sat', a: spoon(FE, '<path d="M41 22q2-10 10-11" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>') },
    khoa: { n: 'Chìa khoá sắt', m: 'sat', a: key(FE, '<path d="M50 48h34" stroke="#fff" stroke-width="4" stroke-linecap="round"/>') },
    vit: { n: 'Ốc vít sắt', m: 'sat', a: `<path d="M32 8h36l16 17-16 17H32L16 25z" fill="${FD}" ${S}/><path d="M38 42h24v42l-12 10-12-10z" fill="${FE}" ${S}/><path d="M36 54l28 6M36 66l28 6M36 78l28 6" ${S}/>` },
    chao: { n: 'Chảo sắt', m: 'sat', a: `<path d="M62 54L92 84" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M62 54L92 84" stroke="${FD}" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="40" r="34" fill="${FD}" ${S}/><circle cx="40" cy="40" r="24" fill="#5b6778" stroke="${K}" stroke-width="3"/><path d="M26 34q4-10 14-11" stroke="#dbe4ee" stroke-width="5" fill="none" stroke-linecap="round"/>` },
    khuc: { n: 'Khúc gỗ', m: 'go', a: `<path d="M22 26H84Q97 26 97 52T84 78H22z" fill="#a5683a" ${S}/><ellipse cx="22" cy="52" rx="17" ry="26" fill="#f0c283" ${S}/><ellipse cx="22" cy="52" rx="8" ry="13" fill="none" stroke="#b9804a" stroke-width="4"/><path d="M50 40h32M56 54h32M48 67h32" stroke="#6f4122" stroke-width="4" stroke-linecap="round"/>` },
    thiago: { n: 'Thìa gỗ', m: 'go', a: spoon('#d99a5b', '<path d="M50 52v34M42 18q8 10 0 20M52 14q10 12 2 26" stroke="#9c6231" stroke-width="3" fill="none" stroke-linecap="round"/>') },
    vitn: { n: 'Con vịt nhựa', m: 'nhua', a: `<path d="M8 50Q20 58 34 52H62Q94 52 90 66Q84 86 48 86Q12 86 8 50z" fill="#ffd23f" ${S}/><circle cx="66" cy="34" r="23" fill="#ffd23f" ${S}/><path d="M86 32l12 5-12 7z" fill="#ff8a3c" ${S}/><circle cx="72" cy="29" r="4.5" fill="${K}"/><path d="M30 64q14 12 28 0" fill="none" ${S}/>` },
    khoan: { n: 'Chìa khoá nhựa', m: 'nhua', a: key('#ff8fc4', '<circle cx="64" cy="50" r="4" fill="#fff"/><circle cx="78" cy="50" r="4" fill="#fff"/>') },
    maybay: { n: 'Máy bay giấy', m: 'giay', a: `<path d="M4 46L96 12L62 84L44 60z" fill="#fff" ${S}/><path d="M96 12L44 60L40 88L54 72" fill="#d6e6f7" ${S}/><path d="M96 12L44 60" ${S}/>` },
    tat: { n: 'Chiếc tất vải', m: 'vai', a: `<path d="M34 10H68V50L88 68Q96 82 82 90Q70 94 58 86L34 66z" fill="#7ed957" ${S}/><path d="M34 10H68V26H34z" fill="#fff" ${S}/><path d="M34 40H68M34 53H70" stroke="#fff" stroke-width="6"/><path d="M34 10V66L58 86" fill="none" ${S}/>` },
    ung: { n: 'Chiếc ủng cao su', m: 'caosu', a: `<path d="M28 8H64V52Q92 54 92 78V84H28z" fill="#ffb020" ${S}/><path d="M24 82H94V92H24z" fill="#d9731a" ${S}/><path d="M28 8H64V22H28z" fill="#ffd77a" ${S}/><path d="M38 34v28" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>` },
    coc: { n: 'Cốc thuỷ tinh', m: 'kinh', a: `<path d="M20 10H80L70 92H30z" fill="#dff6ff" fill-opacity=".85" ${S}/><path d="M25 46H75L70 92H30z" fill="#8fdcff" fill-opacity=".8"/><path d="M20 10H80L70 92H30z" fill="none" ${S}/><path d="M34 22l5 54" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` },
    lon: { n: 'Lon nhôm', m: 'nhom', a: `<path d="M24 20Q24 12 34 10H66Q76 12 76 20V82Q74 92 64 92H36Q26 92 24 82z" fill="#e4ebf2" ${S}/><path d="M24 28H76V74H24z" fill="#23b58c" ${S}/><path d="M50 34q16 18 0 32q-16-14 0-32z" fill="#fff"/><ellipse cx="50" cy="13" rx="20" ry="6" fill="#f7fafc" ${S}/><path d="M46 12h10" ${S}/>` },
    nhan: { n: 'Nhẫn vàng', m: 'vang', a: `<circle cx="50" cy="62" r="29" fill="none" stroke="${K}" stroke-width="18"/><circle cx="50" cy="62" r="29" fill="none" stroke="#ffc933" stroke-width="10"/><path d="M34 14H66L76 26L50 46L24 26z" fill="#ff7fb0" ${S}/><path d="M24 26H76M42 26L50 46L58 26" fill="none" stroke="${K}" stroke-width="3"/>` },
    chuong: { n: 'Chuông đồng', m: 'dong', a: `<circle cx="50" cy="84" r="9" fill="#8f4f1c" ${S}/><path d="M50 14c-24 0-22 34-26 48l-10 16h72L76 62c-4-14-2-48-26-48z" fill="#d9853b" ${S}/><circle cx="50" cy="11" r="7" fill="#d9853b" ${S}/><path d="M36 34q-4 12-5 24" stroke="#ffd9a8" stroke-width="7" fill="none" stroke-linecap="round"/>` },
  };
  for (const k in I) I[k].k = k;
  const MAT = { sat: 'Nam châm hút sắt.', go: 'Nam châm không hút gỗ.', nhua: 'Nam châm không hút nhựa.', giay: 'Nam châm không hút giấy.', vai: 'Nam châm không hút vải.', caosu: 'Nam châm không hút cao su.', kinh: 'Nam châm không hút thuỷ tinh.', nhom: 'Nam châm không hút nhôm.', vang: 'Nam châm không hút vàng.', dong: 'Nam châm không hút đồng.' };
  const ALL = Object.values(I), fe = x => x.m === 'sat', IRON = ALL.filter(fe), METAL = [I.lon, I.nhan, I.chuong], SOFT = ALL.filter(x => !fe(x) && !METAL.includes(x));
  const name = x => x.n + '.', mat = x => MAT[x.m];

  const P = {
    fish: 'Con kéo nam châm tới từng vật nhé.', fishAll: 'Vật nào dính, mình câu lên hết.', left: 'Dưới nước vẫn còn đồ bằng sắt.',
    stick: 'Nam châm hút vật nào?', not: 'Vật nào nam châm không hút?', test: 'Mình thả nam châm thử nhé.',
    sort: 'Con đoán xem, vật này có dính nam châm không?', metal: 'Vật nào cũng là kim loại. Con đoán vật nào dính nhé.', tap: 'Con tìm hết đồ bằng sắt nhé.',
    allFe: 'Con câu được toàn đồ bằng sắt!', notAll: 'Không phải kim loại nào cũng dính nam châm.',
    cat: 'Mèo nói: Kim loại nào cũng dính nam châm.', catQ: 'Vật nào cho thấy mèo nói sai?', catFe: 'Vật này dính, nên mèo chưa sai.', catNo: 'Vật này không phải kim loại.',
    boxIn: 'Trong hộp giấy có một vật. Mình đưa nam châm tới.', boxY: 'Hộp bị hút lên! Vật nào ở trong hộp?', boxN: 'Hộp nằm yên. Vật nào ở trong hộp?', boxY2: 'Hộp bị hút thì vật trong hộp phải dính.', boxN2: 'Hộp nằm yên thì vật trong hộp không dính.',
    maze: 'Nam châm ở dưới tờ giấy. Chìa khoá sắt ở trên.', mazeQ: 'Con đưa chìa khoá tới cánh cửa nhé.', mazeNo: 'Chìa khoá chưa tới cánh cửa.', mazeTip: 'Con đi từng ô, tránh hòn đá nhé.', paper: 'Nam châm hút được xuyên qua tờ giấy.',
    pole: 'Hai nam châm này hút nhau hay đẩy nhau?', look: 'Con nhìn màu ở hai đầu gần nhau nhé.', diff: 'Hai đầu khác màu thì hút nhau.', same: 'Hai đầu cùng màu thì đẩy nhau.',
    wagon: 'Toa nào dính được vào đầu tàu?', keep: 'Các toa giữ nguyên, không quay đầu.', train: 'Con chạm vào toa để quay đầu.', trainQ: 'Làm cho các toa hút nhau nhé.', trainNo: 'Chỗ này hai đầu đang đẩy nhau.',
    end: 'Con câu giỏi quá! Con hiểu nam châm rồi!',
  };

  const MAG = `<path d="M10 90V46a40 40 0 0 1 80 0V90H64V48a14 14 0 0 0-28 0V90z" fill="${RED}" ${S}/><path d="M10 68H36V90H10zM64 68H90V90H64z" fill="#eef3f8" ${S}/><path d="M22 44q3-20 20-25" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const YES = `<g transform="translate(14 -2) scale(.72)">${MAG}</g><g transform="translate(26 58) scale(.42)">${I.dinh.a}</g><path d="M70 76l10 12L98 60" fill="none" stroke="#2f9e44" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  const NO = `<g transform="translate(14 -2) scale(.72)">${MAG}</g><path d="M72 66L96 92M96 66L72 92" stroke="#e2304a" stroke-width="10" stroke-linecap="round"/>`;
  const ROCK = `<path d="M10 74Q8 44 32 32Q54 16 76 34Q94 48 90 76Q84 88 50 88Q14 88 10 74z" fill="#9aa0ad" ${S}/><path d="M30 50q10-10 24-8" stroke="#dfe3ea" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const DOOR = `<path d="M18 96V40a32 32 0 0 1 64 0V96z" fill="#c97b3d" ${S}/><path d="M39 14V96M61 14V96" stroke="#8a4f22" stroke-width="4"/><circle cx="70" cy="58" r="6" fill="#ffd23f" ${S}/>`;
  const BOX = `<path d="M8 36H92V92H8z" fill="#d9a066" ${S}/><path d="M8 36L20 16H80L92 36z" fill="#efc08a" ${S}/><path d="M42 16H58V52H42z" fill="#f7dfb8" ${S}/><text x="50" y="84" font-size="32" font-weight="900" text-anchor="middle" fill="${K}">?</text>`;
  const bar = (l, r) => `<svg viewBox="0 0 220 84"><path d="M112 4H24Q4 4 4 24V60Q4 80 24 80H112z" fill="${l}" ${S}/><path d="M108 4H196Q216 4 216 24V60Q216 80 196 80H108z" fill="${r}" ${S}/><path d="M22 20H94M126 20H198" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/></svg>`;
  const mini = (x, y) => `<rect x="${x}" y="24" width="34" height="30" rx="7" fill="${FE}" ${S}/>`;
  const arrow = (x, d) => `<path d="M${x - d * 13} 76H${x + d * 11}M${x + d * 2} 66l${d * 11} 10l${-d * 11} 10" fill="none" stroke="${d === (x < 50 ? 1 : -1) ? '#2f9e44' : '#e2304a'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const PULL = mini(15) + mini(51) + arrow(28, 1) + arrow(72, -1), PUSH = mini(3) + mini(63) + arrow(24, -1) + arrow(76, 1);
  const tip = (x, f) => `<rect x="${x}" y="54" width="24" height="34" rx="5" fill="${f}" ${S}/>`;
  const WOOD = '#d9a066', other = f => f === RED ? BLUE : RED;
  const wheels = a => a.map(x => `<circle cx="${x}" cy="92" r="14" fill="#4a4560" ${S}/><circle cx="${x}" cy="92" r="4" fill="#fff"/>`).join('');
  const wagon = (l, r, load, body) => `<svg viewBox="0 0 150 110">${tip(2, l)}${tip(124, r)}<text x="75" y="42" font-size="44" text-anchor="middle">${load}</text><path d="M22 38H128V86H22z" fill="${body}" ${S}/><path d="M32 52H118" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>${wheels([48, 102])}</svg>`;
  const loco = r => `<svg viewBox="0 0 170 110">${tip(144, r)}<path d="M28 34V12H50V34" fill="#4a4560" ${S}/><path d="M18 40H92V86H18Q8 62 18 40z" fill="#23b58c" ${S}/><path d="M92 12H146V86H92z" fill="#17936f" ${S}/><path d="M104 24H134V48H104z" fill="#dff3ff" ${S}/><circle cx="24" cy="58" r="8" fill="#ffd23f" ${S}/>${wheels([42, 78, 120])}</svg>`;

  const CSS = `
.q_namcham3 .K3-card.pic{width:220px;height:222px;font-size:28px;white-space:nowrap}
.NC-pond{position:relative;border:6px solid ${K};border-radius:34px;box-shadow:0 9px 0 ${K};overflow:hidden;box-sizing:content-box;flex:none}
.NC-pond>svg{position:absolute;inset:0;width:100%;height:100%}
.NC-pond>.NC-it,.NC-pond>.NC-mag{position:absolute;left:0;top:0;padding:0;border:0;background:none}
.NC-it svg,.NC-mag svg{width:100%;height:100%;display:block;pointer-events:none;overflow:visible}
.NC-it{filter:drop-shadow(0 0 5px #fff)}
.NC-mag{z-index:6;cursor:grab}
.q_namcham3 .NC-it.found{outline:0}
.NC-it.no:after{content:'✘';position:absolute;right:-8px;top:-10px;width:38px;height:38px;border-radius:50%;background:#e2304a;color:#fff;font-size:24px;line-height:36px;font-weight:900;border:3px solid ${K};box-sizing:border-box}
.NC-bub{font-size:104px;line-height:1}
.NC-lv{display:flex;align-items:center;gap:26px}
.NC-grid{position:relative;background:#fffdf4;border:6px solid ${K};border-radius:22px;box-shadow:0 9px 0 ${K};box-sizing:content-box}
.NC-cell{position:absolute;padding:8px;border:3px dashed #cdbfa3;background:none;border-radius:16px;box-sizing:border-box;touch-action:none}
.NC-cell svg,.NC-tok svg{width:100%;height:100%;pointer-events:none}
.NC-tok{position:absolute;pointer-events:none;transition:left .22s,top .22s}
.NC-track{position:relative;display:flex;align-items:flex-end;justify-content:center;height:190px;width:850px;overflow:hidden;border-radius:34px;border:6px solid ${K};background:linear-gradient(#bfe9ff 0 70%,#8ed168 70%);box-shadow:0 9px 0 ${K};padding-bottom:26px;box-sizing:border-box}
.NC-track:after{content:'';position:absolute;left:0;right:0;bottom:16px;height:10px;background:#8a6a4a;border-top:4px solid ${K}}
.NC-car{width:134px;height:98px;margin-left:24px;padding:0;border:0;background:none;transition:margin .4s,transform .3s;flex:none;position:relative;z-index:2}
.NC-car svg{width:100%;height:100%;display:block;pointer-events:none}
.NC-car.lo{width:152px;margin-left:0}
.NC-car.push{animation:NC-push .5s 3}
.NC-train{display:flex;align-items:flex-end;transition:transform 1.7s ease-in}
@keyframes NC-push{40%{transform:translateX(9px)}100%{transform:translateX(0)}}
.NC-bars{display:flex;align-items:center;justify-content:center;width:640px;height:170px;gap:90px}
.NC-bars svg{width:220px;height:84px;transition:transform .55s cubic-bezier(.5,0,.9,.6)}
.q_namcham3 .K3-card.car .K3-p{width:176px;height:130px}
.q_namcham3 .K3-card.car{height:176px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9f0ff"/><circle cx="1120" cy="90" r="54" fill="#ffe066"/><path d="M0 250Q160 150 330 240T690 220T1020 240T1280 200V800H0z" fill="#a9e08a"/><path d="M0 380Q300 300 640 370T1280 340V800H0z" fill="#8bd06c"/><path d="M0 610Q320 540 700 600T1280 570V800H0z" fill="#5cc3ee"/><path d="M60 700q30-18 60 0t60 0M960 690q30-18 60 0t60 0M520 750q30-18 60 0t60 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M70 640V470M96 650V500M1200 610V440M1226 620V480" stroke="#4d9a3a" stroke-width="9" stroke-linecap="round"/><path d="M70 480V430M96 508V462M1200 450V400M1226 488V446" stroke="#9a5b2e" stroke-width="22" stroke-linecap="round"/></svg>`;

  // Ao câu: rộng w, cao h; nam châm treo trên dây; reel(it) thả nam châm tới vật, vật sắt thì bay lên dính
  function pond(c, w, h, o = {}) {
    const wy = o.wy || 86, m = 78, hx = o.hx || w / 2 - m / 2, hy = 12, el = G.el('div', 'NC-pond'); el.style.width = w + 'px'; el.style.height = h + 'px';
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#e6f8ff"/><path d="M0 ${wy}Q${w / 8} ${wy - 12} ${w / 4} ${wy}T${w / 2} ${wy}T${w * .75} ${wy}T${w} ${wy}V${h}H0z" fill="#6fd0f5" stroke="${K}" stroke-width="4"/><path d="M0 ${h - 26}Q${w / 4} ${h - 44} ${w / 2} ${h - 24}T${w} ${h - 30}V${h}H0z" fill="#f2d79a"/><g fill="#fff" opacity=".6"><circle cx="${w * .07}" cy="${h * .66}" r="8"/><circle cx="${w * .1}" cy="${h * .56}" r="5"/><circle cx="${w * .95}" cy="${h * .6}" r="7"/></g><path d="M-6 ${wy - 16}L${hx + m / 2} 5" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-6 ${wy - 16}L${hx + m / 2} 5" stroke="#c98a4e" stroke-width="6" stroke-linecap="round"/><path class="ln" stroke="${K}" stroke-width="4" fill="none"/></svg>`;
    const mag = G.el('div', 'NC-mag', pic(MAG)), ln = el.querySelector('.ln'); mag.style.width = mag.style.height = m + 'px'; mag.style.zIndex = 6; el.appendChild(mag);
    const at = (e, x, y) => { e._x = x; e._y = y; e.style.left = x + 'px'; e.style.top = y + 'px'; };
    const line = (dx = 0, dy = 0) => ln.setAttribute('d', `M${hx + m / 2} 5L${mag._x + dx + m / 2} ${mag._y + dy + 6}`);
    const move = (list, ms) => new Promise(done => {
      const t0 = performance.now(), from = list.map(([e]) => [e._x, e._y]);
      const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / ms)), q = p * p * (3 - 2 * p); list.forEach(([e, x, y], i) => at(e, from[i][0] + (x - from[i][0]) * q, from[i][1] + (y - from[i][1]) * q)); line(); if (p < 1 && el.isConnected) requestAnimationFrame(f); else done(); };
      requestAnimationFrame(f);
    });
    at(mag, hx, hy); line();
    const pd = { el, mag, line, at, n: 0,
      add(k, x, y, s, tag = 'div') { const e = G.el(tag, 'NC-it', pic(k.a)); e._k = k; e._s = s; e.style.width = e.style.height = s + 'px'; at(e, x, y); el.insertBefore(e, mag); return e; },
      clear() { el.querySelectorAll('.NC-it').forEach(e => e.remove()); at(mag, hx, hy); line(); },
      async reel(e, keep) {        // keep: vật sắt bay vào giỏ
        const mx = e._x + e._s / 2 - m / 2, my = e._y - m * .72;
        await c.guard(move([[mag, mx, Math.max(hy, my - 14)]], 480));
        if (!fe(e._k)) { for (const d of [12, -12, 12, 0]) await c.guard(move([[mag, mx + d, my]], 110)); e.classList.add('no'); G.sfx('tap'); await c.guard(move([[mag, hx, hy]], 420)); return; }
        const up = Math.max(hy, my - 14), off = m * .7; e.style.zIndex = 5;
        await c.guard(move([[e, e._x, up + off]], 130)); G.sfx('pop'); await c.nap(160);
        await c.guard(move([[mag, hx, hy], [e, hx + m / 2 - e._s / 2, hy + off]], 520));
        if (keep) { const i = pd.n++; e.style.width = e.style.height = '66px'; e._s = 66; await c.guard(move([[e, w - 90 - i * 58, 8]], 300)); }
      },
      async trial(k) { pd.clear(); const e = pd.add(k, w / 2 - 50, h - 112, 100); await c.nap(250); await pd.reel(e); } };
    return pd;
  }

  const MAZE = { 2: [['S.#..', '.#...', '....D'], ['..#.D', '.....', 'S#...'], ['S....', '##.#.', '...#D']], 3: [['S..#..D', '.#.#.#.', '.#...#.', '.##.#..'], ['..S#...', '.#.#.#.', '.#...#.', '...#.#D'], ['S#...#.', '.#.#.#D', '...#...', '.#.##.#']] };

  function rounds(c, lv) {
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')], sayNames = async () => { for (const e of cards()) await c.lit(e, name(e._o.k)); };
    const opt = (k, ok) => ({ k, ok, cls: 'pic', html: card(k.a) });
    const scatter = (pd, ks, tag) => { const cols = 4, r = G.shuffle(Array.from({ length: 8 }, (_, i) => i)); return ks.map((k, i) => pd.add(k, 34 + (r[i] % cols) * 184 + Math.random() * 30, 134 + (r[i] >> 2) * 140 + Math.random() * 14, 112, tag)); };

    // Câu thử tự do: kéo nam châm tới từng vật, câu hết đồ sắt
    const fishQ = (a, b) => () => {
      const ks = [...some(IRON, a), ...some(SOFT, b)]; let pd, its, busy = false, tried = 0, lx = 0, ly = 0, sx = 0, sy = 0;
      const rest = () => its.filter(e => fe(e._k) && !e._got);
      const go = async (e, from) => { if (busy || e._got) return; busy = true; tried++; if (from) { pd.at(pd.mag, from[0], from[1]); pd.line(); } if (fe(e._k)) e._got = 1; await pd.reel(e, true); busy = false; };
      const fill = api => { pd.clear(); pd.n = 0; tried = 0; its = scatter(pd, ks, 'button'); its.forEach(e => api.on(e, () => go(e))); }; let A;
      return c.make({
        key: 'cau-thu', label: 'Câu hết đồ bằng sắt bằng nam châm',
        build(host, api) {
          A = api; pd = pond(c, 760, 424, { hx: 330, wy: 112 }); host.appendChild(pd.el); fill(api);
          api.drag(pd.mag, { targets: () => its.filter(e => !e._got), can: () => !busy, drop: t => { if (t) go(t, [pd.mag._x + lx, pd.mag._y + ly]).catch(() => {}); else pd.line(); } });
          pd.mag.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; lx = ly = 0; });
          pd.mag.addEventListener('pointermove', e => { if (!pd.mag.classList.contains('Q-drag')) return; lx = e.clientX - sx; ly = e.clientY - sy; pd.line(lx, ly); });
        },
        ready: () => tried > 0 && !busy, check: () => rest().length ? 'left' : true, reset: () => { fill(A); c.lock(its, true); },
        solve: async fast => { for (const e of rest()) { if (fast) { e._got = 1; e.remove(); tried++; } else await go(e); } }, wrong: () => { tried = 1; },
        ask: () => c.say([P.fish, P.fishAll]),
        explain: async () => { await c.say(P.left); const e = rest()[0]; e.classList.add('Q-lit'); await c.say([name(e._k), mat(e._k)]); e.classList.remove('Q-lit'); },
        after: () => c.say([P.allFe, mat(I.dinh)]),
      });
    };
    // Chọn vật dính (want) hoặc không dính, rồi thả nam châm thử
    const pickQ = (want, ks) => () => {
      const pd = pond(c, 620, 290), ok = ks.find(k => fe(k) === want);
      return c.choice({
        key: (want ? 'dinh-' : 'khong-') + ok.k, label: (want ? 'Vật nam châm hút: ' : 'Vật nam châm không hút: ') + ok.n, scene: pd.el, options: ks.map(k => opt(k, k === ok)),
        ask: async re => { if (!re) await sayNames(); await c.say(want ? P.stick : P.not); },
        explain: async o => { await c.say(P.test); await pd.trial(o.k); await c.say([name(o.k), mat(o.k)]); pd.clear(); },
        brief: async o => { await pd.trial(o.k); await c.say(mat(o.k)); pd.clear(); },
        after: async e => { await pd.trial(e._o.k); await c.say(mat(e._o.k)); },
      });
    };
    // Đoán rồi thử, ghi vào hai cột ✔ ✘
    const sortQ = (id, label, ks, talk) => () => {
      const pd = pond(c, 600, 226, { wy: 80 });
      return c.sort({
        key: id, label, scene: pd.el, bins: [{ id: 1, html: `<span class="K3-p">${pic(YES)}</span>Dính` }, { id: 0, html: `<span class="K3-p">${pic(NO)}</span>Không dính` }],
        items: ks.map(k => ({ k, bin: fe(k) ? 1 : 0, html: card(k.a) })),
        ask: () => c.say(talk ? P.metal : P.sort), show: it => c.say(name(it.k)),
        placed: async it => { await pd.trial(it.k); if (talk) await c.say(mat(it.k)); await c.nap(250); pd.clear(); },
        explain: async (it, bin, api) => { await c.say(P.test); api.el.style.visibility = 'hidden'; await pd.trial(it.k); await c.say(mat(it.k)); pd.clear(); api.el.style.visibility = ''; },
        after: () => c.say(talk ? P.notAll : mat(I.dinh)),
      });
    };
    const tapQ = (a, b) => () => {
      const pd = pond(c, 760, 424, { hx: 330, wy: 112 }), its = scatter(pd, [...some(IRON, a), ...some(SOFT, b)], 'button');
      return c.tap({
        key: 'tim-sat', label: 'Tìm hết đồ bằng sắt', scene: pd.el, targets: its.map(el => ({ el, ok: fe(el._k) })),
        reshuffle: () => { const L = its.filter(e => !e.classList.contains('found')), p = G.shuffle(L.map(e => [e._x, e._y])); L.forEach((e, i) => { e.classList.remove('no'); pd.at(e, ...p[i]); }); },
        ask: () => c.say(P.tap), found: t => pd.reel(t.el, true),
        explain: async t => { await pd.reel(t.el); await c.say([name(t.el._k), mat(t.el._k)]); }, after: () => c.say(P.allFe),
      });
    };
    // Tìm vật chứng tỏ câu nói của mèo là sai
    const catQ = () => {
      const pd = pond(c, 480, 290), bad = one(METAL), box = G.el('div', 'NC-lv', '<div class="NC-bub">🐱</div>'); box.appendChild(pd.el);
      return c.choice({
        key: 'meo-' + bad.k, label: `Chứng tỏ không phải kim loại nào cũng dính: ${bad.n}`, scene: box, options: [opt(bad, true), opt(one(IRON), false), opt(one(SOFT), false)],
        ask: async re => { await c.say(P.cat); if (!re) await sayNames(); await c.say(P.catQ); },
        explain: async o => { await pd.trial(o.k); await c.say(name(o.k)); await c.say(fe(o.k) ? P.catFe : P.catNo); pd.clear(); },
        after: async e => { await pd.trial(e._o.k); await c.say([mat(e._o.k), P.notAll]); },
      });
    };
    // Hộp kín: nhìn hộp bị hút hay không mà đoán vật bên trong
    const boxQ = () => {
      const y = Math.random() < .5, ok = y ? one(IRON) : one(METAL), rest = y ? [one(METAL), one(SOFT)] : some(IRON, 2), pd = pond(c, 560, 290);
      const hop = { a: BOX, m: y ? 'sat' : 'giay' }, show = async () => { await pd.trial(hop); pd.el.querySelector('.NC-it').classList.remove('no'); };
      return c.choice({
        key: (y ? 'hop-hut-' : 'hop-yen-') + ok.k, label: `Đoán vật trong hộp ${y ? 'bị hút' : 'không bị hút'}: ${ok.n}`, scene: pd.el, options: [opt(ok, true), ...rest.map(k => opt(k, false))],
        ask: async re => { await c.say(P.boxIn); await show(); await c.say(y ? P.boxY : P.boxN); if (!re) await sayNames(); },
        explain: async o => { await c.say([name(o.k), mat(o.k)]); await c.say(y ? P.boxY2 : P.boxN2); }, brief: o => c.say(mat(o.k)),
        after: async e => { await pd.trial(e._o.k); await c.say(mat(e._o.k)); },
      });
    };
    // Nam châm dưới giấy kéo chìa khoá đi
    const mazeQ = () => {
      const M = one(MAZE[lv === 3 ? 3 : 2]), W = M[0].length, H = M.length, s = lv === 3 ? 98 : 112, find = ch => { const y = M.findIndex(r => r.includes(ch)); return [M[y].indexOf(ch), y]; }, S0 = find('S'), D = find('D');
      let p, keyEl, magEl, cells = [], busy = false; const free = (x, y) => M[y] && M[y][x] && M[y][x] !== '#';
      const put = (x, y) => { p = [x, y]; [keyEl, magEl].forEach(e => { e.style.left = x * s + 'px'; e.style.top = y * s + 'px'; }); };
      const go = async (x, y) => { if (busy || (x !== p[0]) === (y !== p[1])) return; const dx = Math.sign(x - p[0]), dy = Math.sign(y - p[1]); busy = true; while ((p[0] !== x || p[1] !== y) && free(p[0] + dx, p[1] + dy)) { put(p[0] + dx, p[1] + dy); await c.nap(150); } busy = false; };
      const path = () => { const q = [[p]], seen = new Set([p + '']); while (q.length) { const r = q.shift(), [x, y] = r[r.length - 1]; if (x === D[0] && y === D[1]) return r; for (const n of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (free(...n) && !seen.has(n + '')) { seen.add(n + ''); q.push([...r, n]); } } };
      return c.make({
        key: 'xuyen-giay', label: 'Dùng nam châm dưới giấy đưa chìa khoá tới cửa',
        build(host, api) {
          const g = G.el('div', 'NC-grid'); g.style.width = W * s + 'px'; g.style.height = H * s + 'px'; host.appendChild(g);
          const tok = (a, st) => { const e = G.el('div', 'NC-tok', pic(a)); e.style.cssText = `width:${s}px;height:${s}px;box-sizing:border-box;` + st; g.appendChild(e); return e; };
          magEl = tok(MAG, 'padding:0;opacity:.38');
          M.forEach((r, y) => [...r].forEach((ch, x) => { const b = G.el(ch === '#' ? 'div' : 'button', 'NC-cell', ch === '#' ? pic(ROCK) : ch === 'D' ? pic(DOOR) : ''); b.style.cssText = `left:${x * s}px;top:${y * s}px;width:${s}px;height:${s}px`; if (ch === '#') b.style.borderColor = 'transparent'; else { b._p = [x, y]; cells.push(api.on(b, () => go(x, y))); } g.appendChild(b); }));
          keyEl = tok(I.khoa.a, 'padding:12px;z-index:3'); put(...S0);
          g.addEventListener('pointermove', e => { if (!e.buttons) return; const t = document.elementFromPoint(e.clientX, e.clientY), b = t && t.closest('.NC-cell'); if (b && b._p && !b.disabled) go(...b._p).catch(() => {}); });
        },
        ready: () => p + '' !== S0 + '' && !busy, check: () => p + '' === D + '' || 'chua', reset: () => put(...S0),
        solve: async fast => { for (const n of path().slice(1)) { put(...n); if (!fast) { G.sfx('pop'); await c.nap(280); } } }, wrong: () => put(...path()[1]),
        ask: () => c.say([P.maze, P.mazeQ]), explain: () => c.say([P.mazeNo, P.mazeTip]), brief: () => c.say(P.mazeNo), after: () => c.say(P.paper),
      });
    };
    // Hai thanh nam châm: hút hay đẩy
    const poleQ = () => {
      const a = one([RED, BLUE]), b = one([RED, BLUE]), pull = a !== b, box = G.el('div', 'K3-panel NC-bars', bar(other(a), a) + bar(b, other(b))), [l, r] = box.children;
      const show = async () => { const t = d => { l.style.transform = `translateX(${d}px)`; r.style.transform = `translateX(${-d}px)`; }; t(pull ? 45 : 26); await c.nap(560); G.sfx(pull ? 'pop' : 'tap'); if (!pull) { t(-28); await c.nap(560); t(20); await c.nap(560); t(-28); await c.nap(400); } };
      return c.choice({
        key: pull ? 'khac-mau' : 'cung-mau', label: pull ? 'Hai đầu khác màu hút nhau' : 'Hai đầu cùng màu đẩy nhau', scene: box,
        options: [{ ok: pull, cls: 'pic', html: card(PULL, 'Hút nhau') }, { ok: !pull, cls: 'pic', html: card(PUSH, 'Đẩy nhau') }],
        ask: () => c.say([P.diff, P.same, P.pole]), explain: async () => { await c.say(P.look); await show(); await c.say(pull ? P.diff : P.same); l.style.transform = r.style.transform = ''; },
        after: async () => { await show(); await c.say(pull ? P.diff : P.same); },
      });
    };
    const CARGO = () => some([['🍎', '#ffd23f'], ['🎁', '#c79bff'], ['🧸', '#ff9f6b'], ['⚽', '#7fd6c2'], ['🥕', '#ffc2d9'], ['🐥', '#a8d86e']], 4);
    const mkCar = (l, r, [a, b]) => G.el('div', 'NC-car', wagon(l, r, a, b)), track = kids => { const t = G.el('div', 'NC-track'), tr = G.el('div', 'NC-train'); tr.append(...kids); t.appendChild(tr); t._tr = tr; return t; };
    const mkLoco = f => G.el('div', 'NC-car lo', loco(f)), leave = async tr => { tr.style.transform = 'translateX(-900px)'; await c.nap(1500); };
    // Chọn toa dính được vào đầu tàu
    const wagonQ = () => {
      const f = one([RED, BLUE]), g = CARGO(), t = track([mkLoco(f)]), O = [[other(f), f, 1], [f, other(f), 0], [WOOD, WOOD, 0]].map(([l, r, ok], i) => ({ l, r, i, ok: !!ok, g: g[i], cls: 'pic car', html: `<span class="K3-p">${wagon(l, r, ...g[i])}</span>` })); let car;
      const go = async o => { if (car) car.remove(); car = mkCar(o.l, o.r, o.g); car.style.marginLeft = '110px'; t._tr.appendChild(car); await c.nap(300); car.style.marginLeft = o.ok ? '0' : '24px'; await c.nap(450); if (o.ok) G.sfx('pop'); else if (o.i === 1) { car.classList.add('push'); await c.nap(900); car.style.marginLeft = '110px'; } };
      return c.choice({
        key: 'chon-toa', label: 'Chọn toa có đầu nam châm hút đầu tàu', scene: t, options: O, ask: () => c.say([P.wagon, P.keep]),
        explain: async o => { await go(o); await c.say(o.i === 1 ? P.same : MAT.go); await c.say(P.look); car.remove(); }, after: async e => { await go(e._o); await c.say(P.diff); await leave(t._tr); },
      });
    };
    // Quay đầu các toa cho cả đoàn tàu hút nhau
    const trainQ = n => () => {
      const f = one([RED, BLUE]), g = CARGO(); let flip, els, t, st0;
      do st0 = Array.from({ length: n }, () => Math.random() < .5); while (st0.filter(Boolean).length < n - 2 || !st0.includes(true));
      const draw = () => els.forEach((e, i) => { const l = flip[i] ? f : other(f); e.innerHTML = wagon(l, other(l), ...g[i]); }), left = i => flip[i] ? f : other(f), right = i => i < 0 ? f : other(left(i)), bad = () => flip.findIndex((_, i) => left(i) === right(i - 1));
      return c.make({
        key: 'noi-tau-' + n, label: `Xoay ${n} toa để các đầu nam châm hút nhau`,
        build(host, api) { flip = [...st0]; els = flip.map((_, i) => api.on(G.el('button', 'NC-car'), async e => { flip[i] = !flip[i]; e.style.transform = 'rotateY(90deg)'; await c.nap(160); draw(); e.style.transform = ''; })); t = track([mkLoco(f), ...els]); host.appendChild(t); draw(); },
        check: () => bad() < 0 || 'day', reset: () => { flip = [...st0]; draw(); },
        solve: async fast => { for (let i = 0; i < n; i++) if (flip[i]) { flip[i] = false; draw(); if (!fast) { G.sfx('pop'); await c.nap(500); } } }, wrong: () => { flip = [...st0]; draw(); },
        ask: () => c.say([P.train, P.trainQ]),
        explain: async () => { const e = els[bad()]; e.classList.add('push'); await c.say([P.trainNo, P.same]); e.classList.remove('push'); }, brief: () => c.say(P.diff),
        after: async () => { els.forEach(e => { e.style.marginLeft = '0'; }); await c.nap(400); G.sfx('pop'); await c.say(P.diff); await leave(t._tr); },
      });
    };

    if (lv === 1) {
      const a = some(IRON, 2), b = some(SOFT, 2), rest = L => k => !L.includes(k);
      return [fishQ(2, 3), pickQ(true, [a[0], b[0]]), sortQ('doan-thu', 'Đoán vật dính hay không dính nam châm', [...some(IRON.filter(rest(a)), 2), ...some(SOFT.filter(rest(b)), 2)]), pickQ(false, [b[1], a[1]]), tapQ(2, 3)];
    }
    if (lv === 2) return [sortQ('cung-hinh', 'Cùng hình, khác chất liệu: vật nào dính', [I.thia, I.thiago, I.khoa, I.khoan, one([I.maybay, I.ung, I.coc])]), pickQ(false, [one(SOFT), ...some(IRON, 2)]), poleQ, mazeQ, tapQ(3, 4), trainQ(3)];
    return [sortQ('kim-loai', 'Kim loại nào dính nam châm', [...METAL, ...some(IRON, 2)], true), boxQ, mazeQ, wagonQ, catQ, trainQ(4)];
  }

  G.Q.add({
    id: 'namcham', area: 'kh', skill: 'kh.namcham', trains: ['kh.vatlieu'], fresh: true,
    title: 'Câu Cá Nam Châm', icon: '🧲', who: '🐱',
    story: (h, s) => `${h} ơi, ${s} ơi! Nhiều đồ rơi xuống ao quá. Câu lên giúp mèo với!`,
    goals: ['Mình thử xem nam châm hút vật nào nhé.', 'Mình tìm hiểu hai đầu nam châm nhé.', 'Thử thách khó đây! Mình giải cứu chìa khoá nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(MAT), ...ALL.map(name)],
  });
})();

