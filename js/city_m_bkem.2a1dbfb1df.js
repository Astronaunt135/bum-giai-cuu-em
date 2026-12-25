// Nhiệm vụ Bean: Tiệm kem phép màu. Bạn thú xin màu nào bằng tiếng Anh, con đưa kem màu đó; ăn xong thì… cả người đổi sang đúng màu ấy!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WAFER = '#e2a65a', WAFER2 = '#b8743a', pick = a => a[Math.floor(Math.random() * a.length)];
  // c: màu kem; vn: tên màu tiếng Việt; far: màu đứng cạnh phải khác hẳn
  const COL = {
    red: { c: '#ee2b35', en: 'Red', vn: 'đỏ rực', far: ['blue', 'yellow'] }, yellow: { c: '#ffd21a', en: 'Yellow', vn: 'vàng óng', far: ['blue', 'red'] },
    blue: { c: '#2373f2', en: 'Blue', vn: 'xanh dương', far: ['red', 'yellow'] }, green: { c: '#35b534', en: 'Green', vn: 'xanh lá', far: ['purple'] }, purple: { c: '#8a3fd1', en: 'Purple' },
  };
  const FOUR = ['red', 'yellow', 'blue', 'green'];
  const please = k => EN(`${COL[k].en}, please!`), find = k => EN(`${COL[k].en}, please! Find the ${k} ones!`), word = k => EN(`${COL[k].en}!`), itis = k => EN(`It is ${k}.`), iam = k => EN(`Yum! I am ${k}!`);

  // ---------- trái cây to, mỗi quả một màu rõ ràng
  const berry = p => { p.ball(0, 1, 0, .78, COL.red.c, { seg: 12 }); p.cone(0, .95, 0, .72, 1, COL.red.c, { seg: 12, rx: PI }); for (let i = 0; i < 9; i++) { const a = i * 2.4; p.ball(sin(a) * .72, .72 + (i % 3) * .27, cos(a) * .72, .06, '#ffe08a', { seg: 5 }); } for (let i = 0; i < 5; i++) p.ball(sin(i * 1.257) * .36, 1.72, cos(i * 1.257) * .36, .3, '#4aa84e', { seg: 6, sy: .3 }); };
  const apple = p => { for (const s of [-1, 1]) p.ball(s * .22, .8, 0, .68, COL.red.c, { seg: 12 }); p.cyl(0, 1.35, 0, .08, .45, '#6b4a35', { seg: 5 }); };
  const banana = p => { for (const [z, y] of [[-.24, .22], [.24, 0]]) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * 1.05, 1.35 + y - cos(a) * .95, z, .37 - Math.abs(i - 4) * .05, i % 8 ? COL.yellow.c : '#7a5a2f', { seg: 8 }); } };
  const lemon = p => { p.ball(0, .82, 0, .72, '#ffdf2e', { seg: 12, sz: .95 }); for (const s of [-1, 1]) p.ball(s * .72, .82, 0, .26, '#ffdf2e', { seg: 8 }); };
  const blueberry = p => { for (const [x, y, z] of [[-.5, .5, .1], [.5, .5, .1], [0, .52, -.5], [0, 1.22, 0]]) { p.ball(x, y, z, .52, COL.blue.c, { seg: 10 }); p.ring(x, y + .3, z + .4, .13, .05, '#123f9c', { seg: 6, rx: -.6 }); } };
  const pear = p => { p.ball(0, .72, 0, .74, '#57c43f', { seg: 12 }); p.ball(0, 1.35, 0, .48, '#57c43f', { seg: 10 }); p.cyl(0, 1.75, 0, .07, .4, '#6b4a35', { seg: 5 }); };
  const lime = p => { p.ball(0, .78, 0, .74, COL.green.c, { seg: 12 }); for (const s of [-1, 1]) p.ball(s * .7, .78, 0, .22, COL.green.c, { seg: 8 }); };
  const grapes = p => { for (const [y, n, r] of [[1.55, 5, .5], [1.05, 4, .42], [.6, 3, .28], [.25, 1, 0]]) for (let i = 0; i < n; i++) p.ball(sin(i / n * 2 * PI) * r, y, cos(i / n * 2 * PI) * r, .34, COL.purple.c, { seg: 8 }); p.cyl(0, 1.75, 0, .07, .45, '#6b4a35', { seg: 5 }); };
  const plum = p => { p.ball(0, .8, 0, .78, COL.purple.c, { seg: 12 }); p.cyl(0, 1.5, 0, .07, .35, '#6b4a35', { seg: 5 }); };
  const FRUIT = { red: [berry, apple], yellow: [banana, lemon], blue: [blueberry, blueberry], green: [pear, lime], purple: [grapes, plum] };

  // ---------- cây kem: scoops là danh sách màu từ dưới lên
  const cone = (p, list, r = .95) => {
    p.cone(0, 1.75, 0, .78, 1.7, WAFER, { seg: 12, rx: PI }); for (const [y, k] of [[.75, .36], [1.15, .54], [1.5, .7]]) p.cyl(0, y, 0, k, .08, WAFER2, { seg: 12, r2: k + .03 }); p.cyl(0, 1.66, 0, .8, .22, WAFER2, { seg: 12, r2: .88 });
    list.forEach((k, i) => { const q = r * (1 - i * .09), y = 2.3 + i * 1.12 * r, c = COL[k].c; p.ball(0, y, 0, q, c, { seg: 14, flat: 1 }); for (let j = 0; j < 8; j++) p.ball(sin(j * PI / 4) * q * .86, y - q * .42, cos(j * PI / 4) * q * .86, q * .27, c, { seg: 6, flat: 1 }); });
  };
  // bệ kem trong câu chọn: kem nhún nhảy, chọn nhầm thì kem thu nhỏ biến mất, chọn đúng thì bay tới bạn thú
  const dish = (k, ok) => {
    const o = { ok, k, color: '#ffffff', y: 2 }; const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = '165px'; o.dom = e; let s = 1;
    o.build = p => { p.part(0, .2, 0, q => cone(q, [k]), (g, t) => { o.at = g.parent.position; s += ((o.gone ? 0 : 1) - s) * .16; g.scale.setScalar(Math.max(.001, o.fly ? .001 : s)); g.rotation.y = sin(t * 1.6) * .5; g.position.y = .2 + Math.abs(sin(t * 2.4)) * .22; }); }; return o;
  };

  // ---------- bạn thú: trắng tinh, đầu to, mặt quay về nam, cao khoảng 2.8
  const eyes = (p, y, z, dx, r = .14) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + .05, y + .06, z + r * .8, r * .36, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .15, '#ffc0cc', { seg: 6, sz: .5 }); };
  const legs = (p, c, dx, r = .2) => { for (const s of [-1, 1]) for (const z of [-.35, .4]) p.cyl(s * dx, 0, z, r, .55, c, { seg: 8 }); };
  const BEAST = {
    sheep(p) {
      const w = '#ffffff', f = '#ffe9d6'; legs(p, '#8d8296', .4, .16); p.ball(0, 1, -.1, .74, w, { seg: 12 });
      for (let i = 0; i < 14; i++) { const a = i * 2.4, h = -.6 + i * .1; p.ball(cos(a) * .72 * Math.sqrt(1 - h * h * .7), 1 + h * .62, -.1 + sin(a) * .78 * Math.sqrt(1 - h * h * .7), .33, i % 2 ? w : '#f1edf6', { seg: 7 }); }
      p.ball(0, 1.95, .45, .58, f, { seg: 14, sy: 1.05 }); for (let i = 0; i < 9; i++) { const a = PI * (i / 8); p.ball(cos(a) * .55, 2.12 + sin(a) * .5, .3, .29, i % 2 ? w : '#f1edf6', { seg: 7 }); } p.ball(0, 2.45, .62, .3, w, { seg: 8 });
      for (const s of [-1, 1]) p.ball(s * .8, 1.92, .35, .28, f, { seg: 8, sy: .5, sz: .5, rz: -s * .4 }); eyes(p, 2, .98, .23); cheeks(p, 1.78, .9, .38); p.ball(0, 1.8, 1.02, .09, '#e58aa0', { seg: 6, sy: .7 }); p.box(0, 1.6, .98, .22, .05, .05, '#a8434f');
    },
    rabbit(p) {
      const w = '#ffffff'; for (const s of [-1, 1]) { p.ball(s * .33, .18, .35, .27, w, { seg: 8, sy: .65, sz: 1.5 }); p.ball(s * .52, 1.05, .42, .17, w, { seg: 7, sy: 1.5, rx: -.5 }); } p.ball(0, .85, 0, .66, w, { seg: 12, sy: 1.08 }); p.ball(0, .8, .3, .46, '#ffeef3', { seg: 10 }); p.ball(0, .6, -.7, .28, '#f1edf6', { seg: 8 });
      p.ball(0, 1.95, .1, .7, w, { seg: 14, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .32, 3, 0, .22, w, { seg: 9, sy: 3.2, sz: .7, rz: -s * .16 }); p.ball(s * .32, 3, .1, .13, '#ffc3d3', { seg: 8, sy: 3.6, sz: .7, rz: -s * .16 }); p.ball(s * .15, 1.74, .7, .19, w, { seg: 8 }); } eyes(p, 2.05, .7, .28); cheeks(p, 1.8, .62, .46); p.ball(0, 1.86, .85, .09, '#ff8fab', { seg: 6 }); for (const s of [-1, 1]) p.box(s * .06, 1.48, .84, .1, .16, .05, '#fffdf5');
    },
    elephant(p) {
      const w = '#f6f4fb'; legs(p, w, .42, .27); p.ball(0, 1, -.05, .8, w, { seg: 12, sz: 1.05 }); p.ball(0, 2.05, .3, .78, w, { seg: 14 });
      for (const s of [-1, 1]) { p.ball(s * 1.05, 2.1, .1, .72, w, { seg: 12, sz: .2, ry: -s * .3 }); p.ball(s * 1.07, 2.08, .24, .5, '#ffd3de', { seg: 10, sz: .14, ry: -s * .3 }); }
      [[1.85, 1.08, .27], [1.6, 1.28, .25], [1.36, 1.48, .23], [1.34, 1.74, .21], [1.55, 1.92, .2]].forEach(([y, z, r]) => p.ball(0, y, z, r, w, { seg: 8 })); eyes(p, 2.22, .98, .33); cheeks(p, 1.9, .92, .5); p.ball(0, 2.85, .3, .12, w, { seg: 6, sy: 2 });
    },
  };
  const NAME = { sheep: 'Cừu Con', rabbit: 'Thỏ Con', elephant: 'Voi Con' };

  // ---------- máy làm kem: toàn màu trắng xám để không lẫn với màu đang hỏi
  const machine = p => {
    p.soft(0, 0, 0, 2.7, 1.5, 1.9, '#ffffff', { b: .25 }); p.box(0, .1, .97, 2.2, .3, .06, '#5b6478'); p.cyl(0, 1.45, 0, 1.05, .25, '#5b6478', { seg: 18 });
    for (const s of [-1, 1]) p.cyl(s * .98, 1.6, -.1, .09, 2.1, '#8d97a8', { seg: 6 }); p.cyl(0, 3.55, 0, .45, .9, '#dfe5ee', { seg: 16, r2: 1.35, open: 1 }); p.ring(0, 4.45, 0, 1.35, .1, '#5b6478', { rx: PI / 2 }); p.cyl(0, 3.4, 0, 1.05, .2, '#5b6478', { seg: 18 });
    for (const s of [-1, 1]) p.ball(s * .5, .95, .95, .16, INK, { seg: 8 }); p.raw(new p.T.TorusGeometry(.26, .05, 5, 10, PI), 0, .74, .97, 1, 1, 1, INK, { rz: PI, flat: 1 });
    p.part(1.5, .95, 0, q => { q.cyl(0, 0, 0, .5, .16, '#8d97a8', { seg: 8, rz: -PI / 2 }); q.box(.25, -.08, 0, .14, .8, .14, '#5b6478'); q.ball(.35, .75, 0, .18, '#5b6478', { seg: 7 }); }, (g, t) => { g.rotation.x = t * 3; });
  };

  // ---------- nhuộm màu từ chân lên đầu. paint(cao 0..1) trả màu; mắt đen giữ nguyên
  const dye = (m, root, paint, keep) => {
    const TH = window.THREE, v = new TH.Vector3(), jobs = []; root.updateMatrixWorld(true); let lo = 1e9, hi = -1e9;
    root.traverse(o => { const a = o.geometry && o.geometry.attributes.color; if (!a || !o.isMesh) return; const pos = o.geometry.attributes.position, y = new Float32Array(pos.count); for (let i = 0; i < pos.count; i++) { y[i] = v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).y; lo = Math.min(lo, y[i]); hi = Math.max(hi, y[i]); } jobs.push({ a, y, was: a.array.slice() }); });
    let dead = false; if (keep) m.clean(() => { dead = true; jobs.forEach(j => { j.a.array.set(j.was); j.a.needsUpdate = true; }); });
    return m.tween(1500, u => dead || jobs.forEach(j => {
      for (let i = 0; i < j.y.length; i++) { const h = (j.y[i] - lo) / (hi - lo || 1); if (h > u * 1.02) continue; const r = j.was[i * 3], g = j.was[i * 3 + 1], b = j.was[i * 3 + 2], l = .3 * r + .59 * g + .11 * b; if (l < .045) continue; const c = paint(h), k = .35 + .7 * l; j.a.array[i * 3] = c.r * k; j.a.array[i * 3 + 1] = c.g * k; j.a.array[i * 3 + 2] = c.b * k; }
      j.a.needsUpdate = true;
    }));
  };

  const T = {
    out: 'Ôi, kem hết rồi! Mình tìm trái cây làm kem nhé.', mix: 'Máy kem quay vù vù. Bụp!',
    ring: 'Reng reng! Anh Sư Tử gọi mua kem. Con lên xe nhé.', lion: 'Gừ gừ! Kem tới rồi, anh thèm quá!',
    tower: 'Bây giờ mình làm cây kem khổng lồ!', four: EN('Red, yellow, blue, green!'), rain: 'Ha ha! Chú thành gấu cầu vồng rồi!',
  };
  const wow = (n, k) => `Ôi, ${n} thành màu ${COL[k].vn} rồi!`, home = k => `Anh màu ${COL[k].vn} rồi! Mình về tiệm kem thôi!`;

  C.mission({ id: 'bkem', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Tiệm kem phép màu', icon: '🍦', giver: 'nicecream', levels: 1, total: 4,
    story: h => [`${h} ơi, hôm nay con làm chủ tiệm kem nhé!`, 'Bạn thú xin màu nào, con đưa kem màu đó.'], end: 'Cây kem cầu vồng này tặng con. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, TH = window.THREE, I = C.blocks.icecream, Z = C.blocks.zoo, at = (x, z, b = I) => ({ x: b.x + x, z: b.z + 8 + z }), color = k => new TH.Color(COL[k].c), lion = C.who('nzoo'), bear = C.who('nicecream');
      let cols; do cols = G.shuffle(FOUR); while (cols[1] === 'blue' || cols[3] === 'blue' || cols[2] === 'yellow');      // nhặt trái cây thì không có màu xanh dương, sư tử thì không xin màu vàng
      const goTo = async (x, z, b) => { const a = at(x, z, b); if (C.auto && C.auto !== 'walk') C.tp(a.x, a.z); else await m.walk(a.x, a.z); P.yaw = 0; }, spot = a => { C.pal.spot = a; }, view = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      m.clean(() => { spot(null); for (const n of [lion, bear]) if (n && n.home) { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; } });
      // bạn thú nhún nhảy; đang đi thì để yên
      const pals = [], face = [], tick = now => { face.forEach(n => { n.yaw = 0; }); pals.forEach((r, i) => { if (r.busy) return; const no = r.no > now; r.g.position.y = r.y0 + Math.abs(sin(now * (r.happy ? 4 : 2.2) + i)) * (r.happy ? .5 : .12); r.g.rotation.y = no ? sin(now * 14) * .45 : r.happy ? sin(now * 1.8 + i) * .4 : 0; }); };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const hop = async (r, x, z, n = 4) => { const a = at(x, z), x0 = r.x, z0 = r.z; r.busy = true; r.g.rotation.y = Math.atan2(a.x - x0, a.z - z0); for (let i = 1; i <= n; i++) { await r.move(x0 + (a.x - x0) * i / n, 0, z0 + (a.z - z0) * i / n, 330, 1.1); G.sfx('pop'); } r.g.rotation.y = 0; r.busy = false; };
      const guest = async (k, x, z) => { const a = at(17, z - 1), r = m.prop(p => BEAST[k](p), a.x, 0, a.z, { s: 1.15, sr: 1.1 }); r.k = k; pals.push(r); await hop(r, x, z, 5); return r; };
      // kem bay tới miệng, rồi đổi màu
      const feed = async (from, to, k, h = 1.6) => { const c = m.prop(p => cone(p, [k]), from.x, from.y || .3, from.z, { shadow: false }); G.sfx('star'); await Promise.all([c.move(to.x, h - .6, to.z + 1.1, 900, 2.6), m.tween(900, u => c.g.scale.setScalar(1 - .45 * u))]); await m.nap(250); await m.tween(350, u => c.g.scale.setScalar(.55 * (1 - u) + .001)); c.remove(); G.sfx('pop'); };
      const eat = async (r, k, from) => { await feed(from, r, k); r.happy = true; G.sfx('star'); await Promise.all([dye(m, r.g, () => color(k)), m.say(iam(k))]); await m.say(wow(NAME[r.k], k)); };
      const choose = (k, o) => { const w = pick(COL[k].far); const other = dish(w, false); return m.choose({ key: 'pick-' + k, label: `${COL[k].en} ice cream`, options: [dish(k, true), other], ask: () => m.say(please(k), o.who), explain: async x => { if (o.no) o.no(); await m.say(itis(x.k), o.who); x.gone = true; }, ...o.q, after: async x => { x.fly = other.gone = true; C.freeze(true); await o.after(x.at); } }); };

      // 1. Cừu Con xin kem
      C.freeze(true); spot(at(3.2, 4.4)); view(0, -1.4, 2, 20, .42); const [sheep] = await Promise.all([guest('sheep', 0, -6.4), goTo(0, 4.4)]);
      await choose(cols[0], { no: () => { sheep.no = C.now + .9; }, after: async from => { view(0, -5, 2, 12, .34); await eat(sheep, cols[0], from); } });

      // 2 và 4. hết kem: nhặt trái cây đúng màu, bỏ vào máy
      let mac = null;
      const make = async (r, k) => {
        const w = pick(COL[k].far), M = at(-2.9, -6.4); let n = 0; const juice = m.prop(p => p.ball(0, 0, 0, 1, COL[k].c, { seg: 14, flat: 1 }), M.x, 2.5, M.z, { shadow: false }); juice.g.scale.setScalar(.001);
        const item = (c, i) => ({ ok: c === k, k: c, build: p => { const f = FRUIT[c][i]; p.part(0, .1, 0, q => q.at(0, 0, 0, 0, f, 1.15), (g, t) => { g.rotation.y = sin(t * 1.5 + i) * .5; g.position.y = .1 + Math.abs(sin(t * 2.2 + i * 2)) * .25; }); } });
        await m.collect({ key: 'find-' + k, label: `Find the ${k} fruit`, items: [item(k, 0), item(k, 1), item(w, 0), item(w, 1)], spots: [[-8, -1.6], [-3.6, .4], [3.6, .4], [8, -1.6]].map(a => at(...a)), ask: find(k), explain: o => m.say(itis(o.k)),
          found: async o => { const f = m.prop(p => FRUIT[k][n % 2](p), P.x, 2.6, P.z, { shadow: false }); G.sfx('star'); const say = m.say(word(o.k)); say.catch(() => {}); await f.move(M.x, 4.2, M.z, 800, 2.5); f.remove(); G.sfx('pop'); n++; const s0 = (n - 1) * .47 + .001; await m.tween(300, u => juice.g.scale.setScalar(s0 + .47 * u)); await say; } });
        C.freeze(true); spot(at(6.6, -2.6)); view(0, -4.6, 2.4, 15, .34); const shake = t => { mac.g.position.x = mac.x + sin(t * 40) * .08; }; C.W.ticks.add(shake); const off = () => C.W.ticks.delete(shake); m.clean(off); if (k === cols[1]) await m.say(T.mix); else await m.nap(1300); off(); mac.g.position.x = mac.x; juice.remove(); G.sfx('star'); await eat(r, k, { x: M.x, y: 2.6, z: M.z + .8 });
      };
      C.freeze(true); await hop(sheep, -8.4, -7.2, 3); view(0, -3, 2.4, 19, .42); await goTo(0, 4.4); const ma = at(-2.9, -6.4); mac = m.prop(machine, ma.x, 9, ma.z, { sr: 1.6 }); const rabbit = guest('rabbit', 2.7, -6.4); await mac.move(ma.x, 0, ma.z, 800); G.sfx('pop'); const rb = await rabbit; await m.say(T.out); C.freeze(false);
      await make(rb, cols[1]);

      // 3. lái xe kem tới sở thú
      await hop(rb, 8.4, -7.2, 3); m.shot(null); spot(null); C.freeze(false); await m.ride('kem', { say: T.ring }); await m.go('zoo', { icon: '🦁' });
      const car = P.car; C.freeze(true); m.unride(); if (car) { const a = car.x, b = car.z; await m.tween(700, u => { car.x = a + (Z.x - 9.8 - a) * u; car.z = b + (Z.z + 13 - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); }); }
      spot(at(3.2, 4.4, Z)); view(0, -1.4, 2, 20, .42, Z); const lz = at(0, -6.2, Z); await Promise.all([m.npcTo('nzoo', lz.x, lz.z, 7), goTo(0, 4.4, Z)]); face.push(lion); await m.say(T.lion, 'nzoo');
      await choose(cols[2], { who: 'nzoo', q: { at: 'zoo' }, after: async from => { view(0, -5, 2, 12, .34, Z); await feed(from, lion, cols[2], 1.9); lion.anim = 'cheer'; await Promise.all([dye(m, lion.g, () => color(cols[2]), true), m.say(iam(cols[2]), 'nzoo')]); lion.anim = 'idle'; } });
      await m.say(home(cols[2]), 'nzoo'); face.length = 0; spot(null); m.follow('nzoo'); await m.go('icecream', { icon: '🍦' }); m.follow('nzoo', false);

      // 4. Voi Con
      C.freeze(true); view(0, -3, 2.4, 19, .42); const wait = at(11.6, -3); lion.x = Math.max(lion.x, I.x - 11); const [ele] = await Promise.all([guest('elephant', 2.7, -6.4), goTo(0, 4.4), m.npcTo('nzoo', wait.x, wait.z, 8)]); C.freeze(false);
      await make(ele, cols[3]);

      // kết: cây kem khổng lồ bốn màu, chú Gấu ăn thử và thành gấu cầu vồng
      C.freeze(true); mac.remove(); spot(at(5.4, 1.6)); view(0, -5, 4.2, 25, .24);
      const tw = at(0, -7.4), S = 1.55, base = m.prop(p => { p.cyl(0, 0, 0, 1.5, .5, '#ffffff', { seg: 18, r2: 1.2 }); p.at(0, .4, 0, 0, q => cone(q, []), S); }, tw.x, -5, tw.z, { sr: 1.6 }), seat = (n, x, z) => { const a = at(x, z); return m.npcTo(n, a.x, a.z, 8); };
      await Promise.all([base.move(tw.x, 0, tw.z, 700), hop(sheep, -8.6, -4.6, 1), hop(rb, -5, -4.6, 3), hop(ele, 5.2, -4.6, 1), seat('nzoo', 8.8, -4.6), seat('nicecream', -1.7, -2.6), goTo(2.2, -1)]); face.push(lion, bear); await m.say(T.tower);
      const names = m.say(T.four); names.catch(() => {}); for (let i = 0; i < 4; i++) { const r = 1.42 * (1 - i * .09), k = FOUR[i], y = 4.15 + i * 1.65, s = m.prop(p => { p.ball(0, 0, 0, r, COL[k].c, { seg: 16, flat: 1 }); for (let j = 0; j < 9; j++) p.ball(sin(j * PI / 4.5) * r * .88, -r * .4, cos(j * PI / 4.5) * r * .88, r * .26, COL[k].c, { seg: 6, flat: 1 }); }, tw.x, 15, tw.z, { shadow: false }); await s.move(tw.x, y, tw.z, 600); G.sfx('star'); await m.nap(150); }
      await names; view(-1.7, -2.6, 2.2, 11, .28); await m.nap(700); G.sfx('pop'); bear.anim = 'cheer'; await dye(m, bear.g, h => color(FOUR[Math.min(3, Math.floor(h * 4))]), true); G.sfx('win'); await m.say(T.rain); bear.anim = 'idle'; view(0, -5, 4.2, 25, .24);
      m.carry({ build: p => p.at(0, -.25, 0, 0, q => cone(q, FOUR, .62), .8) }); G.sfx('star'); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...FOUR.flatMap(k => [please(k), find(k), word(k), iam(k), home(k), ...Object.values(NAME).map(n => wow(n, k))]), ...Object.keys(COL).map(itis)] });
})();


// Nhiệm vụ Bean: Thợ tìm màu. Cầu vồng xám xịt, buồn thiu. Con đi khắp phố tìm đỏ, vàng, xanh dương, xanh lá; mỗi màu về tới nơi là sơn bắn tung toé, cầu vồng sáng lên một dải… rồi thành cầu trượt!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', TIN = '#d5dfeb', pick = a => a[Math.floor(Math.random() * a.length)];
  const COL = { red: '#f0262f', yellow: '#ffd014', green: '#2fb83a', blue: '#1f6ff2' }, UP = { red: 'Red', yellow: 'Yellow', green: 'Green', blue: 'Blue' };
  const find = k => EN(`Find ${k}!`), splashed = k => EN(`Splash! ${UP[k]}!`), word = k => EN(`${UP[k]}.`);
  const RAD = { red: 8.9, yellow: 7.6, green: 6.3, blue: 5 };                       // bán kính từng dải, ngoài vào trong

  // ---------- hình vẽ
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, '#ffffff', { seg: 12, sz: .6, flat: 1 }); p.ball(s * dx, y - r * .12, z + r * .5, r * .56, INK, { seg: 9, sz: .5 }); p.ball(s * dx + r * .2, y + r * .16, z + r * .76, r * .2, '#ffffff', { seg: 5, flat: 1 }); } };
  const band = (p, r, k, c) => { const T = p.T, V = Array.from({ length: 33 }, (_, i) => new T.Vector3(-cos(i * PI / 32) * r, sin(i * PI / 32) * r, 0)); p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(V), 48, k, 10), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
  const mouth = (p, up) => p.raw(new p.T.TorusGeometry(.75, .15, 6, 14, PI), 0, up ? 6.75 : 6, .72, 1, .8, 1, INK, { rz: up ? PI : 0, flat: 1 });
  const cloud = (p, x) => { for (const [a, b, r] of [[0, .7, 1.35], [-1.6, .5, 1], [1.6, .5, 1], [-.7, 1.25, .95], [.9, 1.2, .85]]) p.ball(x + a, b, .25, r, '#ffffff', { seg: 12, sz: .75 }); };
  const greyBow = p => { ['#b9bdca', '#cdd0da', '#b9bdca', '#cdd0da'].forEach((c, i) => band(p, Object.values(RAD)[i], .64, c)); for (const s of [-1, 1]) cloud(p, s * 7); eyes(p, 7.75, .6, 1.15, .62); };
  const pot = p => {
    p.cyl(0, 0, 0, 1.5, 2, TIN, { r2: 1.75, seg: 22, open: 1 }); p.cyl(0, 0, 0, 1.52, .15, '#8d97a8', { seg: 22 }); p.cyl(0, .5, 0, 1.6, .9, '#ffffff', { r2: 1.71, seg: 22, open: 1 }); p.ring(0, 2, 0, 1.75, .14, '#8d97a8', { rx: PI / 2, seg: 24 });
    Object.values(COL).forEach((c, i) => p.ball((i - 1.5) * .62, .95, 1.62 - Math.abs(i - 1.5) * .1, .24, c, { seg: 9, sz: .3 }));
  };
  const drops = (p, c, r = .3) => { p.ball(0, 0, 0, r, c, { seg: 8, flat: 1 }); p.cone(0, r * .4, 0, r * .85, r * 1.7, c, { seg: 8, flat: 1 }); };
  const puddle = (p, c) => { p.cyl(0, 0, 0, 1.25, .05, c, { seg: 20, flat: 1 }); for (let i = 0; i < 7; i++) { const a = i * .9, d = 1.2 + (i % 3) * .28; p.cyl(cos(a) * d, 0, sin(a) * d, .42 - (i % 3) * .1, .05, c, { seg: 12, flat: 1 }); } };
  const star = (p, c) => { const T = p.T, s = new T.Shape(Array.from({ length: 10 }, (_, i) => new T.Vector2(sin(i * PI / 5) * (i % 2 ? .52 : 1.15), cos(i * PI / 5) * (i % 2 ? .52 : 1.15)))); p.raw(new T.ExtrudeGeometry(s, { depth: .4, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 1 }), 0, 1.1, -.2, 1, 1, 1, c); };
  const THING = {
    apple: { t: EN('A red apple!'), b: p => { for (const s of [-1, 1]) p.ball(s * .28, .95, 0, .85, COL.red, { seg: 14 }); p.cyl(0, 1.6, 0, .09, .55, '#6b4a35', { seg: 6 }); p.ball(.38, 2, 0, .34, '#8b5a3a', { seg: 8, sy: .35 }); } },
    hat: { t: EN('A red hat!'), b: p => { p.cyl(0, .1, 0, 1.3, .16, COL.red, { seg: 22 }); p.cyl(0, .2, 0, .8, 1.25, COL.red, { seg: 18, r2: .86 }); p.cyl(0, .28, 0, .84, .28, '#ffffff', { seg: 18 }); } },
    car: { t: EN('A red car!'), b: p => { p.soft(0, .3, 0, 2.5, .75, 1.35, COL.red, { b: .24 }); p.soft(-.1, .95, 0, 1.45, .75, 1.15, COL.red, { b: .24 }); for (const s of [-.42, .3]) p.box(s, 1.1, .56, .56, .42, .06, '#d6f4ff'); for (const s of [-.75, .75]) for (const z of [-.6, .6]) { p.cyl(s, .36, z - .12, .38, .24, INK, { seg: 12, rx: PI / 2 }); p.cyl(s, .36, z + .1 * Math.sign(z), .17, .12, '#ffffff', { seg: 8, rx: PI / 2 }); } } },
    ball: { t: EN('A blue ball.'), b: p => p.ball(0, 1, 0, .95, COL.blue, { seg: 16 }) },
    star: { t: EN('A yellow star.'), b: p => star(p, COL.yellow) },
  };
  // xe ben chở đầy sơn, có mắt; mũi xe về +z
  const truck = (p, c) => {
    p.box(0, .5, 0, 1.7, .3, 3.9, '#5b6478'); for (const s of [-1, 1]) for (const z of [-1.2, 1.2]) { p.cyl(s * .98 - .16, .5, z, .54, .34, INK, { seg: 14, rz: -PI / 2 }); p.cyl(s * 1.02 + (s > 0 ? .1 : -.2), .5, z, .24, .12, '#ffffff', { seg: 8, rz: -PI / 2 }); }
    p.soft(0, .75, 1.2, 2, 1.75, 1.35, c, { b: .28 }); p.box(0, 1.5, 1.87, 1.7, .72, .06, '#d6f4ff'); eyes(p, 1.85, 1.9, .42, .32); p.box(0, .85, 1.9, 1.1, .16, .08, INK); for (const s of [-1, 1]) p.ball(s * .74, 1.1, 1.86, .17, '#fffbe0', { seg: 7 });
    p.soft(0, .8, -.75, 2.2, 1.05, 2.3, c, { b: .16 }); for (const [x, z, r] of [[0, -.75, .95], [-.5, -1.3, .6], [.5, -.3, .6], [.5, -1.25, .55], [-.5, -.25, .55]]) p.ball(x, 1.85, z, r, c, { seg: 10, sy: .7, flat: 1 });
  };
  // cổng rửa xe bằng sơn: hai trụ con lăn, mái là vũng sơn đang nhỏ giọt
  const gate = (p, c) => {
    for (const s of [-1, 1]) { p.cyl(s * 2.5, 0, 0, .62, 3.6, c, { seg: 14 }); for (let i = 0; i < 4; i++) p.cyl(s * 2.5, .35 + i * .85, 0, .74, .4, c, { seg: 14, flat: 1 }); p.cyl(s * 2.5, 0, 0, .85, .25, '#ffffff', { seg: 14 }); }
    p.soft(0, 3.5, 0, 6.6, .95, 2.2, c, { b: .4 }); p.box(0, 3.42, 0, 6.3, .14, 2, '#ffffff'); for (let i = 0; i < 7; i++) { const l = [.5, .9, .6, 1.05, .55, .85, .5][i]; p.cyl(-2.55 + i * .85, 3.6 - l, 1.02, .24, l, c, { seg: 8, flat: 1 }); p.ball(-2.55 + i * .85, 3.6 - l, 1.02, .28, c, { seg: 8, flat: 1 }); }
    for (const [x, y, r] of [[-1.7, 4.7, .75], [0, 4.95, .95], [1.6, 4.65, .7]]) { p.ball(x, y, 0, r, c, { seg: 12 }); p.ball(x - r * .35, y + r * .4, r * .75, r * .2, '#ffffff', { seg: 6, flat: 1 }); }
  };
  const bubble = (p, c, i) => p.part(0, 1.35, 0, q => { q.ball(0, 0, 0, 1.2, c, { seg: 18 }); q.ball(-.42, .55, .9, .24, '#ffffff', { seg: 8, flat: 1, sy: 1.3 }); q.ball(-.12, .86, .8, .1, '#ffffff', { seg: 6, flat: 1 }); }, (g, t) => { const u = sin(t * 3 + i * 1.7); g.position.y = 1.4 + u * .16; g.scale.set(1 - u * .05, 1 + u * .06, 1 - u * .05); });
  const frog = p => {
    const c = '#4fd14f', d = COL.green; for (const s of [-1, 1]) { p.ball(s * .72, .34, -.1, .42, d, { seg: 9, sy: .8, sz: 1.3 }); p.ball(s * .72, .1, .5, .28, c, { seg: 7, sy: .4, sz: 1.5 }); p.ball(s * .36, .16, .72, .2, c, { seg: 7, sy: .6, sz: 1.3 }); }
    p.ball(0, .72, 0, .8, c, { seg: 14, sy: .85 }); p.ball(0, .6, .34, .55, '#eaffc9', { seg: 10 }); p.ball(0, 1.35, .15, .72, c, { seg: 14, sy: .72 }); for (const s of [-1, 1]) p.ball(s * .4, 1.85, .2, .32, c, { seg: 10 }); eyes(p, 1.92, .42, .4, .24);
    p.raw(new p.T.TorusGeometry(.36, .05, 5, 12, PI), 0, 1.36, .84, 1, .55, 1, INK, { rz: PI, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .52, 1.28, .68, .12, '#ff9fb2', { seg: 6, sz: .5 });
  };

  const T = {
    ride: 'Con lái xe đi tìm màu vàng nhé!', truck: EN('A yellow truck!'), beep: 'Bin bin! Xe chở sơn chạy theo con kìa!', car: 'Ùm! Xe của con thành màu xanh dương rồi!',
    pop: EN('Pop! Green!'), frog: 'Ộp ộp! Bạn ếch trốn trong bóng sơn nè!', monkey: 'Ối! Chú thành khỉ xanh lá rồi! Ha ha!', slide: 'Cầu vồng cười rồi! Con lại đây trượt nhé!', whee: EN('Wheee! Red, yellow, green, blue!'),
  };

  C.mission({ id: 'bmau', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Thợ tìm màu', icon: '🌈', giver: 'nart', levels: 1, total: 4,
    story: h => [`${h} ơi, cầu vồng mất hết màu rồi!`, 'Con làm thợ tìm màu giúp chú nhé?'], end: 'Cầu vồng đẹp quá! Cám ơn thợ tìm màu tí hon!',
    steps: async m => {
      const P = C.player, TH = window.THREE, A = C.blocks.art, B = C.blocks.build, at = (x, z, b = A) => ({ x: b.x + x, z: b.z + z }), npc = C.who('nart');
      const put = (f, x, z, o = {}) => { const q = at(x, z); return m.prop(f, q.x, o.y || 0, q.z, o); }, view = (x, z, y, dist, pitch) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch });
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); };
      const stand = async (x, z) => { const q = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, wide = { ...at(0, 5), y: 3.8, yaw: 0, dist: 25, pitch: .4 };
      m.clean(() => { if (npc && npc.home) { npc.x = npc.home.x; npc.z = npc.home.z; npc.yaw = npc.home.yaw; } });
      const each = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };

      // ---- cầu vồng xám, thùng sơn khổng lồ
      const BZ = -1.3, PZ = 1.1, bow = put(greyBow, 0, BZ, { shadow: false }); let lips = put(p => mouth(p, false), 0, BZ, { shadow: false }); const tub = put(pot, 0, PZ, { sr: 1.9 }); let paint = null;
      const fill = (k, u) => { if (!paint || paint.k !== k) { if (paint) paint.remove(); paint = put(p => { p.cyl(0, 0, 0, 1.66, .16, COL[k], { seg: 22, flat: 1 }); for (const a of [-.5, .15, .8]) p.ball(sin(a) * 1.72, -.15, cos(a) * 1.72, .3, COL[k], { seg: 8, sy: 1.7, flat: 1 }); }, 0, PZ, { y: .5, shadow: false }); paint.k = k; } paint.g.position.y = .14 + .5 + u * 1.4; };
      // giọt sơn bay từ a tới các điểm trong list
      const spray = (k, a, list, ms = 750, arc = 2.5) => Promise.all(list.map(async (b, i) => { await m.nap(i * 35); const d = m.prop(p => drops(p, COL[k], .24 + (i % 3) * .1), a.x, a.y, a.z, { shadow: false }); await d.move(b.x, b.y, b.z, ms, arc); d.remove(); }));
      const mess = (k, x, z, s = 1) => { const r = put(p => puddle(p, COL[k]), x, z, { shadow: false, s, ry: x * 3, y: -.05 }); r.g.scale.set(.01, 1, .01); m.tween(300, u => r.g.scale.set(s * u + .01, 1, s * u + .01)).catch(() => {}); return r; };
      // sơn vọt lên, dải màu chạy từ chân này sang chân kia
      const splash = async (k, from) => {
        view(0, 2.6, 4.6, 23, .24); const a = from || { ...at(0, PZ), y: 2.2 }, r = RAD[k], c = at(0, BZ); G.sfx('pop'); note(220, .5, 'sine', .14, 780); const say = m.say(splashed(k)); say.catch(() => {});
        spray(k, a, Array.from({ length: 14 }, (_, i) => ({ x: c.x - cos(i * PI / 13) * r, y: sin(i * PI / 13) * r + .1, z: c.z + .4 }))).catch(() => {}); await m.nap(420);
        const s = put(p => band(p, r, .71, COL[k]), 0, BZ, { shadow: false }), geo = s.g.children[0].geometry, n = geo.index.count / 60, tip = put(p => p.ball(0, 0, 0, .95, COL[k], { seg: 12, flat: 1 }), 0, BZ, { shadow: false });
        await m.tween(1500, u => { geo.setDrawRange(0, Math.round(n * u) * 60); tip.g.position.set(c.x - cos(u * PI) * r, sin(u * PI) * r + .14, c.z); }); tip.remove(); G.sfx('star'); await say;
      };
      // nhuộm màu cả một nhân vật hay chiếc xe, từ dưới lên; trả lại màu cũ khi xong việc
      const dye = (root, k, keep = 0) => {
        const v = new TH.Vector3(), c = new TH.Color(COL[k]), jobs = []; let lo = 1e9, hi = -1e9, dead = false; root.updateMatrixWorld(true);
        root.traverse(o => { const a = o.isMesh && o.geometry.attributes.color; if (!a) return; const q = o.geometry.attributes.position, y = new Float32Array(q.count); for (let i = 0; i < q.count; i++) { y[i] = v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).y; lo = Math.min(lo, y[i]); hi = Math.max(hi, y[i]); } jobs.push({ a, y, was: a.array.slice() }); });
        m.clean(() => { dead = true; jobs.forEach(j => { j.a.array.set(j.was); j.a.needsUpdate = true; }); });
        return m.tween(1000, u => { if (!dead) jobs.forEach(({ a, y, was }) => { for (let i = 0; i < y.length; i++) { if ((y[i] - lo) / (hi - lo) > u * 1.02) continue; const l = .3 * was[i * 3] + .59 * was[i * 3 + 1] + .11 * was[i * 3 + 2]; if (l < .045) continue; const s = .5 + .75 * l, z = i * 3, j = keep; a.array[z] = was[z] * j + c.r * s * (1 - j) * 1.15; a.array[z + 1] = was[z + 1] * j + c.g * s * (1 - j) * 1.15; a.array[z + 2] = was[z + 2] * j + c.b * s * (1 - j) * 1.15; } a.needsUpdate = true; }); });
      };

      // 1. ĐỎ: nhặt đồ màu đỏ trong sân, thả vào thùng sơn
      const spin = (f, i) => p => p.part(0, .1, 0, f, (g, t) => { g.rotation.y = sin(t * 1.5 + i) * .5; g.position.y = .1 + Math.abs(sin(t * 2.2 + i * 2)) * .22; }), far = pick(['ball', 'star']); let n = 0;
      await m.collect({ key: 'find-red', label: 'Find red', shot: wide, spots: [[-8, 5.4], [-3.4, 7.4], [3.4, 7.4], [8, 5.4]].map(a => at(...a)), items: ['apple', 'hat', 'car', far].map((k, i) => ({ ok: i < 3, k, build: spin(THING[k].b, i) })), ask: find('red'), explain: o => THING[o.k].t,
        found: async o => { const f = m.prop(THING[o.k].b, P.x, 2.6, P.z, { shadow: false }), q = at(0, PZ), say = m.say(THING[o.k].t); say.catch(() => {}); await f.move(q.x, 1.2, q.z, 750, 3.4); f.remove(); G.sfx('pop'); n++; fill('red', n / 3); spray('red', { ...q, y: 2 }, [-1, 0, 1].map(s => ({ x: q.x + s * 2.4, y: .2, z: q.z + 1.8 })), 450, 1.6).catch(() => {}); await say; } });
      lock(); C.pal.spot = at(5.6, 8.4); mess('red', -3.4, 4, .9); await splash('red');

      // 2. VÀNG: lái xe tới công trường, hai xe ben chở sơn giống hệt nhau, chỉ khác màu
      free(); await m.ride('buggy', { say: T.ride }); await m.go('build', { icon: '🟡' });
      const other = pick(['blue', 'red']), tr = c => p => p.at(0, 0, -3.6, .45, q => truck(q, COL[c]), 1.25); let last = C.now; const tail = [];
      each(t => { const dt = Math.min(.1, t - last); last = t; tail.forEach(r => { const g = r.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz); if (d > 6) { const s = Math.min(d - 5.6, Math.max(6, (d - 5) * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); g.y = .14 + Math.abs(sin(t * 11)) * .18; } else g.y = .14; }); });
      await m.choose({ key: 'find-yellow', label: 'Find yellow', at: 'build', gap: 10, options: [{ ok: true, k: 'yellow', color: '#ffffff', build: tr('yellow') }, { ok: false, k: other, color: '#ffffff', build: tr(other) }], ask: find('yellow'), explain: o => word(o.k), after: T.truck });
      const tk0 = at(P.x < B.x ? -5 : 5, .9, B), tk = m.prop(p => truck(p, COL.yellow), tk0.x, 0, tk0.z, { s: 1.25, ry: .45, sr: 2.2 }); tail.push(tk);
      await m.go('art', { say: T.beep, icon: '🌈' }); tail.length = 0; lock(); tk.x = tk.g.position.x; tk.z = tk.g.position.z;
      // xe ben nhảy tới cạnh thùng, đổ sơn vàng
      { view(0, 4, 3.6, 22, .36); const q = at(4.6, PZ + .6); await tk.move(q.x, 0, q.z, 900, 2.4); tk.g.rotation.y = PI / 2; G.sfx('pop'); await m.tween(500, u => { tk.g.rotation.y = PI / 2; tk.g.rotation.x = 0; tk.g.rotation.z = 0; tk.g.rotateX(-.42 * u); tk.g.position.y = .14 + .7 * u; }); const o = at(0, PZ); fill('yellow', .1); spray('yellow', { x: q.x - 2.4, y: 3, z: q.z }, Array.from({ length: 9 }, () => ({ x: o.x, y: 1.6, z: o.z })), 500, 1.4).catch(() => {}); await m.tween(700, u => fill('yellow', .1 + .9 * u)); mess('yellow', 3.2, 4.2, .85); }
      await splash('yellow'); { const q = at(12.2, .8); tk.g.rotation.set(0, -.5, 0); tk.y0 = .14; await tk.move(q.x, 0, q.z, 600, 2); }

      // 3. XANH DƯƠNG: lái xe chui qua cổng sơn, xe đổi màu, rung mình bắn sơn lên cầu vồng
      const w = pick(['red', 'yellow']);
      await m.choose({ key: 'find-blue', label: 'Find blue', gap: 10.4, shot: { ...at(0, 7.5), y: 3.6, dist: 27, pitch: .42 }, options: ['blue', w].map(k => ({ ok: k === 'blue', k, color: '#ffffff', build: p => gate(p, COL[k]) })), ask: find('blue'), explain: o => word(o.k),
        after: async () => {
          lock(); const s = P.x < A.x ? -1 : 1, q = at(s * 5.2, 5.6), x0 = P.x, z0 = P.z, y0 = P.yaw, car = P.car; await m.tween(450, u => { P.x = x0 + (q.x - x0) * u; P.z = z0 + (q.z - z0) * u; P.yaw = y0 * (1 - u); });
          view(s * 5.2, 5.6, 2.2, 14, .34); note(700, .7, 'sine', .1, 200); spray('blue', { x: q.x, y: 4.2, z: q.z }, Array.from({ length: 12 }, (_, i) => ({ x: q.x + cos(i * 2.4) * 1.8, y: .4, z: q.z + sin(i * 2.4) * 2.4 })), 420, 0).catch(() => {}); if (car) await dye(car.g, 'blue'); mess('blue', s * 5.2, 8.6, 1.1); G.sfx('star'); await m.say(T.car);
          const off = each(t => { P.yaw = sin(t * 26) * .22; }); fill('blue', 1); await splash('blue', { x: q.x, y: 2, z: q.z }); off(); P.yaw = 0;
        } });
      lock(); const jeep = P.car; m.unride(); if (jeep) { const a = jeep.x, b = jeep.z, q = at(10.6, 14); jeep.g.rotation.y = -.5; m.tween(700, u => { jeep.x = a + (q.x - a) * u; jeep.z = b + (q.z - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }).catch(() => {}); }

      // 4. XANH LÁ: giẫm bóng sơn cho nổ; quả cuối có bạn ếch
      const w2 = pick(['red', 'blue', 'yellow']); let pops = 0, fr = null;
      await m.collect({ key: 'find-green', label: 'Find green', shot: wide, spots: [[-7.6, 5.4], [-2.8, 7.4], [2.8, 7.4], [7.6, 5.4]].map(a => at(...a)), items: [0, 1, 2, 3].map(i => { const k = i < 3 ? 'green' : w2; return { ok: i < 3, k, y: 2.6, build: p => bubble(p, COL[k], i) }; }), ask: find('green'), explain: o => word(o.k),
        found: async () => {
          const x = P.x - A.x, z = P.z - A.z; pops++; G.sfx('pop'); note(320, .16, 'square', .1, 90); mess('green', x, z, 1.15); spray('green', { x: P.x, y: 1.4, z: P.z }, Array.from({ length: 10 }, (_, i) => ({ x: P.x + cos(i * .63) * 3, y: .1, z: P.z + sin(i * .63) * 3 })), 480, 1.8).catch(() => {});
          if (pops < 3) return m.say(T.pop); const s = x > 0 ? -1 : 1; fr = put(frog, x, z, { s: 1.25 }); const q = at(x + s * 2.4, z + .4); C.pal.spot = at(x - s * 2.6, z + 1.2); view(x + s, z, 1.8, 13, .36); await fr.move(q.x, 0, q.z, 600, 2.6); note(140, .3, 'sawtooth', .1, 190); await m.say(T.frog);
        } });
      // ếch nhảy ùm vào thùng, sơn bắn đầy người chú Khỉ
      lock(); C.pal.spot = at(6.6, 6.4); view(-.6, 2.4, 2.4, 16, .3); fill('green', .8); const seat = at(-3.7, 2.4); if (C.auto && C.auto !== 'walk') { npc.x = seat.x; npc.z = seat.z; } await Promise.all([m.npcTo('nart', seat.x, seat.z, 9), stand(4, 6)]); P.yaw = -2.4;
      { const q = at(0, PZ); await fr.move(q.x, 1.2, q.z, 900, 4.5); G.sfx('pop'); note(200, .5, 'sine', .16, 60); fill('green', 1); spray('green', { ...q, y: 2.2 }, Array.from({ length: 16 }, (_, i) => ({ x: npc.x + cos(i * 2.4) * .7, y: .5 + (i % 5) * .6, z: npc.z + sin(i * 2.4) * .6 })), 480, 2.2).catch(() => {}); mess('green', -4.3, 4, .9); npc.anim = 'cheer'; await dye(npc.g, 'green', .3); npc.anim = 'idle'; }
      await m.say(T.monkey); await splash('green'); lips.remove(); lips = put(p => { mouth(p, true); for (const s of [-1, 1]) p.ball(s * 2.1, 6.6, .55, .38, '#ff9fb2', { seg: 8, sy: .7, sz: .5, flat: 1 }); }, 0, BZ, { shadow: false }); G.sfx('win');

      // kết: cầu vồng thành cầu trượt, cả nhà cùng trượt
      free(); await m.go(at(-10, 2.2), { say: T.slide, icon: '🌈', r: 2.4 }); lock(); view(0, 2, 4.8, 24, .24); fr.remove(); const pal = C.pal, fr2 = put(frog, -12, BZ, { s: 1.05, shadow: false }), R = 9.72, c = at(0, BZ + .1); let u = 0; pal.spot = at(-11, 1);
      const pos = d => { const k = Math.max(0, Math.min(1.24, u * 1.24 - d)), a = PI * (1 - Math.min(1, k)); return { x: c.x + cos(a) * R, y: Math.max(0, sin(a) * R) + .14, z: c.z, a: Math.min(1, k) }; };
      const ride = (g, d) => { const q = pos(d); g.position.set(q.x, q.y, q.z); g.rotation.set(0, .35, (q.a < .02 || q.a > .98 ? 0 : (.5 - q.a) * 1.1)); };
      const off = each(() => { const h = C.hero.a.root, b = pal.a && pal.a.root, q = pos(0); P.x = q.x; P.z = q.z; ride(h, 0); if (b) { ride(b, .12); pal.x = b.position.x; pal.z = b.position.z; } ride(fr2.g, .24); });
      const whee = m.nap(1700).then(() => m.say(T.whee)); whee.catch(() => {}); setTimeout(() => note(300, 1.6, 'sine', .1, 900), 200); await m.tween(5200, v => { u = v; }); off(); for (const h of [C.hero.a, pal.a]) if (h) h.root.rotation.set(0, 0, 0);
      const e = at(3.2, 6), f = at(5.4, 6.4); pal.x = f.x; pal.z = f.z; pal.spot = f; P.x = e.x; P.z = e.z; P.yaw = pal.yaw = 0; const k = at(.6, 5.6); fr2.g.rotation.set(0, 0, 0); fr2.x = fr2.g.position.x; fr2.z = fr2.g.position.z; fr2.move(k.x, 0, k.z, 500, 1.5).catch(() => {}); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); view(0, 2.6, 4.4, 23, .26); await whee;
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t), ...Object.keys(COL).flatMap(k => [find(k), splashed(k), word(k)])] });
})();


// Nhiệm vụ Bean: Đội trưởng đội mưa. Mây Con khóc nên trời mưa: chọn ô, tìm ủng (có ốc sên ngủ bên trong), đuổi theo mây ra chợ, nhảy vũng nước cho mây cười, và ông mặt trời quay lại
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', RED = '#ff4d5e', SUN = '#ffd23f', WATER = '#4db4f2', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- mây: mặt quay về nam. mood 0 khóc, 1 hết khóc, 2 cười mỉm, 3 cười to và trắng tinh
  const FUR = [['#8595b5', '#a9b7d1'], ['#a3b3ce', '#c4d0e4'], ['#c9d6ea', '#e4ecf8'], ['#ffffff', '#ffffff']];
  const cloud = mood => p => {
    const [a, b] = FUR[mood];
    for (const [x, y, z, r] of [[0, 0, 0, 1.5], [-1.45, -.28, -.1, 1.05], [1.45, -.28, -.1, 1.08], [-.75, .75, -.35, 1.05], [.8, .85, -.35, 1.15], [-2.25, -.55, -.1, .62], [2.3, -.55, -.1, .64], [0, -.55, .1, 1.2]]) p.ball(x, y, z, r, a, { seg: 14, top: b, flat: 1 });
    for (const s of [-1, 1]) {
      const x = s * .55, z = 1.36;
      if (mood === 3) p.raw(new p.T.TorusGeometry(.2, .065, 5, 10, PI), x, .16, z + .1, 1, 1, 1, INK, { flat: 1 });
      else { p.ball(x, .2, z, .2, INK, { seg: 10, sy: 1.25 }); p.ball(x + .06, .3, z + .15, .075, '#ffffff', { seg: 6 }); }
      if (mood === 0) { p.box(s * .6, .55, z + .02, .42, .09, .08, INK, { rz: -s * .45 }); p.ball(x + s * .08, -.3, z + .18, .17, '#7fd6ff', { seg: 8, sy: 1.3 }); p.cone(x + s * .08, -.22, z + .18, .14, .36, '#7fd6ff', { seg: 8 }); }
      p.ball(s * 1.02, -.16, z - .12, .22, '#ff9fb2', { seg: 8, sy: .7, sz: .4 });
    }
    if (mood === 3) { p.ball(0, -.28, z3, .34, '#a8434f', { seg: 10, sy: .75, sz: .4 }); p.ball(0, -.42, z3 + .1, .18, '#ff8fa0', { seg: 8, sy: .5, sz: .4 }); }
    else p.raw(new p.T.TorusGeometry(.26, .06, 5, 10, PI), 0, mood ? -.18 : -.52, z3 + .06, 1, 1, 1, INK, { flat: 1, rz: mood ? PI : 0 });
  };
  const z3 = 1.42;

  // ---------- ô: gốc ở đầu cán, tán đỏ vàng
  const umbrella = p => {
    const T = p.T; for (let i = 0; i < 8; i++) { const g = new T.SphereGeometry(1, 4, 6, i * PI / 4, PI / 4, 0, PI * .47), c = i % 2 ? SUN : RED; p.raw(g, 0, 1.45, 0, 1.65, 1.02, 1.65, c, { flat: 1 }); p.raw(g, 0, 1.43, 0, -1.6, .98, 1.6, i % 2 ? '#f0b52e' : '#d93a4c', { flat: 1 }); p.ball(cos(i * PI / 4) * 1.65, 1.53, sin(i * PI / 4) * 1.65, .1, '#ffffff', { seg: 6 }); }
    p.cyl(0, .1, 0, .07, 2.4, '#fffaf0', { seg: 8 }); p.cone(0, 2.45, 0, .1, .35, SUN, { seg: 8 });
    for (let i = 0; i < 6; i++) { const a = PI + i * PI / 5; p.ball(.2 + cos(a) * .2, .1 + sin(a) * .2, 0, .09, '#3f7fe8', { seg: 7 }); }
  };
  // kính râm to, đứng nghiêng; s chỉnh cỡ khi vẽ
  const shades = p => {
    for (const s of [-1, 1]) { p.ball(s * .78, 0, 0, .68, RED, { seg: 18, sy: .88, sz: .16 }); p.ball(s * .78, 0, .07, .54, '#33305c', { seg: 16, sy: .86, sz: .16 }); p.box(s * .78 - .2, -.02, .15, .1, .36, .05, '#9fb8ff', { rz: -.6, flat: 1 }); p.box(s * 1.45, .08, -.5, .13, .17, 1.05, RED); }
    p.box(0, .04, .02, .34, .18, .16, RED);
  };
  const shadesUp = p => { p.at(0, 1.35, .2, 0, shades, 1.25); };

  // ---------- ủng vàng: mũi hướng +z
  const boot = p => {
    p.soft(0, 0, .28, .92, .2, 1.72, '#ffffff', { b: .1 }); p.soft(0, .17, .32, .84, .62, 1.55, SUN, { b: .3 }); p.cyl(0, .3, -.12, .46, 1.35, SUN, { r2: .52, seg: 14 }); p.cyl(0, 1.5, -.12, .57, .24, RED, { seg: 14 }); p.cyl(0, 1.745, -.12, .44, .02, '#8a4a20', { seg: 12, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * .43, 1, .02, .12, RED, { seg: 6, sz: .5 }); p.ball(s * .2, .52, 1.04, .07, INK, { seg: 6 }); p.ball(s * .34, .42, .98, .07, '#ff9f6b', { seg: 5 }); }
  };
  const pair = p => { for (const s of [-1, 1]) p.at(s * .62, .2, 0, s * .3, boot, .95); };
  // ốc sên: đầu hướng +z
  const snail = p => {
    p.ball(0, .24, -.05, .36, '#ffc98f', { seg: 10, sy: .6, sz: 2.6 }); p.ball(0, .62, .78, .42, '#ffc98f', { seg: 12 });
    for (const s of [-1, 1]) { p.cyl(s * .2, .9, .8, .06, .5, '#ffc98f', { seg: 6, rz: -s * .3 }); p.ball(s * .34, 1.45, .8, .17, '#ffffff', { seg: 9 }); p.ball(s * .35, 1.46, .93, .09, INK, { seg: 7 }); p.ball(s * .27, .56, 1.1, .09, '#ff8fa3', { seg: 6, sz: .5 }); }
    p.raw(new p.T.TorusGeometry(.13, .035, 5, 8, PI), 0, .6, 1.19, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });
    p.ball(0, .95, -.3, .78, '#8b6cf0', { seg: 16, sx: 1, sy: 1, sz: 1 }); for (const s of [-1, 1]) { p.ring(s * .52, .95, -.3, .44, .09, '#ffd23f', { ry: PI / 2, seg: 14 }); p.ring(s * .72, .95, -.3, .2, .08, '#ff8fc0', { ry: PI / 2, seg: 10 }); }
  };

  // ---------- vũng nước và đồ đứng cạnh
  const puddle = r => p => p.at(0, .15, 0, 0, () => {
    for (const [x, z, k] of [[0, 0, 1], [.72, .22, .6], [-.7, .28, .62], [.1, -.42, .75]]) p.cyl(x * r, 0, z * r, k * r + .16, .035, '#e9f8ff', { seg: 20, flat: 1 });
    for (const [x, z, k] of [[0, 0, 1], [.72, .22, .6], [-.7, .28, .62], [.1, -.42, .75]]) p.cyl(x * r, .03, z * r, k * r, .04, WATER, { seg: 20, flat: 1 });
    p.cyl(-.25 * r, .065, -.25 * r, .42 * r, .03, '#8fdcff', { seg: 16, flat: 1 }); p.cyl(.6 * r, .065, .25 * r, .2 * r, .03, '#c9f0ff', { seg: 12, flat: 1 });
    p.part(0, .1, 0, q => { for (let i = 0; i < 3; i++) q.ball(cos(i * 2.1) * r * .5, 0, sin(i * 2.1) * r * .4, .15, '#c9f0ff', { seg: 6, sy: 1.4 }); }, (g, t) => { const u = (t * 1.1) % 1; g.position.y = .25 + sin(u * PI) * .8; g.scale.setScalar(1 - u * .4); });
  });
  const THING = {
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1.05, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .62, .9, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .65, .22, '#ffffff', { seg: 16 }); } },
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .85, 0, .8, '#3fa9f5', { seg: 16 }); p.ball(0, .85, 0, .82, '#ffffff', { seg: 16, sy: .28 }); } },
    fish: { t: EN('A fish.'), b: p => { p.ball(-.15, 1, 0, .95, '#ff8a3d', { seg: 14, sy: .68, sz: .5 }); for (const s of [-1, 1]) p.ball(1, 1 + s * .3, 0, .42, '#e06a10', { seg: 8, sy: .55, sz: .3, rz: s * .8 }); for (const x of [-.25, .25]) p.ball(x, 1, .2, .3, '#ffffff', { seg: 8, sx: .3, sy: 1.6, sz: .8 }); p.ball(-.68, 1.15, .36, .16, '#ffffff', { seg: 8 }); p.ball(-.71, 1.16, .49, .08, INK, { seg: 6 }); } },
  };
  const DRY = {
    flower: { t: EN('A flower.'), b: p => { p.cyl(0, 0, 0, .5, .75, '#d9764a', { r2: .72, seg: 12 }); p.cyl(0, .7, 0, .78, .16, '#e88a5c', { seg: 12 }); p.cyl(0, .8, 0, .09, 1.2, '#4aa84e', { seg: 6 }); for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .52, 2.1 + sin(i * .9) * .52, .1, .3, '#ff7ab8', { seg: 8, sz: .5 }); p.ball(0, 2.1, .2, .34, SUN, { seg: 10, sz: .6 }); for (const s of [-1, 1]) p.ball(s * .35, 1.25, 0, .3, '#5cc54a', { seg: 7, sy: .4, rz: s * .5 }); } },
    chair: { t: EN('A chair.'), b: p => { for (const x of [-.55, .55]) for (const z of [-.5, .5]) p.cyl(x, 0, z, .11, .9, '#a8653a', { seg: 6 }); p.soft(0, .85, 0, 1.5, .24, 1.35, '#8b6cf0', { b: .1 }); for (const x of [-.55, 0, .55]) p.box(x, 1.05, -.55, .2, 1.3, .14, '#a8653a'); p.soft(0, 2.1, -.55, 1.5, .4, .2, '#8b6cf0', { b: .08 }); } },
  };

  // ---------- mặt trời to đứng trên trời, và cầu vồng
  const sunny = p => {
    p.part(0, 0, -.5, q => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.cone(cos(a) * 2.75, sin(a) * 2.75, 0, .72, i % 2 ? 1.25 : 1.75, i % 2 ? '#ffb52e' : '#ff9326', { seg: 6, rz: a - PI / 2, flat: 1 }); } }, (g, t) => { g.rotation.z = t * .35; });
    p.ball(0, 0, 0, 2.7, SUN, { seg: 26, sz: .6, flat: 1, top: '#ffe676' });
    for (const s of [-1, 1]) { p.ball(s * .95, .35, 1.5, .3, INK, { seg: 10, sy: 1.3, sz: .5, flat: 1 }); p.ball(s * .95 + .1, .55, 1.66, .1, '#ffffff', { seg: 6, flat: 1 }); p.ball(s * 1.6, -.45, 1.24, .42, '#ff9a5c', { seg: 9, sy: .7, sz: .3, flat: 1 }); }
    p.raw(new p.T.TorusGeometry(.75, .13, 6, 16, PI), 0, -.4, 1.62, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });
  };
  const rainbow = p => ['#ff4d5e', '#ff9f43', '#ffd93f', '#5cc54a', '#3f9cff', '#9a6cf0'].forEach((c, i) => p.raw(new p.T.TorusGeometry(13.4 - i * .72, .37, 5, 40, PI), 0, 0, 0, 1, 1, 1, c, { flat: 1 }));

  const T = {
    ask1: EN('It is raining! What do we need?'), umb: EN('An umbrella!'), pop: 'Bụp! Cái ô xoè ra rồi, hết ướt nhé!',
    boots: EN('Find the boots!'), one: EN('One boot!'), two: EN('Two boots!'), snail: 'Ơ! Có bạn ốc sên ngủ trong ủng của con!',
    cry: 'Mây Con khóc vì chưa có bạn chơi cùng đó.', follow: EN('Follow the cloud!'), jump: EN('Jump in the puddles!'), s1: EN('Splash!'), s2: EN('Splash, splash!'), s3: EN('Big splash!'),
    laugh: 'Ha ha! Mây Con cười rồi kìa!', want: 'Mây Con cũng muốn nhảy. Con ra vũng to nhất nhé!', sun: EN('The sun is back!'), lend: 'Hết mưa rồi! Mình cho ốc sên mượn ô nhé.',
    ask2: EN('It is sunny! What do we need?'), shades: EN('Sunglasses!'), cool: 'Ông mặt trời cũng đeo kính râm kìa!', noShades: EN('Sunglasses.'),
  };

  C.mission({ id: 'bmua', kid: 'bean', area: 'kh', skill: 'kh.be_thoitiet', title: 'Đội trưởng đội mưa', icon: '☔', giver: 'npark', levels: 1, total: 4,
    story: h => `${h} ơi, trời sắp mưa rồi! Con làm đội trưởng đội mưa nhé?`, end: 'Mưa cũng vui, nắng cũng vui! Cám ơn đội trưởng đội mưa!',
    steps: async m => {
      const P = C.player, K = C.blocks.park, M = C.blocks.market, W = C.W, at = (x, z, b = K) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, 0, q.z, o); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 1.8, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); }, also = p => { p.catch(() => {}); return p; };
      const duck = C.who('npark'); m.clean(() => { if (duck) { duck.x = duck.home.x; duck.z = duck.home.z; duck.yaw = duck.home.yaw; } });

      // ---- trời u ám rồi sáng lại: k = 1 xám, 0 nắng
      const TH = window.THREE, DAY = C.DAY, mix = (c, k) => '#' + new TH.Color(c).lerp(new TH.Color('#8ea3bd'), k).getHexString();
      let gone = false; const sky = k => { if (!gone) C.sky(k > 0 ? { bg: mix(DAY.bg, k), fog: mix(DAY.fog, k), sunI: DAY.sunI * (1 - .36 * k), hemiI: DAY.hemiI * (1 - .36 * k) } : DAY); }; m.clean(() => { sky(0); gone = true; });
      let k0 = 0; if (C.time && C.setTime && (C.time() < 8 || C.time() > 14.5)) { k0 = 1; sky(1); C.setTime(9); }     // chuyện có ông mặt trời: đang tối thì mây xám kéo tới, tạnh mưa là trời sáng

      // ---- mưa: hai lớp giọt dài rơi quanh bé, chừa chỗ dưới tán ô; một chùm nhỏ rơi ngay trên đầu khi chưa có ô
      const HH = 9, layer = (n, wet) => m.prop(p => { for (let i = 0; i < n; i++) { let x, z; do { x = (Math.random() * 2 - 1) * (wet ? 1.3 : 17); z = wet ? (Math.random() * 2 - 1) * 1.3 : -22 + Math.random() * 27; } while (!wet && Math.hypot(x, z) < 2); const y = Math.random() * HH; for (const k of [0, HH]) p.box(x, y + k, z, .055, .75, .055, '#d3efff', { flat: 1 }); } }, P.x, 0, P.z, { shadow: false });
      const rain = [layer(75), layer(75)], wet = layer(9, true); for (const r of [...rain, wet]) r.g.traverse(o => { if (o.isMesh) o.material = glow(); }); let raining = 2, hum = 0;
      const rings = Array.from({ length: 7 }, () => { const r = m.prop(p => p.ring(0, 0, 0, .5, .05, '#e6f7ff', { rx: PI / 2, seg: 14, flat: 1 }), P.x, .06, P.z, { shadow: false }); r.t0 = -Math.random(); return r; });

      // ---- Mây Con: bay lơ lửng, đổi mặt theo tâm trạng
      const cl = { r: null, x: 0, y: 3.7, z: 0, s: 1, lead: false, happy: false, mood: -1 }; { const q = at(0, 1.2); cl.x = q.x; cl.z = q.z; }
      const mood = k => { if (cl.mood === k) return; cl.mood = k; if (cl.r) cl.r.remove(); cl.r = m.prop(cloud(k), cl.x, cl.y, cl.z, { sr: 2.2 }); }; mood(0);
      const drift = (x, y, z, ms, arc = 0) => { const a = { ...cl }; return m.tween(ms, u => { cl.x = a.x + (x - a.x) * u; cl.y = a.y + (y - a.y) * u + sin(u * PI) * arc; cl.z = a.z + (z - a.z) * u; }); };

      const dance = []; let palHop = 0, last = C.now;
      const tick = now => {
        const dt = Math.min(.1, now - last); last = now;
        rain.forEach((r, i) => { r.g.visible = raining > i; r.g.position.set(P.x, -((now * (15 + i * 4)) % HH), P.z); }); wet.g.visible = raining > 0 && !P.held && !cl.dry; wet.g.position.set(P.x, -((now * 13) % HH), P.z);
        rings.forEach((r, i) => { const u = (now - r.t0) / .8; r.g.visible = raining > 0; if (u > 1) { r.t0 = now + (i % 3) * .1; r.g.position.set(P.x + (Math.random() * 2 - 1) * 9, .24, P.z - 7 + Math.random() * 12); } r.g.scale.setScalar(Math.max(.01, Math.min(1, u) * 1.5)); });
        if (raining && now > hum) { hum = now + 1.1; hiss(1.5, 2600, .02 + .01 * raining); }
        if (cl.lead) { const k = 1 - Math.exp(-dt * 2.6); cl.x += (P.x + 2.4 - cl.x) * k; cl.z += (P.z - 6.5 - cl.z) * k; cl.y += (3.9 - cl.y) * k; }
        const g = cl.r.g; g.position.set(cl.x, cl.y + .14 + sin(now * (cl.happy ? 7 : 2)) * (cl.happy ? .35 : .16), cl.z); g.rotation.set(-.3, sin(now * 1.1) * .12, cl.happy ? sin(now * 7) * .1 : cl.mood ? 0 : sin(now * 17) * .025); g.scale.setScalar(cl.s);
        if (P.frozen && C.pal.spot && C.pal.v < .3) C.pal.yaw *= 1 - Math.min(1, dt * 6);                                   // đứng yên thì bạn đi cùng quay mặt ra
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 4 + i)) * .4; });
        if (palHop > 0) { palHop = Math.max(0, palHop - dt * 2); if (C.pal.a) C.pal.a.root.position.y += sin((1 - palHop) * PI) * 1.2; }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); m.tween(700, u => sky(Math.max(k0, u))).catch(() => {});

      // nước bắn tung toé: n giọt bay ra xa k, cao h
      const splash = (x, z, n, k, h, r = .2) => { hiss(.5, 900, .16); note(260, .28, 'sine', .16, 900); for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, f = i % 2 ? 1 : .55, d = m.prop(p => p.ball(0, 0, 0, r * (i % 3 ? 1 : 1.5), i % 2 ? '#7fd0ff' : WATER, { seg: 7 }), x, .3, z, { shadow: false }); d.move(x + cos(a) * k * f, -.6, z + sin(a) * k * f, 650 + (i % 4) * 90, h * (f < 1 ? 1.35 : 1)).then(() => d.remove()).catch(() => {}); } };
      // mặc ủng, đeo kính vào chính hai bé
      const wear = (joint, f, pos, s) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(...pos); g.scale.set(...s); joint.add(g); m.clean(() => { joint.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); return g; };
      const kids = () => [C.hero.a, C.pal.a].filter(a => a && a.rig && a.rig.legL);

      // 1. trời mưa: cần cái gì?
      await m.choose({ key: 'rain-umbrella', label: 'It is raining: umbrella', gap: 8.4, options: [{ ok: true, color: '#8fd3ff', build: p => p.at(0, .2, 0, 0, umbrella, 1.08) }, { ok: false, color: '#ffd97a', build: shadesUp }], ask: T.ask1, explain: T.noShades, after: T.umb });
      lock(); { const q = { x: P.x, z: P.z }; bum({ x: q.x + (q.x < K.x ? 2.2 : -2.2), z: q.z + .5 }); m.shot({ x: q.x, z: q.z, y: 2.5, yaw: 0, dist: 12, pitch: .3 }); } P.yaw = 0;
      const brolly = f => { m.carry({ build: p => { p.at(0, -.75, 0, 0, umbrella); if (f) f(p); } }); }; brolly(); P.held.scale.set(.2, 1.1, .2); await m.nap(500); G.sfx('pop'); note(200, .2, 'sine', .2, 700);
      const h1 = P.held; await Promise.all([m.say(T.pop), m.tween(420, u => { const k = .2 + .8 * u + sin(u * PI) * .25; h1.scale.set(k, 1.1 - .1 * u, k); })]);

      // 2. tìm hai chiếc ủng, trong ủng có ốc sên đang ngủ
      let n = 0; const odd = G.shuffle(Object.keys(THING)).slice(0, 2), show = (f, ry) => p => p.at(0, .05, 0, ry, f, 1.15);
      free(); await m.collect({ key: 'find-boots', label: 'Find the boots', items: [{ ok: true, build: show(boot, 1.1) }, { ok: true, build: show(boot, -1.1) }, ...odd.map(k => ({ ok: false, k, build: show(THING[k].b, 0) }))], spots: [[-7.4, 5.4], [-3.4, 9], [3.6, 5.4], [7.4, 9]].map(a => at(...a)), ask: T.boots, explain: o => THING[o.k].t, found: () => m.say(n++ ? T.two : T.one) });
      lock(); bum(at(-6.6, 6.4)); const wal = stand(-3.6, 6.6); cam(-.6, 5.4, 12.5, K, 1.7, .36); await wal; P.yaw = PI / 2.6;
      const b1 = put(boot, .2, 5.6, { ry: .5, s: 1.15 }), b2 = put(boot, 2.7, 5.6, { ry: .5, s: 1.15 }), q2 = at(2.7, 5.6);
      const shake = t => { b2.g.rotation.z = sin(t * 24) * .13; }; W.ticks.add(shake); m.clean(() => W.ticks.delete(shake)); note(120, .5, 'sawtooth', .05, 180); await m.nap(1100); W.ticks.delete(shake); b2.g.rotation.z = 0;
      const sn = m.prop(snail, q2.x, .5, q2.z - .1, { ry: -.95, s: .8, shadow: false }); G.sfx('pop'); await sn.move(q2.x, 2.05, q2.z - .1, 420, .7); await m.say(T.snail);
      // ốc sên nhảy lên nóc ô ngồi, ủng bay vào chân
      await sn.move(P.x, 4.2, P.z, 750, 1.8); sn.remove(); G.sfx('pop'); brolly(p => p.at(0, 1.62, 0, PI / 2.6, snail, .72)); const fly = [b1, b2].map((b, i) => also(Promise.all([b.move(P.x + (i ? .3 : -.3), 0, P.z, 600, 1.2), m.tween(600, u => b.g.scale.setScalar(1.15 - .85 * u))])));
      await Promise.all(fly); b1.remove(); b2.remove(); G.sfx('star'); for (const a of kids()) { const hip = a.rig.legL.position.y; for (const l of [a.rig.legL, a.rig.legR]) wear(l, boot, [0, -hip - .01, .01], [.31, .235, .27]); }

      // 3. Mây Con buồn, bay ra chợ: con chạy theo
      m.jump(); palHop = 1; { const q = at(1.6, 1.4); also(drift(q.x, 4.4, q.z, 900)); } cam(-.6, 4.2, 14, K, 2.6, .28); note(420, .8, 'sine', .08, 260); await m.say(T.cry); cl.lead = true; free(); if (duck) m.follow('npark');
      // chuẩn bị sân chợ
      await m.go('market', { say: T.follow, icon: '☁️' }); cl.lead = false; if (duck) { m.follow('npark', false); const q = at(-10.6, 2, M); if (Math.hypot(duck.x - q.x, duck.z - q.z) > 22) { duck.x = q.x; duck.z = q.z + 3; } also(m.npcTo('npark', q.x, q.z, 7)); }

      // 4. nhảy vũng nước, mỗi lần nước bắn cao hơn, mây vui hơn
      n = 0; const dry = pick(Object.keys(DRY)), mid = at(0, 1.4, M); also(drift(mid.x, 3.8, mid.z, 900));
      await m.collect({ key: 'jump-puddles', label: 'Jump in the puddles', at: 'market', items: [0, 1, 2].map(() => ({ ok: true, build: puddle(1.35) })).concat({ ok: false, k: dry, build: DRY[dry].b }), spots: [[-7, 5.6], [-3.4, 9.2], [3.6, 5.8], [7.2, 9.2]].map(a => at(...a, M)), ask: T.jump, explain: o => DRY[o.k].t,
        found: async () => { n++; m.jump(); palHop = 1; await m.nap(430); splash(P.x, P.z, 8 + n * 5, 1.8 + n * .9, 1.6 + n * 1.1, .15 + n * .05); mood(Math.min(2, n)); cl.happy = true; if (n > 1) raining = 1; note(700 + n * 90, .12, 'sine', .12, 1000 + n * 120); await m.say([T.s1, T.s2, T.s3][n - 1]); cl.happy = n > 2; } });

      // 5. vũng to nhất: cả đội nhảy, Mây Con cũng nhảy ùm xuống
      lock(); bum(at(3, 12.4, M)); cam(0, 7, 17, M, 2.4, .36); await stand(0, 12.4, M); P.yaw = PI; await m.say(T.laugh); const pool = put(puddle(2.6), 0, 6.4, { shadow: false }, M); pool.g.scale.set(.01, 1, .01); G.sfx('pop'); also(m.tween(700, u => pool.g.scale.set(Math.max(.01, u), 1, Math.max(.01, u))));
      also(m.tween(900, u => { cl.s = 1 - .2 * u; })); { const q = at(0, 5.8, M); also(drift(q.x, 5.6, q.z - 2, 900)); } free(); cam(0, 6, 19, M, 2.4, .5); await m.go(at(-1.4, 7.4, M), { say: T.want, r: 1.6, icon: '💦' });
      lock(); bum(at(2.2, 7.8, M)); cam(0, 6, 17, M, 2.4, .36); P.yaw = 0; m.jump(); palHop = 1; await m.nap(450); splash(P.x, P.z, 10, 2.4, 2); { const q = at(0, 5, M); await drift(q.x, 7.4, q.z, 420); mood(3); await drift(q.x, 1.1, q.z, 330); splash(q.x, q.z + .5, 26, 7.5, 6.5, .34); } G.sfx('win'); m.jump(); palHop = 1; note(90, .5, 'sine', .3, 50);
      // nước bắn cả lên màn hình
      { const lens = G.el('div', ''); lens.style.cssText = 'position:absolute;inset:0;z-index:27;pointer-events:none;overflow:hidden'; C.el.appendChild(lens); m.clean(() => lens.remove());
        [[16, 30, 130], [31, 58, 80], [47, 24, 100], [64, 50, 150], [82, 40, 95], [24, 76, 100], [73, 78, 84]].forEach(([x, y, s], i) => { const d = document.createElement('i'); d.style.cssText = `position:absolute;left:${x}%;top:${y}%;width:${s}px;height:${s * 1.15}px;border-radius:50% 50% 48% 52%/58% 56% 44% 42%;background:radial-gradient(circle at 34% 28%,#fff 0 9%,rgba(190,236,255,.75) 16%,rgba(110,200,255,.5) 62%,rgba(50,140,220,.7));opacity:0`; lens.appendChild(d); d.animate([{ transform: 'scale(.1)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .12 }, { transform: 'scale(1)', opacity: 1, offset: .4 }, { transform: 'translateY(260px) scale(.8,1.25)', opacity: 0 }], { duration: 2100, delay: i * 50, easing: 'ease-in' }); }); setTimeout(() => lens.remove(), 2700); }
      pool.remove(); await m.nap(800);

      // trời tạnh, mặt trời quay lại, cầu vồng
      raining = 0; cl.dry = true; cl.happy = true; cam(0, 4, 24, M, 5.2, .17); bum(at(3, 9.4, M)); { const q = at(6.6, -1, M); also(drift(q.x, 8, q.z, 1300, 1.5)); }
      const s0 = at(-7, -5, M), sun = m.prop(sunny, s0.x, -4, s0.z, { shadow: false }); sun.g.traverse(o => { if (o.isMesh) o.material = glow(); }); const bow = put(rainbow, 0, -15, { shadow: false }, M); bow.g.traverse(o => { if (o.isMesh) o.material = glow(); }); bow.g.position.y = -16;
      also(m.tween(1500, u => sky(1 - u))); also(m.tween(1700, u => { bow.g.position.y = -16 + 17 * u; })); [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => note(f, .3, 'triangle', .14), i * 160)); await Promise.all([sun.move(s0.x, 10.2, s0.z, 1500), stand(0, 9.4, M)]); P.yaw = 0; await m.say(T.sun);
      // ốc sên xuống đất, che ô đi dạo
      { m.carry(null); const q = at(-9.4, 9.6, M), sail = m.prop(p => { snail(p); p.at(0, 1.05, -.35, 0, umbrella, .8); }, P.x, 2.6, P.z, { ry: 1.05, s: 1.05 }); G.sfx('pop'); await Promise.all([sail.move(q.x, 0, q.z, 1000, 2.5), m.say(T.lend)]); dance.push(sail); }

      // 6. trời nắng: cần cái gì? (không bày ô: ô cũng che nắng được, thành hai đáp án đúng)
      await m.choose({ key: 'sun-shades', label: 'It is sunny: sunglasses', at: 'market', gap: 8.4, shot: { y: 3.4, dist: 20, pitch: .33 }, options: [{ ok: true, color: '#ffd97a', build: shadesUp }, { ok: false, color: '#8fd3ff', build: pair }], ask: T.ask2, explain: T.two, after: T.shades });
      lock(); bum(at(1.7, 8.6, M)); cam(0, 4, 23, M, 5, .17); await stand(-1.2, 8.6, M); P.yaw = 0; for (const a of kids()) wear(a.rig.head, shades, [0, .02, .57], [.33, .33, .33]); G.sfx('star');
      const big = m.prop(p => p.at(0, 0, 0, 0, shades, 1.32), s0.x, 18, s0.z + 2, { shadow: false }); big.g.traverse(o => { if (o.isMesh) o.material = glow(); }); await big.move(s0.x, 10.55, s0.z + 2, 700); G.sfx('star'); { const c2 = m.prop(p => p.at(0, 0, 0, 0, shades, .62), 0, -9, 0, { shadow: false }); const f = () => { const g = cl.r.g; c2.g.position.set(g.position.x, g.position.y + .62, g.position.z + 1.62); c2.g.rotation.copy(g.rotation); c2.g.scale.setScalar(cl.s); }; W.ticks.add(f); m.clean(() => W.ticks.delete(f)); }
      G.burst(innerWidth / 2, innerHeight * .4); P.anim = 'cheer'; C.pal.anim = 'cheer'; await m.say(T.cool); P.anim = 'idle'; C.pal.anim = null;
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t), ...Object.values(DRY).map(x => x.t)] });

  // mặt trời, cầu vồng tự sáng, không bị sương hay bóng tối làm xỉn
  let gm = null; const glow = () => gm || (gm = new window.THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
})();


// Nhiệm vụ Bean: Người thắp sao. Gọi Mặt Trăng dậy, thắp lại ba ngôi sao, lấy gối cho các bạn thú ngủ… mà ai ngáy to tới nỗi trời cứ sáng loé lên thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- đồ phát sáng: không tối đi theo trời, bóng khối tô sẵn vào màu đỉnh
  let lit = null;
  const glow = root => {
    const TH = window.THREE; lit = lit || new TH.MeshBasicMaterial({ vertexColors: true, fog: false });
    root.traverse(o => { const g = o.isMesh && o.geometry, c = g && g.attributes.color, n = g && g.attributes.normal; if (!c || !n || g._lit) return; g._lit = 1; o.material = lit; for (let i = 0; i < c.count; i++) { const k = .74 + .26 * Math.max(0, n.getX(i) * -.25 + n.getY(i) * .55 + n.getZ(i) * .8); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } c.needsUpdate = true; });
  };
  const geo = {}, solid = (k, f, d, b) => geo[k] || (geo[k] = (() => { const TH = window.THREE, g = new TH.ExtrudeGeometry(f(TH), { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, -d / 2); g.computeVertexNormals(); return g; })());
  const starGeo = () => solid('star', TH => { const s = new TH.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .52 : 1; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } s.closePath(); return s; }, .22, .12);
  const moonGeo = () => solid('moon', TH => { const s = new TH.Shape(); s.absarc(0, 0, 1, .82, 2 * PI - .82, false); s.absarc(.62, 0, Math.hypot(cos(.82) - .62, sin(.82)), -PI / 2 + .08, PI / 2 - .08, true); s.closePath(); return s; }, .3, .1);

  // ---------- mặt mũi
  const eye = (p, x, y, z, r) => { p.ball(x, y, z, r, INK, { seg: 9 }); p.ball(x + r * .3, y + r * .35, z + r * .75, r * .38, '#ffffff', { seg: 5 }); };
  const arc = (p, x, y, z, r, k, up) => { for (let i = 0; i < 7; i++) { const a = PI * i / 6; p.ball(x + cos(a) * r, y + (up ? 1 : -1) * sin(a) * r * .75, z, k, INK, { seg: 5 }); } };
  const cheek = (p, x, y, z, r) => p.ball(x, y, z, r, '#ff8fa6', { seg: 7, sz: .45 });
  const star = (p, face) => { p.raw(starGeo(), 0, 0, 0, 1, 1, 1, '#ffdf3a'); if (!face) return; for (const s of [-1, 1]) { eye(p, s * .22, .1, .26, .1); cheek(p, s * .4, -.1, .22, .1); } arc(p, 0, -.08, .27, .12, .03); };
  const moon = p => {
    p.raw(moonGeo(), 0, 0, 0, 1, 1, 1, '#fff3b8'); eye(p, -.55, .18, .3, .1); cheek(p, -.62, -.12, .27, .13); arc(p, -.42, -.2, .28, .12, .032);
    p.cone(-.12, .8, 0, .46, .95, '#6f7bf2', { seg: 12, rz: -.5 }); p.ring(-.12, .84, 0, .42, .12, '#ffffff', { rx: PI / 2, ry: .3, seg: 14 }); p.ball(.42, 1.6, 0, .19, '#ffffff', { seg: 8 });
  };
  // Mặt Trời: st.sleep nhắm mắt ngáy, st.tuck đắp chăn, st.cap đội mũ ngủ, st.ray độ dài tia nắng
  const BL = '#3f63d8';
  const sun = (p, st) => {
    p.ball(0, 0, 0, 2, '#ffcf2b', { seg: 24 }); for (const s of [-1, 1]) cheek(p, s * 1.15, -.35, 1.55, .32);
    p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) { const a = i * PI / 6, r = 2.05; q.cone(sin(a) * r, cos(a) * r, 0, .5, i % 2 ? .85 : 1.25, i % 2 ? '#ffb01f' : '#ff8d1a', { seg: 7, rz: -a }); } }, (g, t) => { g.rotation.z = st.sleep ? 0 : t * .35; const k = st.ray + (st.sleep ? 0 : sin(t * 3) * .05); g.scale.setScalar(Math.max(.4, k)); });
    p.part(0, 0, 0, q => { for (const s of [-1, 1]) { q.soft(s * .68, .05, 1.88, 1.12, .8, .28, '#26224a', { b: .13 }); q.box(s * .84, .45, 2.03, .3, .16, .03, '#8fd0ff', { rz: -.4 }); } q.box(0, .5, 1.98, .5, .16, .16, '#26224a'); arc(q, 0, -.55, 1.93, .42, .08); }, g => { g.visible = !st.sleep; });
    p.part(0, 0, 0, q => { for (const s of [-1, 1]) { arc(q, s * .68, .3, 1.94, .3, .075); } q.ball(0, -.62, 1.87, .28, '#8a2f3c', { seg: 10, sz: .5 }); }, g => { g.visible = !!st.sleep; });
    p.part(.35, -.5, 2.15, q => { q.ball(.55, .1, .2, .6, '#c9f1ff', { seg: 12 }); q.ball(.4, .32, .68, .13, '#ffffff', { seg: 6 }); }, g => { g.visible = !!st.sleep; g.scale.setScalar(.35 + .9 * (st.puff || 0)); });
    p.part(0, 0, 0, q => { q.raw(new q.T.SphereGeometry(2.14, 24, 9, 0, 2 * PI, PI * .57, PI * .43), 0, 0, 0, 1, 1, 1, BL); q.ring(0, -.46, 0, 2.1, .2, '#ffffff', { rx: PI / 2, seg: 26 }); for (const [a, b] of [[-.8, .85], [0, .98], [.8, .85], [-.4, 1.12], [.42, 1.12]]) q.ball(sin(a) * cos(b - .4) * 2.1, -sin(b - .4) * 2.1, cos(a) * cos(b - .4) * 2.1, .17, '#ffe45c', { seg: 6 }); }, g => { g.visible = !!st.tuck; });
    p.part(0, 1.55, 0, q => { q.cone(0, 0, 0, 1.35, 2, BL, { seg: 16, rz: -.45 }); q.ring(0, .1, 0, 1.28, .24, '#ffffff', { rx: PI / 2, seg: 20 }); q.ball(.9, 1.85, 0, .38, '#ffffff', { seg: 9 }); }, g => { g.visible = !!st.cap; });
  };

  // ---------- bạn thú trong túi ngủ, chỉ thò đầu ra; mặt quay về nam
  const PALS = { bear: ['#ff6b5e', '#b57a4a'], duck: ['#3fa0f5', '#ffd93d'], dog: ['#52b95a', '#f0c48c'] };
  const camper = (p, k, st) => {
    const [bag, fur] = PALS[k]; p.ball(0, .42, 0, .74, bag, { seg: 14, sy: .6 }); p.cyl(0, .35, 0, .74, 1.3, bag, { r2: .84, seg: 16 }); for (const y of [.55, 1.05]) p.cyl(0, y, 0, .79 + (y - .5) * .08, .22, '#fff6e0', { seg: 16 }); p.ring(0, 1.65, 0, .74, .17, '#fff6e0', { rx: PI / 2, seg: 18 });
    for (const s of [-1, 1]) p.ball(s * .42, 1.72, .66, .22, fur, { seg: 8 }); p.ball(0, 2.38, 0, .86, fur, { seg: 16, sy: .94 });
    if (k === 'bear') { for (const s of [-1, 1]) { p.ball(s * .68, 3, 0, .3, fur, { seg: 9, sz: .6 }); p.ball(s * .68, 3, .12, .17, '#f3cfa0', { seg: 7, sz: .6 }); } p.ball(0, 2.16, .7, .34, '#f8e2c0', { seg: 10, sy: .8, sz: .7 }); p.ball(0, 2.3, .95, .12, INK, { seg: 7 }); }
    if (k === 'duck') { p.ball(0, 2.18, .9, .34, '#ff9328', { seg: 10, sy: .36, sz: 1.1 }); p.ball(0, 2.06, .84, .26, '#e8761a', { seg: 9, sy: .3 }); for (let i = -1; i < 2; i++) p.ball(i * .16, 3.22, 0, .13, fur, { seg: 6, sy: 2, rz: -i * .5 }); }
    if (k === 'dog') { for (const s of [-1, 1]) p.ball(s * .86, 2.35, 0, .27, '#8a5230', { seg: 9, sy: 1.9, rz: s * .15 }); p.ball(.34, 2.55, .56, .33, '#8a5230', { seg: 9, sz: .6 }); p.ball(0, 2.13, .72, .32, '#fff6e8', { seg: 10, sy: .8, sz: .7 }); p.ball(0, 2.28, .96, .13, INK, { seg: 7 }); p.ball(0, 1.94, .88, .13, '#ff7f9a', { seg: 6 }); }
    for (const s of [-1, 1]) cheek(p, s * .56, 2.14, .62, .15);
    p.part(0, 0, 0, q => { for (const s of [-1, 1]) eye(q, s * .32, 2.52, .77, .13); }, g => { g.visible = !st.zz; }); p.part(0, 0, 0, q => { for (const s of [-1, 1]) arc(q, s * .34, 2.56, .82, .15, .045); }, g => { g.visible = !!st.zz; });
  };
  const PILC = ['#ff9ecb', '#ffd84d', '#8fe08a'];
  const pillow = (p, c = '#ffffff') => { p.soft(0, 0, 0, 1.8, .62, 1.25, c, { b: .3 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.ball(a * .86, .3, b * .58, .15, '#ffffff', { seg: 6 }); for (const x of [-.45, 0, .45]) p.box(x, .6, 0, .16, .05, .95, '#ffffff'); };
  const stand = c => p => p.part(0, .75, 0, q => q.at(0, -.3, 0, 0, r => pillow(r, c)), (g, t) => { g.rotation.x = .85; g.rotation.y = sin(t * 1.6) * .3; g.position.y = .75 + Math.abs(sin(t * 2.3)) * .2; });
  const PIL = '<svg viewBox="0 0 100 70" style="width:44px;height:31px"><path d="M8 10q42 10 84 0-8 25 0 50-42-10-84 0 8-25 0-50Z" fill="#ff9ecb" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/><path d="M34 20v30M50 21v28M66 20v30" stroke="#fff" stroke-width="7"/></svg>';
  const blanket = p => { for (let i = 0; i < 3; i++) p.soft(0, i * .3, 0, 2 - i * .08, .34, 1.4, i % 2 ? '#ffffff' : BL, { b: .15 }); p.at(0, .98, 0, 0, q => { q.raw(starGeo(), 0, 0, 0, .45, .45, .3, '#ffe45c', { rx: -PI / 2 }); }); };
  const owl = (p, st) => {
    p.cyl(0, 0, 0, .75, 1.1, '#8a5a34', { seg: 12, r2: .65 }); p.cyl(0, 1.06, 0, .68, .08, '#f0cf98', { seg: 12 });
    p.part(0, 1.1, 0, q => {
      const V = '#9a78e0', D = '#7653ad'; q.ball(0, .85, 0, .8, V, { seg: 14, sy: 1.1 }); q.ball(0, .7, .3, .56, '#efe4ff', { seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .8, .85, 0, .3, D, { seg: 8, sy: 1.9, rz: s * .2 }); q.cone(s * .5, 2.05, .05, .2, .55, D, { seg: 6, rz: -s * .3 }); q.ball(s * .28, .06, .35, .16, '#ff9f43', { seg: 6 }); }
      q.ball(0, 1.75, 0, .72, V, { seg: 14, sy: .9 }); q.cone(0, 1.62, .66, .13, .35, '#ff9f43', { seg: 5, rx: 1.9 }); for (const s of [-1, 1]) q.ball(s * .31, 1.82, .46, .34, '#fffaf0', { seg: 11, sz: .6 });
    }, (g, t) => { g.rotation.z = st.zz ? sin(t * 1.5) * .06 + .35 : sin(t * 2) * .08; });
    p.part(0, 1.1, 0, q => { for (const s of [-1, 1]) { q.ball(s * .31, 1.82, .66, .19, INK, { seg: 9 }); q.ball(s * .31 + .06, 1.9, .82, .07, '#ffffff', { seg: 5 }); } }, (g, t) => { g.visible = !st.zz; g.rotation.z = sin(t * 2) * .08; });
    p.part(0, 1.1, 0, q => { for (const s of [-1, 1]) { q.ball(s * .31, 1.84, .48, .36, '#7653ad', { seg: 10, sz: .62 }); arc(q, s * .31, 1.8, .74, .2, .045); } }, (g, t) => { g.visible = !!st.zz; g.rotation.z = sin(t * 1.5) * .06 + .35; });
  };
  const rooster = p => {
    const W = '#fff6ea', R = '#e8413a'; for (const s of [-1, 1]) { p.cyl(s * .24, 0, 0, .07, .6, '#ff9f43', { seg: 6 }); p.ball(s * .24, .06, .15, .17, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); p.ball(s * .66, 1.1, -.05, .4, '#f0a24a', { seg: 9, sy: .75, sz: 1.2 }); } p.ball(0, 1.1, 0, .74, W, { seg: 14, sz: 1.1 });
    ['#2f8f6a', '#3f63d8', '#e8413a'].forEach((c, i) => p.ball((i - 1) * .34, 1.95, -.85, .26, c, { seg: 8, sy: 2.6, rx: -.45 }));
    p.ball(0, 1.75, .3, .4, W, { seg: 10, sy: 1.5 }); p.ball(0, 2.35, .4, .46, W, { seg: 12 }); for (let i = -1; i < 2; i++) p.ball(0, 2.88 - Math.abs(i) * .08, .4 - i * .25, .2, R, { seg: 7 }); p.cone(0, 2.35, .78, .16, .5, '#ff9f43', { seg: 6, rx: PI / 2 }); p.ball(0, 2.02, .8, .15, R, { seg: 6, sy: 1.5 }); for (const s of [-1, 1]) eye(p, s * .24, 2.45, .76, .1);
  };
  // đáp án khác mặt trăng: khác hẳn hình và màu
  const OTHER = {
    cake: { t: EN('A cake.'), b: p => { p.cyl(0, 0, 0, 1.15, .85, '#ff8fb8', { seg: 18 }); p.cyl(0, .8, 0, 1.2, .22, '#ffffff', { seg: 18 }); for (let i = 0; i < 8; i++) p.ball(cos(i * .785) * 1.12, .75, sin(i * .785) * 1.12, .2, '#ffffff', { seg: 6 }); for (let i = 0; i < 3; i++) { const x = (i - 1) * .5; p.cyl(x, 1, 0, .1, .6, ['#5fc9f3', '#7ed957', '#b48cff'][i], { seg: 7 }); p.ball(x, 1.75, 0, .14, '#ff8d1a', { seg: 6, sy: 1.5 }); } } },
    umbrella: { t: EN('An umbrella.'), b: p => { p.cyl(0, .1, 0, .08, 2, '#8a5a34', { seg: 7 }); p.ring(.22, .15, 0, .22, .08, '#8a5a34', { seg: 10 }); const K = ['#e8413a', '#ffffff']; for (let i = 0; i < 8; i++) p.raw(new p.T.SphereGeometry(1.4, 4, 6, i * PI / 4, PI / 4, 0, PI / 2), 0, 1.25, 0, 1, .75, 1, K[i % 2]); p.cyl(0, 2.25, 0, .07, .3, '#8a5a34', { seg: 6 }); } },
    car: { t: EN('A car.'), b: p => { p.soft(0, .3, 0, 2.6, .75, 1.3, '#2fa866', { b: .22 }); p.soft(-.1, .95, 0, 1.4, .7, 1.1, '#bfeaff', { b: .2 }); p.box(-.1, 1.55, 0, 1.2, .12, 1, '#2fa866'); for (const x of [-.8, .8]) for (const s of [-1, 1]) { p.cyl(x, .35, s * .7 - .12, .38, .24, INK, { seg: 12, rx: PI / 2 }); p.cyl(x, .35, s * .7 + .1 * s, .18, .06, '#ffffff', { seg: 8, rx: PI / 2 }); } } },
  };

  const T = {
    sun: 'Ơ kìa! Mặt Trời còn chơi, chưa chịu đi ngủ!', find: EN('Find the moon!'), bye: EN('Good night, Sun!'), dark: 'Tối rồi! Mà các ngôi sao rơi hết xuống cỏ.', stars: EN('Find the stars!'),
    sleepy: 'Các bạn thú buồn ngủ quá, mà chưa có gối.', three: EN('Get three pillows!'), night: EN('Good night, animals!'), flash: 'Ối! Đang đêm, sao trời lại sáng loé lên?', go: 'Con mang chăn tới chỗ sáng xem nhé.',
    snore: 'Ha ha! Mặt Trời ngáy khò khò, sáng cả nông trại!', back: 'Suỵt! Mình rón rén về khu cắm trại nhé.', morning: EN('Good morning, Sun!'), owl: 'Cú mèo thức cả đêm, giờ mới đi ngủ!',
  };
  const COUNT = ['One star!', 'Two stars!', 'Three stars!'].map(EN), PN = ['One pillow.', 'Two pillows.', 'Three pillows.', 'Four pillows.', 'Five pillows.', 'Six pillows.'].map(EN);

  C.mission({ id: 'bngu', kid: 'bean', area: 'kh', skill: 'kh.traidat', title: 'Người thắp sao', icon: '🌙', giver: 'ncamp', levels: 1, total: 3,
    story: h => [`${h} ơi, tới giờ đi ngủ rồi!`, 'Con làm người thắp sao, gọi đêm về nhé?'], end: 'Tặng con vương miện sao. Cám ơn người thắp sao!',
    steps: async m => {
      const TH = window.THREE, P = C.player, K = C.blocks.camp, F = C.blocks.farm, at = (x, z, b = K) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, y, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, y, q.z, o); }, shine = (...a) => { const r = put(...a); glow(r.g); return r; };
      const walk = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, view = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), heaven = () => view(0, 2, 6.6, 19, .06);
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, bell = i => note([660, 784, 988][i] || 660, .6, 'triangle', .22), crow = () => { [[520, .14, 620], [620, .14, 700], [780, .5, 520]].forEach(([f, d, t], i) => setTimeout(() => note(f, d, 'square', .06, t), i * 170)); };

      // ---- bầu trời: u = 0 ngày, 1 đêm, ở giữa là hoàng hôn; xong việc thì trả trời về cho phố
      // phố có ngày đêm riêng: đang chiều tối thì chuyển sang buổi sáng (chuyện mở đầu lúc Mặt Trời còn chơi); bỏ dở thì trả đúng giờ cũ, làm xong thì phố cũng sáng luôn
      const gio = C.time ? C.time() : 10, lech = !!C.setTime && (gio < 7.6 || gio > 15); let xong = false; if (lech) { C.setTime(9); m.clean(() => { if (!xong) C.setTime(gio); }); }
      const was = C.DAY, col = s => new TH.Color(s);
      const D = [col(was.bg), col('#ff9e78'), col('#232f78')], S = [col(was.sun), col('#ffc08a'), col('#c3ccff')], H = [col(was.hemi), col('#ffd9c4'), col('#8c9cff')], bg = col(was.bg), sc = col(was.sun), hc = col(was.hemi), mix = (o, a, u) => (u < .5 ? o.lerpColors(a[0], a[1], u * 2) : o.lerpColors(a[1], a[2], u * 2 - 1));
      const clouds = []; C.scene.children.forEach(g => g.children.forEach(o => { const k = o.material; if (k && k.isMeshBasicMaterial && k.fog === false && !k.vertexColors && !k.map) clouds.push([k, col('#ffffff')]); }));
      const dim = col('#4a58a8'), N = { u: 0, drawn: 0, snore: 0, amp: 0 }, paint = u => { mix(bg, D, u); mix(sc, S, u); mix(hc, H, u); C.sky({ bg, fog: bg, sun: sc, sunI: was.sunI + (.95 - was.sunI) * u, hemi: hc, hemiI: was.hemiI + (1.9 - was.hemiI) * u }); clouds.forEach(([k, c]) => k.color.lerpColors(c, dim, u)); };
      m.clean(() => { C.sky(was); clouds.forEach(([k, c]) => k.color.copy(c)); }); const sky = (to, ms) => { const a = N.u; return m.tween(ms, v => { N.u = a + (to - a) * v; }); };

      // ---- mỗi khung hình: tiếng ngáy làm trời sáng lên, bạn thú bật dậy rồi nằm xuống
      const st = { ray: 1 }, camp = [], twinkle = [], night = []; let last = C.now, t0 = 0;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t; const ph = ((t - t0) % 3) / 3, puff = N.snore ? Math.pow(Math.max(0, sin(ph * PI)), 2) : 0; st.puff = puff; if (st.sleep) st.ray = st.tuck ? .4 : .55 + .55 * puff;
        const u = N.u - puff * N.amp; if (Math.abs(u - N.drawn) > .002) { N.drawn = u; paint(u); }
        if (N.snore && ph < N.ph) { note(95, 1.3, 'sawtooth', .1, 60); if (N.crow) setTimeout(() => { if (N.snore) crow(); }, 900); } N.ph = ph;
        camp.forEach((r, i) => { const up = r.bed && !(N.gag && puff > .45) ? 1 : 0; r.lie += (up - r.lie) * (1 - Math.exp(-dt * 9)); r.st.zz = r.bed ? r.lie > .55 : r.nod && sin(t * 1.3 + i) > -.2; r.g.rotation.z = r.lie * 1.42 + (r.bed ? 0 : sin(t * 1.4 + i * 2) * .09); if (!r.go) r.g.position.y = .14 + r.lie * .82 + (r.fun ? Math.abs(sin(t * 4 + i)) * .8 : 0); });
        twinkle.forEach((r, i) => { r.g.rotation.z = sin(t * 1.2 + i * 2) * .14; r.g.scale.setScalar(r.big * (1 + sin(t * 2.6 + i * 1.7) * .07)); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const travel = async (r, x, y, z, ms, arc, size, b) => { const q = at(x, z, b), s0 = r.g.scale.x; await Promise.all([r.move(q.x, y, q.z, ms, arc), m.tween(ms, u => r.g.scale.setScalar(s0 + (size - s0) * u))]); r.big = size; };

      // mở: Mặt Trời đeo kính râm còn nhún nhảy trên trời
      lock(); bum(at(3, 4.6)); heaven(); const sol = shine(p => sun(p, st), 7, 10.4, -6, { shadow: false, s: 1.05 }), day = t => { if (!st.sleep) { sol.g.rotation.z = sin(t * 5) * .16; } }; C.W.ticks.add(day); m.clean(() => C.W.ticks.delete(day)); await walk(0, 4.6); P.yaw = PI; await m.say(T.sun);

      // 1. gọi Mặt Trăng: trời chuyển sang đêm
      const w = pick(Object.keys(OTHER)); let luna = null;
      const nhac = g => { const e = g.matrixWorld.elements, d = Math.hypot(P.x - e[12], P.z - e[14]), t = Math.min(1, Math.max(0, (2.7 - d) / 1.2)); return (g._cao = (g._cao || 0) + (t - (g._cao || 0)) * .3); };   // 0..1: bé bước vào thì hình bay lên khỏi đầu bé, không che, không xuyên
      const lunaOn = p => p.part(0, 1.65, 0, q => q.at(0, 0, 0, 0, moon, 1.35), (g, t) => { glow(g); g.position.y = 1.65 + nhac(g) * 2.5 + sin(t * 2) * .15; g.rotation.z = sin(t * 1.5) * .1; }), otherOn = p => p.part(0, .25, 0, q => OTHER[w].b(q), (g, t) => { g.position.y = .25 + nhac(g) * 2.5; g.rotation.y = .35 + sin(t * 1.5) * .3; });
      const from = {}; await m.choose({ key: 'find-moon', label: 'Find the moon', gap: 7.6, options: [{ ok: true, color: '#8fa0ff', build: lunaOn }, { ok: false, color: '#ffd97a', build: otherOn }], ask: T.find, explain: () => OTHER[w].t, after: async () => { from.x = P.x - K.x; from.z = P.z - K.z; } });
      lock(); bum(at(3, 4.6)); luna = shine(moon, from.x, 4.15, from.z, { shadow: false, s: 1.35 }); heaven();
      const rise = travel(luna, -9, 11, -6, 2200, 3, 2), sink = Promise.all([sky(1, 2600), travel(sol, -27, 1, -15, 2600, 0, 1.15)]); rise.catch(() => {}); sink.catch(() => {}); await m.say(T.bye); await rise; await sink; twinkle.push(luna); sol.g.visible = false; C.W.ticks.delete(day); sol.g.rotation.z = 0;
      // đèn lều, lửa trại và đom đóm sáng lên trong đêm
      night.push(shine(p => { for (let i = 0; i < 9; i++) { const u = i / 8; p.ball(3 + 5 * u, 6.45 - sin(u * PI) * 1.3, -9.6 + 4.3 * u + .1, .27, ['#ffe45c', '#ff9a8a', '#8fe8ff', '#cdb0ff', '#a6f07c'][i % 5], { seg: 7 }); } for (const [x, z] of [[-12.8, 10.8], [13.6, 9]]) p.cyl(x, 1.62, z, .27, .46, '#ffe98a', { seg: 8 }); p.cyl(8, 3.8, -7.4, .4, .6, '#fff2a0', { seg: 9 }); for (let i = 0; i < 5; i++) p.cone(.4 + cos(i * 1.257) * .4, .4, -3.9 + sin(i * 1.257) * .4, .4, 1.2 + (i % 2) * .4, '#ff7a2b', { seg: 7, top: '#ffb02e' }); p.cone(.4, .4, -3.9, .6, 2.3, '#ff8a2b', { seg: 8, top: '#ffe45c' }); for (const [r, c, y] of [[3.1, '#7d6a4a', .03], [2.2, '#b08a4c', .035]]) p.disc(.4, -3.9, r, c, y + .02); }, 0, 0, 0, { shadow: false }));
      for (let k = 0; k < 2; k++) night.push(shine(p => p.part(0, 0, 0, q => { for (let i = 0; i < 6; i++) q.ball(sin(i * 2.4) * (4 + i * 1.3), 2 + (i % 3) * .8, cos(i * 2.4) * (2 + i * .7) + 5, .11, '#e9ff7a', { seg: 5 }); }, (g, t) => { g.rotation.y = sin(t * .3 + k * 3) * .5; g.position.y = sin(t * 1.1 + k * 2) * .5; }), 0, 0, 0, { shadow: false }));
      const sleepy = {}; put(p => owl(p, sleepy), -12, 0, .2, { s: 1.2, ry: .35 }); await m.say(T.dark);

      // 2. nhặt ba ngôi sao rơi, sao bay lên trời, mỗi lần trời thêm nhiều sao
      const low = { ...at(0, 8), y: 1.6, yaw: 0, dist: 23, pitch: .66 }, w2 = pick(Object.keys(OTHER).filter(k => k !== w)), HOME = [[-3, 9.8, 1.4], [3, 9.7, 1.3], [9.4, 10.6, 1.4]]; let n = 0;
      const field = i => { const r = shine(p => { for (let j = 0; j < 30; j++) { const k = j * 3 + i, x = ((k * 61) % 90) / 90 * 250 - 125, y = 18 + ((k * 37) % 27), s = .3 + (k % 4) * .1; p.raw(geo.dot || (geo.dot = new TH.OctahedronGeometry(1, 0)), x, y, 0, s, s * 1.5, s, k % 3 ? '#ffffff' : '#ffeb9a'); } }, 0, 0, -72, { shadow: false }); night.push(r); r.g.scale.y = .001; return m.tween(900, u => { r.g.scale.y = Math.max(.001, u); }); };
      const fallen = p => p.part(0, 1.15, 0, q => q.at(0, 0, 0, 0, r => star(r, true), 1.15), (g, t) => { glow(g); g.position.y = 1.15 + Math.abs(sin(t * 2.6)) * .25; g.rotation.z = sin(t * 2) * .18; });
      await m.collect({ key: 'find-stars', label: 'Find the stars', shot: low, items: [0, 1, 2].map(() => ({ ok: true, build: fallen })).concat({ ok: false, build: p => p.part(0, 0, 0, q => OTHER[w2].b(q), g => { g.position.y = nhac(g) * 2.5; }) }), ask: T.stars, explain: () => OTHER[w2].t,
        found: async () => { const i = n++, s = shine(p => star(p, true), P.x - K.x, 2, P.z - K.z, { shadow: false, s: 1.15 }); heaven(); const [x, y, k] = HOME[i], f = field(i); f.catch(() => {}); await travel(s, x, y, -6, 1300, 2, k); twinkle.push(s); bell(i); await m.say(COUNT[i]); await f; if (n < 3) m.shot(low); } });

      // 3. các bạn thú nhảy lò cò trong túi ngủ tới, con lấy ba cái gối
      const BED = [['bear', -2.2], ['duck', 2.7], ['dog', 7.6]];
      BED.forEach(([k, x], i) => { const s = {}, r = put(p => camper(p, k, s), x + 13, 0, -.2, { sr: 1.1 }); Object.assign(r, { st: s, lie: 0, nod: true, go: true }); camp.push(r); (async () => { const q = at(x, -.2); for (let j = 1, x0 = r.x; j <= 5; j++) { await r.move(x0 + (q.x - x0) * j / 5, 0, q.z, 330, 1.1); if (!i) G.sfx('pop'); } r.go = false; })().catch(() => {}); });
      free(); await m.go(at(0, 5.5), { say: T.sleepy, icon: '💤', r: 2.4 });
      await m.count({ key: 'pillows-3', label: 'Get three pillows', n: 3, item: { icon: PIL, build: stand(PILC[0]) }, ask: T.three, explain: g => PN[g - 1], after: null });
      lock(); bum(at(-7.4, 3.6)); view(1.4, .6, 1.8, 15, .34); await walk(9.4, 3.2); P.yaw = -PI * .7;
      await Promise.all(BED.map(async ([, x], i) => { await m.nap(i * 350); const c = m.prop(p => pillow(p, PILC[i]), P.x, 2.4, P.z, { s: 1.05 }), q = at(x - 2.45, -.2); await c.move(q.x, 0, q.z, 700, 2.4); camp[i].bed = true; note([392, 330, 262][i], .5, 'triangle', .2); await m.nap(500); }));
      camp.forEach(r => m.label('<div style="font-size:58px">💤</div>', () => (r.bed && r.lie > .8 ? { x: r.g.position.x - 1.2, y: 2.6, z: r.g.position.z } : null))); await m.say(T.night);

      // trời loé sáng theo tiếng ngáy: cả ba bật dậy, rồi lại nằm phịch xuống
      Object.assign(st, { sleep: true }); { const q = at(0, 4, F); sol.x = q.x; sol.z = q.z; sol.y0 = 2.6; sol.g.position.set(q.x, 2.6, q.z); sol.g.scale.setScalar(1.15); sol.g.visible = true; }
      const cock = put(rooster, -4.6, 0, 3.6, { ry: .4, s: 1.05 }, F); t0 = C.now; N.ph = 1; N.snore = 1; N.amp = .85; N.gag = true; await m.nap(1500); await m.say(T.flash); await m.nap(2200);

      // 4. mang chăn sang nông trại, đắp cho Mặt Trời
      N.gag = false; N.amp = .3; m.carry({ build: p => p.at(0, -.2, 0, 0, blanket, .85) }); free(); await m.go(at(4.4, 8, F), { say: T.go, icon: '✨', r: 2.6 });
      lock(); bum(at(7, 6.4, F)); view(.4, 4.4, 2.7, 15, .27, F); await walk(4.8, 6.4, F); P.yaw = -PI * .6; N.crow = true; N.amp = .75; t0 = C.now; N.ph = 1; const peck = t => { cock.g.position.y = .14 + Math.pow(st.puff || 0, 2) * 1; cock.g.rotation.x = -(st.puff || 0) * .35; }; C.W.ticks.add(peck); m.clean(() => C.W.ticks.delete(peck)); await m.say(T.snore); await m.nap(1300);
      m.carry(null); const bl = m.prop(blanket, P.x, 2.4, P.z, { shadow: false }), o = at(0, 5, F); await bl.move(o.x, 5.4, o.z, 800, 1.6); N.snore = N.amp = 0; N.crow = false; bl.remove(); st.tuck = st.cap = true; G.sfx('star'); await m.tween(500, u => sol.g.scale.setScalar(1.15 * (1 + sin(u * PI) * .12))); await m.say(T.bye);

      // kết: về khu cắm trại, bình minh lên
      free(); await m.go(at(0, 6), { say: T.back, icon: '🏕️', r: 2.6 }); lock(); C.W.ticks.delete(peck); bum(at(-4, 5)); heaven(); await walk(0, 4.4); P.yaw = PI;
      { const q = at(-27, -15); sol.x = q.x; sol.z = q.z; sol.y0 = 1; sol.g.position.set(q.x, 1, q.z); } st.sleep = st.tuck = false; st.ray = 1; crow();
      const fade = twinkle.slice(1).map(r => [r, r.big]), up = Promise.all([sky(0, 2600), travel(sol, 7, 10.4, -6, 2600, 2, 1.05), m.tween(1100, u => { fade.forEach(([r, b]) => { r.big = Math.max(.001, b * (1 - u)); }); }).then(() => night.forEach(r => { r.g.visible = false; })), travel(luna, 26, 1, -15, 2600, 3, 1.6)]); up.catch(() => {}); twinkle.shift(); await m.say(T.morning); await up; twinkle.forEach(r => { r.g.visible = false; });
      camp.forEach(r => { r.bed = r.nod = false; r.fun = true; }); G.sfx('star'); view(-2, 1.4, 2.4, 19, .3); await m.nap(500); sleepy.zz = true; note(330, .9, 'sine', .2, 180); await m.say(T.owl);
      bum(at(4, 5)); P.yaw = 0; view(0, 2.6, 2, 13, .28); const crown = m.prop(p => { p.cyl(0, -.4, 0, .6, .3, '#ffc928', { seg: 18, r2: .66 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.raw(starGeo(), sin(a) * .64, .12, cos(a) * .64, .32, .32, .3, '#ffe95c', { ry: a }); } }, P.x, 7, P.z, { shadow: false }); glow(crown.g);
      await crown.move(P.x, 2.5, P.z, 900); crown.g.removeFromParent(); C.hold(crown.g); xong = true; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(500);
    },
    lines: () => [...Object.values(T), ...COUNT, ...PN, ...Object.values(OTHER).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Nhạc trưởng nhí. Nhạc cụ trốn hết: nghe tiếng tìm cái trống (có bạn ếch ngủ quên bên trong), lái xe ra bưu điện nhặt chuông, nghe hai hộp quà rung, rồi cả ban nhạc cùng nhảy
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, GOLD = '#ffcb2e', RED = '#f0384f', CREAM = '#fff6e2', VIO = '#8a6be0', pick = a => a[Math.floor(Math.random() * a.length)];
  const RAIN = ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0', '#ff7fb0'];

  // ---------- nhạc cụ, vẽ quanh gốc, cao khoảng 2
  const drum = (p, c = RED) => {
    p.cyl(0, .12, 0, 1.05, 1.15, c, { seg: 20 }); for (const y of [0, 1.17]) p.cyl(0, y, 0, 1.15, .2, GOLD, { seg: 20 }); p.cyl(0, 1.35, 0, 1.02, .05, CREAM, { seg: 20, flat: 1 });
    for (let i = 0; i < 12; i++) { const a = (i + .5) * PI / 6; p.at(sin(a) * 1.07, .2, cos(a) * 1.07, a, q => q.box(0, 0, 0, .09, 1, .05, CREAM, { rz: i % 2 ? .45 : -.45, flat: 1 })); }
    for (const s of [-1, 1]) { p.cyl(s * .15, 1.47, .1, .06, 1.15, '#c98a4b', { seg: 6, rz: -s * 1.15, rx: .2 }); p.ball(s * 1.22, 1.96, .22, .17, '#ffffff', { seg: 8 }); }
  };
  const bell = p => {
    p.ball(0, .28, 0, .25, '#b9762a', { seg: 9 }); p.cyl(0, .34, 0, 1, .22, '#f2ae1c', { seg: 18, r2: .86 }); p.cyl(0, .55, 0, .82, .75, GOLD, { seg: 18, r2: .55 }); p.ball(0, 1.28, 0, .56, GOLD, { seg: 14, sy: .75 });
    p.ring(0, 1.86, 0, .2, .07, '#f2ae1c', { seg: 12 }); for (const s of [-1, 1]) p.cone(s * .34, 1.62, .42, .27, .5, RED, { seg: 8, rz: s * PI / 2 }); p.ball(0, 1.62, .5, .17, '#ff7f93', { seg: 8 });
  };
  const THING = { drum, bell };
  const note = (p, x, y, z, s, c) => p.at(x, y, z, 0, q => { q.ball(0, 0, 0, .42, c, { seg: 9, sy: .75, rz: .35 }); q.box(.34, .05, 0, .13, 1.5, .13, c); q.box(.56, 1.25, 0, .5, .28, .13, c, { rz: -.6 }); }, s);
  const hat = p => { p.cyl(0, 0, 0, .66, .07, VIO, { seg: 18 }); p.cyl(0, .05, 0, .42, .62, VIO, { seg: 16, r2: .47 }); p.cyl(0, .08, 0, .445, .15, GOLD, { seg: 16 }); note(p, -.08, .3, .5, .24, '#fff3b0'); };
  // hộp quà: thân (cao 2) và nắp vẽ riêng để nắp bật lên được
  const crate = (p, c) => { p.soft(0, 0, 0, 2.3, 1.9, 2.1, c, { b: .12 }); p.box(0, .02, 1.04, .42, 1.86, .06, CREAM, { flat: 1 }); p.box(1.13, .02, 0, .06, 1.86, .42, CREAM, { flat: 1 }); p.box(-1.13, .02, 0, .06, 1.86, .42, CREAM, { flat: 1 }); };
  const lid = (p, c) => { p.soft(0, 0, 0, 2.6, .42, 2.4, c, { b: .1 }); p.box(0, .02, 0, .46, .44, 2.46, CREAM, { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .42, .68, 0, .4, '#ffe27a', { seg: 9, sy: .7, sz: .5, rz: s * .35 }); p.ball(0, .6, 0, .2, GOLD, { seg: 8 }); };

  // ---------- bạn trong ban nhạc
  const LOOK = {
    frog: { kind: 'frog', top: '#ff9f43', bottom: '#4b5d8c', belly: '#d9f7b8', hat: 'bow', hatColor: RED, s: 1 },
    cow: { kind: 'cow', top: '#5fc9f3', bottom: '#3f6fb0', s: 1.12,
      extraBody(p) { p.ring(0, 1.42, .06, .42, .08, RED, { rx: PI / 2, seg: 16 }); p.at(0, .62, .62, 0, bell, .42); },
      extraHead(p) { for (const s of [-1, 1]) p.cone(s * .36, .92, 0, .12, .42, '#f3dca6', { seg: 6, rz: -s * .35 }); p.ball(.32, .72, .34, .3, '#4a3a3a', { seg: 8, sz: .6 }); p.ball(0, .36, .5, .33, '#ffb3c4', { seg: 10, sy: .7 }); for (const s of [-1, 1]) p.ball(s * .12, .4, .82, .05, '#b4516b', { seg: 5 }); } },
    r0: { kind: 'rabbit', top: '#ff7fb0', bottom: '#b84d7e', s: .95 }, r1: { kind: 'rabbit', color: '#e9c9a0', top: '#ffd23f', bottom: '#c98a2a', s: .95 }, r2: { kind: 'rabbit', color: '#c9ccda', top: '#7ed957', bottom: '#3f8f45', s: .95 },
  };

  const N = ['', 'One drum.', 'Two drums.', 'Three drums.', 'Four drums.', 'Five drums.', 'Six drums.'];
  const FIND = { drum: EN('Find the drum!'), bell: EN('Find the bell!') }, IS = { drum: EN('A drum!'), bell: EN('A bell!') }, GET = { 2: EN('Get two drums!'), 3: EN('Get three drums!') };
  const T = {
    hat: 'Tặng con mũ nhạc trưởng này!', hush: 'Suỵt! Có tiếng gì kìa. Con lắng nghe nhé.', frog: 'Hi hi! Bạn ếch ngủ quên trong trống!',
    car: 'Chuông bị gửi nhầm ra bưu điện. Con lên xe nhé!', post: 'Chào nhạc trưởng! Chuông rơi khắp sân rồi.', bells: EN('Find the bells!'), cow: 'Tèn ten! Bạn bò đeo chuông trốn trong hộp!',
    back: 'Con dẫn ban nhạc về nhà hát nhé.', rab: 'Các bạn thỏ cũng muốn đánh trống!',
    dance: EN("Let's dance!"), jump: EN('Jump, jump, jump!'), turn: EN('Turn around!'), cup: 'Tặng con chuông vàng của nhạc trưởng nhí!',
  };

  C.mission({ id: 'bnhac', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Nhạc trưởng nhí', icon: '🥁', giver: 'nmusic', levels: 1, total: 4,
    story: h => [`${h} ơi, hôm nay có buổi hoà nhạc!`, 'Nhạc cụ trốn đâu hết rồi. Con làm nhạc trưởng nhé?'], end: 'Buổi hoà nhạc hay quá! Cám ơn nhạc trưởng nhí!',
    steps: async m => {
      const P = C.player, M = C.blocks.music, O = C.blocks.post, at = (x, z) => ({ x: M.x + x, z: M.z + z }), fast = C.auto && C.auto !== 'walk'; let dead = false; m.clean(() => { dead = true; });
      const go = (x, z) => { if (fast) { C.tp(x, z); return m.nap(20); } return m.walk(x, z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));

      // ---- tiếng nhạc cụ tự tạo: trống trầm và ngắn, chuông cao và ngân dài. Vật đang kêu thì nhún nhảy (ring[khoá] = kêu tới lúc nào)
      const ring = {}, B = G.BK, later = (ms, f) => setTimeout(() => { if (!dead && C.on !== false) f(); }, ms);
      const boom = (v = 1) => { if (!B) return; B.note(185, .42, 'sine', .4 * v, 62); B.note(330, .16, 'triangle', .18 * v, 120); B.noise(.07, 600, .3 * v); };
      const ding = (f = 1046, v = 1) => { if (!B) return; B.note(f, 1.3, 'sine', .22 * v); B.note(f * 2, .9, 'sine', .1 * v); B.note(f * 2.98, .5, 'sine', .06 * v); };
      const sound = async (k, tag = k) => { ring[tag] = C.now + 1.7; if (k === 'drum') [0, 420, 840, 1060].forEach(t => later(t, () => boom())); else [[0, 1046], [560, 784], [1120, 1046]].forEach(([t, f]) => later(t, () => ding(f))); await m.nap(1900); };
      const hop = tag => (g, t) => { const on = ring[tag] > t; g.position.y = on ? Math.abs(sin(t * 7.5)) * .38 : 0; g.rotation.z = on ? sin(t * 15) * .08 : 0; };

      // ---- ban nhạc: các bạn thú đi theo sau, hoặc đứng nhảy tại chỗ
      const line = [], trail = [], crew = [];
      const friend = (k, x, z, y = 0) => { const v = C.villager(LOOK[k]), r = { v, g: v.g, x, z, y, yaw: 0, up: 0, anim: 'idle', seed: crew.length * 1.3 }, h = new window.THREE.Group(); h.add(v.g); r.g = h; h.position.set(x, .14 + y, z); C.scene.add(h); C.shadow(h, .95); crew.push(r); m.clean(() => { C.scene.remove(h); h.traverse(o => o.geometry && o.geometry.dispose()); }); return r; };
      let last = C.now; const top = m.prop(hat, P.x, 2, P.z, { shadow: false });
      const tick = now => {
        const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || Math.hypot(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 120) trail.pop(); }
        top.g.visible = !P.car && !P.held; top.g.position.set(P.x, .14 + 1.9 + (P.hop > 0 ? sin((1 - P.hop) * PI) * 1.3 : 0) + (P.anim === 'cheer' ? .12 : 0), P.z); top.g.rotation.y = P.yaw;
        crew.forEach(r => {
          let go = false; const i = line.indexOf(r);
          if (i >= 0) {
            let need = (P.car ? 4.6 : 3.1) + i * 2, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; }
            if (need <= 0) { const dx = a.x - r.x, dz = a.z - r.z, d = Math.hypot(dx, dz); go = d > .3; if (d > 25) { r.x = a.x; r.z = a.z; } else if (go) { const s = Math.min(d, Math.max(4, d * 4) * dt); r.x += dx / d * s; r.z += dz / d * s; r.yaw = Math.atan2(dx, dz); } }
            if (!go && P.v < .5) r.yaw *= 1 - Math.min(1, dt * 4);
          }
          r.g.position.set(r.x, .14 + r.y + r.up, r.z); r.g.rotation.y = r.yaw; r.v.pose(go ? 'walk' : r.anim, now + r.seed);
        });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      // bạn thú nhảy vòng cung tới (x, y, z)
      const leap = (r, x, y, z, ms = 900, arc = 2.5) => { const i = line.indexOf(r); if (i >= 0) line.splice(i, 1); const a = r.x, b = r.y, c = r.z; return m.tween(ms, u => { r.x = a + (x - a) * u; r.y = b + (y - b) * u; r.z = c + (z - c) * u; r.up = sin(u * PI) * arc; r.yaw *= 1 - u; }); };

      G.sfx('star'); C.freeze(true); m.shot({ x: P.x, z: P.z, y: 1.9, yaw: 0, dist: 9, pitch: .3 }); P.yaw = 0; await m.say(T.hat); await sound('drum', 'hidden'); m.shot(null); C.freeze(false);

      // 1. nghe tiếng "tùng tùng": tìm cái trống; bạn ếch ngủ quên bên trong bật ra
      const stand = k => ({ y: 1.6, build: p => p.at(0, 0, -2.9, 0, w => w.part(0, 0, 0, q => q.at(0, 0, 0, 0, THING[k], 1.3), hop(k))) }); await m.go('music', { say: T.hush, icon: '👂' });
      let sx = 0; const aside = () => { sx = P.x < M.x ? -3.3 : 3.3; return go(M.x + sx * .25, M.z + 5.4).then(() => { P.yaw = Math.PI + (sx > 0 ? -.7 : .7); }); };
      await m.choose({ key: 'hear-drum', label: 'Find the drum', options: [{ ok: true, k: 'drum', ...stand('drum') }, { ok: false, k: 'bell', ...stand('bell') }], ask: async () => { await sound('drum', 'hidden'); await m.say(FIND.drum); }, explain: async o => { await sound(o.k); await m.say(IS[o.k]); },
        after: async () => { await Promise.all([aside(), m.say(IS.drum)]); await sound('drum'); ring.drum = C.now + 9; later(300, () => boom()); later(900, () => boom()); await m.nap(1200); ring.drum = 0; const f = friend('frog', M.x + sx, M.z + 1.6, 1.2); f.g.scale.setScalar(.5); G.sfx('pop'); m.tween(500, u => f.g.scale.setScalar(.5 + u * .5)).catch(() => {}); await leap(f, M.x + sx * 1.9, 0, M.z + 4.4, 900, 2.8); f.anim = 'cheer'; await m.say(T.frog); f.anim = 'idle'; } });
      const frog = crew[0]; line.push(frog);

      // 2. lái xe ra bưu điện, nhặt chuông rơi trên sân; hộp quà to mở ra là bạn bò
      await m.ride('buggy', { say: T.car }); await m.go('post', { icon: '🔔' }); const jeep = P.car; m.unride();
      if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (O.x + 9.5 - a) * u; jeep.z = b + (O.z + 14.2 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); }
      const who = C.who('npost') ? 'npost' : undefined; await Promise.all([m.say(T.post, who), leap(frog, O.x - 10.6, 0, O.z + 7.5, 1100, 2)]); frog.anim = 'wave'; let nb = 0;
      await m.collect({ key: 'find-bells', label: 'Find the bells', at: 'post', items: [0, 1, 2].map(() => ({ ok: true, build: bell })).concat({ ok: false, build: drum }), ask: T.bells, found: () => { ding([784, 988, 1175][nb++ % 3]); return m.say(IS.bell); }, explain: () => { boom(); return m.say(IS.drum); } });
      C.freeze(true); const gx = O.x, gz = O.z + 3.2; m.shot({ x: gx, z: gz + 1.5, y: 2, yaw: 0, dist: 14, pitch: .36 }); bum({ x: gx + 5, z: gz + 3.6 }); await go(gx - 3.6, gz + 3.4); P.yaw = 2.4; frog.anim = 'idle'; await leap(frog, gx - 5.8, 0, gz + 1.2, 700, 2);
      const big = m.prop(p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, w => crate(w, '#4db8f0'), 1.25), hop('gift')), gx, 9, gz), cap = m.prop(p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, w => lid(w, '#3a97d6'), 1.25), hop('gift')), gx, 11.35, gz, { shadow: false });
      await Promise.all([big.move(gx, 0, gz, 800), cap.move(gx, 2.35, gz, 800)]); G.sfx('pop'); await sound('bell', 'gift'); ring.gift = 0; const cow = friend('cow', gx, gz, .2); cow.g.scale.setScalar(.6); G.sfx('star'); cap.move(gx + 3.6, 0, gz - .6, 900, 3.5).catch(() => {}); m.tween(600, u => cow.g.scale.setScalar(.6 + u * .4)).catch(() => {}); await leap(cow, gx, 0, gz + 3, 1000, 3.4);
      cow.anim = 'cheer'; ding(1046); later(500, () => ding(784)); await m.say(T.cow, who); cow.anim = 'idle'; big.remove(); cap.remove(); G.sfx('pop'); line.push(frog, cow); m.shot(null); bum(null); C.freeze(false);

      // 3. dẫn ban nhạc về; hai hộp quà giống nhau, chỉ khác tiếng kêu
      await m.go('music', { say: T.back, icon: '🎵' }); C.freeze(true); const stage = m.prop(p => drum(p, '#ff8a3d'), M.x - 8.2, -2, M.z - .1, { s: 1.35, sr: 1.5 }); m.shot({ ...at(0, 5), y: 2.4, yaw: 0, dist: 20, pitch: .44 }); await stage.move(M.x - 8.2, 0, M.z - .1, 600);
      await Promise.all([leap(frog, M.x - 8.2, 1.85, M.z - .1, 1000, 3), leap(cow, M.x + 8.2, 0, M.z + 1, 1000, 2)]); boom(); C.freeze(false);
      const want = pick(['drum', 'bell']), other = want === 'drum' ? 'bell' : 'drum', turn = pick([[want, other], [other, want]]), open = {};
      const gift = k => ({ k, y: 1.6, build: p => p.at(0, 0, -2.9, 0, w => {
        w.part(0, 0, 0, q => crate(q, '#ff7fb0'), (g, t) => { hop('b' + k)(g, t); g.visible = !open[k]; });
        w.part(0, 0, 0, q => q.at(0, 1.88, 0, 0, z => lid(z, '#f25c97')), (g, t) => { hop('b' + k)(g, t); if (open[k]) { const u = t - open[k]; g.position.y = u * 7; g.rotation.z = u * 2; g.visible = u < .9; } });
        w.part(0, 0, 0, q => q.at(0, 0, 0, 0, THING[k], 1.3), (g, t) => { hop('b' + k)(g, t); g.visible = !!open[k]; });
      }) });
      const reveal = async k => { open[k] = C.now; G.sfx('pop'); await m.say(IS[k]); await sound(k, 'b' + k); };
      await m.choose({ key: 'box-' + want, label: `Listen: find the ${want}`, options: [{ ok: true, ...gift(want) }, { ok: false, ...gift(other) }], ask: async () => { for (const k of turn) if (!open[k]) await sound(k, 'b' + k); await m.say(FIND[want]); }, explain: o => reveal(o.k), after: () => Promise.all([aside(), reveal(want)]) });

      // 4. các bạn thỏ xin trống: mỗi bạn một cái
      const n = pick([2, 3]), xs = n === 2 ? [-2, 2] : [-3.6, 0, 3.6]; C.freeze(true); m.shot({ ...at(0, 3), y: 1.8, yaw: 0, dist: 15, pitch: .4 }); bum(at(4.4, 6.4)); await go(M.x, M.z + 8); const rab = xs.map((x, i) => friend('r' + i, M.x + x, M.z - 1, 0)); await Promise.all(rab.map((r, i) => leap(r, r.x, 0, M.z + .3, 700 + i * 200, 2))); rab.forEach(r => { r.anim = 'wave'; }); await m.say(T.rab); C.freeze(false);
      await m.count({ key: 'drums-' + n, skill: 'so.be_dem', label: `Get ${n} drums`, n, spread: n + 2, item: { icon: '🥁', build: p => p.at(0, 0, 0, 0, q => drum(q, '#4db8f0'), .8) }, ask: GET[n], tick: () => boom(.7), explain: got => EN(N[got]), after: EN(N[n]) });
      C.freeze(true); m.shot({ ...at(0, 3.4), y: 1.8, yaw: 0, dist: 15, pitch: .4 }); bum(at(4.4, 6.4)); await go(M.x, M.z + 8);
      const own = xs.map(() => m.prop(p => drum(p, '#4db8f0'), P.x, 2.4, P.z, { s: .55, sr: .7 })); await Promise.all(own.map(async (d, i) => { await m.nap(i * 250); await d.move(M.x + xs[i], 0, M.z + 1.6, 800, 2.5); boom(.8); rab[i].anim = 'cheer'; })); await m.nap(700); C.freeze(false); m.shot(null);

      // kết: con đứng giữa sân, cả ban nhạc nhảy theo con
      await m.go(at(0, 6), { say: T.dance, icon: '🕺', r: 2 }); C.freeze(true); bum(at(4.2, 5.2)); m.shot({ ...at(0, 2.6), y: 2.9, yaw: 0, dist: 18.5, pitch: .32 }); await go(M.x, M.z + 6); P.yaw = 0;
      const arch = m.prop(p => { for (let i = 0; i < 6; i++) p.part((i % 2 ? 1 : -1) * [10.6, 11.6, 10.4][i >> 1], 3.4 + (i >> 1) * 2.4, 0, q => note(q, 0, 0, 0, 1.05, RAIN[i % 7]), (g, t) => { g.rotation.z = sin(t * 5 + i) * .25; }); }, M.x, -10, M.z - .6, { shadow: false }); arch.move(M.x, 0, M.z - .6, 900).catch(() => {});
      let beat = C.now, k = 0; const band = t => { if (t < beat) return; beat = t + .44; k++; if (k % 2) boom(.35); else ding([1046, 1318, 1568, 1318][(k / 2) % 4], .35); }; C.W.ticks.add(band); m.clean(() => C.W.ticks.delete(band));
      frog.anim = cow.anim = 'cheer'; C.pal.yaw = 0; C.pal.anim = 'cheer'; m.clean(() => { C.pal.anim = null; });
      const all = f => m.tween(620, u => crew.forEach(r => f(r, u))); const jumps = (async () => { for (let i = 0; i < 3; i++) { C.jump(); await all((r, u) => { r.up = sin(u * PI) * 1.2; }); } })(); await Promise.all([m.say(T.jump), jumps]);
      const spin = (async () => { for (let i = 0; i < 2; i++) await m.tween(1000, u => { P.yaw = C.pal.yaw = u * PI * 2; crew.forEach(r => { r.yaw = u * PI * 2; }); }); P.yaw = C.pal.yaw = 0; crew.forEach(r => { r.yaw = 0; }); })(); await Promise.all([m.say(T.turn), spin]);
      P.anim = 'cheer'; await m.nap(1500); P.anim = 'idle'; C.W.ticks.delete(band);
      m.carry({ build: p => { p.cyl(0, 0, 0, .55, .22, '#7a4a2b', { seg: 14 }); p.at(0, .12, 0, 0, bell, .8); } }); G.sfx('win'); await m.say(T.cup);
    },
    lines: () => [...Object.values(T), ...Object.values(FIND), ...Object.values(IS), ...Object.values(GET), ...N.slice(1).map(EN)] });
})();


// Nhiệm vụ Bean: Lớp nhảy muông thú. Ngôi sao Hà Mã ngủ gật trước giờ diễn: học nhảy với ếch, giậm chân với voi (làm nổ bong bóng ngáy!), vỗ tay với hải cẩu tắm bể phao,
// xoay với chim cánh cụt. Mỗi điệu nhảy làm Hà Mã nhúc nhích thêm một chút… tới khi bạn ấy dậy và giậm chân một cái, cả nhà bay lên trời!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const both = f => { for (const s of [-1, 1]) f(s); };
  const eyes = (p, y, z, dx, r = .13) => both(s => { p.ball(s * dx, y, z, r, INK, { seg: 9 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .72, r * .4, '#ffffff', { seg: 5 }); });
  const cheeks = (p, y, z, dx, r = .14) => both(s => p.ball(s * dx, y, z, r, '#ff9fb2', { seg: 7, sz: .5 }));
  const arc = (p, x, y, z, r, up, c = INK, k = .045) => p.raw(new p.T.TorusGeometry(r, k, 5, 10, PI), x, y, z, 1, 1, 1, c, { rz: up ? 0 : PI, flat: 1 });   // up: cong lên; không up: miệng cười

  // ---------- vũ công: mỗi bạn vẽ bằng các khớp (thân, đầu, tay, chân) quay về nam. j(tên, x, y, z, vẽ)
  const CAST = {
    frog(j) {
      const g = '#63cf45', w = '#e9fbc8';
      j('body', 0, 0, 0, p => { p.ball(0, .98, 0, .72, g, { seg: 14, sy: .95 }); p.ball(0, .92, .24, .55, w, { seg: 12 }); both(s => p.cone(s * .2, 1.52, .55, .17, .32, '#ff4d5e', { seg: 7, rz: s * PI / 2 })); p.ball(0, 1.52, .58, .1, '#ffd23f', { seg: 7 }); });
      j('head', 0, 1.55, 0, p => {
        p.ball(0, .45, 0, .82, g, { seg: 16, sy: .72 }); p.ball(0, .3, .2, .68, w, { seg: 14, sy: .55 });
        both(s => { p.ball(s * .42, 1, .1, .33, g, { seg: 10 }); p.ball(s * .42, 1.04, .26, .25, '#ffffff', { seg: 10 }); p.ball(s * .4, 1.05, .45, .13, INK, { seg: 8 }); p.ball(s * .4 + .05, 1.11, .55, .045, '#ffffff', { seg: 5 }); });
        arc(p, 0, .46, .82, .3, false, '#a8434f', .05); cheeks(p, .48, .68, .5);
      });
      both(s => { j(s < 0 ? 'armR' : 'armL', s * .62, 1.42, .1, p => { p.cyl(0, -.7, 0, .13, .7, g, { seg: 8 }); p.ball(0, -.78, .03, .22, g, { seg: 8 }); }); j(s < 0 ? 'legR' : 'legL', s * .42, .62, .05, p => { p.ball(s * .1, -.12, 0, .34, g, { seg: 9 }); p.cyl(s * .1, -.52, 0, .16, .4, g, { seg: 8 }); p.ball(s * .16, -.5, .24, .36, '#4fb838', { seg: 9, sy: .35, sz: 1.35 }); }); });
    },
    elephant(j) {
      const g = '#8fb0dd', d = '#7a9bcb', y = '#ffd23f';
      j('body', 0, 0, 0, p => { p.ball(0, 1.4, 0, .98, g, { seg: 16, sy: .95 }); p.ball(0, 1.32, .34, .75, '#d6e4f7', { seg: 12 }); p.ball(0, 1.3, -.98, .12, d, { seg: 6, sy: 2.4 }); });
      j('head', 0, 2.1, .1, p => {
        p.ball(0, .55, 0, .82, g, { seg: 16 }); both(s => { p.ball(s * 1.08, .62, -.12, .78, g, { seg: 14, sz: .2, ry: -s * .3 }); p.ball(s * 1.08, .6, .03, .55, '#ffc1d2', { seg: 12, sz: .14, ry: -s * .3 }); p.cone(s * .34, .12, .72, .1, .38, '#fffdf2', { seg: 7, rx: 1.9 }); });
        [[.42, .84, .29], [.2, 1.04, .26], [.02, 1.26, .24], [.02, 1.52, .22], [.2, 1.72, .21], [.42, 1.78, .2]].forEach(([a, z, r]) => p.ball(0, a, z, r, d, { seg: 9 })); eyes(p, .75, .72, .33, .14); cheeks(p, .42, .68, .5);
        p.cyl(0, 1.22, 0, .5, .16, '#ff5d8f', { seg: 16, r2: .46 }); p.ball(0, 1.5, 0, .2, y, { seg: 8 });
      });
      both(s => { j(s < 0 ? 'armR' : 'armL', s * .86, 1.95, .15, p => { p.cyl(0, -.8, 0, .24, .8, g, { seg: 9, r2: .2 }); p.ball(0, -.84, 0, .27, d, { seg: 8 }); }); j(s < 0 ? 'legR' : 'legL', s * .5, .85, 0, p => { p.cyl(0, -.85, .05, .5, .85, g, { seg: 12, r2: .38 }); p.cyl(0, -.5, .05, .52, .32, y, { seg: 12 }); for (let i = -1; i < 2; i++) p.ball(i * .24, -.74, .48 - abs(i) * .06, .12, '#ffffff', { seg: 7 }); }); });
    },
    penguin(j) {
      const g = '#34508f', w = '#ffffff', o = '#ff9f2e';
      j('body', 0, 0, 0, p => { p.ball(0, 1, 0, .78, g, { seg: 14, sy: 1.12 }); p.ball(0, .92, .25, .62, w, { seg: 12, sy: 1.15 }); p.cyl(0, 1.56, 0, .62, .24, '#ff4d5e', { seg: 14, r2: .56 }); p.box(.42, .9, .55, .28, .75, .1, '#ff4d5e', { rz: .12, rx: -.12 }); p.box(.38, .82, .59, .28, .12, .1, '#ffd23f', { rz: .12 }); });
      j('head', 0, 1.7, 0, p => { p.ball(0, .42, 0, .66, g, { seg: 14 }); both(s => p.ball(s * .23, .38, .3, .42, w, { seg: 10 })); eyes(p, .52, .66, .24, .12); cheeks(p, .24, .62, .4, .11); p.cone(0, .3, .62, .2, .42, o, { seg: 8, rx: PI / 2 }); p.ball(0, 1.08, -.05, .1, g, { seg: 6, sy: 2 }); });
      both(s => { j(s < 0 ? 'armR' : 'armL', s * .72, 1.4, 0, p => p.ball(0, -.42, 0, .2, g, { seg: 9, sy: 2.5, sz: 1.3 })); j(s < 0 ? 'legR' : 'legL', s * .34, .3, .1, p => p.ball(0, -.18, .2, .3, o, { seg: 9, sy: .4, sz: 1.4 })); });
    },
    seal(j) {
      const g = '#5f86b8', w = '#d9e8f7';
      j('body', 0, 0, 0, p => { p.ball(0, .7, 0, .88, g, { seg: 14 }); p.ball(0, 1.3, .04, .74, g, { seg: 14 }); p.ball(0, .9, .33, .66, w, { seg: 12, sy: 1.25 }); both(s => p.ball(s * .5, .16, .85, .42, g, { seg: 9, sy: .32, sz: 1.15, ry: s * .5 })); p.cyl(0, 1.72, .03, .6, .18, '#ffd23f', { seg: 14 }); p.ball(0, 1.72, .62, .16, '#ff4d5e', { seg: 8 }); });
      j('head', 0, 1.85, .05, p => { p.ball(0, .45, 0, .68, g, { seg: 16 }); both(s => { p.ball(s * .17, .3, .56, .25, w, { seg: 9 }); for (let i = 0; i < 2; i++) p.box(s * .55, .3 - i * .1, .62, .42, .025, .025, INK, { rz: s * (.15 - i * .3) }); }); p.ball(0, .47, .76, .13, INK, { seg: 8 }); eyes(p, .62, .56, .28, .15); arc(p, 0, .22, .74, .13, false, '#a8434f', .035); });
      j('toy', 0, 3.02, .12, p => { p.ball(0, .32, 0, .42, '#ffffff', { seg: 14 }); for (let i = 0; i < 3; i++) p.ball(cos(i * 2.094) * .07, .32, sin(i * 2.094) * .07, .4, ['#ff4d5e', '#ffd23f', '#3fa9f5'][i], { seg: 12 }); });
      both(s => j(s < 0 ? 'armR' : 'armL', s * .66, 1.42, .2, p => { p.ball(0, -.5, 0, .3, '#4a709f', { seg: 10, sy: 2.1, sz: .5 }); }));
    },
    octopus(j) {
      const g = '#ff7a5c', w = '#ffd0c0';
      j('body', 0, 0, 0, p => {
        for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; [[.5, .62, .3], [.85, .42, .26], [1.18, .4, .22], [1.45, .6, .18], [1.55, .86, .14]].forEach(([r, y, k], n) => { p.ball(sin(a + n * .1) * r, y, cos(a + n * .1) * r, k, g, { seg: 7 }); }); p.ball(sin(a + .25) * 1.3, .72, cos(a + .25) * 1.3, .1, w, { seg: 5 }); }
        p.ball(0, 1.55, 0, .92, g, { seg: 16, sy: 1.05 }); eyes(p, 1.6, .82, .32, .17); cheeks(p, 1.32, .8, .5); arc(p, 0, 1.38, .88, .16, false, '#a8434f', .045); p.ball(-.45, 2.2, .35, .2, w, { seg: 7 }); p.ball(.3, 2.3, -.1, .16, w, { seg: 7 }); both(s => p.cone(.35 + s * .2, 2.4, .1, .2, .36, '#8a5be0', { seg: 7, rz: s * PI / 2 }));
      });
    },
    hippo(j) {
      const g = '#a58fd8', d = '#8f78c6', pk = '#ff7fb0', w = '#e6daf6';
      j('body', 0, 0, 0, p => {
        p.ball(0, 1.6, 0, 1.2, g, { seg: 18, sy: 1.02 }); p.ball(0, 1.6, .3, .98, w, { seg: 14 }); p.cyl(0, 2.02, .02, 1.1, .62, pk, { seg: 18, r2: .8 });
        for (const [y, r, n, c] of [[1.32, 1.5, 16, '#ff9fc6'], [1.16, 1.62, 18, '#ffd0e3']]) { p.cyl(0, y, 0, r, .16, c, { seg: 20, r2: 1.05 }); for (let i = 0; i < n; i++) p.ball(sin(i * 2 * PI / n) * r, y + .05, cos(i * 2 * PI / n) * r, .24, c, { seg: 6, sy: .6 }); }
        for (let i = 0; i < 3; i++) p.ball((i - 1) * .42, 2.3 - abs(i - 1) * .06, .86 - abs(i - 1) * .12, .1, '#ffd23f', { seg: 6 });
      });
      j('head', 0, 2.55, .25, p => {
        p.ball(0, .55, 0, .92, g, { seg: 18, sy: .95 }); p.ball(0, .26, .62, .86, '#b9a5e4', { seg: 16, sy: .72, sz: .85 }); both(s => { p.ball(s * .34, .68, 1.12, .15, d, { seg: 9 }); p.ball(s * .34, .7, 1.22, .08, INK, { seg: 7 }); p.box(s * .26, -.32, 1.12, .2, .24, .12, '#fffdf2'); p.ball(s * .72, 1.28, -.05, .26, g, { seg: 9 }); p.ball(s * .72, 1.3, .1, .16, pk, { seg: 8 }); }); cheeks(p, .36, 1.02, .72, .17); arc(p, 0, .12, 1.28, .34, false, '#7a3f6b', .05);
        both(s => p.cone(s * .3, 1.5, .1, .28, .52, pk, { seg: 8, rz: s * PI / 2 })); p.ball(0, 1.5, .14, .17, '#ffd23f', { seg: 8 });
      });
      j('shut', 0, 2.55, .25, p => both(s => { arc(p, s * .38, .96, .82, .18, false, INK, .05); for (let i = -1; i < 2; i++) p.box(s * .38 + i * .15, .7 + abs(i) * .05, .86, .035, .14, .035, INK, { rz: i * .5 }); }));
      j('open', 0, 2.55, .25, p => both(s => { p.ball(s * .38, .95, .72, .24, '#ffffff', { seg: 10 }); p.ball(s * .37, .95, .88, .15, INK, { seg: 9 }); p.ball(s * .37 + .05, 1.02, 1, .055, '#ffffff', { seg: 5 }); }));
      both(s => { j(s < 0 ? 'armR' : 'armL', s * 1, 2.2, .2, p => { p.cyl(0, -.85, 0, .27, .85, g, { seg: 10, r2: .22 }); p.ball(0, -.92, 0, .32, d, { seg: 9 }); }); j(s < 0 ? 'legR' : 'legL', s * .58, .9, .05, p => { p.cyl(0, -.7, 0, .42, .7, g, { seg: 11, r2: .4 }); p.ball(0, -.72, .1, .5, pk, { seg: 10, sy: .5, sz: 1.2 }); p.ball(0, -.5, .55, .13, '#ffd23f', { seg: 6 }); }); });
    },
  };
  const BUB = '#45ccff';
  const duck = p => { const y = '#ffd21a'; p.ball(0, .62, 0, .72, y, { seg: 14, sy: .78, sz: 1.15 }); p.ball(0, 1.45, .3, .52, y, { seg: 12 }); p.ball(0, 1.38, .82, .24, '#ff8a2e', { seg: 9, sy: .45, sz: 1.2 }); both(s => { p.ball(s * .68, .75, -.05, .34, '#ffbe0b', { seg: 8, sz: 1.4, sy: .7 }); p.ball(s * .22, 1.6, .7, .09, INK, { seg: 7 }); }); p.cone(0, .75, -.75, .28, .5, y, { seg: 7, rx: -.7 }); };
  const pool = (p, a, b) => { p.cyl(0, .02, 0, 1.75, .5, '#5fd0f5', { seg: 24, flat: 1 }); for (const [y, c] of [[.24, a], [.62, b]]) p.ring(0, y, 0, 1.85, .27, c, { rx: PI / 2, seg: 24 }); for (let i = 0; i < 9; i++) p.ball(sin(i * .7 + .2) * 1.86, .84, cos(i * .7 + .2) * 1.86, .13, '#ffffff', { seg: 6, sy: .5 }); for (const [x, z] of [[-1.05, .8], [1.1, .7], [-.6, 1.25], [.8, 1.2]]) p.ball(x, .56, z, .24, '#ffffff', { seg: 7 }); };
  // xe kéo nhỏ móc sau xe: bể phao có bánh, hải cẩu ngồi trong đó (không ngồi trên nắp xe, che mắt người lái)
  const cart = p => { p.box(0, .42, -2.55, .16, .12, 1, '#5b6478'); p.box(0, .42, -3.95, 1.9, .14, 1.9, '#5b6478'); both(s => { p.cyl(s * 1.18 + .11, .4, -3.95, .4, .22, INK, { seg: 14, rz: PI / 2 }); p.ball(s * 1.28, .4, -3.95, .17, '#ffffff', { seg: 8 }); }); p.at(0, .42, -3.95, 0, q => { q.cyl(0, 0, 0, 1.05, .4, '#5fd0f5', { seg: 20, flat: 1 }); for (const [y, c] of [[.18, '#ff7fb0'], [.42, '#ffd23f']]) q.ring(0, y, 0, 1.1, .17, c, { rx: PI / 2, seg: 20 }); }); };
  const crown = p => { p.cyl(0, 0, 0, .5, .28, '#ffcf33', { seg: 16, r2: .56 }); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.cone(sin(a) * .5, .22, cos(a) * .5, .17, .42, '#ffcf33', { seg: 6 }); p.ball(sin(a) * .5, .68, cos(a) * .5, .09, i % 2 ? '#ff5d8f' : '#5fc9f3', { seg: 6 }); } p.ball(0, .16, .54, .13, '#ff4d5e', { seg: 8 }); };

  const T = {
    who: EN('Who is jumping?'), jump: EN("Let's jump!"), bub: 'Ơ kìa! Hà Mã ngáy ra toàn bong bóng to!', pop: EN('Stomp the bubbles!'), stomp: EN('Stomp!'), duck: EN('A duck! Quack, quack!'),
    car: 'Hải cẩu đang tắm ở nhà con. Con lên xe đón bạn nhé!', clapq: EN('Who is clapping?'), clap: EN("Let's clap!"), back: 'Mình lái xe về nhà hát nào!',
    find: EN('Find the spinning penguins!'), spin: EN('Spin!'), dance: EN("Let's dance!"), jump1: EN('Jump!'), clap1: EN('Clap!'), wake: 'Oáp! Ai nhảy vui thế? Cho mình nhảy với!', big: EN('Stomp with me!'), fly: 'Ối! Hà Mã dậm một cái, cả nhà bay lên trời!',
  };
  const SEE = { elephant: EN('The elephant is stomping.'), penguin: EN('The penguin is spinning.'), octopus: EN('The octopus is spinning.'), hop: EN('This penguin is jumping.') };

  C.mission({ id: 'bnhay', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Lớp nhảy muông thú', icon: '💃', giver: 'nmusic', levels: 1, total: 4,
    story: h => `${h} ơi, ngôi sao Hà Mã ngủ quên rồi! Mình nhảy thật vui để gọi bạn dậy nhé?`, end: 'Con được đội vương miện ngôi sao nhảy múa! Cám ơn con nhé!',
    steps: async m => {
      const TH = window.THREE, P = C.player, M = C.blocks.music, H = C.blocks.home, W = C.W, cat = C.who('nmusic'), at = (x, z, b = M) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const go = async (x, z, b) => { const a = at(x, z, b); if (bot()) C.tp(a.x, a.z); else await m.walk(a.x, a.z); }, bum = a => { C.pal.spot = a; }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); };
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
      const SND = { jump: () => note(300, .22, 'sine', .22, 720), stomp: () => { note(150, .3, 'sine', .45, 48); noise(.08, 420, .3); }, clap: () => noise(.07, 1900, .5), spin: () => note(520, .3, 'triangle', .14, 1040) };
      const glass = new TH.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .7, depthWrite: false }); m.clean(() => glass.dispose());

      // ---- vũ công: a.host = bệ đang đứng; không có host thì đứng tự do ở (x, y, z)
      const all = [], me = { k: null }, up = { h: 0, turn: 0 }; let sung = -1;
      const actor = (kind, anim = 'idle', s = 1) => {
        const g = new TH.Group(), b = new TH.Group(), J = {}; g.add(b); CAST[kind]((n, x, y, z, f) => { const p = new C.Paint(); f(p); const q = p.mesh(); q.position.set(x, y, z); q.rotation.order = 'YXZ'; b.add(q); J[n] = q; });
        const a = { kind, g, b, J, anim, x: 0, y: 0, z: 0, yaw: 0, lift: 0, wake: 0, seed: all.length * .37, host: null, on: false }; g.scale.setScalar(s); all.push(a); m.clean(() => { C.unshadow(g); if (g.parent) g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); return a;
      };
      const arms = (J, fx, fy, fz) => { if (!J.armL) return; J.armL.rotation.set(fx, fy, fz); J.armR.rotation.set(fx, -fy, -fz); }, limb = (J, l, r) => { if (J.legL) { J.legL.rotation.x = l; J.legR.rotation.x = r; } };
      const pose = (a, now) => {
        const { J, b } = a, t = now + a.seed; let y = 0, ry = 0, rz = 0, q = 1 + sin(t * 2.2) * .015; arms(J, 0, 0, .22); limb(J, 0, 0); if (J.head) J.head.rotation.set(0, 0, sin(t * 1.4) * .06);
        if (a.anim === 'jump') { const u = (now / .8) % 1; if (u < .28) { q = 1 - .24 * sin(u / .28 * PI); arms(J, 0, 0, .5); } else { const v = sin((u - .28) / .72 * PI); y = v * 1.5; q = 1 + v * .08; arms(J, 0, 0, .5 + v * 2.1); limb(J, v * .6, v * .6); } }
        if (a.anim === 'spin') { ry = t * 6.5; y = abs(sin(t * 5)) * .16; arms(J, 0, 0, 1.4); }
        if (a.anim === 'stomp') { const s = sin(now * 6), l = max(0, s), r = max(0, -s); limb(J, -l * 1.15, -r * 1.15); rz = -s * .13; y = abs(s) * .22; q = 1 - max(0, .25 - abs(s)) * .35; arms(J, -l * .5, 0, .55 + abs(s) * .4); }
        if (a.anim === 'clap') { const c = abs(sin(now * 5)); arms(J, -1.45, c * 1.05 - .38, 0); y = c * .12; if (J.head) J.head.rotation.z = sin(now * 5) * .1; }
        if (a.anim === 'cheer') { y = abs(sin(t * 5)) * .5; arms(J, 0, 0, 2.5 + sin(t * 12) * .15); }
        if (a.anim === 'hop') arms(J, 0, 0, .9);
        if (a.anim === 'sleep') {                                                 // ngồi ngủ gật; wake càng cao càng nhún nhảy trong mơ
          const k = a.wake, s = sin(now * 5); y = -.62; q = 1 + sin(t * 1.9) * .035; limb(J, -1.42 + (k > 0 ? max(0, s) * .5 : 0), -1.42 + (k > 1 ? max(0, -s) * .5 : 0)); arms(J, k > 1 ? -.5 : -.25, 0, k > 1 ? .5 + abs(s) * .7 : .3); rz = k > 2 ? s * .12 : 0;
          J.head.rotation.set(.16 + sin(t * 1.9) * .06, 0, .2 + (k > 0 ? sin(now * 2.5) * .16 : sin(t * .95) * .05));
        }
        if (J.shut) { const z = a.anim === 'sleep'; J.shut.visible = z; J.open.visible = !z; J.shut.rotation.copy(J.head.rotation); J.open.rotation.copy(J.head.rotation); if (a.snot) { const u = (t / 3.3) % 1, k = z ? .12 + .62 * sin(u * PI) : .001; a.snot.scale.setScalar(k); a.snot.position.set(.36 + k * .95, .66 - k * .1, 1.25 + k * .5); } if (a.zzz) a.zzz.forEach((e, i) => { const u = (now * .34 + i / 3) % 1; e.visible = z; e.position.set(1.05 + u * .8 + sin(u * 7) * .15, 3.35 + u * 1.5, .8); e.scale.setScalar(u > .92 ? (1 - u) * 8 : .28 + u * .4); }); }
        if (J.toy) { J.toy.position.y = 2.94 + abs(sin(now * 5)) * .34; J.toy.rotation.y = now * 3; }
        b.position.y = y; b.rotation.set(0, ry, rz); b.scale.set(1 / Math.sqrt(q), q, 1 / Math.sqrt(q));
      };
      // hai bé: khung tạo dáng trước, ở đây chỉnh thêm tay chân cho đúng điệu nhảy
      const kidPose = (r, now, i) => {
        const R = r.rig, k = me.k; R.armL.rotation.order = R.armR.rotation.order = 'YXZ'; R.armL.rotation.y = R.armR.rotation.y = 0; if (up.h) { r.root.position.y += up.h * (i ? .8 : 1); r.root.rotation.y += up.turn; R.armL.rotation.z = 2.5; R.armR.rotation.z = -2.5; } if (!k) return;
        if (k === 'jump') { const u = (now / .8) % 1, v = u < .28 ? 0 : sin((u - .28) / .72 * PI); r.root.position.y += v * 1.35; R.armL.rotation.z = .4 + v * 2.2; R.armR.rotation.z = -.4 - v * 2.2; R.legL.rotation.x = R.legR.rotation.x = v * .6; }
        if (k === 'spin') { r.root.rotation.y += now * 6.5; R.armL.rotation.z = 1.45; R.armR.rotation.z = -1.45; }
        if (k === 'stomp') { const s = sin(now * 6); R.legL.rotation.x = -max(0, s) * 1.2; R.legR.rotation.x = -max(0, -s) * 1.2; r.root.position.y += abs(s) * .25; R.armL.rotation.z = .9; R.armR.rotation.z = -.9; }
        if (k === 'clap') { const c = abs(sin(now * 5)) * 1.05 - .42; R.armL.rotation.set(-1.45, c, 0); R.armR.rotation.set(-1.45, -c, 0); }
      };
      const top = m.prop(crown, 0, -5, 0, { shadow: false, s: 1.15 }); top.on = false; top.g.visible = false; let shake = 0;
      const tick = now => {
        for (const a of all) { if (!a.on) continue; pose(a, now); if (!a.host) { a.g.position.set(a.x, .14 + a.y + a.lift + up.h * (.75 + (a.seed % .5)), a.z); a.g.rotation.y = a.yaw + (up.h ? up.turn : 0); } }
        if (C.hero.a && !P.car) kidPose(C.hero.a, now, 0); if (C.pal.a && !P.car) kidPose(C.pal.a, now, 1); if (cat) cat.y = up.h * .5;
        if (me.k) { const n = Math.floor(now / { jump: .8, spin: .5, stomp: PI / 6, clap: PI / 5 }[me.k]); if (n !== sung) { sung = n; SND[me.k](); } }
        top.g.visible = top.on; if (top.on) { const r = C.hero.a.root.position; top.g.position.set(r.x, r.y + 1.82, r.z); top.g.rotation.y = P.yaw; }
        if (shake > 0) { shake -= .04; C.cam.position.y += sin(now * 60) * shake * .25; }
      };
      W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); if (cat) cat.y = 0; for (const r of [C.hero.a, C.pal.a]) if (r) r.rig.armL.rotation.y = r.rig.armR.rotation.y = 0; });
      const put = (a, x, z, b, y = 0) => { const q = at(x, z, b); if (a.host) { a.host = null; if (a.g.parent) a.g.parent.remove(a.g); } a.g.position.set(0, 0, 0); a.x = q.x; a.y = y; a.z = q.z; a.yaw = 0; if (a.g.parent !== C.scene) { C.scene.add(a.g); C.shadow(a.g, a.kind === 'hippo' ? 1.9 : 1.1); } a.on = true; return a; };
      const loose = a => { const v = new TH.Vector3(); if (a.g.parent) a.g.getWorldPosition(v); a.host = null; return put(a, v.x - M.x, v.z - M.z); };                            // rời bệ, đứng ngay chỗ đó
      const seat = (a, z = -2.6, y = 0) => p => p.part(0, y, z, () => {}, g => { if (a.host !== g) { C.unshadow(a.g); g.add(a.g); a.g.position.set(0, 0, 0); a.g.rotation.y = 0; a.host = g; a.on = true; } });   // đứng trên trạm
      const hop = async (a, x, z, n = 3, b) => { const q = at(x, z, b), x0 = a.x, z0 = a.z, y0 = a.y, was = a.anim; a.anim = 'hop'; a.yaw = Math.atan2(q.x - x0, q.z - z0); for (let i = 0; i < n; i++) { await m.tween(330, u => { const k = (i + u) / n; a.x = x0 + (q.x - x0) * k; a.z = z0 + (q.z - z0) * k; a.y = y0 * (1 - k); a.lift = sin(u * PI) * .9; }); G.sfx('pop'); } a.lift = 0; a.yaw = 0; a.anim = was === 'hop' ? 'idle' : was; };
      const show = async (k, ms) => { me.k = k; try { await m.tween(ms, () => {}); } finally { me.k = null; } }; m.clean(() => { me.k = null; });
      const quiet = p => { p.catch(() => {}); return p; };

      // ---- Hà Mã ngủ gật trên nệm
      const ball = p => p.ball(0, 0, 0, 1, BUB, { seg: 16, flat: 1 }), shine = p => { p.ball(-.42, .5, .68, .2, '#ffffff', { seg: 8, flat: 1 }); p.ball(-.12, .72, .62, .1, '#ffffff', { seg: 6, flat: 1 }); p.ball(.55, -.45, .6, .09, '#ffd6f0', { seg: 6, flat: 1 }); };
      const hippo = put(actor('hippo', 'sleep', 1.12), 0, -.2, M, .45), rug = m.prop(p => { p.ball(0, .3, 0, 2.15, '#ffcf40', { seg: 20, sy: .24 }); for (let i = 0; i < 14; i++) p.ball(sin(i * PI / 7) * 2.1, .28, cos(i * PI / 7) * 2.1, .17, '#ff7a6b', { seg: 7 }); }, M.x, 0, M.z - .2, { sr: 2.3 });
      { const p = new C.Paint(); ball(p); const q = p.mesh(); q.children[0].material = glass; const k = new C.Paint(); shine(k); q.add(k.mesh()); hippo.J.head.add(q); hippo.snot = q; hippo.zzz = [0, 1, 2].map(() => { const z = new C.Paint(), c = '#ffffff'; z.box(0, .8, 0, .9, .2, .16, c, { flat: 1 }); z.box(0, 0, 0, .9, .2, .16, c, { flat: 1 }); z.box(0, .02, 0, .2, 1.05, .16, c, { rz: -.72, flat: 1 }); const e = z.mesh(); hippo.g.add(e); return e; }); }
      const bubble = p => { p.part(0, 1.15, 0, ball, (g, t) => { if (g.children[0].material !== glass) g.children[0].material = glass; g.scale.set(1.08 + sin(t * 3) * .05, 1.08 - sin(t * 3) * .05, 1.08); }); p.part(0, 1.15, 0, shine, (g, t) => { g.position.y = 1.15; g.scale.setScalar(1.08 + sin(t * 3) * .03); }); };
      const snore = () => { note(95, .9, 'sawtooth', .13, 60); };

      // mở màn: nhìn Hà Mã ngáy
      lock(); cam(0, 0, 2.6, 12.5, .24); bum(at(3.2, 12.4)); const way = quiet(go(0, 12.4)); snore(); await m.nap(1500); await way;

      // 1. ai đang nhảy? rồi con nhảy cùng ếch
      const w1 = pick(['elephant', 'penguin']), frog = actor('frog', 'jump', 1.08), other = actor(w1, w1 === 'elephant' ? 'stomp' : 'spin', w1 === 'elephant' ? 1 : 1.1);
      await m.choose({ key: 'who-jump', label: 'Who is jumping?', gap: 9, options: [{ ok: true, k: 'frog', y: 1.7, build: seat(frog) }, { ok: false, k: w1, y: 1.7, build: seat(other) }], ask: T.who, explain: o => SEE[o.k],
        after: async () => { const x = P.x - M.x, s = x < 0 ? 1 : -1; bum(at(x + s * 4.4, 5.6)); cam(x + s * 1.6, 3.4, 2, 12.5, .3); await go(x + s * 2, 5); P.yaw = 0; await Promise.all([m.say(T.jump), show('jump', 2400)]); } });
      lock(); loose(frog); loose(other); const ele = w1 === 'elephant' ? other : null; cam(0, 3, 2.4, 19, .4); bum(at(3.2, 13));

      // 2. Hà Mã ngáy ra bong bóng; giậm chân cho nổ hết (một cái có vịt cao su bên trong)
      const spots = [[-7, 6.6], [-2.5, 5], [2.5, 5], [7, 6.6]], line = [hop(frog, -7.6, .4)]; const big = ele || put(actor('elephant', 'stomp'), 15, 3); line.push(hop(big, -4.4, .2, 5)); if (!ele) line.push(hop(other, 17, -1, 5).then(() => { other.on = false; C.scene.remove(other.g); C.unshadow(other.g); }));
      snore(); const fly = spots.map(async ([x, z], i) => { await m.nap(300 + i * 380); const a = at(.4, 1.6), b = at(x, z), r = m.prop(bubble, a.x, 3, a.z, { s: .1, shadow: false }); G.sfx('pop'); await Promise.all([m.tween(900, u => r.g.scale.setScalar(.1 + .9 * u)), r.move(b.x, 0, b.z, 1200, 1.8)]); return r; }); quiet(Promise.all(fly)); quiet(Promise.all(line));
      await Promise.all([m.say(T.bub), go(0, 12.4), ...line]); const bubs = await Promise.all(fly); bubs.forEach(r => r.remove()); frog.anim = 'idle'; big.anim = 'stomp';
      const splash = (x, z, c = BUB, n = 9) => { for (let i = 0; i < n; i++) { const d = m.prop(p => p.ball(0, 0, 0, .2, i % 3 ? c : '#ffffff', { seg: 6, flat: 1 }), x, 1, z, { shadow: false }), a = i * 2 * PI / n; quiet(d.move(x + sin(a) * 2.6, .1, z + cos(a) * 2.6, 650, 1.6).then(() => d.remove())); } };
      await m.collect({ key: 'stomp-bubbles', label: 'Stomp the bubbles', spots: spots.map(a => at(...a)), items: [0, 1, 2].map(() => ({ ok: true, build: bubble })).concat({ ok: false, k: 'duck', build: p => p.at(0, 0, 0, .3, duck) }), ask: T.pop, explain: T.duck,
        found: async () => { const x = P.x, z = P.z, r = m.prop(bubble, x, 0, z, { shadow: false }); C.jump(); await m.tween(420, u => r.g.scale.set(1 + u * .25, 1 - u * .55, 1 + u * .25)); r.remove(); splash(x, z); SND.stomp(); shake = 1; await Promise.all([m.say(T.stomp), show('stomp', 1000)]); } });
      hippo.wake = 1; big.anim = 'idle';

      // 3. lái xe về nhà đón hải cẩu đang tắm bể phao
      bum(null); m.shot(null); free(); await m.ride('buggy', { say: T.car }); await m.go('home', { icon: '👏' }); let jeep = P.car; m.unride(); const grand = C.who('nhome') ? 'nhome' : undefined;
      const park = async (c, b) => { if (!c) return; const a = c.x, d = c.z; await m.tween(700, u => { c.x = a + (b.x + 9.5 - a) * u; c.z = d + (b.z + 14 - d) * u; c.g.position.set(c.x, .14 + sin(u * PI) * 1.6, c.z); }); }; await park(jeep, H);
      const seal = actor('seal', 'clap', 1.15), octo = actor('octopus', 'spin', 1), bath = (a, c1, c2) => p => { p.at(0, 0, -3.5, 0, q => pool(q, c1, c2)); seat(a, -3.5, .22)(p); };
      await m.choose({ key: 'who-clap', label: 'Who is clapping?', at: 'home', gap: 9, options: [{ ok: true, k: 'seal', y: 1.7, build: bath(seal, '#ff7fb0', '#ffd23f') }, { ok: false, k: 'octopus', y: 1.7, build: bath(octo, '#7ed957', '#ffffff') }], ask: () => m.say(T.clapq, grand), explain: o => m.say(SEE[o.k], grand),
        after: async () => { const x = P.x - H.x, s = x < 0 ? 1 : -1; bum(at(x + s * 4.6, 5.4, H)); cam(x + s * 1.7, 2.8, 2, 12.8, .3, H); await go(x + s * 2.2, 4.8, H); P.yaw = 0; await Promise.all([m.say(T.clap, grand), show('clap', 2400)]); } });
      loose(seal); octo.on = false; bum(null); m.shot(null); if (jeep) { const j = jeep; W.garage = W.garage.filter(c => c !== j); C.scene.remove(j.g); }
      await m.ride('buggy', { say: T.back, at: jeep ? { x: jeep.x, z: jeep.z } : undefined }); jeep = P.car; let tub = null; if (jeep) { C.unshadow(seal.g); const p = new C.Paint(); cart(p); tub = p.mesh(); jeep.g.add(tub, seal.g); seal.host = jeep.g; seal.g.scale.setScalar(.8); seal.g.position.set(0, .62, -3.95); seal.g.rotation.y = 0; G.sfx('pop'); m.clean(() => jeep.g.remove(seal.g, tub)); }
      hippo.wake = 2; await m.go('music', { icon: '🎵' }); lock(); m.unride(); loose(seal); seal.g.scale.setScalar(1.15); if (tub) { tub.removeFromParent(); tub.traverse(o => o.geometry && o.geometry.dispose()); } seal.anim = 'clap'; cam(0, 3, 2.4, 20, .42); bum(at(3.2, 13)); await Promise.all([park(jeep, M), hop(seal, 4.4, .3, 4), go(0, 12.4)]); seal.anim = 'idle';

      // 4. ba bạn cánh cụt giống nhau, chỉ khác điệu nhảy: tìm bạn đang xoay
      const pens = ['spin', 'spin', 'jump'].map(k => actor('penguin', k, 1.1)), seats = [[7.4, .5], [9.9, 1.4], [-10.2, 1.2]]; let np = 0;
      await m.collect({ key: 'spin-penguins', label: 'Find the spinning penguins', spots: [[-6.6, 5.8], [0, 5.2], [6.6, 5.8]].map(a => at(...a)), items: pens.map((a, i) => ({ ok: i < 2, a, build: seat(a, 0) })), ask: T.find, explain: SEE.hop,
        found: async o => { loose(o.a); o.a.z -= 2.2; await Promise.all([m.say(T.spin), show('spin', 1500)]); const q = seats[np++]; await hop(o.a, ...q, 3); o.a.anim = 'idle'; } });
      { const a = pens[2]; loose(a); a.anim = 'idle'; await hop(a, ...seats[2], 3); } hippo.wake = 3;
      if (jeep) { const j = jeep, x = j.x; quiet(m.tween(1300, u => { j.x = x + 17 * u * u; j.g.position.x = j.x; }).then(() => { W.garage = W.garage.filter(c => c !== j); C.scene.remove(j.g); })); }                 // xe chạy đi, nhường chỗ cho sàn nhảy

      // kết: sàn nhảy sáng đèn, con dẫn cả đoàn nhảy
      lock(); cam(0, 3.4, 2.7, 22, .38); const cast = [frog, big, seal, ...pens], lamps = [], RAIN = ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0'];
      const lamp = (x, z, c) => { const a = at(x, z), l = m.prop(p => { p.cyl(0, -.1, 0, 1.75, .2, '#ffffff', { seg: 26, flat: 1 }); p.cyl(0, 0, 0, 1.5, .16, c, { seg: 26, flat: 1 }); for (let i = 0; i < 8; i++) p.ball(sin(i * PI / 4) * 1.62, .14, cos(i * PI / 4) * 1.62, .14, '#fff3a0', { seg: 6, flat: 1 }); }, a.x, 0, a.z, { shadow: false }); lamps.push(l); return a; };
      const dance = async (x, z, c, say, icon, k, word) => { const a = lamp(x, z, c); free(); bum(at(x > 0 ? x - 3 : x + 3, z + .8)); await m.go(a, { say, icon, r: 1.6 }); lock(); await go(x, z); P.yaw = 0; cast.forEach(q => { q.anim = k; }); await Promise.all([m.say(word), show(k, 1900)]); cast.forEach(q => { q.anim = 'idle'; }); };
      await dance(-5.5, 7, RAIN[3], T.dance, '🐸', 'jump', T.jump1); await dance(5.5, 7, RAIN[4], undefined, '🐧', 'spin', T.spin); await dance(0, 9.4, RAIN[0], undefined, '👏', 'clap', T.clap1);
      // Hà Mã tỉnh dậy
      cam(0, .6, 3.1, 9.6, .15); hippo.anim = 'cheer'; G.sfx('star'); note(160, .9, 'triangle', .25, 420); await m.say(T.wake); cam(0, 3.4, 2.7, 22, .38); hippo.anim = 'idle'; rug.remove(); await m.tween(450, u => { hippo.y = .45 * (1 - u); hippo.lift = sin(u * PI) * 1.4; }); hippo.lift = 0; cast.concat(hippo).forEach(q => { q.anim = 'stomp'; });
      { const a = lamp(0, 5.4, RAIN[5]); free(); bum(at(3.2, 6.4)); await m.go(a, { say: T.big, icon: '⭐', r: 1.6 }); lock(); await go(0, 5.4); P.yaw = 0; } await show('stomp', 1300);
      cam(0, 2.6, 4.6, 27, .22); await m.tween(700, u => { hippo.lift = sin(u * PI) * 3.6; }); hippo.lift = 0; SND.stomp(); note(70, .7, 'sine', .5, 34); shake = 2.4; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); splash(M.x, M.z + 1.5, '#ffe9a8', 14);
      cast.forEach(q => { q.anim = 'cheer'; }); const notes = RAIN.concat(RAIN).map((c, i) => { const a = at(-11 + i * 2, -.8 + (i % 3)), r = m.prop(p => { p.ball(0, 0, 0, .42, c, { seg: 9, sy: .75, rz: .35 }); p.box(.34, .05, 0, .13, 1.5, .13, c); p.box(.56, 1.25, 0, .5, .28, .13, c, { rz: -.6 }); }, a.x, -2, a.z, { shadow: false }); quiet(r.move(a.x, 5.5 + (i % 4) * 1.3, a.z, 1600 + (i % 3) * 300)); return r; });
      await Promise.all([m.say(T.fly), (async () => { await m.tween(2600, u => { up.h = sin(u * PI) * 4.6 + .001; up.turn = u * PI * 2; }); up.h = up.turn = 0; SND.jump(); })()]);
      // vương miện ngôi sao
      notes.forEach((r, i) => { r.g.rotation.z = (i % 2 ? .2 : -.2); }); hippo.anim = 'cheer'; top.on = true; G.sfx('star'); cam(0, 3.6, 2.6, 16, .28); P.yaw = 0; C.pal.yaw = 0; await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(SEE)] });
})();


// Nhiệm vụ Bean: Nhà tạo mẫu nhí. Mặc áo, xỏ giày, đội mũ cho Gấu Bông to đùng rồi dắt bạn ra phố diễn thời trang. Mà sao Gấu lại xỏ giày lên… tai?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', FUR = '#c98a52', FUR2 = '#ffdcae', SUN = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];
  Object.assign(G.learn.SKILLS, { 'kn.tuquan': 'Tự chuẩn bị, tự quản lý' });

  // vẽ trong hệ toạ độ con xoay đủ ba trục (p.at chỉ xoay quanh trục đứng)
  const turn = (p, x, y, z, rx, ry, rz, s, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s))); fn(p); p.M = old; };
  const geo = {}, shape = (k, pts, depth, bevel) => geo[k] || (geo[k] = (T => new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a))), { depth, bevelEnabled: !!bevel, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 }).translate(0, 0, -depth / 2))(window.THREE));
  const star = (p, x, y, z, r, c, o) => p.raw(shape('star', Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, q = i % 2 ? .48 : 1; return [cos(a) * q, sin(a) * q]; }), .24), x, y, z, r, r, r, c, { flat: 1, ...o });

  // ---------- quần áo: áo phông có ngôi sao, giày thể thao (mũi hướng +x), mũ rộng vành có hoa
  const TEE = [[-.78, 0], [.78, 0], [.78, 1.15], [1.05, .92], [1.45, 1.4], [.78, 2.02], [.4, 2.12], [.2, 1.9], [-.2, 1.9], [-.4, 2.12], [-.78, 2.02], [-1.45, 1.4], [-1.05, .92], [-.78, 1.15]];
  const shirt = c => p => { p.raw(shape('tee', TEE, .4, .1), 0, .1, 0, 1, 1, 1, c); p.box(0, .16, 0, 1.76, .2, .68, '#ffffff', { flat: 1 }); star(p, 0, 1.02, .3, .52, SUN); for (const s of [-1, 1]) p.box(s * 1.27, 1.03, 0, .16, .72, .68, '#ffffff', { rz: s * -.7 + (s > 0 ? 1.4 : -1.4), flat: 1 }); };
  const shoe = c => p => {
    p.soft(.12, 0, 0, 2.2, .3, 1.02, '#ffffff', { b: .13 }); p.soft(-.46, .22, 0, 1, 1.2, .9, c, { b: .24 }); p.soft(.4, .22, 0, 1.4, .68, .9, c, { b: .3 }); p.ball(.92, .42, 0, .43, '#ffffff', { seg: 10, sy: .7 });
    p.cyl(-.46, 1.38, 0, .36, .08, '#ffffff', { seg: 14 }); p.cyl(-.46, 1.44, 0, .27, .04, INK, { seg: 12 }); for (const x of [-.02, .24, .5]) p.box(x, .9 - Math.max(0, x) * .16, 0, .11, .09, .62, '#ffffff'); for (const s of [-1, 1]) star(p, -.4, .78, s * .45, .27, SUN);
  };
  const hat = (c, band) => p => {
    p.cyl(0, 0, 0, 1.3, .12, c, { seg: 24 }); p.ring(0, .06, 0, 1.28, .09, c, { rx: PI / 2, seg: 24 }); p.cyl(0, .1, 0, .76, .52, c, { seg: 18, r2: .7, flat: 1 }); p.ball(0, .62, 0, .7, c, { seg: 18, sy: .55, flat: 1 }); p.cyl(0, .12, 0, .8, .26, band, { seg: 18, r2: .77 });
    for (let i = 0; i < 6; i++) p.ball(.35 + cos(i * PI / 3) * .2, .34 + sin(i * PI / 3) * .2, .78, .13, '#ffffff', { seg: 7, sz: .6 }); p.ball(.35, .34, .85, .13, '#ff9f43', { seg: 7 });
  };

  // ---------- Gấu Bông: cao gần 4, mặt quay về nam. w: { shirt: màu, shoes: màu, ears: giày đang ở trên tai, hat: [màu, băng], low: mũ sụp xuống mắt }
  const paws = (p, r, z) => { p.ball(0, 0, z, r * .5, FUR2, { seg: 8, sz: .35 }); for (let i = -1; i < 2; i++) p.ball(i * r * .5, r * .62, z - .03, r * .2, FUR2, { seg: 6, sz: .4 }); };
  const teddy = (p, st, w = {}) => {
    if (w.shirt) { p.ball(0, 1.22, 0, .92, FUR, { seg: 16, sz: .95 }); p.ball(0, 1.55, 0, 1.04, w.shirt, { seg: 20, sy: .96, sz: .94 }); p.cyl(0, .86, 0, 1.13, .2, '#ffffff', { seg: 22, r2: 1.1 }); p.cyl(0, 1.05, 0, 1.1, .3, w.shirt, { seg: 22, r2: .99 }); p.ring(0, 2.36, 0, .6, .11, '#ffffff', { rx: PI / 2, seg: 18 }); star(p, 0, 1.72, .98, .44, SUN, { rx: -.12 }); }
    else { p.ball(0, 1.5, 0, .98, FUR, { seg: 18, sy: 1.04, sz: .9 }); p.ball(0, 1.45, .36, .7, FUR2, { seg: 14, sz: .82 }); p.box(0, 1.05, .93, .05, .8, .05, '#a86c3a'); for (const y of [1.2, 1.45, 1.7]) p.box(0, y, .95, .2, .05, .05, '#a86c3a'); }
    p.ball(0, 1.15, -.95, .26, FUR, { seg: 8 });
    for (const s of [-1, 1]) {
      p.part(s * .48, .82, .05, q => { q.cyl(0, -.7, 0, .38, .75, FUR, { seg: 12, r2: .42 }); if (w.shoes && !w.ears) turn(q, 0, -.84, .12, 0, -PI / 2, 0, .82, shoe(w.shoes)); else { q.ball(0, -.56, .22, .38, FUR, { seg: 10, sy: .72, sz: 1.25 }); q.at(0, -.56, .22, 0, r => paws(r, .34, .44)); } }, (g, t) => { g.rotation.x = st.walk ? sin(t * 10) * s * .55 : 0; });
      p.part(s * .74, 2.05, 0, q => turn(q, 0, 0, 0, 0, 0, s * .55, 1, r => { r.cyl(0, -.95, 0, .24, .95, FUR, { seg: 10, r2: .3 }); r.ball(0, -1.05, .02, .33, FUR, { seg: 10 }); r.at(0, -1.07, .02, 0, k => paws(k, .28, .29)); if (w.shirt) { r.cyl(0, -.55, 0, .4, .6, w.shirt, { seg: 14, r2: .36 }); r.cyl(0, -.58, 0, .42, .13, '#ffffff', { seg: 14 }); r.ball(0, .04, 0, .36, w.shirt, { seg: 10 }); } }), (g, t) => { g.rotation.z = st.joy ? s * (1.75 + sin(t * 11) * .25) : st.cold ? s * -.35 + sin(t * 30) * .06 : 0; g.rotation.x = st.walk ? -sin(t * 10) * s * .5 : st.cold ? -.7 : 0; });
    }
    p.part(0, 2.42, 0, q => {
      q.ball(0, .68, 0, .92, FUR, { seg: 18, sy: .92 });
      for (const s of [-1, 1]) {
        if (w.ears) turn(q, s * .8, 2.05, 0, 0, 0, -s * .3, 1, r => turn(r, 0, 0, 0, 0, PI / 2 - s * .45, PI / 2, .92, shoe(w.shoes))); else { q.ball(s * .72, 1.34, -.02, .36, FUR, { seg: 11, sz: .65 }); q.ball(s * .72, 1.34, .15, .22, FUR2, { seg: 8, sz: .6 }); }
        q.ball(s * .34, .82, .8, .13, INK, { seg: 9 }); q.ball(s * .34 + .05, .88, .91, .05, '#ffffff', { seg: 5 }); q.ball(s * .58, .5, .7, .15, '#ff9fb2', { seg: 7, sz: .5 });
      }
      q.ball(0, .48, .74, .37, FUR2, { seg: 12, sy: .78, sz: .72 }); q.ball(0, .62, 1, .14, INK, { seg: 8, sy: .75 }); q.box(0, .38, 1, .05, .16, .04, INK); for (const s of [-1, 1]) q.box(s * .08, .33, 1, .19, .05, .04, INK, { rz: s * .4 });
      if (w.hat) turn(q, 0, w.low ? .72 : 1.2, w.low ? .12 : -.04, w.low ? .1 : -.12, 0, 0, w.low ? 1.2 : 1.02, hat(...w.hat));
    }, (g, t) => { g.rotation.z = st.dizzy ? sin(t * 7) * .22 : st.cold ? sin(t * 34) * .05 : sin(t * 1.8) * .06; g.rotation.y = st.dizzy ? sin(t * 5) * .4 : 0; });
  };

  // ---------- tủ quần áo có mặt cười, hai cánh cửa bật mở
  const closet = (p, st) => {
    const w = '#7ad0c2', d = '#4fae9f'; for (const s of [-1, 1]) for (const z of [-.6, .6]) p.ball(s * 1.3, .2, z, .24, '#ffb35c', { seg: 8 });
    p.box(0, .3, -.72, 3.4, 4, .16, d); for (const s of [-1, 1]) p.box(s * 1.62, .3, 0, .18, 4, 1.6, w); p.box(0, .3, 0, 3.4, .2, 1.6, w); p.box(0, 4.2, 0, 3.4, .2, 1.6, w); p.soft(0, 4.35, 0, 3.9, .38, 2, '#ffb35c', { b: .14 }); p.ball(0, 5, 0, .36, '#ff7aa2', { seg: 10 });
    p.cyl(-1.5, 3.7, 0, .05, 3, '#ffffff', { seg: 6, rz: -PI / 2 }); ['#ff7aa2', SUN, '#8b6cf0', '#7ed957'].forEach((c, i) => p.soft(-1.08 + i * .72, 1.9, -.1, .3, 1.75, .95, c, { b: .1 }));
    for (const s of [-1, 1]) p.part(s * 1.62, .4, .84, q => { q.soft(-s * .8, 0, 0, 1.58, 3.85, .16, w, { b: .06 }); q.box(-s * .8, .25, .08, 1.2, 1.35, .05, '#a5e6da'); q.ball(-s * .78, 2.75, .12, .34, '#ffffff', { seg: 12, sz: .4 }); q.ball(-s * .7, 2.72, .24, .17, INK, { seg: 9, sz: .5 }); q.ball(-s * 1.22, 2.1, .1, .2, '#ff9fb2', { seg: 8, sz: .3 }); q.ball(-s * 1.4, 1.8, .16, .12, SUN, { seg: 8 }); }, g => { g.rotation.y += ((st.open ? s * 2.1 : 0) - g.rotation.y) * .25; });
  };

  // ---------- ông mặt trời, khán giả thú nhỏ
  const sunny = p => { p.part(0, 0, -.2, q => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.cone(sin(a) * 1.75, cos(a) * 1.75, 0, .4, i % 2 ? .75 : 1.1, '#ff9f2e', { seg: 5, rz: -a, flat: 1 }); } }, (g, t) => { g.rotation.z = t * .5; }); p.ball(0, 0, 0, 1.75, '#ffd42e', { seg: 20, sz: .6, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .55, .3, .95, .2, INK, { seg: 9 }); p.ball(s * 1, -.2, .82, .27, '#ff9d5c', { seg: 8, sz: .4 }); } p.raw(new p.T.TorusGeometry(.5, .08, 5, 12, PI), 0, -.1, 1.02, 1, 1, 1, INK, { rz: PI, flat: 1 }); };
  const FAN = [['#ffffff', 'long'], ['#ffb04d', 'tri'], ['#9db4d8', 'big'], ['#6fd04f', 'up'], ['#ff9fbd', 'tri'], ['#ffd84d', ''], ['#b9a0e8', 'long'], ['#a0673c', 'side']];
  const fan = ([c, ear], h) => p => {
    p.ball(0, .6, 0, .55, c, { seg: 10, sy: 1.1 }); p.ball(0, .55, .22, .38, '#fff6e6', { seg: 8 }); p.ball(0, 1.55, 0, .62, c, { seg: 12, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .55, .95, .2, .17, c, { seg: 7, sy: 1.7, rz: s * .8 }); p.ball(s * .24, .1, .3, .2, c, { seg: 7, sy: .6 }); p.ball(s * .23, 1.6, .56, .09, INK, { seg: 7 }); p.ball(s * .4, 1.42, .47, .1, '#ff9fb2', { seg: 6, sz: .5 });
      if (ear === 'long') p.ball(s * .72, 1.3, -.05, .16, c, { seg: 7, sy: 2.8, rz: s * .25 }); if (ear === 'tri') p.cone(s * .56, 1.75, 0, .22, .42, c, { seg: 4, rz: -s * .8 }); if (ear === 'big') p.ball(s * .75, 1.6, -.05, .4, c, { seg: 9, sz: .3 }); if (ear === 'side') p.ball(s * .64, 1.6, 0, .22, c, { seg: 8, sz: .5 }); }
    if (ear === '') p.ball(0, 1.42, .62, .2, '#ff9f43', { seg: 8, sy: .45 }); else p.ball(0, 1.45, .6, .08, INK, { seg: 6 }); p.at(0, 1.95, 0, 0, hat(...h), .55);
  };

  // thẻ dấu chân nằm thấp dưới bệ để không che đồ; đồ lơ lửng, đung đưa
  const steps2 = () => { const e = G.el('div', 'CT-c item', '👣'); e.style.position = 'relative'; e.style.top = '175px'; return { dom: e, y: 2 }; };
  const float = (b, z, s, y = .25) => p => p.part(0, y, z, q => q.at(0, 0, 0, 0, b, s), (g, t) => { g.rotation.y = sin(t * 1.7) * .4; g.position.y = y + .1 + sin(t * 2.6) * .1; });
  const TEES = ['#2f8df0', '#ff5d6e', '#35b45a'], SHOES = ['#f0382e', '#8b5cf0'], HATS = [['#ffcf4a', '#f0382e'], ['#ff8fc0', '#ffffff'], ['#74d3f7', '#ffd23f']];
  const NUM = ['', EN('One shoe.'), EN('Two shoes.'), EN('Three shoes.'), EN('Four shoes.')], NAME = { shirt: EN('A shirt.'), shoe: EN('A shoe.'), hat: EN('A hat.') };

  const T = {
    cold: 'Brr! Gấu Bông lạnh quá, chưa có áo!', shirt: EN('Find the shirt!'), love: EN('I love my shirt!'), closet: 'Ơ, cái tủ đang lắc lư kìa! Con lại xem nhé.', two: EN('Get two shoes!'),
    ears: 'Ha ha! Gấu xỏ giày lên tai kìa!', feet: EN('Shoes go on my feet!'), out: EN("Let's go out!"), sun: 'Ôi, nắng quá! Mình cần mũ thôi.', hats: EN('Find the hats!'), hat: EN('A hat!'),
    low: 'Hi hi! Mũ sụp xuống, Gấu không thấy gì!', you: EN('A hat for you!'), show: EN('Fashion show!'), crowd: 'Các bạn thú cũng đội mũ giống con kìa!',
  };

  C.mission({ id: 'bquanao', kid: 'bean', area: 'kn', skill: 'kn.tuquan', title: 'Nhà tạo mẫu nhí', icon: '👕', giver: 'nhome', levels: 1, total: 3,
    story: h => [`${h} ơi, Gấu Bông muốn ra phố chơi!`, 'Con làm nhà tạo mẫu, mặc đồ cho bạn nhé?'], end: 'Gấu Bông mặc đẹp nhất phố! Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, H = C.blocks.home, Z = C.blocks.plaza, at = (x, z, b = H) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const tee = pick(TEES), kick = pick(SHOES), [h1, h2] = G.shuffle(HATS), wear = {}, st = { cold: 1 };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = (q, anim) => { C.pal.spot = q; C.pal.anim = anim || null; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 2, pitch = .36) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); };
      // Gấu Bông: thay đồ là vẽ lại đúng chỗ đang đứng
      let ted = null; const s0 = at(0, -.5);
      const dress = o => { Object.assign(wear, o); const g = ted && ted.g, q = g ? g.position : { x: s0.x, y: .14, z: s0.z }, n = m.prop(p => teddy(p, st, wear), q.x, q.y - .14, q.z, { sr: 1.5 }); n.y0 = .14; if (g) { n.g.rotation.y = g.rotation.y; ted.remove(); } ted = n; };
      const fly = async (b, a, y0, q, y1, k0, k1, ms = 800, arc = 2.4, spin = 0) => { const r = m.prop(b, a.x, y0, a.z, { s: k0, shadow: false }); await Promise.all([r.move(q.x, y1, q.z, ms, arc), m.tween(ms, u => { r.g.scale.setScalar(k0 + (k1 - k0) * u); r.g.rotation.y = spin * u; })]); G.sfx('pop'); r.remove(); };
      const hop = async (n = 2) => { for (let i = 0; i < n; i++) { await m.tween(300, u => { ted.g.position.y = .14 + sin(u * PI) * .8; }); G.sfx('pop'); } };
      // Gấu đi theo bé, giày kêu chít chít; khán giả nhún nhảy
      let tail = false, last = C.now, beep = 0, side = 0; const jig = [];
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t; jig.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 5 + i * .8)) * .45; }); if (!tail || !ted) return;
        const g = ted.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz); st.walk = d > (st.walk ? 3.4 : 4.2);
        if (d > 25) { g.x = P.x - 3; g.z = P.z; } else if (st.walk) { const s = Math.min(d - 3.2, Math.max(4, (d - 2.6) * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; ted.g.rotation.y = Math.atan2(dx, dz); if (t - beep > .31) { beep = t; side = 1 - side; note(side ? 820 : 640, .08, 'sine', .05, side ? 1150 : 900); } }
        g.y = .14 + (st.walk ? Math.abs(sin(t * 10)) * .22 : 0); ted.g.rotation.z = st.walk ? sin(t * 10) * .07 : 0;
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const settle = async (x, z, b, ms = 700) => { tail = false; st.walk = 1; const g = ted.g, q = at(x, z, b); ted.x = g.position.x; ted.z = g.position.z; ted.y0 = .14; g.rotation.z = 0; if (Math.hypot(q.x - ted.x, q.z - ted.z) > .3) g.rotation.y = Math.atan2(q.x - ted.x, q.z - ted.z); await ted.move(q.x, 0, q.z, ms, .4); g.rotation.y = 0; st.walk = 0; };

      // 1. Gấu run cầm cập: tìm áo
      dress({}); await m.go(at(0, 6), { say: T.cold, icon: '🧸' });
      const w1 = pick(['shoe', 'hat']), GOODS = { shirt: float(shirt(tee), -2.1, 1.1), shoe: float(shoe(kick), -2.1, 1.05), hat: float(hat(...h1), -2.1, 1.05, .5) };
      await m.choose({ key: 'find-shirt', label: 'Find the shirt', at: 'home', shot: { dist: 17, y: 2.1, pitch: .44 }, options: [{ ok: true, ...steps2(), build: GOODS.shirt }, { ok: false, k: w1, ...steps2(), build: GOODS[w1] }], ask: () => { bum(at(7.6, 5)); return m.say(T.shirt); }, explain: o => NAME[o.k] });
      lock(); bum(at(5.4, 1.6)); cam(0, .4, 12); const from = { x: P.x, z: P.z - 1.4 }; await fly(shirt(tee), from, 1.4, { x: s0.x, z: s0.z + .5 }, 1.1, 1.1, 1.05, 900, 2.6, PI * 2); st.cold = 0; dress({ shirt: tee }); st.joy = 1; G.sfx('star'); const j1 = hop(3); j1.catch(() => {}); await m.say(T.love); await j1; st.joy = 0;

      // 2. tủ quần áo rung rinh, mở cửa ra là giày bay tứ tung: lấy một đôi
      const sd = P.x > H.x ? -1 : 1, sc = {}, cx = at(sd * 6.6, -.2), box = m.prop(p => closet(p, sc), cx.x, 9, cx.z, { sr: 2 }); cam(sd * 2.4, .8, 17); await box.move(cx.x, 0, cx.z, 650); G.sfx('pop');
      const rock = t => { box.g.rotation.z = sc.open ? 0 : sin(t * 16) * .06; }; C.W.ticks.add(rock); m.clean(() => C.W.ticks.delete(rock)); free(); await m.go(at(sd * 6.4, 4), { say: T.closet, r: 2.2, icon: '🚪' });
      lock(); bum(at(sd * 2.2, 5.4)); cam(sd * 5.4, .8, 13); await m.nap(250); sc.open = 1; G.sfx('star'); C.jump(); await Promise.all([0, 1, 2, 3].map(async i => { await m.nap(i * 130); const q = at(sd * 6 + (i - 1.5) * 3.6, 4.4 + (i % 2) * 1.6); await fly(shoe(kick), { x: cx.x, z: cx.z + .6 }, 1.8, q, .2, .4, 1, 900, 3.5, PI * 3); }));
      await m.count({ key: 'two-shoes', label: 'Get two shoes', at: 'home', n: 2, spread: 4, item: { icon: '👟', build: float(shoe(kick), 0, .95, .1) }, ask: () => { bum(at(-sd * 7.6, 3.4)); return m.say(T.two); }, explain: g => NUM[g], after: null });
      // Gấu xỏ nhầm giày lên tai, rồi giày nhảy xuống chân
      lock(); bum(at(-sd * 4.6, 4)); await stand(sd * 3.2, 2.6); P.yaw = -sd * PI / 2; cam(0, .5, 11.5, H, 2.4, .26); await Promise.all([-1, 1].map(s => fly(shoe(kick), P, 2, { x: s0.x + s * .8, z: s0.z }, 3.9, .95, .9, 800, 2, PI * 1.5)));
      dress({ shoes: kick, ears: 1 }); st.dizzy = 1; await m.say(T.ears); await m.nap(300); st.dizzy = 0; dress({ shoes: null, ears: 0 }); await Promise.all([-1, 1].map(s => fly(shoe(kick), { x: s0.x + s * .8, z: s0.z }, 3.8, { x: s0.x + s * .5, z: s0.z + .3 }, 0, .9, .82, 600, 1.4, -PI / 2)));
      dress({ shoes: kick }); st.joy = 1; const j2 = hop(3); j2.catch(() => {}); await m.say(T.feet); await j2; st.joy = 0;

      // 3. ra quảng trường: nắng to, tìm hai cái mũ, một cho Gấu, một cho con
      free(); tail = true; await m.go(at(0, 8, Z), { say: T.out, icon: '⛲', r: 4 });
      lock(); bum(at(4.6, 6.4, Z)); cam(0, .5, 17, Z, 3.6, .24); const u0 = at(-6, -4.5, Z), big = m.prop(sunny, u0.x, -3, u0.z, { shadow: false }), up = big.move(u0.x, 6.4, u0.z, 1100); await Promise.all([up, settle(0, .6, Z), stand(-3, 5, Z)]); G.sfx('star'); await m.say(T.sun);
      let k = 0; const got = [h1, h2];
      await m.collect({ key: 'find-hats', label: 'Find the hats', at: 'plaza', spots: G.shuffle([[-7.6, 4.2], [-3.6, 6.6], [3.6, 6.6], [7.6, 4.2]]).map(a => at(...a, Z)), items: [h1, h2].map((h, i) => ({ ok: true, h, i, build: float(hat(...h), 0, 1.05, .5) })).concat(['shirt', 'shoe'].map(n => ({ ok: false, k: n, build: float(n === 'shirt' ? shirt(pick(TEES)) : shoe(kick), 0, .95) }))), ask: () => { bum(at(10.6, 7, Z)); return m.say(T.hats); }, explain: o => NAME[o.k], found: o => { got[k++] = o.h; return m.say(T.hat); } });
      lock(); bum(at(5.4, 1.6, Z)); await stand(-3, 2.6, Z); P.yaw = PI / 2; const tz = at(0, .6, Z); cam(-.8, 1, 11.5, Z, 2.4, .26); await fly(hat(...got[0]), P, 2.4, tz, 3.3, 1, 1.15, 800, 2.4, PI * 2); dress({ hat: got[0], low: 1 }); st.dizzy = 1; await m.say(T.low); st.dizzy = 0; dress({ low: 0 }); G.sfx('star');
      const hot = hop(2); hot.catch(() => {}); m.carry({ build: p => p.at(0, -.32, 0, 0, hat(...got[1]), .82) }); P.yaw = 0; await m.say(T.you); await hot;

      // kết: trải thảm đỏ, thú nhỏ trồi lên xem, con dắt Gấu đi biểu diễn
      cam(0, 3.4, 22, Z, 2.4, .34); bum(at(-10.4, 8.6, Z), 'cheer'); const rug = m.prop(p => { p.soft(0, 0, 0, 21, .12, 4.4, '#e8354f', { b: .05 }); for (const s of [-1, 1]) { p.box(0, .1, s * 2, 21, .05, .18, SUN, { flat: 1 }); for (let i = 0; i < 12; i++) p.ball(-9.9 + i * 1.8, .24, s * 2.35, .2, i % 2 ? '#fff6c0' : SUN, { seg: 7, flat: 1 }); } }, Z.x, 0, Z.z + 5.4, { shadow: false });
      rug.g.scale.x = .01; await Promise.all([m.tween(900, u => { rug.g.scale.x = .01 + .99 * u; }), settle(-9.8, 5, Z, 900), stand(-6.4, 5.4, Z)]);
      await Promise.all(FAN.map(async (f, i) => { await m.nap(i * 90); const q = at((i < 4 ? -1 : 1) * (4.2 + (i % 4) * 1.95), 1.3, Z), r = m.prop(fan(f, got[1]), q.x, -3, q.z); await r.move(q.x, 0, q.z, 450, 1); G.sfx('pop'); jig.push(r); }));
      while (P.frozen) C.freeze(false); tail = true; await m.go(at(7.4, 5.4, Z), { say: T.show, r: 1.8, icon: '⭐' });
      lock(); await Promise.all([settle(-1.7, 5, Z, 1000), stand(1.8, 5.6, Z)]); P.yaw = 0; P.anim = 'cheer'; m.clean(() => { P.anim = 'idle'; }); cam(0, 3.6, 17, Z, 2.4, .3); st.joy = 1; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
      const bits = m.prop(p => { for (let i = 0; i < 60; i++) p.box((i * 37 % 60) / 60 * 20 - 10, (i * 23 % 60) / 60 * 7, (i * 17 % 60) / 60 * 8 - 3, .24, .24, .05, ['#ff5d6e', SUN, '#5fc9f3', '#7ed957', '#b48cff'][i % 5], { rz: i, ry: i * 2, flat: 1 }); }, Z.x, 9, Z.z + 4, { shadow: false }); bits.move(Z.x, -8, Z.z + 4, 6000).then(() => bits.remove()).catch(() => {});
      const twirl = m.tween(1600, u => { ted.g.rotation.y = u * PI * 4; }); twirl.catch(() => {}); await m.say(T.crowd); await twirl; await hop(2); P.anim = 'idle';
    },
    lines: () => [...Object.values(T), ...Object.values(NAME), ...NUM.slice(1)] });
})();

