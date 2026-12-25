// Nhiệm vụ của Bum: thám tử quy luật ở Xưởng Vẽ. Sơn hàng rào, tìm lá cờ sai, lần theo vết sơn khắp phố, rồi bắt được "thủ phạm" là cái đuôi của chú Khỉ Lem
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)], uniq = l => [...new Set(l)];
  const HEX = { r: '#ff4055', y: '#ffd21f', g: '#46b83f', b: '#2f86ea', p: '#9a55dd' }, NM = { r: 'đỏ', y: 'vàng', g: 'xanh lá', b: 'xanh dương', p: 'tím' }, INK = '#2b2140', CREAM = '#fffaf0', WOOD = '#d99a55', KEYS = Object.keys(HEX);
  const at = (u, i) => u[i % u.length], run = (u, n) => Array.from({ length: n }, (_, i) => at(u, i)), names = s => [...s].map(c => NM[c]).join(', ');

  // ---------- kho đề
  const U1 = ['ry', 'by', 'rg', 'yp', 'br', 'gy'], U2 = ['ryb', 'gyp', 'rry', 'bby', 'ryy', 'gpp'], ABC = ['ryb', 'gyp', 'bry', 'ygr'], U4 = ['rryy', 'bbyy', 'ryrb', 'ypyg'];
  const NUMS = { 2: [2, 4, 1, 6].map(a => ({ k: 2, given: [a, a + 2, a + 4], next: [a + 6, a + 8, a + 10], no: [a + 7, a + 9] })), 3: [...[1, 2, 3].map(a => ({ k: 3, given: [a, a + 3, a + 6], next: [a + 9, a + 12, a + 15], no: [a + 10, a + 13] })), { k: 4, given: [4, 8, 12], next: [16, 20], no: [14, 18] }] };
  const EMO = { s: ['⭐', 'ngôi sao'], t: ['❤️', 'trái tim'], h: ['🌸', 'bông hoa'], c: ['🔔', 'cái chuông'] }, TRIO = ['sth', 'hcs', 'tsc', 'cht'];
  // mỗi dây: quy luật u, chỗ thiếu hole, dài n; ba dây thiếu ba món khác nhau
  const ropes = (lv, [x, y, z]) => lv === 1 ? [{ u: x + y, hole: 5, n: 6 }, { u: y + x, hole: 5, n: 6 }, { u: x + z, hole: 5, n: 6 }] : [{ u: x + x + y, hole: 4, n: 7 }, { u: x + y + y, hole: 5, n: 7 }, { u: x + y + z, hole: 5, n: 7 }];
  const KIND = { aab: 'hai cái giống nhau, rồi một cái khác', abb: 'một cái, rồi hai cái giống nhau', abc: 'ba cái khác nhau' }, SAME = { aab: ['rry', 'bby', 'ggp'], abb: ['ryy', 'gpp', 'brr'], abc: ['ryb', 'gyp', 'bry'] };
  const SPOT = { music: ['nmusic', 'Nhà Hát'], build: ['nbuild', 'Công Trường'], post: ['npost', 'Bưu Điện'] };

  // ---------- lời
  const T = {
    f0: 'Hàng rào này sơn theo quy luật đó con.', f1: 'Con đọc màu từ thanh đầu tiên nhé.', f2: 'Con vào xô sơn để sơn tiếp cho đúng.', f3: 'Có mấy thanh ở giữa bị trôi mất màu.', fOk: 'Hàng rào đẹp quá! Quy luật chạy đều tăm tắp.', more: 'Vẫn còn chỗ chưa sơn đó con.', more2: 'Con sơn hết rồi hãy vào ô dấu tích.',
    w0: 'Giờ mình treo cờ nào. Ủa, có một lá phá quy luật!', w2: 'Con đứng vào ô số dưới lá cờ sai nhé.', w3: 'Lần này có hai quy luật: màu và to nhỏ.', none: 'Con đứng vào một ô số trước nhé.', okc: 'Lá này đúng màu rồi con.', okb: 'Lá này đúng màu và đúng cỡ rồi.', size: 'Cỡ cờ là to, nhỏ, rồi lặp lại.', sz: 'Màu đúng, nhưng cỡ sai rồi.', co: 'Cỡ đúng, nhưng màu sai rồi.', wOk: 'Con tinh mắt quá! Chú sửa lại ngay.',
    t0: 'Ơ, thủ phạm để lại vết sơn theo quy luật kìa!', t2: 'Con lên xe đuổi theo vết sơn nhé!', t3: 'Vết tiếp theo màu gì? Con lái xe tới đó nhé.', t4: 'Vết ở ô ngôi sao màu gì? Con lái xe tới đó nhé.', t6: 'Con đọc qua ô dấu hỏi, rồi tới ngôi sao.', tOk: 'Đúng vết rồi! Thủ phạm đã qua đây.',
    n0: 'Thủ phạm nhảy qua mấy ô số này đây!', n1: 'Con nhảy tiếp theo quy luật nhé.', nOk: 'Hay quá! Dấu sơn dẫn tới dây trang trí.',
    s0: 'Có gì quét qua làm rơi đồ trên dây!', s1: 'Con mang món này về dây đang thiếu nó.', s2: 'Dải màu của con giống quy luật dây nào?', s3: 'Con nhìn cách lặp lại, đừng nhìn màu nhé.', sOk: ['Cám ơn thám tử! Dây đẹp như mới rồi.', 'Thủ phạm dài dài, cong cong như dấu hỏi.', 'Chóp của nó dính sơn xanh nữa đó!'],
    back: 'Ai dài, cong, dính sơn xanh nhỉ? Mình về Xưởng Vẽ tìm nhé!', r0: 'La la la! Chú vừa hát vừa vẫy đuôi đây!', r1: 'Con nhìn đuôi chú kìa! Tới bắt quả tang thôi!', r2: 'Ối! Thủ phạm là cái đuôi của chú!', r3: 'Chú vui là đuôi tự vẽ, chú chẳng hay biết gì.',
    m1: 'Con dạy đuôi chú vẽ nhé. Con chọn màu, đuôi chấm lên tranh.', own0: 'Con nghĩ ra quy luật ba dấu để dạy đuôi chú nhé.', own1: 'Con chấm ba dấu đầu, có ít nhất hai màu.', own2: 'Rồi con chấm lặp lại y như thế.', same: 'Con đang dùng có một màu thôi.', same2: 'Ba dấu đầu cần ít nhất hai màu nhé.', rep: 'Ba dấu sau phải giống ba dấu đầu.', mOk: 'Đuôi chú biết vẽ đúng quy luật rồi!', fly: 'Con nhìn lên kìa! Dây cờ theo quy luật của con!',
    end: 'Ngày hội Cầu Vồng bắt đầu! Cám ơn thám tử quy luật!',
  };
  const S = {
    rule: u => `Quy luật là ${names(u)}, rồi lặp lại.`, read: u => `${cap(names(u + u))}.`, look: i => `Con nhìn chỗ số ${N[i + 1]}.`, got: c => `Con sơn chỗ đó màu ${NM[c]}.`, must: c => `Chỗ này phải là màu ${NM[c]}.`,
    flag: i => `Con nhìn lá cờ số ${N[i + 1]}.`, is: c => `Lá đó đang màu ${NM[c]}.`, bigF: b => (b ? 'Lá cờ này phải to.' : 'Lá cờ này phải nhỏ.'),
    spot: (b, c) => `${SPOT[b][1]} có vết ${NM[c]}.`, went: c => `Con tới chỗ vết ${NM[c]}.`, next: c => `Vết mình tìm phải màu ${NM[c]}.`,
    nums: l => `${cap(l.map(n => N[n]).join(', '))}.`, step: n => `Con vào ô số ${N[n]}.`, plus: (a, k) => `Từ ${N[a]}, thêm ${N[k]} là ${N[a + k]}.`, each: k => `Con biết vì mỗi lần thêm ${N[k]}.`,
    hold: e => `Con đang mang ${EMO[e][1]}.`, rope: u => `Dây này là ${[...u].map(e => EMO[e][1]).join(', ')}, rồi lặp lại.`, miss: e => `Dây này đang thiếu ${EMO[e][1]}.`, mine: k => `Dải của con: ${KIND[k]}.`, its: k => `Dây này: ${KIND[k]}.`,
  };
  const story = h => [`${h} ơi, chiều nay có Ngày hội Cầu Vồng!`, 'Chú sơn cờ đẹp lắm, mà ai đó cứ làm lem hết.', 'Con làm thám tử quy luật giúp chú nhé?'];

  // ---------- hình
  const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${s}</svg>`;
  const hole = (x, y, r, t = '?') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-dasharray="6 5"/><text x="${x}" y="${y + r * .5}" font-size="${r * 1.45}" font-weight="900" text-anchor="middle" fill="${INK}">${t}</text>`;
  const dotsS = (l, w = 38) => svg(l.length * w, w + 4, l.map((c, i) => HEX[c] ? `<circle cx="${(i + .5) * w}" cy="${w / 2 + 2}" r="${w * .4}" fill="${HEX[c]}" stroke="${INK}" stroke-width="3"/>` : hole((i + .5) * w, w / 2 + 2, w * .4, c)).join(''));
  const ropeS = (r, w = r.n > 6 ? 35 : 42) => svg(r.n * w, w + 10, `<path d="M2 8q${r.n * w / 2} 12 ${r.n * w - 4} 0" stroke="#8a5a34" stroke-width="4" fill="none"/>` + run(r.u, r.n).map((e, i) => i === r.hole ? hole((i + .5) * w, w / 2 + 7, w * .4) : `<text x="${(i + .5) * w}" y="${w / 2 + 20}" font-size="${w * .8}" text-anchor="middle">${EMO[e][0]}</text>`).join(''));
  const blot = (p, c, r = 1) => { p.cyl(0, 0, 0, r, .1, HEX[c], { seg: 18, flat: 1 }); for (let i = 0; i < 6; i++) { const a = i * 1.05 + r; p.cyl(Math.cos(a) * r * 1.05, 0, Math.sin(a) * r * 1.05, r * (.36 - (i % 3) * .08), .09, HEX[c], { seg: 9, flat: 1 }); } };
  const no = (p, i, y, z) => p.sign(0, y, z, String(i + 1), { w: .8, h: .62, bg: CREAM, board: false });
  // thanh hàng rào đầu nhọn; dấu tròn trên khung tranh
  const plank = (c, i) => p => { const h = c ? HEX[c] : '#f1ece2'; p.box(0, 0, 0, 1.36, 2.3, .34, h, { flat: 1 }); p.roof(0, 2.3, 0, 1.36, .62, .34, h, { flat: 1 }); no(p, i, .62, .19); if (!c) p.sign(0, 1.35, .19, '?', { w: .9, h: .95, bg: '#f1ece2', board: false }); };
  const spotD = (c, i) => p => { p.cyl(0, 2.45, 0, 1.1, .16, c ? HEX[c] : '#efe7d6', { rx: PI / 2, seg: 22, flat: 1 }); if (c) p.cyl(-.35, 2.85, .1, .2, .1, '#ffffff', { rx: PI / 2, seg: 9, flat: 1 }); no(p, i, .35, .12); };
  const flag = (c, big = true) => p => { const k = big ? 1 : .55; p.cyl(0, 0, 0, .1, 3.7, CREAM, { seg: 7 }); p.ball(0, 3.75, 0, .2, '#ffc63d', { seg: 8 }); p.box(1.08 * k, 3.5 - 1.75 * k, 0, 2.05 * k, 1.75 * k, .12, HEX[c], { flat: 1 }); };
  const bucket = (c, mid) => p => p.at(0, 0, mid ? -1.5 : -2, 0, q => { q.cyl(0, 0, 0, .95, 1.35, '#d5dfeb', { r2: 1.15, seg: 14 }); q.cyl(0, .4, 0, 1.06, .5, HEX[c], { seg: 14 }); q.cyl(0, 1.3, 0, 1.12, .12, HEX[c], { seg: 14, flat: 1 }); q.ball(.55, 1.2, .95, .24, HEX[c], { seg: 7, sy: 1.8 }); }, mid ? .82 : 1);

  // ---------- sơn theo quy luật (hàng rào hoặc tranh). want: dãy đúng (null: bé tự nghĩ), blanks: các chỗ trống
  async function paint(m, o) {
    const n = o.n, gap = o.gap, now = Array.from({ length: n }, (_, i) => o.blanks.includes(i) ? null : o.want[i]), done = []; let X, Z, mark = null; const things = [];
    const X0 = i => X + (i - (n - 1) / 2) * gap, draw = i => { if (things[i]) things[i].remove(); things[i] = m.prop(o.draw(now[i], i), X0(i), 0, Z, { shadow: false }); };
    const cur = () => o.blanks.find(i => now[i] == null), put = c => { const i = cur(); if (i == null) return G.sfx('wrong'); now[i] = c; done.push(i); draw(i); things[i].move(X0(i), 0, Z, 300, .7).catch(() => {}); };
    const goal = () => o.want || (now[0] && now[1] && now[2] && uniq(now.slice(0, 3)).length > 1 ? run(now.slice(0, 3), n) : run('ryb', n)), clear = () => { while (done.length) { const i = done.pop(); now[i] = null; draw(i); } };
    const at0 = C.place(o.at || 'art'); X = at0.x; Z = at0.z - 7; for (let i = 0; i < n; i++) { draw(i); if (o.pop) { G.sfx('pop'); await m.nap(70); } }
    mark = m.label('<div style="font-size:58px">🖌️</div>', () => { const i = cur(); return i == null ? { x: X, y: -99, z: Z } : { x: X0(i) + .3, y: o.top, z: Z }; }, { far: 300, min: .6 });
    await m.make({ key: o.key, label: o.label, at: 'art', shot: { z: -1.6, y: 2, dist: 22, pitch: .56 },
      // xô giữa lùi ra sau để đi từ xô này sang xô kia hay sang ô ✔ không giẫm nhầm
      build: a => { o.pots.forEach((c, i) => a.pad((i - (o.pots.length - 1) / 2) * 6, o.pots.length > 2 && i === 1 ? -2.6 : -.4, '', () => put(c), { build: bucket(c, o.pots.length > 2 && i === 1), color: HEX[c], y: .6 })); a.pad(-10, 4, '↩️', () => { if (done.length) { const i = done.pop(); now[i] = null; draw(i); } }, { color: '#ffb98a' }); },
      check: () => { if (cur() != null) return 'more'; if (!o.want && uniq(now.slice(0, 3)).length < 2) return 'same'; const g = goal(), i = now.findIndex((c, k) => c !== g[k]); return i < 0 ? true : { i, got: now[i], want: g[i] }; },
      reset: clear, wrong: () => { clear(); if (o.want) o.blanks.forEach((i, k) => put(k === o.blanks.length - 1 ? o.pots.find(c => c !== o.want[i]) : o.want[i])); else [...'rybrrb'].forEach(put); },
      solve: async fast => { const g = goal(); clear(); for (const i of o.blanks) { put(g[i]); if (!fast) { G.sfx('pop'); await m.nap(650); } } },
      ask: o.ask, explain: r => r === 'more' ? [T.more, T.more2] : r === 'same' ? [T.same, T.same2] : [S.look(r.i), S.got(r.got), o.want ? S.rule(o.u) : T.rep, S.must(r.want)], after: o.after });
    mark.remove(); return { things, now };
  }

  // ---------- dãy có đúng một chỗ sai: đổi đúng một lá thì dãy lặp lại đều, và chỉ một lá như thế
  const periodic = s => [1, 2, 3, 4].some(p => p * 2 <= s.length && s.every((c, i) => i < p || c === s[i - p]));
  const fixes = s => s.map((_, i) => KEYS.some(c => c !== s[i] && periodic(s.map((x, k) => (k === i ? c : x)))) ? i : -1).filter(i => i >= 0);
  function spoil(u, n) { const good = run(u, n); for (;;) { const w = 2 + Math.floor(Math.random() * (n - 3)), c = pick(uniq([...u]).filter(x => x !== good[w])), s = good.map((x, i) => (i === w ? c : x)), f = fixes(s); if (f.length === 1 && f[0] === w) return { good, s, w }; } }

  const numLine = (n, extra) => `<div class="CT-c item" style="font-size:60px;padding:4px 26px">${n.join(' &nbsp; ')} &nbsp; ${extra ? '…' : ''}</div>`;

  C.mission({ id: 'quyluat', kid: 'bum', area: 'toan', skill: 'toan.quyluat', title: 'Thám tử quy luật', icon: '🖌️', giver: 'nart', levels: 3, total: [5, 6, 6], story, end: T.end,
    steps: async (m, lv) => {
      const A = C.blocks.art, X = A.x, Z = A.z, P = C.player, hold = async f => { C.freeze(true); try { return await f(); } finally { C.freeze(false); } };

      // 1. hàng rào
      const u1 = pick(lv === 1 ? U1 : lv === 2 ? U2 : U4), n1 = [6, 9, 12][lv - 1], blanks = lv === 1 ? [4, 5] : lv === 2 ? [6, 7, 8] : pick([[5, 7, 8, 10], [4, 6, 9, 11], [5, 6, 8, 11]]), more = c => G.shuffle([...c, ...G.shuffle(KEYS.filter(k => !c.includes(k)))].slice(0, 3));
      const fence = await paint(m, { key: `hangrao-${u1}`, label: `Sơn hàng rào: ${names(u1)}`, u: u1, n: n1, gap: [1.9, 1.7, 1.55][lv - 1], want: run(u1, n1), blanks, pots: lv === 1 ? G.shuffle([...u1]) : more(uniq([...u1])), draw: plank, top: 4.1, ask: lv === 1 ? [T.f0, S.read(u1), T.f2] : lv === 2 ? [T.f0, T.f1, T.f2] : [T.f0, T.f3, T.f2], after: T.fOk });
      const fenceTo = (y, ms) => fence.things.forEach((t, i) => t.move(X + (i - (n1 - 1) / 2) * 1.55, y, Z - 1.6, ms).catch(() => {})); fenceTo(-4, 900);   // cất hàng rào xuống để khỏi rối mắt lúc tìm cờ, lát nữa nhô lên lại

      // 2. lá cờ sai
      const u2 = pick((lv === 1 ? U1 : lv === 2 ? U2 : ABC).filter(u => u !== u1)), n2 = lv === 1 ? 6 : 8, g2 = lv === 1 ? 3 : 2.55; let q = spoil(u2, n2); const big = run(lv === 3 ? [1, 0] : [1], n2), bad = lv === 3 && Math.random() < .6; if (bad) { q.s = q.good; q.w = pick([2, 3, 4, 5]); }
      const size = big.map((b, i) => (bad && i === q.w ? 1 - b : b)), fx = i => X + (i - (n2 - 1) / 2) * g2, fz = Z + 2.6, flags = []; let sel = null;
      await hold(async () => { C.shot({ x: X, z: Z + 6, y: 2.2, yaw: 0, dist: 21, pitch: .5 }); for (let i = 0; i < n2; i++) { flags[i] = m.prop(flag(q.s[i], size[i]), fx(i) - .6, 0, fz, { shadow: false }); G.sfx('pop'); await m.nap(110); } await m.say(T.w0); });
      const choose = i => { if (sel != null) flags[sel].move(fx(sel) - .6, 0, fz, 200).catch(() => {}); sel = i; if (i != null) flags[i].move(fx(i) - .6, .9, fz, 250).catch(() => {}); }, glass = m.label('<div style="font-size:62px">🔍</div>', () => (sel == null ? { x: X, y: -99, z: Z } : { x: fx(sel) + .3, y: 5.3, z: fz }), { far: 300, min: .6 });
      const rules = lv === 3 ? [S.rule(u2), T.size] : [S.rule(u2)], fault = () => (lv < 3 ? [S.is(q.s[q.w]), S.must(q.good[q.w])] : bad ? [T.sz, S.bigF(big[q.w])] : [T.co, S.must(q.good[q.w])]);
      await m.make({ key: `cosai-${u2}-${q.w + 1}${bad ? '-co' : ''}`, label: `Tìm cờ sai: ${names(u2)}${lv === 3 ? ', to nhỏ' : ''}`, at: 'art', shot: { z: -1.6, y: 2, dist: 22, pitch: .56 }, build: a => { for (let i = 0; i < n2; i++) a.pad(fx(i) - X, -2.6, String(i + 1), () => choose(i), { r: 1, y: .35, pad: false, build: p => { p.cyl(0, 0, 0, 1.18, .12, INK, { seg: 22 }); p.cyl(0, .02, 0, 1.04, .14, '#8fd3ff', { seg: 22, flat: 1 }); } }); },
        check: () => (sel === q.w ? true : sel == null ? 'none' : sel), reset: () => choose(null), wrong: () => choose(q.w === 3 ? 4 : 3), solve: async () => choose(q.w),
        ask: lv === 3 ? [T.w3, T.size, T.w2] : T.w2, explain: r => (r === 'none' ? T.none : [S.flag(r), lv === 3 ? T.okb : T.okc, ...rules]), brief: r => [...(r === 'none' ? [T.none] : []), ...rules, S.flag(q.w), ...fault()], after: () => [...fault(), T.wOk] });
      glass.remove(); await hold(async () => { flags[q.w].remove(); flags[q.w] = m.prop(flag(q.good[q.w], big[q.w]), fx(q.w) - .6, .9, fz, { shadow: false }); G.sfx('star'); await flags[q.w].move(fx(q.w) - .6, 0, fz, 400); await m.nap(400); });
      flags.forEach((f, i) => f.move(X + (i - (n2 - 1) / 2) * 1.85 - .5, 5.95, Z - 6.2, 1100, 3).catch(() => {}));                       // cờ bay lên viền mái
      fenceTo(0, 900);

      // 3. lần theo vết sơn, lái xe tới nơi có vết đúng màu
      const u3 = pick((lv === 1 ? U1 : lv === 2 ? U2 : ABC).filter(u => u !== u2)), len = lv === 1 ? pick([4, 5]) : lv === 2 ? pick([6, 7]) : pick([5, 6, 7]), goal = at(u3, lv === 3 ? len + 1 : len), strip = [...run(u3, len), ...(lv === 3 ? ['?', '★'] : ['?'])];
      const cols = lv === 1 ? [...u3] : more(uniq([...u3])), dests = G.shuffle(Object.keys(SPOT)).slice(0, cols.length), dest = dests[cols.indexOf(goal)], blots = [];
      const ask3 = [lv === 3 ? T.t4 : T.t3, ...dests.map((b, i) => S.spot(b, cols[i]))];
      await hold(async () => { C.shot({ x: X, z: Z + 7, y: 1, yaw: 0, dist: 17, pitch: .75 }); await m.walk(X, Z + 11.5); const w = Math.min(2.6, 19 / len); for (let i = 0; i < len; i++) { blots.push(m.prop(p => blot(p, at(u3, i), .85), X + (i - (len - 1) / 2) * w, 0, Z + 6.5, { shadow: false })); G.sfx('pop'); await m.nap(200); } await m.say(T.t0); });
      const map = m.label(`<div class="CT-c item">${dotsS(strip, 44)}</div>`, () => ({ x: P.x, y: P.car ? 4.6 : 3.6, z: P.z }), { cls: 'pt', far: 300, ref: 20, min: .8, max: 1 }); C.shot(null);
      await m.ride('buggy', { say: T.t2, at: { x: X, z: Z + 21 } });
      await m.choose({ key: `vetson-${u3}-${len}`, label: `Vết sơn: ${names(run(u3, len))}, …`, options: cols.map((c, i) => ({ ok: c === goal, c, html: dotsS([c], 90), color: HEX[c], y: 6, at: { x: C.blocks[dests[i]].x - 9.5, z: C.blocks[dests[i]].z + 16.5 } })), ask: ask3, explain: o => [S.went(o.c), S.rule(u3), ...(lv === 3 ? [T.t6] : []), S.next(goal)], after: T.tOk });
      map.remove(); blots.forEach(b => b.remove()); m.unride();
      const D = C.blocks[dest], who = SPOT[dest][0]; m.at = dest; await m.walk(D.x - 2, D.z + 12);

      // 4. (mức 2, 3) nhảy theo dãy số
      if (lv > 1) {
        const d = pick(NUMS[lv]), seen = [...d.given]; const board = m.label(numLine(seen, 1), { x: D.x, y: 4.9, z: D.z - 1 }, { cls: 'pt', far: 300, min: .8, max: 1.1 });
        await m.order({ key: `dayso-${d.given.join('-')}`, label: `Dãy số ${d.given.join(', ')}, … (thêm ${d.k})`, items: [...d.next.map((n, i) => ({ html: String(n), n, pos: i })), ...d.no.map(n => ({ html: String(n), n }))], gap: d.next.length + d.no.length > 4 ? 4.5 : 5.2, ask: () => m.say([T.n0, S.nums(d.given), T.n1], who),
          explain: (o, p) => m.say([S.step(o.n), S.plus(d.given[0] + d.k * (d.given.length - 1 + p), d.k)], who), placed: o => { seen.push(o.n); board.el.innerHTML = numLine(seen, seen.length < d.given.length + d.next.length); return m.nap(200); }, after: () => m.say([S.each(d.k), T.nOk], who) });
        board.remove();
      }

      // 5. dây trang trí bị quét rơi
      if (lv < 3) {
        const t = pick(TRIO), R = ropes(lv, t);
        await m.sort({ key: `day-${t}`, label: lv === 1 ? 'Món còn thiếu trên dây (hai món lặp lại)' : 'Món còn thiếu trên dây (ba món lặp lại)', gap: 7.4, bins: R.map((r, i) => ({ id: String(i), html: `<div data-i="${i}">${ropeS(r)}</div>`, r })), items: R.map((r, i) => ({ bin: String(i), e: at(r.u, r.hole), html: `<span style="font-size:76px">${EMO[at(r.u, r.hole)][0]}</span>` })),
          ask: () => m.say([T.s0, T.s1], who), explain: (it, b) => m.say([S.hold(it.e), S.rope(b.r.u), S.miss(at(b.r.u, b.r.hole))], who), placed: async (it, api) => { const r = R[+it.bin], c = api.bins.map(e => e.querySelector(`[data-i="${it.bin}"]`)).find(Boolean); if (c) c.innerHTML = ropeS({ ...r, hole: -1 }); await m.nap(500); }, after: () => m.say(T.sOk, who) });
      } else {
        const t = pick(TRIO), ks = G.shuffle(['aab', 'abb', 'abc']), code = k => k.replace(/a/g, t[0]).replace(/b/g, t[1]).replace(/c/g, t[2]);
        await m.sort({ key: 'cungquyluat', label: 'Xếp dải màu vào dây cùng quy luật', gap: 7.4, bins: ks.map(k => ({ id: k, html: ropeS({ u: code(k), hole: -1, n: 6 }) })), items: [...ks, pick(ks)].map((k, i, l) => ({ bin: k, html: dotsS(run(i < 3 ? SAME[k][0] : SAME[k][1 + Math.floor(Math.random() * 2)], 6), 42) })),
          ask: () => m.say([T.s0, T.s2, T.s3], who), explain: (it, b) => m.say([S.mine(it.bin), S.its(b.id)], who), after: () => m.say(T.sOk, who) });
      }

      // 6. về xưởng, bắt quả tang cái đuôi
      m.at = null; await m.go({ x: X - 9.5, z: Z + 16.5 }, { say: T.back, icon: '🎨', r: 3.6 }); m.unride();
      await hold(async () => {
        const g = m.npc('nart'), drops = []; await m.walk(X - 8.5, Z + 8); C.shot({ x: g.x + .6, z: g.z, y: 1.8, yaw: -.5, dist: 9, pitch: .3 }); g.anim = 'cheer'; await m.say(T.r0);
        for (let i = 0; i < 7; i++) { const c = KEYS[i % 5], a = i * .9; const d = m.prop(p => blot(p, c, .42), g.x + .6, 1.6, g.z - 1, { shadow: false }); drops.push(d); d.move(g.x + 2.6 + Math.cos(a) * 1.8, 0, g.z + .8 + Math.sin(a) * 2.2, 600, 1.8).catch(() => {}); G.sfx('pop'); await m.nap(220); }
      });
      { const g = m.npc('nart'); C.shot(null); await m.go({ x: g.x + 2.8, z: g.z + 2.2 }, { say: T.r1, icon: '🐵', r: 1.9 });      // bé tự tới bắt quả tang
        await hold(async () => { C.shot({ x: g.x + .6, z: g.z, y: 1.8, yaw: -.5, dist: 9, pitch: .3 }); G.sfx('star'); await m.play('cheer', 900); g.anim = 'idle'; await m.say([T.r2, T.r3]); C.shot(null); }); }

      // 7. dạy cái đuôi vẽ
      const u4 = pick((lv === 1 ? U1 : U2).filter(u => u !== u3)), own = lv === 3; m.prop(p => { p.box(0, .1, -.2, 17.4, 4.5, .2, CREAM, { flat: 1 }); for (const y of [0, 4.5]) p.box(0, y, -.2, 17.8, .25, .34, WOOD); for (const s of [-1, 1]) p.box(s * 8.8, 0, -.2, .28, 4.7, .34, WOOD); }, X, 0, Z + 1, { shadow: false });
      const art = await paint(m, { key: own ? 'tunghi' : `day-duoi-${u4}`, label: own ? 'Tự nghĩ ra quy luật ba dấu' : `Vẽ theo quy luật: ${names(u4)}`, u: u4, n: 6, gap: 2.75, want: own ? null : run(u4, 6), blanks: [0, 1, 2, 3, 4, 5], pots: own ? ['r', 'y', 'b'] : lv === 1 ? G.shuffle([...u4]) : more(uniq([...u4])), draw: spotD, top: 5, ask: own ? [T.own0, T.own1, T.own2] : [T.m1, S.rule(u4)], after: T.mOk });

      // 8. ngày hội: dây cờ bay theo đúng quy luật bé vừa làm, bóng bay lên
      await hold(async () => {
        const seq = run(art.now, 18), bunt = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 11.6, 0, 0, .16, 7.6, CREAM, { seg: 7 }); p.ball(s * 11.6, 7.7, 0, .32, '#ffc63d', { seg: 9 }); } for (let i = 0; i < 18; i++) { const u = (i + .5) / 9 - 1, y = 7.4 - (1 - u * u) * 1.2; p.box(u * 11.4, y, 0, 1.32, .08, .08, INK, { flat: 1 }); p.cone(u * 11.4, y, 0, .58, 1.25, HEX[seq[i]], { seg: 3, rx: PI, flat: 1 }); } }, X, -8, Z + 4.5, { shadow: false });
        C.shot({ x: X, z: Z + 2, y: 4.2, yaw: 0, dist: 25, pitch: .24 }); await m.walk(X, Z + 9); bunt.move(X, 0, Z + 4.5, 1200).catch(() => {}); G.sfx('star');
        for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, b = m.prop(p => { p.ball(0, 1.2, 0, .75, HEX[seq[i]], { seg: 11, sy: 1.15 }); p.cyl(0, -.9, 0, .03, 1.3, INK, { seg: 4 }); }, X + s * (8 + (i % 4) * .9), 0, Z + 6 - i * .5, { shadow: false }); b.move(X + s * (8.4 + (i % 4)), 5 + (i % 3) * 1.6, Z + 6 - i * .5, 2600).catch(() => {}); await m.nap(160); }
        m.npc('nart').anim = 'cheer'; await m.say(T.fly); await m.play('cheer', 1000); await m.nap(700);
      });
    },
    lines: () => {
      const all = uniq([...U1, ...U2, ...ABC, ...U4]), nums = [...NUMS[2], ...NUMS[3]], R = TRIO.flatMap(t => [1, 2].flatMap(l => ropes(l, t)));
      return uniq([...Object.values(T).flat(), ...all.map(S.rule), ...U1.map(S.read), ...run([0], 12).map((_, i) => S.look(i)), ...run([0], 8).map((_, i) => S.flag(i)), S.bigF(1), S.bigF(0), ...KEYS.flatMap(c => [S.got(c), S.must(c), S.is(c), S.went(c), S.next(c), ...Object.keys(SPOT).map(b => S.spot(b, c))]),
        ...nums.flatMap(d => [S.nums(d.given), S.each(d.k), ...[...d.next, ...d.no].map(S.step), ...d.next.map(n => S.plus(n - d.k, d.k))]), ...R.flatMap(r => [S.rope(r.u), S.miss(at(r.u, r.hole))]), ...Object.keys(EMO).map(S.hold), ...Object.keys(KIND).flatMap(k => [S.mine(k), S.its(k)])]);
    } });
})();


// Nhiệm vụ "Cốp và vị khách kêu meo": ra lệnh cho robot giao hàng. Mỗi lệnh là một mũi tên kèm số bước. Bé điền lệnh thiếu, giẫm lệnh đúng thứ tự,
// đổi chỗ hai lệnh bị lộn, tự làm robot đi giao quà, xếp cả chuỗi lệnh, rồi tìm đường về. Vị khách "robot" hoá ra là Mèo Con đội thùng giấy
(function () {
  const C = G.CITY, W = C.W, P = C.player, N = G.NUM, PI = Math.PI, K = '#2b2140', WHO = 'nrobot';
  if (!G.learn.SKILLS['rb.lenh']) Object.assign(G.learn.SKILLS, { 'rb.lenh': 'Ra lệnh từng bước' });
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], same = (a, b) => a[0] === b[0] && a[1] === b[1];

  // ---------- lệnh: 'R3' là sang phải ba bước (theo màn hình)
  const D = { U: { v: [0, -1], r: 0, c: '#4aa8ff', t: 'Đi lên', yaw: PI, op: 'D' }, R: { v: [1, 0], r: 90, c: '#ff9a3d', t: 'Sang phải', yaw: PI / 2, op: 'L' }, D: { v: [0, 1], r: 180, c: '#4fc46a', t: 'Đi xuống', yaw: 0, op: 'U' }, L: { v: [-1, 0], r: 270, c: '#f277b6', t: 'Sang trái', yaw: -PI / 2, op: 'R' } };
  const low = s => s[0].toLowerCase() + s.slice(1), S = {
    cmd: t => `${D[t[0]].t} ${N[+t[1]]} bước.`, two: (a, b) => `${D[a[0]].t} ${N[+a[1]]} bước, rồi ${low(D[b[0]].t)} ${N[+b[1]]} bước.`,
    hit: n => `Cốp đụng phải ${n} rồi.`, wrongAt: i => `Lệnh số ${N[i]} đang đứng sai chỗ.`, swap: (a, b) => `Con đổi lệnh số ${N[a]} với lệnh số ${N[b]} nhé.`,
  };
  const L = {
    phone: 'Reng reng! Điện thoại của Cốp kêu kìa. Con tới nghe nhé.', c1: 'Alô, tớ là robot, bíp bíp, meo! Tớ cần một thùng giấy!',
    miss: 'Cốp đi lấy thùng giấy, mà chuỗi lệnh thiếu một chỗ.', card: 'Mũi tên chỉ hướng, con số là số bước. Con chọn nhé.',
    lessN: 'Đúng hướng rồi, nhưng còn thiếu bước.', moreN: 'Đúng hướng rồi, nhưng bị thừa bước.', dir: 'Lệnh này đi sai hướng rồi con.', need: 'Chỗ còn thiếu phải là:',
    c2: 'Meo, à không, bíp! Tớ cần hai bóng đèn nữa!', ord: 'Con giẫm lên lệnh nào thì Cốp đi lệnh đó.', ord1: 'Con tìm lệnh đi trước, rồi tới lệnh đi sau nhé.', extra: 'Có một lệnh thừa, con đừng giẫm vào nhé.',
    out: 'Cốp đi ra khỏi sân mất rồi.', stop: 'Cốp dừng sai chỗ rồi con.', dead: 'Đi lệnh này bây giờ thì Cốp không tới nơi được.', now: 'Bây giờ Cốp cần:',
    c3: 'Bíp bíp, thêm một cái ăng ten nữa nha, meo!', splash: 'Ùm! Cốp rơi xuống ao vịt rồi!', splash2: 'Ùm! Lại rơi xuống ao vịt nữa rồi!', bug: 'Có hai lệnh bị đổi chỗ. Con giẫm lên hai lệnh để đổi lại nhé.', duck: 'Vịt thích đi xe quá, không chịu xuống!',
    ride: 'Đủ hàng rồi! Con lên xe đi giao nhé.', meo: 'Mà robot gì lại kêu meo nhỉ?', home: 'Địa chỉ là Nhà Của Con đó! Lạ chưa!',
    be: 'Cốp phải sạc pin. Từ ô vàng, con đi theo lệnh thay Cốp nhé!', nham: 'Con tới nhầm nhà rồi.', count: 'Con bắt đầu từ ô vàng, đếm từng ô nhé.', thank: 'Hàng xóm cám ơn robot nhí!',
    full: 'Cốp đầy pin rồi! Khách hàng đang trốn sau bụi cây kìa.', build: 'Con xếp chuỗi lệnh cho Cốp đi tới đó nhé.', none: 'Con chưa xếp lệnh nào cả.', first: 'Lệnh đầu tiên phải là:',
    fake: 'Bíp bíp! Tớ là robot thật mà!', tail: 'Ơ, robot có đuôi mèo kìa! Con với Cốp lại xem nhé.', cat: 'Meo! Lộ rồi! Tớ giả làm robot để chơi với Cốp.', play: 'Bíp! Cứ là Mèo Con, Cốp vẫn chơi mà!',
    back: 'Cốp chở Mèo Con về ô vàng. Đường về phải đi ngược lại.', back2: 'Con chọn chuỗi lệnh đúng nhé.', rev: 'Đường về bắt đầu từ lệnh cuối cùng, rồi quay ngược mũi tên.', party: 'Meo! Quác! Bíp bíp!',
  };
  const NAME = { cone: 'cọc cam', tyre: 'chồng lốp', pot: 'chậu hoa', melon: 'quả dưa hấu', pond: 'ao vịt' };

  // ---------- kho đường đi, đã dò bằng máy. "xuất phát | vật chắn | lệnh đúng | lệnh thừa hoặc hai chỗ bị đổi"
  const Q = {
    miss: [['23|32,00|R2 U3', '43|03,32|L3 U3', '00|11,13|R3 D3', '13|00,31|R4 U3', '41|13,21|D2 L2', '02|51,33|R3 U2', '51|42,00|L4 D2'],
      ['51|33,10,30|D2 L1 U3', '33|23,53,20|U1 L2 U2', '30|52,10,03|D3 L1 U3', '42|50,31,40|L3 U1 L1', '11|21,51,03|D2 R3 U1', '02|03,01,21|R2 D1 R3', '21|20,11,03|D1 R2 U2', '33|10,51,23|R1 U3 L2', '42|00,43,31|U2 L2 D3'],
      ['20|00,01,41|R3 D3 L4 U2', '33|23,13,12|R2 U3 L1 D2', '10|53,13,33|R1 D2 L2 U2', '21|11,10,03|D2 R2 U3 R1', '12|23,22,41|L1 U2 R3 D2', '50|00,20,01|D1 L4 D2 R1', '03|12,50,52|U2 R4 D2 L3', '23|41,30,33|L2 U2 R3 D1']],
    order: [['12|32,11,10,03|R1 U1 R3', '10|20,42,11,23|L1 D2 R2', '41|42,23,21,33|U1 L4 D2', '12|20,11,53,32|D1 R3 U2', '23|22,53,42,01|L1 U3 R4', '42|52,10,03,41|L2 U2 R3', '03|01,53,21,23|R1 U3 R3', '21|32,53,11,20|D2 L2 U3', '02|00,52,32,01|D1 R4 U2', '50|00,40,52,01|D1 L2 D2'],
      ['00|32,42,01,30|R1 D1 R3 U1', '41|21,20,51,43|L1 D2 L2 U2', '23|22,32,31,43|L2 U3 R4 D2', '01|11,53,31,02|U1 R4 D3 L4', '30|40,50,13,32|L1 D3 R3 U1', '00|12,01,40,30|R1 D1 R4 U1', '40|21,41,31,20|R1 D2 L4 U2', '03|13,31,33,12|U2 R2 D1 R3', '30|10,22,31,21|R1 D3 L4 U2', '00|40,02,51,10|D1 R4 D2 L4'],
      ['03|52,21,50,13|U3 R4 D3 L2|L4', '02|01,22,32,11|D1 R4 U3 L1|D3', '01|11,00,52,50|D2 R4 U3 L3|L2', '13|50,43,12,03|R1 U1 R3 D1|L2', '01|50,21,02,22|U1 R4 D3 L4|U3', '50|32,52,30,42|D1 L4 D2 R3|U2', '00|11,10,32,23|D2 R2 U1 R1|L1', '01|31,52,23,21|U1 R4 D3 L1|U2', '00|01,21,30,03|R1 D3 R4 U3|L4', '30|40,13,31,23|L3 D2 R4 D1|U2']],
    swap: [['13|53,01|U2 R4 D1|01', '00|11,12|R3 D3 L2|12', '23|53,02|U3 R3 D2|01', '03|13,32|U3 R4 D1|01', '42|32,12|U2 L4 D3|01', '30|21,40|D2 L2 U1|12', '01|03,30|U1 R2 D3|02', '21|11,33|R2 D1 L3|02', '13|23,02|U3 R2 D3|12', '42|43,53|U1 L3 D2|12'],
      ['22|32,50,03|D1 R2 U3 L3|01', '33|03,31,50|L2 U3 L1 D2|12', '40|21,00,42|L1 D3 L2 U2|23', '03|02,21,11|R4 U3 L4 D1|12', '10|31,30,40|R1 D3 R2 U2|23', '12|31,41,40|R3 D1 R1 U2|03', '03|33,02,32|R1 U3 R3 D1|12', '00|20,02,21|R1 D3 R4 U2|02', '10|50,23,41|D2 R3 D1 R1|03', '03|32,42,51|U3 R3 D1 L2|01'],
      ['53|51,20,02|L3 U1 R2 U2 L1|03', '00|21,31,42|R1 D3 R4 U2 L1|24', '42|53,31,13|R1 U2 L3 D3 R2|13', '01|00,52,51|D2 R4 U1 L1 U2|04', '23|13,22,51|R3 U1 L2 U2 R1|02', '43|42,50,31|L1 U1 L3 U2 R3|24', '32|43,02,41|D1 L2 U3 R4 D2|13', '22|11,52,42|U1 R1 D2 L3 U3|13', '23|13,41,00|R3 U3 L3 D1 L2|04', '40|20,42,10|R1 D3 L4 U2 L1|14']],
    build: [['10|32,42|D1 R2|U3', '33|23,51|U2 L3|D1', '42|31,01|L2 U1|U3', '30|21,42|D3 R1|U2', '20|00,01|D1 R3|U1', '33|40,00|L2 U3|U1', '31|13,50|L3 U1|L2'],
      ['40|20,30,21|D3 L4 U2|R3 L3', '53|03,20,52|L2 U2 L3|L4 D2', '01|43,51,13|R4 D1 L1|U2 L4', '51|50,32,53|L3 D1 L2|D3 U2', '10|40,11,02|R1 D3 L1|L3 D2', '42|00,50,01|D1 L2 U2|R4 R3', '00|13,22,50|R2 D1 R3|U2 D3', '52|53,00,42|U2 L4 D3|R2 D1'],
      ['13|42,03,32|R4 U2 L3 D1|R3 D2', '32|31,21,42|L3 U2 R1 D1|D2 L1', '00|12,50,40|D3 R4 U1 L2|L3 U2', '52|00,50,22|D1 L2 U2 L3|R3 D2', '42|00,43,22|L1 U1 L2 D1|R1 U3', '51|32,31,12|U1 L3 D3 R1|U3 R3', '53|03,33,23|L1 U3 L2 D1|R4 U1', '43|42,51,41|L3 U3 R2 D2|L2 D1']],
  };
  const gw = 6, gh = 4, load = s => {                                       // đọc một đường, lật trái phải ngẫu nhiên cho nhiều đề hơn
    const f = Math.random() < .5, c = t => [f ? gw - 1 - +t[0] : +t[0], +t[1]], q = t => (f && 'LR'.includes(t[0]) ? D[t[0]].op + t[1] : t), [a, r, p, x] = s.split('|');
    const g = { s: c(a), r: r.split(',').map(c), p: p.split(' ').map(q), x: x || '' }; if (/[A-Z]/.test(g.x)) g.x = g.x.split(' ').map(q); g.e = walk({ r: [] }, g.s, g.p).c; return g;
  };
  // đi một lệnh, đi cả chuỗi. k: ok | rock (đụng vật r) | out | stop
  const inn = c => c[0] >= 0 && c[1] >= 0 && c[0] < gw && c[1] < gh, next = (c, d) => [c[0] + D[d].v[0], c[1] + D[d].v[1]];
  const one = (g, c, t) => { for (let i = 0; i < +t[1]; i++) { const n = next(c, t[0]); if (!inn(n)) return { k: 'out', c }; const r = g.r.findIndex(x => same(x, n)); if (r >= 0) return { k: 'rock', r, c }; c = n; } return { k: 'ok', c }; };
  const walk = (g, c, p) => { for (let i = 0; i < p.length; i++) { const q = one(g, c, p[i]); if (q.k !== 'ok') return { ...q, i }; c = q.c; } return { k: 'ok', c }; };
  const sim = (g, p, a = g.s, b = g.e) => { const q = walk(g, a, p); return q.k === 'ok' && !same(q.c, b) ? { k: 'stop', c: q.c } : q; };
  const home = p => p.slice().reverse().map(t => D[t[0]].op + t[1]);

  // ---------- thẻ lệnh: mũi tên béo có con số, dưới là bấy nhiêu ô vuông
  const tile = (t, px = 84) => t === '?' ? `<svg viewBox="0 0 100 122" style="width:${px}px;height:${px * 1.22}px"><rect x="5" y="5" width="90" height="112" rx="16" fill="#fff" stroke="${K}" stroke-width="5" stroke-dasharray="13 9"/><text x="50" y="84" text-anchor="middle" font-size="72" font-weight="900" fill="#ff5d7a">?</text></svg>`
    : `<svg viewBox="0 0 100 122" style="width:${px}px;height:${px * 1.22}px"><g transform="rotate(${D[t[0]].r} 50 50)"><path d="M50 3L97 50H76V94H24V50H3Z" fill="${D[t[0]].c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g><text x="${{ R: 44, L: 56 }[t[0]] || 50}" y="${{ U: 72, D: 64 }[t[0]] || 69}" text-anchor="middle" font-size="54" font-weight="900" fill="#fff" stroke="${K}" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t[1]}</text>${Array.from({ length: +t[1] }, (_, i) => `<rect x="${50 + (i - (+t[1] - 1) / 2) * 23 - 9}" y="101" width="18" height="18" rx="4" fill="${D[t[0]].c}" stroke="${K}" stroke-width="4"/>`).join('')}</svg>`;
  const row = (p, px = 62, lit = -1, bad) => `<div style="display:flex;gap:5px;align-items:center">${p.map((t, i) => `<span style="display:block;border-radius:14px;padding:3px;${i === lit ? `background:${bad ? '#ff9fb0' : '#ffe14d'};box-shadow:0 0 0 4px ${K}` : ''}">${tile(t, px)}</span>`).join('')}</div>`;

  // ---------- vật
  const duck = p => { p.ball(0, .34, 0, .42, '#ffd93f', { seg: 11, sy: .75, sz: 1.2 }); p.ball(0, .86, .22, .33, '#ffe25f', { seg: 11 }); p.ball(0, .8, .57, .17, '#ff8f2e', { seg: 8, sy: .4, sz: 1.2 }); p.cone(0, .42, -.5, .16, .36, '#ffd93f', { seg: 6, rx: -.8 }); for (const s of [-1, 1]) { p.ball(s * .15, .95, .47, .07, K, { seg: 6 }); p.ball(s * .36, .4, -.02, .22, '#ffc71f', { seg: 7, sz: 1.4, sx: .5 }); } };
  const carton = (p, s = 1) => { p.box(0, 0, 0, 1.5 * s, 1.1 * s, 1.3 * s, '#d9a066'); p.box(0, .01, 0, .3 * s, 1.11 * s, 1.32 * s, '#f1d3a0'); for (const e of [-1, 1]) p.box(e * .82 * s, 1.12 * s, 0, .72 * s, .07 * s, 1.3 * s, '#e8b87f', { rz: e * .55 }); p.box(.42 * s, .3 * s, .66 * s, .34 * s, .4 * s, .03, '#ff7a6b'); };
  const bulb = (p, x, y, z, s = 1) => { p.cyl(x, y, z, .17 * s, .3 * s, '#9fb0c6', { seg: 8 }); p.ball(x, y + .55 * s, z, .36 * s, '#ffe95c', { seg: 11, top: '#fff9c9' }); p.ball(x - .1 * s, y + .66 * s, z + .24 * s, .08 * s, '#fff', { seg: 5 }); };
  const aerial = (p, y = 0, s = 1) => { for (let i = 0; i < 5; i++) p.ring(0, y + (.12 + i * .19) * s, 0, .2 * s, .05 * s, '#8fa3bd', { rx: PI / 2 + .2, seg: 10 }); p.ball(0, y + 1.22 * s, 0, .27 * s, '#ff4d6d', { seg: 10 }); };
  const LOADS = { box: p => p.at(0, 1.28, -.32, 0, q => carton(q, .62)), lamp: p => { bulb(p, -.25, 1.72, -.35, .72); bulb(p, .27, 1.72, -.3, .72); }, ant: p => p.at(0, 1.72, -.5, 0, q => aerial(q, 0, .8)), duck: p => p.at(0, 1.27, .36, 0, duck, .74) };
  // robot Cốp: thùng xe sáu bánh, mặt cười, hai mắt lồi trên nắp để nhìn từ trên cao vẫn thấy
  const cop = p => {
    for (const s of [-1, 1]) for (const z of [-.52, 0, .52]) { p.cyl(s * .6, .27, z, .27, .2, K, { rz: -s * PI / 2, seg: 12 }); p.cyl(s * .78, .27, z, .13, .06, '#ffd23f', { rz: -s * PI / 2, seg: 8 }); }
    p.soft(0, .26, 0, 1.3, .82, 1.62, '#ffffff', { b: .2 }); p.box(0, .5, 0, 1.33, .15, 1.5, '#ff6b5e'); p.soft(0, 1.02, -.06, 1.36, .2, 1.56, '#ff6b5e', { b: .09 }); p.box(0, 1.19, -.32, 1, .04, .86, '#c9483e');
    p.soft(0, .42, .74, 1.04, .52, .16, '#26335f', { b: .07 }); for (let i = -2; i <= 2; i++) p.ball(i * .1, .56 + i * i * .022, .84, .045, '#8dffb0', { seg: 5 }); for (const s of [-1, 1]) { p.ball(s * .4, .66, .82, .08, '#ff9fb2', { seg: 6, sz: .4 }); p.ball(s * .43, 1.36, .56, .27, '#ffffff', { seg: 11 }); p.ball(s * .43, 1.42, .76, .14, K, { seg: 9 }); p.ball(s * .43 + .05, 1.5, .87, .05, '#fff', { seg: 5 }); }
    p.cyl(.58, 1.1, -.72, .035, 1.3, '#8fa3bd', { seg: 5 }); p.box(.58, 2.06, -.98, .04, .36, .5, '#ffd23f');
  };
  const ROCK = {
    cone: p => { p.box(0, 0, 0, 1.25, .12, 1.25, '#e8590c'); p.cone(0, .1, 0, .52, 1.5, '#ff7a1a', { seg: 14 }); p.cyl(0, .52, 0, .39, .26, '#ffffff', { seg: 14, r2: .3 }); p.cyl(0, 1, 0, .22, .18, '#ffffff', { seg: 14, r2: .16 }); },
    tyre: p => { for (let i = 0; i < 3; i++) { p.cyl((i % 2) * .1, i * .4, 0, .75, .36, i % 2 ? '#4b4568' : '#38324f', { seg: 16 }); p.cyl((i % 2) * .1, i * .4 + .33, 0, .42, .05, '#8d86a8', { seg: 14, flat: 1 }); } },
    pot: p => { p.cyl(0, 0, 0, .52, .75, '#e8794f', { seg: 14, r2: .72 }); p.cyl(0, .7, 0, .78, .16, '#f59a72', { seg: 14 }); ['#ff7aa2', '#ffd23f', '#b48cff', '#ffffff', '#ff9f43'].forEach((c, i) => { const a = i * 1.257; p.ball(Math.cos(a) * .42, 1.12, Math.sin(a) * .42, .33, '#5cc54a', { seg: 7 }); p.ball(Math.cos(a) * .42, 1.45, Math.sin(a) * .42, .24, c, { seg: 8 }); p.ball(Math.cos(a) * .42, 1.64, Math.sin(a) * .42 + .06, .1, '#ffb800', { seg: 5 }); }); },
    melon: p => { p.ball(0, .68, 0, .78, '#3f9b46', { seg: 16, sy: .88 }); for (let i = 0; i < 5; i++) p.ball(0, .68, 0, .792, '#8ed765', { seg: 12, sy: .88, sz: .13, ry: i * PI / 5 }); p.cyl(0, 1.3, 0, .06, .32, '#6b4a35', { seg: 5, rz: .4 }); },
    pond: p => { p.disc(0, 0, 1.03, '#8d9bb0', .1, { seg: 20 }); p.disc(0, 0, .9, '#45b4f0', .15, { seg: 20 }); p.disc(.1, .05, .55, '#7fd0fa', .17, { seg: 16 }); for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .98, .1, Math.sin(i * PI / 4) * .98, .16, i % 2 ? '#c3ccd8' : '#a7b2c2', { seg: 6 }); p.ball(-.6, .18, .5, .22, '#4fbf55', { seg: 7, sy: .2 }); },
  };
  const bush = p => p.part(0, 0, 0, q => { q.ball(0, .62, 0, .8, '#4fb34c', { seg: 11 }); q.ball(.62, .45, .15, .55, '#68c95a', { seg: 9 }); q.ball(-.62, .45, .12, .55, '#5cbf50', { seg: 9 }); for (const s of [-1, 1]) { q.cone(s * .3, 1.24, .05, .24, .5, '#ff9f43', { seg: 4, rz: -s * .15 }); q.cone(s * .3, 1.27, .13, .13, .32, '#ffc3cf', { seg: 4, rz: -s * .15 }); } for (let i = 0; i < 5; i++) q.ball(.8 + i * .1, .75 + i * .2, -.1, .13, i % 2 ? '#ffb566' : '#ff9f43', { seg: 7 }); for (const [x, y] of [[-.4, .8], [.35, .6], [0, 1]]) q.ball(x, y, .68, .1, '#ff7aa2', { seg: 5 }); }, (g, t) => { g.rotation.z = Math.sin(t * 12) * .06 * (Math.sin(t * 1.9) > 0 ? 1 : .15); });
  // robot giấy: thùng giấy to đội kín người, hai bóng đèn làm mắt, ăng ten lò xo, đuôi mèo thò ra
  const fakeTop = p => { p.box(0, .55, 0, 1.9, 1.35, 1.5, '#d9a066'); p.box(0, 1.92, 0, 1.45, 1.15, 1.25, '#e8b87f'); p.box(0, .57, .76, .3, 1.32, .03, '#f1d3a0'); for (const s of [-1, 1]) { p.cyl(s * .34, 2.55, .6, .3, .1, '#9fb0c6', { rx: PI / 2, seg: 12 }); p.ball(s * .34, 2.55, .76, .27, '#ffe95c', { seg: 11 }); p.ball(s * .34, 2.6, .97, .1, K, { seg: 7 }); p.cyl(s * 1.08, .95, .1, .2, .85, '#c98f55', { seg: 8, rz: -s * .35 }); } for (let i = -3; i <= 3; i++) p.ball(i * .11, 2.06 + i * i * .018, .65, .055, K, { seg: 6 }); for (let i = 0; i < 3; i++) p.ball(-.55 + i * .28, 1.4, .78, .1, ['#ff5d6c', '#7ed957', '#5fc9f3'][i], { seg: 7 }); p.at(0, 3.05, 0, 0, q => aerial(q, 0, .8)); };
  const tail = e => p => p.part(e * .85, .55, -.2, q => { for (let i = 0; i < 9; i++) q.ball(e * .17 * i, .02 * i * i, 0, .16, i % 2 ? '#ffb566' : '#ff9f43', { seg: 8 }); }, (g, t) => { g.rotation.z = Math.sin(t * 7) * .35; });
  const HOUSE = [['#ff6b5e', '#ffe9c7', 'rabbit'], ['#4a90e2', '#e3f4ff', 'bear'], ['#57b84a', '#fff6cf', 'frog'], ['#b06fd8', '#fdeaff', 'pig']];
  const house = i => p => { const [r, w] = HOUSE[i]; p.at(0, 0, 0, 0, () => { p.box(0, 0, -.1, 1.75, 1.35, 1.35, w); p.roof(0, 1.33, -.1, 2.1, 1, 1.75, r); p.box(0, 0, .6, .62, .95, .08, r); p.ball(.18, .48, .67, .06, '#ffd23f', { seg: 5 }); for (const s of [-1, 1]) p.box(s * .6, .55, .59, .36, .4, .06, '#8fd9ff'); p.box(.5, 1.6, -.4, .26, .75, .26, '#fffaf0'); }, .84); };
  const gift = (p, c = '#ff8fb0') => { p.soft(0, 0, 0, 1.1, .85, 1.1, c, { b: .08 }); p.box(0, 0, 0, .22, .87, 1.13, '#fff6d6'); p.box(0, 0, 0, 1.13, .87, .22, '#fff6d6'); for (const s of [-1, 1]) p.ball(s * .2, .98, 0, .2, '#fff6d6', { seg: 7, sy: .7 }); };

  async function steps(m, lv) {
    const R = C.blocks.robot, H = C.blocks.home, U = 1.95, cargo = [], all = []; let wet = false;
    const g3 = f => { const p = new C.Paint(); f(p); return p.mesh(); }, frozen = v => { if (v) { if (!P.frozen) C.freeze(true); } else while (P.frozen) C.freeze(false); };
    const ats = B => ({ x: B.x, z: B.z + 13 }), SHOT = B => ({ x: B.x, z: B.z + 8.5, y: 1.2, yaw: 0, dist: 27.4, pitch: .9 }), MS = { z: -4.5, y: 1.2, dist: 27.4, pitch: .9 };
    // khách tạm: nhân vật biết cử động
    const actor = (look, x, y, z, s = 1) => { const r = m.prop(() => { }, x, y, z), v = C.villager(look), k = t => v.pose(r.anim || 'idle', t); v.g.scale.multiplyScalar(s); r.g.add(v.g); W.ticks.add(k); m.clean(() => W.ticks.delete(k)); r.off = () => { W.ticks.delete(k); r.remove(); }; return r; };

    // ---------- sân ô vuông: tâm sân cách tâm khu 2 về phía nam
    const yard = (B, g, kinds, o = {}) => {
      const zc = B.z + 2, y0 = o.flat ? -.03 : 0, top = y0 + .13, pos = c => ({ x: B.x + (c[0] - (gw - 1) / 2) * U, z: zc + (c[1] - (gh - 1) / 2) * U }), all = [], add = (f, c, y = top, q) => { const p = pos(c), r = m.prop(f, p.x, y, p.z, q); all.push(r); return r; }, col = B === H ? ['#fff0c9', '#f7d9a0', '#a5744a'] : ['#e3f6f7', '#b9e6ea', '#2f7f90'];
      all.push(m.prop(p => { p.soft(0, 0, 0, gw * U + .5, .1, gh * U + .5, col[2], { b: .04 }); for (let x = 0; x < gw; x++) for (let z = 0; z < gh; z++) p.box((x - (gw - 1) / 2) * U, .03, (z - (gh - 1) / 2) * U, U - .13, .1, U - .13, same([x, z], g.s) ? '#ffd23f' : col[(x + z) % 2], { flat: 1 }); }, B.x, y0, zc, { shadow: false }));
      const kd = g.r.map((_, i) => kinds[i % kinds.length]); const rocks = g.r.map((c, i) => add(ROCK[kd[i]], c, top, { shadow: kd[i] !== 'pond' }));
      const Y = { g, rocks, pos, add, all, top, at: g.s, goal: o.goal ? add(o.goal, g.e, top, { s: o.gs || 1 }) : null, bot: null };
      if (o.bot !== false) { Y.bot = add(cop, g.s); cargo.forEach(k => Y.bot.g.add(g3(LOADS[k]))); }
      Y.face = d => { Y.bot.g.rotation.y = D[d].yaw; };
      Y.set = c => { const p = pos(c), b = Y.bot; b.g.position.set(p.x, b.y0, p.z); b.x = p.x; b.z = p.z; Y.at = c; };
      Y.strip = o.strip ? m.label('<div class="CT-c item"></div>', { x: B.x + 12.6, y: .5, z: B.z + 1.4 }, { far: 200, ref: 25, max: 1, min: .5 }) : null;   // bảng chuỗi lệnh đứng bên phải sân, không che hàng ô trên cùng
      Y.show = (p, i, bad) => { if (Y.strip) Y.strip.el.firstChild.innerHTML = row(p.length ? p : ['?'], 58, i, bad); };
      // đi một lệnh; bị chặn thì nảy lại, rơi ao thì tung nước và Vịt nhảy lên nắp
      Y.go = async t => {
        Y.face(t[0]); for (let i = 0; i < +t[1]; i++) {
          const n = next(Y.at, t[0]), a = pos(Y.at), b = pos(n), r = g.r.findIndex(x => same(x, n)); G.sfx('pop');
          if (!inn(n) || (r >= 0 && kd[r] !== 'pond')) { await Y.bot.move(a.x + (b.x - a.x) * .4, top, a.z + (b.z - a.z) * .4, 200); G.sfx('wrong'); await Y.bot.move(a.x, top, a.z, 300, .6); return { k: inn(n) ? 'rock' : 'out', name: NAME[kd[r]] }; }
          await Y.bot.move(b.x, top, b.z, 330, .16); if (r >= 0) { await splash(Y, b); return { k: 'pond' }; } Y.at = n; await m.nap(70);
        } return { k: 'ok' };
      };
      Y.run = async (p, f = () => { }) => { for (let i = 0; i < p.length; i++) { f(i); const q = await Y.go(p[i]); if (q.k !== 'ok') { f(i, true); await m.nap(500); return { ...q, i }; } await m.nap(120); } f(-1); return same(Y.at, Y.to || g.e) ? { k: 'ok' } : { k: 'stop' }; };
      Y.kill = () => { all.forEach(r => r.remove()); if (Y.strip) Y.strip.remove(); }; return Y;
    };
    const splash = async (Y, b) => {
      G.sfx('win'); Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5, d = m.prop(p => p.ball(0, 0, 0, .2 + (i % 3) * .06, i % 2 ? '#7fd0fa' : '#45b4f0', { seg: 7, sy: 1.3 }), b.x, .5, b.z, { shadow: false }); d.move(b.x + Math.cos(a) * 1.9, .1, b.z + Math.sin(a) * 1.7, 750, 2 + (i % 3) * .7).then(() => d.remove()).catch(() => { }); });
      await m.tween(500, u => { Y.bot.g.rotation.z = Math.sin(u * PI * 4) * .22; }); Y.bot.g.rotation.z = 0;
      if (!wet) { wet = true; if (Y.duck) { await Y.duck.move(b.x, 1.2, b.z + .3, 650, 2); Y.duck.remove(); } cargo.push('duck'); Y.bot.g.add(g3(LOADS.duck)); G.sfx('pop'); }
    };
    // Cốp nhận hàng: món đồ nhảy lên nắp
    const grab = async (Y, k) => { const b = Y.bot; await Y.goal.move(b.x, 1.4, b.z, 500, 1.6); Y.goal.remove(); cargo.push(k); b.g.add(g3(LOADS[k])); G.sfx('star'); await m.tween(700, u => { b.g.position.y = b.y0 + Math.abs(Math.sin(u * PI * 2)) * .5; }); await m.nap(200); };
    const why = q => (q.k === 'pond' ? L.splash2 : q.k === 'rock' ? S.hit(q.name) : q.k === 'out' ? L.out : L.stop), get = k => load(pick(Q[k][lv - 1]));

    // ---- mở đầu: điện thoại của Cốp reo, một "robot" kêu meo đặt hàng
    let g = get('miss'), Y = yard(R, g, ['cone', 'tyre'], { goal: p => carton(p, .95), strip: true }); const hole = lv === 1 ? 1 : lv === 2 ? 1 + rnd(2) : rnd(3), part = g.p.map((t, i) => (i === hole ? '?' : t)); Y.show(part); Y.strip.hide = true;
    const ph = m.prop(p => p.part(0, 1.1, 0, q => { q.soft(0, 0, 0, 1.1, 1.9, .3, K, { b: .12 }); q.box(0, .28, .14, .88, 1.36, .05, '#8df0ff', { flat: 1 }); q.ball(0, .95, .17, .3, '#4fd06a', { seg: 10, sz: .2 }); q.ball(0, .15, .16, .08, '#fff', { seg: 6 }); }, (o, t) => { o.rotation.z = Math.sin(t * 34) * .12 * (Math.sin(t * 4) > -.2 ? 1 : 0); }), R.x + 1.7, 0, R.z + 9.4);
    await m.go({ x: R.x, z: R.z + 11 }, { say: L.phone, icon: '📞', r: 2 }); frozen(true); m.shot({ x: R.x, z: R.z + 6, y: 1.4, yaw: 0, dist: 19, pitch: .6 }); await m.say(L.c1, 'khach'); ph.remove(); Y.strip.hide = false; frozen(false);

    // ---- 1. LỆNH CÒN THIẾU: đi vào thẻ lệnh để điền vào chỗ trống
    {
      const t = g.p[hole], n = +t[1], full = x => g.p.map((q, i) => (i === hole ? x : q)), bad = x => x !== t && sim(g, full(x)).k !== 'ok', close = G.shuffle([n - 1, n + 1].filter(k => k > 0 && k < 5).map(k => t[0] + k)).filter(bad), far = G.shuffle(['U', 'R', 'D', 'L'].filter(d => d !== t[0]).map(d => d + n)).sort((a, b) => (b[0] === D[t[0]].op ? 1 : 0) - (a[0] === D[t[0]].op ? 1 : 0)).filter(bad);
      const opts = [t, ...(lv === 1 ? far.slice(0, 2) : [close[0], far[0]])];
      await m.choose({ key: 'thieu-' + full(t).join('-'), label: `Điền lệnh còn thiếu: ${S.cmd(t)}`, at: ats(R), shot: SHOT(R), options: opts.map(x => ({ ok: x === t, t: x, y: -1.7, html: tile(x, 78) })), ask: again => m.say(again ? [L.miss, L.card] : [L.miss, L.card]),
        explain: async o => { const p = full(o.t); Y.show(p); const q = await Y.run(p, (i, b) => Y.show(p, i, b)); await m.say([why(q), o.t[0] !== t[0] ? L.dir : +o.t[1] < n ? L.lessN : L.moreN]); Y.set(g.s); Y.show(part); }, brief: () => m.say([L.need, S.cmd(t)]),
        after: async () => { await Y.run(g.p, i => Y.show(g.p, i)); await grab(Y, 'box'); } }); Y.kill();
    }

    // ---- 2. ĐÚNG THỨ TỰ: giẫm lệnh nào thì Cốp đi ngay lệnh đó
    {
      g = get('order'); Y = yard(R, g, ['tyre', 'cone'], { goal: p => { bulb(p, -.4, 0, 0, 1.35); bulb(p, .45, 0, .1, 1.35); } }); const its = [...g.p.map((t, i) => ({ t, pos: i })), ...(g.x || []).map(t => ({ t }))];
      await m.order({ key: 'thutu-' + g.p.join('-'), label: `Xếp thứ tự ${g.p.length} lệnh cho robot`, at: ats(R), shot: SHOT(R), items: its.map(o => ({ ...o, y: -1.7, html: tile(o.t, 76) })), ask: async again => { if (!again) await m.say(L.c2, 'khach'); await m.say([L.ord, lv === 3 ? L.extra : L.ord1]); },
        placed: async o => { await Promise.all([Y.go(o.t), m.say(S.cmd(o.t))]); }, explain: async o => { const c = Y.at, q = await Y.go(o.t); await m.say(q.k === 'ok' ? L.dead : why(q)); Y.set(c); }, brief: (o, i) => m.say([L.now, S.cmd(g.p[i])]), after: () => grab(Y, 'lamp') }); Y.kill();
    }

    // ---- 3. SỬA LỖI: hai lệnh bị đổi chỗ, Cốp rơi xuống ao và Vịt trèo lên nắp
    {
      g = get('swap'); const [i, j] = [+g.x[0], +g.x[1]], n = g.p.length, wrong = g.p.slice();[wrong[i], wrong[j]] = [wrong[j], wrong[i]]; let arr = wrong.slice(), sel = null; const pads = [];
      Y = yard(R, g, ['pond', 'cone', 'tyre'], { goal: p => aerial(p, 0, 1.35) }); Y.duck = Y.add(duck, g.r[0], Y.top + .1, { s: 1.05, shadow: false });
      const face = k => `<div style="display:flex;align-items:center;gap:6px"><b style="font-size:${n > 4 ? 30 : 38}px">${k + 1}</b>${tile(arr[k], n > 4 ? 58 : 72)}</div>`, draw = (l = -1, b) => pads.forEach((s, k) => { s.card.innerHTML = face(k); s.card.style.background = k === l ? (b ? '#ff9fb0' : '#ffe14d') : ''; });
      frozen(true); m.shot({ x: R.x, z: R.z + 4, y: 1, yaw: 0, dist: 19, pitch: .75 }); await m.say(L.c3, 'khach'); await m.nap(200);
      const pv = m.label(`<div class="CT-c item">${row(arr, 58)}</div>`, { x: R.x, y: .5, z: R.z - 2.4 }, { far: 200, ref: 25, max: 1, min: .5 }), pr = (l, b) => { pv.el.firstChild.innerHTML = row(arr, 58, l, b); };
      await Y.run(arr, pr); await m.say(L.splash); await m.nap(300); Y.set(g.s); pv.remove(); frozen(false);
      await m.make({ key: `doicho-${wrong.join('-')}`, label: `Tìm hai lệnh bị đổi chỗ trong ${n} lệnh`, skill: G.learn.SKILLS['rb.loi'] ? 'rb.loi' : 'rb.lenh', at: ats(R), shot: MS, okAt: [n > 4 ? 10.2 : 9.4, -1.6],
        build(api) { const gap = n > 4 ? 3.75 : 4; for (let k = 0; k < n; k++) { const s = api.pad((k - (n - 1) / 2) * gap - (n > 4 ? 1.4 : .8), -3.5, face(k), () => tap(s), { r: 1.5, y: -1.7 }); pads.push(s); } draw(); },
        check: () => sim(g, arr).k === 'ok' || { k: 'bad' }, reset: () => { arr = wrong.slice(); drop(); Y.set(g.s); draw(); }, wrong: () => { }, solve: async fast => { drop(); if (!fast) { for (const k of [i, j]) { pads[k].cls('ok', true); G.sfx('pop'); await m.nap(500); } } arr = g.p.slice(); drop(); draw(); G.sfx('star'); if (!fast) await m.nap(600); },
        ask: () => m.say(L.bug), explain: async () => { Y.set(g.s); const q = await Y.run(arr, draw); await m.say(why(q)); arr = wrong.slice(); drop(); Y.set(g.s); draw(i, true); await m.say(S.wrongAt(i + 1)); draw(); }, brief: async () => { Y.set(g.s); const q = await Y.run(arr, draw); await m.say(why(q)); arr = wrong.slice(); drop(); Y.set(g.s); draw(); await m.say(S.swap(i + 1, j + 1)); },
        after: async () => { Y.set(g.s); await Y.run(arr, draw); draw(); await grab(Y, 'ant'); await m.say(L.duck); } }); Y.kill();
      function drop() { sel = null; pads.forEach(s => s.cls('ok', false)); }
      function tap(s) { if (!sel) { sel = s; s.cls('ok', true); return; } if (sel === s) return drop(); const a = pads.indexOf(sel), b = pads.indexOf(s);[arr[a], arr[b]] = [arr[b], arr[a]]; drop(); draw(); G.sfx('star'); for (const q of [pads[a], pads[b]]) q.card.animate([{ transform: 'scale(1.3) rotate(-8deg)' }, { transform: 'none' }], 350); }
    }

    // ---- lên xe robot, Cốp ngồi trên nóc với Vịt, đi giao tới Nhà Của Con
    await m.ride('robotcar', { say: L.ride }); m.carry({ build: p => p.at(0, 0, 0, 0, q => { cop(q); cargo.forEach(k => LOADS[k](q)); }, .85) }); await m.go({ x: H.x + 4, z: H.z + 20.6 }, { say: [L.meo, L.home], icon: '🏡', r: 5.5 }); m.carry(null); m.unride();

    // ---- 4. CON LÀM ROBOT: cầm gói quà, đi đúng lệnh từ ô vàng tới đúng nhà
    const pals = [];
    {
      const nh = lv === 1 ? 3 : 4, len = lv, dist = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])); let hs, st, ps; const path = (c, p) => { const l = []; for (const t of p) for (let i = 0; i < +t[1]; i++) l.push(c = next(c, t[0])); return l; };
      for (; ;) {
        st = [1 + rnd(4), 1 + rnd(gh - 1)]; hs = []; ps = []; const cells = G.shuffle(Array.from({ length: gw * gh }, (_, i) => [i % gw, Math.floor(i / gw)])); for (const c of cells) if (hs.length < nh && dist(c, st) > 1 && hs.every(h => dist(h, c) > 1)) hs.push(c); if (hs.length < nh) continue;
        for (const h of hs.slice(0, nh - 1)) for (let k = 0; k < 60; k++) { let ho = rnd(2); const p = Array.from({ length: len }, () => { ho = 1 - ho; return ho ? pick(['L', 'R']) + (1 + rnd(4)) : pick(['U', 'D']) + (1 + rnd(3)); }), l = path(st, p); if (l.every(inn) && same(l[l.length - 1], h) && new Set([st, ...l].map(String)).size === l.length + 1 && !l.slice(0, -1).some(c => hs.some(x => same(x, c)))) { ps.push(p); break; } }
        if (ps.length === nh - 1) break;
      }
      Y = yard(H, { s: st, r: [], e: st, p: [] }, [], { bot: false, flat: true }); const hp = hs.map(Y.pos), depot = Y.pos(st), dock = m.prop(p => { cop(p); cargo.forEach(k => LOADS[k](p)); p.cyl(-1.4, 0, -.3, .3, 1.3, '#4fc46a', { seg: 10 }); p.box(-1.4, 1.25, -.3, .8, .7, .5, '#4fc46a'); p.box(-1.4, 1.4, -.03, .16, .42, .04, '#ffe14d', { rz: .3 }); p.cyl(-1.35, .95, -.1, .06, .85, K, { rz: -PI / 2, seg: 6 }); }, H.x - 8.9, 0, H.z + 7, { ry: .5, s: 1.1 });
      frozen(true); m.shot({ x: H.x, z: H.z + 1.3, y: 1.2, yaw: 0, dist: 20.5, pitch: .92 }); C.pal.spot = { x: H.x + 8.6, z: H.z + 6.6 }; await m.walk(depot.x, depot.z); frozen(false);
      const read = p => m.say(p.length === 1 ? S.cmd(p[0]) : p.length === 2 ? S.two(...p) : [S.two(p[0], p[1]), S.cmd(p[2])]), goback = async () => { await m.walk(depot.x, depot.z); }; const bang = m.label('<div class="CT-c item"></div>', { x: H.x + 9.3, y: .5, z: H.z + 2.2 }, { far: 200, ref: 25, max: 1, min: .5 }); bang.hide = true;   // bảng lệnh đứng bên phải sân, không che nhà
      const trail = [], clear = () => trail.splice(0).forEach(x => x.remove()); let k = 0;
      await m.sort({ key: `lamrobot-${ps.map(p => p.join('')).join('-')}`, label: `Tự đi theo ${len} lệnh tới đúng nhà`, bins: hs.map((_, i) => ({ id: 'h' + i, pad: false, y: 2.4, at: hp[i], build: house(i) })), items: ps.map((p, i) => ({ p, bin: 'h' + i, build: q => gift(q, ['#ff8fb0', '#8fd3ff', '#b7ec9c'][i]) })),
        ask: L.be, show: it => { bang.el.firstChild.innerHTML = row(it.p, 60); bang.hide = false; W.pads.forEach(s => { if (/^h\d$/.test(s.o.id)) s.r = 1.35; }); return read(it.p); }, explain: async it => { await m.say([L.nham, L.count]); await goback(); await read(it.p); }, brief: async it => { await goback(); clear(); const w = path(st, it.p).slice(0, -1).map(c => { const o = Y.pos(c); return m.prop(p => { p.disc(0, 0, .5, '#ff5d7a', .06, { seg: 14 }); p.disc(0, 0, .3, '#ffffff', .08, { seg: 12 }); }, o.x, .05, o.z, { shadow: false }); }); await read(it.p); trail.push(...w); },
        placed: async it => { bang.hide = true; clear(); const i = +it.bin[1], h = hp[i]; m.carry(null); const b = m.prop(q => gift(q, '#ff8fb0'), P.x, 2.4, P.z, { s: .6, shadow: false }); all.push(b); await b.move(h.x + .75, 0, h.z + 1.05, 450, 1); const a = actor({ kind: HOUSE[i][2], top: HOUSE[i][0] }, h.x - .75, 0, h.z + 1, .62); a.anim = 'cheer'; pals.push(a); G.sfx('pop'); await m.nap(500); a.anim = 'wave'; if (++k < ps.length) await goback(); },
        after: L.thank });
      clear(); bang.remove(); Y.kill(); dock.remove(); all.splice(0).forEach(x => x.remove()); pals.forEach((a, i) => { a.move(H.x + (i - (pals.length - 1) / 2) * 2.1 - 5, 0, H.z - 2.6, 500).catch(() => { }); });
    }

    // ---- 5. XẾP CẢ CHUỖI LỆNH tới chỗ khách đang trốn
    let prog = [], used = [];
    {
      g = get('build'); Y = yard(H, g, ['pot', 'melon'], { goal: bush, strip: true }); const list = G.shuffle([...g.p, ...g.x]), n = list.length, pads = [], gap = n > 5 ? 3.1 : n > 4 ? 3.5 : 4.4, draw = (i, b) => Y.show(prog, i, b), redo = () => { prog = []; used = []; pads.forEach(s => s.cls('gone', false)); draw(); };
      const lead = p => sim(g, p).k === 'ok' || list.some(t => !p.includes(t) && walk(g, g.s, [...p, t]).k === 'ok' && lead([...p, t])), slip = () => prog.findIndex((_, z) => !lead(prog.slice(0, z + 1)));   // lệnh đầu tiên làm Cốp hết đường tới đích, -1 là chỉ còn thiếu
      const put = k => { if (used.includes(k)) return; used.push(k); prog.push(list[k]); pads[k].cls('gone', true); draw(); }; draw();
      await m.make({ key: 'chuoi-' + g.p.join('-'), label: `Xếp chuỗi ${g.p.length} lệnh, tránh vật chắn`, at: ats(H), shot: MS, okAt: [10.4, -1.2],
        build(api) { list.forEach((t, k) => pads.push(api.pad((k - (n - 1) / 2) * gap, -3.5, tile(t, n > 4 ? 57 : 76), () => { if (used.includes(k)) return; put(k); m.say(S.cmd(t)).catch(() => { }); }, { r: 1.42, y: -1.7 }))); api.pad(-10.4, -1.2, '↩️', () => { const k = used.pop(); if (k == null) return; prog.pop(); pads[k].cls('gone', false); draw(); }, { color: '#ffb98a', r: 1.4 }); },
        check: () => { const q = sim(g, prog); return !prog.length ? { k: 'none' } : q.k === 'ok' || q; }, reset: () => { Y.set(g.s); redo(); }, wrong: () => { redo(); put(list.indexOf(g.p[0])); if (lv > 1) put(list.indexOf(g.x[0])); },
        solve: async fast => { redo(); for (const t of g.p) { put(list.indexOf(t)); if (!fast) { G.sfx('pop'); await m.say(S.cmd(t)); } } }, ask: again => m.say(again ? L.build : [L.full, L.build]),
        explain: async r => { if (r.k === 'none') return m.say([L.none, L.build]); const q = await Y.run(prog, draw), z = slip(); if (z >= 0) draw(z, true); await m.say([why(q), z < 0 ? L.lessN : S.wrongAt(z + 1)]); }, brief: async r => { if (r.k !== 'none') { const q = await Y.run(prog, draw); await m.say(why(q)); Y.set(g.s); } await m.say([L.now, S.cmd(g.p[0])]); },
        after: async () => { Y.set(g.s); await Y.run(prog, draw); Y.strip.hide = lv === 1; } });
    }

    // ---- vị khách lộ diện
    const seeRocks = v => Y.rocks.forEach(o => { o.g.visible = v; }); seeRocks(false); const e = Y.pos(g.e), side = e.x > H.x ? -1 : 1, ex = e.x, ez = e.z, cx = ex, cz = ez + .1, front = ez + 3.4; let cat;
    frozen(true); m.shot({ x: ex + side * .8, z: ez, y: 1.6, yaw: 0, dist: 11.5, pitch: .42 }); Y.strip.hide = true;
    { // Cốp lùi sang ô bên, hàng bay vào bụi, bụi rung rồi "robot" chui ra
      const b = Y.bot, bx = ex + side * 2.3; b.g.rotation.y = side * -.6; await b.move(bx, Y.top, ez + .7, 500, .3); const nb = m.prop(p => { cop(p); LOADS.duck(p); }, bx, Y.top, ez + .7, { ry: -side * .5 }); b.remove(); Y.all.push(nb); Y.bot = nb;
      const fly = [p => carton(p, .62), p => bulb(p, 0, 0, 0, .8), p => bulb(p, 0, 0, 0, .8), p => aerial(p, 0, .8)].map(f => m.prop(f, bx, 1.4, ez + .4, { shadow: false })); for (const f of fly) { G.sfx('pop'); f.move(cx, .5, ez, 550, 1.8).then(() => f.remove()).catch(() => { }); await m.nap(230); }
      await m.tween(1300, u => { Y.goal.g.rotation.y = Math.sin(u * 34) * .3; Y.goal.g.scale.set(1 + Math.sin(u * 40) * .09, 1 + Math.cos(u * 40) * .09, 1); });
    }
    const box = m.prop(fakeTop, cx, 0, cz, { s: .9 }), tl = m.prop(tail(-side), cx, 0, cz, { s: .95, shadow: false }), legs = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * .32, .1, 0, .17, .6, '#ffb566', { seg: 8 }); p.soft(s * .32, 0, .12, .42, .22, .6, '#fff3df', { b: .09 }); } }, cx, 0, cz, { shadow: false }); Y.goal.remove(); G.sfx('star');
    m.tween(1400, u => { box.g.rotation.z = Math.sin(u * PI * 6) * .08; }).catch(() => { }); await m.say(L.fake, 'khach'); m.shot(null); frozen(false);
    await m.go({ x: cx, z: front - .6 }, { say: L.tail, icon: '❓', r: 1.9 }); frozen(true); m.shot({ x: ex + side * .8, z: ez, y: 1.6, yaw: 0, dist: 11, pitch: .4 });
    await m.walk(cx - side * 2.3, front - .9); P.yaw = side * 2.4; cat = actor({ kind: 'cat', color: '#ffb566', top: '#ff8fb0', shoes: '#fff3df', hat: 'bow', hatColor: '#5fc9f3' }, cx, 0, cz, .85); legs.remove(); tl.remove(); cat.anim = 'cheer'; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
    m.tween(900, u => { box.g.rotation.z = side * u * 1.9; box.g.position.set(cx - side * u * 2.9, .14 + Math.sin(u * PI) * 2.6 + u * .7, cz - u * .9); }).catch(() => { }); await m.nap(500); cat.anim = 'talk'; await m.say(L.cat, 'khach'); cat.anim = 'idle';

    // Mèo Con nhảy lên lưng Cốp
    const hop = async () => { const b = Y.bot; await cat.move(b.x, 1.1, b.z, 600, 2); cat.off(); const v = C.villager({ kind: 'cat', color: '#ffb566', top: '#ff8fb0', shoes: '#fff3df', hat: 'bow', hatColor: '#5fc9f3' }), w = new window.THREE.Group(), k = t => { v.pose('wave', t); v.J.legL.rotation.x = v.J.legR.rotation.x = -1.4; }; v.g.scale.multiplyScalar(.68); w.position.set(0, .92, -.38); w.add(v.g); b.g.add(w); W.ticks.add(k); m.clean(() => W.ticks.delete(k)); G.sfx('pop'); };
    if (lv === 1) await m.say(L.play, 'cop'); await hop(); box.remove(); seeRocks(true); m.shot(null); frozen(false);

    // ---- 6. (mức 2, 3) ĐƯỜNG VỀ: đi ngược lại chuỗi lệnh
    if (lv > 1) {
      const way = prog.slice(), ok = home(way), rv = way.slice().reverse(), inv = way.map(t => D[t[0]].op + t[1]), j = rnd(ok.length), near = ok.map((t, i) => (i === j ? t[0] + (+t[1] === 1 ? 2 : +t[1] - 1) : t)), sw = ok.slice();[sw[0], sw[1]] = [sw[1], sw[0]];
      const seen = [ok.join()], bads = [inv, ...G.shuffle([rv, way, near, sw])].filter(p => sim(g, p, g.e, g.s).k !== 'ok' && !seen.includes(p.join()) && seen.push(p.join())).slice(0, 2);
      Y.to = g.s; Y.set(g.e); Y.bot.g.rotation.y = 0; Y.strip.hide = false; Y.show(way); const m1 = Y.strip.el.firstChild; m1.innerHTML = `<div style="display:flex;align-items:center;gap:8px"><span style="width:42px;height:42px;border-radius:10px;background:#ffd23f;border:4px solid ${K};box-sizing:border-box"></span>${row(way, 58)}<span style="font-size:44px">🐱</span></div>`;
      const size = way.length > 3 ? 40 : 56;
      await m.choose({ key: 'duongve-' + ok.join('-'), label: `Đường về của ${way.length} lệnh`, at: ats(H), shot: SHOT(H), gap: 8.1, reask: C.T0.reask, options: [ok, ...bads].map(p => ({ ok: p === ok, p, y: -1.3, cls: 'item', html: row(p, size) })), ask: again => m.say([L.back, L.back2]),
        explain: async o => { const q = await Y.run(o.p); const z = o.p.findIndex((t, i) => t !== ok[i]), bag = p => p.slice().sort().join(); await m.say([why(q), bag(o.p) === bag(ok) ? L.rev : o.p.some((t, i) => t[0] !== ok[i][0]) ? L.dir : +o.p[z][1] < +ok[z][1] ? L.lessN : L.moreN]); Y.set(g.e); }, brief: () => m.say([L.first, S.cmd(ok[0])]), after: async () => { await Y.run(ok); await m.say(L.play, 'cop'); } });
    }

    // ---- hội vui: Cốp chở Mèo Con và Vịt chạy vòng quanh sân
    frozen(true); if (Y.strip) Y.strip.hide = true; const zc = H.z + 2; m.shot({ x: H.x, z: zc + 1.4, y: 2, yaw: 0, dist: 17, pitch: .45 }); Y.all.slice(1).forEach(r => { if (r !== Y.bot) r.remove(); });
    const w = m.walk(H.x - 4.6, zc + 5); w.catch(() => { }); const col = ['#ff5d6c', '#ffd23f', '#7ed957', '#5fc9f3', '#b48cff', '#ff9f43'];
    Array.from({ length: 12 }, (_, i) => { const x = H.x + (i - 5.5) * 1.75, z = zc - 4.6 - (i % 2) * .8, b = m.prop(p => { p.ball(0, 0, 0, .5, col[i % 6], { seg: 11, sy: 1.18 }); p.cone(0, -.72, 0, .12, .16, col[i % 6], { seg: 6 }); p.cyl(0, -1.9, 0, .025, 1.2, '#ffffff', { seg: 4 }); }, x, 1, z, { shadow: false }); b.move(x, 3 + (i % 3) * .75, z, 1300 + i * 70).catch(() => { }); });
    await w; P.yaw = PI; P.anim = 'cheer'; C.pal.anim = 'cheer'; pals.forEach(a => { a.anim = 'cheer'; }); G.sfx('win'); const say = m.say(L.party, 'khach'); say.catch(() => { }); const b = Y.bot;
    await m.tween(4200, u => { const a = PI / 2 + u * PI * 4, x = Math.cos(a) * 4.6, z = Math.sin(a) * 2.3; b.g.position.set(H.x + x, b.y0 + Math.abs(Math.sin(u * 40)) * .1, zc + z); b.g.rotation.y = Math.atan2(-Math.sin(a) * 4.6, Math.cos(a) * 2.3); }); b.g.rotation.y = 0; await say; G.burst(innerWidth / 2, innerHeight * .35); await m.nap(400); P.anim = 'idle'; C.pal.anim = null;
  }
  const T1 = ['U', 'R', 'D', 'L'].flatMap(d => [1, 2, 3, 4].filter(n => n < 4 || 'RL'.includes(d)).map(n => d + n));
  const lines = () => [...Object.values(L), ...T1.map(S.cmd), ...T1.flatMap(a => T1.filter(b => 'RL'.includes(a[0]) !== 'RL'.includes(b[0])).map(b => S.two(a, b))), ...Object.values(NAME).map(S.hit), ...[1, 2, 3, 4, 5].flatMap(a => [S.wrongAt(a), ...[1, 2, 3, 4, 5].filter(b => b > a).map(b => S.swap(a, b))])];

  C.mission({ id: 'robotduong', kid: 'bum', area: 'rb', skill: 'rb.lenh', title: 'Cốp và vị khách kêu meo', icon: '📦', giver: WHO, levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi! Robot Cốp chở hàng giỏi, nhưng chỉ biết đi theo lệnh.`, 'Con làm người ra lệnh cho Cốp nhé?'], end: 'Giao hàng xong rồi! Con là người ra lệnh giỏi nhất phố!', steps, lines });
})();


// Nhiệm vụ "Robot Lon Ton học luật": bé đặt luật nếu, thì cho robot vỏ lon rồi xem nó chạy trên đường. Luật chưa đủ rõ nên Lon Ton tưởng chú Bíp Bốp là cái hộp và bê luôn lên đầu
(function () {
  const C = G.CITY, W = C.W, P = C.player, N = G.NUM, PI = Math.PI, INK = '#2b2140', STEEL = '#b9c6d6', LIME = '#8fdc4f', CREAM = '#fff6e2', RED = '#ff4d5a', WHO = 'nrobot', LON = 'lonton';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- câu nói
  const GAP = { den: 'đèn đỏ', hop: 'hộp', nuoc: 'vũng nước', ban: 'bạn', xanh: 'đèn xanh' }, LAM = { dung: 'dừng lại', nhat: 'nhặt lên', nhay: 'nhảy qua', chao: 'vẫy chào', di: 'đi tiếp' };
  const DUNG = { den: 'dung', hop: 'nhat', nuoc: 'nhay', ban: 'chao', xanh: 'di' };      // luật đúng
  const LA = { bong: 'quả bóng', nam: 'cây nấm', hoa: 'chậu hoa' };
  const S = {
    luat: (k, a = DUNG[k]) => `Nếu gặp ${GAP[k]}, thì ${LAM[a]}.`, lon: (k, a) => `Gặp ${GAP[k]} mà Lon Ton lại ${LAM[a]}!`, gap: k => `Bây giờ Lon Ton gặp ${GAP[k]}.`, lam: a => `Bây giờ Lon Ton ${LAM[a]}.`,
    khong: x => `Đây là ${LA[x]}, không phải hộp.`, lay: n => `Con lấy ${N[n]} cục pin.`, nhat: n => `Lon Ton sẽ nhặt ${N[n]} hộp.`, vi: n => `Con biết vì có ${N[n]} hộp đúng luật.`,
  };
  const T = {
    nut: 'Con giẫm nút đỏ để gọi Lon Ton nhé.', moi: 'Đây là Lon Ton. Bạn ấy mới ra đời hôm nay!', oi: 'Ối! Lon Ton chưa có luật nào cả!', day: 'Con lại đây, giẫm lên hình để đặt luật nhé.',
    an: 'Lon Ton phải đi an toàn và giữ khô chân.', gom: 'Lon Ton còn phải mang hộp quà về nữa.', doan: 'Con nghĩ xem mỗi lúc nên làm gì nhé.', thieu: 'Con chưa đặt đủ luật.', hay: 'Lon Ton làm đúng luật của con rồi!',
    v_den: 'Đèn đỏ thì phải đứng yên cho an toàn.', v_hop: 'Muốn mang quà về thì phải nhặt hộp.', v_nuoc: 'Muốn khô chân thì phải nhảy qua nước.',
    them: 'Mình thêm một luật mới.', truoc: 'Lon Ton sẽ làm gì trước, làm gì sau?', kho: 'Con nhìn đường đi nhé. Có đủ thứ kìa!', ba: 'Lon Ton vừa đi qua và làm ba việc này.', gi: 'Vậy bạn ấy gặp gì trước, gặp gì sau?', toi: 'Tới nơi rồi! Con đoán trúng hết!',
    roi: 'Gió thổi hộp quà sang nhà con rồi! Mình đi tìm nhé.', do: 'Đèn đỏ! Cả nhà mình dừng lại nào.', xanh: 'Đèn xanh rồi! Mình qua đường thôi.', lam: 'Con làm robot, nhặt theo luật này nhé.',
    r1: 'Nếu gặp hộp, thì nhặt lên.', r2: 'Nếu hộp có nơ, thì nhặt.', r3: 'Nếu hộp vừa đỏ vừa có nơ, thì nhặt.', r0: 'Nếu không, thì bỏ qua.', kno: 'Hộp này không có nơ.', kdo: 'Hộp này có nơ, nhưng không phải màu đỏ.', kdn: 'Hộp này màu đỏ, nhưng không có nơ.', du: 'Đủ hộp rồi! Mình mang về xưởng nhé.',
    to: 'Ơ! Cái hộp này to quá! Nhặt thôi!', a: 'Á! Thả chú xuống! Chú đâu phải cái hộp!', cuu: 'Con thêm luật nào để cứu chú?', cuu3: 'Mà Lon Ton vẫn phải nhặt được hộp quà nhé.', c_nhat: 'Thế thì Lon Ton lại bê chú lên mất!', c_den: 'Luật này nói về đèn đỏ, đâu giúp được chú.', c_hop: 'Thế thì Lon Ton không nhặt hộp quà nữa.', c_ok: 'Cần luật cho lúc gặp bạn, để Lon Ton chào.', phu: 'Phù! Cám ơn con. Luật rõ ràng thì mới đúng!',
    xoay: 'Lon Ton mừng quá, xoay tít mù luôn!', lon1: 'Ơ, có một luật bị lộn rồi!', lon2: 'Ơ, có hai luật bị lộn rồi!', sua: 'Con giẫm lên luật sai để đổi việc nhé.', suaOk: 'Con sửa đúng rồi! Lon Ton hết lộn rồi!',
    may: 'Lon Ton đi hết đường sẽ nhặt mấy hộp?', pin: 'Mỗi hộp cần một cục pin. Con lấy đủ nhé.', nhin: 'Con xem từng hộp có đúng luật không nhé.', nhay: 'Con đếm những hộp đang nhảy nhé.',
    do2: 'Ối, chồng hộp đổ rồi! Con chạy tới mở hộp nào!', gau: 'Gâu gâu! Tớ là bạn mới của Lon Ton!', om: 'Nếu gặp bạn thân, thì ôm thật chặt!',
  };

  // ---------- hình trên thẻ
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const lampS = on => `<rect x="27" y="4" width="46" height="84" rx="16" fill="#4a5070" ${st}/><circle cx="50" cy="28" r="16" fill="${on ? '#6d3b48' : '#ff2f3f'}" ${st}/><circle cx="50" cy="64" r="16" fill="${on ? '#35e05c' : '#37584a'}" ${st}/><path d="M50 88V98" ${st} stroke-width="9"/>`;
  const boxS = (c = '#ffb52e', bow = true, bc = '#fff') => `<rect x="12" y="40" width="76" height="54" rx="7" fill="${c}" ${st}/>${bow ? `<path d="M50 40V94" stroke="${bc}" stroke-width="13"/><rect x="12" y="40" width="76" height="54" rx="7" fill="none" ${st}/><path d="M50 38C30 4 8 16 20 34C26 42 40 40 50 38C60 40 74 42 80 34C92 16 70 4 50 38Z" fill="${bc}" ${st}/><circle cx="50" cy="36" r="8" fill="${bc}" ${st}/>` : `<path d="M12 56H88" ${st}/><path d="M50 40V56" ${st}/>`}`;
  const ICON = {
    den: svg(lampS(false)), xanh: svg(lampS(true)), hop: svg(boxS()),
    nuoc: svg(`<path d="M8 72C6 56 26 52 34 54C44 44 66 46 70 54C86 52 98 64 92 74C88 92 14 94 8 72Z" fill="#3fb4f5" ${st}/><path d="M28 70H48M58 78H74" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M50 6C58 18 63 24 63 31A13 13 0 0 1 37 31C37 24 42 18 50 6Z" fill="#3fb4f5" ${st}/>`),
    ban: svg(`<path d="M34 34C22 2 38 -2 44 28M66 34C78 2 62 -2 56 28" fill="#fff" ${st}/><circle cx="50" cy="58" r="34" fill="#fff" ${st}/><circle cx="38" cy="54" r="5.5" fill="${INK}"/><circle cx="62" cy="54" r="5.5" fill="${INK}"/><path d="M38 68Q50 82 62 68" fill="#ff8fa8" ${st}/><circle cx="28" cy="66" r="6" fill="#ffb3c4"/><circle cx="72" cy="66" r="6" fill="#ffb3c4"/>`),
    dung: svg(`<path d="M31 5H69L95 31V69L69 95H31L5 69V31Z" fill="#ff3b4e" ${st}/><path d="M34 58V36M45 52V27M56 52V27M67 56V34" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M29 54H72V62C72 78 62 82 51 82C38 82 29 74 29 62Z" fill="#fff"/>`),
    nhat: svg(`<rect x="27" y="8" width="46" height="36" rx="6" fill="#ffb52e" ${st}/><path d="M50 8V44" stroke="#fff" stroke-width="8"/><path d="M12 92C10 66 14 54 26 50H74C86 54 90 66 88 92" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M12 92C10 66 14 54 26 50H74C86 54 90 66 88 92" fill="none" stroke="#8fdc4f" stroke-width="8" stroke-linecap="round"/><path d="M50 94V68M39 77L50 66L61 77" fill="none" stroke="#1f9d55" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`),
    nhay: svg(`<ellipse cx="50" cy="86" rx="24" ry="9" fill="#3fb4f5" ${st}/><path d="M12 78C16 22 62 6 80 52" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M60 50L85 76L98 42Z" fill="#ff8f2e" ${st}/><path d="M12 78C16 22 62 6 79 50" fill="none" stroke="#ff8f2e" stroke-width="10" stroke-linecap="round"/>`),
    chao: svg(`<g transform="rotate(14 50 56)"><path d="M32 60V28M44 54V18M56 54V18M68 58V28M24 70L14 54" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M24 56H76V68C76 86 64 94 50 94C36 94 26 84 24 68Z" fill="#ffd23f" ${st}/><path d="M32 60V28M44 54V18M56 54V18M68 58V28M27 74L14 54" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/></g><path d="M86 12Q97 22 96 36M4 34Q2 20 12 10" fill="none" ${st}/>`),
    di: svg(`<path d="M8 36H52V14L94 50L52 86V64H8Z" fill="#35c95c" ${st}/>`), hoi: svg(`<rect x="8" y="8" width="84" height="84" rx="22" fill="#fff" stroke="#b3a8cf" stroke-width="6" stroke-dasharray="14 11"/><text x="50" y="73" text-anchor="middle" font-size="64" font-weight="900" fill="#b3a8cf">?</text>`),
    no: svg(boxS('#ffffff', true, '#ff5d86')), dono: svg(boxS('#ff4d5a')),
  };
  const card = (k, a) => `<div class="RL-r"><i>${ICON[k]}</i><b></b><i>${a ? ICON[a] : ICON.hoi}</i></div>`;
  const CSS = `.RL{display:flex;gap:14px}.RL-r{display:flex;align-items:center;gap:7px}.RL .RL-r{background:#fffaf0;border:6px solid ${INK};border-radius:26px;padding:8px 13px;box-shadow:0 7px 0 ${INK};transition:transform .2s,background .2s}.RL-r i{display:block;width:78px;height:78px;flex:none}.RL-r i svg,.CT-lab .CT-c .RL-r i svg{width:100%;height:100%;display:block;overflow:visible}.RL-r b{width:0;height:0;border:15px solid transparent;border-left:21px solid ${INK};border-right:0}
.RL .RL-r.on{background:#ffe14d;transform:scale(1.1)}.RL .RL-r.bad{background:#ff9fb0;transform:scale(1.1)}.RL .RL-r.hey{animation:RL-h .8s infinite alternate}@keyframes RL-h{to{background:#ffef9a;transform:scale(1.06)}}.RL.act i{width:88px;height:88px}.RL-t{width:88px;height:88px;background:#fffaf0;border:6px solid ${INK};border-radius:50%;padding:12px;box-shadow:0 6px 0 ${INK}}.RL-t svg{width:100%;height:100%;display:block;overflow:visible}`;
  const css = () => { if (!document.getElementById('rl-css')) { const s = document.createElement('style'); s.id = 'rl-css'; s.textContent = CSS; document.head.appendChild(s); } };

  // ---------- vật 3D
  const BOXC = ['#ffb52e', '#6cb8ff', '#b48cff', '#ff9fc4'];
  const box = (c, bow = true) => p => {
    p.soft(0, 0, 0, 1.5, 1.15, 1.4, c, { b: .1 }); p.soft(0, .95, 0, 1.66, .32, 1.56, c, { b: .08 });
    if (bow) { p.box(0, 0, 0, .3, 1.29, 1.58, '#ffffff', { flat: 1 }); p.box(0, 0, 0, 1.68, 1.29, .3, '#ffffff', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .42, 1.56, 0, .4, '#ffffff', { seg: 10, sy: .72, sz: .5, rz: s * .45 }); p.ball(0, 1.45, .06, .19, '#ffe14d', { seg: 8 }); }
    else p.box(0, 1.26, 0, 1.62, .03, .12, INK, { flat: 1 });
  };
  const lamp = p => {
    p.cyl(0, 0, 0, .55, .2, '#4a5070', { seg: 14 }); p.cyl(0, .1, 0, .15, 2.3, '#4a5070', { seg: 9 }); p.soft(0, 2.1, 0, 1.35, 2.5, .8, '#4a5070', { b: .22 }); p.soft(0, 2.2, .02, 1.12, 2.3, .8, '#343a56', { b: .18 });
    p.part(0, 0, 0, q => { q.cyl(0, 3.95, .36, .48, .14, '#ff2436', { rx: PI / 2, seg: 18, flat: 1 }); q.cyl(-.12, 4.08, .5, .13, .03, '#ffc4c8', { rx: PI / 2, seg: 8, flat: 1 }); q.cyl(0, 2.8, .36, .44, .1, '#37584a', { rx: PI / 2, seg: 16, flat: 1 }); });
    p.part(0, 0, 0, q => { q.cyl(0, 3.95, .36, .44, .1, '#6d3b48', { rx: PI / 2, seg: 16, flat: 1 }); q.cyl(0, 2.8, .36, .48, .14, '#2fea5a', { rx: PI / 2, seg: 18, flat: 1 }); q.cyl(-.12, 2.93, .5, .13, .03, '#d6ffdf', { rx: PI / 2, seg: 8, flat: 1 }); });
  };
  const puddle = p => { for (const [x, z, r] of [[0, 0, 1.05], [.8, .3, .7], [-.8, -.2, .72], [.2, -.6, .6]]) p.disc(x, z, r, '#2f9fe6', .1, { seg: 18 }); for (const [x, z, r] of [[0, 0, .82], [.75, .3, .48], [-.75, -.2, .5]]) p.disc(x, z, r, '#7fd4ff', .13, { seg: 18 }); p.box(-.3, .1, .2, .6, .05, .09, '#ffffff', { flat: 1 }); p.box(.5, .1, -.15, .35, .05, .09, '#ffffff', { flat: 1 }); };
  const PAL = { kind: 'rabbit', top: '#ff9fc4', hat: 'bow', hatColor: '#ffd23f', s: 1.15 };
  const cover = p => { p.ball(0, .4, 0, 1.35, '#ffffff', { seg: 12, sy: .95 }); p.ball(.95, .35, .1, .85, '#f0f4ff', { seg: 10 }); p.ball(-.95, .35, .1, .9, '#f0f4ff', { seg: 10 }); p.ball(0, 1.5, 0, .85, '#ffffff', { seg: 10 }); p.sign(0, .25, 1.42, '?', { w: 1.3, h: 1.5, bg: 'none', fg: '#7a5fd0', board: false }); };
  const pillows = p => { [[-.9, 0, .5, '#ff9fc4'], [.9, 0, .5, '#8fd3ff'], [0, 0, -.6, '#ffe14d'], [0, .7, .1, '#b48cff'], [-.5, 1.3, -.2, '#8fdc4f']].forEach(([x, y, z, c], i) => p.soft(x, y, z, 1.9, .75, 1.4, c, { b: .32, ry: i * .7 })); };
  const pin = p => { p.cyl(0, .1, 0, .42, 1.05, '#35c95c', { seg: 14 }); p.cyl(0, .1, 0, .44, .28, INK, { seg: 14 }); p.cyl(0, 1.12, 0, .18, .18, STEEL, { seg: 8 }); p.box(0, .62, .41, .4, .13, .05, '#ffffff', { flat: 1 }); p.box(0, .49, .41, .13, .4, .05, '#ffffff', { flat: 1 }); };
  const OTHER = {
    bong: p => { p.ball(0, .85, 0, .85, '#ff6f61', { seg: 16 }); p.ring(0, .85, 0, .84, .07, '#ffffff', { rx: PI / 2, seg: 20 }); p.ring(0, .85, 0, .84, .07, '#ffffff', { seg: 20 }); },
    nam: p => { p.cyl(0, 0, 0, .42, .95, '#fff3dc', { seg: 12, r2: .34 }); p.ball(0, .95, 0, .98, '#f0344b', { seg: 16, sy: .68 }); for (const [x, y, z] of [[0, 1.56, .3], [.55, 1.3, .5], [-.55, 1.32, .45], [0, 1.12, .9]]) p.ball(x, y, z, .17, '#ffffff', { seg: 7 }); },
    hoa: p => { p.cyl(0, 0, 0, .42, .75, '#e0784a', { seg: 12, r2: .6 }); p.cyl(0, .7, 0, .07, .8, '#3f9a45', { seg: 6 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .4, 1.72 + Math.sin(i * 1.047) * .4, 0, .27, '#ff7ac0', { seg: 8, sz: .5 }); p.ball(0, 1.72, .1, .26, '#ffe14d', { seg: 9 }); },
  };
  // chó robot: bốn phần bay ra từ hộp rồi ráp lại
  const TEAL = '#4cc3e8', DOG = {
    than: p => { p.cyl(0, .95, -.75, .55, 1.5, TEAL, { rx: PI / 2, seg: 16 }); for (const z of [-.6, .55]) p.ring(0, .95, z, .56, .07, '#ffe14d', { seg: 18 }); },
    chan: p => { for (const x of [-.38, .38]) for (const z of [-.5, .5]) { p.cyl(x, .15, z, .13, .6, STEEL, { seg: 8 }); p.ball(x, .17, z + .06, .22, '#ff8f2e', { seg: 8, sy: .75 }); } },
    dau: p => { p.soft(0, 1.3, .85, 1.2, 1, .95, TEAL, { b: .25 }); p.soft(0, 1.32, 1.35, .62, .42, .42, CREAM, { b: .14 }); p.ball(0, 1.72, 1.6, .15, INK, { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .3, 1.96, 1.3, .17, '#ffffff', { seg: 10 }); p.ball(s * .3, 1.96, 1.43, .095, INK, { seg: 8 }); p.soft(s * .68, 1.42, .85, .22, .82, .5, '#2b86c9', { b: .09, rz: s * .22 }); } p.ball(0, 1.32, 1.58, .13, '#ff7a9a', { seg: 8, sy: 1.3, sz: .5 }); },
    duoi: p => { for (let i = 0; i < 4; i++) p.ring(0, 1.2 + i * .19, -.8 - i * .07, .15, .05, '#ffe14d', { rx: PI / 2, seg: 10 }); p.ball(0, 2, -1.08, .2, '#ff5d86', { seg: 9 }); },
  };
  const dog = p => { DOG.than(p); DOG.chan(p); DOG.dau(p); p.part(0, 1.1, -.75, q => q.at(0, -1.1, .75, 0, DOG.duoi), (g, t) => { g.rotation.z = Math.sin(t * 16) * .5; }); };
  const button = p => { p.cyl(0, 0, 0, 1.75, .3, INK, { seg: 24 }); p.cyl(0, .06, 0, 1.6, .28, '#ffe14d', { seg: 24 }); p.cyl(0, .3, 0, 1.15, .42, '#ff2f3f', { seg: 24, r2: 1.02, top: '#ff7a84' }); };
  // Lon Ton: vỏ lon, chân lò xo, giày to
  const SZ = 1.22;
  const lonBody = p => {
    p.cyl(0, .72, 0, .74, 1.6, LIME, { seg: 20 }); p.cyl(0, .98, 0, .76, .42, CREAM, { seg: 20, flat: 1 }); for (let i = -1; i < 2; i++) p.ball(i * .34, 1.19, .7 - Math.abs(i) * .08, .12, ['#ff5d86', '#ffb52e', '#4cc3e8'][i + 1], { seg: 8, sz: .5 });
    for (const y of [.74, 2.3]) p.ring(0, y, 0, .75, .08, STEEL, { rx: PI / 2, seg: 22 }); p.cyl(0, 2.28, 0, .7, .06, '#dfe7f0', { seg: 20, flat: 1 }); p.ring(.12, 2.4, .28, .2, .05, STEEL, { rx: PI / 2 - .25, seg: 12 });
    for (const s of [-1, 1]) { p.ball(s * .28, 1.86, .62, .27, '#ffffff', { seg: 12 }); p.ball(s * .26, 1.86, .84, .13, INK, { seg: 9 }); p.ball(s * .22, 1.92, .95, .045, '#ffffff', { seg: 5 }); p.ball(s * .53, 1.56, .52, .13, '#ff9fb2', { seg: 8, sz: .5 }); }
    for (let i = -2; i <= 2; i++) p.ball(i * .1, 1.5 + i * i * .022, .73, .055, INK, { seg: 6 });
    p.part(-.32, .72, 0, leg); p.part(.32, .72, 0, leg); p.part(-.78, 1.5, 0, q => arm(q, -1)); p.part(.78, 1.5, 0, q => arm(q, 1));
  };
  const leg = q => { for (let i = 0; i < 3; i++) q.ring(0, -.08 - i * .14, 0, .15, .045, STEEL, { rx: PI / 2, seg: 10 }); q.soft(0, -.72, .12, .5, .32, .8, '#ff5d5d', { b: .14 }); q.box(0, -.72, .12, .52, .09, .82, '#ffffff'); };
  const arm = (q, s) => { q.ball(0, 0, 0, .19, STEEL, { seg: 8 }); q.cyl(s * .08, -.75, 0, .1, .75, STEEL, { seg: 8 }); q.ball(s * .08, -.86, 0, .24, '#ffb52e', { seg: 9 }); };

  // ---------- con đường và Lon Ton. Toạ độ tính từ giữa sân chơi của xưởng
  const Y = () => ({ x: C.blocks.robot.x, z: C.blocks.robot.z + 8 }), LZ = -5, FRONT = { yaw: 0, y: 1.6, dist: 23.5, pitch: .58 };
  const world = m => {
    const c = Y(), lz = c.z + LZ, w = { c, lz, held: [], walk: false, up: 0, wave: 0 };
    m.prop(p => { p.slab(0, 0, 23.4, 3.9, CREAM, .1); p.slab(0, 0, 23, 3.4, '#6b7290', .13); for (let i = 0; i < 9; i++) p.slab(-10 + i * 2.5, 1.2, 1.2, .16, '#ffffff', .16); }, c.x, 0, lz, { shadow: false });
    const mk = (f, x, y, z, o) => { let q; const r = m.prop(p => { q = p; f(p); }, x, y, z, o); r.sub = q.parts.map(a => a.g); return r; }; w.mk = mk;
    const r = w.r = mk(lonBody, c.x - 6.4, 0, c.z - 12.4, { s: SZ, sr: 1 }), [l1, l2, a1, a2] = r.sub; w.yaw = 0;
    // chồng đồ trên tay: chỉ theo Lon Ton, hơi lắc lư
    const k = t => {
      const g = r.g, sw = w.walk ? Math.sin(t * 14) : 0; l1.rotation.x = sw * .75; l2.rotation.x = -sw * .75; g.rotation.y = w.yaw; g.rotation.z = w.tip || (w.walk ? Math.sin(t * 7) * .06 : 0);
      const u = w.held.length || w.up ? -PI : 0; a1.rotation.x += ((u || (w.walk ? -sw * .6 : 0)) - a1.rotation.x) * .3; a2.rotation.x += ((u || (w.wave ? -PI : w.walk ? sw * .6 : 0)) - a2.rotation.x) * .3; a2.rotation.z = w.wave ? Math.sin(t * 13) * .45 : 0;
      let y = 2.62 * SZ; w.held.forEach((h, i) => { h.set(g.position.x + Math.sin(t * 3 + i * .5) * .05 * (i + (w.shake || 0) * 3), g.position.y + y, g.position.z); y += h.h; });
    }; W.ticks.add(k); m.clean(() => W.ticks.delete(k));
    w.to = async (x, z = lz, v = 8) => { const d = Math.hypot(x - r.x, z - r.z); if (d < .1) return; w.yaw = Math.atan2(x - r.x, z - r.z); w.walk = true; try { await r.move(x, 0, z, d / v * 1000); } finally { w.walk = false; } };
    w.put = (x, z = lz) => { r.x = x; r.z = z; r.g.position.set(x, r.y0, z); w.yaw = PI / 2; };
    const mind = m.label('<div class="RL-t"></div>', () => (w.see ? { x: r.g.position.x, y: r.g.position.y + (2.9 + w.held.reduce((s, h) => s + h.h, 0) / SZ) * SZ, z: r.g.position.z } : null), { far: 300, ref: 24, max: 1, min: .6 });
    w.think = i => { w.see = i; if (i) mind.el.firstChild.innerHTML = ICON[i]; };

    // bảng luật treo trên đường
    w.board = (cls = '', y = 4.9, x = 0) => { const l = m.label(`<div class="RL ${cls}"></div>`, { x: c.x + x, y, z: lz - 2.2 }, { far: 300, ref: 27, max: 1, min: .5 }), e = l.el.firstChild; return { show: h => { e.innerHTML = h; }, lit: (i, q = 'on') => [...e.children].forEach((x, j) => { x.classList.remove('on', 'bad'); if (i === j) x.classList.add(q); }), hey: i => [...e.children].forEach((x, j) => x.classList.toggle('hey', i === j)), remove: () => l.remove() }; };

    // một đoạn đường: things [{ k, c?, bow? }]
    w.track = (things, gap) => {
      const n = things.length, g = gap || (n > 5 ? 2.75 : n > 3 ? 3.9 : 5.2), list = things.map((t, i) => {
        const x = c.x + (i - (n - 1) / 2) * g + .3, hi = t.k === 'den' || t.k === 'xanh', z = hi ? lz - 1.9 : lz, o = { ...t, x, z, h: hi ? 4.6 : t.k === 'ban' ? 2.5 : 1.35 };
        if (t.k === 'ban') { o.r = mk(() => {}, x, 0, z); const v = C.villager(PAL), pk = s => v.pose(o.joy ? 'cheer' : 'wave', s); o.r.g.add(v.g); W.ticks.add(pk); m.clean(() => W.ticks.delete(pk)); o.off = () => W.ticks.delete(pk); }
        else o.r = mk(hi ? lamp : t.k === 'nuoc' ? puddle : box(t.c || BOXC[i % 4], t.bow !== false), x, 0, z, { s: hi ? .95 : t.k === 'hop' ? (n > 5 ? 1.05 : 1.15) : 1.1, shadow: t.k !== 'nuoc', sr: hi ? .7 : 1 });
        o.set = (a, b, d) => o.r.g.position.set(a, b, d); o.green = on => { if (hi) { o.r.sub[0].visible = !on; o.r.sub[1].visible = on; } };
        o.reset = () => { o.r.x = x; o.r.z = z; o.r.y0 = .14; o.r.g.rotation.set(0, 0, 0); o.set(x, .14, z); o.r.g.visible = true; o.joy = false; o.green(t.k === 'xanh'); }; o.reset(); return o;
      });
      const y = { list, reset: () => { w.held = []; list.forEach(o => o.reset()); w.tip = 0; w.wave = 0; w.think(null); w.put(c.x - 10.4); }, kill: () => { w.held = w.held.filter(h => !list.includes(h)); list.forEach(o => { if (o.off) o.off(); o.r.remove(); }); w.think(null); } };
      // làm một việc a trước vật o. a rỗng: chưa có luật, cứ đâm thẳng qua
      y.act = async (o, a) => {
        const near = o.x - (o.k === 'hop' ? 2 : 2.1), past = o.x + 1.7; await w.to(near); if (a !== 'qua') { w.think(o.k); G.sfx('pop'); await m.nap(280); }
        const round = async () => { if (o.k === 'den' || o.k === 'xanh') return w.to(past); if (o.k === 'nuoc') { w.think('nuoc'); G.sfx('wrong'); return w.to(past, lz, 4); } await w.to(o.x, lz + 1.9); await w.to(past); };
        if (!a) { w.think(null); if (o.k === 'hop') { await w.to(o.x - 1.3); G.sfx('wrong'); await Promise.all([o.r.move(o.x + .6, 0, lz + 3, 500, 2), w.to(past)]); } else if (o.k === 'den') { G.sfx('wrong'); await w.to(past, lz, 11); } else await w.to(past); return; }
        if (a === 'qua') return round();
        if (a === 'di') { await w.to(past); w.think(null); return; }
        if (a === 'dung') { await m.nap(650); if (o.k === 'den') { o.green(true); G.sfx('star'); await m.nap(250); await w.to(past); } else { w.think(null); await m.nap(500); await round(); } }
        if (a === 'nhat') {
          if (o.k === 'nuoc') { G.sfx('wrong'); w.up = 1; await m.tween(700, u => { w.tip = Math.sin(u * 30) * .14; }); w.tip = 0; w.up = 0; await w.to(past); }
          else { w.up = 1; const top = 2.62 * SZ + w.held.reduce((s, h) => s + h.h, 0); await o.r.move(w.r.x, top, lz, 480, .8); w.held.push(o); w.up = 0; G.sfx(o.k === 'hop' ? 'star' : 'wrong'); await w.to(past); }
        }
        if (a === 'nhay') { w.yaw = PI / 2; G.sfx('pop'); await w.r.move(past, 0, lz, 620, o.k === 'nuoc' ? 1.9 : 2.9); }
        if (a === 'chao') { w.wave = 1; w.yaw = o.k === 'ban' ? PI / 2 : .5; if (o.k === 'ban') { o.joy = true; G.sfx('star'); } await m.nap(850); w.wave = 0; await round(); }
        w.think(null);
      };
      // chạy cả đoạn đường theo bảng luật; rule(o) trả { a, i: thẻ luật thứ mấy }
      y.run = async (rule, b) => { y.reset(); for (const o of list) { const q = rule(o); if (b) b.lit(q.i, q.bad ? 'bad' : 'on'); await y.act(o, q.a); } if (b) b.lit(-1); await w.to(c.x + 10.6); w.yaw = 0; };
      w.put(c.x - 10.4); return y;
    };
    return w;
  };

  async function steps(m, lv) {
    css(); const w = world(m), { c, lz, mk } = w, hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, view = (x, z, dist, y = 2, pitch = .32) => m.shot({ x: c.x + x, z: c.z + z, y, yaw: 0, dist, pitch });
    const rowsOf = l => l.map(([k, a]) => card(k, a)).join(''), at = z => ({ x: c.x, z: c.z + z }), npc = C.who(WHO);

    // ---------- mở đầu: gọi Lon Ton ra, chưa có luật nên đâm lung tung
    {
      const bt = mk(button, c.x - 3, 0, c.z + 1.4), t = w.track([{ k: 'den' }, { k: 'hop' }], 5.6), pil = mk(pillows, c.x + 9, 0, lz, { s: 1.1 }); w.put(c.x - 6.4, c.z - 12.4); w.yaw = 0;
      await m.go({ x: c.x - 3, z: c.z + 1.4 }, { say: T.nut, icon: '🔴', r: 1.7 }); hold(); C.jump(); bt.g.scale.y = .55; G.sfx('star'); view(-3.6, -5, 14); const hi = m.say(T.moi); hi.catch(() => {});
      await w.to(c.x - 6.4, lz, 5); w.yaw = 0; w.wave = 1; await hi; w.wave = 0; view(1, -4, 19, 1.8, .4); for (const o of t.list) await t.act(o); await w.to(pil.x - 1.5, lz, 12); G.sfx('wrong');
      await Promise.all([m.tween(500, u => { w.tip = -u * 1.35; }), pil.move(pil.x, 0, lz, 500, .7)]); await m.say(T.oi); w.tip = 0; t.kill(); pil.remove(); bt.remove(); w.put(c.x - 10.4); free();
    }
    await m.go(at(4.4), { say: T.day, icon: '👣', r: 2.4 });

    // ---------- 1. ĐẶT LUẬT: mỗi lúc gặp một thứ thì làm việc gì
    {
      const ks = lv === 1 ? ['den', 'hop'] : lv === 2 ? ['den', 'hop', 'nuoc'] : G.shuffle(['den', 'hop', 'nuoc']), acts = G.shuffle(lv === 1 ? ['dung', 'nhat', 'nhay'] : ['dung', 'nhat', 'nhay', 'chao']), got = [], b = w.board(), t = w.track(ks.map(k => ({ k })), lv === 1 ? 7 : 5.8);
      const draw = () => { b.show(rowsOf(ks.map((k, i) => [k, got[i]]))); b.hey(got.length); }, bad = () => ks.findIndex((k, i) => got[i] !== DUNG[k]), rule = o => { const i = ks.indexOf(o.k); return { a: got[i], i, bad: got[i] !== DUNG[o.k] }; }; draw();
      await m.make({ key: `dat-${ks.join('-')}`, label: 'Đặt luật: ' + ks.map(k => `gặp ${GAP[k]} thì ${LAM[DUNG[k]]}`).join(', '), skill: 'rb.neu', shot: { ...FRONT, x: 0, z: -1.2 }, okAt: [10.2, 4.6],
        build: api => { acts.forEach((a, i) => api.pad((i - (acts.length - 1) / 2) * 5, 1.5, ICON[a], () => { if (got.length < ks.length) { got.push(a); draw(); G.sfx('star'); } else G.sfx('wrong'); }, { y: .5 })); api.pad(-10.2, 4.6, '↩️', () => { got.pop(); draw(); }, { color: '#ffb98a', y: .5 }); },
        check: () => bad() < 0 || { i: bad(), n: got.length }, wrong: () => { got.splice(0, 9, ...ks.map((k, i) => acts[(acts.indexOf(DUNG[k]) + (i ? 0 : 1)) % acts.length])); draw(); },
        reset: () => { got.length = Math.max(0, bad()); draw(); t.reset(); }, solve: async fast => { got.length = 0; draw(); for (const k of ks) { if (!fast) await m.say(S.luat(k)); got.push(DUNG[k]); draw(); if (!fast) G.sfx('pop'); } },
        ask: async () => { if (lv === 3) await m.say([T.an, T.gom, T.doan]); else for (let i = 0; i < ks.length; i++) { b.lit(i); if (lv === 2 && ks[i] === 'nuoc') await m.nap(900); else await m.say(S.luat(ks[i])); } b.lit(-1); },
        explain: async r => { if (r.n < ks.length) return m.say([T.thieu, S.luat(ks[r.n])]); await t.run(rule, b); await m.say([S.lon(ks[r.i], got[r.i]), lv === 3 ? T['v_' + ks[r.i]] : S.luat(ks[r.i])]); },
        after: async () => { b.hey(-1); await Promise.all([t.run(rule, b), m.say(T.hay)]); } });
      b.remove(); t.kill();
    }

    // ---------- 2. ĐOÁN TRƯỚC: nhìn đường, xếp việc Lon Ton sẽ làm (mức 3: nhìn việc, đoán ngược những thứ đã gặp)
    {
      const ks = G.shuffle(['den', 'hop', 'nuoc']), back = lv === 3; let sai = false; const b = w.board(back ? 'act' : '', back ? 4 : 4.2), t = w.track(ks.map(k => ({ k })), 6), fog = back ? t.list.map(o => mk(cover, o.x, 0, lz + .2, { s: 1.15, shadow: false })) : []; if (back) t.list.forEach(o => { o.r.g.visible = false; });
      b.show(back ? ks.map(k => `<div class="RL-r"><i>${ICON[DUNG[k]]}</i></div>`).join('') : rowsOf(['den', 'hop', 'nuoc'].map(k => [k, DUNG[k]]))); const items = ks.map((k, i) => ({ pos: i, k, html: ICON[back ? k : DUNG[k]], cls: 'item', y: .3 })); if (lv > 1) items.push({ k: back ? 'xanh' : 'ban', html: ICON[back ? 'xanh' : 'chao'], cls: 'item', y: .3 });
      await m.order({ key: `${back ? 'nguoc' : 'doan'}-${ks.join('-')}`, label: back ? 'Nhìn việc robot làm, đoán đã gặp: ' + ks.map(k => GAP[k]).join(', ') : 'Đoán việc robot làm khi gặp: ' + ks.map(k => GAP[k]).join(', '), skill: 'rb.neu', at: at(4.2), shot: { ...FRONT, x: c.x, z: c.z + .1 },
        items, ask: lv === 1 ? [T.them, S.luat('nuoc'), T.truoc] : back ? [T.ba, T.gi] : [T.kho, T.truoc], explain: (o, p) => { sai = true; return back ? [S.lam(DUNG[ks[p]]), S.luat(o.k)] : [S.gap(ks[p]), S.luat(o.k)]; }, brief: (o, p) => (back ? [S.lam(DUNG[ks[p]]), S.luat(ks[p])] : [S.gap(ks[p]), S.luat(ks[p])]),
        placed: async (o, p) => { const x = t.list[p]; if (back) { b.lit(p); x.r.g.visible = true; await fog[p].move(x.x, 5, lz - 2, 380); fog[p].remove(); } else b.lit(['den', 'hop', 'nuoc'].indexOf(o.k)); await t.act(x, DUNG[o.k]); b.lit(-1); }, after: async () => { await Promise.all([w.to(c.x + 10.6), m.say(sai ? T.hay : T.toi)]); } });
      b.remove(); t.kill(); w.held = [];
    }

    // ---------- đi sang nhà con: Lon Ton lon ton chạy theo, gặp đèn đỏ thật thì cả nhà dừng
    const H = C.blocks.home, hz = H.z + 8; let tail = true;
    const chase = (_, dt) => { if (!tail) return; const g = w.r.g.position, a = C.view.yaw, tx = P.x + Math.cos(a) * 3.6 - Math.sin(a) * 1.2, tz = P.z - Math.sin(a) * 3.6 - Math.cos(a) * 1.2, dx = tx - g.x, dz = tz - g.z, d = Math.hypot(dx, dz); w.walk = d > (w.walk ? .3 : 1.2); if (w.walk) { const q = Math.min(C.auto && C.auto !== 'walk' ? 60 : 7 + d * 1.2, d / (dt || .02)) * (dt || .02) / d; g.x += dx * q; g.z += dz * q; w.yaw = Math.atan2(dx, dz); } w.r.x = g.x; w.r.z = g.z; }; W.ticks.add(chase); m.clean(() => W.ticks.delete(chase));
    {
      const lx = C.blocks.robot.x, sig = mk(lamp, lx - 16.8, 0, hz + 1.3, { ry: PI / 2, s: 1.1 }); sig.sub[1].visible = false; await m.go({ x: lx - 13.6, z: hz - 2.6 }, { say: T.roi, icon: '🚦', r: 2.2 });
      hold(); tail = false; m.shot({ x: lx - 15.4, z: hz - 1, y: 2.3, yaw: PI / 2, dist: 13.5, pitch: .32 }); C.pal.spot = { x: lx - 12.6, z: hz - 4 }; m.walk(lx - 13.8, hz - 2.9).catch(() => {}); await w.to(lx - 15.6, hz - .9, 11); w.yaw = -PI / 2; w.think('den'); await m.say(T.do); w.think(null); sig.sub[0].visible = false; sig.sub[1].visible = true; G.sfx('star'); await m.nap(400); C.pal.spot = null; tail = true; free(); await m.go('home', { say: T.xanh, icon: '🎁' });
    }

    // ---------- 3. CON LÀM ROBOT: nhặt đúng theo luật
    const R = lv === 1 ? [T.r1] : [lv === 2 ? T.r2 : T.r3, T.r0], hit = o => (o.k || 'hop') === 'hop' && (lv === 1 || (o.bow && (lv === 2 || o.c === RED))), ricon = lv === 1 ? 'hop' : lv === 2 ? 'no' : 'dono';
    {
      tail = false; w.walk = false; w.to(H.x + 11.4, hz - 3.4, 12).then(() => { w.yaw = -.6; }).catch(() => {});
      const rl = m.label(`<div class="RL">${card(ricon, 'nhat')}</div>`, { x: H.x, y: 1.6, z: hz - 9.2 }, { far: 300, ref: 25, max: 1, min: .5 }), mix = [...BOXC, RED], B = (cl, bow, ok) => ({ c: cl, bow, ok, build: p => p.at(0, 0, 0, 0, box(cl, bow), 1.15) });
      const items = lv === 1 ? [...G.shuffle(mix).slice(0, 4).map(x => B(x, true, true)), ...Object.keys(OTHER).map(k => ({ ok: false, k, build: OTHER[k] }))] : lv === 2 ? [...G.shuffle(mix).slice(0, 4).map(x => B(x, true, true)), ...G.shuffle(mix).slice(0, 4).map(x => B(x, false, false))] : [...range(3).map(() => B(RED, true, true)), B(RED, false, false), B(RED, false, false), ...G.shuffle(BOXC).slice(0, 3).map(x => B(x, true, false))];
      const why = o => (lv === 1 ? S.khong(o.k) : !o.bow ? (lv === 3 && o.c === RED ? T.kdn : T.kno) : T.kdo);
      await m.collect({ key: `nhat-${lv}`, label: ['', 'Nhặt nếu là hộp', 'Nhặt nếu hộp có nơ', 'Nhặt nếu hộp vừa đỏ vừa có nơ'][lv], skill: 'rb.neu', at: 'home', items, ask: [T.lam, ...R], explain: o => [why(o), R[0]], brief: o => [why(o), R[R.length - 1]],
        found: async o => { const f = mk(box(o.c, true), P.x, 1.6, P.z, { s: 1.05, shadow: false }), h = { r: f, h: 1.3, set: (x, y, z) => f.g.position.set(x, y, z) }; f.move(w.r.x, 3.2 + w.held.length * 1.3, w.r.z, 480, 2).then(() => { w.held.push(h); G.sfx('pop'); }).catch(() => {}); } });
      rl.remove(); await m.nap(500); tail = true; await m.go('robot', { say: T.du, icon: '🤖' });
    }

    // ---------- bất ngờ: chú Bíp Bốp vuông vuông, Lon Ton tưởng là hộp
    hold(); tail = false; w.walk = false; { const l = w.held.splice(0); l.forEach((h, i) => { h.r.x = h.r.g.position.x; h.r.z = h.r.g.position.z; h.r.y0 = h.r.g.position.y; h.r.move(c.x + 9.4 + (i % 2) * 1.9, Math.floor(i / 2) * 1.4, lz - 2.6, 700, 2).catch(() => {}); }); w.pile = l; }
    m.clean(() => { npc.y = 0; npc.x = npc.home.x; npc.z = npc.home.z; npc.yaw = npc.home.yaw; }); view(-1, -3, 15, 2.8, .3); w.r.move(c.x - 7, 0, lz, 500, .5).catch(() => {}); m.walk(c.x + 3.4, c.z + 1.6).catch(() => {}); await m.npcTo(WHO, c.x - 1, lz, 9);
    w.yaw = PI / 2; w.think('hop'); await m.say(T.to, LON); await w.to(c.x - 2.6); w.think(null); let lift = 0; const carry = () => { if (!lift) return; const g = w.r.g.position; npc.x += (g.x - npc.x) * (lift > .99 ? 1 : .3); npc.z += (g.z - npc.z) * (lift > .99 ? 1 : .3); npc.y = lift * (2.62 * SZ - .4); npc.anim = 'cheer'; }; W.ticks.add(carry); m.clean(() => W.ticks.delete(carry));
    w.up = 1; G.sfx('win'); await m.tween(700, u => { lift = Math.max(.01, u); }); lift = 1; const cry = m.say(T.a, WHO); cry.catch(() => {}); for (const x of [6, -6, 0]) await w.to(c.x + x, lz, 11); await cry; w.yaw = 0;

    // ---------- 4. LUẬT MỚI để cứu chú
    {
      const O = { ok: ['ban', 'chao'], nhat: ['ban', 'nhat'], den: ['den', 'chao'], hop: ['hop', 'chao'] }, l = lv === 1 ? ['ok', 'nhat'] : lv === 2 ? ['ok', 'nhat', 'den'] : ['ok', 'nhat', 'hop'];
      await m.choose({ key: 'cuu-' + l.join('-'), label: 'Thêm luật: gặp bạn thì chào', skill: 'rb.neu', at: at(4.3), gap: 7.2, shot: { ...FRONT, x: c.x, z: c.z - .1, y: 2.6, dist: 21, pitch: .42 }, options: l.map(k => ({ ok: k === 'ok', k, r: O[k], y: .3, html: card(...O[k]) })), ask: lv === 3 ? [T.cuu, T.cuu3] : T.cuu,
        explain: o => [S.luat(...o.r), T['c_' + o.k]], brief: o => [T['c_' + o.k], T.c_ok], after: async () => { const say = m.say(S.luat('ban')); say.catch(() => {}); await m.tween(700, u => { lift = Math.max(.01, 1 - u); if (lift < .5) w.up = 0; }); lift = 0; npc.y = 0; npc.anim = 'idle'; w.up = 0; npc.z = lz + .1; await w.to(c.x - 2.6, lz, 7); w.yaw = PI / 2; w.wave = 1; G.sfx('star'); await say; await m.say(T.phu, WHO); w.wave = 0; } });
      m.npcTo(WHO, npc.home.x, npc.home.z, 7).catch(() => {}); w.pile.forEach((h, i) => h.r.move(c.x - 6.4, 0, c.z - 13.4, 900 + i * 150, 5).then(() => h.r.remove()).catch(() => {}));
    }

    // ---------- 5. SỬA LUẬT (mức 2, 3): Lon Ton xoay vui quá nên luật bị lộn
    if (lv > 1) {
      const ks = G.shuffle(lv === 2 ? ['den', 'hop', 'ban'] : ['den', 'hop', 'nuoc', 'ban']), AC = ['dung', 'nhat', 'nhay', 'chao'], bug = G.shuffle(ks).slice(0, lv - 1), first = ks.map(k => (bug.includes(k) ? AC[(AC.indexOf(DUNG[k]) + 2 + rnd(2)) % 4] : DUNG[k])), now = first.slice(), t = w.track(ks.map(k => ({ k })), lv === 2 ? 6 : 5), pads = [], b = { lit: i => pads.forEach((s, j) => { s.card.style.background = i === j ? '#ffe14d' : ''; }) };
      const draw = () => { pads.forEach((s, i) => { s.card.innerHTML = card(ks[i], now[i]); }); }, bad = () => ks.findIndex((k, i) => now[i] !== DUNG[k]), rule = o => { const i = ks.indexOf(o.k); return { a: now[i], i }; }; draw();
      await m.make({ key: `sua-${ks.join('-')}-${bug.join('-')}`, label: 'Tìm và sửa luật sai: ' + bug.map(k => 'gặp ' + GAP[k]).join(', '), skill: 'rb.loi', shot: { ...FRONT, x: 0, z: -1.2 }, okAt: [10.2, 5.2],
        build: api => { ks.forEach((k, i) => pads.push(api.pad((i - (ks.length - 1) / 2) * (lv === 2 ? 6.6 : 5.6), 1.4, card(k, now[i]), () => { now[i] = AC[(AC.indexOf(now[i]) + 1) % 4]; draw(); G.sfx('star'); }, { y: .5 }))); },
        check: () => bad() < 0 || { i: bad() }, reset: () => { ks.forEach((k, i) => { if (now[i] !== DUNG[k]) now[i] = first[i] === DUNG[k] ? DUNG[k] : first[i]; }); draw(); t.reset(); }, wrong: () => {},
        solve: async fast => { for (let i = 0; i < ks.length; i++) if (now[i] !== DUNG[ks[i]]) { if (!fast) await m.say(S.luat(ks[i])); now[i] = DUNG[ks[i]]; draw(); if (!fast) G.sfx('pop'); } },
        ask: async again => { if (!again) { const s = m.say(T.xoay); s.catch(() => {}); w.wave = 1; await m.tween(1500, u => { w.yaw = PI / 2 + u * PI * 6; }); w.wave = 0; await s; await t.run(rule, b); t.reset(); await m.say(lv === 2 ? T.lon1 : T.lon2); } await m.say(T.sua); },
        explain: async r => { await t.run(rule, b); await m.say([S.lon(ks[r.i], now[r.i]), S.luat(ks[r.i])]); }, after: async () => { await Promise.all([t.run(rule, b), m.say(T.suaOk)]); } });
      t.kill(); w.held = [];
    }

    // ---------- 6. LẶP LẠI LUẬT tới hết đường: Lon Ton nhặt mấy hộp?
    let tower;
    {
      const n = lv === 1 ? pick([3, 4]) : lv === 2 ? pick([4, 5]) : pick([3, 4]), col = () => pick([...BOXC, RED]); let l = range(n).map(() => ({ k: 'hop', c: lv === 3 ? RED : col(), bow: true }));
      if (lv === 1) l.push(...G.shuffle([{ k: 'den' }, { k: 'nuoc' }])); else while (l.length < 7) l.push(lv === 2 ? { k: 'hop', c: col(), bow: false } : l.length % 2 ? { k: 'hop', c: RED, bow: false } : { k: 'hop', c: pick(BOXC), bow: true });
      l = G.shuffle(l); const t = w.track(l), b = w.board('', 3.6, -9); b.show(card(ricon, 'nhat')); const good = t.list.filter(hit);
      await m.count({ key: `may-hop-${lv}-${n}`, label: `Theo luật, robot nhặt ${n} hộp`, skill: 'rb.lap', at: at(3.3), n, item: { icon: '🔋', build: pin }, ask: [lv === 1 ? T.r1 : R[0], T.may, T.pin], explain: g => [S.lay(g), T.nhin],
        brief: async g => { let on = true; const s = m.say([S.lay(g), T.nhay, S.nhat(n)]); s.catch(() => {}); while (on) { await Promise.all(good.map(o => o.r.move(o.x, 0, o.z, 480, 1.3))); s.then(() => { on = false; }, () => { on = false; }); await m.nap(60); } await s; },
        after: async () => { await Promise.all([t.run(o => ({ a: o.k !== 'hop' ? DUNG[o.k] : hit(o) ? 'nhat' : 'qua', i: hit(o) ? 0 : -1 }), b), m.say(S.vi(n))]); } });
      b.remove(); tower = w.held.slice(); t.list.filter(o => !tower.includes(o)).forEach(o => o.r.remove());
    }

    // ---------- kết: chồng hộp đổ, bốn phần ráp thành chó robot, hai bạn ôm nhau
    hold(); const mx = c.x, mz = c.z - 1.6; view(6, -4, 17, 4, .22); w.shake = 1; await m.tween(1100, u => { w.shake = 1 + u * 5; w.tip = Math.sin(u * 22) * .1; }); w.tip = 0; w.shake = 0; G.sfx('wrong');
    w.held = []; await Promise.all(tower.map((o, i) => { const g = o.r.g.position, a = PI * (.12 + .76 * i / Math.max(1, tower.length - 1)); o.r.x = g.x; o.r.y0 = g.y; o.r.z = g.z; return o.r.move(mx - Math.cos(a) * 5, 0, mz - Math.sin(a) * 2.6 + .6, 800 + i * 90, 2); })); free();
    await m.go({ x: mx, z: mz + 3.4 }, { say: T.do2, icon: '🎁', r: 2.4 }); hold(); view(0, -1.4, 13.5, 1.7, .32); m.walk(mx + 3.6, mz + 3).catch(() => {});
    const parts = await Promise.all(Object.keys(DOG).map(async (k, i) => { const o = tower[i % tower.length], q = mk(DOG[k], o.r.x, .3, o.r.z, { s: 1.3, shadow: false }); await m.nap(180 * i); G.sfx('pop'); if (o.r.g.visible) G.burst(innerWidth * (.3 + .13 * i), innerHeight * .5); o.r.g.visible = false; await q.move(mx, 1.6, mz, 900, 2.6); return q; })); tower.forEach(o => { o.r.g.visible = false; });
    parts.forEach(q => q.remove()); const d = mk(dog, mx, 1.6, mz, { s: 1.3, ry: .35 }); G.sfx('win'); await d.move(mx, 0, mz, 420); const jump = (async () => { for (let i = 0; i < 3; i++) await d.move(mx, 0, mz, 520, 1.1); })(); jump.catch(() => {}); await m.say(T.gau, 'cho'); await jump;
    w.r.x = w.r.g.position.x; w.r.z = w.r.g.position.z; view(-1, -1.4, 13.5, 1.7, .32); await w.to(mx - 4.6, mz + .1, 9); w.up = 1; await m.tween(350, u => { d.g.rotation.y = .35 - u * 1.35; w.yaw = PI / 2 - u * 1.05; }); G.burst(innerWidth / 2, innerHeight * .4);
    const hug = m.say(T.om, LON); hug.catch(() => {}); await w.r.move(mx - 2.75, 0, mz + .1, 350, .4); m.play('cheer', 1600).catch(() => {}); await m.tween(1500, u => { w.tip = Math.sin(u * 19) * .1; d.g.rotation.z = Math.sin(u * 19) * .1; }); w.tip = 0; await hug;
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], ks = Object.keys(GAP), as = Object.keys(LAM);
    for (const k of ks) { o.push(S.luat(k), S.gap(k)); for (const a of as) if (k !== 'xanh' && a !== 'di' && a !== DUNG[k]) o.push(S.lon(k, a)); } for (const a of as) o.push(S.lam(a)); o.push(S.luat('ban', 'nhat'), S.luat('den', 'chao'), S.luat('hop', 'chao'));
    for (const x in LA) o.push(S.khong(x)); for (let n = 1; n < 15; n++) o.push(S.lay(n)); for (const n of [3, 4, 5]) o.push(S.nhat(n), S.vi(n)); return [...new Set(o)];
  };

  if (!G.learn.SKILLS['rb.lap']) Object.assign(G.learn.SKILLS, { 'rb.lap': 'Lệnh lặp lại' });
  C.mission({ id: 'robotlap', kid: 'bum', area: 'rb', skill: 'rb.lap', title: 'Lon Ton học luật', icon: '🚦', giver: WHO, levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, chú vừa làm xong một bạn robot vỏ lon!`, 'Con dạy bạn ấy luật nếu thì, giúp chú nhé?'], end: 'Lon Ton hiểu luật rồi, lại có bạn nữa. Cám ơn kỹ sư nhí!', steps, lines });
})();


// Nhiệm vụ "Thợ gắn số nhà": gió thổi bay biển số nhà; con gắn lại theo thứ tự, tìm số liền trước, liền sau, đuổi cô gà đeo biển số ở mông,
// rồi gặp Mây Bông: bạn mây thổi gió vì nhà bạn ấy chưa có số để nhận thư
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', BLUE = '#1f66c4', RED = '#ee4350', GOLD = '#ffcf45', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle([...l]).slice(0, n);

  // ---------- câu nói
  const S = {
    dau: n => `Nhà đầu tiên là số ${N[n]}.`, nha: n => `Nhà số ${N[n]}.`, chon: n => `Con chọn số ${N[n]}.`, vua: n => `Nhà vừa rồi là số ${N[n]}.`,
    sau: n => `Liền sau số ${N[n - 1]} là số ${N[n]}.`, truoc: n => `Liền trước số ${N[n + 1]} là số ${N[n]}.`,
    csau: n => `Số chẵn liền sau ${N[n - 2]} là ${N[n]}.`, ctruoc: n => `Số chẵn liền trước ${N[n + 2]} là ${N[n]}.`, le: n => `Số ${N[n]} là số lẻ, phố này toàn số chẵn.`, dayLe: n => `Số ${N[n]} là số lẻ.`,
    day: n => `Đây là biển số ${N[n]}.`, cho: n => `Chỗ này là của số ${N[n]}.`, bsau: n => `Biển này là số chẵn liền sau ${N[n]}.`, btruoc: n => `Biển này là số chẵn liền trước ${N[n]}.`,
    thieu: (a, b) => `Phố mình thiếu số ở giữa ${N[a]} và ${N[b]}.`, thieuC: (a, b) => `Phố mình thiếu số chẵn ở giữa ${N[a]} và ${N[b]}.`, ga: n => `Cô gà này đeo số ${N[n]}.`, dem: a => `Mình đếm nhé: ${N[a]}, ${N[a + 1]}, ${N[a + 2]}.`,
    vi: (a, k) => `Con biết vì ${N[a]} thêm ${N[k]} là ${N[a + k]}.`,
    giua: (a, b) => `Con nhặt các số ở giữa ${N[a]} và ${N[b]} nhé.`, lonC: (a, b) => `Con nhặt các số chẵn lớn hơn ${N[a]}, bé hơn ${N[b]} nhé.`, lon: (a, b) => `Con nhặt các số lớn hơn ${N[a]}, bé hơn ${N[b]} nhé.`, kLon: (x, a) => `Số ${N[x]} không lớn hơn số ${N[a]}.`, kBe: (x, b) => `Số ${N[x]} không bé hơn số ${N[b]}.`,
    tTruoc: n => `Thư này gửi nhà liền trước số ${N[n]}.`, tSau: n => `Thư này gửi nhà liền sau số ${N[n]}.`, tGiua: (a, b) => `Thư này gửi nhà lớn hơn số ${N[a]}, bé hơn số ${N[b]}.`, tKhong: n => `Thư không gửi tới nhà số ${N[n]}.`, con: n => `Vậy chỉ còn số ${N[n]} thôi.`,
    cuoi: n => `Nhà cuối phố là số ${N[n]}, nhà Mây ở liền sau.`, may: n => `Máy đang để số ${N[n]}.`, coThu: n => `Có thư cho nhà số ${N[n]} đây!`,
  };
  const T = {
    gan: 'Con gắn các số tiếp theo nhé.', chan: 'Phố này toàn số chẵn. Con gắn tiếp nhé.', xep: 'Số nào về đúng nhà nấy rồi!', tiep: 'Con tìm số đứng liền sau nhé.', tiepC: 'Con tìm số chẵn liền sau nhé.',
    lai: 'Ôi, gió lại thổi nữa! Con mang từng biển về đúng nhà nhé.', kin: 'Biển này bị úp mặt. Con nghe gợi ý nhé.', xong2: 'Gắn chắc rồi, gió hết thổi bay!',
    dinh: 'Ha ha! Biển số dính vào mông cô gà rồi!', duoi: 'Cô gà chạy mất rồi, con đuổi theo nhé!', nao: 'Cô gà nào đang đeo số đó?', trung: 'Cục ta cục tác! Ôi, tôi đẻ ra số không!', ben: 'Phố bên kia cũng bị gió thổi mất số.', du: 'Đủ biển cho phố bên kia rồi!', ve: 'Mình mang biển số về phố nhé.',
    thu: 'Con mang thư tới đúng nhà nhé.', camOn: 'Có thư rồi! Tớ cám ơn cậu nhé!',
    ai: 'Lại có gió! Con tới xem ai đang thổi nhé.', m1: 'Tớ là Mây Bông. Tớ thổi mạnh quá, tớ xin lỗi!', m2: 'Nhà tớ chưa có số, nên chẳng ai gửi thư cho tớ.', may: 'Con chạy tới máy in biển số nhé.', in1: 'Con in số nhà cho Mây nhé.', in2: 'Nhà Mây ở liền sau nhà cuối phố. Con in số nhé.', in3: 'Nhà Mây ở cuối phố số chẵn này. Con in số nhé.',
    vui: 'Lá thư đầu tiên của tớ! Tớ vui quá!', keo: 'Ơ kìa, Mây vui quá nên mưa ra kẹo!',
  };
  const story = h => [`${h} ơi, gió thổi bay hết số nhà rồi!`, 'Bác không biết giao thư cho ai. Con làm thợ gắn số nhé?'], end = 'Nhà nào cũng có số rồi. Cám ơn thợ gắn số của bác!';

  // ---------- biển số: sắt tráng men xanh, chữ trắng
  const card = (n, dots, px = 128) => { const h = dots ? 122 : 92; return `<svg viewBox="0 0 130 ${h}" style="width:${px}px;height:${Math.round(px * h / 130)}px;display:block"><rect x="3" y="3" width="124" height="86" rx="13" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><rect x="11" y="11" width="108" height="70" rx="8" fill="none" stroke="#fff" stroke-width="4"/><circle cx="20" cy="46" r="4" fill="#ffd23f"/><circle cx="110" cy="46" r="4" fill="#ffd23f"/><text x="65" y="69" text-anchor="middle" font-size="64" font-weight="900" fill="#fff">${n}</text>${dots ? range(0, n - 1).map(i => `<circle cx="${65 + (i - (n - 1) / 2) * 13}" cy="107" r="5.6" fill="#ff7a6b" stroke="${INK}" stroke-width="2"/>`).join('') : ''}</svg>`; };
  const LETTER = `<svg viewBox="0 0 130 92" style="width:128px;height:91px;display:block"><rect x="3" y="3" width="124" height="86" rx="9" fill="#fff6e6" stroke="${INK}" stroke-width="5"/><path d="M5 7L65 54L125 7" fill="#f3cf9b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M65 70C46 57 50 44 60 46Q64 47 65 51Q66 47 70 46C80 44 84 57 65 70Z" fill="${RED}" stroke="${INK}" stroke-width="3"/></svg>`;
  const plate = n => p => { p.soft(0, 0, 0, 2.1, 1.45, .16, '#ffffff', { b: .07 }); p.box(0, .1, .05, 1.92, 1.25, .08, BLUE, { flat: 1 }); p.sign(0, .16, .12, String(n), { w: 1.66, h: 1.13, bg: BLUE, fg: '#ffffff', board: false }); for (const s of [-1, 1]) p.ball(s * .88, .72, .1, .07, GOLD, { seg: 6 }); };
  const blank = p => { p.box(0, 0, 0, 2.1, 1.45, .06, '#fffaf0', { flat: 1 }); p.box(0, .08, .02, 1.94, 1.29, .05, '#d9cdb8', { flat: 1 }); p.sign(0, .16, .07, '?', { w: 1.66, h: 1.13, bg: '#d9cdb8', fg: '#8a7a66', board: false }); };

  // ---------- nhà, thú, đồ vật
  const WALL = [['#ffd9a0', '#ee5f4d', '#3aa3dc'], ['#bfe8ff', '#4a7fd0', '#ff8f4a'], ['#ffd0dc', '#d8558a', '#5dbb63'], ['#d9f2b8', '#4fa648', '#c9603f'], ['#e3d4ff', '#8a63d6', '#ffb52e']], WHO = ['cat', 'bear', 'rabbit', 'pig', 'frog'];
  const house = i => p => {
    const [w, r, d] = WALL[i]; p.box(0, 0, 0, 3.6, .22, 2.3, '#cfc6b8'); p.box(0, .2, 0, 3.3, 3.75, 2, w); p.roof(0, 3.9, 0, 4, 1.55, 2.6, r); p.roof(0, 3.92, 1.28, 3.3, 1.15, .1, '#fffaf0'); p.ball(0, 4.35, 1.34, .26, r, { seg: 9, sz: .4 });
    p.box(0, .2, 1, 1.16, 1.95, .1, '#fffaf0'); p.box(0, .2, 1.05, .94, 1.82, .1, d); p.ball(.3, 1.05, 1.17, .08, GOLD, { seg: 6 }); p.box(0, 0, 1.35, 1.5, .16, .6, '#e6ddcc');
    for (const s of [-1, 1]) { p.box(s * 1.12, 1.05, 1, .74, .92, .1, '#ffffff'); p.box(s * 1.12, 1.13, 1.04, .56, .74, .1, '#8fd9ff', { top: '#e2f7ff' }); p.box(s * 1.12, .82, 1.15, .84, .22, .3, '#b9774a'); for (const k of [-1, 0, 1]) p.ball(s * 1.12 + k * .25, 1.08, 1.18, .14, ['#ff7aa2', '#ffd23f', '#ffffff'][k + 1], { seg: 6 }); }
  };
  const mat = c => p => { p.cyl(0, 0, 0, 1.75, .16, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.6, .2, c, { seg: 24, flat: 1 }); p.cyl(0, .04, 0, 1.05, .2, '#fffaf0', { seg: 24, flat: 1 }); p.cyl(0, .06, 0, .85, .2, c, { seg: 24, flat: 1 }); };
  const wind = p => { for (const [x, y, r, k] of [[0, 0, 1.5, .13], [1.3, 1.7, 1.1, .11], [-1.4, 2.7, .85, .1], [-2.6, .9, .7, .09]]) { p.raw(new p.T.TorusGeometry(r, k, 5, 22, PI * 1.55).rotateZ(-PI * .5), x, y, 0, 1, 1, 1, '#ffffff', { flat: 1 }); p.cyl(x - 3, y - r, 0, k, 3, '#ffffff', { rz: -PI / 2, seg: 5, flat: 1 }); } [['#8fd06a', -3.6, 2.6], ['#ffb347', 2.4, .2], ['#8fd06a', .5, 3.4], ['#ff8f6b', -1, 1.4], ['#ffd23f', 2.9, 2.6]].forEach(([c, x, y], i) => p.ball(x, y, .3, .3, c, { seg: 7, sy: .4, sz: .7, rz: i })); };
  // cô gà: ngoái đầu lại, biển số dính ở mông, mặt biển quay về phía +z
  const hen = (n, c = '#ffffff') => p => {
    p.ball(0, 1.15, -.35, 1.02, c, { seg: 14, sy: .95, sz: 1.1 }); for (const s of [-1, 1]) { p.ball(s * .98, 1.2, -.35, .55, c === '#ffffff' ? '#ffe3c2' : '#ffd9a0', { seg: 9, sx: .4, sz: 1.1, sy: .8 }); p.cyl(s * .38, 0, -.3, .09, .4, '#ff9f43', { seg: 6 }); p.box(s * .38, 0, -.15, .36, .08, .5, '#ff9f43'); }
    p.cyl(0, 1.75, -.85, .5, .75, c, { r2: .38, seg: 10 }); p.ball(0, 2.75, -.85, .56, c, { seg: 12 }); for (let i = 0; i < 3; i++) p.ball(0, 3.3 - Math.abs(i - 1) * .1, -1.12 + i * .27, .2, RED, { seg: 7 });
    p.cone(0, 2.68, -.42, .17, .42, '#ff9f43', { seg: 7, rx: PI / 2 }); p.ball(0, 2.42, -.36, .13, RED, { seg: 6, sy: 1.4 }); for (const s of [-1, 1]) { p.ball(s * .24, 2.85, -.42, .14, '#ffffff', { seg: 8 }); p.ball(s * .24, 2.86, -.31, .075, INK, { seg: 6 }); p.ball(s * .42, 2.62, -.48, .1, '#ff9fb2', { seg: 6 }); }
    for (const s of [-1, 0, 1]) p.ball(s * .5, 2.02 - Math.abs(s) * .12, .3, .36, ['#ffb347', '#ff8f6b', '#ffd23f'][s + 1], { seg: 7, sy: 1.5, rz: -s * .5 }); if (n != null) p.at(0, .42, .82, 0, plate(n), .92);
  };
  const nest = p => { p.cyl(0, 0, 0, 1.25, 1.1, '#c98a4b', { r2: 1.5, seg: 16 }); for (const [y, k, c] of [[.3, 1.36, '#a8693c'], [.7, 1.46, '#dca25c'], [1.08, 1.5, '#a8693c']]) p.ring(0, y, 0, k, .12, c, { rx: PI / 2, seg: 18 }); for (let i = 0; i < 9; i++) p.box(Math.cos(i * .7) * 1.45, 1, Math.sin(i * .7) * 1.45, .09, .5, .09, '#ffd97a', { rz: Math.sin(i * 5) * .9, rx: Math.cos(i * 3) * .7 }); };
  const egg = p => { p.ball(0, .95, 0, .72, '#fff6e6', { seg: 14, sy: 1.3 }); p.sign(0, .42, .74, '0', { w: .8, h: 1, bg: '#fff6e6', fg: RED, board: false }); };
  const envelope = p => { p.box(0, 0, 0, 1.9, 1.3, .14, '#fff6e6', { flat: 1 }); p.raw(new p.T.CircleGeometry(.95, 3).rotateZ(-PI / 2), 0, .98, .09, 1, .62, 1, '#f3cf9b', { flat: 1 }); p.ball(0, .72, .1, .19, RED, { seg: 8, sz: .5 }); };
  const cloud = p => { p.part(0, 0, 0, q => {
    for (const [x, y, r] of [[0, 1.3, 1.25], [-1.25, 1, .9], [1.25, 1, .9], [-.65, 1.95, .85], [.7, 2, .9], [-2, .75, .55], [2, .75, .55]]) q.ball(x, y, 0, r, '#f4faff', { seg: 14, sz: .75, top: '#ffffff' });
    for (const s of [-1, 1]) { q.ball(s * .48, 1.5, .92, .19, INK, { seg: 9, sy: 1.25 }); q.ball(s * .43, 1.6, 1.08, .07, '#ffffff', { seg: 6 }); q.ball(s * .95, 1.18, .82, .22, '#ff9fb2', { seg: 8, sz: .4 }); } q.ball(0, 1.08, .96, .19, '#ff6f8f', { seg: 9 }); q.ball(0, 1.08, 1.07, .12, '#8f2436', { seg: 8 });
  }, (g, t) => { g.position.y = Math.sin(t * 2) * .18; g.scale.y = 1 + Math.sin(t * 4) * .03; }); };
  const cloudHouse = p => { for (const [x, z, r] of [[-1.3, .5, .6], [0, .9, .65], [1.3, .5, .6], [-1.5, -.5, .6], [1.5, -.5, .6]]) p.ball(x, .35, z, r, '#ffffff', { seg: 9, sy: .7 }); p.box(0, .3, 0, 3, 3.65, 1.8, '#dff3ff'); for (const [x, y, r] of [[-1.15, 4.1, .8], [0, 4.6, 1.05], [1.15, 4.1, .8]]) p.ball(x, y, 0, r, '#ffffff', { seg: 12, sz: 1.15 }); p.box(0, .3, .9, 1.16, 1.85, .1, '#ffffff'); p.box(0, .3, .95, .94, 1.72, .1, '#ffb3d1'); p.ball(.3, 1.1, 1.07, .08, GOLD, { seg: 6 }); for (const s of [-1, 1]) { p.cyl(s * 1.05, 1.4, .88, .34, .1, '#ffffff', { rx: PI / 2, seg: 14 }); p.cyl(s * 1.05, 1.4, .93, .25, .1, '#8fd9ff', { rx: PI / 2, seg: 14 }); } };
  const machine = p => {
    for (const x of [-1.5, 1.5]) for (const z of [-.6, .6]) p.cyl(x, 0, z, .2, .4, INK, { seg: 8 }); p.soft(0, .3, 0, 4.2, 1.7, 1.9, RED, { b: .22 }); p.soft(0, 1.85, 0, 3.5, 2.55, 1.5, GOLD, { b: .22 }); p.box(0, 2.05, .72, 2.9, 2.1, .1, INK); p.box(0, .75, .93, 2.5, .3, .1, INK); p.box(0, .5, 1.2, 2.6, .12, .9, '#cfd6e2', { rx: .15 });
    for (const s of [-1, 1]) { p.ball(s * 1.75, 1.45, .9, .17, s < 0 ? '#7ed957' : '#6cc4f5', { seg: 8 }); p.cyl(s * 1.1, 4.3, -.2, .22, .8, '#9aa6b8', { r2: .32, seg: 10 }); }
    for (const s of [-1, 1]) p.part(s * 2.05, 3, .3, q => { q.cyl(0, 0, -.15, .55, .3, '#6cc4f5', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 6; i++) q.box(Math.cos(i * PI / 3) * .6, Math.sin(i * PI / 3) * .6 - .12, 0, .24, .24, .28, '#6cc4f5'); q.ball(0, 0, .18, .17, '#ffffff', { seg: 7 }); }, (g, t) => { g.rotation.z = t * s * 1.6; });
  };
  const CD = ['#ff5d86', '#6cc4f5', '#ffd23f', '#7ed957', '#b48cff', '#ff9f43'], candy = c => p => { p.ball(0, .42, 0, .42, c, { seg: 9 }); p.ring(0, .42, 0, .4, .07, '#ffffff', { seg: 12, ry: .5 }); for (const s of [-1, 1]) p.cone(s * .8, .42, 0, .3, .45, c, { seg: 7, rz: s * PI / 2 }); };
  const rainbow = p => ['#ff6b6b', '#ff9f43', '#ffd23f', '#7ed957', '#6cb8ff', '#b48cff'].forEach((c, i) => p.raw(new p.T.TorusGeometry(12.6 - i * .55, .3, 6, 40, PI), 0, 0, 0, 1, 1, 1, c, { flat: 1 }));

  async function steps(m, lv) {
    const B = C.blocks.post, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, k2 = lv === 3 ? 2 : 1;
    const s0 = L1 ? pick([2, 3, 4, 5]) : lv === 2 ? pick(range(9, 15)) : pick([4, 6, 8, 10]), num = i => s0 + i * k2, after = n => (lv === 3 ? S.csau(n) : S.sau(n)), before = n => (lv === 3 ? S.ctruoc(n) : S.truoc(n));
    const hx = i => bx - 10 + i * 4, hz = bz - 1.2, py = 2.35, pz = hz + 1.13, mz = bz + 1.7, wide = { x: bx, z: bz + 3.2, y: 2.6, yaw: 0, dist: 21.5, pitch: .46 };
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, go2 = () => { m.shot(wide); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); }, bg = p => { p.catch(() => {}); return p; };

    // ---- dãy phố: năm nhà, mỗi nhà một bạn thú, và một khoảng đất trống ở cuối
    const H = range(0, 4).map(i => { const h = { i, g: m.prop(house(i), hx(i), 0, hz, { sr: 1.8 }), no: m.prop(blank, hx(i), py, pz - .04, { shadow: false }), pl: null }; h.pal = m.prop(() => {}, hx(i), 3.4, hz, { shadow: false }); h.pal.g.add(C.villager({ kind: WHO[i] }).J.head); h.pal.g.children.forEach(c => c.position.set(0, 0, 0)); h.pal.g.visible = false; return h; });
    const lot = m.prop(p => { p.slab(0, 0, 3.4, 2.4, '#8fd06a', .1); p.fence(-1.6, 1.1, 1.6, 1.1); p.flowers(0, -.1, 7, 2.6, 1.2); }, hx(5), 0, hz, { shadow: false });
    const fix = i => { const h = H[i]; if (h.pl) h.pl.remove(); h.pl = m.prop(plate(num(i)), hx(i), py, pz, { shadow: false }); };
    const peek = (i, up = true) => { const h = H[i]; h.pal.g.visible = true; return bg(h.pal.move(hx(i), up ? 4.85 : 3.4, hz, 450, up ? .6 : 0)); };
    const attach = async i => { const h = H[i], t = m.prop(plate(num(i)), P.x, 2.6, P.z, { shadow: false }); await t.move(hx(i), py, pz, 650, 1.8); if (h.pl) h.pl.remove(); h.pl = t; G.sfx('star'); peek(i); bg(m.tween(420, u => h.g.g.scale.set(1 + Math.sin(u * PI) * .05, 1 + Math.sin(u * PI) * .1, 1))); };
    const shake = i => bg(m.tween(700, u => { H[i].g.g.rotation.z = Math.sin(u * PI * 6) * .06 * (1 - u); }));     // nhà lắc đầu
    const gust = async ids => {
      hold(); m.shot(wide); await m.nap(500); G.sfx('pop'); const w = m.prop(wind, bx - 20, 1.2, bz + 2, { shadow: false, s: 1.15 }), pl = ids.map(i => H[i].pl);
      await m.tween(2300, u => { const x = bx - 20 + 42 * u; w.g.position.x = x; w.g.position.y = 1.3 + Math.sin(u * 14) * .5; H.forEach(h => { h.g.g.rotation.z = -.07 * Math.exp(-((x - hx(h.i)) ** 2) / 14); }); pl.forEach((q, j) => { const d = (x - hx(ids[j])) / 11; if (d > 0) { q.g.position.set(hx(ids[j]) + d * 9, py + d * 9 + Math.sin(d * 9), pz + d * 3); q.g.rotation.set(d * 5, d * 3, d * 7); } }); });
      ids.forEach((i, j) => { pl[j].remove(); H[i].pl = null; peek(i, false).then(() => { H[i].pal.g.visible = false; }, () => {}); }); w.remove();
    };
    range(0, 4).forEach(fix); await gust([1, 2, 3, 4]);

    // 1. GẮN THEO THỨ TỰ (mức 3: phố toàn số chẵn, có một biển số lẻ lạc vào)
    const it = range(1, 4).map(i => ({ n: num(i), pos: i - 1, dom: G.el('div', 'CT-c', card(num(i), L1)) })); if (lv === 3) { const o = num(pick([1, 2, 3])) + 1; it.push({ n: o, dom: G.el('div', 'CT-c', card(o)) }); }
    await m.order({ key: `day-${s0}-${k2}`, label: `Gắn dãy số ${range(0, 4).map(num).join(', ')}`, items: it.map(o => ({ ...o, y: 1.2 })), gap: 4.4, at: { x: bx, z: bz + 9.6 }, shot: { ...wide, z: bz + 5.6, dist: 23.5, pitch: .5 }, ask: [S.dau(s0), lv === 3 ? T.chan : T.gan],
      explain: (o, p) => { shake(p + 1); return [S.chon(o.n), ...(o.pos == null ? [S.le(o.n)] : [S.vua(num(p)), lv === 3 ? T.tiepC : T.tiep])]; }, brief: (o, p) => { shake(p + 1); return [o.pos == null ? S.le(o.n) : S.chon(o.n), after(num(p + 1))]; },
      placed: async (o, p) => { o.dom.style.visibility = 'hidden'; await Promise.all([attach(p + 1), m.say(S.nha(o.n))]); }, after: T.xep });

    // 2. LIỀN TRƯỚC, LIỀN SAU: gió thổi rơi ba biển, mang từng biển về đúng nhà
    {
      // nhà nào mất số cũng còn ít nhất một nhà sát bên có số để bé dựa vào
      const out = L1 ? [0, 2, 4] : pick([[1, 2, 4], [0, 2, 3], [0, 2, 4]]); await gust(out); hold(); await m.walk(bx, bz + 9); m.shot(wide); C.noCar = true; let hd = {};
      const hint = i => { const n = num(i); if (hd[i]) return hd[i]; const back = i > 0 && (i === 4 || !out.includes(i - 1) || out.includes(i + 1)); return (hd[i] = lv === 3 ? { say: back ? S.bsau(n - 2) : S.btruoc(n + 2), full: back ? after(n) : before(n) } : { full: back ? after(n) : before(n) }); };
      await m.sort({ key: `lien-${out.map(num).join('-')}`, label: `Số liền trước, liền sau: ${out.map(num).join(', ')}`, bins: out.map(i => ({ id: 'h' + i, i, at: { x: hx(i), z: mz }, pad: false, build: mat(WALL[i][1]), y: 5 })), items: out.map(i => ({ i, n: num(i), bin: 'h' + i, html: card(lv === 3 ? '?' : num(i), L1) })),
        ask: again => (again && lv < 3 ? null : m.say(lv === 3 ? (again ? T.kin : [T.lai, T.kin]) : T.lai)), show: o => m.say(L1 ? hint(o.i).full : lv === 2 ? S.day(o.n) : hint(o.i).say),
        explain: (o, b) => { shake(b.i); return [S.cho(num(b.i)), hint(o.i).full]; }, placed: async o => { await Promise.all([attach(o.i), lv === 3 ? m.say(S.day(o.n)) : null]); }, after: T.xong2 });
    }

    // ---- bất ngờ: biển số dính vào mông cô gà, cô gà chạy sang Nhà Hát
    const q = pick([1, 2, 3]), qn = num(q), D = C.blocks.music, dx = D.x, dz = D.z;
    {
      hold(); m.shot({ x: hx(q) + 1.4, z: bz + 1.4, y: 2, yaw: 0, dist: 13, pitch: .3 }); const x0 = hx(q), h0 = bz + 2.6, hn = m.prop(hen(null), x0 + 9, 0, h0, { ry: -PI / 2, s: 1.05 }); G.sfx('pop');
      await hn.move(x0 + 2.4, 0, h0, 1000, .5); hn.g.rotation.y = 0; await m.nap(200); const pl = H[q].pl; H[q].pl = null; peek(q, false).then(() => { H[q].pal.g.visible = false; }, () => {});
      await m.tween(650, u => { pl.g.position.set(x0 + 2.4 * u, py + .14 + Math.sin(u * PI) * 1.4 - (py - .4) * u, pz + (h0 + .95 - pz) * u); pl.g.rotation.z = u * 2 * PI; }); hn.g.add(pl.g); pl.g.position.set(0, .42, .82); pl.g.rotation.set(0, 0, 0); pl.g.scale.setScalar(.92); G.sfx('star');
      const jump = bg(m.tween(1500, u => { hn.g.position.y = .14 + Math.abs(Math.sin(u * PI * 4)) * .8; hn.g.rotation.y = Math.sin(u * PI * 6) * .5; })); await m.say(T.dinh); await jump; free();
      // cô gà luôn chạy trước bé một quãng, tới sân Nhà Hát thì dừng
      const way = [[hn.x, hn.z], [bx + 9, bz + 13.4], [bx + 24, bz + 13.4], [dx - 9, dz + 13], [dx, dz + 8]], seg = way.slice(1).map((a, i) => Math.hypot(a[0] - way[i][0], a[1] - way[i][1])), len = seg.reduce((a, b) => a + b, 0), tgt = { x: hn.x, z: hn.z }; let s = C.auto && C.auto !== 'walk' ? len : 0, last = C.now;
      const run = t => { const dt = Math.min(.05, t - last); last = t; const go = s < len && Math.hypot(P.x - tgt.x, P.z - tgt.z) < 7.5; if (go) s = Math.min(len, s + 9.5 * dt); let u = s, i = 0; while (i < seg.length - 1 && u > seg[i]) u -= seg[i++]; const a = way[i], b = way[i + 1], k = Math.min(1, u / seg[i]); tgt.x = a[0] + (b[0] - a[0]) * k; tgt.z = a[1] + (b[1] - a[1]) * k; hn.g.position.set(tgt.x, .14 + (go ? Math.abs(Math.sin(t * 13)) * .35 : 0), tgt.z); hn.g.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + PI + (go ? Math.sin(t * 13) * .15 : Math.sin(t * 3) * .2); };
      C.W.ticks.add(run); m.clean(() => C.W.ticks.delete(run)); await m.go(tgt, { say: T.duoi, icon: '🐔', r: 3 }); C.W.ticks.delete(run); hn.remove(); pl.remove();
    }

    // 3. SỐ CÒN THIẾU: ba cô gà, mỗi cô đeo một biển số
    {
      const a = num(q - 1), b = num(q + 1), ns = L1 ? [qn, qn - 2, qn + 2] : [qn, qn - 1, qn + 1], c = G.shuffle(['#ffffff', '#ffcf8f', '#d9b08c']);
      await m.choose({ key: `giua-${a}-${b}`, label: `Số ở giữa ${a} và ${b}`, at: 'music', gap: 6.2, shot: { y: 2.4, dist: 17, pitch: .36 }, options: ns.map((n, i) => ({ ok: n === qn, n, build: p => { p.at(0, 0, -2.1, 0, nest); p.at(0, 1.1, -2.1, 0, hen(n, c[i]), 1.25); } })), ask: [lv === 3 ? S.thieuC(a, b) : S.thieu(a, b), T.nao],
        explain: o => [S.ga(o.n), ...(lv === 3 ? [S.dayLe(o.n), S.csau(qn)] : [S.dem(a)])], brief: () => [lv === 3 ? S.csau(qn) : S.dem(a)],
        after: async () => { await m.say(S.vi(a, k2)); const e = m.prop(egg, P.x + 1.7, 1.6, P.z - .9, { s: 1.15 }); G.sfx('pop'); bg(e.move(P.x + 2, 0, P.z + 1.2, 600, 1.6)); await m.say(T.trung, 'ga'); e.remove(); } });
    }

    // 4. NHẶT BIỂN CỦA PHỐ BÊN KIA: các số ở giữa hai số
    {
      let lo, hi, ok, no; if (L1) { lo = pick([2, 3, 4, 5]); hi = lo + 4; ok = range(lo + 1, hi - 1); no = [lo - 1, hi + 1, hi + 2]; } else if (lv === 2) { lo = pick([10, 11, 12, 13, 14]); hi = lo + 5; ok = range(lo + 1, hi - 1); no = [lo, hi, pick([lo - 2, hi + 1])]; } else { lo = pick([8, 10, 12]); hi = lo + 8; ok = [lo + 2, lo + 4, lo + 6]; no = [lo + 1, lo + 5, pick([lo, hi])]; }
      const why = x => (x <= lo ? S.kLon(x, lo) : x >= hi ? S.kBe(x, hi) : S.dayLe(x)), rack = m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 4.6, 0, 0, .16, 3.4, '#b9774a', { seg: 7 }); p.box(0, 3.1, 0, 9.6, .22, .22, '#b9774a'); p.box(0, 1.35, -.12, 9.2, 1.85, .1, '#fffaf0'); }, dx, 0, dz - .6), up = [];
      // hai hàng so le để thẻ số không che nhau
      const sp = [[-7.8, 4], [-2.6, 4], [2.6, 4], [7.8, 4], [-5.2, 9], [5.2, 9], [0, 9]].slice(0, ok.length + no.length).map(([x, z]) => ({ x: dx + x + (Math.random() - .5) * .8, z: dz + z + (Math.random() - .5) * .8 }));
      await m.collect({ spots: sp.every(p => C.free(p.x, p.z, 1)) ? sp : undefined, key: `giua-${lo}-${hi}${lv === 3 ? '-chan' : ''}`, label: `Các số ${lv === 3 ? 'chẵn ' : ''}ở giữa ${lo} và ${hi}`, at: 'music', items: [...ok.map(n => ({ ok: true, n, html: card(n, L1, 104) })), ...no.map(n => ({ ok: false, n, html: card(n, L1, 104) }))], ask: [T.ben, lv === 3 ? S.lonC(lo, hi) : L1 ? S.giua(lo, hi) : S.lon(lo, hi)], explain: o => [why(o.n), lv === 3 ? S.lonC(lo, hi) : L1 ? S.giua(lo, hi) : S.lon(lo, hi)],
        found: async o => { const t = m.prop(plate(o.n), P.x, 2.4, P.z, { shadow: false }); up.push(t); await t.move(dx + (ok.indexOf(o.n) - (ok.length - 1) / 2) * 2.35, 1.6, dz - .45, 450, 1.5); }, after: T.du });
      m.carry({ html: card(qn, L1) }); await m.go({ x: hx(q), z: bz + 4.4 }, { say: T.ve, icon: '🏠', r: 2.6 }); m.carry(null); [rack, ...up].forEach(r => r.remove()); hold(); m.shot(wide); await attach(q); await m.nap(500);
    }

    // 5. GIAO THƯ (mức 2, 3): tìm đúng nhà nhờ số
    if (!L1) {
      let t, ask, exp, key; if (lv === 2) { const back = Math.random() < .6; t = back ? pick([0, 1, 2, 3]) : pick([1, 2, 3, 4]); const n = num(t); key = back ? `truoc-${n + 1}` : `sau-${n - 1}`; ask = [back ? S.tTruoc(n + 1) : S.tSau(n - 1), T.thu]; exp = o => [S.nha(num(o.i)), back ? S.truoc(n) : S.sau(n)]; }
      else { const a = pick([0, 1]), lo = num(a), hi = num(a + 3); t = a + pick([1, 2]); const c = num(a + a + 3 - t), n = num(t); key = `suyluan-${lo}-${hi}-${c}`; ask = [S.tGiua(lo, hi), S.tKhong(c)]; exp = o => { const x = num(o.i); return [S.nha(x), ...(x === c ? [S.tKhong(c)] : x <= lo ? [S.kLon(x, lo), S.tKhong(c)] : [S.kBe(x, hi), S.tKhong(c)]), S.con(n)]; }; }
      m.carry({ html: LETTER }); hold(); await m.walk(bx - 2, bz + 9); m.shot(wide); C.noCar = true;
      await m.choose({ key, label: `Giao thư tới nhà số ${num(t)}`, options: range(0, 4).map(i => ({ ok: i === t, i, at: { x: hx(i), z: mz }, pad: false, build: mat(WALL[i][1]), y: 5 })), ask, explain: o => { shake(o.i); return exp(o); },
        after: async () => { m.carry(null); const e = m.prop(envelope, P.x, 2.6, P.z, { shadow: false }); await e.move(hx(t), 5.2, hz + 1.2, 600, 1.4); G.sfx('star'); bg(m.tween(1300, u => { H[t].pal.g.position.y = 4.99 + Math.abs(Math.sin(u * PI * 3)) * .6; })); await m.say(T.camOn, 'ban'); e.remove(); } });
    }

    // ---- ai thổi gió? Mây Bông
    const ex = hx(5), last = num(4), mine = last + k2; hold(); m.shot(wide); const w = m.prop(wind, bx + 20, 1.6, bz + 3, { shadow: false }), my = m.prop(cloud, ex + 1, 11, bz + 1.6, { sr: 1.7 });
    bg(w.move(bx - 24, 1.6, bz + 3, 2600).then(() => w.remove())); await my.move(ex - .6, 1.6, bz + 1.6, 1300); go2(); await m.go({ x: ex - 1.6, z: bz + 6.2 }, { say: T.ai, icon: '💨', r: 2.6 });
    hold(); m.shot({ x: ex - 1, z: bz + 2.4, y: 2.4, yaw: 0, dist: 13, pitch: .26 }); await m.say([T.m1, T.m2], 'may');
    lot.remove(); const home = m.prop(cloudHouse, ex, 12, hz, { sr: 1.7 }), hq = m.prop(blank, ex, 12 + py, hz + 1.03, { shadow: false }); bg(my.move(ex + 1.2, 5.6, hz - .4, 900)); await Promise.all([home.move(ex, 0, hz, 1000), hq.move(ex, py, hz + 1.03, 1000)]); G.sfx('pop');
    const mx = bx - 3, mzz = bz + 5, press = m.prop(machine, mx, 0, mzz, { sr: 2.3 }); go2(); await m.go({ x: mx, z: mzz + 4.2 }, { say: T.may, icon: '🖨️', r: 2.6 });

    // 6. IN BIỂN SỐ CHO MÂY
    {
      const start = Math.max(1, mine - (L1 ? 3 : 4)); let v = start, face = null; const draw = () => { if (face) face.remove(); face = m.prop(plate(v), mx, 2.2, mzz + .82, { shadow: false, s: 1.26 }); }, set = n => { v = Math.max(1, Math.min(20, n)); draw(); };
      await m.make({ key: `in-${mine}`, label: lv === 3 ? `Số chẵn liền sau ${last}` : `Số liền sau ${last}`, build: a => { draw(); a.pad(-7.2, -.4, '➕', () => set(v + 1), { color: '#7ed957', y: 1.6 }); a.pad(1.2, -.4, '➖', () => set(v - 1), { color: '#ffb98a', y: 1.6 }); }, okAt: [8, 2.6], shot: { x: .4, z: -4, y: 2.8, dist: 21, pitch: .46 },
        check: () => v === mine || v, reset: () => set(start), wrong: () => set(mine - 1), solve: async fast => { while (v !== mine) { set(v + Math.sign(mine - v)); if (!fast) await m.nap(500); } }, ask: L1 ? [S.cuoi(last), T.in1] : lv === 2 ? T.in2 : T.in3, explain: r => [S.may(r), after(mine)],
        after: async () => {
          bg(m.say(S.vi(last, k2))); await m.tween(1100, u => { press.g.scale.set(1 + Math.sin(u * PI * 9) * .04, 1 - Math.sin(u * PI * 9) * .06, 1); }); const t = m.prop(plate(mine), mx, .5, mzz + 1.7, { shadow: false }); G.sfx('pop'); await m.nap(300); await t.move(ex, py, hz + 1.12, 900, 3); G.sfx('star'); while (G.isSpeaking && G.isSpeaking() && !C.auto) await m.nap(100);
        } }); face.remove();
    }

    // ---- lá thư đầu tiên: Mây phồng to vì vui, rồi mưa ra kẹo và cầu vồng
    hold(); press.remove(); await m.walk(bx + 3, bz + 7.4); m.shot({ x: bx + 2.2, z: bz + 1, y: 5.3, yaw: 0, dist: 24.5, pitch: .2 }); const np = C.who('npost'), let1 = m.prop(envelope, np ? np.x : bx - 12, 2.4, np ? np.z : bz + 4, { shadow: false });
    bg(let1.move(ex - 1.2, 5.2, hz + 1.6, 1800, 4)); await m.say(S.coThu(mine)); await m.nap(200); G.sfx('star'); const joy = bg(m.tween(2300, u => { my.g.scale.setScalar(1 + u * .45); my.g.rotation.z = Math.sin(u * 40) * .07 * u; })); await m.say(T.vui, 'may'); await joy; let1.remove();
    bg(my.move(bx + 1, 7.2, hz + .2, 900)); await m.nap(700); const arc = m.prop(rainbow, bx, -1, hz - 1.35, { shadow: false }); arc.g.scale.set(.05, .05, 1); bg(m.tween(1200, u => arc.g.scale.set(u, u, 1))); G.sfx('win'); m.play('cheer', 1800).catch(() => {}); if (np) np.anim = 'cheer';
    range(0, 4).forEach(i => bg(m.tween(3200, u => { H[i].pal.g.position.y = 4.99 + Math.abs(Math.sin(u * PI * 5 + i)) * .6; })));
    range(0, 21).forEach(i => { const x = bx - 10 + (i * 7.3) % 21, z = bz + 1.6 + (i * 3.7) % 8, near = Math.hypot(x - P.x, z - P.z) < 1.8, c = m.prop(candy(CD[i % 6]), bx + 1 + (x - bx) * .2, 8, hz + 1.5, { shadow: false, s: .9 }); c.g.rotation.y = i; c.g.visible = false; bg(m.nap(i * 70).then(() => { c.g.visible = true; return c.move(x + (near ? 2.4 : 0), 0, z, 900, 1.2); }).then(() => c.move(x + (near ? 2.4 : 0), 0, z, 350, .6))); });
    await m.say(T.keo); await m.nap(900);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], add = (f, l) => l.forEach(a => o.push(f(...[].concat(a))));
    for (const f of ['nha', 'chon', 'vua', 'day', 'cho', 'ga', 'dayLe', 'le', 'may', 'coThu', 'con', 'tKhong', 'dau']) add(S[f], range(1, 20));
    add(S.sau, range(2, 20)); add(S.truoc, range(1, 19)); add(S.csau, range(4, 20)); add(S.ctruoc, range(2, 18)); add(S.bsau, range(2, 18)); add(S.btruoc, range(4, 20)); add(S.dem, range(1, 18)); add(S.cuoi, range(4, 19)); add(S.tTruoc, range(2, 20)); add(S.tSau, range(1, 19));
    add(S.vi, range(1, 19).map(a => [a, 1])); add(S.vi, range(2, 18).map(a => [a, 2])); add(S.thieu, range(1, 18).map(a => [a, a + 2])); add(S.thieuC, range(1, 16).map(a => [a, a + 4])); add(S.giua, range(1, 6).map(a => [a, a + 4])); add(S.lon, range(8, 15).flatMap(a => [[a, a + 5]])); add(S.lonC, range(8, 12).map(a => [a, a + 8])); add(S.tGiua, range(4, 14).map(a => [a, a + 6]));
    for (const a of range(2, 20)) for (const x of range(1, 20)) { if (x <= a && a - x <= 4) o.push(S.kLon(x, a)); if (x >= a && x - a <= 4) o.push(S.kBe(x, a)); }
    return [...new Set(o)];
  };

  C.mission({ id: 'sonha', kid: 'bum', area: 'so', skill: 'so.tia', title: 'Thợ gắn số nhà', icon: '🏠', giver: 'npost', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Bác sĩ nhí và cái mũi ngứa": năm giác quan. Đánh thức giác quan của trợ lý Thỏ Bông, thử từng giác quan,
// đi theo mùi thơm tới chợ, nghe bụng Gấu Khổng Lồ, ghép manh mối tìm bạn đang trốn, rồi Gấu hắt xì!
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', IDS = ['mat', 'tai', 'mui', 'luoi', 'tay'];
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle([...a]).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, SKIN = '#ffd2a8', svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const eye = x => `<ellipse cx="${x}" cy="50" rx="22" ry="25" fill="#fff" ${st}/><circle cx="${x}" cy="52" r="13" fill="#6a4a2f"/><circle cx="${x}" cy="52" r="7" fill="${INK}"/><circle cx="${x + 5}" cy="46" r="4" fill="#fff"/>`;
  const ART = {
    mat: eye(26) + eye(74),
    tai: `<path d="M28 36C28 0 80 0 80 40c0 22-16 24-16 40 0 14-30 16-32-2z" fill="${SKIN}" ${st}/><path d="M44 36c2-18 20-14 18 2-2 12-14 12-14 26" fill="none" stroke="#d68a5a" stroke-width="5" stroke-linecap="round"/>`,
    mui: `<path d="M50 14c-6 26-28 38-24 54 4 12 16 8 24 12 8-4 20 0 24-12 4-16-18-28-24-54z" fill="#ffb98a" ${st}/><circle cx="40" cy="68" r="4" fill="${INK}"/><circle cx="60" cy="68" r="4" fill="${INK}"/>`,
    luoi: `<path d="M8 22h84q-4 44-42 44T8 22z" fill="#8a2f45" ${st}/><path d="M32 44q18-10 36 0v30q0 20-18 20T32 74z" fill="#ff7f9a" ${st}/><path d="M50 50v26" stroke="#d4506e" stroke-width="4" stroke-linecap="round"/>`,
    tay: `<path d="M30 92V64L12 46q-5-9 4-11 5 0 9 5l8 8V18q1-8 7-8t7 8v22-28q1-8 7-8t7 8v28-22q1-7 7-7t6 7v24-14q1-6 6-6t6 6v36q0 20-16 28z" fill="${SKIN}" ${st}/>`,
  };
  const TEN = { mat: 'Mắt', tai: 'Tai', mui: 'Mũi', luoi: 'Lưỡi', tay: 'Tay' }, organ = k => `${svg(ART[k])}<small>${TEN[k]}</small>`;
  const mini = (s, px = 58) => s.replace('<svg ', `<svg style="width:${px}px;height:${px}px" `);

  // ---------- kiến thức
  const USE = { mat: 'Mắt để nhìn.', tai: 'Tai để nghe.', mui: 'Mũi để ngửi.', luoi: 'Lưỡi để nếm.', tay: 'Da trên bàn tay để sờ.' };
  const WHY = { mat: 'Màu và ánh sáng thì mình phải nhìn.', tai: 'Tiếng kêu thì mình phải nghe.', mui: 'Mùi thì mình phải ngửi.', luoi: 'Vị thì mình phải nếm.', tay: 'Mềm, ráp hay lạnh thì mình phải sờ.' };
  const SYM = [null,
    { mat: 'Thỏ chưa nhìn thấy gì.', tai: 'Thỏ chưa nghe thấy gì.', mui: 'Thỏ chưa ngửi thấy gì.', luoi: 'Thỏ chưa nếm được vị gì.', tay: 'Thỏ sờ mà chưa cảm thấy gì.' },
    { mat: 'Thỏ không biết cầu vồng có màu gì.', tai: 'Thỏ không biết cái trống đang kêu.', mui: 'Thỏ không biết bông hoa có thơm không.', luoi: 'Thỏ không biết kẹo ngọt hay chua.', tay: 'Thỏ không biết tấm khăn mềm hay ráp.' }];
  const AWAKE = { mat: 'Thỏ thấy được màu cầu vồng.', tai: 'Thỏ nghe được tiếng trống.', mui: 'Thỏ ngửi được mùi hoa.', luoi: 'Thỏ nếm được vị kẹo ngọt.', tay: 'Thỏ sờ và biết tấm khăn mềm.' };
  // món để thử giác quan: [hình, lời, giác quan]
  const TRY1 = [['🌈', 'Màu của cầu vồng.', 'mat'], ['⭐', 'Ngôi sao sáng trên trời.', 'mat'], ['🥁', 'Tiếng trống.', 'tai'], ['🐦', 'Tiếng chim hót.', 'tai'], ['🌸', 'Mùi hoa thơm.', 'mui'], ['🍞', 'Mùi bánh mì nướng.', 'mui'], ['🍋', 'Vị chanh chua.', 'luoi'], ['🍯', 'Vị mật ong ngọt.', 'luoi'], ['🐱', 'Sờ lông mèo thấy mềm.', 'tay'], ['🧊', 'Chạm nước đá thấy lạnh.', 'tay']];
  const TRY2 = [['🚦', 'Đèn giao thông đang màu đỏ.', 'mat'], ['🦋', 'Cánh bướm có nhiều màu.', 'mat'], ['🚒', 'Xe cứu hỏa hú còi.', 'tai'], ['⏰', 'Đồng hồ kêu tích tắc.', 'tai'], ['🌼', 'Bông hoa thơm ngát.', 'mui'], ['🧦', 'Chiếc tất bẩn hôi quá.', 'mui'], ['🍬', 'Viên kẹo ngọt lịm.', 'luoi'], ['🧂', 'Hạt muối mặn chát.', 'luoi'], ['🧣', 'Chiếc khăn êm và mềm.', 'tay'], ['🧊', 'Cục nước đá lạnh buốt.', 'tay']];
  const TRY3 = [
    [['🍎', 'Quả táo có màu đỏ.', 'mat'], ['🍎', 'Cắn quả táo kêu rộp rộp.', 'tai'], ['🍎', 'Miếng táo ngọt.', 'luoi'], ['🍎', 'Chạm vào vỏ táo thấy nhẵn.', 'tay']],
    [['🍍', 'Quả dứa có màu vàng.', 'mat'], ['🍍', 'Quả dứa thơm lừng.', 'mui'], ['🍍', 'Miếng dứa chua chua.', 'luoi'], ['🍍', 'Chạm vào vỏ dứa thấy ráp.', 'tay']],
    [['🍿', 'Hạt bỏng ngô màu trắng.', 'mat'], ['🍿', 'Bỏng ngô nổ lốp bốp trong nồi.', 'tai'], ['🍿', 'Bỏng ngô thơm mùi bơ.', 'mui'], ['🍿', 'Bỏng ngô có vị mặn.', 'luoi']]];
  // nhặt quà ở chợ: [hình, đúng?, lời giảng khi nhặt nhầm hoặc lời khi nhặt đúng]
  const GET = [null,
    { key: 'ngot', label: 'Nhặt món có vị ngọt', ask: ['Gấu thèm vị ngọt. Con nhặt hết các món ngọt nhé.'], ok: [['🍌', 'Chuối chín ngọt.'], ['🍯', 'Mật ong ngọt.'], ['🍰', 'Bánh kem ngọt.'], ['🍬', 'Viên kẹo ngọt.']], no: [['🍋', 'Quả chanh có vị chua.'], ['🌶️', 'Quả ớt thì cay xè.'], ['🧂', 'Muối có vị mặn.']], why: 'Gấu chỉ thèm vị ngọt thôi.' },
    { key: 'mem', label: 'Nhặt món sờ thấy mềm', ask: ['Gấu muốn nằm êm. Con nhặt hết các món sờ thấy mềm nhé.'], ok: [['🧸', 'Gấu bông nhỏ mềm.'], ['🧣', 'Khăn len mềm.'], ['🧦', 'Đôi tất mềm.'], ['🧶', 'Cuộn len mềm.']], no: [['🔑', 'Chìa khóa thì cứng.'], ['🔨', 'Cái búa thì cứng.'], ['🥄', 'Cái thìa thì cứng.'], ['🧱', 'Viên gạch cứng và ráp.']], why: 'Mình cần món sờ thấy mềm.' },
    { key: 'dongot', label: 'Nhặt món vừa màu đỏ vừa ngọt', ask: ['Gấu thèm món vừa màu đỏ, vừa có vị ngọt.', 'Con dùng mắt, rồi nghĩ đến lưỡi nhé.'], ok: [['🍓', 'Dâu chín đỏ và ngọt.'], ['🍎', 'Táo này đỏ và ngọt.'], ['🍒', 'Anh đào chín đỏ và ngọt.']], no: [['🌶️', 'Ớt màu đỏ, nhưng cay chứ không ngọt.'], ['🍌', 'Chuối ngọt, nhưng màu vàng.'], ['🚒', 'Xe này màu đỏ, nhưng không ăn được.'], ['🍋', 'Chanh màu vàng và chua.']], why: 'Phải vừa đỏ, vừa ngọt con nhé.' }];
  // hộp bí mật: manh mối, rồi [hình, lời giảng]; món đầu là đáp án
  const BOX = [null, null, [
    { k: 'cam', c: ['Tay sờ thấy tròn, vỏ hơi sần.', 'Mũi ngửi thấy mùi trái cây.'], o: [['🍊', 'Quả cam tròn, vỏ sần và thơm.'], ['🏀', 'Quả bóng tròn, nhưng không có mùi trái cây.'], ['🍌', 'Quả chuối thơm, nhưng dài chứ không tròn.']] },
    { k: 'chuong', c: ['Tai nghe thấy leng keng.', 'Tay sờ thấy cứng.'], o: [['🔔', 'Cái chuông cứng và kêu leng keng.'], ['🧸', 'Gấu bông mềm và không kêu leng keng.'], ['🧱', 'Viên gạch cứng, nhưng không kêu leng keng.']] },
    { k: 'hoa', c: ['Tay sờ thấy cánh mỏng và mềm.', 'Mũi ngửi thấy thơm.'], o: [['🌹', 'Hoa hồng có cánh mềm và thơm.'], ['🧣', 'Khăn len mềm, nhưng không có cánh.'], ['🍋', 'Quả chanh thơm, nhưng không có cánh.']] },
    { k: 'chuoi', c: ['Tay sờ thấy dài và cong.', 'Mũi ngửi thấy thơm ngọt.'], o: [['🍌', 'Quả chuối dài, cong và thơm.'], ['🥕', 'Củ cà rốt dài, nhưng thẳng.'], ['🍎', 'Quả táo thơm, nhưng tròn.']] },
  ], [
    { k: 'camtron', c: ['Tay sờ thấy tròn.', 'Lắc hộp, tai không nghe leng keng.', 'Mũi ngửi thấy mùi trái cây.'], o: [['🍊', 'Quả cam tròn, thơm và không kêu.'], ['⚽', 'Quả bóng tròn, nhưng không thơm mùi trái cây.'], ['🔔', 'Cái chuông thì kêu leng keng.']] },
    { k: 'tho', c: ['Tay sờ thấy mềm.', 'Tay sờ thấy hai tai dài.', 'Mũi không ngửi thấy mùi hoa.'], o: [['🐰', 'Thỏ bông mềm và có hai tai dài.'], ['🧸', 'Gấu bông mềm, nhưng tai ngắn và tròn.'], ['🌹', 'Hoa hồng mềm, nhưng có mùi hoa.']] },
    { k: 'dongho', c: ['Tay sờ thấy cứng.', 'Tay sờ thấy mặt tròn.', 'Tai nghe thấy tích tắc.'], o: [['⏰', 'Đồng hồ cứng, tròn và kêu tích tắc.'], ['🔔', 'Cái chuông kêu leng keng, không tích tắc.'], ['🍪', 'Bánh quy tròn, nhưng không kêu tích tắc.']] },
    { k: 'kem', c: ['Tay chạm vào thấy lạnh.', 'Mũi ngửi thấy thơm ngọt.', 'Tai không nghe thấy gì.'], o: [['🍦', 'Cây kem lạnh và thơm ngọt.'], ['🧊', 'Nước đá lạnh, nhưng không thơm.'], ['🍞', 'Bánh mì thơm, nhưng không lạnh.']] },
  ]];
  // tiếng trong bụng Gấu
  const SND = [['🥁', 'Tùng tùng', 'cái trống'], ['🔔', 'Leng keng', 'cái chuông'], ['🎺', 'Tò te', 'cái kèn'], ['⏰', 'Tích tắc', 'đồng hồ'], ['🦆', 'Cạp cạp', 'con vịt'], ['🐱', 'Meo meo', 'con mèo'], ['🐶', 'Gâu gâu', 'con chó'], ['🐓', 'Ò ó o', 'gà trống']];
  const keu = s => s[1] + '!', tieng = s => `${s[1]} là tiếng ${s[2]}.`;
  // ai đang trốn (mức 1)
  const WHO = {
    ong: { i: '🐝', t: 'Ong Bông', see: 'Mắt Thỏ thấy sọc vàng và đen.', hear: 'Tai Thỏ nghe thấy vo ve.', ex: 'Bạn ong có sọc vàng đen và kêu vo ve.' },
    ga: { i: '🐤', t: 'Gà Bông', see: 'Mắt Thỏ thấy màu vàng.', hear: 'Tai Thỏ nghe thấy chiếp chiếp.', ex: 'Bạn gà con màu vàng và kêu chiếp chiếp.' },
    ech: { i: '🐸', t: 'Ếch Bông', see: 'Mắt Thỏ thấy màu xanh lá.', hear: 'Tai Thỏ nghe thấy ộp ộp.', ex: 'Bạn ếch màu xanh lá và kêu ộp ộp.' },
    meo: { i: '🐱', t: 'Mèo Bông', see: 'Mắt Thỏ thấy màu cam.', hear: 'Tai Thỏ nghe thấy meo meo.', ex: 'Bạn mèo màu cam và kêu meo meo.' } };
  // manh mối mức 2, 3: mũ (mắt), chuông (tai), hoa (mũi)
  const HAT = { r: ['đỏ', '#ff4d5e'], b: ['xanh', '#3f8cff'] }, clue = { h: v => `Mắt Thỏ thấy mũ màu ${HAT[v][0]}.`, c: v => (v ? 'Tai Thỏ nghe thấy leng keng.' : 'Tai Thỏ không nghe leng keng.'), f: v => (v ? 'Mũi Thỏ ngửi thấy mùi hoa.' : 'Mũi Thỏ không ngửi thấy mùi hoa.') };
  const has = { h: v => `Bạn này đội mũ ${HAT[v][0]}.`, c: v => (v ? 'Bạn này đeo chuông, đi là kêu leng keng.' : 'Bạn này không đeo chuông.'), f: v => (v ? 'Bạn này cầm hoa thơm.' : 'Bạn này không cầm hoa.') };

  const T = {
    tho: 'Đây là Thỏ Bông. Con đánh thức các giác quan của Thỏ nhé.', nam: 'Mình có năm giác quan tất cả.', bat: 'Con bật những giác quan còn ngủ nhé.', khac: 'Các giác quan khác còn ngủ. Con bật lên nhé.',
    thuc: 'Giác quan này của Thỏ thức rồi con.', thieu: 'Con nghĩ xem Thỏ cần giác quan nào.', con: 'Vẫn còn một giác quan đang ngủ.', chao: 'Thỏ dậy rồi đây! Cám ơn bác sĩ nhé!',
    nho: 'Con mang mỗi thẻ tới đúng giác quan của Thỏ nhé.', mot: 'Cùng một món mà cần nhiều giác quan đấy.', nem: 'Nhớ nhé, chỉ nếm món người lớn cho phép.',
    mui: 'Mũi Thỏ ngửi thấy mùi trái cây!', xe: 'Con lên xe, đi theo những đám mây hồng thơm nhé.', sap: 'Thơm quá! Mình sắp tới rồi.', cho: 'Tới chợ rồi! Con xuống xe nhé.', xong: 'Đủ quà cho Gấu rồi!',
    hop: 'Con đoán xem hộp bí mật có gì? Không được nhìn đâu nhé!', mo: 'Mở hộp ra xem nào. Đúng rồi!',
    ve: 'Mình mang quà về cho Gấu nhé.', bung: 'Con áp tai vào bụng Gấu nhé. Suỵt!', thutu: 'Con đi theo đúng thứ tự vừa nghe nhé.', can: 'Bây giờ mình tìm tiếng này.',
    tron: 'Lớp bông của Gấu đang động đậy!', ai: 'Bạn nào đang trốn trong đó?', dam: 'Bốn bạn ong giống nhau ghê. Con nghe kỹ nhé.', ong3: 'Các bạn ong giống nhau ghê. Con nghe kỹ nhé.', dung: 'Đúng bạn ấy rồi! Con chạy tới gọi Gấu nhé.',
    ngua: 'Ôi, Gấu ngứa mũi quá! Hắt, hắt…', xi: 'Hắt xì!', ra: 'Á! Tớ bay ra ngoài rồi!', ngu: 'Tớ chơi trốn tìm rồi ngủ quên mất. Xin lỗi Gấu nhé!', het: 'Hết ngứa rồi! Cám ơn bác sĩ nhí!', on1: 'Mắt để nhìn, tai để nghe, mũi để ngửi.', on2: 'Lưỡi để nếm, da tay để sờ.',
  };
  const story = h => [`${h} ơi, con làm bác sĩ nhé! Gấu Khổng Lồ ngứa mũi quá.`, 'Có bạn trốn trong bụng Gấu. Mình tìm bằng năm giác quan nhé.'], end = 'Con là bác sĩ giỏi lắm. Bác tặng con năm huy hiệu giác quan!';

  // ---------- vật trong cảnh
  const FUR = '#cdb8ff';
  const bunny = up => p => {                                                       // up: đã thức
    p.ball(0, .55, 0, .55, FUR, { seg: 12 }); p.ball(0, .56, .34, .34, '#fff6ec', { seg: 12, sz: .82 }); p.ball(0, .55, -.55, .2, '#ffffff', { seg: 8 }); p.ball(0, 1.45, 0, .58, FUR, { seg: 14 }); p.ball(0, 1.3, .42, .24, '#fff6ec', { seg: 9, sy: .75, sz: .7 });
    for (const s of [-1, 1]) {
      p.ball(s * .3, .14, .42, .22, FUR, { seg: 8, sz: 1.5 }); p.ball(s * .3, .14, .72, .13, '#ff9db5', { seg: 7, sz: .4 }); p.ball(s * .55, up ? .95 : .62, .16, .17, FUR, { seg: 8, sy: 1.6, rz: s * (up ? 2.2 : .5) }); if (up) p.ball(s * .74, 1.16, .2, .13, '#ff9db5', { seg: 7 });
      if (up) { p.ball(s * .22, 2.45, 0, .17, FUR, { seg: 9, sy: 3.4, rz: -s * .16 }); p.ball(s * .22, 2.45, .11, .1, '#ff9db5', { seg: 8, sy: 4.2, sz: .7, rz: -s * .16 }); p.ball(s * .22, 1.55, .5, .12, INK, { seg: 9 }); p.ball(s * .22 + .04, 1.6, .6, .045, '#ffffff', { seg: 6 }); p.ball(s * .4, 1.32, .4, .1, '#ff9fb2', { seg: 7, sz: .4 }); }
      else p.ball(s * .72, 1.35, .02, .17, FUR, { seg: 9, sy: 3, rz: s * .35 });
    }
    if (up) { p.ball(0, 1.37, .62, .08, '#ff5d86', { seg: 8 }); p.ball(0, 1.16, .56, .1, '#ff7f9a', { seg: 8, sy: 1.2, sz: .5 }); p.cyl(0, 1.86, -.05, .34, .16, '#ffffff', { r2: .4, seg: 12 }); p.box(0, 1.87, .33, .2, .07, .05, '#ff4d5e'); p.box(0, 1.81, .33, .07, .2, .05, '#ff4d5e'); }
    else { p.cyl(0, 1.38, 0, .6, .38, '#ffffff', { r2: .58, seg: 18 }); p.cyl(0, 1.54, 0, .612, .05, '#dcd3e6', { seg: 18 }); p.box(.3, 1.44, .53, .22, .07, .06, '#ff4d5e', { ry: .5 }); p.box(.3, 1.36, .53, .07, .22, .06, '#ff4d5e', { ry: .5 }); }
  };
  const hatOn = (p, y, c) => { p.cyl(0, y, 0, .4, .07, c, { seg: 14 }); p.cone(0, y + .04, 0, .3, .5, c, { seg: 12 }); p.ball(0, y + .56, 0, .11, '#ffffff', { seg: 7 }); };
  const bee = (a = {}) => p => {
    p.ball(0, .95, -.1, .62, '#ffd23f', { seg: 14, sz: 1.15 }); for (const z of [-.5, -.18]) p.ring(0, .95, z, z < -.4 ? .52 : .61, .085, INK, { seg: 18 }); p.ball(0, 1.05, .5, .48, '#ffe07a', { seg: 13 });
    for (const s of [-1, 1]) { p.ball(s * .62, 1.55, -.2, .36, '#d6f4ff', { seg: 9, sy: .8, sz: .3, rz: s * .5 }); p.ball(s * .18, 1.14, .93, .085, INK, { seg: 8 }); p.ball(s * .21, 1.18, 1, .03, '#ffffff', { seg: 5 }); p.ball(s * .33, .98, .84, .09, '#ff9fb2', { seg: 6, sz: .5 }); p.cyl(s * .22, .1, .1, .09, .4, INK, { seg: 6 }); }
    p.box(0, .92, .96, .16, .045, .05, '#a8434f'); if (a.h) p.at(0, 0, .42, 0, q => hatOn(q, 1.42, HAT[a.h][1])); else for (const s of [-1, 1]) { p.cyl(s * .14, 1.45, .5, .03, .35, INK, { seg: 5, rz: -s * .3 }); p.ball(s * .26, 1.8, .5, .08, INK, { seg: 6 }); }
    if (a.c) { p.ring(0, .74, .86, .13, .03, '#ff4d5e', { seg: 10 }); p.cyl(0, .38, .98, .22, .28, '#ffb300', { r2: .1, seg: 10 }); p.ball(0, .37, .98, .08, '#8a5a00', { seg: 6 }); }
    if (a.f) { p.cyl(.72, .45, .5, .04, .75, '#4aa84e', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(.72 + Math.cos(i * 1.047) * .2, 1.25 + Math.sin(i * 1.047) * .2, .55, .13, '#ff7ac0', { seg: 6, sz: .5 }); p.ball(.72, 1.25, .62, .12, '#fff3a0', { seg: 7 }); }
  };
  const beast = (c, belly, o) => p => {
    p.ball(0, .5, 0, .5, c, { seg: 12 }); p.ball(0, .5, .32, .32, belly, { seg: 11, sz: .8 }); p.ball(0, 1.25, .04, .52, c, { seg: 13 });
    for (const s of [-1, 1]) {
      p.ball(s * .24, .08, .28, .16, o.foot || c, { seg: 7, sy: .6, sz: 1.4 }); p.ball(s * .5, .6, .08, .15, c, { seg: 7, sy: 1.7, rz: s * .5 });
      if (o.frog) { p.ball(s * .28, 1.72, .12, .2, c, { seg: 9 }); p.ball(s * .28, 1.75, .28, .1, INK, { seg: 7 }); p.ball(s * .3, 1.79, .37, .035, '#ffffff', { seg: 5 }); } else { p.ball(s * .2, 1.34, .5, .085, INK, { seg: 7 }); p.ball(s * .22, 1.38, .57, .03, '#ffffff', { seg: 5 }); }
      p.ball(s * .34, 1.14, .42, .09, '#ff9fb2', { seg: 6, sz: .4 }); if (o.cat) { p.cone(s * .3, 1.62, .04, .2, .42, c, { seg: 4, rz: -s * .25 }); for (const y of [1.1, 1.2]) p.box(s * .5, y, .48, .4, .025, .025, INK); }
    }
    if (o.beak) { p.cone(0, 1.18, .5, .13, .28, '#ff9f43', { seg: 7, rx: PI / 2 }); p.ball(0, 1.8, 0, .09, c, { seg: 6, sy: 1.8 }); } else p.box(0, 1.04, .52, o.frog ? .42 : .16, .045, .05, '#a8434f'); if (o.cat) p.ball(0, 1.18, .57, .07, '#ff6f91', { seg: 6 });
  };
  const BUILD = { ong: bee(), ga: beast('#ffd84d', '#fff0b0', { beak: 1, foot: '#ff9f43' }), ech: beast('#5ecb4a', '#dff7c8', { frog: 1 }), meo: beast('#ff9f43', '#fff0dc', { cat: 1 }) };
  const cloud = p => { for (const [x, y, r] of [[-.8, 1.7, .6], [0, 2.1, .85], [.85, 1.75, .6], [0, 1.6, .6]]) p.ball(x, y, 0, r, '#ffb3d9', { seg: 10 }); p.ball(-.2, 2.3, .7, .22, '#ffffff', { seg: 6 }); };
  const boxB = p => { p.soft(0, 0, 0, 2, 1.5, 1.8, '#8763d9', { b: .1 }); p.box(0, 0, 0, .3, 1.53, 1.84, '#ffd23f'); }, lidB = p => { p.soft(0, 0, 0, 2.25, .35, 2.05, '#b49cf0', { b: .1 }); p.ball(0, .45, 0, .2, '#ffd23f', { seg: 8 }); };
  const basket = l => p => { p.cyl(0, 0, 0, .7, .65, '#d99a5b', { r2: .95, seg: 14 }); p.ring(0, .65, 0, .93, .08, '#b8773a', { rx: PI / 2 }); l.forEach((c, i) => p.ball(Math.cos(i * 1.6) * .45, .75, Math.sin(i * 1.6) * .45, .32, c, { seg: 9 })); };
  const attr = a => `<div style="display:flex;gap:4px;align-items:center;font-size:44px"><svg viewBox="0 0 100 100" style="width:58px;height:58px"><path d="M50 12L82 78H18z" fill="${HAT[a.h][1]}" ${st}/><rect x="8" y="76" width="84" height="14" rx="7" fill="${HAT[a.h][1]}" ${st}/><circle cx="50" cy="14" r="9" fill="#fff" ${st}/></svg>${a.c ? '🔔' : ''}${a.f ? '🌸' : ''}</div>`;

  async function steps(m, lv) {
    const H = C.blocks.hospital, hx = H.x, hz = H.z, cz = hz + 8, K = C.blocks.market, L1 = lv === 1, sx = hx - 9.3, sz = cz + 4.2, tz = lv === 3 ? 3 : -1.5;

    // 1. ĐÁNH THỨC GIÁC QUAN: bật đúng những giác quan còn ngủ
    let tho = m.prop(bunny(false), sx, 0, sz, { s: 1.75, sr: 1, ry: .35 });
    {
      const off = some(IDS, lv === 2 ? 3 : 2), awake = IDS.filter(k => !off.includes(k)), on = new Set(); let lab;
      const draw = () => { lab.el.innerHTML = `<div class="CT-c item" style="flex-direction:row;gap:6px;min-width:80px;min-height:62px">${on.size ? IDS.filter(k => on.has(k)).map(k => mini(svg(ART[k]))).join('') : '💤'}</div>`; };
      C.freeze(true); m.shot({ x: sx + 1, z: sz + .6, y: 1.8, yaw: 0, dist: 9, pitch: .3 }); await m.say(T.tho); m.shot(null);
      await m.make({ key: 'thuc-' + off.slice().sort().join('-'), label: 'Bật giác quan: ' + off.map(k => TEN[k]).join(', '),
        build: api => { lab = m.label('<div></div>', { x: sx, y: 4.3, z: sz }, { far: 300, ref: 21, max: 1 }); draw(); IDS.forEach((k, i) => api.pad(-8 + i * 4, .9, organ(k), s => { on.has(k) ? on.delete(k) : on.add(k); s.cls('ok', on.has(k)); draw(); })); },
        check: () => { const x = [...on].find(k => !off.includes(k)), y = off.find(k => !on.has(k)); return x ? { x } : y ? { y } : true; },
        reset: () => { on.clear(); draw(); document.querySelectorAll('.CT-lab.ok').forEach(e => e.classList.remove('ok')); }, wrong: () => { on.clear(); on.add(m.asked % 2 ? off[0] : pick(awake)); draw(); }, solve: async fast => { on.clear(); for (const k of off) { on.add(k); draw(); if (!fast) { G.sfx('pop'); await m.say(USE[k]); } } },
        ask: again => m.say(lv === 3 ? [...awake.map(k => AWAKE[k]), T.khac] : [...off.map(k => SYM[lv][k]), ...(again ? [T.bat] : [])]),
        explain: r => m.say(r.x ? [USE[r.x], lv === 3 ? AWAKE[r.x] : T.thuc] : lv === 3 ? [T.con, T.nam] : [SYM[lv][r.y], T.thieu]),
        brief: r => m.say(r.x ? [USE[r.x], T.thuc] : [lv === 3 ? T.con : SYM[lv][r.y], USE[r.y]]) });
      lab.remove(); C.freeze(true); m.shot({ x: sx + 1, z: sz + .6, y: 2.4, yaw: 0, dist: 10, pitch: .26 }); await tho.move(sx, 1.6, sz, 350); tho.remove(); tho = m.prop(bunny(true), sx, 1.6, sz, { s: 1.75, ry: .35 }); G.sfx('star');
      const talk = m.say(T.chao, 'tho'); talk.catch(() => {}); await tho.move(sx, 0, sz, 350); await tho.move(sx, 0, sz, 700, 1.4); await talk; await tho.move(hx + 9.8, 0, cz + tz, 900, 2.5); m.shot(null); while (C.player.frozen) C.freeze(false);
    }

    // 2. THỬ GIÁC QUAN: mỗi điều biết được nhờ giác quan nào
    {
      let list; if (lv < 3) { const D = L1 ? TRY1 : TRY2, b = some(IDS, 3); list = b.map(k => pick(D.filter(t => t[2] === k))); list.push(...some(D.filter(t => b.includes(t[2]) && !list.includes(t)), L1 ? 1 : 2)); }
      else { const [A, B] = some(TRY3, 2), ks = A.map(t => t[2]); list = [...A, pick(B.filter(t => ks.includes(t[2])))]; }
      const bins = IDS.filter(k => list.some(t => t[2] === k)), da = new Set();
      await m.sort({ key: 'thu-' + bins.join('-'), label: 'Biết nhờ giác quan nào: ' + bins.map(k => TEN[k]).join(', '), bins: bins.map(id => ({ id, html: organ(id) })), items: list.map(([html, t, bin]) => ({ html, t, bin })),
        ask: again => m.say(again || lv < 3 ? T.nho : [T.mot, T.nho]), show: it => m.say(it.t), explain: (it, s) => [USE[s.id], it.t, WHY[it.bin]], brief: it => [it.t, WHY[it.bin], USE[it.bin]],
        placed: async it => { tho.move(hx + 9.8, 0, cz + tz, 500, 1.2).catch(() => {}); if (da.has(it.bin)) return m.nap(500); da.add(it.bin); await m.say(USE[it.bin]); }, after: T.nem });
    }

    // ---------- lái xe theo những đám mây thơm tới chợ, Thỏ ngồi trên đầu
    tho.remove(); while (C.player.frozen) C.freeze(false); m.carry({ build: p => p.at(0, 0, 0, 0, bunny(true), .8) });
    const way = [[hx + 9, hz + 24], [hx + 24, hz + 24], [K.x - 9, K.z + 24]], puffs = way.map(([x, z]) => m.prop(cloud, x, 0, z));
    await m.say(T.mui, 'tho'); await m.ride('buggy', { say: T.xe });
    for (let i = 0; i < way.length; i++) { await m.go({ x: way[i][0], z: way[i][1] }, { say: [null, null, T.sap][i], icon: '👃', r: 5 }); puffs[i].remove(); G.sfx('star'); }
    await m.go({ x: K.x + 12.5, z: K.z + 20.6 }, { icon: '🍎', r: 5.5 }); await m.say(T.cho); m.unride(); m.carry(null);

    // 3. NHẶT QUÀ cho Gấu: vị ngọt (lưỡi), đồ mềm (tay), vừa đỏ vừa ngọt (mắt và lưỡi)
    {
      const g = GET[lv], ok = some(g.ok, 3), no = some(g.no, 3);
      await m.collect({ key: g.key, label: g.label, at: 'market', items: [...ok.map(x => [x, true]), ...no.map(x => [x, false])].map(([[html, t], o]) => ({ html, t, ok: o })), ask: g.ask, explain: o => [o.t, g.why], found: o => o.t, after: L1 ? T.xong : undefined });
    }

    // 4. HỘP BÍ MẬT (mức 2, 3): không nhìn, chỉ sờ, ngửi, nghe
    if (!L1) {
      const b = pick(BOX[lv]), bx = K.x, bz = K.z + 8.4, crate = m.prop(boxB, bx, 0, bz, { s: .9 }), top = m.prop(lidB, bx, 1.35, bz, { s: .9, shadow: false }), q = m.label('<div class="CT-c item">❓</div>', { x: bx, y: 2.6, z: bz }, { far: 300, ref: 20, max: .8 });
      await m.choose({ key: 'hop-' + b.k, label: 'Hộp bí mật: ' + b.c.join(' '), at: 'market', options: b.o.map(([html, t], i) => ({ ok: i === 0, html, t })), ask: again => m.say(again ? b.c : [T.hop, ...b.c], 'nmarket'), explain: o => [o.t, ...b.c], brief: () => b.o[0][1],
        after: async o => { q.el.innerHTML = `<div class="CT-c item">${o.html}</div>`; await Promise.all([top.move(bx + 2.4, 0, bz + .4, 700, 1.6), m.say([T.mo, o.t], 'nmarket')]); } });
      crate.remove(); top.remove(); q.remove();
    }

    // ---------- mang quà về
    while (C.player.frozen) C.freeze(false); m.carry({ build: basket(lv === 2 ? ['#c98a5a', '#ff7a6b', '#6cb8ff', '#b48cff'] : ['#ff4d5e', '#ffd23f', '#ff8fab', '#ff4d5e']) }); tho = m.prop(bunny(true), ...(L1 ? [hx - 9.8, 0, cz - 1.5] : [sx, 0, sz]), { s: 1.75, ry: .35 });
    await m.go('hospital', { say: T.ve, icon: '🐻', r: 5 }); m.carry(null); m.prop(basket(lv === 2 ? ['#c98a5a', '#ff7a6b', '#6cb8ff', '#b48cff'] : ['#ff4d5e', '#ffd23f', '#ff8fab', '#ff4d5e']), hx + 9.6, 0, hz + .3, { s: 1.2 });

    // 5. NGHE BỤNG GẤU: nhớ thứ tự các tiếng kêu
    {
      const n = L1 ? 3 : 4, l = some(SND, lv === 3 ? 5 : n), seq = l.slice(0, n), note = m.label('<div class="CT-c item">🎵</div>', { x: hx + 7.4, y: 4.6, z: hz - 3.4 }, { far: 300, ref: 21, max: .9 });
      await m.order({ key: 'nghe-' + n + (lv === 3 ? 'n' : ''), label: 'Nghe và nhớ thứ tự ' + n + ' tiếng', items: l.map((s, i) => ({ html: s[0], s, ...(i < n ? { pos: i } : {}) })), ask: again => m.say([...(again ? [] : [T.bung]), ...seq.map(keu), T.thutu]),
        explain: (o, p) => [tieng(o.s), T.can, keu(seq[p])], brief: (o, p) => tieng(seq[p]), placed: o => m.say(keu(o.s)) }); note.remove();
    }

    // 6. AI ĐANG TRỐN: ghép manh mối từ các giác quan
    let build; if (lv === 2) tho.move(hx - 9.8, 0, cz - 1.5, 800, 2).catch(() => {});
    {
      let q; if (L1) {
        const r = pick(Object.keys(WHO)), o = [r, ...some(Object.keys(WHO).filter(k => k !== r && !(r === 'ga' && k === 'ong') && !(r === 'ong' && k === 'ga')), 2)], w = WHO[r]; build = BUILD[r];
        q = { key: 'tron-' + r, label: `Ai đang trốn: ${w.t}`, options: o.map(k => ({ ok: k === r, html: WHO[k].i, build: BUILD[k], y: 3.5, k })), cl: [w.see, w.hear], explain: x => [WHO[x.k].ex, w.see, w.hear], brief: () => w.ex };
      } else {
        const a = { h: pick(['r', 'b']), c: Math.random() < .5 }, fl = h => (h === 'r' ? 'b' : 'r'); a.f = lv === 2 ? !a.c : Math.random() < .5; if (lv === 3 && !a.c && !a.f) a[pick(['c', 'f'])] = true;
        const os = lv === 2 ? [a, { ...a, h: fl(a.h) }, { h: a.h, c: !a.c, f: !a.f }] : [a, { ...a, h: fl(a.h) }, { ...a, c: !a.c }, { ...a, f: !a.f }], ks = lv === 2 ? ['h', a.c ? 'c' : 'f'] : ['h', 'c', 'f']; build = bee(a);
        const cl = ks.map(k => clue[k](a[k])); q = { key: `ong-${a.h}${a.c ? 'c' : ''}${a.f ? 'f' : ''}`, label: 'Ai đang trốn: ' + cl.join(' '), options: os.map((x, i) => ({ ok: i === 0, html: attr(x), build: bee(x), y: 3.9, a: x })), cl, explain: x => { const k = ks.find(k => x.a[k] !== a[k]); return [has[k](x.a[k]), clue[k](a[k])]; }, brief: () => ks.map(k => has[k](a[k])) };
      }
      const { cl, ...rest } = q; await m.choose({ ...rest, at: 'hospital', ask: again => m.say([...(again ? [] : [L1 ? T.tron : lv === 3 ? T.dam : T.ong3]), ...cl, T.ai]) });
    }

    // ---------- bất ngờ: Gấu Khổng Lồ hắt xì, bạn trốn bay ra ngoài
    while (C.player.frozen) C.freeze(false); await m.go({ x: hx + 1.5, z: hz + 5 }, { say: T.dung, icon: '🐻', r: 2.4 }); C.freeze(true); const nx = hx + 7.4, nz = hz - 3.7, ny = 7.4; await m.walk(hx + 1.5, hz + 5); C.player.yaw = 2.6; tho.remove(); tho = m.prop(bunny(true), hx - 1.4, 0, hz + 4.6, { s: 1.5, ry: .5 }); const cam = (d = 17, x = 0) => m.shot({ x: hx + 5 + x, z: hz + 1, y: 4.4, yaw: 0, dist: d, pitch: .2 }); cam();
    await m.say(T.ngua, 'gau'); for (let i = 0; i < 3; i++) { cam(16 - i * 1.4, i % 2 ? .4 : -.4); await m.nap(280); } cam(18);
    const wool = range(16).map(i => m.prop(p => { p.ball(0, 0, 0, .34, '#ffffff', { seg: 8 }); p.ball(.25, .1, 0, .24, '#fff6ec', { seg: 7 }); }, nx, ny, nz, { shadow: false, s: .8 + (i % 3) * .3 })), star = m.prop(build, nx, ny - .5, nz + .2, { s: .8, shadow: false }); G.sfx('win');
    const land = [hx + 4.4, hz + 4.6], ha = m.say(T.xi, 'gau'); ha.catch(() => {}); await Promise.all([ha, star.move(land[0], 0, land[1], 1500, 3.2), m.tween(1500, u => { star.g.rotation.x = u * PI * 4; star.g.scale.setScalar(.8 + u * .8); }), ...wool.map((w, i) => { const a = i / 16 * 2 * PI; return w.move(nx - 1 + Math.cos(a) * (3 + i % 4), 0, nz + 4.5 + Math.sin(a) * (2 + i % 3), 1100 + i * 60, 2.4 + (i % 3)); })]);
    star.g.rotation.x = 0; C.player.yaw = 0; m.play('cheer', 1200).catch(() => {}); m.shot({ x: hx + 2, z: hz + 4.6, y: 1.8, yaw: 0, dist: 11.5, pitch: .24 }); await m.say([T.ra, T.ngu], 'ban'); cam(); await m.say(T.het, 'gau');

    // ---------- năm huy hiệu giác quan bay lên quanh Gấu, ôn lại
    m.shot({ x: hx + 1, z: hz + 3, y: 4, yaw: 0, dist: 17.5, pitch: .16 });
    const badge = i => { const k = IDS[i], x = hx - 6.2 + i * 3.2, y = 4.3 + (i % 2) * .7, b = m.prop(p => { p.cyl(0, .95, -.12, 1.12, .12, INK, { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(0, .95, -.04, 1, .12, ['#ffe07a', '#b7ec9c', '#ffc4dd', '#cdb4ff', '#8fd3ff'][i], { rx: PI / 2, seg: 24, flat: 1 }); p.sign(0, .25, .12, svg(ART[k]), { w: 1.4, h: 1.4 }); }, x, 0, hz + 3, { shadow: false }); G.sfx('star'); return b.move(x, y, hz + 3, 700); }, show = async (a, z) => { for (let i = a; i <= z; i++) { await badge(i); await m.nap(350); } };
    await Promise.all([m.say(T.on1), show(0, 2)]); await Promise.all([m.say(T.on2), show(3, 4)]);
    m.play('cheer', 1500).catch(() => {}); const d = C.who('nhospital'); if (d) d.anim = 'cheer'; await Promise.all([tho.move(hx - 1.4, 0, hz + 4.6, 800, 1.8), star.move(land[0], 0, land[1], 900, 2)]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => [...new Set([...Object.values(T), ...[USE, WHY, SYM[1], SYM[2], AWAKE].flatMap(Object.values), ...[...TRY1, ...TRY2, ...TRY3.flat()].map(t => t[1]), ...GET.slice(1).flatMap(g => [...g.ask, g.why, ...g.ok.map(x => x[1]), ...g.no.map(x => x[1])]), ...BOX.slice(2).flat().flatMap(b => [...b.c, ...b.o.map(x => x[1])]), ...SND.flatMap(s => [keu(s), tieng(s)]), ...Object.values(WHO).flatMap(w => [w.see, w.hear, w.ex]), ...['r', 'b'].flatMap(v => [clue.h(v), has.h(v)]), ...[true, false].flatMap(v => [clue.c(v), clue.f(v), has.c(v), has.f(v)])])];

  C.mission({ id: 'taimat', kid: 'bum', area: 'kh', skill: 'kh.giacquan', title: 'Bác sĩ nhí và chiếc mũi ngứa', icon: '🩺', giver: 'nhospital', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Bác soát vé và bạn Rùa": tàu hai tầng mười ghế (mức 3: hai toa, hai mươi ghế). Khách lên rồi xuống ở từng ga, bé tính trong toa còn mấy bạn, lái tàu qua ba ga.
// Bạn Rùa đi ra cửa từ ga đầu mà tới ga cuối vẫn chưa tới nơi. Bé lắp bánh cho giày trượt, thế là Rùa phóng vèo vào bụi hoa.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, N = G.NUM, INK = '#2b2140', CREAM = '#fff6e2', YEL = '#ffd23f', CORAL = '#ff6f61', MINT = '#8a63d8', NAVY = '#34406b', cap = s => s[0].toUpperCase() + s.slice(1), hyp = Math.hypot;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = l => l[rnd(0, l.length - 1)], some = (l, n) => G.shuffle(l).slice(0, n), range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

  // ---------- câu nói
  const S = {
    ghe: (n, a) => `Tàu có ${N[n]} ghế. ${cap(N[a])} bạn ngồi rồi.`, moi: g => `Con mời ${N[g]} bạn.`, tru: (n, b) => `${cap(N[n])} bớt ${N[b]} còn ${N[n - b]}.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`,
    co: n => `Trong tàu có ${N[n]} bạn.`, xuong: b => `Ga này có ${N[b]} bạn xuống. Con mời các bạn nhé.`, con: r => `Con mời khách xuống, sao cho còn đúng ${N[r]} bạn.`, daXuong: k => (k ? `Con mới mời ${N[k]} bạn xuống.` : 'Con chưa mời bạn nào xuống.'), dang: r => `Trong tàu đang còn ${N[r]} bạn.`, can: r => `Mình cần còn đúng ${N[r]} bạn.`, canXuong: b => `Ga này có ${N[b]} bạn xuống.`,
    vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`,
    vua: b => `${cap(N[b])} bạn vừa xuống ga.`, vuaLen: c => `Rồi ${N[c]} bạn mới lên.`, neu: (v, b) => `Nếu còn ${N[v]}, thêm ${N[b]} là ${N[v + b]}.`, dau: n => `Mà lúc đầu tàu có ${N[n]} bạn.`, dem: (n, b) => b === 1 ? `Con bớt một bạn, còn ${N[n - 1]} bạn.` : `Con bớt từng bạn một: ${range(1, b).map(i => N[n - i]).join(', ')}.`, quen: c => `Con quên ${N[c]} bạn mới lên rồi.`,
    nhat: r => `Con nhặt các vé tính ra ${N[r]} nhé.`, canVe: r => `Mình tìm vé tính ra ${N[r]} cơ.`, moiLan: b => (b === 1 ? 'Mỗi lần có một bạn xuống.' : `Mỗi lần có ${N[b]} bạn xuống.`), so: v => `Con chọn số ${N[v]}.`,
    giay: (n, h) => `Giày cần ${N[n]} bánh xe. Rùa mới có ${N[h]} bánh.`, canBanh: n => `Mà giày cần đúng ${N[n]} bánh xe.`,
  };
  const T = {
    moiDu: 'Con soát vé, mời thêm khách cho đầy ghế nhé.', thieu: 'Vẫn còn ghế trống kìa con.', thua: 'Vậy là có bạn không có ghế ngồi.',
    ga1: 'Tu tu! Con lái tàu tới Công Viên nhé.', ga2: 'Ga tiếp theo là Chợ Trái Cây!', ga3: 'Ga cuối cùng là Thuỷ Cung!', len: 'Con lên lái tàu nhé.', len2: 'Tàu chạy tiếp thôi con!', len3: 'Khách lên khách xuống xong rồi. Mình đi tiếp nhé!',
    nua: 'Con mời thêm bạn xuống nhé.', bot: 'Con mời ít bạn xuống hơn nhé.', may: 'Trong tàu còn mấy bạn?', gio: 'Vù vù! Gió thổi bay hết vé rồi!',
    rua1: 'Tớ xuống ga cuối. Tớ đi ra cửa từ bây giờ cho kịp!', rua2: 'Tớ đi được một ghế rồi đó!', sen: 'Rùa ơi, tớ là ốc sên mà còn nhanh hơn cậu!', theo: 'Con đi theo số bạn còn lại trong tàu nhé.', theo3: 'Con đi theo số bạn còn lại. Coi chừng số lạ nhé.', con1: 'Chỉ còn một bạn thôi. Ai thế nhỉ?', rua3: 'Tớ đây! Tớ vẫn đang đi ra cửa nè!',
    tu: 'Rùa cần giày trượt! Con lại chỗ mấy chiếc giày nhé.', du: 'Con nhặt thêm bánh cho vừa đủ nhé.', veo: 'Vèo! Tớ là tia chớp đây!', phanh: 'Ôi! Phanh ở đâu thế, Rùa ơi?', hoa: 'Ở trong bụi hoa nè! Vui quá, cho tớ trượt nữa!',
  };
  const story = h => [`${h} ơi, tàu hai tầng sắp chạy rồi!`, 'Con làm bác soát vé, rồi lái tàu luôn nhé?'], end = 'Khách nào cũng về tới nơi. Cám ơn bác soát vé tí hon!';

  // ---------- khách: tám loài, mỗi bạn một kiểu mũ. Vẽ quanh chân, mặt nhìn về +z
  const KIND = { meo: ['#ffa94d', 'tri'], gau: ['#a8744a', 'round'], ech: ['#79d35f', 'top'], heo: ['#ffa9bf', 'tri'], tho: ['#fbf3ee', 'long'], canhcut: ['#3d4a7a', ''], ga: ['#ffe05a', ''], koala: ['#a9b3c6', 'big'] }, KS = Object.keys(KIND), SHIRT = ['#ff8fb0', '#5b9bff', '#ffd23f', '#b48cff', '#57c26a', '#ff8a4c'];
  const guest = (p, k, i = 0) => {
    const [fur, ear] = KIND[k], sh = SHIRT[(i * 5 + k.length) % 6]; p.cyl(0, .08, 0, .42, .62, sh, { r2: .28, seg: 9 });
    for (const s of [-1, 1]) { p.ball(s * .2, .08, .2, .15, k === 'ga' || k === 'canhcut' ? '#ff9f43' : fur, { seg: 6, sy: .6, sz: 1.3 }); p.ball(s * .4, .42, .1, .13, fur, { seg: 6, sy: 1.5, rz: s * .35 }); }
    p.ball(0, 1.02, 0, .46, fur, { seg: 11, sy: .95 }); if (k === 'canhcut') for (const s of [-1, 1]) p.ball(s * .16, 1.02, .16, .32, '#ffffff', { seg: 8 });
    if (k === 'ga' || k === 'canhcut') p.cone(0, .95, .4, .13, .28, '#ff8a2b', { rx: PI / 2, seg: 6 }); else { p.ball(0, .9, .36, .2, k === 'heo' ? '#ff7f9f' : '#fff3df', { seg: 8, sy: .72, sz: .7 }); p.ball(0, .95, .52, k === 'koala' ? .11 : .06, INK, { seg: 6, sy: k === 'koala' ? 1.4 : 1 }); }
    for (const s of [-1, 1]) {
      const ey = ear === 'top' ? 1.42 : 1.12, ez = ear === 'top' ? .22 : .42; if (ear === 'top') p.ball(s * .22, 1.4, .1, .18, fur, { seg: 7 }); p.ball(s * .18, ey, ez, .075, INK, { seg: 7 }); p.ball(s * .18 + .025, ey + .03, ez + .06, .026, '#ffffff', { seg: 4 }); p.ball(s * .32, .95, .32, .075, '#ff9fb2', { seg: 5, sz: .4 });
      if (ear === 'tri') p.cone(s * .3, 1.32, 0, .18, .34, fur, { seg: 4, rz: -s * .3 }); if (ear === 'round') p.ball(s * .34, 1.38, 0, .17, fur, { seg: 7 }); if (ear === 'big') { p.ball(s * .46, 1.24, 0, .25, fur, { seg: 8, sz: .5 }); p.ball(s * .46, 1.24, .08, .15, '#ffd0dc', { seg: 7, sz: .5 }); } if (ear === 'long') { p.ball(s * .17, 1.56, 0, .13, fur, { seg: 7, sy: 2.1, rz: -s * .2 }); p.ball(s * .17, 1.56, .08, .065, '#ffb3c4', { seg: 5, sy: 2.9, rz: -s * .2 }); }
    }
    const h = i % 4, c = SHIRT[(i * 7 + 3) % 6]; if (ear === 'long' || ear === 'top') { if (h % 2) for (const s of [-1, 1]) p.cone(s * .14, .66, .32, .12, .22, c, { seg: 6, rz: s * PI / 2 }); return; }
    if (h === 0) { p.cyl(0, 1.38, 0, .52, .05, '#f0cf7a', { seg: 12 }); p.cyl(0, 1.4, 0, .3, .24, '#f0cf7a', { seg: 10, r2: .24 }); p.cyl(0, 1.41, 0, .315, .08, c, { seg: 10 }); } if (h === 1) { p.ball(0, 1.34, -.02, .36, c, { seg: 9, sy: .7 }); p.ball(0, 1.64, 0, .11, '#ffffff', { seg: 6 }); } if (h === 2) for (const s of [-1, 1]) p.cone(s * .13, 1.5, .1, .14, .24, c, { seg: 6, rz: s * PI / 2 });
  };

  // ---------- bạn Rùa (kính tròn, khăn đỏ, mai xanh hoa vàng) và Ốc Sên
  const SKIN = '#a5dc6a', SHELL = '#2f8f5b', PLATE = '#ffd95e';
  const ruaHead = (p, x, y, z, s = 1, lid = .5) => p.at(x, y, z, 0, q => { q.ball(0, 0, 0, .46, SKIN, { seg: 14, sy: .92 }); for (const e of [-1, 1]) { q.ball(e * .19, .12, .38, .12, '#ffffff', { seg: 8, sz: .6 }); q.ball(e * .19, .1, .45, .065, INK, { seg: 7 }); q.ball(e * .19, .12 + lid * .12, .4, .135, '#86bf4f', { seg: 8, sy: .55, sz: .7 }); q.ring(e * .2, .11, .48, .17, .028, INK, { seg: 14 }); q.ball(e * .34, -.1, .3, .09, '#ff9fb2', { seg: 6, sz: .4 }); } q.box(0, .1, .5, .1, .03, .03, INK); q.box(0, -.2, .42, .26, .045, .05, '#4d7a2c'); }, s);
  const shellTop = p => { p.ball(0, 0, 0, 1, SHELL, { seg: 18, sy: .8 }); p.cyl(0, -.12, 0, 1.08, .2, '#f3c06a', { seg: 20 }); const tile = (a, e, r) => p.ball(Math.sin(a) * Math.cos(e) * .93, Math.sin(e) * .73, Math.cos(a) * Math.cos(e) * .93, r, PLATE, { seg: 6, sy: .5 }); p.ball(0, .76, 0, .3, PLATE, { seg: 6, sy: .25 }); for (let i = 0; i < 6; i++) tile(i * PI / 3, .55, .22); };
  const ruaSit = p => { p.at(0, .62, -.16, 0, q => q.ball(0, 0, 0, .62, SHELL, { seg: 14, sz: .7 })); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.ball(Math.sin(a) * .55, .62 + Math.cos(a) * .55, -.08, .13, PLATE, { seg: 6 }); } p.ball(0, .55, .12, .42, '#ffeeb0', { seg: 11, sy: 1.1, sz: .7 }); for (const s of [-1, 1]) { p.ball(s * .27, .1, .28, .17, SKIN, { seg: 7, sy: .6, sz: 1.4 }); p.ball(s * .52, .55, .2, .15, SKIN, { seg: 7, sy: 1.5, rz: s * .5 }); } p.cyl(0, .92, .06, .34, .17, CORAL, { seg: 10 }); p.box(.2, .5, .42, .17, .46, .07, CORAL); ruaHead(p, 0, 1.32, .1, 1); };
  const boot = (p, k, has = k) => { p.soft(0, .34, .06, .5, .3, .84, CORAL, { b: .1 }); p.cyl(0, .5, -.1, .23, .32, CORAL, { seg: 9 }); p.cyl(0, .76, -.1, .27, .1, '#ffffff', { seg: 9 }); p.box(0, .27, .06, .2, .1, .9, '#c9d2e0'); range(0, k - 1).forEach(i => { const z = .06 + (i - (k - 1) / 2) * .33; if (i < has) wheelie(p, 0, .16, z, .16); }); };
  const wheelie = (p, x, y, z, r, ry = 0) => p.at(x, y, z, ry, q => { q.cyl(-r * .45, 0, 0, r, r * .9, '#3f7bff', { rz: -PI / 2, seg: 14 }); q.cyl(-r * .5, 0, 0, r * .5, r, YEL, { rz: -PI / 2, seg: 9 }); });
  const ruaRun = k => p => { p.at(0, 1.12, -.1, 0, shellTop); p.cyl(0, .82, -.1, .82, .2, '#ffeeb0', { seg: 14 }); for (const x of [-.55, .55]) for (const z of [-.62, .5]) { p.cyl(x, .55, z, .2, .45, SKIN, { seg: 8 }); p.at(x, 0, z + .1, 0, q => boot(q, k), .85); } p.cyl(0, 1.15, .85, .26, .6, SKIN, { rx: .7, seg: 9 }); p.cyl(0, 1.32, 1.02, .34, .15, CORAL, { rx: .7, seg: 10 }); p.box(.3, 1.2, .35, .16, .1, .9, CORAL, { ry: -.3 }); ruaHead(p, 0, 1.78, 1.25, 1.15, -.6); p.cone(0, .9, -1.35, .13, .4, SKIN, { seg: 6, rx: -PI / 2 }); };
  const snail = p => { p.ball(0, .22, 0, .3, '#ffcf9a', { seg: 9, sy: .7, sx: 1, sz: 2.8 }); p.cyl(0, .2, .62, .2, .62, '#ffcf9a', { seg: 8, r2: .22 }); p.ball(0, .92, .66, .3, '#ffcf9a', { seg: 10 }); for (const s of [-1, 1]) { p.cyl(s * .14, 1.1, .68, .045, .42, '#ffcf9a', { seg: 5 }); p.ball(s * .14, 1.58, .7, .12, '#ffffff', { seg: 7 }); p.ball(s * .14, 1.58, .8, .06, INK, { seg: 6 }); p.ball(s * .19, .86, .9, .07, '#ff9fb2', { seg: 5, sz: .4 }); } p.box(0, .82, .95, .16, .04, .04, '#a8434f'); p.cyl(-.3, .85, -.15, .72, .6, '#ff8fb0', { rz: -PI / 2, seg: 18 }); for (const s of [-1, 1]) { p.cyl(s * .33 - .02, .85, -.15, .5, .05, '#ffd0de', { rz: -PI / 2, seg: 16 }); p.cyl(s * .36 - .02, .85, -.15, .28, .05, '#ff5d86', { rz: -PI / 2, seg: 14 }); } };

  // ---------- tàu: đầu tàu điện vàng mui trần, toa hai tầng mở mặt. Đầu hướng +z
  const HEAD = 4.6, rim = (p, x, z, r) => { p.cyl(x - .12, r, z, r, .24, INK, { rz: -PI / 2, seg: 13 }); p.cyl(x + (x > 0 ? .08 : -.18), r, z, r * .55, .1, YEL, { rz: -PI / 2, seg: 9 }); };
  const engine = (p, wheel) => {
    p.box(0, .42, 0, 2, .3, 4.5, NAVY); p.cyl(0, 1.55, -.15, .88, 2.1, YEL, { rx: PI / 2, seg: 18 }); for (const z of [.2, 1.1]) p.cyl(0, 1.55, z, .92, .15, CORAL, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.55, 1.92, .95, .2, NAVY, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.55, 2.1, .74, .08, CREAM, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.55, 2.16, .34, .12, '#ffb52e', { rx: PI / 2, seg: 14 }); p.cyl(0, 1.55, 2.24, .22, .08, '#fffbd6', { rx: PI / 2, seg: 12 });
    p.cyl(0, 2.3, 1.45, .27, .55, NAVY, { seg: 10 }); p.cyl(0, 2.8, 1.45, .32, .45, CORAL, { r2: .6, seg: 14 }); p.cyl(0, 3.22, 1.45, .64, .1, YEL, { seg: 14 }); p.cyl(0, 2.35, .62, .05, .3, NAVY, { seg: 5 }); p.cone(0, 2.45, .62, .3, .46, '#ffb52e', { seg: 10 });
    p.box(0, .72, .95, 2.1, .16, 2.5, CORAL); p.box(0, .72, -.3, 2.1, 1.15, .16, CORAL); p.box(0, 1.85, -.3, 2.2, .12, .26, YEL); for (const s of [-1, 1]) { p.soft(s * 1, .72, -1.25, .2, 1, 1.95, CORAL, { b: .08 }); p.box(s * 1, 1.7, -1.25, .28, .12, 2.05, YEL); } p.soft(0, .72, -2.15, 2.1, 1.05, .2, CORAL, { b: .08 });
    for (let i = -2; i <= 2; i++) p.box(i * .42, .12, 2.5 - Math.abs(i) * .1, .22, .62, .16, i % 2 ? CREAM : CORAL, { rx: -.45 }); p.box(0, .62, 2.3, 2, .16, .3, NAVY);
    for (const s of [-1, 1]) for (const z of [1.5, .1, -1.35]) wheel(s * 1, z, .5, YEL);
  };
  const engineProp = p => engine(p, (x, z, r) => rim(p, x, z, r));
  C.car({ id: 'tauhaitang', name: 'Tàu hai tầng của con', icon: '🚋', speed: 15, seat: [0, .5, -.4], seat2: [0, .5, -1.4], build: engine });
  const F0 = .72, F1 = 2.94;                                              // cao độ hai sàn
  const SEAT = '#efe6ff';
  const deck = (pit, len) => p => {
    p.box(0, .4, 0, 1.9, .28, len, NAVY); for (const z of [-len / 2 + 1, len / 2 - 1]) for (const s of [-1, 1]) rim(p, s, z, .44); p.box(0, .45, len / 2 + .2, .2, .16, .6, NAVY);
    p.box(0, .6, 0, 2.3, .14, len, MINT); p.box(1.02, .6, 0, .16, 3.25, len, MINT); p.box(.92, .8, 0, .06, 1.35, len - .3, '#cdb8f7'); p.box(0, F1 - .24, 0, 2.3, .22, len, MINT); p.box(-1.16, F1 - .26, 0, .06, .28, len + .04, YEL); p.box(-1.16, .56, 0, .06, .2, len + .04, YEL);
    for (const s of [-1, 1]) { p.box(0, .6, s * (len / 2 - .06), 2.3, 3.2, .14, MINT); p.box(0, 1.1, s * (len / 2 + .02), 1.3, .75, .04, '#bdeeff'); p.box(-1.1, .6, s * (len / 2 - .08), .14, 3.32, .18, CREAM); } p.box(1.02, 3.82, 0, .24, .12, len + .06, CREAM);
    for (let i = 0; i < 5; i++) { const z = (i - 2) * pit; for (const y of [F0, F1 - .02]) { p.soft(.1, y, z, .8, .18, pit * .76, SEAT, { b: .06 }); p.soft(.56, y + .1, z, .18, .72, pit * .76, SEAT, { b: .06 }); p.disc(-.2, z, .2, '#ffffff', y + .2, { seg: 9 }); } if (i < 4) p.box(-1.06, .7, z + pit / 2, .08, 2, .08, CREAM); p.box(1.12, 1.25, z, .04, .75, pit * .6, '#bdeeff'); }
  };
  // bạt sọc phủ kín cả toa, có dấu hỏi to
  const tent = len => p => { const n = Math.round(len / .8), w = (len + .4) / n; for (let i = 0; i < n; i++) p.box(0, .35, -len / 2 - .2 + w * (i + .5), 2.75, 4.55, w, i % 2 ? CREAM : CORAL, { flat: 1 }); p.soft(0, 4.85, 0, 2.95, .3, len + .6, YEL, { b: .12 }); for (let i = 0; i < n; i++) p.ball(-1.4, 4.8, -len / 2 - .2 + w * (i + .5), .2, YEL, { seg: 6 }); p.cyl(-1.35, 2.5, 0, 1.15, .1, '#ffffff', { rz: PI / 2, seg: 22 }); p.sign(-1.5, 1.45, 0, '?', { w: 2, h: 2, ry: -PI / 2, bg: 'none', fg: '#ee4b40', board: false }); };
  const rails = p => { p.slab(0, 0, 23, 2.8, '#d9c7a8', .05); for (let i = 0; i < 16; i++) p.box(-11 + i * 1.47, 0, 0, .5, .1, 2.5, '#a56a42'); for (const s of [-1, 1]) p.box(0, .06, s * .95, 23, .1, .16, '#aebbd0'); };
  const plate = (t, c) => p => { p.cyl(0, 0, 0, .13, 4, NAVY, { seg: 8 }); p.cyl(0, 0, 0, .45, .16, CREAM, { seg: 10 }); p.sign(0, 2.5, .24, t, { w: 2.7, h: 1.25, bg: c, fg: '#ffffff', frame: YEL }); p.ball(0, 4.1, 0, .22, YEL, { seg: 8 }); };
  const bush = p => { for (const [x, y, z, r] of [[0, .7, 0, 1.15], [-1.1, .5, .1, .85], [1.1, .5, .1, .85], [0, .5, .8, .8], [.5, 1.2, -.4, .8]]) p.ball(x, y, z, r, '#57b84a', { seg: 10 }); for (let i = 0; i < 15; i++) { const a = i * 2.4, e = .25 + (i % 5) * .28, x = Math.sin(a) * Math.cos(e) * 1.6, z = Math.cos(a) * Math.cos(e) * 1.35, y = .55 + Math.sin(e) * 1.25; p.ball(x, y, z, .24, ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff'][i % 4], { seg: 7 }); p.ball(x * 1.08, y + .06, z * 1.1, .1, '#ff9f1c', { seg: 5 }); } };
  const daisy = (p, x, y, z, c) => { for (let i = 0; i < 6; i++) p.ball(x + Math.cos(i * 1.047) * .15, y + Math.sin(i * 1.047) * .15, z, .11, c, { seg: 6, sz: .5 }); p.ball(x, y, z + .05, .1, '#ff9f1c', { seg: 6 }); };

  // ---------- hình phẳng trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, ticket = (t, w = 156) => `<svg viewBox="0 0 176 84" style="width:${w}px;height:${Math.round(w * 84 / 176)}px;display:block"><path d="M12 5H164Q171 5 171 12V30A12 12 0 0 0 171 54V72Q171 79 164 79H12Q5 79 5 72V54A12 12 0 0 0 5 30V12Q5 5 12 5Z" fill="#ffe48a" ${st}/><path d="M140 10V74" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/><text x="74" y="58" text-anchor="middle" font-size="46" font-weight="900" fill="${INK}" font-family="Baloo 2,Nunito,Arial">${t}</text><circle cx="155" cy="42" r="6" fill="${CORAL}"/></svg>`;
  const faces = n => `<div style="display:grid;grid-template-columns:repeat(5,auto);gap:3px;margin-top:4px">${range(1, n).map(() => '<i style="width:21px;height:21px;border-radius:50%;background:#ff6f61;border:3px solid #2b2140;box-sizing:border-box"></i>').join('')}</div>`;

  // ---------- quà để lại phố: tượng Rùa trượt giày ở Thuỷ Cung
  let gift = null; const leaveGift = () => { if (gift) return; const p = new C.Paint(); p.cyl(0, 0, 0, 1.7, .5, CREAM, { seg: 18 }); p.cyl(0, .5, 0, 1.5, .12, YEL, { seg: 18 }); p.at(0, .6, 0, 0, ruaRun(2), .85); p.sign(0, .06, 1.72, 'GA RÙA', { w: 2, h: .5, bg: CORAL, fg: '#ffffff', board: false }); const g = p.mesh(), b = C.blocks.aqua; g.position.set(b.x + 13, .14, b.z + 9); g.rotation.y = -.35; C.scene.add(g); gift = g; };

  // ---------- điểm cách đầu tàu một quãng d, đi ngược theo vết đã chạy
  const back = (h, d) => { for (let i = 1; i < h.length; i++) { const a = h[i - 1], b = h[i], L = hyp(b.x - a.x, b.z - a.z); if (L >= d && L > 0) return { x: a.x + (b.x - a.x) * d / L, z: a.z + (b.z - a.z) * d / L }; d -= L; } return h[h.length - 1]; };
  const along = (pts, s) => { const h = [pts[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = hyp(b.x - a.x, b.z - a.z); if (s <= L) { h.unshift({ x: a.x + (b.x - a.x) * s / L, z: a.z + (b.z - a.z) * s / L }); break; } h.unshift(b); s -= L; } return h; };
  const len = pts => pts.slice(1).reduce((s, b, i) => s + hyp(b.x - pts[i].x, b.z - pts[i].z), 0);

  async function steps(m, lv) {
    const P = C.player, W = C.W, big = lv === 3, L1 = lv === 1, bac = m.npc('ntrain'), CARS = big ? 2 : 1, SEATS = CARS * 10, PIT = big ? 1.3 : 1.7, LEN = PIT * 5 + .3, GS = big ? .92 : 1.14, HX = big ? 8.2 : 4.6, TZ = .7; let cnt = rnd(0, 7), B = null, eng = null, hist = null, drive = false, props = [];
    m.clean(() => { bac.hidden = false; bac.x = bac.home.x; bac.z = bac.home.z; bac.yaw = bac.home.yaw; });
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); C.pal.spot = null; }, hold = () => { if (!P.frozen) C.freeze(true); }, newKind = () => { const i = cnt++; return { k: KS[i % 8], i }; };

    // ---- đoàn tàu
    const head = m.prop(engineProp, 0, 0, 0, { shadow: false }), cars = range(0, CARS - 1).map(i => ({ r: m.prop(deck(PIT, LEN), 0, 0, 0, { shadow: false }), s: HEAD / 2 + .35 + (LEN + .35) * i, x: 0, z: 0, yaw: 0 })), riders = [];
    const pose = h => { hist = h; const f = back(h, 1.6); head.g.position.set(h[0].x, .14, h[0].z); head.g.rotation.y = Math.atan2(h[0].x - f.x, h[0].z - f.z); for (const c of cars) { const a = back(h, c.s), b = back(h, c.s + LEN); c.x = (a.x + b.x) / 2; c.z = (a.z + b.z) / 2; c.yaw = Math.atan2(a.x - b.x, a.z - b.z); c.r.g.position.set(c.x, .14, c.z); c.r.g.rotation.y = c.yaw; } sit(); };
    const sit = () => { for (const g of riders) if (g.seat != null && !g.busy) { const q = seatAt(g.seat); g.r.g.position.set(q.x, q.y + Math.abs(Math.sin(C.now * (drive ? 7 : 2.6) + g.seat * 1.3)) * .05, q.z); g.r.g.rotation.y = q.yaw; } };
    const seatAt = n => { const c = cars[Math.floor(n / 10)], j = n % 10, lx = -.28, lz = (j % 5 - 2) * PIT, s = Math.sin(c.yaw), k = Math.cos(c.yaw); return { x: c.x + lx * k + lz * s, y: .14 + (j < 5 ? F0 : F1) + .12, z: c.z - lx * s + lz * k, yaw: c.yaw - PI / 2 }; };
    const xa = { dist: 23, pitch: .7, y: 2.4 };          // máy quay lúc lái: nhà che tàu thì ngẩng cao dần
    const tick = () => {
      if (drive) xa.pitch = [.7, .9, 1.1].find(a => C.openYaw(P.x, P.z, 23 * Math.cos(a), C.view.yaw, a) === C.view.yaw) || 1.3;
      if (drive && P.car) { const h = hist[0], d = hyp(P.x - h.x, P.z - h.z); if (d > 9) hist = [{ x: P.x, z: P.z }, { x: P.x - Math.sin(P.yaw) * 60, z: P.z - Math.cos(P.yaw) * 60 }]; else if (d > .35) { hist.unshift({ x: P.x, z: P.z }); if (hist.length > 200) hist.length = 200; } pose([{ x: P.x, z: P.z }, ...hist].slice(0, 201)); hist = hist.slice(1); }
      sit();
    };
    W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
    const add = (seat, at, kind) => { const w = kind || newKind(), g = { ...w, seat, r: m.prop(w.rua ? ruaSit : p => guest(p, w.k, w.i), at ? at.x : 0, at ? at.y || 0 : 0, at ? at.z : 0, { s: w.rua ? GS * .93 : GS, shadow: false }) }; riders.push(g); return g; };
    const fly = async (g, q, ms = 420, arc = 1.6) => { g.busy = true; const a = g.r.g.position.clone(), y0 = g.r.g.rotation.y; await m.tween(ms, u => { g.r.g.position.set(a.x + (q.x - a.x) * u, a.y + (q.y - a.y) * u + Math.sin(u * PI) * arc, a.z + (q.z - a.z) * u); g.r.g.rotation.y = y0 + ((q.yaw || 0) - y0) * u; }); g.busy = false; };
    const seated = () => riders.filter(g => g.seat != null), gapSeat = () => range(0, SEATS - 1).find(n => !riders.some(g => g.seat === n)), out = [];
    const board = async (g, ms) => { const n = gapSeat(), q = seatAt(n); g.busy = true; await fly(g, q, ms); g.seat = n; };
    const spot = i => ({ x: B.x + 10 - i * 1.5, y: .14, z: B.z + 3.7, yaw: 0 });
    const off = async (ms = 380) => { const g = seated().filter(x => !x.rua).sort((a, b) => b.seat - a.seat)[0]; if (!g) return; g.busy = true; g.seat = null; out.push(g); G.sfx('pop'); await fly(g, spot(out.length - 1), ms); };
    const again = async (ms = 320) => { const g = out.pop(); if (g) { G.sfx('pop'); await board(g, ms); } };
    const bye = async () => { const l = out.splice(0); await m.tween(600, u => l.forEach((g, i) => { g.r.g.position.y = .14 + Math.abs(Math.sin(u * 9 + i)) * .5; g.r.g.position.z = B.z + 3.7 + u * 1.5; g.r.g.scale.setScalar(GS * (1.001 - u)); })); l.forEach(g => { g.r.remove(); riders.splice(riders.indexOf(g), 1); }); };
    // chỉnh số khách cho đúng n (khi khách lên xuống lặt vặt)
    const setN = n => { while (seated().length > n) { const g = seated().filter(x => !x.rua).sort((a, b) => b.seat - a.seat)[0]; g.r.remove(); riders.splice(riders.indexOf(g), 1); } while (seated().length < n) add(gapSeat()); };
    let tents = []; const cover = async on => { if (on) { tents = cars.map(c => m.prop(tent(LEN), c.x, 0, c.z, { ry: c.yaw, shadow: false })); await m.tween(700, u => tents.forEach(t => { t.g.position.y = .14 + (1 - u) * 9; })); G.sfx('pop'); } else { const l = tents; tents = []; await m.tween(600, u => l.forEach(t => { t.g.position.y = .14 + u * 12; })); l.forEach(t => t.remove()); } };

    // ---- ga: đường ray, biển tên, tàu chạy từ đường vào sân rồi dừng ngang trước mặt bé
    const view = (o = {}) => ({ x: B.x + (big ? 0 : .3), z: B.z + 4.6, y: 1.8, yaw: 0, dist: 19.5, pitch: .52, ...o });
    const lay = (id, t, c) => { props.splice(0).forEach(x => x.remove()); B = C.blocks[id]; m.at = { x: B.x, z: B.z + 10.5 }; props = [m.prop(rails, B.x, 0, B.z + TZ, { shadow: false }), m.prop(plate(t, c), B.x - 11.5, 0, B.z + 2.6, { shadow: false })]; bac.x = B.x - 12.8; bac.z = B.z + 9.4; bac.yaw = 1; };
    const come = async () => { const x = B.x - 9.6, z = B.z + TZ, pts = [{ x, z: B.z + 80 }, { x, z: B.z + 24 }, { x, z: z + 3 }, { x: x + .9, z: z + .9 }, { x: x + 3, z }, { x: B.x + HX, z }], L = len(pts); await m.tween(2100, u => pose(along(pts, 56 + (L - 56) * u))); };
    const go = async (id, t, c, say, lift) => {
      hold(); const x0 = B.x + 9.6, z0 = B.z + 6.5, z = B.z + TZ, pts = [{ x: B.x + HX - 60, z }, { x: B.x + HX, z }, { x: x0 - 1.4, z }, { x: x0, z: z + 2 }, { x: x0, z: z0 }], L = len(pts); m.shot(view());
      const mv = m.tween(1100, u => pose(along(pts, 60 + (L - 60) * u))); const w = m.walk(x0 - 4, z0 + 4); await Promise.all([mv, w]); free(); head.g.visible = false; bac.hidden = true;
      const rd = m.ride('tauhaitang', { at: { x: x0, z: z0 }, say: lift }); await rd; eng = P.car; drive = true; m.shot(xa); lay(id, t, c); await m.go({ x: B.x - 7, z: B.z + 23 }, { say, icon: '🚉', r: 5.5 });
      hold(); drive = false; m.shot(view()); m.unride(); W.garage = W.garage.filter(q => q !== eng); C.unshadow(eng.g); C.scene.remove(eng.g); head.g.visible = true; bac.hidden = false; const w2 = m.walk(B.x + 1, B.z + 14); w2.catch(() => {}); await come(); await w2;
    };

    // ===== Nhà Ga: 1. mời khách cho đầy ghế
    const T0 = SEATS, inv = L1 ? rnd(2, 3) : lv === 2 ? rnd(3, 4) : rnd(3, 5), a0 = T0 - inv; lay('train', 'NHÀ GA', NAVY); pose([{ x: B.x + HX, z: B.z + TZ }, { x: B.x + HX - 60, z: B.z + TZ }]); add(0, null, { rua: true }); setN(a0);
    await m.go({ x: B.x, z: B.z + 11 }, { icon: '🚋' });
    await m.count({ key: `ghe-${T0}-${a0}`, label: `${T0} ghế, ${a0} bạn: còn mấy ghế trống`, n: inv, item: { icon: '🎫', build: p => { const w = newKind(); p.at(0, 0, 0, 0, q => guest(q, w.k, w.i), 1.15); } }, ask: a => m.say(a ? [S.ghe(T0, a0), T.moiDu] : [S.ghe(T0, a0), T.moiDu]),
      explain: g => (g < inv ? [S.moi(g), S.them(a0, g), T.thieu] : [S.moi(g), T.thua]), brief: () => S.tru(T0, a0), after: async () => { const w = range(1, inv).map(async i => { await m.nap(i * 230); const g = add(null, { x: P.x + (i - 2) * .8, z: P.z - 1.2 }); G.sfx('pop'); const n = gapSeat(); g.seat = n; await fly(g, seatAt(n), 700, 3); }); await Promise.all([...w, m.say([S.tru(T0, a0), S.vi(a0, inv)])]); } });

    // ===== Công Viên: 2. mời đúng số khách xuống
    await go('park', 'GA 1', '#57b84a', T.ga1, T.len);
    const b1 = L1 ? rnd(2, 3) : lv === 2 ? rnd(3, 4) : rnd(6, 7), r1 = T0 - b1; let run = Promise.resolve(); const line = f => { run = run.then(f); run.catch(() => {}); return run; }; const offN = async (n, fast) => { for (let i = 0; i < n; i++) await off(fast ? 160 : 420); };
    await m.make({ key: L1 ? `xuong-${T0}-${b1}` : `con-${T0}-${r1}`, label: L1 ? `${T0} − ${b1}` : `${T0} − ? = ${r1}`,
      build: a => { a.pad(-5, .5, '👋<small>1</small>', () => line(() => off(300)), { color: '#ffd97a', y: 2 }); if (big) a.pad(0, .5, '👋<small>5</small>', () => line(async () => { for (let i = 0; i < 5; i++) await off(150); }), { color: '#ffb98a', y: 2 }); a.pad(5, .5, '↩️', () => line(() => again()), { color: '#8fd3ff', y: 2 }); },
      check: () => seated().length === r1 || { r: seated().length }, reset: () => { line(async () => { while (out.length) await again(out.length > 4 ? 110 : 260); }); }, wrong: () => { line(() => offN(b1 - 1, true)); }, solve: fast => line(() => offN(b1, fast)),
      ask: L1 ? [S.co(T0), S.xuong(b1)] : [S.co(T0), S.con(r1)], explain: o => (L1 ? [S.daXuong(T0 - o.r), S.canXuong(b1), o.r > r1 ? T.nua : T.bot] : [S.dang(o.r), S.can(r1), o.r > r1 ? T.nua : T.bot]), brief: () => S.tru(T0, b1), after: async () => { await run; await m.say(S.tru(T0, b1)); } });
    // Rùa bắt đầu đi ra cửa: từ ghế một nhích sang ghế hai
    const rua = riders.find(g => g.rua), swap = async () => { const g = riders.find(x => x.seat === rua.seat + 1), a = rua.seat; if (!g) { rua.seat = a + 1; return; } g.busy = rua.busy = true; rua.seat = a + 1; g.seat = a; await Promise.all([fly(g, seatAt(a), 700, 1), fly(rua, seatAt(a + 1), 1300, .15)]); };
    const close = o => { hold(); C.pal.spot = { x: B.x + 10, z: B.z + 6 }; m.walk(B.x + 6.5, B.z + 6.5).catch(() => {}); const q = seatAt(rua.seat); m.shot({ x: q.x + 1.4, z: q.z + .6, y: 1.8, yaw: 0, dist: 8.5, pitch: .22, ...o }); };
    close(); const w1 = m.nap(900).then(() => m.tween(700, u => { rua.busy = true; const q = seatAt(rua.seat); rua.r.g.position.set(q.x, q.y + Math.sin(u * PI) * .35, q.z); rua.r.g.rotation.z = Math.sin(u * PI * 4) * .14; })).then(() => { rua.busy = false; rua.r.g.rotation.z = 0; }); await Promise.all([w1, m.say(T.rua1, 'rua')]); await bye();

    // ===== Chợ: 3. khách vừa xuống, trong tàu còn mấy bạn
    await go('market', 'GA 2', '#ff8a2b', T.ga2, T.len2);
    const b2 = L1 ? (r1 === 8 ? 4 : pick([3, 4])) : lv === 2 ? rnd(2, 3) : rnd(3, 5), c2 = big ? rnd(2, 3) : 0, r2 = r1 - b2 + c2, wrongs = big ? [r1 - b2, r2 + 1, r2 - 1] : [r2 + 1, r2 - 1, b2].filter((v, i, l) => v > 0 && v !== r2 && l.indexOf(v) === i), opts = big ? [r1 - b2, pick([r2 + 1, r2 - 1 === r1 - b2 ? r2 + 1 : r2 - 1])] : some(wrongs, 2);
    await m.choose({ key: big ? `con-${r1}-${b2}-${c2}` : `con-${r1}-${b2}`, label: big ? `${r1} − ${b2} + ${c2}` : `${r1} − ${b2}`, options: [r2, ...opts].map(v => ({ ok: v === r2, v, y: L1 ? 1.3 : 1.6, html: L1 ? `${v}${faces(v)}` : String(v) })), at: { x: B.x, z: B.z + 12.7 }, shot: { x: B.x, z: B.z + 7.5, y: 1.9, dist: 21, pitch: .62 },
      ask: async a => {
        if (a) return m.say([S.co(r1).replace('có', 'lúc đầu có'), S.vua(b2), ...(big ? [S.vuaLen(c2)] : []), T.may]);
        await Promise.all([m.say(S.co(r1)), L1 ? null : m.nap(700).then(() => cover(true))]); await Promise.all([m.say(S.vua(b2)), offN(b2)]);
        if (big) await Promise.all([m.say(S.vuaLen(c2)), (async () => { for (let i = 0; i < c2; i++) { const g = add(null, { x: B.x - 9 + i * 1.3, z: B.z + 4.2 }); g.busy = true; await m.nap(200); G.sfx('pop'); await board(g, 600); } })()]); await m.say(T.may);
      },
      explain: o => (big && o.v === r1 - b2 ? [S.so(o.v), S.quen(c2)] : big ? [S.so(o.v), S.dem(r1, b2), S.them(r1 - b2, c2)] : [S.neu(o.v, b2), S.dau(r1)]), brief: () => (big ? [S.tru(r1, b2), S.them(r1 - b2, c2)] : [S.dem(r1, b2), S.tru(r1, b2)]),
      after: async () => { if (tents.length) await cover(false); await m.say(big ? [S.tru(r1, b2), S.them(r1 - b2, c2)] : [S.tru(r1, b2), S.vi(r2, b2)]); } }); await bye();

    // ===== 4. (mức 2, 3) gió thổi bay vé: nhặt các vé có cùng kết quả
    if (!L1) {
      const top = big ? 19 : 10, all = r => range(1, big ? 7 : 6).filter(b => r + b <= top).map(b => [r + b, b]), good = some(all(r2), 3), bad = [...some(all(r2 + 1), 2), ...some(all(r2 - 1), 1)];
      hold(); m.shot(view({ z: B.z + 6 })); const paper = range(0, 9).map(i => m.prop(p => { p.box(0, 0, 0, 1.1, .06, .6, i % 2 ? '#ffe48a' : '#ffffff', { flat: 1 }); p.box(.3, .02, 0, .06, .06, .6, CORAL, { flat: 1 }); }, B.x - 8 + i, 2, B.z + 2.5, { shadow: false }));
      await Promise.all([m.say(T.gio), m.tween(1900, u => paper.forEach((t, i) => { t.g.position.set(B.x - 9 + i * .7 + u * (9 + i), 2 + Math.sin(u * 8 + i) * 1.3 + u * 2, B.z + 3 + i * .9 + Math.cos(u * 6 + i)); t.g.rotation.set(u * 9 + i, u * 6, u * 7); }))]); paper.forEach(t => t.remove());
      await m.collect({ spots: range(0, 5).map(i => ({ x: m.at.x + (i % 3 - 1) * 6 + (i < 3 ? -1 : 1) + Math.random() * 1.2 - .6, z: m.at.z + (i < 3 ? -4.2 : .2) + Math.random() - .5 })), key: `ve-${r2}`, label: `Vé tính ra ${r2}`, items: [...good.map(v => [v, true]), ...bad.map(v => [v, false])].map(([[n, b], ok]) => ({ ok, n, b, cls: 'item bare', html: ticket(`${n}−${b}`) })), ask: S.nhat(r2), explain: o => [S.tru(o.n, o.b), S.canVe(r2)], found: o => m.say(S.tru(o.n, o.b)) });
    }
    // ốc sên đi bộ vượt mặt Rùa
    close({ dist: 9.5 }); const q0 = seatAt(rua.seat), oc = m.prop(snail, q0.x - 5, 0, q0.z + 2.1, { ry: PI / 2, shadow: false }); swap().catch(() => {}); const mv = oc.move(q0.x + 6.5, 0, q0.z + 2.1, 4200); mv.catch(() => {}); await m.say(T.rua2, 'rua'); await m.say(T.sen, 'sen'); await mv; oc.remove();

    // ===== Thuỷ Cung: 5. mỗi lần xuống bằng ấy bạn, đi theo số bạn còn lại
    const [n5, k5, odd] = L1 ? [5, 1] : lv === 2 ? pick([[9, 2], [7, 2]]) : pick([[13, 3], [10, 3], [13, 4, 7], [16, 5, 8]]), seq = []; for (let v = n5 - k5; v > 0; v -= k5) seq.push(v); setN(n5);
    await go('aqua', 'GA 3', '#3f8fe8', T.ga3, T.len3);
    await m.order({ key: `bot-${n5}-${k5}`, label: `Từ ${n5}, mỗi lần bớt ${k5}`, gap: 5.4, at: { x: B.x, z: B.z + 12.7 }, shot: { x: B.x, z: B.z + 7.5, y: 1.9, dist: 21, pitch: .62 }, items: [...seq.map((v, i) => ({ v, pos: i, y: L1 ? 1.3 : 1.6, html: L1 ? `${v}${faces(v)}` : String(v) })), ...(odd ? [{ v: odd, y: 1.6, html: String(odd) }] : [])], ask: a => m.say(a ? [S.moiLan(k5), odd ? T.theo3 : T.theo] : [S.co(n5), S.moiLan(k5), odd ? T.theo3 : T.theo]),
      explain: (o, i) => [S.so(o.v), S.dang(n5 - i * k5), S.dem(n5 - i * k5, k5)], brief: (o, i) => S.tru(n5 - i * k5, k5), placed: async (o, i) => { const f = offN(k5, k5 > 2), s = m.say(S.tru(n5 - i * k5, k5)); await Promise.all([f, s]); await bye(); } });
    close({ dist: 9 }); await m.say(T.con1); G.sfx('pop'); await Promise.all([m.tween(900, u => { rua.busy = true; const q = seatAt(rua.seat); rua.r.g.position.set(q.x, q.y + Math.abs(Math.sin(u * 9)) * .4, q.z); }), m.say(T.rua3, 'rua')]); rua.busy = false; free();

    // ===== 6. giày trượt cho Rùa: lắp cho đủ bánh
    const per = lv, NW = per * 4, h6 = L1 ? rnd(1, 2) : lv === 2 ? rnd(3, 5) : rnd(7, 9), BS = 1.9, bx = i => B.x - 3 + i * 2.6, bz = B.z + 3.4, sock = j => ({ x: bx(Math.floor(j / per)) + (j % per - (per - 1) / 2) * .33 * BS + .06 * BS, y: .34 + .16 * BS, z: bz });
    await fly(rua, { x: B.x - 7, y: .14, z: B.z + 4, yaw: .3 }, 700); rua.seat = null; const shoes = range(0, 3).map(i => m.prop(p => { boot(p, per, 0); range(0, per - 1).forEach(j => { p.ring(.16, .16, .06 + (j - (per - 1) / 2) * .33, .13, .03, '#ffffff', { ry: PI / 2, seg: 12 }); }); }, bx(i), .2, bz, { ry: PI / 2, s: BS })), stand = m.prop(p => { p.soft(0, 0, 0, 11.4, .28, 2, '#8fd3ff', { b: .08 }); }, B.x + .9, 0, bz, { shadow: false }), put = [];
    const wheelAt = j => { const q = sock(j), w = m.prop(p => wheelie(p, 0, 0, 0, .17 * BS, PI / 2), q.x, q.y - .14, q.z + .1, { shadow: false }); put.push(w); return w; }; range(0, h6 - 1).forEach(wheelAt);
    await m.go({ x: B.x + 1, z: B.z + 9 }, { say: T.tu, icon: '🛼' });
    await m.count({ key: `banh-${NW}-${h6}`, label: `${h6} + ? = ${NW}`, n: NW - h6, item: { icon: '<svg viewBox="0 0 40 40" style="width:34px;height:34px"><circle cx="20" cy="20" r="16" fill="#3f7bff" stroke="#2b2140" stroke-width="4"/><circle cx="20" cy="20" r="6" fill="#ffd23f"/></svg>', build: p => wheelie(p, 0, .68, 0, .68, PI / 2) }, ask: [S.giay(NW, h6), T.du], explain: g => [S.them(h6, g), S.canBanh(NW)], brief: () => S.tru(NW, h6),
      after: async () => { const ws = range(h6, NW - 1).map((j, i) => { const w = wheelAt(j), q = sock(j), a = { x: P.x, y: 2.6, z: P.z }; return m.tween(500 + i * 170, u => { w.g.position.set(a.x + (q.x - a.x) * u, a.y + (q.y - a.y) * u + Math.sin(u * PI) * 2, a.z + (q.z + .1 - a.z) * u); }); }); await Promise.all([...ws, m.say([S.tru(NW, h6), S.vi(h6, NW - h6)])]); } });

    // ===== Rùa phóng vèo hai vòng quanh sân rồi chui vào bụi hoa
    hold(); [...shoes, stand, ...put].forEach(x => x.remove()); rua.r.remove(); riders.splice(riders.indexOf(rua), 1); const cx = B.x - .5, cz = B.z + 7.6, hx = B.x + 6.8, hz = B.z + 5.6; m.prop(bush, hx, 0, hz, { sr: 1.6 }); G.sfx('star'); const rr = m.prop(ruaRun(per), B.x - 7, 0, B.z + 5.4, { s: 1.15, sr: 1 });
    m.shot({ x: B.x, z: B.z + 6, y: 1.6, yaw: 0, dist: 16.5, pitch: .48 }); await m.walk(cx, cz); P.yaw = 0; const puff = range(0, 6).map(i => m.prop(p => p.ball(0, 0, 0, .32, i % 2 ? '#ffffff' : YEL, { seg: 7, flat: 1 }), 0, -3, 0, { shadow: false })), path = u => { const a = -PI * .75 - u * PI * 4.42; return { x: cx + Math.sin(a) * -7.4, z: cz + Math.cos(a) * 3.9 }; };
    const start = path(0); await rr.move(start.x, 0, start.z, 300); const zoom = m.tween(3400, u => { const v = u * .985, q = path(v), f = path(v + .01); rr.g.position.set(q.x, .14, q.z); rr.g.rotation.y = Math.atan2(f.x - q.x, f.z - q.z); rr.g.rotation.z = .16; puff.forEach((b, i) => { const k = v - .012 - i * .011, z = path(Math.max(0, k)); b.g.position.set(z.x, .35 + (i % 3) * .25, z.z); b.g.scale.setScalar(1 - i * .12); }); });
    m.play('cheer', 3000).catch(() => {}); await Promise.all([zoom, m.say(T.veo, 'rua')]); puff.forEach(b => b.remove()); const e0 = rr.g.position.clone(); await m.tween(420, u => { rr.g.position.set(e0.x + (hx - e0.x) * u, .14 + Math.sin(u * PI) * 1.6, e0.z + (hz - e0.z) * u); rr.g.rotation.x = u * .5; }); rr.remove(); G.sfx('pop'); leaveGift();
    const petals = range(0, 13).map(i => m.prop(p => daisy(p, 0, 0, 0, ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff'][i % 4]), hx, 1, hz, { shadow: false })); m.tween(1100, u => petals.forEach((t, i) => { const a = i * .48; t.g.position.set(hx + Math.cos(a) * u * 3.4, 1 + Math.sin(u * PI) * 3.2, hz + .6 + Math.sin(a) * u * 2.4); t.g.rotation.z = u * 5; })).catch(() => {});
    m.shot({ x: hx - 1.2, z: hz + .5, y: 1.9, yaw: 0, dist: 11, pitch: .3 }); m.walk(hx - 4.4, hz + 2.2).catch(() => {}); await m.say(T.phanh); const pop = m.prop(p => { ruaHead(p, 0, .5, 0, 1.35, -.6); p.cyl(0, -.45, -.05, .3, .6, SKIN, { seg: 10 }); p.cyl(0, -.05, -.02, .46, .2, CORAL, { seg: 12 }); daisy(p, -.35, 1.05, .3, '#ff7aa2'); daisy(p, .3, 1.12, .25, '#ffffff'); daisy(p, 0, 1.22, .2, '#b48cff'); for (const s of [-1, 1]) p.ball(s * .85, .1, .3, .24, SKIN, { seg: 8, sy: 1.6, rz: -s * .4 }); }, hx, .3, hz + .7, { shadow: false }); G.sfx('star'); await pop.move(hx, 1.75, hz + .75, 450, .6); G.burst(innerWidth / 2, innerHeight * .4); m.play('cheer', 1600).catch(() => {}); bac.anim = 'cheer';
    await Promise.all([m.say(T.hoa, 'rua'), m.tween(1500, u => { pop.g.rotation.z = Math.sin(u * 14) * .12; })]); bac.anim = 'idle';
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = new Set(Object.values(T)), add = (...l) => l.forEach(x => o.add(x)), ok = n => n >= 0 && N[n];
    for (const [t, i] of [[10, [2, 3, 4]], [20, [3, 4, 5]]]) for (const v of i) add(S.ghe(t, t - v), S.tru(t, t - v)); for (let n = 1; n <= 20; n++) { for (let b = 1; b <= 8; b++) { if (n - b >= 1) add(S.tru(n, b)); if (b <= 5 && n - b >= 1) add(S.dem(n, b)); if (ok(n + b)) add(S.them(n, b), S.vi(n, b)); } add(S.co(n), S.co(n).replace('có', 'lúc đầu có'), S.con(n), S.dang(n), S.can(n), S.dau(n), S.so(n), S.nhat(n), S.canVe(n)); }
    for (let n = 0; n <= 8; n++) add(S.moi(n), S.xuong(n), S.canXuong(n), S.vua(n), S.vuaLen(n), S.moiLan(n), S.quen(n)); for (let n = 0; n <= 10; n++) add(S.daXuong(n)); for (let v = 1; v <= 9; v++) for (let b = 2; b <= 4; b++) add(S.neu(v, b));
    for (const [n, hs] of [[4, [1, 2]], [8, [3, 4, 5]], [12, [7, 8, 9]]]) { add(S.canBanh(n)); for (const h of hs) { add(S.giay(n, h), S.tru(n, h)); for (let g = 1; g <= n - h + 3; g++) add(S.them(h, g)); } } return [...o].filter(x => !/undefined/.test(x));
  };

  C.mission({ id: 'tauthang', kid: 'bum', area: 'toan', skill: 'toan.tru', title: 'Bác Soát Vé và bạn Rùa', icon: '🎫', giver: 'ntrain', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ Thám tử công viên: cô Vịt hay quên, giỏ bánh biến mất, Bum nhớ manh mối để tìm ra... một bữa tiệc bí mật
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, pick = (l, n) => G.shuffle(l).slice(0, n), up = s => s[0].toUpperCase() + s.slice(1);
  const INK = '#2b2140', GOLD = '#ffcb45', CREAM = '#fffaf0';

  // ---------- đồ vật (chân ở y = 0, cao khoảng 1,3)
  const stick = (p, h, c = '#fffaf0') => p.cyl(0, 0, 0, .06, h, c, { seg: 6 });
  const THINGS = {
    tao: { t: 'quả táo', b: p => { p.ball(0, .6, 0, .58, '#ff4d4d', { seg: 14, sy: .92 }); p.cyl(0, 1.05, 0, .05, .32, '#6b4a35', { seg: 5 }); p.ball(.22, 1.28, 0, .2, '#5cc54a', { sy: .4, seg: 8 }); } },
    carot: { t: 'củ cà rốt', b: p => { p.cone(0, 1.05, 0, .38, 1.05, '#ff8a2b', { seg: 12, rx: PI }); p.ball(0, 1.05, 0, .38, '#ff8a2b', { sy: .4, seg: 12 }); for (const a of [-.45, 0, .45]) p.cone(a * .3, 1.1, 0, .13, .65, '#4aa84e', { seg: 6, rz: -a }); } },
    chuoi: { t: 'quả chuối', b: p => { for (let i = 0; i < 8; i++) { const a = PI * (1.12 + i * .108); p.ball(cos(a) * .75, 1.05 + sin(a) * .85, 0, .17 + sin(i / 7 * PI) * .09, '#ffd83d', { seg: 9 }); } p.ball(-.72, .72, 0, .12, '#6b4a35', { seg: 7 }); p.ball(.74, .8, 0, .11, '#6b4a35', { seg: 7 }); } },
    bong: { t: 'quả bóng', b: p => { p.ball(0, .65, 0, .64, '#ffffff', { seg: 16 }); for (let i = 0; i < 3; i++) p.ring(0, .65, 0, .62, .1, ['#ff5d5d', '#3fa9f5', '#ffcb45'][i], { ry: i * PI / 3, seg: 18 }); p.ball(0, 1.28, 0, .13, '#3fa9f5', { seg: 8, sy: .5 }); } },
    sach: { t: 'quyển sách', b: p => { p.at(0, 0, 0, 0, q => { q.box(0, .06, 0, 1.05, 1.3, .1, '#3f7fe0', { rx: -.25 }); q.box(.03, .1, -.12, .98, 1.2, .16, '#fffdf2', { rx: -.25 }); q.box(0, .06, -.24, 1.05, 1.3, .08, '#3f7fe0', { rx: -.25 }); q.ball(0, .75, -.07, .24, GOLD, { seg: 10, sz: .4 }); }); } },
    trong: { t: 'cái trống', b: p => { p.cyl(0, .1, 0, .62, .75, '#ff5d5d', { seg: 16 }); p.cyl(0, .05, 0, .67, .12, GOLD, { seg: 16 }); p.cyl(0, .8, 0, .67, .12, GOLD, { seg: 16 }); p.cyl(0, .9, 0, .6, .05, CREAM, { seg: 16 }); for (const s of [-1, 1]) { p.cyl(s * .1, .98, 0, .05, .85, '#b9774a', { seg: 5, rz: s * 1.05 }); p.ball(-s * .62, 1.42, 0, .1, '#b9774a', { seg: 7 }); } } },
    hoa: { t: 'bông hoa', b: p => { stick(p, .9, '#4aa84e'); p.ball(.22, .4, 0, .2, '#5cc54a', { sy: .4, seg: 7, rz: .4 }); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.ball(cos(a) * .36, 1.15 + sin(a) * .36, 0, .22, '#ff7ab0', { seg: 8, sz: .5 }); } p.ball(0, 1.15, .08, .25, GOLD, { seg: 10, sz: .7 }); } },
    am: { t: 'cái ấm trà', b: p => { p.ball(0, .58, 0, .55, '#5fd0b5', { seg: 14, sy: .9 }); p.cyl(0, .98, 0, .3, .1, CREAM, { seg: 12 }); p.ball(0, 1.16, 0, .12, GOLD, { seg: 8 }); p.cyl(.45, .5, 0, .13, .6, '#5fd0b5', { seg: 8, r2: .08, rz: -.8 }); p.ring(-.6, .62, 0, .28, .07, '#45b096', { seg: 12 }); } },
    xo: { t: 'cái xô', b: p => { p.cyl(0, .05, 0, .42, .85, '#9b6bff', { seg: 14, r2: .6 }); p.cyl(0, .85, 0, .66, .1, '#c3a5ff', { seg: 14 }); p.cyl(0, .93, 0, .52, .04, '#ecd49a', { seg: 12 }); p.ring(0, .92, 0, .58, .05, CREAM, { seg: 16 }); } },
    o: { t: 'cái ô', b: p => { stick(p, 1.2, '#8a5a34'); p.ring(.13, .04, 0, .13, .045, '#8a5a34', { seg: 8 }); for (let i = 0; i < 8; i++) p.raw(new p.T.CylinderGeometry(.05, 1, .5, 1, 1, true, i * PI / 4, PI / 4).translate(0, .25, 0), 0, .95, 0, .85, 1, .85, i % 2 ? '#ffffff' : '#ff5d5d', { flat: 1 }); p.ball(0, 1.5, 0, .08, GOLD, { seg: 6 }); } },
    bay: { t: 'bóng bay', b: p => { stick(p, .8); p.cone(0, .72, 0, .12, .16, '#e8423f', { seg: 6 }); p.ball(0, 1.3, 0, .5, '#ff5d5d', { seg: 14, sy: 1.15 }); p.ball(-.17, 1.5, .4, .09, '#ffffff', { seg: 6 }); } },
    keo: { t: 'kẹo mút', b: p => { stick(p, .85); p.cyl(0, 1.2, -.1, .5, .2, '#ff9ec4', { seg: 18, rx: PI / 2 }); for (const [r, c] of [[.4, '#ffffff'], [.25, '#ff5d9a'], [.1, '#ffffff']]) p.ring(0, 1.2, .1, r, .05, c, { seg: 16 }); } },
    kem: { t: 'cây kem', b: p => { p.cone(0, .75, 0, .3, .75, '#e8ae5f', { seg: 10, rx: PI }); p.ball(0, .92, 0, .38, '#ff9ec4', { seg: 11 }); p.ball(0, 1.35, 0, .3, '#fff2c4', { seg: 10 }); p.ball(0, 1.68, 0, .1, '#f2384f', { seg: 7 }); } },
  };
  const small = id => (p => p.at(0, 0, 0, 0, q => THINGS[id].b(q), 1.15));
  const PICNIC = ['tao', 'carot', 'chuoi', 'bong', 'sach', 'trong', 'hoa', 'am', 'xo', 'o'], HOLD = ['bay', 'keo', 'hoa', 'o'], GIFT = ['bay', 'keo', 'kem', 'trong', 'hoa'], ICON = { bay: '🎈', keo: '🍭', hoa: '🌸', o: '☂️', kem: '🍦', trong: '🥁' };
  const COLOR = { do: ['đỏ', '#ff4d4d'], vang: ['vàng', '#ffcf33'], xanh: ['xanh dương', '#3f8ff0'], tim: ['tím', '#a56bff'] }, CK = Object.keys(COLOR);
  const CAKE = { hong: ['hồng', '#ff8fbc'], vang: ['vàng', '#ffd84d'], xanh: ['xanh lá', '#7ed957'], tim: ['tím', '#b48cff'] }, KK = Object.keys(CAKE);

  // ---------- các bạn thú: dùng đúng dáng nhân vật của phố, tự cử động
  const PALS = { tho: ['bạn Thỏ', 'rabbit', '🐰', '#8fd3ff'], gau: ['bạn Gấu', 'bear', '🐻', '#ffcb45'], cao: ['bạn Cáo', 'fox', '🦊', '#5fd0b5'], heo: ['bạn Heo', 'pig', '🐷', '#ff7a6b'], ech: ['bạn Ếch', 'frog', '🐸', '#b48cff'] }, PK = Object.keys(PALS);
  const suit = (id, o = {}) => ({ kind: PALS[id][1], color: o.dark ? '#51456f' : undefined, belly: o.dark ? '#51456f' : undefined, shoes: o.dark ? '#51456f' : undefined, top: o.dark ? '#51456f' : o.shirt ? COLOR[o.shirt][1] : o.plain ? '#fffaf0' : PALS[id][3], hat: o.hat ? 'cap' : undefined, hatColor: o.hat && COLOR[o.hat][1], s: o.s || 1.1, extraBody: o.hold && (p => p.at(.84, .62, .34, 0, q => THINGS[o.hold].b(q), .95)) });
  // st: { anim } đổi được bất cứ lúc nào
  const pal = (id, o = {}, st = {}) => p => p.part(o.x || 0, o.y || 0, o.z || 0, () => {}, (g, t) => { if (!g.userData.v) { g.userData.v = C.villager(suit(id, o)); g.add(g.userData.v.g); if (o.ry) g.rotation.y = o.ry; } g.userData.v.pose(st.anim || o.anim || 'idle', t); if (st.tick) st.tick(g, t); });

  const box = c => p => { const k = COLOR[c][1]; p.box(0, .02, 0, 2.5, 2, 2.1, k); p.box(0, 1.75, 0, 2.75, .3, 2.35, k); p.box(0, 2.05, 0, 2.3, .03, 1.9, '#4a3a5c', { flat: 1 }); p.box(0, .02, 1.06, .45, 2.05, .05, CREAM); for (const s of [-1, 1]) p.ball(s * .33, 1.35, 1.2, .3, CREAM, { seg: 9, sy: .65, sz: .5 }); p.ball(0, 1.35, 1.25, .17, GOLD, { seg: 8 }); };
  const blanket = (c, w = 7.6) => p => { p.slab(0, 0, w, 3.4, c, .24); for (let i = 0; i < Math.round(w / 1.5); i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) p.slab(-w / 2 + .75 + i * (w / Math.round(w / 1.5)), -.85 + j * 1.7, 1.4, 1.65, '#fffaf0', .27); };
  const basket = p => { p.cyl(0, 0, 0, .62, .7, '#c98a4b', { r2: .82, seg: 14 }); p.cyl(0, .62, 0, .87, .14, '#a86a35', { seg: 14 }); p.ring(0, .7, 0, .75, .07, '#a86a35', { seg: 16 }); for (const [x, z] of [[-.35, .1], [.3, .2], [0, -.3]]) p.ball(x, .8, z, .3, '#e8a95a', { seg: 9, sy: .7 }); };
  const paws = p => { for (let i = 0; i < 6; i++) { const x = -2.1 + i * .84, z = i % 2 ? .38 : -.38; p.disc(x, z, .34, '#7a4a8c', .26, { seg: 12 }); for (const a of [-.5, 0, .5]) p.disc(x + .42 * cos(a), z + .42 * sin(a), .13, '#7a4a8c', .26, { seg: 7 }); } };
  const PC = ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c'], step = c => p => p.cyl(0, .1, 0, 1.6, .16, c, { seg: 24, flat: 1 });          // mặt bệ dày thêm cho nổi trên lối đi của công viên
  const lens = p => { p.cyl(0, 0, 0, .13, 1.1, '#8a5a34', { seg: 8 }); p.cyl(0, 1, 0, .16, .15, GOLD, { seg: 8 }); p.ring(0, 1.75, 0, .62, .1, GOLD, { seg: 22 }); p.cyl(0, 1.75, -.03, .58, .06, '#c9f0ff', { seg: 20, rx: PI / 2 }); p.box(-.2, 1.85, .06, .1, .4, .02, '#ffffff', { rz: .6 }); };
  const layer = (c, i) => p => { const r = 1.75 - i * .27, k = CAKE[c][1]; p.cyl(0, 0, 0, r, .8, k, { seg: 22 }); p.cyl(0, .72, 0, r + .06, .16, CREAM, { seg: 22 }); for (let j = 0; j < 12; j++) p.ball(cos(j * PI / 6) * r, .68, sin(j * PI / 6) * r, .17, CREAM, { seg: 7, sy: j % 2 ? 1.6 : 1 }); };
  const table = p => { p.cyl(0, 0, 0, .8, .75, '#c98a4b', { seg: 12, r2: .4 }); p.cyl(0, .72, 0, 2.3, .18, '#fffaf0', { seg: 24 }); p.cyl(0, .62, 0, 2.32, .14, '#ff9ec4', { seg: 24 }); };
  const capCard = c => `<svg viewBox="0 0 100 80" style="width:92px;height:70px"><path d="M16 58C14 14 74 8 76 58Z" fill="${COLOR[c][1]}" stroke="#2b2140" stroke-width="5"/><path d="M50 58h42c2-12-12-15-18-14" fill="${COLOR[c][1]}" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><circle cx="46" cy="20" r="5" fill="#fffaf0"/></svg>`;
  const topCard = c => `<svg viewBox="0 0 100 80" style="width:92px;height:70px"><path d="M34 8 8 24l10 18 10-5v37h44V37l10 5 10-18L66 8Q50 22 34 8Z" fill="${COLOR[c][1]}" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/></svg>`;
  const cakeCard = c => `<svg viewBox="0 0 110 70" style="width:104px;height:66px"><rect x="6" y="16" width="98" height="48" rx="10" fill="${CAKE[c][1]}" stroke="#2b2140" stroke-width="5"/><path d="M8 18q12 26 24 6 12 22 24 0 12 24 24 2 10 18 22-8z" fill="#fffaf0"/></svg>`;

  // ---------- chỗ có dấu chân (toạ độ từ tâm công viên)
  const SPOT = { voi: ['cầu trượt chú voi', '🐘', -10.6, 1], quay: ['vòng quay', '🎡', 0, -4.4], ho: ['hồ vịt', '🦆', 10.6, -1.5], xe: ['xe bóng bay', '🎈', 5.6, -.7], cay: ['bụi cây', '🌳', -6.4, -1.4] }, SK = Object.keys(SPOT);
  const WIT = { nicecream: 'Con tới Tiệm Kem hỏi chú Gấu Tuyết nhé.', nzoo: 'Con tới Sở Thú hỏi anh Sư Tử nhé.', nfire: 'Con tới Trạm Cứu Hỏa hỏi chú Đốm nhé.' };
  const FL = ['Tầng dưới cùng', 'Tầng thứ hai', 'Tầng thứ ba', 'Tầng trên cùng'];

  // ---------- mọi lời nói
  const S = {
    has: id => `Có ${THINGS[id].t}.`, red: 'Đây là đồ trên khăn đỏ của cô.', yel: 'Còn đây là đồ trên khăn vàng của vịt con.',
    zoom: 'Vèo! Có bóng ai chạy qua, đồ bay tứ tung rồi!', gone: 'Ôi, giỏ bánh của cô cũng biến mất!',
    ask1: 'Con nhặt lại đúng những món trên khăn đỏ nhé.', got: id => `Con nhặt ${THINGS[id].t}.`, not: 'Món này lúc nãy không có trên khăn.', mine: 'Món này ở trên khăn vàng của vịt con.', re1: 'Con nhớ lại từng món cô vừa kể nhé.', ok1: 'Đủ hết rồi! Con nhớ giỏi quá.',
    who: 'Nhưng ai mang giỏ bánh đi nhỉ? Mình đi hỏi thăm nhé.', wit: 'À, có một bạn thú vừa chạy qua đây!', wit2: 'Đúng rồi, bạn ấy cũng chạy qua chỗ này!',
    hat: c => `Bạn ấy đội mũ màu ${COLOR[c][0]}.`, shirt: c => `Bạn ấy mặc áo màu ${COLOR[c][0]}.`, hold: id => `Tay bạn ấy cầm ${THINGS[id].t}.`, h1: id => `Lúc đầu bạn ấy cầm ${THINGS[id].t}.`, h2: id => `Rồi bạn ấy đổi sang cầm ${THINGS[id].t}.`,
    back: 'Con nhớ kỹ rồi về công viên vẽ bạn ấy nhé.', ask2: 'Con vẽ bạn ấy cho giống lời kể nhé.', how2: 'Con đi vào ô mũ và ô đồ cầm tay.', how3: 'Con đi vào ô mũ, ô áo và ô đồ cầm tay.', now: 'Con vẽ món bạn ấy cầm sau cùng nhé.',
    miss: 'Bức tranh còn thiếu, con chọn thêm nhé.', dHat: c => `Con vẽ mũ màu ${COLOR[c][0]}, chưa giống lời kể.`, dShirt: c => `Con vẽ áo màu ${COLOR[c][0]}, chưa giống lời kể.`, dHold: id => `Con vẽ ${THINGS[id].t}, chưa giống lời kể.`, hear: 'Con nghe lại lời kể nhé.', ok2: id => `Giống quá! Thì ra là ${PALS[id][0]}!`,
    paw: 'Nhìn kìa, dấu chân của bạn ấy!', p0: k => `Đầu tiên là ${SPOT[k][0]}.`, p1: k => `Rồi tới ${SPOT[k][0]}.`, p2: k => `Cuối cùng là ${SPOT[k][0]}.`, wind: 'Ôi, gió thổi bay mất dấu chân rồi!',
    ask3: 'Con đi lại đúng thứ tự dấu chân nhé.', turn: 'Bạn ấy đã quay về bằng đúng đường cũ.', ask3b: 'Con đi từ dấu chân cuối cùng về dấu chân đầu tiên nhé.', at: k => `Con chọn ${SPOT[k][0]}.`, nopaw: 'Chỗ này không có dấu chân.', early: 'Chỗ này chưa tới lượt con ạ.', again3: 'Mình xem lại dấu chân nhé.', ok3: 'Đúng đường rồi! Dấu chân dẫn tới mấy cái hộp quà.',
    in: c => `Bạn ấy trốn vào hộp màu ${COLOR[c][0]}.`, hop: c => `Rồi bạn ấy nhảy sang hộp màu ${COLOR[c][0]}.`, mix: 'Úm ba la! Các hộp đổi chỗ rồi. Con nhớ màu hộp nhé.', ask4: 'Bạn ấy đang trốn trong hộp nào?', open: c => `Con mở hộp màu ${COLOR[c][0]}.`, empty: 'Hộp này trống không.', left: 'Bạn ấy đã vào đây, rồi lại nhảy đi mất.', peek: 'Nhìn kìa, bạn ấy ló đầu lên rồi!', ok4: 'Bất ngờ chưa! Con tìm ra mình rồi!',
    why1: 'Mình mượn giỏ bánh để làm tiệc sinh nhật bí mật cho cô Vịt!', forgot: 'Cạp cạp! Cô quên mất sinh nhật của cô rồi!',
    come: 'Các bạn tới dự tiệc. Con nhớ xem ai xin món gì nhé.', want: (a, g) => `${up(PALS[a][0])} xin ${THINGS[g].t}.`, change: a => `Ơ, ${PALS[a][0]} đổi ý rồi.`, ask5: 'Con mang quà tới đúng bạn nhé.', whose: g => `Bạn nào xin ${THINGS[g].t}?`, gave: a => `Con đưa cho ${PALS[a][0]}.`, ok5: 'Bạn nào cũng có đúng món mình xin!',
    rec: 'Con nhìn bánh mẫu và nhớ từng tầng nhé.', recT: 'Công thức này chỉ có lời kể, kể từ trên xuống.', c0: c => `Dưới cùng là tầng màu ${CAKE[c][0]}.`, c1: c => `Rồi tới tầng màu ${CAKE[c][0]}.`, c2: c => `Trên cùng là tầng màu ${CAKE[c][0]}.`,
    ask6: 'Con xếp bánh giống hệt, từ tầng dưới cùng lên nhé.', none: 'Con chưa xếp tầng bánh nào.', cnt: n => `Bánh của con có ${N[n]} tầng.`, cnt2: n => `Bánh trong công thức có ${N[n]} tầng.`, lay: i => `${FL[i]} chưa đúng màu.`, put: c => `Con đặt màu ${CAKE[c][0]} ở đó.`, again6: 'Mình xem lại công thức nhé.', ok6: 'Bánh đẹp quá! Mình thắp nến thôi!',
    hb: 'Chúc mừng sinh nhật cô Vịt!', medal: 'Kính lúp vàng này tặng thám tử nhớ giỏi nhất!',
  };

  // ---------- bày đồ rồi nhặt lại
  async function picnic(m, lv, at, SH) {
    const n = lv === 2 ? 4 : 3, all = pick(PICNIC, 8), red = all.slice(0, n), yel = lv === 3 ? all.slice(n, n + 3) : [], other = all.slice(n + yel.length, n + yel.length + (lv === 3 ? 1 : lv === 2 ? 3 : 2)), P = C.player;
    m.freeze(true); SH({ x: at.x, z: at.z - 1.5, y: 1, dist: 15, pitch: .55 }); await m.walk(at.x + 3, at.z + 4);
    const cloth = async (ids, x, z, c, w) => { const out = [m.prop(blanket(c, w), x, 0, z, { shadow: false })]; for (const [i, id] of ids.entries()) { const px = x + (i - (ids.length - 1) / 2) * (lv === 3 ? 2.3 : 2.2), r = m.prop(small(id), px, 4, z, { s: 1.15, sr: .7 }); out.push(r); r.move(px, .26, z, 350).then(() => G.sfx('pop'), () => {}); await m.say(S.has(id)); } return out; };
    await m.say(S.red); const bk = lv === 3 ? null : m.prop(basket, at.x + n * 1.1 + 1.6, 0, at.z - 2.5, { s: 1.2 }), a = await cloth(red, at.x - (lv === 3 ? 4.4 : 0), at.z - 2.5, '#ff6b6b', lv === 3 ? 7.2 : n * 2.2 + 1.2);
    const b2 = lv === 3 ? m.prop(basket, at.x - 4.4, 0, at.z - 5.4, { s: 1.2 }) : bk; let b = []; if (yel.length) { await m.say(S.yel); b = await cloth(yel, at.x + 4.4, at.z - 2.5, '#ffcf33', 7.2); }
    await m.nap(1200);
    // cái bóng bí ẩn chạy vèo qua
    const st = { anim: 'walk' }, sh = m.prop(pal('gau', { dark: true, s: 1.2 }, st), at.x - 15, 0, at.z - .3, { ry: PI / 2 }), fly = [...a.slice(1), ...b.slice(1)]; G.sfx('star'); const say = m.say(S.zoom);
    const run = sh.move(at.x + 16, 0, at.z - .3, 1500), blow = fly.map((r, i) => m.nap(250 + i * 90).then(() => r.move(r.x + (i % 2 ? 7 : -7), 0, r.z - 5 - (i % 3), 800, 5)).then(() => r.remove())); blow.push(b2.move(at.x + 18, .5, at.z - 1, 1500, 3));
    await Promise.all([say, run, ...blow]); sh.remove(); b2.remove(); await m.say(S.gone); a[0].remove(); if (b[0]) b[0].remove(); void P;
    await m.collect({ key: `nhat-${lv}-${n}`, label: lv === 3 ? 'Nhớ 3 món trên khăn đỏ, bỏ qua khăn vàng' : `Nhớ ${n} món đồ vừa thấy`, items: [...red.map(id => ({ id, ok: true })), ...yel.map(id => ({ id, cam: 1 })), ...other.map(id => ({ id }))].map(o => ({ ...o, ok: !!o.ok, build: p => p.at(0, 0, 0, 0, q => THINGS[o.id].b(q), 1.3) })), ask: S.ask1, explain: o => [S.got(o.id), o.cam ? S.mine : S.not, S.re1], brief: o => [S.got(o.id), o.cam ? S.mine : S.not], spots: G.shuffle([-8.6, -3, 3, 8.6].flatMap(x => [-5, -.6].map(z => ({ x: at.x + x + Math.random() - .5, z: at.z + z + Math.random() * .6 - .3 })))), after: S.ok1 });
  }

  // ---------- đi hỏi, nhớ lời kể, về vẽ chân dung
  async function portrait(m, lv, cu, at) {
    const near = Object.keys(WIT).filter(k => C.who(k)), W = lv === 1 ? near.slice(0, 1) : lv === 2 ? pick(near, 1) : near.slice(0, 2); if (!W.length) throw new Error('thamtu: không có ai để hỏi');
    const [hat, shirt] = pick(CK, 2), [hold, old] = pick(HOLD, 2); Object.assign(cu, { hat, hold, shirt: lv === 3 ? shirt : null }); const told = lv === 3 ? [S.hat(hat), S.shirt(shirt), S.h1(old), S.h2(hold)] : [S.hat(hat), S.hold(hold)];
    await m.say(S.who); C.freeze(false); m.shot(null); if (lv > 1) await m.ride('buggy'); else m.carry({ build: p => p.at(0, 0, 0, 0, lens, .8) });
    for (const [i, w] of W.entries()) {
      await m.go(w, { say: WIT[w], icon: '🔎' }); m.freeze(true); const n = C.who(w), P = C.player; m.shot({ x: (n.x + P.x) / 2, z: (n.z + P.z) / 2, y: 2, yaw: Math.atan2(P.x - n.x, P.z - n.z) + .65, dist: P.car ? 14 : 11, pitch: P.car ? .45 : .3 });
      const say = lv === 3 ? (W.length === 1 ? told : i ? told.slice(2) : told.slice(0, 2)) : told; await m.say([i ? S.wit2 : S.wit, ...say], w); if (i === W.length - 1) await m.say(S.back, w); m.shot(null); C.freeze(false);
    }
    await m.go('park', { icon: '🖼️' }); m.unride(); m.carry(null);
    const now = { hat: null, hold: null, shirt: null }, need = lv === 3 ? ['hat', 'shirt', 'hold'] : ['hat', 'hold']; let pic = null, api = null, frame = null;
    const draw = () => { if (pic) pic.remove(); pic = api.prop(pal(cu.id, { ...now, plain: true, s: 1.75 }), 0, .55, -4.6, { shadow: false }); }, right = { hat, hold, shirt };
    const other = (l, v, n) => G.shuffle([v, ...pick(l.filter(x => x !== v), n - 1)]), k = lv === 1 ? 2 : 3, hats = other(CK, hat, k), tops = other(CK, shirt, 3), holds = lv === 3 ? G.shuffle([hold, old, ...pick(HOLD.filter(x => x !== hold && x !== old), 1)]) : other(HOLD, hold, k), ys = k === 2 ? [-4.2, .2] : [-6, -2.2, 1.6];
    await m.make({ key: `chan-dung-${lv}`, label: lv === 3 ? 'Nhớ lời kể của hai người, vẽ mũ, áo, đồ cầm' : 'Nhớ lời kể, vẽ mũ và đồ cầm tay', okAt: [5.4, 6],
      build(a) {
        api = a; frame = a.prop(p => { p.box(0, 0, -.95, 5.2, .5, .3, '#b9774a'); p.box(0, .45, -1, 5.6, 6.2, .25, GOLD); p.box(0, .75, -.86, 4.9, 5.6, .06, '#cfeeff'); for (const s of [-1, 1]) p.box(s * 2.2, 0, -.6, .3, .5, 1.4, '#8a5a34'); p.box(0, .35, 0, 4.6, .2, 1.9, '#b9774a'); p.sign(0, 5.85, -.72, '🔎', { w: 1, h: 1, bg: 'none', board: false }); }, 0, 0, -4.6, { shadow: false }); draw();
        const set = (key, v) => () => { now[key] = v; draw(); };
        hats.forEach((c, i) => a.pad(-8.4, ys[i], capCard(c), set('hat', c), { y: 1.8, color: '#ffe1a8' })); holds.forEach((id, i) => a.pad(8.4, ys[i], ICON[id], set('hold', id), { y: 1.8, color: '#c9f0ff' })); if (lv === 3) tops.forEach((c, i) => a.pad(-4.2 + i * 4.2, .9, topCard(c), set('shirt', c), { y: 1.4, color: '#e3d2ff' }));
      },
      check: () => (need.some(x => !now[x]) ? 'miss' : need.find(x => now[x] !== right[x]) || true),
      reset: () => { now.hat = now.hold = now.shirt = null; draw(); },
      solve: async fast => { for (const x of need) { now[x] = right[x]; draw(); G.sfx('pop'); if (!fast) await m.nap(900); } },
      wrong: () => { now.hat = hats.find(x => x !== hat); now.hold = hold; now.shirt = shirt; draw(); },
      ask: () => m.say([S.ask2, lv === 3 ? S.how3 : S.how2, ...(lv === 3 ? [S.now] : [])]),
      explain: async r => { await m.say(r === 'miss' ? S.miss : S[{ hat: 'dHat', shirt: 'dShirt', hold: 'dHold' }[r]](now[r])); await m.say([S.hear, ...told]); }, brief: r => m.say(r === 'miss' ? S.miss : S[{ hat: 'dHat', shirt: 'dShirt', hold: 'dHold' }[r]](now[r])), after: S.ok2(cu.id) });
    pic.remove(); frame.remove();
  }

  // ---------- dấu chân
  async function path(m, lv, at, SH) {
    const n = lv === 2 ? 4 : 3, l = pick(SK, 4), seq = l.slice(0, n), b = C.blocks.park, back = lv === 3;
    const show = async () => { for (const [i, k] of seq.entries()) { const [, , x, z] = SPOT[k]; m.shot({ x: b.x + x, z: b.z + z - 1, y: 2.4, yaw: 0, dist: 14, pitch: .42 }); const r = m.prop(paws, b.x + x, 0, b.z + z, { s: 1.1, shadow: false }), t = m.label('<div class="CT-bang" style="background:#e3c4ff">🐾</div>', { x: b.x + x, y: 2.4, z: b.z + z }, { far: 200 }); G.sfx('pop'); await m.nap(500); await m.say((i === 0 ? S.p0 : i === n - 1 ? S.p2 : S.p1)(k)); await m.nap(500); t.remove(); r.remove(); } };
    m.freeze(true); await m.say(S.paw); await show(); SH({ x: at.x, z: at.z + 1.4, y: 2.2, dist: 20, pitch: .5 }); await m.say(back ? [S.wind, S.turn] : S.wind);
    const items = l.slice(0, back ? 4 : n).map((k, i) => ({ k, html: SPOT[k][1], build: step(PC[i]), pos: i >= n ? null : back ? n - 1 - i : i }));
    await m.order({ key: `dau-chan-${lv}`, label: back ? 'Nhớ đường đi 3 chỗ, đi ngược lại' : `Nhớ đường đi ${n} chỗ theo thứ tự`, items, ask: back ? S.ask3b : S.ask3,
      explain: async o => { await m.say([S.at(o.k), o.pos == null ? S.nopaw : S.early, S.again3]); await show(); SH({ x: at.x, z: at.z + 1.4, y: 2.2, dist: items.length > 3 ? 22 : 18, pitch: .5 }); await m.say(back ? S.ask3b : S.ask3); }, brief: o => [S.at(o.k), o.pos == null ? S.nopaw : S.early], after: S.ok3 });
  }

  // ---------- hộp quà
  async function boxes(m, lv, cu, at, SH) {
    const n = lv === 3 ? 4 : 3, cs = pick(CK, n), hops = [cs[0]]; while (hops.length < lv) hops.push(pick(cs.filter(c => c !== hops[hops.length - 1] && (lv === 2 || hops.length < 2 || c !== hops[0])), 1)[0]); const last = hops[hops.length - 1], sp = m.lay(n, at, {}), order = G.shuffle(cs);
    m.freeze(true); SH({ x: at.x, z: at.z - 1.6, y: 2.4, dist: n > 3 ? 21 : 18, pitch: .42 }); await m.walk(at.x + 3, at.z + 5); const bx = {}; order.forEach((c, i) => { bx[c] = m.prop(box(c), sp[i].x, 0, sp[i].z - 1.9, { sr: 1.7 }); });
    const f = m.prop(pal(cu.id, { ...cu, s: 1 }, { anim: 'cheer' }), at.x - 11, 0, at.z - 1);
    for (const [i, c] of hops.entries()) { f.g.visible = true; await f.move(bx[c].x, 1.2, bx[c].z, 900, 3.2); G.sfx('pop'); await m.nap(250); await m.say(i ? S.hop(c) : S.in(c)); f.g.visible = false; await m.nap(400); }
    f.remove(); const say = m.say(S.mix); for (let k = 0; k < 2; k++) { const p2 = G.shuffle(sp); await Promise.all(order.map((c, i) => bx[c].move(p2[i].x, 0, p2[i].z - 1.9, 700, i % 2 ? 1.6 : 0))); G.sfx('pop'); } await say;
    const pk = { on: 0 }, peek = { anim: 'wave', tick: g => { const u = pk.on; g.position.y += ((u === 2 ? 2 : u ? .9 : -.6) - g.position.y) * .12; g.visible = g.position.y > .1; } };
    const opts = cs.map(c => ({ c, ok: c === last, html: '<span style="font-size:34px">❓</span>', cls: 'item', y: .35, build: p => { step('#fff3cf')(p); p.at(0, 0, -2.3, 0, box(c), 1.1); if (c === last) pal(cu.id, { ...cu, s: 1, z: -2.3, y: -.6 }, peek)(p); } }));
    order.forEach(c => bx[c].remove());
    await m.choose({ key: `hop-${lv}`, label: lv === 1 ? 'Nhớ bạn trốn ở hộp màu nào' : `Nhớ hộp cuối cùng sau ${lv} lần nhảy`, options: opts, ask: S.ask4, explain: async o => { await m.say([S.open(o.c), hops.includes(o.c) ? S.left : S.empty]); pk.on = 1; await m.say(S.peek); await m.nap(900); pk.on = 0; await m.nap(500); }, brief: o => [S.open(o.c), hops.includes(o.c) ? S.left : S.empty], after: async () => { pk.on = 2; G.sfx('win'); await m.nap(500); await m.say(S.ok4, 'ban'); await m.nap(500); } });
  }

  // ---------- chia quà
  async function gifts(m, lv, cu, at, SH) {
    const ids = pick(PK.filter(k => k !== cu.id), 3), g = pick(GIFT, 4), want = Object.fromEntries(ids.map((a, i) => [a, g[i]])), sp = m.lay(3, at, {});
    m.freeze(true); SH({ x: at.x, z: at.z - 1.6, y: 2, dist: 17, pitch: .4 }); await m.walk(at.x, at.z + 5); const st = ids.map(() => ({ anim: 'walk' })), fr = ids.map((a, i) => m.prop(pal(a, {}, st[i]), sp[i].x, 0, sp[i].z - 9, {}));
    const say = m.say(S.come); await Promise.all(fr.map((r, i) => r.move(sp[i].x, 0, sp[i].z - 1.7, 1300).then(() => { st[i].anim = 'idle'; }))); await say;
    const tell = async (i, gift) => { st[i].anim = 'wave'; const r = m.prop(small(gift), sp[i].x, 3.7, sp[i].z - 1.7, { shadow: false }); G.sfx('pop'); await m.say(S.want(ids[i], gift), 'ban'); await m.nap(400); r.remove(); st[i].anim = 'idle'; };
    for (let i = 0; i < 3; i++) await tell(i, want[ids[i]]);
    if (lv === 3) { const i = Math.floor(Math.random() * 3); await m.say(S.change(ids[i])); want[ids[i]] = g[3]; await tell(i, g[3]); }
    fr.forEach(r => r.remove());
    await m.sort({ key: `qua-${lv}`, label: lv === 3 ? 'Nhớ bạn nào xin gì, có bạn đổi ý' : 'Nhớ 3 bạn xin món gì', bins: ids.map(a => ({ id: a, html: PALS[a][2], y: 4.5, cls: 'item', build: p => { step('#fff3cf')(p); pal(a, { z: -1.7 })(p); } })), items: ids.map(a => ({ bin: a, g: want[a], build: small(want[a]) })), ask: S.ask5, show: it => m.say(S.whose(it.g)), explain: (it, b) => [S.gave(b.id), S.want(b.id, want[b.id])], after: S.ok5 });
  }

  // ---------- bánh sinh nhật nhiều tầng
  async function cake(m, lv, at, SH) {
    const n = lv === 2 ? 4 : 3, use = pick(KK, lv === 3 ? 4 : 3), rec = lv === 2 ? [] : pick(use, 3); while (rec.length < n) { const c = pick(use.filter(x => x !== rec[rec.length - 1]), 1)[0]; rec.push(c); if (rec.length === n && new Set(rec).size < 3) rec.length = 0; }
    const Z = at.z - 4.6, H = .9, tb = m.prop(table, at.x, 0, Z, { sr: 2.2 }), words = lv === 3 ? [S.c2(rec[2]), S.c1(rec[1]), S.c0(rec[0])] : rec.map((c, i) => (i === 0 ? S.c0 : i === n - 1 ? S.c2 : S.c1)(c)); void tb;
    const put = (c, i, x = at.x) => { const r = m.prop(layer(c, i), x, H + i * .82 + 2, Z, { shadow: false }); r.move(x, H + i * .82, Z, 260).catch(() => {}); return r; };
    const demo = async () => { const l = []; for (let i = 0; i < n; i++) { l.push(put(rec[i], i)); G.sfx('pop'); await m.say(words[i]); await m.nap(300); } await m.nap(700); l.forEach(r => r.remove()); };
    m.freeze(true); SH({ x: at.x, z: at.z - 2.5, y: 2.4, dist: 15, pitch: .4 }); await m.walk(at.x + 3, at.z + 4.4); if (lv === 3) await m.say([S.recT]); else { await m.say(S.rec); await demo(); }
    let mine = [], cs = []; const add = c => { if (mine.length > 4) return; mine.push(put(c, mine.length)); cs.push(c); }, clear = () => { mine.forEach(r => r.remove()); mine = []; cs = []; };
    await m.make({ key: `banh-${lv}`, label: lv === 3 ? 'Nghe công thức từ trên xuống, xếp từ dưới lên' : `Nhớ ${n} tầng bánh theo thứ tự màu`,
      build(a) { const c = G.shuffle(use); c.forEach((k, i) => a.pad([-7.4, -3.7, 3.7, 7.4][i], .2, cakeCard(k), () => add(k), { y: 1.6, color: CREAM })); a.pad(-10, 4, '↩️', () => { const r = mine.pop(); cs.pop(); if (r) r.remove(); }, { color: '#ffb98a' }); },
      check: () => { if (cs.length !== n) return 'n'; const i = cs.findIndex((c, j) => c !== rec[j]); return i < 0 ? true : i + 1; }, reset: clear,
      solve: async fast => { clear(); for (const c of rec) { add(c); G.sfx('pop'); if (!fast) await m.nap(900); } }, wrong: () => { clear(); [rec[1], rec[0], ...rec.slice(2)].forEach(add); },
      ask: () => m.say(lv === 3 ? [...words, S.ask6] : S.ask6),
      explain: async r => { await m.say(r === 'n' ? (cs.length ? [S.cnt(cs.length), S.cnt2(n)] : S.none) : [S.lay(r === n ? 3 : r - 1), S.put(cs[r - 1])]); await m.say(S.again6); clear(); if (lv === 3) await m.say(words); else await demo(); }, brief: r => m.say(r === 'n' ? (cs.length ? [S.cnt(cs.length), S.cnt2(n)] : S.none) : [S.lay(r === n ? 3 : r - 1), S.put(cs[r - 1])]), after: S.ok6 });
    return { x: at.x, z: Z, y: H + n * .82 };
  }

  // ---------- tiệc bất ngờ
  async function party(m, cu, at, top) {
    m.freeze(true); m.shot({ x: at.x, z: at.z - 3.6, y: 3, yaw: 0, dist: 17, pitch: .3 }); const w = m.walk(at.x + 2.6, at.z - .4), cheer = { anim: 'cheer' }, v = C.who('npark');
    m.clean(() => { v.x = v.home.x; v.z = v.home.z; v.yaw = v.home.yaw; });
    PK.forEach((a, i) => { const s = [-7.6, -4.4, 4.2, 7.2, 10][i]; m.prop(pal(a, a === cu.id ? cu : {}, cheer), at.x + s, 0, at.z - 4.4 - (i % 2) * .9, { ry: -s * .05 }); });
    for (const s of [-1, 1]) m.prop(p => { p.cyl(0, 0, 0, .14, 7.4, '#fffaf0', { seg: 8 }); ['#ff5d5d', '#ffcb45', '#3f8ff0', '#a56bff', '#7ed957'].forEach((c, i) => p.ball(cos(i * 1.26) * .75, 7.6 + sin(i * 1.26) * .7, .2, .6, c, { seg: 11, sy: 1.15 })); }, at.x + s * 6.4, 0, at.z - 7.4);
    m.prop(p => { p.sign(0, 0, .1, 'MỪNG SINH NHẬT CÔ VỊT', { w: 11, h: 1.5, bg: '#ff6f9c', fg: '#ffffff', frame: '#ffcb45' }); }, at.x, 6.1, at.z - 7.4, { shadow: false });
    m.prop(p => { for (let i = 0; i < 3; i++) p.at((i - 1) * .38, 0, 0, 0, q => { q.cyl(0, 0, 0, .08, .6, ['#ff5d5d', '#3f8ff0', '#a56bff'][i], { seg: 7 }); q.ball(0, .75, 0, .12, '#ffb52e', { seg: 7, sy: 1.6 }); }); }, top.x, top.y - .1, top.z, { shadow: false });
    G.sfx('win'); await Promise.all([w, m.npcTo('npark', at.x - 3, at.z - .6, 9)]); v.yaw = .5; v.anim = 'cheer'; await m.say(S.hb, 'ban');
    const g = m.prop(p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, lens, 1.5), (o, t) => { o.rotation.y = sin(t * 1.6) * .6; }), at.x + 5.6, 8, at.z - .4); await g.move(at.x + 5.6, .1, at.z - .4, 900); G.sfx('star'); await m.say(S.medal); await m.nap(600);
  }

  C.mission({
    id: 'thamtu', kid: 'bum', area: 'kn', skill: 'kn.nho', title: 'Thám tử công viên', icon: '🕵️', giver: 'npark', levels: 3, total: [5, 6, 6],
    story: h => [`Thám tử ${h} ơi, cô Vịt hay quên lắm!`, 'Cô vừa bày đồ dã ngoại. Con nhớ giúp cô nhé?'], end: 'Cám ơn thám tử! Miếng bánh to nhất là của con!',
    steps: async (m, lv) => {
      const b = C.blocks.park, at = { x: b.x, z: b.z + 8 }, SH = s => m.shot({ yaw: 0, ...s }), cu = { id: pick(PK, 1)[0] };
      await picnic(m, lv, at, SH); await portrait(m, lv, cu, at); await path(m, lv, at, SH); await boxes(m, lv, cu, at, SH);
      m.freeze(true); SH({ x: at.x, z: at.z - 3, y: 2, dist: 12, pitch: .32 }); const f = m.prop(pal(cu.id, cu, { anim: 'wave' }), at.x - 1.2, 0, at.z - 3), k = m.prop(basket, at.x + 1.4, 0, at.z - 2.6, { s: 1.3 }); await m.say(S.why1, 'ban');
      const v = C.who('npark'); m.shot({ x: v.x, z: v.z, y: 2, yaw: .3, dist: 9, pitch: .25 }); v.anim = 'cheer'; await m.say(S.forgot); v.anim = 'idle'; f.remove(); k.remove();
      if (lv > 1) await gifts(m, lv, cu, at, SH);
      await party(m, cu, at, await cake(m, lv, at, SH));
    },
    lines: () => {
      const out = []; for (const [k, v] of Object.entries(S)) if (typeof v === 'string') out.push(v);
      for (const id of PICNIC) out.push(S.has(id), S.got(id)); for (const c of CK) out.push(S.hat(c), S.shirt(c), S.dHat(c), S.dShirt(c), S.in(c), S.hop(c), S.open(c)); for (const id of HOLD) out.push(S.hold(id), S.h1(id), S.h2(id), S.dHold(id));
      for (const k of SK) out.push(S.p0(k), S.p1(k), S.p2(k), S.at(k)); for (const a of PK) { out.push(S.ok2(a), S.change(a), S.gave(a)); for (const g of GIFT) out.push(S.want(a, g)); } for (const g of GIFT) out.push(S.whose(g));
      for (const c of KK) out.push(S.c0(c), S.c1(c), S.c2(c), S.put(c)); for (let i = 1; i < 6; i++) out.push(S.cnt(i)); for (const i of [3, 4]) out.push(S.cnt2(i)); for (let i = 0; i < 4; i++) out.push(S.lay(i)); return [...out, ...Object.values(WIT)];
    },
  });
})();


// Truyện "Ai mượn chiếc mũ của tượng gấu?" (thamtul1 tới thamtul4): đồ vật, nhân vật, mẩu giấy dùng chung cho cả bốn chặng
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const INK = '#2b2140', GOLD = '#ffcb45', CREAM = '#fffaf0', VIOLET = '#8a5be0', BRONZE = '#c98d4e', BRONZE2 = '#e0a968', STONE = '#d9d3e2';
  const TL = (C.TL = { INK, GOLD, CREAM, VIOLET, BRONZE });
  Object.assign(G.learn.SKILLS, { 'kn.suyluan': 'Suy luận, loại trừ', 'kn.quansat': 'Quan sát, so sánh', 'kn.thutu': 'Xếp thứ tự việc xảy ra' });

  // ---------- chiếc mũ của tượng gấu: mũ cao màu tím, đai vàng, ngôi sao vàng phía trước. Gốc ở vành mũ. o: { c: màu mũ, band: màu đai, mark: 'sao' | 'tim' | 'tron' | null, tall: chiều cao }
  const star = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) p.cone(x + sin(i * 1.257) * r * .3, y + cos(i * 1.257) * r * .3, z, r * .42, r * .95, c, { seg: 4, rz: -i * 1.257 }); p.ball(x, y, z, r * .48, c, { seg: 8, sz: .5 }); };
  TL.star = star;
  TL.hat = (o = {}) => p => {
    const c = o.c || VIOLET, b = o.band || GOLD, h = o.tall || 1.15, mk = o.mark === undefined ? 'sao' : o.mark;
    p.cyl(0, 0, 0, 1.12, .12, c, { seg: 24 }); p.cyl(0, .08, 0, .72, h, c, { seg: 20, r2: .8 }); p.cyl(0, .1, 0, .745, .26, b, { seg: 20, r2: .76 }); p.cyl(0, .08 + h, 0, .83, .07, c, { seg: 20 });
    if (mk === 'sao') star(p, 0, .66, .8, .34, b); if (mk === 'tim') { for (const s of [-1, 1]) p.ball(s * .13, .74, .8, .17, b, { seg: 8, sz: .5 }); p.cone(0, .7, .8, .26, .38, b, { seg: 8, rx: PI, sz: .5 }); } if (mk === 'tron') p.ball(0, .68, .78, .25, b, { seg: 10, sz: .5 });
  };
  // ---------- tượng gấu đồng trên bệ đá, cao khoảng 5,4 (đỉnh đầu y = 5,1), mặt quay về nam. o: { hat: true = đội mũ, hatO, bird: chim con đậu trên mũ }
  TL.HEAD = 5.02;
  TL.statue = (o = {}) => p => {
    p.soft(0, 0, 0, 3.7, .45, 3.1, STONE, { b: .12 }); p.soft(0, .4, 0, 3, 1.15, 2.4, '#efeaf5', { b: .12 }); p.soft(0, 1.5, 0, 3.4, .28, 2.8, STONE, { b: .1 }); p.box(0, .68, 1.2, 1.5, .56, .1, GOLD); star(p, 0, .95, 1.3, .24, CREAM);
    p.at(0, 1.72, 0, 0, q => {
      for (const s of [-1, 1]) { q.cyl(s * .42, 0, .05, .36, .75, BRONZE, { seg: 12 }); q.ball(s * .44, .16, .3, .38, BRONZE, { seg: 10, sy: .6, sz: 1.2 }); q.cyl(s * .82, 1.62, .02, .24, .95, BRONZE, { seg: 10, rz: s * (s > 0 ? -.75 : 2.6) }); }
      q.ball(-1.28, .86, .05, .27, BRONZE2, { seg: 9 }); q.ball(1.46, 2.3, .02, .29, BRONZE2, { seg: 9 }); q.ball(0, 1.18, 0, .92, BRONZE, { seg: 16, sy: 1.08, sz: .85 }); q.ball(0, 1.1, .4, .62, BRONZE2, { seg: 14, sz: .7 });
      q.ball(0, 2.55, .05, .82, BRONZE, { seg: 18, sy: .92 }); for (const s of [-1, 1]) { q.ball(s * .7, 3.0, 0, .3, BRONZE, { seg: 10, sz: .6 }); q.ball(s * .7, 3.0, .12, .17, BRONZE2, { seg: 8, sz: .5 }); q.ball(s * .28, 2.68, .74, .1, INK, { seg: 8 }); q.ball(s * .28 + .03, 2.72, .83, .035, CREAM, { seg: 5 }); }
      q.ball(0, 2.38, .7, .34, BRONZE2, { seg: 12, sy: .74, sz: .7 }); q.ball(0, 2.5, .95, .12, INK, { seg: 8, sy: .75 }); for (const s of [-1, 1]) q.ball(s * .1, 2.25, .93, .1, '#8a5a34', { seg: 7, sy: .35, sz: .4 });
    });
    if (o.hat) p.at(0, TL.HEAD - .12, 0, 0, TL.hat(o.hatO), 1.05);
  };

  // ---------- thang: n bậc, mỗi bậc cao .62, gốc dưới đất, dựng đứng
  TL.STEP = .62;
  TL.ladder = (n, c = '#e8a04a') => p => { const h = n * TL.STEP + .25; for (const s of [-1, 1]) p.box(s * .52, 0, 0, .15, h, .17, c); for (let i = 0; i < n; i++) p.box(0, .3 + i * TL.STEP, 0, 1.05, .13, .14, i % 2 ? '#fff0cf' : GOLD); };

  // ---------- dấu chân bùn trên nền (một bước). kind: 'cho' (chân chó: 1 đệm to, 4 ngón), 'vit' (chân vịt: 3 ngón có màng), 'giay' (đế giày), 'tho' (chân thỏ: dài, 2 ngón)
  const MUD = '#7a4f35';
  TL.foot = (kind, c = MUD) => p => {
    const d = (x, z, r, sz = 1) => p.raw(new p.T.CircleGeometry(1, 14).rotateX(-PI / 2), x, .1, z, r, 1, r * sz, c, { flat: 1 });
    if (kind === 'cho') { d(0, .22, .42, .85); for (const [x, z] of [[-.48, -.22], [-.17, -.5], [.17, -.5], [.48, -.22]]) d(x, z, .17, 1.25); }
    if (kind === 'giay') { d(0, -.28, .34, 1.35); d(0, .5, .27, .9); }
    if (kind === 'tho') { d(0, .18, .27, 2.1); for (const s of [-1, 1]) d(s * .17, -.56, .14, 1.3); }
    if (kind === 'vit') { const T = p.T, s = new T.Shape([[0, .55], [-.62, -.42], [-.3, -.3], [0, -.6], [.3, -.3], [.62, -.42]].map(a => new T.Vector2(a[0], -a[1]))); p.raw(new T.ShapeGeometry(s).rotateX(-PI / 2), 0, .1, 0, 1, 1, 1, c, { flat: 1 }); }
  };
  // hình dấu chân cho nhãn (svg)
  const FOOT = { cho: '<ellipse cx="50" cy="64" rx="24" ry="20"/><ellipse cx="20" cy="42" rx="9" ry="12"/><ellipse cx="39" cy="24" rx="9" ry="13"/><ellipse cx="61" cy="24" rx="9" ry="13"/><ellipse cx="80" cy="42" rx="9" ry="12"/>', giay: '<ellipse cx="50" cy="35" rx="20" ry="27"/><ellipse cx="50" cy="80" rx="16" ry="13"/>', tho: '<ellipse cx="50" cy="62" rx="16" ry="32"/><ellipse cx="38" cy="18" rx="8" ry="11"/><ellipse cx="62" cy="18" rx="8" ry="11"/>', vit: '<path d="M50 90 14 28l20 10L50 12l16 26 20-10Z" stroke="#7a4f35" stroke-width="6" stroke-linejoin="round"/>' };
  TL.footSvg = k => `<svg viewBox="0 0 100 100"><g fill="${MUD}">${FOOT[k]}</g></svg>`;

  // ---------- mẩu giấy nhắn: ba mẩu ghép thành lời nhắn. 0 = chiếc mũ, 1 = chữ Đ, 2 = quả trứng trong tổ
  const HATSVG = '<path d="M18 74h64" stroke="#2b2140" stroke-width="9" stroke-linecap="round"/><path d="M31 72V28h38v44Z" fill="#8a5be0" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><path d="M31 60h38v11H31Z" fill="#ffcb45"/><path d="m50 34 3 7 8 .6-6 5 2 7.4-7-4-7 4 2-7.4-6-5 8-.6Z" fill="#ffcb45"/>';
  const EGGSVG = '<ellipse cx="31" cy="51" rx="11" ry="15" fill="#cfeeff" stroke="#2b2140" stroke-width="4"/><ellipse cx="69" cy="51" rx="11" ry="15" fill="#cfeeff" stroke="#2b2140" stroke-width="4"/><ellipse cx="50" cy="47" rx="12" ry="17" fill="#cfeeff" stroke="#2b2140" stroke-width="4"/><path d="M14 56q36 14 72 0-4 30-36 30T14 56Z" fill="#b9813f" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><path d="m24 68 14 8m4-10 14 10m4-10 12 6" stroke="#f0cf7a" stroke-width="4" stroke-linecap="round"/>';
  const DSVG = '<path d="M34 20v60h14c20 0 30-12 30-30S68 20 48 20Z" fill="none" stroke="#e8392f" stroke-width="14" stroke-linejoin="round"/><path d="M18 50h32" stroke="#e8392f" stroke-width="11" stroke-linecap="round"/>';
  const EDGE = ['M8 6H88L80 26 92 48 82 72 90 94H8Z', 'M10 6H90L82 26 93 48 84 72 92 94H10L2 72 13 48 2 26Z', 'M10 6H92V94H10L2 72 13 48 2 26Z'];
  TL.noteSvg = i => `<svg viewBox="0 0 100 100"><path d="${EDGE[i]}" fill="#fffbe8" stroke="#c9a86a" stroke-width="4" stroke-linejoin="round"/>${[HATSVG, DSVG, EGGSVG][i]}</svg>`;
  TL.note = (i, s = 1.7) => p => p.sign(0, .1, 0, TL.noteSvg(i), { w: s, h: s, board: false });          // mẩu giấy dựng đứng, quay mặt về nam
  // mẩu giấy bay xuống, xoay nhẹ, dừng ở (x, z); trả lại vật để tự gỡ
  TL.drop = async (m, i, x, z, s = 2.4) => { const r = m.prop(TL.note(i, s), x - 5, 8, z - 1); G.sfx('star'); const t = C.now, k = n => { r.g.rotation.z = sin((n - t) * 5) * .35; r.g.rotation.y = sin((n - t) * 2) * .5; }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); await r.move(x, .5, z, 1900, 1); C.W.ticks.delete(k); r.g.rotation.set(0, 0, 0); return r; };

  // ---------- trứng, chim, tổ
  TL.nest = p => { for (let i = 0; i < 3; i++) p.ring(0, .12 + i * .17, 0, .62 + i * .1, .14, ['#a8743c', '#c08a4a', '#b57f41'][i], { rx: PI / 2, seg: 16 }); p.cyl(0, .02, 0, .66, .12, '#9a6733', { seg: 14 }); for (let i = 0; i < 9; i++) p.cyl(cos(i * .7) * .78, .28, sin(i * .7) * .78, .03, .5, '#e0b96a', { seg: 4, rz: cos(i * 2.1) * 1.1, rx: sin(i * 1.7) * 1.1 }); };
  // stage 0: trứng nguyên, 1: nứt, 2: hé vỏ thấy mỏ
  TL.egg = (stage = 0, c = '#bfe6f7') => p => {
    p.ball(0, .46, 0, .36, c, { seg: 14, sy: 1.28 }); for (const [a, y] of [[.5, .66], [-.7, .4], [1.4, .35], [-.1, .84], [2.6, .6], [-2, .7]]) p.ball(sin(a) * .335 * cos((y - .46) * 1.9), y, cos(a) * .335 * cos((y - .46) * 1.9), .05, '#7fb6cf', { seg: 6 });
    if (stage) for (let i = 0; i < 6; i++) p.box(-.25 + i * .1, .5 + (i % 2) * .07, .345 - Math.abs(i - 2.5) * .028, .13, .045, .06, INK, { rz: i % 2 ? .8 : -.8, flat: 1 });
    if (stage > 1) { p.ball(0, .72, .3, .17, INK, { seg: 10, sz: .4 }); p.cone(0, .72, .32, .09, .24, '#ff9a2e', { seg: 6, rx: PI / 2 }); }
  };
  TL.chick = (c = '#ffd84d') => p => { p.ball(0, .38, 0, .36, c, { seg: 12 }); p.ball(0, .84, .06, .28, c, { seg: 12 }); p.cone(0, .8, .3, .08, .2, '#ff8a2b', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .12, .9, .3, .045, INK, { seg: 6 }); p.ball(s * .36, .42, 0, .17, c, { seg: 8, sy: .7, sz: 1.2 }); p.box(s * .13, 0, .04, .05, .1, .16, '#ff8a2b'); } p.cone(0, 1.06, .04, .05, .18, c, { seg: 5 }); };
  // chim mẹ: thân xanh, bụng kem. Có vỗ cánh khi o.fly
  TL.bird = (o = {}) => p => { const c = o.c || '#3fa9f5'; p.ball(0, .55, 0, .46, c, { seg: 13, sz: 1.2 }); p.ball(0, .48, .22, .36, CREAM, { seg: 10 }); p.ball(0, 1.05, .25, .34, c, { seg: 12 }); p.cone(0, 1.02, .52, .1, .3, '#ffb52e', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .15, 1.13, .52, .055, INK, { seg: 6 }); p.cyl(s * .14, 0, .05, .035, .18, '#ff8a2b', { seg: 5 }); } p.box(0, .5, -.8, .36, .09, .6, '#2f86c9', { rx: .35 }); for (const s of [-1, 1]) p.part(s * .4, .72, 0, q => q.ball(s * .3, 0, -.05, .36, '#2f86c9', { seg: 9, sy: .22, sz: .75 }), (g, t) => { g.rotation.z = s * (o.fly ? sin(t * 16) * .8 : -1.05 + sin(t * 2) * .05); }); };
  // chiếc mũ lật ngửa làm tổ: rơm và trứng bên trong. eggs: danh sách stage của từng quả ('non' = chim con)
  TL.hatNest = (eggs = [0, 0, 0]) => p => {
    p.cyl(0, 0, 0, .8, 1.1, VIOLET, { seg: 20, r2: .72, open: false }); p.cyl(0, .82, 0, .755, .24, GOLD, { seg: 20, r2: .745 }); star(p, 0, .5, .8, .3, GOLD); p.ring(0, 1.12, 0, .95, .17, VIOLET, { rx: PI / 2, seg: 22 }); p.cyl(0, 1.06, 0, .8, .1, '#d9ab55', { seg: 16 }); for (let i = 0; i < 12; i++) p.cyl(cos(i * .55) * .68, 1.08, sin(i * .55) * .68, .03, .42, '#f0cf7a', { seg: 4, rz: cos(i * 2.3), rx: sin(i * 1.9) });
    eggs.forEach((s, i) => { const a = eggs.length > 1 ? i / eggs.length * 2 * PI + PI / 2 : 0, r = eggs.length > 1 ? .36 : 0; p.at(cos(a) * r, 1.1, sin(a) * r, 0, s === 'non' ? TL.chick() : TL.egg(s), .8); });
  };

  // ---------- nhân vật của phố dựng thành vật tạm. o: { s, x, y, z, ry, dark: bóng đen }; st: { anim } đổi được bất cứ lúc nào
  let shade = null; const DARK = () => shade || (shade = new window.THREE.MeshBasicMaterial({ color: '#4a4070' }));
  TL.pal = (id, o = {}, st = {}) => p => p.part(o.x || 0, o.y || 0, o.z || 0, () => {}, (g, t) => {
    if (!g.userData.v) { const v = (g.userData.v = C.villager({ ...C.npcs[id].look, ...(o.look || {}), ...(o.s ? { s: o.s } : {}) })); if (o.dark) v.g.traverse(k => { if (k.isMesh) k.material = DARK(); }); g.add(v.g); if (o.ry) g.rotation.y = o.ry; }
    g.userData.v.pose(st.anim || o.anim || 'idle', t); if (st.tick) st.tick(g, t);
  });

  // ---------- bệ tranh: khung ảnh đứng, hình svg hoặc emoji (vẽ sẵn mọi tranh trước khi dùng để kịp nạp)
  TL.frame = (what, o = {}) => p => { const w = o.w || 2.8, h = o.h || 2.4; p.soft(0, .35, -.1, w + .5, h + .5, .2, o.c || GOLD, { b: .09 }); p.box(0, .6, .02, w, h, .04, o.bg || CREAM, { flat: 1 }); p.sign(0, .6, .07, what, { w, h, board: false, bg: o.bg || CREAM }); for (const s of [-1, 1]) p.box(s * w * .35, 0, -.25, .16, .6, .5, '#8a5a34'); };
  TL.step = (c = '#fff3cf') => p => p.cyl(0, .1, 0, 1.6, .16, c, { seg: 24, flat: 1 });
  TL.lens = p => { p.cyl(0, 0, 0, .13, 1.1, '#8a5a34', { seg: 8 }); p.cyl(0, 1, 0, .16, .15, GOLD, { seg: 8 }); p.ring(0, 1.75, 0, .62, .1, GOLD, { seg: 22 }); p.cyl(0, 1.75, -.03, .58, .06, '#c9f0ff', { seg: 20, rx: PI / 2 }); p.box(-.2, 1.85, .06, .1, .4, .02, '#ffffff', { rz: .6 }); };
  TL.cloud = (rain = true) => p => { for (const [x, y, r] of [[0, 0, 1.1], [-1.1, -.15, .8], [1.1, -.1, .85], [.4, .5, .8]]) p.ball(x, y, 0, r, '#8f9bb8', { seg: 11, sy: .75 }); if (rain) p.part(0, 0, 0, q => { for (let i = 0; i < 14; i++) q.cyl(-1.5 + (i * .73) % 3, -1.2 - (i * .61) % 2.6, -.5 + (i * .37) % 1, .035, .35, '#7fd0ff', { seg: 4 }); }, (g, t) => { g.position.y = -((t * 5) % .8); }); };
  // chỗ đặt tượng ở quảng trường (toạ độ từ tâm khu): bên phải đài phun nước, sát sân chơi, không che đường
  TL.AT = { x: 9.4, z: -3.2 };
  TL.placeStatue = (m, o) => { const b = C.blocks.plaza; return m.prop(TL.statue(o), b.x + TL.AT.x, 0, b.z + TL.AT.z, { ry: -.28, sr: 2.2 }); };
})();

