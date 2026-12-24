// ===== Trò của Bean: truyện Nhổ củ cải (kể bằng lời riêng), xếp tranh theo thứ tự, lật tìm đôi, ghép hình =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, {
    'tv.be_truyen': 'Nghe truyện, nhớ ai làm gì', 'kh.be_thutu': 'Cái gì trước, cái gì sau', 'kn.be_nho': 'Ghi nhớ', 'kn.be_ghep': 'Ghép hình',
  });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const eyes = (y, dx) => el(50 - dx, y, 4, 5, K, '') + el(50 + dx, y, 4, 5, K, ''), cheeks = y => el(28, y, 5, 3.4, '#ff9fb2', '') + el(72, y, 5, 3.4, '#ff9fb2', '');
  const skin = '#ffd9b0';
  Object.assign(A, {
    grandpa: el(50, 50, 34, 34, skin) + p('M16 44q-8 10 2 20M84 44q8 10-2 20', 'none') + p('M20 58q2 36 30 36t30-36q-10 10-30 8q-20 2-30-8z', '#fff') + p('M32 66q10-12 18-2q8-10 18 2q-8 6-18 2q-10 4-18-2z', '#fff') + eyes(46, 13) + el(50, 56, 6, 5, '#ffb98a') + p('M14 34Q18 6 50 6t36 28z', '#7a9a4a') + p('M8 34h84q0 8-6 8H14q-6 0-6-8z', '#62803a'),
    grandma: el(50, 13, 15, 12, '#dcdce6') + p('M12 56Q8 16 50 16t38 40q-2 14-10 16H22q-8-2-10-16z', '#dcdce6') + el(50, 56, 30, 30, skin) + p('M20 48q4-22 30-22t30 22q-18-2-30-14q-12 12-30 14z', '#dcdce6') + el(37, 54, 9, 9, '#fff') + el(63, 54, 9, 9, '#fff') + p('M46 54h8') + eyes(54, 13) + p('M40 71q10 9 20 0') + cheeks(68),
    girl: el(12, 50, 11, 15, '#6b3f1a') + el(88, 50, 11, 15, '#6b3f1a') + el(50, 48, 37, 36, '#6b3f1a') + el(50, 56, 30, 29, skin) + p('M20 50q4-24 30-24t30 24q-14-2-20-12q-14 12-40 12z', '#6b3f1a') + eyes(56, 12) + p('M41 69q9 9 18 0', '#ff7f8f') + cheeks(66) + el(20, 38, 6, 6, '#ff5a7a') + el(80, 38, 6, 6, '#ff5a7a'),
    mouse: el(22, 28, 19, 19, '#b9b4c6') + el(78, 28, 19, 19, '#b9b4c6') + el(22, 29, 11, 11, '#ffc9d3', '') + el(78, 29, 11, 11, '#ffc9d3', '') + p('M50 26q32 4 32 34q-8 30-32 32q-24-2-32-32q0-30 32-34z', '#cdc8d8') + eyes(54, 13) + el(50, 70, 6, 5, '#ff7f8f') + p('M50 75v6M42 81q8 5 16 0M34 70l-22-4M34 75l-20 6M66 70l22-4M66 75l20 6'),
    turnip: p('M50 34Q34 6 18 10q-2 20 28 26M50 34Q52 2 62 2q12 8-8 32M50 34Q70 10 86 16q0 18-32 20', '#6cc94f') + p('M50 32q40 0 40 26q-2 22-32 30q-6 4-8 10q-2-6-8-10Q12 80 10 58q0-26 40-26z', '#fffaf0') + p('M50 32q34 0 39 20q-14 8-39 8t-39-8q5-20 39-20z', '#c78be0') + el(38, 66, 3.5, 4.5, K, '') + el(62, 66, 3.5, 4.5, K, '') + p('M44 74q6 5 12 0'),
    // tranh theo thứ tự
    seed: p('M4 66h92v30H4z', '#a8713f') + el(50, 78, 9, 12, '#ffe2ae') + p('M50 70v14', 'none', S.replace('"3"', '"2"')) + p('M20 76h6M76 82h6M30 90h5'),
    sprout: p('M4 66h92v30H4z', '#a8713f') + p('M50 78V44', 'none', S.replace('"3"', '"6"').replace(K, '#4b8f3a')) + p('M50 46Q28 46 24 26q24-2 26 20zM50 46q22 0 26-20q-24-2-26 20z', '#6cc94f') + p('M20 80h6M76 82h6'),
    bloom: p('M4 78h92v18H4z', '#a8713f') + p('M50 80V44', 'none', S.replace('"3"', '"6"').replace(K, '#4b8f3a')) + p('M50 72Q30 72 26 56q22-2 24 16zM50 72q20 0 24-16q-22-2-24 16z', '#6cc94f') + [0, 60, 120, 180, 240, 300].map(a => el(50, 13, 9, 12, '#ff7ab0', `${S} transform="rotate(${a} 50 30)"`)).join('') + el(50, 30, 9, 9, '#ffd23f'),
    chick: el(50, 56, 33, 31, '#ffe04f') + p('M44 26q0-12 6-14q0 8 8 4q0 6-6 10') + eyes(50, 13) + p('M42 58h16l-8 10z', '#ff8c2f') + p('M18 56q-10 8 0 16M82 56q10 8 0 16', '#ffd23f') + p('M42 87v8M58 87v8M36 95h12M52 95h12', 'none', S.replace(K, '#e0792a')),
    hen: p('M70 60Q92 54 96 28q-24 2-30 20z', '#c9702a') + p('M20 34q2-20 20-20t20 22q18 6 24 22q0 32-32 32T16 62z', '#fff') + p('M28 16q-2-12 6-10q4-8 10 0q8-4 6 8z', '#ff4d4d') + p('M20 32L4 38l16 6z', '#ff9f2f') + p('M22 44q-4 12 4 12q6-2 2-12z', '#ff4d4d') + el(32, 32, 4, 5, K, '') + p('M46 58q18-6 26 8q-10 14-26 6z', '#ffe2bd') + p('M42 90v6M58 90v6', 'none', S.replace(K, '#e0792a')),
    bitten: p('M50 30Q34 18 20 32Q8 48 20 72q14 24 30 14q16 10 28-10q-14 0-12-12q-12-4-6-15q-4-14 12-17Q62 20 50 30z', '#ff4d4d') + p('M50 30q-2-12 4-20') + p('M54 18q12-14 26-6q-8 14-26 6z', '#6cc94f') + p('M78 76q-14 0-12-12q-12-4-6-15q-4-14 12-17', 'none', S.replace(K, '#fff3c9').replace('"3"', '"7"')) + el(30, 44, 5, 9, '#ffb0b0', ''),
    core: p('M30 30q20-8 40 0q-16 22 0 52q-20 12-40 0q16-30 0-52z', '#fff3c9') + p('M30 30q20-8 40 0q-3 5-5 9q-15-5-30 0q-2-4-5-9zM35 72q15 6 30 0q2 5 5 10q-20 12-40 0q3-5 5-10z', '#ff4d4d') + el(46, 54, 3, 5, '#6b3f1a', '') + el(55, 58, 3, 5, '#6b3f1a', '') + p('M50 26q-2-10 4-18'),
    worm: p('M4 84q46-16 92-4q-40 18-92 4z', '#6cc94f') + [82, 68, 54, 40].map((x, i) => el(x, 62 - (i % 2) * 6, 13, 13, i % 2 ? '#a5e05a' : '#c9f07a')).join('') + el(24, 52, 17, 17, '#a5e05a') + el(18, 50, 3.5, 4.5, K, '') + el(30, 50, 3.5, 4.5, K, '') + p('M18 59q6 5 12 0M16 37q-4-10-10-10M30 36q2-10 8-12'),
    cocoon: p('M4 14q46 8 92 0', 'none', S.replace('"3"', '"8"').replace(K, '#8a5a34')) + p('M70 14q16-10 24 2q-8 12-24-2z', '#6cc94f') + p('M50 18v10') + p('M50 26q22 8 20 36q-4 26-20 34q-16-8-20-34q-2-28 20-36z', '#d9c48a') + p('M34 42q16 10 32 0M31 58q19 12 38 0M35 74q15 10 30 0'),
    butterfly: p('M50 48Q30 4 8 16q-8 26 26 38Q10 60 20 82q18 12 30-26zM50 48Q70 4 92 16q8 26-26 38q24 6 14 28q-18 12-30-26z', '#ff9f5a') + el(24, 32, 8, 8, '#ffe27a') + el(76, 32, 8, 8, '#ffe27a') + el(30, 72, 5, 5, '#8fd6ff') + el(70, 72, 5, 5, '#8fd6ff') + el(50, 54, 6, 25, '#6b3f1a') + p('M48 30q-4-16-12-18M52 30q4-16 12-18'),
  });
  const brick = (y, c) => p(`M28 ${y}h44v26H28z`, c) + el(41, y + 13, 4, 4, '#fff', '') + el(59, y + 13, 4, 4, '#fff', '');
  Object.assign(A, { tower1: brick(68, '#ff5a5a'), tower2: brick(68, '#ff5a5a') + brick(42, '#3f8cff'), tower3: brick(68, '#ff5a5a') + brick(42, '#3f8cff') + brick(16, '#ffd23f') });

  // ---------- nhổ củ cải
  const Q = {
    grandma: ['Bà', 'Ông nhổ củ cải, nhổ mãi không được. Ông gọi bà ra giúp.', 'Ai ra giúp ông?', 'Bà ra giúp ông.'],
    girl: ['Cháu gái', 'Củ cải vẫn chưa lên. Bà gọi cháu gái ra giúp.', 'Ai ra giúp bà?', 'Cháu gái ra giúp bà.'],
    dog: ['Chó con', 'Củ cải vẫn chưa lên. Cháu gái gọi chó con ra giúp.', 'Ai ra giúp cháu gái?', 'Chó con ra giúp cháu gái.'],
    cat: ['Mèo con', 'Củ cải vẫn chưa lên. Chó con gọi mèo con ra giúp.', 'Ai ra giúp chó con?', 'Mèo con ra giúp chó con.'],
    mouse: ['Chuột nhắt', 'Củ cải sắp lên rồi. Mèo con gọi chuột nhắt ra giúp.', 'Ai ra giúp mèo con?', 'Chuột nhắt ra giúp mèo con.'],
  };
  const LINE = ['grandpa', ...Object.keys(Q)], SHIRT = ['#5a86d6', '#b56bd6', '#ff7a9a', '#e0a868', '#ff9f43', '#cdc8d8'];
  const puller = (k, i) => `<g class="pull" data-i="${i}">${T(`translate(${200 + i * 108} 0)`, p('M30 130q-24 4-50 2', 'none', S.replace('"3"', '"12"')) + p('M30 130q-24 4-50 2', 'none', S.replace('"3"', '"7"').replace(K, SHIRT[i])) + p('M40 206v22M64 206v22', 'none', S.replace('"3"', '"10"')) + p('M26 120q26-22 52 0l6 88H20z', SHIRT[i]) + T('translate(2 14) scale(1)', A[k]))}</g>`;
  const field = n => `<svg viewBox="0 0 860 240" style="width:860px;height:${240}px;display:block;overflow:visible"><g class="tur">${T('translate(8 40) scale(1.75)', A.turnip)}</g><path d="M-6 176q100-26 196 0v58H-6z" fill="#a8713f" stroke="${K}" stroke-width="4" class="soil"/><g class="chain">${LINE.slice(0, n).map(puller).join('')}</g></svg>`;
  game({
    id: 'be_turnip', title: 'Nhổ Củ Cải', icon: '🥕', skill: 'tv.be_truyen', tile: 'turnip', color: '#ead1f7', order: true, rest: 2200, items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: 0 }])),
    bg: meadow('#ffeec2', '#c3e38f', '#94cf66'),
    css: `.be_turnip .BK-main{gap:16px}.be_turnip .BK-row.has-scene .BK-c{width:220px;height:220px}.be_turnip .BK-c>svg{width:168px!important;height:168px!important}
.be_turnip .heave .pull{animation:BT-h .5s ease-in-out 4 alternate}.be_turnip .heave .tur{animation:BT-t .25s ease-in-out 8 alternate;transform-box:fill-box;transform-origin:50% 80%}.be_turnip .up .tur{transition:transform .8s cubic-bezier(.3,1.600,.6,1);transform:translateY(-70px) rotate(-8deg)}
@keyframes BT-h{to{transform:translateX(16px) rotate(1.500deg)}}@keyframes BT-t{from{transform:rotate(-3deg)}to{transform:rotate(4deg)}}`,
    hello: 'Teddy kể chuyện Nhổ củ cải nhé. Con ngồi yên, nghe cho hết câu rồi trả lời.', end: 'Củ cải lên rồi! Cả nhà cùng làm nên mới nhổ được đấy.',
    scene: k => field(LINE.indexOf(k)), ask: k => [Q[k][1], Q[k][2]], showCard: k => svg('turnip', 170), word: k => Q[k][0], label: k => Q[k][3].replace('.', ''), art: k => k,
    told: k => ['Con nói theo Teddy nhé.', Q[k][3]], wrong: j => [`Đây là ${Q[j][0].toLowerCase()}.`],
    after: async (c, k) => {
      const s = c.main.querySelector('.BK-scene svg'), i = LINE.indexOf(k); s.outerHTML = field(i + 1); const n = c.main.querySelector('.BK-scene svg');
      G.sfx('pop'); await c.nap(300); n.classList.add('heave'); await c.nap(2000); n.classList.remove('heave');
      if (k === 'mouse') { n.classList.add('up'); G.sfx('win'); await c.nap(1000); }
    },
  });

  // ---------- xếp tranh theo thứ tự
  const R = {
    plant: [['seed', 'sprout', 'bloom'], 'Hạt giống nảy mầm, rồi nở hoa.', 0], tower: [['tower1', 'tower2', 'tower3'], 'Mình xếp một khối, hai khối, rồi ba khối.', 0], apple: [['apple', 'bitten', 'core'], 'Quả táo còn nguyên, mình cắn một miếng, rồi ăn hết.', 0],
    chick: [['egg', 'chick', 'hen'], 'Trứng nở ra gà con, gà con lớn thành gà mẹ.', 1], butterfly: [['worm', 'cocoon', 'butterfly'], 'Sâu làm kén, rồi hoá thành bướm.', 1],
  };
  const FIRST = [EN('What comes first?'), 'Cái nào trước tiên?'], NEXT = [EN('What comes next?'), 'Rồi đến cái nào?'], NOT = 'Hình này ở sau cơ.';
  game({
    id: 'be_order', title: 'Trước Rồi Sau', icon: '🌱', skill: 'kh.be_thutu', tile: 'sprout', color: '#cdeeb0', rounds: 3, items: Object.fromEntries(Object.keys(R).map(k => [k, { lv: R[k][2] }])),
    bg: meadow('#d8f3ff', '#b5e79a', '#86cf69'),
    css: `.BO{display:flex;gap:18px;align-items:center}.BO>div{width:230px;height:230px;border:6px dashed ${K};border-radius:36px;background:rgba(255,250,240,.6);display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:rgba(43,33,64,.28)}.BO>div.on{border-style:solid;background:#d9ffc9;animation:BK-yes .6s}.BO svg{width:180px;height:180px}.BO b{font-size:54px}
.be_order .BK-c{width:240px;height:240px}.be_order .BK-c>svg{width:186px;height:186px}.be_order .BK-c.used{visibility:hidden;animation:none}`,
    hello: 'Mình xếp tranh thành câu chuyện nhé. Con tìm xem cái nào trước, cái nào sau.', end: [EN('First, next, last!'), 'Bean xếp tranh giỏi quá!'],
    label: k => 'Xếp: ' + R[k][1].replace('.', '').slice(0, 34), told: k => [R[k][1]], lines: [...FIRST, ...NEXT, NOT],
    card: k => ({ ask: FIRST, show: svg('teddy_wow', 190), opts: [{ html: svg(R[k][0][0], 150), ok: true }, { html: svg(R[k][0][2], 150) }], why: [R[k][1]], brief: [R[k][1]] }),
    play: async (c, k) => {
      const line = G.el('div', 'BO', '<div>1</div><b>➜</b><div>2</div><b>➜</b><div>3</div>'), row = G.el('div', 'BK-row'), slots = [...line.children].filter(x => x.tagName === 'DIV'); c.main.append(line, row);
      let btns = [0, 1, 2]; do btns = G.shuffle(btns); while (btns.join() === '0,1,2');
      btns = btns.map(j => { const b = G.el('button', 'BK-c', svg(R[k][0][j])); b._k = j; row.appendChild(b); return b; });
      const put = async (j, b) => { slots[j].innerHTML = svg(R[k][0][j]); slots[j].classList.add('on'); b.classList.add('used'); G.sfx('pop'); await c.nap(400); };
      const w = { wrong: () => [NOT] };
      let first = await c.choose(0, btns, FIRST, { ...w, q: k, soft: true }); await put(0, btns.find(b => b._k === 0));
      G.learn.clear();
      const rest = btns.filter(b => b._k); first = await c.choose(1, rest, NEXT, { ...w, q: null, soft: true }) && first; await put(1, rest.find(b => b._k === 1));
      await put(2, rest.find(b => b._k === 2));
      await c.good(k, first); await c.say([R[k][1]]);
      return first;
    },
  });

  // ---------- lật tìm đôi: không phạt, lật sai thì úp lại
  const M = { cat: 'Con mèo', dog: 'Con chó', duck: 'Con vịt', fish: 'Con cá', apple: 'Quả táo', banana: 'Quả chuối', cake: 'Bánh kem', ball: 'Quả bóng' };
  game({
    id: 'be_pairs', title: 'Lật Tìm Đôi', icon: '🃏', skill: 'kn.be_nho', tile: `${T('translate(0 14) scale(.62) rotate(-10 50 50)', p('M8 6h84v88H8z', '#fff') + T('translate(14 14) scale(.72)', A.cat))}${T('translate(40 26) scale(.62) rotate(10 50 50)', p('M8 6h84v88H8z', '#fff') + T('translate(14 14) scale(.72)', A.cat))}`, color: '#ffc4d6',
    rounds: 3, items: { 2: { lv: 0 }, 3: { lv: 1 }, 4: { lv: 2 } }, bg: meadow('#ffdfe9', '#c7e89a', '#98d573'),
    css: `.BP{display:grid;gap:22px;justify-content:center}.BP button{width:210px;height:236px;border-radius:34px;border:7px solid ${K};background:#7f9cff;box-shadow:0 9px 0 ${K};padding:0;display:flex;align-items:center;justify-content:center;transition:transform .25s}
.BP button::before{content:"★";font-size:110px;color:#ffd23f}.BP .up{background:#fffaf0}.BP .up::before{display:none}.BP svg{width:160px;height:160px}.BP button>svg{display:none!important}.BP button.up>svg{display:block!important}.BP .ok{background:#d9ffc9;animation:BK-yes .6s}`,
    hello: 'Mỗi hình có một bạn giống hệt. Con lật hai thẻ để tìm đôi nhé.', end: [EN('What a good memory!'), 'Bean nhớ giỏi quá!'],
    label: k => `Nhớ chỗ của ${k} đôi thẻ`, told: () => [EN('They match!'), 'Hai hình giống nhau!'],
    lines: [EN('Find the match!'), EN('Try again!'), 'Con nhìn kỹ rồi nhớ chỗ nhé.', ...Object.keys(M).flatMap(k => [EN(`Two ${k === 'fish' ? k : k + 's'}!`), EN(k)])],
    card: () => { const [a, b] = G.shuffle(Object.keys(M)); return { ask: [EN('Find the match!')], show: svg(a, 170), opts: [{ html: svg(a, 150), ok: true }, { html: svg(b, 150) }], why: [EN('They match!')], brief: [EN('They match!')] }; },
    play: async (c, k) => {
      const n = +k, kinds = G.shuffle(Object.keys(M)).slice(0, n), grid = G.el('div', 'BP'); grid.style.gridTemplateColumns = `repeat(${n}, auto)`; c.main.appendChild(grid);
      const cs = G.shuffle([...kinds, ...kinds]).map(j => { const b = G.el('button', 'up', svg(j)); b.v = j; grid.appendChild(b); return b; });
      c.ear.style.visibility = 'hidden';
      let open = null, miss = 0, left = n, busy = true, done, fail; const all = new Promise((r, j) => { done = r; fail = j; });
      // data-count: thẻ mà máy chơi thử nên chạm tiếp
      const hint = () => cs.forEach(b => { if (!busy && !b.won && (open ? b !== open && b.v === open.v : true)) b.dataset.count = 1; else delete b.dataset.count; });
      cs.forEach(b => { b.onclick = async () => {
        if (busy || b.won || b === open) return;
        busy = true; hint(); b.classList.add('up'); G.sfx('pop');
        try {
          await c.say(EN(b.v));
          if (!open) open = b;
          else {
            const a = open; open = null;
            if (a.v === b.v) { a.won = b.won = 1; a.classList.add('ok'); b.classList.add('ok'); G.sfx('correct'); await c.say(EN(`Two ${b.v === 'fish' ? b.v : b.v + 's'}!`)); if (!--left) return done(); } else { miss++; await c.say(EN('Try again!')); await c.nap(500); a.classList.remove('up'); b.classList.remove('up'); }
          }
          busy = false; hint();
        } catch (e) { fail(e); }
      }; });
      // cho xem hết thẻ trước rồi mới úp
      await c.say('Con nhìn kỹ rồi nhớ chỗ nhé.'); await c.nap(900 + n * 500); cs.forEach(b => b.classList.remove('up')); G.sfx('pop'); await c.say(EN('Find the match!'));
      busy = false; hint(); await c.guard(all);
      await c.good(k, miss <= n); await c.say([EN('They match!'), 'Hai hình giống nhau!']);
      return miss <= n;
    },
  });

  // ---------- ghép hình: kéo mảnh vào tranh mờ, hoặc chạm vào chỗ của mảnh
  const J = { dog: ['a dog', 'Con chó'], cat: ['a cat', 'Con mèo'], rabbit: ['a rabbit', 'Con thỏ'], lion: ['a lion', 'Con sư tử'], elephant: ['an elephant', 'Con voi'], butterfly: ['a butterfly', 'Con bướm'] };
  game({
    id: 'be_puzzle', title: 'Ghép Hình Thú', icon: '🧩', skill: 'kn.be_ghep', tile: 'lion', color: '#ffe3a0', rounds: 3, items: Object.fromEntries(Object.keys(J).map(k => [k, { lv: 0 }])),
    bg: meadow('#ffe9c4', '#c0e58c', '#93d06a'),
    css: `.BJ{display:flex;align-items:center;gap:80px}.BJ-b{position:relative;width:500px;height:500px;background:#fffaf0;border:8px solid ${K};border-radius:30px;box-shadow:0 12px 0 ${K};display:grid;flex:none}.BJ-b>svg{position:absolute;inset:0;width:100%;height:100%;opacity:.2}
.BJ-b button{background:none;border:3px dashed rgba(43,33,64,.45);padding:0;position:relative;min-width:0;min-height:0}.BJ-b button svg{position:absolute;inset:0;width:100%;height:100%}.BJ-b .in{border-color:transparent}.BJ-b .glow{animation:BJ-g .8s infinite}@keyframes BJ-g{50%{background:rgba(255,210,63,.75)}}.BJ-b.full{animation:BK-yes .7s}
.BJ-t{width:260px;height:500px;display:flex;align-items:center;justify-content:center;flex:none}.BJ-p{touch-action:none;cursor:grab;position:relative;z-index:20;background:#fffaf0;border:5px solid ${K};border-radius:16px;animation:BK-in .4s backwards}.BJ-p svg{display:block;width:100%;height:100%}`,
    hello: 'Tranh bị rời ra rồi! Con kéo từng mảnh vào đúng chỗ nhé.', end: [EN('All done! Beautiful!'), 'Bean ghép hình khéo quá!'],
    ask: () => [EN('Put the picture together!')], askCard: k => [EN(`Where is ${J[k][0].replace(/^an? /, 'the ')}?`)], label: k => `Ghép hình ${J[k][1].toLowerCase()}`, art: k => k, told: k => [EN(`It's ${J[k][0]}!`), J[k][1] + '!'], lines: ['Con thử chỗ khác nhé.'],
    card: k => ({ ask: [EN(`Where is ${J[k][0].replace(/^an? /, 'the ')}?`)], show: `<svg viewBox="0 0 50 100" style="width:95px;height:190px">${A[k]}</svg>`, opts: [{ html: svg(k, 150), ok: true }, { html: svg(k === 'dog' ? 'lion' : 'dog', 150) }], why: [EN(`It's ${J[k][0]}!`)], brief: [EN(`It's ${J[k][0]}!`)] }),
    play: async (c, k, lv) => {
      const rows = lv ? 2 : 1, w = 50, h = 100 / rows, crop = i => `<svg viewBox="${(i % 2) * w} ${Math.floor(i / 2) * h} ${w} ${h}" preserveAspectRatio="none" style="overflow:hidden">${A[k]}</svg>`;
      const box = G.el('div', 'BJ'), board = G.el('div', 'BJ-b', svg(k)), tray = G.el('div', 'BJ-t'); box.append(board, tray); c.main.appendChild(box);
      board.style.gridTemplate = `repeat(${rows},1fr) / 1fr 1fr`;
      const slots = Array.from({ length: rows * 2 }, () => { const b = G.el('button'); board.appendChild(b); return b; });
      let miss = 0, cur = -1, busy = true, piece, step, fail, idle; c.ear.style.visibility = 'hidden';
      const at = (x, y, t = '') => { piece.style.transition = t; piece.style.transform = x || y ? `translate(${x}px,${y}px)` : ''; };
      const drop = async i => {
        if (busy || slots[i].done) return;
        busy = true; clearTimeout(idle); delete slots[cur].dataset.count;
        try {
          if (i === cur) { slots[i].done = 1; slots[i].classList.remove('glow'); slots[i].classList.add('in'); slots[i].innerHTML = crop(i); piece.remove(); G.sfx('correct'); await c.nap(300); step(); } else {
            miss++; at(0, 0, 'transform .3s'); G.sfx('wrong'); await c.say('Con thử chỗ khác nhé.'); slots[cur].classList.add('glow'); busy = false; slots[cur].dataset.count = 1;
          }
        } catch (e) { fail(e); }
      };
      slots.forEach((b, i) => { b.onclick = () => drop(i); });
      await c.say(EN('Put the picture together!'));
      for (const i of G.shuffle(slots.map((_, j) => j))) {
        cur = i; piece = G.el('div', 'BJ-p', crop(i)); piece.style.width = 242 + 'px'; piece.style.height = (rows === 1 ? 484 : 242) + 'px'; tray.appendChild(piece);
        const el0 = piece; let from = null, pid = null;
        el0.onpointerdown = e => { if (busy || from) return; from = [e.clientX, e.clientY]; pid = e.pointerId; el0.style.animation = 'none'; try { el0.setPointerCapture(e.pointerId); } catch (x) {} };
        el0.onpointermove = e => { if (from && e.pointerId === pid) at(e.clientX - from[0], e.clientY - from[1]); };
        el0.onpointercancel = e => { if (e.pointerId !== pid) return; from = null; at(0, 0, 'transform .3s'); };
        el0.onpointerup = e => {
          if (!from || e.pointerId !== pid) return; const moved = Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 30; from = null;
          const r = el0.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
          const j = moved ? slots.findIndex(b => { const q = b.getBoundingClientRect(); return !b.done && x > q.left && x < q.right && y > q.top - 30 && y < q.bottom + 30; }) : -1;
          if (j < 0) at(0, 0, 'transform .3s'); else drop(j);
        };
        const placed = new Promise((r, j) => { step = r; fail = j; });
        busy = false; slots[i].dataset.count = 1; idle = setTimeout(() => slots[i].classList.add('glow'), 9000);
        await c.guard(placed);
      }
      board.classList.add('full'); await c.good(k, miss <= 1); await c.say([EN(`It's ${J[k][0]}!`), J[k][1] + '!']);
      return miss <= 1;
    },
  });
})();


// ===== Trò của Bean: mặc đồ cho Teddy, nghe tên xe (tiếng Anh) =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, head, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'en.be_quanao': 'Quần áo (tiếng Anh)', 'en.be_xeco': 'Xe cộ (tiếng Anh)' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, line = (d, c, w = 3) => p(d, 'none', S.replace(K, c).replace('"3"', `"${w}"`));
  const low = s => s[0].toLowerCase() + s.slice(1);

  // ---------- mặc đồ cho Teddy
  // Mọi món đồ vẽ theo toạ độ của Teddy đứng (rộng 240, cao 320, trục giữa x = 120): thẻ hình và đồ đang mặc là cùng một hình.
  const flip = s => T('translate(240 0) scale(-1 1)', s), both = s => s + flip(s);
  const fur = '#c98a52', pad = '#ffcfa0';
  const star = (x, y, s, f) => T(`translate(${x} ${y}) scale(${s})`, p('M0-10l3 6.500 7 1-5 5 1.200 7L0 6l-6.200 3.500L-5 2.500l-5-5 7-1z', f));
  const shirtSleeve = p('M96 120L46 144L65 177L84 168z', '#ffd23f') + line('M53 141L71 173', '#ff8c2f', 5);
  const shirtBody = p('M100 116Q90 118 84 123Q80 146 73 166Q67 190 73 211Q120 224 167 211Q173 190 167 166Q160 146 156 123Q150 118 140 116Q120 136 100 116z', '#ffd23f') + p('M94 118Q120 146 146 118') + star(120, 177, 1.9, '#ff8c2f');
  const coatSleeve = p('M94 119L25 159L45 191L84 170z', '#e0455a') + line('M24 159L45 192', K, 15) + line('M25 160L44 191', '#fff', 9);
  const coatPanel = p('M97 117Q87 119 81 124Q76 150 68 172Q61 204 57 230Q82 240 109 238Q105 190 107 138z', '#e0455a') + p('M97 116L108 138L106 166L82 141z', '#fff') + p('M68 200h24v5q0 13-12 13t-12-13z', '#f27a88');
  const button = [180, 200, 220].map(y => el(101, y, 4, 4, '#ffd23f')).join('');
  const glove = p('M-12 4Q-18 16-16 28V38q0 6 4 6t4-6V32V44q0 6 4 6t4-6V32V45q0 6 4 6t4-6V32V39q0 6 4 6t4-6V25L23 27q7 0 6-7Q27 12 13 4z', '#ff9428') + p('M-14-8h28v13h-28z', '#ffe27a');
  const sock = p('M80 256H120L119 304Q118 317 104 317H76Q61 316 62 304Q64 295 81 291z', '#fff') + line('M83 266H117M83 278H117M84 289H116', '#ff5f9e', 6) + p('M62 304Q63 298 72 295Q78 305 74 317Q61 315 62 304z', '#ff5f9e') + p('M80 256H120L119 304Q118 317 104 317H76Q61 316 62 304Q64 295 81 291z');
  const shoe = p('M117 278H88Q84 290 70 293Q55 297 56 310H118z', '#ff4d4d') + p('M56 303Q57 295 68 293Q75 299 74 310H56z', '#fff') + line('M85 286l9 6M79 291l8 6', '#fff', 4) + star(106, 296, .8, '#ffd23f') + p('M54 309H118v5q0 5-5 5H60q-6 0-6-10z', '#fff');
  const F = {                                                         // các mảnh khi mặc, mỗi mảnh một lớp
    socks: { sock: both(sock) }, shoes: { shoe: both(shoe) },
    shorts: { low: p('M81 196H159L168 256H123L120 230L117 256H72z', '#3f8cff') + p('M81 196H159L160 207H80z', '#2f6fd6') + line('M84 210L79 253M156 210L161 253', '#fff', 4) + line('M117 205l-2 8M123 205l2 8', '#fff', 3) },
    skirt: { low: p('M82 196H158L178 246Q167 256 155 249Q143 257 131 250Q120 258 109 250Q97 257 85 249Q73 256 62 246z', '#ff7ab0') + p('M98 208L88 246M112 208L109 248M128 208L131 248M142 208L152 246') + p('M82 196H158L161 208H79z', '#ffd23f') },
    shirt: { arm: shirtSleeve, top: shirtBody }, coat: { arm: coatSleeve, over: both(coatPanel) + button },
    gloves: { arm: T('translate(34 174) rotate(57) scale(-1 1)', glove) },
    scarf: { neck: p('M136 136L161 131L172 188L144 193z', '#4fc24a') + line('M142 153L163 149M145 171L166 167', '#fff', 7) + p('M136 136L161 131L172 188L144 193z') + p('M147 193v9M155 192l1 9M163 190l1 9M171 188l2 9') + p('M78 112Q120 136 162 112Q171 122 165 135Q120 161 75 135Q69 122 78 112z', '#4fc24a') + line('M95 124L92 140M120 130V148M145 124L148 140', '#fff', 7) + p('M78 112Q120 136 162 112Q171 122 165 135Q120 161 75 135Q69 122 78 112z') },
    hat: { head: el(120, 27, 57, 13, '#a566e8') + p('M87 25Q84-18 120-20Q156-18 153 25Q120 40 87 25z', '#a566e8') + p('M86 12Q120 27 154 12L153 25Q120 40 87 25z', '#ffd23f') + [0, 72, 144, 216, 288].map(a => el(143, 9, 5, 5, '#fff', S + ` transform="rotate(${a} 143 17)"`)).join('') + el(143, 17, 4.5, 4.5, '#ff5a5a') },
    glasses: { face: line('M86 60L66 55M154 60L174 55', K, 6) + [101.5, 138.500].map(x => `<circle cx="${x}" cy="61.500" r="15.500" fill="#8fd8ff" fill-opacity=".22" stroke="${K}" stroke-width="9"/><circle cx="${x}" cy="61.500" r="15.500" fill="none" stroke="#ff3d6e" stroke-width="4.500"/>`).join('') + line('M116 58q4-4 8 0', K, 7) },
  };
  // hình phẳng trên thẻ: khung [x, y, rộng, cao] thu vào 100x100
  const fit = (x, y, w, h, s) => { const z = Math.min(98 / w, 98 / h); return T(`translate(${(50 - (x + w / 2) * z).toFixed(2)} ${(50 - (y + h / 2) * z).toFixed(2)}) scale(${z.toFixed(3)})`, s); };
  const CARD = {
    hat: fit(62, -22, 116, 64, F.hat.head), shirt: fit(44, 114, 152, 108, both(shirtSleeve) + shirtBody), shorts: fit(70, 194, 100, 64, F.shorts.low), skirt: fit(60, 194, 120, 62, F.skirt.low),
    shoes: fit(52, 276, 136, 45, both(shoe)), socks: fit(60, 254, 120, 65, both(sock)), scarf: fit(70, 110, 104, 94, F.scarf.neck), glasses: fit(64, 40, 112, 42, F.glasses.face),
    coat: fit(18, 114, 204, 128, both(coatSleeve) + p('M97 117Q120 126 143 117L140 236Q120 240 100 236z', '#8f2338') + both(coatPanel) + button),
    gloves: fit(-5, 0, 100, 66, T('translate(15 54) rotate(176) scale(-1 1)', glove) + T('translate(75 54) rotate(-176)', glove)),
  };
  const LAYERS = ['sock', 'shoe', 'arm', 'body', 'low', 'top', 'over', 'skull', 'neck', 'head', 'face'];
  const armFur = line('M84 142L27 180', K, 31) + line('M84 142L27 180', fur, 25) + el(24, 182, 7, 7, pad, '');
  const part = (l, on) => Object.keys(F).filter(k => F[k][l]).map(k => `<g data-w="${k}"${on.includes(k) ? '' : ' style="display:none"'}>${F[k][l]}</g>`).join('');
  const bear = (on = [], rug = false) => {
    const g = {
      arm: (a => `<g data-arm="l">${a}</g><g data-arm="r">${flip(a)}</g>`)(armFur + ['shirt', 'coat', 'gloves'].map(k => `<g data-w="${k}"${on.includes(k) && !(k === 'shirt' && on.includes('coat')) ? '' : ' style="display:none"'}>${F[k].arm}</g>`).join('')),
      body: el(120, 168, 46, 50, fur) + el(120, 174, 29, 33, '#ffe2bd') + p('M117 184q3 4 6 0'), skull: `<g data-hd="1">${T('translate(50 0) scale(1.4)', head('happy'))}`,
    };
    return `<svg viewBox="-16 -30 272 354" style="display:block;width:100%;overflow:visible">${rug ? el(120, 312, 138, 20, '#7fc8f0') + el(120, 311, 110, 14, '#bfe6fb', '') : ''}<g data-in="1">${both(line('M100 205V298', K, 37) + line('M100 205V298', fur, 31) + el(93, 304, 26, 12, fur) + el(74, 305, 5, 6, pad, ''))}${LAYERS.map(l => g[l] || part(l, on)).join('')}</g></g></svg>`;
  };
  // en: tên, vi: tên tiếng Việt, pl: số nhiều
  const C = {
    hat: { vi: 'Cái mũ', lv: 0 }, shirt: { vi: 'Cái áo', lv: 0 }, shorts: { vi: 'Quần đùi', lv: 0, pl: 1 }, shoes: { vi: 'Đôi giày', lv: 0, pl: 1 }, scarf: { vi: 'Khăn quàng cổ', lv: 0 },
    socks: { vi: 'Đôi tất', lv: 1, pl: 1 }, gloves: { vi: 'Đôi găng tay', lv: 1, pl: 1 }, coat: { vi: 'Áo khoác', lv: 1 }, skirt: { vi: 'Cái váy', lv: 2 }, glasses: { vi: 'Mắt kính', lv: 2, pl: 1 },
  };
  // hai món gần giống nhau hoặc mặc cùng một chỗ thì không đứng chung một câu
  const TWIN = [['shirt', 'coat'], ['shorts', 'skirt'], ['socks', 'shoes']], twin = (a, b) => TWIN.some(t => t.includes(a) && t.includes(b));
  // mỗi mức một bộ đồ: đồ mặc sẵn và năm món bé mặc thêm; xong lượt là Teddy đủ đồ
  const plan = lv => {
    const pick = a => G.shuffle(a)[0];
    const [on, add] = lv === 0 ? [[], ['shirt', 'shorts', 'shoes', 'hat', 'scarf']] : lv === 1 ? [['shirt', 'shorts'], ['socks', 'shoes', 'coat', 'gloves', pick(['hat', 'scarf'])]] : [['shirt', 'socks'], ['skirt', 'glasses', 'shoes', 'coat', pick(['hat', 'scarf', 'gloves'])]];
    const q = G.shuffle(add), a = q.indexOf('socks'), b = q.indexOf('shoes');
    if (a > b) [q[a], q[b]] = [q[b], q[a]];                           // tất trước, giày sau
    return { on: [...on], q };
  };
  const putOn = k => [EN(`Put on the ${k}!`)];
  const ROOM = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe3ee"/><g fill="#ffd2e2">${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 120 + 20} 0h56v640h-56z"/>`).join('')}</g>
<path d="M0 640h1280v160H0z" fill="#e3b27c"/><path d="M0 700h1280M0 752h1280M260 640v60M700 640v60M1120 640v60M460 700v52M930 700v52" stroke="#cd9a62" stroke-width="4"/><path d="M0 618h1280v26H0z" fill="#fff" stroke="${K}" stroke-width="5"/>
</svg>`;
  game({
    id: 'be_clothes', zone: 'en', title: 'Mặc Đồ Cho Teddy', icon: '👕', skill: 'en.be_quanao', tile: fit(-16, -30, 272, 354, bear(['hat', 'shirt', 'shorts', 'shoes', 'scarf']).replace('<svg ', '<svg x="-16" y="-30" width="272" height="354" ')), color: '#ffd0e2',
    items: C, bg: ROOM,
    css: `.be_clothes .BK-host{visibility:hidden!important}.BW-t{position:absolute;left:-152px;top:-2px;width:510px}
.BW-t [data-hd]{transform-origin:120px 116px}.BW-t [data-arm=l]{transform-origin:84px 142px}.BW-t [data-arm=r]{transform-origin:156px 142px}.BW-t [data-arm]{transition:transform .35s}
.BW-t [data-in]{transform-origin:120px 318px;animation:BW-b 2.6s ease-in-out infinite}.BW-t [data-w]{transform-box:fill-box;transform-origin:50% 50%}.BW-t .on{animation:BW-p .5s}
.BK-host.talk~.BK-main .BW-t [data-hd]{animation:BW-n .45s ease-in-out infinite alternate}
.BW-t.up [data-arm=l]{transform:rotate(62deg)}.BW-t.up [data-arm=r]{transform:rotate(-62deg)}.BW-t.up [data-in]{animation:BW-h .55s ease-out infinite}
.BW-r{position:absolute;left:364px;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}.BW-c{display:flex;flex-wrap:wrap;gap:26px;justify-content:center}
.be_clothes .BW-r .BK-c{width:280px;height:290px}.be_clothes .BW-r .BK-c>svg{width:216px;height:216px}.be_clothes .BW-r.x3 .BK-c{width:242px;height:236px}.be_clothes .BW-r.x3 .BK-c>svg{width:184px;height:184px}
.be_clothes .BW-r .took>svg{visibility:hidden}.BW-f{position:absolute;z-index:25;pointer-events:none;transition:transform .75s cubic-bezier(.4,-.2,.4,1)}
.BW-end{position:absolute;left:0;right:0;top:112px;bottom:20px;z-index:11}.BW-end .BW-t{left:410px;top:44px;width:470px}.be_clothes.BW-done .BK-big{visibility:hidden}
@keyframes BW-b{50%{transform:scale(1.012,.988)}}@keyframes BW-p{0%{transform:scale(1.35)}50%{transform:scale(.92)}}@keyframes BW-n{to{transform:rotate(2.500deg)}}@keyframes BW-h{40%{transform:translateY(-16px) scale(.98,1.02)}}`,
    hello: 'Teddy sắp đi chơi. Con nghe rồi mặc đồ cho Teddy nhé.', end: [EN("I'm ready! Let's go!"), 'Teddy mặc đồ đẹp quá. Cảm ơn Bean!'], lines: [EN('Look at me!')],
    ask: putOn, word: k => k, label: k => `${k} (${low(C[k].vi)})`, art: k => CARD[k], others: (k, n, ps) => G.shuffle(ps.filter(x => x !== k && !twin(x, k))),
    told: k => [EN(`The ${k} ${C[k].pl ? 'are' : 'is'} on!`), C[k].vi + '!'], wrong: j => [EN(C[j].pl ? `Those are ${j}.` : `That's a ${j}.`), C[j].vi + '.'],
    play: async (c, _, lv) => {
      const w = c.wear = c.wear || { ...plan(lv), i: 0 }, k = w.q[w.i++], last = w.i === w.q.length;
      const t = G.el('div', 'BW-t', bear(w.on, true)), side = G.el('div', 'BW-r' + (lv ? ' x3' : '')), row = G.el('div', 'BW-c'), word = G.el('div', 'BK-word hide', k);
      side.append(row, word); c.main.append(t, side);
      // thẻ nhiễu: món Teddy chưa mặc, ưu tiên món còn phải mặc và món đã học
      const free = G.shuffle(Object.keys(C)).filter(j => j !== k && !w.on.includes(j) && !twin(j, k) && !w.on.some(o => twin(o, j) && !w.q.includes(j)));
      const rank = j => (w.q.includes(j) ? 0 : C[j].lv <= lv ? 1 : 2), list = [k];
      for (const j of free.sort((a, b) => rank(a) - rank(b))) if (list.length < (lv ? 3 : 2) && !list.some(x => twin(x, j))) list.push(j);
      const btns = G.shuffle(list).map((j, i) => { const b = G.el('button', 'BK-c', svg(CARD[j])); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, putOn(k));
      word.classList.remove('hide');
      // món đồ bay từ thẻ sang đúng chỗ trên người Teddy
      const b = btns.find(x => x._k === k), ws = [...t.querySelectorAll(`[data-w=${k}]`)];
      ws.forEach(g => { g.style.display = ''; g.style.visibility = 'hidden'; });
      const rs = ws.map(g => g.getBoundingClientRect()), box = r => ({ L: Math.min(...r.map(q => q.left)), R: Math.max(...r.map(q => q.right)), U: Math.min(...r.map(q => q.top)), D: Math.max(...r.map(q => q.bottom)) });
      const s0 = b.querySelector('svg'), a = s0.getBoundingClientRect(), g0 = s0.firstElementChild, o = c.root.getBoundingClientRect(), mx = a.left + a.width / 2, my = a.top + a.height / 2;
      // hai tay cách xa nhau nên mỗi chiếc găng bay riêng một đường; món khác bay cả hình
      const legs = k === 'gloves' ? [0, 1].map(i => ({ i, from: box([g0.children[i].getBoundingClientRect()]), to: box([rs[i]]) })) : [{ from: box([g0.getBoundingClientRect()]), to: box(rs) }];
      const fs = legs.map(({ i, from: p0, to }) => {
        const f = G.el('div', 'BW-f', svg(CARD[k], a.width)), z = i == null ? (to.R - to.L) / (p0.R - p0.L) : (to.D - to.U) / (p0.D - p0.U); if (i != null) f.querySelector('svg').firstElementChild.children[1 - i].remove();
        f.style.left = a.left - o.left + 'px'; f.style.top = a.top - o.top + 'px'; c.root.appendChild(f); void f.offsetWidth;
        f.style.transform = `translate(${(to.L + to.R) / 2 - mx - z * ((p0.L + p0.R) / 2 - mx)}px,${(to.U + to.D) / 2 - my - z * ((p0.U + p0.D) / 2 - my)}px) scale(${z})`; return f;
      }); b.classList.add('took');
      note(420, .6, 'sine', .15, 900);
      try { await c.nap(780); } finally { fs.forEach(f => f.remove()); }
      ws.forEach(g => { g.style.visibility = ''; g.classList.add('on'); }); G.sfx('pop'); w.on.push(k);
      if (k === 'coat') t.querySelectorAll('[data-arm] [data-w=shirt]').forEach(g => { g.style.display = 'none'; });   // tay áo ngắn nằm gọn trong tay áo khoác
      t.classList.add('up');
      await c.say([EN(`The ${k} ${C[k].pl ? 'are' : 'is'} on!`), C[k].vi + '!']);
      if (last) {                                                     // đủ đồ rồi: Teddy ra giữa phòng nhún nhảy đến hết câu kết
        c.main.innerHTML = ''; const e = G.el('div', 'BW-end'); t.querySelectorAll('.on').forEach(g => g.classList.remove('on')); e.appendChild(t); c.root.appendChild(e); c.root.classList.add('BW-done');
        G.sfx('star'); G.burst(); await c.say(EN('Look at me!')); await c.nap(900);
      } else await c.nap(500);
      return first;
    },
  });

  // ---------- xe cộ: mọi hình quay đầu sang phải; [data-r] là bánh xe, [data-b] cánh quạt, [data-f] lửa và khói
  const wheel = (x, y, r) => `<g data-r="1">${el(x, y, r, r, '#463c5c')}${el(x, y, r * .5, r * .5, '#e3e8f2', S.replace('"3"', '"2"'))}${line(`M${x - r * .5} ${y}h${r}M${x} ${y - r * .5}v${r}`, K, 1.8)}</g>`;
  const mini = (k, x, y, s) => T(`translate(${x} ${y}) scale(${s})`, A[k]);
  const glass = '#c4ecff', shine = d => line(d, '#fff', 2.5);
  const tyre = x => el(x, 66, 18, 18, 'none', S.replace('"3"', '"6"')) + `<g data-r="1">${el(x, 66, 18, 18, 'none', 'stroke="none"')}${line(`M${x - 15} 66h30M${x} 51v30M${x - 10.600} 55.400l21.200 21.200M${x + 10.600} 55.400l-21.200 21.200`, '#8b86a3', 1.6)}</g>` + el(x, 66, 3, 3, K, '');
  const Vh = {
    car: { vi: 'Xe ô tô', lv: 0, on: 'road', a: p('M5 62Q4 48 20 46L29 45Q36 24 50 24H63Q74 25 82 45Q96 47 96 60V67Q96 72 91 72H10Q5 72 5 66z', '#ff4d4d') + p('M36 45Q41 31 50 31H53V45z', glass) + p('M59 31H63Q70 32 75 45H59z', glass) + p('M56 48V70M61 53h6') + el(91, 57, 4, 5, '#ffe27a') + p('M5 58h6v6H5.500z', '#ffb020') + wheel(26, 72, 12) + wheel(76, 72, 12) },
    bus: { vi: 'Xe buýt', lv: 0, on: 'road', a: p('M3 24q0-7 7-7H84q9 0 11 11L97 56V66q0 7-7 7H10q-7 0-7-7z', '#ffb91f') + p('M3 54H97M3 60H97', 'none', S.replace('"3"', '"2.500"')) + [9, 27, 45].map((x, i) => p(`M${x} 25h14v18h-14z`, glass) + mini(['cat', 'rabbit', 'dog'][i], x + 1, 29, .125)).join('') + p('M63 25h13v47H63zM69.500 25v47', glass) + p('M82 25h3q4 0 6 7l2 14H82z', glass) + el(93, 63, 3, 3.5, '#fff') + wheel(20, 74, 10.5) + wheel(50, 74, 10.5) + wheel(84, 74, 9) },
    train: { vi: 'Tàu hỏa', lv: 0, on: 'rail', a: `<g data-f="1">${el(66, 12, 8, 6, '#fff')}${el(52, 7, 10, 7, '#fff')}${el(34, 6, 7, 5, '#fff')}</g>` + p('M82 62L98 80H78z', '#ffd23f') + p('M34 38H80q7 0 7 7V68H34z', '#3f8cff') + p('M50 38v30M64 38v30', 'none', S.replace(K, '#ffd23f')) + p('M34 38H80q7 0 7 7V68H34z') + p('M69 38V26L65 19H83L79 26V38z', '#ff4d4d') + p('M47 38q0-10 7-10t7 10z', '#ffd23f') + el(87, 48, 5, 6, '#fff3a8') + p('M8 28H38V70H8z', '#ff4d4d') + p('M4 20H42V29H4z', '#ffd23f') + p('M15 35H31V51H15z', glass) + mini('cat', 16.5, 38, .13) + p('M6 68H88V74H6z', '#5a4f74') + wheel(22, 77, 12) + wheel(50, 79, 10) + wheel(72, 79, 10) },
    plane: { vi: 'Máy bay', lv: 0, on: 'sky', a: p('M52 40L40 17H52L70 41z', '#2f7fd6') + p('M12 44L3 16H17L33 41z', '#ff4d4d') + p('M10 42Q40 38 70 39Q93 41 97 54Q94 66 70 67H34Q14 64 10 42z', '#fff') + p('M79 42Q88 44 92 51H77Q75 46 79 42z', glass) + [32, 44, 56, 67].map(x => el(x, 49, 3.6, 4, glass, S.replace('"3"', '"2"'))).join('') + p('M40 57H66L38 88H25z', '#3f8cff') + p('M9 48L1 54H16L24 48z', '#ff4d4d') },
    boat: { vi: 'Chiếc thuyền', lv: 0, on: 'sea', a: p('M48 64V6', 'none', S.replace('"3"', '"5"')) + p('M52 10Q80 30 88 58H52z', '#fff') + p('M44 16Q22 36 16 58H44z', '#ffd23f') + p('M48 4L32 8L48 13z', '#ff4d4d') + p('M4 64H96Q90 92 72 92H28Q10 92 4 64z', '#ff5a5a') + line('M10 73H90', '#fff', 5) + p('M4 64H96Q90 92 72 92H28Q10 92 4 64z') },
    bike: { vi: 'Xe đạp', lv: 1, on: 'road', a: tyre(21) + tyre(79) + line('M21 66L37 42H67L47 66H21M37 42L47 66M79 66L65 32', K, 8) + line('M21 66L37 42H67L47 66H21M37 42L47 66M79 66L65 32', '#ff5f9e', 4) + p('M37 42L34 32', 'none', S.replace('"3"', '"5"')) + p('M23 28Q34 24 46 30Q42 35 34 34Q24 36 23 28z', '#6b3f1a') + p('M65 32L63 24Q70 20 78 24', 'none', S.replace('"3"', '"5"')) + el(47, 66, 6, 6, '#ffd23f') + p('M47 66l6 9M49 76h9', 'none', S.replace('"3"', '"4"')) + p('M69 36h17v11H69z', '#e0a868') + p('M74 36v11M80 36v11') },
    helicopter: { vi: 'Máy bay trực thăng', lv: 1, on: 'sky', a: p('M58 32V18', 'none', S.replace('"3"', '"5"')) + `<g data-b="1">${p('M12 13H104V19H12z', '#8b86a3')}</g>` + el(58, 16, 5, 4, '#ffd23f') + p('M40 42L8 34V28L2 26L4 48H10L38 58z', '#ff9428') + `<g data-r="1">${el(7, 36, 10, 10, 'none', 'stroke="none"')}${p('M7 26V46M-3 36H17')}</g>` + p('M34 50Q36 32 58 32Q92 32 94 56Q92 72 62 72Q36 72 34 50z', '#ff9428') + p('M66 38Q86 39 88 56H66z', glass) + p('M42 42h16v14H42z', glass) + mini('dog', 43, 42, .14) + p('M50 72v10M74 72v10') + p('M34 83H86q6 0 7-6', 'none', S.replace('"3"', '"5"')) },
    truck: { vi: 'Xe tải', lv: 1, on: 'road', a: p('M60 34H78Q84 34 87 40L95 53V74H60z', '#3f8cff') + p('M67 40H78Q81 40 83 44L87 53H67z', glass) + p('M3 14H61V70H3z', '#fff3df') + p('M3 54H61V62H3z', '#4fc24a', '') + p('M3 14H61V70H3z') + mini('apple', 19, 21, .3) + p('M3 69H95V76H3z', '#5a4f74') + el(92, 62, 3, 4, '#ffe27a') + wheel(18, 77, 11) + wheel(43, 77, 11) + wheel(79, 77, 11) },
    'fire engine': { vi: 'Xe cứu hỏa', lv: 2, on: 'road', a: p('M4 24L56 14L58 21L6 31z', '#fff') + p('M15 22l2 7M25 20l2 7M35 18l2 7M45 16l2 7') + p('M10 28V38M50 21V38', 'none', S.replace('"3"', '"4"')) + `<g data-l="1">${p('M72 24q0-9 7-9t7 9z', '#3f8cff')}</g>` + p('M3 37H60V24H84Q91 24 93 33L97 52V73H3z', '#f03a3a') + p('M66 31H72V48H66zM77 31H82Q86 31 88 37L90 48H77z', glass) + p('M9 43H25V61H9zM30 43H46V61H30z', '#d5dbe6') + p('M9 49h16M9 55h16M30 49h16M30 55h16', 'none', S.replace('"3"', '"2"')) + line('M5 67H95', '#ffd23f', 5) + p('M3 37H60V24H84Q91 24 93 33L97 52V73H3z') + el(94, 60, 2.8, 4, '#ffe27a') + wheel(20, 75, 11) + wheel(78, 75, 11) },
    motorbike: { vi: 'Xe máy', lv: 2, on: 'road', a: wheel(20, 69, 16) + wheel(80, 69, 16) + p('M20 69H50', 'none', S.replace('"3"', '"8"')) + line('M12 77H46', K, 8) + line('M12 77H46', '#d5dbe6', 4) + line('M80 69L66 32', K, 8) + line('M80 69L66 32', '#d5dbe6', 4) + p('M36 54H62L58 74H40z', '#8b86a3') + p('M40 61h19M41 67h17') + p('M8 48Q22 50 36 52L64 54L70 40Q58 32 46 42Q30 46 8 42z', '#20b09f') + p('M10 38Q22 32 44 40Q42 46 32 46Q20 46 10 44z', K) + p('M66 34Q62 26 54 25', 'none', S.replace('"3"', '"5"')) + p('M64 30Q74 26 78 33Q78 41 69 42z', '#20b09f') + el(77, 35, 4, 5.5, '#ffe27a') + p('M62 58Q74 44 92 52Q82 50 74 60z', '#20b09f') },
    rocket: { vi: 'Tên lửa', lv: 2, on: 'up', a: `<g data-f="1">${p('M36 74Q34 88 50 99Q66 88 64 74z', '#ff9428')}${p('M43 74Q42 84 50 90Q58 84 57 74z', '#ffe27a', '')}</g>` + p('M32 48Q14 58 16 80L34 72zM68 48Q86 58 84 80L66 72z', '#3f8cff') + p('M50 2Q74 22 68 74H32Q26 22 50 2z', '#fff') + p('M50 2Q62 12 66.500 26H33.500Q38 12 50 2z', '#ff4d4d') + el(50, 42, 11, 11, glass) + mini('teddy', 42.5, 34.5, .15) + el(50, 42, 11, 11, 'none') + p('M32 66H68L68 74H32z', '#ff4d4d') },
  };
  let loud = 1; const nt = (f, d, w, v, to) => note(f, d, w, v * loud, to), nz = (d, f, v) => noise(d, f, v * loud);
  // tiếng của từng xe, mỗi nhịp là [ms, hàm]; tự thôi khi bé đã thoát trò
  const horn = (fs, d = .3, v = .09) => fs.forEach(f => nt(f, d, 'sawtooth', v));
  const SOUND = {
    car: [[0, () => horn([392, 494], .16)], [230, () => horn([392, 494], .3)]], bus: [[0, () => horn([233, 294], .7, .12)]],
    train: [[0, () => horn([311, 370, 466], .28, .08)], [360, () => horn([311, 370, 466], .75, .08)], ...[0, 1, 2, 3].map(i => [750 + i * 170, () => nz(.12, 900, .25)])],
    plane: [[0, () => { nz(1.4, 700, .3); nt(130, 1.4, 'sawtooth', .07, 330); }]], boat: [[0, () => horn([116, 147], .9, .16)]],
    bike: [0, 90, 180, 480, 570, 660].map(t => [t, () => { nt(2093, .3, 'sine', .14); nt(2637, .22, 'sine', .08); }]),
    helicopter: Array.from({ length: 12 }, (_, i) => [i * 95, () => { nz(.07, 260, .55); nt(85, .07, 'square', .08); }]),
    truck: [[0, () => horn([156, 196], .25, .14)], [330, () => horn([156, 196], .6, .14)]], 'fire engine': [0, 1, 2, 3].map(i => [i * 300, () => nt(i % 2 ? 660 : 880, .32, 'square', .08)]),
    motorbike: [[0, () => nt(60, .35, 'sawtooth', .22, 150)], [330, () => nt(70, .35, 'sawtooth', .22, 190)], [660, () => nt(80, .7, 'sawtooth', .22, 260)]], rocket: [[0, () => { nz(1.5, 280, .7); nt(70, 1.4, 'sawtooth', .1, 400); }]],
  };
  const where = k => [EN(`Where is the ${k}?`)], here = k => [EN(`Here comes the ${k}!`), Vh[k].vi + '!'], bye = k => EN(`Bye bye, ${k}!`);
  // xe dễ lẫn với nhau thì không đứng chung một câu
  const NEAR = [['car', 'bus'], ['truck', 'fire engine', 'bus'], ['truck', 'car'], ['bike', 'motorbike'], ['plane', 'helicopter'], ['plane', 'rocket']], near = (a, b) => NEAR.some(t => t.includes(a) && t.includes(b));
  const BAND = {
    road: `<rect y="0" width="1280" height="116" fill="#6d6880"/><path d="M0 0H1280M0 116H1280" stroke="${K}" stroke-width="6"/><path d="M20 60H1280" stroke="#fff" stroke-width="9" stroke-dasharray="70 50"/>`,
    rail: `<rect y="22" width="1280" height="94" fill="#d9b98c"/><path d="M0 22H1280M0 116H1280" stroke="${K}" stroke-width="5"/><g fill="#8a5a34" stroke="${K}" stroke-width="4">${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 78 + 8} 40h30v60H${i * 78 + 8}z"/>`).join('')}</g><path d="M0 48H1280M0 88H1280" stroke="${K}" stroke-width="13"/><path d="M0 48H1280M0 88H1280" stroke="#c9d0de" stroke-width="6"/>`,
    sea: `<path d="M-60 26${'q20-24 40 0t40 0'.repeat(18)}V150H-60z" fill="#49b2ef" stroke="${K}" stroke-width="5"/><path d="M40 66q15-14 30 0t30 0M330 92q15-14 30 0t30 0M640 64q15-14 30 0t30 0M900 96q15-14 30 0t30 0M1130 62q15-14 30 0t30 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    sky: '', up: '',
  };
  // [chỗ vào, chỗ dừng, chỗ ra] của góc trên trái khung xe 400x400
  const PATH = { road: [[-430, 268], [440, 268], [1320, 268]], rail: [[-430, 262], [440, 262], [1320, 262]], sea: [[-430, 236], [440, 236], [1320, 236]], sky: [[-430, 420], [440, 250], [1320, -40]], up: [[440, 830], [440, 270], [440, -470]] };
  game({
    id: 'be_go', zone: 'en', title: 'Xe Gì Đang Tới', icon: '🚌', skill: 'en.be_xeco', tile: Vh.bus.a, color: '#c4e4ff', items: Vh, bg: meadow('#c4ecff', '#a7e58a', '#7ccf62'),
    css: `.BV{position:absolute;inset:0;z-index:11;overflow:hidden;pointer-events:none}.BV-b{position:absolute;left:0;top:560px;width:1280px;height:122px;overflow:visible;animation:BV-in .4s}.BV-v{position:absolute;left:0;top:0;width:400px;height:400px}.BV .BK-word{position:absolute;top:122px;left:50%;transform:translateX(-50%);white-space:nowrap;animation:none}
.BV-v>div{animation:BV-bob .34s ease-in-out infinite alternate}.BV.sea .BV-v>div{animation:BV-sea 1.300s ease-in-out infinite alternate}.BV.sky .BV-v>div{animation:BV-sky .9s ease-in-out infinite alternate}.BV.up .BV-v>div{animation:BV-sh .12s linear infinite alternate}
.BV [data-r]{transform-box:fill-box;transform-origin:50% 50%;animation:BV-r .7s linear infinite}.BV [data-b]{transform-box:fill-box;transform-origin:50% 50%;animation:BV-x .13s linear infinite alternate}.BV [data-f]{transform-box:fill-box;transform-origin:50% 0;animation:BV-f .22s ease-in-out infinite alternate}.BV [data-l]{animation:BV-l .3s steps(2) infinite}
@keyframes BV-in{from{transform:translateY(120px);opacity:0}}@keyframes BV-bob{to{transform:translateY(-5px)}}@keyframes BV-sea{from{transform:rotate(-4deg)}to{transform:translateY(-10px) rotate(4deg)}}@keyframes BV-sky{to{transform:translateY(-22px) rotate(-3deg)}}@keyframes BV-sh{to{transform:translateX(4px)}}
@keyframes BV-r{to{transform:rotate(360deg)}}@keyframes BV-x{to{transform:scaleX(.25)}}@keyframes BV-f{to{transform:scaleY(1.2)}}@keyframes BV-l{50%{opacity:.35}}`,
    hello: 'Xe sắp tới rồi! Con nghe rồi tìm đúng xe nhé.', end: [EN('Bye bye! See you soon!'), 'Bean biết nhiều loại xe quá!'],
    ask: where, word: k => k, label: k => `${k} (${low(Vh[k].vi)})`, art: k => Vh[k].a, others: (k, n, ps) => G.shuffle(ps.filter(x => x !== k && !near(x, k))),
    told: k => here(k), wrong: j => [EN(`That's a ${j}.`), Vh[j].vi + '.'], lines: Object.keys(Vh).map(bye),
    play: async (c, k, lv) => {
      const toot = (j, v = 1) => SOUND[j].forEach(([ms, fn]) => setTimeout(() => { if (c.alive()) { loud = v; fn(); loud = 1; } }, ms));   // v: nhỏ lại khi đang có lời đọc
      const list = [k]; for (const j of G.shuffle(Object.keys(Vh).filter(x => Vh[x].lv <= lv))) if (list.length < (lv ? 3 : 2) && !list.some(x => x === j || near(x, j))) list.push(j);
      const row = G.el('div', 'BK-row'); c.main.appendChild(row);
      const btns = G.shuffle(list).map((j, i) => { const b = G.el('button', 'BK-c', svg(Vh[j].a)); b._k = j; b.disabled = true; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      c.mood('wow'); toot(k); await c.nap(1300);                       // nghe tiếng xe trước, rồi mới hỏi
      const first = await c.choose(k, btns, where(k), { wrong: j => { toot(j, .3); return [EN(`That's a ${j}.`), Vh[j].vi + '.']; } });
      // xe chạy vào, dừng giữa màn chào, rồi đi mất
      const on = Vh[k].on, [a, m, z] = PATH[on], sea = on === 'sea', band = BAND[on] ? `<svg class="BV-b" viewBox="0 0 1280 122">${BAND[on]}</svg>` : '';
      const run = G.el('div', 'BV ' + on, `${sea ? '' : band}<div class="BV-v"><div>${svg(Vh[k].a, 400)}</div></div>${sea ? band : ''}<div class="BK-word">${k}</div>`), v = run.querySelector('.BV-v');
      const go = (q, t = '') => { v.style.transition = t; v.style.transform = `translate(${q[0]}px,${q[1]}px)`; };
      go(a); row.remove(); c.root.appendChild(run);
      try {
        void v.offsetWidth; toot(k); go(m, 'transform 1.5s cubic-bezier(.2,.6,.4,1)'); await c.nap(1550);
        await c.say(here(k));
        c.say(bye(k)).catch(() => {}); await c.nap(250); toot(k, .4); go(z, 'transform 1.5s cubic-bezier(.6,0,.9,.6)'); await c.nap(1600);
      } finally { run.remove(); }
      return first;
    },
  });
})();


// ===== Trò của Bean: Trời Hôm Nay. Nhìn trời ngoài cửa sổ, tìm hình thời tiết, chọn đồ cho Teddy ra chơi =====
(function () {
  const { EN, game, svg, A, S, K, p, el, body, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_thoitiet': 'Thời tiết' });
  const T = (tr, s, x = '') => `<g transform="${tr}" ${x}>${s}</g>`, C = (cls, s, st = '') => `<g class="${cls}"${st ? ` style="${st}"` : ''}>${s}</g>`;
  const line = (d, c, w = 3) => p(d, 'none', S.replace(K, c).replace('"3"', `"${w}"`));
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // ---------- mảnh hình dùng cho cả thẻ lẫn khung cảnh, gốc (0,0) ở giữa
  const cloud = (f = '#fff', x = S) => p('M-62 30q-24-2-22-22q4-20 26-18q4-28 34-26q22 2 28 18q12-10 26-2q12 8 9 20q24 0 24 16q0 14-20 14z', f, x);
  const drop = (f = '#4aa8f0') => p('M0-11q9 12 9 17a9 9 0 0 1-18 0q0-5 9-17z', f);
  const rays = many(10, i => T(`rotate(${i * 36})`, p('M-6-33L0-47L6-33z', '#ffb02f')));
  const sunFace = el(0, 0, 28, 28, '#ffd93f') + el(-9, -4, 3, 4, K, '') + el(9, -4, 3, 4, K, '') + p('M-9 7q9 9 18 0', '#ff7f8f') + el(-17, 5, 4, 3, '#ffa75a', '') + el(17, 5, 4, 3, '#ffa75a', '');
  const bolt = p('M4-26L-15 5H-2L-9 29L16-7H3L12-26z', '#ffdf3f');
  const flake = (c = '#fff', w = 3.5) => many(3, i => T(`rotate(${i * 60})`, line('M0-13V13M-5-10L0-5L5-10M-5 10L0 5L5 10', c, w)));
  const leaf = f => p('M-13 0Q-3-13 14-3Q4 12-13 0z', f) + line('M-13 0L6-1', K, 2);
  const BOW = ['#ff4d4d', '#ff9a2f', '#ffe03f', '#4fc24a', '#3f9cff', '#9a5ae8'];
  const bow = (r, w, cls = '') => BOW.map((c, i) => `<path ${cls ? `class="${cls}" style="animation-delay:${i * .16}s"` : ''} d="M${-(r - i * w)} 0a${r - i * w} ${r - i * w} 0 0 1 ${2 * (r - i * w)} 0" fill="none" stroke="${c}" stroke-width="${w + .8}"/>`).join('');
  const snowman = el(0, 28, 27, 24, '#fff') + el(0, -8, 19, 18, '#fff') + el(-6, -12, 2.4, 3, K, '') + el(6, -12, 2.4, 3, K, '') + p('M-1-7L17-3L-1-1z', '#ff8c2f') + p('M-18 5q18 10 36 0l1 7q-19 10-38 0z', '#ff5a5a') + el(0, 22, 2.6, 2.6, K, '') + el(0, 33, 2.6, 2.6, K, '') + p('M-15-23h30v-5h-7v-14h-16v14h-7z', '#4a5aa8');
  const kite = p('M0-34L25 0L0 38L-25 0z', '#ff5a7a') + p('M0-34L25 0H0z', '#ffd23f', '') + p('M0 38L-25 0H0z', '#5bb8f5', '') + p('M0-34V38M-25 0H25') + p('M0-34L25 0L0 38L-25 0z');
  const swirl = (c, w) => line('M-46 0H20Q38 0 38-15Q36-27 25-25Q17-22 21-14', c, w);
  const hat = p('M-31 3Q-31-36 0-37Q31-36 31 3z', '#ffe08a') + p('M-32-10Q0 0 32-10L31 6H-31z', '#ff7ab0') + p('M-58 8Q-52-5-31 1Q0 11 31 1Q52-5 58 8Q48 23 0 23T-58 8z', '#ffe08a') + line('M-45 9Q0 24 45 9', '#d9a53f', 2.5) + many(5, i => T(`translate(20 -4) rotate(${i * 72})`, el(0, -5, 4, 4, '#fff', ''))) + el(20, -4, 3.4, 3.4, '#ff9f2f', '');

  Object.assign(A, {
    bw_sunny: T('translate(50 50) scale(1.04)', rays + sunFace),
    bw_rainy: T('translate(48 32) scale(.6)', cloud('#a9bdd4')) + [[22, 63], [44, 67], [66, 63], [33, 87], [56, 88], [78, 85]].map(a => T(`translate(${a}) scale(.95)`, drop())).join(''),
    bw_windy: p('M29 95Q35 72 26 52L35 50Q42 72 41 95z', '#9a6236') + p('M22 60Q4 56 14 44Q8 26 28 28Q40 14 54 24Q72 20 78 30Q66 34 68 42Q56 42 54 52Q38 50 22 60z', '#6cc94f') + T('translate(60 72) scale(.72)', swirl('#4a90d0', 8)) + line('M50 90H88', '#4a90d0', 6) + T('translate(86 14) rotate(-20) scale(.8)', leaf('#ff9a2f')) + T('translate(89 50) rotate(25) scale(.7)', leaf('#ffd23f')),
    bw_cloudy: T('translate(64 34) scale(.44)', cloud('#c3cfdf')) + T('translate(46 60) scale(.6)', cloud('#fff')),
    bw_stormy: T('translate(50 76) scale(.98)', bolt) + T('translate(48 34) scale(.62)', cloud('#6f7a9c')) + T('translate(20 72)', drop()) + T('translate(80 74)', drop()),
    bw_rainbow: T('translate(50 80)', p('M-47 0A47 47 0 0 1 47 0H12A12 12 0 0 0-12 0z', '#fff') + bow(43.5, 5.9) + p('M-47 0A47 47 0 0 1 47 0H11A11 11 0 0 0-11 0z')),
    bw_snowy: p('M2 90Q50 72 98 90Q98 98 90 98H10Q2 98 2 90z', '#eaf5ff') + T('translate(50 46)', snowman) + [[14, 24], [86, 20], [14, 62], [88, 60]].map(a => T(`translate(${a}) scale(.85)`, flake('#5bb0f0', 4))).join(''),
    bw_hat: T('translate(50 54) scale(.82)', hat),
    bw_kite: T('translate(56 40) rotate(18) scale(.98)', kite) + line('M44 77Q24 74 32 88Q38 98 14 94', K, 3) + T('translate(31 82) scale(.6)', p('M0 0L-13-8V8zM0 0L13-8V8z', '#ffd23f')),
    bw_coat: p('M34 16L10 34L4 72L20 76L28 50M66 16L90 34L96 72L80 76L72 50', '#e0455a') + p('M4 66L22 70L20 79L2 75zM96 66L78 70L80 79L98 75z', '#fff') + p('M34 14Q50 22 66 14L76 32L78 90Q50 97 22 90L24 32z', '#e0455a') + p('M50 24V93') + p('M32 13Q50 24 68 13L74 27Q60 40 50 25Q40 40 26 27z', '#fff') + [46, 60, 74].map(y => el(56, y, 3.4, 3.4, '#ffd23f')).join('') + p('M29 66h13v12q-7 5-13 0zM63 66h11v12q-6 5-11 0z', '#f27a88'),
    bw_scarf: p('M56 40L76 36L84 86L62 90z', '#4fc24a') + line('M60 58l18-3M62 74l19-3', '#fff', 6) + p('M56 40L76 36L84 86L62 90z') + p('M63 90l1 8M70 89l1 8M77 88l2 8M84 86l1 8') + p('M10 22Q50 46 88 20Q98 36 86 46Q50 66 13 46Q2 34 10 22z', '#4fc24a') + line('M28 34L24 52M50 40V58M72 33L76 50', '#fff', 7) + p('M10 22Q50 46 88 20Q98 36 86 46Q50 66 13 46Q2 34 10 22z'),
  });

  // ---------- Teddy mặc đồ, cả người trong khung 200x240
  const ted = (it, mood = 'happy') => {
    let b = body(mood).replace('class="BK-ted"', 'class="bw-bear"');
    if (it === 'coat') {
      const i = b.indexOf('<ellipse cx="70" cy="218"');
      b = b.slice(0, i).replace(/#c98a52/g, '#e0455a').replace('</g><g class="arm r">', el(24, 178, 10, 9, '#c98a52') + '</g><g class="arm r">').replace(/<\/g>\s*$/, el(176, 178, 10, 9, '#c98a52') + '</g>') + b.slice(i);
      b = b.replace('<g class="hd"', p('M62 122Q100 140 138 122Q160 160 156 206Q100 226 44 206Q40 160 62 122z', '#e0455a') + p('M100 130V217') + [156, 176, 196].map(y => el(110, y, 5, 5, '#ffd23f')).join('') + p('M58 118Q100 146 142 118L148 134Q100 164 52 134z', '#fff') + '<g class="hd"').replace(/<path d="M76 119q24[^>]*>/, '');
    }
    const paw = el(174, 170, 13, 12, '#c98a52');
    const x = it === 'hat' ? T('translate(100 24) scale(1.3)', hat)
      : it === 'umbrella' ? T('rotate(-10 174 170)', line('M174-20V196q0 16-15 16t-15-14', K, 9) + T('translate(49 -128) scale(2.5)', A.umbrella.slice(A.umbrella.indexOf('/>') + 2).replace(/stroke-width="3"/g, 'stroke-width="1.8"'))) + paw
        : it === 'kite' ? C('bw-kite', line('M174 170Q270 110 392-36', K, 2.5) + T('translate(392 -62) rotate(28) scale(1.5)', kite) + line('M370-8Q340 14 360 34T338 76', '#ff5a7a', 5)) + paw : '';
    return b.replace('</svg>', x + '</svg>');
  };

  // ---------- khung cảnh ngoài cửa sổ, 1000x540; lúc hỏi chỉ thấy khoảng y 84 đến 456
  const hills = (a, b) => p('M-10 410Q200 330 480 392T1010 372V550H-10z', a, '') + p('M-10 462Q260 408 560 450T1010 436V550H-10z', b, '');
  const cl = (x, y, z, f, i = 0) => T(`translate(${x} ${y}) scale(${z})`, C('bw-drift', cloud(f, S.replace('"3"', `"${(4 / z).toFixed(1)}"`)), `animation-delay:-${i * 1.3}s`));
  const flower = (x, y, f) => T(`translate(${x} ${y})`, line('M0 0V26', '#3f9a3a', 5) + many(5, i => T(`rotate(${i * 72})`, el(0, -10, 8, 8, f, ''))) + el(0, 0, 6, 6, '#ffb02f', ''));
  const fall = (n, cls, shape, z, y0 = 150) => many(n, i => T(`translate(${20 + i * (960 / (n - 1))} ${y0 + (i * 37) % 60}) scale(${z})`, C(cls, shape, `animation-delay:-${((i * .618) % 1 * (cls === 'bw-snow' ? 5 : 1.1)).toFixed(2)}s`)));
  const puddle = (x, y, z = 1) => T(`translate(${x} ${y}) scale(${z})`, el(0, 0, 92, 17, '#8fd0f7', S) + C('bw-ring', el(-24, -1, 34, 7, 'none', 'stroke="#fff" stroke-width="3"')) + C('bw-ring', el(34, 2, 30, 6, 'none', 'stroke="#fff" stroke-width="3"'), 'animation-delay:-.6s'));
  const tree = p('M-15 0Q-8-70-12-120H12Q8-60 17 0z', '#9a6236') + p('M-20-96Q-76-90-70-134Q-92-176-48-188Q-34-232 8-216Q54-226 62-184Q96-164 72-128Q74-88 24-94Q2-78-20-96z', '#6cc94f');
  const fly = T('scale(1.3)', C('bw-flap', el(-11, -5, 11, 14, '#ff8fc0') + el(11, -5, 11, 14, '#ff8fc0') + el(-8, 10, 7, 8, '#ffc93f') + el(8, 10, 7, 8, '#ffc93f')) + el(0, 1, 3.5, 13, K, ''));
  const wrap = (sky, s) => `<svg viewBox="0 0 1000 540" width="1000" height="540" style="display:block"><rect width="1000" height="540" fill="${sky}"/>${s}</svg>`;
  const SCENE = {
    sunny: () => wrap('#8fdcff', hills('#9be07f', '#7ccf62') + T('translate(720 206) scale(2.3)', C('bw-spin', rays) + C('bw-puff', sunFace)) + cl(250, 170, .8, '#fff') + [[180, 440, '#ff7ab0'], [250, 470, '#fff'], [770, 455, '#ff7ab0'], [850, 480, '#fff'], [690, 490, '#ffe27a']].map(a => flower(...a)).join('') + T('translate(430 300)', C('bw-bob', fly))),
    rainy: () => wrap('#a5bfd8', hills('#86c088', '#6bae6a') + fall(26, 'bw-drop', drop('#3f94e0'), 1.35) + [[150, 130, 1.7], [400, 112, 2], [660, 126, 1.9], [890, 116, 1.7]].map((a, i) => cl(...a, i % 2 ? '#90a5be' : '#a9bcd2', i)).join('') + puddle(230, 444, .9) + puddle(780, 446, .9) + puddle(500, 508, 1.5)),
    windy: () => wrap('#bfeaf7', hills('#a7e58a', '#86d46a') + T('translate(170 440) scale(1.2)', C('bw-bend', tree)) + many(4, i => T(`translate(${[420, 640, 520, 820][i]} ${[170, 250, 340, 150][i]}) scale(2)`, C('bw-gust', swirl('#fff', 6) + line('M-34 14H8', '#fff', 5), `animation-delay:-${i * .8}s`))) + many(9, i => T(`translate(0 ${120 + (i * 71) % 300})`, C('bw-leaf', C('bw-tumble', T('scale(1.5)', leaf(['#ff9a2f', '#ffd23f', '#6cc94f', '#ff6f5a'][i % 4]))), `animation-delay:-${(i * .47).toFixed(2)}s`)))),
    cloudy: () => wrap('#b9cfe2', hills('#93cf8a', '#79bd70') + [[130, 140, 1.7, '#d3dde9'], [400, 118, 1.9, '#c3cfdf'], [690, 134, 1.8, '#d3dde9'], [910, 160, 1.6, '#c3cfdf'], [240, 270, 1.5, '#fff'], [800, 280, 1.6, '#fff']].map((a, i) => cl(...a, i)).join('') + T('translate(596 226)', C('bw-bunny', T('scale(1.5)', p('M-20-42Q-34-84-20-86Q-6-84-8-46M20-42Q34-84 20-86Q6-84 8-46', '#fff') + p('M-46 24Q-66 10-48-8Q-46-34-26-38Q0-56 26-38Q46-34 48-8Q66 10 46 24Q30 42 0 34Q-30 42-46 24z', '#fff') + el(-14, -12, 3.5, 4.5, K, '') + el(14, -12, 3.5, 4.5, K, '') + p('M-5-2h10l-5 5z', '#ff9fb2') + p('M-8 9q8 7 16 0'))))),
    stormy: () => wrap('#66779f', hills('#5f9479', '#4f8468') + C('bw-bolt', T('translate(330 262) scale(3)', bolt)) + C('bw-bolt', T('translate(812 250) scale(2.4)', bolt), 'animation-delay:-2.1s') + fall(22, 'bw-drop bw-slant', drop('#8fc8f7'), 1.2) + [[150, 126, 1.8], [400, 108, 2], [650, 124, 1.9], [890, 116, 1.7]].map((a, i) => cl(...a, i % 2 ? '#535d80' : '#6d789b', i)).join('')
      + T('translate(600 0)', p('M-120 318H120V492H-120z', '#ffcf8a') + p('M-150 328L0 206L150 328z', '#e8574a') + p('M-62 344H62V462H-62z', '#fff3b8') + '<g class="bw-peek"></g>' + p('M-62 344H62V462H-62z') + p('M-72 462H72V476H-72z', '#fff'))),
    rainbow: () => wrap('#aee6ff', T('translate(500 440)', bow(338, 27, 'bw-arc')) + hills('#9be07f', '#7ccf62') + cl(130, 390, 1.1, '#fff') + cl(880, 390, 1.1, '#fff', 2) + many(7, i => T(`translate(${[90, 210, 360, 520, 640, 800, 930][i]} ${[170, 110, 330, 300, 340, 120, 210][i]})`, C('bw-twinkle', p('M0-17L5-5L17 0L5 5L0 17L-5 5L-17 0L-5-5z', '#fff7b0', S.replace('"3"', '"2.5"')), `animation-delay:-${i * .3}s`))) + flower(250, 480, '#ff7ab0') + flower(760, 480, '#ffe27a')),
    snowy: () => wrap('#9fc6ea', hills('#e3f0fc', '#fff') + [[150, 436, 1.1], [870, 440, 1.25]].map(a => T(`translate(${a[0]} ${a[1]}) scale(${a[2]})`, p('M-9 0V-24H9V0z', '#9a6236') + p('M0-190L-40-130H-24L-58-78H-34L-70-22H70L34-78H58L24-130H40z', '#4f9f74') + p('M0-190L-26-150Q-10-158 0-148Q12-158 26-150z', '#fff'))).join('') + T('translate(690 356) scale(1.9)', C('bw-puff', snowman)) + cl(260, 118, 1.5, '#e8f1fa') + cl(560, 106, 1.7, '#dbe7f4', 1) + cl(820, 116, 1.4, '#e8f1fa', 2) + fall(26, 'bw-snow', flake('#fff', 3), 1.5, 90)),
  };
  const curtain = `<svg viewBox="0 0 130 372" width="130" height="372" style="display:block">${p('M0 0H128Q124 130 62 236Q92 300 78 374H0z', '#ff9fc0', S.replace('"3"', '"5"'))}${line('M34 4Q36 120 20 226M80 4Q74 120 42 228M30 256Q38 310 32 370', '#e8719c', 5)}${p('M0 222Q34 240 70 226L66 252Q30 262 0 246z', '#ffd23f')}</svg>`;

  // ---------- dữ liệu
  // ask: hỏi, that: tên khi chạm nhầm, it: đồ Teddy mang ra chơi, no: hình dễ nhầm nên không đứng chung
  const W = {
    sunny: { lv: 0, say: "It's sunny!", ask: 'Where is the sun?', vi: 'Trời nắng rồi!', that: ["That's the sun.", 'Mặt trời.'], it: 'hat', fun: 'So warm!', word: 'sunny', name: 'trời nắng', no: '' },
    rainy: { lv: 0, say: "It's rainy!", ask: 'Where is the rain?', vi: 'Trời mưa rồi!', that: ["That's the rain.", 'Mưa.'], it: 'umbrella', fun: 'Splash, splash!', word: 'rainy', name: 'trời mưa', no: 'cloudy stormy' },
    windy: { lv: 0, say: "It's windy!", ask: 'Where is the wind?', vi: 'Trời có gió!', that: ["That's the wind.", 'Gió.'], it: 'kite', fun: 'Fly, kite, fly!', word: 'windy', name: 'trời gió', no: 'stormy' },
    cloudy: { lv: 0, say: "It's cloudy!", ask: 'Where are the clouds?', vi: 'Trời nhiều mây!', that: ['Those are the clouds.', 'Đám mây.'], it: '', fun: 'Look! A bunny cloud!', word: 'cloudy', name: 'trời nhiều mây', no: 'rainy stormy' },
    stormy: { lv: 2, say: "It's stormy!", ask: 'Where is the storm?', vi: 'Trời có dông!', that: ["That's the storm.", 'Cơn dông.'], it: '', fun: 'Teddy is safe at home!', word: 'stormy', name: 'trời dông', no: 'rainy cloudy windy' },
    rainbow: { lv: 2, say: "It's a rainbow!", ask: 'Where is the rainbow?', vi: 'Cầu vồng đẹp quá!', that: ["That's the rainbow.", 'Cầu vồng.'], it: '', fun: 'So many colors!', word: 'rainbow', name: 'cầu vồng', no: '' },
    snowy: { lv: 2, say: "It's snowy!", ask: 'Where is the snow?', vi: 'Tuyết rơi rồi!', that: ["That's the snow.", 'Tuyết.'], it: 'coat', fun: 'Hello, snowman!', word: 'snowy', name: 'trời tuyết', no: '' },
  };
  // đồ mang theo; alt là những món chắc chắn không hợp với trời đó
  const NEED = 'What does Teddy need?';
  const I = { umbrella: ['an umbrella', 'Cái dù.'], hat: ['a sun hat', 'Cái mũ che nắng.'], coat: ['a coat', 'Áo khoác.'], kite: ['a kite', 'Con diều.'], scarf: ['a scarf', 'Khăn quàng cổ.'] };
  const N = {
    n_rainy: { lv: 1, w: 'rainy', it: 'umbrella', ask: NEED, vi: 'Trời mưa, mình che dù.', alt: ['hat', 'kite', 'scarf'] },
    n_sunny: { lv: 1, w: 'sunny', it: 'hat', ask: NEED, vi: 'Trời nắng, mình đội mũ.', alt: ['coat', 'scarf'] },
    n_windy: { lv: 1, w: 'windy', it: 'kite', ask: 'What can Teddy fly?', vi: 'Trời có gió, mình thả diều.', alt: ['hat', 'coat'] },
    n_snowy: { lv: 2, w: 'snowy', it: 'coat', ask: NEED, vi: 'Trời lạnh, mình mặc áo khoác.', alt: ['hat', 'kite'] },
  };
  const wOf = k => (N[k] ? N[k].w : k), itemOf = k => (N[k] ? N[k].it : k);
  const art = k => { const j = itemOf(k); return I[j] ? (j === 'umbrella' ? j : 'bw_' + j) : 'bw_' + j; };
  const that = k => { const j = itemOf(k); return I[j] ? [EN(`That's ${I[j][0]}.`), I[j][1]] : [EN(W[j].that[0]), W[j].that[1]]; };
  const ask = k => [EN(W[wOf(k)].say), EN((N[k] || W[k]).ask)];
  const others = (k, n, ps) => (N[k] ? G.shuffle(N[k].alt) : G.shuffle(ps.filter(j => W[j] && j !== k && !W[k].no.split(' ').includes(j)))).slice(0, n);

  // tiếng trời, thật nhẹ
  const SOUND = {
    sunny: at => [659, 784, 988].forEach((f, i) => at(() => note(f, .3, 'sine', .08), i * 130)),
    rainy: at => { noise(1.6, 4800, .1); for (let i = 0; i < 8; i++) at(() => note(1100 + (i * 317) % 900, .05, 'sine', .04, 2200), i * 170); },
    windy: at => { noise(1.6, 500, .16); at(() => noise(1.1, 800, .1), 500); },
    cloudy: at => note(392, .7, 'sine', .07, 523),
    stormy: at => { noise(1.5, 4200, .08); at(() => { noise(1.3, 240, .6); note(150, .9, 'triangle', .14, 70); }, 350); },
    rainbow: at => [523, 587, 659, 784, 880, 1047].forEach((f, i) => at(() => note(f, .4, 'sine', .08), i * 160)),
    snowy: at => [1319, 1047, 1175].forEach((f, i) => at(() => note(f, .5, 'sine', .05), i * 220)),
  };

  async function play(c, k, lv) {
    const w = wOf(k), z = W[w], me = itemOf(k);
    c.host.style.visibility = ''; c.main.classList.add('bw-main');
    const win = G.el('div', 'bw-win bw-' + w, `<div class="bw-view">${SCENE[w]()}</div><div class="bw-cur l">${curtain}</div><div class="bw-cur r">${curtain}</div>`);
    const row = G.el('div', 'BK-row bw-row'); c.main.append(win, row);
    const at = (fn, ms) => setTimeout(() => { if (win.isConnected && c.alive()) fn(); }, ms), sound = () => SOUND[w](at);
    sound(); c.mood(N[k] ? (w === 'windy' ? 'happy' : w === 'sunny' ? 'wow' : 'sad') : 'wow'); await c.nap(900);
    const btns = G.shuffle([me, ...others(k, lv > 0 ? 2 : 1, Object.keys(W).filter(j => W[j].lv <= lv))]).map((j, i) => { const b = G.el('button', 'BK-c', svg(art(j))); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
    const first = await c.choose(me, btns, ask(k), { q: k });
    // cửa sổ mở to, Teddy ra chơi
    c.host.style.visibility = 'hidden'; row.remove(); win.classList.add('open');
    c.main.appendChild(G.el('div', 'BK-word', N[k] ? I[me][0] : z.word));
    if (w === 'stormy') win.querySelector('.bw-peek').innerHTML = C('bw-up', T('translate(-52 354) scale(1.04)', A.teddy_happy));
    else win.querySelector('.bw-view').appendChild(G.el('div', 'bw-ted', `<div class="bw-hop">${ted(z.it)}</div>${w === 'rainy' ? `<svg class="bw-splash" viewBox="0 0 300 100" width="300" height="100">${many(6, i => T(`translate(${[40, 80, 118, 182, 220, 260][i]} ${[62, 40, 60, 60, 40, 62][i]}) rotate(${[-50, -30, -12, 12, 30, 50][i]}) scale(1.4)`, drop()))}</svg>` : ''}`));
    sound(); await c.nap(1300);
    if (w === 'rainy') for (let i = 0; i < 6; i++) at(() => noise(.16, 1500, .12), i * 600);
    await c.say(N[k] ? [EN(`It's ${I[me][0]}!`), N[k].vi] : [EN(z.say), z.vi]);
    sound(); await c.say(EN(z.fun)); await c.nap(1000);
    return first;
  }

  const CSS = `
.bw-main{gap:22px!important}
.bw-win{position:relative;width:1000px;height:372px;flex:none;box-sizing:border-box;border-radius:34px;overflow:hidden;animation:bw-pop .5s backwards}
.bw-win::after{content:"";position:absolute;inset:0;border-radius:34px;border:12px solid #fffaf0;box-shadow:inset 0 0 0 5px ${K};pointer-events:none;outline:5px solid ${K};outline-offset:-5px}
.bw-view{position:absolute;left:0;top:-84px;width:1000px;height:540px}
.bw-win.open{height:540px;animation:bw-open .6s}.bw-win.open .bw-view{top:0}
.bw-cur{position:absolute;top:0;width:130px;height:372px;transition:transform .7s}.bw-cur.l{left:0}.bw-cur.r{right:0;transform:scaleX(-1)}
.open .bw-cur.l{transform:translateX(-150px)}.open .bw-cur.r{transform:translateX(150px) scaleX(-1)}
.bw-row{gap:24px!important}.bw-row .BK-c{width:240px;height:240px}.bw-row .BK-c>svg{width:186px;height:186px}
.bw-ted{position:absolute;left:375px;bottom:14px;width:250px;animation:bw-walk 1.2s ease-out backwards}
.bw-sunny .bw-ted,.bw-cloudy .bw-ted,.bw-windy .bw-ted,.bw-snowy .bw-ted{left:290px}
.bw-bear{width:250px;height:300px;display:block;overflow:visible}
.bw-hop{animation:bw-hop .6s ease-in-out infinite;transform-origin:50% 100%}
.bw-bear .arm{transform-box:fill-box}.bw-bear .arm.l{transform-origin:90% 10%;animation:BK-al .6s infinite alternate}.bw-bear .arm.r{transform-origin:10% 10%}
.bw-sunny .arm.r,.bw-cloudy .arm.r,.bw-rainbow .arm.r,.bw-snowy .arm.r{animation:BK-ar .6s infinite alternate}
.bw-splash{position:absolute;left:-25px;bottom:-4px;overflow:visible;animation:bw-splash .6s ease-out infinite;transform-origin:50% 100%}
.bw-kite{transform-origin:174px 170px;animation:bw-kite 1.7s ease-in-out infinite alternate}
.bw-up{animation:bw-up .8s ease-out backwards}
.bw-spin{animation:bw-spin 16s linear infinite}
.bw-puff{animation:bw-puff 1.6s ease-in-out infinite alternate}
.bw-drift{animation:bw-drift 4s ease-in-out infinite alternate}
.bw-bob{animation:bw-bob 5s ease-in-out infinite alternate}.bw-flap{animation:bw-flap .22s infinite alternate}
.bw-drop{animation:bw-drop 1.1s linear infinite}.bw-slant{animation-name:bw-slant}
.bw-ring{animation:bw-ring 1.2s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}
.bw-bend{animation:bw-bend .9s ease-in-out infinite alternate}
.bw-gust{animation:bw-gust 3.2s linear infinite}
.bw-leaf{animation:bw-leaf 4.2s linear infinite}.bw-tumble{animation:bw-spin 1.3s linear infinite}
.bw-bunny{opacity:0;transform:scale(.4)}.open .bw-bunny{opacity:1;transform:translateY(-34px);transition:transform 1s,opacity .8s}
.bw-bolt{animation:bw-bolt 4.2s ease-in-out infinite}
.bw-arc{animation:bw-arc .7s backwards}.open .bw-arc{animation:bw-wave 1s ease-in-out infinite alternate}
.bw-twinkle{animation:bw-twinkle 1.2s ease-in-out infinite alternate}
.bw-snow{animation:bw-snow 5s linear infinite}
@keyframes bw-pop{from{transform:scale(.8);opacity:0}}
@keyframes bw-open{from{transform:scale(.86)}60%{transform:scale(1.02)}}
@keyframes bw-walk{from{transform:translateX(-640px)}}
@keyframes bw-hop{50%{transform:translateY(-20px) rotate(2deg)}}
@keyframes bw-splash{from{transform:scale(.4,.1);opacity:1}to{transform:scale(1.25,1.1);opacity:0}}
@keyframes bw-kite{from{transform:rotate(-8deg)}to{transform:rotate(9deg)}}
@keyframes bw-up{from{transform:translateY(110px)}}
@keyframes bw-spin{to{transform:rotate(360deg)}}
@keyframes bw-puff{to{transform:scale(1.06)}}
@keyframes bw-drift{from{transform:translateX(-10px)}to{transform:translateX(12px)}}
@keyframes bw-bob{from{transform:translate(-90px,20px)}50%{transform:translate(0,-40px)}to{transform:translate(90px,10px)}}
@keyframes bw-flap{to{transform:scaleX(.45)}}
@keyframes bw-drop{from{transform:translateY(0)}85%{opacity:1}to{transform:translateY(240px);opacity:0}}
@keyframes bw-slant{from{transform:translate(20px,0) rotate(14deg)}85%{opacity:1}to{transform:translate(-40px,260px) rotate(14deg);opacity:0}}
@keyframes bw-ring{from{transform:scale(.2);opacity:1}to{transform:scale(1.3);opacity:0}}
@keyframes bw-bend{from{transform:skewX(-5deg)}to{transform:skewX(-17deg)}}
@keyframes bw-gust{from{transform:translateX(-110px);opacity:0}30%,70%{opacity:1}to{transform:translateX(110px);opacity:0}}
@keyframes bw-leaf{from{transform:translate(-40px,0)}50%{transform:translate(500px,-40px)}to{transform:translate(1040px,20px)}}
@keyframes bw-bolt{0%,45%,100%{opacity:.25}60%,80%{opacity:1}}
@keyframes bw-arc{from{opacity:0;transform:translateY(40px)}}
@keyframes bw-wave{to{transform:scale(1.015)}}
@keyframes bw-twinkle{from{transform:scale(.5);opacity:.4}to{transform:scale(1.15)}}
@keyframes bw-snow{from{transform:translate(0,0) rotate(0)}50%{transform:translate(24px,180px) rotate(90deg)}90%{opacity:1}to{transform:translate(0,370px) rotate(180deg);opacity:0}}
`;

  game({
    id: 'be_weather', title: 'Trời Hôm Nay', icon: '🌦️', zone: 'world', skill: 'kh.be_thoitiet', tile: 'bw_rainy', color: '#bfe3ff', css: CSS,
    bg: '<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9c9"/>' + many(8, i => `<rect x="${i * 160}" width="80" height="800" fill="#fff" opacity=".35"/>`) + '<rect y="690" width="1280" height="110" fill="#d9a066"/><rect y="684" width="1280" height="14" fill="#fffaf0"/></svg>',
    items: { ...W, ...N }, ask, art, others, play,
    hello: 'Ngoài cửa sổ trời thế nào nhỉ? Con xem cùng Teddy nhé.', end: [EN('Bye bye, weather!'), 'Bean biết xem trời giỏi quá!'],
    label: k => (N[k] ? `Trời ${W[N[k].w].name.slice(5)}: ${I[N[k].it][0]}` : `${W[k].word} (${W[k].name})`),
    showCard: k => svg(N[k] ? 'bw_' + N[k].w : 'teddy_wow', 190),
    told: k => (N[k] ? [EN(`It's ${I[N[k].it][0]}!`), N[k].vi] : [EN(W[k].say), W[k].vi]), wrong: that,
    lines: [...Object.keys(I).flatMap(that), ...Object.values(W).map(z => EN(z.fun))],
  });
})();


// ===== Trò của Bean: vì sao thế nhỉ (be_why). Thấy chuyện xảy ra, chọn tranh nguyên nhân, xem diễn lại rồi giúp Teddy. =====
// Ba nấc của cảnh chỉ là class trên khung: lúc đầu (chưa biết vì sao), "play" (nguyên nhân diễn lại), "fix" (đã giúp xong).
(function () {
  const { EN, game, meadow, body, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'en.be_visao': 'Hiểu câu hỏi vì sao (tiếng Anh)' });
  const N = '', T = (tr, s) => `<g transform="${tr}">${s}</g>`, W = S.replace(K, '#fff'), thin = S.replace('"3"', '"2.2"');
  const g = (cls, s, css = '') => `<g class="${cls}"${css ? ` style="${css}"` : ''}>${s}</g>`;

  // ---------- hình nhỏ, khung 100x100 (thẻ chọn, đồ giúp, thẻ ôn bài)
  const drop = (x, y, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M0-12Q-11 4-7 10Q0 17 7 10Q11 4 0-12z', '#5bb8f5', thin));
  const cloud = (f = '#cfd8e6') => p('M18 52Q2 50 6 34Q12 22 26 26Q32 6 52 10Q70 10 74 26Q94 24 95 40Q94 54 78 52z', f);
  const sun = (x, y, r, f = '#ffd23f') => Array.from({ length: 10 }, (_, i) => `<path d="M${x} ${y - r * 1.3}V${y - r * 1.65}" stroke="#ff9428" stroke-width="${r * .24}" stroke-linecap="round" transform="rotate(${i * 36} ${x} ${y})"/>`).join('') + el(x, y, r, r, f);
  const flake = (x, y, r) => `<path d="${[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return `M${x - c} ${y - s}L${x + c} ${y + s}`; }).join('')}" stroke="#fff" stroke-width="${r * .42}" stroke-linecap="round" fill="none"/>`;
  const balloon = p('M50 72q-8 9 0 16t-2 12') + p('M50 4q29 0 29 33q0 22-25 33l4 7H42l4-7Q21 59 21 37Q21 4 50 4z', '#ff4d5e') + el(37, 25, 5, 9, '#fff', 'opacity=".6" transform="rotate(20 37 25)"');
  const puddle = p('M4 74Q8 58 30 60Q46 50 64 58Q92 56 96 74Q92 92 60 90Q18 96 4 74z', '#8a5a34') + p('M24 72q14-8 28-3', 'none', S.replace(K, '#b98555'));
  const splat = (x, y, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M-12-4Q-10-14 0-10Q10-16 13-4Q20 4 9 10Q2 18-7 11Q-19 8-12-4z', '#7a4a28', thin));
  const feather = p('M8 96Q26 74 40 56', 'none', S.replace('"3"', '"5"')) + p('M22 80Q8 66 18 52L25 57Q14 40 30 28L36 36Q30 18 50 10L53 20Q66 4 90 6Q96 26 82 42L73 39Q80 54 62 62L55 56Q58 72 42 74L37 68Q34 80 22 80z', '#fff') + p('M22 80Q46 48 82 14', 'none', S.replace('"3"', '"4"').replace(K, '#5bb8f5')) + p('M34 64l-9-7M46 50l-10-14M60 36l-7-16M40 58l15-2M54 42l19-3', 'none', thin.replace(K, '#8fd0f5'));
  const drumArt = el(50, 76, 34, 13, '#ff5a5a') + p('M16 40V76Q50 98 84 76V40z', '#ff5a5a') + p('M16 46l14 36l14-30l12 32l14-32l14 26', 'none', W) + el(50, 40, 34, 13, '#fff3df') + p('M12 10L42 36M88 10L58 36', 'none', S.replace('"3"', '"6"').replace(K, '#8a5a34')) + el(43, 37, 5, 5, '#ffd23f', thin) + el(57, 37, 5, 5, '#ffd23f', thin);
  const cone = p('M34 48H66L50 96z', '#e0a458') + p('M40 52l16 26M60 52L45 78', 'none', thin.replace(K, '#b9793a'));
  const scoop = p('M28 50Q22 12 50 12T72 50q-5 7-11 1q-5 8-11 1q-6 7-11-1q-6 6-11-1z', '#ffb3d0');
  const icecream = cone + scoop + el(50, 11, 7, 7, '#ff4d4d') + el(38, 30, 4, 7, '#fff', 'opacity=".7"');
  const melted = cone + p('M25 50Q29 28 50 28T75 50V64q-4 7-8 0V54q-4-3-9 0V66q-4 7-8 0V54q-4-3-7 0V60q-4 6-8 0V54q-7 2-10-4z', '#ffb3d0') + T('translate(48 94) scale(.7)', p('M0-10q-10 14 0 16q10-2 0-16z', '#ffb3d0'));
  const windowArt = p('M10 8H90V84H10z', '#7fb6e8') + [[26, 26], [48, 18], [68, 34], [36, 50], [60, 58], [28, 70]].map(a => flake(a[0], a[1], 5)).join('') + p('M10 8H90V84H10z', 'none', S.replace('"3"', '"8"').replace(K, '#fff')) + p('M6 4H94V88H6z') + p('M10 8L-4 0V96L10 84zM90 8L104 0V96L90 84z', '#d8f1ff') + p('M24 62q18-10 32 0t30-3M36 74q14-8 26 0t22-2', 'none', S.replace('"3"', '"5"').replace(K, '#e8f8ff'));
  const catRun = T('translate(4 6)', p('M14 60Q-2 40 4 22', 'none', S.replace('"3"', '"9"')) + p('M14 60Q-2 40 4 22', 'none', S.replace('"3"', '"4.5"').replace(K, '#ff9f43')) + p('M20 66l-16 18M34 72l-10 18M62 70l14 16M74 60l18 12', 'none', S.replace('"3"', '"12"')) + p('M20 66l-16 18M34 72l-10 18M62 70l14 16M74 60l18 12', 'none', S.replace('"3"', '"7"').replace(K, '#ff9f43')) + el(42, 58, 32, 17, '#ff9f43') + p('M32 44v10M44 42v11', 'none', thin) + T('translate(48 4) scale(.5)', A.cat));
  const block = (x, y, f, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r} 15 15)"><rect width="30" height="30" rx="5" fill="${f}" ${S}/><circle cx="15" cy="15" r="6" fill="#fff" opacity=".7"/></g>`;
  const towel = p('M14 22H86V78q-4 6-9 0q-5 6-9 0q-5 6-9 0q-5 6-9 0q-5 6-9 0q-5 6-9 0q-5 6-9 0q-5 6-9 0z', '#8fe0c8') + p('M14 34H86M14 42H86', 'none', S.replace(K, '#fff').replace('"3"', '"4"')) + p('M14 22H86V78');
  const blanket = p('M10 24Q50 12 90 24V82Q50 94 10 82z', '#ff8f6b') + [[30, 40], [56, 36], [74, 52], [42, 62], [66, 72], [24, 70]].map(a => el(a[0], a[1], 5, 5, '#ffe27a', N)).join('') + p('M10 24Q50 12 90 24V36Q50 24 10 36z', '#fff3df');
  const shower = p('M50 4V22', 'none', S.replace('"3"', '"10"')) + p('M50 4V22', 'none', S.replace('"3"', '"5"').replace(K, '#c3cbdb')) + p('M20 44Q22 20 50 20T80 44z', '#dde3ee') + p('M16 44H84v7H16z', '#b4bed1') + [[26, 66], [50, 66], [74, 66], [38, 84], [62, 84]].map(a => drop(a[0], a[1], .62)).join('');
  const shh = A.teddy_happy.replace(/<path d="M39 61.*$/s, '') + el(50, 66, 4, 4, '#b8324a') + el(50, 54, 5.5, 4, K, N) + p('M42 100Q38 84 44 78V62q6-9 12 0V78q8 6 4 22z', '#b87a45');
  const book = p('M8 24Q30 14 50 26Q70 14 92 24V80Q70 70 50 82Q30 70 8 80z', '#fff') + p('M50 26V82M18 36q12-4 22 2M18 48q12-4 22 2M18 60q12-4 22 2M60 38q10-6 22-2M60 50q10-6 22-2M60 62q10-6 22-2', 'none', thin.replace(K, '#8fa3c4')) + p('M8 24V80Q30 70 50 82Q70 70 92 80V24', 'none', S.replace('"3"', '"5"').replace(K, '#5b7fd6'));
  const moon = p('M62 8Q18 14 18 52T64 94Q90 92 94 74Q52 78 50 46Q48 22 62 8z', '#ffe27a') + p('M80 18l3 7l7 1l-5 5l1 7l-6-4l-6 4l1-7l-5-5l7-1z', '#fff', thin);
  const snowman = el(50, 72, 27, 24, '#fff') + el(50, 34, 19, 18, '#fff') + el(43, 31, 2.6, 3, K, N) + el(57, 31, 2.6, 3, K, N) + p('M50 36L68 41L50 42z', '#ff9428', thin) + p('M34 20H66M40 20V4H60V20z', '#5b4a94') + p('M33 50q17 9 34 0', 'none', S.replace('"3"', '"8"').replace(K, '#ff5a5a')) + el(50, 68, 2.6, 2.6, K, N) + el(50, 80, 2.6, 2.6, K, N);

  // tranh nguyên nhân
  const CAUSE = {
    rain: T('translate(0 -4)', cloud('#9fb0c9')) + [[24, 66], [46, 70], [68, 66], [34, 90], [58, 92], [80, 88]].map(a => drop(a[0], a[1], .85)).join(''),
    window: T('translate(9 9) scale(.82)', windowArt), sun: sun(50, 50, 27) + p('M40 48q4-5 8 0M54 48q4-5 8 0M42 58q9 8 18 0', 'none', thin),
    away: p('M4 56Q24 50 26 60M96 40Q78 36 74 46', 'none', S.replace('"3"', '"5"').replace(K, '#fff')) + T('translate(12 -2) scale(.8) rotate(8 50 50)', balloon) + p('M14 40V14M6 22l8-9l8 9M88 90V66M80 74l8-9l8 9', 'none', S.replace('"3"', '"5"').replace(K, '#3f8cff')),
    mud: puddle + [[30, 40], [54, 30], [76, 42]].map((a, i) => splat(a[0], a[1], .6 + i * .08)).join('') + p('M22 56l-8-12M50 50V44M78 56l8-10', 'none', S.replace(K, '#8a5a34')), cat: catRun,
    feather: T('rotate(-8 50 50)', feather), drum: drumArt + p('M4 30Q-2 40 4 50M96 30Q102 40 96 50', 'none', S.replace('"3"', '"4"').replace(K, '#ff9428')),
  };
  const OTHER = { sun: ['the sun', 'Mặt trời', CAUSE.sun], cake: ['a cake', 'Bánh kem', A.cake], book: ['a book', 'Quyển sách', book], apple: ['an apple', 'Quả táo', A.apple], snow: ['a snowman', 'Người tuyết', snowman], moon: ['the moon', 'Mặt trăng', moon], bed: ['a bed', 'Cái giường', A.bed], fish: ['a fish', 'Con cá', A.fish], key: ['a key', 'Chìa khoá', p('M46 46H94V68H86V58H79V66H71V58H46z', '#ffc93a') + `<path fill-rule="evenodd" d="M28 26a26 26 0 1 0 .1 0zM26 41a11 11 0 1 1-.1 0z" fill="#ffc93a" ${S}/>`] };

  // ---------- khung cảnh 800x664
  const sky = `<rect width="800" height="664" fill="#bfe9ff"/><path d="M0 430Q200 350 430 410T800 380V664H0z" fill="#a7e58a"/><path d="M0 520Q300 470 800 510V664H0z" fill="#7ccf62"/>`;
  const room = (f = '#ffe9c4', d = '#ffdca8') => `<rect width="800" height="664" fill="${f}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 100 + 25}" width="50" height="500" fill="${d}"/>`).join('')}<rect y="490" width="800" height="174" fill="#d9a066"/><rect y="484" width="800" height="16" fill="#fff" ${S}/><path d="M0 560H800M0 612H800" stroke="#c48a50" stroke-width="4"/>`;
  const inner = m => body(m).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const ted = (m0, m1, x = 220, y = 150, s = 1.75) => T(`translate(${x} ${y}) scale(${s})`, g('BW-t', g('a0', inner(m0)) + g('a1', inner(m1))));
  const blocks = [['#ff5a5a', 500, 520, -90], ['#ffd23f', 590, 548, 180], ['#4fb7f5', 430, 556, 90], ['#6cc94f', 668, 520, -90]];
  const catBig = (m, sleep) => T('translate(230 250)', el(170, 260, 190, 60, '#c98a4b', S) + el(170, 240, 170, 52, '#fff3df') + T('translate(60 20)', el(120, 170, 120, 62, '#ff9f43') + p('M110 110v30M140 108v30M170 114v26', 'none', S.replace('"3"', '"5"')) + T('translate(-40 0) scale(2)', sleep ? A.cat.replace(/<ellipse cx="(36|64)" cy="50"[^>]*>|<ellipse cx="(37.5|65.5)" cy="48"[^>]*>/g, '') + p('M30 50q6 6 12 0M58 50q6 6 12 0') : A.cat)) + p('M-20 262Q170 340 360 262Q360 330 170 330T-20 262z', '#e0a868'));

  // khoá: mức, hỏi [en, vi], vì [en, vi], giúp [en đồ, hình], xong, nguyên nhân, đồ không thể là nguyên nhân, "không làm … được", nền + hình, tiếng khi diễn lại
  const Q = {
    wet: { lv: 0, ask: ['Why is Teddy wet?', 'Vì sao Teddy bị ướt?'], why: ['Because it is raining!', 'Vì trời mưa.'], by: 'rain', no: ['sun', 'cake', 'book'], cant: 'làm Teddy ướt', help: ["Let's dry Teddy!", towel], done: 'All dry!',
      sym: A.teddy_sad + [[10, 40], [90, 38], [20, 78], [82, 76], [50, 6]].map(a => drop(a[0], a[1], .8)).join(''),
      art: sky + g('BW-sun', sun(110, 110, 46)) + p('M210 588Q390 540 590 588Q560 624 400 624T210 588z', '#7cc9f5', W) + ted('sad', 'happy') + g('drips', [[262, 300], [250, 440], [534, 310], [546, 450], [330, 520], [470, 520], [400, 190]].map((a, i) => g('dr', drop(a[0], a[1], 2), `animation-delay:${-i * .23}s`)).join('')) + g('cl', T('translate(150 -20) scale(5 2.6)', cloud('#9fb0c9'))) + g('rain', Array.from({ length: 16 }, (_, i) => g('rn', drop(190 + (i * 67) % 430, 150, 1.6), `animation-delay:${-(i * .37) % .8}s`)).join('')) + g('tw', T('translate(250 200) scale(3)', towel)),
      fx: async c => { for (let i = 0; i < 3; i++) { noise(.55, 2600, .16); await c.nap(520); } }, fix: async c => { for (let i = 0; i < 3; i++) { noise(.16, 900, .22); await c.nap(280); } } },
    cold: { lv: 0, ask: ['Why is Teddy cold?', 'Vì sao Teddy bị lạnh?'], why: ['Because the window is open!', 'Vì cửa sổ đang mở.'], by: 'window', no: ['sun', 'book', 'cake'], cant: 'làm Teddy lạnh', help: ['A blanket for Teddy!', blanket], done: 'So warm!',
      sym: A.teddy_scared + p('M4 40q-6 8 0 16M96 40q6 8 0 16M12 74q-6 6 0 12M88 74q6 6 0 12', 'none', S.replace('"3"', '"4"').replace(K, '#3f8cff')),
      art: room('#d9ecff', '#c9e2fb') + T('translate(60 60)', `<rect width="230" height="250" fill="#6fa9e0"/>${[[40, 50], [100, 30], [170, 70], [60, 130], [140, 140], [190, 200], [70, 210]].map(a => flake(a[0], a[1], 11)).join('')}<rect x="0" y="0" width="230" height="250" fill="none" stroke="#fff" stroke-width="14"/><rect x="-8" y="-8" width="246" height="266" rx="6" fill="none" ${S}/>` + g('sash l', `<rect width="115" height="250" fill="#d8f1ff" stroke="#fff" stroke-width="12"/><rect x="-6" y="-6" width="121" height="262" fill="none" ${S}/>`) + g('sash r', `<rect x="115" width="115" height="250" fill="#d8f1ff" stroke="#fff" stroke-width="12"/><rect x="115" y="-6" width="121" height="262" fill="none" ${S}/>`)) + g('cur l', p('M44 30H182Q170 180 176 350H44z', '#ff9f8a')) + g('cur r', p('M172 30H312V350H180Q184 180 172 30z', '#ff9f8a')) + p('M30 34H326', 'none', S.replace('"3"', '"14"')) + ted('scared', 'happy', 330, 170) + g('brr', p('M330 330q-14 20 0 40M676 330q14 20 0 40M350 440q-14 18 0 36M660 440q14 18 0 36', 'none', S.replace('"3"', '"8"').replace(K, '#3f8cff'))) + g('snow', [[170, 180], [130, 240], [210, 130], [190, 270], [150, 150], [220, 220]].map((a, i) => g('sn', flake(a[0], a[1], 13), `animation-delay:${-i * .3}s`)).join('') + p('M150 200q80-40 140 0t130-10M170 290q70-36 130 0t120-10', 'none', S.replace('"3"', '"9"').replace(K, '#fff'))) + g('bl', T('translate(332 330) scale(3.45 2.7)', p('M10 24Q50 4 90 24Q104 60 96 88Q50 98 4 88Q-4 60 10 24z', '#ff8f6b') + [[30, 40], [70, 40], [84, 62], [18, 66], [66, 78], [34, 80]].map(a => el(a[0], a[1], 5, 5, '#ffe27a', N)).join('') + p('M50 14L46 92', 'none', thin) + p('M10 24Q50 4 90 24V34Q50 14 10 34z', '#fff3df'))),
      fx: async c => { for (let i = 0; i < 3; i++) { noise(.7, 500 + i * 150, .24); await c.nap(620); } }, fix: async () => { note(220, .12, 'triangle', .25, 140); } },
    melt: { lv: 0, ask: ['Why is the ice cream melting?', 'Vì sao kem bị chảy?'], why: ['Because the sun is hot!', 'Vì trời nắng nóng.'], by: 'sun', no: ['snow', 'moon', 'book'], cant: 'làm kem chảy', help: ['A new one for Teddy!', icecream], done: 'Yum, yum!',
      sym: melted, art: sky + p('M480 600Q560 578 650 600Q620 622 560 620T480 600z', '#ffb3d0', thin) + ted('sad', 'eat', 150, 150) + g('m0', T('translate(420 190) scale(3)', melted) + g('dp', T('translate(564 470)', el(0, 0, 9, 13, '#ffb3d0', thin)))) + g('m1', T('translate(420 180) scale(3)', icecream)) + T('translate(440 418) scale(1.75)', p('M4 4Q30-10 60 10Q66 24 50 30Q24 30 0 24z', '#c98a52')) + g('hot', sun(140, 130, 72) + p('M116 126q8-9 16 0M148 126q8-9 16 0M118 148q22 20 44 0', 'none', S.replace('"3"', '"5"'))) + g('ray', p('M250 200L330 250M210 260L270 330M270 130L370 160', 'none', S.replace('"3"', '"14"').replace(K, '#ff9428'))) + g('shade', T('translate(10 10) scale(3 2.6)', cloud('#fff'))),
      fx: async c => { for (let i = 0; i < 3; i++) { note(500 + i * 90, .3, 'sine', .14, 700 + i * 90); await c.nap(520); } }, fix: async () => { G.sfx('pop'); } },
    sad: { lv: 0, ask: ['Why is Teddy sad?', 'Vì sao Teddy buồn?'], why: ['Because the balloon flew away!', 'Vì bóng bay bay mất rồi.'], by: 'away', no: ['cake', 'apple', 'sun'], cant: 'làm Teddy buồn', help: ['The bird can help!', A.bird], done: 'Here it is!',
      sym: A.teddy_sad + p('M92 96q-8-12 0-22t0-22', 'none', S.replace('"3"', '"4"')), art: sky + ted('sad', 'happy', 170, 170) + p('M506 470q30 16 14 44t10 44', 'none', S.replace('"3"', '"5"')) + g('ba', T('translate(384 110) scale(2.5)', balloon) + p('M504 356q-16 60 2 118', 'none', S.replace('"3"', '"5"')) + g('bd', T('translate(500 300) scale(1.5)', A.bird))),
      fx: async c => { note(350, 1.4, 'sine', .18, 1100); await c.nap(1500); }, fix: async c => { for (const f of [1200, 1500, 1300]) { note(f, .12, 'sine', .16, f * 1.25); await c.nap(200); } } },
    dirty: { lv: 1, ask: ['Why is Teddy dirty?', 'Vì sao Teddy lấm bẩn?'], why: ['Because Teddy jumped in the mud!', 'Vì Teddy nhảy vào vũng bùn.'], by: 'mud', no: ['book', 'sun', 'bed'], cant: 'làm Teddy lấm bẩn', help: ["Let's wash Teddy!", shower], done: 'All clean!',
      sym: A.teddy_wow + [[26, 34, .8], [72, 30, .7], [78, 62, .8], [24, 66, .7], [50, 84, .7]].map(a => splat(...a)).join(''),
      art: sky + g('pud', T('translate(190 420) scale(4.2 2.3)', puddle)) + g('hop', ted('wow', 'happy') + g('spl', [[300, 230, 2], [470, 210, 1.7], [350, 420, 2.4], [450, 480, 2], [270, 440, 1.6], [520, 430, 1.6], [330, 540, 1.8], [470, 300, 1.4]].map(a => splat(...a)).join(''))) + g('sph', [[250, 520], [330, 490], [480, 490], [560, 520]].map((a, i) => g('sp', splat(a[0], a[1], 1.5), `--x:${(i - 1.5) * 70}px`)).join('')) + g('shw', T('translate(260 -20) scale(2.9)', shower) + [[300, 230], [360, 270], [420, 230], [480, 270], [330, 330], [450, 340]].map((a, i) => g('rn', drop(a[0], a[1], 1.6), `animation-delay:${-i * .13}s`)).join('')),
      fx: async c => { for (let i = 0; i < 3; i++) { await c.nap(380); noise(.25, 420, .3); await c.nap(270); } }, fix: async c => { for (let i = 0; i < 2; i++) { noise(.7, 3000, .16); await c.nap(620); } } },
    tower: { lv: 1, ask: ['Why did the tower fall?', 'Vì sao tháp bị đổ?'], why: ['Because the cat jumped on it!', 'Vì mèo nhảy vào tháp.'], by: 'cat', no: ['fish', 'moon', 'cake'], cant: 'làm đổ tháp', help: ["Let's build it again!", block(35, 58, '#ffd23f') + block(35, 26, '#4fb7f5') + p('M84 60V22M74 33l10-12l10 12', 'none', S.replace('"3"', '"6"').replace(K, '#4fc24a'))], done: 'Up, up, up!',
      sym: block(4, 64, '#ff5a5a', -18) + block(38, 66, '#ffd23f') + block(66, 60, '#4fb7f5', 24) + block(30, 34, '#6cc94f', 12), art: room() + ted('wow', 'happy', 60, 190, 1.6) + blocks.map(([f, x, y, r], i) => g('bk', `<g transform="scale(2.9)">${block(0, 0, f)}</g>`, `--x:${x}px;--y:${y}px;--r:${r}deg;--s:${538 - i * 88}px;--d:${i * .05}s`)).join('') + g('ct', T('translate(-20 60) scale(2.4)', catRun)),
      fx: async c => { note(300, .3, 'triangle', .22, 700); await c.nap(620); for (let i = 0; i < 4; i++) { note(160 + i * 30, .09, 'square', .2, 90); await c.nap(120); } }, fix: async c => { for (let i = 0; i < 4; i++) { note(330 * (1 + i * .25), .14, 'triangle', .25); await c.nap(190); } } },
    laugh: { lv: 2, ask: ['Why is Teddy laughing?', 'Vì sao Teddy cười?'], why: ['Because the feather tickles!', 'Vì lông vũ làm Teddy nhột.'], by: 'feather', no: ['key', 'apple', 'bed'], cant: 'làm Teddy nhột', help: ['Tickle Teddy again!', feather], done: 'Tickle, tickle!',
      sym: A.teddy_eat + p('M2 24l8 6M0 44h9M98 24l-8 6M100 44h-9', 'none', S.replace('"3"', '"4"').replace(K, '#ff9428')), art: room('#ffe3ee', '#ffd6e6') + el(400, 590, 260, 44, '#ffc48a') + ted('eat', 'eat') + g('ha', p('M236 210l-34-22M222 270h-42M560 210l34-22M574 270h42', 'none', S.replace('"3"', '"9"').replace(K, '#ff9428'))) + g('fe', T('translate(700 420) scale(-2.3 2.3)', feather)),
      fx: async c => { for (let i = 0; i < 6; i++) { note(620 + (i % 3) * 90, .1, 'triangle', .2, 820); await c.nap(230); } }, fix: async c => { for (let i = 0; i < 6; i++) { note(660 + (i % 3) * 100, .1, 'triangle', .22, 900); await c.nap(170); } } },
    awake: { lv: 2, ask: ['Why did the cat wake up?', 'Vì sao mèo thức giấc?'], why: ['Because the drum is loud!', 'Vì tiếng trống to quá.'], by: 'drum', no: ['book', 'apple'], cant: 'làm mèo thức giấc', help: ["Shh! Let's be quiet!", shh], done: 'Good night, cat!',
      sym: el(50, 88, 46, 12, '#c98a4b') + A.cat, art: room('#8fa3dc', '#8498d2') + T('translate(390 40)', `<rect width="170" height="180" rx="8" fill="#33407d" stroke="#fff" stroke-width="12"/><rect x="-7" y="-7" width="184" height="194" rx="10" fill="none" ${S}/>` + T('translate(36 34) scale(1.1)', moon)) + T('translate(150 90)', g('a0', catBig('', 0)) + g('a1', catBig('', 1))) + g('zz', `<text x="640" y="300" font-size="70" font-weight="900" fill="#fff" font-family="Arial">z</text><text x="690" y="250" font-size="50" font-weight="900" fill="#fff" font-family="Arial">z</text>`) + g('dru', T('translate(20 180) scale(1.25)', inner('happy')) + T('translate(40 380) scale(2.1)', drumArt)) + g('boom', p('M282 400q24 40 0 90M314 380q36 64 0 130M30 390q-20 40 0 90', 'none', S.replace('"3"', '"10"').replace(K, '#ffd23f'))),
      fx: async c => { for (let i = 0; i < 5; i++) { note(130, .16, 'square', .24, 70); noise(.06, 400, .2); await c.nap(i % 2 ? 420 : 260); } }, fix: async c => { for (const f of [520, 440, 390]) { note(f, .3, 'sine', .15); await c.nap(280); } } },
  };
  const ask = k => [EN(Q[k].ask[0]), Q[k].ask[1]], told = k => [EN(Q[k].why[0]), Q[k].why[1]];
  const artOf = j => CAUSE[j] || OTHER[j][2], wrong = (j, k) => [EN(`That's ${OTHER[j][0]}.`), `${OTHER[j][1]} không ${Q[k].cant} được.`];
  const TIP = 'Con chạm vào đây để giúp nhé.';

  game({
    id: 'be_why', zone: 'en', title: 'Vì Sao Thế Nhỉ', icon: '❓', skill: 'en.be_visao', color: '#cfe0ff', rounds: 3,
    tile: T('translate(-4 22) scale(.76)', A.teddy_sad) + T('translate(48 -4) scale(.5)', cloud('#9fb0c9')) + [[62, 34], [78, 38], [90, 32]].map(a => drop(a[0], a[1], .5)).join(''),
    items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k].lv }])), bg: meadow('#d6e6ff', '#b9e39a', '#93d274'),
    css: `.be_why .BK-main{left:30px}.be_why .BK-host{display:none}
.BW{position:relative;width:1220px;height:668px;flex:none}.BW-s{position:absolute;left:0;top:0;width:800px;height:664px;border-radius:40px;overflow:hidden;border:7px solid ${K};box-sizing:border-box;box-shadow:0 8px 0 rgba(43,33,64,.25);animation:BK-in .5s backwards}.BW-s>svg{width:100%;height:100%;display:block}
.BW-col{position:absolute;left:836px;top:0;width:262px;height:664px;display:flex;flex-direction:column;justify-content:center;gap:20px}.BW-col .BK-c{width:262px;height:204px;border-radius:38px;background:#e3f3ff}.BW-col .BK-c>svg{width:170px;height:170px}.BW-col.two{gap:40px}.BW-col.two .BK-c{height:280px}.BW-col.two .BK-c>svg{width:222px;height:222px}.BW-col .BK-c.ok{background:#d9ffc9}
.BW-q{position:absolute;left:610px;top:22px;width:164px;height:164px;border-radius:50%;background:#fff;border:6px solid ${K};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;line-height:1;color:#ff7a3c;z-index:3;animation:BW-q 1s ease-in-out infinite alternate}.BW-q svg{width:112px;height:112px}.BW-q.got{animation:BK-yes .6s;background:#fff6c9}
.BW-h{position:absolute;left:860px;top:210px;width:240px;height:240px;border-radius:50%;background:#fffaf0;border:7px solid ${K};box-shadow:0 10px 0 ${K};padding:0;display:flex;align-items:center;justify-content:center;z-index:6}.BW-h svg{width:160px;height:160px;overflow:visible}
.BW-s g{transform-box:view-box}.BW :is(.m0,.m1,.tw,.shw,.bl,.ba,.bd,.pud,.cl,.shade,.bk,.ct) [stroke-width="3"]{stroke-width:5;vector-effect:non-scaling-stroke}.BW .a1{display:none}.BW .fix .a1{display:inline}.BW .fix .a0{display:none}
.BW-t,.BW .hop,.BW .fe,.BW .sash,.BW .cur{transform-box:fill-box!important;transform-origin:50% 100%}
.BW .cl,.BW .rain,.BW .tw,.BW .snow,.BW .bl,.BW .hot,.BW .ray,.BW .shade,.BW .shw,.BW .pud,.BW .sph,.BW .fe,.BW .zz,.BW .dru,.BW .boom,.BW .m1,.BW .BW-sun,.BW .ct{opacity:0;transition:opacity .35s,transform .7s}
.BW .play .cl,.BW .play .rain,.BW .play .snow,.BW .play .hot,.BW .play .ray,.BW .play .pud,.BW .play .dru,.BW .play .boom,.BW .play .fe,.BW .play .ct{opacity:1}
.BW .fix .BW-t{animation:BW-joy .55s ease-out 3}.BW .fix .BW-sun,.BW .fix .zz{opacity:1}
/* ướt */.BW .dr{animation:BW-dr 1.6s ease-in infinite}.BW .rn{animation:BW-rn .8s linear infinite}.BW .cl{transform:translateY(-120px)}.BW .play .cl{transform:none}.BW .fix .drips{display:none}.BW .fix .tw{animation:BW-tw 1.1s ease-in-out}
/* lạnh */.BW .cold:not(.fix) .BW-t,.BW .cold .brr{animation:BW-shv .12s linear infinite alternate}.BW .cur{transition:transform .5s}.BW .cur.l{transform-origin:0 0}.BW .cur.r{transform-origin:100% 0}.BW .cold:not(.fix) .cur{animation:BW-cur 1.1s ease-in-out infinite alternate}.BW .play .cur,.BW .fix .cur{animation:none!important;transform:scaleX(.24)}
.BW .sash{transition:transform .6s}.BW .sash.l{transform-origin:0 50%}.BW .sash.r{transform-origin:100% 50%}.BW .play .sash{transform:scaleX(.16)}.BW .sn{animation:BW-sn 1.3s linear infinite}.BW .fix .brr{display:none}.BW .bl{transform:translateY(-60px)}.BW .fix .bl{opacity:1;transform:none}
/* kem chảy */.BW .dp{animation:BW-dp 1s ease-in infinite}.BW .hot{transform:translate(-120px,-120px)}.BW .play .hot{transform:none}.BW .play .ray{animation:BW-ray .5s ease-in-out infinite alternate}.BW .fix .m0{display:none}.BW .fix .m1,.BW .fix .hot,.BW .fix .shade{opacity:1}.BW .fix .hot{transform:none}.BW .shade{transform:translateX(-220px)}.BW .fix .shade{transform:none}
/* bóng bay */.BW .ba{transform:translate(60px,-720px)}.BW .bd{opacity:0}.BW .play .ba{animation:BW-ba 2s ease-in forwards}.BW .fix .ba{transform:none;transition:transform 1.2s ease-out}.BW .fix .bd{opacity:1}
/* bùn */.BW .play .hop{animation:BW-hop .65s ease-in-out 3}.BW .play .spl{animation:BW-ap 1.9s backwards}.BW .play .sph{opacity:1}.BW .play .sp{transform-box:fill-box;animation:BW-sp .65s ease-out 3}.BW .spl{transition:opacity 1s}.BW .fix .spl{opacity:0}.BW .fix .shw{animation:BW-shw 1.8s}
/* tháp đổ */.BW .bk{transform:translate(var(--x),var(--y)) rotate(0)}.BW .play .bk{animation:BW-fall 1.7s ease-in backwards}.BW .fix .bk{transform:translate(556px,var(--s));transition:transform .4s calc(var(--d)*4)}.BW .play .ct{animation:BW-ct 1.7s ease-in-out forwards}
/* nhột */.BW .laugh .BW-t{animation:BW-joy .5s ease-out infinite}.BW .ha{animation:BW-ray .3s infinite alternate}.BW .play .fe,.BW .laugh.fix .fe{opacity:1;animation:BW-fe .3s ease-in-out infinite alternate}
/* mèo thức */.BW .dru{transform:translateX(-260px)}.BW .play .dru{transform:none}.BW .play .boom{animation:BW-ray .25s infinite alternate}
@keyframes BW-q{to{transform:translateY(-10px) rotate(6deg)}}@keyframes BW-joy{45%{transform:translateY(-22px) scale(.98,1.03)}}@keyframes BW-dr{0%{opacity:0}25%{opacity:1}100%{transform:translateY(70px);opacity:0}}@keyframes BW-rn{to{transform:translateY(420px)}}
@keyframes BW-tw{0%{opacity:1;transform:translateX(-50px)}25%,75%{transform:translate(50px,60px)}50%{transform:translate(-50px,120px)}90%{opacity:1}100%{opacity:0}}@keyframes BW-shv{from{transform:translateX(-3px)}to{transform:translateX(3px)}}@keyframes BW-cur{from{transform:scaleX(1)}to{transform:scaleX(.86) skewX(4deg)}}
@keyframes BW-sn{to{transform:translate(260px,140px);opacity:.3}}@keyframes BW-dp{to{transform:translateY(120px)}}@keyframes BW-ray{from{opacity:.35}to{opacity:1}}@keyframes BW-ba{0%,15%{transform:none}100%{transform:translate(60px,-720px)}}
@keyframes BW-hop{45%{transform:translateY(-110px)}}@keyframes BW-ap{0%,45%{opacity:0}60%{opacity:1}}@keyframes BW-sp{0%,80%{transform:none;opacity:0}81%{opacity:1}100%{transform:translate(var(--x),-120px);opacity:0}}@keyframes BW-shw{0%{opacity:0}15%,85%{opacity:1}100%{opacity:0}}
@keyframes BW-fall{0%,38%{transform:translate(556px,var(--s))}100%{transform:translate(var(--x),var(--y)) rotate(var(--r))}}@keyframes BW-ct{0%{transform:translate(60px,260px)}42%{transform:translate(440px,150px)}100%{transform:translate(900px,330px)}}@keyframes BW-fe{from{transform:translate(-14px,6px) rotate(-8deg)}to{transform:translate(8px,-6px) rotate(8deg)}}`,
    hello: 'Ơ, có chuyện gì thế nhỉ? Con xem rồi chọn hình nói vì sao nhé.', end: [EN('Now we know why!'), 'Bean hay hỏi vì sao, giỏi quá!'],
    ask, told, label: k => Q[k].ask[1].replace('?', ''),
    lines: [TIP, ...Object.keys(Q).flatMap(k => [EN(Q[k].help[0]), EN(Q[k].done), ...Q[k].no.flatMap(j => wrong(j, k))])],
    card: k => ({ ask: ask(k), show: svg(Q[k].sym, 190), opts: [{ html: svg(artOf(Q[k].by), 150), ok: true }, { html: svg(artOf(Q[k].no[0]), 150) }], why: told(k), brief: told(k) }),
    play: async (c, k, lv) => {
      const q = Q[k], list = G.shuffle([q.by, ...G.shuffle(q.no).slice(0, lv ? 2 : 1)]);
      const box = G.el('div', 'BW'), st = G.el('div', 'BW-s ' + k, `<svg viewBox="0 0 800 664">${q.art}</svg>`), bub = G.el('div', 'BW-q', '?'), col = G.el('div', 'BW-col' + (list.length < 3 ? ' two' : ''));
      box.append(st, bub, col); c.main.appendChild(box);
      const btns = list.map((j, i) => { const b = G.el('button', 'BK-c', svg(artOf(j))); b._k = j === q.by ? k : j; b.style.animationDelay = .3 + i * .12 + 's'; col.appendChild(b); return b; });
      const first = await c.choose(k, btns, ask(k), { wrong });

      // tranh đúng bay vào bong bóng hỏi, rồi nguyên nhân diễn lại
      const b = btns.find(x => x._k === k), s = b.firstElementChild, r = s.getBoundingClientRect(), t = bub.getBoundingClientRect();
      b.style.zIndex = 9; s.animate([{ transform: 'none' }, { transform: `translate(${t.left + t.width / 2 - r.left - r.width / 2}px,${t.top + t.height / 2 - r.top - r.height / 2}px) scale(.5)` }], { duration: 480, easing: 'ease-in-out' });
      await c.nap(460); bub.innerHTML = svg(artOf(q.by)); bub.classList.add('got'); G.sfx('pop'); col.remove();
      st.classList.add('play');
      await Promise.all([c.say(told(k)), q.fx(c), c.nap(2300)]);

      // bé giúp: chạm đồ giúp thì mọi chuyện ổn
      const h = G.el('button', 'BW-h glow', svg(q.help[1])); h.setAttribute('aria-label', 'Giúp'); box.appendChild(h);
      const at = performance.now(), n = c.n = (c.n || 0) + 1, line = n > 1 ? EN(q.help[0]) : [EN(q.help[0]), TIP];
      let go, hand = null; const tap = new Promise(x => { go = () => { if (performance.now() - at > 350) x(); }; });
      h.onclick = go; h.onpointerup = e => { if (!e.isPrimary) go(); }; h.dataset.count = '1';
      c.ear.disabled = false; c.ear.classList.remove('g-locked'); c.ear.onclick = () => { c.say(line).catch(() => {}); };
      c.say(line).catch(() => {});                                   // đang đọc vẫn chạm được, khỏi chờ
      const nag = setTimeout(() => { if (!c.alive() || !h.isConnected) return; hand = G.el('div', 'BK-hand', '👆'); hand.style.cssText = 'left:960px;top:400px'; box.appendChild(hand); c.say(TIP).catch(() => {}); }, 9000);
      await c.guard(tap); clearTimeout(nag); if (hand) hand.remove(); c.ear.onclick = null; c.ear.disabled = true;
      delete h.dataset.count; h.disabled = true; G.sfx('tap'); h.remove(); st.classList.remove('play'); st.classList.add('fix');
      await Promise.all([c.say(EN(q.done)), q.fix(c), c.nap(1500)]);
      return first;
    },
  });
})();


// ===== Trò của Bean: đồ ăn, màu, cảm xúc, vị trí, chăm sóc bản thân (tiếng Anh) và nhà của con vật (tiếng Việt) =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, {
    'en.be_doan': 'Đồ ăn (tiếng Anh)', 'en.be_mau': 'Màu sắc (tiếng Anh)', 'en.be_vitri': 'Trong, trên, dưới (tiếng Anh)',
    'kn.be_camxuc': 'Nhận ra cảm xúc', 'kn.be_tuphucvu': 'Tự chăm sóc mình', 'kh.be_nha': 'Con vật sống ở đâu',
  });
  const low = s => s[0].toLowerCase() + s.slice(1);

  // ---------- cho Teddy ăn
  const F = { apple: ['an apple', 'Quả táo', 0], banana: ['a banana', 'Quả chuối', 0], milk: ['some milk', 'Sữa', 0], cake: ['some cake', 'Bánh kem', 0], egg: ['an egg', 'Quả trứng', 1], orange: ['an orange', 'Quả cam', 1], bread: ['some bread', 'Bánh mì', 1], water: ['some water', 'Nước', 2] };
  const table = `<path d="M0 640h1280v160H0z" fill="#e0a060"/><path d="M0 640h1280" stroke="${K}" stroke-width="6"/><path d="M0 690h1280M0 745h1280" stroke="#c98545" stroke-width="5"/>`;
  game({
    id: 'be_food', title: 'Cho Teddy Ăn', icon: '🍎', skill: 'en.be_doan', tile: 'apple', color: '#ffc4c4', items: Object.fromEntries(Object.keys(F).map(k => [k, { lv: F[k][2] }])),
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#fff0c9"/><path d="${Array.from({ length: 16 }, (_, i) => `M${i * 80 + 20} 0h40v640h-40z`).join('')}" fill="#ffe6ab"/>${table}</svg>`,
    hello: 'Teddy đói bụng rồi! Con nghe Teddy xin món gì rồi đưa cho Teddy nhé.', end: [EN("I'm full! Thank you!"), 'Teddy no rồi. Cảm ơn Bean!'], mood: () => 'wow',
    ask: k => [EN(`I want ${F[k][0]}, please!`)], word: k => k, label: k => `${k} (${low(F[k][1])})`, art: k => k,
    told: k => [EN('Yum, yum!'), EN(F[k][0] + '!'), F[k][1] + '!'], wrong: j => [EN(`That's ${F[j][0]}.`), F[j][1] + '.'],
    after: async (c, k, b) => {                                      // món ăn bay vào miệng Teddy
      const s = b.querySelector('svg'), a = s.getBoundingClientRect(), h = c.host.getBoundingClientRect(); c.mood('eat');
      s.style.transition = 'transform .7s ease-in'; s.style.transform = `translate(${h.left + h.width * .5 - a.left - a.width / 2}px,${h.top + h.height * .36 - a.top - a.height / 2}px) scale(.12)`;
      b.style.zIndex = 20; await c.nap(720); s.style.visibility = 'hidden'; G.sfx('pop'); c.mood('happy');
    },
  });

  // ---------- bóng bay màu
  const C = { red: ['#ff4646', 'Màu đỏ', 0], blue: ['#3f8cff', 'Màu xanh dương', 0], yellow: ['#ffd92e', 'Màu vàng', 0], green: ['#4fc24a', 'Màu xanh lá', 0], pink: ['#ff9ecb', 'Màu hồng', 1], orange: ['#ff9428', 'Màu cam', 1], purple: ['#a566e8', 'Màu tím', 1], black: ['#4a4456', 'Màu đen', 2], white: ['#ffffff', 'Màu trắng', 2], brown: ['#9a6236', 'Màu nâu', 2] };
  const balloon = c => p('M50 80q-8 8 0 16t0 14') + p('M50 4q34 0 34 38q0 26-30 38l4 8H42l4-8Q16 68 16 42Q16 4 50 4z', c) + el(34, 28, 6, 11, '#fff', 'opacity=".55" transform="rotate(20 34 28)"');
  game({
    id: 'be_colors', start: 1, title: 'Bóng Bay Màu', icon: '🎈', skill: 'en.be_mau', tile: `<g transform="translate(11 0) scale(.8)">${balloon('#ff4646')}</g>`, color: '#c4e4ff', items: Object.fromEntries(Object.keys(C).map(k => [k, { lv: C[k][2] }])),
    bg: meadow('#a9e0ff', '#c5ec9a', '#93d66b'),
    css: `.be_colors .BK-c{background:none;border:0;box-shadow:none;height:380px}.be_colors .BK-c>svg{width:280px;height:280px;animation:BC-f 2.4s ease-in-out infinite alternate}.be_colors .BK-c:nth-child(2)>svg{animation-delay:-1.100s}.be_colors .BK-c:nth-child(3)>svg{animation-delay:-1.900s}
.be_colors .BK-c.ok{background:none}.be_colors .BK-c.glow{animation:BC-g .8s ease-in-out infinite}@keyframes BC-f{from{transform:translateY(26px) rotate(-3deg)}to{transform:translateY(-26px) rotate(3deg)}}@keyframes BC-g{50%{transform:scale(1.15)}}
.be_colors .pop>svg{animation:BC-p .35s ease-out forwards!important}@keyframes BC-p{to{transform:scale(1.7);opacity:0}}`,
    hello: 'Bóng bay kìa! Con nghe tên màu rồi chạm cho bóng nổ bụp nhé.', end: [EN('Pop, pop, pop!'), 'Bean biết nhiều màu quá!'],
    ask: k => [EN(`Pop the ${k} balloon!`)], word: k => k, label: k => `${k} (${low(C[k][1])})`, art: k => balloon(C[k][0]),
    told: k => [EN(low(k) + '!'), C[k][1] + '!'], wrong: j => [EN(`That's ${j}.`), C[j][1] + '.'],
    after: async (c, k, b) => { b.classList.add('pop'); G.sfx('pop'); const r = b.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height * .4); await c.nap(350); },
  });

  // ---------- cảm xúc
  const M = { happy: ['Teddy đang vui.', 'vui', 0], sad: ['Teddy đang buồn.', 'buồn', 0], angry: ['Teddy đang giận.', 'giận', 0], sleepy: ['Teddy đang buồn ngủ.', 'buồn ngủ', 0], scared: ['Teddy đang sợ.', 'sợ', 1] };
  game({
    id: 'be_feel', title: 'Khuôn Mặt Teddy', icon: '😊', skill: 'kn.be_camxuc', tile: 'teddy_happy', color: '#e4d4ff', items: Object.fromEntries(Object.keys(M).map(k => [k, { lv: M[k][2] }])),
    bg: meadow('#e6dcff', '#cbe8a4', '#a4d97c'),
    hello: 'Teddy có nhiều khuôn mặt lắm. Con tìm đúng mặt nhé.', end: [EN('I am happy!'), 'Bean hiểu bạn giỏi quá!'],
    ask: k => [EN(`Teddy is ${k}.`), EN(`Where is ${k} Teddy?`)], word: k => k, label: k => `${k} (${M[k][1]})`, art: k => 'teddy_' + k,
    told: k => [EN(`Teddy is ${k}.`), M[k][0]], wrong: j => [EN(`This Teddy is ${j}.`), M[j][0]],
  });

  // ---------- mèo trốn: trên, dưới, trong
  const mini = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${A.cat}</g>`;
  const tab = p('M8 46h84v10H8z', '#e0a060') + p('M16 56h9v38h-9zM75 56h9v38h-9z', '#c98545');
  const boxB = p('M20 58h60v36H20z', '#e8b878'), boxF = p('M16 62h68v32H16z', '#f0c78a') + p('M42 62h16v12H42z', '#fff3df');
  const P3 = {
    on: ['on the table', 'Mèo ở trên bàn.', 0, mini(28, 2, .44) + tab], under: ['under the table', 'Mèo ở dưới bàn.', 0, tab + mini(29, 52, .42)],
    in: ['in the box', 'Mèo ở trong hộp.', 0, boxB + mini(24, 24, .52) + boxF], next: ['next to the box', 'Mèo ở bên cạnh hộp.', 1, `<g transform="translate(34 22) scale(.76)">${boxF}</g>` + mini(-2, 48, .46)],
  };
  game({
    id: 'be_hide', title: 'Mèo Trốn Đâu', icon: '🐱', skill: 'en.be_vitri', tile: P3.in[3], color: '#ffe3a0', items: Object.fromEntries(Object.keys(P3).map(k => [k, { lv: P3[k][2] }])),
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d5ecd0"/><g fill="#c2e0bc">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i % 10) * 135 + (i % 20 > 9 ? 90 : 30)}" cy="${Math.floor(i / 10) * 145 + 60}" r="16"/>`).join('')}</g><path d="M0 620h1280v180H0z" fill="#e8c79a"/><path d="M0 620h1280" stroke="${K}" stroke-width="6"/></svg>`,
    hello: 'Mèo con đang chơi trốn tìm. Con nghe rồi tìm mèo nhé.', end: [EN('I found you, cat!'), 'Bean tìm ra mèo rồi!'],
    ask: k => [EN(`The cat is ${P3[k][0]}.`), EN(`Find the cat ${P3[k][0]}!`)], word: k => P3[k][0], label: k => `${P3[k][0]} (${low(P3[k][1]).replace('.', '')})`, art: k => P3[k][3],
    told: k => [EN(`The cat is ${P3[k][0]}!`), P3[k][1]], wrong: j => [EN(`This cat is ${P3[j][0]}.`), P3[j][1]],
  });

  // ---------- Teddy cần gì
  const W = {
    soap: ['My hands are dirty.', 'Tay Teddy bẩn rồi.', 'Wash your hands!', 'Mình rửa tay bằng xà phòng.', 'sad', 0], bed: ["I'm sleepy.", 'Teddy buồn ngủ rồi.', 'Time for bed!', 'Mình lên giường đi ngủ.', 'sleepy', 0],
    water: ["I'm thirsty.", 'Teddy khát nước.', 'Drink some water!', 'Mình uống nước.', 'sad', 0], umbrella: ["It's raining.", 'Trời mưa rồi.', 'Take an umbrella!', 'Mình che dù.', 'wow', 0],
    toothbrush: ['My teeth are dirty.', 'Răng Teddy bẩn rồi.', 'Brush your teeth!', 'Mình đánh răng bằng bàn chải.', 'wow', 1], bread: ["I'm hungry.", 'Teddy đói bụng rồi.', 'Eat some bread!', 'Mình ăn bánh mì.', 'sad', 1],
  };
  const NAME = { soap: ['soap', 'Xà phòng'], bed: ['a bed', 'Cái giường'], water: ['water', 'Nước'], umbrella: ['an umbrella', 'Cái dù'], toothbrush: ['a toothbrush', 'Bàn chải đánh răng'], bread: ['bread', 'Bánh mì'] };
  game({
    id: 'be_need', title: 'Giúp Teddy Nhé', icon: '🧼', skill: 'kn.be_tuphucvu', tile: 'soap', color: '#bff0e4', items: Object.fromEntries(Object.keys(W).map(k => [k, { lv: W[k][5] }])),
    bg: meadow('#cdeffd', '#b4e6c4', '#8ad4a4'),
    hello: 'Teddy cần Bean giúp. Con xem Teddy cần gì nhé.', end: [EN('Thank you, my friend!'), 'Bean biết chăm bạn giỏi quá!'], mood: k => W[k][4],
    ask: k => [EN(W[k][0]), W[k][1]], word: k => NAME[k][0], label: k => `${W[k][0].replace(".", "")} (${low(NAME[k][1])})`, art: k => k,
    told: k => [EN(W[k][2]), W[k][3]], wrong: j => [EN(`That's ${NAME[j][0]}.`), NAME[j][1] + '.'],
  });

  // ---------- nhà của con vật (tiếng Việt)
  const H = {
    pond: ['fish', 'Cá sống ở đâu?', 'Cá sống dưới nước.', 'Đây là ao nước.'], nest: ['bird', 'Chim sống ở đâu?', 'Chim sống trong tổ trên cây.', 'Đây là tổ chim.'],
    hive: ['bee', 'Ong sống ở đâu?', 'Ong sống trong tổ ong.', 'Đây là tổ ong.'], kennel: ['dog', 'Chó con ngủ ở đâu?', 'Chó con ngủ trong nhà của chó.', 'Đây là nhà của chó.'],
  };
  game({
    id: 'be_home', title: 'Đưa Bạn Về Nhà', icon: '🏡', skill: 'kh.be_nha', tile: 'nest', color: '#cdeeb0', items: { pond: { lv: 0 }, nest: { lv: 0 }, hive: { lv: 0 }, kennel: { lv: 0 } },
    bg: meadow('#c4ecff', '#a7e58a', '#7ccf62'),
    css: '.be_home .BK-scene svg{transition:transform .8s ease-in-out;animation:BK-breathe 1.600s infinite}',
    hello: 'Các bạn thú muốn về nhà. Con chỉ đường giúp các bạn nhé.', end: 'Các bạn về nhà hết rồi. Cảm ơn Bean!',
    scene: k => svg(H[k][0], 190), ask: k => [H[k][1]], showCard: k => svg(H[k][0], 200),
    word: k => H[k][0], label: k => H[k][2].replace('.', ''), art: k => k,
    told: k => [H[k][2], EN(`Bye bye, ${H[k][0]}!`)], wrong: j => [H[j][3]],
    after: async (c, k, b) => { const s = c.main.querySelector('.BK-scene svg'), a = s.getBoundingClientRect(), r = b.getBoundingClientRect(); s.style.animation = 'none'; s.style.position = 'relative'; s.style.zIndex = 9; s.parentNode.style.zIndex = 9; s.style.transform = `translate(${r.left + r.width / 2 - a.left - a.width / 2}px,${r.top + r.height * .55 - a.top - a.height / 2}px) scale(.5)`; await c.nap(850); G.sfx('pop'); },
  });
})();


// ===== Trò của Bean: tô chữ số to bằng ngón tay, xong thì đúng số đó con vật nhảy ra cho bé đếm, rồi tìm chữ số vừa viết =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK, N = '';
  Object.assign(G.learn.SKILLS, { 'so.be_vietso': 'Viết và nhận ra chữ số' });
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const COL = ['', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#ff6fa8', '#1fb6a6', '#e0533d', '#5a6ff0'];
  // mức, các nét theo thứ tự viết (khung 100x140), con vật nhảy ra, tên con vật
  const D = {
    1: [0, ['M28 42L56 14V126'], 'dog', 'dog'],
    2: [0, ['M22 42C22 4 80 4 80 42C80 72 42 92 20 124H84'], 'cat', 'cats'],
    3: [0, ['M22 30C34 4 78 8 78 38C78 58 62 66 46 66C66 66 84 78 84 98C84 134 34 136 18 108'], 'duck', 'ducks'],
    4: [1, ['M56 12L14 90H90', 'M66 56V128'], 'pig', 'pigs'],
    5: [1, ['M30 16L26 66C44 50 84 56 84 92C84 132 34 134 16 110', 'M30 16H80'], 'frog', 'frogs'],
    6: [2, ['M74 14C38 28 18 62 18 94C18 138 82 138 82 96C82 58 32 58 20 90'], 'lion', 'lions'],
    7: [2, ['M18 16H82L42 126'], 'rabbit', 'rabbits'],
    8: [2, ['M78 36C74 4 24 4 24 38C24 68 82 64 82 100C82 136 18 136 18 100C18 66 76 66 78 36'], 'bird', 'birds'],
    9: [2, ['M80 44C78 4 20 4 20 46C20 88 78 86 80 44C84 88 70 116 44 128'], 'bee', 'bees'],
  };
  // cặp chữ số gần giống nhau thì không đứng cạnh nhau trong câu hỏi
  const TWIN = ['17', '25', '35', '38', '56', '68', '69', '89', '59', '39'], twin = (a, b) => TWIN.includes([a, b].sort().join(''));
  const dig = (n, h, col = '#3f8cff', extra = '') => { const L = (w, c) => D[n][1].map(d => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join(''); return `<svg viewBox="-8 -4 116 148" style="width:${Math.round(h * 116 / 148)}px;height:${h}px;display:block;overflow:visible;${extra}">${L(27, K)}${L(18, col)}</svg>`; };
  const herd = n => { const m = n > 4 ? Math.ceil(n / 2) : n, z = Math.min(100, 330 / m); return `<svg viewBox="0 0 340 ${n > 4 ? 2 * z : z}" style="width:340px;height:${n > 4 ? 2 * z : z}px;display:block;overflow:visible">${Array.from({ length: n }, (_, i) => `<g transform="translate(${170 - (i < m ? m : n - m) * z / 2 + (i % m) * z + 3} ${i < m ? 0 : z}) scale(${(z - 6) / 100})">${A[D[n][2]]}</g>`).join('')}</svg>`; };
  const WHICH = n => EN(+n === 1 ? 'Which one is number one?' : `Which one is ${NUM[n]}?`), cap = s => s[0].toUpperCase() + s.slice(1);
  const crayon = c => p('M4 96L10 72L28 90z', '#ffe2bd') + p('M4 96L6.500 86L14 93.500z', c) + p('M10 72L66 16L84 34L28 90z', c) + p('M66 16l8-8q4-4 8 0l10 10q4 4 0 8l-8 8z', c) + p('M20 62L38 80M57 25L75 43', 'none');
  const FLAG = p('M22 96V8', 'none', S.replace('"3"', '"7"')) + p('M24 10Q46 2 58 12T92 14L80 32L92 50Q72 58 58 48T24 46z', '#ff5a5a') + el(22, 96, 9, 5, '#8a5a34');
  // bảng viết: chữ số phóng 4 lần, góc trái trên của khung chữ ở (OX, OY)
  const Z = 4, OX = 50, OY = 54, STEP = 8, AHEAD = 170, NEAR = 130, TAP = 100;

  game({
    id: 'be_write', zone: 'math', title: 'Viết Số Cùng Teddy', icon: '✏️', skill: 'so.be_vietso', color: '#ffe4a8', rounds: 3,
    items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][0] }])),
    tile: `<g transform="translate(-2 6) scale(.62)">${[[27, K], [18, '#4fc24a']].map(([w, c]) => `<path d="${D[3][1][0]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g><g transform="translate(44 26) scale(.56)">${crayon('#ff9428')}</g>`,
    bg: meadow('#ffeec2', '#bfe79a', '#92d272'),
    css: `.BWR{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;flex:none}
.BWR-b{position:absolute;left:10px;top:4px;width:500px;height:660px;border-radius:44px;background:#fffdf5;border:7px solid #c98a4b;box-shadow:0 0 0 4px ${K},0 12px 0 4px ${K};touch-action:none;transition:transform .5s cubic-bezier(.5,-.2,.7,1),opacity .5s}
.BWR-b>svg{position:absolute;left:-7px;top:-7px;width:500px;height:660px;overflow:visible;pointer-events:none}
.BWR-b.yay .ink{animation:BWR-yay .8s}.BWR .ink{transform-origin:250px 330px}.BWR-b.out{transform:translateX(-900px) rotate(-8deg);opacity:0}
.BWR-n{position:absolute;left:-7px;top:-7px;width:130px;height:130px;margin:-65px 0 0 -65px;padding:0;background:none;pointer-events:none;display:flex;align-items:center;justify-content:center;z-index:3}.BWR-n i{display:block;width:62px;height:62px;border-radius:50%;background:#3fd04a;border:6px solid #fff;box-shadow:0 0 0 5px ${K};animation:BWR-call .8s ease-in-out infinite}
.BWR-n.end i{background:#ffd23f}
.BWR-p,.BWR-h,.BWR-f{position:absolute;left:-7px;top:-7px;pointer-events:none}.BWR-p{width:120px;height:120px;margin:-116px 0 0 -5px;z-index:5;filter:drop-shadow(0 5px 0 rgba(43,33,64,.25))}
.BWR-f{width:78px;height:78px;margin:-75px 0 0 -17px;z-index:4;transition:opacity .2s}
.BWR-h{font-size:104px;line-height:1;margin:-6px 0 0 -48px;z-index:8;filter:drop-shadow(0 4px 0 rgba(43,33,64,.3))}
.BWR-a{position:absolute;left:0;top:0;transition:transform .55s cubic-bezier(.3,1.2,.6,1)}.BWR-a>div{animation:BWR-hop .5s ease-out}.BWR-a svg{width:100%;height:100%}.BWR-a.joy>div{animation:BK-hop .5s ease-out infinite}.BWR-a.in{transition:transform .32s ease-out}
.BWR-a b{position:absolute;right:-8px;top:-14px;width:54px;height:54px;border-radius:50%;background:#ffd23f;border:4px solid ${K};display:flex;align-items:center;justify-content:center;font-size:38px;line-height:1;padding-top:5px;box-sizing:border-box}
.BWR-q{position:absolute;left:0;right:0;top:262px;gap:40px}.BWR-q .BK-c{width:250px;height:270px}.BWR-q .BK-c>svg{width:auto;height:auto}
@keyframes BWR-call{50%{transform:scale(1.3)}}@keyframes BWR-hop{35%{transform:translateY(-46px)}70%{transform:scale(1.12,.86)}}@keyframes BWR-yay{25%{transform:scale(1.08) rotate(-5deg)}60%{transform:scale(1.08) rotate(5deg)}}`,
    hello: 'Con đặt ngón tay vào chấm xanh, rồi tô theo số nhé.', end: [EN('You can write numbers!'), 'Bean viết số đẹp quá!'],
    ask: k => [EN(`Let's write ${NUM[k]}!`)], askCard: k => [WHICH(k)], told: k => [EN(`${cap(NUM[k])} ${D[k][3]}!`), `Số ${VN[k]}.`], wrong: j => [EN(`That's ${NUM[j]}.`)], label: k => `Số ${k}`,
    lines: Object.keys(D).map(k => EN(NUM[k] + '!')),
    card: k => { const o = G.shuffle(Object.keys(D).filter(j => j !== k && !twin(j, k)))[0], why = [EN(`${cap(NUM[k])} ${D[k][3]}!`), `Số ${VN[k]}.`]; return { ask: [WHICH(k)], show: herd(+k), opts: [{ html: dig(k, 150), ok: true }, { html: dig(o, 150) }], why, brief: why }; },
    play: async (c, k, lv) => {
      const n = +k, col = COL[n], cue = [EN(`Let's write ${NUM[n]}!`)], all = D[n][1], W = 88 / Z;
      const lines = (w, s) => all.map(d => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
      const box = G.el('div', 'BWR', `<div class="BWR-b"><svg viewBox="0 0 500 660"><g class="ink"><g transform="translate(${OX} ${OY}) scale(${Z})">${lines(W + 3, K)}${lines(W, '#efe6d2')}${all.map(d => `<path class="done" d="${d}" fill="none" stroke="${col}" stroke-width="${W - 1}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9999" visibility="hidden"/>`).join('')}</g></g><g class="dots"></g></svg></div>`);
      c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      const board = box.firstChild, dots = board.querySelector('.dots'), mk = (cls, h) => { const e = G.el('div', cls, h); board.appendChild(e); return e; };
      const flag = mk('BWR-f', svg(FLAG, 78)), btn = G.el('button', 'BWR-n', '<i></i>'); board.appendChild(btn); btn.setAttribute('aria-label', 'Chấm tiếp theo');
      const pen = mk('BWR-p', svg(crayon(col), 120)), hand = mk('BWR-h', '👆'); hand.hidden = true;
      // từng nét: điểm lấy mẫu và các chấm để chạm
      const strokes = [...board.querySelectorAll('.done')].map(path => {
        const raw = path.getTotalLength(), len = raw * Z, m = Math.ceil(len / STEP), pts = Array.from({ length: m + 1 }, (_, i) => { const q = path.getPointAtLength(i / m * raw); return [q.x * Z + OX, q.y * Z + OY]; });
        const gaps = Math.max(2, Math.round(len / 175)); return { path, len, m, pts, stops: Array.from({ length: gaps + 1 }, (_, i) => i / gaps * len) };
      });
      let si = 0, st = strokes[0], goal = -1, pos = 0, next = 0, over = false, quiet = performance.now(), nags = 0, demo = 0, tune = 0, finish; const wrote = new Promise(r => { finish = r; });
      const at = s => { const a = Math.max(0, Math.min(st.len, s)) / st.len * st.m, i = Math.min(st.m - 1, Math.floor(a)), f = a - i, u = st.pts[i], v = st.pts[i + 1]; return [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f]; };
      const put = (e, q) => { e.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; };
      const speak = () => { c.say(cue).catch(() => {}); };
      const mark = () => {
        const on = !over && next < st.stops.length; btn.hidden = !on; btn.style.display = on ? '' : 'none'; if (on) { btn.dataset.count = 1; btn.classList.toggle('end', next === st.stops.length - 1); const q = at(st.stops[next]); btn.style.left = q[0] - 7 + 'px'; btn.style.top = q[1] - 7 + 'px'; } else delete btn.dataset.count;
        dots.innerHTML = st.stops.map((s, i) => { const q = at(s); return i > next ? `<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="#fff" stroke="${K}" stroke-width="4"/>` : ''; }).join('');
        flag.style.opacity = on ? 1 : 0; put(flag, at(st.len));
      };
      const calm = () => { quiet = performance.now(); demo = 0; hand.hidden = true; };
      const forward = s => {
        if (over || s <= goal) return;
        goal = s > st.len - 46 ? st.len : s; calm(); let hit = false;
        while (next < st.stops.length && st.stops[next] <= goal + 10) { note([523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319][Math.min(tune++, 9)], .28, 'triangle', .2); next++; hit = true; }
        if (hit) mark();
      };
      const near = q => next < st.stops.length && Math.hypot(at(st.stops[next])[0] - q[0], at(st.stops[next])[1] - q[1]) < TAP;
      // ngón tay lệch vẫn dính vào nét: tìm điểm gần nhất trên đoạn ngay phía trước
      const touch = (x, y) => {
        if (over) return; let best = NEAR, s = -1;
        for (let i = Math.max(0, Math.floor((goal - 50) / st.len * st.m)); i <= st.m && i / st.m * st.len <= goal + AHEAD; i++) { const e = Math.hypot(st.pts[i][0] - x, st.pts[i][1] - y); if (e < best) { best = e; s = i / st.m * st.len; } }
        if (s > goal) forward(s);
      };
      const last = new Map(), xy = e => { const r = board.getBoundingClientRect(), z = r.width / 500; return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; };
      board.onpointerdown = e => { const q = xy(e); try { board.setPointerCapture(e.pointerId); } catch (x) { /* máy cũ */ } last.set(e.pointerId, q); if (near(q)) forward(st.stops[next]); };
      board.onpointermove = e => {
        const o = last.get(e.pointerId); if (!o) return; if (e.pointerType === 'mouse' && !e.buttons) { last.delete(e.pointerId); return; }
        const q = xy(e), m = Math.max(1, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 24)); if (m === 1 && Math.hypot(q[0] - o[0], q[1] - o[1]) < 3) return;
        for (let i = 1; i <= m; i++) touch(o[0] + (q[0] - o[0]) * i / m, o[1] + (q[1] - o[1]) * i / m);
        last.set(e.pointerId, q);
      };
      board.onpointerup = board.onpointercancel = e => { last.delete(e.pointerId); };
      board.oncontextmenu = e => e.preventDefault();
      btn.onclick = () => { if (!over && next < st.stops.length) forward(st.stops[next]); };

      let was = performance.now();
      const tick = now => {
        if (!box.isConnected || !c.alive() || over) return;
        const dt = Math.min(.05, Math.max(0, now - was) / 1000); if (now - was > 1500) { quiet = now; demo = 0; hand.hidden = true; } was = now;
        const far = Math.max(0, goal) - pos; if (far > .5) pos = Math.min(goal, pos + Math.max(320, Math.min(1700, far * 9)) * dt); else pos = Math.max(0, goal);
        put(pen, at(pos)); if (goal >= 0) { st.path.setAttribute('visibility', 'visible'); st.path.setAttribute('stroke-dasharray', `${Math.max(.1, pos / Z)} 9999`); }
        if (goal === st.len && pos >= st.len - .5) {
          if (si === strokes.length - 1) { over = true; hand.hidden = true; mark(); finish(); return; }
          st = strokes[++si]; goal = -1; pos = 0; next = 0; mark(); quiet = now - 6200;              // nét thứ hai: chờ một chút rồi chỉ mẫu
        }
        if (!demo && now - quiet > 7500) { demo = now; if (goal >= 0 || !si) { if (nags++ < 3 && nags > 1) speak(); } }
        if (demo) {                                                                                 // bàn tay mẫu chạy hết phần còn lại của nét
          const from = Math.max(0, goal), T = 700 + (st.len - from) * 1.5, t = (now - demo - 350) / T; if (t > 1.2) { demo = 0; quiet = now; hand.hidden = true; } else { hand.hidden = false; put(hand, at(from + (st.len - from) * Math.max(0, Math.min(1, t)))); }
        }
        requestAnimationFrame(tick);
      };
      c.lock([c.ear], false); c.ear.onclick = () => { if (over) return; speak(); demo = performance.now(); }; c.ear.onpointerup = e => { if (!e.isPrimary && !c.ear.disabled && c.ear.onclick) c.ear.onclick(); };
      mark(); nags = 1; demo = performance.now(); tick(was); speak();
      await c.guard(wrote);
      c.ear.onclick = null; c.lock([c.ear], true); pen.style.display = 'none'; board.classList.add('yay'); G.sfx('star'); noise(.3, 3000, .08); c.mood('wow'); await c.nap(650);

      // đúng n con vật nhảy từ bảng ra, vừa ra vừa đếm
      const m = n === 4 ? 2 : 3, rows = Math.ceil(n / m), size = n < 4 ? 158 : 150;
      const pals = Array.from({ length: n }, (_, i) => { const e = G.el('div', 'BWR-a in', `<div>${svg(D[n][2], 0)}</div>`); e.style.cssText = `width:${size}px;height:${size}px;transform:translate(250px,240px) scale(.2);opacity:0`; box.appendChild(e); return e; });
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / m), inRow = Math.min(m, n - r * m); pals[i].getBoundingClientRect(); pals[i].style.opacity = 1;
        pals[i].style.transform = `translate(${762 - (inRow * (size + 6)) / 2 + (i % m) * (size + 6)}px,${300 - rows * (size + 14) / 2 + r * (size + 14)}px)`; pals[i].firstChild.insertAdjacentHTML('beforeend', `<b>${i + 1}</b>`);
        note(440 + i * 60, .2, 'sine', .22, 700 + i * 70); await c.say(EN(NUM[i + 1] + '!'));
      }
      await c.say(EN(`${cap(NUM[n])} ${D[n][3]}!`)); await c.nap(250);

      // bảng đi chỗ khác, đàn thú đứng một hàng; bé tìm chữ số vừa viết
      board.classList.add('out'); c.mood('happy'); const z = Math.min(170, 960 / n - 8);
      pals.forEach((e, i) => { const b = e.querySelector('b'); if (b) b.remove(); e.classList.remove('in'); e.style.transform = `translate(${500 - n * (z + 8) / 2 + i * (z + 8) + (z - size) / 2}px,${116 - size / 2}px) scale(${z / size})`; });
      const pool = Object.keys(D).filter(j => j !== k && !twin(j, k) && D[j][0] <= lv), row = G.el('div', 'BK-row BWR-q');
      const list = G.shuffle(pool).slice(0, lv === 2 ? 2 : 1); box.appendChild(row);
      const btns = G.shuffle([k, ...list]).map((j, i) => { const b = G.el('button', 'BK-c', dig(j, 200)); b._k = j; b.setAttribute('aria-label', 'Số ' + j); b.style.animationDelay = .2 + i * .12 + 's'; row.appendChild(b); return b; });
      c.lock(btns, true); await c.nap(450);
      const first = await c.choose(k, btns, [WHICH(n)]);
      pals.forEach((e, i) => { e.classList.add('joy'); e.firstChild.style.animationDelay = i * -.13 + 's'; });
      await c.say(`Số ${VN[n]}.`); await c.nap(400);
      return first;
    },
  });
})();
