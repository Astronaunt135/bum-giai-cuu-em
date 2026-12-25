// Nhiệm vụ "Robot mộng du" (thay trò Robot Nghe Lệnh): chú robot hết pin, ngủ gật trên ván trượt, chỉ trượt theo tấm lát mũi tên đặt THẲNG trên sân (mỗi tấm một bước, không có dải lệnh).
// Bé vác tấm lát đi đặt, giẫm cho tấm lát xoay, đi trước rải đường, in tấm lát bằng con dấu, đón robot ở chỗ dừng. Bí mật: pin cứ cạn vì trong ba lô có cún máy ăn vụng điện
(function () {
  const C = G.CITY, W = C.W, P = C.player, N = G.NUM, PI = Math.PI, K = '#2b2140', GOLD = '#ffd23f', WHO = 'nrobot', hyp = Math.hypot;
  const rnd = n => Math.floor(Math.random() * n), any = a => a[rnd(a.length)];
  // mũi tên chỉ theo màn hình: ry để vẽ, yaw để robot quay mặt
  const D = {
    U: { v: [0, -1], ry: 0, col: '#3d9dfa', t: 'lên', op: 'D', yaw: PI }, R: { v: [1, 0], ry: -PI / 2, col: '#ff8a1f', t: 'sang phải', op: 'L', yaw: PI / 2 },
    D: { v: [0, 1], ry: PI, col: '#35b352', t: 'xuống', op: 'U', yaw: 0 }, L: { v: [-1, 0], ry: PI / 2, col: '#f05fa5', t: 'sang trái', op: 'R', yaw: -PI / 2 },
  }, KEYS = Object.keys(D);

  // ---------- lời của trò cũ, giữ nguyên từng chữ
  const L = {
    way: 'Robot muốn tới cục pin. Con chọn mũi tên nào?', make: 'Con xếp mũi tên để robot đi tới cục pin nhé.', one: 'Mỗi mũi tên là một bước.',
    rocks: 'Có đá chặn đường. Con xếp lệnh cho robot đi vòng tới cục pin nhé.', key: 'Robot nhặt chìa khoá trước, rồi mới tới cánh cửa nhé.',
    listen: 'Con nghe lệnh, rồi chạm vào chỗ robot sẽ dừng lại nhé.', then: 'Sau đó,', red: 'Lệnh tô đỏ này chưa đúng.',
    rock: 'Ối, robot đụng tảng đá rồi! Mình phải đi vòng.', out: 'Ối, robot đi ra ngoài sân mất rồi!', far: 'Hết lệnh rồi mà robot chưa tới nơi.', past: 'Robot tới nơi rồi mà lại đi tiếp. Con bớt lệnh thừa nhé.',
    nokey: 'Cửa còn khoá. Robot phải nhặt chìa khoá trước.', long: 'Robot tới được rồi, nhưng vẫn còn đường ngắn hơn.',
    dirBad: 'Chỗ này sai hướng rồi. Mình đi thử lệnh đầu tiên nhé.', numBad: 'Chỗ này sai số bước rồi. Mình đi thử lệnh đầu tiên nhé.', go: 'Từ đây con đi tiếp nhé.',
    bug: 'Có một lệnh sai, nên robot không tới được cục pin. Con tìm lệnh sai nhé.', fixed: 'Mình sửa lệnh sai rồi. Con xem này!',
    short: 'Con tìm đường ngắn nhất, dùng ít mũi tên nhất nhé.', shortKey: 'Nhặt chìa khoá rồi tới cửa. Con dùng ít mũi tên nhất nhé.',
    loop2: 'Con đặt hai mũi tên. Robot sẽ làm đi làm lại ba lần để tới cục pin.', loop3: 'Con đặt ba mũi tên. Robot sẽ làm hai lần để tới cục pin.', loopWhy: 'Robot làm hết các lệnh, rồi quay lại làm từ lệnh đầu.',
    yes: 'Robot có pin rồi! Cảm ơn con.', yesKey: 'Có chìa khoá, cửa mở rồi!', yesShort: 'Con tìm được đường ngắn nhất rồi!', yesLoop: 'Chỉ vài lệnh lặp lại mà robot đi thật xa!', yesListen: 'Con nghe lệnh rất kỹ!',
    // ---- câu mới
    hand: 'Con lấy mũi tên, rồi đặt xuống sân nhé.', rot: 'Con giẫm lên mũi tên thì nó xoay.', walk: 'Con đi từng ô, mũi tên sẽ rải theo sau con.', stamp: 'Con dấu sẽ in lại các mũi tên của con.',
    vong: 'Robot cứ đi vòng tròn mãi rồi.', nap: 'Ơ, robot lại ngủ mất rồi. Pin đi đâu hết nhỉ?', slip: 'Robot ngủ mê, trượt ra phố mất rồi!', chase: 'Con chạy theo các mũi tên nhé.', here: 'Robot dừng ở Nhà Hát đây rồi!', bag: 'Kìa, ba lô của robot biết ngọ nguậy!',
    zip: 'Con tới gần, mở ba lô ra xem nhé.', pup: 'Gâu! Em là cún máy. Em ăn hết pin rồi, hức!', share: 'Bụng em đầy điện. Em chia cho robot nhé!', wake: 'Robot tỉnh hẳn rồi! Cả nhà cùng trượt nào!',
  };
  const END = 'Robot đầy pin rồi! Con ra lệnh từng bước giỏi lắm!';
  const points = d => `Mũi tên này chỉ ${D[d].t}.`, atSide = d => `Cục pin ở ${{ U: 'phía trên', D: 'phía dưới', L: 'bên trái', R: 'bên phải' }[d]} robot.`;
  const need = d => `Từ chỗ này, robot cần đi ${D[d].t}.`, cmd = (d, n) => `Đi ${D[d].t} ${N[n]} bước.`;

  // ---------- bản đồ B: { W, H, from, goal, key, rocks, rep, short }; ô = y * W + x (như trò cũ)
  const next = (B, p, d) => { const x = p % B.W + D[d].v[0], y = Math.floor(p / B.W) + D[d].v[1]; return x < 0 || y < 0 || x >= B.W || y >= B.H ? -1 : y * B.W + x; };
  const gap = (B, a, b) => Math.abs(a % B.W - b % B.W) + Math.abs(Math.floor(a / B.W) - Math.floor(b / B.W));
  const path = (B, a, b) => { const seen = { [a]: '' }, q = [a]; while (q.length) { const p = q.shift(); if (p === b) return [...seen[p]]; for (const d of G.shuffle([...KEYS])) { const n = next(B, p, d); if (n >= 0 && !B.rocks.includes(n) && seen[n] === undefined) { seen[n] = seen[p] + d; q.push(n); } } } return null; };
  const best = B => { if (B.key == null) return path(B, B.from, B.goal); const a = path({ ...B, rocks: [...B.rocks, B.goal] }, B.from, B.key), b = path(B, B.key, B.goal); return a && b && [...a, ...b]; };
  // đi tiếp từ các ô đã qua tới đích, không giẫm lại ô cũ (mỗi ô chỉ có một tấm lát); trả đường ngắn nhất hoặc null
  const finish = (B, cells, max = 11) => {
    const seen = new Set(cells), dfs = (p, key, left) => {
      if (p === B.goal && key) return left ? null : []; if ((key ? gap(B, p, B.goal) : gap(B, p, B.key) + gap(B, B.key, B.goal)) > left) return null;
      for (const d of G.shuffle([...KEYS])) { const n = next(B, p, d); if (n < 0 || seen.has(n) || B.rocks.includes(n) || (n === B.goal && !key)) continue; seen.add(n); const r = dfs(n, key || n === B.key, left - 1); seen.delete(n); if (r) return [d, ...r]; } return null;
    };
    const p = cells[cells.length - 1], key = B.key == null || cells.includes(B.key); for (let n = 0; n <= max; n++) { const r = dfs(p, key, n); if (r) return r; } return null;
  };
  // robot trượt theo tấm lát T = { ô: hướng } từ ô xuất phát (hoặc theo chuỗi prog). code: true | rock | out | nokey | far | past | vong | long
  const slide = (B, T, prog) => {
    const cells = [B.from], did = []; let p = B.from, key = B.key == null, hit = false, code = null;
    for (let i = 0; ; i++) {
      if (!prog && p === B.goal && key) { code = B.short && did.length > best(B).length ? 'long' : true; break; }
      const d = prog ? prog[i] : T[p]; if (!d) { code = p === B.goal && key ? true : hit ? 'past' : 'far'; break; } if (!prog && cells.indexOf(p) < cells.length - 1) { code = 'vong'; break; }
      did.push(d); const n = next(B, p, d), bad = n < 0 ? 'out' : B.rocks.includes(n) ? 'rock' : n === B.goal && !key ? 'nokey' : null; if (bad) { code = hit ? 'past' : bad; break; }
      p = n; cells.push(p); if (p === B.key) key = true; if (p === B.goal && key) hit = true;
    }
    return { code, cells, did, p };
  };
  const lay = (B, sol) => { const T = {}; let p = B.from; for (const d of sol) { T[p] = d; p = next(B, p, d); } return T; }, cellsOf = (B, prog) => prog.reduce((l, d) => [...l, next(B, l[l.length - 1], d)], [B.from]);
  const tryMap = (make, ok) => { for (;;) { const B = make(); if (B && ok(B)) return B; } }, spots = (n, k) => G.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k);
  const turns = s => s.filter((d, i) => i && d !== s[i - 1]).length;
  const open = (n, t) => tryMap(() => { const [from, goal] = spots(12, 2); return { W: 4, H: 3, from, goal, rocks: [], key: null }; }, B => { const line = B.from % 4 === B.goal % 4 || Math.floor(B.from / 4) === Math.floor(B.goal / 4); return gap(B, B.from, B.goal) === n && line === !t; });
  const sauLung = B => B.key != null && B.key === B.from - 5;   // ngay sau lưng robot thì bị robot che mất
  const rocky = (n, m, o = {}) => tryMap(() => { const [from, goal, key, ...rocks] = spots(20, 3 + (o.rocks || 5)); return { W: 5, H: 4, from, goal, rocks, key: o.key ? key : null, short: o.short }; }, B => {
    if (sauLung(B) || B.goal === B.from - 5) return false; const s = best(B); if (!s || s.length < n || s.length > m) return false; const f = finish(B, [B.from], s.length); if (!f) return false;
    if (o.key) return path(B, B.from, B.goal).length < s.length && turns(f) > 0; if (o.short) return s.length > gap(B, B.from, B.goal);
    const a = [...s].sort(), b = [...a].reverse(); return slide(B, null, a).code !== true && slide(B, null, b).code !== true;
  });
  const loopy = (m, rep) => tryMap(() => {
    const a = any(['L', 'R']), b = any(['U', 'D']), sol = G.shuffle(m === 2 ? [a, b] : [a, a, b]), B = { W: 5, H: 4, from: rnd(20), rocks: [], rep, sol, key: null }, way = [B.from];
    for (let i = 0; i < m * rep; i++) { const p = next(B, way[i], sol[i % m]); if (p < 0) return null; way.push(p); } B.goal = way[way.length - 1]; B.rocks = spots(20, 20).filter(p => !way.includes(p)).slice(0, 4); return B;
  }, B => slide(B, null, rep3(B.sol, B.rep)).code === true), rep3 = (u, n) => Array.from({ length: n }, () => u).flat();
  // đúng một tấm lát xoay nhầm, không phải tấm đầu, không quay ngược về ô vừa qua
  const buggy = n => { for (;;) { const B = rocky(n, n), sol = finish(B, [B.from]), k = 1 + rnd(n - 1), bad = any(KEYS.filter(x => x !== sol[k] && x !== D[sol[k - 1]].op)), T = lay(B, sol); T[cellsOf(B, sol)[k]] = bad; if (slide(B, T).code !== true) return { B, sol, T }; } };
  // nghe lệnh: chỗ dừng đúng và hai chỗ nhầm (nhầm hướng, nhầm số bước)
  const heard = k => {
    const end = (B, seg) => seg.reduce((p, [d, m]) => { for (let i = 0; i < m && p >= 0; i++) p = next(B, p, d); return p; }, B.from); let seg, spot;
    const B = tryMap(() => ({ W: 5, H: 4, from: rnd(20), rocks: [], key: null, goal: null }), B => {
      seg = []; for (let i = 0; i < k; i++) seg.push([any(KEYS.filter(d => !i || (d !== seg[i - 1][0] && d !== D[seg[i - 1][0]].op))), 1 + rnd(3)]); const e = end(B, seg); if (e < 0 || e === B.from) return false; spot = [{ p: e, ok: true }];
      const cand = G.shuffle(seg.flatMap(([d, m], i) => [[D[d].op, m, 'dirBad'], [d, m + 1, 'numBad'], [d, m - 1, 'numBad']].map(([a, b, why]) => ({ why, p: end(B, seg.map((x, j) => (j === i ? [a, b] : x))) }))));
      for (const why of ['dirBad', 'numBad', 'numBad']) { const x = cand.find(q => q.why === why && q.p >= 0 && q.p !== B.from && !spot.some(s => s.p === q.p)); if (x && spot.length < 3) spot.push(x); } return spot.length === 3;
    }); return { B, seg, spot };
  };

  // ---------- hình
  const tile = (d, st) => p => {
    p.soft(0, 0, 0, 2.55, .16, 2.55, { on: '#ffc400', bad: '#ff2d4a' }[st] || K, { b: .07 }); p.soft(0, .03, 0, st ? 2.12 : 2.3, .18, st ? 2.12 : 2.3, st === 'bad' ? '#ffc2cb' : st ? '#fff3b8' : '#ffffff', { b: .07 });
    p.at(0, .22, 0, D[d].ry, q => { for (const [g, y, c] of [[.12, 0, K], [0, .035, D[d].col]]) { q.box(0, y, .5, .62 + g * 2, .03, .86 + g * 2 - (g ? .12 : 0), c, { flat: 1 }); q.roof(0, y + .015, .1 + g, 1.7 + g * 3.4, 1 + g * 2.1, .03, c, { rx: -PI / 2, flat: 1 }); } });
  };
  const pin = p => { p.cyl(0, 0, 0, .62, 1.5, '#6fd04a', { seg: 14 }); p.cyl(0, 1.5, 0, .26, .22, '#c9d3e0', { seg: 10 }); p.cyl(0, 0, 0, .65, .3, K, { seg: 14 }); p.cyl(0, 1.2, 0, .65, .14, K, { seg: 14 }); p.at(0, .4, .6, 0, q => { q.box(.1, .3, 0, .2, .46, .07, GOLD, { rz: -.45 }); q.box(-.08, 0, 0, .2, .46, .07, GOLD, { rz: -.45 }); q.box(0, .28, 0, .5, .14, .07, GOLD); }); };
  const rock = p => { p.ball(0, .55, 0, 1, '#8f8aa3', { seg: 7, sy: .9 }); p.ball(.55, .35, .4, .55, '#a8a3bc', { seg: 6 }); p.ball(-.6, .3, .35, .48, '#7d7892', { seg: 6 }); p.ball(-.1, 1.3, .1, .4, '#6cc95a', { seg: 7, sy: .35 }); };
  const keyP = p => { p.cyl(0, 0, 0, .75, .16, '#7a5fd0', { seg: 16 }); p.at(0, .3, 0, 0, q => { q.ring(0, 1.25, 0, .4, .14, GOLD, { seg: 16 }); q.box(0, 0, 0, .2, .9, .2, GOLD); for (const y of [.02, .3]) q.box(.25, y, 0, .36, .17, .2, GOLD); }); };
  const door = p => { p.at(0, 0, -1, 0, q => { for (const s of [-1, 1]) q.box(s * 1.12, 0, 0, .3, 2.1, .5, '#8a4f2a'); q.box(0, 2.1, 0, 2.54, .34, .56, '#8a4f2a'); q.ball(0, 2.55, 0, .26, GOLD, { seg: 8 }); }); }, leafP = p => { p.box(.96, 0, 0, 1.92, 2.08, .2, '#e8894a'); for (const x of [.5, 1.42]) p.box(x, .25, .1, .6, 1.55, .06, '#f5a869'); p.cyl(.96, .95, .1, .24, .12, GOLD, { rx: PI / 2, seg: 10 }); p.box(.96, .82, .2, .08, .22, .06, K); };
  const board = p => { p.soft(0, .16, 0, 1.15, .14, 1.9, '#ff5d6c', { b: .06 }); p.box(0, .27, 0, .3, .03, 1.7, GOLD); for (const s of [-1, 1]) for (const z of [-.6, .6]) p.cyl(s * .5, .14, z, .14, .16, K, { rz: -s * PI / 2, seg: 9 }); };
  const ear = (p, s) => { p.ball(s * .32, .95, 0, .17, '#ff7a6b', { seg: 8, sy: 1.5, rz: -s * .3 }); };
  const packP = p => { p.soft(0, 0, 0, 1.1, 1, .7, '#8a6be0', { b: .2 }); p.soft(0, .1, -.36, .75, .5, .16, '#b59bff', { b: .06 }); p.box(0, .72, -.36, .9, .07, .05, GOLD); p.ball(.45, .7, -.38, .09, GOLD, { seg: 6 }); for (const s of [-1, 1]) ear(p, s); };
  const pup = p => {
    for (const s of [-1, 1]) for (const z of [-.42, .4]) p.cyl(s * .36, 0, z, .14, .45, '#8fa3bd', { seg: 8 }); p.ball(0, .85, 0, .72, '#ffe14d', { seg: 14, sz: 1.15, top: '#fff7bd' }); p.ring(0, .85, 0, .73, .06, '#ff7a6b', { seg: 16 });
    p.soft(0, 1.15, .72, 1.02, .85, .78, '#dfe8f3', { b: .2 }); p.soft(0, 1.38, 1.08, .8, .4, .1, '#26335f', { b: .04 }); for (const s of [-1, 1]) { p.ball(s * .2, 1.6, 1.15, .1, '#8dffb0', { seg: 8 }); p.ball(s * .58, 1.62, .66, .2, '#ff7a6b', { seg: 8, sy: 1.7, rz: s * .35 }); } p.soft(0, 1.16, 1.12, .42, .26, .26, '#ffffff', { b: .09 }); p.ball(0, 1.38, 1.26, .09, K, { seg: 7 });
    for (let i = 0; i < 4; i++) p.ball(0, 1 + i * .16, -.8 - i * .1, .09, i % 2 ? '#8fa3bd' : K, { seg: 6 }); p.box(0, 1.62, -1.2, .26, .24, .14, '#ff7a6b'); for (const s of [-1, 1]) p.box(s * .07, 1.84, -1.2, .05, .16, .05, GOLD);
  };
  const stampP = n => p => { p.soft(0, 0, 0, 2.3, .4, 2.3, '#5c49b8', { b: .1 }); p.cyl(0, .4, 0, .4, 1.1, '#ffb52e', { seg: 12, r2: .3 }); p.ball(0, 1.75, 0, .52, '#ff5d6c', { seg: 12 }); for (let i = 0; i < n; i++) p.ball((i - (n - 1) / 2) * .62, .32, 1.1, .24, '#5fc9f3', { seg: 9 }); };
  const bulbs = on => p => { for (const s of [-1, 1]) { p.cyl(s * 10.6, 0, 0, .14, 5.2, '#7a5236', { seg: 7 }); p.ball(s * 10.6, 5.3, 0, .28, GOLD, { seg: 8 }); } for (let i = 0; i < 19; i++) { const u = (i + 1) / 10 - 1, y = 3.6 + u * u * 1.5; p.ball(u * 10.4, y, 0, on ? .34 : .24, on ? ['#ff5d6c', '#ffd23f', '#5cc54a', '#5fc9f3', '#b48cff'][i % 5] : '#a9a3b8', { seg: 7, flat: on }); if (i < 18) { const v = (i + 2) / 10 - 1, y2 = 3.6 + v * v * 1.5, L = hyp(1.04, y2 - y); p.box((u + v) * 5.2, (y + y2) / 2 + .2, 0, L, .05, .05, K, { rz: Math.atan2(y2 - y, 1.04) }); } } };
  const GIFTS = ['⭐', '🎁', '🍎', '🐱', '🌵', '🎈'];

  async function steps(m, lv) {
    const R = C.blocks.robot, H = C.blocks.music; let live = true, told = {}; m.clean(() => { live = false; });
    const tw = (ms, f) => m.tween(ms, u => { if (live) f(u); }), frozen = v => { if (v) { if (!P.frozen) C.freeze(true); } else while (P.frozen) C.freeze(false); };
    const once = (k, a, b = []) => { const r = told[k] ? b : a; told[k] = 1; return r; };

    // ---- chú Bíp Bốp ngủ gật trên ván trượt, tay giơ ra trước; nhân vật thật tạm ẩn
    const npc = C.who(WHO); npc.hidden = true; m.clean(() => { npc.hidden = false; });
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, bot = m.prop(board, npc.x, 0, npc.z), v = C.villager(npc.def.look), pack = mesh(packP), hung = mesh(q => q.at(0, 0, 0, 0, keyP, .55)); v.g.position.y = .3; { const h = new window.THREE.Group(); h.position.y = .3; h.add(v.g); bot.g.add(h); }
    pack.position.set(0, .75, -.72); v.g.add(pack); hung.position.set(.75, .5, .3); hung.visible = false; bot.g.add(hung); bot.g.scale.setScalar(.86); bot.sleep = true; bot.fat = 1;
    const tick = t => { const n = C.who(WHO); v.pose(bot.sleep ? (n.talking ? 'talk' : 'idle') : bot.anim || 'cheer', t); if (bot.sleep) { v.J.armL.rotation.x = v.J.armR.rotation.x = -1.35 + Math.sin(t * 2) * .06; v.J.head.rotation.x = .22 + Math.sin(t * 1.6) * .08; } const w = Math.sin(t * 1.3) > .45 ? 1 : .12; pack.rotation.z = Math.sin(t * 19) * .13 * w; pack.scale.setScalar(bot.fat * (1 + Math.sin(t * 23) * .04 * w)); }; W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
    const face = d => { bot.g.rotation.y = D[d].yaw; }, put = (x, z) => { bot.x = x; bot.z = z; bot.g.position.set(x, bot.y0, z); };

    // ---- sân ô vuông, tấm lát, robot trượt
    const yard = (b, B, o = {}) => {
      const S = o.S || 3, cz = b.z + (o.cz == null ? 6 : o.cz), pos = p => ({ x: b.x + (p % B.W - (B.W - 1) / 2) * S, z: cz + (Math.floor(p / B.W) - (B.H - 1) / 2) * S }), all = [], add = (f, p, y = .14, q) => { const a = pos(p), r = m.prop(f, a.x, y, a.z, q); all.push(r); return r; }, F = { shadow: false };
      all.push(m.prop(p => { p.soft(0, 0, 0, B.W * S + .5, .1, B.H * S + .5, '#a9714a', { b: .04 }); for (let i = 0; i < B.W * B.H; i++) { const x = i % B.W, y = Math.floor(i / B.W); p.box((x - (B.W - 1) / 2) * S, .03, (y - (B.H - 1) / 2) * S, S - .14, .1, S - .14, (x + y) % 2 ? '#ffe3b3' : '#fff4dc', { flat: 1 }); } }, b.x, 0, cz, F));
      B.rocks.forEach(p => add(rock, p)); const T = {}, art = {}, gate = B.key != null, goal = B.goal == null ? null : add(pin, B.goal, .14, { s: gate ? .72 : 1 }), kp = gate && add(keyP, B.key); let leaf = null;
      if (gate) { add(door, B.goal, .14, F); const a = pos(B.goal); leaf = m.prop(leafP, a.x - .96, .14, a.z - .7, F); all.push(leaf); goal.g.visible = false; }
      const ring = add(p => p.ring(0, .22, 0, 1.2, .1, '#ff3d7f', { rx: PI / 2, seg: 26 }), B.from, .16, F), beat = t => { const s = 1 + Math.sin(t * 6) * .08; ring.g.scale.set(s, 1, s); }; ring.g.visible = false; W.ticks.add(beat); m.clean(() => W.ticks.delete(beat));
      const Y = { B, S, T, pos, add, all, goal, p: B.from, key: !gate,
        set(p, d, st, spin) { if (art[p]) { art[p].remove(); delete art[p]; } if (!d) { delete T[p]; return; } T[p] = d; const g = art[p] = add(tile(d, st), p, .12, F); if (spin) tw(240, u => { g.g.rotation.y = PI / 2 * (1 - u); }).catch(() => {}); },
        look(p, st) { if (T[p]) Y.set(p, T[p], st); }, clear() { Object.keys(T).forEach(p => Y.set(+p)); }, calm() { Object.keys(T).forEach(p => Y.look(+p)); }, load(X) { Y.clear(); for (const p in X) Y.set(+p, X[p]); },
        ring(p) { ring.g.visible = p != null; if (p != null) { const a = pos(p); ring.g.position.x = a.x; ring.g.position.z = a.z; } },
        home() { const a = pos(B.from); Y.p = B.from; put(a.x, a.z); bot.g.rotation.y = 0; Y.key = !gate; hung.visible = false; if (kp) kp.g.visible = true; },
        async step(d) {
          const n = next(B, Y.p, d), a = pos(Y.p), z = { x: a.x + D[d].v[0] * S, z: a.z + D[d].v[1] * S }; face(d);
          if (n < 0 || B.rocks.includes(n) || (gate && n === B.goal && !Y.key)) { await bot.move(a.x + (z.x - a.x) * .36, 0, a.z + (z.z - a.z) * .36, 260); G.sfx('wrong'); Y.look(Y.p, 'bad'); await bot.move(a.x, 0, a.z, 320, .5); await m.nap(250); return false; }
          Y.look(Y.p, 'on'); G.sfx('pop'); if (n === B.goal && Y.key && Y.win) eat(); await bot.move(z.x, 0, z.z, 460); Y.p = n; if (n === B.key && !Y.key) { Y.key = true; kp.g.visible = false; hung.visible = true; G.sfx('star'); await m.nap(200); } return true;
        },
        async run(prog) { Y.home(); await m.nap(200); for (const d of prog) if (!await Y.step(d)) return false; return true; },
        kill() { W.ticks.delete(beat); all.forEach(r => r.remove()); hung.visible = false; } };
      // cục pin nhảy vào ba lô, ba lô phồng thêm; có cửa thì cánh cửa mở ra trước
      const eat = () => { if (Y.ate) return; Y.ate = true; const a = pos(B.goal); (async () => { if (gate) { goal.g.visible = true; G.sfx('correct'); await tw(420, u => { leaf.g.rotation.y = -u * 1.9; }); } await goal.move(a.x, 3.2, a.z, 380, .4); await goal.move(a.x, 1.6, a.z - .5, 260); goal.remove(); G.sfx('star'); bot.fat += .09; })().catch(() => {}); };
      Y.home(); return Y;
    };
    const joy = async line => { bot.sleep = false; const t = m.say(line); t.catch(() => {}); await tw(900, u => { bot.g.position.y = bot.y0 + Math.abs(Math.sin(u * PI * 2)) * .8; bot.g.rotation.y = u * PI * 2; }); await t; bot.sleep = true; };
    const base = b => ({ x: b.x, z: b.z + 9.6 }), SHOT = { z: -1.9, y: 1, dist: 23.5, pitch: .95 }, aside = b => { C.pal.spot = { x: b.x + 10.2, z: b.z + 1.4 }; };
    // chỉ tính khi bé DỪNG trong ô: chạy ngang qua bằng cần lái thì bỏ qua
    const feet = f => async s => { const t = C.now, inn = () => hyp(P.x - s.x, P.z - s.z) < s.r; while (inn() && P.v > 1.4 && C.now - t < 4) await m.nap(40); if (inn()) f(s); }, FLAT = { pad: false, y: -.5, r: 1.42 };

    // chỗ bắt đầu sai: đi được tới ô thứ k là còn cứu được, từ đó phải đi hướng d
    const stuck = (B, r, fix) => {
      if (fix) { const cs = cellsOf(B, fix); let k = 0; while (k < r.cells.length && r.cells[k] === cs[k] && r.did[k] === fix[k]) k++; return { k, cells: cs, d: fix[k] }; }
      const n = B.short ? best(B).length : 99; for (let k = r.cells.length - 1; k >= 0; k--) { const cs = r.cells.slice(0, k + 1); if (new Set(cs).size <= k) continue; const c = finish(B, cs, B.short ? n - k : 11); if (c && c.length) return { k, cells: cs, d: c[0] }; } return { k: 0, cells: [B.from], d: finish(B, [B.from])[0] };
    };

    // ---- TỰ LÀM trên sân. mode: 'lay' vác tấm lát đi đặt | 'rot' giẫm cho xoay | 'walk' đi trước, tấm lát rải theo | 'loop' đặt vài tấm, con dấu in lại
    const tiles = async (b, B, mode, o) => {
      const Y = yard(b, B, o.yard), sol = o.sol || (B.rep ? B.sol : finish(B, [B.from], B.short ? best(B).length : 11)), cs = cellsOf(B, sol), max = B.rep ? sol.length : 99, start = o.T, st = {}, cell = {}; let hand = null, trail = [B.from], shown = false, seal = null;
      const res = () => { if (!B.rep) return slide(B, Y.T); const u = []; let p = B.from; while (u.length < max && Y.T[p] && p >= 0) { u.push(Y.T[p]); p = next(B, p, Y.T[p]); } return { ...slide(B, null, rep3(u, B.rep)), u }; };
      const take = d => { hand = d; if (d) m.carry({ build: p => p.at(0, 0, .1, 0, q => { tile(d)(q); }, .62) }); else m.carry(null); }, hold = () => { if (P.held && hand) P.held.rotation.y = 0; }; W.ticks.add(hold); m.clean(() => W.ticks.delete(hold));
      const mark = () => { if (mode === 'rot') return Y.ring(null); if (mode === 'walk') return Y.ring(trail[trail.length - 1]); const r = res(); Y.ring(B.rep ? (r.u.length < max && r.code !== 'rock' && r.code !== 'out' ? cellsOf(B, r.u).pop() : null) : r.code === 'far' ? r.p : null); };
      const drag = () => { const X = {}; for (let i = 0; i + 1 < trail.length; i++) X[trail[i]] = KEYS.find(d => next(B, trail[i], d) === trail[i + 1]); for (const p of Object.keys(Y.T)) if (!X[p]) Y.set(+p); for (const p in X) if (Y.T[p] !== X[p]) Y.set(+p, X[p]); mark(); };
      const all = X => { if (mode === 'walk') { trail = [B.from]; while (X[trail[trail.length - 1]] && trail.length < 20) trail.push(next(B, trail[trail.length - 1], X[trail[trail.length - 1]])); drag(); } else { Y.load(X); mark(); } };
      const press = p => {
        if (mode === 'rot') { const d = KEYS[(KEYS.indexOf(Y.T[p]) + 1) % 4]; Y.set(p, d, null, true); return; }
        if (mode === 'walk') {
          const i = trail.indexOf(p); if (i >= 0) { trail = trail.slice(0, i + 1); drag(); G.sfx('tap'); return; } const e = trail[trail.length - 1];
          if (e === B.goal) { G.sfx('wrong'); if (B.key != null && !trail.includes(B.key)) { trail.pop(); drag(); m.say(L.nokey).catch(() => {}); } return; }   // tới cửa mà chưa có chìa: lùi một ô để bé đi tiếp được
          for (const d of KEYS) { const l = []; let q = e; while ((q = next(B, q, d)) >= 0 && !B.rocks.includes(q) && !trail.includes(q)) { l.push(q); if (q === p) { trail.push(...l); drag(); G.sfx('star'); return; } if (q === B.goal) break; } } G.sfx('wrong'); return;
        }
        if (!hand) { G.sfx('wrong'); KEYS.forEach(d => { st[d].cls('glow', true); setTimeout(() => st[d].off || st[d].cls('glow', false), 1200); }); return; }
        if (Y.T[p] === hand) Y.set(p); else if (!Y.T[p] && Object.keys(Y.T).length >= max) return G.sfx('wrong'); else { Y.set(p, hand); G.sfx('star'); } mark();
      };
      // in lại cụm tấm lát bằng con dấu, mỗi lượt một lần cộp
      const stampRun = async () => {
        const { u } = res(), prog = rep3(u, B.rep), way = [B.from]; for (const d of prog) { const n = next(B, way[way.length - 1], d); if (n < 0 || B.rocks.includes(n)) break; way.push(n); }
        Y.home(); for (let r = 0; r < B.rep; r++) {
          if (r && u.length) { const seg = way.slice(r * u.length, (r + 1) * u.length); if (!seg.length) break; const a = Y.pos(seg[0]), hx = seal.x, hz = seal.z; await seal.move(a.x, .4, a.z, 420, 2); G.sfx('correct'); seg.forEach((p, i) => { if (!Y.T[p]) Y.set(p, u[i]); }); await seal.move(hx, 0, hz, 420, 2); }
          for (const d of u) if (!await Y.step(d)) return;
        }
      };
      const go = async () => { if (B.rep) return stampRun(); await Y.run(slide(B, Y.T).did); };
      await m.make({
        key: o.key, label: o.label, at: base(b), shot: { ...SHOT, ...(o.shot || {}) }, okAt: o.okAt || [10.3, .4],
        build(api) {
          aside(b); const at = p => { const a = Y.pos(p); return [a.x - api.at.x, a.z - api.at.z]; };
          if (mode === 'lay' || mode === 'loop') ['U', 'L', 'R', 'D'].forEach((d, i) => { st[d] = api.pad(-10.3, -8.1 + i * 3, '', feet(() => { take(d); G.sfx('tap'); }), { ...FLAT, r: 1.5, build: p => { for (let k = 0; k < 2; k++) p.soft(k % 2 * .07, k * .17, 0, 2.5, .15, 2.5, k % 2 ? '#e9e2f7' : '#cfc4ea', { b: .06 }); p.at(0, .34, 0, 0, tile(d)); } }); });
          for (let p = 0; p < B.W * B.H; p++) if (!B.rocks.includes(p) && (mode !== 'rot' || start[p]) && (mode === 'rot' || mode === 'walk' || p !== B.goal)) cell[p] = api.pad(...at(p), '', feet(() => press(p)), FLAT);
          if (B.rep) seal = api.prop(stampP(B.rep), 10.3, 0, -3.6); if (start) Y.load(start); mark();
        },
        check: () => { const r = res(); return r.code; },
        // những tấm lát đã đúng thì giữ lại
        reset: () => { take(null); Y.home(); if (B.rep) { Y.clear(); mark(); return; } if (mode === 'rot') { Y.calm(); return; } const r = slide(B, Y.T), s = r.code === true ? null : stuck(B, r), X = {}; if (s) for (let i = 0; i < s.k; i++) X[s.cells[i]] = r.did[i]; all(X); },
        async solve(fast) {
          take(null); if (fast) return all(lay(B, sol)); shown = Y.win = true; if (mode !== 'rot') { Y.clear(); Y.ring(null); trail = cs.slice(); } Y.home(); if (B.rep) { for (let i = 0; i < sol.length; i++) { Y.set(cs[i], sol[i]); G.sfx('pop'); await m.nap(450); } return stampRun(); }
          for (let i = 0; i < sol.length; i++) { if (Y.T[cs[i]] !== sol[i]) { Y.set(cs[i], sol[i], null, mode === 'rot'); await m.nap(450); } await Y.step(sol[i]); }
        },
        wrong() { const on = cs.slice(0, sol.length); let X, k = 0; do { X = lay(B, sol); if (mode === 'walk') { if (B.key != null && Math.random() < .5) { const w = path(B, B.from, B.goal); if (!cellsOf(B, w).includes(B.key)) { X = lay(B, w); continue; } } delete X[on[on.length - 1 - rnd(2)]]; } else X[any(on)] = any(KEYS); } while (((B.rep ? slide(B, null, rep3(on.map(p => X[p]), B.rep)) : slide(B, X)).code === true) && k++ < 200); if (k > 199) X = {}; if (B.rep) Y.load(X); else all(X); },
        ask: again => m.say(again ? o.again || o.ask : o.ask),
        async explain(code) {
          take(null); Y.ring(null); await go(); await m.say(L[code]); if (B.rep) return m.say(L.loopWhy); if (code === 'long') return; const s = stuck(B, slide(B, Y.T), mode === 'rot' && sol), a = Y.pos(s.cells[s.k]); Y.calm(); await bot.move(a.x, 0, a.z, 300);
          if (Y.T[s.cells[s.k]]) { Y.look(s.cells[s.k], 'bad'); await m.say(L.red); } await m.say(need(s.d));
        },
        brief: code => m.say(L[code]),
        after: async () => { take(null); Y.ring(null); Y.win = true; if (mode === 'rot' && o.fixed) await m.say(L.fixed); if (!shown) await go(); await joy(o.yes || L.yes); },
        // cho máy thử chạm: các trạm còn phải bước vào
        di: () => { const l = []; if (mode === 'rot') { cs.forEach((p, i) => { if (i < sol.length) for (let d = Y.T[p]; d !== sol[i]; d = KEYS[(KEYS.indexOf(d) + 1) % 4]) l.push(cell[p]); }); return l; } if (mode === 'walk') { let k = 0; while (k < trail.length && trail[k] === cs[k]) k++; if (k < trail.length) l.push(cell[trail[k - 1]]); for (; k < cs.length; k++) l.push(cell[cs[k]]); return l; }
          const extra = Object.keys(Y.T).find(p => !cs.slice(0, sol.length).includes(+p)); if (B.rep && extra) { if (hand !== Y.T[extra]) l.push(st[Y.T[extra]]); l.push(cell[extra]); return l; } let h = hand; sol.forEach((d, i) => { if (Y.T[cs[i]] === d) return; if (h !== d) l.push(st[d]); h = d; l.push(cell[cs[i]]); }); return l; },
      }); W.ticks.delete(hold); if (seal) seal.remove(); Y.kill();
    };

    // ---- CHỌN tấm lát đúng hướng, bước lên là nó bay tới chân robot
    const wayQ = async b => {
      const B = open(2, 0), d = best(B)[0], Y = yard(b, B, { S: 2.7, cz: 3.2 }), side = any(KEYS.filter(k => k !== d && k !== D[d].op));
      await m.choose({
        key: 'huong-' + d, label: `Chọn mũi tên ${D[d].t}`, at: { x: b.x, z: b.z + 13.4 }, shot: { x: b.x, z: b.z + 5.6, y: 1, dist: 21, pitch: .92 }, gap: 5.4, options: [d, D[d].op, side].map(k => ({ k, ok: k === d, pad: false, y: -.5, build: tile(k) })),
        ask: () => m.say(L.way), explain: async o => { await m.say(points(o.k)); await m.say(atSide(d)); },
        after: async o => { const s = W.pads.find(x => x.o === o), c = [B.from, next(B, B.from, d)], f = c.map(() => m.prop(tile(d), s.x, .1, s.z, { shadow: false })); s.pad.g.visible = false; await Promise.all(f.map((g, i) => { const a = Y.pos(c[i]); return g.move(a.x, .12, a.z, 700 + i * 250, 2.4); })); f.forEach((g, i) => { g.remove(); Y.set(c[i], d); }); Y.win = true; await Y.run([d, d]); await joy(L.yes); },
      }); Y.kill();
    };

    // ---- NGHE lệnh, vác cục pin tới đúng ô robot sẽ dừng
    const listenQ = async (b, k) => {
      const { B, seg, spot } = heard(k), Y = yard(b, B), icon = G.shuffle([...GIFTS]), a = base(b), back = () => m.walk(b.x, a.z + 4.4), ORD = ['#ff9fc4', '#8fd3ff', '#b7ec9c'];
      if (hyp(P.x - b.x, P.z - a.z) > 16) await m.go(a); frozen(true); C.noCar = true; m.shot({ x: b.x, z: a.z + SHOT.z, y: 1, yaw: 0, dist: 23.5, pitch: .95 }); aside(b); await back(); await m.nap(900);   // máy quay đứng yên rồi mới đọc trái, phải
      const read = async i => { for (; i < seg.length; i++) await m.say(i ? [L.then, cmd(...seg[i])] : cmd(...seg[i])); }, leg = async (i, say) => { if (say) await m.say(cmd(...seg[i])); for (let j = 0; j < seg[i][1]; j++) { Y.set(Y.p, seg[i][0]); await Y.step(seg[i][0]); } }, again = () => { Y.clear(); Y.home(); };
      await m.sort({
        key: 'nghe-' + k, label: `Nghe ${k} lệnh, đoán chỗ robot dừng`, skill: 'kn.nghe',
        bins: spot.map((s, i) => ({ id: 'o' + i, why: s.why, at: Y.pos(s.p), pad: false, y: -.5, build: p => { p.cyl(0, .12, 0, 1.15, .1, K, { seg: 24 }); p.cyl(0, .16, 0, 1.05, .1, ORD[i], { seg: 24, flat: 1 }); p.sign(0, .29, .85, icon[i], { w: 1.7, h: 1.7, bg: 'none', board: false, rx: -PI / 2 }); } })), items: [{ bin: 'o0', build: p => p.at(0, 0, 0, 0, pin, .75) }],
        ask: async () => { W.pads.forEach(s => { if (/^o\d$/.test(s.o.id)) s.r = 1.42; }); again(); await m.say(L.listen); await read(0); },
        explain: async (it, o) => { await m.say(L[o.why]); await back(); again(); await leg(0, true); await m.say(L.go); await read(1); },
        brief: async () => { await back(); again(); for (let i = 0; i < k; i++) await leg(i, true); },
        after: async () => { const e = Y.pos(spot[0].p), g = m.prop(pin, P.x, 2.4, P.z, { s: .8 }); await g.move(e.x, .2, e.z, 350, .6); again(); if (hyp(P.x - e.x, P.z - e.z) < 3) await back(); for (let i = 0; i < k; i++) await leg(i); await g.move(e.x, 3.2, e.z, 300); g.remove(); G.sfx('star'); bot.fat += .09; await joy(L.yesListen); },
      }); Y.kill();
    };

    // ---- robot ngủ mê trượt ra phố, qua đường tới Nhà Hát; bé chạy theo mũi tên trên đường
    const town = async () => {
      frozen(true); m.shot({ x: R.x, z: R.z + 8, y: 1.6, yaw: 0, dist: 17, pitch: .5 }); put(R.x, R.z + 9); await m.say(L.slip); const way = [['D', R.x, R.z + 20.5], ['L', R.x - 20.5, R.z + 20.5], ['D', R.x - 20.5, H.z + 11], ['R', H.x - 3, H.z + 11]], art = way.map(([, x, z], i) => (way[i + 1] ? m.prop(tile(way[i + 1][0], 'on'), x, .05, z, { shadow: false, s: 1.5 }) : null));
      m.shot(null); frozen(false); for (let i = 0; i < way.length; i++) { const [d, x, z] = way[i]; face(d); G.sfx('pop'); const mv = bot.move(x, i < 3 ? .35 : 0, z, i ? 2600 : 1700); mv.catch(() => {}); await m.go({ x, z }, { say: i ? null : L.chase, icon: '🤖', r: 3.4 }); await mv; }
      art.forEach(g => g && g.remove()); frozen(true); m.shot({ x: H.x, z: H.z + 7, y: 1.6, yaw: 0, dist: 19, pitch: .6 }); await m.nap(700); await m.say(L.here); frozen(false);
    };

    // ---- kết: ba lô mở ra, cún máy chia điện cho robot, cả nhà trượt vòng quanh dưới dây đèn
    const finale = async () => {
      const cx = H.x, cz = H.z + 5; frozen(true); put(cx, cz); bot.g.rotation.y = 0; bot.fat = 1.55; let lamp = m.prop(bulbs(false), cx, 0, H.z + .6, { shadow: false }); C.pal.spot = { x: cx + 5, z: cz + 3.4 }; m.shot({ x: cx, z: cz, y: 1.8, yaw: 0, dist: 14.5, pitch: .4 }); await m.walk(cx - 5, cz + 5); await tw(500, u => { bot.g.rotation.y = u * PI * .72; }); await m.say(L.bag); frozen(false);
      await m.go({ x: cx + 1.2, z: cz + 2.8 }, { say: L.zip, icon: '🎒', r: 1.8 }); frozen(true); await m.walk(cx - 3.2, cz + 2.6); P.yaw = 1.8; G.sfx('win'); const dog = m.prop(pup, cx + .8, 1, cz + .8, { s: .9 }); pack.visible = false; const bag = m.prop(p => { p.soft(0, 0, 0, 1.2, .5, .8, '#8a6be0', { b: .16 }); p.box(0, .48, 0, 1, .04, .6, K); }, cx - 1.9, 0, cz - 1.2, { ry: .4 });
      await dog.move(cx + 3, 0, cz + 1.6, 750, 2.2); G.burst(innerWidth / 2, innerHeight * .4); bot.g.rotation.y = .5; tw(1500, u => { const s = 1 + Math.abs(Math.sin(u * PI * 3)) * .12; dog.g.scale.set(.9 * s, .9 * s, .9 * s); dog.g.position.y = dog.y0 + Math.abs(Math.sin(u * PI * 3)) * .4; }).catch(() => {}); await m.say(L.pup, 'cun');
      // dây điện từ đuôi cún sang robot, từng đốm sáng chạy qua
      dog.g.rotation.y = .5; const dots = []; const talk = m.say(L.share, 'cun'); talk.catch(() => {}); for (let i = 0; i < 6; i++) { const g = m.prop(p => { p.ball(0, 0, 0, .24, '#fff27a', { seg: 8, flat: 1 }); p.ball(0, 0, 0, .15, '#ffffff', { seg: 6, flat: 1 }); }, dog.x, 1.4, dog.z, { shadow: false }); dots.push(g); g.move(cx, 1.4, cz + .5, 620, 1.1).then(() => { g.remove(); G.sfx('pop'); }).catch(() => {}); await m.nap(230); } await talk;
      bot.sleep = false; lamp.remove(); lamp = m.prop(bulbs(true), cx, 0, H.z + .6, { shadow: false }); G.sfx('win'); bag.remove(); const RX = 6.6, RZ = 3.9, zc = H.z + 7.4, n = 14; Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI; return m.prop(p => { p.soft(0, 0, 0, 2.1, .14, 1.7, '#ffc400', { b: .06 }); p.soft(0, .03, 0, 1.8, .15, 1.4, [D.U, D.R, D.D, D.L][i % 4].col, { b: .06 }); p.at(.1, .2, 0, -PI / 2, q => { q.roof(0, 0, 0, 1.1, .75, .03, '#ffffff', { rx: -PI / 2, flat: 1 }); q.box(0, -.015, .35, .42, .03, .7, '#ffffff', { flat: 1 }); }); }, cx + Math.cos(a) * RX, 0, zc + Math.sin(a) * RZ, { shadow: false, ry: -Math.atan2(Math.cos(a) * RZ, -Math.sin(a) * RX) }); });
      m.shot({ x: cx, z: zc - 1, y: 2, yaw: 0, dist: 19.5, pitch: .6 }); C.pal.spot = { x: cx, z: zc + .6 }; const mine = m.prop(p => p.at(0, 0, 0, 0, board, .85), P.x, 0, P.z), say = m.say(L.wake); say.catch(() => {}); P.anim = 'cheer'; C.pal.anim = 'cheer';
      await tw(6500, u => { [bot, dog, null].forEach((g, i) => { const a = PI * .9 + u * PI * 4 - i * .75, x = cx + Math.cos(a) * RX, z = zc + Math.sin(a) * RZ, y = Math.atan2(-Math.sin(a) * RX, Math.cos(a) * RZ); if (g) { g.g.position.set(x, g.y0 + .15, z); g.g.rotation.y = y; } else { P.x = x; P.z = z; P.yaw = y; mine.g.position.set(x, mine.y0 + .1, z); mine.g.rotation.y = y; } }); });
      await say; G.burst(innerWidth / 2, innerHeight * .35); P.anim = 'idle'; C.pal.anim = null; mine.remove(); put(cx + 2.6, zc - .4); bot.g.rotation.y = -.2; dog.g.position.set(cx - 2.6, dog.y0, zc - .4); dog.g.rotation.y = .3; await m.walk(cx - .2, zc + 3); m.shot({ x: cx, z: zc - .4, y: 2, yaw: 0, dist: 14.5, pitch: .42 });
    };

    // ---- các câu, đúng thứ tự ba mức của trò cũ
    const go = (b, n, t, mode, ask, x = {}) => { const B = open(n, t); return tiles(b, B, mode, { key: (t ? 're-' : 'thang-') + n, label: `Xếp ${n} bước ${t ? 'có rẽ' : 'thẳng'}`, ask, again: [L.make, L.one], ...x, ...(mode === 'rot' ? twist(B) : {}) }); };
    const twist = B => { const sol = finish(B, [B.from]), T = lay(B, sol), cs = cellsOf(B, sol), keep = rnd(sol.length); sol.forEach((d, i) => { if (i !== keep) T[cs[i]] = KEYS[(KEYS.indexOf(d) + 2 + rnd(2)) % 4]; }); return { sol, T }; };
    const da = (b, n) => tiles(b, rocky(n, n), 'lay', { key: 'da-' + n, label: `Xếp ${n} bước tránh đá`, ask: once('lay', [L.rocks, L.hand], [L.rocks]), again: [L.rocks, L.hand] });
    const chia = (b, n) => tiles(b, rocky(n, n, { key: 1, rocks: 4 }), 'walk', { key: 'chia-' + n, label: `Nhặt chìa khoá rồi tới cửa, ${n} bước`, ask: once('walk', [L.key, L.walk], [L.key]), again: [L.key, L.walk], yes: L.yesKey });
    const bug = (b, n) => { const q = buggy(n); return tiles(b, q.B, 'rot', { ...q, fixed: true, key: 'loi-' + n, label: `Tìm lệnh sai trong ${n} lệnh`, ask: once('rot', [L.bug, L.rot], [L.bug]), again: [L.bug, L.rot] }); };
    const loop = (b, k, r) => tiles(b, loopy(k, r), 'loop', { key: `lap-${k}x${r}`, label: `Lặp ${k} lệnh ${r} lần`, ask: once('loop', [L['loop' + k], L.stamp], [L['loop' + k]]), again: [L['loop' + k], L.stamp], yes: L.yesLoop });
    await m.walk(R.x - 3, R.z + 14);   // vào giữa sân trước, để câu đầu khỏi bắt bé tự tìm chỗ
    if (lv === 1) { await wayQ(R); await m.say(L.nap); await go(R, 2, 0, 'lay', [L.make, L.hand]); await go(R, 3, 0, 'rot', [L.make, L.rot], { again: [L.make, L.rot] }); await town(); await go(H, 2, 1, 'walk', [L.make, L.walk], { again: [L.make, L.walk] }); await go(H, 3, 1, 'lay', [L.make, L.one]); }
    if (lv === 2) { await listenQ(R, 2); await m.say(L.nap); await da(R, 4); await chia(R, 4); await town(); await listenQ(H, 3); await da(H, 5); await chia(H, 5); }
    if (lv === 3) {
      await bug(R, 4); await m.say(L.nap); await loop(R, 2, 3); await tiles(R, rocky(5, 6, { short: 1, rocks: 6 }), 'lay', { key: 'ngan', label: 'Tìm đường ngắn nhất tránh đá', ask: [L.short, L.hand], yes: L.yesShort }); await town();
      await bug(H, 5); await loop(H, 3, 2); await tiles(H, rocky(6, 6, { short: 1, key: 1, rocks: 5 }), 'walk', { key: 'ngan-chia', label: 'Đường ngắn nhất có nhặt chìa khoá', ask: [L.shortKey, L.walk], yes: L.yesShort });
    }
    await finale();
  }

  C.C_ROBOT = { open, rocky, loopy, buggy, heard, finish, best, slide, lay, cellsOf, rep3 };   // để thử phần sinh câu
  C.mission({
    id: 'c_robot', kid: 'bum', thay: 'q_robot', area: 'kn', skill: 'kn.kehoach', title: 'Robot mộng du', icon: '🛹', giver: WHO, levels: 3, total: [5, 6, 6],
    story: (h, s) => `${h} ơi, ${s} ơi! Mình là robot sắp hết pin. Mình chỉ đi theo mũi tên thôi. Giúp mình với!`, end: END, steps,
    lines: () => [...Object.values(L), ...KEYS.flatMap(d => [points(d), atSide(d), need(d), ...[1, 2, 3].map(n => cmd(d, n))])],
  });
})();


// Nhiệm vụ "Đốc công sơn đường" (c_robotve): robot cầm bút sơn khổng lồ. Bé giẫm tay điều khiển bằng gạch, đứng lướt trên lưng robot, soi hàng biển lệnh; nét sơn dày hiện ra ngay từng đoạn.
// Vẽ xong là có tay đua Sóc chạy xe trên đúng hình đó. Bất ngờ: cái mũ đua nhọn hoắt của Sóc chính là nắp bút robot đánh mất từ đầu.
(function () {
  const C = G.CITY, W = C.W, P = C.player, PI = Math.PI, hyp = Math.hypot, K = '#2b2140', PEN = '#2f7bff', SUN = '#ffd23f', CREAM = '#fff6e2', CHALK = '#ffd48a', BOARD = '#565b7d';
  const G0 = .1, PAINT = ['#ff4f8b', '#35b6ff', '#5fdc4e', '#ff8a2b', '#b07bff'], one = a => a[Math.floor(Math.random() * a.length)], any = (a, n) => G.shuffle([...a]).slice(0, n);
  const D = { U: { v: [0, -1], c: '#4aa8ff', t: 'lên trên', yaw: PI }, R: { v: [1, 0], c: '#ff9a3d', t: 'sang phải', yaw: PI / 2 }, D: { v: [0, 1], c: '#4fc46a', t: 'xuống dưới', yaw: 0 }, L: { v: [-1, 0], c: '#f277b6', t: 'sang trái', yaw: -PI / 2 } };

  // ---------- lời của trò cũ (nguyên văn) và lời mới
  const S = {
    copy: 'Con ra lệnh cho robot vẽ hình này nhé.', step: 'Mỗi mũi tên vẽ một nét.', off: 'Tới đây nét vẽ bị lệch.', miss: 'Hình còn thiếu nét.', more: 'Robot vẽ thừa nét rồi.',
    guess: 'Robot vẽ ra hình nào?', trace: 'Mình cho robot vẽ thử nhé.', here: 'Lệnh ở đây chưa đúng.', loop: 'Con đặt vài lệnh thôi, robot sẽ tự lặp lại.', rep2: 'Robot làm hai lần.', rep3: 'Robot làm ba lần.',
    bug: 'Có một lệnh sai. Con tìm giúp robot nhé.', fine: 'Tới lệnh này nét vẽ vẫn đúng.', late: 'Nét vẽ lệch từ trước rồi.', fixed: 'Mình sửa lệnh này nhé.', yes: 'Robot vẽ giống hệt rồi!',
  }, END = 'Robot thành hoạ sĩ rồi! Con ra lệnh giỏi lắm!', GOAL = { 2: 'Hình khó hơn một chút nhé.', 3: 'Thử thách đây! Mình dùng lệnh lặp lại nhé.' };
  const M = {
    job: 'Con làm đốc công, chỉ cho robot vẽ nhé!', cap: 'Ơ, nắp bút của mình bay đâu mất rồi?', pad: 'Con bước lên mũi tên nào, robot vẽ theo mũi tên đó.', undo: 'Muốn xoá một nét, con bước vào mũi tên vòng.',
    surf: 'Con đứng trên lưng robot, nghe lệnh rồi lái nhé.', dots: 'Con bước sang chấm trắng thì robot vẽ một nét.', row: 'Robot sẽ đi theo hàng mũi tên này.', bad: 'Con bước tới mũi tên bị sai nhé.', call: 'Reng reng! Trường Vui cũng muốn có hình vẽ.', ride: 'Con lái xe đi trước, robot vẽ theo sau nhé.',
    hat: 'Bíp! Mũ của bạn là nắp bút của mình kìa!', soc: 'Ôi, tớ tưởng là mũ đua xe đấy!', keep: 'Bạn cứ đội đi. Mình còn muốn vẽ nữa mà!', race: 'Mình cùng đua trên hình con vẽ nào!',
  };
  const story = h => [`${h} ơi, sân gara trống trơn, xe không biết chạy ở đâu.`, M.job], hello = h => `${h} ơi, mình là robot cầm bút. Mình chỉ vẽ theo mũi tên thôi!`;
  const need = d => `Chỗ này robot cần đi ${D[d].t}.`, cmd = d => `Đi ${D[d].t}.`;

  // ---------- kho hình và luật so hình, y như trò cũ: giống nhau là cùng tập nét
  const L1 = ['RRD', 'DRR', 'RDR', 'DDR', 'RDD', 'DRU', 'RDL', 'URR'], L2 = ['RDRD', 'DRUR', 'RRDL', 'DDRU', 'RDLU', 'RRDLL', 'DDRRU', 'RDRDR', 'RRDLLU', 'DDRUUL'], LOOP = [['RD', 3], ['RU', 3], ['RUR', 2], ['RRD', 2], ['DDR', 2], ['URD', 2], ['LD', 3]];
  const go = (q, d) => [q[0] + D[d].v[0], q[1] + D[d].v[1]], walk = s => [...s].reduce((p, d) => [...p, go(p[p.length - 1], d)], [[0, 0]]), edge = (a, b) => [a, b].map(q => q.join()).sort().join(' '), edges = s => { const p = walk(s); return p.slice(1).map((q, i) => edge(p[i], q)); };
  const setOf = e => [...new Set(e)].sort().join('|'), same = (a, b) => setOf(edges(a)) === setOf(edges(b)), clean = s => { const e = edges(s); return new Set(e).size === e.length; };
  const box = s => { const p = walk(s), xs = p.map(q => q[0]), ys = p.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; };
  const look = s => { const b = box(s), p = walk(s).map(q => [q[0] - b.x, q[1] - b.y]); return setOf(p.slice(1).map((q, i) => edge(p[i], q))); };       // hình nhìn bằng mắt, không kể chấm bắt đầu
  // hai hình nhiễu: đổi đúng một lệnh, nhìn phải khác hẳn nhau
  const alt = (s, rep) => { const out = [], seen = [look(s.repeat(rep))]; for (const i of G.shuffle([...s].map((_, k) => k))) for (const d of G.shuffle([...'URDL'])) { const x = (s.slice(0, i) + d + s.slice(i + 1)).repeat(rep), b = box(x); if (out.length < 2 && clean(x) && b.w < 5 && b.h < 5 && !seen.includes(look(x))) { out.push(x); seen.push(look(x)); } } return out; };
  const heard = n => { let s, b; do { s = Array.from({ length: n }, () => one('URDL')).join(''); b = box(s); } while (!clean(s) || b.w > 3 || b.h > 2 || new Set(s).size < 2); return s; };
  const broken = s => { let k, b; do { k = 1 + Math.floor(Math.random() * (s.length - 1)); b = s.slice(0, k) + one('URDL') + s.slice(k + 1); } while (b[k] === s[k] || !clean(b) || same(b, s)); return { k, b }; };
  // các lệnh còn phải làm để từ `prog` ra đúng hình; null: đã vẽ lệch
  const rest = (prog, full) => { const E = edges(full), f = p => { const e = edges(p); if (!clean(p) || e.some(x => !E.includes(x))) return null; if (e.length === E.length) return ''; for (const d of 'RDUL') { const r = f(p + d); if (r != null) return d + r; } return null; }; return f(prog); };
  const okLen = (prog, full) => { let i = prog.length; while (rest(prog.slice(0, i), full) == null) i--; return i; };

  // ---------- hình khối
  const arrow = (p, d, y, s = 1, c = D[d].c) => p.at(0, y, 0, D[d].yaw, q => { const T = q.T, f = (k, h, col, up) => { const g = new T.ExtrudeGeometry(new T.Shape([[-.36, -1], [.36, -1], [.36, 0], [.95, 0], [0, 1.1], [-.95, 0], [-.36, 0]].map(a => new T.Vector2(a[0] * k, a[1] * k))), { depth: h, bevelEnabled: false }).rotateX(PI / 2).rotateY(0); q.raw(g, 0, up, 0, 1, 1, 1, col, { flat: 1 }); }; f(1.17, .1, K, .1); f(1, .12, c, .2); }, s);
  const capHat = (p, y, s = 1) => p.at(0, y, 0, 0, q => { q.cyl(0, 0, 0, .34, .62, PEN, { r2: .27, seg: 14 }); q.cyl(0, 0, 0, .37, .13, SUN, { seg: 14 }); q.cyl(0, .6, 0, .27, .1, '#1d56c4', { r2: .16, seg: 12 }); q.box(.36, .1, 0, .07, .52, .12, SUN); }, s);
  const robot = p => {
    for (const s of [-1, 1]) { for (const z of [-.42, .48]) { p.cyl(s * .62 - .14, .36, z, .36, .28, K, { rz: -PI / 2, seg: 14 }); p.cyl(s * .62 + (s > 0 ? .12 : -.18), .36, z, .18, .06, SUN, { rz: -PI / 2, seg: 10 }); } p.ball(s * .7, 1.28, .25, .19, SUN, { seg: 8 }); }
    p.soft(0, .3, 0, 1.05, .6, 1.5, '#ff7a45', { b: .18 }); p.soft(0, .84, .12, 1.3, .92, 1, CREAM, { b: .24 }); p.soft(0, 1, .58, 1, .56, .12, '#26335f', { b: .05 });
    for (const s of [-1, 1]) { p.ball(s * .24, 1.33, .66, .13, '#8df0ff', { seg: 10, sy: 1.15 }); p.ball(s * .42, 1.12, .65, .07, '#ff8fab', { seg: 6 }); p.box(s * .07, 1.1, .655, .11, .05, .03, '#8df0ff', { rz: s * .4 }); }
    p.disc(0, .1, .42, '#ff7a45', 1.8, { seg: 18 }); p.cyl(.45, 1.7, .3, .035, .32, K, { seg: 5 }); p.ball(.45, 2.06, .3, .11, '#ff4d5e', { seg: 7 });
    // cây bút sơn khổng lồ, đầu bút chạm đất, không có nắp
    p.cone(0, .02, -.78, .2, .5, '#26335f', { rx: PI, seg: 10 }); p.cone(0, .02, -.78, .24, .5, K, { seg: 10 }); p.cyl(0, .42, -.78, .25, 1.75, CREAM, { seg: 14 }); p.cyl(0, .5, -.78, .275, .3, PEN, { seg: 14 }); p.cyl(0, 1.5, -.78, .275, .12, SUN, { seg: 14 }); p.cyl(0, 2.1, -.78, .27, .22, PEN, { seg: 14 }); p.box(0, 1.1, -.52, .7, .2, .3, SUN);
  };
  // tay đua Sóc: cái mũ nhọn là nắp bút
  const racer = p => {
    for (const s of [-1, 1]) for (const z of [-.5, .55]) p.cyl(s * .46 - .1, .22, z, .23, .2, K, { rz: -PI / 2, seg: 10 }); p.soft(0, .16, 0, .84, .34, 1.7, '#ff4d5e', { b: .13 }); p.box(0, .48, .55, .26, .04, .5, CREAM); p.box(0, .5, -.78, .95, .1, .2, SUN);
    p.ball(0, .7, -.12, .27, '#b8693a', { seg: 9 }); p.ball(0, 1.14, -.05, .33, '#c9773f', { seg: 12 }); p.ball(0, 1.04, .2, .16, '#ffe6c4', { seg: 8 }); p.ball(0, 1.1, .35, .055, K, { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .13, 1.22, .25, .06, K, { seg: 7 }); p.ball(s * .15, 1.24, .3, .02, '#ffffff', { seg: 4 }); p.ball(s * .27, 1.4, -.08, .1, '#b8693a', { seg: 7, sy: 1.4 }); p.ball(s * .22, .74, .16, .09, '#c9773f', { seg: 6 }); }
    p.ball(0, .85, -.62, .28, '#d98a4e', { seg: 9, sy: 1.5 }); p.ball(0, 1.3, -.78, .24, '#e9a468', { seg: 9 }); capHat(p, 1.38, .82);
  };
  const strip = (p, a, b, w, y, h, c) => { const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, L = hyp(a.x - b.x, a.z - b.z); p.box(x, y, z, a.z === b.z ? L : w, h, a.z === b.z ? w : L, c, { flat: 1 }); for (const q of [a, b]) p.cyl(q.x, y, q.z, w / 2, h, c, { seg: 14, flat: 1 }); };
  const dot0 = (p, q, k) => { p.cyl(q.x, .14, q.z, .5 * k, .07, K, { seg: 18, flat: 1 }); p.cyl(q.x, .17, q.z, .4 * k, .07, '#3ddc68', { seg: 18, flat: 1 }); };

  // ---------- sân vẽ: w x h ô, mỗi ô s; tâm (cx, cz). show: hình phấn làm mẫu (null: giấu)
  const ground = (m, full, cx, cz, w, h, s, show) => {
    const b = box(full), ox = Math.floor((w - b.w) / 2) - b.x - w / 2, oy = Math.floor((h - b.h) / 2) - b.y - h / 2, loc = q => ({ x: (q[0] + ox) * s, z: (q[1] + oy) * s }), inn = q => q[0] + ox >= -w / 2 && q[0] + ox <= w / 2 && q[1] + oy >= -h / 2 && q[1] + oy <= h / 2;
    const g = m.prop(p => {
      p.soft(0, 0, 0, w * s + 1.7, .08, h * s + 1.7, SUN, { b: .03 }); p.soft(0, .01, 0, w * s + 1.35, .1, h * s + 1.35, BOARD, { b: .03 }); for (let i = 0; i <= w; i++) for (let j = 0; j <= h; j++) p.cyl((i - w / 2) * s, .08, (j - h / 2) * s, .13, .05, '#a9aecb', { seg: 8, flat: 1 });
      if (show) { const q = walk(full).map(loc); q.slice(1).forEach((a, i) => strip(p, q[i], a, .86, .1, .025, CHALK)); } dot0(p, loc([0, 0]), 1);
    }, cx, G0, cz, { shadow: false });
    return { s, inn, pos: q => { const a = loc(q); return { x: cx + a.x, z: cz + a.z }; }, remove: () => g.remove() };
  };

  // ---------- robot vẽ trên sân Y. push trả false nếu ra khỏi sân. col(i): màu nét thứ i
  const painter = (m, Y, o = {}) => {
    const k = o.k || 1, w = .62 * (o.k ? Y.s / 2.4 : 1), a0 = Y.pos([0, 0]), bot = o.bot || m.prop(robot, a0.x, G0 + .06, a0.z, { s: k * .92 }), col = o.col || (() => PAINT[0]); let prog = '', segs = [], q = Promise.resolve(), gen = 0;
    const V = { bot, free: false, get prog() { return prog; }, end: () => walk(prog).pop() }, put = (x, z) => { if (V.free) return; bot.g.position.x = bot.x = x; bot.g.position.z = bot.z = z; };
    const job = f => { const g = gen; q = q.then(() => (g === gen ? f(() => g === gen) : null)).catch(() => {}); return q; };
    const seg = (c, d, i, u) => { const a = Y.pos(c), r = m.prop(p => { p.box(0, 0, Y.s / 2, w, .13, Y.s, col(i)); for (const z of [0, Y.s]) p.cyl(0, 0, z, w / 2, .13, col(i), { seg: 14 }); p.box(-w * .2, .13, Y.s / 2, w * .16, .012, Y.s * .8, '#ffffff', { flat: 1 }); }, a.x, G0 + .12 + i * .002, a.z, { ry: D[d].yaw, shadow: false }); r.g.scale.z = u; segs.push(r); return r; };
    V.wait = () => m.guard(q); m.clean(() => { gen++; });      // thoát giữa chừng thì bỏ mọi nét còn đang xếp hàng
    V.push = (d, ms = 420) => {
      const c = V.end(), n = go(c, d), i = prog.length, a = Y.pos(c), b = Y.pos(n), turn = () => { if (!V.free) bot.g.rotation.y = D[d].yaw; };
      if (Y.inn && !Y.inn(n)) { job(on => { turn(); G.sfx('wrong'); return m.tween(300, u => { const e = Math.sin(u * PI) * .3; on() && put(a.x + D[d].v[0] * e, a.z + D[d].v[1] * e); }); }); return false; }
      prog += d; job(on => { turn(); const r = seg(c, d, i, .02); G.sfx('pop'); return m.tween(ms, u => { if (!on()) return; r.g.scale.z = Math.max(.02, u); put(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u); }); }); return true;
    };
    V.pop = (ms = 260) => { if (!prog) return; const d = prog.slice(-1); prog = prog.slice(0, -1); const a = Y.pos(V.end()), b = Y.pos(go(V.end(), d)); job(on => { const r = segs.pop(); return m.tween(ms, u => { if (!on() || !r) return; r.g.scale.z = Math.max(.02, 1 - u); put(b.x + (a.x - b.x) * u, b.z + (a.z - b.z) * u); if (u >= 1) r.remove(); }); }); };
    V.set = s => { gen++; q = Promise.resolve(); segs.splice(0).forEach(r => r.remove()); prog = ''; for (const d of s) { seg(V.end(), d, prog.length, 1); prog += d; } const e = Y.pos(V.end()); put(e.x, e.z); if (!V.free) bot.g.rotation.y = s ? D[s.slice(-1)].yaw : 0; };
    V.joy = () => { m.tween(1000, u => { bot.g.position.y = bot.y0 + Math.abs(Math.sin(u * PI * 3)) * .8; bot.g.rotation.y = u * PI * 2; }).catch(() => {}); };
    V.kill = () => { V.set(''); if (!o.bot) bot.remove(); };
    // mũi tên vàng nhấp nháy: chỗ này cần đi hướng nào
    V.tip = d => { const a = Y.pos(V.end()), t = m.prop(p => arrow(p, d, 0, k * .8, SUN), a.x + D[d].v[0] * Y.s * .55, G0 + .3, a.z + D[d].v[1] * Y.s * .55, { shadow: false }), f = n => { t.g.scale.setScalar(1 + Math.sin(n * 8) * .13); }; W.ticks.add(f); const off = () => { W.ticks.delete(f); t.remove(); }; m.clean(off); return off; };
    return V;
  };

  // ---------- dùng hình thật: Sóc lái xe đúng theo nét. Bậc thang thì nhảy tưng tưng, hình khép kín thì chạy một vòng rồi đậu vào giữa
  const drive = async (m, Y, s, k = 1) => {
    const p = walk(s).map(Y.pos), stairs = s.length > 3 && [...s].every((d, i) => !i || d !== s[i - 1]) && new Set(s).size === 2, shut = edge(walk(s).pop(), [0, 0]) === edge([0, 0], [0, 0]), c = m.prop(racer, p[0].x, G0 + .22, p[0].z, { s: k * .95 }), y0 = c.g.position.y;
    try {
      c.g.rotation.y = D[s[0]].yaw; G.sfx('star'); await m.tween(260, u => { c.g.scale.setScalar(k * .95 * (.2 + u * .8)); });
      for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; c.g.rotation.y = D[s[i - 1]].yaw; if (stairs) G.sfx('pop'); await m.tween(stairs ? 300 : 230, u => { c.g.position.set(a.x + (b.x - a.x) * u, y0 + (stairs ? Math.sin(u * PI) * .9 : 0), a.z + (b.z - a.z) * u); }); }
      const e = p[p.length - 1], xs = p.map(a => a.x), zs = p.map(a => a.z), t = shut ? { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 } : e, r = c.g.rotation.y; G.sfx('correct');
      await m.tween(700, u => { c.g.position.set(e.x + (t.x - e.x) * u, y0 + Math.sin(u * PI) * .7, e.z + (t.z - e.z) * u); c.g.rotation.y = r + (PI * 2 - r) * u; }); await m.nap(500);
    } finally { c.remove(); }
  };

  // ---------- hàng biển lệnh dựng đứng trên một thanh ray
  const signs = (m, s, x, z, gap, rep, k = 1) => {
    const n = s.length + (rep ? 1 : 0), at = i => x + (i - (n - 1) / 2) * gap, rail = m.prop(p => { p.box(0, 0, 0, n * gap - .3, .14, .4, K); p.cyl(-n * gap / 2 + .1, 0, 0, .42, .22, '#3ddc68', { seg: 16 }); }, x, 0, z, { shadow: false });
    const face = (p, f) => { p.cyl(0, .1, 0, .1, .7, '#8b8fb0', { seg: 7 }); const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().makeRotationX(PI / 2 - .75).setPosition(0, 1.15, .1)); p.soft(0, -.1, 0, 1.62, .16, 1.62, K, { b: .06 }); p.soft(0, -.02, 0, 1.44, .12, 1.44, CREAM, { b: .05 }); f(p); p.M = old; };
    const mk = (d, i) => m.prop(p => face(p, q => arrow(q, d, .08, .58)), at(i), .05, z, { s: k }), T = [...s].map(mk); if (rep) T.push(m.prop(p => face(p, q => q.sign(0, .13, .62, '🔁' + rep, { w: 1.4, h: 1.15, bg: 'none', board: false, rx: -PI / 2 })), at(n - 1), .05, z, { s: k }));
    return { at, hop: i => m.tween(380, u => { T[i].g.position.y = T[i].y0 + Math.sin(u * PI) * .8; }).catch(() => {}), swap: (i, d) => { T[i].remove(); T[i] = mk(d, i); }, kill: () => { rail.remove(); T.forEach(t => t.remove()); } };
  };

  async function steps(m, lv) {
    let B = C.blocks.garage, hue = 0, told = 0, rode = 0; const made = [], ink = () => hue++ % PAINT.length, keepPic = (s, i) => made.push([s, PAINT[i]]);
    const yes = async (V, Y, s, k) => { V.joy(); await Promise.all([m.say(S.yes), drive(m, Y, s, k)]); };

    const near = async () => { C.freeze(true); await m.walk(B.x, B.z + 10); };       // về giữa sân trước, kẻo chỗ đứng câu sau xa quá thì khung lại bắt bé tự tìm đường
    // ---------- 1. TAY ĐIỀU KHIỂN BẰNG GẠCH: giẫm mũi tên nào, robot vẽ ngay nét đó. rep: làm mẫu một lượt, robot tự lặp
    const lead = async (s, rep = 1) => {
      await near(); const full = s.repeat(rep), E = edges(full), max = rep > 1 ? s.length : s.length + 1, h = ink(), nth = told++, X = B.x, Z = B.z, at = { x: X - 7.1, z: Z + 6.4 };
      const Y = ground(m, full, X + 4.7, Z + 6.1, 5, 4, 2.35, true), V = painter(m, Y, { col: i => PAINT[(h + (rep > 1 ? Math.floor(i / s.length) : 0)) % PAINT.length] }), keys = {}; let back, cross, tip = null;
      const code = () => { const a = V.prog.repeat(rep); return same(a, full) ? (a.length > full.length ? 'more' : true) : edges(a).some(e => !E.includes(e)) ? 'off' : 'miss'; }, good = () => (rep > 1 ? [...V.prog].findIndex((d, i) => d !== s[i]) : okLen(V.prog, full)), keep = () => { const g = good(); return V.prog.slice(0, g < 0 ? V.prog.length : g); }, left = () => (keep() === V.prog ? (rep > 1 ? s.slice(V.prog.length) : rest(V.prog, full)) : null);
      let sign = null; if (rep > 1) sign = m.label(`<div class="CT-c item">🔁${rep}</div>`, () => ({ x: V.bot.g.position.x, y: 3.2, z: V.bot.g.position.z }), { far: 300, ref: 20, min: .6, max: .9 });
      await m.make({
        at, okAt: [8.6 + 7.1, 7.2], shot: { x: 7.1, z: .9, y: .6, dist: 24, pitch: .98 }, skill: rep > 1 ? 'rb.lap' : 'rb.lenh', key: `${rep > 1 ? 'lap' : 've'}-${s}${rep > 1 ? 'x' + rep : ''}`, label: rep > 1 ? `Lặp ${s.length} lệnh ${rep} lần để vẽ` : `Ra ${s.length} lệnh vẽ hình`,
        build(api) {
          C.pal.spot = { x: X - 9.8, z: Z + 6.2 }; cross = api.prop(p => { p.soft(0, 0, 0, 9.9, .1, 3.7, K, { b: .04 }); p.soft(0, 0, 0, 3.7, .1, 9.7, K, { b: .04 }); p.disc(0, 0, .85, '#7a80a8', .13, { seg: 20 }); }, 0, .06, 4.4, { shadow: false });
          for (const [d, x, z] of [['U', 0, 1.35], ['L', -3.15, 4.4], ['R', 3.15, 4.4], ['D', 0, 7.45]]) keys[d] = api.pad(x, z, '', () => { if (V.prog.length >= max) { G.sfx('wrong'); keys[d].shake(); return; } V.push(d); }, { build: p => arrow(p, d, .2, 1.05), color: CREAM, y: .01, r: 1.6 });
          back = api.pad(3.3, 1.05, '↩️', () => { V.pop(); }, { color: '#ffb98a', y: 1.2 });
        },
        di: () => { const l = left(); return l == null ? [back] : [...l].map(d => keys[d]); },
        check: code, reset: () => { if (tip) tip(); tip = null; V.set(keep()); },
        wrong() { let x; do x = Array.from({ length: s.length }, () => one('URDL')).join(''); while (walk(x).some(q => !Y.inn(q)) || (V.set(x), code() === true)); },
        async solve(fast) { if (fast) return V.set(s); const l = left(); if (l == null) V.set(''); for (const d of left()) { keys[d].cls('glow', true); V.push(d, 520); await V.wait(); await m.nap(250); keys[d].cls('glow', false); } },
        ask: async again => { if (rep > 1) return m.say([S.loop, S['rep' + rep]]); await m.say(again || nth > 2 ? S.copy : [S.copy, [M.pad, M.undo, S.step][nth]]); },
        async explain(r) {
          await V.wait(); if (r === 'more') { await m.say(S.more); while (V.prog.length > keep().length) V.pop(); await V.wait(); return; }
          const base = V.prog, a = base.repeat(rep); let i = rep > 1 ? [...a].findIndex((d, j) => d !== full[j]) : edges(a).findIndex((e, j, l) => !E.includes(e) || l.indexOf(e) !== j); if (i < 0) i = a.length;
          if (r === 'off' || rep > 1) { while (V.prog.length > i + 1) V.pop(150); for (let j = V.prog.length; j <= i && j < a.length; j++) V.push(a[j]); await V.wait(); }
          await m.say(S[r]); while (V.prog.length > i) V.pop(); await V.wait();
          const l = rep > 1 ? full.slice(i) : rest(V.prog, full); if (l) { tip = V.tip(l[0]); await m.say(need(l[0])); }
          if (rep > 1) { tip && tip(); tip = null; V.set(base); }
        },
        brief: async r => { await V.wait(); await m.say(S[r]); },
        after: async () => { if (sign) sign.remove(); await V.wait(); for (const d of (rep > 1 ? full.slice(V.prog.length) : '')) V.push(d, 300); await V.wait(); await yes(V, Y, full); },
      });
      keepPic(full, h); if (sign) sign.remove(); cross.remove(); V.kill(); Y.remove();
    };

    // ---------- 2. LƯỚT TRÊN LƯNG ROBOT: nghe chuỗi lệnh, nhớ, rồi tự lái từng nét
    const surf = async s => {
      await near(); const h = ink(), X = B.x, Z = B.z, Y = ground(m, s, X, Z + 6.9, 4, 2, 3.2, false), a0 = Y.pos([0, 0]), at = { x: a0.x, z: a0.z - 4.4 }, V = painter(m, Y, { col: () => PAINT[h] }), pads = {}; V.free = true; let back, tip = null, up = 0, over = false;
      const place = () => { const c = V.end(); for (const d in pads) { const n = go(c, d), a = Y.pos(n); pads[d].to(a.x, a.z); pads[d].off = !Y.inn(n); pads[d].pad.g.visible = Y.inn(n); } }, trail = m.prop(p => p.box(0, 0, .5, .62, .12, 1, PAINT[h]), a0.x, G0 + .13, a0.z, { shadow: false }); trail.g.visible = false;
      const ride = (now, dt) => {
        const n = Y.pos(V.end()), dx = P.x - n.x, dz = P.z - n.z, on = !over && hyp(dx, dz) < Y.s + .8, b = V.bot, k = Math.min(1, dt * 12), tx = on ? P.x : n.x, tz = on ? P.z : n.z; up += ((on ? 1 : 0) - up) * k; if (on && !P.path && P.v < 1 && !P.frozen) { P.x -= dx * k * .6; P.z -= dz * k * .6; }
        b.g.position.x += (tx - b.g.position.x) * (on ? 1 : k); b.g.position.z += (tz - b.g.position.z) * (on ? 1 : k); b.x = b.g.position.x; b.z = b.g.position.z; if (on) { b.g.rotation.y = P.yaw; C.hero.a.root.position.y += 1.68 * up; }
        const flat = Math.abs(dx) > Math.abs(dz), len = Math.min(Y.s, Math.abs(flat ? dx : dz)); trail.g.visible = on && len > .35 && P.v > .3; if (trail.g.visible) { trail.g.position.x = n.x; trail.g.position.z = n.z; trail.g.rotation.y = flat ? (dx > 0 ? PI / 2 : -PI / 2) : dz > 0 ? 0 : PI; trail.g.scale.z = len; }
      }; W.ticks.add(ride); m.clean(() => W.ticks.delete(ride));
      const wrongAt = () => { const i = [...s].findIndex((d, k) => V.prog[k] !== d); return i < 0 ? s.length : i; }, rel = (x, z) => [X + x - at.x, Z + z - at.z];
      await m.make({
        at, okAt: rel(8.7, 13.7), shot: { x: X - at.x, z: Z + 7.7 - at.z, y: .8, dist: 23, pitch: .9 }, skill: 'rb.nghe', key: 'nghe-' + s, label: `Nghe ${s.length} lệnh rồi xếp lại`,
        build(api) {
          C.pal.spot = { x: X - 9.6, z: Z + 8.6 }; for (const d in D) pads[d] = api.pad(0, 0, '', () => { if (V.prog.length >= s.length) { G.sfx('wrong'); return; } V.push(d, 60); place(); }, { pad: false, r: 1.4, y: .01, build: p => { p.cyl(0, .14, 0, .78, .12, K, { seg: 20, flat: 1 }); p.cyl(0, .16, 0, .64, .14, CREAM, { seg: 20, flat: 1 }); } }); place();
          const [x, z] = rel(-8.7, 13.7); back = api.pad(x, z, '↩️', () => { V.pop(120); place(); }, { color: '#ffb98a', y: 1.2 });
        },
        di: () => { const i = wrongAt(); return i < V.prog.length ? [back] : i < s.length ? [pads[s[i]]] : []; },
        check: () => V.prog === s || 'sai', reset: () => { if (tip) tip(); tip = null; V.set(''); place(); },
        wrong() { let x; do x = Array.from({ length: s.length }, () => one('URDL')).join(''); while (x === s || walk(x).some(q => !Y.inn(q))); V.set(x); place(); },
        async solve(fast) { if (fast) { V.set(s); place(); return; } over = true; V.free = false; V.set(''); for (const d of s) { const t = V.tip(d); await m.say(cmd(d)); t(); V.push(d); await V.wait(); } place(); V.free = true; },
        ask: async again => { if (!again) await m.say(rode++ ? M.surf : [M.surf, M.dots]); for (const d of s) { await m.say(cmd(d)); await m.nap(200); } }, reask: [C.T0.again, ...[...s].map(cmd)],
        async explain() { over = true; const i = wrongAt(); while (V.prog.length > i) V.pop(200); await V.wait(); await m.nap(300); if (i < s.length) tip = V.tip(s[i]); await m.say([S.here, cmd(s[i])]); over = false; }, brief: async () => { await V.wait(); await m.say(S.here); },
        after: async () => { over = true; V.free = false; await yes(V, Y, s, 1.15); },
      });
      over = true; W.ticks.delete(ride); trail.remove(); keepPic(s, h); V.kill(); Y.remove();
    };

    // ---------- 3. ĐOÁN HÌNH: đọc hàng biển lệnh, bước vào hình vẽ phấn mà robot sẽ vẽ ra
    const guess = async (s, rep = 1) => {
      await near(); const full = s.repeat(rep), h = ink(), X = B.x, Z = B.z, row = signs(m, s, X, Z - .1, 2.2, rep > 1 ? rep : 0, 1.28), bot = m.prop(robot, row.at(0) - 2, .06, Z + .3, { s: .8 });
      const scale = x => { const b = box(x); return Math.min(1.7, 4 / Math.max(b.w, b.h, 2)); }, mid = x => { const b = box(x), k = scale(x); return q => ({ x: (q[0] - b.x - b.w / 2) * k, z: (q[1] - b.y - b.h / 2) * k }); };
      const pic = x => o => o.at(0, G0, 0, 0, p => { const f = mid(x), q = walk(x).map(f); p.soft(0, 0, 0, 5.5, .08, 5.5, SUN, { b: .03 }); p.soft(0, .01, 0, 5.2, .1, 5.2, BOARD, { b: .03 }); q.slice(1).forEach((a, i) => strip(p, q[i], a, .6, .1, .03, CHALK)); dot0(p, q[0], .8); });
      const run = async (o, stop) => {
        const st = W.pads.find(a => a.o === o), f = mid(o.x), E = edges(o.x), e = edges(full), Y = { s: scale(o.x), pos: q => { const a = f(q); return { x: st.x + a.x, z: st.z + a.z }; } }, V = painter(m, Y, { k: .62, col: i => PAINT[(h + (rep > 1 ? Math.floor(i / s.length) : 0)) % PAINT.length] }); bot.g.visible = false;
        for (let i = 0; i < full.length; i++) { row.hop(i % s.length); V.push(full[i], 480); await V.wait(); if (stop && !E.includes(e[i])) { await m.say(S.off); break; } } return { V, Y };
      }, wipe = r => { r.V.kill(); bot.g.visible = true; };
      await m.choose({
        at: { x: X, z: Z + 8.6 }, gap: 6.7, shot: { x: X, z: Z + 6.2, y: .8, yaw: 0, dist: 20, pitch: .84 }, skill: rep > 1 ? 'rb.lap' : 'rb.lenh', key: `doan-${s}${rep > 1 ? 'x' + rep : ''}`, label: `Đoán hình từ ${s.length} lệnh${rep > 1 ? ` lặp ${rep} lần` : ''}`,
        options: [full, ...alt(s, rep)].map(x => ({ x, ok: x === full, pad: false, y: .01, build: pic(x) })),
        ask: async again => { if (!again) { [...s].forEach((_, i) => m.nap(i * 220).then(() => row.hop(i), () => {})); await m.say(M.row); if (rep > 1) await m.say(S['rep' + rep]); } await m.say(S.guess); },
        explain: async o => { await m.say(S.trace); const r = await run(o, true); await m.nap(500); wipe(r); }, brief: async () => { await m.say(S.trace); const r = await run(W.pads.find(a => a.o.ok).o); await m.nap(500); wipe(r); },
        after: async o => { const r = await run(o); r.V.joy(); await drive(m, r.Y, full, .7); wipe(r); },
      });
      keepPic(full, h); row.kill(); bot.remove();
    };

    // ---------- 4. TÌM BIỂN SAI: nhẩm theo hàng biển, bước tới mũi tên làm nét vẽ lệch
    const debug = async s => {
      await near(); const { k, b } = broken(s), h = ink(), X = B.x, Z = B.z, Y = ground(m, s, X, Z + 5, 5, 4, 2.1, true), V = painter(m, Y, { col: () => PAINT[h] }), gap = 3.15, row = signs(m, b, X, Z + 11.4, gap), spots = [...b].map((_, i) => ({ x: row.at(i), z: Z + 12.7 }));
      const run = async n => { V.set(''); for (let i = 0; i < n; i++) { row.hop(i); V.push(b[i], 520); await V.wait(); if (i >= k) break; } };
      const line = () => { W.pads.forEach(a => { if (a.o.i != null) a.to(spots[a.o.i].x, spots[a.o.i].z); }); };       // khung xáo món nhặt, ở đây ô phải đứng đúng trước biển của nó
      await m.collect({
        at: { x: X, z: Z + 11 }, spots, shot: { x: X, z: Z + 8.2, y: .6, yaw: 0, dist: 23.5, pitch: .92 }, skill: 'rb.loi', key: 'loi-' + s, label: `Tìm lệnh sai trong ${s.length} lệnh`,
        items: [...b].map((d, i) => ({ i, ok: i === k, y: .5, build: p => { p.cyl(0, 0, 0, 1.15, .16, K, { seg: 20, flat: 1 }); p.cyl(0, .04, 0, 1, .16, D[d].c, { seg: 20, flat: 1 }); } })),
        ask: async again => { line(); C.pal.spot = { x: X + 10.4, z: Z + 9 }; await m.say(again ? S.bug : [S.bug, M.bad]); },
        explain: async o => { await run(o.i < k ? o.i + 1 : k + 1); await m.say(o.i < k ? S.fine : S.late); V.set(''); }, brief: async () => { await run(k + 1); await m.say(S.off); V.set(''); },
        after: async () => { row.swap(k, s[k]); G.sfx('star'); row.hop(k); await m.say(S.fixed); V.set(''); for (const d of s) V.push(d, 300); await V.wait(); await yes(V, Y, s, .95); },
      });
      keepPic(s, h); V.kill(); Y.remove(); row.kill();
    };

    // ---------- mở chuyện: robot lăn ra, bút không có nắp
    {
      C.freeze(true); const x = B.x - 3, z = B.z + 3.5, b = m.prop(robot, x + 1, .06, z - 5.6); m.shot({ x: x - .3, z, y: 1.3, yaw: 0, dist: 11, pitch: .3 }); m.walk(x - 3.1, z + .8).catch(() => {}); await b.move(x, .06, z, 1100); await m.say(hello(m.h), 'robotve');
      P.yaw = PI / 2; const t = m.say(M.cap, 'robotve'); t.catch(() => {}); await m.tween(1300, u => { b.g.rotation.y = u * PI * 2; }); await t; if (GOAL[lv]) await m.say(GOAL[lv], 'robotve'); b.remove(); m.shot(null);
    }
    // ---------- sang Trường Vui: robot chạy theo sau xe, kéo một vệt sơn dài trên phố
    const travel = async () => {
      while (P.frozen) C.freeze(false); await m.say(M.call); await m.ride('buggy', { say: M.ride, at: { x: B.x + 4, z: B.z + 21 } });       // xe đợi ngoài đường, khỏi len qua cột đèn trong sân
      const T = window.THREE, p = new C.Paint(); p.cyl(0, 0, 0, .34, .06, PAINT[1], { seg: 12, flat: 1 }); p.box(0, 0, .7, .68, .06, 1.4, PAINT[1], { flat: 1 }); const geo = p.mesh().children[0].geometry, N = 130, im = new T.InstancedMesh(geo, C.mat(), N), O = new T.Object3D(), path = []; im.frustumCulled = false; im.count = 0; C.scene.add(im);
      const b = m.prop(robot, P.x, .06, P.z + 4), last = { x: P.x, z: P.z + 4 }; let n = 0;
      const f = () => { const e = path[path.length - 1]; if (!e || hyp(e.x - P.x, e.z - P.z) > .5) path.push({ x: P.x, z: P.z }); while (path.length > 9) { const q = path.shift(), g = b.g; if (hyp(q.x - g.position.x, q.z - g.position.z) > .1) g.rotation.y = Math.atan2(q.x - g.position.x, q.z - g.position.z); g.position.x = q.x; g.position.z = q.z; } const d = hyp(b.g.position.x - last.x, b.g.position.z - last.z); if (d > 1.3) { O.position.set(last.x, .15, last.z); O.rotation.y = Math.atan2(b.g.position.x - last.x, b.g.position.z - last.z); O.updateMatrix(); im.setMatrixAt(n++ % N, O.matrix); im.count = Math.min(n, N); im.instanceMatrix.needsUpdate = true; last.x = b.g.position.x; last.z = b.g.position.z; } };
      const off = () => { W.ticks.delete(f); C.scene.remove(im); geo.dispose(); im.dispose(); }; W.ticks.add(f); m.clean(off); const D2 = C.blocks.school; await m.go({ x: D2.x + 10, z: D2.z + 20.6 }, { icon: '🖊️', r: 5.5 }); C.halt(); m.unride(); W.ticks.delete(f); B = D2; await m.go({ x: B.x, z: B.z + 12 }, { icon: '🖊️' }); off(); b.remove();
    };

    if (lv === 1) { const a = any(L1, 4); await lead(a[0]); await guess(a[1]); await travel(); await lead(a[2]); await surf(heard(2)); await lead(a[3]); }
    else if (lv === 2) { const a = any(L2, 4); await lead(a[0]); await surf(heard(3)); await guess(a[1]); await travel(); await lead(a[2]); await surf(heard(3)); await lead(a[3]); }
    else { const a = any(L2.filter(s => s.length > 3), 2), l = any(LOOP, 3); await debug(a[0]); await lead(...l[0]); await surf(heard(4)); await travel(); await guess(...l[1]); await lead(...l[2]); await debug(a[1]); }

    // ---------- kết: đường đua bảy màu quanh mọi hình bé đã vẽ, và cái nắp bút
    C.freeze(true); const X = B.x, Z = B.z + 6.6, RB = ['#ff4f8b', '#ff8a2b', '#ffd23f', '#5fdc4e', '#35b6ff', '#b07bff'], lap = 'RRRRRRDDDLLLLLLUUU', Y = { s: 2.9, pos: q => ({ x: X + (q[0] - 3) * 2.9, z: Z + (q[1] - 1.5) * 2.9 }) }, V = painter(m, Y, { col: i => RB[i % 6] }); C.pal.spot = { x: X + 11, z: Z + 7 };
    made.forEach(([s, c], i) => { const n = Math.min(3, made.length), b = box(s), k = Math.min(.95, 2.6 / Math.max(b.w, b.h, 1)), f = q => ({ x: (q[0] - b.x - b.w / 2) * k, z: (q[1] - b.y - b.h / 2) * k }), q = walk(s).map(f); m.prop(p => { p.soft(0, 0, 0, 3.7, .07, 3.2, BOARD, { b: .03 }); q.slice(1).forEach((a, j) => strip(p, q[j], a, .36, .08, .08, c)); }, X + (i % 3 - (n - 1) / 2) * 4.5, G0, Z - 1.85 + Math.floor(i / 3) * 3.7, { shadow: false }); });
    m.shot({ x: X, z: Z + .8, y: .6, yaw: 0, dist: 24, pitch: .86 }); await m.walk(X, Z + 6.4); for (const d of lap) V.push(d, 190); await V.wait();
    const car = m.prop(racer, X - 13, .22, Z + 4.35, { s: 1.15 }); car.g.rotation.y = PI / 2; V.bot.g.rotation.y = 0; await Promise.all([car.move(X - 3.4, .22, Z + 6.2, 1300), V.bot.move(X - .4, .06, Z + 6, 1000), m.walk(X + 2.3, Z + 7.2)]);
    P.yaw = -PI / 2; car.g.rotation.y = .7; V.bot.g.rotation.y = -.9; m.shot({ x: X - 1, z: Z + 6.3, y: 1.3, yaw: 0, dist: 9.5, pitch: .3 }); await m.say(M.hat, 'robotve'); const jump = m.tween(700, u => { car.g.position.y = car.y0 + Math.abs(Math.sin(u * PI * 2)) * .5; }); jump.catch(() => {}); await m.say(M.soc, 'soc'); V.bot.g.rotation.y = 0; V.joy(); await m.say(M.keep, 'robotve');
    // bé đứng trên lưng robot, đua một vòng sau xe của Sóc
    m.shot({ x: X, z: Z + .8, y: .8, yaw: 0, dist: 24, pitch: .74 }); const w = walk(lap), track = t => { t = (t % 18 + 18) % 18; const i = Math.floor(t), a = Y.pos(w[i]), b = Y.pos(w[i + 1]), u = t - i; return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, yaw: D[lap[i]].yaw }; }, set = (g, t) => { const a = track(t); g.position.x = a.x; g.position.z = a.z; g.rotation.y = a.yaw; return a; }; let t0 = 11.5;
    const fans = [1, 2].map(i => { const f = m.prop(p => { for (const s of [-1, 1]) for (const z of [-.45, .5]) p.cyl(s * .46 - .1, .22, z, .23, .2, K, { rz: -PI / 2, seg: 10 }); p.soft(0, .16, 0, .84, .4, 1.6, [0, '#5fdc4e', '#35b6ff'][i], { b: .13 }); p.ball(0, .85, -.1, .36, SUN, { seg: 10 }); for (const s of [-1, 1]) p.ball(s * .13, .93, .22, .06, K, { seg: 6 }); p.cone(0, .8, .24, .1, .26, '#ff8a2b', { rx: PI / 2, seg: 6 }); }, X, .22, Z, { s: 1.05 }); return f; });
    const ride = () => { set(car.g, t0); const a = set(V.bot.g, t0 - 1.5); fans.forEach((f, i) => set(f.g, t0 - 2.7 - i)); P.x = a.x; P.z = a.z; P.yaw = a.yaw; C.hero.a.root.position.set(a.x, 1.88, a.z); C.hero.a.root.rotation.y = a.yaw; }; W.ticks.add(ride); m.clean(() => W.ticks.delete(ride)); P.anim = 'cheer'; C.pal.anim = 'cheer'; G.sfx('win');
    const talk = m.say(M.race, 'soc'); talk.catch(() => {}); await m.tween(5200, u => { t0 = 11.5 + u * 18; }); await talk; W.ticks.delete(ride); P.anim = 'idle'; C.pal.anim = null; const e = track(t0 - 1.5); P.x = e.x; P.z = e.z + 1.6;
  }

  const lines = h => [...Object.values(S), ...Object.values(M), ...Object.values(GOAL), hello(h), ...Object.keys(D).flatMap(d => [need(d), cmd(d)])];
  C.mission({ id: 'c_robotve', kid: 'bum', thay: 'q_robotve', area: 'rb', skill: 'rb.lenh', title: 'Đốc công sơn đường', icon: '🖊️', giver: 'ngarage', levels: 3, total: [5, 6, 6], story, end: END, steps, lines });
})();


// Nhiệm vụ "Tiếng Vang giấu đạo cụ" (c_simon, thay bài Nghe Và Làm Theo): bé chuẩn bị sân khấu, cô Mèo dặn qua bộ đàm, nghe hết lời rồi mới làm.
// Cách chơi: chạm đạo cụ đúng thứ tự, đặt đạo cụ lên cảnh, đi tới nơi trong phố mà vẫn nhớ nửa câu sau, nhảy theo lời, câu có điều kiện (đèn nào sáng).
// Đạo cụ gọi đúng thì sáng đèn, nhảy múa, bay lên sân khấu; cuối cùng rèm mở với đúng các đạo cụ ấy, Tiếng Vang hát bè.
(function () {
  const C = G.CITY, P = C.player, PI = Math.PI, INK = '#2b2140', GOLD = '#ffcf40', CREAM = '#fff3df', sin = Math.sin, abs = Math.abs;
  const any = (l, n) => G.shuffle([...l]).slice(0, n), one = l => any(l, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);

  // ---------- kho câu của bài cũ (giữ nguyên từng chữ vì đã có giọng)
  const COL = { do: { n: 'đỏ', c: '#ff4a4a' }, xanh: { n: 'xanh', c: '#3f9dff' }, vang: { n: 'vàng', c: '#ffd02e' } };
  const KIND = { ca: 'con cá', meo: 'con mèo', chim: 'con chim', sao: 'ngôi sao', bong: 'quả bóng', hoa: 'bông hoa' }, KS = Object.keys(KIND), CS = Object.keys(COL);
  const nameOf = (it, withCol) => { const [k, c] = it.split(':'); return KIND[k] + (withCol ? ' màu ' + COL[c].n : ''); };
  function R(scene, steps, withCol) {
    const parts = steps.map(s => nameOf(s, withCol));
    const text = parts.length === 1 ? 'Chạm vào ' + parts[0] + '.' : parts.length === 2 ? 'Chạm vào ' + parts[0] + ', rồi chạm vào ' + parts[1] + '.' : 'Chạm vào ' + parts[0] + ', rồi ' + parts.slice(1).join(', rồi ') + '.';
    return { scene, steps, withCol, text, parts };
  }
  const ONE1 = [
    R(['ca:do', 'ca:xanh', 'meo:do', 'chim:vang', 'sao:vang', 'bong:xanh'], ['ca:do'], true),
    R(['meo:xanh', 'meo:vang', 'ca:xanh', 'chim:do', 'bong:do', 'hoa:vang'], ['meo:xanh'], true),
    R(['bong:vang', 'bong:do', 'sao:vang', 'ca:xanh', 'meo:do', 'chim:xanh'], ['bong:vang'], true)];
  const TWO1 = [                                                             // hai việc, chỉ nghe tên
    R(['sao:vang', 'meo:do', 'ca:xanh', 'chim:vang', 'bong:do', 'hoa:xanh'], ['sao:vang', 'meo:do'], false),
    R(['chim:xanh', 'bong:vang', 'meo:vang', 'ca:do', 'sao:do', 'hoa:do'], ['chim:xanh', 'bong:vang'], false),
    R(['bong:do', 'chim:vang', 'hoa:xanh', 'ca:xanh', 'sao:vang', 'meo:do'], ['hoa:xanh', 'ca:xanh'], false),
    R(['meo:vang', 'sao:do', 'chim:xanh', 'ca:do', 'hoa:vang', 'bong:xanh'], ['meo:vang', 'sao:do'], false)];
  const TWO2 = [                                                             // hai việc, nghe cả tên và màu
    R(['ca:xanh', 'hoa:do', 'ca:do', 'hoa:vang', 'meo:xanh', 'sao:xanh'], ['ca:xanh', 'hoa:do'], true),
    R(['bong:do', 'chim:vang', 'bong:xanh', 'chim:do', 'sao:vang', 'meo:xanh'], ['bong:do', 'chim:vang'], true),
    R(['meo:vang', 'ca:vang', 'meo:do', 'ca:xanh', 'hoa:vang', 'bong:do'], ['meo:vang', 'ca:vang'], true)];
  const LET = { c: 'ca', m: 'meo', h: 'chim', s: 'sao', b: 'bong', o: 'hoa' };
  const LONG = { 3: ['csm', 'bhc', 'mos', 'hbo', 'smb', 'och', 'cbs', 'hmo'], 4: ['mcbs', 'ohsc', 'bmoh', 'schb', 'cobm', 'hsmo', 'bohc', 'smco'] };
  const long = n => LONG[n].map((w, i) => { const col = {}; Object.keys(LET).forEach((l, j) => { col[l] = LET[l] + ':' + CS[(i + j) % 3]; }); return R(Object.values(col), [...w].map(l => col[l]), false); });
  // từng việc một câu ngắn, để nhắc đúng việc bé đang làm
  const slowParts = r => (r.withCol ? r.text.split(/(?<=,)\s+/) : r.parts.map((p, i) => (i ? 'Rồi ' : 'Chạm vào ') + p + '.')), inOrder = r => 'Thứ tự đúng là ' + r.parts.join(', ') + '.';
  const OLD = {
    slow: 'Mình nghe lại thật chậm nhé.', rule: 'Con nhớ: nghe hết câu rồi mới làm nhé.', order: 'Việc thứ nhất làm trước, rồi mới đến việc thứ hai.', one: 'Một rồi! Còn việc thứ hai.',
    echo: 'Nghe xong, con nói nhỏ lại cả câu, rồi mới chạm nhé.', m3: 'Bây giờ là ba việc. Con nghe hết câu, rồi làm lần lượt nhé.', m4: 'Bây giờ là bốn việc. Con nghe hết câu, rồi làm lần lượt nhé.', end: 'Con nghe và làm theo giỏi quá!',
    // câu có sẵn trong các trò khác
    call: 'Con gọi các bạn lên sân khấu nhé.', put: 'Mình đặt lên sân khấu nào!', late: 'Chưa tới lượt bạn này.', lateDo: 'Việc này chưa tới lượt.', lamp: 'Đèn nào sáng?',
  };
  // tên thứ bé vừa chọn (giảng cụ thể cho đáp án sai)
  const THIS = { ca: 'Đây là con cá.', meo: 'Đây là con mèo.', chim: 'Con chọn con chim.', sao: 'Đây là ngôi sao.', bong: 'Đây là quả bóng.', hoa: 'Đây là bông hoa.', thuyen: 'Đây là thuyền.', trang: 'Đây là Mặt Trăng.', may: 'Đây là đám mây.', cauvong: 'Đây là cầu vồng.', home: 'Đây là nhà của con.', robot: 'Đây là Xưởng Robot, nơi làm ra robot.', post: 'Đây là Bưu Điện, nơi gửi thư.' };
  const NOTCOL = { do: 'Món này không phải màu đỏ.', xanh: 'Món này không phải màu xanh dương.', vang: 'Món này không phải màu vàng.' };

  // ---------- câu mới
  const N = {
    s2: 'Cô bận canh cửa, nên dặn con qua bộ đàm nhé.', vang: 'Cá cá cá! Mèo mèo mèo!', hide: 'Tiếng Vang giấu hết đạo cụ của cô rồi!', only: 'Con chỉ nghe lời cô dặn thôi nhé.',
    run: 'Tiếng Vang mang đạo cụ chạy ra phố rồi!', why: 'Tớ chỉ muốn hát cùng thôi!', off: 'Đèn ấy đang tắt mà.', recall: 'Con làm tiếp lời cô dặn nhé.', horn: 'Con quên thì bấm cái loa nhé.', give: 'Cậu nghe giỏi thế! Tớ trả đạo cụ nhé.',
    dance: 'Con nhảy theo lời cô, đạo cụ nhảy theo con.', sing: 'Tiếng Vang ơi, hát bè cùng cô nhé!',
  };
  const DECO = { thuyen: 'thuyền', trang: 'mặt trăng', may: 'đám mây' }, SEATS = [{ ca: 'may', meo: 'thuyen', chim: 'trang' }, { sao: 'thuyen', bong: 'may', hoa: 'trang' }], bare = k => KIND[k].split(' ')[1], putOn = (k, d) => `Đặt ${KIND[k]} lên ${DECO[d]}.`;
  const GO = { home: 'Con về Nhà Của Con nhé.', robot: 'Con tới Xưởng Robot nhé.', post: 'Con tới Bưu Điện nhé.' };
  // câu có điều kiện: màu đèn không trùng đèn giao thông ngoài phố (đỏ, vàng, xanh)
  const LAMP = { cam: { n: 'cam', c: '#ff8a1f' }, tim: { n: 'tím', c: '#7a3fe0' } }, IFS = [['ca', 'meo'], ['bong', 'chim']], ifSay = (c, k) => `Đèn ${LAMP[c].n} sáng thì chạm vào ${KIND[k]}.`;
  const ACT = { vo: 'vỗ tay', nhay: 'nhảy lên', xoay: 'xoay tròn', cui: 'cúi chào', ngoi: 'ngồi xuống' }, AS = Object.keys(ACT), doSay = (k, i) => (i ? `Rồi ${ACT[k]}.` : cap(ACT[k]) + '!'), choseSay = k => `Con chọn ${ACT[k]}.`;

  // ---------- đạo cụ 3D, cao chừng 1.9, mặt quay ra máy quay (+z)
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const eye = (p, x, y, z, r = .13) => { p.ball(x, y, z, r, INK, { seg: 8, sz: .6 }); p.ball(x + r * .35, y + r * .4, z + r * .5, r * .38, '#ffffff', { seg: 5, flat: 1 }); };
  const smile = (p, x, y, z, w = .3) => { p.box(x, y, z, w, .06, .05, INK); for (const s of [-1, 1]) p.box(x + s * w * .55, y + .03, z, .07, .1, .05, INK, { rz: -s * .6 }); };
  const star = () => own('star', T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .52 : 1.08; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelThickness: .12, bevelSize: .1, bevelSegments: 2 }).translate(0, 0, -.15); });
  const THING = {
    ca: (p, c) => { p.ball(-.12, 1.05, 0, .92, c, { sy: .74, sz: .5, seg: 16 }); for (const s of [-1, 1]) p.ball(1.02, 1.05 + s * .33, 0, .5, c, { sy: .42, sz: .28, rz: s * .8, seg: 9 }); p.ball(0, 1.72, 0, .42, c, { sy: .5, sz: .25, rz: -.2, seg: 8 }); p.ball(-.2, .72, .2, .55, '#fffaf0', { sy: .5, sz: .5, seg: 10 }); p.ball(.16, 1, .45, .3, '#ffffff', { sy: .55, sz: .3, rz: -.3, seg: 8 }); eye(p, -.58, 1.22, .37, .15); p.box(-.86, .94, .24, .26, .06, .06, INK, { rz: -.3, ry: -.5 }); },
    meo: (p, c) => { p.ball(0, .52, -.05, .52, c, { sy: .95 }); p.ball(0, .5, .3, .3, '#fffaf0', { sz: .6, seg: 9 }); p.ball(0, 1.36, .05, .72, c, { sy: .86, sz: .8, seg: 16 }); for (const s of [-1, 1]) { p.cone(s * .46, 1.78, 0, .27, .55, c, { seg: 5, rz: -s * .22 }); p.cone(s * .45, 1.82, .1, .15, .36, '#ffb3c4', { seg: 5, rz: -s * .22 }); eye(p, s * .28, 1.42, .58, .12); for (const k of [0, 1]) p.box(s * .56, 1.14 + k * .12, .5, .42, .035, .035, INK, { rz: s * (.12 - k * .2), ry: s * .5 }); p.ball(s * .27, .12, .34, .19, c, { seg: 8, sy: .7, sz: 1.2 }); } p.ball(0, 1.26, .64, .1, '#ff6f91', { seg: 7, sy: .7 }); smile(p, 0, 1.09, .59, .2); p.ball(.62, .75, -.3, .14, c, { sy: 3.4, rz: -.5, seg: 7 }); },
    chim: (p, c) => { p.ball(0, 1.05, 0, .78, c, { sy: .98, sz: .85, seg: 16 }); p.ball(0, .82, .38, .48, '#fffaf0', { sz: .6, seg: 10 }); p.cone(0, 1.17, .62, .2, .5, '#ff8a1f', { rx: PI / 2, seg: 8 }); for (const s of [-1, 1]) { eye(p, s * .3, 1.38, .58, .13); p.ball(s * .84, 1.08, -.05, .5, c, { sy: .42, sz: .35, rz: s * .75, seg: 9 }); p.cyl(s * .24, 0, .05, .06, .4, '#ff8a1f', { seg: 6 }); p.ball(s * .24, .06, .18, .18, '#ff8a1f', { sy: .35, sz: 1.3, seg: 7 }); p.ball(s * .1, 1.98, 0, .1, c, { sy: 2.2, rz: -s * .5, seg: 6 }); } },
    sao: (p, c) => { p.raw(star(), 0, 1.04, 0, 1, 1, 1, c, { flat: 1 }); for (const s of [-1, 1]) { eye(p, s * .24, 1.16, .3, .12); p.ball(s * .42, .96, .27, .1, '#ff9fb2', { sz: .4, seg: 7 }); } smile(p, 0, .88, .3, .24); },
    bong: (p, c) => { p.ball(0, .95, 0, .93, c, { seg: 20 }); for (const a of [.5, -.5]) p.ring(0, .95, 0, .93, .06, '#ffffff', { ry: a, seg: 24 }); p.ring(0, .95, 0, .93, .06, '#ffffff', { rx: PI / 2, seg: 24 }); },
    hoa: (p, c) => { p.cyl(0, 0, 0, .1, 1, '#3fa34d', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .34, .38, 0, .36, '#57c34f', { sy: .38, sz: .5, rz: s * .5, seg: 8 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(Math.cos(a) * .52, 1.38 + sin(a) * .52, 0, .36, c, { sz: .5, seg: 10 }); } p.ball(0, 1.38, .1, .4, c === COL.vang.c ? '#ff9a2e' : '#ffe680', { sz: .6, seg: 12 }); for (const s of [-1, 1]) eye(p, s * .14, 1.44, .32, .08); smile(p, 0, 1.24, .32, .14); },
  };
  const draw = it => { const [k, c] = it.split(':'); return p => THING[k](p, COL[c].c); };
  // cảnh trí để đặt đạo cụ lên: chỗ ngồi cao 1.15
  const SETS = {
    thuyen: p => { p.soft(0, .3, -.35, 2.5, .75, 1.3, '#c9713a', { b: .3 }); p.box(0, .85, -.35, 2.8, .2, 1.45, '#f0b36a'); for (const s of [-1, 1]) p.cone(s * 1.42, .55, -.35, .45, .7, '#c9713a', { rz: -s * 1.1, seg: 6 }); p.cyl(-.95, 1, -.8, .07, 2.7, '#7a5236', { seg: 7 }); p.box(-.35, 1.9, -.8, 1.1, 1.4, .06, '#ffffff'); p.box(-.35, 2.4, -.77, 1.1, .3, .05, '#ff7a6b'); p.box(0, .25, .32, 3, .22, .1, '#8fdcff'); },
    trang: p => { p.at(0, 1.5, -.5, 0, q => { q.raw(own('moon', T => { const h = new T.Shape(), a = .62, R = 1.32, r0 = Math.hypot(R * Math.cos(a), R * sin(a) - .62), b = Math.atan2(R * sin(a) - .62, R * Math.cos(a)); h.absarc(0, 0, R, PI - a, 2 * PI + a, false); h.absarc(0, .62, r0, b, PI - b, true); return new T.ExtrudeGeometry(h, { depth: .4, curveSegments: 24, bevelEnabled: true, bevelThickness: .1, bevelSize: .08, bevelSegments: 2 }).translate(0, 0, -.2); }), 0, 0, 0, 1, 1, 1, '#ffdf5a', { rz: -.35, flat: 1 }); for (const e of [-1, 1]) { eye(q, e * .24 - .12, -.72, .3, .09); q.ball(e * .46 - .14, -.86, .29, .08, '#ff9fb2', { sz: .4, seg: 6 }); } smile(q, -.12, -.98, .31, .16); }); for (const [x, y] of [[-1.25, 2.9], [1.45, 2.6], [.2, 3.3]]) p.raw(star(), x, y, -.7, .24, .24, .24, '#ffb800', { flat: 1 }); },
    may: p => { for (const [x, y, r] of [[-.95, .75, .52], [0, .72, .7], [.95, .75, .52], [-.5, .5, .5], [.5, .5, .5]]) p.ball(x, y, -.35, r, '#ffffff', { seg: 11, sz: .85 }); for (const s of [-1, 1]) { eye(p, s * .25, .75, .22, .09); p.ball(s * .55, .62, .12, .12, '#ffb3c4', { sz: .4, seg: 7 }); } },
    cauvong: p => ['#ff5d5d', '#ffb347', '#ffe25a', '#5ecb6b', '#4db8f0'].forEach((c, i) => p.raw(own('arc' + i, T => new T.TorusGeometry(1.5 - i * .17, .1, 6, 18, PI)), 0, .3, -.45, 1, 1.15, 1, c, { flat: 1 })),
  };
  // búp bê gỗ làm mẫu từng động tác: nhìn là biết phải làm gì
  const SK = '#ffdcb0', torso = (p, y, c) => { p.cyl(0, y, 0, .4, .68, c, { r2: .27, seg: 10 }); p.ball(0, y + 1.02, 0, .42, SK, { seg: 12 }); p.ball(0, y + 1.16, -.05, .43, '#6b4a35', { sy: .75, seg: 11 }); for (const s of [-1, 1]) eye(p, s * .16, y + 1.02, .36, .07); smile(p, 0, y + .84, .38, .13); }, legs = (p, y = 0) => { for (const s of [-1, 1]) { p.cyl(s * .18, y, 0, .11, .52, '#4b5d8c', { seg: 7 }); p.ball(s * .18, y + .07, .08, .16, '#6b4a35', { sy: .6, sz: 1.4, seg: 7 }); } };
  const arm = (p, c, len = .72) => { p.cyl(0, 0, 0, .1, len, c, { seg: 7 }); p.ball(0, len + .12, 0, .22, SK, { seg: 9 }); };
  const DOLL = {
    vo: p => { p.at(0, .28, 0, 0, q => { legs(q); torso(q, .46, '#ff8f6b'); }); for (const s of [-1, 1]) p.part(s * .36, 1.3, .12, q => arm(q, '#ff8f6b', .98), (g, t) => { g.rotation.z = s * (.02 + abs(sin(t * 4)) * .75); }); p.part(0, 2.75, .12, q => { for (let i = 0; i < 5; i++) q.box(sin((i - 2) * .55) * .42, Math.cos((i - 2) * .55) * .42 - .1, 0, .09, .3, .06, GOLD, { rz: -(i - 2) * .55, flat: 1 }); }, (g, t) => { g.visible = abs(sin(t * 4)) < .35; }); },
    nhay: p => { p.cyl(0, .28, 0, .95, .2, '#3f6fd8', { seg: 16 }); p.cyl(0, .46, 0, .8, .06, '#bfe0ff', { seg: 16 }); p.part(0, .5, 0, q => { for (const s of [-1, 1]) { q.cyl(s * .2, .12, 0, .11, .42, '#4b5d8c', { seg: 7, rz: s * .35 }); q.ball(s * .32, .08, .06, .16, '#6b4a35', { sy: .6, sz: 1.4, seg: 7 }); q.at(s * .3, 1.1, 0, 0, w => w.cyl(0, 0, 0, .1, .7, '#5ecb6b', { seg: 7, rz: -s * 1 })); q.ball(s * .95, 1.52, 0, .2, SK, { seg: 8 }); } torso(q, .46, '#5ecb6b'); }, (g, t) => { g.position.y = .5 + abs(sin(t * 3)) * 1.05; }); },
    xoay: p => { p.raw(own('turn', T => new T.TorusGeometry(1.15, .1, 6, 22, PI * 1.6).rotateX(-PI / 2)), 0, .42, 0, 1, 1, 1, '#ff5fa8', { flat: 1 }); p.at(0, .42, 0, 0, q => q.cone(1.15, 0, -.1, .32, .6, '#ff5fa8', { rx: PI / 2, seg: 7 })); p.part(0, .28, 0, q => { legs(q); torso(q, .46, '#ffcf40'); for (const s of [-1, 1]) { q.cyl(s * .28, 1.05, 0, .1, .68, '#ffcf40', { seg: 7, rz: -s * PI / 2 }); q.ball(s * 1.05, 1.05, 0, .2, SK, { seg: 8 }); } }, (g, t) => { g.rotation.y = -t * 3.2; }); },
    cui: p => { p.at(0, .28, 0, -.95, q => legs(q)); p.part(0, .74, 0, q => { torso(q, 0, '#8a6be0'); for (const s of [-1, 1]) q.at(s * .36, .56, 0, 0, w => { w.cyl(0, 0, 0, .1, .68, '#8a6be0', { seg: 7, rx: s > 0 ? 2.4 : 3.7 }); }); q.at(.36, 0, .5, 0, w => { w.cyl(0, 0, 0, .34, .06, INK, { seg: 12 }); w.cyl(0, 0, 0, .22, .3, INK, { seg: 12 }); }); }, (g, t) => { g.rotation.order = 'YXZ'; g.rotation.y = -.95; g.rotation.x = Math.max(0, sin(t * 2.2) + .35) * .95; }); },
    ngoi: p => { p.cyl(0, .28, -.12, .5, .5, '#c9713a', { seg: 12 }); p.cyl(0, .74, -.12, .6, .14, '#ffcf40', { seg: 12 }); p.part(0, .86, -.12, q => { torso(q, 0, '#3fc1b4'); for (const s of [-1, 1]) { q.cyl(s * .22, .1, .1, .15, .62, '#4b5d8c', { seg: 7, rx: PI / 2 }); q.cyl(s * .22, -.5, .7, .13, .6, '#4b5d8c', { seg: 7 }); q.ball(s * .22, -.48, .8, .17, '#6b4a35', { sy: .6, sz: 1.4, seg: 7 }); q.cyl(s * .36, .56, .05, .1, .55, '#3fc1b4', { seg: 7, rx: 2.3 }); q.ball(s * .36, .18, .48, .15, SK, { seg: 7 }); } }, (g, t) => { g.position.y = .86 + Math.max(0, sin(t * 2)) * .45; }); },
  };
  // Tiếng Vang: cục âm thanh xanh bạc hà, tai là hai cái loa kèn, vòng sóng quanh bụng
  const vangArt = q => {
    const M = '#6fe0c8'; q.ball(0, 1.05, 0, .95, M, { seg: 12, sy: .95 }); q.ball(0, .8, .5, .55, '#eafff8', { sz: .7, seg: 8 }); for (const s of [-1, 1]) {
      q.at(s * .72, 1.6, 0, 0, w => { w.cyl(0, 0, 0, .14, .75, '#ff8f6b', { r2: .52, seg: 8, rz: -s * .75 }); w.cyl(s * .5, .54, 0, .46, .05, '#ffe08a', { seg: 8, rz: -s * .75, flat: 1 }); });
      q.ball(s * .33, 1.32, .76, .25, '#ffffff', { sz: .5, seg: 6 }); q.ball(s * .3, 1.3, .9, .14, INK, { seg: 6, sz: .6 }); q.ball(s * .4, .12, .2, .27, '#ff8f6b', { sy: .55, sz: 1.3, seg: 6 }); q.ball(s * 1, .85, .25, .2, M, { sy: 1.4, rz: s * .7, seg: 6 }); }
    q.ball(0, .93, .86, .24, '#a8234f', { sz: .5, sy: .85, seg: 8 }); q.ball(0, .84, .93, .14, '#ff8fa3', { sz: .5, sy: .6, seg: 5 });
  };
  const chest = p => { p.soft(0, 0, 0, 2, 1, 1.3, '#9a5cd0', { b: .1 }); p.box(0, .95, 0, 2.1, .16, 1.4, GOLD); p.cyl(-1, 1.02, 0, .62, 2, '#b47be8', { rz: -PI / 2, seg: 12 }); for (const x of [-.7, .7]) p.box(x, 0, 0, .18, 1.04, 1.36, GOLD); p.raw(star(), 0, .75, .72, .3, .3, .3, GOLD, { flat: 1 }); };
  const note = (f, d = .3, v = .16) => { if (G.BK && G.BK.note && C.on && !G.isSpeaking()) G.BK.note(f, d, 'triangle', v); }, TUNE = [523, 659, 784, 1047, 880, 988];

  async function steps(m, lv) {
    const B = C.blocks.music, X = B.x, Z = B.z, cat = m.npc('nmusic'), quiet = p => { p.catch(() => {}); }, free = () => { while (P.frozen) C.freeze(false); };
    const ticks = new Set(), every = f => { C.W.ticks.add(f); ticks.add(f); return () => { C.W.ticks.delete(f); ticks.delete(f); }; }; m.clean(() => { ticks.forEach(f => C.W.ticks.delete(f)); C.hero.a.root.rotation.x = 0; });
    let glass = null; const beam = (c, x, z, r = 1.5, h = 7) => { const b = m.prop(p => p.cyl(0, 0, 0, r, h, c, { r2: .3, seg: 16, open: true, flat: 1 }), x, .1, z, { shadow: false }); glass = glass || new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .34, depthWrite: false, side: window.THREE.DoubleSide }); b.g.children[0].material = glass; b.g.children[0].renderOrder = 3; return b; };

    // ---------- bộ đàm lơ lửng cạnh vai bé, phát sóng khi cô đang nói
    const radio = m.prop(p => { p.soft(0, 0, 0, .62, 1, .34, '#ff7a3d', { b: .1 }); p.cyl(.2, .95, 0, .05, .6, INK, { seg: 6 }); p.ball(.2, 1.58, 0, .1, '#ff4a4a', { seg: 7 }); p.box(0, .56, .17, .42, .28, .04, '#bff5d8', { flat: 1 }); for (let i = 0; i < 3; i++) p.box(0, .16 + i * .11, .17, .4, .05, .04, INK); p.part(-.1, .8, .1, q => { for (let i = 0; i < 3; i++) q.raw(own('wave' + i, T => new T.TorusGeometry(.6 + i * .28, .06, 5, 12, 1.3).rotateZ(PI / 2 - .65)), 0, 0, 0, 1, 1, 1, GOLD, { flat: 1 }); }, (g, t) => { g.visible = cat.talking; g.scale.setScalar(.85 + abs(sin(t * 7)) * .35); }); }, X + 4.5, 1, Z + 8, { shadow: false }); let has = false;
    every(t => { if (!has) { radio.g.position.y = 1.1 + abs(sin(t * 3)) * .35; radio.g.rotation.y = sin(t * 2) * .5; radio.g.scale.setScalar(1.5); return; } radio.g.scale.setScalar(1); radio.g.rotation.y = 0; radio.g.position.set(P.x + 1.25, 1.35 + sin(t * 2.4) * .08, P.z + .1); radio.g.rotation.z = cat.talking ? sin(t * 26) * .06 : 0; });

    // ---------- dàn đạo cụ trên sân khấu: gọi đúng cái nào thì cái đó lên đứng
    const cast = [], SPOTS = [[-6, 1.36, -4.95], [-2, 1.36, -4.95], [-8, 1.36, -4.95], [0, 1.36, -4.95], [-4, 1.36, -4.95], [-10, 1.36, -4.95], [2, 1.36, -4.95], [-5, .55, -2.75], [-3, .55, -2.75], [-7, .55, -2.75], [-1, .55, -2.75], [-9, .55, -2.75], [1, .55, -2.75]];
    let act = null; const DUR = { vo: .8, nhay: .8, xoay: .9, cui: .9, ngoi: 1 };
    every(t => {
      const u = act ? Math.min(1, (t - act.t0) / DUR[act.k]) : 1, a = act && u < 1 ? act.k : '', w = sin(u * PI), hero = C.hero.a.root;
      cast.forEach((c, i) => { if (!c.up) return; const g = c.g; g.position.y = c.y0 + (a === 'nhay' ? w * 1.5 : c.party ? abs(sin(t * 5 + i * .8)) * .55 : abs(sin(t * 2.4 + i * .9)) * .1); g.rotation.set(a === 'cui' ? w * .8 : 0, a === 'xoay' ? u * 2 * PI : sin(t * 1.4 + i) * .16, c.party ? sin(t * 5 + i) * .16 : 0); const k = a === 'vo' ? 1 + abs(sin(u * 3 * PI)) * .2 : 1; g.scale.set(.92 * k, .92 / k * (a === 'ngoi' ? 1 - w * .45 : 1), .92 * k); });
      if (a === 'xoay') hero.rotation.y = P.yaw + u * 2 * PI; else if (a === 'cui') hero.rotation.x = w * .7; else if (a === 'ngoi') { hero.rotation.x = -w * .45; hero.position.y -= w * .5; } else hero.rotation.x = 0;
    });
    const doAct = async k => { act = { k, t0: C.now }; if (k === 'nhay') C.jump(); else G.sfx('pop'); if (k === 'vo') quiet(m.play('cheer', 800)); await m.nap(950); };
    const join = async (it, from) => { const i = cast.length, s = SPOTS[i % SPOTS.length], c = m.prop(draw(it), from.x, from.y, from.z, { s: .92, shadow: false }); c.it = it; cast.push(c); G.sfx('star'); await c.move(X + s[0], s[1], Z + s[2], 900, 3.2); c.up = true; note(TUNE[i % 6]); };

    // ---------- rèm sân khấu: khép lại khi trên sân khấu đã có bạn trùng tên với thứ cô gọi (để chỉ còn đúng một con cá)
    const curtain = [-1, 1].map(s => m.prop(p => { for (let i = 0; i < 8; i++) p.cyl(-s * (.55 + i * 1.02), 0, (i % 2) * .22, .62, 6.6, i % 2 ? '#1f8a63' : '#2fb083', { seg: 8 }); p.box(-s * 4.1, 0, .3, 8.2, .35, .9, GOLD); }, X - 4 + s * 8.3, .1, Z - .9, { shadow: false })); let shut = .05; curtain.forEach(c => { c.g.scale.x = .05; });
    const drape = async (to, ms = 800) => { const a = shut; if (a === to) return; shut = to; await m.tween(ms, u => curtain.forEach(c => { c.g.scale.x = a + (to - a) * u; })); }, kindOf = x => x.split(':')[0];

    // ---------- Tiếng Vang: chỉ ra ở đoạn truyện; lúc đang hỏi thì khung đặt quái cạnh sân
    const vang = m.prop(p => p.part(0, 0, 0, vangArt, (g, t) => { g.position.y = abs(sin(t * 3.1)) * .3; g.rotation.z = sin(t * 2.2) * .1; }), X + 5.6, 0, Z - 2, { s: 1.05 }), waves = [0, 1, 2].map(i => m.prop(p => p.ring(0, 0, 0, 1, .045, '#6fe0c8', { seg: 24, flat: 1 }), 0, 0, 0, { shadow: false })); let loud = 0;
    every(t => waves.forEach((w, i) => { const u = (t * .9 + i / 3) % 1, v = vang.g.position; w.g.visible = t < loud; w.g.position.set(v.x, v.y + 1.1, v.z + .5); w.g.scale.setScalar(.8 + u * 2.6); }));
    const hideV = () => { vang.g.visible = false; }, showV = (x, z) => { vang.x = x; vang.z = z; vang.y0 = .14; vang.g.position.set(x, .14, z); vang.g.visible = true; };
    const shout = async s => { loud = C.now + 4; try { await m.say(s, 'vang'); } finally { loud = 0; } };

    // ---------- CHẠM ĐÚNG THỨ TỰ. r: lệnh; size: số đạo cụ bày ra
    const lit = [], shine = () => { const s = m._last, g = s.pad.g, i = lit.length, off = every(t => { g.position.y = .5 + abs(sin(t * 4.5 + i)) * .4; g.rotation.y = sin(t * 3 + i) * .4; }), b = beam('#fff0a0', s.x, s.z); lit.push({ s, it: s.o.it, off, b }); note(TUNE[i], .35); };
    const clear = () => lit.splice(0).map(l => { l.off(); l.b.remove(); l.s.pad.g.visible = false; return l; });
    const fly = async () => { await drape(.05); for (const l of clear()) await join(l.it, { x: l.s.x, y: .7, z: l.s.z }); };
    // sai lần 1: nói tên thứ bé vừa chọn, rồi nhắc đúng việc đang cần (câu đầu tiên sai thì nhắc chậm cả phần còn lại). Sai lần 2: nhắc ngắn, chỉ chỗ sáng.
    const guide = (q, name, say) => { let n = 0, deep = false; q.explain = (x, y) => { const l = [].concat(say(x, y)); q.reask = n ? l.slice(0, 1) : l; return [...name(x, y), ...(n++ ? [] : [OLD.slow])]; }; q.brief = (x, y) => { if (deep) return null; deep = true; return [].concat(say(x, y)).slice(0, 1); }; return q; };
    const touch = async (r, size, o = {}) => {
      hideV(); const n = r.steps.length, rest = r.scene.filter(x => !r.steps.includes(x)).slice(0, size - n), ps = o.parts || slowParts(r), ks = r.scene.map(kindOf);
      if (!o.at && cast.some(c => ks.includes(kindOf(c.it)))) quiet(drape(1));
      await m.order(guide({ key: o.key || 'nghe-' + r.steps.map(s => (r.withCol ? s.replace(':', '-') : kindOf(s))).join('+'), label: o.label || 'Nghe: ' + r.parts.join(', rồi '), at: o.at || (size > 5 ? { x: X - .5, z: Z + 8 } : undefined), shot: o.shot, gap: size > 5 ? 4 : size > 4 ? 4.7 : 5.2,
        items: [...r.steps.map((it, i) => ({ it, pos: i })), ...rest.map(it => ({ it }))].map(x => ({ ...x, color: CREAM, y: 1, build: q => q.at(0, .22, -.5, 0, draw(x.it), 1.25) })),
        ask: o.ask || (again => (again ? r.text : [...(o.intro || []), r.text])),
        placed: async (x, k) => { shine(); if (o.placed) await o.placed(k); else if (o.tell && !k && n === 2) await m.say(OLD.one); else await m.nap(450); }, after: o.after || (async () => { const t = n > 2 ? m.say(inOrder(r)) : null; if (t) quiet(t); await fly(); if (t) await t; }) },
      o.name || ((x, pos) => { const k = kindOf(x.it), w = r.steps[pos]; return r.steps.slice(pos + 1).includes(x.it) ? [THIS[k], OLD.late] : r.withCol && k === kindOf(w) ? [NOTCOL[w.split(':')[1]]] : [THIS[k]]; }), (x, pos) => ps.slice(pos)));
    };

    // ---------- ĐẶT LÊN CẢNH: mức 1 dặn từng việc; mức 2, 3 dặn một lần cho cả ba, phải nhớ
    const setUp = async () => {
      hideV(); const seat = one(SEATS), ks = Object.keys(seat), use = lv === 1 ? any(ks, 2) : ks, c0 = any(CS, 3), all = ks.map(k => putOn(k, seat[k])), sit = [];
      const bins = G.shuffle([...Object.keys(DECO), ...(lv === 3 ? ['cauvong'] : [])]).map(id => ({ id, color: CREAM, y: 1, build: q => q.at(0, .15, 0, 0, SETS[id]) }));
      await m.sort(guide({ key: 'dat-' + use.join('-') + '-' + lv, label: 'Nghe rồi đặt: ' + use.map(k => `${bare(k)} lên ${DECO[seat[k]]}`).join(', '), bins, keep: lv < 3, items: use.map((k, i) => ({ k, it: k + ':' + c0[i], bin: seat[k], build: q => q.at(0, .1, 0, 0, draw(k + ':' + c0[i]), .75) })),
        ask: again => (lv === 1 ? (again ? null : OLD.put) : [...(again ? [] : [OLD.put]), ...all]), show: lv === 1 ? it => m.say(putOn(it.k, seat[it.k])) : null,
        placed: async it => { const s = m._last; m.carry(null); const c = m.prop(draw(it.it), s.x, 1.25, s.z - .1, { s: .75, shadow: false }), i = sit.length, off = every(t => { c.g.position.set(s.x, 1.4 + abs(sin(t * 4 + i)) * .22, s.z - .1); c.g.rotation.y = sin(t * 2.6 + i) * .35; }); sit.push({ c, s, off, it: it.it }); note(TUNE[i]); await m.nap(700); },
        after: async () => { for (const x of sit) { x.off(); x.c.remove(); await join(x.it, { x: x.s.x, y: 1.4, z: x.s.z }); } } }, (it, b) => [THIS[b.id]], it => putOn(it.k, it.bin)));
    };

    // ---------- RA PHỐ: ngã tư ba lối; chọn nơi theo lời dặn, tới nơi thì làm nốt việc còn nhớ
    const outing = async () => {
      const cx = C.road(4), cz = C.road(3), to = one(Object.keys(GO)), want = lv === 1 ? [] : any(KS, lv - 1), D = C.blocks[to], SP = { home: [-9.2, -8.6], robot: [9.2, -8.6], post: [-9.2, 6.6] };
      const rest = want.map((k, i) => (i ? 'Rồi ' : 'Chạm vào ') + KIND[k] + '.'), cmd = [GO[to], ...rest];                             // nơi đến, và việc phải nhớ khi tới nơi
      showV(X + 5.6, Z - 2);
      C.freeze(true); m.shot({ x: X, z: Z - 1, y: 3, yaw: 0, dist: 19, pitch: .35 }); const box = m.prop(chest, vang.x + 2.4, 0, vang.z + .4, { s: .8 }); quiet(m.say(N.run)); await m.nap(700); G.sfx('pop'); quiet(box.move(X + 14, 7, Z - 16, 1500, 5)); await vang.move(X + 12.6, 7, Z - 16, 1500, 5); m.shot(null); free(); box.remove();
      vang.g.visible = false; const view = { x: cx, z: cz - 1.4, y: 1, yaw: 0, dist: 35, pitch: .82 }; await m.go({ x: cx, z: cz + 1 }, { say: C.T0.follow, icon: '📻', r: 4 }); m.shot(view);
      await m.choose(guide({ key: 'toi-' + to + '-' + lv, label: 'Nghe rồi đi tới ' + D.name + want.map(k => ', ' + KIND[k]).join(''), options: Object.keys(GO).map(id => ({ ok: id === to, id, color: CREAM, y: 5.2, html: C.blocks[id].icon, at: { x: cx + SP[id][0], z: cz + SP[id][1] } })), ask: again => { m.shot(view); return m.say(cmd); } }, x => [THIS[x.id]], () => cmd));
      // Tiếng Vang nấp sau hàng đạo cụ
      const vx = D.x + (lv === 3 ? 2.35 : 0), vz = D.z + 1.2; const box2 = m.prop(chest, vx - (lv === 3 ? 4.7 : 5.2), 0, vz, { s: .95 }), got = [];
      const pack = async () => { for (const l of clear()) { got.push(l.it); const f = m.prop(draw(l.it), l.s.x, .6, l.s.z, { shadow: false }); G.sfx('pop'); await f.move(box2.x, .8, box2.z, 600, 2.2); f.remove(); } G.sfx('pop'); showV(vx, vz); await shout([N.why, N.give]); };
      if (lv === 1) await touch(one(TWO1), 4, { at: to, tell: true, after: pack });
      else {
        const cs = any(CS, 3), scene = [...want, ...any(KS.filter(k => !want.includes(k)), 3)].map((k, i) => k + ':' + cs[i % 3]), r = R(scene, scene.slice(0, want.length), false);
        await touch(r, scene.length, { at: to, key: 'nho-' + to + '-' + want.join('+'), label: 'Nhớ lời dặn: ' + r.parts.join(', rồi '), ask: again => (again ? rest : [N.recall, N.horn]), after: pack });
      }
      free(); box2.remove(); hideV(); m.carry({ build: p => p.at(0, -.1, 0, 0, chest, .8) }); await m.go('music', { say: N.dance, icon: '🎭' }); C.freeze(true); m.shot({ x: X, z: Z + 1.4, y: 2.4, yaw: 0, dist: 22, pitch: .45 }); m.carry(null);
      for (const it of got) await join(it, { x: P.x, y: 2.6, z: P.z }); free();
    };

    // ---------- NHẢY THEO LỜI: giẫm lên búp bê nào thì bé làm động tác ấy, cả dàn đạo cụ làm theo
    const dance = async () => {
      hideV(); quiet(drape(.05)); const seq = any(AS, lv + 1), txt = seq.map(doSay), more = any(AS.filter(k => !seq.includes(k)), 1);
      await m.order(guide({ key: 'nhay-' + seq.join('-'), label: 'Nghe rồi nhảy: ' + seq.map(k => ACT[k]).join(', '), gap: seq.length > 3 ? 4.7 : 5.4, lift: false, shot: { z: Z + 2.6, y: 2, dist: 23, pitch: .42 },
        items: [...seq.map((k, i) => ({ k, pos: i })), ...more.map(k => ({ k }))].map(x => ({ ...x, color: CREAM, y: 1, build: q => q.at(0, -.05, -.5, 0, DOLL[x.k], 1.25) })), ask: () => txt,
        placed: async x => { const s = m._last, b = beam('#fff0a0', s.x, s.z); await doAct(x.k); b.remove(); }, after: async () => { for (const k of seq) await doAct(k); } },
      (x, pos) => [choseSay(x.k), ...(x.pos > pos ? [seq.length > 2 ? OLD.lateDo : OLD.order] : [])], (x, pos) => txt.slice(pos)));
    };

    // ---------- CÂU CÓ ĐIỀU KIỆN: nhìn đèn nào sáng rồi mới biết chạm cái gì
    const stands = [], lamps = async () => {
      const [a, b] = one(IFS), on = G.shuffle(Object.keys(LAMP)), of = { cam: a, tim: b }, col = one(CS), its = [of[on[0]], of[on[1]], ...any(KS.filter(k => k !== a && k !== b), 2)].map(k => k + ':' + col), r = R(its, its.slice(0, 2), false);
      const said = Object.keys(LAMP).map(c => ifSay(c, of[c])), LC = c => LAMP[c].c;
      const stand = (c, x) => { const at = (f, dz = 0) => { const q = m.prop(f, x, 0, Z + .6 + dz, { s: 1.3, shadow: !dz }); stands.push(q); return q; }; at(p => { p.cyl(0, 0, 0, .8, .2, INK, { seg: 14 }); p.cyl(0, .1, 0, .13, 3.1, '#6b6485', { seg: 8 }); p.cyl(0, 3.9, -.5, .95, 1, LC(c), { rx: PI / 2, r2: 1.1, seg: 18 }); p.cyl(0, 3.9, .5, .92, .06, '#2f2b3d', { rx: PI / 2, seg: 18, flat: 1 }); p.ring(0, 3.9, .55, 1.02, .14, LC(c), { seg: 20 }); });
        return at(p => { p.cyl(0, 3.9, .5, .92, .08, LC(c), { rx: PI / 2, seg: 18, flat: 1 }); p.ball(0, 3.9, .58, .5, '#ffffff', { sz: .3, flat: 1, seg: 12 }); for (let i = 0; i < 8; i++) { const w = i * PI / 4; p.box(Math.cos(w) * 1.35, 3.9 + sin(w) * 1.35, .5, .28, .7, .1, LC(c), { rz: w - PI / 2, flat: 1 }); } }, .02).g; };
      const L = { cam: stand('cam', X - 5.2), tim: stand('tim', X + 5.2) }, turn = c => { for (const k in L) L[k].visible = k === c; }; turn(on[0]); let now = 0;
      await touch(r, 4, { key: 'den-' + on[0] + '-' + a + '-' + b, label: 'Đèn cam: ' + KIND[a] + ', đèn tím: ' + KIND[b] + '. Đèn ' + LAMP[on[0]].n + ' sáng trước', parts: on.map(c => ifSay(c, of[c])), ask: () => [...said, OLD.lamp],
        placed: async k => { await m.nap(500); if (k) return; now = 1; G.sfx('star'); turn(on[1]); await m.say(OLD.lamp); },
        name: x => (!now && x.it === its[1] ? [ifSay(on[1], of[on[1]]), N.off] : [THIS[kindOf(x.it)]]), after: fly, shot: { y: 2.6, dist: 21, pitch: .42 } });
      stands.splice(0).forEach(p => p.remove());
    };

    // ---------- MỞ: cô đưa bộ đàm, Tiếng Vang nhại lời
    showV(X + 1.2, Z - .3); C.freeze(true); quiet(m.walk(X - 2, Z + 10)); m.shot({ x: X + .5, z: Z - 3, y: 3, yaw: 0, dist: 14, pitch: .28 }); await shout(N.vang); m.shot({ x: cat.x + 1.6, z: cat.z, y: 2, yaw: 0, dist: 10, pitch: .25 }); await m.nap(300); await m.say(N.hide); hideV(); m.shot(null); C.halt(); free(); await m.go({ x: X + 4.5, z: Z + 8 }, { say: N.only, icon: '📻', r: 1.8 }); has = true; G.sfx('star');

    if (lv === 1) { await touch(one(ONE1), 4, { intro: [OLD.call, OLD.rule] }); await setUp(); await outing(); await dance(); }
    else if (lv === 2) { await touch(one(TWO2), 5, { intro: [OLD.call, OLD.echo] }); await setUp(); await outing(); await dance(); await touch(one(long(3)), 6, { intro: [OLD.call, OLD.m3] }); }
    else { await setUp(); await lamps(); await outing(); await dance(); await touch(one(long(4)), 6, { intro: [OLD.call, OLD.m4] }); }

    // ---------- KẾT: rèm khép rồi mở, đúng các đạo cụ bé đã gọi cùng nhảy, Tiếng Vang hát bè
    C.freeze(true); C.pal.spot = { x: X - 10.4, z: Z + 2.6 }; quiet(m.walk(X - 8, Z + 2.4)); m.shot({ x: X - 3.4, z: Z - 3, y: 3.4, yaw: 0, dist: 17.5, pitch: .2 });
    await drape(1, 900); G.sfx('pop'); showV(X + 5.6, Z - .2); quiet(vang.move(X + 2.4, 0, Z + 1, 700, 1.5)); await m.say(N.sing); G.sfx('win'); cast.forEach(c => { c.party = true; }); await drape(.05, 1100);
    ['#ff6b6b', '#ffd23f', '#5ecb6b', '#4db8f0', '#ff7fb0'].forEach((c, i) => beam(c, X - 10 + i * 3, Z - 4.4, 1.3, 9)); ['#ff6b6b', '#4db8f0', '#ffd23f', '#ff7fb0', '#5ecb6b', '#8a6be0'].forEach((c, i) => m.prop(p => p.part(0, 0, 0, q => { q.ball(0, 0, 0, .5, c, { sy: 1.15 }); q.cone(0, -.72, 0, .12, .16, c, { seg: 5 }); q.cyl(0, -1.7, 0, .02, 1, '#ffffff', { seg: 4 }); }, (g, t) => { g.position.y = (t * .9 + i * 1.3) % 8; g.position.x = sin(t + i) * .5; }), X + [-13.5, -12, -10.6, 3.2, 4.8, 6.4][i], 2, Z - 2.4, { shadow: false }));
    quiet(m.play('cheer', 2600)); cat.anim = 'cheer'; await shout(N.vang); for (let i = 0; i < 6; i++) { note(TUNE[i], .3, .2); await m.nap(230); }
  }

  const story = h => [`${h} ơi, sắp mở màn rồi! Con giúp cô nhé?`, N.s2];
  const lines = () => {
    const l3 = long(3), l4 = long(4);
    return [...new Set([...Object.values(OLD), ...Object.values(THIS), ...Object.values(NOTCOL), ...Object.values(N), C.T0.follow, ...[...ONE1, ...TWO1, ...TWO2, ...l3, ...l4].map(r => r.text), ...[...ONE1, ...TWO2, ...l3, ...l4].flatMap(slowParts), ...KS.flatMap(k => [`Chạm vào ${KIND[k]}.`, `Rồi ${KIND[k]}.`]), ...[...l3, ...l4].map(inOrder),
      ...SEATS.flatMap(s => Object.keys(s).map(k => putOn(k, s[k]))), ...Object.values(GO), ...IFS.flatMap(([a, b]) => [ifSay('cam', a), ifSay('tim', b)]), ...AS.flatMap(k => [doSay(k, 0), doSay(k, 1), choseSay(k)])])];
  };
  C.mission({ id: 'c_simon', thay: 'ch_simon', kid: 'bum', area: 'kn', skill: 'kn.nghe', title: 'Tiếng Vang giấu đạo cụ', icon: '🎧', giver: 'nmusic', levels: 3, total: [5, 6, 6], story, end: OLD.end, quai: vangArt, steps, lines });
})();

