// ===== Nhiệm vụ "Nhà Phát Minh Nhí" (phatminh) — thử vật liệu (nước, uốn, nhìn xuyên), chế tạo rồi chạy thử, đổi hình đất nặn =====
(function () {
 const { card, pic, EN } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
 const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
 let uid = 0;

 // ---- vật liệu: w thấm nước, b uốn được, s nhìn xuyên được (null = dễ cãi nhau, không hỏi). f màu nền, p hoa văn trong khung 0..100 ----
 const M = {
  giay: { n: 'giấy', en: 'paper', w: 1, b: 1, s: 0, f: '#fff', p: R(10, i => `<path d="M0 ${8 + i * 10}H100" stroke="#8fc1f5" stroke-width="2.5"/>`) + '<path d="M26 0V100" stroke="#ff8a9a" stroke-width="2.5"/>' },
  vai: { n: 'vải', en: 'fabric', w: 1, b: 1, s: 0, f: '#ff9fc8', p: R(6, i => `<path d="M${8 + i * 18} 0V100M0 ${8 + i * 18}H100" stroke="#fff" stroke-width="8" opacity=".5"/>`) + R(6, i => `<path d="M${8 + i * 18} 0V100M0 ${8 + i * 18}H100" stroke="#d9487f" stroke-width="1.6" stroke-dasharray="4 4"/>`) },
  nilon: { n: 'ni lông', en: 'plastic', w: 0, b: 1, s: 1, f: '#c9a6ff', o: .3, p: '<path d="M12 20Q30 34 22 60M40 8Q46 30 66 34M54 92Q60 70 84 66M30 84Q34 74 44 72M76 14Q72 26 88 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>' },
  kinh: { n: 'kính', en: 'glass', w: 0, b: 0, s: 1, f: '#8fdcf5', o: .35, p: '<path d="M-10 70L70 -10M10 90L90 10" stroke="#fff" stroke-width="10" opacity=".75"/><path d="M34 104L104 34" stroke="#fff" stroke-width="4" opacity=".75"/>' },
  kimloai: { n: 'kim loại', en: 'metal', w: 0, b: 0, s: 0, f: '#b9c3d1', p: '<path d="M-10 60L60 -10M40 110L110 40" stroke="#eef3f8" stroke-width="14"/>' + R(16, i => `<circle cx="${14 + i % 4 * 24}" cy="${14 + (i >> 2) * 24}" r="3.6" fill="#75829a"/>`) },
  go: { n: 'gỗ', en: 'wood', w: null, b: 0, s: 0, f: '#cf9354', p: R(7, i => `<path d="M0 ${6 + i * 15}Q25 ${i % 2 ? 0 : 14 + i * 15} 50 ${6 + i * 15}T100 ${6 + i * 15}" fill="none" stroke="#8f5a2c" stroke-width="3"/>`) + '<ellipse cx="66" cy="52" rx="11" ry="7" fill="#a86d38" stroke="#8f5a2c" stroke-width="3"/>' },
  caosu: { n: 'cao su', en: 'rubber', w: 0, b: 1, s: 0, f: '#4d4f66', p: R(6, i => `<path d="M0 ${6 + i * 18}l12.5 9 12.5-9 12.5 9 12.5-9 12.5 9 12.5-9 12.5 9 12.5-9" fill="none" stroke="#8b8fac" stroke-width="5"/>`) },
  bot: { n: 'bọt biển', en: 'sponge', w: 1, b: 1, s: 0, f: '#ffd94a', p: R(22, i => `<circle cx="${(i * 37 + 9) % 100}" cy="${(i * 23 + 8) % 100}" r="${3 + i % 3 * 1.8}" fill="#d99d16"/>`) },
  x: { f: '#d9cff0', p: '' },
 };
 const ALL = Object.keys(M).filter(k => k !== 'x');
 // phủ vật liệu m lên hình d; chưa có vật liệu thì nét đứt
 const tex = (m, d) => {
  if (!m) return `<path d="${d}" fill="#fff" fill-opacity=".4" stroke="#8d80ab" stroke-width="3.5" stroke-dasharray="7 6"/>`;
  const id = 'pmC' + ++uid, x = M[m];
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${x.f}" fill-opacity="${x.o || 1}"/><g clip-path="url(#${id})">${x.p}</g><path d="${d}" fill="none" ${S}/>`;
 };
 const tile = m => tex(m, 'M12 14Q50 8 88 14Q93 50 88 86Q50 92 12 86Q7 50 12 14Z');
 const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
 const drop = (x, y, s = 1, cls = '') => `<path class="${cls}" d="M${x} ${y - 9 * s}q${7 * s} ${9 * s} ${7 * s} ${13 * s}a${7 * s} ${7 * s} 0 0 1 ${-14 * s} 0q0 ${-4 * s} ${7 * s} ${-13 * s}z" fill="#3f9cff" stroke="${K}" stroke-width="2"/>`;

 // ---- ba phép thử, khung 100x110; res: undefined chưa thử, 1 có (thấm, cong, xuyên), 0 không ----
 const bench = {
  w: (m, res) => {
   const dropper = `<path d="M44 14h12v10l-6 10-6-10z" fill="#e8f6ff" ${S}/><path d="M42 14Q40 2 50 2T58 14Z" fill="#ff5c6c" ${S}/>`;
   const cup = `<path d="M30 76V104H70V76" fill="#fff" fill-opacity=".6" ${S}/>`, slab = tex(m, 'M10 48H90V64H10Z');
   if (res === undefined) return dropper + slab + cup;
   return dropper + slab + (res ? `<ellipse cx="50" cy="56" rx="24" ry="8" fill="#2f7fe0" opacity=".6"/><path d="M32 90H68V102H32Z" fill="#3f9cff"/>${cup}${drop(42, 74, .7, 'PM-d')}${drop(56, 78, .7, 'PM-d b')}` : `${cup}${[24, 50, 74].map(x => `<path d="M${x - 9} 47q0-13 9-13t9 13z" fill="#3f9cff" stroke="${K}" stroke-width="2.5" class="PM-pop"/>`).join('')}`);
  },
  b: (m, res) => {
   const legs = `<path d="M8 66H24V106H8ZM76 66H92V106H76Z" fill="#8a7bb5" ${S}/>`, ball = y => `<g class="PM-pop"><circle cx="50" cy="${y}" r="14" fill="#ff8a3d" ${S}/><path d="M43 ${y - 6}q3-4 8-4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
   if (res === undefined) return legs + tex(m, 'M6 52H94V66H6Z') + ball(18);
   return legs + (res ? tex(m, 'M6 52Q50 112 94 52L94 66Q50 126 6 66Z') + ball(67) : tex(m, 'M6 52H94V66H6Z') + ball(36));
  },
  s: (m, res) => res === undefined ? em('🐥', 50, 50, 48) + `<g transform="translate(20 62) scale(.6 .48)">${tile(m)}</g>` : em('🐥', 50, 90, 96) + `<g transform="translate(11 18) scale(.78)">${tile(m)}</g>`,
 };
 const say2 = { w: ['dry', 'soak'], b: ['stiff', 'bend'], s: ['see', 'clear'] };       // phép thử, kết quả -> câu nói

 // ---- đồ vật phủ vật liệu, khung 100x100 ----
 const T = {
  o: m => `<path d="M50 8V84q0 10-9 10t-9-10" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>${tex(m, 'M5 52Q8 8 50 8T95 52Q84 43 73 52Q61 43 50 52Q39 43 27 52Q16 43 5 52Z')}`,
  bua: m => `<path d="M43 42H57V94H43Z" fill="#e2403a" ${S}/>${tex(m, 'M12 14H70L90 24V34L70 46H12Z')}`,
  cuaso: m => `<rect x="12" y="10" width="76" height="80" fill="#aee6ff"/><path d="M12 72Q40 54 88 74V90H12Z" fill="#7ed957"/>${em('🦋', 50, 62, 42)}${tex(m, 'M12 10H88V90H12Z')}<path d="M12 10H88V90H12Z" fill="none" stroke="${K}" stroke-width="13"/><path d="M12 10H88V90H12Z" fill="none" stroke="#fff" stroke-width="6"/>`,
  gang: m => `${tex(m, 'M34 78V56Q12 48 14 32Q18 22 28 32L36 42V22Q36 8 54 8T76 26Q82 50 74 78Z')}<path d="M28 76H80V92H28Z" fill="#3f8fff" ${S}/>`,
  ung: m => `${tex(m, 'M30 10H64V54Q90 56 92 74V84H30Z')}<path d="M26 82H94V92H26Z" fill="#7a5a48" ${S}/>`,
 };
 const inn = (k, m, x, y, s, a = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${a} 50 50)">${T[k](m)}</g>`;

 // ---- quái và cảnh chạy thử, khung 400x270 ----
 const mon = (x, y, s, mood = 'ok', cls = '') => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-24-34L-34-56-12-42M24-34L34-56 12-42" fill="#ffd23f" ${S}/><path d="M-40 6Q-42-44 0-44T40 6Q42 40 26 44Q18 34 9 44Q0 36-9 44Q-18 34-26 44Q-42 40-40 6Z" fill="${mood === 'wet' ? '#7f8fe0' : '#a978f0'}" ${S}/><circle cx="-14" cy="-12" r="11" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="14" cy="-12" r="11" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-13" cy="-11" r="5" fill="${K}"/><circle cx="15" cy="-11" r="5" fill="${K}"/>${mood === 'ok' ? `<path d="M-14 9Q0 26 14 9Z" fill="#ff5c6c" ${S}/>` : `<path d="M-13 20Q0 6 13 20" fill="none" ${S}/>`}${mood === 'wet' ? drop(-30, -24, .9) + drop(32, 2, .9) + drop(-20, 32, .8) + drop(2, -44, .8) : ''}</g></g>`;
 const ground = (f = '#8fd66b') => `<path d="M0 226H400V270H0Z" fill="${f}" ${S}/>`, sky = f => `<rect width="400" height="270" fill="${f}"/>`;
 const lines = (xs, y0, y1) => xs.map((x, i) => R(Math.ceil((y1 - y0) / 44), j => { const y = y0 + j * 44 + i % 3 * 12; return y + 18 < y1 ? `<path d="M${x} ${y}l-3 18" class="PM-r" stroke="#3f8fe0" stroke-width="5" stroke-linecap="round"/>` : ''; })).join('');
 const rain = (run, top) => lines([24, 58, 92, 308, 342, 376], 6, 224) + lines([140, 172, 204, 236, 268], 0, top) + (run === 'soak' ? lines([126, 152, 180, 228, 256], top + 60, 224) : '');
 const SC = {
  o: (m, run) => sky('#c4d8ec') + ground() + mon(154, 186, .9, run === 'soak' ? 'wet' : 'ok') + inn('o', m, 100, 22, 2) + (run ? rain(run, 44) : ''),
  omat: (m, run) => sky('#c4d8ec') + ground() + mon(156, 172, 1.2, run === 'soak' ? 'wet' : 'ok') + inn('o', m, 100, 84, 2) + (run ? rain(run, 96) : '') + (run === 'see' ? em('❓', 350, 80, 60) : ''),
  cuaso: (m, run) => sky('#ffe3b8') + `<path d="M0 236H400V270H0Z" fill="#c98a5a" ${S}/>` + inn('cuaso', m, 176, 22, 1.95) + mon(96, 188, 1.05, run === 'see' ? 'sad' : 'ok', run === 'ok' ? 'PM-hop' : ''),
  gang: (m, run, dish) => {
   const it = dish ? `<g transform="translate(108 78)"><circle r="42" fill="#fff" ${S}/><circle r="24" fill="#e4eefc" stroke="#8fb2dd" stroke-width="4"/></g>` : em('🍎', 108, 98, 62), wet = run === 'soak';
   return sky('#d8f3e4') + ground('#c98a5a') + mon(322, 184, .95, wet ? 'wet' : run === 'stiff' ? 'sad' : 'ok') + `<g class="${run === 'ok' ? 'PM-hop' : ''}">${inn('gang', m, 66, 24, 1.9)}${run === 'stiff' ? '' : it}</g>` + (run === 'stiff' ? `<g transform="translate(-50 146)"><g class="PM-fall">${it}</g></g>` : '') + (wet ? '<ellipse cx="176" cy="100" rx="34" ry="46" fill="#2f7fe0" opacity=".5"/>' : '') + (dish && run ? [154, 180, 206].map((x, i) => drop(x, (wet ? 212 : 20) + i % 2 * 14, 1.1, 'PM-d')).join('') : '');
  },
  gangrua: (m, run) => SC.gang(m, run, 1),
  cau: (m, run) => {
   const sag = run === 'soft';
   return sky('#c8ecff') + `<path d="M90 190H310V270H90Z" fill="#4da3f0"/><path d="M96 208q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0" fill="none" stroke="#fff" stroke-width="5"/>` + (sag ? mon(200, 190, .85, 'wet') : '') + `<g transform="translate(76 90) scale(2.48 1)">${tex(m, sag ? 'M2 52Q50 170 98 52L98 68Q50 186 2 68Z' : 'M2 52H98V70H2Z').replace(/stroke-width="4"/g, 'stroke-width="4" vector-effect="non-scaling-stroke"')}</g><path d="M0 146H100V270H0ZM300 146H400V270H300Z" fill="#8fd66b" ${S}/>` + (sag ? '' : `<g transform="translate(${run === 'ok' ? 350 : 46} 104)"><g class="${run === 'ok' ? 'PM-walk' : ''}">${mon(0, 0, .85)}</g></g>`);
  },
  be: (m, run) => sky('#ffe3b8') + `<path d="M0 222H400V270H0Z" fill="#c98a5a" ${S}/>` + (run === 'soft' ? `<path d="M100 214Q220 200 330 236Q220 262 90 240Z" fill="#4da3f0" opacity=".85"/><g transform="translate(120 112) scale(1.9 1.05)">${em('🐠', 50, 82, 36)}${tex(m, 'M8 34Q24 60 4 96Q50 104 96 96Q78 58 94 26Q70 46 50 36Q30 26 8 34Z')}</g>` : `<g transform="translate(116 38) scale(1.9)"><path d="M8 26H92V94H8Z" fill="#4da3f0" opacity=".7"/>${em('🐠', 42, 66, 36)}${tex(m, 'M8 8H92V96H8Z')}</g>`) + mon(56, 180, .85, !run || run === 'ok' ? 'ok' : 'sad', run === 'ok' ? 'PM-hop' : ''),
 };
 // đồ cần chế tạo: ask câu nhờ, ok vật liệu hợp, bad { vật liệu: lỗi }, good lý do hợp, r hình yêu cầu
 const all = (ks, v) => Object.fromEntries(ks.map(k => [k, v]));
 const INV = {
  o: { n: 'Ô che mưa', ask: 'Bạn quái cần ô che mưa.', ok: ['nilon', 'caosu'], bad: all(['giay', 'vai', 'bot'], 'soak'), good: ['dry'] },
  cuaso: { n: 'Cửa sổ', ask: 'Bạn quái cần cửa sổ để ngắm bướm.', ok: ['kinh'], bad: all(['go', 'kimloai', 'vai', 'caosu'], 'see'), good: ['clear'] },
  gang: { n: 'Găng tay', ask: 'Bạn quái cần găng mềm để cầm táo.', ok: ['vai', 'caosu'], bad: all(['kimloai', 'go', 'kinh'], 'stiff'), good: ['bend'] },
  cau: { n: 'Cây cầu', ask: 'Bạn quái cần cây cầu cứng để qua sông.', ok: ['go', 'kimloai'], bad: all(['giay', 'vai', 'bot'], 'soft'), good: ['hard'] },
  omat: { n: 'Ô che mưa nhìn xuyên được', ask: 'Ô phải che mưa và nhìn xuyên qua được.', ok: ['nilon'], two: [['caosu'], ['vai', 'giay']], bad: { caosu: 'see', vai: 'soak', giay: 'soak' }, good: ['dry', 'clear'] },
  gangrua: { n: 'Găng rửa bát', ask: 'Găng rửa bát phải mềm và không thấm nước.', ok: ['caosu'], two: [['vai'], ['kimloai', 'go']], bad: { vai: 'soak', kimloai: 'stiff', go: 'stiff' }, good: ['bend', 'dry'] },
  be: { n: 'Bể cá', ask: 'Bể cá phải cứng và nhìn thấy cá.', ok: ['kinh'], two: [['nilon'], ['kimloai', 'go']], bad: { nilon: 'soft', kimloai: 'see', go: 'see' }, good: ['hard', 'clear'] },
 };
 // phát minh tốt và dở cho câu tìm lỗi: [đồ, vật liệu, lỗi | lý do tốt]
 const BAD = [['o', 'giay', 'soak'], ['ung', 'giay', 'soak'], ['o', 'bot', 'soak'], ['bua', 'bot', 'soft'], ['bua', 'giay', 'soft'], ['cuaso', 'go', 'see'], ['cuaso', 'kimloai', 'see'], ['gang', 'go', 'stiff'], ['gang', 'kinh', 'stiff']];
 const GOOD = [['o', 'nilon', 'dry'], ['ung', 'caosu', 'dry'], ['bua', 'kimloai', 'hard'], ['cuaso', 'kinh', 'clear'], ['gang', 'vai', 'bend']];
 const WHY = { soak: ['Thấm nước', 'w', 1], soft: ['Mềm quá', 'b', 1], stiff: ['Cứng quá', 'b', 0], see: ['Đục quá', 's', 0] };
 const WHY_OPT = { soak: ['stiff', 'see'], soft: ['stiff', 'see'], see: ['soft', 'soak'], stiff: ['soft', 'soak'] };
 // nghe tiếng Anh, chọn vật liệu
 const EAR = {
  2: [['Which one is waterproof?', 'dry', ['kimloai', 'caosu', 'nilon'], ['giay', 'vai', 'bot'], 'soak'], ['Which one is transparent?', 'clear', ['kinh', 'nilon'], ['go', 'vai', 'caosu', 'kimloai'], 'see'], ['Which one can bend?', 'bend', ['vai', 'caosu', 'giay'], ['go', 'kimloai', 'kinh'], 'stiff'], ['Which one is hard?', 'hard', ['go', 'kimloai', 'kinh'], ['bot', 'vai', 'giay'], 'soft']],
  3: [['It is hard. You can see through it.', 'kinh', { kimloai: 'see', nilon: 'bend' }], ['It bends. You can see through it.', 'nilon', { kinh: 'stiff', vai: 'see' }], ['It bends. It is waterproof.', 'caosu', { vai: 'soak', kimloai: 'stiff' }], ['It bends. It soaks up water.', 'bot', { caosu: 'dry', kinh: 'stiff' }], ['It is hard. It is waterproof.', 'kimloai', { bot: 'soak', caosu: 'bend' }]],
 };

 // ---- đất nặn: s bóp bẹp, u uốn, k kéo, x xoắn ----
 const ACT = { s: ['bóp', 'squash', 'Bóp thì đất bẹp xuống.'], u: ['uốn', 'bend', 'Uốn thì đất cong lại.'], k: ['kéo', 'stretch', 'Kéo thì đất dài ra.'], x: ['xoắn', 'twist', 'Xoắn thì đất có vằn xoáy.'] };
 const clay = f => {
  if (f.s) return `<svg viewBox="0 0 200 120"><path d="M34 62V76Q38 104 100 104T166 76V62Z" fill="#e8702a" ${S}/><ellipse cx="100" cy="62" rx="66" ry="26" fill="#ff9a4d" ${S}/><path d="M50 62H150" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`;
  const L = f.k ? 172 : 104, t = f.k ? 21 : 32, h = f.u ? (f.k ? 130 : 100) : 0, y0 = f.u ? 94 : 62, x0 = 100 - L / 2 + t / 2, x1 = 200 - x0, d = `M${x0} ${y0}Q100 ${y0 - h} ${x1} ${y0}`;
  const n = f.k ? 9 : 5, tw = R(n, i => { const q = (i + .7) / (n + .4), x = x0 + (x1 - x0) * q, y = y0 - 2 * q * (1 - q) * h, a = Math.atan2(-h * 2 * (1 - 2 * q), x1 - x0) + .95, r = t * .56; return `<path d="M${x - Math.cos(a) * r} ${y - Math.sin(a) * r}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}" stroke="#fff" stroke-width="6"/>`; });
  return `<svg viewBox="0 0 200 120"><g fill="none" stroke-linecap="round"><path d="${d}" stroke="${K}" stroke-width="${t + 8}"/><path d="${d}" stroke="#ff9a4d" stroke-width="${t}"/>${f.x ? tw : `<path d="${d}" stroke="#fff" stroke-width="6"/>`}</g></svg>`;
 };
 const ar = `fill="none" stroke="#e2403a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`, bar = `fill="#ff9a4d" ${S}`;
 const ICON = {
  s: `<ellipse cx="50" cy="78" rx="38" ry="14" ${bar}/><path d="M30 14V48M20 38l10 12 10-12M70 14V48M60 38l10 12 10-12" ${ar}/>`,
  u: `<path d="M10 82Q50 6 90 82L74 88Q50 40 26 88Z" ${bar}/><path d="M12 28V54M3 44l9 12 9-12M88 28V54M79 44l9 12 9-12" ${ar}/>`,
  k: `<rect x="14" y="58" width="72" height="20" rx="10" ${bar}/><path d="M42 30H10M20 20L8 30l12 10M58 30H90M80 20l12 10-12 10" ${ar}/>`,
  x: `<rect x="8" y="56" width="84" height="26" rx="13" ${bar}/><path d="M24 80L36 58M42 80L54 58M60 80L72 58" stroke="#fff" stroke-width="6"/><path d="M12 42Q18 14 38 22M28 12l12 11-13 8M88 42Q82 14 62 22M72 12L60 23l13 8" ${ar}/>`,
 };
 const BAND = `<path d="M22 50Q22 24 50 24T78 50T50 76T22 50Z" fill="none" stroke="${K}" stroke-width="16"/><path d="M22 50Q22 24 50 24T78 50T50 76T22 50Z" fill="none" stroke="#3fc46a" stroke-width="8"/>`;

 const P = {
  tryAll: 'Con chạm từng tấm để thử nhé.', again: 'Thử xong, con chạm lại tấm đó.', qw: 'Tấm nào không thấm nước?', qb: 'Tấm nào uốn cong được?', qs: 'Tấm nào nhìn xuyên qua được?',
  soak: 'Nước thấm qua mất rồi.', dry: 'Nước không thấm qua.', bend: 'Vật liệu này uốn cong được.', stiff: 'Cứng quá, không uốn được.', clear: 'Mình nhìn xuyên qua được.', see: 'Đục quá, không nhìn xuyên qua được.', soft: 'Mềm quá, nó cong xuống mất.', hard: 'Vật liệu này cứng và chắc.',
  pick: 'Con chọn vật liệu hợp nhé.', run: 'Mình chạy thử nào!', two: 'Con nhớ phải đủ cả hai điều nhé.',
  sw: 'Nước có thấm qua không?', sb: 'Tấm này uốn cong được không?', ss: 'Mình nhìn xuyên qua được không?', bin: 'Con cho vào rổ đúng nhé.',
  clay: 'Con làm đất nặn giống hình mẫu nhé.', clay2: 'Lần này con cần làm hai việc.', more: 'Còn thiếu một việc nữa.', look: 'Con nhìn lại hình mẫu nhé.',
  ear: 'Con nghe rồi chọn vật liệu nhé.', find: 'Con tìm hết các phát minh dở nhé.', fine: 'Phát minh này dùng tốt mà.', why: 'Phát minh này dở vì sao?', notWhy: 'Lỗi của nó không phải như thế.',
  thun: 'Kéo ra rồi thả, cái nào tự co lại?', back: 'Dây thun kéo ra rồi tự co lại.', stay: 'Đất nặn kéo ra thì nằm dài luôn.', wood: 'Que gỗ cứng, kéo không dài ra.',
  end: 'Xưởng có nhiều phát minh hay quá! Con là nhà phát minh nhí!',
 };
 const is = m => `Đây là ${M[m].n}.`;
 const E = { dry: 'It is waterproof.', clear: 'It is transparent.', bend: 'It can bend.', hard: 'It is hard.' };

 const CSS = `
.PM-sc{padding:0;overflow:hidden;width:640px;height:432px;position:relative;box-sizing:border-box}.PM-sc>svg{width:100%;height:100%;display:block}
.q_phatminh3 .K3-cards{align-items:center;gap:18px}
.PM-m{width:140px;height:158px;border-radius:26px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};padding:4px;font-family:inherit;font-size:25px;line-height:1.1;font-weight:900;color:${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;white-space:nowrap}
.PM-m svg{width:104px;height:104px;display:block}.PM-m.on,.PM-t.on{background:#fff1a8;outline:7px solid #ffb800}
.PM-a{width:128px}.PM-a svg{width:92px;height:92px}
.PM-ts{display:flex;gap:24px}.PM-t{width:244px;height:340px;border-radius:32px;background:#eef6ff;border:6px solid ${K};box-shadow:0 9px 0 ${K};padding:10px;font-family:inherit;font-weight:900;font-size:34px;color:${K}}.PM-t svg{width:212px;height:256px;display:block;overflow:visible}
.PM-need{position:absolute;right:10px;top:10px;display:flex;gap:8px}.PM-need i{width:70px;height:70px;border-radius:50%;background:#fffaf0;border:5px solid ${K};box-sizing:border-box;padding:7px}.PM-need svg{width:100%;height:100%;display:block}
.PM-ws{display:flex;align-items:center;gap:26px}.PM-ws>div{padding:14px}.PM-ws svg{display:block;width:430px;height:258px}.PM-ws .mau{background:#dff5d0;flex-direction:column;gap:0;font-size:34px}.PM-ws .mau svg{width:220px;height:132px}
.PM-gr{display:grid;grid-template-columns:repeat(3,208px);gap:22px}.PM-iv{width:208px;height:208px;border-radius:30px;background:#eef6ff;border:6px solid ${K};padding:10px;position:relative}.PM-iv>svg{width:170px;height:170px;display:block;margin:auto;overflow:visible}
.PM-big svg{width:300px;height:300px;display:block;overflow:visible}.PM-big{padding:18px 40px}
.PM-pop{animation:PM-pop .4s;transform-box:fill-box;transform-origin:center}@keyframes PM-pop{from{transform:translateY(-22px)}}
.PM-d{animation:PM-d .8s infinite}.PM-d.b{animation-delay:.4s}@keyframes PM-d{from{transform:translateY(-8px)}to{transform:translateY(12px);opacity:.3}}
.PM-r{animation:PM-r .45s infinite linear}@keyframes PM-r{from{transform:translate(2px,-14px)}to{transform:translate(-2px,12px)}}
.PM-hop{animation:PM-hop .5s 4 alternate ease-in-out}@keyframes PM-hop{to{transform:translateY(-16px)}}
.PM-fall{animation:PM-fall .5s ease-in}@keyframes PM-fall{from{transform:translateY(-120px)}}
.PM-walk{animation:PM-walk 1.5s linear}@keyframes PM-walk{from{transform:translateX(-304px)}25%{transform:translate(-228px,-9px)}50%{transform:translateX(-152px)}75%{transform:translate(-76px,-9px)}}
.PM-band{animation:PM-band .7s 4 alternate ease-in-out;transform-box:fill-box;transform-origin:center}@keyframes PM-band{to{transform:scale(1.7,.6)}}
`;
 const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#9fdcd0"/><g fill="#86c8bb">${R(77, i => `<circle cx="${50 + i % 11 * 118}" cy="${50 + (i / 11 | 0) * 88}" r="6"/>`)}</g><g ${S} opacity=".8"><path d="M1130 370h22v130h-22z" fill="#c98a4e"/><path d="M1096 340h92v38h-92z" fill="#b9c3d1"/><path d="M96 190h64v22H96zM112 212h32l-6 120h-20z" fill="#ffd23f"/></g><path d="M0 660H1280V800H0Z" fill="#d9a066"/><path d="M0 640H1280V676H0Z" fill="#b97a44" ${S}/><path d="M0 720H1280M0 762H1280" stroke="#b97a44" stroke-width="4"/></svg>`;
 const NEED = {
  dry: `${drop(50, 44, 3)}<path d="M14 88L86 12" stroke="#e2403a" stroke-width="11" stroke-linecap="round"/>`,
  clear: `<path d="M4 50Q50 2 96 50Q50 98 4 50Z" fill="#fff" ${S} stroke-width="7"/><circle cx="50" cy="50" r="19" fill="#3f8fff" ${S}/>`,
  bend: `<path d="M8 76Q50-10 92 76L76 86Q50 30 24 86Z" ${bar}/>`, hard: `<path d="M8 58H92V78H8Z" fill="#b9c3d1" ${S}/><path d="M34 22H66V56H34Z" fill="#7a86a0" ${S}/>`,
 };

 function rounds(c, lv) {
  const mbtn = (m, api, o) => { const e = G.el('button', 'PM-m', pic(tile(m)) + M[m].n); e._m = m; return o ? api.drag(e, o) : e; };
  // 1. bàn thử: chạm từng tấm để xem, tấm chạm cuối là tấm được chọn
  const thu = (k, n) => () => {
   const v = k === 'w' ? 0 : 1, pool = ALL.filter(m => M[m][k] !== null), good = one(pool.filter(m => M[m][k] === v)), ms = G.shuffle([good, ...some(pool.filter(m => M[m][k] !== v), n - 1)]);
   let cards, sel; const seen = new Set(), draw = (e, r) => { e.innerHTML = `<svg viewBox="0 0 100 110">${bench[k](e._m, r)}</svg>${M[e._m].n}`; };
   const hit = e => { seen.add(e._m); sel = e; draw(e, M[e._m][k]); cards.forEach(x => x.classList.toggle('on', x === e)); };
   return c.make({
    key: `thu-${k}-${good}`, label: `${{ w: 'Thử nước: tấm không thấm', b: 'Thử uốn: tấm uốn được', s: 'Thử nhìn: tấm trong suốt' }[k]} (${M[good].n})`,
    build(host, api) { const row = G.el('div', 'PM-ts'); cards = ms.map(m => { const e = G.el('button', 'PM-t'); e._m = m; draw(e); row.appendChild(e); return api.on(e, () => hit(e)); }); host.appendChild(row); },
    ready: () => seen.size === n, check: () => sel._m === good || sel,
    reset: () => { sel = null; cards.forEach(e => e.classList.remove('on')); seen.clear(); cards.forEach(e => draw(e)); },
    solve: async fast => { for (const e of [...cards].sort((a, b) => (a._m === good) - (b._m === good))) { hit(e); if (!fast) { G.sfx('pop'); await c.say(P[say2[k][M[e._m][k]]]); } } },
    wrong: () => { cards.forEach(hit); hit(cards.find(e => e._m !== good)); },
    ask: () => c.say([P.tryAll, P['q' + k], P.again]),
    explain: async e => { await c.lit(e, [is(e._m), P[say2[k][M[e._m][k]]]]); await c.say(P['q' + k]); },
    after: async () => { const f = say2[k][v]; await c.lit(sel, [is(good), P[f], EN(E[f])]); },
   });
  };
  // 2. chế tạo rồi chạy thử
  const che = (id, n) => () => {
   const I = INV[id], good = one(I.ok), ms = G.shuffle([good, ...(I.two ? I.two.map(one) : some(Object.keys(I.bad), n - 1))]);
   let st, btns, sel = null;
   const draw = run => { st.firstChild.innerHTML = SC[id](sel, run); }, put = m => { sel = m; btns.forEach(b => b.classList.toggle('on', b._m === m)); draw(); };
   return c.make({
    key: `che-${id}`, label: `${I.n}: chọn vật liệu`,
    build(host, api) {
     st = G.el('div', 'K3-panel PM-sc', `<svg viewBox="0 0 400 270"></svg>${I.two ? `<div class="PM-need">${I.good.map(g => `<i>${pic(NEED[g])}</i>`).join('')}</div>` : ''}`); host.appendChild(st);
     btns = ms.map(m => { const e = mbtn(m, api, { targets: () => [st], drop: t => t && put(m), tap: () => put(m) }); api.row.appendChild(e); return e; }); draw();
    },
    ready: () => !!sel, check: () => sel === good || I.bad[sel], reset: () => put(null),
    solve: async fast => { put(good); if (!fast) { await c.say(is(good)); await c.say(I.good.map(g => P[g])); } }, wrong: () => put(ms.find(m => m !== good)),
    ask: () => c.say([I.ask, P.pick]),
    explain: async r => { await c.say([is(sel), P.run]); draw(r); G.sfx('wrong'); await c.nap(700); await c.say(P[r]); if (I.two) await c.say(P.two); },
    after: async () => { await c.say(P.run); draw('ok'); G.sfx('pop'); await c.nap(900); await c.say([...I.good.map(g => P[g]), ...I.good.map(g => EN(E[g]))]); },
   });
  };
  // 3. phân loại vật liệu
  const xep = k => () => {
   const y = say2[k], pool = v => some(ALL.filter(m => M[m][k] === v), 2);
   const nm = { w: ['Không thấm', 'Thấm nước'], b: ['Không uốn', 'Uốn được'], s: ['Đục', 'Trong suốt'] }[k];
   const ic = r => `<svg viewBox="-5 0 110 110">${bench[k](r && k === 's' ? 'kinh' : 'x', r)}</svg>`;
   return c.sort({
    key: 'xep-' + k, label: `Phân loại: ${nm[1].toLowerCase()} hay ${nm[0].toLowerCase()}`,
    bins: [1, 0].map(r => ({ id: r, html: `<span class="K3-p">${ic(r)}</span>${nm[r]}` })),
    items: [...pool(1), ...pool(0)].map(m => ({ m, bin: M[m][k], html: card(tile(m), M[m].n) })),
    ask: () => c.say([P['s' + k], P.bin]), show: it => c.say(is(it.m)),
    explain: async (it, b, api) => { api.el.querySelector('.K3-p').innerHTML = `<svg viewBox="0 0 100 110">${bench[k](it.m, it.bin)}</svg>`; await c.lit(api.el, P[y[it.bin]]); },
    after: () => c.say(EN({ w: 'waterproof', b: 'bend', s: 'transparent' }[k])),
   });
  };
  // 4. đất nặn: làm cho giống mẫu
  const nan = goal => () => {
   const two = goal.length > 1; let f = {}, work, btns;
   const draw = () => { work.innerHTML = clay(f); c.retrigger(work.firstChild, 'PM-pop'); Object.keys(btns).forEach(a => btns[a].classList.toggle('on', !!f[a])); };
   const act = a => { if (f[a]) delete f[a]; else { if (!two || a === 's') f = {}; delete f.s; f[a] = 1; } draw(); };
   const set = s => { f = {}; [...s].forEach(a => { f[a] = 1; }); draw(); };
   return c.make({
    key: 'nan-' + goal, label: 'Đất nặn: ' + [...goal].map(a => ACT[a][0]).join(' và '),
    build(host, api) {
     const w = G.el('div', 'PM-ws'), t = G.el('div', 'K3-panel mau', clay(Object.fromEntries([...goal].map(a => [a, 1]))) + 'mẫu'); work = G.el('div', 'K3-panel'); w.append(t, work); host.appendChild(w); btns = {};
     G.shuffle(Object.keys(ACT)).forEach(a => { const e = G.el('button', 'PM-m PM-a', pic(ICON[a]) + ACT[a][0]); btns[a] = e; api.row.appendChild(e); api.on(e, () => act(a)); }); draw();
    },
    ready: () => Object.keys(f).length > 0,
    check: () => { const x = Object.keys(f).find(a => !goal.includes(a)); return x || ([...goal].every(a => f[a]) || 'more'); },
    reset: () => set(''), wrong: () => set(two && Math.random() < .5 ? goal[0] : Object.keys(ACT).find(a => !goal.includes(a))),
    solve: async fast => { if (fast) return set(goal); for (const a of goal) { btns[a].classList.add('Q-lit'); act(a); G.sfx('pop'); await c.say(ACT[a][2]); btns[a].classList.remove('Q-lit'); } },
    ask: async () => { await c.say(two ? [P.clay, P.clay2] : P.clay); if (lv < 3) for (const e of btns.x.parentNode.querySelectorAll('.PM-a')) { const a = Object.keys(btns).find(k => btns[k] === e); await c.lit(e, ACT[a][0]); } },
    explain: async r => { await c.say(r === 'more' ? P.more : ACT[r][2]); await c.say(P.look); },
    after: async () => { for (const a of goal) await c.lit(btns[a], [ACT[a][2], EN(ACT[a][1])]); },
   });
  };
  const thun = () => {
   const sc = G.el('div', 'K3-panel PM-big', pic(ICON.k));
   return c.choice({
    key: 'thun', label: 'Kéo rồi thả: dây thun tự co lại', scene: sc,
    options: [['band', BAND, 'dây thun'], ['clay', `<g transform="scale(.5) translate(0 40)">${clay({}).replace(/<\/?svg[^>]*>/g, '')}</g>`, 'đất nặn'], ['stick', tex('go', 'M4 42H96V60H4Z'), 'que gỗ']].map(([id, a, n]) => ({ id, ok: id === 'band', cls: 'pic', html: card(a, n) })),
    ask: () => c.say(P.thun), explain: (o, el) => c.lit(el, o.id === 'clay' ? P.stay : P.wood), brief: () => c.say(P.back),
    after: async () => { sc.innerHTML = `<svg viewBox="-20 0 140 100"><g class="PM-band">${BAND}</g></svg>`; await c.say([P.back, EN('stretch')]); },
   });
  };
  // 5. nghe tiếng Anh
  const nghe = q => () => {
   const L3 = lv === 3, good = L3 ? q[1] : one(q[2]), bad = L3 ? q[2] : all(some(q[3], 2), q[4]);
   return c.choice({
    key: 'nghe-' + (L3 ? good : q[1]), label: `Nghe: ${q[0]}`, options: [good, ...Object.keys(bad)].map(m => ({ m, ok: m === good, cls: 'pic', html: card(tile(m), M[m].n) })),
    ask: () => c.say([P.ear, EN(q[0])]), explain: async (o, el) => { await c.lit(el, [is(o.m), P[bad[o.m]]]); await c.say(EN(q[0])); }, brief: () => c.say([is(good), EN(q[0])]),
    after: () => c.say(EN(`It is made of ${M[good].en}.`)),
   });
  };
  // 6. tìm phát minh dở, và lý do
  const tim = () => {
   const box = G.el('div', 'PM-gr'), b = []; for (const x of G.shuffle([...BAD])) if (b.length < 3 && !b.some(y => y[2] === x[2] || y[0] === x[0])) b.push(x);
   const L = G.shuffle([...b.map(x => [...x, 1]), ...some(GOOD, 6 - b.length).map(x => [...x, 0])]).map(([o, m, r, ok]) => { const el = G.el('button', 'PM-iv', pic(T[o](m))); box.appendChild(el); return { el, m, r, ok: !!ok }; });
   return c.tap({ key: 'tim-do', label: 'Tìm phát minh dùng sai vật liệu', scene: box, targets: L, reshuffle: () => G.shuffle(L).forEach(t => box.appendChild(t.el)), ask: () => c.say(P.find), explain: t => c.lit(t.el, [P.fine, is(t.m), P[t.r]]), found: t => c.say([is(t.m), P[t.r]]) });
  };
  const lydo = ([o, m, r]) => () => c.choice({
   key: `lydo-${o}-${m}`, label: `Vì sao dở: ${{ o: 'ô', ung: 'ủng', bua: 'búa', cuaso: 'cửa sổ', gang: 'găng' }[o]} bằng ${M[m].n}`, scene: G.el('div', 'K3-panel PM-big', pic(T[o](m))),
   options: [r, ...WHY_OPT[r].filter(w => o !== 'o' || w !== 'see')].map(w => ({ w, ok: w === r, cls: 'pic', html: `<span class="K3-p" data-w="${w}"><svg viewBox="0 0 100 110">${bench[WHY[w][1]]('x', WHY[w][2])}</svg></span><span>${WHY[w][0]}</span>` })),
   ask: async () => { await c.say([is(m), P.why]); for (const e of c.main.querySelectorAll('.K3-card.pic')) await c.lit(e, P[e.querySelector('[data-w]').dataset.w]); },
   explain: async (x, el) => { await c.lit(el, P[x.w]); await c.say(P.notWhy); }, brief: () => c.say([is(m), P[r]]), after: () => c.say(P[r]),
  });
  const dat = some(Object.keys(ACT), 2), [e1, e2] = some(EAR[lv] || [], 2);
  if (lv === 1) return [thu('w', 2), che('o', 2), nan(dat[0]), xep(one(['b', 's'])), che(one(['cuaso', 'cau']), 2)];
  if (lv === 2) { const [a, b] = some(['cuaso', 'gang', 'cau'], 2); return [thu(one(['b', 's']), 3), che(a, 3), nghe(e1), one([nan(dat[0]), nan(dat[1]), thun]), xep('w'), che(b, 3)]; }
  const [a, b] = some(['omat', 'gangrua', 'be'], 2);
  return [che(a), tim, nan(one(['ku', 'kx'])), lydo(one(BAD)), nghe(e1), che(b)];
 }

 G.Q.add({
  id: 'phatminh', fresh: true, area: 'kh', skill: 'kh.vatlieu', trains: ['kh.vatlieu', 'kh.giacquan'],
  title: 'Nhà Phát Minh Nhí', icon: '🔧', who: '👨‍🔬',
  story: h => `${h} ơi, xưởng phát minh cần con giúp!`,
  goals: ['Mình thử vật liệu rồi chế tạo nhé.', 'Mình chọn vật liệu hợp với từng việc nhé.', 'Thử thách khó đây! Mỗi phát minh cần đủ hai điều.'],
  end: P.end, css: CSS, bg: BG, rounds,
  lines: () => [...Object.values(P), ...ALL.map(is), ...Object.values(INV).map(i => i.ask), ...Object.values(ACT).flatMap(a => [a[0], a[2]]),
   ...[...Object.values(E), 'waterproof', 'bend', 'transparent', ...Object.values(ACT).map(a => a[1]), ...EAR[2].map(q => q[0]), ...EAR[3].map(q => q[0]), ...ALL.map(m => `It is made of ${M[m].en}.`)].map(EN)],
 });
})();


// ===== Nhiệm vụ "Dọn Phòng Cho Quái" (phong) — nghe tiếng Anh rồi đặt đồ đúng chỗ: in, on, under, next to, behind =====
(function () {
  const { EN } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const pickN = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pickN(a, 1)[0];

  // ---------- đồ vật: 'cat', 'red ball'…
  const COL = { red: ['#f0453a', 'đỏ'], blue: ['#3f8cff', 'xanh dương'], yellow: ['#ffc928', 'vàng'] };
  const emo = e => `<text x="50" y="84" text-anchor="middle" font-size="84">${e}</text>`;
  const ART = {
    ball: f => `<circle cx="50" cy="54" r="42" fill="${f}" ${S}/><path d="M50 12q-26 42 0 84M50 12q26 42 0 84M9 46q41 22 82 0" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="54" r="42" fill="none" ${S}/>`,
    car: f => `<path d="M24 48l12-24h30l14 24z" fill="#d9f3ff" ${S}/><path d="M50 24v24" ${S}/><path d="M6 78V58q0-10 12-10h64q13 0 13 14v16z" fill="${f}" ${S}/><circle cx="27" cy="80" r="14" fill="#4a4460" ${S}/><circle cx="74" cy="80" r="14" fill="#4a4460" ${S}/><circle cx="27" cy="80" r="5" fill="#fff"/><circle cx="74" cy="80" r="5" fill="#fff"/><circle cx="88" cy="60" r="4" fill="#fff6b0"/>`,
    hat: f => `<path d="M18 74q-2-50 32-50t32 50z" fill="${f}" ${S}/><path d="M38 28q-8 20-7 44M62 28q8 20 7 44" fill="none" stroke="#fff" stroke-width="5"/><rect x="8" y="70" width="84" height="24" rx="12" fill="#fff" ${S}/><circle cx="50" cy="18" r="13" fill="#fff" ${S}/>`,
    teddy: () => emo('🧸'), cat: () => emo('🐱'), duck: () => emo('🦆'),
  };
  const VN = { ball: 'quả bóng', car: 'chiếc xe', hat: 'chiếc mũ', teddy: 'gấu bông', cat: 'bạn mèo', duck: 'bạn vịt' };
  const parse = o => { const a = o.split(' '); return { c: a.length > 1 ? a[0] : null, n: a[a.length - 1] }; };
  const inner = o => { const { c, n } = parse(o); return ART[n](c ? COL[c][0] : { ball: '#ff8a3d', car: '#45b86b', hat: '#a06bff' }[n]); };
  const svg = o => `<svg viewBox="0 0 100 100">${inner(o)}</svg>`;

  // ---------- câu tiếng Anh. chỗ: 'in box', 'next box'…
  const PRE = { in: ['in', 'trong'], on: ['on', 'trên'], under: ['under', 'dưới'], next: ['next to', 'bên cạnh'], behind: ['behind', 'phía sau'] };
  const wh = k => { const [p, f] = k.split(' '); return `${PRE[p][0]} the ${f}`; };
  const np = (o, n) => n ? `${n > 1 ? 'two' : 'one'} ${o}${n > 1 ? 's' : ''}` : 'the ' + o, cap = s => s[0].toUpperCase() + s.slice(1);
  const put = w => `Put ${np(w.o, w.n)} ${wh(w.at)}.`, is = w => `${cap(np(w.o, w.n))} ${w.n > 1 ? 'are' : 'is'} ${wh(w.at)}.`, mean = s => `nghĩa là ${s}.`;
  const plural = w => w.n > 1 ? `The ${w.o}s are ${wh(w.at)}.` : `The ${w.o} is ${wh(w.at)}.`;
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

  // ---------- đồ gỗ: sàn là y = 0, đi lên là số âm. zones: [x, y, rộng, cao]
  const box = (w, legs) => {
    const b = legs ? -94 : 0, block = (x, f) => `<rect x="${x}" y="-94" width="46" height="46" rx="6" fill="${f}" ${S}/><rect x="${x}" y="-48" width="46" height="46" rx="6" fill="#ffd23f" ${S}/>`;
    return {
      w, zones: Object.assign({ in: [18, b - 110, w - 36, 96], on: [18, b - 222, w - 36, 90] }, legs ? { under: [52, -92, w - 104, 90] } : { behind: [-56, -128, 88, 90], next: [w + 14, -92, 88, 90] }),
      back: legs ? block(2, '#ff7a9c') + block(w - 48, '#5cc8ff') : '',
      front: `<path d="M0 ${b - 128}l-13 34 13 12zM${w} ${b - 128}l13 34-13 12z" fill="#e8b878" ${S}/><path fill-rule="evenodd" d="M0 ${b - 130}h${w}v128H0zM30 ${b - 116}q-16 0-16 16v70q0 16 16 16h${w - 60}q16 0 16-16v-70q0-16-16-16z" fill="#e2ab68" ${S}/><path d="M${w / 2 - 24} ${b - 130}h48v14h-48z" fill="#fff3cf" ${S}/>`,
      fill: `<rect x="8" y="${b - 122}" width="${w - 16}" height="112" fill="#b07a48"/><path d="M8 ${b - 32}h${w - 16}v20H8z" fill="#c99159"/>`, vb: legs ? [-14, -322, w + 28, 330] : [-62, -230, w + 170, 240],
    };
  };
  const bed = w => ({
    w, zones: { on: [70, -246, w - 86, 90], under: [24, -94, w - 48, 90] }, front: '', fill: '', vb: [-14, -262, w + 28, 270],
    back: `<rect x="0" y="-226" width="20" height="224" rx="8" fill="#a9643a" ${S}/><rect x="${w - 20}" y="-176" width="20" height="174" rx="8" fill="#a9643a" ${S}/><rect x="14" y="-156" width="${w - 28}" height="34" rx="10" fill="#fff" ${S}/><path d="M80 -156H${w - 20}v44H80z" fill="#7ec8ff" ${S}/><path d="M80 -134H${w - 20}" stroke="#fff" stroke-width="7"/><rect x="14" y="-114" width="${w - 28}" height="16" fill="#c98a5a" ${S}/><rect x="20" y="-182" width="56" height="30" rx="14" fill="#ffd9ea" ${S}/>`,
  });
  const table = w => ({
    w, zones: { on: [14, -232, w - 28, 90], under: [34, -96, w - 68, 92] }, front: '', fill: '', vb: [-14, -262, w + 28, 270],
    back: `<rect x="10" y="-124" width="20" height="122" rx="5" fill="#b86b3c" ${S}/><rect x="${w - 30}" y="-124" width="20" height="122" rx="5" fill="#b86b3c" ${S}/><rect x="-4" y="-142" width="${w + 8}" height="24" rx="10" fill="#f0a35e" ${S}/>`,
  });
  const MON = `<svg viewBox="0 0 200 200"><path d="M52 44L40 10l34 20M148 44l12-34-34 20" fill="#ffd23f" ${S}/><path d="M100 24q58 0 66 60l8 14-8 8 8 16-10 8 4 20q-6 34-68 34t-68-34l4-20-10-8 8-16-8-8 8-14q8-60 66-60z" fill="#a987ff" ${S}/><ellipse cx="100" cy="142" rx="38" ry="34" fill="#d8c8ff"/><circle cx="74" cy="78" r="20" fill="#fff" ${S}/><circle cx="126" cy="78" r="20" fill="#fff" ${S}/><circle cx="78" cy="80" r="9" fill="${K}"/><circle cx="122" cy="80" r="9" fill="${K}"/><path d="M74 112q26 26 52 0z" fill="#ff6f8f" ${S}/><path d="M86 113l6 9 6-8" fill="#fff" ${S} stroke-width="2"/><circle cx="52" cy="106" r="9" fill="#ff9fc4"/><circle cx="148" cy="106" r="9" fill="#ff9fc4"/><path d="M70 182v10M130 182v10" ${S} stroke-width="12"/></svg>`;
  const monster = cls => G.el('div', 'PH-mon ' + (cls || ''), MON);

  // hình nhỏ trên thẻ: things [{ o, at, n }]
  function mini(F, things, mark) {
    const [vx, vy, vw, vh] = F.vb, s = Math.max(vw, vh), at = ({ o, at, n = 1 }) => { const [x, y, w, h] = F.zones[at.split(' ')[0]]; return Array.from({ length: n }, (_, i) => `<g transform="translate(${x + w / 2 - 45 * n + 90 * i} ${y + h - 90}) scale(.9)">${inner(o)}</g>`).join(''); };
    const z = mark && F.zones[mark], star = z ? `<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="16" fill="#ffe14d" ${S} stroke-width="7"/>` : '';
    return `<span class="K3-p"><svg viewBox="${vx - (s - vw) / 2} ${vy - (s - vh)} ${s} ${s}"><path d="M${vx - (s - vw) / 2} 0h${s}" stroke="#c9b48e" stroke-width="7"/>${F.back}${F.fill}${star}${things.map(at).join('')}${F.front}</svg></span>`;
  }
  // căn phòng to 690x396: furn [[tên, đồ gỗ, x]]
  function room(furn, dash) {
    const el = G.el('div', 'PH-room' + (dash ? ' dash' : '')), zones = {}, Y = 382, g = k => furn.map(([, F, x]) => `<g transform="translate(${x} ${Y})">${F[k]}</g>`).join('');
    el.innerHTML = `<svg viewBox="0 0 690 396"><rect width="690" height="396" fill="#cfe9ff"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 60 + 15} 0v330" stroke="#bcdcf7" stroke-width="16"/>`).join('')}<path d="M0 330h690v70H0z" fill="#e8bd86"/><path d="M0 330h690" ${S}/><path d="M0 362h690" stroke="#d3a26a" stroke-width="3"/><g transform="translate(${furn[0][2] > 100 ? 48 : 300} 24)"><rect width="92" height="84" rx="10" fill="#3b3a86" ${S}/><circle cx="58" cy="30" r="15" fill="#ffe680"/><circle cx="20" cy="22" r="3" fill="#fff"/><circle cx="28" cy="58" r="3" fill="#fff"/><path d="M46 0v84M0 44h92" ${S}/></g>${g('back')}${g('fill')}</svg>`;
    el.appendChild(G.el('div', 'PH-front', `<svg viewBox="0 0 690 396">${g('front')}</svg>`));
    furn.forEach(([name, F, x]) => Object.entries(F.zones).forEach(([p, [zx, zy, zw, zh]]) => { const z = G.el('div', 'PH-z ' + p); Object.assign(z.style, { left: x + zx + 'px', top: Y + zy + 'px', width: zw + 'px', height: zh + 'px' }); z._k = p + ' ' + name; z._w = zw; zones[z._k] = z; el.appendChild(z); }));
    return { el, zones };
  }
  const fit = z => [...z.children].forEach(e => { e.style.width = e.style.height = (z._w ? Math.min(86, Math.floor(z._w / z.children.length)) : 90) + 'px'; });
  const thing = o => { const e = G.el('button', 'PH-it', svg(o)); e._t = o; return e; };
  const ROOMS = {
    one: () => [['box', box(300, 1), 195]],
    bed: () => [['bed', bed(300), 20], ['box', box(270, 1), 390]],
    table: () => [['table', table(280), 30], ['box', box(270, 1), 390]],
    deep: () => [['bed', bed(270), 8], ['box', box(200), 366]],
  };

  // ---------- kho câu
  // Kho nhỏ, các câu dùng chung giữa ba mức, để số câu giọng đọc không quá nhiều mà câu tiếng Anh vẫn trọn vẹn.
  const IOU = ['in box', 'on box', 'under box'];
  const ONE = [['ball', 'in'], ['duck', 'in'], ['car', 'on'], ['cat', 'on'], ['teddy', 'under'], ['cat', 'under'], ['car', 'in'], ['teddy', 'on'], ['ball', 'under']].map(([o, p]) => ({ o, at: p + ' box' })), PUT1 = ONE.slice(0, 6);
  const TWO = [['red ball', 'under bed', 'bed'], ['blue ball', 'on bed', 'bed'], ['red hat', 'under table', 'table'], ['blue car', 'on table', 'table'], ['yellow car', 'in box', 'bed']].map(([o, at, r]) => ({ o, at, r }));
  const NUMS = [['car', 2, 'under table', 'table'], ['ball', 2, 'on bed', 'bed'], ['hat', 1, 'on table', 'table'], ['hat', 2, 'in box', 'bed']].map(([o, n, at, r]) => ({ o, n, at, r }));
  const PAIR = [['cat', 'behind box', 'red ball', 'under bed'], ['duck', 'next box', 'blue ball', 'on bed'], ['red hat', 'next box', 'teddy', 'behind box'], ['yellow car', 'in box', 'duck', 'next box'], ['red ball', 'under bed', 'teddy', 'on box']].map(([a, x, b, y]) => [{ o: a, at: x }, { o: b, at: y }]);
  const PLU = [['cat', 'on bed'], ['cat', 'under bed'], ['duck', 'under bed']].flatMap(([o, at]) => [1, 2].map(n => ({ o, n, at })));
  const TOYS = ['red ball', 'blue ball', 'red hat', 'blue hat', 'yellow hat', 'blue car', 'yellow car'];   // món có màu được gọi tên
  const NOT = ['ball', 'car', 'teddy', 'hat'], NOTQ = ['ball', 'teddy', 'hat'], FIND = ['under bed', 'on bed', 'under table'];
  const pairS = ([a, b]) => `${put(a).slice(0, -1)} and ${np(b.o)} ${wh(b.at)}.`, notS = o => `Put the toys in the box, but not the ${o}.`, findS = k => `Find the toys ${wh(k)}.`;
  // chọn cho mỗi chỗ một món trong kho, không món nào lặp lại
  const cast = (ks, pool) => { for (;;) { const r = ks.map(k => one(pool.filter(w => w.at === k))); if (new Set(r.map(w => w.o)).size === ks.length) return r; } };

  const P = {
    put: 'Con nghe, rồi đặt đồ vào đúng chỗ nhé.', first: 'Mình cùng xem ba chỗ này trước nhé.', pic: 'Con nghe, rồi chọn hình đúng nhé.', sort: 'Con nghe mỗi món ở đâu, rồi đưa vào đúng chỗ nhé.',
    you: 'Con chọn', need: 'Mình cần', miss: 'Con còn thiếu một món.', again: 'Con nghe lại cả câu nhé.', find: 'Con nghe, rồi tìm cho hết nhé.', nor: 'Câu đố đây! Con loại bớt từng chỗ nhé.',
    many: 'Trong câu có nhiều hơn một bạn.', single: 'Trong câu chỉ có một bạn thôi.', keep: 'Món đó mình để lại trên khay.', extra: 'Món này không có trong câu.', no: 'nghĩa là không.',
    furn: 'Con nghe kỹ xem là hộp, giường hay bàn nhé.', left: 'Còn một chỗ thôi. Đó là đáp án.',
    end: 'Phòng gọn quá rồi! Quái cảm ơn con. Con nghe tiếng Anh giỏi lắm!',
  };
  // lời giảng cho chỗ khác nhau giữa lựa chọn của bé (g) và điều cần (w)
  const sameN = (g, w) => parse(g).n === parse(w).n, tint = o => `màu ${COL[parse(o).c][1]}`, whVn = k => `ở ${PRE[k.split(' ')[0]][1]}`;
  const fixO = (g, w) => [P.you, EN(np(g)), P.need, EN(np(w)), mean(sameN(g, w) ? tint(w) : VN[parse(w).n])], fixAt = (g, w) => [P.you, EN(wh(g)), P.need, EN(wh(w)), g.split(' ')[0] === w.split(' ')[0] ? P.furn : mean(whVn(w))];
  const NO = [EN('not'), P.no], notAt = k => EN(`It is not ${wh(k)}.`);

  const CSS = `
.PH-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;margin-right:104px}
.PH-room{position:relative;width:702px;height:408px;border:6px solid ${K};border-radius:30px;overflow:hidden;box-shadow:0 8px 0 ${K}}
.PH-room:has(.Q-drag){overflow:visible;z-index:40}
.PH-room>svg,.PH-front{position:absolute;left:0;top:0;width:690px;height:396px}
.PH-room>svg{border-radius:24px}.PH-front{z-index:3;pointer-events:none}
.PH-z{position:absolute;z-index:4;display:flex;align-items:flex-end;justify-content:center;border-radius:18px;cursor:pointer}
.PH-z.behind,.PH-z.in{z-index:2}
.PH-z:has(.Q-drag){z-index:60}
.dash .PH-z{background:rgba(255,255,255,.4);box-shadow:inset 0 0 0 4px #fff;outline:4px dashed #8d80ab;outline-offset:-4px}
.dash .PH-z.over,.dash .PH-z.go{background:#fff1a8}
.dash .PH-z.Q-lit{transform:none;outline:6px solid #ff8a00;outline-offset:-6px}
.PH-it{width:86px;height:86px;padding:2px;background:none;flex:none;touch-action:none;border-radius:20px;transition:transform .2s}
.PH-it.g-locked{opacity:1;filter:none}
.PH-it svg{width:100%;height:100%;display:block;pointer-events:none;overflow:visible}
.PH-it.sel{background:#ffe680;box-shadow:0 0 0 5px #ff8a00}
.PH-tray{min-width:300px;height:112px;padding:0 24px;display:flex;align-items:center;justify-content:center;gap:16px;background:#fffaf0;border:6px solid ${K};border-radius:30px;box-shadow:0 7px 0 ${K}}
.PH-tray.over{background:#fff1a8}
.PH-mon{width:270px;height:270px;animation:PH-bob 1.6s ease-in-out infinite alternate}
.PH-mon svg{width:100%;height:100%}.PH-mon.s{width:215px;height:215px}
.PH-mon.f{position:absolute;right:-92px;bottom:-34px;z-index:9;width:240px;height:240px}
@keyframes PH-bob{from{transform:translateY(6px) rotate(-2deg)}to{transform:translateY(-8px) rotate(2deg)}}
.q_phong3 .K3-card.pic{width:238px;height:246px;background:#fffdf6}
.q_phong3 .K3-card.pic .K3-p{width:216px;height:216px}
.q_phong3 .K3-card.Q-bin .K3-p{width:128px;height:128px;flex:none}
.q_phong3 .Q-bin .Q-got .K3-p{width:30px;height:30px}
.q_phong3 .Q-item .K3-p{width:140px;height:140px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#8f7be0"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 167) % 1280}" cy="${40 + (i * 97) % 580}" r="${i % 3 ? 9 : 15}" fill="#a695ee"/>`).join('')}<path d="M0 650h1280v150H0z" fill="#6a4a8f"/><path d="M0 636h1280v24H0z" fill="#fff" ${S}/><ellipse cx="660" cy="740" rx="470" ry="52" fill="#ff9fc4" ${S}/><ellipse cx="660" cy="740" rx="400" ry="36" fill="#ffc6dd"/><g transform="translate(66 190)"><rect width="120" height="150" rx="14" fill="#ffd23f" ${S}/><rect x="16" y="16" width="88" height="118" fill="#fff" ${S}/><circle cx="60" cy="76" r="30" fill="#a987ff" ${S}/><circle cx="50" cy="70" r="5"/><circle cx="70" cy="70" r="5"/><path d="M48 86q12 10 24 0" fill="none" ${S}/></g></svg>`;

  function rounds(c, lv) {
    // Đặt đồ vào phòng. want: [{ o, at, n }], tray: mọi món trên khay, not: món phải để lại
    const place = q => () => {
      const R = room(ROOMS[q.room](), true), zs = Object.values(R.zones), tray = G.el('div', 'PH-tray'), its = G.shuffle(q.tray).map(thing); let sel = null;
      const pickIt = e => { if (sel) sel.classList.remove('sel'); sel = e; if (e) e.classList.add('sel'); zs.forEach(z => z.classList.toggle('go', !!e)); };
      const move = (e, z) => { const from = e.parentNode; z.appendChild(e); if (from) fit(from); fit(z); pickIt(null); }, wantOf = e => q.want.find(w => w.o === e._t), out = () => its.filter(e => e.parentNode !== tray);
      const reset = () => { its.forEach(e => move(e, tray)); G.shuffle([...its]).forEach(e => tray.appendChild(e)); };
      return c.make({
        key: q.key, label: q.label,
        build(host, api) {
          const w = G.el('div', 'PH-wrap'); w.append(R.el, tray); host.appendChild(w);
          its.forEach(e => {
            api.drag(e, { targets: () => [...zs, tray], drop: t => t && move(e, t), tap: () => sel && sel !== e && e.parentNode !== tray ? move(sel, e.parentNode) : pickIt(sel === e ? null : e) });
            e.addEventListener('click', ev => ev.stopPropagation());
          });
          [...zs, tray].forEach(z => api.on(z, () => { if (sel) move(sel, z); }));
          reset();
        },
        ready: () => out().length > 0,
        check() {
          const x = out(), bad = x.find(e => !wantOf(e)); if (bad) return { t: 'item', e: bad };
          const off = x.find(e => e.parentNode._k !== wantOf(e).at); if (off) return { t: 'at', e: off };
          for (const w of q.want) { const k = x.filter(e => e._t === w.o).length; if (k !== (w.n || 1)) return { t: k && w.n ? 'num' : 'miss', k, w }; }
          return true;
        },
        reset,
        async solve(fast) {
          its.forEach(e => move(e, tray));
          for (const w of q.want) for (const e of its.filter(e => e._t === w.o).slice(0, w.n || 1)) { move(e, R.zones[w.at]); if (!fast) { G.sfx('pop'); await c.nap(600); } }
          if (!fast) await c.say(q.done);
        },
        wrong() { reset(); const ex = its.find(e => !wantOf(e)), w = one(q.want), e = its.find(e => e._t === w.o); if (ex && Math.random() < .5) move(ex, R.zones[w.at]); else move(e, one(zs.filter(z => z._k !== w.at))); },
        async ask(again) {
          if (!again) await c.say(q.intro ? P.first : P.put);
          if (!again && q.intro) { for (const k of G.shuffle([...IOU])) await c.lit(R.zones[k], [EN(wh(k)), mean(whVn(k))]); await c.say(P.put); }
          await c.say(EN(q.text));
        },
        async explain(r) {
          if (r.t === 'item' && q.not) await c.lit(r.e, [...NO, P.keep]);
          else if (r.t === 'item' && q.want[0].n) await c.lit(r.e, [P.extra, P.need, EN(np(q.want[0].o, q.want[0].n))]);
          else if (r.t === 'item') { const w = q.want.find(w => sameN(w.o, r.e._t)) || q.want.find(w => w.at === r.e.parentNode._k) || q.want[0]; await c.lit(r.e, fixO(r.e._t, w.o)); }
          else if (r.t === 'at') await c.lit(r.e.parentNode, fixAt(r.e.parentNode._k, wantOf(r.e).at));
          else if (r.t === 'num') { let i = 0; for (const e of out()) await c.lit(e, N[++i]); await c.say([P.need, EN(np(r.w.o, r.w.n)), mean(N[r.w.n])]); }
          else await c.say(q.not ? P.miss : [P.miss, EN(np(r.w.o, r.w.n))]);
          await c.say([P.again, EN(q.text)]);
        },
        brief: () => c.say(EN(q.text)),
        after: () => c.say(q.done),
      });
    };
    const putQ = (w, intro) => place({ key: 'dat-' + slug(w.o + ' ' + w.at), label: put(w), text: put(w), room: 'one', want: [w], tray: [w.o], done: EN(is(w)), intro });
    const others = o => { const { c: col } = parse(o); return [one(TOYS.filter(x => x !== o && sameN(x, o))), one(TOYS.filter(x => parse(x).c === col && !sameN(x, o)))]; };
    const colQ = w => place({ key: 'mau-' + slug(w.o + ' ' + w.at), label: put(w), text: put(w), room: w.r, want: [w], tray: [w.o, ...others(w.o)], done: EN(is(w)) });
    const numQ = w => place({ key: `so-${w.n}-${slug(w.o + ' ' + w.at)}`, label: put(w), text: put(w), room: w.r, want: [w], tray: [w.o, w.o, w.o, w.o === 'ball' ? 'car' : 'ball'], done: [EN(np(w.o, w.n)), EN(wh(w.at))] });
    const pairQ = p => {
      const names = p.map(w => w.o), col = names.find(o => parse(o).c), extra = [others(col)[0], one(['cat', 'duck', 'teddy'].filter(o => !names.includes(o)))];
      return place({ key: 'hai-' + slug(p.map(w => w.o + ' ' + w.at).join(' ')), label: pairS(p), text: pairS(p), room: 'deep', want: p, tray: [...names, ...extra], done: p.map(w => EN(is(w))) });
    };
    const notQ = o => place({ key: 'tru-' + o, label: notS(o), text: notS(o), room: 'one', not: o, want: NOT.filter(x => x !== o).map(x => ({ o: x, at: 'in box' })), tray: NOT, done: notAt('in box') });

    // Chọn hình. opts: [{ o, at, n }] (cái đầu là đúng)
    const F = { box: box(300, 1), bed: bed(300), table: table(290) }, art = g => mini(F[g.at.split(' ')[1]], [g]);
    const picQ = q => () => c.choice({
      key: q.key, label: q.label, scene: monster(),
      options: q.opts.map((g, i) => ({ g, ok: !i, cls: 'pic', html: art(g) })),
      ask: async again => { if (!again) await c.say(q.intro || P.pic); await c.say(q.text.map(EN)); },
      explain: async (o, el) => { await c.lit(el, q.why(o.g, q.opts[0])); await c.say([P.again, ...q.text.map(EN)]); },
      brief: () => c.say(q.text.map(EN)),
      after: () => c.say(q.done),
    });
    const diff = (g, w) => g.o !== w.o ? fixO(g.o, w.o) : g.at !== w.at ? fixAt(g.at, w.at) : [P.you, EN(np(g.o, g.n)), w.n > 1 ? P.many : P.single];
    const seeQ = w => picQ({ key: 'hinh-' + slug(w.o + ' ' + w.at), label: is(w), text: [is(w)], opts: [w, ...IOU.filter(k => k !== w.at).map(at => ({ o: w.o, at }))], why: diff, done: EN(is(w)) });
    const flip = at => at.startsWith('on') ? at.replace('on', 'under') : at.replace('under', 'on');
    const seeCol = w => picQ({ key: 'hinhmau-' + slug(w.o + ' ' + w.at), label: is(w), text: [is(w)], opts: [w, { o: w.o, at: flip(w.at) }, { o: others(w.o)[0], at: w.at }], why: diff, done: EN(is(w)) });
    const pluQ = w => picQ({ key: `nhieu-${w.n}-${slug(w.o + ' ' + w.at)}`, label: plural(w), text: [plural(w)], opts: [w, { ...w, n: 3 - w.n }, { ...w, at: flip(w.at) }], why: diff, done: EN(plural(w)) });
    const norQ = w => {
      const no = G.shuffle(IOU.filter(k => k !== w.at));
      return picQ({ key: 'loai-' + slug(w.o + ' ' + w.at), label: `Loại hai chỗ: ${is(w)}`, intro: P.nor, text: [...no.map(k => `It is not ${wh(k)}.`), 'Where is it?'], opts: [w, ...no.map(at => ({ o: w.o, at }))], why: g => [P.you, EN(wh(g.at)), notAt(g.at), ...NO], done: [P.left, EN(is(w))] });
    };

    const sortQ = ps => () => {
      const list = [...ps, ...G.shuffle([...ps])].slice(0, lv === 1 ? 4 : 5), os = cast(list, ONE).map(w => w.o);
      return c.sort({
        key: 'cho-' + ps.length, label: 'Nghe vị trí: ' + ps.map(k => k.split(' ')[0]).join(', '), scene: monster('s'),
        bins: ps.map(k => ({ id: k, html: mini(F.box, [], k.split(' ')[0]) + k.split(' ')[0] })),
        items: list.map((k, i) => ({ o: os[i], bin: k, html: `<span class="K3-p">${svg(os[i])}</span>` })),
        ask: again => again ? c.nap(50) : c.say(P.sort),
        show: it => c.say(EN(is({ o: it.o, at: it.bin }))),
        explain: async (it, b) => { await c.say(fixAt(b.id, it.bin)); await c.say(EN(is({ o: it.o, at: it.bin }))); },
        brief: it => c.say(EN(is({ o: it.o, at: it.bin }))),
      });
    };
    // Tìm đồ trong phòng bừa: put { chỗ: số món }
    const tapQ = (q, load) => () => {
      const R = room(ROOMS[q.room]()), wrap = G.el('div', 'PH-wrap'), pool = G.shuffle(['red ball', 'blue car', 'yellow hat', 'teddy', 'blue ball', 'red car', 'red hat', 'yellow ball']), T = []; wrap.appendChild(R.el);
      for (const k in load) for (let i = 0; i < load[k]; i++) { const el = thing(pool.pop()); R.zones[k].appendChild(el); fit(R.zones[k]); T.push({ el, k, ok: q.ok(k) }); }
      return c.tap({
        key: q.key, label: q.text, scene: wrap, targets: T,
        reshuffle: () => G.shuffle([...T]).forEach(t => t.el.parentNode.appendChild(t.el)),
        ask: again => c.say(again ? EN(q.text) : [P.find, EN(q.text)]),
        explain: async t => { await c.lit(t.el, q.why(t.k)); await c.say(EN(q.text)); },
        brief: () => c.say(EN(q.text)),
        after: () => c.say(q.done),
      });
    };
    const findQ = k => { const r = k.split(' ')[1]; return tapQ({ key: 'tim-' + slug(k), text: findS(k), room: r, ok: x => x === k, why: g => fixAt(g, k), done: EN(wh(k)) }, { [k]: 2, [flip(k)]: 2, 'in box': 1, 'on box': 1 }); };
    const notInQ = tapQ({ key: 'tim-not-in-box', text: 'Find the toys that are not in the box.', room: 'bed', ok: x => x !== 'in box', why: g => [P.you, EN(wh(g)), P.need, ...NO], done: notAt('in box') }, { 'in box': 2, 'on box': 1, 'under box': 1, 'on bed': 1, 'under bed': 1 });

    if (lv === 1) {
      const [a, b, d] = G.shuffle([...IOU]), p = cast([a, d, b], PUT1), see = one(ONE.filter(w => w.at === b && !p.some(x => x.o === w.o)));
      return [putQ(p[0], true), seeQ(see), putQ(p[1]), sortQ(['in box', 'under box']), putQ(p[2])];
    }
    if (lv === 2) { const m = pickN(TWO, 2); return [colQ(m[0]), sortQ(IOU), numQ(one(NUMS)), seeCol(one(TWO.filter(w => w.at !== 'in box' && !m.includes(w)))), findQ(one(FIND)), colQ(m[1])]; }
    const p = pickN(PAIR, 2);
    return [pairQ(p[0]), pluQ(one(PLU)), notQ(one(NOTQ)), norQ(one(ONE)), notInQ, pairQ(p[1])];
  }

  const finale = () => { const R = room(ROOMS.deep()); [['teddy', 'on bed'], ['cat', 'under bed'], ['red ball', 'in box'], ['blue car', 'in box'], ['duck', 'on box']].forEach(([o, k]) => { R.zones[k].appendChild(thing(o)); fit(R.zones[k]); }); const w = G.el('div'); w.style.cssText = 'position:relative;margin:auto'; w.append(R.el, monster('f')); return w; };
  G.Q.add({
    id: 'phong', area: 'en', skill: 'en.vitri', trains: ['en.ngay'],
    title: 'Dọn Phòng Cho Quái', icon: '🧸', who: '👾',
    story: (h, s) => `${h} ơi, ${s} ơi! Phòng của Quái bừa quá. Quái chỉ nói tiếng Anh. Giúp Quái dọn nhé!`,
    goals: ['Mình nghe xem đồ ở trong, ở trên hay ở dưới nhé.', 'Mình nghe cả màu, số lượng và chỗ đặt nhé.', 'Thử thách khó đây! Con nghe thật kỹ hết cả câu nhé.'],
    end: P.end, css: CSS, bg: BG, cover: () => monster(), finale, rounds,
    lines: () => [...new Set([...Object.values(P), ...[...PUT1, ...TWO, ...NUMS].map(put), ...[...ONE, ...TWO, ...PAIR.flat()].map(is), ...PAIR.map(pairS), ...PLU.map(plural), ...NOTQ.map(notS), ...FIND.map(findS),
      ...[...NUMS, ...PLU].map(w => np(w.o, w.n)), ...[...TOYS, ...PAIR.flat().map(w => w.o), 'cat'].map(o => np(o)), ...[...IOU, 'next box', 'behind box', 'on bed', 'under bed', 'on table', 'under table'].map(wh), ...IOU.map(k => `It is not ${wh(k)}.`),
      'Where is it?', 'not', 'Find the toys that are not in the box.'].map((s, i) => i < Object.keys(P).length ? s : EN(s))), ...[1, 2, 3].map(k => N[k]), ...[1, 2].map(k => mean(N[k])), ...Object.keys(PRE).map(k => mean(whVn(k))), ...Object.values(VN).map(mean), ...Object.values(COL).map(c => mean('màu ' + c[1]))],
  });
})();


// ===== Nhiệm vụ "Hai Chữ Nắm Tay" (phudoi) — hai chữ cái chạy lại nắm tay nhau thành một âm: ch, nh, th, kh, ph, ng, ngh, gh, gi, qu, tr; luật c/k, g/gh, ng/ngh =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['tv.phudoi'] = 'Hai chữ một âm: ch, nh, th, kh, ph, ng, gh…';
  // ---------- hình tự vẽ (khung 100x100)
  const ART = {
    khe: `<path d="M50 4L62 36 97 38 70 60 80 95 50 75 20 95 30 60 3 38 38 36z" fill="#ffd23f" ${S}/><path d="M50 18V56M88 42L50 56M74 84L50 56M26 84L50 56M12 42L50 56" stroke="#e39a1c" stroke-width="4" stroke-linecap="round"/>`,
    phao: `<circle cx="50" cy="50" r="31" fill="none" stroke="${K}" stroke-width="32"/><circle cx="50" cy="50" r="31" fill="none" stroke="#fff" stroke-width="24"/><circle cx="50" cy="50" r="31" fill="none" stroke="#ff5c5c" stroke-width="24" stroke-dasharray="24.35 24.35"/>`,
    quat: `<path d="M50 90L4 42Q50-14 96 42z" fill="#ff9ec4" ${S}/><path d="M50 90L22 26M50 90L40 16M50 90L60 16M50 90L78 26" stroke="${K}" stroke-width="3"/><path d="M14 40Q50-2 86 40" stroke="#fff" stroke-width="6" fill="none"/><circle cx="50" cy="88" r="7" fill="#ffd23f" ${S}/>`,
    qua: `<path d="M42 80v14M56 80v14" ${S}/><path d="M22 34Q26 12 46 14 62 16 64 34L96 70 74 70Q66 86 46 84 20 80 22 34z" fill="#4b4660" ${S}/><path d="M24 26L2 34l22 8z" fill="#8d8798" ${S}/><path d="M46 46q22 4 32 24-26 6-32-24z" fill="#6c6685" ${S}/><circle cx="37" cy="28" r="6" fill="#fff"/><circle cx="36" cy="28" r="3" fill="${K}"/>`,
    ke: `<path d="M10 6v88M90 6v88" stroke="${K}" stroke-width="11" stroke-linecap="round"/><g fill="#c98a5a" ${S}><rect x="8" y="42" width="84" height="9"/><rect x="8" y="82" width="84" height="9"/></g><g ${S}><rect x="20" y="14" width="11" height="28" fill="#ff7a9c"/><rect x="31" y="18" width="11" height="24" fill="#5cc8ff"/><rect x="42" y="12" width="11" height="30" fill="#ffd23f"/><circle cx="72" cy="32" r="10" fill="#7ed957"/><rect x="24" y="60" width="24" height="22" fill="#d58bff"/><rect x="62" y="56" width="11" height="26" fill="#ff9f6b"/></g>`,
  };
  // từ có hình: phụ âm đầu -> { phần còn lại: hình }; từ đầu tiên là từ mẫu của âm
  const RAW = {
    ch: { 'ó': '🐶', 'uối': '🍌', im: '🐦', 'uông': '🔔' }, nh: { 'à': '🏠', o: '🍇', 'ẫn': '💍', 'ện': '🕷️' }, th: { 'ỏ': '🐰', 'uyền': '⛵', 'ìa': '🥄', 'ư': '✉️' },
    kh: { 'ỉ': '🐵', 'ế': ART.khe, 'ăn': '🧣', 'óc': '😭' }, ph: { 'ở': '🍜', ao: ART.phao, im: '🎬' }, ng: { 'ựa': '🐴', 'ô': '🌽', 'ủ': '😴', 'ón': '☝️' },
    ngh: { 'é': '🐃', e: '👂', 'ĩ': '🤔' }, gh: { 'ế': '🪑', i: '✍️', 'ẹ': '🦀' }, gi: { 'ày': '👟', 'ường': '🛏️', 'ỏ': '🧺', 'ó': '🌬️' },
    qu: { 'à': '🎁', 'ạt': ART.quat, 'ần': '👖', 'ạ': ART.qua }, tr: { 'ứng': '🥚', 'ăng': '🌙', 'ống': '🥁', 'à': '🍵' },
    c: { 'á': '🐟', am: '🍊', 'ây': '🌳' }, k: { em: '🍦', 'ẹo': '🍬', 'éo': '✂️', 'iến': '🐜', 'ệ': ART.ke }, g: { 'à': '🐔', 'ấu': '🐻', 'ăng': '🧤' },
  };
  const ALL = Object.entries(RAW).flatMap(([on, o]) => Object.entries(o).map(([rest, art], i) => ({ on, rest, art, w: on + rest, first: !i })));
  const of = on => ALL.filter(p => p.on === on), PAIRS = Object.keys(RAW).filter(k => k.length > 1);
  // đọc giống nhau (theo giọng Bắc): không bao giờ đứng cạnh nhau, trừ mức 3 khi hỏi đúng luật viết
  const SAME = ['ch tr', 'ng ngh'].map(s => s.split(' ')), same = (a, b) => a === b || SAME.some(s => s.includes(a) && s.includes(b));
  // luật i, e, ê
  const SWAP = { c: 'k', k: 'c', g: 'gh', gh: 'g', ng: 'ngh', ngh: 'ng' }, FRONT = { k: 1, gh: 1, ngh: 1 };

  // ---------- lời đọc
  const SND = { ch: 'chờ', nh: 'nhờ', th: 'thờ', kh: 'khờ', ph: 'phờ', ng: 'ngờ', ngh: 'ngờ', gh: 'gờ', gi: 'giờ', qu: 'quờ', tr: 'trờ' };
  const LET = { c: 'cờ', n: 'nờ', t: 'tờ', k: 'ca', p: 'pờ', g: 'gờ', q: 'quy', h: 'hờ', i: 'i', u: 'u', r: 'rờ' };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const ex = on => `${cap(SND[on])}, ${SND[on]}, ${of(on)[0].w}.`;                                   // "Chờ, chờ, chó."
  const join = on => on === 'ngh' ? 'Nờ, gờ, hờ nắm tay, thành ngờ.' : `${cap(LET[on[0]])} nắm tay ${LET[on[1]]}, thành ${SND[on]}.`;
  const P = {
    wind: 'Ôi, gió thổi một bạn bay mất!', call: 'Con gọi bạn về nắm tay cho đúng tiếng này.', make: 'Con cho các chữ nắm tay để viết tiếng này.', turn: 'Đúng bạn rồi, nhưng đứng ngược chỗ.', notyet: 'Bạn này chưa đúng.',
    like: 'Hình nào bắt đầu giống như thế?', you: 'Con chọn', need: 'Mình cần âm này.', sort: 'Con đưa mỗi hình về đúng đôi bạn.', fill: 'Đôi bạn nào đứng đầu tiếng này?', all: 'Có ba hình bắt đầu như thế. Con tìm nhé.',
    see: 'Con nhìn chữ màu cam trong ba tiếng này.', three: 'Bạn này chỉ thích ba chữ cam. Con chạm đủ ba chữ.', ck: 'Con nhìn chữ màu cam, rồi chọn cờ hay ca.', spell: 'Tiếng này viết bằng bạn nào?', diff: 'Âm đó nghe khác rồi.',
    h: 'Tiếng nào cần bạn hờ? Con chạm để gọi hờ.', wrong: 'Có hai tiếng viết sai. Con tìm nhé.', good: 'Tiếng này viết đúng rồi.', fix: 'Mình sửa lại nhé.', nice: 'Nắm tay chặt rồi!', end: 'Các bạn chữ nắm tay nhau hết rồi! Con giỏi quá!',
  };
  const RULE = { k: 'Gặp i, e, ê thì dùng bạn ca.', c: 'Không gặp i, e, ê thì dùng bạn cờ.', h: 'Gặp i, e, ê thì thêm bạn hờ.', no: 'Không gặp i, e, ê thì không thêm hờ.' };
  const rule = on => RULE[on === 'c' || on === 'k' ? on : FRONT[on] ? 'h' : 'no'];

  // ---------- vẽ các bạn chữ
  const COL = { c: '#ffb35c', n: '#8fd0ff', t: '#a5e07a', k: '#ff9ec4', p: '#c9a6ff', g: '#ffd84d', h: '#ff8f80', i: '#8ee6cf', u: '#b9c4ff', r: '#e3c08f', q: '#f3a6f0', m: '#cfd6de', b: '#cfd6de', l: '#cfd6de' };
  const body = (x, i, n) => {
    const y = 'gpq'.includes(x) ? 74 : 80, L = i > 0, R = i < n - 1;                                // L, R: đang nắm tay bạn bên trái, bên phải
    return `<g transform="translate(${i * 100} 0)"><path d="M36 104v16h-8M64 104v16h8" fill="none" ${S} stroke-width="5"/><path d="M16 74${L ? 'Q8 88-2 84' : 'Q4 66 7 50'}M84 74${R ? 'Q92 88 102 84' : 'Q96 66 93 50'}" fill="none" ${S} stroke-width="6"/>
<path d="M50 26c26 0 38 16 38 42S74 108 50 108 12 94 12 68 24 26 50 26z" fill="${COL[x] || '#fff0c8'}" ${S}/><circle cx="36" cy="24" r="12" fill="#fff" ${S}/><circle cx="64" cy="24" r="12" fill="#fff" ${S}/><circle cx="38" cy="26" r="5" fill="${K}"/><circle cx="62" cy="26" r="5" fill="${K}"/>
<text x="50" y="${y + 6}" text-anchor="middle" font-size="62" font-weight="900" fill="${K}" font-family="Nunito,Arial">${x}</text></g>`;
  };
  const crew = s => `<svg class="PD-crew" viewBox="-6 4 ${s.length * 100 + 12} 124">${[...s].map((x, i) => body(x, i, s.length)).join('')}</svg>`;
  const one = (x, i, n) => `<svg viewBox="0 4 100 124" style="overflow:visible">${body(x, i, n).replace(/translate\([^)]*\)/, 'translate(0 0)')}</svg>`;
  const vow = r => { const a = [...r]; return `<em>${a[0]}</em>${a.slice(1).join('')}`; };           // chữ cam: chữ đứng ngay sau
  const word = (on, rest, orange) => `<b class="PD-w"><i>${on}</i>${orange ? vow(rest) : rest}</b>`;
  const gap = (p, orange) => `<b class="PD-w"><u></u>${orange ? vow(p.rest) : p.rest}</b>`;
  const art = p => `<span class="K3-p">${pic(p.art)}</span>`;

  const CSS = `
.q_phudoi3 .K3-card.pic{width:214px;height:214px}.q_phudoi3 .K3-card.pic .K3-p{width:166px;height:166px}
.q_phudoi3 .K3-card.pic .PD-crew{width:184px;height:150px}
.PD-crew{display:block}
.PD-row{display:flex;gap:24px;align-items:center;justify-content:center;margin-right:80px}
.PD-pic{width:190px;height:190px;box-sizing:border-box;padding:12px;border-radius:32px;background:#fffaf0;border:6px solid ${K}}.PD-pic svg{width:100%;height:100%}
.PD-line{display:flex;align-items:center;background:#fffaf0;border:6px solid ${K};border-radius:36px;padding:14px 26px}
.PD-rest{font-size:104px;line-height:150px;font-weight:900;color:${K};padding-left:10px}
.PD-slot{width:128px;height:158px;display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;position:relative}
.PD-slot svg{width:128px;height:158px}
.PD-slot.no:before{content:'';width:100px;height:120px;border-radius:44px;border:6px dashed #b9a98c;background:#f3ead6}
.PD-slot.over:before{background:#ffe680}
.PD-slot.run svg{animation:PD-run .55s ease-out}.PD-slot.runl svg{animation:PD-runl .55s ease-out}.PD-slot.fly svg{animation:PD-fly .9s ease-in forwards}
@keyframes PD-run{0%{transform:translate(190px,10px) rotate(14deg)}40%{transform:translate(90px,-26px) rotate(-10deg)}80%{transform:translate(-8px,0)}}
@keyframes PD-runl{0%{transform:translate(-190px,10px) rotate(-14deg)}40%{transform:translate(-90px,-26px) rotate(10deg)}80%{transform:translate(8px,0)}}
@keyframes PD-fly{100%{transform:translate(420px,-330px) rotate(540deg) scale(.4);opacity:0}}
.PD-chips{display:flex;gap:22px;justify-content:center;margin-right:80px}
.PD-chips.PD-vs{gap:16px;margin:0}
.PD-chip{width:124px;height:140px;border-radius:34px;background:#d9f2c4;border:5px solid ${K};padding:4px;display:flex;align-items:center;justify-content:center;transition:opacity .2s}
.PD-chip svg{width:104px;height:126px}.PD-chip.sel{opacity:.3!important}
.PD-hug{animation:PD-hug .5s 2}@keyframes PD-hug{50%{transform:translateY(-16px)}}
.PD-w{font-size:52px;line-height:1.2;font-weight:900;color:${K};white-space:nowrap;display:inline-flex;align-items:center}.PD-w i{font-style:normal;color:#1f6fd0}
.PD-w em,.PD-v em{font-style:normal;color:#e0560a}.PD-w u{width:46px;height:50px;margin-right:6px;border:4px dashed #b9a98c;border-radius:14px;background:#f3ead6}
.q_phudoi3 .Q-item{min-width:230px;height:250px}.q_phudoi3 .Q-item .K3-p{width:150px;height:150px}
.PD-bin{height:100px;display:flex;align-items:center;gap:4px}.PD-bin .PD-crew{height:96px;width:auto;max-width:204px}
.PD-ex{font-size:30px;display:flex;align-items:center;gap:6px;height:56px}.q_phudoi3 .Q-bin .PD-ex .K3-p{width:48px;height:48px}
.PD-shelf{display:grid;grid-template-columns:repeat(3,206px);gap:20px 18px;margin-right:60px}
.PD-b{width:206px;height:212px;border-radius:34px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-family:inherit;padding:4px}
.PD-b .K3-p{width:120px;height:120px}.PD-b.solo .K3-p{width:160px;height:160px}
.PD-h{width:250px;height:330px;gap:14px}.PD-h .K3-p{width:150px;height:150px}.PD-h .PD-w{font-size:58px;height:112px}
.PD-seat{width:66px;height:96px;display:inline-flex;align-items:center;justify-content:center}.PD-seat svg{width:78px;height:100px;flex:none}
.PD-seat.no:before{content:'';width:20px;height:20px;border-radius:50%;border:4px dashed #b9a98c}
.PD-v{width:110px;height:110px;border-radius:50%;background:#fff;border:6px solid ${K};box-shadow:0 7px 0 ${K};font-family:inherit;font-size:66px;line-height:1;font-weight:900;color:${K};padding:0 0 8px}
.PD-v.K3-tap.found{color:#e0560a}
.PD-b.g-locked,.PD-v.g-locked{opacity:1;filter:none}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe8ff"/><circle cx="150" cy="190" r="58" fill="#ffe27a"/><g fill="#fff" opacity=".9"><ellipse cx="420" cy="120" rx="90" ry="26"/><ellipse cx="470" cy="98" rx="50" ry="28"/><ellipse cx="960" cy="150" rx="100" ry="26"/><ellipse cx="920" cy="128" rx="48" ry="26"/></g>
<path d="M0 470Q260 330 560 450T1280 400V800H0z" fill="#a8dc86"/><path d="M0 600Q400 500 760 590T1280 560V800H0z" fill="#8ccf6c"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"><path d="M40 330h130q34-4 24-30-14-20-32-4"/><path d="M1120 380h100q28-4 20-26-12-16-28-2"/></g>
<g>${[[60, 520, '#ff7a9c'], [200, 500, '#ffd23f'], [1130, 520, '#fff'], [1230, 620, '#ff7a9c'], [1160, 700, '#ffd23f']].map(([x, y, f]) => `<g fill="${f}"><circle cx="${x - 9}" cy="${y}" r="8"/><circle cx="${x + 9}" cy="${y}" r="8"/><circle cx="${x}" cy="${y - 9}" r="8"/><circle cx="${x}" cy="${y + 9}" r="8"/></g><circle cx="${x}" cy="${y}" r="6" fill="#e08a1c"/>`).join('')}</g></svg>`;

  const kk = p => p.on + '-' + p.rest.replace(/đ/g, 'dd').normalize('NFD').replace(/[\u0300-\u036f]/g, m => ({ '\u0300': 'f', '\u0301': 's', '\u0309': 'r', '\u0303': 'x', '\u0323': 'j', '\u0302': 'z', '\u031b': 'w', '\u0306': 'v' }[m]));

  function rounds(c, lv) {
    const used = new Set(), any = (a, n) => G.shuffle(a).slice(0, n), pickW = l => { const a = l.filter(p => !used.has(p.w)), p = any(a.length ? a : l, 1)[0]; used.add(p.w); return p; };
    const others = (on, n, from = PAIRS) => { const o = []; for (const x of G.shuffle(from)) if (o.length < n && !same(x, on) && !o.some(y => same(x, y))) o.push(x); return o; };
    const names = async (sel, get) => { for (const e of [...c.main.querySelectorAll(sel)]) { await c.lit(e, get(e)); await c.nap(150); } };

    // 1. gọi bạn chữ chạy về nắm tay. fixed: số chữ cuối đã đứng sẵn (mức 1: chữ h)
    const hands = (p, L1) => () => {
      const on = [...p.on], n = on.length, st = on.map((x, i) => L1 && i ? x : ''), slots = [], chips = []; let line, pc;
      const bad = { ch: 'tr', tr: 'ch', gi: 'dr', qu: 'ck', kh: 'q', gh: 'r' }[p.on] || '';
      const extra = any([...(L1 ? 'cntkp' : 'cntkpgmbl')].filter(x => !on.includes(x) && !bad.includes(x)), 2);
      const draw = (at, cls) => slots.forEach((e, i) => { e.className = `PD-slot${st[i] ? '' : ' no'}${L1 && i ? '' : ' Q-ctl'}${i === at ? ' ' + cls : ''}`; e.innerHTML = st[i] ? one(st[i], i, n) : ''; });
      const sel = () => chips.forEach(k => k.el.classList.toggle('sel', st.includes(k.x) && !(L1 && k.x === 'h')));
      const put = (i, x) => { if (i < 0) return; const j = st.indexOf(x); if (j >= 0) st[j] = ''; st[i] = x; draw(i, i ? 'run' : 'runl'); sel(); };
      const clear = () => { st.forEach((x, i) => { if (!(L1 && i)) st[i] = ''; }); draw(); sel(); };
      const free = () => { const i = st.indexOf(''); return i < 0 ? (L1 ? 0 : -1) : i; };
      const hug = async () => { line.classList.add('PD-hug'); await c.nap(500); line.classList.remove('PD-hug'); };
      return c.make({
        key: 'tay-' + kk(p), label: `Ghép ${p.on} cho “${p.w}”`,
        build(host, api) {
          const row = G.el('div', 'PD-row'), cr = G.el('div', 'PD-chips'); pc = G.el('div', 'PD-pic', pic(p.art)); line = G.el('div', 'PD-line');
          on.forEach((x, i) => { const e = G.el('button', 'PD-slot'); e.setAttribute('aria-label', 'Chỗ đứng'); slots.push(e); line.append(e); if (!(L1 && i)) api.on(e, () => { st[i] = ''; draw(); sel(); }); });
          line.append(G.el('span', 'PD-rest', p.rest)); row.append(pc, line); host.append(row, cr);
          G.shuffle([...(L1 ? [on[0]] : on), ...extra]).forEach(x => { const el = G.el('button', 'PD-chip', one(x, 0, 1)); el.setAttribute('aria-label', x); cr.append(el); chips.push({ el, x }); api.drag(el, { targets: () => slots.filter((_, i) => !(L1 && i)), drop: t => t && put(slots.indexOf(t), x), tap: () => { const j = st.indexOf(x); if (j >= 0) { st[j] = ''; draw(); sel(); } else put(free(), x); } }); });
          draw();
        },
        ready: () => !st.includes(''), check: () => { const i = st.findIndex((x, j) => x !== on[j]); return i < 0 || { i, turn: st.every(x => on.includes(x)) }; },
        reset: clear, solve: async fast => { clear(); for (const [i, x] of on.entries()) if (!st[i]) { put(i, x); if (!fast) await c.nap(700); } if (!fast) await c.lit(line, ex(p.on)); },
        wrong: () => { clear(); if (L1) put(0, extra[0]); else on.forEach((x, i) => put(i, i ? x : extra[0])); },
        ask: async re => {
          if (L1 && !re) { on.forEach((x, i) => { st[i] = x; }); draw(); await c.say(join(p.on)); slots[0].classList.add('fly'); await c.say(P.wind); await c.nap(300); clear(); }
          await c.say(L1 ? P.call : P.make); await c.lit(pc, p.w); if (L1 || re) await c.say(ex(p.on));
        },
        explain: async r => { if (r.turn) await c.lit(line, P.turn); else await c.lit(slots[r.i], P.notyet); await c.lit(pc, ex(p.on)); await c.say(join(p.on)); },
        brief: () => c.say(join(p.on)),
        after: async () => { G.sfx('pop'); hug(); await c.say([P.nice, join(p.on)]); await c.lit(line, p.w); },
      });
    };
    // 2. hình nào cũng bắt đầu bằng âm này
    const likeQ = on => () => {
      const p = pickW(of(on).filter(x => !x.first)), opts = [p, ...others(on, 2, PAIRS).map(x => pickW(of(x)))], box = G.el('div', 'K3-panel PD-row', crew(on)); box.firstChild.style.cssText = `height:220px;width:${on.length * 180}px`;
      const say = () => names('.K3-cards .K3-card', e => e._o.p.w);
      return c.choice({
        key: 'giong-' + kk(p), label: `Hình bắt đầu bằng ${on}: ${p.w}`, scene: box, options: opts.map(q => ({ p: q, ok: q === p, cls: 'pic', html: card(q.art) })),
        ask: async () => { await c.lit(box, ex(on)); await c.say(P.like); await say(); },
        explain: async o => { await c.say([P.you, o.p.w, ex(o.p.on), P.need]); await c.lit(box, ex(on)); }, brief: async () => { await c.lit(box, ex(on)); await c.say(p.w); }, after: () => c.say([ex(on), p.w]),
      });
    };
    // 3. đưa hình về đúng đôi bạn
    const sortQ = (ons, need) => () => {
      return c.sort({
        key: 've-' + ons.join('-'), label: 'Xếp hình theo ' + ons.join(', '),
        bins: ons.map(id => ({ id, html: `<div class="PD-bin">${crew(id)}</div><div class="PD-ex">${art(of(id)[0])}${word(id, of(id)[0].rest)}</div>` })),
        items: ons.flatMap((on, i) => any(of(on).filter(p => !p.first), need[i])).map(p => ({ p, bin: p.on, html: art(p) + (lv === 1 ? word(p.on, p.rest) : gap(p)) })),
        ask: () => c.say(P.sort), show: (it, api) => c.lit(api.el, it.p.w),
        explain: async (it, b, api) => { await c.say(ex(b.id)); await c.lit(api.el, it.p.w); await c.say([P.need, ex(it.bin)]); }, brief: it => c.say(ex(it.bin)),
        placed: it => c.say(it.p.w),
      });
    };
    // 4. điền phụ âm đầu
    const lineOf = p => { const row = G.el('div', 'PD-row'), pc = G.el('div', 'PD-pic', pic(p.art)), ln = G.el('div', 'PD-line', `<span class="PD-put"><span class="PD-slot no"></span></span><span class="PD-rest PD-v" style="all:unset;font-size:104px;line-height:150px;font-weight:900;padding-left:10px">${lv === 3 ? vow(p.rest) : p.rest}</span>`); row.append(pc, ln); return { row, pc, ln, fill: async () => { const s = ln.querySelector('.PD-put'); s.innerHTML = crew(p.on); s.firstChild.style.cssText = `height:150px;width:${p.on.length * 120}px`; ln.classList.add('PD-hug'); G.sfx('pop'); await c.nap(600); } }; };
    const fillQ = p => () => {
      const u = lineOf(p);
      return c.choice({
        key: 'dien-' + kk(p), label: `Điền ${p.on} vào “${p.w}”`, scene: u.row, options: [p.on, ...others(p.on, 2)].map(x => ({ x, ok: x === p.on, cls: 'pic', html: crew(x) })),
        ask: async () => { await c.say(P.fill); await c.lit(u.pc, p.w); },
        explain: async (o, e) => { await c.lit(e, ex(o.x)); await c.say(P.need); await c.lit(u.pc, ex(p.on)); }, brief: () => c.lit(u.pc, ex(p.on)),
        after: async () => { await u.fill(); await c.say(join(p.on)); await c.lit(u.ln, p.w); },
      });
    };
    // 5. tìm ba hình cùng âm đầu
    const findQ = on => () => {
      const box = G.el('div', 'PD-shelf'), ok = any(of(on).filter(p => !p.first), 3), no = others(on, 3).map(x => pickW(of(x)));
      const T = G.shuffle([...ok, ...no]).map(p => { const el = G.el('button', 'PD-b solo', art(p)); box.append(el); return { el, p, ok: p.on === on }; });
      return c.tap({
        key: 'tim-' + on, label: `Tìm ba hình bắt đầu bằng ${on}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async re => { if (!re) await names('.PD-b', e => T.find(t => t.el === e).p.w); await c.say([ex(on), P.all]); },
        explain: async t => { await c.lit(t.el, t.p.w); await c.say([ex(t.p.on), P.need, ex(on)]); }, brief: () => c.say(ex(on)),
        found: async t => { t.el.classList.remove('solo'); t.el.insertAdjacentHTML('beforeend', word(on, t.p.rest)); await c.say(t.p.w); }, after: () => c.say(join(on)),
      });
    };
    // 6. bạn gh, k chỉ thích i, e, ê (bé tự rút ra từ ba tiếng mẫu)
    const vowQ = on => () => {
      const box = G.el('div', 'Q-stack'), top = G.el('div', 'PD-row'), row = G.el('div', 'PD-chips PD-vs'), ws = ['e', 'i', 'ê'].map(v => of(on).find(p => p.rest[0].normalize('NFD').replace(/[\u0301\u0323]/g, '').normalize('NFC') === v));
      const wEl = ws.map(p => { const e = G.el('div', 'PD-b', art(p) + word(on, p.rest, 1)); top.append(e); return e; });
      const T = G.shuffle(['i', 'e', 'ê', ...any(['a', 'o', 'ô', 'u', 'ư'], 3)]).map(v => { const el = G.el('button', 'PD-v', v); row.append(el); return { el, v, ok: 'ieê'.includes(v) }; }); box.append(top, row);
      return c.tap({
        key: 'thich-' + on, label: `${on} đi với i, e, ê`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => row.append(t.el)),
        ask: async () => { await c.say(P.see); for (const [i, p] of ws.entries()) await c.lit(wEl[i], p.w); await c.say(P.three); },
        explain: async () => { await c.say(rule(on)); await c.lit(wEl, P.see); }, brief: () => c.say(rule(on)), found: () => c.nap(450), after: () => c.say(rule(on)),
      });
    };
    // 7. cờ hay ca
    const ckQ = () => c.sort({
      key: 'c-hay-k', label: 'Viết c hay k', bins: ['c', 'k'].map(id => ({ id, html: `<div class="PD-bin" style="height:150px">${crew(id).replace('class="PD-crew"', 'class="PD-crew" style="height:146px"')}</div>` })),
      items: [...any(of('k'), 3), ...any(of('c'), 2)].map(p => ({ p, bin: p.on, html: art(p) + gap(p, 1) })),
      ask: () => c.say(P.ck), show: (it, api) => c.lit(api.el, it.p.w), explain: async (it, b, api) => { await c.lit(api.el, rule(it.bin)); }, placed: it => c.say(it.p.w), after: () => c.say([RULE.k, RULE.c]),
    });
    // 8. chọn chữ đúng luật; lựa chọn thứ ba là âm khác hẳn
    const spellQ = p => () => {
      const u = lineOf(p), far = { c: 'th', k: 'th', g: 'kh', gh: 'kh', ng: 'nh', ngh: 'nh' }[p.on];
      return c.choice({
        key: 'luat-' + kk(p), label: `Chọn ${p.on} cho “${p.w}”`, scene: u.row, options: [p.on, SWAP[p.on], far].map(x => ({ x, ok: x === p.on, cls: 'pic', html: crew(x) })),
        ask: async () => { await c.say(P.spell); await c.lit(u.pc, p.w); },
        explain: async (o, e) => { if (o.x === far) { await c.lit(e, ex(far)); await c.say(P.diff); await c.lit(u.pc, p.w); } else await c.lit(u.ln, rule(p.on)); }, brief: () => c.lit(u.ln, rule(p.on)),
        after: async () => { await u.fill(); await c.say([p.w, rule(p.on)]); },
      });
    };
    // 9. gọi bạn h vào đúng tiếng cần h
    const callH = ps => () => {
      const on = ps.map(() => false), els = [], need = p => !!FRONT[p.on], base = p => p.on.replace('h', '');
      const draw = i => { const s = els[i].querySelector('.PD-seat'); s.className = 'PD-seat PD-slot' + (on[i] ? ' run' : ' none'); s.style.cssText = `width:${on[i] ? 70 : 14}px;height:96px`; s.innerHTML = on[i] ? one('h', 0, 1).replace('style="', 'style="width:78px;height:100px;flex:none;') : ''; };
      const set = (i, v) => { on[i] = v; draw(i); }, reset = () => ps.forEach((p, i) => set(i, false));
      return c.make({
        key: 'goi-h-' + ps.map(kk).join('-'), label: `Thêm h: ${ps.map(p => p.w).join(', ')}`,
        build(host, api) { const row = G.el('div', 'PD-row'); ps.forEach((p, i) => { const e = G.el('button', 'PD-b PD-h', `${art(p)}<b class="PD-w"><i>${base(p)}</i><span class="PD-seat"></span>${vow(p.rest)}</b>`); els.push(e); row.append(e); draw(i); api.on(e, () => set(i, !on[i])); }); host.append(row); },
        check: () => { const i = ps.findIndex((p, j) => on[j] !== need(p)); return i < 0 || { i }; }, reset,
        solve: async fast => { for (const [i, p] of ps.entries()) { set(i, need(p)); if (!fast) { await c.lit(els[i], rule(p.on)); } } }, wrong: () => ps.forEach((p, i) => set(i, !need(p))),
        ask: async () => { for (const [i, p] of ps.entries()) await c.lit(els[i], p.w); await c.say(P.h); },
        explain: async r => { await c.lit(els[r.i], ps[r.i].w); await c.lit(els[r.i], rule(ps[r.i].on)); },
        after: async () => { for (const [i, p] of ps.entries()) await c.lit(els[i], p.w); await c.say(RULE.h); },
      });
    };
    // 10. tìm hai tiếng viết sai
    const wrongQ = () => {
      const bad = [pickW([...of('c'), ...of('k')]), pickW(['g', 'gh', 'ng', 'ngh'].flatMap(of))], good = any(['c', 'k', 'g', 'gh', 'ng', 'ngh'], 4).map(on => any(of(on).filter(p => !bad.includes(p)), 1)[0]), box = G.el('div', 'PD-shelf');
      const T = G.shuffle([...bad, ...good]).map(p => { const ok = bad.includes(p), el = G.el('button', 'PD-b', art(p) + word(ok ? SWAP[p.on] : p.on, p.rest, 1)); box.append(el); return { el, p, ok }; });
      return c.tap({
        key: 'sai-' + bad.map(kk).join('-'), label: `Tìm tiếng viết sai: ${bad.map(p => SWAP[p.on] + p.rest).join(', ')}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async re => { if (!re) await names('.PD-b', e => T.find(t => t.el === e).p.w); await c.say(P.wrong); },
        explain: async t => { await c.lit(t.el, P.good); await c.say(rule(t.p.on)); }, brief: t => c.lit(t.el, P.good),
        found: async t => { await c.say(rule(t.p.on)); t.el.querySelector('.PD-w').outerHTML = word(t.p.on, t.p.rest, 1); c.retrigger(t.el, 'PD-hug'); await c.say([P.fix, t.p.w]); },
      });
    };

    if (lv === 1) {
      const a = any(['ch', 'nh', 'th', 'kh', 'ph'], 5);
      return [hands(pickW(of(a[0])), true), likeQ(a[0]), hands(pickW(of(a[1])), true), likeQ(a[2]), sortQ(any([a[1], a[3], a[4]], 2), [2, 2])];
    }
    if (lv === 2) {
      const a = any(['ng', 'gi', 'qu', 'tr', 'gh'], 5), b = any(['ch', 'nh', 'th', 'kh', 'ph', 'ngh'], 6), s = [a[2]]; s.push(...others(a[2], 2));
      return [hands(pickW(of(a[0]))), fillQ(pickW(of(a[1]))), sortQ(s, [2, 2, 1]), hands(pickW(of(a[3]))), fillQ(pickW(of(b[0]))), findQ(any(['ch', 'nh', 'th', 'kh', 'ng', 'gi', 'qu', 'tr'].filter(x => !s.includes(x)), 1)[0])];
    }
    const f = pickW(any(['gh', 'ngh'], 1).flatMap(of)), t = pickW(of(f.on === 'gh' ? 'ng' : 'g')), l = pickW([...of('gh'), ...of('ngh'), ...of('g'), ...of('ng')]);
    return [vowQ(any(['gh', 'k'], 1)[0]), ckQ, spellQ(pickW([...of('gh'), ...of('ngh')])), callH(G.shuffle([f, t, l])), spellQ(pickW(['c', 'k', 'g', 'ng'].flatMap(of))), wrongQ];
  }

  G.Q.add({
    id: 'phudoi', fresh: true, area: 'tv', skill: 'tv.phudoi', trains: ['tv.chu', 'tv.van'],
    title: 'Hai Chữ Nắm Tay', icon: '🤝', who: '🍃',
    story: h => `${h} ơi, gió làm các bạn chữ lạc tay nhau rồi!`,
    goals: ['Mình gọi bạn chữ về nắm tay chữ hờ nhé.', 'Hai chữ nắm tay thì thành một âm. Con ghép nhé.', 'Thử thách khó đây! Chữ đứng sau sẽ mách con cách viết.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(RULE), ...PAIRS.flatMap(on => [ex(on), join(on)]), ...ALL.map(p => p.w)],
  });
})();


// ===== Nhiệm vụ "Giỏ Đồ Ăn Dã Ngoại" (picnic) — nghe gọi món tiếng Anh: đúng món, đúng số lượng, thích hay không thích =====
(function () {
  const { EN, pic, card } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, NV = G.NUM;
  G.learn.SKILLS['en.doan'] = 'Đồ ăn, số lượng (tiếng Anh)';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], two = f => f(-1) + f(1);
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

  // ---- món ăn: [một, nhiều hoặc không đếm được, tên Việt, hình 100x100]
  const F = {
    apple: ['apple', 'apples', 'quả táo', `<path d="M50 32q-34 -14 -39 16q0 34 27 45q12 -4 24 0q27 -11 27 -45q-6 -30 -39 -16z" fill="#f0454f" ${S}/><path d="M50 33q0 -14 7 -23" fill="none" ${S} stroke-width="6"/><path d="M56 21q14 -14 27 -6q-10 14 -27 6z" fill="#4fb558" ${S} stroke-width="3"/><path d="M23 52q0 -10 8 -13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
    banana: ['banana', 'bananas', 'quả chuối', `<path d="M20 14q-8 60 58 72q15 0 14 -10q-44 -12 -56 -64z" fill="#ffd93b" ${S}/><path d="M18 6h17v11H20z" fill="#7a5a2c" ${S}/><path d="M29 28q9 36 46 49" fill="none" stroke="#e0a91c" stroke-width="4" stroke-linecap="round"/>`],
    egg: ['egg', 'eggs', 'quả trứng', `<path d="M50 8C70 8 84 40 84 60C84 80 69 93 50 93S16 80 16 60C16 40 30 8 50 8z" fill="#ffe0bd" ${S}/><path d="M30 58q1 -16 11 -26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${[[58, 38], [66, 60], [48, 74], [60, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#d99a68"/>`).join('')}`],
    carrot: ['carrot', 'carrots', 'củ cà rốt', `<path d="M62 30Q50 8 58 4Q68 8 68 24Q78 4 88 10Q90 20 76 32Q94 30 96 40Q90 50 70 38z" fill="#4fb558" ${S} stroke-width="3"/><path d="M56 28Q76 28 74 48Q50 78 8 94Q22 48 56 28z" fill="#ff8b2e" ${S}/><path d="M42 42l12 10M30 60l12 8" ${S} stroke="#d9651a"/>`],
    cake: ['cake', 'cakes', 'cái bánh ngọt', `<path d="M18 54H82L74 93H26z" fill="#5cb8f0" ${S}/><path d="M36 58l3 32M50 58v32M64 58l-3 32" stroke="#fff" stroke-width="4"/><path d="M12 56q-4 -16 12 -20q4 -20 26 -20t26 20q16 4 12 20q-8 8 -19 0q-9 8 -19 0q-10 8 -19 0q-11 8 -19 0z" fill="#ff9fc4" ${S}/><circle cx="50" cy="14" r="9" fill="#e2303a" ${S}/>`],
    fish: ['fish', 'fish', 'con cá', `<path d="M66 50l28 -22q-8 22 0 44z" fill="#4aa8e8" ${S}/><path d="M4 52q32 -46 70 -2q-38 46 -70 2z" fill="#6cc4f5" ${S}/><path d="M34 32q10 18 0 38" fill="none" stroke="#fff" stroke-width="5"/><path d="M46 44q6 6 0 12M56 44q6 6 0 12" fill="none" stroke="#2f7fc0" stroke-width="4" stroke-linecap="round"/><circle cx="21" cy="46" r="5" fill="${K}"/>`],
    bread: ['', 'bread', 'bánh mì', `<path d="M16 88V48Q2 40 10 24Q20 12 50 12T90 24Q98 40 84 48V88z" fill="#c9803a" ${S}/><path d="M25 80V44Q14 36 20 28Q28 20 50 20T80 28Q86 36 75 44V80z" fill="#ffe6b8"/>${[[38, 38], [58, 34], [46, 56], [64, 60], [36, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#dca661"/>`).join('')}`],
    cheese: ['', 'cheese', 'phô mai', `<path d="M6 48L62 16Q92 22 94 48z" fill="#ffe680" ${S}/><path d="M6 48H94V86H6z" fill="#ffc933" ${S}/><circle cx="28" cy="66" r="9" fill="#e89f12"/><circle cx="58" cy="74" r="6" fill="#e89f12"/><path d="M94 54q-14 0 -14 10t14 10z" fill="#e89f12"/><ellipse cx="60" cy="34" rx="8" ry="5" fill="#e8b52a"/>`],
    milk: ['', 'milk', 'sữa', `<path d="M36 26V14H64V26L78 46V92H22V46z" fill="#fff" ${S}/><rect x="33" y="5" width="34" height="13" rx="4" fill="#4a90f0" ${S}/><path d="M24 56H76V80H24z" fill="#8fc1ff"/><path d="M50 58q9 11 0 18q-9 -7 0 -18z" fill="#fff"/><path d="M36 26L22 46V92H78V46L64 26" fill="none" ${S}/>`],
    juice: ['', 'juice', 'nước ép', `<path d="M56 40L68 4" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M56 40L68 4" stroke="#ff7f8f" stroke-width="4" stroke-linecap="round"/><path d="M22 26H76L68 94H30z" fill="#eafaff" ${S}/><path d="M25 42H73L67 92H31z" fill="#ff9f1f"/><path d="M22 26H76L68 94H30z" fill="none" ${S}/><circle cx="24" cy="28" r="16" fill="#ffb347" ${S}/><path d="M24 17v22M13 28h22" stroke="#fff3d6" stroke-width="3"/>`],
  };
  const ALL = Object.keys(F), CNT = ALL.slice(0, 6), ico = f => F[f][3], many = f => F[f][1], nq = (n, f) => n === 1 ? F[f][0] : F[f][1];
  const like = f => EN(`I like ${many(f)}.`), nope = f => EN(`I don't like ${many(f)}.`), but = (a, b) => EN(`I like ${many(a)} but I don't like ${many(b)}.`);
  const say1 = (n, f) => EN(`Can I have ${NUM[n]} ${nq(n, f)}, please?`), say2 = o => EN(`Can I have ${NUM[o[0]]} ${nq(o[0], o[1])} and ${NUM[o[2]]} ${nq(o[2], o[3])}, please?`);
  const isF = f => `Đó là ${F[f][2]}.`, isN = n => `Nghĩa là số ${NV[n]}.`;
  const DUO = [[2, 'apple', 3, 'egg'], [3, 'banana', 1, 'cake'], [1, 'fish', 3, 'carrot'], [3, 'cake', 2, 'banana'], [1, 'egg', 2, 'apple'], [2, 'carrot', 1, 'fish'], [3, 'apple', 1, 'banana'], [2, 'egg', 3, 'cake'], [4, 'banana', 2, 'egg'], [2, 'cake', 4, 'carrot'], [1, 'apple', 4, 'egg'], [4, 'carrot', 1, 'cake'], [2, 'fish', 4, 'apple'], [3, 'egg', 2, 'fish']];
  const BUT = [['cheese', 'egg'], ['apple', 'fish'], ['milk', 'juice'], ['cake', 'carrot'], ['bread', 'cheese'], ['banana', 'milk'], ['fish', 'cake'], ['egg', 'bread'], ['juice', 'banana'], ['carrot', 'apple'], ['cheese', 'fish'], ['juice', 'milk']];

  const P = {
    ask: 'Con nghe rồi xếp giỏ nhé.', how: 'Con chạm vào món để bỏ vào giỏ.', back: 'Muốn lấy ra thì chạm món trong giỏ.', two: 'Lần này bạn ấy gọi hai món.',
    extra: 'Bạn ấy không gọi món này.', none: 'Trong giỏ còn thiếu món này.', put: 'Con đã bỏ vào giỏ:', need: 'Bạn ấy gọi:', again: 'Con nghe lại rồi xếp nhé.', give: 'Con nói to khi đưa giỏ nhé.',
    like: 'Bạn ấy thích món nào?', like2: 'Con lấy món bạn ấy thích nhé.', chose: 'Con chọn:', no: 'Món này bạn ấy không thích.',
    sort: 'Bạn ấy thích thì chọn mặt cười.', sort2: 'Không thích thì chọn mặt nhăn.', yes1: 'Câu này nói là thích.', no1: 'Câu này nói là không thích.',
    find: 'Con tìm hết các giỏ đúng nhé.', bug: 'Có giỏ xếp nhầm. Con tìm hết nhé.', has: 'Giỏ này có:', fine: 'Giỏ này đúng rồi, không nhầm.', ear: 'Con nghe lại nhé.',
    whose: 'Giỏ này của bạn nào?', this: 'Bạn này gọi:', inb: 'Trong giỏ có:',
    lunch: 'Đĩa nào hợp với bạn ấy?', bad: 'Đĩa này có món bạn ấy không thích.', miss: 'Đĩa này thiếu món bạn ấy thích.', both: 'Con nhớ cả món thích và món không thích.',
    end: 'Bạn nào cũng có giỏ đúng ý! Buổi dã ngoại vui quá!',
  };

  // ---- bạn quái: khung 160x170, mood: ask | yum | yuck
  const M = [['#8f7bf0', 'horn'], ['#4fc7a4', 'ear'], ['#ff9a4d', 'bob'], ['#ff86b5', 'one']];
  const mon = (k, mood = 'ask') => {
    const [f, t] = M[k], one1 = t === 'one';
    const top = { horn: two(d => `<path d="M${80 + d * 26} 42Q${80 + d * 30} 14 ${80 + d * 52} 10Q${80 + d * 56} 36 ${80 + d * 44} 54z" fill="#ffe08a" ${S}/>`), ear: two(d => `<circle cx="${80 + d * 44}" cy="38" r="19" fill="${f}" ${S}/><circle cx="${80 + d * 44}" cy="38" r="9" fill="#d5fff0"/>`), bob: two(d => `<path d="M${80 + d * 16} 38L${80 + d * 28} 14" ${S} stroke-width="6"/><circle cx="${80 + d * 29}" cy="13" r="10" fill="#ffe14d" ${S}/>`), one: `<path d="M56 38L62 12L74 30L82 6L90 30L102 14L106 40z" fill="#ffd23f" ${S}/>` }[t];
    const ex = one1 ? [80] : [58, 102], r = one1 ? 21 : 15;
    const eye = ex.map(x => mood === 'yum' ? `<path d="M${x - r + 2} 74q${r - 2} -${r + 4} ${2 * r - 4} 0" fill="none" ${S} stroke-width="6"/>` : `<circle cx="${x}" cy="70" r="${r}" fill="#fff" ${S}/><circle cx="${x + (mood === 'yuck' ? -5 : 3)}" cy="${mood === 'yuck' ? 74 : 71}" r="${r * .45}" fill="${K}"/>`).join('') + (mood === 'yuck' ? (one1 ? `<path d="M56 48L104 56" ${S} stroke-width="6"/>` : two(d => `<path d="M${80 + d * 10} 54L${80 + d * 38} 46" ${S} stroke-width="6"/>`)) : '');
    const mouth = mood === 'yum' ? `<path d="M50 98H110Q106 134 80 134T50 98z" fill="#b8324a" ${S}/><path d="M64 126q16 -14 32 0q-16 12 -32 0z" fill="#ff8fa3"/><path d="M62 100h12v10H62zM86 100h12v10H86z" fill="#fff"/>` : mood === 'yuck' ? `<path d="M54 114q9 -14 17 0t17 0t17 0" fill="none" ${S} stroke-width="6"/><path d="M80 113q-2 24 11 22t6 -24" fill="#ff8fa3" ${S}/>` : `<ellipse class="PN-talk" cx="80" cy="110" rx="17" ry="12" fill="#b8324a" ${S}/>`;
    return `<svg viewBox="0 0 160 170">${top}<path d="M22 164Q8 34 80 32T138 164Q124 174 109 162Q95 174 80 162Q65 174 51 162Q36 174 22 164z" fill="${f}" ${S}/>${two(d => `<ellipse cx="${80 + d * 44}" cy="98" rx="9" ry="6" fill="#ff5f7f" opacity=".5"/>`)}${eye}${mouth}</svg>`;
  };

  // ---- giỏ nhỏ: L = [[số, món], …]; mỗi món một hàng, hoặc hàng ba
  const inner = (f, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="-3 -3 106 106">${ico(f)}</svg>`;
  const basket = (L, flip) => {
    const rows = L.length > 1 ? (flip ? [...L].reverse() : L).map(([n, f]) => Array(n).fill(f)) : (() => { const [n, f] = L[0], a = n < 4 ? n : flip ? (n >> 1) : Math.ceil(n / 2); return [Array(a).fill(f), Array(n - a).fill(f)].filter(r => r.length); })();
    const s = 50, y0 = 38 + (106 - rows.length * 53) / 2;
    return `<svg viewBox="0 0 220 186"><path d="M34 52Q34 4 110 4T186 52" fill="none" stroke="${K}" stroke-width="17"/><path d="M34 52Q34 4 110 4T186 52" fill="none" stroke="#d99a4e" stroke-width="9"/><rect x="10" y="32" width="200" height="146" rx="26" fill="#d99a4e" ${S} stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${24 + i * 22} 156q11 10 20 0M${24 + i * 22} 168q11 -8 20 0" fill="none" stroke="#a9682c" stroke-width="4"/>`).join('')}<rect x="20" y="40" width="180" height="108" rx="18" fill="#fff6e0" ${S}/>${rows.map((r, j) => r.map((f, i) => inner(f, 110 - r.length * 27 + i * 54 + 2, y0 + j * 53 + 1, s)).join('')).join('')}</svg>`;
  };
  const plate = (a, b) => `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="84" rx="94" ry="50" fill="#fff" ${S}/><ellipse cx="100" cy="82" rx="72" ry="35" fill="#dff1ff"/>${inner(a, 14, 14, 86)}${inner(b, 102, 14, 86)}</svg>`;

  const CSS = `
.PN-top{display:flex;align-items:center;justify-content:center;gap:22px}
.PN-m{width:190px;height:202px;flex:none}.PN-m svg{width:100%;height:100%;overflow:visible}
.PN-m.big{width:270px;height:287px}.PN-m.hop{animation:PN-hop .5s 3}
.PN-talk{animation:PN-talk .5s infinite alternate;transform-origin:80px 110px}
@keyframes PN-talk{to{transform:scaleY(.45)}}@keyframes PN-hop{50%{transform:translateY(-26px) rotate(4deg)}}
.PN-bub{align-self:flex-start;width:96px;height:96px;background:#fff;border:5px solid ${K};border-radius:50%;padding:14px;box-sizing:border-box;margin:0 -10px 0 -34px}.PN-bub svg{width:100%;height:100%}
.PN-bk{position:relative;width:382px;height:206px;margin-top:44px;box-sizing:border-box;border-radius:34px;background:repeating-linear-gradient(45deg,#d99a4e 0 14px,#c4843a 14px 28px);border:6px solid ${K};box-shadow:0 9px 0 ${K};padding:14px}
.PN-bk:before{content:"";position:absolute;left:46px;right:46px;top:-50px;height:50px;box-sizing:border-box;border:14px solid #d99a4e;border-bottom:0;border-radius:90px 90px 0 0;outline:0;filter:drop-shadow(0 0 1px ${K}) drop-shadow(0 0 2px ${K})}
.PN-in{width:100%;height:100%;box-sizing:border-box;border-radius:20px;background:#fff6e0;border:4px solid ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center}
.PN-bk.over .PN-in{background:#fff1a8}.PN-bk.hop{animation:PN-hop .5s 2}
.PN-it{width:78px;height:78px;padding:6px;background:none;border:0;border-radius:18px;animation:K3-swap .3s}.PN-it svg,.PN-src svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.PN-sh{display:flex;gap:18px;padding:12px 24px 14px;background:#ff7a7a;background-image:linear-gradient(90deg,#ffffff66 50%,transparent 50%),linear-gradient(#ffffff66 50%,transparent 50%);background-size:44px 44px;border:6px solid ${K};border-radius:28px}
.PN-src{width:112px;height:112px;padding:12px;background:#fffaf0;border:5px solid ${K};border-radius:26px;box-shadow:0 6px 0 ${K}}
.q_picnic3 .Q-stack{gap:22px}
.PN-gr{display:flex;flex-wrap:wrap;gap:20px 24px;justify-content:center;align-content:center;width:800px}
.PN-b{width:248px;height:210px;border-radius:30px;padding:0;background:none;border:0}.PN-b svg,.PN-one svg{width:100%;height:100%;overflow:visible}
.PN-one{width:360px;height:305px}
.q_picnic3 .K3-card.pic.pl .K3-p{width:190px;height:150px}.q_picnic3 .K3-card.pic.pl{width:236px}
.q_picnic3 .K3-card.pic.mo .K3-p{width:176px;height:186px}
.q_picnic3 .Q-got .K3-p svg{pointer-events:none}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfeaff"/><path d="M0 330Q200 210 460 300T900 270T1280 320V800H0z" fill="#a8e07c"/><path d="M0 430Q320 350 700 420T1280 400V800H0z" fill="#8bd162"/>${[[90, 330, 1], [1200, 350, 1.1], [190, 300, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="20" width="20" height="60" fill="#a9703c" stroke="${K}" stroke-width="4"/><circle cy="-10" r="50" fill="#5bb850" stroke="${K}" stroke-width="4"/><circle cx="-14" cy="-24" r="14" fill="#7fd46f"/></g>`).join('')}<g fill="#fff" opacity=".9"><path d="M250 150q10 -40 50 -28q30 -36 66 0q44 -6 42 30z"/><path d="M880 130q8 -32 42 -22q26 -28 54 0q36 -4 34 22z"/></g>${[[60, 620], [240, 740], [1140, 560], [1220, 700], [1100, 760], [330, 470], [1010, 480]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0v22" stroke="#4b9a3c" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-10" r="8" fill="${['#fff', '#ffd1e3', '#fff3a0'][i % 3]}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#ffb800"/></g>`).join('')}</svg>`;

  function rounds(c, lv) {
    const ms = G.shuffle([0, 1, 2, 3]); let mi = 0, told = false; const next = () => ms[mi++ % 4];
    const monster = (k, cls = '') => { const e = G.el('div', 'PN-m ' + cls, mon(k)); e.mood = (m, hop) => { e.innerHTML = mon(k, m); if (hop) c.retrigger(e, 'hop'); }; return e; };
    const thanks = async m => { m.mood('yum', true); await c.say(EN('Yum! Thank you!')); };

    // xếp giỏ theo lời gọi: want = [[số, món], …]
    const pack = (want, text, shelf) => () => {
      const m = monster(next()); let bk, box, A, srcs, bad = 0;
      const its = f => [...box.children].filter(e => !f || e._f === f), clear = () => { box.innerHTML = ''; };
      const add = f => {
        if (its().length >= 8) return;
        const e = G.el('button', 'PN-it', pic(ico(f))); e._f = f; e.setAttribute('aria-label', many(f)); box.appendChild(e);
        A.drag(e, { targets: () => [bk], drop: t => { if (!t) e.remove(); }, tap: () => e.remove() }); return e;
      };
      const count = async (n, f) => { const l = its(f); for (let i = 0; i < l.length; i++) await c.lit(l[i], EN(NUM[i + 1])); };
      return c.make({
        key: 'xep-' + want.map(([n, f]) => n + f).join('-'), label: 'Xếp giỏ: ' + want.map(([n, f]) => `${NUM[n]} ${nq(n, f)}`).join(' and '),
        build(host, api) {
          A = api; bk = G.el('div', 'PN-bk'); box = G.el('div', 'PN-in'); bk.appendChild(box);
          const top = G.el('div', 'PN-top'); top.append(m); if (lv === 1) top.append(G.el('div', 'PN-bub', pic(ico(want[0][1])))); top.append(bk);
          const sh = G.el('div', 'PN-sh');
          srcs = G.shuffle([...shelf]).map(f => { const e = G.el('button', 'PN-src', pic(ico(f))); e.setAttribute('aria-label', many(f)); sh.appendChild(e); return api.drag(e, { targets: () => [bk], drop: t => { if (t) add(f); }, tap: () => add(f) }); });
          host.append(top, sh);
        },
        ready: () => its().length > 0,
        check() {
          const ex = its().find(e => !want.some(w => w[1] === e._f)); if (ex) return { t: 'extra', f: ex._f };
          const w = want.find(([n, f]) => its(f).length !== n); return w ? { t: its(w[1]).length ? 'num' : 'none', f: w[1], n: w[0], have: its(w[1]).length } : true;
        },
        reset: clear,
        async solve(fast) { clear(); for (const [n, f] of want) for (let i = 1; i <= n; i++) { add(f); if (!fast) { G.sfx('pop'); await c.say(EN(NUM[i])); } } },
        wrong() { clear(); const [n, f] = want[0]; if (bad++ % 2) add(shelf.find(x => !want.some(w => w[1] === x))); else for (let i = 0; i <= n; i++) add(f); },
        ask: async () => { await c.say(want.length > 1 ? P.two : P.ask); await c.say(text); if (!told) { told = true; await c.say([P.how, P.back]); await c.say(text); } },
        async explain(r) {
          m.mood('yuck');
          if (r.t === 'extra') await c.lit(its(r.f), [P.extra, EN(many(r.f)), isF(r.f)]);
          else if (r.t === 'none') await c.say([P.none, EN(many(r.f)), isF(r.f)]);
          else { await c.lit(its(r.f), [P.put, EN(NUM[r.have])]); await c.say([P.need, EN(NUM[r.n]), isN(r.n)]); }
          m.mood('ask'); await c.say(text);
        },
        brief: () => c.say(text), reask: P.again,
        async after() {
          if (lv < 3) await count(...want[0]);
          c.retrigger(bk, 'hop'); await c.say([P.give, EN('Here you are!')]); await c.nap(1000); await thanks(m);
        },
      });
    };
    const pack1 = (n, f, k) => pack([[n, f]], say1(n, f), [f, ...any(CNT.filter(x => x !== f), k - 1)]);
    const pack2 = o => pack([[o[0], o[1]], [o[2], o[3]]], say2(o), [o[1], o[3], ...any(CNT.filter(x => x !== o[1] && x !== o[3]), 2)]);

    // chọn món bạn thích; no = món bạn không thích (mức 2)
    const likeQ = (f, others, no) => () => {
      const m = monster(next(), 'big'), hear = no ? G.shuffle([like(f), nope(no)]) : [like(f)];
      return c.choice({
        key: 'thich-' + f, label: `Nghe: I like ${many(f)}` + (no ? `, I don't like ${many(no)}` : ''), scene: m, options: [f, ...others].map(x => ({ x, ok: x === f, cls: 'pic', html: card(ico(x)) })),
        ask: () => c.say([no ? P.like2 : P.like, ...hear]), reask: P.ear,
        explain: async (o, el) => { m.mood('yuck'); await c.lit(el, [P.chose, EN(many(o.x))]); await c.say(o.x === no ? P.no : isF(o.x)); m.mood('ask'); await c.say(like(f)); },
        brief: () => c.say([like(f), isF(f)]), after: async () => { await c.say(EN(many(f))); m.mood('yum', true); await c.say(EN('Yum! Thank you!')); },
      });
    };
    // nghe từng câu, chia vào rổ thích / không thích
    const sortQ = n => () => {
      const k = next(), m = monster(k), fs = any(ALL, n), yes = Math.floor(n / 2) + (n % 2 ? one([0, 1]) : 0), face = md => `<span class="K3-p">${mon(k, md)}</span>`;
      return c.sort({
        key: 'chia', label: "Phân loại: I like, I don't like", scene: m,
        bins: [{ id: 1, html: face('yum') + '❤️' }, { id: 0, html: face('yuck') + '✖️' }], items: fs.map((f, i) => ({ f, bin: i < yes ? 1 : 0, html: card(ico(f)) })),
        ask: () => c.say([P.sort, P.sort2]), show: it => c.say((it.bin ? like : nope)(it.f)),
        explain: async it => { const t = (it.bin ? like : nope)(it.f); await c.say([t, it.bin ? P.yes1 : P.no1]); }, reask: P.ear,
        placed: async it => { m.mood(it.bin ? 'yum' : 'yuck', true); await c.say(EN(it.bin ? 'Yum!' : 'No, thank you.')); m.mood('ask'); },
      });
    };
    const tell = async L => { for (const [n, f] of L) await c.say([EN(NUM[n]), EN(nq(n, f))]); };
    // chạm các giỏ đúng (bug = chạm các giỏ nhầm). right, w1 xuất hiện hai lần, w2 một lần nên không đoán bằng mắt được
    const tapQ = (right, w1, w2, text, bug) => () => {
      const gr = G.el('div', 'PN-gr'), T = G.shuffle([[right, 1, 0], [right, 1, 1], [w1, 0, 0], [w1, 0, 1], [w2, 0, 0]]).map(([L, r, flip]) => { const el = G.el('button', 'PN-b', basket(L, flip)); gr.appendChild(el); return { el, L, ok: bug ? !r : !!r }; });
      return c.tap({
        key: (bug ? 'nham-' : 'tim-') + right.map(([n, f]) => n + f).join('-'), label: (bug ? 'Tìm giỏ xếp nhầm: ' : 'Tìm giỏ đúng: ') + right.map(([n, f]) => `${NUM[n]} ${nq(n, f)}`).join(' and '), scene: gr, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => gr.appendChild(t.el)),
        ask: () => c.say([bug ? P.bug : P.find, text]),
        explain: async t => { t.el.classList.add('Q-lit'); await c.say(P.has); await tell(t.L); t.el.classList.remove('Q-lit'); if (bug) await c.say(P.fine); await c.say(text); }, brief: () => c.say(text), reask: P.ear,
        found: t => tell(t.L),
      });
    };
    const findQ = (n, f, g) => tapQ([[n, f]], [[n + one([-1, 1]), f]], [[n, g]], say1(n, f));
    const bugQ = o => { const [n, f, m, g] = o, h = one(CNT.filter(x => x !== f && x !== g)), w = G.shuffle([[[m, f], [n, g]], [[n, f], [m === 3 ? 2 : m + 1, g]], [[n, h], [m, g]]]); return tapQ([[n, f], [m, g]], w[0], w[1], say2(o), true); };
    // có giỏ, hỏi giỏ của bạn nào
    const whoQ = (n, f, g, k) => () => {
      const sc = G.el('div', 'PN-one', basket([[n, f]])), who = any([0, 1, 2, 3], 3), n2 = n === 6 ? 5 : n + one(n > 1 ? [-1, 1] : [1]);
      const op = [[n, f], [n2, f], [n, g]]; if (k === 2) op.splice(one([1, 2]), 1);
      return c.choice({
        key: `cua-${n}-${f}`, label: `Giỏ có ${n} ${nq(n, f)}: của bạn nào`, scene: sc, options: op.map(([a, b], i) => ({ a, b, ok: !i, cls: 'pic mo', html: `<span class="K3-p">${mon(who[i])}</span>` })),
        ask: async () => { await c.say(P.whose); for (const e of [...c.main.querySelectorAll('.K3-card')]) await c.lit(e, say1(e._o.a, e._o.b)); }, reask: P.whose,
        explain: async (o, el) => { await c.lit(el, [P.this, EN(NUM[o.a]), EN(nq(o.a, o.b))]); await c.say(P.inb); await tell([[n, f]]); }, brief: async () => { await c.say(P.inb); await tell([[n, f]]); },
        after: async el => { el.querySelector('.K3-p').innerHTML = mon(who[0], 'yum'); await c.say(EN('Yum! Thank you!')); },
      });
    };
    // thích A nhưng không thích B: chọn đĩa
    const lunchQ = ([a, b], split) => () => {
      const m = monster(next(), 'big'), [y, z] = any(ALL.filter(x => x !== a && x !== b), 2), hear = split ? [nope(b), like(a)] : [but(a, b)];
      return c.choice({
        key: `dia-${a}-${b}`, label: `Nghe: I like ${many(a)} but I don't like ${many(b)}`, scene: m, options: [[a, y], [a, b], [z, y]].map((L, i) => ({ L: G.shuffle([...L]), ok: !i, cls: 'pic pl' })).map(o => ({ ...o, html: `<span class="K3-p">${plate(...o.L)}</span>` })),
        ask: () => c.say([P.lunch, ...hear]), reask: P.ear,
        explain: async (o, el) => { m.mood('yuck'); const d = o.L.includes(b); await c.lit(el, d ? [P.bad, nope(b)] : [P.miss, like(a)]); m.mood('ask'); await c.say(P.both); await c.say(hear); }, brief: () => c.say([like(a), nope(b)]),
        after: () => thanks(m),
      });
    };

    const fs = any(CNT, 6), al = any(ALL, 10);
    if (lv === 1) return [likeQ(al[0], [al[1]]), pack1(one([1, 2]), fs[0], 2), sortQ(4), pack1(3, fs[1], 2), likeQ(al[2], [al[3], al[4]])];
    if (lv === 2) { const [p, q] = any([4, 5, 6], 2); return [likeQ(al[0], [al[1], al[2]], al[1]), pack1(p, fs[0], 3), whoQ(one([1, 2, 3, 4]), fs[1], fs[2], 2), sortQ(5), findQ(one([2, 3, 4, 5]), fs[3], fs[4]), pack1(q, fs[5], 4)]; }
    const g = one(DUO.filter(o => o[0] < 4 && o[2] < 4)), [d, e] = any(DUO.filter(o => o !== g), 2), [u, v] = any(BUT, 2);
    return [lunchQ(u), pack2(d), whoQ(one([3, 4, 5, 6]), fs[0], fs[1], 3), bugQ(g), lunchQ(v, true), pack2(e)];
  }

  G.Q.add({
    id: 'picnic', fresh: true, area: 'en', skill: 'en.doan', trains: ['en.tu', 'en.vitri'],
    title: 'Giỏ Đồ Ăn Dã Ngoại', icon: '🧺', who: '👾',
    story: h => `${h} ơi, chúng mình đi dã ngoại! Con xếp giỏ giúp nhé.`,
    goals: ['Mình nghe tên món và số ít nhé.', 'Mình nghe nhiều món và số lớn hơn nhé.', 'Thử thách khó đây! Các bạn gọi hai món một lúc.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ALL.map(isF), ...[1, 2, 3, 4, 5, 6].map(isN),
      ...['Yum!', 'Yum! Thank you!', 'No, thank you.', 'Here you are!', ...NUM.slice(1), ...ALL.map(many), ...CNT.map(f => F[f][0])].map(EN),
      ...ALL.flatMap(f => [like(f), nope(f)]), ...CNT.flatMap(f => [1, 2, 3, 4, 5, 6].map(n => say1(n, f))), ...DUO.map(say2), ...BUT.map(p => but(...p))],
  });
})();

