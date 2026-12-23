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
    others: (k, n, ps) => G.shuffle(ps.filter(j => j !== k && !(k === 'plastic' && j === 'glass'))),   // chai, cốc trong suốt cũng có thể là nhựa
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


// ===== Truyện của Bean: "Nhà cây của Bean và Mina", 6 tập, mỗi tập xây thêm một phần nhà =====
// Bé chỉ chơi vai Bean. Mina là nhân vật trong truyện: tự đi, tự làm phần của mình, không có nút nào bấm thay cho Mina.
// Tập là trò bình thường của G.BK (zone 'mina', không nằm trong năm góc chơi). Tập 1 mở sẵn; mỗi tập sau cần 2 tấm gỗ,
// chơi xong một trò khác của Bean thì được 1 tấm. Chơi lại tập cũ lúc nào cũng được, không tốn gỗ.
// G.BK.house: tranh nhà cây và màn chọn tập, bean_home.js gọi. Đổi tên bạn: sửa MINA ở đây rồi thu lại giọng (phrases.js, tts.py).
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK, N = '';
  const MINA = 'Mina', BEAN = 'Bean', NEED = 2;
  Object.assign(G.learn.SKILLS, {
    'toan.be_mina1': 'Chờ lượt, tìm hình giống nhau', 'toan.be_mina2': 'So dài ngắn', 'kn.be_mina3': 'Nhớ bạn thích gì',
    'kh.be_mina4': 'Đồ nặng, đồ nhẹ', 'en.be_mina5': 'Nghe và nhớ tên đồ vật', 'toan.be_mina6': 'Mỗi bạn một cái, vừa đủ',
  });
  const T = (x, y, s, h, c = '') => `<g transform="translate(${x} ${y}) scale(${s})">${c ? `<g class="${c}">${h}</g>` : h}</g>`;
  const W = n => S.replace('"3"', `"${n}"`), S4 = W(4);
  const rect = (x, y, w, h, r, f, x2 = S4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
  const COL = { bean: '#ffc928', mina: '#a274ea', red: '#ff5a5a' }, EC = { bean: 'yellow', mina: 'purple', red: 'red' }, NAME = { bean: BEAN, mina: MINA, teddy: 'Teddy' };

  // ---------- Mina, khung 160x210, cùng dáng với Bean trong art_chars.js. m: happy (vẫy tay), wow (hai tay giơ lên), sad
  const SKIN = '#ffd9b8', HAIR = '#6b3d22';
  const limb = (d, w = 12) => p(d, 'none', W(w + 7)) + p(d, 'none', W(w).replace(K, SKIN));
  function mina(m = 'happy') {
    const arm = m === 'wow' ? ['M50 148Q32 142 30 124', 30, 120, 'M110 148Q128 142 130 124', 130, 120] : m === 'sad' ? ['M50 148Q38 158 46 170', 48, 172, 'M110 148Q122 158 114 170', 112, 172]
      : ['M50 148Q34 140 28 126', 27, 122, 'M110 148Q124 156 124 170', 124, 173];
    const big = m === 'wow' ? 1.12 : 1;
    const eye = x => el(x, 95, 10 * big, 11.5 * big, '#4a2a1a', W(3)) + el(x, 96, 6 * big, 6.5 * big, '#1a0f0a', N) + el(x - 3.5, 90.500, 3.8, 3.8, '#fff', N) + el(x + 3.5, 99, 1.8, 1.8, '#fff', N);
    return p('M80 24Q138 24 140 84Q142 118 134 136Q120 144 108 132H52Q40 144 26 136Q18 118 20 84Q22 24 80 24z', HAIR, S4)
      + limb('M67 184V194') + limb('M93 184V194')
      + p('M52 200Q52 189 66 189Q79 189 79 200Q79 207 66 207H58Q52 207 52 200zM108 200Q108 189 94 189Q81 189 81 200Q81 207 94 207H102Q108 207 108 200z', '#ffd23f', S4)
      + limb(arm[0]) + limb(arm[3])
      + p('M56 138Q80 146 104 138Q112 146 113 158L108 172H52L47 158Q48 146 56 138z', '#ff8f7a', S4) + p('M50 152h60M50 163h60', 'none', W(3).replace(K, '#fff'))
      + p('M62 156H98V170H112L114 189H84L80 183L76 189H46L48 170H62z', COL.mina, S4) + p('M63 157L60 141M97 157L100 141', 'none', W(6).replace(K, '#7d50c8'))
      + p('M80 176q-9-6-9-11q2-5 6-3l3 3l3-3q5-2 6 3q0 5-9 11z', '#fff', W(2))
      + el(arm[1], arm[2], 8, 8, SKIN, S4) + el(arm[4], arm[5], 8, 8, SKIN, S4)
      + p('M30 88C28 52 54 42 80 42C106 42 132 52 130 88C132 118 110 134 80 134C50 134 28 118 30 88z', SKIN, S4)
      + el(50, 113, 9, 6.5, '#ff8fa3', 'opacity=".6"') + el(110, 113, 9, 6.5, '#ff8fa3', 'opacity=".6"') + eye(60) + eye(100)
      + (m === 'sad' ? p('M50 80q8-7 16-3M110 80q-8-7-16-3M71 123q9-8 18 0', 'none', W(3.5))
        : p('M51 80q8-5 16-1M93 79q8-4 16 1', 'none', W(3)) + (m === 'wow' ? el(80, 121, 6, 7, '#9e2f3d', W(3)) : p('M68 114Q80 130 92 114Q80 119 68 114z', '#9e2f3d', W(3))))
      + p('M77 105q3 3 7 0', 'none', W(3).replace(K, '#d99a78'))
      + p('M25 100Q18 34 80 32Q142 34 135 100Q128 96 127 80Q104 78 88 62Q70 80 34 80Q32 96 25 100z', HAIR, S4) + p('M50 46q10-7 22-7M94 40q12 2 20 10', 'none', W(3).replace(K, '#a5714e'))
      + T(120, 58, 1, [0, 72, 144, 216, 288].map(a => `<ellipse cy="-8" rx="6" ry="7.500" fill="#fff" stroke="${K}" stroke-width="2.500" transform="rotate(${a})"/>`).join('') + el(0, 0, 5, 5, '#ffc928', W(2.5)));
  }
  const inner = h => String(h).replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const bean = m => (window.ART && ART.siblingRaw ? inner(ART.siblingRaw({ mood: m || 'happy' })) : '');
  const bum = m => { const h = window.ART && ART.heroRaw ? ART.heroRaw(ART.DEFAULT_LOOK, { mood: m || 'happy' }) : ''; return inner(h); };
  const DRAW = { mina, bean };
  // người đứng: x là tâm, y là chân; o: m mặt, c lớp cử động, flip quay lại
  const kid = (w, x, y, s, o = {}) => T(x - 80 * s, y - 207 * s, s, (o.flip ? `<g transform="translate(160 0) scale(-1 1)">${DRAW[w](o.m)}</g>` : DRAW[w](o.m)), o.c);
  const ted = (x, y, s, c = '') => `<g transform="translate(${x - 100 * s} ${y - 234 * s}) scale(${s})"><g class="${c}">${inner(G.BK.body('happy')).replace(/class="[^"]*"/g, '')}</g></g>`;
  const face = w => (w === 'teddy' ? svg('teddy') : `<svg viewBox="14 14 132 128" style="display:block;overflow:hidden">${DRAW[w]()}</svg>`);
  A.mina_face = `<svg x="0" y="0" width="100" height="100" viewBox="14 14 132 128">${mina()}</svg>`;
  // Mina dẫn trò, khung 200x240 như Teddy
  const host = m => `<svg viewBox="0 0 200 240" class="BK-ted">${T(12, 8, 1.1, mina(m === 'sad' || m === 'wow' ? m : 'happy'))}</svg>`;

  // ---------- nhà cây, khung 600x560, đất ở y = 560. n: số tập đã xong (0 đến 6)
  const heart = (x, y, s, f = '#ff5a7a') => T(x, y, s, p('M0 30Q-32 8-26-10Q-18-24-4-14L0-9L4-14Q18-24 26-10Q32 8 0 30z', f, W(4)));
  const FLOOR = 338;
  const tree = p('M262 562Q276 470 262 380L170 290L190 272L278 336L286 180H322L330 336L424 262L440 282L340 384Q330 470 356 562Q310 548 262 562z', '#a8713f', S4) + p('M290 540q6-70 0-130M322 520q-8-50 0-100', 'none', W(4).replace(K, '#865527'));
  const leaves = p('M70 300Q-6 268 30 196Q10 110 104 100Q130 10 226 40Q300-30 380 34Q480 8 500 98Q594 116 566 200Q600 280 520 300Q480 334 430 300H170Q118 334 70 300z', '#57b84a', S4)
    + p('M100 190q20-24 44-6M200 90q24-24 50-6M430 110q26-18 46 4M480 220q22-16 40 4M90 250q18-14 34 0', 'none', W(6).replace(K, '#83d66a')) + [[70, 210], [160, 120], [450, 80], [530, 170], [510, 262], [110, 280]].map(a => el(a[0], a[1], 9, 9, '#ff5a5a')).join('');
  const floor = p(`M150 ${FLOOR + 22}L270 440M450 ${FLOOR + 22}L334 440`, 'none', W(16)) + p(`M150 ${FLOOR + 22}L270 440M450 ${FLOOR + 22}L334 440`, 'none', W(9).replace(K, '#c98a4b')) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => rect(76 + i * 56, FLOOR, 56, 24, 5, i % 2 ? COL.mina : COL.bean)).join('');
  const ladder = p(`M392 ${FLOOR + 6}L376 560M450 ${FLOOR + 6}L466 560`, 'none', W(16)) + p(`M392 ${FLOOR + 6}L376 560M450 ${FLOOR + 6}L466 560`, 'none', W(9).replace(K, '#e0a868')) + [0, 1, 2, 3, 4].map(i => rect(386 - i * 3 - 2, 372 + i * 38, 74 + i * 6, 13, 5, '#ffe2ae')).join('');
  const walls = n => rect(188, 196, 112, 142, 4, '#ffdf6e') + rect(300, 196, 112, 142, 4, '#c9a8f7') + p('M188 232h112M188 268h112M188 304h112M300 232h112M300 268h112M300 304h112', 'none', W(2.5).replace('"/>', '" opacity=".35"/>'))
    + rect(268, 240, 64, 98, 26, n > 5 ? '#fff3b0' : '#7a4a2a') + [204, 344].map((x, i) => rect(x, 226, 50, 50, 8, n > 5 ? '#fff3b0' : '#d8f1ff') + p(`M${x + 25} 226v50M${x} 251h50`, 'none', W(3))).join('') + (n > 4 ? T(207, 234, .44, A.teddy) + T(350, 236, .4, A.bmd_book || A.ball) + rect(198, 276, 62, 10, 4, '#ff8f7a') + rect(338, 276, 62, 10, 4, '#ff8f7a') + [212, 229, 246, 352, 369, 386].map((x, i) => el(x, 270, 7, 7, ['#ff7ab0', '#fff', '#ff9f43'][i % 3])).join('') : '');
  const roof = p('M156 206L300 92L444 206Q440 218 426 214H174Q160 218 156 206z', '#ff6f61', S4) + p('M206 190q16 14 32 0t32 0t32 0t32 0t32 0t32 0M246 156q16 14 32 0t32 0t32 0', 'none', W(4).replace(K, '#c9463b')) + heart(300, 128, .8, '#fff');
  const lights = p('M78 362Q130 412 186 364Q240 412 300 364Q350 412 404 364Q470 412 522 362', 'none', W(3)) + [[104, 384], [160, 382], [214, 383], [270, 383], [330, 383], [378, 382], [434, 383], [492, 384]].map((a, i) => `<g class="BM-lit" style="animation-delay:${i * .2}s">${el(a[0], a[1], 19, 19, '#fff3a8', 'opacity=".55"')}${el(a[0], a[1], 9, 10, ['#ffd23f', '#ff7ab0', '#7fe0ff', '#9be86a'][i % 4])}</g>`).join('')
    + p('M300 92V44', 'none', W(5)) + p('M300 44q22-10 44 2q12 4 20-2v30q-10 6-22 0q-20-8-42 2z', '#ff7ab0', S4);
  const house = n => tree + leaves + (n > 0 ? floor : '') + (n > 1 ? ladder : '') + (n > 2 ? walls(n) : '') + (n > 3 ? roof : '') + (n > 5 ? lights : '');
  const icon = n => `<svg viewBox="0 0 600 580" style="overflow:visible">${el(310, 562, 180, 14, 'rgba(43,33,64,.18)', N)}${house(n)}</svg>`;

  // ---------- cảnh truyện 1280x800: nền, nhà cây, người
  const HX = 265, HY = 62, HS = 1.25, GY = 762;                       // đặt nhà trong cảnh; mặt đất
  const UP = HY + FLOOR * HS + 2, ground = `<path d="M0 690Q640 640 1280 676V800H0z" fill="#7ccf62"/>`;
  const rain = () => `<g fill="none" stroke="#5bb8f5" stroke-width="5" stroke-linecap="round" class="BM-rain">${Array.from({ length: 46 }, (_, i) => `<path d="M${(i * 173) % 1290} ${(i * 97) % 800}l-8 30"/>`).join('')}</g>`;
  const view = (n, extra = '', sky = '#bfe9ff', front = '') => meadow(sky, sky === '#bfe9ff' ? '#a9e58c' : '#86bd86', '#7ccf62', '').replace(/<\/svg>\s*$/, `${ground}${el(640, 764, 230, 16, 'rgba(43,33,64,.16)', N)}${T(HX, HY, HS, house(n))}${extra}${front}</svg>`);
  const CSS = `
.BM-film{position:absolute;inset:0;z-index:20;background:#bfe9ff;animation:BM-fade .3s}.BM-film>svg{width:100%;height:100%;display:block}
.BM-hop,.BM-hop2,.BM-sway,.BM-in,.BM-inr,.BM-pop{transform-box:fill-box;transform-origin:50% 100%}
.BM-hop{animation:BM-hop .6s ease-out infinite}.BM-hop2{animation:BM-hop .6s ease-out .3s infinite}.BM-sway{animation:BM-sway 1.8s ease-in-out infinite}
.BM-in{animation:BM-in 1.5s ease-out backwards}.BM-inr{animation:BM-inr 1.5s ease-out backwards}.BM-pop{animation:BM-pop .6s ease-out .2s backwards}
.BM-rain{animation:BM-rain .5s linear infinite}.BM-lit{animation:BM-lit 1.6s ease-in-out infinite}
@keyframes BM-fade{from{opacity:0}}@keyframes BM-hop{40%{transform:translateY(-22px)}}@keyframes BM-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes BM-in{0%{transform:translateX(-420px)}25%{transform:translate(-300px,-18px)}50%{transform:translateX(-180px)}75%{transform:translate(-70px,-18px)}}
@keyframes BM-inr{0%{transform:translateX(420px)}25%{transform:translate(300px,-18px)}50%{transform:translateX(180px)}75%{transform:translate(70px,-18px)}}
@keyframes BM-pop{0%{transform:scale(0)}70%{transform:scale(1.15)}}@keyframes BM-rain{from{transform:translate(8px,-30px)}to{transform:translate(-8px,30px)}}@keyframes BM-lit{50%{opacity:.55}}
`;
  // cho chạy các cảnh: [tranh, câu đọc, tiếng]
  const film = async (c, shots) => {
    const f = G.el('div', 'BM-film'); c.root.appendChild(f);
    for (const [pic, line, sfx] of shots) { f.innerHTML = pic(); if (sfx) G.sfx(sfx); await c.nap(350); await c.say(line); await c.nap(450); }
    f.remove();
  };
  const linesOf = shots => shots.flatMap(s => [].concat(s[1]));
  const BYE = EN(`Bye-bye, ${BEAN}! See you soon!`);
  const episodes = [];
  // một tập: thêm phần chung cho mọi tập rồi giao cho khung
  function episode(d) {
    const n = episodes.length + 1; episodes.push(d.id);
    game({ zone: 'mina', host, rounds: 4, start: 0, bg: meadow('#cdeeff', '#a9e58c', '#7ccf62'), end: n < 6 ? BYE : EN('Best friends!'), ...d,
      css: CSS + (d.css || ''), lines: [...linesOf(d.before), ...linesOf(d.after6), ...(d.lines || [])], intro: c => film(c, d.before), outro: c => film(c, d.after6) });
  }
  const kids = (bx, mx, y, s, bo, mo) => kid('bean', bx, y, s, bo) + kid('mina', mx, y, s, mo);

  // ===== Tập 1: gặp nhau, lát sàn. Mina tự đặt một tấm, rồi đến lượt bé tìm tấm giống vậy =====
  const SH = {
    star: ['Ngôi sao', '#5bb8f5', p('M0 -30l9 18l20 3l-14 14l3 20l-18 -10l-18 10l3 -20l-14 -14l20 -3z', '#ffd23f')], heart: ['Trái tim', '#9be86a', T(0, -2, .95, p('M0 30Q-32 8-26-10Q-18-24-4-14L0-9L4-14Q18-24 26-10Q32 8 0 30z', '#ff5a7a'))],
    flower: ['Bông hoa', '#ffb35c', [0, 72, 144, 216, 288].map(i => el(0, -17, 10, 13, '#fff', `${S} transform="rotate(${i})"`)).join('') + el(0, 0, 9, 9, '#ffd23f')], moon: ['Mặt trăng', '#a274ea', p('M8 -28A29 29 0 1 0 26 14A24 24 0 0 1 8 -28z', '#fff3b0')],
    leaf: ['Chiếc lá', '#ff9ecb', p('M-26 20Q-30 -24 26 -26Q28 24 -26 20zM-26 20L10 -12', '#6cc94f')], drop: ['Giọt nước', '#ffd98a', p('M0 -30Q28 4 20 18Q0 40 -20 18Q-28 4 0 -30z', '#5bb8f5')],
  };
  // tấm gỗ: hình + màu nền; khoá phụ "hình/màu của hình khác" cho đáp án sai ở mức khó
  const plank1 = v => { const [f, c] = v.split('/'); return rect(-46, -46, 92, 92, 12, SH[c || f][1]) + p('M-36 -34h26M14 36h22', 'none', W(3).replace(K, 'rgba(43,33,64,.35)')) + SH[f][2]; };
  const tile1 = (v, w) => `<svg viewBox="-50 -50 100 100" style="width:${w}px;height:${w}px;display:block;overflow:visible">${plank1(v)}</svg>`;
  const SHK = Object.keys(SH), SAME = [EN(`Your turn, ${BEAN}!`), EN('Find the same!')], ME = EN('My turn!'), SAMES = [EN('The same!'), 'Hai tấm giống nhau rồi!'], DIFF = ['Tấm này khác rồi.', `Con nhìn tấm của ${MINA} nhé.`];
  const row1 = (l, now) => `<svg viewBox="0 0 824 150" style="width:940px;height:171px;display:block;overflow:visible">${Array.from({ length: 8 }, (_, i) => T(58 + i * 101, 62, 1, l[i] ? plank1(l[i]) : `<rect x="-44" y="-44" width="88" height="88" rx="12" fill="${i === now ? '#fff3b0' : 'rgba(255,250,240,.5)'}" stroke="${K}" stroke-width="4" stroke-dasharray="11 9" opacity="${i === now ? 1 : .4}"/>`, l[i] && i === l.length - 1 ? 'BM-pop' : '')).join('')}${rect(0, 116, 824, 20, 8, '#a8713f')}</svg>`;
  episode({
    id: 'be_minaa', title: 'Bạn Mina Tới Chơi', icon: '👋', skill: 'toan.be_mina1', tile: 'mina_face', color: '#e6d6ff', items: Object.fromEntries(SHK.map((k, i) => [k, { lv: i < 4 ? 0 : 1 }])),
    before: [
      [() => view(0, kid('bean', 270, GY, 1.35, { c: 'BM-sway' })), 'Trong vườn có một cái cây thật to.'],
      [() => view(0, kid('bean', 270, GY, 1.35, { m: 'wow', c: 'BM-hop' }) + kid('mina', 1010, GY, 1.35, { c: 'BM-inr' })), [`A, bạn ${MINA} tới chơi!`, EN(`Hello, ${MINA}!`)], 'pop'],
      [() => view(0, kids(250, 1030, GY, 1.35, { c: 'BM-hop' }, { m: 'wow', c: 'BM-hop2' })), 'Hai bạn rủ nhau xây một ngôi nhà trên cây.'],
    ],
    after6: [[() => view(1, kids(250, 1030, GY, 1.35, { m: 'wow', c: 'BM-hop' }, { c: 'BM-hop2' })), `Sàn nhà xong rồi! ${BEAN} một tấm, ${MINA} một tấm, làm nhanh thật nhanh.`, 'win']],
    hello: `Mình lát sàn nhà nhé. ${MINA} đặt một tấm, rồi đến lượt con.`,
    ask: () => SAME, told: () => SAMES, label: k => `Tìm tấm giống: ${SH[k][0]}`, lines: [ME, ...DIFF],
    card: k => { const j = SHK[(SHK.indexOf(k) + 1) % 4]; return { ask: [EN('Find the same!')], show: tile1(k, 170), opts: [{ html: tile1(k, 150), ok: true }, { html: tile1(j, 150) }], why: SAMES, brief: SAMES }; },
    css: '.be_minaa .BK-c{width:220px;height:220px}.be_minaa .BK-c>svg{width:160px;height:160px}.be_minaa .BK-main{gap:44px}',
    play: async (c, k, lv) => {
      const l = c.floor || (c.floor = []), top = G.el('div', '', row1(l, l.length)), row = G.el('div', 'BK-row'); c.main.append(top, row);
      c.ear.disabled = true; c.host.classList.add('joy'); await c.say(ME); l.push(k); top.innerHTML = row1(l); G.sfx('pop'); await c.nap(700); c.host.classList.remove('joy');   // Mina tự đặt
      top.innerHTML = row1(l, l.length);
      const o = G.shuffle(SHK.filter(x => x !== k)), opts = lv > 0 ? [k, `${k}/${o[0]}`, `${o[1]}/${k}`] : [k, o[0]];
      const btns = G.shuffle(opts).map(v => { const b = G.el('button', 'BK-c', tile1(v, 160)); b._k = v; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, SAME, { wrong: () => DIFF });
      btns.find(b => b._k === k).style.visibility = 'hidden'; l.push(k); top.innerHTML = row1(l); G.sfx('pop'); await c.say(SAMES); return first;
    },
  });

  // ===== Tập 2: bắc thang. Thanh nào vừa khít? =====
  const LEN = { s: 150, m: 220, l: 290 }, RUNG = ['s', 'm', 'l'], RY = { s: 62, m: 152, l: 242 }, LN = { s: 'ngắn', m: 'vừa', l: 'dài' };
  const bar = (w, c = '#ffd98a') => rect(-w / 2, -15, w, 30, 9, c) + p(`M${-w / 2 + 16} -4h${w * .4}M${w / 2 - 16 - w * .3} 6h${w * .3}`, 'none', W(3).replace(K, '#c98a4b'));
  const rungs = (hole, done) => `<svg viewBox="0 0 420 310" style="width:350px;height:258px;display:block;overflow:visible">${p('M139 4L49 306M281 4L371 306', 'none', W(26))}${p('M139 4L49 306M281 4L371 306', 'none', W(17).replace(K, '#c98a4b'))}${RUNG.map(r => `<g transform="translate(210 ${RY[r]})">${r === hole && !done ? `<rect x="${-LEN[r] / 2}" y="-15" width="${LEN[r]}" height="30" rx="9" fill="#fff3b0" stroke="${K}" stroke-width="4" stroke-dasharray="10 8"/>` : `<g${r === hole ? ' class="BM-pop"' : ''}>${bar(LEN[r], r === hole ? '#9be86a' : '#ffd98a')}</g>`}</g>`).join('')}</svg>`;
  const stick = r => `<svg viewBox="-150 -40 300 80" style="width:250px;height:67px;display:block;overflow:visible">${bar(LEN[r])}</svg>`;
  const FIT = [EN('Which one fits?'), 'Thanh nào vừa khít?'], FITS = [EN('It fits!'), 'Vừa khít rồi!'];
  episode({
    id: 'be_minab', title: 'Bắc Thang Lên Cây', icon: '🪜', skill: 'toan.be_mina2', tile: 'mina_ladder', color: '#ffe6b0', items: { s: { lv: 0 }, l: { lv: 0 }, m: { lv: 1 } },
    before: [
      [() => view(1, kids(250, 1030, GY, 1.35, { m: 'wow', c: 'BM-hop' }, { c: 'BM-sway' })), `Sàn nhà ở cao quá. ${BEAN} nhảy lên mà không tới.`],
      [() => view(1, kids(250, 1030, GY, 1.35, { m: 'sad' }, { m: 'wow', c: 'BM-hop' })), `${MINA} nghĩ ra rồi. Mình bắc một cái thang nhé!`, 'pop'],
    ],
    after6: [
      [() => view(2, kid('mina', 850, UP, .95, { c: 'BM-pop' }) + kid('bean', 1010, GY, 1.35, { m: 'wow' })), `${BEAN} giữ thang cho ${MINA} trèo lên trước.`],
      [() => view(2, kids(440, 850, UP, .95, { m: 'wow', c: 'BM-hop' }, { c: 'BM-hop2' })), `Rồi ${MINA} vẫy ${BEAN} lên. Trên này mát quá!`, 'win'],
    ],
    hello: 'Thang thiếu một bậc. Con tìm thanh gỗ vừa khít nhé.',
    ask: () => FIT, told: () => FITS, label: k => `Thanh gỗ ${LN[k]}`, lines: [EN('Too long!'), 'Thanh này dài quá.', EN('Too short!'), 'Thanh này ngắn quá.'],
    card: k => { const j = k === 's' ? 'l' : 's'; return { ask: FIT, show: rungs(k).replace('width:350px;height:258px', 'width:271px;height:200px'), opts: [{ html: stick(k).replace('width:250px;height:67px', 'width:190px;height:60px'), ok: true }, { html: stick(j).replace('width:250px;height:67px', 'width:190px;height:60px') }], why: FITS, brief: FITS }; },
    css: '.be_minab .BK-c{width:280px;height:140px;border-radius:34px}.be_minab .BK-c>svg{width:250px;height:67px}.be_minab .BK-main{gap:34px}.be_minab .BK-row{gap:20px}',
    play: async (c, k, lv) => {
      const top = G.el('div', '', rungs(k)), row = G.el('div', 'BK-row'); c.main.append(top, row);
      const opts = lv > 0 ? RUNG : [k, k === 's' ? 'l' : k === 'l' ? 's' : 'l'];
      const btns = G.shuffle(opts).map(r => { const b = G.el('button', 'BK-c', stick(r)); b._k = r; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, FIT, { wrong: j => (LEN[j] > LEN[k] ? [EN('Too long!'), 'Thanh này dài quá.'] : [EN('Too short!'), 'Thanh này ngắn quá.']) });
      btns.find(b => b._k === k).style.visibility = 'hidden'; top.innerHTML = rungs(k, true); G.sfx('pop'); await c.say(FITS); return first;
    },
  });
  A.mina_ladder = `<g transform="translate(12 22) scale(.18)">${inner(rungs('', true))}</g>`;

  // ===== Tập 3: sơn tường. Bean thích vàng, Mina thích tím: cái nào của bạn? =====
  const THING = {
    cup: ['cup', 'cái cốc', f => p('M18 26h50v46q0 16-16 16H34q-16 0-16-16z', f) + p('M68 38q22-4 20 14t-20 14', 'none', W(8)) + p('M68 38q22-4 20 14t-20 14', 'none', W(3).replace(K, f)) + p('M28 38v26', 'none', W(5).replace(K, 'rgba(255,255,255,.7)'))],
    hat: ['hat', 'cái mũ', f => p('M62 58Q92 54 97 70Q82 78 60 70z', f) + p('M10 68Q8 24 42 24T76 68Q42 58 10 68z', f) + p('M42 24q-14 14-14 38M42 24q14 14 16 38') + el(42, 23, 6, 5, '#fff') + p('M24 38q-6 8-6 16', 'none', W(5).replace(K, 'rgba(255,255,255,.7)'))],
    ball: ['ball', 'quả bóng', f => el(50, 50, 38, 38, f) + p('M12 50q38 18 76 0M50 12q-18 38 0 76') + el(34, 32, 7, 9, 'rgba(255,255,255,.7)', N)],
    flag: ['flag', 'lá cờ', f => p('M22 10v82', 'none', W(8)) + p('M24 14q20-10 34 0t32-2v42q-16 10-32 2t-34 0z', f)],
    bag: ['bag', 'cái ba lô', f => p('M36 24q0-16 14-16t14 16', 'none', W(6)) + p('M20 44q0-24 30-24t30 24v40q0 8-8 8H28q-8 0-8-8z', f) + p('M30 58h40v22H30z', '#fff') + p('M46 58v8h8v-8')],
  };
  const thing = (t, w) => THING[t][2](COL[w]);
  const like = w => `<svg viewBox="0 0 330 215" style="width:414px;height:270px;display:block;overflow:visible">${kid(w, 95, 212, 1, {})}`;
  const likes = (w, show) => like(w) + p('M190 20h110q20 0 20 20v62q0 20-20 20H232l-34 24l6-24h-14q-20 0-20-20V40q0-20 20-20z', '#fff', S4) + (show ? T(214, 32, 1.2, p('M30 8Q58 30 52 46Q44 64 24 58Q4 52 10 32Q14 18 30 8z', COL[w])) : `<text x="246" y="98" font-size="74" font-weight="900" text-anchor="middle" fill="${K}" font-family="Arial">?</text>`) + '</svg>';
  const three = Object.keys(THING), it3 = {};
  three.forEach((t, i) => ['bean', 'mina'].forEach(w => { it3[w + '_' + t] = { lv: i < 3 ? 0 : 1 }; }));
  const cut = k => k.split('_'), forWho = k => EN(`Which ${THING[cut(k)[1]][0]} is for ${NAME[cut(k)[0]]}?`), LIKE = { bean: `${BEAN} thích màu vàng.`, mina: `${MINA} thích màu tím.` };
  const told3 = k => { const [w, t] = cut(k); return [EN(`A ${EC[w]} ${THING[t][0]} for ${NAME[w]}!`)]; };
  episode({
    id: 'be_minac', title: 'Màu Bạn Thích', icon: '🎨', skill: 'kn.be_mina3', tile: 'mina_paint', color: '#ffe0ec', items: it3,
    before: [
      [() => view(2, kid('bean', 440, UP, .95, { c: 'BM-hop' }) + kid('mina', 850, UP, .95) + T(330, 150, 1.5, `<g class="BM-pop">${p('M30 8Q58 30 52 46Q44 64 24 58Q4 52 10 32Q14 18 30 8z', COL.bean)}</g>`)), [LIKE.bean, EN(`${BEAN} likes yellow.`)]],
      [() => view(2, kid('bean', 440, UP, .95) + kid('mina', 850, UP, .95, { c: 'BM-hop' }) + T(890, 150, 1.5, `<g class="BM-pop">${p('M30 8Q58 30 52 46Q44 64 24 58Q4 52 10 32Q14 18 30 8z', COL.mina)}</g>`)), [LIKE.mina, EN(`${MINA} likes purple.`)]],
      [() => view(2, kids(440, 850, UP, .95, { c: 'BM-hop' }, { m: 'wow', c: 'BM-hop2' })), 'Vậy mình sơn nửa tường vàng, nửa tường tím nhé!', 'pop'],
    ],
    after6: [[() => view(3, kids(420, 870, UP, .95, { m: 'wow', c: 'BM-hop' }, { c: 'BM-hop2' })), 'Tường nhà có cả hai màu. Bạn nào cũng thích!', 'win']],
    hello: 'Hai bạn soạn đồ mang lên nhà. Con nhớ xem mỗi bạn thích màu gì nhé.',
    ask: k => [forWho(k)], told: told3, label: k => `${THING[cut(k)[1]][1]} của ${NAME[cut(k)[0]]}`, lines: [...Object.values(LIKE), ...three.flatMap(t => ['bean', 'mina', 'red'].map(w => EN(`This ${THING[t][0]} is ${EC[w]}.`)))],
    card: k => { const [w, t] = cut(k), o = w === 'bean' ? 'mina' : 'bean'; return { ask: [LIKE[w], forWho(k)], show: likes(w, true).replace('width:414px;height:270px', 'width:300px;height:196px'), opts: [{ html: svg(thing(t, w), 150), ok: true }, { html: svg(thing(t, o), 150) }], why: told3(k), brief: told3(k) }; },
    css: '.be_minac .BK-c{width:240px;height:240px}.be_minac .BK-c>svg{width:186px;height:186px}',
    play: async (c, k, lv) => {
      const [w, t] = cut(k), hint = lv === 0, top = G.el('div', '', likes(w, hint)), row = G.el('div', 'BK-row'); c.main.append(top, row);
      const btns = G.shuffle(lv > 0 ? ['bean', 'mina', 'red'] : ['bean', 'mina']).map(x => { const b = G.el('button', 'BK-c', svg(thing(t, x))); b._k = x; row.appendChild(b); return b; });
      const first = await c.choose(w, btns, [forWho(k)], { q: k, wrong: x => { top.innerHTML = likes(w, true); return [EN(`This ${THING[t][0]} is ${EC[x]}.`), LIKE[w]]; } });
      top.innerHTML = likes(w, true).replace('<g transform="translate(15 5) scale(1)">', '<g transform="translate(15 5) scale(1)" class="BM-hop">');
      await c.say(told3(k)); return first;
    },
  });
  A.mina_paint = p('M34 62h32v30q0 6-16 6t-16-6z', '#5bb8f5') + p('M42 62V44h16v18z', '#e0a868') + p('M36 44h28q4-20-6-38q-6 10-10 0q-4 12-10 2q-8 18-2 36z', COL.mina) + p('M36 44h16q2-20-4-38q-4 12-10 2q-8 18-2 36z', COL.bean) + p('M34 70h32');

  // ===== Tập 4: lợp mái. Đồ nào nặng? Một mình không nổi, hai bạn cùng nhấc =====
  const HEAVY = { table: ['bmd_table', 'table', 'cái bàn', 0], stone: ['BFL_stone', 'stone', 'hòn đá', 0], log: ['bmd_wood', 'log', 'khúc gỗ', 0], crate: ['bmd_crate', 'box', 'cái thùng gỗ', 1], pumpkin: ['pl_pumpkin', 'pumpkin', 'quả bí ngô', 1] };
  const LIGHT = { leaf: ['BFL_leaf', 'leaf'], paper: ['bmd_plane', 'paper plane'], flower: ['bh_flower', 'flower'], kite: ['day_kite', 'kite'] };
  const thing4 = j => (HEAVY[j] || LIGHT[j]), HV = EN('Which one is heavy?'), TRY = `Con chạm vào để giúp ${BEAN} nhấc nhé.`, HELP = `Nặng quá! ${MINA} ơi, giúp ${BEAN} với!`, COME = EN('I can help!'), AGAIN = `${MINA} tới rồi! Con chạm lần nữa nhé.`, UPP = EN('One, two, up!');
  const told4 = k => [EN(`The ${HEAVY[k][1]} is heavy!`)];
  const lift = (k, b, m) => `<svg viewBox="0 0 700 380" style="width:900px;height:488px;display:block;overflow:visible">${el(350, 362, 300, 16, 'rgba(43,33,64,.14)', N)}<g transform="translate(350 ${b && m ? 150 : 268}) rotate(${b === m ? 0 : b ? 9 : -9}) scale(1.9) translate(-50 -50)" style="transition:transform .5s">${A[HEAVY[k][0]]}</g></svg>`;
  episode({
    id: 'be_minad', title: 'Hai Bạn Cùng Khiêng', icon: '💪', skill: 'kh.be_mina4', tile: 'mina_roof', color: '#ffd9cf', rounds: 3, items: Object.fromEntries(Object.keys(HEAVY).map(k => [k, { lv: HEAVY[k][3] }])),
    before: [
      [() => view(3, kids(420, 870, UP, .95, { m: 'sad' }, { m: 'wow' }) + T(150, 60, 1.8, A.pl_sun)), 'Nắng chiếu vào nhà rồi. Nhà mình chưa có mái!'],
      [() => view(3, T(-100, 569, .9, `<g class="BM-sway">${roof}</g>`) + kid('bean', 390, GY, 1.35, { m: 'sad' }) + kid('mina', 870, UP, .95, { m: 'wow', c: 'BM-hop' })), `Mái nhà nặng quá. Một mình ${BEAN} không nhấc nổi.`],
    ],
    after6: [[() => view(4, kids(420, 870, UP, .95, { m: 'wow', c: 'BM-hop' }, { c: 'BM-hop2' })), 'Một, hai, ba, nhấc! Hai bạn cùng làm, mái nhà lên rồi!', 'win']],
    hello: 'Trước tiên mình chuyển đồ nhé. Món nào nặng thì hai bạn cùng khiêng.',
    ask: () => [HV], told: told4, label: k => `Đồ nặng: ${HEAVY[k][2]}`, lines: [TRY, HELP, COME, AGAIN, UPP, ...Object.values(LIGHT).map(x => EN(`The ${x[1]} is light.`))],
    card: k => ({ ask: [HV], show: svg('teddy_wow', 190), opts: [{ html: svg(HEAVY[k][0], 150), ok: true }, { html: svg('BFL_leaf', 150) }], why: told4(k), brief: told4(k) }),
    css: `.BM-pal{position:absolute;bottom:8px;width:250px;height:330px;pointer-events:none}.BM-pal svg{width:100%;height:100%;overflow:visible;display:block}.BM-stage{position:relative;width:960px;height:500px}.BM-obj{position:absolute;left:330px;bottom:26px;width:300px;height:300px;padding:0;border:0;background:none;transition:transform .5s}.BM-obj svg{width:200px!important;height:200px!important;margin:92px auto 0}.BM-obj::before{content:"";position:absolute;left:30px;right:30px;bottom:6px;height:46px;border-radius:50%;background:rgba(43,33,64,.14)}.BM-obj.wait::before{background:#ffd23f;box-shadow:0 0 30px 20px #ffe98a}.BM-obj.wait svg{animation:BM-hop .8s ease-out infinite;transform-origin:50% 100%}.BM-obj.tilt{transform:rotate(-9deg)}.BM-obj.up{transform:translateY(-150px)}.BM-obj.up::before{opacity:0}`,
    play: async (c, k, lv) => {
      const row = G.el('div', 'BK-row'), lights = G.shuffle(Object.keys(LIGHT)).slice(0, lv > 0 ? 2 : 1); c.main.append(row);
      const btns = G.shuffle([k, ...lights]).map(j => { const b = G.el('button', 'BK-c', svg(thing4(j)[0])); b._k = j; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, [HV], { wrong: j => [EN(`The ${LIGHT[j][1]} is light.`)] });
      await c.say(told4(k));
      // bé giúp Bean nhấc: lần đầu không nổi, Mina tự chạy tới, lần sau hai bạn nhấc được
      c.host.style.visibility = 'hidden'; c.main.innerHTML = ''; c.ear.disabled = true;
      const st = G.el('div', 'BM-stage'), obj = G.el('button', 'BM-obj', svg(HEAVY[k][0])); obj.disabled = true; obj.setAttribute('aria-label', HEAVY[k][2]); c.main.appendChild(st);
      const pal = (w, side, m, cls = '') => { const b = G.el('div', 'BM-pal'); b.style[side] = '40px'; b.draw = (f, x = '') => { b.innerHTML = `<svg viewBox="0 0 160 210"${x ? ` class="${x}"` : ''}>${DRAW[w](f)}</svg>`; }; b.draw(m, cls); st.appendChild(b); return b; };
      const touch = async line => {
        await c.say(line);
        await c.guard(new Promise(res => { obj.disabled = false; obj.classList.add('wait'); obj.dataset.count = '1'; obj.onclick = res; obj.onpointerup = e => { if (!e.isPrimary && !obj.disabled) res(); }; }));
        obj.disabled = true; obj.classList.remove('wait'); delete obj.dataset.count; G.sfx('tap');
      };
      const bn = pal('bean', 'left', 'happy'); st.appendChild(obj);
      await touch(TRY); bn.draw('wow'); obj.classList.add('tilt'); await c.nap(600); obj.classList.remove('tilt'); bn.draw('sad'); await c.say(HELP);
      const mn = pal('mina', 'right', 'happy', 'BM-inr'); await c.nap(1500); await c.say(COME); bn.draw('happy');
      await touch(AGAIN); bn.draw('wow', 'BM-hop'); mn.draw('wow', 'BM-hop'); obj.classList.add('up'); G.sfx('star'); await c.say(UPP); await c.nap(900);
      c.host.style.visibility = ''; return first;
    },
  });
  A.mina_roof = `<g transform="translate(-54 -28) scale(.35)">${roof}</g>` + p('M20 48h60v40H20z', '#ffdf6e') + p('M50 48h30v40H50z', '#c9a8f7');

  // ===== Tập 5: trời mưa. Mina gọi tên đồ, Bean nghe, nhớ rồi mang vào =====
  const TOY = { ball: ['ball', 'ball', 'quả bóng'], book: ['bmd_book', 'book', 'quyển sách'], teddy: ['teddy', 'teddy', 'gấu bông'], hat: ['bmd_hat', 'hat', 'cái mũ'], car: ['pl_car', 'car', 'ô tô'], shoe: ['pl_shoe', 'shoe', 'chiếc giày'] };
  const towel = p('M26 74Q34 20 80 18Q126 20 134 74L142 116H116L114 66Q80 50 46 66L44 116H18z', '#8fd6ff', S4) + p('M21 98H44M117 98H139', 'none', W(5).replace(K, '#fff'));
  const PLEASE = k => EN(`The ${TOY[k][1]}, please!`), FIRST = k => EN(`The ${TOY[k][1]}`), AND = k => EN(`and the ${TOY[k][1]}, please!`), THATS = k => EN(`That's the ${TOY[k][1]}.`), THX = EN(`Thank you, ${BEAN}!`), toys = Object.keys(TOY);
  episode({
    id: 'be_minae', title: 'Mưa Rồi, Mưa Rồi', icon: '🌧️', skill: 'en.be_mina5', tile: 'umbrella', color: '#cfe6f7', items: Object.fromEntries(toys.map(k => [k, { lv: 0 }])), bg: meadow('#a9c4d8', '#8fc08c', '#74b56a', rain()),
    before: [
      [() => view(4, kids(420, 870, UP, .95, { m: 'wow' }, { m: 'wow' }), '#a9c4d8', rain()), 'Lộp bộp, lộp bộp! Ôi, trời mưa rồi!'],
      [() => view(4, kid('mina', 870, UP, .95, { m: 'wow', c: 'BM-hop' }) + kid('bean', 250, GY, 1.35, { c: 'BM-sway' }) + T(960, 640, 1.1, A.ball) + T(1090, 650, 1.05, A.teddy), '#a9c4d8', rain()), `Đồ chơi còn ở ngoài sân. ${MINA} gọi tên, ${BEAN} chạy đi lấy.`],
    ],
    after6: [[() => view(5, kid('bean', 420, UP, .95) + T(344, UP - 196.65, .95, towel) + kid('mina', 870, UP, .95, { m: 'wow', c: 'BM-hop' }), '#a9c4d8', rain()), `Đồ chơi khô hết rồi! ${BEAN} ướt tóc, ${MINA} đưa khăn cho bạn lau.`, 'win']],
    hello: `Con nghe ${MINA} gọi món gì thì chạm vào món đó nhé.`,
    ask: k => [PLEASE(k)], told: () => [THX], label: k => `Nghe tên: ${TOY[k][2]}`, lines: toys.flatMap(k => [FIRST(k), AND(k), THATS(k)]),
    card: k => { const j = toys[(toys.indexOf(k) + 1) % toys.length]; return { ask: [PLEASE(k)], show: svg('mina_face', 190), opts: [{ html: svg(TOY[k][0], 150), ok: true }, { html: svg(TOY[j][0], 150) }], why: [THATS(k)], brief: [THATS(k)] }; },
    css: `.be_minae .BK-c{width:204px;height:200px}.be_minae .BK-c>svg{width:152px;height:152px}.be_minae .BK-row{gap:22px}.BM-bag{display:flex;gap:26px;align-items:center;height:180px;padding:0 34px;border-radius:40px;border:6px dashed ${K};background:rgba(255,250,240,.75)}.BM-bag div{width:146px;height:146px;border-radius:34px;background:#fff3b0;border:5px solid ${K};display:flex;align-items:center;justify-content:center}.BM-bag div.on{background:#d9ffc9;animation:BK-yes .6s}.be_minae .BK-c.used{visibility:hidden}`,
    play: async (c, k, lv) => {
      const want = lv > 0 ? [k, G.shuffle(toys.filter(x => x !== k))[0]] : [k], pool = G.shuffle([...want, ...G.shuffle(toys.filter(x => !want.includes(x))).slice(0, lv > 0 ? 2 : 1)]);
      const ask = lv > 0 ? [FIRST(want[0]), AND(want[1])] : [PLEASE(k)];
      const bag = G.el('div', 'BM-bag', want.map(() => '<div></div>').join('')), row = G.el('div', 'BK-row'); c.main.append(bag, row);
      const btns = pool.map(j => { const b = G.el('button', 'BK-c', svg(TOY[j][0])); b._k = j; row.appendChild(b); return b; });
      const put = b => { const s = bag.children[want.indexOf(b._k)]; s.innerHTML = svg(TOY[b._k][0], 116); s.classList.add('on'); b.classList.add('used'); G.sfx('pop'); };
      let first;
      if (lv < 1) { first = await c.choose(k, btns, ask, { wrong: j => [THATS(j)] }); put(btns.find(b => b._k === k)); }
      else {                                                          // hai món, lấy món nào trước cũng được
        first = true; let left = want.slice(), miss = 0, again = ask;
        c.lock([...btns, c.ear], true);
        while (left.length) {
          await c.say(again); c.lock(btns.filter(b => !b.classList.contains('used')), false); c.ear.disabled = false; c.ear.classList.remove('g-locked');
          const t0 = performance.now(); let idle;
          const b = await c.guard(new Promise(res => {
            idle = setTimeout(() => res(null), 7000);
            const hook = (x, v) => { const f = () => { if (!x.disabled && performance.now() - t0 > 350) res(v); }; x.onclick = f; x.onpointerup = e => { if (!e.isPrimary) f(); }; };
            btns.forEach(x => { hook(x, x); if (left[0] === x._k) x.dataset.count = '1'; else delete x.dataset.count; }); hook(c.ear, null);
          }));
          clearTimeout(idle); c.lock([...btns, c.ear], true); btns.forEach(x => { x.classList.remove('glow'); delete x.dataset.count; });
          if (!b) continue;
          G.sfx('tap');
          if (left.includes(b._k)) { put(b); left = left.filter(x => x !== b._k); if (left.length) { again = [PLEASE(left[0])]; await c.nap(400); } }
          else { first = false; miss++; c.re(b, 'bad'); await c.say([THATS(b._k)]); again = left.length > 1 ? ask : [PLEASE(left[0])]; if (miss > 1) btns.find(x => x._k === left[0]).classList.add('glow'); }
        }
        await c.good(k, first);
      }
      await c.say(THX); return first;
    },
  });

  // ===== Tập 6: tiệc nhà cây. Mỗi bạn một cái bánh, đĩa nào vừa đủ? =====
  const GUEST = ['bean', 'mina', 'teddy', 'cat', 'rabbit'], NUM = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five' };
  const head = g => (DRAW[g] ? `<svg viewBox="14 14 132 128" style="width:130px;height:126px;display:block">${DRAW[g]()}</svg>` : svg(g, 122));
  const cup = p('M24 52h52l-8 38H32z', '#ffb35c') + p('M36 54l4 34M50 54v34M64 54l-4 34', 'none', W(2.5)) + p('M18 52q-4-14 12-16q2-16 20-16t20 16q16 2 12 16q-8 8-16 0q-8 8-16 0q-8 8-16 0q-8 8-16 0z', '#ff9ecb') + el(50, 18, 8, 8, '#ff4d4d');
  const SPOT = { 1: [[50, 50]], 2: [[32, 50], [68, 50]], 3: [[32, 36], [68, 36], [50, 66]], 4: [[32, 34], [68, 34], [32, 66], [68, 66]], 5: [[24, 36], [50, 30], [76, 36], [36, 66], [64, 66]], 6: [[24, 36], [50, 30], [76, 36], [24, 64], [50, 70], [76, 64]] };
  const plate = n => el(50, 50, 49, 47, '#fff') + el(50, 50, 40, 38, '#d8f1ff', W(2)) + SPOT[n].map(a => T(a[0] - 16, a[1] - 16, .32, cup)).join('');
  const EACH = [EN('One cake for each friend!'), 'Đĩa nào vừa đủ bánh?'], told6 = k => [EN(`${NUM[k]} friends, ${NUM[k].toLowerCase()} cakes!`)], FEW = 'Đĩa này còn thiếu bánh.', MANY = 'Đĩa này thừa bánh.';
  const party = f => view(6, kids(420, 870, UP, .95, { m: 'wow', c: 'BM-hop' }, { m: 'wow', c: 'BM-hop2' }) + T(150, GY - 330, 1.35, bum('happy'), f ? 'BM-hop' : 'BM-in') + ted(1060, GY, 1.15, f ? 'BM-hop2' : 'BM-inr') + (f ? [[300, 110], [980, 120], [200, 260], [1100, 280]].map((a, i) => `<g class="BM-pop">${heart(a[0], a[1], 1.1, ['#ff5a7a', '#ffd23f', '#a274ea', '#7fe0ff'][i])}</g>`).join('') : ''), '#ffd9a8');
  episode({
    id: 'be_minaf', title: 'Tiệc Ở Nhà Cây', icon: '🧁', skill: 'toan.be_mina6', tile: 'mina_cake', color: '#ffe9a8', items: { 2: { lv: 0 }, 3: { lv: 0 }, 4: { lv: 1 }, 5: { lv: 2 } },
    before: [
      [() => view(5, kids(420, 870, UP, .95, { c: 'BM-hop' }, { c: 'BM-hop2' })), 'Nhà cây sắp xong rồi. Hai bạn mở tiệc mời mọi người.'],
    ],
    after6: [
      [() => party(false), [`Anh Bum và Teddy tới rồi! Nhà cây của ${BEAN} và ${MINA} sáng đèn.`], 'win'],
      [() => party(true), 'Từ nay hai bạn có nhà cây để chơi cùng nhau mỗi ngày.', 'star'],
    ],
    hello: 'Mỗi bạn một cái bánh. Con chọn đĩa vừa đủ nhé.',
    ask: () => EACH, told: told6, label: k => `${k} bạn, ${k} cái bánh`, lines: [FEW, MANY],
    card: k => ({ ask: EACH, show: `<div style="display:flex;gap:4px">${GUEST.slice(0, +k).map(g => (DRAW[g] ? head(g).replace('width:130px;height:126px', 'width:92px;height:89px') : svg(g, 86))).join('')}</div>`, opts: [{ html: svg(plate(+k), 150), ok: true }, { html: svg(plate(+k === 2 ? 3 : +k - 1), 150) }], why: told6(k), brief: told6(k) }),
    css: `.BM-g{display:flex;gap:18px}.BM-g>div{width:156px;height:236px;display:flex;flex-direction:column;align-items:center;gap:8px}.BM-g i{width:100px;height:100px;border-radius:50%;border:5px dashed ${K};background:rgba(255,250,240,.7);display:block}.BM-g i.on{border-style:solid;background:#fff;animation:BK-yes .5s}.BM-g i svg{width:84px!important;height:84px!important;margin:3px}.be_minaf .BK-c{width:250px;height:240px}.be_minaf .BK-c>svg{width:204px;height:204px}.be_minaf .BK-main{gap:30px}.be_minaf .BK-row{gap:24px}`,
    play: async (c, k, lv) => {
      const n = +k, top = G.el('div', 'BM-g', GUEST.slice(0, n).map(g => `<div>${head(g)}<i></i></div>`).join('')), row = G.el('div', 'BK-row'); c.main.append(top, row);
      const opts = lv > 0 ? [n, n - 1, n + 1] : [n, n === 2 ? 4 : 1];
      const btns = G.shuffle(opts).map(j => { const b = G.el('button', 'BK-c', svg(plate(j))); b._k = String(j); row.appendChild(b); return b; });
      const first = await c.choose(k, btns, EACH, { wrong: j => [+j < n ? FEW : MANY] });
      for (const s of top.querySelectorAll('i')) { s.innerHTML = svg(cup); s.classList.add('on'); G.sfx('pop'); await c.nap(380); }
      top.querySelectorAll('div').forEach((d, i) => d.classList.add(i % 2 ? 'BM-hop2' : 'BM-hop')); await c.say(told6(k)); return first;
    },
  });
  A.mina_cake = cup;

  // ---------- tiến độ: tập nào mở, mấy tấm gỗ
  const KEY = 'bean_house', get = () => ({ wood: 0, ...(G.LS.get(KEY, {}) || {}) }), has = id => ((G.state && G.state.keys) || []).includes(id);
  const done = () => { const i = episodes.findIndex(id => !has(id)); return i < 0 ? episodes.length : i; };
  const ready = () => { const n = done(); return n < episodes.length && (n === 0 || get().wood >= NEED || !!get().all); };
  document.addEventListener('bum:reward', e => {
    if (G.KID !== 'bean' || !e.detail) return; const id = e.detail.id, h = get();
    if (episodes.includes(id)) { if (e.detail.first) G.LS.set(KEY, { ...h, wood: 0 }); return; }
    const n = done(), was = ready(); if (n === 0 || n >= episodes.length || h.wood >= NEED || !G.BK.games.some(g => g.id === id)) return;
    G.LS.set(KEY, { ...h, wood: h.wood + 1, call: !was && h.wood + 1 >= NEED });
  });
  const wood = on => `<svg viewBox="0 0 60 30" style="width:100%;display:block;overflow:visible">${on ? rect(3, 5, 54, 20, 6, '#e0a868') + p('M12 12h22M26 19h20', 'none', W(2.5).replace(K, '#a8713f')) : `<rect x="3" y="5" width="54" height="20" rx="6" fill="rgba(255,250,240,.7)" stroke="${K}" stroke-width="3" stroke-dasharray="6 5"/>`}</svg>`;

  // ---------- màn nhà cây: tranh lớn, sáu hình tròn là sáu tập
  const SAY = { go: `${MINA} đang đợi con đấy. Con chạm vào hình sáng nhé.`, wood: 'Nhà cây cần thêm gỗ. Con chơi trò khác để lấy gỗ nhé.', call: `Đủ gỗ rồi! ${MINA} gọi con sang nhà cây kìa.`, all: `Nhà cây của ${BEAN} và ${MINA} đây rồi!`, bean: EN(`Hi, ${BEAN}!`), mina: EN(`Hi, ${MINA}!`) };
  G.addPhrases(() => Object.values(SAY), 'bean');
  const LOCK = '<svg viewBox="0 0 100 100" style="overflow:visible">' + p('M30 48V34q0-20 20-20t20 20v14', 'none', W(12)) + p('M30 48V34q0-20 20-20t20 20v14', 'none', W(5).replace(K, '#fff')) + p('M20 46h60v42H20z', '#cfc6dc') + el(50, 64, 7, 7, K, N) + '</svg>';
  const HCSS = CSS + `
.BM-h{position:absolute;inset:0}.BM-kid{position:absolute;padding:0;border:0;background:none}.BM-kid svg{width:100%;height:100%;overflow:visible;display:block}.BM-kid.go svg{animation:BM-hop .5s ease-out 3}
.BM-eps{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:20px}
.BM-e{position:relative;width:136px;height:136px;border-radius:50%;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 rgba(43,33,64,.85);padding:0;display:flex;align-items:center;justify-content:center}
.BM-e>svg{width:84px;height:84px;overflow:visible}.BM-e>svg.f{width:112px;height:112px}.BM-e.lock{background:#e6e0ee;opacity:.85}.BM-e.lock>svg{width:62px;height:62px}
.BM-e.next{box-shadow:0 0 0 9px #ffd23f,0 0 26px 20px #fff3a8;animation:BM-e 1.1s ease-in-out infinite}@keyframes BM-e{50%{transform:scale(1.1)}}
.BM-e b{position:absolute;right:-8px;top:-12px;width:50px;height:50px}.BM-e b svg{width:100%;height:100%;display:block;overflow:visible}
.BM-w{position:absolute;left:50%;top:-52px;transform:translateX(-50%);display:flex;gap:6px;background:#fffaf0;border:4px solid ${K};border-radius:16px;padding:5px 8px}.BM-w i{width:52px;display:block}`;
  const star = `<svg viewBox="0 0 100 100">${p('M50 6l14 29l32 4l-24 22l6 32l-28-16l-28 16l6-32L4 39l32-4z', '#ffd23f', W(7))}</svg>`;
  // tap(nút, việc), play(id): bean_home.js đưa vào
  function screen(box, { tap, play }) {
    const n = done(), rd = ready(), w = get().wood, up = n > 1, r = G.el('div', 'BM-h'); r.appendChild(G.el('style', null, HCSS)); box.appendChild(r);
    const pal = (who, x) => {                                        // x, y theo cảnh 1280x800, đổi ra phần trăm màn
      const s = up ? .95 : 1.15, y = up ? UP : 640, b = G.el('button', 'BM-kid', `<svg viewBox="0 0 160 210">${DRAW[who]()}</svg>`);
      b.setAttribute('aria-label', NAME[who]); b.style.cssText = `left:${(x - 80 * s) / 12.8}%;top:${(y - 207 * s) / 8}%;width:${160 * s / 12.8}%;height:${210 * s / 8}%`;
      tap(b, () => { b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); G.sfx('pop'); G.say(SAY[who]); }); r.appendChild(b); };
    pal('bean', up ? 420 : 300); if (n > 0) pal('mina', up ? 870 : 980);
    const bar = G.el('div', 'BM-eps'); r.appendChild(bar);
    episodes.forEach((id, i) => {
      const g = G.BK.games.find(x => x.id === id), ok = i < n, now = i === n;
      const b = G.el('button', 'BM-e' + (ok ? '' : now && rd ? ' next' : ' lock'), (ok || (now && rd) ? (i ? svg(g.art) : face('mina').replace('<svg', '<svg class="f"').replace('overflow:hidden', 'overflow:hidden!important;border-radius:50%')) : LOCK) + (ok ? `<b>${star}</b>` : '') + (now && !rd ? `<div class="BM-w">${[0, 1].map(j => `<i>${wood(w > j)}</i>`).join('')}</div>` : ''));
      b.dataset.id = id; b.setAttribute('aria-label', g.title); if (ok || (now && rd)) b.style.background = g.color;
      tap(b, () => { if (ok || (now && rd)) play(id); else { G.sfx('tap'); G.say(rd ? SAY.go : SAY.wood); } }); bar.appendChild(b);
    });
    G.say(n >= episodes.length ? SAY.all : rd ? SAY.go : SAY.wood);
  }
  G.BK.house = { episodes, done, ready, wood: () => get().wood, need: NEED, icon: () => icon(done()), plank: wood, back: () => view(done()), screen, minaSvg: () => `<svg viewBox="0 0 160 210" style="overflow:visible">${mina()}</svg>`,
    // vừa đủ gỗ: đọc lời gọi một lần
    call: () => { const h = get(); if (!h.call) return; G.LS.set(KEY, { ...h, call: false }); G.say(SAY.call); }, openAll: () => G.LS.set(KEY, { ...get(), all: true }) };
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

