// Truyện chiếc mũ của tượng gấu, chặng 1: sáng nay tượng gấu ở Quảng Trường mất mũ. Bum làm thám tử tập sự, soi dấu vết đêm mưa rồi lần theo dấu chân
(function () {
  const C = G.CITY, TL = C.TL, PI = Math.PI, pick = (l, n) => G.shuffle(l).slice(0, n), INK = TL.INK, NEED = 8, CC = '#fffaf0';
  const COL = { do: ['đỏ', '#e8392f'], xanh: ['xanh lá', '#4aa84e'], cam: ['cam', '#ff9330'], duong: ['xanh dương', '#3f8ff0'] }, MARK = { tim: 'trái tim', tron: 'chấm tròn' };
  const S = {
    y1: 'Hôm qua, tượng gấu còn đội chiếc mũ rất đẹp.', y2: 'Sáng nay bác ra đây. Ôi, mũ đâu mất rồi!', y3: 'Kính lúp đây. Con làm thám tử giúp bác nhé.',
    h0: 'Con xem bức tranh hôm qua của tượng gấu nhé.', hc: 'Mũ của tượng màu tím.', hs: 'Trên mũ có ngôi sao vàng.', h3a: 'Mũ của tượng không phải mũ thấp.', h3b: 'Mũ đó màu tím, và không có trái tim.', hq: 'Mình cần tìm chiếc mũ nào?',
    eC: c => `Mũ này màu ${COL[c][0]}.`, eM: k => `Mũ này có ${MARK[k]}.`, eT: 'Mũ này thấp lè tè.', eT2: 'Mũ của tượng là mũ cao.', hok: 'Đúng chiếc mũ mình đang tìm rồi!',
    n0: 'Đêm qua đã có chuyện gì nhỉ?', n1: 'Con xếp tranh, việc xảy ra trước thì đi vào trước.', n2: 'Có một bức tranh không phải chuyện đêm qua.',
    p: ['Mây đen kéo tới.', 'Rồi trời đổ mưa to.', 'Mưa tạnh, đất đầy bùn.', 'Có ai đó bước qua bùn, để lại dấu chân.'], ps: 'Mưa rơi ướt đất, rồi có dấu chân.',
    w: { 1: 'Phải có mây trước, rồi mới có mưa.', 2: 'Trời chưa mưa thì đất chưa có bùn.', 3: 'Phải có bùn ướt thì mới in dấu chân.' }, wSun: 'Đêm qua trời mưa, không có nắng đâu con.', nok: 'Vậy là bạn bí ẩn tới đây sau cơn mưa.',
    s0: 'Sáng nay có ba bạn đi qua Quảng Trường.', s2: 'Dấu chân này của bạn nào?', s3: 'Con nhìn kỹ hình bóng của từng bạn nhé.',
    f: { vit: 'Dấu này có màng, giống cái quạt.', tho: 'Dấu này dài, phía trước có hai ngón.', giay: 'Dấu này là đế giày, không có ngón chân.', cho3: 'Dấu này chỉ có ba ngón thôi.' }, own: { vit: 'Cô Vịt có bàn chân màng.', tho: 'Bà Thỏ có bàn chân dài.', giay: 'Chị kỹ sư đi giày.' }, sok: 'Còn một dấu chân lạ. Không phải của ba bạn này!',
    c0: 'Dấu chân lạ có bốn ngón tròn.', c1: 'Con nhặt hết những dấu giống hệt nhé.', c2: 'Dấu mình tìm có đủ bốn ngón tròn.', cok: 'Đủ rồi! Dấu chân đi thẳng tới bức tượng.',
    t0: 'Tượng cao lắm. Bạn ấy lấy mũ bằng cách nào nhỉ?', t1: 'Đồ vật nào giúp mình leo lên cao?', t2: 'Trong bùn có hai vết chân của một đồ vật.', t3: 'Đồ vật nào cao, và có đúng hai chân?',
    o: { ghe: 'Cái ghế thấp, đứng lên vẫn chưa tới mũ.', thung: 'Cái thùng thấp, đứng lên vẫn chưa tới mũ.', xeng: 'Cái xẻng để đào đất, không leo lên được.', o: 'Chiếc ô để che mưa, không leo lên được.' }, o3: { ghe: 'Cái ghế có bốn chân, lại thấp nữa.', bang: 'Cái bảng có hai chân, nhưng thấp quá.', co: 'Cột cờ cao, nhưng chỉ có một chân.' }, tw: 'Con tìm thứ có nhiều bậc để trèo nhé.', tok: 'Đúng rồi, cái thang! Bạn ấy có một cái thang.',
    m0: 'Con nối thang cho cao vừa tới đầu gấu nhé.', m1: 'Thêm bậc ở ô dấu cộng, bớt bậc ở ô dấu trừ.', m2: 'Thang cần tám bậc mới tới đầu gấu.', had: n => `Bây giờ thang có ${G.NUM[n]} bậc.`, m3: 'Con lấy thêm cho đủ số bậc còn thiếu nhé.', low: 'Thang còn thấp, chưa tới đầu gấu.', high: 'Thang cao quá, vượt qua đầu gấu rồi.', mw: 'Con nhìn sợi dây vàng ngang đầu gấu nhé.', why: n => `Con biết vì ${G.NUM[n]} thêm ${G.NUM[NEED - n]} là tám.`, mok: 'Vừa khít! Bạn ấy đã trèo lên như thế đó.',
    straw: 'Ơ, có cọng rơm vàng rơi xuống. Lạ quá!', go: 'Dấu chân đi ra phố kìa. Mình đi theo nhé!', r0: 'Dấu chân đi tới Thư Viện.', r1: 'Có mẩu giấy bay xuống kìa!', r2: 'Trên giấy vẽ chiếc mũ tím.', r3: 'Có ai đó viết giấy cho mình! Nhưng giấy rách mất rồi.', badge: 'Huy hiệu này tặng thám tử có đôi mắt tinh.',
  };
  // ---------- tranh vẽ
  const svg = (s, bg = '#dbe6ff') => `<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="14" fill="${bg}"/>${s}</svg>`, cloud = (y, c) => `<path d="M24 ${y + 22}a13 13 0 0 1 2-26 18 18 0 0 1 34-5 15 15 0 0 1 16 31Z" fill="${c}" stroke="${INK}" stroke-width="4"/>`;
  const drops = [26, 42, 58, 74].map((x, i) => `<path d="M${x} ${56 + i % 2 * 9}l-5 13M${x + 3} ${76 + i % 2 * 5}l-4 10" stroke="#3f8ff0" stroke-width="5" stroke-linecap="round"/>`).join(''), mud = '<path d="M8 78q10-16 28-10 14-10 28 0 20-6 28 10-4 14-42 14T8 78Z" fill="#9a6a45" stroke="#2b2140" stroke-width="4"/>', paw = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${TL.footSvg('cho').replace(/<\/?svg[^>]*>/g, '')}</g>`;
  const PIC = [svg(cloud(38, '#7b86a8') + '<path d="M70 18a10 10 0 1 0 10 13 8 8 0 0 1-10-13Z" fill="#ffe27a"/>', '#6673a8'), svg(cloud(24, '#7b86a8') + drops, '#8b98c8'), svg(mud + '<ellipse cx="44" cy="80" rx="16" ry="5" fill="#bfe3ff"/><path d="M30 20l-3 9M60 16l-3 9" stroke="#3f8ff0" stroke-width="5" stroke-linecap="round"/>', '#cfd9f5'), svg('<rect x="2" y="2" width="96" height="96" rx="14" fill="#d9b08a"/>' + paw(8, 48, .42) + paw(50, 28, .42) + paw(20, 6, .42), '#d9b08a')], SUN = svg('<g stroke="#ff9a2e" stroke-width="6" stroke-linecap="round"><path d="M50 12v10M50 78v10M12 50h10M78 50h10M23 23l7 7M70 70l7 7M23 77l7-7M70 30l7-7"/></g><circle cx="50" cy="50" r="21" fill="#ffd23f" stroke="#2b2140" stroke-width="4"/>', '#a9e1ff');
  const OLD = '<svg viewBox="0 0 120 100"><rect width="120" height="100" fill="#bfe8ff"/><path d="M0 82h120v18H0Z" fill="#f3dfb8"/><rect x="36" y="74" width="48" height="16" rx="3" fill="#efeaf5" stroke="#2b2140" stroke-width="2.5"/><g fill="#c98d4e" stroke="#2b2140" stroke-width="2.5"><circle cx="47" cy="34" r="6"/><circle cx="73" cy="34" r="6"/><ellipse cx="60" cy="64" rx="15" ry="13"/><circle cx="60" cy="43" r="16"/></g><ellipse cx="60" cy="49" rx="7" ry="5" fill="#e0a968"/><circle cx="54" cy="42" r="2" fill="#2b2140"/><circle cx="66" cy="42" r="2" fill="#2b2140"/><ellipse cx="60" cy="47" rx="2.5" ry="2" fill="#2b2140"/><g stroke="#2b2140" stroke-width="2.5"><path d="M47 30V8h26v22Z" fill="#8a5be0"/><path d="M38 30h44" stroke-width="7" stroke-linecap="round"/><path d="M39 30h42" stroke="#8a5be0" stroke-width="3" stroke-linecap="round"/></g><path d="m60 11 2.5 5.5 6 .6-4.5 4 1.4 6L60 24l-5.4 3.1 1.4-6-4.5-4 6-.6Z" fill="#ffcb45"/></svg>';
  // ---------- đồ vật
  const chair = p => { p.box(0, .95, 0, 1.3, .16, 1.2, '#ff9f6b'); p.box(0, 1.1, -.55, 1.3, 1.15, .14, '#ff9f6b'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * .52, 0, b * .46, .16, .96, .16, '#8a5a34'); };
  const THING = {
    thang: TL.ladder(8), ghe: chair, thung: p => { p.soft(0, 0, 0, 1.5, 1.1, 1.3, '#d9a066', { b: .06 }); p.box(0, .45, .66, 1.5, .2, .04, '#fff0cf'); }, xeng: p => { p.cyl(0, .8, 0, .08, 1.9, '#8a5a34', { seg: 7 }); p.box(0, 2.65, 0, .6, .14, .14, '#8a5a34'); p.soft(0, 0, 0, .8, 1, .12, '#8fa3bd', { b: .05 }); },
    o: p => { p.cyl(0, .1, 0, .06, 1.9, '#8a5a34', { seg: 6 }); p.cone(0, 1.6, 0, 1.15, .7, '#ff5d5d', { seg: 10 }); p.ball(0, 2.35, 0, .08, TL.GOLD, { seg: 6 }); }, bang: p => { for (const s of [-1, 1]) p.box(s * .7, 0, 0, .16, 1.1, .2, '#8a5a34'); p.soft(0, .8, 0, 1.9, 1.1, .16, '#4a9a6a', { b: .05 }); p.box(0, 1.2, .1, 1, .07, .03, CC); }, co: p => { p.cyl(0, 0, 0, .1, 5, '#cfd6e2', { seg: 8 }); p.ball(0, 5.05, 0, .17, TL.GOLD, { seg: 7 }); p.box(.75, 4, 0, 1.4, .85, .06, '#ff7a6b'); },
  };
  const cho3 = p => { const d = (x, z, r, k = 1) => p.raw(new p.T.CircleGeometry(1, 14).rotateX(-PI / 2), x, .1, z, r, 1, r * k, '#7a4f35', { flat: 1 }); d(0, .22, .42, .85); for (const [x, z] of [[-.42, -.3], [0, -.52], [.42, -.3]]) d(x, z, .19, 1.25); }, foot = k => p => p.at(0, 0, 0, 0, q => (k === 'cho3' ? cho3 : TL.foot(k))(q), 1.75);
  const puddle = (p, x, z, r) => { p.disc(x, z, r, '#a9784f', .03, { seg: 18 }); p.disc(x + r * .7, z + .3, r * .6, '#a9784f', .032, { seg: 14 }); p.disc(x, z, r * .5, '#a8d4ee', .045, { seg: 14 }); };

  C.mission({
    id: 'thamtul1', kid: 'bum', area: 'kn', skill: 'kn.quansat', title: 'Chiếc mũ của tượng gấu', icon: '🔎', giver: 'thitruong', levels: 3, total: [5, 6, 6],
    story: h => [`Thám tử ${h} ơi, bác cần con giúp!`, 'Tượng gấu của Quảng Trường bị mất mũ rồi.'], end: 'Con giỏi lắm! Bà Thỏ ở Thư Viện đang đợi con đó.',
    steps: async (m, lv) => {
      const b = C.blocks.plaza, X = b.x, Z = b.z, SX = X + TL.AT.x, SZ = Z + TL.AT.z, P = C.player, stShot = { x: SX - 1.5, z: SZ + 1, y: 3, yaw: -.1, dist: 14, pitch: .22 };
      // ---- tượng hôm qua, tượng sáng nay
      m.freeze(true); let statue = TL.placeStatue(m, { hat: true }); m.shot(stShot); await m.walk(SX - 5.2, SZ + 5.2); await m.say(S.y1); m.freeze(true); G.sfx('star'); const hat = m.prop(TL.hat(), SX, TL.HEAD, SZ, { s: 1.05, shadow: false }); statue.remove(); statue = TL.placeStatue(m); await hat.move(SX - 4, 13, SZ - 6, 900, 1); hat.remove(); await m.say(S.y2);
      m.carry({ build: p => p.at(0, 0, 0, 0, TL.lens, .8) }); G.sfx('pop'); await m.say(S.y3); m.carry(null); m.shot(null); C.freeze(false);

      // ---- 1. chiếc mũ nào
      const ck = pick(Object.keys(COL), 2), mk = pick(['tim', 'tron'], 1)[0], good = { ok: true }, low = { t: 1, h: { tall: .35 } }, red = c => ({ c, h: { c: COL[c][1] } }), mark = k => ({ k, h: { mark: k } });
      const hats = lv === 1 ? [good, red(ck[0]), red(ck[1])] : lv === 2 ? [good, red(ck[0]), mark(mk)] : [good, low, mark('tim'), red(ck[0])], fr = lv === 1 ? m.prop(TL.frame(OLD, { w: 3.6, h: 3 }), X - 9.8, 0, Z + .4, { ry: .25, s: 1.15 }) : null, clue = lv === 1 ? [S.h0, S.hq] : lv === 2 ? [S.hc, S.hs, S.hq] : [S.h3a, S.h3b, S.hq];
      await m.choose({ key: `mu-${lv}`, label: lv === 1 ? 'Tìm chiếc mũ giống trong tranh' : lv === 2 ? 'Tìm mũ theo hai đặc điểm' : 'Tìm mũ bằng cách loại trừ', options: hats.map(o => ({ ...o, build: p => { p.cyl(0, .1, -2.1, .8, 1, '#efe2ff', { seg: 16, r2: .65 }); p.at(0, 1.1, -2.1, 0, TL.hat(o.h), 1.15); } })), ask: clue, explain: o => (o.c ? [S.eC(o.c), S.hc] : o.k ? [S.eM(o.k), S.hs] : [S.eT, S.eT2]), after: S.hok });
      if (fr) fr.remove();

      // ---- 2. chuyện đêm qua: mỗi tranh xếp đúng thì cảnh đó hiện ra ở chỗ tượng
      const idx = lv === 1 ? [0, 1, 3] : [0, 1, 2, 3], steps = [], wide = { dist: lv === 3 ? 23 : 21, y: 2.8, pitch: .42 }; let sky = null, mudp = null;
      const soil = () => { if (!mudp) { mudp = m.prop(p => { puddle(p, SX - 2.6, SZ + 2.4, 1.3); puddle(p, SX - 7.4, SZ + .9, .9); puddle(p, SX + 1.8, SZ + 2.6, .9); }, 0, 0, 0, { shadow: false }); } };
      const show = k => { G.sfx(k === 1 ? 'pop' : 'star'); if (k === 0) sky = m.prop(TL.cloud(false), SX, 8.6, SZ, { shadow: false }); if (k === 1) { if (sky) sky.remove(); sky = m.prop(TL.cloud(true), SX, 8.6, SZ, { shadow: false }); } if (k >= 2) { if (sky) sky.remove(); sky = null; soil(); } if (k === 3) [0, 1, 2].forEach(i => steps.push(m.prop(p => p.at(0, 0, 0, .5, TL.foot('cho'), 1.2), SX - 4.6 + i * 1.3, 0, SZ + 4 - i * 1.1, { shadow: false }))); };
      await m.order({ key: `dem-mua-${lv}`, skill: 'kn.thutu', label: lv === 3 ? 'Xếp việc trong đêm mưa, bỏ tranh lạ' : 'Xếp thứ tự việc trong đêm mưa', items: [...idx.map((k, i) => ({ html: PIC[k], k, pos: i })), ...(lv === 3 ? [{ html: SUN, k: 9 }] : [])], shot: wide,
        ask: lv === 3 ? [S.n0, S.n1, S.n2] : [S.n0, S.n1], explain: o => (o.k === 9 ? S.wSun : lv === 1 && o.k === 3 ? S.ps : S.w[o.k]), placed: async (o, i) => { m.shot({ ...stShot, y: 4, dist: 17, pitch: .3 }); show(o.k); await m.say(S.p[idx[i]]); await m.nap(500); m.shot({ x: X, z: Z + 9.4, yaw: 0, ...wide }); }, after: S.nok });
      if (!mudp) soil();

      // ---- 3. trả dấu chân cho ba bạn đi qua (mức 2, 3), còn lại một dấu chân lạ
      if (lv > 1) {
        const WHO = { vit: 'npark', tho: 'nlibrary', giay: 'nbuild' }, ks = Object.keys(WHO), plain = { vit: { look: { extraHead: null, extraBody: null }, ry: .95 }, tho: {}, giay: {} }; await m.say(lv === 3 ? S.s3 : S.s0);
        await m.sort({ key: `dau-chan-ai-${lv}`, label: lv === 3 ? 'Nhìn bóng, đoán dấu chân của ai' : 'Dấu chân của bạn nào', bins: G.shuffle(ks).map(k => ({ id: k, color: '#ffe9b8', build: p => TL.pal(WHO[k], { z: -2.2, s: 1.45, ...(lv === 3 ? { dark: true, ...plain[k] } : {}) })(p) })), items: (lv === 3 ? [...ks, pick(ks, 1)[0]] : ks).map(k => ({ bin: k, html: TL.footSvg(k) })), ask: ks.map(k => S.own[k]), show: () => m.say(S.s2), explain: (it, a) => [S.f[it.bin], S.own[a.id]], brief: it => [S.f[it.bin], S.own[it.bin]], after: S.sok });
      }

      // ---- 4. nhặt dấu chân giống hệt mẫu (dấu trang trí trong cảnh đêm mưa cất đi cho khỏi lẫn)
      steps.splice(0).forEach(r => r.remove());
      const bad = lv === 1 ? ['giay', 'vit', 'giay'] : lv === 2 ? ['giay', 'tho', 'vit', 'tho'] : ['cho3', 'cho3', 'tho', 'cho3'], board = m.prop(TL.frame(TL.footSvg('cho'), { w: 3, h: 3 }), X - .2, 0, Z - 1.2, { s: 1.15 });
      await m.collect({ key: `nhat-dau-${lv}`, label: lv === 3 ? 'Tìm dấu bốn ngón, bỏ dấu ba ngón' : 'Tìm dấu chân giống mẫu', items: [...Array.from({ length: lv === 1 ? 3 : 4 }, () => ({ ok: true, k: 'cho' })), ...bad.map(k => ({ ok: false, k }))].map(o => ({ ...o, build: foot(o.k) })), ask: [S.c0, S.c1], explain: o => [S.f[o.k], S.c2], after: async () => { show(3); await m.say(S.cok); }, shot: { x: X, z: Z + 7, y: 1.4, yaw: 0, dist: 22, pitch: .72 } });
      board.remove();

      // ---- 5. lấy mũ trên cao bằng gì
      const ds = lv < 3 ? ['ghe', ...pick(['xeng', 'o', 'thung'], lv === 1 ? 1 : 2)] : pick(['ghe', 'bang', 'co'], 3); let legs = null;
      if (lv === 3) { legs = m.prop(p => { for (const s of [-1, 1]) p.disc(s * .95, 0, .5, '#6b432c', .1, { seg: 14 }); p.ring(0, .12, 0, 2, .07, TL.GOLD, { rx: PI / 2, seg: 26 }); }, X, 0, Z + 8.5, { shadow: false }); }
      await m.choose({ key: `do-vat-${lv}`, label: lv === 3 ? 'Vật cao và có hai chân' : 'Dùng gì để lên cao', gap: lv === 1 ? 6.6 : 5.6, options: ['thang', ...ds].map(k => ({ k, ok: k === 'thang', build: p => p.at(0, .1, -2.2, k === 'ghe' ? .5 : 0, THING[k], 1.05) })), ask: lv === 3 ? [S.t0, S.t2, S.t3] : [S.t0, S.t1], explain: o => (lv === 3 ? [S.o3[o.k], S.t3] : [S.o[o.k], S.tw]), after: S.tok });
      if (legs) legs.remove();

      // ---- 6. nối thang cho tới đầu gấu
      const base = lv === 1 ? 5 : lv === 2 ? pick([2, 3], 1)[0] : pick([3, 4, 5], 1)[0], LX = SX - 2.9, LZ = SZ + .3, at = { x: SX - 4.4, z: SZ + 7.4 }; let n = base, pile = [], lad = null, wood = null;
      const draw = k => { if (lad) lad.remove(); lad = m.prop(TL.ladder(k), LX, 0, LZ, { s: 1 }); }, heap = () => { while (pile.length > n - base) pile.pop().remove(); while (pile.length < n - base) { const i = pile.length; pile.push(m.prop(p => { p.box(0, .1, 0, 1.7, .3, .4, i % 2 ? '#ff9f6b' : TL.GOLD); }, at.x + .6 + (i % 2) * 2.3, 0, at.z - 1.4 + Math.floor(i / 2) * .95, { shadow: false })); } }, upd = () => (lv === 3 ? heap() : draw(n));
      const rope = m.prop(p => { p.box(-1.7, 0, 0, 3.6, .09, .09, TL.GOLD, { flat: 1 }); p.ball(-3.5, .04, 0, .16, '#ff5d5d', { seg: 8 }); }, SX, TL.HEAD + .02, SZ + .3, { shadow: false }); draw(base);
      const add = k => () => { n = Math.max(base, Math.min(lv === 3 ? base + 6 : 10, n + k)); upd(); };
      await m.make({ key: `thang-${lv}-${base}`, skill: lv === 3 ? 'so.tach' : 'kn.quansat', label: lv === 3 ? `${base} thêm mấy là ${NEED}` : 'Nối thang vừa tới đầu tượng', at, okAt: [6.4, 1.4], shot: { x: .6, z: -2.4, y: 2.6, dist: 20.5, pitch: .4 },
        build: a => { a.pad(-6.6, 1.4, '➕', add(1), { color: '#b7ec9c', y: 1.8 }); a.pad(-2.8, 1.4, '➖', add(-1), { color: '#ffb98a', y: 1.8 }); }, check: () => (n === NEED ? true : n < NEED ? 'low' : 'high'), reset: () => { n = base; draw(base); if (lv === 3) heap(); },
        solve: async fast => { while (n !== NEED) { n += n < NEED ? 1 : -1; upd(); G.sfx('pop'); if (!fast) await m.nap(700); } }, wrong: () => { n = lv === 1 ? 9 : NEED - 1; upd(); },
        ask: lv === 3 ? [S.m2, S.had(base), S.m3] : [S.m0, S.m1], explain: async r => { if (lv < 3) return m.say([S[r], S.mw]); draw(n); await m.nap(500); await m.say([S.had(n), S.m2]); draw(base); await m.say(S.had(base)); }, after: async () => { draw(NEED); if (lv === 3) { n = base; heap(); await m.say(S.why(base)); } await m.say(S.mok); } });

      // ---- cọng rơm rơi xuống: manh mối nhỏ cho chặng cuối
      m.freeze(true); m.shot({ x: SX - 1.4, z: SZ + 1.6, y: 2.4, yaw: -.1, dist: 11, pitch: .24 }); await m.walk(SX - 4.6, SZ + 4.6); const straw = m.prop(p => { for (const [a, k] of [[1.35, 0], [1.75, .12], [1.55, -.1]]) p.cyl(.75, .1 + Math.abs(k), k, .06, 1.6, '#f3c94f', { seg: 5, rz: a, flat: 1 }); }, SX - .4, 5.4, SZ + 1.2, { s: 1.3 }); await straw.move(SX - 2, .1, SZ + 3.6, 1500, .6); G.sfx('pop'); await m.say(S.straw); straw.remove(); rope.remove();

      // ---- 7. lần theo dấu chân ra phố, tới Thư Viện
      const L = C.blocks.library, to = { x: L.x - 7, z: L.z + 9 }, pts = [{ x: P.x, z: P.z }, ...C.path(P.x, P.z, to.x, to.z).slice(1)], feet = []; let left = 2.4, side = 1; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], c = pts[i], d = Math.hypot(c.x - a.x, c.z - a.z), dx = (c.x - a.x) / d, dz = (c.z - a.z) / d; let u = left; for (; u < d; u += 2.1) { side = -side; feet.push([a.x + dx * u - dz * side * .45, a.z + dz * u + dx * side * .45, Math.atan2(dx, dz) + PI]); } left = u - d; }
      m.prop(p => feet.forEach(([x, z, r]) => p.at(x, .02, z, r, TL.foot('cho'), 1.15)), 0, 0, 0, { shadow: false });
      m.carry({ build: p => p.at(0, 0, 0, 0, TL.lens, .8) }); m.shot(null); while (P.frozen) C.freeze(false); await m.go(to, { say: S.go, icon: '🐾' }); m.carry(null);
      m.freeze(true); m.shot({ x: to.x + 1.4, z: to.z - .6, y: 2, yaw: 0, dist: 11, pitch: .3 }); C.pal.spot = { x: to.x + 1.2, z: to.z + 1.5 }; await m.walk(to.x - .8, to.z + .6); await m.say(S.r0); const say = m.say(S.r1), note = await TL.drop(m, 0, to.x + 2.6, to.z - .8, 2.8); await say; await m.say([S.r2, S.r3]);
      const cup = m.prop(p => p.part(0, 0, 0, q => { q.cyl(0, 1.2, -.08, .85, .16, TL.GOLD, { seg: 24, rx: PI / 2 }); q.cyl(0, 1.2, .02, .68, .1, '#8a5be0', { seg: 22, rx: PI / 2 }); q.ring(-.08, 1.3, .16, .27, .07, CC, { seg: 16 }); q.box(.24, .82, .16, .11, .4, .07, CC, { rz: .75 }); for (const s of [-1, 1]) q.box(s * .3, -.05, -.05, .34, .75, .05, '#ff5d5d', { rz: s * .2 }); }, (g, t) => { g.rotation.y = Math.sin(t * 1.8) * .5; }), to.x - 3, 8, to.z - .4); await cup.move(to.x - 3, .1, to.z - .4, 900); G.sfx('win'); C.pal.anim = 'cheer'; await m.say(S.badge); await m.play('cheer', 900); C.pal.anim = null; void note;
    },
    lines: () => { const out = []; for (const v of Object.values(S)) if (typeof v === 'string') out.push(v); else if (typeof v === 'object') out.push(...Object.values(v)); for (const c of Object.keys(COL)) out.push(S.eC(c)); for (const k of Object.keys(MARK)) out.push(S.eM(k)); for (let n = 3; n < 12; n++) out.push(S.had(n)); for (const n of [3, 4, 5]) out.push(S.why(n)); return out; },
  });
})();


// Truyện "Ai mượn chiếc mũ của tượng gấu?", chặng 2: Bum làm phóng viên nhí ở Thư Viện. So dấu chân, chụp gần, đi hỏi, rồi úp dần ảnh trên bảng cho tới khi chỉ còn một
// Mạch suy luận: dấu chân đệm tròn => chó, mèo, cáo, sư tử. Bạn uống trà cả đêm (cái bóng) và lời kể "không có tai nhọn / bờm" loại hết, luôn còn bạn Chó
(function () {
  const G = window.G, C = G.CITY, TL = C.TL, PI = Math.PI, sin = Math.sin, cos = Math.cos, one = l => l[Math.floor(Math.random() * l.length)], INK = TL.INK, CREAM = TL.CREAM, GOLD = TL.GOLD;

  // ---------- các bạn thú trong ảnh (dáng nhân vật của phố, mặc áo trơn, không đội mũ để nhìn rõ tai)
  const DOG = p => { for (const s of [-1, 1]) p.ball(s * .63, .5, 0, .2, '#3a3148', { seg: 9, sy: 2, rz: s * .22 }); p.ball(.25, .64, .47, .2, '#8d7b94', { seg: 12, sz: .5, sy: 1.15, ry: .4 }); p.ball(.06, .29, .64, .08, '#ff7a8a', { seg: 7, sy: 1.2, sz: .4 }); };
  const PET = {
    cho: { n: 'bạn Chó', f: 'cup', foot: 'cho', look: { kind: 'dog', shoes: '#fffdf8', color: '#fffdf8', top: '#ff8f6b', extraHead: DOG } },
    meo: { n: 'bạn Mèo', f: 'nhon', foot: 'cho', look: { kind: 'cat', shoes: '#ffb566', top: '#5fd0b5' } },
    cao: { n: 'bạn Cáo', f: 'nhon', foot: 'cho', look: { kind: 'fox', shoes: '#ff8a3d', top: '#b48cff', belly: '#fffaf0' } },
    sutu: { n: 'bạn Sư Tử', f: 'bom', foot: 'cho', look: { kind: 'lion', shoes: '#ffc04d', top: '#6cb8ff' } },
    vit: { n: 'bạn Vịt', f: 'mo', foot: 'vit', look: { kind: 'duck', shoes: '#ff9f43', top: '#ff9ec4' } },
    tho: { n: 'bạn Thỏ', f: 'dai', foot: 'tho', look: { kind: 'rabbit', shoes: '#f4ece6', top: '#8fd3ff' } },
    buoi: { n: 'chị Bưởi', foot: 'giay' },
  };
  const MANE = q => { for (let i = 0; i < 12; i++) q.ball(cos(i * PI / 6) * .82, .56 + sin(i * PI / 6) * .82, -.1, .27, INK, { seg: 8 }); };          // bóng đen của Sư Tử: mép bờm lượn sóng
  const look = k => PET[k].look || C.npcs.nbuild.look;
  let shade = null; const DARK = () => shade || (shade = new window.THREE.MeshBasicMaterial({ color: '#4a4070' }));
  // st: { anim } đổi được bất cứ lúc nào
  const pet = (k, o = {}, st = {}) => p => p.part(o.x || 0, o.y || 0, o.z || 0, () => {}, (g, t) => { if (!g.userData.v) { const v = (g.userData.v = C.villager({ ...look(k), s: o.s || 1.1, ...(o.dark && k === 'sutu' ? { extraHead: MANE } : {}) })); if (o.dark) v.g.traverse(q => { if (q.isMesh) q.material = DARK(); }); g.add(v.g); g.rotation.y = o.ry || 0; } g.userData.v.pose(st.anim || o.anim || 'idle', t); if (o.hide) g.visible = cos(g.parent.rotation.y) > .05; });

  // ---------- ảnh chụp gần: chỉ thấy một phần của đầu
  const PIC = {
    nhon: '<path d="M20 60 24 12l26 24M80 60 76 12 50 36" fill="#ffb566" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><path d="m30 38 1-12 9 9M70 38l-1-12-9 9" fill="#ff9fb2"/><path d="M10 92c0-42 18-58 40-58s40 16 40 58Z" fill="#ffb566" stroke="#2b2140" stroke-width="5"/><circle cx="36" cy="68" r="5" fill="#2b2140"/><circle cx="64" cy="68" r="5" fill="#2b2140"/>',
    cup: '<path d="M18 92c0-46 14-66 32-66s32 20 32 66Z" fill="#fffdf8" stroke="#2b2140" stroke-width="5"/><path d="M30 34C8 34 4 60 12 80c10 8 18-4 18-46ZM70 34c22 0 26 26 18 46-10 8-18-4-18-46Z" fill="#3a3148" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/><circle cx="41" cy="62" r="5" fill="#2b2140"/><circle cx="59" cy="62" r="5" fill="#2b2140"/><ellipse cx="50" cy="78" rx="7" ry="5" fill="#2b2140"/>',
    bom: `<g fill="#c9702e" stroke="#2b2140" stroke-width="4">${[...Array(11)].map((_, i) => `<circle cx="${(50 + 32 * cos(i * .571)).toFixed(0)}" cy="${(52 + 32 * sin(i * .571)).toFixed(0)}" r="14"/>`).join('')}</g><circle cx="50" cy="52" r="33" fill="#c9702e"/><circle cx="50" cy="54" r="24" fill="#ffc04d"/><circle cx="41" cy="50" r="4" fill="#2b2140"/><circle cx="59" cy="50" r="4" fill="#2b2140"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#2b2140"/>`,
    mo: '<circle cx="50" cy="46" r="38" fill="#ffd84d" stroke="#2b2140" stroke-width="5"/><circle cx="36" cy="38" r="5" fill="#2b2140"/><circle cx="64" cy="38" r="5" fill="#2b2140"/><path d="M22 60q28-22 56 0-8 24-28 24T22 60Z" fill="#ff9f43" stroke="#2b2140" stroke-width="5"/><path d="M24 62q26 8 52 0" stroke="#2b2140" stroke-width="4" fill="none"/>',
    dai: '<g fill="#f4ece6" stroke="#2b2140" stroke-width="5"><ellipse cx="36" cy="32" rx="11" ry="28"/><ellipse cx="64" cy="32" rx="11" ry="28"/><path d="M16 94c0-32 14-42 34-42s34 10 34 42Z"/></g><ellipse cx="36" cy="32" rx="4" ry="18" fill="#ffb3c8"/><ellipse cx="64" cy="32" rx="4" ry="18" fill="#ffb3c8"/><circle cx="38" cy="76" r="5" fill="#2b2140"/><circle cx="62" cy="76" r="5" fill="#2b2140"/>',
    tra: '<path d="M18 40h52v22c0 18-10 28-26 28S18 80 18 62Z" fill="#5fd0b5" stroke="#2b2140" stroke-width="5"/><path d="M70 48c20-4 20 24-2 24" fill="none" stroke="#2b2140" stroke-width="6"/><path d="M32 30c-6-8 6-10 0-20m18 20c-6-8 6-10 0-20" fill="none" stroke="#8f9bb8" stroke-width="5" stroke-linecap="round"/>',
  };
  const svg = (k, no) => `<svg viewBox="0 0 100 100">${PIC[k]}${no ? '<circle cx="50" cy="50" r="45" fill="none" stroke="#e8203a" stroke-width="8"/><path d="M19 81 81 19" stroke="#fffaf0" stroke-width="13"/><path d="M18 82 82 18" stroke="#e8203a" stroke-width="7"/>' : ''}</svg>`;

  // ---------- đồ của phóng viên
  const camera = p => { p.soft(0, .1, 0, 1.5, .95, .6, '#3b4a78', { b: .14 }); p.box(0, .68, 0, 1.52, .16, .62, '#ffcb45'); p.box(-.35, 1.02, 0, .5, .2, .4, '#ff5d5d'); p.cyl(0, .55, .28, .38, .32, '#e8edf5', { seg: 18, rx: PI / 2 }); p.cyl(0, .55, .52, .28, .12, '#6cc9f5', { seg: 16, rx: PI / 2 }); p.ball(.1, .66, .64, .07, '#ffffff', { seg: 6 }); p.ball(.52, 1.05, 0, .13, '#ffffff', { seg: 8 }); };
  const plate = k => p => { p.cyl(0, .02, 0, 1.15, .1, CREAM, { seg: 22, flat: 1 }); p.at(0, .04, 0, 0, q => TL.foot(k)(q), 1.45); };
  const flash = async m => { const f = m.label('<div style="font-size:90px">📸</div>', () => ({ x: C.player.x, y: 4.6, z: C.player.z }), { far: 300 }); G.sfx('star'); await m.nap(650); f.remove(); };
  const PCOL = { cho: '#ffd9a8', meo: '#c8f2e4', cao: '#e6d9ff', sutu: '#cfe8ff' };
  // một tấm ảnh có khung; mặt sau màu nâu để khi úp là không thấy bạn nữa
  const photo = k => p => { p.soft(0, 0, -.12, 2.9, 3.2, .2, GOLD, { b: .09 }); p.box(0, .2, .0, 2.5, 2.8, .05, PCOL[k], { flat: 1 }); p.soft(0, .02, .5, 2.5, .2, 1, '#b9774a', { b: .06 }); p.box(0, .22, -.25, 2.5, 2.76, .05, '#8a5a3c'); for (const s of [-1, 1]) p.box(0, 1.5, -.29, 3, .22, .04, '#6b4430', { rz: s * .82 }); pet(k, { s: .98, y: .72, z: .45, hide: 1 })(p); };
  const wall = n => p => { const w = n * 3.3 + .6; p.soft(0, .5, -.5, w, 4, .3, '#c98a4b', { b: .1 }); p.box(0, .7, -.33, w - .4, 3.6, .04, '#e8bf86', { flat: 1 }); for (const s of [-1, 1]) p.box(s * (w / 2 - .4), 0, -.8, .3, 4.4, .3, '#8a5a34'); p.soft(0, 4.35, -.72, w, 2.35, .2, '#b9774a', { b: .1 }); p.soft(-w / 2 + 1.2, 4.55, -.45, 2.1, 1.9, .22, CREAM, { b: .08 }); p.sign(-w / 2 + 1.2, 4.7, -.31, TL.footSvg('cho'), { w: 1.6, h: 1.6, board: false }); p.sign(-w / 2 + 3.2, 4.55, -.4, TL.noteSvg(0), { w: 1.6, h: 1.6, board: false }); for (let i = 0; i < n; i++) p.sign((i - (n - 1) / 2) * 3.3, 1.5, -.25, '❓', { w: 1.5, h: 1.5, bg: 'none', board: false }); };

  // ---------- bạn nhìn thấy ở ba khu ngay cạnh Thư Viện
  const WIT = { nhome: ['home', 'Con tới Nhà Của Con hỏi bà ngoại nhé.'], nschool: ['school', 'Con tới Trường Vui hỏi thầy Voi nhé.'], nmuseum: ['museum', 'Con tới Nhà Khủng Long hỏi cô Khỉ nhé.'] };
  const CARD = { nfire: ['Đốm', 'Đây là chú Đốm Cứu Hỏa.'], npost: ['Đốm', 'Đây là bác Đốm Đưa Thư.'], nbuild: ['Bưởi', 'Đây là chị Bưởi.'], nmarket: ['Mướp', 'Đây là cô Mướp.'], nart: ['Lem', 'Đây là chú Lem.'], nbakery: ['Bông', 'Đây là cô Bông Lan.'] };
  const FEAT = { nhon: 'đôi tai nhọn', cup: 'đôi tai cụp xuống', bom: 'cái bờm', mo: 'cái mỏ', dai: 'đôi tai dài' }, up = s => s[0].toUpperCase() + s.slice(1), OUT = ['meo', 'cao', 'sutu'], HAS = { nhon: 'tai nhọn', bom: 'bờm' };

  // ---------- mọi lời nói
  const S = {
    role: 'Phóng viên nhìn thật kỹ và đi hỏi mọi người.', cam: 'Bà cho con mượn máy ảnh này.', mud: 'Dấu chân bùn trên bảng là của bạn mượn mũ.',
    ask1: 'Con tìm mọi bạn có dấu chân giống dấu trên bảng nhé.', foot: { vit: 'Chân bạn Vịt có màng.', tho: 'Chân bạn Thỏ dài lắm.', buoi: 'Chị Bưởi đi giày.' }, cmp: 'Dấu trên bảng có một đệm to, bốn ngón tròn.', ok1: 'Các bạn này có dấu chân giống nhau!', pin: 'Bà ghim ảnh lên bảng. Một bạn ở đây đã mượn mũ.',
    ask2: 'Con mang ảnh chụp gần tới đúng bạn nhé.', shot: f => `Ảnh này chụp ${FEAT[f]}.`, no: k => `${up(PET[k].n)} không có cái này.`, tip: 'Con nhìn kỹ đầu của từng bạn nhé.', ok2: 'Đúng hết rồi! Con nhìn kỹ thật đấy.',
    trip: 'Mình đi hỏi xem ai đã nhìn thấy nhé.', tea: 'Đêm mưa đó, có một bạn uống trà ở đây.', sha: 'Bạn ấy có cái bóng thế này.', ask3: 'Bóng này là của bạn nào?', shad: k => `Bóng của ${PET[k].n} có ${FEAT[PET[k].f]}.`, lookS: 'Con nhìn cái bóng to xem có gì nhé.',
    ok3: k => `Đúng rồi, ${PET[k].n} ở đây cả đêm.`, so: 'Vậy bạn ấy không ra quảng trường mượn mũ.', win: 'Đêm khuya, có bóng bạn mượn mũ đi qua đây.', back: 'Con về thư viện kể cho bà nhé.',
    clue: { nhon: 'Bạn mượn mũ không có tai nhọn.', bom: 'Bạn mượn mũ không có bờm.', both: 'Bạn mượn mũ không có tai nhọn, không có bờm.' }, clue3: { nhon: 'Tai bạn mượn mũ không giống tai mèo.', both: 'Bạn mượn mũ không có bờm, tai không giống tai mèo.' },
    drank: k => `${up(PET[k].n)} uống trà cả đêm.`, ask4: 'Con úp ảnh những bạn không mượn mũ nhé.', keep: 'Bạn Chó có tai cụp, không có bờm. Con để lại nhé.', has: k => `${up(PET[k].n)} có ${HAS[PET[k].f]}, nên không phải bạn ấy.`, ok4: 'Chỉ còn một ảnh thôi. Là một bạn chó!',
    ask5: k => `Vì sao mình biết không phải ${PET[k].n}?`, how5: 'Con đi vào hình có lý do đúng nhé.', bad5: { tra: 'Bạn uống trà cả đêm là bạn khác.', nhon: 'Bạn ấy đâu có tai nhọn con nhỉ.', bom: 'Bạn ấy đâu có bờm con nhỉ.', mo: 'Bạn ấy đâu có mỏ con nhỉ.' }, ok5: { tra: 'Con biết vì bạn ấy uống trà cả đêm.', nhon: 'Con biết vì bạn ấy có tai nhọn.', bom: 'Con biết vì bạn ấy có bờm.' },
    fall: 'Ơ, gió thổi một mẩu giấy tới kìa!', let: 'Đây là chữ Đ, chữ đầu của một cái tên.', ask6: 'Con tìm mọi tên bắt đầu bằng chữ Đ nhé.', bar: 'Chữ Đ có một nét gạch ngang ở bên trái.', two: ['Bạn chó tên có chữ Đ là Đốm.', 'Nhưng phố mình có hai bạn Đốm!'], who: 'Bạn Đốm nào đã mượn mũ nhỉ?',
  };

  C.mission({
    id: 'thamtul2', after: 'thamtul1', kid: 'bum', area: 'kn', skill: 'kn.suyluan', title: 'Phóng viên đi hỏi chuyện', icon: '📸', giver: 'nlibrary', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, dấu chân bùn dẫn tới thư viện của bà!`, 'Ai đã mượn chiếc mũ của tượng gấu nhỉ?', 'Con làm phóng viên nhí giúp bà nhé?'], end: 'Mai con tới Bưu Điện hỏi bác Đốm nhé!',
    async steps(m, lv) {
      const b = C.blocks.library, at = { x: b.x, z: b.z + 8 }, SUS = G.shuffle(lv === 1 ? ['cho', 'meo', 'sutu'] : ['cho', 'meo', 'cao', 'sutu']), n = SUS.length, X = one(SUS.filter(k => k !== 'cho')), BZ = b.z - 2.7, px = i => b.x + (i - (n - 1) / 2) * 3.3;
      const left = SUS.filter(k => k !== 'cho' && k !== X), ck = left.every(k => PET[k].f === 'nhon') ? 'nhon' : left.every(k => PET[k].f === 'bom') ? 'bom' : 'both', clue = (lv === 3 && S.clue3[ck]) || S.clue[ck], W = G.shuffle(Object.keys(WIT)).slice(0, lv === 1 ? 1 : 2), w1 = W[0], w2 = W[W.length - 1];
      // xuống xe rồi thì xe tự lùi ra lề, trả lại sân chơi trống
      const park = q => { const c = C.player.car; m.unride(); if (!c) return; const x = c.x, z = c.z, a = c.yaw, tx = q.x + (x > q.x ? 13.6 : -13.6), tz = q.z + 13.2; m.tween(900, u => { c.x = x + (tx - x) * u; c.z = z + (tz - z) * u; c.yaw = a * (1 - u); c.g.position.set(c.x, .14, c.z); c.g.rotation.y = c.yaw; }).catch(() => {}); };
      const SH = s => m.shot({ yaw: 0, ...s });

      // ---- mở đầu: bảng ảnh của bà, máy ảnh
      m.freeze(true); m.prop(wall(n), b.x, 0, BZ, { shadow: false }); SH({ x: at.x, z: BZ + 2, y: 2.8, dist: 15, pitch: .28 }); await m.walk(at.x + 2.6, at.z - 2.4); const cam = m.prop(camera, at.x - 2, 4.5, at.z - 2.6, { s: 1.2 }); G.sfx('star'); await Promise.all([cam.move(at.x - 2, 1.1, at.z - 2.6, 900), m.say([S.role, S.cam])]); cam.remove(); await flash(m); await m.say(S.mud);

      // ---- 1. dấu chân nào giống dấu trên bảng
      const odd = lv === 1 ? ['vit', 'tho'] : ['vit', 'tho', 'buoi'], all = [...SUS, ...odd], sp = (all.length > 5 ? [[-9, -4.4], [-3, -4.4], [3, -4.4], [9, -4.4], [-6, 1.7], [0, 1.2], [6, 1.7]] : [[-6.6, -4.2], [0, -4.4], [6.6, -4.2], [-3.4, 1.6], [3.4, 1.6]]).map(([x, z]) => ({ x: at.x + x, z: at.z + z }));
      await m.collect({ key: `dau-chan-${lv}`, skill: 'kn.quansat', label: `Tìm ${n} bạn có dấu chân giống mẫu`, items: all.map(k => ({ k, ok: PET[k].foot === 'cho', build: p => { pet(k, { z: -2.15, s: 1.15 })(p); plate(PET[k].foot)(p); } })), ask: S.ask1, explain: o => [S.foot[o.k], S.cmp], brief: o => S.foot[o.k], spots: G.shuffle(sp), shot: { x: at.x, z: at.z - 1.8, y: 2, yaw: 0, dist: all.length > 5 ? 23.5 : 21.5, pitch: .62 }, after: S.ok1 });
      m.freeze(true); SH({ x: at.x, z: BZ + 1, y: 2.4, dist: 14, pitch: .22 }); const PH = {}, down = {};
      const said = m.say(S.pin); for (const [i, k] of SUS.entries()) { PH[k] = m.prop(photo(k), px(i), 5, BZ + .1, { shadow: false }); down[k] = false; await PH[k].move(px(i), .75, BZ + .1, 350); G.sfx('pop'); } await said;

      // ---- 2. ảnh chụp gần: tai nhọn, tai cụp, bờm…
      const who2 = lv === 1 ? ['cho', 'meo', 'sutu'] : lv === 2 ? ['cho', 'meo', 'sutu', one(['vit', 'tho'])] : ['cho', 'meo', 'sutu', 'vit', 'tho'];
      await m.sort({ key: `chup-gan-${lv}`, skill: 'kn.quansat', label: 'Nối ảnh chụp gần với đúng con vật', bins: G.shuffle(who2).map(k => ({ id: k, k, build: p => { TL.step()(p); pet(k, { z: -1.75, s: 1.2 })(p); } })), items: who2.map(k => ({ bin: k, f: PET[k].f, html: svg(PET[k].f) })), ask: S.ask2, show: it => m.say(S.shot(it.f)), explain: (it, o) => [S.no(o.k), S.tip], brief: (it, o) => S.no(o.k), after: S.ok2 });

      // ---- 3. đi hỏi: bạn uống trà cả đêm là ai? Lời kể thứ nhất
      await m.say(S.trip); m.carry({ build: p => p.at(0, 0, 0, 0, camera, .9) }); if (lv > 1) { m.carry(null); await m.ride('buggy'); }
      const talk = async (id, lines) => { m.freeze(true); const w = C.who(id), P = C.player, yaw = C.openYaw((w.x + P.x) / 2, (w.z + P.z) / 2, 11, Math.atan2(P.x - w.x, P.z - w.z) + .6, .32); m.shot({ x: (w.x + P.x) / 2, z: (w.z + P.z) / 2, y: 2, yaw, dist: P.car ? 14 : 11, pitch: .32 }); await flash(m); await m.say(lines, id); m.shot(null); C.freeze(false); };
      await m.go(w1, { say: WIT[w1][1], icon: '🎤' }); park(C.blocks[WIT[w1][0]]); await talk(w1, S.tea);
      const q = C.blocks[WIT[w1][0]], qa = { x: q.x, z: q.z + 8 }, o3 = [X, ...G.shuffle(Object.keys(PET).filter(k => PET[k].f && PET[k].f !== PET[X].f)).slice(0, lv === 1 ? 1 : lv === 2 ? 2 : 3)]; m.carry(null);
      const scr = m.prop(p => { p.soft(0, 0, -.3, 6.2, 7.4, .3, '#8a5a34', { b: .1 }); p.box(0, .3, -.12, 5.6, 6.8, .05, '#fff3c9', { flat: 1 }); pet(X, { dark: 1, s: 2.1, y: 1.05, z: .35, ry: lv === 3 ? .55 : 0 })(p); }, qa.x, 0, qa.z - 8.2, { shadow: false }), cup = m.prop(p => p.at(0, 0, 0, 0, r => { r.cyl(0, 0, 0, .8, 1, '#c98a4b', { seg: 14, r2: 1 }); r.cyl(0, 1, 0, .34, .4, '#5fd0b5', { seg: 12, r2: .42 }); r.ring(.45, 1.2, 0, .18, .05, '#45b096', { seg: 10 }); }), qa.x + 4.6, 0, qa.z - 7);
      const s3 = { x: qa.x, z: qa.z - 2.6, y: 2.6, yaw: 0, dist: 20, pitch: .4 };
      await m.choose({ key: `bong-${PET[X].f}-${lv}`, skill: 'kn.quansat', label: `Bóng này là của ${PET[X].n}`, at: qa, shot: s3, options: o3.map(k => ({ k, ok: k === X, build: p => { TL.step()(p); pet(k, { z: -1.7, s: 1.15 })(p); } })), ask: () => m.say([S.sha, S.ask3], w1), explain: o => [S.shad(o.k), S.lookS], brief: o => S.shad(o.k), after: () => m.say([S.ok3(X), S.so], w1) });
      scr.remove(); cup.remove();
      if (w2 !== w1) { await m.ride('buggy'); await m.go(w2, { say: WIT[w2][1], icon: '🎤' }); park(C.blocks[WIT[w2][0]]); }
      await talk(w2, [S.win, clue, S.back]); if (lv > 1) await m.ride('buggy');

      // ---- 4. úp ảnh những bạn đã bị loại; mẩu ghi chép treo trên bảng để bé nhìn lại
      const kx = i => b.x + (n * 3.3 + .6) / 2 - 1.1 - i * 1.9, notes = ck === 'both' ? ['nhon', 'bom'] : [ck];
      if (lv > 1) { await m.go('library', { icon: '📌' }); park(b); } else await m.go('library', { icon: '📌' });
      notes.forEach((k, i) => m.prop(p => { p.soft(0, 0, 0, 1.75, 1.75, .16, CREAM, { b: .07 }); p.sign(0, .08, .1, svg(k, true), { w: 1.6, h: 1.6, board: false }); }, kx(i), 4.5, BZ - .45, { shadow: false }));
      if (lv < 3) { const i = SUS.indexOf(X); m.prop(p => { p.soft(0, 0, 0, .95, .95, .1, CREAM, { b: .04 }); p.sign(0, .06, .07, svg('tra'), { w: .82, h: .82, board: false }); }, px(i) + .85, .95, BZ + 1.15, { shadow: false }); }
      const gone = SUS.filter(k => k !== 'cho'), flip = (k, v) => { if (down[k] === v) return; down[k] = v; const a = v ? 0 : PI, g = PH[k].g; m.tween(380, u => { g.rotation.y = a + (v ? 1 : -1) * u * PI; }).catch(() => {}); };
      const wrong4 = k => (k === 'cho' ? S.keep : k === X ? S.drank(X) : S.has(k));
      await m.make({ key: `loai-tru-${lv}`, label: lv === 1 ? 'Loại trừ 2 bạn, còn 1' : 'Loại trừ 3 bạn theo lời kể, còn 1', okAt: [7.6, .6], shot: { z: -4.4, y: 1.9, dist: 20, pitch: .4 },
        build(a) { SUS.forEach((k, i) => a.pad((i - (n - 1) / 2) * 3.7, -4.6, '', () => flip(k, !down[k]), { color: PCOL[k], r: 1.45 })); },
        check: () => (down.cho ? 'cho' : gone.find(k => !down[k]) || true), reset: () => SUS.forEach(k => flip(k, false)),
        solve: async fast => { flip('cho', false); for (const k of gone) { if (!down[k]) { flip(k, true); G.sfx('pop'); } if (!fast) { await m.say(k === X ? S.drank(k) : S.has(k)); await m.nap(300); } } },
        wrong: () => { flip('cho', true); flip(gone[0], true); },
        ask: () => m.say([S.drank(X), clue, S.ask4]), explain: r => m.say([wrong4(r), S.drank(X), clue].filter((x, i, l) => l.indexOf(x) === i)), brief: r => m.say(wrong4(r)), after: async () => { m.shot({ x: px(SUS.indexOf('cho')), z: BZ, y: 2.4, yaw: 0, dist: 9, pitch: .2 }); G.sfx('win'); await m.say(S.ok4); await m.nap(500); } });

      // ---- 5. vì sao con biết? (mức 2, 3)
      if (lv > 1) {
        const Y = lv === 2 ? one(left) : one(gone), ok = Y === X ? 'tra' : PET[Y].f, other = G.shuffle(['nhon', 'bom', 'mo'].filter(f => f !== PET[Y].f)), opt = [ok, ...(Y === X ? other.slice(0, 2) : ['tra', other[0]])]; flip(Y, false);
        await m.choose({ key: `vi-sao-${ok}`, label: `Vì sao không phải ${PET[Y].n}`, options: opt.map(k => ({ k, ok: k === ok, html: svg(k) })), shot: { z: at.z - 2.4, y: 2.8, dist: 20, pitch: .4 }, ask: () => m.say([S.ask5(Y), S.how5]), explain: o => [S.bad5[o.k], S.drank(X), clue], brief: o => S.bad5[o.k], after: S.ok5[ok] });
      }

      // ---- 6. mẩu giấy có chữ Đ: hai bạn Đốm!
      m.freeze(true); SH({ x: at.x, z: at.z - 3.6, y: 2, dist: 14, pitch: .3 }); await m.walk(at.x + 3, at.z - .6); const f = TL.drop(m, 1, at.x - .4, at.z - 3.4); await Promise.all([f, m.say(S.fall)]); await m.say(S.let); const nt = await f; await nt.move(b.x - (n * 3.3 + .6) / 2 + 4.95, 4.45, BZ - .4, 800, 2); nt.g.scale.setScalar(.68); G.sfx('pop');
      const ids = ['nfire', 'npost', ...G.shuffle(['nbuild', 'nmarket', 'nart', 'nbakery']).slice(0, lv + 1)], ps = [[-9, -4.2], [-3, -4.4], [3, -4.4], [9, -4.2], [-6, 3.2], [6, 3.2]].map(([x, z]) => ({ x: at.x + x, z: at.z + z }));
      await m.collect({ key: `chu-dd-${lv}`, skill: 'tv.hoa', label: 'Tìm tên bắt đầu bằng chữ Đ', items: ids.map(id => ({ id, ok: CARD[id][0] === 'Đốm', y: 3.7, html: `<span style="font-size:44px;line-height:1.1"><b style="color:#e8392f;font-size:58px">${CARD[id][0][0]}</b>${CARD[id][0].slice(1)}</span>`, build: p => TL.pal(id, { z: -.6 })(p) })), ask: S.ask6, explain: o => [CARD[o.id][1], S.bar], brief: o => CARD[o.id][1], found: o => CARD[o.id][1], spots: G.shuffle(ps).slice(0, ids.length), shot: { x: at.x, z: at.z - 1.6, y: 2.2, yaw: 0, dist: 23, pitch: .56 } });

      // ---- kết: hai bạn Đốm đứng cạnh nhau, dấu hỏi to
      m.freeze(true); SH({ x: at.x, z: at.z - 3.6, y: 2.5, dist: 14, pitch: .26 }); const sa = { anim: 'walk' }, sb = { anim: 'walk' }, A = m.prop(TL.pal('nfire', {}, sa), at.x - 9, 0, at.z - 3.8), B = m.prop(TL.pal('npost', {}, sb), at.x + 9, 0, at.z - 3.8);
      await Promise.all([m.walk(at.x + .2, at.z + .6), A.move(at.x - 2.3, 0, at.z - 3.8, 1300), B.move(at.x + 2.3, 0, at.z - 3.8, 1300)]); sa.anim = sb.anim = 'wave'; m.label('<div style="font-size:120px;font-weight:900;color:#8a5be0;-webkit-text-stroke:5px #fffaf0">?</div>', { x: at.x, y: 3.4, z: at.z - 3.8 }, { far: 300 }); G.sfx('star'); await m.say(S.two); await flash(m); await m.say(S.who); await m.nap(500);
    },
    lines: () => [
      ...Object.values(S).filter(v => typeof v === 'string'), ...['foot', 'clue', 'clue3', 'bad5', 'ok5', 'two'].flatMap(k => Object.values(S[k])),
      ...Object.keys(FEAT).map(S.shot), ...['cho', 'meo', 'sutu', 'vit', 'tho'].map(S.no), ...Object.keys(PET).filter(k => PET[k].f).map(S.shad), ...OUT.flatMap(k => [S.ok3(k), S.drank(k), S.has(k), S.ask5(k)]),
      ...Object.values(WIT).map(w => w[1]), ...Object.values(CARD).map(c => c[1]),
    ],
  });
})();


// Truyện "Ai mượn chiếc mũ của tượng gấu?", chặng 3: Hai bạn Đốm.
// Bum làm người đưa thư tập sự ở Bưu Điện: xếp lại một ngày của bác Đốm, dán tem, giao thư khắp phố, rồi suy ra bạn mang thang là chú Đốm nào.
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, pick = (l, n) => G.shuffle(l).slice(0, n), one = l => pick(l, 1)[0];
  const INK = '#2b2140', GOLD = '#ffcb45', CREAM = '#fffaf0', NAVY = '#2f4a86', SKY = '#3aa3dc', RED = '#ee4350', BAG = '#b8683a', K = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- tranh một ngày của bác Đốm (120 x 100). time chỉ hiện ở mức dễ: mặt trời mọc, nắng chiều, trăng và mưa
  const dog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 26Q-20 2 0 2T17 26Z" fill="${SKY}" ${K}/><circle r="18" cy="-10" fill="#fff" ${K}/><ellipse cx="-18" cy="-8" rx="6" ry="12" fill="${INK}"/><ellipse cx="18" cy="-8" rx="6" ry="12" fill="${INK}"/><circle cx="7" cy="-12" r="6" fill="${INK}"/><circle cx="-7" cy="-12" r="2.6" fill="${INK}"/><circle cx="7" cy="-12" r="2.4" fill="#fff"/><ellipse cy="-5" rx="4" ry="3" fill="${INK}"/><path d="M-18-20Q-16-36 0-36T18-20Z" fill="${SKY}" ${K}/><path d="M-20-20H22" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/><circle cy="-28" r="4" fill="${GOLD}"/></g>`;
  const env = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-16-11H16V11H-16Z" fill="#fffbe8" ${K}/><path d="m-16-11 16 12 16-12" fill="none" ${K}/></g>`;
  const ACT = {
    lay: { t: 'lấy thư', time: 0, d: `<path d="M12 84V44Q12 22 32 22T52 44V84Z" fill="${RED}" ${K}/><path d="M20 46H44" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${env(32, 66, .8)}${env(60, 80, .7, -12)}${dog(88, 62)}` },
    hoa: { t: 'tưới hoa', time: 0, d: `<path d="M8 88H50L46 74H12Z" fill="#c9744a" ${K}/><path d="M20 74V52M38 74V46" stroke="#4aa84e" stroke-width="5"/><circle cx="20" cy="46" r="10" fill="#ff7ab0" ${K}/><circle cx="38" cy="38" r="10" fill="${GOLD}" ${K}/><path d="M56 60 48 46l8-3 8 11h12v18H56Z" fill="#5fd0b5" ${K}/>${dog(92, 62)}` },
    pho: { t: 'ăn phở', time: 1, d: `<path d="M6 58H62Q60 86 34 86T6 58Z" fill="#5fb6ef" ${K}/><ellipse cx="34" cy="58" rx="28" ry="7" fill="#fff0c4" ${K}/><path d="M18 57q6-6 11 0t11 0 10 0" fill="none" stroke="#e8a95a" stroke-width="4"/><path d="M22 44q-6-8 0-14M36 42q-6-8 0-16M50 44q-6-8 0-14" fill="none" stroke="#b9a8c9" stroke-width="4" stroke-linecap="round"/>${dog(90, 62)}` },
    giao: { t: 'giao thư', time: 2, d: `<path d="M10 86V50h46v36Z" fill="#ffe2b0" ${K}/><path d="M4 52 33 26 62 52Z" fill="#e8604c" ${K}/><path d="M26 86V64h15v22Z" fill="#8a5a34" ${K}/>${dog(94, 60)}${env(68, 72, .8, -8)}` },
    qua: { t: 'gói quà', time: 2, d: `<path d="M10 48H58V86H10Z" fill="#ff9ec4" ${K}/><path d="M34 48V86M10 64H58" stroke="${GOLD}" stroke-width="8"/><path d="M34 46Q14 22 18 40T34 46Q54 22 50 40T34 46" fill="${GOLD}" ${K}/>${dog(90, 62)}` },
    tem: { t: 'dán tem', time: 3, d: `<path d="M6 40H64V84H6Z" fill="#fffbe8" ${K}/><path d="M42 46H58V64H42Z" fill="${RED}" ${K}/><path d="M14 58H34M14 70H30" stroke="#b9a8c9" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="55" r="4" fill="${GOLD}"/>${dog(92, 62)}` },
  };
  const NIGHT = '<rect width="120" height="100" rx="12" fill="#46518f"/><path d="M22 6A14 14 0 1 0 34 26A12 12 0 0 1 22 6Z" fill="#ffe58a"/><path d="m44 10-4 10m20-14-4 10m20-8-4 10m20-12-4 10m22-4-4 10M60 26l-3 8" stroke="#9fd8ff" stroke-width="4" stroke-linecap="round"/>';
  const BG = ['<rect width="120" height="100" rx="12" fill="#ffe7a8"/><circle cx="60" cy="24" r="0"/><path d="M42 30a18 18 0 0 1 36 0Z" fill="#ffb52e"/><path d="M60 4V-1M40 12l-5-4M80 12l5-4" stroke="#ff9f43" stroke-width="4"/>', '<rect width="120" height="100" rx="12" fill="#bfe9ff"/><circle cx="60" cy="16" r="12" fill="#ffc21f"/>', '<rect width="120" height="100" rx="12" fill="#ffc9a3"/><circle cx="62" cy="24" r="13" fill="#ff7a4a"/>', NIGHT];
  const pic = (a, sky) => `<svg viewBox="0 0 120 100">${sky || a === 'tem' ? BG[ACT[a].time] : '<rect width="120" height="100" rx="12" fill="#fff3d6"/>'}${ACT[a].d}</svg>`;

  // ---------- nơi nhận thư trong phố
  const PL = {
    bakery: { n: 'Tiệm Bánh', e: '🧁', npc: 'nbakery', g: 'an', c: 'Nơi này nướng bánh thơm phức.', no: 'Ở đó không nướng bánh.' }, icecream: { n: 'Tiệm Kem', e: '🍦', npc: 'nicecream', g: 'an', c: 'Nơi này có món lạnh, ăn là tan.', no: 'Ở đó không bán món lạnh.' }, market: { n: 'Chợ Trái Cây', e: '🍉', npc: 'nmarket', g: 'an', c: 'Nơi này có dưa hấu, cam và chuối.', no: 'Ở đó không bán trái cây.' },
    aqua: { n: 'Thủy Cung', e: '🐠', npc: 'naqua', g: 'thu', c: 'Nơi này có cá bơi sau tấm kính.', no: 'Ở đó không nuôi cá.' }, zoo: { n: 'Sở Thú', e: '🦒', npc: 'nzoo', g: 'thu', c: 'Nơi này có hươu cao cổ.', no: 'Ở đó không có hươu cao cổ.' }, library: { n: 'Thư Viện', e: '📚', npc: 'nlibrary', c: 'Nơi này cho mượn sách.' } }, PK = Object.keys(PL);
  const SAME = { an: 'Nơi này bán đồ ăn.', thu: 'Nơi này có nhiều con vật.' };
  // manh mối của phong bì gửi tới k khi có các lựa chọn all. Mức 3: hai bước (điều giống nhau, rồi điều không có)
  const clue = (k, all, lv) => { const o = all.find(x => x !== k && PL[x].g && PL[x].g === PL[k].g); return lv === 3 && o ? [SAME[PL[k].g], PL[o].no] : [PL[k].c]; };
  const places = (lv, n) => { if (n === 2) return pick(PK, 2); if (lv < 3) return pick(PK, 3); const g = one(['an', 'thu']); return G.shuffle([...pick(PK.filter(k => PL[k].g === g), 2), ...pick(PK.filter(k => PL[k].g !== g), 1)]); };

  // ---------- tem
  const ST = { sao: { t: 'ngôi sao', c: '#8a5be0' }, hoa: { t: 'bông hoa', c: '#5cc54a' }, thuyen: { t: 'con thuyền', c: '#3aa3dc' } }, SK = Object.keys(ST);
  const stampArt = { sao: p => C.TL.star(p, 0, 1.05, .2, .62, GOLD), hoa: p => { for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 3) * .36, 1.05 + sin(i * PI / 3) * .36, .18, .24, '#ff7ab0', { seg: 8, sz: .4 }); p.ball(0, 1.05, .24, .22, GOLD, { seg: 9, sz: .5 }); }, thuyen: p => { p.box(0, .55, .16, 1.05, .22, .14, '#8a4a28'); p.cyl(0, .72, .16, .04, .95, '#8a4a28', { seg: 5 }); p.cone(.24, .8, .16, .34, .8, CREAM, { seg: 4, sz: .3 }); p.cone(-.22, .8, .16, .24, .55, RED, { seg: 4 }); } };
  const stamp = k => p => { p.box(0, 0, 0, 1.75, 2.1, .1, '#ffffff', { flat: 1 }); for (let i = 0; i < 6; i++) for (const s of [0, 1]) p.ball(-.73 + i * .29, s * 2.1, 0, .11, '#ffffff', { seg: 6, sz: .5 }); p.box(0, .16, .06, 1.45, 1.78, .05, ST[k].c, { flat: 1 }); stampArt[k](p); };
  const bigEnv = p => { p.soft(0, .9, -.15, 9.4, 4.3, .3, '#f0d9a2', { b: .1 }); p.box(0, 1.05, .02, 9.1, 4, .04, '#fffbe8', { flat: 1 }); for (let i = 0; i < 12; i++) { p.box(-4.2 + i * .764, 4.95, .06, .42, .16, .03, i % 2 ? SKY : RED, { flat: 1 }); p.box(-4.2 + i * .764, 1.06, .06, .42, .16, .03, i % 2 ? RED : SKY, { flat: 1 }); } for (const x of [-2.7, 0, 2.7]) p.box(x, 1.75, .05, 1.95, 2.3, .03, '#e9dcc0', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 3.4, 0, -.4, .3, 1.2, .8, '#8a5a34'); };

  // ---------- phong bì, thùng thư, món đồ của hai bạn Đốm
  const letter = e => p => { p.soft(0, 0, 0, 2.3, 1.55, .16, '#fffbe8', { b: .06 }); for (const ry of [0, PI]) p.at(0, 0, 0, ry, q => { for (const s of [-1, 1]) q.box(s * .55, .98, .1, 1.35, .07, .03, '#d9bd84', { rz: s * .48, flat: 1 }); if (e) q.sign(0, .18, .13, e, { w: 1.1, h: 1.1, bg: 'none', board: false }); else C.TL.star(q, 0, .62, .12, .26, RED); }); };          // hai mặt như nhau vì bé hay quay lưng lại máy quay
  const inbox = (e, c) => p => { C.TL.step('#fff3cf')(p); p.at(0, 0, -2.1, 0, q => { q.cyl(0, 0, 0, .2, 1.1, '#8a5a34', { seg: 8 }); q.soft(0, 1, 0, 2, 1.3, 1.4, c, { b: .16 }); q.cyl(0, 2.2, -.7, 1, 1.4, c, { rx: PI / 2, seg: 18 }); q.box(0, 2.25, .72, 1.2, .16, .06, INK); q.box(1.1, 2, 0, .1, 1.1, .14, GOLD); q.box(1.1, 2.9, .25, .1, .4, .55, GOLD); q.sign(0, 1.08, .74, e, { w: 1.1, h: 1.1, bg: 'none', board: false }); }); };
  const OWN = {
    mudo: { b: 'nfire', i: p => { p.ball(0, .3, 0, .85, '#e8392f', { seg: 16, sy: .8 }); p.cyl(0, .22, 0, 1.15, .13, '#c92a24', { seg: 20 }); p.ball(0, .35, 0, .12, GOLD, { seg: 8, ry2: .72, sz: 7 }); p.cyl(0, .5, .74, .3, .1, GOLD, { seg: 12, rx: PI / 2 - .3 }); } },
    ao: { b: 'nfire', i: p => { p.cyl(0, 0, 0, .75, 1.35, '#ffb52e', { r2: .5, seg: 14 }); for (const y of [.32, .85]) p.cyl(0, y, 0, .77 - y * .17, .16, '#ff7a2f', { seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .5, 1.2, 0, .2, .85, '#ffb52e', { seg: 8, rz: s * -2.3 }); } },
    voi: { b: 'nfire', i: p => { for (const [r, c] of [[.85, '#e8392f'], [.6, CREAM], [.36, '#e8392f']]) p.ring(0, .95, 0, r, .15, c, { seg: 22 }); p.cyl(.85, .5, .1, .13, .95, '#e8392f', { seg: 9, rz: -.9 }); p.cyl(1.5, 1, .1, .16, .55, GOLD, { seg: 10, r2: .24, rz: -.9 }); } },
    muxanh: { b: 'npost', i: p => { p.cyl(0, .1, 0, .75, .3, NAVY, { seg: 18 }); p.cyl(0, .35, 0, .78, .3, SKY, { seg: 18, r2: 1 }); p.ball(0, .68, 0, 1, SKY, { seg: 16, sy: .22 }); p.ball(0, .14, .6, .7, '#22365f', { seg: 14, sy: .12, sz: .8 }); p.ball(0, .52, .86, .26, GOLD, { seg: 12, sz: .35 }); } },
    tui: { b: 'npost', i: p => { p.soft(0, 0, 0, 1.6, 1.15, .6, BAG, { b: .15 }); p.box(-.3, .85, -.05, .8, .6, .06, CREAM, { rz: .14 }); p.box(.35, .85, .02, .7, .5, .06, '#cfe8f8', { rz: -.16 }); p.soft(0, .5, .22, 1.66, .7, .34, '#cf7f4a', { b: .12 }); p.box(0, .62, .4, .42, .3, .05, CREAM); p.ring(0, 1.1, -.12, .78, .07, '#8a4a28', { seg: 18 }); } },
    aoxanh: { b: 'npost', i: p => { p.cyl(0, 0, 0, .75, 1.35, SKY, { r2: .5, seg: 14 }); p.cyl(0, .3, 0, .73, .16, NAVY, { seg: 14, r2: .71 }); p.box(0, .28, .72, .3, .22, .08, GOLD); for (const s of [-1, 1]) p.cyl(s * .5, 1.2, 0, .2, .85, SKY, { seg: 8, rz: s * -2.3 }); } },
  };
  const pigeon = o => C.TL.bird({ c: '#f4f1fa', ...o });

  // ---------- mọi lời nói
  const DAY = { lay: 'Buổi sáng, bác lấy thư.', hoa: 'Buổi sáng, bác tưới hoa.', pho: 'Buổi trưa, bác ăn phở.', giao: 'Buổi chiều, bác giao thư.', qua: 'Buổi chiều, bác gói quà.', tem: 'Đêm mưa to, bác dán tem tới sáng.' };
  const REL = { lay: 'Trước khi ăn phở, bác lấy thư.', hoa: 'Trước khi ăn phở, bác tưới hoa.', giao: 'Sau khi ăn phở, bác giao thư.', qua: 'Sau khi ăn phở, bác gói quà.' };
  const S = {
    ask1: 'Con đi qua các tranh, từ việc đầu tiên nhé.', this1: a => `Đây là lúc bác ${ACT[a].t}.`, early: 'Trước đó còn một việc nữa.', ok1: ['Vậy là đêm mưa, bác ở bưu điện.', 'Bác không ra chỗ tượng gấu đâu.'],
    left: k => `Tem ${ST[k].t} ở bên trái.`, mid: k => `Tem ${ST[k].t} ở giữa.`, not: k => `Tem ${ST[k].t} không ở giữa.`, rel: (a, b) => `Tem ${ST[a].t} ở bên trái tem ${ST[b].t}.`, ask2: 'Con vào từng ô để đổi tem nhé.', miss: 'Lá thư còn thiếu tem con ạ.', twice: 'Mỗi con tem chỉ dán một lần thôi.', bad: k => `Tem ${ST[k].t} chưa đúng chỗ.`, ok2: 'Tem đẹp quá! Thư gửi được rồi.',
    ask3: 'Con bỏ từng lá thư vào đúng thùng nhé.', to: k => `Đây là ${PL[k].n}.`, ok3: 'Thư nào cũng vào đúng thùng rồi!',
    ride: 'Lá thư này gấp lắm! Con lên xe đi giao nhé.', ring: 'Con lái qua các vòng vàng nhé.', ask4: 'Lá thư này gửi tới đâu nhỉ?', thanks: 'Cám ơn bạn đưa thư nhé!', back: 'Mình về bưu điện nhé. Có hai bạn đang đợi!',
    photo: 'Đây là chú Đốm Cứu Hỏa và bác Đốm Đưa Thư.', ask5: 'Con nhìn kỹ, trả đồ cho đúng bạn nhé.', its: { mudo: 'Mũ đỏ là của chú Cứu Hỏa.', ao: 'Áo vàng sọc cam là của chú Cứu Hỏa.', voi: 'Vòi nước dập lửa là của chú Cứu Hỏa.', muxanh: 'Mũ xanh là của bác Đưa Thư.', tui: 'Túi đựng thư là của bác Đưa Thư.', aoxanh: 'Áo xanh là của bác Đưa Thư.' }, ok5: 'Hai bạn Đốm giống nhau mà cũng khác nhau!',
    saw: 'Bồ câu thấy bạn mượn mũ trong đêm mưa đó.', c1: 'Bạn ấy đội mũ đỏ.', c2: 'Bạn ấy là một bạn chó.', c3: 'Bạn ấy không đeo túi thư.', c4: 'Đêm mưa, bạn ấy không ở bưu điện.', ask6: 'Vậy bạn mượn mũ là ai?', no: { npost: 'Bác Đốm đeo túi thư, và dán tem cả đêm.', nbuild: 'Chị Bưởi không phải là bạn chó.' }, blue: 'Bác Đốm đội mũ xanh.', ok6: ['Đúng là chú Đốm Cứu Hỏa rồi!', 'Chú có xe thang, trèo cao tới đầu tượng.'],
    n1: 'Ơ, bồ câu mang tới một mẩu giấy!', n2: 'Có hình tổ chim và ba quả trứng.', n3: 'Mượn mũ mà sao lại vẽ trứng nhỉ?', fire: 'Mình lái xe tới hỏi chú Đốm Cứu Hỏa nhé.',
    f1: 'Suỵt! Chú không lấy mũ để đội đâu.', f2: 'Con tới Nông Trại nhé, đi nhẹ thôi.', medal: 'Huy hiệu này tặng người đưa thư giỏi!',
  };

  // ---------- 1. xếp lại một ngày của bác Đốm
  async function day(m, lv, at) {
    const fr = [];
    const a = one(['lay', 'hoa']), c = one(['giao', 'qua']), seq = lv === 1 ? [a, c, 'tem'] : [a, 'pho', c, 'tem'], tell = lv === 3 ? [REL[c], REL[a], DAY.tem] : seq.map(k => DAY[k]);
    const wall = i => ({ x: at.x + (i - (seq.length - 1) / 2) * 3.9, z: at.z - 9 });
    await m.order({ key: `ngay-${lv}`, label: lv === 3 ? 'Xếp việc trong ngày: trước khi, sau khi' : `Xếp ${seq.length} việc trong ngày`, items: seq.map((k, i) => ({ k, pos: i, html: pic(k, lv === 1) })),
      ask: () => m.say([...tell, S.ask1]), explain: o => [S.this1(o.k), S.early, ...tell], brief: o => [S.this1(o.k), S.early],
      placed: async (o, i) => { const w = wall(i); fr[i] = m.prop(C.TL.frame(pic(o.k, lv === 1 || o.k === 'tem'), { w: 2.9, h: 2.4, c: [GOLD, '#8fd3ff', '#ff9fc4', '#b48cff'][i] }), w.x, 0, w.z); await m.nap(300); }, after: S.ok1 });
    fr.slice(0, -1).forEach(x => x.remove()); await fr[fr.length - 1].move(at.x - 10.4, 0, at.z - 6.6, 900, 1);           // tranh đêm mưa ở lại làm bằng chứng
  }

  // ---------- 2. dán tem đúng chỗ
  async function stamps(m, lv) {
    const r = G.shuffle(SK); if (lv === 3 && SK.indexOf(r[0]) > SK.indexOf(r[2])) r.reverse(); const tell = lv === 2 ? G.shuffle([S.left(r[0]), S.mid(r[1])]) : [S.not(r[0]), S.not(r[2]), S.rel(r[0], r[2])]; let now = [null, null, null], art = [null, null, null], api, base;
    const set = (i, k) => { now[i] = k; if (art[i]) art[i].remove(); art[i] = k ? api.prop(stamp(k), (i - 1) * 2.7, 1.82, -3.82, { shadow: false }) : null; }, clear = () => [0, 1, 2].forEach(i => set(i, null));
    await m.make({ key: `tem-${lv}`, label: lv === 3 ? 'Dán 3 tem: không ở giữa, bên trái của' : 'Dán 3 tem: bên trái, ở giữa', okAt: [7.6, 4],
      build(x) { api = x; base = x.prop(bigEnv, 0, 0, -4, { shadow: false }); [0, 1, 2].forEach(i => x.pad((i - 1) * 4.4, .8, '🔄', () => set(i, SK[(SK.indexOf(now[i]) + 1) % 3]), { y: 1.3, color: ['#ffd97a', '#ff9fc4', '#8fd3ff'][i] })); },
      check: () => (now.some(k => !k) ? 'miss' : new Set(now).size < 3 ? 'twice' : now.findIndex((k, i) => k !== r[i]) < 0 ? true : now[now.findIndex((k, i) => k !== r[i])]),
      reset: clear, solve: async fast => { for (let i = 0; i < 3; i++) { set(i, r[i]); G.sfx('pop'); if (!fast) await m.nap(700); } }, wrong: () => [r[1], r[0], r[2]].forEach((k, i) => set(i, k)),
      ask: () => m.say([...tell, S.ask2]), explain: e => [S[e] && typeof S[e] === 'string' ? S[e] : S.bad(e), ...tell], brief: e => (S[e] && typeof S[e] === 'string' ? S[e] : S.bad(e)), after: S.ok2, shot: { z: -1, y: 2.4, dist: 19, pitch: .42 } });
    clear(); base.remove();
  }

  // ---------- 3. phân thư vào ba thùng
  async function mail(m, lv) {
    const ks = places(lv, 3), CO = ['#ff8f7a', '#ffd35c', '#7fd0ff'];
    await m.sort({ key: `thung-${lv}`, label: lv === 1 ? 'Phân thư theo hình trên phong bì' : lv === 2 ? 'Phân thư theo manh mối' : 'Phân thư theo hai manh mối', bins: ks.map((k, i) => ({ id: k, html: PL[k].e, cls: 'item', y: 4.1, build: inbox(PL[k].e, CO[i]) })), items: ks.map(k => ({ bin: k, k, build: letter(lv === 1 ? PL[k].e : null) })), ask: S.ask3,
      show: it => m.say(clue(it.k, ks, lv)), explain: (it, b) => [S.to(b.id), ...clue(it.k, ks, lv)], brief: (it, b) => S.to(b.id), after: S.ok3 });
  }

  // xuống xe và cất xe đi, để xe không đứng giữa sân chơi
  const park = m => { const c = C.player.car; m.unride(); if (c) { C.W.garage = C.W.garage.filter(x => x !== c); C.scene.remove(c.g); C.unshadow(c.g); } };
  // ---------- 4. lái xe giao thư tới tận nơi
  async function deliver(m, lv) {
    const ks = places(lv, lv === 1 ? 2 : 3), k = lv === 3 ? one(ks.filter(x => PL[x].g && ks.some(y => y !== x && PL[y].g === PL[x].g))) : one(ks), tell = clue(k, ks, lv);
    await m.ride('buggy', { say: S.ride }); await m.rings([{ x: 24, z: 58 }, { x: 24, z: 40 }, { x: 24, z: 26 }], { say: S.ring });
    m.carry({ build: letter(lv === 1 ? PL[k].e : null) });
    await m.choose({ key: `giao-${lv}-${k}`, label: `Giao thư tới ${PL[k].n}`, options: ks.map(x => ({ k: x, ok: x === k, html: PL[x].e, at: x })), ask: () => m.say([...tell, S.ask4]), explain: o => [S.to(o.k), ...tell], brief: o => S.to(o.k),
      after: async () => { m.carry(null); const n = C.who(PL[k].npc); n.anim = 'cheer'; const mid = { x: (n.x + C.player.x) / 2, z: (n.z + C.player.z) / 2 }; m.shot({ ...mid, y: 2, yaw: C.openYaw(mid.x, mid.z, 14, 0, .35), dist: 14, pitch: .35 }); const e = m.prop(letter(PL[k].e), n.x, 6, n.z + .6); await e.move(n.x, 3.1, n.z + .6, 900); await m.say(S.thanks, PL[k].npc); n.anim = 'idle'; await m.nap(500); e.remove(); m.shot(null); } });
    await m.go('post', { say: S.back, icon: '📮' }); park(m);
  }

  // ---------- 5. trả đồ cho hai bạn Đốm
  async function twins(m, lv) {
    const n = lv === 1 ? 2 : 3, of = b => pick(Object.keys(OWN).filter(k => OWN[k].b === b), n), items = lv === 1 ? [...of('nfire'), ...of('npost')] : pick([...of('nfire'), ...of('npost')], lv + 2);
    const st = { nfire: {}, npost: {} }, bin = id => ({ id, html: '', build: p => { C.TL.step('#fff3cf')(p); C.TL.pal(id, { z: -2.1, s: 1.35 }, st[id])(p); } });
    await m.sort({ key: `hai-dom-${lv}`, label: 'So hai bạn Đốm: mũ, áo, túi, vòi nước', gap: 8.4, bins: [bin('nfire'), bin('npost')], items: items.map(k => ({ k, bin: OWN[k].b, build: OWN[k].i })), ask: again => m.say(again ? S.ask5 : [S.photo, S.ask5]), explain: it => S.its[it.k],
      placed: async it => { st[it.bin].anim = 'cheer'; await m.nap(700); st[it.bin].anim = null; }, after: S.ok5 });
  }

  // ---------- 6. bồ câu kể, bé suy ra bạn mượn mũ
  async function who(m, lv, at) {
    m.freeze(true); m.shot({ x: at.x, z: at.z - 2, y: 2, yaw: 0, dist: 15, pitch: .4 }); const b = m.prop(pigeon({ fly: 1 }), at.x - 10, 7, at.z - 9, { s: 1.7, sr: .6 }); await m.walk(at.x, at.z + 4.4); await b.move(at.x + (lv === 1 ? 0 : 3.3), 3.3, at.z - 6.4, 1500, 1); await m.say(S.saw);
    const tell = lv === 1 ? [S.c1] : lv === 2 ? [S.c2, S.c3] : [S.c2, S.c4], ids = lv === 1 ? ['nfire', 'npost'] : ['nfire', 'npost', 'nbuild'], st = { anim: 'idle' };
    await m.choose({ key: `ban-dom-${lv}`, label: lv === 1 ? 'Bạn nào đội mũ đỏ' : 'Suy luận từ hai manh mối: bạn nào mượn mũ', options: ids.map(id => ({ id, ok: id === 'nfire', html: '', build: p => { C.TL.step('#fff3cf')(p); C.TL.pal(id, { z: -2, s: 1.25 }, id === 'nfire' ? st : {})(p); } })), ask: () => m.say([...tell, S.ask6]),
      explain: o => [lv === 1 ? S.blue : S.no[o.id], ...tell], brief: o => (lv === 1 ? S.blue : S.no[o.id]), after: async () => { st.anim = 'cheer'; await m.say(S.ok6); } });
    return b;
  }

  C.mission({
    id: 'thamtul3', after: 'thamtul2', kid: 'bum', area: 'kn', skill: 'kn.thutu', title: 'Hai bạn Đốm', icon: '📮', giver: 'npost', levels: 3, total: [5, 6, 6],
    story: () => ['Gâu gâu! Phố mình có hai bạn Đốm, con nhỉ?', 'Bác là Đốm Đưa Thư. Đêm mưa bác bận lắm!', 'Con làm người đưa thư với bác nhé?'], end: 'Mẩu giấy này con giữ kỹ nhé. Bí mật sắp mở rồi!',
    steps: async (m, lv) => {
      const b = C.blocks.post, at = { x: b.x, z: b.z + 8 };
      await day(m, lv, at); if (lv > 1) await stamps(m, lv); await mail(m, lv); await deliver(m, lv); { const n = C.who('npost'); n.hidden = true; m.clean(() => { n.hidden = false; }); } await twins(m, lv); const bird = await who(m, lv, at);
      // mẩu giấy thứ ba: tổ trứng
      m.freeze(true); m.shot({ x: at.x, z: at.z - 2.4, y: 2.2, yaw: 0, dist: 13, pitch: .32 }); const w = m.walk(at.x + 3, at.z + .6), say = m.say(S.n1), note = await C.TL.drop(m, 2, at.x, at.z - 2.4, 3.2); await Promise.all([w, say]); await m.say([S.n2, S.n3]); note.remove(); bird.move(bird.x + 16, 12, bird.z - 12, 1800, 2).then(() => bird.remove()).catch(() => {});
      // tới Trạm Cứu Hỏa, chú thì thầm
      m.shot(null); m.freeze(false); await m.ride('buggy', { say: S.fire }); await m.go('nfire', { icon: '🚒', r: 6.5 }); park(m); m.freeze(true); const n = C.who('nfire'), P = C.player; await m.walk(n.x + 2.7, n.z + 1.6);
      m.shot({ x: n.x + 1.4, z: n.z + .8, y: 2, yaw: .25, dist: 9.5, pitch: .24 }); await m.nap(900); await m.say([S.f1, S.f2], 'nfire');
      const st = m.prop(p => p.part(0, 0, 0, q => { q.cyl(0, 1.2, 0, .95, .2, GOLD, { seg: 24, rx: PI / 2 }); q.cyl(0, 1.2, .1, .74, .16, RED, { seg: 22, rx: PI / 2 }); q.at(0, .82, .34, 0, letter(null), .46); for (const s of [-1, 1]) q.box(s * .32, 1.9, 0, .4, .85, .08, SKY, { rz: s * -.3 }); }, (g, t) => { g.rotation.y = sin(t * 1.8) * .5; }), P.x + 2, 6, P.z, { sr: .7 }); await st.move(P.x + 2, .1, P.z, 900); G.sfx('star'); n.anim = 'cheer'; await m.say(S.medal, 'nfire'); n.anim = 'idle'; await m.nap(500);
    },
    lines: () => [...Object.values(DAY), ...Object.values(REL), ...Object.values(S).flatMap(v => (typeof v === 'string' ? [v] : typeof v === 'function' ? [] : Object.values(v))), ...['pho', 'giao', 'qua', 'tem'].map(S.this1), ...SK.flatMap(k => [S.left(k), S.mid(k), S.not(k), S.bad(k), ...SK.slice(SK.indexOf(k) + 1).map(x => S.rel(k, x))]), ...PK.flatMap(k => [S.to(k), PL[k].c, PL[k].no]).filter(Boolean), ...Object.values(SAME)],
  });
})();


// Truyện chiếc mũ tượng gấu, chặng 4 (hết): Nông Trại. Ghép giấy nhắn, cứu tổ chim, trứng nở, làm nhà chim, trả mũ cho tượng
(function () {
  const C = G.CITY, TL = C.TL, PI = Math.PI, sin = Math.sin, cos = Math.cos, { INK, GOLD, CREAM, VIOLET } = TL, pick = (l, n) => G.shuffle(l).slice(0, n);
  const RED = '#f0503f', BLUE = '#3f9ff0', BROWN = '#a8743c';

  // ---------- lời nhắn: thêm một mẩu giấy lạc (con cá) cho mức 2
  const FISH = '<svg viewBox="0 0 100 100"><path d="M8 6H92L84 26 94 48 84 72 92 94H8L16 72 6 48 16 26Z" fill="#e4f6ff" stroke="#7fb6cf" stroke-width="4" stroke-linejoin="round"/><path d="M72 50 90 34V66Z" fill="#ff9f43" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/><ellipse cx="48" cy="50" rx="28" ry="19" fill="#ff9f43" stroke="#2b2140" stroke-width="4"/><circle cx="34" cy="45" r="4.5" fill="#2b2140"/></svg>';
  const board = p => { p.soft(0, 3.3, -.2, 9.2, 3.7, .26, '#b9774a', { b: .1 }); p.box(0, 3.5, -.05, 8.7, 3.3, .05, '#cfeeff', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 3.4, 0, -.3, .34, 3.5, .34, '#8a5a34'); };

  // ---------- chim non mới nở (da hồng, ít lông tơ, mắt nhắm, há mỏ) và chim con đủ lông
  const baby = p => { p.ball(0, .34, 0, .34, '#ffb7a0', { seg: 12, sy: .95 }); p.ball(0, .8, .05, .27, '#ffb7a0', { seg: 12 }); for (const s of [-1, 1]) { p.box(s * .13, .86, .28, .13, .03, .04, INK, { rz: s * .25, flat: 1 }); p.ball(s * .31, .36, .04, .13, '#f79c86', { seg: 7, sy: .6, sz: 1.2 }); } p.cone(0, .84, .27, .12, .24, '#ffd23f', { seg: 7, rx: PI / 2 - .55 }); p.cone(0, .73, .27, .12, .22, '#ffb52e', { seg: 7, rx: PI / 2 + .45 }); for (let i = 0; i < 5; i++) p.cone((i - 2) * .07, 1.03 - Math.abs(i - 2) * .02, -.02, .035, .22, '#8fa9bd', { seg: 4, rz: -(i - 2) * .35 }); };
  const young = (fly, c = '#6bbcf5') => p => { p.ball(0, .42, 0, .34, c, { seg: 12, sz: 1.12 }); p.ball(0, .38, .16, .27, CREAM, { seg: 10 }); p.ball(0, .84, .14, .27, c, { seg: 12 }); p.cone(0, .81, .36, .075, .2, '#ffb52e', { seg: 6, rx: PI / 2 }); p.box(0, .4, -.5, .22, .06, .3, '#2f86c9', { rx: .3 }); for (const s of [-1, 1]) { p.ball(s * .11, .91, .37, .045, INK, { seg: 6 }); p.cyl(s * .11, 0, .05, .03, .14, '#ff8a2b', { seg: 5 }); p.part(s * .29, .55, 0, q => q.ball(s * .2, 0, -.04, .25, '#2f86c9', { seg: 8, sy: .22, sz: .75 }), (g, t) => { g.rotation.z = s * (fly && fly.on ? sin(t * 18) * .8 : -1 + sin(t * 2.4) * .08); }); } };
  const STAGE = [p => TL.egg(0)(p), p => TL.egg(1)(p), p => TL.egg(2)(p), baby, p => { young(null, '#b5e0ff')(p); for (let i = 0; i < 5; i++) p.cone((i - 2) * .08, 1.06 - Math.abs(i - 2) * .03, .1, .04, .2, '#8fa9bd', { seg: 4, rz: -(i - 2) * .35 }); }];
  const babies = TL.hatNest([]), hatBabies = p => { babies(p); for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI + PI / 2; p.at(cos(a) * .37, 1.08, sin(a) * .37, 0, baby, .78); } };
  const bale = p => { p.soft(0, 0, 0, 2.7, 1.05, 1.7, '#f0cf6a', { b: .14 }); for (const s of [-.7, .7]) p.box(s, .01, 0, .1, 1.07, 1.74, '#b9813f'); for (let i = 0; i < 9; i++) p.cyl(-1.2 + i * .3, .95, .6 - (i % 3) * .5, .025, .4, '#ffe59a', { seg: 4, rz: sin(i * 3) }); };

  // ---------- bốn chỗ đặt tổ: mưa dột, gió lùa, ồn ào, và chỗ khô ấm
  const hut = (roof = '#e8604c', side = true) => p => { for (const s of [-1, 1]) if (side) p.box(s * 1.45, 0, -.1, .18, 2.3, 1.9, '#c98a4b'); else for (const z of [-.9, .7]) p.box(s * 1.4, 0, z, .18, 2.3, .18, '#c98a4b'); if (side) p.box(0, 0, -1, 2.9, 2.3, .16, '#e0a968'); p.roof(0, 2.25, 0, 3.7, 1.15, 2.7, roof); };
  const drops = p => p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) q.cyl(-1.2 + (i * .73) % 2.4, .5 + (i * .61) % 2.6, -.4 + (i * .37) % 1.3, .05, .34, '#4db8f0', { seg: 4 }); }, (g, t) => { g.position.y = .4 - ((t * 2.4) % .8); });
  const PLACE = {
    mua: { t: 'Chỗ này bị mưa ướt.', b: p => { p.at(0, 4, 0, 0, TL.cloud(false), .85); drops(p); p.disc(0, 0, 1.5, '#5fc9f3', .28, { seg: 18 }); p.at(0, 0, 0, 0, q => q.soft(0, .02, -.3, 1.7, .5, 1.1, '#b9904a', { b: .12 })); } },
    gio: { t: 'Chỗ này gió lùa lạnh lắm.', b: p => { hut('#5fd0b5', false)(p); for (const s of [0, 1, 2]) p.part(0, .7 + s * .55, .3, q => { q.cyl(-.8, 0, 0, .06, 1.7, '#ffffff', { seg: 5, rz: -PI / 2, flat: 1 }); q.ring(.95, .2, 0, .2, .06, '#ffffff', { seg: 10, flat: 1 }); }, (g, t) => { g.position.x = -1 + ((t * 1.6 + s * .7) % 2.2); }); p.at(-.3, 0, .2, 0, q => { for (const [x, z, r] of [[-.5, .2, .4], [.6, .4, -.7], [.9, -.4, 1.2]]) q.ball(x, .25, z, .22, '#e8963f', { seg: 7, sy: .25, rz: r }); }); } },
    on: { t: 'Chỗ này trống đánh ồn ào quá.', b: p => { hut('#ffcb45')(p); p.cyl(0, .1, .2, .72, .85, '#ff5d5d', { seg: 16 }); p.cyl(0, .9, .2, .78, .13, GOLD, { seg: 16 }); p.cyl(0, 1.02, .2, .7, .04, CREAM, { seg: 16 }); for (const s of [-1, 1]) p.part(s * .55, 1.6, .5, q => { q.cyl(0, -.5, 0, .06, .8, '#8a5a34', { seg: 6 }); q.ball(0, -.5, 0, .13, '#8a5a34', { seg: 7 }); }, (g, t) => { g.rotation.z = s * .5; g.position.y = 1.55 + Math.max(0, sin(t * 9 + s)) * .35; }); } },
    tot: { t: '', b: p => { hut()(p); p.soft(0, 0, 0, 2.4, .7, 1.5, '#f0cf6a', { b: .14 }); for (let i = 0; i < 12; i++) p.cyl(-1.05 + i * .19, .6, .3 - (i % 3) * .4, .03, .45, '#ffe59a', { seg: 4, rz: sin(i * 3) }); p.ball(0, 2.1, .6, .2, '#fff3b0', { seg: 8 }); } },
  };

  // ---------- đồ lót tổ
  const wet = p => { for (let i = 0; i < 5; i++) p.ball(-.55 + i * .28, .75 + (i % 2) * .3, .4, .12, '#4db8f0', { seg: 7, sy: 1.4 }); p.disc(0, .1, .95, '#5fc9f3', .1, { seg: 16 }); };
  const feather = c => p => { p.ball(.08, .85, 0, .85, c, { seg: 14, sy: .42, sz: .25, rz: .8, top: '#e6f7ff' }); p.ball(-.36, .4, .06, .24, '#ffffff', { seg: 8, sy: .8, sz: .7 }); p.cyl(-.72, .05, .16, .05, 2.1, INK, { seg: 5, rz: -.77 }); };
  const leaf = c => p => { for (const [x, y, r, k] of [[-.3, .3, .5, c], [.35, .35, -.5, '#d9772f'], [0, .7, .1, '#e8a04a']]) { p.ball(x, y, 0, .46, k, { seg: 9, sy: .55, sz: .3, rz: r }); p.box(x, y, .13, .75, .04, .04, '#8a5a34', { rz: r }); } };
  const straw = c => p => { for (let i = 0; i < 12; i++) p.cyl((i - 5.5) * .035, .02, (i % 3) * .1 - .1, .045, 1.25, i % 2 ? c : '#ffe59a', { seg: 4, rz: (i - 5.5) * .1 }); p.cyl(0, .5, 0, .3, .13, '#c9603f', { seg: 10 }); };
  const STUFF = {
    rom: { t: 'Rơm', b: straw('#f0cf6a') }, long: { t: 'Lông chim', b: feather('#8fd3ff') }, la: { t: 'Lá khô', b: leaf('#c98a4b') }, bong: { t: 'Bông', b: p => { for (const [x, y, z] of [[0, .45, 0], [-.38, .38, .1], [.38, .4, .1], [0, .8, 0], [.05, .4, .35]]) p.ball(x, y, z, .38, '#ffffff', { seg: 10 }); p.cone(0, 0, 0, .3, .3, '#8a5a34', { seg: 6 }); } },
    da: { t: 'Hòn đá cứng quá con ạ.', b: p => { p.ball(0, .42, 0, .62, '#8f97a8', { seg: 7, sy: .75 }); p.ball(.5, .24, .2, .32, '#a9b0bf', { seg: 6, sy: .8 }); } }, bang: { t: 'Cục nước đá lạnh lắm con ạ.', b: p => { for (const [x, y, r] of [[-.3, .05, .2], [.35, .05, -.3], [0, .62, .1]]) p.soft(x, y, 0, .62, .62, .62, '#aee6ff', { b: .1, ry: r, top: '#f2fcff' }); } }, gai: { t: 'Cành gai nhọn, chim đau mất.', b: p => { p.cyl(-.65, .3, 0, .09, 1.4, '#6f8f3a', { seg: 6, rz: -1.35 }); for (let i = 0; i < 6; i++) p.cone(-.5 + i * .22, .36 + i * .05, 0, .07, .34, '#4b6328', { seg: 5, rz: i % 2 ? .3 : PI - .2 }); } },
    romuot: { t: 'Rơm này mềm mà ướt con ạ.', b: p => { straw('#b9904a')(p); wet(p); } }, launot: { t: 'Lá này mềm mà ướt con ạ.', b: p => { leaf('#5aa84f')(p); wet(p); } },
  };

  // ---------- nhà chim: k = { mai, than, cua: 'nho' | 'to' }, thiếu phần nào thì phần đó còn là khung gỗ
  const COL = { do: ['đỏ', RED], vang: ['vàng', GOLD], xanh: ['xanh dương', BLUE] }, CK = Object.keys(COL);
  const house = k => p => {
    p.cyl(0, 0, 0, .2, 1.4, '#8a5a34', { seg: 9 }); p.soft(0, 1.3, 0, 2.7, .22, 2, '#c98a4b', { b: .08 });
    if (k.than) p.soft(0, 1.5, 0, 2.1, 1.75, 1.6, COL[k.than][1], { b: .08 }); else { for (const x of [-1, 1]) for (const z of [-.7, .7]) p.box(x * .95, 1.5, z, .13, 1.75, .13, '#e8c999'); }
    if (k.mai) { p.roof(0, 3.22, 0, 3, 1.25, 2.2, COL[k.mai][1]); p.box(0, 4.35, 0, .2, .16, 2.3, CREAM); } else for (const s of [-1, 1]) p.box(s * .62, 3.25, .7, .12, 1.5, .12, '#e8c999', { rz: s * .82 });
    if (k.than && k.cua) { const r = k.cua === 'to' ? .72 : .4; p.cyl(0, 2.42, .74, r + .1, .1, CREAM, { seg: 20, rx: PI / 2 }); p.cyl(0, 2.42, .78, r, .1, '#4a3530', { seg: 20, rx: PI / 2 }); p.cyl(0, 1.72, .8, .06, .55, '#8a5a34', { seg: 6, rx: PI / 2 }); }
  };
  const card = s => `<svg viewBox="0 0 100 76" style="width:88px;height:68px">${s}</svg>`, ST = 'stroke="#2b2140" stroke-width="5" stroke-linejoin="round"';
  const roofCard = c => card(`<path d="M50 8 94 66H6Z" fill="${COL[c][1]}" ${ST}/>`), bodyCard = c => card(`<rect x="18" y="6" width="64" height="62" rx="6" fill="${COL[c][1]}" ${ST}/>`), doorCard = k => card(`<rect x="14" y="3" width="72" height="70" rx="6" fill="#fffaf0" ${ST}/><circle cx="50" cy="38" r="${k === 'to' ? 28 : 13}" fill="#4a3530"/>`);

  // ---------- mọi lời nói
  const S = {
    p1: 'Con có ba mẩu giấy nhặt được rồi. Mình ghép lại nhé.', p1ask: 'Xếp chiếc mũ, rồi chữ Đ, rồi tổ trứng nhé.', p2: 'Có một mẩu lạc từ tờ giấy khác đấy.',
    p3a: 'Chiếc mũ ở đầu tiên. Tổ trứng không ở giữa.', p3b: 'Con xếp ba mẩu giấy cho đúng nhé.',
    pg: ['Đây là mẩu có chiếc mũ.', 'Đây là mẩu có chữ Đ.', 'Đây là mẩu có tổ trứng.'], pfish: 'Đây là con cá, của tờ giấy khác.', pno: 'Mẩu này chưa tới lượt con ạ.',
    read: 'Chiếc mũ này, chú Đốm mượn, để ủ ấm trứng chim.', aha: 'A, thì ra là vậy! Chú Đốm ơi, chú ra đây nhé!',
    d1: 'Suỵt! Đêm đó mưa to, tổ chim bị ướt hết.', d2: 'Chú sợ trứng lạnh, nên mượn mũ làm tổ.', boot: 'Vội quá, chú quên cả đi ủng!', d3: 'Chú có dán giấy mà. Ơ, gió thổi bay mất rồi à?',
    nest: 'Đây là trứng của chim mẹ màu xanh.', warn: 'Con thấy tổ chim thì gọi người lớn, đừng tự sờ nhé.', lift: 'Có chú ở đây, con bê thật nhẹ giúp chú nhé.',
    a1: 'Tổ chim cần chỗ khô và ấm. Con tìm giúp nhé.', a2: 'Chỗ tốt không bị ướt, cũng không có gió lùa.', a3: 'Chỗ tốt phải khô, kín gió và yên tĩnh.', why: 'Trứng chim cần được giữ ấm và khô.', loud: 'Ồn quá thì chim mẹ sợ lắm.', aok: 'Đúng rồi! Ở đây khô, ấm và yên tĩnh.',
    b1: 'Con nhặt mọi thứ mềm và khô để lót tổ nhé.', bwhy: 'Mình cần đồ vừa mềm vừa khô.', bok: 'Tổ êm quá! Chim mẹ nằm ấp trứng rồi.',
    c0: 'Nhiều ngày trôi qua. Trứng kêu lách tách kìa!', c1: 'Trứng nở thế nào? Con bắt đầu từ quả trứng nhé.', st: ['Đây là quả trứng còn nguyên.', 'Vỏ trứng đã nứt rồi.', 'Chim con đã mổ thủng vỏ.', 'Chim non đã chui ra, chưa có lông.', 'Chim con đã lớn, đủ lông rồi.'], cw: 'Vỏ trứng phải nứt trước, chim mới chui ra được.', cfirst: 'Lúc đầu, quả trứng phải còn nguyên.', cbig: 'Chim phải nở ra rồi mới lớn được.', cok: 'Chào các bạn chim non! Các bạn đói bụng rồi.',
    h0: 'Mình làm nhà mới cho chim, rồi trả mũ nhé.', h1: 'Con làm nhà chim giống hệt nhà mẫu nhé.',
    mai: c => `Mái nhà màu ${COL[c][0]}.`, than: c => `Thân nhà màu ${COL[c][0]}.`, khong: c => `Mái không phải màu ${COL[c][0]}.`,
    same: { do: 'Thân nhà cùng màu với mũ của chú Đốm.', vang: 'Thân nhà cùng màu với ngôi sao trên mũ tím.', xanh: 'Thân nhà cùng màu với chim mẹ.' }, door: 'Cửa nhỏ thôi, để mèo không chui vào.',
    miss: 'Nhà chim còn thiếu, con làm thêm nhé.', wMai: c => `Con chọn mái màu ${COL[c][0]}, chưa đúng.`, wThan: c => `Con chọn thân màu ${COL[c][0]}, chưa đúng.`, wDoor: 'Cửa to thế này thì mèo chui lọt mất.', hok: 'Nhà chim đẹp quá! Chú chuyển tổ sang giúp chim mẹ.',
    hat: 'Mũ trống rồi. Con lái xe đem trả tượng gấu nhé!', mayor: 'Ôi, chiếc mũ tím! Bác hiểu lầm mất rồi.',
    q: 'Vì sao không ai đọc được giấy nhắn?', qa: 'Gió thổi bay, chú quên viết, hay giấy còn ở tượng?', qo: ['Chú Đốm có viết giấy mà con.', 'Không phải đâu, tờ giấy đâu còn ở tượng.'], qw: 'Con nhớ ba mẩu giấy bay khắp phố nhé.', qok: 'Đúng rồi! Gió thổi bay, nên cả phố hiểu lầm.',
    t0: 'Câu đúng thì vào ô dấu tích, chưa đúng thì vào ô dấu chéo.',
    up: 'Chú Đốm trèo thang đội mũ cho tượng nhé!', done: 'Tượng gấu có mũ rồi! Vui quá!', later: 'Mấy tuần sau, chim con đủ lông, tập bay.', land: 'Nhìn kìa! Chim con đậu trên mũ tượng!',
  };
  // từng cặp câu đúng, chưa đúng về cùng một chuyện
  const TF = [['mu', 'Chú Đốm mượn mũ để làm tổ chim.', 'Chú Đốm mượn mũ để đội đi chơi.'], ['giay', 'Gió thổi bay tờ giấy nhắn.', 'Chú Đốm quên viết giấy nhắn.'], ['non', 'Chim non mới nở chưa biết bay.', 'Chim non mới nở đã bay được ngay.']];
  const TP = { mu: p => p.at(0, 0, 0, 0, TL.hat(), .9), giay: p => { p.box(0, 0, 0, 1.3, 1.6, .1, GOLD, { flat: 1 }); p.box(0, .08, 0, 1.14, 1.44, .14, '#fffdf2', { flat: 1 }); for (let i = 0; i < 3; i++) p.box(0, .4 + i * .36, 0, .76, .11, .18, '#5b6478', { flat: 1 }); }, non: p => p.at(0, 0, 0, 0, baby, 1.3) };

  C.mission({
    id: 'thamtul4', after: 'thamtul3', kid: 'bum', area: 'kn', skill: 'kn.suyluan', title: 'Bí mật trong chiếc mũ', icon: '🪺', giver: 'nfarm', levels: 3, total: [5, 6, 6],
    story: h => [`Suỵt! Thám tử ${h} tới rồi à? Đi nhẹ thôi nhé.`, 'Nông trại đang giữ một bí mật nhỏ xíu.'], end: 'Con vừa cứu tổ chim, vừa tìm ra mũ. Giỏi quá!',
    steps: async (m, lv) => {
      const b = C.blocks.farm, X = b.x, Z = b.z, at = { x: X, z: Z + 8 }, SH = o => m.shot({ yaw: 0, ...o }), wait = async (...l) => { await Promise.all(l); };

      // 1. ghép giấy nhắn
      m.freeze(true); const bd = m.prop(board, X, 0, Z + .4, { sr: 3 }), got = []; SH({ x: X, z: Z + 2, y: 3.4, dist: 16, pitch: .3 }); await wait(m.walk(X + 3.4, Z + 9), m.say(S.p1)); if (lv === 2) await m.say(S.p2);
      const ask1 = lv === 3 ? [S.p3a, S.p3b] : S.p1ask, said1 = o => [o.i === 3 ? S.pfish : S.pg[o.i], ...(o.i === 3 ? [] : [S.pno])];
      await m.order({ key: `giay-${lv}`, skill: lv === 3 ? 'kn.suyluan' : 'kn.nghe', label: lv === 3 ? 'Suy ra thứ tự ba mẩu giấy' : 'Nghe rồi ghép ba mẩu giấy', items: [0, 1, 2, ...(lv === 2 ? [3] : [])].map(i => ({ i, y: 2.3, html: i === 3 ? FISH : TL.noteSvg(i), pos: i < 3 ? i : null })), ask: ask1, shot: { z: at.z - 2.6, y: 3.2, dist: 21, pitch: .36 },
        explain: async o => { await m.say(said1(o)); await m.say(ask1); }, brief: said1, placed: async (o, k) => { got.push(m.prop(TL.note(o.i, 3.1), X + (k - 1) * 2.75, 3.45, Z + .55, { shadow: false })); G.sfx('star'); await m.nap(500); } });
      m.freeze(true); SH({ x: X, z: Z + 1, y: 4.7, dist: 11, pitch: .14 }); await m.say(S.read); await m.nap(300); await m.say(S.aha);
      got.forEach(r => r.remove()); bd.remove();

      // chú Đốm bước ra cùng chiếc mũ tổ chim
      const st = { anim: 'walk' }, dom = m.prop(TL.pal('nfire', {}, st), X - 9, 0, Z + 1.6, { ry: PI / 2 }), hay = m.prop(bale, X + 1.4, 0, Z + 1.4, { sr: 1.6 }); let tn = m.prop(TL.hatNest([0, 0, 0]), X + 1.4, 1, Z + 1.5, { shadow: false }); const flap = m.prop(TL.bird({ fly: true }), X + 8, 5, Z, { ry: -1.2 });
      SH({ x: X, z: Z + 2, y: 2, dist: 11.5, pitch: .28 }); await wait(dom.move(X - 2.1, 0, Z + 2, 1700), flap.move(X + 3.6, 2.6, Z + 1.2, 1700), m.walk(X + 4.6, Z + 4.6)); dom.g.rotation.y = .35; st.anim = 'talk'; await m.say([S.d1, S.d2, S.boot], 'nfire'); st.anim = 'wave'; await m.say(S.d3, 'nfire'); st.anim = 'idle';
      flap.remove(); let mom = m.prop(TL.bird(), X + 3.5, 0, Z + 2, { ry: -.5 }); SH({ x: X + 1.6, z: Z + 1.6, y: 1.7, dist: 7.5, pitch: .5 }); await m.say(S.nest); await m.say(S.warn, 'nfire');

      // 2. chọn chỗ đặt tổ
      { const dx = X - (lv === 3 ? 12.8 : 9.4); dom.g.position.set(dx, .14, Z + .8); dom.x = dx; } dom.z = Z + .8; hay.remove(); tn.remove(); mom.remove(); st.anim = 'idle';
      const kinds = lv === 3 ? ['tot', 'mua', 'gio', 'on'] : lv === 2 ? ['tot', 'mua', 'gio'] : ['tot', 'mua', 'gio'], ask2 = lv === 1 ? S.a1 : [S.a1, lv === 2 ? S.a2 : S.a3];
      m.carry({ build: p => p.at(0, 0, 0, 0, TL.hatNest([0, 0, 0]), .9) }); await m.say(S.lift, 'nfire');
      await m.choose({ key: `cho-${lv}`, label: lv === 1 ? 'Chọn chỗ khô ấm cho tổ chim' : 'Loại trừ chỗ ướt, gió, ồn', options: kinds.map(k => ({ k, ok: k === 'tot', build: p => { TL.step()(p); p.at(0, 0, -2.8, 0, PLACE[k].b, 1.15); } })), shot: { z: at.z - 2, y: 2.2, dist: lv === 3 ? 22 : 18.5, pitch: .4 }, ask: ask2, explain: async o => { await m.say([PLACE[o.k].t, o.k === 'on' ? S.loud : S.why]); }, brief: o => PLACE[o.k].t, after: async () => { m.carry(null); await m.say(S.aok); } });
      const HX = X + [3.3, 0, 2.3][lv - 1], home = m.prop(p => PLACE.tot.b(p), HX, 0, Z - .2, { s: 1.15, sr: 2 }); tn = m.prop(TL.hatNest([0, 0, 0]), HX, .78, Z + .1, { shadow: false }); mom = m.prop(TL.bird(), HX + 2.7, 0, Z + .8, { ry: -.6 });

      // 3. lót tổ
      m.freeze(true); const good = pick(['rom', 'long', 'la', 'bong'], lv === 1 ? 3 : 4), bad = lv === 1 ? pick(['da', 'bang', 'gai'], 2) : lv === 2 ? ['da', 'bang', 'gai'] : ['romuot', 'launot', pick(['da', 'bang', 'gai'], 1)[0]];
      await m.collect({ key: `lot-${lv}`, skill: 'kh.vatlieu', label: lv === 3 ? 'Nhặt đồ vừa mềm vừa khô' : 'Nhặt đồ mềm ấm lót tổ', items: [...good, ...bad].map(k => ({ k, ok: good.includes(k), build: p => p.at(0, 0, 0, 0, STUFF[k].b, 1.35) })), spots: G.shuffle([[-7.6, -4], [-2.6, -4.2], [2.6, -4.2], [7.6, -4], [-5.4, -.4], [0, -.9], [5.4, -.4]].map(a => ({ x: at.x + a[0], z: at.z + a[1] }))), shot: { x: X, z: Z + 5.6, y: 1.4, yaw: 0, dist: 18.5, pitch: .56 }, ask: S.b1, explain: o => [STUFF[o.k].t, S.bwhy], brief: o => STUFF[o.k].t });
      m.freeze(true); mom.remove(); mom = m.prop(TL.bird(), HX, 1.75, Z + .1, { s: .95, shadow: false }); SH({ x: HX, z: Z + .5, y: 2.3, dist: 8.5, pitch: .06 }); G.sfx('pop'); await m.say(S.bok); await m.nap(500);

      // 4. trứng nở
      const moveMom = mom.move(HX, 3.8, Z - .2, 900, 1.5); await m.say(S.c0); await moveMom; const seq = lv === 1 ? [0, 1, 3] : lv === 2 ? [0, 1, 2, 3] : [0, 1, 2, 3, 4], said4 = o => S.st[o.i];
      await m.order({ key: `no-${lv}`, skill: 'kn.thutu', label: `Xếp ${seq.length} bước trứng nở`, items: seq.map((i, k) => ({ i, pos: k, build: p => { TL.step()(p); p.at(0, 0, -2.1, 0, STAGE[i], 1.8); } })), ask: S.c1, shot: { z: at.z - 2, y: 1.8, dist: lv === 3 ? 21 : 18, pitch: .46 }, explain: (o, k) => [said4(o), k === 0 ? S.cfirst : o.i === 4 ? S.cbig : S.cw], brief: said4 });
      m.freeze(true); tn.remove(); tn = m.prop(hatBabies, HX, .78, Z + .1, { shadow: false }); SH({ x: HX, z: Z + .6, y: 2.2, dist: 7.5, pitch: .08 }); G.sfx('win'); await m.say(S.cok); await m.nap(500);

      // 5. nhà chim
      const [mai, than] = pick(CK, 2), right = { mai, than, cua: 'nho' }, now = { mai: null, than: null, cua: lv === 2 ? null : 'nho' }, words = lv === 1 ? [] : lv === 2 ? [S.mai(mai), S.than(than), S.door] : [...CK.filter(c => c !== mai).map(S.khong), S.same[than]], need = lv === 2 ? ['mai', 'than', 'cua'] : ['mai', 'than'];
      home.remove(); tn.remove(); mom.remove(); dom.remove(); const hx = lv === 1 ? 2.6 : 0; let api = null, h = null, model = null; const keep = [m.prop(TL.pal('nfire', {}, st), X - 6.6, 0, Z - .2, { ry: .3 }), m.prop(bale, X + 5.6, 0, Z - .4, { sr: 1.5 }), m.prop(hatBabies, X + 5.6, 1, Z - .4, { shadow: false }), m.prop(TL.bird(), X + (lv === 1 ? 7.8 : 3), 0, Z + (lv === 1 ? .4 : 1), { ry: -.4, s: 1.15 })];
      const draw = () => { if (h) h.remove(); h = api.prop(house(now), hx, 0, -5, { s: 1.1, sr: 1.3 }); }, bw = r => S[r === 'mai' ? 'wMai' : 'wThan'](now[r]), say5 = r => (r === 'miss' ? S.miss : r === 'cua' ? S.wDoor : bw(r)), ask5 = lv === 1 ? S.h1 : words; await m.say(S.h0);
      await m.make({ key: `nha-${lv}`, skill: lv === 1 ? 'kn.quansat' : lv === 2 ? 'kn.nghe' : 'kn.suyluan', label: lv === 1 ? 'Làm nhà chim giống mẫu' : lv === 2 ? 'Nghe rồi làm nhà chim' : 'Suy ra màu mái, màu thân nhà chim', okAt: [4, 6],
        build(a) {
          api = a; draw(); if (lv === 1) model = a.prop(p => { p.disc(0, 0, 1.9, GOLD, .12); p.at(0, 0, 0, 0, house(right), 1.1); TL.star(p, 0, 5.8, 0, .5, GOLD); }, -2.6, 0, -5, { sr: 1.3 });
          const set = (k, v) => () => { now[k] = v; draw(); }; G.shuffle(CK).forEach((c, i) => a.pad(-8.4, -5.2 + i * 3.7, roofCard(c), set('mai', c), { y: 1.4, color: '#ffe1a8' })); G.shuffle(CK).forEach((c, i) => a.pad(8.4, -5.2 + i * 3.7, bodyCard(c), set('than', c), { y: 1.4, color: '#c9f0ff' })); if (lv === 2) G.shuffle(['nho', 'to']).forEach((k, i) => a.pad(-2.3 + i * 4.6, .4, doorCard(k), set('cua', k), { y: 1.5, color: '#e3d2ff' }));
        },
        check: () => (need.some(k => !now[k]) ? 'miss' : need.find(k => now[k] !== right[k]) || true), reset: () => { need.forEach(k => { now[k] = null; }); draw(); },
        solve: async fast => { for (const k of need) { now[k] = right[k]; draw(); G.sfx('pop'); if (!fast) await m.nap(900); } }, wrong: () => { Object.assign(now, { mai: CK.find(c => c !== mai), than, cua: 'nho' }); draw(); },
        ask: () => m.say(ask5), explain: async r => { await m.say(say5(r)); await m.say(lv === 1 ? S.h1 : words); }, brief: say5 });
      if (model) model.remove(); keep.splice(2).forEach(r => r.remove()); h.remove(); h = m.prop(p => { house(right)(p); p.at(0, 0, 0, 0, () => {}); }, X, 0, Z + .8, { s: 1.15, sr: 1.4 }); m.freeze(true); SH({ x: X, z: Z + 1.4, y: 2.4, dist: 11.5, pitch: .26 });
      const hy = 2.05, pk = m.prop(p => { for (const s of [-1, 0, 1]) p.at(s * .27, 0, 0, 0, baby, .5); }, X, hy, Z + 1.95, { shadow: false }), fm = m.prop(TL.bird(), X + 1.95, 0, Z + 2.6, { ry: -.7 }), hat0 = m.prop(TL.hat(), X + 5.6, 1, Z - .4, { shadow: false }); pk.g.scale.setScalar(.01); st.anim = 'cheer'; const s5 = m.say(S.hok, 'nfire'); await m.tween(700, u => pk.g.scale.setScalar(.01 + u)); await s5; st.anim = 'idle'; void fm;

      // 6. trả mũ
      await hat0.move(X + 3.4, 2.4, Z + 5, 700, 2); hat0.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, TL.hat(), .85) }); G.sfx('star'); await m.say(S.hat, 'nfire'); m.shot(null); C.freeze(false); await m.ride('buggy');
      const q = C.blocks.plaza, qx = q.x, qz = q.z, sx = qx + TL.AT.x, sz = qz + TL.AT.z, statue = TL.placeStatue(m, {}); await m.go({ x: qx + 2, z: qz + 9 }, { icon: '🐻' }); keep.forEach(r => r.remove()); { const c = C.player.car; m.unride(); if (c) { C.W.garage = C.W.garage.filter(x => x !== c); C.scene.remove(c.g); C.unshadow(c.g); } } m.freeze(true);
      const th = C.who('thitruong'); m.clean(() => { Object.assign(th, { x: th.home.x, z: th.home.z, yaw: th.home.yaw }); }); SH({ x: qx + 4, z: qz + 1, y: 2.4, dist: 15, pitch: .3 }); await wait(m.npcTo('thitruong', qx + 3.4, qz + 1.4, 8), m.walk(qx + 5.6, qz + 4)); await m.say(S.mayor, 'thitruong'); await m.npcTo('thitruong', ...(lv === 1 ? [qx + 1.4, qz + 5.4] : [qx - 9.6, qz + 3.4]), 9);
      const pat = { x: qx, z: qz + 8 };
      if (lv === 2) { m.carry(null); await m.choose({ key: 'vi-sao-giay', label: 'Vì sao không ai đọc được giấy nhắn', at: pat, options: [
          { i: 9, ok: true, html: '<svg viewBox="0 0 100 100"><path d="M6 34h52c16 0 16-22 2-20M6 52h74c18 0 16 24 0 22M6 70h36" fill="none" stroke="#4aa8d8" stroke-width="7" stroke-linecap="round"/><path d="m52 34 26 8-8 24-26-8Z" fill="#fffbe8" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/></svg>' },
          { i: 0, html: '<svg viewBox="0 0 100 100"><path d="M22 10h56v80H22Z" fill="#fffbe8" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><text x="50" y="70" text-anchor="middle" font-size="54" font-weight="900" fill="#c9bda5">?</text></svg>' },
          { i: 1, html: '<svg viewBox="0 0 100 100"><path d="M10 92h80V78H10ZM20 78h60V34H20Z" fill="#d9d3e2" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><path d="M36 40h28v32H36Z" fill="#fffbe8" stroke="#2b2140" stroke-width="4"/><path d="M42 50h16m-16 10h16" stroke="#8a5be0" stroke-width="4"/><path d="M32 34c-3-9 0-14 4-15-6-10 7-14 10-6h8c3-8 16-4 10 6 4 1 7 6 4 15Z" fill="#c98d4e" stroke="#2b2140" stroke-width="5"/></svg>' }],
        ask: () => m.say([S.q, S.qa], 'thitruong'), explain: o => m.say([S.qo[o.i], S.qw], 'thitruong'), brief: o => m.say(S.qo[o.i], 'thitruong'), after: () => m.say(S.qok, 'thitruong') }); }
      if (lv === 3) { m.carry(null); let t; do t = TF.map(a => ({ a, v: Math.random() < .5 })); while (new Set(t.map(x => x.v)).size < 2); const say = it => it.a[it.v ? 1 : 2];
        await m.sort({ key: 'dung-chua-dung', label: 'Nghe câu, biết đúng hay chưa đúng', at: pat, gap: 9, bins: [{ id: 'dung', html: '✔', color: '#7ed957' }, { id: 'chua', html: '✖', color: '#ffb0a0' }], items: t.map(x => ({ ...x, bin: x.v ? 'dung' : 'chua', build: TP[x.a[0]] })), ask: () => m.say(S.t0, 'thitruong'), show: it => m.say(say(it), 'thitruong'), explain: it => m.say(it.a[1], 'thitruong'), brief: it => m.say(it.a[1], 'thitruong') }); }

      // đội mũ cho tượng: chú Đốm trèo thang, cả phố reo vui
      m.freeze(true); m.carry(null); const fx = sx - 2.35, fz = sz + 1.1, lad = m.prop(TL.ladder(8), fx, 0, fz, {}), s2 = { anim: 'walk' }, d2 = m.prop(TL.pal('nfire', {}, s2), fx - 7, 0, fz + 2, { ry: PI / 2 }), hat = m.prop(TL.hat(), fx - 7, 2.7, fz + 2, { shadow: false }); SH({ x: qx + 6.4, z: qz - .6, y: 3.2, dist: 15.5, pitch: .22 }); const w6 = m.walk(qx + 5.4, qz + 3.6);
      const both = async (x, y, z, ms) => { await wait(d2.move(x, y, z, ms), hat.move(x, y + 2.7, z, ms)); }; await wait(both(fx, 0, fz + .75, 1300), m.say(S.up, 'thitruong'), w6); d2.g.rotation.y = PI; await both(fx, 3, fz + .75, 1700); G.sfx('pop'); hat.g.rotation.y = -.28; await hat.move(sx, TL.HEAD - .12, sz, 900, 1.3); G.sfx('win'); d2.g.rotation.y = 0; s2.anim = 'cheer'; void statue; void lad;
      const ch = { anim: 'cheer' }; [['npost', -1.6, 5.2], ['nlibrary', -4, 3.6], ['nfarm', -6.2, 2.2]].forEach(([id, x, z]) => { m.prop(TL.pal(id, {}, ch), qx + x, 0, qz + z - 2, { ry: .5 }); }); th.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .3);
      m.prop(p => { for (let i = 0; i < 9; i++) { const u = i / 8, x = -6 + u * 12, y = -sin(u * PI) * 1.1; p.cone(x, y - .75, 0, .38, .75, ['#ff5d5d', GOLD, BLUE, '#7ed957', VIOLET][i % 5], { seg: 3, rx: PI }); if (i < 8) p.box(x + .75, y - .06 - Math.cos((u + .06) * PI) * .16, 0, 1.6, .07, .07, CREAM, { rz: -cos((u + .06) * PI) * .27 }); } }, qx + 1.6, 8.6, qz - 2.6, { shadow: false }); await wait(m.say(S.done, 'thitruong'), m.play('cheer', 1500));

      // chim con đủ lông bay tới đậu trên mũ
      lad.remove(); await d2.move(fx - .6, 0, fz + 1.4, 700); SH({ x: sx - .5, z: sz + .4, y: 5, dist: 12.5, pitch: .16 }); const fl = { on: 1 }, top = TL.HEAD + 1.2, mm = m.prop(TL.bird({ fly: true }), sx - 12, 9, sz - 3, { ry: .9, shadow: false }), kids = [0, 1, 2].map(i => m.prop(young(fl), sx - 14 - i, 8 + i * .6, sz - 3, { ry: .9, shadow: false })); const s7 = m.say(S.later);
      await wait(s7, mm.move(sx + 1.62, 3.98, sz + .55, 2300, 1.5), ...kids.map((k, i) => k.move(sx + (i - 1) * .58, top + .02, sz + (i === 1 ? .3 : 0), 2300 + i * 300, 1.6))); fl.on = 0; mm.remove(); m.prop(TL.bird(), sx + 1.62, 3.98, sz + .55, { ry: .2, shadow: false }); kids.forEach(k => { k.g.rotation.y = 0; }); G.sfx('star'); await m.say(S.land, 'thitruong'); await m.nap(1500);
    },
    lines: () => { const o = []; const add = v => (typeof v === 'string' ? o.push(v) : typeof v === 'function' ? CK.forEach(c => o.push(v(c))) : Object.values(v).forEach(add)); add(S); for (const x of Object.values(PLACE)) if (x.t) o.push(x.t); for (const k of ['da', 'bang', 'gai', 'romuot', 'launot']) o.push(STUFF[k].t); TF.forEach(a => o.push(a[1], a[2])); return o; },
  });
})();

