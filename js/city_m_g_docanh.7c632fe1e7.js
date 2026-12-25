// Nhiệm vụ của Bum "Đảo Biển Bịa" (thay q_docanh, q_dungbia): Bum đội mũ thuyền trưởng, tự đọc biển tiếng Anh ngắn để tìm cô gà đẻ trứng vàng.
// Gió làm lẫn hết biển báo nên có biển nói thật, có biển nói bịa. Còn cô gà thì ngủ khì trên mũ bác Vịt từ đầu tới cuối.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, INK = '#2b2140', GOLD = '#ffd23f', WOOD = '#b9774a', CREAM = '#fffaf0';
  const some = (l, n) => G.shuffle([...l]).slice(0, n), one = l => l[Math.floor(Math.random() * l.length)];

  // ---------- kho từ của hai trò cũ
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', v: 'vvv', x: 'ks' };
  const parts = w => w.match(/ck|ll|./g), PETS = ['cat', 'dog', 'pig', 'hen', 'fox'], THINGS = ['hat', 'cup', 'bag', 'bed', 'bus', 'box'];
  const HUE = { red: '#f0402f', black: '#3d3a4a', pink: '#ff8fc4' }, COLS = Object.keys(HUE), OBJ = ['bus', 'hat', 'cup', 'sock', 'bag'], PHR = ['red bus', 'black hat', 'pink cup', 'red sock', 'black bag', 'pink hat', 'red cup', 'pink bag'].map(s => s.split(' '));
  const CLUE = { fish: ['It has a fin.', 'fin'], bus: ['I can sit in it.', 'sit'], hat: ['A man has it on.', 'man'] };
  const STEP = { hut: 'Run to the hut.', log: 'Hop on the log.', bell: 'Hit the bell.', net: 'Get the net.', rock: 'Dig at the rock.', hill: 'Dig at the hill.' };
  // con vật trong câu (gà mái để dành cho câu cuối) và chỗ đứng: on, in là độ cao chân con vật; z, s: lùi, thu nhỏ khi ở trong
  const ANI = ['cat', 'dog', 'pig', 'fox', 'bat'];
  const PLACE = { box: { on: 1.62, in: .55 }, bin: { on: 1.95, in: .95 }, van: { on: 2.95, in: .95, s: .72, x: -.35 }, hut: { on: 2.95, in: .1, z: .35, s: .74 }, bed: { on: 1.02 }, bus: { on: 2.35 }, log: { on: 1.2 }, rug: { on: .14 }, tub: { in: .5 }, mud: { in: -.35 }, net: { in: .1 }, bag: { in: .75 } }, TALL = { on: 2.32, under: 0, s: .72 };      // TALL: giường chân cao, ở mức 2 có thêm chỗ dưới gầm
  const SPOTS = Object.keys(PLACE), BOTH = ['box', 'bin', 'van', 'hut'], REDS = ['bus', 'van', 'bed', 'box', 'bin'], preps = (o, tall) => (tall ? ['on', 'under'] : ['on', 'in'].filter(p => PLACE[o][p] != null));

  // ---------- câu trên biển. f = { a: con vật, p: on | in, o: chỗ, red }
  const art = o => (o === 'mud' ? 'the' : 'a');
  const words = (f, lv) => (lv === 1 ? [['a'], [f.a, 'a'], [f.p, 'p'], [art(f.o)], [f.o, 'o']] : [['The'], [f.a, 'a'], ['is'], [f.p, 'p'], ['the'], ...(f.red ? [[f.red === true ? 'red' : f.red, 'red']] : []), [f.o, 'o']]).map(([w, k]) => ({ w, k }));
  const chunks = (f, lv) => (f.p === 'under' ? [[`The ${f.a} is`, 3], [`under the ${f.o}`, 3]] : lv === 1 ? [[`a ${f.a}`, 2], [`${f.p} ${art(f.o)} ${f.o}`, 3]] : [[`The ${f.a}`, 2], [`is ${f.p} the ${f.red ? 'red ' : ''}${f.o}.`, f.red ? 5 : 4]]);
  const text = (f, lv) => words(f, lv).map(x => x.w).join(' ') + (lv === 1 ? '' : '.'), slug = f => `${f.a}-${f.p}-${f.red ? 'red-' : ''}${f.o}`;
  const same = (s, f) => s.a === f.a && s.p === f.p && s.o === f.o && (!s.red || !!f.red), badKey = (s, f) => ['a', 'p', 'o'].find(k => s[k] !== f[k]) || (s.red && !f.red ? 'red' : null);
  const like = (a, b) => [0, 1, 2].filter(i => a[i] === b[i]).length, near = (w, l, no = []) => G.shuffle(l.filter(x => x !== w && !no.includes(x))).sort((a, b) => like(b, w) - like(a, w));

  // ---------- lời. D, B: nguyên văn hai trò cũ (đã có giọng); T: câu mới
  const D = {
    read: 'Con tự đọc biển nhé. Kho báu nấp sau hình nào?', hint: 'Khó quá thì con chạm loa để nghe từng âm nhé.', you: 'Con chọn', spell: 'Trên biển là từ khác. Mình đọc từng âm nhé.', blend: 'Con nối các âm lại nhé.', is: 'Từ này đọc là', pair: 'Hai chữ màu xanh chỉ đọc một âm.',
    extra: 'Danh sách không ghi món này.', col: 'Màu chưa khớp. Mình đọc từ chỉ màu nhé.', obj: 'Màu đúng rồi, nhưng đồ vật chưa khớp.', need: 'Mình cần từ',
    put: 'Con đọc câu, rồi đưa đúng bạn tới đúng chỗ nhé.', who: 'Chưa đúng bạn rồi. Mình đọc tên bạn ấy nhé.', line: 'Mình đọc lại chỗ đang sáng nhé.', on: 'nghĩa là ở trên.', in: 'nghĩa là ở trong.', under: 'nghĩa là ở dưới.',
    clue: 'Con đọc hai câu. Hình nào hợp với cả hai câu?', half: 'Màu đúng rồi, nhưng câu thứ hai chưa hợp.', fish: 'nghĩa là nó có vây.', bus: 'nghĩa là mình ngồi vào trong được.', hat: 'nghĩa là có người đang đội nó.',
    fix: 'Sửa lại là đúng rồi!', dig: 'Đào thôi! Kho báu đây rồi!', end: 'Con tự đọc biển và tìm ra kho báu rồi! Con đọc giỏi lắm!',
  };
  const B = { sort2: 'Đúng thì vào dấu tích. Bịa thì vào dấu chéo.', find: 'Câu này có một từ bịa.', ear: 'Mình đọc từng âm, con ghép lại nhé.', key: 'Con để ý từ này nhé.', notRed: 'Chỗ này không phải màu đỏ.', still: 'Thay từ này thì vẫn bịa.', lied: 'Bắt được câu bịa rồi!', fact: 'Câu này nói thật.', self: 'Giờ con đọc to cả câu nhé.' };
  const T = {
    hat: 'Mũ này cho con. Bây giờ con là thuyền trưởng!', egg1: 'Ơ, trứng vàng! Ở đâu rơi ra thế nhỉ?', list: 'Biển ghi hai món phải mang ra đảo. Con đọc rồi nhặt đủ nhé.', egg2: 'Bộp! Lại một quả nữa! Mưa trứng à?',
    boat: 'Con lái thuyền có bánh xe ra đảo nhé!', wind: 'Gió làm lẫn hết biển báo. Có biển nói bịa đấy con!', sort: 'Con đọc biển, rồi nhìn các bạn nhé.', no: 'Con nhìn xem, không đúng như biển rồi.', bench: 'Mấy tấm biển bịa, mình đóng thành ghế ngồi!',
    real: 'Biển này đang nói bịa. Con làm cho nó thành thật nhé!', first: 'Con đón một bạn trước nhé.', flip: 'Con đứng vào ô để đổi từ cho đúng nhé.', route: 'Con đọc ba câu, rồi đi theo đúng thứ tự nhé.', feather: 'Ơ, chỉ có một cái lông gà thôi!',
    last: 'Ba biển cuối cùng, chỉ một biển nói thật.', where: 'Cô gà của bác đang ở đâu?', me: 'Hả? Ở ngay trên mũ của bác á?', hen: 'Cục ta cục tác! Mũ êm quá, tôi ngủ quên mất!', heavy: 'Hoá ra trứng rơi từ trên đầu bác xuống!',
  };
  const story = h => [`${h} ơi, cô gà đẻ trứng vàng của bác đi lạc rồi!`, 'Biển báo toàn tiếng Anh. Con đọc giúp bác nhé?'];

  // ---------- biển gỗ trên màn hình
  const CSS = `.GD-b{background:repeating-linear-gradient(0deg,#ffe9bd 0 24px,#f8d99c 24px 27px);border:7px solid #7a4a22;border-radius:20px;box-shadow:0 9px 0 #5e3716;padding:6px 26px 10px;font-weight:900;color:${INK};line-height:1.16;white-space:nowrap;text-align:center;font-size:62px}
.GD-b>div{display:flex;gap:.24em;justify-content:center;border-radius:12px;transition:background .2s}.GD-b>div.on{background:#ffe14d}.GD-w{border-radius:14px;padding:0 5px;display:inline-flex;transition:background .2s}.GD-w.on{background:#ffe14d}.GD-w b{font-weight:900;display:inline-block;transition:transform .15s}.GD-w b.t{color:#1467c4}.GD-w b.on{color:#d81e5b;transform:translateY(-6px) scale(1.25)}
.GD-w.lat{animation:GD-l .4s}@keyframes GD-l{50%{transform:rotateX(90deg)}}.GD-b.s{font-size:44px;padding:4px 18px 8px;border-width:6px}.CT-lab .CT-c.GD-p{padding:0;border:0;background:none;box-shadow:none;min-width:0;min-height:0}.CT-lab.GD-t{z-index:3000!important}.CT-c.GD-x{position:relative;top:190px;left:70px}.CT-lab.bad .GD-b{background:#ffc3cf}.CT-lab.ok .GD-b{background:#d3ffc0}`;
  const wd = (w, i) => { const t = w.replace(/\W/g, ''), z = w.slice(t.length); return `<span class="GD-w" data-i="${i}" data-w="${t.toLowerCase()}">${parts(t).map(x => `<b${/^(ck|ll)$/.test(x) ? ' class="t"' : ''}>${x}</b>`).join('')}${z}</span>`; };
  const plank = (rows, small) => { let i = 0; return `<div class="GD-b${small ? ' s' : ''}">${rows.map(r => `<div>${r.split(' ').map(w => wd(w, i++)).join('')}</div>`).join('')}</div>`; };
  const cut = (f, lv) => { const l = text(f, lv).split(' '), n = lv === 1 ? 2 : 3; return [l.slice(0, n).join(' '), l.slice(n).join(' ')]; };
  const svg = s => `<svg viewBox="0 0 100 100" style="width:84px;height:84px"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
  const ICON = { on: svg(`<path d="M18 58h64v34H18z" fill="#e0a45c"/><circle cx="50" cy="36" r="16" fill="#ff8a3d"/><path d="M80 12v26M70 28l10 12 10-12" fill="none"/>`), in: svg(`<circle cx="50" cy="46" r="17" fill="#ff8a3d"/><path d="M14 50h14v24h44V50h14v42H14z" fill="#e0a45c"/><path d="M50 4v18M41 14l9 10 9-10" fill="none"/>`), under: svg(`<path d="M12 30h76v16H12zM18 46h10v44H18zM72 46h10v44H72z" fill="#e0a45c"/><circle cx="50" cy="72" r="16" fill="#ff8a3d"/>`) };

  // ---------- con vật ngồi chồm hỗm, đầu to
  const FUR = { cat: ['#ffb347', '#fff0d2'], dog: ['#b98050', '#f6dfc2'], pig: ['#ff9dbb', '#ffd0de'], hen: ['#ffffff', '#fff3dc'], fox: ['#f46a2b', '#ffffff'], bat: ['#7a5cc9', '#c9b5ff'] };
  const pet = (p, k, nap) => {
    const [c, l] = FUR[k]; p.ball(0, .6, 0, .62, c, { seg: 12, sy: 1.02 }); p.ball(0, .56, .28, .42, l, { seg: 9, sz: .85 }); p.ball(0, 1.5, .06, .66, c, { seg: 14, sy: .9 });
    for (const s of [-1, 1]) {
      p.ball(s * .3, .12, .42, .2, k === 'hen' ? '#ff9a2e' : k === 'fox' ? INK : l, { seg: 7, sy: .6, sz: 1.3 });
      if (nap) p.box(s * .26, 1.55, .64, .24, .06, .05, INK, { rz: s * .25 }); else { p.ball(s * .25, 1.58, .6, .125, INK, { seg: 8 }); p.ball(s * .25 + .04, 1.63, .7, .045, '#ffffff', { seg: 5 }); }
      p.ball(s * .45, 1.36, .48, .11, '#ff8fa8', { seg: 6, sz: .4 });
      if (k === 'cat' || k === 'fox') { p.cone(s * .4, 1.88, 0, .27, k === 'fox' ? .68 : .5, c, { seg: 4, rz: -s * .22 }); p.cone(s * .39, 1.92, .09, .15, k === 'fox' ? .44 : .3, k === 'fox' ? INK : '#ff9fb8', { seg: 4, rz: -s * .22 }); }
      if (k === 'cat') for (const j of [0, 1]) p.box(s * .56, 1.32 - j * .11, .54, .46, .035, .035, INK, { rz: s * (.12 - j * .22) });
      if (k === 'dog') p.ball(s * .66, 1.42, .04, .23, '#6d4426', { seg: 8, sy: 2, sz: .8, rz: s * .2 });
      if (k === 'pig') p.cone(s * .4, 1.92, .12, .22, .34, '#ff7a9e', { seg: 4, rz: -s * .45, rx: .35 });
      if (k === 'hen') p.ball(s * .62, .68, 0, .3, '#efe6da', { seg: 8, sx: 1, sy: 1.2, sz: 1.5 });
      if (k === 'bat') { p.cone(s * .42, 1.86, 0, .3, .62, c, { seg: 5, rz: -s * .3 }); p.ball(s * 1.05, .95, -.08, .62, '#5d42a6', { seg: 8, sy: .85, sz: .16, rz: s * .35 }); p.ball(s * 1.6, 1.2, -.1, .38, '#5d42a6', { seg: 7, sy: .8, sz: .2, rz: s * .7 }); p.cone(s * .13, 1.2, .64, .06, .16, '#ffffff', { seg: 4, rx: PI }); }
    }
    if (k === 'hen') { p.cone(0, 1.42, .66, .16, .36, '#ff9a2e', { seg: 5, rx: PI / 2 }); for (const [y, z, r] of [[2.1, .3, .17], [2.2, .07, .21], [2.1, -.16, .17]]) p.ball(0, y, z, r, '#ef3340', { seg: 7, sz: .8 }); p.ball(0, 1.2, .66, .13, '#ef3340', { seg: 6, sy: 1.4 }); p.cone(0, .7, -.42, .4, .85, '#efe6da', { seg: 6, rx: -.9 }); }
    else if (k === 'pig') { p.cyl(0, 1.38, .58, .25, .2, '#ff7a9e', { seg: 10, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(s * .09, 1.38, .8, .05, '#a5405d', { seg: 5 }); }
    else if (k !== 'bat') { p.ball(0, 1.34, .56, .27, l, { seg: 9, sy: .72, sz: k === 'fox' ? 1.5 : 1 }); p.ball(0, 1.44, k === 'fox' ? .95 : .82, .1, k === 'cat' ? '#ff7f9f' : INK, { seg: 6 }); p.ball(-.62, .45, -.42, k === 'fox' ? .32 : .16, c, { seg: 7, sy: k === 'fox' ? 1.7 : 2.8, rz: .7 }); }
  };
  const wheels = (p, xs, z, r = .45) => xs.forEach(x => { p.cyl(x, r, z, r, .24, INK, { seg: 14, rx: PI / 2 }); p.cyl(x, r, z + .08, r * .45, .2, '#e8edf5', { seg: 9, rx: PI / 2 }); });
  // chỗ đứng. red: sơn đỏ; op: đang mở (có bạn ở trong)
  const LOOK = {
    box(p, c = '#dba566', op) { p.box(0, 0, 0, 2.6, 1.45, 2, c); if (op) { p.box(0, 1.4, 0, 2.3, .1, 1.7, '#5f3a1c', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 1.62, 1.12, 0, .85, .1, 1.9, c, { rz: -s * .6 }); p.box(0, 1.05, 1.3, 2.5, .1, .75, c, { rx: .75 }); } else { p.box(0, 1.42, 0, 2.7, .2, 2.1, c); p.box(0, .02, 1.01, .5, 1.6, .06, '#fff3d6', { flat: 1 }); p.box(0, 1.6, 0, .5, .04, 2.12, '#fff3d6', { flat: 1 }); } p.box(-.8, .3, 1.02, .5, .3, .04, '#8a5a34', { flat: 1 }); },
    bin(p, c = '#43b86a', op) { p.cyl(0, 0, 0, .95, 1.7, c, { seg: 18, r2: 1.2 }); for (let i = -2; i <= 2; i++) p.box(Math.sin(i * .42) * 1.06, .25, Math.cos(i * .42) * 1.06, .12, 1.1, .08, '#ffffff', { ry: i * .42, flat: 1 }); p.ring(0, 1.7, 0, 1.2, .09, c, { rx: PI / 2 }); if (op) { p.cyl(0, 1.66, 0, 1.12, .06, '#26402f', { seg: 18, flat: 1 }); p.at(1.75, .1, .3, 0, q => q.cyl(0, 1.1, 0, 1.15, .16, c, { seg: 18, rz: 1.25 })); } else p.cyl(0, 1.72, 0, 1.32, .22, c, { seg: 18 }); },
    van(p, c = '#4aa3ff', op) { p.soft(-.2, .4, 0, 4.2, .95, 2, c, { b: .2 }); p.box(-.35, 1.3, -.85, 3.6, 1.5, .2, op ? '#27345e' : c); p.box(-1.95, 1.3, 0, .55, 1.5, 1.9, c); p.box(1.15, 1.3, 0, .35, 1.5, 1.9, c); p.soft(-.4, 2.65, 0, 3.8, .3, 2.1, c, { b: .12 }); p.soft(1.75, 1.1, 0, .9, .8, 1.85, c, { b: .2 }); p.box(1.4, 1.75, 0, .12, .85, 1.6, '#cfeeff', { rz: .35 }); if (!op) p.box(-.4, 1.35, .8, 2.7, 1.3, .1, '#cfeeff', { top: '#f2fbff' }); p.box(-.2, .75, 1.01, 4, .16, .06, '#ffffff', { flat: 1 }); p.ball(2.2, .95, .7, .18, '#fff3b0', { seg: 7 }); wheels(p, [-1.45, 1.25], .92); },
    hut(p, c = '#ffe0a8', op) { p.box(0, 0, -.9, 2.9, 2.1, .2, op ? '#8a5f34' : c); for (const s of [-1, 1]) { p.box(s * 1.38, 0, 0, .2, 2.1, 1.9, c); p.box(s * 1.13, 0, .92, .62, 2.1, .16, c); } if (!op) { p.box(0, 0, .8, 1.7, 1.9, .1, '#a5652f'); p.ball(.5, .95, .9, .1, GOLD, { seg: 6 }); } p.box(0, 1.8, .92, 2.4, .35, .18, c); p.cyl(0, 2.05, 0, 2.65, .9, '#e0a83e', { seg: 4, r2: 1.45, ry: PI / 4, top: '#ffd77a' }); for (let i = 0; i < 8; i++) p.box(-1.65 + i * .47, 1.9, 1.86, .26, .34, .08, i % 2 ? '#c98f2c' : '#f0c25e', { rz: (i % 3 - 1) * .14 }); },
    bed(p, c = '#5aa9ff') { for (const s of [-1, 1]) for (const z of [-.8, .8]) p.box(s * 1.6, 0, z, .2, .5, .2, '#8a5a34'); p.soft(-1.65, .2, 0, .2, 1.7, 2, '#a9693c', { b: .08 }); p.soft(1.65, .2, 0, .2, 1, 2, '#a9693c', { b: .08 }); p.soft(0, .42, 0, 3.1, .55, 1.9, c, { b: .15 }); p.soft(-1.1, .9, 0, .75, .3, 1.4, '#ffffff', { b: .13 }); p.box(.35, .97, 0, .3, .03, 1.94, '#ffffff', { flat: 1 }); p.box(1, .97, 0, .3, .03, 1.94, '#ffffff', { flat: 1 }); },
    tall(p, c) { for (const s of [-1, 1]) for (const z of [-.8, .8]) p.box(s * 1.6, 0, z, .24, 1.4, .24, '#8a5a34'); p.at(0, 1.3, 0, 0, q => LOOK.bed(q, c)); },
    bus(p, c = '#ffcf33') { p.soft(0, .4, 0, 4.4, 1.95, 1.9, c, { b: .3 }); for (let i = 0; i < 3; i++) p.box(-1.6 + i * 1.05, 1.3, .93, .85, .68, .08, '#cfeeff', { top: '#f2fbff' }); p.box(1.6, .6, .93, .75, 1.38, .08, '#cfeeff', { top: '#f2fbff' }); p.box(0, .95, .94, 2.6, .14, .06, '#ffffff', { flat: 1 }); p.ball(2.15, .85, .6, .18, '#fff3b0', { seg: 7 }); wheels(p, [-1.35, 1.2], .88); },
    log(p) { p.cyl(-1.6, .62, 0, .62, 3.2, '#a3703f', { seg: 14, rz: -PI / 2 }); p.cyl(1.56, .62, 0, .52, .08, '#f0cd98', { seg: 14, rz: -PI / 2, flat: 1 }); p.cyl(-1.6, .62, 0, .52, .08, '#f0cd98', { seg: 14, rz: PI / 2, flat: 1 }); for (const [x, y] of [[-.8, .5], [.1, .8], [.7, .4]]) p.box(x, y, .58, .8, .07, .08, '#734b26', { flat: 1 }); p.cyl(-1, 1, .2, .15, .6, '#a3703f', { seg: 7, rz: .5 }); p.ball(-1.3, 1.62, .2, .22, '#6cc95a', { seg: 7, sy: .5 }); },
    rug(p) { p.box(0, 0, 0, 3.6, .1, 2.3, '#a86bff', { flat: 1 }); p.box(0, .03, 0, 3.1, .1, 1.8, '#ffe27a', { flat: 1 }); p.box(0, .05, 0, 2.7, .1, 1.45, '#ff7ab0', { flat: 1 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) p.box(s * 1.95, 0, -1 + i * .33, .34, .06, .12, '#ffe27a', { flat: 1 }); },
    tub(p) { p.soft(0, .25, 0, 3, 1.05, 1.9, '#ffffff', { b: .35 }); p.soft(0, 1.2, 0, 3.15, .2, 2.05, '#e4effa', { b: .09 }); p.box(0, 1.34, 0, 2.6, .08, 1.5, '#8fdcff', { flat: 1 }); for (const [x, z] of [[-1.1, .6], [1.1, .6], [-1.1, -.6], [1.1, -.6]]) p.ball(x, .15, z, .22, GOLD, { seg: 7 }); for (const [x, z, r] of [[-1, .5, .3], [-.72, .72, .22], [.9, .55, .33], [1.15, .2, .22], [.55, .75, .2]]) p.ball(x, 1.48, z, r, '#f4fcff', { seg: 8 }); p.cyl(1.5, 1.2, -.4, .1, 1, '#9fb0c4', { seg: 7 }); p.box(1.3, 2.1, -.4, .55, .14, .16, '#9fb0c4'); },
    mud(p) { p.ball(0, .02, 0, 1.95, '#7b4d2b', { seg: 16, sy: .12, sz: .7 }); p.ball(.9, .02, .5, .9, '#7b4d2b', { seg: 12, sy: .2, sz: .7 }); p.ball(-1, .03, -.4, 1, '#8f5c35', { seg: 12, sy: .22, sz: .7 }); for (const [x, z, r] of [[-1.3, .7, .16], [1.5, -.4, .2], [.7, .9, .13]]) p.ball(x, .28, z, r, '#a06a40', { seg: 7 }); },
    net(p) { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cyl(Math.cos(a) * .95, 0, Math.sin(a) * .95, .035, 1.35, '#4d93bd', { seg: 4, flat: 1, rz: -Math.cos(a) * .2, rx: Math.sin(a) * .2 }); } for (const [y, r] of [[.35, 1], [.75, 1.08], [.05, .95]]) p.ring(0, y, 0, r, .035, '#4d93bd', { rx: PI / 2, seg: 18 }); p.ring(0, 1.32, 0, 1.24, .1, '#e0a45c', { rx: PI / 2, seg: 20 }); p.cyl(1.2, 1.3, 0, .1, 2, '#c98a4b', { seg: 7, rz: -.9 }); },
    bag(p, c = '#ff7ab0') { p.soft(0, 0, 0, 2.5, 1.7, 1.5, c, { b: .22 }); p.box(0, 1.66, 0, 2.1, .08, 1.1, '#7c2852', { flat: 1 }); p.ring(0, 1, .78, .62, .09, GOLD, { seg: 16 }); p.box(0, .98, .78, 1.6, .75, .24, c, { flat: 1 }); p.box(0, .55, .78, .5, .36, .1, GOLD); },
    hat(p, c = HUE.black) { p.cyl(0, 0, 0, 1.55, .14, c, { seg: 22 }); p.cyl(0, .1, 0, .88, 1.35, c, { seg: 18, r2: 1 }); p.cyl(0, .16, 0, .92, .36, GOLD, { seg: 18 }); },
    cup(p, c = HUE.pink) { p.cyl(0, 0, 0, .72, 1.5, c, { seg: 18, r2: .98 }); p.cyl(0, 1.44, 0, .84, .1, '#6b3f22', { seg: 18, flat: 1 }); p.ring(1.12, .85, 0, .42, .12, c, { seg: 14 }); p.cyl(0, .55, 0, .86, .22, '#ffffff', { seg: 18, r2: .9 }); for (const x of [-.25, .2]) p.ball(x, 1.95, 0, .14, '#ffffff', { seg: 6, sy: 2 }); },
    sock(p, c = HUE.red) { p.soft(-.25, .5, 0, .8, 1.5, .7, c, { b: .22 }); p.soft(.15, 0, 0, 1.6, .75, .72, c, { b: .3 }); p.soft(-.25, 1.75, 0, .95, .4, .82, '#ffffff', { b: .12 }); for (const y of [.95, 1.3]) p.box(-.25, y, 0, .84, .14, .74, '#ffffff', { flat: 1 }); },
    fish(p, c = HUE.red) { p.ball(0, .95, 0, .95, c, { seg: 14, sy: .72, sz: .5 }); p.cone(1.65, .95, 0, .7, 1, c, { seg: 4, rz: PI / 2, sz: .3 }); p.cone(-.05, 1.45, 0, .5, .85, '#ffb52e', { seg: 4, rz: -.5, sz: .3 }); p.ball(-.5, 1.12, .36, .17, '#ffffff', { seg: 8 }); p.ball(-.53, 1.12, .49, .08, INK, { seg: 6 }); p.ball(-.9, .8, .1, .13, '#ffb3c0', { seg: 6 }); p.box(.1, .6, .46, .1, .65, .05, '#ffffff', { flat: 1 }); p.cyl(0, 0, 0, .5, .14, '#6fd0f2', { seg: 14 }); p.cyl(0, .1, 0, .08, .3, '#ffffff', { seg: 6 }); },
    rock(p) { p.ball(0, .7, 0, 1.15, '#9ea3b6', { seg: 8, sy: .85 }); p.ball(.8, .4, .3, .65, '#b5b9ca', { seg: 7 }); p.ball(-.8, .35, .3, .55, '#868ba0', { seg: 7 }); },
    hill(p) { p.ball(0, 0, 0, 1.8, '#6cc644', { seg: 16, sy: .95, sz: .8 }); p.ball(.9, 0, .5, .9, '#7fd656', { seg: 10 }); p.flowers(-.1, 1.35, 4, 1.6, .3); p.cyl(0, 1.6, 0, .05, 1, '#ffffff', { seg: 5 }); p.box(.35, 2.25, 0, .65, .35, .05, '#ff5d5d'); },
    bell(p) { for (const s of [-1, 1]) p.box(s * 1.1, 0, 0, .2, 2.6, .2, '#8a5a34'); p.box(0, 2.5, 0, 2.6, .22, .3, '#8a5a34'); p.cyl(0, .9, 0, .85, .25, GOLD, { seg: 16, r2: .7 }); p.cyl(0, 1.12, 0, .7, .85, GOLD, { seg: 16, r2: .42 }); p.ball(0, 1.95, 0, .42, GOLD, { seg: 12, sy: .7 }); p.ball(0, .85, 0, .2, '#a8641c', { seg: 8 }); },
  };
  const draw = (w, col) => p => (FUR[w] ? pet(p, w) : LOOK[w](p, col ? HUE[col] : undefined, w === 'bag'));
  const thing = (w, col, z = 0, s = .8) => p => p.at(0, 0, z, 0, draw(w, col), s);
  const egg = p => { p.ball(0, .42, 0, .34, GOLD, { seg: 12, sy: 1.28 }); p.ball(-.1, .56, .26, .08, '#fff7cf', { seg: 6 }); };
  const capHat = p => { p.cyl(0, 0, 0, .5, .2, '#22336b', { seg: 16, r2: .54 }); p.cyl(0, .18, 0, .55, .16, '#ffffff', { seg: 16, r2: .74 }); p.ball(0, .36, 0, .73, '#ffffff', { seg: 16, sy: .22 }); p.ball(0, .03, .4, .4, INK, { seg: 10, sy: .13, sz: .7 }); p.ball(0, .2, .54, .13, GOLD, { seg: 8, sz: .5 }); };
  const boatOn = p => {                                                 // vỏ thuyền vịt úp quanh chiếc xe vàng
    for (const s of [-1, 1]) { p.box(s * 1.42, .35, -.2, .2, .85, 4.3, '#ee5145'); p.box(s * 1.44, 1.15, -.2, .3, .14, 4.4, CREAM); p.box(s * .75, .35, 2.45, .2, .85, 1.95, '#ee5145', { ry: -s * .8 }); p.box(s * .75, 1.15, 2.45, .3, .14, 2.05, CREAM, { ry: -s * .8 }); p.ring(s * 1.56, .8, .4, .3, .1, '#ffffff', { ry: PI / 2, seg: 12 }); }
    p.box(0, .35, -2.35, 3, .85, .2, '#ee5145'); p.box(0, 1.15, -2.35, 3.1, .14, .3, CREAM); p.ball(0, 1.75, 2.95, .5, '#ffd84d', { seg: 12 }); p.ball(0, 1.62, 3.42, .22, '#ff9440', { seg: 8, sy: .4, sz: 1.3 }); for (const s of [-1, 1]) p.ball(s * .22, 1.9, 3.34, .09, INK, { seg: 6 });
    p.cyl(0, .8, 1.95, .1, 5, '#8a5a34', { seg: 7 }); p.box(0, 4.1, 2.05, 2.5, 1.35, .08, '#ffffff'); p.box(0, 4.5, 2.05, 2.52, .45, .12, '#5ab8f5', { flat: 1 }); p.box(.45, 5.5, 1.95, .9, .42, .06, GOLD);
  };
  const post = p => { p.cyl(0, 0, 0, .13, 1.7, '#8a5a34', { seg: 7 }); p.soft(0, 1.15, .1, 1.9, .95, .16, '#ffe0a0', { b: .07 }); for (const y of [1.42, 1.72]) p.box(0, y, .2, 1.3, .09, .03, '#8a5a34', { flat: 1 }); };
  const chest = p => { p.box(0, 0, 0, 2.6, 1, 1.6, '#b86f35'); p.box(0, .98, 0, 2.3, .06, 1.3, '#55300f', { flat: 1 }); p.at(0, 1, -.8, 0, q => q.box(0, 0, -.1, 2.6, 1.1, .35, '#c9803f', { rx: -.35 })); for (const s of [-1, 1]) p.box(s * .85, 0, .02, .24, 1.03, 1.64, GOLD); p.box(0, .5, .82, .4, .45, .1, GOLD); };
  const feather = p => { p.ball(0, .9, 0, .28, '#ffffff', { seg: 8, sy: 2.6, sz: .3, rz: -.35 }); p.cyl(-.42, 0, 0, .04, 1.9, '#e6d7bd', { seg: 5, rz: -.35 }); };

  async function steps(m, lv) {
    const Q = C.blocks.port, S = C.blocks.beach, L1 = lv === 1, P = C.player, duck = C.who('nport');
    const css = document.createElement('style'); css.textContent = CSS; document.head.appendChild(css); m.clean(() => css.remove());
    const home = () => { duck.x = duck.home.x; duck.z = duck.home.z; duck.yaw = duck.home.yaw; duck.anim = 'idle'; }; m.clean(home);
    const free = () => { m.shot(null); C.san = C.pal.spot = null; while (P.frozen) C.freeze(false); }, hold = (x = 0, z = 0) => { if (!P.frozen) C.freeze(true); C.san = { x: duck.x, z: duck.z }; if (x) C.pal.spot = { x: duck.x + x, z: duck.z + z }; }; m.clean(() => { C.san = null; });
    const loop = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };

    // ---- đọc: sáng chữ, đánh vần, đọc cả câu
    const W = (el, k) => el.querySelector(typeof k === 'number' ? `[data-i="${k}"]` : `[data-w="${k}"]`), all = el => [...el.querySelectorAll('.GD-w')];
    const lit = async (l, t) => { l = [].concat(l).filter(Boolean); l.forEach(e => e.classList.add('on')); try { await m.say(t); } finally { l.forEach(e => e.classList.remove('on')); } };
    let paired = false;
    const spell = async (el, k) => { const e = W(el, k); if (!e) return; const ps = parts(e.dataset.w), bs = [...e.querySelectorAll('b')]; e.classList.add('on'); try { if (!paired && ps.some(x => x.length > 1)) { paired = true; await m.say(D.pair); } for (let i = 0; i < ps.length; i++) { bs[i].classList.add('on'); await m.say(EN(SND[ps[i]])); await m.nap(160); bs[i].classList.remove('on'); } } finally { e.classList.remove('on'); } };
    const at = (f, k) => words(f, lv).findIndex(x => x.k === k), tell = async (f, el) => { const s = el ? all(el) : []; let i = 0; for (const [t, n] of chunks(f, lv)) { await lit(s.slice(i, i + n), EN(t)); i += n; } };
    const help = async (el, f) => { if (lv === 3) return; await m.say(B.ear); await spell(el, at(f, 'a')); await lit(W(el, at(f, 'p')), EN(f.p)); await spell(el, at(f, 'o')); };
    // biển lớn treo giữa hai cột ở cuối sân
    const board = (c, rows, o = {}) => {
      const x = c.x + (o.x || 0), z = c.z + (o.z == null ? .2 : o.z), y = o.y || 4.3, h = o.w || 4.2, l = m.label(plank(rows), { x, y, z }, { far: 300, ref: 25, max: o.max || 1.15, min: .6, top: () => 108, giu: true });
      const g = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * h, 0, 0, .2, y + 2.2 + (rows.length > 1 ? 1.4 : 0), '#8a5a34', { seg: 8 }); p.ball(s * h, y + 2.3 + (rows.length > 1 ? 1.4 : 0), 0, .32, GOLD, { seg: 8 }); } p.box(0, y - .2, -.1, h * 2, .22, .22, '#8a5a34'); }, x, 0, z - .1, { shadow: false });
      return { el: l.el, remove() { l.remove(); g.remove(); } };
    };
    // chỗ đứng và con vật trong cảnh thật
    const spot = (o, red, x, z, tall) => {
      const v = { o, red, x, z, now: null }, mk = op => m.prop(p => LOOK[tall ? 'tall' : o](p, red ? HUE.red : undefined, op), x, 0, z, { sr: 1.7 }), A = mk(false), Z = preps(o, tall).includes('in') ? mk(true) : null, flat = !preps(o, tall).includes('on');
      const see = op => { A.g.visible = !op; if (Z) Z.g.visible = !!op; }; see(flat);
      v.leave = () => { if (v.now) v.now.remove(); v.now = null; see(flat); };
      v.put = (a, p, nap) => { v.leave(); const k = tall ? TALL : PLACE[o], i = p !== 'on'; see(p === 'in'); v.now = m.prop(q => q.at(0, 0, 0, 0, r => pet(r, a, nap), .82 * (i && k.s || 1)), x + (i && k.x || 0), k[p], z + (i && k.z || 0), { shadow: false }); return v.now; };
      v.hop = async () => { if (!v.now) return; const n = v.now; G.sfx('pop'); await n.move(n.x, n.y0 - .14, n.z, 520, .9); };
      v.remove = () => { v.leave(); A.remove(); if (Z) Z.remove(); }; return v;
    };

    // ---- mở đầu: cô gà đáp xuống mũ bác Vịt rồi ngủ khì, bác chẳng hay
    const hp = new C.Paint(); hp.at(0, 0, 0, 0, p => { pet(p, 'hen', true); p.cyl(0, -.05, 0, .8, .3, '#d9a441', { seg: 12, r2: 1 }); }, .62); const hen = hp.mesh(); duck.v.J.head.add(hen); hen.position.set(0, 1.5, -.05);
    const noHen = () => { if (hen.parent) { hen.removeFromParent(); hen.traverse(o => o.geometry && o.geometry.dispose()); } }; m.clean(noHen);
    const zzz = m.label('<div style="font-size:44px">💤</div>', () => ({ x: duck.x + .9, y: 5.1 + Math.sin(C.now * 2) * .15, z: duck.z }), { far: 60 });
    const cap = m.prop(capHat, duck.x - 1, 3, duck.z + 1, { shadow: false, s: 1 });
    hold(-5.2, .6); m.shot({ x: duck.x - 1.2, z: duck.z + 1, y: 2.9, yaw: -.25, dist: 9.5, pitch: .2 }); await m.walk(duck.x - 3, duck.z + 1.6); P.yaw = .5;
    const talk = m.say(T.hat); talk.catch(() => {}); await m.tween(1100, u => { hen.position.set((1 - u) * 5, 1.5 + (1 - u) * 4 + Math.sin(u * 20) * .12, -.05); hen.rotation.z = Math.sin(u * 24) * .25 * (1 - u); }); hen.position.set(0, 1.5, -.05); hen.rotation.z = 0; await cap.move(P.x, 2.1, P.z, 700, 1.2);
    { // mũ bám theo đầu bé: nghiêng, nhún, ngồi xe đều không rơi; đang đội mũ thưởng cao thì chồng lên trên
      let r = null, head = null, up = 0; const v = cap.g.position.clone(), bam = () => { r = C.hero.a.root; head = null; r.traverse(o => { if (!head && o !== r && !o.isMesh && o.children.length && o.position.y > 1 && Math.abs(o.position.x) < .01) head = o; }); if (head) { r.updateWorldMatrix(true, true); const cao = new window.THREE.Box3().setFromObject(r).max.y - r.position.y; up = (cao > 2.95 ? cao - .8 : 1.93) - (head.getWorldPosition(v).y - r.position.y); } };
      loop(() => { if (r !== C.hero.a.root) bam(); if (!head) { cap.g.position.set(r.position.x, r.position.y + 1.93, r.position.z); cap.g.rotation.y = r.rotation.y; return; } head.updateWorldMatrix(true, false); cap.g.position.copy(head.localToWorld(v.set(0, up, 0))); head.getWorldQuaternion(cap.g.quaternion); });
    } G.sfx('star'); await talk; free();
    // trứng vàng rơi từ mũ xuống
    const eggs = [], drop = async line => { hold(-4.6, .4); m.shot({ x: duck.x - .8, z: duck.z + .6, y: 2.5, yaw: -.2, dist: 8.5, pitch: .16 }); await m.nap(500); hen.position.y = 1.75; const e = m.prop(egg, duck.x - .2, 3.9, duck.z + .5, { sr: .5 }); eggs.push(e); G.sfx('pop'); await e.move(duck.x - 1.2, 0, duck.z + 1.1, 520, .5); hen.position.y = 1.5; await e.move(duck.x - 2, 0, duck.z + 1.6, 420, .8); await m.say(line); free(); };

    // ================= HỒI 1: BẾN CẢNG (Biển Báo Kho Báu)
    const pc = { x: Q.x, z: Q.z }, up = { x: 0, z: 0 };
    // 1. đọc biển, đi tới đúng vật; trứng vàng nấp sau vật đó
    {
      let rows, opts, exp, brief, again, key, said, clue;
      if (L1) {
        const w = one([...ANI.slice(0, 4), ...THINGS]), far = G.shuffle([...ANI, ...THINGS].filter(x => x[0] !== w[0] && x.slice(-2) !== w.slice(-2))), a = far[0], b = far.find(x => x[0] !== a[0]); rows = [w]; key = 'tu-' + w; said = [EN(w)];
        opts = [w, a, b].map((x, i) => ({ ok: !i, x, build: thing(x, null, -1.3) })); again = bd => spell(bd.el, w);
        exp = async (o, bd) => { await m.say([D.you, EN(o.x), D.spell]); await spell(bd.el, w); await m.say(D.blend); }; brief = (o, bd) => lit(W(bd.el, w), [D.is, EN(w)]);
      } else if (lv === 2) {
        const [c, n] = one(PHR), c2 = one(COLS.filter(x => x !== c)), n2 = one(OBJ.filter(x => x !== n)); rows = [`a ${c} ${n}`]; key = `cum-${c}-${n}`; said = [EN(rows[0])];
        opts = [[c, n], [c2, n], [c, n2]].map((x, i) => ({ ok: !i, x, build: thing(x[1], x[0], -1.3) })); again = async bd => { await spell(bd.el, c); await spell(bd.el, n); };
        exp = async (o, bd) => { const bad = o.x[0] !== c; await m.say([D.you, ...o.x.map(EN), bad ? D.col : D.obj]); await spell(bd.el, bad ? c : n); await m.say(D.blend); }; brief = (o, bd) => { const w = o.x[0] !== c ? c : n; return lit(W(bd.el, w), [D.is, EN(w)]); };
      } else {
        const c = one(COLS), n = one(Object.keys(CLUE)), c2 = one(COLS.filter(x => x !== c)), n2 = one(Object.keys(CLUE).filter(x => x !== n)); rows = [`It is ${c}.`, CLUE[n][0]]; key = `manhmoi-${c}-${n}`; said = rows.map(EN); clue = 1;
        opts = [[c, n], [c2, n], [c, n2]].map((x, i) => ({ ok: !i, x, build: thing(x[1], x[0], -1.3) })); again = bd => spell(bd.el, c);
        exp = async (o, bd) => { if (o.x[0] !== c) { await m.say(D.col); await spell(bd.el, c); await m.say(D.blend); } else { await m.say(D.half); await lit(W(bd.el, CLUE[n][1]).parentNode, [EN(CLUE[n][0]), D[n]]); } }; brief = (o, bd) => (o.x[0] !== c ? lit(W(bd.el, c), [D.is, EN(c)]) : lit(W(bd.el, CLUE[n][1]).parentNode, [EN(CLUE[n][0]), D[n]]));
      }
      const bd = board(pc, rows, { w: L1 ? 3.2 : 5 }); void up;
      await m.choose({ key, label: 'Tự đọc biển: ' + rows.join(' '), panel: true, gap: 7.2, options: opts, ask: async re => { await m.say(clue ? D.clue : D.read); if (!re && !clue) await m.say(D.hint); if (re) await again(bd); }, explain: o => exp(o, bd), brief: o => brief(o, bd),
        after: async () => { const s = m._last || { x: Q.x, z: Q.z + 4 }, e = m.prop(egg, s.x, 0, s.z - 2.4, { s: 1.5, sr: .7 }); G.sfx('star'); await e.move(s.x + 1.6, 0, s.z + 1, 800, 3.4); for (let i = 0; i < said.length; i++) await lit([...bd.el.querySelectorAll('.GD-b>div')][i], said[i]); eggs.push(e); } });
      bd.remove();
    }
    await drop(T.egg1);

    // 2. (mức 1, 2) đọc danh sách, nhặt đúng hai món
    if (lv < 3) {
      let want, more; const name = x => (x[0] ? `a ${x[0]} ${x[1]}` : x[1]);
      if (L1) { const l = some([...ANI, ...THINGS], 11); want = l.slice(0, 2).map(w => [null, w]); more = l.slice(2).filter(x => want.every(w => w[1][0] !== x[0])).slice(0, 3).map(w => [null, w]); }
      else { const l = some(PHR, 8), a = l.find(x => /ck/.test(x.join(' '))), b = l.find(x => x[0] !== a[0] && x[1] !== a[1]); want = G.shuffle([[...a], [...b]]); more = [[b[0], a[1]], [a[0], b[1]], [COLS.find(c => c !== a[0] && c !== b[0]), a[1]]]; }
      const box = m.prop(chest, Q.x - 5.6, 0, Q.z + .9, { sr: 1.6 }), bd = board(pc, want.map(name), { w: L1 ? 3 : 4.6 }); let n = 0; const row = i => bd.el.querySelectorAll('.GD-b>div')[i];
      const exp = async o => { await m.say([D.you, ...o.x.filter(Boolean).map(EN), D.extra]); const i = want.findIndex(w => !w.got); const x = want[i]; await lit(row(i), D.line); await spell(row(i), x[0] && o.x[0] !== x[0] ? x[0] : x[1]); };
      await m.collect({ key: 'ruong-' + want.map(x => x.filter(Boolean).join('-')).join('-'), label: 'Đọc danh sách: ' + want.map(name).join(', '), shot: { x: Q.x, z: Q.z + 7, y: 2.6, yaw: 0, dist: 22, pitch: .5 },
        spots: G.shuffle([[-9, 6.6], [-2.6, 5.6], [3, 5.4], [8, 6.2], [-5.2, 10.2], [5.4, 10.2]]).map(([x, z]) => ({ x: Q.x + x, z: Q.z + z })), items: [...want.map(x => ({ ok: true, x, build: thing(x[1], x[0]) })), ...more.map(x => ({ ok: false, x, build: thing(x[1], x[0]) }))],
        ask: async re => { await m.say(T.list); if (re) for (let i = 0; i < 2; i++) for (const w of want[i].filter(Boolean)) await spell(row(i), w); }, explain: exp, brief: o => { const i = want.findIndex(w => !w.got); return lit(row(i), [D.extra, D.line]); },
        found: async o => { o.x.got = 1; const t = m.prop(thing(o.x[1], o.x[0], 0, .5), P.x, 2.6, P.z, { shadow: false }), k = n++; await Promise.all([t.move(Q.x - 6.1 + k * 1.05, .95, Q.z + .9, 900, 2.4), lit(row(want.indexOf(o.x)), EN(name(o.x)))]); G.sfx('pop'); const w = !paired && o.x.find(x => /ck/.test(x)); if (w) await spell(row(want.indexOf(o.x)), w); } });
      bd.remove(); await drop(T.egg2); box.g.visible = false;
    }

    // ================= RA ĐẢO: thuyền có bánh xe
    await m.ride('buggy', { say: T.boat }); { const bp = new C.Paint(); boatOn(bp); if (P.car) P.car.g.add(bp.mesh()); }
    const bc = { x: S.x, z: S.z }; m.at = 'beach'; duck.x = S.x - 11.6; duck.z = S.z + 2.6; duck.yaw = .5; duck.to = null;
    m.prop(p => { p.raw(new p.T.CylinderGeometry(1, 1, 1, 40), 0, -.1, 0, 15.5, .06, 9.6, '#7fdcf0', { flat: 1 }); p.raw(new p.T.CylinderGeometry(1, 1, 1, 40), 0, -.07, 0, 14.9, .06, 9, '#ffffff', { flat: 1 }); p.raw(new p.T.CylinderGeometry(1, 1, 1, 40), 0, -.04, 0, 14.5, .06, 8.6, '#ffe0a0', { flat: 1 }); }, S.x, 0, S.z + 7.4, { shadow: false });
    await m.go({ x: S.x + 12.5, z: S.z + 20.6 }, { say: T.wind, icon: '🏝️', r: 5.5 }); m.unride();

    // ================= HỒI 2: ĐẢO BIỂN BỊA (Đúng Hay Bịa?)
    const an = some(ANI, 5), ob = some(SPOTS, SPOTS.length), mkf = (a, o, p) => ({ a, o, p: p || one(preps(o)) }), nearO = (o, p, no) => near(o, SPOTS.filter(x => PLACE[x][p] != null), no)[0], swap = f => ({ ...f, p: f.p === 'on' ? 'in' : 'on' });
    const real = [], ha = f => async (it, b, api) => { api.el.classList.add('GD-x'); try { await f(it, b, api); } finally { api.el.classList.remove('GD-x'); } };      // lúc giảng, biển hạ xuống để không che các bạn
    // 3. đọc từng biển, nhìn cảnh thật: biển thật thì cắm xuống đảo, biển bịa thì bỏ vào thùng
    {
      let F, items;
      if (lv < 3) { const g1 = mkf(an[0], ob[0]), g2 = mkf(an[1], ob[1]); F = [g1, g2]; const cross = PLACE[g2.o][g2.p] != null ? { a: g1.a, o: g2.o, p: g2.p } : g1; items = [g1, g2, ...(L1 ? [{ ...g1, a: an[2] }] : [one([cross, { ...g1, a: near(g1.a, ANI, [g2.a])[0] }])]), { ...g2, o: nearO(g2.o, g2.p, [g1.o, g2.o]) }]; }
      else { const r = some(BOTH.filter(o => o !== 'hut'), 2), g1 = { ...mkf(an[0], r[0]), red: true }, g2 = mkf(an[1], r[1]); F = [g1, g2]; const k = one([2, 3]); items = [...some([g1, g2, { ...g1, red: false }], k), ...some([swap(g1), { ...g2, red: true }, { ...g1, a: g2.a }, swap(g2)], 5 - k)]; }
      const V = F.map((f, i) => { const v = spot(f.o, f.red, S.x + (i ? 3.2 : -3.2), S.z + 1); v.put(f.a, f.p); return v; }), truth = s => F.find(f => f.a === s.a) || F.find(f => f.o === s.o) || F[0]; let ny = 0, nn = 0; const junk = [];
      await m.sort({ key: 'may-' + F.map(slug).join('_'), label: 'Biển nói thật hay bịa: ' + F.map(f => text(f, lv)).join(' '), gap: 17, at: { x: S.x, z: S.z + 9.4 }, shot: { x: S.x, z: S.z + 7.4, y: 2.3, yaw: 0, dist: 21, pitch: .47 },
        bins: [{ id: 'y', html: '✅', y: 2.6, build: p => p.at(0, 0, -1.7, 0, post, 1.1) }, { id: 'n', html: '❌', y: 2.6, build: p => p.at(0, 0, -1.9, 0, q => { q.box(0, 0, 0, 2.6, .9, 1.6, '#c98a4b'); q.box(0, .88, 0, 2.3, .06, 1.3, '#5f3a1c', { flat: 1 }); for (const y of [.2, .6]) q.box(0, y, .82, 2.62, .1, .05, '#8a5a34', { flat: 1 }); }) }],
        items: items.map(s => ({ s, bin: F.some(f => same(s, f)) ? 'y' : 'n', html: plank(cut(s, lv), 1), cls: 'GD-p' })),
        ask: async re => { await m.say([T.sort, B.sort2]); if (re && help.it) await help(...help.it); }, show: (it, api) => { help.it = [api.el, it.s]; api.el.parentNode.classList.add('GD-t'); },
        explain: ha(async (it, b, api) => { if (it.bin === 'y') { await tell(it.s, api.el); await m.say(B.fact); return; } const f = truth(it.s), k = badKey(it.s, f); await m.say(B.key); await spell(api.el, at(it.s, k)); await lit(W(api.el, at(it.s, k)), EN(k === 'red' ? 'red' : it.s[k])); if (k === 'red') return m.say(B.notRed); await m.say(T.no); await tell(f); }),
        brief: ha(async (it, b, api) => { await tell(it.s, api.el); await m.say(it.bin === 'y' ? B.fact : T.no); }),
        placed: async (it, api) => { const y = it.bin === 'y', t = m.prop(post, P.x, 2.4, P.z, { shadow: false }); if (y) { real.push(t); const f = truth(it.s), v = V[F.indexOf(f)], i = ny++; await Promise.all([t.move(S.x - 8.4 + i * 1.1 - .6, 0, S.z + 1.2 - i * .5, 650, 1.4), tell(it.s, api.el), v.hop()]); } else { junk.push(t); const i = nn++; t.move(S.x + 8.5, .5 + i * .25, S.z + 2.9, 600, 2).then(() => { t.g.rotation.z = .5 - i * .5; }).catch(() => {}); await tell(it.s, api.el); } } });
      // biển bịa đóng thành ghế, hai bạn nhảy lên ngồi
      hold(); C.san = { x: S.x, z: S.z + 6 }; m.shot({ x: S.x, z: S.z + 4, y: 1.8, yaw: 0, dist: 12.5, pitch: .3 }); C.pal.spot = { x: S.x + 5, z: S.z + 7.5 }; await m.walk(S.x - 4.4, S.z + 7); V.forEach(v => v.remove()); const pals = F.map((f, i) => m.prop(p => p.at(0, 0, 0, 0, q => pet(q, f.a), .82), S.x + (i ? 3.2 : -3.2), 0, S.z + 1));
      const say = m.say(T.bench); say.catch(() => {}); await Promise.all(junk.map((t, i) => t.move(S.x - .6 + i, .4, S.z + 4, 600, 2))); junk.forEach(t => t.remove()); G.sfx('pop');
      const seat = m.prop(p => { p.box(0, .75, 0, 4.4, .2, 1.3, '#ffe0a0'); for (const y of [1.3, 1.85]) p.box(0, y, -.6, 4.4, .4, .14, '#ffe0a0'); for (const s of [-1, 1]) { p.box(s * 1.8, 0, 0, .25, .8, 1.1, '#8a5a34'); p.box(s * 1.8, .75, -.68, .2, 1.6, .14, '#8a5a34'); } }, S.x, 0, S.z + 4, { sr: 2 });
      await Promise.all(pals.map((q, i) => q.move(S.x + (i ? 1 : -1), .95, S.z + 4.05, 800, 2))); await say; await m.nap(400); pals.forEach(q => q.remove()); seat.remove(); C.pal.spot = null; free();
    }

    // 4. biển đang nói bịa: bế một bạn tới đúng chỗ cho biển thành thật
    const place4 = async () => {
      let f, defs, cast; const solo = SPOTS.filter(o => preps(o).length === 1);
      if (L1) { const d = some(solo, 2); f = mkf(an[3], d[0]); defs = d.map(o => ({ o })); cast = [f.a, an[0]]; }
      else if (lv === 2) { const b = one(BOTH), a = an[3] === 'bat' ? an[2] : an[3], u = Math.random() < .7; f = u ? { a, p: 'under', o: 'bed' } : mkf(a, b); defs = [{ o: b }, { o: 'bed', tall: true }]; cast = [f.a, ...near(f.a, ANI).slice(0, 2)]; }
      else { const b = one(BOTH.filter(o => o !== 'hut')); f = { ...mkf(an[3], b), red: true }; defs = [{ o: b, red: true }, { o: b }]; cast = [f.a, ...near(f.a, ANI).slice(0, 2)]; }
      defs = G.shuffle(defs); cast = G.shuffle(cast); let st = null, held = null, V, cs = {}; const zs = [], bd = board(bc, [text(f, lv)], { w: L1 ? 5 : 6.4, y: 6.1, z: -1.6 });
      const show = () => { V.forEach((v, i) => { if (st && st.i === i) v.put(st.a, st.p); else v.leave(); }); cast.forEach(a => { cs[a].pad.g.children.forEach(k => { k.visible = held !== a && !(st && st.a === a); }); }); if (held) m.carry({ build: p => p.at(0, -.2, 0, 0, q => pet(q, held), .7) }); else m.carry(null); };
      const clear = () => { st = null; held = null; show(); }, goal = () => zs.find(z => z.p === f.p && defs[z.i].o === f.o && !!defs[z.i].red === !!f.red), put = (a, z) => { held = null; st = { a, i: z.i, p: z.p }; show(); G.sfx('pop'); };
      await m.make({ key: 'dung-' + slug(f), label: 'Đọc rồi đưa đúng bạn tới đúng chỗ: ' + text(f, lv), shot: { x: 0, z: -1.2, y: 2.5, dist: 21.5, pitch: .5 }, okAt: [8.8, 3.6],
        build: api => { V = defs.map((d, i) => spot(d.o, d.red, S.x + (i ? 4.6 : -4.6), S.z + (d.tall ? -.4 : .4), d.tall)); defs.forEach((d, i) => { const ps = preps(d.o, d.tall); ps.forEach((p, j) => { const z = { i, p }; zs.push(z); api.pad((i ? 4.6 : -4.6) + (ps.length > 1 ? (j ? 1.75 : -1.75) : 0), -1.3, ICON[p], () => { if (held) put(held, z); else return m.say(T.first); }, { y: .4, r: 1.6, ref: 17 }); }); });
          cast.forEach((a, i) => { cs[a] = api.pad((i - (cast.length - 1) / 2) * 4.6, 2.9, '', () => { if (st && st.a === a) st = null; held = a; show(); }, { build: thing(a, null, -.5, .78) }); }); show(); },
        check: () => (!st ? { none: 1 } : (g => (same(f, g) && !!g.red === !!f.red) || g)({ a: st.a, p: st.p, o: defs[st.i].o, red: !!defs[st.i].red })), reset: clear, wrong: () => put(f.a, zs.find(z => z !== goal())),
        solve: async fast => { if (!fast) { clear(); held = f.a; show(); await lit(W(bd.el, at(f, 'a')), EN(f.a)); } put(f.a, goal()); if (!fast) await m.nap(500); },
        ask: async re => { await m.say([T.real, D.put]); if (re) await help(bd.el, f); },
        explain: async r => { if (r.none) return m.say(T.first); const k = badKey(f, r); if (k === 'a') { await m.say(D.who); await spell(bd.el, at(f, 'a')); return m.say(D.blend); } if (k === 'red') await m.say(B.notRed); await lit(W(bd.el, at(f, k)), D.line); if (k === 'p') return m.say([EN(f.p), D[f.p]]); await spell(bd.el, at(f, k)); await m.say(D.blend); },
        brief: r => { if (r.none) return m.say(T.first); const k = badKey(f, r); return lit(W(bd.el, at(f, k)), [D.is, EN(k === 'red' ? 'red' : f[k])]); },
        after: async () => { const v = V[st.i]; await Promise.all([v.hop(), tell(f, bd.el)]); await v.hop(); } });
      V.forEach(v => v.remove()); bd.remove();
    };

    // 5. một từ trên biển bịa: đứng vào ô thì từ lật sang từ khác, lật tới khi đúng với cảnh
    const flip5 = async () => {
      const f = lv === 3 ? { ...mkf(an[4], one(REDS)), red: 'red' } : mkf(an[4], L1 ? ob[4] : one(BOTH)), ks = L1 ? [one(['a', 'o'])] : lv === 2 ? ['a', one(['p', 'o'])] : ['a', 'p', 'red', 'o'], k = one(ks.filter(q => q !== 'p' || BOTH.includes(f.o))), W0 = words(f, lv), opt = {};
      for (const q of ks) { const w = f[q]; opt[q] = q === 'p' ? ['on', 'in'] : q === 'red' ? G.shuffle(COLS) : G.shuffle([w, ...(q === 'a' ? near(w, [...ANI, 'hat', 'van'], [f.o]).slice(0, 2) : near(w, SPOTS.filter(x => PLACE[x][f.p] != null && !(L1 && x === 'mud'))).slice(0, 2))]); }
      const cur = Object.fromEntries(ks.map(q => [q, f[q]])), start = () => { ks.forEach(q => { cur[q] = f[q]; }); cur[k] = opt[k].find(w => w !== f[k]); }; start();
      const v = spot(f.o, !!f.red, S.x, S.z + .7); v.put(f.a, f.p); const now = W0.map(x => (x.k && cur[x.k]) || x.w), bd = board(bc, [now.join(' ') + (L1 ? '' : '.')], { w: L1 ? 5 : 6.4, y: 6.1, z: -1.2 }), pads = {};
      const paint = (q, w) => { cur[q] = w; const i = at(f, q), e = W(bd.el, i), n = document.createElement('div'), end = i === W0.length - 1 && !L1; n.innerHTML = wd(w + (end ? '.' : ''), i); n.firstChild.classList.add('lat'); e.replaceWith(n.firstChild); pads[q].card.innerHTML = plank([w], 1); };
      const bad = () => ks.find(q => cur[q] !== f[q]);
      await m.make({ key: `thay-${k}-${slug(f)}`, label: `Tìm từ bịa rồi đổi cho đúng: ${text(f, lv)}`, shot: { x: 0, z: -1.6, y: 3, dist: 21.5, pitch: .46 }, okAt: [8.8, 3.6],
        build: api => ks.forEach((q, i) => { const x = (i - (ks.length - 1) / 2) * (ks.length > 3 ? 4.6 : 6); pads[q] = api.pad(x, -.2, plank([cur[q]], 1), () => { const l = opt[q]; paint(q, l[(l.indexOf(cur[q]) + 1) % l.length]); }, { cls: 'GD-p', y: .5 }); }),
        check: () => { const q = bad(); return q ? { q, w: cur[q] } : true; }, reset: () => { const c = { ...cur }; start(); ks.forEach(q => { if (c[q] !== cur[q]) paint(q, cur[q]); }); }, wrong: () => {}, solve: async fast => { for (const q of ks) if (cur[q] !== f[q]) { paint(q, f[q]); if (!fast) { G.sfx('pop'); await m.nap(700); } } },
        ask: async re => { await m.say([B.find, T.flip]); if (re && lv < 3) { await m.say(B.ear); for (const q of ks) await spell(bd.el, at(f, q)); } },
        explain: async r => { await spell(bd.el, at(f, r.q)); await lit(W(bd.el, at(f, r.q)), EN(r.w)); await m.say(B.still); }, brief: r => m.say([D.need, EN(f[r.q])]),
        after: async () => { await m.say(D.fix); await Promise.all([v.hop(), tell({ ...f, red: !!f.red }, bd.el)]); await m.say(B.self); await m.nap(1800); } });
      v.remove(); bd.remove();
    };
    if (lv === 2) { await flip5(); await place4(); } else { await place4(); await flip5(); }

    // 5b. (mức 3) ba câu chỉ đường, đi đúng thứ tự rồi đào
    if (lv === 3) {
      const far = some(['hut', 'log', 'bell', 'net'], 4), dig = one(['rock', 'hill']), path = [far[0], far[1], dig], no = [far[2], dig === 'rock' ? 'hill' : 'rock'], bd = board(bc, path.map(w => STEP[w]), { w: 5, y: 4, z: -1.4, max: .82 }), row = i => bd.el.querySelectorAll('.GD-b>div')[i]; let last = null;
      await m.order({ key: 'duong-' + path.join('-'), label: 'Làm theo ba câu: ' + path.map(w => STEP[w]).join(' '), lift: false, shot: { x: S.x, z: S.z + 6.6, y: 3.6, yaw: 0, dist: 22, pitch: .44 }, items: [...path.map((w, i) => ({ w, pos: i, build: thing(w, null, -1.3, .74) })), ...no.map(w => ({ w, build: thing(w, null, -1.3, .74) }))],
        ask: T.route, explain: async (o, p) => { await m.say([D.you, EN(o.w)]); await lit(row(p), D.line); await spell(row(p), path[p]); await m.say(D.blend); }, brief: (o, p) => lit(row(p), EN(STEP[path[p]])), placed: async (o, p) => { last = m._last; C.jump(); await lit(row(p), EN(STEP[o.w])); if (p === 2 && !paired) await spell(row(p), o.w); },
        after: async () => { const s = last || { x: S.x, z: S.z + 4.5 }; const h = m.prop(p => { p.ball(0, 0, 0, 1.2, '#8f5c35', { seg: 12, sy: .25 }); p.ball(0, .2, 0, .85, '#4a2c14', { seg: 12, sy: .2 }); }, s.x, .25, s.z + 2.8, { shadow: false }); G.sfx('pop'); await m.say(D.dig); const w = m.prop(feather, s.x, 0, s.z + 2.8, { shadow: false, s: 1.3 }); await w.move(s.x, 1.2, s.z + 2.8, 700, 1); await m.say(T.feather); h.remove(); w.remove(); } });
      bd.remove();
    }

    // ================= HỒI CUỐI: ba biển, một biển nói thật
    {
      const ins = some(['box', 'bin', 'van', 'hut'], 2), X = spot(ins[0], false, S.x - 6, S.z + .2), Y = spot(ins[1], false, S.x + 6, S.z + .2), t = { a: 'hen', p: 'on', o: 'hat' }, lie1 = { a: 'hen', p: 'in', o: ins[0] }, lie2 = lv === 3 ? { a: 'cat', p: 'on', o: 'hat' } : { a: 'hen', p: 'in', o: ins[1] };
      if (lv === 3) { X.put('pig', 'in'); Y.put('dog', 'in'); } else [X, Y].forEach(v => { v.put('cat', 'in'); v.now.remove(); v.now = null; });
      duck.x = S.x; duck.z = S.z + .3; duck.yaw = 0; real.forEach((t, i) => { t.move(S.x - 12.6 + i * 1.1, 0, S.z + 2.2 - i * .4, 500, .6).catch(() => {}); });
      await m.choose({ key: 'cau-that-' + slug(lie1) + '-' + slug(lie2), label: `Tìm biển nói thật: ${text(t, lv)}`, gap: 7.4, at: { x: S.x, z: S.z + 11 }, shot: { x: S.x, z: S.z + 7, y: 2.6, yaw: 0, dist: 21, pitch: .5 },
        options: [t, lie1, lie2].map((s, i) => ({ s, ok: !i, html: plank(cut(s, lv), 1), cls: 'GD-p', y: .5, ref: 18.6 })), ask: async re => { await m.say([T.last, T.where]); if (re && lv < 3) { await m.say(B.ear); const c = [...document.querySelectorAll('.CT-lab.pt .GD-b')]; for (const e of c) await spell(e, at(t, 'o')); } },
        explain: async (o, card) => { await tell(o.s, card); await m.say(B.key); { const k = o.s.a === 'hen' ? 'o' : 'a'; await spell(card, at(o.s, k)); await lit(W(card, at(o.s, k)), EN(o.s[k])); } await m.say(T.no); }, brief: async (o, card) => { await tell(o.s, card); await m.say(T.no); }, after: (o, card) => tell(t, card) });
      // cô gà tỉnh giấc
      hold(4.6, 1.6); m.shot({ x: duck.x, z: duck.z + .8, y: 3, yaw: 0, dist: 9.5, pitch: .14 }); await m.walk(duck.x - 3, duck.z + 2.6); P.yaw = 1.6; await m.say(T.me);
      zzz.remove(); noHen(); const h2 = m.prop(p => p.at(0, 0, 0, 0, q => pet(q, 'hen'), .75), duck.x, 3.1, duck.z, { sr: .9 }); G.sfx('star'); await Promise.all([h2.move(duck.x + 1.9, 0, duck.z + 2, 900, 1.6), m.say(T.hen, '🐔')]); await m.say(T.heavy);
      m.shot({ x: duck.x, z: duck.z + 2.2, y: 2.4, yaw: 0, dist: 13, pitch: .3 }); duck.anim = 'cheer'; m.play('cheer', 1800).catch(() => {}); G.sfx('win');
      await Promise.all(Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 2 * PI, x = duck.x + Math.cos(a) * (3.2 + i % 2), z = duck.z + 3.2 + Math.sin(a) * 1.8, e = m.prop(egg, x, 6 + i % 4, z, { shadow: false, s: 1.15 }); return e.move(x, 0, z, 700 + i * 90, .3).then(() => { G.sfx('pop'); return e.move(x, 0, z, 350, .8); }); }));
    }
  }

  const lines = () => {
    const F = [...ANI, 'hen'], PO = [...SPOTS, 'hat'].flatMap(o => (o === 'hat' ? ['on'] : preps(o)).map(p => [p, o]));
    return [...new Set([...Object.values(D), ...Object.values(B), ...Object.values(T), ...[...Object.values(SND), ...PETS, ...THINGS, ...ANI, ...SPOTS, ...OBJ, ...COLS, ...Object.keys(STEP), 'fish', 'on', 'in', ...PHR.map(x => `a ${x.join(' ')}`), ...COLS.map(x => `It is ${x}.`), ...Object.values(CLUE).map(x => x[0]), ...Object.values(STEP), 'under', 'under the bed', ...ANI.filter(a => a !== 'bat').map(a => `The ${a} is`),
      ...F.flatMap(a => [`a ${a}`, `The ${a}`]), ...PO.flatMap(([p, o]) => [`${p} ${art(o)} ${o}`, `is ${p} the ${o}.`, ...(REDS.includes(o) ? [`is ${p} the red ${o}.`] : [])])].map(EN)])];
  };

  C.mission({ id: 'g_docanh', kid: 'bum', area: 'phonics', skill: 'ph.cau', thay: ['q_docanh', 'q_dungbia'], title: 'Đảo Biển Bịa', icon: '🏝️', giver: 'nport', levels: 3, total: [6, 6, 6], story, end: D.end, steps, lines });
})();


// Nhiệm vụ "Nhật ký biển thần" (thay q_docdoan và q_tatranh): bé làm thuyền trưởng tàu ngầm. Mở nhật ký ra là cả phố chìm dưới biển thần.
// Bé tự đọc trang sách rồi làm đúng điều vừa đọc (gom cá, đưa bạn lên xe, tàu, đò, bè), dựng lại tranh bị nước trôi, ghép lại câu bị trôi chữ, thêm từ tả cho câu hay, đoán chuyện, rồi kéo bạn Voi bị kẹt.
// Trang sách: máy không đọc hộ ngay. Chạm một từ thì nghe từ đó, bấm loa thì nghe cả trang; làm xong (hoặc sai) máy mới đọc cả câu.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#ff3f45', BLUE = '#2f7dff', HUE = { 'đỏ': RED, xanh: BLUE };
  G.learn.SKILLS['tv.dochieu'] = G.learn.SKILLS['tv.dochieu'] || 'Đọc hiểu đoạn rất ngắn';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1), range = n => Array.from({ length: n }, (_, i) => i);
  const sla = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

  // ---------- kho câu của hai trò cũ, giữ nguyên từng chữ (đã có giọng)
  const NUMS = { 2: 'hai', 3: 'ba' }, VEH = ['xe', 'tàu', 'đò', 'bè'], SUB = ['cua', 'rùa', 'bé'];
  const goes = (w, v) => `${cap(w)} đi ${v}.`, put = (n, c) => `${cap(NUMS[n])} con cá ${c} vào hang.`, few = n => `${cap(NUMS[n])} con cá.`, CRAB = 'Một con cua vào hang.';
  const PH = { 'cá đỏ': ['cá xanh', 'tàu đỏ'], 'cá xanh': ['cá đỏ', 'tàu xanh'], 'tàu đỏ': ['tàu xanh', 'cá đỏ'], 'tàu xanh': ['tàu đỏ', 'cá xanh'], 'cua to': ['cua nhỏ', 'rùa to'], 'cua nhỏ': ['cua to', 'rùa to'] };
  // đoạn ba câu. bins: chỗ ngồi; ride: [ai, chỗ nào, câu cần đọc lại, câu hỏi]
  const TALE = [
    { t: ['Rùa có đò to.', 'Cua có đò nhỏ.', 'Cá đi đò của cua.'], bins: ['đò to', 'đò nhỏ', 'bè'], ride: [['rùa', 0, [0], 'Ai có đò to?'], ['cua', 1, [1]], ['cá', 1, [2, 1], 'Cá đi đò nào?']] },
    { t: ['Bé có xe đỏ.', 'Rùa có xe xanh.', 'Cua đi xe của bé.'], bins: ['xe đỏ', 'xe xanh', 'tàu đỏ'], ride: [['bé', 0, [0]], ['rùa', 1, [1], 'Ai có xe xanh?'], ['cua', 0, [2, 0], 'Cua đi xe nào?']] },
    { t: ['Rùa có xe xanh.', 'Bé đi tàu.', 'Cua đi xe của rùa.'], bins: ['xe xanh', 'tàu xanh', 'xe đỏ'], ride: [['rùa', 0, [0]], ['bé', 1, [1], 'Ai đi tàu?'], ['cua', 0, [2, 0], 'Cua đi xe nào?']] },
    { t: ['Rùa có đò to.', 'Cá đi đò của rùa.', 'Bé đi bè.'], bins: ['đò to', 'bè', 'đò nhỏ'], ride: [['rùa', 0, [0]], ['cá', 0, [1, 0], 'Cá đi đò nào?'], ['bé', 1, [2], 'Ai đi bè?']] },
  ];
  const BE = { t: ['Cua đi bè nhỏ.', 'Voi to lên bè.', 'Bè nhỏ quá!'], a: 'Bè chìm rồi!' }, KET = { t: ['Cua có hang nhỏ.', 'Voi to vào hang.', 'Hang nhỏ quá!'], a: 'Voi bị kẹt rồi!' };
  const P = {
    tag: 'Con đọc nhãn, rồi chạm đúng vật đó nhé.', help: 'Bí thì con chạm vào từ để nghe nhé.', you: 'Con chọn', look: 'Con đọc lại chỗ đang sáng nhé.', is: 'Ở đây viết là',
    den: 'Con đọc, rồi đưa đúng bạn vào hang nhé.', count: 'Số bạn trong hang chưa khớp.', guest: 'Có bạn vào nhầm hang rồi.', act: 'Con đọc, rồi đưa bạn lên đúng chỗ nhé.', off: 'Chưa đúng như bài đọc.',
    all: 'Con đọc cả bài nhé.', next: 'Theo con, chuyện gì sẽ xảy ra tiếp?', hmm: 'Hình này chưa hợp với bài đọc.', end: 'Tàu về bến rồi! Con tự đọc giỏi quá!',
  };
  // tả tranh: ai, làm gì, ở đâu
  const WHO = ['Thỏ', 'Mèo', 'Gấu', 'Ếch'], DO = ['đọc sách', 'ăn dưa', 'thổi kèn', 'vẽ tranh', 'ngủ'], PLACE = ['ở bãi biển', 'ở sân chơi', 'trong bếp', 'trong vườn'], ALL = { w: WHO, a: DO, p: PLACE }, KS = ['w', 'a', 'p'];
  const POOL = WHO.flatMap((w, i) => DO.map((a, j) => ({ w, a, p: PLACE[(i + j) % 4] }))), tell = t => `${t.w} đang ${t.a} ${t.p}.`;
  const HINT = { 'Thỏ': 'Bạn này có tai dài.', 'Mèo': 'Bạn này hay kêu meo meo.', 'Gấu': 'Bạn này thích ăn mật ong.', 'Ếch': 'Bạn này hay kêu ộp ộp.' };
  const T = {
    build: 'Con dựng tranh giống câu tả nhé.', again: 'Con nghe lại câu tả nhé.', have: 'Con vừa chọn mảnh này.', miss: 'Mảnh này khác câu tả rồi.', join: 'Con ghép câu tả tranh nhé.', w: 'Trước hết là ai?', a: 'Bạn ấy làm gì?', p: 'Bạn ấy ở đâu?',
    notIn: 'Mảnh này chưa đúng chỗ này.', noClue: 'Trong tranh không thấy điều đó.', wrongQ: 'Có một mảnh tả sai. Con chạm mảnh sai nhé.', right: 'Mảnh này đúng với tranh rồi.', fixed: 'Mình sửa lại câu nhé.', big: 'Con voi rất to.',
  };
  // từ tả (như thế nào), kho của trò cũ. Mỗi dòng: ai, từ đúng, hai từ sai, cảnh, lời gợi ý
  const TA = [
    ['Con voi', 'to', ['nhỏ', 'mềm'], 'voi', 'Con so voi với bạn chuột đứng cạnh nhé.'], ['Con kiến', 'nhỏ', ['to', 'mềm'], 'kien', 'Con so kiến với quả dưa nhé.'],
    ['Quả bóng', 'tròn', ['nhanh', 'chậm'], 'bong', 'Quả bóng đang nằm yên, không có góc nào.'], ['Gấu bông', 'mềm', ['nhanh', 'chậm'], 'gau', 'Gấu bông ôm vào êm lắm.'],
    ['Xe đua', 'nhanh', ['chậm', 'mềm'], 'xe', 'Xe đua vèo một cái là tới.'], ['Con rùa', 'chậm', ['nhanh', 'mềm'], 'rua', 'Rùa bò mãi mới được một đoạn.'],
  ], taQ = t => `${t[0]} thế nào?`, taA = t => `${t[0]} rất ${t[1]}.`;
  const HAY = {
    rua: ['Rùa bò', 'chậm rì rì', 'Rùa bò mãi mới được một đoạn.'], ngua: ['Ngựa chạy', 'nhanh vun vút', 'Ngựa chạy vèo như gió.'], chim: ['Chim hót', 'líu lo', 'Con nhớ tiếng chim hót buổi sáng nhé.'],
    voi2: ['Voi bước', 'thình thịch', 'Chân voi nặng, bước là đất rung.'], sao: ['Sao đêm', 'lấp lánh', 'Sao sáng nhấp nháy trên trời đêm.'],
  };
  // các bộ ba không lẫn: voi không đi cùng rùa hay ngựa (voi cũng bước chậm, ngựa cũng chạy thình thịch)
  const HAY3 = [['voi2', 'chim', 'sao'], ['rua', 'ngua', 'chim'], ['rua', 'ngua', 'sao'], ['rua', 'chim', 'sao'], ['ngua', 'chim', 'sao']];
  const M = { noWord: 'Từ này chưa hợp với hình.', more: 'Thêm từ nào cho câu hay hơn?', who: 'Con đoán xem bạn ấy là ai.', truoc: 'Con chạm vào một bạn trước nhé.' };
  // câu mới của truyện
  const N = {
    vot: 'Chú vớt được cuốn nhật ký biển thần. Con làm thuyền trưởng nhé?', mo: 'Oa! Mở nhật ký ra là cả phố chìm dưới biển!', tho: 'Biển thần đó, mình vẫn thở được nhé.', het: 'Con gom cho hết lên tàu ngầm nhé.',
    lai: 'Thuyền trưởng ơi, mình lái tàu qua vòng bong bóng nhé!', tu: 'Tu tu! Nhật ký này là của tớ đó!', troi: 'Mà nước làm trôi mất tranh của tớ rồi.', chu: 'Trang này còn tranh, mà chữ trôi mất rồi.',
    keo: 'Con chạy tới cầm sợi dây vàng nhé!', manh: 'Giờ con chạy ra xa, kéo thật mạnh!', non: 'Tu tu! Cái hang thành cái mũ của tớ rồi!', cuoi: 'Ơ, trang cuối tự hiện chữ kìa!', ve: 'Con lên tàu ngầm, mình về bến nhé!',
  };
  const words = s => s.split(' '), clean = w => w.replace(/[.!?…,]/g, '').toLowerCase();

  // ---------- hình khối. Mặt hướng nam
  const tilt = (p, x, y, z, rx, ry, rz, fn, s = 1) => { const Q = p.T, o = p.M; p.M = o.clone().multiply(new Q.Matrix4().compose(new Q.Vector3(x, y, z), new Q.Quaternion().setFromEuler(new Q.Euler(rx, ry, rz)), new Q.Vector3(s, s, s))); fn(p); p.M = o; };
  const eyes = (p, x, y, z, r = .1) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r * 1.6, '#ffffff', { seg: 8 }); p.ball(s * x, y, z + r * 1.1, r, INK, { seg: 7 }); } };
  const fish = c => p => {
    p.ball(0, .95, 0, .95, c, { sy: .72, sz: .52, seg: 14 }); p.cone(1.5, .95, 0, .62, .85, c, { rz: PI / 2, seg: 4 }); p.ball(.12, .95, 0, .17, '#ffffff', { sy: 4, sz: 2.95, seg: 8 }); p.cone(-.05, 1.5, 0, .3, .5, c, { seg: 5, rz: -.4 }); p.ball(.05, .8, .5, .3, c, { sy: .5, sz: .3, seg: 7, rz: -.5 });
    p.ball(-.52, 1.12, .36, .19, '#ffffff', { seg: 8 }); p.ball(-.56, 1.12, .5, .11, INK, { seg: 7 }); p.box(-.72, .72, .3, .26, .06, .06, '#8a2f3f', { ry: -.7, rz: -.3 });
  };
  const crab = (k = 1) => p => p.at(0, 0, 0, 0, q => {
    q.ball(0, .62, 0, .78, '#ff7046', { seg: 14, sy: .66, sz: .74 }); q.box(0, .42, .56, .34, .07, .06, '#a8342b');
    for (const s of [-1, 1]) { q.cyl(s * .26, .95, .3, .06, .4, '#ff7046', { seg: 5 }); q.ball(s * .26, 1.42, .32, .19, '#ffffff', { seg: 8 }); q.ball(s * .26, 1.44, .47, .1, INK, { seg: 7 }); q.cyl(s * .68, .7, .2, .1, .55, '#ff7046', { seg: 6, rz: -s * .7 }); q.ball(s * 1.12, 1.25, .25, .38, '#ff5a36', { seg: 9, sz: .6 }); q.cone(s * 1.02, 1.5, .25, .13, .34, '#ff5a36', { seg: 5, rz: s * .3 }); q.cone(s * 1.3, 1.45, .25, .13, .34, '#ff5a36', { seg: 5, rz: -s * .3 }); for (const z of [-.2, .15]) q.cyl(s * .62, .4, z, .07, .55, '#e85a34', { seg: 5, rz: -s * 2.2 }); }
  }, k);
  const turtle = (k = 1) => p => p.at(0, 0, 0, 0, q => {
    q.ball(0, .7, -.1, .86, '#2f9e5b', { seg: 12, sy: .8, sz: .9 }); q.cyl(0, .38, -.1, .95, .2, '#f2dc8f', { seg: 14 }); for (let i = 0; i < 5; i++) q.ball(Math.cos(i * 1.257 + .3) * .5, 1.12, -.1 + Math.sin(i * 1.257 + .3) * .45, .2, '#7fdc92', { seg: 6, sy: .5 }); q.ball(0, 1.36, -.1, .24, '#7fdc92', { seg: 6, sy: .4 });
    q.ball(0, .95, .85, .46, '#a6dc74', { seg: 12 }); eyes(q, .2, 1.1, 1.18, .08); q.box(0, .78, 1.27, .26, .05, .05, '#4d7a3a'); for (const s of [-1, 1]) { q.ball(s * .8, .28, .4, .32, '#a6dc74', { seg: 7, sy: .55 }); q.ball(s * .7, .28, -.65, .28, '#a6dc74', { seg: 7, sy: .55 }); }
  }, k);
  const girl = p => { p.cyl(0, .35, 0, .62, .95, '#ff7ab0', { r2: .32, seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .13, .4, '#ffdcb8', { seg: 7 }); p.cyl(s * .42, .7, .05, .1, .55, '#ffdcb8', { seg: 6, rz: -s * .5 }); p.ball(s * .62, 1.72, -.05, .26, '#5a3a22', { seg: 8, sy: 1.2 }); p.ball(s * .5, 1.92, 0, .11, '#ffd23f', { seg: 6 }); } p.ball(0, 1.78, -.08, .56, '#5a3a22', { seg: 12 }); p.ball(0, 1.68, .08, .5, '#ffdcb8', { seg: 12, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .19, 1.74, .55, .075, INK, { seg: 7 }); p.ball(s * .32, 1.58, .47, .08, '#ff9fb2', { seg: 6, sz: .4 }); } p.box(0, 1.5, .56, .2, .045, .04, '#a8434f'); };
  const RIDER = { cua: crab(.95), 'rùa': turtle(.95), 'bé': girl, 'cá': p => p.at(0, 0, 0, 0, fish('#ff9f2e'), .8) };
  const GRAY = '#9fb4d4', eleM = (k = 1, up = 0) => p => p.at(0, 0, 0, 0, q => {
    q.ball(0, 1, 0, .85, GRAY, { seg: 12 }); q.ball(0, .82, .02, .88, '#ff8a3d', { seg: 12, sy: .62 }); for (const s of [-1, 1]) { q.cyl(s * .4, 0, .1, .26, .55, GRAY, { seg: 8 }); q.ball(s * .95, 2.1, -.05, .58, GRAY, { seg: 10, sz: .25 }); q.ball(s * .95, 2.1, .07, .4, '#ffb9cf', { seg: 8, sz: .25 }); q.ball(s * .8, up ? 1.7 : 1.1, .15, .22, GRAY, { seg: 7, sy: 1.6, rz: s * .5 }); }
    q.ball(0, 2.05, .1, .72, GRAY, { seg: 14 }); eyes(q, .27, 2.22, .72, .1); for (let i = 0; i < 5; i++) q.ball(0, 1.92 - i * .2, .82 + (i > 3 ? .12 : 0), .2 - i * .015, GRAY, { seg: 7 });
  }, k);
  // xe, tàu, đò, bè. Trả hàm vẽ; chỗ ngồi ở SEAT
  const log = (p, y) => { for (let i = 0; i < 5; i++) p.cyl(1.7, y + .26, -.72 + i * .36, .2, 3.4, i % 2 ? '#e6bd8a' : '#d29d61', { rz: PI / 2, seg: 8 }); for (const x of [-1.05, 1.05]) p.box(x, y + .1, 0, .22, .42, 1.9, '#8a5230'); };
  const CAR = {
    xe: c => p => { p.soft(0, .42, 0, 3.4, .75, 1.6, c, { b: .22 }); p.soft(-1.15, 1, 0, .95, .3, 1.4, c, { b: .12 }); p.box(-.62, 1.1, 0, .1, .75, 1.35, '#bfefff', { rz: -.25 }); p.soft(1.15, .95, 0, .4, .75, 1.35, '#fff3d6', { b: .1 }); for (const x of [-1.05, 1.05]) for (const z of [-.78, .78]) { p.cyl(x, .42, z - .12, .44, .26, '#39324f', { rx: PI / 2, seg: 14 }); p.cyl(x, .42, z + (z > 0 ? .1 : -.2), .2, .1, '#ffffff', { rx: PI / 2, seg: 8 }); } p.ball(-1.68, .85, .5, .16, '#fff3a0', { seg: 7 }); },
    'tàu': c => p => { p.soft(.1, .1, 0, 3.2, .95, 1.5, c, { b: .25 }); p.cone(-1.4, .58, 0, .56, .75, c, { rz: PI / 2, seg: 8 }); p.box(0, .88, 0, 3.5, .16, 1.62, '#ffffff'); for (let i = 0; i < 3; i++) { p.cyl(-.8 + i * .8, .5, .74, .24, .08, '#ffffff', { rx: PI / 2, seg: 10 }); p.cyl(-.8 + i * .8, .5, .8, .16, .06, '#8fe0ff', { rx: PI / 2, seg: 10 }); } p.cyl(1.05, 1, -.1, .34, 1.7, '#ffd23f', { seg: 12 }); p.cyl(1.05, 2.1, -.1, .37, .34, INK, { seg: 12 }); for (let i = 0; i < 3; i++) p.ball(1.25 + i * .32, 2.95 + i * .32, -.1, .26 + i * .07, '#ffffff', { seg: 7 }); },
    'đò': (c, k = 1) => p => p.at(0, 0, 0, 0, q => { q.ball(0, .72, 0, 1.85, '#c07a3c', { ry2: .66, sz: .44, seg: 14 }); q.ball(0, .86, 0, 1.66, '#7b4a26', { ry2: .56, sz: .4, seg: 12 }); for (const s of [-1, 1]) q.cone(s * 1.55, .7, 0, .3, .8, '#c07a3c', { seg: 6, rz: -s * .75 }); q.box(-.7, 1.18, 0, .3, .1, 1.3, '#f0c78f'); q.box(.95, 1.18, 0, .3, .1, 1.2, '#f0c78f'); q.cyl(1, .2, .85, .08, 2.6, '#f0c78f', { rz: -.55, seg: 6 }); q.ball(1.02, .32, .85, .3, '#f0c78f', { seg: 7, sy: 1.5, sz: .3, rz: -.55 }); }, k),
    'bè': () => p => log(p, 0),
  };
  const SEAT = { xe: [.25, 1], 'tàu': [-.5, .95], 'đò': [-.15, 1], 'bè': [0, .5] };
  // tên đầy đủ: 'xe đỏ', 'đò nhỏ', 'bè'
  const car = s => { const [v, x] = words(s); return v === 'đò' ? CAR['đò']('', x === 'nhỏ' ? .62 : x === 'to' ? 1.15 : 1) : CAR[v](HUE[x] || (v === 'xe' ? RED : BLUE)); }, seat = s => { const [v, x] = words(s), k = x === 'nhỏ' ? .62 : x === 'to' ? 1.15 : 1; return SEAT[v].map(n => n * k); };
  const thing = s => { const [a, b] = words(s); return a === 'cá' ? fish(HUE[b]) : a === 'cua' ? crab(b === 'to' ? 1.5 : .55) : a === 'rùa' ? turtle(1.45) : p => p.at(0, 0, 0, 0, car(s), .85); };
  const swim = (f, h = .25, k = 1) => p => p.part(0, 0, 0, f, (g, t) => { g.position.y = h + Math.sin(t * 2.2 + k) * .14; g.rotation.y = Math.sin(t * 1.4 + k) * .22; });
  // hang đá: miệng hang quay về phía máy quay
  const cave = (c = '#8a8fab', d = '#6f7596') => p => { p.ball(0, .2, -1, 3, c, { seg: 14, sy: 1.02, sz: .7 }); p.cyl(0, 1.35, -.6, 2.05, 1.9, c, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.35, 1.25, 1.75, .1, '#26305a', { rx: PI / 2, seg: 20, flat: 1 }); p.ring(0, 1.35, 1.3, 1.85, .24, d, { seg: 18 }); for (const [x, y, z, r] of [[-2.5, .3, .6, .8], [2.6, .3, .5, .9], [-1.9, 2.6, -.2, .6], [1.6, 2.9, -.3, .7]]) p.ball(x, y, z, r, d, { seg: 7, sy: .8 }); for (const x of [-3, 3.1]) for (let i = 0; i < 4; i++) p.cone(x + (i % 2 ? .1 : -.1), i * .5, .9, .28, .9, i % 2 ? '#2fbf7f' : '#6fdc7a', { seg: 5, rz: i % 2 ? -.25 : .25 }); };
  const rear = p => { p.ball(0, 1.35, 1.6, 1.42, '#ff8a3d', { seg: 14, sz: .85 }); for (const x of [-.7, 0, .7]) p.ball(x, 1.35 + (x ? .35 : -.35), 2.68, .2, '#fff3d6', { seg: 7, sz: .4 }); for (const s of [-1, 1]) { p.cyl(s * .72, .55, 2, .4, 1.1, GRAY, { seg: 9, rx: 1.15 }); p.cyl(s * .72, .98, 2.95, .43, .16, '#e6eefb', { seg: 10, rx: 1.15 }); } p.cyl(0, 1.6, 2.7, .1, 1, GRAY, { seg: 6, rx: .9 }); p.ball(0, 2.25, 3.5, .22, '#5b6b88', { seg: 7 }); };
  const balloons = (p, y) => { for (const [x, c] of [[-.8, '#ff7ab0'], [.8, '#ffd23f']]) { p.cyl(x, y, 0, .035, 1.5, '#ffffff', { seg: 4 }); p.ball(x, y + 1.95, 0, .58, c, { seg: 10, sy: 1.15 }); } }, puff = (p, x, y) => { for (const [a, r] of [[-.5, .35], [0, .5], [.5, .35]]) p.ball(x + a, y, .3, r, '#ffffff', { seg: 8, sy: .7 }); };
  const cake = p => { p.cyl(0, 0, 0, .5, .5, '#fff3d6', { seg: 12 }); p.cyl(0, .4, 0, .53, .16, '#ff7ab0', { seg: 12 }); p.cyl(0, .55, 0, .06, .3, '#6cb8ff', { seg: 5 }); p.ball(0, .95, 0, .1, '#ffb52e', { seg: 6, sy: 1.5 }); };
  // ba cảnh để đoán chuyện, cảnh đầu là đúng
  const DIO = {
    be: [
      p => { p.cyl(0, .1, 0, 2, .1, '#1c74c9', { seg: 20, flat: 1 }); tilt(p, 0, .85, 0, 0, 0, -.55, q => log(q, 0), .85); tilt(p, .55, .55, .2, 0, 0, -.4, eleM(.85, 1)); tilt(p, -1.3, 1.45, .3, 0, 0, -.5, crab(.5)); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .7) * 1.75, .3, Math.sin(i * .7) * 1.2, .42, i % 2 ? '#58c1ec' : '#e8fbff', { seg: 7, sy: .8 }); for (const [x, y, r] of [[-1.5, 2.5, .2], [1.7, 2.9, .26], [-.5, 3.1, .16]]) p.ball(x, y, 0, r, '#dff7ff', { seg: 7 }); },
      p => { puff(p, -1, .6); puff(p, 1, .5); p.at(0, 1.1, 0, 0, q => { log(q, 0); q.at(.45, .45, .1, 0, eleM(.6)); q.at(-1, .45, .2, 0, crab(.5)); balloons(q, .4); }, .8); },
      p => p.at(0, .1, 0, 0, q => { log(q, 0); q.at(.95, .45, 0, 0, eleM(.65)); q.at(-1.15, .45, .2, 0, crab(.55)); q.at(-.15, .45, .3, 0, cake, .9); }, .95),
    ],
    ket: [
      p => p.at(0, 0, -.7, 0, q => { cave('#f2a0a8', '#d97a86')(q); rear(q); for (const [x, r] of [[-2.2, .5], [0, 0], [2.2, -.5]]) q.cyl(x, 3.5 - Math.abs(x) * .2, .6, .1, .8, '#ff2f3f', { rz: r, seg: 5, flat: 1 }); }, .58),
      p => p.at(0, 0, -.8, 0, q => { cave('#f2a0a8', '#d97a86')(q); q.at(-.45, .1, 1.7, 0, eleM(.8)); q.at(1.35, .1, 1.9, 0, crab(.55)); q.sign(1.9, 3.2, 1.3, '💤', { w: 1.7, h: 1.7, bg: 'none', board: false }); }, .58),
      p => { puff(p, -.9, .6); puff(p, .9, .5); p.at(0, 1, 0, 0, q => { eleM(1)(q); }, .7); p.at(0, 0, -.1, 0, q => balloons(q, 1.9), .95); },
    ],
  };

  // ---------- bốn nơi trong tranh: tấm phông 9x5, chân ở gốc
  const palm = (p, x, z) => { p.cyl(x, 0, z, .26, 3.4, '#b58350', { r2: .16, seg: 7, rz: -.08 }); for (let i = 0; i < 6; i++) p.ball(x + .28 + Math.cos(i * 1.047) * .95, 3.35, z + Math.sin(i * 1.047) * .7, 1.05, i % 2 ? '#4aa84e' : '#6cc95a', { sy: .2, sz: .4, ry: -i * 1.047, rz: -.28, seg: 7 }); };
  const LAND = {
    'ở bãi biển': p => { p.box(0, 0, -1.6, 9, 5, .15, '#aee6ff', { flat: 1 }); p.box(0, .1, -1.5, 9, 1.7, .1, '#2f9be0', { flat: 1 }); for (const x of [-3, -.5, 2.2]) p.box(x, 1.2, -1.42, 1.2, .1, .05, '#ffffff', { flat: 1 }); p.ball(3, 4, -1.4, .62, '#ffd23f', { seg: 12, sz: .3 }); p.disc(0, .3, 3.2, '#ffe0a0', .08); palm(p, -3, -.5); p.cyl(3, 0, 0, .09, 2.5, '#ffffff', { seg: 6 }); for (let i = 0; i < 8; i++) p.at(3, 2.35, 0, i * PI / 4, q => q.ball(.7, 0, 0, .8, i % 2 ? '#ffffff' : '#ff5a6a', { seg: 7, sy: .35, sz: .72, rz: -.35 })); },
    'ở sân chơi': p => { p.box(0, 0, -1.6, 9, 5, .15, '#c9efff', { flat: 1 }); for (let i = 0; i < 9; i++) p.box(-4 + i, .1, -1.45, .5, 1.3, .1, '#ffffff'); p.disc(0, .3, 3.2, '#f2a56e', .08); for (const z of [-.7, .1]) for (const x of [-3.9, -3]) p.cyl(x, 0, z, .08, 3, '#5b6478', { seg: 6 }); p.roof(-3.45, 3, -.3, 1.3, .8, 1.3, '#ffd23f'); p.box(-3.45, 1.75, -.3, 1.05, .14, 1, '#ffd23f'); p.box(-2.2, .95, -.3, 2.3, .16, .85, '#ff4d4d', { rz: -.72 }); for (const z of [-.72, .12]) p.box(-2.2, .98, z, 2.3, .34, .08, '#ff4d4d', { rz: -.72 }); for (const x of [2.3, 4]) p.cyl(x, 0, -.4, .09, 2.9, '#7a5cff', { seg: 6 }); p.box(3.15, 2.8, -.4, 2, .16, .16, '#7a5cff'); for (const x of [2.8, 3.5]) p.cyl(x, .8, -.4, .03, 2, INK, { seg: 4 }); p.box(3.15, .7, -.4, 1, .12, .5, '#3f8fff'); },
    'trong bếp': p => { p.box(0, 0, -1.6, 9, 5, .15, '#fff0c9', { flat: 1 }); for (let i = 0; i < 8; i++) p.box(-3.9 + i * 1.1, .1, -1.51, .05, 4.8, .04, '#f0cf86', { flat: 1 }); for (const y of [1.2, 2.4, 3.6]) p.box(0, y, -1.51, 8.9, .05, .04, '#f0cf86', { flat: 1 }); p.disc(0, .3, 3.2, '#d79a6a', .08); p.soft(-3, 0, -.6, 1.9, 1.5, 1.2, '#eef3fb', { b: .1 }); p.box(-3, .3, .01, 1.3, .75, .06, '#3a4060', { flat: 1 }); p.ball(-3, .6, .05, .32, '#ff9a3d', { seg: 7, sz: .2 }); p.cyl(-3, 1.5, -.6, .6, .75, '#ff5a4d', { seg: 12 }); p.cyl(-3, 2.25, -.6, .65, .1, '#c93c3c', { seg: 12 }); p.ball(-3, 2.42, -.6, .12, INK, { seg: 6 }); for (const [x, y] of [[-3.2, 2.9], [-2.8, 3.3]]) p.ball(x, y, -.6, .24, '#ffffff', { seg: 7 }); p.soft(3.1, 0, -.6, 1.6, 3.4, 1.2, '#7fdcd8', { b: .15 }); p.box(3.1, 2.1, .02, 1.6, .06, .04, '#3f8f8c'); for (const y of [1.3, 2.4]) p.box(2.5, y, .08, .1, .55, .1, '#ffffff'); p.box(0, 3.2, -1.3, 2.6, .12, .5, '#a86c3a'); p.ball(-.7, 3.6, -1.2, .3, '#6cb8ff', { seg: 8 }); p.cyl(.6, 3.3, -1.2, .25, .5, '#ffd23f', { seg: 8 }); },
    'trong vườn': p => { p.box(0, 0, -1.6, 9, 5, .15, '#c9f0ff', { flat: 1 }); p.ball(-2, 0, -1.5, 3.4, '#7fce5b', { sy: .42, sz: .03, seg: 14 }); p.ball(2.4, 0, -1.48, 3, '#6cc04a', { sy: .42, sz: .03, seg: 14 }); p.disc(0, .3, 3.2, '#7fce5b', .08); p.tree(-3.1, -.5, { s: 1.05, color: '#3fa34d' }); for (const [x, y, z] of [[-3.6, 2.6, .8], [-2.7, 3.1, .85], [-2.4, 2.2, .6], [-3.2, 3.6, .7]]) p.ball(x, y, z, .23, '#ff3f4f', { seg: 7 }); for (const [x, h] of [[2.6, 2.2], [3.7, 2.8]]) { p.cyl(x, 0, -.4, .09, h, '#4aa84e', { seg: 6 }); for (let i = 0; i < 8; i++) p.ball(x + Math.cos(i * .785) * .5, h + Math.sin(i * .785) * .5, -.35, .26, '#ffd23f', { seg: 6, sz: .4 }); p.ball(x, h, -.25, .34, '#8a5a34', { seg: 9, sz: .5 }); } for (const [x, c] of [[1.8, '#ff7ab0'], [2.2, '#ff5a4d'], [3.2, '#b48cff']]) { p.cyl(x, 0, .5, .05, .7, '#4aa84e', { seg: 5 }); p.ball(x, .85, .5, .2, c, { seg: 7, sy: 1.2 }); } },
  };
  // cảnh cho từ tả: vẽ quanh gốc, chân ở y = 0
  const horse = p => { p.ball(0, 1.25, 0, .62, '#b9743f', { seg: 12, sz: 1.6 }); for (const x of [-.32, .32]) for (const z of [-.65, .6]) { p.cyl(x, .1, z, .13, 1, '#b9743f', { seg: 7 }); p.cyl(x, 0, z, .16, .2, '#5a3a22', { seg: 7 }); } p.cyl(0, 1.45, .75, .3, 1, '#b9743f', { seg: 8, rx: .45, r2: .24 }); p.ball(0, 2.45, 1.3, .36, '#b9743f', { seg: 10, sz: 1.5, sy: .9 }); p.ball(0, 2.32, 1.72, .26, '#f0cfa8', { seg: 8 }); for (const x of [-1, 1]) { p.cone(x * .2, 2.7, 1.05, .1, .34, '#b9743f', { seg: 5 }); p.ball(x * .3, 2.55, 1.45, .1, INK, { seg: 7 }); } for (let i = 0; i < 5; i++) p.ball(0, 2.75 - i * .27, .92 - i * .13, .2, '#5a3a22', { seg: 6 }); p.ball(0, 1.2, -1.15, .22, '#5a3a22', { seg: 7, sy: 2.4 }); };
  const bird = p => { p.ball(0, .85, 0, .72, '#ffd23f', { seg: 12 }); p.ball(0, 1.75, .1, .52, '#ffd23f', { seg: 12 }); eyes(p, .22, 1.85, .5, .09); p.cone(0, 1.66, .55, .15, .42, '#ff8a2f', { rx: PI / 2, seg: 6 }); for (const x of [-1, 1]) { p.ball(x * .68, .9, -.05, .4, '#ff9f2e', { seg: 8, sx: .4, sy: 1.1, sz: .6 }); p.cyl(x * .2, 0, .05, .05, .25, '#ff8a2f', { seg: 5 }); } p.ball(0, .7, -.75, .3, '#ff9f2e', { seg: 7, sy: .5, sz: 1.5 }); };
  const star = (k = 1, c = '#ffd23f') => p => { for (let i = 0; i < 5; i++) { const a = i * PI * .4; p.cone(-Math.sin(a) * .28 * k, Math.cos(a) * .28 * k, 0, .4 * k, .8 * k, c, { rz: a, seg: 4 }); } p.ball(0, 0, 0, .46 * k, c, { seg: 8, sz: .6 }); };
  const racer = p => { p.soft(0, .3, 0, 3.6, .5, 1.1, '#ff3f45', { b: .2 }); p.cone(-1.6, .5, 0, .42, .9, '#ff3f45', { rz: PI / 2, seg: 8 }); p.box(-2, .22, 0, .4, .12, 1.7, '#ffffff'); p.box(1.65, 1.15, 0, .5, .12, 1.7, '#ffffff'); for (const z of [-.5, .5]) p.box(1.65, .7, z, .15, .5, .12, INK); p.ball(.15, 1.05, 0, .4, '#ffd23f', { seg: 10 }); p.box(-.12, 1.08, 0, .25, .18, .55, INK); for (const x of [-1.1, 1.15]) for (const z of [-.85, .85]) { p.cyl(x, .45, z - .18, .45, .36, '#39324f', { rx: PI / 2, seg: 14 }); p.cyl(x, .45, z + (z > 0 ? .1 : -.2), .2, .12, '#ffffff', { rx: PI / 2, seg: 8 }); } };
  const teddy = p => { const c = '#c98a4b', l = '#f6dcb0'; p.ball(0, .95, 0, .9, c, { seg: 12 }); p.ball(0, .92, .4, .6, l, { seg: 10 }); p.ball(0, 2.15, .05, .72, c, { seg: 12 }); p.ball(0, 1.98, .6, .32, l, { seg: 8 }); p.ball(0, 2.1, .88, .11, INK, { seg: 6 }); for (const x of [-1, 1]) { p.ball(x * .55, 2.7, 0, .28, c, { seg: 8 }); p.ball(x * .26, 2.3, .66, .1, INK, { seg: 6 }); p.ball(x * .95, 1.2, .3, .34, c, { seg: 8, sy: 1.3 }); p.ball(x * .6, .32, .8, .4, c, { seg: 8 }); p.ball(x * .6, .32, 1.16, .2, l, { seg: 7, sz: .4 }); } p.box(0, 1.5, .72, .7, .28, .14, '#ff4d6a'); };
  const mouse = p => { p.ball(0, .42, 0, .4, '#c9b8d8', { seg: 9 }); p.ball(0, .95, .08, .32, '#c9b8d8', { seg: 9 }); for (const x of [-1, 1]) { p.ball(x * .3, 1.22, 0, .2, '#ffb9cf', { seg: 7, sz: .4 }); p.ball(x * .12, 1, .37, .05, INK, { seg: 5 }); } p.ball(0, .88, .4, .06, '#ff7a9a', { seg: 5 }); };
  const ant = p => { for (const [z, r] of [[-.3, .22], [0, .16], [.3, .2]]) p.ball(0, .3, z, r, '#7a2f1f', { seg: 8 }); for (const x of [-1, 1]) { for (const z of [-.15, 0, .15]) p.cyl(x * .1, .28, z, .03, .38, '#7a2f1f', { seg: 4, rz: -x * 2.1 }); p.cyl(x * .06, .42, .4, .025, .28, '#7a2f1f', { seg: 4, rz: -x * .4, rx: .4 }); p.ball(x * .09, .36, .46, .05, '#ffffff', { seg: 5 }); } };
  const melon = p => { p.ball(0, 1.45, 0, 1.45, '#2f9e4b', { seg: 16 }); for (let i = 0; i < 6; i++) p.at(0, 1.45, 0, i * PI / 6, q => q.ring(0, 0, 0, 1.44, .07, '#8fdc7a', { seg: 20 })); };
  const note = p => p.sign(0, 0, 0, '🎵', { w: 1.4, h: 1.4, bg: 'none', board: false });
  const vong = (R, r, v) => (g, t) => { const a = t * v; g.position.set(Math.cos(a) * R, 0, Math.sin(a) * r); g.rotation.y = Math.atan2(-Math.sin(a) * R, Math.cos(a) * r); };
  const SHOW = {
    voi: p => { p.part(-.9, 0, 0, eleM(1.45), (g, t) => { g.position.y = 0; g.rotation.y = .2 + Math.sin(t) * .1; }); p.at(2.3, 0, .6, -.3, mouse, .75); },
    kien: p => { p.at(-1, 0, -.4, 0, melon); p.part(1.7, 0, .8, q => q.at(0, 0, 0, -.6, ant, 1.4), (g, t) => { g.rotation.y = Math.sin(t * 2) * .3; }); },
    bong: p => { p.ball(0, 1.3, 0, 1.3, '#ffffff', { seg: 18 }); for (const [a, c] of [[0, '#ff4d5e'], [PI / 3, '#3f8fff'], [2 * PI / 3, '#ffc21f']]) p.at(0, 1.3, 0, a, q => q.ball(0, 0, 0, 1.34, c, { seg: 18, sz: .5 })); },
    gau: p => p.part(0, 0, 0, teddy, (g, t) => { const k = Math.max(0, Math.sin(t * 2)) * .16; g.scale.set(1 + k * .6, 1 - k, 1 + k * .6); }),
    xe: p => p.part(0, 0, 0, q => q.at(0, 0, 0, PI / 2, racer, .75), vong(2.7, .55, 3.4)),
    rua: p => p.part(0, 0, 0, turtle(1.1), vong(2.4, .5, .16)),
    ngua: p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, horse, .85), (g, t) => { vong(2.5, .5, 2.8)(g, t); g.position.y = Math.abs(Math.sin(t * 7)) * .3; }),
    chim: p => { p.cyl(-1.6, .55, 0, .14, 3.2, '#9a6238', { rz: -PI / 2, seg: 7 }); p.part(0, .65, 0, bird, (g, t) => { g.position.y = .65 + Math.abs(Math.sin(t * 4)) * .14; }); p.part(1.6, 2.4, 0, note, (g, t) => { g.position.y = 2.4 + Math.sin(t * 2.4) * .3; }); },
    voi2: p => p.part(0, 0, 0, eleM(1.4), (g, t) => { g.position.y = Math.abs(Math.sin(t * 2.4)) * .35; g.rotation.z = Math.sin(t * 2.4) * .08; }),
    sao: p => { p.box(0, 0, -1.2, 8.6, 4.6, .12, '#2b2f6b', { flat: 1 }); for (const [x, y, k, w] of [[-2.6, 3.3, .7, 0], [0, 2.3, 1.15, 1.5], [2.7, 3.2, .8, 3]]) p.part(x, y, -.7, star(k), (g, t) => { g.scale.setScalar(.85 + Math.sin(t * 4 + w) * .2); g.rotation.z = Math.sin(t * 2 + w) * .15; }); },
  };
  // món mang trên đầu, và hình cho mỗi từ trên bệ
  const DEM = { rua: turtle(.9), ngua: p => p.at(0, 0, 0, 0, horse, .7), chim: p => p.at(0, 0, 0, 0, bird, .85), voi2: eleM(.75), sao: p => p.at(0, .8, 0, 0, star(1)) };
  const box3 = (p, k, c) => { p.soft(0, .12, 0, 1.6 * k, 1.5 * k, 1.5 * k, c, { b: .1 * k }); p.box(0, .1, 0, .3 * k, 1.56 * k, 1.56 * k, '#ffffff'); };
  const rocket = p => p.sign(0, -.35, 0, '🚀', { w: 3, h: 3, bg: 'none', board: false });
  const snail = p => { p.ball(0, .32, .1, .32, '#f2cf8f', { seg: 9, sy: .7, sz: 1 }); p.soft(0, .12, 0, 2, .34, .6, '#f2cf8f', { b: .12 }); p.ball(.25, .95, 0, .72, '#d9803f', { seg: 12, sz: .6 }); p.ring(.25, .95, .42, .4, .09, '#8a4a22', { seg: 16 }); p.ring(.25, .95, .46, .16, .08, '#8a4a22', { seg: 12 }); for (const x of [-1.05, -.8]) { p.cyl(x, .4, 0, .05, .5, '#f2cf8f', { seg: 5 }); p.ball(x, .95, 0, .1, INK, { seg: 6 }); } };
  const cloud = p => { for (const [x, y, r] of [[-.7, .6, .5], [0, .85, .68], [.7, .6, .5], [0, .5, .5]]) p.ball(x, y, 0, r, '#ffffff', { seg: 10 }); };
  const TU = {
    to: p => box3(p, 1.15, '#ff9a4d'), 'nhỏ': p => box3(p, .36, '#ff9a4d'), 'tròn': p => p.ring(0, 1.05, 0, .75, .2, '#ff4d5e', { seg: 24 }), 'mềm': cloud, nhanh: rocket, 'chậm': snail, 'nhanh vun vút': rocket, 'chậm rì rì': snail,
    'líu lo': p => p.sign(0, -.35, 0, '🎶', { w: 3, h: 3, bg: 'none', board: false }), 'thình thịch': p => { p.cyl(0, .15, 0, .85, .95, '#ff4d5e', { seg: 18 }); for (const y of [.12, 1.02]) p.cyl(0, y, 0, .92, .14, '#ffd23f', { seg: 18 }); p.cyl(0, 1.14, 0, .8, .06, '#fffaf0', { seg: 18, flat: 1 }); for (const x of [-1, 1]) { p.cyl(x * .3, 1.35, .1, .06, 1, '#c98a4b', { seg: 5, rz: -x * .9 }); p.ball(x * .3, 1.35, .1, .14, '#c98a4b', { seg: 6 }); } },
    'lấp lánh': p => { p.at(0, .85, 0, 0, star(.8, '#ffc21f')); p.at(-.85, 1.5, 0, 0, star(.35, '#ffffff')); p.at(.85, 1.45, 0, 0, star(.35, '#ffffff')); },
  };
  const card = k => p => p.at(0, .1, .3, 0, LAND[k], .34);
  // đồ để diễn, đứng riêng
  const ITEM = {
    'đọc sách': p => { for (const s of [-1, 1]) { p.box(s * .5, 0, 0, 1, 1.35, .12, '#7a5cff', { ry: -s * .35 }); p.box(s * .48, .08, .1, .88, 1.18, .1, '#fffdf4', { ry: -s * .35, flat: 1 }); for (let i = 0; i < 4; i++) p.box(s * .48, .3 + i * .24, .17, .6, .06, .03, '#b9b0d0', { ry: -s * .35, flat: 1 }); } },
    'ăn dưa': p => { p.cyl(0, .95, -.14, .95, .28, '#2f9e4b', { rx: PI / 2, seg: 20 }); p.cyl(0, .95, -.15, .84, .32, '#eafbd0', { rx: PI / 2, seg: 20, flat: 1 }); p.cyl(0, .95, -.16, .76, .36, '#ff4d5e', { rx: PI / 2, seg: 20, flat: 1 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.05) * .45, .95 + Math.sin(i * 1.05) * .45, .21, .07, INK, { seg: 5, sy: 1.5 }); },
    'thổi kèn': p => { p.cyl(-.9, .8, 0, .09, 1.5, '#ffc21f', { rz: -PI / 2, seg: 8 }); p.cyl(.5, .8, 0, .1, .6, '#ffc21f', { rz: -PI / 2, r2: .5, seg: 14, open: 1 }); p.cyl(1.05, .8, 0, .48, .05, '#c98a1f', { rz: -PI / 2, seg: 14 }); p.ring(-.1, .62, 0, .28, .08, '#ffc21f', { seg: 12 }); for (const x of [-.3, -.05, .2]) p.cyl(x, .85, 0, .07, .36, '#fff3d6', { seg: 6 }); p.ball(-.92, .8, 0, .15, '#c98a1f', { seg: 7 }); },
    'vẽ tranh': p => { for (const s of [-1, 1]) p.cyl(s * .75, 0, .1, .08, 2.2, '#a86c3a', { seg: 6, rz: s * .22 }); p.box(0, .7, .2, 1.6, 1.2, .1, '#ffffff', { flat: 1 }); ['#ff4d5e', '#ffd23f', '#4aa84e', '#3f8fff'].forEach((c, i) => { for (let j = 0; j <= 8; j++) p.ball(Math.cos(j * PI / 8) * (.62 - i * .12), .88 + Math.sin(j * PI / 8) * (.75 - i * .13), .27, .08, c, { seg: 5, sz: .4 }); }); },
    'ngủ': p => { p.soft(0, 0, 0, 2.5, .45, 1.3, '#a9643a', { b: .08 }); p.soft(0, .38, 0, 2.4, .3, 1.2, '#ffffff', { b: .1 }); p.box(-1.25, 0, 0, .14, 1.25, 1.35, '#a9643a'); p.soft(-.85, .62, 0, .6, .26, .95, '#cfe6ff', { b: .12 }); p.soft(.4, .5, 0, 1.6, .3, 1.32, '#7a5cff', { b: .12 }); for (const x of [0, .5, 1]) p.ball(x, .8, .35, .12, '#ffd23f', { seg: 6, sy: .3 }); },
  };
  const LOOK = {
    'Thỏ': { kind: 'rabbit', top: '#ff8fb8', bottom: '#c94f8a', color: '#fff4ee' }, 'Mèo': { kind: 'cat', top: '#5aa9f5', bottom: '#2f6fc0', color: '#ffae4d', extraHead(p) { for (const s of [-1, 1]) for (const a of [-.25, 0, .25]) p.box(s * .52, .46 + a * .3, .62, .5, .035, .035, INK, { rz: s * a }); } }, 'Gấu': { kind: 'bear', top: '#ffd23f', bottom: '#c98a1f', color: '#9a653d' }, 'Ếch': { kind: 'frog', top: '#ff9a4d', bottom: '#d0632a', color: '#6fcf4f' },
    voi: { kind: 'elephant', color: GRAY, top: '#ff8a3d', bottom: '#ff8a3d', extraBody(p) { p.ring(0, .78, 0, .78, .22, '#ffd23f', { rx: PI / 2, seg: 16 }); p.ball(0, 1.15, .95, .24, '#ffd23f', { seg: 9 }); p.cone(0, 1.12, 1.12, .1, .25, '#ff7a2f', { rx: PI / 2, seg: 6 }); for (const s of [-1, 1]) p.ball(s * .1, 1.22, 1.14, .04, INK, { seg: 5 }); }, extraHead(p) { for (const s of [-1, 1]) { p.ring(s * .23, .64, .64, .22, .06, '#ff3f7a', { seg: 14 }); p.box(s * .55, .62, .3, .1, .1, .7, '#ff3f7a', { ry: -s * .5 }); } p.cyl(.72, .5, .25, .07, 1.2, '#ffd23f', { seg: 7 }); p.ball(.72, 1.7, .25, .1, '#ff3f7a', { seg: 6 }); } },
  };
  // mảnh "ai" trên bệ: cùng màu lông, màu áo với bạn trên sân khấu
  const doll = w => p => {
    const { kind: k, color: f, top: c } = LOOK[w]; p.cyl(0, .1, 0, .7, .85, c, { r2: .42, seg: 12 }); p.ball(0, 1.5, 0, .78, f, { seg: 16, sy: .94 });
    for (const s of [-1, 1]) { if (k === 'rabbit') { p.ball(s * .28, 2.6, 0, .2, f, { seg: 8, sy: 3, rz: -s * .15 }); p.ball(s * .28, 2.6, .1, .11, '#ffb3c4', { seg: 7, sy: 3.6, rz: -s * .15 }); } if (k === 'cat') p.cone(s * .46, 2, 0, .3, .58, f, { seg: 4, rz: -s * .25 }); if (k === 'bear') p.ball(s * .56, 2.08, 0, .27, f, { seg: 9, sz: .6 }); if (k === 'frog') p.ball(s * .38, 2.18, .05, .28, f, { seg: 9 }); const y = k === 'frog' ? 2.22 : 1.58, z = k === 'frog' ? .24 : .66; if (k === 'frog') p.ball(s * .38, y, .2, .19, '#ffffff', { seg: 8 }); p.ball(s * (k === 'frog' ? .38 : .28), y, z + .08, .11, INK, { seg: 8 }); p.ball(s * .48, 1.32, .56, .13, '#ff9fb2', { seg: 7, sz: .4 }); }
    if (k === 'frog') p.box(0, 1.25, .72, .5, .06, .05, '#a8434f'); else { p.ball(0, 1.34, .62, .3, '#fff3df', { seg: 10, sy: .75, sz: .7 }); p.ball(0, 1.46, .84, .1, INK, { seg: 7 }); if (k === 'cat') for (const s of [-1, 1]) for (const a of [-.25, 0, .25]) p.box(s * .62, 1.32 + a * .45, .78, .56, .045, .045, INK, { rz: s * a }); }
  };

  // ---------- tàu ngầm bé lái
  const sub = p => {
    p.ball(0, 1.15, 0, 1.18, '#ffc928', { sz: 1.95, seg: 16, top: '#ffe06a' }); for (const z of [.5, -.75]) { p.cyl(0, 2, z, .62, .3, '#ff7a6b', { seg: 14 }); p.cyl(0, 2.24, z, .5, .08, '#7a3f3a', { seg: 12 }); } p.box(0, 1.98, 1.35, .9, .5, .08, '#bfefff', { rx: -.4 });
    for (const s of [-1, 1]) { for (const z of [1, 0, -1]) { p.cyl(s * 1.0, 1.25, z, .34, .2, '#ffffff', { rz: -s * PI / 2, seg: 10 }); p.cyl(s * 1.06, 1.25, z, .24, .2, '#7bdcf5', { rz: -s * PI / 2, seg: 10 }); } p.ball(s * .42, 1.45, 1.98, .24, '#ffffff', { seg: 9 }); p.ball(s * .42, 1.47, 2.16, .13, INK, { seg: 7 }); p.box(s * .2, .82, 2.1, .3, .09, .08, '#a8434f', { rz: s * .3 }); p.box(s * .7, 1.05, -2, .9, .14, .6, '#ff7a6b'); }
    p.box(0, 1.2, -2, .14, 1.1, .6, '#ff7a6b'); p.cyl(-.55, 2.1, -1.3, .09, 1.5, '#5b6b80', { seg: 6 }); p.box(-.55, 3.55, -1.18, .24, .24, .5, '#5b6b80');
    p.part(0, 1.15, -2.42, q => { for (let i = 0; i < 4; i++) tilt(q, 0, 0, 0, 0, 0, i * PI / 2, k => k.box(0, .05, 0, .3, .65, .08, '#ffffff')); q.ball(0, 0, 0, .16, '#ff7a6b', { seg: 7 }); }, (g, t) => { g.rotation.z = t * 9; });
  };
  C.car({ id: 'taunhatky', name: 'Tàu ngầm nhật ký', icon: '🐙', speed: 18, seat: [0, 1.5, .5], seat2: [0, 1.5, -.75], build: sub });

  const CSS = '.GD-t{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#2b2140;font:900 44px/1.22 "Nunito","Baloo 2",Arial,sans-serif;white-space:nowrap}.GD-t.xl{font-size:96px}.GD-t.m{font-size:32px}.GD-l{border-radius:14px;padding:0 6px}.GD-w{font:inherit;color:inherit;border:0;background:none;padding:0 7px;margin:0;border-radius:12px;pointer-events:auto}.GD-t .on{background:#ffd23f}.GD-n{font:900 36px/1.1 "Nunito","Baloo 2",Arial,sans-serif}.CT-lab .CT-c.GD-c{min-width:0;min-height:0;padding:7px 14px;border-radius:20px;border-width:5px;box-shadow:0 5px 0 #2b2140}';
  const mix = (a, b, u) => { const f = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = f(a), y = f(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const SEA = { bg: '#3db4e0', fog: '#3db4e0', near: 30, far: 105, sun: '#e2fbff', sunI: 1.8, hemi: '#c4f0ff', hemiI: 2.15 };

  async function steps(m, lv) {
    if (!document.getElementById('GD-css')) { const s = document.createElement('style'); s.id = 'GD-css'; s.textContent = CSS; document.head.appendChild(s); }
    const W = C.W, H = C.player, A = C.place('aqua'), B = C.place('beach'), hold = () => { if (!H.frozen) C.freeze(true); }, free = () => { m.shot(null); while (H.frozen) C.freeze(false); };
    const view = o => ({ x: o.x, z: o.z - 1, y: 4, yaw: 0, dist: 23, pitch: .42 }), rel = { x: 0, z: -1, y: 4, yaw: 0, dist: 23, pitch: .42 }, low = o => ({ x: o.x, z: o.z + 2.2 }), /* bệ nằm bên trái để nhãn chữ không che khung tranh sống */ lowB = { x: B.x - 4.6, z: B.z + 3.3 };
    const sea = u => { const D = C.DAY, o = {}; for (const k in SEA) o[k] = typeof SEA[k] === 'string' ? mix(D[k], SEA[k], u) : D[k] + (SEA[k] - D[k]) * u; C.sky(o); }; m.clean(() => C.sky(C.DAY));
    const lit = async (els, s) => { els = [].concat(els).filter(Boolean); els.forEach(e => e.classList.add('on')); try { await m.say(s); } finally { els.forEach(e => e.classList.remove('on')); } };
    const guest = (look, x, y, z, k = 1) => { const r = m.prop(() => {}, x, y, z, { shadow: false }), v = C.villager(look), f = t => { v.pose(r.anim || 'idle', t); if (r.f) r.f(v, t); }; v.g.scale.multiplyScalar(k); r.g.add(v.g); r.v = v; W.ticks.add(f); m.clean(() => W.ticks.delete(f)); const x0 = r.remove; r.remove = () => { W.ticks.delete(f); x0(); }; return r; };
    const bubbles = (x, z, n = 9, w = 3) => range(n).forEach(i => { const b = m.prop(p => p.ball(0, 0, 0, .2 + (i % 3) * .12, '#e6fbff', { seg: 8 }), x + (Math.random() - .5) * w, .3, z + (Math.random() - .5) * w * .6, { shadow: false }); b.move(b.x, 8 + i % 4, b.z, 1300 + i * 130).then(() => b.remove()).catch(() => {}); });

    // ---------- cảnh dưới biển ở một khu: rong, san hô, sứa, đàn cá bơi ngang, bong bóng
    const deep = o => [m.prop(p => {
      for (const [x, z, h] of [[-13.2, -5, 6], [-14.3, -3, 4], [13.6, 3, 5], [14.6, 5.5, 7], [-14.6, 5, 6]]) for (let i = 0; i < h; i++) p.cone(x + (i % 2 ? .14 : -.14), i * .7, z, .46 - i * .03, 1.25, i % 2 ? '#1fae74' : '#5fdc86', { seg: 5, rz: i % 2 ? -.28 : .28 });
      for (const [x, z, c] of [[-13, 1.5, '#ff6f91'], [13.2, -4.6, '#ff9f43']]) for (const [a, h] of [[-.5, 1.5], [0, 2.3], [.5, 1.7]]) { p.cyl(x + a * .5, 0, z, .24, h, c, { rz: -a * .8, seg: 6 }); p.ball(x + a * (.5 + h * .7), h * .95, z, .36, c, { seg: 7 }); }
      p.part(0, 0, 0, q => range(5).forEach(i => q.at(i * 1.9 - 4, 9.3 + (i % 2) * .9, -9.5 - i % 3, 0, fish(['#ffd23f', '#ff8a3d', '#ff7ab0', '#b48cff', '#7ed957'][i]), .7)), (g, t) => { g.position.x = 20 - (t * 2.4) % 40; });
      p.part(-15.5, 0, -10.5, q => { q.ball(0, 0, 0, 1, '#ff9fd0', { sy: .75, seg: 11, top: '#ffd6ec' }); for (let i = 0; i < 6; i++) q.cyl(Math.cos(i * 1.047) * .55, -1.9, Math.sin(i * 1.047) * .55, .05, 1.8, '#ffd6ec', { r2: .11, seg: 4 }); eyes(q, .3, .1, .82, .1); }, (g, t) => { g.position.y = 8 + Math.sin(t * .9) * .9; });
      p.part(12.4, 0, -2, q => range(7).forEach(i => q.ball(Math.sin(i * 2.3) * .7, i * 1.5, Math.cos(i * 1.7) * .5, .16 + (i % 3) * .08, '#e6fbff', { seg: 7 })), (g, t) => { g.position.y = (t * 1.7) % 1.5; });
    }, o.x, 0, o.z, { shadow: false })];

    // ---------- cuốn nhật ký khổng lồ, đứng ở cuối sân bên trái. set(danh sách câu): hiện chữ
    const mkBook = o => {
      const x = o.x - 6.3, z = o.z - 7.9, w = 13, h = 6.2, y = 1.5, U = 29.5;
      const g = m.prop(p => { p.soft(0, 0, -.25, w + .8, h + .7, .5, '#8a3f6b', { b: .15 }); p.box(0, .3, .08, w, h, .2, '#fffbea', { flat: 1 }); p.sign(0, .3, .2, ' ', { w, h, bg: '#fffbea', board: false }); p.box(0, .22, .02, w + .25, h + .16, .2, '#e6d6b0', { flat: 1 }); for (const s of [-1, 1]) { p.ball(s * (w / 2 + .1), .25, .15, .4, '#ffd23f', { seg: 8, sz: .5 }); p.ball(s * (w / 2 + .1), h + .5, .15, .4, '#ffd23f', { seg: 8, sz: .5 }); p.cyl(s * 4.4, -1.6, -.3, .3, 1.8, '#c98a4b', { seg: 8 }); } p.box(4.6, h - .6, .22, .7, 1.7, .06, '#ff5a6a', { flat: 1 }); }, x, y, z, { sr: 3 });
      const el = G.el('div', 'GD-t'), lab = m.label(el, { x: x - .35, y: y + .5, z: z + .35 }, { far: 300, ref: 28.6, min: .3, max: 2.6 }); el.style.width = w * U + 'px'; el.style.height = h * U + 'px'; lab.el.style.pointerEvents = 'none';
      const b = { x, z, L: [], text: [],
        // câu dài thì xuống dòng nhưng vẫn là một câu
        set(list, cls = '') { b.text = list; el.className = 'GD-t ' + (cls || (list.join(' ').length > 34 ? 'm' : '')); el.innerHTML = ''; b.L = list.map(s => { const l = G.el('div', 'GD-l'), ws = words(s), at = ws.findIndex(t => t === 'ở' || t === 'trong'), cut = s.length > (list.length > 1 ? 21 : 18) ? (at > 0 ? at : ws.length - 2) : 99; l.W = ws.map((t, i) => { const e = G.el('button', 'GD-w', t); if (i === cut) l.appendChild(document.createElement('br')); e.onclick = () => { if (H.frozen || !clean(t)) return; el.querySelectorAll('.on').forEach(q => q.classList.remove('on')); e.classList.add('on'); setTimeout(() => e.classList.remove('on'), 900); G.sfx('pop'); Promise.resolve(G.say(clean(t))).catch(() => {}); }; l.appendChild(e); return e; }); l.style.textAlign = 'center'; el.appendChild(l); return l; }); if (list.length) G.sfx('pop'); },
        async read(only) { for (let i = 0; i < b.text.length; i++) if (!only || only.includes(i)) await lit(b.L[i], b.text[i]); },
        remove() { g.remove(); lab.remove(); } };
      return b;
    };
    let told = false, book; const ask = (...q) => async again => { if (again) { await m.say(q[q.length - 1]); await book.read(); } else { await m.say(told ? q : [...q, P.help]); told = true; } };

    // đọc từng lựa chọn từ trái sang phải, bệ nào đang đọc thì bệ đó nhún
    const readPads = async (S, word) => { for (const s of [...S].sort((a, b) => a.x - b.x)) { s.cls('glow', true); try { await m.say(word(s.o)); } finally { s.cls('glow', false); } } }, padsOf = l => W.pads.filter(s => l.includes(s.o));

    // ---------- HỒI 1 (Thủy Cung): mở nhật ký, biển tràn vào phố
    hold(); book = mkBook(A); m.shot({ ...view(A), dist: 21 }); const a1 = deep(A), moi = m.say(N.mo); moi.catch(() => {}); m.walk(A.x, A.z + 3.6).catch(() => {}); bubbles(A.x - 6, A.z - 5, 14, 12); bubbles(A.x + 5, A.z - 3, 12, 10); G.sfx('star'); await m.tween(1900, sea); await moi; await m.say(N.tho);

    if (lv === 1) {                                                        // đọc nhãn, gom đúng thứ đó lên tàu
      const w = one(Object.keys(PH)), far = PH[w], ship = m.prop(p => { p.at(0, 0, 0, -1.1, sub, 1.35); }, A.x + 6.6, .1, A.z - 6.4, { sr: 2 }), pos = G.shuffle([[-9.6, -2.8], [-4.8, -2.4], [.2, -2.9], [5, -2.2], [9.6, -1.6], [-7.2, 1.4], [6.4, 1.8]]); book.set([w], 'xl');
      await m.collect({ key: 'nhan-' + sla(w), label: 'Tự đọc nhãn: ' + w, at: A, shot: view(A), spots: pos.map(([x, z]) => ({ x: A.x + x, z: A.z + z })), items: [w, w, w, far[0], far[0], far[1], far[1]].map((x, i) => ({ ok: i < 3, x, build: swim(thing(x), .2, i) })), ask: again => (again ? m.say(P.tag).then(() => book.read()) : (told = true, m.say([P.tag, N.het, P.help]))),
        explain: async o => { const z = words(o.x); await m.say([P.you, ...z]); await lit(book.L[0].W.filter((_, i) => z[i] !== words(w)[i]), P.look); }, brief: async () => { await m.say(P.is); await lit(book.L[0], w); },
        found: async o => { const t = m.prop(thing(o.x), H.x, 1.6, H.z, { s: .8, shadow: false }); await t.move(A.x + 6.4, 2.2, A.z - 6, 480, 2); t.remove(); G.sfx('pop'); }, after: () => lit(book.L[0], w) }); ship.remove();
    } else if (lv === 2) {                                                 // đọc một câu, đưa đúng bạn lên đúng chỗ
      const w = one(SUB), v = one(VEH), on = {}, prop = {}; let sel = null, Z = [], R = []; book.set([goes(w, v)]);
      const show = () => { for (const k in prop) if (!on[k] || on[k] !== prop[k].w) { prop[k].remove(); delete prop[k]; } for (const k in on) if (!prop[k]) { const s = Z.find(z => z.v === k), [dx, dy] = seat(k); prop[k] = m.prop(p => p.at(0, 0, 0, 0, RIDER[on[k]], .9), s.x + dx, dy + .1, s.z, { shadow: false }); prop[k].w = on[k]; } R.forEach(r => { r.me.g.visible = sel !== r.w && !Object.values(on).includes(r.w); }); };
      const lift = x => { for (const k in on) if (on[k] === x) delete on[k]; sel = x; m.carry({ build: p => p.at(0, 0, 0, 0, RIDER[x], .9) }); show(); }, sit = (x, k) => { for (const q in on) if (on[q] === x) delete on[q]; on[k] = x; sel = null; m.carry(null); show(); }, reset = () => { for (const k in on) delete on[k]; sel = null; m.carry(null); show(); };
      await m.make({ key: `dien-${sla(w)}-${sla(v)}`, label: 'Đọc rồi diễn lại: ' + goes(w, v), at: A, shot: rel, okAt: [10, 4.4],
        build: api => { Z = G.shuffle(VEH).map((k, i) => Object.assign(api.pad([-9, -3, 3, 9][i], -2.5, '', async () => { if (sel) sit(sel, k); else if (on[k]) lift(on[k]); else await m.say(M.truoc); }, { build: car(k), r: 1.7 }), { v: k })); R = G.shuffle(SUB).map((k, i) => { const x = [-5.4, 0, 5.4][i], s = api.pad(x, 1.5, '', () => { if (sel !== k) lift(k); }, { build: p => p.cyl(0, 0, 0, 1.15, .1, '#fff3d6', { seg: 18, flat: 1 }), pad: false, r: 1.3 }); return Object.assign(s, { w: k, me: api.prop(RIDER[k], x, .05, 1.5, { shadow: false }) }); }); },
        check: () => (on[v] !== w ? { i: Object.values(on).includes(w) ? 2 : 0 } : Object.keys(on).length === 1 || { more: 1 }), reset, wrong: () => { reset(); sit(w, one(VEH.filter(k => k !== v))); }, solve: async fast => { reset(); if (!fast) { lift(w); await m.nap(700); } sit(w, v); },
        ask: ask(P.act), explain: async r => { await m.say(P.off); await lit(r.more ? book.L[0] : book.L[0].W[r.i], P.look); }, brief: () => book.read(),
        after: async () => { const z = Z.find(s => s.v === v); z.cls('glow', false); bubbles(z.x, z.z, 8, 3); z.pad.move(z.x, 1.6, z.z, 1500).catch(() => {}); prop[v].move(prop[v].x, seat(v)[1] + 1.6, prop[v].z, 1500).catch(() => {}); await book.read(); } });
      m.carry(null); Object.values(prop).forEach(p => p.remove()); R.forEach(r => r.me.remove());
    } else {                                                               // đọc đoạn ba câu, ai ngồi đâu phải suy ra
      const d = one(TALE), bins = d.bins.map((s, i) => ({ id: i, s, build: car(s) })), n = {}; book.set(d.t);
      await m.sort({ key: 'doan-' + (TALE.indexOf(d) + 1), label: 'Đọc đoạn, đưa bạn lên đúng chỗ: ' + d.t.join(' '), at: low(A), shot: view(A), gap: 7, keep: true, bins, items: d.ride.map(r => ({ r, bin: r[1], build: p => p.at(0, 0, 0, 0, RIDER[r[0]], .9) })), ask: ask(P.all, P.act),
        explain: async it => { const q = it.r; await m.say(P.off); await lit(q[2].map(i => book.L[i]), P.look); if (q[3]) await m.say(q[3]); }, brief: it => book.read(it.r[2]),
        placed: async it => { const s = W.pads.find(q => q.o === bins[it.bin]), k = (n[it.bin] = (n[it.bin] || 0) + 1), [dx, dy] = seat(d.bins[it.bin]), r = m.prop(p => p.at(dx + (k > 1 ? .85 : d.t.some((_, i) => i && d.ride[i][1] === it.bin) ? -.55 : 0), dy + .1, k > 1 ? .3 : 0, 0, RIDER[it.r[0]], .68), 0, 0, 0, { shadow: false }); if (s) s.pad.g.add(r.g); r.g.position.set(0, 0, 0); G.sfx('pop'); await m.nap(400); }, after: () => { bubbles(A.x, A.z - 1, 14, 18); return book.read([2]); } });
    }
    book.set([]);

    // hang cá: mỗi con cá là một bạn đang bơi, bé chạm vào thì nó bơi vào hang
    {
      const n = one([2, 3]), col = one(['đỏ', 'xanh']), need = lv === 1 ? { xanh: n } : { [col]: n, ...(lv === 3 ? { cua: 1 } : {}) }, have = lv === 1 ? { xanh: n + 1, cua: 2 } : lv === 2 ? { 'đỏ': 4, xanh: 4 } : { 'đỏ': 3, xanh: 3, cua: 2 }, lines = lv === 1 ? [few(n)] : lv === 2 ? [put(n, col)] : [put(n, col), CRAB];
      const cx = A.x + 6.8, cz = A.z - 6.8, K = 1.5, nha = m.prop(cave(), cx, 0, cz, { s: K, sr: 3 }); let F = [], inn = []; book.set(lines); const slot = i => [cx + [-1.1, 1.1, 0, -1.2, 1.2, 0, 0, 0][i] * 1.05, [1.05, 1.05, 2.45, 2.7, 2.7, .3, 1.6, 3.3][i], cz + 2.35 + i * .02];
      const put1 = s => { if (s.off) return; s.off = true; inn.push(s); s.pad.g.scale.setScalar(.72); s.pad.move(...slot(inn.length - 1), 520, 1.5).catch(() => {}); }, empty = () => { for (const s of inn.splice(0)) { s.off = false; s.pad.g.scale.setScalar(1); s.to(s.hx, s.hz); s.pad.y0 = .14; s.pad.g.position.y = .14; s.armed = true; } }, num = k => inn.filter(s => s.k === k).length;
      await m.make({ key: `hang-${lv === 1 ? 'ca' : sla(col)}-${n}${lv === 3 ? '-cua' : ''}`, label: 'Đọc rồi bày cảnh: ' + lines.join(' '), at: A, shot: rel, okAt: [10.2, 4.6],
        build: api => { const sp = G.shuffle([[-10, -2.7], [-6.4, -2.2], [-2.8, -2.7], [.9, -2.2], [-7.6, 1.3], [-3.6, 1.6], [4.2, 1.2], [7.8, .7]]); Object.keys(have).flatMap(k => Array(have[k]).fill(k)).forEach((k, i) => { const s = api.pad(...sp[i], '', put1, { build: swim(k === 'cua' ? crab(.9) : fish(HUE[k]), k === 'cua' ? .1 : .3, i), pad: false, r: 1.4 }); Object.assign(s, { k, hx: s.x, hz: s.z }); F.push(s); }); api.pad(-10.4, 4.8, '↩️', empty, { color: '#ffb98a', y: 1.2 }); },
        reset: empty, wrong: () => { empty(); put1(F.find(s => !need[s.k]) || F[0]); }, check: () => { if (inn.some(s => !need[s.k])) return { bad: 1 }; return Object.keys(need).every(k => num(k) === need[k]) || { k: 1 }; }, solve: async fast => { empty(); for (const k in need) for (const s of F.filter(x => x.k === k).slice(0, need[k])) { put1(s); if (!fast) { G.sfx('pop'); await m.nap(600); } } },
        ask: ask(P.den), explain: async r => { await m.say(r.bad ? P.guest : P.count); await lit(r.bad ? book.L.flatMap(l => l.W.slice(1, l.W.length > 3 ? l.W.length - 2 : 3)) : book.L.map(l => l.W[0]), P.look); }, brief: () => book.read(),
        after: async () => { bubbles(cx, cz + 2, 8, 4); await book.read(); } });
      inn.forEach(s => s.pad.remove()); nha.remove();
    }
    book.set([]); book.remove();

    // ---------- lái tàu ngầm qua phố dưới biển, tới Bãi Biển
    { const c = C.who('nbeach1'); if (c) { c.hidden = true; m.clean(() => { c.hidden = false; }); } }                 // bạn Cua dân phố hay đứng đúng chỗ sân khấu
    const a2 = deep(B); while (H.frozen) C.freeze(false); await m.ride('taunhatky', { say: N.lai, at: { x: A.x + 5, z: A.z + 6 } });
    const ring = async (x, z, ry) => { const r = m.prop(p => { for (let i = 0; i < 14; i++) p.ball(Math.cos(i * .449) * 2.7, 2.6 + Math.sin(i * .449) * 2.7, 0, .42 + (i % 3) * .1, i % 2 ? '#e6fbff' : '#a8ecff', { seg: 8 }); }, x, 0, z, { ry, shadow: false }); await m.go({ x, z }, { r: 4.2, icon: '🫧' }); r.remove(); bubbles(x, z, 7, 5); G.sfx('star'); };
    await ring(C.road(1), A.z - 16, 0); await ring(C.road(1) - 5, C.road(1), PI / 2); await m.go({ x: B.x + 5, z: B.z + 13 }, { icon: '📖', r: 5 }); m.unride(); (W.garage || []).filter(c => c.id === 'taunhatky' && c !== H.car).forEach(c => { c.g.visible = false; }); a1.forEach(x => x.remove());

    // ---------- HỒI 2 (Bãi Biển): chiếc bè trên mặt nước và bạn Voi to
    hold(); book = mkBook(B); const sx = B.x + 6.8, sz = B.z - 6.6; let voi;
    {
      const top = m.prop(p => { p.cyl(0, 0, 0, 4.3, .2, '#8fe6ff', { seg: 28, flat: 1 }); p.ring(0, .22, 0, 3.4, .06, '#ffffff', { rx: PI / 2, seg: 28 }); for (let i = 0; i < 12; i++) p.ball(Math.cos(i * .524) * 4.2, .1, Math.sin(i * .524) * 4.2, .42, '#ffffff', { seg: 7, sy: .6 }); }, sx, 2.9, sz, { shadow: false }), be = m.prop(p => log(p, 0), sx, 3.15, sz, { s: 1.3, shadow: false }), cua = m.prop(crab(.8), sx - 1.4, 3.75, sz + .3, { shadow: false });
      let rung = 0; const lac = t => { be.g.rotation.z = rung * (-.12 + Math.sin(t * 5) * .06); cua.g.position.y = 3.89 + rung * (.2 + Math.sin(t * 5) * .08); }; W.ticks.add(lac); m.clean(() => W.ticks.delete(lac));
      m.shot(view(B)); C.pal.spot = { x: B.x - 1.8, z: B.z + 4.8 }; await m.walk(B.x, B.z + 4.2); H.yaw = PI; book.set(BE.t); voi = guest(LOOK.voi, sx + 1, 11, sz + .2, 1.25);
      const nhay = async () => { await voi.move(sx + 1, 3.7, sz + .2, 700); G.sfx('pop'); rung = 1; bubbles(sx, sz + 2, 6, 5); };
      const chim = async () => { W.ticks.delete(lac); top.remove(); G.sfx('pop'); voi.anim = 'cheer'; bubbles(sx, sz + 1, 16, 7); book.set([BE.a]); const s = lit(book.L[0], BE.a); s.catch(() => {}); m.tween(1300, u => { be.g.rotation.z = -.12 - .3 * u; }).catch(() => {}); await Promise.all([be.move(sx, .35, sz, 1300), cua.move(sx - 3.2, 0, sz + 1.4, 1300, .6), voi.move(sx + .9, .5, sz + 1.2, 1500, .8)]); voi.anim = 'idle'; await s; };
      if (lv === 2) {
        await Promise.all([nhay(), m.say(T.big)]);
        await m.choose({ key: 'tiep-be', label: BE.t.join(' ') + ' Đoán tiếp', at: low(B), shot: view(B), gap: 7, options: DIO.be.map((f, i) => ({ ok: !i, build: f })), ask: ask(P.all, P.next), explain: async () => { await m.say(P.hmm); await book.read([1, 2]); }, brief: () => book.read(), after: chim });
      } else { await lit(book.L[0], BE.t[0]); await Promise.all([nhay(), lit(book.L[1], BE.t[1])]); await lit(book.L[2], BE.t[2]); await chim(); }
      hold(); m.shot({ x: sx, z: sz + 1.5, y: 2.2, yaw: 0, dist: 13, pitch: .25 }); book.set([]); voi.anim = 'talk'; await m.say([N.tu, N.troi], '🐘'); voi.anim = 'idle'; be.remove(); cua.remove(); voi.move(B.x + 1.5, 0, B.z - 5.2, 900, .5).catch(() => {});
    }

    // khung tranh sống: phông nền, bạn diễn, việc bạn làm
    const tranh = (() => {
      const x = sx, z = sz - 1, base = m.prop(p => { p.cyl(0, 0, .1, 3.9, .35, '#ffd23f', { seg: 28 }); p.cyl(0, .3, .1, 3.65, .12, '#fff3d6', { seg: 28, flat: 1 }); p.box(0, .3, -1.75, 9.9, 5.9, .2, '#c98a4b'); p.box(0, .7, -1.68, 9.1, 5.1, .16, '#ffffff', { flat: 1 }); }, x, 0, z, { sr: 3 }); let land = null, who = null, prop = null, now = {}, q = null;
      const set = t => {
        if (t.p !== now.p) { if (land) land.remove(); land = t.p ? m.prop(LAND[t.p], x, .42, z + .05, { shadow: false }) : null; if (land && now.p !== undefined) G.sfx('pop'); }
        if (t.w !== now.w || t.a !== now.a) {
          if (who) who.remove(); if (prop) prop.remove(); who = prop = null; const y = .5, nz = z + 1.4;
          if (t.a) prop = m.prop(ITEM[t.a], ...(!t.w ? [x, y, nz] : t.a === 'đọc sách' ? [x, 1.55, nz + 1.25] : t.a === 'ăn dưa' ? [x + .2, 1.75, nz + 1.25] : t.a === 'thổi kèn' ? [x + 1.05, 2.25, nz + 1.2] : t.a === 'vẽ tranh' ? [x + 2.1, y, nz + .3] : [x, y, nz + .3]), { s: !t.w ? 1.2 : { 'đọc sách': .72, 'ăn dưa': .62, 'thổi kèn': .95, 'vẽ tranh': 1.25, 'ngủ': 1.5 }[t.a], shadow: false });
          if (t.w) { who = guest(LOOK[t.w], x - (t.a === 'vẽ tranh' ? .5 : 0), y, nz, 1.35); const pr = prop, y0 = pr && pr.g.position.y; if (t.a === 'ngủ') { who.g.rotation.set(-PI / 2 + .25, 0, 0); who.g.rotation.order = 'ZXY'; who.g.rotation.set(-1.25, 0, PI / 2); who.g.position.set(x + 1.5, 1.75, nz + .45); } who.f = (v, s) => { if (t.a === 'đọc sách' || t.a === 'ăn dưa' || t.a === 'thổi kèn') { v.J.armL.rotation.x = v.J.armR.rotation.x = t.a === 'đọc sách' ? -1 : -1.5; v.J.armL.rotation.z = -.25; v.J.armR.rotation.z = .25; if (pr) pr.g.position.y = y0 + Math.sin(s * (t.a === 'ăn dưa' ? 6 : 3)) * (t.a === 'ăn dưa' ? .14 : .05); } if (t.a === 'vẽ tranh') { v.J.armL.rotation.x = -1.4; v.J.armL.rotation.z = .5 + Math.sin(s * 5) * .3; } if (t.a === 'ngủ') { v.J.body.scale.y = 1 + Math.sin(s * 2) * .05; } }; }
          if (q) { q.remove(); q = null; } if (t.w && (t.a === 'ngủ' || t.a === 'thổi kèn')) q = m.prop(p => p.part(0, 0, 0, k => k.sign(0, 0, 0, t.a === 'ngủ' ? '💤' : '🎵', { w: 1.5, h: 1.5, bg: 'none', board: false }), (g, s) => { g.position.y = Math.sin(s * 2) * .25; }), x + (t.a === 'ngủ' ? -.6 : 2.5), 3.3, nz + .4, { shadow: false });
        } now = { ...t };
      };
      return { set, x, z, base };
    })();
    const deck = any(POOL, 20), t1 = deck[0], t2 = deck.find(t => t.w !== t1.w && t.a !== t1.a && t.p !== t1.p), t3 = deck.find(t => t !== t1 && t !== t2 && t.w !== t2.w && t.a !== t2.a);

    // HỒI 3a: nghe câu tả, dựng lại tranh
    {
      const n = lv === 1 ? 2 : 3, fixed = lv === 1, riddle = lv === 3, ks = fixed ? ['w', 'a'] : KS, now = {}, pads = [], line = riddle ? [HINT[t1.w], t1.a, t1.p] : [tell(t1)], page = riddle ? [`Ai đang ${t1.a}`, t1.p + '?'] : [tell(t1)];
      const show = () => { tranh.set(now); pads.forEach(s => { const on = now[s.k] === s.v; s.ringg.g.visible = on; if (s.me) s.me.g.visible = !on; }); }, clear = () => { for (const k of KS) delete now[k]; if (fixed) now.p = t1.p; show(); };
      const doc = async () => { for (let i = 0; i < line.length; i++) await lit(riddle ? (i ? book.L[i - 1] : []) : book.L[0], line[i]); if (riddle) await m.say(M.who); }; hold(); m.shot(view(B)); book.set(page);
      await m.make({ key: `${riddle ? 'doan' : 'dung'}-${sla(t1.w + ' ' + t1.a + ' ' + t1.p)}`, label: 'Nghe rồi dựng tranh: ' + tell(t1), skill: 'tv.tatranh', at: B, shot: rel, okAt: [10.4, 4.8],
        build: api => {
          C.pal.spot = { x: B.x + 6.6, z: B.z + 5.8 };                      // hai bé đứng lệch ra, không che tranh nơi chốn
          for (const k of ks) G.shuffle([t1[k], ...any(ALL[k].filter(x => x !== t1[k]), n - 1)]).forEach((v, i) => {
            const x = k === 'w' ? (n === 2 ? -9 : -9.8) + i * (n === 2 ? 4.2 : 3.3) : k === 'a' ? (n === 2 ? 4.4 : 3.4) + i * (n === 2 ? 4.4 : 3.3) : [-7.2, -3.3, 3.3][i], z = k === 'p' ? 2.9 : -.9;
            const s = api.pad(x, z, '', () => { now[k] = v; show(); }, { build: p => { p.cyl(0, 0, 0, 1.45, .12, INK, { seg: 20 }); p.cyl(0, .03, 0, 1.33, .13, k === 'w' ? '#ffc4dc' : k === 'a' ? '#ffe28a' : '#b9ecff', { seg: 20, flat: 1 }); if (k === 'a') p.at(0, .15, 0, 0, ITEM[v], v === 'ngủ' ? .85 : v === 'vẽ tranh' ? .95 : 1.05); if (k === 'p') card(v)(p); }, pad: false, r: 1.4 });
            Object.assign(s, { k, v, ringg: api.prop(p => p.ring(0, .22, 0, 1.55, .15, '#ff8a1f', { rx: PI / 2, seg: 22 }), x, 0, z, { shadow: false }) }); if (k === 'w') s.me = guest(LOOK[v], B.x + x, .16, B.z + z, .92); pads.push(s);
          }); clear();
        },
        check: () => ks.every(k => now[k] === t1[k]) || ks.find(k => now[k] !== t1[k]), reset: clear, wrong: () => { Object.assign(now, t1); now.w = pads.find(s => s.k === 'w' && s.v !== t1.w).v; show(); }, solve: async fast => { clear(); for (const k of ks) { now[k] = t1[k]; show(); if (!fast) await m.say(t1[k]); } },
        ask: async again => { await m.say(again ? T.again : T.build); await doc(); }, explain: async k => { if (now[k]) await m.say([T.have, now[k], T.miss]); await m.say(T.again); await doc(); }, brief: () => lit(book.L, tell(t1)), after: async () => { if (riddle) book.set([tell(t1)]); await lit(book.L[0], tell(t1)); } });
      pads.forEach(s => { s.ringg.remove(); if (s.me) s.me.remove(); });
    }

    // HỒI 3b: trang còn tranh mà mất chữ. Mức 3: thêm trang có một mảnh tả sai
    const PIECE = { w: doll, a: v => p => p.at(0, .15, 0, 0, ITEM[v], v === 'ngủ' ? .95 : 1.2), p: card }, HI = { w: 3.35, a: 2.75, p: 2.35 }, mieng = (k, v, o) => ({ k, v, build: PIECE[k](v), html: `<span class="GD-n"${lv > 2 ? ' style="font-size:29px"' : ''}>${v}</span>`, cls: 'GD-c', y: HI[k], ...o });
    if (lv === 3) {
      const k = one(KS), bad = one(ALL[k].filter(x => x !== t3[k])), f = { ...t3, [k]: bad }, opt = KS.map(q => mieng(q, f[q], { ok: q === k })); hold(); tranh.set(t3); book.set([tell(f)]); m.shot(view(B)); await m.walk(lowB.x + 2, lowB.z + 4.2);
      await m.choose({ key: `sai-${k}-${sla(t3.w + ' ' + t3.a + ' ' + t3.p)}`, label: `Tìm chỗ tả sai (${bad}): ${tell(t3)}`, skill: 'tv.tatranh', at: lowB, shot: view(B), gap: 5.5, options: opt, ask: async () => { await readPads(padsOf(opt), o => o.v); await m.say(T.wrongQ); }, explain: o => [o.v, T.right], brief: o => [o.v, T.right],
        after: async () => { book.set([tell(t3)]); await m.say(T.fixed); await lit(book.L[0], tell(t3)); } });
    } else {
      const extra = lv - 1, more = any(KS, extra).map(k => ({ k, v: one(ALL[k].filter(x => x !== t2[k])) })), got = [], page = () => book.set([`${got[0] || '……'} đang ${got[1] || '……'}`, got[2] ? got[2] + '.' : '……']); hold(); tranh.set(t2); page(); m.shot(view(B)); await Promise.all([m.say(N.chu), m.walk(lowB.x + 2, lowB.z + 4.2)]);     // bé đang ở ô dấu tích bên phải: về gần các bệ trước, xa quá 16 thì khung gọi m.go lúc đang khoá
      await m.order({ key: `ghep-${extra}-${sla(t2.w + ' ' + t2.a + ' ' + t2.p)}`, label: 'Ghép câu tả tranh: ' + tell(t2), skill: 'tv.tatranh', at: { x: lowB.x + extra * 1.3, z: lowB.z }, shot: view(B), gap: extra ? 4.7 : 5.4, items: [...KS.map((k, pos) => mieng(k, t2[k], { pos })), ...more.map(o => mieng(o.k, o.v))], ask: again => m.say(again ? T[KS[got.length]] : [T.join, T.w]),
        placed: async (o, i) => { got[i] = o.v; page(); await m.say(i < 2 ? [o.v, T[KS[i + 1]]] : o.v); }, explain: (o, i) => [o.v, o.k === KS[i] ? T.noClue : T.notIn, T[KS[i]]], brief: (o, i) => t2[KS[i]], after: () => lit(book.L, tell(t2)) });
    }
    // HỒI 3c: từ tả, "như thế nào". Mức 1, 2: chọn từ hợp với cảnh; mức 3: đưa từng bạn tới đúng từ
    {
      let dien = null; const show = k => { if (dien) dien.remove(); dien = m.prop(SHOW[k], sx, .5, tranh.z + 1.1, { shadow: false }); G.sfx('pop'); }, tu = (v, o) => ({ v, build: p => p.at(0, .15, 0, 0, TU[v]), html: `<span class="GD-n"${lv > 2 ? ' style="font-size:30px"' : ''}>${v}</span>`, cls: 'GD-c', y: 2.75, ...o });
      hold(); tranh.set({ p: 'trong vườn' }); m.shot(view(B));
      if (lv < 3) {
        const t = one(TA.filter(x => lv === 1 || x[3] !== 'voi')), opt = [t[1], ...t[2].slice(0, lv)].map((v, i) => tu(v, { ok: !i })); show(t[3]); book.set([`${t[0]} rất ……`]);
        await m.choose({ key: 'ta-' + sla(t[0] + ' ' + t[1]), label: taQ(t), skill: 'tv.tatranh', at: lowB, shot: view(B), gap: 5.5, options: opt, ask: async () => { await m.say(taQ(t)); await readPads(padsOf(opt), o => o.v + '.'); }, explain: o => [o.v + '.', M.noWord, t[4]], brief: () => taA(t),
          after: async () => { book.set([taA(t)]); await lit(book.L[0], taA(t)); } });
      } else {
        const ks = G.shuffle(one(HAY3)), bins = G.shuffle(ks).map(k => tu(HAY[k][1], { id: k })), full = k => `${HAY[k][0]} ${HAY[k][1]}.`; show(ks[0]); book.set([HAY[ks[0]][0] + ' ……']);
        await m.sort({ key: 'hay-' + [...ks].sort().join('-'), label: 'Thêm từ tả: ' + ks.map(full).join(' '), skill: 'tv.tatranh', at: lowB, shot: view(B), gap: 5.5, keep: true, bins, items: ks.map(k => ({ k, bin: k, build: DEM[k] })),
          ask: async () => { await readPads(padsOf(bins), o => o.v + '.'); await m.say(M.more); }, show: async it => { if (it !== show.it) { show.it = it; show(it.k); book.set([HAY[it.k][0] + ' ……']); } await m.say(HAY[it.k][0] + '.'); },
          explain: (it, o) => [o.v + '.', M.noWord, HAY[it.k][2]], brief: it => full(it.k), placed: async it => { const s = padsOf(bins).find(q => q.o.id === it.bin); if (s) { const r = m.prop(p => p.at(1.15, .15, .5, 0, DEM[it.k], .6), 0, 0, 0, { shadow: false }); s.pad.g.add(r.g); r.g.position.set(0, 0, 0); } book.set([full(it.k)]); await lit(book.L[0], full(it.k)); } });
      }
      if (dien) dien.remove();
    }
    hold(); tranh.set({}); tranh.base.remove(); book.set([]);

    // ---------- HỒI 4: hang nhỏ của Cua và cái mông voi
    const hx = sx, hz = sz + .4, hang = m.prop(cave('#f2a0a8', '#d97a86'), hx, 0, hz, { sr: 2.6 }), cuaB = m.prop(p => p.part(0, 0, 0, crab(.8), (g, t) => { g.position.x = Math.sin(t * 2) * .3; }), hx + 3.8, 0, hz + 1.8); m.shot(view(B)); book.set(KET.t); told = true;
    if (lv < 3) { await m.walk(B.x, B.z + 5); await lit(book.L[0], KET.t[0]); voi.anim = 'walk'; voi.g.rotation.y = PI / 2; await Promise.all([voi.move(hx - 2.8, 0, hz + 3.2, 900), lit(book.L[1], KET.t[1])]); voi.anim = 'idle'; voi.g.rotation.y = 0; await lit(book.L[2], KET.t[2]); }
    else await m.choose({ key: 'tiep-ket', label: KET.t.join(' ') + ' Đoán tiếp', at: low(B), shot: view(B), gap: 7, options: DIO.ket.map((f, i) => ({ ok: !i, build: f })), ask: ask(P.all, P.next), explain: async () => { await m.say(P.hmm); await book.read([1, 2]); }, brief: () => book.read() });
    hold(); m.shot({ x: hx - 4, z: hz + 2, y: 2.8, yaw: 0, dist: 19, pitch: .36 }); voi.anim = 'walk'; voi.g.rotation.y = PI; await voi.move(hx, 0, hz + 5, 400); await voi.move(hx, .2, hz + 1.2, 500, .8); voi.g.visible = false; const mong = m.prop(rear, hx, 0, hz, { shadow: false }); G.sfx('pop'); bubbles(hx, hz + 3, 8, 4); let vay = 1; const quay = t => { mong.g.rotation.z = Math.sin(t * 9) * .07 * vay; }; W.ticks.add(quay); m.clean(() => W.ticks.delete(quay));
    book.set([KET.a]); await lit(book.L[0], KET.a); book.set([]); const day = m.prop(p => p.cyl(0, 0, 0, .13, 1, '#ffd23f', { seg: 7, rx: PI / 2 }), hx, 2.1, hz + 3.5, { shadow: false }); day.g.scale.z = 2.2; day.g.rotation.x = .55; free(); await m.go({ x: hx, z: hz + 5.4 }, { say: N.keo, icon: '🐘', r: 1.7 }); day.g.rotation.x = 0;
    // kéo: bé chạy ra xa, mông voi dài ra theo rồi bật ra
    let keo = true; const dan = () => { if (!keo) return; const u = Math.max(0, Math.min(1, (H.z - hz - 5) / 5)); mong.g.scale.set(1 - u * .12, 1 - u * .12, 1 + u * .45); const z0 = hz + 3.5 * (1 + u * .45), dx = H.x - hx, dz = Math.max(.3, H.z - z0); day.g.position.z = z0; day.g.scale.set(1, 1, Math.hypot(dx, dz)); day.g.rotation.y = Math.atan2(dx, dz); }; W.ticks.add(dan); m.clean(() => W.ticks.delete(dan));
    m.shot({ x: hx - 1, z: hz + 4.5, y: 2, yaw: 0, dist: 17, pitch: .42 }); await m.go({ x: hx - 2.5, z: hz + 11 }, { say: N.manh, icon: '💪', r: 1.7 }); keo = false; day.remove(); W.ticks.delete(quay); hold(); mong.remove(); hang.remove(); G.sfx('win'); bubbles(hx, hz + 2, 14, 6); voi.g.visible = true; voi.g.rotation.set(0, 0, 0); voi.anim = 'cheer';
    const non = m.prop(cave('#f2a0a8', '#d97a86'), 0, 0, 0, { shadow: false }); non.g.scale.setScalar(.36); voi.g.add(non.g); non.g.position.set(0, 3.05, .1);
    await Promise.all([voi.move(hx, 0, hz + 5.2, 900, 3), m.tween(900, u => { voi.g.rotation.y = u * 2 * PI; })]); voi.g.rotation.y = 0; m.shot({ x: hx - .6, z: hz + 5.5, y: 2.6, yaw: 0, dist: 12.5, pitch: .22 }); await m.say(N.non, '🐘'); voi.anim = 'idle';

    // ---------- trang cuối: sách tự viết về bé, rồi lái tàu ngầm về bến
    m.shot({ x: B.x - 5, z: B.z - 5, y: 4, yaw: 0, dist: 17, pitch: .3 }); book.set([goes('bé', 'tàu')], ''); bubbles(book.x, book.z + 1, 8, 9); await m.say(N.cuoi); await lit(book.L[0], goes('bé', 'tàu')); free();
    await m.ride('taunhatky', { say: N.ve, at: { x: B.x - 1, z: B.z + 11 } }); const a3 = deep(A), kx = A.x + 3, kz = A.z - 4, all = [guest(LOOK['Thỏ'], kx - 9.4, 0, kz), guest(LOOK['Mèo'], kx - 6.6, 0, kz), guest(LOOK['Gấu'], kx + 3.6, 0, kz), guest(LOOK['Ếch'], kx + 6.4, 0, kz)];
    book.set([]); await ring(C.road(1) - 5, C.road(1), PI / 2); await ring(C.road(1), A.z - 12, 0); voi.g.position.set(kx - 1.5, .14, kz); Object.assign(voi, { x: kx - 1.5, z: kz, y0: .14 }); m.prop(p => p.at(0, 0, 0, 0, crab(1)), kx + 1.1, 0, kz + 1);
    await m.go({ x: A.x + 2, z: A.z + 10 }, { icon: '⚓', r: 5 }); m.unride(); (W.garage || []).filter(c => c.id === 'taunhatky').forEach(c => { c.g.visible = false; }); hold();
    // nhà mới của Cua là cái mũ, cả nhóm chào thuyền trưởng, biển rút
    const tau = m.prop(p => p.at(0, 0, 0, -.9, sub, 1.1), A.x - 7.4, .1, A.z + 2.2, { sr: 1.6 }); void tau; m.shot({ x: A.x + 1, z: A.z - 1, y: 2.6, yaw: 0, dist: 19, pitch: .3 }); C.pal.spot = { x: A.x + 4.4, z: A.z + 2.6 }; await m.walk(A.x + 1.4, A.z + 2.8); H.yaw = 0; all.forEach(v => { v.anim = 'cheer'; }); voi.anim = 'cheer';
    bubbles(A.x, A.z - 2, 16, 20); a2.forEach(x => x.remove()); await m.tween(1800, u => sea(1 - u)); a3.forEach(x => x.remove()); G.sfx('star'); await m.nap(500);
  }

  const lines = () => {
    const body = [...SUB.flatMap(w => VEH.map(v => goes(w, v))), few(2), few(3), CRAB, ...[2, 3].flatMap(n => ['đỏ', 'xanh'].map(c => put(n, c))), ...TALE.flatMap(d => d.t), ...BE.t, ...KET.t], ph = Object.keys(PH);
    return [...new Set([...Object.values(P), ...Object.values(T), ...Object.values(N), ...Object.values(M), ...TA.flatMap(t => [taQ(t), taA(t), t[4], ...[t[1], ...t[2]].map(v => v + '.')]), ...Object.values(HAY).flatMap(h => [h[0] + '.', h[1] + '.', `${h[0]} ${h[1]}.`, h[2]]), BE.a, KET.a, ...body, ...ph, ...TALE.flatMap(d => d.ride.map(r => r[3]).filter(Boolean)), ...POOL.map(tell), ...WHO, ...DO, ...PLACE, ...Object.values(HINT), ...[...body, ...ph, ...POOL.map(tell), ...TA.map(taA), ...Object.values(HAY).map(h => `${h[0]} ${h[1]}.`), 'Ai đang'].flatMap(s => words(s).map(clean))])];
  };
  C.mission({ id: 'g_docdoan', kid: 'bum', area: 'tv', skill: 'tv.dochieu', title: 'Nhật ký biển thần', icon: '🐙', giver: 'naqua', levels: 3, total: [5, 6, 6], thay: ['q_docdoan', 'q_tatranh'],
    story: h => [`${h} ơi, tàu ngầm cần người đọc chữ!`, N.vot], end: P.end, steps, lines });
})();

