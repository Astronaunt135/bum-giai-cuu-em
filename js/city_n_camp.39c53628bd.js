// Bạn Cáo Lon Ton: nhà thám hiểm của Khu Cắm Trại
G.CITY.npc({ id: 'ncamp', name: 'Cáo Lon Ton', block: 'camp', at: [13.4, 3.4], face: -.7, areas: ['kn', 'phonics'], face2: '🦊',
  hello: ['Chào con! Mình là Cáo Lon Ton, nhà thám hiểm.', 'Con nghe thác nước chảy rào rào không?', 'Đi rừng, con nhớ đi cùng người lớn nhé.'],
  look: { kind: 'fox', top: '#4c9a5b', bottom: '#b98a52', belly: '#fff3df', shoes: '#8a4f2a', s: 1.12,
    extraBody(p) {
      // đuôi xù chóp trắng
      p.ball(.5, .72, -.72, .3, '#ff8a3d', { seg: 10, sy: 1.1, sz: 1.5 }); p.ball(.86, 1.12, -.95, .36, '#ff8a3d', { seg: 10, sy: 1.25 }); p.ball(1, 1.52, -.98, .26, '#fff6e6', { seg: 9, sy: 1.25 });
      // ba lô to, chăn cuộn, bình nước
      p.soft(0, .62, -.66, .98, 1.02, .55, '#d9483b', { b: .16 }); p.soft(0, .7, -.98, .7, .5, .2, '#ffb347', { b: .08 }); p.box(0, .98, -1.09, .16, .12, .05, '#fff3df');
      p.cyl(-.62, 1.78, -.66, .22, 1.24, '#3fa9f5', { rz: -Math.PI / 2, seg: 10 }); for (const s of [-1, 1]) { p.cyl(s * .32 - .05, 1.78, -.66, .24, .1, '#fff3df', { rz: -Math.PI / 2, seg: 10 }); p.box(s * .27, .85, .43, .12, .62, .07, '#a83228', { rx: -.16 }); }
      p.cyl(-.6, .66, -.6, .14, .46, '#7ae0ff', { seg: 8 }); p.cyl(-.6, 1.12, -.6, .09, .12, '#2b2140', { seg: 7 });
      // khăn quàng, ống nhòm
      p.cyl(0, 1.38, 0, .5, .2, '#ffd23f', { r2: .42, seg: 14 }); p.cone(0, 1.42, .42, .22, .4, '#ffd23f', { seg: 4, rx: Math.PI });
      for (const s of [-1, 1]) { p.cyl(s * .13, .86, .5, .11, .26, '#3a3350', { seg: 8 }); p.cyl(s * .13, .82, .5, .14, .07, '#ffb347', { seg: 8 }); } p.box(0, .95, .5, .18, .1, .1, '#3a3350');
    },
    extraHead(p) {
      for (const s of [-1, 1]) { p.ball(s * .27, .38, .42, .24, '#fff6e6', { seg: 8, sy: .75, sz: .6 }); p.cone(s * .42, .8, 0, .34, .82, '#ff8a3d', { seg: 10, rz: -s * .3 }); p.cone(s * .44, .87, .14, .2, .56, '#5a3324', { seg: 8, rz: -s * .3 }); p.cone(s * .56, 1.24, 0, .16, .4, '#5a3324', { seg: 10, rz: -s * .3 }); }
      // mũ thám hiểm
      p.cyl(0, 1.03, .1, .5, .06, '#a87a45', { seg: 18, rx: .1 }); p.cyl(0, 1.06, .1, .31, .3, '#cfa066', { r2: .27, seg: 14, rx: .1 }); p.ball(0, 1.36, .13, .27, '#cfa066', { seg: 12, sy: .4 }); p.cyl(0, 1.07, .1, .325, .1, '#d9483b', { seg: 14, rx: .1 }); p.ball(0, 1.15, .43, .08, '#ffd23f', { seg: 8 });
    } } });


// Người dân Khu Cắm Trại: Bạn Gấu Nướng Bắp (xiên bắp, quạt nan, gùi bắp), Cô Đom Đóm Thắp Đèn (bụng sáng, sào thắp đèn), Ông Nai Kể Chuyện (sừng to, chăn len, gậy, sách truyện)
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, INK = '#2b2140';
  const ease = u => (u = max(0, min(1, u))) * u * (3 - 2 * u), em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k);

  // ---------- đồ nghề cầm tay: mỗi p.part trong extraBody gắn vào một bàn tay theo look.doTrai: { tay, nghi: [rx, ry, rz], an: chỉ hiện khi làm việc, sang: tự phát sáng }.
  // Hướng của đồ tính theo thân người, nên tay vung lúc đi bộ đồ vẫn đứng yên, không cắm đất, không quẹt mặt.
  const them = C.addNpc; let Q, E, matSang, matQuang;
  C.addNpc = def => {
    const n = them(def), ds = def.look.doTrai; if (!ds) return n;
    const T = window.THREE, v = n.v, J = v.J, kids = J.body.children.slice(-ds.length), pose = v.pose;
    if (!Q) { Q = new T.Quaternion(); E = new T.Euler(); matSang = new T.MeshBasicMaterial({ vertexColors: true }); matQuang = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .26, depthWrite: false }); }
    ds.forEach((d, i) => { if (d.tay) { J[d.tay].add(kids[i]); kids[i].position.set(0, -.7, 0); } if (d.sang) kids[i].children[0].material = d.sang > 1 ? matQuang : matSang; });
    v.do = kids; v.huong = ds.map(d => (d.nghi || [0, 0, 0]).slice()); v.co = ds.map(() => 1);
    v.datDo = k => { for (let i = 0; i < ds.length; i++) {
      const d = ds[i], o = kids[i], a = d.nghi, h = v.huong[i], c = em(d.an ? 0 : 1, v.co[i], k); o.visible = c > .03; o.scale.setScalar(max(.01, c)); if (!d.tay) continue;
      o.quaternion.copy(J[d.tay].quaternion).invert().multiply(Q.setFromEuler(E.set(em(a[0], h[0], k), em(a[1], h[1], k), em(a[2], h[2], k))));
    } };
    v.pose = (anim, t) => {
      v.g.rotation.set(0, 0, 0); J.body.rotation.x = 0; J.legL.rotation.z = J.legR.rotation.z = 0; pose(anim, t);
      for (let i = 0; i < ds.length; i++) { const a = ds[i].nghi, h = v.huong[i]; if (a) { h[0] = a[0]; h[1] = a[1]; h[2] = a[2]; } v.co[i] = ds[i].an ? 0 : 1; }
      v.datDo(0);
    };
    return n;
  };
  // việc: f đặt dáng đích, khung này trộn mềm từ dáng đứng sang lúc mới tới, và trở về trước khi đi
  const KH = ['armL', 'armR', 'head', 'body', 'legL', 'legR'], cu = new Float32Array(19);
  const lam = f => (v, t, n) => {
    const J = v.J, w = n.viec[n.wi % n.viec.length], con = n.het + n.seed - t, da = (w.s || 9) - con, k = ease(min(con / .7, da < 0 ? 1 : da / .7)); let i = 0;
    for (const j of KH) { const r = J[j].rotation; cu[i++] = r.x; cu[i++] = r.y; cu[i++] = r.z; } cu[18] = v.g.position.y;
    f(v, t, J); i = 0; for (const j of KH) { const r = J[j].rotation; r.set(em(cu[i], r.x, k), em(cu[i + 1], r.y, k), em(cu[i + 2], r.z, k)); i += 3; } v.g.position.y = em(cu[18], v.g.position.y, k);
    v.datDo(k);
  };
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };       // tay chỉ về hướng (x, y, z)
  const dau = (J, x, y, z) => J.head.rotation.set(x, y, z);
  const huong = (v, i, x, y, z) => { const h = v.huong[i]; h[0] = x; h[1] = y; h[2] = z; };

  // ---------- cọ ít mặt
  const geo = {}, G1 = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const ball = (p, x, y, z, r, c, a = 7, b = 4, o = {}) => p.raw(G1('b' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(G1('d' + (o.n || 6), T => new T.CircleGeometry(1, o.n || 6)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const hop = (p, x, y, z, w, h, d, c, o = {}) => p.raw(G1('h', T => new T.BoxGeometry(1, 1, 1)), x, y, z, w, h, d, c, o);
  const ong = (p, a, b, r, r2, c, seg = 5) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); return p.cyl(a[0], a[1], a[2], r, L, c, { r2, seg, open: 1, rx: Math.atan2(dz, dy), rz: Math.asin(-dx / L) }); };   // thanh nối hai điểm

  // bỏ tam giác của khối nền có màu này (mỏ, má của dáng 'duck'), vì mặt mỗi người vẽ riêng
  const bo = (p, ...L) => { const c = new p.T.Color(), I = p.I, K = p.K; let n = 0; for (let i = 0; i < I.length; i += 3) { const v = I[i] * 3, bo = L.some(h => { c.set(h); return abs(K[v + 1] / K[v] - c.g / c.r) < .01 && abs(K[v + 2] / K[v] - c.b / c.r) < .01; }); if (!bo) { I[n++] = I[i]; I[n++] = I[i + 1]; I[n++] = I[i + 2]; } } I.length = n; };
  const cat = (p, m, f) => { const I = p.I, P = p.P; let n = 0; for (let i = 0; i < I.length; i += 3) { if (i < m * 3 && [0, 1, 2].every(k => { const v = I[i + k] * 3; return f(P[v], P[v + 1], P[v + 2]); })) continue; I[n++] = I[i]; I[n++] = I[i + 1]; I[n++] = I[i + 2]; } I.length = n; };      // bỏ phần nền khuất dưới mũ, trong thân
  const nap = p => { for (const y of [.5, .55, .82, 1.6]) cat(p, 112, (a, b) => abs(b - y) < 1e-3); };          // nắp trên, nắp dưới của khối thân
  const ma = p => { bo(p, '#ff9f43', '#ff9fb2'); for (const s of [-1, 1]) ball(p, s * .38, .4, .43, .1, '#ff9a9a', 5, 3, { sz: .4 }); };
  const kinh = (p, x, y, z, r, c) => p.raw(G1('kinh', T => new T.TorusGeometry(1, .13, 3, 9)), x, y, z, r, r, r, c);

  // =================== Bạn Gấu Nướng Bắp
  const MAT = '#d8954e', KEM = '#ffeccb', BAP = '#ffcb2e', BAP2 = '#f0a81c', LA = '#6fbf45', LA2 = '#3f9440', GO = '#a8713d', NAN = '#d9a85c';
  const traiBap = (p, y, s) => {                                         // trái bắp đứng, hạt nổi, vỏ xoè dưới cuống
    p.cyl(0, y, 0, .15 * s, .5 * s, BAP, { r2: .17 * s, seg: 8, open: 1 }); p.cyl(0, y + .5 * s, 0, .17 * s, .24 * s, BAP, { r2: .05 * s, seg: 8 });
    for (let i = 0; i < 3; i++) p.cyl(0, y + (.08 + i * .17) * s, 0, .18 * s, .05 * s, i % 2 ? BAP2 : '#ffdc5e', { seg: 8, open: 1 });
  };
  const nuong = lam((v, t, J) => {                                       // hơ bắp trên lửa, xoay xiên, tay kia quạt
    tay(J.armR, .12, -.3, .9); huong(v, 0, 1.42 + sin(t * 1.3) * .05, t * 1.8 % (PI * 2), 0); tay(J.armL, .1, -.28 + sin(t * 9) * .1, .85); huong(v, 1, .55 + sin(t * 9) * .4, .3, 0); dau(J, .14, sin(t * .8) * .12, sin(t * 1.6) * .07);
  });
  const gam = lam((v, t, J) => {                                         // gặm bắp như thổi kèn: đưa trái bắp chạy ngang miệng, thỉnh thoảng ngó quanh xem ai thấy không
    const u = t % 6, ngo = ease((u - 4.2) / .3) * (1 - ease((u - 5.6) / .3)), x = sin(t * 2.4) * .14 * (1 - ngo);
    tay(J.armR, -.2 + x, .2 - ngo * .45, .64); huong(v, 0, 0, -.45 - ngo * .3, -PI / 2 + .1); tay(J.armL, .42, -.55, .5); huong(v, 1, .5, 0, -.6);
    dau(J, .05 + abs(sin(t * 10)) * .06 * (1 - ngo), sin(u * 7) * .55 * ngo, 0); v.g.position.y = abs(sin(t * 2.4)) * .03;
  });
  const quatNguoi = lam((v, t, J) => {                                   // bắp nóng quá: quạt phành phạch, thổi phù phù
    const s = sin(t * 11), th = max(0, sin(t * 2)); tay(J.armR, -.32, -.42, .66); huong(v, 0, .3, 0, .15); tay(J.armL, .1 + s * .16, -.2, .8); huong(v, 1, .35, .5 + s * .5, .35); dau(J, .06 - th * .1, -.3, .1); J.body.rotation.x = -th * .05;
  });
  const moiSoc = lam((v, t, J) => {                                      // chìa bắp mời sóc, rồi tiếc, rụt lại ôm bụng
    const u = nhip(t, 1.3); tay(J.armR, em(-.2, .1, u), em(-.6, -.25, u), .75); huong(v, 0, em(.25, 1.15, u), 0, em(.45, .1, u)); tay(J.armL, -.42 + cos(t * 5) * .07, -.62 + sin(t * 5) * .06, .7); huong(v, 1, .9, 0, -1.1);
    dau(J, .16, 0, em(-.16, .14, u)); J.body.rotation.x = u * .08;
  });
  C.npc({ id: 'ncamp1', name: 'Bạn Gấu Nướng Bắp', block: 'camp', at: [2.5, -4.5], face: -1.29, areas: ['so', 'en'], face2: '🐻',
    viec: [{ at: [2.5, -4.5], face: -1.29, anim: nuong, s: 16, bong: '🔥' }, { at: [.3, -6], face: 2.45, anim: moiSoc, s: 10, bong: '🐿️' }, { at: [12.8, -1.5], face: -1, anim: gam, s: 14, bong: '🌽' }, { at: [12.2, 12.6], face: -.3, anim: quatNguoi, s: 12, bong: '💨' }],
    hello: ['Ục ục! Không phải sấm đâu, bụng tớ kêu đó.', 'Tớ nướng mười trái bắp, giờ còn đúng một trái. Lạ ghê!', 'Bé sóc trên khúc gỗ cứ nhìn bắp của tớ hoài.', 'Ông Nai kể chuyện hay quá, tớ nghe mà cháy cả bắp!', 'Cô Đom Đóm bảo bụng tớ kêu to hơn thác nước.'],
    helloEn: [EN('I am so hungry!'), EN('Yum! Hot, yellow corn!'), EN('My tummy goes rumble, rumble!'), EN('One more bite for me!')],
    look: { kind: 'duck', color: MAT, top: MAT, bottom: '#e2574c', sleeve: MAT, shoes: '#9a5a2c', s: 1.18, doTrai: [{ tay: 'armR', nghi: [.25, 0, .5] }, { tay: 'armL', nghi: [.3, 0, -.75] }],
      extraBody(p) {
        nap(p); ball(p, 0, .88, .1, .6, MAT, 10, 6, { sy: .8, sz: .95 }); ball(p, 0, .9, .33, .43, KEM, 9, 5, { sy: .95, sz: .9 });      // bụng tròn vo
        // yếm ca rô đỏ trắng, khăn cổ xanh
        for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) hop(p, -.27 + i * .18, .53 + j * .17, .66 + j * .055 - abs(i - 1.5) * .06, .18, .17, .06, (i + j) % 2 ? '#ffffff' : '#e2574c', { rx: -.3, ry: (i - 1.5) * .3 });
        p.cyl(0, 1.3, 0, .52, .17, '#2f9e8f', { r2: .42, seg: 11, open: 1 }); p.cone(0, 1.36, .45, .2, .36, '#2f9e8f', { seg: 4, rx: PI - .25 });
        // gùi mây đầy bắp trên lưng
        p.cyl(0, .55, -.78, .32, .78, NAN, { r2: .46, seg: 9 }); for (const y of [.72, 1.15]) p.cyl(0, y, -.78, .32 + (y - .55) * .18 + .02, .07, GO, { seg: 9, open: 1, r2: .34 + (y - .48) * .18 + .02 });
        for (const s of [-1, 1]) hop(p, s * .3, 1.16, .4, .09, .5, .06, GO, { rx: -.35 });
        for (const [x, z, a] of [[-.22, -.7, .28], [.22, -.72, -.28], [0, -.98, 0]]) { p.cyl(x, 1.25, z, .13, .42, BAP, { r2: .06, seg: 6, rz: a }); for (const s of [-1, 1]) p.cone(x + s * .1, 1.2, z, .09, .42, LA, { seg: 4, open: 1, rz: a - s * .3 }); }
        // xiên bắp nướng (tay phải), quạt nan (tay trái)
        p.part(0, 0, 0, q => { q.cyl(0, -.22, 0, .04, 1.62, GO, { seg: 5 }); q.at(0, .38, 0, 0, k => { traiBap(k, 0, 1.25); for (const [a, y] of [[.3, .2], [2.2, .38], [4.1, .12]]) hop(k, sin(a) * .215, y, cos(a) * .215, .1, .07, .03, '#8a4a1c', { ry: a }); }); for (let i = 0; i < 4; i++) q.cone(cos(i * 1.57) * .07, .36, sin(i * 1.57) * .07, .11, .34, i % 2 ? LA : LA2, { seg: 4, open: 1, rx: -sin(i * 1.57) * -2.5, rz: cos(i * 1.57) * -2.5 }); });
        p.part(0, 0, 0, q => { q.cyl(0, -.12, 0, .045, .5, GO, { seg: 5 }); q.cyl(0, .68, -.02, .4, .04, NAN, { seg: 12, rx: PI / 2 }); for (const z of [-.025, .025]) { for (const i of [-1, 1]) hop(q, i * .13, .68, z, .035, .6, .02, GO); hop(q, 0, .68, z, .72, .04, .02, '#e2574c'); } });
      },
      extraHead(p) {
        const y = .56;
        cat(p, 432, (a, b) => b > 1.02); ma(p); ball(p, 0, y - .15, .5, .27, KEM, 9, 5, { sy: .78, sz: .85 }); ball(p, 0, y - .04, .71, .09, INK, 7, 4, { sx: 1.25 }); for (const s of [-1, 1]) ball(p, s * .47, y + .44, 0, .21, MAT, 8, 4, { sz: .6 });      // mõm, mũi, tai
        ball(p, .1, y - .34, .62, .09, '#ff7a8a', 6, 4, { sy: 1.2, sz: .5 }); ball(p, .26, y - .4, .6, .05, '#a8e4ff', 5, 3, { sy: 1.5 });       // thè lưỡi, nhỏ dãi thèm ăn
        for (const s of [-1, 1]) ball(p, s * .45, y + .46, .1, .12, '#ffb98a', 6, 3, { sz: .5 });
        // mũ vỏ bắp: lá xanh ôm đầu, chóp vàng, râu bắp
        p.cyl(0, .98, -.02, .42, .32, BAP, { r2: .32, seg: 9, open: 1 }); ball(p, 0, 1.3, -.02, .32, BAP, 8, 4, { sy: .8 }); for (const h of [1.06, 1.2]) p.cyl(0, h, -.02, .41 - (h - 1) * .25, .05, BAP2, { seg: 9, open: 1 });
        for (let i = 0; i < 7; i++) { const a = i * .898 + .2; p.cone(sin(a) * .36, .93, -.02 + cos(a) * .36, .17, .44, i % 2 ? LA : LA2, { seg: 4, rx: cos(a) * .35, rz: -sin(a) * .35 }); }
        for (let i = 0; i < 3; i++) ong(p, [0, 1.5, -.02], [(i - 1) * .2, 1.74 - abs(i - 1) * .06, .04], .035, .015, '#c9702e', 4);
      } } });

  // =================== Cô Đom Đóm Thắp Đèn
  const DA = '#ffe79a', TIM = '#43408c', TIM2 = '#2f2c66', SAN = '#f2604f', SANG = '#f4ff6a', SANG2 = '#ffe23f', CANH = '#cfeeff';
  const bay = (v, t, J, y) => { v.g.position.y = y + sin(t * 3) * .08; J.legL.rotation.x = .35 + sin(t * 3) * .1; J.legR.rotation.x = .2 - sin(t * 3) * .1; };
  const chop = (v, t, k, loe = 0) => { const s = sin(t * k); v.co[2] = 1 + .04 * s + loe * .05; v.co[3] = 1 + .16 * s + loe * .16; };
  const thap = lam((v, t, J) => {                                        // đưa sào chạm vào đèn, chạm trúng thì bụng loé
    const u = t % 4, c = ease(u / .8) * (1 - ease((u - 3) / .8)); bay(v, t, J, .22); tay(J.armR, .15, -.1 + c * .12, .85); huong(v, 0, 1.32 - (1 - c) * .5, 0, -.12); tay(J.armL, .5, -.7, .3); dau(J, -.1, -.1, sin(t * 1.5) * .06); chop(v, t, 4, c);
  });
  const denDay = lam((v, t, J) => {                                      // bay lên gõ từng bóng trên dây đèn
    bay(v, t, J, .75); tay(J.armR, -.1 + sin(t * 1.6) * .25, .75, .35); huong(v, 0, .2 + sin(t * 6.4) * .06, 0, -sin(t * 1.6) * .3); tay(J.armL, .72, -.2, .25); dau(J, -.26, sin(t * 1.6) * .25, 0); chop(v, t, 5);
  });
  const soiNam = lam((v, t, J) => {                                      // cúi xuống, giơ đèn soi cây nấm
    bay(v, t, J, .12); tay(J.armL, -.1 + sin(t * 1.4) * .22, -.12, .9); tay(J.armR, -.45, -.75, .1); dau(J, .2, .1 + sin(t * 1.4) * .22, sin(t * .9) * .12); J.body.rotation.x = .07; chop(v, t, 2);
  });
  const mua = lam((v, t, J) => {                                         // nhảy múa, chớp bụng gọi bạn
    const s = sin(t * 3.6); bay(v, t, J, .4 + abs(s) * .2); tay(J.armL, .75, .2 + s * .4, .3); tay(J.armR, -.75, .1 - s * .3, .3); huong(v, 0, .1, 0, .55 + s * .25); J.body.rotation.z = s * .1; dau(J, -.06, s * .3, -s * .12); chop(v, t, 9);
  });
  C.npc({ id: 'ncamp2', name: 'Cô Đom Đóm Thắp Đèn', block: 'camp', at: [-11.4, 9.2], face: -.72, areas: ['kh', 'phonics'], face2: '🪰',
    viec: [{ at: [-11.4, 9.2], face: -.72, anim: thap, s: 14, bong: '🏮' }, { at: [-12.2, 4], face: -.75, anim: soiNam, s: 11, bong: '🍄' }, { at: [-3.5, -8.7], face: .35, anim: denDay, s: 13, bong: '✨' }, { at: [12.3, 7.3], face: .65, anim: thap, s: 14, bong: '🏮' }, { at: [-4.2, -1.5], face: .3, anim: mua, s: 10, bong: '💛' }],
    hello: ['Tách! Đèn sáng rồi! Cô là Đom Đóm thắp đèn đây.', 'Bụng cô sáng sẵn, nên cô chẳng bao giờ sợ tối.', 'Hôm qua cô hắt xì một cái, cả cái lều sáng trưng!', 'Ông Nai đọc truyện ban đêm, cô đậu lên sừng làm đèn.', 'Gấu Nướng Bắp tối nào cũng nhờ cô soi bắp chín chưa.'],
    helloEn: [EN('Click! The light is on!'), EN('Look! My tummy glows!'), EN('Blink, blink! Hello, little one!'), EN('I love the dark night!')],
    look: { kind: 'duck', color: DA, top: TIM, bottom: TIM2, sleeve: TIM, shoes: SAN, s: 1.02, doTrai: [{ tay: 'armR', nghi: [.15, 0, .4] }, { tay: 'armL', nghi: [0, 0, 0] }, { sang: 1 }, { sang: 2 }],
      extraBody(p) {
        // áo khoác cánh cam đỏ, khăn vàng
        nap(p); p.cyl(0, .92, 0, .56, .5, SAN, { r2: .4, seg: 11, open: 1 }); p.cyl(0, 1.34, 0, .45, .13, SANG2, { seg: 10, r2: .38, open: 1 }); ball(p, 0, 1.27, .45, .06, SANG2, 5, 3);
        p.cyl(0, .42, 0, .7, .34, TIM, { r2: .5, seg: 12, open: 1 }); p.cyl(0, .41, 0, .72, .07, SANG2, { seg: 12, open: 1 });
        for (const s of [-1, 1]) ong(p, [s * .42, .95, .15], [s * .66, .78, .42], .06, .05, TIM2, 5);                             // cặp tay nhỏ thứ hai của côn trùng
        // bụng đom đóm: hai đốt tối nối ra đốt sáng; bụng trước cũng sáng để nhìn từ mặt trước là thấy (phần sáng là part)
        ball(p, 0, .92, -.48, .4, TIM2, 9, 5); ball(p, 0, .84, -.74, .44, TIM, 10, 5, { sz: .7 });
        // cánh cứng đỏ mở ra, cánh mỏng bên dưới
        for (const s of [-1, 1]) { ball(p, s * .5, 1.42, -.52, .52, SAN, 7, 3, { sx: .42, sz: .16, sy: 1.15, rz: -s * .75 }); ball(p, s * .68, 1.05, -.6, .55, CANH, 7, 3, { sx: .4, sz: .06, sy: 1.15, rz: -s * 1.25 }); }
        // sào thắp đèn (tay phải), đèn lồng nhỏ (tay trái), bụng sáng, quầng sáng
        p.part(0, 0, 0, q => { q.cyl(0, -.45, 0, .04, 1.75, '#8a5a34', { seg: 5 }); q.cyl(0, 1.24, 0, .11, .12, '#ffb52e', { r2: .15, seg: 7 }); q.cone(0, 1.34, 0, .15, .42, '#ff8a2b', { seg: 7, top: '#ffe45c', flat: 1 }); ball(q, 0, 1.4, 0, .15, '#ffd23f', 7, 4, { flat: 1 }); });
        p.part(0, 0, 0, q => { ong(q, [-.1, -.15, 0], [0, .03, 0], .018, .018, INK, 3); ong(q, [.1, -.15, 0], [0, .03, 0], .018, .018, INK, 3); q.cone(0, -.25, 0, .2, .13, SAN, { seg: 7 }); q.cyl(0, -.46, 0, .15, .22, '#fff2a0', { seg: 7, flat: 1 }); for (let i = 0; i < 4; i++) q.box(cos(i * 1.57 + .78) * .15, -.46, sin(i * 1.57 + .78) * .15, .03, .22, .03, SAN); q.cyl(0, -.5, 0, .19, .05, SAN, { seg: 7 }); });
        p.part(0, .8, -.4, q => { ball(q, 0, .04, .7, .37, SANG, 9, 5, { sy: 1.05 }); ball(q, 0, -.06, -.62, .46, SANG, 11, 6, { sz: .95, sy: .95 }); q.cyl(0, -.06, -.74, .45, .06, SANG2, { seg: 12, open: 1, rx: PI / 2 }); });
        p.part(0, .8, -.4, q => { ball(q, 0, .04, .7, .52, '#f6ff8a', 7, 4); ball(q, 0, -.06, -.62, .68, '#f6ff8a', 10, 6); });
      },
      extraHead(p) {
        const y = .56;
        cat(p, 432, (a, b, c) => c < .02); ma(p); ball(p, 0, y + .08, -.1, .64, TIM2, 11, 6, { sy: .96, sz: .94 });                                                    // mũ trùm tím
        for (const s of [-1, 1]) { ball(p, s * .22, y + .05, .5, .155, '#ffffff', 8, 5, { sz: .55 }); ong(p, [s * .34, y + .12, .53], [s * .47, y + .17, .5], .022, .01, INK, 3); hop(p, s * .14, y - .2, .595, .14, .045, .04, '#a8434f', { rz: s * .75 }); }
        // mũ mai đỏ chấm vàng, râu có chấm sáng
        ball(p, 0, y + .4, -.12, .56, SAN, 10, 4, { sy: .62 }); for (const [a, h] of [[-.9, .72], [.9, .72], [2.4, .66], [-2.4, .66], [0, .7]]) ball(p, sin(a) * .42, y + h - .08, -.12 + cos(a) * .42, .08, SANG2, 4, 3);
        for (const s of [-1, 1]) { ong(p, [s * .16, y + .68, 0], [s * .34, y + 1.02, .1], .035, .03, TIM2, 4); ong(p, [s * .34, y + 1.02, .1], [s * .58, y + 1.16, .22], .03, .025, TIM2, 4); ball(p, s * .62, y + 1.18, .24, .12, SANG, 7, 4, { flat: 1 }); }
      } } });

  // =================== Ông Nai Kể Chuyện
  const LONG = '#b07c50', LONG2 = '#f1dcc0', SUNG = '#8a6242', SUNG2 = '#e6cfa6', LEN = '#2f7f86', LEN2 = '#f6e3bd', LEN3 = '#c8475a', LEN4 = '#efac3c', RAU = '#f7f3ee';
  const ke = lam((v, t, J) => {                                          // kể say sưa: giơ gậy vẽ vòng trên trời, xoè tay, rướn người
    const s = sin(t * 1.7), u = nhip(t, 1.1); tay(J.armR, -.45, em(-.2, .55, u), .6); huong(v, 0, .15 + sin(t * 3) * .1, 0, .35 + cos(t * 3) * .1); tay(J.armL, .5 + s * .2, em(.3, -.3, u), .6); huong(v, 1, .5, .3, -.3);
    dau(J, -.06 + sin(t * 6) * .04, s * .35, s * .08); J.body.rotation.y = s * .12; v.g.position.y = u * .05;
  });
  const thiTham = lam((v, t, J) => {                                     // che miệng nói thầm với cú mèo, rồi gật gù
    const g = sin(t * 2.2); tay(J.armL, -.1, .42, .62); huong(v, 1, 1.1, 0, -1.3); dau(J, .02 + max(0, g) * .1, .12, -.18 + sin(t * 4.5) * .03); J.body.rotation.x = .05; J.body.rotation.z = -.04;
  });
  const doc = lam((v, t, J) => {                                         // đọc sách truyện to, đầu gật theo dòng
    v.co[0] = 0; v.co[1] = 0; v.co[2] = 1; tay(J.armL, -.12, -.34, .74); tay(J.armR, .12, -.34 + max(0, sin(t * 1.2) - .8) * 1.6, .74); huong(v, 2, -.55, 0, 0); dau(J, .2, sin(t * 1.8) * .2, 0);
  });
  const nguGat = lam((v, t, J) => {                                      // ngủ gật: đầu gục dần, giật mình tỉnh, rồi lại gục
    const u = (t % 5.2) / 5.2, g = u < .8 ? ease(u / .7) : 1 - ease((u - .8) / .06), tinh = u > .83 ? sin((u - .83) * 50) * (1 - u) * 2 : 0;
    tay(J.armR, -.12, -.7, .42); huong(v, 0, .06, 0, 0); tay(J.armL, -.3, -.6, .55); huong(v, 1, 1, .2, .3); dau(J, g * .36, tinh * .5, g * .16); J.body.rotation.x = g * .07; J.body.rotation.z = g * .05; v.g.position.y = abs(tinh) * .2; if (v.nv && g > .35) v.nv.nb = t - .06;      // mắt nhắm khi đầu gục
  });
  C.npc({ id: 'ncamp3', name: 'Ông Nai Kể Chuyện', block: 'camp', at: [-2.3, -5.3], face: .9, areas: ['tv', 'kn'], face2: '🦌',
    viec: [{ at: [-2.3, -5.3], face: .9, anim: ke, s: 17, bong: '💬' }, { at: [-13.4, -4], face: -.7, anim: thiTham, s: 11, bong: '🦉' }, { at: [-12.3, 13.7], face: .4, anim: doc, s: 15, bong: '📖' }, { at: [12.2, -4.1], face: -.6, anim: nguGat, s: 14, bong: '💤' }],
    hello: ['Khụ khụ! Lại đây, ông kể chuyện khu rừng cho nghe.', 'Ngày xưa, cái thác này bé xíu như vòi nước thôi.', 'Kể tới đoạn hay nhất là ông ngủ gật. Khò khò!', 'Cái kính của ông đâu rồi? À, đang ở trên mũi!', 'Gấu Nướng Bắp nghe chuyện, mà mắt cứ nhìn xiên bắp!'],
    helloEn: [EN('Come here. It is story time!'), EN('Long ago, in this forest...'), EN('Oops! I fell asleep!'), EN('Where are my glasses?')],
    look: { kind: 'duck', color: LONG, top: '#7a5a8c', bottom: '#5b4570', sleeve: '#7a5a8c', shoes: '#4a3428',  s: 1.12, doTrai: [{ tay: 'armR', nghi: [0, 0, .06] }, { tay: 'armL', nghi: [.25, .3, -.25] }, { tay: 'armL', nghi: [-.55, 0, 0], an: 1 }],
      extraBody(p) {
        // chăn len khoác vai: ba dải màu, tua rua, vạt dài sau lưng
        nap(p); const D = [[1.4, .42, .5, LEN2], [1.24, .5, .6, LEN], [1.1, .6, .67, LEN4], [.94, .67, .745, LEN], [.84, .745, .78, LEN3]]; let y1 = 1.52; for (const [y, a, b, c] of D) { p.cyl(0, y, 0, b, y1 - y, c, { r2: a, seg: 14, open: 1 }); y1 = y; }
        for (let i = 0; i < 12; i++) { const a = i * PI / 6 + .2; p.cone(sin(a) * .765, .86, cos(a) * .765, .05, .17, LEN2, { seg: 3, open: 1, rx: PI }); }
        [LEN, LEN4, LEN, LEN3, LEN2].forEach((c, i) => hop(p, 0, .88 - i * .13, -.72 - i * .015, .78, .13, .07, c)); for (const x of [-.26, 0, .26]) hop(p, x, .62, -.79, .1, .1, .04, LEN3, { rz: PI / 4 });
        ball(p, 0, 1.36, .46, .11, LEN3, 7, 4, { sz: .6 }); ball(p, 0, .42, -.72, .15, RAU, 6, 4, { sy: 1.3 });                       // khuy cài, đuôi trắng ngắn
        // gậy gỗ có chuông (tay phải), sách truyện gấp và mở (tay trái)
        p.part(0, 0, 0, q => { ong(q, [0, -.62, 0], [0, 1.02, 0], .055, .07, SUNG, 6); ong(q, [0, .98, 0], [-.2, 1.24, 0], .07, .05, SUNG, 5); ong(q, [0, .98, 0], [.16, 1.2, 0], .055, .035, SUNG, 5); ball(q, -.22, 1.05, 0, .1, '#ffd23f', 7, 4); ong(q, [-.2, 1.24, 0], [-.22, 1.12, 0], .015, .015, LEN3, 3); q.cyl(0, .06, 0, .075, .14, LEN3, { seg: 6, open: 1 }); });
        p.part(0, 0, 0, q => { hop(q, 0, -.08, .05, .16, .62, .5, LEN3); hop(q, 0, -.08, .08, .11, .56, .5, '#fff8e6'); for (const s of [-1, 1]) dot(q, s * .085, -.08, .05, .14, '#ffd23f', { ry: s * PI / 2, n: 5 }); });
        p.part(0, 0, 0, q => { for (const s of [-1, 1]) q.at(-.36 + s * .3, .08, .06, -s * .22, k => { hop(k, 0, .06, -.04, .62, .72, .05, LEN3); hop(k, 0, .06, 0, .56, .66, .07, '#fff8e6'); for (let i = 0; i < 2; i++) hop(k, 0, -.12 + i * .13, .04, .4, .03, .01, '#8a7a9a'); s > 0 ? k.cone(0, .18, .035, .1, .18, '#4aa84e', { seg: 3 }) : dot(k, 0, .27, .045, .08, '#ff9f43'); dot(k, 0, .08, -.07, .14, '#ffd23f', { ry: PI, n: 5 }); }); });
      },
      extraHead(p) {
        const y = .56;
        // mõm dài, mũi nâu, râu bạc, lông mày bạc
        bo(p, '#ff9f43', '#ff9fb2'); for (const s of [-1, 1]) kinh(p, s * .225, y + .05, .64, .165, '#d9a02e'); hop(p, 0, y + .07, .65, .14, .035, .03, '#d9a02e');
        ball(p, 0, y - .2, .56, .29, LONG2, 9, 5, { sy: .78, sz: 1.15 }); ball(p, 0, y - .08, .88, .1, '#4a2f2a', 7, 4, { sx: 1.25, sy: .8 }); hop(p, 0, y - .31, .845, .16, .035, .04, '#a8434f');
        p.cone(0, y - .36, .6, .23, .56, RAU, { seg: 7, rx: PI - .12 }); for (const s of [-1, 1]) { p.cone(s * .16, y - .3, .56, .14, .36, RAU, { seg: 5, rx: PI - .1, rz: s * .25 }); ball(p, s * .24, y + .29, .52, .14, RAU, 6, 3, { sy: .42, sz: .5, rz: -s * .25 }); }
        for (const [x, h] of [[-.09, .48], [.1, .47]]) ball(p, x, y + h, .3, .13, '#d9cbb8', 5, 3, { sy: .7 });
        for (const [a, b] of [[2.6, .5], [-2.6, .5], [3.14, .1], [2.2, -.05]]) ball(p, sin(a) * cos(b) * .57, y + sin(b) * .54, cos(a) * cos(b) * .57, .085, LONG2, 4, 3);              // đốm sao sau gáy
        for (const s of [-1, 1]) {
          ball(p, s * .74, y + .2, -.02, .34, LONG, 7, 4, { sy: .42, sz: .4, rz: s * .3 }); ball(p, s * .75, y + .2, .08, .24, '#ffcfb8', 6, 3, { sy: .36, sz: .3, rz: s * .3 });
          // sừng nhiều nhánh
          const N = [[.2, y + .48, -.05], [.46, y + .84, -.1], [.86, y + 1.06, -.06], [1.02, y + 1.44, .02]].map(a => [a[0] * s, a[1], a[2]]);
          ong(p, N[0], N[1], .1, .085, SUNG, 6); ong(p, N[1], N[2], .085, .07, SUNG, 6); ong(p, N[2], N[3], .07, .02, SUNG2, 5); ong(p, N[1], [s * .44, y + 1.3, .1], .07, .02, SUNG2, 5); ong(p, N[2], [s * .74, y + 1.5, .08], .06, .02, SUNG2, 5); ong(p, N[2], [s * 1.26, y + 1.16, .1], .055, .02, SUNG2, 5);
        }
      } } });
})();


// Người Đảo Kho Báu. Thuyền Trưởng Cá Mập Răng Sún (bàn chải khổng lồ thay cho kiếm) đứng cạnh sân đón; bốn người dân:
// Bạn Vẹt Nhại Tiếng (đảo chòi canh), Cô Vượn Cáo Nước Dừa (xóm Vỏ Tàu), Bạn Ốc Mượn Hồn Đổi Nhà (đảo chính), Ông Cự Đà Vẽ Bản Đồ (bờ đường tây)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', WHITE = '#ffffff', GOLD = '#ffc83a', RED = '#ee5a4c', WOOD = '#b57a45', DUA = '#6b4630';
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k), kep = (v, a, b) => Math.max(a, Math.min(b, v)), muot = u => { u = kep(u, 0, 1); return u * u * (3 - 2 * u); };
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const kho = {}, K = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  // k: hệ số ít mặt của từng người; trong đầu (d) thì vật gắn nửa chìm chỉ vẽ nửa trước
  const nhe = (p, k = 1, d = 0) => { p.ball = (x, y, z, r, c, o = {}) => { const [i, j] = o.q || (r < .1 ? [4, 2] : r < .15 ? [5, 3] : r < .22 ? [6, 4] : r < .35 ? [8, 5] : r < .5 ? [9, 6] : [12, 7]), a = Math.max(4, Math.round(i * k)), b = Math.max(2, Math.round(j * k)), n = d && !o.top && z > .3 && Math.hypot(x, y - .56, z) < .64; return p.raw(n ? K('n' + a + '_' + b, T => new T.SphereGeometry(1, Math.ceil(a / 2), b, 0, PI)) : K('c' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => p.raw(K('v' + r + '_' + k + '_' + seg, T => new T.TorusGeometry(r, k, 3, seg)), x, y, z, 1, 1, 1, c, o);
  const que = (p, a, b, r1, r2, c, seg = 5) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const ong = (p, P, r0, r1, mau, seg = 6) => { const n = P.length - 1; for (let i = 0; i < n; i++) que(p, P[i], P[i + 1], em(r0, r1, i / n), em(r0, r1, (i + 1) / n), Array.isArray(mau) ? mau[i % mau.length] : mau, seg); };
  const mat = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { q: [8, 5] }); p.ball(s * x + r * .3, y + r * .4, z + r * .75, r * .4, WHITE, { q: [5, 3] }); } };
  // vành mũ ba góc cong lên, hai mặt
  const vanhMu = (p, y, r, c, vien) => { const g = K('mu', T => { const n = 18, P = [], I = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, k = 1 + .14 * cos(a * 3 + PI); for (const [v, h] of [[.55, 0], [1.02 * k, .34 - .24 * cos(a * 3 + PI)], [1.1 * k, .5 - .28 * cos(a * 3 + PI)]]) P.push(sin(a) * v, h, cos(a) * v); } for (let i = 0; i < n; i++) for (const j of [0, 1]) { const a = i * 3 + j, b = a + 3; I.push(a, b, b + 1, a, b + 1, a + 1, a, b + 1, b, a, a + 1, b + 1); } const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const N = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI; for (let j = 0; j < 3; j++) N.push(sin(a) * .55, .8, cos(a) * .55); } e.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); e.setIndex(I); return e; }), b = p.K.length; p.raw(g, 0, y, 0, r, r, r, c, { flat: 1 }); const m = new p.T.Color(vien); for (let i = 0; i <= 18; i++) p.K.splice(b + (i * 3 + 2) * 3, 3, m.r, m.g, m.b); p.ball(0, y + .06 * r, 0, r * .66, c, { q: [10, 6], sy: .8 }); };

  // đồ nghề rời: look.gan(them) với them(tên, bộ phận, x, y, z, vẽ). Mỗi hình khung đặt dáng xong thì look.nghi trả đồ về chỗ cũ, việc nào cần thì tự lấy ra (cách của city_n_beach2.js).
  const goc = C.villager, them0 = C.addNpc;
  C.villager = look => {
    const v = goc(look); if (!look.gan || !look.nghi) return v; v.D = {};
    look.gan((ten, cha, x, y, z, ve) => { const p = nhe(new C.Paint(), look.k); ve(p); const g = p.mesh(); g.position.set(x, y, z); (cha ? v.J[cha] : v.g).add(g); v.D[ten] = g; }); look.nghi(v, 'idle', 0); return v;
  };
  C.addNpc = def => { const n = them0(def), v = n.v; if (!v.D || !def.look.gan) return n; const pose = v.pose, nghi = def.look.nghi; v.pose = (a, t) => { pose(a, t); nghi(v, a, t); }; return n; };

  // ===================== Thuyền Trưởng Cá Mập Răng Sún
  const MAP = '#7fa8cf', MAP2 = '#f3f8ff';
  C.npc({ id: 'ndao', name: 'Thuyền Trưởng Cá Mập Răng Sún', block: 'dao', at: [35, 1], face: -.75, areas: ['tv', 'so'], face2: '🦈',
    hello: ['A ha! Chào mừng con lên Đảo Kho Báu!', 'Bác ăn nhiều kẹo quá nên sún mất ba cái răng rồi!', 'Bàn chải này là thanh kiếm của bác, đánh răng sạch bong!', 'Tàu bác mắc cạn vì mũi tàu mải ngắm vịt cao su đấy!'],
    helloEn: [C.EN('Ahoy! Welcome to my island!'), C.EN('Look! My teeth are gone!'), C.EN('Brush, brush, brush your teeth!')],
    look: { kind: 'duck', color: MAP, k: 0.72, top: '#fff6e6', bottom: '#33508f', sleeve: '#d8483c', shoes: '#5a3a2a', s: 1.24,
      extraHead(p) {
        nhe(p, 0.72, 1);
        // mõm trắng, mũi nhọn chìa ra, miệng cười thiếu răng
        p.ball(0, .37, .36, .47, MAP2, { q: [12, 7], sy: .74, sz: 1.06 }); p.ball(0, .54, .5, .38, MAP, { q: [11, 7], sy: .5, sz: 1.32 }); for (const s of [-1, 1]) p.ball(s * .11, .6, .95, .035, INK, { q: [4, 2] });
        p.ball(0, .29, .745, .27, '#8a2f45', { q: [11, 6], sy: .56, sz: .42 }); p.ball(0, .21, .8, .15, '#ff8fa3', { q: [7, 4], sy: .45, sz: .45 }); for (const [x, w] of [[-.17, .06], [.19, .05]]) p.cone(x, .41, .82, w, .14, WHITE, { seg: 4, rx: PI }); p.cone(.05, .16, .85, .045, .1, WHITE, { seg: 4 });
        mat(p, .27, .7, .5, .1); for (const s of [-1, 1]) { p.box(s * .28, .85, .53, .22, .06, .07, '#4f7ba6', { rz: -s * .22 }); p.ball(s * .47, .43, .42, .1, '#ff9fb2', { q: [6, 3], sz: .5 }); for (let i = 0; i < 2; i++) p.box(s * (.585 - i * .0), .34, .06 - i * .13, .05, .22, .035, '#5c8ab5', { rx: .25 }); }
        // mũ thuyền trưởng: huy hiệu răng sữa, lông chim
        p.at(0, .88, -.04, 0, q => { vanhMu(q, 0, .86, '#3a3560', GOLD); q.ball(0, .28, .62, .15, WHITE, { q: [8, 5], sy: .85, sz: .45 }); for (const s of [-1, 1]) q.cone(s * .07, .22, .63, .06, .17, WHITE, { seg: 5, rx: PI }); ong(q, [[-.5, .3, -.1], [-.78, .78, -.25], [-.72, 1.1, -.5], [-.42, 1.2, -.78]], .09, .13, ['#ff7aa2', '#ff9fc0', '#ffc2d8'], 5); });
      },
      extraBody(p) {
        nhe(p, 0.72);
        for (const y of [.88, 1.08, 1.28]) p.cyl(0, y, 0, .565 - (y - .55) * .15, .09, '#4a86d0', { seg: 13, open: true });                              // áo lính thuỷ kẻ ngang
        // áo khoác đỏ mở ngực, viền vàng, cúc vàng
        for (const s of [-1, 1]) { p.box(s * .37, .4, .14, .3, 1.06, .62, '#d8483c', { ry: -s * .28, rz: s * .1 }); p.box(s * .25, .4, .46, .07, 1.0, .07, GOLD, { rx: -.12, rz: s * .06 }); p.ball(s * .47, 1.45, 0, .2, GOLD, { q: [8, 4], sy: .55 }); for (const y of [.72, 1.0]) p.ball(s * .37, y, .5 - (y - .7) * .2, .05, GOLD, { q: [5, 3] }); }
        p.box(0, .36, -.36, .86, 1.08, .24, '#d8483c'); p.cyl(0, .68, 0, .575, .13, DUA, { seg: 13, open: true }); p.box(0, .66, .57, .24, .18, .06, GOLD);
        // vây lưng, đuôi cá
        p.at(0, 1.02, -.44, 0, q => { q.cone(0, 0, -.05, .36, .72, MAP, { seg: 4, rx: -.55, sx: 1 }); }); ong(p, [[0, .66, -.42], [0, .56, -.85], [0, .7, -1.2]], .24, .12, MAP, 7); for (const s of [-1, 1]) p.ball(0, .74 + s * .28, -1.3, .32, MAP, { q: [7, 4], sx: .3, sz: .55, rx: s * .5 });
      },
      gan(them) { them('chai', 'armR', 0, -.7, .02, q => { q.cyl(0, 0, -.5, .055, 1.55, '#4cc3e8', { seg: 7, rx: PI / 2 }); q.box(0, -.06, 1.0, .15, .12, .62, '#4cc3e8'); for (let i = 0; i < 4; i++) q.box(0, .05, .8 + i * .14, .14, .19, .1, i % 2 ? WHITE : '#d9f4ff'); q.ball(0, .28, 1.1, .12, WHITE, { q: [6, 4] }); q.ball(.03, .31, .93, .08, WHITE, { q: [5, 3] }); q.cyl(0, 0, -.36, .1, .1, GOLD, { seg: 7, rx: PI / 2 }); }); },
      nghi(v, a, t) { if (a === 'idle') { tay(v.J.armR, -.32, -.38 + sin(t * 1.6) * .06, .8); tay(v.J.armL, .8, -.62, .1); } }        // giơ bàn chải như thanh kiếm, tay kia chống hông
    } });

  // ===================== Bạn Vẹt Nhại Tiếng
  const VET = '#12a9c4', VET2 = '#ffd23f', LONG = ['#ff5d7a', '#ff9440', '#ffd23f', '#7ed957'];
  const ngam = (v, t) => { const J = v.J, k = sin(t * .7); v.D.ong.visible = true; tay(J.armR, .3, .5, .75); tay(J.armL, -.3, .42, .8); J.head.rotation.y = k * .55; J.body.rotation.y = k * .3; J.head.rotation.x = -.04; v.g.position.y = nhip(t, 1.4) * .08; };
  const nhaiTuong = (v, t) => { const J = v.J, b = Math.floor(t * .9) % 4, k = muot((t * .9 % 1) * 4) * (1 - muot((t * .9 % 1) * 4 - 3)), s = b % 2 ? 1 : -1; tay(J.armL, .8, em(-.2, b < 2 ? .7 : s * .8, k), .15); tay(J.armR, -.8, em(-.2, b < 2 ? .7 : -s * .8, k), .15); J.head.rotation.z = s * .32 * k; J.head.rotation.x = -.14; J.body.rotation.z = -s * .1 * k; v.g.position.y = k * .1; };   // làm mặt, làm dáng y như tượng gỗ
  const trong = (v, t) => { const J = v.J, a = abs(sin(t * 6)), b = abs(cos(t * 6)); v.D.dui.visible = v.D.dui2.visible = true; tay(J.armR, .1, -.55 + a * .75, .8); tay(J.armL, -.1, -.55 + b * .75, .8); J.head.rotation.x = .14 + sin(t * 12) * .07; J.head.rotation.z = sin(t * 3) * .16; J.body.rotation.y = sin(t * 6) * .07; };
  const goiRua = (v, t) => { const J = v.J, h = abs(sin(t * 4.2)), f = sin(t * 13); tay(J.armL, .85, .35 + f * .5, .1); tay(J.armR, -.85, .35 + f * .5, .1); v.g.position.y = h * .7; J.legL.rotation.x = h * .5; J.legR.rotation.x = h * .3; J.head.rotation.x = -.05 + sin(t * 8.4) * .06; };
  C.npc({ id: 'ndao1', name: 'Bạn Vẹt Nhại Tiếng', block: 'dao', at: [-49.6, 42.6], face: .35, areas: ['en', 'phonics'], face2: '🦜',
    viec: [{ at: [-49.6, 42.6], face: .35, anim: ngam, s: 14, bong: '🔭' }, { at: [-47.2, 35.1], face: 3.05, anim: trong, s: 12, bong: '🥁' }, { at: [-29.6, 37.2], face: 2.8, anim: nhaiTuong, s: 14, bong: '🗿' }, { at: [-40.8, 58.6], face: 0, anim: goiRua, s: 11, bong: '🐢' }],
    hello: ['Xin chào! Xin chào! Tớ nói gì cũng hai lần, hai lần!', 'Tớ canh chòi, thấy tàu lạ là kêu quác quác liền!', 'Ba bác tượng gỗ cười hoài mà chẳng chịu nói gì cả!', 'Ông Cự Đà hắt xì, tớ nhại theo suốt một tuần!', 'Đêm qua tớ thấy kho báu lấp lánh, hoá ra là đom đóm!'],
    helloEn: [C.EN('Hello! Hello! Say it again!'), C.EN('I can see a ship!'), C.EN('Boom, boom! Hear my drum!'), C.EN('Can you talk like me?')],
    look: { kind: 'duck', color: VET, k: 0.85, top: VET2, bottom: '#ff7a3d', sleeve: '#1b8fd6', shoes: '#ffb52e', s: 1,
      extraHead(p) {
        nhe(p, 0.85, 1);
        for (const s of [-1, 1]) { p.ball(s * .25, .58, .3, .33, '#fffdf4', { q: [10, 6], sz: 1.0 }); p.ball(s * .27, .64, .57, .1, INK, { q: [8, 5] }); p.ball(s * .27 + .03, .68, .65, .036, WHITE, { q: [5, 3] }); p.ball(s * .45, .42, .42, .1, '#ff7aa2', { q: [6, 3], sz: .5 }); for (let i = 0; i < 2; i++) p.box(s * (.42 + i * .03), .5 + i * .08, .5 - i * .03, .13, .03, .03, '#ff7a3d', { rz: s * .2 }); }
        // mỏ quặp to
        p.ball(0, .52, .62, .25, '#3d3658', { q: [10, 7], sy: 1.0, sz: 1.1 }); p.ball(0, .57, .67, .235, '#ffb52e', { q: [10, 6], sy: .85, sz: 1.2 }); p.cone(0, .52, .86, .13, .34, '#ff9440', { seg: 7, rx: PI - .25 }); p.ball(0, .3, .62, .13, '#3d3658', { q: [7, 4], sy: .6 });
        // mào bảy sắc
        for (let i = 0; i < 4; i++) ong(p, [[0, 1.02 - i * .07, .2 - i * .19], [0, 1.4 - i * .1, .12 - i * .28], [0, 1.62 - i * .16, .3 - i * .34]], .12, .035, LONG[i], 5);
        p.cyl(0, .82, -.02, .6, .13, RED, { seg: 13, open: true, rx: .1, r2: .55 }); for (let i = 0; i < 5; i++) { const a = -1 + i * .5; p.ball(sin(a) * .585, .88 - cos(a) * .06, cos(a) * .585 - .02, .04, WHITE, { q: [4, 2] }); }
      },
      extraBody(p) {
        nhe(p, 0.85);
        // cánh xếp lớp và đuôi dài
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.ball(s * (.36 + i * .06), 1.1 - i * .2, -.3 - i * .1, .24, [RED, VET2, '#2f7fd6'][i], { q: [7, 4], sy: 1.5, sz: .5, rz: s * .25, rx: .35 });
        for (let i = 0; i < 3; i++) que(p, [(i - 1) * .1, .68, -.44], [(i - 1) * .3, .16 + abs(i - 1) * .1, -1.35], .12, .07, [RED, '#2f7fd6', '#7ed957'][i], 5);
        p.cyl(0, 1.36, 0, .45, .13, WHITE, { seg: 12, r2: .39, open: true }); p.cyl(0, 1.41, 0, .43, .04, '#2f7fd6', { seg: 12, r2: .41, open: true }); p.box(.092, 1.15, .455, .26, .26, .05, WHITE, { rz: PI / 4 }); p.ball(0, 1.38, .45, .09, '#2f7fd6');
      },
      gan(them) {
        them('ong', 'head', -.12, .64, .72, q => { q.cyl(0, 0, 0, .1, .45, DUA, { seg: 8, rx: PI / 2 }); q.cyl(0, 0, .4, .14, .5, GOLD, { seg: 9, rx: PI / 2 }); q.cyl(0, 0, .86, .17, .1, RED, { seg: 9, rx: PI / 2 }); q.cyl(0, 0, .955, .13, .02, '#8fd9ff', { seg: 8, rx: PI / 2, flat: 1 }); });
        for (const [n, a] of [['dui', 'armR'], ['dui2', 'armL']]) them(n, a, 0, -.72, 0, q => { que(q, [0, .1, .02], [0, -.62, .1], .035, .035, '#e6b877', 5); q.ball(0, -.66, .1, .1, RED, { q: [6, 4] }); });
      },
      nghi(v) { v.D.ong.visible = v.D.dui.visible = v.D.dui2.visible = false; }
    } });

  // ===================== Cô Vượn Cáo Nước Dừa
  const XAM = '#a9a6bd', XAM2 = '#f8f5ff', DEN = '#3a3450';
  const lacDua = (v, t) => { const J = v.J, w = (t * .2) % 1, l = w < .7 ? 1 : 0, k = sin(t * 17) * .16 * l, s = sin(t * 2.1) * .35 * l; v.D.ly.visible = true; tay(J.armR, .34 + s * .5, .42 + k, .72); if (l) tay(J.armL, -.34 + s * .5, .42 + k, .72); else tay(J.armL, .7, -.5, .2); if (!l) tay(J.armR, -.1, .12, .95); J.body.rotation.z = -s * .22; J.head.rotation.z = s * .35; J.head.rotation.x = l ? 0 : .1; v.g.position.y = l * abs(sin(t * 8.5)) * .06; };   // lắc lắc lắc rồi chìa ra mời
  const tung = (v, t) => { const J = v.J; v.D.ly.visible = false; for (let i = 0; i < 3; i++) { const u = (t * .62 + i / 3) % 1, a = u < .5 ? u * 2 : (u - .5) * 2, x = u < .5 ? em(-.72, .72, a) : em(.72, -.72, a), g = v.D['q' + i]; g.visible = true; g.position.set(x, 1.45 + sin(a * PI) * (u < .5 ? 1.95 : 1.65), .85); g.rotation.set(t * 5 + i, 0, t * 3); } tay(J.armL, .22, .02 + sin(t * 7.8) * .22, .85); tay(J.armR, -.22, .02 - sin(t * 7.8) * .22, .85); J.head.rotation.x = -.3 + sin(t * 7.8) * .05; J.head.rotation.y = sin(t * 3.9) * .2; };
  const thuMu = (v, t) => { const J = v.J, w = (t * .16) % 1, b = Math.floor(t * .16) % 2, u = muot(w * 7), r = muot(w * 7 - 6), g = v.D[b ? 'mu2' : 'mu1'], h = u * (1 - r); g.visible = w < .97; g.position.y = .94 + (1 - h) * .75; const l = 1 - kep(h, 0, 1), dieu = h > .98 ? 1 : 0; tay(J.armL, em(.75, .28, l), em(-.35, .9, l), .35); tay(J.armR, em(-.75, -.28, l), em(-.35, .9, l), .35); if (dieu) tay(J.armR, -.5, .72, .4); J.head.rotation.z = dieu * sin(t * 2.6) * .2; J.head.rotation.y = dieu * sin(t * 1.3) * .5; J.body.rotation.y = dieu * sin(t * 1.3) * .35; v.D.hoa.visible = v.D.ly.visible = false; };   // thử mũ, nghiêng ngó làm điệu, lại đổi mũ khác
  const hungDua = (v, t) => { const J = v.J, w = (t * .3) % 1, roi = kep((w - .3) / .28, 0, 1), bat = w > .58 ? 1 : 0, g = v.D.q0; v.D.ly.visible = false; g.visible = w > .3; const y = em(5.4, 1.62, roi * roi); g.position.set(0, bat ? 1.62 + abs(sin((w - .58) * 18)) * .22 * (1 - w) * 2 : y, .82); g.rotation.set(t * 3 * (1 - bat), 0, 0); const len = w < .58 ? 1 : 0; tay(J.armL, -.1 - len * .1, em(.16, .75, len), .8); tay(J.armR, .1 + len * .1, em(.16, .75, len), .8); J.head.rotation.x = len ? -.42 : .12; J.head.rotation.y = w < .3 ? sin(t * 5) * .25 : 0; v.g.position.y = bat * Math.max(0, sin((w - .58) / .42 * PI * 3)) * .22; };
  const quaDua = q => { q.ball(0, 0, 0, .25, '#8a5a34', { q: [8, 5] }); q.box(0, 0, .22, .16, .06, .05, DEN);  };
  C.npc({ id: 'ndao2', name: 'Cô Vượn Cáo Nước Dừa', block: 'dao', at: [-31.5, -46], face: 0, areas: ['kn', 'toan'], face2: '🥥',
    viec: [{ at: [-31.5, -46], face: .1, anim: lacDua, s: 14, bong: '🥥' }, { at: [-28.2, -46.4], face: -.2, anim: tung, s: 13, bong: '🤹' }, { at: [-51.6, -31.2], face: .5, anim: thuMu, s: 16, bong: '🎩' }, { at: [-50.8, -27.6], face: .6, anim: hungDua, s: 13, bong: '🌴' }],
    hello: ['Mời con vào quán! Nước dừa mát lạnh, ngọt lịm đây!', 'Quán của cô là cái thùng gỗ to nhất trên đảo đó!', 'Cô thử hết mũ trong tiệm rồi, cái nào cũng xinh quá!', 'Bạn Ốc hỏi mua vỏ dừa về làm nhà, cô tặng luôn!', 'Đuôi cô có mười hai khoang, đếm mỏi cả mắt luôn!'],
    helloEn: [C.EN('Hello! Coconut juice for you!'), C.EN('Shake, shake, shake!'), C.EN('One, two, three coconuts!'), C.EN('Do you like my hat?')],
    look: { kind: 'duck', color: XAM, k: 0.66, top: '#ff7fa0', bottom: '#ff7fa0', sleeve: XAM, shoes: '#5fc9b0', s: 1.06,
      extraHead(p) {
        nhe(p, 0.66, 1);
        p.ball(0, .55, .31, .45, XAM2, { q: [20, 10], sy: .92, sz: .92 }); for (const s of [-1, 1]) { p.ball(s * .24, .6, .5, .2, DEN, { q: [10, 6], sy: 1.05, sz: .75, rz: s * .4 }); p.ball(s * .22, .61, .6, .125, '#ffb52e', { q: [9, 6], sz: .7 }); p.ball(s * .21, .61, .675, .07, INK, { q: [7, 4], sz: .7 }); p.ball(s * .21 + .03, .645, .72, .028, WHITE, { q: [4, 2] }); p.ball(s * .4, .4, .5, .09, '#ff9fb2', { q: [6, 3], sz: .5 }); p.ball(s * .5, 1.02, -.04, .24, XAM, { q: [8, 5], sz: .5 }); p.ball(s * .5, 1.02, .06, .16, XAM2, { q: [7, 4], sz: .4 }); for (const k of [-.7, .7]) p.cone(s * (.55 + k * .08), 1.16, -.02, .08, .24, XAM2, { seg: 3, rz: -s * (.5 + k * .4) }); }
        p.ball(0, .44, .6, .26, XAM2, { q: [15, 8], sy: .72, sz: 1.22 }); p.ball(0, .53, .87, .09, DEN, { q: [7, 5], sy: .8 }); p.box(0, .32, .82, .18, .04, .06, '#a8434f');
      },
      extraBody(p) {
        nhe(p, 0.66);
        p.cyl(0, .4, 0, .74, .52, '#ff7fa0', { seg: 14, r2: .46, open: true, top: '#ff9db7' }); for (let i = 0; i < 3; i++) { const a = 1.2 + i * 1.94; p.ball(sin(a) * .64, .6, cos(a) * .64, .1, i % 2 ? VET2 : WHITE, { q: [5, 3], sz: 1 }); }
        p.box(0, .44, .72, .52, .5, .06, WHITE, { rx: -.49 }); p.box(0, .92, .47, .42, .38, .05, WHITE, { rx: -.15 }); p.ball(0, 1.12, .47, .09, '#6fc25a', { q: [6, 4], sz: .5 }); p.cyl(0, .92, 0, .525, .08, WHITE, { seg: 13, open: true });
        for (let i = 0; i < 5; i++) { const a = -1.2 + i * .6; p.ball(sin(a) * .4, 1.42 - cos(a) * .06, cos(a) * .4, .085, ['#ffd23f', '#ffffff', '#ff9440'][i % 3], { q: [4, 2] }); }                        // vòng hoa cổ
        // đuôi khoang đen trắng cong như dấu hỏi
        ong(p, [[0, .6, -.45], [.12, .52, -.85], [.3, .72, -1.18], [.46, 1.1, -1.3], [.56, 1.5, -1.26], [.6, 1.9, -1.12], [.56, 2.26, -.9], [.42, 2.52, -.66], [.2, 2.6, -.5]], .13, .2, [XAM2, DEN], 5); p.ball(.16, 2.6, -.46, .2, DEN, { q: [7, 4] });
      },
      gan(them) {
        them('ly', 'armR', 0, -.86, .08, q => { q.ball(0, 0, 0, .24, '#6fc25a', { q: [9, 6], top: '#a4dc6a' }); q.cyl(0, 0, .16, .17, .06, WHITE, { seg: 7, rx: PI / 2 }); que(q, [.06, 0, .2], [.12, .04, .52], .028, .028, RED, 4); q.cone(-.08, -.02, .26, .13, .1, '#ff9440', { seg: 6, rx: PI / 2 }); });
        for (let i = 0; i < 3; i++) them('q' + i, null, 0, 1.6, .8, quaDua);
        them('hoa', 'head', -.5, .9, .3, q => { for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * .13, sin(i * 1.257) * .13, 0, .11, '#ff5d7a', { q: [4, 2], sz: .5 }); q.ball(0, 0, .06, .08, VET2, { q: [4, 2] }); });
        them('mu1', 'head', 0, .94, 0, q => { q.cyl(0, 0, 0, .56, .3, RED, { seg: 7, r2: .3, open: true }); q.cyl(0, .3, 0, .3, .62, VET2, { seg: 7, r2: .04, open: true }); });
        them('mu2', 'head', 0, .94, 0, q => { q.cyl(0, 0, 0, .8, .07, '#f0cf7a', { seg: 9 }); q.cyl(0, .06, 0, .44, .72, '#7ccbc3', { seg: 8, r2: .52 }); q.cyl(0, .08, 0, .47, .14, RED, { seg: 8, open: true }); q.ball(.3, .3, .38, .15, '#ff9440', { q: [5, 3] }); });
      },
      nghi(v) { const D = v.D; D.hoa.visible = D.ly.visible = true; D.q0.visible = D.q1.visible = D.q2.visible = D.mu1.visible = D.mu2.visible = false; }
    } });

  // ===================== Bạn Ốc Mượn Hồn Đổi Nhà: mỗi chỗ làm việc lại chui vào một cái nhà khác (vỏ ốc, xô cát, nửa quả dừa)
  const OC = '#ff9a78', OC2 = '#ffd9c4';
  const nha = (v, k) => { v.nha = k; };
  const danhBong = (v, t) => { nha(v, 'vo'); const J = v.J, w = (t * .17) % 1, l = w < .72; if (l) { tay(J.armR, .05 + cos(t * 7) * .3, .1 + sin(t * 7) * .3, .85); tay(J.armL, .1, -.25, .85); v.D.khan.visible = true; J.head.rotation.x = .04; J.head.rotation.z = sin(t * 3.5) * .08; } else { const u = sin((w - .72) / .28 * PI); v.D.khan.visible = true; tay(J.armR, -.6, -.2, .3); tay(J.armL, .55, .3 * u, .5); J.head.rotation.x = -.12 * u; J.head.rotation.z = .3 * u; J.head.position.z = .22 * u; } J.body.rotation.y = l ? sin(t * 3.5) * .08 : 0; };   // lau một hồi rồi nghiêng đầu soi bóng mình
  const khuay = (v, t) => { nha(v, 'dua'); const J = v.J, w = (t * .15) % 1, nem = w > .75 ? sin((w - .75) / .25 * PI) : 0; v.D.muoi.visible = true; tay(J.armR, .15 + cos(t * 3.4) * .3 * (1 - nem), em(-.08, .4, nem), .8 + sin(t * 3.4) * .2 * (1 - nem)); tay(J.armL, .7, em(-.4, .35 + sin(t * 9) * .15, nem), .3); J.head.rotation.x = em(.18, -.16, nem); J.head.rotation.z = sin(t * 1.7) * .08; J.body.rotation.z = cos(t * 3.4) * .03; };
  const ruVong = (v, t) => { nha(v, 'vo'); const J = v.J, k = sin(t * 1.25); tay(J.armL, .05, .02, .9); tay(J.armR, -.05, .02, .9); J.armL.rotation.x += k * .22; J.armR.rotation.x += k * .22; J.body.rotation.x = .06 - k * .05; J.head.rotation.x = .04; J.head.rotation.z = sin(t * 1.25 + .6) * .16; v.g.position.z = 0; };
  const nanCat = (v, t) => { nha(v, 'xo'); const J = v.J, w = (t * .25) % 1, vo = w < .6 ? abs(sin(t * 8)) : 0, u = w >= .6 ? sin((w - .6) / .4 * PI) : 0; tay(J.armL, -.12 + u * .8, -.75 + vo * .5 + u * 1.5, .7); tay(J.armR, .12 - u * .8, -.75 + (w < .6 ? 1 - vo : 0) * .5 + u * 1.5, .7); J.head.rotation.x = em(.24, -.2, u); J.body.rotation.x = .08 * (1 - u); v.g.position.y = u * .3; };
  C.npc({ id: 'ndao3', name: 'Bạn Ốc Mượn Hồn Đổi Nhà', block: 'dao', at: [4, 50], face: -PI / 2, areas: ['toan', 'kh'], face2: '🐚',
    viec: [{ at: [4, 50], face: -1.75, anim: danhBong, s: 15, bong: '✨' }, { at: [12.6, 39.9], face: PI, anim: khuay, s: 14, bong: '🍲' }, { at: [5.4, 38], face: PI, anim: ruVong, s: 14, bong: '💤' }, { at: [31.2, 54.6], face: 1.35, anim: nanCat, s: 13, bong: '🏖️' }],
    hello: ['Suỵt, tớ vừa dọn nhà mới! Cái này rộng rãi ghê!', 'Hôm qua tớ ở vỏ ốc, hôm nay ở xô cát, vui lắm!', 'Rương vàng to thế kia mà chưa ai cho tớ thuê!', 'Khỉ ngủ trên võng, tớ ru từ sáng tới giờ đó!', 'Nước dừa của Cô Vượn Cáo, tớ uống xong giữ lại vỏ!'],
    helloEn: [C.EN('Hi! This is my house!'), C.EN('New house! Do you like it?'), C.EN('Shh! The monkey is sleeping.'), C.EN('Look! Shiny, shiny gold!')],
    look: { kind: 'frog', color: OC, k: 0.7, top: '#7fd3e6', bottom: '#4c86c9', sleeve: OC, shoes: '#e0694a', s: .96,
      extraHead(p) {
        nhe(p, 0.7, 1);
        p.ball(0, .36, .3, .36, OC2, { q: [10, 6], sy: .7 });
        // mắt to trên cuống, râu dài
        for (const s of [-1, 1]) { que(p, [s * .3, .9, .06], [s * .34, 1.3, .1], .1, .085, OC, 6); p.ball(s * .34, 1.42, .1, .23, WHITE, { q: [10, 7] }); p.ball(s * .33, 1.43, .24, .13, INK, { q: [8, 5] }); p.ball(s * .33 + .04, 1.49, .34, .045, WHITE, { q: [5, 3] }); p.ball(s * .3, 1.14, .15, .12, OC, { q: [6, 4] }); p.ball(s * .43, .5, .44, .11, '#ff6f7f', { q: [6, 3], sz: .5 }); ong(p, [[s * .14, .96, .35], [s * .5, 1.12, .75], [s * 1.0, .95, .95]], .034, .022, '#d9583c', 3); }
      },
      extraBody(p) {
        nhe(p, 0.7);
        for (const [y, r] of [[.95, .5], [1.2, .46]]) p.cyl(0, y, 0, r, .1, WHITE, { seg: 12, open: true, r2: r - .015 }); for (const s of [-1, 1]) { p.box(s * .24, .82, .42, .1, .62, .06, '#4c86c9', { rx: -.14 }); p.box(s * .24, 1.26, .42, .09, .09, .08, GOLD); for (const z of [-.05, -.32]) ong(p, [[s * .42, .7, z], [s * .82, .72, z - .05], [s * .98, .1, z]], .08, .04, OC, 3); }
        que(p, [-.3, 1.42, .3], [.3, .84, .5], .03, .03, DUA, 3); p.box(.32, .66, .46, .24, .2, .1, WOOD); p.ball(.32, .78, .53, .035, GOLD, { q: [4, 2] });      // túi đựng chìa khoá nhà
      },
      gan(them) {
        them('cang', 'armL', 0, -.78, .02, q => { q.ball(0, -.06, 0, .27, OC, { q: [8, 5], sy: 1.15, sz: .8 }); q.cone(.1, -.3, 0, .15, .42, OC, { seg: 5, rx: PI, rz: -.3 }); q.cone(-.12, -.26, 0, .1, .34, OC2, { seg: 5, rx: PI, rz: .4 }); });
        them('khan', 'armR', 0, -.86, .1, q => { q.box(0, -.08, 0, .42, .1, .3, '#ffe27a', { ry: .3 }); q.box(.06, -.16, .05, .3, .1, .24, '#fff3b0', { ry: -.4 }); });
        them('muoi', 'armR', 0, -.74, 0, q => { que(q, [0, .12, .15], [0, -.75, -.32], .035, .035, WOOD, 5); q.ball(0, -.82, -.35, .15, '#c98d53', { q: [7, 4], sy: .6 }); });
        // ba kiểu nhà
        them('vo', 'body', 0, 1.16, -.62, q => { q.ball(0, 0, -.05, .62, '#c79bf0', { q: [11, 6], sz: .9 }); q.at(0, 0, 0, 0, k => { ong(k, [[.1, .3, -.25], [.2, .66, -.5], [.24, .96, -.66], [.26, 1.2, -.76], [.27, 1.42, -.84]], .46, .05, ['#ffe3f1', '#b27fe6', '#ffe3f1', '#b27fe6'], 5); }); q.cyl(0, -.05, -.05, .635, .1, '#ffe3f1', { seg: 10, open: true, sz: .9 }); q.box(.0, -.32, -.64, .3, .44, .06, '#8a5a34'); q.ball(.09, -.1, -.68, .035, GOLD, { q: [4, 2] }); q.box(0, .17, -.64, .42, .07, .14, RED); });
        them('xo', 'body', 0, .66, -.68, q => { q.cyl(0, 0, 0, .62, 1.15, '#4cc3e8', { seg: 9, r2: .52, open: true }); q.cyl(0, 0, 0, .67, .13, '#2f9fd0', { seg: 10, open: true }); for (let i = 0; i < 3; i++) { const a = PI + (i - 1) * .75; q.ball(sin(a) * .57, .5 + (i % 2) * .14, cos(a) * .57, .13, i % 2 ? WHITE : VET2, { q: [5, 3] }); } q.ball(0, 1.17, 0, .5, '#f3dc9c', { q: [9, 4], sy: .45 }); que(q, [.05, 1.3, 0], [.05, 1.85, 0], .025, .025, WHITE, 3); q.box(.2, 1.65, 0, .3, .2, .02, RED); });
        them('dua', 'body', 0, 1.08, -.6, q => { q.ball(0, 0, 0, .66, '#8a5a34', { q: [10, 6], top: '#a8744a' }); for (let i = 0; i < 4; i++) q.cone(cos(i * 1.57) * .1, .6, sin(i * 1.57) * .1, .12, .6, '#4fb457', { seg: 3, rz: -cos(i * 1.57) * .9, rx: sin(i * 1.57) * .9 }); for (const s of [-1, 1]) q.ball(s * .24, .06, -.6, .1, DEN, { q: [6, 3], sz: .5 }); q.ball(0, -.2, -.63, .12, DEN, { q: [6, 3], sz: .5 }); });
      },
      nghi(v) { const D = v.D, k = v.nha || 'vo'; D.vo.visible = k === 'vo'; D.xo.visible = k === 'xo'; D.dua.visible = k === 'dua'; D.khan.visible = D.muoi.visible = false; v.J.head.position.z = 0; }
    } });

  // ===================== Ông Cự Đà Vẽ Bản Đồ
  const KY = '#5fbf9f', KY2 = '#e4f3c4', GAI = '#ff8a3d';
  const veBang = (v, t) => { const J = v.J, w = (t * .13) % 1, lui = w > .78 ? sin((w - .78) / .22 * PI) : 0; v.D.but.visible = true; tay(J.armR, em(.05 + sin(t * 2.3) * .4, -.5, lui), em(.42 + sin(t * 3.7) * .28, .1, lui), .8); tay(J.armL, .2, -.45, .75); J.head.rotation.x = -.14 + lui * .04; J.head.rotation.z = lui * .28 + sin(t * 2.3) * .04; J.head.rotation.y = -sin(t * 2.3) * .14; };
  const doTuong = (v, t) => { const J = v.J, w = (t * .16) % 1, do1 = muot(w * 8) * (1 - muot(w * 8 - 4)), k = sin(t * 11) * .07 * (1 - do1); v.D.but.visible = v.D.giay.visible = true; tay(J.armR, em(.36 + k, -.05, do1), em(-.24 + k * .6, .3, do1), .8); tay(J.armL, -.2, -.3, .8); J.head.rotation.x = em(.24, -.16, do1); J.head.rotation.z = do1 * .22; J.head.rotation.y = -.06; };    // giơ bút đo, nheo mắt rồi cúi xuống chép
  const laiTau = (v, t) => { const J = v.J, a = sin(t * .9) * 1.5; tay(J.armL, .1 - sin(a) * .5 + .1, .1 + cos(a + .8) * .4 - .15, .8); tay(J.armR, -.1 - sin(a) * .5 - .1, .1 - cos(a - 2.4 + PI / 2) * .4 - .1, .8); J.body.rotation.z = a * .11; J.head.rotation.z = -a * .1; J.head.rotation.y = a * .22; J.head.rotation.x = -.12; v.g.position.y = abs(sin(t * 1.8)) * .06; };     // tập lái tàu theo bánh lái lớn
  const tuoi = (v, t) => { const J = v.J, k = nhip(t, 1.1); v.D.binh.visible = true; tay(J.armR, .02 + sin(t * .8) * .25, -.12, .85); tay(J.armL, -.28 + sin(t * .8) * .25, -.3, .8); v.D.binh.rotation.x = 1.45 + k * .35; for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1, g = v.D['g' + i]; g.visible = k > .25; g.position.set(-.45 + sin(t * .8) * .25 + (i % 2 - .5) * .14, 1.22 - u * u * 1.0, 1.55 + u * .35); } J.head.rotation.x = .16; J.head.rotation.z = sin(t * 1.6) * .1; };
  C.npc({ id: 'ndao4', name: 'Ông Cự Đà Vẽ Bản Đồ', block: 'dao', at: [-48.4, -11.2], face: 2.7, areas: ['ve', 'tv'], face2: '🗺️',
    viec: [{ at: [-48.4, -11.2], face: 2.75, anim: veBang, s: 16, bong: '🖌️' }, { at: [-31.2, -11.4], face: 2.35, anim: doTuong, s: 14, bong: '📏' }, { at: [-13.4, -10.4], face: -2.85, anim: laiTau, s: 13, bong: '🧭' }, { at: [-14, -23], face: -2.75, anim: tuoi, s: 12, bong: '💧' }],
    hello: ['Chào con! Bản đồ to kia là ông vẽ ba mươi ngày đó.', 'Ông vẽ dấu X rồi mà lại quên mất nó ở đâu!', 'Khẩu pháo này chỉ bắn ra hoa thôi, ông tưới mỗi sáng.', 'Bạn Vẹt cứ nhại ông hắt xì, hắt xì, ồn cả đảo!', 'Lạc đường thì con tìm hướng mặt trời mọc, là hướng đông.'],
    helloEn: [C.EN('Hello! I draw treasure maps.'), C.EN('Where is my X?'), C.EN('This cannon has pretty flowers!'), C.EN('Achoo! Excuse me, dear!')],
    look: { kind: 'duck', color: KY, k: 0.66, top: '#e9d8a6', bottom: '#7a5a3c', sleeve: '#f6ecd0', shoes: '#4a3428', s: 1.1,
      extraHead(p) {
        nhe(p, 0.66, 1);
        // mõm dài, vảy tròn hai má, yếm cổ
        p.ball(0, .42, .42, .36, KY, { q: [12, 7], sy: .72, sz: 1.35 }); p.ball(0, .33, .44, .33, KY2, { q: [11, 6], sy: .6, sz: 1.32 }); p.box(0, .355, .8, .36, .035, .16, '#3c7f68'); for (const s of [-1, 1]) { p.ball(s * .1, .54, .86, .03, INK, { q: [4, 2] }); p.ball(s * .52, .42, .18, .16, '#9fe0c4', { q: [8, 5], sx: .5 }); }
        p.ball(0, .12, .4, .2, GAI, { q: [8, 5], sy: 1.3, sz: 1.2, top: '#ffc27a' });
        // kính lão, lông mày và ria bạc
        for (const s of [-1, 1]) { p.ball(s * .27, .72, .46, .16, WHITE, { q: [9, 6], sz: .7 }); p.ball(s * .26, .71, .57, .085, INK, { q: [7, 5] }); p.ball(s * .26 + .03, .745, .63, .03, WHITE, { q: [4, 2] }); vong(p, s * .26, .68, .66, .18, .028, GOLD, 8); p.ball(s * .28, .95, .5, .15, WHITE, { q: [6, 4], sy: .42, sz: .5, rz: -s * .25 }); ong(p, [[s * .06, .44, .92], [s * .34, .36, .86], [s * .56, .16, .74]], .085, .03, WHITE, 4); } p.box(0, .68, .67, .14, .03, .03, GOLD);
        // mũ nồi hoạ sĩ và gai cam dọc gáy
        p.at(.06, 1.02, .02, 0, q => { q.ball(0, 0, 0, .58, '#8c5fc9', { q: [12, 6], sy: .36, rz: -.16 }); q.ball(.05, .2, 0, .07, '#8c5fc9', {}); que(q, [-.36, .02, .3], [-.62, .55, .2], .03, .07, WHITE, 4); });
        for (let i = 0; i < 4; i++) p.cone(0, .92 - i * .24, -.42 - (i ? .12 : 0) - (i === 2 ? .04 : 0), .11, .36 - i * .03, GAI, { seg: 4, rx: -1 - i * .3 });
      },
      extraBody(p) {
        nhe(p, 0.66);
        // áo gi lê nâu nhiều túi, la bàn đeo cổ
        p.cyl(0, .62, 0, .575, .8, '#a8744a', { seg: 12, r2: .425, open: true }); p.box(0, .66, .46, .26, .8, .1, '#f6ecd0', { rx: -.15 }); for (const s of [-1, 1]) { p.box(s * .32, .74, .42, .22, .22, .1, '#8a5a34', { ry: s * .4 }); p.box(s * .32, .92, .42, .24, .06, .12, GOLD, { ry: s * .4 }); que(p, [s * .3, 1.44, .28], [s * .02, 1.12, .55], .02, .02, RED, 3); }
        p.cyl(0, 1.0, .5, .14, .07, GOLD, { seg: 8, rx: PI / 2 - .15 }); p.cyl(0, 1.0, .565, .105, .02, WHITE, { seg: 7, rx: PI / 2 - .15 }); p.box(.0, .98, .6, .03, .14, .02, RED, { rz: .5 });
        // ống đựng bản đồ sau lưng, đuôi cuộn có gai
        p.at(0, .72, -.58, 0, q => { q.cyl(0, 0, 0, .27, .72, '#7a4c2c', { seg: 8, r2: .3, open: true }); q.cyl(0, .62, 0, .325, .1, GOLD, { seg: 8 }); for (const [x, z, h, c] of [[-.12, 0, .62, '#fff3cf'], [.12, .04, .5, '#f8e2ab'], [.02, -.13, .78, '#ffffff']]) { q.cyl(x, .6, z, .1, h, c, { seg: 5 }); } });
        ong(p, [[0, .52, -.4], [-.2, .34, -.95], [-.5, .26, -1.35], [-.9, .3, -1.42], [-1.1, .46, -1.15], [-.92, .6, -.95]], .2, .06, [KY, '#4aa88a'], 5); for (const [x, y, z] of [[-.2, .56, -.95], [-.5, .42, -1.35], [-.88, .42, -1.42]]) p.cone(x, y - .06, z, .08, .2, GAI, { seg: 4 });
      },
      gan(them) {
        them('but', 'armR', 0, -.74, 0, q => { que(q, [0, .25, .06], [0, -.55, .02], .04, .04, '#e6b877', 5); q.cyl(0, -.62, .02, .06, .1, GOLD, { seg: 6 }); q.cone(0, -.6, .02, .085, .26, RED, { seg: 6, rx: PI }); });
        them('giay', 'armL', 0, -.8, .12, q => { q.box(-.1, -.36, 0, .62, .72, .05, '#8a5a34', { rx: 0 }); q.box(-.1, -.32, .04, .54, .62, .03, '#fff6dc'); q.box(-.2, -.12, .07, .2, .03, .02, INK, { rz: .4 }); q.box(0, .06, .07, .22, .03, .02, RED, { rz: -.5 }); });
        them('binh', 'armR', 0, -.78, 0, q => { q.cyl(0, -.2, 0, .24, .42, '#4cc3e8', { seg: 9, r2: .2 }); que(q, [0, -.1, .18], [0, .28, .62], .06, .05, '#2f9fd0', 5); q.cyl(0, .25, .62, .06, .12, '#2f9fd0', { seg: 7, r2: .14, rx: .85 }); que(q, [0, .2, -.2], [0, .42, .1], .035, .035, '#2f9fd0', 4); });
        for (let i = 0; i < 3; i++) them('g' + i, null, 0, 1, 1.4, q => q.ball(0, 0, 0, .06, '#6fd0f5', { q: [5, 3], sy: 1.6, flat: 1 }));
      },
      nghi(v) { const D = v.D; D.but.visible = D.giay.visible = D.binh.visible = D.g0.visible = D.g1.visible = D.g2.visible = false; }
    } });
})();


// Bác nông dân Bò: mũ rơm có sừng ló ra, áo đỏ, quần yếm xanh, túi đầy cà rốt, chuông vàng
G.CITY.npc({ id: 'nfarm', name: 'Bác Bò Rơm', block: 'farm', at: [13.4, 2.6], face: -.5, areas: ['kh', 'so'], face2: '🐮',
  look: { kind: 'cow', color: '#fffaf3', top: '#e8554d', bottom: '#4377c9', shoes: '#5aa84f', hat: 'straw', hatColor: '#e8554d', s: 1.14,
    extraHead(p) {
      p.ball(-.27, .72, .2, .4, '#8a5a40', { seg: 12, sy: .95, sz: .93 }); p.ball(-.22, .61, .575, .088, '#2b2140', { seg: 8 }); p.ball(-.195, .64, .645, .03, '#fff', { seg: 5 });
      p.ball(-.1, .5, -.25, .47, '#8a5a40', { seg: 12, sz: .9 }); p.ball(0, .385, .5, .37, '#ffb7bd', { seg: 14, sy: .58, sz: .86 }); p.ball(0, .48, .65, .13, '#ffb7bd', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .14, .44, .79, .045, '#c96b78', { seg: 6 }); p.cone(s * .58, .98, .08, .13, .42, '#e6c488', { seg: 7, rz: -s * .35 }); p.ball(s * .7, .64, .06, .12, '#ffb7bd', { seg: 6, sz: .5 }); }
      p.box(0, .28, .785, .24, .045, .05, '#a8434f'); p.cyl(.12, .29, .79, .02, .5, '#e0b144', { seg: 4, rz: -1.1, rx: .3 }); p.ball(.55, .53, .93, .06, '#f5cf62', { seg: 5, sx: 2 });
    },
    extraBody(p) {
      for (const y of [.98, 1.2]) p.cyl(0, y, 0, .475 - (y - .9) * .15, .05, '#ffd9a8', { seg: 14 });
      p.cyl(0, .49, 0, .56, .4, '#4377c9', { seg: 16, r2: .5 }); p.ball(0, 1.05, -1.04, .17, '#8a5a40', { seg: 8 }); p.soft(0, .56, .42, .7, .7, .26, '#4377c9', { b: .07 }); for (const s of [-1, 1]) { p.box(s * .26, 1.18, .41, .13, .36, .07, '#4377c9', { rx: -.18 }); p.ball(s * .26, 1.17, .54, .06, '#ffd23f', { seg: 7 }); }
      p.box(0, .64, .55, .48, .3, .06, '#6c9be6'); for (let i = -1; i <= 1; i++) { p.cyl(i * .13, .84, .55, .05, .22, '#ff8420', { seg: 6, r2: .065 }); p.ball(i * .13, 1.12, .55, .05, '#4aa84e', { seg: 5, sy: 1.7 }); }
      p.ring(0, 1.43, 0, .42, .06, '#ffb347', { rx: Math.PI / 2, seg: 14 }); p.ball(0, 1.34, .48, .11, '#ffd23f', { seg: 8 });
    } },
  hello: ['Ùm bò! Chào con tới nông trại của bác!', 'Gà mẹ đang dẫn đàn con đi dạo kìa con!', 'Rau cần đất, nước và nắng để lớn đó con.'] });


// Ba người dân Nông Trại: Bạn Cún Chăn Cừu (địu cừu con, gậy móc), Bà Ngỗng Nhặt Trứng (giỏ trứng, khăn chấm bi), Chú Ngựa Chở Rơm (kiện rơm, cái cào, gà con ngồi ké)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140';
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k);                    // nhip: đi rồi về, 0 tới 1
  // thanh tròn nối hai điểm trên mặt phẳng x-y
  const que = (p, x1, y1, x2, y2, z, r, c) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { seg: 5, open: true, rz: -Math.atan2(x2 - x1, y2 - y1) });

  // cọ tiết kiệm: vật càng nhỏ càng ít mặt, để mỗi người dưới 2600 tam giác mà vẫn nhiều chi tiết
  const cau = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [4, 2] : r < .15 ? [5, 3] : r < .22 ? [6, 3] : r < .35 ? [7, 4] : r < .5 ? [9, 5] : [12, 7]), g = cau[a + '_' + b] || (cau[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + r + k + seg, g = cau[id] || (cau[id] = new p.T.TorusGeometry(r, k, 3, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };

  const vom = (p, x, y, z, r, sy, c) => p.raw(cau.vom || (cau.vom = new p.T.SphereGeometry(1, 12, 3, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * sy, r, c);     // nửa quả cầu

  // ---------- Bạn Cún
  const NAU = '#80492c', KEM = '#fff1da';
  const chayVong = (v, t, n) => {                                       // chạy vòng tròn nhỏ quanh chỗ đứng
    if (!(t - n.cvL < .5)) { n.cvT = t; n.cvX = n.x; n.cvZ = n.z; n.cvY = n.yaw; } n.cvL = t;            // vừa tới nơi: bắt đầu từ đúng chỗ và hướng đang đứng, không giật
    const w = n.viec[n.wi % n.viec.length], e = t - n.cvT, a = e * 2.7 - n.cvY, k = nhip(Math.min(e, 1), PI), s = sin(t * 13), J = v.J; n.x = em(n.cvX, w.x + cos(a) * .42, k); n.z = em(n.cvZ, w.z + sin(a) * .42, k); n.yaw = -a; n.g.position.x = n.x; n.g.position.z = n.z; n.g.rotation.y = -a;
    J.legL.rotation.x = s * .95; J.legR.rotation.x = -s * .95; J.armL.rotation.x = -s * .9; J.armR.rotation.x = s * .9; J.armL.rotation.z = .38; J.armR.rotation.z = -.38; J.body.rotation.z = .1; J.head.rotation.x = -.08; J.head.rotation.y = 0; v.g.position.y = .04 + Math.abs(cos(t * 13)) * .16;
  };
  const huytSao = (v, t) => { const J = v.J, k = sin(t * 2.2); tay(J.armR, .42, .36, .7); tay(J.armL, .8, .25 + k * .25, .35 + k * .3); J.head.rotation.x = -.1 + Math.max(0, sin(t * 6)) * .06; J.head.rotation.y = k * .12; J.body.rotation.y = k * .08; };
  const ruCuu = (v, t) => { const J = v.J, k = sin(t * 1.9); tay(J.armL, -.3, -.62, .72); tay(J.armR, .3, -.62, .72); J.body.rotation.z = k * .09; J.head.rotation.z = -k * .12; J.head.rotation.x = .2; J.head.rotation.y = 0; v.g.position.y = Math.abs(k) * .03; };
  const nhinXa = (v, t) => { const J = v.J, k = sin(t * 1.1); tay(J.armR, .16, .62, .62); tay(J.armL, -.3, -.62, .72); J.head.rotation.y = k * .5; J.head.rotation.x = -.04; J.body.rotation.y = k * .16; };
  C.npc({ id: 'nfarm1', name: 'Bạn Cún Chăn Cừu', block: 'farm', at: [1.5, 16.3], face: 0, areas: ['so', 'kn'], face2: '🐶',
    viec: [{ at: [1.5, 16.3], face: 0, anim: chayVong, s: 9, bong: '💨' }, { at: [-12.4, 14.9], face: .6, anim: huytSao, s: 11, bong: '🎵' }, { at: [-7.6, -1.3], face: 0, anim: ruCuu, s: 14, bong: '🐑' }, { at: [7.05, -.9], face: 0, anim: nhinXa, s: 11, bong: '👀' }, { at: [11.9, 14.2], face: -.4, anim: chayVong, s: 9, bong: '💨' }],
    hello: ['Gâu gâu! Tớ là Cún, tớ chạy vòng quanh cả ngày!', 'Suỵt, bé Cừu Bông đang nằm trong địu của tớ đó.', 'Tớ đếm cừu, mà đếm tới năm là tớ ngủ khò mất rồi.', 'Bà Ngỗng gọi to quá, đàn cừu tưởng có còi tàu!', 'Chiều nào tớ cũng chạy đua với Chú Ngựa quanh cối xay gió.'],
    helloEn: [C.EN('Woof! I am Puppy!'), C.EN('Run, run, run in a circle!'), C.EN('Shh! Baby sheep is sleeping.'), C.EN('I love my fluffy sheep!')],
    look: { kind: 'dog', color: KEM, top: '#58b7ee', bottom: '#3f5aa8', sleeve: '#ffffff', shoes: '#ffb52e', s: .98,
      extraHead(p) {
        nhe(p);
        const dom = (a, b, r) => p.ball(sin(a) * cos(b) * .55, .56 + sin(b) * .52, cos(a) * cos(b) * .55, r, NAU, { seg: 7 });
        p.ball(-.235, .62, .47, .19, '#b9764a', { seg: 10, sz: .55, sy: 1.15 }); dom(1.1, -.45, .11); dom(-1.0, -.6, .1); dom(2.5, -.2, .17); dom(-2.4, .1, .15);
        for (const s of [-1, 1]) p.ball(s * .64, .5, .02, .2, NAU, { seg: 8, sy: 2, rz: s * .28 });
        p.ball(.05, .29, .64, .08, '#ff7a8a', { seg: 6, sy: 1.25, sz: .45 });
        p.cyl(0, .96, -.03, .78, .07, '#3f9d5a', { seg: 12 }); p.cyl(0, 1.02, -.03, .5, .46, '#4bb36a', { seg: 10, r2: .3 }); p.cyl(0, 1.03, -.03, .515, .13, '#ffd23f', { seg: 10, r2: .47, open: true });       // mũ dạ xanh
        p.ball(.5, 1.3, .0, .1, '#ff5d5d', { q: [4, 2], sy: 3.2, sz: .5, rz: -.35 });                                                                                                                   // lông chim cài mũ
      },
      extraBody(p) {
        nhe(p);
        for (const y of [.94, 1.2]) p.cyl(0, y, 0, .475 - (y - .9) * .16, .08, '#ffffff', { seg: 14, open: true, r2: .46 - (y - .9) * .16 });
        p.ball(0, 1.02, -.68, .12, KEM, { seg: 7, sy: 2.4, rx: -.5 }); p.ball(0, 1.3, -.84, .11, NAU, { seg: 6 });                                       // đuôi vểnh
        // địu và cừu con
        p.ball(0, .86, .46, .43, '#ff8a5c', { seg: 12, sy: .74, sz: .8 }); for (const s of [-1, 1]) que(p, s * .3, .98, s * .26, 1.5, .36, .07, '#ff8a5c');
        p.ball(0, 1.05, .5, .31, '#ffffff', { seg: 9, sy: .8 }); p.ball(0, 1.24, .68, .2, '#4b4058', { seg: 9, sy: 1.05 }); for (const [x, y, z] of [[-.13, 1.4, .62], [.13, 1.4, .62], [0, 1.45, .68]]) p.ball(x, y, z, .12, '#ffffff', { seg: 6 });
        for (const s of [-1, 1]) { p.ball(s * .24, 1.27, .64, .1, '#4b4058', { seg: 6, sy: .5 }); p.ball(s * .08, 1.27, .86, .055, '#fff', { q: [6, 3] }); p.ball(s * .08, 1.27, .905, .03, INK, { q: [5, 3] }); p.cyl(s * .2, .5, .72, .06, .24, '#4b4058', { seg: 4 }); }
        p.ball(0, 1.17, .87, .035, '#ff9fb2', { seg: 5 });
        // gậy chăn cừu đeo chéo sau lưng, đầu cong ló trên vai
        que(p, .6, .42, -.82, 2.45, -.56, .065, '#a8662f'); const r = .3, a0 = .61, ox = -.82 - cos(a0) * r, oy = 2.45 - sin(a0) * r; for (let i = 0; i < 5; i++) { const a = a0 + i * .8, b = a + .85; que(p, ox + cos(a) * r, oy + sin(a) * r, ox + cos(b) * r, oy + sin(b) * r, -.56, .065, '#a8662f'); }
      } } });

  // ---------- Bà Ngỗng
  const CAM = '#ff9a3c', HONG = '#f0588f';
  const nhat = (v, t) => { const J = v.J, k = sin(t * 1.2), a = k > 0 ? k * k : 0, b = k < 0 ? k * k : 0; tay(J.armR, em(.34, .05, a), em(-.55, .22, a), em(.6, 1, a)); tay(J.armL, em(-.34, -.05, b), em(-.55, .22, b), em(.6, 1, b)); J.head.rotation.x = em(.24, .02, a + b); J.head.rotation.y = (b - a) * .12; J.body.rotation.y = (a - b) * .14; };      // hai tay thay phiên: với tới ổ, đưa về giỏ
  const goiTo = (v, t) => { const J = v.J, u = Math.max(0, sin(t * 3.2)); tay(J.armL, -.1, .28, .8); tay(J.armR, .1, .28, .8); J.head.rotation.x = .06 - u * .24; J.head.rotation.y = sin(t * .9) * .18; J.body.scale.y = 1 + u * .04; v.g.position.y = u * .1; };
  const lauTrung = (v, t) => { const J = v.J; tay(J.armL, -.34, -.5, .72); tay(J.armR, .3 + cos(t * 5) * .16, -.34 + sin(t * 5) * .1, .74); J.head.rotation.x = .2; J.head.rotation.z = sin(t * 1.4) * .1; J.head.rotation.y = 0; };
  const boiRom = (v, t) => { const J = v.J, s = sin(t * 7); tay(J.armL, .12, -.35 + s * .32, .8); tay(J.armR, -.12, -.35 - s * .32, .8); J.head.rotation.x = .16; J.head.rotation.y = sin(t * 1.6) * .35; J.body.rotation.y = s * .1; };
  C.npc({ id: 'nfarm2', name: 'Bà Ngỗng Nhặt Trứng', block: 'farm', at: [-13.65, -4.45], face: 2.75, areas: ['so', 'kh'], face2: '🪿',
    viec: [{ at: [-13.65, -4.45], face: 2.75, anim: nhat, s: 14, bong: '🥚' }, { at: [-11.9, 5.6], face: -PI / 2, anim: boiRom, s: 12, bong: '🔍' }, { at: [-11.7, 9.8], face: -PI / 2, anim: goiTo, s: 10, bong: '📢' }, { at: [13.4, 6.2], face: -.7, anim: lauTrung, s: 13, bong: '✨' }],
    hello: ['Cạp cạp! Bà Ngỗng đây! Bà nói nhỏ lắm rồi đó!', 'Bà nhặt trứng nhẹ như bông, chưa vỡ quả nào đâu nhé.', 'Có cô gà đẻ trứng trong đống rơm, bà tìm mỏi cả cổ!', 'Chú Ngựa mà hát là gà nhảy múa, quên cả đẻ trứng.', 'Bạn Cún chạy nhanh quá, gió thổi bay cả khăn của bà!'],
    helloEn: [C.EN('Honk, honk! Hello, little one!'), C.EN('Look! One big white egg!'), C.EN('Shh! I am so quiet!'), C.EN('Where is my egg?')],
    look: { kind: 'duck', color: '#ffffff', top: '#9b7be0', bottom: '#8465cc', sleeve: '#ffffff', shoes: CAM, s: 1.06,
      extraHead(p) {
        nhe(p);
        p.ball(0, .47, .8, .23, CAM, { seg: 10, sy: .5, sz: 1.5 }); p.ball(0, .36, .74, .18, '#f07f22', { seg: 8, sy: .4, sz: 1.4 }); p.ball(0, .63, .7, .14, CAM, { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .08, .55, .99, .025, '#a8551a', { seg: 5 });
        for (const s of [-1, 1]) vong(p, s * .225, .59, .66, .17, .022, '#e0a92e', 8); p.box(0, .6, .655, .12, .03, .03, '#e0a92e');
        p.ball(0, .68, -.12, .66, HONG, { seg: 14, sy: .92, sz: .92 }); for (const s of [-1, 1]) { p.ball(s * .2, .04, .44, .17, HONG, { seg: 7, sy: .55, sz: .6, rz: s * .5 }); }
        for (const [a, b] of [[-.5, .95], [.55, .95], [0, 1.25], [1.45, .5], [-1.45, .5], [2.3, .45], [-2.3, .45], [3.14, .75], [3.14, 0], [1.6, -.15], [-1.6, -.15]]) p.ball(sin(a) * cos(b) * .635, .68 + sin(b) * .585, -.12 + cos(a) * cos(b) * .585, .065, '#fff', { seg: 5 });
        for (const x of [-.1, .04]) p.ball(x, 1.13, .36, .09, '#fff', { seg: 6, sy: 1.5, rx: .7, rz: -x * 4 });
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .38, 0, .64, .55, '#9b7be0', { seg: 14, r2: .47, open: true }); p.cyl(0, .38, 0, .655, .09, '#fff', { seg: 14, r2: .64, open: true });
        p.ball(0, .85, -.42, .42, '#fff', { seg: 10, sy: .85 }); for (const s of [-1, 0, 1]) p.cone(s * .16, .92, -.7, .15, .5, '#fff', { seg: 6, rx: -.75, rz: -s * .3 });      // mông ngỗng, đuôi vểnh
        p.box(0, .4, .66, .74, .56, .08, '#ffd95c', { rx: -.3 }); p.box(0, 1.12, .4, .5, .36, .07, '#ffd95c', { rx: -.15 }); for (const s of [-1, 1]) p.ball(s * .14, 1.03, -.52, .13, '#ffd95c', { q: [4, 2], sx: 1.7, sy: .8 });
        // giỏ trứng to đeo trước bụng
        p.cyl(0, .72, .66, .36, .34, '#c98a4b', { seg: 10, r2: .47, open: true }); vong(p, 0, 1.06, .66, .46, .055, '#a5682f', 10, { rx: PI / 2 }); p.disc(0, .66, .44, '#f5cf62', 1.05, { seg: 10 });
        for (const [x, z, c] of [[-.22, .56, '#fff6ea'], [.05, .5, '#ffd9b8'], [.25, .66, '#fff6ea'], [-.12, .84, '#ffffff'], [.14, .88, '#ffd9b8'],]) p.ball(x, 1.12, z, .13, c, { q: [6, 4], sy: 1.25 });
        for (const s of [-1, 1]) que(p, s * .42, 1.06, s * .26, 1.56, .42, .045, '#a5682f');
      } } });

  // ---------- Chú Ngựa
  const HAT = '#b8703c', BOM = '#4a2c20', ROM = '#f5cf62', ROM2 = '#e0b144';
  const omRom = (v, t) => { const J = v.J, u = nhip(t, 2); tay(J.armL, em(-.1, .3, u), em(-.6, .85, u), em(.75, -.1, u)); tay(J.armR, em(.1, -.3, u), em(-.6, .85, u), em(.75, -.1, u)); J.head.rotation.x = em(.18, -.12, u); J.head.rotation.y = 0; v.g.position.y = u * .06; J.legL.rotation.x = -.12; J.legR.rotation.x = .12; };
  const hat = (v, t) => { const J = v.J, k = sin(t * 2.6), u = Math.abs(sin(t * 5.2)); tay(J.armR, .36, -.42, .7); tay(J.armL, .8, .35 + k * .3, .5); J.head.rotation.x = -.16 + u * .1; J.head.rotation.z = k * .16; J.head.rotation.y = k * .15; J.body.rotation.z = -k * .05; J.legL.rotation.x = k > 0 ? -.3 * k : 0; J.legR.rotation.x = k < 0 ? .3 * k : 0; v.g.position.y = u * .08; };
  const nhaiTao = (v, t) => { const J = v.J, u = nhip(t, 1.5); tay(J.armR, em(.05, .36, u), em(-.35, .28, u), .85); tay(J.armL, -.3, -.5, .55); const c = Math.max(0, u - .5) * 2; J.head.rotation.x = em(.14, .02 + sin(t * 14) * .05, c); J.head.rotation.y = 0; J.head.rotation.z = sin(t * 1.5) * .06; };
  const phuiTay = (v, t) => { const J = v.J, s = sin(t * 8); tay(J.armL, -.32, -.18 + s * .16, .8); tay(J.armR, .32, -.18 - s * .16, .8); J.head.rotation.x = .1; J.head.rotation.y = sin(t * 1.2) * .25; J.body.rotation.y = s * .04; };
  C.npc({ id: 'nfarm3', name: 'Chú Ngựa Chở Rơm', block: 'farm', at: [9.6, -.85], face: 0, areas: ['tv', 'en'], face2: '🐴',
    viec: [{ at: [9.6, -.85], face: 0, anim: hat, s: 15, bong: '🎶' }, { at: [-12.9, 2.75], face: -1.1, anim: omRom, s: 12, bong: '🌾' }, { at: [5.2, -1.1], face: PI, anim: phuiTay, s: 10, bong: '🚜' }, { at: [12.9, 10.35], face: .9, anim: nhaiTao, s: 11, bong: '🍎' }],
    hello: ['Hí hí hí! Chú chở rơm, chú hát líu lo cả ngày!', 'Lá la la! Rơm vàng, rơm thơm, êm như cái gối!', 'Bạn Gà Con trên lưng chú hát hay hơn cả chú đấy.', 'Rơm này để đàn cừu của Bạn Cún nằm ngủ thật êm.', 'Bà Ngỗng bảo chú hát nhỏ thôi, mà bà còn to hơn chú!'],
    helloEn: [C.EN('Neigh! I love to sing!'), C.EN('La la la! Hay, hay, hay!'), C.EN('My hay is so soft.'), C.EN('Sing with me, little friend!')],
    look: { kind: 'fox', color: HAT, top: '#3f9d5a', bottom: '#7a5238', shoes: BOM, tail: false, s: 1.2,
      extraHead(p) {
        nhe(p);
        p.ball(0, .36, .62, .35, '#f3d9b8', { seg: 12, sy: .82, sz: 1.2 }); for (const s of [-1, 1]) p.ball(s * .14, .46, .97, .048, '#8a5a40', { seg: 6 }); p.box(0, .22, .965, .26, .045, .05, '#a8434f'); p.box(0, .27, 1.0, .13, .08, .04, '#fff');
        p.ball(0, .78, .53, .1, '#fff', { seg: 8, sy: 2, sz: .5, rx: -.35 });
        p.cyl(0, .96, 0, .95, .07, '#f0cf7a', { seg: 13 }); vom(p, 0, 1.0, 0, .5, .85, '#f0cf7a'); p.cyl(0, 1.02, 0, .515, .12, '#3f7fe0', { seg: 13, r2: .5, open: true });     // mũ rơm nơ xanh
        for (const s of [-1, 1]) { p.cone(s * .46, 1.0, .05, .17, .62, HAT, { seg: 7, open: true, rz: -s * .22 }); p.cone(s * .47, 1.03, .13, .1, .45, '#ffb7a0', { seg: 5, open: true, rz: -s * .22 }); }        // tai dài xuyên mũ
        for (const [x, y, z, r] of [[-.14, .92, .5, .16], [.12, .94, .5, .15], [0, .84, -.5, .26], [0, .56, -.6, .26], [0, .28, -.56, .24], [.0, .05, -.44, .2]]) p.ball(x, y, z, r, BOM, { q: [6, 3] });      // bờm
        p.ball(.38, 1.12, .4, .07, '#ffd23f', { seg: 6 }); p.cone(.38, 1.12, .38, .17, .03, '#fff', { seg: 7, rx: PI / 2 });
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, 1.36, 0, .47, .17, '#ff5d5d', { seg: 10, r2: .4, open: true });
        for (const s of [-1, 1]) p.box(s * .27, .72, .4, .11, .66, .07, '#8a5a34', { rx: -.17 }); p.cyl(0, .82, 0, .5, .1, '#8a5a34', { seg: 14, r2: .485, open: true });
        // kiện rơm trên lưng
        p.box(0, .72, -.9, 1.6, .84, .68, ROM2, { top: ROM }); for (const s of [-1, 1]) p.box(s * .42, .7, -.9, .1, .885, .73, '#c4683a'); for (let i = 0; i < 5; i++) p.box(-.62 + i * .31, .86 + (i * 7 % 5) * .13, -1.245, .3, .04, .03, i % 2 ? '#fff0ad' : ROM, { rz: (i % 3 - 1) * .4 });
        for (const [x, y, k] of [[-.82, 1.1, 1.1], [-.8, .85, 1.7], [.82, 1.0, -1.3]]) p.cone(x, y, -.95, .05, .34, ROM, { seg: 4, rz: k });
        p.ball(0, .52, -.66, .19, BOM, { sy: 2 });
        // cái cào rơm cắm trong kiện
        p.cyl(-.62, 1.4, -.95, .05, .95, '#a8662f', { seg: 6, rz: .12 }); p.at(-.74, 2.32, -.95, 0, q => { q.box(0, 0, 0, .46, .08, .08, '#6f7d95'); for (const s of [-1, 0, 1]) q.cone(s * .19, .06, 0, .045, .5, '#8f9db5', { seg: 4 }); });
        // gà con ngồi ké
        p.at(.62, 1.55, -.88, .3, q => { q.ball(0, .2, 0, .24, '#ffdf5a', { seg: 9 }); q.ball(0, .5, .05, .19, '#ffdf5a', { seg: 9 }); q.cone(0, .48, .22, .06, .16, CAM, { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { q.ball(s * .08, .55, .2, .032, INK, { seg: 5 }); q.ball(s * .22, .22, 0, .12, '#ffcf3a', { q: [4, 2], sx: .5 }); } q.cone(0, .66, .02, .04, .14, '#ff9a3c', { seg: 4 }); });
      } } });
})();


// Chủ khu Trạm Cứu Hỏa: Chú Đốm, chó đốm lính cứu hoả, mũ cứng đỏ, áo vàng sọc phản quang, bình khí sau lưng
G.CITY.npc({ id: 'nfire', name: 'Chú Đốm Cứu Hỏa', block: 'fire', at: [-13.2, 3.6], areas: ['kn', 'so'], face2: '🐶',
  hello: ['Gâu gâu! Chú là Đốm, lính cứu hỏa đây.', 'Chuông reo là chú lên đường ngay.', 'Con làm đội phó của chú nhé!'],
  look: { kind: 'dog', color: '#fffdf8', top: '#ffb52e', bottom: '#33426b', sleeve: '#ffb52e', shoes: '#e8392f', hat: 'hard', hatColor: '#e8392f', s: 1.18,
    extraHead(p) {
      const INK = '#3a3148', PI = Math.PI;
      for (const s of [-1, 1]) p.ball(s * .63, .5, 0, .2, INK, { seg: 9, sy: 2, rz: s * .22 });                       // tai đen cụp
      const spot = (a, b, r) => p.ball(Math.sin(a) * Math.cos(b) * .535, .56 + Math.sin(b) * .5, Math.cos(a) * Math.cos(b) * .535, r, INK, { seg: 8 });
      p.ball(.25, .63, .5, .185, '#8d7b94', { seg: 12, sz: .5, sy: 1.15, ry: .4 }); spot(-1.05, .02, .1); spot(1.15, -.55, .13); spot(-1.1, -.6, .1); spot(2.6, -.1, .16); spot(-2.4, -.4, .14); spot(3.3, -.6, .12);
      
      p.ball(.06, .3, .655, .075, '#ff7a8a', { seg: 7, sy: 1.2, sz: .4 });                                            // lưỡi thè vui
      p.ball(0, .92, -.24, .72, '#c92a24', { seg: 14, sy: .07 });                                                     // vành sau dài
      p.ball(0, 1.04, -.02, .09, '#ffd95c', { seg: 12, ry2: .4, sz: 6.7 });                                            // sống mũ vàng
      p.cyl(0, .93, 0, .655, .09, '#ffc93d', { seg: 16, r2: .64 });
      p.cyl(0, 1.12, .5, .23, .08, '#ffc93d', { seg: 14, rx: PI / 2 - .35 }); p.ball(0, 1.12, .6, .1, '#ff7a2f', { seg: 7, sy: 1.2, sz: .5 }); p.cone(0, 1.18, .58, .07, .17, '#ff7a2f', { seg: 6 });
    },
    extraBody(p) {
      const PI = Math.PI;
      for (const [y, r] of [[.84, .49], [1.2, .435]]) { p.cyl(0, y, 0, r, .13, '#ff7a2f', { seg: 16, r2: r - .02 }); p.cyl(0, y + .035, 0, r + .015, .06, '#fffbe0', { seg: 16, r2: r + .008, flat: 1 }); }
      p.box(0, .6, .5, .05, .85, .04, '#c9772a', { rx: -.15 }); for (const y of [.75, 1.06, 1.36]) p.box(0, y, .505 - (y - .6) * .15, .2, .08, .1, '#5b6478');
      p.cyl(0, .56, 0, .55, .13, '#4b3a34', { seg: 16, r2: .54 }); p.box(0, .56, .52, .22, .16, .08, '#ffd23f');
      for (const s of [-1, 1]) { p.cyl(s * .17, .72, -.5, .16, .72, '#3fa9f5', { seg: 10 }); p.ball(s * .17, 1.44, -.52, .15, '#8fd9ff', { seg: 8, sy: .7 }); } p.box(0, .95, -.62, .72, .12, .12, '#33426b');
      for (let i = 0; i < 2; i++) p.ring(-.5, .62, .12, .24 - i * .09, .05, i ? '#fff3df' : '#e8392f', { seg: 14, ry: -PI / 2 + .35 });   // cuộn vòi bên hông
      p.ball(0, 1.6, 0, .4, '#e8392f', { seg: 12, sy: .22 }); p.ball(.14, 1.33, .42, .075, '#ffd23f', { seg: 7 });    // khăn cổ, còi
    } } });


// Người dân Trạm Cứu Hỏa: Bạn Hươu Tập Leo Thang (cái thang vàng), Cô Cáo Rửa Xe (xô bọt, súng nước), Chú Voi Vòi Nước (vòi dài cử động từng khúc, vịt cao su)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, INK = '#2b2140', KIT = {};
  const em = (a, b, u) => a + (b - a) * u, muot = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); }, goc = a => Math.atan2(sin(a), cos(a));

  // ---------- khớp và đồ nghề
  // tay với tới đúng điểm (x, y, z) trong hệ của người; s = -1 tay phải, 1 tay trái
  const reach = (v, s, x, y, z) => {
    const a = s < 0 ? v.J.armR : v.J.armL, dx = x - s * .46, dy = y - a.position.y, dz = z, n = Math.hypot(dx, dy, dz) || 1;
    a.rotation.z = Math.asin(dx / n); a.rotation.x = Math.atan2(-dz, -dy); a.scale.y = max(.75, min(1.35, n / .7));
  };
  const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); };
  const giau = o => { o.visible = false; };
  const prop = (v, name, to, draw) => { const p = new C.Paint(); draw(p); const m = p.mesh(); to.add(m); return (v.do2[name] = m); };
  // đang làm việc thì vẫn quay về chỗ làm (thang vẫn tựa tường, vòi vẫn hướng vào xe) dù khung quay người về phía bé
  const quay = (v, n) => { const w = n.viec[n.wi % n.viec.length]; v.rel += goc((w.face || 0) - n.yaw - v.rel) * v.k; v.g.rotation.y = v.rel; v.lam = 1; v.dy = v.dz = 0; v.g.position.set(0, 0, 0); };
  const dich = (v, y, z) => { v.dy = y; v.dz = z; v.g.position.set(sin(v.rel) * z * v.w, y * v.w, cos(v.rel) * z * v.w); };                                                   // nhích người: y lên, z về phía trước
  const add0 = C.addNpc;
  C.addNpc = d => {
    const n = add0(d), k = KIT[d.id]; if (!k) return n; const v = n.v, J = v.J, g = v.g, pose = v.pose; v.do2 = {}; v.rel = 0; v.k = 1; v.t1 = 0; v.w = v.dy = v.dz = v.lam = 0;   // w: 0 đứng nghỉ, 1 vào hẳn chỗ làm
     k.make(v, J, g);
    v.pose = (anim, t) => {
      pose.call(v, anim, t); const dt = max(0, min(.1, t - v.t1)); v.t1 = t; v.k = 1 - Math.exp(-dt * 7); v.rel *= Math.exp(-dt * 7);
      v.w = v.lam ? min(1, v.w + dt * 2.6) : max(0, v.w - dt * 2.6); v.lam = 0; g.position.x = sin(v.rel) * v.dz * v.w; g.position.y += v.dy * v.w; g.position.z = cos(v.rel) * v.dz * v.w;
      g.rotation.set(0, v.rel, 0); J.armL.scale.y = J.armR.scale.y = 1; J.body.rotation.x = 0; k.carry(v, anim, t, v.do2, J, g);
    };
    return n;
  };

  // ---------- cọ ít mặt
  const cau = {}, lo = (p, x, y, z, r, c, o = {}) => { const a = o.seg || 6, b = o.rows || 4, k = a + '_' + b; return p.raw(cau[k] || (cau[k] = new window.THREE.SphereGeometry(1, a, b)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o); };
  const vom = (p, x, y, z, r, sy, c, o) => p.raw(cau.vom || (cau.vom = new window.THREE.SphereGeometry(1, 11, 4, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * sy, r, c, o);
  const vong = (p, x, y, z, r, k, c, seg, o) => { const id = 'v' + r + '_' + k + '_' + seg; return p.raw(cau[id] || (cau[id] = new window.THREE.TorusGeometry(r, k, 4, seg)), x, y, z, 1, 1, 1, c, o); };
  const que = (p, x1, y1, x2, y2, z, r, c, r2) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { seg: 5, open: 1, r2: r2 || r, rz: -Math.atan2(x2 - x1, y2 - y1) });      // que trong mặt x-y
  const noi = (p, x, y1, z1, y2, z2, r, c, r2, o) => p.cyl(x, y1, z1, r, Math.hypot(y2 - y1, z2 - z1) * 1.04, c, { seg: 5, open: 1, r2: r2 || r, rx: Math.atan2(z2 - z1, y2 - y1), ...o });   // ống trong mặt y-z
  const dom = (p, cx, cy, cz, R, a, e, q, c) => p.at(cx, cy, cz, a, k => k.cone(0, sin(e) * R, cos(e) * R, q, .03, c, { seg: 7, open: 1, rx: PI / 2 - e, flat: 1 }));      // đốm dẹt áp lên quả cầu
  const dauMoi = p => { p.I.length = 0; }, thanMoi = dauMoi;                                                                                                                                       // tự vẽ đầu mới (giữ điểm cho hệ thống chớp mắt)
  const mat = (p, s, x, y, z, r) => { lo(p, s * x, y, z, r, INK, { seg: 7, rows: 5, sy: 1.18 }); lo(p, s * x + r * .32, y + r * .5, z + r * .8, r * .38, '#ffffff', { seg: 4, rows: 2 }); };
  const cuoi = (p, y, z, w) => { for (let i = -1; i <= 1; i++) p.box(i * w, y + abs(i) * w * .35, z - abs(i) * w * .3, w * 1.15, .04, .05, '#a8434f', { rz: i * .55 }); };
  // tia nước: vòng cung từ gốc, bắn theo góc e (0 ngang, dương là lên), xa L, rơi xuống `roi`, có giọt bắn ở cuối
  const tia = (p, L, e, roi, r, k = 5) => {
    let y = 0, z = 0; for (let i = 1; i <= k; i++) { const u = i / k, z2 = L * u, y2 = Math.tan(e) * z2 - roi * u * u; noi(p, 0, y, z, y2, z2, r * (1 + .5 * (i - 1) / k), i % 2 ? '#8edcff' : '#bdeeff', r * (1 + .5 * i / k), { flat: 1 }); y = y2; z = z2; }
    for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5; lo(p, cos(a) * r * 3.2, y + sin(a) * r * 3, z - .06, r * (i % 2 ? .95 : .7), i % 2 ? '#e4f8ff' : '#a9e6ff', { seg: 4, rows: 3, flat: 1 }); }
  };

  // ==================== Bạn Hươu Tập Leo Thang ====================
  const NAU = '#c27a44', SAM = '#8a5230', KEM = '#fff0d6', SUNG = '#e3b980', DO = '#e8392f', VANG = '#ffc93d', NG = .27, S1 = .94;
  KIT.nfire1 = {
    make(v, J, g) {
      prop(v, 'thang', g, p => {                                                                    // gốc ở chân thang, thang dựng theo trục y
        for (const s of [-1, 1]) { p.box(s * .37, 0, 0, .1, 3.1, .12, VANG); p.box(s * .37, -.02, 0, .15, .14, .18, INK); }
        for (let i = 0; i < 7; i++) p.box(0, .28 + i * .42, 0, .68, .09, .1, i % 2 ? '#ffffff' : DO);
      });
      prop(v, 'ca', g, p => { lo(p, 0, 0, 0, .2, '#57c3f0', { seg: 7, rows: 4, sy: .68, sz: .5 }); p.cone(.36, 0, 0, .16, .22, '#2f93d6', { seg: 4, rz: PI / 2 }); lo(p, -.1, .04, .09, .035, INK, { seg: 5, rows: 3 }); p.cone(0, .1, 0, .08, .13, '#2f93d6', { seg: 4 }); });   // cá đồ chơi dụ mèo
      for (const s of [-1, 1]) prop(v, 'goi' + s, s < 0 ? J.legR : J.legL, p => { lo(p, 0, -.2, .1, .15, '#3fa9f5', { seg: 7, rows: 4, sz: .7, sy: 1.1 }); });                // tấm bọc gối
    },
    carry(v, anim, t, D, J) {
      giau(D.ca);
      if (anim === 'walk') { put(D.thang, -.88, .86 + sin(t * 16) * .012, -1.5, PI / 2 - .07, PI / 2, 0); reach(v, -1, -.84, 1.0, .12); }      // cắp thang ngang bên hông
      else { put(D.thang, -1.12, 0, .62); if (anim !== 'cheer') reach(v, -1, -.76, 1.24, .58); }                                                  // dựng thang bên cạnh, tay vịn
    },
  };
  // leo hai bậc, run chân, vẫy tay một cái rồi tụt xuống
  const leo = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, c = t % 10, h = .84 * (c < 3.2 ? muot(c / 1.4) * .5 + muot((c - 1.7) / 1.4) * .5 : c < 7 ? 1 : 1 - muot((c - 7) / 1.1) * .5 - muot((c - 8.3) / 1.1) * .5), len = c < 3.2 || (c > 7 && c < 9.5), dinh = c >= 3.4 && c < 6.9;
    const k = Math.tan(NG), rung = dinh ? sin(t * 26) * .035 : 0, b = sin(t * 5.2); put(D.thang, 0, -h, .5 - h * k, NG); dich(v, h * S1 + .02, h * k * S1);
    J.legL.rotation.x = len ? min(0, b) * .8 : -.12 + rung; J.legR.rotation.x = len ? min(0, -b) * .8 : -.12 - rung;
    const y1 = 1.5 + (len ? b * .16 : 0), y2 = 1.5 - (len ? b * .16 : 0); reach(v, 1, .3, y1, .5 + y1 * k); if (dinh && c > 4.2) { J.armR.rotation.z = -2.3 - sin(t * 9) * .35; J.armR.rotation.x = -.2; } else reach(v, -1, -.3, y2, .5 + y2 * k);
    J.head.rotation.set(dinh ? .06 : -.16, dinh ? sin(t * 1.4) * .5 : 0, rung * 1.2); J.body.rotation.z = rung;
  };
  // dựng thang bên tay trái, giơ con cá đồ chơi dụ Mèo Cam xuống
  const duMeo = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, b = sin(t * 4), u = max(0, sin(t * 1.3)); const y = u * abs(sin(t * 6.5)) * .16; put(D.thang, 1.12, -y / S1, -.2); dich(v, y, 0);
    put(D.ca, -1.02, 2.32 + b * .05, .2, 0, .3, b * .45); reach(v, -1, -.98, 2.2, .2); reach(v, 1, .8, 1.26 - y, -.14); J.head.rotation.set(-.3, sin(t * .9) * .1, sin(t * 1.7) * .1);
  };
  // thang nằm dưới đất, nhảy lò cò qua từng ô
  const oThang = a => (a < 4 ? a : 8 - a) * .42 - .84;
  const loCo = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, f = t * 1.9, i = Math.floor(f), u = f - i, m = i % 8, z = em(oThang(m), oThang(m + 1), muot(u * 1.5)), y = sin(min(1, u * 1.5) * PI) * .3;
    put(D.thang, 0, .07 - y, -1.54 - z, PI / 2); dich(v, y * S1, z * S1); const q = sin(min(1, u * 1.5) * PI); J.legL.rotation.x = i % 2 ? -1.1 * q : 0; J.legR.rotation.x = i % 2 ? 0 : -1.1 * q;
    J.armL.rotation.set(-.4 - q * .5, 0, .9 + q * .5); J.armR.rotation.set(-.4 - q * .5, 0, -.9 - q * .5); J.head.rotation.set(.2, 0, (i % 2 ? 1 : -1) * q * .08);
  };
  // ngồi ghế, gác thang ngang đùi, đung đưa chân
  const nghi = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, g = .5 - .5 * cos(t * .9); dich(v, .31, -.96); J.legL.rotation.x = -1.4 + sin(t * 2.4) * .2; J.legR.rotation.x = -1.4 - sin(t * 2.4) * .2;
    put(D.thang, 1.55, .8, .52, PI / 2 - .25, 0, PI / 2); reach(v, 1, .5, .96, .5); reach(v, -1, -.5, .96, .5); J.head.rotation.set(.02 + g * .26, 0, .06 + g * .12); J.body.scale.y = 1 + sin(t * 1.8) * .02;
  };
  C.npc({ id: 'nfire1', name: 'Bạn Hươu Tập Leo Thang', block: 'fire', at: [-1.2, -7.05], face: PI, areas: ['toan', 'kn'], face2: '🦌',
    viec: [{ at: [-1.2, -7.05], face: PI, anim: leo, s: 18, bong: '🪜' }, { at: [16.6, -4.3], face: -2.37, anim: duMeo, s: 13, bong: '🐱' }, { at: [13.2, 4.65], face: -PI / 2, anim: nghi, s: 12, bong: '😌' }, { at: [-12.7, 9.2], face: .25, anim: loCo, s: 13, bong: '💪' }],
    hello: ['Tớ leo được hẳn hai bậc rồi! Cao ơi là cao!', 'Thang có run đâu! Tại chân tớ run đấy!', 'Mèo Cam ngồi trên cây cười tớ suốt. Đợi đấy nhé!', 'Cô Cáo rửa thang trơn quá, tớ trượt vèo vào xô bọt!', 'Có chú Voi đứng dưới đỡ là tớ hết sợ liền!'],
    helloEn: [C.EN('I can climb two steps!'), C.EN('Oh! My legs are shaking!'), C.EN('Hello, kitty! Please come down!'), C.EN('Up, up, up I go!')],
    look: { kind: 'dog', color: NAU, top: '#2fb27c', bottom: '#35508f', sleeve: NAU, shoes: '#5a3a2c', belly: null, s: S1,
      extraHead(p) {
        dauMoi(p);
        lo(p, 0, .56, 0, .6, NAU, { seg: 13, rows: 8, sy: .96 }); lo(p, 0, .4, .46, .29, KEM, { seg: 9, rows: 5, sy: .82, sz: 1.1 }); lo(p, 0, .52, .76, .1, INK, { seg: 7, rows: 4, sy: .8 }); cuoi(p, .285, .75, .08);
        for (const s of [-1, 1]) {
          lo(p, s * .23, .64, .47, .16, KEM, { seg: 7, rows: 5, sz: .7, sy: 1.15 }); mat(p, s, .23, .64, .575, .105); lo(p, s * .42, .43, .42, .1, '#ff9f9a', { sz: .5 });
          p.cone(s * .5, .74, -.04, .19, .56, NAU, { seg: 6, rz: -s * 1.3 }); p.cone(s * .56, .75, .06, .11, .4, '#ffc2ae', { seg: 5, open: 1, rz: -s * 1.3 });                             // tai lá to
          // gạc nhiều nhánh
          que(p, s * .3, 1.0, s * .5, 1.34, -.06, .075, SUNG, .062); que(p, s * .5, 1.33, s * .46, 1.8, -.06, .062, SUNG, .035); que(p, s * .49, 1.32, s * .78, 1.54, -.06, .055, SUNG, .032); que(p, s * .48, 1.54, s * .72, 1.8, -.06, .05, SUNG, .03); lo(p, s * .5, 1.34, -.06, .075, SUNG, { seg: 5, rows: 3 });
          for (const [x, y] of [[.46, 1.8], [.78, 1.54], [.72, 1.8]]) lo(p, s * x, y, -.06, .05, KEM, { seg: 5, rows: 3 });
          dom(p, 0, .56, 0, .6, s * 2.2, .3, .08, KEM); dom(p, 0, .56, 0, .6, s * 2.65, .62, .07, KEM);
        }
        // mũ cứu hoả nhỏ xíu, đội giữa hai gạc
        p.cyl(0, 1.07, .08, .43, .06, '#c92a24', { seg: 12, rx: .1 }); vom(p, 0, 1.11, .08, .33, 1, DO, { rx: .1 }); p.box(0, 1.12, .08, .09, .37, .56, VANG, { rx: .1 }); p.cyl(0, 1.24, .37, .13, .06, VANG, { seg: 8, rx: PI / 2 - .3 }); p.cone(0, 1.2, .44, .06, .16, '#ff7a2f', { seg: 4 });
      },
      extraBody(p) {
        thanMoi(p); p.cyl(0, .55, 0, .52, 1.05, '#2fb27c', { seg: 13, r2: .36, open: 1 }); p.cyl(0, .46, 0, .5, .28, '#35508f', { seg: 13, r2: .525 });
        lo(p, 0, .74, -.26, .4, NAU, { seg: 9, rows: 6, sy: .9 }); for (const [a, e] of [[2.5, .1], [-2.5, .1], [2.85, .62], [-2.85, .62], [2.2, .5], [-2.2, .5]]) dom(p, 0, .74, -.26, .4, a, e, .065, KEM);
        p.cone(0, .84, -.6, .13, .34, KEM, { seg: 6, rx: -.75 });                                                                                        // đuôi ngắn vểnh
        for (const [y, r] of [[.72, .512], [1.12, .452]]) p.cyl(0, y, 0, r, .1, '#fffbe0', { seg: 13, open: 1, r2: r - .014 }); lo(p, 0, 1.44, .04, .34, KEM, { seg: 9, rows: 4, sy: .4 });
        p.box(0, .62, .47, .05, .8, .06, VANG, { rx: -.16 }); p.cyl(0, .5, 0, .535, .11, SAM, { seg: 12, open: 1 }); p.box(0, .49, .52, .2, .14, .06, VANG);
        vong(p, .5, .56, .14, .19, .045, '#fff3dc', 9, { ry: PI / 2 - .3 }); vong(p, .53, .54, .15, .12, .04, DO, 8, { ry: PI / 2 - .3 });              // cuộn dây ở thắt lưng
        p.sign(0, 1.2, -.44, 'TẬP LEO', { w: .62, h: .22, bg: '#ffffff', fg: '#d92b2b', board: false, ry: PI });
      } } });

  // ==================== Cô Cáo Rửa Xe ====================
  const CAM = '#f4702a', BIEN = '#17a9c4', HONG = '#ff5f93', BOT = '#ffffff', S2 = 1.06;
  const bot = (p, ds, seg = 6) => ds.forEach(([x, y, z, r], i) => lo(p, x, y, z, r, i % 3 === 1 ? '#dff4ff' : BOT, { seg, rows: 3, flat: 1 }));
  KIT.nfire2 = {
    make(v, J, g) {
      prop(v, 'xo', g, p => {                                                                       // xô hồng đầy bọt, gốc ở đáy
        p.cyl(0, 0, 0, .29, .5, HONG, { seg: 10, r2: .39, open: 1 }); bot(p, [[-.17, .52, .12, .2], [.16, .5, .14, .19], [0, .54, -.16, .22], [.03, .66, .03, .19], [.33, .42, .2, .1]], 5);
        for (let i = 0; i < 4; i++) { const a = i * PI / 4, b = a + PI / 4; que(p, cos(a) * .4, .45 + sin(a) * .36, cos(b) * .4, .45 + sin(b) * .36, 0, .03, '#8b95ab'); }
      });
      prop(v, 'sung', g, p => {                                                                     // súng nước: gốc ở tay cầm, nòng hướng +z
        p.box(0, -.16, 0, .1, .28, .13, INK); p.cyl(0, .13, -.12, .11, .38, VANG, { seg: 6, rx: PI / 2 }); p.cyl(0, .13, .26, .06, .3, '#8b95ab', { seg: 5, rx: PI / 2, open: 1 }); p.cyl(0, .13, .5, .08, .16, DO, { seg: 6, rx: PI / 2, r2: .14, open: 1 });
      });
      prop(v, 'day', g, p => { [[-.14, .02], [-.3, -.1], [-.36, -.3], [-.28, -.48], [-.1, -.56]].reduce((a, b) => (noi(p, 0, a[0], a[1], b[0], b[1], .055, '#2fbf6b'), b)); });          // dây nước nối súng với cuộn bên hông
      prop(v, 'tia', g, p => tia(p, 1.66, .3, .5, .065)); prop(v, 'rot', g, p => { noi(p, 0, 0, 0, -.5, .05, .06, '#8edcff', .09, { flat: 1 }); });
      prop(v, 'mut', g, p => { p.box(0, -.15, 0, .46, .3, .2, '#ffb52e'); bot(p, [[-.2, .1, .08, .1], [.2, -.1, .08, .11], [.05, .17, .06, .08]], 5); });
      prop(v, 'choi', g, p => { p.cyl(0, 0, 0, .045, 1.5, '#d9a05b', { seg: 5, open: 1 }); p.box(0, 1.46, .02, .5, .14, .2, HONG); p.box(0, 1.46, .16, .46, .14, .14, '#fffbe0'); bot(p, [[-.14, 1.58, .22, .13], [.16, 1.55, .23, .12]], 5); });
      prop(v, 'dinh', g, p => bot(p, [[-.5, 0, 0, .16], [-.32, .1, 0, .13], [.42, .3, 0, .17]], 5));                       // bọt bám trên xe
      prop(v, 'bay', g, p => { for (const [x, y, z, r] of [[-.26, 0, 0, .11], [.2, .42, .1, .15]]) { lo(p, x, y, z, r, '#c9efff', { seg: 6, rows: 4 }); lo(p, x - r * .35, y + r * .4, z + r * .78, r * .32, '#ffffff', { seg: 4, rows: 2 }); } });   // bong bóng bay
      for (const s of [-1, 1]) prop(v, 'gang' + s, s < 0 ? J.armR : J.armL, p => { p.cyl(0, -.62, 0, .16, .3, VANG, { seg: 6, r2: .2, open: 1 }); });
    },
    carry(v, anim, t, D, J) {
      const w = anim === 'walk', l = w ? sin(t * 8) * .07 : 0; giau(D.tia); giau(D.rot); giau(D.mut); giau(D.choi); giau(D.dinh); giau(D.bay);
      if (anim === 'cheer') { put(D.xo, -1.05, 0, .1); put(D.sung, .58, .62, .12, 1.1); put(D.day, .56, .8, -.1); return; }
      put(D.xo, -.98, .24, .06, l, 0, l * .5); reach(v, -1, -.98, 1.04, .06);                       // xách xô, đáy xô cách đất
      if (anim === 'talk' || anim === 'wave') { put(D.sung, .58, .62, .12, 1.1); put(D.day, .56, .8, -.1); } else { put(D.sung, .66, .96, .42, -.12 + l * .6); put(D.day, .64, .96, .36); reach(v, 1, .66, .92, .42); }
    },
  };
  const bongBay = (o, x, y, z, t) => { const u = (t * .32) % 1; put(o, x + sin(t * 1.7) * .08, y + u * 1.0, z, 0, sin(t) * .3, 0); o.scale.setScalar(max(.01, sin(u * PI) ** .6)); };
  // kỳ cái đầu xe bằng miếng bọt biển to
  const kyXe = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, a = t * 5, x = -.2 + cos(a) * .24 + sin(t * .8) * .16, y = 1.42 + sin(a) * .22; dich(v, abs(sin(a * .5)) * .03, 1.24);
    put(D.xo, -1.0, 0, .1); put(D.mut, x, y, 1.0, 0, 0, sin(a) * .2); reach(v, -1, x, y, .9); reach(v, 1, .55, 1.16, .86); put(D.sung, .58, .62, .12, 1.1); put(D.day, .56, .8, -.1);
    put(D.dinh, 0, 1.42, 1.06); bongBay(D.bay, -1.0, .8, .1, t); J.head.rotation.set(.06, -.1 + cos(a) * .07, sin(t * 1.5) * .12); J.body.rotation.z = cos(a) * .05;
  };
  // xịt nước vào hông xe
  const xitXe = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, k = sin(t * 1.1) * .32, e = -.02 + sin(t * 1.9) * .1, p = 1 + sin(t * 23) * .05; v.g.rotation.y = v.rel + k;
    put(D.xo, -1.05, 0, .1); put(D.sung, .1, 1.16, .72, -e); put(D.day, .3, 1.1, .5, 0, .55, 0); D.day.scale.z = 1.5; put(D.tia, .1, 1.29, 1.36, -e); D.tia.scale.set(p, p, 1); reach(v, -1, .02, 1.12, .68); reach(v, 1, .2, 1.22, .8);
    J.head.rotation.set(.04, 0, .1 + sin(t * 2.2) * .06); J.legL.rotation.x = -.16; J.legR.rotation.x = .16; J.body.rotation.z = sin(t * 11) * .012;
  };
  // hứng nước cho đầy xô ở trụ cứu hoả
  const hungNuoc = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, u = (t * .16) % 1, r = 1 + sin(t * 21) * .08; dich(v, 0, .3); put(D.xo, 0, 0, 1.0); put(D.sung, .02, 1.24, .74, 1.45); put(D.day, .24, 1.14, .5, 0, .5, 0); D.day.scale.z = 1.4;
    put(D.rot, .02, .82, .87); D.rot.scale.set(r, 1, r); reach(v, 1, .1, 1.24, .72); reach(v, -1, -.62, 1.0, .2); bongBay(D.bay, 0, .85, 1.0, t); J.head.rotation.set(.3 - u * .06, sin(t * 1.2) * .1, sin(t * 2.4) * .1); J.legR.rotation.x = max(0, sin(t * 5)) * -.35;
  };
  // cọ mái nhà chú Đốm bằng bàn chải cán dài
  const camCan = (v, s, o, l) => reach(v, s, o.position.x - sin(o.rotation.z) * l, o.position.y + cos(o.rotation.x) * l, o.position.z + sin(o.rotation.x) * l);      // tay nắm cán ở khúc l
  const coMai = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, b = sin(t * 5), x = sin(t * 1.2) * .3; dich(v, .02 + max(0, b) * .05, .8); put(D.xo, 1.12, 0, .15); put(D.choi, .05 + x * .3, .95 + b * .14, .42, .42, 0, -x * .5);
    camCan(v, -1, D.choi, .12); camCan(v, 1, D.choi, .6); put(D.sung, .58, .62, .12, 1.1); put(D.day, .56, .8, -.1); bongBay(D.bay, x, 1.9, 1.05, t); J.head.rotation.set(-.14, x * .3, 0); J.body.rotation.z = -x * .1;
  };
  C.npc({ id: 'nfire2', name: 'Cô Cáo Rửa Xe', block: 'fire', at: [-.1, -1.9], face: 2.12, areas: ['kh', 'en'], face2: '🦊',
    viec: [{ at: [-.1, -1.9], face: 2.12, anim: kyXe, s: 14, bong: '🧽' }, { at: [6.6, -.3], face: -2.59, anim: xitXe, s: 13, bong: '🚒' }, { at: [12.9, 1.6], face: 2.69, anim: coMai, s: 12, bong: '🏠' }, { at: [-11.8, -.9], face: -2.27, anim: hungNuoc, s: 11, bong: '💧' }],
    hello: ['Ấy ấy, chân sạch chưa? Cô vừa lau sân xong đấy!', 'Xe của cô bóng loáng, cô soi vào chải lông luôn!', 'Cái mũ khổng lồ trên tháp ấy à? Cô kỳ ba ngày đấy!', 'Chú Voi rửa xe giúp. Xe thì sạch, cô thì ướt nhẹp!', 'Bạn Hươu giẫm vào xô, bong bóng bay khắp cả trạm!'],
    helloEn: [C.EN('Rub, rub, rub! So clean!'), C.EN('Look at all my bubbles!'), C.EN('My red truck is shiny!'), C.EN('Oops! My nose is wet!')],
    look: { kind: 'dog', color: VANG, top: BIEN, bottom: BIEN, sleeve: '#fff3dc', shoes: VANG, belly: null, s: S2,
      extraHead(p) {
        dauMoi(p);
        lo(p, 0, .56, 0, .6, CAM, { seg: 12, rows: 7, sy: .94 }); for (const s of [-1, 1]) lo(p, s * .27, .4, .24, .36, KEM, { seg: 7, rows: 5, sy: .8, sz: .95 });
        p.cone(0, .4, .42, .25, .56, KEM, { seg: 8, open: 1, rx: PI / 2 }); p.cone(0, .47, .42, .19, .5, CAM, { seg: 7, open: 1, rx: PI / 2 + .1 }); lo(p, 0, .42, .95, .095, INK, { seg: 6, rows: 3 }); cuoi(p, .235, .68, .07);
        for (const s of [-1, 1]) {
          mat(p, s, .235, .64, .54, .1); for (const k of [0, 1]) p.box(s * (.32 + k * .035), .7 - k * .05, .53 - k * .02, .12, .032, .04, INK, { rz: s * (.6 - k * .35) }); lo(p, s * .45, .46, .53, .09, '#ff9f9a', { sz: .5, seg: 6, rows: 3 });
          p.cone(s * .4, .9, -.02, .25, .66, CAM, { seg: 6, open: 1, rz: -s * .2 }); p.cone(s * .48, 1.28, -.02, .108, .29, '#4a2a2a', { seg: 6, open: 1, rz: -s * .2 }); p.cone(s * .4, .96, .11, .14, .4, '#ffd6c4', { seg: 4, open: 1, rz: -s * .2 });     // tai nhọn chóp nâu
        }
        // khăn trùm chấm bi, nơ thắt trên trán
        p.raw(cau.khan || (cau.khan = new window.THREE.SphereGeometry(1, 14, 5, 0, PI * 2, 0, 1.45)), 0, .56, -.02, .64, .62, .64, HONG, { rx: -.55 }); for (const [a, e] of [[.62, 1.0], [-.62, 1.0], [3.14, .6], [1.9, .3], [-1.9, .3]]) p.at(0, .56, -.02, a, k => k.cone(0, sin(e) * .615, cos(e) * .635, .08, .025, '#ffffff', { seg: 5, open: 1, rx: PI / 2 - e, flat: 1 }));
        for (const s of [-1, 1]) lo(p, s * .15, 1.17, .3, .15, '#ff88b0', { seg: 5, rows: 3, sy: .7, sz: .6, rz: s * .5 }); lo(p, 0, 1.15, .34, .08, HONG, { seg: 4, rows: 3 });
        bot(p, [[-.1, 1.28, -.12, .16], [.09, 1.34, -.14, .14]]);                                       // bọt dính trên đầu, trên má
      },
      extraBody(p) {
        thanMoi(p); p.cyl(0, .5, 0, .53, .7, BIEN, { seg: 13, r2: .45, open: 1 });
        lo(p, 0, .72, -.62, .2, CAM, { sz: 1.6, seg: 6, rows: 4, rx: .5 }); lo(p, 0, 1.0, -.98, .35, CAM, { seg: 8, rows: 5, sy: 1.2 }); lo(p, 0, 1.42, -1.1, .27, KEM, { seg: 7, rows: 5, sy: 1.25 });                                          // đuôi xù chóp trắng
        p.cyl(0, 1.16, 0, .425, .46, '#fff3dc', { seg: 12, r2: .35, open: 1 }); p.box(0, .84, .33, .56, .46, .18, BIEN); p.box(0, .92, .43, .3, .2, .03, '#7fe0ee'); for (const s of [-1, 1]) { p.box(s * .24, 1.2, .29, .11, .34, .1, BIEN, { rx: -.35 }); lo(p, s * .24, 1.24, .4, .06, VANG, { seg: 4, rows: 3 }); }
        for (const [a, y, r] of [[.9, .72, .07], [-.8, .86, .06], [2.2, .74, .08], [-2.1, .82, .07]]) p.at(0, y, 0, a, k => k.cone(0, 0, .47 - (y - .7) * .15, r, .03, '#d8fbff', { seg: 6, open: 1, rx: PI / 2, flat: 1 }));                       // áo yếm in bong bóng
        vong(p, .58, .62, -.12, .2, .075, '#2fbf6b', 9, { ry: PI / 2 });              // cuộn dây nước
      } } });

  // ==================== Chú Voi Vòi Nước ====================
  const XAM = '#9aa5b8', XD = '#8490a6', AO = '#ff8420', S3 = 1.14, K = 6, L = .27, BK = [.2, .185, .17, .155, .142, .13, .125], VX = [0, .42, .6];
  const vitVe = (p, s = 1) => p.at(0, 0, 0, 0, q => {
    lo(q, 0, .15, 0, .23, '#ffe14d', { seg: 8, rows: 4, sy: .72, sz: 1.25 }); q.cone(0, .18, -.22, .09, .2, '#ffe14d', { seg: 5, rx: -.9 }); lo(q, 0, .42, .13, .165, '#ffe14d', { seg: 8, rows: 5 }); q.cone(0, .4, .26, .075, .16, '#ff8a3c', { seg: 5, rx: PI / 2 });
    for (const m of [-1, 1]) { lo(q, m * .075, .47, .265, .034, INK, { seg: 4, rows: 2 }); lo(q, m * .21, .19, -.02, .11, '#ffc928', { seg: 4, rows: 3, sy: .6, sz: 1.3 }); }
  }, s);
  // đặt dáng vòi: a[i] là hướng của khúc i (0: thẳng xuống, PI/2: ra trước, PI: lên trời). Trả đầu vòi vào v.dv
  const voi = (v, a, lac = 0) => {
    let y = VX[1], z = VX[2], tr = 0; for (let i = 0; i < K; i++) { const o = v.voi[i]; o.rotation.set(-(a[i] - tr), 0, i ? lac * .35 : lac); tr = a[i]; y -= cos(a[i]) * L; z += sin(a[i]) * L; } v.dv.y = y; v.dv.z = z;
  };
  const DV = [0, 0, 0, 0, 0, 0], dv = (a, b, u) => { for (let i = 0; i < K; i++) DV[i] = em(a[i], b[i], u); return DV; };
  const THA = [.62, .34, .1, .06, .45, 1.15], VUON = [.75, 1.05, 1.3, 1.42, 1.45, 1.4], COT = [.35, .95, 1.75, 2.5, 3.0, PI], UONG = [.75, .55, .42, .4, .42, .45], TAM = [1.1, 1.7, 2.35, 2.95, 3.6, 4.35];
  const phong = (v, t, k) => { for (let i = 0; i < K; i++) { const s = 1 + max(0, sin(t * 5 - i * .9 * k)) * .22; v.voi[i].children[0].scale.set(s, 1, s); } };                    // cục nước chạy trong vòi
  KIT.nfire3 = {
    make(v, J, g) {
      v.voi = []; v.dv = { y: 0, z: 0 }; let cha = J.head;
      for (let i = 0; i < K; i++) {
        const o = new window.THREE.Group(), p = new C.Paint(); o.position.set(0, i ? -L : VX[1], i ? 0 : VX[2]); lo(p, 0, 0, 0, BK[i] * 1.01, i % 2 ? XD : XAM, { seg: 7, rows: 4 }); p.cyl(0, 0, 0, BK[i], L, i % 2 ? XD : XAM, { seg: 7, open: 1, r2: BK[i + 1], rx: PI });
        if (i === K - 1) { p.cyl(0, -L - .05, 0, .16, .07, XAM, { seg: 8, open: 1 }); p.cyl(0, -L - .06, 0, .11, .03, '#ff9fb2', { seg: 6, flat: 1 }); } const m = p.mesh(); o.add(m); cha.add(o); v.voi.push(o); cha = o;
      }
      prop(v, 'vit', J.head, p => vitVe(p, 1.1));
      prop(v, 'phun', J.head, p => tia(p, .55, .1, .68, .07)); prop(v, 'cot', J.head, p => { p.cyl(0, 0, 0, .07, 1, '#9fe2ff', { seg: 7, open: 1, r2: .12, flat: 1 }); for (let i = 0; i < 5; i++) { const a = i * PI * .4; lo(p, cos(a) * .24, .93 - (i % 2) * .1, sin(a) * .24, .09, i % 2 ? '#e4f8ff' : '#a9e6ff', { seg: 4, rows: 3, flat: 1 }); } });
      prop(v, 'mua', J.head, p => { for (let i = 0; i < 10; i++) { const a = i * 2.4, r = .16 + (i % 4) * .15; p.cone(cos(a) * r, -(i % 5) * .2, sin(a) * r, .06, .24, i % 2 ? '#8edcff' : '#c8f1ff', { seg: 4, open: 1, flat: 1 }); } });
      prop(v, 'vung', g, p => { p.raw(cau.tron || (cau.tron = new window.THREE.CircleGeometry(1, 14).rotateX(-PI / 2)), 0, 0, 0, 1, 1, .9, '#8edcff', { flat: 1 }); });
    },
    carry(v, anim, t, D, J) {
      giau(D.phun); giau(D.cot); giau(D.mua); giau(D.vung); const w = anim === 'walk'; put(D.vit, 0, 1.13 + (w ? abs(sin(t * 8)) * .05 : 0), -.04, 0, 0, sin(t * (w ? 8 : 1.6)) * .07); phong(v, 0, 0);
      if (anim === 'cheer') voi(v, dv(COT, VUON, .3 + sin(t * 6) * .15), sin(t * 5) * .12); else if (anim === 'talk' || anim === 'wave') voi(v, dv(THA, VUON, .3 + sin(t * 4) * .16), sin(t * 2) * .1); else voi(v, dv(THA, VUON, .04 + sin(t * 1.3) * .04), sin(t * (w ? 8 : 1.1)) * (w ? .1 : .06));
    },
  };
  // tung hứng vịt cao su trên cột nước
  const tungVit = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, h = .24 + sin(t * 2.6) * .12; J.head.rotation.set(-.02, 0, sin(t * 1.3) * .05); voi(v, dv(COT, VUON, sin(t * 1.3) * .03)); put(D.cot, 0, v.dv.y + .03, v.dv.z); D.cot.scale.set(1, h, 1); put(D.vit, 0, v.dv.y + h - .02, v.dv.z, 0, t * 1.6, sin(t * 7) * .12);
    phong(v, -t * 2, 1); reach(v, 1, .95, 1.5 + sin(t * 2.6) * .1, .4); reach(v, -1, -.95, 1.5 - sin(t * 2.6) * .1, .4); J.legL.rotation.x = max(0, sin(t * 2.6)) * -.25; J.body.rotation.z = sin(t * 1.3) * .03;
  };
  const tuoiHoa = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, k = sin(t * 1.1) * .3, r = 1 + sin(t * 19) * .07; J.head.rotation.set(.05, k, 0); voi(v, dv(VUON, THA, .3 + sin(t * 2.1) * .04)); put(D.phun, 0, v.dv.y - .02, v.dv.z + .03); D.phun.scale.set(r, r, 1); phong(v, -t * 1.6, 1);
    D.vit.rotation.y = k * -.6; reach(v, 1, .55, 1.0, .35); reach(v, -1, -.55, 1.0, .35); J.legR.rotation.x = max(0, sin(t * 4.4)) * -.3;
  };
  // thò vòi xuống vũng nước, hút ục ục
  const hutNuoc = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, c = t % 6, u = muot(c / .8) * (1 - muot((c - 4.6) / .9)); dich(v, 0, .1); J.head.rotation.set(em(-.05, .47, u), 0, sin(t * 1.4) * .04 * u); voi(v, dv(THA, UONG, u), sin(t * 2) * .04 * (1 - u)); phong(v, t * 1.5 * u, u > .8 ? 1 : 0);
    put(D.vit, 0, 1.1, em(-.04, -.2, u), -.4 * u, 0, sin(t * 5) * .06); reach(v, 1, .34, .95, .6); reach(v, -1, -.34, .95, .6); const b = 1 + (u > .8 ? sin(t * 5) * .035 : 0); J.body.scale.x = J.body.scale.z = b;
  };
  // tự tắm: vòi cong ngược lên trên đầu làm vòi sen, vừa kỳ tay vừa nhún
  const tuTam = (v, t, n) => {
    quay(v, n); const D = v.do2, J = v.J, b = sin(t * 4.5), f = (t * 2.4) % 1; J.head.rotation.set(-.04, 0, b * .08); voi(v, dv(TAM, COT, .04 + sin(t * 1.7) * .04), sin(t * 2.2) * .05); put(D.mua, 0, v.dv.y - .06 - f * .2, v.dv.z - .24, 0, t * .7); put(D.vung, 0, .03, .1); D.vung.scale.set(1.05 + b * .03, 1, 1.05 + b * .03);
    put(D.vit, 0, 1.13 + abs(b) * .05, -.1, 0, 0, b * .16); reach(v, -1, em(.1, .5, .5 + b * .5), 1.05 + b * .12, .62); reach(v, 1, .72, 1.18, .5); dich(v, abs(b) * .05, 0); J.legL.rotation.x = max(0, b) * -.3; J.legR.rotation.x = max(0, -b) * -.3; J.body.rotation.y = b * .1;
  };
  C.npc({ id: 'nfire3', name: 'Chú Voi Vòi Nước', block: 'fire', at: [-3.3, -2.7], face: .9, areas: ['kh', 'tv'], face2: '🐘',
    viec: [{ at: [-3.3, -2.7], face: .9, anim: tungVit, s: 14, bong: '🦆' }, { at: [-11.75, 12.35], face: -1.3, anim: tuoiHoa, s: 13, bong: '🌷' }, { at: [13.3, 11.9], face: -.9, anim: tuTam, s: 14, bong: '🚿' }, { at: [-15.2, -3.9], face: .4, anim: hutNuoc, s: 12, bong: '💦' }],
    hello: ['Ục ục ục! Đợi chú nuốt hết nước đã rồi chào con!', 'Vòi chú dài lắm! Chú hắt xì là ướt cả trạm!', 'Vịt Vàng ngồi trên đầu chú, thỉnh thoảng bị say sóng.', 'Cô Cáo kêu chú tắm lâu quá, cạn cả vòi cứu hỏa!', 'Bạn Hươu cứ leo đi, chú xòe hai tai ra đỡ!'],
    helloEn: [C.EN('Splash! I love water!'), C.EN('My trunk is very long!'), C.EN('This is my yellow duck!'), C.EN('Do you want a shower?')],
    look: { kind: 'dog', color: XAM, top: AO, bottom: AO, sleeve: AO, shoes: '#2f6fd0', belly: null, s: S3,
      extraHead(p) {
        dauMoi(p);
        lo(p, 0, .58, 0, .64, XAM, { seg: 13, rows: 8, sy: .94 }); lo(p, 0, .4, .42, .28, XAM, { seg: 7, rows: 4 }); cuoi(p, .13, .56, .1);
        for (const s of [-1, 1]) {
          lo(p, s * .92, .6, -.12, .58, XAM, { seg: 11, rows: 6, sz: .2, sy: 1.12, ry: -s * .3 }); lo(p, s * .93, .58, -.03, .43, '#ffb9c6', { seg: 8, rows: 4, sz: .18, sy: 1.12, ry: -s * .3 });                   // tai quạt
          mat(p, s, .26, .7, .56, .1); p.box(s * .27, .9, .54, .2, .05, .05, XD, { rz: -s * .06 }); lo(p, s * .44, .48, .44, .11, '#ff9fb2', { sz: .5, seg: 5, rows: 3 }); p.cone(s * .25, .3, .52, .07, .32, '#fffaf0', { seg: 6, open: 1, rx: 1.75, rz: -s * .15 });    // ngà ngắn
        }
      },
      extraBody(p) {
        // áo cam đi mưa, sọc phản quang, cổ áo dựng
        thanMoi(p); p.cyl(0, .4, 0, .7, .6, AO, { seg: 14, r2: .52, open: 1 }); p.cyl(0, .4, 0, .715, .08, '#fffbe0', { seg: 14, open: 1, r2: .7 }); p.cyl(0, .72, 0, .615, .11, '#fffbe0', { seg: 14, r2: .585, open: 1 }); p.cyl(0, 1.0, 0, .53, .5, AO, { seg: 14, r2: .4, open: 1 }); p.cyl(0, 1.4, 0, .4, .16, '#ffb45e', { seg: 11, r2: .46, open: 1 });
        for (let i = 0; i < 3; i++) p.box(0, .68 + i * .22, .6 - i * .055, .22, .07, .07, INK); for (const s of [-1, 1]) { p.box(s * .3, .98, .44, .08, .34, .07, '#fffbe0', { rx: -.3, ry: s * .5 }); }
        // bình nước trong veo sau lưng, van đỏ
        p.cyl(0, .62, -.72, .33, .74, '#7fd3f7', { seg: 11, top: '#d3f3ff', open: 1 }); p.cyl(0, 1.36, -.72, .33, .16, '#e4f8ff', { seg: 11, r2: .1 }); for (const y of [.62, 1.24]) p.cyl(0, y, -.72, .35, .1, VANG, { seg: 11, open: 1 }); p.cyl(0, 1.5, -.72, .07, .12, DO, { seg: 6 }); p.cyl(0, 1.6, -.72, .15, .06, DO, { seg: 7 });
        p.cyl(0, .5, -.6, .04, .3, XAM, { seg: 4, open: 1, rx: -2.4 }); lo(p, 0, .27, -.82, .08, XD, { seg: 4, rows: 3, sy: 1.4 });                                                 // đuôi
      } } });
})();

