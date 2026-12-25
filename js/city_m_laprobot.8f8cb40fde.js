// Nhiệm vụ "Ốc vàng biết bò": robot Tí mất ốc vàng ở tim. Bé làm kỹ sư lập trình, xếp mũi tên cho Tí đi tìm; ốc vít cứ tự bò đi, vì nó nằm trên lưng ốc sên
(function () {
  const C = G.CITY, W = C.W, P = C.player, N = G.NUM, K = '#2b2140', PI = Math.PI, GOLD = '#ffc21a', CREAM = '#fff3dc', STEEL = '#b9c6d6';
  const rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)], same = (a, b) => a[0] === b[0] && a[1] === b[1];
  // mũi tên chỉ theo màn hình, không xoay theo robot
  const D = {
    U: { v: [0, -1], r: 0, col: '#4aa8ff', t: 'Đi lên.', s: 'lên', yaw: PI, op: 'D' }, R: { v: [1, 0], r: 90, col: '#ff9a3d', t: 'Sang phải.', s: 'phải', yaw: PI / 2, op: 'L' },
    D: { v: [0, 1], r: 180, col: '#4fc46a', t: 'Đi xuống.', s: 'xuống', yaw: 0, op: 'U' }, L: { v: [-1, 0], r: 270, col: '#f277b6', t: 'Sang trái.', s: 'trái', yaw: -PI / 2, op: 'R' },
  }, KEYS = ['U', 'R', 'D', 'L'];
  const arrow = d => `<svg viewBox="0 0 100 100"><g transform="rotate(${D[d].r} 50 50)"><path d="M50 8L90 50H67V90H33V50H10Z" fill="${D[d].col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g></svg>`;

  const L = {
    in1: 'Robot Tí rơi mất ốc vàng ở tim. Kìa, ốc ở ngoài sân!',
    p1: 'Tí chỉ hiểu mũi tên. Con xếp mũi tên đưa Tí tới ốc vàng nhé.', pad: 'Con bước vào mũi tên để thêm lệnh. Mỗi mũi tên là một bước.', more: 'Muốn thêm lần nữa, con chạm lại vào mũi tên nhé.', undo: 'Mũi tên vòng là để bỏ lệnh cuối.', rocks: 'Tí không trèo qua đá được. Con cho Tí đi vòng nhé.',
    run: 'Tí chạy theo lệnh của con đây!', slide: 'Ủa! Ốc vàng tự bò đi, chậm rì rì kìa!', slide2: 'Hụt rồi! Ốc vàng lại bò đi mất!',
    rock: 'Mình phải đi vòng qua tảng đá.', out: 'Tí chỉ được đi trong sân ô vuông thôi.', short: 'Hết lệnh rồi mà Tí chưa tới nơi.', from: 'Từ chỗ Tí dừng, lệnh tiếp theo là:', past: 'Tí tới nơi rồi mà còn đi tiếp.', less: 'Con bỏ bớt lệnh thừa nhé.', none: 'Con chưa đặt lệnh nào cả.', leaf: 'Tí chưa nhặt lá rau.', leaf2: 'Con cho Tí đi qua lá rau trước nhé.', keep: 'Lệnh nào đúng mình giữ lại rồi. Con làm tiếp nhé.', solve: 'Con xem mình xếp từng lệnh nhé.',
    f0: 'Tí đuổi theo mệt quá, sắp hết pin rồi.', f1: 'Tí sẽ đi theo các lệnh này. Con nghe nhé.', f2: 'Con bước vào ô Tí sẽ dừng lại để đặt pin nhé.', fc: 'Con đặt pin ở chỗ:', fx: 'Tí không dừng ở đó đâu con.', f1st: 'Mình đi thử lệnh đầu tiên nhé.', fnext: 'Từ đây, con nhẩm tiếp từng lệnh nhé.', fnone: 'Con chưa đặt pin vào ô nào cả.', floop: 'Làm xong lượt đầu, Tí mới tới đây thôi.', floop2: 'Tí còn làm lại các lệnh một lần nữa.', fall: 'Con xem Tí đi hết các lệnh nhé.', fstop: 'Tí dừng ở chỗ:', fok: 'Pin đây rồi! Tí khoẻ lại rồi!',
    c0: 'Kìa, có vệt lấp lánh dẫn ra phố!', c1: 'Ốc vàng đi từ xưởng. Mỗi mũi tên là một khu phố.', c3: 'Con nhìn bản đồ, rồi đi tới nơi ốc dừng nhé.',
    r1: 'Ốc vàng bò từ một nơi về tới xưởng, theo các lệnh này.', r2: 'Ốc bắt đầu từ khu nào? Con tìm tới đó nhé.', r3: 'Con lần ngược lại, từ lệnh cuối cùng nhé.', here: 'Chỗ con vừa tới là:', no: 'Ốc không dừng ở đây.', rno: 'Ốc không bắt đầu từ đây.', first: 'Từ xưởng, lệnh đầu tiên là:', last: 'Lệnh cuối cùng là:', back: 'Mình đi ngược lại thì thành:', look: 'Con nhìn chấm đỏ trên bản đồ nhé.', reach: 'Vậy nơi cần tới là:', car: 'Đường hơi xa. Con lên xe nhé.', home: 'Mình mang lá rau về xưởng nhé.', park: 'Tới xưởng rồi. Mình đi bộ vào nhé.',
    k1: 'Có bạn bé xíu cõng cả cái nhà vừa bò qua đây!', k3: 'Bạn ấy thích ăn lá rau. Con cầm lá này về nhé.',
    pk0: 'Ốc vàng lại ló ra kìa!', pk1: 'Có ba chương trình. Chỉ một cái đưa Tí tới ốc vàng.', pk2: 'Con nhẩm từng lệnh, rồi chọn nhé.', pkx: 'Mình chạy thử chương trình con chọn nhé.', cmp: 'Con so chỗ Tí dừng với chỗ ốc vàng nhé.', pk3: 'Con chọn chương trình khác nhé.',
    x0: 'Tí muốn mang lá rau tới cái đĩa.', x1: 'Ối, gió thổi một mũi tên quay sai hướng rồi!', x3: 'Con giẫm lên mũi tên sai để nó quay nhé.', x4: 'Con dò từng lệnh, từ lệnh đầu tiên nhé.', xok: 'Con sửa giỏi quá! Lá rau lên đĩa rồi. Ai sẽ ra ăn nhỉ?', x5: 'Mình quay mũi tên sai cho đúng hướng nhé.',
    l1: 'Tí sẽ lặp lại các lệnh đó để tới ốc vàng.', lw: 'Tí làm hết các lệnh, rồi quay lại làm từ đầu.', lout: 'Lặp như vậy thì Tí ra khỏi sân mất.', lrock: 'Lặp như vậy thì Tí đụng tảng đá.', lshort: 'Lặp như vậy Tí vẫn chưa tới nơi.', lpast: 'Lặp như vậy thì Tí đi quá mất rồi.', lsee: 'Con nhìn xem ốc vàng ở phía nào của Tí nhé.', lok: 'Ít lệnh thôi mà Tí đi được thật xa!',
    z0: 'Suỵt! Bụi cây đang rung rinh kìa!', z1: 'Con xếp lệnh đưa Tí tới bụi cây nhé.', z2: 'Tí phải nhặt lá rau trước, rồi mới tới bụi cây.',
    e1: 'A! Ốc vít nằm trên lưng ốc sên!', e2: 'Chú nhớ ra rồi! Hôm qua chú bảo Tí gắn ốc thật chắc.', e3: 'Con mang ốc vàng tới gắn vào tim Tí nhé!', e4: 'Thế là Tí gắn ốc vít lên lưng bạn ốc sên!', e5: 'Ra lệnh thì phải nói thật rõ, con nhỉ!', e6: 'Ốc vàng về tim rồi! Tí nhảy được rồi!',
    d1: 'Con chọn ba điệu cho Tí nhảy nhé.', d2: 'Cả nhà robot nhảy hai lần theo lệnh của con!',
  };
  const fine = i => `Đến hết lệnh số ${N[i]}, Tí vẫn đi đúng. Con dò tiếp nhé.`, nth = i => `Con xem lại lệnh số ${N[i]} nhé.`, hitR = i => `Lệnh số ${N[i]} làm Tí đụng tảng đá.`, hitO = i => `Lệnh số ${N[i]} làm Tí ra khỏi sân.`, times = n => `Làm ${N[n]} lần như thế.`, put = n => `Con chỉ đặt ${N[n]} lệnh thôi.`, few = n => `Con cần đặt đủ ${N[n]} lệnh.`;
  const MARK = { '🍄': 'Cây nấm.', '🌸': 'Bông hoa.', '🎈': 'Quả bóng bay.', '🌵': 'Cây xương rồng.', '🍎': 'Quả táo.' };

  // ---------- hình
  const screw = p => { p.cyl(0, .35, 0, .24, .75, STEEL, { seg: 10 }); for (let i = 0; i < 3; i++) p.ring(0, .5 + i * .2, 0, .25, .05, '#8d9bb0', { rx: PI / 2, seg: 12 }); p.cyl(0, 1.05, 0, .62, .38, GOLD, { seg: 6 }); p.cyl(0, 1.41, 0, .4, .06, '#fff0a8', { seg: 6, flat: 1 }); p.box(0, 1.46, 0, .6, .04, .13, '#b9770a'); };
  const snailBody = p => {
    p.ball(0, .28, .1, .34, '#ffd9a0', { seg: 10, sy: .8, sz: 3 }); p.ball(0, .62, .95, .36, '#ffd9a0', { seg: 10 });
    for (const s of [-1, 1]) { p.cyl(s * .17, .85, 1, .05, .55, '#ffd9a0', { seg: 6 }); p.ball(s * .17, 1.45, 1, .15, '#ffffff', { seg: 8 }); p.ball(s * .17, 1.46, 1.12, .08, K, { seg: 6 }); p.ball(s * .22, .56, 1.25, .08, '#ff9fb2', { seg: 6, sz: .5 }); } p.box(0, .5, 1.3, .18, .05, .04, '#a8434f');
    p.ball(0, .95, -.15, .8, '#b48cff', { seg: 14, sz: .95 }); for (const s of [-1, 1]) { p.ring(s * .62, .95, -.15, .42, .08, '#7a4fd0', { ry: PI / 2, seg: 14 }); p.ring(s * .74, .95, -.15, .18, .08, '#7a4fd0', { ry: PI / 2, seg: 10 }); }
  };
  const snail = p => { snailBody(p); p.cyl(0, 1.7, -.15, .4, .28, GOLD, { seg: 6 }); p.cyl(0, 1.97, -.15, .26, .05, '#fff0a8', { seg: 6, flat: 1 }); p.box(0, 2.01, -.15, .4, .04, .1, '#b9770a'); };
  const bush = p => p.part(0, 0, 0, q => { q.ball(0, .7, 0, .95, '#5bbf50', { seg: 10 }); q.ball(.7, .5, .2, .65, '#6cc95a', { seg: 9 }); q.ball(-.7, .5, .15, .65, '#4aa84e', { seg: 9 }); for (const [x, y] of [[-.4, 1.2], [.45, 1.15], [.1, .7]]) q.ball(x, y, .8, .13, '#ff7aa2', { seg: 6 }); q.cyl(.05, 1.6, 0, .3, .2, GOLD, { seg: 6 }); }, (g, t) => { g.rotation.z = Math.sin(t * 13) * .07 * (Math.sin(t * 1.7) > 0 ? 1 : .1); });
  const leaf = p => { p.ball(0, .35, 0, .75, '#6fd14f', { seg: 10, sy: .28 }); p.box(0, .52, 0, .1, .06, 1.3, '#d9f7b8'); for (const s of [-1, 1]) p.ball(s * .5, .4, .25, .38, '#58bd3c', { seg: 8, sy: .35 }); };
  const plate = p => { p.cyl(0, 0, 0, .85, .12, '#ffffff', { seg: 18 }); p.cyl(0, .1, 0, .6, .05, '#8fd3ff', { seg: 18, flat: 1 }); };
  const rock = p => { p.ball(0, .5, 0, .85, '#8f8aa3', { seg: 7, sy: .85 }); p.ball(.45, .3, .35, .5, '#a5a0b8', { seg: 6 }); p.ball(-.5, .28, .3, .42, '#7d7892', { seg: 6 }); };
  const pin = p => { p.cyl(0, .1, 0, .42, 1.1, '#7ed957', { seg: 12 }); p.cyl(0, 1.2, 0, .18, .18, STEEL, { seg: 8 }); p.cyl(0, .1, 0, .44, .25, K, { seg: 12 }); p.box(0, .5, .42, .14, .5, .05, '#ffe14d'); p.box(0, .68, .42, .4, .14, .05, '#ffe14d'); };
  const ti = heart => p => {
    for (const s of [-1, 1]) { p.soft(s * .27, 0, .06, .36, .3, .56, K, { b: .1 }); p.cyl(s * .27, .25, 0, .11, .25, STEEL, { seg: 7 }); p.cyl(s * .62, .55, 0, .11, .55, STEEL, { seg: 7, rz: s * .25 }); p.ball(s * .64, .5, 0, .17, '#ff7a6b', { seg: 7 }); }
    p.soft(0, .45, 0, 1, .85, .72, '#ffffff', { b: .16 }); p.cyl(0, .88, .3, .27, .1, heart ? GOLD : '#4b4568', { rx: PI / 2, seg: heart ? 6 : 14, flat: 1 }); if (heart) p.box(0, .84, .42, .32, .08, .03, '#b9770a');
    p.soft(0, 1.3, 0, 1.25, .95, .95, '#5fc9f3', { b: .22 }); p.soft(0, 1.48, .42, .95, .55, .12, '#26335f', { b: .05 }); for (const s of [-1, 1]) { p.ball(s * .22, 1.8, .53, .12, '#aaff8a', { seg: 8 }); p.cyl(s * .62, 1.75, 0, .2, .12, '#ff7a6b', { rz: -s * PI / 2, seg: 10 }); } p.box(0, 1.58, .54, heart ? .4 : .22, .06, .03, '#aaff8a');
    p.cyl(0, 2.2, 0, .05, .35, STEEL, { seg: 6 }); p.ball(0, 2.62, 0, .15, heart ? GOLD : '#ff5d5d', { seg: 8 });
  };
  const toy = (c, c2) => p => { for (const s of [-1, 1]) { p.box(s * .22, 0, 0, .26, .28, .4, K); p.box(s * .54, .4, 0, .17, .5, .22, STEEL); p.ball(s * .17, 1.4, .33, .1, '#8df0ff', { seg: 6 }); } p.box(0, .25, 0, .88, .7, .62, c); p.box(0, .95, 0, .82, .62, .62, c2); p.ball(0, 1.75, 0, .13, '#ff7a6b', { seg: 6 }); };

  // ---------- luật đi trên sân ô vuông
  const at = (g, c) => c[0] >= 0 && c[1] >= 0 && c[0] < g.w && c[1] < g.h, isRock = (g, c) => g.rocks.some(r => same(r, c)), go = (c, d) => [c[0] + D[d].v[0], c[1] + D[d].v[1]];
  // chạy thử: trả { k: 'ok' | 'rock' | 'out' | 'short' | 'past' | 'leaf' | 'none', i: số lệnh đã chạy được, end }
  const sim = (g, prog) => {
    let c = g.start, got = !g.leaf, hit = -1; for (let i = 0; i < prog.length; i++) { const n = go(c, prog[i]); if (!at(g, n)) return { k: 'out', i, end: c }; if (isRock(g, n)) return { k: 'rock', i, end: c }; c = n; if (g.leaf && same(c, g.leaf)) got = true; if (g.goal && same(c, g.goal) && got && hit < 0) hit = i + 1; }
    const k = !prog.length ? 'none' : same(c, g.goal) ? (got ? 'ok' : 'leaf') : hit > 0 ? 'past' : 'short'; return { k, i: k === 'past' ? hit : prog.length, end: c, got };
  };
  const route = (g, a, b) => { const q = [[a, []]], seen = new Set([a + '']); while (q.length) { const [c, p] = q.shift(); if (same(c, b)) return p; for (const d of G.shuffle(KEYS)) { const n = go(c, d); if (at(g, n) && !isRock(g, n) && !seen.has(n + '')) { seen.add(n + ''); q.push([n, [...p, d]]); } } } return null; };
  const need = (g, s) => { const p = g.leaf && !s.got ? route(g, s.end, g.leaf) : route(g, s.end, g.goal); return p && p[0]; };
  const runs3 = p => p.some((d, i) => p[i + 1] === d && p[i + 2] === d), cells = (g, prog) => prog.reduce((l, d) => [...l, go(l[l.length - 1], d)], [g.start]);
  // đẻ đề: đường ngắn nhất dài đúng n lệnh, có rẽ, không đi thẳng quá hai bước; đá chặn một đường tắt
  const make = (w, h, n, rocks = 0) => {
    for (;;) {
      const g = { w, h, rocks: [], start: [rnd(w), rnd(h)] }, prog = Array.from({ length: n }, () => one(KEYS)); if (runs3(prog) || new Set(prog).size < 2) continue;
      const cs = cells(g, prog), end = cs[n]; if (cs.some(c => !at(g, c)) || new Set(cs.map(String)).size !== n + 1) continue; g.goal = end; if (!rocks && route(g, g.start, end).length !== n) continue;
      const free = []; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (!cs.some(c => same(c, [x, y]))) free.push([x, y]);
      const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1])), mid = free.filter(c => c[0] >= x0 && c[0] <= x1 && c[1] >= y0 && c[1] <= y1);
      if (rocks) { if (!mid.length) continue; g.rocks = [one(mid)]; while (g.rocks.length < rocks) { const r = one(free); if (!isRock(g, r)) g.rocks.push(r); } if (route(g, g.start, end).length !== n) continue; }
      g.sol = prog; return g;
    }
  };
  // hai chặng: nhặt lá rau rồi tới bụi cây; đi thẳng tới bụi cây thì sót lá
  const makeLeaf = (w, h) => { for (;;) { const g = { w, h, rocks: [], start: [rnd(w), rnd(h)], goal: [rnd(w), rnd(h)], leaf: [rnd(w), rnd(h)] }; g.rocks = [[rnd(w), rnd(h)]]; const all = [g.start, g.goal, g.leaf, g.rocks[0]]; if (new Set(all.map(String)).size < 4) continue; const a = route(g, g.start, g.leaf), b = a && route(g, g.leaf, g.goal); if (!b) continue; const p = [...a, ...b], d = route(g, g.start, g.goal); if (p.length < 5 || p.length > 6 || d.length >= p.length || runs3(p) || sim(g, p).k !== 'ok' || cells(g, a).some(c => same(c, g.goal))) continue; g.sol = p; return g; } };
  const rep = (u, n) => Array.from({ length: n }, () => u).flat();
  const makeLoop = (w, h, len, n) => { for (;;) { const g = { w, h, rocks: [], start: [rnd(w), rnd(h)] }, u = Array.from({ length: len }, () => one(KEYS)), p = rep(u, n); if (new Set(u).size < 2 || u.some((d, i) => u.includes(D[d].op))) continue; const cs = cells(g, p); if (cs.some(c => !at(g, c))) continue; g.goal = cs[p.length]; g.unit = u; g.n = n; g.sol = p; return g; } };

  // ---------- sân ô vuông và robot Tí. Toạ độ sân tính từ giữa sân chơi của xưởng
  const S = 2.5, Y = () => ({ x: C.blocks.robot.x, z: C.blocks.robot.z + 8 }), WHO = 'nrobot';
  const CSS = `.LR{display:flex;gap:8px;align-items:center;background:#fffaf0;border:6px solid ${K};border-radius:28px;padding:8px 14px;box-shadow:0 8px 0 ${K};min-height:72px;box-sizing:content-box}.LR i{width:68px;height:68px;box-sizing:border-box;padding:5px;border:4px solid ${K};border-radius:16px;background:#fff;display:block;flex:none}.LR i svg{width:100%;height:100%;display:block}.LR i.no{border:4px dashed #b9b0d0;background:none}.LR i.on{background:#ffe14d;transform:scale(1.14)}.LR i.bad{background:#ff9fb0}.LR b{font-size:46px;font-weight:900;color:${K};padding:0 8px;white-space:nowrap}
.LR-o{display:flex;gap:4px}.CT-lab .CT-c.item .LR-o svg{width:52px;height:52px}.CT-lab .CT-c.LR-t{padding:4px 12px;flex-direction:row;gap:6px}.CT-lab .CT-c.item.LR-t svg{width:74px;height:74px}.CT-lab .CT-c.LR-t small{font-size:36px}
.LR-m{position:absolute;right:16px;top:196px;z-index:43;background:#fffaf0;border:6px solid ${K};border-radius:28px;padding:10px;box-shadow:0 8px 0 ${K};transform-origin:100% 0;transition:transform .4s;pointer-events:none}.LR-m.big{transform:translate(0,-90px) scale(1.55)}.LR-m .g{display:grid;grid-template-columns:repeat(5,44px);gap:4px}.LR-m u{position:relative;width:44px;height:44px;border-radius:10px;background:#dff3c8;text-decoration:none;font-size:27px;line-height:44px;text-align:center}.LR-m u.x{background:#ffd23f;box-shadow:0 0 0 4px ${K}}.LR-m u.me{box-shadow:0 0 0 4px #ff5d7a}.LR-m u.r:after{content:"";position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-14px;border-radius:50%;background:#ff3b4e;border:4px solid #fff}
.LR-m .LR{border-width:0;box-shadow:none;padding:0;min-height:0;gap:5px;justify-content:center;margin-top:8px;background:none}.LR-m .LR i{width:46px;height:46px;border-width:3px;border-radius:12px}.LR-m .LR em{font-size:28px;font-style:normal}`;
  const css = () => { if (!document.getElementById('lr-css')) { const s = document.createElement('style'); s.id = 'lr-css'; s.textContent = CSS; document.head.appendChild(s); } };

  const yard = (m, g, o = {}) => {
    const c = Y(), zc = o.zc == null ? -3.1 : o.zc, pos = a => ({ x: c.x + (a[0] - (g.w - 1) / 2) * S, z: c.z + zc + (a[1] - (g.h - 1) / 2) * S }), all = [], add = (b, a, y = .12, q) => { const p = pos(a), r = m.prop(b, p.x, y, p.z, q); all.push(r); return r; };
    all.push(m.prop(p => { p.soft(0, 0, 0, g.w * S + .5, .1, g.h * S + .5, '#5d5596', { b: .04 }); for (let x = 0; x < g.w; x++) for (let y = 0; y < g.h; y++) p.box((x - (g.w - 1) / 2) * S, .04, (y - (g.h - 1) / 2) * S, S - .16, .1, S - .16, (x + y) % 2 ? '#d6cffa' : '#f3f0ff', { flat: 1 }); }, c.x, 0, c.z + zc, { shadow: false }));
    g.rocks.forEach(r => add(rock, r)); const start = pos(g.start); add(p => p.disc(0, 0, .95, '#ffe680', .06), g.start, .12, { shadow: false });
    const Y0 = { c, g, pos, add, all, bot: add(ti(false), g.start), goal: o.goal && add(o.goal, g.goal, .12, o.gs ? { s: o.gs } : {}), leaf: g.leaf && add(leaf, g.leaf) };
    const lab = m.label('<div class="LR"></div>', { x: c.x, y: 1.5, z: c.z - 9.4 }, { far: 200, ref: 25, max: 1, min: .5 }); Y0.lab = lab; if (o.strip === false) lab.hide = true;
    Y0.show = (prog, n = 0, tail = '') => { lab.el.firstChild.innerHTML = prog.map(d => `<i>${arrow(d)}</i>`).join('') + '<i class="no"></i>'.repeat(Math.max(0, n - prog.length)) + (tail ? `<b>${tail}</b>` : ''); };
    const lit = (i, cls) => [...lab.el.querySelectorAll('i')].forEach((e, k) => { e.className = e.className.includes('no') ? 'no' : k === i ? cls || 'on' : ''; }); Y0.lit = lit;
    const face = d => { Y0.bot.g.rotation.y = D[d].yaw; };
    // cho Tí chạy: o.len độ dài một vòng lặp (để sáng đúng ô), o.say đọc từng lệnh
    Y0.run = async (prog, q = {}) => {
      let a = q.from || g.start; for (let i = 0; i < prog.length; i++) {
        const d = prog[i], n = go(a, d), b = pos(n), h = pos(a); lit(q.len ? i % q.len : i + (q.k || 0)); face(d); if (q.say) await m.say(D[d].t); G.sfx('pop');
        if (!at(g, n) || isRock(g, n)) { const u = isRock(g, n) ? .35 : .5; await Y0.bot.move(h.x + (b.x - h.x) * u, .12, h.z + (b.z - h.z) * u, 260); lit(q.len ? i % q.len : i, 'bad'); G.sfx('wrong'); await Y0.bot.move(h.x, .12, h.z, 300, .5); await m.nap(300); return a; }
        await Y0.bot.move(b.x, .12, b.z, 420, .35); a = n; if (Y0.leaf && !Y0.got && same(n, g.leaf)) { Y0.got = true; G.sfx('star'); Y0.leaf.g.visible = false; } await m.nap(120);
      } lit(-1); return a;
    };
    Y0.reset = () => { const b = Y0.bot; b.g.position.set(start.x, b.y0, start.z); b.x = start.x; b.z = start.z; b.g.rotation.y = 0; Y0.got = false; if (Y0.leaf) Y0.leaf.g.visible = true; lit(-1); };
    Y0.kill = () => { all.forEach(r => r.remove()); lab.remove(); }; return Y0;
  };
  const SHOT = { x: 0, z: -1.8, y: 1.2, dist: 23.5, pitch: .86 };
  // lời giảng theo đúng chỗ robot bị kẹt
  const teach = (g, s) => s.k === 'none' ? [L.none] : s.k === 'rock' ? [hitR(s.i + 1), L.rock] : s.k === 'out' ? [hitO(s.i + 1), L.out] : s.k === 'past' ? [L.past, L.less] : s.k === 'leaf' ? [L.leaf, L.leaf2] : [L.short, L.from, D[need(g, s)].t];

  // Bước vào ô thì ô mới tính: chạy ngang qua để tới ô khác thì bỏ qua và đi tiếp. Đang đứng trong ô mà chạm lại ô đó thì nhảy một cái và tính thêm một lần
  const feet = m => {
    let goal = null; const pads = [], inn = s => Math.hypot(P.x - s.x, P.z - s.z) < s.r * .82, to = (g, s) => !!g && Math.hypot(g.x - s.x, g.z - s.z) < 1;
    const k = () => { goal = P.path && !P.path.force ? P.path.pts[P.path.pts.length - 1] : null; if (!P.frozen) for (const s of pads) if (s.armed && inn(s) && to(goal, s)) s.armed = false; for (const h of W.taps || []) if (!h.own) { h.own = true; const s = pads.find(s => s.x === h.x && s.z === h.z), f = h.fn; if (s) h.fn = () => { if (inn(s) && s.armed) { C.jump(); s.armed = false; } else f(); }; } }; W.ticks.add(k); m.clean(() => W.ticks.delete(k));
    return { off: () => W.ticks.delete(k), add: s => { pads.push(s); const f = s.fn; s.fn = async () => { const g = goal; if (g && !to(g, s)) { C.walkTo(g.x, g.z); return; } const t = C.now; while (inn(s) && P.v > 2 && C.now - t < .6) await m.nap(30); if (inn(s)) f(s); }; return s; } };
  };

  // ---------- 1. XẾP LỆNH: bước vào mũi tên để viết chương trình, ✔ là chạy
  let taught = false, tip = false;
  const program = async (m, g, o) => {
    const y = yard(m, g, o), ft = feet(m), max = Math.min(8, g.sol.length + 2); let prog = [], kept = false; const draw = () => y.show(prog, Math.max(g.sol.length, prog.length)); draw(); y.lab.el.firstChild.style.minWidth = '90px';
    const uses = [...new Set(g.sol)], dirs = o.few ? KEYS.filter(d => uses.includes(d) || d === one2(uses)) : KEYS;
    await m.make({
      at: 'robot', skill: 'rb.lenh', key: `lenh-${o.id}-${g.sol.length}-${g.rocks.length}`, label: `Xếp ${g.sol.length} lệnh mũi tên${g.rocks.length ? ', có đá chặn' : ''}${g.leaf ? ', hai chặng' : ''}`, shot: SHOT,
      build(api) { C.pal.spot = { x: Y().x - 9.2, z: Y().z - .8 };
        const xs = dirs.length > 3 ? [-10, -6.8, -3.6, 3.6] : [-6.8, -3.6, 3.6];
        dirs.forEach((d, i) => ft.add(api.pad(xs[i], 4.8, arrow(d), () => { if (prog.length >= max) { G.sfx('wrong'); return; } prog.push(d); draw(); m.say(tip ? D[d].t : [D[d].t, L.more]).catch(() => {}); tip = true; }, { y: .4 })));
        ft.add(api.pad(6.8, 4.8, '↩️', () => { prog.pop(); draw(); }, { color: '#ffb98a', y: .4 }));
      }, okAt: [10.2, 4.8],
      check: () => { const s = sim(g, prog); return s.k === 'ok' || s; },
      reset: () => { const s = sim(g, prog), good = s.k === 'leaf' ? [] : prog.slice(0, s.i), e = sim(g, good), len = (a, b) => route(g, a, b).length, left = g.leaf && !e.got ? len(e.end, g.leaf) + len(g.leaf, g.goal) : len(e.end, g.goal); y.reset(); prog = good.length + left <= max ? good : []; kept = !!prog.length; draw(); },
      get reask() { return kept ? L.keep : C.T0.again; },
      wrong: () => { prog = g.sol.slice(0, -1); draw(); },
      solve: async fast => { prog = []; draw(); if (!fast) await m.say(L.solve); for (const d of g.sol) { prog.push(d); draw(); if (!fast) await m.say(D[d].t); } },
      ask: async again => { await m.say([...(again ? [] : o.intro || []), ...o.ask]); if (again) await m.say([L.pad, L.more, L.undo]); else if (!taught) await m.say(L.pad); taught = true; },
      explain: async s => { await y.run(prog); await m.say(teach(g, s)); },
      after: async () => { y.reset(); if (o.id === 'oc') await m.say(L.run); await y.run(prog); await o.done(y); },
    }); ft.off(); y.kill();
  };
  const one2 = uses => KEYS.find(d => !uses.includes(d) && !(uses.length === 2 && d === 'U')) || 'U';

  // ---------- 2. ĐOÁN: chương trình có sẵn, bé mang pin tới ô robot sẽ dừng
  const predict = async (m, g, lv) => {
    const y = yard(m, g, {}), ft = feet(m), u = g.unit || g.sol, n = g.n || 1, end = g.goal, icons = G.shuffle(Object.keys(MARK)), cand = [end], ok = c => at(g, c) && !same(c, g.start) && !cand.some(x => same(x, c));
    const flip = i => cells(g, g.sol.map((d, k) => (k === i ? D[d].op : d))).pop(), all = cells(g, g.sol), tricky = [...(n > 1 ? [all[u.length]] : []), all[all.length - 2], flip(g.sol.length - 1), flip(0)]; for (let x = 0; x < g.w; x++) for (let z = 0; z < g.h; z++) tricky.push([x, z]);
    const base = tricky.slice(0, -g.w * g.h), rest = G.shuffle(tricky.slice(-g.w * g.h)), want = lv === 1 ? 3 : 4; for (const c of [...base, ...rest]) if (cand.length < want && ok(c)) cand.push(c);
    let pick = -1, bat = null; const pads = [], tail = n > 1 ? `×${n}` : ''; y.show(u, 0, tail);
    const place = i => { pick = i; const p = y.pos(cand[i]); bat.move(p.x, .2, p.z, 450, 2.4).catch(() => {}); pads.forEach((s, k) => s.cls('ok', k === i)); };
    const read = async () => { for (let i = 0; i < u.length; i++) { y.lit(i); await m.say(D[u[i]].t); } y.lit(-1); if (n > 1) await m.say(times(n)); };
    await m.make({
      at: 'robot', skill: n > 1 ? 'rb.lap' : 'rb.lenh', key: `doan-${u.join('')}x${n}`, label: `Đoán chỗ dừng sau ${u.length} lệnh${n > 1 ? ` lặp ${n} lần` : ''}`, shot: SHOT, okAt: [10, 4.8],
      build(api) { C.pal.spot = { x: Y().x - 9.2, z: Y().z - .8 }; bat = api.prop(pin, -8.6, 0, 3.6); cand.forEach((c, i) => { const p = y.pos(c); y.add(q => { q.disc(0, 0, 1.08, ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c'][i], .07); q.sign(0, .09, 1, icons[i], { w: 2, h: 2, bg: 'none', board: false, rx: -PI / 2 }); }, c, .12, { shadow: false }); pads.push(ft.add(api.pad(p.x - y.c.x, p.z - y.c.z, '', () => { place(i); m.say(MARK[icons[i]]).catch(() => {}); }, { pad: false, r: 1.35 }))); }); },
      check: () => pick === 0 || { pick }, reset: () => { y.reset(); pick = -1; bat.move(y.c.x - 8.6, 0, y.c.z + 3.6, 400, 1).catch(() => {}); pads.forEach(s => s.cls('ok', false)); },
      wrong: () => place(1), solve: async fast => { if (!fast) { await m.say(L.fall); await y.run(g.sol, { len: u.length, say: true }); await m.say([L.fstop, MARK[icons[0]]]); } place(0); },
      ask: async again => { await m.say(again ? L.f1 : [L.f0, L.f1]); await read(); await m.say(L.f2); },
      explain: async r => {
        if (r.pick < 0) return m.say(L.fnone); await m.say([L.fc, MARK[icons[r.pick]], L.fx]);
        if (n > 1) { await y.run(u, { say: true }); await m.say([L.floop, L.floop2]); } else { await m.say(L.f1st); await y.run(g.sol.slice(0, 1), { say: true }); await m.say(L.fnext); }
      },
      after: async () => { y.reset(); await y.run(g.sol, { len: u.length }); bat.remove(); G.sfx('star'); Y1(y, m); await m.say(L.fok); },
    }); ft.off(); y.kill();
  };
  const Y1 = (y, m) => { const b = y.bot; m.tween(900, u => { b.g.position.y = b.y0 + Math.abs(Math.sin(u * PI * 3)) * .9; b.g.rotation.y = u * PI * 2; }).catch(() => {}); };

  // ---------- 3. CẢ THÀNH PHỐ LÀ BÀN CỜ: đi theo lệnh tới một khu thật (mức 3: lần ngược về nơi xuất phát)
  const byCell = c => Object.values(C.blocks).find(b => b.at[0] === c[0] && b.at[1] === c[1]), HOME = [4, 2], walkC = p => p.reduce((c, d) => c && byCell(go(c, d)) ? go(c, d) : null, HOME);
  const city = async (m, lv) => {
    const n = lv === 1 ? 2 : 3; let way, end, opts; for (;;) {
      way = Array.from({ length: n }, () => one(KEYS)); end = walkC(way); if (!end || runs3(way) || new Set(way).size < 2 || way.some(d => way.includes(D[d].op))) continue;
      const flips = way.map((_, i) => walkC(way.map((d, k) => (k === i ? D[d].op : d)))), near = [walkC(way.slice(0, -1)), ...flips, ...KEYS.map(d => (byCell(go(end, d)) ? go(end, d) : null))].filter(c => c && !same(c, end) && !same(c, HOME)); opts = [end]; near.forEach(c => { if (opts.length < 3 && !opts.some(x => same(x, c))) opts.push(c); }); if (opts.length === 3) break;
    }
    const back = lv === 3, shown = back ? way.slice().reverse().map(d => D[d].op) : way, to = byCell(end), who = Object.values(C.npcs).find(x => x.block === to.id), nm = b => b.name + '.';
    const el = G.el('div', 'LR-m', `<div class="g">${Array.from({ length: 25 }, (_, i) => `<u class="${i === 14 ? 'x' : ''}">${byCell([i % 5, Math.floor(i / 5)]).icon}</u>`).join('')}</div><div class="LR">${back ? '<em>❓</em>' : '<em>🤖</em>'}${shown.map(d => `<i>${arrow(d)}</i>`).join('')}${back ? '<em>🤖</em>' : ''}</div>`); C.el.appendChild(el); m.clean(() => el.remove());
    const us = [...el.querySelectorAll('u')], is = [...el.querySelectorAll('i')], red = c => us.forEach((e, i) => e.classList.toggle('r', !!c && i === c[1] * 5 + c[0])), lit = i => is.forEach((e, k) => e.classList.toggle('on', k === i));
    const k = () => { const i = Math.max(0, Math.min(4, Math.round(P.x / C.STEP) + 2)), j = Math.max(0, Math.min(4, Math.round(P.z / C.STEP) + 2)); us.forEach((e, q) => e.classList.toggle('me', q === j * 5 + i)); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k));
    { const b = C.blocks.robot; await m.ride('buggy', { say: [L.c0, L.car], at: { x: b.x, z: b.z + 21 } }); }   // xe đợi sẵn ngoài đường, khỏi phải len qua cột đèn trong sân
    const read = async () => { for (let i = 0; i < n; i++) { lit(i); await m.say(D[shown[i]].t); } lit(-1); };
    await m.choose({
      skill: back ? 'rb.loi' : 'rb.lenh', key: `khu-${back ? 'nguoc-' : ''}${shown.join('')}`, label: `${back ? 'Lần ngược lệnh' : 'Đi theo lệnh'} ${shown.map(d => D[d].s).join(', ')}: tới ${to.name}`,
      options: opts.map((c, i) => ({ ok: i === 0, at: byCell(c).id, b: byCell(c), html: byCell(c).icon })),
      ask: async () => { el.classList.add('big'); try { await m.say(back ? L.r1 : L.c1); await read(); await m.say(back ? [L.r2, L.r3] : L.c3); } finally { el.classList.remove('big'); } },
      explain: async o => { await m.say([L.here, nm(o.b), back ? L.rno : L.no]); el.classList.add('big'); try { if (back) { lit(n - 1); await m.say([L.last, D[shown[n - 1]].t, L.back, D[way[0]].t]); } else { lit(0); await m.say([L.first, D[way[0]].t]); } red(go(HOME, way[0])); await m.say(L.look); } finally { lit(-1); el.classList.remove('big'); } },
      brief: async () => { el.classList.add('big'); try { let c = HOME; for (let i = 0; i < n; i++) { lit(back ? n - 1 - i : i); await m.say(D[way[i]].t); c = go(c, way[i]); red(c); } await m.say([L.reach, nm(to)]); } finally { lit(-1); el.classList.remove('big'); } }, reask: L.fnext2,
      after: async () => { red(end); const f = m.prop(leaf, P.x + 1.5, 0, P.z + 1, { s: 1.3 }); await m.say([L.k1, L.k3], who && who.id); await f.move(P.x, 2.4, P.z, 500, 1); f.remove(); },
    });
    el.remove(); W.ticks.delete(k); m.carry({ build: leaf });
    if (P.car) { const b = C.blocks.robot; await m.go({ x: b.x, z: b.z + 20.5 }, { say: L.home, icon: '🤖' }); m.unride(); await m.go('robot', { say: L.park, icon: '🤖' }); } else await m.go('robot', { say: L.home, icon: '🤖' });
    m.carry(null);
  };
  L.fnext2 = 'Con xem lại bản đồ, rồi đi tiếp nhé.';

  // ---------- 4. CHỌN CHƯƠNG TRÌNH đúng trong ba chương trình
  const pick3 = async m => {
    const g = make(5, 3, 4, 1), y = yard(m, g, { goal: screw, zc: -5, strip: false }), list = [g.sol], n = 4; for (let t = 0; list.length < 3 && t < 5000; t++) { const p = g.sol.slice(), i = rnd(n); p[i] = one(KEYS); if (t > 80) p[rnd(n)] = one(KEYS); if (!list.some(q => q.join() === p.join()) && sim(g, p).k !== 'ok' && !runs3(p)) list.push(p); }
    const a = Y();
    await m.choose({
      at: { x: a.x, z: a.z + 4.2 }, shot: { x: a.x, z: a.z - .3, y: 1.2, dist: 24.5, pitch: .86 }, gap: 7, skill: 'rb.lenh', key: 'chon-' + g.sol.join(''), label: 'Chọn chương trình đúng trong ba chương trình', reask: L.pk3,
      options: list.map((p, i) => ({ ok: i === 0, p, y: .2, html: `<div class="LR-o">${p.map(arrow).join('')}</div>`, cls: 'item' })), ask: again => m.say(again ? [L.pk1, L.pk2] : [L.pk0, L.pk1, L.pk2]),
      explain: async o => { await m.say(L.pkx); await y.run(o.p); const s = sim(g, o.p); await m.say(s.k === 'short' ? [L.short, L.cmp] : teach(g, s)[0]); y.reset(); },
      after: async o => { await y.run(o.p); await flee(m, y, L.slide2); },
    }); y.kill();
  };

  // ---------- 5. SỬA LỖI: chương trình có một mũi tên quay sai, giẫm lên để quay
  const debug = async (m, lv) => {
    const n = [0, 3, 4, 5][lv], turn = lv === 1 ? [1] : [1, 2]; let g, bad, bug; for (;;) { g = make(5, lv === 1 ? 3 : 4, n, lv === 3 ? 1 : 0); bug = lv === 3 ? 1 + rnd(n - 1) : rnd(n); bad = g.sol.slice(); bad[bug] = KEYS[(KEYS.indexOf(bad[bug]) - one(turn) + 4) % 4]; if (sim(g, bad).k !== 'ok') break; }
    const y = yard(m, g, { goal: plate }), ft = feet(m), lf = y.add(leaf, g.start, 2.5, { s: .8, shadow: false }), tick = () => { const b = y.bot.g.position; lf.g.position.set(b.x, b.y + 2.5, b.z); }; W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
    let prog = bad.slice(); const S0 = [], off = () => Math.max(0, prog.findIndex((d, i) => d !== g.sol[i])), card = i => `<small>${i + 1}</small>${arrow(prog[i])}`, draw = () => { y.show(prog); S0.forEach((s, i) => { s.card.innerHTML = card(i); }); };
    await m.make({
      at: 'robot', skill: 'rb.loi', key: `sua-${n}-${bug + 1}`, label: `Sửa lệnh số ${bug + 1} trong ${n} lệnh`, shot: { ...SHOT, z: -.3, dist: 25 }, okAt: [10.2, 2.4],
      build(api) { C.pal.spot = { x: Y().x - 9.2, z: Y().z - .8 }; bad.forEach((_, i) => S0.push(ft.add(api.pad((i - (n - 1) / 2) * 3.3, 6, card(i), () => { prog[i] = KEYS[(KEYS.indexOf(prog[i]) + 1) % 4]; draw(); m.say(D[prog[i]].t).catch(() => {}); }, { pad: false, cls: 'item LR-t', r: 1.65, y: -1.3, build: p => { p.soft(0, 0, 0, 2.9, .16, 2.5, K, { b: .07 }); p.soft(0, .05, 0, 2.6, .18, 2.2, ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff'][i], { b: .07 }); } })))); draw(); },
      check: () => { const s = sim(g, prog); return s.k === 'ok' || s; }, reset: () => { y.reset(); prog = bad.slice(); draw(); }, wrong: () => {},
      solve: async fast => { if (!fast) await m.say([nth(bug + 1), L.x5]); while (prog[bug] !== g.sol[bug]) { prog[bug] = KEYS[(KEYS.indexOf(prog[bug]) + 1) % 4]; draw(); G.sfx('pop'); if (!fast) await m.say(D[prog[bug]].t); } },
      ask: async again => { if (!again) { await m.say([L.x0, L.x1]); await y.run(prog); await m.nap(400); y.reset(); } await m.say([L.x3, ...(lv > 1 ? [L.x4] : [])]); m._last = S0.find(s => Math.hypot(P.x - s.x, P.z - s.z) < s.r) || m._last; },   // về chỗ mà lỡ đứng trên mũi tên thì chưa tính
      explain: async s => { await y.run(prog); const t = teach(g, s); await m.say([...(s.k === 'short' ? [L.short] : s.k === 'past' ? [L.past] : t), lv < 3 || !off() ? nth(off() + 1) : fine(off())]); },
      after: async () => { y.reset(); await y.run(prog); W.ticks.delete(tick); lf.remove(); const p = y.pos(g.goal); y.goal.remove(); y.add(q => { plate(q); leaf(q); }, g.goal, .12); y.bot.move(p.x + 1.6, .12, p.z, 300).catch(() => {}); G.sfx('star'); await m.say(L.xok); },
    }); ft.off(); y.kill();
  };

  // ---------- 6. LỆNH LẶP: đặt hai, ba lệnh, Tí làm lại nhiều lần
  const loop = async m => {
    const [len, n] = one([[2, 3], [3, 2]]), g = makeLoop(5, 4, len, n), y = yard(m, g, { goal: screw }), ft = feet(m); let u = []; const draw = () => y.show(u, len, `×${n}`); draw();
    await m.make({
      at: 'robot', skill: 'rb.lap', key: `lap-${len}x${n}`, label: `Đặt ${len} lệnh, lặp ${n} lần`, shot: SHOT, okAt: [10.2, 4.8],
      build(api) { C.pal.spot = { x: Y().x - 9.2, z: Y().z - .8 }; KEYS.forEach((d, i) => ft.add(api.pad([-10, -6.8, -3.6, 3.6][i], 4.8, arrow(d), () => { if (u.length >= len) { G.sfx('wrong'); return; } u.push(d); draw(); m.say(D[d].t).catch(() => {}); }, { y: .4 }))); ft.add(api.pad(6.8, 4.8, '↩️', () => { u.pop(); draw(); }, { color: '#ffb98a', y: .4 })); },
      check: () => { if (u.length < len) return { k: u.length ? 'few' : 'none' }; const s = sim(g, rep(u, n)); return s.k === 'ok' || s; }, reset: () => { y.reset(); u = []; draw(); }, wrong: () => { u = Array(len).fill(g.unit[0]); draw(); },
      solve: async fast => { u = []; draw(); if (!fast) await m.say(L.solve); for (const d of g.unit) { u.push(d); draw(); if (!fast) await m.say(D[d].t); } if (!fast) await m.say(times(n)); },
      ask: again => m.say([...(again ? [] : [L.pk0]), put(len), L.l1, times(n)]),
      explain: async s => { if (s.k === 'none') return m.say(L.none); if (s.k === 'few') return m.say(few(len)); await y.run(rep(u, n), { len }); await m.say([{ out: L.lout, rock: L.lrock, short: L.lshort, past: L.lpast }[s.k], L.lw, L.lsee]); },
      after: async () => { y.reset(); await y.run(rep(u, n), { len }); await m.say(L.lok); await flee(m, y, L.slide2); },
    }); ft.off(); y.kill();
  };

  // ---------- cảnh dựng sẵn
  const flee = async (m, y, ...say) => { const s = y.goal, c = y.c; G.sfx('pop'); await s.move(s.x, .12, s.z, 260, 1.4); await Promise.all([s.move(c.x + (s.x < c.x ? -16 : 16), .12, s.z + 1, 3600), m.say(say)]); s.remove(); };
  const intro = async m => {
    const c = Y(); C.freeze(true); const t = m.prop(ti(false), c.x - 3, 0, c.z - 2, { s: 1.4 }), s = m.prop(screw, c.x + 3.4, 0, c.z - 3); m.shot({ x: c.x, z: c.z - 1.5, y: 1.8, yaw: 0, dist: 13, pitch: .3 });
    await m.tween(500, u => { t.g.rotation.z = Math.sin(u * PI * 2) * .15; }); await m.say(L.in1); await s.move(s.x, 0, s.z, 500, 1.2); t.remove(); s.remove(); m.shot(null); C.freeze(false);
  };
  const reveal = async m => {
    const c = Y(), z = c.z - 3; C.freeze(true); m.shot({ x: c.x, z, y: 1.7, yaw: 0, dist: 12, pitch: .28 }); let t = m.prop(ti(false), c.x - 3, 0, z, { s: 1.3, ry: .5 }); const b = m.prop(bush, c.x + 2.6, 0, z - 1.6, { s: 1.5 }); C.pal.spot = { x: c.x - 7.6, z: z - 1 }; await m.walk(c.x - 6, z + 1);
    let sn = m.prop(snail, c.x + 2.6, 0, z - .8, { s: 1.25, ry: -.35 }); G.sfx('pop'); await sn.move(c.x + 1.2, 0, z + 1.6, 1900); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(L.e1);
    const n = C.who(WHO), nx = n.x, nz = n.z; await m.npcTo(WHO, c.x + 5.6, z + 1.4, 9); await m.say([L.e2, L.e4], WHO); b.remove();
    const s = m.prop(screw, sn.x, 1.4, sn.z, { s: .8 }); sn.remove(); sn = m.prop(snailBody, c.x + 1.2, 0, z + 1.6, { s: 1.25, ry: -.35 }); await s.move(P.x, 2.6, P.z, 800, 1.5); s.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, screw, .8) }); while (P.frozen) C.freeze(false);
    await m.go({ x: t.x + .4, z: t.z + 2.4 }, { say: L.e3, icon: '🤖', r: 1.9 }); C.freeze(true); m.carry(null); const s2 = m.prop(screw, P.x, 2.4, P.z, { s: .8 }); await s2.move(t.x, 1, t.z + .8, 700, 1.2); s2.remove(); t.remove();   // bé tự tay gắn ốc
    t = m.prop(ti(true), c.x - 3, 0, z, { s: 1.3, ry: .2 }); G.sfx('star'); await m.tween(800, u => { t.g.rotation.y = .2 + u * PI * 2; }); await m.say([L.e6, L.e5], WHO); t.remove(); sn.remove(); m.npcTo(WHO, nx, nz, 7).catch(() => {}); m.shot(null); C.freeze(false);
  };
  const party = async m => {
    const st = await m.stage({ at: 'robot', shot: { z: Y().z - 2.6, y: 2.2, dist: 21, pitch: .5 } }, { n: 3 }), c = st.at, z = c.z - 6.2, one1 = (b, x, zz, s) => m.prop(b, c.x + x, 0, zz, { s }), t = one1(ti(true), 0, z, 1.5), sn = m.prop(snailBody, c.x, 4, z, { s: .7, shadow: false });
    const gang = [t, one1(toy('#b48cff', '#ffcb45'), -4, z + .6, 1.2), one1(toy('#ff7a6b', '#7fd0d6'), 4, z + .6, 1.2), one1(toy('#7ed957', '#ff9fc4'), -7.6, z + 1.2, 1.2), one1(toy('#ffcb45', '#5fc9f3'), 7.6, z + 1.2, 1.2)], ride = () => { const g = t.g; sn.g.position.set(g.position.x, g.position.y + 3.15, g.position.z); sn.g.rotation.y = g.rotation.y; }; W.ticks.add(ride); m.clean(() => W.ticks.delete(ride));
    const lab = m.label('<div class="LR"></div>', { x: c.x, y: 5.6, z }, { far: 200, ref: 24, max: 1, min: .5 }), got = [], draw = k => { lab.el.firstChild.innerHTML = [0, 1, 2].map(i => `<i class="${got[i] ? (i === k ? 'on' : '') : 'no'}" style="font-size:44px;line-height:52px;text-align:center;font-style:normal">${got[i] ? got[i].html : ''}</i>`).join('') + '<b>×2</b>'; }; draw();
    const MV = [{ html: '🌀', f: (g, u) => { g.g.rotation.y = u * PI * 2; } }, { html: '⬆️', f: (g, u) => { g.g.position.y = g.y0 + Math.abs(Math.sin(u * PI * 2)) * 1.5; } }, { html: '↔️', f: (g, u) => { g.g.position.x = g.x + Math.sin(u * PI * 2) * 1.1; g.g.rotation.z = Math.sin(u * PI * 2) * .22; } }];
    const sp = m.lay(3, c, {}), T = MV.map((v, i) => m.station({ ...v, cls: 'item', y: 1.5 }, sp[i].x, sp[i].z + 3.2, i + 1)), all = () => T; await Promise.all([st.back(), m.say(L.d1, WHO)]); T.forEach(s => { s.armed = Math.hypot(P.x - s.x, P.z - s.z) < s.r; }); while (P.frozen) C.freeze(false);
    while (got.length < 3) { const s = await m.step(all, { quick: true, bot: l => l.find(x => !x.armed) }); s.armed = true; got.push(s.o); draw(got.length - 1); G.sfx('star'); await m.tween(600, u => s.o.f(t, u)); }
    C.freeze(true); T.forEach(s => s.kill()); P.anim = 'cheer'; C.pal.anim = 'cheer'; const n = C.who(WHO); n.anim = 'cheer'; const talk = m.say(L.d2, WHO); talk.catch(() => {});
    for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { draw(i); G.sfx('pop'); await m.tween(950, u => gang.forEach(g => got[i].f(g, u))); } await talk; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); P.anim = 'idle'; C.pal.anim = null; n.anim = 'idle'; lab.remove(); m.unstage(); C.freeze(true);
    m.shot({ x: c.x, z: c.z - 3, y: 2.4, yaw: 0, dist: 19, pitch: .4 });
  };

  C.mission({
    id: 'laprobot', kid: 'bum', area: 'rb', skill: 'rb.lenh', title: 'Ốc vàng biết bò', icon: '🔩', giver: WHO, total: [5, 6, 6],
    story: h => [`${h} ơi! Robot Tí của chú không nhảy múa được nữa.`, 'Con làm kỹ sư lập trình, giúp Tí tìm ốc vàng nhé?'], end: 'Tí nhảy múa được rồi! Con là kỹ sư lập trình giỏi nhất phố!',
    steps: async (m, lv) => {
      css(); taught = tip = false; await intro(m); const gold = { id: 'oc', goal: screw, ask: lv === 1 ? [L.p1] : [L.p1, L.rocks], few: lv === 1, done: y => flee(m, y, L.slide) };
      await program(m, lv === 1 ? make(4, 3, 2) : lv === 2 ? make(5, 4, 4, 1) : make(5, 4, 5, 2), gold);
      await predict(m, lv === 1 ? make(5, 3, 3) : lv === 2 ? make(5, 4, 4) : makeLoop(5, 4, ...one([[2, 2], [3, 2]])), lv);
      await city(m, lv); if (lv === 2) await pick3(m); if (lv === 3) await loop(m); await debug(m, lv);
      await program(m, lv === 1 ? make(5, 3, 3) : lv === 2 ? make(5, 4, 4, 2) : makeLeaf(5, 4), { id: 'bui', goal: bush, intro: [L.z0], ask: lv === 3 ? [L.z1, L.z2] : [L.z1], few: lv === 1, done: async () => { G.sfx('star'); } });
      await reveal(m); await party(m);
    },
    lines: () => [...Object.values(L), ...KEYS.map(d => D[d].t), ...Object.values(MARK), ...Object.values(C.blocks).map(b => b.name + '.'), ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap(i => [hitR(i), hitO(i)]), ...[1, 2, 3, 4, 5].flatMap(i => [nth(i), fine(i)]), ...[2, 3].flatMap(n => [times(n), put(n), few(n)])],
  });
})();


// Nhiệm vụ "Xe Bíp bị nấc cụt": thợ máy tháo bớt ốc, tính số ốc còn lại, lắp lốp theo phép trừ, nổ máy, lái thử qua vòng, rồi tìm ra ai cù lét chiếc xe
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', MINT = '#54d0bd', SUN = '#ffcb45', CORAL = '#ff6f61', CREAM = '#fff3dc', TYRE = '#3b3a55', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), uniq = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- câu nói
  const S = {
    tru: (n, b) => `${cap(N[n])} bớt ${N[b]} còn ${N[n - b]}.`,
    vi: (n, b) => `Con biết vì ${N[n - b]} thêm ${N[b]} là ${N[n]}.`,
    them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`,
    banh: n => `Bánh xe cũ có ${N[n]} con ốc.`, thao: b => `Con tháo ra ${N[b]} con ốc nhé.`, conDung: a => `Con tháo bớt, cho còn đúng ${N[a]} con ốc.`, doXanh: (a, n) => `Bánh đỏ có ${N[a]} ốc, bánh xanh có ${N[n]} ốc.`,
    dangThao: r => (r ? `Con mới tháo ra ${N[r]} con ốc.` : 'Con chưa tháo con ốc nào.'), quaTay: r => `Con tháo ra tới ${N[r]} con ốc.`, dangCon: r => (r ? `Bánh xe đang còn ${N[r]} con ốc.` : 'Bánh xe hết sạch ốc rồi.'), xanhCon: r => (r ? `Bánh xanh đang còn ${N[r]} con ốc.` : 'Bánh xanh hết sạch ốc rồi.'), doCo: a => `Bánh đỏ có ${N[a]} con ốc.`,
    khay: n => `Bảng này có ${N[n]} con ốc.`, vang: b => `Hức! Văng mất ${N[b]} con ốc rồi!`, vangNua: b => `Hức! Lại văng thêm ${N[b]} con nữa!`, chon: v => `Con chọn ${N[v]}.`, dau: n => `Mà lúc đầu có ${N[n]} con ốc.`, botNua: b => `Con nhớ bớt thêm ${N[b]} con nữa nhé.`,
    duCon: (n, r) => `Bảng cần ${N[n]} con ốc, bây giờ chỉ còn ${N[r]}.`, du: n => `Bảng phải có đủ ${N[n]} con ốc.`, canNhat: k => `Mình cần nhặt lại ${N[k]} con.`,
    the: (n, b) => `Lốp này ghi ${N[n]} bớt ${N[b]}.`, may: v => `Máy này lắp lốp số ${N[v]}.`,
    dan: n => `Đàn vịt con có đủ ${N[n]} bạn.`, danVe: (n, h) => `Đàn vịt con có đủ ${N[n]} bạn, mới có ${N[h]} bạn về thôi.`, haiNhom: (a, b) => `${cap(N[a])} bạn đang chơi, ${N[b]} bạn đang ngủ.`, goi: r => (r ? `Con đã gọi ra ${N[r]} bạn.` : 'Con chưa gọi bạn nào ra cả.'), gom: (a, b) => `${cap(N[a])} và ${N[b]} gộp lại là ${N[a + b]}.`,
  };
  const T = {
    hic: 'Hức! Hức! Tớ nấc mãi không hết!',
    nhieuHon: 'Con tháo nhiều hơn một chút nhé.', itHon: 'Con tháo ít hơn một chút nhé.', bang: 'Con tháo bớt ốc bánh xanh, cho hai bánh bằng nhau.', bangOk: 'Hai bánh xe có số ốc bằng nhau rồi!',
    conMay: 'Vậy trên bảng còn mấy con ốc?', motLan: 'Con mới bớt một lần thôi.',
    nhat: 'Con nhặt lại đúng số ốc bị văng nhé.',
    lop2: 'Con tính thẻ, rồi mang lốp tới máy có số ấy.', lop3: 'Con tính thẻ, rồi so với năm nhé.', ba: 'Máy vàng ít hơn năm, máy xanh bằng năm, máy cam nhiều hơn năm.', lt: 'Máy vàng lắp lốp ít hơn năm.', eq: 'Máy xanh lắp lốp vừa bằng năm.', gt: 'Máy cam lắp lốp nhiều hơn năm.', vlt: 'Vậy là ít hơn năm.', veq: 'Vậy là vừa bằng năm.', vgt: 'Vậy là nhiều hơn năm.', du4: 'Bốn bánh xe chắc chắn rồi!',
    may2: 'Mình nổ máy nào! Con tính bốn thẻ này.', giam: 'Con đi từ thẻ còn nhiều nhất tới thẻ còn ít nhất.', tang: 'Con đi từ thẻ còn ít nhất tới thẻ còn nhiều nhất.', vanNhieu: 'Vẫn có thẻ còn nhiều hơn. Con tìm nhé.', vanIt: 'Vẫn có thẻ còn ít hơn. Con tìm nhé.', giam2: 'Bớt đi càng nhiều thì còn lại càng ít.', noMay: 'Máy nổ rồi! Bíp bíp!',
    lai: 'Con lên xe Bíp, lái qua các vòng vàng nhé!', long: 'Hức! Ơ, một chiếc lông vàng bay ra!', cap: 'Cạp cạp! Tiếng gì trong cốp xe thế nhỉ?', congvien: 'Cô Vịt đang gọi ở Công Viên. Mình tới xem nhé.',
    viec: 'Cạp cạp! Cô đang tìm đàn vịt con!', tron: 'Nghe kìa! Vịt con và vịt hàng xóm trốn trong xe Bíp!', coi: 'Con bấm còi, gọi ra đúng số vịt con còn thiếu nhé.', goiThem: 'Con gọi thêm nhé.', goiBot: 'Có bạn hàng xóm lẫn vào rồi. Con gọi ít hơn nhé.',
    cu1: 'Bọn tớ cù xe Bíp có một tí thôi mà!', het: 'Bíp bíp! Hết bị cù, tớ hết nấc rồi! Cám ơn con!', me: 'Cô cám ơn con! Cả đàn về đủ rồi!',
  };
  const story = h => [`${h} ơi, hôm nay con làm thợ máy với Thỏ nhé!`, 'Xe Bíp của Thỏ bị nấc cụt, ốc văng tứ tung.'], end = 'Con là thợ máy giỏi nhất phố! Thỏ cám ơn con!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, num = (x, y, s, t, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${c}">${t}</text>`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const hex = (x, y, r, c = '#ffd23f') => `<path d="M${range(0, 5).map(i => `${(x + r * Math.cos(i * PI / 3)).toFixed(1)} ${(y + r * Math.sin(i * PI / 3)).toFixed(1)}`).join('L')}Z" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * .36}" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>`;
  const minus = (n, b, px = 170) => svg(230, 84, px, num(115, 66, 66, `${n} − ${b}`));
  // hàng ốc có gạch chéo những con bị bớt
  const crossed = (n, b, px = 220) => svg(230, 124, px, range(0, n - 1).map(i => { const x = 115 + (i - (n - 1) / 2) * 37; return hex(x, 26, 16, i >= n - b ? '#e3dfe8' : '#ffd23f') + (i >= n - b ? `<path d="M${x - 17} 9L${x + 17} 43M${x + 17} 9L${x - 17} 43" stroke="#f0384f" stroke-width="6" stroke-linecap="round"/>` : ''); }).join('') + num(115, 112, 60, `${n} − ${b}`));
  const card = (v, pic) => svg(150, pic ? 126 : 92, 140, num(75, 72, 82, v) + (pic ? range(0, v - 1).map(i => hex(75 + (i - (v - 1) / 2) * 24, 106, 11)).join('') : ''));
  // so với 5: giá năm chỗ còn trống, vừa đầy, đầy và thừa
  const five = k => { const c = { lt: '#ffd23f', eq: '#6fd0f5', gt: '#ff9f43' }[k], f = k === 'lt' ? 3 : 5; let s = ''; for (let i = 0; i < 5; i++) s += i < f ? hex(30 + i * 35, 84, 15, c) : `<circle cx="${30 + i * 35}" cy="84" r="13" fill="none" stroke="#9a94ad" stroke-width="4" stroke-dasharray="6 5"/>`; if (k === 'gt') for (let i = 0; i < 3; i++) s += hex(65 + i * 35, 50, 15, c); return svg(200, 122, 180, `<path d="M8 62V108H192V62" fill="#fff" ${st}/>` + s); };

  // ---------- vật trong cảnh
  const nut = (p, s = 1, c = SUN) => { p.cyl(0, 0, -.1 * s, .36 * s, .22 * s, c, { rx: PI / 2, seg: 6, flat: 1 }); p.cyl(0, 0, .1 * s, .27 * s, .06 * s, '#ffe28a', { rx: PI / 2, seg: 14, flat: 1 }); p.cyl(0, 0, .13 * s, .14 * s, .06 * s, INK, { rx: PI / 2, seg: 10, flat: 1 }); };
  const bigWheel = c => p => {
    p.box(0, 0, 0, 3.4, .35, 1.6, SUN); for (const s of [-1, 1]) p.box(s * 1.2, .3, 0, .6, .5, 1.3, INK);
    p.at(0, 2.75, 0, 0, q => { q.ring(0, 0, 0, 2.02, .36, TYRE, { seg: 28 }); for (let i = 0; i < 18; i++) { const a = i * PI / 9; q.box(Math.cos(a) * 2.34, Math.sin(a) * 2.34, 0, .42, .2, .62, '#2c2b43', { rz: a - PI / 2, flat: 1 }); } q.cyl(0, 0, -.15, 1.86, .24, '#ffffff', { rx: PI / 2, seg: 28, flat: 1 }); q.cyl(0, 0, .06, 1.72, .08, c, { rx: PI / 2, seg: 28, flat: 1 }); q.cyl(0, 0, .12, .5, .1, CREAM, { rx: PI / 2, seg: 16, flat: 1 }); });
  };
  const crate = p => { p.box(0, 0, 0, 3.2, .2, 2, '#c98a4b'); for (const s of [-1, 1]) { p.box(s * 1.55, 0, 0, .14, .7, 2, '#b9774a'); p.box(0, 0, s * .97, 3.2, s < 0 ? .7 : .4, .14, '#b9774a'); } };
  // bảng treo ốc: mỗi hàng năm chỗ
  const RW = 1.02, rowsOf = n => Math.ceil(n / 5), peg = (i, n) => [((i % 5) - 2) * RW, 1.55 + (rowsOf(n) - 1 - Math.floor(i / 5)) * RW, .3];
  const board = (n, holes) => p => { const h = rowsOf(n) * RW + .5; for (const s of [-1, 1]) p.box(s * 2.4, 0, -.1, .3, 1.2, .3, '#8a5a34'); p.soft(0, .8, 0, 5.7, h, .3, '#3f7ad6', { b: .1 }); p.box(0, .95, .12, 5.3, h - .3, .08, '#cfe2ff', { flat: 1 }); if (holes) for (let i = 0; i < n; i++) { const [x, y] = peg(i, n); p.cyl(x, y, .2, .37, .05, '#8fb0e6', { rx: PI / 2, seg: 14, flat: 1 }); } };
  const curtain = n => p => { const h = rowsOf(n) * RW + .5; for (let i = 0; i < 8; i++) p.box(-2.45 + i * .7, .9, .62, .7, h - .12, .12, i % 2 ? '#ffffff' : CORAL, { flat: 1 }); p.box(0, .8 + h - .05, .6, 5.9, .2, .3, SUN); p.sign(0, .85 + h / 2 - .75, .75, '?', { w: 1.5, h: 1.5, bg: 'none', fg: INK, board: false }); };
  const magnet = p => { p.box(0, 0, -.1, .3, 1.1, .3, '#8a5a34'); p.soft(0, .8, 0, 3.5, 2.6, .3, '#e8503f', { b: .1 }); p.box(0, .95, .12, 3.1, 2.3, .08, '#ffd9d2', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 1.2, 3.35, 0, .6, .4, .32, '#dfe6ef'); };
  const magAt = i => [((i % 3) - 1) * RW, 2.6 - Math.floor(i / 3) * RW, .3];
  // xe Bíp, đầu hướng +z
  const bodyOf = (p, lit) => {
    p.soft(0, .45, 0, 2.3, .8, 4.3, MINT, { b: .3 }); p.soft(0, 1.05, 1.32, 2.1, .5, 1.5, '#7be3d2', { b: .2 }); p.box(0, .62, 0, 2.34, .16, 3.5, CREAM); p.box(0, 1.2, .55, 1.9, .7, .1, '#c9f0ff', { rx: -.3 });
    p.soft(0, 1, -.4, 1.9, .22, 1.8, '#7a4b2f', { b: .08 }); p.soft(0, 1.1, -1.75, 2.1, .65, .85, '#7be3d2', { b: .2 }); p.box(0, 1.55, -2.1, .8, .1, .1, INK);
    for (const s of [-1, 1]) { p.ball(s * .55, 1.42, 1.98, .4, lit ? '#fff6b8' : '#ffffff', { seg: 12 }); p.ball(s * .5, 1.42, 2.32, .17, INK, { seg: 9 }); p.ball(s * .5 + .06, 1.5, 2.47, .055, '#ffffff', { seg: 5 }); p.ball(s * .85, .98, 2.1, .16, '#ff9fb2', { seg: 7, sz: .4 }); p.box(s * .8, .8, -2.16, .4, .22, .08, '#ff4d5e'); p.ball(s * 1.1, 1.05, .8, .16, SUN, { seg: 7 }); }
    for (let i = -2; i <= 2; i++) p.box(i * .16, .8 + i * i * .028, 2.14, .18, .09, .08, INK, { flat: 1, rz: i * .26 }); p.box(0, .42, 2.15, 1.7, .16, .14, '#dfe6ef'); p.cyl(.6, .5, -2.05, .14, .5, '#8f9cb2', { rx: -PI / 2, seg: 8 });
  };
  const flagOf = p => { p.cyl(.9, 1.5, -1.9, .04, 1.9, '#8f9cb2', { seg: 5 }); [CORAL, SUN, '#7ed957', '#6cc4f5'].forEach((c, i) => p.box(.9, 3.2 - i * .16, -2.45, .06, .16, 1.1 - i * .12, c, { flat: 1 })); };
  C.car({ id: 'bip', name: 'Xe Bíp', icon: '🚗', speed: 17, seat: [-.45, .66, .05], seat2: [.45, .66, -.8], build(p, wheel) { bodyOf(p, true); flagOf(p); for (const s of [-1, 1]) for (const z of [1.35, -1.35]) wheel(s * 1.12, z, .54, SUN); } });
  const smallWheel = s => p => { p.cyl(.18, 0, 0, .54, .36, TYRE, { rz: PI / 2, seg: 16 }); p.cyl(s > 0 ? .22 : -.12, 0, 0, .3, .1, SUN, { rz: PI / 2, seg: 10 }); };
  const tyreFlat = p => { p.ring(0, .3, 0, .85, .32, TYRE, { rx: PI / 2, seg: 18 }); p.cyl(0, .15, 0, .58, .28, SUN, { seg: 14 }); };
  const duckling = (c = '#ffd84d') => p => {
    p.ball(0, .42, 0, .4, c, { seg: 10, sy: .85, sz: 1.15 }); p.ball(0, 1, .12, .33, c, { seg: 11 }); p.ball(0, .94, .46, .12, '#ff8a2b', { seg: 7, sy: .5, sx: 1.3 }); p.cone(0, 1.3, .1, .06, .2, '#ffb800', { seg: 5, rx: -.4 }); p.ball(0, .55, -.45, .13, c, { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .13, 1.07, .41, .055, INK, { seg: 6 }); p.ball(s * .37, .45, -.02, .17, '#ffc02e', { seg: 7, sx: .5, sz: 1.4 }); p.ball(s * .16, .05, .12, .13, '#ff8a2b', { seg: 6, sy: .4, sz: 1.4 }); }
  };
  const puff = p => { for (const [x, y, r] of [[0, 0, .5], [.45, .2, .36], [-.4, .25, .4], [.05, .5, .36]]) p.ball(x, y, 0, r, '#ffffff', { seg: 8 }); };
  const feather = p => { p.ball(0, 0, 0, .34, '#ffd23f', { seg: 8, sy: 2.2, sz: .3, rz: .5 }); p.cyl(.3, -.95, 0, .05, 1.2, '#ffffff', { rz: .5, seg: 5 }); };

  async function steps(m, lv) {
    const B = C.blocks.garage, gx = B.x, gz = B.z, L1 = lv === 1, L2 = lv === 2, L3 = lv === 3, quiet = p => { p.catch(() => {}); return p; }, clear = (...l) => l.flat(3).forEach(x => x && x.remove()), look = o => ({ yaw: 0, y: 2.4, dist: 21, pitch: .4, ...o });

    const YARD = { x: gx, z: gz + 11 };
    // ---------- xe Bíp: đứng cạnh sân, chưa có bánh
    const CX = gx - 6.4, CZ = gz - .2, TH = .5, wp = (lx, lz) => [CX + lx * Math.cos(TH) + lz * Math.sin(TH), CZ - lx * Math.sin(TH) + lz * Math.cos(TH)];
    let car = m.prop(p => bodyOf(p, false), CX, 0, CZ, { ry: TH, sr: 2.3 }); const blocks = m.prop(p => { for (const z of [-1.2, 1.2]) p.box(0, 0, z, 2, .5, .5, '#c98a4b'); }, CX, 0, CZ, { ry: TH, shadow: false });
    const hop = (g, y0, big = 1) => m.tween(460, u => { g.position.y = y0 + Math.sin(u * PI) * .8 * big; const k = Math.sin(u * PI) * .12 * big; g.scale.set(1 - k, 1 + k, 1 - k); });
    const hic = async (big = 1) => { G.sfx('pop'); const l = m.label(`<div class="CT-c item" style="font-size:${big > 1 ? 74 : 54}px;color:#e8503f;min-width:0">Hức!</div>`, { x: CX, y: 4.4, z: CZ }, { far: 300, ref: 20, max: 1 }), [px, pz] = wp(.6, -2.6), c = m.prop(puff, px, .7, pz, { shadow: false }); quiet(c.move(px - .8, 2.6, pz, 700)); await hop(car.g, .14, big); await m.nap(350); clear(l, c); };

    C.freeze(true); quiet(m.walk(gx - 1.5, gz + 5)); m.shot(look({ x: CX + 1.5, z: CZ + 1.5, y: 1.5, dist: 11, pitch: .3 })); await Promise.all([m.say(T.hic, 'xe'), hic().then(() => hic())]); m.shot(null); while (C.player.frozen) C.freeze(false);

    // 1. THÁO ỐC: bớt đi thật bằng tay
    {
      let n, b; if (L1) { n = pick([4, 5, 6]); b = pick([1, 2, 3]); } else if (L2) { n = pick([7, 8, 9, 10]); b = pick([2, 3, 4, 5]); } else { b = pick([3, 4, 5]); n = b + pick([5, 6, 7]); if (n > 12) n = 12; }
      const a = n - b, X = L3 ? gx + 4.4 : gx + 1.4, Z = gz + 1.6, RX = gx - 1.2, BX = gx + (L3 ? 9 : 6.4); let out = 0, lab;
      const at = (x, i, k) => { const an = PI / 2 - i * 2 * PI / k; return [x + Math.cos(an) * 1.18, 2.75 + Math.sin(an) * 1.18, Z + .3]; }, box = i => [BX + ((i % 4) - 1.5) * .74, .5 + Math.floor(i / 4) * .55, Z + .4 - Math.floor(i / 4) * .1];
      const keep = [m.prop(bigWheel(L3 ? '#6cc4f5' : MINT), X, 0, Z, { sr: 1.8 }), m.prop(crate, BX, 0, Z, { sr: 1.6 }), ...(L3 ? [m.prop(bigWheel('#ff8d7f'), RX, 0, Z, { sr: 1.8 }), ...range(0, a - 1).map(i => m.prop(p => nut(p, .84), ...at(RX, i, a), { shadow: false }))] : [])];
      const nuts = range(0, n - 1).map(i => m.prop(p => nut(p, .84), ...at(X, i, n), { shadow: false })), show = () => { lab.el.firstChild.innerHTML = `🔧 ${out}`; };
      const set = async (v, ms) => { const w = []; while (out < v) { const i = n - 1 - out; w.push(nuts[i].move(...box(out), ms, 1.6)); out++; } while (out > v) { out--; const i = n - 1 - out; w.push(nuts[i].move(...at(X, i, n), ms, 1.6)); } show(); await Promise.all(w); };
      await m.make({ key: `thao-${n}-${b}`, label: L2 ? `${n} − ? = ${a}` : L3 ? `${n} bớt mấy thì bằng ${a}` : `${n} − ${b}`, shot: { y: 2.2, z: -2.6, dist: 22, pitch: .46 }, okAt: [8.4, 3.4],
        build: api => { lab = m.label('<div class="CT-c item" style="min-width:90px"></div>', { x: BX, y: 2.6, z: Z }, { far: 300, ref: 20, max: 1 }); show(); api.pad(3.6, 1, '🔧', () => set(Math.min(n, out + 1), 420), { color: SUN, y: .8 }); api.pad(-3.6, 1, '↩️', () => set(Math.max(0, out - 1), 420), { color: '#ffb98a', y: .8 }); },
        check: () => out === b || { r: out }, reset: () => { quiet(set(0, 300)); }, wrong: () => { quiet(set(b === 1 ? 2 : b - 1, 100)); }, solve: async fast => { while (out < b) { await set(out + 1, fast ? 60 : 700); if (!fast) await m.nap(300); } },
        ask: L1 ? [S.banh(n), S.thao(b)] : L2 ? [S.banh(n), S.conDung(a)] : [S.doXanh(a, n), T.bang],
        explain: o => [...(L1 ? [o.r > b ? S.quaTay(o.r) : S.dangThao(o.r), S.thao(b)] : L2 ? [S.dangCon(n - o.r), S.conDung(a)] : [S.xanhCon(n - o.r), S.doCo(a)]), o.r < b ? T.nhieuHon : T.itHon],
        after: L3 ? [S.tru(n, b), T.bangOk] : [S.tru(n, b)] });
      clear(keep, nuts, lab);
    }

    // 2. CÒN MẤY: xe nấc làm ốc văng khỏi bảng (mức 2, 3 có rèm che nên phải tính)
    {
      let n, b, b2 = 0; if (L1) { n = pick([4, 5, 6]); b = pick([1, 2, 3].filter(k => n - k > 1)); } else if (L2) { n = pick([7, 8, 9, 10]); b = pick([2, 3, 4, 5]); } else { n = pick([12, 13, 14, 15]); b = n - 10; b2 = pick([2, 3, 4]); }
      const a = n - b - b2, UP = [0, 1.9, 1.5, 1.15][rowsOf(n)], X = gx + 1.4, Z = gz - .4, MX = gx + 7.2, up = f => p => { p.box(0, 0, -.1, 1.6, UP + .9, .3, '#8a5a34'); p.at(0, UP, 0, 0, f); }, bd = m.prop(up(board(n, L1)), X, 0, Z, { sr: 2.4 }), mg = m.prop(up(magnet), MX, 0, Z, { sr: 1.4 }), nuts = range(0, n - 1).map(i => { const [x, y, z] = peg(i, n); return m.prop(p => nut(p), X + x, y + UP, Z + z, { shadow: false }); }); let cur = null, gone = 0;
      const fly = k => Promise.all(range(0, k - 1).map(() => { const i = n - 1 - gone, [x, y, z] = magAt(gone++); return nuts[i].move(MX + x, y + UP, Z + z, 900, 2.4); })), vs = new Set([a]);
      for (const v of L3 ? [10, a + 1, a - 1] : L1 ? G.shuffle([a + 1, a - 1, b]) : [...G.shuffle([a + 1, a - 1]), b]) if (vs.size < 3 && v > 0 && v < n) vs.add(v); for (let v = a + 2; vs.size < 3; v++) vs.add(v);
      await m.choose({ key: `con-${n}-${b}${b2 ? '-' + b2 : ''}`, label: `${n} − ${b}${b2 ? ' − ' + b2 : ''}`, at: YARD, shot: look({ x: gx, z: gz + 7.6, dist: 23, pitch: .58 }), options: [...vs].map(v => ({ ok: v === a, v, y: 1.9, html: card(v, L1) })),
        ask: async again => { if (again) return m.say([S.khay(n), S.vang(b), ...(b2 ? [S.vangNua(b2)] : []), T.conMay]); await m.say(S.khay(n)); if (!L1) { cur = m.prop(curtain(n), X, 5, Z, { shadow: false }); await cur.move(X, UP, Z, 700); } await Promise.all([hic(), fly(b), m.say(S.vang(b))]); if (b2) await Promise.all([hic(), fly(b2), m.say(S.vangNua(b2))]); await m.say(T.conMay); },
        explain: o => (b2 ? (o.v === 10 ? [T.motLan, S.tru(n, b), S.botNua(b2)] : [S.chon(o.v), S.tru(n, b), S.botNua(b2)]) : [S.chon(o.v), S.them(o.v, b), S.dau(n)]), brief: () => (b2 ? [S.tru(n, b), S.tru(10, b2)] : [S.tru(n, b), S.vi(n, b)]),
        after: async () => { if (cur) { await cur.move(X, 6, Z, 800); cur.remove(); } await m.say(b2 ? [S.tru(n, b), S.tru(10, b2)] : [S.tru(n, b), S.vi(n, b)]); } });
      clear(bd, mg, nuts);
    }

    // 3. NHẶT LẠI: đủ n con, còn r con, thiếu mấy con
    {
      let n, k; if (L1) { n = pick([5, 6, 7]); k = pick([2, 3]); } else if (L2) { n = pick([8, 9, 10]); k = pick([2, 3, 4, 5]); } else { n = pick([11, 12, 13, 14]); k = pick([3, 4, 5, 6]); }
      const r = n - k, X = gx + 1.4, Z = gz - .4, bd = m.prop(board(n, L1), X, 0, Z, { sr: 2.4 }), at = i => { const [x, y, z] = peg(i, n); return [X + x, y, Z + z]; }, nuts = range(0, n - 1).map(i => m.prop(p => nut(p), ...at(i), { shadow: false }));
      const tag = m.label(`<div class="CT-c item">${svg(210, 76, 170, hex(38, 38, 28) + num(140, 64, 66, n))}</div>`, { x: X + 4.6, y: 2.4, z: Z }, { far: 300, ref: 20, max: 1 });
      C.freeze(true); m.shot(look({ x: gx - 1, z: gz + 1, dist: 16, pitch: .34 })); await Promise.all([hic(1.7), ...range(r, n - 1).map((i, j) => nuts[i].move(gx - 8 + j * 3.4, .2, gz + 9, 900, 4))]); nuts.splice(r).forEach(x => x.remove()); m.shot(null);
      await m.count({ key: `thieu-${n}-${r}`, label: `${n} − ${r}`, n: k, item: { icon: svg(40, 40, 34, hex(20, 20, 16)), build: p => p.at(0, .5, 0, 0, q => nut(q, 1.35)) }, ask: [S.duCon(n, r), T.nhat],
        explain: g => [S.them(r, g), S.du(n)], brief: () => [S.tru(n, r), S.canNhat(k)],
        after: async () => { const w = range(r, n - 1).map(i => { const t = m.prop(p => nut(p), C.player.x, 2.4, C.player.z, { shadow: false }); nuts.push(t); return t.move(...at(i), 800, 2); }); await Promise.all(w); await m.say([S.tru(n, r), S.vi(n, r)]); } });
      clear(bd, tag, nuts);
    }

    // 4. LẮP LỐP: tính thẻ trừ, mang lốp tới đúng máy; lốp bay vào xe
    {
      let bins, items, ask; const sub = (v, lo, hi) => range(Math.max(lo, v + 1), hi).map(n => [n, n - v]), it = ([n, b], bin) => ({ n, b, bin, build: tyreFlat, html: L1 ? crossed(n, b) : minus(n, b) });
      if (L3) { const P = { lt: [[8, 5], [9, 6], [10, 7], [10, 6], [11, 8], [12, 9]], eq: [[8, 3], [9, 4], [10, 5], [11, 6], [12, 7]], gt: [[9, 2], [10, 3], [11, 4], [12, 4], [13, 3], [14, 5]] }, two = pick(['lt', 'eq', 'gt']); bins = Object.keys(P).map(id => ({ id, html: five(id), color: { lt: '#ffd97a', eq: '#8fd3ff', gt: '#ffb98a' }[id] })); items = bins.flatMap(({ id }) => uniq(P[id], id === two ? 2 : 1).map(p => it(p, id))); ask = [T.lop3, T.ba]; }
      else { const v0 = L1 ? pick([1, 2, 3]) : pick([2, 3, 4, 5]), vals = L1 ? [v0, v0 + 1] : [v0, v0 + 1, v0 + 2], two = rnd(3); bins = vals.map(v => ({ id: 'n' + v, v, html: card(v, L1) })); items = vals.flatMap((v, i) => uniq(sub(v, L1 ? 3 : 6, L1 ? 6 : 10), L1 || i === two ? 2 : 1).map(p => it(p, 'n' + v))); ask = T.lop2; }
      let k = 0; const slot = [[1.12, 1.35], [-1.12, 1.35], [1.12, -1.35], [-1.12, -1.35]];
      await m.sort({ key: L3 ? 'lop-so-5' : 'lop-' + bins.map(b => b.v).join('-'), label: 'Lốp: ' + items.map(i => `${i.n}−${i.b}`).join(', '), at: YARD, gap: L1 ? 9 : 7.6, shot: look({ x: gx, z: gz + 8, dist: 23.5, pitch: .66 }), bins: bins.map(b => ({ ...b, y: 2.2 })), items, ask, show: i => S.the(i.n, i.b),
        explain: (i, s) => [L3 ? T[s.id] : S.may(s.v), S.tru(i.n, i.b), ...(L3 ? [T['v' + i.bin]] : [])], brief: i => [S.tru(i.n, i.b), S.vi(i.n, i.b)],
        placed: async i => { const [lx, lz] = slot[k++], [wx, wz] = wp(lx, lz), w = m.prop(smallWheel(lx), C.player.x, 2.6, C.player.z, { ry: TH, shadow: false }); await Promise.all([w.move(wx, .54, wz, 900, 2.5).then(() => { car.g.attach(w.g); G.sfx('correct'); }), m.say([S.tru(i.n, i.b), ...(L3 ? [T['v' + i.bin]] : [])])]); await hop(car.g, .14, .35); }, after: T.du4 });
      blocks.remove();
    }

    // 5. NỔ MÁY: xếp thứ tự theo số còn lại (mức 2: cùng số bị trừ; mức 3: số bị trừ khác nhau)
    if (!L1) {
      let its; if (L2) { const n = pick([6, 7, 8, 9, 10]); its = range(1, 4).map(b => [n, b]); } else { const t = pick([2, 3, 4, 5]); do its = range(0, 3).map(i => { const b = 2 + rnd(5); return [t + i + b, b]; }); while (new Set(its.map(x => x[0])).size < 3 || its.every((x, i) => !i || x[0] > its[i - 1][0])); }
      const lights = [p => p.ball(.55, 1.42, 1.98, .44, '#fff08a', { seg: 12 }), p => p.ball(-.55, 1.42, 1.98, .44, '#fff08a', { seg: 12 }), flagOf, p => { for (const s of [-1, 1]) p.ball(s * .6, 2.02, 1.2, .2, '#ff5d86', { seg: 7 }); }];
      await m.order({ key: L2 ? `nomay-${its[0][0]}` : 'nomay-' + its.map(x => x.join('.')).join('-'), label: 'Xếp theo số còn lại: ' + its.map(x => x.join('−')).join(', '), at: YARD, shot: look({ x: gx, z: gz + 7.6, dist: 23, pitch: .6 }), items: its.map(([n, b], pos) => ({ n, b, pos, y: 2.2, html: minus(n, b, 160) })), ask: [T.may2, L2 ? T.giam : T.tang],
        explain: o => [S.tru(o.n, o.b), L2 ? T.vanNhieu : T.vanIt], placed: async (o, k) => { const l = m.prop(lights[k], CX, 0, CZ, { ry: TH, shadow: false }); car.g.attach(l.g); G.sfx('star'); await Promise.all([hop(car.g, .14, .3), m.say(S.tru(o.n, o.b))]); }, after: L2 ? [T.giam2, T.noMay] : T.noMay });
    }

    // ---------- lái thử một vòng quanh gara, rồi tới công viên
    while (C.player.frozen) C.freeze(false); car.remove(); await m.ride('bip', { at: { x: gx - 5.5, z: gz + 3 }, say: T.lai });
    const E = C.road(3), W0 = C.road(2), pop = (b, h, s) => { const q = m.prop(b, C.player.x, 2.6, C.player.z, { shadow: false, s }); quiet(q.move(C.player.x + 2, h, C.player.z - 1, 1800).then(() => q.remove())); };
    await m.rings([{ x: E, z: gz + 6 }]); G.sfx('pop'); pop(puff, 6, 1.4); pop(feather, 7, 1.5); await m.say(T.long); await m.rings([{ x: gx, z: C.road(2) + (gz - C.mid(2)) }], { ry: PI / 2 }); G.sfx('pop'); pop(feather, 7, 1.5); await m.say(T.cap); await m.rings([{ x: W0, z: gz + 2 }]);
    const K = C.blocks.park, px = K.x, pz = K.z; await m.go({ x: px + 9, z: pz + 20.6 }, { say: T.congvien, icon: '🦆', r: 5.5 }); const bip = C.player.car; m.unride();

    // 6. GỌI VỊT CON: cả đàn bớt số đã về là số còn thiếu
    {
      let n, h1, h2 = 0; if (L1) { n = pick([5, 6]); h1 = n - pick([2, 3]); } else if (L2) { n = pick([8, 9, 10]); h1 = n - pick([3, 4, 5]); } else { n = pick([11, 12, 13]); const k0 = pick([3, 4, 5]), h = n - k0; h1 = 3 + rnd(h - 5); if (h1 === h - h1) h1++; h2 = h - h1; }
      const h = h1 + h2, k = n - h, KX = px + 6.6, KZ = pz + .6, mom = C.who('npark'), DZ = pz + 3.2; m.clean(() => { mom.x = mom.home.x; mom.z = mom.home.z; mom.yaw = mom.home.yaw; });
      C.freeze(true); if (bip) { bip.x = KX; bip.z = KZ; bip.yaw = -.45; bip.g.position.set(KX, .14, KZ); bip.g.rotation.y = -.45; } quiet(m.walk(px - 1, pz + 9.5)); quiet(m.npcTo('npark', px - 8.6, pz + 1.6, 6)); m.shot(look({ x: px - 1, z: pz + 3.5, dist: 19 }));
      const hx = i => px - 6 + i * 1.25 + (h2 && i >= h1 ? 1.1 : 0), HZ = pz + .4, home = range(0, h - 1).map(i => m.prop(duckling(), L1 ? px - 5 + i * 1.5 : hx(i) - (h > 7 ? .4 : 0), 0, HZ, { s: h2 && i >= h1 ? .9 : 1, ry: h2 && i >= h1 ? 1.2 : 0, sr: .5 })), nest = L1 ? range(0, n - 1).map(i => m.prop(p => { p.cyl(0, 0, 0, .66, .08, '#e2b566', { seg: 16 }); p.cyl(0, .03, 0, .5, .08, '#fff0c4', { seg: 16 }); }, px - 5 + i * 1.5, 0, HZ, { shadow: false })) : [];
      const zz = h2 ? [m.label('<div class="CT-c item" style="font-size:44px;min-width:0">💤</div>', { x: hx(h1) + (h2 - 1) * .62, y: 2.6, z: HZ }, { far: 300, ref: 20, max: .9 }), m.label('<div class="CT-c item" style="font-size:44px;min-width:0">⚽</div>', { x: hx(0) + (h1 - 1) * .62, y: 2.6, z: HZ }, { far: 300, ref: 20, max: .9 })] : [];
      await m.say(T.viec, 'npark'); G.sfx('pop'); await Promise.all([bip ? hop(bip.g, .14, 1) : null, m.say(T.tron)]);
      let got = 0, lab; const out = [], max = k + 3, to = i => (L1 && h + i < n ? [px - 5 + (h + i) * 1.5, .1, HZ] : [px - 5 + i * 1.35, 0, DZ]), show = () => { lab.el.firstChild.innerHTML = `📯 ${got}`; };
      const set = async (v, ms) => { const w = []; while (got < v) { const d = m.prop(duckling(), KX, 1.3, KZ, { sr: .5 }); out.push(d); w.push(d.move(...to(got), ms, 2.4)); got++; } while (got > v) { got--; const d = out.pop(); w.push(d.move(KX, 1.3, KZ, ms, 2.4).then(() => d.remove())); } show(); await Promise.all(w); };
      await m.make({ key: `vit-${n}-${h1}${h2 ? '-' + h2 : ''}`, label: `${n} − ${h1}${h2 ? ' − ' + h2 : ''}`, at: 'park', shot: { x: -.6, y: 2.2, z: -2.6, dist: 22, pitch: .46 }, okAt: [8.2, 3.4],
        build: api => { lab = m.label('<div class="CT-c item" style="min-width:90px"></div>', { x: KX, y: 3.9, z: KZ }, { far: 300, ref: 20, max: 1 }); show(); api.pad(3.6, 1, '📯', () => set(Math.min(max, got + 1), 480), { color: SUN, y: .8 }); api.pad(-3.6, 1, '↩️', () => set(Math.max(0, got - 1), 420), { color: '#ffb98a', y: .8 }); },
        check: () => got === k || { r: got }, reset: () => { quiet(set(0, 300)); }, wrong: () => { quiet(set(rnd(2) ? k + 1 : k - 1, 100)); }, solve: async fast => { while (got < k) { await set(got + 1, fast ? 60 : 700); if (!fast) await m.nap(300); } },
        ask: async again => { void again; await m.say(h2 ? [S.dan(n), S.haiNhom(h1, h2)] : S.danVe(n, h1), 'npark'); await m.say(T.coi); },
        explain: o => [...(h2 ? [S.gom(h1, h2)] : []), ...(o.r ? [S.them(h, o.r)] : [S.goi(0)]), S.dan(n), o.r < k ? T.goiThem : T.goiBot], brief: () => (h2 ? [S.tru(n, h1), S.tru(n - h1, h2)] : [S.tru(n, h1), S.vi(n, h1)]),
        after: h2 ? [S.tru(n, h1), S.tru(n - h1, h2)] : S.vi(n, h1) });
      clear(lab, zz);

      // ---------- vì sao xe nấc, và cả đàn đi xe
      C.freeze(true); quiet(m.walk(px + 1.4, pz + 6.4)); m.shot(look({ x: px - .5, z: pz + 2.6, y: 2, dist: 16.5, pitch: .3 })); const all = [...home, ...out], dance = () => all.map((d, i) => d.move(d.x, i >= h && !L1 ? 0 : .02, d.z, 500 + (i % 3) * 90, .8)); G.sfx('star'); await Promise.all([...dance(), m.say(T.cu1, 'vit')]);
      await Promise.all([bip ? hop(bip.g, .14, .5) : null, m.say(T.het, 'xe')]); mom.anim = 'cheer'; await Promise.all(dance());
      const pals = [m.prop(duckling('#ffffff'), KX, 0, KZ, { shadow: false }), m.prop(duckling('#ff9ec4'), KX, 0, KZ, { shadow: false }), m.prop(duckling('#8fd3ff'), KX, 0, KZ, { shadow: false })], sit = [[-.5, .1], [.5, .1], [0, -.8]];
      if (bip) pals.forEach((d, i) => { bip.g.add(d.g); d.g.position.set(sit[i][0], 1.15, sit[i][1]); d.g.rotation.y = 0; }); G.sfx('pop'); m.clean(() => pals.forEach(d => d.g.removeFromParent()));
      const col = [CORAL, SUN, '#7ed957', '#6cc4f5', '#b48cff', '#ff8fb0']; range(0, 11).forEach(i => { const x = px - 8 + i * 1.5, z = pz - 1.4 - (i % 3) * .5, t = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 6], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .02, 1, '#ffffff', { seg: 4 }); }, x, .8, z, { shadow: false }); quiet(t.move(x, 3.8 + (i % 4) * .8, z, 1400 + i * 90)); });
      quiet(m.play('cheer', 1500)); if (bip) { const x0 = bip.x, z0 = bip.z; quiet(m.tween(3200, u => { const a = u * 2 * PI; bip.g.position.set(x0 + Math.sin(a) * 1.3, .14 + Math.abs(Math.sin(a * 3)) * .25, z0 + (1 - Math.cos(a)) * .7); bip.g.rotation.y = -.45 + Math.sin(a) * .5; })); }
      G.sfx('win'); await m.say(T.me, 'npark'); await m.nap(1800);
    }
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = Object.values(T); for (const n of range(2, 15)) for (const b of range(1, n - 1)) if (n - b <= 13) o.push(S.tru(n, b), S.vi(n, b)); for (const a of range(1, 14)) for (const b of range(1, 12)) if (a + b <= 20) o.push(S.them(a, b));
    for (const n of range(4, 15)) o.push(S.banh(n), S.khay(n), S.dau(n), S.du(n), S.dan(n)); for (const n of range(0, 12)) o.push(S.dangThao(n), S.dangCon(n), S.xanhCon(n), S.goi(n)); for (const n of range(1, 12)) o.push(S.thao(n), S.quaTay(n), S.conDung(n), S.doCo(n), S.vang(n), S.vangNua(n), S.chon(n), S.botNua(n), S.canNhat(n), S.may(n)); for (const n of range(5, 14)) for (const k of n < 8 ? [2, 3] : n < 11 ? [2, 3, 4, 5] : [3, 4, 5, 6]) { o.push(S.duCon(n, n - k)); if (n < 11 && n !== 7) o.push(S.danVe(n, n - k)); }
    for (const a of range(3, 10)) for (const b of range(3, 5)) o.push(S.doXanh(a, a + b)); for (const n of range(3, 14)) for (const b of range(1, 9)) if (b < n) o.push(S.the(n, b)); for (const a of range(2, 9)) for (const b of range(1, 9)) if (a + b <= 12) o.push(S.haiNhom(a, b), S.gom(a, b));
    return [...new Set(o)];
  };

  C.mission({ id: 'laproto', kid: 'bum', area: 'toan', skill: 'toan.tru', title: 'Xe Bíp bị nấc cụt', icon: '🔧', giver: 'ngarage', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Đồ dùng chung của truyện "Lễ hội Ngàn Đèn" (lehoi1 tới lehoi4): bạn đom đóm Lập Lòe, đèn lồng, dây cờ, khách biết đi, đêm xuống, pháo hoa
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#e23d4f', BLUE = '#1f78d1', GOLD = '#ffd23f', COL = ['#ff6b6b', '#ffb52e', '#57bf62', '#4fb3e8', '#b48cff', '#ff8fc7'];
  const K = (C.LEHOI = { INK, RED, BLUE, GOLD, COL });
  K.cap = s => s[0].toUpperCase() + s.slice(1); K.rnd = n => Math.floor(Math.random() * n); K.pick = a => a[K.rnd(a.length)]; K.range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  K.soft = p => { p.catch(() => { }); };                                // chạy cảnh song song, thoát giữa chừng thì im lặng
  // vật tự phát sáng (không tối đi khi đêm xuống)
  let LM = null; K.lit = o => { LM = LM || new window.THREE.MeshBasicMaterial({ vertexColors: true }); o.g.traverse(k => { if (k.isMesh && k.material === C.mat()) k.material = LM; }); return o; };

  // ---------- mặt đồng hồ giờ đúng trên nhãn: kim ngắn đỏ, kim dài xanh (giống tháp đồng hồ ở trường)
  K.clock = (h, px = 132) => {
    const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`; let o = `<circle r="100" fill="#fffdf4" stroke="${INK}" stroke-width="9"/>`;
    for (let i = 1; i <= 12; i++) { const r = i * PI / 6; o += `<text x="${(Math.sin(r) * 76).toFixed(1)}" y="${(-Math.cos(r) * 76 + 10).toFixed(1)}" text-anchor="middle" font-size="28" font-weight="900" fill="${INK}">${i}</text>`; }
    return `<svg viewBox="-106 -106 212 212" style="width:${px}px;height:${px}px;display:block">${o}<path d="M-5 14V-44H-12L0 -63L12 -44H5V14Z" fill="${BLUE}" ${st}/><path transform="rotate(${h * 30})" d="M-8 10V-21H-17L0 -46L17 -21H8V10Z" fill="${RED}" ${st}/><circle r="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></svg>`;
  };

  // ---------- hình vẽ, gốc ở chân, mặt quay về nam
  // bạn đom đóm Lập Lòe: mũ len tím có hai râu, khăn cam, cánh trong, bụng sáng. on: bụng sáng rực. Cao khoảng 1.7
  K.firefly = (on = true) => p => {
    p.ball(0, .52, .06, .54, on ? '#fff27a' : '#c9b85a', { seg: 16, sy: .98, flat: on ? 1 : 0 }); for (const y of [.36, .6]) p.ring(0, y, .06, y < .5 ? .515 : .54, .035, on ? '#ffc02e' : '#a3913f', { rx: PI / 2, seg: 20 });
    if (on) for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9 + .35; p.box(Math.sin(a) * .74, .52 + Math.cos(a) * .74 - .11, -.1, .07, .24, .05, '#ffe36b', { rz: -a, flat: 1 }); }
    p.ball(0, .86, .04, .37, '#7a5236', { seg: 12, sy: .6 }); p.ring(0, .95, .14, .3, .1, '#ff8f3f', { rx: PI / 2, seg: 16 }); p.box(.24, .56, .56, .17, .38, .08, '#ff8f3f', { rz: .15, rx: -.1 });
    p.ball(0, 1.28, .16, .46, '#9a6a44', { seg: 16, sy: .95 }); p.ball(0, 1.46, .1, .48, '#8a63d2', { seg: 16, sy: .66 }); p.ring(0, 1.42, .11, .46, .07, '#c9b2ff', { rx: PI / 2, seg: 18 });
    for (const s of [-1, 1]) { p.ball(s * .17, 1.27, .55, .12, '#ffffff', { seg: 10, sz: .6 }); p.ball(s * .16, 1.26, .62, .07, INK, { seg: 8 }); p.ball(s * .14, 1.29, .68, .025, '#ffffff', { seg: 5 }); p.ball(s * .33, 1.13, .48, .08, '#ff9fb2', { seg: 7, sz: .4 });
      p.cyl(s * .16, 1.7, .1, .028, .36, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .31, 2.05, .1, .08, on ? '#fff27a' : '#c9b85a', { seg: 7, flat: 1 }); p.ball(s * .58, .98, -.16, .46, '#d8f1ff', { seg: 10, sy: .5, sz: .22, rz: s * .55 }); p.ball(s * .2, .07, .2, .13, '#5a3a26', { seg: 7, sy: .6, sz: 1.3 }); p.ball(s * .5, .72, .3, .1, '#5a3a26', { seg: 6 }); }
    p.box(0, 1.08, .6, .15, .035, .03, '#a8434f');
  };
  // đốm sáng nhỏ xíu, dùng khi chưa cho thấy mặt bạn bí mật
  K.spark = p => { p.ball(0, .3, 0, .2, '#fff27a', { seg: 9, flat: 1 }); for (let i = 0; i < 4; i++) p.box(0, .3 - .03, 0, .9, .06, .06, '#ffe36b', { rz: i * PI / 4, flat: 1 }); };
  // đèn lồng tròn: treo thì đặt ở độ cao tuỳ ý, cao khoảng 1.1
  K.lantern = (c = COL[0], s = 1) => p => { p.cyl(0, 1.02 * s, 0, .2 * s, .1 * s, GOLD, { seg: 10 }); p.ball(0, .66 * s, 0, .46 * s, c, { seg: 12, sy: .82 }); for (const y of [.5, .66, .82]) p.ring(0, y * s, 0, (y === .66 ? .47 : .42) * s, .02 * s, '#fff0b8', { rx: PI / 2, seg: 14 }); p.cyl(0, .22 * s, 0, .2 * s, .1 * s, GOLD, { seg: 10 }); p.cyl(0, -.06 * s, 0, .05 * s, .3 * s, GOLD, { seg: 5 }); };
  // dây cờ (kind 'flag') hoặc dây đèn (kind 'bulb') võng giữa hai điểm [x, y, z]
  K.string = (a, b, n = 9, o = {}) => p => {
    const sag = o.sag == null ? .9 : o.sag, at = u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * PI) * sag, a[2] + (b[2] - a[2]) * u]; let q = at(0);
    for (let i = 1; i <= 14; i++) { const r = at(i / 14), d = Math.hypot(r[0] - q[0], r[1] - q[1], r[2] - q[2]); p.box((q[0] + r[0]) / 2, (q[1] + r[1]) / 2, (q[2] + r[2]) / 2, d, .05, .05, '#7a5236', { ry: -Math.atan2(r[2] - q[2], r[0] - q[0]), rz: Math.atan2(r[1] - q[1], Math.hypot(r[0] - q[0], r[2] - q[2])) }); q = r; }
    for (let i = 0; i < n; i++) { const r = at((i + .5) / n), c = COL[i % COL.length]; if (o.kind === 'bulb') { p.ball(r[0], r[1] - .22, r[2], .2, o.color || c, { seg: 8, sy: 1.2, flat: 1 }); p.cyl(r[0], r[1] - .06, r[2], .09, .12, INK, { seg: 6 }); } else p.roof(r[0], r[1], r[2], .62, -.72, .05, c, { flat: 1 }); }
  };
  K.pole = (h = 4.6, c = '#8a63d2') => p => { p.cyl(0, 0, 0, .42, .3, INK, { seg: 12 }); p.cyl(0, .2, 0, .13, h, c, { seg: 8 }); p.ball(0, h + .3, 0, .25, GOLD, { seg: 9 }); };
  // tấm thiệp mời, mặt có ngôi sao đèn
  K.card = (c = '#ff8fc7') => p => { p.box(0, .1, 0, 1.5, 1.05, .1, '#fffaf0', { flat: 1 }); p.box(0, .16, .06, 1.34, .92, .02, c, { flat: 1 }); for (let i = 0; i < 5; i++) p.box(0, .6, .09, .13, .34, .02, '#fff27a', { rz: i * PI * .4, flat: 1 }); p.ball(0, .62, .09, .15, '#fff27a', { seg: 8, sz: .3, flat: 1 }); };
  // khách của thành phố, dáng nhất quán qua cả bốn chặng
  K.LOOK = {
    chuot: { kind: 'mouse', top: '#ffd23f', bottom: '#e07a2e', hat: 'cap', hatColor: '#ff6b6b' }, voi: { kind: 'elephant', top: '#ff9fc4', bottom: '#b05fc9', hat: 'bow', hatColor: '#ffd23f' }, ech: { kind: 'frog', top: '#4fb3e8', tie: '#ff6b6b', hat: 'straw', hatColor: '#4fb3e8' },
    gautruc: { kind: 'panda', top: '#b48cff', bottom: '#6d4bb0', hat: 'bow', hatColor: '#ff8fc7' }, tho: { kind: 'rabbit', top: '#57bf62', bottom: '#2f8a4a', apron: '#fffaf0' }, robot: { kind: 'robot', top: '#ffb52e' },
  };

  // ---------- cảnh
  // khách biết đi: const v = K.guest(m, 'voi', x, z); await v.go(x, z, ms); v.anim = 'cheer' | 'wave' | 'talk' | 'idle'; v.remove()
  K.guest = (m, look, x, z, face = 0) => {
    const r = m.prop(() => { }, x, 0, z), v = C.villager(typeof look === 'string' ? K.LOOK[look] : look), k = t => v.pose(r.anim, t), seed = Math.random() * 3, tick = t => k(t + seed); r.anim = 'idle'; r.g.add(v.g); r.g.rotation.y = face; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); const rm = r.remove; r.remove = () => { C.W.ticks.delete(tick); rm(); };
    r.go = async (tx, tz, ms = 1500, f = face) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = f; r.anim = 'idle'; }; return r;
  };
  // cảnh dựng sẵn: khoá bé, đặt máy quay, chạy f, rồi trả lại. shot giống m.shot
  K.scene = async (m, shot, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2, dist: 14, pitch: .3, ...shot }); try { await f(); } finally { m.shot(null); m.freeze(false); } };
  // đốm sáng hoặc đom đóm bay lượn: const s = K.fly(m, K.spark, x, y, z); await s.to(x, y, z, ms); s.wob = biên độ; s.blink = true
  K.fly = (m, draw, x, y, z, o = {}) => {
    const r = K.lit(m.prop(draw, 0, 0, 0, { shadow: false, s: o.s || 1 })), q = { x, y, z }, tick = t => { const w = r.wob; r.g.position.set(q.x + Math.sin(t * 2.3) * w, q.y + Math.sin(t * 3.7) * w * .7, q.z + Math.cos(t * 1.9) * w); if (r.blink) r.g.scale.setScalar((o.s || 1) * (Math.sin(t * 7) > -.2 ? 1 : .45)); }; r.wob = o.wob == null ? .25 : o.wob; r.pos = q; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); const rm = r.remove; r.remove = () => { C.W.ticks.delete(tick); rm(); };
    r.to = (tx, ty, tz, ms = 1200, arc = 1) => { const a = { ...q }; return m.tween(ms, u => { q.x = a.x + (tx - a.x) * u; q.y = a.y + (ty - a.y) * u + Math.sin(u * PI) * arc; q.z = a.z + (tz - a.z) * u; }); }; return r;
  };
  // trời tối dần: await K.night(m, ms, đậm 0..1). Tự sáng lại khi xong việc. K.night(m, ms, 0) thì trời sáng lại
  K.night = async (m, ms = 2200, deep = 1) => {
    const sc = C.scene; if (!m._sky) { const T = window.THREE; m._sky = { u: 0, bg: sc.background.clone(), fog: sc.fog.color.clone(), li: sc.children.filter(o => o.isLight).map(o => [o, o.intensity]), dark: new T.Color('#2f3b7c') }; m.clean(() => { set(0); m._sky.off = true; }); }
    const s = m._sky, set = u => { if (s.off) return; s.u = u; sc.background.copy(s.bg).lerp(s.dark, u); sc.fog.color.copy(s.fog).lerp(s.dark, u); s.li.forEach(([o, i]) => { o.intensity = i * (1 - .5 * u); }); }, from = s.u; await m.tween(ms, k => set(from + (deep - from) * k));
  };
  // pháo hoa giấy nở tròn trên trời
  K.firework = async (m, x, y, z, c = K.pick(COL)) => {
    const up = K.lit(m.prop(p => p.ball(0, 0, 0, .2, '#fff27a', { seg: 6, flat: 1 }), x, 2, z, { shadow: false })); await up.move(x, y, z, 600); up.remove(); G.sfx('star');
    const f = K.lit(m.prop(p => { for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 1 - 2 * (i + .5) / 26, r = Math.sqrt(1 - h * h); p.ball(Math.cos(a) * r * 3, h * 3, Math.sin(a) * r * 3, .2, i % 3 ? c : '#fff27a', { seg: 5, flat: 1 }); } }, x, y, z, { shadow: false })); await m.tween(1100, u => { f.g.scale.setScalar(.15 + u * 1.1); f.g.position.y = y + .14 - u * u * 1.5; }); f.remove();
  };
})();

// Truyện "Lễ hội Ngàn Đèn", chặng 1: hai bé làm trưởng ban, phó ban trang trí. Gom đèn, cân hai cột đèn, chọn xe cờ, đưa thiệp mời, thắp đèn dẫn lối
(function () {
  const C = G.CITY, K = C.LEHOI, N = G.NUM, PI = Math.PI, { cap, rnd, pick, range, soft, COL, GOLD, INK } = K, RED = '#ff5f63', TIM = '#a052e0', HA = 'thitruong';

  // ---------- kho số. Mọi câu ghép số đều lấy từ đây
  const POOL = {
    gom: { 1: [3, 4, 5], 2: [6, 7, 8, 9], 3: [[4, 2], [5, 2], [6, 2], [5, 3]] },
    cot: { 1: [[3, 1], [4, 2], [4, 6], [5, 3], [5, 2], [3, 5]], 2: [[4, 2], [5, 3], [6, 2], [5, -2], [6, -3], [7, -2]], 3: [[3, 5, 2], [4, 6, 2], [5, 7, 2], [2, 6, 2], [4, 8, 1]] },   // mức 1: đỏ, tím lúc đầu; 2: đỏ, hơn kém; 3: đỏ, tím lúc xong, số đèn phải chuyển
    xe: { 1: [[3, 5, 8], [2, 5, 9], [3, 6, 9]], 2: [[9, 12, 15], [8, 13, 16], [9, 14, 18], [8, 12, 18]], 3: [[8, 12, 10, 7, 13], [8, 12, 11, 8, 14], [10, 14, 13, 9, 14], [10, 14, 12, 10, 16]] },   // mức 3: hơn số này, kém số này, đáp án, hai xe sai
    nha: { 1: [[2, 4], [3, 5], [2, 5], [3, 4]], 2: [[6, 9, 13], [5, 9, 12], [5, 10, 13], [6, 10, 12]], 3: [[5, 2, 2], [6, 3, 2], [6, 2, 3], [8, 2, 3], [8, 3, 3]] },   // mức 2: ít, mốc, nhiều; 3: ở chợ, hơn, kém
    hang: { 1: [[2, 5, 8], [3, 6, 9], [2, 6, 9], [3, 5, 8]], 2: [[6, 9, 13, 18], [8, 12, 15, 20], [9, 13, 15, 20], [6, 12, 15, 18]], 3: [[6, 9, 13, 18], [8, 12, 15, 20], [9, 13, 15, 20], [6, 12, 15, 18]] },   // mức 3: số thứ hai hoặc thứ ba giấu đi
    nhat: { 2: [9, 10], 3: [[9, 6], [12, 7], [15, 11], [18, 13], [14, 10], [20, 16]] },
  };

  // ---------- câu nói
  const S = {
    can: n => `Dây đèn cần ${N[n]} chiếc đèn lồng.`, dodo: n => `Dây đỏ có ${N[n]} đèn.`, xanh: k => `Dây tím cần nhiều hơn dây đỏ ${N[k]} đèn.`, gom: n => `Con gom ${N[n]} đèn.`, toi: n => `Con biết vì con đếm tới ${N[n]}.`,
    them: (a, k) => `Con biết vì ${N[a]} thêm ${N[k]} là ${N[a + k]}.`, bot: (a, k) => `Con biết vì ${N[a]} bớt ${N[k]} là ${N[a - k]}.`, giu: (a, k) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[k]}.`,
    cotXanh: n => (n ? `Cột tím có ${N[n]} đèn.` : 'Cột tím chưa có đèn nào.'), hon: k => `Cột tím phải nhiều hơn cột đỏ ${N[k]} đèn.`, kem: k => `Cột tím phải ít hơn cột đỏ ${N[k]} đèn.`,
    xe: n => `Xe này có ${N[n]} cờ.`, max: n => `Con biết vì số ${N[n]} lớn nhất.`, min: n => `Con biết vì số ${N[n]} bé nhất.`, x1: n => `Con tìm xe có nhiều hơn ${N[n]} cờ.`, x2: n => `Nhưng xe ấy phải ít hơn ${N[n]} cờ.`,
    lon: (a, b) => `${cap(N[a])} lớn hơn ${N[b]}.`, be: (a, b) => `${cap(N[a])} bé hơn ${N[b]}.`, klon: (a, b) => `${cap(N[a])} không lớn hơn ${N[b]}.`, kbe: (a, b) => `${cap(N[a])} không bé hơn ${N[b]}.`,
    day: n => `Ở đây có ${N[n]} bạn.`, moi: n => `Thiệp này mời ${N[n]} bạn.`, nhieu: n => `Thiệp này cho nơi nhiều hơn ${N[n]} bạn.`, it: n => `Thiệp này cho nơi ít hơn ${N[n]} bạn.`, choHon: k => `Nơi đó nhiều hơn Chợ Trái Cây ${N[k]} bạn.`, choKem: k => `Nơi đó ít hơn Chợ Trái Cây ${N[k]} bạn.`,
    conBe: n => `Vẫn còn số bé hơn số ${N[n]}.`, conLon: n => `Vẫn còn số lớn hơn số ${N[n]}.`, giua: n => `Số bí mật ở giữa ${N[n - 1]} và ${N[n + 1]}.`, conLai: n => `Bây giờ tới lượt số ${N[n]}.`,
    nhat: n => `Con nhặt hết đèn có số lớn hơn ${N[n]}.`, sau: n => `Con biết vì chúng đếm sau số ${N[n]}.`, ghi: (a, b, o) => `Bảng này ghi ${N[a]} ${o === '>' ? 'lớn' : 'bé'} hơn ${N[b]}.`,
  };
  const T = {
    bat: 'Bụp! Ối, nắp hộp bật tung rồi!', dung: 'Đèn ơi, đứng lại! Đừng ngồi lên mũ bác!', gom: 'Con gom đúng số đèn ấy nhé.', gom3: 'Con gom đèn cho dây tím nhé.', nhieu: 'Vậy là hơi nhiều con ạ.', thieu: 'Vậy là còn thiếu con ạ.',
    bang: 'Con làm cho hai cột đèn bằng nhau nhé.', o: 'Ô cộng là treo thêm, ô trừ là bớt đi.', chuyen: 'Con chuyển đèn từ cột này sang cột kia.', cap: 'Vẫn còn đèn chưa có bạn ghép cặp.', du: 'Con ghép từng cặp, rồi đếm đèn dư nhé.', nhau: 'Cột tím phải có số đèn bằng cột đỏ.', capOk: 'Con biết vì đèn nào cũng có cặp.',
    max: 'Xe nào chở nhiều cờ nhất?', min: 'Xe nào chở ít cờ nhất?', conN: 'Vẫn còn xe nhiều cờ hơn.', conI: 'Vẫn còn xe ít cờ hơn.',
    thu: 'Bây giờ mình đi đưa thiệp mời nhé!', dungSo: 'Con tìm nơi có đúng số bạn ấy nhé.', dungNoi: 'Con mang thiệp tới đúng nơi nhé.', dem: 'Con đếm số bạn ở đây xem.', ve: 'Mình về Quảng Trường thôi con.',
    bay: 'Ơ kìa, có tấm thiệp bay về!', ten: 'Thiệp không ghi tên, mà lại phát sáng!', to: 'Tớ cũng muốn đến. Nhưng tớ ngại lắm.', vut: 'Vút! Đốm sáng nào vừa bay đi thế?', loi: 'Mình thắp đèn dẫn lối cho bạn ấy nhé!',
    tang: 'Con đi từ số bé nhất tới số lớn nhất.', giam: 'Con đi từ số lớn nhất tới số bé nhất.', loiOk: 'Đèn dẫn lối sáng lên rồi!',
    dien: 'Bảng nào ghi đúng thì đèn mới sáng.', dien2: 'Con nhặt hết các bảng ghi đúng nhé.', mieng: 'Miệng dấu luôn mở về phía số lớn.', sang: 'Đèn nháy chạy khắp sân rồi!',
    thuDen: 'Mây che bớt nắng rồi. Bật thử đèn nào!', oa: 'Oa! Quảng Trường đẹp quá!', treo: 'Chỗ đẹp nhất dành cho bạn bí mật.',
  };
  // những nơi nhận thiệp, đều sát Quảng Trường
  const HOME = {
    market: { who: 'nmarket', i: '🍉', kid: 'cat', c: '#ffb566', yes: 'Meo! Cả chợ sẽ tới dự hội!' }, school: { who: 'nschool', i: '🏫', kid: 'elephant', c: '#a9b8cc', yes: 'Tu tu! Cả lớp mừng quá!' },
    home: { who: 'nhome', i: '🏡', kid: 'chick', c: '#ffd84d', yes: 'Ôi, bà cháu mình cùng đi nhé!' }, garage: { who: 'ngarage', i: '🔧', kid: 'rabbit', c: '#f4ece6', yes: 'Yé! Thỏ sẽ nhảy tới liền!' },
  };
  const story = (h, s) => [`${h} ơi, tối nay có lễ hội Ngàn Đèn!`, `${h} làm trưởng ban, ${s} làm phó ban nhé!`], end = 'Cám ơn hai con! Mà bạn bí mật là ai nhỉ?';

  // ---------- nhãn
  const dots = (n, i, px = 26) => `<span style="display:grid;grid-template-columns:repeat(${Math.min(5, n)},auto);font-size:${px}px;line-height:1.05;letter-spacing:0">${`<i style="font-style:normal">${i}</i>`.repeat(n)}</span>`;
  const num = (n, px = 72) => `<span style="font-size:${px}px">${n}</span>`;

  // ---------- hình vẽ, gốc ở chân
  const box = p => { p.box(0, 0, 0, 1.7, 1, 1.2, '#8a63d2'); for (const x of [-.55, .55]) p.box(x, 0, .02, .16, 1.02, 1.24, GOLD); p.box(0, .92, 0, 1.8, .14, 1.3, '#6d4bb0'); p.box(0, 1.03, 0, 1.45, .05, .95, INK, { flat: 1 }); for (let i = 0; i < 5; i++) p.ball(-.55 + i * .27, 1.08, (i % 2 ? .2 : -.15), .17, COL[i], { seg: 7 }); for (let i = 0; i < 5; i++) p.box(0, .46, .63, .1, .3, .03, '#fff27a', { rz: i * PI * .4, flat: 1 }); };
  const lid = p => { p.box(0, 0, 0, 1.9, .22, 1.4, '#a07be6'); p.box(0, .2, 0, .3, .08, 1.42, GOLD); for (const s of [-1, 1]) p.ball(s * .24, .4, 0, .22, GOLD, { seg: 8, sy: .7 }); };
  // cột treo đèn chồng: từng đèn đặt riêng để thêm bớt
  const STEP = .74, post = c => p => { p.cyl(0, 0, 0, .75, .2, INK, { seg: 16 }); p.cyl(0, .18, 0, .6, .16, c, { seg: 16 }); p.cyl(0, .3, 0, .07, STEP * 9 + .35, '#8a5a34', { seg: 7 }); p.ball(0, STEP * 9 + .75, 0, .2, GOLD, { seg: 9 }); };
  // xe chở cờ: giàn treo cờ từng hàng năm lá, đếm được
  const wagon = (n, c) => p => p.at(0, 0, -1.9, 0, q => {
    const rows = Math.ceil(n / 5), top = 1.15 + rows * .7; q.box(0, .42, 0, 3.2, .5, 1.1, c); q.box(0, .9, 0, 3.35, .1, 1.25, '#fffaf0'); for (const s of [-1, 1]) { q.cyl(s * 1.05, .42, .5, .42, .16, INK, { rx: PI / 2, seg: 14 }); q.cyl(s * 1.05, .42, .6, .18, .12, GOLD, { rx: PI / 2, seg: 8 }); q.cyl(s * 1.55, .95, 0, .06, top - .85, '#8a5a34', { seg: 6 }); q.ball(s * 1.55, top + .15, 0, .13, GOLD, { seg: 7 }); }
    q.box(0, .98, -.12, 3, top - .98, .06, '#fff3d6', { flat: 1 }); for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), x = (i % 5 - 2) * .58, y = top - r * .7; if (!(i % 5)) q.box(0, y, 0, 3.1, .05, .05, '#7a5236'); q.roof(x, y, .05, .5, -.58, .05, COL[r % COL.length], { flat: 1 }); }
  });
  // con nhỏ đứng đợi thiệp, cao khoảng 1.2
  const mini = (p, k, c, x, z, i) => p.at(x, 0, z, 0, q => {
    const s = [RED, TIM, '#57bf62', '#ffb52e', '#b48cff'][i % 5]; q.cyl(0, .08, 0, .3, .5, s, { r2: .2, seg: 8 }); q.ball(0, .82, 0, .33, c, { seg: 10 }); for (const d of [-1, 1]) { q.ball(d * .12, .87, .29, .05, INK, { seg: 5 }); q.ball(d * .14, .07, .1, .1, k === 'chick' ? '#ff9f43' : c, { seg: 5, sy: .6 }); q.ball(d * .3, .45, .06, .09, c, { seg: 5 });
      if (k === 'cat') q.cone(d * .2, 1.03, 0, .13, .26, c, { seg: 4, rz: -d * .25 }); if (k === 'elephant') q.ball(d * .4, .84, -.03, .24, c, { seg: 8, sz: .25 }); if (k === 'rabbit') q.ball(d * .12, 1.27, 0, .08, c, { seg: 6, sy: 2.8, rz: -d * .15 }); }
    if (k === 'elephant') for (let j = 0; j < 3; j++) q.ball(0, .76 - j * .1, .34 + (j === 2 ? .05 : 0), .09, c, { seg: 5 }); else if (k === 'chick') q.cone(0, .78, .3, .09, .2, '#ff9f43', { seg: 5, rx: PI / 2 }); else q.ball(0, .78, .33, .05, k === 'cat' ? '#e0607a' : '#ff9fb2', { seg: 5 });
    if (k === 'chick') q.cone(0, 1.12, 0, .07, .2, '#ff9f43', { seg: 5 });
  });
  const crowd = (n, k, c, per = 5) => p => { for (const odd of [0, 1]) p.part(0, 0, 0, q => { for (let i = odd; i < n; i += 2) { const r = Math.floor(i / per), w = Math.min(per, n - r * per); mini(q, k, c, (i % per - (w - 1) / 2) * 1.25, -r * 1.35, i); } }, () => { }); };
  const stand = (c, s = 1, n) => p => { p.cyl(0, 0, 0, .55, .2, INK, { seg: 14 }); p.cyl(0, .15, 0, .09, .9, '#8a5a34', { seg: 7 }); p.at(0, .95, 0, 0, K.lantern(c, 1.15 * s)); if (n != null) p.sign(0, .95 + .5 * s, .6 * s, String(n), { w: .85, h: .7, bg: '#fffaf0', board: false }); };
  const two = c => p => { K.card(c)(p); p.at(0, 0, 0, PI, K.card(c)); };                  // thiệp hai mặt, đội trên đầu nhìn từ phía nào cũng thấy
  // khung vàng treo tấm thiệp bí mật
  const frame = p => { for (const s of [-1, 1]) p.box(s * .8, 1.35, -.02, .05, 1.9, .05, '#7a5236'); p.box(0, -.12, -.1, 2.1, 1.5, .1, GOLD, { flat: 1 }); for (let i = 0; i < 14; i++) { const u = i / 14 * 4, k = Math.floor(u), f = u - k, [x, y] = [[-1 + 2 * f, 1], [1, 1 - 2 * f], [1 - 2 * f, -1], [-1, -1 + 2 * f]][k]; p.ball(x * 1.05, .63 + y * .75, .02, .12, i % 2 ? '#fff27a' : '#ff8fc7', { seg: 7, flat: 1 }); } };

  async function steps(m, lv) {
    const Q = C.blocks.plaza, X = Q.x, Z = Q.z, P = C.player, ha = m.npc(HA), at = (x, z) => [X + x, Z + z], lamps = [], light = o => { lamps.push(o); return o; }, back = () => { soft(m.npcTo(HA, ha.home.x, ha.home.z, 9)); };
    m.clean(() => C.sky({}));                                           // thoát đúng lúc trời đang tối dần: khung đặt lại màu trời ở hình vẽ sau
    m.clean(() => { ha.x = ha.home.x; ha.z = ha.home.z; ha.yaw = ha.home.yaw; });
    // quầng sáng quanh đèn lúc trời tối
    const halo = pts => {
      const W = window.THREE, cv = document.createElement('canvas'), c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 2, 32, 32, 32); cv.width = cv.height = 64; g.addColorStop(0, 'rgba(255,225,130,.5)'); g.addColorStop(.4, 'rgba(255,190,90,.16)'); g.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64);
      const tx = new W.CanvasTexture(cv), mt = new W.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, blending: W.AdditiveBlending, fog: false }), ge = new W.PlaneGeometry(1, 1), me = new W.InstancedMesh(ge, mt, pts.length), M = new W.Matrix4(); me.frustumCulled = false;
      pts.forEach(([x, y, z, s, flat], i) => { if (flat) M.makeRotationX(-PI / 2); else M.identity(); M.scale(new W.Vector3(s, s, 1)); M.setPosition(x, y, z); me.setMatrixAt(i, M); }); C.scene.add(me); m.clean(() => { C.scene.remove(me); ge.dispose(); mt.dispose(); tx.dispose(); }); return me;
    };

    // ---------- khung treo: hai cột cao, dây còn trống
    const PX = 10.9, PZ = -1.2, TOP = 9.1, MID = 7.7, LOW = lv === 3 ? 6.2 : 6.9, sagAt = (y, x, s = .5) => y - Math.sin((x + PX) / (2 * PX) * PI) * s, rope = y => m.prop(K.string([-PX, y, 0], [PX, y, 0], 0, { sag: .5 }), X, 0, Z + PZ, { shadow: false });
    for (const s of [-1, 1]) m.prop(K.pole(9.2, '#2a9d8f'), ...[at(s * PX, PZ)].flatMap(([x, z]) => [x, 0, z])); rope(LOW); if (lv === 3) rope(MID);
    const slot = (i, n, y) => { const w = lv === 3 ? 1.95 : Math.min(2.4, 18 / n), x = lv === 3 ? (i - 4.5) * w : (i - (n - 1) / 2) * w; return [X + x, sagAt(y, x) - .98, Z + PZ + .06]; }, LS = .82;
    const up = async (n, y, c) => { for (let i = 0; i < n; i++) { const [x, h, z] = slot(i, n, y), l = light(m.prop(K.lantern(c || COL[i % COL.length], LS), P.x, 3, P.z, { shadow: false })); G.sfx('pop'); soft(l.move(x, h, z, 800, 2.5)); await m.nap(170); } await m.nap(800); };
    const gomA = lv === 3 ? pick(POOL.gom[3]) : null, n1 = lv === 3 ? gomA[0] + gomA[1] : pick(POOL.gom[lv]);
    if (lv === 3) for (let i = 0; i < gomA[0]; i++) { const [x, h, z] = slot(i, 0, MID); light(m.prop(K.lantern(RED, LS), x, h, z, { shadow: false })); }

    // ---------- MỞ: nắp hộp bật tung, đèn nảy khắp sân, một chiếc ngồi lên mũ bác
    const [bx, bz] = at(-8.6, -2.2); m.prop(box, bx, 0, bz); const nap = m.prop(lid, bx, 1.05, bz, { shadow: false });
    await K.scene(m, { x: X - 4.5, z: Z + 2.6, y: 2, dist: 16, pitch: .3 }, async () => {
      soft(m.walk(X - 7.6, Z + 7.6)); soft(m.npcTo(HA, X - 6, Z + 1.2, 7)); await m.nap(900); G.sfx('pop'); soft(nap.move(bx - 1.9, .02, bz + .3, 900, 3.4)); soft(m.tween(900, u => { nap.g.rotation.z = u * PI * 2; }));
      const fly = range(0, 8).map(i => m.prop(K.lantern(COL[i % 6], .95), bx, .8, bz)), go = async (l, i) => { const x = X - 10 + i * 1.75, z = Z + 1 + (i * 37 % 5) * .9; await m.nap(i * 90); await l.move(x, .1, z, 700, 4); G.sfx('pop'); await l.move(x + .8, .1, z + .5, 420, 1.6); await l.move(x + 1.2, .1, z + .7, 300, .7); };
      const bounce = Promise.all(fly.slice(1).map(go)); soft(bounce); await m.say(T.bat); soft(m.npcTo(HA, X - 1.5, Z + 3, 8)); await m.nap(700); await bounce;
      const top = fly[0], sit = () => { top.g.position.set(ha.x, 3.32 + Math.abs(Math.sin(C.now * 6)) * .12, ha.z); }; soft(top.move(ha.x, 3.3, ha.z, 600, 3).then(() => { if (!sit.off) C.W.ticks.add(sit); })); m.clean(() => C.W.ticks.delete(sit)); await m.say(T.dung); await m.nap(1100); sit.off = 1; C.W.ticks.delete(sit); fly.forEach(l => l.remove());
    });
    back();

    // ---------- 1. GOM ĐÈN: đúng số, rồi đèn bay lên dây
    const thieu = g => (g > n1 ? T.nhieu : T.thieu);
    await m.count({ key: lv === 3 ? `gom-${gomA[0]}-hon-${gomA[1]}` : `gom-${n1}`, label: lv === 3 ? `Dây đỏ ${gomA[0]} đèn, dây tím nhiều hơn ${gomA[1]}` : `Gom ${n1} đèn lồng`, n: n1, item: { icon: '🏮', build: K.lantern(lv === 3 ? TIM : RED, 1.05) }, ask: lv === 3 ? [S.dodo(gomA[0]), S.xanh(gomA[1]), T.gom3] : [S.can(n1), T.gom],
      explain: g => [S.gom(g), lv === 3 ? S.giu(...gomA) : thieu(g)], brief: g => (lv === 3 ? [S.gom(g), S.them(...gomA)] : [S.gom(g), S.can(n1)]),
      after: async () => { m.shot({ x: X, z: Z + 1, y: 5.2, yaw: 0, dist: 20, pitch: .16 }); await Promise.all([up(n1, LOW, lv === 3 ? TIM : null), m.say(lv === 3 ? S.them(...gomA) : S.toi(n1))]); await m.nap(500); } });

    // ---------- 2. HAI CỘT ĐÈN: ghép cặp từng chiếc để so
    {
      const v = pick(POOL.cot[lv]), CX = 2, cz = Z + 2.6, need = lv === 1 ? 0 : lv === 2 ? v[1] : v[1] - v[0], start = lv === 1 ? v : lv === 2 ? [v[0], pick([v[0], v[0] + (v[1] > 0 ? -1 : 1)])] : [v[0] + v[2], v[1] - v[2]], goal = lv === 1 ? [v[0], v[0]] : lv === 2 ? [v[0], v[0] + v[1]] : [v[0], v[1]], col = [[], []], cc = [RED, TIM], px = [X - CX, X + CX], hy = i => .42 + i * STEP;
      const posts = cc.map((c, k) => m.prop(post(c), px[k], 0, cz)), tags = [0, 1].map(k => m.label('<div class="CT-c item" style="font-size:48px"></div>', { x: px[k], y: -.75, z: cz + 1.6 }, { far: 300, ref: 24, max: .95 })); let bars = [];
      const draw = () => tags.forEach((t, k) => { t.el.firstChild.textContent = col[k].length; t.el.firstChild.style.borderColor = cc[k]; }), clear = () => { bars.forEach(b => b.remove()); bars = []; };
      const add = k => { const i = col[k].length; if (i >= 9) return G.sfx('wrong'); const l = m.prop(K.lantern(cc[k], .8), px[k], hy(i) + 1.6, cz, { shadow: false }); col[k].push(l); soft(l.move(px[k], hy(i), cz, 260)); G.sfx('pop'); draw(); }, take = k => { const l = col[k].pop(); if (!l) return G.sfx('wrong'); l.remove(); G.sfx('pop'); draw(); };
      const shift = (a, b) => { if (!col[a].length || col[b].length >= 9) return G.sfx('wrong'); const l = col[a].pop(); l.remove(); const i = col[b].length, n = m.prop(K.lantern(cc[b], .8), px[a], hy(col[a].length), cz, { shadow: false }); col[b].push(n); soft(n.move(px[b], hy(i), cz, 420, 1.3)); G.sfx('pop'); draw(); };
      const set = s => { clear(); [0, 1].forEach(k => { while (col[k].length < s[k]) add(k); while (col[k].length > s[k]) take(k); }); }; set(start);
      const pairs = async say => { const a = col[0].length, b = col[1].length, lo = Math.min(a, b), odd = col[a > b ? 0 : 1].slice(lo); for (let i = 0; i < lo; i++) bars.push(K.lit(m.prop(p => p.box(0, 0, 0, CX * 2 - .8, .1, .1, GOLD, { flat: 1 }), X, hy(i) + .53, cz, { shadow: false }))); soft(m.tween(2600, u => odd.forEach(l => { l.g.rotation.z = Math.sin(u * PI * 10) * .28; }))); await m.say(say); clear(); };
      // đang đứng trên ô mà chạm lại ô ấy thì nhảy một cái và tính thêm một lần, khỏi phải bước ra bước vào
      const again = S => { const far = s => Math.hypot(P.x - s.x, P.z - s.z), k = () => { for (const h of C.W.taps || []) if (!h.own) { h.own = true; const s = S.find(s => s.x === h.x && s.z === h.z), f = h.fn; if (s) h.fn = () => { if (!s.armed || far(s) > s.r + .3) return f(); s.armed = false; C.jump(); if (far(s) > s.r * .8) f(); }; } }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); };
      const okk = r => (lv === 1 ? r.b === r.a : r.b - r.a === need), why = lv === 1 ? T.capOk : need > 0 ? S.them(goal[0], need) : S.bot(goal[0], -need);
      await m.make({ key: `cot-${lv}-${goal.join('-')}-${start.join('-')}`, label: lv === 1 ? `Hai cột đèn bằng nhau: ${goal[0]}` : lv === 2 ? `Cột tím ${need > 0 ? 'hơn' : 'kém'} cột đỏ ${Math.abs(need)}: ${goal.join(' và ')}` : `Chuyển đèn để cột tím hơn ${need}: ${goal.join(' và ')}`, shot: { y: 3.1, z: -2.6, dist: 22, pitch: .37 }, okAt: [9.2, 3.2],
        build(a) { const big = { y: 3.1, color: '#ffd97a' }, own = a.pad; a.pads = []; a.pad = (...q) => a.pads[a.pads.push(own(...q)) - 1]; if (lv < 3) { a.pad(-5.8, -.4, '🏮➖', () => take(1), { ...big, color: '#ffb98a' }); a.pad(5.8, -.4, '🏮➕', () => add(1), big); } else { a.pad(-5.8, -.4, '⬅️🏮', () => shift(1, 0), { ...big, color: '#ff9aa6' }); a.pad(5.8, -.4, '🏮➡️', () => shift(0, 1), { ...big, color: '#d3aeff' }); } again(a.pads); draw(); },
        check: () => { const r = { a: col[0].length, b: col[1].length }; return okk(r) || r; }, reset: () => set(start), wrong: () => set(lv === 3 ? [goal[0] + 1, goal[1] - 1] : [goal[0], goal[1] + 1]),
        solve: async fast => { if (fast) return set(goal); for (let g = 0; g < 12 && !okk({ a: col[0].length, b: col[1].length }); g++) { const more = col[1].length < goal[1]; if (lv === 3) shift(more ? 0 : 1, more ? 1 : 0); else if (more) add(1); else take(1); await m.nap(800); } },
        ask: lv === 1 ? [T.bang, T.o] : [need > 0 ? S.hon(need) : S.kem(-need), lv === 2 ? T.o : T.chuyen], explain: r => pairs([S.cotXanh(r.b), lv === 1 ? T.cap : T.du]), brief: r => pairs(lv === 1 ? [S.cotXanh(r.b), T.nhau] : [why]), after: () => pairs(why) });
      tags.forEach(t => t.remove()); col.flat().forEach(light);
      await K.scene(m, { x: X, z: Z, y: 3.4, dist: 20, pitch: .26 }, async () => { G.sfx('star'); await Promise.all([0, 1].flatMap(k => [posts[k], ...col[k]].map((l, i) => l.move(X + (k ? 1 : -1) * 6.6, i ? hy(i - 1) : 0, Z - 1.5, 900, .5)))); await m.nap(300); });
    }

    // ---------- 3. XE CỜ: nhiều nhất, ít nhất, hoặc ở giữa hai số
    {
      const v = pick(POOL.xe[lv]), top = Math.random() < .6, r = lv === 3 ? v[2] : top ? v[2] : v[0], list = lv === 3 ? [v[2], v[3], v[4]] : v, bad = n => (n <= v[0] ? S.klon(n, v[0]) : S.kbe(n, v[1]));
      await m.choose({ key: `xeco-${lv === 3 ? `${v[0]}-${v[1]}-` : top ? 'nhieu-' : 'it-'}${list.join('-')}`, label: lv === 3 ? `Nhiều hơn ${v[0]}, ít hơn ${v[1]}` : `Xe ${top ? 'nhiều' : 'ít'} cờ nhất: ${list.join(', ')}`, gap: 7, options: list.map((n, i) => ({ ok: n === r, n, y: 4.9, html: num(n, 64), build: wagon(n, ['#ff9fc4', '#8fd3ff', '#b7ec9c'][i]) })), shot: { y: 2.7, dist: 20 },
        ask: lv === 3 ? [S.x1(v[0]), S.x2(v[1])] : [top ? T.max : T.min], explain: o => (lv === 3 ? [S.xe(o.n), bad(o.n)] : [S.xe(o.n), top ? T.conN : T.conI]), brief: o => (lv === 3 ? [S.lon(r, v[0]), S.be(r, v[1])] : [S.xe(o.n), top ? S.max(r) : S.min(r)]), after: () => m.say(lv === 3 ? [S.lon(r, v[0]), S.be(r, v[1])] : top ? S.max(r) : S.min(r)) });
      await K.scene(m, { x: X, z: Z, y: 5.6, dist: 20, pitch: .14 }, async () => { const f = m.prop(K.string([-PX, TOP, 0], [PX, TOP, 0], r, { sag: .5 }), X, -7, Z + PZ, { shadow: false }); G.sfx('star'); await f.move(X, 0, Z + PZ, 1200, 1); await m.nap(600); });
    }

    // ---------- 4. ĐƯA THIỆP MỜI tới các khu quanh Quảng Trường
    const party = [];
    {
      const v = pick(POOL.nha[lv]), ids = lv === 3 ? ['market', ...G.shuffle(['school', 'home', 'garage']).slice(0, 2)] : G.shuffle(Object.keys(HOME)).slice(0, lv === 1 ? 2 : 3), nums = lv === 3 ? [v[0], v[0] + v[1], v[0] - v[2]] : lv === 2 ? [v[1], v[2], v[0]] : v, bins = ids.map((id, i) => ({ id, n: nums[i], at: id }));
      for (const b of bins) { const q = C.blocks[b.id], h = HOME[b.id]; b.o = m.prop(crowd(b.n, h.kid, h.c), q.x, 0, q.z + 4.2, { shadow: false }); b.k = .1; b.lab = m.label(`<div class="CT-c"><span style="font-size:58px">${h.i} ${b.n}</span></div>`, { x: q.x + 5.7, y: 2.3, z: q.z + 4 }, { far: 300, ref: 21, min: .5, max: 1.05 }); const tick = t => b.o.g.children.forEach((g, i) => { g.position.y = Math.abs(Math.sin(t * (b.k > .2 ? 7 : 2.4) + i * 1.4)) * b.k; }); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); party.push(b); }
      const by = n => bins.find(b => b.n === n), see = b => ({ x: C.blocks[b.id].x, z: C.blocks[b.id].z + 3.4, y: 2, yaw: 0, dist: 14.5, pitch: .36 });
      const items = (lv === 1 ? v.map(n => ({ n, t: S.moi(n), html: num(n, 54) + dots(n, '🙂') })) : lv === 2 ? [{ n: v[2], t: S.nhieu(v[1]), html: num(`? &gt; ${v[1]}`, 54) }, { n: v[0], t: S.it(v[1]), html: num(`? &lt; ${v[1]}`, 54) }] : [{ n: v[0] + v[1], t: S.choHon(v[1]), html: num(`🍉${v[0]} + ${v[1]}`, 50) }, { n: v[0] - v[2], t: S.choKem(v[2]), html: num(`🍉${v[0]} − ${v[2]}`, 50) }]).map((o, i) => ({ ...o, bin: by(o.n).id, build: two(['#ff8fc7', '#8fd3ff'][i]) }));
      const tour = async () => { await m.say(T.thu); for (const b of bins) { m.shot(see(b)); await m.nap(900); await m.say(S.day(b.n), HOME[b.id].who); await m.nap(500); } m.shot(null); }, sai = (it, b) => (lv === 1 ? T.dem : lv === 2 ? (it.n === v[2] ? S.klon(b.n, v[1]) : S.kbe(b.n, v[1])) : it.n > v[0] ? S.them(v[0], v[1]) : S.bot(v[0], v[2]));
      await m.sort({ key: `thiep-${lv}-${v.join('-')}`, label: lv === 1 ? `Thiệp mời ${v.join(', ')} bạn` : lv === 2 ? `Nơi nhiều hơn, ít hơn ${v[1]} bạn` : `Chợ ${v[0]} bạn, nơi nhiều hơn ${v[1]}, nơi ít hơn ${v[2]}`, bins, items, ask: async again => { if (!again) await tour(); await m.say(lv === 1 ? T.dungSo : T.dungNoi); }, show: it => m.say(it.t),
        explain: (it, b) => [S.day(b.n), it.t], brief: (it, b) => [S.day(b.n), sai(it, b)],
        placed: async it => { const b = by(it.n), h = HOME[b.id], w = m.npc(h.who); m.shot(see(b)); b.lab.el.classList.add('ok'); soft(m.walk(b.o.x - 4.4, b.o.z + 2.6)); const c = m.prop(K.card('#ff8fc7'), P.x, 2.6, P.z, { shadow: false }); soft(c.move(b.o.x, 1.9, b.o.z + .6, 700, 1.5).then(() => { G.sfx('star'); b.k = .55; })); if (w) w.anim = 'cheer'; await m.nap(700); await m.say(h.yes, h.who); await m.nap(700); if (w) w.anim = 'idle'; b.k = .12; b.got = true; b.lab.remove(); m.shot(null); } });
      party.forEach(b => b.lab.remove()); ha.to = null; ha.x = X - 3.4; ha.z = Z + 4.4; await m.go('plaza', { say: T.ve, icon: '⛲' });
    }

    // ---------- GIỮA TRUYỆN: tấm thiệp phát sáng bay về, đốm sáng bay vụt đi
    const letter = K.lit(m.prop(K.card('#ffd84d'), X + 8, 9, Z - 5, { shadow: false, s: 1.25 }));
    await K.scene(m, { x: X, z: Z + 4.4, y: 2.3, dist: 13, pitch: .24 }, async () => {
      soft(m.walk(X + 3, Z + 6.4)); C.pal.spot = { x: X + 5, z: Z + 6.2 }; const sp = K.fly(m, K.spark, X + 8, 9.6, Z - 5, { s: .8, wob: .35 }); soft(sp.to(X + 1.1, 3, Z + 4, 2200, .5)); soft(m.tween(2200, u => { letter.g.rotation.z = Math.sin(u * PI * 5) * .35 * (1 - u); })); soft(letter.move(X - .1, 1, Z + 3.8, 2200, .5)); G.sfx('star');
      await m.say(T.bay); await m.nap(900); ha.yaw = PI / 2; await m.say(T.ten); sp.blink = true; await m.say(T.to, 'banbimat'); sp.blink = false; await sp.to(X + 1.8, 3.6, Z + 4, 350, .2); G.sfx('pop'); ha.anim = 'cheer'; soft(sp.to(X + 11, 8.5, Z - 9, 800, 1).then(() => sp.remove())); await m.say(T.vut); ha.anim = 'idle'; await m.say(T.loi); C.pal.spot = null;
    });
    back(); soft(letter.move(X - 3.6, .75, Z - 1.3, 700, 2)); m.prop(p => { for (const s of [-1, 1]) p.box(s * .5, 0, .1, .09, 1.1, .09, '#8a5a34', { rz: -s * .12 }); p.box(0, .72, .1, 1.7, .1, .3, '#8a5a34'); }, X - 3.6, 0, Z - 1.4);

    // ---------- 5. ĐÈN DẪN LỐI: xếp theo số
    {
      const v = pick(POOL.hang[lv]), down = lv === 3, seq = down ? [...v].reverse() : v, hid = down ? v[pick([1, 2])] : null, c = G.shuffle(COL.slice());
      await m.order({ key: `denloi-${down ? 'giam-' : ''}${seq.join('-')}`, label: `Xếp số ${down ? 'lớn tới bé' : 'bé tới lớn'}: ${seq.join(', ')}`, items: seq.map((n, i) => ({ n, pos: i, y: 3.5, html: n === hid ? num(`${n - 1} · ? · ${n + 1}`, 44) : lv === 1 ? num(n, 58) + dots(n, '🏮', 20) : num(n, 70), build: p => p.at(0, 0, -1.3, 0, stand(c[i], lv === 1 ? .6 + n * .06 : .95)) })),
        ask: down ? [T.giam, S.giua(hid)] : T.tang, explain: o => (down ? S.conLon : S.conBe)(o.n), brief: (o, p) => S.conLai(seq[p]),
        after: async () => { m.shot({ x: X + 7.5, z: Z + 9, y: 2, yaw: -.25, dist: 15, pitch: .3 }); soft(m.say(T.loiOk)); for (let i = 0; i < seq.length; i++) { const l = K.lit(m.prop(stand(c[i], .95, seq[i]), X + 12.7, 3, Z + 4.4 + i * 2.7)); G.sfx('star'); await l.move(X + 12.7, 0, Z + 4.4 + i * 2.7, 380); } await m.nap(1200); } });
    }

    // ---------- 6. (mức 2, 3) ĐÈN NHÁY: nhặt mọi số lớn hơn, hoặc mọi bảng ghi đúng
    const bulbs = () => [-1, 1].map(s => light(m.prop(K.string([s * PX, 8.4, PZ], [s * 15.4, 4.6, 15.2], 12, { kind: 'bulb', sag: 1 }), X, 0, Z, { shadow: false }))), bulbOn = async () => { m.shot({ x: X + 4, z: Z + 5, y: 4, yaw: -.5, dist: 22, pitch: .2 }); const b = bulbs(); b.forEach(K.lit); soft(m.tween(1800, u => b.forEach(o => { o.g.visible = u > .95 || Math.sin(u * 40) > -.2; }))); G.sfx('star'); };
    const rai = (...hang) => hang.flatMap((xs, k) => xs.map(x => ({ x: X + x + (Math.random() - .5) * .7, z: Z + (k ? 7.9 : 3.3) + Math.random() * .5 })));   // hai hàng so le, nhãn không đè nhau
    if (lv === 2) {
      const t = pick(POOL.nhat[2]), hi = G.shuffle(range(t + 1, 20)).slice(0, 4), lo = [t, ...G.shuffle(range(5, t - 1)).slice(0, 2)];
      await m.collect({ key: `nhat-hon-${t}`, spots: rai([-8, -2.7, 2.7, 8], [-5.4, 0, 5.4]), label: `Nhặt số lớn hơn ${t}`, items: [...hi, ...lo].map((n, i) => ({ n, ok: n > t, html: num(n, 52), build: K.lantern(COL[i % 6], 1.05) })), ask: S.nhat(t), explain: o => S.klon(o.n, t), brief: o => S.klon(o.n, t), after: async () => { await bulbOn(); await m.say([S.sau(t), T.sang]); } });
    } else if (lv === 3) {
      const l = G.shuffle(POOL.nhat[3]).slice(0, 5), its = l.map(([a, b], i) => { const ok = i < 3, flip = i % 2, [p1, p2] = flip ? [b, a] : [a, b], o = ok === !flip ? '>' : '<'; return { ok, p1, p2, o, html: num(`${p1} ${o === '>' ? '&gt;' : '&lt;'} ${p2}`, 46), build: K.lantern(COL[i], 1.05) }; });
      await m.collect({ key: 'bang-dung', spots: rai([-6.6, 0, 6.6], [-3.7, 3.7]), label: 'Bảng so sánh ghi đúng: ' + its.map(o => `${o.p1} ${o.o} ${o.p2}`).join(', '), items: its, ask: [T.dien, T.dien2, T.mieng], explain: o => S.ghi(o.p1, o.p2, o.o), brief: o => (o.o === '>' ? S.klon : S.kbe)(o.p1, o.p2), after: async () => { await bulbOn(); await m.say(T.sang); } });
    }

    // ---------- KẾT: bật thử đèn, cả phố vỗ tay, bé treo tấm thiệp ở chỗ đẹp nhất
    m.freeze(true); m.shot({ x: X, z: Z + 1.5, y: 4.4, yaw: 0, dist: 23, pitch: .2 }); C.pal.spot = { x: X + 2.4, z: Z + 7.4 }; soft(m.walk(X, Z + 7.4)); soft(m.npcTo(HA, X - 1.9, Z + 5.8, 9).then(() => { ha.yaw = .3; })); if (lv === 1) bulbs();
    const spots = [[-8.3, 3.8], [8.3, 3.8]]; party.filter(b => b.got).forEach((b, i) => { b.o.remove(); b.o = m.prop(crowd(b.n, HOME[b.id].kid, HOME[b.id].c), X + spots[i][0], 0, Z + spots[i][1], { shadow: false }); b.k = .15; });
    const pals = ['chuot', 'voi', 'ech', 'gautruc'].map((k, i) => K.guest(m, k, X + [-10.7, -5, 5, 10.7][i], Z + [6, .9, .9, 6][i]));
    soft(m.say(T.thuDen)); await K.night(m, 2200, .8); await m.nap(500);
    for (const l of lamps) { K.lit(l); G.sfx('pop'); await m.nap(60); } const hp = lamps.filter((l, i) => (l.x !== X || l.z !== Z) && (Math.abs(l.z - Z + 1.5) > .1 || i % 2)).map(l => [l.x, l.g.position.y + .5, l.z + .55, 2.4]); halo([...hp, ...hp.filter((_, i) => i % 3 === 0).map(([x]) => [x, .24, Z + .8, 5, 1])]);
    G.sfx('star'); party.forEach(b => { b.k = .5; }); pals.forEach(p => { p.anim = 'cheer'; }); ha.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .35); await m.say(T.oa, 'khach'); await m.nap(700); ha.anim = 'idle';
    // treo thiệp
    letter.g.visible = false; m.carry({ build: two('#ffd84d') }); K.lit({ g: P.held }); const fy = 3.05, fz = Z - .75; K.lit(m.prop(frame, X, fy, fz, { shadow: false })); m.shot({ x: X, z: Z + 1, y: 3.6, yaw: 0, dist: 15.5, pitch: .16 }); await m.walk(X, Z + 3.4); m.carry(null); letter.g.visible = true; letter.g.rotation.z = 0; letter.x = P.x; letter.z = P.z; letter.y0 = 2.8; soft(letter.move(X, fy, fz + .1, 1100, 1.6)); await m.say(T.treo); G.sfx('star'); halo([[X, fy + .7, fz - .35, 6.5]]);
    const sp = K.fly(m, K.spark, X + 9, 9, Z - 9, { s: 1.3 }); soft(sp.to(X + 3.4, 5.6, Z - 4.6, 1300, .6).then(() => { sp.blink = true; })); m.shot({ x: X, z: Z + 1.5, y: 4.2, yaw: 0, dist: 20.5, pitch: .18 }); await m.nap(1900);
  }

  const lines = (h, s) => {
    const o = new Set([...story(h, s), end, ...Object.values(T), ...Object.values(HOME).map(x => x.yes)]), add = (...l) => l.forEach(x => o.add(x)), A = POOL;
    for (const n of [...A.gom[1], ...A.gom[2]]) { add(S.can(n), S.toi(n)); } for (const [a, k] of A.gom[3]) add(S.dodo(a), S.xanh(k), S.giu(a, k), S.them(a, k));
    for (let n = 1; n <= 12; n++) add(S.gom(n)); for (let n = 0; n <= 9; n++) add(S.cotXanh(n)); for (const [a, k] of A.cot[2]) add(k > 0 ? S.hon(k) : S.kem(-k), k > 0 ? S.them(a, k) : S.bot(a, -k)); for (const [a, b] of A.cot[3]) add(S.hon(b - a), S.them(a, b - a));
    for (const lv of [1, 2]) for (const v of A.xe[lv]) { v.forEach(n => add(S.xe(n))); add(S.max(v[2]), S.min(v[0])); } for (const [a, b, r, x, y] of A.xe[3]) { [x, y].forEach(n => add(S.xe(n))); add(S.x1(a), S.x2(b), S.klon(x, a), S.kbe(y, b), S.lon(r, a), S.be(r, b)); }
    for (const v of A.nha[1]) v.forEach(n => add(S.day(n), S.moi(n))); for (const v of A.nha[2]) { v.forEach(n => add(S.day(n))); add(S.nhieu(v[1]), S.it(v[1]), S.klon(v[0], v[1]), S.klon(v[1], v[1]), S.kbe(v[2], v[1]), S.kbe(v[1], v[1])); } for (const [a, k, j] of A.nha[3]) { [a, a + k, a - j].forEach(n => add(S.day(n))); add(S.choHon(k), S.choKem(j), S.them(a, k), S.bot(a, j)); }
    for (const lv of [1, 2]) for (const v of A.hang[lv]) { v.slice(1).forEach(n => add(S.conBe(n))); v.slice(0, -1).forEach(n => add(S.conLai(n))); } for (const v of A.hang[3]) { v.slice(0, -1).forEach(n => add(S.conLon(n))); v.slice(1).forEach(n => add(S.conLai(n))); add(S.giua(v[1]), S.giua(v[2])); }
    for (const t of A.nhat[2]) { add(S.nhat(t), S.sau(t)); for (let n = 5; n <= t; n++) add(S.klon(n, t)); } for (const [a, b] of A.nhat[3]) add(S.ghi(a, b, '<'), S.ghi(b, a, '>'), S.kbe(a, b), S.klon(b, a));
    return [...o];
  };
  C.mission({ id: 'lehoi1', kid: 'bum', area: 'so', skill: 'so.sosanh', title: 'Trưởng ban lễ hội', icon: '🏮', giver: HA, levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

