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


// ===== Trò của Bean: quay đồng hồ cho một ngày của Teddy trôi qua: sáng, chiều, tối, đêm. Không bắt đọc giờ. =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note } = G.BK, N = '', at = (t, a) => `<g transform="${t}">${a}</g>`;
  Object.assign(G.learn.SKILLS, { 'toan.be_buoi': 'Các buổi trong ngày' });
  const thick = (w, c = K) => S.replace('"3"', `"${w}"`).replace(K, c), limb = (d, w = 13, c = '#c98a52') => p(d, 'none', thick(w)) + p(d, 'none', thick(w - 5, c));
  const face = (m, x, y, s, r = 0) => at(`translate(${x} ${y}) scale(${s})${r ? ` rotate(${r} 50 50)` : ''}`, A['teddy_' + m].replace(/<text.*<\/text>/, ''));
  const star = (x, y, r, f = '#ffe14d') => p(`M${x} ${y - r}Q${x + r * .2} ${y - r * .2} ${x + r} ${y}Q${x + r * .2} ${y + r * .2} ${x} ${y + r}Q${x - r * .2} ${y + r * .2} ${x - r} ${y}Q${x - r * .2} ${y - r * .2} ${x} ${y - r}z`, f, N);
  const MOON = 'M60 8A43 43 0 1 0 93 66A36 36 0 0 1 60 8z';
  // Teddy trong phòng, khung 150x100
  const bed = p('M10 38v58M140 58v38', 'none', thick(8, '#8a5a34')) + p('M12 74h126v14H12z', '#c98a4b');
  Object.assign(A, {
    BCK_wake: bed + p('M16 62q0-10 10-10h22v22H16z', '#fff') + limb('M52 56Q32 46 28 20') + limb('M88 56Q108 46 112 20') + el(70, 66, 23, 18, '#c98a52') + face('happy', 38, 0, .64) + p('M34 86q0-16 16-16h70q16 0 16 16v2H34z', '#ffb84d') + p('M56 71l-3 16M78 70v17M100 70l3 16', 'none', thick(3, '#fff')),
    BCK_lunch: el(75, 74, 26, 26, '#c98a52') + face('eat', 40, 0, .7) + p('M56 6Q75-10 94 6l-3 7Q75 4 59 13z', '#fff') + limb('M98 66Q122 62 118 42') + p('M118 44L100 48', 'none', thick(6)) + p('M118 44L100 48', 'none', thick(3, '#dde3ee')) + el(97, 48, 7, 5, '#dde3ee') + p('M10 76h130v9H10z', '#c98a4b') + p('M22 85v14M128 85v14', 'none', thick(7, '#8a5a34')) + p('M46 60q6-14 16-9q10-9 18 0q12-4 14 9z', '#fff') + p('M42 59h56q-2 18-18 18H60q-16 0-18-18z', '#5bb8f5') + at('translate(14 52) scale(.25)', A.apple) + at('translate(106 48) scale(.28)', A.orange),
    BCK_bath: face('happy', 36, 4, .66) + [[50, 16, 9], [62, 7, 10], [76, 6, 11], [88, 15, 9]].map(a => el(a[0], a[1], a[2], a[2], '#fff')).join('') + limb('M104 60Q122 52 124 36') + p('M26 92v7M124 92v7', 'none', thick(8, '#8a93a8')) + p('M10 58h130q0 36-26 36H36q-26 0-26-36z', '#fff') + p('M6 52h138v9H6z', '#8fd8ff') + [[22, 48, 9], [36, 44, 8], [50, 48, 9], [98, 48, 8], [112, 46, 9], [134, 48, 7]].map(a => el(a[0], a[1], a[2], a[2], '#eaf8ff')).join('') + at('translate(108 16) scale(.34)', A.duck) + el(20, 20, 6, 6, '#eaf8ff') + el(30, 8, 4, 4, '#eaf8ff'),
    BCK_sleep: bed + p('M15 64q0-14 14-14h26q12 0 12 14v11H15z', '#fff') + face('sleepy', 14, 14, .58, -10) + p('M22 34Q24 4 50 8Q70 10 78 28Q66 22 60 24Q40 22 22 34z', '#6f8cff') + el(80, 31, 6, 6, '#fff') + p('M54 88q-2-30 20-30h46q18 0 18 22v8z', '#7f9cff') + star(84, 74, 7) + star(106, 70, 6) + star(124, 78, 6) + [[92, 34, 10], [110, 18, 13]].map(([x, y, s]) => p(`M${x} ${y}h${s}l${-s} ${s}h${s}`, 'none', thick(4, '#5b7fd6'))).join(''),
  });
  const PART = ['morning', 'afternoon', 'evening', 'night'];
  const FAR = { morning: 'night', afternoon: 'night', evening: 'afternoon', night: 'afternoon' };   // mức dễ: hai tranh có trời khác hẳn nhau
  // giờ dừng, việc của Teddy, hình, trời trên thẻ, câu Anh, câu Việt, tên tiếng Việt
  const T = {
    morning: [7, 'BCK_wake', ['#ffd3c2', '#ffeec2'], 'Teddy wakes up.', 'Teddy thức dậy.', 'Buổi sáng'],
    afternoon: [13, 'BCK_lunch', ['#6cc8f7', '#bfeaff'], 'Teddy eats lunch.', 'Teddy ăn trưa.', 'Buổi trưa'],
    evening: [18, 'BCK_bath', ['#a86bb0', '#ff9f5a'], 'Teddy takes a bath.', 'Teddy đi tắm.', 'Buổi tối'],
    night: [20.7, 'BCK_sleep', ['#1d2760', '#34418f'], 'Teddy goes to sleep.', 'Teddy đi ngủ.', 'Ban đêm'],
  };
  const SEE = k => [EN(`It's ${k}! ${T[k][3]}`), T[k][4]], WHICH = k => EN(`Which one is ${k}?`), NEXT = EN('What comes next?'), TURN = EN('Turn the clock!'), TIP = 'Con quay kim đồng hồ nhé.';
  const sun = (r = 40) => Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36})">${p(`M${-r * .26} ${-r * 1.14}L0 ${-r * 1.62}L${r * .26} ${-r * 1.14}z`, '#ff9f2f')}</g>`).join('') + el(0, 0, r, r, '#ffd92e') + el(-r * .34, -r * .1, r * .11, r * .15, K, N) + el(r * .34, -r * .1, r * .11, r * .15, K, N) + p(`M${-r * .32} ${r * .24}q${r * .32} ${r * .32} ${r * .64} 0`);
  const moon = p(MOON, '#ffe14d') + el(45, 50, 3.6, 4.6, K, N) + p('M42 66q8 6 15 0');
  // tranh một buổi, khung 200x210, không dùng class (thẻ ôn bài cũng lấy hình này)
  const pic = (k, w) => {
    const [, art, sky] = T[k], up = { morning: at('translate(42 62)', sun(21)), afternoon: at('translate(100 38)', sun(20)), evening: at('translate(158 74)', sun(24)), night: at('translate(132 8) scale(.52)', moon) + [[24, 26], [62, 14], [96, 40], [40, 58], [112, 18]].map(([x, y], i) => star(x, y, i % 2 ? 9 : 12, '#fff')).join('') }[k];
    return `<svg viewBox="0 0 200 210" style="width:${w}px;height:${Math.round(w * 1.05)}px;display:block">${p('M0 0H200V50H0z', sky[0], N)}${p('M0 50H200V110H0z', sky[1], N)}${up}${p('M0 88Q60 70 110 84T200 78V210H0z', k === 'night' ? '#2f6b63' : k === 'evening' ? '#6f9a5c' : '#9bdc78', N)}${p('M10 98H190V202H10z', k === 'night' ? '#6d73b8' : k === 'evening' ? '#ffe0a8' : '#fff4d9')}${at('translate(14 88) scale(1.14)', A[art])}</svg>`;
  };

  // ---------- trời đổi màu theo giờ: [giờ, trên, dưới, độ tối]
  const SKY = [[4, '#18225a', '#2f3c86', 1], [5.4, '#2a3478', '#5a5aa6', .8], [6.4, '#e79bb4', '#ffd0a0', .25], [8, '#8fd4ff', '#ffeecb', 0], [11, '#5fc0f7', '#c9eeff', 0], [15.5, '#6cc4f5', '#d9f1ff', 0], [17.2, '#8f9fe0', '#ffc27a', .1], [18.3, '#7a5cb0', '#ff9a62', .35], [19.4, '#2f3580', '#8a5aa0', .8], [20.6, '#18225a', '#2f3c86', 1]];
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), mix = (a, b, f) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * f)).join()})`;
  const sky = h => { let i = 1; while (i < SKY.length - 1 && SKY[i][0] < h) i++; const a = SKY[i - 1], b = SKY[i], f = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [mix(a[1], b[1], f), mix(a[2], b[2], f), a[3] + (b[3] - a[3]) * f]; };
  const doing = h => (h < 6.6 ? 3 : h < 11.5 ? 0 : h < 16.8 ? 1 : h < 19.8 ? 2 : 3);
  const GROUND = 'M0 330Q160 262 360 300T700 292T1000 280V400H0z';
  const tree = (x, y, s) => at(`translate(${x} ${y}) scale(${s})`, p('M-8 0V-50H8V0z', '#a86a3a') + p('M0-150q34 0 36 32q28 12 14 42q-14 24-50 22q-36 2-50-22q-14-30 14-42q2-32 36-32z', '#5cb84a'));
  const TREES = tree(330, 350, .9) + tree(424, 372, .62), land = p(GROUND, '#8fd46c', N) + p('M60 380q30-26 62 0z', '#7cc45a', N) + TREES;
  // nhà mở một mặt: phòng của Teddy ở x 540..840, y 168..388 (vẽ ở 350 rồi dời 190)
  const house = p('M588 128V66h34v84z', '#e58a5a') + p('M322 160L500 34L678 160L664 178H336z', '#ff6f5e') + p('M340 172H660V392H340z', '#ffe3b0', S.replace('"3"', '"5"'));
  const scene = `<svg viewBox="0 0 1000 400" preserveAspectRatio="none"><defs><linearGradient id="BCKsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".85"/></linearGradient></defs><rect width="1000" height="400" fill="url(#BCKsky)"/><g class="stars">${[[60, 50], [150, 110], [250, 40], [330, 96], [420, 30], [690, 40], [770, 110], [860, 46], [950, 120], [40, 180], [270, 170], [720, 190], [930, 210]].map(([x, y], i) => star(x, y, i % 3 ? 11 : 16, '#fff')).join('')}</g><g class="moon"><g transform="translate(-50 -50)">${moon}</g></g><g class="sun">${sun(44)}</g>${land}<g transform="translate(190 0)">${house}</g><g class="dark"><path d="${GROUND}M512 160L690 34L778 96V66H812V120L868 160L854 178H526z" fill="#1a2358"/>${TREES.replace(/(fill|stroke)="#\w+"/g, '$1="#1a2358"')}</g><rect class="room" x="542" y="184" width="296" height="198" rx="8" fill="#fff8e6" stroke="${K}" stroke-width="4"/>${[...PART].map((k, i) => `<g class="act a${i}" transform="translate(547 188) scale(1.92)"><g class="go">${A[T[k][1]]}</g></g>`).join('')}</svg>`;
  // đồng hồ: kim to chỉ giờ, bé quay kim này; kim nhỏ tự chạy theo
  const clock = `<svg viewBox="-150 -150 300 300">${p('M-96 96l-26 38M96 96l26 38', 'none', thick(16, '#8a5a34'))}${el(-84, -108, 34, 26, '#ffb52e', `${S.replace('"3"', '"5"')} transform="rotate(-38 -84 -108)"`)}${el(84, -108, 34, 26, '#ffb52e', `${S.replace('"3"', '"5"')} transform="rotate(38 84 -108)"`)}${el(0, 0, 128, 128, '#ff6f8f', S.replace('"3"', '"6"'))}${el(0, 0, 106, 106, '#fffdf5', S.replace('"3"', '"5"'))}${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6, x = 86 * Math.sin(a), y = -86 * Math.cos(a); return (i + 1) % 3 ? el(x, y, 5, 5, '#b8ab93', N) : `<text x="${x}" y="${y + 11}" text-anchor="middle" font-size="30" font-weight="900" fill="${K}" font-family="'Baloo 2',Arial">${i + 1}</text>`; }).join('')}
<g class="mh">${p('M0 14V-78', 'none', thick(7, '#5b7fd6'))}</g><g class="hh">${p('M-9 16V-44H-24L0-76L24-44H9V16z', '#ff5a5a', S.replace('"3"', '"5"'))}</g>${el(0, 0, 13, 13, '#ffd23f', S.replace('"3"', '"5"'))}</svg>`;

  const DAY = new WeakMap();                                          // mỗi lượt là một ngày, đồng hồ chạy tiếp từ buổi trước
  game({
    id: 'be_clock', zone: 'math', title: 'Teddy Làm Gì Nhỉ', icon: '⏰', skill: 'toan.be_buoi', color: '#ffd9a8', rounds: 4, order: true,
    items: Object.fromEntries(PART.map(k => [k, { lv: 0 }])),
    tile: at('translate(50 54) scale(.31)', clock.replace(/<\/?svg[^>]*>/g, '').replace('class="mh"', 'transform="rotate(0)"').replace('class="hh"', 'transform="rotate(110)"')),
    bg: meadow('#fff0d0', '#c6e59c', '#98d478'),
    css: `.BCK{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;flex:none}
.BCK-s{position:absolute;left:0;top:0;width:1000px;height:392px;border-radius:40px;overflow:hidden;border:6px solid ${K};box-sizing:border-box;box-shadow:0 8px 0 rgba(43,33,64,.25)}.BCK-s>svg{width:100%;height:100%;display:block}
.BCK-s .act{visibility:hidden}.BCK-s .act.on{visibility:visible}.BCK-s .go{transform-box:fill-box;transform-origin:50% 100%}.BCK-s .act.on .go{animation:BCK-in .45s ease-out}.BCK-s.yay .act.on .go{animation:BCK-yay .55s ease-in-out infinite alternate}
.BCK-c1,.BCK-c2{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#ff8fa8 0 34px,#ff7a98 34px 68px);transition:transform .6s ease-in-out;z-index:3}.BCK-c1{left:0;transform:translateX(-101%);border-right:5px solid ${K}}.BCK-c2{right:0;transform:translateX(101%);border-left:5px solid ${K}}.BCK-s.shut .BCK-c1,.BCK-s.shut .BCK-c2{transform:none}
.BCK-k{position:absolute;left:360px;top:376px;width:290px;height:290px;padding:0;border-radius:50%;background:none;touch-action:none;z-index:5}.BCK-k>svg{width:290px;height:290px;overflow:visible;display:block;pointer-events:none}.BCK-k.next>svg{animation:BCK-ring .5s ease-in-out infinite alternate}
.BCK-m{position:absolute;top:402px;width:150px;height:158px;border-radius:30px;border:5px dashed rgba(43,33,64,.4);box-sizing:border-box;overflow:hidden;background:rgba(255,255,255,.35)}.BCK-m.on{border:5px solid ${K};background:none}.BCK-m.new{animation:BK-in .5s backwards}.BCK-m.lit{animation:BCK-lit .5s}
.BCK-h{position:absolute;left:505px;top:521px;z-index:9;font-size:92px;line-height:1;margin:-4px 0 0 -42px;pointer-events:none;filter:drop-shadow(0 4px 0 rgba(43,33,64,.3))}
.BCK-q{position:absolute;left:0;right:0;top:406px;gap:36px}.BCK-q .BK-c{width:236px;height:248px;border-radius:36px;overflow:hidden}.BCK-q .BK-c>svg{width:222px;height:234px;display:block}
@keyframes BCK-in{from{transform:translateY(24px) scale(.8);opacity:0}}@keyframes BCK-yay{from{transform:rotate(-2.500deg)}to{transform:rotate(2.500deg) scale(1.05)}}@keyframes BCK-ring{to{transform:scale(1.05)}}@keyframes BCK-lit{45%{transform:translateY(-26px) scale(1.14)}}`,
    hello: 'Con quay đồng hồ, xem Teddy làm gì nhé.', end: [EN('Good night, Teddy!'), 'Bean giúp Teddy qua một ngày rồi!'],
    ask: k => [WHICH(k)], told: SEE, wrong: j => [EN(`That's ${j}.`)], label: k => `${T[k][5]} (${T[k][4].replace(/^Teddy |\.$/g, '')})`,
    lines: [TURN, TIP, NEXT],
    card: k => { const o = FAR[k]; return { ask: [WHICH(k)], show: svg('teddy_wow', 170), opts: [{ html: pic(k, 146), ok: true }, { html: pic(o, 146) }], why: SEE(k), brief: SEE(k) }; },
    play: async (c, k, lv) => {
      const n = PART.indexOf(k); if (!n || !DAY.has(c)) DAY.set(c, { h: n ? T[PART[n - 1]][0] : 5 });
      const day = DAY.get(c), stop = T[k][0], from = day.h, box = G.el('div', 'BCK', `<div class="BCK-s">${scene}<div class="BCK-c1"></div><div class="BCK-c2"></div></div>`); c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      const view = box.firstChild, $ = s => view.querySelector(s), stops = view.querySelectorAll('stop'), acts = [...view.querySelectorAll('.act')], knob = G.el('button', 'BCK-k', clock); knob.setAttribute('aria-label', 'Đồng hồ');
      const medals = PART.map((j, i) => { const e = G.el('div', 'BCK-m' + (i < n ? ' on' : ''), i < n ? pic(j, 140) : ''); e.style.left = [10, 178, 682, 850][i] + 'px'; return e; });
      const low = G.el('div', ''); low.append(...medals, knob); box.appendChild(low);
      let shown = -1;
      const draw = h => {
        const [a, b, d] = sky(h); stops[0].setAttribute('stop-color', a); stops[1].setAttribute('stop-color', b);
        const f = (h - 6) / 12.7, sx = 60 + 880 * f, sy = 330 - 262 * Math.sin(Math.PI * Math.max(-.12, Math.min(1.12, f))) + (f < 0 || f > 1 ? 60 : 0); $('.sun').setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
        const m = h < 12 ? [840 + (h - 5) * 60, 84 + Math.max(0, h - 4.8) * 150] : [260 - (20.7 - h) * 90, 84 + (20.7 - h) * 100]; $('.moon').setAttribute('transform', `translate(${m[0].toFixed(1)} ${m[1].toFixed(1)}) scale(.95)`); $('.moon').setAttribute('opacity', Math.max(0, Math.min(1, d * 2 - .6)));
        $('.stars').setAttribute('opacity', Math.max(0, d * 1.5 - .5)); $('.dark').setAttribute('opacity', (d * .55).toFixed(3)); $('.room').setAttribute('fill', d > .7 ? '#8f95d0' : d > .2 ? '#ffe3a6' : '#fff8e6');
        const i = doing(h); if (i !== shown) { shown = i; acts.forEach((e, j) => e.classList.toggle('on', j === i)); }
        knob.querySelector('.hh').setAttribute('transform', `rotate(${(h % 12) * 30})`); knob.querySelector('.mh').setAttribute('transform', `rotate(${(h * 360) % 360})`);
      };
      draw(from);
      const pick = async (ask, m) => {
        const list = G.shuffle([k, ...(m === 1 ? [FAR[k]] : G.shuffle(PART.filter(j => j !== k)).slice(0, 2))]);
        low.style.display = 'none'; const row = G.el('div', 'BK-row BCK-q'); box.appendChild(row);
        const btns = list.map((j, i) => { const b = G.el('button', 'BK-c', pic(j, 222)); b._k = j; b.setAttribute('aria-label', T[j][5]); b.style.animationDelay = i * .1 + 's'; row.appendChild(b); return b; });
        const ok = await c.choose(k, btns, ask); row.remove(); low.style.display = ''; return ok;
      };
      let first = true;
      if (lv === 2) first = await pick([NEXT], 2);                    // mức 2: đoán buổi tiếp theo rồi mới quay đồng hồ xem

      // quay: kéo tay quanh đồng hồ bao nhiêu thì giờ chạy bấy nhiêu, chạm một cái thì chạy một quãng. Chỉ chạy tới, dừng đúng buổi.
      let to = from, h = from, over = false, was = performance.now(), quiet = was, nags = 0, demo = 0, hit = Math.floor(from), finish; const there = new Promise(r => { finish = r; });
      const hand = G.el('div', 'BCK-h', '👆'); hand.hidden = true; low.appendChild(hand);
      const calm = () => { quiet = performance.now(); demo = 0; hand.hidden = true; }, add = d => { if (over || d <= 0) return; calm(); to = Math.min(stop, to + d); if (stop - to < .12) to = stop; };
      const speak = t => { c.say(t).catch(() => {}); }, jump = () => { G.sfx('tap'); add((stop - from) / 4 + .01); };
      const ids = new Map(), ang = e => { const r = knob.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
      knob.dataset.count = 1; knob.classList.add('next');
      knob.onpointerdown = e => { try { knob.setPointerCapture(e.pointerId); } catch (x) { /* máy cũ */ } ids.set(e.pointerId, { a: ang(e), x: e.clientX, y: e.clientY, far: 0 }); };
      knob.onpointermove = e => { const o = ids.get(e.pointerId); if (!o) return; if (e.pointerType === 'mouse' && !e.buttons) { ids.delete(e.pointerId); return; } o.far = Math.max(o.far, Math.hypot(e.clientX - o.x, e.clientY - o.y)); if (o.far < 14) return; let d = ang(e) - o.a; o.a = ang(e); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; add(Math.min(1.5, Math.abs(d) * 6 / Math.PI)); };
      knob.onpointerup = e => { const o = ids.get(e.pointerId); ids.delete(e.pointerId); if (o && o.far < 14) jump(); };
      knob.onpointercancel = e => { ids.delete(e.pointerId); };
      knob.onclick = e => { if (!e.detail) jump(); };
      knob.oncontextmenu = e => e.preventDefault();
      const tick = now => {
        if (!box.isConnected || !c.alive() || over) return;
        if (now - was > 1500) { quiet = now; demo = 0; hand.hidden = true; }
        const dt = Math.min(.05, Math.max(0, now - was) / 1000); was = now;
        if (h < to) { quiet = now; h = Math.min(to, h + Math.max(1.2, (to - h) * 3.5) * dt); draw(h); if (Math.floor(h * 2) !== hit) { hit = Math.floor(h * 2); note(hit % 2 ? 1250 : 940, .05, 'square', .05); } }
        if (h >= stop) { over = true; finish(); return; }
        if (!demo && now - quiet > 7000) { demo = now; if (nags++ < 2) speak([TURN, TIP]); }
        if (demo) { const t = (now - demo) / 1700; if (t > 2) { demo = 0; quiet = now; hand.hidden = true; } else { hand.hidden = false; const a = (h % 12) * Math.PI / 6 + (t % 1) * 2.2; hand.style.transform = `translate(${(82 * Math.sin(a)).toFixed(1)}px,${(-82 * Math.cos(a)).toFixed(1)}px)`; } }
        requestAnimationFrame(tick);
      };
      c.lock([c.ear], false); c.ear.onclick = () => { if (over) return; speak([TURN, TIP]); demo = performance.now(); }; c.ear.onpointerup = e => { if (!e.isPrimary && !c.ear.disabled && c.ear.onclick) c.ear.onclick(); };
      demo = performance.now(); tick(was); speak(TURN);
      await c.guard(there);
      c.ear.onclick = null; c.lock([c.ear], true); hand.remove(); delete knob.dataset.count; knob.classList.remove('next'); knob.onpointerdown = knob.onpointermove = knob.onpointerup = knob.onclick = null; day.h = stop;
      view.classList.add('yay'); const med = medals[n]; med.innerHTML = pic(k, 140); med.classList.add('on', 'new');
      (k === 'night' ? [659, 523, 440] : [523, 659, 784]).forEach((f, i) => setTimeout(() => { if (c.alive()) note(f, .35, 'sine', .16); }, i * 150));
      await c.say(SEE(k)); await c.nap(250);
      if (lv < 2) {
        if (lv) { view.classList.add('shut'); await c.nap(600); }     // mức 1: kéo rèm lại, bé phải nhớ
        first = await pick([WHICH(k)], lv + 1);
        if (lv) { view.classList.remove('shut'); await c.nap(400); }
      }
      if (n === 3) { for (const [i, e] of medals.entries()) { c.re(e, 'lit'); note([523, 659, 784, 1047][i], .4, 'sine', .18); await c.nap(430); } await c.nap(300); }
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


// ===== Trò của Bean: bọ rùa gấp đôi (be_double) =====
// Cánh trái có sẵn chấm. Bé chạm cánh phải, chấm hiện ra đúng chỗ soi gương; đủ rồi thì hỏi cả hai cánh có mấy chấm. Đáp đúng: bọ rùa bay đi.
(function () {
  const { EN, game, meadow, S, K, p, el, note } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_gapdoi': 'Gấp đôi (đến 5 và 5)' });
  const N = '', EW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const COL = ['', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#19b3b3', '#e0559a', '#7a6be0', '#8a5a34', '#e8473f'];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // chấm trên cánh trái, khung 520x400; cánh phải là 520 - x
  const DOT = [[], [[150, 225]], [[158, 152], [142, 294]], [[176, 134], [104, 226], [178, 316]], [[192, 126], [100, 188], [192, 236], [128, 304]], [[196, 116], [112, 160], [190, 220], [92, 246], [168, 320]]];
  const SKIN = [['#ff5146', '#ff8076'], ['#ffc52e', '#ffe07a'], ['#ff8f2e', '#ffb673'], ['#ff7fb0', '#ffabcb']];
  const W4 = S.replace('"3"', '"7"'), HALF = 'M255 58A212 166 0 0 0 255 392z';
  const spot = (x, y, a = '') => `<circle cx="${x}" cy="${y}" r="29" fill="${K}" ${a}/>`;
  const shine = p('M92 146Q116 104 160 86', 'none', 'stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".55"');
  // wl, wr: phần vẽ thêm trên hai cánh. tag: gắn class để cử động (thẻ ôn không dùng)
  const bug = (skin, wl, wr, tag) => {
    const c = s => (tag ? ` class="${s}"` : ''), leg = (x, y, d) => p(`M${x} ${y}l${d * 34} -10l${d * 14} 20`, 'none', S.replace('"3"', '"13"'));
    return `${[[62, 160, -1], [44, 240, -1], [84, 330, -1], [458, 160, 1], [476, 240, 1], [436, 330, 1]].map(a => leg(...a)).join('')}
${p('M222 22Q206 -14 178 -14M298 22Q314 -14 342 -14', 'none', S.replace('"3"', '"8"'))}${el(176, -14, 10, 10, K, N)}${el(344, -14, 10, 10, K, N)}
<g${c('BDB-air')}${tag ? '' : ' opacity="0"'}>${el(120, 250, 170, 74, '#e4f6ff', W4 + ' opacity=".85" transform="rotate(24 120 250)"')}${el(400, 250, 170, 74, '#e4f6ff', W4 + ' opacity=".85" transform="rotate(-24 400 250)"')}</g>
${el(260, 226, 196, 160, '#4a3a63', W4)}${p('M160 92Q164 2 260 2T360 92Q310 124 260 124T160 92z', '#3d2f55', W4)}
${[-1, 1].map(s => el(260 + s * 40, 34, 20, 21, '#fff', N) + el(260 + s * 38, 36, 11, 13, K, N) + el(260 + s * 38 + 4, 31, 4, 4, '#fff', N)).join('')}${p('M246 46q14 11 28 0', 'none', S.replace('"3"', '"6"').replace(K, '#ff9fb2'))}
<g${c('BDB-w l')}>${p(HALF, skin[0], W4)}${shine}${wl}</g><g${c('BDB-w r')}><g transform="translate(520 0) scale(-1 1)">${p(HALF, skin[0], W4)}${shine}</g>${wr}</g>`;
  };
  const dots = (n, right) => DOT[n].map(([x, y]) => spot(right ? 520 - x : x, y)).join('');
  const still = (n, i, st) => `<svg viewBox="0 -6 520 410" style="${st}display:block;overflow:visible">${bug(SKIN[i % 4], dots(n), dots(n, true))}</svg>`;
  // thẻ số: chữ số to và chấm; số chẵn xếp hai hàng bằng nhau
  const num = n => {
    const row = n % 2 ? [n] : [n / 2, n / 2], y = n % 2 ? [83] : [76, 92];
    return `<text x="50" y="58" text-anchor="middle" font-size="${n > 9 ? 62 : 68}" font-weight="900" fill="${COL[n]}" stroke="${K}" stroke-width="3" paint-order="stroke" font-family="'Baloo 2',Arial">${n}</text>` + row.map((m, r) => Array.from({ length: m }, (_, i) => el(50 + (i - (m - 1) / 2) * 17, y[r], 6.3, 6.3, COL[n], 'stroke="' + K + '" stroke-width="2"')).join('')).join('');
  };
  const card = (n, px) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block;overflow:visible">${num(n)}</svg>`;

  const ASK = EN('How many dots now?'), TIP = 'Con chạm vào cánh này nhé.', n2 = k => +k.slice(1);
  const make = k => EN(n2(k) === 1 ? 'One dot. Make one more!' : `${cap(EW[n2(k)])} dots. Make ${EW[n2(k)]} more!`);
  const told = k => { const n = n2(k); return [EN(n === 1 ? 'One and one make two!' : `${cap(EW[n])} and ${EW[n]} make ${EW[n * 2]}!`), `${cap(VN[n])} thêm ${VN[n]} là ${VN[n * 2]}.`]; };
  const that = j => [EN(`That's ${EW[+j]}.`)];
  // thẻ nhiễu: một là chỉ đếm một cánh, một là số cách xa ra
  const FAR = [0, 4, 6, 8, 6, 8], off = (n, lv) => (lv ? [n, FAR[n]] : [n === 1 ? 4 : 2]);
  const seen = new WeakMap();

  game({
    id: 'be_double', zone: 'math', title: 'Bọ Rùa Gấp Đôi', icon: '🐞', skill: 'toan.be_gapdoi', color: '#d9f7c4', rounds: 4,
    tile: `<g transform="translate(0 12) scale(.192)">${bug(SKIN[0], dots(2), dots(2, true))}</g>`,
    items: { d1: { lv: 0 }, d2: { lv: 0 }, d3: { lv: 1 }, d4: { lv: 1 }, d5: { lv: 2 } },
    bg: meadow('#cdf0ff', '#b2ea92', '#86d468'),
    css: `.BDB{position:relative;width:1000px;height:664px;flex:none}
.BDB-b{position:absolute;left:240px;top:10px;width:520px;height:410px;transform-origin:50% 0;transform:translateY(40px) scale(1.36);transition:transform .6s ease-in-out}.BDB.q .BDB-b{transform:none}
.BDB-in{position:absolute;inset:0;animation:BDB-walk .55s ease-out}.BDB-in>svg{position:absolute;left:0;top:0;width:520px;height:410px;overflow:visible;pointer-events:none}
.BDB-b button{position:absolute;top:40px;height:362px;border:0;padding:0;background:none;width:218px}.BDB-b .rt{left:262px}.BDB-b .lt{left:40px}
.BDB-w{transition:transform .35s ease-out}.BDB-w.l{transform-origin:255px 70px}.BDB-w.r{transform-origin:265px 70px}
.BDB-air{opacity:0}.BDB.fly .BDB-air{opacity:1;transform-origin:260px 200px;animation:BDB-flap .12s linear infinite alternate}
.BDB.fly .BDB-w.l{transform:rotate(38deg)}.BDB.fly .BDB-w.r{transform:rotate(-38deg)}.BDB.fly .BDB-in{transform:translateY(-760px) rotate(9deg);transition:transform 1.3s cubic-bezier(.6,-.2,.9,.6);animation:none}
.BDB-d{transform-box:fill-box;transform-origin:50% 50%}.BDB-d.pop{animation:BDB-pop .45s}.BDB-g{fill:rgba(255,255,255,.35);stroke:#fff;stroke-width:6;stroke-dasharray:13 11;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 50%;animation:BDB-ring .9s ease-in-out infinite alternate}
.BDB-r{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;gap:34px}.BDB-r .BK-c{width:214px;height:214px}.BDB-r .BK-c>svg{width:184px;height:184px}
@keyframes BDB-walk{from{transform:translateY(120px) scale(.4)}}@keyframes BDB-flap{from{transform:scaleY(.8)}to{transform:scaleY(1.12)}}@keyframes BDB-pop{0%{transform:scale(.2)}55%{transform:scale(1.4)}}@keyframes BDB-ring{to{transform:scale(1.14)}}`,
    hello: 'Con chấm cho hai cánh bọ rùa giống hệt nhau nhé.', end: [EN('Bye-bye, ladybugs!'), 'Bean biết gấp đôi rồi!'],
    ask: k => [ASK], label: k => `${n2(k)} chấm, gấp đôi`, told, lines: [TIP, ...[1, 2, 3, 4, 5].map(n => make('d' + n)), ...EW.slice(1).flatMap((_, i) => that(i + 1)), ...EW.slice(1, 7).map(w => EN(cap(w) + '!'))],
    card: k => { const n = n2(k); return { ask: [ASK], show: still(n, n, 'width:320px;height:252px;'), opts: [{ html: card(n * 2, 150), ok: true }, { html: card(off(n, 0)[0], 150) }], why: told(k), brief: told(k) }; },
    play: async (c, k, lv) => {
      const n = n2(k), turn = seen.get(c) || 0; seen.set(c, turn + 1);
      const tagd = r => DOT[n].map(([x, y], i) => spot(r ? 520 - x : x, y, `class="BDB-d" data-i="${i}"${r ? ' style="display:none"' : ''}`)).join('');
      const ring = DOT[n].map(([x, y], i) => `<circle class="BDB-g" cx="${520 - x}" cy="${y}" r="29" data-i="${i}"/>`).join('');
      const box = G.el('div', 'BDB', `<div class="BDB-b"><div class="BDB-in"><svg viewBox="0 -6 520 410">${bug(SKIN[turn % 4], tagd(), ring + tagd(true), true)}</svg><button class="lt" aria-label="cánh trái"></button><button class="rt" aria-label="cánh phải"></button></div></div>`);
      const row = G.el('div', 'BDB-r'); box.appendChild(row); c.main.appendChild(box);
      const $ = s => box.querySelector(s), dot = (s, i) => $(`.BDB-w.${s} .BDB-d[data-i="${i}"]`), R = $('.rt'), L = $('.lt'), left = new Set(DOT[n].map((_, i) => i));
      const pop = e => c.re(e, 'pop');
      // chấm cánh phải: chạm chỗ nào thì chấm gần đó hiện ra, và chấm bạn ở cánh trái cùng nhảy
      let busy = true, idle = 0, nags = 0, hand = null, done, fail; const full = new Promise((r, j) => { done = r; fail = j; });
      const arm = () => { clearTimeout(idle); if (nags < 2 && left.size) idle = setTimeout(nag, 7000); };
      const speak = async t => { clearTimeout(idle); busy = true; c.ear.disabled = true; try { await c.say(t); } catch (e) { fail(e); return; } busy = false; if (left.size) { c.ear.disabled = false; arm(); } else done(); };
      const nag = () => { if (busy || !c.alive() || !left.size) return; nags++; if (!hand) { hand = G.el('div', 'BK-hand', '👆'); hand.style.cssText = 'left:660px;top:300px'; box.appendChild(hand); } speak([make(k), TIP]); };
      const paint = e => {
        if (!left.size) return;
        let i = [...left][0];
        if (e && e.clientX) { const r = R.getBoundingClientRect(), s = r.width / 218, x = 262 + (e.clientX - r.left) / s, y = 34 + (e.clientY - r.top) / s, far = j => Math.hypot(520 - DOT[n][j][0] - x, DOT[n][j][1] - y); i = [...left].sort((a, b) => far(a) - far(b))[0]; }
        left.delete(i); if (hand) { hand.remove(); hand = null; }
        $(`.BDB-g[data-i="${i}"]`).remove(); const d = dot('r', i); d.style.display = ''; pop(d); pop(dot('l', i));
        note([392, 440, 494, 587, 659][n - left.size - 1], .3, 'triangle', .28);
        if (left.size) { if (!busy) arm(); } else { delete R.dataset.count; clearTimeout(idle); if (!busy) done(); }
      };
      const both = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary) fn(e); }; };
      both(R, paint); both(L, () => { DOT[n].forEach((_, i) => pop(dot('l', i))); if (left.size) note(330, .15, 'sine', .15); });
      both(c.ear, () => { if (!busy && left.size) speak(make(k)); });
      c.ear.classList.remove('g-locked'); R.dataset.count = 1;
      speak(make(k)); await c.guard(full);
      R.onclick = R.onpointerup = L.onclick = L.onpointerup = null; R.remove(); L.remove(); c.ear.onclick = null;
      G.sfx('star'); await c.nap(450); box.classList.add('q'); await c.nap(450);

      const btns = [2 * n, ...off(n, lv)].sort((a, b) => a - b).map((j, i) => { const b = G.el('button', 'BK-c', card(j, 184)); b._k = String(j); b.style.animationDelay = i * .1 + 's'; row.appendChild(b); return b; });
      const first = await c.choose(String(2 * n), btns, ASK, { q: k, wrong: that });
      const wing = s => DOT[n].forEach((_, i) => pop(dot(s, i)));
      if (n < 4) for (let i = 0; i < 2 * n; i++) { pop(dot(i < n ? 'l' : 'r', i % n)); note(392 + i * 45, .15, 'triangle', .2); await c.say(EN(cap(EW[i + 1]) + '!')); }
      const talk = c.say(told(k)); talk.catch(() => {}); wing('l'); await c.nap(650); wing('r'); await c.nap(650); wing('l'); wing('r'); await talk;
      box.classList.add('fly'); note(190, .9, 'sawtooth', .06, 420); await c.nap(1100);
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

