// ===== Nhiệm vụ "Sẵn Sàng Lên Đường" (sansang) — tự soạn đồ, làm việc theo thứ tự, biết việc nào tự làm, biết chờ và hỏi lại =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), { card, pic } = G.K3;
  G.learn.SKILLS['kn.tuquan'] = 'Tự chuẩn bị, tự quản lý';
  // đồ cần mang: mỗi món nói được vì sao
  const BAG = {
    hoc: { t: 'Sáng nay con đi học.', bg: '🏫', y: [['📚', 'sách'], ['✏️', 'bút chì'], ['🎒', 'cặp']], n: ['🍳', '🔨', '🛋️', '📺'] },
    boi: { t: 'Hôm nay con đi bơi.', bg: '🏊', y: [['🥽', 'kính bơi'], ['🩳', 'quần bơi'], ['🧴', 'kem chống nắng']], n: ['📚', '🧤', '🍳', '⏰'] },
    mua: { t: 'Trời đang mưa to.', bg: '🌧️', y: [['☔', 'cái ô'], ['🧥', 'áo khoác']], n: ['🕶️', '🩳', '🥽', '🪁'] },
    lanh: { t: 'Hôm nay trời rất lạnh.', bg: '⛄', y: [['🧣', 'khăn len'], ['🧤', 'găng tay'], ['🧥', 'áo khoác']], n: ['🩳', '🍦', '🥽', '🩴'] },
  };
  const STEP = {
    tay: { t: 'Con rửa tay thế nào cho sạch?', s: [['💧', 'làm ướt tay'], ['🧼', 'chà xà phòng lên tay'], ['🚿', 'xả nước cho sạch'], ['🧻', 'lau khô tay']] },
    giay: { t: 'Con chuẩn bị ra ngoài thế nào?', s: [['🧦', 'đi tất vào chân'], ['👟', 'xỏ chân vào giày'], ['🚪', 'mở cửa ra ngoài']] },
    ve: { t: 'Con vẽ tranh thế nào cho gọn gàng?', s: [['🖍️', 'lấy bút màu'], ['🎨', 'vẽ tranh'], ['📦', 'cất bút vào hộp']] },
    an: { t: 'Đến giờ ăn, con làm gì trước?', s: [['🧼', 'rửa tay'], ['🍚', 'ăn cơm'], ['🧽', 'dọn bát đĩa']] },
  };
  const WHO = [['👕', 'Mặc áo', 1, 'Mặc áo thì con tự làm được.'], ['🧸', 'Cất đồ chơi', 1, 'Cất đồ chơi thì con tự làm được.'], ['🪥', 'Đánh răng', 1, 'Đánh răng thì con tự làm được.'], ['🎒', 'Đeo cặp', 1, 'Đeo cặp thì con tự làm được.'], ['🔪', 'Dùng dao', 0, 'Dao rất sắc, con nhờ người lớn.'], ['🔥', 'Bật bếp', 0, 'Bếp rất nóng, con nhờ người lớn.'], ['💊', 'Lấy thuốc', 0, 'Thuốc phải do người lớn lấy.'], ['🔌', 'Cắm điện', 0, 'Điện rất nguy hiểm, con nhờ người lớn.']];
  const DO = {
    do: { t: 'Tháp con xếp bị đổ. Con làm gì?', bg: '🧱', ok: ['🌬️', 'Hít thở', 'Con hít thở thật sâu, rồi xếp lại từ từ.'], n: [['🦶', 'Đá tháp', 'Đá tháp thì đồ chơi hỏng, bạn cũng đau.'], ['🏃', 'Bỏ chạy', 'Bỏ đi thì tháp vẫn đổ. Mình thử lại được mà.']] },
    cho: { t: 'Bạn đang chơi cầu trượt. Con cũng muốn chơi.', bg: '🛝', ok: ['⏳', 'Chờ lượt', 'Con nói: Cho tớ chơi sau bạn nhé.'], n: [['✋', 'Đẩy bạn', 'Đẩy bạn thì bạn ngã và đau.'], ['😠', 'Hét lên', 'Hét lên thì bạn giật mình và buồn.']] },
    nghe: { t: 'Con chưa nghe rõ cô dặn gì. Con làm gì?', bg: '👩‍🏫', ok: ['🙋', 'Hỏi lại', 'Con giơ tay và nói: Cô nói lại giúp con ạ.'], n: [['🎲', 'Làm đại', 'Làm đại thì dễ sai việc cô dặn.'], ['🤐', 'Ngồi im', 'Ngồi im thì cô không biết con cần giúp.']] },
    tivi: { t: 'Con đang làm bài thì có tiếng ti vi. Con làm gì?', bg: '📺', ok: ['📝', 'Làm xong đã', 'Con nhắc mình: Mình làm xong việc này đã!'], n: [['🛋️', 'Ra xem', 'Ra xem thì bài vẫn còn dở.'], ['💤', 'Đi ngủ', 'Đi ngủ thì bài vẫn còn dở.']] },
    me: { t: 'Mẹ đang nói điện thoại. Con muốn kể chuyện.', bg: '📱', ok: ['⏳', 'Chờ mẹ', 'Con chờ mẹ nói xong rồi mới kể.'], n: [['📢', 'Nói thật to', 'Nói to quá thì mẹ không nghe được điện thoại.'], ['🖐️', 'Giật máy', 'Giật máy thì mẹ buồn và máy dễ rơi.']] },
  };
  const P = { bag: 'Con chọn đồ cần mang nhé.', no: 'Món này hôm nay chưa cần.', ready: 'Con soạn đủ đồ rồi!', step: 'Con làm việc này trước thì chưa được.', who: 'Việc này con tự làm hay nhờ người lớn?', think: 'Con nghĩ xem chuyện gì sẽ xảy ra nhé.', two: 'Lần này có hai điều cần nhớ.', bug: 'Bạn quái làm sai thứ tự. Việc nào phải làm đầu tiên?', end: 'Con đã sẵn sàng! Con tự lo được nhiều việc lắm!' };
  const why = t => `Con cần mang ${t}.`, st1 = t => `Đầu tiên là ${t}.`, st2 = t => `Tiếp theo là ${t}.`, stL = t => `Cuối cùng là ${t}.`, isS = t => `Đây là ${t}.`;
  const nth = (i, n, t) => (i === 0 ? st1(t) : i === n - 1 ? stL(t) : st2(t));
  const CSS = X.CSS + `
.SS-w{display:flex;flex-direction:column;align-items:center;gap:22px}.SS-t{display:flex;gap:26px;padding:4px 40px;font-size:130px;line-height:1.25}
.SS-g{display:grid;grid-template-columns:repeat(4,166px);gap:20px}.SS-g.six{grid-template-columns:repeat(3,166px)}.SS-g button{width:166px;height:160px;border-radius:30px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};font-size:100px;line-height:1;padding:0}
.SS-big{font-size:220px;line-height:1.2}
.q_sansang3 .K3-card.pic{font-size:29px}.q_sansang3 .K3-card.SS-sm{width:182px;height:196px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9c9"/><g fill="#ffdba3">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 160}" y="0" width="80" height="640"/>`).join('')}</g><g opacity=".65"><rect x="34" y="180" width="170" height="190" rx="10" fill="#bfe8ff" stroke="${K}" stroke-width="6"/><path d="M119 180V370M34 275H204" stroke="${K}" stroke-width="6"/><path d="M1130 380h110" stroke="${K}" stroke-width="10" stroke-linecap="round"/>${[1150, 1185, 1220].map((x, i) => `<path d="M${x} 384v20" stroke="${K}" stroke-width="6"/><path d="M${x - 14} 404h28l6 60h-40z" fill="${['#ff9fc8', '#7fd3ff', '#a8e6a1'][i]}" stroke="${K}" stroke-width="4"/>`).join('')}</g><path d="M0 640H1280V800H0Z" fill="#d9a066"/><path d="M0 640H1280" stroke="${K}" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    const soan = (ids, n) => () => {
      const D = ids.map(i => BAG[i]), y = D.flatMap(d => d.y).filter((x, i, l) => l.findIndex(z => z[0] === x[0]) === i), bad = any([...new Set(D.flatMap(d => d.n))].filter(e => !y.some(x => x[0] === e) && !(ids.includes('boi') && e === '🩳')), n);
      const w = G.el('div', 'SS-w', `<div class="K3-panel SS-t">${D.map(d => `<span>${d.bg}</span>`).join('')}</div>`), g = G.el('div', 'SS-g' + (y.length + n <= 6 ? ' six' : '')); w.append(g);
      const T = [...y.map(([e, t]) => ({ e, t, ok: true })), ...bad.map(e => ({ e }))].map(o => ({ ...o, el: G.el('button', '', o.e) })), mix = () => G.shuffle(T).forEach(t => g.append(t.el)); mix();
      return c.tap({ key: 'soan-' + ids.join('-'), label: 'Soạn đồ: ' + D.map(d => d.t).join(' '), scene: w, targets: T, reshuffle: mix, ask: () => c.say([...(ids.length > 1 ? [P.two] : []), ...D.map(d => d.t), P.bag]), explain: async t => { await c.lit(t.el, P.no); await c.say(D.map(d => d.t)); }, found: t => c.say(why(t.t)), after: () => c.say(P.ready) });
    };
    const buoc = id => () => {
      const { t, s } = STEP[id], n = s.length;
      return c.order({ key: 'buoc-' + id, label: t, slots: s.map((_, i) => String(i + 1)), slotSize: n > 3 ? [170, 170] : [200, 186], items: s.map(([e, x], pos) => ({ x, pos, cls: 'pic' + (n > 3 ? ' SS-sm' : ''), html: card(e) })), ask: () => c.say(t), explain: async (o, pos) => { await c.say([isS(o.x), P.step]); await c.say(nth(pos, n, s[pos][1])); }, brief: (o, pos) => c.say(nth(pos, n, s[pos][1])), placed: (o, i) => c.say(nth(i, n, o.x)) });
    };
    const ai = n => () => c.sort({ key: 'tu-lam', label: 'Việc tự làm và việc nhờ người lớn', bins: [{ id: 1, html: `<span class="K3-p">${pic('💪')}</span>Con tự làm` }, { id: 0, html: `<span class="K3-p">${pic('🧑‍🤝‍🧑')}</span>Nhờ người lớn`.replace('Nhờ người lớn', '<span style="font-size:28px">Nhờ người lớn</span>') }], items: [...any(WHO.filter(w => w[2]), n), ...any(WHO.filter(w => !w[2]), 2)].map(w => ({ bin: w[2], s: w[3], html: card(w[0], w[1]) })), ask: () => c.say(P.who), explain: (it, b, api) => c.lit(api.el, it.s) });
    const xuly = id => () => {
      const d = DO[id];
      return c.choice({ key: 'xu-ly-' + id, label: d.t, scene: G.el('div', 'SS-big', d.bg), options: [d.ok, ...d.n].slice(0, lv === 1 ? 2 : 3).map(([e, t, s], i) => ({ s, ok: !i, cls: 'pic', html: card(e, t) })), ask: () => c.say(d.t), explain: (o, el) => c.lit(el, [P.think, o.s]), brief: () => c.say(d.ok[2]), after: () => c.say(d.ok[2]) });
    };
    const dau = id => () => {
      const { t, s } = STEP[id], L = [s[1], s[0], ...s.slice(2)].slice(0, 3);
      return c.choice({ key: 'dau-' + id, label: `Việc đầu tiên: ${t}`, options: L.map(([e, x]) => ({ x, ok: x === s[0][1], cls: 'pic', html: card(e) })), ask: () => c.say([P.bug, t]), explain: async (o, el) => { await c.lit(el, isS(o.x)); await c.say(P.step); }, brief: () => c.say(st1(s[0][1])), after: () => c.say(s.map((x, i) => nth(i, s.length, x[1]))) });
    };
    const b = any(['hoc', 'boi', 'lanh'], 2), d = any(Object.keys(DO), 3), s3 = any(['giay', 've', 'an'], 2);
    if (lv === 1) return [soan([b[0]], 3), buoc(s3[0]), xuly(d[0]), ai(2), xuly(d[1])];
    if (lv === 2) return [buoc('tay'), xuly(d[0]), soan([b[1]], 4), xuly(d[1]), ai(3), buoc(s3[0])];
    return [soan(['hoc', 'mua'], 3), xuly(d[0]), dau(s3[0]), soan([b[0] === 'hoc' ? 'lanh' : b[0], any(['hoc'], 1)[0]], 2), xuly(d[1]), buoc('tay')];
  }

  G.Q.add({
    id: 'sansang', fresh: true, area: 'kn', skill: 'kn.tuquan', trains: ['kn.kehoach', 'kn.dungdi', 'kn.nghe'],
    title: 'Sẵn Sàng Lên Đường', icon: '🎒', who: '🧳',
    story: h => `${h} ơi, mình sắp đi chơi xa. Mình chưa chuẩn bị gì cả!`,
    goals: ['Mình tập soạn đồ và làm từng việc nhé.', 'Mình làm nhiều bước hơn nhé.', 'Thử thách khó đây! Con nhớ hai điều cùng lúc nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(BAG).flatMap(b => [b.t, ...b.y.map(y => why(y[1]))]), ...Object.values(STEP).flatMap(({ t, s }) => [t, ...s.flatMap(([, x], i) => [isS(x), nth(i, s.length, x)])]), ...WHO.map(w => w[3]), ...Object.values(DO).flatMap(d => [d.t, d.ok[2], ...d.n.map(n => n[2])])],
  });
})();


// ===== Nhiệm vụ "Sâu Nhỏ Hoá Bướm" (saubuom) — vòng đời bướm và gà =====
(function () {
  const any = (a, n = 1) => G.shuffle([...a]).slice(0, n), one = a => any(a)[0], { card, pic, EN } = G.K3, K = '#2b2140';
  const st = `stroke="${K}" stroke-width="4"`, st3 = `stroke="${K}" stroke-width="3"`, n4 = 'fill="none" ' + st, n3 = 'fill="none" ' + st3, BR = `6px solid ${K};`;
  G.learn.SKILLS['kh.vongdoi'] = G.learn.SKILLS['kh.vongdoi'] || 'Vòng đời của con vật';

  // ---- hình ----
  const LEAF = `<path d="M8 74C6 30 44 10 94 16C96 62 62 94 20 82Z" fill="#6cc24a" ${st}/><path d="M4 92L20 78Q52 56 80 30M44 62L42 40M62 47L82 52" fill="none" stroke="#3b8a2c" stroke-width="4"/>`;
  const FLOWER = `<path d="M50 60V96M50 84Q66 84 72 70" fill="none" stroke="#3f9a3a" stroke-width="7"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="19" rx="13" ry="16" fill="#ff8fc0" ${st} transform="rotate(${a} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="12" fill="#ffd23f" ${st}/>`;
  // sâu nhìn ngang, n đốt, đầu ở bên phải; mặt đất tại y = 0
  const worm = (n, r = 13) => {
    let o = ''; const X = i => i * r * 1.25, Y = i => -r - 4 - (i % 2 ? r * .28 : 0);
    for (let i = 0; i < n; i++) o += `<path d="M${X(i) - 4} -6v6M${X(i) + 5} -6v6" ${st}/><circle cx="${X(i)}" cy="${Y(i)}" r="${r}" fill="${i % 2 ? '#6cc24a' : '#8ed94f'}" ${st}/>`;
    const x = X(n) + 1, y = -r - 9, R = r * 1.22;
    return o + `<path d="M${x - 5} ${y - R + 2}q-3-9-9-11M${x + 6} ${y - R + 2}q3-9 9-11" ${n4}/><circle cx="${x - 14}" cy="${y - R - 9}" r="3.5" fill="${K}"/><circle cx="${x + 15}" cy="${y - R - 9}" r="3.5" fill="${K}"/><circle cx="${x}" cy="${y}" r="${R}" fill="#8ed94f" ${st}/><circle cx="${x - 4}" cy="${y - 2}" r="2.8" fill="${K}"/><circle cx="${x + 8}" cy="${y - 2}" r="2.8" fill="${K}"/><path d="M${x - 2} ${y + 6}q4 5 9 0" ${n3}/>`;
  };
  const wing = s => `<g transform="translate(50 0) scale(${s} 1)"><path d="M4 52C10 14 44 4 46 22C48 42 28 54 4 56Z" fill="#ff9a3d" ${st}/><path d="M4 56C24 54 40 64 34 80C26 94 8 82 4 62Z" fill="#ffc24a" ${st}/><circle cx="31" cy="28" r="6" fill="#fff"/><circle cx="22" cy="72" r="5" fill="#fff"/></g>`;
  const BUOM = `<g class="SB-wing">${wing(1)}${wing(-1)}</g><path d="M47 30Q42 14 34 10M53 30Q58 14 66 10" ${n3}/><ellipse cx="50" cy="58" rx="6" ry="24" fill="#6b4a3a" ${st3}/><circle cx="50" cy="34" r="9" fill="#6b4a3a" ${st3}/><circle cx="47" cy="33" r="2.2" fill="#fff"/><circle cx="53" cy="33" r="2.2" fill="#fff"/>`;
  const branch = (d, w) => [[w, K], [w - 7, '#a9713f']].map(([x, f]) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${x}"/>`).join('');
  const NHONG = `<path d="M74 14Q96 20 92 40Q74 36 74 14Z" fill="#6cc24a" ${st3}/>${branch('M4 14Q50 6 96 14', 13)}<path d="M50 14v10" ${st}/><path d="M50 22C74 28 74 56 64 76Q56 92 50 95Q44 92 36 76C26 56 26 28 50 22Z" fill="#a8d66a" ${st}/><path d="M35 62Q50 70 65 62M38 74Q50 81 62 74M43 85Q50 89 57 85" ${n3}/><path d="M34 50Q42 34 50 52Q58 34 66 50" fill="none" stroke="#6f9f3c" stroke-width="4"/><g fill="#ffd23f">${[38, 46, 54, 62].map(x => `<circle cx="${x}" cy="33" r="2.6"/>`).join('')}</g>`;
  const HEN = `<path d="M44 78V94M36 95h14M60 78V94M52 95h14" fill="none" stroke="#f08a24" stroke-width="5"/><path d="M26 40C8 20 4 34 10 56C14 84 74 90 82 56L82 34C74 14 58 20 58 40Q42 50 26 40Z" fill="#fff6e6" ${st}/><path d="M58 22Q54 8 64 13Q68 2 74 12Q84 8 80 24" fill="#ef4444" ${st3}/><path d="M83 32L96 38L83 44Z" fill="#ffb020" ${st3}/><path d="M79 46q6 10 0 14q-7-4 0-14z" fill="#ef4444" ${st3}/><circle cx="73" cy="32" r="3.4" fill="${K}"/><path d="M28 54Q44 50 56 56Q50 74 34 68Z" fill="#e8c79a" ${st3}/>`;
  const CHICK = `<path d="M42 80V93M36 94h11M58 80V93M53 94h11" fill="none" stroke="#f08a24" stroke-width="4.5"/><ellipse cx="48" cy="66" rx="26" ry="19" fill="#ffd93f" ${st}/><circle cx="58" cy="42" r="19" fill="#ffd93f" ${st}/><path d="M56 24q-3-8 3-10M61 24q3-6 7-6" ${n3}/><path d="M76 40l13 5-13 6z" fill="#ff9a3d" ${st3}/><circle cx="64" cy="39" r="3.4" fill="${K}"/><path d="M30 64Q42 58 50 66Q42 78 32 72Z" fill="#ffbf2e" ${st3}/>`;
  const GEGG = `<ellipse cx="50" cy="48" rx="25" ry="33" fill="#fff0d9" ${st}/><ellipse cx="42" cy="36" rx="6" ry="10" fill="#fff"/><path d="M10 62Q50 82 90 62Q88 94 50 94Q12 94 10 62Z" fill="#c98a4a" ${st}/><path d="M20 76L38 86M34 74L56 88M54 76L70 86M82 72L64 90" ${st3}/>`;
  const EGGS = LEAF + [[34, 58], [51, 45], [55, 65]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9.5" ry="11" fill="#fffbe0" ${st3}/><circle cx="${x - 3}" cy="${y - 4}" r="2.4" fill="#ffe27a"/>`).join('');
  const WORM = branch('M2 82H98', 12) + `<g transform="translate(17 77)">${worm(4, 11.5)}</g>`;
  const TAD = `<path d="M46 50Q66 34 78 50T98 48Q86 70 70 62T46 62Z" fill="#6b6f55" ${st}/><ellipse cx="32" cy="54" rx="24" ry="19" fill="#6b6f55" ${st}/><circle cx="22" cy="48" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="21" cy="48" r="2.6" fill="${K}"/>`;
  const emo = e => `<text x="50" y="82" text-anchor="middle" font-size="84">${e}</text>`;

  // s: câu kể hình này từ đâu mà có; en: từ tiếng Anh
  const S = {
    trung: { t: 'trứng bướm', a: EGGS, en: 'egg', s: 'Bướm mẹ đẻ trứng lên lá.' }, sau: { t: 'sâu', a: WORM, en: 'caterpillar', s: 'Trứng nở ra sâu.' },
    nhong: { t: 'nhộng', a: NHONG, en: 'chrysalis', s: 'Sâu lớn rồi hoá nhộng.' }, buom: { t: 'bướm', a: BUOM, en: 'butterfly', s: 'Bướm chui ra từ nhộng.' },
    gtrung: { t: 'trứng gà', a: GEGG, en: 'egg', s: 'Gà mẹ đẻ trứng.' }, gcon: { t: 'gà con', a: CHICK, en: 'chick', s: 'Trứng nở ra gà con.' }, gto: { t: 'gà mẹ', a: HEN, en: 'hen', s: 'Gà con lớn thành gà mẹ.' },
  };
  const R = { buom: ['trung', 'sau', 'nhong', 'buom'], ga: ['gtrung', 'gcon', 'gto'] }, isGa = k => k[0] === 'g';
  // con nhỏ và mẹ: like = giống mẹ
  const D = {
    meo: { y: emo('🐈'), m: emo('🐈'), like: 1, s: 'Mèo con có tai, có đuôi giống mẹ.' }, voi: { y: emo('🐘'), m: emo('🐘'), like: 1, s: 'Voi con có vòi giống mẹ.' }, ga: { y: CHICK, m: HEN, like: 1, s: 'Gà con có mỏ, có hai chân giống mẹ.' },
    sau: { y: WORM, m: BUOM, s: 'Sâu không có cánh, khác hẳn bướm.' }, ech: { y: TAD, m: emo('🐸'), s: 'Nòng nọc có đuôi, khác hẳn ếch.' },
  };
  const pair = d => `<span class="K3-p SB-pair"><svg viewBox="0 0 170 100"><g transform="translate(2 46) scale(.5)">${d.y}</g><path d="M58 72h12m-6-6 7 6-7 6" ${n3}/><g transform="translate(74 2) scale(.94)">${d.m}</g></svg></span>`;
  // nhật ký: ăn gì, đi thế nào
  const EAT = { la: ['Lá', LEAF], mat: ['Mật hoa', FLOWER], ko: ['Không ăn', `<circle cx="50" cy="50" r="38" fill="#fff" ${st}/><circle cx="50" cy="50" r="24" fill="#e8f1ff" ${st3}/><path d="M20 20L80 80M80 20L20 80" stroke="#e2403a" stroke-width="9"/>`] };
  const GO = { bo: ['Bò', `<path d="M4 78H96" ${st}/><path d="M8 62Q20 20 34 60T62 60T80 50" fill="none" stroke="#4a9a30" stroke-width="9"/><path d="M74 38l18 10-16 14z" fill="#4a9a30"/>`], bay: ['Bay', `<path d="M8 88Q30 40 46 66T78 34" fill="none" stroke="#3f8fff" stroke-width="8" stroke-dasharray="2 14"/><g transform="translate(46 2) scale(.52)">${BUOM}</g>`], im: ['Ở yên', `<rect x="14" y="14" width="72" height="72" rx="16" fill="#ff7a6b" ${st}/><path d="M38 32V68M62 32V68" stroke="#fff" stroke-width="12"/>`] };
  const LOG = { sau: ['la', 'bo'], buom: ['mat', 'bay'], nhong: ['ko', 'im'] };
  // câu đố tiếng Anh: [mức 2, mức 3]
  const RID = {
    sau: ['I eat leaves. I have no wings.', 'One day, I will be a butterfly.'], buom: ['I have four wings. I like flowers.', 'I was a caterpillar. Now I can fly.'], gcon: ['I am a baby bird. My mum is a hen.', 'I came out of an egg. I say cheep.'],
    gto: ['I am a big bird. My baby is a chick.', 'I was a chick. Now I am big.'], gtrung: ['I have a hard shell. A chick is inside.', 'A hen sits on me to keep me warm.'],
  };
  const is = k => EN(`This is ${S[k].en === 'egg' ? 'an' : 'a'} ${S[k].en}.`), w = k => EN(S[k].en);

  const P = {
    feed: 'Con cho sâu ăn hết lá nhé.', food: 'Món này sâu không ăn. Sâu chỉ ăn lá.', few: 'Vẫn còn món ở dưới kia.', full: 'Sâu ăn no nên lớn nhanh.',
    two: 'Con kéo món ăn cho đúng bạn nhé.', noSip: 'Sâu nhai lá, không hút mật.', noChew: 'Bướm có vòi để hút mật, không nhai lá.', twoA: 'Sâu ăn lá. Bướm hút mật hoa.',
    wheel: 'Con xếp tiếp bánh xe vòng đời nhé.', before: 'Con nhìn hình ngay trước đó nhé.', loop: 'Rồi vòng đời quay lại từ đầu.', next: 'Tiếp theo là hình nào?', two2: 'Hai bước nữa là hình nào?', step: 'Mình đi từng bước nhé.',
    hear: 'Con nghe tiếng Anh rồi chọn hình.', rid: 'Đố con mình là ai?', chose: 'Con chọn hình này.', again: 'Con nghe lại nhé.',
    eat: 'Bạn này ăn gì?', go: 'Bạn này đi thế nào?', badEat: 'Món ăn chưa đúng.', badGo: 'Cách đi chưa đúng.', sauL: 'Sâu ăn lá và bò chậm chậm.', buomL: 'Bướm hút mật và bay.', nhongL: 'Nhộng không ăn và ở yên một chỗ.', who: 'Nhật ký này viết về bạn nào?',
    find: 'Con tìm hết hình trong vòng đời của bướm.', ofGa: 'Hình này là của gà.', bad: 'Có một hình đặt sai chỗ. Con tìm nhé.', fine: 'Hình này đúng chỗ rồi.',
    sort: 'Con nhỏ giống mẹ hay khác mẹ?', both: 'Cả hai vòng đều có hình gì?', onlyB: 'Gà không hoá nhộng.', bothA: 'Cả bướm và gà đều đẻ trứng.', diff: 'Con nhỏ nào khác hẳn mẹ?', end: 'Khu vườn đầy bướm rồi! Con hiểu vòng đời giỏi lắm!',
  };

  const CSS = `
.q_saubuom3 path{stroke-linecap:round;stroke-linejoin:round}
.SB-n,.SB-tray,.SB-box,.SB-st>div,.SB-note,.SB-b{border:${BR}background:#fffdf3;box-sizing:border-box}
.SB-ring{position:relative;flex:none}.SB-ring>svg{position:absolute;inset:0;width:100%;height:100%}
.SB-n{position:absolute;border-radius:26px;padding:6px;display:block}
${['n', 'f', 'box', 'st', 'b', 'note>.pp', 'bench'].map(x => `.SB-${x} svg`)}{width:100%;height:100%;overflow:visible;display:block}
.SB-wh{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.SB-wh+div{position:relative;width:620px;height:430px;display:block}
.SB-wh+div .K3-slot{position:absolute}
.q_saubuom3 .SB-wh+div .K3-p{width:112px;height:112px}
.SB-hop svg{animation:SB-hop .5s}
@keyframes SB-hop{40%{transform:translateY(-16px) scale(1.2)}}
.q_saubuom3 .K3-card.pic{width:206px;height:206px}.q_saubuom3 .K3-card.pic .K3-p{width:168px;height:168px}
.q_saubuom3 .wide .K3-card.pic{width:176px;height:186px}.q_saubuom3 .wide .K3-card.pic .K3-p{width:150px;height:150px}
.q_saubuom3 .K3-card.SB-wd{width:238px}.q_saubuom3 .K3-card .SB-pair,.q_saubuom3 .Q-item .SB-pair{width:212px!important;height:126px!important}
.q_saubuom3 .Q-bin .Q-got .SB-pair{width:50px!important;height:30px!important}
.SB-bench{width:790px;height:300px;flex:none}
.SB-tray{display:flex;gap:12px;align-items:center;justify-content:center;border-radius:32px;padding:10px 18px;min-height:120px;min-width:400px}
.SB-f{width:88px;height:88px;padding:4px;border:0;background:none;font-size:62px;line-height:80px}
.SB-pl{display:flex;gap:26px}.SB-box{width:372px;height:312px;border-radius:32px;display:flex;flex-direction:column;align-items:center;padding:8px}.SB-box.over{background:#fff1a8}
.SB-box .pp{width:180px;height:180px;flex:none}.SB-box .dd{display:flex;flex-wrap:wrap;justify-content:center;gap:0 4px}
.SB-big .pp{animation:SB-big 1.2s forwards}@keyframes SB-big{50%{transform:translateY(-20px) rotate(8deg)}to{transform:scale(1.2)}}
.SB-out{transform-box:fill-box;transform-origin:center;animation:SB-out 1.6s ease-out forwards}@keyframes SB-out{from{transform:scale(.2)}to{transform:none}}
.SB-out .SB-wing,.SB-big .SB-wing{transform-origin:50px 50px;animation:SB-fl .3s infinite alternate}@keyframes SB-fl{to{transform:scaleX(.55)}}
.SB-st{display:flex;align-items:center;gap:16px;font-size:64px;font-weight:900}.SB-st>div{width:210px;height:210px;border-radius:32px;padding:14px}.SB-st .q{border-style:dashed;display:flex;align-items:center;justify-content:center;font-size:110px;color:#8d80ab}.SB-st .g{background:#fff1a8;color:#e2403a}
.SB-note{border-left:26px solid #ff9fc8;border-radius:28px;box-shadow:0 9px 0 ${K};padding:18px 24px;display:flex;align-items:center;gap:28px}.SB-note>.pp{width:236px;height:236px}
.SB-rows{display:grid;gap:18px}.SB-rows>div{display:flex;gap:14px}.SB-rows>.off{visibility:hidden}
.SB-b{width:134px;height:158px;border-radius:26px;background:#eaf7ff;font-weight:900;font-size:24px;font-family:inherit;color:${K};padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;white-space:nowrap}.SB-b i{width:100px;height:100px}.SB-b.on{background:#ffd23f}
.SB-hv{display:flex;gap:30px}
.SB-gr{display:grid;grid-template-columns:repeat(4,168px);gap:20px}.SB-gr .SB-n{position:relative;width:168px;height:168px;padding:12px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeffd"/><circle cx="1120" cy="120" r="62" fill="#ffe27a"/><path d="M0 420Q320 330 640 400T1280 380V800H0Z" fill="#c3ea9f"/><path d="M0 610Q400 540 800 610T1280 590V800H0Z" fill="#9bd672"/>${[[-20, 190, 2.6], [1130, 350, 1.9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" >${FLOWER}</g>`).join('')}</svg>`;

  // bánh xe: các hình đặt đều theo chiều kim đồng hồ, hình đầu ở trên cùng
  const PI = Math.PI, spot = (i, n, W, H, z) => { const a = PI * (2 * i / n - .5); return [W / 2 + Math.cos(a) * (W - z) / 2, H / 2 + Math.sin(a) * (H - z) / 2 + (n === 3 ? z * .16 : 0), a]; };
  const place = (e, i, n, W, H, z) => { const [x, y] = spot(i, n, W, H, z); e.style.left = x - z / 2 + 'px'; e.style.top = y - z / 2 + 'px'; };
  const ring = (ks, W, H, z, tag = 'div') => {
    const n = ks.length, e = G.el('div', 'SB-ring'), m = z / 140, rx = (W - z) / 2, ry = (H - z) / 2; e.style.cssText = `width:${W}px;height:${H}px`;
    e.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><ellipse cx="${W / 2}" cy="${H / 2 + (n === 3 ? z * .16 : 0)}" rx="${rx}" ry="${ry}" fill="#fffaf0" stroke="#ffb800" stroke-width="${16 * m}"/>${ks.map((_, i) => { const [x, y, a] = spot(i + .5, n, W, H, z); return `<path d="M-14-20L18 0-14 20Z" transform="translate(${x} ${y}) rotate(${Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180 / PI}) scale(${m})" fill="#ff7a2f" ${st}/>`; }).join('')}</svg>`;
    e.nodes = ks.map((k, i) => { if (!k) return null; const b = G.el(tag, 'SB-n', pic(S[k].a)); b.style.cssText = `width:${z}px;height:${z}px`; place(b, i, n, W, H, z); e.append(b); return b; });
    return e;
  };

  function rounds(c, lv) {
    const opt = (k, ok) => ({ k, ok: k === ok, cls: 'pic', html: card(S[k].a) });
    const hop = async els => { for (const e of els) { e.classList.add('SB-hop'); G.sfx('pop'); await c.nap(330); } els.forEach(e => e.classList.remove('SB-hop')); };
    // cho sâu ăn lá: mỗi chiếc lá thêm một đốt, no rồi thì hoá nhộng, hoá bướm
    const feed = n => () => {
      let bench, tray, F = [], eaten = 0, bad = null;
      const draw = () => { bench.innerHTML = `<svg viewBox="0 0 790 300">${branch('M10 262Q400 244 780 262', 34)}<g transform="translate(${300 - eaten * 22} 240) scale(1.25)">${worm(3 + eaten, 17 + eaten * 1.6)}</g>${bad ? `<text x="700" y="215" font-size="78" text-anchor="middle">${bad.textContent}</text><path d="M664 150l72 72m0-72l-72 72" stroke="#e2403a" stroke-width="10"/>` : ''}</svg>`; };
      const give = e => { if (e._leaf) { eaten++; e.style.display = 'none'; } else { if (bad) bad.style.visibility = ''; bad = e; e.style.visibility = 'hidden'; } draw(); };
      const reset = () => { eaten = 0; bad = null; F.forEach(e => { e.style.display = e.style.visibility = ''; }); draw(); };
      return c.make({
        key: 'an-la-' + n, label: `Cho sâu ăn ${n} chiếc lá`,
        build(host, api) {
          bench = G.el('div', 'SB-bench'); tray = G.el('div', 'SB-tray'); host.append(bench, tray);
          F = G.shuffle([...Array(n).fill(0), ...any(['🍬', '🐟', '🧀', '🍞'], 2)]).map(x => { const e = G.el('button', 'SB-f', x || pic(LEAF)); e._leaf = !x; tray.append(e); return api.drag(e, { targets: () => [bench], drop: t => t && give(e), tap: () => give(e) }); });
          draw();
        },
        ready: () => eaten > 0 || !!bad, check: () => bad ? 'food' : eaten < n ? 'few' : true, reset,
        wrong: () => give(F.find(e => !e._leaf)),
        async solve(fast) { reset(); for (const e of F) if (e._leaf) { give(e); if (!fast) { G.sfx('pop'); await c.nap(350); } } },
        ask: () => c.say(P.feed), explain: r => c.say(P[r]),
        after: async () => {
          tray.style.visibility = 'hidden'; await c.say(P.full);
          const show = a => { bench.innerHTML = `<svg viewBox="0 0 790 300"><g transform="translate(245 0) scale(3)"><g class="SB-out">${a}</g></g></svg>`; G.sfx('pop'); };
          show(NHONG); await c.say([S.nhong.s, w('nhong')]); show(BUOM); await c.say([S.buom.s, w('buom')]);
        },
      });
    };
    const feed2 = () => {
      let tray, bx, F = []; const by = e => e._k === 'la' ? 0 : 1, off = (e, i) => where(e) === i && by(e) !== i;
      const reset = () => F.forEach(e => tray.append(e)), where = e => bx.findIndex(b => b.dd === e.parentNode), put = (e, i) => (i < 0 ? tray : bx[i].dd).append(e);
      return c.make({
        key: 'hai-ban-an', label: 'Sâu ăn lá, bướm hút mật',
        build(host, api) {
          bx = ['sau', 'buom'].map(k => { const b = G.el('div', 'SB-box', `<div class="pp">${pic(S[k].a)}</div>`); b.dd = G.el('div', 'dd'); b.append(b.dd); return b; });
          const row = G.el('div', 'SB-pl'); row.append(...G.shuffle([...bx])); tray = G.el('div', 'SB-tray'); host.append(row, tray);
          F = G.shuffle(['la', 'la', 'la', 'hoa', 'hoa', 'hoa']).map(k => { const e = G.el('button', 'SB-f', pic(k === 'la' ? LEAF : FLOWER)); e._k = k; tray.append(e); return api.drag(e, { targets: () => [...bx, tray], drop: t => t && put(e, bx.indexOf(t)), tap: () => put(e, where(e) === 1 ? -1 : where(e) + 1) }); });
        },
        ready: () => F.some(e => where(e) >= 0),
        check: () => F.some(e => off(e, 0)) ? 'noSip' : F.some(e => off(e, 1)) ? 'noChew' : F.some(e => where(e) < 0) ? 'few' : true,
        reset, wrong: () => F.forEach(e => put(e, 1)),
        async solve(fast) { reset(); for (const e of F) { put(e, by(e)); if (!fast) { G.sfx('pop'); await c.nap(350); } } },
        ask: () => c.say(P.two), explain: r => c.say(P[r]), brief: () => c.say(P.twoA), after: async () => { bx.forEach(b => b.classList.add('SB-big')); await c.say(P.twoA); },
      });
    };
    // xếp bánh xe: hình đầu cho sẵn, có thể bắt đầu từ giữa vòng; extra = hình nhiễu
    const wheel = (id, from, extra) => () => {
      const r = R[id], n = r.length, seq = r.map((_, i) => r[(from + i) % n]), z = 140, sc = ring([seq[0], ...Array(n - 1).fill(null)], 620, 430, z); sc.classList.add('SB-wh');
      return c.order({
        key: `banh-xe-${id}-${from}`, label: `Xếp vòng đời ${id === 'ga' ? 'gà' : 'bướm'}, bắt đầu từ ${S[seq[0]].t}`, scene: sc, slots: Array(n - 1).fill(''), slotSize: [z - 12, z - 12],
        items: [...seq.slice(1).map((k, pos) => ({ ...opt(k), pos })), ...(extra ? [opt(extra)] : [])],
        ask: () => { const L = [...sc.nextElementSibling.children]; L.forEach((s, i) => place(s, i + 1, n, 620, 430, z)); L.find(s => !s.matches('.full')).classList.add('lit'); return c.say([P.wheel, w(seq[0])]); },
        explain: o => c.say([o.k === extra ? P.ofGa : S[o.k].s, P.before]), brief: (o, pos) => c.say(S[seq[pos + 1]].s),
        placed: (o, pos, api) => { api.slots.forEach((e, i) => e.classList.toggle('lit', i === pos + 1)); return c.say([S[o.k].s, w(o.k)]); },
        after: async api => { await hop([sc.nodes[0], ...api.slots, sc.nodes[0]]); await c.lit(sc.nodes[0], S[seq[0]].s); await c.say(P.loop); },
      });
    };
    // tiếp theo là gì: cho 1 hoặc 2 hình; far = hỏi cách hai bước
    const next = (id, i, show, far) => () => {
      const r = R[id], n = r.length, g = d => r[(i + d) % n], d = far ? 2 : show, ok = g(d), seen = far ? [g(0)] : r.map((_, j) => g(j)).slice(0, show);
      const cell = k => `<div>${pic(S[k].a)}</div>`, sc = G.el('div', 'SB-st'), draw = mid => { sc.innerHTML = [...seen.map(cell), ...(far ? [mid ? cell(g(1)) : '<div class="q">?</div>'] : []), '<div class="q g">?</div>'].join('<span>➜</span>'); }; draw();
      const pool = r.filter(k => k !== ok && k !== seen[seen.length - 1]), bads = far ? [g(1), g(3)] : lv === 1 ? [one(id === 'ga' ? ['sau', 'nhong'] : pool)] : [...pool, seen[seen.length - 1]].slice(0, 2);
      return c.choice({
        key: `${far ? 'hai-buoc' : 'tiep'}-${seen.join('-')}`, label: far ? `Hai bước sau ${S[g(0)].t}` : `Tiếp theo ${seen.map(k => S[k].t).join(', ')}`, scene: sc, options: [ok, ...bads].map(k => opt(k, ok)),
        ask: () => c.say(far ? P.two2 : P.next),
        explain: async o => { if (far) { await c.say(P.step); draw(1); await c.say(S[g(1)].s); } else await c.say([S[o.k].s, P.before]); }, brief: () => c.say(S[ok].s),
        after: async () => { if (far) draw(1); sc.lastChild.outerHTML = cell(ok); await hop([sc.lastChild]); await c.say(S[ok].s); if (lv === 3 && ok === r[0]) await c.say(P.loop); },
      });
    };
    // nghe từ hoặc câu đố tiếng Anh, chọn hình
    const quiz = (k, bads, key, label, icon, q, en) => () => c.choice({ key: key + k, label: label + S[k].en, scene: G.el('div', 'Q-who', icon), options: [k, ...bads].map(x => opt(x, k)), ask: () => c.say([q, en]), explain: o => c.say([P.chose, is(o.k), P.again, en]), brief: () => c.say(en), after: () => c.say(is(k)) });
    const hear = (k, bads) => quiz(k, bads, 'nghe-', 'Nghe: ', '👂', P.hear, w(k));
    const riddle = k => quiz(k, { sau: ['buom', 'gcon'], buom: ['sau', 'gcon'], gcon: ['sau', 'gto'], gto: ['gcon', 'buom'], gtrung: [lv === 3 ? 'sau' : 'gcon', 'nhong'] }[k], `do-${lv}-`, 'Câu đố: ', '❓', P.rid, EN(RID[k][lv - 2]));
    // nhật ký: nhìn con vật, dán hình món ăn rồi dán hình cách đi
    const log = k => () => {
      let v = [null, null], B = [[], []], rows; const box = G.el('div', 'SB-note', `<div class="pp">${pic(S[k].a)}</div>`), show = () => { B.forEach((r, i) => r.forEach(b => b.classList.toggle('on', v[i] === b._v))); rows[1].classList.toggle('off', !v[0]); };
      return c.make({
        key: 'nhat-ky-' + k, label: `Ghi nhật ký: ${S[k].t}`,
        build(host, api) {
          const f = G.el('div', 'SB-rows'); rows = [EAT, GO].map((T, i) => { const r = G.el('div'); B[i] = G.shuffle(Object.keys(T)).map(x => { const b = G.el('button', 'SB-b', `<i>${pic(T[x][1])}</i>${T[x][0]}`); b._v = x; r.append(b); return api.on(b, () => { const first = !i && !v[0]; v[i] = x; show(); if (first) G.say(P.go); }); }); f.append(r); return r; });
          box.append(f); host.append(box); show();
        },
        ready: () => v[0] && v[1], check: () => v[0] !== LOG[k][0] ? 'badEat' : v[1] !== LOG[k][1] ? 'badGo' : true, reset() { v = [null, null]; show(); },
        wrong() { v = k === 'sau' ? ['mat', 'bo'] : ['la', LOG[k][1]]; show(); }, async solve(fast) { v = [LOG[k][0], null]; show(); if (!fast) await c.nap(700); v = [...LOG[k]]; show(); },
        ask: () => c.say(v[0] ? P.go : P.eat), explain: r => c.say([P[r], P[k + 'L']]), after: () => c.say(P[k + 'L']),
      });
    };
    const who = k => () => c.choice({
      key: 'doc-nhat-ky-' + k, label: `Đọc nhật ký: ${S[k].t}`, scene: G.el('div', 'SB-note', `<div style="font-size:120px">❓</div><div class="SB-rows"><div>${[EAT[LOG[k][0]], GO[LOG[k][1]]].map(x => `<span class="SB-b" style="width:190px;height:200px"><i style="width:140px;height:140px">${pic(x[1])}</i>${x[0]}</span>`).join('')}</div></div>`),
      options: Object.keys(LOG).map(x => opt(x, k)), ask: () => c.say(P.who), explain: o => c.say([P.chose, P[o.k + 'L']]), after: () => c.say(P[k + 'L']),
    });
    const sort = () => {
      const tile = a => `<span class="K3-p"><svg viewBox="0 0 100 100">${a}</svg></span>`, sq = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="#8fd0ff" ${st}/>`;
      return c.sort({
        key: 'giong-khac-me', label: 'Con nhỏ giống hay khác mẹ', bins: [{ id: 1, html: tile(sq(24, 66, 16) + sq(68, 52, 28)) + 'Giống mẹ' }, { id: 0, html: tile(sq(24, 66, 16) + `<path d="M68 18L77 42L98 44L82 60L88 84L68 70L48 84L54 60L42 44L60 42Z" fill="#ffd23f" ${st}/>`) + 'Khác mẹ' }],
        items: ['meo', 'voi', 'ga', 'sau', 'ech'].map(k => ({ bin: D[k].like ? 1 : 0, s: D[k].s, html: pair(D[k]) })), ask: () => c.say(P.sort), explain: (it, b, api) => c.lit(api.el, it.s), placed: it => c.say(it.s),
      });
    };
    const find = () => {
      const box = G.el('div', 'SB-gr'), T = [...R.buom, ...R.ga].map(k => ({ k, ok: !isGa(k), el: G.el('button', 'SB-n', pic(S[k].a)) })), mix = () => G.shuffle([...T]).forEach(t => box.append(t.el)); mix();
      return c.tap({ key: 'tim-vong-buom', label: 'Tìm hình trong vòng đời bướm', scene: box, targets: T, reshuffle: mix, ask: () => c.say(P.find), explain: t => c.lit(t.el, P.ofGa), found: t => c.say(w(t.k)), after: () => c.say(P.loop) });
    };
    const wrongOne = () => {
      const [i, x] = one([[1, 'buom'], [1, 'gcon'], [2, 'gto'], [2, 'trung'], [3, 'sau'], [3, 'gcon']]), ks = [...R.buom]; ks[i] = x; const sc = ring(ks, 660, 560, 168, 'button');
      return c.tap({
        key: `sai-cho-${i}-${x}`, label: `Tìm hình sai: ${S[x].t} thay chỗ ${S[R.buom[i]].t}`, scene: sc, targets: sc.nodes.map((el, j) => ({ el, ok: i === j, j })),
        ask: () => c.say(P.bad), explain: async t => { await c.lit(t.el, P.fine); await c.say(S[R.buom[t.j]].s); }, brief: t => c.lit(t.el, P.fine),
        after: async () => { const e = sc.nodes[i]; e.innerHTML = pic(S[R.buom[i]].a); G.sfx('pop'); await c.lit(e, S[R.buom[i]].s); await hop(sc.nodes); },
      });
    };
    const twoRings = () => { const b = G.el('div', 'SB-hv'); b.append(ring(R.buom, 350, 350, 108), ring(R.ga, 350, 350, 108)); return b; };
    const both = () => c.choice({ key: 'so-chung', label: 'Hai vòng đời cùng có gì', scene: twoRings(), options: [{ ok: true, cls: 'pic', html: card(`<g transform="scale(.6)">${EGGS}</g><g transform="translate(44 42) scale(.58)">${GEGG}</g>`) }, opt('nhong'), opt('gcon')], ask: () => c.say(P.both), explain: o => c.say(o.k === 'nhong' ? P.onlyB : P.ofGa), after: () => c.say(P.bothA) });
    const diff = () => c.choice({ key: 'so-khac-me', label: 'Con nhỏ nào khác hẳn mẹ', scene: twoRings(), options: [one(['sau', 'ech']), ...any(['meo', 'voi', 'ga'], 2)].map(k => ({ k, ok: !D[k].like, cls: 'pic SB-wd', html: pair(D[k]) })), ask: () => c.say(P.diff), explain: o => c.say(D[o.k].s), after: el => c.say(D[el._o.k].s) });
    if (lv === 1) {
      const k = one(['sau', 'buom', 'gcon', 'gto', 'trung']);
      return [feed(4), wheel('buom', 0), hear(k, any(k === 'gcon' ? ['sau', 'nhong', 'trung'] : k === 'gto' ? ['sau', 'nhong', 'buom'] : ['sau', 'buom', 'gto'].filter(x => x !== k), 1)), log(one(['sau', 'buom'])), one([next('ga', 0, 1), next('ga', 1, 1), next('buom', 0, 1), next('buom', 2, 1)])];
    }
    if (lv === 2) return [wheel('ga', one([0, 1])), feed2, riddle(one(Object.keys(RID))), sort, log(one(['nhong', 'buom'])), find];
    const cmp = G.shuffle([both, diff]);
    return [wheel('buom', one([1, 2, 3]), one(['gcon', 'gto'])), one([next('buom', one([1, 2, 3]), 2), next('buom', one([1, 2, 3]), 1, 1)]), cmp[0], wrongOne, one([who(one(Object.keys(LOG))), riddle(one(Object.keys(RID)))]), cmp[1]];
  }

  G.Q.add({
    id: 'saubuom', fresh: true, area: 'kh', skill: 'kh.vongdoi', trains: ['kh.dongvat'],
    title: 'Sâu Nhỏ Hoá Bướm', icon: '🦋', who: '🐛',
    story: h => `${h} ơi, mình là sâu nhỏ. Mình muốn bay lên trời!`,
    goals: ['Mình giúp sâu lớn lên nhé.', 'Mình xem vòng đời của bướm và gà nhé.', 'Thử thách khó đây! Vòng đời bắt đầu từ giữa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(S).map(s => s.s), ...Object.values(D).map(d => d.s), ...Object.keys(S).flatMap(k => [w(k), is(k)]), ...Object.values(RID).flat().map(EN)],
  });
})();


// ===== Nhiệm vụ "Hai Đám Mây Sinh Đôi" (sinhdoi) — nghe phân biệt hai từ gần giống: âm đầu, âm cuối, âm giữa, rồi tới chữ và vần =====
(function () {
  const { EN } = G.K3, K = '#2b2140', S4 = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const one = l => G.shuffle([...l])[0], mix = l => G.shuffle([...l]);
  // ---------- hình tự vẽ (khung 100x100)
  const ART = {
    log: `<path d="M26 34h54a16 22 0 0 1 0 44H26z" fill="#a9764a" ${S4}/><ellipse cx="26" cy="56" rx="16" ry="22" fill="#e6bd8a" ${S4}/><ellipse cx="26" cy="56" rx="8" ry="11" fill="none" stroke="#a9764a" stroke-width="3"/><path d="M52 44h16M56 58h26M50 68h18" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`,
    leg: `<path d="M34 6h26l-4 56q22 8 34 16 4 12-8 14H34q-6-2-5-12z" fill="#ffcfa3" ${S4}/><path d="M30 74h26" stroke="#d99a68" stroke-width="3"/>`,
    bug: `<path d="M22 40L8 32M20 56H4M24 72L10 82M78 40l14-8M80 56h16M76 72l14 10" ${S4}/><ellipse cx="50" cy="58" rx="32" ry="34" fill="#ff5a6e" ${S4}/><path d="M24 38a28 24 0 0 1 52 0q-26 10-52 0z" fill="${K}"/><path d="M50 40v52" ${S4}/><g fill="${K}"><circle cx="36" cy="58" r="6"/><circle cx="64" cy="58" r="6"/><circle cx="38" cy="76" r="5"/><circle cx="62" cy="76" r="5"/></g><g fill="#fff"><circle cx="41" cy="29" r="5"/><circle cx="59" cy="29" r="5"/></g>`,
    mop: `<path d="M70 4L48 60" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M70 4L48 60" stroke="#ffb84d" stroke-width="6" stroke-linecap="round"/><path d="M34 54l28 10-2 12q8 10 2 20-8-6-12 0-6-8-14-2-4-8-14-4-4-8-12-8 14-8 18-22z" fill="#d9f0ff" ${S4}/><path d="M34 70l-8 14M46 74l-4 14" stroke="#7fb4d8" stroke-width="3.5" stroke-linecap="round"/>`,
    mat: `<path d="M20 34h60l16 44H4z" fill="#ff8a5c" ${S4}/><path d="M29 43h42l9 26H20z" fill="#ffe08a" stroke="${K}" stroke-width="3"/><path d="M50 47l12 9-12 9-12-9z" fill="#5cc8ff" stroke="${K}" stroke-width="3"/><path d="M8 80v10M24 80v10M41 80v10M59 80v10M76 80v10M92 80v10" ${S4}/>`,
    hut: `<path d="M22 46h56v46H22z" fill="#e6b06b" ${S4}/><path d="M42 92V66q8-10 16 0v26z" fill="#7a4a2c" ${S4}/><path d="M50 6L94 52q-44 14-88 0z" fill="#ffd45e" ${S4}/><path d="M50 14l-10 38M50 14l10 38M50 14L24 50M50 14l26 36" stroke="#c9922e" stroke-width="3" stroke-linecap="round"/>`,
    shop: `<rect x="10" y="34" width="80" height="58" fill="#ffe7c2" ${S4}/><rect x="18" y="52" width="36" height="26" fill="#9fe0ff" ${S4}/><circle cx="29" cy="70" r="7" fill="#ff5a4e"/><circle cx="43" cy="70" r="7" fill="#7ed957"/><rect x="62" y="52" width="20" height="40" fill="#8a5a3b" ${S4}/>${[0, 1, 2, 3, 4].map(i => `<path d="M${5 + i * 18} 14h18v22a9 9 0 0 1-18 0z" fill="${i % 2 ? '#fff' : '#ff5a8a'}" ${S4}/>`).join('')}`,
  };
  // từ: âm đầu, âm giữa, âm cuối ('-' là âm chưa dạy, không đem ra giảng; E là âm dài của sheep), hình
  const W = {};
  `cat kat 🐱|dog dog 🐶|hat hat 🎩|log log|hen hen 🐔|pen pen 🖊️|fox fo- 🦊|box bo- 📦|goat g-t 🐐|boat b-t ⛵|mouse m-s 🐭|house h-s 🏠|bee b-- 🐝|key k-- 🔑|sock sok 🧦|lock lok 🔒|king k-- 🤴|ring r-- 💍|nose n-- 👃|rose r-- 🌹|sun sun ☀️|bed bed 🛏️|fish fi- 🐟|pig pig 🐷|bus bus 🚌|cap kap 🧢|cup kup ☕|bug bug|bag bag 👜|pin pin 📌|bell bel 🔔|ball bol ⚽|bat bat 🦇|ship -ip 🚢|sheep -Ep 🐑|shop -op|map map 🗺️|mop mop|mat mat|leg leg|nut nut 🥜|hut hut`
    .split('|').forEach(r => { const [w, p, e] = r.split(' '); W[w] = { w, p: [...p], art: e || ART[w] }; });
  const SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh', b: 'buh', d: 'duh', f: 'ffff', g: 'guh', h: 'huh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh' };
  const S = x => EN(SND[x === 'c' ? 'k' : x]), two = s => s.split(' ').map(x => x.split('/'));
  const FAR = two('cat/dog sun/bed fish/pig key/bus hen/sock map/leg'), HEAD = two('cat/hat dog/log hen/pen fox/box goat/boat mouse/house bee/key sock/lock king/ring nose/rose');
  const TAIL = two('cap/cat bus/bug pig/pin bed/bell bag/bat map/mat'), MID = two('pin/pen ship/sheep hat/hut log/leg bag/bug cap/cup map/mop bell/ball');
  // từ đúng trước, hai từ gần giống sau
  const TRIO = two('cap/cat/cup bug/bus/bag bag/bat/bug pin/pig/pen bell/bed/ball map/mat/mop ship/sheep/shop sheep/ship/shop bat/bag/cat hat/hut/cat pen/pin/hen');
  const SPELL = TRIO.filter(t => !/bell|sh/.test(t[0])), TWIST = two('cat/cap pin/pen bug/bus hat/hut map/mop pig/pin bag/bat hen/pen log/leg dog/log'), MIS = two('pen/pin cat/cap bug/bag map/mop hat/hut cup/cap bus/bug bat/bag leg/log');
  const RHYME = two('cat/hat hat/bat bat/mat cat/mat dog/log hen/pen cap/map mop/shop nut/hut sock/lock'), SOLO = 'cat hat bat dog log hen pen cap map mop nut hut sock lock bed bus pig cup bell leg sun bag bug pin'.split(' ');

  const P = {
    who: 'Hình nào mây vừa nói?', near: 'Mấy từ này gần giống nhau. Con nghe thật kĩ nhé.', you: 'Con chọn', says: 'Mây nói', p0: 'Từ này bắt đầu bằng âm', p1: 'Ở giữa từ này là âm', p2: 'Từ này kết thúc bằng âm',
    long: 'Tiếng ở giữa đọc dài, miệng cười rộng.', short: 'Tiếng ở giữa đọc ngắn, miệng mở nhỏ.',
    sort: 'Mỗi giọt mưa giấu một từ. Con đưa giọt mưa về đúng đám mây nhé.', drop: 'Giọt mưa nói',
    same: 'Hai đám mây nói giống nhau hay khác nhau?', c0: 'Con nghe lại âm ở đầu từ nhé.', c1: 'Con nghe lại âm ở giữa từ nhé.', c2: 'Con nghe lại âm ở cuối từ nhé.', isSame: 'Hai đám mây nói cùng một từ.', isDiff: 'Hai đám mây nói hai từ khác nhau.',
    twin: 'Mây ngủ quên, che mất hình rồi. Con chạm từng đám mây để nghe nhé.', twin2: 'Con chọn hai đám mây nói giống nhau.', link: 'Hai đám mây con chọn sẽ được nối lại.', notTwin: 'Hai từ này chưa giống nhau.', found: 'Đúng là hai đám mây sinh đôi!',
    spell: 'Mây nói một từ. Con tìm chữ viết đúng từ đó nhé.', letter: 'Chữ này đọc là', need: 'Mình cần âm',
    label: 'Mây dán nhầm một cái tên rồi! Con đọc và tìm tên sai nhé.', picIs: 'Hình này là', wrote: 'Nhưng chữ lại đọc là', right: 'Tên này đúng với hình rồi.',
    twist: 'Con đổi một chữ để có từ này nhé.', spin: 'Con chạm vào chữ để đổi chữ khác.', from: 'Bây giờ chữ đang là', made: 'Mình nghe các chữ con ghép nhé.',
    rhyme: 'Con tìm hai đám mây vần với nhau nhé.', rule: 'Hai từ vần với nhau thì phần cuối nghe giống nhau.', noRhyme: 'Phần cuối của hai từ này nghe khác nhau.', yes: 'Hai từ này vần với nhau.',
    end: 'Hai đám mây hết bị gọi nhầm rồi! Tai con thính lắm!',
  };

  // ---------- mây, giọt mưa
  const PUFF = 'M46 132Q10 134 10 102Q10 76 36 72Q34 38 68 36Q80 10 110 14Q140 14 148 42Q178 40 184 68Q212 78 206 106Q200 134 166 132Z';
  const inner = (a, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${/^</.test(a) ? a : `<text x="50" y="82" text-anchor="middle" font-size="86">${a}</text>`}</g>`;
  const puff = (inside, fill = '#fff') => `<svg viewBox="4 6 210 136"><path d="${PUFF}" fill="${fill}" ${S4} class="SDO-body"/>${inside}</svg>`;
  const picCloud = w => puff(inner(W[w].art, 62, 32, .94));
  const SLEEP = puff(`<path d="M74 80q9 10 18 0M118 80q9 10 18 0" fill="none" ${S4}/><circle cx="66" cy="98" r="9" fill="#ffb3cc"/><circle cx="144" cy="98" r="9" fill="#ffb3cc"/><ellipse cx="105" cy="104" rx="7" ry="8" fill="#7a1f3d"/><text x="158" y="56" font-size="26" font-weight="900" fill="#7a6fb0">z</text><text x="136" y="42" font-size="18" font-weight="900" fill="#7a6fb0">z</text>`, '#e6e2fa');
  const FACE = i => puff(`<g fill="${K}"><ellipse cx="80" cy="76" rx="8" ry="10"/><ellipse cx="132" cy="76" rx="8" ry="10"/></g><circle cx="83" cy="72" r="3" fill="#fff"/><circle cx="135" cy="72" r="3" fill="#fff"/><circle cx="62" cy="96" r="11" fill="#ff9dbd"/><circle cx="150" cy="96" r="11" fill="#ff9dbd"/><path class="SDO-mouth" d="M90 94h32q-2 24-16 24T90 94z" fill="#7a1f3d" ${S4}/>${i ? `<path d="M106 26l-24-14v28zM106 26l24-14v28z" fill="#ff5a8a" ${S4}/><circle cx="106" cy="26" r="7" fill="#ffd23f" ${S4}/>` : `<path d="M78 34q28-34 56 0z" fill="#3f8cff" ${S4}/><path d="M124 34h32" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`}`, i ? '#ffe3ef' : '#e0f1ff');
  const DROP = `<span class="K3-p"><svg viewBox="0 0 100 120"><path d="M50 4Q90 54 90 78A40 38 0 0 1 10 78Q10 54 50 4z" fill="#5cc8ff" ${S4}/><path d="M26 74q0 18 14 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><text x="52" y="94" text-anchor="middle" font-size="44">👂</text></svg></span>`;
  const BOW = ['#ff5a6e', '#ffb02e', '#ffe14d', '#6fdc7a', '#5cb8ff'], arc = (x1, y1, x2, y2, up, sw) => BOW.map((c, i) => `<path d="M${x1} ${y1 + i * sw}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - up + i * sw} ${x2} ${y2 + i * sw}" fill="none" stroke="${c}" stroke-width="${sw + 1}" stroke-linecap="round"/>`).join('');

  const CSS = `
.q_sinhdoi3 .K3-cards{gap:16px}.q_sinhdoi3 .K3-card.pic{width:236px;height:198px;background:none;border:0;box-shadow:none;border-radius:80px;padding:0;gap:0}
.q_sinhdoi3 .K3-card.pic .K3-p{width:236px;height:158px}.q_sinhdoi3 .K3-card.pic.SDO-n .K3-p{height:144px}
.q_sinhdoi3 .K3-card.SDO-n{font-size:52px;line-height:1}.SDO-n .SDO-t{background:#fffaf0;border:5px solid ${K};border-radius:20px;padding:0 22px 6px}
.SDO-body{transition:fill .2s}.K3-card.bad .SDO-body{fill:#ffd0da}.K3-card.ok .SDO-body{fill:#d9ffc9}.q_sinhdoi3 .Q-lit .SDO-body{fill:#ffe680}
.q_sinhdoi3 .K3-card.pic.Q-lit,.q_sinhdoi3 .K3-card.Q-bin.Q-lit,.SDO-tw.Q-lit,.SDO-c.Q-lit,.q_sinhdoi3 .Q-item.Q-lit{background:none!important}
.SDO-tws{position:relative;display:flex;gap:50px;align-items:flex-end;margin-right:20px}.SDO-tws>svg{position:absolute;left:60px;top:-120px;width:620px;height:260px;overflow:visible}
.SDO-tw{position:relative;width:340px;height:222px;animation:SDO-bob 3s ease-in-out infinite;transition:transform .2s}.SDO-tw:last-child{animation-delay:-1.5s}.SDO-tw svg,.SDO-c svg{width:100%;height:100%;overflow:visible;display:block}
.SDO-tw.solo{width:250px;height:164px}
@keyframes SDO-bob{50%{margin-bottom:16px}}
.SDO-mouth{transform-box:fill-box;transform-origin:50% 0}.SDO-tw.Q-lit .SDO-mouth{animation:SDO-talk .26s infinite}@keyframes SDO-talk{50%{transform:scaleY(.3)}}
.q_sinhdoi3 .K3-card.Q-bin{width:310px;height:250px;padding:0 0 34px;background:none;border:0;box-shadow:none}.q_sinhdoi3 .K3-card.Q-bin .K3-p{width:310px;height:206px}.q_sinhdoi3 .Q-bin.over .SDO-body{fill:#fff1a8}.q_sinhdoi3 .Q-bin.ok .SDO-body{fill:#d9ffc9}
.q_sinhdoi3 .K3-card.Q-bin .Q-got .K3-p{width:28px;height:32px}
.q_sinhdoi3 .Q-item{min-width:0;width:170px;height:190px;padding:0;background:none;border:0;box-shadow:none}.q_sinhdoi3 .Q-item .K3-p{width:160px;height:190px}.q_sinhdoi3 .Q-item.in{animation:SDO-fall .5s ease-in}@keyframes SDO-fall{from{transform:translateY(-130px) scale(.5);opacity:0}}
.SDO-sky{position:relative;width:660px;height:470px;margin-right:90px}.SDO-sky.n3{height:450px}.SDO-sky>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.SDO-c{position:absolute;width:290px;height:190px;background:none;border:0;padding:0;border-radius:90px;transition:transform .2s}.SDO-c.on .SDO-body{fill:#c9f2ff}.SDO-c.on{transform:scale(1.07)}.SDO-c.yes .SDO-body{fill:#d9ffc9}.SDO-c.g-locked{opacity:1;filter:none}
.q_sinhdoi3 .K3-card.num{min-width:228px;height:156px;font-size:88px;padding-bottom:12px}.SDO-l{display:inline-block;border-radius:16px;padding:0 3px;transition:transform .2s,background .2s}.SDO-l.v{color:#e8457a}
.SDO-row{display:flex;gap:26px;align-items:center;margin-right:60px}.SDO-row .SDO-c{position:static;width:270px;height:176px}.SDO-row .SDO-c.old{width:200px;height:130px;opacity:.85}.SDO-ar{font-size:60px;font-weight:900;color:#fff;-webkit-text-stroke:3px ${K}}
.SDO-w{width:134px;height:196px;border-radius:34px;background:#fffaf0;border:6px solid ${K};box-shadow:0 9px 0 ${K};font-size:104px;font-weight:900;line-height:1;color:#2b2140;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:4px 0 10px;transition:transform .2s,background .2s}.SDO-w.v b{color:#e8457a}.SDO-w i{font-size:36px;line-height:40px;font-style:normal;width:84px;border-radius:20px;background:#ffd23f}
`;
  const far = (x, y, k, o) => `<path transform="translate(${x} ${y}) scale(${k})" d="${PUFF}" fill="#fff" opacity="${o}"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sdoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6db9f7"/><stop offset=".6" stop-color="#bfe6ff"/><stop offset="1" stop-color="#ffe9d6"/></linearGradient></defs><rect width="1280" height="800" fill="url(#sdoG)"/><circle cx="1180" cy="380" r="64" fill="#ffe14d"/><circle cx="1180" cy="380" r="92" fill="#ffe14d" opacity=".3"/>${far(-30, 130, 1.3, .55)}${far(990, 420, 1.5, .5)}${far(300, 60, .8, .35)}${far(760, 210, 1, .3)}${far(180, 330, .9, .4)}<path d="M0 700Q240 600 520 690T1000 670T1280 690V800H0z" fill="#8fdc7c"/><path d="M0 750Q340 690 700 750T1280 740V800H0z" fill="#64c25a"/><g ${S4}><path d="M1120 690v-46h54v46z" fill="#fff3d6"/><path d="M1108 646l39-36 39 36z" fill="#ff7a5c"/></g>${[[1070, 690], [1215, 700], [250, 668]].map(([x, y]) => `<path d="M${x} ${y}v-24" ${S4}/><circle cx="${x}" cy="${y - 40}" r="22" fill="#3fae58" ${S4}/>`).join('')}</svg>`;

  // ---------- lời giảng: hai từ khác nhau ở đâu, từ con chọn có âm gì, từ đúng có âm gì
  const diff = (a, b, order = [0, 1, 2]) => order.find(i => W[a].p[i] !== W[b].p[i] && W[a].p[i] !== '-' && W[b].p[i] !== '-');
  const sound = (a, b, i) => { const x = W[a].p[i], y = W[b].p[i]; return x === 'E' ? [P.long] : y === 'E' && x === 'i' ? [P.short] : [P['p' + i], S(x)]; };
  const vow = l => 'aeiou'.includes(l) ? ' v' : '', word = w => [...w].map(l => `<b class="SDO-l${vow(l)}">${l}</b>`).join('');
  const picCard = (w, t) => `<span class="K3-p">${picCloud(w)}</span>${t ? `<span class="SDO-t">${word(t)}</span>` : ''}`;

  function rounds(c, lv) {
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')], okCard = () => cards().find(e => e._o.ok);
    const twins = () => { const el = G.el('div', 'SDO-tws', `<svg viewBox="0 0 620 260">${arc(40, 210, 580, 210, 300, 13)}</svg>`), t = [0, 1].map(i => G.el('div', 'SDO-tw', FACE(i))); el.append(...t); return { el, t }; };
    const contrast = async (x, w, lead, order) => { const i = diff(x, w, order); await c.say([P.you, EN(x)]); await c.say(sound(x, w, i)); await c.say([lead, EN(w)]); await c.say(sound(w, x, i)); };
    const letters = async (host, w) => { const ls = [...host.querySelectorAll('.SDO-l')]; for (let i = 0; i < ls.length; i++) await c.lit(ls[i], S(w[i])); };

    // mây nói một từ, con chọn hình
    const pick = ([w, ...xs], near) => () => {
      const { el, t } = twins(), m = one(t);
      return c.choice({
        key: `nghe-${w}-${xs.join('-')}`, label: `Nghe “${w}”, phân biệt với “${xs.join('”, “')}”`, scene: el,
        options: [w, ...xs].map(x => ({ x, ok: x === w, cls: 'pic', html: picCard(x) })),
        ask: async replay => { if (!replay) { for (const e of cards()) await c.lit(e, EN(e._o.x)); if (near) await c.say(P.near); } await c.lit(m, EN(w)); await c.nap(300); await c.lit(m, EN(w)); if (!replay) await c.say(P.who); },
        explain: o => contrast(o.x, w, P.says), brief: () => c.lit(okCard(), [P.says, EN(w)]), after: () => c.say(EN(w)),
      });
    };
    // giọt mưa giấu từ, đưa về đúng mây
    const rain = ([a, b], n) => () => {
      const cloud = G.el('div', 'SDO-tw solo', FACE(1)), list = mix([a, a, b, b, ...(n > 4 ? [one([a, b])] : [])]);
      const speak = async (w, el) => { await c.lit(el, EN(w)); await c.nap(250); await c.lit(el, EN(w)); };
      return c.sort({
        key: `mua-${a}-${b}`, label: `Nghe và phân loại “${a}”, “${b}”`, scene: cloud, keep: true,
        bins: [a, b].map(w => ({ id: w, html: picCard(w) })), items: list.map(w => ({ bin: w, html: DROP })),
        ask: async replay => { if (!replay) { await c.say(P.sort); for (const e of cards()) await c.lit(e, EN(e._o.id)); } },
        show: (it, api) => speak(it.bin, api.el),
        explain: (it, bin) => contrast(bin.id, it.bin, P.drop), brief: it => c.say([P.drop, EN(it.bin)]),
        placed: it => c.say(EN(it.bin)),
      });
    };
    // hai mây nói giống hay khác
    const same = ([a, b0]) => () => {
      const eq = Math.random() < .5, b = eq ? a : b0, i = diff(a, b0), { el, t } = twins();
      const both = async () => { await c.lit(t[0], EN(a)); await c.nap(350); await c.lit(t[1], EN(b)); };
      const mini = k => `<span class="K3-p">${puff(puffTwo(k))}</span>`;
      return c.choice({
        key: `giong-${a}-${b}`, label: `“${a}” và “${b}”: giống hay khác`, scene: el,
        options: [1, 0].map(k => ({ ok: !!k === eq, cls: 'pic SDO-e', html: mini(k) + `<span>${k ? 'Giống' : 'Khác'}</span>` })),
        ask: async replay => { if (!replay) await c.say(P.same); await both(); await c.nap(400); await both(); },
        explain: async () => { await c.say(P['c' + i]); await c.lit(t[0], [EN(a), ...sound(a, b0, i)]); await c.lit(t[1], [EN(b), ...(eq ? sound(a, b0, i) : sound(b, a, i))]); },
        brief: () => c.say(eq ? P.isSame : P.isDiff),
        after: async () => { t[0].innerHTML = picCloud(a); t[1].innerHTML = picCloud(b); await both(); await c.say(eq ? P.isSame : P.isDiff); },
      });
    };
    // chạm mây để nghe, hai mây chạm sau cùng được nối bằng cầu vồng rồi bấm ✔
    const POS = { 3: [[185, 0], [0, 235], [370, 235]], 4: [[0, 20], [370, 0], [0, 262], [370, 244]] };
    const link = (list, rhyme) => () => {
      const ws = mix(list), good = rhyme ? list.slice(0, 2) : [list[0], list[0]]; let els, bow, sel = [], talk = false;
      const draw = () => { els.forEach((e, i) => e.classList.toggle('on', sel.includes(i))); const [a, b] = sel.map(i => POS[ws.length][i]); bow.innerHTML = b ? arc(a[0] + 145, a[1] + 84, b[0] + 145, b[1] + 84, Math.abs(a[0] - b[0]) > 200 && Math.abs(a[1] - b[1]) < 60 ? 90 : 0, 9) : ''; };
      const add = i => { sel = [...sel.filter(x => x !== i), i].slice(-2); draw(); }, pair = () => sel.map(i => ws[i]);
      const right = () => good.map((w, k) => ws.indexOf(w, k && good[0] === w ? ws.indexOf(w) + 1 : 0));
      const isOk = p => rhyme ? good.every(w => p.includes(w)) : p[0] === p[1];
      return c.make({
        key: `${rhyme ? 'van' : 'doi'}-${[...list].sort().join('-')}`, label: rhyme ? `Tìm hai từ vần nhau: “${good.join('”, “')}”` : `Tìm hai mây cùng nói “${good[0]}”`,
        build(host, api) {
          const box = G.el('div', 'SDO-sky n' + ws.length, '<svg viewBox="0 0 660 470"></svg>'); bow = box.firstChild; host.append(box);
          els = ws.map((w, i) => { const e = G.el('button', 'SDO-c', rhyme ? picCloud(w) : SLEEP); e.style.left = POS[ws.length][i][0] + 'px'; e.style.top = POS[ws.length][i][1] + 'px'; box.append(e); return api.on(e, async () => { if (talk) return; talk = true; add(i); await c.lit(e, EN(w)); talk = false; }); });
        },
        ready: () => sel.length === 2 && !talk, check: () => isOk(pair()) || 'x', reset: () => { sel = []; draw(); },
        solve: async fast => { sel = []; for (const i of right()) { add(i); if (!fast) await c.lit(els[i], EN(ws[i])); } },
        wrong: () => { sel = [right()[0], ws.findIndex(w => !good.includes(w))]; draw(); },
        ask: async replay => { if (rhyme) { await c.say(P.rhyme); for (let i = 0; i < ws.length; i++) await c.lit(els[i], EN(ws[i])); if (!replay) await c.say(P.rule); } else { if (!replay) await c.say(P.twin); await c.say(P.twin2); } if (!replay) await c.say(P.link); },
        explain: async () => { const [a, b] = pair(), i = diff(a, b, rhyme ? (CLOSE.some(s => s.includes(W[a].p[2]) && s.includes(W[b].p[2])) ? [1, 2] : [2, 1]) : undefined), [x, y] = sel; await c.lit(els[x], [EN(a), ...sound(a, b, i)]); await c.lit(els[y], [EN(b), ...sound(b, a, i)]); await c.say(rhyme ? P.noRhyme : P.notTwin); },
        after: async () => { for (const i of right()) { els[i].innerHTML = picCloud(ws[i]); els[i].classList.add('yes'); await c.lit(els[i], EN(ws[i])); } await c.say(rhyme ? P.yes : P.found); },
      });
    };
    // nghe từ, chọn chữ viết
    const spell = ([w, ...xs]) => () => {
      const { el, t } = twins(), m = one(t);
      return c.choice({
        key: 'chu-' + w, label: `Nghe “${w}”, chọn chữ viết`, scene: el, options: [w, ...xs].map(x => ({ x, ok: x === w, cls: 'num', html: `<span>${word(x)}</span>` })),
        ask: async replay => { if (!replay) await c.say(P.spell); await c.lit(m, EN(w)); await c.nap(350); await c.lit(m, EN(w)); },
        explain: async (o, e) => { const i = diff(o.x, w); await c.say([P.you, EN(o.x)]); await c.lit(e.querySelectorAll('.SDO-l')[i], [P.letter, S(o.x[i])]); await c.lit(m, [P.says, EN(w)]); await c.say([P.need, S(w[i])]); },
        brief: async () => { await letters(okCard(), w); await c.say(EN(w)); }, after: async e => { m.innerHTML = picCloud(w); await letters(e, w); await c.lit(m, EN(w)); },
      });
    };
    // tìm tên dán sai
    const label = ([w, bad]) => () => {
      const others = mix(SOLO.filter(x => x.length === 3 && x !== w && x !== bad)).slice(0, 2);
      return c.choice({
        key: `nham-${w}-${bad}`, label: `Tìm tên sai: hình “${w}” ghi “${bad}”`, scene: twins().el, options: [[w, bad], ...others.map(x => [x, x])].map(([x, t]) => ({ x, ok: x !== t, cls: 'pic SDO-n', html: picCard(x, t) })),
        ask: async () => { await c.say(P.label); for (const e of cards()) await c.lit(e, [P.picIs, EN(e._o.x)]); },
        explain: async (o, e) => { await c.say([P.picIs, EN(o.x)]); await letters(e, o.x); await c.say(P.right); },
        brief: async () => { await c.say([P.picIs, EN(w)]); await letters(okCard(), bad); await c.say([P.wrote, EN(bad)]); },
        after: async e => { await c.say([P.picIs, EN(w)]); await c.say([P.wrote, EN(bad)]); e.querySelector('.SDO-t').innerHTML = word(w); G.sfx('pop'); await letters(e, w); await c.say(EN(w)); },
      });
    };
    // xoay một chữ để từ này thành từ sinh đôi
    const twist = ([a, b]) => () => {
      const k = [0, 1, 2].find(i => a[i] !== b[i]), pool = [['b', 'c', 'h', 'm', 'p'], ['a', 'e', 'i', 'o', 'u'], ['g', 'n', 'p', 't', 's']];
      const wheel = [0, 1, 2].map(i => { const base = [...new Set([a[i], b[i]])]; return [a[i], ...mix([...base.slice(1), ...mix(pool[i].filter(l => !base.includes(l))).slice(0, 3 - base.length)])]; });
      let at = [0, 0, 0], els, goal, talk = false; const now = () => wheel.map((l, i) => l[at[i]]);
      const draw = () => now().forEach((l, i) => { els[i].innerHTML = `<b>${l}</b><i>🔄</i>`; els[i].classList.toggle('v', i === 1); });
      return c.make({
        key: `doi-chu-${a}-${b}`, label: `Đổi một chữ: “${a}” thành “${b}”`,
        build(host, api) {
          const row = G.el('div', 'SDO-row'), top = G.el('div', 'SDO-row'); goal = G.el('div', 'SDO-c', picCloud(b)); top.append(G.el('div', 'SDO-c old', picCloud(a)), G.el('span', 'SDO-ar', '➜'), goal);
          els = [0, 1, 2].map(i => { const e = G.el('button', 'SDO-w'); return api.on(e, async () => { if (talk) return; talk = true; at[i] = (at[i] + 1) % 3; draw(); await c.lit(e, S(now()[i])); talk = false; }); });
          row.append(...els); host.append(top, row); draw();
        },
        ready: () => now().join('') !== a && !talk, check: () => now().join('') === b || 'x', reset: () => { at = [0, 0, 0]; draw(); },
        solve: async fast => { at = [0, 0, 0]; at[k] = wheel[k].indexOf(b[k]); draw(); if (!fast) await c.lit(els[k], S(b[k])); }, wrong: () => { at = [0, 0, 0]; at[k] = 3 - wheel[k].indexOf(b[k]); draw(); },
        ask: async replay => { await c.lit(els, [P.from, EN(a)]); await c.lit(goal, [P.twist, EN(b)]); if (!replay) await c.say(P.spin); },
        explain: async () => { const l = now(), i = [0, 1, 2].find(j => l[j] !== b[j]); await c.say(P.made); for (let j = 0; j < 3; j++) await c.lit(els[j], S(l[j])); await c.lit(goal, EN(b)); await c.lit(els[i], [P.need, S(b[i])]); },
        after: async () => { for (let j = 0; j < 3; j++) await c.lit(els[j], S(b[j])); await c.lit(goal, EN(b)); },
      });
    };
    // hai từ vần nhau và hai từ không vần; vần gần giống (cap, cat) thì không để chung
    const CLOSE = ['ptk', 'bdgk', 'mn'], tail = w => W[w].p.slice(1).join('');
    const clash = (x, y) => W[x].p[1] === W[y].p[1] && (W[x].p[2] === W[y].p[2] || CLOSE.some(s => s.includes(W[x].p[2]) && s.includes(W[y].p[2])));
    const rhymeSet = ([a, b]) => { const p = mix(SOLO.filter(x => !clash(x, a))), x = p.find(q => [a, b].some(w => W[w].p[0] === W[q].p[0])) || p[0]; return [a, b, x, p.find(q => q !== x && !clash(q, x))]; };
    const flip = p => mix(p), take = (l, n) => mix(l).slice(0, n);

    if (lv === 1) { const h = take(HEAD, 4); return [pick(flip(one(FAR))), pick(flip(h[0]), true), rain(h[1], 4), link((([a, b]) => [a, a, b])(flip(h[2]))), same(flip(h[3]))]; }
    if (lv === 2) { const t = take(TRIO, 8), t2 = t.slice(1).filter(x => !t[0].includes(x[0])), m = take(MID, 2); return [pick(t[0], true), rain(one(TAIL), 5), link([t2[0][0], ...t2[0]]), pick(t2[1], true), same(flip(m[0])), rain(m[1], 5)]; }
    const r = take(RHYME, 9), r2 = r.slice(1).find(x => tail(x[0]) !== tail(r[0][0])), sp = take(SPELL, 2);
    return [spell(sp[0]), link(rhymeSet(r[0]), true), label(one(MIS)), twist(one(TWIST)), link(rhymeSet(r2), true), spell(sp[1])];
  }
  // hình nhỏ trên thẻ Giống / Khác: hai giọt giống nhau hoặc khác nhau
  const puffTwo = eq => `<circle cx="76" cy="82" r="24" fill="#5cb8ff" ${S4}/>${eq ? `<circle cx="136" cy="82" r="24" fill="#5cb8ff" ${S4}/>` : `<path d="M136 54l27 50h-54z" fill="#ff8a5c" ${S4}/>`}`;

  G.Q.add({
    id: 'sinhdoi', area: 'phonics', skill: 'ph.gan', trains: ['ph.ghep', 'ph.sz'],
    title: 'Hai Đám Mây Sinh Đôi', icon: '☁️', who: '☁️',
    story: (h, s) => `${h} ơi, ${s} ơi! Hai đám mây sinh đôi hay bị gọi nhầm tên. Giúp mây với!`,
    goals: ['Mình nghe xem mây nói từ nào nhé.', 'Hai từ nghe rất giống nhau. Mình nghe kĩ từng âm nhé.', 'Thử thách khó đây! Mình nghe, đọc chữ và tìm vần nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.keys(W).map(EN), ...Object.keys(SND).map(S)],
  });
})();


// ===== Nhiệm vụ "Phi Thuyền Đếm Số" (so20) — số tiếng Anh 11 đến 20 (một chục và mấy), số thứ tự first đến fifth =====
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140', N = G.NUM, st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['en.so'] = 'Số đếm, số thứ tự (tiếng Anh)';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const W = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth'], OVI = ['nhất', 'hai', 'ba', 'tư', 'năm'];
  const PET = { cat: '🐱', dog: '🐶', pig: '🐷', fox: '🦊', frog: '🐸', rabbit: '🐰' }, PETS = Object.keys(PET);
  const P = {
    hear: 'Con nghe số, rồi chọn nhé.', chose: 'Con chọn', need: 'Số mình cần là', count: 'Con đếm sao, rồi chọn số nhé.', ten: 'Một khung đầy là mười ngôi sao.', rest: 'Mình đếm tiếp từ mười nhé.',
    load: 'Con nạp đúng số sao cho phi thuyền nhé.', less: 'Phi thuyền còn thiếu sao.', more: 'Phi thuyền bị thừa sao rồi.',
    up: 'Con xếp số từ nhỏ đến lớn nhé.', down: 'Phóng tàu thôi! Con xếp số lùi dần nhé.', turn: 'Bây giờ mình cần', next: 'Số nào đến ngay sau số này?', step: 'Đếm tiếp thêm một nhé.',
    race: 'Các bạn đang chạy tới cờ.', flag: 'Bạn gần cờ nhất là thứ nhất.', stand: 'Con nghe, rồi xếp các bạn vào bục nhé.', isAt: 'Bạn này đang đứng thứ', end: 'Phi thuyền bay rồi! Con đếm tiếng Anh giỏi lắm!',
  };
  const mean = n => `Mười và ${N[n - 10]} là ${N[n]}.`, whoIs = i => `Who is ${ORD[i]}?`, isO = (a, i) => `The ${a} is ${ORD[i]}.`;
  const star = (x, y, r = 9, f = '#ffd23f') => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('')}Z" fill="${f}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;
  // hai khung mười: khung đầu đầy là một chục
  const frames = n => `<svg viewBox="0 0 292 62" class="SO-fr">${[0, 1].map(f => Array.from({ length: 10 }, (_, i) => { const x = f * 150 + 2 + (i % 5) * 28, y = 3 + Math.floor(i / 5) * 28, on = f * 10 + i < n; return `<rect x="${x}" y="${y}" width="28" height="28" fill="${on ? (f ? '#d7f0ff' : '#e6dcff') : '#fff'}" stroke="${K}" stroke-width="2"/>${on ? `<g class="s${f * 10 + i}">${star(x + 14, y + 14, 11, f ? '#5fc8ff' : '#ffd23f')}</g>` : ''}`; }).join('')).join('')}</svg>`;
  const ship = `<path d="M50 4Q76 24 74 68H26Q24 24 50 4Z" fill="#fff" ${st}/><path d="M50 4Q63 14 69 28H31Q37 14 50 4Z" fill="#ff6b7d" ${st}/><circle cx="50" cy="44" r="10" fill="#8fdcff" ${st}/><path d="M26 50L10 76H28ZM74 50L90 76H72Z" fill="#ff6b7d" ${st}/><path d="M36 70H64L58 80H42Z" fill="#a3a3b0" ${st}/>`;
  const fire = `<path class="SO-fire" d="M40 82Q50 108 60 82Z" fill="#ffb02e" ${st}/>`;
  const flag = `<svg viewBox="0 0 60 100" class="SO-flag"><path d="M12 98V6" ${st} stroke-width="6"/><path d="M14 8H56L46 22 56 36H14Z" fill="#ff5c6c" ${st}/></svg>`;
  const CSS = `
.SO-fr{width:660px;height:140px;display:block}.SO-fr g{transform-box:fill-box;transform-origin:center;transition:transform .2s}.SO-fr g.on{transform:scale(1.45)}
.K3-panel.SO-p{padding:16px 22px}.SO-ship{width:210px;height:210px;transition:transform 1.1s ease-in}.SO-ship svg{width:100%;height:100%;overflow:visible}.SO-ship.go{transform:translateY(-520px)}
.SO-fire{animation:SO-f .2s infinite alternate;transform-box:fill-box;transform-origin:top}@keyframes SO-f{to{transform:scaleY(1.4)}}
.SO-num{font-size:150px;line-height:1.1}.SO-ctl{display:flex;gap:18px}.SO-ctl button{min-width:120px;height:92px;border-radius:26px;border:5px solid ${K};background:#ffe27a;box-shadow:0 6px 0 ${K};font:900 44px "Nunito",Arial,sans-serif;color:${K}}
.SO-race{display:flex;align-items:flex-end;gap:12px;position:relative}.SO-race button{width:112px;height:128px;border:0;background:none;padding:0;font-size:88px;line-height:128px;border-radius:26px}.SO-flag{width:80px;height:170px}
.SO-lane{padding:26px 26px 18px}.SO-lane .run{animation:SO-r .3s infinite alternate}@keyframes SO-r{to{transform:translateY(-12px)}}
.q_so203 .K3-card.pet{min-width:0;width:150px;height:150px;padding:4px}.q_so203 .K3-card.pet .K3-p{width:120px;height:120px}.q_so203 .K3-slot .K3-p{width:110px;height:110px}
.q_so203 .K3-card.o{min-width:140px;font-size:66px}.q_so203 .K3-slot i{font-size:66px;font-weight:900;color:${K}}.q_so203 .K3-slot span{color:#fff}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#33357e"/>${G.K3.stars(60, 640, 19)}<circle cx="150" cy="250" r="62" fill="#ff9f6b" stroke="${K}" stroke-width="5"/><path d="M58 274Q150 300 244 226" fill="none" stroke="#ffe0a8" stroke-width="13" stroke-linecap="round"/><circle cx="1180" cy="480" r="48" fill="#7fe0d0" stroke="${K}" stroke-width="5"/><path d="M0 690Q320 630 640 682T1280 670V800H0Z" fill="#8d80c9" stroke="${K}" stroke-width="5"/><g fill="#7669b3"><ellipse cx="330" cy="736" rx="66" ry="17"/><ellipse cx="820" cy="752" rx="84" ry="19"/><ellipse cx="1130" cy="722" rx="50" ry="13"/></g></svg>`;

  function rounds(c, lv) {
    const panel = n => { const p = G.el('div', 'K3-panel SO-p', frames(n)); return p; };
    // đếm bằng tiếng Anh các sao sau mười, sao nào sáng thì đọc số đó
    const countOn = async (p, n) => { await c.say(P.ten); if (n > 10) await c.say(P.rest); for (let i = 11; i <= n; i++) { const s = p.querySelector('.s' + (i - 1)); s.classList.add('on'); await c.say(EN(W[i])); s.classList.remove('on'); } };
    const near = (n, k) => some(range(11, 20).filter(x => x !== n && (lv === 1 ? Math.abs(x - n) > 2 : Math.abs(x - n) <= 3)), k);
    const optN = (n, k) => [n, ...near(n, k)].map(x => ({ x, ok: x === n, cls: 'num', html: x }));
    const hearQ = n => () => {
      const bot = G.el('div', 'SO-ship', pic(ship));
      return c.choice({
        key: 'nghe-' + n, label: `Nghe: ${W[n]}`, scene: bot, options: optN(n, lv === 1 ? 1 : 2),
        ask: () => c.say([P.hear, EN(W[n])]),
        explain: async o => { await c.say([P.chose, EN(W[o.x]), P.need, EN(W[n])]); const p = panel(n); bot.replaceWith(p); await c.nap(300); await countOn(p, n); },
        brief: () => c.say([EN(W[n]), mean(n)]), after: () => c.say([EN(W[n]), mean(n)]),
      });
    };
    const countQ = n => () => {
      const p = panel(n);
      return c.choice({
        key: 'dem-' + n, label: `Đếm ${n} ngôi sao bằng tiếng Anh`, scene: p, options: optN(n, lv === 1 ? 1 : 2),
        ask: () => c.say([P.count, EN('How many stars?')]), explain: async o => { await c.say([P.chose, EN(W[o.x])]); await countOn(p, n); }, brief: () => countOn(p, n), after: () => c.say(EN(`There are ${W[n]} stars.`)),
      });
    };
    // nạp sao: thêm một chục hoặc từng ngôi
    const loadQ = n => () => {
      let v = 0, host, num, fr, sh;
      const draw = () => { num.textContent = v; fr.innerHTML = frames(v); };
      const set = x => { v = Math.max(0, Math.min(20, x)); draw(); };
      return c.make({
        key: 'nap-' + n, label: `Nạp ${W[n]} ngôi sao`,
        build(h, api) {
          host = h; const row = G.el('div', 'SO-race'); sh = G.el('div', 'SO-ship', pic(fire + ship)); num = G.el('div', 'K3-panel SO-num'); num.style.width = '200px'; num.style.boxSizing = 'border-box'; row.append(sh, num); row.style.gap = '40px';
          fr = G.el('div', 'K3-panel SO-p'); const ctl = G.el('div', 'SO-ctl');
          [['+10', 10], ['+1', 1], ['−1', -1]].forEach(([t, d]) => ctl.append(api.on(G.el('button', '', t), () => set(v + d)))); h.append(row, fr, ctl); draw();
        },
        ready: () => v > 0, check: () => v === n || (v < n ? 'less' : 'more'), reset: () => set(0), wrong: () => set(n > 15 ? n - 2 : n + 2),
        solve: async fast => { if (fast) return set(n); set(10); await c.say(EN('ten')); for (let i = 11; i <= n; i++) { set(i); await c.say(EN(W[i])); } },
        ask: () => c.say([P.load, EN(`${W[n][0].toUpperCase() + W[n].slice(1)} stars, please.`)]),
        explain: async r => { await c.say([P[r], P.need, EN(W[n]), mean(n)]); }, brief: r => c.say(P[r]),
        after: async () => { G.sfx('pop'); sh.classList.add('go'); await c.say(EN(`There are ${W[n]} stars.`)); },
      });
    };
    const seqQ = (a, len, back) => () => {
      const L = range(a, a + len - 1); if (back) L.reverse();
      const need = async (pos, api) => { api.slots[pos].classList.add('lit'); await c.say([P.turn, EN(W[L[pos]])]); api.slots[pos].classList.remove('lit'); };
      return c.order({
        key: `${back ? 'lui' : 'day'}-${a}`, label: `Xếp ${L.join(', ')} theo tiếng Anh`, slots: L.map(() => ''), slotSize: [140, 120], items: L.map((x, pos) => ({ x, pos, cls: 'o', html: x })),
        ask: () => c.say(back ? P.down : P.up), explain: async (o, pos, api) => { await c.say([P.chose, EN(W[o.x])]); await need(pos, api); }, brief: (o, pos, api) => need(pos, api), placed: o => c.say(EN(W[o.x])),
      });
    };
    const nextQ = n => () => {
      const s = G.el('div', 'K3-panel SO-num', `${n} <small>➜ ?</small>`);
      return c.choice({
        key: 'sau-' + n, label: `Số ngay sau ${n} (tiếng Anh)`, scene: s, options: [n + 1, n - 1, n + 2 > 20 ? n - 2 : n + 2].map(x => ({ x, ok: x === n + 1, cls: 'num', html: x })),
        ask: () => c.say([P.next, EN(W[n])]), explain: async o => c.say([P.chose, EN(W[o.x]), P.step, EN(W[n]), EN(W[n + 1])]), brief: () => c.say([EN(W[n]), EN(W[n + 1])]), after: () => c.say([EN(W[n]), EN(W[n + 1])]),
      });
    };
    // cuộc đua: bạn gần cờ nhất là first
    const raceQ = (i, k) => () => {
      const who = some(PETS, k), box = G.el('div', 'K3-panel SO-lane'), row = G.el('div', 'SO-race'); box.append(row);
      const T = who.map((w, j) => { const el = G.el('button', '', PET[w]); el.setAttribute('aria-label', w); return { el, w, j, ok: j === i }; });
      const place = () => { row.replaceChildren(...T.slice().reverse().map(t => t.el), G.el('span', '', flag)); };
      place();
      const show = async j => { for (let x = 0; x <= j; x++) await c.lit(T[x].el, EN(ORD[x])); };
      return c.tap({
        key: `dua-${ORD[i]}-${k}`, label: `Cuộc đua: ${whoIs(i)}`, scene: box, targets: T,
        ask: () => c.say([P.race, EN(whoIs(i))]), explain: async t => { await c.say([`${P.isAt} ${OVI[t.j]}.`, P.flag]); await show(i); await c.say(EN(whoIs(i))); }, brief: () => show(i),
        found: async t => { t.el.classList.add('run'); await c.say(EN(isO(t.w, i))); },
      });
    };
    const podium = k => () => {
      const who = some(PETS, k), tell = lv === 3 ? G.shuffle(range(0, k - 1)) : range(0, k - 1);
      const say = async () => { for (const j of tell) await c.say(EN(isO(who[j], j))); };
      return c.order({
        key: `buc-${k}`, label: `Xếp ${k} bạn theo first, second, third`, slots: range(1, k).map(String), slotSize: [138, 138], items: who.map((w, pos) => ({ w, pos, cls: 'pet', html: card(PET[w]) })),
        ask: async () => { await c.say(P.stand); await say(); },
        explain: async (o, pos, api) => { await c.say([P.chose, EN(o.w), EN(isO(o.w, o.pos))]); api.slots[pos].classList.add('lit'); await c.say([P.turn, EN(ORD[pos])]); api.slots[pos].classList.remove('lit'); },
        brief: (o, pos) => c.say(EN(isO(who[pos], pos))), placed: (o, pos) => c.say(EN(isO(o.w, pos))),
      });
    };
    const t = some(range(13, 19), 4);
    if (lv === 1) return [hearQ(t[0]), raceQ(0, 3), countQ(t[1]), loadQ(some([11, 12, 13], 1)[0]), raceQ(some([1, 2], 1)[0], 3)];
    if (lv === 2) return [hearQ(t[0]), loadQ(t[1]), raceQ(some([1, 2], 1)[0], 4), seqQ(some([13, 14, 15], 1)[0], 4), countQ(some([t[2], 20], 1)[0]), podium(3)];
    return [seqQ(some([15, 16, 17], 1)[0], 4, true), nextQ(t[0]), podium(4), loadQ(t[1]), raceQ(some([3, 4], 1)[0], 5), hearQ(t[2])];
  }

  G.Q.add({
    id: 'so20', fresh: true, area: 'en', skill: 'en.so', trains: ['en.tu', 'en.vitri', 'so.chuc'],
    title: 'Phi Thuyền Đếm Số', icon: '🚀', who: '👩‍🚀',
    story: h => `${h} ơi, phi thuyền chỉ nghe được số tiếng Anh thôi!`,
    goals: ['Mình nghe số tiếng Anh qua mười nhé.', 'Mình đếm tới hai mươi bằng tiếng Anh nhé.', 'Thử thách khó đây! Mình đếm lùi và xếp thứ tự nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P).filter(x => x !== P.isAt), ...OVI.map(o => `${P.isAt} ${o}.`), ...range(11, 20).map(mean), ...[...range(10, 20).map(n => W[n]), ...range(11, 20).flatMap(n => [`There are ${W[n]} stars.`, `${W[n][0].toUpperCase() + W[n].slice(1)} stars, please.`]), 'How many stars?', ...ORD, ...ORD.map((_, i) => whoIs(i)), ...PETS, ...PETS.flatMap(a => ORD.map((_, i) => isO(a, i)))].map(EN)],
  });
})();


// ===== Nhiệm vụ "Ảo Thuật Gia Số Không" (sokhong): vẫy đũa bớt dần tới khi không còn gì, đĩa trống là số không, thêm hay bớt số không thì vẫn thế, trừ hết, chỗ của số không trên tia số =====
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), uniq = a => [...new Set(a)];
  G.learn.SKILLS['so.khong'] = 'Số không: không có gì';
  const A = [3, 4, 5, 6], FRUIT = ['🍎', '🍊', '🍋', '🍓', '🍑'], st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- câu đọc
  const P = {
    wave: 'Con vẫy đũa để trái cây biến mất nhé.', till: 'Vẫy tới khi không còn quả nào.', still: 'Trên đĩa vẫn còn quả.', gone: 'Không còn quả nào. Đó là số không.',
    zero: 'Số không nghĩa là không có quả nào.', plate: 'Đĩa nào là số không?', empty: 'Đĩa này không có quả nào.', left: 'Còn lại mấy quả?', look: 'Con nhìn đĩa nhé.',
    sort: 'Con đưa mỗi đĩa về đúng số quả nhé.',
    addWhy: 'Con biết vì mình chẳng thêm quả nào.', subWhy: 'Con biết vì mình chẳng bớt quả nào.', allWhy: 'Con biết vì lấy hết thì chẳng còn gì.', addW: 'Thêm số không là chẳng thêm quả nào.', subW: 'Bớt số không là chẳng bớt quả nào.', allW: 'Mình đã lấy hết sạch rồi.',
    take: 'Con chạm từng quả để cất vào mũ.', zeroLeft: 'Làm sao để trên đĩa còn số không?',
    line: 'Số không đứng ở đâu trên tia số?', before: 'Số không đứng ngay trước số một.', lineWhy: 'Con biết vì không có gì thì ít hơn một.', small: 'Trong các số này, số nào bé nhất?', least: 'Số không bé nhất ở đây.',
    fix: 'Con chỉnh số quả ở đĩa bên phải nhé.', extra: 'Đĩa bên phải còn quả, nên tổng nhiều hơn.', emptyR: 'Đĩa bên phải phải trống.',
    bug: 'Quái viết ba phép tính. Phép nào bị sai?', fine: 'Phép này đúng rồi.', bugFix: 'Mình sửa lại cho đúng nhé.',
    tray: 'Khay nào có đúng số quả này?', oneOnly: 'Khay này chỉ có một quả.', noTray: 'Khay này không có quả nào.', ten: 'Số không đứng sau số một thì thành mười.', alone: 'Số không đứng một mình là không có gì.',
    two: 'Phép đó phải có số không. Có hai phép nhé.', noZero: 'Phép này thiếu số không.', swap: 'Số không đứng trước hay sau thì tổng vẫn thế.',
    order: 'Con xếp ba số từ bé đến lớn nhé.', big: 'Số mười lớn nhất ở đây.', tiny: 'Phép nào ra số bé nhất?', tinyA: 'Lấy hết thì ra số không, bé nhất.',
    end: 'Úm ba la! Con hiểu số không rồi đó!',
  };
  const have = n => `Có ${N[n]} quả.`, takes = n => `Lấy đi ${N[n]} quả.`, dish = n => n ? `Đĩa này có ${N[n]} quả.` : P.empty, remain = n => n ? `Trên đĩa còn ${N[n]} quả.` : P.gone;
  const addQ = a => `${cap(N[a])} cộng số không bằng mấy?`, addA = a => `${cap(N[a])} cộng số không bằng ${N[a]}.`, subQ = a => `${cap(N[a])} trừ số không bằng mấy?`, subA = a => `${cap(N[a])} trừ số không bằng ${N[a]}.`;
  const allQ = a => `${cap(N[a])} trừ ${N[a]} bằng mấy?`, allA = a => `${cap(N[a])} trừ ${N[a]} bằng số không.`, keepQ = a => `${cap(N[a])} cộng mấy thì vẫn bằng ${N[a]}?`, bigger = n => `Số ${N[n]} lớn hơn số không.`, spot = n => `Chỗ này là của số ${N[n]}.`, find = t => `Con tìm phép tính bằng ${N[t]} nhé.`, gives = n => `Phép này ra số ${N[n]}.`;

  // ---------- hình
  const spots = n => n <= 3 ? Array.from({ length: n }, (_, i) => [100 + (i - (n - 1) / 2) * 48, 60]) : Array.from({ length: n }, (_, i) => { const r = i < Math.ceil(n / 2) ? 0 : 1, m = r ? Math.floor(n / 2) : Math.ceil(n / 2), j = r ? i - Math.ceil(n / 2) : i; return [100 + (j - (m - 1) / 2) * 48, r ? 80 : 38]; });
  // đĩa có n quả, quả xếp thành hàng
  const plate = (n, f) => `<svg viewBox="0 0 200 120"><ellipse cx="100" cy="66" rx="94" ry="50" fill="#fff" ${st}/><ellipse cx="100" cy="62" rx="70" ry="34" fill="#eaf4ff" stroke="#b7cfe8" stroke-width="3"/>${spots(n).map(([x, y]) => `<text class="SK-f" x="${x}" y="${y}" font-size="34" text-anchor="middle" dominant-baseline="central">${f}</text>`).join('')}</svg>`;
  const tray = (n, f) => `<svg viewBox="0 0 200 90">${Array.from({ length: 10 }, (_, i) => { const x = 5 + (i % 5) * 38, y = 6 + (i > 4 ? 39 : 0); return `<rect x="${x}" y="${y}" width="38" height="39" fill="#fff" stroke="${K}" stroke-width="3"/>${i < n ? `<text x="${x + 19}" y="${y + 20}" font-size="27" text-anchor="middle" dominant-baseline="central">${f}</text>` : ''}`; }).join('')}</svg>`;
  const pic = h => `<div class="K3-p">${h}</div>`;
  const HAT = `<path d="M22 20H98L90 84H30Z" fill="#3a2a66" ${st}/><path d="M29 66H92L90 82H30Z" fill="#e2403a" ${st}/><ellipse cx="60" cy="86" rx="56" ry="11" fill="#3a2a66" ${st}/><ellipse cx="60" cy="20" rx="38" ry="8" fill="#5a4599" ${st}/>`;
  // ba cột thấp dần tới cao, cột thấp nhất đang sáng
  const STAIR = `<svg viewBox="0 0 200 130" width="300" height="195"><path d="M14 122H186" ${st}/><rect x="26" y="96" width="38" height="26" rx="5" fill="#ffd23f" ${st}/><rect x="81" y="62" width="38" height="60" rx="5" fill="#e5dcf5" ${st}/><rect x="136" y="26" width="38" height="96" rx="5" fill="#e5dcf5" ${st}/><path d="M45 48V82M34 71L45 84L56 71" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // thỏ ảo thuật gia, tay cầm đũa
  const mage = () => `<svg class="SK-m" viewBox="0 0 200 260"><path d="M44 250Q30 170 78 150H122Q170 170 156 250Z" fill="#7a4fd0" ${st}/><path d="M78 250Q74 190 100 160Q126 190 122 250Z" fill="#fff" ${st}/>${[-1, 1].map(d => `<g transform="translate(${100 + d * 42} 88) rotate(${d * 20})"><ellipse cx="0" cy="-46" rx="17" ry="50" fill="#fff" ${st}/><ellipse cx="0" cy="-44" rx="8" ry="34" fill="#ffb9cb"/></g>`).join('')}<ellipse cx="100" cy="112" rx="54" ry="46" fill="#fff" ${st}/><g transform="translate(64 18) scale(.6)">${HAT}</g><circle cx="80" cy="108" r="7" fill="${K}"/><circle cx="120" cy="108" r="7" fill="${K}"/><circle cx="66" cy="126" r="9" fill="#ffb9cb"/><circle cx="134" cy="126" r="9" fill="#ffb9cb"/><path d="M94 122H106L100 129Z" fill="#ff8fab" ${st}/><path d="M88 136Q100 146 112 136" fill="none" ${st}/><path d="M82 160L100 170L118 160V182L100 172L82 182Z" fill="#e2403a" ${st}/><g class="SK-w"><path d="M150 196L186 130" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M182 137L186 130" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M188 104l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd23f" stroke="${K}" stroke-width="3" transform="translate(-4 4)"/><circle cx="150" cy="198" r="14" fill="#fff" ${st}/></g></svg>`;

  const CSS = `
.q_sokhong3 .K3-card.pic{width:236px;height:190px}.q_sokhong3 .K3-card.pic .K3-p{width:206px;height:150px}
.q_sokhong3 .K3-card.SK-eq{height:124px;min-width:236px;font-size:54px}
.q_sokhong3 .K3-card.Q-bin{font-size:92px}.q_sokhong3 .Q-item .K3-p{width:220px;height:140px}
.SK{display:flex;align-items:center;gap:26px}.SK-m{width:190px;height:248px;flex:none;overflow:visible}
.SK-w{transform-origin:150px 198px;transform-box:view-box}.SK-w.go{animation:SK-wave .5s}
@keyframes SK-wave{30%{transform:rotate(-38deg)}65%{transform:rotate(26deg)}}
.SK-b{display:flex;flex-direction:column;align-items:center;gap:8px}
.SK-pl{width:380px;height:228px}.SK-pl svg,.SK-d svg{width:100%;height:100%;overflow:visible}.SK-d{width:250px;height:150px}
.SK-f{transform-box:fill-box;transform-origin:center;transition:transform .4s,opacity .4s}.SK-f.off{opacity:0;transform:translateY(-34px) scale(.2) rotate(90deg)}
.SK-e{min-height:88px;padding:2px 30px;background:#fffaf0;border:6px solid ${K};border-radius:28px;font-size:66px;font-weight:900;line-height:84px;color:${K};display:flex;align-items:center;gap:16px;white-space:nowrap}
.SK-e i{font-style:normal;background:#ffe680;border-radius:16px;min-width:64px;text-align:center;line-height:72px}
.SK-r{display:flex;align-items:center;gap:14px;font-size:64px;font-weight:900;color:${K}}
.SK-btn{width:96px;height:88px;border-radius:26px;border:5px solid ${K};background:#ffe680;box-shadow:0 6px 0 ${K};font-size:52px;font-weight:900;color:${K};padding:0}
.SK-btn.wd{width:190px;background:#d9c2ff}
.SK-tk{position:relative;width:400px;height:236px}.SK-tk>svg{position:absolute;inset:0;width:100%;height:100%}
.SK-t{position:absolute;width:88px;height:88px;border:0;background:none;padding:0;font-size:66px;line-height:88px;transition:transform .45s,opacity .45s}.SK-t.off{opacity:0;transform:translate(120px,-120px) scale(.2)}
.SK-ln{display:flex;position:relative;padding-top:16px}.SK-ln:before{content:'';position:absolute;left:20px;right:-20px;top:46px;height:8px;border-radius:4px;background:${K}}
.SK-c{width:106px;display:flex;flex-direction:column;align-items:center;gap:14px;position:relative}.SK-c:before{content:'';width:10px;height:62px;border-radius:5px;background:${K}}
.SK-c b,.SK-c button{width:88px;height:88px;box-sizing:border-box;border-radius:24px;border:5px solid ${K};background:#fffaf0;font-size:56px;line-height:76px;text-align:center;font-weight:900;color:${K};padding:0}.SK-c button{border-style:dashed;background:#ffe680}
.SK-g{display:grid;grid-template-columns:repeat(2,270px);gap:22px 30px}.SK-g button{height:112px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};font-size:58px;font-weight:900;color:${K}}
.q_sokhong3 .K3-slot i{font-size:84px;font-weight:900}
.SK-j{display:flex;gap:70px}.SK-j b{font-size:150px;line-height:190px;width:130px;text-align:center;background:#fffaf0;border:6px solid ${K};border-radius:30px;color:${K};transition:transform .6s}.SK-j.on b:first-child{transform:translateX(38px)}.SK-j.on b:last-child{transform:translateX(-38px)}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#5b3f9e"/><path d="M640 -60L200 700H1080Z" fill="#7a5cc4" opacity=".6"/><g fill="#ffe680">${[[300, 130], [420, 70], [860, 60], [1000, 150], [250, 330], [1060, 380]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g><path d="M0 0H190Q170 300 90 640H0Z M1280 0H1110Q1130 300 1200 640H1280Z" fill="#c93a52" stroke="${K}" stroke-width="5"/><path d="M60 0Q60 320 30 640M125 0Q115 320 62 640M1220 0Q1220 320 1250 640M1160 0Q1170 320 1222 640" fill="none" stroke="#9c2840" stroke-width="7"/><path d="M0 620H1280V800H0Z" fill="#c98a5a"/><path d="M0 620H1280M0 690H1280M0 750H1280" stroke="#9c6237" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    let last = ''; const fr = () => (last = one(FRUIT.filter(f => f !== last)));
    const wand = root => { const w = root.querySelector('.SK-w'); if (w) c.retrigger(w, 'go'); };
    const stage = (...els) => { const s = G.el('div', 'SK', mage()), b = G.el('div', 'SK-b'); b.append(...els); s.append(b); return s; };
    const eqn = h => G.el('div', 'SK-e', h);
    const hide = (pl, k) => { const f = [...pl.querySelectorAll('.SK-f')]; f.forEach((e, i) => e.classList.toggle('off', i >= f.length - k)); };
    const nums = (ok, bads) => uniq([ok, ...bads]).slice(0, 3).map(x => ({ x, ok: x === ok, cls: 'num', html: String(x) }));

    // vẫy đũa, mỗi lần vẫy mất một quả
    const vay = a => () => {
      let n = a, sc, e; const pl = G.el('div', 'SK-pl', plate(a, fr())), show = () => { hide(pl, a - n); e.textContent = n; };
      return c.make({
        key: `vay-${a}`, label: `Bớt dần từ ${a} tới 0`,
        build(host, api) { e = eqn(a); const w = G.el('button', 'SK-btn wd', '🪄'), r = G.el('div', 'SK-r'); w.setAttribute('aria-label', 'Vẫy đũa'); r.append(w, e); sc = stage(pl, r); host.append(sc); api.on(w, () => { if (n) { n--; wand(sc); show(); } }); },
        check: () => n === 0 || 'con', reset() { n = a; show(); }, wrong() { n = 1; show(); }, async solve(fast) { while (n) { n--; show(); if (!fast) { wand(sc); G.sfx('pop'); await c.nap(650); } } },
        ask: () => c.say([P.wave, P.till]), explain: () => c.say([P.still, P.till]), brief: () => c.say(P.still), after: () => c.lit(e, P.gone),
      });
    };
    const chonDia = ([a, b]) => () => {
      const f = fr();
      return c.choice({ key: `dia-${Math.min(a, b)}-${Math.max(a, b)}`, label: 'Đĩa nào là số 0', scene: stage(G.el('div', 'SK-e', '<span style="font-size:150px;line-height:180px">0</span>')), options: [0, a, b].map(n => ({ n, ok: !n, cls: 'pic', html: pic(plate(n, f)) })), ask: () => c.say([P.zero, P.plate]), explain: o => c.say([dish(o.n), P.zero]), brief: o => c.say(dish(o.n)), after: () => c.say(P.empty) });
    };
    // có a quả, lấy đi k quả
    const conLai = ([a, k]) => () => {
      const pl = G.el('div', 'SK-pl', plate(a, fr())), sc = stage(pl), d = a - k;
      return c.choice({
        key: `con-${a}-${k}`, label: `Có ${a}, lấy đi ${k}`, scene: sc, options: nums(d, [0, 1, a]),
        ask: async () => { hide(pl, 0); await c.say(have(a)); wand(sc); hide(pl, k); G.sfx('pop'); await c.say([takes(k), P.left]); },
        explain: () => c.say([P.look, remain(d)]), brief: () => c.say(remain(d)), after: () => c.say(remain(d)),
      });
    };
    const xepDia = x => () => c.sort({ key: `xep-${x}`, label: 'Xếp đĩa về số 0, 1, 2', bins: [0, 1, 2].map(n => ({ id: n, html: `<b>${n}</b>` })), items: [[0, 0], [0, 1], [1, 2], [2, 3], [x, 4]].map(([n, f]) => ({ n, bin: n, html: pic(plate(n, FRUIT[f])) })), ask: () => c.say(P.sort), explain: i => c.say(dish(i.n)), after: () => c.say(P.zero) });

    // cộng số không, trừ số không, trừ hết
    const tinh = (kind, a) => () => {
      const T = { cong: [`${a} + 0`, a, [0, a + 1], addQ, addA, P.addW, P.addWhy], bot: [`${a} − 0`, a, [0, a - 1], subQ, subA, P.subW, P.subWhy], het: [`${a} − ${a}`, 0, [a, 1], allQ, allA, P.allW, P.allWhy] }[kind], f = fr(), e = eqn(`${T[0]} = <i>?</i>`);
      let pic1, sc; if (kind === 'cong') { pic1 = G.el('div', 'SK-r', `<div class="SK-d">${plate(a, f)}</div>+<div class="SK-d">${plate(0, f)}</div>`); sc = G.el('div', 'SK-b'); sc.append(pic1, e); sc.style.gap = '26px'; } else { pic1 = G.el('div', 'SK-pl', plate(a, f)); sc = stage(pic1, e); }
      const act = async () => { if (kind === 'het') { hide(pic1, 0); await c.nap(400); hide(pic1, a); } wand(sc); G.sfx('pop'); await c.nap(400); };
      return c.choice({ key: `${kind}-${a}`, label: T[0], scene: sc, options: nums(T[1], T[2]), ask: async () => { await c.say(T[3](a)); }, explain: async () => { await act(); await c.say(T[5]); }, brief: () => c.say(T[4](a)), after: async () => { await act(); e.querySelector('i').textContent = T[1]; await c.say([T[4](a), T[6]]); } });
    };
    // chạm từng quả cất vào mũ cho tới khi còn số không
    const cat = a => () => {
      let k = 0, F, e; const show = () => { F.forEach(b => { b.classList.toggle('off', !!b._off); b.style.pointerEvents = b._off ? 'none' : ''; }); k = F.filter(b => b._off).length; e.innerHTML = `${a} − <i>?</i> = 0`; };
      return c.make({
        key: `cat-${a}`, label: `${a} − mấy = 0`,
        build(host, api) { const f = fr(), tk = G.el('div', 'SK-tk', plate(0, f)); e = eqn(''); F = spots(a).map(([x, y]) => { const b = G.el('button', 'SK-t', f); b.setAttribute('aria-label', 'Quả'); b.style.left = 200 + (x - 100) * 2.2 - 44 + 'px'; b.style.top = (a > 3 ? (y > 60 ? 116 : 24) : 72) + 'px'; tk.append(b); return api.on(b, () => { if (!b._off) { b._off = true; show(); } }); }); const h = G.el('div', '', `<svg viewBox="0 0 120 100" width="180" height="150">${HAT}</svg>`), w = G.el('div', 'SK'), box = G.el('div', 'SK-b'); w.append(tk, h); box.append(w, e); host.append(box); show(); },
        check: () => k === a || 'con', reset() { F.forEach(b => { b._off = false; }); show(); }, wrong() { F.forEach((b, i) => { b._off = i > 0; }); show(); }, async solve(fast) { for (const b of F) if (!b._off) { b._off = true; show(); if (!fast) { G.sfx('pop'); await c.nap(450); } } },
        ask: () => c.say([P.zeroLeft, P.take]), explain: () => c.say([P.still, P.zero]), brief: () => c.say(P.still), after: () => { e.querySelector('i').textContent = a; return c.lit(e, [allA(a), P.allWhy]); },
      });
    };
    const tia = m => () => {
      const w = G.el('div', 'SK-ln'), T = [], cells = []; for (let i = 0; i < 7; i++) { const q = i === 0 || i === m || i === 6, d = G.el('div', 'SK-c'), b = G.el(q ? 'button' : 'b', '', q ? '?' : String(i)); d.append(b); w.append(d); if (q) { T.push({ el: b, n: i, ok: !i }); cells.push([b, i]); } }
      return c.tap({ key: `tia-${m}`, label: 'Chỗ của số 0 trên tia số', scene: w, targets: T, ask: () => c.say(P.line), explain: t => c.say([spot(t.n), P.before]), brief: t => c.say(spot(t.n)), found: () => { cells[0][0].textContent = '0'; }, after: async () => { cells.forEach(([b, i]) => { b.textContent = i; }); await c.say([P.before, P.lineWhy]); } });
    };
    const be = ([a, b]) => () => c.choice({ key: `be-${Math.min(a, b)}-${Math.max(a, b)}`, label: `Bé nhất: 0, ${a}, ${b}`, scene: stage(G.el('div', 'SK-e', STAIR)), options: nums(0, [a, b]), ask: () => c.say(P.small), explain: o => c.say(bigger(o.x)), after: () => c.say(P.least) });

    // a cộng mấy vẫn bằng a: chỉnh đĩa bên phải
    const van = a => () => {
      const s = one([2, 3]), f = fr(); let n = s, R, e; const show = () => { R.innerHTML = plate(n, f); e.innerHTML = `${a} + <i>?</i> = ${a}`; };
      return c.make({
        key: `van-${a}`, label: `${a} + mấy = ${a}`,
        build(host, api) { R = G.el('div', 'SK-d'); e = eqn(''); const r = G.el('div', 'SK-r', `<div class="SK-d">${plate(a, f)}</div>+`), g = G.el('div', 'SK-r'), box = G.el('div', 'SK-b'), m = G.el('button', 'SK-btn', '−'), p = G.el('button', 'SK-btn', '+'); m.setAttribute('aria-label', 'Bớt một quả'); p.setAttribute('aria-label', 'Thêm một quả'); r.append(R); g.append(m, e, p); box.style.gap = '26px'; box.append(r, g); host.append(box); api.on(m, () => { if (n) { n--; show(); } }); api.on(p, () => { if (n < 5) { n++; show(); } }); show(); },
        check: () => n === 0 || 'du', reset() { n = s; show(); }, wrong() { n = 1; show(); }, async solve(fast) { while (n) { n--; show(); if (!fast) { G.sfx('pop'); await c.nap(550); } } },
        ask: () => c.say([keepQ(a), P.fix]), explain: () => c.lit(R, P.extra), brief: () => c.say(P.emptyR), after: () => { e.querySelector('i').textContent = 0; return c.lit(e, [addA(a), P.addWhy]); },
      });
    };
    const sai = ([a, w]) => () => {
      const F = [[`${a} + 0 = `, a, 0, addA, P.addWhy], [`${a} − 0 = `, a, 0, subA, P.subWhy], [`${a} − ${a} = `, 0, a, allA, P.allWhy]];
      return c.choice({ key: `sai-${a}-${w}`, label: `Tìm phép sai: ${F[w][0]}${F[w][2]}`, options: F.map((x, i) => ({ x, ok: i === w, cls: 'SK-eq', html: x[0] + (i === w ? x[2] : x[1]) })), ask: () => c.say(P.bug), explain: o => c.say([o.x[3](a), P.fine]), brief: () => c.say(F[w][3](a)), after: async el => { await c.say(P.bugFix); el.textContent = F[w][0] + F[w][1]; G.sfx('pop'); await c.say([F[w][3](a), F[w][4]]); } });
    };
    const muoi = () => { const j = G.el('div', 'SK-j', '<b>1</b><b>0</b>'), f = fr(); return c.choice({ key: 'muoi', label: 'Số 10 là mấy quả', scene: j, options: [10, 1, 0].map(n => ({ n, ok: n === 10, cls: 'pic', html: pic(tray(n, f)) })), ask: async () => { j.classList.add('on'); await c.nap(600); await c.say(P.tray); }, explain: o => c.say([o.n ? P.oneOnly : P.noTray, P.ten]), brief: () => c.say(P.ten), after: () => c.say([P.ten, P.alone]) }); };
    const ghep = t => () => {
      const g = G.el('div', 'SK-g'), T = [[`${t} + 0`, 1], [`0 + ${t}`, 1], [`${t - 1} + 1`, 0, P.noZero], [`2 + ${t - 2}`, 0, P.noZero], [`${t - 1} + 0`, 0, addA(t - 1)], [`${t} − ${t}`, 0, allA(t)]].map(([h, ok, w]) => ({ el: G.el('button', '', h), ok: !!ok, w })), mix = () => G.shuffle([...T]).forEach(x => g.append(x.el)); mix();
      return c.tap({ key: `ghep-${t}`, label: `Tổng ${t} có số 0`, scene: g, targets: T, reshuffle: mix, ask: () => c.say([find(t), P.two]), explain: x => c.say(x.w), after: () => c.say([addA(t), P.swap]) });
    };
    const thuTu = m => () => c.order({ key: `thutu-${m}`, label: `Xếp 0, ${m}, 10`, slots: ['', '', ''], slotSize: [180, 150], items: G.shuffle([0, m, 10]).map(n => ({ html: String(n), cls: 'num', pos: n === 0 ? 0 : n === 10 ? 2 : 1 })), ask: () => c.say(P.order), explain: (i, pos) => c.say(pos ? P.big : P.least), after: () => c.say([P.alone, P.ten]) });
    const nho = a => () => c.choice({ key: `nho-${a}`, label: `Bé nhất: ${a} − ${a}, ${a} − 0, 1 + 0`, scene: stage(G.el('div', 'SK-e', STAIR)), options: [[`${a} − ${a}`, 0], [`${a} − 0`, a], ['1 + 0', 1]].map(([h, v]) => ({ v, ok: !v, cls: 'SK-eq', html: h })), ask: () => c.say(P.tiny), explain: o => c.say([gives(o.v), bigger(o.v)]), brief: o => c.say(gives(o.v)), after: () => c.say([allA(a), P.tinyA]) });

    if (lv === 1) { const h = one([2, 3, 4]), k = one([2, 3, 4].filter(x => x !== h)); return [vay(one([3, 4])), chonDia(any([1, 2, 3, 4], 2)), conLai([h, h]), xepDia(one([1, 2])), conLai(one([[k, k - 1], [k, k]]))]; }
    if (lv === 2) { const s = G.shuffle([...A]); return [tinh('cong', s[0]), cat(s[1]), tia(one([2, 3, 4])), tinh('bot', s[2]), tinh('het', s[3]), be(any([1, 2, 3, 4, 5, 6], 2))]; }
    const s = G.shuffle([...A]); return [van(s[0]), sai([s[1], one([0, 1, 2])]), muoi, ghep(one([4, 5, 6])), thuTu(one([1, 2, 5, 8])), nho(s[2])];
  }

  G.Q.add({
    id: 'sokhong', fresh: true, area: 'so', skill: 'so.khong', trains: ['toan.cong', 'toan.tru', 'so.tia'],
    title: 'Ảo Thuật Gia Số Không', icon: '🎩', who: '🐰',
    story: h => `${h} ơi, thỏ ảo thuật cần con phụ diễn!`,
    goals: ['Mình làm trái cây biến mất nhé.', 'Mình cộng và trừ với số không nhé.', 'Thử thách khó đây! Mình giải bí mật của số không nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => uniq([...Object.values(P), ...[2, 3, 4].map(have), ...[1, 2, 3, 4].flatMap(n => [takes(n), dish(n)]), remain(1), ...A.flatMap(a => [addQ(a), addA(a), subQ(a), subA(a), allQ(a), allA(a), keepQ(a)]), ...[1, 2, 3, 4, 5, 6].map(bigger), ...[2, 3, 4, 6].map(spot), ...[4, 5, 6].map(find), ...[1, ...A].map(gives)]),
  });
})();

