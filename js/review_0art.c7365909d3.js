/* review_0art.js — hình "quái cũ quay lại" (quái nhỏ, mỗi môn một loài) cho phần ôn bài.
   G.MINI.svg(sub, mood, seed) → chuỗi SVG viewBox 0 0 200 200, nền trong suốt, đáy con quái ở y≈188.
   sub : phonics | tv | en | so | toan | kh | kn (lạ → kn)
   mood: idle | tease | oof | happy | sleep (lạ → idle);  seed: số nguyên, đổi nhẹ sắc màu (3 biến thể)
   Không dùng id, gradient hay class nên vẽ bao nhiêu con cùng lúc cũng không đụng nhau. */
(function () {
  const G = (window.G = window.G || {});
  const O = '#2b2140', W = '#fff';

  const NAMES = {
    phonics: 'Loa Toe Toe', tv: 'Mực Đội Mũ', en: 'Cáo Khinh Khí', so: 'Sâu Đếm Chấm',
    toan: 'Khối Lắc Cắc', kh: 'Nấm Soi Soi', kn: 'Cú Vểnh Tai',
  };

  // Bảng màu: a = màu chính, d = bóng, l = sáng, b = màu phụ; mỗi loài 3 biến thể
  const PAL = {
    phonics: [['#ffc93c', '#eda01f', '#ffe694', '#ff7f6b'], ['#ffb347', '#e88a24', '#ffdca0', '#f2709c'], ['#ffd95a', '#e5b01e', '#fff0ab', '#ff9152']],
    tv: [['#a77bf3', '#8257d6', '#cdb0ff', '#ffd54a'], ['#c77be8', '#a254c9', '#e6b5fa', '#ffd54a'], ['#8a82f5', '#6660d6', '#bdb8ff', '#ffd54a']],
    en: [['#ff9147', '#e8702a', '#ffb880', '#4fb7f0'], ['#ff7d5c', '#e45c40', '#ffab93', '#43c0c8'], ['#ffa63d', '#e8851d', '#ffcb87', '#6c9cf5']],
    so: [['#83d64f', '#5fb534', '#b9f088', '#ff8f5c'], ['#5fd08a', '#3eae6b', '#a3edbd', '#ffb03b'], ['#b0d63f', '#8bb324', '#dcf289', '#ff7d8c']],
    toan: [['#5b8cff', '#3e68dd', '#9dbbff', '#ffc53d'], ['#6f7bff', '#5059da', '#aab1ff', '#ff9f5b'], ['#3fa3f2', '#267fcf', '#93cffb', '#ffd23d']],
    kh: [['#ff6f91', '#e04a72', '#ffa5b9', '#fff0a8'], ['#f56fb8', '#d44b98', '#fdaad7', '#d9fbe5'], ['#ff7b6b', '#e0564a', '#ffb0a3', '#fff0a8']],
    kn: [['#b07a4f', '#8c5b36', '#d6a679', '#ffb02e'], ['#a0706a', '#7e514e', '#cda19a', '#ffb02e'], ['#8f7a5e', '#6f5c43', '#bfaa8a', '#ff9d3c']],
  };

  // ---------- tiện ích vẽ
  const sw = w => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const P = (d, f, w = 5) => `<path d="${d}" fill="${f}" ${w ? sw(w) : ''}/>`;
  const L = (d, w = 5, c = O) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const E = (x, y, rx, ry, f, w = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${w ? sw(w) : ''}/>`;
  const C = (x, y, r, f, w = 5) => E(x, y, r, r, f, w);
  // ống có viền: nét to màu viền, rồi nét nhỏ màu thân
  const tube = (d, c, t) => L(d, t + 9) + L(d, t, c);
  const T = (tf, s) => `<g transform="${tf}">${s}</g>`;
  const star = (x, y, r, f = '#ffd94a', w = 4) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .5 : r;
      d += (i ? 'L' : 'M') + (x + k * Math.cos(a)).toFixed(1) + ' ' + (y + k * Math.sin(a)).toFixed(1);
    }
    return P(d + 'Z', f, w);
  };

  // ---------- mắt; side = -1 trái, 1 phải
  function eye(x, y, r, side, mood, skin, iris) {
    if (mood === 'sleep') return L(`M${x - r * .85} ${y} Q${x} ${y + r * .95} ${x + r * .85} ${y}`, 5) +
      L(`M${x + side * r * .85} ${y} l${side * 5} 3`, 4);
    if (mood === 'oof') { const k = r * .72; return L(`M${x + side * k} ${y - k} L${x - side * k} ${y} L${x + side * k} ${y + k}`, 6); }
    if (mood === 'tease' && side > 0) return L(`M${x - r * .9} ${y + 3} Q${x} ${y - r} ${x + r * .9} ${y + 3}`, 6);
    // nhìn: ngơ ngác thì liếc chéo, trêu thì nhìn thẳng, bạn thì ngước lên
    const px = mood === 'idle' ? r * .2 : mood === 'tease' ? r * .12 : 0, py = mood === 'idle' ? r * .1 : 0;
    const pr = r * (mood === 'happy' ? .76 : .6), X = x + px, Y = y + py;
    let s = C(x, y, r, W, 4.5) + C(X, Y, pr, iris, 0) + C(X, Y, pr * .72, O, 0) +
      C(X - pr * .32, Y - pr * .38, pr * .36, W, 0) + C(X + pr * .36, Y + pr * .36, pr * .18, W, 0);
    if (mood === 'idle') { // mí mắt sụp chéo cho ra vẻ nghịch
      const t1 = side < 0 ? .02 : .5, t2 = side < 0 ? .14 : .42; // độ cao hai đầu mí
      const p = (t, sg) => [x + sg * r * Math.sqrt(1 - t * t), y - r * t];
      const [a, b] = [p(t1 + .25, -1), p(t2 + .25, 1)];
      s += P(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${r} ${r} 0 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}Z`, skin, 4.5);
    }
    return s;
  }

  // ---------- miệng (gốc 0,0 ở giữa mép trên)
  const TONG = '#ff8fa3', MOUTH = '#7a2147';
  function mouth(x, y, w, mood) {
    const h = w * .85;
    let s = '';
    if (mood === 'sleep') s = E(0, 4, w * .28, w * .24, MOUTH, 4);
    else if (mood === 'oof') s = P(`M${-w * .6} ${h * .5}Q${-w * .5} -3 0 -1Q${w * .55} -3 ${w * .6} ${h * .55}Q${w * .3} ${h * .3} 0 ${h * .5}Q${-w * .3} ${h * .7} ${-w * .6} ${h * .5}Z`, MOUTH, 4.5);
    else if (mood === 'happy') s = P(`M${-w} 0Q0 6 ${w} 0Q${w * .85} ${h} 0 ${h}Q${-w * .85} ${h} ${-w} 0Z`, MOUTH, 0) +
      P(`M${-w * .55} ${h * .8}Q0 ${h * .3} ${w * .55} ${h * .8}Q0 ${h * 1.15} ${-w * .55} ${h * .8}Z`, TONG, 0) +
      P(`M${-w} 0Q0 6 ${w} 0Q${w * .85} ${h} 0 ${h}Q${-w * .85} ${h} ${-w} 0Z`, 'none', 4.5);
    else {
      const d = `M${-w} 0Q0 7 ${w} -4Q${w * .8} ${h * .8} 0 ${h * .75}Q${-w * .75} ${h * .7} ${-w} 0Z`;
      const fang = (fx, fy) => P(`M${fx - w * .2} ${fy}L${fx} ${fy + w * .42}L${fx + w * .2} ${fy}Z`, W, 3);
      s = P(d, MOUTH) + fang(-w * .5, 2.5) + fang(w * .5, 1);
      if (mood === 'tease') s += P(`M${-w * .38} ${h * .32}L${-w * .4} ${h * 1.15}Q${-w * .34} ${h * 1.65} ${w * .04} ${h * 1.65}Q${w * .44} ${h * 1.6} ${w * .42} ${h * 1.1}L${w * .4} ${h * .3}Q0 ${h * .5} ${-w * .38} ${h * .32}Z`, TONG, 4) +
        L(`M0 ${h * .7}L${w * .02} ${h * 1.2}`, 3, '#e0607c');
    }
    return T(`translate(${x} ${y})`, s);
  }

  // Cả khuôn mặt. o: x,y giữa hai mắt; g nửa khoảng cách; r cỡ mắt; my,mw miệng; skin; iris; ck lệch má
  function face(o, mood) {
    const { x, y, g, r, skin, iris } = o, rl = r * (mood === 'idle' ? 1.1 : 1);
    let s = '';
    if (mood !== 'oof') {
      const cx = o.ck || g + r * .75, cy = y + r + (o.cy || 5), op = mood === 'happy' ? .95 : .45;
      s += [-1, 1].map(k => `<ellipse cx="${x + k * cx}" cy="${cy}" rx="${r * .5}" ry="${r * .32}" fill="#ff6f8f" opacity="${op}"/>`).join('');
    }
    s += eye(x - g, y, rl, -1, mood, skin, iris) + eye(x + g, y, r, 1, mood, skin, iris);
    if (mood === 'idle') s += L(`M${x + g - r * .7} ${y - r - 8}Q${x + g + 2} ${y - r - 14} ${x + g + r * .9} ${y - r - 5}`, 5); // một bên mày nhướn
    if (!o.noMouth) s += mouth(x, y + o.my, o.mw, mood);
    return s;
  }

  // ---------- bảy loài. m = mood, wild = còn nét quái (sừng, gai, nanh)
  const horn = (x, y, k, rot = 0, f = '#fff3cf') => T(`translate(${x} ${y}) rotate(${rot}) scale(${k} 1)`, P('M-10 4Q-10 -16 6 -24Q8 -8 11 4Z', f, 5));

  const DRAW = {
    // Loa kèn có tai: miệng loa là khuôn mặt, ống kèn đồng cuộn bên dưới có ba nút bấm
    phonics([a, d, l, b], m, wild) {
      const low = m === 'sleep' || m === 'oof';
      const ear = k => T(`translate(${92 + k * 46} 46) scale(${k} 1) rotate(${low ? 42 : 6})`, P('M-20 12Q-16 -30 12 -38Q32 -14 20 22Z', a) + P('M-6 6Q-3 -16 10 -22Q18 -8 12 12Z', b, 0));
      let s = E(76, 182, 15, 7, b) + E(118, 182, 15, 7, b);
      // nút bấm rồi ống cuộn, đầu ống là miệng thổi vểnh lên
      s += [120, 137, 154].map(x => L(`M${x} 150V132`, 11) + L(`M${x} 150V132`, 3, l) + E(x, 128, 8, 5, '#fff3cf', 4)).join('');
      s += tube('M70 130Q34 172 74 172H146Q176 172 176 146V120', d, 15) + tube('M88 150H146', a, 13);
      s += L('M72 170H144', 4, l) + P('M164 119L160 105H192L188 119Z', l, 5);
      s += ear(-1) + ear(1);
      if (wild) s += horn(68, 31, -.8, -4) + horn(116, 31, .8, 4);
      // vành loa trơn, lòng loa nhiều vòng
      s += C(92, 88, 65, a, 5.5) + L('M36 76Q42 50 62 38', 6, l) + C(92, 90, 52, d, 4.5) + C(92, 91, 47, b, 0) + `<ellipse cx="92" cy="95" rx="40" ry="37" fill="#fff" opacity=".22"/>`;
      s += face({ x: 92, y: 84, g: 20, r: 17, my: 23, mw: 17, skin: b, iris: '#2f9e8f', ck: 36, cy: 2 }, m);
      if (!low) s += L('M168 62Q178 76 172 92', 5) + L('M181 54Q194 74 186 95', 5); // sóng âm
      return s;
    },

    // Mực đội dấu mũ (^), xúc tu uốn
    tv([a, d, l, b], m, wild) {
      const cu = m === 'happy' || m === 'tease';
      let s = '';
      s += tube('M72 138Q58 168 36 164', d, 13) + tube('M128 138Q142 168 164 164', d, 13);
      s += tube(cu ? 'M56 128Q26 136 20 104' : 'M56 128Q34 150 16 134', a, 14) + tube(cu ? 'M144 128Q174 136 180 104' : 'M144 128Q166 150 184 134', a, 14);
      s += tube('M82 140Q84 170 68 181', a, 14) + tube('M118 140Q116 170 132 181', a, 14) + tube('M100 140V180', a, 14);
      // vây hai bên và thân
      s += P('M52 76Q22 66 24 92Q36 104 54 100Z', d) + P('M148 76Q178 66 176 92Q164 104 146 100Z', d);
      s += P('M100 32Q148 34 151 96Q153 146 100 148Q47 146 49 96Q52 34 100 32Z', a);
      s += L('M63 74Q68 55 82 47', 7, l);
      s += C(100, 164, 3, l, 0) + C(78, 166, 3, l, 0) + C(122, 166, 3, l, 0) + C(134, 132, 4, l, 0) + C(64, 134, 4, l, 0) + C(127, 58, 4, l, 0) + C(136, 68, 3, l, 0);
      if (wild) s += horn(54, 66, -.85, -38) + horn(146, 66, .85, 38);
      // dấu mũ
      s += P('M100 5L141 35Q142 45 132 46L100 25L68 46Q58 45 59 35Z', b, 5) + L('M75 34L98 17', 4, '#fff3b8');
      s += face({ x: 100, y: 90, g: 22, r: 18, my: 25, mw: 17, skin: d, iris: '#e8508a' }, m);
      return s;
    },

    // Cáo khinh khí cầu: đầu cáo là quả bóng, dưới treo giỏ có chữ A
    en([a, d, l, b], m, wild) {
      const cr = '#fff6e6';
      const cloud = (x, y, k) => T(`translate(${x} ${y}) scale(${k} ${Math.abs(k)})`, P('M-20 8Q-30 8 -28 -2Q-24 -10 -15 -8Q-10 -20 2 -15Q12 -18 14 -7Q26 -8 25 2Q24 8 14 8Z', W, 5));
      let s = L('M66 126L78 156M134 126L122 156M90 134V154M110 134V154', 4);
      // đuôi thò sau giỏ
      s += P('M120 178Q150 186 160 164Q166 146 182 144Q186 174 166 184Q146 192 118 186Z', a) + P('M182 144Q186 160 179 172Q168 166 165 153Q172 146 182 144Z', cr, 4);
      s += P('M70 154H130L124 184Q100 190 76 184Z', '#d9a15c') + P('M66 150H134V161H66Z', b, 4.5) + L('M92 181L100 166L108 181M95 176H105', 4.5);
      // tai cáo
      const ear = k => T(`translate(${100 + k * 47} 44) scale(${k} 1) rotate(${m === 'sleep' || m === 'oof' ? 26 : 0})`, P('M-28 6Q-10 -30 18 -38Q28 -6 18 26Z', a) + P('M-8 2Q2 -18 13 -23Q17 -6 11 10Z', O, 0));
      s += ear(-1) + ear(1);
      s += P('M100 18Q160 20 166 76Q166 106 136 126Q116 140 100 140Q84 140 64 126Q34 106 34 76Q40 20 100 18Z', a);
      // múi bóng và má trắng
      s += P('M84 20.500Q100 16 116 20.500Q123 40 119 62Q100 70 81 62Q77 40 84 20.500Z', l, 0);
      s += P('M36.5 84Q60 78 78 96Q100 112 122 96Q140 78 163.5 84Q160 108 135 124Q116 137.5 100 137.500Q84 137.5 65 124Q40 108 36.5 84Z', cr, 0);
      s += P('M100 18Q160 20 166 76Q166 106 136 126Q116 140 100 140Q84 140 64 126Q34 106 34 76Q40 20 100 18Z', 'none');
      if (wild) s += horn(80, 21, -.75, -6) + horn(120, 21, .75, 6);
      s += face({ x: 100, y: 76, g: 28, r: 17, my: 34, mw: 15, skin: d, iris: '#3f9c5b', ck: 48, cy: 4 }, m);
      s += P('M89 94Q100 89 111 94Q109 104 100 105Q91 104 89 94Z', O, 0) + C(96, 96, 2.5, W, 0);
      s += cloud(26, 142, .85) + cloud(172, 118, -.7);
      return s;
    },

    // Sâu số: đốt thân mang 1, 2, 3 chấm đếm
    so([a, d, l, b], m, wild) {
      const dot = (x, y) => C(x, y, 6.5, W, 3.5);
      const foot = x => E(x, 183, 8, 6, b, 4.5);
      const up = m === 'sleep' ? 14 : 0;
      let s = '';
      if (wild) s += P(`M168 ${76 + up}L186 ${54 + up}L189 ${82 + up}Z`, b) + P('M140 116L142 94L158 108Z', b) + P('M108 130L112 108L128 122Z', b);
      s += foot(144) + foot(164) + foot(110) + foot(128) + foot(50) + foot(74);
      s += C(177, 94 + up, 20, d) + C(161, 137, 29, a) + C(121, 149, 31, l);
      s += dot(178, 94 + up) + dot(157, 126) + dot(170, 146) + dot(124, 131) + dot(139, 150) + dot(122, 166);
      const body = s; s = ''; // đầu và râu vẽ riêng để thu nhỏ một chút
      const aL = m === 'oof' || m === 'sleep' ? 'M54 66Q42 42 22 50' : 'M54 66Q48 38 34 26', aR = m === 'oof' || m === 'sleep' ? 'M88 64Q98 40 118 48' : 'M88 64Q92 36 108 24';
      const eL = aL.match(/(\d+) (\d+)$/), eR = aR.match(/(\d+) (\d+)$/);
      s += L(aL, 6) + L(aR, 6) + C(+eL[1], +eL[2], 9, b) + C(+eR[1], +eR[2], 9, b);
      if (wild) s += horn(44, 72, -.8, -22) + horn(98, 72, .8, 22);
      s += P('M70 56Q126 58 127 118Q126 178 70 179Q14 178 13 118Q14 58 70 56Z', a) + L('M27 98Q33 78 50 70', 7, l);
      s += face({ x: 70, y: 110, g: 24, r: 19, my: 28, mw: 19, skin: d, iris: '#8a4fd0' }, m);
      return body + T('translate(2 14) scale(.92)', s);
    },

    // Khối que tính: đầu là khối lập phương, tay chân là thanh đơn vị
    toan([a, d, l, b], m, wild) {
      // que n đốt, gốc ở đầu trên, xoay quanh gốc
      const rod = (x, y, rot, n, c, u = 15) => {
        let q = '';
        for (let i = 1; i < n; i++) q += `M${-u / 2} ${i * u}H${u / 2}`;
        return T(`translate(${x} ${y}) rotate(${rot})`, `<rect x="${-u / 2}" y="0" width="${u}" height="${n * u}" rx="3.5" fill="${c}" ${sw(4.5)}/>` + L(q, 3));
      };
      const A = { idle: [48, -128], tease: [128, -128], oof: [100, -100], happy: [140, -140], sleep: [14, -14] }[m];
      let s = '';
      s += rod(76, 148, 0, 2, b, 18) + rod(120, 148, 0, 2, b, 18);
      s += P('M58 188V180Q60 174 70 175H86V188Z', d, 4.5) + P('M140 188V180Q138 174 128 175H110V188Z', d, 4.5);
      s += rod(46, 116, A[0], 3, '#ff7a8a') + rod(160, 106, A[1], 3, '#5fd08a');
      if (wild) s += T('translate(66 34) rotate(-14)', `<rect x="-9" y="-20" width="18" height="24" rx="3" fill="${b}" ${sw(5)}/>`) + T('translate(142 32) rotate(14)', `<rect x="-9" y="-20" width="18" height="24" rx="3" fill="${b}" ${sw(5)}/>`);
      // ba mặt khối
      s += P('M42 56L64 34H166L146 56Z', l) + P('M146 56L166 34V132L146 154Z', d) + `<rect x="40" y="55" width="106" height="100" rx="7" fill="${a}" ${sw(5)}/>`;
      s += L('M75 57V153M111 57V153M42 88H144M42 122H144', 2.5, d) + L('M76 54L97 36M112 54L132 36', 3, a) + L('M148 88L164 67M148 121L164 100', 3, O);
      s += L('M49 78V64H63', 5, l);
      // dấu cộng, dấu bằng
      s += L('M53 138H67M60 131V145', 5, W) + L('M121 135H135M121 143H135', 5, W);
      s += face({ x: 93, y: 92, g: 23, r: 18, my: 25, mw: 18, skin: d, iris: '#e07a1f', ck: 40, cy: 3 }, m);
      return s;
    },

    // Nấm cầm kính lúp soi một mắt
    kh([a, d, l, b], m, wild) {
      const st = '#fff1dc', sd = '#ecd2b0', look = m === 'idle' || m === 'tease' || m === 'happy';
      let s = '';
      s += E(78, 182, 17, 7, sd) + E(122, 182, 17, 7, sd);
      s += tube('M58 142Q40 146 34 162', st, 12);
      s += P('M62 88H138Q138 116 147 146Q152 180 100 181Q48 180 53 146Q62 116 62 88Z', st) + P('M60 160Q100 180 140 160Q136 178.5 100 178.500Q64 178.5 60 160Z', sd, 0);
      if (wild) s += horn(56, 38, -.95, -26, d) + horn(144, 38, .95, 26, d) + horn(100, 22, .9, -6, d);
      // mũ nấm lượn sóng
      s += P('M12 92Q14 18 100 16Q186 18 188 92Q180 106 164 98Q150 110 132 99Q116 110 100 99Q84 110 68 99Q50 110 36 98Q20 106 12 92Z', a);
      s += L('M27 78Q34 44 66 32', 7, l);
      s += E(100, 42, 19, 13, b, 4.5) + E(54, 68, 13, 15, b, 4.5) + E(147, 66, 14, 16, b, 4.5) + E(101, 78, 9, 7, b, 4) + C(126, 34, 4, l, 0) + C(76, 58, 4, l, 0);
      const o = { x: 100, y: 124, g: 20, r: 15, my: 22, mw: 14, skin: sd, iris: '#2f9fd0', ck: 28, cy: 4 };
      if (look) {
        // mắt phải phóng to trong kính
        const gx = 128, gy = 124;
        s += eye(80, 124, m === 'idle' ? 16 : 15, -1, m, sd, o.iris) + `<ellipse cx="66" cy="143" rx="8" ry="5" fill="#ff6f8f" opacity="${m === 'happy' ? .95 : .45}"/>`;
        s += mouth(85, 149, 12.5, m);
        s += L(`M${gx + 19} ${gy + 20}L166 168`, 15) + L(`M${gx + 22} ${gy + 23}L166 168`, 6, b === '#fff0a8' ? '#ffb02e' : '#5fd0a0');
        s += C(gx, gy, 30, '#d8f5ff', 5) + eye(gx, gy, 21, 1, m, sd, o.iris);
        s += `<circle cx="${gx}" cy="${gy}" r="28" fill="none" stroke="#ffb02e" stroke-width="5"/><circle cx="${gx}" cy="${gy}" r="31.5" fill="none" stroke="${O}" stroke-width="4"/>`;
        s += tube('M144 156Q152 164 160 160', st, 11);
      } else {
        s += tube('M142 142Q160 146 166 160', st, 12) + face(o, m);
        s += T('translate(30 170) rotate(-78) scale(.9)', L('M0 14V30', 11) + L('M0 16V29', 4, '#ffb02e') + C(0, 0, 14, '#d8f5ff')); // kính rơi xuống đất
      }
      return s;
    },

    // Cú tai to, một cánh khum bên tai để nghe
    kn([a, d, l, b], m, wild) {
      const cr = '#ffeccd', low = m === 'sleep' || m === 'oof';
      const ear = k => T(`translate(${100 + k * 36} 66) scale(${k} 1) rotate(${low ? 44 : 10})`, P('M-20 4Q-22 -48 14 -60Q52 -40 24 16Z', a) + P('M-5 0Q-6 -32 13 -41Q32 -26 14 8Z', '#ffa9a0', 4));
      let s = ear(-1) + ear(1);
      if (wild) s += horn(86, 48, -.8, -4) + horn(114, 48, .8, 4);
      s += P('M100 42Q154 44 156 112Q158 182 100 183Q42 182 44 112Q46 44 100 42Z', a);
      // bụng có vảy lông
      s += P('M100 122Q138 122 138 150Q134 180.5 100 180.500Q66 180.5 62 150Q62 122 100 122Z', cr, 0) + L('M76 148Q82 156 88 148M94 148Q100 156 106 148M112 148Q118 156 124 148M85 162Q91 170 97 162M103 162Q109 170 115 162', 4, d);
      s += [82, 118].map(x => P(`M${x - 14} 187Q${x - 13} 175 ${x} 175Q${x + 13} 175 ${x + 14} 187Z`, b, 4.5)).join('');
      // cánh
      const down = k => T(`translate(${100 + k * 52} 108) scale(${k} 1)`, P('M-6 -4Q18 10 14 58Q-8 50 -10 26Z', d));
      const lift = k => T(`translate(${100 + k * 50} 116) scale(${k} 1)`, P('M-6 14Q28 16 40 -26Q32 -26 29 -20Q28 -32 20 -32Q17 -24 16 -18Q10 -26 4 -22Q6 -6 -6 -2Z', d));
      s += m === 'happy' ? lift(-1) + lift(1) : low ? down(-1) + down(1) : down(-1) + lift(1);
      // đĩa mặt
      s += P('M100 66Q112 54 132 60Q152 70 148 94Q142 122 100 124Q58 122 52 94Q48 70 68 60Q88 54 100 66Z', cr, 4.5);
      s += face({ x: 100, y: 89, g: 24, r: 20, skin: l, iris: '#f0951e', noMouth: 1, ck: 40, cy: 2 }, m);
      // mỏ
      if (m === 'tease') s += P('M91 114L93 128Q94 142 101 142Q109 141 108 128L109 114Z', TONG, 4);
      if (m === 'happy') s += P('M83 109Q100 143 117 109Z', MOUTH, 4.5) + P('M92 121Q100 114 108 121Q100 129 92 121Z', TONG, 0);
      if (m === 'oof') s += P('M90 112Q100 132 110 112Z', MOUTH, 4.5);
      s += P('M86 107Q100 94 114 107Q107 113 100 120Q93 113 86 107Z', b, 4.5);
      return s;
    },
  };

  // ---------- hiệu ứng quanh con quái; vị trí riêng từng loài [x sao, y sao]
  const FX = { phonics: [176, 36], tv: [168, 36], en: [176, 26], so: [142, 74], toan: [180, 24], kh: [178, 24], kn: [172, 30] };
  function fx(sub, m) {
    const [x, y] = FX[sub];
    if (m === 'happy') return star(x, y, 17) + star(x - 156 > 8 ? x - 156 : 18, y + 14, 9, '#fff3b8', 3.5);
    if (m === 'sleep') {
      const z = (zx, zy, k) => { const d = `M${zx} ${zy}h${k}l${-k} ${k}h${k}`; return L(d, 9) + L(d, 4, W); };
      return z(x - 14, y + 8, 11) + z(x - 2, y - 14, 15);
    }
    if (m === 'oof') return star(x - 4, y + 4, 19, '#ff7a5c') + star(x - 4, y + 4, 9, '#fff3b8', 0) + star(22, y + 12, 10, '#ffd94a', 3.5);
    return '';
  }

  // tư thế: trúng đòn thì bẹp và nghiêng, ngủ thì xẹp xuống; mốc là đáy (100,188)
  const POSE = { idle: 'scale(.95)', tease: 'rotate(-3) scale(.93)', oof: 'translate(-3 0) rotate(5) scale(.92 .83)', happy: 'scale(.95)', sleep: 'scale(.97 .88)' };
  const ANIM = {
    idle: ['rotate', '-1.5;1.5;-1.5', 2.6], tease: ['rotate', '-3;3;-3', .9],
    happy: ['translate', '0 0;0 -4;0 0', 1.1], sleep: ['scale', '1 1;1.01 .97;1 1', 3.2],
  };

  function svg(sub, mood, seed) {
    if (!Object.prototype.hasOwnProperty.call(DRAW, sub)) sub = 'kn';
    if (!Object.prototype.hasOwnProperty.call(POSE, mood)) mood = 'idle';
    const v = Math.abs(Math.trunc(Number(seed) || 0)) % 3;
    const an = ANIM[mood];
    const body = DRAW[sub](PAL[sub][v], mood, mood !== 'happy');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="${NAMES[sub]}">` +
      `<g transform="translate(100 188)"><g>${an ? `<animateTransform attributeName="transform" type="${an[0]}" values="${an[1]}" dur="${an[2]}s" repeatCount="indefinite"/>` : ''}` +
      `<g transform="${POSE[mood]} translate(-100 -188)">${body}</g></g></g>${fx(sub, mood)}</svg>`;
  }

  G.MINI = { svg, NAMES };
})();


// ===== "Quái Cũ Quay Lại" (id: review) — câu bé từng sai thành quái nhỏ, hôm sau quay lại để ôn =====
// Câu lấy từ G.learn.due() (learn.js), dựng bằng G.learn.card(); khung bài là G.K3 (lessons3_0kit.js); hình quái ở review_0art.js.
// Mỗi buổi tối đa 5 quái, xen câu dễ bé từng làm đúng (hộp quà). Sai trong buổi thì quái đó xin chơi thêm một lần ở cuối.
(function () {
  const G = window.G, L = G.learn;
  if (!L || !G.K3 || !G.MINI) return;
  const MAX = 5;
  const H = () => (G.state && G.state.heroName) || 'Bum';
  const T = {
    hello: 'Mấy bạn quái hôm trước quay lại rồi kìa!',
    how: 'Con trả lời đúng thì quái thành bạn của mình.',
    old: 'Câu này hôm trước khó, hôm nay mình thử lại nhé.',
    gift: 'Hộp quà này có một câu con đã biết.',
    friend: ['Quái thành bạn rồi!', 'Bạn quái cười rồi kìa!', 'Con nhớ được rồi, giỏi quá!'],
    more: 'Bạn quái này muốn chơi thêm một lần nữa.',
    moreGift: 'Mình thử lại câu trong hộp quà nhé.',
    end: 'Hôm nay con ôn xong rồi! Mấy bạn quái vui lắm!',
    call: 'Quái cũ quay lại kìa! Con chạm vào bạn quái nhé.',
  };
  G.addPhrases(() => [...Object.values(T).flat(), 'Mình làm xong việc này đã!', 'Con nghe xong, nghĩ rồi mới chạm nhé.', 'Con chạm vào chỗ đang sáng nhé.', 'Con nghĩ lại và chọn nhé.']);

  const seedOf = id => [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 3;
  const mini = (id, mood) => { const it = L.item(id); return G.MINI.svg(it ? L.subOf(it.skill) : 'kn', mood, seedOf(id)); };
  const O = '#2b2140';
  const gift = open => `<svg viewBox="0 0 200 200" width="100%" height="100%"><ellipse cx="100" cy="188" rx="62" ry="7" fill="rgba(43,33,64,.16)"/><rect x="42" y="92" width="116" height="92" rx="12" fill="#ff7aa2" stroke="${O}" stroke-width="7"/><rect x="88" y="92" width="24" height="92" fill="#ffd23f" stroke="${O}" stroke-width="6"/>`
    + (open ? `<g transform="translate(0 -34) rotate(-16 100 80)"><rect x="32" y="68" width="136" height="32" rx="10" fill="#ff9dbb" stroke="${O}" stroke-width="7"/></g><path d="M100 22l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" fill="#ffd23f" stroke="${O}" stroke-width="6" stroke-linejoin="round" transform="translate(0 6)"/>`
      : `<rect x="32" y="68" width="136" height="32" rx="10" fill="#ff9dbb" stroke="${O}" stroke-width="7"/><path d="M100 66C70 66 56 48 64 36s32 4 36 30c4-26 28-42 36-30s-6 30-36 30z" fill="#ffd23f" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`) + '</svg>';

  // ---------- chọn câu cho buổi này
  function easy(n, skip) {
    const known = [], seen = new Set(skip);
    for (const e of L.events().reverse()) {
      if (seen.has(e.id)) continue; seen.add(e.id);
      const b = L.boxOf(e.id), it = L.item(e.id);
      if (e.ok && it && !it.noCard && it.skill !== 'kn.truyen' && (!b || b.done)) known.push(e.id);
      if (known.length >= 40) break;
    }
    return G.shuffle(known).slice(0, n);
  }
  // state[id]: 'ok' xong · 'owe' vừa sai, còn nợ một lượt ở cuối buổi. Giữ khi thua rồi chơi lại, để không mất câu nào.
  let plan = null;
  function makePlan() {
    let tale = 0;                                                      // câu truyện phải kể lại nên dài: mỗi buổi một câu
    const old = L.due().filter(b => L.item(b.id).skill !== 'kn.truyen' || !tale++).slice(0, MAX).map(b => ({ id: b.id, old: true }));
    const nice = easy(Math.ceil(old.length / 2), old.map(o => o.id)).map(id => ({ id }));
    const out = nice.length ? [nice.shift()] : [];                     // mở đầu bằng câu dễ, rồi cứ hai quái một quà
    old.forEach((o, i) => { out.push(o); if (i % 2 && nice.length && i < old.length - 1) out.push(nice.shift()); });
    return { list: out, state: {} };
  }

  const CSS = `
.RV-q{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:90px;font-weight:900;text-align:center}
.RV-ear{font-size:150px;filter:drop-shadow(0 6px 0 rgba(43,33,64,.18))}
.review3 .K3-prog{display:none}
.review3 .K3-card{min-width:180px;height:auto;min-height:166px;max-width:300px;padding:10px 20px;font-size:62px}
.review3 .K3-main{top:112px}
.RV-row{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:6px;background:rgba(255,250,240,.92);border:4px solid ${O};border-radius:34px;padding:4px 16px}
.RV-row i{display:block;width:72px;height:72px;transition:transform .3s,opacity .3s;opacity:.55}
.RV-row i.on{transform:scale(1.18);opacity:1}.RV-row i.ok{opacity:1}
.RV-end{display:flex;gap:14px;align-items:flex-end;justify-content:center;flex-wrap:wrap;margin:auto}
.RV-end div{width:170px;height:170px;animation:RV-hop .7s ease-in-out infinite alternate}
.RV-end div:nth-child(2n){animation-delay:.35s}
@keyframes RV-hop{to{transform:translateY(-22px)}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#a9dcff"/><circle cx="1090" cy="130" r="70" fill="#fff3b0"/>
<g fill="#fff" opacity=".85"><ellipse cx="220" cy="180" rx="110" ry="34"/><ellipse cx="280" cy="156" rx="70" ry="36"/><ellipse cx="860" cy="120" rx="96" ry="28"/><ellipse cx="800" cy="104" rx="54" ry="28"/></g>
<path d="M0 520Q200 420 420 510T860 490T1280 520V800H0z" fill="#9be38a"/><path d="M0 630Q320 540 640 630T1280 610V800H0z" fill="#7ed06a"/>
<g fill="#fff" opacity=".7"><circle cx="150" cy="600" r="7"/><circle cx="520" cy="690" r="7"/><circle cx="930" cy="640" r="7"/><circle cx="1170" cy="720" r="7"/></g></svg>`;

  // ---------- bài
  function rounds(c) {
    const st = plan.state, todo = plan.list.filter(q => !st[q.id]), owed = plan.list.filter(q => st[q.id] === 'owe');
    const row = G.el('div', 'RV-row'); c.root.appendChild(row);
    const face = q => (q.old ? mini(q.id, st[q.id] === 'ok' ? 'happy' : st[q.id] ? 'idle' : 'sleep') : gift(st[q.id] === 'ok'));
    const cells = new Map(plan.list.map(q => { const i = G.el('i', st[q.id] === 'ok' ? 'ok' : '', face(q)); row.appendChild(i); return [q.id, i]; }));
    const out = [];
    const led = new Set();                                              // mỗi câu dẫn chỉ đọc một lần trong buổi
    const play = (q, again) => async () => {
      const k = L.card(q.id); if (!k) return true;
      cells.forEach((e, id) => e.classList.toggle('on', id === q.id));
      if (q.old) cells.get(q.id).innerHTML = mini(q.id, 'idle');
      if (G.battle) G.battle.setMini(q.old ? m => mini(q.id, m) : m => gift(m === 'happy'));
      const lead = again ? (q.old ? T.more : T.moreGift) : q.old ? T.old : T.gift;
      let missed = false;
      const why = k.why, brief = k.brief || why;
      const ok = await c.choice({
        id: q.id,
        scene: G.el('div', 'RV-q', k.show || '<span class="RV-ear">👂</span>'),
        options: k.opts.map(o => ({ html: o.html, ok: !!o.ok, say: o.say, cls: o.cls })),
        ask: async replay => { if (!replay && !led.has(lead)) { led.add(lead); await c.say(lead); } await c.say(again && !replay && k.again ? k.again : k.ask); },
        explain: async o => { missed = true; if (o.say) await c.say(o.say); await c.say(why); },
        brief: async () => { await c.say(brief); },
        after: async () => {
          st[q.id] = missed && !again ? 'owe' : 'ok';                    // sai: ôn lại một lần ở cuối buổi
          const e = cells.get(q.id); e.classList.toggle('ok', st[q.id] === 'ok'); e.innerHTML = face(q); c.retrigger(e, 'shake'); G.sfx('star');
          if (q.old) await c.say(T.friend[Math.floor(Math.random() * T.friend.length)]);
        },
      });
      if (st[q.id] === 'owe') out.push(play(q, true));
      return ok;
    };
    out.push(...todo.map(q => play(q, false)), ...owed.map(q => play(q, true)));
    return out;
  }

  const base = G.K3.make({
    id: 'review', title: 'Quái Cũ Quay Lại', icon: '👾', css: CSS, bg: BG,
    hello: () => [T.hello, T.how], end: T.end, lines: () => [],
    cover: () => G.el('div', 'RV-end', plan.list.filter(q => q.old).map(q => `<div>${mini(q.id, 'idle')}</div>`).join('')),
    finale: () => G.el('div', 'RV-end', plan.list.filter(q => q.old).map(q => `<div>${mini(q.id, 'happy')}</div>`).join('')),
    rounds,
  });
  const lesson = Object.assign(base, {
    src: 'review', side: true, mini: true,
    run: (run => (stage, api) => {
      if (!plan || plan.list.every(q => plan.state[q.id] === 'ok')) plan = makePlan();
      return run(stage, { done: r => { plan = null; api.done(r); }, quit: () => { plan = null; api.quit(); } });
    })(base.run),
  });
  const open = () => { plan = null; window.__shell.runLesson(lesson); };

  // ---------- nút trên bản đồ: chỉ hiện khi có quái tới hạn
  const count = () => Math.min(MAX, L.due().length);
  G.mapSide({ id: 'review', order: 1, label: 'Quái cũ', show: () => count() > 0, count, call: () => true, icon: () => { const d = L.due()[0]; return d ? `<span style="width:96px;height:96px;display:block">${mini(d.id, 'tease')}</span>` : ''; }, tap: open });
  // mỗi ngày gọi bé một lần khi vào bản đồ, sau khi câu chào của bản đồ đọc xong
  let called = '', timer = 0;
  document.addEventListener('bum:kid', () => { clearInterval(timer); called = ''; plan = null; });
  document.addEventListener('bum:screen', e => {
    clearInterval(timer);
    if (!e.detail || e.detail.id !== 'map' || called === L.today() || !count()) return;
    let quiet = 0;
    timer = setInterval(() => {
      quiet = G.isSpeaking() ? 0 : quiet + 1;
      if (quiet < 3) return;
      clearInterval(timer); called = L.today(); G.say(T.call);
    }, 500);
  });
  G.review = { lesson, open, mini, T };
})();


// ===== Sức học theo môn (G.skill) — chỉ tính toán trên sổ học G.learn, không đụng DOM. Dùng chung cho báo cáo tuần và nhiệm vụ phụ =====
// Mạnh yếu chỉ tính trên câu bài thường (src 'lesson', và việc trong thành phố mức 1, 2): câu ôn vốn là câu khó, tính chung thì môn được ôn nhiều sẽ bị báo yếu oan.
// Ngày luôn là chuỗi 'YYYY-MM-DD' như trong G.learn. Tuần bắt đầu từ thứ Hai.
(function () {
  const G = window.G, L = G.learn;
  // môn của bé đang xem. Bum: bảy môn lớp luôn có; môn khác chỉ hiện khi game có trò. Bean: chỉ các môn có trò.
  const ORDER = ['tv', 'phonics', 'en', 'so', 'toan', 'kh', 'kn', 'rb', 've'], CORE = ORDER.slice(0, 7);
  const inLessons = id => L.items({ sub: id }).length > 0;
  const inQuests = id => !!G.Q && G.Q.list.some(q => q.area === id && G.forKid(q));
  const areas = () => ORDER.filter(id => (G.KID === 'bum' && CORE.includes(id)) || inLessons(id) || inQuests(id)).map(id => ({ id, ...L.SUBJECTS[id] }));
  // môn chỉ có nhiệm vụ phụ (Robot, Vẽ) thì đành tính trên nhiệm vụ, không thì mãi "chưa đủ dữ liệu"
  const srcOf = id => (CORE.includes(id) || inLessons(id) ? ['lesson'] : ['lesson', 'quest', 'adv']);
  // việc trong thành phố (mã 'c_…') là bài thường của bản 3.x: mức 1, 2 tính như bài học; mức 3 ('adv') là nâng cao nên không tính
  const fromCity = r => r.src === 'quest' && r.lesson.startsWith('c_'), counts = (use, r) => use.includes(r.src) || fromCity(r);
  const CFG = {
    days: 28, last: 60,                                   // xét tối đa 60 câu gần nhất trong 28 ngày
    minN: 8, minDays: 2,                                  // ít hơn thì chưa kết luận
    strong: 0.85, strongN: 12, weak: 0.6,                 // ngưỡng vào
    leaveStrong: 0.78, leaveWeak: 0.7, back: 8,           // ngưỡng ra, để trạng thái không nhảy qua lại; xét lại từ 8 tuần trước
    trendZ: 2.33,
  };
  const add = L.addDays;
  const weekStart = (day, k = 0) => { const [y, m, d] = day.split('-').map(Number); return add(day, -((new Date(y, m - 1, d, 12).getDay() + 6) % 7) + k * 7); };
  const count = rs => ({ n: rs.length, ok: rs.filter(r => r.ok).length });
  const sum = rows => rows.reduce((s, r) => ({ n: s.n + r.n, ok: s.ok + r.ok }), { n: 0, ok: 0 });

  function group(rs, key) { const m = new Map(); for (const r of rs) { if (!m.has(r[key])) m.set(r[key], []); m.get(r[key]).push(r); } return [...m]; }

  // câu hay sai (sai từ 2 lần và từ 1/4 số lần) và câu vừa vượt qua: tính trên mọi nguồn, vì câu ôn cho biết bé đã nhớ chưa. Đúng ở 2 ngày khác nhau sau lần sai cuối là vượt qua
  function items(rs) {
    const bad = group(rs, 'id').map(([id, xs]) => {
      let good = new Set(); for (const x of xs) if (x.ok) good.add(x.day); else good = new Set();
      const run = good.size;
      const z = xs[xs.length - 1]; return { id, label: z.label, lesson: z.lesson, skill: z.skill, n: xs.length, wrong: xs.filter(x => !x.ok).length, run };
    }).filter(x => x.wrong);
    return {
      hard: bad.filter(x => x.run < 2 && x.wrong >= 2 && x.wrong / x.n >= 0.25).sort((a, b) => b.wrong - a.wrong || b.wrong / b.n - a.wrong / a.n || a.run - b.run),
      fixed: bad.filter(x => x.run >= 2).sort((a, b) => b.wrong - a.wrong),
    };
  }

  const windowOf = (evs, day) => { const a = add(day, -CFG.days); return evs.filter(e => e.day <= day && e.day > a); };
  const nDays = rs => new Set(rs.map(e => e.day)).size;
  // ít câu thì phải thấp hơn hẳn mức 75% mới gọi là yếu (8 câu: đúng 3; 12 câu: đúng 6), để không kết luận oan
  const isWeak = (p, n) => p <= CFG.weak && (p - 0.75) / Math.sqrt(0.1875 / n) <= -1.64;
  // days: số ngày có chơi trong cả 28 ngày, không chỉ trong 60 câu cuối (một ngày chơi nhiều vẫn đủ dữ liệu)
  function judge(base, days, prev) {
    const n = base.length, p = n ? count(base).ok / n : 0;
    if (n < CFG.minN || days < CFG.minDays) return 'new';
    if (prev === 'strong' && p >= CFG.leaveStrong) return 'strong';
    if (prev === 'weak' && p <= CFG.leaveWeak) return 'weak';
    return isWeak(p, n) ? 'weak' : p >= CFG.strong && n >= CFG.strongN ? 'strong' : 'mid';
  }

  // evs: các câu của một môn, theo thứ tự thời gian
  function levelOf(a, evs, day) {
    // mỗi câu chỉ tính lần đầu trong ngày: thua rồi chơi lại thì bé đã được giảng, tính tiếp sẽ thành giỏi oan
    const use = srcOf(a.id), seen = new Set(), normal = evs.filter(e => { const k = e.day + e.id; if (!counts(use, e) || seen.has(k)) return false; seen.add(k); return true; }), at = (d, prev) => { const w = windowOf(normal, d), base = w.slice(-CFG.last), days = nDays(w); return { base, days, status: judge(base, days, prev) }; };
    let status = 'new';
    for (let k = -CFG.back; k < 0; k++) status = at(add(weekStart(day, k), 6), status).status;
    const now = at(day, status), base = now.base, c = count(base); status = now.status;
    return {
      id: a.id, name: a.name, icon: a.icon, status, n: c.n, ok: c.ok, pct: c.n ? Math.round(c.ok / c.n * 100) : null, days: now.days,
      skills: group(base, 'skill').map(([id, xs]) => ({ id, name: L.SKILLS[id] || id, ...count(xs) })),
      lessons: group(base, 'lesson').map(([id, xs]) => ({ id, ...count(xs) })),
      ...items(windowOf(evs, day)),
    };
  }
  const split = (evs, as) => { const m = Object.fromEntries(as.map(a => [a.id, []])); for (const e of evs) if (m[e.sub]) m[e.sub].push(e); return m; };
  const from = day => add(weekStart(day, -CFG.back), -CFG.days);
  const all = (o = {}) => { const day = o.day || L.today(), as = areas(), m = split(L.events({ from: from(day), to: day }), as); return as.map(a => levelOf(a, m[a.id], day)); };

  // so 2 tuần này với 2 tuần trước đó: chỉ nói lên/xuống khi chênh lệch lớn hơn mức may rủi
  function trend(cur, prev) {
    if (cur.n < CFG.minN || prev.n < CFG.minN) return null;
    const p = (cur.ok + prev.ok) / (cur.n + prev.n), se = Math.sqrt(p * (1 - p) * (1 / cur.n + 1 / prev.n));
    const z = se ? (cur.ok / cur.n - prev.ok / prev.n) / se : 0;
    return z >= CFG.trendZ ? 'up' : z <= -CFG.trendZ ? 'down' : 'flat';
  }

  // báo cáo của tuần bắt đầu ngày start (thứ Hai); mạnh yếu tính tới hết tuần đó, tuần đang chạy thì tới hôm nay
  function week(start) {
    const today = L.today(), end = add(start, 6), day = end < today ? end : today;
    const rows = L.daily({ to: day }), inWeek = rows.filter(r => r.day >= start);
    const span = (id, a, b) => sum(rows.filter(r => r.sub === id && counts(srcOf(id), r) && r.day >= a && r.day <= b));
    const areas = all({ day }).map(a => {
      const hist = [-5, -4, -3, -2, -1, 0].map(k => { const s = weekStart(start, k); return { start: s, ...span(a.id, s, add(s, 6)) }; });
      return { ...a, hist, trend: trend(sum(hist.slice(4)), sum(hist.slice(2, 4))) };
    });
    const days = Array.from({ length: 7 }, (_, i) => { const d = add(start, i); return { day: d, n: sum(inWeek.filter(r => r.day === d)).n }; });
    // quái cũ đã thắng: câu ôn làm đúng mà trước đó từng sai (hộp quà trong bài ôn thì không tính)
    const missed = new Set(), won = new Set();
    for (const e of L.events({ to: day })) { if (!e.ok) missed.add(e.id); else if (e.src === 'review' && e.day >= start && missed.has(e.id)) won.add(e.id); }
    const beaten = won.size;
    // nhật ký từng câu chỉ giữ một số câu gần nhất; tuần nào đã mất nhật ký thì không mở lại, vì sẽ thành "chưa đủ dữ liệu" sai
    const log = L.events()[0], cut = rows.length && log && log.day > rows[0].day;
    const first = !rows.length ? null : weekStart(cut ? add(log.day, CFG.days + 6) : rows[0].day);
    return { start, end, areas, days, n: sum(inWeek).n, beaten, first };
  }

  G.skill = { areas, CFG, weekStart, all, level: (id, o) => all(o).find(a => a.id === id), week };
})();


// ===== Báo cáo tuần cho ba mẹ (report.js) — mở từ góc phụ huynh, số liệu từ G.skill =====
(function () {
  const $ = s => document.querySelector(s);
  let kid = 'bum';                                        // đang xem báo cáo của bé nào (không đổi người đang chơi)
  const hero = () => G.kidName(kid);
  const inKid = fn => G.asKid(kid, fn);
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const ST = {
    strong: { t: 'Mạnh', i: '💪' }, mid: { t: 'Khá', i: '👍' }, low: { t: 'Đang luyện', i: '🌱' }, weak: { t: 'Cần luyện', i: '🎯' }, new: { t: 'Chưa đủ dữ liệu', i: '⏳' },
  };
  const lookId = a => (a.status === 'mid' && a.pct < 75 ? 'low' : a.status), look = a => ST[lookId(a)];
  // phần của môn mà game chưa có bài, để ba mẹ không hiểu là đã đo cả môn
  const SCOPE = { en: 'Game mới đo nghe hiểu từ và câu, buổi và thứ, chưa đo nói và viết.', toan: 'Game chưa có bài hình và đo lường.', kh: 'Game chưa có bài về lực, điện và động vật.' };
  const TREND = { up: '▲ Tốt hơn hai tuần trước đó', down: '▼ Kém hơn hai tuần trước đó', flat: '' };
  const CSS = `
#rpt{position:fixed;inset:0;z-index:95;display:none;background:#fffaf0;color:#2b2140;font-size:20px;overflow:auto;line-height:1.3}
#rpt.on{display:block}
#rpt .in{max-width:1280px;min-height:100%;margin:0 auto;padding:14px 28px 12px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box}
#rpt button{font:inherit;color:inherit;cursor:pointer}
#rpt .hd{display:flex;align-items:center;gap:12px}
#rpt h2{margin:0;font-size:34px;line-height:1.1}
#rpt .kd{display:flex;gap:6px;background:#f1e9da;border-radius:20px;padding:5px;margin-right:auto}
#rpt .kd button{border:0;background:none;border-radius:16px;min-width:120px;height:52px;font-size:25px;font-weight:800;color:#5d5273}
#rpt .kd .sel{background:#ff7aa2;color:#fff}
#rpt .ar{max-height:92px}
#rpt .ls.many{gap:2px}#rpt .ls.many .ar{min-height:50px;padding:1px 12px}
#rpt .wk{font-size:22px;font-weight:700;min-width:250px;text-align:center}
#rpt .nb{width:56px;height:56px;border-radius:50%;border:0;background:#f1e9da;font-size:26px;font-weight:800}
#rpt .nb:disabled{opacity:.35}
#rpt .x{background:#2b2140;color:#fff;border:0;border-radius:18px;height:56px;padding:0 24px;font-weight:800;font-size:22px}
#rpt .sum{display:flex;align-items:center;gap:28px;background:#f6eedd;border-radius:20px;padding:12px 22px}
#rpt .say{flex:1;font-size:25px;font-weight:700}
#rpt .dy{display:flex;gap:8px}
#rpt .dy div{width:38px;text-align:center;font-size:17px;color:#5d5273}
#rpt .dy i{display:block;height:38px;border-radius:50%;background:#e6dccb;font-style:normal;font-weight:800;font-size:17px;line-height:38px;color:#5d5273;margin-bottom:2px}
#rpt .dy .y i{background:#2a6fbb;color:#fff}
#rpt .mn{flex:1;display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:stretch}
#rpt .ls{display:flex;flex-direction:column;gap:6px}
#rpt .ar{flex:1;min-height:60px;display:grid;grid-template-columns:36px 124px minmax(60px,1fr) 70px 184px;align-items:center;gap:10px;background:none;border:3px solid transparent;border-radius:16px;padding:4px 12px;text-align:left}
#rpt .ar.sel{border-color:#2b2140;background:#fff}
#rpt .ar .ic{font-size:28px}
#rpt .ar b{font-size:22px}
#rpt .tr{height:16px;border-radius:4px;background:#e6dccb;overflow:hidden}
#rpt .tr i{display:block;height:100%;background:#2a6fbb;border-radius:0 4px 4px 0}
#rpt .nu{font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
#rpt .st{justify-self:start;border-radius:12px;padding:5px 11px;font-weight:700;font-size:18px;white-space:nowrap;background:#ece5d8}
#rpt .st.strong{background:#cdeec5}#rpt .st.weak{background:#ffd9b8}#rpt .st.mid{background:#d8e8f8}
@media(min-width:1000px) and (min-height:700px){#rpt .in{height:100%}#rpt .mn{min-height:0}#rpt .dt{overflow:auto}}
#rpt .dt{background:#fff;border-radius:20px;padding:11px 22px 8px;border:2px solid #eadfcb}
#rpt h3{margin:0 0 4px;font-size:27px}
#rpt h4{margin:9px 0 3px;font-size:18px;color:#5d5273}
#rpt p{margin:0}
#rpt .ch{display:flex;flex-wrap:wrap;gap:6px 8px}
#rpt .sk{display:grid;grid-template-columns:auto minmax(50px,1fr) auto;gap:2px 12px;align-items:center;font-size:18px}
#rpt .sk .tr{height:10px}
#rpt .ch span{line-height:1.2;max-width:100%;box-sizing:border-box;background:#f6eedd;border-radius:12px;padding:3px 12px;font-weight:700}
#rpt .sc{margin-top:6px;font-size:17px;color:#5d5273}
#rpt .ch small{font-weight:500;font-size:17px;color:#5d5273;margin-left:6px}
#rpt .hs{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;height:86px}
#rpt .hs div{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:16px;color:#5d5273}
#rpt .hs i{display:block;width:24px;background:#9dbfe3;border-radius:4px 4px 0 0}
#rpt .hs .now i{background:#2a6fbb}
#rpt .hs em{font-style:normal;border-top:2px solid #cfc3ad;width:100%;text-align:center;padding-top:2px}
#rpt .ft{font-size:17px;color:#5d5273}
@media(max-width:1200px){#rpt .in{padding:12px 16px}#rpt .mn{gap:12px;grid-template-columns:1.2fr 1fr}#rpt .ar{grid-template-columns:32px 108px minmax(40px,1fr) 62px auto;gap:8px;padding:4px 8px}#rpt .ar b{font-size:20px}#rpt .st{font-size:16px;padding:4px 8px}#rpt .dt{padding:12px 16px}}
#rptOpen{margin-left:auto;padding:12px 22px;border-radius:18px;background:#fffaf0;color:#2b2140;font-size:24px;font-weight:800;text-shadow:none;box-shadow:0 4px 0 rgba(0,0,0,.2)}
.rpt-dot{position:relative}.rpt-dot::after{content:'';position:absolute;right:4px;top:4px;width:20px;height:20px;border-radius:50%;background:#e23d4f;border:3px solid #fff}`;

  let W = null, start = '', sel = null, box;
  const dm = day => { const [, m, d] = day.split('-').map(Number); return d + '/' + m; };
  const today = () => G.learn.today(), wkOf = k => G.skill.weekStart(today(), k);
  const title = id => { const l = (G.LESSONS || []).find(x => x.id === id) || (G.CITY && (G.CITY.missions || []).find(d => 'c_' + d.id === id)) || (G.Q && G.Q.get(id.replace(/^q_/, ''))) || (id === 'q_gach' && { title: 'Lắp gạch theo sổ (trong Xưởng)' }) || (id === 'q_doirobot' && { title: 'Đội Robot (trong Xưởng)' }); return l ? l.title : id; };
  const list = a => a.map(x => x.name).join(', ').replace(/, ([^,]*)$/, ' và $1');

  function headline(w) {
    if (w.first == null) return `Chưa có kết quả nào. ${hero()} chơi vài bài trong hai ngày là có báo cáo đầu tiên.`;
    if (!w.n) return `${w.start === wkOf(0) ? 'Tuần này' : 'Tuần đó'} ${hero()} ${w.start === wkOf(0) ? 'chưa' : 'không'} chơi bài nào. Kết quả bên dưới là của các tuần trước.`;
    const by = s => w.areas.filter(a => a.status === s), st = by('strong'), wk = by('weak'), out = [];
    if (st.length) out.push(`Mạnh: ${list(st)}.`);
    if (wk.length) out.push(`Cần luyện: ${list(wk)}.`);
    if (!out.length) out.push(by('mid').length ? `${hero()} đang học đều, chưa môn nào nổi bật hay đáng lo.` : `Chưa đủ câu trả lời để kết luận. ${hero()} chơi thêm vài bài nữa nhé.`);
    return out.join(' ');
  }

  // bài nên chơi tiếp: bài yếu nhất trong môn (đủ 4 câu mới xét); môn đang mạnh hoặc chưa đủ dữ liệu thì bài chưa chơi
  function nextOf(a) {
    const done = new Set(G.learn.daily({}).filter(x => x.sub === a.id).map(x => x.lesson));
    const todo = [...new Set(G.learn.items({ sub: a.id }).map(x => x.lesson))].filter(l => !done.has(l));
    const low = a.lessons.filter(l => l.n >= 4 && l.ok / l.n < G.skill.CFG.strong).sort((x, y) => x.ok / x.n - y.ok / y.n)[0];
    return a.status === 'weak' || a.status === 'mid' ? (low ? low.id : todo[0]) : todo[0] || (low && low.id);
  }

  function detail(a) {
    const C = G.skill.CFG;
    let h = `<h3>${a.icon} ${a.name}</h3>`;
    if (a.status === 'new') h += `<p>${!a.n ? 'Chưa có câu nào trong 4 tuần.' : a.n >= C.minN ? `Đã có ${a.n} câu. Chơi thêm một ngày nữa là đánh giá được.` : `Mới có ${a.n} câu. Cần ít nhất ${C.minN} câu, chơi trong ${C.minDays} ngày.`}</p>`;
    else h += `<p>Đúng ngay lần đầu ${a.ok} trên ${a.n} câu gần đây.${TREND[a.trend] ? `<br><b>${TREND[a.trend]}</b>` : ''}</p>`;
    const next = nextOf(a);
    if (next) h += `<p>Nên chơi tiếp: <b>${esc(title(next))}</b></p>`;
    if (a.status !== 'new' && a.skills.length > 1) h += `<h4>Từng phần, đúng ngay lần đầu</h4><div class="sk">${a.skills.slice().sort((x, y) => (y.n >= 4) - (x.n >= 4) || x.ok / x.n - y.ok / y.n).slice(0, 4).map(k => `<span>${esc(k.name)}</span><span class="tr"><i style="width:${Math.round(k.ok / k.n * 100)}%"></i></span><b>${k.ok}/${k.n}</b>`).join('')}</div>`;
    if (a.hard.length) h += `<h4>Câu hay sai</h4><div class="ch">${a.hard.slice(0, 3).map(x => `<span>${esc(x.label)}<small>sai ${x.wrong}/${x.n} lần</small></span>`).join('')}</div>`;
    if (a.fixed.length) h += `<h4>Từng sai, giờ đã làm được</h4><div class="ch">${a.fixed.slice(0, 2).map(x => `<span>✓ ${esc(x.label)}</span>`).join('')}</div>`;
    if (a.hist.some(x => x.n)) h += `<h4>Đúng ngay lần đầu, 6 tuần gần đây</h4><div class="hs">${a.hist.map((x, i) => `<div class="${i === 5 ? 'now' : ''}">${x.n ? `${x.ok}/${x.n}<i style="height:${Math.max(3, Math.round(x.ok / x.n * 38))}px"></i>` : ''}<em>${dm(x.start)}</em></div>`).join('')}</div>`;
    if (kid === 'bum' && SCOPE[a.id]) h += `<p class="sc">${SCOPE[a.id]}</p>`;
    return h;
  }

  const draw = () => inKid(drawNow);
  function drawNow() {
    const cur = wkOf(0); if (!W || W.start !== start) W = G.skill.week(start);
    const w = W;
    const order = ['weak', 'strong', 'mid', 'new'];
    if (!w.areas.length) { box.innerHTML = `<div class="in"><div class="hd"><h2>📊 Tuần học</h2></div></div>`; return; }
    if (!sel || !w.areas.some(a => a.id === sel)) sel = w.areas.slice().sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || b.n - a.n)[0].id;
    box.innerHTML = `<div class="in">
<div class="hd"><h2>📊 Tuần học</h2><div class="kd">${G.KIDS.map(k => `<button data-kid="${k}" class="${k === kid ? 'sel' : ''}${k !== kid && G.asKid(k, fresh) ? ' rpt-dot' : ''}">${esc(G.kidName(k))}</button>`).join('')}</div><button class="nb" data-go="-1" aria-label="Tuần trước" ${w.first == null || start <= w.first ? 'disabled' : ''}>‹</button><div class="wk">${start === cur ? 'Tuần này, ' : start === wkOf(-1) ? 'Tuần trước, ' : ''}${dm(start)} – ${dm(w.end)}</div><button class="nb" data-go="1" aria-label="Tuần sau" ${start >= cur ? 'disabled' : ''}>›</button><button class="x" data-x>Đóng</button></div>
<div class="sum"><div class="say">${esc(headline(w))}${w.beaten ? `<div style="font-size:20px;font-weight:500">Đã thắng ${w.beaten} quái cũ quay lại.</div>` : ''}</div><div class="dy" aria-label="Số câu mỗi ngày">${w.days.map((d, i) => `<div class="${d.n ? 'y' : ''}"><i>${d.n || ''}</i>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i]}</div>`).join('')}</div></div>
<div class="mn"><div class="ls${w.areas.length > 7 ? ' many' : ''}">${w.areas.map(a => `<button class="ar${a.id === sel ? ' sel' : ''}" data-a="${a.id}"><span class="ic">${a.icon}</span><b>${a.name}</b><span class="tr"><i style="width:${a.status === 'new' ? 0 : a.pct}%"></i></span><span class="nu">${a.status !== 'new' ? a.ok + '/' + a.n : a.n ? a.n + ' câu' : ''}</span><span class="st ${a.status}">${look(a).i} ${look(a).t}</span></button>`).join('')}</div>
<div class="dt">${detail(w.areas.find(a => a.id === sel))}</div></div>
<div class="ft"><span>Điểm là số câu đúng ngay lần đầu trong tối đa ${G.skill.CFG.last} câu bài thường gần nhất, không tính câu ôn.</span>${G.mail ? G.mail.foot() : ''}</div></div>`;
  }

  // báo cáo tuần trước còn mới (có dữ liệu, ba mẹ chưa mở) thì hiện chấm đỏ ở nút ⚙️
  const played = s => G.learn.daily({ from: s, to: G.learn.addDays(s, 6) }).length > 0;
  const fresh = () => G.LS.get('reportSeen', '') < wkOf(-1) && played(wkOf(-1));
  function dot() { const f = G.KIDS.some(k => G.asKid(k, fresh)); ['#gearS', '#gearM', '#rptOpen'].forEach(q => { const e = $(q); if (e) e.classList.toggle('rpt-dot', f); }); }

  function open(k) {
    kid = G.KIDS.includes(k) ? k : G.KID;
    inKid(() => {
      const f = fresh();
      start = f || (!played(wkOf(0)) && played(wkOf(-1))) ? wkOf(-1) : wkOf(0);
      if (f) G.LS.set('reportSeen', wkOf(-1));
    });
    W = null; sel = null; draw(); box.classList.add('on'); box.scrollTop = 0; dot();
  }

  function init() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'rpt'; document.body.appendChild(box);
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if ('mail' in b.dataset) { G.mail.open(); return; }
      if ('x' in b.dataset) { box.classList.remove('on'); return; }
      if (b.dataset.kid) { open(b.dataset.kid); return; }
      if (b.dataset.go) { start = G.skill.weekStart(start, +b.dataset.go); sel = null; } else sel = b.dataset.a;
      draw();
    });
    const head = $('#parent .head');
    if (head) { const b = document.createElement('button'); b.id = 'rptOpen'; b.textContent = '📊 Báo cáo tuần'; b.onclick = () => open(); head.appendChild(b); }
    document.addEventListener('bum:screen', dot); dot();
    // máy mở suốt qua thứ Hai: xem lại chấm đỏ khi bật màn hình hoặc bấm ⚙️
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { dot(); if (box.classList.contains('on')) { W = null; draw(); } } });
    ['#gearS', '#gearM'].forEach(q => { const e = $(q); if (e) e.addEventListener('click', dot); });
  }
  G.report = { open, refresh: dot, redraw: () => { W = null; draw(); }, look: lookId, next: a => { const id = nextOf(a); return id ? title(id) : ''; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


// ===== Gửi số liệu báo cáo tuần tới script Google của bố (report_mail.js), script đó gửi thư — xem ../email/README.md =====
// Địa chỉ và khoá KHÔNG có trong mã: bố nối từng máy bằng link #gui=<mã> hoặc dán mã. Chưa nối thì game không gửi gì.
(function () {
  const G = window.G, KEY = 'bb_mail', EVERY = 10 * 60e3;
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const set = o => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(get(), o))); } catch (e) {} };
  const parse = s => { const m = String(s).trim().match(/(?:^|#gui=)([\w-]{20,150})\.(\w{20,64})$/); return m && { id: m[1], key: m[2] }; };
  const wk = k => G.skill.weekStart(G.learn.today(), k);

  // chỉ số tổng hợp, không có nhật ký từng lần chạm, không có ảnh
  function slim(w) {
    return {
      start: w.start, end: w.end, n: w.n, days: w.days.map(d => d.n), beaten: w.beaten,
      areas: w.areas.map(a => ({
        id: a.id, name: a.name, icon: a.icon, status: a.status, look: G.report.look(a), n: a.n, ok: a.ok, trend: a.trend, next: G.report.next(a),
        week: [a.hist[5].n, a.hist[5].ok],
        skills: a.skills.map(s => ({ id: s.id, name: s.name, n: s.n, ok: s.ok })), lessons: a.lessons,
        hard: a.hard.slice(0, 5).map(x => ({ id: x.id, label: x.label, n: x.n, wrong: x.wrong })), fixed: a.fixed.slice(0, 5).map(x => x.label),
      })),
    };
  }
  // từ tuần máy gửi được lần cuối (tuần đó có thể còn chơi tiếp sau khi gửi) tới tuần này, tối đa 6 tuần
  function kids(acked) {
    let from = acked || wk(-1); if (from < wk(-5)) from = wk(-5); if (from > wk(0)) from = wk(0);
    const starts = [-5, -4, -3, -2, -1, 0].map(wk).filter(s => s >= from);
    return Object.fromEntries(G.KIDS.map(k => [k, G.asKid(k, () => ({
      name: G.kidName(k),
      weeks: starts.map(s => G.skill.week(s)).filter(w => w.start === wk(0) || (w.first != null && w.start >= w.first)).map(slim),
    }))]));
  }

  let busy = null, last = 0;
  // trả về '' nếu gửi được, không thì câu báo lỗi cho bố
  async function push(test) {
    const c = get(); if (!c.id) return 'Máy này chưa nối.';
    if (busy) { await busy; if (!test) return ''; }
    const now = wk(0), data = kids(c.acked), sig = JSON.stringify(data);
    if (!test && sig === c.sig) return '';
    const body = JSON.stringify({ v: 1, key: c.key, test: !!test, kids: data }), stop = new AbortController(), timer = setTimeout(() => stop.abort(), 45e3);
    last = Date.now();
    const run = (async () => {
      let why;
      try {
        // không đặt content-type: text/plain thì trình duyệt không hỏi trước (Apps Script không trả lời OPTIONS)
        const r = await (await fetch(`https://script.google.com/macros/s/${c.id}/exec`, { method: 'POST', body, credentials: 'omit', signal: stop.signal, keepalive: new Blob([body]).size < 6e4 })).json();
        why = r.ok ? '' : { key: 'Mã nối không còn đúng. Hãy nối lại bằng thư mới nhất.', many: 'Hôm nay đã gửi thử đủ 5 lần.' }[r.why] || 'Nơi nhận báo lỗi, máy sẽ thử lại sau.';
      } catch (e) { why = 'Chưa gửi được, có thể do mạng. Máy sẽ tự thử lại.'; }
      clearTimeout(timer);
      if (get().key !== c.key) return why;                    // vừa nối sang mã khác trong lúc gửi
      set(why ? { err: why } : { err: '', sig, acked: now, at: Date.now() });
      return why;
    })();
    busy = run; try { return await run; } finally { busy = null; }
  }
  const lesson = () => { const l = document.getElementById('lesson'); return !!l && l.classList.contains('on'); };
  // tự gửi: không gửi giữa bài, cách nhau ít nhất 10 phút (trừ lúc rời game)
  const auto = leaving => { if (get().id && !busy && (leaving || (!lesson() && !document.hidden && Date.now() - last > EVERY))) push().catch(() => {}); };

  // ---------- màn nối máy
  const CSS = `
#rml{position:fixed;inset:0;z-index:120;display:none;align-items:center;justify-content:center;background:rgba(43,33,64,.6);color:#2b2140;font-size:22px;line-height:1.35}
#rml.on{display:flex}
#rml .c{background:#fffaf0;border-radius:24px;padding:26px 32px;width:min(760px,90vw);max-height:92vh;overflow:auto;box-sizing:border-box}
#rml h2{margin:0 0 8px;font-size:32px}#rml p{margin:0 0 14px}
#rml input{width:100%;box-sizing:border-box;font:inherit;font-size:20px;padding:12px 14px;border:3px solid #d9cdb6;border-radius:14px;background:#fff;color:inherit;margin-bottom:14px}
#rml .r{display:flex;gap:12px;flex-wrap:wrap}
#rml button{font:inherit;font-weight:800;border:0;border-radius:16px;min-height:56px;padding:0 24px;background:#f1e9da;color:#2b2140;cursor:pointer}
#rml .go{background:#ff7aa2;color:#fff}#rml .cl{margin-left:auto}#rml button:disabled{opacity:.5}
#rml .m{font-weight:700;margin:14px 0 0}
#rpt .ft{display:flex;align-items:center;gap:14px}#rpt .ft>span{flex:1}
#rpt .ft button{border:0;border-radius:14px;background:#f1e9da;min-height:48px;padding:0 18px;font-weight:800;font-size:19px;white-space:nowrap}`;
  let box, fresh = null;                                      // fresh: mã vừa mở từ link, chờ bố đồng ý
  const when = t => { const d = new Date(t), p = x => String(x).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())} ngày ${d.getDate()}/${d.getMonth() + 1}`; };
  function draw(msg = '') {
    const c = get(), b = (a, t, k = '') => `<button data-a="${a}" class="${k}">${t}</button>`;
    let h;
    if (fresh) h = `<p>Nối máy này để mỗi sáng thứ Hai bố nhận báo cáo của Bum và Bean qua email. Máy sẽ gửi số câu đúng, sai theo từng môn và tên hai bé trong game. Ảnh không được gửi.</p><p>Chỉ nối trên máy hai bé vẫn chơi.</p><div class="r">${b('join', 'Nối máy này', 'go')}${b('close', 'Thôi')}</div>`;
    else if (c.id) h = `<p>Máy này đã nối. Báo cáo được gửi vào mỗi sáng thứ Hai.${c.at ? ` Lần gửi số liệu gần nhất: ${when(c.at)}.` : ''}</p>${c.err && !msg ? `<p><b>${c.err}</b></p>` : ''}<div class="r">${b('test', 'Gửi thử ngay', 'go')}${b('leave', 'Ngắt nối')}${b('close', 'Đóng', 'cl')}</div>`;
    else h = `<p>Máy này chưa nối. Bấm link trong thư "Nối tablet", hoặc dán mã trong thư vào đây.</p><input aria-label="Mã nối" autocomplete="off" spellcheck="false" placeholder="Dán mã nối"><div class="r">${b('paste', 'Nối', 'go')}${b('close', 'Đóng', 'cl')}</div>`;
    box.innerHTML = `<div class="c"><h2>📧 Báo cáo tuần qua email</h2>${h}<p class="m" role="status" ${msg ? '' : 'hidden'}>${msg}</p></div>`;
  }
  const open = () => { draw(); box.classList.add('on'); };
  const close = () => { fresh = null; box.classList.remove('on'); if (document.querySelector('#rpt.on')) G.report.redraw(); };
  async function test() {
    draw('Đang gửi…'); box.querySelectorAll('button:not([data-a=close])').forEach(b => { b.disabled = true; });
    const why = await push(true); if (box.classList.contains('on')) draw(why || 'Đã gửi. Bố xem hộp thư nhé.');
  }
  function join(c) { fresh = null; try { localStorage.removeItem(KEY); } catch (e) {} set(c); return test(); }
  function fromLink() {
    if (!location.hash.startsWith('#gui=')) return;
    const c = parse(location.hash); history.replaceState(null, '', location.pathname + location.search);
    if (c) { fresh = c; open(); }
  }

  G.mail = {
    open, push, _kids: kids,
    foot: () => { const c = get(); return `<span>${c.id ? (c.err ? '⚠️ ' + c.err : 'Số liệu tổng hợp được gửi tới script Google của ba mẹ để làm email.') : 'Dữ liệu chỉ nằm trong máy này.'}</span><button data-mail>📧 ${c.id ? 'Gửi email: đang bật' : 'Gửi email hằng tuần'}</button>`; },
  };
  function init() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'rml'; document.body.appendChild(box);
    box.addEventListener('click', e => {
      const b = e.target.closest('button'), a = b && b.dataset.a; if (!a) return;
      if (a === 'close') close();
      else if (a === 'join') join(fresh);
      else if (a === 'test') test();
      else if (a === 'leave') { try { localStorage.removeItem(KEY); } catch (x) {} draw('Đã ngắt. Máy này không gửi gì nữa.'); }
      else { const c = parse(box.querySelector('input').value); if (c) join(c); else draw('Mã chưa đúng. Hãy chép cả dòng mã trong thư.'); }
    });
    window.addEventListener('hashchange', fromLink); fromLink();
    document.addEventListener('visibilitychange', () => auto(document.hidden));
    document.addEventListener('bum:screen', () => setTimeout(auto, 3000));
    window.addEventListener('online', () => auto()); setInterval(auto, 5 * 60e3); setTimeout(auto, 15e3);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


// ===== Khung nhiệm vụ phụ (G.Q) — nạp sau lessons3_0kit.js, trước các file quest_<id>.js =====
// Mỗi nhiệm vụ luyện một mảng, có 3 mức (1 dễ, 2 vừa, 3 nâng cao). Luật đúng/sai giống bài học, dùng lại G.K3.
// Cách viết nhiệm vụ mới: SPEC_QUEST.md.
(function () {
  const K3 = G.K3;
  const AREAS = G.learn.SUBJECTS;                 // phonics, tv, en, so, toan, kh, kn
  Object.assign(G.learn.SKILLS, {               // kỹ năng mới mà nhiệm vụ phụ dạy thêm
    'ph.dau': 'Nghe âm đầu, âm cuối', 'ph.gan': 'Phân biệt hai từ gần giống',
    'en.vitri': 'Vị trí, số lượng (tiếng Anh)', 'en.manhmoi': 'Nghe mô tả, đoán vật', 'en.hoidap': 'Hỏi đáp tiếng Anh',
    'so.chanle': 'Chẵn lẻ, gấp đôi', 'toan.hinh': 'Hình khối', 'toan.nua': 'Một nửa', 'toan.tien': 'Tiền', 'toan.do': 'Đo dài, nặng, nhiều', 'toan.bieudo': 'Biểu đồ, bảng đếm', 'toan.loivan': 'Bài toán có lời',
    'kh.dongvat': 'Con vật', 'kh.noichim': 'Nổi, chìm', 'kn.kehoach': 'Lập kế hoạch từng bước', 'kn.dungdi': 'Dừng lại, đổi luật',
  });
  const LEVELS = { 1: 'Dễ', 2: 'Vừa', 3: 'Nâng cao' };
  const REASK = 'Con nghĩ lại và chọn nhé.', GLOW = 'Con chạm vào chỗ đang sáng nhé.', DONE = 'Xong rồi thì con chạm nút dấu tích nhé.', LOOK = 'Con xem cách làm này nhé.', TICK = 'Bây giờ con chạm nút dấu tích nhé.';

  const CSS = `
.K3-root .Q-lit{background:#ffe680!important;transform:translateY(-8px) scale(1.06)}
.K3-root .Q-ctl.g-locked,.K3-root .Q-hit.g-locked{opacity:1;filter:none}
.K3-card.num{font-size:84px;min-width:180px}
.Q-who{font-size:190px;line-height:1.1;animation:K3-swap .5s}
.Q-stack{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;width:100%;height:100%}
.Q-hit{cursor:pointer;touch-action:none}
.Q-hit.glow{animation:Q-glow 1s infinite;border-radius:26px}
.Q-hit.bad{animation:K3-shake .45s}
.Q-hit.found{outline:8px solid #58c43a;outline-offset:2px;border-radius:26px;pointer-events:none}
@keyframes Q-glow{50%{box-shadow:0 0 0 12px #ffd23f}}
.Q-item{min-width:190px;height:180px;padding:8px 20px;border-radius:32px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 9px 0 #2b2140;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:40px;font-weight:900;touch-action:none;cursor:grab;position:relative;z-index:20;white-space:nowrap}
.Q-item .K3-p{width:118px;height:118px}
.Q-item.bad{background:#ffd0da;animation:K3-shake .45s}
.Q-item.in{animation:K3-swap .4s ease-out}
.K3-card.Q-bin{width:240px;min-width:0;height:216px;padding:4px 8px 36px;gap:4px;font-size:32px;border-radius:36px;flex-wrap:nowrap;overflow:hidden}
.K3-card.Q-bin .K3-p{width:104px;height:104px}
.K3-card.Q-bin.over{background:#fff1a8;transform:scale(1.05)}
.Q-bin .Q-got{position:absolute;left:6px;right:6px;bottom:4px;height:32px;display:flex;justify-content:center;gap:3px;font-size:22px;line-height:28px}
.Q-bin .Q-got .K3-p{width:28px;height:28px}
.K3-card.Q-ok{min-width:0;width:150px;height:112px;background:#7ed957;font-size:66px;color:#fff}
.Q-drag{transition:none!important;z-index:50!important;pointer-events:none}
`;

  // kéo thả: c.drag(el, { targets: () => [phần tử], drop(target | null), can: () => bool })
  function drag(el, o) {
    let id = null, sx = 0, sy = 0, over = null;
    const at = (x, y) => o.targets().find(t => { const r = t.getBoundingClientRect(); return x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14; }) || null;
    const mark = t => { if (t === over) return; if (over) over.classList.remove('over'); over = t; if (t) t.classList.add('over'); };
    const stop = () => { id = null; mark(null); el.classList.remove('Q-drag'); el.style.transform = ''; };
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', e => { if (id !== null || (o.can && !o.can())) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; try { el.setPointerCapture(id); } catch (x) {} el.classList.add('Q-drag'); });
    el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; el.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.06)`; mark(at(e.clientX, e.clientY)); });
    el.addEventListener('pointerup', e => { if (e.pointerId !== id) return; const moved = Math.hypot(e.clientX - sx, e.clientY - sy) > 16, t = at(e.clientX, e.clientY); stop(); if (moved) o.drop(t); else if (o.tap) o.tap(); });
    el.addEventListener('pointercancel', e => { if (e.pointerId === id) stop(); });
  }

  function extend(c, def, lv) {
    const need = q => { if (!q.key || !q.label) throw new Error(`Nhiệm vụ ${def.id}: câu thiếu key hoặc label`); };
    const who = () => G.el('div', 'Q-who', def.who);          // câu không có cảnh thì hiện người nhờ
    // sổ học: báo câu sắp hỏi; G.cheer và G.retry tự ghi đúng, sai
    const track = q => G.learn.q(`q_${def.id}:${q.key}`, { skill: q.skill || def.skill, label: q.label, src: lv === 3 ? 'adv' : 'quest' });
    const viaK3 = (f, face) => q => { need(q); track(q); return f({ ...q, scene: q.scene || (face ? who() : null) }); };
    const x = Object.assign({}, c, { level: lv, choice: viaK3(c.choice, true), order: viaK3(c.order) });

    x.lit = async (els, text) => { els = [].concat(els).filter(Boolean); els.forEach(e => e.classList.add('Q-lit')); if (text) await c.say(text); else await c.nap(500); els.forEach(e => e.classList.remove('Q-lit')); };
    x.drag = drag;
    const base = q => {
      c.main.innerHTML = ''; c.hideHand();
      const sc = G.el('div', 'K3-scene'); if (q.scene) sc.appendChild(q.scene); c.main.appendChild(sc);
      const ear = G.el('button', 'K3-ear', '🔊'); ear.setAttribute('aria-label', 'Nghe lại'); sc.appendChild(ear);
      let finish, fail; const done = new Promise((r, j) => { finish = r; fail = j; });
      const safe = fn => async (...a) => { try { await fn(...a); } catch (e) { fail(e); } };
      return { sc, ear, done, finish: r => finish(r), safe };
    };
    const wireEar = (b, st, all, replay) => { b.ear.onclick = b.safe(async () => { if (st.busy || c.tooFast(all())) return; st.busy = true; c.lock(all(), true); await replay(); st.busy = false; c.open(all()); }); };

    // q.quick: chạm liên tiếp nhiều vật (nối số) thì không chờ 0,6 giây giữa hai vật.
    // Chạm vào vật trong cảnh. q.targets: [{ el, ok, ... }]; phải tìm hết các vật ok. q.reshuffle(): đổi chỗ sau lần sai đầu (nên có).
    x.tap = async q => {
      need(q); track(q);
      const b = base(q), st = { busy: true }, T = q.targets; let wrong = 0, here = 0, guided = false;
      T.forEach(t => { t.el.classList.add('Q-hit', 'K3-tap'); if (t.ok) t.el.dataset.ok = '1'; });
      const left = () => T.filter(t => !t.got), all = () => [...left().map(t => t.el), b.ear], next = () => left().find(t => t.ok);
      const guide = () => { const n = next(); n.el.classList.add('glow'); c.showHand(n.el); };
      c.lock(all(), true);
      wireEar(b, st, all, () => q.ask(true));
      T.forEach(t => t.el.addEventListener('click', b.safe(async () => {
        if (st.busy || t.got || t.el.disabled || c.tooFast(all())) return;
        G.sfx('tap');
        if (t.ok) {
          st.busy = true; c.hideHand(); t.got = true; t.el.disabled = true; t.el.classList.remove('glow'); t.el.classList.add('found'); delete t.el.dataset.ok; c.lock(all(), true); t.el.classList.remove('g-locked'); G.sfx('pop');
          if (q.found) await q.found(t);
          if (!next()) { b.finish(); return; }
          guided = false; here = 0;
          st.busy = false; if (q.quick) c.lock(all(), false); else c.open(all()); return;
        }
        if (guided) { G.sfx('wrong'); c.retrigger(t.el, 'bad'); return; }
        st.busy = true; wrong++; here++; c.lock(all(), true); c.retrigger(t.el, 'bad');
        await c.guard(G.retry());
        await (here === 1 ? q.explain : q.brief || q.explain)(t);
        t.el.classList.remove('bad');
        if (here === 1) { if (q.reshuffle) { q.reshuffle(); G.sfx('pop'); await c.nap(450); } await c.say(q.reask || REASK); }
        else { guided = true; guide(); await c.say(GLOW); }
        st.busy = false; c.open(all());
      })));
      await q.ask(false);
      st.busy = false; c.open(all());
      await c.guard(b.done);
      await c.guard(G.cheer());
      if (q.after) await q.after();
      return wrong === 0;
    };

    // Phân loại: từng món hiện ra, kéo vào rổ hoặc chạm rổ. q.bins: [{ id, html }], q.items: [{ html, bin, name? }] (tự xáo; q.keep = true thì giữ thứ tự)
    x.sort = async q => {
      need(q); track(q);
      const b = base({ scene: null }), st = { busy: true }; let wrong = 0, here = 0, guided = false, cur = null, el = null, onNext = null;
      const mid = G.el('div', 'Q-stack'); b.sc.insertBefore(mid, b.ear); if (q.scene) mid.appendChild(q.scene);
      const slot = G.el('div'); mid.appendChild(slot);
      const row = G.el('div', 'K3-cards'); c.main.appendChild(row);
      const bins = q.bins.map(o => { const e = G.el('button', 'K3-card Q-bin' + (o.cls ? ' ' + o.cls : ''), o.html + '<span class="Q-got"></span>'); e._o = o; return e; });
      const place = () => { const was = bins.map(e => [...row.children].indexOf(e)); let nw = G.shuffle(bins); for (let k = 0; k < 30 && was[0] >= 0 && nw.some(e => e._o.id === cur.bin && nw.indexOf(e) === was[bins.indexOf(e)]); k++) nw = G.shuffle(bins); nw.forEach(e => { row.appendChild(e); c.retrigger(e, 'swap'); setTimeout(() => e.classList.remove('swap'), 480); }); };
      const all = () => [...bins, b.ear], okBin = () => bins.find(e => e._o.id === cur.bin);
      const api = { bins, get el() { return el; } };
      const ready = () => !st.busy && !bins[0].disabled;
      const pick = b.safe(async e => {
        if (st.busy || !e || c.tooFast(all())) return;
        G.sfx('tap');
        if (e._o.id === cur.bin) {
          st.busy = true; c.hideHand(); guided = false; here = 0; e.classList.remove('glow'); c.lock(all(), true); G.sfx('pop');
          const p = el.querySelector('.K3-p'); if (p) e.querySelector('.Q-got').appendChild(p.cloneNode(true)); else e.querySelector('.Q-got').insertAdjacentHTML('beforeend', '⭐');
          el.style.visibility = 'hidden'; e.classList.add('ok'); if (q.placed) await q.placed(cur, api); else await c.nap(350); e.classList.remove('ok');
          onNext(); return;
        }
        if (guided) { G.sfx('wrong'); c.retrigger(e, 'bad'); return; }
        st.busy = true; wrong++; here++; c.lock(all(), true); c.retrigger(el, 'bad');
        await c.guard(G.retry());
        await (here === 1 ? q.explain : q.brief || q.explain)(cur, e._o, api);
        el.classList.remove('bad'); e.classList.remove('bad');
        if (here === 1) { place(); G.sfx('pop'); await c.nap(450); await c.say(q.reask || REASK); }
        else { guided = true; const r = okBin(); r.classList.add('glow'); c.showHand(r); await c.say(GLOW); }
        st.busy = false; c.open(all());
      });
      bins.forEach(e => { e.onclick = () => pick(e); });
      wireEar(b, st, all, async () => { await q.ask(true); if (q.show) await q.show(cur, api); });
      const items = q.keep ? q.items : G.shuffle(q.items);
      G.shuffle(bins).forEach(e => row.appendChild(e)); c.lock(all(), true);
      for (let i = 0; i < items.length; i++) {
        cur = items[i]; slot.innerHTML = ''; el = G.el('div', 'Q-item in' + (cur.cls ? ' ' + cur.cls : ''), cur.html); slot.appendChild(el);
        bins.forEach(e => { if (e._o.id === cur.bin) e.dataset.ok = '1'; else delete e.dataset.ok; });
        drag(el, { targets: () => bins, can: ready, drop: t => { if (t) pick(t); } });
        const nx = new Promise(r => { onNext = r; });
        if (i === 0) await q.ask(false);
        if (q.show) await q.show(cur, api);
        st.busy = false; c.open(all());
        await c.guard(Promise.race([nx, b.done]));
      }
      slot.innerHTML = '';
      await c.guard(G.cheer());
      if (q.after) await q.after(api);
      return wrong === 0;
    };

    // Tự làm rồi bấm ✔. q.build(host, api) vẽ đồ chơi, gắn nút bằng api.on(el, fn) hoặc api.drag(el, o).
    // q.check() trả true hoặc thông tin lỗi; q.wrong() đặt đồ chơi vào một trạng thái SAI (chỉ để máy thử); q.reset() về ban đầu; q.solve() (async) tự làm đúng cho bé xem; q.ready() (tuỳ) = được bấm ✔ chưa
    x.make = async q => {
      need(q); track(q);
      const host = G.el('div', 'Q-stack'), b = base({ scene: host }), st = { busy: true }, ctl = new Set(); let wrong = 0, guided = false;
      const row = G.el('div', 'K3-cards'); c.main.appendChild(row);
      const okB = G.el('button', 'K3-card Q-ok', '✔'); okB.setAttribute('aria-label', 'Xong');
      const reg = e => { ctl.add(e); e.classList.add('Q-ctl'); }, live = () => [...ctl].filter(e => e.isConnected), all = () => [...live(), okB, b.ear], free = () => !st.busy && !guided;
      const api = {
        host, row, ctl,
        on: (e, fn) => { reg(e); if (st.busy) c.lock([e], true); e.addEventListener('click', b.safe(async () => { if (!free() || e.disabled || c.tooFast(all())) return; G.sfx('pop'); await fn(e); })); return e; },
        drag: (e, o) => { reg(e); drag(e, { ...o, can: () => free() && !e.disabled && (!o.can || o.can()), drop: t => { G.sfx('pop'); o.drop(t); }, tap: o.tap && (() => { if (free()) { G.sfx('pop'); o.tap(); } }) }); return e; },
      };
      q.build(host, api); row.appendChild(okB); c.lock(all(), true);
      x._make = { solve: () => q.solve(true), wrong: () => q.wrong(), ok: okB, get open() { return !st.busy; }, get guided() { return guided; } };
      Q._make = x._make;
      wireEar(b, st, () => guided ? [okB, b.ear] : all(), () => q.ask(true));
      okB.onclick = b.safe(async () => {
        if (st.busy || c.tooFast(guided ? [okB, b.ear] : all())) return;
        if (!guided && q.ready && !q.ready()) { G.sfx('wrong'); c.retrigger(okB, 'bad'); return; }
        G.sfx('tap');
        const r = guided ? true : q.check();
        if (r === true) { st.busy = true; c.hideHand(); okB.classList.remove('glow'); c.lock(all(), true); b.finish(); return; }
        st.busy = true; wrong++; c.lock(all(), true); c.retrigger(okB, 'bad');
        await c.guard(G.retry());
        if (wrong === 1) { await q.explain(r, api); okB.classList.remove('bad'); q.reset(); await c.say(q.reask || 'Con làm lại nhé.'); st.busy = false; c.open(all()); }
        else { if (q.brief) await q.brief(r, api); okB.classList.remove('bad'); q.reset(); await c.say(LOOK); await q.solve(false); guided = true; okB.classList.add('glow'); c.showHand(okB); await c.say(TICK); st.busy = false; c.open([okB, b.ear]); }
      });
      await q.ask(false);
      if (!Q._saidDone) { Q._saidDone = true; await c.say(DONE); }
      st.busy = false; c.open(all());
      await c.guard(b.done); Q._make = null;
      await c.guard(G.cheer());
      if (q.after) await q.after(api);
      return wrong === 0;
    };
    return G.CITY_RUN ? G.CITY_RUN.quest(x, c, def) : x;                 // chơi trong thành phố 3D: chọn, xếp, phân loại bằng cách đi tới đáp án (city_2play.js)
  }

  const lessons = {};
  const Q = G.Q = {
    list: [], AREAS, LEVELS, _make: null,
    add(def) {
      for (const k of ['id', 'area', 'skill', 'title', 'icon', 'who', 'story', 'goals', 'end', 'rounds', 'lines', 'trains', 'bg']) if (def[k] == null) throw new Error(`Nhiệm vụ ${def.id}: thiếu ${k}`);
      for (const k of [def.skill, ...def.trains]) if (!G.learn.SKILLS[k]) throw new Error(`Nhiệm vụ ${def.id}: kỹ năng lạ ${k}`);
      if (!AREAS[def.area]) throw new Error('Mảng lạ: ' + def.area);
      Q.list = Q.list.filter(q => q.id !== def.id); Q.list.push(def);
    },
    mine: () => Q.list.filter(q => G.forKid(q)),            // nhiệm vụ của bé đang chơi
    get: id => Q.list.find(q => q.id === id),
    // nhiệm vụ ở một mức -> bài chạy được (cùng dạng với bài trong G.LESSONS)
    lesson(id, lv) {
      const def = Q.get(id), k = id + lv; if (lessons[k]) return lessons[k];
      const L = K3.make({
        id: 'q_' + id, title: def.title, icon: def.icon, css: CSS + (def.css || ''), bg: def.bg,
        hello: (h, s) => [def.story(h, s), def.goals[lv - 1]], end: def.end, lines: () => def.lines(K3.hero(), K3.sib()),
        cover: def.cover, finale: def.finale, finaleRun: def.finaleRun,
        rounds: c => { Q._saidDone = false; Q._make = null; return def.rounds(extend(c, def, lv), lv); },
      });
      return (lessons[k] = Object.assign(L, { quest: id, level: lv, src: lv === 3 ? 'adv' : 'quest', side: true }));
    },
    phrases: only => [...new Set([REASK, GLOW, DONE, LOOK, TICK, 'Con làm lại nhé.', ...Q.mine().filter(q => !only || q.id === only).flatMap(q => [q.title, ...[1, 2, 3].flatMap(l => Q.lesson(q.id, l).phrases())])].map(G.norm))],
  };
  G.addPhrases(() => Q.phrases());
})();


// ===== Đồ dùng chung cho trò Robot và Vẽ (G.XK) — nạp sau quest_0kit.js, trước các file quest_<id>.js =====
// Màu, hình robot lắp ghép, hai phông nền, và cách chơi "tô theo nét" (XK.trace).
// Lời dặn trong các trò này luôn ngắn, mỗi lần một việc; việc nhiều bước thì hiện từng bước.
(function () {
  const K = '#2b2140', S = G.learn.SUBJECTS;
  S.rb = S.rb || { name: 'Robot', icon: '🤖' }; S.ve = S.ve || { name: 'Vẽ', icon: '🎨' };
  Object.assign(G.learn.SKILLS, {
    'rb.nghe': 'Nghe lệnh, lắp robot', 'rb.lenh': 'Ra lệnh từng bước', 'rb.lap': 'Lệnh lặp lại', 'rb.loi': 'Tìm lệnh sai', 'rb.neu': 'Lệnh nếu, thì', 'rb.mach': 'Mạch điện', 'rb.gach': 'Lắp gạch theo sổ',
    've.net': 'Tô nét, viết chữ', 've.hinh': 'Vẽ từ hình cơ bản', 've.doixung': 'Vẽ nửa đối xứng', 've.noi': 'Nối số thành hình', 've.mau': 'Pha màu',
  });
  const COL = {
    do: { h: '#ff5c6c', t: 'màu đỏ', en: 'red' }, vang: { h: '#ffd23f', t: 'màu vàng', en: 'yellow' }, duong: { h: '#3f8fff', t: 'màu xanh dương', en: 'blue' },
    la: { h: '#4fc46a', t: 'màu xanh lá', en: 'green' }, cam: { h: '#ff9a3d', t: 'màu cam', en: 'orange' }, tim: { h: '#9a63e0', t: 'màu tím', en: 'purple' },
    hong: { h: '#ff9fc8', t: 'màu hồng', en: 'pink' }, nau: { h: '#9a6238', t: 'màu nâu', en: 'brown' }, trang: { h: '#ffffff', t: 'màu trắng', en: 'white' },
    den: { h: '#33303f', t: 'màu đen', en: 'black' }, xam: { h: '#a3a3b0', t: 'màu xám', en: 'grey' }, nhat: { h: '#a9d6ff', t: 'màu xanh nhạt', en: 'light blue' },
  };

  // robot lắp ghép, khung 200x260. r: { head: tron|vuong|tam, hc, eyes 0..3, body: khoá màu | null, base: banh|chan|xich | null, ant 0..2, arm: kep|tay | null }
  const st = `stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const ghost = `fill="#fff" fill-opacity=".45" stroke="#8d80ab" stroke-width="5" stroke-dasharray="10 9"`;
  function robot(r) {
    let o = '';
    const c = k => COL[k].h;
    if (r.base === 'chan') o += `<path d="M78 196V232M122 196V232" stroke-width="14" ${st}/><path d="M58 248h32v-16H70zM110 232v16h32l-12-16z" fill="#ffd23f" ${st}/>`;
    else if (r.base === 'banh') o += `<circle cx="72" cy="224" r="23" fill="#4a4560" ${st}/><circle cx="128" cy="224" r="23" fill="#4a4560" ${st}/><circle cx="72" cy="224" r="8" fill="#ffd23f"/><circle cx="128" cy="224" r="8" fill="#ffd23f"/>`;
    else if (r.base === 'xich') o += `<rect x="42" y="204" width="116" height="44" rx="22" fill="#4a4560" ${st}/>${[66, 100, 134].map(x => `<circle cx="${x}" cy="226" r="10" fill="#c9c4dd"/>`).join('')}`;
    else o += `<rect x="52" y="208" width="96" height="38" rx="16" ${ghost}/>`;
    if (r.arm === 'kep') o += `<path d="M50 142L22 158M150 142L178 158" stroke-width="11" ${st}/><path d="M8 146l14 12-10 16M192 146l-14 12 10 16" fill="none" stroke-width="9" ${st}/>`;
    else if (r.arm === 'tay') o += `<path d="M50 142L20 118M150 142L180 118" stroke-width="11" ${st}/><circle cx="18" cy="112" r="12" fill="#ffd23f" ${st}/><circle cx="182" cy="112" r="12" fill="#ffd23f" ${st}/>`;
    o += r.body ? `<rect x="50" y="122" width="100" height="84" rx="16" fill="${c(r.body)}" ${st}/><rect x="70" y="142" width="60" height="34" rx="9" fill="#fff" fill-opacity=".75"/><path d="M78 160h10l6-9 8 17 6-8h14" fill="none" stroke="${K}" stroke-width="4"/>` : `<rect x="50" y="122" width="100" height="84" rx="16" ${ghost}/>`;
    const ax = r.ant === 2 ? [76, 124] : r.ant === 1 ? [100] : [];
    o += ax.map(x => `<path d="M${x} 40V14" ${st}/><circle cx="${x}" cy="12" r="9" fill="#ff5c6c" stroke-width="5" ${st}/>`).join('');
    const f = r.head ? `fill="${c(r.hc || 'nhat')}" ${st}` : ghost;
    o += r.head === 'tron' ? `<circle cx="100" cy="76" r="45" ${f}/>` : r.head === 'tam' ? `<path d="M100 22L156 118H44Z" ${f}/>` : `<rect x="50" y="34" width="100" height="84" rx="12" ${f}/>`;
    const n = r.eyes || 0, y = r.head === 'tam' ? 84 : 70, d = r.head === 'tam' ? 24 : 29;
    for (let i = 0; i < n; i++) { const x = 100 + (i - (n - 1) / 2) * d; o += `<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="${x + 1}" cy="${y + 1}" r="5.5" fill="${K}"/>`; }
    if (n) o += `<path d="M86 ${y + 21}q14 10 28 0" fill="none" stroke-width="5" ${st}/>`;
    return `<svg viewBox="0 0 200 260">${o}</svg>`;
  }
  const BOT = { head: 'vuong', hc: 'nhat', eyes: 2, body: 'duong', base: 'banh', ant: 1, arm: 'kep' };
  const mine = () => Object.assign({}, BOT, G.LS.get('robot', {}));        // robot bé tự lắp ở Xưởng, dùng lại trong các trò

  const gear = (x, y, r, col) => `<g transform="translate(${x} ${y})" fill="${col}" stroke="${K}" stroke-width="4">${Array.from({ length: 8 }, (_, i) => `<rect x="${-r * .2}" y="${-r * 1.28}" width="${r * .4}" height="${r * .5}" transform="rotate(${i * 45})"/>`).join('')}<circle r="${r}"/><circle r="${r * .4}" fill="#e8f1ff"/></g>`;
  const BG = {
    robot: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe0f5"/><path d="M0 0H1280V70H0Z" fill="#7fa9cf"/><path d="M0 70H1280" stroke="${K}" stroke-width="5"/>${[160, 480, 800, 1120].map(x => `<path d="M${x} 70v26" stroke="${K}" stroke-width="5"/><path d="M${x - 34} 116a34 26 0 0 1 68 0z" fill="#ffe27a" stroke="${K}" stroke-width="4"/>`).join('')}<g opacity=".55">${gear(110, 320, 54, '#9cc3e4')}${gear(196, 258, 34, '#ffd98a')}${gear(1180, 420, 62, '#ffc2a1')}${gear(1106, 340, 32, '#9cc3e4')}</g><path d="M0 640H1280V800H0Z" fill="#8fa3c4"/><path d="M0 640H1280" stroke="${K}" stroke-width="5"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 84 - 20} 676h42l-26 34h-42z" fill="${i % 2 ? '#ffd23f' : '#4a4560'}" opacity=".55"/>`).join('')}</svg>`,
    ve: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffeccd"/>${[['#ffb3c7', 90, 300, 74], ['#b7e3ff', 1180, 430, 86], ['#c8f0b4', 190, 170, 46], ['#ffe07a', 1090, 660, 60], ['#dcc7ff', 1130, 240, 40]].map(([f, x, y, r]) => `<g fill="${f}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r}" cy="${y + r * .5}" r="${r * .38}"/><circle cx="${x - r * .9}" cy="${y + r * .7}" r="${r * .26}"/><circle cx="${x - r * .4}" cy="${y - r}" r="${r * .22}"/></g>`).join('')}<path d="M0 690H1280V800H0Z" fill="#d9a066"/><path d="M0 690H1280" stroke="${K}" stroke-width="5"/>${['#ff5c6c', '#ffd23f', '#3f8fff', '#4fc46a'].map((f, i) => `<g transform="translate(${1000 + i * 62} 770) rotate(${-14 + i * 9})"><path d="M-11 0V-86L0-112 11-86V0Z" fill="${f}" stroke="${K}" stroke-width="4"/><path d="M-6-98L0-112 6-98Z" fill="${K}"/></g>`).join('')}</svg>`,
  };

  const CSS = `
.XK-paper{background:#fff;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K};position:relative;flex:none;overflow:hidden}
.XK-paper svg{display:block;width:100%;height:100%}
.XK-tr{touch-action:none;cursor:crosshair}
.XK-auto .K3-cards{position:absolute;right:-24px;bottom:130px;padding:0}.XK-auto .K3-card.Q-ok{width:120px}.XK-auto .Q-ok{visibility:hidden}.XK-auto .Q-ok.glow{visibility:visible}
.XK-go{animation:XK-go .8s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:center}
@keyframes XK-go{to{transform:scale(1.35)}}
.XK-sw{width:104px;height:104px;border-radius:50%;border:6px solid ${K}}
`;
  const T = { start: 'Nét này bắt đầu từ chấm xanh.', follow: 'Con đi theo mũi tên nhé.', back: 'Con đặt tay vào chấm xanh nhé.' };

  // Tô theo nét. q: { key, label, skill, w, h (khung svg), px (chiều cao trên màn), strokes: [d…], under(k): svg vẽ dưới khi đã xong k nét, over,
  //   mode: 'full' (đường mờ, mũi tên) | 'ends' (bé chọn đầu nào để bắt đầu) | 'dots' (chỉ có chấm), color, width, ask, after }
  // Nhấc tay giữa chừng thì tô tiếp từ chỗ cũ. Chỉ bị tính sai khi bắt đầu nhầm đầu (mode 'ends'), lệch tay không bị phạt.
  function trace(c, q) {
    const W = q.w || 100, H = q.h || 100, mode = q.mode || 'full', wd = q.width || 8, TOL = 10.5;
    let svg, P = [], cur = 0, at = 0, err = null, on = false, last = null, lost = 0, pid = null, hintAt = 0, tp = 0, api, bye = false;
    c.root.classList.add('XK-auto'); G.Q._saidDone = true;                      // tô xong thì tự nhận, không cần bấm ✔
    const okB = () => api.row.querySelector('.Q-ok');
    const live = () => { const m = G.Q._make; return m && m.open && !m.guided && !err && cur < P.length; };
    function paint() {
      P.forEach((p, i) => {
        const full = i < cur, len = full ? p.len : i === cur ? p.pts[at].l : 0;
        p.ink.setAttribute('stroke-dasharray', `${len} 9999`); p.ink.style.opacity = full || (i === cur && at) ? 1 : 0;
        p.track.style.opacity = full ? 0 : mode === 'dots' ? (i === cur ? 1 : .35) : i === cur ? 1 : .45;
      });
      const u = svg.querySelector('.XK-u'); if (q.under) u.innerHTML = q.under(cur);
      const m = svg.querySelector('.XK-m'); m.innerHTML = ''; if (cur >= P.length) return;
      const p = P[cur], a = p.pts[at], z = p.pts[p.pts.length - 1], b = p.pts[Math.min(p.pts.length - 1, at + 13)];
      const sm = p.len < 60 ? .7 : 1, dot = (x, f, go) => `<circle cx="${x.x}" cy="${x.y}" r="${5.6 * sm}" fill="${f}" stroke="${K}" stroke-width="1.4" ${go ? 'class="XK-go"' : ''}/>`;
      const pick = mode === 'ends' && !at && !p.closed && p.len > 12 && !p.told;
      if (pick) { m.innerHTML = dot(a, '#ffd23f', 1) + dot(z, '#ffd23f', 1); return; }
      let g = dot(a, '#3ddc68', 1);
      if (p.len > 12 && at < p.pts.length - 14) { const an = Math.atan2(b.y - p.pts[Math.max(0, at + 9)].y, b.x - p.pts[Math.max(0, at + 9)].x) * 180 / Math.PI; g += `<path d="M-4-5.5L5 0-4 5.5Z" transform="translate(${b.x} ${b.y}) rotate(${an}) scale(${sm})" fill="#ff7a2f" stroke="${K}" stroke-width="1.1" stroke-linejoin="round"/>`; }
      m.innerHTML = g;
    }
    const pos = e => { const m = svg.getScreenCTM().inverse(); return { x: e.clientX * m.a + m.e, y: e.clientY * m.d + m.f }; };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const commit = () => setTimeout(() => { if (!bye && okB() && okB().isConnected) okB().click(); }, Math.max(260, 660 - (performance.now() - tp)));   // nút ✔ bỏ qua mọi chạm trong 0,6 giây đầu, nên đợi đủ rồi mới nộp
    function next() { G.sfx('pop'); on = false; cur++; at = 0; lost = 0; paint(); if (cur >= P.length) commit(); }
    function hint(t) { if (Date.now() - hintAt < 4500) return; hintAt = Date.now(); G.say(t); }
    function step(p) {
      const S = P[cur].pts; let j = -1;
      for (let k = at + 1; k <= Math.min(S.length - 1, at + 13); k++) if (dist(S[k], p) < TOL) j = k;
      if (j > at) { at = j; lost = 0; return at >= S.length - 3; }
      return false;
    }
    function down(e) {
      if (!live() || (on && !e.isPrimary)) return; e.preventDefault(); tp = performance.now();
      const p = pos(e), s = P[cur], z = s.pts[s.pts.length - 1];
      if (dist(p, s.pts[at]) < 15) {
        s.told = true; if (s.pts.length < 5) return next();
        on = true; pid = e.pointerId; last = p; lost = 0; try { svg.setPointerCapture(e.pointerId); } catch (x) {} paint(); return;
      }
      if (mode === 'ends' && !at && !s.closed && !s.told && dist(p, z) < 15) { err = 'start'; commit(); return; }
      G.sfx('tap'); hint(T.back);
    }
    function move(e) {
      if (!on || e.pointerId !== pid || !live()) return;
      for (const ev of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) {
        const p = pos(ev), d = dist(last, p), n = Math.max(1, Math.ceil(d / 2)), was = at;
        for (let i = 1; i <= n; i++) if (step({ x: last.x + (p.x - last.x) * i / n, y: last.y + (p.y - last.y) * i / n })) { next(); return; }
        if (at === was) lost += d; last = p;
      }
      paint(); if (lost > 45) { lost = 0; hint(T.follow); }
    }
    return c.make({
      key: q.key, label: q.label, skill: q.skill,
      build(host, a) {
        api = a; const px = q.px || 590, box = G.el('div', 'XK-paper'); box.style.cssText = `width:${px * W / H}px;height:${px}px`;
        const dash = mode === 'dots' ? `stroke="#8d80ab" stroke-width="3" stroke-dasharray="0 7.5"` : `stroke="#d9d3e8" stroke-width="${wd + 5}"`;
        box.innerHTML = `<svg class="XK-tr" viewBox="0 0 ${W} ${H}">${q.back || ''}<g class="XK-u"></g><g fill="none" stroke-linecap="round" stroke-linejoin="round">${q.strokes.map(d => `<path class="XK-k" d="${d}" ${dash}/>`).join('')}${q.strokes.map(d => `<path class="XK-i" d="${d}" stroke="${q.color || '#3f8fff'}" stroke-width="${wd}"/>`).join('')}</g><g class="XK-m"></g></svg>`;
        host.appendChild(box); svg = box.firstChild;
        const T1 = svg.querySelectorAll('.XK-k'), T2 = svg.querySelectorAll('.XK-i');
        P = q.strokes.map((d, i) => { const e = T1[i], len = e.getTotalLength(), n = Math.max(1, Math.round(len)), pts = Array.from({ length: n + 1 }, (_, k) => { const l = len * k / n, o = e.getPointAtLength(l); return { x: o.x, y: o.y, l }; }); return { track: e, ink: T2[i], len, pts, closed: dist(pts[0], pts[n]) < 12 }; });
        svg.addEventListener('pointerdown', down); svg.addEventListener('pointermove', move);
        for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, e => { if (e.pointerId === pid) on = false; });
        paint();
      },
      ready: () => !!err || cur >= P.length,
      check: () => err || (cur >= P.length ? true : 'start'),
      reset() { err = null; at = 0; if (P[cur]) P[cur].told = true; paint(); },
      async solve(fast) {
        if (!fast) while (cur < P.length) { const n = P[cur].pts.length; for (let k = 0; k < 12; k++) { at = Math.min(n - 1, Math.round(n * k / 12)); paint(); await c.nap(45); } cur++; at = 0; paint(); G.sfx('pop'); await c.nap(120); }
        cur = P.length; at = 0; err = null; paint();
      },
      wrong() { err = 'start'; },
      ask: q.ask,
      explain: async () => { if (P[cur]) P[cur].told = true; paint(); await c.say(T.start); },
      after: async () => { bye = true; c.root.classList.remove('XK-auto'); if (q.after) await q.after(svg); },
    });
  }
  G.XK = { K, COL, robot, BOT, mine, BG, CSS, trace, T, sw: k => `<span class="XK-sw" style="background:${COL[k].h}"></span>`, lines: () => Object.values(T) };
})();


// ===== Gạch của Bum, phần 1 (G.GACH): bộ mẫu, tự chia mẫu thành viên gạch, vẽ gạch — giao diện ở quest_9gach_xuong.js =====
// Mẫu viết bằng khối ô vuông: b(x, y, z, rộng, sâu, cao, màu), lệnh sau đè lệnh trước, màu null là khoét bỏ. +x nhìn sang phải, +y nhìn sang trái (mặt trước), z lên trên.
// Chỉ cần tô khối; tile() tự chia thành gạch thật, viên nào cũng phải nằm trên viên khác hoặc trên đế. Thêm mẫu xong chạy: node tools/gach_test.js
(function () {
  const X = G.XK, K = X.K;
  const SIZES = [[4, 2], [3, 2], [2, 2], [4, 1], [3, 1], [2, 1], [1, 1]];
  // e(x, y, z, hướng): viên mắt; hướng 0 +x, 1 +y, 2 -x, 3 -y
  const MODELS = [
    { id: 'cay', lv: 1, t: 'Cái Cây', f: b => { b(1, 1, 0, 2, 2, 2, 'nau'); b(0, 0, 2, 4, 4, 2, 'la'); b(3, 3, 3, 1, 1, 1, 'do'); b(0, 2, 3, 1, 1, 1, 'do'); b(1, 1, 4, 2, 2, 1, 'la'); } },
    { id: 'vit', lv: 1, t: 'Con Vịt', f: (b, e) => { b(0, 0, 0, 2, 5, 2, 'vang'); b(0, 0, 2, 2, 1, 1, 'vang'); b(0, 3, 2, 2, 2, 2, 'vang'); b(0, 4, 2, 2, 2, 1, 'cam'); e(0, 4, 3, 2); e(1, 4, 3, 0); b(0, 3, 4, 2, 2, 1, 'vang'); } },
    { id: 'nha', lv: 1, t: 'Ngôi Nhà', f: b => { b(0, 0, 0, 4, 4, 2, 'trang'); b(1, 1, 0, 2, 2, 2, null); b(1, 3, 0, 2, 1, 2, 'nau'); b(3, 1, 1, 1, 2, 1, 'nhat'); b(0, 0, 2, 4, 4, 1, 'do'); b(0, 1, 3, 4, 2, 1, 'do'); b(3, 1, 4, 1, 1, 1, 'xam'); } },
    { id: 'oto', lv: 1, t: 'Ô Tô', f: b => { for (const y of [1, 4]) { b(0, y, 0, 1, 1, 1, 'den'); b(2, y, 0, 1, 1, 1, 'den'); } b(1, 1, 0, 1, 4, 1, 'xam'); b(0, 0, 0, 3, 1, 1, 'xam'); b(0, 5, 0, 3, 1, 1, 'xam'); b(0, 0, 1, 3, 6, 1, 'duong'); b(0, 5, 1, 1, 1, 1, 'vang'); b(2, 5, 1, 1, 1, 1, 'vang'); b(0, 1, 2, 3, 3, 1, 'nhat'); b(0, 1, 3, 3, 3, 1, 'duong'); } },
    { id: 'robot', lv: 2, t: 'Robot Reo Vui', f: (b, e) => { for (const x of [1, 4]) { b(x, 0, 0, 2, 3, 1, 'den'); b(x, 0, 1, 2, 2, 2, 'xam'); } b(1, 0, 3, 5, 2, 3, 'duong'); b(3, 1, 4, 1, 1, 1, 'vang'); b(0, 0, 5, 7, 2, 1, 'duong'); for (const x of [0, 6]) { b(x, 0, 6, 1, 2, 1, 'duong'); b(x, 0, 7, 1, 2, 1, 'vang'); } b(2, 0, 6, 3, 2, 2, 'xam'); e(2, 1, 7, 1); e(4, 1, 7, 1); b(3, 0, 8, 1, 1, 2, 'do'); } },
    { id: 'long', lv: 2, t: 'Khủng Long', f: (b, e) => { for (const x of [0, 2]) { b(x, 3, 0, 1, 2, 1, 'la'); b(x, 6, 0, 1, 2, 1, 'la'); } b(0, 2, 1, 3, 7, 2, 'la'); b(1, 0, 0, 1, 2, 1, 'la'); b(1, 0, 1, 1, 3, 1, 'la'); b(0, 7, 3, 3, 2, 2, 'la'); b(0, 7, 5, 3, 4, 2, 'la'); b(1, 7, 5, 1, 4, 1, 'do'); e(0, 9, 6, 2); e(2, 9, 6, 0); for (const y of [2, 4, 6]) b(1, y, 3, 1, 1, 1, 'cam'); b(1, 7, 7, 1, 1, 1, 'cam'); } },
    { id: 'cuuhoa', lv: 2, t: 'Xe Cứu Hoả', f: b => { b(1, 0, 0, 1, 9, 1, 'xam'); b(0, 0, 0, 3, 1, 1, 'xam'); b(0, 8, 0, 3, 1, 1, 'xam'); for (const x of [0, 2]) for (const y of [1, 6]) b(x, y, 0, 1, 2, 1, 'den'); b(0, 0, 1, 3, 9, 1, 'do'); b(0, 8, 1, 1, 1, 1, 'vang'); b(2, 8, 1, 1, 1, 1, 'vang'); b(0, 0, 2, 3, 5, 1, 'trang'); b(0, 0, 3, 3, 5, 1, 'do'); b(0, 6, 2, 3, 3, 1, 'do'); b(0, 6, 3, 3, 3, 1, 'nhat'); b(0, 6, 4, 3, 3, 1, 'do'); b(0, 7, 5, 1, 1, 1, 'duong'); b(2, 7, 5, 1, 1, 1, 'duong'); b(0, 0, 4, 1, 5, 1, 'xam'); b(2, 0, 4, 1, 5, 1, 'xam'); b(1, 1, 4, 1, 1, 1, 'xam'); b(1, 3, 4, 1, 1, 1, 'xam'); } },
    { id: 'tauthuy', lv: 2, t: 'Tàu Thuỷ', f: b => { b(1, 0, 0, 3, 10, 1, 'do'); b(0, 0, 1, 5, 10, 1, 'do'); b(0, 0, 2, 5, 10, 1, 'trang'); b(1, 1, 2, 3, 8, 1, null); b(1, 2, 2, 3, 4, 2, 'vang'); b(3, 3, 3, 1, 2, 1, 'nhat'); b(2, 5, 3, 1, 1, 1, 'nhat'); b(2, 3, 4, 1, 2, 2, 'do'); b(2, 3, 6, 1, 2, 1, 'den'); b(2, 7, 2, 1, 1, 4, 'nau'); b(2, 7, 6, 1, 2, 1, 'cam'); } },
    { id: 'tenlua', lv: 3, t: 'Tàu Vũ Trụ', f: b => { b(2, 2, 0, 2, 2, 1, 'cam'); b(1, 1, 1, 4, 4, 1, 'xam'); for (let z = 2; z < 8; z++) { b(1, 1, z, 4, 4, 1, z === 3 || z === 7 ? 'duong' : 'trang'); b(2, 2, z, 2, 2, 1, null); } b(2, 4, 5, 2, 1, 2, 'nhat'); b(4, 2, 5, 1, 2, 2, 'nhat'); for (const [x, y, w, d] of [[0, 2, 1, 2], [5, 2, 1, 2], [2, 0, 2, 1], [2, 5, 2, 1]]) b(x, y, 0, w, d, 3, 'do'); b(1, 1, 8, 4, 4, 1, 'do'); b(2, 2, 9, 2, 2, 2, 'do'); b(2, 2, 11, 2, 2, 1, 'vang'); } },
    { id: 'voi', lv: 3, t: 'Chú Voi', f: (b, e) => { for (const x of [1, 4]) for (const y of [0, 5]) { b(x, y, 0, 2, 2, 3, 'xam'); b(x, y + 1, 0, 2, 1, 1, 'trang'); } b(1, 0, 3, 5, 7, 3, 'xam'); b(2, 1, 4, 3, 5, 1, null); b(2, 7, 5, 3, 2, 1, 'xam'); b(2, 5, 6, 3, 4, 2, 'xam'); for (const x of [2, 4]) b(x, 6, 5, 1, 4, 1, 'trang'); for (const x of [0, 5]) b(x, 6, 6, 2, 1, 2, 'hong'); e(2, 8, 7, 1); e(4, 8, 7, 1); b(3, 9, 6, 1, 1, 3, 'xam'); b(3, 9, 9, 1, 1, 1, 'nhat'); b(2, 5, 8, 3, 2, 1, 'xam'); b(1, 1, 6, 5, 3, 1, 'do'); b(2, 2, 7, 3, 1, 1, 'vang'); } },
    { id: 'rong', lv: 3, t: 'Rồng Lửa', f: (b, e) => { for (const x of [4, 6]) for (const y of [4, 9]) b(x, y, 0, 1, 2, 2, 'do'); b(4, 4, 2, 3, 8, 2, 'do'); b(5, 1, 0, 1, 2, 2, 'do'); b(5, 0, 2, 1, 4, 1, 'do'); b(5, 0, 3, 1, 1, 1, 'cam'); b(2, 5, 4, 7, 2, 1, 'cam'); for (const [x, y] of [[1, 8], [0, 9]]) { const z = x ? 5 : 6; b(x, 4, z, 2, 3, 1, 'cam'); b(y, 4, z, 2, 3, 1, 'cam'); } b(0, 4, 7, 1, 3, 2, 'vang'); b(10, 4, 7, 1, 3, 2, 'vang'); b(4, 10, 4, 3, 2, 2, 'do'); b(5, 11, 3, 1, 1, 3, 'vang'); b(4, 10, 6, 3, 4, 2, 'do'); b(5, 11, 6, 1, 4, 1, 'cam'); e(4, 13, 7, 2); e(6, 13, 7, 0); b(4, 10, 8, 1, 1, 2, 'vang'); b(6, 10, 8, 1, 1, 2, 'vang'); b(5, 4, 4, 1, 1, 1, 'vang'); b(5, 8, 4, 1, 1, 1, 'vang'); } },
    { id: 'laudai', lv: 3, t: 'Lâu Đài', f: b => {
      b(2, 1, 0, 6, 8, 3, 'xam'); b(1, 2, 0, 8, 6, 3, 'xam'); b(2, 2, 0, 6, 6, 3, null); b(4, 8, 0, 2, 1, 2, 'nau'); for (const i of [3, 6]) { b(i, 1, 3, 1, 1, 1, 'xam'); b(i, 8, 3, 1, 1, 1, 'xam'); b(1, i, 3, 1, 1, 1, 'xam'); b(8, i, 3, 1, 1, 1, 'xam'); }
      for (const x of [0, 7]) for (const y of [0, 7]) { b(x, y, 0, 3, 3, 5, 'trang'); b(x + 1, y + 1, 0, 1, 1, 5, null); b(x + 1, y + 2, 3, 1, 1, 1, 'nhat'); b(x + 2, y + 1, 3, 1, 1, 1, 'nhat'); b(x, y, 5, 3, 3, 1, 'tim'); b(x + 1, y + 1, 6, 1, 1, 1, 'tim'); b(x + 1, y + 1, 7, 1, 1, 1, 'vang'); }
    } },
  ];

  // Robot của trò Đội Robot (quest_9gach_robot.js): lắp theo ba túi, cuts là tầng bắt đầu túi 2 và túi 3. s(loại, x, y, z, rộng, sâu, hướng, màu): viên đặc biệt, để nguyên không chia.
  const ring = (b, x, y, z, w, d, h, c) => { b(x, y, z, w, d, h, c); b(x + 1, y + 1, z, w - 2, d - 2, h, null); };
  const ROBOTS = [
    { id: 'rbtham', lv: 4, t: 'Robot Thám Hiểm', cuts: [3, 6], f: (b, e, s) => {
      for (const y of [1, 4, 7]) { s('banh', 0, y, 0, 1, 2, 2, 'den'); s('banh', 6, y, 0, 1, 2, 0, 'den'); } b(1, 0, 0, 5, 10, 1, 'xam'); b(0, 0, 1, 7, 10, 1, 'cam'); b(0, 0, 2, 7, 10, 1, 'cam'); b(1, 5, 2, 5, 4, 1, 'trang'); s('den', 1, 9, 2, 1, 1, 1, 'vang'); s('den', 5, 9, 2, 1, 1, 1, 'vang');
      ring(b, 1, 0, 3, 5, 5, 3, 'trang'); b(2, 4, 4, 3, 1, 1, 'nhat'); b(1, 0, 5, 5, 5, 1, 'cam'); b(2, 1, 5, 3, 3, 1, null); s('nut', 5, 2, 4, 1, 1, 0, 'do'); b(0, 6, 3, 1, 1, 2, 'xam'); b(6, 6, 3, 1, 1, 2, 'xam'); b(0, 6, 5, 1, 4, 1, 'xam'); b(6, 6, 5, 1, 4, 1, 'xam');
      b(0, 9, 6, 1, 1, 1, 'do'); b(6, 9, 6, 1, 1, 1, 'do'); b(2, 0, 6, 3, 5, 1, 'xam'); b(1, 0, 7, 5, 5, 1, 'duong'); ring(b, 1, 0, 8, 5, 5, 2, 'duong'); s('mat', 2, 4, 8, 1, 1, 1, 'trang'); s('mat', 4, 4, 8, 1, 1, 1, 'trang'); b(1, 0, 10, 5, 5, 1, 'duong'); b(3, 2, 11, 1, 1, 2, 'xam'); b(2, 2, 13, 3, 1, 1, 'vang'); b(3, 2, 14, 1, 1, 1, 'do'); } },
    { id: 'rbcau', lv: 4, t: 'Robot Cần Cẩu', cuts: [4, 8], f: (b, e, s) => {
      for (const y of [0, 2, 4, 6, 8]) { s('banh', 0, y, 0, 1, 2, 2, 'den'); s('banh', 8, y, 0, 1, 2, 0, 'den'); } b(1, 0, 0, 7, 10, 1, 'xam'); for (const x of [0, 7]) b(x, 0, 1, 2, 10, 1, 'den'); b(2, 1, 1, 5, 8, 1, 'xam'); b(0, 0, 2, 9, 10, 1, 'vang'); ring(b, 1, 1, 3, 7, 8, 1, 'vang'); b(1, 4, 3, 1, 2, 1, 'den'); b(7, 4, 3, 1, 2, 1, 'den'); s('den', 1, 9, 3, 1, 1, 1, 'vang'); s('den', 7, 9, 3, 1, 1, 1, 'vang');
      ring(b, 1, 1, 4, 7, 7, 3, 'vang'); b(2, 7, 5, 5, 1, 1, 'nhat'); b(1, 2, 5, 1, 4, 1, 'den'); b(7, 2, 5, 1, 4, 1, 'den'); s('nut', 7, 6, 4, 1, 1, 0, 'do'); b(1, 1, 7, 7, 7, 1, 'cam'); b(3, 3, 7, 3, 3, 1, null); for (const x of [0, 8]) { b(x, 3, 7, 1, 4, 1, 'cam'); }
      for (const x of [0, 8]) { b(x, 6, 8, 1, 1, 1, 'xam'); b(x, 6, 9, 1, 1, 1, 'do'); } ring(b, 2, 3, 8, 5, 5, 3, 'xam'); s('mat', 3, 7, 9, 1, 1, 1, 'trang'); s('mat', 5, 7, 9, 1, 1, 1, 'trang'); b(2, 3, 11, 5, 5, 1, 'vang'); b(3, 1, 8, 3, 2, 4, 'den'); b(3, 1, 12, 3, 3, 1, 'cam'); for (let i = 0; i < 4; i++) b(4, 3 + i * 2, 13 + i, 1, 4, 1, 'cam'); b(4, 1, 12, 1, 5, 1, 'cam'); b(4, 12, 17, 1, 1, 1, 'do'); } },
    { id: 'rbkhong', lv: 4, max: 6, t: 'Robot Khổng Lồ', cuts: [6, 13], f: (b, e, s) => {
      for (const x of [2, 8]) { b(x, 1, 0, 4, 6, 1, 'den'); ring(b, x, 1, 1, 4, 4, 4, 'xam'); b(x, 1, 3, 4, 4, 1, 'duong'); b(x + 1, 2, 3, 2, 2, 1, null); s('nut', x + 1, 4, 3, 1, 1, 1, 'vang'); } b(2, 1, 5, 10, 4, 1, 'den');
      for (let z = 6; z < 13; z++) ring(b, 2, 1, z, 10, 4, 1, z < 8 ? 'xam' : 'do'); b(5, 4, 9, 4, 1, 2, 'trang'); s('den', 6, 4, 10, 1, 1, 1, 'vang'); s('den', 7, 4, 10, 1, 1, 1, 'vang'); b(2, 1, 12, 10, 4, 1, 'do');
      for (const x of [0, 12]) { b(x, 1, 8, 2, 4, 1, 'do'); b(x, 2, 9, 2, 6, 1, 'duong'); b(x, 5, 10, 2, 3, 2, 'vang'); b(x, 1, 10, 2, 2, 3, 'do'); b(x, 1, 9, 2, 1, 1, 'do'); }
      for (const x of [0, 10]) b(x, 0, 13, 4, 5, 1, 'duong'); b(4, 1, 13, 6, 4, 1, 'den'); b(5, 1, 14, 4, 4, 1, 'xam'); b(4, 0, 15, 6, 5, 1, 'duong'); ring(b, 4, 0, 16, 6, 5, 3, 'duong'); b(5, 4, 16, 4, 1, 1, 'trang'); s('mat', 5, 4, 17, 1, 1, 1, 'trang'); s('mat', 8, 4, 17, 1, 1, 1, 'trang'); b(4, 0, 19, 6, 5, 1, 'duong'); for (const x of [4, 9]) b(x, 2, 20, 1, 1, 3, 'vang'); b(6, 1, 20, 2, 4, 1, 'do'); } },
  ];
  const at = (x, y, z) => x + ',' + y + ',' + z;
  // khối ô -> danh sách gạch [{ x, y, z, w, d, c, eye? }] theo thứ tự lắp; cùng mẫu luôn ra cùng kết quả
  function tile(m) {
    if (m.bricks) return m;
    const vox = new Map(), fix = [], set = (x, y, z, v) => (v ? vox.set(at(x, y, z), Object.assign({ x, y, z }, v)) : vox.delete(at(x, y, z)));
    m.f((x, y, z, w, d, h, c) => { for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) for (let k = 0; k < h; k++) set(x + i, y + j, z + k, c && { c }); }, (x, y, z, eye) => set(x, y, z, { c: 'trang', eye }), (k, x, y, z, w, d, eye, c) => { const o = { x, y, z, w, d, c, eye, k }; fix.push(o); for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) set(x + i, y + j, z, { c, fix: o }); });
    const V = [...vox.values()]; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const H = Math.max(...V.map(v => v.z)) + 1, out = [];
    for (let z = 0; z < H; z++) {
      const A = V.filter(v => v.z === z), L = A.filter(v => !v.fix), hold = v => !z || vox.has(at(v.x, v.y, z - 1)), S = fix.filter(o => o.z === z); let best = null;
      // ô càng xa chỗ có gạch đỡ thì càng được lo trước
      const far = new Map(L.map(v => [v, hold(v) ? 0 : Math.min(9, ...L.filter(u => u.c === v.c && hold(u)).map(u => Math.abs(u.x - v.x) + Math.abs(u.y - v.y)))]));
      for (let tries = 0; tries < 24 || (best.bad && tries < 400); tries++) {
        const free = new Map(L.map(v => [at(v.x, v.y, z), v])), res = []; let bad = 0;
        const order = L.map(v => [-far.get(v), rnd() + (v.x + v.y) * .15, v]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[2]);
        for (const v of order) {
          if (!free.has(at(v.x, v.y, z))) continue;
          let pick = null;
          for (const [p, q] of v.eye == null ? SIZES.filter(q => q[0] * q[1] <= (m.max || 8)) : [[1, 1]]) for (const [w, d] of p === q ? [[p, q]] : rnd() < .5 ? [[p, q], [q, p]] : [[q, p], [p, q]]) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) {
            const cs = []; for (let a = 0; a < w; a++) for (let b = 0; b < d; b++) cs.push(free.get(at(v.x - i + a, v.y - j + b, z)));
            if (cs.some(c => !c || c.c !== v.c || c.eye !== v.eye) || !cs.some(hold)) continue;
            const score = w * d + rnd() * .5; if (!pick || score > pick.s) pick = { s: score, cs, b: { x: v.x - i, y: v.y - j, z, w, d, c: v.c, ...(v.eye == null ? {} : { eye: v.eye }) } };
          }
          if (!pick) { bad++; free.delete(at(v.x, v.y, z)); continue; }
          pick.cs.forEach(c => free.delete(at(c.x, c.y, z))); res.push(pick.b);
        }
        const s = bad * 1000 + res.length; if (!best || s < best.s) best = { s, res, bad };
      }
      for (const o of S) if (!A.some(v => v.fix === o && hold(v))) best.bad++;
      if (best.bad) console.error(`Mẫu gạch ${m.id}: tầng ${z} có ${best.bad} ô không có gì đỡ`);
      out.push(...[...best.res, ...S].sort((a, b) => a.x + a.y - b.x - b.y || a.x - b.x));
    }
    const nx = Math.min(...out.map(b => b.x)) - 1, ny = Math.min(...out.map(b => b.y)) - 1; out.forEach(b => { b.x -= nx; b.y -= ny; });
    m.W = Math.max(...out.map(b => b.x + b.w)) + 1; m.D = Math.max(...out.map(b => b.y + b.d)) + 1; m.H = H; m.bricks = out;
    // trang sổ: mỗi trang chỉ gồm gạch cùng một tầng, đặt viên nào trước cũng được
    const per = [0, 1, 2, 4, 5][m.lv]; m.pages = [];
    for (let z = 0, i = 0; z < H; z++) { const L = out.filter(b => b.z === z), n = Math.ceil(L.length / per); for (let p = 0; p < n; p++) { const k = Math.ceil(L.length * (p + 1) / n) - Math.ceil(L.length * p / n); m.pages.push([i, i + k]); i += k; } }
    return m;
  }

  // ---------- vẽ. cam = { a: nửa bề ngang một ô, ox, oy, v: 0..3 góc nhìn, W, D }
  const RISE = 1.2, mix = (h, t, k) => { const n = parseInt(h.slice(1), 16), m = parseInt(t.slice(1), 16), f = s => Math.round(((n >> s) & 255) * (1 - k) + ((m >> s) & 255) * k); return `rgb(${f(16)},${f(8)},${f(0)})`; };
  const shades = {}, shade = (c, dim) => shades[c + dim] || (shades[c + dim] = (() => { const h = X.COL[c].h, base = dim ? .5 : 0, m = k => { const s = mix(h, ...k); if (!dim) return s; const [r, g, b] = s.match(/\d+/g).map(v => Math.round(v * (1 - base) + 238 * base)); return `rgb(${r},${g},${b})`; }; return { top: m(['#ffffff', .22]), l: m(['#ffffff', 0]), r: m(['#1a1230', .2]), s: m(['#1a1230', .1]), e: dim ? 'rgba(43,33,64,.28)' : c === 'den' ? '#0c0a14' : mix(h, '#1a1230', .62) }; })());
  const turn = (b, v, W, D) => { let r = { ...b }; for (; v > 0; v--) { r = { ...r, x: r.y, y: W - r.x - r.w, w: r.d, d: r.w, ...(r.eye == null ? {} : { eye: (r.eye + 3) % 4 }) };[W, D] = [D, W]; } return r; };
  const P = (cam, x, y, z) => { let W = cam.W, D = cam.D; for (let v = cam.v || 0; v > 0; v--) { [x, y] = [y, W - x];[W, D] = [D, W]; } return [cam.ox + (x - y) * cam.a, cam.oy + (x + y) * cam.a / 2 - z * cam.a * RISE]; };
  // đặt máy nhìn sao cho cả đế và chiều cao H nằm gọn trong w x h
  function fit(w, h, W, D, H, v = 0, pad = 8) {
    const a = Math.min((w - pad * 2) / (W + D), (h - pad * 2) / ((W + D) / 2 + (H + .3) * RISE + .5)), odd = v % 2, L = odd ? W : D, hh = a * ((W + D) / 2 + (H + .3) * RISE + .5);
    return { a, v, W, D, ox: w / 2 + (L - (odd ? D : W)) * a / 2, oy: (h - hh) / 2 + (H + .3) * a * RISE };
  }
  // o.dim(b): vẽ nhạt; o.hot(b): viền sáng; o.base: có đế; o.alpha
  function draw(g, bricks, cam, o = {}) {
    const { a, ox, oy, v = 0 } = cam, h = a * RISE, W = v % 2 ? cam.D : cam.W, D = v % 2 ? cam.W : cam.D, p = (x, y, z) => [ox + (x - y) * a, oy + (x + y) * a / 2 - z * h];
    const poly = (pts, f) => { g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = f; g.lineWidth = .8; g.stroke(); };
    const seg = (q, r, col, w) => { g.beginPath(); g.moveTo(...q); g.lineTo(...r); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
    const stud = (x, y, z, s, up) => { const [cx, cy] = p(x + .5, y + .5, z), rx = a * .56, ry = a * .28; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); g.lineTo(cx - rx, cy - up); g.ellipse(cx, cy - up, rx, ry, 0, Math.PI, 0, true); g.lineTo(cx + rx, cy); g.closePath(); g.fillStyle = s.s; g.fill(); g.strokeStyle = s.e; g.lineWidth = Math.max(.6, a * .045); g.stroke(); g.beginPath(); g.ellipse(cx, cy - up, rx, ry, 0, 0, 7); g.fillStyle = s.top; g.fill(); g.stroke(); };
    g.save(); g.lineJoin = g.lineCap = 'round'; if (o.alpha) g.globalAlpha = o.alpha;
    if (o.base) { const t = .35; poly([p(0, D, 0), p(W, D, 0), p(W, D, -t), p(0, D, -t)], '#5f9e52'); poly([p(W, 0, 0), p(W, D, 0), p(W, D, -t), p(W, 0, -t)], '#4c8542'); poly([p(0, 0, 0), p(W, 0, 0), p(W, D, 0), p(0, D, 0)], '#8fce7d'); const s = { s: '#74b563', e: 'rgba(40,90,40,.45)', top: '#9ad888' }; for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) stud(i, j, 0, s, a * .1); }
    const m = new Map(), cells = [];
    for (const b0 of bricks) { const b = turn(b0, v, cam.W, cam.D), t = { b, s: shade(b.c, o.dim && o.dim(b0) ? 1 : 0), hot: !!(o.hot && o.hot(b0)) }; for (let i = 0; i < b.w; i++) for (let j = 0; j < b.d; j++) { const q = { x: b.x + i, y: b.y + j, z: b.z, t }; cells.push(q); m.set(at(q.x, q.y, q.z), t); } }
    cells.sort((q, r) => q.x + q.y - r.x - r.y || q.z - r.z);
    for (const { x, y, z, t } of cells) {
      const s = t.s, has = (i, j, k) => m.get(at(x + i, y + j, z + k)), same = (i, j) => has(i, j, 0) === t, ew = t.hot ? Math.max(2.4, a * .17) : Math.max(.8, a * .075), ec = t.hot ? (/^(do|cam|hong)$/.test(t.b.c) ? '#1f3fd6' : '#ff6a00') : s.e;
      const A = p(x, y, z + 1), B = p(x + 1, y, z + 1), C = p(x + 1, y + 1, z + 1), E = p(x, y + 1, z + 1), B0 = p(x + 1, y, z), C0 = p(x + 1, y + 1, z), E0 = p(x, y + 1, z);
      const fl = !has(0, 1, 0), fr = !has(1, 0, 0), ft = !has(0, 0, 1);
      if (fl) { poly([E, C, C0, E0], s.l); seg(E0, C0, ec, ew); if (!same(-1, 0)) seg(E, E0, ec, ew); if (!same(1, 0)) seg(C, C0, ec, ew); seg(E, C, ec, ew); }
      if (fr) { poly([B, C, C0, B0], s.r); seg(B0, C0, ec, ew); if (!same(0, -1)) seg(B, B0, ec, ew); if (!same(0, 1)) seg(C, C0, ec, ew); seg(B, C, ec, ew); }
      if (ft) { poly([A, B, C, E], s.top); if (!same(0, -1)) seg(A, B, ec, ew); if (!same(-1, 0)) seg(A, E, ec, ew); if (!same(1, 0)) seg(B, C, ec, ew); if (!same(0, 1)) seg(E, C, ec, ew); stud(x, y, z + 1, s, a * .24); }
      if (t.b.eye != null && ((t.b.eye === 1 && fl && !same(1, 0)) || (t.b.eye === 0 && fr && !same(0, 1)))) {                 // hình in giữa mặt gạch: mắt, bánh xe, đèn, nút
        const left = t.b.eye === 1, n = left ? t.b.w : t.b.d, c1 = left ? p(x + 1 - n / 2, y + 1, z + .5) : p(x + 1, y + 1 - n / 2, z + .5), dot = (rx, ry, f, dx = 0, dy = 0) => { g.beginPath(); g.ellipse(a * dx, a * dy, a * rx, a * ry, 0, 0, 7); g.fillStyle = f; g.fill(); };
        g.save(); g.transform(1, left ? .5 : -.5, 0, 1, ...c1);
        if (t.b.k === 'banh') { dot(.56, .58, '#0c0a14'); dot(.44, .46, '#4a4560'); dot(.22, .23, '#d9d5e8'); dot(.08, .09, '#4a4560'); } else if (t.b.k === 'den') { dot(.38, .48, '#b87a00'); dot(.32, .41, '#fffbd0'); dot(.12, .15, '#ffffff', -.08, -.12); } else if (t.b.k === 'nut') { dot(.34, .43, '#2b2140'); dot(.25, .32, '#ffe14a'); } else { dot(.3, .4, '#1d1730'); dot(.1, .1, '#fff', -.08, -.14); }
        g.restore();
      }
    }
    g.restore();
  }
  // khung vẽ nét gấp đôi cho màn hình tablet
  const canvas = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.style.width = w + 'px'; c.style.height = h + 'px'; c._g = c.getContext('2d'); c._g.scale(2, 2); if (fn) fn(c._g, w, h); return c; };
  // hình cả mẫu, và hình một viên rời
  const photo = (m, w, h, v = 0) => { tile(m); return canvas(w, h, g => draw(g, m.bricks, fit(w, h, m.W, m.D, m.H, v), { base: true })); };
  const piece = (b, a) => { const w = (b.w + b.d) * a + 8, h = (b.w + b.d) * a / 2 + a * (RISE + .35) + 8; return canvas(w, h, g => draw(g, [{ ...b, x: 0, y: 0, z: 0 }], { a, ox: 4 + b.d * a, oy: 4 + a * (RISE + .3), v: 0, W: b.w, D: b.d })); };
  G.GACH = { MODELS, ROBOTS, SIZES, RISE, tile, draw, fit, P, canvas, photo, piece, turn };
})();


// ===== Đội Robot: lắp robot lớn theo ba túi gạch, mỗi túi cho robot thêm một khả năng, rồi ra lệnh cho chính robot đó làm nhiệm vụ =====
// Túi 1 (chân): đi, rẽ. Túi 2 (tay): thêm lệnh tay, mỗi robot một kiểu (nhặt pin, bắc cầu, đập đá). Túi 3 (đầu): thêm lệnh lặp.
// Bản đồ nhiệm vụ tự sinh từ một chương trình mẫu nên luôn giải được; bài lệnh lặp được kiểm là không đủ chỗ nếu viết từng lệnh.
// Lưu ở G.LS 'doirb' = { id robot: [sao của 6 nhiệm vụ] }; gạch đã lắp nằm trong 'gach' (quest_9gach_xuong.js). Sổ học: q_doirobot:<việc>-<nhiệm vụ>, kỹ năng rb.lenh và rb.lap.
(function () {
  const A = G.GACH, K = G.XK.K, DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], nap = ms => new Promise(r => setTimeout(r, ms));
  const ACT = { rbtham: 'pin', rbcau: 'cau', rbkhong: 'da' }, ICON = { F: '⬆️', L: '↩️', R: '↪️', pin: '✋', cau: '🧱', da: '👊' }, NAME = { F: 'Đi tới', L: 'Rẽ trái', R: 'Rẽ phải', pin: 'Nhặt', cau: 'Bắc cầu', da: 'Đập đá' };
  const T = {
    hub: 'Con chọn một robot để lắp nhé.', b0: 'Con lắp chân cho robot nhé.', b1: 'Con lắp thân và tay cho robot nhé.', b2: 'Con lắp đầu cho robot nhé.', d1: 'Robot có chân rồi! Bây giờ robot biết đi.', d2: 'Robot có tay rồi! Robot làm được nhiều việc hơn.', d3: 'Robot có đầu rồi! Robot nhớ được lệnh lặp.',
    go: 'Con ra lệnh cho robot về đích nhé.', pin: 'Con cho robot nhặt hết pin rồi về đích nhé.', cau: 'Con cho robot bắc cầu qua nước nhé.', da: 'Con cho robot đập đá để mở đường nhé.', loop: 'Con chạm nút lặp, rồi thả lệnh vào trong nhé.', lock: 'Con làm ô đang sáng trước nhé.', none: 'Con chọn lệnh cho robot trước nhé.',
    eOut: 'Robot sắp đi ra ngoài.', eBlock: 'Robot bị chặn đường rồi.', eWater: 'Phía trước là nước.', eRock: 'Phía trước có đá.', ePin: 'Còn pin chưa nhặt.', eGoal: 'Robot chưa tới đích.', eAct: 'Chỗ này chưa cần dùng tay.', fix: 'Con sửa lệnh đang nháy nhé.', more: 'Con thêm lệnh nữa nhé.', demo: 'Con xem robot làm mẫu nhé.', again: 'Bây giờ con thử lại nhé.', full: 'Hết chỗ rồi. Con dùng lệnh lặp nhé.', full2: 'Hết chỗ rồi. Con bỏ bớt lệnh nhé.', win: 'Robot làm được rồi!', free: 'Nhiệm vụ mới đây!', all: 'Con xây xong cả đội robot rồi! Con giỏi như kỹ sư!',
  };

  // ---------- nhiệm vụ. ms = { n: cạnh bản đồ, s: { x, y, d }, goal: ô, block, soft (nước hoặc đá nứt), pins: tập ô, act, sol, max: số chỗ đặt lệnh, loop }; ô = y * n + x
  const flat = p => p.flatMap((c, i) => (typeof c === 'string' ? [[c, [i]]] : Array.from({ length: c.n }, (_, k) => c.b.map((q, j) => [q, [i, j], k])).flat())), size = p => p.reduce((t, c) => t + (typeof c === 'string' ? 1 : 1 + c.b.length), 0);
  const begin = ms => ({ x: ms.s.x, y: ms.s.y, d: ms.s.d, pins: new Set(ms.pins), soft: new Set(ms.soft) });
  // làm một lệnh trên st; trả về tên lỗi hoặc null
  function step(ms, st, op) {
    if (op === 'L') { st.d = (st.d + 3) % 4; return null; } if (op === 'R') { st.d = (st.d + 1) % 4; return null; }
    const x = st.x + DX[st.d], y = st.y + DY[st.d], out = x < 0 || y < 0 || x >= ms.n || y >= ms.n, k = y * ms.n + x;
    if (op === 'A') { if (ms.act === 'pin') return st.pins.delete(st.y * ms.n + st.x) ? null : 'eAct'; return !out && st.soft.delete(k) ? null : 'eAct'; }
    if (out) return 'eOut'; if (ms.block.has(k)) return 'eBlock'; if (st.soft.has(k)) return ms.act === 'cau' ? 'eWater' : 'eRock'; st.x = x; st.y = y; return null;
  }
  const won = (ms, st) => st.y * ms.n + st.x === ms.goal && !st.pins.size;
  function run(ms, prog) { const st = begin(ms), out = []; for (const [op, at, k] of flat(prog)) { const e = step(ms, st, op); out.push({ op, at, k, x: st.x, y: st.y, d: st.d, e }); if (e) return { out, e }; if (won(ms, st)) return { out, ok: true }; } return { out, e: st.y * ms.n + st.x === ms.goal ? 'ePin' : 'eGoal', end: true }; }
  // số lệnh ít nhất khi không dùng lặp, dò tới lim lệnh
  function shortest(ms, lim) {
    const key = s => [s.x, s.y, s.d, [...s.pins].join('.'), [...s.soft].join('.')].join(); let L = [begin(ms)]; const seen = new Set([key(L[0])]);
    for (let n = 1; n <= lim; n++) { const N = []; for (const s of L) for (const op of ['F', 'L', 'R', 'A']) { const t = { ...s, pins: new Set(s.pins), soft: new Set(s.soft) }; if (step(ms, t, op)) continue; if (won(ms, t)) return n; const k = key(t); if (!seen.has(k)) { seen.add(k); N.push(t); } } L = N; } return lim + 1;
  }
  const R = n => Math.floor(Math.random() * n), pick = a => a[R(a.length)];
  // mức 0..5 như thứ tự nhiệm vụ của robot; hạng 0..2 là robot thứ mấy
  function make(act, lv, rank) {
    const n = lv < 2 ? 4 + (rank > 0) : 5 + (rank > 0), pin = act === 'pin';
    for (let t = 0; t < 6000; t++) {
      let sol; const turn = () => pick(['L', 'R']);
      if (lv < 4) {
        const segs = [2, 3, 3, 4][lv]; sol = []; let acts = [0, 0, 1, 2][lv]; for (let i = 0; i < segs; i++) { if (i) sol.push(turn()); const m = 1 + R(lv < 2 ? 3 : 2), at = acts > 0 && (segs - i <= acts || Math.random() < .6) ? R(m) : -1; for (let j = 0; j < m; j++) { if (!pin && j === at) sol.push('A'); sol.push('F'); if (pin && j === at) sol.push('A'); } if (at >= 0) acts--; } if (acts || (pin && sol[sol.length - 1] === 'A')) continue;
      } else {
        const go = pin ? ['F', 'A'] : ['A', 'F'], w = turn(), z = w === 'L' ? 'R' : 'L', body = pick(lv === 4 ? [go, ['F', w, 'F', z], ['F', ...go]] : [[...go, w, 'F', z], ['F', ...go, w], [...go, w, ...go, z], ['F', 'F', ...go, w]]), k = body.length > 4 ? 2 + R(2) : lv === 4 && body.length < 4 ? 3 + R(2) : 2 + R(2);
        sol = [...(lv === 5 && Math.random() < .5 ? pick([['F'], ['L'], ['R'], ['F', turn()]]) : []), { n: k, b: body }, ...(body[body.length - 1] !== 'F' || Math.random() < .3 ? ['F'] : [])];
      }
      // đi thử trên bản đồ trống để biết ô nào là đường, pin, nước hay đá nứt
      const st = { x: R(n), y: R(n), d: R(4) }, s = { ...st }, path = [st.y * n + st.x], pins = new Set(), soft = new Set(); let bad = false; const ops = flat(sol);
      for (let i = 0; i < ops.length && !bad; i++) {
        const op = ops[i][0]; if (op === 'L') st.d = (st.d + 3) % 4; else if (op === 'R') st.d = (st.d + 1) % 4;
        else { const x = st.x + DX[st.d], y = st.y + DY[st.d], k = y * n + x, here = st.y * n + st.x; if (op === 'A' && pin) { bad = pins.has(here); pins.add(here); continue; } if (x < 0 || y < 0 || x >= n || y >= n || path.includes(k)) { bad = true; break; } if (op === 'A') { soft.add(k); continue; } st.x = x; st.y = y; path.push(k); }
      }
      if (bad || path.length < 4) continue; const goal = path[path.length - 1]; if (pins.has(goal) || pins.has(path[0])) continue;
      const block = new Set(); for (let k = 0; k < n * n; k++) if (!path.includes(k)) { const q = Math.random(); if (q < .28) block.add(k); else if (!pin && lv > 1 && q < .42) soft.add(k); }
      const loop = lv > 3, cost = size(sol), ms = { n, s, goal, block, soft, pins, act, sol, loop, max: loop ? cost + 1 : cost + 3 }; if (ms.max > 12) continue;
      const short = shortest(ms, loop ? ms.max : cost); if (loop ? short <= ms.max : short < cost - 2 || short < [4, 6, 7, 9][lv] - 1) continue;
      return ms;
    }
    return null;
  }

  // ---------- màn hình
  const CSS = `
#xuong .d-w{flex:1;min-height:0;display:flex;gap:18px}
#xuong .d-w .x-c canvas,#xuong .d-v canvas,#xuong .d-m canvas{background:none;border:0;box-shadow:none;border-radius:0}
#xuong .d-w .x-c{font-size:30px}#xuong .d-w .x-c small{font-size:24px}
#xuong .d-v{width:500px;flex:none;border-radius:30px;background:#eaf5ff;border:6px solid ${K};display:flex;align-items:center;justify-content:center}
#xuong .d-s{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
#xuong .d-s button{border-radius:28px;border:5px solid ${K};background:#fffaf0;box-shadow:0 7px 0 rgba(43,33,64,.35);font-size:24px;font-weight:900;line-height:1.15;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:${K}}
#xuong .d-s .i{font-size:64px;line-height:1.1}#xuong .d-s small{font-size:20px;min-height:24px}
#xuong .d-s .bag{background:#ffe0b0}#xuong .d-s .lock{opacity:.4}#xuong .d-s .hot{background:#ffe680;animation:spotb .9s ease-in-out infinite}
#xuong .d-m{flex:1;min-width:0;position:relative}#xuong .d-m canvas{position:absolute;left:0;top:0}
#xuong .d-p{width:438px;flex:none;display:flex;flex-direction:column;gap:12px}
#xuong .d-q{flex:1;min-height:0;background:#fffaf0;border:6px solid ${K};border-radius:28px;padding:12px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
#xuong .d-c{width:74px;height:74px;border-radius:20px;border:4px solid ${K};background:#cfe6ff;font-size:42px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center;flex:none}
#xuong .d-c.A{background:#ffd9a8}#xuong .d-c.slot{border-style:dashed;opacity:.3;background:none}#xuong .d-c.on{background:#ffe14a;transform:scale(1.1)}#xuong .d-c.err{background:#ff9aa5;animation:d-bl .5s infinite alternate}@keyframes d-bl{to{background:#fff}}
#xuong .d-l{display:flex;flex-wrap:wrap;gap:6px;background:#d8c4ff;border:4px solid ${K};border-radius:24px;padding:6px;max-width:100%;box-sizing:border-box}#xuong .d-l.cur{box-shadow:0 0 0 6px #9a63e0}
#xuong .d-l .n{background:#9a63e0;color:#fff;font-size:27px;font-weight:900;width:92px}#xuong .d-l .x{background:#fff;font-size:26px;width:50px}
#xuong .d-k{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#xuong .d-k button{height:92px;border-radius:22px;border:5px solid ${K};background:#cfe6ff;box-shadow:0 5px 0 rgba(43,33,64,.35);font-size:42px;line-height:1.05;padding:0;color:${K}}#xuong .d-k small{display:block;font-size:16px;font-weight:900}
#xuong .d-k .A{background:#ffd9a8}#xuong .d-k .P{background:#d8c4ff}#xuong .d-k .P.cur{box-shadow:0 0 0 6px #9a63e0}
#xuong .d-g{display:flex;gap:10px}#xuong .d-g button{height:92px;border-radius:24px;border:5px solid ${K};background:#fffaf0;font-size:42px;flex:1;box-shadow:0 5px 0 rgba(43,33,64,.35);padding:0}#xuong .d-g .go{flex:2.4;background:#7ed957;font-size:50px}
#xuong .d-p.lock button{pointer-events:none}#xuong .d-p.lock .d-k{opacity:.5}
`;
  const btn = (...a) => G.xuong.btn(...a), frame = (t, back, ...m) => { if (!document.getElementById('d-css')) { const s = G.el('style', '', CSS); s.id = 'd-css'; document.head.appendChild(s); } return A.frame(t, back, ...m); };
  const stars = id => { const s = (G.LS.get('doirb', {}) || {})[id]; return Array.isArray(s) ? s : []; };
  // số túi đã lắp xong
  const bags = m => { A.tile(m); const s = A.load().m[m.id] || {}; return s.done ? 3 : m.cuts.filter(z => (s.n || 0) >= m.bricks.filter(b => b.z < z).length).length; };
  const built = (m, k) => (k > 2 ? m.bricks : m.bricks.filter(b => b.z < m.cuts[k - 1]));
  const STEPS = [['b', 0], ['m', 0], ['m', 1], ['b', 1], ['m', 2], ['m', 3], ['b', 2], ['m', 4], ['m', 5]];
  const nextStep = m => { const b = bags(m), s = stars(m.id); return STEPS.findIndex(([k, i]) => (k === 'b' ? b <= i : !s[i])); };

  function team() {
    const f = frame('🦾 Đội Robot', G.xuong.open), w = G.el('div', 'd-w'); f.append(w); const jobs = [];
    for (const m of A.ROBOTS) { const c = btn('x-c', `<div style="height:430px;display:flex;align-items:center"></div>${m.t}<small></small>`, m.t, () => robot(m)); w.append(c); jobs.push(() => { A.tile(m); const i = nextStep(m); c.firstChild.append(A.photo(m, 380, 430)); c.lastChild.textContent = i < 0 ? '⭐ Xong' : `🧱 ${m.bricks.length} · ${i}/${STEPS.length}`; }); }
    const go = () => { if (!w.isConnected || !jobs.length) return; jobs.shift()(); setTimeout(go, 0); }; go(); G.say(T.hub);
  }
  function robot(m, said) {
    const at = nextStep(m), k = bags(m), s = stars(m.id), f = frame(m.t, team), w = G.el('div', 'd-w'), v = G.el('div', 'd-v'), g = G.el('div', 'd-s'); w.append(v, g); f.append(w);
    const o = { W: m.W, D: m.D }; v.append(k ? A.canvas(480, 560, c => A.draw(c, built(m, k), A.fit(480, 560, o.W, o.D, m.H, 0, 10), { base: true })) : A.photo(m, 480, 560)); if (!k) v.firstChild.style.opacity = .35;
    STEPS.forEach(([t, i], j) => { const open = at < 0 || j <= at, done = at < 0 || j < at, bag = t === 'b', b = btn((bag ? 'bag' : '') + (j === at ? ' hot' : '') + (open ? '' : ' lock'), `<span class="i">${!open ? '🔒' : bag ? '🎒' : ['🏁', '🏁', ICON[ACT[m.id]], ICON[ACT[m.id]], '🔁', '🔁'][i]}</span>${bag ? 'Túi ' + (i + 1) : 'Nhiệm vụ ' + (i + 1)}<small>${bag ? (done ? '✔' : '') : '⭐'.repeat(s[i] || 0)}</small>`, bag ? 'Túi ' + (i + 1) : 'Nhiệm vụ ' + (i + 1), () => { if (!open) { G.say(T.lock); return; } if (!bag) { mission(m, i); return; } if (done && k > i && !(k === 3 && i === 0)) { G.sfx('pop'); return; } bag_(m); }); g.append(b); });
    if (at < 0) f.querySelector('.x-h b').after(btn('', '🎲', 'Nhiệm vụ mới', () => mission(m, 6)));
    // chỉ có ở bản chơi thử: bố bấm để qua bước đang sáng, khỏi phải lắp hết mới xem được nhiệm vụ
    if (window.BUM_TRIAL && at >= 0) f.querySelector('.x-h b').after(btn('', '⏩', 'Qua bước này', () => {
      const [t, i] = STEPS[at]; if (t === 'm') { const all = G.LS.get('doirb', {}) || {}, x = stars(m.id); for (let j = 0; j <= i; j++) x[j] = x[j] || 1; all[m.id] = x; G.LS.set('doirb', all); } else { const g = A.load(); g.m[m.id] = i > 1 ? { n: 0, done: 1 } : { n: built(m, i + 1).length, w: [] }; G.LS.set('gach', g); }
      G.stop(); robot(m);
    }));
    G.say(said || (at < 0 ? [m.t, T.free] : STEPS[at][0] === 'b' ? [m.t, T['b' + STEPS[at][1]]] : m.t));
  }
  const bag_ = m => A.build(m, { back: () => robot(m), bag: k => { G.sfx('win'); G.burst(); robot(m, T['d' + k]); } });

  function mission(m, i) {
    const act = ACT[m.id], rank = A.ROBOTS.indexOf(m), lv = i > 5 ? pick([3, 4, 5, 5]) : i, ms = make(act, lv, rank) || make(act, 1, rank), n = ms.n, have = Math.min(3, Math.max(1, i > 5 ? 3 : 1 + (i >> 1))), body = built(m, Math.max(have, bags(m)));
    const goal = ms.pins.size ? T.pin : lv > 1 ? T[act] : T.go, f = frame(i > 5 ? '🎲 Nhiệm vụ mới' : `🏁 Nhiệm vụ ${i + 1}`, () => robot(m), btn('', '🔊', 'Nghe lại', () => G.say(ms.loop ? [goal, T.loop] : goal)));
    const w = G.el('div', 'd-w'), host = G.el('div', 'd-m'), P = G.el('div', 'd-p'), Q = G.el('div', 'd-q'), keys = G.el('div', 'd-k'), ctl = G.el('div', 'd-g'); P.append(Q, keys, ctl); w.append(host, P); f.append(w);
    let prog = [], cur = null, busy = false, fails = 0, err = null, on = null;
    const wide = host.clientWidth, high = host.clientHeight, cam = A.fit(wide, high, n * 2, n * 2, 3.2, 0, 38), at = (x, y, z = 0) => A.P(cam, x * 2 + 1, y * 2 + 1, z), a = cam.a;
    const rh = (g, x, y, col, k = .94) => { const c = at(x, y); g.beginPath(); g.moveTo(c[0], c[1] - a * k); g.lineTo(c[0] + 2 * a * k, c[1]); g.lineTo(c[0], c[1] + a * k); g.lineTo(c[0] - 2 * a * k, c[1]); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(43,33,64,.35)'; g.lineWidth = 2; g.stroke(); };
    // robot nhỏ: bốn hướng, dựng một lần. Mặt trước mẫu nhìn về +y (hướng 1)
    const sc = a * 2.6 / (Math.max(m.W, m.D) - 2), V = [1, 0, 3, 2].map(v => { const L = (m.W + m.D) * sc + 8, H = (m.W + m.D) * sc / 2 + m.H * sc * A.RISE + 12, c0 = { a: sc, v, W: m.W, D: m.D, ox: 0, oy: 0 }, q = A.P(c0, m.W / 2, m.D / 2, 0), cx = L / 2, cy = H - (m.W + m.D) * sc / 4 - 6; return { cx, cy, L, H, c: A.canvas(L, H, g => A.draw(g, body, { ...c0, ox: cx - q[0], oy: cy - q[1] })) }; });
    const ground = A.canvas(wide, high, g => { A.draw(g, [], cam, { base: true }); rh(g, ms.goal % n, Math.floor(ms.goal / n), '#ffe14a'); for (const k of ms.block) rh(g, k % n, Math.floor(k / n), (k * 7 + n) % 3 ? '#8d8a9c' : '#4c8f47'); }), c = A.canvas(wide, high); host.append(ground, c);
    // vật cản nhỏ, đứng giữa ô, để không che robot ở ô phía sau; nền ô tô màu cho rõ là không đi được
    const deco = new Map([...ms.block].map(k => { const b = { x: k % n * 2 + .5, y: Math.floor(k / n) * 2 + .5, w: 1, d: 1 }; return [k, (k * 7 + n) % 3 ? [{ ...b, z: 0, c: 'xam' }] : [{ ...b, z: 0, c: 'la' }]]; }));
    const text = (g, t, p, s, dy = 0) => { g.font = `${s}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(t, p[0], p[1] + dy); };
    let st = begin(ms), pos = { ...st, h: 0 };
    function paint() {
      const g = c._g; g.clearRect(0, 0, wide, high);
      for (const k of ms.soft) { const x = k % n, y = Math.floor(k / n), has = st.soft.has(k); if (act === 'cau') { rh(g, x, y, '#4aa8ff'); if (has) text(g, '🌊', at(x, y), a * .8); else rh(g, x, y, '#b57a48', .8); } }
      const L = []; for (const [k, b] of deco) L.push([k % n + Math.floor(k / n), () => A.draw(g, b, cam)]);
      if (act === 'da') for (const k of st.soft) { const x = k % n, y = Math.floor(k / n); L.push([x + y, () => { rh(g, x, y, '#ff9a3d'); text(g, '🪨', at(x, y), a * 1.45, -a * .35); }]); }
      for (const k of st.pins) { const x = k % n, y = Math.floor(k / n); L.push([x + y, () => text(g, '🔋', at(x, y), a * 1.25, -a * .45)]); }
      L.push([ms.goal % n + Math.floor(ms.goal / n) - .1, () => text(g, '🏁', at(ms.goal % n, Math.floor(ms.goal / n)), a * 1.3, -a * .6)]);
      L.push([pos.x + pos.y + .05, () => { const s = V[pos.d], p = at(pos.x, pos.y); g.fillStyle = 'rgba(30,40,30,.25)'; g.beginPath(); g.ellipse(p[0], p[1], a * 1.3, a * .65, 0, 0, 7); g.fill(); g.drawImage(s.c, p[0] - s.cx, p[1] - s.cy - pos.h, s.L, s.H); }]);
      L.sort((p, q) => p[0] - q[0]).forEach(p => p[1]());
      // mũi tên chỉ hướng robot sắp đi, vẽ sau cùng để không bị che
      if (!busy) { const x = st.x + DX[st.d], y = st.y + DY[st.d], p = at(st.x, st.y), q = at(x, y), t = .9; g.save(); g.translate(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t); g.transform((q[0] - p[0]) / (2 * a), (q[1] - p[1]) / (2 * a), (p[0] - q[0]) / (2 * a), (q[1] - p[1]) / (2 * a), 0, 0); g.beginPath(); g.moveTo(a * .5, 0); g.lineTo(-a * .2, a * .55); g.lineTo(-a * .2, -a * .55); g.closePath(); g.fillStyle = '#ff6a00'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); g.restore(); }
    }
    const move = (to, ms_, hop) => new Promise(r => { const from = { ...pos }, t0 = performance.now(), go = t => { if (!f.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / ms_)); pos.x = from.x + (to.x - from.x) * k; pos.y = from.y + (to.y - from.y) * k; pos.h = Math.sin(k * Math.PI) * hop; if (k > .4) pos.d = to.d; paint(); if (k < 1) requestAnimationFrame(go); else r(); }; requestAnimationFrame(go); });

    function show() {
      Q.innerHTML = ''; const chip = (op, path, del) => { const b = btn('d-c ' + op, op === 'A' ? ICON[act] : ICON[op], op === 'A' ? NAME[act] : NAME[op], () => { if (busy) return; err = null; del(); show(); }); const s = JSON.stringify(path); b.classList.toggle('on', s === on); b.classList.toggle('err', s === err); return b; };
      prog.forEach((p, i) => { if (typeof p === 'string') { Q.append(chip(p, [i], () => prog.splice(i, 1))); return; }
        const d = G.el('div', 'd-l' + (cur === p ? ' cur' : '')); d.append(btn('d-c n', '🔁' + p.n, 'Số lần lặp', () => { if (busy) return; err = null; p.n = p.n > 4 ? 2 : p.n + 1; cur = p; show(); })); p.b.forEach((q, j) => d.append(chip(q, [i, j], () => p.b.splice(j, 1)))); if (cur === p && size(prog) < ms.max) d.append(G.el('div', 'd-c slot')); d.append(btn('d-c x', '✖', 'Bỏ lệnh lặp', () => { if (busy) return; prog.splice(i, 1); cur = null; err = null; show(); })); Q.append(d); });
      for (let k = size(prog); k < ms.max; k++) Q.append(G.el('div', 'd-c slot')); const lp = keys.querySelector('.P'); if (lp) lp.classList.toggle('cur', !!cur); P.classList.toggle('lock', busy);
    }
    const room = k => { if (size(prog) + k <= ms.max) return true; G.sfx('wrong'); G.say(ms.loop && !prog.some(p => p.b) ? T.full : T.full2); return false; };
    const key = (cls, icon, name, fn) => keys.append(btn(cls, `${icon}<small>${name}</small>`, name, () => { if (!busy) { err = null; fn(); show(); } })), add = op => () => { if (room(1)) (cur ? cur.b : prog).push(op); };
    for (const op of ['L', 'F', 'R']) key('', ICON[op], NAME[op], add(op)); if (have > 1) key('A', ICON[act], NAME[act], add('A')); if (have > 2) key('P', '🔁', 'Lặp', () => { if (cur) { cur = null; return; } if (room(2)) { cur = { n: 2, b: [] }; prog.push(cur); } }); keys.style.gridTemplateColumns = `repeat(${keys.children.length},1fr)`;
    ctl.append(btn('', '🗑️', 'Bỏ hết lệnh', () => { if (busy) return; prog = []; cur = null; err = null; show(); }), btn('go', '▶️', 'Chạy', play));

    async function drive(p) {                 // chạy chương trình p từ đầu, trả về kết quả
      st = begin(ms); pos = { x: st.x, y: st.y, d: st.d, h: 0 }; paint(); await nap(250); const r = run(ms, p);
      for (const o of r.out) {
        if (!f.isConnected) return null; on = JSON.stringify(o.at); show();
        if (o.e) { G.sfx('wrong'); const q = { ...pos }; for (const k of [.12, -.12, .08, 0]) await move({ x: q.x + DX[q.d] * k, y: q.y + DY[q.d] * k, d: q.d }, 80, 0); break; }
        step(ms, st, o.op); G.sfx(o.op === 'A' ? 'pop' : 'tap'); await move({ x: o.x, y: o.y, d: o.d }, o.op === 'F' ? 420 : 330, o.op === 'F' ? a * .18 : o.op === 'A' ? a * .7 : a * .3); await nap(60);
      }
      if (!f.isConnected) return null; on = null; return r;
    }
    const home = () => { st = begin(ms); pos = { x: st.x, y: st.y, d: st.d, h: 0 }; };
    async function play() {
      if (busy) return; if (!size(prog) || !flat(prog).length) { G.say(T.none); return; }
      G.stop(); cur = null; err = null; busy = true; show(); G.learn.q(`q_doirobot:${act}-${lv}`, { skill: ms.loop ? 'rb.lap' : 'rb.lenh', label: `${m.t}, nhiệm vụ ${i > 5 ? 'mới' : i + 1}`, src: 'adv' });
      const r = await drive(prog); if (!r) return;
      if (r.ok) { if (fails) G.learn.answer(false); G.learn.answer(true); const s = fails ? (fails < 3 ? 2 : 1) : 3; return win(s); }
      fails++; err = r.end ? null : JSON.stringify(r.out[r.out.length - 1].at); show(); await G.say([T[r.e], r.end ? T.more : T.fix]); if (!f.isConnected) return;
      if (fails % 3 === 0) { const mine = prog; await G.say(T.demo); if (!f.isConnected) return; prog = ms.sol; err = null; if (!(await drive(prog))) return; await nap(700); if (!f.isConnected) return; prog = mine; G.say(T.again); }
      home(); busy = false; show(); paint();
    }
    async function win(s) {
      if (i < 6) { const all = G.LS.get('doirb', {}) || {}, x = stars(m.id); for (let j = 0; j < i; j++) x[j] = x[j] || 1; x[i] = Math.max(x[i] || 0, s); all[m.id] = x; G.LS.set('doirb', all); }
      G.sfx('win'); G.burst(); G.addStars(1); for (let k = 0; k < 3; k++) await move({ ...pos }, 300, a); if (!f.isConnected) return;
      const every = A.ROBOTS.every(q => nextStep(q) < 0), next = btn('x-tl', '✔', 'Xong', () => robot(m)); next.style.cssText = 'position:absolute;right:8px;bottom:8px;width:150px;height:120px;background:#7ed957;font-size:70px;color:#fff'; host.append(next, Object.assign(G.el('div', '', '⭐'.repeat(s)), { style: 'position:absolute;left:0;right:0;top:0;text-align:center;font-size:76px' })); G.say(i === 5 && every ? [T.win, T.all] : T.win);
    }
    A._ms = { ms, get prog() { return prog; }, get busy() { return busy; }, get fails() { return fails; } };       // cho máy thử
    show(); paint(); G.say(ms.loop ? [goal, T.loop] : goal);
  }
  Object.assign(A, { team, robot, _make: make, _run_: run, _size: size, _flat: flat });
  G.addPhrases(() => [...Object.values(T)], 'bum');
})();

