// ===== Người dân Nhà Ga: Cô Sẻ Bán Vé, Bác Gấu Hành Lý, Bạn Sóc Mê Tàu =====
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', CREAM = '#fff8ea', GOLD = '#ffcf3f', CORAL = '#ff7f6b', MINT = '#7fd6bd', WOOD = '#c98a4b', DA = '#7a4a2c';
  const cl = u => Math.max(0, Math.min(1, u)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, doan = (u, a, b) => sm((u - a) / (b - a));

  // ---------- đồ nghề rời: mỗi món là một p.part gắn vào thân. Lúc đi, lúc nói chuyện thì về chỗ đeo; lúc làm việc thì chạy mềm ra chỗ `dich`.
  // Mỗi món: { nghi: [x,y,z,rx,ry,rz], ve(q), an: chỉ hiện khi làm việc, tay: 1 | -1 lúc nghỉ cầm ở bàn tay trái | phải (x,y,z là độ lệch so với bàn tay) }. m.cam = true: lúc làm việc cũng nằm trong bàn tay đó
  function doNghe(p, ds) {
    const K = { on: -9, t: 0, w: 0, sz: 0, mon: ds.map(d => ({ d, h: null, dich: d.nghi.slice(), cam: false, hien: !d.an })) };
    K.mon.forEach(m => {
      p.part(m.d.nghi[0], m.d.nghi[1], m.d.nghi[2], m.d.ve); const q = p.parts[p.parts.length - 1].q, f = q.mesh;
      q.mesh = function () { const h = f.call(this), r = m.d.nghi; h.rotation.set(r[3], r[4], r[5]); h.userData.K = K; m.h = h; h.visible = !m.d.an; return h; };
    });
    const f = p.mesh; p.mesh = function () { const g = f.call(this); g.children[0].onBeforeRender = () => { const now = C.now || 0; if (now - K.on > .1 && now !== K.t) dat(K, null, now); }; return g; };   // không làm việc thì tự cất đồ
  }
  function dat(K, v, now) {
    const dt = Math.min(.1, Math.max(0, now - K.t)); K.t = now; K.w = v ? Math.min(1, K.w + dt * 3) : Math.max(0, K.w - dt * 4);
    const w = sm(K.w), root = K.mon[0].h.parent && K.mon[0].h.parent.parent; if (!root) return;
    for (const m of K.mon) {
      const h = m.h, a = m.d.nghi, b = m.dich; h.visible = m.d.an ? m.hien && w > .6 : true; let ax = a[0], ay = a[1], az = a[2], k = w;
      if (m.d.tay) { const A = root.children[m.d.tay > 0 ? 4 : 3], x = A.rotation.x, z = A.rotation.z; ax += A.position.x + .74 * sin(z); ay += A.position.y - .74 * cos(z) * cos(x); az -= .74 * cos(z) * sin(x); if (m.cam) k = 0; }
      h.position.set(ax + (b[0] - ax) * k, ay + (b[1] - ay) * k, az + (b[2] - az) * k); h.rotation.set(a[3] + (b[3] - a[3]) * w, a[4] + (b[4] - a[4]) * w, a[5] + (b[5] - a[5]) * w);
    }
    root.position.z = K.sz * w;
  }
  const lay = v => { const c = v.J.body.children; return c[c.length - 1].userData.K; };
  const toi = (K, i, x, y, z, rx, ry, rz) => { const d = K.mon[i].dich; d[0] = x; d[1] = y; d[2] = z; d[3] = rx; d[4] = ry; d[5] = rz; };
  function tay(v, K, s, x, y, z) { const A = s > 0 ? v.J.armL : v.J.armR, dx = x - s * .46, dy = y - 1.42, n = Math.hypot(dx, dy, z) || 1, w = sm(K.w), rz = Math.asin(dx / n), rx = Math.atan2(-z, -dy); A.rotation.z += (rz - A.rotation.z) * w; A.rotation.x += (rx - A.rotation.x) * w; }
  const dau = (v, K, x, y, z) => { const r = v.J.head.rotation, w = sm(K.w); r.x += (x - r.x) * w; r.y += (y - r.y) * w; r.z += (z - r.z) * w; };
  let KINH = null; const kinh = T => KINH || (KINH = new T.RingGeometry(.125, .18, 11));
  const cuc = (p, x, y, z, r, c) => p.box(x, y - r * .8, z, r * 1.6, r * 1.6, r, c, { flat: 1 });                       // cúc áo, chấm nhỏ
  const viec = f => (v, t) => { const K = lay(v), now = C.now || 0; for (const m of K.mon) { const a = m.d.nghi; for (let i = 0; i < 6; i++) m.dich[i] = a[i]; m.cam = !!m.d.tay; m.hien = !m.d.an; } K.sz = 0; f(v, t, K); K.on = now; dat(K, v, now); };

  // ==================== CÔ SẺ BÁN VÉ: nói nhanh, tính nhanh, tay xé vé thoăn thoắt
  const NAU = '#a5623a', NAU2 = '#7d4527', MAY = '#f6e6d0', AO = '#2fa39f';
  const ve1 = (q, x, y, z, c, rz = 0, s = 1) => { q.box(x, y, z, .3 * s, .56 * s, .03, c, { rz, flat: 1 }); q.box(x - sin(rz) * .3 * s, y + cos(rz) * .3 * s, z, .2 * s, .17 * s, .045, CREAM, { rz, flat: 1 }); };
  const se = { kind: 'duck', color: MAY, top: AO, bottom: '#237d7a', sleeve: NAU, shoes: '#ff9f43', s: 1.0,
    extraHead(p) {
      p.ball(0, .72, -.1, .64, NAU, { seg: 9, sy: .84 }); for (const s of [-1, 1]) { p.raw(kinh(p.T), s * .22, .61, .665, 1, 1, 1, '#e8407f', { flat: 1, ry: s * .12 }); p.ball(s * .5, .42, .25, .14, INK, { seg: 5, sy: .9, sz: .8 }); }                    // chỏm nâu, đốm má
      p.ball(0, .2, .46, .19, INK, { seg: 5, sy: .8, sz: .7 }); p.ball(0, .45, .66, .22, '#ffb52e', { seg: 7, sy: .72, sz: 1.1 }); p.cone(0, .45, .84, .13, .24, '#f79a1c', { seg: 7, rx: PI / 2 });          // yếm đen, mỏ ngắn
      p.cyl(0, .9, -.03, .59, .13, CORAL, { seg: 9, r2: .56, open: true }); p.cyl(0, .9, .5, .43, .06, '#ff9a86', { seg: 8 });                                                                       // lưỡi trai che nắng
      p.at(.42, 1.0, .28, .7, q => { q.box(0, -.04, 0, .2, .4, .03, GOLD, { rz: -.3, flat: 1 }); });                                               // vé cài mũ
      for (const s of [-1, 1]) p.cone(s * .07, 1.2, -.15, .07, .3, NAU2, { seg: 4, rz: -s * .5, rx: -.3 });
    },
    extraBody(p) {
      p.ball(0, .98, .35, .33, MAY, { seg: 8, sy: 1.1, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .46, .95, -.16, .2, NAU, { seg: 6, sy: 1.9, sz: 1.5 }); p.cone(s * .46, .62, -.4, .13, .42, NAU2, { seg: 5, rx: PI + .6 }); p.cone(s * .12, 1.36, .4, .1, .18, GOLD, { seg: 6, rz: s * PI / 2 }); }
      p.box(0, .6, -.72, .32, .07, .75, NAU2, { rx: .35 });                                                                               // đuôi
      // cuộn vé to đeo bên hông, thả đuôi vé
      p.cyl(.52, .78, .3, .25, .2, CORAL, { rz: -PI / 2, seg: 8 }); p.cyl(.715, .78, .3, .16, .02, CREAM, { rz: -PI / 2, seg: 7, flat: 1 }); p.box(.74, .74, .3, .03, .09, .09, INK); for (let i = 0; i < 2; i++) p.box(.63, .5 - i * .2, .55, .19, .18, .03, i ? '#ffb3a6' : CORAL, { flat: 1 });
      doNghe(p, [
        { nghi: [-.06, .02, .08, -.1, -.35, .25], tay: -1, ve(q) { [[-.36, CORAL], [-.12, GOLD], [.12, MINT], [.36, '#a9b8ff']].forEach(([a, c], i) => ve1(q, -a * .5, .06, .03 - i * .02, c, -a * -1)); q.box(0, -.24, 0, .44, .5, .18, '#34487f'); q.box(0, -.2, .1, .34, .4, .03, GOLD, { flat: 1 }); q.sign(0, -.18, .125, 'VÉ', { w: .32, h: .32, bg: 'none', fg: '#34487f', board: false }); } },
        { nghi: [0, 1, .7, 0, 0, 0], an: 1, ve(q) { ve1(q, 0, -.1, 0, CORAL); } },
        { nghi: [0, 1.02, -.62, 0, PI, .12], ve(q) { for (const s of [-1, 1]) { q.box(s * .46, -.32, 0, .08, .64, .1, WOOD); q.box(0, s * .3 - .04, 0, 1, .08, .1, WOOD); } for (let i = 0; i < 3; i++) q.box(0, -.185 + i * .17, 0, .88, .03, .03, '#5b6478'); for (let i = 0; i < 3; i++) q.cyl(-.42 + i * .1, -.17, 0, .075, .085, ['#ff5d6c', '#ff5d6c', GOLD][i], { seg: 5, rz: -PI / 2, open: true }); } },
        { nghi: [0, 1.02, -.62, 0, PI, .12], ve(q) { for (let i = 0; i < 4; i++) q.cyl(-.2 + i * .1, 0, 0, .075, .085, i % 2 ? MINT : '#5fb8f3', { seg: 5, rz: -PI / 2, open: true }); } },
        { nghi: [0, 1.02, -.62, 0, PI, .12], ve(q) { for (let i = 0; i < 3; i++) q.cyl(-.05 + i * .1, .17, 0, .075, .085, i % 2 ? '#ff9f43' : GOLD, { seg: 5, rz: -PI / 2, open: true }); } },
      ]);
    } };
  const xeVe = viec((v, t, K) => { K.sz = .4;                                          // xé vé roẹt roẹt, chìa ra cho khách
    const u = (t % 1.9) / 1.9, r = doan(u, .15, .3), d = doan(u, .3, .55), y = 1.12 + r * .18 + d * .2, x = .02 + d * .5, z = .74 + d * .08; K.mon[0].cam = false;
    toi(K, 0, -.2, 1.02, .68, -.35, .1, r * (1 - d) * .15); K.mon[1].hien = u > .12 && u < .93; toi(K, 1, x, y, z, -.15, 0, -.25 * d + sin(t * 13) * .12 * d); tay(v, K, -1, -.3, 1.0, .62); tay(v, K, 1, x + .06, y - .1, z - .06); dau(v, K, .14 - d * .16, d * .2 - .06, sin(t * 3.3) * .07);
  });
  const gayBanTinh = viec((v, t, K) => {                                    // ngồi ghế gảy bàn tính lách cách, lâu lâu gật cái: xong!
    const u = t % 4, xong = doan(u, 3, 3.2) * (1 - doan(u, 3.75, 4)), n = Math.floor(t * 5), a = n % 2 ? .2 : -.05, b = Math.floor(n / 2) % 2 ? .18 : -.12, k = abs(sin(t * 5 * PI));
    K.sz = -1.28; v.g.position.y = sm(K.w) * .2; v.J.legL.rotation.x = v.J.legR.rotation.x = -1.45 * sm(K.w) + sin(t * 4) * .1; v.J.legL.rotation.x += sin(t * 4) * -.2;
    for (let i = 2; i < 5; i++) toi(K, i, i === 3 ? a : i === 4 ? b : 0, 1.08, .8, -.55, 0, 0); K.mon[0].cam = false; toi(K, 0, -.62, .86, .1, 0, -.5, .1);
    tay(v, K, 1, .46, 1.05, .74); tay(v, K, -1, -.2 + b + xong * -.3, 1.2 + k * .1 + xong * .75, .78); dau(v, K, .24 - xong * .34, 0, sin(t * 10) * .03 + xong * .12);
  });
  const demVe = viec((v, t, K) => {                                         // đếm tập vé nhanh như gió, rồi giơ lên khoe đủ rồi
    const u = t % 5, x = doan(u, 3.3, 3.6) * (1 - doan(u, 4.6, 5)), k = sin(t * 17) * (1 - x); K.mon[0].cam = false;
    toi(K, 0, -.16 - x * .42, 1.0 + x * .68, .72 - x * .2, -.3, x * .2, x * .15); tay(v, K, -1, -.24 - x * .4, .95 + x * .7, .64); tay(v, K, 1, .16 + x * .7, 1.3 + k * .1 - x * .2, .72 - x * .4); dau(v, K, .2 - x * .3, -.1, k * .05 + x * .14); v.g.position.y = x * abs(sin(t * 9)) * .14;
  });
  C.npc({ id: 'ntrain1', name: 'Cô Sẻ Bán Vé', block: 'train', at: [14.8, 5.95], face: -.75, areas: ['toan', 'so'], face2: '🎟️', look: se,
    viec: [
      { at: [14.8, 5.95], face: -.75, s: 17, bong: '🎟️', anim: xeVe },
      { at: [13.35, 3], face: -PI / 2, s: 14, bong: '🧮', anim: gayBanTinh },
      { at: [-2.6, 16.3], face: .3, s: 12, bong: '🔢', anim: demVe },
    ],
    hello: ['Chíp chíp! Hai vé thêm ba vé là năm vé, xong!', 'Cô tính nhanh lắm, nhanh hơn cả tàu chạy cơ!', 'Bác Gấu mua một vé mà vali đòi ngồi năm ghế!', 'Hôm nay Sóc hỏi cô tàu đến chưa những mười lần!', 'Thú bông lên tàu thì khỏi mua vé, cô cho ngồi đấy!'],
    helloEn: [C.EN('Tweet tweet! Tickets, please!'), C.EN('One, two, three tickets!'), C.EN('I can count very fast!'), C.EN('Come and see the train!')] });

  // ==================== BÁC GẤU HÀNH LÝ: khoẻ, chậm rãi, hay quên, hay ngủ gật; sau lưng gùi cả chồng vali
  const LONG = '#80533a', XANH = '#3f9460', XANH2 = '#2f7349', RAU = '#efe0cc';
  const vali = (q, x, y, z, w, h, d, c, hinh) => { q.box(x, y, z, w, h, d, c); for (const s of [-1, 1]) q.box(x + s * w * .32, y - .01, z, .09, h + .03, d + .04, DA); if (hinh) for (const s of [-1, 1]) q.sign(x, y + h * .12, z + s * (d / 2 + .035), hinh, { w: h * .78, h: h * .78, bg: 'none', board: false, ry: s < 0 ? PI : 0 }); };
  const CH = [.72, 1.38, 2.0, 2.56], ZT = -1.02;                             // độ cao từng chiếc trong chồng
  const gau = { kind: 'bear', color: LONG, top: XANH, bottom: '#2c4a3a', sleeve: XANH, shoes: '#3a2a20', s: 1.16,
    extraHead(p) {
      for (const s of [-1, 1]) { p.ball(s * .17, .34, .67, .19, RAU, { seg: 6, sy: .55, sz: .6, rz: -s * .3 }); p.box(s * .23, .73, .55, .25, .09, .12, RAU, { rz: -s * .2 }); }
      p.cyl(0, 1.0, .02, .4, .3, XANH, { seg: 10, r2: .37 }); p.cyl(0, 1.03, .02, .42, .09, GOLD, { seg: 10, r2: .41, open: true }); p.box(0, 1.28, .02, .12, .1, .12, GOLD); p.sign(0, 1.08, .44, '🧳', { w: .24, h: .24, bg: 'none', board: false });
    },
    extraBody(p) {
      p.ball(0, .92, .1, .54, XANH, { seg: 9, sy: .86 }); p.cyl(0, .66, .1, .56, .1, DA, { seg: 10, r2: .56, open: true }); p.box(0, .64, .66, .2, .15, .06, GOLD);
      for (const s of [-1, 1]) { for (let i = 0; i < 2; i++) cuc(p, s * .15, .88 + i * .21, [.6, .57][i], .05, GOLD); p.box(s * .3, 1.04, .53, .1, .46, .1, DA, { rx: -.574 }); p.box(s * .42, 1.4, 0, .26, .09, .26, GOLD); }
      p.cone(.1, 1.36, .42, .09, .16, '#ff5d5d', { seg: 6, rz: PI / 2 }); p.cone(-.1, 1.36, .42, .09, .16, '#ff5d5d', { seg: 6, rz: -PI / 2 }); p.ball(0, .62, -.52, .13, LONG, { seg: 5 });
      for (const s of [-1, 1]) { p.box(s * .3, .6, -.62, .08, 1.5, .08, WOOD); p.box(s * .3, .62, -1, .08, .08, .8, WOOD); } p.box(0, .64, ZT, .9, .07, .62, WOOD); p.box(0, 1.9, -.62, .7, .08, .08, WOOD);          // khung gùi
      doNghe(p, [
        { nghi: [0, CH[0], ZT, 0, 0, 0], ve(q) { vali(q, 0, 0, 0, 1.3, .65, .62, '#e8574c', '⭐'); } },
        { nghi: [0, CH[1], ZT, 0, .12, 0], ve(q) { vali(q, 0, 0, 0, 1.1, .61, .58, '#4b9fe0', '🌻'); } },
        { nghi: [0, CH[2], ZT, 0, -.15, 0], ve(q) { vali(q, 0, 0, 0, .92, .55, .54, GOLD, '🚂'); } },
        { nghi: [0, CH[3], ZT, 0, .1, 0], ve(q) { q.cyl(0, 0, 0, .36, .38, '#ff9fc0', { seg: 9, open: true }); q.cyl(0, .3, 0, .39, .13, '#fff0f5', { seg: 9 }); q.box(0, .43, 0, .3, .1, .08, '#ff5d8f', { flat: 1 }); } },
        { nghi: [-.04, 0, 0, 0, PI / 2, 0], tay: -1, ve(q) { vali(q, 0, -.56, 0, .92, .46, .3, '#9b7bea', '🍯'); q.box(0, -.08, 0, .26, .06, .07, DA); for (const s of [-1, 1]) q.box(s * .11, -.12, 0, .05, .1, .07, DA); } },
      ]);
    } };
  // chồng vali nghiêng a (càng lên cao càng lệch), nhún n
  const chong = (K, a, n) => { for (let i = 0; i < 4; i++) { const r = K.mon[i].d.nghi, h = r[1] - CH[0]; toi(K, i, -sin(a) * h * (1 + i * .12), r[1] + n * i, ZT, 0, r[4], a * (.6 + i * .2)); } };
  const chatXe = viec((v, t, K) => {                                        // hai tay nhấc vali lên cao, hây, đặt lên xe đẩy, rồi lại ngắm thấy lệch nên nhấc lại
    const u = t % 6, l = doan(u, .5, 1.5), d = doan(u, 2, 2.7) * (1 - doan(u, 4.6, 5.2)), h = l * (1 - doan(u, 5.2, 6)), run = l * (1 - doan(u, 1.9, 2.1)) * sin(t * 26) * .02; K.mon[4].cam = false; chong(K, sin(t * 2) * .02, 0);
    toi(K, 4, run, 1.28 + h * .5 - d * .28, .78 + d * .16, 0, 0, run * 2); tay(v, K, 1, .34, 1.0 + h * .5 - d * .28, .72); tay(v, K, -1, -.34, 1.0 + h * .5 - d * .28, .72); dau(v, K, .1 - h * .2 + d * .22, 0, d * sin(t * 2.4) * .22); v.g.position.y = h * (1 - d) * .04;
  });
  const lacLu = viec((v, t, K) => {                                         // chồng vali lắc lư, bác nghiêng theo đỡ: ấy ấy ấy!
    const s = sin(t * 2.3), a = s * .3; chong(K, a, abs(cos(t * 2.3)) * .012); v.J.body.rotation.z = -a * .25; tay(v, K, 1, 1.12, 1.5 + s * .3, .2); tay(v, K, -1, -1.12, 1.45 - s * .3, .2); dau(v, K, -.1, s * .3, -a * .5); v.J.legL.rotation.x = Math.max(0, s) * -.45; v.J.legR.rotation.x = Math.max(0, -s) * -.45; v.g.position.y = abs(s) * .04;
  });
  const ngu = viec((v, t, K) => {                                           // ngồi lên vali nghỉ một tí… khò khò, giật mình, lại ngủ
    const u = t % 8, n = doan(u, .6, 2.4) * (1 - doan(u, 7, 7.2)), w = sm(K.w), tho = sin(t * 1.9); K.mon[4].cam = false; toi(K, 4, 0, .62, .06, 0, 0, 0); chong(K, n * tho * .025, 0);
    v.g.position.y = -.07 * w; v.J.legL.rotation.x = v.J.legR.rotation.x = -1.2 * w; v.J.legL.rotation.z = .2 * w; v.J.legR.rotation.z = -.2 * w; tay(v, K, 1, .16, .98, .66); tay(v, K, -1, -.16, .98, .66); dau(v, K, n * (.3 + tho * .06) - (1 - n) * .1, (1 - n) * sin(t * 7) * .35, n * .2); v.J.body.scale.y = 1 + n * tho * .03; if (n > .6 && v.nv) v.nv.nb = t - .06;   // ngủ thì nhắm mắt
  });
  C.npc({ id: 'ntrain2', name: 'Bác Gấu Hành Lý', block: 'train', at: [-11.9, -.7], face: -PI / 2, areas: ['kn', 'toan'], face2: '🧳', look: gau,
    viec: [
      { at: [-11.9, -.7], face: -PI / 2, s: 18, bong: '🧳', anim: chatXe },
      { at: [11.9, 11], face: -.6, s: 14, bong: '😅', anim: lacLu },
      { at: [-12.7, 13], face: .8, s: 16, bong: '💤', anim: ngu },
    ],
    hello: ['Hầy dô! Cho bác đi nhờ nào, vali tới đây!', 'Sao vali nặng thế? À, bác để quên bữa trưa bên trong!', 'Bác vừa ngồi nghỉ tí mà ngủ quên, lỡ cả chuyến tàu!', 'Cô Sẻ đếm vali nhanh quá, bác chưa kịp đặt xuống!', 'Sóc trốn sau chồng vali, nhưng cái đuôi thò ra kìa!'],
    helloEn: [C.EN('Oof! These bags are big!'), C.EN('Up, up, up they go!'), C.EN('Oh dear, where is my lunch?'), C.EN('I need a little nap!')] });

  // ==================== BẠN SÓC MÊ TÀU: đuôi xù to, cờ đuôi nheo, hạt dẻ trong túi yếm
  const CAM = '#d8703a', CAM2 = '#f0985c', KEM = '#ffeeda', BO = '#3d6fc4', DO = '#ee4b40';
  let CO = null; const co = T => CO || (CO = (() => {                        // lá cờ tam giác dài, lượn sóng, vẽ hai mặt; cán ở x = 0
    const g = new T.BufferGeometry(), P = [], n = 5, L = 1.25, H = .36, d = i => { const x = i / n; return [x * L, H * (1 - x) + .004, sin(x * 6) * .07 * Math.min(1, x * 2)]; };
    for (let i = 0; i < n; i++) { const [x, h, z] = d(i), [X, k, Z] = d(i + 1), A = [x, h, z], B = [x, -h, z], D = [X, k, Z], E = [X, -k, Z]; P.push(...B, ...E, ...D, ...B, ...D, ...A, ...B, ...D, ...E, ...B, ...A, ...D); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
  })());
  const soc = { kind: 'cat', color: CAM, top: '#ffffff', bottom: BO, sleeve: '#ffffff', shoes: '#6b4a35', tail: false, s: .96,
    extraHead(p) {
      for (const s of [-1, 1]) { p.ball(s * .27, .36, .46, .21, KEM, { seg: 5, sy: .85, sz: .8 }); p.cone(s * .47, 1.27, 0, .09, .3, '#8a3f1e', { seg: 5, rz: -s * .2 }); p.cone(s * .37, .98, .09, .13, .3, KEM, { seg: 4, rz: -s * .25 }); p.box(s * .055, .15, .69, .095, .16, .05, '#ffffff', { flat: 1 }); p.box(s * .5, .4, .52, .3, .025, .02, '#8a3f1e', { rz: s * .1, flat: 1 }); }
      // mũ thợ máy kẻ sọc, kính bảo hộ gác trên vành
      p.cyl(0, .92, .0, .46, .3, BO, { seg: 10, r2: .5, open: true }); for (let i = -2; i < 3; i++) { const a = i * .55; p.box(sin(a) * .47, .94, cos(a) * .47, .08, .27, .06, CREAM, { ry: a, flat: 1 }); } p.cyl(0, 1.2, 0, .52, .07, '#2f559c', { seg: 8, r2: .42 }); p.cyl(0, .89, .5, .36, .06, '#2f559c', { seg: 7 });
      for (const s of [-1, 1]) { p.cyl(s * .17, 1.07, .43, .15, .1, GOLD, { rx: PI / 2, seg: 7, open: true }); p.cyl(s * .17, 1.07, .53, .11, .02, '#bff0ff', { rx: PI / 2, seg: 6, flat: 1 }); }
    },
    extraBody(p) {
      p.box(0, .72, .4, .56, .52, .16, BO, { rx: -.12 }); for (const s of [-1, 1]) { p.box(s * .24, 1.18, .32, .1, .3, .1, BO, { rx: -.45 }); cuc(p, s * .22, 1.2, .44, .06, GOLD); } p.cyl(0, .53, 0, .56, .29, BO, { seg: 13, r2: .54, open: true }); p.box(0, .68, .5, .34, .2, .08, '#2f559c');
      p.cyl(0, 1.36, 0, .45, .15, DO, { seg: 10, r2: .42, open: true }); p.cone(0, 1.42, .42, .17, .28, DO, { seg: 4, rx: PI - .25 });
      doNghe(p, [
        { nghi: [0, 0, 0, 0, 0, -.42], tay: 1, ve(q) { q.cyl(0, -.24, 0, .04, 1.62, WOOD, { seg: 6 }); q.box(0, 1.36, 0, .13, .13, .13, DO, { ry: .8 }); q.raw(co(q.T), .02, 1.0, 0, 1, 1, 1, GOLD, { flat: 1 }); for (const s of [-1, 1]) q.sign(.29, .76, s * .075, '🚂', { w: .46, h: .46, bg: 'none', board: false }); } },
        { nghi: [0, .84, .53, -.1, 0, 0], ve(q) { q.ball(0, .02, 0, .16, '#c98645', { seg: 6, sy: 1.2 }); q.ball(0, .12, 0, .185, '#7a4a2c', { seg: 6, sy: .6 }); q.box(0, .2, 0, .06, .11, .06, '#7a4a2c'); } },
        { nghi: [0, .6, -.42, 0, 0, 0], ve(q) { [[.02, -.12, .2, CAM], [.2, -.42, .33, CAM], [.62, -.62, .42, CAM], [1.1, -.66, .45, CAM], [1.55, -.78, .4, CAM2], [1.8, -1.1, .29, KEM]].forEach(([y, z, r, c]) => q.ball(0, y, z, r, c, { seg: 6, sz: .9 })); } },
      ]);
    } };
  const co1 = (v, K, x, y, z, rx, rz) => { K.mon[0].cam = true; tay(v, K, 1, x, y, z); toi(K, 0, 0, 0, 0, rx, 0, rz); }, duoi = (K, a) => toi(K, 2, 0, .6, -.42, 0, 0, a);
  const CX = [-1.1, -.75, .1], CZ = [-.1, .5, .72], CQ = [-.6, -.15, .4];   // tay chỉ, mặt quay về từng toa
  const goiTen = viec((v, t, K) => {                                        // chỉ từng toa, đọc tên vanh vách
    const u = t % 6, i = u < 2 ? 0 : u < 4 ? 1 : 2, k = abs(sin(u % 2 * PI)) * (u % 2 < 1 ? 1 : .35); duoi(K, sin(t * 5) * .12);
    co1(v, K, 1.05, 1.5 + k * .3, .3, 0, -.75 + k * .3); tay(v, K, -1, CX[i], 1.55 + k * .12, CZ[i]); dau(v, K, -.05 + k * .08, CQ[i], sin(t * 3) * .06); v.g.position.y = k * .08;
  });
  const lamTau = viec((v, t, K) => {                                        // giả làm đầu tàu: hai tay quay như thanh truyền, chân giậm xình xịch
    const a = t * 6.5, s = sin(a); duoi(K, s * .1); co1(v, K, .62, 1.0 + s * .16, .5 + cos(a) * .22, 0, -.42); tay(v, K, -1, -.62, 1.0 - s * .16, .5 - cos(a) * .22); v.J.legL.rotation.x = Math.max(0, s) * -.75; v.J.legR.rotation.x = Math.max(0, -s) * -.75; v.g.position.y = abs(s) * .07; dau(v, K, -.06, 0, s * .07); v.J.body.rotation.z = s * .04;
  });
  const phatCo = viec((v, t, K) => {                                        // nhảy lên phất cờ chào tàu
    const s = sin(t * 4.4); duoi(K, -s * .16); co1(v, K, .95 + s * .22, 2.1 - s * .1, .25, 0, -.62 - s * .42); tay(v, K, -1, -.95, 1.95 + sin(t * 9) * .15, .2); dau(v, K, -.12, .1, -s * .1); v.g.position.y = abs(sin(t * 4.4)) * .28; v.J.legL.rotation.z = .16; v.J.legR.rotation.z = -.16;
  });
  const gamHat = viec((v, t, K) => {                                        // gặm hạt dẻ tạch tạch, dừng lại ngó quanh xem có ai xin không
    const u = t % 5, n = u < 3.4 ? 1 : 0, r = n * sin(t * 24) * .025, g = doan(u, 3.4, 3.7) * (1 - doan(u, 4.7, 5)); duoi(K, sin(t * 2) * .06); toi(K, 0, .62, .9, .3, 0, 0, -.42); co1(v, K, .72, .95, .3, 0, -.42);
    toi(K, 1, r - g * .1, 1.56 + abs(r) - g * .22, .84, .5, 0, .15); tay(v, K, -1, -.06, 1.5 - g * .22, .8); dau(v, K, .1 - g * .1 + r, g * sin(t * 5) * .7, r);
  });
  C.npc({ id: 'ntrain3', name: 'Bạn Sóc Mê Tàu', block: 'train', at: [11.8, -1.4], face: .5, areas: ['tv', 'kh'], face2: '🐿️', look: soc,
    viec: [
      { at: [11.8, -1.4], face: .5, s: 14, bong: '🚃', anim: goiTen },
      { at: [1.4, 16.3], face: -.4, s: 13, bong: '🚂', anim: lamTau },
      { at: [11.9, 14.9], face: -.6, s: 11, bong: '👋', anim: phatCo },
      { at: [12.9, .1], face: -.5, s: 12, bong: '🌰', anim: gamHat },
    ],
    hello: ['Kia là đầu tàu, toa than, toa khách! Tớ thuộc hết!', 'Xình xịch, tu tu! Tớ là đầu tàu, cậu làm toa nhé!', 'Đuôi tớ quẹt vào toa than, đen sì mất ba ngày!', 'Vali của Bác Gấu cao quá, tớ tưởng toa tàu mới!', 'Cô Sẻ ơi, tàu đến chưa? Ơ, tàu ở đây rồi mà!'],
    helloEn: [C.EN('Choo choo! I love trains!'), C.EN('Look at the big red train!'), C.EN('Wave to the train with me!'), C.EN('My tail is so fluffy!')] });
})();


// ===== Nhân vật vùng Núi Tuyết =====
// ntuyet  Chị Báo Tuyết Lướt Ván (nhân vật chính, cạnh sân đón): kính trượt tuyết, ván sau lưng, đuôi dài thượt.
// ntuyet1 Ông Hải Mã Nấu Cacao: ngà trắng, ria rậm, muôi và cốc, quanh hồ băng và cốc cacao khổng lồ.
// ntuyet2 Chú Hải Ly Tạc Băng: răng cam, đuôi dẹt, đục và búa, quanh lâu đài băng.
// ntuyet3 Bạn Xù Sợ Lạnh: cục lông xanh sống ở núi tuyết mà lại sợ lạnh, quanh chợ và vườn người tuyết.
// ntuyet4 Cô Chồn Soi Bông Tuyết: áo choàng tím, kính lúp to, đếm cánh bông tuyết, quanh rừng gấu ngủ và cối xay gió.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;
  const INK = '#2b2140', W1 = '#ffffff', CREAM = '#fff6e2', SUN = '#ffcb45', CORAL = '#ff7a6b', RED = '#e8564a', SKY = '#5fb8f3', MINT = '#5fd0b5', LILAC = '#b48cff', PINK = '#ff9ec4', ORG = '#ff9f43', WOOD = '#b9774a', WOOD2 = '#8d5836', ICE = '#a5d8f8', STEEL = '#aab6c8';
  const ease = u => (u = max(0, min(1, u))) * u * (3 - 2 * u), up = (u, a, b) => ease((u - a) / (b - a));
  // 0 lúc vừa tới hoặc sắp đi, 1 lúc đang làm
  const vao = (t, n) => { const w = n.viec[n.wi % n.viec.length], con = n.het + n.seed - t, da = (w.s || 9) - con; return ease(min(con / .7, da < 0 ? 1 : da / .7)); };

  // ---------- cọ ít mặt
  const geo = {}, G1 = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const ball = (p, x, y, z, r, c, a = 6, b = 4, o = {}) => p.raw(G1('b' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(G1('d' + (o.n || 6), T => new T.CircleGeometry(1, o.n || 6)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const pipe = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 6, open: 1, ...o });
  const tube = (p, pts, r, c, n = 8, s = 5) => { const T = p.T; return p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, c); };
  // bông tuyết sáu cánh, đứng, mặt hướng +z
  const bong = (p, x, y, z, r, c) => { for (let i = 0; i < 3; i++) p.box(x + sin(i * PI / 3) * r, y - cos(i * PI / 3) * r, z, r * .24, r * 2, r * .14, c, { rz: i * PI / 3, flat: 1 }); };
  // khối gối: hộp thót đỉnh, bóng tròn, 20 tam giác
  const pad = (p, x, y, z, w, h, d, c, o) => p.raw(G1('pad', T => { const P = [], a = [[.47, 0], [.5, .3], [.44, 1]]; for (const [k, v] of a) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(i * k, v, j * k); const I = [8, 11, 10, 8, 10, 9, 0, 1, 2, 0, 2, 3]; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const b = r * 4 + i, e = r * 4 + (i + 1) % 4; I.push(b, b + 4, e, e, b + 4, e + 4); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), x, y, z, w, h, d, c, o);
  const vong = (p, x, y, z, r, k, c, o = {}) => p.raw(G1('v' + (o.n || 8) + '_' + (k / r).toFixed(2), T => new T.TorusGeometry(1, k / r, 3, o.n || 8)), x, y, z, r, r, r, c, o);

  // ---------- đồ nghề: mỗi món là một p.part. 'R', 'L': gắn vào bàn tay (gốc ở vai, tay buông thì chĩa xuống); an: chỉ hiện lúc làm việc
  let dang = null;
  const doNghe = (p, ds) => {
    dang = { p, ds }; for (const d of ds) p.part(...(d.at || [0, 0, 0]), d.ve);
    const f = p.mesh, K = { on: -9, g: null, an: ds.map(d => !!d.an) };
    p.mesh = function () { const g = f.call(this); K.g = this.parts.map(a => a.g); K.g.forEach((h, i) => { h.visible = !K.an[i]; }); g.userData.K = K; g.children[0].onBeforeRender = () => { if ((C.now || 0) - K.on > .12) K.g.forEach((h, i) => { if (K.an[i]) h.visible = false; }); }; return g; };
  };
  const ganTay = () => { const { p, ds } = dang; ds.forEach((d, i) => { if (!d.tay) return; const g = p.parts[i].g, v = g.parent.parent; v.children[d.tay === 'R' ? 3 : 4].add(g); }); };
  // món thứ i hiện ra để làm việc
  const K = v => { const k = v.J.body.userData.K; k.on = C.now || 0; k.g.forEach((h, i) => { if (k.an[i]) h.visible = false; }); return k.g; };
  const tay = (a, x, z) => { a.rotation.x = x; a.rotation.z = z; };

  // ==================== NHÂN VẬT CHÍNH: CHỊ BÁO TUYẾT LƯỚT VÁN
  const LONG = '#dfe5f0', DOM = '#6d7793', AO = '#ff6b4a', AO2 = '#ff9a5c';
  C.npc({ id: 'ntuyet', name: 'Chị Báo Tuyết Lướt Ván', block: 'tuyet', at: [34.6, -5], face: -1.05, areas: ['toan', 'kh'], face2: '🐆',
    hello: ['Chào em! Chị là Báo Tuyết, lướt ván nhanh nhất núi!', 'Đi cáp treo lên đỉnh rồi trượt vèo xuống nhé!', 'Suỵt! Bác gấu trắng đang ngủ trong rừng thông đấy.'],
    helloEn: [EN('Hi! I ride my snowboard fast!'), EN('Welcome to Snow Mountain!'), EN('Whoosh! Down the hill!'), EN('Shh! The big bear is sleeping.')],
    look: { kind: 'duck', color: LONG, top: AO, bottom: '#35508f', sleeve: AO2, shoes: '#35508f', s: 1.12,
      extraHead(p) {
        const y = .56;
        // kính trượt tuyết đẩy lên trán
        p.cyl(0, y + .2, 0, .635, .17, '#35508f', { seg: 16, open: 1, r2: .6, rx: -.12 }); pad(p, 0, y + .16, .5, .86, .32, .2, '#ffffff', { rx: -.3 }); pad(p, 0, y + .2, .57, .72, .22, .16, '#ff9f43', { rx: -.3, top: '#ff5d8f' }); dot(p, -.18, y + .345, .672, .06, '#fff3d6', { rx: -.3, sx: 1.8 });
        // đốm, lông má, ria
        for (const [a, h, r] of [[1.35, .1, .1], [1.75, -.12, .11], [2.2, .12, .12], [2.7, -.1, .12], [PI, .16, .12]]) for (const s of [-1, 1]) if (s > 0 || a < 3) p.at(0, 0, 0, a * s, q => { dot(q, 0, y + h, .617, r, DOM, { rx: -h * 1.4 }); });
        for (const s of [-1, 1]) { ball(p, s * .43, y + .5, 0, .21, LONG, 7, 4, { sz: .6 }); dot(p, s * .43, y + .52, .125, .12, PINK, { n: 7 }); p.cone(s * .53, y - .22, .16, .17, .24, '#f6f8fd', { seg: 5, rz: -s * 2.1 }); for (const k of [-1, 1]) p.box(s * .42, y - .14 + k * .05, .7, .32, .018, .018, DOM, { rz: s * k * .2, ry: s * .3 }); }
        ball(p, 0, y - .12, .62, .27, W1, 8, 4, { sy: .78, sz: 1.05 }); ball(p, 0, y - .01, .9, .1, INK, 6, 3, { sy: .75 });
        for (let i = -1; i < 2; i++) p.cone(i * .11, y + .5, .06, .1, .3 + (i ? 0 : .1), '#f6f8fd', { seg: 4, rz: -i * .35 });
      },
      extraBody(p) {
        // áo phao từng khoanh, khăn xanh, còi, ống đựng bản đồ
        for (const [h, r] of [[.72, .53], [.95, .485], [1.18, .43]]) p.cyl(0, h, 0, r + .05, .15, AO2, { seg: 10, r2: r + .02 }); p.box(0, .7, .5, .07, .72, .1, W1, { rx: -.2 });
        p.cyl(0, 1.38, 0, .46, .2, MINT, { seg: 10, r2: .4, open: 1 }); pad(p, .24, .86, .46, .2, .56, .1, MINT, { rz: .12, rx: -.15 }); p.box(.21, .9, .52, .2, .06, .06, W1, { rz: .12 }); ball(p, -.16, 1.18, .5, .075, SUN);
        // đuôi dài vòng lên, khoanh sẫm
        tube(p, [[0, .62, -.4], [-.3, .4, -.8], [-.95, .42, -1], [-1.35, .95, -.95], [-1.3, 1.6, -.85], [-1, 1.95, -.8]], .17, LONG, 11, 5); for (const [x, h, z] of [[-.62, .37, -.95], [-1.13, .58, -1], [-1.37, 1.05, -.94], [-1.33, 1.45, -.87]]) ball(p, x, h, z, .195, DOM, 6, 3, { sy: .7 }); ball(p, -.96, 1.98, -.8, .23, DOM, 6, 4);
        // ván trượt đeo chéo sau lưng
        p.at(.1, 1.05, -.56, 0, q => { const a = -.5; pad(q, -sin(a) * -.95, -cos(a) * .95, 0, .56, 1.9, .1, SKY, { rz: a }); q.cyl(-.455 * 1, -.84, -.05, .28, .1, SKY, { seg: 8, rx: PI / 2 }); q.cyl(.455, .84, -.05, .28, .1, SUN, { seg: 8, rx: PI / 2 }); bong(q, .12, .22, -.07, .24, W1);  q.box(.3, .5, 0, .5, .16, .13, SUN, { rz: a }); q.box(-.36, -.62, 0, .5, .16, .13, CORAL, { rz: a }); });
      } } });

  // ==================== ÔNG HẢI MÃ NẤU CACAO
  const HM = '#a9745a', HM2 = '#d9a98a', CACAO = '#7a452c';
  const khuay = (v, t, n) => {                                              // khuấy nồi cacao, thỉnh thoảng hít hà
    const k = vao(t, n), g = K(v), J = v.J, a = t * 3.2, u = (t % 7) / 7, hit = up(u, .7, .78) * (1 - up(u, .92, 1)); g[2].visible = k > .3; g[2].scale.setScalar(max(.01, k)); tay(J.armR, k * (-1.02 + sin(a) * .13), -.18 + k * (.42 + cos(a) * .17)); tay(J.armL, -k * .5, .18 + k * .2);
    J.head.rotation.x = k * (.2 - hit * .1); J.head.rotation.z = k * sin(t * 1.6) * .08; J.body.rotation.y = k * sin(a) * .06; J.body.scale.y = 1 + hit * .05;
    g[4].visible = k > .5; const s = (t * .45) % 1; g[4].position.set(sin(t * 1.3) * .1, 1.15 + s * 1.3, 1.02); g[4].scale.setScalar(.35 + sin(s * PI) * .75);
  };
  const tung = (v, t, n) => {                                               // tung kẹo bông lên trời, há miệng đón
    const k = vao(t, n), g = K(v), J = v.J, u = (t % 2.8) / 2.8, bay = min(1, max(0, (u - .22) / .5)), nem = up(u, .1, .26) * (1 - up(u, .4, .7)); tay(J.armL, -k * (.7 + nem * 1.5), .18 + k * .12); tay(J.armR, -k * .25, -.18 - k * .3);
    J.head.rotation.x = -k * .32 * (u < .74 ? up(u, .1, .3) : 1 - up(u, .78, .95)); const nhai = u > .74 ? sin(t * 16) : 0; J.head.rotation.z = nhai * .05 * k; J.body.scale.y = 1 + (u > .74 ? abs(nhai) * .02 : 0);
    g[3].visible = k > .6 && u > .05 && u < .73; const b = bay; g[3].position.set(.5 * (1 - b), 1.3 + (1.92 - 1.3) * b + sin(b * PI) * 1.9, .7 + b * .08); g[3].rotation.x = t * 5;
  };
  const moi = (v, t, n) => {                                                // giơ cốc cao mời mọi người, tay kia gõ muôi
    const k = vao(t, n), J = v.J, s = sin(t * 4); K(v); tay(J.armL, -k * (1.9 + s * .12), .18 + k * .25); tay(J.armR, -k * .5, -.18 - k * (.75 + sin(t * 8) * .25)); J.head.rotation.z = k * s * .1; J.head.rotation.x = -k * .08; v.g.position.y = k * abs(sin(t * 4)) * .1;
  };
  C.npc({ id: 'ntuyet1', name: 'Ông Hải Mã Nấu Cacao', block: 'tuyet', at: [40.2, 20.8], face: -.2, areas: ['toan', 'so'], face2: '☕',
    hello: ['Hô hô! Vào đây uống cacao nóng với ông nào!', 'Cốc cacao to kia ông tắm trong đó hai lần rồi!', 'Bí quyết là khuấy đúng một trăm vòng. Ông đếm nhầm hoài!', 'Bạn Xù uống mười cốc của ông mà vẫn run cầm cập!', 'Coi chừng bộ ria của ông, dính đầy kẹo bông đấy!'],
    helloEn: [EN('Ho ho! Hot cocoa for you!'), EN('Stir, stir, stir!'), EN('Marshmallows are yummy!'), EN('My mustache is sticky!')],
    viec: [{ at: [40.2, 20.8], face: -.25, anim: khuay, s: 17, bong: '🍫' }, { at: [38.2, 14.2], face: -.4, anim: tung, s: 14, bong: '🍡' }, { at: [35.6, 8.6], face: -1, anim: moi, s: 11, bong: '☕' }],
    look: { kind: 'duck', color: HM, top: RED, bottom: '#5b3a2c', sleeve: RED, shoes: '#7a4d38', s: 1.24,
      extraBody(p) {
        ball(p, 0, .98, .08, .6, RED, 9, 5, { sy: .92 }); pad(p, 0, .5, .42, .8, .84, .3, CREAM); p.box(0, .62, .575, .4, .26, .04, '#f0c98e'); p.cyl(0, 1.32, 0, .46, .15, CREAM, { seg: 10, r2: .4, open: 1 }); for (const s of [-1, 1]) p.cone(s * .3, .3, -.55, .24, .5, HM, { seg: 5, rx: -1.8, rz: s * .4 });
        doNghe(p, [
          { tay: 'R', ve(q) { pipe(q, 0, -1.42, .02, .045, .86, WOOD, { seg: 5 }); ball(q, 0, -1.45, .06, .16, WOOD2, 6, 3, { sy: .6 }); } },                                   // muôi
          { tay: 'L', ve(q) { q.cyl(0, -.86, .16, .17, .36, CORAL, { seg: 8, rx: 1.2, r2: .2 }); dot(q, 0, -.72, .505, .18, CACAO, { n: 8, rx: 1.2 - PI / 2 }); vong(q, .24, -.8, .3, .1, .035, CORAL, { n: 6 }); ball(q, -.05, -.72, .52, .08, W1, 5, 3); ball(q, .07, -.76, .51, .06, PINK, 5, 3); } },   // cốc
          { an: 1, at: [0, 0, 1.02], ve(q) { for (let i = 0; i < 3; i++) q.box(cos(i * 2.1) * .32, 0, sin(i * 2.1) * .32, .1, .2, .1, INK); q.cyl(0, .16, 0, .36, .52, '#4c8fe0', { seg: 11, r2: .46, open: 1 }); q.cyl(0, .6, 0, .5, .09, SUN, { seg: 11 }); q.cyl(0, .68, 0, .43, .02, CACAO, { seg: 11, flat: 1 }); for (const s of [-1, 1]) q.box(s * .54, .48, 0, .1, .07, .24, SUN); ball(q, .16, .72, .14, .09, W1, 5, 3); ball(q, -.2, .72, -.02, .08, PINK, 5, 3); for (let i = 0; i < 4; i++) q.cone(cos(i * 1.26) * .16, .02, sin(i * 1.26) * .16, .1, .22, i % 2 ? SUN : ORG, { seg: 4 }); } },   // nồi
          { an: 1, ve(q) { pad(q, 0, -.11, 0, .22, .22, .22, W1); } },
          { an: 1, ve(q) { ball(q, 0, 0, 0, .2, '#fffdf8', 6, 4, { flat: 1 }); ball(q, .16, .14, 0, .14, '#fffdf8', 5, 3, { flat: 1 }); } },
        ]);
      },
      extraHead(p) {
        const y = .56; ganTay();
        for (const s of [-1, 1]) {
          ball(p, s * .155, y - .16, .64, .29, HM2, 8, 5, { sy: .82, sz: .95 }); pipe(p, s * .19, y - .28, .74, .085, .62, W1, { r2: .015, rx: PI - .12, rz: s * .06 });
          for (let i = 0; i < 3; i++) p.cone(s * (.16 + i * .13), y - .02 - i * .02, .86 - i * .07, .1, .42 - i * .05, '#fff3e2', { seg: 4, rz: -s * (1.95 + i * .1), sz: .6 });                                          // ria rậm
          p.box(s * .23, y + .2, .55, .3, .1, .12, '#fff3e2', { rz: -s * .22 }); 
        }
        ball(p, 0, y + .04, .84, .12, INK, 6, 4, { sy: .75 }); ball(p, 0, y - .33, .1, .5, HM, 8, 4, { sy: .5 });
        p.cyl(0, y + .36, -.02, .43, .42, W1, { seg: 10, open: 1 }); ball(p, 0, y + .9, -.02, .52, W1, 9, 5, { sy: .55 }); p.cyl(0, y + .37, -.02, .45, .1, RED, { seg: 10, open: 1 });                    // mũ bếp
      } } });

  // ==================== CHÚ HẢI LY TẠC BĂNG
  const HL = '#8f5a34', HL2 = '#e6bd8d', JEAN = '#4a78c8';
  const duc = (v, t, n) => {                                                // cộc cộc cộc… phủi vụn băng
    const k = vao(t, n), g = K(v), J = v.J, u = t % 5, go = u < 3.6, s = max(0, sin(t * 7)), h = go ? s : 0; g[2].visible = k > .3; g[2].scale.setScalar(max(.01, k)); tay(J.armL, -k * 1.32, .18 - k * .5); tay(J.armR, -k * (1.05 + h * 1.15), -.18 + k * .28); J.body.rotation.x = k * .06; J.head.rotation.x = k * (.1 - h * .08); J.head.rotation.z = k * (go ? .08 : sin(t * 5) * .16);
    g[3].visible = k > .6 && go; const f = (t * 7 / (2 * PI) + .5) % 1; g[3].position.set(.05, 1.15 + sin(f * PI) * .5 - f * .5, .95 + f * .1); g[3].scale.setScalar(.4 + f * 1.3); g[3].rotation.z = Math.floor(t * 7 / (2 * PI)) * 1.3; if (f > .8) g[3].visible = false;
  };
  const ngam = (v, t, n) => {                                               // nghiêng đầu ngắm, giơ đục đo, lùi lại gật gù
    const k = vao(t, n), J = v.J, u = (t % 6) / 6, gat = up(u, .66, .72) * (1 - up(u, .92, 1)); K(v); tay(J.armL, -k * 1.62 * (1 - gat), .18 - k * .3 * (1 - gat)); tay(J.armR, -k * .2, -.18 - k * .35); J.head.rotation.z = k * (1 - gat) * (u < .33 ? .28 : -.28) * up((u * 3) % 1, 0, .25); J.head.rotation.x = k * gat * (.12 + sin(t * 9) * .14); v.g.position.y = k * gat * abs(sin(t * 5)) * .08;
  };
  const danhBong = (v, t, n) => {                                           // lau cho băng sáng loáng, hà hơi rồi lau tiếp
    const k = vao(t, n), g = K(v), J = v.J, a = t * 6, u = (t % 4.5) / 4.5, ha = up(u, .7, .76) * (1 - up(u, .92, 1)); g[2].visible = k > .3; g[2].scale.setScalar(max(.01, k)); g[4].visible = k > .4; tay(J.armL, -k * (1.5 + sin(a) * .22) * (1 - ha * .5), .18 - k * (.25 + cos(a) * .25)); tay(J.armR, 0, -.18 - k * .3); J.body.rotation.x = k * ha * .14; J.head.rotation.x = k * (.06 + ha * .16); J.body.rotation.y = k * cos(a) * .07;
    g[4].position.set(.3 - cos(a) * .2, 1.22 + sin(a) * .16, .86);
  };
  C.npc({ id: 'ntuyet2', name: 'Chú Hải Ly Tạc Băng', block: 'tuyet', at: [-14.4, -23], face: .15, areas: ['ve', 'kn'], face2: '🦫',
    hello: ['Cộc cộc cộc! Chú đang gọi con thiên nga trong tảng băng ra!', 'Lâu đài kia chú gõ từng viên một, mỏi cả răng!', 'Hôm qua chú tạc con thỏ, trời nắng nó thành con ốc.', 'Cô Chồn bảo bông tuyết sáu cánh, nên chú tạc đủ sáu.', 'Đục hỏng thì chú dùng răng. Răng chú không bao giờ hỏng!'],
    helloEn: [EN('Tap, tap, tap! Ice art!'), EN('I made a swan!'), EN('Look at my strong teeth!'), EN('Ice is cold and shiny!')],
    viec: [{ at: [-14.4, -23], face: .15, anim: duc, s: 16, bong: '🔨' }, { at: [-12.8, -39.4], face: .1, anim: danhBong, s: 13, bong: '✨' }, { at: [11.2, -30.6], face: .15, anim: duc, s: 15, bong: '🧊' }, { at: [18.2, -31], face: -1, anim: ngam, s: 12, bong: '🤔' }],
    look: { kind: 'duck', color: HL, top: SUN, bottom: JEAN, sleeve: SUN, shoes: '#5e3a24', s: 1.04,
      extraBody(p) {
        // quần yếm bò, thắt lưng đồ nghề, đuôi dẹt kẻ ô
        p.cyl(0, .5, 0, .575, .42, JEAN, { seg: 14, r2: .5, open: 1 }); pad(p, 0, .74, .4, .62, .5, .14, JEAN, { rx: -.14 }); for (const s of [-1, 1]) { p.box(s * .25, 1.12, .37, .11, .34, .07, JEAN, { rx: -.24 }); ball(p, s * .25, 1.18, .45, .055, SUN, 5, 3); } p.cyl(0, .66, 0, .58, .11, WOOD2, { seg: 12, open: 1 }); p.box(.4, .46, .42, .2, .26, .14, WOOD, { ry: .7 }); p.box(.42, .7, .46, .05, .2, .05, RED, { ry: .7 });
        ball(p, 0, .42, -1.05, .72, '#5b3b28', 10, 5, { sy: .16, sx: .68, rx: .35 }); for (const [x, z] of [[0, -.8], [-.2, -1.05], [.2, -1.05], [0, -1.3]]) p.box(x, .47 + (z + 1.05) * -.36, z, .1, .06, .1, '#8a6246', { rx: .35, ry: PI / 4 });
        doNghe(p, [
          { tay: 'R', ve(q) { q.box(0, -.77, -.28, .07, .07, .74, WOOD); q.cyl(0, -1, .42, .16, .48, '#d98a45', { seg: 8 }); } },    // búa gỗ
          { tay: 'L', ve(q) { pipe(q, 0, -.98, 0, .05, .36, RED); q.box(0, -1.24, 0, .13, .28, .035, STEEL, { top: '#e8eef6' }); } },                     // đục
          { an: 1, at: [0, 0, 1.16], ve(q) { q.box(0, 0, 0, .95, .42, .8, WOOD); q.box(0, .42, 0, 1.05, .08, .9, WOOD2); pad(q, 0, .48, 0, .82, .5, .6, '#8fcdf5', { top: '#eaf8ff' }); ball(q, .02, 1.2, .02, .28, '#b4dff9', 8, 5); for (const s of [-1, 1]) ball(q, s * .12, 1.56, 0, .09, '#d6effd', 5, 3, { sy: 2.4, rz: -s * .15 }); dot(q, 0, 1.22, .3, .035, INK); for (const s of [-1, 1]) dot(q, s * .11, 1.28, .29, .03, INK); } },   // tảng băng đang thành con thỏ
          { an: 1, ve(q) { for (let i = 0; i < 6; i++) q.cone(cos(i * 1.05) * .22, sin(i * 1.05) * .22, .02 * i, .05, .1, i % 2 ? W1 : '#bfe6ff', { seg: 3, rz: i, flat: 1 }); } },
          { an: 1, ve(q) { pad(q, 0, -.1, 0, .3, .26, .1, PINK, { rz: .3 }); } },
        ]);
      },
      extraHead(p) {
        const y = .56; ganTay();
        for (const s of [-1, 1]) { ball(p, s * .125, y - .12, .645, .235, HL2, 8, 4, { sy: .85, sz: 1.12 }); p.box(s * .075, y - .47, .76, .135, .27, .05, '#ffab3d', { top: '#ffd28a' }); ball(p, s * .52, y + .38, -.06, .15, HL, 5, 3, { sz: .6 }); for (const k of [-1, 1]) p.box(s * .46, y - .1 + k * .045, .68, .26, .016, .016, INK, { rz: s * k * .18 }); }
        ball(p, 0, y + .05, .84, .115, INK, 6, 4, { sy: .8 });
        // mũ len đỏ, bút chì cài tai
        p.cyl(0, y + .27, 0, .62, .19, W1, { seg: 12, r2: .57, open: 1 }); ball(p, 0, y + .42, 0, .585, RED, 10, 5, { sy: .72 }); ball(p, 0, y + .88, 0, .15, W1, 5, 3); p.box(.6, y + .12, .12, .07, .07, .56, SUN, { rx: .15 }); p.cone(.6, y + .1, .39, .045, .13, INK, { seg: 4, rx: PI / 2 });
      } } });

  // ==================== BẠN XÙ SỢ LẠNH
  const XU = '#9fd0f5', XU2 = '#c9e6fb', MAT = '#6fa9dd';
  // vòng lông rủ: mỗi chùm hai tam giác, pháp tuyến hướng ra ngoài và lên trên nên lông luôn sáng
  const chum = (p, y, r, h, n, c, lech = 0) => { const g = G1('long', T => { const P = [-1, 0, 0, 1, 0, 0, 0, -.1, .5, 0, -1, .75], N = []; for (let i = 0; i < 4; i++) N.push(P[i * 3] * .3, .4, .86); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex([0, 3, 2, 2, 3, 1]); return g; }); for (let i = 0; i < n; i++) p.at(0, 0, 0, (i + lech) * 2 * PI / n, q => q.raw(g, 0, y, r - .02, r * 3.5 / n, h, .24, c, { flat: 1 })); };
  const thuMu = (v, t, n) => {                                              // thử hết mũ này tới mũ khác, cái nào cũng đội luôn
    const k = vao(t, n), g = K(v), J = v.J, T0 = 2.1, i = Math.floor(t / T0) % 4, u = (t % T0) / T0, dat = up(u, .1, .45), xong = 1 - up(u, .5, .75); tay(J.armR, -k * .3, -.18 - k * (.3 + (i < 3 ? 2.3 * dat * xong : 0))); tay(J.armL, -k * .3, .18 + k * (.3 + (i < 3 ? 2.3 * dat * xong : 0)));
    for (let j = 0; j < 3; j++) { const h = g[1 + j], co = k > .5 && (j < i || (j === i && u > .1)); h.visible = co; if (!co) continue; if (h.parent !== J.head) J.head.add(h); h.position.set(0, 1.08 + j * .3 + (j === i ? (1 - dat) * .9 : 0), 0); h.rotation.z = (j % 2 ? .14 : -.12) + sin(t * 3 + j) * .05; h.rotation.y = j * 1.2; }
    if (i === 3) { J.head.rotation.z = k * sin(t * 13) * .1 * (1 - u); tay(J.armR, -k * .3, -.18 - k * 1.5); tay(J.armL, -k * .3, .18 + k * 1.5); v.g.position.y = k * abs(sin(t * 6)) * .16; } else J.head.rotation.z = k * sin(t * 2) * .06;
  };
  const xuc = (v, t, n) => {                                                // xúc tuyết hất qua vai, tuyết rơi trúng đầu mình
    const k = vao(t, n), g = K(v), J = v.J, u = (t % 2.6) / 2.6, xoc = up(u, 0, .28), hat = up(u, .36, .54), ve = up(u, .72, .98), a = (1 - xoc) * .25 + hat * (1 - ve) * -1.5 + xoc * (1 - hat) * .5 + ve * -.0; g[0].visible = k > .3;
    tay(J.armL, -k * (.95 - a * .5), .18 - k * .25); tay(J.armR, -k * (.75 - a * .5), -.18 + k * .3); g[0].position.set(0, 1 - a * .12, .62); g[0].rotation.set(k * (2.25 + a * .75), 0, 0); J.body.rotation.x = k * (.16 + a * .16); J.head.rotation.x = k * (.1 + a * .12);
    g[4].visible = k > .6 && u > .4 && u < .86; const b = min(1, max(0, (u - .42) / .4)); g[4].position.set(sin(t * 3) * .05, 1 + sin(b * PI * .82) * 2.7, 1.5 - b * 1.35); g[4].scale.setScalar(1 - .3 * b); if (u > .82) { J.head.rotation.z = k * sin(t * 22) * .14; }
  };
  const run = (v, t, n) => {                                                // ôm mình run cầm cập, nhảy lò cò cho ấm
    const k = vao(t, n), J = v.J, u = (t % 5) / 5, nhay = u > .62 ? 1 : 0, r = sin(t * 34) * (1 - nhay); K(v); tay(J.armL, -k * (1.25 - nhay * .3), .18 - k * (.85 - nhay * 1.2)); tay(J.armR, -k * (1.1 - nhay * .3), -.18 + k * (.85 - nhay * 1.2)); J.body.rotation.z = k * r * .025; J.head.rotation.z = k * r * .05; J.head.rotation.x = k * .14 * (1 - nhay);
    v.g.position.y = k * nhay * abs(sin(t * 9)) * .34; J.legL.rotation.x = -k * nhay * max(0, sin(t * 9)) * .6; J.legR.rotation.x = -k * nhay * max(0, -sin(t * 9)) * .6;
  };
  const lan = (v, t, n) => {                                                // lăn cục tuyết qua lại, vuốt cho tròn, áp má vào rồi giật mình vì lạnh
    const k = vao(t, n), g = K(v), J = v.J, u = (t % 6) / 6, ap = up(u, .66, .74) * (1 - up(u, .82, .85)), giat = u > .84 ? 1 - up(u, .86, .98) : 0, s = sin(t * 2.6) * (1 - ap); g[5].visible = k > .3; g[5].scale.setScalar(max(.01, k)); g[5].position.set(0, .62 * k, 1.18 + s * .1); g[5].rotation.x = s * .5;
    tay(J.armL, -k * (1.15 + s * .18 + giat * 1.2), .18 + k * (.05 + giat * .5)); tay(J.armR, -k * (1.15 - s * .18 + giat * 1.2), -.18 - k * (.05 + giat * .5)); J.body.rotation.x = k * (.14 + ap * .16 - giat * .2); J.head.rotation.x = k * (.16 + ap * .24 - giat * .3); J.head.rotation.z = k * (ap * .4 + giat * sin(t * 40) * .1); v.g.position.y = k * giat * .28;
  };
  const mu = (p, c, c2) => { p.cyl(0, 0, 0, .57, .16, c2, { seg: 8, r2: .55, open: 1 }); p.cyl(0, .14, 0, .55, .34, c, { seg: 8, r2: .22, open: 1 }); p.box(0, .36, 0, .26, .26, .26, c2, { ry: .6 }); };
  C.npc({ id: 'ntuyet3', name: 'Bạn Xù Sợ Lạnh', block: 'tuyet', at: [-53.2, 14.4], face: .3, areas: ['tv', 'phonics'], face2: '🥶',
    hello: ['Lạnh… lạnh quá! Tớ sống ở núi tuyết mà sợ lạnh nhất!', 'Ba cái khăn, hai đôi găng mà tớ vẫn run đây này!', 'Tớ hắt xì một cái, tuyết trên cây rơi trúng đầu tớ.', 'Chỉ có cacao của Ông Hải Mã mới làm tớ hết run!', 'Cậu có cái mũ len nào thừa không? Tớ đội thêm!'],
    helloEn: [EN('Brrr! I am so cold!'), EN('I need one more hat!'), EN('Snow is so chilly!'), EN('Can I have a warm hug?')],
    viec: [{ at: [-53.2, 14.4], face: .3, anim: thuMu, s: 17, bong: '🧢' }, { at: [-38.4, 13.6], face: .5, anim: xuc, s: 15, bong: '❄️' }, { at: [-28.4, 26.8], face: .2, anim: run, s: 12, bong: '🥶' }, { at: [-36.6, 30.8], face: .4, anim: lan, s: 16, bong: '⛄' }],
    look: { kind: 'duck', color: XU, top: XU, bottom: XU, sleeve: XU, shoes: MAT, s: 1.22,
      extraBody(p) {
        ball(p, 0, .92, 0, .62, XU, 8, 4, { sy: .92 }); chum(p, .66, .56, .36, 12, XU2); chum(p, .9, .6, .38, 12, XU, .5); chum(p, 1.14, .56, .38, 12, XU2);
        // ba cái khăn chồng lên nhau
        [[RED, 1.2, .56], [SUN, 1.32, .53], ['#4a9d80', 1.44, .5]].forEach(([c, h, r]) => p.cyl(0, h, 0, r + .04, .15, c, { seg: 10, r2: r - .06, open: 1 })); pad(p, .26, .72, .66, .2, .56, .1, RED, { rz: .15 }); pad(p, -.24, .84, .67, .2, .5, .1, SUN, { rz: -.12 }); p.box(.24, .78, .73, .19, .07, .03, W1, { rz: .15 }); p.box(-.22, .9, .74, .19, .07, .03, CORAL, { rz: -.12 });
        doNghe(p, [
          { an: 1, ve(q) { pipe(q, 0, -.35, 0, .05, 1.2, WOOD, { seg: 5 }); q.box(0, -.42, 0, .3, .09, .09, WOOD2); pad(q, 0, .8, .04, .56, .55, .08, RED, { rx: -.12 }); } },
          ...[[CORAL, W1], [LILAC, SUN], [MINT, PINK]].map(([a, b]) => ({ an: 1, ve(q) { mu(q, a, b); } })),                       // ba cái mũ để thử
          { an: 1, ve(q) { ball(q, 0, 0, 0, .27, W1, 6, 4, { sy: .8 }); ball(q, .2, .08, 0, .16, W1, 5, 3); } },
          { an: 1, ve(q) { ball(q, 0, 0, 0, .6, '#dcebf9', 8, 5, { top: W1 }); } },
          { tay: 'R', ve(q) { ball(q, 0, -.72, .02, .24, RED, 6, 4); q.cyl(0, -.58, 0, .19, .12, W1, { seg: 6, open: 1 }); } },
          { tay: 'L', ve(q) { ball(q, 0, -.72, .02, .24, RED, 6, 4); q.cyl(0, -.58, 0, .19, .12, W1, { seg: 6, open: 1 }); } },
        ]);
      },
      extraHead(p) {
        const y = .56; ganTay();
        chum(p, y + .06, .6, .4, 12, XU2, .5); chum(p, y + .3, .56, .4, 11, XU); chum(p, y + .52, .4, .42, 9, XU2, .5);
        // mặt trắng, mắt tròn to, mõm nhỏ, một chiếc răng sữa, sừng bé, mũi đỏ vì lạnh
        ball(p, 0, y - .02, .3, .48, '#f1f9ff', 8, 4, { sy: .86 }); ball(p, 0, y - .13, .7, .25, W1, 7, 4, { sy: .6, sz: .95 }); for (const s of [-1, 1]) { ball(p, s * .19, y + .1, .7, .15, W1, 6, 4, { sz: .5, flat: 1 }); ball(p, s * .17, y + .09, .78, .08, INK, 5, 3, { sz: .5 }); dot(p, s * .17 + .025, y + .12, .825, .025, W1, { n: 4 }); dot(p, s * .36, y - .1, .68, .09, '#ff9fb2', { ry: s * .7 }); p.box(s * .2, y + .28, .69, .2, .05, .06, MAT, { rz: -s * .3 }); p.cone(s * .36, y + .52, .05, .13, .38, '#ffe7b8', { seg: 5, rz: -s * .35 }); ball(p, s * .64, y + .05, 0, .2, PINK, 5, 3, { sx: .6 }); }
        ball(p, 0, y - .03, .93, .085, '#ff5a4f', 5, 3); p.box(0, y - .25, .89, .24, .05, .04, INK); p.box(.06, y - .29, .91, .08, .09, .03, W1);
      } } });

  // ==================== CÔ CHỒN SOI BÔNG TUYẾT
  const CH = '#fffdf8', TIM = '#8a6fe0', TIM2 = '#6a50c0';
  const soi = (v, t, n) => {                                                // bông tuyết đậu trên tay, đưa kính lúp lên soi, mắt to đùng sau kính
    const k = vao(t, n), g = K(v), J = v.J, u = (t % 6) / 6, gan = up(u, .3, .42) * (1 - up(u, .86, .96)); tay(J.armL, -k * 1.25, .18 - k * .25); tay(J.armR, -k * (1 + gan * .52), -.18 + k * (.2 + gan * .35)); J.head.rotation.x = k * (.24 - gan * .1); J.head.rotation.z = k * gan * .14; J.body.rotation.x = k * .05;
    g[2].visible = k > .5; const f = up(u, 0, .24); g[2].position.set(.34 + sin(t * 3) * .2 * (1 - f), 1.38 + (1 - f) * 1.5, .78); g[2].rotation.y = t * (1.2 + (1 - f) * 3); g[3].visible = gan > .9;
  };
  const hung = (v, t, n) => {                                               // nhảy lên hứng bông tuyết đang bay
    const k = vao(t, n), g = K(v), J = v.J, u = (t % 2.4) / 2.4, nh = max(0, sin(min(1, max(0, (u - .3) / .45)) * PI)); tay(J.armL, -k * (1.6 + nh * 1.2), .18 + k * .1); tay(J.armR, -k * .3, -.18 - k * (.4 + nh * .5)); v.g.position.y = k * nh * .75; J.legL.rotation.x = -k * nh * .5; J.legR.rotation.x = k * nh * .5; J.head.rotation.x = -k * .25;
    g[2].visible = k > .5; const a = t * 1.7; g[2].position.set(.35 + sin(a) * .5, 2.75 + cos(a * 1.3) * .22, .85); g[2].rotation.y = t * 3;
  };
  const suyt = (v, t, n) => {                                               // nhón chân, tay lên miệng: suỵt! rồi ngó về phía bác gấu
    const k = vao(t, n), J = v.J, u = (t % 5) / 5, s = up(u, .05, .16) * (1 - up(u, .5, .6)); K(v); tay(J.armL, -k * (.4 + s * 1.75), .18 - k * s * .36); tay(J.armR, -k * .2, -.18 - k * .25); J.head.rotation.x = k * s * .06; J.head.rotation.y = k * (u > .6 ? sin((u - .6) / .4 * PI) * .9 : 0); v.g.position.y = k * (.06 + sin(t * 3) * .05); J.body.rotation.z = k * sin(t * 1.5) * .05;
  };
  const dem = (v, t, n) => {                                                // chỉ từng cánh: một, hai, ba… sáu!
    const k = vao(t, n), g = K(v), J = v.J, u = t % 6.5, i = min(5, Math.floor(u)), a = i * PI / 3, vui = u > 6 ? 1 : 0; g[4].visible = k > .4; g[4].position.set(.55, 1.75, .95); g[4].scale.setScalar(max(.01, k * (1 + vui * .25))); g[4].rotation.z = vui * sin(t * 20) * .2; const nh = abs(sin((u % 1) * PI)) * .08;
    tay(J.armR, -k * (1.55 + cos(a) * .3 + nh), -.18 + k * (.62 + sin(a) * .3)); tay(J.armL, -k * 1.4, .18 + k * .3); J.head.rotation.z = -k * sin(a) * .12; J.head.rotation.x = -k * cos(a) * .1; J.head.rotation.y = k * .3; v.g.position.y = vui * k * .15;
  };
  C.npc({ id: 'ntuyet4', name: 'Cô Chồn Soi Bông Tuyết', block: 'tuyet', at: [22.6, 36], face: .2, areas: ['kh', 'en'], face2: '❄️',
    hello: ['Đứng yên nhé! Có bông tuyết đậu trên mũi con kìa!', 'Bông tuyết nào cũng sáu cánh. Cô đếm mãi rồi!', 'Không bông nào giống hệt bông nào, lạ chưa!', 'Bác gấu ngáy to quá, bông tuyết của cô bay hết!', 'Chú Hải Ly tạc bông tuyết to bằng cái mâm tặng cô.'],
    helloEn: [EN('Look! A tiny snowflake!'), EN('Snowflakes have six arms!'), EN('Shh! Bear is sleeping.'), EN('Catch a snowflake with me!')],
    viec: [{ at: [22.6, 36], face: .2, anim: soi, s: 17, bong: '🔍' }, { at: [30.6, 43], face: .3, anim: suyt, s: 11, bong: '🤫' }, { at: [12.4, 36.2], face: .2, anim: dem, s: 14, bong: '❄️' }, { at: [8.6, 46.9], face: .3, anim: hung, s: 12, bong: '🌨️' }],
    look: { kind: 'duck', color: CH, top: TIM, bottom: TIM2, sleeve: TIM, shoes: '#4b3a86', s: 1.0,
      extraBody(p) {
        // áo choàng xoè viền lông, nút bông tuyết, sổ tay đeo hông, đuôi trắng chóp đen
        p.cyl(0, .34, 0, .72, .62, TIM, { seg: 13, r2: .5 }); p.cyl(0, .3, 0, .76, .14, W1, { seg: 13, r2: .73 }); p.box(0, .42, .63, .14, .92, .06, W1, { rx: -.24 }); for (const h of [.62, .86, 1.1]) ball(p, .12, h, .67 - (h - .4) * .27, .05, SUN, 5, 3); p.cyl(0, 1.32, 0, .47, .2, W1, { seg: 11, r2: .4 }); bong(p, -.26, .92, .52, .12, '#d9ecff');
        p.box(-.6, .56, .3, .12, .42, .34, CORAL, { ry: .3 }); p.box(-.62, .59, .31, .13, .36, .3, CREAM, { ry: .3 }); tube(p, [[0, .5, -.6], [.25, .4, -1.05], [.65, .62, -1.25], [.75, 1.15, -1.2], [.6, 1.55, -1.15]], .13, CH, 8, 5); ball(p, .57, 1.62, -1.14, .2, INK, 7, 5, { sy: 1.4, rz: .25 });
        doNghe(p, [
          { tay: 'R', ve(q) { q.box(0, -.77, .02, .07, .07, .42, WOOD2); vong(q, 0, -.76, .72, .3, .055, SUN, { n: 12, rx: PI / 2 }); q.raw(G1('kinh', T => new T.CircleGeometry(1, 10)), 0, -.76, .72, .28, .28, 1, '#c8ecff', { rx: PI / 2, flat: 1 }); q.raw(G1('kinh', T => new T.CircleGeometry(1, 10)), 0, -.75, .72, .28, .28, 1, '#c8ecff', { rx: -PI / 2, flat: 1 }); } },   // kính lúp
          { an: 1, ve() { } },
          { an: 1, ve(q) { bong(q, 0, 0, 0, .2, '#5fb0f0'); } },
          { an: 1, tay: 'R', ve(q) { for (const [a, b, c, d] of [[-.8, .21, W1, 0], [-.81, .14, '#6a50c0', 0], [-.82, .085, INK, 0], [-.83, .035, W1, .05]]) dot(q, d, a, .73 + d, b, c, { n: 9, rx: PI / 2 }); } },   // con mắt to đùng sau kính
          { an: 1, ve(q) { bong(q, 0, 0, 0, .42, '#5fb0f0'); for (let i = 0; i < 6; i++) q.box(sin(i * PI / 3) * .3, cos(i * PI / 3) * .3 - .06, 0, .12, .12, .05, '#9ed4fa', { flat: 1 }); } },
        ]);
      },
      extraHead(p) {
        const y = .56; ganTay();
        // mõm nhọn hồng, tai tròn nhỏ, mũ nồi tím có bông tuyết, tóc mái
        ball(p, 0, y - .11, .6, .26, W1, 8, 5, { sy: .72, sz: 1.2 }); ball(p, 0, y - .04, .9, .08, '#ff7f9c', 5, 3); for (const s of [-1, 1]) { ball(p, s * .44, y + .42, .02, .2, CH, 6, 4, { sz: .6 }); dot(p, s * .44, y + .43, .13, .11, PINK); for (let i = 0; i < 2; i++) p.box(s * (.31 + i * .05), y + .15 - i * .04, .56 - i * .03, .025, .12, .025, INK, { rz: -s * (.4 + i * .35) }); for (const k of [-1, 1]) p.box(s * .33, y - .12 + k * .04, .78, .28, .015, .015, '#a9a3c4', { rz: s * k * .2 }); }
        ball(p, -.1, y + .56, -.06, .5, TIM, 9, 4, { sy: .4, rz: .22 }); ball(p, -.2, y + .78, -.06, .07, SUN, 5, 3); bong(p, .2, y + .52, .44, .15, W1);
      } } });
})();


// Người Vịnh Biển Xanh: Bác Cá Nóc Gác Đèn đứng cạnh sân đón; bốn người dân:
// Bạn Nhím Biển Đếm Sao (rạn đá, hồ sao biển), Chị Hồng Hạc Bưng Nước (bãi dù, xe trái cây, cầu tàu),
// Chú Mực Sơn Thuyền (bãi thuyền thúng), Cô Cá Ngựa Nuôi Rùa (trại rùa biển)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot, INK = '#2b2140', WHITE = '#ffffff', CREAM = '#fff6e2', SUN = '#ffcb45', WOOD = '#b9804e', RED = '#ee5a4c', TEAL = '#2fb3ac', NAVY = '#2f5f9e';
  const em = (a, b, u) => a + (b - a) * u, kep = u => max(0, min(1, u)), muot = u => { u = kep(u); return u * u * (3 - 2 * u); };
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = hyp(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const kho = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [5, 3] : r < .15 ? [6, 4] : r < .22 ? [8, 5] : r < .4 ? [9, 6] : [13, 8]), g = kho[a + '_' + b] || (kho[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + r + '_' + k + '_' + seg, g = kho[id] || (kho[id] = new p.T.TorusGeometry(r, k, 5, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };
  const que = (p, a, b, r1, r2, c, seg = 5, o = {}) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = hyp(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]), ...o }); };
  const gai = (p, o, d, r, L, w, c, seg = 4) => { const n = hyp(...d), a = d.map((v, i) => o[i] + v / n * r), b = d.map((v, i) => o[i] + v / n * (r + L)); que(p, a, b, w, 0, c, seg); };                    // gai mọc thẳng ra từ tâm o
  const sao = (p, x, y, z, r, c, o = {}) => { const g = kho.sao || (kho.sao = (T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, k = i % 2 ? .46 : 1; s[i ? 'lineTo' : 'moveTo'](cos(a) * k, sin(a) * k); } return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }).translate(0, 0, -.15); })(p.T)); return p.raw(g, x, y, z, r, r, r, c, o); };
  // tự vẽ cả cái đầu: bỏ các mặt của đầu mặc định (giữ đỉnh, vì hệ thống chớp mắt nhớ mắt theo số thứ tự đỉnh). Mắt mới đặt quanh (±.22, .61) để vẫn chớp được
  const dauMoi = p => { p.I.length = 0; return nhe(p); };
  // sửa dáng ngay sau khi khung dựng xong người: fn(gốc), gốc.children = [thân, chân phải, chân trái, tay phải, tay trái, đầu]
  const sua = (p, fn, ve) => p.part(0, 0, 0, q => { ve && ve(nhe(q)); q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); queueMicrotask(() => { const v = g.parent && g.parent.parent; if (v && v.children.length > 5) fn(v, g); }); return g; }; });
  // đồ cầm: s = -1 tay phải, 1 tay trái; gốc ở bàn tay. thang: luôn đứng thẳng dù tay giơ kiểu nào
  const cam = (p, s, ve, thang) => sua(p, (v, g) => { const a = v.children[s < 0 ? 3 : 4]; a.add(g); g.position.set(0, -.7, 0); a.userData.do = g; if (thang) g.children[0].onBeforeRender = () => { g.quaternion.copy(a.quaternion).invert(); }; }, ve);
  const thayHinh = (nhom, ve) => { for (const k of [...nhom.children]) { nhom.remove(k); k.geometry && k.geometry.dispose(); } const p = nhe(new C.Paint()); ve(p); const g = p.mesh(); nhom.add(g); return g; };
  // chỗ làm việc nào cũng gọi bao() trước: khung đặt lại dáng nghỉ thì các khớp thêm của mình cũng về chỗ
  const bao = (v, ve) => { if (v._vinh) return; const f = v.pose; v._vinh = 1; v.pose = (a, t) => { f(a, t); ve(v); }; };

  // ===================== Bác Cá Nóc Gác Đèn: tròn vo, đầy gai mềm, đi đâu cũng xách đèn bão
  const VANG = '#ffcf3f', VANG2 = '#f4a92c';
  C.npc({ id: 'nvinh', name: 'Bác Cá Nóc Gác Đèn', block: 'vinh', at: [13.8, 21.8], face: -.45, areas: ['kh', 'tv'], face2: '🐡',
    hello: ['Chào con! Bác Cá Nóc gác ngọn hải đăng sọc đỏ kia.', 'Bác mà cười to là bụng bác phồng tròn như quả bóng!', 'Đêm xuống, bác thắp đèn cho thuyền thấy đường về nhà.', 'Đi theo lối ván gỗ là tới hồ sao biển đó con.'],
    helloEn: [C.EN('Hello! Welcome to the bay!'), C.EN('My light helps the boats.'), C.EN('Look! I puff up big!')],
    look: { kind: 'duck', color: VANG, top: VANG, bottom: VANG, sleeve: VANG, shoes: NAVY, s: 1.14,
      extraHead(p) {
        dauMoi(p); const O = [0, .52, -.06];
        p.ball(...O, .76, VANG, { q: [13, 7], top: '#ffdd6b' }); p.ball(0, .33, .2, .55, CREAM, { q: [10, 6], sy: .85 });
        for (const s of [-1, 1]) { p.ball(s * .29, .69, .6, .165, WHITE, { q: [8, 5], sy: 1.1 }); p.ball(s * .275, .69, .71, .105, INK, { q: [6, 4] }); p.ball(s * .24, .73, .79, .035, WHITE); p.box(s * .32, .92, .6, .3, .07, .1, VANG2, { rz: s * -.22 }); p.ball(s * .52, .46, .52, .11, '#ff9f8a', { sz: .5 }); }
        vong(p, 0, .42, .75, .12, .062, '#ff8a72', 10); p.ball(0, .42, .74, .1, '#a8434f', { sz: .3 });                                                         // môi chu
        for (const [x, y, z] of [[1, .15, .25], [1, -.35, -.1], [.75, .1, -.75], [.3, -.1, -1], [.35, .55, -.9]]) for (const s of [-1, 1]) gai(p, O, [x * s, y, z], .72, .2, .075, VANG2);
        for (const s of [-1, 1]) p.ball(s * .84, .5, -.04, .24, '#ff9f43', { sx: .8, sz: .28, rz: s * .5 });                                                        // vây má
        p.cyl(0, 1.12, -.08, .56, .2, NAVY, { seg: 11, r2: .6, open: true }); p.cyl(0, 1.3, -.1, .68, .16, WHITE, { seg: 11, r2: .56 }); p.cyl(0, 1.08, .34, .44, .07, INK, { seg: 7, rx: .18 }); sao(p, 0, 1.3, .54, .13, SUN);           // mũ gác đèn
      },
      extraBody(p) {
        p.I.length = 0; nhe(p); const O = [0, .98, 0];
        p.ball(...O, .7, VANG, { q: [13, 7], sy: .93 }); p.ball(0, .9, .27, .5, CREAM, { q: [11, 6], sy: .98 });
        for (const [x, y, z] of [[.8, .1, .62], [1, -.45, .25], [.6, .5, -.8], [.6, -.15, -.85]]) for (const s of [-1, 1]) gai(p, O, [x * s, y, z], .66, .18, .07, VANG2);
        p.ball(0, .9, -.78, .3, '#ff9f43', { sx: .22, sy: 1.1 });
        vong(p, 0, 1.45, .02, .5, .12, RED, 10, { rx: PI / 2 }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; p.ball(cos(a) * .52, 1.45, .02 + sin(a) * .52, .135, WHITE, { q: [5, 4], sy: .95 }); } p.box(.22, .98, .66, .2, .46, .07, RED, { rz: .12, rx: -.12 }); p.box(.22, .98, .66, .21, .12, .08, WHITE, { rz: .12, rx: -.12 });    // khăn sọc
        sua(p, v => { v.children[3].position.x = -.68; v.children[4].position.x = .68; });
        cam(p, -1, q => {                                                                                                                                            // đèn bão
          vong(q, 0, .10, .06, .17, .03, INK, 10); q.cyl(0, -.22, .06, .11, .16, NAVY, { r2: .06, seg: 6 }); q.cyl(0, -.30, .06, .24, .1, NAVY, { r2: .12, seg: 6 }); q.cyl(0, -.64, .06, .17, .35, '#fff3a8', { r2: .2, seg: 6, flat: 1 }); q.ball(0, -.48, .06, .13, '#ff9f43', { sy: 1.3, flat: 1 });
          for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; q.box(cos(a) * .2, -.66, .06 + sin(a) * .2, .035, .4, .035, NAVY); } q.cyl(0, -.76, .06, .25, .12, NAVY, { seg: 6 });
        }, 1);
      } } });

  // ===================== Bạn Nhím Biển Đếm Sao: nhút nhát, đếm mãi không xong
  const TIM = '#5b3c9e', TIM2 = '#8a63d6';
  const nghiN = v => { v.J.body.position.z = v.J.head.position.z = 0; v.J.head.position.y = 1.5; };
  const cui = (v, u) => { const J = v.J; J.body.rotation.x = u * .34; J.head.position.z = u * .42; J.head.position.y = 1.5 - u * .12; };
  const soiSao = (v, t) => { bao(v, nghiN); const J = v.J, u = muot(sin(t * .8) * 1.4 + .6); cui(v, u); tay(J.armR, .22 + sin(t * 1.1) * .2, -.38 + (1 - u) * .3, .8); tay(J.armL, .35, -.8, -.2); J.head.rotation.x = .1 + u * .22; J.head.rotation.y = sin(t * 1.1) * .22; };                 // cúi soi kính lúp
  const demSao = (v, t) => { bao(v, nghiN); const J = v.J, k = t * 1.3 % 5, i = Math.floor(k), h = sin((k % 1) * PI), x = [-.7, -.35, 0, .4, .8][i]; tay(J.armR, x, -.25 + h * .3, .75); tay(J.armL, .3, -.55, .5); J.head.rotation.y = x * .6; J.head.rotation.x = .12; v.g.position.y = h * .12; };          // chỉ từng ngôi sao, mỗi sao nhún một cái
  const ghiSo = (v, t) => { bao(v, nghiN); const J = v.J, u = t * .4 % 1; tay(J.armL, -.12, -.25, .7); tay(J.armR, .42 + sin(t * 11) * .07 * (u < .7 ? 1 : 0), -.24 + sin(t * 7) * .04, .72); J.head.rotation.x = u < .7 ? .26 : -.1; J.head.rotation.y = u < .7 ? .05 : sin(t * 3) * .3; };                    // ghi sổ, ngẩng lên nhìn, lại ghi
  const giatMinh = (v, t) => { bao(v, nghiN); const J = v.J, u = t % 4, g = u > 2.6 ? sin(kep((u - 2.6) / 1.4) * PI) : 0; if (g) { tay(J.armR, -.8, .5 * g, .3); tay(J.armL, .8, .5 * g, .3); v.g.position.y = abs(sin(u * 9)) * .3 * g; J.head.rotation.z = sin(t * 24) * .06; } else { cui(v, .8); tay(J.armR, -.1, -.4, .8); tay(J.armL, .25, -.5, .7); J.head.rotation.x = .3; J.head.rotation.y = sin(t * 1.6) * .3; } };          // ghé nhìn cua rồi giật mình nhảy cẫng
  C.npc({ id: 'nvinh1', name: 'Bạn Nhím Biển Đếm Sao', block: 'vinh', at: [-99.4, 40.6], face: -.95, areas: ['so', 'toan'], face2: '⭐',
    viec: [{ at: [-99.4, 40.6], face: -.95, anim: soiSao, s: 15, bong: '🔍' }, { at: [-111.4, 42.4], face: 1.2, anim: demSao, s: 14, bong: '⭐' }, { at: [-109.4, 49.4], face: 2.6, anim: ghiSo, s: 13, bong: '📝' }, { at: [-106.6, 35.2], face: .3, anim: giatMinh, s: 13, bong: '🦀' }],
    hello: ['Một sao, hai sao, ba sao… ơ, sao vừa bò mất!', 'Tớ nhiều gai thế thôi, chứ tớ hiền khô à!', 'Miệng sao biển nằm ở dưới bụng đấy, lạ chưa!', 'Chú Mực tặng tớ lọ mực để ghi sổ đếm sao.', 'Con cua đi ngang cứ làm tớ đếm lại từ đầu!'],
    helloEn: [C.EN('One star, two stars, three stars!'), C.EN('I count all the sea stars.'), C.EN('Look! A funny little crab!'), C.EN('My spikes are soft. Hello!')],
    look: { kind: 'kid', color: '#cdb0f5', hair: TIM, top: '#ffd23f', bottom: '#3fa9d8', sleeve: '#ffd23f', shoes: '#ff7a6b', s: .94,
      extraHead(p) {
        dauMoi(p); const O = [0, .6, -.1], n = 46;
        p.ball(...O, .68, TIM, { q: [13, 8], sz: .9 });
        for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 1.75, r = Math.sqrt(1 - y * y), a = i * 2.39996, x = cos(a) * r, z = sin(a) * r; if (z > .32 && y < .72) continue; gai(p, O, [x, y, z], .6, .42 + (i % 3) * .1, .085, i % 3 ? TIM2 : TIM); }
        p.ball(0, .5, .16, .5, '#cdb0f5', { q: [14, 9], sx: 1.08, sy: .98, sz: .92 });                                                                          // mặt tròn
        for (const s of [-1, 1]) { p.ball(s * .2, .58, .58, .13, INK, { q: [9, 6], sy: 1.15, sz: .5 }); p.ball(s * .2 + .04, .64, .64, .045, WHITE); p.ball(s * .16, .53, .64, .025, WHITE); p.ball(s * .38, .4, .49, .09, '#ff9fc4', { sz: .4 }); }
        p.box(0, .33, .615, .15, .045, .04, '#7a3f8f'); sao(p, .42, 1.08, .34, .27, '#ff7a5c', { rx: -.5, ry: .45, rz: .2 }); for (const s of [-1, 1]) p.ball(.42 + s * .07 + .03, 1.12, .47, .03, INK);              // bạn sao biển ngồi trên đầu
      },
      extraBody(p) {
        nhe(p); p.ball(0, .8, 0, .52, '#ffd23f', { sy: .72, q: [13, 7] }); for (const y of [.72, .95]) p.cyl(0, y, 0, .53 - (y - .72) * .3, .09, WHITE, { seg: 14, r2: .52 - (y - .72) * .4, open: true });
        for (let i = 0; i < 5; i++) gai(p, [0, .8, 0], [sin(i * .7 - 1.4), -.1 + (i % 2) * .5, -cos(i * .7 - 1.4)], .44, .26, .07, TIM2);                                                          // vài gai chọc thủng áo
        cam(p, -1, q => { q.cyl(0, -.32, 0, .055, .44, '#ff8a3d', { seg: 6 }); q.at(0, -.5, 0, 0, e => { vong(e, 0, 0, 0, .25, .05, '#ff8a3d', 14); e.cyl(0, 0, -.015, .23, .03, '#c9f1ff', { seg: 14, rx: PI / 2, flat: 1 }); e.box(-.09, .06, .03, .05, .13, .01, WHITE, { rz: -.6, flat: 1 }); }); });      // kính lúp
        cam(p, 1, q => { q.box(0, -.12, .16, .42, .05, .52, WOOD); q.box(0, -.075, .16, .36, .02, .44, WHITE, { flat: 1 }); for (let i = 0; i < 3; i++) for (let k = 0; k <= i; k++) sao(q, -.1 + k * .1, -.045, .02 + i * .13, .045, SUN, { rx: -PI / 2 }); });           // bảng ghi sao
      } } });

  // ===================== Chị Hồng Hạc Bưng Nước: chân cao, thích đứng một chân
  const HONG = '#ff8fb3', HONG2 = '#ffb6cd', HONG3 = '#f2608c';
  const nghiH = v => { for (const k of ['legL', 'legR']) { const c = v.J[k].userData.goi; if (c) c.rotation.x = 0; v.J[k].rotation.z = 0; } };
  const co = (v, k, u) => { v.J[k].rotation.x = -u * .95; const c = v.J[k].userData.goi; if (c) c.rotation.x = u * 2.1; };                                         // co một chân lên, gập gối
  const khay = (v, t, k = 0) => tay(v.J.armR, -.62 + k, .62, .42 + sin(t * 2.3) * .06);
  const bungNuoc = (v, t) => { bao(v, nghiH); const J = v.J, u = muot(sin(t * 1.2) * 1.5 + .3); khay(v, t); tay(J.armL, .55, -.5 + u * .55, .35 + u * .5); J.body.rotation.x = u * .1; J.head.rotation.x = u * .16; J.head.rotation.y = sin(t * .7) * .28; };                          // nâng khay cao, tay kia mời
  const motChan = (v, t) => { bao(v, nghiH); const J = v.J, n = .5 - .5 * cos(t * .9); co(v, 'legL', 1); khay(v, t); tay(J.armL, .9, -.12 + sin(t * 1.4) * .14, 0); J.body.rotation.z = sin(t * .9) * .035; J.head.rotation.z = J.body.rotation.z + n * .22; J.head.rotation.x = n * .3; };          // đứng một chân gà gật mà khay vẫn thẳng
  const lacNuoc = (v, t) => { bao(v, nghiH); const J = v.J, u = t % 5, l = u < 3.4 ? sin(t * 17) : 0; khay(v, t); tay(J.armL, -.25, (u < 3.4 ? .1 : .62) + l * .22, .72); J.head.rotation.z = l * .07; J.head.rotation.x = u < 3.4 ? .05 : -.2; v.g.position.y = u < 3.4 ? abs(sin(t * 8.5)) * .05 : 0; };                 // lắc cốc trái cây rồi giơ lên khoe
  const nhayVong = (v, t) => { bao(v, nghiH); const J = v.J, b = t * 1.7 % 2, k = b < 1 ? 'legL' : 'legR', h = sin((b % 1) * PI); co(v, k, h); khay(v, t); tay(J.armL, .8, .1 + sin(t * 3.4) * .4, .2); J.body.rotation.y = sin(t * 1.7 * PI) * .16; J.head.rotation.z = sin(t * 1.7 * PI) * .16; v.g.position.y = h * .16; };         // nhảy lò cò đổi chân
  C.npc({ id: 'nvinh2', name: 'Chị Hồng Hạc Bưng Nước', block: 'vinh', at: [31.6, 20.9], face: PI, areas: ['en', 'toan'], face2: '🦩',
    viec: [{ at: [31.6, 20.9], face: 2.9, anim: bungNuoc, s: 13, bong: '🥥' }, { at: [25, 20.2], face: PI, anim: lacNuoc, s: 13, bong: '🍹' }, { at: [34.8, 34.6], face: .2, anim: nhayVong, s: 12, bong: '🎶' }, { at: [21.6, 56.6], face: .35, anim: motChan, s: 16, bong: '💤' }],
    hello: ['Nước dừa mát lạnh đây! Chị đi một chân vẫn không đổ!', 'Đứng một chân cho chân kia nghỉ, hay chưa nào?', 'Chị hồng thế này là nhờ ăn nhiều tôm đó em.', 'Bác Cá Nóc uống một ngụm là bụng phồng căng luôn!', 'Cô Cá Ngựa ngày nào cũng mua dưa hấu cho rùa.'],
    helloEn: [C.EN('Cold coconut water for you!'), C.EN('I can stand on one leg!'), C.EN('Pink, pink, I love pink!'), C.EN('Are you thirsty? Drink water!')],
    look: { kind: 'duck', color: HONG2, top: HONG, bottom: HONG, sleeve: HONG3, shoes: HONG3, s: .92,
      extraHead(p) {
        dauMoi(p);
        p.ball(0, .56, 0, .62, HONG2, { q: [13, 9], sy: .96 }); p.ball(0, .47, .74, .22, CREAM, { sx: .92, sy: .78, sz: 1.5 }); que(p, [0, .46, .98], [0, .26, 1.2], .15, .05, INK, 7); p.ball(0, .45, .99, .15, INK, { q: [8, 5] });                                           // mỏ to quặp chóp đen
        for (const s of [-1, 1]) { p.ball(s * .22, .66, .5, .16, WHITE, { q: [9, 6] }); p.ball(s * .22, .66, .62, .09, INK, { q: [7, 5] }); p.ball(s * .22 + .03, .7, .69, .03, WHITE); for (const k of [0, 1]) que(p, [s * (.3 + k * .06), .74 - k * .05, .58], [s * (.42 + k * .06), .84 - k * .08, .6], .02, .008, INK, 3); }
        for (let i = 0; i < 3; i++) p.cone((i - 1) * .13, 1.02, -.12 - abs(i - 1) * .05, .1, .42, HONG3, { seg: 5, rz: (1 - i) * .5, rx: -.35 });
        p.cyl(0, .86, .02, .6, .14, WHITE, { seg: 14, r2: .57, open: true }); p.cyl(0, .85, .4, .46, .06, TEAL, { seg: 11, rx: .2 }); p.ball(.5, .98, .16, .1, SUN); for (let i = 0; i < 5; i++) p.ball(.5 + cos(i * 1.257) * .13, .98 + sin(i * 1.257) * .13, .14, .085, '#ff7a5c', { sz: .5 });        // mũ che nắng, hoa cài
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .84, -.06, .58, HONG, { q: [13, 7], sy: .8, sz: 1.12 }); for (const s of [-1, 0, 1]) p.ball(s * .2, .96, -.72, .26, s ? HONG2 : HONG3, { sx: .6, sy: .6, sz: 1.3, rx: .5, ry: s * -.3 });                         // thân bông, đuôi lông
        que(p, [0, 1.2, .02], [0, 1.62, .1], .27, .19, HONG, 9); que(p, [0, 1.6, .1], [0, 2.12, .02], .19, .2, HONG2, 9); vong(p, 0, 1.36, .05, .25, .07, SUN, 9, { rx: PI / 2 + .1 });
        p.box(0, .5, .57, .66, .54, .08, WHITE, { rx: -.05 }); p.box(0, 1.02, .48, .46, .24, .1, WHITE, { rx: -.3 }); p.ball(0, .76, .6, .13, '#ff7a5c', { sz: .4 }); p.ball(0, .88, .6, .07, '#57b84a', { sz: .5 }); p.cyl(0, .88, -.02, .59, .1, TEAL, { seg: 14, open: true, r2: .57 });          // tạp dề có quả dừa cam
        cam(p, -1, q => {                                                                                                                                             // khay nước: hai quả dừa, ly cam
          q.cyl(0, .12, 0, .5, .05, '#cfd8e6', { seg: 14 }); q.cyl(0, .16, 0, .52, .03, WHITE, { seg: 14, open: true });
          for (const [x, z, c] of [[-.22, .08, '#86b552'], [.2, .18, '#8a5a34']]) { q.ball(x, .35, z, .19, c, { q: [9, 6] }); q.cyl(x, .5, z, .1, .03, WHITE, { seg: 8 }); que(q, [x, .5, z], [x + .1, .82, z], .025, .025, x < 0 ? RED : SUN, 4); }
          q.cyl(.02, .17, -.2, .1, .3, '#ffb347', { seg: 8, r2: .13 }); que(q, [.02, .4, -.2], [.12, .7, -.2], .022, .022, TEAL, 4); q.cone(-.06, .5, -.2, .15, .1, HONG3, { seg: 7, rz: .3 });
        }, 1);
        sua(p, v => {                                                                                                                                                // chân dài có đầu gối, cả người đứng cao lên, đầu ngự trên cổ dài
          const c = [...v.children], cao = new window.THREE.Group(); cao.position.y = .58; c[5].children[0].position.y = .46;
          for (const i of [1, 2]) { thayHinh(c[i], q => { q.cyl(0, -.56, 0, .06, .58, HONG3, { seg: 6, r2: .1 }); q.ball(0, -.56, 0, .1, HONG3); }); const g = new window.THREE.Group(), p2 = nhe(new C.Paint()); p2.cyl(0, -.56, 0, .06, .56, HONG3, { seg: 6 }); p2.cyl(0, -.57, .08, .24, .08, '#d9476f', { seg: 5, r2: .14 }); g.add(p2.mesh()); g.position.y = -.56; c[i].add(g); c[i].userData.goi = g; }
          v.add(cao); for (const k of c) cao.add(k);
        });
      } } });

  // ===================== Chú Mực Sơn Thuyền: hay hắt xì ra mực
  const MUC = '#ffd9cf', MUC2 = '#ff9a86', YEM = '#3d74c9', SON = [RED, SUN, TEAL, '#5fb8f3', '#b79be8'];
  const nghiM = () => {};
  const quetSon = (v, t) => { bao(v, nghiM); const J = v.J, u = sin(t * 2.6); tay(J.armR, -.1 + sin(t * .65) * .45, .1 + u * .5, .85); tay(J.armL, .4, -.85, .1); J.head.rotation.x = -u * .16; J.head.rotation.y = -sin(t * .65) * .3; J.body.rotation.y = -sin(t * .65) * .16; };                          // quét lên, quét xuống, lấn dần sang bên
  const chamSon = (v, t) => { bao(v, nghiM); const J = v.J, w = t % 4.4, c = muot(w / .7) * (1 - muot((w - 1.5) / .6)), q = w > 2 ? sin((w - 2) * 5) : 0; tay(J.armL, em(.4, .08, c), -.6, em(.1, .6, c)); tay(J.armR, em(-.1 + q * .5, .3, c), em(.12, -.12, c) + abs(sin(w * 7)) * c * .16, .8); J.head.rotation.x = c * .3; J.head.rotation.y = c * .15 - q * .2; J.body.rotation.y = -q * .1; };         // nhúng cọ vào xô rồi quét ngang
  const hatXi = (v, t) => { bao(v, nghiM); const J = v.J, w = t % 5, a = muot(w / 1.6) * (w < 2.2 ? 1 : 0), b = w > 2.2 ? Math.exp(-(w - 2.2) * 3) : 0; J.head.rotation.x = -a * .38 + b * .55; J.body.rotation.x = -a * .1 + b * .22; v.g.position.y = b * .22; tay(J.armR, -.55 - b * .4, -.5 + a * .55, .5); tay(J.armL, .55 + b * .4, -.6 + a * .3, .3); if (w > 3.4) { J.head.rotation.y = sin(t * 6) * .2; } };                    // há… há… hắt xì!
  const ngamTranh = (v, t) => { bao(v, nghiM); const J = v.J, u = sin(t * .9); tay(J.armR, .12, .25, .85); tay(J.armL, .5, -.72, .1); J.head.rotation.z = u * .24; J.head.rotation.y = .1; v.g.position.y = 0; J.body.rotation.z = u * .05; };                                                          // giơ cọ ngắm, nghiêng đầu bên này bên kia
  C.npc({ id: 'nvinh3', name: 'Chú Mực Sơn Thuyền', block: 'vinh', at: [-73.6, 25.9], face: 0, areas: ['ve', 'kh'], face2: '🦑',
    viec: [{ at: [-73.6, 25.9], face: .05, anim: quetSon, s: 16, bong: '🖌️' }, { at: [-67.6, 26.6], face: .7, anim: chamSon, s: 15, bong: '🎨' }, { at: [-59, 30.2], face: -.95, anim: hatXi, s: 12, bong: '🤧' }, { at: [-60.4, 36.8], face: .45, anim: ngamTranh, s: 12, bong: '⛵' }],
    hello: ['Cẩn thận sơn ướt nhé! Chú vừa quét xong đấy.', 'Chú lỡ hắt xì một cái, cả cái thuyền đen thui!', 'Thuyền nào cũng có hai con mắt để tìm đường về.', 'Bạn Nhím Biển hay sang xin mực của chú lắm.', 'Đỏ trộn với vàng thì ra màu gì, con biết không?'],
    helloEn: [C.EN('Careful! The paint is wet!'), C.EN('Red and yellow make orange!'), C.EN('I paint boats all day.'), C.EN('Achoo! Oh no, black ink!')],
    look: { kind: 'man', color: MUC, hair: MUC, top: WHITE, bottom: YEM, sleeve: WHITE, shoes: MUC2, s: 1.04,
      extraHead(p) {
        dauMoi(p);
        p.ball(0, .56, 0, .63, MUC, { q: [13, 9] }); p.cyl(0, .74, -.06, .66, .5, MUC, { seg: 13, r2: .6, open: true }); p.cyl(0, 1.24, -.06, .6, .5, MUC, { seg: 14, r2: .4, open: true, top: '#ffb5a4' }); p.cyl(0, 1.74, -.06, .4, .52, '#ffb5a4', { seg: 12, r2: .04, open: true, top: MUC2 });            // áo mực cao nhọn
        for (const s of [-1, 1]) { p.cone(s * .3, 1.5, -.08, .36, .62, MUC2, { seg: 4, rz: -s * .85, sz: 1 }); p.ball(s * .26, .62, .56, .165, WHITE, { q: [9, 6], sy: 1.15 }); p.ball(s * .25, .62, .67, .105, INK, { q: [7, 5], sy: 1.15 }); p.ball(s * .22, .67, .75, .035, WHITE); p.ball(s * .45, .4, .45, .1, '#ff9f8a', { sz: .5 }); }
        p.cyl(0, .86, -.06, .7, .17, RED, { seg: 13, r2: .67, open: true }); p.cone(.6, .8, -.3, .13, .36, RED, { seg: 4, rz: -2.2, rx: -.3 }); p.cone(.56, .78, -.42, .12, .34, RED, { seg: 4, rz: -2.7, rx: -.4 });                                        // khăn buộc trán
        [[.34, 1.2, .38, 0], [-.3, 1.42, .34, 1], [.02, 1.66, .34, 2], [-.42, 1.12, .32, 3]].forEach(([x, y, z, k]) => p.ball(x, y, z, .11, SON[k], { sz: .5, q: [7, 4], flat: 1 }));
        for (const s of [-1, 0, 1]) p.box(s * .06, s ? .37 : .35, .62, .08, .04, .05, '#a8434f', { rz: s * .5 });
        for (const s of [-1, 1]) que(p, [s * .16, .2, .52], [s * .3, -.02, .62], .075, .03, MUC2, 5);                                                                      // hai xúc tu con như ria mép
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .48, 0, .57, .5, YEM, { seg: 14, r2: .5 }); p.soft(0, .84, .4, .56, .44, .12, YEM, { b: .05, rx: -.16 }); for (const s of [-1, 1]) { p.box(s * .24, 1.16, .36, .11, .34, .07, YEM, { rx: -.25 }); p.ball(s * .22, 1.22, .45, .055, SUN); }
        [[-.2, .72, .53, 0], [.18, .62, .56, 1], [.05, 1.02, .5, 2], [-.3, .98, .45, 4], [.36, .84, .42, 3]].forEach(([x, y, z, k]) => p.ball(x, y, z, .075, SON[k], { sz: .45, flat: 1 }));
        for (let i = 0; i < 7; i++) { const a = PI / 2 + (i - 3) * .62 + PI, x = cos(a), z = sin(a); que(p, [x * .4, .56, z * .4], [x * .72, .3, z * .72], .13, .09, MUC, 5); que(p, [x * .72, .32, z * .72], [x * .98, .42, z * .98], .09, .03, MUC2, 5); }                      // chùm xúc tu xoè sau lưng
        cam(p, -1, q => { q.cyl(0, -.36, 0, .045, .66, WOOD, { seg: 6 }); q.cyl(0, -.44, 0, .1, .14, '#cfd8e6', { seg: 7 }); q.soft(0, -.7, 0, .26, .32, .14, RED, { b: .05 }); });
        cam(p, 1, q => { vong(q, 0, -.12, 0, .2, .022, INK, 10); q.cyl(0, -.56, 0, .2, .4, '#cfd8e6', { seg: 10, r2: .25 }); q.cyl(0, -.2, 0, .24, .03, RED, { seg: 10, flat: 1 }); q.box(.12, -.42, .2, .09, .24, .06, RED); q.box(-.03, -.34, .235, .08, .14, .05, RED); }, 1);
      } } });

  // ===================== Cô Cá Ngựa Nuôi Rùa: không có chân, đứng bằng đuôi cuộn, nhún nhẹ như đang bơi
  const CAM = '#ffa63d', CAM2 = '#ffd08a', SAN = '#ff6f61';
  const noi = (v, t) => { v.g.position.y = .1 + sin(t * 2.1) * .07; };
  const nemRau = (v, t) => { bao(v, nghiM); noi(v, t); const J = v.J, w = t * .55 % 1, u = w < .4 ? muot(w / .4) : 1 - muot((w - .4) / .25); tay(J.armR, em(-.2, .15, u), em(-.75, .35, u), em(.1, .85, u)); tay(J.armL, .4, -.55, .5); J.head.rotation.x = .14 - u * .2; J.head.rotation.y = sin(t * .8) * .25; J.body.rotation.y = u * .14; };      // vung tay ném rau cho rùa con
  const coMai = (v, t) => { bao(v, nghiM); noi(v, t); const J = v.J, s = sin(t * 6); tay(J.armR, -.05 + s * .42, .3 + sin(t * .9) * .35, .8); tay(J.armL, .35, -.7, .35); J.body.rotation.y = -s * .1; J.head.rotation.x = -.12 - sin(t * .9) * .12; J.head.rotation.z = s * .05; };                              // kì mai rùa mẹ xoèn xoẹt
  const kheKe = (v, t) => { bao(v, nghiM); noi(v, t); const J = v.J, a = sin(t * 1.5); tay(J.armR, -.35 - abs(a) * .3, .05 + a * .3, .6); tay(J.armL, .35 + abs(a) * .3, .05 - a * .3, .6); J.head.rotation.y = a * .16; J.head.rotation.x = sin(t * 5) * .06; };                                                            // kể chuyện cho rùa mẹ nghe
  const ruNgu = (v, t) => { bao(v, nghiM); noi(v, t); const J = v.J, a = sin(t * 1.3); tay(J.armR, .28, -.35, .7); tay(J.armL, -.2, -.28, .72); J.body.rotation.z = a * .1; J.head.rotation.z = a * .2; J.head.rotation.x = .16; v.g.position.x = 0; };                                                                      // khoanh tay đung đưa ru rùa con ngủ
  C.npc({ id: 'nvinh4', name: 'Cô Cá Ngựa Nuôi Rùa', block: 'vinh', at: [104.4, -13.2], face: -2.3, areas: ['tv', 'kn'], face2: '🐢',
    viec: [{ at: [104.4, -13.2], face: -2.3, anim: nemRau, s: 14, bong: '🥬' }, { at: [112.6, -11.9], face: 2.9, anim: coMai, s: 16, bong: '🧼' }, { at: [107.4, -17.4], face: 1.45, anim: kheKe, s: 13, bong: '📖' }, { at: [91.4, -12], face: 3, anim: ruNgu, s: 14, bong: '💤' }],
    hello: ['Suỵt! Các bé rùa vừa ăn no, đang ngủ trưa.', 'Cô tắm cho rùa mẹ to thế này, mỏi cả tay!', 'Lớn lên, rùa bơi ra biển rồi lại về bãi cát này.', 'Con nhớ nhặt rác, kẻo rùa ăn nhầm là đau bụng đấy.', 'Chị Hồng Hạc cho rùa dưa hấu, rùa thích mê luôn!'],
    helloEn: [C.EN('Shh! The baby turtles are sleeping.'), C.EN('Wash, wash, wash! Clean turtle!'), C.EN('Baby turtles love the sea.'), C.EN('Slow and steady, little turtle.')],
    look: { kind: 'duck', color: CAM, top: CAM, bottom: CAM, sleeve: CAM, shoes: CAM, s: 1.1,
      extraHead(p) {
        dauMoi(p);
        p.ball(0, .56, 0, .62, CAM, { q: [13, 9], sy: .96 }); que(p, [0, .44, .45], [0, .38, 1.12], .17, .095, CAM2, 8); que(p, [0, .38, 1.1], [0, .372, 1.2], .1, .15, SAN, 8); p.ball(0, .372, 1.19, .12, '#8f3645', { sz: .2 });                                                              // mõm ống dài
        for (const s of [-1, 1]) { p.ball(s * .27, .67, .47, .165, WHITE, { q: [9, 6] }); p.ball(s * .27, .67, .58, .1, INK, { q: [7, 5] }); p.ball(s * .27 + .035, .72, .66, .034, WHITE); p.ball(s * .43, .42, .42, .11, '#ff8f7a', { sz: .5 }); que(p, [s * .36, .8, .5], [s * .48, .9, .52], .022, .008, INK, 3); p.ball(s * .66, .5, -.08, .25, SAN, { sx: .4, sz: .8, sy: .9, ry: s * .5 }); for (let k = 0; k < 3; k++) gai(p, [s * .6, .5, -.1], [s, (k - 1) * .7, -.5], .12, .24, .06, CAM2); }
        [[0, .5, .3, 0], [-.16, .44, .22, .45], [-.32, .4, .1, .9], [-.45, .34, -.1, 1.4]].forEach(([z, h, y, r], i) => p.cone(0, 1.0 + y * .4, z, .14, h, i % 2 ? CAM2 : SAN, { seg: 5, rx: -r })); for (const s of [-1, 1]) p.cone(s * .2, 1.0, -.04, .11, .34, CAM2, { seg: 5, rz: -s * .5 });                         // vương miện san hô
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .96, .14, .42, CAM2, { q: [11, 7], sy: 1.12 }); for (const y of [.62, .82, 1.02, 1.22]) p.cyl(0, y, 0, .555 - abs(y - .85) * .25, .06, '#f08a2a', { seg: 14, r2: .545 - abs(y - .85) * .25, open: true });
        for (let i = 0; i < 4; i++) p.cone(0, 1.2 - i * .17, -.42, .16, .4 - abs(i - 1.2) * .06, i % 2 ? CAM2 : SAN, { seg: 4, rx: -1.7 - i * .12, sz: 1, flat: 1 });                                                                          // vây lưng
        const P = [[0, .62, -.02, .5], [0, .4, -.06, .4], [0, .25, .1, .28], [0, .19, .38, .21], [0, .26, .64, .17], [0, .47, .74, .14], [0, .63, .6, .11], [0, .57, .44, .08], [0, .46, .48, .05]]; for (let i = 0; i < P.length - 1; i++) que(p, P[i], P[i + 1], P[i][3], P[i + 1][3], i % 2 ? CAM2 : CAM, 7, { flat: 1, open: false });          // đuôi cuộn
        p.soft(0, .7, .58, .62, .5, .1, TEAL, { b: .04, rx: -.06 }); for (const s of [-1, 1]) que(p, [s * .26, 1.17, .56], [s * .2, 1.5, .3], .04, .04, TEAL, 4); p.ball(0, .97, .64, .14, '#4fa67a', { sy: .8, sz: .5 }); p.ball(.17, .95, .64, .07, '#a6d68c', { sz: .6 }); for (const s of [-1, 1]) p.ball(s * .1, .86, .64, .045, '#a6d68c');              // tạp dề hình rùa
        sua(p, v => { for (const i of [1, 2]) thayHinh(v.children[i], () => {}); });
        cam(p, -1, q => { q.box(0, -.14, .06, .4, .12, .26, WOOD); for (let i = 0; i < 6; i++) q.box(-.14 + (i % 3) * .14, -.26, -.01 + ((i / 3) | 0) * .13, .09, .13, .09, CREAM); q.ball(.12, -.24, .16, .09, WHITE); q.ball(-.1, -.27, .12, .11, '#d8f4ff'); });               // bàn chải bọt
        cam(p, 1, q => { vong(q, 0, -.12, 0, .22, .022, INK, 10); q.cyl(0, -.58, 0, .21, .42, '#5fb8f3', { seg: 10, r2: .27 }); q.cyl(0, -.36, 0, .262, .06, WHITE, { seg: 10, open: true }); for (let i = 0; i < 4; i++) q.ball(cos(i * 1.6) * .12, -.13 + (i % 2) * .06, sin(i * 1.6) * .12, .14, i % 2 ? '#8fd66a' : '#5fb84e', { sy: .8 }); }, 1);        // xô rau
      } } });
})();


// Anh Sư Tử Bờm Xù, giữ thú: mũ lưỡi trai có dấu chân, bờm to, túi chuối đeo chéo, chùm chìa khoá, chổi sau lưng
(function () {
  const PI = Math.PI, GREEN = '#2fa894', MANE = '#d2691e', MANE2 = '#e98a35', INK = '#2b2140';
  G.CITY.npc({ id: 'nzoo', name: 'Anh Sư Tử Bờm Xù', block: 'zoo', at: [13.2, 2.6], face: -.7, areas: ['en', 'kh'], face2: '🦁',
    hello: ['Gừ gừ! Chào con, anh Bờm Xù đây!', 'Con chui qua bụng hươu cao cổ chưa?', 'Các bạn thú đang đợi con đó!'],
    look: { kind: 'lion', top: '#f3dca6', bottom: '#8a6a3f', belly: '#f3dca6', sleeve: '#f3dca6', shoes: '#7a4a2b', s: 1.14,
      extraBody(p) {
        // áo gi lê xanh, thắt lưng, khăn đỏ
        const T = p.T; p.raw(new T.CylinderGeometry(.42, .555, .72, 16, 1, true, .42, 2 * PI - .84).translate(0, .36, 0), 0, .82, 0, 1, 1, 1, GREEN);
        p.cyl(0, .74, 0, .56, .13, '#7a4a2b', { seg: 16 }); p.soft(0, .73, .55, .2, .16, .07, '#ffd23f', { b: .03 });
        p.cyl(0, 1.4, 0, .52, .18, '#ff5d5d', { r2: .42, seg: 16 }); p.cone(0, 1.45, .4, .2, .36, '#ff5d5d', { seg: 4, rx: PI, top: '#ff5d5d', flat: 1 });
        // chùm chìa khoá
        p.ring(.34, .62, .52, .11, .025, '#ffd23f', { seg: 10 }); for (const s of [-1, 1]) p.box(.34 + s * .06, .34, .54, .05, .2, .04, s < 0 ? '#ffd23f' : '#cfd8e6', { rz: s * .2 });
        // túi đeo chéo đựng chuối
        for (let i = 0; i < 7; i++) p.box(-.36 + i * .11, .86 + i * .085, .55 - Math.abs(i - 3) * .015 - i * .012, .15, .1, .05, '#a8643a', { rz: .65 });
        p.soft(-.56, .42, .3, .5, .46, .34, '#c47a45', { b: .1, ry: -.5 }); p.soft(-.6, .66, .34, .54, .2, .36, '#a8643a', { b: .07, ry: -.5 }); for (let i = 0; i < 3; i++) p.ball(-.68 + i * .13, .95, .28 + i * .04, .075, '#ffd84d', { seg: 6, sy: 2.6, rz: .4 - i * .4 });
        // chổi sau lưng
        p.at(0, 1.05, -.6, 0, q => { q.cyl(.72, -.8, 0, .055, 2, '#d79a58', { seg: 6, rz: .7 }); q.cone(-.86, .86, 0, .34, .7, '#ffd766', { seg: 8, rz: .7 + PI, r2: .1 }); });
        p.ball(0, 1.1, -1.12, .22, MANE, { seg: 8, sy: 1.2 });
      },
      extraHead(p) {
        const y = .56;
        // bờm xù từng lọn hai màu
        for (let i = 0; i < 15; i++) { const a = -PI / 2 + (i + .5) * 2 * PI / 15; if (Math.sin(a) > .72) continue; p.ball(Math.cos(a) * .8, y + Math.sin(a) * .8, -.12, .27, i % 2 ? MANE : MANE2, { seg: 7, sz: .9 }); }
        for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .45, y - .1 + Math.sin(i * 1.257) * .45, -.62, .3, i % 2 ? MANE : MANE2, { seg: 7 });
        for (const s of [-1, 1]) {
          p.ball(s * .74, y + .62, .02, .25, '#ffc04d', { seg: 9, sz: .6 }); p.ball(s * .74, y + .62, .12, .15, '#ffb3a0', { seg: 7, sz: .6 });
          p.ball(s * .13, y - .17, .62, .16, '#fff3df', { seg: 8, sy: .8, sz: .7 }); for (let i = 0; i < 2; i++) p.box(s * .36, y - .12 - i * .08, .62, .26, .022, .022, INK, { rz: s * (.12 - i * .25), ry: -s * .3 });
          p.box(s * .23, y + .24, .58, .2, .05, .05, MANE, { rz: s * .2 });
        }
        p.ball(0, y - .06, .74, .1, '#7a3b1d', { seg: 8, sy: .75 });
        // mũ lưỡi trai
        p.ball(0, y + .42, -.02, .74, GREEN, { seg: 16, sy: .72 }); p.cyl(0, y + .37, -.02, .765, .1, '#ffd23f', { seg: 20 }); p.ball(0, y + .36, .72, .56, '#24877a', { seg: 14, sy: .1, sz: .82, rx: .2 }); p.ball(0, y + .96, -.02, .09, '#ffd23f', { seg: 6 });
        p.ball(0, y + .63, .62, .13, '#fff3df', { seg: 8, sz: .5 }); for (let i = -1; i < 2; i++) p.ball(i * .13, y + .8 - Math.abs(i) * .04, .55, .06, '#fff3df', { seg: 6, sz: .6 });
      } } });
})();


// Người dân Sở Thú: Chị Hà Mã Tắm Bùn (mặc luôn cái bồn bùn, vòng hoa), Bạn Khỉ Chụp Ảnh (máy ảnh to, lè lưỡi trêu), Bác Tê Giác Dọn Chuồng (xẻng, ủng vàng, khăn quấn đầu)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, INK = '#2b2140';
  const ease = u => (u = max(0, min(1, u))) * u * (3 - 2 * u);
  // đồ nghề là p.part vẽ trong thân, dựng xong thì gắn vào tay (gốc ở bàn tay), nên tay đi tới đâu đồ theo tới đó
  const cam = (q, i, ten) => { const g = q.parts[i].g, tay = g.parent.parent.children[ten === 'R' ? 3 : 4]; tay.add(g); tay.userData.do = g; };
  // mỗi hình, trước khi `anim` chỉnh lại, đồ nghề về đúng bàn tay: bé tới gần giữa chừng, vẫy hay nói chuyện thì đồ không lơ lửng
  const them = C.addNpc; C.addNpc = def => {
    const n = them(def); if (!/^nzoo[123]$/.test(def.id)) return n; const v = n.v, pose = v.pose, a = v.J.armR.userData.do, b = v.J.armL.userData.do, x = a.position.x, y = a.position.y, z = a.position.z;
    v.pose = (anim, t) => { pose(anim, t); a.position.set(x, y, z); a.rotation.set(0, 0, 0); if (b) b.visible = true; }; return n;
  };
  // 0 lúc vừa tới hoặc sắp đi, 1 lúc đang làm: để tay và đồ trở về dáng cầm trước khi đi
  const vao = (t, n) => { const w = n.viec[n.wi % n.viec.length], con = n.het + n.seed - t, da = (w.s || 9) - con; return ease(min(con / .7, da < 0 ? 1 : da / .7)); };
  // cọ ít mặt: mỗi người dân chỉ còn khoảng 700 tới 950 tam giác cho phần riêng
  const geo = {}, G1 = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const ball = (p, x, y, z, r, c, a = 5, b = 3, o = {}) => p.raw(G1('b' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(G1('d' + (o.n || 6), T => new T.CircleGeometry(1, o.n || 6)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const quad = (p, x, y, z, w, h, c, o = {}) => p.raw(G1('q', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const pipe = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 6, open: 1, ...o });
  const hop = (p, x, y, z, w, h, d, c, o = {}) => p.raw(G1('h', T => new T.BoxGeometry(1, 1, 1)), x, y, z, w, h, d, c, o);
  const tube = (p, pts, r, color, n, s) => { const T = p.T; return p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, color, { flat: 1 }); };

  // =================== Chị Hà Mã Tắm Bùn
  const HM = '#a98bc4', HM2 = '#c3a8dc', MUD = '#8a5a3c', MUD2 = '#a06c48', TUB = '#d9924f', TUB2 = '#b9703a', SUIT = '#ffd84d', HOA = ['#ff7aa2', '#ffffff', '#ff9f43', '#ffe04a', '#ff5d8f'];
  let qa = null;
  const ky = (v, t, n) => {                                              // cọ lưng cọ má
    const k = vao(t, n), J = v.J, s = sin(t * 7); J.armR.rotation.z = -.18 - k * (.62 + s * .07); J.armR.rotation.x = k * s * .16;
    J.armL.rotation.x = -k * (.5 + .4 * sin(t * 3.5)); J.armL.rotation.z = .18 + k * .25; J.head.rotation.z = k * (.12 + s * .05); J.body.rotation.y = k * sin(t * 3.5) * .16;
  };
  const coCay = (v, t, n) => {                                           // cọ lưng vào thân cây, nhún lên nhún xuống
    const k = vao(t, n), J = v.J, s = sin(t * 5); v.g.position.y = k * .13 * (1 + s); J.body.rotation.z = k * sin(t * 2.5) * .07; J.head.rotation.x = -k * .16; J.head.rotation.z = k * sin(t * 2.5) * .12;
    J.armL.rotation.z = .18 + k * (.75 + s * .15); J.armR.rotation.z = -.18 - k * (.2 + s * .1); J.legL.rotation.x = k * s * .15; J.legR.rotation.x = -k * s * .15;
  };
  const kietHoa = (v, t, n) => {                                         // với tay hái hoa rồi cài lên vòng
    const k = vao(t, n), J = v.J, u = (t % 3.6) / 3.6, len = ease((u - .3) / .25) * (1 - ease((u - .8) / .2)), J2 = 1 - len; if (J.armL.userData.do) J.armL.userData.do.visible = false;
    J.armL.rotation.x = -k * (.95 * J2 + 2.75 * len); J.armL.rotation.z = .18 + k * len * .02; J.body.rotation.x = k * J2 * .1; J.head.rotation.x = k * (J2 * .2 - len * .08); J.head.rotation.z = -k * len * .14;
  };
  const hungNuoc = (v, t, n) => {                                        // giơ tay hứng nước voi phun
    const k = vao(t, n), J = v.J, s = sin(t * 6); J.armL.rotation.z = .18 + k * (2.2 + s * .22); J.armR.rotation.z = -.18 - k * (.9 + s * .12); J.head.rotation.x = -k * .2; J.head.rotation.z = k * sin(t * 3) * .1; v.g.position.y = k * abs(sin(t * 3)) * .16;
  };
  C.npc({ id: 'nzoo1', name: 'Chị Hà Mã Tắm Bùn', block: 'zoo', at: [-7.6, -2.2], areas: ['kh', 'en'], face2: '🦛',
    hello: ['Tõm! Chị Hà Mã đây. Bùn mát rượi, em ơi!', 'Chị đi đâu cũng mang bồn tắm theo đó.', 'Bạn Khỉ chụp đúng lúc chị ngáp. Miệng chị to như cái hang!', 'Bác Tê Giác tưởng chị là đống bùn, suýt xúc chị luôn!', 'Vòng hoa này chị tự kết. Ong cứ bay theo chị hoài!'],
    helloEn: [EN('Splash! I love mud!'), EN('My mud bath is so cool!'), EN('Do you like my flowers?'), EN('Monkey took my picture!')],
    viec: [{ at: [-7.6, -2.2], face: -2.7, anim: hungNuoc, s: 11, bong: '💦' }, { at: [-12.5, 1.7], face: PI / 2, anim: coCay, s: 12, bong: '🌴' }, { at: [-14, 10.7], face: 0, anim: kietHoa, s: 14, bong: '🌸' }, { at: [-12.7, 5.2], face: .5, anim: ky, s: 14, bong: '🛁' }],
    // kind 'duck' là cái đầu trơn nhẹ nhất: mỏ nằm gọn trong mõm, tai và mõm vẽ riêng
    look: { kind: 'duck', color: HM, top: SUIT, bottom: SUIT, sleeve: HM, shoes: '#8f70ad', s: 1.18,
      extraBody(p) {
        qa = p; const T = p.T;
        ball(p, 0, 1.05, 0, .55, SUIT, 9, 5, { sy: .85 }); for (const [a, y] of [[-.42, 1.3], [.02, 1.2], [.45, 1.32], [2.7, 1.25], [3.6, 1.25]]) dot(p, sin(a) * .53, y, cos(a) * .53, .075, '#ff7aa2', { ry: a, rx: 0, n: 5 });
        // bồn gỗ đầy bùn đeo ngang bụng, hai dây đeo vai
        p.cyl(0, .4, 0, .8, .54, TUB, { r2: .96, seg: 14, open: 1 }); p.raw(new T.CircleGeometry(.81, 12).rotateX(PI / 2), 0, .4, 0, 1, 1, 1, TUB2, { flat: 1 }); for (let i = 0; i < 8; i++) { const a = (i + .5) * PI / 4; p.at(0, 0, 0, a, q => quad(q, 0, .68, .895, .035, .5, TUB2, { rx: .29 })); }
        p.cyl(0, .5, 0, .845, .08, '#cfd8e6', { r2: .87, seg: 14, open: 1 }); p.cyl(0, .86, 0, .98, .11, TUB2, { r2: 1, seg: 14, open: 1 }); p.raw(new T.RingGeometry(.9, 1.005, 14, 1).rotateX(-PI / 2), 0, .97, 0, 1, 1, 1, '#e8a968', { flat: 1 }); p.raw(new T.CircleGeometry(.95, 14).rotateX(-PI / 2), 0, .9, 0, 1, 1, 1, MUD, { flat: 1 });
        for (const [x, z, r] of [[-.6, .4, .15], [.6, -.42, .16]]) ball(p, x, .9, z, r, MUD2, 6, 3, { sy: .6 });
        for (const [a, y, r] of [[.12, .82, .12], [.2, .64, .08], [-.95, .8, .13], [2.6, .8, .14], [3.7, .76, .12]]) p.at(0, 0, 0, a, q => dot(q, 0, y - .04, 0.815 + (y - .44) * .296, r, MUD, { rx: .29, sy: 1.4 }));
        for (const s of [-1, 1]) for (const z of [-1, 1]) hop(p, s * .27, 1.24, z * .58, .11, .74, .05, '#ff7a6b', { rx: -z * .72 });
        // vịt cao su nổi trên bùn
        ball(p, .34, 1.02, .64, .16, '#ffe04a', 6, 3, { sy: .8, sz: 1.2 }); ball(p, .34, 1.19, .72, .115, '#ffe04a', 6, 4); p.cone(.34, 1.17, .8, .055, .12, '#ff8a3d', { seg: 4, rx: PI / 2, open: 1 }); for (const s of [-1, 1]) dot(p, .34 + s * .06, 1.225, .825, .022, INK, { n: 4 });
        // cọ tắm cán dài (tay phải), vốc bùn (tay trái)
        p.part(0, -.7, 0, q => { pipe(q, .06, -.1, 0, .045, .95, '#f0c078', { rz: .5, seg: 5 }); hop(q, -.42, .84, 0, .2, .52, .3, '#ff7a6b', { rz: .5 }); hop(q, -.27, .92, 0, .17, .46, .26, '#ffffff', { rz: .5 }); });
        p.part(0, -.7, 0, q => ball(q, 0, -.02, 0, .22, MUD, 6, 3));
      },
      extraHead(p) {
        const y = .56; cam(qa, 0, 'R'); cam(qa, 1, 'L');
        ball(p, 0, y - .25, .47, .56, HM2, 12, 7, { sy: .56, sz: .9 }); for (const s of [-1, 1]) {
          ball(p, s * .22, y - .05, .78, .13, HM2, 5, 3); dot(p, s * .22, y - .02, .905, .055, '#6f5590', { rx: -.3 }); hop(p, s * .2, y - .43, .84, .12, .14, .06, '#ffffff'); dot(p, s * .43, y - .2, .8, .09, '#ff8fb0', { ry: s * .6 });
          ball(p, s * .45, y + .5, 0, .19, HM, 6, 3, { sz: .6 }); dot(p, s * .45, y + .5, .12, .11, '#ffb3cf'); for (let i = 0; i < 2; i++) quad(p, s * (.29 + i * .06), y + .16 - i * .03, .605 - i * .03, .025, .11, INK, { rz: -s * (.4 + i * .4) });
        }
        tube(p, [[-.36, y - .36, .83], [-.18, y - .42, .93], [.18, y - .42, .93], [.36, y - .36, .83]], .02, '#6f5590', 5, 3);
        dot(p, -.4, y + .22, .485, .12, MUD, { ry: -.7, rx: -.25 }); dot(p, .3, y - .16, .905, .09, MUD, { ry: .35, rx: -.2 }); dot(p, .2, y + .05, -.595, .17, MUD, { ry: PI - .33 });
        // vòng hoa
        p.cyl(0, y + .33, 0, .57, .12, '#4aa84e', { r2: .53, seg: 11, open: 1 });
        for (let i = 0; i < 10; i++) p.at(0, 0, 0, i * PI / 5, q => { q.raw(G1('hoa', T => { const P = [0, 0, .12], I = []; for (let k = 0; k < 10; k++) { const a = k * PI / 5, r = k % 2 ? .62 : 1; P.push(sin(a) * r, cos(a) * r, 0); I.push(0, 1 + (k + 1) % 10, 1 + k); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), 0, y + .41, .6, .185, .185, .3, HOA[i % 5], { rx: -.45, flat: 1 }); dot(q, 0, y + .43, .645, .07, i % 5 === 3 ? '#ff8a3d' : '#ffc928', { rx: -.45 }); });
      } } });

  // =================== Bạn Khỉ Chụp Ảnh
  const KH = '#e58f3c', KH2 = '#ffe0b8', HONG = '#ff4f8b', XANH = '#38b6d8';
  let qb = null;
  // đặt máy ảnh: tay nâng góc a, chếch b; máy ở (dx, dy, dz) trước bàn tay theo hướng người, ống kính quay góc c. k: 0 = xách bên hông
  const may = (v, k, a, b, dx, dy, dz, c) => {
    const J = v.J.armR, g = J.userData.do; J.rotation.x = a * k; J.rotation.z = -.18 + (b + .18) * k; if (!g) return;
    const y1 = dy * cos(a) + dz * sin(a), z1 = -dy * sin(a) + dz * cos(a), x2 = dx * cos(b) + y1 * sin(b), y2 = -dx * sin(b) + y1 * cos(b);
    g.position.set(-.3 + (x2 + .3) * k, -.75 + (y2 + .05) * k, z1 * k); g.rotation.set(-a * k, c * k, -b * k, c ? 'XYZ' : 'ZYX');
  };
  const tach = t => { const u = (t % 2.4) / 2.4; return u > .7 && u < .8 ? sin((u - .7) * 10 * PI) : 0; };          // nhịp bấm máy
  const chup = (v, t, n) => {
    const k = vao(t, n), J = v.J, h = tach(t); may(v, k, -1.95, .3, .25, .27, .34, 0); J.armL.rotation.x = -k * 1.95; J.armL.rotation.z = .18 - k * .4;
    J.body.rotation.y = k * sin(t * 1.3) * .08; J.head.rotation.z = k * .1; J.head.rotation.x = -k * h * .08; v.g.position.y = k * h * .12; J.legL.rotation.x = -k * .25; J.legR.rotation.x = k * .25;
  };
  const tuSuong = (v, t, n) => {                                         // tự chụp mình với bác hươu
    const k = vao(t, n), J = v.J, h = tach(t); may(v, k, -1.95, -.35, -.1, .15, .16, PI + .55 - 2 * PI); J.armL.rotation.z = .18 + k * (2.35 + sin(t * 6) * .12); J.head.rotation.z = k * sin(t * 2.6) * .16; J.head.rotation.y = -k * .3; v.g.position.y = k * h * .16;
  };
  const treu = (v, t, n) => {                                            // nhảy lò cò, ngoáy mông trêu bạn khỉ đu lốp
    const k = vao(t, n), J = v.J, s = sin(t * 8); may(v, 0, 0, 0, 0, 0, 0, 0); J.armR.rotation.z = -.18 - k * (.75 + s * .2); J.armL.rotation.z = .18 + k * (2.5 + s * .2); J.body.rotation.z = k * s * .13; J.head.rotation.z = -k * s * .2; v.g.position.y = k * abs(sin(t * 4)) * .28; J.legL.rotation.x = -k * max(0, s) * .7; J.legR.rotation.x = -k * max(0, -s) * .7;
  };
  C.npc({ id: 'nzoo2', name: 'Bạn Khỉ Chụp Ảnh', block: 'zoo', at: [-13.6, -2.1], areas: ['ve', 'kn'], face2: '🐒',
    hello: ['Cười lên nào! Tách! Ơ, mình chụp nhầm ngón chân rồi.', 'Mình lè lưỡi, bạn khỉ đu lốp xe cũng lè lưỡi theo!', 'Chị Hà Mã ngáp to ghê! Chị ơi, cho mình chụp nhé!', 'Bác Tê Giác nghiêm lắm, mà mình chọc là bác cười khì.', 'Bác hươu cao quá! Ảnh nào của mình cũng chỉ thấy chân.'],
    helloEn: [EN('Say cheese! Click!'), EN('Oops! That is my toe!'), EN('Can you make a silly face?'), EN('Hippo is yawning! Click!')],
    viec: [{ at: [-13.6, -2.1], face: 2.7, anim: chup, s: 12, bong: '📸' }, { at: [-3.3, -.8], face: 0, anim: tuSuong, s: 11, bong: '🤳' }, { at: [-2.4, -12.6], face: -1.95, anim: treu, s: 10, bong: '😜' }, { at: [12.6, 6.4], face: -PI / 2, anim: chup, s: 12, bong: '📷' }],
    look: { kind: 'monkey', color: KH, top: XANH, bottom: '#5b4a8a', sleeve: XANH, shoes: HONG, belly: '#ffffff', tail: false, s: .98,
      extraBody(p) {
        qb = p; const T = p.T;
        // áo ghi lê nhiều túi, dây đeo cầu vồng, cuộn phim
        p.raw(new T.CylinderGeometry(.42, .56, .74, 11, 1, true, .5, 2 * PI - 1), 0, 1.13, 0, 1, 1, 1, '#f3d27a'); for (const s of [-1, 1]) { hop(p, s * .36, .94, .43, .26, .2, .12, '#d9ae4a', { ry: s * .7 }); quad(p, s * .405, 1.0, .485, .27, .06, '#a87a26', { ry: s * .7 }); }
        for (let i = 0; i < 6; i++) quad(p, .3 - i * .1, 1.46 - i * .105, .44 + i * .022, .16, .13, ['#ff5d5d', '#ff9f43', '#ffd23f', '#5bbf50', '#4db8f0', '#9b7bea'][i], { rz: .8, ry: .35 - i * .12, rx: -.1 });
        for (const s of [-1, 1]) { pipe(p, s * .16, .6, -.57, .09, .22, INK); pipe(p, s * .16, .78, -.57, .1, .05, '#ffd23f', { r2: .01 }); }
        // đuôi dài cuộn quanh nải chuối
        tube(p, [[0, .62, -.45], [.15, .5, -.9], [.6, .62, -1.1], [.95, 1.1, -1], [.92, 1.6, -.9], [.62, 1.78, -.88], [.5, 1.55, -.88], [.72, 1.4, -.88]], .08, KH, 12, 4);
        for (const [x, y, r] of [[.5, 1.72, -.7], [.66, 1.62, -.95], [.84, 1.62, -1.35]]) ball(p, x, y, -.86, .09, '#ffe04a', 5, 3, { sy: 2, rz: r }); hop(p, .36, 1.83, -.86, .07, .12, .07, '#6b4a35', { rz: .6 });
        // máy ảnh to (gốc ở giữa thân máy, ống kính hướng +z)
        p.part(-.3, -.75, 0, q => {
          hop(q, 0, 0, 0, .6, .38, .22, '#38405e'); hop(q, 0, -.05, 0, .62, .13, .235, HONG); hop(q, 0, .23, 0, .24, .12, .18, '#38405e'); quad(q, 0, .235, .095, .18, .08, '#fffbe0');
          pipe(q, 0, 0, .1, .19, .14, '#e8edf5', { seg: 12, rx: PI / 2 }); dot(q, 0, 0, .24, .19, INK, { n: 12 }); dot(q, 0, 0, .245, .13, '#4db8f0', { n: 10 }); dot(q, .045, .05, .25, .035, '#ffffff', { n: 5 }); hop(q, -.21, .21, 0, .1, .06, .1, '#ff5d5d');
          quad(q, 0, -.02, -.12, .34, .22, '#bfeaff', { ry: PI });
        });
      },
      extraHead(p) {
        const y = .56; cam(qb, 0, 'R');
        for (const s of [-1, 1]) {
          ball(p, s * .7, y + .05, -.04, .27, KH, 7, 3, { sz: .4 }); dot(p, s * .71, y + .05, .075, .18, '#ffb9a0'); ball(p, s * .19, y + .05, .335, .265, KH2, 8, 4);
        }
        hop(p, -.2, y + .27, .55, .2, .05, .06, '#a85a1e', { rz: .1 }); hop(p, .21, y + .31, .53, .2, .05, .06, '#a85a1e', { rz: -.35 });      // một bên mày nhướng lên
        // miệng cười lệch, lè lưỡi
        tube(p, [[-.2, y - .19, .63], [-.08, y - .27, .68], [.08, y - .27, .68], [.23, y - .16, .62]], .022, '#a8434f', 4, 3); hop(p, .05, y - .35, .68, .15, .2, .06, '#ff6f91', { rx: -.25 });
        // mũ lưỡi trai đội ngược, tóc chĩa
        p.raw(new p.T.SphereGeometry(1, 11, 3, 0, 2 * PI, 0, PI / 2), 0, y + .24, -.04, .64, .46, .64, HONG); hop(p, 0, y + .25, -.76, .7, .07, .46, '#d93472', { rx: .15 }); dot(p, 0, y + .47, .56, .13, '#ffffff', { rx: -.55, n: 8 }); dot(p, 0, y + .475, .57, .07, XANH, { rx: -.55 });
        for (let i = -1; i < 2; i++) p.cone(i * .13, y + .29, .52, .08, .26, KH, { seg: 4, open: 1, rx: .9, rz: -i * .5 });
      } } });

  // =================== Bác Tê Giác Dọn Chuồng
  const TG = '#93a0b5', TG2 = '#aebacb', TG3 = '#76839a', YEM = '#2f6f9f', AO = '#ff8a4a', UNG = '#ffd23f';
  let qc = null;
  const xuc = (v, t, n) => {                                             // xúc sát đất rồi hất lên
    const k = vao(t, n), J = v.J, u = (t % 2.6) / 2.6, len = ease((u - .3) / .22) * (1 - ease((u - .72) / .28)), a = .5 - 1.35 * len;
    J.armR.rotation.x = a * k; if (J.armR.userData.do) J.armR.userData.do.rotation.x = k * (1 - len) * .36; J.armL.rotation.x = -k * (.35 + len * .7); J.armL.rotation.z = .18 - k * .3; J.body.rotation.x = k * (.1 - len * .14); J.head.rotation.x = k * (.16 - len * .24); J.legL.rotation.x = -k * .3; J.legR.rotation.x = k * .2; J.body.rotation.y = -k * len * .12;
  };
  const lauMoHoi = (v, t, n) => {                                        // quệt mồ hôi trán, thở phù
    const k = vao(t, n), J = v.J, s = sin(t * 4); J.armL.rotation.x = -k * 2.55; J.armL.rotation.z = .18 - k * (.2 + s * .16); J.head.rotation.z = k * s * .08; J.head.rotation.x = -k * .08; J.body.scale.y = 1 + k * .025 * sin(t * 3); J.armR.rotation.x = -k * .12;
  };
  const xemXet = (v, t, n) => {                                          // chống nạnh, ngó trái ngó phải rồi gật gù
    const k = vao(t, n), J = v.J, u = (t % 5) / 5; J.armL.rotation.z = .18 + k * .62; J.armL.rotation.x = k * .25; J.head.rotation.y = k * sin(min(1, u / .6) * 2 * PI) * .55; J.head.rotation.x = u > .6 ? k * abs(sin((u - .6) * 2.5 * 2 * PI)) * .22 : 0; J.armR.rotation.x = -k * .1; J.legL.rotation.x = u > .6 ? 0 : -k * max(0, sin(t * 7)) * .2;
  };
  C.npc({ id: 'nzoo3', name: 'Bác Tê Giác Dọn Chuồng', block: 'zoo', at: [-3.6, -9], areas: ['toan', 'kh'], face2: '🦏',
    hello: ['Khoan đã! Coi chừng giẫm phải… à, sạch rồi. Mời con đi!', 'Voi ăn nhiều lắm, nên bác xúc từ sáng tới giờ!', 'Khỉ ơi, vỏ chuối bỏ vào thùng! Bác thấy hết đó nha.', 'Chị Hà Mã tắm xong, bác phải lau bùn cả con đường.', 'Chuồng sạch, thú ngủ ngon. Bác mệt mà vui, hì hì.'],
    helloEn: [EN('Stop! Watch your step!'), EN('Elephants make big, big poop!'), EN('I clean all day long.'), EN('Clean home, happy animals!')],
    viec: [{ at: [-3.6, -9], face: -PI / 2, anim: xuc, s: 14, bong: '💩' }, { at: [4.3, -9.5], face: PI / 2, anim: xemXet, s: 10, bong: '🧐' }, { at: [3.6, -13], face: PI / 2, anim: xuc, s: 13, bong: '🧹' }, { at: [12.6, 10.6], face: -.5, anim: lauMoHoi, s: 9, bong: '😮‍💨' }],
    look: { kind: 'duck', color: TG, top: AO, bottom: YEM, sleeve: AO, shoes: UNG, s: 1.3,
      extraBody(p) {
        qc = p; const T = p.T;
        // bụng to, quần yếm, túi, bút, cúc
        ball(p, 0, 1, .02, .56, AO, 10, 6, { sy: .95 }); p.cyl(0, .42, .01, .57, .5, YEM, { r2: .59, seg: 12, open: 1 }); hop(p, 0, 1.08, .44, .62, .5, .26, YEM); hop(p, 0, 1.02, .54, .34, .24, .1, '#255a85'); hop(p, .08, 1.18, .585, .05, .14, .04, '#ff5d5d', { rz: .15 });
        for (const s of [-1, 1]) { hop(p, s * .26, 1.35, .44, .12, .28, .06, YEM, { rx: -.75 }); dot(p, s * .25, 1.26, .575, .06, '#ffd23f'); hop(p, s * .2, 1.18, -.47, .12, .72, .06, YEM, { rx: .4, rz: s * .1 }); }
        // miếng vá trái tim, đuôi, khăn quàng cổ
        for (const s of [-1, 1]) dot(p, s * .075 + .24, .74, -.585, .1, '#ff7aa2', { ry: PI - .35 }); dot(p, .24, .67, -.59, .16, '#ff7aa2', { n: 3, rz: PI / 6, ry: PI - .35 }); pipe(p, -.08, .64, -.55, .06, .4, TG, { seg: 5, rx: -2.4 }); ball(p, -.08, .36, -.84, .11, TG3, 5, 3);
        p.cyl(0, 1.38, 0, .42, .09, '#ffffff', { r2: .5, seg: 12, open: 1 }); p.cyl(0, 1.47, 0, .5, .1, '#ffffff', { r2: .38, seg: 12, open: 1 }); hop(p, .25, 1.24, .58, .18, .42, .05, '#ffffff', { rz: .12 }); hop(p, .26, 1.13, .585, .185, .07, .06, '#ff5d5d', { rz: .12 });
        // xẻng cầm ngang (tay phải), lưỡi phía trước đựng rơm và một cục phân voi
        p.part(0, -.7, 0, q => q.at(-.17, 0, 0, 0, k => {
          const B = .82; pipe(k, 0, 0, -.8, .05, 1.4, '#e0a35a', { rx: PI / 2 }); hop(k, 0, 0, -.82, .3, .09, .09, '#ff5d5d');
          hop(k, 0, 0, B, .62, .05, .56, '#cdd7e4'); for (const s of [-1, 1]) hop(k, s * .3, .05, B, .05, .16, .56, '#b3c0d1'); hop(k, 0, .05, B - .27, .62, .18, .05, '#b3c0d1');
          for (let i = 0; i < 3; i++) hop(k, (i % 3 - 1) * .08, .06 + (i % 2) * .04, B - .15 + i * .1, .46, .04, .04, i % 2 ? '#ffe07a' : '#f0c040', { ry: i * 1.1, rz: .15 });
          for (const [y, w, a] of [[.13, .2, 7], [.25, .145, 7], [.35, .095, 6]]) ball(k, 0, y, B, w, '#8a5a34', a, 4, { sy: .6 }); k.cone(.01, .38, B, .06, .13, '#8a5a34', { seg: 5, open: 1 });
        }));
      },
      extraHead(p) {
        const y = .56; cam(qc, 0, 'R');
        // mõm dày, lỗ mũi, sừng lớn sừng nhỏ
        ball(p, 0, y - .2, .5, .43, TG2, 12, 7, { sy: .74, sz: .97 }); for (const s of [-1, 1]) dot(p, s * .22, y - .16, .88, .05, TG3, { ry: s * .5, rx: -.1 });
        for (const [yy, z, r, h, rx] of [[y - .02, .72, .19, .3, .5], [y + .22, .87, .145, .27, .28], [y + .46, .945, .107, .3, .05]]) pipe(p, 0, yy, z, r, h, '#fff3d6', { r2: h === .3 && r < .15 ? 0 : r * .74, seg: 9, rx });
        p.cone(0, y + .1, .56, .1, .24, '#fff3d6', { seg: 6, rx: .35, open: 1 });
        tube(p, [[-.24, y - .34, .8], [-.1, y - .4, .88], [.1, y - .4, .88], [.24, y - .32, .8]], .022, '#5b6680', 5, 3);
        for (const s of [-1, 1]) {
          hop(p, s * .27, y + .21, .55, .28, .085, .09, '#5b6680', { rz: s * .28 });                  // mày rậm nghiêm nghị
          p.cone(s * .46, y + .4, -.02, .18, .44, TG, { seg: 7, rz: -s * .4, open: 1 }); p.cone(s * .46, y + .43, .09, .1, .3, '#e6b3c0', { seg: 4, rz: -s * .4, open: 1 }); ball(p, s * .46, y - .1, .42, .1, '#ff9fb2', 6, 3, { sz: .5, ry: s * .7 });
        }
        // khăn quấn trán, nút thắt sau đầu
        p.cyl(0, y + .24, 0, .59, .17, '#ffffff', { r2: .52, seg: 14, open: 1 }); p.cyl(0, y + .295, 0, .578, .055, '#ff5d5d', { r2: .555, seg: 14, open: 1 }); ball(p, 0, y + .32, -.58, .12, '#ffffff', 5, 3); for (const s of [-1, 1]) hop(p, s * .1, y + .16, -.62, .13, .32, .05, '#ffffff', { rz: s * .35 });
      } } });
})();


// ===== Trong nhà: Đường hầm dưới biển (Thủy Cung). Vòm kính nhìn ra biển sâu, cá bơi sau kính và trên đầu, bể sứa, bể chạm tay, tàu ngầm =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, INK = '#22304f', sin = Math.sin, cos = Math.cos, rnd = Math.random;
  const both = (v, e) => (G.KID === 'bean' ? EN(e) : v), pick = l => l[Math.floor(rnd() * l.length)], say2 = l => [...l.map(a => a[0]), ...l.map(a => EN(a[1]))];
  const W = 26, D = 17, H = 8.5, GZ = -6;                                                          // cỡ phòng; GZ: mặt kính, sau đó là biển
  const NOTE = [261.6, 293.7, 329.6, 392, 440], GLOW = ['#ff7ac0', '#ffd23f', '#5be0a0', '#59c8ff', '#b78bff', '#ff9a4d'];
  const JEL = [[-7, -4.7], [-9.2, -4.3], [-10.9, -2.9], [-11.7, -.9], [-11.8, 1.3]];              // năm trụ sứa
  const BED = [-5.6, 4.4], SLOT = [[-1.95, .2], [-.65, -.35], [.7, .3], [1.95, -.25], [-1.3, .45], [1.3, .5], [0, .1]];   // luống san hô và bảy chỗ trồng
  const REEF = ['#ff6f91', '#ffb02e', '#b48cff', '#ff8a4d', '#4fe0b0', '#ff5db0', '#6fb6ff'];
  const POOL = [6.6, 4.3], DOCK = 9, FUN = -2.15;                                                               // bể chạm tay, chỗ đậu tàu, phễu cho cá ăn
  // trạng thái phòng: còn nguyên khi ra vào lại
  const S = { on: null, mode: 'bơi', food: [-5.1, 4.95], shape: null, sub: { x: DOCK, y: 1.75, beam: 0, tilt: 0 }, dim: 1, crab: true, jc: [0, 3, 2, 1, 4], jb: [-9, -9, -9, -9, -9], cor: null, conch: -9 };

  // ---------- đồ vẽ dùng lại
  const lows = {}, lo = (p, x, y, z, r, col, o = {}) => { const n = o.seg || 5, h = o.rows || 3, k = n + '_' + h; return p.raw(lows[k] || (lows[k] = new window.THREE.SphereGeometry(1, n, h)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), col, o); };   // quả cầu ít mặt cho vật bé
  const star = (p, x, y, z, r, col, seg = 3) => { p.cyl(x, y, z, r * .42, r * .22, col, { r2: r * .26, seg: 5 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + .3; p.cone(x + cos(a) * r * .22, y + r * .08, z - sin(a) * r * .22, r * .25, r * .85, col, { ry: a, rz: -PI / 2, seg }); } };
  const twig = (p, x, y, z, s, col) => { for (const [a, h] of [[-.6, .9], [0, 1.35], [.6, 1.05]]) { p.cyl(x + a * .22 * s, y, z, .15 * s, h * s, col, { rz: -a * .75, seg: 5, open: 1 }); lo(p, x + a * (.22 + h * .7) * s, y + h * s * .95, z, .22 * s, col); } };
  const weed = (p, x, y, z, n, col) => { for (let i = 0; i < n; i++) p.cone(x + (i % 2 ? .1 : -.1), y + i * .44, z, .28 - i * .012, .82, col, { rz: i % 2 ? -.3 : .3, seg: 3, open: 1 }); };
  const rock = (p, x, y, z, r, col, k = .6) => lo(p, x, y, z, r, col, { sy: k, seg: 6, ry: x * 3 });
  const turtle = (q, s = 1) => {                                                                   // rùa con, đầu hướng +x
    lo(q, 0, 0, 0, .8 * s, '#3fa66b', { sy: .55, sz: .85, seg: 9, rows: 5 }); q.cyl(0, -.14 * s, 0, .88 * s, .14 * s, '#f2dc8f', { r2: .8 * s, seg: 9 });
    q.cyl(0, .37 * s, 0, .26 * s, .1 * s, '#8fe09a', { r2: .2 * s, seg: 6 }); for (let i = 0; i < 4; i++) q.cyl(cos(i * 1.57 + .8) * .44 * s, .25 * s, sin(i * 1.57 + .8) * .4 * s, .17 * s, .1 * s, '#8fe09a', { r2: .13 * s, seg: 4 });
    lo(q, 1.02 * s, .12 * s, 0, .34 * s, '#a6dc74', { seg: 7, rows: 5 }); for (const k of [-1, 1]) { lo(q, 1.2 * s, .2 * s, k * .2 * s, .09 * s, INK); lo(q, -.68 * s, -.1 * s, k * .5 * s, .3 * s, '#a6dc74', { sy: .25, sz: .5, ry: k * .7 }); }
  };
  const flip = (q, s, k) => q.part(.42 * s, -.05 * s, k * .6 * s, w => w.ball(-.1 * s, 0, k * .4 * s, .56 * s, '#a6dc74', { sy: .18, sz: .42, ry: k * 1.15, seg: 6 }), (g, t) => { g.rotation.x = sin(t * 4) * .5 * k; });
  const conch = q => {                                                                             // ốc biển to, miệng loa hướng +z
    q.at(0, 0, 0, 0, () => { q.cyl(0, .5, -.1, .62, .75, '#ffb199', { r2: .4, rx: -1.35, seg: 9, top: '#ffd9c4' }); q.cone(0, .62, -.72, .44, .75, '#ff9d86', { rx: -1.35, seg: 8 }); lo(q, 0, .56, .12, .52, '#ff7d95', { sy: .8, sz: .5, seg: 9, rows: 4 }); lo(q, 0, .54, .3, .36, '#a83a63', { sy: .8, sz: .35, seg: 8, rows: 4 }); });
    for (let i = 0; i < 5; i++) q.cone(sin(i * 1.0 - 2) * .5, .72 + cos(i * 1.0 - 2) * .36, -.2, .12, .3, '#fff0dc', { seg: 3, open: 1, rz: -(i * 1.0 - 2) });
  };

  // ---------- hình nền biển sâu: vẽ một lần lên tấm vải (nhiều lớp đồi, tia nắng, bóng cá)
  function sea(T) {
    const c = document.createElement('canvas'), w = (c.width = 1536), h = (c.height = 512), x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, h);
    [[0, '#8ff0ff'], [.16, '#4fd0f2'], [.42, '#1f97d6'], [.72, '#1263ae'], [1, '#0c3f80']].forEach(a => g.addColorStop(...a)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    g = x.createRadialGradient(w * .46, -60, 10, w * .46, -60, 520); g.addColorStop(0, 'rgba(255,255,230,.85)'); g.addColorStop(1, 'rgba(255,255,230,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const hill = (base, amp, k, col, seed) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= w; i += 8) x.lineTo(i, base - amp * (.5 * sin(i * k + seed) + .3 * sin(i * k * 2.3 + seed * 2) + .2 * sin(i * k * 5.1 + seed))); x.lineTo(w, h); x.fill(); };
    hill(330, 70, .006, 'rgba(24,120,190,.75)', 1); 
    // bóng rong và tháp đá ở xa
    const kelp = (a, y, n, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, 440); for (let i = 1; i <= n; i++) x.lineTo(a + sin(i * .9 + a) * 9, 440 - i * y); x.stroke(); for (let i = 1; i < n; i++) { x.beginPath(); x.ellipse(a + sin(i * .9 + a) * 9 + (i % 2 ? 12 : -12), 440 - i * y, 13, 5, i % 2 ? -.5 : .5, 0, 7); x.fillStyle = col; x.fill(); } };
    for (const [a, n] of [[90, 13], [128, 10], [470, 9], [500, 12], [960, 8], [1235, 13], [1270, 10], [1450, 12]]) kelp(a, 22, n, 'rgba(18,110,150,.7)', 7);
    hill(395, 46, .009, 'rgba(16,92,160,.9)', 4);
    // san hô cành ở lớp giữa
    const bran = (a, b, r, an, d, col) => { if (!d) return; const e = a + cos(an) * r, f = b + sin(an) * r; x.strokeStyle = col; x.lineWidth = d * 4; x.beginPath(); x.moveTo(a, b); x.lineTo(e, f); x.stroke(); bran(e, f, r * .76, an - .45, d - 1, col); bran(e, f, r * .76, an + .42, d - 1, col); };
    for (const [a, r, col] of [[250, 34, '#7d5fb8'], [640, 30, '#a5588f'], [1050, 36, '#7d5fb8'], [1370, 30, '#a5588f'], [380, 24, '#2f86a8']]) bran(a, 432, r, -PI / 2, 4, col);
    hill(446, 22, .012, '#0f4f93', 7);
    // đàn cá nhỏ xa, và một con cá mập voi hiền lành mờ mờ
    const fin = (a, b, s, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(a, b, 9 * s, 4 * s, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(a + 7 * s, b); x.lineTo(a + 14 * s, b - 5 * s); x.lineTo(a + 14 * s, b + 5 * s); x.fill(); };
    for (let i = 0; i < 46; i++) fin(1010 + sin(i * 2.4) * 105 * Math.sqrt(i / 46), 165 + cos(i * 2.4) * 44 * Math.sqrt(i / 46), .75, 'rgba(12,84,150,.6)'); for (let i = 0; i < 26; i++) fin(330 + sin(i * 2.4) * 80 * Math.sqrt(i / 26), 215 + cos(i * 2.4) * 34 * Math.sqrt(i / 26), .65, 'rgba(12,84,150,.55)');
    x.fillStyle = 'rgba(14,92,158,.5)'; x.beginPath(); x.ellipse(690, 175, 105, 24, -.05, 0, 7); x.fill(); x.beginPath(); x.moveTo(780, 172); x.lineTo(845, 128); x.lineTo(826, 172); x.lineTo(840, 206); x.fill(); x.beginPath(); x.moveTo(690, 156); x.lineTo(722, 124); x.lineTo(730, 158); x.fill(); x.beginPath(); x.moveTo(650, 192); x.lineTo(690, 226); x.lineTo(684, 190); x.fill();
    // tia nắng
    for (const [a, b, o] of [[430, 90, .2], [560, 60, .16], [690, 120, .2], [850, 70, .15], [980, 100, .13], [270, 70, .13]]) { g = x.createLinearGradient(0, 0, 0, 430); g.addColorStop(0, `rgba(255,255,225,${o * 1.6})`); g.addColorStop(1, 'rgba(255,255,225,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + b * .5, 0); const k = (a - 700) * .55; x.lineTo(a + b * 1.5 + k, 430); x.lineTo(a - b * .3 + k, 430); x.fill(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  // mọi thứ trong suốt đứng yên gộp một hình: danh sách [độ trong, hàm vẽ]
  function clear(T, list) {
    const p = new C.Paint(), A = []; for (const [a, f] of list) { f(p); while (A.length < p.P.length / 3) A.push(a); }
    const g = new T.BufferGeometry(), n = A.length, K = new Float32Array(n * 4); for (let i = 0; i < n; i++) { K[i * 4] = p.K[i * 3]; K[i * 4 + 1] = p.K[i * 3 + 1]; K[i * 4 + 2] = p.K[i * 3 + 2]; K[i * 4 + 3] = A[i]; }
    g.setAttribute('position', new T.Float32BufferAttribute(p.P, 3)); g.setAttribute('color', new T.BufferAttribute(K, 4)); g.setIndex(p.I); return new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
  }
  const geo = f => { const p = new C.Paint(); f(p); return p.mesh().children[0].geometry; };

  // ---------- các hình dựng riêng: nền biển, kính, đàn cá, sứa, san hô, bọt khí (dựng một lần)
  const N = 24, SOLO = 6, NF = N + SOLO, NB = 46, NE = 26; let I = null;
  function init(g) {
    const T = window.THREE, L = (I = { T, size: .4, m: new T.Matrix4(), q: new T.Quaternion(), e: new T.Euler(), v: new T.Vector3(), s: new T.Vector3(), c: new T.Color() });
    const basic = o => new T.MeshBasicMaterial({ vertexColors: true, ...o }), add = m => { m.frustumCulled = false; g.add(m); return m; }, col = c => new T.Color(c);
    L.sea = add(new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshBasicMaterial({ map: sea(T) }))); L.sea.position.set(0, H / 2, -D / 2 + .14);
    // đàn cá: 24 con nhỏ đi thành đàn, 6 con to bơi riêng. Đầu hướng +x
    L.fish = add(new T.InstancedMesh(geo(p => { lo(p, 0, 0, 0, .5, '#ffffff', { sy: .68, sz: .42, seg: 6, rows: 4 }); p.cone(-.82, 0, 0, .34, .5, '#ffe9b8', { rz: -PI / 2, seg: 3, open: 1 }); p.box(.26, .03, 0, .13, .13, .44, INK); }), C.mat(), NF));
    const F = (L.F = { x: new Float32Array(NF), y: new Float32Array(NF), z: new Float32Array(NF), f: new Float32Array(NF).fill(1), r: new Float32Array(NF), ox: [], oy: [], oz: [] });
    for (let i = 0; i < NF; i++) { const a = i * 2.4, r = Math.sqrt((i % N + .5) / N); F.ox.push(cos(a) * r * 2.5); F.oy.push(sin(a) * r * 1.05); F.oz.push(((i * 37) % 10) / 10 * 1.1 - .55); F.x[i] = F.ox[i]; F.y[i] = 4 + F.oy[i]; F.z[i] = -7.2; L.fish.setColorAt(i, col(i < N ? ['#ff9a3d', '#ffd23f', '#ff7a5c'][i % 3] : ['#ff5d9e', '#ffe14d', '#7af0c0', '#c9a0ff', '#ff8a3d', '#ffffff', '#6fd0ff'][i - N])); }
    // sứa: thân, đèn đáy, ống sáng; màu lấy theo S.jc
    const jelly = geo(p => { lo(p, 0, .1, 0, .52, '#ffffff', { sy: .8, seg: 9, rows: 5 }); for (let i = 0; i < 5; i++) p.cyl(cos(i * 1.257) * .28, -1.15 - (i % 2) * .25, sin(i * 1.257) * .28, .02, 1.1 + (i % 2) * .25, '#ffffff', { r2: .09, seg: 3, open: 1 }); for (const s of [-1, 1]) p.box(s * .17, .06, .46, .1, .14, .06, INK); });
    L.jel = add(new T.InstancedMesh(jelly, basic(), 5)); L.lamp = add(new T.InstancedMesh(geo(p => { p.cyl(0, .56, 0, .74, .1, '#ffffff', { seg: 8, flat: 1 }); }), basic(), 5));
    L.tube = add(new T.InstancedMesh(geo(p => p.cyl(0, .6, 0, .78, 3.95, '#ffffff', { seg: 10, open: 1, flat: 1 })), basic({ transparent: true, opacity: .3, depthWrite: false }), 5)); L.jcol = GLOW.map(col); L.jnow = S.jc.map(i => col(GLOW[i]));
    JEL.forEach(([x, z], i) => { L.m.makeTranslation(x, 0, z); L.lamp.setMatrixAt(i, L.m); L.tube.setMatrixAt(i, L.m); });
    // ba kiểu san hô, đổi màu theo từng chỗ trồng
    L.cor = [p => twig(p, 0, 0, 0, .72, '#ffffff'), p => { lo(p, 0, .3, 0, .46, '#ffffff', { sy: .85, seg: 7, rows: 5 }); for (let i = 0; i < 4; i++) lo(p, cos(i * 1.57) * .32, .42, sin(i * 1.57) * .32, .2, '#fff3d6'); }, p => { for (const [x, z, h] of [[0, 0, 1], [.27, .1, .7], [-.25, .12, .8], [.05, -.22, .55]]) p.cyl(x, 0, z, .11, h, '#ffffff', { r2: .17, seg: 5 }); }]
      .map((f, k) => add(new T.InstancedMesh(geo(f), C.mat(), k ? 2 : 3)));
    load(); L.ccol = REEF.map(col); for (const m of L.cor) for (let k = 0; k < m.count; k++) m.setColorAt(k, L.ccol[0]);
    // kính, tia nắng, nước, trụ cá ngựa
    const pane = (p, x, w, y1, z1, y2, z2, c) => p.box(x, (y1 + y2) / 2 - .01, (z1 + z2) / 2, w, .02, Math.hypot(y2 - y1, z2 - z1), c, { rx: -Math.atan2(y2 - y1, z2 - z1), flat: 1 });
    L.glass = add(clear(T, [
      [.13, p => { for (const [a, b] of [[-9, 1.6], [-1.2, 2.2], [4.4, 1.5]]) p.box(a, .5, -6.9, b, 8, .02, '#fffbd0', { rz: .32, flat: 1 }); }],
      [.1, p => p.box(0, .5, GZ, W, 4.1, .02, '#bff4ff', { flat: 1 })], [.13, p => { for (let i = 0; i < 3; i++) { const a = i * PI / 6, b = a + PI / 6; pane(p, 0, W, 4.6 + sin(a) * 3.2, -2.8 - cos(a) * 3.2, 4.6 + sin(b) * 3.2, -2.8 - cos(b) * 3.2, '#d8f8ff'); } }],
      [.3, p => { for (const a of [-6.3, -1.2, 3.8, 11.3]) { p.box(a, 1.6, GZ + .05, .2, 2.5, .02, '#ffffff', { rz: -.45, flat: 1 }); p.box(a + .42, 2.1, GZ + .05, .08, 1.7, .02, '#ffffff', { rz: -.45, flat: 1 }); } }],
      [.42, p => { p.disc(POOL[0], POOL[1], 1.85, '#58d6f2', .8, { seg: 14 }); p.slab(BED[0], BED[1], 4.7, 1.7, '#58d6f2', .84); }], [.24, p => p.cyl(12, .6, -4.6, .74, 3.9, '#7fe6ff', { seg: 10, flat: 1, open: 1 })],
    ])); L.glass.renderOrder = 2; L.tube.renderOrder = 1;
    // vòm kính và chùm đèn pha của tàu ngầm
    L.dome = new T.Mesh(new T.SphereGeometry(1, 11, 4, 0, PI * 2, 0, PI / 2), new T.MeshBasicMaterial({ color: '#dffaff', transparent: true, opacity: .17, depthWrite: false })); L.dome.scale.set(1.15, 1.25, .82); L.dome.position.set(.1, .5, 0); L.dome.renderOrder = 3;
    L.beam = new T.Mesh(new T.CylinderGeometry(.18, 1.25, 4.4, 14, 1, true).translate(0, -2.2, 0).rotateZ(-PI / 2), new T.MeshBasicMaterial({ color: '#fff6b8', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })); L.beam.position.set(-1.75, .05, 0); L.beam.renderOrder = 3;
    if (S.subG) S.subG.add(L.dome, L.beam);
    // bọt khí và vụn thức ăn: chấm tròn
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.beginPath(); x.arc(16, 16, 13, 0, 7); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#fff'; x.stroke(); x.beginPath(); x.arc(11, 11, 4, 0, 7); x.fillStyle = '#fff'; x.fill();
    const bg = new T.BufferGeometry(), bc = new Float32Array((NB + NE) * 3); L.bp = new Float32Array((NB + NE) * 3).fill(-99); for (let i = 0; i < NB + NE; i++) { const k = L.c.set(i < NB ? '#ffffff' : ['#ffb02e', '#ff7d4d', '#ffe066'][i % 3]); bc.set([k.r, k.g, k.b], i * 3); }
    bg.setAttribute('position', new T.BufferAttribute(L.bp, 3)); bg.setAttribute('color', new T.BufferAttribute(bc, 3)); L.bub = add(new T.Points(bg, new T.PointsMaterial({ size: .24, map: new T.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false }))); L.bub.renderOrder = 4; L.eat = 0;
    tint();
    S.own = [L.sea, L.fish, L.jel, L.lamp, L.tube, ...L.cor, L.glass, L.dome, L.beam].reduce((n, m) => n + (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1), 0);
  }
  // rạn san hô cất riêng cho từng bé: đổi bé giữa phiên thì nạp lại
  const load = () => { if (S.kid === G.KID) return; S.kid = G.KID; const o = G.LS.get('city_r_aqua', null); S.cor = SLOT.map((_, i) => (o && o[i] ? { ...o[i], g: 1 } : !o && i < 2 ? { c: i * 3, n: i, g: 1 } : null)); };
  const tint = () => { S.cor.forEach((c, i) => { if (c) I.cor[i % 3].setColorAt(Math.floor(i / 3), I.ccol[c.c]); }); I.cor.forEach(m => { m.instanceColor.needsUpdate = true; }); };
  const keep = () => G.LS.set('city_r_aqua', S.cor.map(c => c && { c: c.c, n: c.n }));

  // ---------- nhịp chung mỗi hình: cá, sứa, san hô, bọt khí
  function put(m, i, x, y, z, yaw, rz, sx, sy, sz) { const L = I; L.m.compose(L.v.set(x, y, z), L.q.setFromEuler(L.e.set(0, yaw, rz)), L.s.set(sx, sy, sz)); m.setMatrixAt(i, L.m); }
  function beat(t, dt) {
    const L = I, F = L.F, d = Math.min(.05, dt || .016); L.size += ((S.mode === 'hình' ? .54 : .4) - L.size) * d * 3; const cx = sin(t * .17) * 8.6, cy = 3.9 + sin(t * .31) * .9, away = S.mode === 'tránh', eat = !away && S.mode !== 'bơi', shp = S.mode === 'hình';
    for (let i = 0; i < NF; i++) {
      let x, y, z = -7.2 + F.oz[i], k = 1.7;
      if (i >= N) { const j = i - N, u = t * (.13 + j * .017) + j * 1.9; x = sin(u) * 11.4; y = 1.7 + (j * .83) % 4.6 + sin(t * .6 + j) * .3; z = -6.75 - (j % 3) * .5; k = 3; if (S.mode !== 'bơi') x = 7.6 + x * .4; }
      else if (shp) { x = S.food[0] + S.shape[i][0] * 1.12; y = S.food[1] + S.shape[i][1] * 1.12 + sin(t * 2 + i) * .03; z = -6.75; k = 5; }
      else if (eat) { const a = t * 2.3 + i * .9, r = .75 + (i % 4) * .36; x = S.food[0] + cos(a) * r; y = S.food[1] + sin(a) * r * .85; z = -6.95 - (i % 3) * .35; k = 3.4; }
      else { x = (away ? 8 + sin(t * .5) * 1.5 : cx) + F.ox[i] + sin(t * .9 + i) * .2; y = cy + F.oy[i] + sin(t * 1.3 + i * 2) * .12; }
      const e = 1 - Math.exp(-d * k), vx = (x - F.x[i]) * e, vy = (y - F.y[i]) * e; F.x[i] += vx; F.y[i] += vy; F.z[i] += (z - F.z[i]) * e;
      const w = Math.abs(vx) + Math.abs(vy) > d * .25 && !(shp && Math.abs(x - F.x[i]) < .3); if (w) F.f[i] += (Math.sign(vx || 1) - F.f[i]) * Math.min(1, d * 6); else if (shp) F.f[i] += (1 - F.f[i]) * Math.min(1, d * 5);
      F.r[i] += ((w ? Math.max(-.7, Math.min(.7, Math.atan2(vy, Math.abs(vx) + d * .4))) : 0) - F.r[i]) * Math.min(1, d * 6);
      const s = i < N ? L.size : .78 + (i % 3) * .2; put(L.fish, i, F.x[i], F.y[i], F.z[i], (1 - F.f[i]) * PI / 2 + sin(t * 11 + i * 1.7) * .16, F.r[i], s, s, s);
    }
    L.fish.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 5; i++) {                                                                  // sứa phập phồng, đổi màu dần
      const b = Math.max(0, 1 - (t - S.jb[i]) / 1.1), pu = sin(t * 2.2 + i * 1.3) * .08, c = L.jnow[i]; c.lerp(L.jcol[S.jc[i]], Math.min(1, d * 5)); put(L.jel, i, JEL[i][0], 2.75 + sin(t * .8 + i * 1.7) * .55 + b * .5 * sin(b * PI), JEL[i][1], sin(t * .4 + i) * .5 + .7, 0, .95 + pu + b * .3, 1 - pu + b * .12, .95 + pu + b * .3);
      L.jel.setColorAt(i, c); L.lamp.setColorAt(i, L.c.copy(c).multiplyScalar(1 + b * .8)); L.tube.setColorAt(i, L.c.copy(c).multiplyScalar(.75 + b * 1.2));
    }
    L.jel.instanceMatrix.needsUpdate = L.jel.instanceColor.needsUpdate = L.lamp.instanceColor.needsUpdate = L.tube.instanceColor.needsUpdate = true;
    for (let k = 0; k < 7; k++) { const c = S.cor[k], m = L.cor[k % 3], j = Math.floor(k / 3), s = c ? c.g * (1 + sin(t * 1.6 + k) * .02) : .0001; put(m, j, BED[0] + SLOT[k][0], .6, BED[1] + SLOT[k][1], k * 1.3, sin(t * 1.2 + k) * .03, s, s, s); } L.cor.forEach(m => { m.instanceMatrix.needsUpdate = true; });
    const P = L.bp; for (let i = 0; i < NB; i++) {                                                   // 26 bọt ngoài biển, 15 trong trụ sứa, 5 theo tàu ngầm
      const u = (t * (.1 + (i % 5) * .022) + i * .618) % 1, j = i - 26; let x, y, z;
      if (j < 0) { x = -11.5 + (i % 7) * 3.75 + sin(t * 2 + i) * .12; y = .7 + u * 7.4; z = -7.9 + (i % 4) * .5; } else if (j < 15) { x = JEL[j % 5][0] + cos(i * 2.1) * .5; y = .7 + u * 3.7; z = JEL[j % 5][1] + sin(i * 2.1) * .5; } else { x = S.sub.x + 1.7 + u * 1.3; y = S.sub.y + u * 2.2; z = -7.1 + sin(i * 3) * .3; }
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
    }
    for (let i = 0; i < NE; i++) { const a = NB + i, u = t - L.eat - i * .07; if (!L.eat || u < 0 || u > 2.6 + (i % 5) * .3) P[a * 3 + 1] = -99; else { P[a * 3] = S.food[0] + sin(i * 2.4) * .9 * Math.min(1, u) + sin(u * 3 + i) * .1; P[a * 3 + 1] = S.food[1] + 2.1 - u * .85 + cos(i * 5) * .2; P[a * 3 + 2] = -6.7 - (i % 4) * .2; } }
    L.bub.geometry.attributes.position.needsUpdate = true;
    const k = S.dim; L.sea.material.color.setRGB(k * k, k * Math.sqrt(k), k); L.glass.material.color.setScalar(.12 + .88 * k); L.beam.material.opacity = S.sub.beam * .36; L.beam.visible = S.sub.beam > .02;
  }

  // bỏ các mặt không bao giờ thấy: mặt đáy và mặt quay về bắc (trong phòng máy quay luôn ở phía nam, trên cao)
  const trim = (p, from) => {
    const P = p.P, A = p.I; let w = from; for (let i = from; i < A.length; i += 3) {
      const a = A[i] * 3, b = A[i + 1] * 3, c = A[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(uy * vz - uz * vy, ny, nz);
      if (l < 1e-7 || nz < -.995 * l || (ny < -.995 * l && P[a + 1] < 3)) continue; const t0 = A[i], t1 = A[i + 1], t2 = A[i + 2]; A[w++] = t0; A[w++] = t1; A[w++] = t2;
    } A.length = w;
  };

  // ---------- phòng
  function build(p) { const from = p.I.length; draw(p); trim(p, from); }
  function draw(p) {
    const TE = '#1fa7b8', TL = '#35c4d2', WH = '#effcff', COR = '#ff7a6b';
    // tường bên phủ màu nước, sóng và cửa tròn
    for (const s of [-1, 1]) { p.box(s * 13.2, 0, 0, .72, H + .04, D + .1, '#0f5f9e', { top: '#3fc0e8' }); for (let i = 0; i < 6; i++) lo(p, s * 12.9, .05, -5.2 + i * 2.5, 1.3 - i * .08, i % 2 ? '#2b8fc4' : '#1f7fb6', { seg: 7, sy: .8 }); }
    for (const [s, z, c, e] of [[1, -1.7, '#ffd23f', '#ff9f43'], [1, 1.5, '#ff8fc0', '#ff5d8f'], [-1, 4.4, '#ffb02e', '#ff7a5c']]) p.sign(s * 12.8, 4.3, z, `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#effcff"/><circle cx="50" cy="50" r="38" fill="#1f86c8"/><path d="M12 56a38 38 0 0 0 76 0q-10-7-19 0t-19 0t-19 0t-19 0z" fill="#125a9c"/><path d="M34 86c-6-14 6-18 0-32M66 84c6-12-6-14 0-26" stroke="#3fcf8f" stroke-width="5" fill="none"/><path d="M66 48l17-11v22z" fill="${e}"/><ellipse cx="49" cy="48" rx="21" ry="14" fill="${c}"/><path d="M52 35q8 13 0 26" stroke="#fff" stroke-width="5" fill="none"/><circle cx="38" cy="45" r="4" fill="#22304f"/><circle cx="70" cy="26" r="4" fill="none" stroke="#fff" stroke-width="2"/><g fill="#8fd0e8"><circle cx="50" cy="7" r="3"/><circle cx="50" cy="93" r="3"/><circle cx="7" cy="50" r="3"/><circle cx="93" cy="50" r="3"/></g></svg>`, { w: 2.2, h: 2.2, ry: -s * PI / 2 });
    p.sign(-12.8, 4.9, -1.2, '<svg viewBox="0 0 200 100"><g fill="none" stroke="#58c4ea" stroke-width="4" stroke-linecap="round"><path d="M8 88q12-12 24 0t24 0t24 0t24 0t24 0t24 0t24 0"/></g><path d="M22 58c4-34 66-48 104-22 14 10 22 6 28-8 4-10-10-14-16-20 14-2 24 2 28 10 6-8 16-10 26-6-4 10-12 12-18 18-2 26-24 48-70 48-46 0-78-4-82-20z" fill="#7fd6f5"/><path d="M24 62c18 10 50 10 72 0 2 12-14 18-32 18-22 0-36-6-40-18z" fill="#e9fbff"/><circle cx="52" cy="50" r="5" fill="#22304f"/><path d="M88 66q12 22 28 14-2-14-14-20z" fill="#58b8e4"/><path d="M66 28q-2-16-14-18M66 28q2-16 14-18" stroke="#e9fbff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>', { w: 5, h: 2.5, ry: PI / 2 });
    // sàn: sóng nước, khảm sao biển, hàng gạch vỏ sò
    p.disc(0, .6, 3.9, '#8fdfe6', .07, { seg: 18 }); p.disc(0, .6, 3.3, '#fff1cf', .085, { seg: 18 }); p.disc(0, .6, 2.7, '#4fc0d2', .1, { seg: 16 }); star(p, 0, -.2, .6, 2.3, '#ff9a5c', 4); p.disc(0, .6, .42, '#ffd23f', .33, { seg: 8 });
    for (let i = 0; i < 13; i++) { const x = -11.6 + (i * 5.3) % 23, z = -3.6 + (i * 3.7) % 11; if (Math.hypot(x, z - .6) > 4.4) p.slab(x, z, 1.5, .13, '#a9ecef', .07, { ry: (i * 1.3) % 3 }); }
    for (let i = 0; i < 9; i++) p.disc(-12 + i * 3, 7.7, 1.2, i % 2 ? '#ffe2b0' : '#8fdfe6', .06, { seg: 7 });
    // đáy biển sau kính: cát, đá, san hô, rong
    p.solid(0, -7.2, W, 2.5); p.box(0, 0, -7.2, W, .55, 2.4, '#f0d69a', { top: '#ffe9b4' });
    for (const [x, z, r, c] of [[-12, -7.8, 1.3, '#4a6fa5'], [-8.6, -7.9, .9, '#5b80b8'], [-2.1, -8, 1.1, '#4a6fa5'], [1.6, -7.9, .8, '#5b80b8'], [11.6, -7.9, 1.2, '#4a6fa5'], [7.4, -8, .8, '#5b80b8']]) rock(p, x, .6, z, r, c, .75);
    for (const [x, z, s, c] of [[-11, -7, 1, '#ff6f91'], [-8.3, -7.3, 1.15, '#ffb02e'], [-1.7, -7.5, 1.1, '#ff5db0'], [2.3, -7.2, .85, '#ff8a4d'], [12, -7, .9, '#ff6f91'], [-5.6, -7.9, .8, '#b48cff']]) twig(p, x, .55, z, s, c);
    for (const [x, z, c] of [[-10, -6.8, '#b48cff'], [-3.2, -7.2, '#ffd23f'], [.4, -7.4, '#4fe0b0'], [6.5, -6.9, '#b48cff']]) { lo(p, x, .65, z, .5, c, { sy: .75, seg: 7, rows: 4 }); lo(p, x + .45, .6, z + .2, .3, c, { sy: .8 }); }
    for (const [x, z, n, c] of [[-12.4, -8, 9, '#2fbf7f'], [-6.8, -8.1, 6, '#6fdc7a'], [.9, -8.2, 7, '#2fbf7f'], [7.2, -8.1, 8, '#22a876'], [12.6, -8.1, 9, '#2fbf7f']]) weed(p, x, .5, z, n, c);
    star(p, -4.4, .56, -6.5, .42, '#ff8a3d'); star(p, 1.3, .56, -6.5, .34, '#ff5d8f');
    // xác tàu nhỏ nghiêng trên cát, có rương vàng
    p.at(4.6, .3, -7.6, .12, q => { q.box(0, .2, 0, 3, .5, 1, '#7a4a2c', { rz: .16 }); q.box(.1, .6, 0, 3.5, .5, 1.2, '#94603a', { rz: .16, top: '#b0774a' }); q.box(1.55, 1.25, 0, .9, .7, 1.1, '#7a4a2c', { rz: .16 }); q.box(-1.75, .7, 0, .9, .18, .2, '#94603a', { rz: -.5 }); q.cyl(-.2, 1, 0, .1, 2.4, '#7a4a2c', { rz: .16, seg: 5 }); q.box(-.42, 2.4, 0, 1.5, .1, .1, '#7a4a2c', { rz: .16 }); q.box(-.36, 1.75, .04, 1.2, .7, .05, '#ece0c4', { rz: .16 }); for (let i = 0; i < 3; i++) q.cyl(-.8 + i * .75, .72 + i * .12, .56, .17, .1, '#2b2140', { rx: PI / 2, seg: 6 }); });
    p.at(2.95, .55, -6.6, -.3, q => { q.box(0, 0, 0, .8, .4, .5, '#a4602c'); q.box(0, .35, 0, .7, .14, .4, '#ffd23f'); q.box(0, .5, -.3, .8, .4, .14, '#b8703a', { rx: -.3 }); });
    // khung vòm kính: bệ, sườn cong, thanh ngang
    p.box(0, 0, GZ, W, .55, .42, TE, { top: TL }); p.box(0, .52, GZ, W, .1, .5, WH); for (let i = 0; i < 9; i++) p.box(-12 + i * 3, .18, GZ + .22, .2, .2, .06, '#fff3b0');
    const rib = (x, w, col) => { p.box(x, .5, GZ, w, 4.15, .3, col); for (let i = 0; i < 4; i++) { const a = i * PI / 8, b = a + PI / 8, y1 = 4.6 + sin(a) * 3.2, z1 = -2.8 - cos(a) * 3.2, y2 = 4.6 + sin(b) * 3.2, z2 = -2.8 - cos(b) * 3.2; p.box(x, (y1 + y2) / 2 - .12, (z1 + z2) / 2, w, .24, Math.hypot(y2 - y1, z2 - z1) + .08, col, { rx: -Math.atan2(y2 - y1, z2 - z1) }); } };
    for (const x of [-12.65, -7.7, -2.6, 2.5, 6.9, 12.65]) { rib(x, .34, WH); p.box(x, .55, GZ + .16, .5, .5, .16, TL); } for (const [y, z] of [[4.55, GZ], [4.6 + sin(.8) * 3.2, -2.8 - cos(.8) * 3.2], [7.72, -2.8]]) p.box(0, y, z, W, .2, .22, TL);
    p.sign(0, 6.65, -2.62, 'ĐƯỜNG HẦM DƯỚI BIỂN', { w: 6.6, h: .95, bg: '#ffd23f', fg: '#0b5c8f', frame: '#ffffff' });
    // năm trụ sứa: chân và nắp, ống sáng dựng riêng
    for (const [x, z] of JEL) { p.cyl(x, 0, z, .98, .56, TE, { r2: .86, seg: 9, solid: true, top: TL }); p.cyl(x, 4.56, z, .86, .34, WH, { r2: .7, seg: 9 }); }
    // chỗ cho cá ăn: phễu đỏ gắn kính, ống bơm lên cao, xô thức ăn
    p.box(FUN, 1.35, GZ + .32, .12, 3.95, .12, '#ffd23f'); p.box(FUN - .45, 5.2, GZ + .1, 1, .14, .14, '#ffd23f'); p.cyl(FUN, 1.1, GZ + .55, .14, .4, '#ffd23f', { r2: .42, seg: 8 }); p.cyl(FUN, 1.48, GZ + .55, .46, .12, COR, { seg: 8 });
    p.at(-5.4, 0, -4.8, 0, q => { q.cyl(0, 0, 0, .38, .7, COR, { r2: .48, seg: 9, solid: true }); q.cyl(0, .66, 0, .42, .08, '#c98a3a', { seg: 8 }); for (let i = 0; i < 4; i++) lo(q, cos(i * 1.6) * .2, .76, sin(i * 1.6) * .2, .13, i % 2 ? '#ffb02e' : '#ff7d4d'); });
    // loa vỏ ốc trên bệ đá
    p.at(-.4, 0, -4.75, .5, q => { q.cyl(0, 0, 0, .62, .3, '#8aa4c8', { seg: 8, solid: true }); q.cyl(0, .3, 0, .4, .65, '#b9cbe6', { r2: .32, seg: 8 }); q.cyl(0, .92, 0, .5, .12, '#8aa4c8', { seg: 8 }); }); p.at(-.4, .95, -4.75, .9, conch);
    // cửa tròn ra tàu ngầm, bậc thang, biển nhỏ
    p.ring(DOCK, 1.75, GZ + .1, 1.35, .22, COR, { seg: 13 }); for (let i = 0; i < 6; i++) p.box(DOCK + cos(i * 1.047 + .5) * 1.35, 1.67 + sin(i * 1.047 + .5) * 1.35, GZ + .3, .16, .16, .08, '#ffd23f'); p.box(DOCK, 0, GZ + .55, 1.9, .3, .7, '#ffd23f'); p.box(DOCK, .3, GZ + .4, 1.5, .26, .4, WH);
    // trụ cá ngựa, bộ đồ lặn cổ bằng đồng
    p.cyl(12, 0, -4.6, .92, .6, TE, { r2: .82, seg: 10, solid: true, top: TL }); p.cyl(12, 4.5, -4.6, .84, .34, WH, { r2: .7, seg: 10 }); weed(p, 12.1, .6, -4.8, 4, '#6fdc7a');
    p.at(12, 0, -2, -1, q => { q.post(0, 0, .7); q.cyl(0, 0, 0, .7, .25, '#8aa4c8', { seg: 8 }); for (const s of [-1, 1]) { q.cyl(s * .22, .3, 0, .2, .8, '#c9a77a', { seg: 6 }); q.box(s * .24, .24, .1, .34, .24, .55, '#6b4a35'); q.cyl(s * .55, .95, .05, .16, .9, '#c9a77a', { rz: s * .2, seg: 6 }); } q.cyl(0, 1, 0, .5, .95, '#d9b98c', { r2: .38, seg: 8 }); q.cyl(0, 1.9, 0, .5, .16, '#c9803a', { seg: 9 }); lo(q, 0, 2.4, 0, .52, '#e09a4a', { seg: 9, rows: 6 }); q.cyl(0, 2.4, .36, .32, .13, '#8a5424', { rx: PI / 2, seg: 8 }); q.cyl(0, 2.4, .4, .23, .12, '#7bdcf5', { rx: PI / 2, seg: 8 }); });
    // luống trồng san hô: thành thấp, cát, khay san hô con
    const [bx, bz] = BED; p.solid(bx, bz, 5.2, 2.2); p.box(bx, 0, bz, 5, .6, 2, '#2f8fc0', { top: '#54bfe0' }); p.slab(bx, bz, 4.7, 1.7, '#dff0ea', .63); for (const s of [-1, 1]) { p.box(bx, .55, bz + s * .95, 5.1, .32, .16, WH); p.box(bx + s * 2.5, .55, bz, .16, .32, 2, WH); } for (let i = 0; i < 5; i++) lo(p, bx - 2 + i, .3, bz + 1.02, .2, i % 2 ? '#ffd23f' : COR, { sz: .4, seg: 6 });
    for (const [x, z] of [[-1.7, -.55], [.3, .6], [2.1, .5]]) rock(p, bx + x, .66, bz + z, .22, '#8aa4c8');
    p.at(-9.6, 0, 4.6, 0, q => { q.box(0, 0, 0, 1.5, .55, 1, '#c98a4b', { solid: true }); for (let i = 0; i < 6; i++) for (const a of [-1, 1]) q.cone(-.5 + (i % 3) * .5 + a * .07, .55, i < 3 ? -.22 : .25, .08, .32, REEF[i], { rz: -a * .35, seg: 3, r2: .1 }); });
    // bể chạm tay: vành đá tròn, cát, sao biển, sỏi
    const [px, pz] = POOL; p.post(px, pz, 2.2); p.cyl(px, 0, pz, 2.1, .62, '#6d8ab8', { r2: 1.95, seg: 14, top: '#8fb0d8' }); p.disc(px, pz, 1.85, '#dff0ea', .66, { seg: 14 }); for (let i = 0; i < 12; i++) rock(p, px + cos(i * .5236) * 2, .66, pz + sin(i * .5236) * 2, .42 + (i % 3) * .06, ['#8aa4c8', '#a9bfe0', '#7591bd'][i % 3], .62);
    star(p, px + 1, .68, pz + .6, .38, '#b48cff', 3); star(p, px - 1.1, .68, pz + .5, .3, '#ffd23f', 3); twig(p, px + 1.25, .64, pz - .5, .4, '#ff6f91'); 
    // góc nhỏ: ghế rùa bông, xe đẩy vỏ sò, tranh trên tường
    p.at(11.6, 0, 5.2, 0, q => { q.box(0, 0, 0, 1.7, .5, 2.4, '#ffd23f', { solid: true }); q.box(0, .48, 0, 1.5, .14, 2.2, COR); }); p.at(11.6, 1.0, 5.2, -.7, q => { lo(q, 0, .1, 0, .42, '#ff8fc0', { seg: 7, rows: 5 }); for (let i = 0; i < 6; i++) q.cone(cos(i * 1.047) * .4, -.36, sin(i * 1.047) * .4, .13, .3, '#ff8fc0', { seg: 3 }); for (const s of [-1, 1]) q.box(s * .14, .12, .36, .1, .13, .08, INK); });
    p.at(-11.9, 0, 4.4, 0, q => { q.box(0, 0, 0, 1.2, .6, 1.6, WH, { solid: true }); q.box(0, .58, 0, 1.3, .08, 1.7, TL); for (let i = 0; i < 4; i++) q.cone(-.25 + (i % 2) * .5, .66, -.45 + Math.floor(i / 2) * .8, .22, .36, ['#ffb199', '#ffe066', '#c9a0ff', '#8fe6c8'][i], { seg: 6 }); });
    p.sign(12.8, 1.9, .9, '<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="8" fill="#fffaf0"/><rect x="6" y="6" width="138" height="20" fill="#9beaff"/><rect x="6" y="26" width="138" height="24" fill="#3fb1ea"/><rect x="6" y="50" width="138" height="24" fill="#1a6cbb"/><rect x="6" y="74" width="138" height="20" fill="#0c2f66"/><path d="M20 18h16l8-5v12l-8-4z" fill="#ff9a3d"/><path d="M70 40c10-12 32-10 40 0 6-6 10-6 12-4-2 6-4 8-10 8-12 8-34 8-42-4z" fill="#e8f6ff"/><path d="M36 68c0-12 18-12 18 0l2 6h-22z" fill="#ff8fc0"/><circle cx="112" cy="84" r="6" fill="#ffb02e"/><path d="M112 78q6-10 12-4" stroke="#ffe066" stroke-width="2" fill="none"/><circle cx="125" cy="75" r="3" fill="#fff7b0"/></svg>', { w: 3, h: 2, ry: -PI / 2 });
    // ---- cử động
    p.part(0, 0, 0, q => q.box(0, -9, 0, .01, .01, .01, WH), (g, t, dt) => { const r = C.rooms.r_aqua; if (!I) { if (!r.g) return; init(r.g); } beat(t, dt); });
    p.part(0, 9.1, -5.4, q => {                                                                     // cá đuối và rùa lượn trên nóc vòm kính
      q.at(3.2, 0, 0, 0, w => { w.ball(0, 0, 0, 1.15, '#5a7fd0', { sy: .2, sz: .72, seg: 8, ry: PI / 2, top: '#86a8ee' }); for (const s of [-1, 1]) w.cone(s * .55, 0, 0, .75, 1.35, '#5a7fd0', { rz: -s * PI / 2, seg: 4 }); w.cone(0, 0, .9, .1, 1.7, '#3f5fae', { rx: PI / 2, seg: 4 }); for (const s of [-1, 1]) lo(w, s * .28, .16, -.78, .1, INK); });
      q.at(-3.2, .1, 0, -PI / 2, w => { turtle(w, .85); for (const k of [-1, 1]) lo(w, .35, -.08, k * .85, .55, '#a6dc74', { sy: .18, sz: .42, ry: k * 1.1 }); });
    }, (g, t) => { g.rotation.y = t * .32; g.position.x = sin(t * .13) * 5; g.position.y = 9.1 + sin(t * .9) * .22; g.rotation.z = sin(t * 1.1) * .05; });
    p.part(DOCK, 1.75, -7.12, q => {                                                                // tàu ngầm nhỏ, mũi hướng -x
      q.ball(0, -.1, 0, 1.62, COR, { ry2: .82, sz: .5, seg: 10, top: '#ff9a86' }); q.box(0, -.32, 0, 3.1, .22, 1.66, WH); q.cyl(.1, .38, 0, 1.18, .16, '#ffd23f', { seg: 12 }); q.cyl(-1.72, -.12, 0, .3, .3, '#5b6b80', { rz: PI / 2, seg: 8 }); lo(q, -1.72, .05, 0, .24, '#fff3a0', { seg: 6, rows: 4 });
      for (const x of [-.75, .1]) { q.cyl(x, -.02, .66, .26, .16, WH, { rx: PI / 2, seg: 8 }); q.cyl(x, -.02, .72, .17, .14, '#7bdcf5', { rx: PI / 2, seg: 8 }); }
      q.box(1.6, -.1, 0, .5, 1, .12, '#ffd23f', { rz: -.3 }); q.box(1.72, -.05, 0, .16, .16, 1.1, '#5b6b80'); q.box(1.72, -.55, 0, .12, 1.1, .16, '#5b6b80'); q.cyl(1.1, .5, 0, .06, .9, '#5b6b80', { seg: 5 }); q.box(.98, 1.34, 0, .34, .16, .16, '#5b6b80'); for (const s of [-1, 1]) q.box(0, -.98, s * .4, 2.2, .1, .14, '#ffd23f');
    }, (g, t) => { if (!S.subG) { S.subG = g; if (I) g.add(I.dome, I.beam); } g.position.set(S.sub.x, S.sub.y + sin(t * 1.4) * .08, -7.12); g.rotation.z = S.sub.tilt; });
    p.part(12, 2.6, -4.6, q => { for (const [x, y, z, c, a] of [[.32, .5, .1, '#ffb02e', 0], [-.3, -.7, -.05, '#ff8fc0', PI]]) q.at(x, y, z, a, w => { lo(w, 0, .42, 0, .2, c, { seg: 6, rows: 4 }); w.cone(.18, .4, 0, .08, .32, c, { rz: -PI / 2, seg: 4 }); lo(w, -.04, .05, 0, .24, c, { sy: 1.25, sz: .8, seg: 6, rows: 4 }); w.cone(-.02, -.62, 0, .13, .5, c, { rx: PI, seg: 5, open: 1 }); w.box(.08, -.68, 0, .22, .09, .1, c); w.box(.16, -.6, 0, .09, .16, .1, c); w.box(.06, .45, 0, .08, .08, .38, INK); w.cone(-.22, 0, 0, .14, .22, '#fff0c0', { rz: PI / 2, seg: 3 }); }); }, (g, t) => { g.rotation.y = sin(t * .5) * .7 - .5; g.position.y = 2.6 + sin(t * .9) * .3; });
    p.part(0, 0, 0, q => { q.at(0, 0, 0, 0, w => { crabShell(w); crabBody(w); }, .62); }, (g, t) => { const a = t * .35; g.visible = S.crab; g.position.set(px + cos(a) * .95, .7 + Math.abs(sin(t * 9)) * .03, pz + .35 + sin(a) * .7); g.rotation.y = -a + sin(t * 2) * .15; });
  }
  // cua ẩn sĩ: vỏ ốc và phần thân (vẽ riêng để thân thụt vào vỏ được). Mặt hướng +z
  function crabShell(q) { lo(q, 0, .42, -.15, .46, '#c9a0ff', { seg: 7, rows: 5 }); lo(q, .2, .72, -.35, .32, '#e2c8ff', { seg: 6, rows: 4 }); q.cone(.34, .84, -.48, .22, .5, '#c9a0ff', { rz: -.6, rx: -.4, seg: 6, open: 1 }); q.cyl(0, .38, .1, .36, .12, '#f4e8ff', { rx: PI / 2, seg: 8 }); q.cyl(0, .38, .13, .27, .11, '#7a4fa8', { rx: PI / 2, seg: 7 }); }
  function crabBody(q) { lo(q, 0, .3, .28, .27, '#ff8a5c', { seg: 6, rows: 4 }); for (const s of [-1, 1]) { q.box(s * .12, .45, .38, .06, .3, .06, '#ff8a5c'); lo(q, s * .12, .8, .39, .1, '#ffffff', { rows: 4 }); q.box(s * .12, .76, .46, .07, .09, .06, INK); lo(q, s * .4, .2, .46, .2, '#ff6b4a', { sy: .8 }); q.box(s * .5, .05, .2, .5, .08, .08, '#ff8a5c', { rz: s * .4 }); q.box(s * .48, .05, 0, .5, .08, .08, '#ff8a5c', { rz: s * .4 }); } }

  // ---------- đồ chung cho các trò
  const wx = x => C.rooms.r_aqua.x + x, wz = z => C.rooms.r_aqua.z + z, P = C.player;
  // mỗi lượt chơi: bé thoát giữa chừng thì m.tween của khung còn gọi hàm thêm một nhịp, nên chặn lại để không ghi đè phần vừa dọn
  const turn = f => async (m, y) => {
    let live = true; const tw = m.tween; m.tween = (ms, g) => tw(ms, u => { if (live) g(u); });
    m.clean(() => { live = false; P.anim = 'idle'; C.pal.anim = null; for (const h of [C.hero, C.pal]) if (h.a) h.a.root.rotation.x = 0; }); await f(m, y);
  };
  const go = async (m, y, face) => { m.freeze(true); await m.walk(y.x, y.z); P.yaw = face; };
  const pal = (x, z) => { C.pal.spot = { x: wx(x), z: wz(z) }; };
  const cam = (m, x, y, z, yaw, dist, pitch) => m.shot({ x: wx(x), y, z: wz(z), yaw, dist, pitch });
  const tick = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };
  const heart = (p, c = '#ff5d7a') => { for (const s of [-1, 1]) p.ball(s * .13, 0, 0, .19, c, { seg: 6 }); p.cone(0, -.02, 0, .28, .42, c, { rx: PI, seg: 6 }); };
  const tune = (p, c) => { p.ball(-.1, 0, 0, .17, c, { sy: .75, seg: 6 }); p.box(.04, 0, 0, .06, .62, .06, c); p.box(.15, .5, 0, .26, .14, .06, c, { rz: -.4 }); };
  const fly = (m, draw, x, y, z, dx, dy, ms = 1500) => { const h = m.prop(draw, wx(x), y, wz(z), { shadow: false }); h.move(wx(x + dx), y + dy, wz(z), ms).then(() => h.remove()).catch(() => {}); };
  const cheer = (m, ms = 1300) => { C.pal.anim = 'cheer'; if (Math.abs(P.yaw) < 1) C.pal.yaw = P.yaw; m.clean(() => { C.pal.anim = null; }); return m.play('cheer', ms).then(() => { C.pal.anim = null; }); };

  // ---- 1. cho cá ăn: đàn cá ùa tới xoay tròn, rồi xếp thành hình
  const SHAPE = {
    tim: () => Array.from({ length: N }, (_, i) => { const a = i / N * 2 * PI; return [1.95 * sin(a) ** 3, .1 + (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) * .122]; }),
    sao: () => Array.from({ length: N }, (_, i) => { const u = i / N * 10, k = Math.floor(u), f = u - k, q = j => { const r = j % 2 ? .95 : 2.15, a = PI / 2 + j * PI / 5; return [cos(a) * r, sin(a) * r]; }, a = q(k), b = q(k + 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }),
    ca: () => Array.from({ length: N }, (_, i) => { if (i < 15) { const a = .45 + i / 14 * (2 * PI - .9) + PI; return [.45 + cos(a) * 1.5, sin(a) * 1.05]; } if (i < 23) { const [x, y] = [[-1.45, .45], [-1.85, .8], [-2.25, 1.15], [-2.15, .55], [-2.05, 0], [-2.15, -.55], [-2.25, -1.15], [-1.85, -.8]][i - 15]; return [x, y]; } return [1.15, .3]; }),
  };
  const FEED = [['Cá ơi, tới giờ ăn rồi!', 'Dinner time, little fish!'], ['Cá nhỏ bơi thành đàn để đỡ sợ cá lớn.', 'Swim, little fish, swim!']], FORM = { tim: ['Ồ, đàn cá xếp thành trái tim!', 'Look! A heart!'], sao: ['Ồ, đàn cá xếp thành ngôi sao!', 'Look! A star!'], ca: ['Ồ, đàn cá xếp thành con cá khổng lồ!', 'Look! One big fish!'] };
  let lastForm = '';
  async function feed(m, y) {
    const k = (lastForm = pick(Object.keys(SHAPE).filter(a => a !== lastForm))); S.shape = SHAPE[k](); m.clean(() => { S.mode = 'bơi'; if (I) I.eat = 0; });
    pal(-2, -4.4); await go(m, y, -2.4); cam(m, -4.5, 3.3, -5.6, .36, 11.2, .1); await m.say(both(...FEED[0]));
    P.anim = 'hold'; for (let i = 0; i < 3; i++) { for (let j = 0; j < 2; j++) { const f = m.prop(p => { for (let a = 0; a < 3; a++) p.ball(sin(a * 2) * .14, cos(a * 2) * .1, 0, .09, a % 2 ? '#ffb02e' : '#ff7d4d', { seg: 4 }); }, y.x - .2, 1.9 + j * .2, y.z - .2, { shadow: false }); f.move(wx(FUN), 1.5, wz(GZ + .55), 420, .9).then(() => f.remove()).catch(() => {}); } G.sfx('pop'); await m.nap(330); } P.anim = 'idle';
    G.BK.noise(1.2, 700, .12); I.eat = C.now; await m.nap(350); S.mode = 'ăn'; for (let i = 0; i < 6; i++) setTimeout(() => S.mode === 'ăn' && G.BK.note(500 + rnd() * 500, .08, 'sine', .12, 900), 500 + i * 260);
    await m.say(both(...FEED[1])); await m.nap(900); S.mode = 'hình'; I.eat = 0; G.sfx('star'); await m.nap(1300); const c = m.say(both(...FORM[k])); c.catch(() => {}); await m.nap(1000); P.yaw = .3; await Promise.all([cheer(m, 1600), c]); await m.nap(500);
  }

  // ---- 2. trụ sứa: chạm con nào con đó hát một nốt, đổi màu, và giữ màu mới
  const JV = [['Con chạm vào kính, sứa sẽ hát một nốt nhé!', 'Touch the glass! The jellyfish sing!'], ['Sứa không có xương, cũng không có não đâu.', 'So many colors! So pretty!']];
  const TUNES = [[0, 1, 2, 3, 4, 3, 2, 0], [2, 1, 0, 1, 2, 2, 2, 4], [4, 3, 2, 3, 4, 2, 1, 0], [0, 2, 3, 2, 4, 3, 2, 0]];
  async function jelly(m, y) {
    const sing = i => {                                                        // đổi sang màu chưa bạn nào có, nên năm con luôn khác màu
      S.jc[i] = GLOW.findIndex((_, k) => !S.jc.includes(k)); S.jb[i] = C.now; G.BK.note(NOTE[i], .9, 'triangle', .3); G.BK.note(NOTE[i] * 2, .6, 'sine', .1); const [x, z] = JEL[i], c = GLOW[S.jc[i]]; fly(m, p => tune(p, c), x + .3, 3.6, z + .9, .3, 1.9, 1100); };
    pal(-5.7, -2.7); await go(m, y, -1.9); cam(m, -9.3, 2.4, -2, .62, 12.5, .24); const talk = m.say(both(...JV[0])); talk.catch(() => {});
    const L = [0, 1, 2, 3, 4].sort(() => rnd() - .5).slice(0, 3).sort(); for (const i of L) { const [x, z] = JEL[i], a = Math.atan2(-8.1 - x, -1.2 - z); await m.walk(wx(x + sin(a) * 1.95), wz(z + cos(a) * 1.95)); P.yaw = a + PI; P.anim = 'hold'; await m.nap(180); sing(i); await m.nap(480); P.anim = 'idle'; } await talk;
    // chơi tự do: bé chạm con sứa nào trên màn hình, con đó hát. Không chạm nữa thì qua phần kết
    let free = C.now + 4, end = C.now + 13; m.freeze(false); C.W.taps = JEL.map(([x, z], i) => ({ x: wx(x), z: wz(z), h: 2.7, px: 95, fn: () => { P.yaw = Math.atan2(wx(x) - P.x, wz(z) - P.z); sing(i); free = C.now + 3; } })); m.say(both(...JV[1])).catch(() => {}); while (C.now < free && C.now < end) await m.nap(150); C.W.taps = null; m.freeze(true);
    await m.walk(y.x, y.z); P.yaw = .5; const c = cheer(m, 2300); for (const i of pick(TUNES)) { sing(i); await m.nap(270); } await c; await m.nap(300);
  }

  // ---- 3. bể chạm tay: sờ nhẹ sao biển hoặc cua ẩn sĩ, rồi rùa con ngoi lên
  const TV = [['Mình sờ nhẹ bằng hai ngón tay thôi nhé.', 'Touch very softly.'], ['Rùa con ngoi lên thở kìa! Chào rùa!', 'Hello, baby turtle!']], TA = { sao: ['Sao biển đi bằng những bàn chân tí hon.', 'Hello, starfish!'], cua: ['Cua ẩn sĩ lấy vỏ ốc làm nhà đấy.', 'Hello, little crab!'] };
  let lastTouch = '';
  async function touch(m, y) {
    const k = (lastTouch = lastTouch === 'sao' ? 'cua' : lastTouch ? 'sao' : pick(['sao', 'cua'])), [px, pz] = POOL, cy = .62, side = rnd() < .5 ? -1 : 1; let lean = 0; S.crab = false; m.clean(() => { S.crab = true; C.hero.a.root.rotation.x = 0; });
    pal(px + 2.5 * side, 1.9); await go(m, y, 0); cam(m, px, 1.35, 2.5, -.2 * side, 8.4, .36); tick(m, () => { C.hero.a.root.rotation.x = lean; });
    const dip = v => m.tween(350, u => { lean = v ? u * .3 : .3 - u * .3; }), drops = () => { G.BK.noise(.35, 1500, .14); for (let i = 0; i < 4; i++) fly(m, p => p.ball(0, 0, 0, .09, '#c9f6ff', { seg: 5 }), px + (i < 2 ? -1 : 1) * (.6 + (i % 2) * .3), .8, 2.9, (i < 2 ? -1 : 1) * .3, .6, 500); };
    let a, b; if (k === 'sao') a = m.prop(p => { star(p, 0, 0, 0, .75, pick(['#ff8a3d', '#ff5d8f', '#b48cff']), 5); for (const s of [-1, 1]) { p.ball(s * .13, .24, .12, .08, '#ffffff', { seg: 5 }); p.ball(s * .13, .26, .18, .045, INK, { seg: 4 }); } }, wx(px), cy, wz(4.5), { shadow: false }); else { a = m.prop(p => p.at(0, 0, 0, 0, crabShell, .85), wx(px), cy, wz(4.5), { shadow: false }); b = m.prop(p => p.at(0, 0, 0, 0, crabBody, .85), wx(px), cy, wz(4.5), { shadow: false }); b.g.scale.setScalar(.01); }
    const talk = m.say(both(...TV[0])); talk.catch(() => {}); await Promise.all([a.move(wx(px), cy, wz(3.45), 1500), b && b.move(wx(px), cy, wz(3.45), 1500)]); await talk;
    P.anim = 'hold'; await dip(true); drops(); G.BK.note(660, .25, 'sine', .15, 880);
    if (b) { await m.tween(600, u => b.g.scale.setScalar(.01 + u * .99)); G.sfx('pop'); const off = tick(m, t => { b.g.rotation.z = sin(t * 9) * .12; a.g.position.y = b.g.position.y = cy + .14 + Math.abs(sin(t * 5)) * .1; }); await m.say(both(...TA.cua)); off(); }
    else { const off = tick(m, t => { a.g.rotation.y = sin(t * 3) * .35; a.g.scale.set(1 + sin(t * 7) * .07, 1 + sin(t * 5) * .2, 1 - sin(t * 7) * .07); }); await m.say(both(...TA.sao)); off(); }
    const back = [a.move(wx(px - 1.2 * side), cy, wz(3.9), 1300), b && m.tween(400, u => b.g.scale.setScalar(1.001 - u))]; back.forEach(q => q && q.catch(() => {}));
    // rùa con: trồi lên, bơi một vòng, phun nước, thả tim
    const tu = m.prop(p => { turtle(p, .8); for (const s of [-1, 1]) flip(p, .8, s); }, wx(px), .1, wz(4.6), { shadow: false }); G.BK.note(330, .5, 'sine', .2, 660); await m.tween(1700, u => { const r = u * 2 * PI * side; tu.g.position.set(wx(px + sin(r) * 1.0), .2 + Math.min(1, u * 2.4) * .8, wz(4.25 - cos(r) * -.75 - u * .9)); tu.g.rotation.y = r + (side > 0 ? 0 : PI) * (1 - u) + PI / 2 * u; tu.g.rotation.z = (1 - u) * .4; });
    drops(); const off = tick(m, t => { tu.g.rotation.x = sin(t * 3) * .1; tu.g.position.y = 1.14 + sin(t * 4) * .05; }); const hi = m.say(both(...TV[1])); hi.catch(() => {}); for (let i = 0; i < 4; i++) { fly(m, heart, px + (i - 1.5) * .7, 2.75, 2.2, (i - 1.5) * .3, 1.1, 1500); G.sfx('pop'); await m.nap(230); } await hi; await dip(false); P.anim = 'idle'; await cheer(m, 1100); off(); G.BK.noise(.4, 900, .12); await m.tween(800, u => { tu.g.position.y = 1.14 - u * 1.3; tu.g.rotation.z = -u * .5; });
  }

  // ---- 4. tàu ngầm: hai bé chui qua cửa tròn, lặn dọc vách kính, bật đèn pha gặp một bạn biển sâu
  const SV = [['Tàu ngầm lặn xuống biển sâu đây!', 'Down, down, down we go!'], ['Chào bạn nhé, mình về đây!', 'Bye-bye! Up we go!']];
  const limb = (p, x1, y1, x2, y2, z, col) => p.box(x1, y1, z, .1, Math.hypot(x2 - x1, y2 - y1) + .04, .1, col, { rz: -Math.atan2(x2 - x1, y2 - y1) });   // một đốt chân nối hai điểm
  const DEEP = {
    can: { y: 2.3, say: ['Cá cần câu có cái đèn nhỏ trên đầu!', 'This fish has a lamp!'], draw(p) { p.ball(0, 0, 0, .85, '#8a5fc0', { sy: .85, sz: .7, seg: 9, top: '#b48cf0' }); p.cone(-1.05, 0, 0, .55, .7, '#7048a8', { rz: -PI / 2, seg: 4 }); p.box(.55, -.3, 0, .5, .12, .9, '#4a2a78', { rz: .2 }); for (let i = 0; i < 4; i++) p.box(.4 + i * .13, -.24, .5 - i * .08, .08, .13, .05, '#ffffff'); p.ball(.42, .25, .5, .22, '#ffffff', { seg: 7 }); p.ball(.5, .25, .66, .12, INK, { seg: 6 }); p.box(.3, .65, 0, .07, .65, .07, '#8a5fc0', { rz: -.35 }); p.box(.72, 1.2, 0, .5, .07, .07, '#8a5fc0'); p.ball(1.1, 1.18, 0, .22, '#fff59a', { seg: 7, flat: 1 }); p.part(.1, -.15, .62, q => q.ball(-.2, 0, .05, .34, '#d0b0ff', { sy: .55, sz: .25, seg: 6 }), (g, t) => { g.rotation.y = sin(t * 7) * .5; }); } },
    muctai: { y: 2.45, say: ['Bạch tuộc bơi bằng hai cái vây giống tai!', 'An octopus! Its fins look like ears!'], draw(p) { p.ball(0, .2, 0, .75, '#ff9f6b', { sy: .95, seg: 9, top: '#ffc49a' }); for (let i = 0; i < 7; i++) p.cone(cos(i * .9) * .5, -.5, sin(i * .9) * .42, .2, .85, '#ff8a5c', { rx: PI, seg: 5 }); p.cyl(0, -.55, 0, .82, .5, '#ff9f6b', { r2: .6, seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .28 + .1, .2, .62, .17, '#ffffff', { seg: 6 }); p.ball(s * .28 + .13, .2, .75, .1, INK, { seg: 6 }); p.part(s * .55, .6, 0, q => q.ball(s * .35, .12, 0, .48, '#ff7d5c', { sy: .3, sz: .6, rz: s * .4, seg: 7 }), (g, t) => { g.rotation.z = s * sin(t * 5) * .55; }); } p.box(.12, -.1, .7, .28, .06, .05, '#a8434f'); } },
    mucsang: { y: 2.35, say: ['Mực đom đóm tự phát sáng lấp lánh!', 'A little squid! It glows!'], draw(p) { p.ball(.2, 0, 0, .5, '#6f7fe8', { sy: .75, sz: .75, seg: 8 }); p.cone(-.05, 0, 0, .48, 1.5, '#8f9ff8', { rz: PI / 2, seg: 8 }); for (const s of [-1, 1]) { p.cone(-1.15, s * .1, 0, .4, .5, '#b8c4ff', { rz: s > 0 ? 0 : PI, seg: 4 }); } for (let i = 0; i < 5; i++) p.box(1.05, -.26 + i * .13, (i % 2) * .16 - .08, 1, .07, .07, '#8f9ff8', { rz: (i - 2) * .12 }); for (let i = 0; i < 11; i++) p.ball(-.9 + (i * .173) % 1.4, sin(i * 2.2) * .26, .42 - Math.abs(sin(i)) * .08, .07, '#7ffcff', { seg: 4, flat: 1 }); for (let i = 0; i < 3; i++) p.ball(1.55, -.24 + i * .24, 0, .09, '#7ffcff', { seg: 5, flat: 1 }); p.ball(.32, .06, .36, .19, '#ffffff', { seg: 7 }); p.ball(.36, .06, .51, .11, INK, { seg: 6 }); } },
    cuanhen: { y: 1.75, say: ['Cua nhện dang chân rộng hơn cả chiếc giường!', 'So many long, long legs!'], draw(p) { p.ball(0, .1, 0, .58, '#ff7d4d', { sy: .75, sz: .8, seg: 8, top: '#ffb08a' }); for (let i = 0; i < 6; i++) p.ball(sin(i * 1.1) * .34, .42, cos(i * 1.1) * .2, .08, '#ffd9c0', { seg: 4 }); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const z = -.1 + i * .1, kx = s * (1.2 - i * .2), ky = .9 - i * .24; limb(p, s * .36, .12, kx, ky, z, '#ff8f5c'); limb(p, kx, ky, s * (1.6 - i * .3), -1, z, '#ffd9b0'); } limb(p, s * .3, -.05, s * .55, -.35, .45, '#ff8f5c'); p.ball(s * .2, .2, .45, .13, '#ffffff', { seg: 6 }); p.ball(s * .2, .2, .55, .075, INK, { seg: 5 }); p.ball(s * .55, -.35, .55, .2, '#ff6b3d', { seg: 5 }); } } },
  };
  let bag = [];
  async function sub(m, y) {
    if (!bag.length) bag = Object.keys(DEEP).sort(() => rnd() - .5); const f = DEEP[bag.pop()], u0 = S.sub, hero = C.hero.a.root, pl = C.pal.a.root, s1 = hero.scale.x, s2 = pl.scale.x, K = .56, L = C.lights, h0 = L.hemi.intensity, n0 = L.sun.intensity, bg = C.scene.background, b0 = bg.clone(), T = window.THREE; let ride = null;
    const light = v => { S.dim = v; L.hemi.intensity = h0 * (.26 + .74 * v); L.sun.intensity = n0 * (.2 + .8 * v); bg.copy(b0).multiplyScalar(.12 + .88 * v); };
    m.clean(() => { hero.scale.setScalar(s1); pl.scale.setScalar(s2); hero.rotation.x = pl.rotation.x = 0; if (P.anim === 'sit') P.anim = 'idle'; C.pal.anim = null; S.dim = 1; S.mode = 'bơi'; Object.assign(u0, { x: DOCK, y: 1.75, beam: 0, tilt: 0 }); if (C.in) { L.hemi.intensity = h0; L.sun.intensity = n0; bg.copy(b0); } });
    pal(DOCK - 1.6, -4.4); await go(m, y, PI); const v = { x: wx(DOCK), y: 2.3, z: wz(-6.4), yaw: 0, dist: 10, pitch: .16 }; m.shot(v); m.say(both(...SV[0])).catch(() => {}); await m.nap(300);
    // nhảy vào tàu, nhỏ dần cho vừa khoang (trông như ở xa hơn)
    const from = { x: y.x, z: y.z }, q0 = { x: C.pal.x, z: C.pal.z }, seat = (r, a, dx, e, s) => { const X = wx(u0.x + dx), Y = .14 + u0.y + .42 + sin(C.now * 1.4) * .08, Z = wz(-7.12), k = Math.max(0, Math.min(1, e)); r.position.set(a.x + (X - a.x) * k, .14 + (Y - .14) * k + sin(k * PI) * .9, a.z + (Z - a.z) * k); r.scale.setScalar(s * (1 - (1 - K) * k)); };
    ride = [0, 0]; tick(m, () => { seat(hero, from, -.32, ride[0], s1); seat(pl, q0, .55, ride[1], s2); hero.rotation.y = pl.rotation.y = ride[0] > .5 ? ride[2] || 0 : PI; });
    G.sfx('pop'); await m.tween(750, u => { ride[0] = u; }); P.anim = 'sit'; ride[2] = -.55; G.sfx('pop'); await m.tween(700, u => { ride[1] = u; }); C.pal.anim = 'sit';
    // lặn: đèn trời tối dần
    S.mode = 'tránh'; G.BK.noise(1.6, 300, .16); G.BK.note(180, 1.4, 'sine', .14, 90); const fx = -4.6, pr = m.prop(f.draw, wx(fx - 1.2), f.y, wz(-7.3), { shadow: false, s: 1.22 }), mat = new T.MeshBasicMaterial({ vertexColors: true }); m.clean(() => mat.dispose()); pr.g.traverse(o => { if (o.isMesh) o.material = mat; }); mat.color.setScalar(0); pr.g.visible = false;
    await m.tween(3600, u => { u0.x = DOCK + (.05 - DOCK) * u; u0.y = 1.75 + (f.y + .15 - 1.75) * u + sin(u * PI) * .8; u0.tilt = sin(u * PI) * .1; v.x = wx(DOCK + (-2 - DOCK) * u); v.y = 2.3 + .4 * u; v.dist = 10 - u * .8; light(1 - .78 * Math.min(1, u * 1.3)); });
    pr.g.visible = true; G.BK.note(900, .12, 'square', .08); await m.tween(700, u => { u0.beam = u; mat.color.setScalar(.12 + u * 1.18); pr.g.position.x = wx(fx - 1.2 + u * 1.2); }); G.sfx('star');
    const off = tick(m, t => { pr.g.position.y = f.y + .14 + (f === DEEP.cuanhen ? Math.abs(sin(t * 3)) * .08 : sin(t * 1.8) * .18); pr.g.rotation.z = sin(t * 2.2) * .07; }); await m.say(both(...f.say)); C.pal.anim = P.anim = 'cheer'; for (let i = 0; i < 3; i++) fly(m, heart, fx + (i - 1) * .7, f.y + 1, -6.5, 0, 1.3, 1300); G.sfx('pop'); await m.nap(1200); C.pal.anim = P.anim = 'sit';
    m.say(both(...SV[1])).catch(() => {}); await m.tween(700, u => { u0.beam = 1 - u; mat.color.setScalar(1.3 - u * 1.2); pr.g.position.x = wx(fx - u * 1.5); }); off(); pr.g.visible = false; ride[2] = .5; await m.tween(2700, u => { const k = 1 - u; u0.x = DOCK + (.05 - DOCK) * k; u0.y = 1.75 + (f.y + .15 - 1.75) * k + sin(u * PI) * .8; u0.tilt = -sin(u * PI) * .1; v.x = wx(DOCK + (-2 - DOCK) * k); v.y = 2.3; v.dist = 10; light(1 - .78 * Math.max(0, k * 1.3 - .3)); });
    P.anim = 'idle'; C.pal.anim = null; ride[2] = 0; G.sfx('pop'); await Promise.all([m.tween(750, u => { ride[0] = 1 - u; }), m.tween(750, u => { ride[1] = 1 - u; })]); ride[2] = 0; P.yaw = 0; await m.nap(200);
  }

  // ---- 5. gọi cá voi bằng loa vỏ ốc: bé hát ba nốt, cá voi hát lại đúng ba nốt đó rồi lướt qua
  const WV = [['Cá voi ơi, bạn có nghe không?', 'Hello, whale! Can you hear me?'], ['Cá voi hát, bạn ở rất xa vẫn nghe.', 'The whale sings back!']], WE = [['Có cả cá voi con bơi cùng mẹ!', 'A mommy and a baby!'], ['Cá voi to hơn cả chiếc xe buýt!', 'Wow! It is so big!']];
  const whale = (p, s, col, hi, n = 24) => p.at(0, 0, 0, 0, q => {                                          // đầu hướng -x, dẹp theo z để vừa khoảng nước sau kính
    q.ball(0, 0, 0, 3.6, col, { ry2: 1.6, sz: .19, seg: n, top: hi }); q.ball(-.5, -.42, .05, 3.0, '#f4f8ff', { ry2: 1.24, sz: .25, seg: n }); q.ball(3.2, .25, 0, 1.9, col, { ry2: .72, sz: .22, seg: 9, rz: .12, top: hi });
    for (let i = 0; i < 4; i++) q.box(-1.1 + i * .1, -.62 - i * .2, .7 - i * .05, 2.6 - i * .35, .05, .05, '#b9cbe6'); q.box(-2.35, -.32, .66, 1.4, .09, .2, '#27507f', { rz: -.18, ry: -.22 });
    q.ball(-1.75, .22, .62, .24, '#ffffff', { seg: 7 }); q.ball(-1.8, .22, .78, .15, INK, { seg: 7 }); q.ball(-1.86, .29, .9, .05, '#ffffff', { seg: 4 }); q.ball(-1.35, -.12, .66, .26, '#ff9fb8', { sy: .6, sz: .3, seg: 6 }); q.cone(1.7, 1.25, 0, .4, .6, col, { rz: -.6, seg: 4 }); for (let i = 0; i < 5; i++) q.ball(-2.9 + i * .22, .75 + (i % 2) * .17, .35, .09, hi, { seg: 4 });
  }, s);
  const whaleMove = (p, s, col) => { p.part(-.5 * s, -.75 * s, .75 * s, q => q.ball(.75 * s, -.35 * s, 0, 1.15 * s, col, { sy: .28, sz: .12, rz: -.5, seg: 7, top: '#8fc4ff' }), (g, t) => { g.rotation.z = sin(t * 1.6) * .4; }); p.part(4.7 * s, .5 * s, 0, q => { for (const k of [-1, 1]) q.ball(.65 * s, k * .5 * s, 0, .95 * s, col, { sy: .3, sz: .16, rz: k * .75, seg: 7, top: '#8fc4ff' }); }, (g, t) => { g.rotation.z = sin(t * 1.6 + 1) * .28; g.scale.y = .8 + sin(t * 1.6) * .25; }); };
  async function call(m, y) {
    const calf = rnd() < .5, L = [0, 1, 2].map(() => Math.floor(rnd() * 5)); pal(3, -4.2); await go(m, y, -1.2); cam(m, .7, 2, -4.8, -.42, 8.2, .2); await m.say(both(...WV[0]));
    P.anim = 'hold'; for (const i of L) { G.BK.note(NOTE[i], .55, 'triangle', .3); const c = GLOW[i]; fly(m, p => tune(p, c), -.2, 2.1, -5.3, -.9 + rnd() * .8, 2.2, 1300); await m.nap(480); } P.anim = 'idle'; P.yaw = PI; cam(m, .6, 3.1, -6, -.16, 13, .14); await m.nap(700);
    // từ xa vọng lại
    const dir = rnd() < .5 ? 1 : -1, w = m.prop(p => { whale(p, 1.18, '#3f7fd0', '#7fb8f5'); whaleMove(p, 1.18, '#356fb8'); }, wx(19 * dir), 4, wz(-7.25), { shadow: false, ry: dir > 0 ? 0 : PI }); if (dir < 0) w.g.scale.z = -1;
    const back = m.say(both(...WV[1])); back.catch(() => {}); for (const i of L) { G.BK.note(NOTE[i] / 2, 1.1, 'sine', .34, NOTE[i] / 2 * .8); G.BK.note(NOTE[i] / 4, 1.1, 'sine', .2); await m.nap(600); }
    const c = calf && m.prop(p => { whale(p, .42, '#5f9fe8', '#a8d4ff', 14); whaleMove(p, .42, '#4f8fd8'); }, wx(23 * dir), 2.2, wz(-6.75), { shadow: false, ry: dir > 0 ? 0 : PI }); if (c && dir < 0) c.g.scale.z = -1;
    let at = 0; const pass = async () => { const t0 = C.now, T = 7.2; let sung = 0; await m.tween(T * 1000, () => { const u = (at = Math.min(1, (C.now - t0) / T)), e = u < .38 ? u * 1.18 : u < .66 ? .4484 + (u - .38) * .35 : .5464 + (u - .66) * 1.334, x = 19 - 38 * e; w.g.position.set(wx(x * dir), 4 + sin(u * 9) * .25, wz(-7.25)); w.g.rotation.z = sin(u * 9 + 1) * .05; if (c) c.g.position.set(wx((x + 3.6) * dir), 2.05 + sin(u * 16) * .22, wz(-6.75)); if (u > .42 && !sung) { sung = 1; L.forEach((i, k) => setTimeout(() => C.busy && G.BK.note(NOTE[i] / 2, .9, 'sine', .3, NOTE[i] / 2 * .85), k * 350)); } }); at = 1; };
    const p = pass(); p.catch(() => {}); await back; while (at < .36) await m.nap(60); P.yaw = -.25; const j = cheer(m, 2300); await m.say(both(...WE[calf ? 0 : 1])); for (let i = 0; i < 4; i++) { fly(m, heart, -1.6 + i * 1.3, 2.4, -5.4, 0, 2, 1500); G.sfx('pop'); await m.nap(170); } await j; P.yaw = C.pal.yaw = dir > 0 ? -2.4 : 2.4; await p; P.yaw = C.pal.yaw = 0; await m.nap(500);
  }

  // ---- 6. trồng san hô con: rạn mọc thêm một cụm màu, còn lại mãi (đầy bảy cụm thì cụm cũ nhất ra biển lớn)
  const CV = [['Mình trồng san hô con lên rạn nhé.', "Let's plant a baby coral!"], ['San hô là nhiều con vật tí hon, không phải cây.', 'Grow, coral, grow!'], ['Cá có thêm nhà mới rồi!', 'A new home for the fish!']];
  async function plant(m, y) {
    let k = S.cor.findIndex((c, i) => i < 7 && !c); const old = k < 0; if (old) k = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => S.cor[a].n - S.cor[b].n)[0];
    const n = Math.max(0, ...S.cor.map(c => (c ? c.n : 0))) + 1, used = S.cor.map(c => c && c.c), free = REEF.map((_, i) => i).filter(i => !used.includes(i)), col = pick(free.length ? free : REEF.map((_, i) => i).filter(i => !S.cor[k] || i !== S.cor[k].c)), sx = BED[0] + SLOT[k][0], sz = BED[1] + SLOT[k][1];
    m.clean(() => { S.cor.forEach(c => { if (c) c.g = 1; }); C.hero.a.root.rotation.x = 0; }); pal(BED[0] + 2.4, 2.1); m.freeze(true); await m.walk(wx(sx), y.z); P.yaw = 0; cam(m, BED[0], 1.3, 2.7, .16, 8.6, .36);
    const kid = m.prop(p => { twig(p, 0, .12, 0, .42, REEF[col]); rock(p, 0, .08, 0, .22, '#c9b79a'); }, wx(sx), 2.5, wz(2.6), { shadow: false }); P.anim = 'hold'; const bob = tick(m, t => { kid.g.rotation.y = sin(t * 2) * .4; }); await m.say(both(...CV[0]));
    if (old) { const c = S.cor[k]; await m.tween(700, u => { c.g = 1.001 - u; }); S.cor[k] = null; }                                                            // nhường chỗ
    await kid.move(wx(sx), .62, wz(sz), 900, .5); bob(); P.anim = 'idle'; G.BK.noise(.3, 900, .14); let lean = .28; const off = tick(m, () => { C.hero.a.root.rotation.x = lean; }); m.say(both(...CV[1])).catch(() => {}); await m.nap(350);
    S.cor[k] = { c: col, n, g: .05 }; keep(); tint(); kid.remove(); const c = S.cor[k]; for (let i = 0; i < 3; i++) { const a = c.g, b = [.45, .8, 1.12][i]; G.BK.note([392, 494, 587][i], .35, 'triangle', .22, [440, 554, 659][i]); await m.tween(520, u => { c.g = a + (b - a) * u; }); await m.nap(260); } await m.tween(300, u => { c.g = 1.12 - u * .12; lean = .28 * (1 - u); }); G.sfx('star');
    // cá nhỏ tới xem nhà mới
    const fc = pick(['#ff8a3d', '#ffd23f', '#6fd0ff']), fs = [0, 1].map(i => m.prop(p => { p.ball(0, 0, 0, .22, fc, { sy: .7, sz: .45, seg: 6 }); p.box(.03, -.15, 0, .07, .3, .2, '#ffffff'); p.cone(-.36, 0, 0, .15, .22, fc, { rz: -PI / 2, seg: 3 }); p.box(.13, .02, 0, .06, .07, .2, INK); }, wx(sx), -1, wz(sz), { shadow: false })), t0 = C.now; const swim = tick(m, t => fs.forEach((f, i) => { const a = (t - t0) * 2.1 + i * PI, r = .72, e = Math.min(1, (t - t0) * 1.4); f.g.position.set(wx(sx + cos(a) * r), .14 + 1.0 + sin(t * 3 + i) * .1 + sin(e * PI) * .7, wz(sz - sin(a) * r * .7)); f.g.rotation.y = a + PI / 2; f.g.scale.setScalar(e); }));
    const j = cheer(m, 1500); await m.say(both(...CV[2])); await j; await m.nap(500); off(); swim(); await m.tween(450, u => fs.forEach(f => { f.g.position.y -= .03; f.g.scale.setScalar(1.001 - u); }));
  }

  C.room({
    id: 'r_aqua', block: 'aqua', door: [0, -3.8], icon: '🐠', name: 'Đường hầm dưới biển', size: [W, D], high: H, wall: '#0f5f9e', floor: '#62bfd0', plank: '#74cddb', bg: '#2a9bd4', build,
    enter() { if (!I && C.rooms.r_aqua.g) init(C.rooms.r_aqua.g); if (I && S.kid !== G.KID) { load(); tint(); } },
    people: [
      { look: { kind: 'woman', seed: 1, hair: '#3a2a22', top: '#2b3f66', sleeve: '#2b3f66', bottom: '#2b3f66', belly: '#ff7a6b', shoes: '#ffd23f', extraHead(p) { p.box(0, .92, .5, .72, .3, .14, '#ffd23f'); p.box(0, .97, .56, .58, .2, .1, '#8fe6ff'); p.cyl(.66, .35, .1, .05, 1.05, '#ff7a6b', { seg: 5 }); }, extraBody(p) { for (const s of [-1, 1]) p.cyl(s * .2, .6, -.5, .18, .85, '#ffd23f', { seg: 7 }); } }, at: [5.4, -4.4], face: -.1 },   // cô thợ lặn
      { look: { kind: 'duck', color: '#33415f', top: '#33415f', sleeve: '#33415f', belly: '#ffffff', shoes: '#ff9f43', s: .85, extraHead(p) { p.ball(0, .5, .16, .5, '#ffffff', { sy: .8, seg: 10 }); for (const s of [-1, 1]) p.ball(s * .2, .62, .64, .085, INK, { seg: 6 }); }, extraBody(p) { p.cyl(0, 1.35, 0, .44, .2, '#ff7a6b', { r2: .4, seg: 10 }); p.box(.22, .95, .42, .18, .45, .08, '#ff7a6b'); p.ball(0, .95, .2, .42, '#ffffff', { sy: 1.05, sz: .75, seg: 9 }); } }, at: [11.3, 1.3], face: -.9 },   // chim cánh cụt con
    ],
    spots: [
      { id: 'choan', at: [-3.6, -4.6], icon: '🐟', name: 'Cho cá ăn', r: 2.6, h: 3.6, run: turn(feed), lines: () => say2([...FEED, ...Object.values(FORM)]) },
      { id: 'sua', at: [-8.1, -1.2], icon: '🎵', name: 'Nghe sứa hát', r: 2.8, h: 3.4, run: turn(jelly), lines: () => say2(JV) },
      { id: 'betay', at: [POOL[0], 1.2], icon: '🐢', name: 'Bể chạm tay', r: 2.8, h: 3.2, run: turn(touch), lines: () => say2([...TV, ...Object.values(TA)]) },
      { id: 'tau', at: [DOCK, -4.5], icon: '🚢', name: 'Lái tàu ngầm', r: 2.8, h: 4.4, run: turn(sub), lines: () => say2([...SV, ...Object.values(DEEP).map(d => d.say)]) },
      { id: 'cavoi', at: [1.3, -4.5], icon: '🐋', name: 'Gọi cá voi', r: 2.6, h: 3.6, run: turn(call), lines: () => say2([...WV, ...WE]) },
      { id: 'sanho', at: [BED[0], 2.2], icon: '🪸', name: 'Trồng san hô', r: 2.8, h: 3, run: turn(plant), lines: () => say2(CV) },
    ],
  });
  C.rooms.r_aqua.S = S;                                                                             // cho máy thử xem trạng thái
})();


// ===== Trong nhà: Xưởng Vẽ. Sơn bảy màu chảy từ trần, tấm toan lớn để ném bóng sơn, ba vạc màu, bàn xoay gốm, giấy trải sàn, cáo hoạ sĩ, bàn cắt giấy =====
// Tranh, gốm, hoa giấy bé làm ra thì ở lại trong phòng (nhóm S.home) tới lần vào sau.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN, bean = () => G.KID === 'bean';
  const RB = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#6a7be8', '#b47cf0'], CREAM = '#fffaf0', WOOD = '#e0a35c', DARK = '#8a5a34', INK = '#3a2a4d', TIN = '#d5dfeb', CLAY = '#c98d6b', PINK = '#ff9fc0';
  const RED = '#ff4d5e', SUN = '#ffd23f', BLUE = '#3f8ef0', ORANGE = '#ff9430', GREEN = '#5cc653', PURPLE = '#a565ea';
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)], mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const say = (m, v, e) => { const s = m.say(bean() ? EN(e) : v); s.catch(() => { }); return s; };
  const S = { n: {} };                                                                        // các nhóm cử động của phòng, và số lần đã chơi

  // ---------- cọ phẳng: mặt tròn, đa giác nhìn về phía nam (+z)
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const face = (p, x, y, z, r, c, o = {}) => p.raw(own('c' + (o.n || 10), T => new T.CircleGeometry(1, o.n || 10)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, rz: o.rz || 0 });
  const poly = (p, pts, x, y, z, c, o = {}) => { const T = p.T, g = new T.ShapeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a)))); return p.raw(g, x, y, z, o.s || 1, o.s || 1, 1, c, { flat: 1, rz: o.rz || 0 }); };
  const rect = (p, x, y, z, w, h, c, rz = 0) => p.raw(own('q', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, rz });      // (x, y) là tâm
  const smile = (p, x, y, z, r, c = INK, k = .16) => p.raw(own('s' + k, T => new T.RingGeometry(1 - k, 1 + k, 9, 1, PI + .35, PI - .7)), x, y, z, r, r, 1, c, { flat: 1 });
  const eyes = (p, x, y, z, d, r) => { for (const s of [-1, 1]) { face(p, x + s * d, y, z, r, INK, { sy: 1.2, n: 8 }); face(p, x + s * d + r * .3, y + r * .45, z + .02, r * .36, '#ffffff', { n: 6 }); } };
  const lay = (p, x, y, z, fn, s = 1) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(-PI / 2, 0, 0)), new T.Vector3(s, s, s))); fn(p); p.M = old; };   // đặt mặt phẳng nằm xuống sàn: trục y của hình chỉ về phía bắc
  const flat = (p, x, z, r, c, y, n = 12) => lay(p, x, y, z, q => face(q, 0, 0, 0, r, c, { n }));
  const can = (p, x, y, z, r, h, c, seg = 8, r2) => { p.cyl(x, y, z, r, h, c, { seg, open: 1, r2 }); };
  const half = (p, x, y, z, r, h, c, r2 = r) => p.raw(own('h' + (r2 / r).toFixed(2), T => new T.CylinderGeometry(r2 / r, 1, 1, 5, 1, true, -PI / 2, PI).translate(0, .5, 0)), x, y, z, r, h, r, c);      // nửa trước của hũ sát tường
  const gem = (p, x, y, z, r, c, sy = 1) => p.raw(own('gem', T => new T.IcosahedronGeometry(1, 0)), x, y, z, r, r * sy, r, c);                                // viên nhỏ 20 tam giác
  const stick = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 4, open: 1, ...o });
  const brim = (p, x, y, z, r, k, c, n = 16) => { can(p, x, y - k, z, r, k * 1.6, c, n); lay(p, x, y + k * .6, z, q => p.raw(own('br' + n + (k / r).toFixed(2), T => new T.RingGeometry(1 - k / r * 1.6, 1, n, 1)), 0, 0, 0, r, r, 1, c, { flat: 1 })); };   // vành miệng thùng
  // vệt sơn bắn: thân lượn sóng và mấy giọt văng
  const blob = (p, x, y, z, r, c, seed = 0, drops = 5) => {
    const P = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI, k = 1 + .11 * sin(a * (4 + Math.abs(Math.round(seed * 3)) % 4) + seed) + .1 * sin(a * 3 + seed * 2.3); P.push([cos(a) * r * k, sin(a) * r * k]); } poly(p, P, x, y, z, c);
    for (let i = 0; i < drops; i++) { const a = i * 2 * PI / drops + seed, d = r * (1.32 + .22 * sin(i * 4 + seed)); face(p, x + cos(a) * d, y + sin(a) * d, z, r * (.1 + .07 * ((i * 3) % 4) / 3), c, { n: 7 }); }
  };
  const paw = (p, x, z, y, s, c, ry) => p.at(x, y, z, ry, q => lay(q, 0, 0, 0, k => { face(k, 0, 0, 0, .16 * s, c, { n: 6 }); for (const a of [-1, 0, 1]) face(k, a * .16 * s, .21 * s - Math.abs(a) * .05 * s, 0, .065 * s, c, { n: 5 }); }));
  const easel = (p, w, h, draw, y = 1.15) => { for (const s of [-1, 1]) p.box(s * w * .42, 0, .02, .13, y + h + .35, .13, DARK, { rz: s * .1 }); p.box(0, 0, -.75, .13, y + h, .13, DARK, { rx: .2 }); p.box(0, y - .17, .16, w + .3, .14, .36, WOOD); p.box(0, y, .1, w, h, .1, CREAM); draw && p.at(0, y + h / 2, .19, 0, draw); };

  // ---------- giữ đồ lại trong phòng: mỗi ngăn một nhóm
  const mk = draw => { const p = new C.Paint(); draw(p); return p.mesh(); };
  const put = (slot, g) => { const o = S.kept[slot]; if (o) { S.home.remove(o); o.traverse(k => { if (k.geometry) k.geometry.dispose(); if (k.isInstancedMesh) k.dispose(); }); } if (g) { S.kept[slot] = g; S.home.add(g); } else delete S.kept[slot]; return g; };
  const pose = (m, f) => { const k = (t, dt) => f(C.hero.a, t, dt); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); return () => C.W.ticks.delete(k); };          // chạy sau khung nên đặt được tay, chỗ ngồi của bé
  const arms = (a, lx, rx = lx, z = .1) => { a.rig.armL.rotation.x = lx; a.rig.armR.rotation.x = rx; a.rig.armL.rotation.z = z; a.rig.armR.rotation.z = -z; };
  const backTo = (m, x, z) => { let off = false; const tw = m.tween; m.tween = (ms, f) => tw(ms, u => { if (!off) f(u); }); m.clean(() => { off = true; if (C.in) { C.player.x = x; C.player.z = z; } C.player.anim = 'idle'; C.pal.anim = null; }); };                       // off: khung còn gọi f(u) một lần sau khi đã dọn, nên chặn ở đây
  const pop = (g, u, s = 1) => g.scale.setScalar(Math.max(.001, s * (u < .7 ? u / .7 * 1.18 : 1.18 - (u - .7) / .3 * .18)));
  const grow = (m, g, ms, s = 1) => { m.clean(() => g.scale.setScalar(s)); return m.tween(ms, u => pop(g, u, s)); };                    // đồ ở lại phòng: thoát giữa chừng vẫn đủ cỡ
  const drop = (m, slot, g) => m.clean(() => { if (S.kept[slot] === g) put(slot, null); });                                             // đồ cũ đang cất đi dở thì bỏ hẳn
  const DO = [523, 587, 659, 784, 880, 1047, 1175, 1319], note = (i, d = .25, v = .16) => G.BK && G.BK.note(DO[i % 8], d, 'triangle', v);
  const puff = (m, x, y, z, c, n = 8, r = 1.3) => { const g = m.prop(p => { for (let i = 0; i < n; i++) p.ball(cos(i * 2 * PI / n), sin(i * 2 * PI / n) * .8, 0, .14, Array.isArray(c) ? c[i % c.length] : c, { seg: 5, flat: 1 }); }, x, y, z, { shadow: false }); m.tween(600, u => { g.g.scale.setScalar(.2 + u * r); if (u > .97) g.g.visible = false; }).then(() => g.remove(), () => { }); };

  // ---------- 1. tranh ném sơn: vệt sơn mọc mắt thành cá, gà con, quái vật nhỏ
  const LIFE = {
    ca(q, r, i) { const f = i % 2 ? -1 : 1; poly(q, [[-r * .8, 0], [-r * 1.75, r * .7], [-r * 1.5, 0], [-r * 1.75, -r * .7]].map(a => [a[0] * f, f > 0 ? a[1] : -a[1]]), 0, 0, -.012, RB[(i + 3) % 7]); face(q, r * .45 * f, r * .22, .03, r * .27, '#ffffff'); face(q, r * .52 * f, r * .22, .05, r * .14, INK, { n: 8 }); smile(q, r * .55 * f, -r * .18, .03, r * .24); poly(q, [[0, 0], [-r * .5 * f, r * .22], [-r * .5 * f, -r * .3]], -r * .02 * f, -r * .15, .03, '#ffffff'); for (let k = 0; k < 3; k++) face(q, (r * 1.2 + k * .1) * f, r * (.5 + k * .42), .03, .06 + k * .025, '#9fdcff', { n: 8 }); },
    ga(q, r, i) { eyes(q, 0, r * .28, .03, r * .32, r * .13); poly(q, [[-r * .2, 0], [0, -r * .3], [r * .2, 0], [0, r * .12]], 0, r * .06, .05, i % 2 ? '#ff7a1a' : SUN); for (const s of [-1, 1]) { rect(q, s * r * .3, -r * 1.25, -.012, .06, r * .6, '#ff8a2a'); for (const a of [-.6, 0, .6]) rect(q, s * r * .3 + a * .13, -r * 1.55, -.012, .05, .2, '#ff8a2a', a); face(q, s * r * .92, -r * .12, .03, r * .32, '#ffffff', { sy: 1.4, rz: s * .5, n: 8 }); face(q, s * r * .55, 0, .03, r * .14, '#ffb0b8', { n: 7 }); } for (const a of [-.35, 0, .35]) face(q, a * r * .6, r * 1.2, -.012, r * .17, RED, { sy: 1.6, rz: -a, n: 7 }); },
    ma(q, r, i) { const n = 1 + i % 3; for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * r * .62, R = n === 1 ? r * .4 : r * .29; face(q, x, r * .28, .03, R, '#ffffff'); face(q, x + R * .15, r * .26, .05, R * .5, INK, { n: 8 }); face(q, x + R * .3, r * .34, .07, R * .17, '#ffffff', { n: 5 }); } const P = []; for (let k = 0; k <= 8; k++) { const a = PI + k * PI / 8; P.push([cos(a) * r * .5, sin(a) * r * .42]); } poly(q, P, 0, -r * .12, .03, INK); for (const s of [-1, 1]) { poly(q, [[-.09, 0], [.09, 0], [0, -.16]].reverse(), s * r * .22, -r * .12, .05, '#ffffff'); poly(q, [[-r * .18, 0], [r * .18, 0], [s * r * .12, r * .55]], s * r * .55, r * .82, -.012, RB[(i + 4) % 7]); rect(q, s * r * .4, -r * 1.15, -.012, r * .2, r * .5, INK); face(q, s * r * .48, -r * 1.42, -.01, r * .2, INK, { sy: .6, n: 8 }); } },
  };

  // ---------- 2. mặt sơn trong bồn: hai màu xoắn vào nhau rồi hoà thành màu mới
  function swirl(a, b, to) {
    const T = window.THREE, R = 7, N = 36, P = [], K = [], I = [], A = new T.Color(a), B = new T.Color(b), M = new T.Color(to), c = new T.Color(), n = [];
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) { const t = i / N * 2 * PI, r = j / R; P.push(cos(t) * r * 1.36, 0, -sin(t) * r * 1.36); n.push(0, 1, 0); K.push(1, 1, 1); if (j < R && i < N) { const v = j * (N + 1) + i, w = v + N + 1; I.push(v, w, v + 1, v + 1, w, w + 1); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I);
    const grp = new T.Group(); grp.add(new T.Mesh(g, C.mat()));
    const set = (twist, spin, u) => { const k = g.attributes.color; for (let j = 0, v = 0; j <= R; j++) for (let i = 0; i <= N; i++, v++) { const w = clamp(.5 + sin(i / N * 4 * PI + j / R * twist - spin) * 3, 0, 1); c.copy(A).lerp(B, w).lerp(M, u); k.setXYZ(v, c.r, c.g, c.b); } k.needsUpdate = true; };
    set(0, 0, 0); return { g: grp, set };
  }
  const VAT = [[-11.15, RED, .5], [-8.9, SUN, 0], [-6.65, BLUE, -.5]], TUB = [-8.9, -4.2];
  const orange = p => { p.ball(0, .42, 0, .42, ORANGE, { seg: 10 }); p.cyl(0, .8, 0, .04, .16, DARK, { seg: 5 }); p.ball(.17, .9, 0, .17, GREEN, { seg: 6, sy: .35, sz: .6 }); eyes(p, 0, .5, .43, .14, .055); smile(p, 0, .4, .44, .1); };
  const frog = p => { p.ball(0, .36, 0, .44, GREEN, { seg: 10, sy: .8 }); for (const s of [-1, 1]) { p.ball(s * .22, .72, .1, .16, GREEN, { seg: 7 }); face(p, s * .22, .75, .27, .1, '#ffffff', { n: 8 }); face(p, s * .22, .75, .29, .055, INK, { n: 6 }); p.ball(s * .42, .1, .16, .17, '#4bb043', { seg: 6, sy: .6 }); } smile(p, 0, .5, .47, .2); };
  const grapes = p => { [[0, .16], [-.17, .42], [.17, .42], [-.34, .68], [0, .68], [.34, .68]].forEach(([x, y], i) => p.ball(x, y, i === 4 ? .1 : 0, .2, i % 2 ? PURPLE : '#b985f2', { seg: 7 })); p.cyl(0, .84, 0, .04, .22, DARK, { seg: 5 }); p.ball(.2, .98, 0, .22, GREEN, { seg: 6, sy: .35, sz: .7 }); eyes(p, 0, .7, .33, .1, .045); };
  const MIX = [
    { a: 0, b: 1, to: ORANGE, x: -10.5, draw: orange, v: 'Đỏ trộn với vàng ra màu cam!', e: 'Red and yellow make orange!' },
    { a: 1, b: 2, to: GREEN, x: -8.9, draw: frog, v: 'Vàng trộn với xanh dương ra xanh lá!', e: 'Yellow and blue make green!' },
    { a: 0, b: 2, to: PURPLE, x: -7.3, draw: grapes, v: 'Đỏ trộn với xanh dương ra màu tím!', e: 'Red and blue make purple!' },
  ];

  // ---------- 3. gốm: hình tròn xoay 15 vòng, từ cục đất vuốt dần thành bình, bát, cốc, ấm
  const LUMP = [[.02, 0], [.5, 0], [.58, .1], [.6, .2], [.57, .3], [.5, .38], [.42, .44], [.33, .48], [.24, .51], [.16, .53], [.1, .54], [.06, .54], [.04, .54], [.02, .54], [.01, .54]];
  const FORM = {
    binh: { r: [[.02, 0], [.36, 0], [.5, .16], [.6, .36], [.62, .56], [.55, .78], [.42, .96], [.3, 1.1], [.25, 1.24], [.28, 1.38], [.38, 1.48], [.32, 1.46], [.22, 1.34], [.2, 1.2], [.01, 1.2]], add(p) { for (let i = 0; i < 5; i++) { const a = i * 1.257, x = cos(a) * .32, z = sin(a) * .32, h = 1.95 + (i % 2) * .28; p.cyl(x * .4, 1.25, z * .4, .035, h - 1.25, '#4aa84e', { seg: 4, rz: -x * .5, rx: z * .5 }); p.ball(x * 1.2, h, z * 1.2, .2, [RED, SUN, PINK, '#ffffff', '#b48cff'][i], { seg: 7, sy: .75 }); p.ball(x * 1.2, h + .1, z * 1.2 + .06, .08, '#ffb800', { seg: 5 }); } } },
    bat: { r: [[.02, 0], [.3, 0], [.34, .08], [.46, .16], [.58, .26], [.68, .38], [.75, .5], [.8, .62], [.83, .72], [.85, .8], [.8, .82], [.74, .74], [.68, .62], [.6, .55], [.01, .55]], add(p) { [[0, 0, RED], [.32, .1, SUN], [-.3, .12, GREEN], [.05, .36, ORANGE], [-.05, -.34, PURPLE]].forEach(([x, z, c]) => p.ball(x, .82, z, .24, c, { seg: 8 })); } },
    coc: { r: [[.02, 0], [.44, 0], [.48, .08], [.5, .2], [.5, .32], [.5, .44], [.5, .56], [.5, .68], [.51, .8], [.53, .92], [.48, .93], [.44, .86], [.43, .8], [.42, .76], [.01, .76]], add(p, c) { p.ring(.62, .5, 0, .25, .07, c, { seg: 10 }); for (let i = 0; i < 3; i++) p.cyl(-.16 + i * .16, .6, (i % 2) * .12 - .05, .045, .95 + i * .1, RB[i * 2], { seg: 5, rz: .16 - i * .16 }); } },
    am: { r: [[.02, 0], [.4, 0], [.58, .14], [.68, .3], [.7, .46], [.66, .62], [.54, .76], [.4, .84], [.38, .88], [.36, .92], [.28, .98], [.16, 1.02], [.08, 1.04], [.04, 1.05], [.01, 1.05]], add(p, c) { p.ball(0, 1.12, 0, .11, SUN, { seg: 7 }); p.ring(-.72, .5, 0, .28, .07, c, { seg: 10 }); p.cyl(.58, .3, 0, .15, .72, c, { seg: 7, r2: .08, rz: -.75 }); eyes(p, 0, .58, .74, .2, .07); smile(p, 0, .45, .75, .13); } },
  };
  function clay() {
    const T = window.THREE, n = LUMP.length, N = 18, g = new T.BufferGeometry(), P = new Float32Array(n * (N + 1) * 3), K = new Float32Array(n * (N + 1) * 3), I = [], c = new T.Color();
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('color', new T.BufferAttribute(K, 3)); g.setIndex(I); const grp = new T.Group(); grp.add(new T.Mesh(g, C.mat())); grp.children[0].frustumCulled = false;
    const shape = (F, u, wob = 0, t = 0) => { for (let j = 0, v = 0; j < n; j++) { const r = mix(LUMP[j][0], F[j][0], u) * (1 + wob * .1 * sin(t * 9 + j * .9)), y = mix(LUMP[j][1], F[j][1], u); for (let i = 0; i <= N; i++, v += 3) { const a = i / N * 2 * PI, e = 1 + wob * .06 * sin(a * 2 + t * 5); P[v] = sin(a) * r * e; P[v + 1] = y; P[v + 2] = cos(a) * r * e; } } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); };
    const paint = f => { for (let j = 0, v = 0; j < n; j++) for (let i = 0; i <= N; i++, v += 3) { c.set(f(j, i)); K[v] = c.r; K[v + 1] = c.g; K[v + 2] = c.b; } g.attributes.color.needsUpdate = true; };
    shape(LUMP, 0); paint((j) => (j > 10 ? '#9c6547' : j % 3 ? CLAY : '#bd8060')); return { g: grp, shape, paint };
  }
  const SLOT = [[11.05, .84, 1], [11.05, .84, -.25], [11.85, 1.74, -1.15], [11.05, .84, -1.5]];        // chỗ trống trên kệ gốm, không che cửa lò
  const KILN = [10.9, -7.0];

  // ---------- 4. dấu chân: đường đi thành hình trái tim, ông mặt trời, con cá (tâm tờ giấy là gốc, y chỉ lên phía bắc)
  const WALK = {
    tim: { f: t => { t += PI; return [2.45 * sin(t) ** 3, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t) + 2.4) * .15]; }, v: 'Dấu chân thành hình trái tim rồi!', e: 'We made a heart!', add(q) { eyes(q, 0, .45, 0, .62, .2); smile(q, 0, .1, 0, .5); for (const s of [-1, 1]) face(q, s * 1.15, -.02, 0, .25, '#ffb0c4', { sy: .7 }); } },
    troi: { f: t => [1.35 * sin(t), -1.35 * cos(t)], v: 'Dấu chân thành ông mặt trời rồi!', e: 'We made a sun!', add(q) { for (let i = 0; i < 10; i++) { const a = i * PI / 5; poly(q, [[-.24, 0], [.24, 0], [0, .62]], cos(a) * 1.72, sin(a) * 1.72, 0, i % 2 ? ORANGE : SUN, { rz: a - PI / 2 }); } eyes(q, 0, .22, 0, .42, .15); smile(q, 0, -.05, 0, .42); for (const s of [-1, 1]) face(q, s * .78, -.12, 0, .17, '#ffb98a', { sy: .7 }); } },
    ca: { f: t => { t += PI * .5; return [2.55 * (cos(t) - sin(t) ** 2 / Math.SQRT2) + .7, 3.3 * cos(t) * sin(t)]; }, v: 'Dấu chân thành con cá rồi!', e: 'We made a fish!', add(q) { face(q, 2.1, .4, 0, .24, INK); face(q, 2.18, .5, .02, .08, '#ffffff', { n: 6 }); smile(q, 2.3, -.15, 0, .28); face(q, .75, -.05, 0, .42, ORANGE, { sy: .55, rz: .5 }); face(q, .7, -.02, .02, .24, SUN, { sy: .55, rz: .5 }); for (let i = 0; i < 3; i++) face(q, 3.15 + (i % 2) * .22, .9 + i * .5, 0, .12 + i * .04, '#8fd9ff'); } },
  };

  // ---------- 5. tranh chân dung buồn cười: mặt là bé, thân là con khác
  const HATS = {
    vuong: { p(p) { p.cyl(0, 0, 0, .46, .26, SUN, { seg: 10 }); for (let i = 0; i < 6; i++) p.cone(cos(i * 1.047) * .4, .24, sin(i * 1.047) * .4, .13, .3, SUN, { seg: 5 }); }, f(q) { poly(q, [[-.32, 0], [.32, 0], [.38, .34], [.17, .16], [0, .4], [-.17, .16], [-.38, .34]], 0, 0, 0, SUN); } },
    non: { p(p) { p.cone(0, 0, 0, .95, .62, '#f0cf7a', { seg: 14 }); }, f(q) { poly(q, [[-.62, 0], [.62, 0], [0, .42]], 0, -.04, 0, '#f0cf7a'); } },
    hoa: { p(p) { p.cyl(0, 0, 0, .05, .4, '#4aa84e', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .26, .56 + sin(i * 1.047) * .26, 0, .18, PINK, { seg: 6 }); p.ball(0, .56, .06, .17, SUN, { seg: 7 }); }, f(q) { rect(q, 0, .1, 0, .05, .24, '#4aa84e'); for (let i = 0; i < 6; i++) face(q, cos(i * 1.047) * .15, .33 + sin(i * 1.047) * .15, .02, .1, PINK, { n: 7 }); face(q, 0, .33, .04, .09, SUN, { n: 7 }); } },
  };
  const head = (q, x, y, s, hat) => q.at(x, y, .06, 0, k => { face(k, 0, .07, 0, .46, '#2b2140', { n: 14 }); face(k, 0, -.03, .02, .42, '#ffdcb8', { n: 14 }); eyes(k, 0, .02, .04, .16, .06); smile(k, 0, -.08, .04, .15); for (const a of [-1, 1]) face(k, a * .27, -.1, .04, .08, '#ff9fb2', { n: 7 }); k.at(0, .4, .06, 0, HATS[hat].f); }, s);
  const FUNNY = [
    { bg: '#bfe8ff', d(q, h) { rect(q, 0, -1.02, .01, 2.1, .3, '#8edb78'); for (const s of [-.42, -.16, .2, .46]) rect(q, s, -.82, .02, .14, .5, '#ffc94d'); face(q, 0, -.5, .03, .62, '#ffd766', { sy: .5, n: 12 }); poly(q, [[-.14, 0], [.16, 0], [.12, .75], [-.1, .75]], .3, -.4, .03, '#ffd766'); for (const [x, y, r] of [[-.3, -.42, .1], [0, -.56, .12], [.35, -.06, .07], [.27, .12, .05], [-.05, -.38, .08]]) face(q, x, y, .05, r, '#c9803a', { n: 6 }); head(q, .32, .5, .72, h); } },          // hươu cao cổ
    { bg: '#9fdcff', d(q, h) { for (let i = 0; i < 6; i++) { const x = -.75 + i * .3; rect(q, x * .85, -.52, .02, .17, .75, i % 2 ? '#ff8fb8' : '#ff7aa8', (i - 2.5) * .13); face(q, x, -.92, .03, .13, i % 2 ? '#ff8fb8' : '#ff7aa8', { n: 7 }); } face(q, 0, .1, .03, .72, '#ff8fb8', { n: 14 }); head(q, 0, .1, 1.15, h); for (const [x, y] of [[-.85, .8], [.85, .5], [.75, 1]]) face(q, x, y, .02, .09, '#ffffff', { n: 7 }); } },       // bạch tuộc
    { bg: '#ffe9a8', d(q, h) { rect(q, 0, -1.08, .01, 2.1, .22, '#d9a45c'); for (const s of [-1, 1]) { rect(q, s * .22, -.85, .02, .07, .4, '#ff8a2a'); face(q, s * .27, -1.03, .03, .13, '#ff8a2a', { sy: .5, n: 7 }); } face(q, 0, -.3, .03, .62, '#ffffff', { sy: .78, n: 12 }); face(q, .55, -.15, .04, .3, '#ffd0d8', { rz: .6, sy: .6 }); face(q, -.55, -.15, .04, .3, '#ffd0d8', { rz: -.6, sy: .6 }); head(q, 0, .3, 1, h); } },             // gà mái
    { bg: '#cfc4ff', d(q, h) { for (const s of [-1, 1]) poly(q, [[0, 0], [.42, -.3], [.42, .1], [0, .5]].map(a => [a[0] * s, a[1]]), s * .36, -.62, .02, RED); poly(q, [[-.2, 0], [.2, 0], [0, -.42]].reverse(), 0, -.76, .02, ORANGE); rect(q, 0, -.1, .03, .84, 1.3, '#ffffff'); poly(q, [[-.42, 0], [.42, 0], [0, .5]], 0, .55, .03, RED); head(q, 0, .06, .8, h); for (const [x, y] of [[-.8, .8], [.75, .95], [.85, -.2], [-.85, -.1]]) face(q, x, y, .02, .07, SUN, { n: 5 }); } },   // tên lửa
  ];

  // ---------- 6. giấy gấp mười hai lớp: một nan 30 độ, mở theo từng nếp gấp thật. Khe giữa hai cánh sâu nên thấy rõ 6 cánh
  function snow() {
    const T = window.THREE, col = pick(['#ffffff', '#ff8fbc', '#ffd84d', '#b98af5']), V = [], hinge = {}, a = rnd(.34, .38), b = rnd(.45, .48), w = rnd(.06, .08), kind = Math.floor(Math.random() * 3), k2 = Math.random() < .5, C30 = cos(PI / 6), S30 = .5;
    const wedge = cut => {
      const P = []; if (cut > 3) P.push([.13, 0]); else P.push([0, 0]);
      if (cut > 1) P.push(...(k2 ? [[a - w, 0], [a - w * .6, .1], [a + w * .6, .1], [a + w, 0]] : [[a - w * 1.2, 0], [a, .11], [a + w * 1.2, 0]]), ...(k2 ? [[.66, 0], [.71, .09], [.76, 0]] : [[.64, 0], [.64, .08], [.76, .08], [.76, 0]]));
      if (!cut) for (let i = 0; i <= 5; i++) P.push([cos(i * PI / 30), sin(i * PI / 30)]);
      else P.push(...[[[1, 0], [.86, .1], [.9, .2], [.74, .16], [.64 * C30, .64 * S30]], [[1, 0], [.97, .1], [.86, .2], [.7, .24], [.64 * C30, .64 * S30]], [[1, 0], [1, .07], [.88, .07], [.9, .24], [.8, .25], [.74, .15], [.64 * C30, .64 * S30]]][kind]);
      if (cut > 2) for (const [r, h] of [[b + w, 0], [b + w * .7, .07], [b - w * .7, .07], [b - w, 0], [.33, 0], [.28, .06], [.23, 0]]) P.push([r * C30 + h * S30, r * S30 - h * C30]);
      if (cut > 3) P.push([.13 * C30, .13 * S30]);
      const g = new T.ShapeGeometry(new T.Shape(P.map(q => new T.Vector2(...q)))).toNonIndexed(), p = [], n = [], c = [], q = g.attributes.position, K = new T.Color(col), K2 = K.clone().multiplyScalar(.93);
      for (const s of [1, -1]) for (let i = 0; i < q.count; i += 3) for (const j of s > 0 ? [0, 1, 2] : [0, 2, 1]) { p.push(q.getX(i + j), q.getY(i + j), 0); n.push(0, 0, s); const e = s > 0 ? K : K2; c.push(e.r, e.g, e.b); }
      g.dispose(); const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); o.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return o;
    };
    const G0 = [0, 1, 2, 3, 4].map(wedge), ms = [], one = () => { const x = new T.Mesh(G0[0], C.mat()); ms.push(x); return x; };
    const flip = (d, o) => { const g = new T.Group(); g.add(o); (hinge[d] = hinge[d] || []).push(g); return g; }, box = (...k) => { const g = new T.Group(); g.add(...k); return g; };
    const two = () => box(one(), flip(30, one())), half = () => box(two(), flip(60, two()), flip(120, flip(60, two()))), g = box(half(), flip(180, half())); g.children.forEach(o => { o.rotation.z = 0; });
    const root = new T.Group(); root.add(g); g.rotation.z = PI * 75 / 180;
    const fold = (d, u) => { const ax = new T.Vector3(cos(d * PI / 180), sin(d * PI / 180), 0); for (const h of hinge[d]) h.quaternion.setFromAxisAngle(ax, Math.max(.004 * d / 30, u * PI)); };
    return { g: root, fold, col, cut: n => ms.forEach(x => { x.geometry = G0[n]; }), free: n => G0.forEach((x, i) => { if (i !== n) x.dispose(); }) };
  }

  // ---------- con mèo chân dính sơn
  const cat = q => {
    const F = '#ffffff', O = '#ffb566'; q.ball(0, .52, 0, .36, F, { seg: 8, sy: .95, sz: 1.5 }); q.ball(0, .7, -.18, .3, O, { seg: 7, sy: .8, sz: 1.1 }); q.ball(0, .98, .52, .36, F, { seg: 9, sy: .92 }); q.ball(.13, 1.13, .47, .25, O, { seg: 7 });
    for (const s of [-1, 1]) { q.cone(s * .22, 1.2, .5, .13, .27, s > 0 ? O : F, { seg: 4, rz: -s * .2 }); face(q, s * .14, 1.02, .87, .05, INK, { n: 7, sy: 1.3 }); }
    face(q, 0, .92, .89, .05, '#ff7a9c', { n: 5 }); smile(q, 0, .88, .9, .08);
    [[-.2, .42, 0], [.2, .42, 2], [-.2, -.36, 4], [.2, -.36, 3]].forEach(([x, z, c]) => { q.cyl(x, .12, z, .1, .35, F, { seg: 5, open: 1 }); gem(q, x, .1, z + .05, .17, RB[c], .7); });
    q.part(0, .62, -.5, k => { k.cyl(0, 0, 0, .075, .62, O, { seg: 5, open: 1, rx: -.5 }); k.ball(0, .58, -.32, .13, RB[6], { seg: 6, sy: 1.3 }); });
  };

  C.room({
    id: 'r_art', block: 'art', door: [0, -4], icon: '🎨', name: 'Trong Xưởng Vẽ', size: [26, 18], high: 8.2, wall: '#ffeccb', floor: '#e6b77c', plank: '#d3a062', bg: '#ffd9a8',
    enter() { S.n = {}; S.turn = 0; if (S.kept) Object.keys(S.kept).forEach(k => put(k, null)); S.cat = { x: 4.35, z: 3.4, yaw: -.7, side: 1, go: 0 }; },
    build(p) {
      S.kept = {}; S.cat = { x: 4.35, z: 3.4, yaw: -.7, side: 1, go: 0 };
      // ---- sơn bảy màu chảy từ mép trần xuống ba bức tường
      const drips = (L, n, k) => { const w = L / n; for (let i = 0; i < n; i++) { const x = -L / 2 + w * (i + .5), c = RB[(i + k) % 7], z = .05; rect(p, x, 7.95, z, w + .01, .5, c); for (const [d, v, h] of [[-.24, .5, [.55, .95, .3, .8][(i + k) % 4]], [.25, .42, [.35, .2, .7, .45, .15][i % 5]]]) { rect(p, x + d * w, 7.7 - h / 2, z, w * v, h, c); p.raw(own('dp', T => new T.CircleGeometry(1, 5, PI, PI)), x + d * w, 7.7 - h, z, w * v / 2, w * v / 2, 1, c, { flat: 1 }); } } };
      p.at(0, 0, -9, 0, () => drips(26, 14, 0)); p.at(-13, 0, 0, PI / 2, () => drips(18, 9, 5)); p.at(13, 0, 0, -PI / 2, () => drips(18, 9, 0));
      p.box(0, 0, -8.93, 26, 1.25, .16, '#f7c98a'); p.box(0, 1.25, -8.9, 26, .12, .24, CREAM);

      // ---- cửa sổ lớn trên dãy vạc, bệ cửa để thành quả pha màu
      p.box(-8.9, 3.95, -8.94, 5.3, 3.15, .14, CREAM); p.box(-8.9, 4.1, -8.88, 4.9, 2.85, .1, '#8fd9ff', { top: '#e6f8ff' }); face(p, -7.4, 6.3, -8.8, .36, '#ffe06a', { n: 12 }); for (const [x, r, c] of [[-10.2, 1.05, '#8edb78'], [-7.9, 1.3, '#6cc95a']]) p.raw(own('hill', T => new T.CircleGeometry(1, 9, 0, PI)), x, 4.12, -8.8 + r * .01, r, r * .6, 1, c, { flat: 1 });
      for (const x of [-10.53, -7.27]) p.box(x, 4.1, -8.8, .1, 2.85, .1, CREAM); p.box(-8.9, 5.5, -8.8, 4.9, .1, .1, CREAM); p.box(-8.9, 3.72, -8.55, 5.8, .18, .95, WOOD);
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cyl(-8.9 + s * (2.62 + i * .24), 3.95, -8.68, .16, 3.15, i % 2 ? '#ff9d8f' : '#ff7a6b', { seg: 6, open: 1, r2: .12 }); p.cyl(-12.1, 7.12, -8.62, .07, 6.4, DARK, { rz: -PI / 2, seg: 6, open: 1 });
      // ---- bệ và ba vạc màu gốc, bồn trộn
      p.box(-8.9, 0, -7.35, 7, 1.2, 2.5, '#c98a4b', { solid: true }); p.box(-8.9, 1.2, -7.35, 7.2, .14, 2.7, WOOD); [RED, SUN, BLUE].forEach((c, i) => { const x = VAT[i][0]; p.at(0, 0, -6.08, 0, () => blob(p, x, .62, .02, .36, c, i * 2)); });
      const [bx, bz] = TUB; can(p, bx, 0, bz, 1.35, 1.12, '#b87a45', 16, 1.5); for (const y of [.2, .74]) can(p, bx, y, bz, 1.44 + y * .06, .13, TIN, 16); brim(p, bx, 1.12, bz, 1.58, .13, '#d99a5a', 18); flat(p, bx, bz, 1.42, '#fff6e6', 1.06, 18); p.post(bx, bz, 1.55); face(p, bx - .42, .56, bz + 1.47, .1, INK, { n: 7, sy: 1.3 }); face(p, bx + .42, .56, bz + 1.47, .1, INK, { n: 7, sy: 1.3 }); smile(p, bx, .5, bz + 1.52, .22);
      p.part(0, 0, 0, q => { VAT.forEach(([x, c, ry]) => q.part(x, 1.34, -6.15, k => { can(k, 0, 0, -.98, .86, 1.5, TIN, 14, 1); can(k, 0, .45, -.98, .92, .6, c, 14, .96); brim(k, 0, 1.5, -.98, 1.08, .09, '#aebccd', 14); flat(k, 0, -.98, .98, c, 1.44, 14); eyes(k, 0, .84, -.01, .27, .11); smile(k, 0, .66, 0, .17); lay(k, 0, 1.47, -.98, h => face(h, -.35, .3, 0, .2, '#ffffff', { sy: .5, n: 7, rz: .6 })); })); S.vats = q.parts; }, (g, t) => { S.home = g; S.vats.forEach((v, i) => { v.g.rotation.order = 'YXZ'; if (!v.tilt) v.g.rotation.set(0, 0, sin(t * 1.4 + i * 2) * .012); else v.g.rotation.set(v.tilt * .82, VAT[i][2] * Math.min(1, v.tilt * 1.6), sin(t * 14) * .012); }); });

      // ---- tạp dề treo móc, tranh đóng khung
      p.box(-4.65, 3.55, -8.86, 2.1, .2, .14, WOOD); [[-5.15, RB[4], SUN], [-4.15, RB[3], RED]].forEach(([x, c, d]) => { p.cyl(x, 3.6, -8.8, .05, .3, DARK, { rx: PI / 2, seg: 5 }); p.at(x, 1.75, -8.72, 0, q => { poly(q, [[-.43, 0], [.43, 0], [.38, 1.05], [.2, 1.55], [-.2, 1.55], [-.38, 1.05]], 0, 0, 0, c); poly(q, [[-.03, 0], [.03, 0], [.23, -.36], [.17, -.36], [0, -.07], [-.17, -.36], [-.23, -.36]].reverse(), 0, 1.92, 0, c); rect(q, 0, .5, .03, .5, .34, d); blob(q, .12, 1.02, .03, .1, CREAM, 1, 4); }); });
      const frame = (x, y, w, h, c, bg, f, z = -8.86) => { p.box(x, y, z, w + .24, h + .24, .12, c); p.at(x, y + .12 + h / 2, z + .08, 0, q => { rect(q, 0, 0, 0, w, h, bg); f(q); }); };
      frame(-5.2, 4.3, .84, 1, RB[0], '#cfeeff', q => { rect(q, 0, -.3, .02, .06, .4, '#3f8f3b'); for (let i = 0; i < 6; i++) face(q, cos(i * 1.047) * .19, .08 + sin(i * 1.047) * .19, .02, .13, PINK, { n: 7 }); face(q, 0, .08, .04, .12, SUN, { n: 8 }); });
      frame(-4.1, 4.3, .84, 1, RB[2], '#ffe0c2', q => { face(q, 0, -.12, .02, .29, '#a8744a', { n: 12 }); for (const s of [-1, 1]) face(q, s * .23, .13, .01, .11, '#a8744a', { n: 7 }); face(q, 0, -.2, .04, .12, CREAM, { n: 7 }); eyes(q, 0, -.03, .06, .11, .035); face(q, 0, -.16, .06, .04, INK, { n: 5 }); });
      frame(-4.65, 5.75, 1.5, .95, RB[6], '#fff3c9', q => { for (let i = 0; i < 4; i++) face(q, -.3 + i * .27, -.1 + (i % 2) * .1, .02 + i * .015, .19, RB[i], { n: 9 }); eyes(q, .53, .03, .09, .07, .03); });

      // ---- tấm toan lớn giữa tường: bé ném bóng sơn
      p.box(0, 1.35, -8.86, 6.9, 4.15, .2, WOOD); p.box(0, 1.53, -8.78, 6.5, 3.8, .12, '#fffdf7'); p.box(0, 1.18, -8.58, 6.9, .16, .6, DARK); RB.forEach((c, i) => { const x = -2.7 + i * .9; can(p, x, 1.34, -8.45, .17, .32, CREAM, 7, .2); flat(p, x, -8.45, .19, c, 1.64, 7); });
      for (const s of [-1, 1]) { p.box(s * 2.2, 5.5, -8.75, .1, .6, .1, INK); p.cyl(s * 2.2, 5.85, -8.45, .24, .34, INK, { seg: 8, r2: .12, rx: .9 }); }
      p.slab(0, -6.5, 7.2, 3.2, '#fff3dc', .05); lay(p, 0, .075, 0, q => [[-2.4, 7.2, .5, 0], [-.7, 5.9, .32, 4], [.9, 7.3, .42, 2], [2.6, 6.2, .5, 6], [-2.7, 5.6, .24, 3], [1.4, 5.5, .2, 1]].forEach(([x, y, r, c]) => blob(q, x, y, 0, r, RB[c], c, 4)));
      p.at(-2.55, 0, -3.9, .3, q => { q.box(0, 0, 0, 1.3, .62, 1, WOOD); for (const y of [.1, .4]) q.box(0, y, .52, 1.36, .14, .06, DARK); for (let i = 0; i < 6; i++) q.ball(-.38 + (i % 3) * .38, .68, i < 3 ? -.2 : .2, .22, RB[i], { seg: 6 }); q.solid(0, 0, 1.3, 1); });
      // ---- mobile hình màu treo trên cần gỗ
      p.box(0, 7.75, -7.7, .16, .16, 2.6, DARK); p.box(0, 7.15, -8.4, .12, .12, 1.3, DARK, { rx: .6 });
      p.part(0, 7.75, -6.5, q => { const T = q.T; for (const a of [0, PI / 2]) q.box(0, -.35, 0, 3, .07, .07, DARK, { ry: a }); q.cyl(0, -.35, 0, .02, .35, INK, { seg: 3, open: 1 });
        [0, 1, 2, 3].forEach(i => { const x = cos(i * PI / 2) * 1.4, z = sin(i * PI / 2) * 1.4, l = [.55, .8, .65, .9][i], y = -.35 - l; q.cyl(x, y, z, .015, l, INK, { seg: 3, open: 1 }); if (i === 0) q.ball(x, y - .28, z, .32, RB[0], { seg: 9 }); if (i === 1) q.raw(new T.OctahedronGeometry(.4), x, y - .34, z, 1, 1, 1, RB[3]); if (i === 2) q.box(x, y - .5, z, .5, .5, .5, RB[4], { ry: .6 }); if (i === 3) q.cone(x, y - .55, z, .36, .6, RB[2], { seg: 8 }); }); q.ball(0, -.62, 0, .24, RB[6], { seg: 8 }); }, (g, t) => { g.rotation.y = t * .45; g.rotation.z = sin(t * .9) * .03; });

      // ---- kệ hũ màu cầu vồng
      p.box(6.2, 0, -8.5, 4.9, 4.6, .8, '#c98a4b', { solid: true }); for (let j = 0; j < 4; j++) { const y = [.15, 1.32, 2.42, 3.52][j]; rect(p, 6.2, y + .48, -8.07, 4.5, .96, '#7d5130'); if (j) { p.box(6.2, y - .08, -7.95, 4.7, .1, .5, WOOD); for (let i = 0; i < 7; i++) { const x = 4.25 + i * .65, h = [.5, .62, .42][(i + j) % 3]; half(p, x, y + .02, -7.93, .21, h, RB[i], .235); half(p, x, y + .02 + h, -7.93, .2, .1, CREAM); flat(p, x, -7.93, .2, CREAM, y + .12 + h, 7); } } else for (let i = 0; i < 3; i++) { p.box(4.7 + i * 1.5, .22, -8.02, 1.38, .82, .1, RB[i + 2]); p.ball(4.7 + i * 1.5, .64, -7.94, .09, CREAM, { seg: 5 }); } }
      for (const [x, c] of [[4.7, RB[5]], [7.6, RB[0]]]) { can(p, x, 4.6, -8.45, .28, .6, c, 8, .32); for (let i = 0; i < 4; i++) { const a = (i - 1.5) * .16, d = x - a * 1.2; stick(p, d, 4.9, -8.45, .04, .95, WOOD, { rz: -a * .9 }); gem(p, d + a * .85, 5.9, -8.45, .12, RB[(i * 2 + 1) % 7], 1.6); } }
      // ---- dây phơi tranh kẹp gỗ
      p.box(3.75, 7.05, -8.2, .12, .12, 1.7, DARK); { const Y = x => 7.05 - .5 * (1 - ((x - 8.35) / 4.6) ** 2); for (let i = 0; i < 6; i++) { const a = 3.75 + i * 1.542, b = a + 1.542, ya = Y(a), yb = Y(b); p.box((a + b) / 2, (ya + yb) / 2 - .02, -7.4, Math.hypot(b - a, yb - ya), .05, .05, INK, { rz: Math.atan2(yb - ya, b - a) }); }
        p.part(0, 6.7, -7.4, q => { [[4.75, '#cfeeff'], [6.35, '#ffe3ec'], [7.95, '#fff3c0'], [9.55, '#dff5d2'], [11.15, '#e6dcff']].forEach(([x, bg], i) => q.at(x, Y(x) - 6.7, 0, 0, k => { rect(k, 0, -.7, 0, 1.12, 1.32, bg); rect(k, -.36, -.02, .05, .11, .32, DARK); rect(k, .36, -.02, .05, .11, .32, DARK); k.at(0, -.74, .05, 0, h => {
          if (i === 0) { rect(h, 0, -.42, 0, 1, .34, '#7fd36c'); rect(h, 0, -.1, .02, .46, .4, ORANGE); poly(h, [[-.34, 0], [.34, 0], [0, .32]], 0, .1, .02, RED); rect(h, 0, -.18, .04, .13, .24, DARK); }
          if (i === 1) { for (const s of [-1, 1]) face(h, s * .15, .08, 0, .21, RED); poly(h, [[-.33, 0], [0, -.44], [.33, 0]], 0, 0, .02, RED); }
          if (i === 2) { for (let j = 0; j < 8; j++) rect(h, cos(j * PI / 4) * .36, sin(j * PI / 4) * .36, 0, .16, .07, ORANGE, j * PI / 4); face(h, 0, 0, .02, .25, SUN, { n: 12 }); eyes(h, 0, .04, .04, .09, .035); smile(h, 0, 0, .04, .1); }
          if (i === 3) { face(h, .05, 0, 0, .3, BLUE, { sy: .7 }); poly(h, [[0, 0], [-.24, .2], [-.24, -.2]], -.2, 0, 0, BLUE); face(h, .18, .06, .02, .055, '#ffffff', { n: 7 }); face(h, .19, .06, .04, .03, INK, { n: 5 }); }
          if (i === 4) for (let j = 0; j < 4; j++) h.raw(own('ar' + j, T => new T.RingGeometry(.42 - j * .085 - .085, .42 - j * .085, 9, 1, 0, PI)), 0, -.18, 0, 1, 1, 1, [RED, SUN, GREEN, BLUE][j], { flat: 1 });
        }); })); }, (g, t) => { g.rotation.x = sin(t * 1.1) * .05; }); }

      // ---- lò nung tròn biết cười, cửa mở được, ống khói lên trần
      const [kx, kz] = KILN; p.cyl(kx, 0, kz, 1.75, .45, '#a55b45', { seg: 14 }); p.post(kx, kz, 1.7); p.ball(kx, 1.45, kz, 1.62, '#e07a5f', { seg: 14, sy: 1.08 }); p.cyl(kx, 3, kz - .3, .34, 5.2, '#b9c4d2', { seg: 8, open: 1 }); for (const y of [3.02, 5.2]) p.cyl(kx, y, kz - .3, .44, .22, '#8d9bb0', { seg: 8 });
      for (const [a, y] of [[-1.05, 1.1], [1.05, 1.5], [-.95, 2.2], [.8, 2.55]]) p.box(kx + sin(a) * 1.56, y, kz + cos(a) * 1.5, .5, .22, .14, '#c9654b', { ry: a });
      p.at(kx, 0, kz, 0, q => { eyes(q, 0, 2.42, 1.42, .42, .13); q.raw(own('mieng', T => new T.RingGeometry(.86, 1.12, 16, 1)), 0, 1.25, 1.5, .88, .88, 1, '#8a4a38', { flat: 1 }); q.box(0, .16, 1.75, 1.7, .16, .7, '#8a4a38'); });
      // bàn xoay, ghế, xô nước
      p.cyl(9, 0, -2.4, .5, .85, '#8a6a4f', { seg: 8, r2: .36 }); p.box(9, 0, -2.4, 1.5, .22, 1.2, DARK); can(p, 9, .55, -2.4, .95, .34, '#f0c48a', 12); p.solid(9, -2.4, 1.6, 1.4); p.cyl(9, 0, -3.85, .55, .5, RB[4], { seg: 9 }); can(p, 7.65, 0, -2.3, .34, .55, TIN, 8, .42); flat(p, 7.65, -2.3, .4, '#9fdcff', .5, 8);
      p.part(0, 0, 0, q => {
        q.part(9, .9, -2.4, k => { k.cyl(0, 0, 0, .86, .1, '#b0784a', { seg: 14 }); k.box(.6, .1, 0, .3, .02, .08, CREAM); });
        q.part(kx, 1.25, kz + 1.44, k => { face(k, 0, 0, 0, .8, '#ff8a2a', { n: 14 }); face(k, 0, -.08, .03, .56, '#ffc23d', { n: 12 }); face(k, 0, -.16, .06, .3, '#fff0a0', { n: 10 }); });
        q.part(kx - .84, 1.25, kz + 1.6, k => { k.raw(own('dr', T => new T.CylinderGeometry(1, 1, 1, 14).rotateX(PI / 2)), .84, 0, 0, .84, .84, .1, '#b9c4d2'); k.raw(own('win', T => new T.CircleGeometry(1, 10)), .84, .12, .07, .34, .34, 1, '#ffb347', { flat: 1 }); smile(k, .84, .02, .1, .55, INK, .1); k.box(1.45, -.12, .1, .12, .3, .12, DARK); });
        S.wheel = q.parts[0]; S.fire = q.parts[1]; S.door = q.parts[2]; S.spin = 0; S.hot = 0; S.open = 0;
      }, (g, t) => { S.ang = (S.ang || 0) + S.spin * .16; S.wheel.g.rotation.y = S.ang; const k = 1 + sin(t * 7) * .03 + S.hot * sin(t * 17) * .06; S.fire.g.scale.set(k, k, 1); S.door.g.rotation.y = -S.open * 1.9; });
      // kệ gốm ba bậc sát tường phải
      for (let i = 0; i < 3; i++) p.box(12.45 - i * .8, 0, -1.15, 1, 2.6 - i * .9, 5.4, ['#c98a4b', '#d99a5a', WOOD][i]); p.solid(11.8, -1.15, 2.4, 5.4);
      const pot = (x, y, z, r, c, c2, seg = 7) => { can(p, x, y, z, r * .7, r * .9, c, seg, r); can(p, x, y + r * .9, z, r, r * .7, c2, seg, r * .55); can(p, x, y + r * 1.6, z, r * .55, r * .4, c, seg, r * .72); flat(p, x, z, r * .6, '#7a4a35', y + r * 1.8, seg); };
      [[-3.3, .4, 0, 4], [-2.2, .34, 6, 2], [-1.15, .44, 3, 0], [0, .34, 1, 5], [1.05, .4, 4, 3]].forEach(([z, r, a, b]) => pot(12.45, 2.6, z, r, RB[a], RB[b])); [[-3, .36, 2, 0], [-2.1, .3, 5, 1], [.1, .3, 0, 6], [.95, .36, 3, 2]].forEach(([z, r, a, b]) => pot(11.85, 1.7, z, r, RB[a], RB[b]));
      // bàn nhào đất của bác gấu
      p.box(5.5, 0, -3.1, 2.1, .95, 1.1, '#c98a4b', { solid: true }); p.box(5.5, .95, -3.1, 2.3, .12, 1.3, WOOD); p.ball(5.35, 1.22, -3, .4, CLAY, { seg: 9, sy: .6 }); for (const [x, z, r] of [[4.75, -3.2, .18], [6.15, -2.85, .22], [6.3, -3.4, .15]]) gem(p, x, 1.07 + r * .7, z, r, '#bd8060'); p.cyl(5.7, 1.18, -2.68, .1, 1, '#f0d2a0', { rz: PI / 2 + .1, seg: 6 });

      // ---- bên trái: giá vẽ dở, tường treo bảng màu, bồn rửa cọ
      p.at(-11.6, 0, -1.7, .75, q => { easel(q, 1.9, 2, k => { rect(k, 0, .35, 0, 1.8, 1.2, '#bfe8ff'); face(k, .5, .55, .02, .22, SUN, { n: 10 }); poly(k, [[-.9, 0], [.9, 0], [.9, .35], [.2, .75], [-.3, .4], [-.9, .6]], 0, -.3, .02, '#8edb78'); poly(k, [[-.12, 0], [.12, 0], [.05, .8], [-.05, .8]], -.35, -.95, .04, DARK); face(k, -.35, .05, .06, .36, '#57b84a'); }); q.solid(0, -.2, 2, 1.3); });
      p.at(-12.93, 0, 1.6, PI / 2, () => { const P = []; for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI; P.push([cos(a) * (1.75 + .2 * cos(a * 2)), sin(a) * 1.25 - (a > 4 && a < 5 ? -.35 : 0)]); } poly(p, P, 0, 4.3, .03, WOOD); [[-1.1, .3], [-.5, .75], [.25, .82], [.95, .55], [1.3, 0], [.85, -.5]].forEach(([x, y], i) => face(p, x, 4.3 + y, .06, .27, RB[i], { n: 9 })); face(p, -.75, 3.75, .06, .24, '#ffeccb', { n: 9 }); });
      p.at(-12.93, 0, -5.6, PI / 2, () => { p.box(0, 3.4, .02, 2.2, 1.8, .1, RB[1]); rect(p, 0, 4.3, .1, 1.95, 1.55, '#e9dcff'); face(p, -.35, 4.2, .12, .42, SUN, { n: 10 }); face(p, .4, 4.4, .13, .35, RB[0], { n: 3 }); rect(p, .3, 3.95, .15, .5, .5, BLUE, .4); });
      p.at(12.93, 0, 4.4, -PI / 2, () => { p.box(0, 3, .02, 2.6, 2, .1, RB[3]); rect(p, 0, 4, .1, 2.3, 1.7, '#fff3c9'); for (let i = 0; i < 4; i++) p.raw(own('rb' + i, T => new T.RingGeometry(.9 - i * .17 - .17, .9 - i * .17, 12, 1, 0, PI)), 0, 3.55, .13, 1, 1, 1, RB[i * 2 > 5 ? 4 : i * 2 ? i + 1 : 0], { flat: 1 }); });
      p.at(-12.1, 0, 5.2, PI / 2, q => { q.box(0, 0, 0, 2.6, .85, 1.3, '#8fdcd0', { solid: true }); q.box(0, .85, 0, 2.8, .16, 1.5, CREAM); q.slab(.0, .1, 2, .95, '#5fb9e6', 1.05); lay(q, 0, 1.07, .1, k => { face(k, -.4, .1, 0, .24, RB[6], { n: 8 }); face(k, .3, -.1, 0, .3, PINK, { n: 8 }); }); q.box(0, 1, -.62, .14, .5, .14, '#9aa9bb'); q.box(0, 1.42, -.4, .14, .12, .5, '#9aa9bb'); can(q, 1.1, 1, -.3, .16, .3, RB[0], 6); for (const a of [-.15, .15]) q.cyl(1.1 + a, 1.1, -.3, .035, .5, WOOD, { seg: 4, rz: -a * 2 }); });
      // bục làm mẫu, giá vẽ của cáo (xoay ra cho bé xem)
      can(p, -5.4, 0, 1.6, 1.15, .1, RB[6], 18); flat(p, -5.4, 1.6, 1.15, RB[6], .1, 18); flat(p, -5.4, 1.6, .93, '#e8d8ff', .125, 16);
      p.part(-8.5, 0, 1.4, q => { easel(q, 2.2, 2.4); }, g => { g.rotation.y = -PI / 2 + (S.turn || 0) * (PI / 2); const o = S.kept.hinh; if (o) o.rotation.y = g.rotation.y; }); p.post(-8.5, 1.4, .6);

      // ---- giữa: thảm hình vệt sơn, tờ giấy lớn trải sàn, khay sơn dậm chân
      lay(p, 0, .07, 1.6, q => { blob(q, 0, 0, 0, 4.25, '#ff9d8f', .8, 0); for (const [x, y, r, c] of [[-5.05, 2.4, .5, '#ff9d8f'], [4.9, 2.7, .6, '#ff9d8f'], [5.2, .9, .3, '#ff9d8f'], [-4.6, -3.1, .4, '#ff9d8f'], [4.4, -3.6, .34, '#ff9d8f']]) face(q, x, y, 0, r, c, { n: 12 }); });
      p.slab(0, 1.6, 7.3, 5.3, '#fffdf7', .115); p.cyl(-3.65, .22, -1.05, .2, 7.3, CREAM, { rz: -PI / 2, seg: 8 });
      p.cyl(0, .02, 5.05, .85, .12, TIN, { seg: 14 }); flat(p, 0, 5.05, .74, RB[4], .16, 14); lay(p, 0, .18, 5.05, q => { face(q, -.3, .1, 0, .3, RB[0], { n: 9 }); face(q, .3, -.12, 0, .28, SUN, { n: 9 }); });
      // vệt sơn và dấu chân mèo trên sàn gỗ
      lay(p, 0, .05, 0, q => [[-6.9, -4.6, .5, 4], [6.6, -.4, .45, 2], [-10.4, -4.4, .42, 0], [10.9, -7.6, .5, 6], [3.3, 3.4, .36, 3], [-3.9, 1.6, .32, 1], [6.2, -7.9, .4, 0]].forEach(([x, y, r, c]) => blob(q, x, y, 0, r, RB[c], x, 4)));
      for (let i = 0; i < 9; i++) paw(p, 7.1 - i * .3 + (i % 2) * .16, -.4 + i * .4, .06, 1, RB[[2, 4, 0, 3][i % 4]], PI + .65);

      // ---- bàn dài: giấy, cọ, bút màu, kéo
      p.box(7.8, .72, 5.4, 5.6, .16, 1.6, WOOD); for (const x of [5.25, 10.35]) for (const z of [4.8, 6]) p.box(x, 0, z, .2, .72, .2, DARK); p.solid(7.8, 5.4, 5.6, 1.6);
      lay(p, 7.8, .9, 5.4, q => { rect(q, 0, -.05, 0, 1.3, 1.1, '#ffffff', .06); rect(q, -1.5, .1, 0, 1, 1.2, '#ffe0ee', -.15); rect(q, 1.45, 0, .0, 1, 1.15, '#d9f1ff', .2); face(q, -1.5, .1, .02, .26, RED, { n: 8 }); blob(q, 1.45, 0, .02, .2, GREEN, 2, 4); });
      for (let i = 0; i < 6; i++) { const x = 6.95 + i * .32; stick(p, x, .95, 5.85 + (i % 2) * .1, .065, .42, RB[i], { rx: PI / 2 }); stick(p, x, .95, 6.27 + (i % 2) * .1, .065, .14, CREAM, { rx: PI / 2, r2: 0 }); }
      for (const [x, c] of [[5.5, RB[3]], [10.15, RB[0]]]) { can(p, x, .88, 5.1, .2, .34, c, 7, .23); for (let i = 0; i < 3; i++) { stick(p, x - .1 + i * .1, .95, 5.1, .03, .5, WOOD, { rz: .25 - i * .25 }); gem(p, x - .22 + i * .22, 1.47, 5.1, .08, RB[(i * 2 + 1) % 7], 1.5); } }
      // ---- mép nam: sáp màu khổng lồ, xô sơn, tuýp màu, gối ngồi
      const crayon = (x, z, ry, c) => p.at(x, .36, z, ry, q => { q.cyl(-1.1, 0, 0, .36, 2, c, { rz: -PI / 2, seg: 9 }); q.cyl(.9, 0, 0, .3, .5, c, { rz: -PI / 2, seg: 9, r2: .12 }); for (const a of [-.7, .45]) q.cyl(a, 0, 0, .375, .12, INK, { rz: -PI / 2, seg: 9, open: 1 }); });
      crayon(-8.6, 7.6, .15, RB[4]); crayon(-8.3, 6.65, -.12, RB[1]); p.solid(-8.5, 7.15, 2.8, 1.7);
      [[11.9, 7.7, RB[2]], [10.8, 8.1, RB[0]], [-12.1, 7.9, RB[3]], [-4.9, 7.9, RB[6]]].forEach(([x, z, c]) => { can(p, x, 0, z, .42, .7, TIN, 10, .5); flat(p, x, z, .48, c, .66, 10); p.at(x, 0, z, 0, q => { rect(q, .1, .45, .5, .3, .42, c); face(q, .1, .24, .5, .15, c, { n: 8 }); }); p.post(x, z, .5); });
      for (const [x, z, c] of [[5.3, 7.9, PINK], [7.1, 8.1, RB[4]]]) p.cyl(x, 0, z, .75, .36, c, { seg: 12, r2: .66 });

      // ---- con mèo, và ngăn giữ đồ bé làm
      p.part(0, 0, 0, q => { cat(q); S.tail = q.parts[0]; }, (g, t) => { const c = S.cat; g.position.set(c.x, c.go ? Math.abs(sin(t * 9)) * .09 : 0, c.z); g.rotation.y = c.yaw; S.tail.g.rotation.z = sin(t * (c.go ? 7 : 2.2)) * .4; });
    },
    people: [
      { at: [-10.7, 1.5], face: 1.5, anim: 'talk', look: { kind: 'fox', top: '#fff6e6', sleeve: '#fff6e6', apron: RB[4], s: 1.05, extraHead(p) { p.cyl(0, .94, 0, .48, .12, '#d43f57', { seg: 12 }); p.ball(-.1, 1.1, 0, .64, RED, { seg: 12, sy: .32, rz: .16 }); p.ball(-.14, 1.32, 0, .08, RED, { seg: 5 }); }, extraBody(p) { p.at(-.5, .85, .55, -.3, q => { q.raw(new p.T.CylinderGeometry(1, 1, 1, 12).rotateX(PI / 2), 0, 0, 0, .4, .3, .06, WOOD); [[-.2, .06, RED], [-.05, .17, SUN], [.15, .12, GREEN], [.22, -.06, BLUE]].forEach(([x, y, c]) => q.ball(x, y, .05, .075, c, { seg: 5 })); }); } } },
      { at: [5.5, -4.55], face: 0, look: { kind: 'bear', top: '#7cc6a4', apron: '#c98d6b', s: 1.12, extraHead(p) { p.ring(0, .98, 0, .5, .09, SUN, { rx: PI / 2 - .15, seg: 12 }); }, extraBody(p) { for (const [x, y] of [[-.18, .8], [.2, 1], [.05, .62]]) p.ball(x, y, .5, .08, '#8f5a3f', { seg: 5, sz: .4 }); } } },
      { at: [11.8, 3.6], face: -.9, look: { kind: 'mouse', top: PINK, hat: 'bow', hatColor: RB[6], apron: '#fff6e6', s: .8 } },
    ],
    spots: [
      {
        id: 'nemson', at: [0, -3.6], icon: '🎯', name: 'Ném bóng sơn', h: 3.2, lines: () => ['Con ném bóng sơn vào tranh nhé!', 'Ồ, vệt sơn mọc mắt kìa!', EN('Throw the paint balls!'), EN('Look! It has eyes!')],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z, T = window.THREE; m.freeze(true); backTo(m, y.x, y.z); C.pal.spot = { x: X - 3.4, z: Z - 5.6 }; m.shot({ x: X, z: Z - 6.8, y: 3, yaw: .3, dist: 12.5, pitch: .22 });
          const s1 = say(m, 'Con ném bóng sơn vào tranh nhé!', 'Throw the paint balls!'); await m.walk(y.x, y.z); P.yaw = PI;
          const old = S.kept.art; if (old) { drop(m, 'art', old); await m.tween(450, u => { old.scale.y = 1.001 - u; old.position.y = u * 1.55; }); }
          const art = put('art', new T.Group()); let k = ['ca', 'ga', 'ma'].filter(a => a !== S.last); k = S.last = pick(k); const cells = G.shuffle([[-2.15, 4.5], [0, 4.55], [2.15, 4.5], [-2.15, 2.78], [.05, 2.75], [2.15, 2.8]]), cols = G.shuffle(RB.slice()), live = [];
          let hold = 0, swing = 0; pose(m, a => { if (hold) arms(a, -2.8); else if (swing > 0) arms(a, mix(-.6, -2.6, swing), mix(-.6, -2.6, swing)); });
          for (let i = 0; i < 6; i++) {
            const [cx, cy] = cells[i], x = cx + rnd(-.2, .2), yy = cy + rnd(-.08, .08), r = rnd(.5, .58), c = cols[i], b = m.prop(p => { p.ball(0, 0, 0, .34, c, { seg: 9 }); p.ball(.1, .14, .26, .09, '#ffffff', { seg: 5, flat: 1 }); }, P.x, 2.75, P.z); hold = 1; await m.tween(230, u => b.g.scale.setScalar(.3 + u * .7)); hold = 0; swing = 1; if (G.BK) G.BK.note(420, .35, 'sine', .12, 900);
            m.tween(320, u => { swing = 1 - u; }).catch(() => { }); await b.move(X + x, yy, Z - 8.4, 430, .7); b.remove(); G.sfx('pop'); note(i, .3); puff(m, X + x, yy, Z - 8.3, c, 8, r * 1.9);
            const g = new T.Group(); g.position.set(x, yy, -8.68 + i * .012); g.add(mk(p => { blob(p, 0, 0, 0, r, c, i * 1.7, 6); rect(p, r * .3, -r * 1.05, 0, .1, r * .7, c); face(p, r * .3, -r * 1.42, 0, .09, c, { n: 7 }); })); g.userData.i = i; art.add(g); live.push([g, r]); await grow(m, g, 190);
          }
          await s1; const s2 = say(m, 'Ồ, vệt sơn mọc mắt kìa!', 'Look! It has eyes!'); m.shot({ x: X, z: Z - 7.6, y: 3.1, yaw: .22, dist: 11, pitch: .15 }); C.pal.spot = { x: X - 3.6, z: Z - 5.4 };
          for (let i = 0; i < 6; i++) { const [g, r] = live[i], d = mk(p => LIFE[k](p, r, i)); d.position.z = .07; g.add(d); note(7 - i, .2); G.sfx('pop'); await grow(m, d, 230); }
          G.sfx('win'); P.yaw = .3; await m.play('cheer', 1500); await s2;
        },
      },
      {
        id: 'phamau', at: [-6.1, -3.5], icon: '🥣', name: 'Pha màu', h: 2.4, lines: () => ['Hai màu gặp nhau sẽ ra màu gì nhỉ?', EN('Mix two colours!'), ...MIX.flatMap(a => [a.v, EN(a.e)])],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z, T = window.THREE, [tx, tz] = TUB; m.freeze(true); backTo(m, y.x, y.z); C.pal.spot = { x: X - 4.7, z: Z - 5.3 }; m.shot({ x: X + tx + .6, z: Z - 5, y: 1.7, yaw: .5, dist: 9.4, pitch: .5 });
          if (S.n.mix == null) S.n.mix = Math.floor(Math.random() * 3); const q = MIX[S.n.mix++ % 3], s1 = say(m, 'Hai màu gặp nhau sẽ ra màu gì nhỉ?', 'Mix two colours!'); await m.walk(X - 6.55, Z + tz + .3); P.yaw = -PI / 2;
          const w = swirl(VAT[q.a][1], VAT[q.b][1], q.to); w.g.position.set(tx, 1.1, tz); w.g.scale.setScalar(.01); put('mix', w.g); let mixed = false; m.clean(() => { if (!mixed && S.kept.mix === w.g) put('mix', null); });
          // hai vạc nghiêng, hai dòng màu chảy xuống bồn
          const v = [S.vats[q.a], S.vats[q.b]]; m.clean(() => v.forEach(a => { a.tilt = 0; })); await m.tween(650, u => v.forEach(a => { a.tilt = u; }));
          const jets = [q.a, q.b].map((i, n) => { const [vx, c, ry] = VAT[i], d = .1 + 1.5 * sin(.82), A = new T.Vector3(vx + sin(ry) * d, 1.34 + 1.5 * cos(.82) + .02, -6.15 + cos(ry) * d), B = new T.Vector3(tx + (n ? .45 : -.45), 1.1, tz + .1), M = new T.Vector3((A.x * .35 + B.x * .65), A.y + .12, mix(A.z, B.z, .6)); return m.prop(p => { p.raw(new T.TubeGeometry(new T.QuadraticBezierCurve3(A, M, B), 14, .2, 7), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); }, X, 0, Z, { shadow: false }); });
          const run = (a, b) => jets.forEach(j => { const g = j.g.children[0].geometry, L = 14, s = Math.floor(a * L) * 42, e = Math.ceil(b * L) * 42; g.setDrawRange(s, Math.max(0, e - s)); }); run(0, 0); if (G.BK) G.BK.noise && G.BK.noise(1.6, 700, .1); await m.tween(420, u => run(0, u));
          let sp = 0, tw = 0, bl = 0, stir = 0; const tick = (t, dt) => { sp += dt * (1.2 + stir * 3); w.set(tw, sp, bl); }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
          await m.tween(1100, u => { w.g.scale.set(.25 + u * .75, 1, .25 + u * .75); }); m.tween(420, u => run(u, 1)).then(() => jets.forEach(j => j.remove()), () => { }); m.tween(700, u => v.forEach(a => { a.tilt = 1 - u; })).catch(() => { });
          // bé cầm mái chèo khuấy
          const oar = m.prop(p => { p.cyl(0, 0, 0, .07, 2.3, WOOD, { seg: 6 }); p.box(0, -.35, 0, .42, .6, .1, DARK); p.ball(0, 2.3, 0, .13, RED, { seg: 6 }); }, X + tx, .95, Z + tz, { shadow: false }); let an = 0;
          pose(m, (a, t, dt) => { an += dt * (1.5 + stir * 3.5); oar.g.position.set(X + tx + .35 + cos(an) * .5, 1.12, Z + tz + sin(an) * .5); oar.g.rotation.set(-sin(an) * .22, 0, -.62 - cos(an) * .15); if (stir) arms(a, -1.35 + sin(an) * .3, -1.35 + cos(an) * .3, -.1); });
          stir = 1; await m.tween(2100, u => { tw = u * 9; }); note(2); await s1; await m.tween(1500, u => { bl = u; tw = 9 + u * 5; }); stir = 0; mixed = true; oar.remove(); G.sfx('star'); puff(m, X + tx, 1.6, Z + tz + .4, q.to, 10, 2);
          // bạn cùng màu nhảy từ bồn lên bệ cửa sổ, ngồi lại đó
          const s2 = say(m, q.v, q.e), f = m.prop(q.draw, X + tx, .6, Z + tz); await m.tween(420, u => { f.g.position.y = .5 + u * 1.7; f.g.scale.setScalar(.5 + u * .9); f.g.rotation.y = u * 2 * PI; }); f.y0 = f.g.position.y; P.anim = 'cheer'; await m.nap(500);
          m.shot({ x: X + tx + .4, z: Z - 6.5, y: 3, yaw: .1, dist: 10.5, pitch: .24 }); await f.move(X + q.x, 3.9, Z - 8.4, 900, 1.6); f.remove(); const o = put('qua' + q.x, mk(q.draw)); o.position.set(q.x, 3.9, -8.4); G.sfx('pop'); await grow(m, o, 350, 1.25); P.anim = 'idle'; await s2; await m.nap(500); m.shot(null); await m.walk(y.x, y.z);
        },
      },
      {
        id: 'gom', at: [8.7, -.5], icon: '🏺', name: 'Nặn gốm', h: 3.6, lines: () => ['Con vuốt cho đất cao lên nhé!', 'Vào lò nung cho đất cứng lại.', 'Gốm của con đẹp quá!', EN('Up, up goes the clay!'), EN('Now we bake it!'), EN('Your pot is so pretty!')],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z; m.freeze(true); backTo(m, y.x, y.z); C.pal.spot = { x: X + 7, z: Z - 6 }; m.clean(() => { S.spin = S.hot = S.open = 0; });
          let k = Object.keys(FORM).filter(a => a !== S.pot); k = S.pot = pick(k); const F = FORM[k], pr = m.prop(() => { }, X + 9, 1, Z - 2.4, { shadow: false }), cl = clay(); pr.g.add(cl.g);
          const s1 = say(m, 'Con vuốt cho đất cao lên nhé!', 'Up, up goes the clay!'); m.shot({ x: X + 9, z: Z - 2.8, y: 1.5, yaw: -.22, dist: 6.6, pitch: .4 }); await m.walk(X + 7.6, Z - 3.8); await m.tween(420, u => { P.x = X + 7.6 + 1.4 * u; P.z = Z - 3.8 - .02 * u; }); P.yaw = 0; P.anim = 'sit';
          let sit = 1, w = 1, u0 = 0; const off = pose(m, (a, t) => { if (!sit) return; a.root.position.set(X + 9, .14 + (bean() ? .42 : .3), Z - 3.72); arms(a, -1.45 + sin(t * 4) * .14, -1.45 - sin(t * 4) * .14, -.18); cl.g.rotation.y = S.ang || 0; cl.shape(F.r, u0, w, t); });
          await m.tween(500, u => { S.spin = u * 1.6; }); for (let i = 0; i < 4; i++) { const a = u0; note(i, .4, .1); await m.tween(900, u => { u0 = mix(a, (i + 1) / 4, u); w = .35 + sin(u * PI) * .9 * (1 - i / 5); }); } await m.tween(450, u => { w = .35 * (1 - u); S.spin = 1.6 * (1 - u); }); cl.shape(F.r, 1); await s1; G.sfx('star');
          // bê sang lò
          sit = 0; off(); P.anim = 'idle'; let up = 1; const hx = () => { if (up) { pr.g.position.set(P.x, C.hero.a.root.position.y + C.hero.a.height + .12, P.z); } }; pose(m, a => { if (up) arms(a, -2.75); hx(); }); m.shot({ x: X + KILN[0] - .6, z: Z - 5.6, y: 1.9, yaw: -.12, dist: 8.2, pitch: .3 }); await m.walk(X + KILN[0] - 2.75, Z - 4.75); P.yaw = 2.2; await m.tween(350, u => { S.open = u; }); up = 0; pr.x = P.x; pr.z = P.z; pr.y0 = pr.g.position.y;
          const g0 = pr.g; await m.tween(600, u => { g0.position.set(mix(pr.x, X + KILN[0], u), mix(pr.y0, .95, u) + sin(u * PI) * .3, mix(pr.z, Z + KILN[1] + 1.7, u)); g0.scale.setScalar(1 - u * .55); }); const s2 = say(m, 'Vào lò nung cho đất cứng lại.', 'Now we bake it!'); await m.tween(350, u => { S.open = 1 - u; g0.scale.setScalar(.45 * (1 - u) + .001); }); g0.visible = false; S.hot = 1;
          const glow = m.prop(p => { for (let i = 0; i < 12; i++) p.at(0, 0, 0, 0, q => { const a = i * PI / 6; poly(q, [[-.2, 0], [.2, 0], [0, .5 + (i % 2) * .22]], cos(a) * .95, sin(a) * .95, 0, i % 2 ? ORANGE : SUN, { rz: a - PI / 2 }); }); }, X + KILN[0], 1.25, Z + KILN[1] + 1.53, { shadow: false }), gk = t => { glow.g.scale.setScalar(1 + sin(t * 11) * .07); glow.g.rotation.z = t * .8; }; C.W.ticks.add(gk); m.clean(() => C.W.ticks.delete(gk));
          for (let i = 0; i < 5; i++) { const h = m.prop(p => { p.ball(0, 0, 0, .3, ['#fff3d0', '#ffe0b8', '#ffd0c0'][i % 3], { seg: 7, flat: 1 }); p.ball(.26, -.05, 0, .2, '#fff3d0', { seg: 6, flat: 1 }); }, X + KILN[0] + (i % 2 ? .9 : -.9), 2.8, Z + KILN[1] + .8, { shadow: false }); h.move(X + KILN[0] + (i % 2 ? 1.3 : -1.4), 4.8, Z + KILN[1] + 1, 1200).then(() => h.remove(), () => { }); note(i % 3, .16, .08); await m.nap(330); }
          await s2; S.hot = 0; glow.remove();
          // tráng men, có hoa văn, ra lò rồi lên kệ
          const [c1, c2] = G.shuffle(RB.slice()), pat = Math.floor(Math.random() * 3); cl.paint((j, i) => (j > 10 ? CREAM : pat === 0 ? (j % 4 < 2 ? c1 : c2) : pat === 1 ? ((i >> 1) % 2 ? c1 : CREAM) : j > 3 && j < 7 ? ((i + j) % 2 ? c2 : CREAM) : c1)); cl.g.rotation.y = 0; cl.g.add(mk(p => F.add(p, c1))); g0.visible = true; G.sfx('star'); const sl = (S.n.pot = (S.n.pot || 0) + 1) - 1, [sx, sy, sz] = SLOT[sl % 4];
          await m.tween(400, u => { S.open = u; g0.scale.setScalar(.2 + u * .5); }); const s3 = say(m, 'Gốm của con đẹp quá!', 'Your pot is so pretty!'); await m.tween(650, u => { g0.position.set(X + KILN[0], mix(.95, 1.9, u), Z + KILN[1] + 1.7 + u * 1.2); g0.scale.setScalar(.7 + u * .4); g0.rotation.y = u * 2 * PI; }); puff(m, X + KILN[0], 2.6, Z + KILN[1] + 3.2, [c1, c2, SUN], 10, 1.8); P.anim = 'cheer'; await m.nap(900); P.anim = 'idle';
          m.tween(400, u => { S.open = 1 - u; }).catch(() => { }); m.shot({ x: X + 10.6, z: Z - 1.6, y: 2, yaw: -.45, dist: 9.5, pitch: .36 }); const a0 = g0.position.clone(); await m.tween(1000, u => { g0.position.set(mix(a0.x, X + sx, u), mix(a0.y, sy + .14, u) + sin(u * PI) * 1.4, mix(a0.z, Z + sz, u)); g0.scale.setScalar(1.1 - u * .28); });
          pr.g.remove(cl.g); const keep = put('gom' + sl % 4, cl.g); keep.position.set(sx, sy, sz); keep.scale.setScalar(.82); keep.rotation.y = -.4; G.sfx('pop'); await grow(m, keep, 300, .82); await s3; await m.nap(400); m.shot(null); await m.walk(y.x, y.z);
        },
      },
      {
        id: 'dauchan', at: [0, 3.2], r: 2.6, icon: '👣', name: 'Dậm chân sơn', h: 2.8, lines: () => ['Nhúng chân vào sơn rồi đi nào!', EN('Paint your feet and walk!'), ...Object.values(WALK).flatMap(a => [a.v, EN(a.e)])],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z, T = window.THREE; m.freeze(true); backTo(m, y.x, y.z); C.pal.spot = { x: X - 2.4, z: Z + 6.4 }; m.shot({ x: X, z: Z + 2.8, y: .6, yaw: 0, dist: 13, pitch: .72 });
          let k = Object.keys(WALK).filter(a => a !== S.step); k = S.step = pick(k); const W = WALK[k], s1 = say(m, 'Nhúng chân vào sơn rồi đi nào!', 'Paint your feet and walk!'); if (S.kept.chan) { const o = S.kept.chan; drop(m, 'chan', o); await m.tween(350, u => { o.scale.x = 1.001 - u; }); } put('chan', null);
          await m.walk(X, Z + 5.05); P.yaw = PI; for (let i = 0; i < 3; i++) { m.jump(); await m.nap(420); puff(m, X, .4, Z + 5.2, RB, 9, 1.3); note(i, .2); }
          // chia đường thành các bước đều nhau
          const pts = [], cum = [0]; for (let i = 0; i <= 300; i++) { const a = W.f(i / 300 * 2 * PI); pts.push([a[0], 1.6 - a[1]]); if (i) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); } const L = cum[300], at = d => { let i = 1; while (i < 300 && cum[i] < d) i++; const u = clamp((d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), 0, 1), a = pts[i - 1], b = pts[i]; return [mix(a[0], b[0], u), mix(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])]; };
          const n = Math.round(L / .4), g = put('chan', new T.Group()), one = mk(p => lay(p, 0, 0, 0, q => { face(q, 0, -.13, 0, .13, '#ffffff', { n: 7 }); face(q, 0, .07, 0, .155, '#ffffff', { sy: 1.15, n: 8 }); for (let i = 0; i < 4; i++) face(q, -.13 + i * .088, .29 - Math.abs(i - 1) * .03, 0, .05, '#ffffff', { n: 5 }); })).children[0].geometry, im = new T.InstancedMesh(one, C.mat(), n), c = new T.Color(), d = new T.Object3D(); im.frustumCulled = false; im.count = 0; for (let i = 0; i < n; i++) im.setColorAt(i, c.set(RB[i % 7])); g.add(im);
          const [x0, z0] = at(0); await m.walk(X + x0, Z + z0); P.anim = 'walk'; let done = 0;
          const go = m.tween(L * 330, u => { const e = u * L, [x, z, a] = at(e); P.x = X + x; P.z = Z + z; P.yaw = a; while (done < n && done * .4 <= e) { const [fx, fz, fa] = at(done * .4), s = done % 2 ? .15 : -.15; d.position.set(fx + cos(fa) * s, .135, fz - sin(fa) * s); d.rotation.y = fa + PI; d.updateMatrix(); im.setMatrixAt(done, d.matrix); im.instanceMatrix.needsUpdate = true; im.count = ++done; if (done % 4 === 0) note(done >> 2, .14, .1); } });
          await go; P.anim = 'idle'; await s1;
          // bé bước ra ngoài tờ giấy, nhìn từ trên xuống
          await m.walk(X + 2.3, Z + 5.4); P.yaw = -2.6; m.shot({ x: X, z: Z + 2.3, y: .2, yaw: 0, dist: 11.5, pitch: 1.12 }); const f = mk(p => lay(p, 0, .15, 1.6, W.add)); g.add(f); f.scale.y = 1; const s2 = say(m, W.v, W.e); G.sfx('star'); await m.tween(500, u => { f.scale.set(u + .001, 1, u + .001); f.position.z = 1.6 * (1 - u); }); f.scale.set(1, 1, 1);
          // mèo đi ngang, để lại hàng dấu chân nhỏ
          const ct = S.cat, dir = ct.side, a = { x: ct.x, z: ct.z, yaw: ct.yaw }, ex = dir > 0 ? -3.7 : 4.35, ez = dir > 0 ? 5 : 3.4; ct.go = 1; m.clean(() => { ct.go = 0; }); ct.yaw = dir > 0 ? -PI / 2 : PI / 2; if (G.BK) { G.BK.note(880, .3, 'sine', .14, 620); } let q = 0; await m.tween(2600, u => { ct.x = mix(a.x, ex, u); ct.z = mix(a.z, ez, u) + sin(u * PI) * -.25; const w = Math.floor(u * 11); while (q < w) { const x = mix(a.x, ex, (q + .5) / 11); if (Math.abs(x) < 3.4) g.add(mk(p => paw(p, x, Math.min(4.08, mix(a.z, ez, (q + .5) / 11) - .1) + (q % 2 ? .1 : -.1), .15, .85, RB[[0, 2, 4, 3][q % 4]], dir > 0 ? PI / 2 : -PI / 2))); q++; } }); ct.go = 0; ct.side = -dir; ct.yaw = .7 * dir; P.anim = 'cheer'; G.sfx('win'); await m.nap(1200); P.anim = 'idle'; await s2;
        },
      },
      {
        id: 'mau', at: [-5.4, 2.4], icon: '🦊', name: 'Làm mẫu vẽ', h: 2.4, lines: () => ['Con tạo dáng cho bạn cáo vẽ nhé!', 'Xong rồi! Có giống con không?', EN('Strike a pose!'), EN('Ta-da! Is that you?')],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z, fox = C.in.folk[0]; m.freeze(true); backTo(m, y.x, y.z); m.clean(() => { fox.anim = null; S.turn = S.kept.hinh ? .66 : 0; }); C.pal.spot = { x: X - 3, z: Z + .2 }; m.shot({ x: X - 7.6, z: Z + .9, y: 1.7, yaw: .1, dist: 10, pitch: .28 });
          const s1 = say(m, 'Con tạo dáng cho bạn cáo vẽ nhé!', 'Strike a pose!'); S.turn = 0; put('hinh', null); await m.walk(X - 5.4, Z + 1.6); P.yaw = .15; const H = C.hero.a.height, hat = pick(Object.keys(HATS)), h = m.prop(HATS[hat].p, X - 5.4, 6.5, Z + 1.6, { shadow: false }); const top = () => C.hero.a.root.position.y + C.hero.a.rig.root.position.y + H - .1;
          await m.tween(650, u => { h.g.position.y = mix(6.5, top(), u); }); G.sfx('pop'); const ps = G.shuffle(['wave', 'hold', 'sit']); let on = 1, bf = null; pose(m, a => { if (on) { h.g.position.set(a.root.position.x, top(), a.root.position.z); } if (P.anim === 'sit') a.root.position.y -= .12; });
          // cáo vẽ: màu bay lên giá; bướm đậu lên mũi bé
          bf = m.prop(p => { p.ball(0, 0, 0, .07, INK, { seg: 5, sz: 2.2 }); for (const s of [-1, 1]) p.part(0, 0, 0, q => { q.box(s * .2, 0, 0, .4, .03, .34, s > 0 ? ORANGE : SUN); }, (g, t) => { g.rotation.z = s * (.5 + sin(t * 18) * .7); }); }, X - 3, 3.4, Z + 2.4, { shadow: false });
          for (let i = 0; i < 3; i++) { P.anim = ps[i]; fox.anim = 'cheer'; for (let j = 0; j < 2; j++) { const c = pick(RB), d = m.prop(p => p.ball(0, 0, 0, .17, c, { seg: 6 }), X - 10.1, 1.9, Z + 1.9, { shadow: false }); d.move(X - 8.9, 2 + rnd(0, 1.2), Z + 1.4 + rnd(-.6, .6), 420, .5).then(() => { puff(m, X - 8.9, 2.4, Z + 1.6, c, 6, .6); d.remove(); }, () => { }); note(i * 2 + j, .18, .1); const a = (i * 2 + j) * 1.05; await m.tween(430, u => bf.g.position.set(X - 5.4 + cos(a + u * 1.05) * (1.9 - i * .4), 2.7 + sin(a * 2 + u) * .3, Z + 1.9 + sin(a + u * 1.05) * .9)); } }
          P.anim = 'idle'; fox.anim = 'wave'; await s1; const n = bf.g.position.clone(); await m.tween(500, u => bf.g.position.set(mix(n.x, P.x + .1, u), mix(n.y, .14 + H * .66, u), mix(n.z, P.z + H * .33, u))); await m.nap(700); G.sfx('pop'); m.jump(); bf.move(X - 2.5, 6, Z + 1, 900).catch(() => { });
          // xoay giá vẽ ra: tranh là mặt bé, thân con khác
          let i = Math.floor(Math.random() * 4); if (i === S.fun) i = (i + 1) % 4; S.fun = i; const f = FUNNY[i], o = put('hinh', mk(p => p.at(0, 2.35, .2, 0, q => { rect(q, 0, 0, 0, 2.1, 2.3, f.bg); f.d(q, hat); }))); o.position.set(-8.5, 0, 1.4); m.shot({ x: X - 7.7, z: Z + 1.4, y: 2, yaw: .05, dist: 7.6, pitch: .16 }); await m.tween(900, u => { S.turn = u; });
          G.sfx('win'); const s2 = say(m, 'Xong rồi! Có giống con không?', 'Ta-da! Is that you?'); fox.anim = 'cheer'; P.yaw = -1.1; await m.nap(900); await m.play('cheer', 1500); await s2; await m.nap(500); on = 0; await m.tween(350, u => h.g.scale.setScalar(1.001 - u)); m.shot(null); await m.walk(y.x, y.z);
        },
      },
      {
        id: 'catgiay', at: [6.4, 3.9], icon: '✂️', name: 'Cắt hoa giấy', h: 2.5, lines: () => ['Gấp giấy lại rồi cắt nhé!', 'Mở ra thành bông hoa tuyết!', EN('Fold and snip!'), EN('Wow! A snowflake!')],
        async run(m, y) {
          const P = C.player, X = C.in.x, Z = C.in.z; m.freeze(true); backTo(m, y.x, y.z); C.pal.spot = { x: X + 4.2, z: Z + 5 }; await m.walk(X + 7.8, y.z); P.yaw = 0; m.shot({ x: X + 7.8, z: Z + 4.4, y: 2.75, yaw: 0, dist: 8.4, pitch: .16 });
          const H = C.hero.a.height, cy = H + 1.75, s = snow(), pr = m.prop(() => { }, X + 7.8, cy, Z + 4.5, { shadow: false }), R = 1.45; let nc = 0, kept = false; pr.g.add(s.g); m.clean(() => s.free(kept ? 4 : -1)); [30, 60, 120, 180].forEach(d => s.fold(d, 1)); let hold = 1; pose(m, a => { if (hold) arms(a, -2.7); });
          const s1 = say(m, 'Gấp giấy lại rồi cắt nhé!', 'Fold and snip!'); await m.tween(400, u => pop(s.g, u, R)); for (const [i, d] of [180, 120, 60, 30].entries()) { note(4 - i, .2, .12); await m.tween(520, u => { s.fold(d, 1 - u); if (d === 30) { s.g.scale.setScalar(R + u * .55); s.g.position.y = -u * .85; } }); }
          // kéo cắt bốn nhát, giấy vụn rơi
          const kb = [], kr = m.prop(p => { for (const e of [-1, 1]) p.part(0, 0, 0, q => { q.box(.62, -.07, e * .03, 1.2, .16, .05, '#c4d0de'); q.box(-.4, -.05, e * .03, .8, .12, .06, e > 0 ? RED : '#ff8a94'); q.ring(-.95, e * .1, e * .03, .24, .07, e > 0 ? RED : '#ff8a94', { seg: 10 }); }); p.ball(0, 0, .08, .08, INK, { seg: 5 }); kb.push(...p.parts); }, X + 5.2, cy, Z + 4.9, { shadow: false }), op = u => { kb[0].g.rotation.z = -u * .42; kb[1].g.rotation.z = u * .42; }; op(.6);
          for (const [i, [dx, dy, rz]] of [[-.75, 1.75, -.1], [-.95, .3, 0], [.95, .75, PI], [-.7, -.55, .1]].entries()) { const x = X + 7.8 + dx, yy = cy + .14 + dy * .75; await kr.move(x, yy - .14, Z + 4.9, 380); kr.g.rotation.z = rz; await m.tween(170, u => op(.6 + u * .5)); await m.tween(130, u => op(1.1 * (1 - u))); s.cut(++nc); G.sfx('tap'); if (G.BK) G.BK.note(1500, .07, 'square', .05);
            for (let j = 0; j < 4; j++) { const b = m.prop(p => p.raw(new p.T.TetrahedronGeometry(.13), 0, 0, 0, 1, 1, .4, s.col, { flat: 1 }), x + rnd(-.1, .5), yy, Z + 5, { shadow: false }); b.move(X + 7.8 + rnd(-1.6, 1.6), .95, Z + 5 + rnd(0, .8), 700 + j * 90, .2).catch(() => { }); } op(.6); await m.nap(90); }
          await s1; kr.move(X + 4, cy + 1, Z + 5, 500).then(() => kr.remove(), () => { }); s.g.updateMatrix();
          for (const [i, d] of [30, 60, 120, 180].entries()) { note(i * 2, .3, .14); await m.tween(560, u => { s.fold(d, u); if (d === 30) { s.g.scale.setScalar(R + .55 * (1 - u)); s.g.position.y = -.85 * (1 - u); } }); } G.sfx('win'); const s2 = say(m, 'Mở ra thành bông hoa tuyết!', 'Wow! A snowflake!'); hold = 0; P.anim = 'cheer'; await m.tween(1500, u => { s.g.rotation.z = u * PI * 2 / 3; }); P.anim = 'idle'; await s2;
          // bay sang dán lên cửa sổ
          const k = (S.n.hoa = (S.n.hoa || 0) + 1) - 1, [ex, ey] = [[-9.72, 6.2], [-8.1, 6.2], [-8.9, 5.35]][k % 3], a = pr.g.position.clone(); m.shot({ x: X - 6.5, z: Z - 6, y: 4, yaw: .1, dist: 14, pitch: .26 }); C.pal.spot = null; await m.tween(1700, u => { pr.g.position.set(mix(a.x, X + ex, u), mix(a.y, ey + .14, u) + sin(u * PI) * 1.2, mix(a.z, Z - 8.55, u)); s.g.scale.setScalar(mix(R, .8, u)); s.g.rotation.z = (2 / 3 + u) * PI * 2; });
          pr.g.remove(s.g); kept = true; put('hoa' + k % 3, s.g).position.set(ex, ey, -8.55 + k % 3 * .03); G.sfx('star'); await grow(m, s.g, 350, .8); await m.nap(500);
        },
      },
    ],
  });
})();


// ===== Trong nhà: Bếp Tiệm Bánh. Lò gạch mặt cười khổng lồ, máy trộn, bàn nhào bột, bánh kem ba tầng, bàn bánh quy, thác sô-cô-la =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, cos = Math.cos, sin = Math.sin, rnd = Math.random, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), one = l => l[Math.floor(rnd() * l.length)];
  const PINK = '#ff8fb0', CREAM = '#fff6e6', CHOCO = '#7d4a2f', CRUST = '#e2a457', CORAL = '#ff7a6b', MINT = '#8fdcc4', GOLD = '#ffd23f', RED = '#f2384f', WOOD = '#c98a4b', DARK = '#a86f38', BRICK = '#d9694f', INK = '#2b2140', WHITE = '#ffffff', STEEL = '#c3ccd8';
  const DOT = [GOLD, PINK, MINT, '#b48cff', '#7ec8ff'];
  // ---- trạng thái còn lại sau khi chơi, phần cử động đọc từ đây
  const S = { heat: 0, bell: 0, rack: 0, spin: 1, whisk: 1.2, belt: .35, flow: 1, bx: 0, turn: 0, last: 0, cs: 1, cy: 0, dy: 0 }, R = {};   // R: các nhóm hình cần đổi (đầy dần, đổi màu, hiện, ẩn)

  // ---- hình nhẹ
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = (p, x, y, z, r, c, sy = 1, big) => p.raw(own(big ? 'mid' : 'dot', T => new T.SphereGeometry(1, big ? 8 : 5, big ? 5 : 3)), x, y, z, r, r * sy, r, c);
  const dome = (p, x, y, z, r, c, sy = 1, n = 10) => p.raw(own('dome' + n, T => new T.SphereGeometry(1, n, n > 7 ? 4 : 3, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * sy, r, c);
  const flat = (p, x, y, z, r, c, n = 14, sz = 1) => p.raw(own('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r * sz, c, { flat: 1 });
  const quad = (p, x, y, z, w, d, c, ry = 0) => p.raw(own('quad', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ry });
  const gem = (p, x, y, z, r, c, sy = 1) => p.raw(own('gem', T => new T.SphereGeometry(1, 5, 2)), x, y, z, r, r * sy, r, c);   // giọt nhỏ nhất, 10 tam giác
  const kem = (p, x, y, z, r, c, sy = 1) => p.raw(own('kem', T => new T.SphereGeometry(1, 5, 2, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * sy, r, c);   // chỏm kem
  const dia = (p, x, y, z, r, c, n = 10, sy = 1) => p.raw(own('dia' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r * sy, 1, c, { flat: 1 });   // đĩa đứng, mặt hướng nam
  const gach = (p, x, y, z, w, h, c, rz = 0) => p.raw(own('gach', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, rz });   // miếng đứng mỏng
  const vanh = (p, x, y, z, r, k, c, n = 12, o = {}) => p.raw(own('vanh' + n + k, T => new T.TorusGeometry(1, k, 4, n)), x, y, z, r, r, r, c, o);
  const lon = (p, x, y, z, r, h, c, nap = CREAM) => { p.cyl(x, y, z, r, h, c, { seg: 6, open: 1 }); p.cyl(x, y + h, z, r * 1.12, .12, nap, { seg: 6, open: 1 }); flat(p, x, y + h + .12, z, r * 1.12, nap, 6); };   // lọ có nắp
  const donut = (p, x, y, z, r, k, c, sy = 1, a = 5) => p.raw(own('dn' + k + a, T => new T.TorusGeometry(1, k, a, 8).rotateX(PI / 2)), x, y, z, r, r * sy, r, c);
  const bit = (p, x, y, z, s, c, ry = 0) => p.raw(own('bit', T => new T.CylinderGeometry(.3, .3, 1, 3, 1, true).rotateZ(PI / 2)), x, y, z, s, s, s, c, { ry, flat: 1 });
  const path = { sao: T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .52 : 1.08; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } return s; }, tim: T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-1.7, .1, -.9, 1.25, 0, .5); s.bezierCurveTo(.9, 1.25, 1.7, .1, 0, -.95); return s; }, tron: T => { const s = new T.Shape(); s.absarc(0, 0, .92, 0, PI * 2); return s; } };
  // bánh quy nằm dẹt (đỉnh hướng về phía sau); hole: khuôn rỗng
  const cookie = (p, k, x, y, z, r, h, c, hole) => p.raw(own('ck' + k + (hole ? 1 : 0), T => { const s = path[k](T); if (hole) s.holes.push(new T.Path(path[k](T).getPoints(3).map(v => v.multiplyScalar(.8)))); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: k === 'tron' ? 5 : 3 }).rotateX(-PI / 2); }), x, y, z, r, h, r, c, { flat: !hole });
  const men = (p, k, x, y, z, r, c) => p.raw(own('men' + k, T => new T.ShapeGeometry(path[k](T), k === 'tron' ? 5 : 3).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 });   // mặt trên bánh quy
  const berry = (p, x, y, z, s) => { p.cone(x, y + s * 1.7, z, s, s * 1.7, RED, { seg: 6, rx: PI }); dot(p, x, y + s * 1.65, z, s, RED, .5); p.cone(x, y + s * 1.9, z, s * .85, s * .5, '#4fae49', { seg: 5 }); };
  const cupcake = (p, x, y, z, s, c, t) => { p.cyl(x, y, z, .3 * s, .4 * s, CRUST, { r2: .42 * s, seg: 6, open: 1 }); dot(p, x, y + .5 * s, z, .46 * s, c, .6); gem(p, x, y + .76 * s, z, .3 * s, c, .9); gem(p, x, y + 1 * s, z, .13 * s, t || RED); };
  const table = (p, x, z, w, d, h, top, leg) => { p.box(x, h - .14, z, w, .14, d, top); p.box(x, 0, z, w - .5, h - .14, d - .5, leg); for (const s of [-1, 1]) p.box(x + s * (w / 2 - .14), 0, z + d / 2 - .14, .2, h - .14, .2, top); p.solid(x, z, w, d); };
  // ba ổ bánh mỗi khay, vẽ trắng để nhuộm màu dần từ bột sang vàng nâu
  const L1 = '#ffffff', L2 = '#d9c3a6';
  const LOAF = {
    tron(p) { for (const x of [-.6, 0, .6]) { dome(p, x, 0, 0, .3, L1, .85, 7); for (const e of [.78, -.78]) quad(p, x, .258, .02, .32, .055, L2, e); } },
    dai(p) { for (const x of [-.55, 0, .55]) { p.raw(own('que', T => new T.SphereGeometry(1, 6, 4)), x, .15, 0, .17, .17, .53, L1); for (const z of [-.22, 0, .22]) bit(p, x, .29, z, .2, L2, .6); } },
    gau(p) { for (const x of [-.6, 0, .6]) { dome(p, x, 0, .02, .3, L1, .8, 7); for (const s of [-1, 1]) { gem(p, x + s * .22, .15, -.22, .13, L1); gem(p, x + s * .11, .19, .2, .042, '#4a332c'); } gem(p, x, .12, .28, .075, L2); } },
    sung(p) { for (const x of [-.6, 0, .6]) for (let i = -2; i <= 2; i++) (i ? gem : dot)(p, x + i * .125, .12, Math.abs(i) * Math.abs(i) * .055 - .08, .18 - Math.abs(i) * .03, i % 2 ? L2 : L1); },
  };
  const KINDS = ['gau', 'tron', 'sung', 'dai'], BUN = { gau: ['Bánh mì gấu chín vàng rồi!', 'Golden bear buns!'], tron: ['Bánh mì tròn chín vàng rồi!', 'Golden round buns!'], sung: ['Bánh sừng bò chín vàng rồi!', 'Golden croissants!'], dai: ['Bánh mì dài chín vàng rồi!', 'Golden long bread!'] };
  const CREAMS = [['#ff9dbb', 'Mình phun kem hồng nhé!', 'Pink cream!'], ['#ffe07a', 'Mình phun kem vàng nhé!', 'Yellow cream!'], ['#8fd0ff', 'Mình phun kem xanh nhé!', 'Blue cream!']];
  const GLAZE = [['#7a4327', 'Thác sô-cô-la chảy rồi!', 'Chocolate waterfall!'], ['#ff86ad', 'Thác kem dâu chảy rồi!', 'Strawberry waterfall!']];
  const SHAPE = { sao: ['Ngôi sao!', 'A star!'], tim: ['Trái tim!', 'A heart!'], tron: ['Hình tròn!', 'A circle!'] }, SK = ['sao', 'tim', 'tron'];
  const X = {   // mọi lời khác
    bot: [['Mình nhào bột nào!', 'Push the dough!'], ['Oa, bột phồng to chưa này!', 'Wow! It is so big!']],
    lo: [['Lò nóng lắm, để cô làm cho!', 'Too hot! I will do it!'], ['Leng keng! Cho lên kệ nào!', 'Ding ding! On the shelf!']],
    kem: [['Rắc hạt lên bánh nào!', 'Sprinkle time!'], ['Bánh kem đẹp quá!', 'What a pretty cake!']],
    tron: [['Cho trứng và bột vào nào!', 'Eggs and flour, go in!'], ['Máy quay tít luôn!', 'Round and round!'], ['Ối, bột bắn lên mũi rồi!', 'Oh no! Batter on my nose!']],
    vong: [['Bánh vòng chui qua thác kìa!', 'Go, donuts, go!'], ['Măm măm, ngon quá!', 'Yum yum!']],
  };
  const say = (m, a) => m.say(both(...a.slice(-2))), all = l => l.flatMap(a => [a[a.length - 2], EN(a[a.length - 1])]);

  // ---- nhuộm màu cả nhóm (màu đỉnh nhân với màu này)
  const mat = g => { const k = g.children[0]; if (!k.userData.own) { k.material = C.mat().clone(); k.userData.own = 1; } return k.material; };
  let tam = null; const tint = (g, a, b, u = 1) => { const c = mat(g).color.set(a); if (b) c.lerp((tam = tam || new window.THREE.Color()).set(b), u); };
  const sub = (p, id, x, y, z, draw, on = true) => p.part(x, y, z, draw, null) && (R[id] = p.parts[p.parts.length - 1], R[id].on = on);   // nhóm con đặt tên, lấy bằng g(id)
  const g = id => { const a = R[id]; if (!a.set) { a.set = 1; a.g.visible = a.on; if (a.color) tint(a.g, a.color); } return a.g; };
  const hz = (f, d = .2, v = .2, k = 'triangle', to = 0) => G.BK.note(f, d, k, v, to), xi = (d, f, v) => G.BK.noise(d, f, v);

  // ---- hai bé đứng vào chỗ: giữ vị trí, hướng, nhún nhảy, chìa tay. k: bé chính, b: anh hoặc em
  function duo(m, k, b) {
    const P = C.player, Q = C.pal, W = [{ ...k, o: P, a: C.hero }, { ...b, o: Q, a: C.pal }]; let on = false, way = C.path(Q.x, Q.z, b.x, b.z).slice(1);
    for (const w of W) Object.assign(w, { hop: 0, lean: 0, arm: 0 }); Q.spot = way[0] || { x: b.x, z: b.z };
    const ya = (a, t, u) => a + (((t - a + PI * 3) % (PI * 2) + PI * 2) % (PI * 2) - PI) * u;
    const tick = (t, dt) => { const u = 1 - Math.exp(-dt * 7); W.forEach((w, i) => { const o = w.o, r = w.a.a.root; if (i) { while (way.length && Math.hypot(o.x - way[0].x, o.z - way[0].z) < (way.length > 1 ? 1 : 1.5)) way.shift(); Q.spot = way[0] || { x: w.x, z: w.z }; } const near = Math.hypot(o.x - w.x, o.z - w.z); if (i ? !way.length && near < 2 : on) { o.x += (w.x - o.x) * u; o.z += (w.z - o.z) * u; o.yaw = ya(o.yaw, w.yaw, u); }
      w.hop = Math.max(0, w.hop - dt * 2.4); if (w.hop) r.position.y += sin(w.hop * PI) * .55; w.lean = Math.max(0, w.lean - dt * 3); r.rotation.x = sin(w.lean * PI) * .3; if (w.arm) for (const n of ['armL', 'armR']) { w.a.a.rig[n].rotation.x = -w.arm; w.a.a.rig[n].rotation.z = n === 'armL' ? .1 : -.1; } }); };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); W.forEach(w => { w.a.a.root.rotation.x = 0; }); P.anim = 'idle'; Q.anim = null; });
    return { W, async go() { await m.walk(k.x, k.z); on = true; for (let i = 0; i < 22 && Math.hypot(Q.x - b.x, Q.z - b.z) > .5; i++) await m.nap(100); way = []; if (Math.hypot(Q.x - b.x, Q.z - b.z) > 1.6) { Q.x = b.x; Q.z = b.z; } }, hop(i) { W[i].hop = 1; G.sfx('pop'); }, lean(i) { W[i].lean = 1; }, arm(v) { W.forEach(w => { w.arm = v; }); }, cheer(v) { P.anim = v ? 'cheer' : 'idle'; Q.anim = v ? 'cheer' : null; if (v) W.forEach(w => { w.arm = 0; }); }, async back(x, z) { on = false; P.anim = 'idle'; Q.anim = null; W.forEach(w => { w.arm = 0; }); W[1].x = x + 1.7; W[1].z = z + .5; way = C.path(Q.x, Q.z, x + 1.7, z + .5).slice(1); C.shot(null); await m.walk(x, z); } };
  }
  // thoát giữa chừng: khung vẫn gọi nhịp cuối của tween SAU khi đã dọn, nên chặn lại để không ghi đè trạng thái vừa trả về
  const an = s => ({ ...s, run(m, y) { let on = true; const tw = m.tween; m.tween = (ms, f) => tw(ms, u => { if (on) f(u); }); m.clean(() => { on = false; }); return s.run(m, y); } });
  // bụi bột, khói, hạt bay ra rồi tan
  const puff = (m, x, y, z, n = 5, c = WHITE, s = .3, up = .8) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + rnd(), q = m.prop(p => dot(p, 0, 0, 0, s * (.6 + rnd() * .6), c, 1, 1), x, y - .14, z, { shadow: false }); m.tween(650 + rnd() * 350, u => { q.g.position.set(x + cos(a) * u * 1.1, y + u * up, z + sin(a) * u * .8); q.g.scale.setScalar(Math.max(.01, 1 - u)); }).then(() => q.remove(), () => { }); } };
  const pop = (m, gr, ms = 450, s = 1) => m.tween(ms, u => gr.scale.setScalar(Math.max(.01, s * (u < .7 ? u / .7 * 1.18 : 1.18 - (u - .7) * .6))));

  C.room({
    id: 'r_bakery', block: 'bakery', door: [0, -3.2], icon: '🥐', name: 'Bếp Tiệm Bánh', size: [26, 18], high: 7.6, wall: '#ffd9c9', floor: '#fff0df', plank: '#fff0df', bg: '#ffd9c4',
    build(p) {
      // ---------- sàn gạch ca rô, thảm bánh quy, vết bột
      for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) quad(p, -12 + i * 2, .045, -8 + j * 2, 2, 2, '#ffd8c6');
      flat(p, 0, .07, 1.3, 4.3, '#c98a4b', 22, .82); flat(p, 0, .085, 1.3, 4, '#edbd7e', 22, .82); for (const [x, z] of [[-3.1, .4], [-2.9, 2.6], [3.2, .2], [2.9, 2.9], [-1.4, 4.1], [1.2, 3.9], [-1.6, -1.2], [1.7, -1.3]]) flat(p, x, .1, z, .33, CHOCO, 7);
      for (const [x, z, r] of [[-6.4, 2.6, .8], [-7, 3.1, .5], [-10.8, 3.4, .6], [-6.3, -4.1, .6]]) flat(p, x, .06, z, r, WHITE, 9, .7);
      quad(p, 0, .035, 0, 26, 18, '#fff0df');
      // ---------- tường: chân tường ốp trắng, dây cờ
      p.box(0, 0, -8.92, 26, 2.1, .1, CREAM); p.box(0, 2.1, -8.9, 26, .16, .16, PINK); for (const s of [-1, 1]) { p.box(s * 12.94, 0, 0, .1, 2.1, 18, CREAM); p.box(s * 12.92, 2.1, 0, .16, .16, 18, PINK); }
      for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = i / 8, x = s * (3 + u * 9.6), y = 7.4 - sin(u * PI) * .4; p.raw(own('co', T => new T.ShapeGeometry(new T.Shape([[-.42, 0], [0, -.8], [.42, 0]].map(a => new T.Vector2(...a))))), x, y, -8.75, .85, .8, 1, DOT[i % 5], { flat: 1 }); if (i < 8) gach(p, x + s * .6, y - .02, -8.76, 1.24, .06, CHOCO, s * -cos((u + .06) * PI) * .125); }

      // ---------- LÒ GẠCH MẶT CƯỜI
      p.box(0, 0, -6.6, 8, 1.2, 4.6, '#c65a44', { solid: true }); p.box(0, 1.2, -6.55, 8.4, .22, 4.9, '#f3dcc0');
      p.raw(own('half', T => new T.SphereGeometry(1, 9, 4, PI, PI, 0, PI / 2)), 0, 1.4, -5.3, 3.6, 4.7, 3.5, '#c65a44');
      p.raw(own('mat', T => { const s = new T.Shape(); s.moveTo(-3.8, 0); s.absellipse(0, 0, 3.8, 4.95, PI, 0, true); s.lineTo(1.75, 0); s.lineTo(1.75, 1); s.absarc(0, 1, 1.75, 0, PI, false); s.lineTo(-1.75, 0); return new T.ExtrudeGeometry(s, { depth: .8, bevelEnabled: false, curveSegments: 8 }); }), 0, 1.4, -5.4, 1, 1, 1, BRICK, { top: '#e8836a' });
      p.box(0, 1.42, -7.1, 4.6, 3.1, .1, '#ff8a35', { top: '#4a1d14', flat: 1 }); for (const s of [-1, 1]) p.box(s * 1.95, 1.42, -6.2, .4, 3, 1.8, '#e06a2c', { top: '#3a1712', flat: 1 }); p.box(0, 4.15, -6.2, 4.2, .1, 1.8, '#3a1712', { flat: 1 }); p.box(0, 1.43, -5.5, 3.5, .05, 3.1, '#8a5a48', { flat: 1 });
      for (let i = 0; i < 9; i++) { const a = PI * i / 8; p.box(cos(a) * 1.95, 2.4 + sin(a) * 1.95 - .29, -4.56, .5, .58, .2, i % 2 ? '#fff0d8' : '#f7c79c', { rz: a }); } for (const s of [-1, 1]) for (const y of [1.44, 1.94]) p.box(s * 1.98, y, -4.56, .46, .44, .2, y > 1.5 ? '#f7c79c' : '#fff0d8');
      for (const [x, y] of [[-3.1, 1.6], [3.1, 1.9], [-2.9, 2.5], [2.8, 3], [-2.5, 3.8], [2.5, 4.1], [-1.9, 5], [1.95, 4.95], [3.2, 2.4], [-.35, 5.75]]) gach(p, x, y, -4.57, .62, .28, x > 0 ? '#f0927a' : '#bd5340');
      for (let i = 0; i < 7; i++) gach(p, -3.3 + i * 1.1, i % 2 ? .3 : .72, -4.27, .8, .26, i % 2 ? '#e8836a' : '#a8483a');
      for (const s of [-1, 1]) { dia(p, s * .85, 5.12, -4.57, .46, '#a8483a', 14); dia(p, s * .85, 5.12, -4.55, .4, WHITE, 14); dia(p, s * 1.55, 4.72, -4.55, .27, '#ff9db4', 10, .8); }   // mắt, má
      // hốc củi dưới lò
      p.box(0, .02, -4.3, 2.6, 1, .06, '#3f221c'); for (const [x, y] of [[-.5, .26], [.5, .26], [0, .72]]) { p.cyl(x, y, -4.3, .27, .2, '#8a5a34', { rx: PI / 2, seg: 7, open: 1 }); dia(p, x, y, -4.11, .27, '#8a5a34', 7); dia(p, x, y, -4.1, .19, '#e8c08a', 7); }
      p.box(0, 5.7, -7.6, 1.9, 1.95, 1.7, '#c65a44'); for (let j = 0; j < 3; j++) gach(p, j % 2 ? .4 : -.4, 6 + j * .5, -6.74, .7, .24, '#f0927a');   // ống khói
      p.sign(0, 6.28, -4.5, 'BẾP TIỆM BÁNH', { w: 5.6, h: 1.1, bg: CREAM, fg: '#c93f63', frame: CHOCO });
      p.box(-2.95, 4.2, -4.3, .12, .12, .7, CHOCO);
      p.part(0, 0, 0, q => {
        sub(q, 'lua', 0, 1.46, -6.35, f => { for (const [x, h, r, z] of [[-.95, 1, .42, 0], [-.35, 1.65, .5, -.1], [.35, 1.35, .48, 0], [.98, .95, .4, -.1]]) { f.cone(x, 0, z, r, h, '#ff7a1f', { seg: 6, top: '#ffb02e', open: 1 }); f.cone(x, 0, z + .24, r * .6, h * .6, '#ffd23f', { seg: 5, top: '#fff6b8', open: 1 }); } for (const s of [-1, 1]) f.cyl(s * .9, .1, .35, .14, 1.7, '#5a3524', { seg: 5, rz: s * PI / 2 }); });
        sub(q, 'mat', 0, 5.12, -4.42, f => { for (const s of [-1, 1]) { dia(f, s * .85, 0, -.1, .25, INK, 12); dia(f, s * .85 + .09, .1, -.08, .08, WHITE, 7); } });
        sub(q, 'chuong', -2.95, 4.2, -4.05, f => { f.cone(0, -.72, 0, .4, .72, GOLD, { seg: 9 }); f.cyl(0, -.78, 0, .42, .1, '#e0a92a', { seg: 9 }); dot(f, 0, -.86, 0, .1, CHOCO); });
      }, (_, t, dt) => {
        const h = 1 + S.heat, f = g('lua'); f.scale.set(1 + S.heat * .12, (.8 + sin(t * 9) * .1 + sin(t * 14.3) * .07) * (.75 + S.heat * .55), 1); f.position.x = sin(t * 7) * .04 * h;
        const e = g('mat'); e.scale.y = t % 4.3 < .14 ? .12 : 1; e.position.x = sin(t * .6) * .1; S.bell = Math.max(0, S.bell - (dt || .016) * .5); g('chuong').rotation.z = sin(t * 16) * .7 * S.bell + sin(t * 1.4) * .05;
      });

      // ---------- hai bên lò: giá khay, kệ bánh mì
      for (const s of [-1, 1]) { for (const e of [-1, 1]) p.box(s * 5.55 + e * 1.2, 0, -7.5, .1, 4.9, .1, s < 0 ? '#8d99a8' : DARK); p.solid(s * 5.55, -8.1, 2.6, 1.5); }
      for (let i = 0; i < 6; i++) { p.box(-5.55, .5 + i * .8, -8.1, 2.4, .08, 1.3, STEEL); if (i < 5) for (let k = 0; k < 3; k++) i % 2 ? dome(p, -6.25 + k * .7, .58 + i * .8, -7.8, .24, CRUST, .8, 5) : men(p, SK[k % 3], -6.25 + k * .7, .62 + i * .8, -7.8, .27, '#d9954a'); }
      for (let i = 0; i < 4; i++) { p.box(5.55, .55 + i * 1.05, -8.1, 2.5, .1, 1.5, WOOD); gach(p, 5.55, .55 + i * 1.05, -7.34, 2.5, .2, CREAM); } p.box(5.55, 4.75, -8.1, 2.7, .3, 1.6, PINK); p.box(5.55, .5, -8.8, 2.4, 4.3, .06, '#fbe3c4');
      p.part(0, 0, 0, q => {
        KINDS.forEach((k, i) => sub(q, 'ke' + i, 5.55, .67 + (3 - i) * 1.05, -7.95, LOAF[k], i < 1));
        // khay bánh quy trên bàn giữa
        const at = (k, n) => [1.05 + k * .6, .25 + n * .62]; sub(q, 'quy', 0, .99, .75, f => SK.forEach((k, i) => { for (let n = 0; n < 2; n++) { const [x, z] = at(i, n); cookie(f, k, x, 0, z, .25, .07, '#e0a052'); } }));
        SK.forEach((k, i) => sub(q, 'men' + i, 0, 1.06, .75, f => { for (let n = 0; n < 2; n++) { const [x, z] = at(i, n); men(f, k, x, .012, z, .19, WHITE); } })); SK.forEach((_, i) => { R['men' + i].color = DOT[i]; });
      }, () => { KINDS.forEach((k, i) => { const a = g('ke' + i); if (!R['ke' + i].col) { R['ke' + i].col = 1; tint(a, '#e09a45'); } }); g('quy'); SK.forEach((_, i) => g('men' + i)); });

      // ---------- GÓC MÁY TRỘN (bên trái, sau)
      p.at(-9.8, 0, 0, 0, q => {
        q.box(0, 0, -6.7, 2.7, .5, 3.6, '#6cc9ae', { solid: true }); q.soft(0, .3, -7.9, 1.5, 3.3, 1.1, MINT, { b: .35 }); q.soft(0, 3.1, -6.5, 1.7, 1.25, 4, MINT, { b: .5 }); q.box(0, 3.62, -6.5, 1.74, .16, 3.4, CREAM); q.cyl(0, 3.6, -4.42, .3, .14, GOLD, { rx: PI / 2, seg: 10 }); dot(q, .92, 3.9, -7.2, .22, CORAL);
        q.cyl(0, .5, -5.35, .7, .16, STEEL, { seg: 10, open: 1 }); q.cyl(0, .62, -5.35, .75, 1.15, '#dfe7f0', { r2: 1.32, seg: 12, open: 1 }); vanh(q, 0, 1.77, -5.35, 1.32, .055, WHITE, 12, { rx: PI / 2 }); q.raw(own('trong', T => { const e = new T.CylinderGeometry(1.28, .75, 1.1, 12, 1, true); e.scale(-1, 1, 1); return e; }), 0, 1.2, -5.35, 1, 1, 1, '#aab6c6');
        vanh(q, 1.36, 1.25, -5.35, .3, .24, STEEL, 7);
      });
      p.part(-9.8, 0, -5.35, q => {
        sub(q, 'bot2', 0, 1.42, 0, f => { flat(f, 0, 0, 0, 1.14, WHITE, 14); for (let i = 0; i < 7; i++) gem(f, cos(i * .9) * (.25 + i * .1), .01, sin(i * .9) * (.25 + i * .1), .2, i % 2 ? '#fff3e0' : '#f1e0c8', .4); }); R.bot2.color = '#ffe9a8';
        sub(q, 'danh', 0, 0, 0, f => { f.cyl(0, 2.55, 0, .16, .7, STEEL, { seg: 6 }); for (let i = 0; i < 3; i++) f.raw(own('phoi', T => new T.TorusGeometry(1, .08, 3, 8)), 0, 1.95, 0, .5, .7, .5, '#f4f8fc', { ry: i * PI / 3 }); });
      }, (_, t, dt) => { S.wa = (S.wa || 0) + S.whisk * (dt || .016); const d = g('danh'); d.rotation.y = S.wa * 3; d.position.set(cos(S.wa) * .3, 0, sin(S.wa) * .3); g('bot2').rotation.y = -S.wa; });
      p.box(-9.8, 5.2, -8.55, 5.4, .14, .8, WOOD); [[-11.9, CORAL], [-10.9, GOLD], [-9.8, '#7ec8ff'], [-8.7, PINK], [-7.7, MINT]].forEach(([x, c], i) => { if (i % 2) { p.cyl(x, 5.34, -8.5, .2, .22, c, { r2: .42, seg: 8, open: 1 }); dome(p, x, 5.5, -8.5, .36, WHITE, .5, 7); } else lon(p, x, 5.34, -8.5, .3, .6, c); });
      p.window(-12, 2.7, -8.86, 1.3, 1.9, 0, CREAM);
      // trứng, sữa cạnh máy trộn
      p.box(-12.2, 0, -7.2, 1.1, 1.1, 2, WOOD, { solid: true }); for (let i = 0; i < 4; i++) dot(p, -12.4 + (i % 2) * .42, 1.24, -7.4 + (i >> 1) * .42, .16, i % 3 ? '#fff3e2' : '#e9b98a', 1.3); p.cyl(-12.2, 1.1, -6.5, .22, .6, WHITE, { seg: 7, open: 1 }); p.cyl(-12.2, 1.7, -6.5, .22, .25, '#7ec8ff', { r2: .1, seg: 7 });

      // ---------- GÓC BÀN BỘT (bên trái, giữa)
      table(p, -8.8, .4, 5, 2, .9, '#e0ab6a', CORAL); flat(p, -8.8, .915, .4, 1.5, WHITE, 14, .6);
      p.cyl(-6.9, 1.02, .75, .15, 1.2, WOOD, { rx: PI / 2, seg: 8 }); for (const z of [.6, 2.1]) gem(p, -6.9, 1.02, z, .11, CORAL); p.cyl(-10.7, .9, 0, .24, .24, '#7ec8ff', { r2: .4, seg: 8, open: 1 }); dome(p, -10.7, 1.08, 0, .36, WHITE, .5, 7); p.cyl(-10.8, .9, .85, .14, .4, WHITE, { seg: 6, open: 1 }); gem(p, -10.8, 1.32, .85, .15, GOLD);
      p.part(-8.8, .9, .45, q => {
        sub(q, 'bot', 0, 0, 0, f => { f.raw(own('bot', T => new T.SphereGeometry(1, 14, 6, 0, PI * 2, 0, PI / 2)), 0, 0, 0, 1, .82, 1, WHITE); });
        for (const [i, s, x] of [[0, 1, -.36], [1, .72, .4]]) sub(q, 'tay' + i, x, .56, .58, f => { const e = (x, z, w, l, ry = 0) => f.raw(own('gem', T => new T.SphereGeometry(1, 5, 2)), x * s, 0, z * s, w * s, .04 * s, l * s, '#cfae7e', { ry, flat: 1 }); f.raw(own('dot', T => new T.SphereGeometry(1, 5, 3)), 0, 0, 0, .18 * s, .045 * s, .17 * s, '#cfae7e', { flat: 1 }); for (let k = 0; k < 4; k++) e((k - 1.5) * .1, -.26 + (k === 0 || k === 3) * .04, .055, .16); e(i ? .22 : -.22, .0, .055, .14, i ? -.8 : .8); });
      }, (_, t) => { const b = g('bot'), k = S.bs || 1, w = sin(t * 1.6) * .012, q = S.sq || 0; b.scale.set(k * (1 + q * .28 - w), k * (1 - q * .45 + w * 1.6), k * (1 + q * .28 - w)); for (const i of [0, 1]) { const h = g('tay' + i), a = i ? .4 : -.36; h.position.set(a * b.scale.x, .625 * b.scale.y, .53 * b.scale.z); h.rotation.set(.62, 0, i ? -.32 : .3); h.scale.setScalar(k); } });

      // ---------- GÓC BÁNH KEM (bên phải, sau)
      table(p, 9.4, -5.5, 3.4, 2.4, .95, CREAM, PINK); for (let i = 0; i < 6; i++) gach(p, 8.1 + i * .52, .2, -4.54, .26, .45, i % 2 ? WHITE : MINT);
      p.cyl(9.4, .95, -5.5, .5, .16, GOLD, { seg: 10 });
      p.part(9.4, 1.11, -5.5, q => {
        sub(q, 'banh', 0, 0, 0, f => { f.cyl(0, 0, 0, 1.3, .1, '#e8eef5', { r2: 1.42, seg: 14, open: 1 }); flat(f, 0, .1, 0, 1.42, WHITE, 14); [[1.05, .08, .62], [.74, .7, .56], [.44, 1.26, .5]].forEach(([r, y, h]) => { f.cyl(0, y, 0, r, h, '#f3c578', { seg: 10, open: 1 }); flat(f, 0, y + h, 0, r, '#fbdc9c', 10); f.cyl(0, y + h * .42, 0, r + .02, .12, CREAM, { seg: 10, open: 1 }); }); });
        [[1.05, .1, .6, 11], [.74, .7, .56, 9], [.44, 1.26, .5, 7]].forEach(([r, y, h, n], j) => { sub(q, 'kem' + j, 0, 0, 0, f => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = sin(a), z = cos(a); f.raw(own('nep', T => new T.CylinderGeometry(1, 1, 1, 4, 1, true, -1.7, 3.4).translate(0, .5, 0)), x * r * .97, y, z * r * .97, r * 3.3 / n, h, r * 3.3 / n, i % 2 ? WHITE : '#f1e2e4', { ry: a }); kem(f, x * (r - .05), y + h - .02, z * (r - .05), r * 3.7 / n, WHITE, .8); } flat(f, 0, y + h + .02, 0, r, WHITE, 10); }); R['kem' + j].color = CREAMS[0][0]; });
        sub(q, 'hat', 0, 0, 0, f => { const C5 = ['#ffffff', RED, '#4fae49', '#8a5cf0', '#ff9f43']; for (const [r, y, n] of [[1.36, .34, 9], [1.02, .95, 7]]) for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + .2; bit(f, sin(a) * r, y + (i % 2 ? .12 : -.1), cos(a) * r, .24, C5[i % 5], a + (i % 3 - 1) * .4); } for (let i = 0; i < 11; i++) { const a = (i + .5) / 11 * PI * 2; gem(f, sin(a) * 1.27, .19, cos(a) * 1.27, .12, WHITE); } for (let i = 0; i < 5; i++) { const a = i * 1.257; gem(f, sin(a) * .93, .84, cos(a) * .93, .13, RED); } });
        sub(q, 'dinh0', 0, 1.78, 0, f => berry(f, 0, 0, 0, .3)); sub(q, 'dinh1', 0, 2.2, 0, f => { f.cyl(0, -.42, 0, .04, .3, WHITE, { seg: 5 }); f.raw(own('saod', T => new T.ExtrudeGeometry(path.sao(T), { depth: .3, bevelEnabled: false }).translate(0, 0, -.15)), 0, .1, 0, .38, .38, .5, GOLD); }, false); sub(q, 'dinh2', 0, 2.15, 0, f => { f.cyl(0, -.4, 0, .04, .3, WHITE, { seg: 5 }); f.raw(own('timd', T => new T.ExtrudeGeometry(path.tim(T), { depth: .3, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -.15)), 0, .1, 0, .36, .36, .5, '#ff5d7a'); }, false);
        // ba bánh nhỏ trên kệ tường, nhuộm theo màu bánh con đã làm
        for (let i = 0; i < 3; i++) { sub(q, 'nho' + i, -1.7 + i * 1.7, 3.02, -2.98, f => { [[.56, 0, .42], [.34, .42, .36]].forEach(([r, y, h]) => { f.cyl(0, y, 0, r, h, '#ecd9de', { seg: 9, open: 1 }); flat(f, 0, y + h, 0, r, WHITE, 9); if (!y) for (let k = 0; k < 5; k++) kem(f, sin(k * 1.257) * r * .8, h, cos(k * 1.257) * r * .8, .19, WHITE); }); gem(f, 0, .9, 0, .14, WHITE); }); R['nho' + i].color = CREAMS[(i + 1) % 3][0]; }
      }, (_, t, dt) => { S.turn += S.spin * .35 * (dt || .016); for (const k of ['banh', 'kem0', 'kem1', 'kem2', 'hat', 'dinh0', 'dinh1', 'dinh2']) { const a = g(k); a.rotation.y = S.turn; a.position.y = R[k].y + (S.cy || 0) + (k === S.dt ? S.dy : 0); a.scale.setScalar(S.cs); } for (let i = 0; i < 3; i++) g('nho' + i); });
      p.box(9.4, 3.98, -8.5, 5.6, .14, .9, WOOD); for (const s of [-1, 1]) p.box(9.4 + s * 2.3, 3.55, -8.7, .14, .45, .4, DARK); p.sign(9.4, 5.3, -8.78, 'BÁNH KEM', { w: 3.4, h: .8, bg: PINK, fg: '#ffffff', frame: CHOCO });
      for (let i = 0; i < 5; i++) { gach(p, 7.6 + i * .9, 3.2, -8.6, .05, .3, STEEL); p.cone(7.6 + i * .9, 3.2, -8.6, .24, .85, DOT[i], { seg: 6, rx: PI, open: 1 }); } p.box(9.4, 3.45, -8.7, 4.6, .08, .08, STEEL);   // túi phun kem treo
      p.box(12.2, 0, -7.4, 1.2, 1, 2.2, WOOD, { solid: true }); [[-8.1, PINK], [-7.4, GOLD], [-6.7, '#7ec8ff']].forEach(([z, c]) => { lon(p, 12.2, 1, z, .27, .55, c); });   // lọ hạt màu

      // ---------- THÁC SÔ-CÔ-LA (bên phải, giữa): băng chuyền bánh vòng
      p.at(8.6, 0, 1.3, 0, q => {
        q.box(0, 0, 0, 6.6, .75, 1.5, '#8d7bd8', { solid: true }); q.box(0, .75, 0, 6.6, .12, 1.36, '#5b6478'); for (const s of [-1, 1]) q.box(0, .75, s * .72, 6.6, .2, .1, GOLD); for (let i = 0; i < 6; i++) dia(q, -2.7 + i * 1.08, .38, .765, .24, i % 2 ? PINK : MINT, 10);
        for (const s of [-1, 1]) { q.soft(s * 2.85, .8, 0, 1.2, 1.25, 1.6, s < 0 ? MINT : PINK, { b: .2 }); q.box(s * 2.24, .9, 0, .06, .75, 1.05, INK, { flat: 1 }); q.box(s * .82, .85, 0, .2, 1.5, 1.4, GOLD); }
        q.box(0, 2.2, 0, 2, .26, 1.6, GOLD); q.cyl(0, 2.46, 0, .95, .55, CREAM, { r2: .75, seg: 10, open: 1 }); q.cyl(0, 3, 0, .82, .12, PINK, { seg: 10 }); dot(q, 0, 3.2, 0, .17, RED); q.sign(-2.85, 1.2, .83, 'VÀO', { w: .85, h: .42, bg: CREAM, fg: '#3f8f78', board: false }); q.sign(2.85, 1.2, .83, 'RA', { w: .85, h: .42, bg: CREAM, fg: '#c93f63', board: false });
      });
      p.part(8.6, .88, 1.3, q => {
        const ring = (f, x) => donut(f, x, .17, 0, .33, .5, CRUST, .8, 4);
        sub(q, 'v0', 0, 0, 0, f => { ring(f, -2.6); ring(f, -1.3); });
        sub(q, 'v1', 0, 0, 0, f => { for (const x of [0, 1.3]) { ring(f, x); for (let i = 0; i < 7; i++) { const a = i * .9, r = .33 + (i % 2 ? .07 : -.06); bit(f, x + cos(a) * r, .35, sin(a) * r, .13, [GOLD, WHITE, MINT, '#b48cff', '#7ec8ff'][i % 5], i * 1.9); } } });
        sub(q, 'v2', 0, 0, 0, f => { for (const x of [0, 1.3]) donut(f, x, .21, 0, .33, .47, WHITE, .74); }); R.v2.color = GLAZE[1][0];
        sub(q, 'thac', 0, 0, 0, f => { for (let i = 0; i < 5; i++) for (const s of [-1, 1]) f.raw(own('nep', T => new T.CylinderGeometry(1, 1, 1, 4, 1, true, -1.7, 3.4).translate(0, .5, 0)), -.5 + i * .25, 0, s * .5, .16, 1.34, .16, i % 2 ? WHITE : '#e6dcdc', { ry: s < 0 ? PI : 0 }); f.box(0, 0, 0, 1.2, 1.34, .9, '#f2eaea'); f.box(0, 0, 0, 1.38, .1, 1.3, WHITE); }); R.thac.color = GLAZE[1][0];
        sub(q, 'nep', 0, 0, 0, f => { for (let i = 0; i < 9; i++) quad(f, -2.2 + i * .52, .012, 0, .07, 1.28, '#8b95a8'); });
      }, (_, t, dt) => { S.bx = (S.bx + S.belt * (dt || .016)) % 1.3; for (const k of ['v0', 'v1', 'v2']) g(k).position.x = S.bx; g('nep').position.x = S.bx % .52 - .26; const c = g('thac'); c.scale.set(1 + sin(t * 9) * .02, 1, 1 + sin(t * 13) * .04); });

      // ---------- BÀN BÁNH QUY (giữa)
      table(p, 0, 1.3, 5, 1.8, .92, '#e0ab6a', MINT); p.box(-1.05, .92, 1.3, 2.6, .08, 1.5, '#f9e0b4'); p.box(1.65, .92, 1.3, 1.95, .06, 1.5, STEEL); for (const s of [-1, 1]) p.box(1.65 + s * .97, .92, 1.3, .06, .14, 1.5, '#e8eef5');

      // ---------- tường trái: bảng thực đơn, cửa sổ, kệ gia vị
      p.sign(-12.8, 3, -3.2, '<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="8" fill="#7d4a2f"/><rect x="6" y="6" width="138" height="88" rx="5" fill="#2f5d50"/><text x="75" y="28" font-family="Baloo 2,Arial" font-weight="900" font-size="19" text-anchor="middle" fill="#fff6e6">HÔM NAY</text><g transform="translate(34 62)"><ellipse rx="19" ry="13" fill="#e2a457"/><path d="M-9-6l5 9M-1-9l5 11M8-8l4 8" stroke="#fff0d0" stroke-width="3"/></g><g transform="translate(76 62)"><circle r="15" fill="#ff8fb0"/><circle r="5.5" fill="#2f5d50"/><path d="M-9-6l4 2M7-9l2 4M-8 8l3-3M8 7l3-2" stroke="#ffd23f" stroke-width="3"/></g><g transform="translate(117 64)"><path d="M-11 0h22l-4 15h-14z" fill="#e2a457"/><path d="M-13 1q13-30 26 0z" fill="#fff6e6"/><circle cy="-16" r="4" fill="#f2384f"/></g></svg>', { w: 4.2, h: 2.8, ry: PI / 2 });
      p.window(-12.88, 2.9, 1.2, 2.8, 2.2, PI / 2, CREAM); p.window(12.88, 2.9, 1.2, 2.8, 2.2, -PI / 2, CREAM);
      for (const s of [-1, 1]) { for (const y of [2.9, 4.3]) { p.box(s * 12.65, y, 5.4, .6, .12, 3.6, WOOD); for (let i = 0; i < 3; i++) { const z = 4.2 + i * 1.2, c = DOT[(i + (y > 3) * 2 + (s > 0)) % 5]; if (s < 0) { lon(p, s * 12.6, y + .12, z, .26, .55, c, WOOD); } else i % 2 ? cupcake(p, s * 12.6, y + .12, z, .75, c) : (p.box(s * 12.6, y + .12, z, .5, .55, .6, c), p.box(s * 12.6, y + .12, z, .52, .56, .12, WHITE), gem(p, s * 12.6, y + .72, z, .15, WHITE)); } } }
      // tường phải: tranh bánh kem, dụng cụ treo
      p.sign(12.8, 2.9, -3.2, '<svg viewBox="0 0 120 100"><rect width="120" height="100" rx="8" fill="#ffd23f"/><rect x="7" y="7" width="106" height="86" rx="5" fill="#d6f4ff"/><ellipse cx="60" cy="82" rx="40" ry="6" fill="#fff"/><rect x="28" y="54" width="64" height="27" rx="5" fill="#ffb3c8"/><path d="M28 60q8 12 16 0t16 0 16 0 16 0v-6h-64z" fill="#fff"/><rect x="42" y="32" width="36" height="23" rx="5" fill="#8fdcc4"/><path d="M42 38q6 9 12 0t12 0 12 0v-6h-36z" fill="#fff"/><path d="M60 14v18" stroke="#ff7a6b" stroke-width="5"/><path d="M60 5q7 8 0 12q-7-4 0-12" fill="#ff9f43"/><circle cx="50" cy="66" r="2.6" fill="#2b2140"/><circle cx="70" cy="66" r="2.6" fill="#2b2140"/><path d="M54 71q6 6 12 0" stroke="#2b2140" stroke-width="2.6" fill="none"/></svg>', { w: 3.4, h: 2.8, ry: -PI / 2 });

      // ---------- góc trước, đồ thấp: bao bột, sọt trứng; giỏ bánh mì, thùng dâu
      for (const [x, z, y] of [[-11.8, 5.2, 0], [-11.9, 6.8, 0], [-10.5, 6.2, 0]]) { p.raw(own('bao', T => new T.SphereGeometry(1, 8, 5)), x, y + .5, z, .68, .56, .56, '#fff3dc'); p.solid(x, z, 1.2, .95); p.cyl(x, y + .9, z, .18, .3, '#f3dfb8', { r2: .36, seg: 7, open: 1 }); p.cyl(x, y + .96, z, .27, .08, CORAL, { seg: 6, open: 1 }); } p.sign(-10.5, .3, 6.77, 'BỘT', { w: .8, h: .45, bg: '#fff3dc', fg: '#a86f38', board: false }); p.sign(-11.8, .3, 5.77, 'BỘT', { w: .8, h: .45, bg: '#fff3dc', fg: '#a86f38', board: false });
      p.cyl(11.2, 0, 5.4, .62, .6, WOOD, { r2: .78, seg: 9, solid: true }); p.cyl(11.2, .6, 5.4, .84, .14, DARK, { seg: 9 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; p.raw(own('que', T => new T.SphereGeometry(1, 6, 4)), 11.2 + cos(a) * .36, .72, 5.4 + sin(a) * .36, .17, .5, .17, i % 2 ? '#d98d43' : '#e8a95c', { rz: -cos(a) * .28, rx: sin(a) * .28 }); }
      p.box(11.4, 0, 7.2, 1.7, .55, 1.2, WOOD, { solid: true }); p.box(11.4, .5, 7.2, 1.5, .08, 1, '#5fb84f'); for (let i = 0; i < 6; i++) { const x = 10.85 + (i % 3) * .55, z = 6.95 + (i > 2) * .5; gem(p, x, .66, z, .22, RED, 1.15); gem(p, x, .88, z, .15, '#7ed957', .4); }
      p.cyl(-6, 0, 7.4, .5, .55, '#7ec8ff', { r2: .62, seg: 9, solid: true }); for (let i = 0; i < 5; i++) dot(p, -6 + cos(i * 1.257) * .3, .62, 7.4 + sin(i * 1.257) * .3, .18, i % 2 ? '#fff3e2' : '#e9b98a', 1.25);
    },
    people: [
      { look: { kind: 'bear', top: '#ffffff', sleeve: '#ffffff', hat: 'chef', apron: PINK, shoes: CORAL, s: 1.2, extraBody(p) { for (const s of [-1, 1]) p.ball(s * .1, 1.42, .4, .12, RED, { seg: 6, sy: .8 }); } }, at: [3.3, -2.6], face: -.5 },
      { look: { kind: 'mouse', top: '#7ec8ff', hat: 'chef', apron: CREAM, s: .82, extraBody(p) { p.cyl(0, .82, .62, .5, .06, STEEL, { seg: 10 }); dot(p, -.16, .95, .62, .15, CRUST); dot(p, .18, .95, .62, .15, CRUST); } }, at: [-5.4, -5.6], face: .3 },
    ],
    spots: [
      { // ---- nhào bột: hai bé ấn, bột đổi màu, rồi nở phồng to, dấu tay ở lại
        id: 'bot', at: [-8.8, 2.6], icon: '👐', name: 'Nhào bột', h: 3.1, lines: () => all(X.bot),
        async run(m, y) {
          const x = y.x, z = C.in.z + .45, c = one(['#ffd0dd', '#cdeeb4', '#ffe39a', '#e3d2ff']), big = 1.75 + rnd() * .25; m.freeze(true); m.shot({ x, z: z - .1, y: 1.3, yaw: 0, dist: 7.4, pitch: .42 }); const old = S.bs || 1;
          const d = duo(m, { x: x - 1.45, z: z - 1.85, yaw: .55 }, { x: x + 1.45, z: z - 1.85, yaw: -.55 }); g('tay0').visible = g('tay1').visible = false; m.clean(() => { S.sq = 0; S.bs = S.bend || 1; g('tay0').visible = g('tay1').visible = true; tint(g('bot'), c); });
          if (old > 1) m.tween(500, u => { S.bs = old + (1 - old) * u; }); tint(g('bot'), WHITE); await d.go(); puff(m, x, 1.2, z, 6); d.arm(1.25); const s = say(m, X.bot[0]);
          for (let i = 0; i < 6; i++) { const w = i % 2; d.lean(w); hz(150 + w * 40, .22, .3, 'sine', 90); xi(.12, 500, .12); await m.tween(200, u => { S.sq = u; }); if (i > 3) { g('tay' + w).visible = true; G.sfx('pop'); } if (i % 2 === 0) puff(m, x + (w ? .5 : -.5), 1.2, z, 3, WHITE, .18, .5); await m.tween(330, u => { S.sq = (1 - u) * cos(u * 5); tint(g('bot'), WHITE, c, (i + u) / 6); }); await m.nap(90); }
          S.sq = 0; await s; d.W[0].x = x - 2.7; d.W[1].x = x + 2.7; d.arm(0); hz(180, 2.2, .22, 'sine', 620); m.shot({ x, z: z - .1, y: 1.7, yaw: 0, dist: 8.4, pitch: .36 });
          await m.tween(2300, u => { S.bs = 1 + (big - 1) * u + sin(u * 30) * .02; }); G.sfx('star'); d.cheer(true); await say(m, X.bot[1]); d.cheer(false); m.shot({ x, z: z - .1, y: 1.4, yaw: 0, dist: 7.2, pitch: .42 });
          d.W[0].x = x - 2.1; await m.nap(250); d.lean(0); await m.nap(200); xi(.7, 900, .3); hz(500, .7, .2, 'sine', 160); puff(m, x, 2.1, z, 9, WHITE, .32, 1.3);   // chọc một cái: bột xì hơi
          await m.tween(700, u => { S.bs = big + (1.25 - big) * u; S.sq = sin(u * PI) * .35; }); S.bend = 1.25; d.hop(0); d.hop(1); await m.tween(600, u => { S.sq = sin(u * 14) * .2 * (1 - u); }); await d.back(y.x, y.z);
        },
      },
      { // ---- lò nướng: bé bưng khay tới, cô Gấu đưa vào lò, bánh nở vàng, bay lên kệ và ở lại
        id: 'lo', at: [0, -2.2], icon: '🍞', name: 'Nướng bánh mì', h: 3.6, lines: () => [...all(X.lo), ...all(Object.values(BUN))],
        async run(m, y) {
          const cx = C.in.x, cz = C.in.z, f = C.in.folk[0], v = f.v, base = v.pose; let i = S.rack = (S.rack + 1) % 4; const kd = KINDS[i], chef = { x: 3.37, z: -1.48, yaw: -PI * .75, arm: 0 };
          m.freeze(true); if (i === 0) for (let k = 0; k < 4; k++) { g('ke' + k).visible = false; puff(m, cx + 5.55, 1 + (3 - k) * 1.05, cz - 7.6, 2, CREAM, .2); }   // kệ đầy thì giao hết, xếp lại từ đầu
          g('ke' + i).visible = false;
          const tk = (t, dt) => { const u = 1 - Math.exp(-dt * 5); v.g.position.x += (cx + chef.x - v.g.position.x) * u; v.g.position.z += (cz + chef.z - v.g.position.z) * u; v.g.rotation.y = chef.yaw; S.heat += ((chef.hot ? 1 : 0) - S.heat) * u * .6; }; C.W.ticks.add(tk);
          v.pose = (a, t) => { base.call(v, chef.cheer ? 'cheer' : 'idle', t); if (!chef.cheer) for (const n of ['armL', 'armR']) { v.J[n].rotation.x = -chef.arm; v.J[n].rotation.z = 0; } };
          m.clean(() => { C.W.ticks.delete(tk); v.pose = base; S.heat = 0; v.g.position.set(cx + 3.3, .14, cz - 2.6); g('ke' + i).visible = true; });
          const d = duo(m, { x: cx - 2.9, z: cz - 2.3, yaw: PI * .72 }, { x: cx - 4.5, z: cz - 2.7, yaw: PI * .68 }); m.shot({ x: cx - .3, z: cz - 3.6, y: 2.2, yaw: -.06, dist: 9.2, pitch: .26 });
          const mitt = q => { for (const s of [-1, 1]) q.ball(s * .45, .02, 2.15, .24, RED, { seg: 7 }); };
          const peel = m.prop(q => { q.box(0, 0, 0, 2.1, .06, 1.15, STEEL); q.box(0, .02, 1.45, .2, .08, 1.9, WOOD); mitt(q); }, cx + 1.35, 1.52, cz - 3.5, { ry: PI / 4, shadow: false }), dough = m.prop(q => LOAF[kd](q), cx + 1.35, 1.6, cz - 3.5, { ry: PI / 4, shadow: false }); tint(dough.g, '#fff1d8'); dough.g.visible = false; chef.arm = 1.35;
          // bé đội khay bột tới đưa cho cô
          m.carry({ build: q => { q.box(0, 0, 0, 2.1, .06, 1.1, STEEL); LOAF[kd](q); } }); const s = say(m, X.lo[0]); await d.go(); m.carry(null); d.hop(0); dough.g.visible = true; await Promise.all([dough.g.position.set(cx - 2.9, 2.4, cz - 2.3) && m.tween(600, u => { dough.g.position.set(cx - 2.9 + 4.25 * u, 2.4 - .72 * u + sin(u * PI) * .8, cz - 2.3 - 1.2 * u); }), s]);
          const slide = (a, b, ms) => m.tween(ms, u => { const w = a + (b - a) * u; chef.x = 3.37 - w * .7; chef.z = -1.48 - w * .7; for (const [q, h] of [[peel, 0], [dough, .08]]) q.g.position.set(cx + 1.35 - w * .7, 1.66 + h, cz - 3.5 - w * .7); });
          m.shot({ x: cx + .1, z: cz - 4.6, y: 2.5, yaw: -.1, dist: 7.2, pitch: .2 }); xi(.4, 700, .1); await slide(0, 2.2, 900); chef.hot = true; hz(90, 2.8, .2, 'sawtooth', 140); xi(2.6, 400, .16); d.W.forEach(w => { w.yaw = PI * .8; });
          await m.tween(3000, u => { tint(dough.g, '#fff1d8', '#e09a45', u); dough.g.scale.set(1 + u * .12, 1 + u * .35 + sin(u * 40) * .03, 1 + u * .12); }); chef.hot = false; S.bell = 1; for (let k = 0; k < 4; k++) hz(k % 2 ? 1318 : 1568, .5, .16, 'sine'); G.sfx('win');
          m.shot({ x: cx + .8, z: cz - 4.2, y: 2.4, yaw: -.1, dist: 8.6, pitch: .2 }); await slide(2.2, 0, 800); puff(m, cx + 1.3, 2.2, cz - 3.5, 5, '#fff6ea', .2, 1.4); d.cheer(true); await say(m, BUN[kd]); d.cheer(false);
          // từng khay bay lên kệ
          m.shot({ x: cx + 1.9, z: cz - 5, y: 2.6, yaw: 0, dist: 10.4, pitch: .22 }); chef.yaw = PI * .85; chef.arm = 0; chef.x = 1.7; chef.z = -2.2; m.tween(250, u => peel.g.scale.setScalar(Math.max(.01, 1 - u))).then(() => peel.remove(), () => { }); const s2 = say(m, X.lo[1]), T = [cx + 5.55, .81 + (3 - i) * 1.05, cz - 7.95], A = dough.g.position.clone(), r0 = dough.g.rotation.y; hz(400, .8, .2, 'sine', 900);
          await m.tween(1100, u => { dough.g.position.set(A.x + (T[0] - A.x) * u, A.y + (T[1] - A.y) * u + sin(u * PI) * 1.6, A.z + (T[2] - A.z) * u); dough.g.rotation.y = r0 * (1 - u) + u * PI * 2; dough.g.scale.set(1.12 - .12 * u, 1.35 - .35 * u, 1.12 - .12 * u); }); dough.g.visible = false; g('ke' + i).visible = true; G.sfx('star'); chef.cheer = true; d.cheer(true); await Promise.all([s2, m.nap(1300)]); await d.back(y.x, y.z);
        },
      },
      { // ---- bánh kem: phun kem từng tầng khi bánh xoay, rắc hạt, đặt đỉnh; bánh cũ thu nhỏ lên kệ
        id: 'kem', at: [9.2, -2.6], icon: '🎂', name: 'Làm bánh kem', h: 4.4, lines: () => [...all(CREAMS), ...all(X.kem)],
        async run(m, y) {
          const cx = C.in.x + 9.4, cz = C.in.z - 5.5, now = S.cream || 0, pick = one([0, 1, 2].filter(i => i !== now)), [col] = CREAMS[pick], top = one([0, 1, 2]), K = [0, 1, 2], n = S.last; m.freeze(true); m.shot({ x: cx, z: cz + .3, y: 1.85, yaw: 0, dist: 7.2, pitch: .57 });
          const d = duo(m, { x: cx - 2.4, z: cz + .1, yaw: PI * .32 }, { x: cx + 2.4, z: cz + .1, yaw: -PI * .32 }), full = j => { const e = g('kem' + j).children[0].geometry; return e.index.count; }, seg = [11, 9, 7], part = (j, u) => { const N = full(j) - 30, e = g('kem' + j).children[0].geometry; e.setDrawRange(0, u >= 1 ? Infinity : Math.floor(u * seg[j]) * N / seg[j]); };
          m.clean(() => { S.spin = 1; S.cs = 1; S.cy = S.dy = 0; S.cream = pick; K.forEach(j => { g('kem' + j).visible = true; part(j, 1); tint(g('kem' + j), col); g('dinh' + j).visible = j === top; }); g('hat').visible = true; });
          await d.go(); d.arm(1.2); G.sfx('star');
          // bánh cũ bay lên kệ
          const nh = g('nho' + n), fly = m.prop(q => { [[1.05, 0, .62], [.74, .62, .56], [.44, 1.18, .5]].forEach(([r, h, k]) => q.cyl(0, h, 0, r, k, WHITE, { seg: 10 })); }, cx, 1.2, cz, { shadow: false }); tint(fly.g, CREAMS[now][0]); S.cs = .01; hz(400, .7, .2, 'sine', 1000);
          await m.tween(800, u => { fly.g.position.set(cx + (-1.7 + n * 1.7) * u, 1.3 + 2.95 * u + sin(u * PI) * .7, cz - 2.98 * u); fly.g.scale.setScalar(1 - u * .5); }); fly.remove(); tint(nh, CREAMS[now][0]); m.clean(() => nh.scale.setScalar(1)); pop(m, nh, 350); S.last = (n + 1) % 3; G.sfx('pop');
          K.forEach(j => { part(j, 0); g('kem' + j).visible = false; tint(g('kem' + j), col); g('dinh' + j).visible = false; }); g('hat').visible = false; await m.tween(400, u => { S.cs = Math.max(.01, u); S.cy = sin(u * PI) * .4; }); S.cs = 1; S.cy = 0;
          const s = say(m, CREAMS[pick]), bag = m.prop(q => { q.cone(0, 1.1, 0, .3, .95, col, { seg: 8, rx: PI }); q.cyl(0, 0, 0, .05, .26, GOLD, { r2: .11, seg: 6 }); dot(q, 0, 1.1, 0, .3, col, .6, 1); }, cx - 2, 2, cz + 1, { shadow: false }), RR = [1.05, .74, .44], YY = [.45, 1.05, 1.6]; S.spin = 0;
          for (const j of K) { const w = j % 2, side = w ? 1 : -1, a = side * .75, r = RR[j] + .12; g('kem' + j).visible = true; const p0 = bag.g.position.clone(), p1 = [cx + sin(a) * r, 1.11 + YY[j] + .25, cz + cos(a) * r]; await m.tween(280, u => { bag.g.position.set(p0.x + (p1[0] - p0.x) * u, p0.y + (p1[1] - p0.y) * u, p0.z + (p1[2] - p0.z) * u); bag.g.rotation.set(.35, 0, -side * .35); }); const ms = [2100, 1600, 1100][j]; hz(260 + j * 90, ms / 1000, .13, 'sine', 420 + j * 130); d.lean(w);
            let k0 = -1; await m.tween(ms, u => { S.turn = a - u * PI * 2; part(j, u); const k = Math.floor(u * seg[j]); if (k !== k0) { k0 = k; bag.g.position.y = p1[1] + (k % 2) * .08; } }); part(j, 1); G.sfx('pop'); }
          bag.remove(); await s; S.spin = 3; d.arm(2.4); const s2 = say(m, X.kem[0]);
          for (let k = 0; k < 4; k++) { d.lean(k % 2); xi(.25, 5000, .12); const r = m.prop(q => { for (let i = 0; i < 12; i++) bit(q, (rnd() - .5) * 1.7, rnd() * .9, (rnd() - .5) * 1.4, .19, one([...DOT, RED, WHITE]), rnd() * 3); }, cx, 4, cz, { shadow: false }); m.tween(750, u => { r.g.position.y = 4.1 - u * 2.3; r.g.rotation.y = u; }).then(() => r.remove(), () => { }); await m.nap(300); if (k === 2) { g('hat').visible = true; } }
          await s2; d.arm(0); S.spin = 1.5; const tp = g('dinh' + top); S.dy = 2; S.dt = 'dinh' + top; tp.visible = true; for (let k = 0; k < 3; k++) hz([523, 659, 784][k], .4, .18); await m.tween(700, u => { S.dy = (1 - u) * 2; }); S.dy = 0; G.sfx('win'); d.cheer(true); await Promise.all([say(m, X.kem[1]), m.nap(1500)]); await d.back(y.x, y.z);
        },
      },
      { // ---- bánh quy: hai bé thay nhau ấn khuôn, chuông úp xuống, mở ra là bánh vàng phủ men
        id: 'quy', at: [0, 3.3], r: 2.6, icon: '🍪', name: 'Khuôn bánh quy', h: 2.6, lines: () => all(Object.values(SHAPE)),
        async run(m, y) {
          const cx = C.in.x, cz = C.in.z, ord = G.shuffle([0, 1, 2]), cols = G.shuffle([...DOT, '#ff9f43']).slice(0, 3), px = [-1.9, -1.05, -.2]; m.freeze(true); m.shot({ x: cx, z: cz + 1, y: 1.1, yaw: 0, dist: 7, pitch: .6 });
          const show = v => { g('quy').visible = v; for (let i = 0; i < 3; i++) g('men' + i).visible = v; }; const d = duo(m, { x: cx - 1.55, z: cz - .55, yaw: .15 }, { x: cx + .7, z: cz - .55, yaw: -.35 }); await d.go(); puff(m, cx + 1.65, 1.2, cz + 1.3, 4, CREAM, .2); show(false); m.clean(() => { show(true); cols.forEach((c, i) => tint(g('men' + i), c)); }); d.arm(1.1);
          const raw = [];
          for (const [q, i] of ord.entries()) { const k = SK[i], s = say(m, SHAPE[k]); for (let n = 0; n < 2; n++) { const x = cx + px[q], z = cz + .95 + n * .7, tx = cx + 1.05 + i * .6, tz = cz + 1 + n * .62; d.lean(n);
              const cut = m.prop(e => { cookie(e, k, 0, 0, 0, .33, .26, [CORAL, '#4db8f0', '#8a5cf0'][i], true); e.box(0, .24, 0, .62, .08, .1, WHITE); }, x, 2.2, z, { shadow: false }); await m.tween(330, u => { cut.g.position.y = 2.4 - u * 1.25; }); hz(220, .12, .3, 'square', 120); G.sfx('tap'); await m.nap(110);
              m.prop(e => cookie(e, k, 0, 0, 0, .3, .012, '#c4935a'), x, 1.002, z, { shadow: false }); const c = m.prop(e => cookie(e, k, 0, 0, 0, .27, .08, '#fbe6bd'), x, 1.02, z, { shadow: false }); raw.push(c);
              m.tween(300, u => { cut.g.position.y = 1.15 + u * 1.4; cut.g.scale.setScalar(1 - u * .9); }).then(() => cut.remove(), () => { }); hz(600 + q * 120 + n * 60, .16, .2); await m.tween(380, u => { c.g.position.set(x + (tx - x) * u, 1.16 + sin(u * PI) * .9 - u * .02, z + (tz - z) * u); c.g.rotation.y = u * PI * 2; }); } await s; }
          // chuông úp bạc: úp xuống, lắc lắc, mở ra
          d.arm(0); const lid = m.prop(e => { dome(e, 0, 0, 0, 1.12, '#dfe7f0', .75, 14); e.cyl(0, -.02, 0, 1.16, .07, STEEL, { seg: 14 }); dot(e, 0, .92, 0, .14, GOLD); }, cx + 1.65, 4, cz + 1.3, { shadow: false }); await m.tween(500, u => { lid.g.position.y = 4.2 - u * 3.18; }); hz(900, .3, .2, 'sine'); raw.forEach(c => c.remove()); cols.forEach((c, i) => tint(g('men' + i), c)); show(true);
          for (let k = 0; k < 3; k++) { xi(.2, 1600, .1); puff(m, cx + 1.65, 1.7, cz + .9, 2, '#fff6ea', .16, 1); await m.tween(300, u => { lid.g.rotation.z = sin(u * PI * 2) * .09; lid.g.rotation.y = u * .5; }); }
          G.sfx('win'); m.shot({ x: cx + .7, z: cz + 1, y: 1.1, yaw: 0, dist: 5.8, pitch: .62 }); await m.tween(600, u => { lid.g.position.set(cx + 1.65 + u * 1.5, 1.02 + u * 3, cz + 1.3 - u); lid.g.scale.setScalar(1.001 - u * .95); }); lid.remove(); puff(m, cx + 1.65, 1.5, cz + 1.2, 6, '#fff6ea', .2, 1.2); d.cheer(true); await m.nap(1600); await d.back(y.x, y.z);
        },
      },
      { // ---- máy trộn: trứng vỡ, bột đổ, máy quay, bột bắn lên mũi hai bé; màu bột trong tô ở lại
        id: 'tron', at: [-9.6, -2.6], icon: '🥚', name: 'Máy trộn bột', h: 4.6, lines: () => all(X.tron),
        async run(m, y) {
          const cx = C.in.x - 9.8, cz = C.in.z - 5.35, c = one(['#ffb0c8', '#a9693f', '#b9e08a', '#ffd970', '#c9b0ff'].filter(k => k !== S.mix)), eggs = 2 + Math.floor(rnd() * 3), top = 1.42; m.freeze(true); m.shot({ x: cx, z: cz + .4, y: 1.7, yaw: 0, dist: 7.6, pitch: .46 }); S.whisk = .3;
          const d = duo(m, { x: cx - 2.2, z: cz + .25, yaw: PI * .36 }, { x: cx + 2.2, z: cz + .25, yaw: -PI * .36 }); tint(g('bot2'), '#fff7e6'); S.mix = c; m.clean(() => { S.whisk = 1.2; tint(g('bot2'), c); }); await d.go(); d.arm(1.2); const s = say(m, X.tron[0]);
          for (let i = 0; i < eggs; i++) { const w = i % 2, x0 = cx + (w ? 1.8 : -1.8), z0 = cz + .7; d.lean(w); const e = m.prop(q => q.ball(0, 0, 0, .19, '#fff3e2', { seg: 8, sy: 1.3 }), x0, 1.5, z0, { shadow: false }); hz(500, .3, .15, 'sine', 800); const tx = cx + (w ? .75 : -.75), tz = cz + .5; await m.tween(420, u => { e.g.position.set(x0 + (tx - x0) * u, 1.6 + sin(u * PI) * .9 + u * .75, z0 + (tz - z0) * u); e.g.rotation.z = u * 6; }); xi(.08, 3000, .3); G.sfx('tap'); e.remove();
            const sh = [-1, 1].map(k => m.prop(q => dome(q, 0, 0, 0, .19, '#fff3e2', 1.2, 7), tx, 2.3, tz, { shadow: false })), yk = m.prop(q => { dot(q, 0, 0, 0, .16, '#ffb21a', .7, 1); flat(q, 0, -.03, 0, .26, '#fffbe8', 9); }, tx, 2.2, tz, { shadow: false }); m.tween(600, u => sh.forEach((q, k) => { const o = k ? 1 : -1; q.g.position.set(tx + o * u * .9, 2.4 + sin(u * PI) * .4 - u * .8, tz + u * .9); q.g.rotation.z = o * (1.2 + u * 3); q.g.scale.setScalar(1.001 - u * .9); })).then(() => sh.forEach(q => q.remove()), () => { }); await m.tween(280, u => { yk.g.position.y = 2.3 - (2.3 - top - .1) * u; }); G.sfx('pop'); m.nap(1900 - i * 300).then(() => yk.remove(), () => { }); }
          // bao bột nghiêng đổ
          const sack = m.prop(q => { q.soft(0, 0, 0, .8, 1, .6, '#fff3dc', { b: .2 }); q.box(0, .35, .31, .5, .3, .03, CORAL); q.cyl(0, .95, 0, .2, .2, '#f3dfb8', { r2: .32, seg: 7 }); }, cx + 2, 2.6, cz + .6, { shadow: false }); await m.tween(400, u => { sack.g.position.set(cx + 2.2 - .7 * u, 2.5 + .7 * u, cz + .5); sack.g.rotation.z = u * 1.9; });
          const st = m.prop(q => q.cyl(0, -1.5, 0, .22, 1.5, WHITE, { r2: .12, seg: 7 }), cx + .52, 2.95, cz + .5, { shadow: false }); xi(1, 2500, .2); await m.tween(900, u => { st.g.scale.set(1 + sin(u * 30) * .15, 1, 1); }); puff(m, cx + .4, 1.9, cz + .5, 7, WHITE, .3, .8); st.remove(); sack.remove(); await s;
          // quay
          const s2 = say(m, X.tron[1]); d.W.forEach(w => { w.arm = 0; }); hz(110, 3, .14, 'sawtooth', 240); let nx = .4; const bits = [];
          await m.tween(3000, u => { S.whisk = 1 + 7 * sin(Math.min(1, u * 1.3) * PI / 2); tint(g('bot2'), '#fff7e6', c, u); if (u > nx) { nx += .055; const a = rnd() * PI * 2, q = m.prop(p => dot(p, 0, 0, 0, .09 + rnd() * .08, WHITE), cx, 1.8, cz, { shadow: false }); tint(q.g, c); m.tween(650, k => q.g.position.set(cx + cos(a) * (.8 + k * 1.7), 1.8 + sin(k * PI) * 1.1 - k * 1.5, cz + sin(a) * (.8 + k * 1.4))).then(() => { q.g.scale.set(1.8, .25, 1.8); q.g.position.y = Math.max(.2, q.g.position.y); }, () => { }); G.sfx('pop'); } }); await s2;
          // bắn trúng mũi hai bé
          for (const w of d.W) { const o = w.o, q = m.prop(p => { dot(p, 0, 0, 0, .16, WHITE, 1, 1); dot(p, .17, .1, -.03, .09, WHITE); dot(p, -.15, -.12, -.03, .08, WHITE); }, cx, 1.8, cz, { shadow: false }); tint(q.g, c); const hy = w.a.a.height * .62 + .14, tx = o.x + sin(o.yaw) * .74, tz = o.z + cos(o.yaw) * .74; hz(700, .25, .2, 'sine', 300); await m.tween(330, u => { q.g.position.set(cx + (tx - cx) * u, 1.8 + (hy - 1.8) * u + sin(u * PI) * .7, cz + (tz - cz) * u); q.g.rotation.y = o.yaw; }); G.sfx('pop'); const r = w.a.a.root; r.updateMatrixWorld(); r.attach(q.g); bits.push(q); m.clean(() => r.remove(q.g)); w.hop = 1; }
          S.whisk = 1.2; d.W[0].yaw = .5; d.W[1].yaw = -.5; m.shot({ x: cx, z: cz + 1, y: 1.6, yaw: 0, dist: 6.8, pitch: .3 }); await say(m, X.tron[2]); d.cheer(true); G.sfx('star'); await m.nap(1300); bits.forEach(b => b.g.parent && b.g.parent.remove(b.g)); await d.back(y.x, y.z);
        },
      },
      { // ---- thác sô-cô-la: băng chuyền chạy, bánh vòng trắng vào, bánh phủ kem ra, mỗi bé ăn một cái
        id: 'vong', at: [8.6, 3.5], icon: '🍩', name: 'Thác sô-cô-la', h: 4, lines: () => [...all(GLAZE), ...all(X.vong)],
        async run(m, y) {
          const cx = C.in.x + 8.6, cz = C.in.z + 1.3, i = S.gl = S.gl == null ? 0 : 1 - S.gl, c = GLAZE[i][0]; m.freeze(true); m.shot({ x: cx, z: cz, y: 1.7, yaw: 0, dist: 8.4, pitch: .4 });
          const d = duo(m, { x: cx - 1.75, z: cz - 1.65, yaw: .35 }, { x: cx + 1.75, z: cz - 1.65, yaw: -.35 }), th = g('thac'); m.clean(() => { S.belt = .35; th.visible = true; th.children[0].position.y = 0; th.children[0].scale.y = 1; tint(th, c); tint(g('v2'), c); }); S.belt = 0; await d.go();
          th.visible = false; tint(th, c); g('v1').visible = g('v2').visible = false; m.clean(() => { g('v1').visible = g('v2').visible = true; }); G.sfx('tap'); await m.nap(350); th.visible = true; const s = say(m, GLAZE[i]); xi(1.2, 500, .25); hz(300, .9, .2, 'sine', 90);
          const top = m.tween(900, u => { th.children[0].position.y = 1.34 * (1 - u); th.children[0].scale.y = Math.max(.02, u); }); await top; tint(g('v2'), c); await s; const s2 = say(m, X.vong[0]);
          for (let b = S.bx; S.bx >= b && !C.auto;) { b = S.bx; S.belt = 1.6; await m.nap(16); } g('v1').visible = g('v2').visible = true; S.belt = 1.5; let k = 0; const beat = async () => { for (; k < 9; k++) { hz([392, 440, 523, 587][k % 4], .16, .14); if (k % 3 === 1) d.hop(k % 2); await m.nap(300); } }; await Promise.all([beat(), s2]); S.belt = .5;
          // bánh nhảy ra khỏi hộp, bay tới tay từng bé
          const eat = []; for (const [n, w] of d.W.entries()) { const mk = a => q => { q.raw(new window.THREE.TorusGeometry(.33, .165, 6, Math.max(3, Math.round(a * 2)), a), 0, 0, 0, 1, 1, 1, CRUST, { rz: PI / 2 + (PI * 2 - a) / 2 }); q.raw(new window.THREE.TorusGeometry(.33, .15, 6, Math.max(3, Math.round(a * 2)), a), 0, 0, .05, 1, 1, 1, c, { rz: PI / 2 + (PI * 2 - a) / 2 }); for (let b = 0; b < 7; b++) { const e = PI / 2 + (PI * 2 - a) / 2 + (b + .5) / 7 * a; bit(q, cos(e) * .33, sin(e) * .33, .21, .13, [GOLD, WHITE, MINT][b % 3], 0); } }, L = [PI * 2, 4.6, 2.8].map(a => m.prop(mk(a), cx + 2.85, 2, cz, { shadow: false, s: 1.25 })); L[1].g.visible = L[2].g.visible = false; const tx = w.x + sin(w.yaw) * .85, tz = w.z + cos(w.yaw) * .85, ty = w.a.a.height * .5 + .14; hz(420, .5, .2, 'sine', 900); w.arm = 1.45; await m.tween(750, u => { L[0].g.position.set(cx + 2.85 + (tx - cx - 2.85) * u, 2 + (ty - 2) * u + sin(u * PI) * 1.5, cz + (tz - cz) * u); L[0].g.rotation.y = w.yaw * u; L[0].g.rotation.z = (1 - u) * 7; }); L.forEach(q => { q.g.position.set(tx, ty, tz); q.g.rotation.y = w.yaw; }); G.sfx('pop'); eat.push(L); }
          const s3 = say(m, X.vong[1]); for (let b = 0; b < 3; b++) { await m.nap(350); eat.forEach((L, n) => { L[b].g.visible = false; if (L[b + 1]) L[b + 1].g.visible = true; const q = L[0].g.position; puff(m, q.x, q.y, q.z, 3, CRUST, .09, -.5); d.lean(n); }); xi(.12, 1500, .3); hz(200, .1, .2, 'square', 120); await m.nap(350); } d.cheer(true); await Promise.all([s3, m.nap(1300)]); await d.back(y.x, y.z);
        },
      },
    ].map(an),
  });
})();

