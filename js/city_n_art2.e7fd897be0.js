// Ba người dân Xưởng Vẽ: Bạn Tắc Kè Đổi Màu (cọ to, xô sơn, áo đổi màu thật), Cô Công Người Mẫu (đuôi xoè chín lông, gương cầm tay), Chú Kiến Nặn Đất (bốn tay, bình đất biết cười, tạ đất sét)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, INK = '#2b2140';
  const RB = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#6a7be8', '#b47cf0'];

  // ---------- dáng: tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên. k: tay vươn dài thêm
  const aim = (j, x, y, z, k = 1) => { j.rotation.x = Math.atan2(-z, -y); j.rotation.z = Math.asin(x / Math.hypot(x, y, z)); j.scale.y = k; };
  const dau = (v, x, y, z) => { const r = v.J.head.rotation; r.x = x; r.y = y; r.z = z; };
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k), muot = (a, b, x) => { x = Math.min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const nham = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                 // nhắm mắt

  // ---------- hình ít tam giác: B = cầu (q: số múi, số tầng), N = chóp hở đáy, V = vòng mảnh, Q = thanh tròn nối hai điểm bất kỳ
  const unit = {}, U = (k, f) => unit[k] || (unit[k] = f(window.THREE));
  const B = (p, x, y, z, r, c, q = [6, 4], o = {}) => p.raw(U('b' + q, T => new T.SphereGeometry(1, q[0], q[1])), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const N = (p, x, y, z, r, h, c, seg, o = {}) => p.cone(x, y, z, r, h, c, { seg, open: true, ...o });
  const V = (p, x, y, z, r, k, c, seg, o = {}) => p.raw(U('v' + (k / r).toFixed(2) + seg + (o.a || ''), T => new T.TorusGeometry(1, k / r, 3, seg, o.a || PI * 2)), x, y, z, r, r, r, c, o);
  const Q = (p, a, b, r, c, seg = 5, r2) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], L = Math.hypot(x, y, z); return p.cyl(a[0], a[1], a[2], r, L, c, { seg, open: true, r2: r2 == null ? r : r2, rx: Math.atan2(z, y), rz: -Math.asin(x / L) }); };
  const T8 = (p, x, y, z, r, c, o = {}) => p.raw(U('t8', T => new T.CircleGeometry(1, 8).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...o });
  const ve = (to, x, y, z, f) => { const p = new C.Paint(); f(p); const m = p.mesh(); m.position.set(x, y, z); to.add(m); return m; };
  const LAM = {};                                                          // id: { dung(v, n): gắn đồ nghề, nhip(v, n, dt, lam): mỗi hình }

  // ==================== Bạn Tắc Kè: AO là màu mốc, chỗ nào tô AO thì đổi màu theo áo
  const DA = '#5fe0bf', DAM = '#35bd9c', KEM = '#fff0c2', AO = '#ff9e44';
  const doiMau = (v, c) => { v.dich = c; };
  const bayMau = (v, t, s) => doiMau(v, Math.floor(t / s) % 7);
  LAM.nart1 = {
    dung(v) {
      const T = window.THREE, J = v.J;
      // cọ to: cán chỉ ra trước khi tay buông
      v.co = ve(J.armR, 0, -.7, 0, p => { Q(p, [0, 0, -.35], [0, 0, .72], .05, '#ffd23f', 5, .075); Q(p, [0, 0, .7], [0, 0, .94], .1, '#d5dfeb', 6, .13); B(p, 0, 0, 1.08, .17, AO, [6, 4], { sz: 1.15 }); N(p, 0, 0, 1.15, .14, .28, AO, 6, { rx: PI / 2 }); });
      v.xo = ve(J.armL, 0, -.7, 0, p => { V(p, 0, -.18, 0, .2, .02, '#8a97ab', 4, { a: PI }); p.cyl(0, -.5, 0, .16, .32, '#e3eaf3', { r2: .21, seg: 8, open: true }); p.cyl(0, -.2, 0, .225, .05, AO, { seg: 8, open: true }); T8(p, 0, -.15, 0, .225, AO); N(p, .06, -.2, .2, .045, .2, AO, 4, { rx: PI }); });
      // tìm mọi đỉnh đang tô màu mốc, nhớ độ đậm nhạt
      const m = new T.Color(AO); v.mau = RB.map(c => new T.Color(c)); v.mau.push(new T.Color('#379a3c')); v.gio = m.clone(); v.dich = 4; v.ao = [];
      v.g.traverse(o => { const a = o.geometry && o.geometry.attributes.color; if (!a) return; const id = [], sh = []; for (let i = 0; i < a.count; i++) { const s = a.getX(i) / m.r; if (s > .8 && s < 1.02 && abs(a.getY(i) / m.g - s) < .015 && abs(a.getZ(i) / m.b - s) < .03) { id.push(i); sh.push(s); } } if (id.length) v.ao.push({ a, id, sh }); });
    },
    nhip(v, n, dt, lam) {
      const J = v.J, c = v.gio, d = v.mau[v.dich];
      if (!lam) { v.co.rotation.x = n.talking ? .3 : -.42; if (!n.talking) { J.armL.rotation.z = max(J.armL.rotation.z, .34); J.armL.rotation.x *= .5; } }
      v.xo.quaternion.copy(J.armL.quaternion).invert();                   // xô luôn đứng thẳng
      if (abs(c.r - d.r) + abs(c.g - d.g) + abs(c.b - d.b) > .004) { c.lerp(d, 1 - Math.exp(-dt * 5)); for (const k of v.ao) { const { a, id, sh } = k; for (let i = 0; i < id.length; i++) a.setXYZ(id[i], c.r * sh[i], c.g * sh[i], c.b * sh[i]); a.needsUpdate = true; } }
    },
  };
  // quét sơn lên tường: cọ đưa lên xuống, người nhún theo
  const quetTuong = (v, t) => { v.lam = 1; const J = v.J, u = nhip(t, 3.4), k = sin(t * .8); bayMau(v, t, 2.4); aim(J.armR, -.1 + k * .3, em(-.35, .85, u), .8); v.co.rotation.x = em(1.1, 1.35, u); aim(J.armL, .42, -.62, .1); dau(v, em(.08, -.22, u), -.15 - k * .15, 0); J.body.rotation.y = k * .12; v.g.position.y = u * .1; };
  // chấm chấm lên tranh, rồi ngả người ngắm
  const chamTranh = (v, t) => { v.lam = 1; const J = v.J, q = t % 6, w = muot(3.8, 4.3, q) * (1 - muot(5.6, 6, q)), h = max(0, sin(t * 7)) * (1 - w); doiMau(v, 4); aim(J.armR, em(-.05, -.45, w) + sin(t * 1.3) * .16 * (1 - w), em(.24, .35, w) + sin(t * 2.1) * .14 * (1 - w), .8, 1.1); v.co.rotation.x = em(1.4 - h * .3, .2, w); aim(J.armL, .42, -.62, .1); dau(v, -.06 - w * .1, 0, w * .3); v.g.rotation.x = -.13 * w; };
  // giả làm cái cây: áo xanh lá, đứng một chân, lắc lư như có gió, thỉnh thoảng ngó trộm
  const giaCay = (v, t) => { v.lam = 1; const J = v.J, k = sin(t * 1.4), ngo = muot(.75, .95, sin(t * .7)); doiMau(v, 7); aim(J.armL, .72, .5 + k * .08, .15); aim(J.armR, -.72, .5 - k * .08, .15); v.co.rotation.x = -.35; J.legL.rotation.z = .75; J.legL.rotation.x = -.3; J.body.rotation.z = k * .05; v.g.rotation.z = k * .05; dau(v, 0, ngo * sin(t * 2.6) * .8, -k * .08); if (ngo < .1) nham(v, t); };
  // phồng má thổi chong chóng
  const thoiGio = (v, t) => { v.lam = 1; const J = v.J, q = t % 3.4, h = muot(0, 1.3, q) * (1 - muot(1.5, 1.8, q)), x = muot(1.5, 1.8, q) * (1 - muot(2.8, 3.3, q)); bayMau(v, t, .85); J.body.scale.x = J.body.scale.z = 1 + h * .16; aim(J.armR, -.75, -.5 + h * .2, .05); v.co.rotation.x = -.1; aim(J.armL, .5, -.55, .15); dau(v, -.2 * h + .1 * x, 0, x * sin(t * 26) * .03); v.g.rotation.x = -.12 * h + .16 * x; v.g.position.y = h * .06; };
  C.npc({ id: 'nart1', name: 'Bạn Tắc Kè Đổi Màu', block: 'art', at: [-12.4, -5.2], face: -2.45, areas: ['ve', 'en'], face2: '🦎',
    viec: [{ at: [-12.4, -5.2], face: -2.45, anim: quetTuong, s: 14, bong: '🖌️' }, { at: [-4.05, -1.45], face: -2.66, anim: chamTranh, s: 15, bong: '🌼' }, { at: [12.7, -.2], face: 2.2, anim: thoiGio, s: 11, bong: '🌬️' }, { at: [12.7, 2.8], face: -.1, anim: giaCay, s: 12, bong: '🌳' }],
    hello: ['Tắc kè! Cậu chớp mắt một cái là áo tớ đổi màu!', 'Tớ giả làm cái cây, chú Khỉ Lem tìm mãi không ra!', 'Hôm qua tớ hắt xì một cái, áo thành bảy màu luôn!', 'Tớ vẽ Cô Công, mới vẽ cái đuôi đã hết sạch sơn!', 'Chú Kiến nặn bình, tớ tô cho bình cái miệng cười toe.'],
    helloEn: [EN('Look! My shirt can change!'), EN('I love red, blue and green!'), EN('Shh! I am a tree!'), EN('Splash! I love to paint!')],
    look: { kind: 'frog', color: DA, top: AO, bottom: '#3d4f96', shoes: DAM, s: .98,
      extraHead(p) {
        // mào cao sau gáy, gai lưng
        N(p, 0, .72, -.2, .5, .95, DA, 8, { rx: -.42 }); for (const [y, z, r] of [[1.42, -.28, .1], [1.2, -.56, .1], [.9, -.66, .1], [.6, -.68, .09]]) B(p, 0, y, z, r, AO, [4, 3], { sy: 1.3 });
        // mắt lồi: vành vàng quanh mắt
        for (const s of [-1, 1]) { B(p, s * .32, 1.0, -.02, .27, DA, [6, 4]); V(p, s * .3, 1.09, .13, .16, .035, '#ffd23f', 6); }
        // mõm rộng, miệng cười, lỗ mũi, má
        B(p, 0, .4, .36, .5, DA, [9, 5], { sy: .56, sz: .78 }); B(p, 0, .27, .37, .46, KEM, [8, 4], { sy: .42, sz: .8 }); V(p, 0, .47, .725, .23, .025, '#a8434f', 6, { a: PI, rz: PI, rx: .25 });
        for (const s of [-1, 1]) { B(p, s * .1, .58, .69, .03, INK, [3, 2]); B(p, s * .4, .4, .6, .09, '#ff9fb2', [5, 3], { sz: .5, ry: s * .6 }); }
        // đốm trên đầu
        for (const [a, b, r] of [[1.35, .25, .1], [-1.35, .2, .11], [1.9, -.15, .09], [-1.95, -.2, .09], [2.6, -.35, .1]]) B(p, sin(a) * cos(b) * .6, .56 + sin(b) * .57, cos(a) * cos(b) * .6, r, AO, [4, 3], { ry: a, sz: .5 });
      },
      extraBody(p) {
        // túi yếm to cắm cọ, bút
        p.box(0, .74, .44, .52, .4, .12, '#fffaf0'); for (const [x, h, c] of [[-.15, .3, RB[0]], [0, .38, RB[2]], [.15, .27, RB[4]]]) { p.cyl(x, 1.0, .44, .035, h, '#c98a4b', { seg: 3, open: true }); B(p, x, 1.03 + h, .44, .06, c, [4, 3], { sy: 1.6 }); }
        p.cyl(0, .58, 0, .53, .09, '#6b4a35', { seg: 9, open: true, r2: .52 });
        // đuôi cuộn tròn như kẹo mút, ló ra bên hông, sọc theo màu áo
        const T = p.T, P = [[0, .62, -.38], [.25, .42, -.72], [.72, .4, -.86]].map(a => new T.Vector3(...a)); for (let i = 0; i < 11; i++) { const a = -1.4 + i * .82, r = .52 - i * .042; P.push(new T.Vector3(1.0 + cos(a) * r, .95 + sin(a) * r, -.86 + i * .012)); }
        const cv = new T.CatmullRomCurve3(P); p.raw(new T.TubeGeometry(cv, 22, .105, 4), 0, 0, 0, 1, 1, 1, DA, { flat: 1 });
        for (let i = 0; i < 5; i++) { const a = cv.getPointAt(.2 + i * .15), b = cv.getPointAt(.24 + i * .15); Q(p, [a.x, a.y, a.z], [b.x, b.y, b.z], .122, AO, 4); }
      } } });

  // ==================== Cô Công
  const XANH = '#2f6be0', DAMX = '#1f4fb8', VANG = '#ffc63d', HONG = '#ff5f9e', SO = 9;
  const long = p => {                                                     // một lông đuôi: mặt trước đủ mắt lông, mặt sau gọn hơn, gốc ở (0, 0), dài chừng 2
    const f = (x, y, z, rx, ry, c, n, m = 1) => { for (let s = 0; s < m; s++) p.raw(U('d' + n, T => new T.CircleGeometry(1, n)), x, y, s ? -z : z, rx, ry, 1, c, { flat: 1, ry: s * PI }); };
    f(0, .98, .004, .24, 1.0, '#1fae86', 6, 2); f(0, .9, .012, .035, .9, '#bff06a', 3); f(0, 1.62, .02, .35, .41, '#37d6a0', 8, 2); f(0, 1.6, .028, .265, .31, VANG, 6, 2); f(0, 1.57, .036, .185, .21, '#22c7e8', 6); f(0, 1.54, .044, .115, .13, '#3a2fa0', 5);
  };
  LAM.nart2 = {
    dung(v) {
      const T = window.THREE, m = new T.InstancedMesh(ve(new T.Group(), 0, 0, 0, long).children[0].geometry, C.mat(), SO); m.frustumCulled = false; m.position.set(0, .72, -.5); m.rotation.order = 'XYZ'; v.g.add(m); v.duoi = m; v.xoe = v.xoeT = .3; v.cu = -1; v.o = new T.Object3D(); v.dung = new T.Quaternion().setFromEuler(new T.Euler(-1.15, .5, 0, 'ZYX')).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, 0, Math.PI)));   // gương luôn chếch lên, ngả ra ngoài mặt
      const c = new T.Color(); for (let i = 0; i < SO; i++) m.setColorAt(i, c.set(i % 2 ? '#ffffff' : '#dfe8ff'));
      v.guong = ve(v.J.armL, 0, -.7, 0, p => { Q(p, [0, 0, -.12], [0, 0, .3], .05, VANG, 5); p.cyl(0, -.035, .62, .34, .07, VANG, { seg: 10 }); for (const s of [0, 1]) p.raw(U('d8', K => new K.CircleGeometry(1, 8)), 0, s ? -.042 : .042, .62, .27, .27, 1, s ? HONG : '#c9f1ff', { flat: 1, rx: s ? PI / 2 : -PI / 2 }); B(p, 0, 0, 1.0, .075, HONG, [4, 2]); });
    },
    nhip(v, n, dt, lam) {
      if (!lam) v.xoeT = n.talking ? 1 : .3; if (lam !== 1) { v.guong.quaternion.copy(v.J.armL.quaternion).invert().multiply(v.dung); } else v.guong.rotation.y = v.guong.rotation.z = 0;
      v.xoe += (v.xoeT - v.xoe) * (1 - Math.exp(-dt * 4)); const x = v.xoe + (v.rung || 0); v.rung = 0; v.duoi.rotation.x = em(-.62, -.13, Math.min(1, v.xoe));
      if (abs(x - v.cu) < .0015) return; v.cu = x;
      for (let i = 0; i < SO; i++) { const k = i - (SO - 1) / 2; v.o.position.set(k * .035, 0, -.02 * (i % 2) - abs(k) * .012); v.o.rotation.z = -k * .35 * x; v.o.scale.setScalar(1.06 - abs(k) * .022); v.o.updateMatrix(); v.duoi.setMatrixAt(i, v.o.matrix); } v.duoi.instanceMatrix.needsUpdate = true;
    },
  };
  const rungDuoi = (v, t) => { v.rung = sin(t * 17) * .012; };
  // đi catwalk tại chỗ: xoè đuôi, đổi ba dáng
  const taoDang = (v, t) => {
    v.lam = 2; const J = v.J, q = (t / 2.6) % 3, i = Math.floor(q), u = muot(0, .25, q - i), k = i === 0 ? 1 : i === 1 ? 2 : 3; v.xoeT = 1; rungDuoi(v, t);
    if (k === 1) { aim(J.armR, em(-.4, -.75, u), em(-.3, .75, u), .2); aim(J.armL, .6, -.42, .1); dau(v, -.1 * u, .35 * u, .12 * u); J.body.rotation.z = -.1 * u; J.legR.rotation.z = -.25 * u; }
    if (k === 2) { aim(J.armR, em(-.75, -.6, u), em(.75, -.42, u), .1); aim(J.armL, em(.6, .75, u), em(-.42, .75, u), .2); dau(v, -.1 * u, -.35 * u, -.12 * u); J.body.rotation.z = .1 * u; J.legL.rotation.z = .25 * u; }
    if (k === 3) { aim(J.armR, em(-.6, -.35, u), em(-.42, -.3, u), em(.1, .6, u)); aim(J.armL, em(.75, .8, u), em(.75, .3, u), .1); dau(v, .12 * u, 0, sin(t * 2) * .1); J.body.rotation.y = sin(t * 2.4) * .22; v.g.position.y = abs(sin(t * 2.4)) * .05; }
  };
  // làm mẫu: đứng im như tượng, rồi ngứa mũi, hắt xì, đuôi xoè bung
  const lamMau = (v, t) => {
    v.lam = 2; const J = v.J, q = t % 8, a = muot(4.2, 6.2, q) * (1 - muot(6.25, 6.4, q)), x = muot(6.3, 6.42, q) * (1 - muot(6.6, 7.2, q));
    aim(J.armR, -.62, -.42, .1); aim(J.armL, .5, .72, .3); J.legR.rotation.z = -.22; v.xoeT = .82; v.rung = x * .3 + a * sin(t * 24) * .015;
    dau(v, -.05 - a * .3 + x * .5, .25 * (1 - x), .1 + a * sin(t * 22) * .03); v.g.rotation.x = -.08 * a + .14 * x; v.g.position.y = x * .16; if (x > .2 || a > .7) nham(v, t);
  };
  // soi gương, chải mào
  const soiGuong = (v, t) => { v.lam = 1; const J = v.J, k = sin(t * 1.3); v.xoeT = .5; aim(J.armL, .1, -.06, .8, 1.45); v.guong.rotation.x = .12; aim(J.armR, -.35, .8 + sin(t * 4) * .1, .25 + cos(t * 4) * .14, 1.25); dau(v, .04, .12 + k * .22, k * .16); J.body.rotation.y = k * .06; };
  // cúi chào khán giả
  const chao = (v, t) => { v.lam = 2; const J = v.J, u = nhip(t, 1.3); v.xoeT = 1; rungDuoi(v, t); aim(J.armR, em(-.7, -.1, u), em(.35, -.4, u), em(.25, .62, u)); aim(J.armL, .78, em(.2, .02, u), -.1); v.g.rotation.x = u * .26; dau(v, u * .22, 0, 0); J.legR.rotation.x = u * .35; if (u > .75) nham(v, t); };
  C.npc({ id: 'nart2', name: 'Cô Công Người Mẫu', block: 'art', at: [0, 16.4], face: 0, areas: ['tv', 'kn'], face2: '🦚',
    viec: [{ at: [0, 16.4], face: 0, anim: taoDang, s: 16, bong: '📸' }, { at: [2.7, -1.7], face: .2, anim: soiGuong, s: 12, bong: '🪞' }, { at: [12.5, 13], face: -.3, anim: chao, s: 11, bong: '👏' }, { at: [5, -1.5], face: 0, anim: lamMau, s: 16, bong: '🤫' }],
    hello: ['Khoan, khoan! Để cô xoè đuôi đã. Rồi, con nhìn đi!', 'Đứng yên làm mẫu khó lắm, mũi cô cứ ngứa hoài!', 'Đuôi cô to quá, đi qua cửa xưởng là bị kẹt.', 'Chú Kiến nặn tượng cô, mà cái mỏ to như quả chuối!', 'Bạn Tắc Kè vẽ cô đẹp lắm, chỉ quên mỗi hai cái chân.'],
    helloEn: [EN('Hello! I am Miss Peacock!'), EN('Look at my big tail!'), EN('One, two, three, pose!'), EN('Shh! I am standing still.')],
    look: { kind: 'duck', color: XANH, top: HONG, bottom: HONG, sleeve: XANH, shoes: VANG, s: 1.1,
      extraHead(p) {
        // mỏ nhọn vàng, mảng trắng quanh mắt, mi cong, má
        B(p, 0, .47, .62, .22, VANG, [6, 4], { sy: .72, sz: 1.1 }); N(p, 0, .49, .74, .13, .34, VANG, 6, { rx: PI / 2 + .3 });
        for (const s of [-1, 1]) { B(p, s * .23, .63, .42, .2, '#ffffff', [7, 4], { sy: 1.1, sx: .95 }); V(p, s * .23, .66, .565, .15, .03, '#8f5ae0', 4, { a: PI }); for (let i = 0; i < 3; i++) N(p, s * (.31 + i * .05), .74 - i * .055, .57 - i * .015, .026, .17, INK, 3, { rz: -s * (.45 + i * .35) }); }
        // mào năm sợi
        for (let i = -2; i < 3; i++) { const a = i * .3, x = sin(a), y = cos(a); Q(p, [x * .3, 1.02, -.05], [x * .78, 1.02 + y * .42, -.05], .02, '#17b8a0', 3); B(p, x * .84, 1.06 + y * .48, -.05, .09, i % 2 ? '#37d6a0' : VANG, [4, 3], { sy: 1.25 }); }
      },
      extraBody(p) {
        // váy xoè hai tầng viền vàng, thắt lưng, chuỗi ngọc
        p.cyl(0, .36, 0, .78, .3, '#ff8fbd', { seg: 10, r2: .62, open: true }); p.cyl(0, .55, 0, .68, .38, HONG, { seg: 10, r2: .44, open: true }); p.cyl(0, .54, 0, .695, .07, VANG, { seg: 10, r2: .675, open: true }); p.cyl(0, .9, 0, .47, .1, VANG, { seg: 10, r2: .455, open: true });
        for (let i = -2; i < 3; i++) B(p, sin(i * .42) * .4, 1.42 - cos(i * .42) * .1, cos(i * .42) * .42, .08, '#ffffff', [4, 3]); B(p, 0, 1.2, .45, .1, '#37d6a0', [5, 3], { sz: .6 });
        B(p, 0, .82, -.42, .34, DAMX, [5, 3]);
      } } });

  // ==================== Chú Kiến
  const NAU = '#b04a33', NAU2 = '#8c3524', DAT = '#dd8450', DAT2 = '#c26a3a', GO = '#d79a5b';
  LAM.nart3 = {
    dung(v) {
      const J = v.J, g = v.g;
      for (const k of ['armL', 'armR']) ve(J[k], 0, 0, 0, p => { B(p, 0, -.24, 0, .2, NAU, [6, 4], { sy: 1.1 }); p.cyl(0, -.56, 0, .15, .08, '#ffd23f', { seg: 6, open: true }); B(p, 0, -.72, 0, .235, DAT, [6, 4]); });
      for (const s of [-1, 1]) J[s < 0 ? 'giuaR' : 'giuaL'] = ve(g, s * .4, 1.04, .1, p => { p.cyl(0, -.58, 0, .085, .58, NAU, { seg: 5, r2: .1, open: true }); B(p, 0, -.62, 0, .13, DAT, [5, 3]); });
      // bình đất biết cười, gốc ở đáy
      v.binh = ve(g, 0, .7, .78, p => { p.cyl(0, 0, 0, .19, .25, DAT, { seg: 8, r2: .33, open: true }); p.cyl(0, .25, 0, .33, .2, DAT, { seg: 8, r2: .2, open: true }); p.cyl(0, .45, 0, .2, .12, DAT, { seg: 8, r2: .27, open: true }); V(p, 0, .57, 0, .25, .035, DAT2, 6, { rx: PI / 2 }); T8(p, 0, .56, 0, .24, '#8a4526'); for (const s of [-1, 1]) { B(p, s * .1, .3, .3, .045, INK, [4, 2], { sy: 1.3 }); V(p, s * .3, .36, 0, .12, .035, DAT2, 4, { a: PI, rz: -s * PI / 2 }); } V(p, 0, .24, .315, .08, .018, '#fff0dc', 4, { a: PI, rz: PI }); });
      v.ban = ve(g, 0, 0, .78, p => { p.cyl(0, 0, 0, .4, .16, '#8a5a34', { seg: 6, open: true, r2: .19 }); p.cyl(0, .1, 0, .2, .48, '#a5682f', { seg: 6, open: true }); p.cyl(0, .56, 0, .46, .09, GO, { seg: 9, open: true }); T8(p, 0, .65, 0, .46, '#f0c07a'); });      // bàn xoay gỗ, cũng là chỗ nện đất
      v.cuc = ve(g, 0, .64, .78, p => { B(p, 0, .14, 0, .34, DAT, [7, 4], { sy: .8 }); });
      v.ta = ve(g, 0, 1.5, .5, p => { p.cyl(-1.25, 0, 0, .055, 2.5, GO, { seg: 5, rz: -PI / 2, open: true }); for (const s of [-1, 1]) { B(p, s * 1.3, 0, 0, .42, DAT, [6, 4]); } });
    },
    nhip(v, n, dt, lam) {
      const J = v.J; if (lam) return;                                     // đi bộ, trò chuyện: hai tay giữa ôm bình trước bụng, tay trên rảnh
      bay(v, 0); v.binh.position.set(0, .72, .74); v.binh.rotation.set(0, 0, 0); v.binh.scale.setScalar(1); om(J); J.armL.scale.y = J.armR.scale.y = 1;
    },
  };
  const bay = (v, k) => { v.ban.visible = k === 1 || k === 3; v.ta.visible = k === 2; v.cuc.visible = k === 3; };
  const om = J => { aim(J.giuaL, -.08, -.08, .56); aim(J.giuaR, .08, -.08, .56); };
  const deBinh = v => { v.binh.position.set(1.0, 0, .25); v.binh.rotation.set(0, .3, 0); v.binh.scale.setScalar(1); };
  // bàn xoay: bốn tay vuốt bình, bình cao lên thấp xuống
  const xoayBinh = (v, t) => { v.lam = 3; bay(v, 1); const J = v.J, u = nhip(t, 1.5), h = em(.85, 1.25, u); v.binh.position.set(0, .68, .78); v.binh.rotation.set(0, t * 3.2, 0); v.binh.scale.set(1.12 - u * .14, h, 1.12 - u * .14); v.ban.rotation.y = t * 3.2; aim(J.armL, -.2, em(-.42, -.1, u), .62); aim(J.armR, .2, em(-.42, -.1, u), .62); aim(J.giuaL, -.1, -.3 + u * .12, .5); aim(J.giuaR, .1, -.3 + u * .12, .5); dau(v, .2 - u * .08, sin(t * .9) * .12, sin(t * 1.5) * .07); };
  // nâng tạ đất sét: gồng, đẩy lên, rung rung, hạ xuống
  const nangTa = (v, t) => { v.lam = 3; bay(v, 2); deBinh(v); const J = v.J, q = t % 5, u = muot(.8, 1.7, q) * (1 - muot(3.6, 4.5, q)), r = u > .9 ? sin(t * 30) * .012 : 0, y = em(1.22, 2.8, u) + r, z = em(.85, .62, u) + sin(u * PI) * .4; v.ta.position.set(0, y, z); v.ta.rotation.z = r * 2; const k = Math.hypot(.4, y - 1.42, z) / .72; aim(J.armL, .4, y - 1.42, z, k); aim(J.armR, -.4, y - 1.42, z, k); aim(J.giuaL, .38, -.46, -.02); aim(J.giuaR, -.38, -.46, -.02); dau(v, em(.1, -.16, u), 0, r * 3); J.legL.rotation.z = .2; J.legR.rotation.z = -.2; v.g.position.y = -.03 * (1 - u) * nhip(t, 6); };
  // nện đất: hai nắm tay thay nhau, cục đất bẹp ra rồi phồng lên
  const nenDat = (v, t) => { v.lam = 3; bay(v, 3); deBinh(v); v.ban.rotation.y = 0; const J = v.J, s = sin(t * 6), l = max(0, s), r = max(0, -s), d = 1 - Math.pow(abs(s), .7); aim(J.armL, -.22, em(-.4, .45, l), .72, 1.06); aim(J.armR, .22, em(-.4, .45, r), .72, 1.06); v.cuc.scale.set(1 + d * .16, 1 - d * .34, 1 + d * .16); v.cuc.rotation.y = Math.floor(t * 6 / PI) * .5; aim(J.giuaL, .4, -.45, .1); aim(J.giuaR, -.4, -.45, .1); J.body.rotation.y = s * .14; dau(v, .2, s * .08, 0); v.g.rotation.x = .06; };
  // khoe bình: bình ngồi trên lòng bàn tay, tay kia chỉ, hai tay giữa vỗ
  const khoeBinh = (v, t) => { v.lam = 3; bay(v, 0); const J = v.J, u = abs(sin(t * 3)), k = nhip(t, 9); aim(J.armR, -.6, .12 + u * .1, .32); v.binh.position.set(-.46 - .6 * 1.02, 1.44 + (.12 + u * .1) * 1.05 + .08, .34); v.binh.rotation.set(0, sin(t * 1.5) * .5, 0); v.binh.scale.setScalar(1.12); aim(J.armL, -.35, .12 + u * .08, .6); aim(J.giuaL, em(.12, -.36, k), -.1, .45); aim(J.giuaR, em(-.12, .36, k), -.1, .45); dau(v, -.05, -.35 + sin(t * 1.5) * .15, .1); v.g.position.y = u * .07; };
  C.npc({ id: 'nart3', name: 'Chú Kiến Nặn Đất', block: 'art', at: [-12.5, 9], face: .5, areas: ['toan', 'so'], face2: '🐜',
    viec: [{ at: [-12.5, 9], face: .55, anim: xoayBinh, s: 16, bong: '🏺' }, { at: [-7.2, 16.2], face: 0, anim: khoeBinh, s: 11, bong: '😍' }, { at: [12, 6], face: -.35, anim: nangTa, s: 15, bong: '💪' }, { at: [12.2, -4.4], face: -.3, anim: nenDat, s: 13, bong: '🤲' }],
    hello: ['Chào con! Chú là Kiến, bé thế thôi mà khoẻ lắm!', 'Chú có bốn tay, tay nào cũng dính đất hết trơn!', 'Chú nặn cái bình, ai nhìn cũng tưởng củ khoai!', 'Cô Công hắt xì một cái, bình của chú méo luôn!', 'Bạn Tắc Kè đứng im, chú tưởng cái cây, suýt tưới nước!'],
    helloEn: [EN('Hello! I am Mister Ant!'), EN('I am small but strong!'), EN('Squish, squish! Soft clay!'), EN('Look! My pot is smiling!')],
    look: { kind: 'duck', color: NAU, top: '#3f9ad6', bottom: '#3d4a78', sleeve: NAU, shoes: '#3a2430', s: 1.04,
      extraHead(p) {
        // mắt to, râu gập khúc, hai càng nhỏ, miệng cười, khăn buộc trán
        for (const s of [-1, 1]) {
          B(p, s * .23, .63, .42, .21, '#ffffff', [7, 4], { sy: 1.12 }); Q(p, [s * .2, 1.05, .12], [s * .44, 1.42, .02], .04, NAU2, 4); Q(p, [s * .44, 1.42, .02], [s * .74, 1.36, .22], .035, NAU2, 4); B(p, s * .77, 1.35, .24, .1, '#ffb52e', [4, 3]);
          N(p, s * .24, .3, .66, .08, .3, NAU2, 4, { rx: 1.5, rz: s * .5 });
        }
        B(p, 0, .45, .6, .27, '#c9604a', [7, 4], { sy: .74, sz: 1.3 }); V(p, 0, .43, .9, .12, .022, '#5a1e16', 5, { a: PI, rz: PI, rx: .25 });
        p.cyl(0, .86, -.03, .585, .15, '#ffd23f', { seg: 10, r2: .5, open: true }); for (const s of [-1, 1]) N(p, s * .06, .9, -.56, .1, .32, '#ffd23f', 4, { rz: PI - s * .5, rx: .5 });
      },
      extraBody(p) {
        // bụng kiến to có vân, eo thắt
        B(p, 0, .78, -.5, .2, NAU2, [4, 3]); B(p, 0, .86, -.98, .52, NAU, [8, 5], { sy: .92, sz: 1.12, rx: .25 }); for (const [z, r] of [[-.82, .5], [-1.12, .505]]) p.cyl(0, .86 + (z + .98) * -.25, z, r, .09, NAU2, { seg: 9, r2: r * .99, open: true, rx: PI / 2 + .25 });
        // tạp dề: dây, vết đất, túi cắm dao gỗ, vòng cắt đất
        p.box(0, .48, .44, .74, .62, .08, '#f3e3c3', { rx: -.04 }); p.box(0, 1.06, .42, .5, .3, .08, '#f3e3c3', { rx: -.12 }); for (const s of [-1, 1]) { p.box(s * .2, 1.3, .38, .08, .26, .05, '#d9bf8f', { rx: -.2 }); B(p, s * .22, .78 + s * .1, .485, .085, DAT, [5, 2], { sz: .3 }); } p.box(0, .55, .5, .5, .22, .06, '#e0c795'); p.cyl(-.14, .62, .54, .035, .34, GO, { seg: 4, open: true }); V(p, .13, .9, .54, .07, .02, '#8f9db5', 5); p.cyl(.13, .62, .54, .025, .22, NAU2, { seg: 3, open: true });
      } } });

  // ---------- gắn đồ nghề lúc phố dựng xong; mỗi hình: thả lỏng khi không làm việc
  let ds = [];
  C.sys({ id: 'dan_art', lines: () => [],
    init() { ds = Object.keys(LAM).map(id => C.who(id)).filter(Boolean); for (const n of ds) { LAM[n.id].dung(n.v, n); LAM[n.id].nhip(n.v, n, 0, 0); } },
    tick(now, dt) { for (const n of ds) { if (!n.g.visible) continue; const v = n.v, lam = v.lam; v.lam = 0; if (!lam) { v.g.rotation.x = v.g.rotation.z = 0; v.J.armR.scale.y = v.J.armL.scale.y = 1; } LAM[n.id].nhip(v, n, dt, lam); } } });
})();


// Cô Heo làm bánh: mũ đầu bếp phồng, tạp dề có túi trái tim, cây cán bột sau lưng
(function () {
  const PI = Math.PI, PINK = '#ff7fa5', WOOD = '#d79a58';
  G.CITY.npc({ id: 'nbakery', name: 'Cô Heo Bông Lan', block: 'bakery', at: [-13.2, 3.6], face: .9, areas: ['toan', 'so'], face2: '🐷',
    hello: ['Chào con! Bánh vừa ra lò, thơm quá!', 'Con giúp cô đếm bánh nhé?', 'Ủn ỉn! Hôm nay mình làm bánh gì nào?'],
    look: { kind: 'pig', top: '#7fd3c0', bottom: '#7fd3c0', sleeve: '#7fd3c0', shoes: '#c9603f',
      extraBody(p) {
        p.cyl(0, .38, 0, .72, .5, '#7fd3c0', { r2: .47, seg: 16 }); p.cyl(0, .36, 0, .74, .1, '#fffaf0', { r2: .72, seg: 16 });
        // tạp dề ôm theo váy và ngực, túi trái tim
        const T = p.T, wrap = (r2, r1, y, h, a, color) => p.raw(new T.CylinderGeometry(r2, r1, h, 9, 1, true, -a, a * 2).translate(0, h / 2, 0), 0, y, 0, 1, 1, 1, color, { flat: 1 });
        wrap(.52, .745, .44, .44, .8, '#fffaf0'); wrap(.445, .52, .86, .4, .62, '#fffaf0'); wrap(.45, .455, 1.22, .06, .64, PINK);
        const tim = new T.Shape(); tim.moveTo(0, -.17); tim.bezierCurveTo(-.32, .06, -.17, .27, 0, .12); tim.bezierCurveTo(.17, .27, .32, .06, 0, -.17);
        p.raw(new T.ExtrudeGeometry(tim, { depth: .05, bevelEnabled: false, curveSegments: 7 }), 0, .66, .655, 1, 1, 1, PINK, { rx: -.42, flat: 1 });
        p.cyl(0, .83, 0, .57, .11, PINK, { r2: .55, seg: 16 });
        // cây cán bột đeo sau lưng
        p.at(0, 1.12, -.52, 0, q => { q.cyl(-.34, -.4, 0, .13, 1, WOOD, { seg: 10, rz: -.7 }); q.cyl(-.52, -.61, 0, .06, 1.55, '#b9774a', { seg: 7, rz: -.7 }); });
        // nơ sau lưng, đuôi xoắn
        for (const s of [-1, 1]) p.cone(s * .3, .84, -.6, .17, .3, PINK, { seg: 7, rz: s * PI / 2 }); p.ball(0, .84, -.6, .1, PINK, { seg: 6 });
        p.ring(0, .6, -.76, .12, .04, '#ff8fab', { seg: 10, ry: .9 });
      },
      extraHead(p) {
        // tai heo nhọn, chóp gập
        for (const s of [-1, 1]) { p.cone(s * .4, .84, .02, .27, .52, '#ffb3c4', { seg: 5, rz: -s * .62 }); p.cone(s * .43, .86, .13, .17, .36, '#ff8fab', { seg: 5, rz: -s * .62 }); }
        // mõm to, hai lỗ mũi, lông mi, bột dính má
        p.ball(0, .475, .6, .225, '#ff8fab', { seg: 12, sy: .72, sz: .8 });
        for (const s of [-1, 1]) { p.ball(s * .075, .49, .765, .042, '#c94f75', { seg: 6, sy: 1.4, sz: .5 }); for (let i = 0; i < 2; i++) p.box(s * (.29 + i * .045), .66 - i * .035, .575, .11, .025, .03, '#2b2140', { rz: s * (.65 - i * .35) }); }
        p.ball(.42, .54, .43, .07, '#ffffff', { seg: 6, sz: .4, sy: .7 });
        // mũ đầu bếp phồng
        p.cyl(0, 1, -.04, .4, .34, '#ffffff', { seg: 14, r2: .43 }); p.cyl(0, 1.03, -.04, .425, .1, PINK, { seg: 14 });
        for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .27, 1.5, -.04 + Math.sin(i * 1.257) * .27, .33, '#ffffff', { seg: 8, sy: .85 }); p.ball(0, 1.64, -.04, .34, '#ffffff', { seg: 9, sy: .75 });
        p.ball(.3, 1.36, .3, .1, '#f2384f', { seg: 7 }); p.cone(.3, 1.43, .3, .07, .07, '#4fae49', { seg: 5 });
      } } });
})();


// Ba người dân khu Tiệm Bánh: Bạn Sóc Nếm Bánh (má phồng, bánh quy cắn dở), Chú Gấu Giao Bánh (chồng hộp cao ngất), Bà Nhím Áo Len (vừa đan vừa chờ bánh chín)
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, sqrt = Math.sqrt;
  const PINK = '#ff8fb0', CREAM = '#fff6e6', CHOCO = '#7d4a2f', MINT = '#8fdcc4', GOLD = '#ffd23f', RED = '#f2384f', WHITE = '#ffffff', WOOD = '#c98a4b';
  const cl = v => Math.max(0, Math.min(1, v)), ss = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, u) => a + (b - a) * u;
  // hình nhẹ (khung có ít tam giác cho mỗi người): cầu thưa, chấm dẹt hướng nam, gai bốn mặt, vòng mảnh, nửa cầu, ô chữ nhật
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const orb = (p, x, y, z, r, c, o = {}) => { const a = o.a || 5, b = o.b || 3; return p.raw(own('orb' + a + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o); };
  const dia = (p, x, y, z, r, c, o = {}) => p.raw(own('dia' + (o.n || 5), T => new T.CircleGeometry(1, o.n || 5)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const o4 = (p, x, y, z, w, h, c, o = {}) => p.raw(own('o4', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const nua = (p, x, y, z, r, c, o = {}) => p.raw(own('nua', T => new T.SphereGeometry(1, 10, 3, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * (o.sy || 1), r, c, o);
  const vong = (p, x, y, z, r, k, c, n, o = {}) => p.raw(own('vong' + n + (k / r).toFixed(2), T => new T.TorusGeometry(1, k / r, 3, n)), x, y, z, r, r, r, c, o);
  const chop = T => { const g = new T.BufferGeometry(), P = [], N = []; for (let i = 0; i < 4; i++) { const a = i * PI / 2, b = a + PI / 2; P.push(sin(a), 0, cos(a), sin(b), 0, cos(b), 0, 1, 0); N.push(sin(a), .3, cos(a), sin(b), .3, cos(b), sin(a + PI / 4), .6, cos(a + PI / 4)); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g; };
  const nem = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], n = Math.hypot(x, y, z); return [n, { rz: -Math.asin(x / n), rx: Math.atan2(z, y) }]; };
  const gai = (p, a, b, r, c) => { const [n, o] = nem(a, b); p.raw(own('chop', chop), a[0], a[1], a[2], r, n, r, c, o); };
  const rod = (p, a, b, r, c, seg = 3) => { const [n, o] = nem(a, b); p.cyl(a[0], a[1], a[2], r, n, c, { seg, open: 1, ...o }); };      // thanh mảnh nối hai điểm
  const cupcake = (p, x, y, z, s, c, top = 1) => { p.cyl(x, y, z, .3 * s, .4 * s, '#e2a457', { r2: .42 * s, seg: 6, open: 1 }); orb(p, x, y + .5 * s, z, .47 * s, c, { a: 6, sy: .62 }); p.raw(own('chop', chop), x, y + .62 * s, z, .33 * s, .5 * s, .33 * s, c); if (top) orb(p, x, y + 1.05 * s, z, .15 * s, RED, { a: 4, b: 2 }); };

  // ==================== khớp và đồ nghề ====================
  // Đồ nghề là các p.part trong thân: lúc đi bộ ở chỗ gọn (rest), lúc làm việc thì hàm anim đặt vào tay.
  const kit = v => v.dan2 || (v.dan2 = { P: v.J.body.children.filter(c => c.isGroup), L: v.J.head.children.find(c => c.isGroup), t0: 0, last: -9, e: 0, H: { x: 0, y: 0, z: 0 } });
  // tay (s: 1 trái, -1 phải) chỉ về điểm (x, y, z) trong hệ thân; e: 0 = dáng cũ, 1 = tới đích. Trả về chỗ bàn tay
  const hand = (v, k, s, x, y, z, e = k.e) => {
    const A = s > 0 ? v.J.armL : v.J.armR, a = x - s * .46, b = y - 1.42, n = sqrt(a * a + b * b + z * z) || 1; A.rotation.z = mix(A.rotation.z, Math.asin(a / n), e); A.rotation.x = mix(A.rotation.x, Math.atan2(-z, -b), e); return tay(v, k, s);
  };
  const tay = (v, k, s) => { const r = (s > 0 ? v.J.armL : v.J.armR).rotation, H = k.H, c = cos(r.z) * .7; H.x = s * .46 + sin(r.z) * .7; H.y = 1.42 - c * cos(r.x); H.z = -c * sin(r.x); return H; };
  const put = (g, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { g.visible = s > .02; g.position.set(x, y, z); g.rotation.set(rx, ry, rz); g.scale.setScalar(Math.max(.02, s)); };
  const act = f => (v, t) => { const k = kit(v), now = C.now || 0; if (now - k.last > .3) k.t0 = now; k.last = now; k.e = ss((now - k.t0) / .55); if (k.L) k.L.visible = false; v.g.rotation.x = v.g.position.z = 0; f(v, t, k, k.P, k.e); };
  const REST = {
    nbakery1(v, k, P) { const H = hand(v, k, -1, -.62, 1.18, .62, 1); put(P[0], H.x, H.y + .1, H.z + .16, -.15); P[1].visible = P[2].visible = false; },
    nbakery2(v, k, P, t) { put(P[0], 0, .86, -1.06, 0, 0, sin(t * 2.3) * .025); P[1].visible = P[2].visible = P[3].visible = false; },
    nbakery3(v, k, P) { const H = hand(v, k, -1, -.95, 1.08, .55, 1); put(P[0], H.x, H.y - .06, H.z); P[1].visible = P[2].visible = P[3].visible = false; },
  };
  C.sys({ id: 'dan_bakery2', tick(now) { for (const id in REST) { const n = C.who(id); if (!n || !n.g.visible) continue; const k = kit(n.v); if (now - k.last < .12) continue; n.v.g.rotation.x = n.v.g.position.z = 0; if (k.L) k.L.visible = false; REST[id](n.v, k, k.P, now); } } });

  // ==================== 1. Bạn Sóc Nếm Bánh ====================
  const FUR = '#b8622f', FUR2 = '#8f4722', TIP = '#ffe3bd';
  const cookie = q => {
    const T = q.T, s = new T.Shape(), bx = .27, by = .27;
    for (let i = 0; i < 18; i++) { const a = i * PI / 9; let x = cos(a) * .4, y = sin(a) * .4; const d = Math.hypot(x - bx, y - by); if (d < .22) { const w = Math.atan2(y * .4 - by, x * .4 - bx) + (a - PI / 4) * -.9; x = bx + cos(w) * .22; y = by + sin(w) * .22; } s[i ? 'lineTo' : 'moveTo'](x, y); }
    q.raw(new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), 0, 0, 0, 1, 1, 1, '#dfa055', { flat: 1 });
    for (const [x, y] of [[-.2, .2], [.02, .06], [-.22, -.1], [.18, -.14], [-.02, -.27]]) dia(q, x, y, .112, .075, CHOCO);
  };
  const nhai = act((v, t, k, P, e) => {                                       // nhón chân nhìn tủ bánh, gặm bánh quy, xoa bụng
    const u = (t % 4.6) / 4.6, m = ss(u * 7) * (1 - ss((u - .6) * 7)), J = v.J, nib = m * sin(t * 15); const H = hand(v, k, -1, mix(-.55, -.12, m), mix(1.15, 1.72, m), .66);
    put(P[0], H.x, H.y + .06, H.z + .2 + m * .12, 0, 0, m * .5); hand(v, k, 1, .12 + sin(t * 6) * .1 * (1 - m), .95 + cos(t * 6) * .08 * (1 - m), .62); P[1].visible = P[2].visible = false;
    J.head.rotation.x = nib * .05 * e + (1 - m) * -.12 * e; J.head.rotation.z = sin(t * 2) * .06; v.g.position.y = abs(sin(t * 3)) * .09 * (1 - m) * e;
  });
  const bot = act((v, t, k, P, e) => {                                        // thò tay vào bao bột, bột bay mù, hắt xì
    const u = (t % 4.2) / 4.2, J = v.J, dig = u < .5 ? 1 : 0, up = ss((u - .48) * 9) * (1 - ss((u - .88) * 9)), d = sin(t * 11) * .12 * dig;
    hand(v, k, 1, mix(.2, .3, up), mix(1.5 + d, 1.95, up), .7); hand(v, k, -1, mix(-.2, -.3, up), mix(1.5 - d, 1.95, up), .7); v.g.rotation.x = .24 * (1 - up) * e; v.g.position.z = .3 * e; P[0].visible = P[2].visible = false;
    const c = cl((u - .55) / .4); put(P[1], 0, 1.9 + c * .75, 1.02 + c * .2, 0, t * .4, 0, e * sqrt(sin(c * PI)) * 1.6); const hx = u > .52 && u < .66 ? -.3 * sin((u - .52) / .14 * PI) : u >= .66 && u < .8 ? .3 * sin((u - .66) / .14 * PI) : .12 * dig; J.head.rotation.x = hx * e; J.head.rotation.y *= 1 - e; v.g.position.y = u > .66 && u < .78 ? sin((u - .66) / .12 * PI) * .14 * e : 0;
  });
  const chong = act((v, t, k, P, e) => {                                      // nhìn khay bánh xoay tới chóng mặt
    const J = v.J, a = t * 2.4; J.head.rotation.y = sin(a) * .42 * e; J.head.rotation.x = cos(a) * .16 * e; J.head.rotation.z = sin(a + 1) * .2 * e; J.body.rotation.z = sin(a) * .09 * e;
    const H = hand(v, k, -1, -.75, 1.25 + sin(a) * .12, .6); put(P[0], H.x, H.y + .1, H.z + .18, 0, 0, sin(a) * .25); hand(v, k, 1, .95, 1.5 + cos(a) * .25, .4); P[1].visible = P[2].visible = false;
  });
  const kem = act((v, t, k, P, e) => {                                        // xúc trộm kem trên bánh, đưa lên miệng, ngó quanh
    const u = (t % 4) / 4, m = ss((u - .3) * 7) * (1 - ss((u - .82) * 7)), J = v.J, H = hand(v, k, -1, mix(-.34, -.36, m), mix(1.1, 1.38, m), .7); put(P[2], H.x, H.y, H.z + .1, mix(1.15 + sin(t * 9) * .14 * (1 - m), .08, m), 0, mix(-.1, -.68, m), e); P[0].visible = P[1].visible = false;
    hand(v, k, 1, .2, .98, .62); J.head.rotation.x = (m * sin(t * 13) * .05 + (1 - m) * .14) * e; J.head.rotation.y = (u > .86 || u < .12 ? sin(t * 5) * .5 : 0) * e;
  });
  C.npc({ id: 'nbakery1', name: 'Bạn Sóc Nếm Bánh', block: 'bakery', at: [-7.3, -1], face: 2.5, areas: ['kh', 'kn'], face2: '🐿️',
    viec: [{ at: [-7.3, -1], face: 2.5, anim: nhai, s: 14, bong: '🍪' }, { at: [3.1, -1.5], face: 2.1, anim: chong, s: 10, bong: '😵‍💫' }, { at: [12.05, -3.4], face: -1.57, anim: bot, s: 13, bong: '🤧' }, { at: [12.7, 7.9], face: 1.3, anim: kem, s: 13, bong: '😋' }],
    hello: ['Tớ nếm thử thôi nhé... Ơ, hết cái bánh rồi!', 'Má tớ phồng vì cười đấy, không phải giấu bánh đâu!', 'Hắt xì! Bột bay trắng cả đuôi tớ rồi!', 'Chú Gấu đi giao bánh, tớ đi theo ngửi cho đỡ thèm.', 'Bà Nhím bảo ăn từ từ. Tớ ăn từ từ ba cái liền!'],
    helloEn: [EN('Yum! One more little bite!'), EN('Achoo! Flour on my tail!'), EN('Are my cheeks too big?'), EN('I love cake! Do you?')],
    look: { kind: 'fox', color: FUR, top: '#58b7ee', bottom: '#3d7fc4', sleeve: '#58b7ee', shoes: '#f3c14b', tail: false, s: .96,
      extraBody(p) {
        // đuôi to xù cuộn lên sau lưng, lệch một bên để nhìn từ trước cũng thấy
        [[.14, .8, -.86, .38], [.32, 1.24, -1.1, .5], [.5, 1.74, -1.08, .54], [.72, 2.2, -1, .46]].forEach(([x, y, z, r]) => orb(p, x, y, z, r, FUR, { a: 7, b: 5 }));
        orb(p, 1.02, 2.4, -1, .33, TIP, { a: 7, b: 4 }); orb(p, 1.17, 2.2, -1, .2, TIP); orb(p, .82, 1.75, -.72, .13, WHITE); orb(p, .5, 1.42, -.72, .1, WHITE);
        // khăn ăn đỏ chấm trắng
        const T = p.T; p.raw(new T.CylinderGeometry(.4, .52, .52, 7, 1, true, -.85, 1.7), 0, 1.2, 0, 1, 1, 1, RED, { flat: 1 }); vong(p, 0, 1.44, 0, .39, .08, RED, 8, { rx: PI / 2 });
        for (const [a, y] of [[-.5, 1.32], [0, 1.32], [.5, 1.32], [-.28, 1.14], [.28, 1.14], [-.55, 1], [0, 1], [.55, 1]]) { const r = .415 + (1.46 - y) * .23; dia(p, sin(a) * r, y, cos(a) * r, .045, WHITE, { ry: a }); }
        dia(p, -.2, .74, .515, .1, WHITE, { ry: -.38 }); dia(p, .28, .66, .5, .07, WHITE, { ry: .5 });
        // đồ nghề: 0 bánh quy cắn dở, 1 đám bột, 2 thìa kem
        p.part(-.6, 1.2, .8, cookie);
        p.part(0, 1, 0, q => { for (const [x, y, z, r] of [[0, 0, 0, .3], [.3, .1, 0, .22], [-.3, .06, 0, .24], [.02, .27, 0, .2]]) orb(q, x, y, z, r, WHITE, { flat: 1 }); });
        p.part(0, 1, 0, q => { q.cyl(0, -.16, 0, .045, .56, WOOD, { seg: 5, open: 1 }); orb(q, 0, .5, 0, .16, '#dba262', { sz: .5, sy: 1.25 }); orb(q, 0, .55, .07, .14, PINK); });
      },
      extraHead(p) {
        for (const s of [-1, 1]) {
          orb(p, s * .37, .36, .36, .28, TIP, { a: 8, b: 5 }); orb(p, s * .5, .38, .56, .085, '#ff8fa3', { sz: .5 });                               // má phồng
          gai(p, [s * .45, 1.3, 0], [s * .55, 1.62, 0], .09, FUR2); gai(p, [s * .37, .98, .11], [s * .44, 1.24, .11], .12, '#ffc9a3');
        }
        p.box(0, .15, .64, .15, .15, .05, WHITE, { flat: 1 }); p.box(0, .15, .645, .014, .15, .05, '#c9a98a', { flat: 1 });                             // hai răng cửa
        for (const [x, y, z, r] of [[-.56, .47, .5, .1], [.42, .2, .56, .08]]) orb(p, x, y, z, r, WHITE, { sz: .45 });                                    // bụi bột
        nua(p, 0, 1, -.03, .42, '#7a4c2a', { sy: .7 }); p.cyl(0, 1.27, -.03, .05, .2, '#5c3719', { seg: 4, open: 1, rz: -.3 });                        // mũ quả sồi
      } } });

  // ==================== 2. Chú Gấu Giao Bánh ====================
  const TEAL = '#1f9e94', DARK = '#6b3f2a', BOX = [['#ff8fb0', '#fff6e6'], ['#ffd76a', '#f2384f'], ['#8fdcc4', '#ffffff'], ['#fff1dc', '#ff7a6b'], ['#b99cff', '#ffd23f'], ['#ff9f5a', '#fff6e6']];
  const hong = T => new T.CylinderGeometry(.7071, .7071, 1, 4, 1, true, PI / 4).translate(0, .5, 0), dai = T => { const g = new T.BufferGeometry(), q = (a, b, c, d) => [...a, ...b, ...c, ...a, ...c, ...d]; g.setAttribute('position', new T.Float32BufferAttribute([...q([-.5, 0, .5], [.5, 0, .5], [.5, 1, .5], [-.5, 1, .5]), ...q([-.5, 1, .5], [.5, 1, .5], [.5, 1, -.5], [-.5, 1, -.5]), ...q([.5, 0, -.5], [-.5, 0, -.5], [-.5, 1, -.5], [.5, 1, -.5])], 3)); g.computeVertexNormals(); return g; };
  const hop = (q, y, w, h, i, dx, ry) => { const [a, b] = BOX[i]; q.raw(own('hong', hong), dx, y, 0, w, h - .09, w * .74, a, { ry, flat: 1 }); q.box(dx, y + h - .1, 0, w + .07, .1, w * .74 + .07, b, { ry }); q.raw(own('dai', dai), dx, y - .004, 0, .13, h + .012, w * .74 + .09, b === '#fff6e6' ? RED : b, { ry, flat: 1 }); };
  const dong = act((v, t, k, P, e) => {                                       // nhặt bánh ở tủ, xếp vào hộp
    const u = (t % 3.4) / 3.4, m = ss((u - .18) * 3.4) * (1 - ss((u - .8) * 6)), J = v.J; let H = hand(v, k, 1, .3, 1, .7); put(P[1], .26, .82, .92, 0, 0, 0, e);
    H = hand(v, k, -1, mix(-.75, -.08, m), mix(1.5, 1.52, m), .7); put(P[3], H.x, H.y - .02 - ss((u - .62) * 8) * .26, H.z + .16, 0, 0, 0, e * (u < .16 ? ss(u * 7) : 1 - ss((u - .68) * 12))); P[2].visible = false; put(P[0], 0, .86, -1.06); J.head.rotation.x = .16 * e; J.head.rotation.y = mix(-.35, .15, m) * e;
  });
  const doc = act((v, t, k, P, e) => {                                        // đọc tờ giao hàng dài thượt, gãi đầu
    const J = v.J, u = (t % 6) / 6, g = u < .55 ? 1 : 0; const H = hand(v, k, 1, .4, 1.2, .7); put(P[2], H.x - .16, H.y + .1, H.z + .14, -.12 + sin(t * 2) * .03, -.1, sin(t * 1.6) * .03, e);
    if (g) hand(v, k, -1, -.72, 2.3 + sin(t * 10) * .1, .08 + cos(t * 10) * .1); else hand(v, k, -1, -.02, 1.02 + sin(t * 3) * .16, .8); P[1].visible = P[3].visible = false; put(P[0], 0, .86, -1.06); J.head.rotation.x = .22 * e; J.head.rotation.z = (g ? .16 : -.05) * e; J.head.rotation.y = (.12 + sin(t * 2.4) * .12) * e;
  });
  const thang = act((v, t, k, P, e) => {                                      // giữ thăng bằng cả chồng hộp trên một tay
    const J = v.J, w = sin(t * 2.1) * .7 + sin(t * 3.7) * .3; const H = hand(v, k, -1, -1.05 + w * .07, 1.52, .42); put(P[0], mix(0, H.x - .16, e), mix(.86, H.y + .16, e), mix(-1.06, H.z + .05, e), sin(t * 2.9) * .03, 0, w * .075, mix(1, .84, e));
    hand(v, k, 1, .95, 1.75 - w * .4, .2); P[1].visible = P[2].visible = P[3].visible = false; J.head.rotation.y = -.45 * e; J.head.rotation.x = -.16 * e; J.head.rotation.z = -w * .1 * e; J.body.rotation.z = -w * .05 * e; J.legL.rotation.x = Math.max(0, sin(t * 4.2)) * -.45 * e; J.legR.rotation.x = Math.max(0, -sin(t * 4.2)) * -.45 * e;
  });
  const giao = act((v, t, k, P, e) => {                                       // cúi chào, đưa hộp bánh cho Cô Heo xem
    const u = (t % 5) / 5, b = ss(u * 6) * (1 - ss((u - .5) * 6)), J = v.J; hand(v, k, 1, .36, 1.05 + b * .12, .74); hand(v, k, -1, -.36, 1.05 + b * .12, .74); put(P[1], 0, .84 + b * .1, 1.02, 0, 0, 0, e); P[2].visible = P[3].visible = false; put(P[0], 0, .86, -1.06, 0, 0, sin(t * 2.3) * .02);
    v.g.rotation.x = b * .13 * e; J.head.rotation.x = (b * .1 - .04) * e; J.head.rotation.y = 0; J.head.rotation.z = (1 - b) * sin(t * 4) * .09 * e;
  });
  C.npc({ id: 'nbakery2', name: 'Chú Gấu Giao Bánh', block: 'bakery', at: [-10.4, -2.9], face: 1.4, areas: ['so', 'toan'], face2: '🐻',
    viec: [{ at: [-10.4, -2.9], face: 1.4, anim: dong, s: 14, bong: '🧁' }, { at: [-11.3, 1.5], face: -.76, anim: giao, s: 10, bong: '🎂' }, { at: [-12.7, 14.6], face: .6, anim: doc, s: 13, bong: '📋' }, { at: [11.7, 14.5], face: -.3, anim: thang, s: 14, bong: '📦' }],
    hello: ['Tránh đường nào! Chồng bánh cao quá, chú chẳng thấy gì hết!', 'Chú giao bánh khắp phố. Thơm quá, bụng chú cứ réo ùng ục!', 'Ơ, sao hộp này nhẹ tênh? Sóc ơi, lại là cháu à?', 'Bà Nhím đan áo cho chú, mặc vào bụng vẫn lòi ra!', 'Cô Heo dặn rồi, nghiêng hộp một tí là méo kem!'],
    helloEn: [EN('Cake delivery! Coming through!'), EN('So many boxes! So tall!'), EN('Squirrel, did you eat this?'), EN('Mmm! It smells so good!')],
    look: { kind: 'bear', color: '#8a5436', top: TEAL, bottom: '#2c4a6e', sleeve: TEAL, shoes: '#f2b63c', s: 1.2,
      extraBody(p) {
        orb(p, 0, .93, .13, .5, TEAL, { a: 10, b: 6, sy: .92 });                                                                                          // bụng tròn
        for (const s of [-1, 1]) p.box(s * .27, 1.06, .52, .13, .48, .06, '#8a4b22', { rx: -.46, flat: 1 });                                               // quai đeo
        dia(p, 0, .95, .637, .2, CREAM, { n: 10 }); cupcake(p, 0, .85, .64, .2, PINK, 0);                                                                  // huy hiệu bánh nhỏ
        p.box(0, .72, -.62, .8, .95, .07, '#a86f38'); orb(p, 0, .52, -.5, .16, '#8a5436');                                                                 // giá gỗ sau lưng, đuôi
        // đồ nghề: 0 chồng hộp, 1 hộp bánh mở nắp, 2 tờ giao hàng, 3 bánh nhỏ
        p.part(0, .86, -1.06, q => { [[1.12, .46, 0], [1.02, .42, 1], [1.06, .36, 2], [.9, .42, 3], [.8, .36, 4], [.64, .34, 5]].reduce((y, [w, h, i]) => { hop(q, y, w, h, i, [0, .05, -.06, .05, -.05, .04][i], [0, .09, -.12, .1, -.14, .2][i]); return y + h; }, 0); for (const s of [-1, 1]) gai(q, [.04, 2.4, 0], [.04 + s * .3, 2.52, 0], .13, RED); });
        p.part(0, 1, 0, q => { q.box(0, 0, 0, .9, .32, .72, PINK); q.box(0, .3, -.4, .9, .6, .05, CREAM, { rx: -.35 }); q.raw(own('dai', dai), 0, -.004, 0, .13, .33, .74, CREAM, { flat: 1 }); cupcake(q, .2, .28, .06, .4, MINT, 0); });
        p.part(0, 1, 0, q => { q.box(0, -.94, 0, .62, 1.06, .03, '#fffdf5', { flat: 1 }); q.box(0, .06, 0, .66, .12, .07, WOOD); for (let i = 0; i < 5; i++) { o4(q, .06, -.1 - i * .16, .022, .36, .045, '#8c93a8'); dia(q, -.22, -.1 - i * .16, .022, .05, [PINK, '#ffb938', '#3fbf9f'][i % 3]); } });
        p.part(0, 1, 0, q => cupcake(q, 0, -.1, 0, .5, GOLD));
      },
      extraHead(p) {
        nua(p, 0, .84, 0, .66, TEAL, { sy: .7 }); p.box(0, .92, .68, .72, .07, .46, '#17807a', { rx: .12 }); dia(p, 0, 1.13, .57, .16, CREAM, { n: 8, rx: -.5 }); cupcake(p, 0, 1.02, .56, .2, PINK, 0);        // mũ lưỡi trai
        orb(p, 0, .4, .52, .27, '#e9c49a', { a: 8, b: 5, sy: .72, sz: .72 }); orb(p, 0, .5, .73, .1, '#2b2140', { a: 6, b: 4, sy: .8 }); p.box(0, .3, .7, .2, .04, .04, '#a8434f');
        rod(p, [.62, .62, -.12], [.6, .8, .42], .045, GOLD, 4);                                    // bút chì cài tai
      } } });

  // ==================== 3. Bà Nhím Áo Len ====================
  const BERRY = '#c23f78', LEN = ['#ffb938', '#4fb8c9', '#f4f0e6'], GAI = ['#6e4a36', '#8a6248', '#b9a08c'], DA = '#f0cfa4', SIT = .16, S3 = 1;
  const ngoi = (v, P, e) => { const d = SIT * e, g0 = d / S3; v.g.position.y = -d; v.J.legL.rotation.x = v.J.legR.rotation.x = -1.35 * e; put(P[2], 0, g0, -.04, 0, 0, 0, e); put(P[0], -.86, .5 + g0, .42); };
  const dan = act((v, t, k, P, e) => {                                        // ngồi ghế con đan khăn, chốc chốc ngẩng lên hít hà
    const J = v.J, a = t * 7, u = (t % 7) / 7, s = ss((u - .72) * 9) * (1 - ss((u - .95) * 18)), m = 1 - s; ngoi(v, P, e); hand(v, k, 1, .22 + sin(a) * .04 * m, 1.12 + cos(a) * .05 * m, .66); hand(v, k, -1, -.22 + sin(a + 2) * .04 * m, 1.12 - cos(a) * .05 * m, .66);
    put(P[1], 0, 1.1 + sin(a * 2) * .012 * m, .74, sin(a) * .05 * m, sin(a) * .1 * m, cos(a) * .05 * m, e); P[3].visible = false; J.head.rotation.x = (.2 * m - .22 * s + s * sin(t * 16) * .03) * e; J.head.rotation.y = (sin(t * 1.1) * .06 + s * .3) * e; J.head.rotation.z = 0;
  });
  const uom = act((v, t, k, P, e) => {                                        // giơ áo len to đùng lên ướm thử, nghiêng đầu ngắm
    const J = v.J, w = sin(t * 1.9), H = hand(v, k, 1, .56, 1.42 + w * .05, .62); hand(v, k, -1, -.56, 1.42 - w * .05, .62); put(P[3], 0, 1.4, .74, -.06, 0, w * .06, e); P[1].visible = P[2].visible = false; put(P[0], -.95, .5, .3); J.head.rotation.x = .2 * e; J.head.rotation.z = sin(t * .95) * .2 * e; J.head.rotation.y = 0; return H;
  });
  const ngui = act((v, t, k, P, e) => {                                       // tay phẩy mùi bánh vào mũi, hít hà
    const J = v.J, u = (t % 3.6) / 3.6, h = ss(u * 3) * (1 - ss((u - .7) * 5)); let H = hand(v, k, -1, -.95, 1.08, .55, 1); put(P[0], H.x, H.y - .06, H.z); hand(v, k, 1, .5 + sin(t * 6) * .16, 1.62 + cos(t * 6) * .1, .8); P[1].visible = P[2].visible = P[3].visible = false;
    J.head.rotation.x = (-.26 * h + sin(t * 18) * .03 * h) * e; J.head.rotation.y = sin(t * 1.4) * .14 * e; J.body.rotation.z = sin(t * 1.4) * .04 * e; v.g.position.y = h * .06 * e;
  });
  const gat = act((v, t, k, P, e) => {                                        // ngủ gật, gật gù rồi giật mình
    const J = v.J, u = (t % 5) / 5, n = u < .9 ? mix(.5, 1, ss(u / .85)) * ss(u * 14) : 1 - ss((u - .9) / .04); ngoi(v, P, e); k.L.visible = n > .2; hand(v, k, 1, .24, .92 - n * .03, .62); hand(v, k, -1, -.24, .92 - n * .03, .62); put(P[1], 0, .94 - n * .03, .74, .35, 0, 0, e); P[3].visible = false;
    J.head.rotation.x = (.06 + n * .3) * e; J.head.rotation.z = n * .2 * e; J.head.rotation.y = 0; J.body.rotation.z = -n * .03 * e;
  });
  C.npc({ id: 'nbakery3', name: 'Bà Nhím Áo Len', block: 'bakery', at: [-3, -1.2], face: .2, areas: ['tv', 'kn'], face2: '🦔',
    viec: [{ at: [-3, -1.2], face: .2, anim: dan, s: 18, bong: '🧶' }, { at: [7.2, -1.2], face: -2.6, anim: ngui, s: 9, bong: '👃' }, { at: [12.8, 4.2], face: -.7, anim: uom, s: 12, bong: '🧥' }, { at: [14.2, 10.8], face: -1.1, anim: gat, s: 15, bong: '💤' }],
    hello: ['Bà đan một mũi, ngửi một cái. Bánh sắp chín rồi đấy!', 'Ôi, bà ngủ gật mất! Bánh chín chưa con?', 'Áo này cho chú Gấu. Bụng chú to, tốn len lắm!', 'Con thấy má bạn Sóc phồng không? Lại nếm bánh đấy!', 'Áo bà nhiều lỗ lắm. Tại gai của bà chọc đấy!'],
    helloEn: [EN('Hello, dear! I am knitting.'), EN('Sniff, sniff! Is it ready?'), EN('This sweater is for Bear.'), EN('Oh! I fell asleep!')],
    look: { kind: 'duck', color: DA, top: BERRY, bottom: '#6a5a9c', sleeve: BERRY, shoes: '#ff9fb8', s: S3,
      extraBody(p) {
        // áo len dày: cổ lọ, dải hoa văn, gấu áo; váy dài
        p.cyl(0, .36, 0, .58, .34, '#6a5a9c', { r2: .53, seg: 12, open: 1 }); p.cyl(0, .62, 0, .56, .12, LEN[2], { seg: 12, r2: .55, open: 1 }); vong(p, 0, 1.46, 0, .35, .13, BERRY, 9, { rx: PI / 2 });
        const R = y => .535 - .152 * (y - .55); p.cyl(0, .88, 0, R(.88), .24, LEN[2], { r2: R(1.12), seg: 14, open: 1, flat: 1 });
        for (let i = 0; i < 7; i++) { const a = (i - 3) * .36, r = R(1) + .02; dia(p, sin(a) * r, 1, cos(a) * r, .085, i % 2 ? BERRY : '#4fb8c9', { n: 4, ry: a }); }
        // gai chọc thủng áo sau lưng
        for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - (j % 2); i++) { const a = PI + (i - (5 - (j % 2)) / 2) * .42, y = .82 + j * .19, r = R(y) - .06, x = sin(a), z = cos(a), n = 1.12; gai(p, [x * r, y, z * r], [x * (r + .36), y + .16 * n, z * (r + .36)], .1, GAI[(i + j) % 3]); }
        // đồ nghề: 0 giỏ len, 1 que đan và khăn, 2 ghế con, 3 áo len của chú Gấu
        p.part(-.8, 1, .4, q => { vong(q, 0, -.22, 0, .25, .045, '#a86f38', 8); q.cyl(0, -.5, 0, .25, .3, WOOD, { r2: .32, seg: 8, open: 1 }); orb(q, .12, -.16, .08, .19, LEN[0], { a: 6 }); orb(q, -.13, -.15, .02, .18, LEN[1], { a: 6 }); orb(q, .02, -.12, -.13, .17, BERRY); rod(q, [.05, -.2, -.05], [.26, .24, -.16], .025, '#e8d9b8'); });
        p.part(0, 1, 0, q => { for (const s of [-1, 1]) { rod(q, [s * .3, -.06, -.04], [-s * .22, .36, .14], .032, '#f7ebcd'); orb(q, s * .31, -.07, -.045, .07, s < 0 ? '#4fb8c9' : RED, { a: 4, b: 2 }); } for (let i = 0; i < 10; i++) { const c = [LEN[0], BERRY, LEN[1], LEN[2]][i % 4]; if (i < 4) o4(q, 0, .01 - i * .1, .1, .48, .1, c); else if (i < 7) o4(q, 0, -.34, .155 + (i - 4) * .11, .48, .11, c, { rx: -PI / 2 }); else o4(q, 0, -.39 - (i - 7) * .1, .43, .48, .1, c); } });
        p.part(0, 0, 0, q => { q.cyl(0, .26, 0, .44, .12, '#ffcf6b', { seg: 9 }); for (let i = 0; i < 3; i++) { const a = i * 2.09 + .5; q.cyl(cos(a) * .3, 0, sin(a) * .3, .065, .28, WOOD, { seg: 3, open: 1 }); } });
        p.part(0, 1.4, 0, q => { q.box(0, -.94, 0, 1.08, .94, .14, '#ffb938'); q.box(0, -1, 0, 1.12, .12, .17, TEAL); q.box(0, -.08, 0, .46, .12, .17, TEAL); for (const s of [-1, 1]) { rod(q, [s * .46, -.12, 0], [s * .88, -.76, 0], .15, '#ffb938', 5); } for (let i = 0; i < 6; i++) dia(q, -.4 + i * .16, -.78, .076, .075, CREAM, { n: 4 }); cupcake(q, 0, -.62, .07, .4, PINK, 0); });
      },
      extraHead(p) {
        // mảng gai: nền nâu ôm sau đầu, gai toả ra
        orb(p, 0, .6, -.13, .645, GAI[0], { a: 8, b: 5, sy: .95 });
        for (let i = 0; i < 52; i++) { const y = 1 - (i + .5) / 26, r = sqrt(1 - y * y), a = i * 2.39996, x = cos(a) * r, z = sin(a) * r; if (z > .22 - y * .1 || y < -.62 || (y > .35 && z > .1)) continue; const L = .94 + (i % 3) * .05; gai(p, [x * .54, .6 + y * .52, z * .54 - .1], [x * L, .65 + y * L, z * L - .15], .15, GAI[i % 3]); }
        for (let i = 0; i < 7; i++) { const a = (i - 3) * .36; gai(p, [sin(a) * .5, .96 + cos(a) * .07, .26 - abs(a) * .08], [sin(a) * .78, 1.2 + cos(a) * .1, .4 - abs(a) * .1], .12, GAI[2]); }          // mái gai bạc
        for (const s of [-1, 1]) { orb(p, s * .5, .93, .2, .17, DA, { sz: .5 }); vong(p, s * .22, .61, .63, .165, .03, '#5a2f6e', 10); } rod(p, [-.07, .61, .65], [.07, .61, .65], .03, '#5a2f6e');          // tai, kính
        // mõm nhọn, mũi đen, miệng
        p.cyl(0, .43, .45, .32, .5, DA, { seg: 9, open: 1, r2: .07, rx: PI / 2 + .06 }); orb(p, 0, .42, .95, .105, '#2b2140', { a: 6, b: 4 }); p.box(0, .2, .6, .17, .035, .05, '#a8434f');
        // mí mắt lúc ngủ gật (ẩn khi thức)
        p.part(0, .635, .715, q => { for (const s of [-1, 1]) { dia(q, s * .215, 0, 0, .14, DA, { n: 6 }); o4(q, s * .215, -.055, .006, .19, .032, '#5a3a2a'); } });
        // cuộn len và que đan mắc trên gai
        orb(p, .42, 1.3, -.12, .22, LEN[0], { a: 7, b: 4 }); rod(p, [.2, 1.12, -.2], [.74, 1.66, -.12], .03, '#f7ebcd'); orb(p, .74, 1.66, -.12, .06, RED, { a: 4, b: 2 });
      } } });
})();


// Cô cứu hộ hải cẩu: mũ bơi, kính bơi, phao tròn quanh bụng, còi vàng
(function () {
  const PI = Math.PI, SKIN = '#9fb4cb', INK = '#2b2140';
  G.CITY.npc({ id: 'nbeach', name: 'Cô Hải Cẩu Na Na', block: 'beach', at: [12.9, 1], face: -.5, areas: ['kh', 'en'], face2: '🦭',
    hello: ['Chào con! Cô là Na Na, cô cứu hộ của bãi biển.', 'Gần nước, con luôn đi cùng người lớn nhé!', 'Con nghe tiếng sóng rì rào không? Mình khám phá biển nào!'],
    look: { kind: 'pig', color: SKIN, top: '#f4574f', bottom: '#f4574f', sleeve: SKIN, shoes: '#7d93ad', s: 1.12,
      extraHead(p) {
        // mũ bơi vàng có sọc, che kín đầu như hải cẩu thật (không thấy tai)
        p.ball(0, .74, -.06, .69, '#ffd23f', { seg: 18, sy: .94, sz: .98 }); p.ball(0, .6, .13, .575, SKIN, { seg: 16, sy: .82 });
        p.raw(new p.T.TorusGeometry(1, .06, 6, 28), 0, .74, -.06, .67, .645, .67, '#ff7a6b', { ry: PI / 2, flat: 1 }); p.raw(new p.T.TorusGeometry(1, .05, 5, 24), 0, .97, -.06, .635, .635, .7, '#2b6fb0', { rx: PI / 2, flat: 1 });
        // kính bơi đẩy lên trán
        for (const s of [-1, 1]) { p.ball(s * .22, .98, .53, .17, '#2f9fe0', { seg: 10, sy: .8, sz: .6, rx: -.5 }); p.ball(s * .22, 1, .59, .12, '#c8f1ff', { seg: 9, sy: .8, sz: .7, rx: -.5 }); }
        p.box(0, .95, .62, .14, .05, .05, '#2b6fb0');
        // mõm tròn, mũi đen, ria
        for (const s of [-1, 1]) { p.ball(s * .14, .4, .6, .19, '#e8f0f8', { seg: 10, sy: .82, sz: .8 }); for (let i = 0; i < 3; i++) p.cyl(s * .26, .44 - i * .06, .68, .012, .36, INK, { seg: 4, rz: -s * (1.35 + i * .2) }); p.ball(s * .235, .62, .63, .1, INK, { seg: 9 }); p.ball(s * .235 + .035, .66, .715, .037, '#ffffff', { seg: 6 }); }
        p.ball(0, .5, .75, .095, INK, { seg: 8, sy: .75 });
      },
      extraBody(p) {
        const T = p.T;
        for (let i = 0; i < 8; i++) p.raw(new T.TorusGeometry(1, .24, 8, 4, PI / 4).rotateZ(i * PI / 4), 0, .78, 0, .7, .7, .7, i % 2 ? '#ffffff' : '#ff9f43', { rx: PI / 2 + .08, flat: 1 });
        p.ring(0, 1.42, .06, .36, .03, '#3f6fd8', { rx: PI / 2 + .35, seg: 14 }); p.ball(0, 1.2, .46, .1, '#ffd23f', { seg: 8 }); p.box(.1, 1.2, .46, .16, .07, .08, '#ffd23f');
        p.cyl(0, 1, 0, .465, .15, '#fffaf0', { r2: .443, seg: 14, flat: 1 });
        // đuôi hai vây
        p.ball(0, .42, -.55, .24, SKIN, { seg: 8, sz: 1.7, rx: .35 }); for (const s of [-1, 1]) p.ball(s * .22, .27, -1, .3, '#7d93ad', { seg: 8, sy: .28, sz: 1.2, ry: -s * .6 });
      } } });
})();


// Ba người dân bãi biển: Bạn Cua Xây Lâu Đài (đi ngang, xô xẻng, bản vẽ), Chú Bồ Nông Cứu Hộ (mỏ to, ống nhòm, phao), Cô Rùa Biển Nhặt Rác (mai to, kẹp và bao rác)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WHITE = '#fffaf0', SAND = '#eebf74', SAND2 = '#dea257';

  // ---------- đồ nghề cầm tay: C.villager vẽ thêm đồ cho dáng có `doNghe`; C.addNpc đặt lại đồ mỗi hình (mọi hệ thống khác vẫn chạy trước như cũ).
  const goc = C.villager, them0 = C.addNpc;
  C.villager = look => {
    const v = goc(look); if (!look.doNghe) return v; const D = (v.D = {});
    look.doNghe((ten, ve, cha) => { const p = new C.Paint(); ve(p); D[ten] = p.mesh(); (cha ? v.J[cha] || D[cha] : v.g).add(D[ten]); }); look.mang(v, 'idle', 0); return v;
  };
  C.addNpc = def => {
    const n = them0(def), v = n.v, mang = def.look.mang; if (!mang) return n; const pose = v.pose;
    v.pose = (a, t) => { pose(a, t); datLai(v); mang(v, a, t); }; return n;
  };
  const datLai = v => { const J = v.J; v.g.rotation.set(0, 0, 0); J.armL.rotation.y = J.armR.rotation.y = 0; cui(v, 0); J.body.rotation.set(0, 0, 0); };
  // hình ít mặt: cầu, nửa cầu, hạt, ống hở, nón vảy, miếng phẳng
  const kho = {}, nho = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const cau = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('c' + a + b, T => new T.SphereGeometry(1, a, b)), x, y, z, sx, sy, sz, c, o);
  const vom = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('v' + a + b, T => new T.SphereGeometry(1, a, b, 0, 2 * PI, 0, PI / 2)), x, y, z, sx, sy, sz, c, o);
  const hat = (p, x, y, z, sx, sy, sz, c, o) => p.raw(nho('h', T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, sx, sy, sz, c, o);
  const tron = (p, n, x, y, z, r, c, o) => p.raw(nho('t' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const vach = (p, x, y, z, w, h, c, o) => p.raw(nho('p', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });

  // cúi người quanh hông: thân, đầu, vai cùng nghiêng
  const cui = (v, a) => {
    const J = v.J, c = cos(a), s = sin(a); J.body.rotation.x = a; J.body.position.set(0, .55 - .55 * c, -.55 * s); J.head.position.set(0, .55 + .95 * c, .95 * s);
    J.armL.position.set(.46, .55 + .87 * c, .87 * s); J.armR.position.set(-.46, .55 + .87 * c, .87 * s);
  };
  // đưa tay về phía một điểm, trả về chỗ bàn tay (cách vai `dai`)
  let E, Q, X, DOWN; const H = {};
  const tay = (v, ten, x, y, z, dai) => {
    if (!X) { const T = window.THREE; X = new T.Vector3(); DOWN = new T.Vector3(0, -1, 0); Q = new T.Quaternion(); E = new T.Euler(0, 0, 0, 'YXZ'); H.armL = new T.Vector3(); H.armR = new T.Vector3(); }
    const a = v.J[ten], h = H[ten]; X.set(x, y, z).sub(a.position).normalize(); a.quaternion.setFromUnitVectors(DOWN, X); return h.copy(X).multiplyScalar(dai).add(a.position);
  };
  // đặt đồ: vị trí, hướng (ry quay trước, rồi nghiêng rx, rz)
  const dat = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); return o; };
  const cat = o => { o.visible = false; };
  // khung chính [mốc, giá trị, mốc, giá trị…], đi êm giữa hai mốc
  const K = (u, A) => { for (let i = 0; i < A.length - 2; i += 2) if (u < A[i + 2]) { let k = Math.max(0, (u - A[i]) / (A[i + 2] - A[i])); k = k * k * (3 - 2 * k); return A[i + 1] + (A[i + 3] - A[i + 1]) * k; } return A[A.length - 1]; };

  // ==================== 1. BẠN CUA ====================
  const DO = '#f0483c', DO2 = '#ff7a5e', DO3 = '#c9302b', CLAW = .98;
  const xeng = (v, x, y, z, rx, ry, rz) => dat(v.D.xeng, x, y, z, rx, ry, rz), xo = (v, x, y, z, rx, ry, rz) => dat(v.D.xo, x, y, z, rx, ry, rz);
  const camCua = v => { xeng(v, -1.15, .95, .15, .06, .5, -.08); };                                    // xẻng cắm cát bên cạnh
  // xúc cát đổ vào xô
  const XUC = { cui: [0, .12, .18, .42, .34, .42, .55, .1, 1, .12], y: [0, 1.15, .18, .72, .34, .72, .55, 1.3, .8, 1.3, 1, 1.15], x: [0, -.2, .4, -.2, .6, .25, .8, .25, 1, -.2], rx: [0, -1, .18, -.72, .34, -.85, .55, -1.38, .7, -1.38, .8, -1.1, 1, -1], ry: [0, 0, .4, 0, .62, .82, .8, .82, 1, 0], cat: [0, 0, .3, 0, .36, 1, .7, 1, .78, 0, 1, 0] };
  const xuc = (v, t) => {
    const u = (t / 2.8) % 1, rx = K(u, XUC.rx), ry = K(u, XUC.ry); cui(v, K(u, XUC.cui)); v.J.head.rotation.x = .18; v.J.head.rotation.y = ry * .4;
    const h = tay(v, 'armR', K(u, XUC.x), K(u, XUC.y), 1.1, CLAW); xeng(v, h.x, h.y, h.z, rx, ry); const k = .42; tay(v, 'armL', h.x + sin(rx) * sin(ry) * k, h.y + cos(rx) * k, h.z + sin(rx) * cos(ry) * k, CLAW);
    v.D.nam.scale.setScalar(K(u, XUC.cat) + .001); xo(v, 1.2, 0, 1.5); v.D.catxo.visible = true; dat(v.D.dun, -.2, 0, 2.1);
  };
  // giơ bản vẽ, ngó lâu đài rồi ngó giấy
  const NGO = [0, 0, .12, 0, .2, -.75, .42, -.75, .5, 0, .72, 0, .78, .5, .9, .5, 1, 0];
  const banVe = (v, t) => {
    const u = (t / 6) % 1, n = K(u, NGO); v.J.head.rotation.y = n; v.J.head.rotation.x = n ? -.06 : .16; v.J.head.rotation.z = sin(t * 2) * .05;
    dat(v.D.ve, 0, .98 + sin(t * 1.7) * .03, .98, -.28); tay(v, 'armL', .86, 1.2, .95, 1); tay(v, 'armR', -.86, 1.2, .95, 1); camCua(v); xo(v, 1.35, 0, .3); v.D.catxo.visible = true;
  };
  // múc nước biển
  const MUC = { cui: [0, .1, .25, .62, .42, .62, .65, .02, .85, .02, 1, .1], y: [0, 1, .25, .28, .42, .28, .65, 1.1, .85, 1.1, 1, 1], rx: [0, 0, .22, 1.15, .36, 1, .5, .1, 1, 0] };
  const muc = (v, t) => {
    const u = (t / 4) % 1, y = K(u, MUC.y); cui(v, K(u, MUC.cui)); v.J.head.rotation.x = .2; tay(v, 'armL', .5, y + .2, 1.15, CLAW); tay(v, 'armR', -.5, y + .2, 1.15, CLAW);
    xo(v, 0, y - .32 + (u > .65 && u < .85 ? sin(t * 14) * .03 : 0), 1.15, K(u, MUC.rx)); v.D.nuoc.visible = u > .3 && u < .95; camCua(v);
  };
  // úp xô, vỗ vỗ, nhấc lên: tháp cát!
  const UP = [0, 0, .5, 0, .62, 1.25, .86, 1.25, .97, 0, 1, 0];
  const up = (v, t) => {
    const u = (t / 5.5) % 1, y = K(u, UP), vo = u < .46; cui(v, y > .3 ? 0 : .34); xo(v, 0, .8 + y, 1.45, PI);
    if (vo) { const b = Math.abs(sin(t * 7)); v.J.head.rotation.x = .25; tay(v, 'armR', -.2, .95 + b * .4, 1.3, CLAW); tay(v, 'armL', .75, .5, 1.3, CLAW); }
    else { tay(v, 'armR', -.52, .5 + y, 1.4, CLAW); tay(v, 'armL', .52, .5 + y, 1.4, CLAW); v.J.head.rotation.x = y > .3 ? .22 : .25; if (u > .64 && u < .84) v.g.position.y = Math.abs(sin(t * 9)) * .16; }
    dat(v.D.thap, 0, -v.g.position.y, 1.45); v.D.thap.visible = y > .16; v.D.thap.scale.setScalar(.9); camCua(v);
  };
  C.npc({ id: 'nbeach1', name: 'Bạn Cua Xây Lâu Đài', block: 'beach', at: [8.3, -1.5], face: 1.2, areas: ['toan', 've'], face2: '🦀',
    viec: [{ at: [8.3, -1.5], face: 1.2, anim: xuc, s: 16, bong: '⛏️' }, { at: [13.6, -4.3], face: -1.1, anim: banVe, s: 13, bong: '📐' }, { at: [9.2, -10.8], face: PI, anim: muc, s: 12, bong: '🌊' }, { at: [12.7, 4.1], face: .1, anim: up, s: 17, bong: '🏰' }],
    hello: ['Chào bạn! Tớ là Cua, kiến trúc sư lâu đài cát đây!', 'Tớ đi ngang, nhưng xây tường thẳng lắm nhé!', 'Toà lâu đài to kia, tớ xúc cát mỏi cả càng!', 'Chú Bồ Nông ngủ gật, mỏ gõ trúng tháp của tớ!', 'Cô Rùa vừa nhặt vỏ chai trong hào nước giúp tớ đấy.'],
    helloEn: [C.EN("Hi! I'm Crab. I build castles!"), C.EN('I walk sideways!'), C.EN('Dig, dig, dig!'), C.EN('Look! A big sandcastle!')],
    look: { kind: 'frog', color: DO, top: '#3b6fd4', bottom: '#2f58b0', sleeve: DO, shoes: DO3, s: 1,
      extraHead(p) {
        // mai cua bè ngang, gai hai bên
        cau(p, 10, 5, 0, .56, -.06, .92, .56, .62, DO, { top: DO2 });
        for (const s of [-1, 1]) {
          for (let i = 0; i < 2; i++) p.cone(s * (.86 - i * .06), .46 + i * .24, -.06, .12, .26, DO3, { seg: 4, open: 1, rz: -s * (1.6 - i * .45) });
          // mắt lồi trên cuống
          p.cyl(s * .31, 1.04, .09, .17, .46, DO2, { seg: 6, r2: .1, rz: -s * .3, open: 1 }); cau(p, 8, 5, s * .47, 1.64, .08, .23, .23, .23, '#ffffff', { flat: 1 }); cau(p, 6, 4, s * .45, 1.66, .24, .12, .13, .1, INK); hat(p, s * .42, 1.72, .33, .04, .04, .03, '#ffffff', { flat: 1 });
        }
        // mũ bảo hộ bé xíu đội giữa hai mắt
        vom(p, 9, 2, 0, 1.08, -.06, .32, .3, .32, '#ffd23f'); tron(p, 9, 0, 1.13, -.02, .44, '#ffb800', { rx: -PI / 2 + .12 }); p.box(0, 1.32, -.06, .09, .1, .4, '#ffb800');
        p.raw(nho('cuoi', T => new T.CircleGeometry(1, 8, PI, PI)), 0, .43, .59, .26, .21, 1, '#5c1a24', { flat: 1 }); tron(p, 6, 0, .3, .597, .07, '#ff8fab');   // miệng cười há, che miệng ếch bên dưới
      },
      extraBody(p) {
        // yếm công trường, ống bản vẽ sau lưng
        p.box(0, .88, .34, .58, .42, .14, '#5b8df0'); vach(p, 0, 1.08, .42, .26, .16, '#ffd23f'); for (const s of [-1, 1]) vach(p, s * .22, 1.36, .37, .1, .26, '#5b8df0', { rx: -.25 });
        p.cyl(.36, .5, -.5, .15, 1.15, WHITE, { seg: 5, rz: .62 }); p.cyl(-.24, 1.33, -.5, .17, .17, '#3fa9f5', { seg: 5, rz: .62 });
        // ba đôi chân nhỏ thò hai bên
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cone(s * .4, .78, -.28 + i * .2, .1, .62, i % 2 ? DO2 : DO3, { seg: 4, open: 1, rz: -s * (1.95 + i * .12) });
      },
      doNghe(them) {
        for (const a of ['armL', 'armR']) them('cang' + a, p => { cau(p, 7, 4, 0, -.82, 0, .28, .27, .2, DO); for (const s of [-1, 1]) p.cone(s * .15, -.92, 0, .15, s < 0 ? .5 : .42, DO2, { seg: 4, rx: PI, rz: -s * .22 }); }, a);
        them('xeng', p => { p.cyl(0, -.85, 0, .05, 1.35, '#c98a4b', { seg: 5, open: 1 }); p.box(0, .48, 0, .34, .1, .1, '#ffd23f'); p.box(0, -1.3, 0, .46, .5, .07, '#3fc1c9'); });
        them('nam', p => hat(p, 0, -1.12, .12, .26, .28, .18, SAND), 'xeng');
        them('xo', p => { p.cyl(0, 0, 0, .34, .72, '#ffd23f', { r2: .47, seg: 9 }); p.cyl(0, .64, 0, .5, .11, '#ff7aa2', { seg: 9, open: 1 }); tron(p, 7, 0, .36, .42, .13, '#ff7aa2'); p.raw(nho('quai', T => new T.TorusGeometry(1, .07, 3, 5, PI)), 0, .74, 0, .44, .4, .44, '#ffffff'); });
        them('catxo', p => tron(p, 8, 0, .76, 0, .47, SAND, { rx: -PI / 2 }), 'xo'); them('nuoc', p => tron(p, 8, 0, .77, 0, .47, '#5fd0f2', { rx: -PI / 2 }), 'xo');
        them('dun', p => vom(p, 7, 2, 0, 0, 0, .8, .4, .7, SAND));
        them('thap', p => { p.cyl(0, 0, 0, .46, .72, SAND, { r2: .34, seg: 8, top: '#f7d391' }); for (let i = 0; i < 4; i++) p.cone(cos(i * PI / 2) * .24, .68, sin(i * PI / 2) * .24, .12, .24, SAND2, { seg: 4 }); });
        them('ve', p => { p.box(0, 0, 0, 1.6, 1.05, .04, '#2f6fd0', { flat: 1 }); for (const f of [0, 1]) { const z = f ? .024 : -.024, w = (x, y, a, b, c = '#ffffff', rz = 0) => vach(p, x, y, z, a, b, c, { ry: f ? 0 : PI, rz }); w(0, .18, 1.1, .05); w(0, .5, .5, .05); for (const s of [-1, 1]) { w(s * .52, .42, .06, .5); w(s * .27, .44, .06, .54); w(s * .4, .68, .3, .05); w(s * .13, .82, .06, .3, '#ffd23f', (f ? 1 : -1) * s * .7); } w(0, .28, .16, .2, '#ffd23f'); } });
      },
      mang(v, a, t) {
        const D = v.D; D.nam.scale.setScalar(.001); cat(D.catxo); cat(D.nuoc); cat(D.dun); cat(D.thap); cat(D.ve);
        v.J.legL.rotation.z = v.J.legR.rotation.z = 0; if (a === 'walk') { v.g.rotation.y = 1.15; const s = sin(t * 11); v.J.legL.rotation.x = v.J.legR.rotation.x = 0; v.J.legL.rotation.z = .1 + s * .45; v.J.legR.rotation.z = -.1 + s * .45; v.g.rotation.z = sin(t * 11) * .05; }
        // cua đi ngang: xẻng dựng đứng bên cạnh, xô xách trước bụng, không chạm đất
        const h = tay(v, 'armR', -1.12, 1.12, .5, CLAW); xeng(v, h.x, h.y, h.z, PI - .12, 0, -.12);
        if (a === 'wave' || a === 'cheer') { tay(v, 'armL', 1.35 + sin(t * 9) * .2, 1.75, .85, CLAW); xo(v, 1.2, 0, .3); } else { const k = tay(v, 'armL', .95, 1.3 + (a === 'talk' ? sin(t * 5) * .08 : 0), .62, CLAW); xo(v, k.x, k.y - 1.08, k.z, 0, 0, a === 'walk' ? sin(t * 11) * .12 : 0); } D.catxo.visible = true;
      } } });

  // ==================== 2. CHÚ BỒ NÔNG ====================
  const LONG = '#fff3ee', CAM = '#ff9f43', WING = 1.08;
  const phao = (v, x, y, z, rx, ry, rz) => dat(v.D.phao, x, y, z, rx, ry, rz), nhom = (v, x, y, z, rx, ry) => dat(v.D.nhom, x, y, z, rx, ry);
  // ngó biển bằng ống nhòm, mỏ làm giá đỡ
  const ngam = (v, t) => {
    const a = sin(t * .55) * .55, J = v.J; J.head.rotation.set(-.03, a, 0); const s = sin(a), c = cos(a); nhom(v, s * .84, 2.12, c * .84, -.03, a);
    for (const k of [-1, 1]) tay(v, k > 0 ? 'armL' : 'armR', s * .95 + c * k * .3, 2.02, c * .95 - s * k * .3, WING); v.g.rotation.x = .05; J.body.rotation.y = a * .4;
  };
  // xoay phao quanh cánh rồi tung lên, bắt lại
  const TUNG = [0, 0, .66, 0, .8, 1, .94, 0, 1, 0];
  const xoay = (v, t) => {
    const u = (t / 6) % 1, k = K(u, TUNG), g = t * 9, q = k > .02 ? 0 : .2; tay(v, 'armR', -1.6, 1.62 + k * .5, .1, WING); tay(v, 'armL', .95, .75, .3, WING);
    phao(v, -1.2, 1.55 + k * 1.5 - cos(g) * q, .05 + sin(g) * q, 0, PI / 2, g); v.J.head.rotation.y = -.75; v.J.head.rotation.x = -k * .4; v.g.position.y = k > .3 ? .08 : 0; v.g.rotation.z = sin(g) * .02;
  };
  // ngủ gật một chân, giật mình
  const GAT = [0, .1, .55, .5, .7, .52, .74, -.12, .92, -.08, 1, .1], NGHE = [0, 0, .74, 0, .78, .7, .84, -.7, .9, .4, .95, 0, 1, 0];
  const ngu = (v, t) => {
    const u = (t / 7) % 1, tinh = u > .72 && u < .95, J = v.J; J.head.rotation.x = K(u, GAT); J.head.rotation.y = K(u, NGHE); J.head.rotation.z = 0; v.D.mi.visible = !tinh;
    J.legL.rotation.x = tinh ? 0 : -.95; v.g.rotation.z = tinh ? 0 : -.05 + sin(t * 1.6) * .035; J.body.scale.y = 1 + sin(t * 2) * .025; if (tinh) { tay(v, 'armL', 1.3, 1.3, .2, WING); tay(v, 'armR', -1.3, 1.3, .2, WING); }
  };
  // thổi còi, vẫy cánh gọi vào bờ
  const coi = (v, t) => {
    const thoi = sin(t * 2.6) > -.2; v.J.head.rotation.x = thoi ? -.12 + sin(t * 30) * .012 : .02; tay(v, 'armR', -.34, 1.9, .95, WING); dat(v.D.coi, -.2, 1.96 + (thoi ? sin(t * 30) * .012 : 0), 1.28, -.1);
    tay(v, 'armL', 1.05 + sin(t * 5) * .75, 2.5, .15, WING); v.J.body.rotation.z = sin(t * 5) * .04;
  };
  C.npc({ id: 'nbeach2', name: 'Chú Bồ Nông Cứu Hộ', block: 'beach', at: [-3.4, -10.5], face: 2.65, areas: ['kh', 'en'], face2: '🐦',
    viec: [{ at: [-3.4, -10.5], face: 2.65, anim: ngam, s: 16, bong: '🐳' }, { at: [-2.5, -2.2], face: .15, anim: coi, s: 11, bong: '📣' }, { at: [-12.7, 3.3], face: .7, anim: xoay, s: 14, bong: '🛟' }, { at: [-12.7, 11.4], face: .9, anim: ngu, s: 18, bong: '💤' }],
    hello: ['Chú là Bồ Nông cứu hộ. Mỏ chú to, mắt chú tinh!', 'Chú vừa thấy cá voi phun nước. Ướt hết cả ống nhòm!', 'Chú đâu có ngủ gật! Chú chỉ nhắm mắt nghe sóng thôi.', 'Bạn Cua đi ngang suốt. Chú nhìn theo mà chóng cả mặt!', 'Cô Rùa từng nhặt nhầm mũ của chú bỏ vào bao rác.'],
    helloEn: [C.EN("Hello! I'm Pelican!"), C.EN('My beak is so big!'), C.EN('I can see a whale!'), C.EN('I am not sleeping!')],
    look: { kind: 'duck', color: LONG, top: '#ffd23f', bottom: '#f4574f', sleeve: LONG, shoes: CAM, s: 1.16,
      extraHead(p) {
        // mỏ dài có túi da to, chỏm lông gáy, lông mày nghiêm, mũ lưỡi trai
        cau(p, 8, 5, 0, .5, 1.02, .2, .085, .74, '#ffb03b'); hat(p, 0, .46, 1.73, .09, .09, .09, '#f4574f'); cau(p, 10, 6, 0, .3, .88, .235, .27, .63, '#ffd58a', { top: '#ffbf5e' });
        for (let i = 0; i < 3; i++) p.cone(0, .72 - i * .13, -.48 + i * .02, .12, .42, '#ffffff', { seg: 4, rx: -1.9 - i * .25 });
        for (const s of [-1, 1]) p.box(s * .22, .74, .55, .17, .045, .05, '#8b7a86', { rz: s * .15 });
        vom(p, 12, 3, 0, .84, -.02, .62, .46, .62, '#f4574f'); p.box(0, .86, .62, .72, .06, .5, '#d9433c', { rx: .1 }); tron(p, 8, 0, 1.08, .56, .13, '#ffffff', { rx: -.5 });
      },
      extraBody(p) {
        cau(p, 8, 4, 0, .92, .3, .33, .33, .24, LONG); for (let i = -1; i <= 1; i++) p.cone(i * .12, .72, -.42, .16, .62, i ? '#ffffff' : '#4a4f63', { seg: 4, rx: -1.8, ry: i * .35 });
        p.raw(nho('day', T => new T.TorusGeometry(1, .08, 3, 8)), 0, 1.34, .1, .36, .36, .36, INK, { rx: PI / 2 + .5 }); p.box(0, .52, .5, .5, .09, .05, '#ffffff');
      },
      doNghe(them) {
        for (const a of ['armL', 'armR']) them('canh' + a, p => { cau(p, 7, 5, 0, -.48, -.06, .13, .46, .27, LONG); for (let i = 0; i < 3; i++) p.cone(0, -.72 + i * .07, .06 - i * .14, .1, .44, '#4a4f63', { seg: 4, rx: PI + .12 * (i - 1) }); }, a);
        them('phao', p => { for (let i = 0; i < 8; i++) p.raw(nho('cung' + i, T => new T.TorusGeometry(1, .27, 6, 2, PI / 4).rotateZ(i * PI / 4)), 0, 0, 0, .52, .52, .52, i % 2 ? '#ffffff' : '#f4574f', { flat: 1 }); });
        them('nhom', p => { for (const s of [-1, 1]) { p.cyl(s * .19, 0, -.22, .13, .36, '#2f3f66', { r2: .17, rx: PI / 2, seg: 8 }); p.cyl(s * .19, 0, .12, .2, .14, '#ffd23f', { rx: PI / 2, seg: 9 }); tron(p, 9, s * .19, 0, .265, .15, '#8fdcff'); } p.box(0, -.06, -.12, .2, .12, .2, '#2f3f66'); });
        them('mi', p => { for (const s of [-1, 1]) { hat(p, s * .225, .61, .575, .135, .125, .15, LONG); vach(p, s * .225, .585, .735, .17, .035, INK, { rz: s * .12 }); } }, 'head');
        them('coi', p => { hat(p, 0, 0, 0, .11, .11, .11, '#3fa9f5'); p.box(0, 0, .1, .11, .09, .2, '#3fa9f5'); });
      },
      mang(v, a, t) { phao(v, 0, 1.06, -.68, .1); nhom(v, 0, .98, .62, .35); cat(v.D.coi); cat(v.D.mi); if (a === 'wave') tay(v, 'armL', 1.2, 2.05 + sin(t * 8) * .25, .6, WING); if (a === 'walk') { v.g.rotation.z = sin(t * 8) * .07; } else if (a === 'idle') { v.J.armL.rotation.z = .3; v.J.armR.rotation.z = -.3; } } } });

  // ==================== 3. CÔ RÙA BIỂN ====================
  const XANH = '#59b96b', XANH2 = '#8fd68a', MAI = '#2f8f78', MAI2 = '#57c2a0', FIN = .8;
  const kep = (v, x, y, z, rx, ry, mo) => { dat(v.D.kep, x, y, z, rx, ry); v.D.k1.rotation.z = mo; v.D.k2.rotation.z = -mo; }, bao = (v, x, y, z, rz) => dat(v.D.bao, x, y, z, 0, 0, rz);
  const nghiBao = v => { bao(v, 1.05, 0, .75); kep(v, 1.05, 1.62, .75, .06, .4, .02); };                // kẹp cắm trong bao
  // gắp rác lên, bỏ vào bao
  const GAP = { cui: [0, .1, .22, .36, .38, .36, .58, .04, 1, .1], x: [0, -.35, .42, -.35, .62, .1, .84, .1, 1, -.35], y: [0, 1.2, .22, .98, .38, .98, .6, 1.62, .84, 1.62, 1, 1.2], rx: [0, -.75, .22, -.5, .38, -.5, .62, -1.17, .84, -1.17, 1, -.75], ry: [0, 0, .42, 0, .64, 1, .84, 1, 1, 0], mo: [0, .02, .1, .13, .24, .13, .32, .03, .7, .03, .76, .15, .9, .02, 1, .02] };
  const nhat = (v, t) => {
    const n = t / 4.2, u = n % 1, rx = K(u, GAP.rx), ry = K(u, GAP.ry), D = v.D; cui(v, K(u, GAP.cui)); v.J.head.rotation.x = .16; v.J.head.rotation.y = ry * .45;
    const h = tay(v, 'armR', K(u, GAP.x), K(u, GAP.y), 1.1, FIN); kep(v, h.x, h.y, h.z, rx, ry, K(u, GAP.mo)); tay(v, 'armL', 1.05, .95, .95, FIN); bao(v, 1.12, 0, 1.28, u > .8 && u < .92 ? sin(t * 30) * .04 : 0);
    const r = Math.floor(n) % 2 ? D.chai : D.lon, dx = -sin(rx) * sin(ry), dy = -cos(rx), dz = -sin(rx) * cos(ry); let x = h.x + dx * 1.2, y = h.y + dy * 1.2, z = h.z + dz * 1.2;
    if (u < .32) { x = -.34; y = .14; z = 1.6; } else if (u > .74) y -= (u - .74) * 9; if (u < .82 && u > .04) dat(r, x, Math.max(.14, y), z, 0, .5, 1.2);
  };
  // lau quả bóng khổng lồ cho sạch cát
  const co = (v, t) => {
    cui(v, .22); const x = -.05 + cos(t * 4.2) * .38, h = tay(v, 'armR', x, 1.27 - x * x * .5, 1.02 + sin(t * 4.2) * .16, .95); dat(v.D.mut, h.x, h.y, h.z, .8, 0, sin(t * 4.2) * .3); tay(v, 'armL', .5, 1.05, 1.05, .9); v.J.head.rotation.set(.12, -x * .35, 0); nghiBao(v);
  };
  // mệt quá, thụt đầu vào mai rồi ló ra ú oà
  const THUT = [0, 0, .42, 0, .5, 1, .74, 1, .78, -.12, .84, 0, 1, 0];
  const thut = (v, t) => {
    const u = (t / 7) % 1, k = K(u, THUT), J = v.J; J.head.position.set(0, 1.5 - k * .62, -k * .12); nghiBao(v);
    if (k > .25) { tay(v, 'armL', .75, .9, .75, FIN); tay(v, 'armR', -.75, .9, .75, FIN); J.head.rotation.z = u > .55 && u < .72 ? sin(t * 16) * .035 : 0; }
    else if (u > .74) { tay(v, 'armL', 1.3, 2.1 + sin(t * 12) * .15, .3, FIN); tay(v, 'armR', -1.3, 2.1 - sin(t * 12) * .15, .3, FIN); v.g.position.y = Math.abs(sin(t * 7)) * .12; }
    else { tay(v, 'armR', -.72 + sin(t * 9) * .22, 1.72, .85, FIN); tay(v, 'armL', .8, .75, -.3, FIN); J.head.rotation.x = .1; J.head.rotation.z = -.08; }   // phẩy tay quạt mát
  };
  C.npc({ id: 'nbeach3', name: 'Cô Rùa Biển Nhặt Rác', block: 'beach', at: [2.4, -10.7], face: 2.5, areas: ['kh', 'kn'], face2: '🐢',
    viec: [{ at: [2.4, -10.7], face: 2.5, anim: nhat, s: 17, bong: '♻️' }, { at: [13.5, -8.1], face: 0, anim: thut, s: 15, bong: '🐢' }, { at: [12.6, 7.3], face: -.5, anim: nhat, s: 17, bong: '🧹' }, { at: [-13.1, -4.3], face: 0, anim: co, s: 12, bong: '🧽' }],
    hello: ['Chào con! Cô là Rùa Biển, đi chậm mà nhặt rác nhanh lắm!', 'Mệt thì cô thụt đầu vào mai, ngủ một giấc là khoẻ.', 'Hôm nay biển gửi cho cô một chiếc dép. Có mỗi một chiếc!', 'Chú Bồ Nông há mỏ ngáp, cô tưởng là cái bao mới!', 'Bạn Cua xây cổng cho cô. Cô chui vào, kẹt luôn cái mai!'],
    helloEn: [C.EN("Hi! I'm Turtle!"), C.EN('I pick up trash.'), C.EN("I am slow. That's okay!"), C.EN('Where is my head? Here!')],
    look: { kind: 'duck', color: XANH, top: '#ffe08a', bottom: '#ff8fab', sleeve: XANH, shoes: '#3f9a58', s: 1.08,
      extraHead(p) {
        // mõm rùa tròn, miệng cười, lông mi hiền, nón rơm cài hoa
        cau(p, 9, 6, 0, .42, .5, .33, .28, .41, XANH2); for (const s of [-1, 1]) { vach(p, s * .08, .55, .895, .05, .05, '#2f6b43'); p.box(s * .1, .31, .85, .16, .04, .05, '#2f6b43', { rz: s * .5, ry: s * .3 }); p.box(s * .29, .745, .54, .13, .035, .04, INK, { rz: -s * .24 }); }
        p.cyl(0, .94, 0, .96, .07, '#f0cf7a', { seg: 14 }); vom(p, 10, 3, 0, .98, 0, .52, .42, .52, '#f7dc93'); p.cyl(0, .99, 0, .55, .13, '#ff7aa2', { seg: 10, r2: .52, open: 1 });
        for (let i = 0; i < 4; i++) hat(p, .36 + cos(i * PI / 2 + .4) * .13, 1.13 + sin(i * PI / 2 + .4) * .13, .46, .12, .12, .06, '#ff5d8f'); hat(p, .36, 1.13, .52, .07, .07, .05, '#ffd23f');
      },
      extraBody(p) {
        // mai to sau lưng, vảy sáu cạnh, viền kem; yếm bụng
        cau(p, 10, 4, 0, .98, -.36, .8, .8, .25, '#ffe9b8'); vom(p, 11, 4, 0, 1, -.4, .72, .56, .72, MAI, { rx: -PI / 2 });
        const vay = (x, y, z, r, c, o) => p.raw(nho('vay', T => new T.ConeGeometry(1, 1, 6, 1, true).translate(0, .5, 0)), x, y, z, r, .1, r, c, { flat: 1, rx: -PI / 2, ...o });
        vay(0, 1, -.92, .25, MAI2); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; vay(cos(a) * .45, 1 + sin(a) * .45, -.78, .2, i % 2 ? '#8fdcb8' : '#6fcfa8', { rx: -PI / 2 + sin(a) * .62, rz: -cos(a) * .62 }); }
        p.cone(0, .46, -.6, .13, .36, XANH, { seg: 5, open: 1, rx: -2.1 }); cau(p, 7, 4, 0, .92, .3, .34, .34, .24, '#fff0c4');
      },
      doNghe(them) {
        for (const a of ['armL', 'armR']) them('vay' + a, p => cau(p, 7, 4, 0, -.68, 0, .22, .3, .11, XANH, { top: XANH2 }), a);
        them('kep', p => { p.box(0, -.12, 0, .16, .5, .16, '#ff7a3d'); p.cyl(0, -.78, 0, .06, .74, '#c3cad6', { seg: 5, open: 1 }); });
        for (const [n, s] of [['k1', 1], ['k2', -1]]) them(n, p => { p.box(s * .1, -.82, 0, .07, .36, .1, '#c3cad6', { rz: s * .32 }); p.box(s * .12, -1.26, 0, .09, .48, .16, '#ff7a3d', { rz: -s * .16 }); }, 'kep');
        them('bao', p => { cau(p, 8, 5, 0, .4, 0, .5, .4, .5, '#3fa9f5'); p.cyl(0, .55, 0, .44, .42, '#3fa9f5', { r2: .38, seg: 8, open: 1 }); p.cyl(0, .92, 0, .42, .1, '#ffffff', { seg: 8 }); p.cyl(-.16, .8, .1, .1, .42, '#7ed957', { seg: 5, rz: .2 }); p.box(.15, .86, -.06, .2, .36, .14, '#ff9f43', { rz: -.25 });
          for (let i = 0; i < 3; i++) { const a = i * 2.094 + PI / 2; tron(p, 3, cos(a) * .15, .42 + sin(a) * .15, .53, .12, '#ffffff', { rz: a }); } });
        them('chai', p => { p.cyl(0, -.24, 0, .12, .32, '#7ed957', { seg: 6, r2: .1 }); p.cyl(0, .08, 0, .05, .14, '#ffffff', { seg: 5 }); });
        them('lon', p => { p.cyl(0, -.15, 0, .13, .32, '#f4574f', { seg: 7 }); p.cyl(0, -.04, 0, .137, .1, '#ffffff', { seg: 7, open: 1 }); });
        them('mut', p => { p.box(0, -.14, .04, .42, .28, .2, '#ffd23f'); hat(p, -.18, .15, .1, .13, .13, .13, '#ffffff', { flat: 1 }); hat(p, .1, .18, .1, .15, .15, .15, '#ffffff', { flat: 1 }); });
      },
      mang(v, a, t) {
        const D = v.D; cat(D.chai); cat(D.lon); cat(D.mut); const w = a === 'walk' ? sin(t * 8) : 0;
        const h = tay(v, 'armR', -.85, 1.05, .6, FIN); kep(v, h.x, h.y, h.z, -1.95, -.35, .03 + Math.max(0, w) * .08);                       // kẹp chĩa chếch lên phía trước, khỏi mặt
        if (a === 'wave' || a === 'cheer') { tay(v, 'armL', 1.15, 2.05 + sin(t * 9) * .25, .4, FIN); bao(v, 1.1, 0, .75); } else { const k = tay(v, 'armL', 1.02, 1.36, .5, FIN); bao(v, k.x + .1, k.y - .98, k.z + .05, w * .1); }
      } } });
})();


// Chủ khu Công Trường Khối Màu: Chị Kỹ Sư Bưởi, mũ cứng vàng, áo phản quang cam, tóc tết, bút chì cài tai, cuộn bản vẽ, thước vuông góc
(function () {
  const PI = Math.PI, SUN = '#ffcb45', CREAM = '#fff8e2', ORANGE = '#ff8a3d', GLOW = '#f6ff9c', HAIR = '#6b3f26', INK = '#2b3560', PINK = '#ff7fa5';
  G.CITY.npc({ id: 'nbuild', name: 'Chị Kỹ Sư Bưởi', block: 'build', at: [-13.4, 2.6], face: .5, areas: ['toan', 'so'], face2: '👷‍♀️',
    look: { kind: 'woman', color: '#ffdcb8', hair: HAIR, top: '#4c7fd6', sleeve: CREAM, shoes: '#c9803f', s: 1.12,
      extraHead(p) {
        p.cyl(0, .92, -.04, .73, .12, SUN, { seg: 20 }); p.ball(0, 1.02, -.04, .72, SUN, { seg: 18, sy: .8, top: '#ffe28a' }); p.cyl(0, .92, -.02, .8, .09, SUN, { seg: 20 }); p.soft(0, .92, .58, .84, .1, .5, SUN, { b: .04 });      // mũ cứng, vành
        p.soft(0, 1.06, -.04, .2, .6, 1.34, '#fff0b5', { b: .09 }); p.cyl(0, 1.16, .6, .17, .1, '#ffffff', { rx: PI / 2 - .2, seg: 14 }); p.cyl(0, 1.18, .69, .1, .04, ORANGE, { rx: PI / 2 - .2, seg: 4, flat: 1 });
        for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) p.ball(s * (.58 + i * .035), .34 - i * .19, .1 + i * .05, .15 - i * .014, HAIR, { seg: 8 }); p.ball(s * .7, -.36, .27, .085, PINK, { seg: 7 }); p.ball(s * .72, -.47, .28, .1, HAIR, { seg: 7 }); }       // tóc tết, nơ hồng
        p.cyl(.62, .56, -.12, .045, .62, ORANGE, { rx: PI / 2 - .1, seg: 6 }); p.cone(.62, .5, .5, .045, .13, '#ffe0b8', { rx: PI / 2 - .1, seg: 6 });                                     // bút chì cài tai
      },
      extraBody(p) {
        p.cyl(0, .86, 0, .54, .7, ORANGE, { seg: 16, r2: .4 }); for (const [y, r] of [[.94, .54], [1.16, .5]]) p.cyl(0, y, 0, r, .09, GLOW, { seg: 16, r2: r - .015, flat: 1 });       // áo phản quang
        p.box(0, .86, .43, .2, .66, .1, CREAM, { rx: -.2 }); for (const s of [-1, 1]) p.box(s * .3, 1.18, .36, .09, .36, .06, GLOW, { rx: -.2, ry: s * .55, flat: 1 });
        p.cyl(0, .76, 0, .6, .13, '#8a5a34', { seg: 16 }); p.box(0, .74, .59, .22, .18, .05, SUN); p.soft(-.4, .52, .47, .28, .27, .14, '#a86f42', { b: .04 }); p.cyl(-.46, .74, .5, .035, .24, '#5fc9f3', { seg: 6 }); p.cyl(-.35, .74, .51, .035, .2, PINK, { seg: 6 });
        p.box(.42, .46, .5, .08, .36, .06, '#b98448'); p.box(.42, .8, .5, .3, .12, .11, '#8b98ac');                                                                              // búa nhỏ bên hông
        p.cyl(-.34, .72, -.6, .13, 1.15, '#ffffff', { seg: 10, rz: -.55 }); p.cyl(-.22, .92, -.6, .14, .14, PINK, { seg: 10, rz: -.55 }); p.cyl(-.02, .72, -.62, .11, 1.05, '#7cc4f5', { seg: 10, rz: -.3 });      // cuộn bản vẽ sau lưng
      } },
    hello: ['Chào con! Chị là Kỹ Sư Bưởi.', 'Nhà của chị xếp bằng khối màu khổng lồ đó con.', 'Con đội mũ cứng rồi xây cùng chị nhé!'] });
})();


// Ba người dân Công Trường: Bác Hải Ly Thợ Mộc (răng to, đuôi bẹt, búa), Bạn Chuột Chũi Đào Đất (mũ đèn, móng hồng, xẻng), Chị Hươu Bản Vẽ (sừng treo giấy, bản vẽ, thước dây, máy ngắm)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', WHITE = '#fffaf0', SUN = '#ffcb45', STEEL = '#93a1b8', WOOD = '#d59a5b', BARK = '#9b6238';

  // ---------- đồ nghề cầm tay: dáng có `bdNghe` được vẽ thêm đồ, `bdMang` đặt lại đồ mỗi hình
  const goc = C.villager, them0 = C.addNpc;
  C.villager = look => {
    const v = goc(look); if (!look.bdNghe) return v; const D = (v.D = {}); v.co = look.bdCo || 0;
    look.bdNghe((ten, ve, cha) => { const p = new C.Paint(); ve(p); D[ten] = p.mesh(); D[ten].giu = /^vuot/.test(ten); (cha ? v.J[cha] || D[cha] : v.g).add(D[ten]); }); datLai(v); look.bdMang(v, 'idle', 0); return v;
  };
  C.addNpc = def => {
    const n = them0(def), v = n.v, mang = def.look.bdMang; if (!mang) return n; const pose = v.pose;
    v.pose = (a, t) => { pose(a, t); datLai(v); mang(v, a, t); }; return n;
  };
  const datLai = v => { v.g.rotation.set(0, 0, 0); v.J.armL.rotation.y = v.J.armR.rotation.y = 0; cui(v, 0); };
  // hình ít mặt
  const kho = {}, nho = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const cau = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('c' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, sx, sy, sz, c, o);
  const vom = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('v' + a + '_' + b, T => new T.SphereGeometry(1, a, b, 0, 2 * PI, 0, PI / 2)), x, y, z, sx, sy, sz, c, o);
  const hat = (p, x, y, z, sx, sy, sz, c, o) => p.raw(nho('h', T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, sx, sy, sz, c, o);
  const tron = (p, n, x, y, z, r, c, o) => p.raw(nho('t' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const vach = (p, x, y, z, w, h, c, o) => p.raw(nho('p', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const vong = (p, n, x, y, z, r, k, c, o) => p.raw(nho('o' + n + (k / r).toFixed(2), T => new T.TorusGeometry(1, k / r, 3, n)), x, y, z, r, r, r, c, o);
  // bỏ mặt của quả cầu có sẵn (tâm x y z, bán kính) đã bị che kín hoặc được vẽ lại gọn hơn; giữ điểm để hệ thống chớp mắt tìm đúng chỗ
  const boCau = (p, x, y, z, a, b, c) => { const P = p.P, o = i => abs(Math.hypot((P[i * 3] - x) / a, (P[i * 3 + 1] - y) / b, (P[i * 3 + 2] - z) / c) - 1) < .02, I = p.I, K = []; for (let i = 0; i < I.length; i += 3) if (!(o(I[i]) && o(I[i + 1]) && o(I[i + 2]))) K.push(I[i], I[i + 1], I[i + 2]); p.I = K; };
  const dau = (p, c) => { boCau(p, 0, .56, 0, .62, .5828, .62); boCau(p, 0, .42, .5, .23, .1725, .161); boCau(p, 0, .5, .66, .075, .075, .075); cau(p, 14, 9, 0, .56, 0, .622, .585, .622, c); };
  // que nối hai điểm trên mặt phẳng x-y
  const que = (p, x1, y1, x2, y2, z, r, c, r2 = r) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { seg: 5, open: true, r2, rz: -Math.atan2(x2 - x1, y2 - y1) });

  // cúi người quanh hông: thân, đầu, vai cùng nghiêng
  const cui = (v, a) => {
    const J = v.J, c = cos(a), s = sin(a), h = .95 + (v.co || 0); J.body.rotation.x = a; J.body.position.set(0, .55 - .55 * c, -.55 * s); J.head.position.set(0, .55 + h * c, h * s);
    J.armL.position.set(.46, .55 + .87 * c, .87 * s); J.armR.position.set(-.46, .55 + .87 * c, .87 * s);
  };
  // đưa tay về phía một điểm, trả về chỗ bàn tay
  let X, DOWN; const H = {};
  const tay = (v, ten, x, y, z, dai = .72) => {
    if (!X) { const T = window.THREE; X = new T.Vector3(); DOWN = new T.Vector3(0, -1, 0); H.armL = new T.Vector3(); H.armR = new T.Vector3(); }
    const a = v.J[ten], h = H[ten]; X.set(x, y, z).sub(a.position).normalize(); a.quaternion.setFromUnitVectors(DOWN, X); return h.copy(X).multiplyScalar(dai).add(a.position);
  };
  const dat = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); return o; };
  const an = v => { for (const k in v.D) if (!v.D[k].giu) v.D[k].visible = false; };
  // khung chính [mốc, giá trị, …], đi êm giữa hai mốc
  const K = (u, A) => { for (let i = 0; i < A.length - 2; i += 2) if (u < A[i + 2]) { let k = Math.max(0, (u - A[i]) / (A[i + 2] - A[i])); k = k * k * (3 - 2 * k); return A[i + 1] + (A[i + 3] - A[i + 1]) * k; } return A[A.length - 1]; };
  // mảnh vụn bắn ra từ (x, y, z), rơi theo vòng cung
  const ban = (o, u, x, y, z, vx, vy, vz) => { if (u < 0 || u > 1) { o.visible = false; return; } dat(o, x + vx * u, Math.max(.05, y + vy * u - 2.4 * u * u), z + vz * u, u * 9, 0, u * 7); };

  // ==================== 1. BÁC HẢI LY ====================
  const NAU = '#a5683a', NAU2 = '#7a4526', KEM = '#f6dcb4';
  const duoi = (v, a, y = 0) => { const d = v.D.duoi; d.visible = true; d.rotation.set(a, y, 0, 'YXZ'); };                      // a > 0: vểnh lên
  // đóng đinh lên rào: giơ búa cao, gõ hai cái
  const GO = [0, -.7, .3, -.95, .4, 1.5, .52, .5, .62, 1.5, .8, 1.5, 1, -.7], GOY = [0, 1.5, .3, 1.75, .4, 1.12, .52, 1.35, .62, 1.12, .8, 1.12, 1, 1.5];
  const dongDinh = (v, t) => {
    an(v); const u = (t / 1.5) % 1, y = K(u, GOY), J = v.J; cui(v, u > .36 && u < .85 ? .14 : .04); const h = tay(v, 'armR', -.3, y, .7); dat(v.D.bua, h.x, h.y, h.z, K(u, GO), .12);
    tay(v, 'armL', .28, 1, .7); J.head.rotation.set(.16, -.08, sin(t * 1.4) * .04); duoi(v, .28 + (u > .4 && u < .7 ? sin(u * 60) * .1 : 0)); v.g.position.y = 0;
  };
  // cưa khúc gỗ trên giá
  const cua = (v, t) => {
    an(v); const s = sin(t * 4.6), J = v.J; cui(v, .2 + s * .1); dat(v.D.gia, 0, 0, 1.2); const h = tay(v, 'armR', -.16, 1.12, .8); dat(v.D.cua, h.x + .02, 1.0, h.z, .06 + s * .03);
    tay(v, 'armL', .55, .95, 1); J.head.rotation.set(.12, -.1, s * .03); duoi(v, .3 - s * .12);
    const k = (t * 1.46) % 1; ban(v.D.dam1, k, -.14, .75, 1.1, -.5, .5, .5); ban(v.D.dam2, (k + .5) % 1, -.14, .75, 1.1, .45, .4, .6);
  };
  // gặm gỗ như gặm bắp
  const gam = (v, t) => {
    an(v); const u = (t / 5) % 1, nhai = u > .78, J = v.J, x = K(u, [0, -.3, .7, .3, .85, .3, 1, -.3]), y = nhai ? 1.42 : 1.52, r = nhai ? 0 : abs(sin(t * 13));
    dat(v.D.bap, x, y, .84, t * 1.2 % (2 * PI)); tay(v, 'armL', x * .5 + .6, y, .8); tay(v, 'armR', x * .5 - .6, y, .8);
    J.head.rotation.set(nhai ? -.1 : .1 + r * .09, 0, nhai ? sin(t * 9) * .1 : 0); J.head.position.y += nhai ? abs(sin(t * 9)) * .04 : 0; duoi(v, .35 + sin(t * 6) * .16);
    if (!nhai) { const k = (t * 2) % 1; ban(v.D.dam1, k, x * .3, 1.55, .95, -.7, .8, .5); ban(v.D.dam2, (k + .45) % 1, x * .3, 1.55, .95, .7, .9, .4); }
  };
  // vỗ đuôi làm trống: bùm, bùm, chát!
  const VO = [0, .75, .12, -.44, .24, .7, .36, -.44, .5, .95, .6, -.44, .7, .2, 1, .75];
  const voDuoi = (v, t) => {
    an(v); const u = (t / 1.9) % 1, a = K(u, VO), J = v.J, k = sin(t * 3.3); v.g.rotation.y = 2.1; duoi(v, a); J.head.rotation.set(-.04, -.75, k * .12); J.body.rotation.z = k * .06; v.g.position.y = a < -.3 ? .06 : 0;
    tay(v, 'armL', 1, 1.35 + a * .5, .5); tay(v, 'armR', -1, 1.85 - a * .5, .5);
  };
  C.npc({ id: 'nbuild1', name: 'Bác Hải Ly Thợ Mộc', block: 'build', at: [14.2, 11.97], face: 0, areas: ['toan', 'kn'], face2: '🦫',
    viec: [{ at: [14.2, 11.97], face: 0, anim: dongDinh, s: 14, bong: '🔨' }, { at: [.7, -2.3], face: .25, anim: gam, s: 14, bong: '🪵' }, { at: [-12.7, 11.1], face: .7, anim: cua, s: 15, bong: '🪚' }, { at: [-11.6, -.6], face: .3, anim: voDuoi, s: 12, bong: '🥁' }],
    hello: ['Cốc cốc cốc! Bác Hải Ly đây, răng bác to nhất phố!', 'Quên mang cưa hả? Không sao, bác gặm một lúc là đứt!', 'Hôm qua bác đói quá, gặm luôn cái ghế vừa đóng xong!', 'Bạn Chuột Chũi đào hố, bác đứng canh cho cả phố đi vòng!', 'Chị Hươu đo gỗ kỹ lắm, đo cả cái đuôi của bác cơ!'],
    helloEn: [C.EN("Hi! I'm Beaver!"), C.EN('Look at my big teeth!'), C.EN('Bang, bang, bang!'), C.EN('Yum! I love wood!')],
    look: { kind: 'bear', color: NAU, top: '#e2503f', bottom: '#3d6aa8', shoes: '#7a4b2c', s: 1.12,
      extraHead(p) {
        // má phồng, mũi to, hai răng cửa khổng lồ, lông mày rậm, mũ len
        dau(p, NAU); for (const s of [-1, 1]) { boCau(p, s * .45, 1.02, 0, .2, .2, .12); cau(p, 6, 4, s * .63, .66, -.06, .1, .14, .11, NAU2); } for (const s of [-1, 1]) cau(p, 8, 5, s * .2, .37, .55, .25, .2, .2, KEM); cau(p, 7, 4, 0, .53, .74, .15, .11, .1, '#3a231a');
        for (const s of [-1, 1]) p.box(s * .1, -.01, .76, .185, .33, .07, '#ffffff', { flat: 1 }); p.box(0, 0, .755, .03, .3, .05, '#b9a995', { flat: 1 }); p.box(0, .29, .74, .4, .05, .08, '#7c2f30');
        for (const s of [-1, 1]) p.box(s * .23, .76, .55, .25, .08, .1, NAU2, { rz: -s * .22 });
        vom(p, 12, 3, 0, .84, -.05, .6, .56, .58, '#d8402f'); p.cyl(0, .8, -.05, .64, .17, '#ffe3a1', { seg: 12, open: true }); hat(p, 0, 1.45, -.05, .15, .15, .15, '#ffe3a1');
      },
      extraBody(p) {
        // yếm bò, túi, đai đồ nghề
        cau(p, 9, 5, 0, .9, .12, .52, .46, .46, '#4a7cc0'); p.box(0, .92, .5, .5, .34, .09, '#4a7cc0', { rx: -.2 }); vach(p, 0, 1.06, .585, .3, .2, SUN, { rx: -.2 });
        for (const s of [-1, 1]) p.box(s * .24, 1.16, .39, .1, .42, .06, '#4a7cc0', { rx: -.35 });
        p.cyl(0, .66, 0, .57, .12, '#6b4428', { seg: 12, open: true }); p.box(.42, .46, .42, .26, .26, .16, '#b9763f', { ry: .7 }); p.cyl(.4, .66, .46, .04, .24, STEEL, { seg: 5 }); p.cyl(.5, .66, .38, .04, .2, '#ff8a3d', { seg: 5 });
      },
      bdNghe(them) {
        them('duoi', p => {
          cau(p, 10, 5, 0, .02, -.78, .42, .085, .68, NAU2); p.cyl(0, 0, .06, .17, .4, NAU, { seg: 6, r2: .2, rx: -PI / 2, open: true });
          for (let i = 0; i < 4; i++) { const z = -.4 - i * .25, w = .54 * Math.sqrt(1 - ((z + .78) / .72) ** 2); for (const f of [.105, -.065]) p.box(0, f - .01, z, w, .02, .035, '#c48a58', { flat: 1 }); }
          for (const f of [.11, -.07]) p.box(0, f - .01, -.8, .035, .02, 1.05, '#c48a58', { flat: 1 });
        });
        them('bua', p => { p.cyl(0, -.2, 0, .055, 1, WOOD, { seg: 6 }); p.box(0, .62, .04, .27, .28, .5, STEEL); p.box(0, .6, .31, .34, .32, .12, '#6f7d95'); p.box(0, .67, -.32, .16, .18, .24, '#6f7d95'); p.cyl(0, -.2, 0, .075, .3, '#e2503f', { seg: 6 }); });
        them('gia', p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .5, 0, e * .24, .1, 1.05, .1, SUN, { rx: -e * .42 }); p.cyl(1, .74, 0, .22, 2, BARK, { rz: PI / 2, seg: 8 }); for (const s of [-1, 1]) for (const r of [.2, .11]) tron(p, 8, s * 1.005, .74, 0, r, r > .15 ? '#f0cd96' : '#c98d50', { ry: s * PI / 2 }); });
        them('cua', p => { p.box(0, -.2, .62, .035, .26, 1.1, '#dbe4f0', { flat: 1 }); for (let i = 0; i < 6; i++) p.box(0, -.25, .2 + i * .17, .035, .1, .1, '#dbe4f0', { rx: PI / 4 }); p.box(0, -.18, -.02, .13, .36, .22, '#e2503f'); });
        them('bap', p => { for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .15, .5, BARK, { seg: 7, r2: .16, rz: -s * PI / 2 }); tron(p, 7, s * .705, 0, 0, .13, '#f0cd96', { ry: s * PI / 2 }); } p.cyl(.24, 0, 0, .095, .48, '#f0cd96', { seg: 6, rz: PI / 2, open: true }); });
        for (const k of ['dam1', 'dam2']) them(k, p => p.box(0, -.05, 0, .16, .05, .1, '#f0cd96', { flat: 1 }));
      },
      bdMang(v, a, t) {
        an(v); v.D.duoi.position.set(0, .56, -.4); duoi(v, .3 + sin(t * (a === 'walk' ? 8 : 2)) * .08, sin(t * 1.7) * .15);
        // búa vác vai phải, đầu búa ở phía sau
        const h = tay(v, 'armR', -.86, 1.15, .5); dat(v.D.bua, h.x, h.y, h.z, -.75, 0, .24);
      } } });

  // ==================== 2. BẠN CHUỘT CHŨI ====================
  const LONG = '#6d6482', LONG2 = '#575069', HONG = '#ffa3ad', DAT = '#a9764a', DAT2 = '#8a5a36', CAT = '#f4cd7c', VUOT = .92;
  const cam = (v, x, y, z, rx, ry, rz) => dat(v.D.xeng, x, y, z, rx, ry, rz);
  // xúc cát ở đống cát rồi hất qua vai
  const XUC = { cui: [0, .1, .2, .42, .36, .46, .55, .02, .7, -.06, 1, .1], y: [0, 1.15, .2, .8, .36, .85, .55, 1.4, .68, 1.75, 1, 1.15], x: [0, -.25, .36, -.25, .55, -.35, .68, -.7, 1, -.25], rx: [0, -.95, .2, -.75, .36, -1.05, .55, -1.5, .68, -2.3, .82, -2.2, 1, -.95] };
  const xuc = (v, t) => {
    an(v); const u = (t / 2.6) % 1, rx = K(u, XUC.rx), J = v.J; cui(v, K(u, XUC.cui)); J.head.rotation.set(.1, u > .55 && u < .8 ? -.35 : 0, 0); const h = tay(v, 'armR', K(u, XUC.x), K(u, XUC.y), .9, VUOT); cam(v, h.x, h.y, h.z, rx, .1);
    tay(v, 'armL', h.x + .15, h.y + cos(rx) * -.45, h.z - sin(rx) * .45, VUOT); const n = v.D.nam; n.visible = u > .3 && u < .62; ban(v.D.vun1, (u - .62) / .35, -.8, 2.1, -.3, -.6, 1, -1.2); ban(v.D.vun2, (u - .65) / .35, -.8, 2.2, -.1, -.2, 1.2, -1);
  };
  // chui xuống hang rồi thò đầu lên ú oà
  const CHUI = [0, .62, .1, .52, .42, .52, .5, 3.1, .58, 3.1, .66, .3, .7, .62, 1, .62];
  const chui = (v, t, n) => {
    an(v); const u = (t / 7) % 1, d = K(u, CHUI), s = v.g.scale.y, J = v.J, len = u > .6 && u < .8; v.g.position.y = -d; dat(v.D.hang, 0, d / s, 0);
    if (len) { tay(v, 'armL', 1.1, 2.3 + sin(t * 11) * .15, .5, VUOT); tay(v, 'armR', -1.1, 2.3 - sin(t * 11) * .15, .5, VUOT); J.head.rotation.set(-.12, 0, sin(t * 8) * .08); }
    else { tay(v, 'armL', .72, .98, .85, VUOT); tay(v, 'armR', -.72, .98, .85, VUOT); J.head.rotation.set(.04, sin(t * 1.9) * .6, 0); }
    ban(v.D.vun1, (u - .6) / .16, -.5, .5 + d / s, .5, -1, 2, .6); ban(v.D.vun2, (u - .61) / .16, .5, .5 + d / s, .5, 1, 2.1, .5);
  };
  // chói mắt vì ngọn đèn đường, che mắt rồi hé nhìn
  const choi = (v, t) => {
    an(v); const u = (t / 4) % 1, he = K(u, [0, 0, .45, 0, .55, 1, .82, 1, .9, 0, 1, 0]), J = v.J; cui(v, -.07); J.head.rotation.set(-.1, .15 - he * .15, he ? .1 : sin(t * 7) * .04);
    tay(v, 'armL', .3 + he * .55, 2.1 - he * .5, .95, VUOT + .08); tay(v, 'armR', -.3, 2.1, .95, VUOT + .08); v.g.position.y = he > .9 ? 0 : abs(sin(t * 7)) * .03; dat(v.D.xeng, -1.05, 1.56, -.1, .05, .4, -.06);
  };
  // ăn mì: gắp, kéo dài, hút sụp
  const GAP = [0, 0, .2, 0, .45, 1, .6, 1, .72, 1, .85, 0, 1, 0];
  const anMi = (v, t) => {
    an(v); const u = (t / 3.6) % 1, k = K(u, GAP), hut = K(u, [0, 1, .5, 1, .72, .05, .99, .05, 1, 1]), J = v.J; tay(v, 'armL', .12, 1.02, .85, VUOT); dat(v.D.to, .02, 1.0, .98); const y = 1.24 + k * .5;
    const q = tay(v, 'armR', -.42, y + .1, .95, VUOT); dat(v.D.dua, q.x, q.y, q.z + .06, -.2, .1, 1.2); if (k > .05 && hut > .1) { dat(v.D.mi, 0, y, 1.0); v.D.mi.scale.y = Math.max(.05, (y - 1.2) * hut); }
    J.head.rotation.set(k > .6 ? -.02 : .16, 0, u > .74 && u < .98 ? sin(t * 12) * .06 : 0);
  };
  C.npc({ id: 'nbuild2', name: 'Bạn Chuột Chũi Đào Đất', block: 'build', at: [3.7, -1.5], face: 0, areas: ['kh', 'en'], face2: '⛏️',
    viec: [{ at: [3.7, -1.5], face: 0, anim: chui, s: 16, bong: '🕳️' }, { at: [12.9, -.05], face: .59, anim: xuc, s: 15, bong: '⛏️' }, { at: [13.3, 7.1], face: -.2, anim: anMi, s: 14, bong: '🍜' }, { at: [-13, 7.6], face: -.4, anim: choi, s: 11, bong: '😎' }],
    hello: ['Ú oà! Tớ là Chuột Chũi, tớ vừa chui từ dưới đất lên!', 'Tớ đào đường hầm sang tiệm bánh, ai ngờ chui lên đống cát!', 'Trời sáng quá, tớ chói mắt! Bật đèn lên cho dễ nhìn nào.', 'Bác Hải Ly gõ búa cốc cốc, trần hang nhà tớ rung rinh!', 'Chị Hươu vẽ đường cho tớ, tớ cầm ngược bản vẽ mất rồi!'],
    helloEn: [C.EN("Peekaboo! I'm Mole!"), C.EN('Dig, dig, dig!'), C.EN('My hat has a light!'), C.EN('Too bright! Where am I?')],
    look: { kind: 'bear', color: LONG, top: '#ff9a3d', bottom: '#2f8f86', sleeve: LONG, shoes: '#ffd23f', s: .96,
      extraHead(p) {
        // mắt kính tròn sáng, mũi hồng nhọn dài, ria
        dau(p, LONG); for (const s of [-1, 1]) { boCau(p, s * .45, 1.02, 0, .2, .2, .12); tron(p, 12, s * .225, .61, .6, .19, '#fff6dc', { ry: s * .2 }); vong(p, 12, s * .225, .61, .61, .2, .035, '#ff7a3d', { ry: s * .2 }); }
        p.box(0, .6, .63, .09, .05, .05, '#ff7a3d'); p.cyl(0, .4, .5, .25, .5, '#8f86a6', { seg: 9, r2: .11, rx: PI / 2 - .06, open: true }); cau(p, 8, 5, 0, .42, 1.03, .16, .14, .13, '#ff7f93'); tron(p, 6, -.05, .49, 1.15, .035, '#ffffff', { rx: -.5 });
        for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .34, .36 + e * .05, .82, .34, .02, .02, '#ffffff', { rz: s * e * .16, flat: 1 }); p.box(0, .16, .62, .15, .1, .05, '#ffffff');
        // mũ thợ mỏ có đèn to
        vom(p, 13, 3, 0, .84, -.03, .72, .62, .72, '#19b0a5'); p.cyl(0, .82, 0, .84, .08, '#128d86', { seg: 14 }); p.box(0, 1.36, -.12, .16, .14, .75, '#fff0b5');
        p.cyl(0, 1.16, .5, .2, .26, INK, { rx: PI / 2 - .1, seg: 9, r2: .27 }); tron(p, 10, 0, 1.19, .775, .23, '#fffbd0', { rx: -.1 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; if (i !== 4) p.box(cos(a) * .38, 1.19 + sin(a) * .38 - .07, .72, .05, .14, .03, SUN, { flat: 1 }); }
      },
      extraBody(p) {
        // bụng tròn, yếm xanh, khăn chấm, đuôi cộc
        cau(p, 10, 6, 0, .86, .08, .57, .5, .54, '#2f8f86'); p.box(0, .95, .52, .46, .3, .1, '#2f8f86', { rx: -.3 }); vach(p, 0, 1.06, .615, .24, .15, '#ffd23f', { rx: -.3 }); for (const s of [-1, 1]) p.box(s * .24, 1.18, .37, .1, .38, .06, '#2f8f86', { rx: -.4 });
        p.cyl(0, 1.36, 0, .46, .16, '#ff5d6c', { seg: 10, r2: .4, open: true }); p.cone(0, .7, -.52, .1, .4, HONG, { seg: 5, rx: -1.9, open: true });
      },
      bdNghe(them) {
        for (const a of ['armL', 'armR']) { them('vuot' + a, p => { cau(p, 7, 4, 0, -.78, .02, .25, .22, .15, HONG); for (let i = -1; i < 2; i++) p.cone(i * .14, -.9, .03, .07, .24, '#fff1dc', { seg: 4, rx: PI, rz: -i * .25, open: true }); }, a); }
        them('xeng', p => { p.cyl(0, -.9, 0, .055, 1.35, WOOD, { seg: 5, open: true }); p.box(0, .42, 0, .36, .11, .11, '#ff5d6c'); p.box(0, -1.32, 0, .5, .5, .07, STEEL); p.box(.115, -1.435, 0, .325, .325, .06, STEEL, { rz: PI / 4 }); });
        them('nam', p => { hat(p, 0, -1.12, .14, .3, .32, .2, CAT); }, 'xeng');
        them('hang', p => { vom(p, 13, 3, 0, 0, 0, 1.18, .52, 1.18, DAT, { top: '#c08c5a' }); tron(p, 12, 0, .53, 0, .64, '#3c2618', { rx: -PI / 2 }); for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; hat(p, cos(a) * .72, .46, sin(a) * .72, .2, .15, .2, i % 2 ? DAT : DAT2); } });
        for (const [k, c] of [['vun1', CAT], ['vun2', DAT]]) them(k, p => { hat(p, 0, 0, 0, .14, .12, .13, c); p.box(.24, .08, 0, .12, .11, .1, c); });
        them('to', p => { p.cyl(0, 0, 0, .2, .3, '#ff5d6c', { seg: 9, r2: .38 }); p.cyl(0, .22, 0, .372, .06, '#ffffff', { seg: 9, r2: .385, open: true }); tron(p, 9, 0, .27, 0, .345, '#ffe08a', { rx: -PI / 2 }); hat(p, .15, .3, .08, .12, .07, .12, '#7bcf6a'); hat(p, -.16, .3, -.05, .1, .08, .1, '#ff9f55'); });
        them('dua', p => { for (const s of [-1, 1]) p.box(s * .035, -.6, 0, .035, .8, .035, '#8a4b2a', { rz: s * .03, flat: 1 }); });
        them('mi', p => { for (let i = -1; i < 2; i++) p.box(i * .07, -1, 0, .045, 1, .045, i ? '#ffd76a' : '#ffe9a0', { flat: 1 }); });
      },
      bdMang(v, a, t) {
        an(v);
        const h = tay(v, 'armR', -1.05, 1.02, .5, VUOT); cam(v, h.x, h.y, h.z, PI - .32, 0, -.2);                       // xẻng vác vai, lưỡi xẻng ở trên cao phía sau
      } } });

  // ==================== 3. CHỊ HƯƠU ====================
  const VANG = '#dd9c5e', KEM3 = '#fff1da', SUNG = '#8f6444', XANH = '#2f74d6', DAI = .74;
  const noi = (o, A, B) => { const dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, L = Math.hypot(dx, dy, dz) || .01; dat(o, A.x, A.y, A.z, -Math.asin(dy / L), Math.atan2(dx, dz)); o.scale.z = L; };
  const kep = v => dat(v.D.cuon, .66, 1.0, -.5, PI / 2 - .12);                                           // cuộn bản vẽ kẹp nách trái
  // kéo thước dây từ đất lên đo chồng khối, thước bật về cái tách làm giật mình
  const KEO = [0, 0, .12, 0, .5, 1, 1, 1], DAY = [0, 1, .76, 1, .8, .02, .94, .02, 1, 1], DAT0 = { x: 0, y: 0, z: 0 };
  const doDac = (v, t) => {
    an(v); const u = (t / 5) % 1, k = K(u, KEO) * K(u, [0, 1, .84, 1, 1, 0]), r = K(u, DAY), giat = u > .78 && u < .9, J = v.J, nhay = giat ? sin((u - .78) / .12 * PI) * .28 : 0, B = tay(v, 'armR', -1.0 - k * .6, 1.0 + k * 1.15, .42 - k * .4, DAI);
    dat(v.D.hop, B.x, B.y - .1, B.z + .06); DAT0.x = B.x; DAT0.z = B.z + .06; DAT0.y = .06 + (B.y - .1) * (1 - r); noi(v.D.day, DAT0, v.D.hop.position); tay(v, 'armL', .75, .95, .5, DAI);
    J.head.rotation.set(giat ? -.25 : .16 - k * .34, giat ? 0 : -.5, giat ? .12 : 0); v.g.position.y = nhay;
  };
  // ngắm máy đo ba chân, vẫy tay bảo dịch sang bên
  const ngam = (v, t) => {
    an(v); const u = (t / 6) % 1, ngo = K(u, [0, 0, .6, 0, .68, 1, .9, 1, 1, 0]), k = sin(t * 5), J = v.J; cui(v, .16 - ngo * .14); dat(v.D.may, .2, 0, 1.42); v.D.may.scale.y = 1.2;
    J.head.rotation.set(.04, ngo * .5, .1 - ngo * .2); tay(v, 'armR', 0, 1.85, 1.1, DAI); tay(v, 'armL', 1.2 + k * .25, 1.75, .35, DAI);
  };
  // xem bản vẽ: xoay ngược xoay xuôi, à, ra là cầm ngược!
  const XOAY = [0, 0, .32, 0, .44, PI, .7, PI, .82, 2 * PI, 1, 2 * PI], NGHIENG = [0, 0, .1, .22, .32, .22, .44, -.25, .7, -.25, .8, 0, 1, 0];
  const banVe = (v, t) => {
    an(v); const u = (t / 7) % 1, r = K(u, XOAY), J = v.J, mo = sin(r) * .3; dat(v.D.ve, 0, 1.12 + sin(t * 1.6) * .02, .95, -.3, 0, r); tay(v, 'armL', .8, 1.12 + mo, .75, DAI); tay(v, 'armR', -.8, 1.12 - mo, .75, DAI);
    J.head.rotation.set(u > .84 ? -.08 + sin(t * 9) * .08 : .2, 0, K(u, NGHIENG)); v.g.position.y = u > .84 ? abs(sin(t * 6)) * .06 : 0;
  };
  // vẽ bằng cây bút chì to, thỉnh thoảng gãi sừng nghĩ ngợi
  const ve = (v, t) => {
    an(v); const u = (t / 6) % 1, nghi = K(u, [0, 0, .62, 0, .7, 1, .9, 1, 1, 0]), J = v.J, x = -.02 + sin(t * 3.1) * .14, y = 1.22 + sin(t * 6.3) * .05; dat(v.D.bang, .1, 1.0, .9, -.75); tay(v, 'armL', .5, 1, .85, DAI);
    const h = tay(v, 'armR', x + (-.95 - x) * nghi, y + (2.3 - y) * nghi, .75 - nghi * .5, DAI); dat(v.D.but, h.x, h.y, h.z, -.5 + nghi * .3, 0, .45 + nghi * .5); J.head.rotation.set(.22 - nghi * .3, nghi * .3, nghi * .14);
  };
  C.npc({ id: 'nbuild3', name: 'Chị Hươu Bản Vẽ', block: 'build', at: [-2.6, -2.3], face: .1, areas: ['ve', 'so'], face2: '🦌',
    viec: [{ at: [-2.6, -2.3], face: .1, anim: banVe, s: 15, bong: '🗺️' }, { at: [-14.5, -2.4], face: -.55, anim: doDac, s: 15, bong: '📏' }, { at: [-11.8, 14.7], face: .4, anim: ve, s: 13, bong: '✏️' }, { at: [12.5, 4.5], face: -1.5, anim: ngam, s: 13, bong: '🔭' }],
    hello: ['Chào em! Chị là Hươu, việc gì chị cũng phải đo đã!', 'Chị treo bản vẽ lên sừng cho khỏi quên. Tiện ghê chưa!', 'Toà nhà khối màu kia, chị vẽ hết ba cây bút chì đấy!', 'Bác Hải Ly gặm mất cái thước gỗ của chị rồi, hu hu!', 'Chuột Chũi ơi, đào bên trái cơ mà! Bạn ấy lại nhầm rồi.'],
    helloEn: [C.EN("Hi! I'm Deer. I draw houses!"), C.EN('How long is it? Measure!'), C.EN('Look! A big blue plan!'), C.EN('Oh no! It is upside down!')],
    look: { kind: 'cow', color: VANG, top: '#ff8fb4', bottom: '#5a4a9c', sleeve: WHITE, shoes: '#6b3f2a', tail: false, s: 1.04, bdCo: .2,
      extraHead(p) {
        // tai lá, sừng nhánh, đốm trắng, lông mi, nơ
        dau(p, VANG);
        for (const s of [-1, 1]) {
          boCau(p, s * .66, .66, 0, .2, .16, .1); cau(p, 7, 4, s * .82, .82, -.04, .34, .15, .1, VANG, { rz: s * .35 }); cau(p, 6, 3, s * .84, .82, .04, .23, .09, .06, '#ffc9b8', { rz: s * .35 });
          que(p, s * .24, 1.02, s * .42, 1.48, -.06, .085, SUNG, .07); que(p, s * .42, 1.46, s * .36, 1.92, -.06, .07, SUNG, .035); que(p, s * .4, 1.4, s * .8, 1.7, -.06, .065, SUNG, .03); que(p, s * .31, 1.2, s * .08, 1.42, -.02, .055, SUNG, .025);
          for (const e of [0, 1]) p.box(s * (.325 + e * .02), .66 - e * .055, .535, .1, .025, .03, INK, { rz: s * (.6 - e * .45), ry: s * .5 }); p.box(s * .2, .785, .54, .16, .035, .05, SUNG, { rz: -s * .12, ry: s * .3 }); hat(p, s * .14, 1.0, .4, .07, .05, .05, KEM3); hat(p, s * .36, .92, .36, .06, .06, .05, KEM3);
          p.cone(s * .3, 1.2 + .03, .24, .15, .3, '#ff5d8f', { seg: 6, rz: s * (PI / 2 + .1) });
        }
        cau(p, 8, 5, 0, .38, .58, .27, .22, .3, KEM3); cau(p, 6, 4, 0, .5, .85, .1, .08, .07, INK); for (const s of [-1, 1]) p.box(s * .055, .265, .83, .13, .035, .05, '#a8434f', { rz: s * .42 }); hat(p, 0, 1.2, .25, .09, .1, .08, '#ffd23f');
        // tờ bản vẽ nhỏ kẹp trên sừng, bút chì gác sừng
        p.box(.74, 1.2, -.04, .42, .46, .025, XANH, { rz: .06, flat: 1 }); for (const f of [1, -1]) { vach(p, .74, 1.4, -.04 + f * .02, .24, .16, WHITE, { ry: f > 0 ? 0 : PI }); p.raw(nho('tg', T => new T.CircleGeometry(1, 3).rotateZ(PI / 2)), .74, 1.53, -.04 + f * .021, .17, .11, 1, SUN, { flat: 1, ry: f > 0 ? 0 : PI }); } p.box(.74, 1.62, -.03, .08, .13, .07, '#ff5d5d');
      },
      extraBody(p) {
        // cổ cao, váy xoè, ống bút, thước vuông bên hông, đuôi trắng
        p.cyl(0, 1.42, 0, .3, .5, VANG, { seg: 9, r2: .24, open: true }); p.cyl(0, 1.44, 0, .4, .13, WHITE, { seg: 10, r2: .3, open: true });
        p.cyl(0, .42, 0, .66, .5, '#7d68cc', { seg: 12, r2: .47, open: true }); p.cyl(0, .42, 0, .675, .09, SUN, { seg: 12, r2: .665, open: true }); p.cyl(0, .86, 0, .475, .1, '#6b3f2a', { seg: 12, open: true });
        p.box(-.5, .62, .34, .24, .28, .14, SUN, { ry: -.9 }); p.box(-.53, .7, .37, .12, .12, .14, INK, { ry: -.9 });                                        // hộp thước dây đeo hông
        cau(p, 6, 4, 0, .95, -.55, .14, .22, .14, '#ffffff', { rx: -.4 }); for (const [x, y] of [[-.12, 1.25], [.12, 1.05]]) hat(p, x, y, .42 - (y - 1) * .12, .05, .05, .03, WHITE);
      },
      bdNghe(them) {
        const nha = (p, f, k = 1) => { const z = f * .025, w = (x, y, a, b, c = WHITE, rz = 0) => vach(p, f * x * k, y * k, z, a * k, b * k, c, { ry: f > 0 ? 0 : PI, rz }); w(0, -.36, 1.05, .05); for (const s of [-1, 1]) { w(s * .38, -.1, .05, .5); w(s * .2, .26, .05, .5, SUN, s * .93); w(s * .2, -.06, .17, .17); } w(0, .13, .8, .05); w(0, -.22, .16, .26, SUN); };
        them('cuon', p => { p.cyl(0, 0, 0, .15, 1.35, XANH, { seg: 8 }); p.cyl(0, .5, 0, .165, .12, '#ff5d5d', { seg: 8, open: true }); for (const y of [1.36, -.01]) { tron(p, 8, 0, y, 0, .15, WHITE, { rx: y > 1 ? -PI / 2 : PI / 2 }); tron(p, 8, 0, y > 1 ? y + .01 : y - .01, 0, .08, XANH, { rx: y > 1 ? -PI / 2 : PI / 2 }); } });
        them('ve', p => { p.box(0, -.52, 0, 1.55, 1.04, .035, XANH, { flat: 1 }); nha(p, 1); nha(p, -1); });
        them('hop', p => { p.box(0, 0, 0, .34, .34, .2, SUN); tron(p, 8, 0, .17, .105, .11, '#ff5d5d'); tron(p, 8, 0, .17, -.105, .11, '#ff5d5d', { ry: PI }); });
        them('day', p => { p.box(0, -.015, .5, .17, .03, 1, '#fff27a', { flat: 1 }); for (let i = 1; i < 9; i++) p.box(.04, -.02, i / 9, .1, .04, .016, i % 3 ? INK : '#ff3d3d', { flat: 1 }); });
        them('may', p => { for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + PI; p.cyl(sin(a) * .5, 0, cos(a) * .5, .05, 1.62, SUN, { seg: 5, open: true, rx: -cos(a) * .3, rz: sin(a) * .3 }); } p.cyl(0, 1.5, 0, .2, .12, INK, { seg: 8 }); p.box(0, 1.62, 0, .34, .4, .36, '#ff8a3d'); p.cyl(0, 1.86, -.22, .09, .66, '#e9eef6', { seg: 8, rx: PI / 2, r2: .14 }); p.cyl(0, 1.86, .43, .16, .08, INK, { seg: 8, rx: PI / 2 }); tron(p, 8, 0, 1.86, .515, .12, '#8fd9ff'); });
        them('bang', p => { p.box(0, -.42, 0, .95, .85, .05, WOOD); p.box(0, -.38, .03, .82, .74, .02, XANH, { flat: 1 }); p.at(0, 0, .02, 0, q => nha(q, 1, .72)); vach(p, 0, 0, -.035, .8, .7, '#8fc7ff', { ry: PI }); p.box(0, .36, 0, .3, .1, .1, STEEL); });
        them('but', p => { p.cyl(0, -.32, 0, .07, .9, '#ff8a3d', { seg: 6, open: true }); p.cone(0, -.32, 0, .07, .18, '#ffe0b8', { seg: 6, rx: PI, open: true }); p.cone(0, -.44, 0, .03, .08, INK, { seg: 4, rx: PI }); p.cyl(0, .58, 0, .08, .13, '#ff7fa5', { seg: 6 }); });
      },
      bdMang(v, a, t) {
        an(v); if (a !== 'cheer') { kep(v); tay(v, 'armL', .72, .85, .42, DAI); }
        if (a === 'talk' || a === 'wave') { const h = tay(v, 'armR', -.95, 1.7 + sin(t * 6) * .12, .5, DAI); dat(v.D.but, h.x, h.y, h.z, PI - .2, 0, -.2 + sin(t * 6) * .2); }
      } } });
})();

