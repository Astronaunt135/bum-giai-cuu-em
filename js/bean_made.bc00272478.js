// ===== Trò của Bean: đồ vật làm bằng gì (gỗ, giấy, kim loại, thủy tinh, len, nhựa). Teddy gõ thử cho nghe tiếng =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_vatlieu': 'Vật liệu quanh mình' });
  const ln = (d, c, w = 2) => p(d, 'none', S.replace(K, c).replace('"3"', `"${w}"`));
  const W1 = '#d9984f', W2 = '#e8b06a', GR = '#a3672c';                // gỗ và vân gỗ
  const M1 = '#b9c4d2', M2 = '#8d9bb0';                               // kim loại
  const GL = '#d3f1fb', GLS = S.replace(K, '#3f86a8');                // thủy tinh: viền xanh, nhìn xuyên qua
  const glass = (d, o = .55) => p(d, GL, GLS + ` fill-opacity="${o}"`);
  const rib = (x0, x1, y, h, n) => ln(Array.from({ length: n }, (_, i) => `M${(x0 + (x1 - x0) * (i + .5) / n).toFixed(1)} ${y}v${h}`).join(''), '#a92f4c', 2);
  const knit = (pts, c) => ln(pts.map(([x, y]) => `M${x - 4} ${y - 3}l4 5l4-5`).join(''), c, 2.2);   // mũi đan chữ V
  const grid = (x0, x1, y0, y1, dx = 11, dy = 9) => { const o = []; for (let y = y0; y <= y1; y += dy) for (let x = x0; x <= x1; x += dx) o.push([x, y]); return o; };
  const drop = (x, y, r = 1) => p(`M${x} ${y - 8 * r}q${7 * r} ${8 * r} 0 ${13 * r}q${-7 * r} ${-5 * r} 0 ${-13 * r}z`, '#6cc8f7', S.replace('"3"', '"1.8"'));
  const brick = (x, y, c, d) => p(`M${x + 5} ${y - 7}h12v8h-12zM${x + 25} ${y - 7}h12v8h-12z`, d) + p(`M${x} ${y}h42v25h-42z`, c) + ln(`M${x + 6} ${y + 6}h16`, '#fff', 4);

  Object.assign(A, {
    // ---- vật liệu
    bmd_wood: p('M24 22H78q16 4 16 28t-16 28H24z', '#96602f') + ln('M44 30h34M48 42h40M46 56h28M80 58h8M44 69h36', '#68401c', 3) + el(24, 50, 18, 28, W2) + [[13, 21], [8.5, 14], [4, 7]].map(a => el(24, 50, a[0], a[1], 'none', S.replace(K, GR).replace('"3"', '"2.4"'))).join('') + p('M64 23q0-16 18-17q3 14-12 17z', '#6cc94f'),
    bmd_paper: [0, 1, 2, 3, 4].map(i => p(`M${10 + (i % 2) * 3} ${74 - i * 9}l22-24h56l-20 24z`, '#fff')).join('') + p('M13 38L35 12H70L86 16L70 38z', '#fff') + p('M70 38q-2-10 2-14l14-8q-2 14-16 22z', '#dfe6f0') + ln('M36 21h26M31 28h28', '#8fb4dd', 2.4),
    bmd_metal: p('M8 78L17 56H49L58 78zM44 78L53 56H85L94 78z', M1) + p('M26 50L35 28H67L76 50z', '#cfd8e3') + p('M8 78h50v8H8zM44 78h50v8H44zM26 50h50v8H26z', M2) + ln('M39 33l-4 11M46 33l-4 11M22 62l-4 10M58 62l-4 10', '#fff', 4) + p('M80 12l3 9l9 3l-9 3l-3 9l-3-9l-9-3l9-3z', '#fff'),
    bmd_glass: p('M50 90V52', 'none', S.replace('"3"', '"5"').replace(K, '#4b9f3a')) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="35" rx="8" ry="11" fill="#ff8fb0" ${S} transform="rotate(${a} 50 48)"/>`).join('') + el(50, 48, 7, 7, '#ffd23f') + glass('M14 8H86V92H14z', .5) + ln('M24 40L44 18M24 54L36 41M60 82L78 62', '#fff', 6),
    bmd_wool: p('M78 10L34 66', 'none', S.replace('"3"', '"7"')) + p('M22 10L66 66', 'none', S.replace('"3"', '"7"')) + ln('M78 10L34 66M22 10L66 66', '#ffd23f', 3) + el(78, 10, 5, 5, '#ffd23f') + el(22, 10, 5, 5, '#ffd23f') + el(50, 56, 34, 33, '#ff6f8f') + ln('M22 42q28-22 56 2M17 54q32-22 66 4M20 68q30-20 60 4M34 28q-18 28 0 56M48 24q-20 32 2 64M64 26q-20 32 2 60', '#c93d62', 2.6) + p('M66 85q18 10 30-2', 'none', S.replace('"3"', '"7"')) + ln('M66 85q18 10 30-2', '#ff6f8f', 3.4),
    bmd_plastic: p('M8 30Q28 16 50 28T92 26V78Q70 90 50 78T8 82z', '#ffd23f') + p('M8 56Q28 44 50 54T92 52V78Q70 90 50 78T8 82z', '#ffbf1f', '') + p('M8 30Q28 16 50 28T92 26V78Q70 90 50 78T8 82z') + ln('M16 36q12-7 24-4', '#fff', 5) + drop(28, 54, 1.3) + drop(52, 44, 1.1) + drop(74, 58, 1.4) + drop(46, 70, .9) + drop(80, 14, .9) + drop(60, 12, .9),
    // ---- đồ gỗ
    bmd_chair: p('M24 60L20 94h9L33 60zM76 60L80 94h-9L67 60z', W1) + p('M24 6h9v48h-9zM67 6h9v48h-9z', W1) + p('M30 10h40v13H30zM30 30h40v10H30z', W2) + p('M18 52h64l6 13H12z', W2) + ln('M36 16q10-4 18 0t12 0M36 35h22M24 58q14-5 26 0t26 0M28 12v34M72 14v32M26 70l-2 18M74 70l2 18', GR),
    bmd_crate: p('M10 18h80v70H10z', W1) + p('M10 18h80v16H10zM10 72h80v16H10z', W2) + p('M10 34h80v19H10zM10 53h80v19H10z', W1) + p('M14 34h13L86 72H73z', W2) + p('M10 18h13v70H10zM77 18h13v70H77z', W2) + ln('M30 25q12-4 22 0t18 0M32 81h22M60 80h12M50 42h20M30 63h16M16 28v18M84 40v26M17 58v20M34 43L70 66', GR) + [[16.5, 23], [83.500, 23], [16.5, 83], [83.5, 83]].map(a => el(a[0], a[1], 2, 2, K, '')).join(''),
    bmd_table: p('M16 42h11v50H16zM73 42h11v50H73z', W1) + p('M22 44h56v12H22z', W1) + p('M4 28h92v16H4z', W2) + ln('M12 35q14-5 28 0t28 0t20 0M14 40h20M60 40h22M21 60v24M79 60v24M34 50h30', GR),
    // ---- đồ giấy
    bmd_plane: p('M4 46L96 12L42 62z', '#fff') + p('M42 62L96 12L70 82z', '#eef3fa') + p('M42 62L40 90L54 69L96 12z', '#c5d3e4') + ln('M18 46L70 26M28 52L72 30M62 62l14-28', '#8fb4dd', 2.2),
    bmd_boat: p('M50 10L78 58H22z', '#fff') + p('M50 10L62 58H22z', '#eef3fa') + p('M4 48L32 58H68L96 48L78 86H22z', '#fff') + p('M4 48L50 62L22 86zM96 48L50 62L78 86z', '#dde7f3') + ln('M50 62v24M44 30l-8 16M50 28v20', '#8fb4dd', 2.2),
    bmd_book: p('M4 24Q28 14 50 26Q72 14 96 24V84Q72 74 50 86Q28 74 4 84z', '#ff5a5a') + p('M9 18Q30 10 50 22V80Q30 68 9 76z', '#fff') + p('M91 18Q70 10 50 22V80Q70 68 91 76z', '#fff') + ln('M58 36q12-7 25-5M58 46q12-7 25-5M58 56q12-7 25-5M58 66q12-7 25-5M17 62q12-3 25 3', '#8fb4dd', 2.6) + el(29, 40, 10, 10, '#ffd23f') + p('M80 14.500l11 3.500v12z', '#c5d3e4'),
    // ---- đồ kim loại
    bmd_spoon: p('M45 48h10l5 40q0 8-10 8t-10-8z', M1) + el(50, 28, 20, 25, '#cfd8e3') + el(50, 30, 13, 18, M2, '') + ln('M40 24q2-9 9-11M50 56l0 26', '#fff', 4.5),
    bmd_key: p('M42 42l10-10L92 72v14H78V77H69V68H60V60z', M1) + p('M34 8a26 26 0 1 0 .1 0zM30 20a10 10 0 1 1-.1 0z', M1, S + ' fill-rule="evenodd"') + ln('M16 26q4-10 14-11M57 43l26 26', '#fff', 4.5),
    bmd_pot: p('M4 48h16v10H4zM80 48h16v10H80z', M2) + p('M16 42h68v36q0 12-12 12H28q-12 0-12-12z', M1) + p('M66 44h16v34q0 10-10 10h-6z', M2, '') + p('M16 42h68v36q0 12-12 12H28q-12 0-12-12z') + p('M12 34h76v9H12z', '#dde4ec') + p('M18 34q4-18 32-18t32 18z', M1) + el(50, 12, 7, 6, M2) + ln('M27 50v26M35 50v14M32 27q6-5 14-5', '#fff', 5),
    // ---- đồ thủy tinh
    bmd_cup: glass('M20 8H80L71 88q-1 5-6 5H35q-5 0-6-5z') + p('M27 80H73l-2 8q-1 5-6 5H35q-5 0-6-5z', '#8fd3ec', GLS) + el(50, 9, 30, 5, '#f2fcff', GLS) + ln('M31 24l5 44M41 24l2 18', '#fff', 6),
    bmd_bowl: p('M14 44Q8 90 34 92H66Q92 90 86 44Q50 52 14 44z', '#8fdcf7', '') + `<g transform="translate(29 47) scale(.42)">${A.fish}</g>` + glass('M26 12H74L76 20Q104 58 82 84Q76 92 66 92H34Q24 92 18 84Q-4 58 24 20z', .3) + el(50, 13, 25, 5, '#f2fcff', GLS) + ln('M20 40q-8 18 0 32M29 28l-4 6', '#fff', 6) + el(74, 58, 3, 3, '#fff', GLS) + el(70, 48, 2.2, 2.2, '#fff', GLS),
    bmd_bottle: glass('M41 8H59V32Q74 40 74 54V86q0 7-7 7H33q-7 0-7-7V54Q26 40 41 32z') + p('M38 5h24v9H38z', '#f2fcff', GLS) + p('M27 80h46v6q0 6-6 6H33q-6 0-6-6z', '#8fd3ec', GLS) + ln('M36 52v24M45 48v12M47 19v12', '#fff', 6) + p('M84 16l3 8l8 3l-8 3l-3 8l-3-8l-8-3l8-3z', '#fff', GLS),
    // ---- đồ len
    bmd_hat: el(50, 15, 13, 12, '#fff') + ln('M42 11l5 3M54 8l-2 6M45 20l6-2M58 17l-5 1', '#c4cbe0', 2.4) + p('M14 70Q14 24 50 24T86 70z', '#ff6f8f') + knit(grid(28, 72, 48, 60).concat(grid(39, 61, 37, 37)), '#fff') + p('M8 66h84q4 0 4 5v13q0 6-6 6H10q-6 0-6-6V71q0-5 4-5z', '#ff97ad') + rib(8, 92, 70, 16, 10),
    bmd_jumper: p('M34 14Q50 24 66 14L84 22L98 66L82 71L76 50V90H24V50L18 71L2 66L16 22z', '#5bb8f5') + p('M34 14Q50 24 66 14L70 20Q50 34 30 20z', '#ffd23f') + p('M24 82H76v10H24zM2 66l16 5l2-8l-15-5zM98 66l-16 5l-2-8l15-5z', '#ffd23f') + knit(grid(34, 67, 40, 74, 11, 10), '#fff') + ln('M30 84v6M38 84v6M46 84v6M54 84v6M62 84v6M70 84v6', '#b98a12'),
    bmd_mitten: p('M26 72V34Q26 8 50 8T74 34V42Q84 30 92 38Q96 46 84 60L74 72z', '#6cc96a') + knit(grid(37, 64, 28, 62, 13, 10), '#fff') + p('M22 70h56v20H22z', '#a4e39c') + ln('M30 74v12M38 74v12M46 74v12M54 74v12M62 74v12M70 74v12', '#3f8f45', 2.4),
    // ---- đồ nhựa
    bmd_bucket: p('M62 40L82 4', 'none', S.replace('"3"', '"11"')) + ln('M62 40L82 4', '#3f8cff', 6) + p('M14 36H78L70 86q-1 6-7 6H29q-6 0-7-6z', '#ff5a5a') + p('M10 30h72v11H10z', '#ff8a7a') + p('M14 36Q46-14 78 36', 'none', S.replace('"3"', '"8"')) + ln('M14 36Q46-14 78 36', '#ffd23f', 4) + ln('M25 48l4 32', '#fff', 6) + p('M48 50l4 9l10 1l-8 7l3 10l-9-6l-9 6l3-10l-8-7l10-1z', '#ffd23f') + drop(88, 60, 1.1) + drop(90, 82, .9),
    bmd_bricks: brick(6, 62, '#ff5a5a', '#d93c3c') + brick(52, 62, '#3f8cff', '#2a6fd6') + brick(28, 30, '#ffd23f', '#e6b41c'),
  });
  const PAW = p('M90 62L52 40Q40 22 22 30Q6 40 14 58Q24 74 44 68L74 88Q92 96 98 80Q100 68 90 62z', '#c98a52') + el(24, 48, 9, 11, '#ffcfa0', '') + p('M13 40l6 2M17 32l5 5M27 28l2 6', 'none', S.replace('"3"', '"2.2"'));

  // tiếng của từng vật liệu, cộng lại luôn dưới 0.35
  const SND = {
    wood: i => { note(i % 2 ? 330 : 390, .1, 'triangle', .26, 190); noise(.04, 900, .08); }, paper: () => { noise(.3, 4200, .24); },
    metal: () => { note(1320, .9, 'sine', .15); note(2230, .7, 'sine', .08); note(3410, .4, 'sine', .04); }, glass: i => { note(i % 2 ? 2350 : 2093, .7, 'sine', .2); note(4300, .3, 'sine', .05); },
    wool: () => { noise(.22, 320, .28); }, plastic: i => { note(i % 2 ? 210 : 240, .14, 'square', .07, 130); noise(.05, 1500, .1); },
  };
  // vật liệu: tiếng Việt, mức, lời giảng, đồ vật
  const M = {
    wood: ['gỗ', 0, 'Làm bằng gỗ, gõ kêu cốc cốc!', ['chair', 'crate', 'table']], paper: ['giấy', 0, 'Làm bằng giấy, kêu sột soạt!', ['plane', 'book', 'boat']],
    metal: ['kim loại', 0, 'Làm bằng kim loại, gõ kêu keng keng!', ['spoon', 'pot', 'key']], glass: ['thủy tinh', 0, 'Làm bằng thủy tinh, nhìn xuyên qua được!', ['cup', 'bowl', 'bottle']],
    wool: ['len', 1, 'Làm bằng len, mềm và ấm!', ['hat', 'jumper', 'mitten']], plastic: ['nhựa', 2, 'Làm bằng nhựa, nước không thấm qua!', ['bucket', 'bricks']],
  };
  const turn = {};                                                    // lần lượt đổi đồ vật để không lặp mãi một hình
  game({
    id: 'be_made', title: 'Làm Bằng Gì Nhỉ', icon: '🪵', zone: 'world', skill: 'kh.be_vatlieu', tile: 'bmd_wood', color: '#f3d9b1', items: Object.fromEntries(Object.keys(M).map(k => [k, { lv: M[k][1] }])),
    bg: meadow('#ffeccb', '#c9e39a', '#9ad274'),
    css: `.be_made .BK-main{gap:20px}.be_made .BK-scene{background:#fffaf0;border:6px dashed ${GR};border-radius:40px;padding:12px 44px;animation:BK-in .5s}
.be_made .BMD-t>svg{animation:BMD-j .5s}.BMD-p{position:absolute;right:-84px;bottom:-34px;width:170px;height:170px;z-index:6;pointer-events:none;transform-origin:100% 90%;animation:BMD-k .5s ease-in infinite}.be_made .BK-c{position:relative}
@keyframes BMD-k{0%,100%{transform:translate(34px,26px) rotate(16deg)}50%{transform:none}}@keyframes BMD-j{25%{transform:rotate(-6deg) scale(1.05)}60%{transform:rotate(5deg)}}
.be_made .BMD-t .BMD-w{position:absolute;inset:14px;border-radius:34px;border:8px solid #ffd23f;animation:BMD-w .5s ease-out forwards;pointer-events:none}@keyframes BMD-w{to{transform:scale(1.25);opacity:0}}`,
    hello: 'Đồ vật quanh mình làm bằng gì nhỉ? Con tìm giúp Teddy nhé.', end: [EN('Knock, knock! Great job!'), 'Bean biết nhiều vật liệu quá!'],
    scene: k => svg('bmd_' + k, 176), art: k => { const l = M[k][3]; turn[k] = turn[k] == null ? Math.floor(Math.random() * l.length) : turn[k] + 1; return 'bmd_' + l[turn[k] % l.length]; },
    cardArt: k => 'bmd_' + M[k][3][0], showCard: k => svg('bmd_' + k, 190),
    ask: k => [EN(`What is made of ${k}?`)], word: k => k, label: k => `made of ${k} (${M[k][0]})`,
    told: k => [EN(`It's made of ${k}!`), M[k][2]], wrong: j => [EN(`It's made of ${j}.`), `Cái này làm bằng ${M[j][0]}.`],
    after: async (c, k, b) => {                                        // Teddy gõ ba cái, mỗi cái một tiếng
      [...b.parentNode.children].forEach(x => { if (x !== b) x.classList.add('gone'); });
      const paw = G.el('div', 'BMD-p', svg(PAW, 170)); b.appendChild(paw); await c.nap(250);
      for (let i = 0; i < 3; i++) { SND[k](i); const w = G.el('div', 'BMD-w'); b.appendChild(w); c.re(b, 'BMD-t'); await c.nap(500); w.remove(); }
      paw.style.animation = 'none';
    },
  });
})();


// ===== Trò của Bean: đếm đến 10, hình khối, to nhỏ dài ngắn nhiều ít =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'so.be_dem': 'Đếm đến 10', 'toan.be_hinh': 'Hình tròn, vuông, tam giác…', 'toan.be_sosanh': 'To nhỏ, dài ngắn, nhiều ít' });
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];
  const COL = ['', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#ff7ab0', '#1fb6a6', '#e0533d', '#5a6ff0', '#8a5a34'];
  // thẻ số: chữ số to và chấm tròn tương ứng, để bé chưa biết chữ số vẫn đếm được
  const numCard = n => `<text x="50" y="60" text-anchor="middle" font-size="72" font-weight="900" fill="${COL[n]}" stroke="${K}" stroke-width="3" paint-order="stroke" font-family="'Baloo 2',Arial">${n}</text>` + Array.from({ length: n }, (_, i) => (n > 5 ? el(50 + (i % 5 - 2) * 15, i < 5 ? 78 : 93, 5.5, 5.5, COL[n]) : el(50 + (i - (n - 1) / 2) * 18, 84, 7, 7, COL[n]))).join('');
  const THING = { 1: 'cat', 2: 'duck', 3: 'fish', 4: 'bee', 5: 'frog', 6: 'duck', 7: 'bee', 8: 'fish', 9: 'cat', 10: 'duck' }, many = n => (n === 1 ? THING[n] : THING[n] === 'fish' ? 'fish' : THING[n] + 's');
  game({
    id: 'be_count', start: 1, title: 'Đếm Cùng Bạn Thú', icon: '🔢', skill: 'so.be_dem', tile: numCard(3), color: '#ffd9a0', items: { 1: { lv: 0 }, 2: { lv: 0 }, 3: { lv: 0 }, 4: { lv: 1 }, 5: { lv: 1 }, 6: { lv: 2 }, 7: { lv: 2 }, 8: { lv: 2 }, 9: { lv: 2 }, 10: { lv: 2 } },
    bg: meadow('#bff0ff', '#a7e58a', '#7ccf62'),
    css: `.BN{display:flex;gap:16px;min-height:190px;align-items:center}.BN button{width:176px;height:176px;background:rgba(255,255,255,.6);border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;position:relative;animation:BK-in .4s backwards}.BN svg{width:130px;height:130px}
.BN .hit{background:#fff3a8;box-shadow:0 0 0 7px #ffd23f}.BN i{position:absolute;top:-16px;right:4px;font-style:normal;font-size:44px;font-weight:900;background:#ffd23f;border:4px solid ${K};border-radius:50%;width:60px;height:60px;line-height:56px}.BN .call{animation:BK-hop .7s infinite}
.BN.many{flex-wrap:wrap;justify-content:center;width:820px;gap:14px}.BN.many button{width:140px;height:140px}.BN.many svg{width:104px;height:104px}.BN.many i{width:50px;height:50px;font-size:36px;line-height:46px}
.be_count .BK-c{width:230px;height:240px}.be_count .BK-c>svg{width:190px;height:190px}`,
    hello: 'Mình cùng đếm nhé. Con chạm vào từng bạn một.', end: [EN('One, two, three, four, five!'), 'Bean đếm giỏi quá!'],
    ask: () => [EN('How many?')], word: n => NUM[n], label: n => `Đếm ${n}`, art: numCard,
    askCard: n => [EN('How many?'), 'Có mấy bạn?'], showCard: n => `<div style="display:flex;flex-wrap:wrap;justify-content:center;max-width:740px;gap:10px">${svg(THING[n], n > 5 ? 100 : 130).repeat(n)}</div>`,
    others: (k, n, ps) => G.shuffle(ps.filter(x => x !== k)),
    told: n => [EN(`${NUM[n]} ${many(+n)}!`), VN[n] + '!'], wrong: j => [EN(`That's ${NUM[j]}.`), `Đây là số ${VN[j].toLowerCase()}.`],
    lines: [...NUM.slice(1).map(EN), 'Có mấy bạn?', 'Con chạm vào từng bạn nhé.'],
    play: async (c, n, lv) => {
      n = +n;
      const row = G.el('div', 'BN' + (n > 5 ? ' many' : '')), things = Array.from({ length: n }, (_, i) => { const b = G.el('button', '', svg(THING[n])); b.style.animationDelay = i * .1 + 's'; row.appendChild(b); return b; });
      c.main.appendChild(row); c.ear.onclick = null;
      // đếm từng bạn: chạm bạn nào cũng được, mỗi bạn một số
      let i = 0, busy = false, done, fail; const all = new Promise((r, j) => { done = r; fail = j; });
      things.forEach(b => { b.dataset.count = 1; b.onclick = async () => {
        if (busy || b.classList.contains('hit')) return;
        busy = true; b.classList.remove('call'); b.classList.add('hit'); delete b.dataset.count; i++; b.insertAdjacentHTML('beforeend', `<i>${i}</i>`); G.sfx('pop');
        try { await c.say(EN(NUM[i])); } catch (e) { fail(e); return; }
        busy = false; if (i === n) done();
      }; });
      const nudge = setInterval(() => { if (!row.isConnected) return clearInterval(nudge); if (!busy) things.filter(b => !b.classList.contains('hit')).slice(0, 1).forEach(b => b.classList.add('call')); }, 4000);
      busy = true; await c.say('Con chạm vào từng bạn nhé.'); busy = false;
      await c.guard(all); clearInterval(nudge);
      const ps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => (n > 5 ? Math.abs(x - n) < 4 : lv > 0 ? x <= 5 : x <= 3)), wrong = G.shuffle(ps.filter(x => x !== n)).slice(0, lv > 0 ? 2 : 1);
      const cards = G.el('div', 'BK-row'); c.main.appendChild(cards);
      const btns = [n, ...wrong].sort((a, b) => a - b).map(j => { const b = G.el('button', 'BK-c', svg(numCard(j))); b._k = String(j); cards.appendChild(b); return b; });
      const first = await c.choose(String(n), btns, [EN('How many?'), 'Có mấy bạn?']);
      await c.say([EN(`${NUM[n]} ${many(n)}!`), VN[n] + '!']);
      return first;
    },
  });

  // ---------- hình khối: kéo hoặc chạm để thả hình vào lỗ
  const SH = {
    circle: ['Hình tròn', 0, '#ff5a5a', '<circle cx="50" cy="50" r="38"/>'], square: ['Hình vuông', 0, '#3f8cff', '<path d="M14 14h72v72H14z"/>'], triangle: ['Hình tam giác', 0, '#ffd23f', '<path d="M50 10L92 86H8z"/>'],
    star: ['Ngôi sao', 1, '#ff9428', '<path d="M50 6l13 29 31 4-23 21 6 32-27-16-27 16 6-32L6 39l31-4z"/>'], heart: ['Trái tim', 1, '#ff7ab0', '<path d="M50 88Q4 56 10 30q10-26 40-4q30-22 40 4q6 26-40 58z"/>'], rectangle: ['Hình chữ nhật', 2, '#4fc24a', '<path d="M6 28h88v46H6z"/>'],
  };
  const sh = (k, f, x = '') => `<g fill="${f}" stroke="${K}" stroke-width="4" stroke-linejoin="round" ${x}>${SH[k][3]}</g>`;
  const face = `<g>${el(40, 52, 4, 5, K, '')}${el(60, 52, 4, 5, K, '')}${p('M43 62q7 6 14 0')}</g>`;
  game({
    id: 'be_shapes', title: 'Xếp Hình Vào Lỗ', icon: '🔺', skill: 'toan.be_hinh', tile: sh('triangle', '#ffd23f') + face, color: '#c4e4ff', items: Object.fromEntries(Object.keys(SH).map(k => [k, { lv: SH[k][1] }])),
    bg: meadow('#fff0c9', '#f5d79a', '#eac27a'),
    css: `.BS{display:flex;gap:26px;background:#e0a060;border:7px solid ${K};border-radius:44px;padding:26px 34px;box-shadow:0 12px 0 #a86f38}
.BS button{width:220px;height:220px;border-radius:34px;background:#d08f4e;padding:0;display:flex;align-items:center;justify-content:center}.BS svg{width:176px;height:176px}.be_shapes .BS .ok{background:#d9ffc9}.be_shapes .BS .glow{animation:BB-s .8s infinite}@keyframes BB-s{50%{box-shadow:0 0 0 14px #ffd23f}}
.BS-p{width:200px;height:200px;touch-action:none;position:relative;z-index:20;cursor:grab;animation:BK-in .5s backwards}.BS-p>svg{width:176px;height:176px;margin:12px;filter:drop-shadow(0 8px 0 rgba(0,0,0,.2))}`,
    hello: 'Mỗi hình có một cái lỗ. Con kéo hình vào đúng lỗ nhé.', end: [EN('All the shapes are home!'), 'Bean xếp hình khéo quá!'],
    ask: k => [EN(`This is a ${k}.`), EN(`Where does the ${k} go?`)], word: k => k, label: k => `${k} (${SH[k][0].toLowerCase()})`, art: k => sh(k, SH[k][2]),
    askCard: k => [EN(`Where is the ${k}?`)], told: k => [EN(`A ${k}!`), SH[k][0] + '!'], wrong: j => [EN(`That's a ${j}.`), SH[j][0] + '.'],
    play: async (c, k, lv) => {
      const ps = Object.keys(SH).filter(x => SH[x][1] <= lv), list = G.shuffle([k, ...G.shuffle(ps.filter(x => x !== k)).slice(0, lv > 0 ? 2 : 1)]);
      const board = G.el('div', 'BS'), piece = G.el('div', 'BS-p', svg(sh(k, SH[k][2]) + face)); c.main.append(board, piece);
      const btns = list.map(j => { const b = G.el('button', '', svg(sh(j, '#6b4526'))); b._k = j; board.appendChild(b); return b; });
      let from = null, pid = null;
      const at = (dx, dy, t = '') => { piece.style.transition = t; piece.style.transform = dx || dy ? `translate(${dx}px,${dy}px)` : ''; };
      piece.onpointerdown = e => { if (btns[0].disabled && btns[btns.length - 1].disabled) return; if (from) return; from = [e.clientX, e.clientY]; pid = e.pointerId; piece.style.animation = 'none'; try { piece.setPointerCapture(e.pointerId); } catch (x) {} };
      piece.onpointermove = e => { if (from && e.pointerId === pid) at(e.clientX - from[0], e.clientY - from[1]); };
      piece.onpointercancel = e => { if (e.pointerId !== pid) return; from = null; at(0, 0, 'transform .3s'); };
      piece.onpointerup = e => {
        if (!from || e.pointerId !== pid) return; const moved = Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 30; from = null;
        const r = piece.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        const hit = moved && btns.find(b => { const q = b.getBoundingClientRect(); return !b.disabled && x > q.left - 15 && x < q.right + 15 && y > q.top - 40 && y < q.bottom + 40; });
        if (hit) hit.click(); if (!hit || hit._k !== k) at(0, 0, 'transform .3s');
      };
      const wait = c.choose(k, btns, [EN(`This is a ${k}.`), EN(`Where does the ${k} go?`)]);
      const ok = btns.find(b => b._k === k);
      const first = await wait;
      piece.style.transform = ''; piece.style.transition = ''; const a = piece.getBoundingClientRect(), r = ok.getBoundingClientRect();
      at(r.left + r.width / 2 - a.left - a.width / 2, r.top + r.height / 2 - a.top - a.height / 2, 'transform .45s'); await c.nap(480); G.sfx('pop');
      await c.say([EN(`A ${k}!`), SH[k][0] + '!']);
      return first;
    },
  });

  // ---------- so sánh; mỗi câu là một cặp trái nghĩa
  const scale = (a, s) => `<g transform="translate(${50 - 50 * s} ${96 - 96 * s}) scale(${s})">${a}</g>`;
  const snake = l => p(`M12 62q${l / 8} -26 ${l / 4} 0t${l / 4} 0t${l / 4} 0t${l / 4} 0`, 'none', `stroke="${K}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"`) + p(`M12 62q${l / 8} -26 ${l / 4} 0t${l / 4} 0t${l / 4} 0t${l / 4} 0`, 'none', 'stroke="#6cc94f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"') + el(13, 60, 2.6, 3.4, K, '');
  const plate = n => el(50, 74, 46, 16, '#fff') + Array.from({ length: n }, (_, i) => `<g transform="translate(${n === 1 ? 34 : 6 + (i % 3) * 28} ${n === 1 ? 40 : 40 - Math.floor(i / 3) * 24}) scale(.32)">${A.apple}</g>`).join('');
  const D = {
    big: ['Which one is big?', 'It is big!', 'To!', 0, scale(A.elephant, .98), 'small'], small: ['Which one is small?', 'It is small!', 'Nhỏ!', 0, scale(A.elephant, .4), 'big'],
    long: ['Which one is long?', 'It is long!', 'Dài!', 1, snake(76), 'short'], short: ['Which one is short?', 'It is short!', 'Ngắn!', 1, snake(28), 'long'],
    more: ['Which one has more?', 'It has more!', 'Nhiều hơn!', 1, plate(6), 'fewer'], fewer: ['Which one has fewer?', 'It has fewer!', 'Ít hơn!', 2, plate(1), 'more'],
  };
  game({
    id: 'be_size', title: 'To Và Nhỏ', icon: '🐘', skill: 'toan.be_sosanh', tile: 'elephant', color: '#e4d4ff', cards: 2, items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][3] }])),
    bg: meadow('#d9e6ff', '#b8e6a0', '#8fd273'),
    css: '.be_size .BK-c{width:370px;height:340px}.be_size .BK-c>svg{width:290px;height:290px}',
    hello: 'Con nhìn hai hình thật kỹ, rồi nghe và chọn nhé.', end: [EN('Big hug, Teddy!'), 'Mắt Bean tinh quá!'],
    ask: k => [EN(D[k][0])], word: k => k, label: k => `${k} (${D[k][2].replace('!', '').toLowerCase()})`, art: k => D[k][4], others: k => [D[k][5]],
    told: k => [EN(D[k][1]), D[k][2]], wrong: j => [EN(D[j][1]), D[j][2]],
  });
})();


// ===== Trò của Bean: nhảy theo lời, gõ trống chờ lượt, vườn rau, sờ và ngửi, thứ tự về đích, nhiều ít bằng nhau, khối hình =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, head } = G.BK;
  Object.assign(G.learn.SKILLS, {
    'en.be_vandong': 'Làm theo lời (tiếng Anh)', 'kn.be_choluot': 'Chờ đến lượt, giữ nhịp', 'en.be_rau': 'Rau củ (tiếng Anh)', 'kh.be_giacquan': 'Mềm cứng, thơm hôi, nặng nhẹ',
    'so.be_thutu': 'Thứ nhất, thứ nhì, thứ ba', 'toan.be_nhieuit': 'Nhiều hơn, ít hơn, bằng nhau', 'toan.be_khoi': 'Khối hình',
  });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, NUM = ['', 'one', 'two', 'three', 'four', 'five'];

  // ---------- nhảy cùng Teddy: thẻ là Teddy đang làm động tác (kiểu động nằm trong hình để thẻ ôn bài cũng cử động)
  const armL = p('M56 134Q22 140 16 172q2 14 16 10q10-22 34-24z', '#c98a52'), armR = p('M144 134q34 6 40 38q-2 14-16 10q-10-22-34-24z', '#c98a52');
  const fur = '#c98a52', feet = el(70, 218, 24, 16, fur) + el(130, 218, 24, 16, fur) + el(66, 221, 11, 7, '#ffcfa0', '') + el(134, 221, 11, 7, '#ffcfa0', '');
  const hug = p('M54 140q-22 30 12 46q18 6 28-4q2-12-12-14q-14-4-8-22z', fur);
  const ted = (a, m, l, r, front = '') => `<svg x="0" y="0" width="100" height="100" viewBox="0 0 200 240" style="overflow:visible"><g data-tm="${a}"><g data-p="al">${l}</g><g data-p="ar">${r}</g>${feet}${el(100, 168, 52, 50, fur)}${el(100, 174, 33, 34, '#ffe2bd')}${T('translate(30 0) scale(1.4)', head(m))}${p('M76 119q24 12 48 0l-2 12q-22 9-44 0z', '#ff5a5a')}${front}</g></svg>`;
  const MOVE = `<style>[data-tm]{transform-box:fill-box;transform-origin:50% 100%}[data-tm] [data-p=al],[data-tm] [data-p=ar]{transform-box:fill-box}[data-tm] [data-p=al]{transform-origin:90% 10%}[data-tm] [data-p=ar]{transform-origin:10% 10%}
[data-tm=jump]{animation:TM-j .6s ease-out infinite}[data-tm=jump] [data-p=al],[data-tm=hands] [data-p=al]{transform:rotate(105deg)}[data-tm=jump] [data-p=ar],[data-tm=hands] [data-p=ar]{transform:rotate(-105deg)}[data-tm=spin]{animation:TM-s 1.200s linear infinite}[data-tm=shake]{animation:TM-k .3s ease-in-out infinite alternate}
[data-tm=wave] [data-p=ar]{animation:TM-w .35s ease-in-out infinite alternate}[data-tm=clap] [data-p=cl]{animation:TM-c .3s ease-in infinite alternate}[data-tm=clap] [data-p=cr]{animation:TM-d .3s ease-in infinite alternate}[data-tm=hands]{animation:TM-h .8s ease-in-out infinite alternate}
@keyframes TM-j{45%{transform:translateY(-46px)}}@keyframes TM-s{50%{transform:scaleX(-1)}}@keyframes TM-k{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}@keyframes TM-w{from{transform:rotate(-65deg)}to{transform:rotate(-112deg)}}
@keyframes TM-c{from{transform:translateX(-16px)}to{transform:translateX(6px)}}@keyframes TM-d{from{transform:translateX(16px)}to{transform:translateX(-6px)}}@keyframes TM-h{to{transform:translateY(-6px)}}</style>`;
  const V = {
    clap: ['Clap your hands!', 'Clap, clap, clap!', 'Vỗ tay!', 0, MOVE + ted('clap', 'happy', '', '', `<g data-p="cl">${hug}</g><g data-p="cr">${T('translate(200 0) scale(-1 1)', hug)}</g>`)],
    jump: ['Jump up high!', 'Jump, jump, jump!', 'Nhảy lên!', 0, MOVE + ted('jump', 'happy', armL, armR)], wave: ['Wave hello!', 'Wave, wave, wave!', 'Vẫy tay!', 0, MOVE + ted('wave', 'happy', armL, armR)],
    spin: ['Turn around!', 'Turn, turn, turn!', 'Xoay một vòng!', 1, MOVE + ted('spin', 'wow', armL, armR)], shake: ['Shake your body!', 'Shake, shake, shake!', 'Lắc người!', 1, MOVE + ted('shake', 'happy', armL, armR)],
    hands: ['Hands up!', 'Up, up, up!', 'Giơ tay lên!', 1, MOVE + ted('hands', 'happy', armL, armR)], sleep: ['Go to sleep!', 'Shh, shh, shh!', 'Đi ngủ nào!', 2, ted('', 'sleepy', armL, armR)],
  };
  // tiếng trống, để bé vỗ theo
  let ac = null;
  const drum = (hi = false) => {
    if (G.MUTE) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(hi ? 260 : 170, t); o.frequency.exponentialRampToValueAtTime(hi ? 120 : 60, t + .18); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .3); } catch (e) {}
  };
  game({
    id: 'be_dance', title: 'Nhảy Cùng Teddy', icon: '💃', skill: 'en.be_vandong', tile: V.jump[4], color: '#ffd0e4', items: Object.fromEntries(Object.keys(V).map(k => [k, { lv: V[k][3] }])),
    bg: meadow('#ffe0f0', '#c9ec9c', '#9bd873'),
    css: '.be_dance .BD svg{width:430px;height:430px}.be_dance .BK-c>svg{width:210px;height:210px}',
    hello: 'Con đứng lên nhảy cùng Teddy nhé! Nghe Teddy nói rồi tìm đúng hình.', end: [EN('Great dancing!'), 'Bean nhảy đẹp quá!'],
    ask: k => [EN(V[k][0])], word: k => k, label: k => `${V[k][0].replace('!', '')} (${V[k][2].replace('!', '').toLowerCase()})`, art: k => V[k][4],
    told: k => [EN(V[k][1]), V[k][2]], wrong: j => [EN(V[j][1]), V[j][2]], lines: ['Con làm giống Teddy nào!'],
    after: async (c, k) => {                                         // Teddy to nhảy giữa màn, trống gõ tám nhịp cho bé nhảy theo
      c.main.innerHTML = ''; c.main.appendChild(G.el('div', 'BD', svg(V[k][4]))); await c.say('Con làm giống Teddy nào!');
      if (k !== 'sleep') for (let i = 0; i < 8; i++) { drum(i % 4 === 0); await c.nap(500); } else await c.nap(2500);
    },
  });

  // ---------- gõ trống: Teddy gõ trước, bé chờ, rồi đến lượt bé
  const DRUM = p('M10 34v40q0 16 40 16t40-16V34z', '#ff5a5a') + p('M10 44l20 40l20-34l20 34l20-40', 'none', S.replace(K, '#ffd23f').replace('"3"', '"5"')) + p('M10 34v40q0 16 40 16t40-16V34') + el(50, 34, 40, 15, '#fff6e4');
  const WAIT = 'Đến lượt Teddy. Con chờ một chút nhé.';
  game({
    id: 'be_drum', title: 'Gõ Trống Nào', icon: '🥁', skill: 'kn.be_choluot', tile: DRUM, color: '#ffc4c4', items: { 2: { lv: 0 }, 3: { lv: 0 }, 4: { lv: 1 }, 5: { lv: 2 } },
    bg: meadow('#ffe2cf', '#c6e592', '#97d26c'),
    css: `.BR{width:430px;height:400px;background:none;padding:0}.BR svg{width:400px;height:400px;transition:transform .1s}.BR.hit svg{transform:scale(1.08,.9) translateY(12px)}.BR.wait{opacity:.75}.BR-d{display:flex;gap:20px}.BR-d i{width:74px;height:74px;border-radius:50%;border:6px solid ${K};background:rgba(255,250,240,.7)}.BR-d .t{background:#c98a52}.BR-d .b{background:#ffd23f;transform:scale(1.15)}
.be_drum .BR-w{font-size:46px;font-weight:900;background:#fffaf0;border:6px solid ${K};border-radius:50px;padding:8px 34px 2px}`,
    hello: 'Teddy gõ trống trước, con chờ nhé. Xong rồi đến lượt con gõ giống Teddy.', end: [EN('We make great music!'), 'Bean biết chờ đến lượt, giỏi quá!'],
    label: n => `Chờ lượt rồi gõ ${n} nhịp`, told: n => [EN(`${NUM[n]} beats!`)], lines: [EN('My turn!'), EN('Your turn!'), 'Đến lượt con!', WAIT, 'Con gõ tiếp đi.'],
    card: n => { const pic = j => `<svg viewBox="0 0 100 100" style="width:150px;height:150px">${Array.from({ length: j }, (_, i) => T(`translate(${(i % 2) * 48 + 2} ${Math.floor(i / 2) * 33}) scale(.4)`, DRUM)).join('')}</svg>`; const m = +n === 5 ? 3 : +n + 1; return { ask: [EN(`${NUM[n]} beats!`)], show: svg(DRUM, 170), opts: [{ html: pic(+n), ok: true }, { html: pic(m) }], why: [EN(`${NUM[n]} beats!`)], brief: [EN(`${NUM[n]} beats!`)] }; },
    play: async (c, k) => {
      const n = +k, tag = G.el('div', 'BR-w', '🧸 Teddy'), b = G.el('button', 'BR wait', svg(DRUM)), dots = G.el('div', 'BR-d', '<i></i>'.repeat(n)); c.main.append(tag, b, dots); c.ear.style.visibility = 'hidden';
      let mine = false, early = 0, i = 0, done, idle; const all = new Promise(r => { done = r; });
      const hit = cls => { drum(cls === 'b'); dots.children[i].className = cls; i++; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 130); };
      const nag = () => { idle = setTimeout(async () => { if (!c.alive() || !mine) return; c.say('Con gõ tiếp đi.').catch(() => {}); nag(); }, 8000); };
      b.onclick = () => { if (!mine) { early++; return; } if (i >= n) return; clearTimeout(idle); hit('b'); if (i === n) { mine = false; delete b.dataset.count; done(); } else nag(); };
      await c.say(EN('My turn!'));
      for (let t = 0; t < n; t++) { hit('t'); await c.nap(650); }
      if (early) await c.say(WAIT);
      tag.textContent = '👧 Bean'; b.classList.remove('wait'); [...dots.children].forEach(d => { d.className = ''; }); i = 0;
      await c.say([EN('Your turn!'), 'Đến lượt con!']);
      mine = true; b.dataset.count = 1; nag(); await c.guard(all); clearTimeout(idle);
      await c.nap(300); await c.good(k, early < 2); await c.say(EN(`${NUM[n]} beats!`));
      return early < 2;
    },
  });

  // ---------- vườn rau
  const leaf = p('M50 34Q30 4 20 12q0 16 24 26M50 34Q50 0 58 2q10 8-4 32M50 34Q66 6 80 14q0 16-24 24', '#6cc94f');
  const G5 = {
    carrot: ['a carrot', 'Củ cà rốt', 0, leaf + p('M26 40q24-14 48 0q0 26-24 56q-24-30-24-56z', '#ff8c2f') + p('M30 52h14M60 60h9M38 72h12')], tomato: ['a tomato', 'Quả cà chua', 0, el(50, 58, 39, 34, '#ff4d3d') + p('M50 30l-6-12M50 30Q34 18 24 28q8 10 26 4q-4 12 4 16q4-6 2-16q14 6 22-4q-12-10-28 2z', '#6cc94f') + el(30, 52, 5, 9, '#ffb0a0', '')],
    corn: ['corn', 'Bắp ngô', 0, p('M50 4q20 10 20 46q0 30-20 42q-20-12-20-42Q30 14 50 4z', '#ffd93a') + p('M34 24h32M31 38h38M30 52h40M32 66h36M42 10v72M58 10v72', 'none', S.replace('"3"', '"2"').replace(K, '#d9a21a')) + p('M48 96Q14 84 16 40q24 14 32 56zM52 96q34-12 32-56q-24 14-32 56z', '#6cc94f')],
    pumpkin: ['a pumpkin', 'Quả bí đỏ', 1, p('M46 28q-4-18 10-22l4 6q-6 4-4 16z', '#6b8a3a') + el(24, 60, 20, 30, '#ff9428') + el(76, 60, 20, 30, '#ff9428') + el(37, 60, 19, 33, '#ffa23f') + el(63, 60, 19, 33, '#ffa23f') + el(50, 60, 15, 34, '#ffb055')],
    cucumber: ['a cucumber', 'Quả dưa chuột', 1, p('M12 78Q4 62 22 54Q56 40 74 14q10-8 18 2q6 10-2 20Q66 74 32 86q-14 4-20-8z', '#4fae4a') + p('M28 66q28-10 48-38M34 76q24-8 40-26', 'none', S.replace(K, '#a5e08a')) + p('M88 14l8-8')],
    cabbage: ['a cabbage', 'Bắp cải', 2, el(50, 54, 41, 38, '#8fd66a') + p('M50 92Q20 70 24 30q20 2 26 26q6-24 26-26q4 40-26 62z', '#c5f09a') + p('M50 90V40M50 70l-14-14M50 70l14-14M50 54l-8-10M50 54l8-10', 'none', S.replace(K, '#f3ffe4'))],
  };
  const the = k => (k === 'corn' ? 'the corn' : 'the ' + k), lowG = k => G5[k][1].toLowerCase();
  game({
    id: 'be_garden', title: 'Vườn Rau Teddy', icon: '🥕', skill: 'en.be_rau', tile: G5.carrot[3], color: '#d3f0b0', items: Object.fromEntries(Object.keys(G5).map(k => [k, { lv: G5[k][2] }])),
    bg: meadow('#d2f1ff', '#c9a06a', '#a8713f'),
    hello: 'Vườn rau của Teddy lớn rồi! Con nghe tên rồi hái giúp Teddy nhé.', end: [EN('What a big basket! Thank you!'), 'Teddy có nhiều rau quá. Cảm ơn Bean!'],
    ask: k => [EN(`Pick ${the(k)}!`)], word: k => k, label: k => `${k} (${lowG(k)})`, art: k => G5[k][3], told: k => [EN(`${G5[k][0]}!`), G5[k][1] + '!'], wrong: j => [EN(`That's ${G5[j][0]}.`), G5[j][1] + '.'],
  });

  // ---------- sờ, ngửi, nhấc: mỗi câu là một cặp trái nghĩa
  const stink = [30, 50, 70].map(x => p(`M${x} 26q-8-6 0-12t0-12`, 'none', S.replace(K, '#8fae3a').replace('"3"', '"4"'))).join('');
  const pillow = p('M14 26q36 8 72 0q10 2 6 12q-6 18 0 36q2 10-8 10q-34-8-68 0q-10 0-8-10q6-18 0-36q-4-10 6-12z', '#a9c9ff') + p('M30 46q8 8 16 0M54 46q8 8 16 0M42 62q8 6 16 0');
  const rock = p('M10 78L20 42L44 22L74 30L92 60L86 84L30 90z', '#a7a5b2') + p('M44 22L50 50L20 42M50 50L92 60M50 50L42 88', 'none', S.replace('"3"', '"2"')) + p('M26 52l10 4', 'none', S.replace(K, '#fff'));
  const sock = stink + p('M34 30h30v32q0 6 8 8q18 4 16 16q-2 8-14 8H48q-14 0-14-16z', '#9ab86a') + p('M34 30h30v10H34z', '#fff3df') + p('M46 60l8 8M54 60l-8 8');
  const feather = p('M84 8Q34 12 24 60l-10 32l14-22Q80 66 84 8z', '#ffb3d1') + p('M80 14Q46 40 16 88M50 40l-4-14M40 54l-10-8M60 32l12 8M46 50l16 6', 'none', S.replace('"3"', '"2"'));
  const D = {
    soft: ['Which one is soft?', 'It is soft!', 'Mềm!', 0, pillow, 'hard'], hard: ['Which one is hard?', 'It is hard!', 'Cứng!', 0, rock, 'soft'],
    nice: ['Which one smells nice?', 'It smells nice!', 'Thơm!', 0, 'bloom', 'yucky'], yucky: ['Which one is stinky?', 'It is stinky!', 'Hôi quá!', 0, sock, 'nice'],
    heavy: ['Which one is heavy?', 'It is heavy!', 'Nặng!', 1, 'elephant', 'light'], light: ['Which one is light?', 'It is light!', 'Nhẹ!', 1, feather, 'heavy'],
  };
  game({
    id: 'be_sense', title: 'Mềm, Cứng, Thơm', icon: '🌸', skill: 'kh.be_giacquan', tile: 'bloom', color: '#ffd9a0', cards: 2, items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][3] }])),
    bg: meadow('#e6e0ff', '#bfe6a4', '#90d27a'), css: '.be_sense .BK-c{width:370px;height:340px}.be_sense .BK-c>svg{width:270px;height:270px}',
    hello: 'Con nghĩ xem, sờ vào thì thế nào, ngửi thì thế nào nhé.', end: [EN('Clever hands and clever nose!'), 'Bean khám phá giỏi quá!'],
    ask: k => [EN(D[k][0])], word: k => ({ nice: 'smells nice', yucky: 'stinky' }[k] || k), label: k => `${D[k][1].replace('!', '')} (${D[k][2].replace('!', '').toLowerCase()})`, art: k => D[k][4], others: k => [D[k][5]],
    told: k => [EN(D[k][1]), D[k][2]], wrong: j => [EN(D[j][1]), D[j][2]],
  });

  // ---------- thứ tự về đích
  const O = { first: ['nhất', 1, '#ffd23f'], second: ['nhì', 2, '#d5dbe6'], third: ['ba', 3, '#e8a868'] };
  const medal = k => p('M34 4l12 36M66 4L54 40', 'none', S.replace(K, '#ff5a5a').replace('"3"', '"12"')) + el(50, 62, 32, 32, O[k][2]) + `<text x="50" y="80" text-anchor="middle" font-size="50" font-weight="900" fill="${K}" font-family="'Baloo 2',Arial">${O[k][1]}</text>`;
  game({
    id: 'be_line', title: 'Ai Về Thứ Nhất', icon: '🏁', skill: 'so.be_thutu', tile: medal('first'), color: '#c4e4ff', items: { first: { lv: 0 }, second: { lv: 0 }, third: { lv: 0 } },
    bg: meadow('#cdeeff', '#b2e394', '#8bd06b'),
    css: `.BL{position:relative;width:800px;height:600px;background:#f2c48a;border:7px solid ${K};border-radius:40px;overflow:hidden}.BL::after{content:"";position:absolute;right:26px;top:0;bottom:0;width:40px;background:repeating-conic-gradient(${K} 0 25%,#fff 0 50%) 0 0/40px 40px}
.BL-l{position:relative;height:33.333%;border-bottom:5px dashed #fff}.BL-l:last-child{border:0}.BL-l button{position:absolute;left:10px;top:8px;width:178px;height:178px;border-radius:50%;background:none;padding:0;transition:left 2s cubic-bezier(.3,.1,.5,1);z-index:2}.BL-l svg{width:150px;height:150px;margin:auto}
.BL .run svg{animation:BK-hop .4s infinite}.BL .ok{background:#d9ffc9}.BL .glow{animation:BB-l .8s infinite}@keyframes BB-l{50%{box-shadow:0 0 0 12px #ffd23f}}.BL .md{position:absolute;left:-60px;top:30px;width:100px}.BL .md svg{width:100px;height:100px;animation:none!important}`,
    hello: 'Các bạn thú chạy thi! Con xem ai về trước, ai về sau nhé.', end: [EN('First, second, third!'), 'Bean xem đua giỏi quá!'],
    ask: k => [EN(`Who is ${k}?`), `Bạn nào về thứ ${O[k][0]}?`], label: k => `${k} (thứ ${O[k][0]})`, art: medal, told: k => [EN(`${k}!`), `Thứ ${O[k][0]}!`], wrong: j => [EN(`This one is ${j}.`), `Bạn này về thứ ${O[j][0]}.`],
    lines: [EN('Ready, steady, go!')],
    card: k => { const pic = j => `<div style="display:flex;align-items:center;justify-content:center">${svg(medal(j), 150)}</div>`, o = k === 'first' ? 'third' : 'first'; return { ask: [EN(`${k}!`), `Thứ ${O[k][0]}!`], show: svg('teddy_wow', 190), opts: [{ html: pic(k), ok: true }, { html: pic(o) }], why: [EN(`${k}!`), `Thứ ${O[k][0]}!`], brief: [EN(`${k}!`)] }; },
    play: async (c, k) => {
      const run = G.shuffle(['dog', 'cat', 'rabbit', 'duck', 'pig', 'lion', 'elephant']).slice(0, 3), rank = G.shuffle(Object.keys(O)), t = G.el('div', 'BL'); c.main.appendChild(t);
      const btns = rank.map((r, i) => { const l = G.el('div', 'BL-l'), b = G.el('button', '', svg(run[i])); b._k = r; b.disabled = true; l.appendChild(b); t.appendChild(l); return b; });
      await c.say(EN('Ready, steady, go!'));
      btns.forEach(b => { b.classList.add('run'); b.style.left = { first: 558, second: 370, third: 180 }[b._k] + 'px'; }); await c.nap(2100); btns.forEach(b => b.classList.remove('run'));
      const first = await c.choose(k, btns, [EN(`Who is ${k}?`), `Bạn nào về thứ ${O[k][0]}?`]);
      btns.find(b => b._k === k).appendChild(G.el('div', 'md', svg(medal(k)))); G.sfx('star');
      await c.say([EN(`${k}!`), `Thứ ${O[k][0]}!`]);
      return first;
    },
  });

  // ---------- nhiều hơn, ít hơn, bằng nhau
  const plate = (n, a) => el(50, 80, 47, 14, '#fff') + Array.from({ length: n }, (_, i) => { const per = 3, r = Math.floor(i / per), m = Math.min(per, n - r * per); return T(`translate(${50 - m * 14 + (i % per) * 28} ${50 - r * 25}) scale(.27)`, A[a]); }).join('');
  const two = (a, b, f) => T('translate(18 -14) scale(.64)', plate(a, f)) + T('translate(18 40) scale(.64)', plate(b, f));
  const W = { more: ['Who has more?', 'Đĩa nào nhiều hơn?', 'This one has more!', 'Nhiều hơn!', 0], fewer: ['Who has fewer?', 'Đĩa nào ít hơn?', 'This one has fewer!', 'Ít hơn!', 0], same: ['Which two are the same?', 'Hai đĩa nào bằng nhau?', 'They are the same!', 'Bằng nhau!', 1] };
  const DIFF = ['Not the same.', 'Hai đĩa này không bằng nhau.'], r = n => Math.floor(Math.random() * n);
  game({
    id: 'be_more', title: 'Đĩa Nào Nhiều Hơn', icon: '🍓', skill: 'toan.be_nhieuit', tile: plate(6, 'orange'), color: '#ffe3a0', items: Object.fromEntries(Object.keys(W).map(k => [k, { lv: W[k][4] }])),
    bg: meadow('#fff0c9', '#c6e592', '#97d26c'), css: '.be_more .BK-c{width:390px;height:370px}.be_more .BK-c>svg{width:310px;height:310px}',
    hello: 'Teddy chia quả ra đĩa. Con nhìn xem đĩa nào nhiều, đĩa nào ít nhé.', end: [EN('Sharing is fun!'), 'Bean so sánh giỏi quá!'],
    ask: k => [EN(W[k][0]), W[k][1]], label: k => `${k} (${W[k][3].replace('!', '').toLowerCase()})`, told: k => [EN(W[k][2]), W[k][3]], wrong: j => [EN(W[j][2]), W[j][3]], lines: [EN(DIFF[0]), DIFF[1]],
    card: k => ({ ask: [EN(W[k][0]), W[k][1]], show: svg('teddy_wow', 190), opts: [{ html: svg(k === 'same' ? two(3, 3, 'apple') : plate(k === 'more' ? 6 : 2, 'apple'), 170), ok: true }, { html: svg(k === 'same' ? two(1, 4, 'apple') : plate(k === 'more' ? 2 : 6, 'apple'), 170) }], why: [EN(W[k][2]), W[k][3]], brief: [EN(W[k][2]), W[k][3]] }),
    play: async (c, k, lv) => {
      const f = G.shuffle(['apple', 'orange', 'cake', 'egg'])[0], gap = lv ? 1 + r(2) : 2 + r(2), lo = 1 + r(lv > 1 ? 5 : 3), hi = lo + gap, n = 1 + r(lv > 1 ? 5 : 3), d = 1 + r(3);
      const row = G.el('div', 'BK-row'); c.main.appendChild(row);
      const btns = G.shuffle(k === 'same' ? [['same', two(n, n, f)], ['diff', two(d, d + gap, f)]] : [['more', plate(hi, f)], ['fewer', plate(lo, f)]]).map(([j, a]) => { const b = G.el('button', 'BK-c', svg(a)); b._k = j; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, [EN(W[k][0]), W[k][1]], { wrong: j => (j === 'diff' ? [EN(DIFF[0]), DIFF[1]] : [EN(W[j][2]), W[j][3]]) });
      await c.say([EN(W[k][2]), W[k][3]]);
      return first;
    },
  });

  // ---------- khối hình
  const X = {
    cube: ['khối vuông', 0, p('M14 34h52v52H14z', '#3f8cff') + p('M14 34L34 14h52L66 34z', '#8fbcff') + p('M66 34L86 14v52L66 86z', '#2a63c4')], sphere: ['khối cầu', 0, el(50, 50, 40, 40, '#ff5a5a') + p('M12 56q38 22 76 0', 'none', S.replace('"3"', '"2"')) + el(35, 32, 9, 7, '#ffc2c2', '')],
    cylinder: ['khối trụ', 1, p('M22 22v56q0 12 28 12t28-12V22z', '#4fc24a') + el(50, 22, 28, 12, '#a4e8a0')], cone: ['khối nón', 1, p('M50 6L84 78q0 14-34 14T16 78z', '#ff9428') + p('M16 78q0-12 34-12t34 12', 'none', S.replace('"3"', '"2"'))],
  };
  game({
    id: 'be_blocks', title: 'Hộp Khối Hình', icon: '🧊', skill: 'toan.be_khoi', tile: X.cube[2], color: '#e4d4ff', items: Object.fromEntries(Object.keys(X).map(k => [k, { lv: X[k][1] }])),
    bg: meadow('#fbe3ff', '#c3e79a', '#94d470'),
    hello: 'Teddy có một hộp khối hình. Con tìm đúng khối cho Teddy nhé.', end: [EN('What a tall tower!'), 'Bean nhận ra khối hình giỏi quá!'],
    ask: k => [EN(`Find the ${k}!`)], word: k => k, label: k => `${k} (${X[k][0]})`, art: k => X[k][2], told: k => [EN(`A ${k}!`), `Đây là ${X[k][0]}!`], wrong: j => [EN(`That's a ${j}.`), `Đây là ${X[j][0]}!`],
  });
})();


// ===== Trò của Bean: xâu vòng theo quy luật lặp lại, tàu số thiếu một toa =====
(function () {
  const { EN, game, meadow, svg, body, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_quyluat': 'Quy luật lặp lại', 'so.be_day': 'Thứ tự các số' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, cap = s => s[0].toUpperCase() + s.slice(1), rnd = n => Math.floor(Math.random() * n);

  // ---------- dùng chung cho hai trò
  // Đọc lần lượt từng phần, phần đang đọc thì sáng lên. steps: [[phần tử, chữ tiếng Anh, tần số nốt], …]; stop(): dừng giữa chừng
  async function chant(c, steps, stop = () => false) {
    for (const [e, w, f] of steps) {
      if (stop()) return;
      e.classList.add('lit'); note(f, .22, 'triangle', .1);
      try { if (w) await c.say(EN(w)); else await c.nap(500); } finally { e.classList.remove('lit'); }
      if (stop()) return;
      await c.nap(90);
    }
  }
  // Hỏi bằng c.choose, thêm: nút 🔊 đọc lại cả dãy, và chạm sai xong cũng đọc lại cả dãy.
  // Lúc đọc lại bé vẫn chạm được: chạm hoặc Teddy nhắc thì các nút bị khoá, dãy đọc dừng ngay.
  function choose(c, k, btns, ask, o, steps) {
    const res = c.choose(k, btns, ask, o), again = c.ear.onclick;
    let turn = 0;
    const replay = async then => {
      const my = ++turn, stop = () => my !== turn || !c.alive() || btns.every(b => b.disabled);
      try { await chant(c, steps, stop); if (then && !stop()) await then(); } catch (e) { if (e !== 'quit') throw e; }
    };
    c.ear.onclick = () => replay(again);
    btns.forEach(b => { const tap = b.onclick; b.onclick = async () => { await tap(); if (b.classList.contains('gone') && c.alive()) replay(); }; });
    return res;
  }
  // bay hình trên thẻ vừa chọn tới chỗ trống
  async function fly(c, from, to) {
    const pic = from.querySelector('svg'), a = pic.getBoundingClientRect(), b = to.getBoundingClientRect(), o = c.root.getBoundingClientRect(), d = G.el('div', '', pic.outerHTML);
    d.style.cssText = `position:absolute;z-index:25;left:${a.left - o.left}px;top:${a.top - o.top}px;width:${a.width}px;height:${a.height}px;transform-origin:0 0;transition:transform .7s cubic-bezier(.4,-.2,.5,1)`;
    c.root.appendChild(d); from.style.visibility = 'hidden'; d.getBoundingClientRect();
    d.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`;
    try { await c.nap(720); } finally { d.remove(); }
  }

  // ---------- xâu vòng
  const bead = f => el(50, 50, 43, 43, f) + p('M20 68q26 26 60 0q-10 22-30 22t-30-22z', 'rgba(43,33,64,.16)', '') + el(35, 31, 12, 8, 'rgba(255,255,255,.75)', 'transform="rotate(-32 35 31)"');
  // tiếng Anh, câu "That's …", tiếng Việt, hình
  const B = {
    red: ['red', 'màu đỏ', bead('#ff4d4d')], blue: ['blue', 'màu xanh dương', bead('#3f8cff')], yellow: ['yellow', 'màu vàng', bead('#ffd93a')], green: ['green', 'màu xanh lá', bead('#4fc24a')],
    star: ['a star', 'ngôi sao', p('M50 5l13 29 32 4-24 22 6 32-27-16-27 16 6-32L5 38l32-4z', '#ffd23f')], heart: ['a heart', 'trái tim', p('M50 90Q4 58 9 31q9-26 41-4q32-22 41 4q5 27-41 59z', '#ff6fa8') + el(28, 34, 6, 9, 'rgba(255,255,255,.7)', 'transform="rotate(30 28 34)"')],
    moon: ['a moon', 'mặt trăng', p('M64 7A44 44 0 1 0 93 66A37 37 0 0 1 64 7z', '#9fb8ff')],
    apple: ['an apple', 'quả táo', A.apple], banana: ['a banana', 'quả chuối', A.banana], cake: ['a cake', 'bánh kem', A.cake],
    cat: ['a cat', 'bạn mèo', A.cat], duck: ['a duck', 'bạn vịt', A.duck], dog: ['a dog', 'bạn chó', A.dog], fish: ['a fish', 'bạn cá', A.fish], frog: ['a frog', 'bạn ếch', A.frog], pig: ['a pig', 'bạn heo', A.pig],
  };
  const P = {};
  [['red blue', 'yellow green', 'apple banana', 'cat duck', 'star heart'],
    ['red yellow yellow', 'blue blue yellow', 'banana banana apple', 'dog fish fish', 'heart heart star'],
    ['red yellow blue', 'apple banana cake', 'cat fish frog', 'star heart moon', 'dog duck pig']].forEach((a, lv) => a.forEach(s => { P[s.replace(/ /g, '-')] = { lv, u: s.split(' ') }; }));
  const kinds = k => [...new Set(P[k].u)], TONE = [523, 659, 784];
  const nextUp = j => `Tiếp theo là ${B[j][1]}!`, thats = j => [EN(`That's ${B[j][0]}.`), cap(B[j][1]) + '.'];
  // dãy hạt nhìn thấy: đủ hai lần lặp, thêm vài hạt để hạt tiếp theo không phải lúc nào cũng là hạt đầu tiên
  const string = k => { const u = P[k].u, n = u.length * 2 + rnd(u.length); return Array.from({ length: n + 1 }, (_, i) => u[i % u.length]); };
  // cả sợi dây, khung 1000x230; hạt cuối là chỗ trống. css: gắn class để cử động (thẻ ôn bài thì không)
  const HOLE = `<circle cx="50" cy="50" r="42" fill="rgba(255,255,255,.75)" stroke="${K}" stroke-width="4" stroke-dasharray="13 9"/><text x="50" y="71" text-anchor="middle" font-size="60" font-weight="900" fill="${K}" font-family="'Baloo 2',Arial">?</text>`;
  const rope = (seq, css) => {
    const n = seq.length, step = Math.min(158, 930 / n), sz = step * .88, TL = step * .5 + 12, x0 = 500 - step * (n - 1) / 2, y = x => 60 + 62 * (1 - ((x - 500) / 500) ** 2), xs = seq.map((_, i) => x0 + i * step), C = c => (css ? `class="${c}"` : '');
    const line = Array.from({ length: 41 }, (_, i) => { const x = x0 - TL + i * ((n - 1) * step + TL * 2) / 40; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y(x).toFixed(1)}`; }).join('');
    return p(line, 'none', `stroke="${K}" stroke-width="11" stroke-linecap="round"`) + p(line, 'none', 'stroke="#ffb0cf" stroke-width="5" stroke-linecap="round"')
      + [x0 - TL, x0 + (n - 1) * step + TL].map(x => el(x, y(x), 11, 11, '#ffd23f')).join('')
      + seq.map((j, i) => T(`translate(${xs[i] - sz / 2} ${y(xs[i]) - sz / 2}) scale(${sz / 100})`, i < n - 1 ? `<g ${C('bd')}>${B[j][2]}</g>` : `<g ${C('hole')}>${HOLE}</g><g ${C('bd last')} ${css ? '' : 'display="none"'}>${B[j][2]}</g>`)).join('');
  };
  // Teddy đeo vòng: hạt nằm trên nửa hình bầu dục dưới cổ
  const wear = seq => {
    const n = seq.length, z = Math.min(.27, 1.8 / n), at = i => { const a = Math.PI * (1 - (i + .5) / n); return [100 + 49 * Math.cos(a), 128 + 60 * Math.sin(a)]; };
    const twinkle = [[8, 60, 0], [190, 52, .2], [22, 112, .4], [182, 118, .1], [100, -14, .3]].map(([x, yy, d]) => T(`translate(${x} ${yy})`, `<path class="BE-tw" style="animation-delay:${d}s" d="M0-15Q2-2 15 0Q2 2 0 15Q-2 2-15 0Q-2-2 0-15z" fill="#fff27a" stroke="${K}" stroke-width="2"/>`)).join('');
    return body('happy').replace('</svg>', `<g class="BE-nk">${p('M51 128a49 60 0 0 0 98 0', 'none', `stroke="${K}" stroke-width="4"`)}${seq.map((j, i) => { const [x, y] = at(i); return T(`translate(${x - 50 * z} ${y - 50 * z}) scale(${z})`, B[j][2]); }).join('')}</g>${twinkle}</svg>`);
  };
  game({
    id: 'be_beads', zone: 'math', rounds: 4, title: 'Xâu Vòng Teddy', icon: '📿', skill: 'toan.be_quyluat', color: '#ffd3e6',
    tile: p('M8 26Q50 104 92 26', 'none', `stroke="${K}" stroke-width="5" stroke-linecap="round"`) + [[10, 28], [27, 53], [50, 64], [73, 53], [90, 28]].map(([x, y], i) => T(`translate(${x - 15} ${y - 15}) scale(.3)`, B[i % 2 ? 'blue' : 'red'][2])).join(''),
    items: Object.fromEntries(Object.keys(P).map(k => [k, { lv: P[k].lv }])),
    bg: meadow('#ffe6f2', '#c9ec9c', '#9bd873'),
    css: `.BE-s{width:1000px;height:220px;display:block;overflow:visible;flex:none;animation:BK-in .5s backwards}.BE-s .bd,.BE-s .hole{transform-box:fill-box;transform-origin:50% 50%}
.BE-s .bd{transition:transform .18s}.BE-s .lit{transform:translateY(-16px) scale(1.24);filter:drop-shadow(0 0 9px #ffb800)}.BE-s .last{visibility:hidden}.BE-s .hole{animation:BE-q 1s ease-in-out infinite}
.BE-s.full .last{visibility:visible}.BE-s.full .hole{display:none}.BE-s.full{animation:BE-sw .6s ease-in-out}.BE-s.off{transition:transform .45s,opacity .45s;transform:translateY(150px) scale(.35);opacity:0}
.be_beads .BK-row{min-height:250px}.be_beads .BK-c{width:230px;height:236px}.be_beads .BK-c>svg{width:168px;height:168px}
.BE-w{width:450px}.BE-w .arm.l{animation:BK-al .5s infinite alternate}.BE-w .arm.r{animation:BK-ar .5s infinite alternate}
.BE-nk{transform-origin:100px 125px;animation:BE-nk 1.300s ease-out}.BE-tw{animation:BE-tw .8s ease-in-out infinite alternate}
@keyframes BE-q{50%{transform:scale(1.13)}}@keyframes BE-sw{30%{transform:rotate(1.500deg)}65%{transform:rotate(-1.500deg)}}
@keyframes BE-nk{0%{transform:translateY(-190px) scale(1.5);opacity:0}35%{transform:none;opacity:1}50%{transform:rotate(13deg)}67%{transform:rotate(-9deg)}84%{transform:rotate(4deg)}}
@keyframes BE-tw{from{transform:scale(.25) rotate(0)}to{transform:scale(1.15) rotate(40deg)}}`,
    hello: 'Mình xâu vòng tặng Teddy nhé. Con tìm hạt tiếp theo.', end: [EN('What a pretty necklace!'), 'Bean xâu vòng khéo quá!'],
    ask: () => [EN('What comes next?')], label: k => 'Lặp lại: ' + P[k].u.map(j => B[j][1].replace(/^(màu|quả|bạn|ngôi|trái|mặt) /, '')).join(', '),
    told: k => kinds(k).map(nextUp), lines: Object.keys(B).flatMap(j => [EN(word(j)), ...thats(j)]),
    card: k => {
      const seq = string(k), a = seq[seq.length - 1], o = G.shuffle(kinds(k).filter(j => j !== a))[0], why = [EN(word(a)), nextUp(a)];
      return { ask: [EN('What comes next?')], show: `<svg viewBox="0 0 1000 230" style="width:800px;height:184px;overflow:visible;display:block">${rope(seq)}</svg>`, opts: [{ html: svg(B[a][2], 140), ok: true }, { html: svg(B[o][2], 140) }], why, brief: why };
    },
    play: async (c, k, lv) => {
      const seq = string(k), n = seq.length - 1, ans = seq[n], ks = kinds(k), u = P[k].u.length;
      c.ear.onclick = null;
      c.main.innerHTML = `<svg viewBox="0 0 1000 220" class="BE-s">${rope(seq, 1)}</svg><div class="BK-row"></div>`;
      const line = c.main.firstChild, row = c.main.lastChild, steps = [...line.querySelectorAll('.bd')].map((e, i) => [e, word(seq[i]), TONE[ks.indexOf(seq[i])]]), last = steps.pop();
      await c.nap(500);
      await chant(c, steps);
      // thẻ: các hạt có trong vòng; từ mức 1 thêm cho đủ ba thẻ bằng một hạt cùng loại nhưng không có trong vòng
      const kin = [['red', 'blue', 'yellow', 'green'], ['star', 'heart', 'moon'], ['apple', 'banana', 'cake'], ['cat', 'duck', 'dog', 'fish', 'frog', 'pig']].find(g => g.includes(ans)).filter(j => !ks.includes(j));
      const btns = G.shuffle([...ks, ...G.shuffle(kin).slice(0, lv > 0 ? 3 - ks.length : 0)]).map((j, i) => { const b = G.el('button', 'BK-c', svg(B[j][2])); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      const first = await choose(c, ans, btns, [EN('What comes next?')], { wrong: thats }, steps);
      await fly(c, btns.find(b => b._k === ans), line.querySelector('.hole'));
      line.classList.add('full'); G.sfx('pop');
      await chant(c, [...steps, last].slice(n - n % u - (n % u ? 0 : u)));      // đọc lại lần lặp cuối, có hạt mới
      line.classList.add('off'); row.style.visibility = 'hidden'; await c.nap(420);
      c.host.style.visibility = 'hidden'; c.main.innerHTML = `<div class="BE-w">${wear(seq)}</div>`;
      [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => { if (c.alive()) note(f, .3, 'sine', .14); }, 420 + i * 110));
      await c.nap(500); await c.say(nextUp(ans)); await c.nap(900);
      c.main.innerHTML = ''; c.host.style.visibility = '';
      return first;
    },
  });
  function word(j) { return B[j][0].replace(/^an? /, ''); }

  // ---------- tàu số
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const COL = ['', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#ff7ab0', '#1fb6a6', '#e0533d', '#5a6ff0', '#b07a4a'];
  const wheel = (x, r = 10, css) => T(`translate(${x} ${100 - r})`, `<g ${css ? 'class="wh"' : ''}>${el(0, 0, r, r, '#5b5470')}${el(0, 0, r * .38, r * .38, '#ffd23f')}${p(`M0 ${-r + 2}V${-r * .4}M0 ${r - 2}V${r * .4}M${-r + 2} 0H${-r * .4}M${r - 2} 0H${r * .4}`, 'none', 'stroke="#fff" stroke-width="2"')}</g>`);
  // toa tàu, khung 100x100, bánh chạm đáy: chữ số to, chấm tròn để đếm được
  const wagon = (n, css) => p('M4 30h92v50q0 6-6 6H10q-6 0-6-6z', COL[n]) + `<rect x="13" y="32" width="74" height="48" rx="10" fill="#fffaf0"/>` + p('M0 24h100v9H0z', '#ffe9b0')
    + `<text x="50" y="${n > 5 ? 62 : 66}" text-anchor="middle" font-size="${n > 5 ? 38 : 42}" font-weight="900" fill="${COL[n]}" stroke="${K}" stroke-width="2.500" paint-order="stroke" font-family="'Baloo 2',Arial">${n}</text>`
    + Array.from({ length: n }, (_, i) => { const m = n > 5 && i >= 5 ? n - 5 : Math.min(n, 5), q = i % 5; return el(50 + (q - (m - 1) / 2) * 11, n > 5 ? (i < 5 ? 67.5 : 75.5) : 73.5, 3.2, 3.2, COL[n], N1); }).join('') + wheel(25, 10, css) + wheel(75, 10, css);
  const N1 = `stroke="${K}" stroke-width="1.200"`;
  const HOLE2 = `<path d="M4 26h92v54q0 6-6 6H10q-6 0-6-6z" fill="rgba(255,255,255,.7)" stroke="${K}" stroke-width="3" stroke-dasharray="9 6"/><text x="50" y="74" text-anchor="middle" font-size="50" font-weight="900" fill="${K}" font-family="'Baloo 2',Arial">?</text>`;
  // đầu tàu quay về bên trái, khung 130x130, bánh chạm đáy (y 130)
  const loco = css => p('M20 104L2 126h30z', '#ffd23f') + p('M80 28h42v84H80z', '#ff5a5a') + p('M88 40h27v30H88z', '#d8f1ff') + T('translate(88.500 41) scale(.26)', A.dog) + p('M72 16h56q4 0 4 6t-4 6H72q-4 0-4-6t4-6z', '#3f8cff')
    + p('M30 26h20l-4 30H34z', '#5b5470') + p('M25 16h30v12H25z', '#ffd23f') + p('M58 56q0-12 9-12t9 12z', '#ffd23f') + p('M30 54h52v58H30q-14-4-14-29t14-29z', '#ff7f6b') + p('M62 54v58', 'none') + p('M14 104h110v10H14z', '#3f8cff')
    + el(31, 76, 5, 6, K, '') + el(33, 74, 1.7, 1.7, '#fff', '') + el(50, 76, 5, 6, K, '') + el(52, 74, 1.7, 1.7, '#fff', '') + p('M33 88q7 8 15 0', '#ff9fb2') + T('translate(0 30)', wheel(42, 15, css) + wheel(74, 15, css) + wheel(108, 15, css));
  const RIDER = ['cat', 'duck', 'rabbit', 'pig', 'frog', 'lion', 'sheep', 'cow'];
  // cả đoàn tàu, khung 1000x330; đường ray ở y 310. rd: bạn thú trên mỗi toa
  const LW = 226, train = ([s, n, miss], rd, css) => {
    const step = (990 - LW) / n, z = (step - 9) / 100, C = c => (css ? `class="${c}"` : ''), bot = 304;
    const cars = Array.from({ length: n }, (_, i) => {
      const x = LW + 6 + i * step + 4, v = s + i, gap = v === miss, hook = p(`M${x - 14} ${bot - 26 * z}h20`, 'none', `stroke="${K}" stroke-width="8" stroke-linecap="round"`);
      const ride = T(`translate(${x + 22 * z} ${bot - 125 * z}) scale(${z * .56})`, `<g ${C('ride')}>${A[rd[i]]}</g>`), w = T(`translate(${x} ${bot - 100 * z}) scale(${z})`, wagon(v, css));
      return gap ? `<g ${C('gap')}>${T(`translate(${x} ${bot - 100 * z}) scale(${z})`, HOLE2 + `<rect ${C('spot')} width="100" height="100" fill="none"/>`)}</g>${css ? `<g class="car new">${ride}${hook}${w}</g>` : ''}` : `<g ${C('car')}>${ride}${hook}${w}</g>`;
    }).join('');
    return (css ? '<g class="tr">' : '<g>') + `${css ? [0, 1, 2].map(i => `<circle class="puff" cx="78" cy="30" r="26" fill="#fff" stroke="${K}" stroke-width="3" style="animation-delay:${i * .3}s"/>`).join('') : ''}${T(`translate(4 ${bot - 130 * 1.72}) scale(1.72)`, loco(css))}${cars}</g>`;
  };
  const rail = Array.from({ length: 40 }, (_, i) => p(`M${-380 + i * 48} 312h22v14h-22z`, '#b07a4a')).join('') + p('M-420 304H1600v9H-420z', '#c9cfdd');
  const I = {};
  ['1-4-2', '1-4-3', '1-4-4', '2-4-4', '2-4-5'].forEach(k => { I[k] = 0; });
  ['1-5-5', '2-5-6', '2-5-4', '3-5-5', '3-5-6', '3-5-7'].forEach(k => { I[k] = 1; });
  ['4-5-7', '4-5-8', '5-5-7', '5-5-8', '6-5-8', '6-5-9', '6-5-10'].forEach(k => { I[k] = 2; });
  const read = k => k.split('-').map(Number), is = j => [EN(`That's ${NUM[j]}.`), `Đây là số ${VN[j]}.`], MISS = EN('Which number is missing?');
  const near = (n, m, top) => G.shuffle(Array.from({ length: top }, (_, i) => i + 1).filter(x => x !== n && Math.abs(x - n) < 4)).slice(0, m);
  const chuff = () => noise(.16, 700, .3), whistle = () => { note(880, .5, 'triangle', .16); note(1108, .5, 'triangle', .12); };
  game({
    id: 'be_train', zone: 'math', rounds: 4, title: 'Tàu Số', icon: '🚂', skill: 'so.be_day', color: '#c9ecff',
    tile: T('translate(4 6) scale(.7)', loco()), items: Object.fromEntries(Object.keys(I).map(k => [k, { lv: I[k] }])),
    bg: meadow('#c4ecff', '#b2e394', '#8bd06b'),
    css: `.BT{width:1000px;height:330px;display:block;overflow:visible;flex:none}.BT .tr{animation:BT-in 1.500s ease-out backwards}.BT .new{visibility:hidden}.BT .gap{animation:BT-q 1s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
.BT .car,.BT .ride{transform-box:fill-box;transform-origin:50% 100%}.BT .lit{animation:BT-l .5s ease-in-out infinite alternate;filter:drop-shadow(0 0 10px #ffb800)}.BT .lit .ride{animation:BT-h .4s ease-out infinite}
.BT .wh{transform-box:fill-box;transform-origin:50% 50%}.BT .puff{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.BT.full .new{visibility:visible}.BT.full .gap{display:none}.BT.full .new:not(.lit){animation:BT-b .5s}
.BT.go .tr{animation:none;transform:translateX(-1420px);transition:transform 2.800s cubic-bezier(.5,0,.8,.7)}.BT.go .ride{animation:BT-h .4s ease-out infinite}.BT.go .wh{animation:BT-w .5s linear infinite}.BT.go .puff,.BT.come .puff{animation:BT-p .9s ease-out infinite}.BT.come .wh{animation:BT-w .5s linear infinite}
.be_train .BK-row{min-height:240px}.be_train .BK-c{width:226px;height:226px}.be_train .BK-c>svg{width:180px;height:180px;margin-top:-16px}
@keyframes BT-in{from{transform:translateX(1100px)}}@keyframes BT-q{50%{transform:scale(1.05)}}@keyframes BT-l{to{transform:scale(1.07)}}@keyframes BT-h{45%{transform:translateY(-22px)}}@keyframes BT-b{40%{transform:translateX(-10px)}70%{transform:translateX(5px)}}
@keyframes BT-w{to{transform:rotate(-360deg)}}@keyframes BT-p{0%{opacity:1;transform:scale(.4)}65%{opacity:.95}100%{opacity:0;transform:translate(110px,-90px) scale(1.7)}}`,
    hello: 'Tàu số sắp chạy rồi! Con tìm toa bị thiếu nhé.', end: [EN('All aboard! Choo choo!'), 'Bean lắp tàu giỏi quá!'],
    ask: () => [MISS], label: k => { const [s, n, m] = read(k); return `Số từ ${s} đến ${s + n - 1}, thiếu số ${m}`; },
    told: k => [EN(NUM[read(k)[2]]), `Số ${VN[read(k)[2]]}!`], lines: NUM.slice(1).flatMap((w, i) => [EN(w), ...is(i + 1)]),
    card: k => {
      const q = read(k), m = q[2], j = near(m, 1, [5, 7, 10][I[k]])[0], why = [EN(NUM[m]), `Số ${VN[m]}!`];
      return { ask: [MISS], show: `<svg viewBox="0 0 1000 330" style="width:780px;height:257px;overflow:visible;display:block">${train(q, RIDER)}</svg>`, opts: [{ html: svg(wagon(m), 150), ok: true }, { html: svg(wagon(j), 150) }], why, brief: why };
    },
    play: async (c, k, lv) => {
      const q = read(k), [s, n, miss] = q;
      c.ear.onclick = null;
      c.main.innerHTML = `<svg viewBox="0 0 1000 330" class="BT come">${rail}${train(q, G.shuffle(RIDER), 1)}</svg><div class="BK-row"></div>`;
      const t = c.main.firstChild, row = c.main.lastChild;
      for (let i = 0; i < 4; i++) { chuff(); await c.nap(380); }
      t.classList.remove('come');
      // toa thiếu: im lặng một nhịp, ô trống nhún lên
      const cars = [...t.querySelectorAll('.car')], tone = i => 440 * 2 ** ([0, 2, 4, 5, 7][i] / 12), full = cars.map((e, i) => [e, NUM[s + i], tone(i)]), steps = full.map((x, i) => (s + i === miss ? [t.querySelector('.gap'), '', tone(i)] : x));
      await chant(c, steps);
      const btns = [miss, ...near(miss, lv > 0 ? 2 : 1, [5, 7, 10][lv])].sort((a, b) => a - b).map((j, i) => { const b = G.el('button', 'BK-c', svg(wagon(j))); b._k = String(j); b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      const first = await choose(c, String(miss), btns, [MISS], { wrong: j => is(+j) }, steps);
      await fly(c, btns.find(b => b._k === String(miss)), t.querySelector('.spot'));
      t.classList.add('full'); noise(.09, 2200, .4); note(180, .15, 'square', .12); row.style.visibility = 'hidden';
      await c.nap(450);
      await chant(c, full);
      await c.say(`Số ${VN[miss]}!`);
      whistle(); await c.nap(550);
      t.classList.add('go');
      for (let i = 0, w = 420; i < 8; i++, w = Math.max(200, w - 50)) { chuff(); await c.nap(w); }
      await c.nap(500);
      return first;
    },
  });
})();


// ===== Trò của Bean: trồng cây thật từ hạt (cần hạt, nước, nắng), chậu cắt dọc để thấy hạt, rễ và củ trong đất =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_trongcay': 'Cây cần gì để lớn' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, W = (n, c = K) => S.replace('"3"', `"${n}"`).replace(K, c), GR = '#6cc94f', DK = '#4b8f3a';
  const face = (y, dx, r = 4.5) => [-1, 1].map(s => el(50 + s * dx, y, r, r * 1.2, K, '') + el(50 + s * dx + 1.4, y - 1.8, r * .35, r * .35, '#fff', '') + el(50 + s * (dx + 8), y + 9, 4, 2.6, '#ff9fb2', '')).join('') + p(`M43 ${y + 9}q7 8 14 0`);
  // ---------- hoa, quả, củ khung 100x100 (vẽ lên gói hạt và lên cây)
  const petals = n => Array.from({ length: n }, (_, i) => el(50, 15, 8.5, 14, '#ffd23f', `${S} transform="rotate(${i * 360 / n} 50 50)"`)).join('');
  Object.assign(A, {
    pl_sunflower: petals(12) + el(50, 50, 25, 25, '#a8682f') + face(46, 9, 3.6),
    pl_tomato: el(50, 57, 40, 35, '#ff4d3d') + el(28, 46, 6, 9, '#ff9a8c', '') + p('M50 26L46 10h8zM50 26Q38 14 24 22q8 10 18 9q-2 8 4 14q6-6 6-13q8 8 18 6q-2-10-12-11q8-2 14-8q-12-6-22 7z', GR) + face(60, 12),
    pl_strawberry: p('M50 24q42-8 40 22q-6 34-40 48Q16 80 10 46Q8 16 50 24z', '#ff3f56') + [[26, 44], [74, 44], [30, 66], [70, 66], [50, 80], [50, 38]].map(a => el(a[0], a[1], 2, 3, '#ffe27a', '')).join('') + p('M50 26Q34 34 20 22q12-8 22-4Q44 8 50 4q6 4 8 14q10-4 22 4q-14 12-30 4z', GR) + face(54, 11),
    pl_pumpkin: p('M44 28q-4-16 8-22l7 7q-6 4-3 15z', DK) + el(22, 60, 19, 29, '#ff9428') + el(78, 60, 19, 29, '#ff9428') + el(36, 59, 19, 33, '#ffa43c') + el(64, 59, 19, 33, '#ffa43c') + el(50, 59, 17, 34, '#ffb14f') + face(56, 13),
    pl_carrot: p('M50 26Q34 20 32 4q12 2 16 14q0-12 2-16q6 6 5 16q6-12 16-13q0 16-18 21z', GR) + p('M24 32q26-14 52 0q2 34-26 66q-28-32-26-66z', '#ff8c2f') + p('M27 66h11M72 56h-9M36 82h9', 'none', W(3, '#d9661a')) + face(44, 11, 4),
    pl_bean: T('rotate(-28 50 50)', p('M10 50Q4 44 6 36q8 0 14 6q30-14 60 0q10 4 12 12q-8 14-22 16q-24 6-46-4q-12-6-14-16z', '#8fdc5a') + [30, 50, 70].map(x => el(x, 54, 9, 9.5, '#5fb83c')).join('')),
    pl_can: p('M34 44Q8 34 8 58q2 24 32 18', 'none', W(12)) + p('M34 44Q8 34 8 58q2 24 32 18', 'none', W(6, '#3f8cff')) + p('M66 74L88 34l9 5L72 86z', '#5bb8f5') + p('M82 26l18 11l-5 8l-18-11z', '#ffd23f') + p('M32 38h38l6 50q0 6-6 6H32q-6 0-6-6z', '#5bb8f5') + p('M36 38q15-26 30 0', 'none', W(6)) + p('M51 54q-13 16-9 24q9 10 18 0q4-8-9-24z', '#fff'),
    pl_sun: Array.from({ length: 10 }, (_, i) => p('M43 20L50 1L57 20z', '#ffb12f', `${S} transform="rotate(${i * 36} 50 50)"`)).join('') + el(50, 50, 29, 29, '#ffdf3f') + face(45, 10),
    pl_car: p('M22 50q6-26 20-26h20q12 0 18 26z', '#d8f1ff') + p('M50 24v26') + p('M8 52q0-6 8-6h66q12 2 12 16v12H8z', '#ff5a5a') + el(28, 76, 12, 12, '#4a4460') + el(74, 76, 12, 12, '#4a4460') + el(28, 76, 5, 5, '#fff') + el(74, 76, 5, 5, '#fff') + el(89, 58, 4, 4, '#ffd23f'),
    pl_shoe: p('M12 26h28q4 16 22 22q30 4 30 24v6H10z', '#a77bff') + p('M8 76h86v6q0 6-6 6H14q-6 0-6-6z', '#fff') + p('M12 26h28l2 8H12z', '#fff') + p('M44 40l-10 8M52 46l-9 9M61 50l-7 10', 'none', W(5, '#fff')) + p('M74 56q4 10 18 10'),
  });
  const seedOne = (x, y, r = 0, c = '#d9a35c') => T(`translate(${x} ${y}) rotate(${r})`, p('M0-13Q11-2 9 7Q0 17-9 7Q-11-2 0-13z', c) + p('M-3-1q-2 5 0 8', 'none', W(2.4, '#fff3d6')));
  const packet = k => p('M20 8h60v80H20z', '#fff3d0') + p('M20 8h60v12H20z', '#ff8fab') + T('translate(27 23) scale(.46)', A['pl_' + k]) + seedOne(32, 82, -14) + seedOne(53, 85, 10) + seedOne(74, 81, 24);
  const TOOL = { seed: "a seed", water: 'a watering can', sun: 'the sun', car: 'a toy car', shoe: 'a shoe', cake: 'a cake' };
  const toolArt = (t, k) => t === 'seed' ? packet(k) : A[{ water: 'pl_can', sun: 'pl_sun', car: 'pl_car', shoe: 'pl_shoe', cake: 'cake' }[t]];
  const ASK = { seed: 'Put in the seed!', water: 'It needs water!', sun: 'It needs sun!' }, STEPS = ['seed', 'water', 'sun'], SILLY = ['car', 'shoe', 'cake'];
  const VI = { seed: 'Hạt giống nằm trong đất rồi.', water: 'Có nước, hạt nảy mầm!', sun: 'Có nắng, cây lớn cao!' };

  // ---------- cảnh 600x668: mặt đất ở y = 420, gốc cây ở x = 300
  const leaf = (x, y, r, len = 120, w = 52, c = GR) => T(`translate(${x} ${y}) rotate(${r})`, p(`M0 0Q${len * .35} ${-w} ${len} 0Q${len * .35} ${w} 0 0z`, c, W(4)) + p(`M8 0H${len * .74}`, 'none', W(3, DK)));
  const stalk = (d, n = 13) => p(d, 'none', W(n + 7)) + p(d, 'none', W(n, '#5fb040'));
  const pop = (s, d = 0) => `<g class="PL-pop" style="animation-delay:${d}s">${s}</g>`;
  const at = (k, x, y, w, r = 0) => T(`translate(${x - w / 2} ${y - w / 2}) rotate(${r} ${w / 2} ${w / 2}) scale(${w / 100})`, A['pl_' + k]);
  const tri = (x, y, r) => T(`translate(${x} ${y}) rotate(${r})`, leaf(0, 0, -150, 66, 40) + leaf(0, 0, -30, 66, 40) + leaf(0, 0, -90, 80, 46));
  const lobed = (x, y, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M0 46Q-22 58-50 40Q-76 16-54-8Q-52-42-22-38Q0-62 22-38Q52-42 54-8Q76 16 50 40Q22 58 0 46z', GR, W(4)) + p('M0 44V-26M0 20L-36-6M0 20L36-6', 'none', W(3, DK)));
  const feather = (x, r, h) => T(`translate(${x} 424) rotate(${r})`, stalk(`M0 0V${-h}`, 5) + [.35, .55, .75].map((f, i) => leaf(0, -h * f, -150, 50 - i * 8, 26) + leaf(0, -h * f, -30, 50 - i * 8, 26)).join('') + leaf(0, -h + 8, -90, 44, 26));
  const daisy = (x, y) => T(`translate(${x} ${y})`, [0, 72, 144, 216, 288].map(a => el(0, -13, 9, 11, '#fff', `${W(2.5)} transform="rotate(${a})"`)).join('') + el(0, 0, 8, 8, '#ffd23f'));
  const stake = (x, y) => p(`M${x} 440V${y}`, 'none', W(16)) + p(`M${x} 440V${y}`, 'none', W(9, '#d9a86a'));

  // g: thân lá, f: hoa quả (hiện sau), under: củ dưới đất, box: chỗ chạm [x, y, rộng, cao], nm: tên phần chính
  const P = {
    sunflower: { lv: 0, vi: 'hoa hướng dương', en: 'A sunflower!', nm: 'flower', done: 'Hoa hướng dương nở rồi!',
      g: stalk('M300 424Q292 300 300 130', 16) + leaf(296, 350, 200, 150, 66) + leaf(300, 330, -24, 150, 66), f: pop(at('sunflower', 300, 122, 220)), box: [195, 10, 210, 212], lf: [140, 238, 320, 150] },
    tomato: { lv: 0, vi: 'cây cà chua', en: 'Tomatoes!', nm: 'tomatoes', done: 'Cà chua chín đỏ rồi!',
      g: stake(326, 40) + stalk('M300 424Q310 260 300 60') + leaf(300, 366, 196, 140, 62) + leaf(302, 350, -18, 140, 62) + leaf(303, 84, 205, 92, 44) + leaf(303, 84, -30, 92, 44) + leaf(301, 66, -92, 60, 36) + stalk('M302 170Q250 130 214 150M302 150Q350 110 392 136', 6),
      f: pop(at('tomato', 210, 176, 112)) + pop(at('tomato', 394, 166, 112), .2) + pop(at('tomato', 302, 206, 104), .4), box: [148, 104, 308, 160], lf: [160, 282, 284, 132], top: [200, 0, 206, 90] },
    strawberry: { lv: 0, vi: 'cây dâu tây', en: 'Strawberries!', nm: 'strawberries', done: 'Dâu tây chín đỏ rồi!',
      g: stalk('M300 424Q280 300 206 236M300 424V200M300 424Q320 300 394 236M300 424Q230 330 196 318M300 424Q370 330 404 318', 7) + tri(200, 230, -22) + tri(400, 230, 22) + tri(300, 196, 0), f: pop(daisy(252, 240)) + pop(daisy(350, 240), .1) + pop(at('strawberry', 194, 352, 106), .2) + pop(at('strawberry', 406, 352, 106), .35) + pop(at('strawberry', 300, 350, 112), .5), box: [132, 288, 336, 130], lf: [130, 110, 340, 160] },
    pumpkin: { lv: 1, vi: 'cây bí đỏ', en: 'A pumpkin!', nm: 'pumpkin', done: 'Quả bí đỏ to quá!',
      g: stalk('M300 424Q200 330 190 210Q200 110 300 130Q370 150 384 210', 11) + p('M388 206q36 4 30 30q-20 14-24-6q4-12 16-4', 'none', W(5, DK)) + lobed(206, 176, .98) + lobed(300, 116, 1.15) + lobed(380, 176, .98), f: pop(at('pumpkin', 304, 322, 214)), box: [190, 236, 228, 186], lf: [130, 50, 320, 172] },
    carrot: { lv: 1, vi: 'cà rốt', en: 'A carrot!', nm: 'carrot', done: 'Củ cà rốt lớn trong đất!',
      g: feather(290, -34, 170) + feather(310, 34, 170) + feather(296, -14, 210) + feather(304, 14, 210) + feather(300, 0, 236), f: '',
      under: p('M240 432q60-26 120 0q6 90-60 194q-66-104-60-194z', '#ff8c2f', W(5)) + p('M246 500h24M352 482h-20M268 560h18M328 540h-14', 'none', W(4, '#d9661a')) + T('translate(220 396) scale(1.6)', face(44, 11, 4)), box: [216, 430, 168, 200], lf: [170, 150, 260, 258] },
    bean: { lv: 2, vi: 'cây đậu leo', en: 'Beans!', nm: 'beans', done: 'Cây đậu leo cao, có quả rồi!',
      g: stake(300, 8) + stalk('M290 424Q240 390 300 360Q356 330 300 296Q244 262 300 228Q356 196 300 162Q246 130 300 98Q346 70 304 40', 8) + stalk('M280 244Q246 222 232 228M322 244Q350 214 370 216M272 340Q250 318 234 324M328 338Q350 312 368 318', 4) + leaf(286, 146, 200, 108, 58) + leaf(314, 178, -14, 108, 58) + leaf(290, 86, 208, 100, 54) + leaf(318, 74, -26, 100, 54) + leaf(304, 44, -60, 56, 36),
      f: pop(at('bean', 214, 276, 128, -40)) + pop(at('bean', 388, 270, 128, 96), .2) + pop(at('bean', 218, 366, 116, -40), .35) + pop(at('bean', 384, 362, 116, 96), .5), box: [140, 214, 320, 200], lf: [176, 30, 248, 166] },
  };
  const ROOTBOX = [180, 470, 240, 154];
  const root1 = p('M300 512q-6 20 2 46M300 530q-14 6-20 20M301 536q14 6 18 18', 'none', W(6, '#fff0cf'));
  const root2 = ['M300 424V600', 'M300 470Q262 500 212 506', 'M300 462Q340 494 390 498', 'M300 510Q262 540 228 584', 'M300 510Q340 540 374 580', 'M300 552Q288 584 268 608', 'M300 552Q314 584 334 606'].map((d, i) => p(d, 'none', W(i ? 7 : 11, '#fff0cf'))).join('');
  const sprout = stalk('M300 500Q306 450 300 366', 10) + leaf(300, 370, 212, 82, 44) + leaf(300, 370, -32, 82, 44);
  const pot = p('M96 404h30v222q0 14 14 14h320q14 0 14-14V404h30l-22 236q-2 24-26 24H144q-24 0-26-24z', '#e07a4a', W(5)) + p('M84 396h48v34H92zM468 396h48l-8 34h-40z', '#f09463', W(5));
  const soil = p('M128 424Q210 408 300 414t172 10V640H128z', '#a8713f', W(4)) + p('M128 520q90-14 172 0t172-2V640H128z', '#8f5c30', '') + [[166, 470], [430, 460], [160, 580], [442, 560], [190, 612], [414, 616]].map(a => el(a[0], a[1], 8, 6, '#c99058', '')).join('');
  const L = (n, s = '') => `<g class="PL-${n}">${s}</g>`;
  // st 0: chậu trống có lỗ, 1: có hạt, 2: mầm, 3: cây đủ
  const scene = (k, st) => `<svg viewBox="0 0 600 668" class="PL-s">${L('sky', st > 2 ? T('translate(456 6) scale(1.3)', A.pl_sun) : '')}${soil}${L('wet')}${L('hole', st ? '' : p('M250 414Q264 510 300 514Q336 510 350 414z', '#5d3a1c', W(4)))}${L('root', st > 2 ? P[k].under || root2 : st > 1 ? root1 : '')}${L('seed', st === 1 || st === 2 ? T('translate(300 492) scale(1.7)', seedOne(0, 0)) : '')}${L('plant', st > 2 ? P[k].g : st > 1 ? sprout : '')}${L('fruit', st > 2 ? P[k].f : '')}${pot}${L('fx')}</svg>`;
  const still = (k, st, px) => scene(k, st).replace(/ class="[^"]*"/g, '').replace(/animation-delay:[^"]*/g, '').replace('viewBox="0 0 600 668"', `viewBox="70 320 460 350" style="height:${px}px;display:block"`);
  const cardStep = k => STEPS[Object.keys(P).indexOf(k) % 3];

  game({
    id: 'be_plant', title: 'Trồng Cây Cùng Bé', icon: '🌻', zone: 'world', skill: 'kh.be_trongcay', color: '#ffe79a', rounds: 3, items: Object.fromEntries(Object.keys(P).map(k => [k, { lv: P[k].lv }])),
    tile: p('M50 74V50', 'none', W(7, DK)) + T('translate(17 -4) scale(.66)', A.pl_sunflower) + p('M50 74Q30 74 24 60q20-2 26 14zM50 74q20 0 26-14q-20-2-26 14z', GR) + p('M26 74h48l-6 24H32z', '#e07a4a'),
    bg: meadow('#c9efff', '#b2e594', '#84cf66'),
    css: `.PL{position:relative;width:1000px;height:668px;flex:none}.PL-s{position:absolute;left:20px;top:0;width:600px;height:668px;overflow:visible}
.PL-tools{position:absolute;left:640px;top:0;width:230px;height:640px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}
.be_plant .PL-tools .BK-c{width:220px;height:220px;border-radius:38px;box-shadow:0 9px 0 ${K}}.be_plant .PL-tools .BK-c>svg{width:166px;height:166px}.be_plant .PL-tools.n3{gap:20px}.be_plant .PL-tools.n3 .BK-c{width:196px;height:192px}.be_plant .PL-tools.n3 .BK-c>svg{width:148px;height:148px}
.PL-tools.off{opacity:0;transition:opacity .3s;pointer-events:none}
.PL-pop{transform-box:fill-box;transform-origin:50% 60%;animation:PL-pop .7s cubic-bezier(.3,1.7,.5,1) backwards}
.PL-up{transform-origin:300px 424px;animation:PL-up 1.1s cubic-bezier(.3,1.5,.5,1) backwards}.PL-dn{transform-origin:300px 440px;animation:PL-up 1.1s ease-out backwards}
.PL-joy .PL-plant,.PL-joy .PL-fruit{transform-origin:300px 424px;animation:PL-sway .8s ease-in-out infinite alternate}
.PL-pk{animation:PL-pk 1.9s ease-in-out forwards;transform-origin:300px 120px}.PL-fall{animation:PL-fall .8s .8s cubic-bezier(.5,0,.9,.6) both}
.PL-can{transform-origin:150px 140px;animation:PL-can 2.7s ease-in-out forwards}.PL-drop{animation:PL-drop .7s linear 4 backwards}.PL-dark{animation:PL-dark 2.2s ease-out both}
.PL-sunin{animation:PL-sunin 1s cubic-bezier(.3,1.4,.5,1) backwards}.PL-spin{transform-box:fill-box;transform-origin:50% 50%;animation:PL-rock 1.6s ease-in-out infinite alternate}.PL-beam{animation:PL-beam 2.8s ease-in-out both}
.PL-fly{animation:PL-fly 3.4s ease-in-out both}.PL-flap{transform-box:fill-box;transform-origin:50% 50%;animation:PL-flap .18s linear infinite alternate}
.PL-t{position:absolute;padding:0;background:rgba(255,255,255,.12);border:6px dashed rgba(255,255,255,.95);border-radius:44px;outline:3px solid rgba(43,33,64,.35);animation:BK-in .4s backwards}.be_plant .PL-t.ok{background:rgba(255,223,63,.35);border:6px solid #ffd23f}.be_plant .PL-t.gone{opacity:0!important}
@keyframes PL-pop{from{transform:scale(0)}}@keyframes PL-up{from{transform:scale(.2,.05)}}@keyframes PL-sway{from{transform:rotate(-2.500deg)}to{transform:rotate(2.500deg)}}
@keyframes PL-pk{0%{transform:translate(260px,60px) scale(.5);opacity:0}25%{transform:none;opacity:1}42%,80%{transform:rotate(155deg)}100%{transform:rotate(155deg) scale(.6);opacity:0}}
@keyframes PL-fall{0%{transform:translateY(-300px);opacity:0}8%{opacity:1}100%{transform:none}}
@keyframes PL-can{0%{transform:translate(300px,40px) scale(.6);opacity:0}20%{transform:none;opacity:1}32%,85%{transform:rotate(28deg)}100%{transform:rotate(0) translateY(-40px);opacity:0}}
@keyframes PL-drop{0%{transform:translateY(0);opacity:1}90%{opacity:1}100%{transform:translateY(210px);opacity:0}}@keyframes PL-dark{from{opacity:0}to{opacity:.4}}
@keyframes PL-sunin{from{transform:translate(120px,-160px) scale(.6)}}@keyframes PL-rock{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}@keyframes PL-beam{0%,100%{opacity:0}25%,75%{opacity:.6}50%{opacity:.35}}
@keyframes PL-fly{0%{transform:translate(620px,60px)}40%{transform:translate(440px,240px)}70%{transform:translate(110px,150px)}100%{transform:translate(20px,40px)}}@keyframes PL-flap{to{transform:scaleX(.45)}}`,
    hello: 'Mình cùng trồng cây nhé! Con nghe xem cây cần gì.', end: [EN('Our plants are so big!'), 'Có đất, nước và nắng, cây mới lớn được.'],
    label: k => 'Trồng ' + P[k].vi, told: k => [EN(P[k].en), P[k].done],
    lines: [...STEPS.flatMap(s => [EN(ASK[s]), VI[s]]), ...Object.values(TOOL).map(t => EN(`That's ${t}!`)), ...Object.values(P).flatMap(x => [`Mình trồng ${x.vi} nhé!`, EN(`Touch the ${x.nm}!`), EN(`The ${x.nm}!`)]), ...['leaves', 'roots'].flatMap(x => [EN(`Touch the ${x}!`), EN(`The ${x}!`)])],
    card: k => { const s = cardStep(k); return { ask: [EN(ASK[s])], show: still(k, STEPS.indexOf(s), 260), opts: [{ html: svg(toolArt(s, k), 150), ok: true }, { html: svg(toolArt('shoe'), 150) }], why: [VI[s]], brief: [VI[s]] }; },

    play: async (c, k, lv) => {
      const box = G.el('div', 'PL', scene(k, 0)); c.main.appendChild(box);
      const s = box.firstElementChild, q = n => s.querySelector('.PL-' + n), put = (n, h) => { q(n).innerHTML = h; };
      const tune = a => a.forEach((f, i) => setTimeout(() => c.alive() && note(f, .3, 'triangle', .25), i * 130));
      // mỗi thứ bé chọn làm việc thật trên chậu cây
      const act = {
        seed: async () => {
          put('fx', `<g class="PL-pk">${T('translate(225 45) scale(1.5)', packet(k))}</g>`);
          await c.nap(120); put('seed', `<g class="PL-fall">${T('translate(300 492) scale(1.7)', seedOne(0, 0))}</g>`);
          await c.nap(1450); G.sfx('pop'); await c.nap(250); put('hole', ''); put('fx', ''); note(220, .2, 'sine', .3); await c.nap(200);
        },
        water: async () => {
          put('fx', [0, 1, 2, 3, 4, 5].map(i => `<g class="PL-drop" style="animation-delay:${.8 + i * .11}s"><g transform="translate(${276 + (i * 29) % 62} 196)">${p('M0-14Q-12 4-8 10q8 9 16 0Q12 4 0-14z', '#5bb8f5')}</g></g>`).join('') + `<g class="PL-can">${T('translate(50 40) scale(2)', A.pl_can)}</g>`);
          await c.nap(800); noise(1.8, 2600, .12); put('wet', `<g class="PL-dark">${p('M160 420Q300 400 440 422Q430 560 300 580Q170 560 160 420z', '#4d2e14', '')}</g>`);
          await c.nap(1900); put('fx', ''); put('root', `<g class="PL-dn">${root1}</g>`); await c.nap(350); put('plant', `<g class="PL-up">${sprout}</g>`); tune([392, 523, 659]); await c.nap(1000);
        },
        sun: async () => {
          put('sky', `<g class="PL-sunin"><g class="PL-spin">${T('translate(456 6) scale(1.3)', A.pl_sun)}</g></g>`); await c.nap(700);
          put('fx', `<g class="PL-beam">${p('M470 110L150 330L200 424H400L500 140z', '#fff08a', '')}</g>`); tune([523, 587, 659, 784]); await c.nap(900);
          put('seed', ''); put('root', `<g class="PL-dn">${P[k].under || root2}</g>`); put('plant', `<g class="PL-up">${P[k].g}</g>`); note(262, .9, 'sine', .25, 784); await c.nap(1200);
          put('fruit', P[k].f); G.sfx('star'); await c.nap(900); put('fx', '');
        },
      };
      await c.say(`Mình trồng ${P[k].vi} nhé!`);
      let first = true;
      for (const [i, step] of STEPS.entries()) {
        const silly = G.shuffle(SILLY), others = G.shuffle(STEPS.filter(x => x !== step));
        const list = G.shuffle([step, ...(lv > 1 ? others : lv ? [silly[0], others[0]] : [silly[0]])]);
        const col = G.el('div', 'PL-tools n' + list.length); box.appendChild(col);
        const btns = list.map((t, j) => { const b = G.el('button', 'BK-c', svg(toolArt(t, k))); b._k = t; b.style.animationDelay = j * .12 + 's'; col.appendChild(b); return b; });
        // cả cây chỉ ghi sổ một lần, ở c.good bên dưới
        first = await c.choose(step, btns, [EN(ASK[step])], { q: null, soft: true, wrong: j => [EN(`That's ${TOOL[j]}!`)] }) && first;
        await c.nap(450); col.classList.add('off'); await act[step](); await c.say(VI[step]); col.remove();
      }
      if (lv) {
        const parts = { [P[k].nm]: P[k].box, leaves: P[k].lf, ...(P[k].under ? {} : { roots: ROOTBOX }) }, ask = G.shuffle(Object.keys(parts))[0];
        const bs = Object.keys(parts).map(n => { const b = G.el('button', 'PL-t'), r = parts[n]; b._k = n; b.style.cssText = `left:${r[0] + 20}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`; box.appendChild(b); return b; });
        // ngọn cà chua cũng là lá: chạm vào ngọn tính như chạm chỗ lá
        if (P[k].top) { const r = P[k].top, d = G.el('div'); d.style.cssText = `position:absolute;left:${r[0] + 20}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`; d.onclick = () => bs.find(b => b._k === 'leaves').click(); box.appendChild(d); }
        await c.choose(ask, bs, [EN(`Touch the ${ask}!`)], { q: null, soft: true, wrong: j => [EN(`The ${j}!`)] });
        await c.say(EN(`The ${ask}!`)); bs.forEach(b => b.remove());
      }
      s.classList.add('PL-joy'); put('fx', `<g class="PL-fly"><g class="PL-flap">${T('scale(.8)', A.butterfly)}</g></g>`); G.burst();
      await c.good(k, first); await c.say([EN(P[k].en), P[k].done]); await c.nap(700);
      return first;
    },
  });
})();


// ===== Trò của Bean: chia đều đồ ăn ở bữa picnic của Teddy (be_share) =====
// Chạm đĩa của bạn nào thì một miếng nhảy từ khay sang đĩa đó. Bạn đang có nhiều hơn thì lắc đầu nhường, miếng bánh về lại khay.
(function () {
  const { EN, game, meadow, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_chiadeu': 'Chia đều' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, NUM = ['', 'One!', 'Two!', 'Three!'], N = '';
  const FOOD = {
    cookie: ['cookies', 'bánh quy', el(50, 50, 42, 41, '#e0a458') + el(46, 44, 30, 26, '#efbd78', N) + [[34, 34, 7], [60, 28, 6], [72, 52, 7], [48, 54, 7], [28, 60, 6], [56, 76, 7]].map(a => el(a[0], a[1], a[2], a[2] * .85, '#5b3320', N)).join('')],
    berry: ['strawberries', 'dâu tây', p('M50 94Q12 70 14 40q4-18 36-14q32-4 36 14q2 30-36 54z', '#ff4560') + p('M50 30q-14 10-28 0q8-12 20-12q2-8 8-12q6 4 8 12q12 0 20 12q-14 10-28 0z', '#5fbf47') + [[32, 48], [50, 46], [68, 48], [40, 62], [60, 62], [50, 77]].map(a => el(a[0], a[1], 2.2, 3.4, '#ffe08a', N)).join('')],
    cup: ['cupcakes', 'bánh kem', p('M22 54h56l-9 38H31z', '#6cc8f7') + p('M36 56l4 34M50 56v34M64 56l-4 34') + p('M16 56q-6-16 12-19q0-18 22-18t22 18q18 3 12 19q-8 8-17 1q-8 8-17 0q-9 8-17 0q-10 7-18-1z', '#ffb3d0') + el(50, 15, 9, 9, '#ff4d4d') + p('M34 40l4 4M52 32l5-2M64 45l4-4', 'none', S.replace('"3"', '"4"').replace(K, '#fff'))],
  };
  // bạn: hình, [tầm mắt, khoảng mắt, tầm miệng], màu thẻ
  const PAL = [['rabbit', 57, 14, 76, '#ffe3ee'], ['cat', 50, 14, 67, '#fff0cf'], ['dog', 46, 14, 71, '#dff1ff']];
  const look = ([, y, dx]) => [-1, 1].map(s => el(50 + s * dx, y - 1, 8.5, 9.5, '#fff') + el(50 + s * dx, y - 4, 5, 5.5, K, N) + el(50 + s * dx + 1.8, y - 6.5, 1.9, 1.9, '#fff', N)).join('');
  const PLATE = `<svg viewBox="0 0 240 96" class="SH-p">${el(120, 54, 114, 38, '#c9d6e6')}${el(120, 46, 114, 38, '#fff')}${el(120, 44, 80, 24, '#eaf2fb', 'stroke="#c2d2e4" stroke-width="3"')}</svg>`;
  const Q = {};                                                      // khoá: số bạn, số miếng, món
  for (const [f, n, a, lv] of [[2, 2, 'cookie', 0], [2, 2, 'berry', 0], [2, 4, 'cup', 0], [2, 4, 'cookie', 1], [2, 6, 'berry', 1], [2, 6, 'cup', 1], [3, 3, 'cup', 2], [3, 6, 'cookie', 2], [3, 6, 'berry', 2]]) Q[`${f}_${n}_${a}`] = { f, n, a, lv };
  const ask = k => [EN(`Share the ${FOOD[Q[k].a][0]}!`)], SAME = EN('The same! Fair!'), FAIR = f => (f === 2 ? 'Hai' : 'Ba') + ' bạn được bằng nhau.';
  const FOR = EN('One for you!'), NO = EN('No, thank you!'), ME = EN('Me too, please!'), YUM = EN('Yum, yum, yum!'), TIP = 'Con chạm vào đĩa này nhé.';

  // tranh trên thẻ ôn: mỗi hàng một bạn với đĩa của bạn ấy
  const rows = (list, a, e) => {
    const h = 100 / list.length, z = Math.min(h * .8, 34);
    return `<svg viewBox="0 0 100 100" style="width:190px;height:190px;overflow:visible;display:block">${list.map((n, i) => {
      const y = h * (i + .5), s = e > 2 ? 15 : 19;
      return T(`translate(0 ${y - z / 2}) scale(${z / 100})`, A[PAL[i][0]]) + `<ellipse cx="68" cy="${y + 5}" rx="32" ry="${Math.min(11, h * .28)}" fill="#fff" stroke="${K}" stroke-width="1.6"/>` + Array.from({ length: n }, (_, j) => T(`translate(${68 + (j - (n - 1) / 2) * s - s / 2} ${y + 2 - s / 2}) scale(${s / 100})`, FOOD[a][2])).join('');
    }).join('')}</svg>`;
  };

  game({
    id: 'be_share', title: 'Chia Đều Cho Bạn', icon: '🍪', zone: 'math', skill: 'toan.be_chiadeu', color: '#ffe0b0', rounds: 3,
    tile: T('translate(0 4) scale(.46)', A.rabbit) + T('translate(54 4) scale(.46)', A.cat) + el(24, 76, 23, 13, '#fff') + el(76, 76, 23, 13, '#fff') + T('translate(9 55) scale(.3)', FOOD.cookie[2]) + T('translate(61 55) scale(.3)', FOOD.cookie[2]),
    items: Q, bg: meadow('#c8ecff', '#a9e288', '#86d468'),
    css: `.SH{position:relative;width:1000px;height:640px;flex:none}
.SH-t{position:absolute;top:6px;height:172px;border-radius:46px;background:#d99a5b;border:7px solid ${K};box-shadow:0 10px 0 #9c6430,0 10px 0 7px ${K};box-sizing:border-box}.SH-t::after{content:"";position:absolute;inset:14px;border-radius:30px;background:#f3c58d}
.SH-f{position:absolute;top:226px;height:396px;border-radius:44px;border:7px solid ${K};box-shadow:0 10px 0 ${K};padding:0;box-sizing:border-box;animation:BK-in .5s backwards}
.SH-h{position:absolute;left:50%;top:22px;width:200px;height:200px;margin-left:-100px;transform-origin:50% 80%}.SH-h svg{width:100%;height:100%;overflow:visible;display:block}
.SH-p{position:absolute;left:50%;bottom:14px;width:236px;height:94px;margin-left:-118px;overflow:visible}.SH.two .SH-p{width:310px;height:124px;margin-left:-155px;bottom:4px}
.SH-h .lk,.SH-h .mo{opacity:0}.SH-f.want .lk{opacity:1}
.SH-f.want{animation:SH-glow .9s ease-in-out infinite}.SH-f.want .SH-h{animation:SH-up .9s ease-in-out infinite}
.SH-b{position:absolute;right:-12px;top:-34px;width:88px;height:88px;border-radius:50%;background:#fff;border:5px solid ${K};display:none;align-items:center;justify-content:center;box-sizing:border-box}.SH-b svg{width:56px;height:56px}.SH-b::after{content:"";position:absolute;left:-10px;bottom:-10px;width:18px;height:18px;border-radius:50%;background:#fff;border:4px solid ${K}}
.SH-f.want .SH-b{display:flex}
.SH-f.no .SH-h{animation:SH-no .9s ease-in-out}.SH-f.yes .SH-h{animation:SH-yes .6s ease-out}.SH-f.now{background:#d9ffc9!important}
.SH-f.eat .SH-h{animation:SH-yes .45s ease-out infinite}.SH-f.eat .mo{opacity:1;transform-box:fill-box;transform-origin:50% 0;animation:SH-mo .3s ease-in-out infinite alternate}
.SH-c{position:absolute;pointer-events:none;z-index:20}.SH-c svg{width:100%;height:100%;display:block;overflow:visible}.SH-c.pop svg{animation:SH-pop .5s}
.SH-w{position:absolute;left:0;right:0;top:34px;text-align:center;z-index:22}.SH-w .BK-word{display:inline-block}
.SH .BK-hand{z-index:41}
@keyframes SH-glow{50%{box-shadow:0 0 0 14px #ffd23f,0 10px 0 ${K}}}@keyframes SH-up{50%{transform:translateY(-10px) rotate(-4deg)}}
@keyframes SH-no{20%,60%{transform:rotate(-12deg)}40%,80%{transform:rotate(12deg)}}@keyframes SH-yes{45%{transform:translateY(-16px) scale(1.05)}}
@keyframes SH-mo{from{transform:scaleY(.35)}}@keyframes SH-pop{45%{transform:scale(1.4)}}`,
    hello: 'Teddy đi picnic cùng các bạn. Con chạm vào đĩa để chia đều cho mọi bạn nhé.', end: [EN('We share! Thank you!'), 'Bean chia đều cho các bạn, vui quá!'],
    ask, label: k => `Chia đều ${Q[k].n} ${FOOD[Q[k].a][1]} cho ${Q[k].f} bạn`, told: k => [SAME, FAIR(Q[k].f)],
    lines: [EN('Which one is fair?'), FOR, NO, ME, YUM, TIP, ...NUM.slice(1).map(EN)],
    card: k => {
      const { f, n, a } = Q[k], e = n / f, un = Array(f).fill(e), i = G.shuffle(un.map((_, j) => j)); un[i[0]]++; un[i[1]]--;
      return { ask: [EN('Which one is fair?')], show: G.BK.svg('teddy_wow', 170), opts: [{ html: rows(Array(f).fill(e), a, e), ok: true }, { html: rows(un, a, e) }], why: [SAME, FAIR(f)], brief: [SAME, FAIR(f)] };
    },
    play: async (c, k) => {
      const { f, n, a } = Q[k], per = n / f, W = f === 2 ? 340 : 250, gap = f === 2 ? 60 : 18, x0 = (1000 - f * W - (f - 1) * gap) / 2, Z = per > 2 ? 86 : f === 2 ? 92 : 88, pic = `<svg viewBox="0 0 100 100">${FOOD[a][2]}</svg>`;
      const box = G.el('div', 'SH' + (f === 2 ? ' two' : '')), tw = Math.max(400, n * 102 + 70), tray = G.el('div', 'SH-t'); tray.style.cssText = `left:${(1000 - tw) / 2}px;width:${tw}px`; box.appendChild(tray); c.main.appendChild(box);
      const have = Array(f).fill(0), on = have.map(() => []);
      const pals = PAL.slice(0, f).map((q, i) => {
        const b = G.el('button', 'SH-f', `<div class="SH-h"><svg viewBox="0 0 100 100">${A[q[0]]}<g class="lk">${look(q)}</g><g class="mo">${el(50, q[3] + 3, 9, 8, '#b8324a')}</g></svg></div>${PLATE}<div class="SH-b">${pic}</div>`);
        b.style.cssText = `left:${x0 + i * (W + gap)}px;width:${W}px;background:${q[4]};animation-delay:${i * .12}s`; b.setAttribute('aria-label', q[0]); box.appendChild(b); return b;
      });
      const put = (t, x, y) => { t._p = [x, y]; t.style.cssText = `left:${x - Z / 2}px;top:${y - Z / 2}px;width:${Z}px;height:${Z}px`; };
      const hop = (t, x, y, ms = 520) => { const [ox, oy] = t._p; put(t, x, y); G.sfx('pop'); t.animate([{ transform: `translate(${ox - x}px,${oy - y}px)` }, { transform: `translate(${(ox - x) / 2}px,${Math.min(0, oy - y) / 2 - 70}px) scale(1.2)`, offset: .5 }, { transform: 'none' }], { duration: ms, easing: 'ease-in-out' }); return c.nap(ms); };
      const heap = Array.from({ length: n }, (_, i) => { const t = G.el('div', 'SH-c', pic); put(t, 500 + (i - (n - 1) / 2) * 102, 92); box.appendChild(t); return t; });
      const spot = (i, j) => [x0 + i * (W + gap) + W / 2 + (j - (per - 1) / 2) * (per > 2 ? 86 : Z + 6), 536];
      const re = (b, cls) => { pals.forEach(x => x.classList.remove('no', 'yes')); void b.offsetWidth; b.classList.add(cls); };
      const low = () => Math.min(...have), needy = () => pals.filter((_, i) => have[i] === low());
      let hand = null, turn = null, no = 0;
      const noHand = () => { if (hand) hand.remove(); hand = null; };
      const point = () => { noHand(); const b = needy()[0]; hand = G.el('div', 'BK-hand', '👆'); hand.style.cssText = `left:${b.offsetLeft + b.offsetWidth / 2 - 20}px;top:530px`; box.appendChild(hand); };
      const mark = () => { const hi = Math.max(...have); pals.forEach((b, i) => { b.style.animationDelay = ''; b.classList.toggle('want', have[i] < hi); }); };
      // chờ một lần chạm; ngồi yên thì nhắc, tối đa hai lần. Chạm lúc đang bận thì bỏ qua
      let nags = 0;
      const wait = () => new Promise(r => {
        const idle = nags < 2 ? setTimeout(() => turn && turn('idle'), 7000) : 0;
        needy().forEach(b => { b.dataset.count = 1; });
        turn = v => { turn = null; clearTimeout(idle); pals.forEach(b => { delete b.dataset.count; }); r(v); };
      });
      const tap = v => () => { if (turn) turn(v); };
      [...pals, c.ear, tray].forEach((b, i) => { b.onclick = tap(i < f ? i : i === f ? 'ear' : 'idle'); b.onpointerup = e => { if (!e.isPrimary) b.onclick(); }; });
      c.ear.disabled = false; c.ear.classList.remove('g-locked');

      await c.say(ask(k));
      while (heap.length) {
        const i = await c.guard(wait());
        if (typeof i !== 'number') { if (i === 'idle') { nags++; point(); await c.say([...ask(k), TIP]); } else await c.say(ask(k)); continue; }
        noHand(); const t = heap[heap.length - 1], [x, y] = t._p;
        if (have[i] > low()) {                                       // bạn này đang nhiều hơn: lắc đầu nhường
          no++; await hop(t, spot(i, 0)[0], 420); re(pals[i], 'no'); await c.say(NO); await hop(t, x, y); await c.say(ME); if (no > 1) point(); continue;
        }
        heap.pop(); have[i]++; on[i].push(t); mark(); re(pals[i], 'yes');
        await Promise.all([hop(t, ...spot(i, have[i] - 1)), c.say(FOR)]);
      }
      c.ear.onclick = c.ear.onpointerup = null; await c.nap(250);
      for (let i = 0; i < f; i++) {                                  // đếm từng đĩa
        pals[i].classList.add('now');
        for (let j = 0; j < per; j++) { on[i][j].classList.add('pop'); G.sfx('tap'); await c.say(EN(NUM[j + 1])); await c.nap(150); }
      }
      tray.style.visibility = 'hidden'; box.appendChild(G.el('div', 'SH-w', '<div class="BK-word">The same!</div>'));
      await c.say(SAME); await c.good(k, no < 2); await c.say(FAIR(f));
      pals.forEach(b => b.classList.add('eat'));                     // cả nhóm cùng ăn
      const yum = c.say(YUM); yum.catch(() => {});
      for (let j = per - 1; j >= 0; j--) {
        on.forEach((l, i) => { const t = l[j], [tx, ty] = t._p, mx = spot(i, (per - 1) / 2)[0]; t.animate([{ transform: 'none' }, { transform: `translate(${mx - tx}px,${400 - ty}px) scale(.75)`, offset: .6 }, { transform: `translate(${mx - tx}px,${400 - ty}px) scale(0)` }], { duration: 700, easing: 'ease-in-out', fill: 'forwards' }); });
        await c.nap(450); G.BK.noise(.12, 900, .25); await c.nap(300);
      }
      await yum; await c.nap(500);
      return no < 2;
    },
  });
})();


// ===== Đàn Của Teddy: đàn gõ cầu vồng, Teddy chơi trước, bé chạm từng thanh sáng theo nhịp của mình, rồi cả đàn hoà nhạc =====
(function () {
  const { A, S, K, EN, el, p, svg, game, meadow, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_amnhac': 'Nghe nhạc, giữ nhịp' });

  // sáu thanh: đô rê mi fa son la (quãng tám 5, nghe rõ trên loa máy tính bảng)
  const HZ = [523.25, 587.33, 659.25, 698.46, 783.99, 880], COL = ['#ff5a5a', '#ff9a2f', '#ffd83d', '#5fca54', '#4aa8f5', '#a77bf0'], WHO = ['rabbit', 'frog', 'pig', 'cat', 'lion', 'duck'];
  // bài dân gian: tên, mức, bậc âm (1 = đô … 6 = la), trường độ tính bằng phách, ms mỗi phách, số nốt bé chơi ở mức 0 (cuối câu đầu)
  const T = {
    twinkle: ['Twinkle, twinkle!', 'Twinkle Twinkle', 0, '11556654433221', [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2], 520, 7],
    row: ['Row, row, row your boat!', 'Row Your Boat', 0, '1112332345', [1, 1, 2 / 3, 1 / 3, 1, 2 / 3, 1 / 3, 2 / 3, 1 / 3, 2], 740, 10],
    mary: ['Mary had a little lamb!', 'Mary Had a Little Lamb', 0, '3212333222355', [1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2], 480, 7],
    farm: ['Old MacDonald!', 'Old MacDonald', 1, '444122166554', [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 3], 460, 12],
    jacques: ['Frère Jacques!', 'Frère Jacques', 1, '12311231345345', [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2], 480, 14],
    london: ['London Bridge!', 'London Bridge', 2, '5654345234345', [1.5, .5, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2], 480, 13],
  };
  const ding = i => { const f = HZ[i]; note(f, 1.1, 'sine', .34); note(f * 2, .5, 'triangle', .07); note(f * 4, .22, 'sine', .1); noise(.025, 3200, .12); };
  const boom = strong => { note(strong ? 150 : 210, .16, 'sine', strong ? .3 : .16, 60); noise(.05, 5200, .05); };

  const XYLO = p('M4 28L96 38M4 74L96 64', 'none', S.replace('"3"', '"7"').replace(K, '#a86c36')) + COL.map((c, i) => `<rect x="${3 + i * 16}" y="${12 + i * 4}" width="14" height="${78 - i * 8}" rx="5" fill="${c}" ${S}/>`).join('') + p('M40 96L70 56', 'none', S.replace('"3"', '"6"').replace(K, '#8a5a34')) + el(72, 53, 9, 9, '#fffaf0');
  // đồ có tiếng nhạc, cho thẻ ôn
  const TOY = {
    twinkle: XYLO,
    row: p('M10 34v40q0 16 40 16t40-16V34z', '#ff5a5a') + p('M10 44l20 40l20-34l20 34l20-40', 'none', S.replace(K, '#ffd23f').replace('"3"', '"5"')) + p('M10 34v40q0 16 40 16t40-16V34') + el(50, 34, 40, 15, '#fff6e4') + p('M22 6l24 26M80 4L56 30', 'none', S.replace('"3"', '"6"').replace(K, '#8a5a34')),
    mary: el(50, 84, 10, 9, '#ff9a2f') + p('M50 12q26 4 27 36q0 18 11 30H12q11-12 11-30q1-32 27-36z', '#ffd23f') + el(50, 11, 7, 7, '#ffd23f') + p('M34 36q2-10 9-14', 'none', S.replace(K, '#fff').replace('"3"', '"5"')),
    farm: p('M56 46L82 8l10 7L66 54z', '#8a5a34') + p('M62 34Q46 30 40 46Q14 46 14 70q2 24 28 24q22-2 24-24q14-10 8-24z', '#ff9f43') + el(46, 66, 10, 10, '#5b3a22') + p('M42 70L84 12', 'none', S.replace(K, '#fff').replace('"3"', '"2"')) + p('M30 78l14 10', 'none', S.replace('"3"', '"5"')),
    jacques: p('M8 24h84v56q0 6-6 6H14q-6 0-6-6z', '#ff7fa8') + p('M14 44h72v36H14z', '#fff') + p('M32 44v36M50 44v36M68 44v36') + [32, 50, 68].map(x => p(`M${x - 5} 44h10v20h-10z`, K)).join('') + p('M18 34h20', 'none', S.replace(K, '#ffd23f').replace('"3"', '"5"')),
    london: p('M52 54L82 86', 'none', S.replace('"3"', '"12"')) + p('M52 54L82 86', 'none', S.replace('"3"', '"6"').replace(K, '#8a5a34')) + el(38, 38, 30, 30, '#4aa8f5') + p('M10 32q28 14 56 0M12 48q26 12 52 0', 'none', S.replace(K, '#ffd23f').replace('"3"', '"5"')) + el(38, 38, 30, 30, 'none'),
  };
  const NOT = { twinkle: 'apple', row: 'bed', mary: 'soap', farm: 'umbrella', jacques: 'bread', london: 'ball' };
  const MUSIC = [EN('Which one makes music?')];

  const W = 145, GAP = 14, X0 = 30, MID = 290, hOf = i => 540 - i * 28, xOf = i => X0 + i * (W + GAP);
  const RAIL = `<svg class="BS-rail" viewBox="0 0 1000 580"><path d="M4 92L996 158M4 488L996 422" stroke="${K}" stroke-width="42" stroke-linecap="round"/><path d="M4 92L996 158M4 488L996 422" stroke="#c98a4b" stroke-width="30" stroke-linecap="round"/></svg>`;
  const MALLET = `<svg viewBox="0 0 120 200">${`<path d="M44 40L98 186" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M44 40L98 186" stroke="#a86c36" stroke-width="13" stroke-linecap="round"/><circle cx="40" cy="36" r="30" fill="#fffaf0" stroke="${K}" stroke-width="6"/><circle cx="31" cy="27" r="7" fill="#ffd0dc"/>`}</svg>`;
  const WORM = `<svg viewBox="0 0 100 100"><path d="M34 24q-4-16-16-18M66 24q4-16 16-18" ${S.replace('"3"', '"5"')} fill="none"/><circle cx="18" cy="8" r="7" fill="#ff5a5a"/><circle cx="82" cy="8" r="7" fill="#ff5a5a"/>${el(50, 56, 40, 38, '#8fdc6a', S.replace('"3"', '"6"'))}<circle cx="36" cy="50" r="6" fill="${K}"/><circle cx="64" cy="50" r="6" fill="${K}"/><path d="M36 66q14 14 28 0" ${S.replace('"3"', '"5"')} fill="none"/></svg>`;
  const css = `
.BS{position:relative;width:1000px;height:668px;flex:none}
.BS-rail{position:absolute;left:0;top:0;width:1000px;height:580px;overflow:visible}
.BS-b{position:absolute;width:${W}px;padding:0;border:7px solid ${K};border-radius:38px;box-shadow:0 10px 0 ${K};display:flex;align-items:center;justify-content:center;touch-action:none;-webkit-tap-highlight-color:transparent}
.BS-b::before,.BS-b::after{content:"";position:absolute;left:50%;width:18px;height:18px;margin-left:-13px;border-radius:50%;background:#fffaf0;border:4px solid ${K}}.BS-b::before{top:18px}.BS-b::after{bottom:18px}
.BS-b u{position:absolute;left:14px;top:46px;bottom:46px;width:14px;border-radius:9px;background:rgba(255,255,255,.5)}
.BS-b span{display:block;position:relative;pointer-events:none}.BS-b span svg{width:128px;height:128px}
.BS.sing .BS-b:not(.go):not(.hit){filter:saturate(.55) brightness(1.12)}
.BS-b.go{z-index:3;animation:BS-go .8s ease-in-out infinite}
.BS-b.go span{animation:BS-peek .8s ease-in-out infinite}
.BS-b.hit{z-index:4;animation:BS-hit .32s ease-out;box-shadow:0 0 0 14px rgba(255,255,255,.85),0 10px 0 ${K}}
.BS-b.hit span,.BS-b.hit.go span{animation:BS-jump .42s ease-out}
.BS.party .BS-b span{animation:BS-dance var(--bt) ease-in-out infinite}.BS.party .BS-b:nth-of-type(even) span{animation-name:BS-dance2}
.BS-n{position:absolute;width:74px;height:74px;pointer-events:none;z-index:8;animation:BS-fly 1s ease-out forwards}.BS-n svg{width:74px;height:74px;overflow:visible}
.BS-m{position:absolute;z-index:7;width:120px;height:200px;pointer-events:none;transition:left .16s ease-out,top .16s ease-out,opacity .3s}.BS-m svg{width:120px;height:200px;overflow:visible;transform-origin:90% 95%;display:block}.BS-m.knock svg{animation:BS-knock .26s ease-out}
.BS-w{position:absolute;left:0;width:890px;top:592px;height:70px;display:flex;align-items:center;justify-content:center;gap:6px}
.BS-w>svg{width:78px;height:78px;margin-right:4px;overflow:visible;flex:none}
.BS-w i{flex:none;width:46px;height:46px;border-radius:50%;border:5px solid ${K};background:#fffaf0;position:relative;transition:transform .2s}
.BS-w i::after{content:"";position:absolute;inset:7px;border-radius:50%;background:var(--c);opacity:.55}
.BS-w i.on{background:var(--c)}.BS-w i.on::after{opacity:0}.BS-w i.now{transform:scale(1.25);box-shadow:0 0 0 6px #fff}
.BS-h{position:absolute;z-index:9;font-size:96px;line-height:1;pointer-events:none;animation:BK-hand .5s ease-in-out infinite alternate}
@keyframes BS-go{0%,100%{box-shadow:0 0 0 8px #fff,0 0 0 14px #ffb800,0 10px 0 14px rgba(43,33,64,.25)}50%{box-shadow:0 0 0 12px #fff,0 0 0 22px #ffb800,0 10px 0 22px rgba(43,33,64,.25);transform:scale(1.03)}}
@keyframes BS-peek{50%{transform:scale(1.14)}}
@keyframes BS-hit{25%{transform:translateY(12px) scale(1.05,.96)}60%{transform:translateY(-6px)}}
@keyframes BS-jump{35%{transform:translateY(-46px) rotate(-10deg) scale(1.15)}70%{transform:translateY(6px) scale(1.08,.9)}}
@keyframes BS-dance{0%,100%{transform:translateY(8px) rotate(-12deg) scale(1.05,.94)}25%,75%{transform:translateY(-30px) rotate(0)}50%{transform:translateY(8px) rotate(12deg) scale(1.05,.94)}}
@keyframes BS-dance2{0%,100%{transform:translateY(8px) rotate(12deg) scale(1.05,.94)}25%,75%{transform:translateY(-30px) rotate(0)}50%{transform:translateY(8px) rotate(-12deg) scale(1.05,.94)}}
@keyframes BS-fly{0%{transform:scale(.4)}25%{transform:translateY(-30px) scale(1.1);opacity:1}100%{transform:translateY(-150px) rotate(18deg);opacity:0}}
@keyframes BS-knock{0%{transform:rotate(26deg)}35%{transform:rotate(-4deg)}100%{transform:rotate(12deg)}}`;

  game({
    id: 'be_song', title: 'Đàn Của Teddy', icon: '🎶', zone: 'play', skill: 'kn.be_amnhac', tile: XYLO, color: '#e2d2ff', rounds: 3,
    items: Object.fromEntries(Object.keys(T).map(k => [k, { lv: T[k][2] }])),
    bg: meadow('#d9e6ff', '#bfe6a4', '#8fd676').replace(/<g><g transform="translate\(330[\s\S]*<\/svg>/, '</svg>'), css,   // bỏ hoa để hàng nốt dễ nhìn
    hello: 'Teddy đàn trước, con nghe nhé. Rồi con chạm vào thanh đàn sáng lên.', end: [EN('Bravo! What a concert!'), 'Bean đàn hay quá!'],
    label: k => `Đàn bài ${T[k][1]}`, told: k => [EN(T[k][0])],
    lines: [...MUSIC, EN('Listen!'), EN('Your turn!'), EN('Play your own song!'), 'Con thích đàn thế nào cũng được.'],
    card: k => ({ ask: MUSIC, show: svg('teddy_wow', 190), opts: [{ html: svg(TOY[k], 150), ok: true }, { html: svg(NOT[k], 150) }], why: MUSIC, brief: MUSIC }),
    play: async (c, k, lv) => {
      const [name, , , deg, len, ms, short] = T[k], all = [...deg].map(d => d - 1), mine = lv ? all : all.slice(0, short);
      c.ear.style.visibility = 'hidden';
      const box = G.el('div', 'BS', RAIL), worm = G.el('div', 'BS-w'), mal = G.el('div', 'BS-m', MALLET); c.main.appendChild(box);
      let turn = -1, idle = 0, hand = null, finish, lastAt = 0;
      const beads = seq => { worm.innerHTML = WORM + seq.map(i => `<i style="--c:${COL[i]}"></i>`).join(''); };
      const bead = (n, cls) => { const b = worm.querySelectorAll('i'); b.forEach(x => x.classList.remove('now')); if (b[n]) b[n].classList.add(cls); };
      const show = i => {                                            // thanh i kêu: nảy, con vật nhảy, nốt nhạc bay lên
        ding(i); const b = bars[i]; c.re(b, 'hit'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('hit'), 430);
        const n = G.el('div', 'BS-n', `<svg viewBox="0 0 100 100"><path d="M40 78V18l40-10v58" fill="none" stroke="${K}" stroke-width="17" stroke-linejoin="round"/><ellipse cx="28" cy="78" rx="20" ry="16" fill="${K}"/><ellipse cx="68" cy="67" rx="20" ry="16" fill="${K}"/><path d="M40 78V18l40-10v58" fill="none" stroke="#fff" stroke-width="7"/><ellipse cx="28" cy="78" rx="13" ry="9.500" fill="${COL[i]}"/><ellipse cx="68" cy="67" rx="13" ry="9.500" fill="${COL[i]}"/></svg>`);
        n.style.left = xOf(i) + 20 + Math.random() * 40 + 'px'; n.style.top = MID - 130 + 'px'; box.appendChild(n); setTimeout(() => n.remove(), 1000);
      };
      const rest = () => { clearTimeout(idle); if (hand) hand.remove(); hand = null; };
      const wait = () => { rest(); idle = setTimeout(() => {         // bé dừng lâu: ngón tay chỉ vào thanh cần chạm
        if (!c.alive() || turn < 0) return; const i = mine[turn];
        hand = G.el('div', 'BS-h', '👆'); hand.style.left = xOf(i) + 28 + 'px'; hand.style.top = MID + hOf(i) / 2 - 110 + 'px'; box.appendChild(hand);
        c.say('Con chạm vào đây nào.').catch(() => {});
      }, 7000); };
      const aim = () => {
        bars.forEach(b => { b.classList.remove('go'); delete b.dataset.count; });
        if (turn < 0) return; const b = bars[mine[turn]]; void b.offsetWidth; b.classList.add('go'); b.dataset.count = '1'; bead(turn, 'now'); wait();
      };
      const tap = i => {
        show(i); if (turn < 0) return;
        if (i !== mine[turn]) return;                                // thanh khác vẫn kêu, bài hát đứng chờ
        const now = performance.now(); if (now - lastAt < 90) return; lastAt = now;
        bead(turn, 'on'); turn++; if (turn >= mine.length) { turn = -1; rest(); aim(); finish(); } else aim();
      };
      const bars = HZ.map((_, i) => {
        const b = G.el('button', 'BS-b', `<u></u><span>${svg(WHO[i])}</span>`), h = hOf(i); b.setAttribute('aria-label', 'Thanh đàn ' + (i + 1));
        b.style.cssText = `left:${xOf(i)}px;top:${MID - h / 2}px;height:${h}px;background:${COL[i]}`;
        b.onpointerdown = () => tap(i); b.onclick = e => { if (!e.detail) tap(i); };   // ngón tay thật đã tính ở pointerdown, kêu ngay
        box.appendChild(b); return b;
      });
      box.append(worm, mal); mal.style.cssText = `left:${xOf(5) + 60}px;top:360px;opacity:0`;
      const over = i => { mal.style.left = xOf(i) + 34 + 'px'; mal.style.top = MID + 60 + 'px'; };
      // chơi cả câu nhạc theo đúng trường độ, đo bằng đồng hồ nên không trôi nhịp; band: thêm trống mỗi phách
      const perform = async (seq, beat, band) => {
        const ev = []; let t = 0; seq.forEach((i, n) => { ev.push([t, i, n]); t += len[n]; });
        if (band) for (let q = 0; q < Math.round(t); q++) ev.push([q, -1, q]);
        ev.sort((a, b) => a[0] - b[0]); const t0 = performance.now() + 60, at = x => c.nap(Math.max(0, t0 + x * beat - performance.now()));
        for (let e = 0; e < ev.length; e++) {
          const [x, i, n] = ev[e]; await at(x);
          if (i < 0) { boom(n % 2 === 0); continue; }
          show(i); bead(n, 'on'); if (!band) { over(i); c.re(mal, 'knock'); const nx = ev[e + 1]; if (nx) setTimeout(() => over(nx[1]), Math.max(0, (nx[0] - x) * beat - 190)); }
        }
        await at(t);
      };

      beads(mine); await c.say([EN('Listen!'), EN(name)]);
      over(mine[0]); mal.style.opacity = 1; c.host.classList.add('joy'); await c.nap(350);
      await perform(mine, ms * 1.12); mal.style.opacity = 0; c.host.classList.remove('joy');

      const played = new Promise(r => { finish = r; });
      beads(mine); box.classList.add('sing'); turn = 0; aim(); c.say(EN('Your turn!')).catch(() => {});   // không bắt bé chờ nghe hết câu
      await c.guard(played); rest(); box.classList.remove('sing'); await c.nap(750);

      beads(all); c.host.classList.add('joy'); box.style.setProperty('--bt', ms * 2 + 'ms'); box.classList.add('party');
      await perform(all, ms, true); await c.good(k); box.classList.remove('party');

      c.songs = (c.songs || 0) + 1;
      if (c.songs === 3) {                                           // hết ba bài: tám giây đàn tự do
        worm.innerHTML = ''; c.say([EN('Play your own song!'), 'Con thích đàn thế nào cũng được.']).catch(() => {});
        await c.nap(8500);
      }
      return true;
    },
  });
})();


// ===== Trò của Bean: dọn đồ vào đúng giỏ (phân loại theo màu, loại, cỡ, hình) =====
(function () {
  const { EN, game, svg, A, S, K, p, el, note } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_phanloai': 'Phân loại đồ vật' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, line = (d, c, w) => p(d, 'none', S.replace(K, c).replace('"3"', `"${w}"`));
  const RED = '#f43f42', BLUE = '#2f80f2', YEL = '#ffd621', WOOD = '#eab56c';

  // ---------- hình vẽ, khung 100x100
  const shine = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".6"/>`;
  const PAINT = {                                                     // đồ một màu
    ball: f => el(50, 50, 40, 40, f) + p('M13 36q37 22 74 0M13 66q37-22 74 0') + shine(34, 24, 9, 5),
    car: f => p('M22 46L32 24q2-5 8-5h24q6 0 9 5l9 22z', f) + p('M31 45l7-16h11v16zM55 29h10l8 16H55z', '#eaf7ff') + p('M8 46h80q7 2 7 12v14H5V56q0-8 3-10z', f) + [27, 73].map(x => el(x, 73, 12, 12, '#4a4058') + el(x, 73, 4.5, 4.5, '#fff', '')).join('') + el(90, 56, 3.5, 4, '#fff6c9'),
    cup: f => p('M70 36q24-4 24 17t-28 21', 'none', S.replace('"3"', '"13"')) + line('M70 36q24-4 24 17t-28 21', f, 7) + p('M12 22h62l-4 58q-1 10-11 10H27q-10 0-11-10z', f) + el(43, 22, 31, 8, '#fff') + shine(26, 54, 4, 14),
    hat: f => p('M14 72Q12 24 50 24t36 48z', f) + el(50, 18, 12, 11, f) + p('M9 66h82q5 0 5 9t-5 9H9q-5 0-5-9t5-9z', f) + p('M22 67v16M36 67v16M50 67v16M64 67v16M78 67v16') + shine(30, 44, 4, 10),
  };
  const PIC = {
    cow: A.cow, duck: A.duck, rabbit: A.rabbit, frog: A.frog, banana: A.banana, bread: A.bread, cake: A.cake, egg: A.egg, cheese: A.bh_cheese,
    ball: A.ball, fish: A.fish,
    strawberry: p('M50 26q34-12 38 12q0 30-38 56Q12 68 12 38q4-24 38-12z', '#ff4560') + [[32, 44], [50, 40], [68, 44], [40, 58], [60, 58], [50, 74]].map(a => el(a[0], a[1], 2, 3, '#ffe9a0', '')).join('') + p('M50 28q-20 10-30-2q12-2 16-6q-2-8 14-8t14 8q4 4 16 6q-10 12-30 2z', '#5cc044') + p('M50 14q0-6 5-9'),
    pear: p('M50 18q13 0 15 18q2 10 12 20q10 12 2 26q-9 12-29 12T21 82q-8-14 2-26q10-10 12-20q2-18 15-18z', '#b7dc4a') + p('M50 18q-1-8 4-13') + p('M54 13q10-10 24-6q-6 13-24 6z', '#5cc044') + shine(35, 64, 5, 9),
    grapes: [[26, 38], [50, 36], [74, 38], [38, 56], [62, 56], [50, 74]].map(a => el(a[0], a[1], 14, 14, '#9a5be0') + shine(a[0] - 5, a[1] - 5, 3, 3)).join('') + p('M50 24V6', 'none', S.replace('"3"', '"5"')) + p('M52 18q8-16 28-10q-4 16-28 10z', '#5cc044'),
    shirt: p('M34 14Q50 28 66 14L94 32L82 54L72 48V90H28V48L18 54L6 32z', '#4fc9b0') + line('M31 62h38M31 74h38', '#fff', 5),
    sock: p('M34 8h32v44q0 6 8 10l14 9q8 7 2 16q-6 7-18 4L42 80Q34 75 34 64z', '#ff94c8') + p('M34 8h32v14H34z', '#fff') + line('M37 34h26M37 45h26', '#fff', 5) + p('M34 8h32v44q0 6 8 10l14 9q8 7 2 16q-6 7-18 4L42 80Q34 75 34 64z'),
    shoe: p('M10 34q12 8 28 0q6 14 22 20l20 6q14 4 14 18H8q-2-22 2-44z', '#ff8c1f') + p('M6 76h89q2 12-8 12H14q-9 0-8-12z', '#fff') + line('M44 46l-9 8M53 53l-8 9M63 57l-6 9', '#fff', 4.5),
    dress: p('M34 10l6 14q10 6 20 0l6-14l10 6l-8 32L90 86Q50 98 10 86L32 48L24 16z', '#b98cf5') + line('M31 50h38', '#ffd621', 7) + [[34, 74], [50, 66], [50, 84], [66, 74]].map(a => el(a[0], a[1], 4, 4, '#fff', '')).join(''),
    clock: el(50, 50, 42, 42, '#ff94c8') + el(50, 50, 33, 33, '#fff', '') + p('M50 24v4M50 72v4M24 50h4M72 50h4') + p('M50 50V31M50 50l13 8', 'none', S.replace('"3"', '"5"')) + el(50, 50, 4, 4, K, ''),
    cookie: el(50, 50, 42, 42, '#e0a55c') + [[34, 32], [62, 28], [72, 52], [48, 52], [30, 62], [58, 74]].map(a => el(a[0], a[1], 6, 5.5, '#6b3f1a', '')).join(''),
    button: el(50, 50, 42, 42, '#4fc9b0') + el(50, 50, 31, 31, '#7fe0cb') + [[41, 41], [59, 41], [41, 59], [59, 59]].map(a => el(a[0], a[1], 5, 5, K, '')).join(''),
    present: p('M10 10h80v80H10z', '#9a7bf0') + p('M42 10h16v80H42zM10 42h80v16H10z', '#ffd621') + p('M50 50q-24-20-26-4q2 14 26 4q24-20 26-4q-2 14-26 4z', '#ff7ab0'),
    window: p('M8 8h84v84H8z', '#c98a4b') + p('M18 18h28v28H18zM54 18h28v28H54zM18 54h28v28H18zM54 54h28v28H54z', '#a9e2ff') + line('M24 38l12-13M60 38l12-13M24 74l12-13M60 74l12-13', '#fff', 4),
    picture: p('M8 8h84v84H8z', '#ff9f43') + p('M20 20h60v60H20z', '#d5f2ff') + p('M20 80V64q14-16 30-2q14-14 30 0v18z', '#6cc94f') + el(64, 36, 8, 8, '#ffd621'),
    pizza: p('M50 94L8 20Q50 2 92 20z', '#ffd45c') + p('M8 20Q50 2 92 20l-5 10Q50 14 13 30z', '#d98a42') + [[38, 38], [62, 40], [50, 62]].map(a => el(a[0], a[1], 7, 7, '#ee4b3c')).join(''),
    tent: p('M50 8L95 90H5z', '#5cc044') + p('M50 34L70 90H30z', '#33603a') + p('M50 34L42 90H30z', '#d8f5c9'),
    hat3: p('M50 14L88 92H12z', '#ff7ab0') + line('M38 42l28 9M29 62l48 15', '#ffd621', 6) + p('M50 14L88 92H12z') + el(50, 11, 9, 9, '#fff'),
  };
  // hình trên biển của giỏ
  const two = (a, b) => T('translate(-15 0) scale(.68)', a) + T('translate(44 32) scale(.68)', b);
  const drop = f => p('M50 8q34 38 34 56q0 30-34 30T16 64Q16 46 50 8z', f) + shine(35, 62, 5, 11);
  const capped = T('translate(6 22) scale(.88)', A.teddy_happy) + T('translate(16 -18) scale(.68)', PAINT.hat('#a566e8'));
  const eating = T('translate(-8 -4) scale(.94)', A.teddy_eat) + T('translate(54 46) scale(.5)', PIC.cookie + p('M8 30q16-2 12 14q14 0 10 16', 'none', ''));
  const shape = d => `<g fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round">${d}</g>`;

  // nhóm: màu giỏ, hình biển, câu "bỏ vào đây", câu khi thả đúng, "Two/Three …", "Hai/Ba …", các món [tên, hình, cỡ]
  const paint = (n, f, vn) => ({ f, sign: drop(f), here: `${n[0].toUpperCase() + n.slice(1)} things go here.`, yes: `${n[0].toUpperCase() + n.slice(1)}!`, many: `${n} things`, vn: `món màu ${vn}`, items: Object.keys(PAINT).map(o => [`${n} ${o}`, PAINT[o](f)]) });
  const sized = (n, z, vn) => ({ f: WOOD, sign: T(z > 1 ? 'translate(-4 -4) scale(1.080)' : 'translate(26 30) scale(.48)', A.teddy), here: `${n} things go here.`, yes: `${n}!`, many: `${n.toLowerCase()} things`, vn: `món đồ ${vn}`, items: ['duck', 'ball', 'cake', 'fish'].map(o => [`${n.toLowerCase()} ${o}`, PIC[o], z]) });
  const kind = (sign, here, yes, many, vn, items) => ({ f: WOOD, sign, here, yes, many, vn, items: items.map(o => [o === 'hat3' ? 'party hat' : o, PIC[o]]) });
  const B = {
    red: paint('red', RED, 'đỏ'), blue: paint('blue', BLUE, 'xanh dương'), yellow: paint('yellow', YEL, 'vàng'),
    big: sized('Big', 1.24, 'to'), small: sized('Small', .52, 'nhỏ'),
    animal: kind(two(A.cat, A.dog), 'Animals go here.', 'An animal!', 'animals', 'con vật', ['cow', 'duck', 'rabbit', 'frog']),
    fruit: kind(two(A.apple, A.orange), 'Fruit goes here.', 'A fruit!', 'pieces of fruit', 'quả', ['banana', 'strawberry', 'pear', 'grapes']),
    wear: kind(capped, 'Things to wear go here.', 'We wear it!', 'things to wear', 'món đồ mặc', ['shirt', 'sock', 'shoe', 'dress']),
    eat: kind(eating, 'Things to eat go here.', 'We eat it!', 'things to eat', 'món đồ ăn', ['bread', 'cake', 'egg', 'cheese']),
    circle: kind(shape('<circle cx="50" cy="50" r="38"/>'), 'Circles go here.', 'A circle!', 'circles', 'hình tròn', ['ball', 'clock', 'cookie', 'button']),
    square: kind(shape('<path d="M15 15h70v70H15z"/>'), 'Squares go here.', 'A square!', 'squares', 'hình vuông', ['present', 'window', 'picture']),
    triangle: kind(shape('<path d="M50 10L92 86H8z"/>'), 'Triangles go here.', 'A triangle!', 'triangles', 'hình tam giác', ['pizza', 'tent', 'hat3']),
  };
  // luật mỗi lượt: các giỏ, mức, nhãn, lời giảng
  const R = {
    colour: [['red', 'blue'], 0, 'Xếp theo màu', 'Đồ đỏ vào giỏ đỏ, đồ xanh vào giỏ xanh.'], kind: [['animal', 'fruit'], 0, 'Con vật và trái cây', 'Con vật một giỏ, trái cây một giỏ.'], size: [['big', 'small'], 0, 'Đồ to và đồ nhỏ', 'Đồ to một giỏ, đồ nhỏ một giỏ.'],
    use: [['wear', 'eat'], 1, 'Đồ mặc và đồ ăn', 'Đồ mặc một giỏ, đồ ăn một giỏ.'], shape: [['circle', 'square'], 1, 'Hình tròn và hình vuông', 'Hình tròn một giỏ, hình vuông một giỏ.'],
    colour3: [['red', 'blue', 'yellow'], 2, 'Xếp theo ba màu', 'Đồ màu nào vào giỏ màu đó.'], kind3: [['animal', 'fruit', 'wear'], 2, 'Con vật, trái cây, đồ mặc', 'Con vật, trái cây và đồ mặc, mỗi loại một giỏ.'], shape3: [['circle', 'square', 'triangle'], 2, 'Tròn, vuông, tam giác', 'Hình nào vào giỏ của hình đó.'],
  };
  const NUM = ['', 'one', 'two', 'three'], cap = s => s[0].toUpperCase() + s.slice(1), VN = ['', 'Một', 'Hai', 'Ba'];
  const name = t => EN(`The ${t[0]}!`), WHERE = EN('Where does it go?'), many = (b, n) => [EN(`${cap(NUM[n])} ${B[b].many}!`), `${VN[n]} ${B[b].vn}!`];

  // giỏ, khung 320x330; món đồ nằm giữa thành sau và thành trước
  const weave = [186, 222, 258, 290].map(y => `<path d="M${30 + (y - 140) * .13} ${y}q${130 - (y - 140) * .13} 40 ${260 - (y - 140) * .26} 0" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="7"/>`).join('');
  const basket = b => `<svg viewBox="0 0 320 330" style="width:100%;height:100%;display:block;overflow:visible"><g>${el(160, 140, 146, 30, B[b].f, S.replace('"3"', '"7"'))}<ellipse cx="160" cy="142" rx="130" ry="21" fill="#000" opacity=".38"/></g><g data-in="1"></g>
${p('M14 140A146 30 0 0 0 306 140L284 296Q280 322 160 322T36 296z', B[b].f, S.replace('"3"', '"7"'))}${weave}<path d="M14 140A146 30 0 0 0 306 140l-3 20A143 32 0 0 1 17 160z" fill="#fff" fill-opacity=".35" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
<circle cx="160" cy="244" r="70" fill="#fffaf0" stroke="${K}" stroke-width="6"/><svg x="108" y="192" width="104" height="104" viewBox="0 0 100 100" style="overflow:visible">${B[b].sign}</svg></svg>`;
  const room = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d3f0e6"/><g fill="#c0e6d9">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 0h40v470H${i * 80}z"/>`).join('')}</g><path d="M0 462h1280v26H0z" fill="#fff"/><path d="M0 486h1280v314H0z" fill="#e3b782"/><path d="M0 560h1280M0 640h1280M0 724h1280M180 486v74M620 486v74M1040 486v74M380 560v80M860 560v80M200 640v84M700 640v84M1120 640v84M460 724v76M960 724v76" stroke="#cf9d63" stroke-width="5"/></svg>`;

  game({
    id: 'be_sort', zone: 'math', title: 'Dọn Đồ Chơi', icon: '🧺', skill: 'toan.be_phanloai', color: '#c9f0e2', rounds: 3, items: Object.fromEntries(Object.keys(R).map(k => [k, { lv: R[k][1] }])),
    tile: T('translate(6 0) scale(.44)', PAINT.ball(RED)) + T('translate(48 -2) scale(.46)', A.duck) + p('M6 44h88L84 92q-34 6-68 0z', WOOD) + p('M3 38h94v13H3z', '#f6cf93') + T('translate(33 54) scale(.34)', A.teddy),
    bg: room,
    css: `.ZS{position:relative;width:1000px;height:668px;flex:none}.ZS-m{position:absolute;left:14px;top:0;width:972px;height:304px;border-radius:60px;background:radial-gradient(circle,#fff 7px,transparent 8px) 0 0/62px 62px #cdbcf5;border:7px solid ${K};box-shadow:inset 0 0 0 12px #fff3c4,0 10px 0 rgba(0,0,0,.18)}
.ZS-i{position:absolute;width:150px;height:150px;z-index:6;touch-action:none;cursor:grab;display:flex;align-items:center;justify-content:center;animation:BK-in .5s backwards}.ZS-i>svg{position:relative;flex:none;pointer-events:none}
.ZS-i.on{z-index:20}.ZS-i.on::before{content:"";position:absolute;inset:-14px;border-radius:50%;background:radial-gradient(circle,#fff6b0 45%,#ffd23f 62%,rgba(255,210,63,0) 72%);animation:ZS-h .8s ease-in-out infinite alternate}.ZS-i.on.held::before{opacity:0}
.ZS-i.on:not(.held)>svg{animation:ZS-w .8s ease-in-out infinite alternate}.ZS-i.no>svg{animation:BK-no .5s}
.ZS-b{position:absolute;padding:0;background:none;z-index:5;transform-origin:50% 100%}.BK.be_sort .ZS-b.ok{background:none;animation:none}.BK.be_sort .ZS-b.land{animation:ZS-l .45s}.BK.be_sort .ZS-b.hi{animation:ZS-l .6s}
.BK.be_sort .ZS-b.gone{opacity:.45!important;transform:none}.BK.be_sort .ZS-b.glow{animation:ZS-g .8s ease-in-out infinite}
.ZS-f{animation:ZS-d .6s ease-in}.ZS-c{transform-box:fill-box;transform-origin:50% 100%;animation:ZS-c .5s}.ZS.party [data-in] g>svg{animation:ZS-p .5s ease-in-out infinite alternate}
@keyframes ZS-h{from{transform:scale(.92)}to{transform:scale(1.1)}}@keyframes ZS-w{from{transform:rotate(-5deg)}to{transform:rotate(5deg) scale(1.06)}}
@keyframes ZS-l{35%{transform:scale(1.07,.92)}70%{transform:scale(.97,1.04)}}@keyframes ZS-g{50%{filter:drop-shadow(0 0 16px #ffd23f) drop-shadow(0 0 10px #ffd23f);transform:scale(1.05)}}
@keyframes ZS-d{from{transform:translateY(-110px)}45%{transform:translateY(0)}70%{transform:translateY(-34px)}}@keyframes ZS-c{45%{transform:translateY(-26px)}}@keyframes ZS-p{to{transform:translateY(-14px)}}`,
    hello: 'Phòng bừa bộn quá. Con kéo từng món vào giỏ, hoặc chạm vào giỏ nhé.', end: [EN('The room is tidy!'), 'Phòng gọn rồi. Teddy cảm ơn Bean!'],
    ask: () => [WHERE], label: k => R[k][2], told: k => [R[k][3]],
    lines: [...NUM.slice(1).map(n => EN(cap(n) + '!')), ...Object.keys(B).flatMap(b => [EN(B[b].here), EN(B[b].yes), ...many(b, 2), ...many(b, 3), ...B[b].items.map(name)])],
    card: k => {
      const [a, b] = G.shuffle(R[k][0]), t = G.shuffle(B[a].items)[0], z = Math.round(130 * (t[2] || 1));
      return { ask: [name(t), WHERE], show: svg(t[1], z), opts: [a, b].map((x, i) => ({ html: `<div style="width:160px;height:165px">${basket(x)}</div>`, ok: !i })), why: [EN(B[a].here), R[k][3]], brief: [EN(B[a].here), R[k][3]] };
    },
    play: async (c, k, lv) => {
      const kinds = R[k][0], three = kinds.length > 2, W = three ? 270 : 330, H = W * 330 / 320, gap = three ? 20 : 40, box = G.el('div', 'ZS'); c.main.appendChild(box); box.appendChild(G.el('div', 'ZS-m'));
      const x0 = (three ? 445 : 500) - (kinds.length * W + (kinds.length - 1) * gap) / 2;
      const btns = kinds.map((j, i) => { const b = G.el('button', 'ZS-b', basket(j)); b._k = j; b.x = x0 + i * (W + gap); b.y = 660 - H; b.style.cssText = `left:${b.x}px;top:${b.y}px;width:${W}px;height:${H}px`; b.setAttribute('aria-label', B[j].many); b.got = 0; b.disabled = true; box.appendChild(b); return b; });
      // chia món: giỏ nhiều nhất có 2 hoặc 3 món để đếm
      const split = G.shuffle(three ? G.shuffle([[2, 2, 2], [3, 2, 1]])[0] : lv > 0 ? [3, 2] : G.shuffle([[3, 1], [2, 2]])[0]);
      btns.forEach((b, i) => { b.n = split[i]; });
      let todo = G.shuffle(btns.flatMap(b => G.shuffle(B[b._k].items).slice(0, b.n).map(t => ({ t, b }))));
      const step = 920 / todo.length;
      let cur = null;
      todo.forEach((o, i) => {
        const e = o.e = G.el('div', 'ZS-i', svg(o.t[1], Math.round(122 * (o.t[2] || 1)))), up = i % 2; o.x = 40 + step * (i + .5); o.y = up ? 206 : 96;
        e.style.cssText = `left:${o.x - 75}px;top:${o.y - 75}px;animation-delay:${i * .08}s`; if (!o.t[2]) e.firstChild.style.rotate = [-12, 9, -7, 13, -9, 8][i] + 'deg'; box.appendChild(e);
        const at = o.at = (dx, dy, t = '', s = 1) => { e.style.transition = t; e.style.transform = dx || dy || s !== 1 ? `translate(${dx}px,${dy}px) scale(${s})` : ''; };
        const back = () => { o.want = 0; e.classList.remove('held'); at(0, 0, 'transform .35s'); };
        let from = null;
        e.onpointerdown = ev => {
          if (o.done || !ev.isPrimary) return;
          if (cur !== o) { if (cur) { c.re(e, 'no'); G.sfx('pop'); } return; }
          o.want = 0; from = [ev.clientX, ev.clientY]; e.style.animation = 'none'; try { e.setPointerCapture(ev.pointerId); } catch (x) {}
        };
        e.onpointermove = ev => { if (!from || o.done) return; const z = box.getBoundingClientRect().width / 1000; e.classList.add('held'); at((ev.clientX - from[0]) / z, (ev.clientY - from[1]) / z, '', 1.1); };
        e.onpointercancel = () => { if (from) { from = null; if (!o.done) back(); } };
        e.onpointerup = () => {
          if (!from) return; from = null; if (o.done) return;
          const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
          const hit = btns.find(b => { const q = b.getBoundingClientRect(); return !b.classList.contains('gone') && x > q.left - 10 && x < q.right + 10 && y > q.top - 10; });
          if (!hit) return back();
          // thả lúc Teddy còn đang đọc: món đồ chờ trên giỏ, đọc xong mới tính
          const w = o.want = {}, go = () => {
            if (o.want !== w || o.done || !e.isConnected) return;
            if (!hit.disabled) { hit.click(); if (hit.disabled) { if (hit !== o.b) back(); return; } }
            setTimeout(go, 80);
          }; go();
        };
      });
      const drop = async o => {                                       // bay lên trên giỏ, rơi vào, nảy một cái
        const { e, b, t } = o, i = b.got++, u = W / 320, z = t[2] ? (t[2] > 1 ? 118 : 62) : 104, sx = 160 + (i - (b.n - 1) / 2) * (t[2] < 1 ? 76 : 86), sy = 180 - z;
        o.done = 1; o.want = 0; e.classList.remove('on', 'held'); e.style.animation = 'none'; e.style.zIndex = 25;
        o.at(b.x + sx * u - o.x, b.y + (sy + z / 2 - 110) * u - o.y, 'transform .38s ease-out', z * u / Math.round(122 * (t[2] || 1))); await c.nap(400);
        e.remove(); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = `<g class="ZS-f"><svg x="${sx - z / 2}" y="${sy}" width="${z}" height="${z}" viewBox="0 0 100 100" style="overflow:visible">${t[1]}</svg></g>`; g.at = [sx, sy]; b.querySelector('[data-in]').appendChild(g);
        note(520, .25, 'triangle', .25, 260); await c.nap(270); c.re(b, 'land'); G.sfx('pop'); await c.say(EN(B[b._k].yes)); b.classList.remove('land');
      };
      c.ear.onclick = null; await c.nap(300);
      for (const b of btns) { c.re(b, 'hi'); await c.say(EN(B[b._k].here)); b.classList.remove('hi'); }
      let slips = 0;
      for (const o of todo) {                                         // hai món đầu hỏi đủ câu, sau đó chỉ gọi tên cho nhanh
        cur = o; o.e.style.animation = 'none'; o.e.classList.add('on');
        if (!await c.choose(o.b._k, btns, todo.indexOf(o) < 2 ? [name(o.t), WHERE] : [name(o.t)], { q: null, soft: true, wrong: j => [EN(B[j].here)] })) slips++;
        cur = null; await drop(o);
      }
      // đếm giỏ nhiều nhất
      const top = btns.slice().sort((a, b) => b.n - a.n)[0];
      btns.forEach(b => { b.classList.remove('ok'); if (b !== top) b.style.opacity = .55; b.style.transition = 'opacity .3s'; }); await c.nap(250);
      const got = [...top.querySelector('[data-in]').children];
      for (let i = 0; i < got.length; i++) {
        got[i].setAttribute('class', 'ZS-c'); got[i].insertAdjacentHTML('beforeend', `<circle cx="${got[i].at[0]}" cy="${got[i].at[1] - 26}" r="24" fill="#ffd23f" stroke="${K}" stroke-width="5"/><text x="${got[i].at[0]}" y="${got[i].at[1] - 14}" text-anchor="middle" font-size="35" font-weight="900" fill="${K}">${i + 1}</text>`);
        note(440 + i * 110, .3); await c.say(EN(cap(NUM[i + 1]) + '!')); await c.nap(120);
      }
      await c.say(many(top._k, top.n));
      btns.forEach(b => { b.style.opacity = ''; }); box.classList.add('party');
      await c.good(k, slips < 2);
      return slips < 2;
    },
  });
})();

