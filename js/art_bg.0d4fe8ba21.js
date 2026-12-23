/* art_bg.js — phông nền cho "Bum Giải Cứu Em". ART.bg(name) trả về chuỗi SVG toàn cảnh 1280x800.
   Tên: home, forest, cave, village, mountain, island, castle, map.  ART.MAP_SPOTS: 6 điểm trên bản đồ. */
(function () {
  const O = '#2b2140';
  let UID = 0;
  // ---------- tiện ích
  const ol = (w = 6) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const rnd = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const lg = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const rg = (id, stops, cx = .5, cy = .5, r = .5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  // khối tròn hợp (viền ngoài liền mạch): vẽ viền to phía dưới rồi tô đè
  const blob = (cs, fill, w = 6, extra = '') => `<g${extra}>${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + w / 2}" fill="${O}"/>`).join('')}${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('')}</g>`;
  const soft = (cs, fill, op = 1) => `<g opacity="${op}">${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('')}</g>`;
  const cloudCs = (x, y, s) => [[x - 55 * s, y + 8 * s, 34 * s], [x - 15 * s, y - 18 * s, 46 * s], [x + 35 * s, y - 6 * s, 40 * s], [x + 70 * s, y + 12 * s, 28 * s], [x + 5 * s, y + 18 * s, 38 * s]];
  const cloud = (x, y, s = 1, fill = '#fff', w = 5) => blob(cloudCs(x, y, s), fill, w) + `<ellipse cx="${x - 20 * s}" cy="${y - 22 * s}" rx="${18 * s}" ry="${9 * s}" fill="#fff" opacity=".9"/>`;
  const fcloud = (x, y, s = 1, fill = '#fff', op = .8) => soft(cloudCs(x, y, s), fill, op);
  const smooth = pts => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  const flower = (x, y, c, s = 1, stem = 34) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q4 ${stem / 2} 0 ${stem}" fill="none" stroke="#3f8f2a" stroke-width="6" stroke-linecap="round"/><path d="M1 ${stem * .6} q14 -10 20 -2 q-8 10 -20 2z" fill="#5fbf45" ${ol(3)}/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(13 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(13 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="11" fill="${c}" ${ol(4)}/>`).join('')}<circle r="9" fill="#ffd23f" ${ol(4)}/><circle cx="-3" cy="-3" r="3" fill="#fff" opacity=".8"/></g>`;
  const tuft = (x, y, s = 1, c = '#5fbf45') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-16 2 Q-14 -18 -6 -4 Q-2 -30 3 -5 Q10 -22 16 2Z" fill="${c}" ${ol(4)}/>`;
  const bush = (x, y, s = 1, c = '#5fbf45', hl = '#8fe06a') => blob([[x - 40 * s, y, 32 * s], [x, y - 22 * s, 40 * s], [x + 42 * s, y, 32 * s], [x, y + 6 * s, 36 * s]], c) + soft([[x - 12 * s, y - 34 * s, 12 * s], [x - 44 * s, y - 10 * s, 8 * s]], hl, .8);
  const tree = (x, y, s = 1, c = '#4fb84a', hl = '#8fe06a', trunk = '#a0673f') =>
    `<path d="M${x - 16 * s} ${y} q4 ${-70 * s} 0 ${-120 * s} h${32 * s} q-4 ${50 * s} 0 ${120 * s}z" fill="${trunk}" ${ol(5)}/>` +
    blob([[x - 55 * s, y - 150 * s, 50 * s], [x, y - 200 * s, 62 * s], [x + 55 * s, y - 150 * s, 50 * s], [x, y - 135 * s, 52 * s]], c) +
    soft([[x - 22 * s, y - 225 * s, 18 * s], [x - 65 * s, y - 165 * s, 12 * s], [x + 30 * s, y - 210 * s, 8 * s]], hl, .85);
  const sun = (x, y, r = 62) => {
    let rays = '';
    for (let i = 0; i < 12; i++) rays += `<rect x="-9" y="${-r - 42}" width="18" height="30" rx="9" fill="#ffd23f" ${ol(4)} transform="translate(${x} ${y}) rotate(${i * 30})"/>`;
    return `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="#fff4b8" opacity=".55"/>${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" ${ol(6)}/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#fff3a0" opacity=".8"/>
      <ellipse cx="${x - 18}" cy="${y - 4}" rx="6" ry="9" fill="${O}"/><ellipse cx="${x + 18}" cy="${y - 4}" rx="6" ry="9" fill="${O}"/>
      <path d="M${x - 18} ${y + 16} q18 18 36 0" fill="none" ${ol(5)}/><circle cx="${x - 34}" cy="${y + 12}" r="9" fill="#ff7aa2" opacity=".6"/><circle cx="${x + 34}" cy="${y + 12}" r="9" fill="#ff7aa2" opacity=".6"/>`;
  };
  const butterfly = (x, y, c = '#ff7aa2', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-11" cy="-6" rx="12" ry="10" fill="${c}" ${ol(3)}/><ellipse cx="11" cy="-6" rx="12" ry="10" fill="${c}" ${ol(3)}/><ellipse cx="-8" cy="8" rx="8" ry="7" fill="${c}" ${ol(3)}/><ellipse cx="8" cy="8" rx="8" ry="7" fill="${c}" ${ol(3)}/><rect x="-3" y="-12" width="6" height="26" rx="3" fill="${O}"/><path d="M-2 -12 q-6 -10 -10 -10 M2 -12 q6 -10 10 -10" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const sparkle = (x, y, s = 1, c = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14Z" fill="${c}"/>`;
  const note = (x, y, c, s = 1, dbl = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${dbl
    ? `<path d="M6 -2 V-50 L46 -60 V-12" fill="none" ${ol(13)}/><path d="M6 -2 V-50 L46 -60 V-12" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-4" cy="0" rx="14" ry="11" transform="rotate(-20 -4 0)" fill="${c}" ${ol(5)}/><ellipse cx="36" cy="-10" rx="14" ry="11" transform="rotate(-20 36 -10)" fill="${c}" ${ol(5)}/>`
    : `<path d="M8 -2 V-56 q18 6 24 22" fill="none" ${ol(13)}/><path d="M8 -2 V-56 q18 6 24 22" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><ellipse cx="-2" cy="0" rx="14" ry="11" transform="rotate(-20 -2 0)" fill="${c}" ${ol(5)}/>`}</g>`;
  const hill = pts => `${smooth(pts)} V810 H${pts[0][0]}Z`;
  const wrap = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style="display:block;position:absolute;inset:0"><defs>${defs}</defs>${body}</svg>`;
  const sky = (p, a = '#5ec4ff', b = '#7fd3ff', c = '#d9f4ff') => lg(p + 'sky', [[0, a], [.45, b], [1, c]]);

  // ---------- HOME: đồng cỏ đầy nắng
  function home(p) {
    const r = rnd(7);
    let fl = '';
    const cols = ['#ff7aa2', '#fff', '#b48cff', '#ff9f43', '#ff7aa2', '#7fd3ff'];
    for (let i = 0; i < 16; i++) { const x = 30 + i * 80 + r() * 30; fl += flower(x, 700 + r() * 50, cols[i % 6], .8 + r() * .4); }
    return wrap(sky(p) + lg(p + 'h1', [[0, '#a9e98f'], [1, '#8fdc74']]) + lg(p + 'h2', [[0, '#8ee36b'], [1, '#6fcf4b']]) + lg(p + 'g', [[0, '#7ed957'], [1, '#55b83a']]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>${sun(150, 135)}
      ${fcloud(1180, 300, .7, '#fff', .55)}${fcloud(330, 330, .6, '#fff', .5)}
      ${cloud(470, 120, .9)}${cloud(930, 95, 1.15)}${cloud(1190, 210, .75)}
      <path d="${hill([[0,470],[245,395],[470,450],[700,390],[930,440],[1120,398],[1280,430]])}" fill="#c4efb0"/>
      <path d="${hill([[-10,540],[310,480],[640,530],[970,475],[1290,520]])}" fill="url(#${p}h1)" ${ol(4)} stroke-opacity=".35"/>
      <path d="${hill([[-10,640],[280,595],[560,630],[870,595],[1290,620]])}" fill="url(#${p}h2)" ${ol(5)}/>
      <path d="${hill([[-10,712],[360,695],[700,712],[1020,695],[1290,706]])}" fill="url(#${p}g)" ${ol(5)}/>
      ${tree(70, 650, .95)}${tree(1205, 640, 1.05, '#43a845')}
      ${bush(250, 640, .7)}${bush(1050, 630, .65, '#4fb84a')}
      ${fl}${tuft(400, 712)}${tuft(880, 708)}${tuft(600, 790, 1.2)}
      ${butterfly(330, 560, '#ff7aa2', .9)}${butterfly(980, 520, '#ffd23f', .8)}`);
  }

  // ---------- FOREST: Rừng Thẻ Chữ
  const hangCard = (x, y, w, h, rot, len = 40) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${-w / 3} 0 L${-w / 3} ${len} M${w / 3} 0 L${w / 3} ${len}" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/><rect x="${-w / 2}" y="${len}" width="${w}" height="${h}" rx="16" fill="#f2c88a" ${ol(5)}/><rect x="${-w / 2 + 10}" y="${len + 10}" width="${w - 20}" height="${h - 20}" rx="10" fill="#fbe3b8"/><path d="M${-w / 2 + 18} ${len + h - 22} h${w * .4}" stroke="#e0b06e" stroke-width="5" stroke-linecap="round"/><circle cx="${-w / 3}" cy="${len + 6}" r="5" fill="#7a5230"/><circle cx="${w / 3}" cy="${len + 6}" r="5" fill="#7a5230"/></g>`;
  function forest(p) {
    const r = rnd(11);
    let far = '';
    for (let i = 0; i < 14; i++) { const x = i * 100 + r() * 40, s = .5 + r() * .3; far += soft([[x, 470 - 80 * s, 55 * s], [x - 40 * s, 500 - 50 * s, 40 * s], [x + 40 * s, 500 - 50 * s, 40 * s]], i % 2 ? '#a5dc95' : '#b3e5a2'); }
    const big = (x, side) => {
      const d = side; // 1 = trái, -1 = phải
      return `<path d="M${x - 45} 800 C${x - 30} 600 ${x - 40} 400 ${x - 30} 160 L${x + 40} 160 C${x + 40} 400 ${x + 35} 600 ${x + 55} 800Z" fill="url(#${p}tr)" ${ol(6)}/>
      <path d="M${x - 5} 560 q-6 60 4 120 M${x + 15} 300 q6 70 -2 130" stroke="#7a4a2a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M${x + d * 20} 250 C${x + d * 120} 230 ${x + d * 240} 210 ${x + d * 330} 215" fill="none" ${ol(26)}/><path d="M${x + d * 20} 250 C${x + d * 120} 230 ${x + d * 240} 210 ${x + d * 330} 215" fill="none" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>
      ${blob([[x - 80, 90, 110], [x + 60, 60, 115], [x + d * 200, 70, 95], [x + d * 320, 120, 70], [x - d * 40, 180, 80], [x + d * 120, 160, 70]], `url(#${p}lf)`)}
      ${soft([[x - 60, 40, 30], [x + d * 180, 40, 24], [x + d * 300, 100, 16], [x + 40, 20, 18]], '#9be86f', .9)}
      ${[[x + d * 30, 140], [x + d * 240, 60], [x - d * 60, 120]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="10" fill="#ff7aa2" ${ol(4)}/>`).join('')}`;
    };
    const mush = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 q-2 -26 2 -30 h20 q4 4 2 30z" fill="#fffaf0" ${ol(4)}/><path d="M-34 -24 Q0 -70 34 -24 Q0 -16 -34 -24Z" fill="${c}" ${ol(4)}/><circle cx="-12" cy="-38" r="6" fill="#fff"/><circle cx="10" cy="-44" r="5" fill="#fff"/><circle cx="20" cy="-30" r="4" fill="#fff"/></g>`;
    return wrap(sky(p, '#8fdcff', '#b5ebff', '#e6fbe0') + lg(p + 'tr', [[0, '#a8703f'], [1, '#8a5530']], 1, 0) + lg(p + 'lf', [[0, '#6fd35a'], [1, '#3fa84a']]) + lg(p + 'g', [[0, '#86dd5e'], [1, '#55b83a']]) + lg(p + 'ray', [[0, '#fff', .55], [1, '#fff', 0]]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>
      ${fcloud(560, 130, .8, '#fff', .7)}${fcloud(780, 210, .6, '#fff', .6)}
      ${far}
      <path d="${hill([[0,560],[320,530],[640,550],[960,525],[1280,555]])}" fill="#9fdc80"/>
      <path d="M470 0 L560 0 L700 620 L520 620Z M640 0 L700 0 L880 620 L770 620Z" fill="url(#${p}ray)" opacity=".5"/>
      <path d="${hill([[-10,640],[370,615],[640,628],[930,611],[1290,630]])}" fill="url(#${p}g)" ${ol(5)}/>
      <path d="M520 810 C560 720 600 660 640 628 C680 660 720 720 780 810Z" fill="#c9e9a0" opacity=".7"/>
      ${big(90, 1)}${big(1190, -1)}
      ${hangCard(250, 234, 104, 82, -4, 44)}${hangCard(392, 216, 90, 72, 5, 66)}
      ${hangCard(1030, 234, 104, 82, 4, 48)}${hangCard(888, 216, 90, 72, -6, 70)}
      ${bush(280, 690, .75)}${bush(1010, 700, .8, '#4fb84a')}
      ${mush(190, 760, 1.1, '#ff7aa2')}${mush(380, 735, .8, '#ff9f43')}${mush(1100, 765, 1.15, '#b48cff')}${mush(900, 745, .8, '#ff7aa2')}
      ${flower(470, 715, '#ffd23f', .8)}${flower(820, 712, '#fff', .8)}${flower(560, 755, '#ff7aa2', .9)}${flower(740, 758, '#7fd3ff', .9)}
      ${tuft(330, 780)}${tuft(650, 795, 1.1)}${tuft(960, 790)}
      ${butterfly(620, 330, '#ffd23f', .7)}`);
  }

  // ---------- CAVE: Hang Khủng Long
  function cave(p) {
    const chalk = '#c9784a';
    const bronto = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})" fill="none" stroke="${chalk}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".75"><path d="M-60 10 Q-40 -30 0 -28 Q30 -28 40 -10 Q50 -60 60 -80 Q70 -92 82 -84 Q86 -76 74 -72 Q64 -40 62 0 Q60 20 40 22 L-40 22 Q-70 30 -100 20 Q-75 16 -60 10Z"/><path d="M-30 22 v22 M-10 22 v22 M25 22 v22 M45 20 v22"/><circle cx="76" cy="-80" r="1.5" fill="${chalk}"/></g>`;
    const rex = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${chalk}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".75"><path d="M-70 10 Q-30 0 -10 -20 Q0 -50 20 -56 L50 -56 Q58 -46 50 -38 L30 -36 Q30 -10 10 10 Q0 30 -20 26 Q-40 22 -70 10Z"/><path d="M-10 24 l-6 26 h12 M10 14 l6 34 h12 M22 -20 l14 6"/><circle cx="34" cy="-48" r="2" fill="${chalk}"/></g>`;
    const hand = (x, y, s, c = '#e0904f') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity=".5"><ellipse cx="0" cy="8" rx="16" ry="18"/><rect x="-16" y="-26" width="7" height="24" rx="3.5"/><rect x="-7" y="-32" width="7" height="30" rx="3.5"/><rect x="2" y="-30" width="7" height="28" rx="3.5"/><rect x="11" y="-22" width="7" height="22" rx="3.5"/><rect x="14" y="2" width="16" height="7" rx="3.5" transform="rotate(-30 14 2)"/></g>`;
    const egg = (x, y, s, c, sp) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -44 C26 -44 34 -6 30 10 C26 28 -26 28 -30 10 C-34 -6 -26 -44 0 -44Z" fill="${c}" ${ol(5)}/><circle cx="-10" cy="-18" r="6" fill="${sp}"/><circle cx="12" cy="-4" r="8" fill="${sp}"/><circle cx="-8" cy="10" r="5" fill="${sp}"/><ellipse cx="-12" cy="-30" rx="5" ry="8" fill="#fff" opacity=".7"/></g>`;
    const nest = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${egg(-38, -4, .9, '#fffaf0', '#7ed957')}${egg(36, -2, .85, '#ffe08a', '#ff9f43')}${egg(0, -16, 1.05, '#c9f0ff', '#7fb8ff')}<path d="M-90 0 Q-80 40 0 44 Q80 40 90 0 Q50 18 0 18 Q-50 18 -90 0Z" fill="#c9924f" ${ol(5)}/><path d="M-80 10 q40 14 80 12 M-60 26 q60 10 120 -4 M10 22 q30 -4 70 -14" stroke="#9a6a32" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    const torch = (x, y) => `<circle cx="${x}" cy="${y - 50}" r="110" fill="url(#${p}glow)"/><path d="M${x - 10} ${y} l4 60 h12 l4 -60z" fill="#8a5530" ${ol(4)}/><rect x="${x - 18}" y="${y - 12}" width="36" height="18" rx="6" fill="#6b4a5e" ${ol(4)}/><path d="M${x} ${y - 70} C${x + 26} ${y - 40} ${x + 24} ${y - 14} ${x} ${y - 12} C${x - 24} ${y - 14} ${x - 26} ${y - 40} ${x} ${y - 70}Z" fill="#ff9f43" ${ol(4)}/><path d="M${x} ${y - 46} C${x + 12} ${y - 32} ${x + 10} ${y - 18} ${x} ${y - 18} C${x - 10} ${y - 18} ${x - 12} ${y - 32} ${x} ${y - 46}Z" fill="#ffd23f"/>`;
    const crystal = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0 L-30 -40 L-18 -58 L-8 -36 L-10 0Z" fill="${c}" ${ol(4)}/><path d="M-8 0 L-4 -70 L8 -92 L20 -68 L18 0Z" fill="${c}" ${ol(4)}/><path d="M18 0 L24 -34 L36 -46 L40 -24 L36 0Z" fill="${c}" ${ol(4)}/><path d="M2 -66 L4 -10" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/></g>`;
    let stal = '';
    [[150, 90, 28, 70], [250, 70, 22, 90], [360, 56, 18, 60], [470, 44, 16, 46], [820, 44, 16, 50], [930, 56, 20, 70], [1040, 70, 24, 90], [1140, 92, 26, 60]].forEach(([x, y, w, h]) => { stal += `<path d="M${x - w} ${y - 10} Q${x - w / 3} ${y + h * .5} ${x} ${y + h} Q${x + w / 3} ${y + h * .5} ${x + w} ${y - 10}Z" fill="url(#${p}rk)" ${ol(5)}/>`; });
    return wrap(rg(p + 'bgl', [[0, '#ffe7b8'], [.55, '#f0b886'], [1, '#a8677a']], .5, .5, .65) + lg(p + 'rk', [[0, '#7a5a8a'], [1, '#56406a']]) + lg(p + 'fl', [[0, '#d9a066'], [1, '#b47a48']]) + rg(p + 'glow', [[0, '#ffd27a', .55], [1, '#ffd27a', 0]]),
      `<rect width="1280" height="800" fill="url(#${p}bgl)"/>
      ${bronto(260, 290, 1.1)}${rex(1020, 300, 1.15)}${hand(420, 250, .9)}${hand(890, 230, .8, '#d97a5a')}${hand(170, 420, .7, '#d97a5a')}${bronto(1110, 450, .6, 0)}
      <path d="M520 210 q20 -24 40 0 q20 24 40 0 M680 210 q20 -24 40 0 q20 24 40 0" stroke="${chalk}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/>
      <path d="M0 0 H1280 V800 H1200 C1230 640 1240 420 1170 250 C1080 100 880 60 640 60 C400 60 200 100 110 250 C40 420 50 640 80 800 H0Z" fill="url(#${p}rk)" ${ol(6)}/>
      ${[[40, 260], [20, 520], [1240, 300], [1250, 560], [260, 24], [1000, 20], [600, 18]].map(([x, y], i) => `<path d="M${x - 18} ${y} q18 -14 36 0" fill="none" stroke="#8f73a3" stroke-width="6" stroke-linecap="round"/><path d="M${x - 6} ${y + 16} q10 -8 20 0" fill="none" stroke="#45325a" stroke-width="5" stroke-linecap="round" opacity=".6"/>`).join('')}
      ${stal}
      <path d="M40 800 C120 700 300 680 640 690 C980 680 1160 700 1240 800Z" fill="url(#${p}fl)" ${ol(6)}/>
      <ellipse cx="640" cy="740" rx="200" ry="22" fill="#e6b47a" opacity=".6"/>
      ${torch(150, 360)}${torch(1130, 360)}
      ${nest(250, 740, 1)}${nest(1030, 745, .9)}
      ${crystal(90, 790, .9, '#ff9fd0')}${crystal(1200, 790, 1, '#b48cff')}${crystal(470, 760, .5, '#7fd3ff')}
      <ellipse cx="800" cy="760" rx="34" ry="18" fill="#a07a90" ${ol(4)}/><ellipse cx="840" cy="772" rx="22" ry="12" fill="#b48aa0" ${ol(4)}/>`);
  }

  // ---------- VILLAGE: Làng Ghép Chữ
  const house = (x, y, w, h, wall, roof, door = '#ff7aa2', s = 1) => {
    const rh = h * .55;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="${w * .55}" y="${-h - rh * .8}" width="${w * .14}" height="${rh * .6}" rx="4" fill="#c97a5a" ${ol(5)}/>
      <rect x="0" y="${-h}" width="${w}" height="${h}" rx="10" fill="${wall}" ${ol(6)}/>
      <rect x="0" y="${-h * .18}" width="${w}" height="${h * .18}" rx="6" fill="#000" opacity=".08"/>
      <path d="M${-w * .12} ${-h + 6} L${w / 2} ${-h - rh} L${w * 1.12} ${-h + 6} Q${w / 2} ${-h - 6} ${-w * .12} ${-h + 6}Z" fill="${roof}" ${ol(6)}/>
      <path d="M${w * .12} ${-h - rh * .22} L${w / 2} ${-h - rh * .82}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>
      <path d="M${w * .38} 0 V${-h * .42} Q${w / 2} ${-h * .56} ${w * .62} ${-h * .42} V0Z" fill="${door}" ${ol(5)}/><circle cx="${w * .57}" cy="${-h * .2}" r="4" fill="${O}"/>
      <rect x="${w * .08}" y="${-h * .58}" width="${w * .22}" height="${w * .2}" rx="8" fill="#bfe9ff" ${ol(5)}/><path d="M${w * .19} ${-h * .58} v${w * .2} M${w * .08} ${-h * .58 + w * .1} h${w * .22}" stroke="${O}" stroke-width="4"/>
      <rect x="${w * .7}" y="${-h * .58}" width="${w * .22}" height="${w * .2}" rx="8" fill="#bfe9ff" ${ol(5)}/><path d="M${w * .81} ${-h * .58} v${w * .2} M${w * .7} ${-h * .58 + w * .1} h${w * .22}" stroke="${O}" stroke-width="4"/>
      <path d="M${w * .3} ${-h * .82} v-10 M${w * .7} ${-h * .82} v-10" stroke="#7a5230" stroke-width="5"/>
      <rect x="${w * .18}" y="${-h * .98}" width="${w * .64}" height="${h * .2}" rx="10" fill="#fff3d6" ${ol(5)}/><rect x="${w * .23}" y="${-h * .94}" width="${w * .54}" height="${h * .12}" rx="6" fill="none" stroke="#f0d9a8" stroke-width="3"/>
      <ellipse cx="${w * .19}" cy="${-h * .36}" rx="${w * .13}" ry="7" fill="#7ed957" ${ol(4)}/>${[.1, .19, .28].map((k, i) => `<circle cx="${w * k}" cy="${-h * .38 - 2}" r="6" fill="${['#ff7aa2', '#ffd23f', '#fff'][i]}" ${ol(3)}/>`).join('')}
    </g>`;
  };
  function village(p) {
    let bunt = '', fence = '';
    const bc = ['#ff7aa2', '#ffd23f', '#7fd3ff', '#7ed957', '#b48cff', '#ff9f43'];
    for (let i = 0; i < 9; i++) { const t = i / 8, x = 300 + t * 680, y = 60 + Math.sin(t * Math.PI) * 50; bunt += `<path d="M${x - 22} ${y - 4} L${x + 22} ${y + 2} L${x} ${y + 40}Z" fill="${bc[i % 6]}" ${ol(4)} opacity=".95"/>`; }
    for (let i = 0; i < 4; i++) { fence += `<rect x="${390 + i * 34}" y="${672 + i * 3}" width="22" height="58" rx="10" fill="#fffaf0" ${ol(4)}/>`; fence += `<rect x="${790 + i * 34}" y="${684 - i * 3}" width="22" height="58" rx="10" fill="#fffaf0" ${ol(4)}/>`; }
    return wrap(sky(p) + lg(p + 'g', [[0, '#86dd5e'], [1, '#55b83a']]) + lg(p + 'rd', [[0, '#f6dcae'], [1, '#e9c48a']]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>
      ${cloud(250, 150, .75)}${cloud(1040, 140, .9)}${fcloud(640, 230, .7, '#fff', .55)}
      <path d="${hill([[0,520],[310,475],[640,500],[970,470],[1280,510]])}" fill="#bdeba6"/>
      <g opacity=".6">${[[520, 540, 56, '#ffe3ec', '#ffa9c4'], [600, 548, 46, '#fff4cc', '#ffbf8a'], [700, 536, 60, '#e2f2ff', '#b9a7ff']].map(([x, y, w, c, rf]) => `<rect x="${x}" y="${y - w * .7}" width="${w}" height="${w * .7}" rx="5" fill="${c}"/><path d="M${x - 6} ${y - w * .7 + 2} L${x + w / 2} ${y - w * 1.25} L${x + w + 6} ${y - w * .7 + 2}Z" fill="${rf}"/><rect x="${x + w * .38}" y="${y - w * .34}" width="${w * .24}" height="${w * .34}" rx="4" fill="${rf}"/>`).join('')}</g>
      <path d="${hill([[-10,590],[370,565],[640,576],[930,563],[1290,585]])}" fill="url(#${p}g)" ${ol(5)}/>
      <path d="M470 810 C540 700 600 620 640 578 C680 620 740 700 810 810Z" fill="url(#${p}rd)" ${ol(5)}/>
      ${[[640, 620, 14], [620, 668, 18], [662, 700, 18], [612, 750, 22], [680, 785, 22]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r * .6}" fill="#e2b679" opacity=".7"/>`).join('')}
      ${bunt}<path d="M278 50 Q640 170 1002 50" fill="none" stroke="${O}" stroke-width="4" opacity="0"/>
      <path d="M300 56 C450 120 830 120 980 56" fill="none" stroke="${O}" stroke-width="4"/>
      ${house(150, 690, 120, 120, '#ffe08a', '#ff7aa2', '#7fd3ff', 1)}${house(-40, 770, 190, 220, '#fff3d6', '#ff7aa2', '#7ed957', 1)}
      ${house(1000, 690, 120, 120, '#c9e9ff', '#b48cff', '#ffd23f', 1)}${house(1120, 775, 190, 220, '#ffd9e6', '#ff9f43', '#7fd3ff', 1)}
      ${tree(310, 640, .55)}${tree(965, 636, .55, '#43a845')}
      ${fence}
      ${flower(360, 770, '#ff7aa2', .8)}${flower(910, 770, '#ffd23f', .8)}${flower(440, 772, '#b48cff', .7)}${flower(850, 776, '#fff', .7)}
      ${tuft(300, 795)}${tuft(980, 795)}`);
  }

  // ---------- MOUNTAIN: Núi Que Tính
  const stick = (x, y, h, c, rot = 0, w = 30) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 20}" rx="${w / 2}" fill="${c}" ${ol(5)}/><rect x="${-w / 2 + 6}" y="${-h + 10}" width="7" height="${h * .55}" rx="3.5" fill="#fff" opacity=".45"/></g>`;
  function mountain(p) {
    const sc = ['#ff7aa2', '#ffd23f', '#7fd3ff', '#7ed957', '#b48cff', '#ff9f43'];
    let left = '', right = '', far = '';
    for (let i = 0; i < 6; i++) left += stick(40 + i * 44, 690 - i * 14, 150 - i * 10, sc[i], -3 + (i % 2) * 5);
    for (let i = 0; i < 6; i++) right += stick(1240 - i * 44, 690 - i * 14, 150 - i * 10, sc[(i + 3) % 6], 3 - (i % 2) * 5);
    for (let i = 0; i < 14; i++) far += `<rect x="${380 + i * 38}" y="${508 - Math.sin(i / 13 * Math.PI) * 26}" width="12" height="44" rx="6" fill="${sc[i % 6]}" opacity=".55"/>`;
    return wrap(sky(p) + lg(p + 'mt', [[0, '#c7c2f2'], [1, '#a9b8ee']]) + lg(p + 'h1', [[0, '#a9e98f'], [1, '#8fdc74']]) + lg(p + 'g', [[0, '#86dd5e'], [1, '#55b83a']]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>${sun(1120, 120, 52)}
      ${cloud(240, 120, .8)}${fcloud(760, 110, .7, '#fff', .6)}
      <path d="M120 520 L380 220 Q400 200 420 220 L600 430 L760 250 Q780 230 800 250 L1100 560Z" fill="url(#${p}mt)" opacity=".85"/>
      <path d="M330 278 L380 220 Q400 200 420 220 L470 278 Q445 296 420 276 Q400 298 380 276 Q355 296 330 278Z M715 302 L760 250 Q780 230 800 250 L845 302 Q822 320 800 300 Q780 322 760 300 Q738 320 715 302Z" fill="#fff" opacity=".9"/>
      <path d="${hill([[-10,540],[310,480],[640,520],[970,475],[1290,520]])}" fill="url(#${p}h1)" ${ol(4)} stroke-opacity=".3"/>
      ${far}
      <path d="${hill([[-10,610],[280,570],[640,600],[1000,570],[1290,600]])}" fill="#8fdc6c" ${ol(5)}/>
      <path d="${hill([[-10,700],[310,670],[640,700],[970,670],[1290,690]])}" fill="url(#${p}g)" ${ol(5)}/>
      <path d="M560 810 C600 760 620 730 640 700 C660 730 680 760 720 810Z" fill="#e9d29a" opacity=".8"/>
      <path d="M20 600 C120 586 200 572 270 556" fill="none" stroke="#a0673f" stroke-width="6" stroke-linecap="round"/>
      <path d="M1260 600 C1160 586 1080 572 1010 556" fill="none" stroke="#a0673f" stroke-width="6" stroke-linecap="round"/>
      ${left}${right}
      ${stick(420, 760, 70, '#ff7aa2', -50, 22)}${stick(440, 768, 70, '#7fd3ff', -40, 22)}${stick(860, 768, 70, '#ffd23f', 45, 22)}
      ${flower(500, 770, '#fff', .7)}${flower(780, 774, '#ff7aa2', .7)}${flower(350, 785, '#ffd23f', .6)}${tuft(940, 790)}${tuft(300, 795)}
      ${butterfly(980, 470, '#b48cff', .7)}`);
  }

  // ---------- ISLAND: Đảo Nghe Hết Câu
  function island(p) {
    const r = rnd(5);
    let sp = '';
    for (let i = 0; i < 18; i++) sp += sparkle(r() * 1280, r() * 420, .5 + r() * .7, '#fff');
    const bell = (x, y, c, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 Q4 40 0 80" stroke="#3f8f2a" stroke-width="6" fill="none"/><path d="M-26 -30 Q-16 -10 -12 0 Q0 8 12 0 Q16 -10 26 -30 Q0 -22 -26 -30Z" fill="${c}" ${ol(4)}/><circle cy="4" r="5" fill="#ffd23f" ${ol(3)}/></g>`;
    const floaty = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".85">${soft([[-50, 22, 28], [0, 30, 34], [50, 22, 28]], '#fff')}<path d="M-80 0 Q0 -24 80 0 Q60 28 0 30 Q-60 28 -80 0Z" fill="#8fe06a" ${ol(5)}/>${tree(10, 0, .28)}</g>`;
    return wrap(lg(p + 'sky', [[0, '#6fcbff'], [.55, '#bfe6ff'], [1, '#ffd6ea']]) + lg(p + 'rk', [[0, '#c9bdf0'], [1, '#9f8fd6']], 1, 1) + lg(p + 'g', [[0, '#8fe06a'], [1, '#5fbf45']]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>${sp}
      ${floaty(560, 150, .9)}${floaty(1120, 120, .7)}
      ${fcloud(330, 330, .8, '#fff', .55)}${fcloud(900, 300, .9, '#fff', .5)}
      ${soft([[0, 760, 120], [140, 800, 110], [330, 810, 100], [520, 820, 90], [760, 820, 90], [960, 810, 100], [1140, 800, 110], [1280, 760, 120]], '#fff', .95)}
      <path d="M-10 650 C200 610 420 620 640 630 C860 620 1080 606 1290 640 L1290 700 C1100 730 900 720 640 726 C400 732 180 724 -10 700Z" fill="url(#${p}g)" ${ol(6)}/>
      ${blob([[40, 770, 90], [190, 800, 95], [350, 810, 90], [510, 815, 95], [670, 815, 95], [830, 815, 95], [990, 810, 92], [1140, 800, 95], [1270, 770, 95]], '#fff', 6)}
      ${soft([[120, 760, 40], [430, 790, 36], [750, 790, 40], [1060, 780, 38]], '#eaf6ff', .9)}
      <path d="M90 640 C40 520 70 330 200 300 C330 270 380 380 350 470 C330 530 280 540 280 600 C280 630 250 650 210 648 Z" fill="url(#${p}rk)" ${ol(7)}/>
      <path d="M150 560 C120 470 150 380 220 370 C290 362 310 430 290 470 C276 500 250 500 248 530" fill="none" stroke="#7f6cbd" stroke-width="20" stroke-linecap="round"/>
      <path d="M200 470 C200 430 240 420 258 448" fill="none" stroke="#7f6cbd" stroke-width="14" stroke-linecap="round"/>
      <ellipse cx="160" cy="350" rx="24" ry="12" fill="#fff" opacity=".45" transform="rotate(-30 160 350)"/>
      <ellipse cx="130" cy="600" rx="7" ry="10" fill="${O}"/><ellipse cx="170" cy="606" rx="7" ry="10" fill="${O}"/><path d="M136 622 q16 12 30 0" fill="none" ${ol(4)}/><circle cx="114" cy="618" r="8" fill="#ff7aa2" opacity=".6"/><circle cx="190" cy="624" r="8" fill="#ff7aa2" opacity=".6"/>
      ${note(400, 300, '#ff7aa2', 1, false, -10)}${note(440, 170, '#ffd23f', .8, true, 8)}${note(860, 210, '#7fd3ff', .9, false, 12)}${note(1010, 400, '#b48cff', 1, true, -8)}${note(1180, 300, '#ff9f43', .9, false, 6)}${note(330, 470, '#7ed957', .7, false, 10)}
      ${bell(1060, 600, '#ff7aa2', -8)}${bell(1120, 590, '#b48cff', 6)}${bell(1180, 602, '#ffd23f', -4)}
      ${bush(980, 632, .5, '#5fbf45')}${flower(420, 612, '#fff', .7)}${flower(820, 610, '#ff7aa2', .7)}${flower(560, 618, '#ffd23f', .6)}`);
  }

  // ---------- CASTLE: Lâu Đài Trên Mây
  function castle(p) {
    const r = rnd(3);
    let sp = '';
    for (let i = 0; i < 22; i++) sp += sparkle(r() * 1280, r() * 500, .4 + r() * .7, i % 3 ? '#fff' : '#fff3a0');
    const rb = ['#ff7aa2', '#ff9f43', '#ffd23f', '#7ed957', '#7fd3ff', '#b48cff'];
    let rain = '';
    rb.forEach((c, i) => { const R = 560 - i * 28; rain += `<path d="M${640 - R} 640 A${R} ${R} 0 0 1 ${640 + R} 640" fill="none" stroke="${c}" stroke-width="28" opacity=".55"/>`; });
    const tower = (x, y, w, h, roof) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="8" fill="url(#${p}wl)" ${ol(6)}/>
      <path d="M${x - w / 2 - 14} ${y - h + 4} L${x} ${y - h - w * 1.3} L${x + w / 2 + 14} ${y - h + 4}Z" fill="${roof}" ${ol(6)}/>
      <path d="M${x} ${y - h - w * 1.3} v-34" ${ol(4)}/><path d="M${x + 2} ${y - h - w * 1.3 - 34} l30 9 l-30 9z" fill="#ffd23f" ${ol(4)}/>
      <path d="M${x - 10} ${y - h * .55} v-18 a10 10 0 0 1 20 0 v18z" fill="#7d6bd0" ${ol(4)}/>`;
    return wrap(lg(p + 'sky', [[0, '#a99bff'], [.5, '#d7b8ff'], [1, '#ffd1e2']]) + lg(p + 'wl', [[0, '#fff3fb'], [1, '#f2d6ff']], 1, 0) + lg(p + 'wl2', [[0, '#fde6f5'], [1, '#e4ccff']]),
      `<rect width="1280" height="800" fill="url(#${p}sky)"/>${sp}${rain}
      ${fcloud(160, 200, .9, '#fff', .6)}${fcloud(1130, 230, 1, '#fff', .6)}
      ${tower(500, 500, 70, 230, '#ff7aa2')}${tower(780, 500, 70, 230, '#ff7aa2')}
      <rect x="520" y="300" width="240" height="210" rx="8" fill="url(#${p}wl2)" ${ol(6)}/>
      <path d="M520 306 v-22 h30 v14 h30 v-14 h30 v14 h30 v-14 h30 v14 h30 v-14 h30 v14 h30 v-14 h0 v22" fill="#f6dcff" ${ol(5)}/>
      ${tower(640, 330, 90, 150, '#b48cff')}
      <path d="M600 510 V440 a40 40 0 0 1 80 0 V510Z" fill="#ffd23f" ${ol(6)}/><path d="M640 404 V510" stroke="${O}" stroke-width="4"/><circle cx="628" cy="470" r="5" fill="${O}"/><circle cx="652" cy="470" r="5" fill="${O}"/>
      <path d="M612 360 a12 12 0 0 1 24 0 v22 h-24z M644 360 a12 12 0 0 1 24 0 v22 h-24z" fill="#7d6bd0" ${ol(4)}/>
      ${[[560, 340], [720, 340], [500, 400], [780, 400]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ff7aa2" ${ol(3)}/>`).join('')}
      ${soft([[0, 640, 120], [200, 610, 100], [360, 560, 90], [920, 560, 90], [1080, 610, 100], [1280, 640, 120]], '#fff', .5)}
      ${blob([[440, 560, 56], [510, 540, 58], [580, 548, 54], [640, 536, 58], [700, 548, 54], [770, 540, 58], [840, 560, 56], [380, 620, 62], [900, 620, 62], [640, 640, 110], [20, 700, 80], [150, 690, 82], [280, 680, 80], [1000, 680, 80], [1130, 690, 82], [1260, 700, 80], [480, 620, 60], [800, 620, 60], [560, 596, 56], [720, 596, 56], [400, 680, 84], [880, 680, 84], [520, 800, 110], [760, 800, 110], [260, 760, 100], [520, 700, 100], [760, 700, 100], [1020, 760, 100], [130, 780, 100], [1150, 780, 100], [0, 820, 110], [200, 820, 110], [400, 820, 110], [640, 830, 110], [880, 820, 110], [1080, 820, 110], [1280, 820, 110]], '#fff', 6)}
      ${soft([[150, 720, 36], [480, 580, 22], [800, 580, 22], [1130, 720, 36], [640, 700, 50]], '#f1e8ff', .9)}
      ${cloud(140, 380, .7)}${cloud(1150, 400, .65)}`);
  }

  // ---------- MAP: bản đồ thế giới
  const SPOTS = [{ x: 175, y: 560 }, { x: 420, y: 650 }, { x: 600, y: 420 }, { x: 840, y: 630 }, { x: 1010, y: 420 }, { x: 1150, y: 195 }];
  function map(p) {
    const pts = [[-30, 760], [60, 690], ...SPOTS.map(s => [s.x, s.y])];
    pts.splice(4, 0, [520, 560]); // giữa hang -> làng
    pts.splice(6, 0, [720, 560]);
    pts.splice(8, 0, [940, 540]);
    pts.splice(10, 0, [1090, 300]);
    const d = smooth(pts);
    const pine = (x, y, s, c = '#3fa84a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-14" width="14" height="22" rx="4" fill="#a0673f" ${ol(4)}/><path d="M0 -90 L34 -14 Q0 -4 -34 -14Z" fill="${c}" ${ol(5)}/><path d="M0 -90 L-10 -40" stroke="#8fe06a" stroke-width="6" stroke-linecap="round"/></g>`;
    const roundT = (x, y, s, c = '#4fb84a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-20" width="14" height="28" rx="4" fill="#a0673f" ${ol(4)}/>${blob([[-16, -40, 22], [16, -40, 22], [0, -58, 26]], c, 5)}<circle cx="-8" cy="-66" r="7" fill="#8fe06a"/></g>`;
    const mini = (x, y, w, c, rf) => `<g transform="translate(${x} ${y})"><rect x="0" y="-${w * .8}" width="${w}" height="${w * .8}" rx="6" fill="${c}" ${ol(5)}/><path d="M-8 -${w * .8 - 4} L${w / 2} -${w * 1.5} L${w + 8} -${w * .8 - 4}Z" fill="${rf}" ${ol(5)}/><rect x="${w * .36}" y="-${w * .4}" width="${w * .28}" height="${w * .4}" rx="5" fill="${O}" opacity=".7"/><rect x="${w * .1}" y="-${w * .7}" width="${w * .8}" height="${w * .18}" rx="5" fill="#fff3d6" ${ol(3)}/></g>`;
    const sc = ['#ff7aa2', '#ffd23f', '#7fd3ff', '#7ed957', '#b48cff'];
    const clear = SPOTS.map(s => `<ellipse cx="${s.x}" cy="${s.y + 6}" rx="78" ry="74" fill="#e9f7c8" opacity=".85"/><ellipse cx="${s.x}" cy="${s.y + 6}" rx="78" ry="74" fill="none" stroke="#5fb046" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" opacity=".7"/>`).join('');
    return wrap(lg(p + 'gr', [[0, '#9be38a'], [1, '#7ed957']]) + lg(p + 'sea', [[0, '#7fd3ff'], [1, '#5ec4ff']]) + lg(p + 'mt', [[0, '#c7c2f2'], [1, '#a9b8ee']]) + rg(p + 'vg', [[.6, '#000', 0], [1, '#2b2140', .18]], .5, .5, .75),
      `<rect width="1280" height="800" fill="url(#${p}gr)"/>
      <path d="M0 0 H1280 V260 C1180 280 1080 230 980 250 C880 270 820 200 740 210 C620 230 560 160 440 180 C320 200 260 130 140 160 C80 175 30 190 0 200Z" fill="url(#${p}sea)" opacity=".9"/>
      <path d="M0 200 C30 190 80 175 140 160 C260 130 320 200 440 180 C560 160 620 230 740 210 C820 200 880 270 980 250 C1080 230 1180 280 1280 260" fill="none" stroke="#fffaf0" stroke-width="16" stroke-linecap="round" opacity=".7"/>
      <path d="M0 200 C30 190 80 175 140 160 C260 130 320 200 440 180 C560 160 620 230 740 210 C820 200 880 270 980 250 C1080 230 1180 280 1280 260" fill="none" ${ol(5)}/>
      ${[[120, 90], [380, 120], [620, 70], [820, 140]].map(([x, y]) => `<path d="M${x} ${y} q14 -12 28 0 q14 12 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`).join('')}
      ${[[90, 330], [330, 300], [500, 300], [760, 330], [1230, 560], [700, 760], [100, 470]].map(([x, y], i) => tuft(x, y, .8, i % 2 ? '#5fbf45' : '#6fcf4b')).join('')}
      <path d="${d}" fill="none" stroke="#c99a5a" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#f6dcae" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 26"/>
      ${clear}
      <!-- rừng -->
      ${pine(70, 470, .9)}${roundT(260, 455, 1)}${pine(320, 470, .75, '#4fb84a')}${roundT(40, 650, .8, '#43a845')}${pine(300, 560, .6)}
      <rect x="230" y="436" width="34" height="28" rx="6" fill="#f2c88a" ${ol(4)} transform="rotate(8 247 450)"/>
      <!-- hang khủng long -->
      <g transform="translate(570 730)"><path d="M-80 30 C-80 -50 -30 -80 10 -80 C60 -80 90 -40 90 30Z" fill="#9f86b8" ${ol(6)}/><path d="M-30 30 C-30 -16 -10 -34 8 -34 C30 -34 44 -14 44 30Z" fill="#4a3460" ${ol(5)}/><ellipse cx="8" cy="20" rx="12" ry="16" fill="#fffaf0" ${ol(4)}/><circle cx="4" cy="16" r="3" fill="#7ed957"/><path d="M-60 -20 q10 -6 18 0 M50 -40 q10 -4 16 4" stroke="#7a6494" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <!-- làng -->
      ${mini(640, 330, 52, '#ffe08a', '#ff7aa2')}${mini(710, 350, 44, '#c9e9ff', '#b48cff')}${mini(500, 320, 40, '#ffd9e6', '#ff9f43')}
      <!-- núi que tính -->
      <path d="M900 760 L990 640 Q1000 628 1010 640 L1080 730 L1130 670 Q1140 660 1150 670 L1230 770Z" fill="url(#${p}mt)" ${ol(6)}/>
      <path d="M970 666 L990 640 Q1000 628 1010 640 L1030 666 Q1020 676 1010 666 Q1000 678 990 666 Q980 676 970 666Z" fill="#fff"/>
      ${sc.map((c, i) => `<rect x="${960 + i * 26}" y="${720 - (i % 2) * 8}" width="16" height="60" rx="8" fill="${c}" ${ol(4)}/>`).join('')}
      <!-- đảo nghe -->
      <g transform="translate(1160 560)">${soft([[-50, 34, 28], [0, 44, 34], [50, 34, 28]], '#fff', .95)}<path d="M-90 10 Q0 -18 90 10 Q60 40 0 42 Q-60 40 -90 10Z" fill="#8fe06a" ${ol(5)}/><path d="M-50 4 C-60 -40 -40 -84 -6 -84 C26 -84 34 -50 20 -30 C10 -16 -4 -14 -4 4Z" fill="#b8a9ea" ${ol(5)}/><path d="M-30 -14 C-38 -40 -26 -64 -8 -64 C10 -64 14 -44 4 -36" fill="none" stroke="#7f6cbd" stroke-width="8" stroke-linecap="round"/><circle cx="-38" cy="-6" r="3.5" fill="${O}"/><circle cx="-22" cy="-4" r="3.5" fill="${O}"/></g>
      ${note(1230, 470, '#ff7aa2', .55)}${note(1090, 480, '#ffd23f', .5, true)}
      <!-- lâu đài -->
      <path d="M770 380 C900 380 940 470 1000 470" fill="none" stroke="#fff" stroke-width="0"/>
      ${soft([[950, 240, 46], [1010, 252, 50], [1070, 244, 44]], '#fff', .95)}
      <g transform="translate(1010 236) scale(.5)"><rect x="-70" y="-130" width="140" height="130" rx="8" fill="#f6dcff" ${ol(9)}/><path d="M-70 -126 v-24 h28 v14 h28 v-14 h28 v14 h28 v-14 h28 v24" fill="#f6dcff" ${ol(8)}/>${[-95, 95].map(x => `<rect x="${x - 26}" y="-180" width="52" height="180" rx="6" fill="#fff3fb" ${ol(9)}/><path d="M${x - 40} -176 L${x} -250 L${x + 40} -176Z" fill="#ff7aa2" ${ol(9)}/><path d="M${x} -250 v-30" ${ol(6)}/><path d="M${x + 2} -280 l26 8 l-26 8z" fill="#ffd23f" ${ol(5)}/>`).join('')}<path d="M-26 0 v-56 a26 26 0 0 1 52 0 v56z" fill="#ffd23f" ${ol(8)}/><path d="M-90 -110 a10 10 0 0 1 20 0 v18 h-20z M70 -110 a10 10 0 0 1 20 0 v18 h-20z" fill="#7d6bd0" ${ol(5)}/></g>
      ${[[0, '#ff7aa2'], [1, '#ffd23f'], [2, '#7fd3ff'], [3, '#b48cff']].map(([i, c]) => `<path d="M${1040 + i * 12} 300 A${130 - i * 12} ${130 - i * 12} 0 0 1 ${1300 - i * 12} 300" fill="none" stroke="${c}" stroke-width="12" opacity=".75"/>`).join('')}
      ${blob([[1110, 290, 36], [1160, 300, 42], [1210, 290, 36], [1260, 300, 40]], '#fff', 5)}
      <!-- nhà xuất phát -->
      <g transform="translate(40 790)">${flower(20, -40, '#ff7aa2', .6)}${flower(80, -24, '#ffd23f', .55)}</g>
      ${flower(380, 300, '#ff7aa2', .55)}${flower(800, 300, '#fff', .55)}${flower(860, 440, '#ffd23f', .5)}${flower(700, 690, '#b48cff', .5)}${flower(140, 360, '#ffd23f', .5)}${butterfly(480, 470, '#ff7aa2', .6)}${butterfly(260, 680, '#ffd23f', .55)}
      <rect width="1280" height="800" fill="url(#${p}vg)"/>`);
  }

  const SCENES = { home, forest, cave, village, mountain, island, castle, map };
  function bg(name) { const f = SCENES[name] || home; return f('bg' + (++UID) + '_'); }
  window.ART = Object.assign(window.ART || {}, { bg, MAP_SPOTS: SPOTS });
})();


// ===== Bum Giải Cứu Em — nhân vật (SVG chibi tự vẽ, không chứa ảnh) =====
// window.ART: hero, sibling, dino, villain, key, star, stick, icon, OPTIONS, DEFAULT_LOOK, gallery
(function () {
  const O = '#2b2140';
  let _u = 0;
  const U = p => 'a' + (p || '') + (++_u) + Math.random().toString(36).slice(2, 6);
  const P = (d, fill, w = 4, ex = '') => `<path d="${d}" fill="${fill}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
  const F = (d, fill, ex = '') => `<path d="${d}" fill="${fill}" ${ex}/>`;
  const S = (d, col = O, w = 4, ex = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const E = (cx, cy, rx, ry, fill, w = 4, ex = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${w ? ` stroke="${O}" stroke-width="${w}"` : ''} ${ex}/>`;
  const C = (cx, cy, r, fill, w = 4, ex = '') => E(cx, cy, r, r, fill, w, ex);
  const limb = (d, col, w = 12) => S(d, O, w + 8) + S(d, col, w);
  const svgWrap = (vb, w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" overflow="visible">${body}</svg>`;
  function mix(hex, to, t) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t), g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t), bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }
  const dark = (h, t = 0.25) => mix(h, '#000000', t), light = (h, t = 0.3) => mix(h, '#ffffff', t);
  const star5 = (cx, cy, R, r = R * 0.45) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' '; } return d + 'Z'; };

  const OPTIONS = {
    outfits: [{ id: 'bum', name: 'Áo cua' }, { id: 'dino', name: 'Khủng long' }, { id: 'knight', name: 'Hiệp sĩ' }, { id: 'hero', name: 'Siêu nhân' }, { id: 'ninja', name: 'Ninja' }],
    skins: ['#f2c8a0', '#ffe0c7', '#d9a477', '#a8754f'],
    hairs: [{ id: 0, name: 'Tóc Bum' }, { id: 1, name: 'Dựng' }, { id: 2, name: 'Xoăn' }, { id: 3, name: 'Chải lệch' }],
    hairColors: ['#1e1a28', '#5a3a22', '#8b5a2b', '#d9a441'],
    shirts: ['#26335f', '#ff7aa2', '#3fa9f5', '#5cc54a', '#ffd23f', '#ff9f43'],
  };
  // màu chính khi chọn ô 0 (navy) cho từng trang phục
  const OUTFIT0 = { bum: '#26335f', dino: '#5cc54a', knight: '#e8473f', hero: '#3f7cff', ninja: '#26335f' };
  const DEFAULT_LOOK = { outfit: 'bum', skin: 0, hair: 0, hairColor: 0, shirt: 0, faceImg: null };

  // ---------------- HERO (Bum) ----------------
  const FACE = 'M 46 94 C 44 58 68 44 100 44 C 132 44 156 58 154 94 C 156 124 134 145 100 145 C 66 145 44 124 46 94 Z';

  function hairPath(style) {
    switch (style) {
      case 1: // dựng
        return { d: 'M 47 98 C 40 74 42 54 54 42 L 46 26 L 66 32 L 66 12 L 84 26 L 96 6 L 106 25 L 124 10 L 128 30 L 148 22 L 146 44 C 160 58 160 80 153 98 L 148 98 C 147 88 144 80 140 74 L 128 80 L 120 70 L 108 80 L 98 70 L 88 80 L 78 70 L 68 80 L 60 74 C 56 80 53 88 52 98 Z', lines: 'M 80 30 L 86 44 M 108 28 L 104 44 M 126 36 L 120 48' };
      case 2: // xoăn
        return { curly: true };
      case 3: // chải lệch
        return { d: 'M 46 100 C 38 66 52 30 98 24 C 140 20 162 50 155 100 L 149 100 C 148 86 146 74 138 64 C 124 74 96 80 70 78 C 62 82 56 88 52 100 Z', lines: 'M 70 40 C 92 32 120 34 140 50 M 64 56 C 90 50 116 52 132 62' };
      default: // tóc thật của Bum: mái bằng, hai bên cắt ngắn, đỉnh hơi dựng
        return {
          d: 'M 47 96 C 40 70 47 44 72 33 C 78 29 85 27 89 27 L 93 19 L 98 26 L 103 17 L 107 26 L 113 20 L 114 28 C 145 34 160 62 153 96 L 149 96 C 148 88 146 82 143 77 L 137 79 L 131 76 L 124 79 L 117 76 L 110 79 L 103 76 L 96 79 L 89 76 L 82 79 L 75 76 L 68 79 L 61 76 L 57 79 C 54 84 52 90 51 96 Z',
          lines: 'M 74 46 Q 80 52 82 60 M 100 34 Q 102 44 100 58 M 126 46 Q 120 52 118 60 M 88 38 Q 90 44 90 50 M 112 38 Q 112 44 110 50',
          sides: true,
        };
    }
  }
  function drawHair(style, col) {
    const hl = mix(col, '#9aa0c8', col === '#1e1a28' ? 0.35 : 0.25);
    const h = hairPath(style);
    if (h.curly) {
      const pts = [[54, 86, 12], [52, 66, 14], [62, 48, 15], [80, 36, 16], [100, 32, 17], [120, 36, 16], [138, 48, 15], [148, 66, 14], [146, 86, 12], [68, 70, 12], [86, 66, 12], [104, 66, 12], [122, 68, 12], [134, 74, 10]];
      let s = pts.map(p => C(p[0], p[1], p[2], col, 8)).join('') + pts.map(p => C(p[0], p[1], p[2], col, 0)).join('');
      s += [[80, 40], [104, 36], [126, 44], [58, 60]].map(p => S(`M ${p[0] - 5} ${p[1]} q 5 -5 10 0`, hl, 3)).join('');
      return s;
    }
    let s = P(h.d, col, 4);
    if (h.sides) { // phần hai bên cắt ngắn: sáng hơn một chút
      s += F('M 50 94 C 49 84 52 78 56 76 L 57 79 C 54 84 52 90 51 96 Z', mix(col, '#7a7f9a', 0.35));
      s += F('M 150 94 C 151 84 148 78 144 76 L 143 77 C 146 82 148 88 149 96 Z', mix(col, '#7a7f9a', 0.35));
    }
    s += S(h.lines, hl, 3, 'opacity=".9"');
    return s;
  }
  function heroEyes(mood) {
    const iris = '#3a2218';
    let s = '';
    for (const [x, dir] of [[78, -1], [122, 1]]) {
      const y = 103;
      if (mood === 'cheer') { s += S(`M ${x - 10} ${y + 3} Q ${x} ${y - 9} ${x + 10} ${y + 3}`, O, 5); continue; }
      const big = mood === 'wow';
      const rx = big ? 10.5 : 9, ry = big ? 12 : 10;
      const ox = mood === 'think' ? 2.5 : 0, oy = mood === 'think' ? -3 : 0;
      s += E(x, y, rx + 1, ry + 1, '#fff', 0);
      s += E(x + ox, y + oy, rx, ry, iris, 0);
      s += E(x + ox, y + oy + 1, rx * 0.55, ry * 0.55, '#120a08', 0);
      s += C(x + ox - 3.5, y + oy - 4, big ? 3.8 : 3.2, '#fff', 0) + C(x + ox + 3.2, y + oy + 3.5, 1.6, '#fff', 0);
      // mí trên (mắt hạnh nhân)
      s += S(`M ${x - rx - 2} ${y - 1} Q ${x - 1} ${y - ry - 4} ${x + rx + 2} ${y - 2}`, O, 4);
    }
    return s;
  }
  function heroBrows(mood) {
    const y = mood === 'wow' ? 82 : 87;
    if (mood === 'think') return S('M 68 88 Q 77 85 86 87', O, 4) + S('M 114 83 Q 123 79 132 83', O, 4);
    return S(`M 68 ${y + 1} Q 77 ${y - 3} 86 ${y}`, O, 4) + S(`M 114 ${y} Q 123 ${y - 3} 132 ${y + 1}`, O, 4);
  }
  function heroMouth(mood) {
    switch (mood) {
      case 'wow': return E(100, 129, 6.5, 8, '#9e2f3d', 3.5) + E(100, 133, 4, 2.5, '#ff8fa3', 0);
      case 'think': return S('M 93 129 Q 101 125 108 130', O, 4);
      case 'cheer': return P('M 83 121 Q 100 147 117 121 Q 100 125 83 121 Z', '#9e2f3d', 3.5) + F('M 92 135 Q 100 130 108 135 Q 100 142 92 135 Z', '#ff8fa3') + F('M 87 123 Q 100 126 113 123 L 111 127 Q 100 129 89 127 Z', '#fff');
      default: return P('M 87 122 Q 100 140 113 122 Q 100 126 87 122 Z', '#9e2f3d', 3.5) + F('M 94 132 Q 100 128 106 132 Q 100 137 94 132 Z', '#ff8fa3');
    }
  }
  function heroHead(L, skin, hairCol, mood, uid) {
    let s = '';
    const ear = x => E(x, 100, 12, 15, skin, 4) + S(`M ${x + (x < 100 ? 3 : -3)} 93 q ${x < 100 ? -6 : 6} 7 0 14`, dark(skin, 0.18), 3);
    if (L.outfit !== 'dino') s += ear(45) + ear(155);
    s += P(FACE, skin, 4.5);
    if (L.faceImg && /^data:image\//.test(L.faceImg)) {
      const href = String(L.faceImg).replace(/"/g, '%22');
      s += `<clipPath id="${uid}f"><path d="${FACE}"/></clipPath><image href="${href}" x="44" y="44" width="112" height="102" preserveAspectRatio="xMidYMid slice" clip-path="url(#${uid}f)"/>` + S(FACE, O, 4.5);
    } else {
      s += E(64, 121, 10, 6.5, '#ff8fa3', 0, 'opacity=".55"') + E(136, 121, 10, 6.5, '#ff8fa3', 0, 'opacity=".55"');
      s += heroEyes(mood) + heroBrows(mood);
      s += S('M 97 114 Q 100 117 104 114', dark(skin, 0.35), 3.5);
      s += heroMouth(mood);
    }
    s += drawHair(L.hair | 0, hairCol);
    return s;
  }

  function hero(look, opts) {
    const L = Object.assign({}, DEFAULT_LOOK, look || {});
    const mood = (opts && opts.mood) || 'happy';
    const uid = U('h');
    const skin = OPTIONS.skins[L.skin] || L.skin || OPTIONS.skins[0];
    const hairCol = OPTIONS.hairColors[L.hairColor] || L.hairColor || OPTIONS.hairColors[0];
    const out = OPTIONS.outfits.some(o => o.id === L.outfit) ? L.outfit : 'bum';
    const main = (L.shirt | 0) === 0 ? OUTFIT0[out] : (OPTIONS.shirts[L.shirt] || L.shirt || OUTFIT0[out]);
    let back = '', legs = '', body = '', front = '';

    // tay theo cảm xúc: [pathTrái, tayTrái, pathPhải, tayPhải]
    const ARMS = {
      happy: ['M 54 176 Q 44 194 46 208', [46, 211], 'M 146 176 Q 156 194 154 208', [154, 211]],
      cheer: ['M 54 172 Q 36 160 30 134', [29, 130], 'M 146 172 Q 164 160 170 134', [171, 130]],
      wow: ['M 54 174 Q 30 172 30 150', [30, 146], 'M 146 174 Q 170 172 170 150', [170, 146]],
      think: ['M 54 176 Q 44 194 46 208', [46, 211], 'M 146 178 Q 154 152 128 142', [123, 140]],
    };
    const A = ARMS[mood] || ARMS.happy;
    const sleeveLong = out === 'dino' || out === 'hero' || out === 'ninja';
    const armCol = out === 'dino' ? main : out === 'hero' ? main : out === 'ninja' ? main : skin;
    const handCol = out === 'hero' ? '#ff4d5e' : skin;
    const capeCol = out === 'hero' ? ((L.shirt | 0) === 0 || main === '#3f7cff' ? '#ff4d5e' : '#ffd23f') : dark(main, 0.15);

    // áo choàng / đuôi phía sau
    if (out === 'knight' || out === 'hero') {
      const flare = mood === 'cheer' || mood === 'wow';
      back += P(flare ? 'M 68 150 Q 100 144 132 150 L 176 228 Q 150 240 130 232 Q 100 246 70 232 Q 50 240 24 228 Z' : 'M 68 150 Q 100 144 132 150 L 158 236 Q 100 250 42 236 Z', capeCol, 4.5);
      back += S(flare ? 'M 80 170 L 64 226 M 120 170 L 136 226' : 'M 84 170 L 74 232 M 116 170 L 126 232', dark(capeCol, 0.18), 3);
    }
    if (out === 'dino') {
      back += P('M 128 200 Q 166 206 188 176 Q 192 172 190 180 Q 182 214 136 220 Z', main, 4.5);
      back += P('M 160 200 l 6 -10 l 4 8 Z M 176 190 l 8 -8 l 2 9 Z', '#ffd23f', 3);
    }

    // chân + giày
    const legCol = out === 'knight' ? '#9aa3b5' : out === 'ninja' ? main : out === 'hero' ? main : skin;
    legs += limb('M 84 222 L 83 240', legCol, 14) + limb('M 116 222 L 117 240', legCol, 14);
    if (out === 'bum') { // dép sục nhiều màu
      for (const [x, m] of [[80, -1], [120, 1]]) {
        const d = m < 0 ? 'M 64 246 Q 64 234 80 234 Q 95 234 96 246 Q 96 254 80 254 L 70 254 Q 63 254 64 246 Z' : 'M 136 246 Q 136 234 120 234 Q 105 234 104 246 Q 104 254 120 254 L 130 254 Q 137 254 136 246 Z';
        legs += P(d, '#eef3f6', 4);
        legs += C(x - 7 * m, 242, 2.6, '#ff6b6b', 0) + C(x + 1 * m, 240, 2.6, '#3fa9f5', 0) + C(x + 8 * m, 246, 2.6, '#ffd23f', 0) + C(x - 1 * m, 248, 2.4, '#5cc54a', 0);
        legs += S(`M ${x - 13 * m} 244 Q ${x - 16 * m} 236 ${x - 9 * m} 233`, '#ff7aa2', 3.5);
      }
    } else {
      const bootCol = out === 'knight' ? '#8a5a2b' : out === 'hero' ? capeCol === '#ff4d5e' ? '#ff4d5e' : '#ffd23f' : out === 'ninja' ? '#3b3350' : dark(main, 0.15);
      legs += P('M 66 246 Q 66 236 82 236 Q 96 236 96 246 Q 96 254 82 254 L 72 254 Q 65 254 66 246 Z', bootCol, 4);
      legs += P('M 134 246 Q 134 236 118 236 Q 104 236 104 246 Q 104 254 118 254 L 128 254 Q 135 254 134 246 Z', bootCol, 4);
      if (out === 'dino') legs += [70, 77, 123, 130].map(x => C(x, 253, 2.5, '#fff', 2)).join('');
    }

    // tay phía sau thân
    const armL = limb(A[0], armCol, 13), armR = mood === 'think' ? '' : limb(A[2], armCol, 13);
    const hand = (p, c = handCol) => C(p[0], p[1], 8.5, c, 4);
    const cuff = (p) => out === 'ninja' ? '' : '';

    // thân
    const TEE = 'M 70 148 Q 100 141 130 148 L 150 160 L 158 182 L 142 189 L 138 178 L 139 206 Q 100 213 61 206 L 62 178 L 58 189 L 42 182 L 50 160 Z';
    const SHORTS = 'M 63 200 L 137 200 L 140 226 L 104 228 L 100 217 L 96 228 L 60 226 Z';
    const TORSO = 'M 70 148 Q 100 141 130 148 Q 142 154 142 170 L 140 206 Q 100 213 60 206 L 58 170 Q 58 154 70 148 Z';
    const neck = F('M 90 136 L 110 136 L 111 152 L 89 152 Z', dark(skin, 0.08));

    if (out === 'bum') {
      body += P(SHORTS, '#6e8a79', 4) + S('M 100 205 L 100 216', dark('#6e8a79', 0.2), 3);
      body += neck + P(TEE, main, 4.5);
      body += S('M 86 148 Q 100 158 114 148', light(main, 0.25), 4);
      body += S('M 52 166 L 56 178 M 148 166 L 144 178', dark(main, 0.3), 2.5);
      body += crab(100, 183, 1);
    } else if (out === 'dino') {
      body += P(SHORTS, dark(main, 0.18), 4);
      body += neck + P(TORSO, main, 4.5);
      body += E(100, 185, 22, 19, '#fff3c4', 3) + S('M 86 178 Q 100 182 114 178 M 84 188 Q 100 192 116 188', '#e9d48a', 2.5);
      body += [[70, 168, 5], [132, 172, 4], [74, 196, 3.5], [128, 196, 4.5]].map(p => C(p[0], p[1], p[2], '#ffd23f', 0)).join('');
      body += S('M 92 150 L 90 168 M 108 150 L 110 168', '#fff', 3) + C(90, 170, 2.5, '#fff', 0) + C(110, 170, 2.5, '#fff', 0);
    } else if (out === 'knight') {
      body += P(SHORTS, dark(main, 0.25), 4);
      body += neck + P('M 70 148 Q 100 141 130 148 L 150 162 L 142 184 L 138 178 L 140 210 Q 100 216 60 210 L 62 178 L 58 184 L 50 162 Z', main, 4.5);
      body += P('M 72 156 Q 100 148 128 156 L 130 192 Q 100 206 70 192 Z', '#dfe5ee', 4);
      body += S('M 74 172 Q 100 180 126 172', '#aab3c3', 3) + F('M 80 160 Q 90 157 96 158 L 92 168 Q 84 168 80 160 Z', '#fff', 'opacity=".8"');
      body += P('M 100 160 l 8 6 l -8 14 l -8 -14 Z', '#ffd23f', 3);
      body += C(58, 160, 11, '#c9d1dd', 4) + C(142, 160, 11, '#c9d1dd', 4);
      body += P('M 60 200 Q 100 210 140 200 L 140 208 Q 100 218 60 208 Z', '#8a5a2b', 3.5) + P('M 94 200 h 12 v 11 h -12 Z', '#ffd23f', 3);
    } else if (out === 'hero') {
      body += P(SHORTS, main, 4) + P('M 66 200 Q 100 206 134 200 L 136 214 Q 120 212 104 220 L 100 214 L 96 220 Q 80 212 64 214 Z', capeCol, 3.5);
      body += neck + P(TORSO, main, 4.5);
      body += S('M 84 150 Q 100 160 116 150', capeCol, 5);
      body += C(100, 178, 17, '#fff', 4) + P(star5(100, 179, 13), '#ffd23f', 3);
      body += P('M 59 196 Q 100 206 141 196 L 141 206 Q 100 216 59 206 Z', '#ffd23f', 3.5);
    } else if (out === 'ninja') {
      body += P(SHORTS, main, 4);
      body += neck + P(TORSO, main, 4.5);
      body += P('M 84 147 L 100 176 L 116 147 Q 100 156 84 147 Z', light(main, 0.18), 3.5);
      body += P('M 58 190 Q 100 200 142 190 L 142 202 Q 100 212 58 202 Z', '#ff4d5e', 3.5);
      body += P('M 124 198 q 8 10 4 22 l -8 -2 q 2 -10 -2 -18 Z', '#ff4d5e', 3);
      body += P(star5(80, 172, 7, 3), '#c9d1dd', 2.5);
    }

    // đạo cụ (kiếm gỗ)
    let prop = '';
    if (out === 'knight') {
      const h = mood === 'think' || mood === 'happy' ? A[1] : A[3];
      const ang = mood === 'cheer' ? 'rotate(20 ' + h[0] + ' ' + h[1] + ')' : mood === 'wow' ? 'rotate(30 ' + h[0] + ' ' + h[1] + ')' : 'rotate(-12 ' + h[0] + ' ' + h[1] + ')';
      prop += `<g transform="${ang}">` + P(`M ${h[0] - 5} ${h[1] - 10} L ${h[0] - 5} ${h[1] - 66} L ${h[0]} ${h[1] - 76} L ${h[0] + 5} ${h[1] - 66} L ${h[0] + 5} ${h[1] - 10} Z`, '#e0a96d', 3.5)
        + S(`M ${h[0]} ${h[1] - 16} L ${h[0]} ${h[1] - 64}`, '#c08048', 2) + P(`M ${h[0] - 14} ${h[1] - 12} h 28 v 7 h -28 Z`, '#8a5a2b', 3.5) + P(`M ${h[0] - 4} ${h[1] - 6} h 8 v 16 h -8 Z`, '#6b4220', 3) + '</g>';
    }

    let headwear = '';
    if (out === 'dino') { // mũ trùm khủng long
      back += '';
      headwear = P('M 34 122 A 66 96 0 0 1 166 122 L 152 122 A 52 74 0 0 0 48 122 Z', main, 4.5);
      headwear += [[52, 52], [70, 34], [100, 26], [130, 34], [148, 52]].map((p, i) => P(`M ${p[0] - 9} ${p[1] - 2} L ${p[0] + (i - 2) * 3} ${p[1] - 20} L ${p[0] + 9} ${p[1] + 2} Z`, '#ffd23f', 3.5)).join('');
      headwear = headwear.replace(/^/, ''); // spikes drawn after brim below
      const spikes = [[44, 72, -2], [58, 44, -1.4], [80, 30, -0.6], [100, 26, 0], [120, 30, 0.6], [142, 44, 1.4], [156, 72, 2]];
      headwear = spikes.map(p => P(`M ${p[0] - 9} ${p[1] + 4} L ${p[0] + p[2] * 7} ${p[1] - 14} L ${p[0] + 9} ${p[1] + 4} Z`, '#ffd23f', 3.5)).join('')
        + P('M 34 122 A 66 96 0 0 1 166 122 L 152 122 A 52 74 0 0 0 48 122 Z', main, 4.5)
        + C(80, 38, 6, '#fff', 3) + C(120, 38, 6, '#fff', 3) + C(81, 39, 3, O, 0) + C(121, 39, 3, O, 0)
        + [[66, 58], [84, 50], [100, 48], [116, 50], [134, 58]].map(p => P(`M ${p[0] - 5} ${p[1] - 1} L ${p[0]} ${p[1] + 7} L ${p[0] + 5} ${p[1] - 1} Z`, '#fff', 2.5)).join('')
        + C(46, 100, 4, '#ffd23f', 0) + C(154, 104, 3.5, '#ffd23f', 0);
    }
    if (out === 'ninja') {
      headwear = P('M 47 74 Q 100 52 153 74 L 153 86 Q 100 64 47 86 Z', '#ff4d5e', 4) + C(100, 68, 4, '#fff', 0)
        + P('M 150 78 q 18 -4 30 8 q -10 2 -16 0 q 8 8 8 18 q -12 -6 -22 -18 Z', '#ff4d5e', 3.5);
    }
    if (out === 'hero') {
      headwear = '';
    }
    if (out === 'knight') {
      headwear = '';
    }

    const head = heroHead(L, skin, hairCol, mood, uid);
    let thinkArm = '';
    if (mood === 'think') thinkArm = limb(A[2], armCol, 13) + hand(A[3]);
    const hands = hand(A[1]) + (mood === 'think' ? '' : hand(A[3]));

    const all = `<g>${back}${legs}${armL}${armR}${body}${prop}${hands}${head}${headwear}${thinkArm}</g>`;
    return svgWrap('0 0 200 260', 200, 260, all);
  }

  // cua cam tự vẽ (không chữ)
  function crab(cx, cy, k) {
    const c = '#ff6a2b', d = '#d94e17';
    let s = `<g transform="translate(${cx} ${cy}) scale(${k})">`;
    s += S('M -14 4 l -10 6 M -14 8 l -8 9 M 14 4 l 10 6 M 14 8 l 8 9', c, 3.5);
    s += S('M -12 -4 Q -22 -10 -22 -18 M 12 -4 Q 22 -10 22 -18', c, 4);
    s += F('M -22 -16 Q -30 -26 -24 -32 L -21 -24 L -16 -30 Q -12 -22 -22 -16 Z', c) + F('M 22 -16 Q 30 -26 24 -32 L 21 -24 L 16 -30 Q 12 -22 22 -16 Z', c);
    s += E(0, 2, 16, 10, c, 0);
    s += F('M -10 6 Q 0 11 10 6 Q 0 9 -10 6 Z', d);
    s += S('M -5 -7 L -6 -15 M 5 -7 L 6 -15', '#fff', 2);
    s += E(-6, -17, 4, 3.6, '#fff', 0) + E(6, -17, 4, 3.6, '#fff', 0) + C(-6, -17, 1.6, O, 0) + C(6, -17, 1.6, O, 0);
    s += S('M -4 1 Q 0 4 4 1', '#7a2208', 1.8);
    return s + '</g>';
  }

  // ---------------- SIBLING (em 3 tuổi) ----------------
  const FACE_S = 'M 28 88 C 26 50 52 38 80 38 C 108 38 134 50 132 88 C 134 118 112 136 80 136 C 48 136 26 118 28 88 Z';
  function giraffe(x, y, k, rot = 0) {
    const c = '#9a6a1c';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" opacity=".85">` + S('M -8 0 Q 0 -4 8 0 Q 9 5 6 6 L -6 6 Q -9 5 -8 0 Z M 6 0 L 9 -14 L 13 -15 M -6 6 L -6 11 M -2 6 L -2 11 M 3 6 L 3 11 M 6 6 L 6 11', c, 2) + C(-3, 2, 1.3, c, 0) + C(2, 1.5, 1.3, c, 0) + C(8, -8, 1.1, c, 0) + '</g>';
  }
  function sibling(opts) {
    const mood = (opts && opts.mood) || 'happy';
    const skin = OPTIONS.skins[0], hair = '#1e1a28', top = '#e8b52e', navy = '#25305a';
    let s = '';
    // chân + dép
    s += limb('M 66 182 L 66 194', skin, 13) + limb('M 94 182 L 94 194', skin, 13);
    s += P('M 52 200 Q 52 191 66 191 Q 78 191 78 200 Q 78 206 66 206 L 58 206 Q 52 206 52 200 Z', '#7fd3ff', 3.5);
    s += P('M 108 200 Q 108 191 94 191 Q 82 191 82 200 Q 82 206 94 206 L 102 206 Q 108 206 108 200 Z', '#7fd3ff', 3.5);
    // tay
    const arms = mood === 'wow' ? ['M 50 146 Q 32 140 30 124', [30, 120], 'M 110 146 Q 128 140 130 124', [130, 120]]
      : mood === 'sad' ? ['M 50 146 Q 38 158 46 170', [48, 172], 'M 110 146 Q 122 158 114 170', [112, 172]]
        : ['M 50 146 Q 36 156 36 170', [36, 173], 'M 110 146 Q 126 140 132 126', [133, 122]];
    s += limb(arms[0], skin, 12) + limb(arms[2], skin, 12);
    // quần
    s += P('M 48 168 L 112 168 L 114 188 L 84 190 L 80 180 L 76 190 L 46 188 Z', navy, 4);
    s += C(60, 180, 2, '#7fd3ff', 0) + C(100, 178, 2, '#ffd23f', 0) + C(92, 186, 1.8, '#ff7aa2', 0);
    // áo ba lỗ
    s += P('M 56 138 L 64 136 Q 66 150 80 150 Q 94 150 96 136 L 104 138 Q 106 150 112 156 L 112 176 Q 80 182 48 176 L 48 156 Q 54 150 56 138 Z', top, 4);
    s += P('M 64 137 Q 66 152 80 152 Q 94 152 96 137 Z', skin, 3.5);
    s += giraffe(64, 162, 1.25, -8) + giraffe(100, 166, 1.1, 10);
    s += P('M 92 158 h 12 v 10 q -6 3 -12 0 Z', top, 2.5);
    s += C(arms[1][0], arms[1][1], 8, skin, 4) + C(arms[3][0], arms[3][1], 8, skin, 4);
    // đầu
    const ear = x => E(x, 94, 10, 13, skin, 4) + S(`M ${x + (x < 80 ? 3 : -3)} 88 q ${x < 80 ? -5 : 5} 6 0 12`, dark(skin, 0.18), 2.5);
    s += ear(29) + ear(131);
    s += P(FACE_S, skin, 4.5);
    s += E(48, 112, 10, 7, '#ff8fa3', 0, 'opacity=".6"') + E(112, 112, 10, 7, '#ff8fa3', 0, 'opacity=".6"');
    for (const x of [59, 101]) {
      const y = 94, big = mood === 'wow' ? 1.12 : 1;
      s += E(x, y, 10.5 * big, 11.5 * big, '#3a2218', 3);
      s += E(x, y + 1, 6 * big, 6.5 * big, '#120a08', 0);
      s += C(x - 3.5, y - 4.5, 3.8, '#fff', 0) + C(x + 3.5, y + 4, 1.8, '#fff', 0);
      if (mood === 'sad') s += C(x + 4, y - 2, 2, '#fff', 0);
    }
    if (mood === 'sad') {
      s += S('M 48 80 Q 56 74 66 78 M 112 80 Q 104 74 94 78', O, 3.5);
      s += P('M 112 106 Q 108 116 112 120 Q 117 116 112 106 Z', '#7fd3ff', 2.5);
      s += S('M 70 124 Q 80 116 90 124', O, 4);
    } else {
      const by = mood === 'wow' ? 74 : 79;
      s += S(`M 50 ${by + 1} Q 58 ${by - 3} 66 ${by}`, O, 3.5) + S(`M 94 ${by} Q 102 ${by - 3} 110 ${by + 1}`, O, 3.5);
      s += mood === 'wow' ? E(80, 122, 6, 7, '#9e2f3d', 3.5) : P('M 68 116 Q 80 132 92 116 Q 80 120 68 116 Z', '#9e2f3d', 3.5) + F('M 74 125 Q 80 121 86 125 Q 80 129 74 125 Z', '#ff8fa3');
    }
    s += S('M 77 106 Q 80 109 84 106', dark(skin, 0.35), 3);
    // tóc rối, mái mềm
    s += P('M 28 92 C 22 66 32 40 58 32 C 64 22 78 20 84 28 C 90 22 100 24 104 30 C 126 34 140 56 133 92 L 129 92 C 128 82 126 76 122 70 Q 118 76 114 72 Q 108 64 104 70 Q 98 62 92 68 Q 84 58 76 68 Q 70 60 62 70 Q 56 64 50 72 Q 44 68 40 74 C 36 80 33 86 32 92 Z', hair, 4);
    s += P('M 84 28 Q 82 18 90 14 Q 88 20 94 26 Z', hair, 3);
    s += S('M 56 42 Q 62 50 60 58 M 80 38 Q 82 48 78 56 M 102 40 Q 108 48 106 56 M 120 52 L 118 62', '#5a5578', 2.5);
    return svgWrap('0 0 160 210', 160, 210, s);
  }

  function friend(opts) {
    const mood = (opts && opts.mood) || 'happy';
    const skin = OPTIONS.skins[0], hair = '#2a1c22', top = '#ff8fb8', navy = '#ffffff';
    let s = '';
    // chân + dép
    s += limb('M 66 182 L 66 194', skin, 13) + limb('M 94 182 L 94 194', skin, 13);
    s += P('M 52 200 Q 52 191 66 191 Q 78 191 78 200 Q 78 206 66 206 L 58 206 Q 52 206 52 200 Z', '#e8434f', 3.5);
    s += P('M 108 200 Q 108 191 94 191 Q 82 191 82 200 Q 82 206 94 206 L 102 206 Q 108 206 108 200 Z', '#e8434f', 3.5);
    // tay
    const arms = mood === 'wow' ? ['M 50 146 Q 32 140 30 124', [30, 120], 'M 110 146 Q 128 140 130 124', [130, 120]]
      : mood === 'sad' ? ['M 50 146 Q 38 158 46 170', [48, 172], 'M 110 146 Q 122 158 114 170', [112, 172]]
        : ['M 50 146 Q 36 156 36 170', [36, 173], 'M 110 146 Q 126 140 132 126', [133, 122]];
    s += limb(arms[0], skin, 12) + limb(arms[2], skin, 12);
    // quần
    s += P('M 46 166 L 114 166 L 124 190 Q 80 198 36 190 Z', top, 4);
    s += P('M 38 186 Q 80 194 122 186 L 124 190 Q 80 198 36 190 Z', '#fff', 2.5);
    s += C(58, 180, 2.4, '#fff', 0) + C(80, 184, 2.4, '#fff', 0) + C(102, 180, 2.4, '#fff', 0);
    // áo ba lỗ
    s += P('M 56 138 L 64 136 Q 66 150 80 150 Q 94 150 96 136 L 104 138 Q 106 150 112 156 L 112 176 Q 80 182 48 176 L 48 156 Q 54 150 56 138 Z', top, 4);
    s += P('M 64 137 Q 66 152 80 152 Q 94 152 96 137 Z', skin, 3.5);
    s += P('M 66 139 Q 80 158 94 139 Q 80 150 66 139 Z', '#fff', 3);
    s += P(star5 ? star5(80, 164, 8, 3.6) : 'M 80 156 L 83 162 L 89 163 L 84 167 L 86 173 L 80 170 L 74 173 L 76 167 L 71 163 L 77 162 Z', '#ffd23f', 2.5);
    s += C(arms[1][0], arms[1][1], 8, skin, 4) + C(arms[3][0], arms[3][1], 8, skin, 4);
    // đầu
    const ear = x => E(x, 94, 10, 13, skin, 4) + S(`M ${x + (x < 80 ? 3 : -3)} 88 q ${x < 80 ? -5 : 5} 6 0 12`, dark(skin, 0.18), 2.5);
    s += ear(29) + ear(131);
    s += P(FACE_S, skin, 4.5);
    s += E(48, 112, 10, 7, '#ff8fa3', 0, 'opacity=".6"') + E(112, 112, 10, 7, '#ff8fa3', 0, 'opacity=".6"');
    for (const x of [59, 101]) {
      const y = 94, big = mood === 'wow' ? 1.12 : 1;
      s += E(x, y, 10.5 * big, 11.5 * big, '#3a2218', 3);
      s += E(x, y + 1, 6 * big, 6.5 * big, '#120a08', 0);
      s += C(x - 3.5, y - 4.5, 3.8, '#fff', 0) + C(x + 3.5, y + 4, 1.8, '#fff', 0);
      if (mood === 'sad') s += C(x + 4, y - 2, 2, '#fff', 0);
    }
    if (mood === 'sad') {
      s += S('M 48 80 Q 56 74 66 78 M 112 80 Q 104 74 94 78', O, 3.5);
      s += P('M 112 106 Q 108 116 112 120 Q 117 116 112 106 Z', '#7fd3ff', 2.5);
      s += S('M 70 124 Q 80 116 90 124', O, 4);
    } else {
      const by = mood === 'wow' ? 74 : 79;
      s += S(`M 50 ${by + 1} Q 58 ${by - 3} 66 ${by}`, O, 3.5) + S(`M 94 ${by} Q 102 ${by - 3} 110 ${by + 1}`, O, 3.5);
      s += mood === 'wow' ? E(80, 122, 6, 7, '#9e2f3d', 3.5) : P('M 68 116 Q 80 132 92 116 Q 80 120 68 116 Z', '#9e2f3d', 3.5) + F('M 74 125 Q 80 121 86 125 Q 80 129 74 125 Z', '#ff8fa3');
    }
    s += S('M 77 106 Q 80 109 84 106', dark(skin, 0.35), 3);
    // tóc mái thẳng + hai bím tóc + nơ hồng
    const tail = (x, d) => P(`M ${x} 70 Q ${x + d * 26} 74 ${x + d * 30} 104 Q ${x + d * 30} 126 ${x + d * 16} 132 Q ${x + d * 20} 112 ${x + d * 8} 96 Z`, hair, 4);
    s = tail(34, -1) + tail(126, 1) + s;
    s += P('M 28 94 C 22 60 40 30 80 28 C 120 30 138 60 132 94 L 126 94 C 124 82 120 74 116 70 L 44 70 C 40 74 36 82 34 94 Z', hair, 4);
    s += P('M 44 72 Q 60 64 80 66 Q 100 64 116 72 L 116 76 Q 80 70 44 76 Z', hair, 0);
    s += S('M 54 44 Q 70 36 88 38', '#6a5560', 3);
    const bow = (x) => P(`M ${x} 68 L ${x - 14} 58 L ${x - 14} 78 Z M ${x} 68 L ${x + 14} 58 L ${x + 14} 78 Z`, '#ff5c9a', 3) + C(x, 68, 5, '#ff5c9a', 3);
    s += bow(32) + bow(128);
    return svgWrap('0 0 160 210', 160, 210, s);
  }


  // ---------------- DINO Đốm ----------------
  function dino(opts) {
    const mood = (opts && opts.mood) || 'happy';
    const g = '#6fcf5a', gd = '#4fae3c', belly = '#fff3c4', sp = '#ffd23f';
    let s = '';
    s += P('M 136 150 Q 176 156 194 128 Q 198 124 196 134 Q 188 176 140 180 Z', g, 4.5) + C(170, 152, 4, sp, 0) + C(184, 140, 3, sp, 0);
    s += P('M 64 176 Q 62 194 80 194 Q 96 194 94 178 Z', g, 4) + P('M 106 178 Q 104 194 120 194 Q 138 194 136 176 Z', g, 4);
    s += [70, 79, 88, 112, 121, 130].map(x => C(x, 193, 2.6, '#fff', 2)).join('');
    s += E(100, 146, 46, 42, g, 4.5);
    s += E(100, 154, 28, 28, belly, 3.5) + S('M 82 146 Q 100 150 118 146 M 80 158 Q 100 162 120 158 M 84 170 Q 100 173 116 170', '#e9d48a', 2.5);
    s += C(62, 136, 5, sp, 0) + C(140, 132, 6, sp, 0) + C(134, 168, 4, sp, 0);
    // tay nhỏ
    const arm = (d, h) => limb(d, g, 10) + C(h[0], h[1], 6, g, 3.5);
    if (mood === 'cheer') s += arm('M 62 132 Q 50 116 44 104', [43, 101]) + arm('M 138 132 Q 150 116 156 104', [157, 101]);
    else if (mood === 'think') s += arm('M 64 134 Q 54 144 60 150', [61, 152]);
    else s += arm('M 64 134 Q 52 140 54 152', [55, 154]) + arm('M 136 134 Q 148 140 146 152', [145, 154]);
    // đầu
    s += [[56, 40], [74, 26], [100, 22], [126, 26], [144, 40]].map((p, i) => P(`M ${p[0] - 8} ${p[1] + 5} L ${p[0] + (i - 2) * 3} ${p[1] - 9} L ${p[0] + 8} ${p[1] + 5} Z`, sp, 3.5)).join('');
    s += P('M 38 78 C 34 40 64 26 100 26 C 136 26 166 40 162 78 C 164 112 136 124 100 124 C 64 124 36 112 38 78 Z', g, 4.5);
    s += C(64, 46, 6, sp, 0) + C(140, 50, 7, sp, 0) + C(124, 36, 4, sp, 0) + C(52, 64, 4, sp, 0);
    s += E(58, 92, 9, 6, '#ff8fa3', 0, 'opacity=".55"') + E(142, 92, 9, 6, '#ff8fa3', 0, 'opacity=".55"');
    for (const x of [74, 126]) {
      if (mood === 'cheer') { s += S(`M ${x - 10} 70 Q ${x} 58 ${x + 10} 70`, O, 5); continue; }
      const ox = mood === 'think' ? 3 : 0, oy = mood === 'think' ? -4 : 0;
      s += E(x, 68, 12, 13, '#fff', 3.5) + E(x + ox, 70 + oy, 7.5, 8.5, O, 0) + C(x + ox - 2.5, 66 + oy, 3, '#fff', 0) + C(x + ox + 2.5, 73 + oy, 1.4, '#fff', 0);
    }
    s += C(93, 86, 2, gd, 0) + C(107, 86, 2, gd, 0);
    if (mood === 'cheer') s += P('M 72 94 Q 100 124 128 94 Q 100 100 72 94 Z', '#9e2f3d', 3.5) + F('M 88 108 Q 100 102 112 108 Q 100 116 88 108 Z', '#ff8fa3') + F('M 78 96 l 5 6 l 4 -5 Z M 122 96 l -5 6 l -4 -5 Z', '#fff');
    else if (mood === 'think') {
      s += S('M 86 102 Q 94 98 100 102 Q 106 106 114 102', O, 4);
      s += arm('M 136 134 Q 150 118 124 108', [122, 108]);
      s += C(160, 30, 4, '#fff', 3) + C(172, 18, 6, '#fff', 3) + C(188, 4, 8, '#fff', 3);
    } else s += P('M 78 96 Q 100 116 122 96 Q 100 101 78 96 Z', '#9e2f3d', 3.5) + F('M 84 98 l 4 5 l 4 -4 Z M 116 98 l -4 5 l -4 -4 Z', '#fff');
    return svgWrap('0 0 200 200', 200, 200, s);
  }

  // ---------------- VILLAIN Quái Mây Nghịch Ngợm ----------------
  function villain(opts) {
    const mood = (opts && opts.mood) || 'laugh';
    const pu = '#a57cf2', pl = '#c7adff';
    const puffs = [[110, 102, 58], [58, 112, 38], [162, 112, 38], [78, 64, 34], [142, 64, 34], [110, 50, 34], [70, 144, 30], [150, 144, 30], [110, 148, 36]];
    let s = '';
    // tay mây nhỏ
    const armUp = mood === 'laugh';
    s += C(armUp ? 22 : 34, armUp ? 82 : 136, 16, pu, 4.5) + C(armUp ? 198 : 186, armUp ? 82 : 136, 16, pu, 4.5);
    s += C(86, 178, 12, pu, 4) + C(134, 178, 12, pu, 4);
    s += puffs.map(p => C(p[0], p[1], p[2], pu, 9)).join('') + puffs.map(p => C(p[0], p[1], p[2], pu, 0)).join('');
    s += C(84, 52, 12, pl, 0, 'opacity=".7"') + C(122, 40, 8, pl, 0, 'opacity=".7"') + C(48, 100, 9, pl, 0, 'opacity=".6"');
    // vương miện nhỏ, nghiêng
    s += `<g transform="rotate(-14 112 18)">` + P('M 92 26 L 90 4 L 101 15 L 112 0 L 123 15 L 134 4 L 132 26 Z', '#ffd23f', 3.5) + C(112, 18, 3, '#ff7aa2', 0) + C(100, 21, 2.2, '#3fa9f5', 0) + C(124, 21, 2.2, '#5cc54a', 0) + '</g>';
    s += E(70, 120, 10, 6, '#ff8fa3', 0, 'opacity=".6"') + E(152, 120, 10, 6, '#ff8fa3', 0, 'opacity=".6"');
    if (mood === 'sorry') {
      s += C(88, 96, 14, '#fff', 4) + C(134, 96, 12, '#fff', 4);
      s += F('M 74 92 Q 88 84 102 92 L 102 84 L 74 84 Z', pu) + S('M 74 92 Q 88 86 102 92', O, 4);
      s += F('M 122 92 Q 134 86 146 92 L 146 84 L 122 84 Z', pu) + S('M 122 92 Q 134 87 146 92', O, 4);
      s += C(88, 101, 6, O, 0) + C(134, 100, 5, O, 0) + C(86, 99, 2, '#fff', 0) + C(132, 98, 1.8, '#fff', 0);
      s += S('M 76 76 Q 86 80 98 74 M 124 74 Q 136 80 146 76', O, 4);
      s += S('M 96 132 Q 104 126 110 132 Q 116 138 124 132', O, 4);
      s += P('M 150 104 Q 146 114 150 118 Q 155 114 150 104 Z', '#7fd3ff', 2.5);
    } else {
      s += C(88, 94, 16, '#fff', 4) + C(136, 90, 12, '#fff', 4);
      s += C(92, 98, 7, O, 0) + C(132, 92, 5.5, O, 0) + C(90, 95, 2.4, '#fff', 0) + C(130, 90, 2, '#fff', 0);
      s += S('M 70 72 Q 82 70 98 78 M 126 74 Q 138 66 150 70', O, 4.5);
      s += P('M 82 118 Q 112 160 144 116 Q 112 126 82 118 Z', '#7a2a4a', 4);
      s += F('M 92 121 L 100 122 L 98 130 Z', '#fff') + F('M 128 120 L 120 122 L 123 130 Z', '#fff');
      s += P('M 104 134 Q 106 152 116 152 Q 126 150 124 132 Q 114 138 104 134 Z', '#ff7aa2', 3.5) + S('M 114 138 L 115 146', '#e0557e', 2);
    }
    return svgWrap('0 0 220 195', 220, 195, s);
  }

  // ---------------- icon ----------------
  function key(color = '#ffd23f') {
    const d = dark(color, 0.2);
    const s = C(32, 40, 22, color, 5) + C(32, 40, 9, '#fff8e0', 4) + P('M 52 34 L 110 34 L 110 46 L 100 46 L 100 58 L 90 58 L 90 46 L 82 46 L 82 54 L 72 54 L 72 46 L 52 46 Z', color, 5) + S('M 20 30 Q 26 22 36 22', light(color, 0.6), 4) + S('M 58 40 L 104 40', d, 2.5);
    return svgWrap('0 0 120 80', 120, 80, s);
  }
  function star() { return svgWrap('0 0 100 100', 100, 100, P(star5(50, 54, 44, 21), '#ffd23f', 5) + S('M 36 40 L 44 32', '#fff', 5) + C(41, 56, 3.5, O, 0) + C(59, 56, 3.5, O, 0) + S('M 44 66 Q 50 71 56 66', O, 3.5)); }
  function stick() { return svgWrap('0 0 30 140', 30, 140, P('M 9 8 Q 15 2 21 8 L 22 130 Q 15 136 8 130 Z', '#e0a96d', 4) + S('M 13 18 L 13 120', '#f3cf9a', 3) + S('M 17 40 l 3 -4 M 17 90 l 3 -4', '#b07a44', 2)); }
  const ICONS = {
    heart: () => P('M 50 86 C 10 60 8 30 28 20 C 40 14 50 22 50 32 C 50 22 60 14 72 20 C 92 30 90 60 50 86 Z', '#ff7aa2', 5) + S('M 26 34 Q 28 26 36 24', '#fff', 4),
    lock: () => S('M 32 44 L 32 32 Q 32 14 50 14 Q 68 14 68 32 L 68 44', O, 12) + S('M 32 44 L 32 32 Q 32 14 50 14 Q 68 14 68 32 L 68 44', '#c9d1dd', 6) + P('M 22 44 h 56 v 42 q 0 6 -6 6 h -44 q -6 0 -6 -6 Z', '#ffd23f', 5) + C(50, 62, 6, O, 0) + P('M 47 64 h 6 v 12 h -6 Z', O, 0),
    home: () => P('M 14 50 L 50 18 L 86 50 L 78 50 L 78 86 L 22 86 L 22 50 Z', '#ff9f43', 5) + P('M 42 86 L 42 64 L 58 64 L 58 86 Z', '#fffaf0', 4),
    ear: () => P('M 30 46 C 30 20 70 14 74 42 C 76 58 62 62 60 74 C 58 88 40 90 38 78', '#f2c8a0', 5) + S('M 44 46 C 44 34 60 32 62 44 C 62 52 52 54 52 62', O, 4),
    speaker: () => P('M 16 38 h 16 l 22 -18 v 60 l -22 -18 h -16 Z', '#7fd3ff', 5) + S('M 64 36 Q 72 50 64 64 M 74 28 Q 88 50 74 72', O, 5),
    check: () => C(50, 50, 40, '#7ed957', 5) + S('M 30 52 L 44 66 L 72 36', '#fff', 10) ,
    trophy: () => P('M 30 16 h 40 v 18 q 0 22 -20 26 q -20 -4 -20 -26 Z', '#ffd23f', 5) + S('M 30 24 q -16 0 -12 14 q 4 8 14 8 M 70 24 q 16 0 12 14 q -4 8 -14 8', O, 5) + P('M 44 60 h 12 v 12 h 10 v 12 h -32 v -12 h 10 Z', '#ff9f43', 5),
  };
  function icon(name) { return svgWrap('0 0 100 100', 100, 100, (ICONS[name] || ICONS.heart)()); }

  // ---------------- gallery (test) ----------------
  function gallery(page) {
    page = page || +(new URLSearchParams(location.search).get('page') || 1);
    const box = (svg, h, label) => `<div style="display:inline-flex;flex-direction:column;align-items:center;margin:4px 6px;vertical-align:bottom"><div style="height:${h}px">${svg.replace('<svg ', `<svg style="height:${h}px;width:auto" `)}</div><div style="font:600 13px sans-serif;color:#2b2140">${label}</div></div>`;
    const wrap = inner => `<div style="position:absolute;inset:0;overflow:hidden;background:linear-gradient(#bfe9ff,#fffaf0);padding:8px;box-sizing:border-box">${inner}</div>`;
    if (page === 3) {
      return wrap(`<div style="display:flex;align-items:flex-end;justify-content:center;gap:30px;height:100%">${box(hero(DEFAULT_LOOK, { mood: 'happy' }), 640, 'Bum (5t)')}${box(sibling({ mood: 'happy' }), 520, 'Em (3t)')}${box(hero(DEFAULT_LOOK, { mood: 'wow' }), 300, 'wow')}</div>`);
    }
    if (page === 2) {
      let s = '';
      ['cheer', 'think'].forEach(m => OPTIONS.outfits.forEach(o => { s += box(hero({ outfit: o.id }, { mood: m }), 230, o.id + ' ' + m); }));
      const fi = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="#f4b8c8"/><circle cx="5" cy="6" r="2" fill="#c04"/></svg>');
      s += box(hero({ faceImg: fi }, { mood: 'happy' }), 150, 'faceImg') + box(hero({ faceImg: fi, outfit: 'dino' }, { mood: 'cheer' }), 150, 'faceImg dino');
      [1, 2, 3].forEach(h => [0, 1, 2, 3].forEach(c => { s += box(hero({ hair: h, hairColor: c, skin: c, shirt: (h + c) % 6 }, { mood: 'happy' }), 150, 'h' + h + ' c' + c); }));
      return wrap(s);
    }
    let s = '';
    OPTIONS.outfits.forEach(o => { s += box(hero({ outfit: o.id }, { mood: 'happy' }), 200, o.id); });
    ['wow', 'cheer', 'think'].forEach(m => { s += box(hero(DEFAULT_LOOK, { mood: m }), 200, m); });
    s += '<br>';
    ['sad', 'happy', 'wow'].forEach(m => { s += box(sibling({ mood: m }), 175, 'em ' + m); });
    ['happy', 'cheer', 'think'].forEach(m => { s += box(dino({ mood: m }), 150, 'Đốm ' + m); });
    ['laugh', 'sorry'].forEach(m => { s += box(villain({ mood: m }), 140, 'quái ' + m); });
    s += '<br>' + box(key('#ffd23f'), 60, 'key') + box(key('#ff7aa2'), 60, '') + box(star(), 70, 'star') + box(stick(), 100, 'stick');
    s += Object.keys(ICONS).map(k => box(icon(k), 54, k)).join('');
    return wrap(s);
  }

  // Bean đang chơi thì nhân vật chính là Bean, người giúp là Bum (giống kid3d.js); heroRaw, siblingRaw không đổi
  const bean = () => !!window.G && G.KID === 'bean';
  const heroK = (look, o) => (bean() ? sibling(o) : hero(look, o)), sibK = o => (bean() ? hero(Object.assign({}, DEFAULT_LOOK, G.state.sibLook), o) : sibling(o));
  window.ART = Object.assign(window.ART || {}, { hero: heroK, sibling: sibK, heroRaw: hero, siblingRaw: sibling, friend, dino, villain, key, star, stick, icon, OPTIONS, DEFAULT_LOOK, gallery });
})();
