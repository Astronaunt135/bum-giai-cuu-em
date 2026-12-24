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
          put('seed', ''); put('root', `<g class="PL-dn">${P[k].under || root2}</g>`); put('plant', `<g class="PL-up">${P[k].g}</g>`); note(262, .9, 'sine', .25, 784); await c.nap(1000);
          put('fruit', P[k].f); G.sfx('star'); await c.nap(600); put('fx', '');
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
      // chạm vào phần cây: bỏ ở cây đầu để cả lượt không quá 2 phút
      c.nth = (c.nth || 0) + 1;
      if (lv && c.nth > 1) {
        const parts = { [P[k].nm]: P[k].box, leaves: P[k].lf, ...(P[k].under ? {} : { roots: ROOTBOX }) }, ask = G.shuffle(Object.keys(parts))[0];
        const bs = Object.keys(parts).map(n => { const b = G.el('button', 'PL-t'), r = parts[n]; b._k = n; b.style.cssText = `left:${r[0] + 20}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`; box.appendChild(b); return b; });
        // ngọn cà chua cũng là lá: chạm vào ngọn tính như chạm chỗ lá
        if (P[k].top) { const r = P[k].top, d = G.el('div'); d.style.cssText = `position:absolute;left:${r[0] + 20}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`; d.onclick = () => bs.find(b => b._k === 'leaves').click(); d.onpointerup = e => { if (!e.isPrimary) d.onclick(); }; box.appendChild(d); }
        await c.choose(ask, bs, [EN(`Touch the ${ask}!`)], { q: null, soft: true, wrong: j => [EN(`The ${j}!`)] });
        await c.say(EN(`The ${ask}!`)); bs.forEach(b => b.remove());
      }
      s.classList.add('PL-joy'); put('fx', `<g class="PL-fly"><g class="PL-flap">${T('scale(.8)', A.butterfly)}</g></g>`); G.burst();
      await c.good(k, first); await c.say([EN(P[k].en), P[k].done]); await c.nap(700);
      return first;
    },
  });
})();


// ===== Trò của Bean: đồ nào cần điện, và ai được cắm điện (be_power) =====
// Bé chỉ chọn đồ và bấm nút bật trên bảng. Cắm điện luôn là việc của mẹ gấu; ổ điện trên màn không bấm được, không kéo được.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_dien': 'Đồ dùng điện và an toàn' });
  const N = '', T = (t, a) => `<g transform="${t}">${a}</g>`, W = S.replace(K, '#fff'), thin = S.replace('"3"', '"2"'), fat7 = S.replace('"3"', '"7"');
  const box = (x, y, w, h, r, f, s = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s}/>`;
  const on = s => `<g class="PW-on" opacity="0">${s}</g>`, anim = (c, s) => `<g class="PW-${c}">${s}</g>`;   // phần chỉ hiện khi đồ đang chạy; phần chuyển động khi đang chạy
  const blade = a => p('M50 36Q36 26 41 10Q56 4 59 18Q58 30 50 36z', '#5bb8f5', `${thin} transform="rotate(${a} 50 36)"`);
  const steam = (x, i) => `<g class="PW-steam" style="animation-delay:${-i * .4}s">${p(`M${x} 18q-6-6 0-11t0-11`, 'none', S.replace('"3"', '"5"').replace(K, '#b9c6d8'))}</g>`;
  Object.assign(A, {
    // ---------- cần điện
    PW_lamp: on(el(50, 48, 58, 50, '#ffef9a', 'opacity=".75"')) + p('M46 52h8v36h-8z', '#c98a4b') + p('M26 94q2-12 24-12t24 12z', '#c98a4b') + p('M34 10H66L84 54H16z', '#ff8f7a') + on(p('M34 10H66L84 54H16z', '#ffe45c')) + p('M22 44h56', 'none', S.replace(K, '#fff')) + on(p('M50 0v-9M14 14l-8-6M86 14l8-6M6 38h-9M94 38h9', 'none', S.replace('"3"', '"5"').replace(K, '#ffb400'))),
    PW_fan: p('M45 66h10v22H45z', '#e8eef7') + p('M22 95q2-11 28-11t28 11z', '#e8eef7') + el(50, 36, 35, 35, '#fff') + anim('spin fan', blade(0) + blade(120) + blade(240)) + el(50, 36, 35, 35, 'none') + el(50, 36, 24, 24, 'none', 'stroke="#2b2140" stroke-width="1.4" opacity=".5"') + p('M50 1v70M15 36h70M25 11l50 50M75 11l-50 50', 'none', 'stroke="#2b2140" stroke-width="1.4" opacity=".5"') + el(50, 36, 7, 7, '#ff5a7a') + on(p('M91 20q8 5 0 10t0 10M100 14q9 6 0 13t0 13t0 13', 'none', S.replace(K, '#5bb8f5'))),
    PW_tv: p('M42 78h16v10H42z', '#5d6a8c') + p('M26 88h48v7H26z', '#5d6a8c') + box(2, 14, 96, 66, 7, '#3b4260') + box(9, 21, 82, 52, 3, '#59648a', thin) + p('M18 32l12-5M18 40l22-9', 'none', W.replace('"3"', '"4"') + ' opacity=".45"') + on(box(9, 21, 82, 52, 3, '#a9e6ff', thin) + p('M10 60q20-12 42-4t38-4v20H10z', '#8bdc6a', N) + el(78, 32, 7, 7, '#ffd23f', N) + anim('bop', T('translate(28 25) scale(.44)', A.duck))),
    PW_fridge: p('M30 92v5M70 92v5', 'none', S.replace('"3"', '"7"')) + box(22, 3, 56, 90, 8, '#bfe6f5') + p('M22 34h56') + p('M30 14v12M30 44v20', 'none', S.replace('"3"', '"5"').replace(K, '#5d7f96')) + p('M64 12q6 0 7 6', 'none', W)
      + on(box(26, 37, 48, 53, 4, '#fff7c2', thin) + p('M26 63h48', 'none', thin.replace(K, '#9cc7d8')) + T('translate(29 39) scale(.23)', A.milk) + T('translate(52 40) scale(.21)', A.apple) + T('translate(29 66) scale(.22)', A.orange) + T('translate(51 65) scale(.23)', A.cake) + p('M76 36l22 7v52l-22-4z', '#a5d6ea') + p('M92 56v18', 'none', S.replace('"3"', '"4"').replace(K, '#5d7f96'))),
    PW_washer: box(12, 5, 76, 89, 8, '#f4f7fc') + p('M12 25h76') + el(26, 15, 5, 5, '#ffd23f', thin) + box(56, 10, 24, 10, 4, '#7ddc8a', thin) + el(50, 59, 29, 29, '#c5cfde') + el(50, 59, 22, 22, '#8fd6ff', thin) + anim('spin wash', p('M36 48l9-5l6 5l-4 15l-13-2z', '#ff5a7a', thin) + p('M54 62l12-6l3 10l-8 10l-10-5z', '#ffd23f', thin) + p('M55 42l10 5l-3 8l-9-4z', '#fff', thin)) + p('M35 52q3-9 11-12', 'none', W) + on([[34, 74, 4], [44, 77, 5], [55, 77, 4], [64, 73, 5]].map(a => el(a[0], a[1], a[2], a[2], '#fff', 'opacity=".9"')).join('')),
    PW_cooker: on(steam(38, 0) + steam(50, 1) + steam(62, 2)) + p('M20 90v5M80 90v5', 'none', fat7) + p('M10 50H90V80Q90 92 78 92H22Q10 92 10 80z', '#fff') + p('M10 50Q12 22 50 22t40 28z', '#ff6b5e') + p('M30 30Q34 12 50 12t20 18', 'none', S.replace('"3"', '"9"')) + p('M30 30Q34 12 50 12t20 18', 'none', S.replace('"3"', '"4"').replace(K, '#fff')) + p('M10 50h80', 'none', S.replace('"3"', '"5"')) + box(43, 45, 14, 10, 3, '#c9d2e0', thin) + box(26, 60, 48, 25, 7, '#3b4260', thin) + box(32, 65, 20, 15, 3, '#8fd6b0', thin) + p('M36 70h4v5M44 70v5h4', 'none', thin) + el(63, 72, 6, 6, '#c9d2e0', thin) + on(box(32, 65, 20, 15, 3, '#b8ffcf', thin) + p('M36 70h4v5M44 70v5h4', 'none', thin) + el(63, 72, 6, 6, '#ff9f1c', thin)),
    PW_vacuum: anim('suck', p('M34 56Q26 8 58 10Q70 12 72 22', 'none', S.replace('"3"', '"11"')) + p('M34 56Q26 8 58 10Q70 12 72 22', 'none', S.replace('"3"', '"6"').replace(K, '#9aa6bd')) + p('M70 20L84 82', 'none', S.replace('"3"', '"10"')) + p('M70 20L84 82', 'none', S.replace('"3"', '"5"').replace(K, '#ffd23f')) + p('M68 94q0-13 14-13h8q10 0 10 13z', '#5d6a8c') + p('M4 84V68q2-20 26-20t26 20v16z', '#ff5a5a') + p('M14 62q4-7 13-7', 'none', W.replace('"3"', '"4"')) + el(16, 86, 9, 9, '#3b4260') + el(45, 86, 9, 9, '#3b4260') + el(16, 86, 3, 3, '#fff', N) + el(45, 86, 3, 3, '#fff', N) + el(38, 68, 6, 6, '#7ddc8a', thin)),
    PW_blender: p('M26 94q-2-22 8-26h32q10 4 8 26z', '#8a7bd8') + el(50, 82, 6.5, 6.5, '#c9d2e0', thin) + on(el(50, 82, 6.5, 6.5, '#7dff8a', thin)) + p('M24 16h52l-9 52H33z', '#eaf8ff') + T('translate(32 32) scale(.2)', A.apple) + T('translate(48 38) scale(.24)', A.orange) + T('translate(34 46) scale(.22)', A.banana) + on(p('M27 32q12-6 23 0t23 0l-6 36H33z', '#ff8fb8', thin) + anim('bop', p('M36 44q14 8 28 0M38 56q12 7 24 0', 'none', W.replace('"3"', '"4"')))) + p('M24 16h52l-9 52H33z', 'none') + p('M22 8h56v9H22z', '#8a7bd8') + p('M74 24q18 0 15 16q-2 12-19 12', 'none', S.replace('"3"', '"5"')),
    // ---------- không cần điện
    PW_book: p('M50 26Q30 12 6 20V80Q30 72 50 86Q70 72 94 80V20Q70 12 50 26z', '#ff7a5c') + p('M50 26Q32 16 13 22V72Q32 67 50 78Q68 67 87 72V22Q68 16 50 26z', '#fffaf0') + p('M50 26v52') + T('translate(20 30) scale(.24)', A.apple) + p('M20 60q12-2 22 3M58 38q10-5 22-4M58 48q10-5 22-4M58 58q10-5 22-4', 'none', S.replace(K, '#a79ab8')),
    PW_spoon: p('M46 50h8l3 42q-7 7-14 0z', '#c3cbdb') + el(50, 30, 19, 26, '#dde3ee') + el(50, 31, 12, 18, '#b4bed1', N) + p('M39 24q3-9 9-11', 'none', W),
    PW_chair: p('M26 60v34M74 60v34', 'none', S.replace('"3"', '"10"')) + p('M26 60v34M74 60v34', 'none', S.replace('"3"', '"5"').replace(K, '#c98a4b')) + box(24, 6, 52, 50, 9, '#e3ab68') + box(35, 16, 30, 28, 6, '#fff3df', thin) + p('M18 54h64l6 14H12z', '#ffb84d'),
    PW_sock: p('M34 6h32v46q14 10 22 20q6 18-14 20q-18 0-36-22q-6-8-4-20z', '#7f9cff') + p('M34 6h32v13H34z', '#fff') + p('M88 72q6 18-14 20q-6 0-12-3q0-16 26-17z', '#ff7a9a') + p('M34 32h32M34 44h32', 'none', W.replace('"3"', '"5"')),
    PW_broom: p('M50 2v52', 'none', S.replace('"3"', '"10"')) + p('M50 2v52', 'none', S.replace('"3"', '"5"').replace(K, '#c98a4b')) + p('M38 54h24l14 40q-26 6-52 0z', '#ffd76b') + p('M36 52h28v10H36z', '#ff5a5a') + p('M42 66l-6 26M50 66v28M58 66l6 26', 'none', S.replace(K, '#c9912a')),
    PW_bucket: p('M18 36Q22 2 50 2t32 34', 'none', S.replace('"3"', '"4"')) + p('M14 36h72l-10 58H24z', '#4fc2b0') + el(50, 36, 36, 9, '#8fd6ff') + p('M34 36q8-4 16 0t16 0', 'none', W) + p('M24 58q4 20 6 28', 'none', W.replace('"3"', '"5"')),
    PW_cup: p('M72 38q22-2 20 18q-2 18-24 18', 'none', S.replace('"3"', '"9"')) + p('M72 38q22-2 20 18q-2 18-24 18', 'none', S.replace('"3"', '"4"').replace(K, '#ffb84d')) + p('M14 24h60v52q0 16-16 16H30q-16 0-16-16z', '#ffb84d') + el(44, 24, 30, 8, '#fff3df') + p('M44 70q-15-10-10-17q5-4 10 3q5-7 10-3q5 7-10 17z', '#fff', N),
    // biển nhắc: không chạm tay
    PW_no: el(50, 50, 46, 46, '#fff') + p('M34 56V34q4-5 8 0v-9q4-5 8 0v-2q4-5 8 1v12q4-4 8 1v24q-2 16-16 16q-10 0-15-9L25 56q2-8 9 0z', '#ffd0a0', thin) + p('M42 34v14M50 25v23M58 36v12', 'none', thin) + p('M19 19L81 81', 'none', S.replace('"3"', '"9"').replace(K, '#f03a3a')) + el(50, 50, 44, 44, 'none', S.replace('"3"', '"9"').replace(K, '#f03a3a')) + el(50, 50, 49, 49, 'none', thin),
  });
  // cần điện: [tiếng Anh, câu tiếng Việt, mức, đồ gần giống về công dụng nhưng không cần điện]
  const E = {
    lamp: ['lamp', 'Đèn sáng nhờ có điện.', 0], fan: ['fan', 'Quạt quay nhờ có điện.', 0], tv: ['TV', 'Tivi chạy bằng điện.', 0], fridge: ['fridge', 'Tủ lạnh chạy bằng điện.', 0],
    washer: ['washing machine', 'Máy giặt chạy bằng điện.', 1, 'bucket'], cooker: ['rice cooker', 'Nồi cơm điện chạy bằng điện.', 1, 'spoon'], vacuum: ['vacuum cleaner', 'Máy hút bụi chạy bằng điện.', 2, 'broom'], blender: ['blender', 'Máy xay chạy bằng điện.', 2, 'cup'],
  };
  const X = {
    book: ['a book', 'Sách', 0, 'PW_book'], ball: ['a ball', 'Quả bóng', 0, 'ball'], spoon: ['a spoon', 'Cái thìa', 0, 'PW_spoon'],
    chair: ['a chair', 'Cái ghế', 1, 'PW_chair'], sock: ['a sock', 'Chiếc tất', 1, 'PW_sock'], cup: ['a cup', 'Cái cốc', 1, 'PW_cup'],
    broom: ['a broom', 'Cái chổi', 2, 'PW_broom'], bucket: ['a bucket', 'Cái xô', 2, 'PW_bucket'],
  };
  const WHO = { baby: ['the baby', 'Em bé không được chạm ổ điện.', 'fam_baby'], cat: ['the cat', 'Mèo không được chạm ổ điện.', 'cat'] };
  const ASK = [EN('Which one needs electricity?')], SAFE = ['Ổ điện không phải đồ chơi. Con không chạm vào nhé.', EN('Who can plug it in?')], GROWN = [EN('Ask a grown-up!'), 'Cần cắm điện thì con gọi ba mẹ.'];
  const PLUG = EN('Mummy plugs it in.'), TURN = EN('Turn it on!'), TIP = 'Con bấm nút xanh nhé.', ALL = EN('They all need electricity!');
  const told = k => (k === 'safe' ? GROWN : [EN(`The ${E[k][0]} needs electricity!`), E[k][1]]);
  const wrong = j => (WHO[j] ? [EN(`That's ${WHO[j][0]}.`), WHO[j][1]] : [EN(`That's ${X[j][0]}.`), `${X[j][1]} không cần điện.`]);
  const art = k => (E[k] ? 'PW_' + k : X[k] ? X[k][3] : k === 'mummy' ? 'fam_mummy' : WHO[k][2]);

  // ---------- căn phòng, khung 1000x400: bốn chỗ để đồ, xếp từ phải sang trái để mẹ không đi ngang trước đồ đã chạy
  const SX = i => 196 + (3 - i) * 200, FLOOR = 352, Z = 152;
  const socket = (x, y) => T(`translate(${x} ${y})`, box(-22, -26, 44, 52, 9, '#fff') + box(-14, -17, 28, 34, 7, '#eef2f8', thin) + el(-6, 0, 2.6, 5, K, N) + el(6, 0, 2.6, 5, K, N));
  const room = `<svg viewBox="0 0 1000 400"><rect x="4" y="4" width="992" height="392" rx="34" fill="#ffeccb" ${S.replace('"3"', '"6"')}/>${Array.from({ length: 12 }, (_, i) => p(`M${60 + i * 80} 10V312`, 'none', 'stroke="#ffe0b0" stroke-width="16"')).join('')}${p('M7 312H993V362Q993 393 962 393H38Q7 393 7 362z', '#d99a5b', N)}${p('M7 312H993', 'none', S.replace('"3"', '"8"').replace(K, '#fff'))}${p('M7 318H993', 'none', thin)}
${T('translate(266 24)', box(0, 0, 110, 86, 8, '#bfe9ff') + p('M3 64q28-24 54-8t50-6v30q0 3-4 3H6q-3 0-3-4z', '#8bdc6a', N) + el(82, 24, 10, 10, '#ffd23f', N) + box(0, 0, 110, 86, 8, 'none', S.replace('"3"', '"6"').replace(K, '#fff')) + p('M55 0v86', 'none', S.replace('"3"', '"5"').replace(K, '#fff')) + box(-3, -3, 116, 92, 10, 'none', thin))}
${[0, 1, 2, 3].map(i => socket(SX(i) + 26, 130)).join('')}</svg>`;
  const mum = () => `<svg viewBox="0 0 110 190">${p('M34 160v24M66 160v24', 'none', S.replace('"3"', '"15"'))}${p('M34 160v24M66 160v24', 'none', S.replace('"3"', '"9"').replace(K, '#d99a5c'))}${p('M10 97L2 166q48 14 96 0L90 97z', '#9a68dc')}${p('M10 98h80v6H10z', '#9a68dc', N)}${el(26, 146, 5, 5, '#ffd6f2', N)}${el(50, 128, 5, 5, '#ffd6f2', N)}${el(74, 148, 5, 5, '#ffd6f2', N)}${A.fam_mummy}<g class="PW-arm">${p('M84 96Q96 112 92 134', 'none', S.replace('"3"', '"19"'))}${p('M84 96Q96 112 92 134', 'none', S.replace('"3"', '"13"').replace(K, '#9a68dc'))}${el(92, 137, 9, 9, '#d99a5c')}</g></svg>`;
  const cord = `<svg viewBox="0 0 200 400" class="PW-cord">${p('M66 332Q22 350 14 290T26 136', 'none', 'stroke="#2b2140" stroke-width="7" stroke-linecap="round" pathLength="100" class="PW-line"')}<g class="PW-plug">${box(14, 116, 24, 30, 7, '#5d6a8c')}</g></svg>`;

  // chờ bé bấm một nút; ngồi yên thì nhắc tối đa hai lần, bấm 🔊 thì đọc lại
  const press = (c, b, ask, tip) => c.guard(new Promise((ok, no) => {
    let busy = true, at = 0, t = 0, nags = 0;
    const open = () => { clearTimeout(t); if (nags < 2) t = setTimeout(() => { if (!c.alive() || busy) return; nags++; hear([].concat(ask, tip)); }, 7000); busy = false; b.dataset.count = 1; c.lock([b, c.ear], false); at = performance.now(); };
    const shut = () => { clearTimeout(t); busy = true; delete b.dataset.count; c.lock([b, c.ear], true); };
    const early = () => busy || performance.now() - at < 350;
    const hear = async x => { shut(); try { await c.say(x); open(); } catch (e) { no(e); } };
    b.onclick = () => { if (early()) return; G.sfx('tap'); shut(); ok(); };
    c.ear.onclick = () => { if (!early()) hear(ask); };
    [b, c.ear].forEach(x => { x.onpointerup = e => { if (!e.isPrimary && !x.disabled && x.onclick) x.onclick(); }; });
    open();
  }));

  const plans = new WeakMap();                                        // mỗi lượt: hai lần chọn đồ, một câu an toàn ở câu thứ hai
  const plan = (c, lv) => {
    if (!plans.has(c)) {
      const ks = G.shuffle(Object.keys(E).filter(k => E[k][2] <= lv)), top = ks.filter(k => E[k][2] === lv), list = [...new Set([...top.slice(0, 2), ...ks])].slice(0, 3);
      plans.set(c, { list: [list[0], list[2], list[1]], i: 0, used: [] });
    }
    return plans.get(c);
  };
  const SOUND = {
    lamp: () => { note(880, .3, 'triangle', .2); note(1320, .4, 'triangle', .12); }, fan: () => { noise(1.6, 700, .2); note(110, 1.4, 'sine', .15, 150); }, tv: () => [523, 659, 784, 659, 784].forEach((f, i) => setTimeout(() => note(f, .18, 'triangle', .2), i * 170)),
    fridge: () => { note(95, 1.3, 'sine', .25); note(1046, .3, 'triangle', .14); }, washer: () => [0, 1, 2, 3].forEach(i => setTimeout(() => noise(.35, 500, .2), i * 380)), cooker: () => { note(660, .2, 'triangle', .2); noise(1.4, 2600, .1); },
    vacuum: () => { noise(1.6, 1100, .2); note(150, 1.5, 'sawtooth', .06, 210); }, blender: () => { note(170, 1.3, 'sawtooth', .09, 260); noise(1.2, 900, .15); },
  };

  game({
    id: 'be_power', zone: 'world', title: 'Đồ Nào Cần Điện', icon: '💡', skill: 'kh.be_dien', color: '#ffeaa0', rounds: 3,
    tile: el(34, 46, 40, 42, '#fff3a6', N) + T('translate(-8 8) scale(.84)', A.PW_lamp.replace(/<g class="PW-on" opacity="0">/g, '<g>')) + T('translate(54 46) scale(.5)', A.PW_fan),
    items: { ...Object.fromEntries(Object.keys(E).map(k => [k, { lv: E[k][2] }])), safe: { lv: 0 } },
    bg: meadow('#d5efff', '#b3e592', '#86cf69'),
    css: `.PW{position:absolute;inset:0}.PW-room{position:absolute;left:0;top:0;width:1000px;height:400px;pointer-events:none}.PW-room>svg{position:absolute;inset:0;width:1000px;height:400px}
.PW-mum{position:absolute;left:0;top:84px;width:168px;height:290px;z-index:4;transition:transform 1s ease-in-out}.PW-mum svg{width:168px;height:290px;overflow:visible;display:block}.PW-mum.walk svg{animation:PW-walk .25s ease-in-out infinite alternate;transform-origin:50% 100%}
.PW-arm{transform-origin:84px 98px;transition:transform .4s}.PW-mum.up .PW-arm{transform:rotate(-112deg)}
.PW-s{position:absolute;top:0;width:200px;height:400px}.PW-i{position:absolute;left:40px;top:${FLOOR - Z}px;width:${Z}px;height:${Z}px}.PW-i>svg{overflow:visible}
.PW-cord{position:absolute;inset:0;width:200px;height:400px;overflow:visible}.PW-line{stroke-dasharray:100;stroke-dashoffset:100;opacity:0;transition:stroke-dashoffset .7s ease-in-out}.PW-plug{opacity:0;transition:opacity .1s .6s}.PW-s.in .PW-line{stroke-dashoffset:0;opacity:1}.PW-s.in .PW-plug{opacity:1}
.PW-sign{position:absolute;left:-22px;top:26px;width:96px;height:96px;animation:BK-in .4s backwards}
.PW-s.run .PW-on{opacity:1}.PW-s.run .PW-spin{animation:PW-spin .5s linear infinite}.PW-s.run .fan{transform-origin:50px 36px}.PW-s.run .wash{transform-origin:50px 59px;animation-duration:1.1s}
.PW-s.run .PW-bop{animation:PW-bop .35s ease-in-out infinite alternate}.PW-s.run .PW-steam{animation:PW-steam 1.2s ease-out infinite}.PW-s.run .PW-suck{animation:PW-suck .6s ease-in-out infinite alternate}
.PW-s.hey .PW-i{animation:PW-hey .4s ease-in-out infinite alternate}
.PW-c{position:absolute!important;top:418px;width:232px!important;height:226px!important}.PW-c>svg{width:176px!important;height:176px!important}
.PW-b{position:absolute;left:350px;top:420px;width:216px;height:216px;border-radius:50%;background:#46c95a;border:8px solid ${K};box-shadow:0 12px 0 ${K};padding:0;display:flex;align-items:center;justify-content:center;animation:BK-in .4s backwards}.PW-b svg{width:130px;height:130px}.PW-b:not(:disabled){animation:PW-beat .55s ease-in-out infinite alternate}.PW-b.down{transform:translateY(10px);box-shadow:0 2px 0 ${K};background:#8dff9d;animation:none}
@keyframes PW-walk{from{transform:rotate(-3deg)}to{transform:rotate(3deg) translateY(-6px)}}@keyframes PW-spin{to{transform:rotate(360deg)}}@keyframes PW-bop{from{transform:translateY(1.5px)}to{transform:translateY(-4px)}}
@keyframes PW-steam{from{transform:translateY(8px);opacity:0}40%{opacity:1}to{transform:translateY(-12px);opacity:0}}@keyframes PW-suck{from{transform:translateX(-5px)}to{transform:translateX(6px)}}
@keyframes PW-hey{to{transform:translateY(-10px)}}@keyframes PW-beat{to{transform:scale(1.06)}}`,
    hello: 'Có đồ phải có điện mới chạy. Con tìm giúp Teddy nhé.', end: [EN('Thank you, Mummy!'), 'Ổ điện để ba mẹ cắm, Bean nhớ nhé.'],
    ask: k => (k === 'safe' ? SAFE : ASK), told, label: k => (k === 'safe' ? 'Ổ điện: gọi ba mẹ, không chạm' : `${E[k][0]} (cần điện)`),
    card: k => (k === 'safe' ? { ask: SAFE, show: svg(T('translate(50 50) scale(1.8)', socket(0, 0)) + T('translate(48 44) scale(.62)', A.PW_no), 180), opts: [{ html: svg('fam_mummy', 150), ok: true }, { html: svg('fam_baby', 150) }], why: GROWN, brief: GROWN }
      : { ask: ASK, show: svg('teddy_wow', 190), opts: [{ html: svg('PW_' + k, 150).replace(/ class="[^"]*"/g, ''), ok: true }, { html: svg(X[E[k][3] || G.shuffle(['book', 'ball', 'spoon'])[0]][3], 150) }], why: told(k), brief: told(k) }),
    lines: [PLUG, TURN, TIP, ALL, ...Object.keys({ ...X, ...WHO }).flatMap(wrong)],
    play: async (c, _, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = pl.list[n], safe = n === 1;
      const root = G.el('div', 'PW'), rm = G.el('div', 'PW-room', room), mm = G.el('div', 'PW-mum', mum()); root.appendChild(rm); c.main.appendChild(root);
      const slot = (j, i) => { const s = G.el('div', 'PW-s', cord + `<div class="PW-i">${svg('PW_' + j, Z)}</div>`); s.style.left = SX(i) + 'px'; rm.appendChild(s); return s; };
      const done = pl.list.slice(0, n).map((j, i) => { const s = slot(j, i); s.classList.add('in', 'run'); return s; });
      rm.appendChild(mm);
      // thẻ để chọn
      const near = E[k][3], pool = Object.keys(X).filter(j => X[j][2] <= lv && j !== near && !pl.used.includes(j));
      const alts = safe ? ['baby', 'cat'] : [...(near && X[near][2] <= lv ? [near] : []), ...G.shuffle(pool)], right = safe ? 'mummy' : k;
      const list = G.shuffle([right, ...alts.slice(0, lv ? 2 : 1)]); if (!safe) pl.used = list;
      const x0 = 458 - (list.length * 232 + (list.length - 1) * 56) / 2;
      const btns = list.map((j, i) => { const b = G.el('button', 'BK-c PW-c', svg(art(j))); b._k = j; b.style.left = x0 + i * 288 + 'px'; b.style.animationDelay = i * .12 + 's'; root.appendChild(b); return b; });
      let s = null, sign = null;
      if (safe) { s = slot(k, n); rm.appendChild(mm); sign = G.el('div', 'PW-sign', svg('PW_no', 96)); s.appendChild(sign); c.mood('wow'); }
      const first = await c.choose(right, btns, safe ? SAFE : ASK, { q: safe ? 'safe' : k, wrong });
      if (safe) await c.say(GROWN);
      else {                                                         // món bé chọn bay từ thẻ vào phòng
        const b = btns.find(x => x._k === k), bx = parseFloat(b.style.left) + 116, by = 418 + 113; s = slot(k, n); rm.appendChild(mm);
        s.querySelector('.PW-i').animate([{ transform: `translate(${bx - SX(n) - 40 - Z / 2}px,${by - FLOOR + Z / 2}px) scale(1.15)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.4,0,.3,1)' }); G.sfx('pop');
      }
      btns.forEach(b => b.remove()); if (!safe) await c.nap(550);
      // mẹ đi tới và cắm điện
      const go = x => { mm.style.transform = `translateX(${x}px)`; };
      mm.classList.add('walk'); mm.getBoundingClientRect(); go(SX(n) - 146); await c.nap(1000); mm.classList.remove('walk'); mm.classList.add('up'); if (sign) sign.remove();
      s.classList.add('in'); const talk = c.say(PLUG); talk.catch(() => {}); await c.nap(700); note(300, .08, 'square', .12); await talk;
      mm.classList.remove('up'); mm.classList.add('walk'); go(0);
      // nút bật nằm trên bảng riêng, xa ổ điện
      const b = G.el('button', 'PW-b', `<svg viewBox="0 0 100 100">${p('M50 12v34M30 24a34 34 0 1 0 40 0', 'none', W.replace('"3"', '"11"'))}</svg>`); b.disabled = true; b.setAttribute('aria-label', 'Bật'); root.appendChild(b);
      setTimeout(() => mm.classList.remove('walk'), 1000);
      await c.say(TURN); await press(c, b, TURN, TIP);
      b.classList.add('down'); s.classList.add('run'); SOUND[k](); await c.nap(900);
      await c.say(told(k));
      if (n === pl.list.length - 1) { b.remove(); [...done, s].forEach(x => x.classList.add('hey')); note(660, .2); note(990, .4, 'triangle', .2); await c.say(ALL); await c.nap(1200); }
      else await c.nap(400);
      return first;
    },
  });
})();


// ===== Trò của Bean: thật hay đùa (be_real). Teddy kể một chuyện có hình cử động, bé chọn "Real" hay "Silly". =====
// Chuyện đùa: chạm vào hình thì hình đổi sang chuyện có thật. Chọn nhầm thì hình tự đổi cho xem, rồi sang chuyện khác.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_thatdua': 'Phân biệt thật và đùa' });
  const N = '', T = (tr, s) => `<g transform="${tr}">${s}</g>`, W = S.replace(K, '#fff'), thin = S.replace('"3"', '"2.2"'), S5 = S.replace('"3"', '"5"');
  const g = (cls, s, css = '') => `<g class="${cls}"${css ? ` style="${css}"` : ''}>${s}</g>`;

  // ---------- hai nút chọn
  const REAL = T('translate(2 0) scale(.86)', A.teddy_happy + [-1, 1].map(d => el(50 + d * 14, 45, 12.5, 12.5, 'rgba(255,255,255,.4)', S.replace('"3"', '"4"').replace(K, '#3f6fc4'))).join('') + p('M46 43q4-3 8 0', 'none', S.replace('"3"', '"4"').replace(K, '#3f6fc4'))) + el(77, 75, 24, 24, '#5bb8f5') + p('M60 60Q70 50 80 56Q84 64 74 68Q74 78 66 80Q58 76 56 68zM84 72q8-6 14-2q4 10-6 20q-10 4-12-4q0-10 4-14z', '#5cc04a', thin) + el(77, 75, 24, 24, 'none');
  const SILLY = T('translate(7 20) scale(.8)', A.teddy_eat + p('M43 68h14v14q-7 9-14 0z', '#ff8fa3') + p('M50 69v9', 'none', thin)) + p('M20 34Q4 22 2 4Q18 4 30 16Q36-2 50-8Q64-2 70 16Q82 4 98 4Q96 22 80 34Q50 22 20 34z', '#a566e8') + p('M50-8Q64-2 70 16L66 28Q50 24 36 28L30 16Q36-2 50-8z', '#ffd23f') + el(2, 5, 6, 6, '#ff5a7a') + el(98, 5, 6, 6, '#ff5a7a') + el(50, -9, 6, 6, '#ff5a7a');
  const BTN = { real: REAL, silly: SILLY };

  // ---------- nền 680x640
  const grass = `<rect width="680" height="640" fill="#bfe9ff"/><path d="M0 420Q170 340 380 400T680 380V640H0z" fill="#a7e58a"/><path d="M0 500Q300 455 680 495V640H0z" fill="#7ccf62"/>`;
  const cl = (x, y, s) => T(`translate(${x} ${y}) scale(${s})`, `<path d="M18 52Q2 50 6 34Q12 22 26 26Q32 6 52 10Q70 10 74 26Q94 24 95 40Q94 54 78 52z" fill="#fff"/>`);
  const sky = `<rect width="680" height="640" fill="#a9e0ff"/>` + g('BR-cl', cl(60, 60, 1.6) + cl(460, 150, 1.8) + cl(120, 400, 2) + cl(480, 460, 1.5)) + p('M0 590Q300 550 680 590V640H0z', '#7ccf62', N);
  const lake = `<rect width="680" height="640" fill="#c9f0ff"/><path d="M0 220Q200 160 420 210T680 190V640H0z" fill="#a7e58a"/>` + p('M0 330Q340 290 680 330V640H0z', '#5bb8f5', N) + p('M60 400q20-14 40 0t40 0M480 380q20-14 40 0t40 0M200 580q20-14 40 0t40 0M500 560q20-14 40 0t40 0', 'none', S5.replace(K, '#fff'));
  const deep = `<rect width="680" height="640" fill="#7cc9f5"/><path d="M0 0H680V70Q600 96 510 70T340 70T170 70T0 70z" fill="#c9f0ff"/><path d="M0 560Q200 520 400 560T680 545V640H0z" fill="#ffe2ae"/>` + p('M90 570q-30-60 0-110t0-90M560 565q-30-50 0-100t0-80M600 565q26-40 0-90', 'none', S.replace('"3"', '"16"').replace(K, '#4fae4a')) + [[430, 200, 12], [470, 150, 9], [170, 180, 10]].map(a => el(a[0], a[1], a[2], a[2], '#e8f8ff', W)).join('');
  const room = `<rect width="680" height="640" fill="#ffe9c4"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${i * 100 + 25}" width="50" height="480" fill="#ffdca8"/>`).join('')}<rect y="470" width="680" height="170" fill="#d9a066"/><rect y="462" width="680" height="16" fill="#fff" ${S}/>`;
  const hot = '#8a5a34';

  // ---------- con vật cả người, khung 320x270, đầu quay sang trái; cls: chân chạy
  const quad = (head, fur, o = {}) => {
    const leg = (x, c) => g('BR-leg ' + c, p(`M${x} 160h30v78q0 10-15 10t-15-10z`, o.leg || fur) + p(`M${x} 230h30v8q0 10-15 10t-15-10z`, o.hoof || fur));
    return (o.tail || '') + leg(150, 'b') + leg(248, 'b') + el(202, 140, 92, 56, fur) + (o.spots || '') + leg(122, 'a') + leg(222, 'a') + g('BR-head', T(`translate(${head === 'elephant' ? 34 : 12} 4) scale(1.38)`, A[head]));
  };
  const cow = (x = '') => quad('cow', '#fff', { hoof: '#5b4a5e', spots: p('M200 88q50-6 60 26q-10 34-44 24q-34-10-16-50z', K, N) + p('M150 160q20-10 34 8q-4 22-26 20z', K, N) + el(214, 194, 22, 12, '#ffb3c1'), tail: p('M290 120q34 10 24 70', 'none', S5) + el(314, 196, 8, 12, K) }) + x;
  const wing = p('M200 110Q150 40 176-20Q196 0 214-6Q226 16 246 14Q250 38 268 42Q262 90 226 116z', '#fff') + p('M206 100Q180 50 190 20M218 100Q214 50 222 30M230 98Q240 70 246 50', 'none', thin.replace(K, '#a9bdd6'));
  const dog = quad('dog', '#e0a868', { hoof: '#fff3df', tail: p('M284 116Q318 96 312 60', 'none', S.replace('"3"', '"22"')) + p('M284 116Q318 96 312 60', 'none', S.replace('"3"', '"15"').replace(K, '#e0a868')) });
  const wheel = (x, y, r) => T(`translate(${x} ${y})`, g('BR-wh', el(0, 0, r, r, 'none', `stroke="${K}" stroke-width="${r * .22}"`) + el(0, 0, r * .86, r * .86, '#eef3fa', N) + `<path d="M0-${r * .8}V${r * .8}M-${r * .8} 0H${r * .8}M-${r * .57}-${r * .57}L${r * .57} ${r * .57}M${r * .57}-${r * .57}L-${r * .57} ${r * .57}" stroke="#8fa3c4" stroke-width="4"/>` + el(0, 0, r * .16, r * .16, K)));
  const line = (d, w, c) => p(d, 'none', S.replace('"3"', `"${w + 7}"`)) + p(d, 'none', S.replace('"3"', `"${w}"`).replace(K, c));
  const bike = wheel(190, 480, 82) + wheel(480, 480, 82) + line('M190 480L270 350L430 350L335 480zM270 350L335 480M480 480L420 300M250 320h50', 10, '#ff5a7a') + line('M420 300h-46', 9, '#5b4a94') + p('M232 322q38-22 76 0q-4 14-38 14t-38-14z', '#5b4a94') + g('BR-ped', T('translate(335 480)', line('M-30-22L30 22', 6, '#ffd23f')));
  const car = p('M70 440Q74 392 130 384L200 384Q230 260 330 260H420Q500 260 530 384Q610 386 616 440V500H70z', '#ff5a5a') + p('M226 384Q250 290 330 288H410Q474 290 496 384z', '#d8f1ff') + g('BR-bob', T('translate(262 206) scale(1.8)', A.dog)) + p('M200 384H540V400H200z', '#ff5a5a') + p('M206 392h326', 'none', S5) + p('M70 440h50q8 22-16 30H70z', '#ffd23f') + p('M330 400V500M330 430h26', 'none', S) + wheel(190, 500, 58) + wheel(500, 500, 58);
  const sing = m => T('translate(200 190) scale(3)', A.apple + [-1, 1].map(s => el(50 + s * 13, 46, 5, 6, '#fff', thin) + el(50 + s * 13, 47, 2.5, 3.2, K, N)).join('') + g('BR-mo', el(50, 66, 11, 10, '#8a1f36', thin) + el(50, 71, 6, 4, '#ff8fa3', N)));
  const mus = (x, y, c, i) => g('BR-nt', T(`translate(${x} ${y}) scale(1.5)`, p('M10 40V6l24-6v34', 'none', S5.replace(K, c)) + el(4, 41, 8, 6, c, N) + el(28, 35, 8, 6, c, N)), `animation-delay:${-i * .5}s`);
  const mic = line('M480 640V430L400 392', 9, '#8fa3c4') + T('translate(392 388) rotate(24)', p('M-30-16h34v32h-34q-16-16 0-32z', '#5b4a5e'));
  const home = p('M70 130h200v170H70z', '#ffdca8') + p('M40 140L170 26L300 140z', '#ff7a5c') + p('M146 300V230q0-24 24-24t24 24v70z', hot) + p('M92 160h42v42H92zM206 160h42v42h-42z', '#bfe9ff') + p('M113 160v42M92 181h42M227 160v42M206 181h42', 'none', S5.replace(K, '#fff')) + p('M230 70V34h30v62', '#d9705a');
  const legs = g('BR-lg a', line('M120 296V390', 14, '#ffb06b') + p('M96 384h40v24H84q0-18 12-24z', '#5b7fd6')) + g('BR-lg b', line('M220 296V390', 14, '#ffb06b') + p('M196 384h40v24h-52q0-18 12-24z', '#5b7fd6'));
  const eleBody = quad('elephant', '#b7c9de', { leg: '#b7c9de', hoof: '#fff3df', tail: p('M292 120q28 20 16 70', 'none', S5) });
  const cupB = p('M190 330Q340 280 490 330Q470 370 340 372Q210 370 190 330z', '#c9d6e6'), cupF = p('M190 330Q196 520 270 540H410Q484 520 490 330Q340 392 190 330z', '#ff9ecb') + p('M486 370Q580 350 566 420Q552 474 464 470', 'none', S.replace('"3"', '"22"')) + p('M486 370Q580 350 566 420Q552 474 464 470', 'none', S.replace('"3"', '"13"').replace(K, '#ff9ecb')) + el(340, 556, 200, 22, '#fff') + [[250, 440], [340, 470], [430, 440]].map(a => el(a[0], a[1], 16, 16, '#fff', N)).join('');
  const catB = el(210, 320, 215, 62, '#c98a4b') + el(210, 298, 192, 52, '#fff3df') + g('BR-br', p('M330 270Q410 290 380 220', 'none', S.replace('"3"', '"30"')) + p('M330 270Q410 290 380 220', 'none', S.replace('"3"', '"22"').replace(K, '#ff9f43')) + el(230, 220, 132, 74, '#ff9f43') + p('M230 146v32M266 148v32M300 158v26', 'none', S5) + T('translate(20 70) scale(2)', A.cat.replace(/<ellipse cx="(36|64)" cy="50"[^>]*>|<ellipse cx="(37.5|65.5)" cy="48"[^>]*>/g, '') + p('M30 50q6 6 12 0M58 50q6 6 12 0'))) + p('M-5 320Q210 390 425 320Q420 384 210 386T-5 320z', '#e0a868');
  const flyBird = T('scale(2.3)', A.bird.replace(/<path d="M42 84v10M56 84v10"[^>]*>/, '').replace(/<path d="M54 50q22-6[^>]*>/, '')) + T('translate(26 8)', g('BR-flap', p('M100 128Q110 20 196 0Q190 30 206 44Q190 60 196 80Q176 84 172 108Q146 140 100 128z', '#2f86d6') + p('M120 112Q136 60 176 34M136 116Q156 84 182 70', 'none', thin.replace(K, '#1f5fa0'))));
  const bunny = el(250, 196, 18, 18, '#fff') + el(178, 172, 78, 62, '#fff') + el(216, 208, 40, 32, '#fff') + el(200, 236, 50, 15, '#fff') + el(118, 228, 26, 12, '#fff') + T('translate(44 -6) scale(1.5)', A.rabbit);
  const frog = p('M30 170Q-30 190-10 236H60Q80 190 60 160zM190 170Q250 190 230 236H160Q140 190 160 160z', '#58b03c') + el(110, 176, 78, 56, '#6cc94f') + el(110, 190, 50, 36, '#d9f5b0', N) + T('translate(16 -10) scale(1.9)', A.frog) + p('M66 206v30M154 206v30', 'none', S.replace('"3"', '"20"')) + p('M66 206v30M154 206v30', 'none', S.replace('"3"', '"13"').replace(K, '#6cc94f'));
  const flower = (x, y, c, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M0 20V220', 'none', S.replace('"3"', '"12"').replace(K, '#3f9a3a')) + p('M0 140Q50 90 84 120Q50 160 0 150z', '#5cc04a') + [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-44" rx="26" ry="34" fill="${c}" ${S} transform="rotate(${a})"/>`).join('') + el(0, 0, 26, 26, '#ffd23f'));
  const tree = p('M300 640Q330 480 310 330H400Q390 480 420 640z', '#b87a45') + p('M340 60Q440 0 520 80Q640 90 620 210Q660 330 540 360Q440 420 350 370Q220 420 150 330Q40 290 90 180Q90 70 210 80Q260 20 340 60z', '#5cc04a') + [[190, 160], [440, 130], [540, 230], [160, 270]].map(a => T(`translate(${a[0] - 40} ${a[1] - 40}) scale(.8)`, A.apple)).join('') + g('BR-sw', T('translate(255 160) scale(1.6)', A.apple));

  // khoá: mức, đùa?, câu kể, hình kể, [câu nói rõ, câu thật tiếng Anh, tiếng Việt], hình thật
  const Q = {
    fish: { lv: 0, silly: 1, say: 'A fish rides a bike!', a: grass + g('BR-ride', T('translate(670 0) scale(-1 1)', bike) + g('BR-bob', T('translate(290 112) scale(2.3)', A.fish) + p('M350 270Q300 262 284 296', 'none', S.replace('"3"', '"20"')) + p('M350 270Q300 262 284 296', 'none', S.replace('"3"', '"13"').replace(K, '#ff7f50')))), no: "Fish don't ride bikes!", yes: 'Fish swim!', vi: 'Cá bơi dưới nước.', b: deep + g('BR-swim', T('translate(210 190) scale(2.6)', A.fish)), f: 660 },
    cow: { lv: 0, silly: 1, say: 'A cow flies!', a: sky + g('BR-fly', T('translate(120 170) scale(1.35)', T('translate(40 4)', g('BR-flap', wing)) + cow(g('BR-flap', T('translate(-16 6)', wing))))), no: "Cows don't fly!", yes: 'Cows eat grass!', vi: 'Bò đứng ăn cỏ.', b: grass + g('BR-eat', T('translate(150 200) scale(1.35)', cow())) + p('M150 560q-10-60-34-76M176 560q0-60 10-84M200 560q10-50 34-66M120 560q-14-40-36-50', 'none', S.replace('"3"', '"12"').replace(K, '#3f9a3a')), f: 200 },
    cat: { lv: 0, say: 'A cat sleeps!', a: room + T('translate(130 200)', catB) + g('BR-zz', `<text x="220" y="190" font-size="80" font-weight="900" fill="#5b7fd6" font-family="Arial">z</text><text x="160" y="120" font-size="56" font-weight="900" fill="#5b7fd6" font-family="Arial">z</text>`), yes: 'Cats sleep!', vi: 'Mèo ngủ, có thật đấy.', f: 330 },
    bird: { lv: 0, say: 'A bird flies!', a: sky + g('BR-fly', T('translate(210 170)', flyBird)), yes: 'Birds fly!', vi: 'Chim bay trên trời.', f: 1200 },
    dog: { lv: 1, silly: 1, say: 'A dog drives a car!', a: grass + p('M0 540H680V600H0z', '#8f93a8', N) + p('M30 570h70M190 570h70M350 570h70M510 570h70', 'none', S.replace('"3"', '"8"').replace(K, '#fff')) + g('BR-ride', T('translate(0 -10)', car)), no: "Dogs don't drive cars!", yes: 'Dogs run!', vi: 'Chó chạy bằng bốn chân.', b: grass + g('BR-run', T('translate(130 220) scale(1.35)', dog)), f: 260 },
    apple: { lv: 1, silly: 1, say: 'An apple sings!', a: `<rect width="680" height="640" fill="#ffd6e6"/><rect y="500" width="680" height="140" fill="#c98a4b"/>` + p('M0 0H680V40Q640 90 600 40Q560 90 520 40Q480 90 440 40Q400 90 360 40Q320 90 280 40Q240 90 200 40Q160 90 120 40Q80 90 40 40L0 60z', '#e8473f') + g('BR-bob', sing()) + mic + mus(90, 230, '#5b4a94', 0) + mus(520, 180, '#3f8cff', 1) + mus(560, 300, '#ff5a7a', 2), no: "Apples don't sing!", yes: 'Apples grow on trees!', vi: 'Táo mọc trên cây.', b: grass + tree, f: 520 },
    duck: { lv: 1, say: 'A duck swims!', a: lake + g('BR-swim', T('translate(480 170) scale(-2.8 2.8)', A.duck) + p('M190 420q40-30 80 0t80 0t80 0t80 0V470H190z', '#5bb8f5', N) + p('M190 420q40-30 80 0t80 0t80 0t80 0', 'none', S5.replace(K, '#fff'))), yes: 'Ducks swim!', vi: 'Vịt bơi trên nước.', f: 420 },
    rabbit: { lv: 1, say: 'A rabbit hops!', a: grass + g('BR-hop', T('translate(180 220) scale(1.3)', bunny)), yes: 'Rabbits hop!', vi: 'Thỏ nhảy lóc cóc.', f: 700 },
    house: { lv: 2, silly: 1, say: 'A house runs!', a: grass + g('BR-run', T('translate(150 110) scale(1.15)', legs + home)) + p('M40 470h70M20 420h60M50 520h60', 'none', S.replace('"3"', '"8"').replace(K, '#fff')), no: "Houses don't run!", yes: 'Houses stay still!', vi: 'Nhà đứng yên một chỗ.', b: grass + T('translate(130 170) scale(1.25)', home) + flower(560, 400, '#ffb3c6', .7), f: 180 },
    elephant: { lv: 2, silly: 1, say: 'An elephant sits in a cup!', a: room + cupB + g('BR-bob', T('translate(190 90) scale(3)', A.elephant)) + cupF, no: "Elephants don't sit in cups!", yes: 'Elephants are big!', vi: 'Voi to lắm, không vừa cái cốc.', b: grass + g('BR-br', T('translate(70 60) scale(1.85)', eleBody)) + T('translate(500 470) scale(.24)', cupB + cupF), f: 150 },
    frog: { lv: 2, say: 'A frog jumps!', a: lake + el(340, 530, 210, 44, '#4fae4a') + p('M340 530L470 500', 'none', S5) + g('BR-hop', T('translate(210 270) scale(1.15)', frog)), yes: 'Frogs jump!', vi: 'Ếch nhảy cao lắm.', f: 240 },
    bee: { lv: 2, say: 'A bee visits a flower!', a: grass + flower(500, 330, '#ff9ecb', 1.25) + flower(110, 420, '#fff', .8) + g('BR-bee', T('translate(400 130) scale(-2 2)', A.bee)), yes: 'Bees like flowers!', vi: 'Ong bay tới hoa lấy mật.', f: 220 },
  };
  const kind = k => (Q[k].silly ? 'silly' : 'real'), ASK = EN('Real or silly?'), LOOK = EN('Look!'), IS = { real: EN('Real!'), silly: EN('Silly!') }, VI = { real: 'Chuyện có thật.', silly: 'Chuyện đùa thôi.' };
  const TIP = 'Con chạm vào hình để xem chuyện thật nhé.', SHOW = EN("Let's see the real one!");
  const told = k => (Q[k].silly ? [EN(Q[k].no), EN(Q[k].yes), Q[k].vi] : [EN(Q[k].yes), Q[k].vi]);
  const pic = (s, px, h) => `<svg viewBox="0 0 680 640" style="width:${px}px;height:${h || px * 640 / 680}px;display:block;border-radius:24px;overflow:hidden">${s}</svg>`;
  const POOF = `<svg viewBox="0 0 100 100" class="BR-poof">${[[30, 40], [60, 30], [74, 56], [50, 68], [26, 62], [50, 48]].map(a => el(a[0], a[1], 21, 19, '#fff', 'stroke="#c9b6ff" stroke-width="2.5"')).join('')}${[[14, 18], [84, 20], [88, 84], [12, 86]].map(a => T(`translate(${a[0]} ${a[1]})`, p('M0-9l2.6 6l6.400.8l-4.800 4.300l1.300 6.400l-5.500-3.300l-5.500 3.300l1.300-6.400l-4.800-4.300l6.400-.8z', '#ffd23f', thin))).join('')}</svg>`;

  // mỗi lượt chọn sẵn: luôn có cả chuyện thật lẫn chuyện đùa, không quá hai chuyện cùng loại liền nhau
  const plans = new WeakMap();
  const plan = (c, lv) => {
    if (!plans.has(c)) {
      const pick = (f, n) => { const ks = G.shuffle(Object.keys(Q).filter(k => !!Q[k].silly === f && Q[k].lv <= lv)); return [...new Set([...ks.filter(k => Q[k].lv === lv), ...ks])].slice(0, n); };
      const a = pick(true, 2), b = pick(false, 2), h = Math.random() < .5; plans.set(c, { list: h ? [a[0], b[0], ...G.shuffle([a[1], b[1]])] : [b[0], a[0], ...G.shuffle([a[1], b[1]])], i: 0 });
    }
    return plans.get(c);
  };

  game({
    id: 'be_real', zone: 'play', title: 'Thật Hay Đùa', icon: '🤪', skill: 'kn.be_thatdua', color: '#e6d4ff', rounds: 4, tile: T('translate(6 12) scale(.86)', SILLY),
    items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k].lv }])), bg: meadow('#e2dcff', '#c4e6a0', '#9ad876'),
    css: `.BR{position:absolute;inset:0}.BR-s{position:absolute;left:0;top:0;width:684px;height:648px;padding:0;border-radius:40px;border:7px solid ${K};box-shadow:0 10px 0 ${K};overflow:hidden;background:#fff;box-sizing:border-box;animation:BK-in .5s backwards}.BR-s>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.BR-s.boing>svg:first-child{animation:BR-boing .45s}.BR-s.want{animation:BR-want .8s ease-in-out infinite}
.BR-c{position:absolute;left:712px;top:4px}.BR-c .BK-c{width:282px;height:252px;margin-bottom:30px;background:#dff7d6}.BR-c .BK-c+.BK-c{background:#ecdcff}.BR-c .BK-c>svg{width:190px;height:190px}.BR-c .dim{opacity:.3}.BR-c .hint{animation:BR-pul .45s ease-in-out infinite alternate}
.BR-s .BR-poof{animation:BR-poof .8s ease-out forwards;pointer-events:none}
.BR-w{position:absolute;right:20px;top:16px;width:120px;height:120px;border-radius:50%;background:#fff;border:6px solid ${K};box-sizing:border-box;display:flex;align-items:center;justify-content:center;animation:BR-pul .45s ease-in-out infinite alternate}.BR-w svg{width:80px;height:80px;overflow:visible}
.BR-st{position:absolute;left:18px;bottom:18px;width:150px;height:150px;border-radius:50%;background:#fff;border:6px solid ${K};box-sizing:border-box;display:flex;align-items:center;justify-content:center;animation:BR-st .4s cubic-bezier(.3,1.6,.6,1)}.BR-st svg{width:100px;height:100px;overflow:visible}
.BR-s g[class]{transform-box:fill-box;transform-origin:50% 50%}.BR-wh{animation:BR-spin 1s linear infinite}.BR-ped{animation:BR-spin 1s linear infinite}.BR-ride{animation:BR-ride 2.4s ease-in-out infinite alternate}.BR-bob{animation:BR-bob .5s ease-in-out infinite alternate}
.BR-fly{animation:BR-fly 1.5s ease-in-out infinite alternate}.BR-s .BR-flap{transform-origin:20% 100%;animation:BR-flap .28s ease-in-out infinite alternate}.BR-cl{animation:BR-cl 5s linear infinite alternate}
.BR-swim{animation:BR-swim 5s ease-in-out infinite}.BR-s .BR-hop{transform-origin:50% 100%;animation:BR-hop .9s ease-in-out infinite}.BR-run{animation:BR-bob .28s ease-in-out infinite alternate}
.BR-s .BR-leg,.BR-s .BR-lg{transform-origin:50% 0}.BR-run .BR-leg.a,.BR-run .BR-lg.a{animation:BR-leg .28s ease-in-out infinite alternate}.BR-run .BR-leg.b,.BR-run .BR-lg.b{animation:BR-leg .28s ease-in-out infinite alternate-reverse}
.BR-eat .BR-head{animation:BR-eat 1.1s ease-in-out infinite alternate}.BR-br{animation:BK-breathe 2s ease-in-out infinite}.BR-zz{animation:BR-zz 1.4s ease-in-out infinite alternate}.BR-s .BR-sw{transform-origin:50% 0;animation:BR-sw 1s ease-in-out infinite alternate}.BR-mo{animation:BR-mo .3s ease-in-out infinite alternate}.BR-nt{animation:BR-nt 1.500s ease-out infinite}.BR-bee{animation:BR-bee 2.4s ease-in-out infinite alternate}
@keyframes BR-spin{to{transform:rotate(-360deg)}}@keyframes BR-ride{from{transform:translateX(34px)}to{transform:translateX(-34px)}}@keyframes BR-bob{to{transform:translateY(-14px)}}@keyframes BR-fly{from{transform:translate(20px,26px)}to{transform:translate(-20px,-26px)}}@keyframes BR-flap{from{transform:rotate(-14deg)}to{transform:rotate(16deg) scaleY(.72)}}@keyframes BR-cl{from{transform:translateX(-30px)}to{transform:translateX(40px)}}
@keyframes BR-swim{0%,100%{transform:translateX(80px)}46%{transform:translate(-80px,-8px)}50%{transform:translate(-80px,-8px) scaleX(-1)}96%{transform:translateX(80px) scaleX(-1)}}@keyframes BR-hop{0%,100%{transform:scale(1.04,.94)}20%{transform:none}50%{transform:translateY(-120px) scale(.97,1.04)}80%{transform:none}}@keyframes BR-leg{from{transform:rotate(26deg)}to{transform:rotate(-26deg)}}@keyframes BR-eat{from{transform:translateY(0)}to{transform:translate(-8px,54px) rotate(-10deg)}}
@keyframes BR-zz{from{opacity:.3}to{opacity:1;transform:translateY(-16px)}}@keyframes BR-sw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}@keyframes BR-mo{to{transform:scaleY(.35)}}@keyframes BR-nt{0%{opacity:0;transform:translateY(40px)}30%{opacity:1}100%{opacity:0;transform:translateY(-70px) rotate(12deg)}}@keyframes BR-bee{from{transform:translate(-90px,30px)}60%{transform:translate(0,-50px)}to{transform:translate(110px,-10px)}}
@keyframes BR-boing{40%{transform:scale(1.06) rotate(-1.5deg)}}@keyframes BR-want{50%{box-shadow:0 0 0 16px #ffd23f,0 10px 0 ${K}}}@keyframes BR-pul{to{transform:scale(1.08)}}@keyframes BR-poof{0%{transform:scale(.3);opacity:0}30%{transform:scale(1.5);opacity:1}55%{opacity:1}100%{transform:scale(2);opacity:0}}@keyframes BR-st{from{transform:scale(2.4);opacity:0}}`,
    hello: 'Teddy kể chuyện vui đây! Con đoán xem chuyện thật hay đùa nhé.', end: [EN('Silly stories are fun!'), 'Bean biết chuyện thật, chuyện đùa rồi!'],
    ask: k => [EN(Q[k].say), ASK], told, label: k => `${Q[k].say.replace('!', '')} (${Q[k].silly ? 'đùa' : 'thật'})`,
    lines: [LOOK, TIP, SHOW, ...Object.values(IS), ...Object.values(VI)],
    card: k => ({ ask: [EN(Q[k].say), ASK], show: pic(Q[k].a, 220).replace(/ class="[^"]*"/g, ''), opts: [{ html: svg(BTN[kind(k)], 140), ok: true }, { html: svg(BTN[Q[k].silly ? 'real' : 'silly'], 140) }], why: told(k), brief: told(k) }),
    play: async (c, forced, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = c.force || pl.list[n], q = Q[k], ans = kind(k);
      const box = G.el('div', 'BR'), st = G.el('button', 'BR-s', pic(q.a, 670, 634)), side = G.el('div', 'BR-c'); st.setAttribute('aria-label', 'Hình câu chuyện'); box.append(st, side); c.main.appendChild(box);
      const btns = ['real', 'silly'].map(j => { const b = G.el('button', 'BK-c', svg(BTN[j])); b._k = j; b.setAttribute('aria-label', j); side.appendChild(b); return b; }), both = [...btns, c.ear];
      const blip = () => { note(q.f, .16, 'triangle', .22, q.f * 1.4); };
      const press = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; };
      press(st, () => { c.re(st, 'boing'); blip(); });                  // chạm chơi: hình nhún một cái
      c.lock(both, true); c.mood('wow');

      let busy = true, openAt = 0, idle = 0, nags = 0, finish, fail; const picked = new Promise((r, j) => { finish = r; fail = j; });
      const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
      const shut = () => { clearTimeout(idle); busy = true; c.lock(both, true); btns.forEach(b => delete b.dataset.ok); };
      const open = () => { clearTimeout(idle); if (nags < 2) idle = setTimeout(again, 7000); btns.find(b => b._k === ans).dataset.ok = '1'; busy = false; c.lock(both, false); openAt = performance.now(); };
      const early = () => busy || performance.now() - openAt < 350;
      const again = safe(async () => { if (busy || !c.alive()) return; nags++; shut(); await c.say([EN(q.say), ASK]); open(); });
      press(c.ear, safe(async () => { if (early()) return; shut(); await c.say([EN(q.say), ASK]); open(); }));
      btns.forEach(b => press(b, () => { if (early()) return; G.sfx('tap'); shut(); finish(b); }));
      blip(); await c.say(EN(q.say));
      if (!n) for (const b of btns) { b.classList.add('hint'); await c.say([IS[b._k], VI[b._k]]); b.classList.remove('hint'); }
      await c.say(ASK); open();
      const b = await c.guard(picked), first = b._k === ans, right = btns.find(x => x._k === ans);
      btns.find(x => x !== right).classList.add('dim'); c.re(right, 'ok');
      st.appendChild(G.el('div', 'BR-st', svg(BTN[ans])));              // dán nhãn thật hay đùa lên hình
      const flip = async () => { st.querySelector('.BR-st').remove(); st.insertAdjacentHTML('beforeend', POOF); noise(.3, 1600, .2); note(500, .3, 'sine', .2, 1100); await c.nap(260); st.firstElementChild.outerHTML = pic(q.b, 670, 634); st.appendChild(G.el('div', 'BR-st', svg(REAL))); await c.nap(400); };

      if (first) await c.good(k, true);
      else { G.learn.q(`be_real:${k}`); G.learn.answer(false); G.learn.clear(); await c.say(LOOK); }
      if (!q.silly) { c.re(st, 'boing'); blip(); await c.say(told(k)); return first; }

      c.mood('eat'); await c.say(EN(q.no));
      if (first) {                                                     // bé chạm vào hình để đổi sang chuyện thật
        const w = G.el('div', 'BR-w', svg(p('M20 84L62 42', 'none', S.replace('"3"', '"14"')) + p('M20 84L62 42', 'none', S.replace('"3"', '"7"').replace(K, '#a566e8')) + p('M70 6l7 17l18 2l-13 12l4 18l-16-9l-16 9l4-18l-13-12l18-2z', '#ffd23f'))); st.appendChild(w); st.classList.add('want'); st.dataset.count = '1';
        const line = c.tipped ? SHOW : TIP, at = performance.now(); c.tipped = 1;
        let go; const tap = new Promise(r => { go = () => { if (performance.now() - at > 350) r(); }; }); press(st, go);
        press(c.ear, () => { c.say(line).catch(() => {}); }); c.lock([c.ear], false); c.say(line).catch(() => {});
        const nag = setTimeout(() => { if (c.alive() && w.isConnected) c.say(TIP).catch(() => {}); }, 9000);
        await c.guard(tap); clearTimeout(nag); delete st.dataset.count; st.onclick = null; c.lock([c.ear], true); c.ear.onclick = null; st.classList.remove('want'); w.remove(); G.sfx('tap');
      }
      await flip(); c.mood('happy'); await c.say([EN(q.yes), q.vi]); await c.nap(300);
      return first;
    },
  });
})();


// ===== Trò của Bean: đặt đồ lên dốc, đoán lăn hay trượt, rồi tự thả ra xem (be_roll) =====
// Đoán khác kết quả không phải là sai: đồ vẫn chạy xuống dốc cho bé thấy, rồi đọc điều vừa thấy (cùng cách với bean_float.js).
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_lantruot': 'Lăn và trượt' });
  const N = '', T = (t, a) => `<g transform="${t}">${a}</g>`, W = S.replace(K, '#fff'), fat = (w, c = K) => S.replace('"3"', `"${w}"`).replace(K, c);
  const spokes = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 50 50)">${f}</g>`).join('');
  // món lăn: tròn, tâm (50,50), bán kính r. Món trượt: đáy phẳng, nằm sát y = 100 - đáy
  Object.assign(A, {
    RL_ball: el(50, 50, 44, 44, '#ff5a5a') + p('M50 6q28 44 0 88q-28-44 0-88z', '#fff') + p('M8 40q42 16 84 0', 'none') + el(30, 26, 6, 5, '#ffc2c2', N),
    RL_wheel: el(50, 50, 45, 45, '#4a4f66') + el(50, 50, 31, 31, '#fff') + spokes(6, p('M50 50V21', 'none', fat(5, '#ff9f2f'))) + el(50, 50, 31, 31, 'none') + el(50, 50, 9, 9, '#ffd23f') + spokes(10, p('M50 6v7', 'none', fat(4, '#8f96b3'))),
    RL_orange: el(50, 50, 43, 43, '#ff9a2f') + p('M50 30q4-18 24-14q-4 16-24 14z', '#6cc94f') + el(50, 30, 4, 4, '#7a4a1a', N) + el(26, 34, 6, 8, '#ffcf94', N) + [[56, 62], [68, 50], [46, 76], [66, 74], [34, 62], [44, 48]].map(a => el(a[0], a[1], 1.8, 1.8, '#d9741a', N)).join(''),
    RL_melon: el(50, 50, 45, 45, '#4fb84a') + p('M50 10q-14 40 0 80M50 10q14 40 0 80M32 14q-24 36 0 72M68 14q24 36 0 72', 'none', fat(7, '#1f7a34')) + el(50, 50, 45, 45, 'none') + el(26, 30, 5, 8, '#b9eda0', N),
    RL_marble: el(50, 50, 38, 38, '#c9f3ff') + p('M26 74Q28 38 70 22Q82 48 56 76Q38 88 26 74z', '#2f7df0', N) + p('M42 80Q56 50 80 34Q88 58 68 76Q54 86 42 80z', '#7ddc5a', N) + el(50, 50, 38, 38, 'none') + el(34, 32, 8, 6, '#fff', N),
    RL_yarn: el(50, 50, 43, 43, '#b46be0') + p('M12 34q38-22 70-10M8 48q42-26 82-10M9 62q36-22 80-8M16 76q30-16 66-6', 'none', fat(4, '#8a43b8')) + p('M34 90q-14-36 12-82M52 93q-14-40 14-82', 'none', fat(4, '#dcb0f5')) + el(50, 50, 43, 43, 'none'),
    RL_hoop: `<path fill-rule="evenodd" d="M50 5a45 45 0 1 0 .1 0zM50 19a31 31 0 1 1-.1 0z" fill="#ff7ab0" ${S}/>` + spokes(8, p('M44 12h12', 'none', fat(9, '#ffe04f'))) + el(50, 50, 45, 45, 'none') + el(50, 50, 31, 31, 'none'),
    RL_block: p('M10 38L24 24H92V76L78 90H10z', '#e3ab68') + p('M10 38H78V90H10z', '#efbf80') + p('M78 38L92 24V76L78 90z', '#c98a4b') + p('M20 54q14-7 26 0t22 0M20 72q12 6 24 0t24 1', 'none', fat(3, '#b87838')),
    RL_book: p('M6 66q-4 12 0 24H92V66z', '#3f7fe0') + p('M12 70H90V86H12q-4-8 0-16z', '#fffaf0') + p('M14 75H90M14 81H90', 'none', fat(1.6, '#b8ab93')) + p('M6 66L20 52H98L92 66z', '#5b9cff') + p('M92 66L98 52V76L92 90', '#3f7fe0') + T('translate(44 50) scale(.22 .16)', p('M50 8l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 40l31-4z', '#ffd23f', N)),
    RL_box: p('M8 36L22 20H94V74L80 90H8z', '#d9a066') + p('M8 36H80V90H8z', '#e8b67c') + p('M80 36L94 20V74L80 90z', '#c08748') + p('M38 36L51 20H63L50 36V56H38z', '#fff0c9') + p('M16 78h14M16 70h14', 'none', fat(4, '#a86f36')),
    RL_soap: p('M6 74q0-16 16-16h56q16 0 16 16t-16 16H22q-16 0-16-16z', '#8fe0c8') + el(50, 70, 28, 6, '#c9f5e8') + [[26, 46, 9], [48, 38, 12], [72, 46, 8]].map(a => el(a[0], a[1], a[2], a[2], '#e8f8ff') + el(a[0] - 3, a[1] - 3, 2.4, 2.4, '#fff', N)).join(''),
    RL_ice: p('M14 38L28 24H88V76L74 90H14z', '#c5ecff') + p('M14 38H74V90H14z', '#dff6ff') + p('M74 38L88 24V76L74 90z', '#93d4f5') + p('M24 50v24M34 50v8', 'none', W.replace('"3"', '"7"')) + p('M48 66l12 12', 'none', fat(3, '#93d4f5')),
    RL_shoe: p('M8 40q14 8 26 0q8 20 30 24q28 2 30 16v6H8z', '#ff7a5c') + p('M8 78h86v12H12q-4 0-4-4z', '#fff') + p('M38 52l12-7M45 60l12-7M54 65l9-8', 'none', W.replace('"3"', '"5"')) + p('M8 46q14 8 28 0', 'none', fat(5, '#ffd23f')),
    RL_cheese: p('M6 58L84 30q12 10 10 28z', '#ffe27a') + p('M6 58H94V90H6z', '#ffcf3f') + el(28, 74, 8, 7, '#e8ab1f') + el(58, 68, 6, 5, '#e8ab1f') + el(76, 80, 7, 6, '#e8ab1f') + el(66, 46, 7, 4, '#e8c04a'),
  });
  // khoá: [tiếng Anh, tiếng Việt, mức, lăn?, bán kính (món lăn) hoặc đáy (món trượt) trên khung 100]
  const D = {
    ball: ['a ball', 'Quả bóng', 0, 1, 44], wheel: ['a wheel', 'Bánh xe', 0, 1, 45], orange: ['an orange', 'Quả cam', 0, 1, 43], block: ['a wooden block', 'Khối gỗ', 0, 0, 90], book: ['a book', 'Quyển sách', 0, 0, 90], box: ['a box', 'Cái hộp', 0, 0, 90],
    melon: ['a watermelon', 'Quả dưa hấu', 1, 1, 45], marble: ['a marble', 'Viên bi', 1, 1, 38], soap: ['a bar of soap', 'Bánh xà phòng', 1, 0, 90], ice: ['an ice cube', 'Viên đá lạnh', 1, 0, 90],
    yarn: ['a ball of yarn', 'Cuộn len', 2, 1, 43], hoop: ['a hoop', 'Cái vòng', 2, 1, 45], shoe: ['a shoe', 'Chiếc giày', 2, 0, 90], cheese: ['a piece of cheese', 'Miếng phô mai', 2, 0, 90],
  };
  const rolls = k => !!D[k][3], RO = 'roll', SL = 'slide', bot = k => (rolls(k) ? 50 + D[k][4] : D[k][4]);
  // mũi tên: cong là lăn (xanh), thẳng là trượt (cam)
  const ARC = (x, y, s) => T(`translate(${x} ${y}) scale(${s})`, p('M-30-4A31 31 0 0 1 25-18', 'none', fat(15)) + p('M34 6L6-9L36-33z', '#4fc24a') + p('M-30-4A31 31 0 0 1 25-18', 'none', fat(9, '#4fc24a')));
  const ARROW = p('M-36-7H6V-19L36 0L6 19V7H-36z', '#ff9428');
  // tranh đoán, chỉ dùng thuộc tính vì thẻ ôn bài cũng lấy hình này
  const guess = (k, roll) => {
    const s = .5, a = 26, R = 28, on = (d, art) => T(`translate(${8 + d * Math.cos(a * Math.PI / 180)} ${34 + d * Math.sin(a * Math.PI / 180)}) rotate(${a})`, art), b = bot(k) * s, thing = T(`translate(${-50 * s} ${-b}) scale(${s})`, A['RL_' + k]);
    return p('M4 32L144 100V112H4z', '#f2c078') + p('M4 32L144 100', 'none', fat(6, '#c98a4b'))
      + (roll ? on(58, rolls(k) ? T(`rotate(50 0 ${-D[k][4] * s})`, thing) : T(`translate(0 ${-R}) rotate(42) translate(0 ${(b - 25) / 2 + 12})`, thing)) + T(`translate(${8 + 58 * .899 + (rolls(k) ? D[k][4] * s : R) * .438} ${34 + 58 * .438 - (rolls(k) ? D[k][4] * s : R) * .899})`, ARC(0, 0, rolls(k) ? 1.16 : 1.25))
        : on(50, thing) + on(8, p('M-2-10h14M-4-22h16M0-34h12', 'none', fat(4, '#8f96b3'))) + on(112, T('translate(0 -26) scale(.92)', ARROW)));
  };
  const pic = (k, roll, px) => `<svg viewBox="0 -16 150 130" style="width:${px}px;height:${Math.round(px * 130 / 150)}px;display:block;overflow:visible">${guess(k, roll)}</svg>`;

  // ---------- dốc: khung 680x668. Đỉnh P0, chân dốc P1, sàn, chặn ở cuối; dưới sàn là hai ngăn để đồ đã thử
  const Z = 118, P0 = [40, 134], P1 = [420, 356], L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), TH = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), DEG = TH * 180 / Math.PI, END = 650, S0 = 72, GATE = 148;
  const at = s => [P0[0] + s * Math.cos(TH), P0[1] + s * Math.sin(TH)];
  const place = s => { const m = Math.max(0, Math.min(1, (s - L + 40) / 80)); return s < L ? [...at(s), DEG * (1 - m)] : [P1[0] + s - L, P1[1], DEG * (1 - m)]; };
  const bin = (x, c, sign) => p(`M${x} 440H${x + 318}V640q0 18-18 18H${x + 18}q-18 0-18-18z`, c, fat(6)) + p(`M${x + 14} 618H${x + 304}`, 'none', fat(8, 'rgba(43,33,64,.18)')) + T(`translate(${x + 159} 432)`, `<rect x="-64" y="-30" width="128" height="60" rx="24" fill="#fff" ${fat(5)}/>` + sign);
  const ramp = `<svg viewBox="0 0 680 668">${p(`M22 ${P0[1] - 14}V372H672V356H${P1[0]}L${P0[0]} ${P0[1]}z`, '#f2c078', fat(6))}${p('M60 200V352M130 240V352M200 282V352M270 322V352', 'none', fat(7, '#dca45c'))}${p(`M${P0[0]} ${P0[1] + 3}L${P1[0]} ${P1[1] + 3}H652`, 'none', fat(11, '#c98a4b'))}${p(`M${P0[0]} ${P0[1] - 1}L${P1[0]} ${P1[1] - 1}H650`)}${p('M22 60h16V140H22z', '#ff7a5c', fat(5))}${p('M652 262h20V372h-20z', '#ff7a5c', fat(5))}
${bin(8, '#d9f7c8', T('translate(0 14) scale(.62)', ARC(0, 0, 1)))}${bin(350, '#ffe3c2', T('scale(.9)', ARROW))}</svg>`;
  const gate = () => { const [x, y] = at(GATE); return `<svg viewBox="0 0 220 236"><g class="RL-bar"><g transform="translate(${x - 28} ${y + 8}) rotate(${DEG})">${p('M0 0V-104', 'none', fat(20))}${p('M0 0V-104', 'none', fat(13, '#5b7fe6'))}${el(0, -118, 25, 25, '#ffd23f', fat(5))}${p('M-9-112L0-126L9-112z', K, fat(3))}</g></g></svg>`; };

  const plans = new WeakMap();                                        // mỗi lượt: hai món lăn, hai món trượt, ưu tiên món mới của mức
  const plan = (c, lv) => {
    if (!plans.has(c)) { const pick = f => { const ks = G.shuffle(Object.keys(D).filter(k => rolls(k) === f && D[k][2] <= lv)), top = ks.filter(k => D[k][2] === lv); return [...new Set([top[0], ...ks])].slice(0, 2); }; plans.set(c, { list: G.shuffle([...pick(true), ...pick(false)]), i: 0 }); }
    return plans.get(c);
  };
  const its = k => EN(`It's ${D[k][0]}.`), told = k => [EN(rolls(k) ? 'It rolls!' : 'It slides!'), `${D[k][1]} ${rolls(k) ? 'lăn' : 'trượt'}.`];
  const ASK = EN('Roll or slide?'), TIP = 'Con đoán rồi chạm vào hình nhé.', GO = EN('Let it go!'), GOTIP = 'Con chạm nút vàng để thả nhé.';

  // chờ một trong các nút; ngồi yên thì nhắc tối đa hai lần, bấm 🔊 thì đọc lại
  const wait = (c, bs, ask, tip, mark) => c.guard(new Promise((ok, no) => {
    const all = [...bs, c.ear]; let busy = true, from = 0, t = 0, nags = 0;
    const open = () => { clearTimeout(t); if (nags < 2) t = setTimeout(() => { if (busy || !c.alive()) return; nags++; hear([].concat(ask, tip)); }, 7000); mark(true); busy = false; c.lock(all, false); from = performance.now(); };
    const shut = () => { clearTimeout(t); busy = true; mark(false); c.lock(all, true); };
    const early = () => busy || performance.now() - from < 350;
    const hear = async x => { shut(); try { await c.say(x); open(); } catch (e) { no(e); } };
    bs.forEach(b => { b.onclick = () => { if (early()) return; G.sfx('tap'); shut(); ok(b); }; });
    c.ear.onclick = () => { if (!early()) hear(ask); };
    all.forEach(b => { b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; });
    open();
  }));

  game({
    id: 'be_roll', zone: 'world', title: 'Lăn Hay Trượt', icon: '🛝', skill: 'kh.be_lantruot', color: '#d8f5c4', rounds: 4,
    tile: p('M2 44L98 88V96H2z', '#f2c078') + p('M2 44L98 88', 'none', fat(5, '#c98a4b')) + T('translate(14 13) rotate(24.6) scale(.38)', A.RL_block) + T('translate(54 28) rotate(30 21 21) scale(.4)', A.RL_ball),
    items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][2] }])),
    bg: meadow('#d3f1ff', '#b0e58c', '#83d067'),
    css: `.RL{position:absolute;inset:0}.RL-r{position:absolute;left:0;top:0;width:680px;height:668px}.RL-r>svg{position:absolute;inset:0;width:680px;height:668px;overflow:visible;pointer-events:none}
.RL-o{position:absolute;left:0;top:0;width:0;height:0;z-index:2;pointer-events:none}.RL-o i{position:absolute;display:block;left:${-Z / 2}px;width:${Z}px;height:${Z}px}.RL-o.show{z-index:3}.RL-o.show i{animation:RL-show .45s ease-in-out infinite alternate}
.RL-g{position:absolute;left:28px;top:-8px;width:220px;height:236px;background:none;border:0;padding:0;z-index:4}.RL-g svg{width:220px;height:236px;overflow:visible;display:block;pointer-events:none}.RL-bar{transition:transform .3s ease-in}.RL-g.open .RL-bar{transform:translate(46px,-84px);opacity:0;transition:transform .3s ease-in,opacity .3s}.RL-g.hot .RL-bar{animation:RL-hot .5s ease-in-out infinite alternate}
.RL-d{position:absolute;width:26px;height:20px;border-radius:50%;background:#fff;border:3px solid #c9b79a;animation:RL-dust .6s ease-out forwards;pointer-events:none;z-index:1}
.RL-b{position:absolute;left:712px;top:4px}.RL-b .BK-c{width:280px;height:254px;margin-bottom:28px}.RL-b .BK-c>svg{width:auto;height:auto}
.RL-b .pick{background:#fff3a8}.RL-b .dim{opacity:.35}.RL-b .hint{animation:RL-pulse .5s ease-in-out infinite alternate;background:#fff3a8}
@keyframes RL-show{to{transform:translateY(-12px) scale(1.12)}}@keyframes RL-hot{to{transform:translate(7px,-13px)}}@keyframes RL-pulse{to{transform:scale(1.06)}}@keyframes RL-dust{from{transform:scale(.4)}to{transform:translate(-26px,-22px) scale(1.2);opacity:0}}`,
    hello: 'Mình thả đồ xuống dốc nhé. Con đoán xem lăn hay trượt.', end: [EN('Round things roll!'), 'Tròn thì lăn, phẳng thì trượt. Bean giỏi quá!'],
    ask: k => [its(k), ASK], label: k => `${D[k][0]} (${rolls(k) ? 'lăn' : 'trượt'})`, told,
    card: k => ({ ask: [its(k), ASK], show: svg('RL_' + k, 190), opts: [{ html: pic(k, rolls(k), 200), ok: true }, { html: pic(k, !rolls(k), 200) }], why: told(k), brief: told(k) }),
    lines: [EN('Roll!'), 'Lăn.', EN('Slide!'), 'Trượt.', EN('Look!'), EN('These roll!'), EN('These slide!'), TIP, GO, GOTIP],
    play: async (c, _, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = pl.list[n], ans = rolls(k) ? RO : SL;
      const box = G.el('div', 'RL'), rp = G.el('div', 'RL-r', ramp), side = G.el('div', 'RL-b'); box.append(rp, side); c.main.appendChild(box);
      const thing = j => { const e = G.el('div', 'RL-o', `<i style="top:${-bot(j) * Z / 100}px">${svg('RL_' + j, Z)}</i>`); e._k = j; rp.appendChild(e); return e; };
      const move = (e, x, y, d = 0, spin = 0) => { e.style.transform = `translate(${x}px,${y}px) rotate(${d}deg)`; const v = e.firstChild.firstChild; v.style.transform = `rotate(${spin}deg)`; };
      const slot = j => { const g = pl.list.filter(x => rolls(x) === rolls(j)), i = g.indexOf(j); return [(rolls(j) ? 8 : 350) + 90 + i * 138, 612]; };
      const all = pl.list.slice(0, n).map(j => { const e = thing(j); move(e, ...slot(j)); return e; });
      const it = thing(k); all.push(it); move(it, ...place(S0));
      it.animate([{ marginTop: '-190px', opacity: 0 }, { marginTop: '8px', opacity: 1, offset: .8 }, { marginTop: 0 }], { duration: 550, easing: 'ease-in' });
      const gt = G.el('button', 'RL-g', gate()); gt.disabled = true; gt.setAttribute('aria-label', 'Thả'); rp.appendChild(gt);
      const btns = [RO, SL].map(j => { const b = G.el('button', 'BK-c', pic(k, j === RO, 240)); b._k = j; side.appendChild(b); return b; }), right = btns.find(b => b._k === ans);
      c.lock([...btns, gt, c.ear], true);

      // đoán: chạm hình nào cũng được
      await c.say(its(k));
      if (!n) for (const [b, a, v] of [[btns[0], 'Roll!', 'Lăn.'], [btns[1], 'Slide!', 'Trượt.']]) { b.classList.add('hint'); await c.say([EN(a), v]); b.classList.remove('hint'); }
      await c.say(ASK);
      const b = await wait(c, btns, [its(k), ASK], TIP, v => { if (v) right.dataset.ok = '1'; else delete right.dataset.ok; }), first = b === right;
      b.classList.add('pick'); btns.find(o => o !== b).classList.add('dim'); c.mood('wow');

      // bé tự nhấc thanh chắn
      gt.classList.add('hot'); await c.say(GO);
      await wait(c, [gt], GO, GOTIP, v => { if (v) gt.dataset.count = '1'; else delete gt.dataset.count; });
      gt.classList.remove('hot'); gt.classList.add('open'); G.sfx('pop'); await c.nap(180);

      // chạy xuống dốc: món tròn vừa đi vừa quay và chạy tới chặn; món phẳng giữ nguyên mặt đáy, ra khỏi dốc là dừng
      const R = D[k][4] * Z / 100, roll = rolls(k), stopAt = L + END - P1[0] - (roll ? R : Z / 2);
      await c.guard(new Promise(ok => {
        let s = S0, v = 0, last = 0, turn = 0, hiss = 0;
        const step = t => {
          if (!c.alive() || !it.isConnected) return ok();
          const dt = Math.min(34, last ? t - last : 16) / 1000; last = t;
          if (s < L) v += (roll ? 520 : 230) * dt; else v = roll ? v * (1 - .5 * dt) - Math.sign(v) * 60 * dt : Math.max(0, v - 1300 * dt);
          s += v * dt; if (s > stopAt) { s = stopAt; note(130, .18, 'sine', .28, 80); v = -v * .22; }
          if (roll && s > L && Math.abs(v) < 6) v = 0;
          const [x, y, d] = place(s); move(it, x, y, d, roll ? (s - S0) / R * 180 / Math.PI : 0);
          if (roll) { const q = Math.floor(s / (R * 1.57)); if (q !== turn) { turn = q; if (v > 0) note(200 + (q % 2) * 60, .07, 'sine', .22); } }
          else if (t - hiss > 170) { hiss = t; noise(.2, 700, .14); const e = G.el('div', 'RL-d'); e.style.cssText = `left:${x - 40}px;top:${y - 40}px`; rp.appendChild(e); setTimeout(() => e.remove(), 650); }
          if (v === 0 && s > L) return ok();
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }));
      await c.nap(150);
      btns.forEach(o => { o.classList.remove('pick'); o.classList.toggle('dim', o !== right); if (o === right) c.re(o, 'ok'); });
      // thấy gì đọc nấy; đoán khác thì vẫn là một điều mới biết
      if (first) { await c.say(told(k)); await c.good(k, true); }
      else { G.learn.q(`be_roll:${k}`); G.learn.answer(false); G.learn.clear(); await c.say([EN('Look!'), ...told(k)]); c.mood('happy'); }
      // cất vào ngăn của nó
      const m = it.style.transform.match(/-?[\d.]+/g).map(Number), [sx, sy] = slot(k); move(it, sx, sy);
      it.animate([{ transform: `translate(${m[0]}px,${m[1]}px)` }, { transform: `translate(${(m[0] + sx) / 2}px,${Math.min(m[1], sy) - 60}px)`, offset: .45 }, { transform: `translate(${sx}px,${sy}px)` }], { duration: 550, easing: 'ease-in-out' }); G.sfx('pop'); await c.nap(600);
      if (n === pl.list.length - 1) for (const [f, line] of [[true, 'These roll!'], [false, 'These slide!']]) {
        const g = all.filter(e => rolls(e._k) === f); g.forEach(e => e.classList.add('show')); btns.forEach(o => { o.classList.remove('ok'); o.classList.toggle('dim', (o._k === RO) !== f); }); await c.say(EN(line)); await c.nap(800); g.forEach(e => e.classList.remove('show'));
      }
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


// ===== Trò của Bean: cửa hàng Teddy (be_shop) =====
// Giá ghi bằng số xu vẽ. Bé chọn món đúng giá (mức 2: món mình đủ xu mua), rồi trả từng xu, đếm theo từng xu; đủ xu thì món hàng vào giỏ.
// Xu giả vờ hình bàn chân gấu, không giống tiền thật.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_muaban': 'Trả đúng số xu' });
  const N = '', EW = ['', 'one', 'two', 'three', 'four', 'five'], VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm'], cap = s => s[0].toUpperCase() + s.slice(1);
  const coins = n => EW[n] + (n === 1 ? ' coin' : ' coins');
  const COIN = el(50, 54, 45, 44, '#c2571f') + el(50, 48, 45, 44, '#ffb02e') + el(50, 48, 35, 34, '#ffd978', 'stroke="#d9811a" stroke-width="3"') + el(50, 57, 14, 11.5, '#a85a22', N) + [[30, 44, -20], [42, 32, -8], [58, 32, 8], [70, 44, 20]].map(([x, y, r]) => el(x, y, 5.5, 7.5, '#a85a22', `transform="rotate(${r} ${x} ${y})"`)).join('');
  const CAR = p('M6 66V54q0-8 10-9l12-3q8-20 20-20h14q12 0 20 20q12 2 12 12v12z', '#3fa7f0') + p('M34 42q5-13 14-13h2v13zM56 29h6q8 0 13 13H56z', '#e4f6ff') + el(28, 68, 12, 12, '#4a3a63') + el(28, 68, 4.5, 4.5, '#ffd23f', N) + el(74, 68, 12, 12, '#4a3a63') + el(74, 68, 4.5, 4.5, '#ffd23f', N) + el(91, 54, 3, 4, '#ffd23f', N);
  const GOODS = { apple: A.apple, banana: A.banana, milk: A.milk, bread: A.bread, cake: A.cake, ball: A.ball, duck: A.duck, car: CAR, umb: A.umbrella };
  const NAMES = Object.keys(GOODS);
  // xu xếp trong khung w x h, tối đa ba xu một hàng
  const pile = (n, r = 15) => { const rows = n > 3 ? [Math.ceil(n / 2), Math.floor(n / 2)] : [n]; return rows.map((m, j) => Array.from({ length: m }, (_, i) => `<g transform="translate(${60 + (i - (m - 1) / 2) * r * 2.25 - r} ${40 + (j - (rows.length - 1) / 2) * r * 2.2 - r}) scale(${r / 50})">${COIN}</g>`).join('')).join(''); };
  const tag = (n, w) => `<svg viewBox="0 0 120 80" style="width:${w}px;height:${w * 2 / 3}px;display:block;overflow:visible">${p('M8 4H112q5 0 5 5V71q0 5-5 5H8q-5 0-5-5V9q0-5 5-5z', '#fff', S.replace('"3"', '"2.5"'))}${pile(n)}</svg>`;

  // khoá p<giá>: tìm món giá ấy. b<xu>: mình có ngần ấy xu, mua được món nào (đúng một món đủ xu)
  const Q = { p1: [0, [1], [3]], p2: [0, [2], [4, 5]], p3: [0, [3], [1, 5]], p4: [1, [4], [1, 2]], p5: [1, [5], [1, 3]], b1: [2, [1], [3, 4]], b2: [2, [1, 2], [4, 5]], b3: [2, [2, 3], [5, 5]], b4: [2, [3, 4], [5, 5]] };
  const isB = k => k[0] === 'b', m = k => +k[1];
  const ask = k => (isB(k) ? [EN(`You have ${coins(m(k))}.`), EN('What can you buy?')] : [EN(`Find the one for ${coins(m(k))}!`)]);
  const that = j => EN(`That's ${coins(+j.split(':')[0])}.`), pay = n => EN(`Pay ${coins(n)}!`), num = i => EN(cap(EW[i]) + '!');
  const HERE = EN('Here you are!'), TIP = 'Con chạm vào từng đồng xu nhé.', MORE = EN('We need more coins.'), PAID = n => `${cap(VN[n])} xu, đủ rồi!`;
  const carts = new WeakMap();                                        // giỏ của mỗi lượt chơi

  const awn = `<svg viewBox="0 0 1000 96" style="width:1000px;height:96px;display:block;overflow:visible">${Array.from({ length: 10 }, (_, i) => p(`M${i * 100} 6h100v54q0 30-50 30t-50-30z`, i % 2 ? '#fff' : '#ff6b6b', S.replace('"3"', '"6"'))).join('')}${p('M-8 2H1008V20H-8z', '#c98a4b', S.replace('"3"', '"6"'))}</svg>`;
  const BACK = `<svg viewBox="0 0 230 250">${p('M34 92Q36 8 115 8T196 92', 'none', S.replace('"3"', '"20"'))}${p('M34 92Q36 8 115 8T196 92', 'none', S.replace('"3"', '"10"').replace(K, '#e0a35a'))}${el(115, 104, 104, 22, '#8a5a34', S.replace('"3"', '"6"'))}</svg>`;
  const FRONT = `<svg viewBox="0 0 230 250">${p('M11 104Q115 146 219 104L198 224Q195 240 178 240H52Q35 240 32 224z', '#e0a35a', S.replace('"3"', '"6"'))}${p('M20 150Q115 188 210 150M27 190Q115 224 203 190M70 122l8 114M115 130v110M160 122l-8 114', 'none', S.replace('"3"', '"4"').replace(K, '#a86f3c'))}</svg>`;

  game({
    id: 'be_shop', zone: 'math', title: 'Cửa Hàng Teddy', icon: '🛒', skill: 'toan.be_muaban', color: '#ffd9d9', rounds: 4,
    tile: Array.from({ length: 5 }, (_, i) => p(`M${4 + i * 18.4} 10h18.4v14q0 9-9.2 9t-9.2-9z`, i % 2 ? '#fff' : '#ff6b6b')).join('') + `<g transform="translate(6 38) scale(.5)">${A.apple}</g><g transform="translate(54 50) scale(.44)">${COIN}</g>`,
    items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k][0] }])), bg: meadow('#ffeccc', '#ffd59b', '#f3b873'),
    css: `.BSH{position:absolute;inset:0}.BSH>*{position:absolute}.BSH svg{display:block;overflow:visible}
.BSH-w{left:0;top:0;z-index:6}.BSH-bar{left:0;width:1000px;top:436px;height:34px;background:#d99a5b;border:6px solid ${K};border-radius:14px;box-sizing:border-box}
.BSH-g{top:112px;height:326px;border-radius:36px;background:#fffaf0;border:7px solid ${K};box-shadow:0 9px 0 ${K};padding:6px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;transition:opacity .35s,transform .35s;animation:BK-in .45s backwards;z-index:3}
.BSH-v{left:30px;top:496px;height:160px;display:flex;align-items:center;gap:14px;border-radius:50px;background:#b06ad0;border:7px solid ${K};padding:0 34px;box-sizing:border-box}
.BSH-c{width:138px;height:138px;padding:0;border:0;background:none;border-radius:50%;z-index:8;transition:left .4s ease-out,top .4s ease-out,width .4s,height .4s;animation:BK-in .35s backwards}.BSH-c svg{width:100%;height:100%;pointer-events:none}.BSH-c:not(.in):not(:disabled) svg{animation:BSH-bob 1.2s ease-in-out infinite alternate}
.BSH-c.in{pointer-events:none;z-index:7}.BSH-c.hop svg{animation:BSH-hop .45s}.BSH-c.left{opacity:.55}
.BSH-o{border-radius:50%;border:5px dashed #b98a4a;background:rgba(255,255,255,.6);box-sizing:border-box;z-index:5}
.BSH-i{z-index:9;transition:transform .8s cubic-bezier(.4,-.4,.6,1)}.BSH-i.bob svg{animation:BSH-hop .6s ease-out infinite}
.BSH-b{left:764px;width:230px;height:250px}.BSH-b svg{width:230px;height:250px;position:absolute;inset:0}
.BSH-tr{background:#fffaf0;border:7px solid ${K};border-radius:44px;box-sizing:border-box;box-shadow:0 9px 0 ${K};animation:BK-in .4s backwards}
.BSH-pu{left:0;top:470px;width:868px;height:186px;border-radius:60px 60px 80px 80px;background:#b06ad0;border:7px solid ${K};box-sizing:border-box}.BSH-pu::after{content:"";position:absolute;left:10px;right:10px;top:8px;height:0;border-top:6px dashed #e3bdf2}
@keyframes BSH-bob{to{transform:translateY(-7px)}}@keyframes BSH-hop{45%{transform:translateY(-16px) scale(1.12)}}`,
    hello: 'Teddy mở cửa hàng. Con nhìn giá, rồi trả từng đồng xu nhé.', end: [EN('Thank you! Come again!'), 'Bean đi chợ giỏi quá!'],
    ask, label: k => (isB(k) ? `Có ${m(k)} xu, mua được món nào` : `Tìm món giá ${m(k)} xu`), told: k => [HERE],
    lines: [TIP, MORE, HERE, ...[1, 2, 3, 4, 5].flatMap(n => [that(n + ':'), pay(n), num(n), PAID(n)])],
    card: k => {
      const [, ok, no] = Q[k], g = (n, a) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${svg(GOODS[a], 96)}${tag(n, 104)}</div>`, i = NAMES.indexOf('apple') + Object.keys(Q).indexOf(k), n = ok[ok.length - 1];
      return { ask: ask(k), show: tag(m(k), 260), opts: [{ html: g(n, NAMES[i % 9]), ok: true }, { html: g(no[no.length - 1], NAMES[(i + 4) % 9]) }], why: [that(n + ':')], brief: [that(n + ':')] };
    },
    play: async (c, k, lv) => {
      const cart = carts.get(c) || []; carts.set(c, cart);
      const [, ok, no] = Q[k], price = G.shuffle(ok)[0], fresh = G.shuffle(NAMES.filter(a => !cart.includes(a)));
      const wrong = isB(k) || lv ? no : G.shuffle(no).slice(0, 1), list = G.shuffle([price, ...wrong].map((n, i) => ({ n, a: fresh[i], k: `${n}:${fresh[i]}` })));
      const box = G.el('div', 'BSH'); c.main.appendChild(box);
      const add = (cls, css, html = '', tg = 'div') => { const e = G.el(tg, cls, html); e.style.cssText = css; box.appendChild(e); return e; };
      add('BSH-w', '', awn); const bar = add('BSH-bar', '');
      const W = 268, gap = 40, x0 = 500 - (list.length * W + (list.length - 1) * gap) / 2;
      const btns = list.map((o, i) => { const b = add('BSH-g', `left:${x0 + i * (W + gap)}px;width:${W}px;animation-delay:${i * .1}s`, svg(GOODS[o.a], 156) + tag(o.n, 176), 'button'); b._k = o.k; b._o = o; return b; });
      // ví của mình: mức 0 cho thấy số xu cần tìm, mức 2 cho thấy số xu mình có; mức 1 chỉ nghe
      const purse = lv !== 1 || isB(k) ? add('BSH-v', '', svg(COIN, 108).repeat(m(k))) : null; if (purse) purse.style.left = 500 - (m(k) * 122 - 14 + 82) / 2 + 'px';
      let missed = 0;                                                 // câu giảng chỉ đọc lần sai đầu, cho lượt khỏi dài
      const right = list.find(o => o.n === price), first = await c.choose(right.k, btns, ask(k), { q: k, wrong: j => (isB(k) && !missed++ ? [that(j), MORE] : [that(j)]) });

      // trả tiền: món hàng và khay có đúng ngần ấy chỗ đặt xu
      const got = btns.find(b => b._k === right.k); btns.forEach(b => { if (b !== got) { b.style.opacity = 0; b.style.transform = 'scale(.7)'; } }); if (purse) purse.style.opacity = 0;
      await c.nap(350); c.root.querySelector('.BK-host').classList.remove('joy'); btns.forEach(b => b.remove()); if (purse) purse.remove(); bar.style.top = '396px';
      const item = add('BSH-i', 'left:24px;top:176px;width:216px;height:216px', svg(GOODS[right.a], 216)), n = price, Z = 82, tx = 262, tw = 476;
      add('BSH-tr', `left:${tx}px;top:236px;width:${tw}px;height:132px`);
      const slot = i => [tx + tw / 2 + (i - (n - 1) / 2) * (Z + 8) - Z / 2, 302 - Z / 2];
      for (let i = 0; i < n; i++) add('BSH-o', `left:${slot(i)[0]}px;top:${slot(i)[1]}px;width:${Z}px;height:${Z}px`);
      const seat = i => `translate(${[40, 104, 72, 100][i % 4]}px,${[30, 26, 6, 40][i % 4]}px) scale(.9)`;
      add('BSH-b', 'top:148px;z-index:3', BACK); cart.forEach((a, i) => { const e = add('BSH-i', 'left:764px;top:148px;width:100px;height:100px;z-index:4;transition:none', svg(GOODS[a], 100)); e.style.transform = seat(i); }); add('BSH-b', 'top:148px;z-index:5;pointer-events:none', FRONT);
      add('BSH-pu', ''); const have = isB(k) ? m(k) : 5, cx = i => 434 + (i - (have - 1) / 2) * 158 - 69;
      const cs = Array.from({ length: have }, (_, i) => add('BSH-c', `left:${cx(i)}px;top:498px;animation-delay:${i * .06}s`, `<svg viewBox="0 0 100 100">${COIN}</svg>`, 'button'));
      // chạm nhanh thì xu vẫn bay ngay, lời đếm nối theo sau
      let put = 0, idle = 0, nags = 0, hand = null, talk = Promise.resolve(), saying = 0, done, fail; const full = new Promise((r, j) => { done = r; fail = j; });
      const arm = () => { clearTimeout(idle); if (nags < 2 && put < n) idle = setTimeout(() => { if (saying || !c.alive() || put >= n) return; nags++; const f = cs.find(b => !b.classList.contains('in')); if (!hand) { hand = add('BK-hand', `left:${f.offsetLeft + 50}px;top:560px`, '👆'); } speak([pay(n), TIP]); }, 7000); };
      const speak = (t, before) => { saying++; clearTimeout(idle); talk = talk.then(() => { if (before) before(); return c.say(t); }).then(() => { if (!--saying) arm(); }); talk.catch(fail); return talk; };
      const mark = () => { const f = cs.find(b => !b.classList.contains('in')); cs.forEach(b => delete b.dataset.count); if (put < n && f) f.dataset.count = 1; };
      const drop = b => {
        if (put >= n || b.classList.contains('in')) return;
        const i = put++, [x, y] = slot(i); if (hand) { hand.remove(); hand = null; }
        b.classList.add('in'); b.style.animation = 'none'; b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.width = b.style.height = Z + 'px'; note(880 + i * 90, .16, 'triangle', .25, 1200 + i * 90); mark();
        const l = speak(num(i + 1), () => c.re(b, 'hop')); if (put === n) { cs.filter(o => !o.classList.contains('in')).forEach(o => { o.disabled = true; o.classList.add('left'); }); l.then(done, () => {}); }
      };
      cs.forEach(b => { b.onclick = () => drop(b); b.onpointerup = e => { if (!e.isPrimary) drop(b); }; });
      const again = () => { if (!saying && put < n) speak(pay(n)); }; c.ear.onclick = again; c.ear.onpointerup = e => { if (!e.isPrimary) again(); }; c.ear.disabled = false; c.ear.classList.remove('g-locked');
      mark(); speak(pay(n)); await c.guard(full); clearTimeout(idle); c.ear.onclick = c.ear.onpointerup = null;

      // đủ xu: chuông kêu, món hàng nhảy vào giỏ
      note(1319, .5, 'sine', .22); await c.nap(120); note(1760, .7, 'sine', .22); item.classList.add('bob'); await c.say(PAID(n)); item.classList.remove('bob');
      const end = c.say(HERE); end.catch(() => {}); item.style.transformOrigin = '0 0'; item.style.transform = 'translate(300px,-150px) scale(.8)'; await c.nap(500); item.style.zIndex = 4; item.style.transition = 'transform .6s ease-in'; item.style.transform = `translate(740px,-28px) ${seat(cart.length)} scale(${100 / 216})`; await c.nap(620); G.sfx('pop'); cart.push(right.a); await end; await c.nap(250);
      return first;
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
  const ding = i => { const f = HZ[i]; note(f, 1.1, 'sine', .2); note(f * 2, .5, 'triangle', .04); note(f * 4, .22, 'sine', .05); noise(.025, 3200, .08); };
  const boom = strong => { note(strong ? 150 : 210, .16, 'sine', strong ? .12 : .08, 60); noise(.05, 5200, .04); };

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
        const ev = []; let t = 0, t0; seq.forEach((i, n) => { ev.push([t, i, n]); t += len[n]; });
        if (band) for (let q = 0; q < Math.round(t); q++) ev.push([q, -1, q]);
        ev.sort((a, b) => a[0] - b[0]); t0 = performance.now() + 60;
        const at = x => { const d = t0 + x * beat - performance.now(); if (d < -250) t0 -= d; return c.nap(Math.max(0, d)); };   // tắt màn rồi mở lại: chơi tiếp, không dồn nốt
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
      const split = G.shuffle(three ? G.shuffle([[2, 2, 1], [3, 1, 1]])[0] : lv > 0 ? [3, 2] : G.shuffle([[3, 1], [2, 2]])[0]);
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
          if (o.done || from) return;                              // ngón đầu tiên chạm món đồ giữ món đó, kể cả khi bàn tay đang tì lên màn
          if (cur !== o) { if (cur) { c.re(e, 'no'); G.sfx('pop'); } return; }
          o.want = 0; from = [ev.clientX, ev.clientY, ev.pointerId]; e.style.animation = 'none'; try { e.setPointerCapture(ev.pointerId); } catch (x) {}
        };
        e.onpointermove = ev => { if (!from || ev.pointerId !== from[2] || o.done) return; const z = box.getBoundingClientRect().width / 1000; e.classList.add('held'); at((ev.clientX - from[0]) / z, (ev.clientY - from[1]) / z, '', 1.1); };
        e.onpointercancel = ev => { if (from && ev.pointerId === from[2]) { from = null; if (!o.done) back(); } };
        e.onpointerup = ev => {
          if (!from || ev.pointerId !== from[2]) return; from = null; if (o.done) return;
          const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
          const hit = btns.find(b => { const q = b.getBoundingClientRect(); return !b.classList.contains('gone') && x > q.left - 10 && x < q.right + 10 && y > q.top - 10; });
          if (!hit) return back();
          // thả lúc Teddy còn đang đọc: món đồ chờ trên giỏ, đọc xong mới tính
          const w = o.want = {}, go = () => {
            if (o.want !== w || o.done || !e.isConnected) return;
            if (hit.classList.contains('gone')) return back();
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

