// ===== Trò của Bean: truyện Ba con gấu (kể bằng lời riêng), học to, vừa, nhỏ =====
(function () {
  const { EN, game, meadow, svg, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_bacco': 'To, vừa, nhỏ' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const line = (d, w, c = K) => p(d, 'none', S.replace('"3"', `"${w}"`).replace(K, c));

  // ---------- nhân vật, khung 100x100, chân chạm y = 94
  const FUR = { papa: ['#8c97b0', '#dfe5f0'], mama: ['#d9785f', '#ffd9c4'], baby: ['#ffe3a1', '#fff7dc'] };
  const face = (y, m) => m === 'sleep' ? line(`M34 ${y}q5 5 10 0M56 ${y}q5 5 10 0`, 3)
    : [-1, 1].map(s => el(50 + s * 11, y, 4.2, m === 'wow' ? 6 : 5, K, '') + el(51.3 + s * 11, y - 2, 1.6, 1.6, '#fff', '')).join('');
  const bearHead = (k, m) => { const [f, l] = FUR[k];
    return [27, 73].map(x => el(x, 18, 10, 10, f) + el(x, 19, 5, 5, l, '')).join('') + el(50, 34, 29, 24, f) + el(50, 42, 13, 10, l, '') + face(32, m)
      + el(50, 38, 4.5, 3.3, K, '') + (m === 'wow' ? el(50, 48, 3.5, 3.8, '#b8324a') : m === 'joy' ? p('M42 44q8 10 16 0z', '#ff7f8f') : p('M44 45q6 5 12 0'))
      + el(28, 41, 4, 2.8, '#ff9fb2', '') + el(72, 41, 4, 2.8, '#ff9fb2', '')
      + (k === 'papa' ? p('M33 14L36-5h28l3 19z', '#e8473f') + p('M35 5h30l2 9H33z', '#ffd23f') + p('M22 14q28-6 56 0q2 6-4 6q-24-5-48 0q-6 0-4-6z', '#e8473f') : ''); };
  const wear = k => k === 'mama' ? p('M27 54q23 11 46 0l2 9q-25 11-50 0z', '#a45bdc') + p('M58 62l14-2l4 20l-13 2z', '#a45bdc') + line('M61 74l13-2', 2.5, '#ffe27a')
    : k === 'baby' ? p('M34 56q16 8 32 0q6 24-16 25q-22-1-16-25z', '#5fcf8e') + p('M50 75q-9-6-6-10q3-3 6 1q3-4 6-1q3 4-6 10z', '#fff', '') : '';
  const arms = (c, m) => m === 'joy' ? p('M28 64Q8 58 6 42q6-8 13-1q4 12 16 14zM72 64q20-6 22-22q-6-8-13-1q-4 12-16 14z', c) : p('M30 58Q12 64 13 80q6 7 12 0q0-8 10-10zM70 58q18 6 17 22q-6 7-12 0q0-8-10-10z', c);
  const bear = (k, m = '') => { const [f, l] = FUR[k]; return el(38, 89, 11, 6, f) + el(62, 89, 11, 6, f) + el(50, 71, 23, 20, f) + el(50, 74, 14, 13, l, '') + arms(f, m) + wear(k) + bearHead(k, m); };
  const HAIR = '#ffcb3d', SKIN = '#ffd9b0', bow = (x, y) => p(`M${x} ${y}l-9-6v12zM${x} ${y}l9-6v12z`, '#ff5a7a');
  const girl = (m = '') => line('M43 82v10M57 82v10', 6) + p('M36 56h28l10 28q-24 7-48 0z', '#4fb4ea') + (m === 'joy' ? line('M38 63Q14 62 6 40M62 62q12 2 16 12', 8) + line('M38 63Q14 62 6 40M62 62q12 2 16 12', 4, SKIN) : line('M37 62q-10 4-13 13M63 62q10 4 13 13', 8) + line('M37 62q-10 4-13 13M63 62q10 4 13 13', 4, SKIN))
    + p('M22 34Q18 4 50 4t28 30q8 12 0 22q-10 6-16-4H38q-6 10-16 4q-8-10 0-22z', HAIR) + el(50, 37, 22, 20, SKIN) + p('M28 34q2-20 22-20t22 20q-12-2-18-11q-10 10-26 11z', HAIR) + face(37, m) + p('M44 46q6 6 12 0', m === 'joy' ? '#ff7f8f' : 'none') + el(34, 44, 4, 2.8, '#ff9fb2', '') + el(66, 44, 4, 2.8, '#ff9fb2', '') + bow(68, 12);

  // ---------- đồ vật, đáy ở y = 94; vẽ một lần, chỉ khác cỡ
  const steam = line('M34 36q-6-7 0-13t0-13M50 34q-6-7 0-13t0-13M66 36q-6-7 0-13t0-13', 4, '#b9cfe0');
  const dish = p('M34 86h32l3 8H31z', '#2f86d6') + p('M6 52h88q-2 34-32 38H38Q8 86 6 52z', '#5bb8f5') + p('M12 66q38 13 76 0l-4 9q-34 11-68 0z', '#fff', '') + el(50, 52, 44, 11, '#e6f5ff') + el(50, 53, 36, 7.5, '#ffe9b8') + el(42, 52, 4, 2, '#ffbf5a', '') + el(58, 54, 4, 2, '#ffbf5a', '');
  const bowl = steam + dish;
  const chair = p('M20 66V20q0-14 30-14t30 14v46z', '#ff9f43') + p('M32 60V26q0-8 18-8t18 8v34z', '#ffd08a') + p('M18 72h11v22H18zM71 72h11v22H71z', '#c9702a') + p('M12 60h76q5 0 5 7t-5 8H12q-5 0-5-8t5-7z', '#ff7a5a');
  const bedBack = p('M3 94V30q0-7 7-7t7 7v64z', '#c98a4b') + p('M85 94V52q0-6 6-6t6 6v42z', '#c98a4b') + p('M14 72h74v12H14z', '#e0a868') + p('M15 62h72v11H15z', '#fff') + p('M17 62q-3-14 6-14h14q8 0 6 14z', '#eaf4ff');
  const bedTop = up => p(`M40 74q-4-${up ? 34 : 22} 10-${up ? 34 : 22}h26q12 0 11 14v${up ? 20 : 8}z`, '#8f7bff') + [[52, 60], [66, 58], [78, 64], [60, 69]].map(a => el(a[0], a[1], 2.6, 2.6, '#ffe27a', '')).join('');
  const bed = bedBack + bedTop();
  const inBed = k => bedBack + (k === 'girl' ? T('translate(29 48) rotate(-14) scale(.56) translate(-50 -34)', p('M18 40Q14 2 50 2t32 38q6 18-6 24H24q-12-6-6-24z', HAIR) + p('M34 14q-8 16-2 34M50 8q-4 20 2 38M66 14q8 16 0 34', 'none', S.replace(K, '#d99a1c')) + bow(56, 6))
    : T('translate(29 45) rotate(-14) scale(.56) translate(-50 -34)', bearHead(k, 'sleep'))) + bedTop(1);
  const OBJ = { bowl, chair, bed };

  const NAME = { papa: 'gấu bố', mama: 'gấu mẹ', baby: 'gấu con', girl: 'cô bé' }, SIZE = { papa: ['big', 'to'], mama: ['middle-sized', 'vừa'], baby: ['small', 'nhỏ'] };
  const FACT = [{ papa: 1, mama: .66, baby: .36, girl: .5 }, { papa: 1, mama: .68, baby: .4, girl: .52 }, { papa: 1, mama: .74, baby: .5, girl: .58 }];
  // hình trên thẻ: khung cố định, đứng chung một vạch đất, nét vẽ không mảnh theo cỡ
  const pic = (step, k, lv) => { const f = FACT[lv][k], person = !OBJ[step], s = person ? f * .92 : f;
    return el(50, 95, 46 * f, 4, '#e6d9bd', '') + T(`translate(50 94) scale(${s}) translate(-50 -94)`, person ? (k === 'girl' ? girl() : bear(k)) : OBJ[step]).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(w * Math.pow(1 / f, .55)).toFixed(2)}"`); };

  // khoá bước: [đáp án, câu kể, câu hỏi, câu khi đúng, nhãn thẻ ôn, lời khi đúng bằng tiếng Anh]
  const Q = {
    family: ['papa', 'Nhà gấu có ba con: bố to, mẹ vừa, con nhỏ.', 'Where is the big bear?', 'Gấu bố to ra chào con đấy.', 'Gấu nào to', 'The big bear!'],
    bowl: ['baby', 'Gấu con đói bụng, tìm cái bát nhỏ.', 'Where is the small bowl?', 'Gấu con nhỏ, ăn cháo bát nhỏ.', 'Bát nhỏ của gấu con', 'The small bowl!'],
    chair: ['papa', 'Gấu bố mỏi chân, tìm cái ghế to.', 'Where is the big chair?', 'Gấu bố to, ngồi ghế to.', 'Ghế to của gấu bố', 'The big chair!'],
    bed: ['mama', 'Gấu mẹ buồn ngủ, tìm cái giường vừa.', 'Where is the middle-sized bed?', 'Gấu mẹ nằm giường vừa, không to, không nhỏ.', 'Giường vừa của gấu mẹ', 'The middle-sized bed!'],
    sleep: ['girl', 'Gấu con đi ngủ, mà giường nhỏ có ai nằm rồi.', 'Who is in the small bed?', 'Cô bé nói: Cháu xin lỗi ạ, cháu chào cả nhà gấu ạ!', 'Ai ngủ trong giường nhỏ', 'Goodbye, three bears!'],
  };
  const THING = { bowl: ['bowl', 'Bát'], chair: ['chair', 'Ghế'], bed: ['bed', 'Giường'] };
  const wrongOf = (step, j) => step === 'sleep' ? [`Đây là ${NAME[j]}.`] : THING[step] ? [EN(`This ${THING[step][0]} is ${SIZE[j][0]}.`), `${THING[step][1]} này ${SIZE[j][1]}.`] : [EN(`This bear is ${SIZE[j][0]}.`), `Đây là ${NAME[j]}.`];

  // ---------- cảnh, khung 900x310, mặt đất y = 286
  const SC = { papa: 2.1, mama: 1.62, baby: 1.12, girl: 1.45 }, FLOOR = 286;
  const at = (x, s, inner, up = 0) => T(`translate(${x} ${FLOOR - up}) scale(${s}) translate(-50 -94)`, inner);
  const wrap = (c, s) => `<g class="${c}">${s}</g>`;
  const room = p('M8 8h884v294H8z', '#fff0d2', '') + [60, 160, 260, 360, 460, 560, 660, 760, 860].map(x => p(`M${x - 14} 8h28v236h-28z`, '#ffe6bb', '')).join('') + p('M8 240h884v62H8z', '#d9a066', '') + line('M8 240h884', 4) + line('M8 270h884', 2, '#b97f48');
  const windowPane = (x, night) => T(`translate(${x} 28)`, p('M0 0h104v92H0z', night ? '#3d4f9e' : '#a9e2ff') + (night ? el(70, 30, 15, 15, '#ffe27a', '') + el(78, 25, 13, 13, '#3d4f9e', '') + el(24, 28, 3, 3, '#fff', '') + el(34, 66, 3, 3, '#fff', '') : p('M0 92V70q26-22 52-6t52-8v36z', '#8fd873', '')) + p('M0 0h104v92H0zM52 0v92M0 46h104', 'none', S.replace('"3"', '"6"').replace(K, '#a8713f')) + p('M-3-3h110v98H-3z'));
  const tree = (x, s) => T(`translate(${x} 250) scale(${s})`, p('M-9 0v-50h18V0z', '#a8713f') + el(0, -84, 40, 46, '#5cbf5a') + el(-12, -98, 9, 7, '#8fe07f', ''));
  const wood = p('M8 8h884v294H8z', '#c8ecff', '') + p('M8 190q220-60 450-20t434-20v152H8z', '#a5df86', '') + p('M8 250q300-24 884 0v52H8z', '#7ccf62', '') + tree(50, 1.25) + tree(400, .8)
    + T('translate(652 0)', p('M10 120h200v136H10z', '#ffcf8a') + p('M-14 126L110 26l124 100z', '#ef5b4c') + p('M84 256v-64q0-26 26-26t26 26v64z', '#8a5a34') + el(126, 212, 4, 4, '#ffd23f', '') + p('M28 150h40v40H28zM152 150h40v40h-40zM48 150v40M28 170h40M172 150v40M152 170h40', '#c8ecff'));
  const POS = { family: { papa: 215, mama: 480, baby: 650 }, bowl: { papa: 220, mama: 480, baby: 700 }, chair: { papa: 220, mama: 480, baby: 700 }, bed: { papa: 190, mama: 515, baby: 770 }, sleep: { papa: 130, mama: 318, baby: 470 } };
  const spot = (x, w) => wrap('BR3-spot', el(x, FLOOR, w, 13, '#ffd23f', ''));
  function draw(step, done) {
    const pos = POS[step], ans = Q[step][0];
    const one = k => {
      const x = pos[k], s = SC[k], me = k === ans, has = me ? done : true, m = me ? (done ? 'joy' : '') : (step === 'sleep' ? (done ? 'joy' : 'wow') : ''), cls = me ? (done ? 'BR3-hop' : 'BR3-want') : done && step === 'sleep' ? 'BR3-hop' : '';
      if (step === 'family') return has ? wrap(cls, at(x, s, bear(k, m))) : '';
      if (step === 'bowl') return wrap(cls, at(x, s, bear(k, m === 'joy' ? 'joy' : '') + (has ? T('translate(50 97) scale(.56) translate(-50 -94)', dish) : '')));
      if (step === 'chair') return has ? wrap(cls, at(x, s * 1.16, chair) + at(x, s * .92, bear(k, m), s * 25)) : wrap(cls, at(x, s, bear(k, m)));
      if (step === 'bed') return k === 'baby' ? at(x, s, bear(k)) : has ? wrap(done && me ? 'BR3-pop' : '', at(x, s * 1.38, inBed(k))) : wrap(cls, at(x, s, bear(k, m)));
      return wrap(cls, at(x, s, bear(k, m)));
    };
    const extra = step === 'sleep' ? at(done ? 782 : 710, 2.15, done ? bed : inBed('girl')) + (done ? wrap('BR3-hop', at(600, SC.girl, girl('joy'))) : '') : '';
    const back = step === 'family' ? wood : room + windowPane(step === 'bed' ? 610 : step === 'sleep' ? 540 : 770, step === 'bed' || step === 'sleep');
    return `<svg viewBox="0 0 900 310" style="width:900px;height:310px;display:block"><defs><clipPath id="BR3c"><rect x="6" y="6" width="888" height="298" rx="34"/></clipPath></defs><g clip-path="url(#BR3c)">${back}${!done && pos[ans] ? spot(pos[ans], SC[ans] * 44) : ''}${extra && !done ? extra : ''}${['papa', 'mama', 'baby'].map(one).join('')}${done ? extra : ''}</g><rect x="6" y="6" width="888" height="298" rx="34" fill="none" stroke="${K}" stroke-width="6"/></svg>`;
  }
  const deck = (step, lv) => {
    if (step === 'bed') return G.shuffle(['papa', 'baby']).reduce((a, x) => [...a, x, 'mama'], []).slice(0, 3);          // cỡ vừa đứng giữa, để "middle" chỉ hiểu một cách
    if (step === 'sleep') return G.shuffle(lv ? ['girl', 'papa', 'mama'] : ['girl', 'papa']);
    return G.shuffle(lv ? ['papa', 'mama', 'baby'] : ['papa', 'baby']);
  };
  const ask = k => [Q[k][1], EN(Q[k][2])], told = k => [EN(Q[k][5]), Q[k][3]], keys = Object.keys(Q);

  const TILE = T('translate(-4 24) scale(.72)', bear('papa')) + T('translate(48 42) scale(.54)', bear('mama')) + T('translate(34 58) scale(.38)', bear('baby', 'joy'));
  game({
    id: 'be_bears', zone: 'play', title: 'Ba Con Gấu', icon: '🐻', skill: 'toan.be_bacco', color: '#ffdcb8', order: true, rest: 1600, items: Object.fromEntries(keys.map(k => [k, { lv: 0 }])),
    tile: TILE,
    bg: meadow('#ffe9c9', '#c9e59a', '#9ad274'),
    css: `.be_bears .BK-main{gap:20px}.be_bears .BK-row{gap:24px;align-items:flex-end}.be_bears .BK-c{width:244px;height:270px;border-radius:38px}.be_bears .BK-c>svg{width:204px;height:204px}
.BR3-want,.BR3-hop,.BR3-pop{transform-box:fill-box;transform-origin:50% 100%}.BR3-want{animation:BR3-want 1.4s ease-in-out infinite}.BR3-hop{animation:BR3-hop .6s ease-out infinite}.BR3-pop{animation:BR3-pop .7s}.BR3-spot{animation:BR3-spot 1.4s ease-in-out infinite}
@keyframes BR3-want{50%{transform:scale(1.03,.97)}}@keyframes BR3-hop{40%{transform:translateY(-14px)}}@keyframes BR3-pop{0%{transform:scale(.4)}60%{transform:scale(1.08)}}@keyframes BR3-spot{50%{opacity:.35}}`,
    hello: 'Teddy kể chuyện Ba con gấu nhé.', end: 'Hết chuyện rồi. Bố to, mẹ vừa, con nhỏ, cả nhà gấu chào con!',
    ask, told, label: k => Q[k][4], lines: keys.flatMap(k => Object.keys(SIZE).filter(j => j !== Q[k][0]).flatMap(j => wrongOf(k, j))),
    card: k => { const a = Q[k][0], b = k === 'bed' ? 'baby' : a === 'papa' ? 'baby' : 'papa', c = k === 'bed' ? ['papa'] : [];
      return { ask: ask(k), show: k === 'sleep' ? svg(inBed('girl'), 190) : k === 'family' ? svg(TILE, 190) : svg(pic('family', a, 0), 190), opts: [{ html: svg(pic(k, a, 0), 150), ok: true }, ...[b, ...c].map(j => ({ html: svg(pic(k, j, 0), 150) }))], why: told(k), brief: told(k) }; },
    play: async (c, step, lv) => {
      const sc = G.el('div', 'BR3-scene', draw(step, false)), row = G.el('div', 'BK-row'); c.main.append(sc, row);
      const btns = deck(step, lv).map((j, i) => { const b = G.el('button', 'BK-c', svg(pic(step, j, lv))); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      c.mood(step === 'sleep' ? 'wow' : 'happy');
      const first = await c.choose(Q[step][0], btns, ask(step), { q: step, wrong: j => wrongOf(step, j) });
      sc.innerHTML = draw(step, true); G.sfx('pop');
      if (step === 'bed') G.BK.note(330, .8, 'sine', .2, 220);
      await c.nap(700); await c.say(told(step));
      return first;
    },
  });
})();


// ===== Trò của Bean: chạm vào các phần cơ thể của Teddy (tiếng Anh) =====
(function () {
  const { EN, game, meadow, svg, body, head, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'en.be_cothe': 'Cơ thể (tiếng Anh)' });
  // vùng chạm theo khung 200x240 của Teddy: [x, y, rộng, cao]; tai, tay, chân có hai vùng
  const B = {
    nose: ['nose', 'Cái mũi', 0, [[86, 66, 28, 20]]], ears: ['ears', 'Đôi tai', 0, [[38, 8, 44, 40], [118, 8, 44, 40]]], tummy: ['tummy', 'Cái bụng', 0, [[62, 136, 76, 66]]],
    feet: ['feet', 'Bàn chân', 0, [[42, 202, 54, 36], [104, 202, 54, 36]]], hands: ['hands', 'Bàn tay', 1, [[8, 142, 48, 46], [144, 142, 48, 46]]], eyes: ['eyes', 'Đôi mắt', 1, [[62, 46, 34, 26], [104, 46, 34, 26]]], mouth: ['mouth', 'Cái miệng', 2, [[80, 84, 40, 22]]],
  };
  const ONE = { nose: 'nose', tummy: 'tummy', mouth: 'mouth' }, be = k => (ONE[k] ? 'is' : 'are');
  // hình rời cho thẻ ôn: đầu hoặc người Teddy, phần cần tìm được khoanh
  const ring = k => `<g transform="translate(8 0) scale(.415)">${body().replace(/^<svg[^>]*>|<\/svg>$| class="[^"]*"/g, '')}${B[k][3].map(r => `<ellipse cx="${r[0] + r[2] / 2}" cy="${r[1] + r[3] / 2}" rx="${r[2] / 2 + 5}" ry="${r[3] / 2 + 5}" fill="none" stroke="#ff2e63" stroke-width="9"/>`).join('')}</g>`;
  game({
    id: 'be_body', title: 'Chạm Vào Teddy', icon: '👃', skill: 'en.be_cothe', tile: 'teddy_wow', color: '#ffd0e2', items: Object.fromEntries(Object.keys(B).map(k => [k, { lv: B[k][2] }])),
    bg: meadow('#ffe0ec', '#cfeaa8', '#a4d97c'),
    css: `.be_body .BK-host{visibility:hidden!important}.BB{position:relative;width:530px;margin-top:-10px}.BB>button{position:absolute;background:transparent;border-radius:50%;padding:0}
.be_body .BB>button.ok{background:rgba(255,226,63,.6);box-shadow:0 0 0 10px #ffd23f}.be_body .BB>button.gone{opacity:0!important}.be_body .BB>button.bad{background:rgba(255,120,150,.35)}
.be_body .BB>button.glow{background:rgba(255,226,63,.5);animation:BB-g .8s ease-in-out infinite}@keyframes BB-g{50%{box-shadow:0 0 0 16px #ffd23f}}
.be_body .BK-word{position:absolute;right:20px;top:120px}.BB.laugh .BK-ted{animation:BK-hop .5s ease-out infinite}`,
    hello: 'Teddy muốn chơi với con. Con nghe rồi chạm vào Teddy nhé.', end: [EN('Ha ha! That tickles!'), 'Con chỉ vào mũi, tai, bụng của con nữa nhé.'],
    ask: k => [EN(`Touch my ${B[k][0]}!`)], word: k => B[k][0], label: k => `${B[k][0]} (${B[k][1].toLowerCase()})`, art: ring, cardArt: ring,
    told: k => [EN(`My ${B[k][0]}!`), B[k][1] + '!'], wrong: j => [EN(`${ONE[j] ? 'That is' : 'Those are'} my ${B[j][0]}.`), B[j][1] + '.'],
    play: async (c, k) => {
      const w = G.el('div', 'BB', body('happy')), word = G.el('div', 'BK-word hide', B[k][0]); c.main.append(w, word);
      // mỗi phần là một nút; phần có hai bên thì nút thứ hai chuyển chạm sang nút thứ nhất
      const btns = [], twins = [];
      for (const j of ['tummy', 'ears', 'feet', 'hands', 'eyes', 'mouth', 'nose']) {
        if (B[j][2] > c.cur && j !== k) continue;
        B[j][3].forEach((r, i) => {
          const b = G.el('button'); b._k = j; b.setAttribute('aria-label', j);
          Object.assign(b.style, { left: r[0] / 2 + '%', top: r[1] / 2.4 + '%', width: r[2] / 2 + '%', height: r[3] / 2.4 + '%' });
          if (i) { const m = btns[btns.length - 1]; b.onclick = () => m.click(); twins.push([m, b]); new MutationObserver(() => { b.className = m.className; }).observe(m, { attributes: true, attributeFilter: ['class'] }); } else btns.push(b);
          w.querySelector('svg').after(b);
        });
      }
      btns.concat(twins.map(t => t[1])).sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight).forEach(b => w.appendChild(b));   // vùng nhỏ nằm trên
      const first = await c.choose(k, btns, [EN(`Touch my ${B[k][0]}!`)]);
      word.classList.remove('hide'); w.classList.add('laugh');
      await c.say([EN(`My ${B[k][0]}!`), B[k][1] + '!']);
      return first;
    },
  });
})();


// ===== Trò của Bean: ban ngày, ban đêm. Hình hiện ở giữa, bé chạm (hoặc kéo tới) bức tranh ngày hay đêm, hình bay vào và ở lại trong tranh. =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note } = G.BK, N = '';
  Object.assign(G.learn.SKILLS, { 'kh.be_ngaydem': 'Ngày và đêm' });
  const thick = (w, c = K) => S.replace('"3"', `"${w}"`).replace(K, c);
  const at = (x, y, s, h, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})${r ? ` rotate(${r})` : ''}">${h}</g>`;
  const star5 = (x, y, r, f = '#ffe14d') => p(Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .48 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('') + 'z', f);
  const crescent = 'M60 8A43 43 0 1 0 93 66A36 36 0 0 1 60 8z';
  // cửa sổ nhỏ sau lưng Teddy: trời sáng hoặc trời tối
  const win = (day, x = 62, y = 2) => `<g transform="translate(${x} ${y})">${p('M0 0h34v32H0z', day ? '#9fdcff' : '#2c3a80')}${day ? el(17, 16, 8, 8, '#ffd23f', thick(2)) + p('M17 2v3M17 27v3M3 16h3M28 16h3', 'none', thick(2, '#e89a1c')) : at(6, 5, .2, p(crescent, '#ffe14d', thick(6))) + el(28, 8, 1.6, 1.6, '#fff', N) + el(29, 23, 1.6, 1.6, '#fff', N)}</g>`;
  const cap = p('M22 26Q30 -4 62 0Q86 4 90 26Q78 18 70 20L76 26Q50 14 22 26z', '#6f8cff') + p('M19 27Q50 10 79 27l-2 8Q50 19 21 35z', '#fff') + el(90, 29, 6, 6, '#fff');
  const Z = (x, y, s) => p(`M${x} ${y}h${s}l${-s} ${s}h${s}`, 'none', thick(3, '#5b7fd6'));
  const face = { sleep: A.teddy_sleepy.replace(/<text.*<\/text>/, ''), happy: A.teddy_happy };
  const bedEnd = p('M4 40v56M96 62v34', 'none', thick(7, '#8a5a34')) + p('M6 78h88v12H6z', '#c98a4b');
  const shades = p('M12 40l12 2M88 40l-12 2') + p('M22 38h26q2 20-13 20T22 38zM52 38h26q0 20-13 20T52 38z', '#3a3550') + p('M48 41q2-3 4 0') + p('M28 43l6 0M58 43l6 0', 'none', thick(3, '#fff'));

  Object.assign(A, {
    day_sun: Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36} 50 50)">${p('M43 17L50 2L57 17z', '#ff9f2f')}</g>`).join('') + el(50, 50, 30, 30, '#ffd92e') + [-1, 1].map(s => el(50 + s * 11, 46, 3.6, 4.6, K, N)).join('') + p('M40 57q10 10 20 0') + el(31, 56, 4, 3, '#ff9f6b', N) + el(69, 56, 4, 3, '#ff9f6b', N),
    day_kite: p('M46 72q-14 8-4 14t-14 12', 'none', thick(3)) + [[40, 80, 20], [36, 92, -20]].map(a => `<g transform="rotate(${a[2]} ${a[0]} ${a[1]})">${p(`M${a[0]} ${a[1]}l-9-5v10zM${a[0]} ${a[1]}l9-5v10z`, '#3f8cff')}</g>`).join('') + p('M60 4L88 32L46 72L28 26z', '#ff5a5a') + p('M60 4L88 32L55 40z', '#ffd23f') + p('M55 40L88 32L46 72z', '#6cc94f') + p('M60 4L46 72M28 26L88 32'),
    day_swing: p('M22 96L34 8M12 96L34 8M78 96L66 8M88 96L66 8', 'none', thick(5, '#c9702a')) + p('M28 8h44', 'none', thick(6, '#c9702a')) + `<g transform="rotate(-9 50 8)">${el(50, 60, 13, 14, '#c98a52') + el(50, 61, 7, 9, '#ffe2bd', N) + p('M40 74q-10 6-14 2M60 74q-8 8-14 5', 'none', thick(8)) + p('M40 74q-10 6-14 2M60 74q-8 8-14 5', 'none', thick(5, '#c98a52')) + p('M36 8V73M64 8V73', 'none', thick(2.5)) + p('M32 73h36v5H32z', '#ff5a5a') + p('M42 56l-6-4M58 56l6-4', 'none', thick(7)) + p('M42 56l-6-4M58 56l6-4', 'none', thick(4, '#c98a52')) + at(31.5, 16, .37, face.happy)}</g>`,
    day_rainbow: ['#ff5a5a', '#ff9f2f', '#ffe14d', '#5fcb52', '#4aa3ff', '#a06be8'].map((c, i) => `<path d="M${8 + i * 6} 78V64A${42 - i * 6} ${42 - i * 6} 0 0 1 ${92 - i * 6} 64V78" fill="none" stroke="${c}" stroke-width="6.500"/>`).join('') + p('M5 78V64A45 45 0 0 1 95 64V78M41 78V64A9 9 0 0 1 59 64V78') + [2, 58].map(x => p(`M${x + 6} 88q-10-4-4-13q4-5 9-3q5-9 14-5q8-2 10 6q8 3 3 12q-2 4-8 3z`, '#fff')).join(''),
    day_rooster: p('M66 60Q62 34 80 20Q98 22 96 44Q90 34 84 42Q96 50 92 64Q84 54 80 62Q82 76 70 78z', '#3f8c6b') + p('M80 20Q72 40 74 62', 'none', thick(3, '#ffd23f')) + p('M42 86v9M56 86v9M36 96h11M50 96h11', 'none', thick(4, '#ff9f2f')) + p('M28 34Q28 18 40 18Q52 20 51 40Q58 56 78 56Q78 88 50 88Q24 86 26 58z', '#ffb14a') + p('M44 62q18-4 26 4q-6 14-20 11q-8-4-6-15z', '#d9662a') + p('M30 20Q22 12 30 9Q32 2 38 8Q44 0 48 8Q56 8 51 20Q40 14 30 20z', '#ff3f3f') + p('M29 27L8 18L18 30L10 40L29 38z', '#ffdf3f') + p('M29 39q-6 12 2 14q6-4 3-14z', '#ff3f3f') + el(38, 28, 3.2, 4, K, N) + el(39, 26.500, 1.1, 1.1, '#fff', N),
    day_shades: face.happy + shades + p('M6 26Q50 10 94 26Q50 34 6 26z', '#ffdf6b') + p('M27 21Q30 -2 50 -2T73 21Q50 14 27 21z', '#ffdf6b') + p('M27 21Q50 13 73 21l0-6Q50 7 28 15z', '#ff5a5a'),
    day_wake: win(true, 64, 0) + bedEnd + p('M12 66q0-10 12-10h14v22H12z', '#fff') + p('M24 54Q12 46 8 30M56 54Q68 46 71 36', 'none', thick(13)) + p('M24 54Q12 46 8 30M56 54Q68 46 71 36', 'none', thick(9, '#c98a52')) + el(40, 66, 20, 18, '#c98a52') + at(14, 8, .52, face.happy) + p('M22 80q0-14 14-14h42q14 0 14 14v4H22z', '#ffb84d') + p('M38 67l-2 16M56 66v17M74 66l2 17', 'none', thick(2, '#fff')),
    day_moon: p(crescent, '#ffe14d') + el(45, 50, 3.6, 4.6, K, N) + p('M42 66q8 6 15 0') + el(36, 60, 4.5, 3, '#ffb35c', N) + el(24, 40, 4, 5, '#f2c632', N) + el(48, 82, 5, 3.6, '#f2c632', N),
    day_stars: star5(38, 40, 34) + star5(80, 24, 17, '#fff3a8') + star5(76, 74, 22, '#ffd23f') + el(31, 40, 2.8, 3.6, K, N) + el(45, 40, 2.8, 3.6, K, N) + p('M33 48q5 5 10 0'),
    day_sleep: win(false, 58, 4) + bedEnd + p('M9 62q0-10 12-10h20q8 0 8 10v16H9z', '#fff') + `<g transform="rotate(-14 30 52)">${at(9, 28, .44, face.sleep + cap)}</g>` + p('M34 80q-2-20 16-20h28q15 0 15 18v4H34z', '#7f9cff') + star5(56, 71, 5) + star5(76, 71, 5) + Z(42, 18, 9) + Z(50, 4, 6),
    day_owl: p('M2 90h96', 'none', thick(9)) + p('M2 90h96', 'none', thick(5, '#8a5a34')) + p('M22 34L18 8L38 18Q50 14 62 18L82 8L78 34Q86 84 50 88Q14 84 22 34z', '#a5723f') + p('M22 42Q8 62 24 80Q32 66 28 50zM78 42Q92 62 76 80Q68 66 72 50z', '#7d5228') + el(50, 68, 17, 17, '#f3d9a8', N) + p('M40 62q3 4 6 0M54 62q3 4 6 0M47 71q3 4 6 0M40 78q3 4 6 0M54 78q3 4 6 0', 'none', thick(2, '#a5723f')) + el(36, 36, 14, 14, '#fff') + el(64, 36, 14, 14, '#fff') + el(37, 37, 7.5, 8, K, N) + el(63, 37, 7.5, 8, K, N) + el(39.5, 33.500, 2.6, 2.6, '#fff', N) + el(65.5, 33.500, 2.6, 2.6, '#fff', N) + p('M45 45h10l-5 9z', '#ff9f2f') + p('M40 86v7M45 86v7M55 86v7M60 86v7', 'none', thick(3.5, '#ff9f2f')),
    day_lamp: `<path d="M34 24L4 96H96L66 24z" fill="#ffe98a" opacity=".55"/>` + el(50, 23, 32, 24, '#ffe98a', 'opacity=".6"') + p('M46 38h8v54h-8z', '#5d6a8c') + p('M34 98q2-9 16-9t16 9z', '#5d6a8c') + p('M36 14h28l-5 25H41z', '#fff6a8') + p('M50 15v23M32 14L50 2L68 14z', '#5d6a8c') + el(50, 28, 5, 7, '#ffb52e', N),
    day_bat: p('M44 46Q32 22 4 24Q12 36 8 54Q18 46 24 60Q32 50 40 66zM56 46Q68 22 96 24Q88 36 92 54Q82 46 76 60Q68 50 60 66z', '#7a5aa8') + p('M40 34L36 16L48 26h4L64 16L60 34z', '#8f6cc2') + el(50, 50, 15, 24, '#8f6cc2') + el(50, 58, 8, 12, '#c9b2ea', N) + el(44, 39, 5, 5.5, '#fff', N) + el(56, 39, 5, 5.5, '#fff', N) + el(44.5, 40, 2.8, 3.4, K, N) + el(55.5, 40, 2.8, 3.4, K, N) + p('M43 48q7 6 14 0') + p('M46 50.500l2 5l2-4zM50 51.500l2 4l2-5z', '#fff', N),
    day_night: win(false, 66, 4) + p('M30 90h8v6H26zM62 90h-8v6h12z', '#c98a52') + p('M26 92Q22 62 46 60Q70 62 66 92z', '#8fb0ff') + star5(46, 82, 6) + p('M31 72Q14 74 18 84Q26 88 36 80', '#8fb0ff') + p('M60 68Q76 66 82 52', 'none', thick(14)) + p('M60 68Q76 66 82 52', 'none', thick(9, '#8fb0ff')) + el(82, 50, 6, 6, '#c98a52') + at(18, 8, .56, face.sleep + cap),
  });

  // d: thuộc ngày hay đêm; en: tên đọc trong câu hỏi; w: chữ hiện khi đúng; why: câu tiếng Anh; vi: câu tiếng Việt; at: chỗ đứng trong tranh [giữa x, giữa y, cỡ]
  const T = {
    sun: { lv: 0, d: 'day', en: 'The sun!', w: 'sun', why: 'The sun shines in the day.', vi: 'Mặt trời chiếu sáng ban ngày.', nm: 'mặt trời', at: [66, 70, 112] },
    kite: { lv: 0, d: 'day', en: 'A kite!', w: 'kite', why: 'We fly kites in the day.', vi: 'Mình thả diều vào ban ngày.', nm: 'thả diều', at: [188, 78, 116] },
    swing: { lv: 0, d: 'day', en: 'A swing!', w: 'swing', why: 'We play outside in the day.', vi: 'Mình ra ngoài chơi vào ban ngày.', nm: 'chơi xích đu', at: [112, 346, 178] },
    rainbow: { lv: 1, d: 'day', en: 'A rainbow!', w: 'rainbow', why: 'We see rainbows in the day.', vi: 'Mình thấy cầu vồng vào ban ngày.', nm: 'cầu vồng', at: [104, 190, 148] },
    rooster: { lv: 1, d: 'day', en: 'A rooster!', w: 'rooster', why: 'The rooster says, wake up! It is day!', vi: 'Gà trống gáy ò ó o gọi trời sáng.', nm: 'gà trống gáy', at: [327, 74, 104] },
    shades: { lv: 2, d: 'day', en: 'Sunglasses!', w: 'sunglasses', why: 'We wear sunglasses in the day.', vi: 'Mình đeo kính râm lúc trời nắng.', nm: 'kính râm', at: [354, 364, 92] },
    wake: { lv: 2, d: 'day', hi: 'Teddy wakes up.', en: 'Good morning!', w: 'Good morning!', why: 'Teddy wakes up in the morning.', vi: 'Chào buổi sáng, Teddy!', nm: 'chào buổi sáng', at: [328, 249, 90] },
    moon: { lv: 0, d: 'night', en: 'The moon!', w: 'moon', why: 'The moon comes at night.', vi: 'Mặt trăng sáng vào ban đêm.', nm: 'mặt trăng', at: [66, 72, 108] },
    stars: { lv: 0, d: 'night', en: 'The stars!', w: 'stars', why: 'The stars shine at night.', vi: 'Các ngôi sao sáng vào ban đêm.', nm: 'ngôi sao', at: [190, 82, 112] },
    sleep: { lv: 0, d: 'night', en: 'Teddy is sleeping!', w: 'sleeping', why: 'Teddy sleeps at night.', vi: 'Ban đêm, Teddy ngủ khò khò.', nm: 'Teddy đang ngủ', at: [328, 249, 90] },
    owl: { lv: 1, d: 'night', en: 'An owl!', w: 'owl', why: 'The owl wakes up at night.', vi: 'Con cú thức dậy vào ban đêm.', nm: 'con cú', at: [327, 78, 100] },
    lamp: { lv: 1, d: 'night', en: 'A street lamp!', w: 'street lamp', why: 'Street lamps light up at night.', vi: 'Đèn đường bật sáng vào ban đêm.', nm: 'đèn đường', at: [92, 330, 206] },
    bat: { lv: 2, d: 'night', en: 'A bat!', w: 'bat', why: 'Bats fly at night.', vi: 'Con dơi bay vào ban đêm.', nm: 'con dơi', at: [146, 184, 120] },
    night: { lv: 2, d: 'night', hi: 'Teddy goes to bed.', en: 'Good night!', w: 'Good night!', why: 'Teddy goes to bed at night.', vi: 'Chúc Teddy ngủ ngon!', nm: 'chúc ngủ ngon', at: [350, 366, 94] },
  };
  const ask = k => T[k].hi ? [EN(T[k].hi), EN('Good morning or good night?')] : [EN('Day or night?'), EN(T[k].en)];
  const told = k => T[k].hi ? [EN(T[k].en), T[k].vi] : [EN(T[k].why), T[k].vi];

  // bức tranh ngôi nhà, khung 436x450; hai căn phòng mở để Teddy vào ở
  const flower = (x, y, c, day) => p(`M${x} ${y}v20`, 'none', thick(4, day ? '#3f9a3a' : '#23604f')) + (day ? [0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="${y - 8}" r="6" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('') + el(x, y, 5, 5, '#ffb52e', N) : p(`M${x - 6} ${y + 4}q0-14 6-18q6 4 6 18z`, c, N));
  const house = day => {
    const wall = day ? '#ffe3b0' : '#8f7bb8', room = day ? '#fff8e6' : '#ffdf94', roof = day ? '#ff6f5e' : '#a8456b';
    return p('M368 160v-74h26v84z', day ? '#e58a5a' : '#7a4a78') + p('M236 192h184v240H236z', wall) + p('M226 184L328 118L428 184L422 198H234z', roof)
      + p('M250 204h156v92H250z', room) + p('M250 310h156v106H250z', room) + p('M250 286h156v10H250zM250 406h156v10H250z', '#c98a4b')
      + p('M260 406v-68q0-10 20-10t20 10v68z', day ? '#5bb8f5' : '#4b6fb8') + el(292, 372, 2.6, 2.6, '#ffd23f', N);
  };
  const scene = d => {
    const day = d === 'day';
    return (day ? `<path d="M0 0h436v450H0z" fill="#8fd8ff"/><g fill="#fff" opacity=".9"><path d="M10 140q6-22 28-16q12-18 34-4q22 0 20 20zM238 52q6-22 28-16q12-18 32-4q20 0 18 20z"/></g>`
      : `<path d="M0 0h436v450H0z" fill="#26336f"/><g fill="#fff">${[[22, 24], [128, 22], [132, 118], [250, 30], [280, 82], [404, 30], [420, 92], [30, 150], [212, 160], [52, 214], [186, 244], [240, 130], [388, 66]].map((a, i) => `<circle cx="${a[0]}" cy="${a[1]}" r="${i % 3 ? 2.4 : 3.6}"/>`).join('')}</g>`)
      + `<path d="M0 300q110-50 230-22t206-10v182H0z" fill="${day ? '#a4e07f' : '#2f6b63'}"/><path d="M0 390q120-40 240-10t196-10v80H0z" fill="${day ? '#7ccf62' : '#245650'}"/>` + house(day)
      + [[22, 416, '#ff8fc0'], [196, 418, '#fff'], [216, 402, '#ffd23f']].map(f => flower(f[0], f[1], day ? f[2] : '#8d86c9', day)).join('');
  };
  const put = k => { const [x, y, s] = T[k].at; return `<g data-it="${k}" transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})"><rect width="100" height="100" fill="none"/><g class="BD-in">${A['day_' + k]}</g></g>`; };
  // hình thu nhỏ cho thẻ ôn bài (không dùng class)
  const mini = d => `<svg viewBox="0 0 436 450" style="width:170px;height:176px;display:block;border-radius:22px">${scene(d)}</svg>`;

  game({
    id: 'be_day', title: 'Ban Ngày Ban Đêm', icon: '🌗', zone: 'world', skill: 'kh.be_ngaydem', color: '#c9d4ff', items: Object.fromEntries(Object.keys(T).map(k => [k, { lv: T[k].lv }])),
    tile: el(50, 50, 45, 45, '#8fd8ff') + p('M50 5a45 45 0 0 1 0 90z', '#26336f') + `<g transform="translate(6 28) scale(.42)">${A.day_sun}</g>` + at(55, 32, .34, A.day_moon) + el(62, 22, 2.4, 2.4, '#fff', N) + el(76, 78, 2.4, 2.4, '#fff', N),
    bg: meadow('#d9d3ff', '#b9dca6', '#94cc86'),
    css: `.BD-wrap{position:absolute;left:6px;top:0;width:880px;height:668px}
.BD-slot{position:absolute;left:342px;top:0;width:196px;height:192px;z-index:9;border-radius:44px;background:#efe9ff;border:6px solid ${K};display:flex;align-items:center;justify-content:center;transition:background .3s,border-color .3s}
.BD-slot.out{background:none;border-color:transparent}
.BD-it{width:160px;height:160px;touch-action:none;cursor:grab;animation:BD-pop .5s backwards;transition:transform .35s ease-out}.BD-it.drag{transition:none}.BD-it.fly{transition:transform .8s cubic-bezier(.4,-.2,.4,1)}
.BD-it>svg{width:100%;height:100%;pointer-events:none}
.BD-p{position:absolute;top:210px;width:426px;height:440px;padding:0;border-radius:44px;border:7px solid ${K};box-shadow:0 11px 0 ${K};overflow:hidden;background:#8fd8ff}
.BD-p.night{right:0;background:#26336f}.BD-p.day{left:0}.BD-p>svg{width:100%;height:100%;display:block}
.BK.be_day .BD-p.ok{animation:BD-ok .8s;background:#8fd8ff}.BK.be_day .BD-p.night.ok{background:#26336f}
.BK.be_day .BD-p.gone{opacity:.45!important;transform:scale(.94)}
.BK.be_day .BD-p.glow{animation:BD-gl .9s ease-in-out infinite}
.BD-in{transform-box:fill-box;transform-origin:50% 100%;animation:BD-bob 1.900s ease-in-out infinite alternate}
.BD-new .BD-in{animation:BD-land .6s ease-out,BD-bob 1.900s .6s ease-in-out infinite alternate}
.be_day .BK-word{position:absolute;left:50%;top:54px;transform:translateX(-50%);white-space:nowrap;animation:none;z-index:10}
@keyframes BD-pop{from{transform:scale(.2);opacity:0}}@keyframes BD-bob{from{transform:rotate(-2.500deg)}to{transform:rotate(2.500deg) scale(1.04)}}
@keyframes BD-land{0%{transform:scale(1)}35%{transform:scale(1.22,.86)}65%{transform:scale(.92,1.14)}}
@keyframes BD-ok{40%{box-shadow:0 0 0 16px #ffd23f,0 11px 0 ${K}}}@keyframes BD-gl{50%{box-shadow:0 0 0 14px #ffd23f,0 11px 0 ${K}}}`,
    hello: ['Trời sáng là ban ngày, trời tối là ban đêm.', 'Con đưa từng hình về đúng chỗ nhé.'], end: [EN('Good morning! Good night!'), 'Bean biết ban ngày và ban đêm rồi!'],
    lines: [], ask, word: k => T[k].w, told, wrong: (j, k) => [EN(T[k].why)],
    label: k => `${T[k].w.replace('!', '')} (${T[k].nm})`, art: k => 'day_' + k,
    card: k => ({ ask: ask(k), show: svg('day_' + k, 190), opts: ['day', 'night'].map(d => ({ html: mini(d), ok: d === T[k].d })), why: told(k), brief: told(k) }),
    play: async (c, k) => {
      const put0 = c.placed = c.placed || [], side = T[k].d;
      const wrap = G.el('div', 'BD-wrap'); c.main.appendChild(wrap);
      const btns = ['day', 'night'].map(d => {
        const b = G.el('button', 'BD-p ' + d, `<svg viewBox="0 0 436 450" preserveAspectRatio="xMidYMid slice">${scene(d)}${put0.filter(x => T[x].d === d).map(put).join('')}</svg>`);
        b._k = d; b.setAttribute('aria-label', d === 'day' ? 'Ban ngày' : 'Ban đêm'); wrap.appendChild(b); return b;
      });
      const slot = G.el('div', 'BD-slot'), it = G.el('div', 'BD-it', svg('day_' + k)); slot.appendChild(it); wrap.appendChild(slot);
      const word = G.el('div', 'BK-word hide', T[k].w); wrap.appendChild(word);
      // kéo hình thả lên tranh nào thì tính như chạm tranh đó; thả gần cũng được
      let pid = null, sx = 0, sy = 0, over = false;
      const drop = e => {
        if (e.pointerId !== pid) return; pid = null; it.classList.remove('drag');
        const far = Math.hypot(e.clientX - sx, e.clientY - sy) > 60, r = btns.map(b => b.getBoundingClientRect());
        if (!over) it.style.transform = '';
        if (over || !far || e.type === 'pointercancel') return;
        const mid = (r[0].right + r[1].left) / 2;
        if (Math.abs(e.clientX - mid) > 40) btns[e.clientX < mid ? 0 : 1].click();
      };
      it.onpointerdown = e => { if (pid !== null || over) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; try { it.setPointerCapture(pid); } catch (x) { /* máy cũ */ } it.classList.add('drag'); };
      it.onpointermove = e => { if (e.pointerId === pid && !over) it.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px)`; };
      it.onpointerup = it.onpointercancel = drop;

      const first = await c.choose(side, btns, ask(k), { q: null, soft: true, wrong: () => [EN(T[k].why)] });
      over = true; it.classList.remove('drag'); slot.classList.add('out');
      // bay vào tranh rồi ở lại đó
      const sv = btns.find(b => b._k === side).querySelector('svg'), box = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      box.innerHTML = put(k); box.style.visibility = 'hidden'; box.setAttribute('class', 'BD-new'); sv.appendChild(box);
      const to = box.querySelector('rect').getBoundingClientRect(), s = slot.getBoundingClientRect();
      it.classList.add('fly');
      it.style.transform = `translate(${to.left + to.width / 2 - s.left - s.width / 2}px,${to.top + to.height / 2 - s.top - s.height / 2}px) scale(${to.width / it.offsetWidth})`;
      await c.nap(820);
      box.style.visibility = ''; it.style.visibility = 'hidden'; put0.push(k); G.sfx('pop');
      (side === 'day' ? [523, 659, 784] : [440, 370, 294]).forEach((f, i) => setTimeout(() => { if (c.alive()) note(f, .3, 'triangle', .2); }, i * 130));
      word.classList.remove('hide');
      await c.good(k, first);
      await c.say(told(k));
      await c.nap(put0.length >= 5 ? 1300 : 200);                     // câu cuối: cho bé ngắm hai bức tranh đầy
      return first;
    },
  });
})();


// ===== Trò luyện tai của Bean: nghe tiếng động rồi đoán vật (bước đầu của ngữ âm), tìm hai từ tiếng Anh cùng vần =====
(function () {
  const { EN, A, S, K, el, p, svg, note, noise, game, meadow } = G.BK;
  Object.assign(G.learn.SKILLS, { 'ph.be_tiengdong': 'Nhận ra tiếng động', 'ph.be_van': 'Từ cùng vần (tiếng Anh)' });
  const N = '', T = (tr, s) => `<g transform="${tr}">${s}</g>`, W = (w, c = K) => S.replace('"3"', `"${w}"`).replace(K, c), cap = s => s[0].toUpperCase() + s.slice(1);
  const wheel = (x, y, r) => el(x, y, r, r, '#4a4456') + el(x, y, r * .45, r * .45, '#e8ecf4');

  // ---------- hình vẽ
  const drop = (x, y) => p(`M${x} ${y}q-7 10 0 14q7-4 0-14z`, '#3f9cf5', W(2));
  const rain = p('M22 50Q4 48 8 33q4-12 18-10Q34 4 54 8q16 2 20 16q18-2 20 13q0 13-16 13z', '#dfe8f4') + p('M24 42q24 6 50 0', 'none', W(3, '#b9c8dc')) + [[20, 56], [38, 58], [56, 56], [74, 58], [29, 78], [47, 80], [65, 78], [83, 78]].map(a => drop(...a)).join('');
  const clock = el(50, 50, 43, 43, '#ff6b6b') + el(50, 50, 34, 34, '#fffdf5') + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path d="M50 20v${a % 90 ? 3 : 7}" transform="rotate(${a} 50 50)" ${W(a % 90 ? 2 : 4)}/>`).join('') + p('M50 50V29', 'none', W(5)) + p('M50 50l15 9', 'none', W(6)) + el(50, 50, 4.5, 4.5, '#ff6b6b');
  const bell = p('M42 14q0-9 8-9t8 9', 'none', W(5)) + el(50, 84, 9, 9, '#c9861f') + p('M50 12q25 2 26 32q0 22 12 33q2 5-4 6H16q-6-1-4-6q12-11 12-33Q25 14 50 12z', '#ffc93a') + p('M20 70h60', 'none', W(3, '#c9861f')) + p('M36 30q-4 8-4 22', 'none', W(6, '#fff1b8'));
  const car = p('M6 72V56q0-8 12-10l12-2l11-16q3-4 9-4h18q6 0 9 5l9 16q9 2 9 11v16z', '#ff4d4d') + p('M38 44l8-11q2-3 6-3h3v14zM61 30h6q4 0 6 3l6 11H61z', '#cdefff') + p('M58 46v24M64 52h6', 'none', W(3)) + el(12, 56, 4, 5, '#ffe27a') + wheel(28, 73, 11) + wheel(74, 73, 11);
  const stick = p('M12 6L42 28', 'none', W(9)) + p('M12 6L42 28', 'none', W(4, '#f0c78a')) + el(43, 29, 6, 6, '#fff3df');
  const drum = p('M12 44v34q0 15 38 15t38-15V44z', '#3f8cff') + p('M12 54l19 34l19-28l19 28l19-34', 'none', W(5, '#ffd23f')) + p('M12 44v34q0 15 38 15t38-15V44') + el(50, 44, 38, 14, '#fff6e4') + stick + T('translate(100 0) scale(-1 1)', stick);
  const fist = p('M-2 48q14-10 24-6l18-2q8 0 8 8v3q5 0 5 7t-5 7q3 0 3 6t-6 6q1 7-7 7H20Q6 84-2 74z', '#ffd0a6') + p('M48 51H34M48 65H34M45 77H33', 'none', W(2.5)) + p('M-6 44h10v34h-10z', '#ff7ab0');
  const door = p('M30 4h62v90H30z', '#7a4a2c') + p('M37 11h48v83H37z', '#d98d4f') + p('M58 18h20v24H58zM58 52h20v32H58z', '#c2743a') + el(80, 48, 3.5, 3.5, '#ffd23f') + fist + p('M54 36l5-9M60 43l9-5M46 32l-1-9', 'none', W(4, '#ff4d4d'));
  const phone = p('M26 44h48q8 4 12 34q1 12-9 12H23q-10 0-9-12q4-30 12-34z', '#ff4d4d') + p('M36 36v10M64 36v10', 'none', W(8)) + p('M6 34Q8 12 50 12t44 22q1 8-6 8H76q-6 0-6-8q-20-8-40 0q0 8-6 8H12q-7 0-6-8z', '#ff4d4d') + p('M18 24q12-7 28-7', 'none', W(4, '#ffb3b3')) + el(50, 66, 18, 18, '#fff') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle cx="50" cy="54.500" r="3" fill="${K}" transform="rotate(${a} 50 66)"/>`).join('') + el(50, 66, 4.5, 4.5, '#ffd23f');
  const train = el(24, 13, 8, 7, '#fff') + el(38, 8, 10, 8, '#fff') + el(56, 10, 11, 9, '#fff') + p('M20 24h14l-3 18h-8z', '#4a4456') + p('M12 42h46v32H12q-6-16 0-32z', '#3f8cff') + p('M56 26h34v48H56z', '#ff4d4d') + p('M52 18h42v9H52z', '#ffd23f') + p('M64 34h18v16H64z', '#cdefff') + p('M40 42q0-9 7-9t7 9', '#ffd23f') + p('M4 74h88v7H4z', '#ffd23f') + el(11, 53, 4.5, 5, '#ffe27a') + wheel(24, 83, 10) + wheel(47, 83, 10) + wheel(76, 81, 13);
  const fire = p('M10 30l60-10', 'none', W(13)) + p('M10 30l60-10', 'none', W(8, '#e8ecf4')) + p('M18 33l-2-8M30 31l-2-8M42 29l-2-8M54 27l-2-8M66 25l-2-8', 'none', W(3)) + p('M4 40h54v34H4z', '#ff4d4d') + p('M58 30h22q5 0 7 5l7 16v23H58z', '#ff4d4d') + p('M65 37h13l7 15H65z', '#cdefff') + p('M66 30v-8q0-3 3-3h8q3 0 3 3v8z', '#3f8cff') + p('M73 13V5M84 16l6-6M62 13l-4-5', 'none', W(4, '#3f8cff')) + p('M4 60h90', 'none', W(5, '#fff')) + p('M4 40h54v34H4zM58 74h36V51') + p('M12 46h16v9H12zM34 46h16v9H34z', '#ffd23f') + wheel(24, 76, 11) + wheel(76, 76, 11);

  // ---------- âm thanh: tiếng gõ, tiếng mưa dùng note/noise của khung; tiếng còi phải ngân đều nên có hold riêng, tắt được giữa chừng
  let ac = null, stopAll = null;
  // hold(các tần số, giây, độ to, kiểu sóng, tần số cắt, đường trượt: hệ số nhân tần số, rải đều theo thời gian)
  const hold = (fs, dur, vol, type = 'sawtooth', cut = 2600, path = null) => {
    if (G.MUTE) return null;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + .01, g = ac.createGain(), q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; q.connect(g).connect(ac.destination);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .025); g.gain.setValueAtTime(vol, t + dur - .06); g.gain.linearRampToValueAtTime(.0001, t + dur);
      for (const f of fs) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * (path ? path[0] : 1), t); if (path) path.slice(1).forEach((m, i) => o.frequency.exponentialRampToValueAtTime(f * m, t + dur * (i + 1) / (path.length - 1))); o.connect(q); o.start(t); o.stop(t + dur + .02); }
      return () => { try { const n = ac.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .02); } catch (e) {} };
    } catch (e) { return null; }
  };
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();
  const strike = f => { note(f, 1.5, 'sine', .24); note(f * 2, 1.1, 'sine', .11); note(f * 2.98, .7, 'sine', .07); note(f * 5.1, .25, 'sine', .05); };
  const boom = (v = 1) => { note(190, .42, 'sine', .35 * v, 62); note(330, .16, 'triangle', .16 * v, 120); noise(.07, 600, .3 * v); };
  const knock = () => { note(400, .09, 'triangle', .35, 250); note(860, .05, 'triangle', .15, 640); noise(.04, 1300, .35); };
  const chuff = v => { noise(.17, 1500, .75 * v); noise(.12, 3800, .4 * v); };
  // mỗi tiếng: [dài bao nhiêu ms, danh sách [lúc nào, làm gì]]
  const SND = {
    clock: [3500, many(6, i => [[i * 560, i % 2 ? () => { note(1250, .07, 'triangle', .35, 1100); noise(.03, 2200, .45); } : () => { note(2150, .05, 'triangle', .35, 1900); noise(.025, 4500, .5); }]])],
    rain: [3200, [[0, () => { noise(3.2, 5200, .9); noise(3.2, 2000, .35); }], ...many(34, i => [[60 + i * 78 + (i * 37) % 50, () => { const f = 1100 + Math.random() * 1500; note(f, .05, 'sine', .2, f * 1.5); }]])]],
    bell: [3700, [[0, () => strike(784)], [620, () => strike(622)], [1650, () => strike(784)], [2270, () => strike(622)]]],
    car: [2100, [0, 1150].flatMap(t => [[t, () => hold([415, 523], .17, .16)], [t + 290, () => hold([415, 523], .5, .16)]])],
    drum: [2900, [0, 450, 900, 1130, 1360, 1810, 2260].map((t, i) => [t, () => boom(i === 3 || i === 2 ? .8 : 1)])],
    door: [2500, [0, 240, 480, 1500, 1740, 1980].map(t => [t, knock])],
    phone: [3300, [0, 620, 1900, 2520].flatMap(t => many(9, i => [[t + i * 46, () => { note(i % 2 ? 1480 : 1245, .2, 'triangle', .22); note(i % 2 ? 2960 : 2490, .1, 'sine', .08); }]]))],
    train: [3900, [[0, () => hold([392, 466, 587], .28, .13, 'triangle', 3000, [.9, 1, 1])], [380, () => hold([392, 466, 587], .85, .13, 'triangle', 3000, [.9, 1, 1, .94])], ...many(10, i => [[1400 + i * 235, () => chuff(i % 4 ? .7 : 1.15)]])]],
    fire: [3300, [[0, () => hold([560], 3.2, .24, 'sawtooth', 2200, [1, 1.9, 1, 1.9, 1])]]],
  };
  const quiet = () => { if (stopAll) stopAll(); };
  // phát một tiếng; xong hoặc bị tắt thì trả về. Rời trò là tự tắt.
  const sound = (c, k) => {
    quiet(); if (G.MUTE) return Promise.resolve();
    const [len, evs] = SND[k], ends = [], tm = [];
    return new Promise(r => {
      const stop = () => { if (stopAll !== stop) return; stopAll = null; tm.forEach(clearTimeout); clearInterval(watch); ends.forEach(f => f()); r(); };
      const watch = setInterval(() => { if (!c.alive()) stop(); }, 100);
      stopAll = stop;
      evs.forEach(([t, f]) => tm.push(setTimeout(() => { if (!c.alive()) return stop(); const e = f(); if (typeof e === 'function') ends.push(e); }, t)));
      tm.push(setTimeout(stop, len));
    });
  };

  // ---------- tiếng gì thế. [hình, mức, tiếng kêu, câu tiếng Anh, câu tiếng Việt, kiểu cử động, không đứng chung với]
  const Z = {
    clock: [clock, 0, 'Tick, tock!', 'A clock goes tick, tock!', 'Đồng hồ kêu tích tắc!', 'tilt', ['bell', 'phone', 'door']], rain: [rain, 0, 'Pitter, patter!', 'Rain goes pitter, patter!', 'Mưa rơi lộp độp!', 'bob', ['door', 'train']],
    bell: [bell, 0, 'Ding, dong!', 'A bell goes ding, dong!', 'Chuông kêu đinh đoong!', 'swing', ['clock', 'phone', 'door']], car: [car, 0, 'Beep, beep!', 'A car goes beep, beep!', 'Ô tô kêu bíp bíp!', 'drive', ['fire', 'train']],
    drum: [drum, 0, 'Boom, boom!', 'A drum goes boom, boom!', 'Trống kêu tùng tùng!', 'bob', ['door']], door: [door, 1, 'Knock, knock!', 'A door goes knock, knock!', 'Gõ cửa cốc cốc cốc!', 'shake', ['drum', 'clock', 'bell', 'rain']],
    phone: [phone, 1, 'Ring, ring!', 'A phone goes ring, ring!', 'Điện thoại reo reng reng!', 'shake', ['bell', 'clock']], train: [train, 1, 'Choo, choo!', 'A train goes choo, choo!', 'Tàu hỏa kêu xình xịch!', 'drive', ['car', 'fire', 'rain']],
    fire: [fire, 2, 'Woo, woo!', 'A fire truck goes woo, woo!', 'Xe cứu hỏa hú còi!', 'drive', ['car', 'train']],
  };
  const VI = { clock: 'đồng hồ', rain: 'mưa', bell: 'cái chuông', car: 'ô tô', drum: 'cái trống', door: 'gõ cửa', phone: 'điện thoại', train: 'tàu hỏa', fire: 'xe cứu hỏa' };
  const WHAT = EN("What's that sound?"), clash = (a, b) => Z[a][6].includes(b) || Z[b][6].includes(a);
  const pickN = (k, n, ps) => G.shuffle(ps.filter(x => x !== k && !clash(x, k))).slice(0, n);
  const crate = p('M10 26h80v66H10z', '#b98cf0') + p('M10 26h80v14H10z', '#9a68dc', N) + p('M10 26h80v66H10z') + `<text x="50" y="82" text-anchor="middle" font-size="48" font-weight="900" fill="#ffe27a" stroke="${K}" stroke-width="3" paint-order="stroke" font-family="'Baloo 2',Arial">?</text>`;
  const lid = p('M4 12h92v16H4z', '#d3b3ff'), waves = p('M-6 40q-10 16 0 32M-20 32q-15 24 0 48M106 40q10 16 0 32M120 32q15 24 0 48', 'none', W(6, '#ff7a3d'));
  const box = `<g class="w">${waves}</g>${crate}<g class="l">${lid}</g>`;
  game({
    id: 'be_noise', zone: 'world', title: 'Tiếng Gì Thế', icon: '👂', skill: 'ph.be_tiengdong', tile: T('translate(8 8) scale(.84)', bell) + p('M4 26q-9 20 0 40M96 26q9 20 0 40', 'none', W(5, '#ff7a3d')), color: '#e4d4ff', items: Object.fromEntries(Object.keys(Z).map(k => [k, { lv: Z[k][1] }])),
    bg: meadow('#d9e6ff', '#c3e79a', '#94d470'),
    css: `.be_noise .BK-main{padding-bottom:44px}.be_noise .BK-row{gap:24px}.BZ-b svg{width:230px;height:230px}.BZ-b .w{opacity:0}.BZ-b .l{transform-box:fill-box;transform-origin:0 100%}.BZ-b.on svg{animation:BZ-j .28s ease-in-out infinite alternate}.BZ-b.on .w{opacity:1;animation:BZ-w .5s ease-in-out infinite alternate}
.BZ-s{position:relative;width:700px;height:500px}.BZ-s .BZ-b{position:absolute;left:235px;bottom:0}.BZ-s .l{transform:translate(-26px,62px) rotate(-69deg);transition:transform .5s}
.BZ-o{position:absolute;left:185px;top:0;width:330px;height:330px;animation:BZ-up .7s cubic-bezier(.3,1.5,.6,1) backwards}.BZ-o svg{width:330px;height:330px;transform-box:border-box;transform-origin:50% 60%}
.BZ-o.on.tilt svg{animation:BZ-tilt 1.12s steps(1) infinite}.BZ-o.on.swing svg{transform-origin:50% 6%;animation:BZ-swing .62s ease-in-out infinite alternate}.BZ-o.on.bob svg{animation:BZ-bob .45s ease-in-out infinite}.BZ-o.on.shake svg{animation:BZ-j .1s linear infinite alternate}.BZ-o.on.drive svg{animation:BZ-drive .9s ease-in-out infinite alternate}
@keyframes BZ-j{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}@keyframes BZ-w{from{opacity:.35}}@keyframes BZ-up{from{transform:translateY(240px) scale(.2)}}@keyframes BZ-tilt{0%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes BZ-swing{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}@keyframes BZ-bob{40%{transform:translateY(-14px) scale(1.04,.97)}}@keyframes BZ-drive{from{transform:translateX(70px)}to{transform:translateX(-90px)}}`,
    hello: 'Trong hộp có tiếng gì kìa! Con lắng tai nghe rồi đoán nhé.', end: [EN('Great listening!'), 'Tai Bean thính quá!'],
    ask: k => [EN(Z[k][2]), WHAT], label: k => `${Z[k][2].replace('!', '')} (${VI[k]})`, art: k => Z[k][0], others: (k, n, ps) => pickN(k, n, ps), mood: () => 'wow',
    told: k => [EN(Z[k][3]), Z[k][4]], wrong: j => [EN(Z[j][3]), Z[j][4]], lines: [EN('Listen!')],
    play: async (c, k, lv) => {
      const b = G.el('div', 'BZ-b', svg(box)); c.main.appendChild(b); c.mood('wow'); c.lock([c.ear], true);
      const ring = async e => { e.classList.add('on'); await sound(c, k); e.classList.remove('on'); };
      // nghe một lần trước khi thấy thẻ, để bé chú ý vào tiếng chứ chưa nhìn hình
      await c.say(EN('Listen!')); await c.guard(ring(b)); await c.nap(150);
      const row = G.el('div', 'BK-row has-scene'); c.main.appendChild(row);
      const btns = G.shuffle([k, ...pickN(k, lv > 0 ? 2 : 1, Object.keys(Z).filter(x => Z[x][1] <= lv))]).map((j, i) => { const x = G.el('button', 'BK-c', svg(Z[j][0])); x._k = j; x.setAttribute('aria-label', j); x.style.animationDelay = i * .12 + 's'; row.appendChild(x); return x; });
      // choose() mở khoá thẻ mỗi khi hỏi xong (lần đầu, 🔊, ngồi yên, chạm sai): đúng lúc đó phát lại tiếng; khoá lại thì tắt tiếng ngay
      const right = btns.find(x => x._k === k), eye = new MutationObserver(() => { if (right.disabled) quiet(); else ring(b); });
      const wait = c.choose(k, btns, [WHAT]); eye.observe(right, { attributes: true, attributeFilter: ['disabled'] });
      let first; try { first = await wait; } finally { eye.disconnect(); quiet(); }
      // hộp mở ra, vật nhảy lên và kêu cho bé xem
      c.main.innerHTML = ''; G.sfx('pop');
      const s = G.el('div', 'BZ-s'), o = G.el('div', 'BZ-o ' + Z[k][5], svg(Z[k][0])), word = G.el('div', 'BK-word', Z[k][2].replace('!', '').toLowerCase()); s.append(b, o); c.main.append(s, word);
      await c.nap(750); await c.guard(ring(o)); o.classList.add('on');
      await c.say([EN(Z[k][3]), Z[k][4]]);
      return first;
    },
  });

  // ---------- hai từ cùng vần
  const face = (x, y, d = 7) => el(x - d, y, 2.8, 3.6, K, N) + el(x + d, y, 2.8, 3.6, K, N) + p(`M${x - 4} ${y + 7}q4 5 8 0`);
  const hat = el(50, 70, 46, 15, '#ffdc6b') + p('M24 68Q22 24 50 22t26 46q-26 12-52 0z', '#ffdc6b') + p('M23 56q27 12 54 0l0 12q-27 12-54 0z', '#ff4d6d') + p('M36 34q-4 6-5 14', 'none', W(4, '#fff3b8'));
  const tree = p('M41 58h18l4 36H37z', '#a86a3a') + p('M50 5q20-1 23 15q19 4 17 21q-2 19-22 17q-6 10-18 8q-12 2-18-8q-20 2-22-17Q8 24 27 20Q30 4 50 5z', '#5cc04a') + p('M34 24q4-9 14-9', 'none', W(5, '#a5e58f')) + [[34, 42], [56, 32], [70, 44]].map(a => el(a[0], a[1], 5, 5, '#ff5a5a', W(2))).join('');
  const star = p('M50 5l13.500 28.500 31 4-22.500 21.500 5.500 31-27.500-15-27.500 15 5.500-31L5.500 37.500l31-4z', '#ffd23f') + face(50, 48, 9);
  const house = p('M70 24V10h11v24z', '#c98a4b') + p('M16 46h68v46H16z', '#fff0c9') + p('M6 50L50 10L94 50z', '#ff5a5a') + p('M42 92V66q0-8 8-8t8 8v26z', '#8a5a34') + p('M23 58h13v13H23zM64 58h13v13H64z', '#8fdcff') + el(54, 78, 1.8, 1.8, '#ffd23f', N);
  const dish = el(50, 54, 46, 36, '#7fb4ff') + el(50, 54, 38, 29, '#fff') + el(50, 54, 25, 18, '#eaf3ff', W(2, '#a9c9ee')) + p('M20 46q4-10 14-14', 'none', W(4, '#d5e6fb'));
  const boat = p('M48 8v58', 'none', W(5)) + p('M53 10Q82 34 86 60H53z', '#ff5a5a') + p('M43 18Q24 38 18 60h25z', '#ffd23f') + p('M6 66h88q-6 24-22 24H28Q12 90 6 66z', '#a86a3a') + p('M0 92q9-7 17 0t17 0t17 0t17 0t17 0t15 0', 'none', W(5, '#3f9cf5'));
  const goat = p('M36 26Q30 4 12 6q14 8 13 26zM64 26Q70 4 88 6q-14 8-13 26z', '#d9b98a') + p('M27 38Q8 32 4 44q10 10 25 6zM73 38q19-6 23 6q-10 10-25 6z', '#fff') + p('M40 78q10 26 20 0z', '#e8e2ee') + p('M28 30q22-16 44 0q4 18-6 34q-2 18-16 18T34 64q-10-16-6-34z', '#fff') + p('M42 22q8 14 16 0q-1 14-8 16q-7-2-8-16z', '#e8e2ee', W(2)) + [-1, 1].map(s => el(50 + s * 11, 46, 4.5, 5.5, K, N) + el(51 + s * 11, 44, 1.6, 1.8, '#fff', N)).join('') + p('M44 66l6 4l6-4M50 70v4M43 75q7 5 14 0');
  const moon = p('M62 6Q22 10 20 50t42 44Q92 92 92 74Q58 78 56 48Q56 20 76 10Q70 5 62 6z', '#ffe27a') + el(38, 46, 3.4, 4.4, K, N) + p('M36 62q8 7 14 0') + el(32, 57, 4.500, 3, '#ffb37a', N);
  const spoon = T('rotate(38 50 50)', p('M45 44h10l3 46q0 8-8 8t-8-8z', '#c3cbdb') + el(50, 24, 18, 24, '#dde3ee') + el(50, 23, 11.5, 16.5, '#b4bdd0', W(2, '#97a2b8')) + el(45, 16, 3, 6, '#fff', N));
  const bear = A.teddy.replace(/#c98a52/g, '#8f5c38').replace(/#b87a45/g, '#7c4c2c');
  const chair = p('M26 6h48v46H26z', '#ff9f43') + p('M35 15h30v28H35z', '#ffcf94') + p('M20 62h10v34H20zM70 62h10v34H70z', '#c9702a') + p('M32 62h8v24h-8zM60 62h8v24h-8z', '#a85a20') + p('M24 50h52l8 14H16z', '#ffb765');
  const fox = p('M16 44L12 6l28 18zM84 44L88 6L60 24z', '#ff8a3d') + p('M20 30L18 15l12 9zM80 30l2-15l-12 9z', '#4a4456', N) + p('M12 46Q20 18 50 18t38 28Q74 74 50 92Q26 74 12 46z', '#ff8a3d') + p('M14 48q22-2 30 18l6 24Q26 74 14 48zM86 48q-22-2-30 18l-6 24Q74 74 86 48z', '#fff', N) + p('M12 46Q20 18 50 18t38 28Q74 74 50 92Q26 74 12 46z') + el(34, 48, 4.5, 5.5, K, N) + el(66, 48, 4.500, 5.5, K, N) + el(35.5, 46, 1.6, 1.8, '#fff', N) + el(67.5, 46, 1.6, 1.8, '#fff', N) + el(50, 87, 6, 5, K, N);
  const cube = p('M18 42l64 0v48H18z', '#e0a868') + p('M18 42L4 26l34-6l12 22zM82 42l14-16l-34-6l-12 22z', '#f3cb94') + p('M38 20h24L50 42z', '#a87440') + p('M44 42h12v18H44z', '#fff3df');
  const king = p('M22 40q0 44 28 56q28-12 28-56z', '#b87a45') + el(50, 50, 28, 23, '#ffdcb8') + p('M22 34L16 6l18 14L50 3l16 17L84 6l-6 28z', '#ffd23f') + el(50, 14, 3, 3, '#ff4d6d', W(2)) + p('M22 34h56v9H22z', '#ffd23f') + el(36, 38.500, 2.5, 2.5, '#3f8cff', N) + el(50, 38.500, 2.5, 2.5, '#ff4d6d', N) + el(64, 38.500, 2.5, 2.5, '#3f8cff', N) + el(39, 53, 3.4, 4.400, K, N) + el(61, 53, 3.4, 4.400, K, N) + p('M50 64q-10-8-22 0q2 22 22 28q20-6 22-28q-12-8-22 0z', '#b87a45') + p('M43 72q7 7 14 0z', '#ff7f8f') + el(50, 60, 4.5, 3.5, '#ffc08f');
  const ring = el(50, 64, 30, 30, '#ffd23f') + el(50, 64, 20, 20, '#fffaf0') + p('M30 20l10-12h20l10 12L50 42z', '#7fe0ff') + p('M30 20h40M40 8l4 12l6 22l6-22l4-12', 'none', W(2)) + p('M18 14l-8-5M82 14l8-5M20 32l-8 4M80 32l8 4', 'none', W(4, '#ffb52e'));
  const sn = 'M80 86H30q-16 0-16-13t16-13h36q16 0 16-13t-14-14H42';
  const snake = p(sn, 'none', W(22)) + p(sn, 'none', W(16, '#6cc94f')) + p(sn, 'none', W(5, '#ffe27a') + ' stroke-dasharray="1 13"') + p('M18 34q-10 0-13-5M18 34q-9 2-12 8', 'none', W(3, '#ff4d6d')) + el(34, 30, 20, 16, '#6cc94f') + el(27, 25, 5, 6, '#fff', W(2)) + el(26, 26, 2.4, 3, K, N) + el(41, 24, 5, 6, '#fff', W(2)) + el(40, 25, 2.4, 3, K, N) + p('M22 37q8 5 18 0');

  const PIC = { hat, tree, star, car, house, dish, boat, goat, moon, spoon, bear, chair, fox, box: cube, king, ring, snake, train, rain }, pic = w => svg(PIC[w] || w);
  // từ hỏi: [từ cùng vần, mức, số chữ cái cuối tô màu của hai từ, nghĩa]
  const R = {
    cat: ['hat', 0, 2, 2, 'mèo, mũ'], bee: ['tree', 0, 2, 2, 'ong, cây'], star: ['car', 0, 2, 2, 'sao, ô tô'], mouse: ['house', 0, 4, 4, 'chuột, nhà'], dog: ['frog', 0, 2, 2, 'chó, ếch'], fish: ['dish', 0, 3, 3, 'cá, cái đĩa'],
    goat: ['boat', 1, 3, 3, 'dê, thuyền'], moon: ['spoon', 1, 3, 3, 'trăng, thìa'], bear: ['chair', 1, 3, 3, 'gấu, ghế'],
    fox: ['box', 2, 2, 2, 'cáo, hộp'], king: ['ring', 2, 3, 3, 'vua, nhẫn'], snake: ['cake', 2, 3, 3, 'rắn, bánh kem'], train: ['rain', 2, 3, 3, 'tàu hỏa, mưa'],
  };
  // thẻ nhiễu bỏ những từ dễ lẫn: cùng âm đầu, vần gần giống, hoặc hay đi đôi với từ hỏi (mèo với chuột, chó với nhà)
  const NOT = { cat: 'car cake boat', bee: 'boat box', star: 'spoon chair', mouse: 'hat', dog: 'dish house box', fish: 'frog boat ring', goat: 'spoon box hat', moon: 'boat rain', bear: 'boat box car tree', fox: 'frog boat', king: 'car cake dish spoon', snake: 'spoon rain', train: 'tree cake car spoon' };
  const foil = (k, n, ps) => G.shuffle(ps.filter(j => j !== k && !NOT[k].split(' ').includes(R[j][0]))).slice(0, n);
  const says = w => EN(cap(w) + '.'), askR = k => EN(`What rhymes with ${k}?`), toldR = k => [EN(`${cap(k)}, ${R[k][0]}!`), EN('They rhyme!')], wrongR = (j, k) => [EN(cap(k) + '!'), says(R[j][0]), EN("They don't rhyme.")];
  const tint = (w, n) => `${w.slice(0, -n)}<b>${w.slice(-n)}</b>`;
  game({
    id: 'be_rhyme', zone: 'en', title: 'Hai Từ Cùng Vần', icon: '🎩', skill: 'ph.be_van', tile: T('translate(8 20) scale(.8)', A.cat) + T('translate(18 -14) scale(.62)', hat), color: '#ffe3a0', items: Object.fromEntries(Object.keys(R).map(k => [k, { lv: R[k][1] }])),
    bg: meadow('#fff0d2', '#bfe6a4', '#90d27a'),
    css: `.be_rhyme .BK-main{padding-bottom:58px}.be_rhyme .BK-row{gap:24px}.BY-t{width:256px;height:256px;border-radius:50%;background:#ffe9a8;border:7px solid ${K};display:flex;align-items:center;justify-content:center;animation:BK-in .5s backwards}.BY-t svg{width:182px;height:182px}.BY-c{animation:none}.BY-hi{animation:BY-hi .7s ease-in-out!important;background:#ffe9a8!important}
.BY-p{display:flex;gap:60px}.BY-p>div{display:flex;flex-direction:column;align-items:center;gap:34px;animation:BY-j .75s cubic-bezier(.3,0,.5,1) infinite}.BY-p svg{width:310px;height:310px}.BY-p span{font-size:64px;font-weight:900;line-height:1;background:#fffaf0;border:6px solid ${K};border-radius:50px;padding:12px 40px 6px}.BY-p b{color:#e8304f}
@keyframes BY-hi{40%{transform:scale(1.13) translateY(-10px)}}@keyframes BY-j{0%,100%{transform:scale(1.04,.95)}45%{transform:translateY(-52px)}}`,
    hello: [EN('Big, pig!'), 'Hai từ này nghe giống nhau ở cuối. Con tìm thêm với Teddy nhé!'], end: [EN('You found all the rhymes!'), 'Tai Bean giỏi quá!'],
    label: k => `${k}, ${R[k][0]} (${R[k][4]})`, art: k => PIC[R[k][0]] || R[k][0], told: toldR, wrong: wrongR,
    lines: [...Object.keys(R).flatMap(k => [EN(cap(k) + '!'), askR(k), says(R[k][0])])],
    card: k => { const j = foil(k, 1, Object.keys(R))[0], o = i => ({ html: svg(PIC[R[i][0]] || R[i][0], 150), say: [says(R[i][0])] }); return { ask: [EN(cap(k) + '!'), askR(k)], show: svg(PIC[k] || k, 200), opts: [{ ...o(k), ok: true }, o(j)], why: toldR(k), brief: toldR(k) }; },
    play: async (c, k, lv) => {
      const t = G.el('div', 'BY-t', pic(k)), row = G.el('div', 'BK-row has-scene'), hi = e => { e.classList.remove('BY-hi'); void e.offsetWidth; e.classList.add('BY-hi'); };
      c.main.append(t, row); c.lock([c.ear], true);
      const btns = G.shuffle([k, ...foil(k, lv > 0 ? 2 : 1, Object.keys(R).filter(x => R[x][1] <= lv))]).map(j => { const b = G.el('button', 'BK-c BY-c', pic(R[j][0])); b._k = j; b.setAttribute('aria-label', R[j][0]); b.disabled = true; b.style.visibility = 'hidden'; row.appendChild(b); return b; });
      await c.nap(450); hi(t); await c.say(EN(cap(k) + '!'));
      // đọc tên từng thẻ khi thẻ hiện ra: bé phải nghe được cả hai từ thì mới so vần được
      for (const b of btns) { b.style.visibility = ''; b.classList.add('g-locked'); hi(b); await c.say(says(R[b._k][0])); await c.nap(150); }
      btns.forEach(b => b.classList.remove('BY-hi')); hi(t);
      const ask = [askR(k)], left = btns.slice();
      const wait = c.choose(k, btns, ask, { wrong: (j, q) => { left.splice(left.findIndex(b => b._k === j), 1); ask.splice(1, 9, ...left.map(b => says(R[b._k][0]))); return wrongR(j, q); } });
      ask.push(...btns.map(b => says(R[b._k][0])));                   // choose() đã đọc câu đầu; từ lần sau (🔊, ngồi yên, chạm sai) đọc thêm tên các thẻ còn lại
      const first = await wait;
      c.main.innerHTML = ''; G.sfx('pop');
      c.main.appendChild(G.el('div', 'BY-p', [[k, R[k][2]], [R[k][0], R[k][3]]].map(([w, n]) => `<div>${pic(w)}<span>${tint(w, n)}</span></div>`).join('')));
      await c.nap(500); await c.say(toldR(k)); await c.nap(700);
      return first;
    },
  });
})();


// ===== Trò của Bean: gia đình gấu của Teddy (tiếng Anh). Nghe tên, chọn đúng người, người đó mở cửa sổ chào; cuối lượt cả nhà chụp ảnh. =====
(function () {
  const { A, S, K, EN, el, p, svg, game, meadow, note, noise } = G.BK, N = '';
  Object.assign(G.learn.SKILLS, { 'en.be_giadinh': 'Gia đình (tiếng Anh)' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const thin = S.replace('"3"', '"2.2"');

  // ---------- hình: đầu và vai, khung 100x100
  const eye = (r = 5, dx = 13, y = 44) => [-1, 1].map(s => el(50 + s * dx, y, r, r * 1.15, K, N) + el(50 + s * dx + 1.5, y - 2, r * .36, r * .36, '#fff', N)).join('');
  const nose = el(50, 54, 5.5, 4, K, N), grin = p('M39 61q11 13 22 0z', '#ff7f8f'), blush = el(24, 56, 5, 3.4, '#ff9fb2', N) + el(76, 56, 5, 3.4, '#ff9fb2', N);
  const face = (fur, inEar = '#ffcfa0', muz = '#ffe9cc') => [el(22, 22, 14, 14, fur) + el(78, 22, 14, 14, fur) + el(22, 23, 7, 7, inEar, N) + el(78, 23, 7, 7, inEar, N), el(50, 50, 38, 36, fur) + el(50, 61, 18, 15, muz, N)];
  const bust = (cloth, back, fur, front, over = '', ear) => { const [e, h] = face(fur, ear); return p('M10 100Q8 68 50 66Q92 68 90 100z', cloth) + over + T('translate(12 0) scale(.76)', back + e + h + front); };
  const glasses = [-1, 1].map(s => el(50 + s * 14, 45, 11.5, 11.5, 'rgba(255,255,255,.75)', S.replace(K, '#c2417c'))).join('') + p('M46 43q4-3 8 0', 'none', S.replace(K, '#c2417c'));
  const FUR = { daddy: '#a4683a', mummy: '#d99a5c', brother: '#c98a52', sister: '#e0a96e', baby: '#f3cf9f', grandma: '#cdb9a6', grandpa: '#b3a08f' };
  Object.assign(A, {
    // bố: tóc ngắn, râu quai nón, áo sơ mi xanh
    fam_daddy: bust('#4f86d9', '', FUR.daddy, p('M14 56Q18 92 50 92T86 56Q80 66 70 58Q60 48 50 52Q40 48 30 58Q20 66 14 56z', '#4a2c18') + el(50, 65, 12, 8, '#ffe0c0', N) + p('M40 63q10 11 20 0z', '#ff7f8f') + eye(5, 14, 42) + el(50, 54, 6.5, 4.6, K, N) + p('M27 32q7-5 14-1M59 31q7-4 14 1', 'none', S.replace('"3"', '"5"').replace(K, '#4a2c18')) + p('M24 24Q30 4 50 8q22-6 27 16q-12-6-18-2q-8-6-16 0q-10-4-19 2z', '#4a2c18'),
      p('M34 70l16 14l16-14l6 8l-14 14l-8-8l-8 8l-14-14z', '#fff', thin) + el(50, 96, 2, 2, '#fff', N)),
    // mẹ: tóc dài, hoa tai, áo tím
    fam_mummy: bust('#9a68dc', p('M50 6Q2 4 4 60q0 30-8 40q18 8 34-4h40q16 12 34 4q-8-10-8-40Q98 4 50 6z', '#7a3b1e'), FUR.mummy, eye(5, 14, 47) + el(50, 56, 5, 3.8, K, N) + p('M39 63q11 13 22 0z', '#ff5a7a') + blush + p('M12 50Q10 8 50 8t38 42Q80 26 58 20Q40 36 12 50z', '#7a3b1e') + el(13, 66, 4.5, 4.5, '#ffd23f') + el(87, 66, 4.5, 4.5, '#ffd23f'),
      p('M36 70q14 22 28 0', '#ffe9cc', thin)),
    // anh trai: mũ lưỡi trai đỏ, áo kẻ sọc
    fam_brother: bust('#fff', '', FUR.brother, eye(5.4, 13, 50) + el(50, 58, 5.5, 4, K, N) + p('M39 65q11 13 22 0z', '#ff7f8f') + blush + p('M14 36Q14 4 50 3t36 33q-36-9-72 0z', '#ff4d4d') + p('M50 3v28', 'none', thin) + p('M20 38Q52 22 100 34q6 9-6 10Q56 34 20 38z', '#d92f3f') + el(50, 4, 4, 3, '#ffd23f'),
      p('M11 86q39-9 78 0l1 9q-40-9-80 0z', '#39b36b', N) + p('M24 75q26-7 52 0l7 5q-33-8-66 0z', '#39b36b', N) + p('M10 100Q8 68 50 66Q92 68 90 100z')),
    // chị gái: hai bím tóc nơ vàng, yếm xanh lá mạ
    fam_sister: bust('#ffd6e6', p('M12 36Q-16 44-8 66q-10 12 2 26q12-6 12-22q10-14 8-30zM88 36q28 8 20 30q10 12-2 26q-12-6-12-22q-10-14-8-30z', '#3b2a4a'), FUR.sister, eye(5.4, 13, 48) + el(50, 56, 5, 3.8, K, N) + p('M39 63q11 13 22 0z', '#ff7f8f') + blush + p('M13 44Q14 10 50 10t37 34Q74 34 66 24q-6 8-16 8t-16-8Q26 34 13 44z', '#3b2a4a') + [-1, 1].map(s => T(`translate(${50 + s * 44} 40)`, p('M0 0L-13-9v18zM0 0L13-9v18z', '#ffd23f') + el(0, 0, 4, 4, '#ff9f2f'))).join(''),
      p('M30 80h40v20H30z', '#2fb5a8', thin) + p('M32 80l-3-9M68 80l3-9', 'none', S.replace('"3"', '"6"').replace(K, '#2fb5a8'))),
    // em bé: nhỏ xíu, mũ trùm trắng, núm vú giả, quấn khăn
    fam_baby: T('translate(15 28) scale(.7)', p('M12 100Q0 62 50 62T88 100Q50 112 12 100z', '#bfe9ff') + p('M30 72q20 14 40 0M26 88q24 14 48 0', 'none', thin) + el(50, 32, 43, 40, '#fff') + [-1, 1].map(s => el(50 + s * 32, 0, 13, 13, '#fff') + el(50 + s * 32, 1, 6, 6, '#ffc9d3', N)).join('') + el(50, 38, 33, 30, FUR.baby) + p('M50 9q-8 8 0 12q8 2 5-5', 'none', S.replace(K, '#a8713f')) + el(36, 36, 6.5, 8, K, N) + el(64, 36, 6.5, 8, K, N) + el(38, 33, 2.4, 2.8, '#fff', N) + el(66, 33, 2.4, 2.8, '#fff', N) + el(26, 47, 5.5, 4, '#ff9fb2', N) + el(74, 47, 5.5, 4, '#ff9fb2', N) + el(50, 44, 4, 3, K, N) + el(50, 55, 13, 8.5, '#5bb8f5') + el(50, 56, 6, 6, '#ffd23f')),
    // bà: búi tóc bạc, kính tròn, khăn choàng hồng
    fam_grandma: T('translate(6 12) scale(.88)', bust('#ff9fc0', el(50, 0, 17, 14, '#eef0f6'), FUR.grandma, p('M13 46Q12 10 50 10t37 36Q78 24 50 24T13 46z', '#eef0f6') + p('M32 18q6-6 14-7M56 12q10 0 14 6', 'none', thin.replace(K, '#a9adc0')) + glasses + eye(4.4, 14, 46) + el(50, 57, 5, 3.6, K, N) + p('M40 65q10 9 20 0') + blush,
      p('M12 84Q30 70 50 92Q70 70 88 84l2 16H10z', '#c2417c', thin) + el(50, 92, 4.5, 4.5, '#ffd23f', thin), '#f3d9cc')),
    // ông: mũ nồi xanh, ria và lông mày bạc, áo len nâu
    fam_grandpa: bust('#5f8f4e', '', FUR.grandpa, eye(4.6, 14, 50) + p('M25 41q8-7 15-1M60 40q8-6 15 1', 'none', S.replace('"3"', '"7"').replace(K, '#fff')) + p('M42 71q8 7 16 0', '#ff7f8f') + p('M50 60Q38 54 20 70Q36 78 50 68Q64 78 80 70Q62 54 50 60z', '#fff') + el(50, 56, 7, 5, K, N) + T('translate(0 -5)', p('M10 32Q14 0 54 0q36 2 36 32q-40-10-80 0z', '#7b6bb5') + p('M8 34q42-14 84 0q-2 7-10 5q-32-9-64 0q-10 2-10-5z', '#5a4b94')),
      p('M36 70l14 24l14-24', '#fff', thin) + p('M42 74l8 5l8-5v12l-8-5l-8 5z', '#ff5a5a', thin), '#ead9cc'),
    fam_teddy: p('M10 100Q8 68 50 66Q92 68 90 100z', '#c98a52') + T('translate(12 0) scale(.76)', A.teddy_happy) + p('M28 66q22 11 44 0l-2 11q-20 9-40 0z', '#ff5a5a'),
  });

  const F = {
    mummy: { lv: 0, n: 'Mummy', vi: 'Mẹ', sim: ['grandma', 'sister'], f: 660 }, daddy: { lv: 0, n: 'Daddy', vi: 'Bố', sim: ['grandpa', 'brother'], f: 330 },
    baby: { lv: 0, n: 'the baby', vi: 'Em bé', sim: ['brother', 'sister'], f: 1050 },
    brother: { lv: 0, n: 'my brother', vi: 'Anh trai', sim: ['daddy', 'sister'], f: 780 }, sister: { lv: 0, n: 'my sister', vi: 'Chị gái', sim: ['mummy', 'brother'], f: 880 },
    grandma: { lv: 1, n: 'Grandma', vi: 'Bà', sim: ['mummy', 'grandpa'], f: 560 }, grandpa: { lv: 2, n: 'Grandpa', vi: 'Ông', sim: ['daddy', 'grandma'], f: 280 },
  };
  // em bé cũng là em của Teddy, nên không làm thẻ nhiễu khi hỏi anh trai, chị gái
  const clear = (j, k) => !(j === 'baby' && (k === 'brother' || k === 'sister'));
  const ALL = Object.keys(F), HELLO = EN('Hello, Teddy!'), HOME = [EN('Everybody is home!'), 'Cả nhà về đủ rồi! Con chạm máy ảnh để chụp hình nhé.'], PHOTO = [EN('This is my family!'), EN('I love my family!')];

  const heart = 'M0 14C-10-14-48-6-40 24Q-32 46 0 66Q32 46 40 24C48-6 10-14 0 14z';
  // ---------- ngôi nhà bảy cửa sổ, khung 620x660
  const WIN = { sister: [177, 84], brother: [323, 84], mummy: [72, 248], baby: [250, 248], daddy: [428, 248], grandma: [72, 446], grandpa: [428, 446] }, W = 120;
  const paw = f => `<g class="BF-paw">${p('M0 34Q-4 10 2 2Q12-8 21 2Q25 12 19 36z', f) + el(11, 9, 5.5, 5, '#ffe0c0', N)}</g>`;
  const win = (k, home) => { const [x, y] = WIN[k]; return `<g class="BF-w${home ? ' in' : ''}" data-w="${k}" transform="translate(${x} ${y})"><rect width="${W}" height="${W}" rx="10" fill="#ffe89a"/>
<g clip-path="url(#BF-clip)"><g class="BF-man"><g transform="translate(-1 ${k === 'baby' ? 4 : 14}) scale(${k === 'baby' ? 1.12 : 1.06})">${A['fam_' + k]}</g><g transform="translate(94 ${k === 'baby' ? 78 : 70})">${paw(FUR[k])}</g></g>
<g class="BF-sh l"><rect x="0" y="0" width="60" height="120" fill="#4fb7c9" ${S}/>${p('M12 22h36M12 42h36M12 62h36M12 82h36M12 102h36', 'none', S.replace(K, '#2f8fa3'))}</g><g class="BF-sh r"><rect x="60" y="0" width="60" height="120" fill="#4fb7c9" ${S}/>${p('M72 22h36M72 42h36M72 62h36M72 82h36M72 102h36', 'none', S.replace(K, '#2f8fa3'))}</g></g>
<rect width="${W}" height="${W}" rx="10" fill="none" stroke="#fff" stroke-width="9"/><rect x="-5" y="-5" width="${W + 10}" height="${W + 10}" rx="13" fill="none" ${S}/><rect x="-12" y="${W}" width="${W + 24}" height="15" rx="5" fill="#fff" ${S}/></g>`; };
  const house = inside => `<svg viewBox="0 0 620 660" class="BF-house"><defs><clipPath id="BF-clip"><rect width="${W}" height="${W}" rx="10"/></clipPath></defs>
<rect x="462" y="14" width="56" height="120" fill="#d9705a" ${S}/><rect x="454" y="6" width="72" height="20" rx="5" fill="#fff" ${S}/>
<rect x="40" y="215" width="540" height="425" rx="8" fill="#ffdca8" ${S}/>${p('M42 412h536', 'none', S.replace('"3"', '"9"').replace(K, '#f2bd7c'))}
${p('M10 228L132 44Q140 34 154 34H466Q480 34 488 44L610 228z', '#ff7a5c')}${p('M118 84q12 12 24 0M96 122q12 12 24 0M480 122q12 12 24 0M500 160q12 12 24 0M70 162q12 12 24 0', 'none', S.replace(K, '#d9553a'))}
<g class="BF-door"><path d="M252 640V492q0-46 58-46t58 46v148z" fill="#8a5a34" ${S}/>${el(350, 560, 6, 6, '#ffd23f')}${T('translate(310 486) scale(.62)', p(heart, '#ff7a9a', S.replace('"3"', '"4.8"')))}</g><rect x="234" y="638" width="152" height="18" rx="6" fill="#e9dcc6" ${S}/>
${ALL.map(k => win(k, inside.includes(k))).join('')}
${[[36, 0], [584, 1]].map(([x, i]) => T(`translate(${x} 628)`, el(0, 0, 34, 28, '#4fae4a') + [[-14, -6], [8, -12], [14, 8], [-6, 10]].map(a => el(a[0], a[1], 5, 5, i ? '#ffd23f' : '#ff7ab0', thin)).join(''))).join('')}</svg>`;

  // ---------- ảnh cả nhà, khung 860x520
  const ROW = [['grandpa', -8, 74, 2.3, '#5f8f4e'], ['daddy', 166, 12, 2.7, '#4f86d9'], ['mummy', 400, 28, 2.55, '#9a68dc'], ['grandma', 604, 58, 2.45, '#c2417c'], ['brother', 2, 306, 2.2], ['teddy', 206, 306, 2.2], ['baby', 412, 276, 2.5], ['sister', 624, 306, 2.2]];
  const torso = c => p('M10 97h80v110H10z', c, N) + p('M10 97v110M90 97v110');
  const photo = `<svg viewBox="0 0 860 520" class="BF-photo"><defs><clipPath id="BF-ph"><rect width="860" height="520" rx="14"/></clipPath></defs><g clip-path="url(#BF-ph)"><rect width="860" height="520" fill="#bfe9ff"/>${p('M0 330q200-80 430-30t430-20v250H0z', '#9be07f', N)}
${ROW.map(([k, x, y, s, c], i) => `<g class="BF-pop" style="animation-delay:${i * .09}s">${T(`translate(${x} ${y}) scale(${s})`, A['fam_' + k] + (!c ? '' : k === 'grandma' ? T('translate(6 12) scale(.88)', torso(c)) : torso(c)))}</g>`).join('')}</g></svg><svg viewBox="-60 -20 120 100" class="BF-heart">${p(heart, '#ff4d6d', S.replace('"3"', '"5"'))}${el(-20, 16, 5, 8, '#ffc0cc', N)}</svg>`;
  const camera = p('M32 26l6-12h24l6 12z', '#5a4b94') + p('M8 34q0-8 8-8h68q8 0 8 8v42q0 8-8 8H16q-8 0-8-8z', '#7b6bb5') + el(50, 55, 23, 23, '#fff') + el(50, 55, 15, 15, '#5bb8f5') + el(45, 49, 4.5, 4.5, '#fff', N) + el(80, 38, 5, 4, '#ffd23f');

  game({
    id: 'be_family', zone: 'me', title: 'Gia Đình Teddy', icon: '🏡', skill: 'en.be_giadinh', tile: 'fam_grandma', color: '#ffd6e6', items: F,
    bg: meadow('#ffe9c4', '#b8e08a', '#8fce5f'),
    css: `.BF{position:relative;width:1000px;height:668px;flex:none}.BF-house{position:absolute;left:0;top:0;width:627px;height:668px;overflow:visible}
.BF-col{position:absolute;left:648px;top:0;width:236px;height:660px;display:flex;flex-direction:column;justify-content:center;gap:22px}
.BF-col .BK-c{width:236px;height:200px;border-radius:38px}.BF-col .BK-c>svg{width:176px;height:176px}.BF-col.two{gap:36px}.BF-col.two .BK-c{height:262px}.BF-col.two .BK-c>svg{width:214px;height:214px}
.BF-sh{transition:transform .5s ease-in-out;transform-box:fill-box}.BF-sh.l{transform-origin:0 50%}.BF-sh.r{transform-origin:100% 50%}.BF-w.in .BF-sh{transform:scaleX(0)}
.BF-man{transform:translateY(130px);transition:transform .6s cubic-bezier(.3,1.5,.6,1) .3s}.BF-w.in .BF-man{transform:none}
.BF-paw{transform-box:fill-box;transform-origin:50% 100%}.BF-w.in .BF-paw{animation:BF-wave .45s ease-in-out infinite alternate}
.BF-w.kn .BF-sh{animation:BF-kn .16s linear 6 alternate}.BF-door{transform-box:fill-box;transform-origin:0 50%}.BF-door.kn{animation:BF-dr .12s linear 8 alternate}
.BF-w.new>rect:last-of-type{fill:#ffd23f}
.BF-snap{position:absolute;left:640px;top:210px;width:250px;height:250px}
.BF-frame{position:relative;box-sizing:border-box;width:880px;margin-right:96px;border:16px solid #fff;border-radius:26px;box-shadow:0 0 0 5px ${K},0 12px 0 5px rgba(43,33,64,.25);background:#fff;transform:rotate(-1.5deg);animation:BK-in .5s backwards}.BF-photo{display:block;width:100%}
.BF-pop{animation:BF-pop .5s backwards}.BF-heart{position:absolute;right:-40px;top:-54px;width:150px;animation:BF-heart .7s ease-in-out infinite alternate}
.BF-flash{position:absolute;inset:-200px -300px;background:#fff;pointer-events:none;z-index:9;animation:BF-flash .7s forwards}
@keyframes BF-wave{from{transform:rotate(-16deg)}to{transform:rotate(20deg)}}@keyframes BF-kn{from{transform:scaleX(1)}to{transform:scaleX(.86)}}@keyframes BF-dr{from{transform:skewY(0)}to{transform:skewY(1.6deg) scaleX(.96)}}
@keyframes BF-pop{from{transform:translateY(120px)}}@keyframes BF-heart{from{transform:scale(.92) rotate(6deg)}to{transform:scale(1.1) rotate(12deg)}}@keyframes BF-flash{to{opacity:0}}`,
    hello: 'Cốc cốc! Cả nhà Teddy về chơi. Con tìm giúp Teddy nhé.', end: [EN('Bye bye, family!'), 'Bean biết hết cả nhà Teddy rồi!'],
    ask: k => [EN(`Where is ${F[k].n}?`)], label: k => `${F[k].n.replace(/^(my|the) /, '')} (${F[k].vi.toLowerCase()})`, art: k => 'fam_' + k,
    told: k => [EN(`It's ${F[k].n}!`), F[k].vi + ' của Teddy!'], wrong: j => [EN(`That's ${F[j].n}.`), F[j].vi + '.'], lines: [HELLO, ...HOME, ...PHOTO],
    // hai người dễ lẫn nhau thì không làm thẻ nhiễu ở mức dễ
    others: (k, n, ps) => { const far = ps.filter(x => x !== k && clear(x, k) && !F[k].sim.includes(x)); return [...G.shuffle(far), ...G.shuffle(F[k].sim.filter(x => ps.includes(x)))].slice(0, n); },
    play: async (c, k, lv) => {
      const inside = c.fam = c.fam || [], pool = ALL.filter(x => F[x].lv <= lv && x !== k && clear(x, k));
      const near = F[k].sim.filter(x => pool.includes(x)), rest = G.shuffle(pool.filter(x => !near.includes(x)));
      const list = G.shuffle([k, ...(lv === 0 ? rest.slice(0, 1) : lv === 1 ? [...G.shuffle(near).slice(0, 1), ...rest].slice(0, 2) : [...near, ...rest].slice(0, 2))]);
      const box = G.el('div', 'BF', house(inside)), col = G.el('div', 'BF-col' + (list.length < 3 ? ' two' : '')); box.appendChild(col); c.main.appendChild(box);
      const w = j => box.querySelector(`[data-w="${j}"]`), door = box.querySelector('.BF-door');
      const btns = list.map((j, i) => { const b = G.el('button', 'BK-c', svg('fam_' + j)); b._k = j; b.disabled = true; b.style.animationDelay = .5 + i * .12 + 's'; col.appendChild(b); return b; });
      c.ear.disabled = true; c.mood('wow'); door.classList.add('kn'); w(k).classList.add('kn');
      for (let i = 0; i < 3; i++) { note(170, .09, 'square', .25, 90); noise(.05, 500, .25); await c.nap(230); }
      const first = await c.choose(k, btns, [EN(`Where is ${F[k].n}?`)]);
      const enter = j => { w(j).classList.add('in'); note(F[j].f, .16, 'triangle', .3, F[j].f * 1.4); inside.push(j); };
      enter(k); w(k).classList.add('new'); await c.nap(650);
      await c.say(HELLO); await c.say([EN(`It's ${F[k].n}!`), F[k].vi + ' của Teddy!']);
      c.n = (c.n || 0) + 1;
      if (c.n < 5) return first;

      // câu cuối: những người còn lại cũng về, rồi chụp ảnh cả nhà
      w(k).classList.remove('new'); col.remove();
      for (const j of ALL.filter(x => !inside.includes(x))) { enter(j); await c.nap(450); }
      const snap = G.el('button', 'BK-c BF-snap', svg(camera)); snap.disabled = true; box.appendChild(snap);
      await c.say(HOME);
      snap.disabled = false; snap.dataset.count = '1'; snap.classList.add('glow');
      const tap = new Promise(r => { snap.onclick = r; snap.onpointerup = e => { if (!e.isPrimary) r(); }; });
      await c.guard(Promise.race([tap, G.sleep(12000)]));                     // bé không chạm thì máy tự chụp
      delete snap.dataset.count; snap.disabled = true;
      noise(.12, 3000, .3); G.sfx('pop'); c.main.innerHTML = '';
      const fr = G.el('div', 'BF-frame', photo); c.main.append(fr, G.el('div', 'BF-flash'));
      await c.nap(900); G.sfx('star'); await c.say(PHOTO); await c.nap(1200);
      return first;
    },
  });
})();


// ===== Trò của Bean: thả đồ vào nước, đoán nổi hay chìm =====
// Đoán khác kết quả không phải là sai: đồ vẫn rơi xuống nước cho bé thấy, rồi đọc điều vừa thấy.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_noichim': 'Nổi và chìm' });
  const N = '', T = (t, a) => `<g transform="${t}">${a}</g>`, W = S.replace(K, '#fff');
  Object.assign(A, {
    BFL_leaf: p('M8 60Q26 34 56 38Q82 42 92 60Q72 76 44 74Q22 72 8 60z', '#5cc04a') + p('M92 60H20M40 60L32 47M56 60L50 44M72 60L66 48M40 60l-6 9M56 60l-4 12M72 60l-6 10', 'none', S.replace('"3"', '"2.5"').replace(K, '#2f7d2a')) + p('M92 60l8-7', 'none', S.replace('"3"', '"5"').replace(K, '#2f7d2a')),
    BFL_wood: p('M14 34L28 22H94V64L82 78H14z', '#c98a4b') + p('M14 34H82V78H14z', '#e3ab68') + p('M82 34L94 22V64L82 78z', '#b87838') + p('M22 48q18-7 32 0t20 0M22 63q14 6 28 0t24 1', 'none', S.replace('"3"', '"2.5"').replace(K, '#a86a30')),
    BFL_boat: p('M50 12L76 56H24z', '#fff') + p('M50 12V56H24z', '#dfeaf7') + p('M4 48L28 58L50 48L72 58L96 48L78 86H22z', '#fff') + p('M50 48L72 58L96 48L78 86H50z', '#dfeaf7'),
    BFL_stone: p('M10 84Q2 62 20 48Q28 28 52 28Q74 26 84 48Q98 62 90 84Q50 94 10 84z', '#a3a8b5') + p('M26 56q6-16 24-18', 'none', W.replace('"3"', '"5"')) + p('M58 58l10 8l-4 9M30 74l10-4', 'none', S.replace(K, '#6d7282')),
    BFL_key: p('M46 54H94V76H86V66H79V74H71V66H46z', '#ffc93a') + `<path fill-rule="evenodd" d="M28 34a26 26 0 1 0 .1 0zM26 49a11 11 0 1 1-.1 0z" fill="#ffc93a" ${S}/>` + p('M11 52q4-9 12-11', 'none', W),
    BFL_spoon: p('M44 58Q70 50 96 56q4 6 0 9Q70 68 44 68z', '#c3cbdb') + el(28, 64, 25, 17, '#dde3ee') + el(29, 62, 17, 10, '#b4bed1', N) + p('M16 61q4-7 11-7', 'none', W),
    BFL_coin: el(50, 56, 34, 34, '#e0a01f') + el(50, 54, 34, 34, '#ffd23f') + el(50, 54, 25, 25, '#ffe27a', S.replace(K, '#c98a1a')) + p('M50 38l5 10l11 2l-8 8l2 11l-10-5l-10 5l2-11l-8-8l11-2z', '#e0a01f', N) + p('M22 44q4-10 14-15', 'none', W),
    BFL_marble: el(50, 70, 21, 21, '#c9f3ff') + p('M36 82Q40 62 62 55Q66 68 52 84Q42 90 36 82z', '#2f7df0', N) + p('M45 85Q54 70 66 61Q70 74 60 83Q52 88 45 85z', '#7ddc5a', N) + el(50, 70, 21, 21, 'none') + el(42, 60, 6, 4.5, '#fff', N) + el(61, 82, 2.5, 2, '#fff', N),
  });
  // khoá: [tiếng Anh, tiếng Việt, mức, nổi?, hình, mép nước (nổi) hoặc đáy (chìm) trên khung 100]
  const D = {
    duck: ['a rubber duck', 'Vịt cao su', 0, 1, 'duck', 68], ball: ['a ball', 'Quả bóng', 0, 1, 'ball', 74], leaf: ['a leaf', 'Chiếc lá', 0, 1, 'BFL_leaf', 68],
    stone: ['a stone', 'Hòn đá', 0, 0, 'BFL_stone', 90], key: ['a key', 'Chìa khoá', 0, 0, 'BFL_key', 87], spoon: ['a spoon', 'Cái thìa', 0, 0, 'BFL_spoon', 82],
    boat: ['a paper boat', 'Thuyền giấy', 1, 1, 'BFL_boat', 74], apple: ['an apple', 'Quả táo', 1, 1, 'apple', 42], coin: ['a coin', 'Đồng xu', 1, 0, 'BFL_coin', 91],
    wood: ['a wooden block', 'Khối gỗ', 2, 1, 'BFL_wood', 48], orange: ['an orange', 'Quả cam', 2, 1, 'orange', 36], marble: ['a marble', 'Viên bi', 2, 0, 'BFL_marble', 91],
  };
  const TIE = { duck: 13, ball: 11, leaf: 40, stone: 29, key: 55, spoon: 56, boat: 13, apple: 28, coin: 21, wood: 32, orange: 20, marble: 50 }, MID = { stone: 62, key: 62, spoon: 65, coin: 58, marble: 72 }; // chỗ buộc dây; mép nước của món chìm trong tranh "nổi"
  const floats = k => !!D[k][3], UP = 'float', DOWN = 'sink';
  const wave = (x0, x1, y, h = 6) => { let d = `M${x0} ${y}`; const n = Math.round((x1 - x0) / 40), w = (x1 - x0) / n; for (let i = 0; i < n; i++) d += `q${w / 2} ${i % 2 ? h : -h} ${w} 0`; return d; };
  // tranh đoán: bể nhỏ, vật ở mặt nước với mũi tên lên, hoặc ở đáy với mũi tên xuống. Chỉ dùng thuộc tính vì thẻ ôn bài cũng lấy hình này.
  const guess = (k, up) => {
    const s = .56, y = up ? 46 - (floats(k) ? D[k][5] : MID[k]) * s : 108 - (floats(k) ? { duck: 88, ball: 90, leaf: 75, boat: 86, apple: 90, wood: 78, orange: 89 }[k] : D[k][5]) * s;
    return p('M8 46H96V108H8z', '#a9e0fc', N) + T(`translate(${52 - 50 * s} ${y}) scale(${s})`, A[D[k][4]]) + p(wave(8, 96, 46, 5) + 'V108H8z', '#3fa9f0', 'opacity=".24"') + p(wave(8, 96, 46, 5), 'none', W)
      + p('M6 24V104q0 6 6 6H92q6 0 6-6V24', 'none', S.replace('"3"', '"4"')) + T(`translate(121 66)${up ? '' : ' rotate(180)'}`, p('M0-34L20-8H9V32H-9V-8H-20z', up ? '#4fc24a' : '#ff9428'));
  };
  const pic = (k, up, px) => `<svg viewBox="0 0 146 116" style="width:${px}px;height:${Math.round(px * 116 / 146)}px;display:block;overflow:visible">${guess(k, up)}</svg>`;

  // bể to: rộng 670, mỗi món một cột nên không món nào đè món nào
  const SZ = 122, TOP = 300, FLOOR = 634, COLX = i => 79 + i * 128, SLOT = [2, 0, 4, 1, 3];
  const back = `<svg viewBox="0 0 670 668">${p(`M14 ${TOP}H656V622q0 14-14 14H28q-14 0-14-14z`, '#a9e0fc', N)}${p('M14 612H656V622q0 14-14 14H28q-14 0-14-14z', '#86cbf0', N)}</svg>`;
  const front = `<svg viewBox="0 0 670 668">${p(wave(14, 656, TOP, 8) + 'V622q0 14-14 14H28q-14 0-14-14z', '#3fa9f0', 'opacity=".2"')}${p(wave(14, 656, TOP, 8), 'none', W.replace('"3"', '"5"'))}${p('M12 244V620q0 20 20 20H638q20 0 20-20V244', 'none', S.replace('"3"', '"8"'))}${p('M2 244H22M648 244H668', 'none', S.replace('"3"', '"12"'))}${p('M36 350V470M36 494v18', 'none', W.replace('"3"', '"9"') + ' opacity=".7"')}</svg>`;
  const restY = k => (floats(k) ? TOP : FLOOR) - D[k][5] * SZ / 100;
  const HANG = 78;

  const plans = new WeakMap();                                        // mỗi lượt chơi: chọn sẵn để có cả món nổi lẫn món chìm
  const plan = (c, lv) => {
    if (!plans.has(c)) {
      const pick = (f, n) => { const ks = G.shuffle(Object.keys(D).filter(k => floats(k) === f && D[k][2] <= lv)), top = ks.filter(k => D[k][2] === lv); return [...new Set([...top.slice(0, 2), ...ks])].slice(0, n); };
      const n = Math.random() < .5 ? 3 : 2; plans.set(c, { list: G.shuffle([...pick(true, n), ...pick(false, 5 - n)]), i: 0 });
    }
    return plans.get(c);
  };
  const its = k => EN(`It's ${D[k][0]}.`), told = k => [EN(floats(k) ? 'It floats!' : 'It sinks!'), `${D[k][1]} ${floats(k) ? 'nổi' : 'chìm'}.`];
  const ASK = EN('Float or sink?'), TIP = 'Con đoán rồi chạm vào hình nhé.';

  game({
    id: 'be_float', zone: 'world', title: 'Nổi Hay Chìm', icon: '🛁', skill: 'kh.be_noichim', color: '#bfeaff',
    tile: p('M4 52H96V94H4z', '#a9e0fc', N) + T('translate(6 -2) scale(.6)', A.duck) + T('translate(54 56) scale(.38)', A.BFL_stone) + p(wave(4, 96, 48, 5) + 'V94H4z', '#3fa9f0', 'opacity=".42"') + p('M4 30V88q0 8 8 8H88q8 0 8-8V30', 'none', S.replace('"3"', '"5"')),
    items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][2] }])),
    bg: meadow('#c9f0ff', '#a7e58a', '#7ccf62'),
    css: `.BFL{position:absolute;inset:0}.BFL-tub{position:absolute;left:0;top:0;width:670px;height:668px}.BFL-tub>svg{position:absolute;inset:0;width:670px;height:668px;overflow:visible;pointer-events:none}
.BFL-o{position:absolute;left:0;top:0;width:${SZ}px;height:${SZ}px}.BFL-o i{position:absolute;left:50%;width:5px;height:330px;margin-left:-2px;background:${K};border-radius:3px;transition:opacity .15s}.BFL-o.off i{opacity:0}
.BFL-in{position:relative;transform-origin:50% 60%}.BFL-o.hang .BFL-in{transform-origin:50% -160px;animation:BFL-sway 1.6s ease-in-out infinite alternate}.BFL-o.bob .BFL-in{animation:BFL-bob 1.7s ease-in-out infinite alternate}.BFL-o.sinking .BFL-in{animation:BFL-rock .5s ease-in-out infinite alternate}
.BFL-o.show{z-index:3}.BFL-o.show .BFL-in{animation:BFL-show .5s ease-in-out infinite alternate}
.BFL-b{position:absolute;border-radius:50%;background:rgba(255,255,255,.75);border:3px solid #fff;animation:BFL-up 1.1s ease-in forwards;pointer-events:none}
.BFL-d{position:absolute;width:18px;height:22px;border-radius:50% 50% 50% 50%/65% 65% 40% 40%;background:#5bb8f5;border:3px solid ${K};animation:BFL-dx .75s linear forwards;pointer-events:none}.BFL-d::before{content:""}
.BFL-r{position:absolute;height:22px;width:130px;margin-left:-65px;border:5px solid #fff;border-radius:50%;animation:BFL-ring .8s ease-out forwards;pointer-events:none}
.BFL-btns{position:absolute;left:704px;top:4px}.BFL-btns .BK-c{width:288px;height:254px;margin-bottom:28px}.BFL-btns .BK-c>svg{width:auto;height:auto}
.BFL-btns .pick{background:#fff3a8}.BFL-btns .dim{opacity:.35}.BFL-btns .hint{animation:BFL-pulse .5s ease-in-out infinite alternate;background:#fff3a8}
@keyframes BFL-sway{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}@keyframes BFL-bob{from{transform:translateY(-5px) rotate(-4deg)}to{transform:translateY(6px) rotate(4deg)}}
@keyframes BFL-rock{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}@keyframes BFL-show{from{transform:none}to{transform:translateY(-10px) scale(1.12)}}@keyframes BFL-pulse{to{transform:scale(1.06)}}
@keyframes BFL-up{0%{transform:scale(.3)}80%{opacity:1}100%{transform:translateY(var(--u)) scale(1);opacity:0}}
@keyframes BFL-dx{45%{transform:translate(calc(var(--x) * .5),var(--y))}100%{transform:translate(var(--x),20px);opacity:.2}}
@keyframes BFL-ring{from{transform:scale(.3)}to{transform:scale(1.5);opacity:0}}`,
    hello: 'Mình thả đồ vào nước nhé. Con đoán xem nổi hay chìm.', end: [EN('Some things float. Some things sink.'), 'Bean khám phá giỏi quá!'],
    ask: k => [its(k), ASK], label: k => `${D[k][0]} (${floats(k) ? 'nổi' : 'chìm'})`, told,
    card: k => ({ ask: [its(k), ASK], show: svg(D[k][4], 190), opts: [{ html: pic(k, floats(k), 200), ok: true }, { html: pic(k, !floats(k), 200) }], why: told(k), brief: told(k) }),
    lines: [EN('Float!'), 'Nổi.', EN('Sink!'), 'Chìm.', EN('Look!'), EN('These float!'), EN('These sink!'), TIP],
    play: async (c, _, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = pl.list[n], ans = floats(k) ? UP : DOWN;
      const box = G.el('div', 'BFL'), tub = G.el('div', 'BFL-tub', back), side = G.el('div', 'BFL-btns'); box.append(tub, side); c.main.appendChild(box);
      const put = (e, x, y, t = '') => { e.style.transition = t; e.style.transform = `translate(${x - SZ / 2}px,${y}px)`; };
      const thing = (j, i) => { const e = G.el('div', 'BFL-o', `<div class="BFL-in"><i style="bottom:${SZ - TIE[j] * SZ / 100 - 2}px"></i>${svg(D[j][4], SZ)}</div>`); e._k = j; tub.appendChild(e); put(e, COLX(SLOT[i]), restY(j)); return e; };
      const all = pl.list.slice(0, n).map((j, i) => { const e = thing(j, i); e.classList.add('off'); if (floats(j)) { e.classList.add('bob'); e.firstChild.style.animationDelay = -i * .6 + 's'; } return e; });
      const x = COLX(SLOT[n]), it = thing(k, n); all.push(it); it.classList.add('hang'); put(it, x, -230);
      tub.insertAdjacentHTML('beforeend', front);
      const btns = [UP, DOWN].map(j => { const b = G.el('button', 'BK-c', pic(k, j === UP, 246)); b._k = j; side.appendChild(b); return b; });
      const [bu, bd] = btns, both = [...btns, c.ear];
      c.lock(both, true); it.getBoundingClientRect(); put(it, x, HANG, 'transform .7s cubic-bezier(.3,1.3,.6,1)');

      // đoán: chạm hình nào cũng được
      let busy = true, openAt = 0, idle = 0, nags = 0, finish, fail; const picked = new Promise((r, j) => { finish = r; fail = j; });
      const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
      const shut = () => { clearTimeout(idle); busy = true; c.lock(both, true); btns.forEach(b => delete b.dataset.ok); };
      const open = () => { clearTimeout(idle); if (nags < 2) idle = setTimeout(nag, 7000); btns.find(b => b._k === ans).dataset.ok = '1'; busy = false; c.lock(both, false); openAt = performance.now(); };
      const nag = safe(async () => { if (busy || !c.alive()) return; nags++; shut(); await c.say([ASK, TIP]); open(); });
      const early = () => busy || performance.now() - openAt < 350;
      c.ear.onclick = safe(async () => { if (early()) return; shut(); await c.say([its(k), ASK]); open(); });
      btns.forEach(b => { b.onclick = () => { if (early()) return; G.sfx('tap'); shut(); finish(b); }; });
      both.forEach(b => { b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; });
      await c.say(its(k));
      if (!n) for (const [b, a, v] of [[bu, 'Float!', 'Nổi.'], [bd, 'Sink!', 'Chìm.']]) { b.classList.add('hint'); await c.say([EN(a), v]); b.classList.remove('hint'); }
      await c.say(ASK); open();
      const b = await c.guard(picked), first = b._k === ans;
      b.classList.add('pick'); btns.find(o => o !== b).classList.add('dim'); c.mood('wow');

      // rơi xuống, bắn nước
      const add = (cls, css) => { const e = G.el('div', cls); e.style.cssText = css; tub.appendChild(e); setTimeout(() => e.remove(), 1200); };
      const bubble = (y) => { const d = 12 + Math.random() * 16; add('BFL-b', `left:${x - 30 + Math.random() * 50}px;top:${y}px;width:${d}px;height:${d}px;--u:${TOP - y}px`); };
      it.classList.remove('hang'); it.classList.add('off'); put(it, x, TOP - 60, 'transform .38s cubic-bezier(.5,0,.9,.6)'); await c.nap(380);
      noise(.45, 900, .35); note(floats(k) ? 420 : 260, .25, 'sine', .2, 120);
      [-130, -85, -40, 40, 85, 130].forEach((dx, i) => add('BFL-d', `left:${x - 9}px;top:${TOP - 14}px;--x:${dx}px;--y:${-70 - (i % 3) * 35}px`)); add('BFL-r', `left:${x}px;top:${TOP - 11}px`);
      const y = restY(k);
      if (floats(k)) {
        put(it, x, y + 70, 'transform .3s ease-out'); await c.nap(300); [0, 1, 2].forEach(() => bubble(TOP + 90));
        put(it, x, y - 16, 'transform .45s ease-in-out'); await c.nap(450); G.sfx('pop'); put(it, x, y, 'transform .35s ease-in-out'); it.classList.add('bob'); await c.nap(400);
      } else {
        it.classList.add('sinking'); put(it, x, y, 'transform 1.5s cubic-bezier(.3,.3,.6,1)');
        for (let i = 1; i <= 6; i++) { await c.nap(250); if (i < 6) { bubble(TOP + i * 45); note(300 + Math.random() * 250, .1, 'sine', .12, 700); } }
        it.classList.remove('sinking'); note(110, .15, 'sine', .35, 70); [0, 1, 2].forEach(() => bubble(FLOOR - 60)); await c.nap(150);
      }
      btns.forEach(o => { o.classList.remove('pick'); o.classList.toggle('dim', o._k !== ans); if (o._k === ans) c.re(o, 'ok'); });

      // thấy gì đọc nấy; đoán khác thì vẫn là một điều mới biết
      if (first) { await c.say(told(k)); await c.good(k, true); }
      else { G.learn.q(`be_float:${k}`); G.learn.answer(false); G.learn.clear(); await c.say([EN('Look!'), ...told(k)]); c.mood('happy'); }
      if (n === pl.list.length - 1) {
        for (const [f, line] of [[true, 'These float!'], [false, 'These sink!']]) { const g = all.filter(e => floats(e._k) === f); g.forEach(e => e.classList.add('show')); btns.forEach(o => { o.classList.remove('ok'); o.classList.toggle('dim', (o._k === UP) !== f); }); await c.say(EN(line)); await c.nap(900); g.forEach(e => e.classList.remove('show')); }
      }
      return first;
    },
  });
})();


// ===== Trò của Bean, khéo tay: dắt bạn thú đi theo đường (nét cơ bản trước khi viết), làm vỡ bong bóng xà phòng =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_toduong': 'Đưa ngón tay theo nét', 'kn.be_tinhmat': 'Tinh mắt, khéo tay' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, white = S.replace(K, '#fff');
  Object.assign(A, {
    bh_carrot: p('M50 30Q36 22 34 6q12 2 16 14q4-14 14-16q2 16-6 24q12-4 20 0q-8 12-24 8z', '#6cc94f') + p('M30 38q20-14 40 0q6 26-20 58q-26-32-20-58z', '#ff9428') + p('M34 50h12M52 62h13M42 74h10'),
    bh_cheese: p('M6 58L70 22q22 6 24 34z', '#ffe88a') + p('M6 58q46 2 88-2v30q-42 4-88 0z', '#ffc93c') + el(28, 73, 7, 7, '#f0a81f') + el(56, 68, 5, 5, '#f0a81f') + el(76, 76, 8, 7, '#f0a81f') + el(62, 42, 7, 4, '#f0c23f'),
    bh_lily: el(50, 62, 46, 28, '#5bb8f5') + p('M50 62L88 48q8 22-20 32q-30 8-50-6q-14-14 4-26q16-10 40-6z', '#6cc94f') + p('M50 62L26 56M50 62l-8 18M50 62l18 14') + p('M40 44q-14-6-14-20q12 2 16 10q0-14 8-20q8 6 8 20q4-8 16-10q0 16-14 20z', '#ffb3d4') + el(50, 42, 6, 5, '#ffd23f'),
    bh_castle: p('M6 92q44-10 88 0v4H6z', '#ffe2ae') + p('M14 90V48h20v42zM66 90V48h20v42z', '#ffb3c6') + p('M34 90V36h32v54z', '#ffc9d3') + p('M10 48L24 22l14 26zM62 48l14-26l14 26z', '#a566e8') + p('M30 36L50 6l20 30z', '#7f9cff') + p('M41 90V72q0-9 9-9t9 9v18z', '#5a4a8a') + el(50, 48, 6, 6, '#d8f1ff') + el(24, 62, 4, 5, '#d8f1ff') + el(76, 62, 4, 5, '#d8f1ff'),
    bh_barn: p('M12 46L30 20h40l18 26v46H12z', '#e8473f') + p('M6 48L28 14h44l22 34', 'none', S.replace('"3"', '"8"')) + p('M6 48L28 14h44l22 34', 'none', white.replace('"3"', '"3"')) + p('M32 92V56h36v36z', '#fff3df') + p('M32 56l36 36M68 56L32 92') + p('M42 30h16v14H42z', '#ffd23f'),
    bh_star: p('M50 6l13 29 31 4-23 21 6 32-27-16-27 16 6-32L6 39l31-4z', '#ffd23f') + el(40, 50, 4, 5, K, '') + el(60, 50, 4, 5, K, '') + p('M43 60q7 6 14 0'),
    bh_heart: p('M50 90Q4 58 10 32q10-26 40-4q30-22 40 4q6 26-40 58z', '#ff5a8a') + el(27, 38, 6, 9, '#ffc2d4', 'transform="rotate(25 27 38)"'),
    bh_flower: [0, 60, 120, 180, 240, 300].map(a => el(50, 22, 15, 19, '#b47cf0', `${S} transform="rotate(${a} 50 50)"`)).join('') + el(50, 50, 15, 15, '#ffe04f'),
  });
  const SEEDS = ['#ff7ab0', '#ff9428', '#fff', '#a566e8', '#3f8cff', '#ff5a5a'];
  const posy = c => [0, 72, 144, 216, 288].map(a => el(50, 27, 14, 17, c, `${S} transform="rotate(${a} 50 50)"`)).join('') + el(50, 50, 13, 13, '#ffd23f');
  const PEBBLE = el(50, 54, 36, 31, '#d9b47c') + el(42, 46, 13, 7, '#f0d6a8', '');

  // ---------- dắt bạn về nhà. Toạ độ đường đi trong khung 1000x668; chừa góc phải dưới (x > 890, y > 550) cho nút 🔊
  const line = (f, n = 90) => 'M' + Array.from({ length: n + 1 }, (_, i) => f(i / n).map(v => v.toFixed(1)).join(' ')).join('L');
  const PI = Math.PI;
  const LOOP = 'M95 465L' + line(u => { const t = -PI + 2 * PI * u; return [470 + 60 * t - 230 * Math.sin(t), 290 - 175 * Math.cos(t)]; }).slice(1) + 'L865 465';
  const CIRCLE = line(u => { const a = -PI / 2 - .44 - (2 * PI - .88) * u; return [470 + 235 * Math.cos(a), 345 + 235 * Math.sin(a)]; });
  const SPIRAL = line(u => { const a = PI * .8 - 2 * PI * 1.4 * u, r = 1 - u; return [500 + 370 * r * Math.cos(a), 325 + 285 * r * Math.sin(a)]; }, 140);
  const lake = (cx, cy, rx, ry) => el(cx, cy, rx, ry, '#6cc8f7') + [[-.4, -.2], [.25, .1], [-.15, .45]].map(([a, b]) => p(`M${cx + a * rx} ${cy + b * ry}q12-10 24 0t24 0`, 'none', white.replace('"3"', '"6"'))).join('');
  // [mức, con vật, đích, đường, câu tiếng Anh, câu khi tới (Anh, Việt), nhãn, lật hình, cảnh]
  const P = {
    across: [0, 'dog', 'kennel', 'M110 340H870', 'Go straight, straight, straight!', 'The dog is home!', 'Cún về đến nhà rồi!', 'nét ngang'],
    up: [0, 'bee', 'hive', 'M500 575V115', 'Go up, up, up!', 'The bee is home!', 'Ong về đến tổ rồi!', 'nét đi lên', 1],
    down: [0, 'duck', 'pond', 'M500 95V560', 'Go down, down, down!', 'The duck is home!', 'Vịt về đến ao rồi!', 'nét đi xuống'],
    curve: [0, 'rabbit', 'bh_carrot', 'M115 455Q490 50 865 455', 'Over the bridge!', 'Yum, a carrot!', 'Thỏ có cà rốt ăn rồi!', 'nét cong', 0, lake(490, 455, 235, 140) + [330, 490, 650].map(x => p(`M${x} 300V${x === 490 ? 440 : 500}`, 'none', S.replace('"3"', '"26"')) + p(`M${x} 300V${x === 490 ? 440 : 500}`, 'none', S.replace('"3"', '"16"').replace(K, '#c98a4b'))).join('')],
    hill: [1, 'cat', 'milk', 'M105 545C330 545 340 125 490 125S650 455 865 455', 'Up the hill and down!', 'Yum, milk!', 'Mèo có sữa uống rồi!', 'nét lên đồi', 0, p('M150 640C360 610 390 250 490 250S620 570 830 640q-340 24-680 0z', '#7ccf62')],
    wave: [1, 'fish', 'bh_castle', 'M100 310C180 100 270 100 355 310S530 520 610 310S780 100 865 310', 'Up and down, up and down!', 'The fish is home!', 'Cá về đến nhà rồi!', 'nét lượn sóng', 1, `<rect x="6" y="24" width="988" height="520" rx="150" fill="#6cc8f7" ${S.replace('"3"', '"5"')}/>` + [[150, 480], [430, 120], [700, 480], [560, 90], [300, 500]].map(([x, y]) => p(`M${x} ${y}q14-12 28 0t28 0`, 'none', white.replace('"3"', '"6"'))).join('')],
    zigzag: [1, 'frog', 'bh_lily', 'M105 525L295 165L480 525L670 165L860 470', 'Zigzag, zigzag!', 'The frog is home!', 'Ếch về đến nhà rồi!', 'nét gấp khúc'],
    loop: [2, 'bird', 'nest', LOOP, 'Round the loop!', 'The bird is home!', 'Chim về đến tổ rồi!', 'nét vòng khuyên', 1],
    circle: [2, 'sheep', 'bh_barn', CIRCLE, 'Go round the pond!', 'The sheep is home!', 'Cừu về đến chuồng rồi!', 'nét tròn', 0, lake(470, 350, 135, 128)],
    spiral: [2, 'mouse', 'bh_cheese', SPIRAL, 'Round and round and round!', 'Yum, cheese!', 'Chuột có phô mai ăn rồi!', 'nét xoắn ốc'],
  };
  const road = (d, w) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff0c9" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mini = (k, px) => `<svg viewBox="20 40 960 600" style="width:${px}px;height:${Math.round(px * .625)}px;display:block">${road(P[k][3], 74)}</svg>`;
  const LOOKALIKE = [['up', 'down'], ['curve', 'hill'], ['circle', 'loop', 'spiral'], ['wave', 'zigzag']];
  const lawn = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#b4e695"/><g fill="#a4dc84"><ellipse cx="180" cy="180" rx="260" ry="120"/><ellipse cx="820" cy="90" rx="330" ry="90"/><ellipse cx="1120" cy="520" rx="260" ry="150"/><ellipse cx="560" cy="700" rx="380" ry="120"/></g>
<g fill="none" stroke="#7fc45f" stroke-width="5" stroke-linecap="round">${[[300, 150], [640, 170], [1210, 210], [330, 420], [1180, 470], [420, 760], [800, 770], [1000, 160], [60, 330], [210, 480]].map(([x, y]) => `<path d="M${x} ${y}l-7-16M${x + 6} ${y}v-20M${x + 12} ${y}l7-16"/>`).join('')}</g>
${[[285, 250], [1235, 330], [330, 700], [980, 745], [80, 420], [1130, 150]].map(([x, y], i) => `<g transform="translate(${x - 17} ${y - 17}) scale(.34)">${posy(SEEDS[i])}</g>`).join('')}</svg>`;
  const STEP = 8, AHEAD = 170, NEAR = 120;                             // px: bước lấy mẫu, chỉ nhận đoạn đường ngay phía trước, ngón tay lệch bao nhiêu vẫn được
  game({
    id: 'be_trace', zone: 'play', title: 'Theo Đường Về Nhà', icon: '🐾', skill: 'kn.be_toduong', color: '#d3f0a8', rounds: 4, items: Object.fromEntries(Object.keys(P).map(k => [k, { lv: P[k][0] }])),
    tile: `<g transform="translate(2 4) scale(.096)">${road('M130 760C330 760 300 330 520 330S700 640 880 250', 190)}</g>` + T('translate(-4 46) scale(.5)', A.dog) + T('translate(54 -4) scale(.48)', A.kennel),
    bg: lawn,
    css: `.BHT{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;touch-action:none;flex:none}
.BHT>svg{position:absolute;inset:0;width:1000px;height:668px;overflow:visible;pointer-events:none}
.BHT button{position:absolute;width:130px;height:130px;margin:-65px 0 0 -65px;padding:0;background:none;display:flex;align-items:center;justify-content:center;touch-action:none}
.BHT button svg{pointer-events:none;transition:transform .25s}.BHT .on svg{animation:BHT-pop .45s}.BHT .next svg{animation:BHT-call .9s ease-in-out infinite}
.BHT .goal{width:160px;height:160px;margin:-80px 0 0 -80px;border-radius:50%;background:#fffaf0;border:6px solid ${K}}.BHT .goal.next{background:#fff3a8}
.BHT .goal.yay{background:#d9ffc9;animation:BK-yes .7s}
.BHT-a{position:absolute;left:0;top:0;width:140px;height:140px;margin:-76px 0 0 -70px;pointer-events:none;z-index:6;filter:drop-shadow(0 7px 0 rgba(43,33,64,.22))}
.BHT-a.go>div{animation:BHT-walk .32s ease-in-out infinite alternate}.BHT-a.yay>div{animation:BK-hop .5s ease-out infinite}
.BHT-h{position:absolute;left:0;top:0;z-index:8;font-size:100px;line-height:1;pointer-events:none;margin:-4px 0 0 -46px;filter:drop-shadow(0 4px 0 rgba(43,33,64,.3))}
@keyframes BHT-walk{from{transform:rotate(-7deg)}to{transform:rotate(7deg) translateY(-7px)}}@keyframes BHT-pop{40%{transform:scale(1.5) rotate(25deg)}}@keyframes BHT-call{50%{transform:scale(1.22)}}`,
    hello: 'Con chạm vào bạn thú, rồi kéo bạn đi theo đường về nhà nhé.', end: [EN('Everyone is home!'), 'Bean dắt các bạn về nhà hết rồi!'],
    ask: k => [EN(P[k][4])], askCard: () => [EN('Find the same path!')], told: k => [EN(P[k][5]), P[k][6]], label: k => `Đi theo ${P[k][7]}`,
    card: k => { const o = G.shuffle(Object.keys(P).filter(j => j !== k && !LOOKALIKE.some(g => g.includes(k) && g.includes(j))))[0]; return { ask: [EN('Find the same path!')], show: mini(k, 330), opts: [{ html: mini(k, 190), ok: true }, { html: mini(o, 190) }], why: [EN(P[k][4])], brief: [EN(P[k][4])] }; },
    play: async (c, k) => {
      const [, who, home, d, cue, , , , flip, decor] = P[k];
      const box = G.el('div', 'BHT', `<svg viewBox="0 0 1000 668">${decor || ''}${road(d, 104)}<path class="done" d="${d}" fill="none" stroke="#ffd23f" stroke-width="78" stroke-linecap="round" stroke-linejoin="round"/><path class="mid" d="${d}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 24"/></svg>`);
      c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      const done = box.querySelector('.done'), len = done.getTotalLength(), n = Math.ceil(len / STEP);
      const pts = Array.from({ length: n + 1 }, (_, i) => { const q = done.getPointAtLength(i / n * len); return [q.x, q.y]; }), at = s => pts[Math.max(0, Math.min(n, Math.round(s / len * n)))];
      const place = (e, s) => { const a = Math.max(0, Math.min(len, s)) / len * n, i = Math.min(n - 1, Math.floor(a)), f = a - i; e.style.transform = `translate(${pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f}px,${pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f}px)`; };
      // các viên sỏi để chạm thay cho kéo; chỗ chạm không đè lên nhau, viên cuối là nhà
      const end = pts[n], stones = [], clear = (q, e, r) => Math.max(Math.abs(q[0] - e[0]), Math.abs(q[1] - e[1])) >= r;
      for (let s = 150; s < len - 100; s += STEP) { const q = at(s); if (clear(q, end, 160) && stones.every(o => clear(q, at(o.s), 146))) stones.push({ s }); }
      stones.push({ s: len, goal: 1 });
      stones.forEach((o, i) => { const q = at(o.s), b = o.b = G.el('button', o.goal ? 'goal' : '', svg(o.goal ? home : PEBBLE, o.goal ? 118 : 60)); b.style.left = q[0] + 'px'; b.style.top = q[1] + 'px'; b.setAttribute('aria-label', o.goal ? 'Nhà' : `Bước ${i + 1}`); b.onclick = () => tap(i); box.appendChild(b); });
      const pal = G.el('div', 'BHT-a', `<div>${svg(who, 140, flip ? 'transform:scaleX(-1);' : '')}</div>`); box.appendChild(pal);
      const hand = G.el('div', 'BHT-h', '👆'); hand.hidden = true; box.appendChild(hand);

      let stop = len; while (Math.hypot(at(stop)[0] - end[0], at(stop)[1] - end[1]) < 92) stop -= STEP;                                          // bạn thú dừng ngay cạnh nhà, không đứng che mất nhà
      let goal = 0, pos = 0, next = 0, over = false, quiet = performance.now(), nags = 0, demo = 0, lost = 0, finish; const all = new Promise(r => { finish = r; });
      const speak = () => { c.say([EN(cue)]).catch(() => {}); };
      const mark = () => stones.forEach((o, i) => { const on = !over && i === next; o.b.classList.toggle('next', on); if (on) o.b.dataset.count = 1; else delete o.b.dataset.count; });
      const calm = () => { quiet = performance.now(); demo = 0; hand.hidden = true; };
      const forward = s => {
        if (over || s <= goal) return;
        goal = s > len - 50 ? len : s; lost = 0; calm();
        let hit = false; while (next < stones.length && stones[next].s <= goal + 12) { const o = stones[next]; if (!o.goal) { o.b.innerHTML = svg(posy(SEEDS[next % SEEDS.length]), 60); o.b.classList.add('on'); } note([523, 587, 659, 784, 880, 1047, 1175, 1319, 1568][Math.min(next, 8)], .3); next++; hit = true; }
        if (goal === len) over = true;
        if (hit) mark();
      };
      const tap = i => { if (!over && i === next) forward(stones[i].s); };
      // ngón tay ở gần đoạn đường ngay phía trước thì bạn thú đi tới đó; ở chỗ khác thì bạn đứng chờ
      const touch = (x, y) => {
        if (over) return; let best = NEAR, s = -1;
        for (let i = Math.max(0, Math.floor((goal - 60) / len * n)); i <= n && i / n * len <= goal + AHEAD; i++) { const e = Math.hypot(pts[i][0] - x, pts[i][1] - y); if (e < best) { best = e; s = i / n * len; } }
        if (s > goal) forward(s);
      };
      const last = new Map(), from = new Map(), xy = e => { const r = box.getBoundingClientRect(), z = r.width / 1000; return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; };
      // chạm mãi mà chưa đi được (ví dụ cứ chạm vào nhà) thì không hoãn lời nhắc và 👆 nữa
      box.onpointerdown = e => { if (++lost < 4) calm(); const q = xy(e), a = at(goal); last.set(e.pointerId, q); from.set(e.pointerId, q); if (Math.hypot(q[0] - a[0], q[1] - a[1]) < 90) G.sfx('tap'); };
      box.onpointermove = e => {
        const o = last.get(e.pointerId); if (!o) return;
        if (e.pointerType === 'mouse' && !e.buttons) { last.delete(e.pointerId); return; }
        const q = xy(e), m = Math.max(1, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 24));   // kéo nhanh: xét cả các điểm ở giữa
        for (let i = 1; i <= m; i++) touch(o[0] + (q[0] - o[0]) * i / m, o[1] + (q[1] - o[1]) * i / m);
        last.set(e.pointerId, q);
      };
      const lift = e => { last.delete(e.pointerId); from.delete(e.pointerId); };
      box.onpointercancel = lift;
      // đang tì tay lên màn thì trình duyệt không báo click cho ngón thứ hai, nên tự nhận cú chạm vào viên sỏi kế tiếp
      box.onpointerup = e => { const a = from.get(e.pointerId), q = xy(e), o = stones[next]; lift(e); if (!over && a && o && Math.hypot(q[0] - a[0], q[1] - a[1]) < 24) { const z = at(o.s); if (Math.max(Math.abs(q[0] - z[0]), Math.abs(q[1] - z[1])) <= (o.goal ? 80 : 65)) tap(next); } };
      box.oncontextmenu = e => e.preventDefault();

      let was = performance.now();
      const tick = now => {
        if (!box.isConnected || !c.alive()) return;
        const dt = Math.min(.05, Math.max(0, now - was) / 1000); was = now;
        const to = Math.min(goal, stop), far = to - pos; if (far > .5) pos = Math.min(to, pos + Math.max(260, Math.min(1500, far * 8)) * dt); else pos = to;
        pal.classList.toggle('go', far > 2); place(pal, pos); done.style.strokeDasharray = `${Math.max(.1, pos)} 9999`;
        if (over && pos >= stop) { done.style.strokeDasharray = `${len} 9999`; finish(); return; }
        if (!over && !demo && now - quiet > 8000) { demo = now; if (nags++ < 2) speak(); }
        if (demo) {                                                   // 👆 trượt hai lần dọc đoạn đường phía trước
          const t = (now - demo) / 2000; if (t >= 2) { demo = 0; quiet = now; hand.hidden = true; } else { hand.hidden = false; const f = Math.min(1, (t % 1) * 1.25); place(hand, pos + Math.min(520, len - pos) * f * f * (3 - 2 * f)); }
        }
        requestAnimationFrame(tick);
      };
      c.ear.style.visibility = ''; c.ear.disabled = false; c.ear.classList.remove('g-locked');
      c.ear.onclick = () => { if (over) return; speak(); demo = performance.now(); };
      place(pal, 0); mark(); tick(was); speak();
      if (!c.shown) { c.shown = 1; demo = performance.now(); }         // câu đầu của lượt: chỉ cách làm ngay
      await c.guard(all);
      c.ear.onclick = null; hand.hidden = true; pal.classList.remove('go'); pal.classList.add('yay'); stones[stones.length - 1].b.classList.add('yay');
      const ok = nags < 3; await c.good(k, ok); await c.say([EN(P[k][5]), P[k][6]]);
      return ok;
    },
  });

  // ---------- bong bóng xà phòng: làm vỡ hết các bong bóng cùng một loại
  // [mức, số nhiều, câu khi chạm nhầm, tên tiếng Việt, hình]
  const B = {
    star: [0, 'stars', 'a star', 'ngôi sao', 'bh_star'], heart: [0, 'hearts', 'a heart', 'trái tim', 'bh_heart'], fish: [0, 'fish', 'a fish', 'con cá', 'fish'], flower: [0, 'flowers', 'a flower', 'bông hoa', 'bh_flower'],
    big: [1, 'big bubbles', 'a big bubble', 'bong bóng to'], small: [1, 'small bubbles', 'a small bubble', 'bong bóng nhỏ'], duck: [1, 'ducks', 'a duck', 'con vịt', 'duck'],
    butterfly: [2, 'butterflies', 'a butterfly', 'con bướm', 'butterfly'], apple: [2, 'apples', 'an apple', 'quả táo', 'apple'],
  };
  const NUM = ['', 'one', 'two', 'three', 'four', 'five'], PICS = Object.keys(B).filter(k => B[k][4]), sized = k => k === 'big' || k === 'small';
  const bub = a => `<circle cx="50" cy="50" r="48" fill="#eafaff" fill-opacity=".72"/><circle cx="50" cy="50" r="45" fill="none" stroke="#ffb3e0" stroke-width="4" stroke-opacity=".75"/><circle cx="50" cy="50" r="41.500" fill="none" stroke="#fff3a0" stroke-width="3" stroke-opacity=".7"/>${a ? T('translate(18 19) scale(.64)', A[a]) : ''}<circle cx="50" cy="50" r="48" fill="none" stroke="#2f86c6" stroke-width="3"/><path d="M15 38Q21 20 38 14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="12.500" cy="48" r="3" fill="#fff"/><path d="M84 66q-5 11-15 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"/>`;
  const splash = (n, a) => `<svg viewBox="0 0 100 100"><g class="d">${[0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => `<circle cx="50" cy="10" r="${i % 2 ? 4 : 6}" fill="${i % 2 ? '#fff' : '#8fd6ff'}" stroke="#2f86c6" stroke-width="2" transform="rotate(${r} 50 50)"/>`).join('')}</g></svg><b>${n}</b>`;
  game({
    id: 'be_bubbles', zone: 'play', title: 'Bong Bóng Bay', icon: '🫧', skill: 'kn.be_tinhmat', color: '#bfeaff', rounds: 4, items: Object.fromEntries(Object.keys(B).map(k => [k, { lv: B[k][0] }])),
    tile: T('translate(-2 26) scale(.72)', bub('bh_star')) + T('translate(54 -2) scale(.46)', bub('bh_heart')) + T('translate(66 62) scale(.3)', bub('')),
    bg: meadow('#a9dcfb', '#a5e08c', '#84d06b'),
    css: `.BHB{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;touch-action:none;flex:none}
.BHB button{position:absolute;left:0;top:0;padding:0;background:none;border-radius:50%;touch-action:none;will-change:transform}
.BHB button>div{width:100%;height:100%;animation:BHB-in .55s cubic-bezier(.3,1.500,.6,1) backwards}.BHB button svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.BHB .no svg{animation:BHB-no .7s}.BHB .hint svg{animation:BHB-hint .8s ease-in-out infinite}.BHB .bye{transition:opacity 1.200s;opacity:0}
.BHB-s{position:absolute;pointer-events:none;z-index:5;display:flex;align-items:center;justify-content:center}.BHB-s svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.BHB-s .d{transform-origin:50px 50px;animation:BHB-d .5s ease-out forwards}
.BHB-s b{font-size:120px;line-height:1;color:#ffd23f;-webkit-text-stroke:10px ${K};paint-order:stroke fill;animation:BHB-b 1.300s ease-out forwards}
@keyframes BHB-in{from{transform:translateY(90px) scale(.1);opacity:0}}@keyframes BHB-no{20%{transform:scale(1.08,.9)}45%{transform:scale(.92,1.07) rotate(-5deg)}70%{transform:scale(1.05,.95) rotate(4deg)}}
@keyframes BHB-hint{50%{transform:scale(1.07);filter:drop-shadow(0 0 12px #ffd23f) drop-shadow(0 0 5px #ffd23f)}}@keyframes BHB-d{from{transform:scale(.75)}to{transform:scale(1.35);opacity:0}}@keyframes BHB-b{0%{transform:scale(.3)}25%{transform:scale(1.15)}70%{opacity:1}to{transform:translateY(-36px);opacity:0}}`,
    hello: 'Teddy thổi bong bóng đấy! Con nghe Teddy nói, rồi chạm cho bong bóng vỡ nhé.', end: [EN('Pop, pop, pop!'), 'Bean tinh mắt quá!'],
    ask: k => [EN(`Pop the ${B[k][1]}!`)], label: k => `Tìm và chạm ${B[k][3]}`, told: k => [EN(`You popped all the ${B[k][1]}!`)], wrong: j => [EN(`That's ${B[j][2]}.`)],
    lines: [1, 2, 3, 4, 5].map(i => EN(NUM[i] + '!')),
    card: k => { const o = sized(k) ? (k === 'big' ? 'small' : 'big') : G.shuffle(PICS.filter(x => x !== k))[0], pic = j => svg(bub(sized(j) ? 'duck' : B[j][4]), j === 'small' ? 80 : 160); return { ask: [EN(`Pop the ${B[k][1]}!`)], show: svg('teddy_wow', 190), opts: [{ html: pic(k), ok: true }, { html: pic(o) }], why: [EN(`You popped all the ${B[k][1]}!`)], brief: [EN(`You popped all the ${B[k][1]}!`)] }; },
    play: async (c, k, lv) => {
      const size = sized(k), want = size ? 3 + Math.floor(Math.random() * 2) : 3 + lv, extra = lv ? 3 : 2, total = size ? 7 : want + extra;
      const same = G.shuffle(PICS)[0], odd = G.shuffle(PICS.filter(x => x !== k)).slice(0, lv ? 2 : 1);
      const kinds = G.shuffle(Array.from({ length: total }, (_, i) => (i < want ? k : size ? (k === 'big' ? 'small' : 'big') : odd[i % odd.length])));
      const box = G.el('div', 'BHB'); c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      // mỗi bong bóng trôi trong ô riêng của nó, nên không bao giờ đè nhau hay ra ngoài; hàng dưới chừa nút 🔊
      const top = Math.ceil(total / 2), GAP = 9, all = kinds.map((j, i) => {
        const up = i < top, m = up ? top : total - top, w = (up ? 1000 : 890) / m, x0 = (up ? i : i - top) * w, D = j === 'big' ? 196 : j === 'small' ? 132 : total > 6 ? 168 : 200;
        const b = G.el('button', '', `<div style="animation-delay:${i * .09}s">${svg(bub(size ? B[same][4] : B[j][4]))}</div>`); b.style.width = b.style.height = D + 'px'; b.setAttribute('aria-label', B[j][3]); box.appendChild(b);
        const o = { b, j, D, r: D / 2, cx: x0 + w / 2, cy: up ? 167 : 501, ax: (w - D) / 2 - GAP, ay: (334 - D) / 2 - GAP, t: Math.random() * 6.28, u: Math.random() * 6.28, v: .8 + Math.random() * .4, yes: j === k };
        if (o.yes) b.dataset.count = 1; b.onclick = e => { if (!e.detail) hit(o); }; return o;   // ngón tay thật đã tính ở pointerdown
      });
      let n = 0, miss = 0, over = false, quiet = performance.now(), nags = 0, finish, fail; const popped = new Promise((r, j) => { finish = r; fail = j; });
      // lời đọc xếp hàng: bé chạm nhanh thì vẫn nghe đủ một, hai, ba
      let queue = Promise.resolve(), waiting = 0, asking = false;
      const speak = t => { waiting++; queue = queue.then(() => c.say(t)).then(() => { waiting--; }); queue.catch(fail); };
      const ask = () => { asking = true; speak([EN(`Pop the ${B[k][1]}!`)]); queue.then(() => { asking = false; }, () => {}); };
      const hush = () => { if (asking) { asking = false; G.stop(); } };
      const hit = o => {
        const now = performance.now(); if (over || o.gone || now - (o.at || -1e4) < 700) return;
        quiet = now; all.forEach(q => q.b.classList.remove('hint'));
        if (!o.yes) { o.at = now; miss++; c.re(o.b, 'no'); note(240, .25, 'sine', .25, 330); if (!waiting || asking) { hush(); speak([EN(`That's ${B[o.j][2]}.`)]); } if (miss > 2) all.forEach(q => q.b.classList.toggle('hint', q.yes)); return; }
        o.gone = 1; n++; o.b.remove(); noise(.12, 2600, .35); note(420 + n * 90, .18, 'sine', .3, 900 + n * 120);
        const s = G.el('div', 'BHB-s', splash(n)); s.style.cssText = `left:${o.x - o.r}px;top:${o.y - o.r}px;width:${o.D}px;height:${o.D}px`; box.appendChild(s); setTimeout(() => s.remove(), 1400);
        hush(); speak(EN(NUM[n] + '!'));
        if (n === want) { over = true; queue.then(finish, () => {}); }
      };
      // chạm hơi trượt ra ngoài mép vẫn tính cho bong bóng gần nhất
      box.onpointerdown = e => {
        const r = box.getBoundingClientRect(), z = r.width / 1000, x = (e.clientX - r.left) / z, y = (e.clientY - r.top) / z; let o = null, best = 28;
        all.forEach(q => { const g = Math.hypot(q.x - x, q.y - y) - q.r; if (!q.gone && g < best) { best = g; o = q; } }); if (o) hit(o);
      };
      box.oncontextmenu = e => e.preventDefault();
      const t0 = performance.now();
      const tick = now => {
        if (!box.isConnected || !c.alive()) return;
        const t = (now - t0) / 1000;
        for (const o of all) if (!o.gone) { o.x = o.cx + o.ax * Math.sin(o.t + t * .33 * o.v); o.y = o.cy + o.ay * Math.sin(o.u + t * .42 * o.v); o.b.style.transform = `translate(${(o.x - o.r).toFixed(2)}px,${(o.y - o.r).toFixed(2)}px)`; }
        if (!over && now - quiet > 9000) { quiet = now; if (nags++ < 2) ask(); all.forEach(o => o.b.classList.toggle('hint', o.yes)); }
        requestAnimationFrame(tick);
      };
      tick(t0); c.ear.style.visibility = ''; c.ear.disabled = false; c.ear.classList.remove('g-locked');
      c.ear.onclick = () => { if (!over && !waiting) ask(); };
      ask();
      await c.guard(popped);
      c.ear.onclick = null; all.forEach(o => o.b.classList.add('bye'));
      const ok = miss <= 1; await c.good(k, ok); await c.say([EN(`You popped all the ${B[k][1]}!`)]);
      return ok;
    },
  });
})();


// ===== Trò của Bean: truyện Gà Mái Đỏ (chuyện dân gian, kể bằng lời riêng). Năm bước: gieo hạt, tưới, cắt lúa, nướng bánh, chia bánh =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'tv.be_gamai': 'Nghe truyện, biết giúp bạn' });
  const T = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  const line = (d, w, c) => p(d, 'none', S.replace('"3"', `"${w}"`).replace(K, c));
  const thin = S.replace('"3"', '"2"');

  // ---------- hình
  const grain = (x, y, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${el(0, 0, 6, 9, '#ffcf4a', thin)}${p('M0 -5v10', 'none', thin)}</g>`;
  // bông lúa mì cao h, gốc ở (x, y)
  const wheat = (x, y, h, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})">${line(`M0 0V${-h + 20}`, 6, '#b8892a')}${line(`M0 0V${-h + 20}`, 3, '#e5b740')}${[0, 1, 2, 3].map(i => [-1, 1].map(s => `<g transform="translate(${s * 6} ${-h + 26 + i * 11}) rotate(${s * 28})">${el(0, 0, 5, 8.500, '#ffcf4a', thin)}</g>`).join('')).join('')}${el(0, -h + 13, 5, 9, '#ffcf4a', thin)}</g>`;
  const loaf = p('M8 74Q2 44 24 38Q50 26 76 38Q98 44 92 74q-2 8-10 8H18q-8 0-10-8z', '#d98f45') + p('M28 40q-4 10 2 18M48 35q-4 11 2 20M68 38q-4 10 2 18', 'none', S.replace('"3"', '"6"').replace(K, '#ffe2ae'));
  const slice = p('M22 50q0-16 28-16t28 16q0 7-6 8v22H28V58q-6-1-6-8z', '#c9803a', thin) + p('M29 50q0-9 21-9t21 9q0 4-5 5v19H34V55q-5-1-5-5z', '#ffe2ae', '');
  const plate = (cx, cy, rx) => el(cx, cy + 4, rx, rx * .34, '#4f8fe0') + el(cx, cy, rx, rx * .34, '#fff') + el(cx, cy, rx * .66, rx * .2, '#d5e8ff', thin);
  Object.assign(A, {
    BH_seed: p('M22 34Q8 60 16 84q34 14 68 0q8-24-6-50z', '#c99a5c') + p('M18 32q32-12 64 0q4 8-4 12q-28 8-56 0q-8-4-4-12z', '#e0b678') + el(50, 34, 24, 8, '#8a5a34') + [[36, 32, -30], [47, 28, 10], [59, 29, -12], [68, 33, 35], [53, 35, 80], [42, 36, 60]].map(a => grain(...a)).join('') + grain(50, 64, 20, 1.700) + grain(8, 90, 60) + grain(92, 90, -50),
    BH_can: p('M38 40Q36 10 60 12Q88 16 81 54', 'none', S.replace('"3"', '"12"')) + line('M38 40Q36 10 60 12Q88 16 81 54', 6, '#2f7fd6') + p('M36 66L12 42l7-7l22 14z', '#4fa8ee') + p('M4 40L22 24l5 8L11 48z', '#ffd23f') + p('M34 40h46l5 44q0 6-6 6H35q-6 0-6-6z', '#4fa8ee') + p('M34 40q23-8 46 0q-23 8-46 0z', '#2f7fd6') + p('M57 56q12 15 0 22q-12-7 0-22z', '#d8f1ff') + [[4, 60], [13, 72], [3, 82]].map(([x, y]) => p(`M${x} ${y - 7}q7 9 0 13q-7-4 0-13z`, '#6cc8f7', thin)).join(''),
    BH_basket: [[30, -14], [43, -5], [57, 5], [70, 14]].map(([x, a]) => wheat(x, 60, 56, a)).join('') + p('M12 52h76l-9 36q-2 6-8 6H29q-6 0-8-6z', '#c98a4b') + line('M20 64h61M22 76h56M34 58l4 32M50 58v32M66 58l-4 32', 3, '#8a5a34') + p('M8 46h84q3 6 0 12H8q-3-6 0-12z', '#e0a868'),
    BH_oven: p('M8 10h84v78H8z', '#f0654f') + p('M8 10h84v18H8z', '#fff4e0') + [22, 40, 60, 78].map(x => el(x, 19, 5, 5, '#5b4a6e', thin)).join('') + p('M18 38h64v40H18z', '#ffb84a') + line('M24 72q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0', 4, '#ff5a2a') + `<g transform="translate(27 31) scale(.46)">${loaf}</g>` + line('M22 34h56', 5, K) + p('M16 88h12v7H16zM72 88h12v7H72z', '#5b4a6e'),
    BH_plates: plate(50, 74, 44) + plate(50, 60, 44) + plate(50, 46, 44),
    // gà mái đỏ đứng nghiêng, quay đầu sang trái
    BH_hen: p('M70 58Q88 52 92 24q10 6 8 20q6 10-6 28z', '#a83a20') + line('M44 88v9M60 88v9M38 98h9M54 98h9', 4, '#e0922a') + p('M20 34q2-20 20-20t20 22q18 6 26 22q0 32-34 32T16 62z', '#e8643c') + p('M27 17q-3-13 6-11q4-8 10 0q8-4 7 9q-12-6-23 2z', '#d3172f') + p('M20 31L4 37l16 7z', '#ffb02f') + p('M22 44q-4 13 4 13q7-3 2-13z', '#d3172f') + el(32, 31, 4.500, 5.500, K, '') + el(33.500, 29, 1.500, 1.500, '#fff', '') + el(42, 40, 4.500, 3, '#ff9f8a', '') + p('M18 58q18 8 40-6l-2 34q-24 8-34-6z', '#fff4e0') + line('M58 53q14 4 24 2', 4, '#fff4e0') + p('M50 58q18-6 28 8q-10 16-26 8q-6-6-2-16z', '#c94a28'),
    BH_loaf: loaf,
  });
  const sit = (k, c, belly, tail) => line(tail, 12, K) + line(tail, 7, c) + p('M22 142Q18 78 50 76Q82 78 78 142z', c) + el(50, 118, 17, 21, belly, '') + el(35, 142, 12, 8, c) + el(65, 142, 12, 8, c) + A[k];
  const PAL = { dog: sit('dog', '#e0a868', '#fff3df', 'M74 134q24 2 22-24'), cat: sit('cat', '#ff9f43', '#ffe0b8', 'M74 136q30 0 20-34'), duck: line('M42 90v14M60 90v14M34 105h12M52 105h12', 4, '#ff8c2f') + A.duck };
  const pal = (k, x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="BH-pal">${PAL[k]}</g></g>`;
  const hen = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="BH-hen">${A.BH_hen}</g></g>`;
  const heart = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="BH-up">${p('M0 8Q-22-8-12-18Q-4-24 0-14Q4-24 12-18Q22-8 0 8z', '#ff5a7a')}</g></g>`;

  // ---------- khung cảnh 960x350: i là bước, done là đã làm xong bước đó
  const XS = [70, 140, 210, 280, 350];
  const outdoor = `<rect width="960" height="350" fill="#cdeeff"/><circle cx="66" cy="54" r="32" fill="#ffd23f" stroke="${K}" stroke-width="3"/><path d="M0 190q240-60 480-14t480-10v190H0z" fill="#a9e08a"/><path d="M0 232q300-22 960 0v120H0z" fill="#86cf69"/>`;
  const soil = c => p('M22 256q190-34 376 0l22 72q-210 26-420 0z', c, S.replace('"3"', '"4"')) + line('M50 286q160-16 320 0M36 312q176-14 348 0', 4, 'rgba(43,33,64,.18)');
  const watch = pal('dog', 584, 160, 1.100) + pal('cat', 712, 160, 1.100) + pal('duck', 950, 200, 1.150, true);
  const kitchen = `<rect width="960" height="350" fill="#ffe9c4"/><rect y="272" width="960" height="78" fill="#d9a368"/>${line('M0 272H960', 4, K)}<g transform="translate(572 20)"><rect width="170" height="106" rx="10" fill="#cdeeff" stroke="${K}" stroke-width="5"/><path d="M3 78q80-24 164 0v25H3z" fill="#a8713f"/>${[24, 54, 84, 114, 144].map(x => line(`M${x} 88v-14`, 5, '#e5b740')).join('')}${line('M85 2v102', 4, K)}</g>`;
  const table = (x, w, y) => p(`M${x + 24} ${y + 14}h18v${336 - y}h-18zM${x + w - 42} ${y + 14}h18v${336 - y}h-18z`, '#a8713f') + p(`M${x} ${y}h${w}q8 10 0 22H${x}q-8-12 0-22z`, '#c98a4b');
  const drops = [300, 262, 224, 186, 148, 110, 80].map((x, i) => `<g class="BH-drop" style="animation-delay:${i * .15}s">${p(`M${x} 150q10 13 0 19q-10-6 0-19z`, '#6cc8f7', thin)}</g>`).join('');
  const sprout = (x, wet) => (wet ? line(`M${x} 292V226`, 7, '#4b8f3a') + p(`M${x} 250q-26 0-30-24q28-2 30 24zM${x} 236q26 0 30-24q-28-2-30 24z`, '#6cc94f')
    : line(`M${x} 292q0-22 8-30`, 6, '#8f9a3a') + p(`M${x + 8} 262q-22-4-28 18q22 2 28-18zM${x + 8} 262q20-2 26 20q-22 0-26-20z`, '#c9c95a'));
  const STAGE = [
    d => outdoor + soil('#a8713f') + XS.map((x, i) => el(x, 288, 20, 9, '#7a4c28') + (d ? `<g class="BH-in" style="animation-delay:${i * .16}s">${grain(x - 6, 284, -25, 1.500)}${grain(x + 8, 285, 30, 1.500)}</g>` : '')).join('') + hen(392, 148, 1.750) + watch,
    d => outdoor + soil(d ? '#7a4c28' : '#c99a66') + (d ? '' : line('M100 300l12 10l-6 10M236 302l-10 10l8 10M310 268l10 8M170 272l8 10', 3, '#8a5a34')) + XS.map(x => `<g class="${d ? 'BH-grow' : ''}">${sprout(x, d)}</g>`).join('') + hen(392, 148, 1.750) + watch + (d ? `<g class="BH-sweep">${T(250, 10, 1.450, A.BH_can)}</g>` + drops : ''),
    d => outdoor + soil('#a8713f') + (d ? XS.map(x => line(`M${x - 8} 292v-16M${x} 292v-20M${x + 8} 292v-15`, 5, '#e5b740')).join('') : XS.map((x, i) => `<g class="BH-sway" style="animation-delay:-${i * .4}s">${wheat(x - 17, 296, 148, -5)}${wheat(x + 17, 296, 142, 5)}${wheat(x, 304, 162)}</g>`).join('')) + hen(392, 148, 1.750) + watch + (d ? `<g class="BH-in">${T(130, 128, 2, A.BH_basket)}</g>` : ''),
    d => kitchen + (d ? `<g class="BH-in">${T(34, 84, 2.200, A.BH_oven)}</g>${line('M110 90q-14-16 0-30t0-30M156 90q-14-16 0-30t0-30', 6, '#fff')}` : table(60, 260, 214) + el(190, 206, 74, 12, '#fff') + p('M130 202q0-44 60-46t60 46q-60 12-120 0z', '#ffeccb') + line('M168 176q10-8 22-6', 4, '#e5c79a')) + hen(392, 148, 1.750) + watch,
    d => kitchen + hen(376, 76, 1.700) + pal('dog', 84, 70, 1.300) + pal('cat', 226, 70, 1.300) + pal('duck', 892, 90, 1.550, true) + table(70, 820, 234) + (d ? [149, 291, 452, 806].map((x, i) => `<g class="BH-in" style="animation-delay:${i * .18}s">${plate(x, 236, 56)}${T(x - 45, 160, .900, slice)}</g>`).join('') + heart(80, 70, 1.300) + heart(222, 60, 1.100) + heart(364, 60, 1.200) + heart(910, 80, 1.300) : '') + p('M554 228h152v12H554z', '#8a5a34') + T(562, 118, 1.360, d ? `<g transform="translate(18 16) scale(.8)">${loaf}</g>` : loaf),
  ];

  // ---------- năm bước: [chữ tiếng Anh, câu kể, câu kết sau khi giúp, thẻ nhiễu lạ, thẻ nhiễu trong truyện]
  const NEED = EN('What does she need?'), THEY = EN('What do they need?');
  const Q = {
    seed: ['These are seeds.', 'Gà muốn gieo hạt lúa xuống đất.', 'Hạt lúa nằm ngoan trong đất rồi.', ['ball', 'bed'], ['oven', 'plates'], 'Gieo hạt lúa'],
    can: ["It's a watering can.", 'Mầm lúa khát nước, gà phải tưới cây.', 'Mầm lúa uống nước, lớn thật nhanh.', ['toothbrush', 'ball'], ['oven', 'plates'], 'Tưới nước cho lúa'],
    basket: ["It's a basket.", 'Lúa chín vàng, gà cắt lúa cho vào giỏ.', 'Giỏ lúa của gà đầy ắp rồi.', ['bed', 'umbrella'], ['oven', 'can'], 'Cắt lúa cho vào giỏ'],
    oven: ["It's an oven.", 'Gà nặn bánh mì, rồi cho vào lò nướng.', 'Bánh mì nóng hổi, thơm quá.', ['umbrella', 'ball'], ['can', 'seed'], 'Nướng bánh mì'],
    plates: ['These are plates.', 'Các bạn xin lỗi gà, rồi giúp gà dọn đĩa ra bàn.', 'Bốn bạn cùng chia nhau bánh mì.', ['toothbrush', 'bed'], ['can', 'seed'], 'Dọn đĩa, chia bánh'],
  };
  const X = { ball: "It's a ball.", bed: "It's a bed.", umbrella: "It's an umbrella.", toothbrush: "It's a toothbrush." };
  const STEP = Object.keys(Q), art = j => (Q[j] ? 'BH_' + j : j), name = j => EN(Q[j] ? Q[j][0] : X[j]);
  const ask = k => [Q[k][1], k === 'plates' ? THEY : NEED];
  const HELP = EN('Who will help me?'), NOT = EN('Not I!'), SORRY = EN('Sorry, Red Hen!'), WILL = EN('We will help you!');
  const mix = (k, lv) => (lv > 1 ? Q[k][4] : lv ? [G.shuffle(Q[k][3])[0], G.shuffle(Q[k][4])[0]] : [G.shuffle(Q[k][3])[0]]);
  game({
    id: 'be_hen', title: 'Gà Mái Đỏ', icon: '🐔', zone: 'play', skill: 'tv.be_gamai', tile: 'BH_hen', color: '#ffe0a8', order: true, rest: 1500, items: Object.fromEntries(STEP.map(k => [k, { lv: 0 }])),
    bg: meadow('#ffeec2', '#c3e38f', '#94cf66'),
    css: `.be_hen .BK-main{gap:22px}.BH-s{width:960px;height:350px;border:6px solid ${K};border-radius:36px;overflow:hidden;flex:none;box-shadow:0 9px 0 ${K};background:#cdeeff}.BH-s svg{display:block;width:100%;height:100%}
.be_hen .BK-row{height:236px;gap:40px}.be_hen .BK-row.has-scene .BK-c{width:230px;height:230px}.be_hen .BK-c>svg{width:174px!important;height:174px!important}
.BH-hen,.BH-pal,.BH-in,.BH-grow,.BH-sway{transform-box:fill-box;transform-origin:50% 100%}
.BH-ask .BH-hen{animation:BH-hop .45s ease-in-out infinite alternate}.BH-no .BH-pal{animation:BH-no .5s ease-in-out infinite}.BH-bow .BH-pal{animation:BH-bow .7s ease-in-out infinite alternate}.BH-joy .BH-hen,.BH-joy .BH-pal{animation:BH-hop .4s ease-in-out infinite alternate}
.BH-in{animation:BH-in .5s cubic-bezier(.3,1.500,.6,1) backwards}.BH-grow{animation:BH-grow 1.400s .5s ease-out backwards}.BH-sway{animation:BH-sway 1.600s ease-in-out infinite alternate}.BH-drop{animation:BH-drop .8s linear 4 both}.BH-sweep{animation:BH-sweep 1.100s ease-in-out 4 alternate}.BH-up{animation:BH-up 1.200s ease-in-out infinite alternate}
@keyframes BH-hop{to{transform:translateY(-9px)}}@keyframes BH-no{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}@keyframes BH-bow{to{transform:translateY(5px) scaleY(.94)}}
@keyframes BH-in{from{transform:scale(0)}}@keyframes BH-grow{from{transform:scaleY(.25)}}@keyframes BH-sway{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}@keyframes BH-drop{from{transform:translateY(-6px);opacity:1}80%{opacity:1}to{transform:translateY(120px);opacity:0}}@keyframes BH-sweep{to{transform:translateX(-170px)}}@keyframes BH-up{to{transform:translateY(-14px)}}`,
    hello: 'Teddy kể chuyện Gà Mái Đỏ nhé. Gà muốn làm bánh mì, con giúp gà với.', end: [EN('Yummy bread!'), 'Cùng làm, cùng ăn, bánh ngon hơn hẳn.'],
    ask, told: k => [name(k), Q[k][2]], wrong: j => [name(j)], label: k => Q[k][5], art, others: k => Q[k][3],
    showCard: () => svg('BH_hen', 180), lines: [HELP, NOT, SORRY, WILL, ...Object.keys(X).map(name)],
    play: async (c, k, lv) => {
      const i = STEP.indexOf(k), box = G.el('div', 'BH-s'), row = G.el('div', 'BK-row has-scene'); c.main.append(box, row);
      const draw = d => { box.innerHTML = `<svg viewBox="0 0 960 350" preserveAspectRatio="none">${STAGE[i](d)}</svg>`; };
      const act = async (cls, t) => { box.classList.add(cls); await c.say(t); box.classList.remove(cls); };
      draw(false); c.ear.style.visibility = 'hidden';
      if (k === 'plates') { await act('BH-bow', SORRY); await act('BH-joy', WILL); } else { await act('BH-ask', HELP); await act('BH-no', NOT); }
      const btns = G.shuffle([k, ...mix(k, lv)]).map((j, n) => { const b = G.el('button', 'BK-c', svg(art(j))); b._k = j; b.style.animationDelay = n * .12 + 's'; row.appendChild(b); return b; });
      c.ear.style.visibility = '';
      const first = await c.choose(k, btns, ask(k));
      draw(true); box.classList.add('BH-joy'); G.sfx('pop'); if (k === 'can') G.BK.noise(1.500, 2600, .12);
      await c.nap(k === 'can' ? 1900 : 1000); await c.say([name(k), Q[k][2]]);
      return first;
    },
  });
})();


// ===== Trò của Bean: làm bạn tốt. Mỗi câu một chuyện nhỏ giữa Teddy và bạn, chọn tranh việc tử tế, rồi chuyện diễn tiếp vui vẻ =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_banbe': 'Biết quan tâm bạn' });

  // ---------- nhân vật cả người, khung 100x146: đầu ở trên, tay là nét to tới điểm L và R
  const sadMouth = 'M42 77q8-8 16 0', drop = p('M24 60q-7 10 0 12q7-2 0-12z', '#6cc8f7'), brow = p('M28 44l11-6M72 44l-11-6');
  const catM = 'M50 65q-5 7-10 2M50 65q5 7 10 2', rabM = p('M50 70q-4 5-8 2M50 70q4 5 8 2') + p('M46 75h8v8h-8zM50 75v8', '#fff', S.replace('"3"', '"2"'));
  const open = y => p(`M40 ${y}q10 14 20 0z`, '#ff7f8f');
  const HEAD = {
    teddy: m => A['teddy_' + m] || A.teddy,
    back: () => el(22, 22, 14, 14, '#b87a45') + el(78, 22, 14, 14, '#b87a45') + el(50, 50, 38, 36, '#c98a52'),
    cat: m => (m === 'sad' ? A.cat.replace(catM, 'M50 65v4' + sadMouth) + brow + drop : A.cat.replace(p(catM), open(66))),
    rabbit: m => (m === 'sad' ? A.rabbit.replace(rabM, p(sadMouth)) + p('M30 49l11-6M70 49l-11-6') + drop : A.rabbit.replace(rabM, open(71))),
  };
  const COL = { teddy: ['#c98a52', '#ffe2bd', '#ff5a5a'], back: ['#c98a52', '#c98a52', '#ff5a5a'], cat: ['#ff9f43', '#fff0d8', '#3f8cff'], rabbit: ['#ffffff', '#ffe3ea', '#8d6be8'] };
  const arm = (a, b, c) => { const d = `M${a}L${b}`; return p(d, 'none', S.replace('"3"', '"17"')) + p(d, 'none', S.replace('"3"', '"11"').replace(K, c)); };
  const at = (x, y, s, h, o = '') => `<g transform="translate(${x} ${y}) scale(${s})${o}">${h}</g>`;
  // o: m nét mặt, L, R điểm tay trái, phải (trên hình), sit: ngồi bệt, c: lớp để cử động
  const fig = (who, x, y, s, o = {}) => {
    const [c, belly, scarf] = COL[who], L = o.L || [18, 120], R = o.R || [82, 120];
    const legs = o.sit ? el(24, 134, 17, 10, c) + el(76, 134, 17, 10, c) + el(17, 134, 6, 6, belly, '') + el(83, 134, 6, 6, belly, '') : el(37, 137, 12, 9, c) + el(63, 137, 12, 9, c);
    const g = legs + el(50, 111, 25, 27, c) + el(50, 114, 15, 18, belly, '') + arm([33, 102], L, c) + arm([67, 102], R, c) + p('M31 90q19 12 38 0l-2 10q-17 9-34 0z', scarf) + HEAD[who](o.m || 'happy');
    return at(x, y, s, `<g class="${o.c || ''}">${g}</g>`);
  };
  // vịt quay mặt sang trái, mắt nhìn Teddy
  const duck = (x, y, s, c = '') => at(x, y, s, `<g class="${c}"><g transform="translate(100 0) scale(-1 1)">${A.duck}${p('M40 90v8h10M56 90v8h10', 'none', S.replace('"3"', '"5"').replace(K, '#ff8c2f'))}</g></g>`);
  const pal = (who, x, y, s, o = {}) => (who === 'duck' ? duck(x + 2 * s, y + 46 * s, s, o.c) : fig(who, x, y, s, o));

  const heart = (x, y, s, c = '') => at(x, y, s, `<g class="${c}">${p('M50 86Q8 56 12 32Q18 10 38 16q9 4 12 14q3-10 12-14q20-6 26 16Q92 56 50 86z', '#ff5a7a')}</g>`);
  const bubble = (x, y, s, h) => at(x, y, s, p('M14 8h72q12 0 12 12v44q0 12-12 12H44L22 96l4-20H14Q2 76 2 64V20Q2 8 14 8z', '#fff') + h);
  const gift = (x, y, s) => at(x, y, s, p('M14 40h72v52H14z', '#5bb8f5') + p('M8 26h84v18H8z', '#8fd0ff') + p('M42 26h16v66H42z', '#ff5a7a') + p('M50 26Q20 24 24 8q14-8 26 18q12-26 26-18q4 16-26 18z', '#ff5a7a'));
  const car = (x, y, s) => at(x, y, s, p('M6 70V50q0-6 8-7l12-1l12-18h30l14 20q12 2 12 10v16z', '#4fc24a') + p('M36 42l8-11h20l8 11z', '#d8f1ff') + el(28, 72, 11, 11, '#4a4456') + el(74, 72, 11, 11, '#4a4456') + el(28, 72, 4, 4, '#fff', '') + el(74, 72, 4, 4, '#fff', ''));
  const block = (x, y, c, r = 0, s = 1) => at(x, y, s, p('M0 0h34v34H0z', c) + el(17, 17, 7, 7, '#fff', 'opacity=".6"'), ` rotate(${r})`);
  const BC = ['#ff5a5a', '#ffd23f', '#5bb8f5', '#6cc94f', '#ff9ecb'];
  const tower = (x, y, s, n = 5) => at(x, y, s, BC.slice(0, n).map((c, i) => block(0, -34 * (i + 1), c)).join(''));
  // cầu trượt khung 200x180, thang bên trái, máng dốc sang phải
  const slide = (x, y, s) => at(x, y, s, p('M22 176L36 42M62 176V42', 'none', S.replace('"3"', '"9"')) + p('M26 146h36M29 116h33M32 86h30', 'none', S.replace('"3"', '"7"').replace(K, '#ffb000')) + p('M28 42h42Q112 58 142 128q12 28 52 30v16q-60 2-76-38Q96 76 66 62H28z', '#ff6b8b') + p('M34 42V14M66 42V14M34 16h32', 'none', S.replace('"3"', '"6"').replace(K, '#5b7fd6')));
  const stone = (x, y) => p(`M${x} ${y}q4-20 22-18q18 2 20 18z`, '#a9b3c4');

  // ---------- tranh việc làm trên thẻ, khung 100x100
  const ground = '<ellipse cx="50" cy="88" rx="50" ry="9" fill="#a9dd86"/>';
  const DO = {
    fall: f => ground + fig('teddy', -2, 10, .53, { R: [102, 116] }) + pal(f, 48, 16, .5, { L: [-2, 110] }),
    sad: f => ground + pal(f, 38, 20, .5, { L: [30, 124], R: [70, 124] }) + fig('teddy', 8, 20, .5, { R: [98, 112], L: [24, 122] }) + heart(35, 0, .27),
    gift: () => ground + fig('teddy', -4, 16, .53, { L: [30, 122], R: [70, 122] }) + gift(8, 60, .3) + bubble(46, 0, .52, heart(20, 12, .6)),
    hello: f => ground + fig('teddy', -2, 14, .52, { R: [104, 62] }) + p('M56 34q5 4 5 10M60 28q8 6 8 16') + pal(f, 52, 28, .44, {}),
    toy: f => ground + fig('teddy', -3, 20, .48, { R: [92, 112], L: [14, 112] }) + pal(f, 53, 20, .48, { L: [8, 112], R: [84, 116] }) + `<g transform="translate(37 57) scale(.27)">${A.ball}</g>` + car(-3, 70, .22),
    tower: f => ground + fig('teddy', -5, 22, .46, { R: [98, 92] }) + pal(f, 56, 22, .46, { L: [4, 98] }) + tower(41.5, 88, .48, 4),
    slide: () => ground + slide(30, 22, .37) + fig('cat', 32, 1, .27, { sit: 1 }) + fig('teddy', -8, 38, .34, { R: [70, 120] }),
  };
  const NO = {
    x_walk: ['Teddy is walking away.', 'Teddy đang đi chỗ khác.', f => p('M34 100Q44 62 62 40h12Q70 66 78 100z', '#ffe3b0', '') + fig('back', 45, 6, .5, { L: [6, 112], R: [92, 100] }) + p('M42 40h-9M42 50h-13M42 60h-9') + (f === 'duck' ? pal(f, -4, 48, .36) : pal(f, -6, 42, .38, { m: 'sad' }))],
    x_sleep: ['Teddy is sleeping.', 'Teddy đang ngủ.', () => `<g transform="translate(0 4)">${A.bed}</g>` + at(4, 14, .44, HEAD.teddy('sleepy')) + p('M38 62q0-18 16-18h26q14 0 14 18v8H38z', '#7f9cff')],
    x_cake: ['Teddy is eating cake.', 'Teddy đang ăn bánh.', () => fig('teddy', 18, 0, .64, { m: 'eat', L: [18, 114], R: [82, 114] }) + p('M4 88h92v8H4z', '#e0a060') + at(27, 47, .46, A.cake)],
  };

  // ---------- chuyện nhỏ, khung 640x240, đất ở y khoảng 215
  const T = (x, o) => fig('teddy', x, 50, 1.12, o);
  const fr = (who, x, o) => pal(who, x, 50, 1.12, o);
  const hearts = x => heart(x, 6, .42, 'KD-h') + heart(x + 46, 24, .3, 'KD-h2') + heart(x - 34, 26, .28, 'KD-h2');
  // khoá: bạn, mức, câu Việt, câu Anh, câu lịch sự, câu kể khi đúng, nhãn, cảnh trước, cảnh sau
  const Q = {
    fall: ['rabbit', 0, 'Bạn Thỏ bị ngã.', 'Rabbit fell down.', 'Are you okay?', 'Teddy đỡ Thỏ dậy và hỏi thăm bạn.', 'Bạn ngã: đỡ bạn dậy',
      () => T(120, { m: 'wow' }) + stone(336, 212) + fig('rabbit', 400, 62, 1.06, { m: 'sad', sit: 1, L: [20, 122], R: [80, 122] }) + p('M404 100l-12-8M402 118h-14M518 100l12-8M520 118h14'),
      () => T(196, { R: [96, 106], c: 'KD-j' }) + fr('rabbit', 314, { L: [4, 106], c: 'KD-j' }) + hearts(290)],
    gift: ['duck', 0, 'Vịt tặng quà cho Teddy.', 'A present for Teddy!', 'Thank you!', 'Teddy nói cảm ơn bạn Vịt.', 'Được tặng quà: nói cảm ơn',
      () => T(130, { m: 'wow' }) + fr('duck', 400) + `<g class="KD-g">${gift(300, 120, .92)}</g>`,
      () => T(160, { L: [32, 124], R: [68, 124], c: 'KD-j' }) + gift(181, 146, .66) + fr('duck', 380, { c: 'KD-j2' }) + hearts(304)],
    hello: ['duck', 0, 'Bạn Vịt đến chơi.', 'Duck is here!', 'Hello!', 'Teddy vẫy tay chào bạn.', 'Bạn đến chơi: chào bạn',
      () => T(110) + p('M500 216V104L556 60L612 104V216z', '#ffe2a8') + p('M490 110L556 54L622 110', 'none', S.replace('"3"', '"10"').replace(K, '#e8473f')) + p('M534 216v-62q0-20 22-20t22 20v62z', '#8a5a34') + `<g class="KD-in">${fr('duck', 370)}</g>`,
      () => T(180, { R: [112, 60], c: 'KD-j' }) + p('M314 100q10 8 10 22M324 90q15 12 15 32') + fr('duck', 356, { c: 'KD-j2' }) + hearts(330)],
    sad: ['rabbit', 0, 'Thỏ buồn, ngồi một mình.', 'Rabbit is sad.', "It's okay, my friend!", 'Teddy ôm bạn Thỏ. Thỏ vui rồi!', 'Bạn buồn: ôm bạn',
      () => T(90, { m: 'wow' }) + p('M362 178h186v16H362zM380 194v24M530 194v24', '#c98a4b') + fig('rabbit', 400, 36, 1.08, { m: 'sad', sit: 1, L: [32, 122], R: [68, 122] }),
      () => fr('rabbit', 306, { L: [34, 124], R: [72, 124] }) + T(238, { L: [22, 124], R: [104, 110], c: 'KD-l' }) + hearts(290)],
    toy: ['cat', 1, 'Mèo không có đồ chơi.', 'Cat has no toys.', 'Here you are!', 'Teddy cho Mèo chơi chung.', 'Bạn không có đồ chơi: chia cho bạn',
      () => T(120, { L: [0, 116], R: [100, 116] }) + `<g transform="translate(222 148) scale(.62)">${A.ball}</g>` + car(58, 154, .74) + fr('cat', 410, { m: 'sad', L: [4, 116], R: [96, 116] }),
      () => T(150, { L: [0, 116], R: [92, 116], c: 'KD-j' }) + car(88, 154, .74) + fr('cat', 350, { L: [30, 120], R: [70, 120], c: 'KD-j2' }) + `<g class="KD-j2"><g transform="translate(377 150) scale(.58)">${A.ball}</g></g>` + hearts(294)],
    tower: ['cat', 1, 'Ối, Teddy làm đổ tháp của Mèo.', 'Oh no, the tower fell!', 'Sorry!', 'Teddy xin lỗi và xếp lại tháp cùng Mèo.', 'Lỡ làm đổ tháp: xin lỗi, xếp lại',
      () => T(120, { m: 'wow', L: [8, 88], R: [92, 88] }) + block(256, 182, BC[0]) + block(292, 182, BC[1]) + block(312, 144, BC[2], 14) + block(346, 188, BC[3], -10) + block(394, 186, BC[4], 8) + fr('cat', 440, { m: 'sad' }),
      () => T(166, { R: [98, 92], c: 'KD-j' }) + tower(299, 217, 1.22) + fr('cat', 358, { L: [2, 92], c: 'KD-j2' })],
    slide: ['cat', 1, 'Hai bạn cùng muốn chơi cầu trượt.', 'Two friends, one slide!', 'Your turn!', 'Teddy đợi cho Mèo trượt trước.', 'Cùng muốn trượt: đợi đến lượt',
      () => slide(330, 14, 1.15) + T(70, { m: 'wow', R: [100, 88] }) + fr('cat', 200, { R: [100, 88] }),
      () => slide(270, 14, 1.15) + `<g class="KD-sl">${fig('cat', 372, 34, .86, { sit: 1, L: [0, 78], R: [100, 78] })}</g>` + T(110, { R: [112, 60], c: 'KD-j' })],
  };
  const land = '<path d="M0 0h640v240H0z" fill="#d3f0ff"/><path d="M0 150q160-46 340-10t300-14v114H0z" fill="#b9e79a"/><path d="M0 204q200-18 640-4v40H0z" fill="#8fd672"/>';
  const scene = (k, after) => land + Q[k][after ? 8 : 7]();
  const plain = s => s.replace(/ class="[^"]*"/g, '');
  const WHAT = EN('What can Teddy do?');
  const wrongs = k => Object.keys(NO).filter(j => !(k === 'slide' && j === 'x_walk'));   // bỏ đi chỗ khác thì cũng là nhường cầu trượt, nên không dùng
  const pic = (j, k) => (NO[j] ? NO[j][2](Q[k][0]) : DO[j](Q[j][0]));
  const ask = k => [Q[k][2], EN(Q[k][3]), WHAT], told = k => [EN(Q[k][4]), Q[k][5]];

  game({
    id: 'be_kind', zone: 'me', title: 'Làm Bạn Tốt', icon: '🤝', skill: 'kn.be_banbe', rounds: 4, color: '#ffd3dc',
    tile: plain(DO.sad('rabbit')), items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k][1] }])),
    bg: meadow('#ffe6ee', '#cdeaa6', '#a4d97c'),
    css: `.be_kind .BK-main{gap:22px}.be_kind .KD-s{width:880px;height:330px;flex:none;border:7px solid ${K};border-radius:40px;overflow:hidden;background:#d3f0ff;box-shadow:0 9px 0 rgba(43,33,64,.25);animation:BK-in .5s;transition:width .5s,height .5s}
.be_kind .KD-s>svg{width:100%;height:100%;display:block}.be_kind .KD-s.big{width:980px;height:470px}
.KD-l,.KD-h,.KD-h2{transform-box:fill-box}
.be_kind .BK-c{width:276px;height:264px}.be_kind .BK-c>svg{width:224px;height:224px}
.be_kind .KD-3{gap:22px}.be_kind .KD-3 .BK-c{width:244px}.be_kind .KD-3 .BK-c>svg{width:204px;height:204px}
.be_kind .BK-word{font-size:58px;white-space:nowrap}
.KD-j{animation:KD-j .7s ease-in-out infinite alternate}.KD-j2{animation:KD-j .7s ease-in-out -.350s infinite alternate}@keyframes KD-j{to{transform:translateY(-9px)}}
.KD-l{animation:KD-l 1s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes KD-l{to{transform:rotate(4deg)}}
.KD-h{animation:KD-h 1s ease-in-out infinite alternate;transform-origin:50% 50%}.KD-h2{animation:KD-h 1s ease-in-out -.500s infinite alternate;transform-origin:50% 50%}@keyframes KD-h{from{transform:scale(.8)}to{transform:scale(1.15) translateY(-8px)}}
.KD-in{animation:KD-in 1.200s ease-out backwards}@keyframes KD-in{from{transform:translateX(150px)}}
.KD-g{animation:KD-g .8s ease-out backwards}@keyframes KD-g{from{transform:translateX(90px)}}
.KD-sl{animation:KD-sl 1.500s ease-in .3s both}@keyframes KD-sl{0%{transform:translate(-86px,-72px)}25%{transform:translate(-50px,-58px)}100%{transform:translate(66px,46px)}}`,
    hello: 'Teddy muốn làm bạn tốt. Con chọn giúp Teddy nhé.', end: [EN('You are a good friend!'), 'Bean là bạn tốt!'],
    label: k => Q[k][6], ask, told, lines: Object.values(NO).flatMap(n => [EN(n[0]), n[1]]),
    card: k => ({
      ask: ask(k), show: `<svg viewBox="0 0 640 240" style="width:440px;height:165px;display:block;border-radius:20px;overflow:hidden">${plain(scene(k))}</svg>`,
      opts: [{ html: svg(plain(pic(k, k)), 150), ok: true }, { html: svg(plain(pic(G.shuffle(wrongs(k))[0], k)), 150) }], why: told(k), brief: told(k),
    }),
    play: async (c, k, lv) => {
      const view = after => `<svg viewBox="0 0 640 240" preserveAspectRatio="xMidYMax slice">${scene(k, after)}</svg>`;
      const box = G.el('div', 'KD-s', view()), row = G.el('div', 'BK-row' + (lv > 1 ? ' KD-3' : '')); c.main.append(box, row);
      const btns = G.shuffle([k, ...G.shuffle(wrongs(k)).slice(0, lv > 1 ? 2 : 1)]).map((j, i) => {
        const b = G.el('button', 'BK-c', svg(pic(j, k))); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b;
      });
      c.mood('wow');
      const first = await c.choose(k, btns, ask(k), { wrong: j => [EN(NO[j][0]), NO[j][1]] });
      row.remove(); box.innerHTML = view(1); box.classList.add('big');
      c.main.appendChild(G.el('div', 'BK-word', Q[k][4])); G.sfx('pop');
      await c.say(told(k)); await c.nap(1600);
      return first;
    },
  });
})();

