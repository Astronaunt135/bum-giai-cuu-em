// Bạn Thỏ Ốc Vít: thợ máy lông nâu mật, một tai gập, kính bảo hộ, yếm xanh có củ cà rốt trong túi, cờ lê sau lưng
(function () {
  const PI = Math.PI, FUR = '#dba877', LIGHT = '#fff0db', DENIM = '#3f7ad6', SEAM = '#ffd766', SHIRT = '#ffcb45', CORAL = '#ff6f61', INK = '#2b3560', STEEL = '#d5deea', BELT = '#8a5a34';
  G.CITY.npc({ id: 'ngarage', name: 'Bạn Thỏ Ốc Vít', block: 'garage', at: [-9.6, -2.7], face: .35, areas: ['toan', 'rb'], face2: '🐰',
    hello: ['Chào con! Gara của Thỏ mở cửa rồi!', 'Xe nào kêu lạch cạch, Thỏ sửa hết!', 'Con làm thợ máy với Thỏ nhé?'],
    look: { kind: 'rabbit', color: FUR, top: SHIRT, sleeve: SHIRT, bottom: DENIM, shoes: CORAL, s: 1.08,
      extraBody(p) {
        const T = p.T, wrap = (r2, r1, y, h, a, color, o) => p.raw(new T.CylinderGeometry(r2, r1, h, 12, 1, true, -a, a * 2).translate(0, h / 2, 0), 0, y, 0, 1, 1, 1, color, { flat: 1, ...o });
        // quần yếm, ống ngắn, ngực yếm ôm bụng
        p.cyl(0, .46, 0, .57, .5, DENIM, { r2: .475, seg: 18 }); for (const s of [-1, 1]) { p.cyl(s * .25, .3, 0, .27, .24, DENIM, { seg: 10 }); p.cyl(s * .25, .28, 0, .285, .07, SEAM, { seg: 10 }); }
        wrap(.44, .5, .92, .42, .68, DENIM); wrap(.446, .452, 1.29, .045, .68, SEAM);
        for (const s of [-1, 1]) { p.box(s * .25, 1.27, .335, .12, .34, .06, DENIM, { rx: -.32, flat: 1 }); p.ball(s * .25, 1.3, .385, .065, SEAM, { seg: 7 }); p.box(s * .22, .9, -.41, .12, .68, .05, DENIM, { rx: .16, rz: s * .12, flat: 1 }); }
        // túi ngực và củ cà rốt
        p.soft(0, .93, .47, .36, .27, .07, '#6d9fec', { b: .03 }); p.cone(.03, 1.36, .5, .085, .34, '#ff8a3d', { rx: PI, seg: 8 }); for (const a of [-.45, 0, .45]) p.cone(.03, 1.35, .5, .035, .2, '#57b84a', { rz: a, seg: 5 });
        // thắt lưng đồ nghề
        p.cyl(0, .7, 0, .56, .11, BELT, { r2: .545, seg: 18 }); p.box(0, .68, .55, .2, .16, .06, SEAM); p.soft(.4, .48, .4, .24, .26, .13, '#a86f42', { b: .04, ry: .75 }); p.box(.4, .7, .4, .07, .24, .05, STEEL, { ry: .75 }); p.box(.4, .88, .4, .18, .09, .08, INK, { ry: .75 });
        p.ring(-.42, .56, .42, .1, .035, STEEL, { seg: 10, ry: -.75 });
        // cờ lê đeo chéo lưng
        p.at(0, 1, -.52, PI, q => { const c = Math.cos(.7), s = Math.sin(.7), at = d => [s * d, c * d]; q.box(...at(-.55), .02, .15, 1.1, .1, CORAL, { rz: -.7, flat: 1 }); const [hx, hy] = at(.72), [rx, ry] = at(-.68); q.raw(new T.TorusGeometry(.17, .075, 6, 12, 4.5).rotateZ(PI / 2 + .9 - .7), hx, hy, .02, 1, 1, 1, STEEL, { flat: 1 }); q.ring(rx, ry, .02, .13, .06, STEEL, { seg: 10 }); });
        p.ball(0, .58, -.6, .2, '#ffffff', { seg: 8 });
      },
      extraHead(p) {
        const y = .56;
        // ruột tai hồng, một tai gập xuống
        p.ball(-.215, y + .97, .1, .085, '#ffb3c0', { seg: 8, sy: 3.6, sz: .7, rz: .15 }); p.ball(.215, y + .88, .1, .085, '#ffb3c0', { seg: 8, sy: 2.6, sz: .7, rz: -.15 });
        p.ball(.44, y + 1.24, .06, .155, FUR, { seg: 8, sy: 2.1, rz: 1.05 }); p.ball(.62, y + 1.06, .07, .13, FUR, { seg: 8, sy: 1.6, rz: .35 });
        // mõm trắng, răng thỏ, ria, tàn nhang
        for (const s of [-1, 1]) { p.ball(s * .11, y - .17, .54, .16, LIGHT, { seg: 9, sy: .8, sz: .75 }); p.box(s * .036, y - .335, .64, .062, .085, .04, '#ffffff', { flat: 1 }); for (let i = 0; i < 2; i++) p.box(s * .36, y - .13 - i * .09, .56, .24, .02, .02, '#a87848', { rz: s * (.15 - i * .3), ry: s * .5, flat: 1 }); }
        p.ball(0, y - .055, .69, .1, '#ff7f95', { seg: 9, sy: .85 });
        // chỏm tóc, băng đô và kính bảo hộ trên trán
        for (const [x, r] of [[-.1, .35], [0, 0], [.1, -.35]]) p.cone(x, y + .5, .16, .09, .3, FUR, { seg: 6, rz: r, rx: .35 });
        p.ring(0, y + .29, 0, .53, .055, CORAL, { rx: PI / 2 + .16, seg: 22 });
        for (const s of [-1, 1]) { p.cyl(s * .19, y + .36, .46, .17, .14, INK, { rx: PI / 2 - .35, seg: 14 }); p.cyl(s * .19, y + .395, .57, .125, .05, '#8fe3ff', { rx: PI / 2 - .35, seg: 12, flat: 1 }); p.ball(s * .19 + .04, y + .45, .6, .03, '#ffffff', { seg: 5 }); }
        // vệt dầu nhỏ trên má
        p.ball(-.45, y - .02, .4, .06, '#6b5a68', { seg: 6, sz: .5, sy: .7 });
      } } });
})();


// Ba người dân gara: Chú Lợn Rừng Bơm Lốp (nanh cong, bờm đen, khăn vai, bơm to), Bạn Rùa Thích Tốc Độ (mai số 7, kính đua, ván trượt), Cô Chồn Sơn Xe (đuôi dài, súng sơn, áo lấm màu)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', WHITE = '#fffaf0', STEEL = '#cfd8e6', SUN = '#ffcb45', CORAL = '#ff5d52', TYRE = '#3b3a55';

  // ---------- đồ nghề cầm tay: `gaDo` vẽ từng món, `gaCam` đặt lại món đó mỗi hình (tên riêng của file này, không đụng file người dân khác)
  const goc = C.villager, them0 = C.addNpc;
  C.villager = look => {
    const v = goc(look); if (!look.gaDo) return v; const D = (v.ga = {});
    look.gaDo((ten, ve, cha) => { const p = new C.Paint(); ve(p); D[ten] = p.mesh(); (cha ? v.J[cha] || D[cha] : v.g).add(D[ten]); }); look.gaCam(v, 'idle', 0); return v;
  };
  C.addNpc = def => {
    const n = them0(def), v = n.v, cam = def.look.gaCam; if (!cam) return n; const pose = v.pose;
    v.pose = (a, t) => { pose(a, t); lai(v); cam(v, a, t); }; return n;
  };
  const lai = v => { const J = v.J; v.g.rotation.set(0, 0, 0); v.g.position.x = v.g.position.z = 0; J.armL.rotation.y = J.armR.rotation.y = 0; J.body.position.x = 0; J.head.position.x = 0; J.legL.rotation.z = J.legR.rotation.z = 0; cui(v, 0); };

  // ---------- hình ít mặt
  const kho = {}, nho = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const cau = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('c' + a + b, T => new T.SphereGeometry(1, a, b)), x, y, z, sx, sy, sz, c, o);
  const vom = (p, a, b, x, y, z, sx, sy, sz, c, o) => p.raw(nho('v' + a + b, T => new T.SphereGeometry(1, a, b, 0, 2 * PI, 0, PI / 2)), x, y, z, sx, sy, sz, c, o);
  const hat = (p, x, y, z, sx, sy, sz, c, o) => p.raw(nho('h', T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, sx, sy, sz, c, o);
  const tron = (p, n, x, y, z, r, c, o) => p.raw(nho('t' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const vong = (p, a, b, k, x, y, z, r, c, o) => p.raw(nho('o' + a + b + k, T => new T.TorusGeometry(1, k, a, b)), x, y, z, r, r, r, c, o);

  // ---------- khớp
  const cui = (v, a) => {                                                   // cúi người quanh hông
    const J = v.J, c = cos(a), s = sin(a); J.body.rotation.x = a; J.body.position.y = .55 - .55 * c; J.body.position.z = -.55 * s; J.head.position.y = .55 + .95 * c; J.head.position.z = .95 * s;
    J.armL.position.set(.46, .55 + .87 * c, .87 * s); J.armR.position.set(-.46, .55 + .87 * c, .87 * s);
  };
  let X, DOWN; const H = {}, DAI = .72;
  const tay = (v, ten, x, y, z) => {                                        // đưa tay về phía một điểm, trả về chỗ bàn tay
    if (!X) { const T = window.THREE; X = new T.Vector3(); DOWN = new T.Vector3(0, -1, 0); H.armL = new T.Vector3(); H.armR = new T.Vector3(); }
    const a = v.J[ten], h = H[ten]; X.set(x, y, z).sub(a.position).normalize(); a.quaternion.setFromUnitVectors(DOWN, X); return h.copy(X).multiplyScalar(DAI).add(a.position);
  };
  const dat = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); return o; }, cat = o => { o.visible = false; };
  const K = (u, A) => { for (let i = 0; i < A.length - 2; i += 2) if (u < A[i + 2]) { let k = Math.max(0, (u - A[i]) / (A[i + 2] - A[i])); k = k * k * (3 - 2 * k); return A[i + 1] + (A[i + 3] - A[i + 1]) * k; } return A[A.length - 1]; };
  const nham = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                  // nhắm tít mắt

  // ==================== 1. CHÚ LỢN RỪNG ====================
  const LONG = '#94603f', LONG2 = '#b98058', BOM = '#3f2a26';
  const lop = (v, x, y, z, ry, s = 1, sy = 1, rx = 0, rz = 0) => { dat(v.ga.lop, x, y, z, rx, ry, rz).scale.set(s, s * sy, s); v.ga.mam.visible = true; };
  const bom = (v, x, y, z, h, rz = 0, rx = 0) => { dat(v.ga.bom, x, y, z, rx, 0, rz); v.ga.can.position.y = h; };       // h: cần bơm nhấc cao bao nhiêu
  // gò lưng bơm: lốp bên cạnh phồng dần, tròn căng thì chú áp tai nghe xem có xì không
  const PHONG = [0, .55, .62, 1.06, .68, 1, .96, 1, 1, .55], NGHE = [.64, 0, .7, 1, .9, 1, .96, 0], CUOI = [0, 0, .06, 1, .48, 1, .56, 0];
  const bomLop = (v, t) => {
    const u = (t / 11) % 1, J = v.J, w = u < .64, h = w ? .27 + .25 * cos(t * 5) : .1, k = K(u, PHONG); v.ga.voi.visible = true;
    if (w) { cui(v, .36 - h * .5); bom(v, 0, 0, 1, h); tay(v, 'armL', .3, 1.02 + h, 1.02); tay(v, 'armR', -.3, 1.02 + h, 1.02); J.head.rotation.x = .1 - h * .5; J.head.rotation.y = .3; J.head.rotation.z = sin(t * 5) * .04; }
    else { const g = K(u, NGHE); cui(v, .3 * g); bom(v, 0, 0, 1, h); J.head.rotation.set(.12 * g, -.75 * g, -.42 * g); tay(v, 'armL', 1, 1.25, .7); tay(v, 'armR', -.3, 1.1, 1.02); if (g > .5) nham(v, t); }
    lop(v, 1.22, .7 * k * .96, .82, -.32, w ? 1 + max0(cos(t * 5)) * .025 : 1, k);
  };
  const max0 = x => (x > 0 ? x : 0);
  // cười nghiêng ngả ôm bụng, rồi rút khăn vai lau mồ hôi trán
  const cuoi = (v, t) => {
    const u = (t / 9) % 1, J = v.J, D = v.ga; bom(v, -1.15, 0, .35, .02); lop(v, 1.2, .7, .1, .25);
    if (u < .56) {
      const g = K(u, CUOI), r = sin(t * 17) * g; J.head.rotation.set(-.34 * g + r * .05, sin(t * 2) * .15, sin(t * 2.6) * .14 * g); J.body.scale.y = 1 + r * .03; v.g.position.y = abs(r) * .05; v.g.rotation.z = sin(t * 2.6) * .05 * g; nham(v, t);
      tay(v, 'armL', .24, .92 + r * .05, .75); tay(v, 'armR', -.24, .92 + r * .05, .75);
    } else { const s = sin(t * 5), h = tay(v, 'armR', -.34 + s * .16, 2.26, .86); D.vai.visible = false; dat(D.khan, h.x + .08, h.y + .42, h.z + .12, -.2, 0, s * .15); J.head.rotation.set(-.04, s * .1, .06); tay(v, 'armL', .75, .9, -.05); nham(v, t); }
  };
  // lắc vòng bằng lốp xe tải
  const lacLop = (v, t) => {
    const J = v.J, a = t * 5.2, c = cos(a), s = sin(a); J.body.position.x = c * .07; J.body.position.z = s * .07; J.body.rotation.x = s * .06; J.body.rotation.z = -c * .06; lop(v, -c * .13, .95 + sin(t * 2.1) * .05, -s * .13, 0, 2.12, 1, PI / 2 + s * .09, c * .09); v.ga.mam.visible = false;
    tay(v, 'armL', 1.05, 2.05 + s * .12, .25); tay(v, 'armR', -1.05, 2.05 - s * .12, .25); J.head.rotation.set(-.06, c * .12, s * .06); bom(v, -1.75, 0, -.3, .02);
  };
  C.npc({ id: 'ngarage1', name: 'Chú Lợn Rừng Bơm Lốp', block: 'garage', at: [-13.1, -2.7], face: .25, areas: ['kh', 'toan'], face2: '🐗',
    viec: [{ at: [-13.1, -2.7], face: .25, anim: bomLop, s: 18, bong: '🛞' }, { at: [11.5, -1.3], face: -.2, anim: cuoi, s: 13, bong: '😂' }, { at: [4.6, -16.2], face: PI, anim: lacLop, s: 13, bong: '🎵' }],
    hello: ['Ha ha ha! Chú Lợn Rừng đây! Lốp nào xẹp, đưa chú!', 'Chú bơm phì phò, phì phò. Bụng chú cũng phồng theo!', 'Xe đỏ cứ lên lên xuống xuống. Nó tưởng mình là thang máy!', 'Bạn Rùa đòi chú bơm ván trượt. Ván làm gì có lốp!', 'Cô Chồn phun sơn trúng khăn chú. Đẹp quá, chú khỏi giặt!'],
    helloEn: [C.EN("Ha ha! I'm Boar!"), C.EN('Pump, pump, pump!'), C.EN('This tire is so big!'), C.EN('Listen! Psss!')],
    look: { kind: 'pig', color: LONG, top: '#2fae8f', bottom: '#46557d', sleeve: LONG, shoes: BOM, s: 1.16,
      extraHead(p) {
        // mõm dài, mũi hồng, miệng cười ngoác, hai nanh cong, bờm dựng từ trán ra gáy
        p.cyl(0, .43, .42, .3, .5, LONG2, { r2: .22, rx: PI / 2, seg: 9, open: 1 }); p.cyl(0, .43, .9, .235, .09, '#f29aa0', { rx: PI / 2, seg: 9 }); for (const s of [-1, 1]) tron(p, 5, s * .09, .44, .995, .05, '#8d3f4d');
        cau(p, 8, 4, 0, .2, .5, .3, .2, .27, '#7c1f33'); hat(p, 0, .1, .6, .19, .08, .17, '#ff8fa3'); p.box(0, .255, .7, .34, .07, .09, WHITE);
        for (const s of [-1, 1]) {
          p.cone(s * .3, .2, .72, .085, .24, WHITE, { seg: 4, rz: -s * .75, rx: .15 }); p.cone(s * .43, .33, .75, .07, .36, WHITE, { seg: 4, rz: -s * .05 });
          p.box(s * .24, .77, .5, .25, .09, .09, BOM, { rz: -s * .16 }); p.cone(s * .4, .93, -.02, .2, .42, LONG, { seg: 5, rz: -s * .5 }); tron(p, 3, s * .455, 1.05, .135, .12, '#f29aa0', { rz: PI / 2 - s * .5, rx: -.3 });
        }
        for (let i = 0; i < 4; i++) { const a = .5 - i * .56; p.cone(0, .56 + cos(a) * .54, sin(a) * .56, .16, .42 - abs(i - 2) * .03, BOM, { seg: 4, rx: a - .3 }); }
      },
      extraBody(p) {
        cau(p, 9, 4, 0, .9, .14, .56, .46, .46, '#2fae8f'); p.cyl(0, .6, .04, .565, .12, '#8a5a34', { seg: 11, open: 1 }); p.box(0, .58, .59, .22, .17, .06, SUN);
        for (let i = 0; i < 3; i++) p.cone(0, 1.3 - i * .24, -.38 - i * .05, .13, .32, BOM, { seg: 4, rx: -1.2 });
        p.cyl(0, .66, -.45, .035, .42, LONG, { seg: 4, open: 1, rx: -2 }); hat(p, 0, .47, -.86, .1, .14, .1, BOM);
      },
      gaDo(them) {
        them('vai', p => {                                                  // khăn vắt vai trái, lấm ba giọt sơn
          p.box(.32, 1.38, .02, .3, .08, .62, WHITE, { rz: -.3 }); p.box(.33, .74, .64, .3, .7, .06, WHITE, { rx: -.34, flat: 1 }); p.box(.33, .86, -.44, .3, .6, .06, WHITE, { rx: .2, flat: 1 });
          for (const y of [.79, .9]) p.box(.33, y, .635 - (y - .74) * .35, .31, .06, .08, CORAL, { rx: -.34, flat: 1 }); p.box(.33, .92, -.47, .31, .07, .06, CORAL, { rx: .2, flat: 1 });
          [['#5cc8f2', .27, 1.14], [SUN, .4, 1.25], ['#ff8ac0', .38, 1.08]].forEach(([c, x, y]) => tron(p, 6, x, y, .685 - (y - .74) * .35, .06, c, { rx: -.34 }));
        }, 'body');
        them('khan', p => { p.box(0, -.3, .1, .46, .42, .06, WHITE, { flat: 1 }); p.raw(nho('q', T => new T.PlaneGeometry(1, 1).translate(.5, .5, 0)), -.23, -.24, .135, .46, .07, 1, CORAL, { flat: 1 }); });
        them('bom', p => {                                                  // bơm đứng: đế, ống vàng, đồng hồ
          p.box(0, 0, 0, .74, .1, .34, INK); p.cyl(0, .1, 0, .17, .82, SUN, { seg: 8, open: 1 }); p.cyl(0, .9, 0, .2, .1, CORAL, { seg: 7 }); p.cyl(0, .56, .14, .17, .1, WHITE, { rx: PI / 2, seg: 8, flat: 1 }); p.box(.03, .54, .25, .035, .13, .02, CORAL, { rz: -.6, flat: 1 });
        });
        them('can', p => { p.cyl(0, .35, 0, .045, .68, STEEL, { seg: 5 }); p.box(0, .98, 0, .84, .13, .14, CORAL); }, 'bom');
        them('voi', p => p.raw(nho('voi', T => new T.TubeGeometry(new T.CatmullRomCurve3([[.1, .2, .1], [.45, .08, .4], [.95, .08, .35], [1.1, .3, .12]].map(a => new T.Vector3(...a))), 7, .045, 3)), 0, 0, 0, 1, 1, 1, '#ff8a3d'), 'bom');
        them('lop', p => { vong(p, 6, 10, .4, 0, 0, 0, .5, TYRE); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.box(cos(a) * .65, sin(a) * .65, 0, .13, .07, .25, '#25243a', { rz: a - PI / 2, flat: 1 }); } });
        them('mam', p => { p.cyl(0, 0, -.09, .33, .18, WHITE, { rx: PI / 2, seg: 9, flat: 1 }); for (const s of [0, PI]) { tron(p, 8, 0, 0, s ? -.1 : .1, .22, '#5cc8f2', { ry: s }); tron(p, 5, 0, 0, s ? -.11 : .11, .08, SUN, { ry: s }); } }, 'lop');
      },
      gaCam(v, a, t) {
        const D = v.ga; cat(D.khan); cat(D.voi); D.vai.visible = true;
        if (a === 'walk') {                                                 // tay phải xách bơm, tay trái xách lốp, cả hai cách đất một gang
          const s = sin(t * 8), h = tay(v, 'armR', -.95, .75, .28), k = tay(v, 'armL', 1, .95, .3); bom(v, h.x, h.y - .6, h.z + .05, .02, 0, s * .07); lop(v, k.x + .08, k.y - .12, k.z, PI / 2 - .15, .82, 1, 0, s * .06); v.g.rotation.z = s * .05;
        } else {
          bom(v, -1.02, 0, .42, .12); lop(v, 1.25, .7, 0, .3); if (a !== 'cheer') tay(v, 'armR', -1, 1.2, .42);
          if (a === 'wave') tay(v, 'armL', 1.1, 2 + sin(t * 8) * .25, .5); else if (a === 'talk') tay(v, 'armL', .75, 1.2 + sin(t * 5) * .14, .7); else if (a === 'idle') tay(v, 'armL', .28, .9, .7);
        }
      } } });

  // ==================== 2. BẠN RÙA ====================
  const DA = '#a4dc4c', DA2 = '#d3f08c', MAI = '#3563d9', MAI2 = '#5b8bf5';
  const van = (v, x, y, z, rx = 0, ry = 0, rz = 0) => dat(v.ga.van, x, y, z, rx, ry, rz), MAT = .3;                     // ván dài theo trục x, gốc ở mặt đất giữa bốn bánh; MAT: độ cao mặt ván
  const bang = v => { const a = v.g.rotation.z; van(v, -MAT * sin(a), -MAT * cos(a), .05, 0, 0, -a); };                 // người nghiêng mà ván vẫn nằm phẳng trên đất
  const gap = (v, k) => { cui(v, k); };
  // chờ đèn xanh: chân đạp đất lấy đà, rồi vèo một cái… được đúng một đoạn ngắn
  const DEN = [0, -.5, .58, -.5, .7, .4, .84, .4, 1, -.5], QUA = [0, -.75, .9, .75, 1, .75], XOAY = [.3, 0, .6, 2 * PI];
  const cho = (v, t) => {
    const u = (t / 6) % 1, x = K(u, DEN), J = v.J, d = u < .58, vut = u >= .58 && u < .74; v.g.position.x = x + (d ? sin(t * 9) * .04 : 0); v.g.position.y = MAT; van(v, 0, -MAT, .05);
    if (d) { gap(v, .3); J.head.rotation.set(-.1, .7, 0); J.legR.rotation.x = 0; J.legR.rotation.z = -.2 - .25 * max0(sin(t * 9)); tay(v, 'armL', 1.05, 1.05, .55); tay(v, 'armR', -.95, 1.25 + sin(t * 9) * .1, .1); }
    else if (vut) { v.g.rotation.z = -.2; bang(v); gap(v, .3); J.head.rotation.set(-.1, .75, 0); tay(v, 'armL', 1.3, 1.65, .3); tay(v, 'armR', -1.4, 1.2, -.1); J.legL.rotation.z = .25; J.legR.rotation.z = -.25; }
    else { const s = sin(t * 11); J.head.rotation.set(-.1, 0, s * .05); tay(v, 'armL', .95, 2.1 + s * .15, .35); tay(v, 'armR', -.95, 2.1 - s * .15, .35); if (u > .86) nham(v, t); }
  };
  // nhảy ván: trượt qua, bật lên cho ván xoay một vòng, trượt về
  const nhay = (v, t) => {
    const n = t / 3.4, u = n % 1, q = Math.floor(n) % 2 ? -1 : 1, J = v.J, x = q * K(u, QUA), b = u > .3 && u < .62 ? sin((u - .3) / .32 * PI) : 0, h = b * .95; v.g.position.x = x; v.g.position.y = MAT + h;
    van(v, 0, -MAT - b * .22, .05, b ? K(u, XOAY) : 0); gap(v, b ? .12 : .24); J.head.rotation.set(b ? -.15 : 0, q * .55, 0); J.legL.rotation.z = .16 + b * .5; J.legR.rotation.z = -.16 - b * .5;
    tay(v, 'armL', 1.3, 1.45 + b * .6 + sin(t * 6) * .1, .25); tay(v, 'armR', -1.3, 1.45 + b * .6 - sin(t * 6) * .1, .25); v.g.rotation.z = -q * (b ? .08 : .05); if (!b) bang(v);
  };
  // đổ xăng cho ván trượt: ván dựng đứng, vòi xăng ục ục, thỉnh thoảng lắc ván xem đầy chưa
  const xang = (v, t, n) => {
    const w = n.viec[1], X1 = (w.x - .9 - n.x) / 1.02, Z1 = (w.z - 1.7 - n.z) / 1.02, cy = cos(n.yaw), sy = sin(n.yaw), dx = X1 * cy - Z1 * sy + 1, dz = X1 * sy + Z1 * cy + .1;   // dây bò trên đất từ cạnh chân tới cây xăng, dù Rùa quay hướng nào
    v.ga.ong.visible = true; dat(v.ga.day, -1, .06, -.1, 0, Math.atan2(dx, dz)).scale.z = Math.hypot(dx, dz);
    const u = (t / 7) % 1, r = u > .62 && u < .92, s = r ? sin(t * 20) * .05 : 0, J = v.J; van(v, .55 + s, .92 + abs(s), .84, 0, -PI / 2 + .1, PI / 2); tay(v, 'armL', .98 + s, 1.05, .7);
    if (r) { const h = tay(v, 'armR', -.52, 1.12, .9); dat(v.ga.voi, h.x, h.y, h.z, -.1, 1.1); J.head.rotation.set(.08, .6, -.4); nham(v, t); }
    else { const h = tay(v, 'armR', -.3, 1.14, .95); dat(v.ga.voi, h.x, h.y + sin(t * 14) * .01, h.z, .05, 1.35); J.head.rotation.set(.16, .28, sin(t * 3) * .08); }
  };
  C.npc({ id: 'ngarage2', name: 'Bạn Rùa Thích Tốc Độ', block: 'garage', at: [-12.7, -7.9], face: -1.4, areas: ['en', 'kn'], face2: '🐢',
    viec: [{ at: [-12.7, -7.9], face: -1.4, anim: cho, s: 18, bong: '🚦' }, { at: [15.2, -3.3], face: .3, anim: xang, s: 14, bong: '⛽' }, { at: [9.4, -15.8], face: PI, anim: nhay, s: 14, bong: '🛹' }],
    hello: ['Vèo! Vèo! Rùa nhanh nhất phố đây! Cậu kịp thấy tớ không?', 'Tớ vừa bị một bạn ốc sên vượt. Tại tớ nhường đấy!', 'Đèn xanh là tớ phóng liền. Phóng xong, đèn lại đỏ mất rồi!', 'Chú Lợn Rừng cười một tiếng, ván tớ tự chạy luôn!', 'Cô Chồn vẽ số bảy lên mai tớ. Thế là nhanh gấp đôi!'],
    helloEn: [C.EN("I'm Turtle! I'm so fast!"), C.EN('Zoom! Zoom! Zoom!'), C.EN('Green light! Go, go, go!'), C.EN('Look at my skateboard!')],
    look: { kind: 'duck', color: DA, top: '#ff8a2b', bottom: '#ff8a2b', sleeve: DA, shoes: WHITE, s: 1.02,
      extraHead(p) {
        // mõm rùa tròn, cười toe; mũ đua đỏ sọc trắng, kính đua to gác trên trán
        cau(p, 8, 5, 0, .42, .5, .34, .28, .42, DA2); for (const s of [-1, 1]) { tron(p, 5, s * .08, .52, .9, .03, '#4f7d22'); p.box(s * .1, .3, .855, .17, .045, .05, '#4f7d22', { rz: s * .35, ry: s * .3 }); }
        vom(p, 12, 4, 0, .74, -.05, .67, .52, .66, CORAL); p.cyl(0, .7, -.05, .675, .09, WHITE, { seg: 14, open: 1 }); p.raw(nho('soc', T => new T.TorusGeometry(1, .12, 3, 7, PI)), 0, .74, -.05, .67, .54, .67, WHITE, { ry: PI / 2, flat: 1 });
        for (const s of [-1, 1]) { p.cyl(s * .24, .86, .5, .235, .16, INK, { rx: PI / 2 - .3, seg: 10 }); tron(p, 10, s * .24, .912, .66, .18, '#6fe0ff', { rx: -.3 }); p.box(s * .24 - .06, .95, .672, .05, .15, .02, '#ffffff', { rx: -.3, rz: -.5, flat: 1 }); p.box(s * .58, .8, .1, .06, .13, .66, INK, { ry: -s * .32 }); }
      },
      extraBody(p) {
        // mai to xanh viền vàng, số 7 trên đĩa trắng, yếm bụng, khăn quàng đỏ bay ra sau
        cau(p, 10, 4, 0, .98, -.34, .8, .8, .24, SUN); vom(p, 10, 3, 0, 1, -.38, .72, .58, .72, MAI, { rx: -PI / 2 });
        for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; p.raw(nho('vay', T => new T.ConeGeometry(1, 1, 6, 1, true).translate(0, .5, 0)), cos(a) * .52, 1 + sin(a) * .52, -.75, .19, .1, .19, MAI2, { flat: 1, rx: -PI / 2 + sin(a) * .72, rz: -cos(a) * .72 }); }
        p.cyl(0, 1, -.93, .3, .06, WHITE, { rx: -PI / 2, seg: 10, flat: 1 }); p.box(0, 1.08, -1, .27, .07, .03, CORAL, { flat: 1 }); p.box(-.035, .85, -1, .07, .28, .03, CORAL, { rz: .35, flat: 1 });
        p.cone(0, .48, -.55, .13, .36, DA, { seg: 5, rx: -2.1 }); cau(p, 8, 5, 0, .92, .28, .35, .36, .26, '#fff0c4'); for (const y of [.8, .98]) p.box(0, y, .53, .4, .025, .03, '#e8cf8c', { flat: 1 });
        p.cyl(0, 1.32, .02, .42, .15, CORAL, { r2: .38, seg: 9 });
      },
      gaDo(them) {
        them('duoi', p => { for (const s of [-1, 1]) p.box(s * .1, -.02, -.42, .17, .05, .85, s > 0 ? CORAL : '#e0453b', { ry: s * .16, rx: s * .1 }); });
        them('van', p => {                                                  // ván cam có ngọn lửa, hai đầu cong, bốn bánh to
          p.box(0, .2, 0, 1.3, .07, .46, '#7a4ce0', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * .82, .27, 0, .42, .07, .46, '#7a4ce0', { rz: s * .42, flat: 1 }); p.box(s * .46, .13, 0, .1, .08, .4, STEEL); for (const z of [-1, 1]) p.cyl(s * .46, .125, z * .2 - .07, .125, .14, SUN, { rx: PI / 2, seg: 6 }); }
          for (const f of [.273, .197]) for (const z of [-1, 0, 1]) p.raw(nho('lua', T => new T.CircleGeometry(1, 3).rotateX(-PI / 2)), .28 - abs(z) * .2, f, z * .14, .5, 1, .11, z ? CORAL : SUN, { flat: 1, rx: f < .25 ? PI : 0 });
        });
        them('ong', p => p.raw(nho('ong', T => new T.TubeGeometry(new T.CatmullRomCurve3([[-.38, .98, .7], [-.62, .6, .72], [-.95, .2, .4], [-1, .06, -.1]].map(a => new T.Vector3(...a))), 5, .05, 3)), 0, 0, 0, 1, 1, 1, INK));
        them('day', p => p.raw(nho('day', T => new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0, 0], [0, 0, .4], [0, .03, .8], [0, .4, 1]].map(a => new T.Vector3(...a))), 4, .05, 3)), 0, 0, 0, 1, 1, 1, INK));
        them('voi', p => { p.box(0, -.26, 0, .13, .32, .15, INK, { rx: -.25 }); p.box(0, -.02, .12, .18, .19, .42, CORAL); p.cyl(0, .06, .3, .05, .42, STEEL, { rx: PI / 2 + .25, seg: 6 }); });
      },
      gaCam(v, a, t) {
        const D = v.ga, J = v.J; cat(D.voi); cat(D.ong); cat(D.day); dat(D.duoi, .12, 1.4, -.36, .12, 0, 0);
        if (a === 'walk') {                                                 // đi đâu cũng trượt ván: người xoay ngang, thỉnh thoảng đạp đất lấy đà
          const u = (t / 1.5) % 1, d = u < .4 ? sin(u / .4 * PI) : 0, s = sin(t * 4); v.g.rotation.y = 1.15; v.g.position.y = MAT; van(v, 0, -MAT, .05, 0, PI / 2 - 1.15 + PI); cui(v, .14); J.legL.rotation.x = J.legR.rotation.x = 0; J.legL.rotation.z = .16; J.legR.rotation.z = -.16; if (d) { J.legR.rotation.z = -.3 - d * .35; J.legR.rotation.x = d * .3; }
          J.head.rotation.set(-.05, -.95, 0); tay(v, 'armL', 1.3, 1.35 + s * .12, .3); tay(v, 'armR', -1.3, 1.4 - s * .12, .3); D.duoi.rotation.set(.55 + sin(t * 13) * .12, -.5, 0);
        } else { van(v, 1.02, .99, .4, 0, -PI / 2 + .25, PI / 2); if (a !== 'cheer') tay(v, 'armL', .92, 1.2, .5); if (a === 'wave') tay(v, 'armR', -1.1, 2 + sin(t * 9) * .25, .45); else if (a === 'talk') tay(v, 'armR', -.7, 1.3 + sin(t * 6) * .16, .7); else if (a === 'cheer') D.van.position.x = 1.25; }
      } } });

  // ==================== 3. CÔ CHỒN ====================
  const NAU = '#c0673a', KEM = '#fff1df', SON = ['#ff6fae', '#5cc8f2', SUN, '#7ed957'], VET = ['vet0', 'vet1', 'vet2', 'vet3'], AN = ['cua', 'que', 'lem'], GIAT = [.56, 0, .6, 1, .7, 0, 1, 0];
  const sung = (v, h, rx, ry, phun) => { dat(v.ga.sung, h.x, h.y, h.z, rx, ry); v.ga.tia.visible = !!phun; }, xo = (v, x, y, z, rz = 0) => dat(v.ga.xo, x, y, z, 0, 0, rz);
  // sơn cánh cửa xe: từng vệt màu hiện ra dưới tia sơn
  const CX = -1.32, CZ = .15, CR = .85, NX = sin(CR), NZ = cos(CR);
  const sonCua = (v, t) => {
    const u = (t / 12) % 1, D = v.ga, J = v.J, n = u < .84 ? u / .21 : 4, i = Math.min(3, Math.floor(n)), k = n >= 4 ? 1 : n - i, w = n < 4; dat(D.cua, CX, 0, CZ, 0, CR); for (let j = 0; j < 4; j++) { const s = D[VET[j]]; s.visible = j < i || (j === i && k > .02); s.scale.x = j < i || !w ? 1 : k; }
    const sx = w ? -.42 + k * .84 : 0, y = 1.16 - i * .2, px = CX + sx * NZ + NX * .72, pz = CZ - sx * NX + NZ * .72;
    if (w) { const h = tay(v, 'armR', px, y + .22, pz); J.head.rotation.set(.1 + i * .04, -.28, 0); sung(v, h, .2 + i * .1, CR + PI, sin(t * 30) > -.7); J.body.rotation.y = -.25; }
    else { const h = tay(v, 'armR', -.75, .9, .5); sung(v, h, .05, -.3, 0); J.head.rotation.set(-.05, -.6, .22 * sin(t * 4)); }
    if (w) { const h = tay(v, 'armL', .85, .95, .25); xo(v, h.x, h.y - .5, h.z, sin(t * 3) * .06); } else { xo(v, .95, 0, .3); tay(v, 'armL', .34, 1.62, .85); }
  };
  // khuấy thùng sơn, chấm thử một tí lên mũi ngửi
  const khuay = (v, t) => {
    const u = (t / 8) % 1, J = v.J, a = t * 4.6; xo(v, .06, .62, .86); v.ga.xo.scale.setScalar(1.15); sungLung(v);
    if (u < .72) { cui(v, .16); const x = .05 + cos(a) * .1, z = .86 + sin(a) * .1, h = tay(v, 'armR', x - .2, 1.28, z); dat(v.ga.que, h.x + .06, h.y + .3, h.z, sin(a) * .14 - .1, 0, -cos(a) * .14 + .22); tay(v, 'armL', .42, .85, .8); J.head.rotation.set(.22, -.1, cos(a) * .05); }
    else { const h = tay(v, 'armR', -.62, 1.75, .75); dat(v.ga.que, h.x, h.y + .75, h.z, .15, 0, .12); J.head.rotation.set(-.12, -.42, sin(t * 3) * .12); tay(v, 'armL', .42, .85, .8); }
  };
  const sungLung = v => { dat(v.ga.sung, -1.05, .21, .35, 0, -.6); v.ga.tia.visible = false; };
  // súng tắc: lắc lắc, chĩa lên trời ngó xem… phụt! sơn rơi trúng mũi, giật mình lau mặt
  const tac = (v, t) => {
    const u = (t / 8) % 1, J = v.J, D = v.ga; xo(v, .95, 0, .35);
    if (u < .34) { const s = sin(t * 19), h = tay(v, 'armR', -1.05, 1.3 + s * .25, .5); sung(v, h, -.2 + s * .15, -.5, 0); tay(v, 'armL', .65, 1.15, .5); J.head.rotation.set(.05, -.3, s * .04); }
    else if (u < .56) { const h = tay(v, 'armR', -1.1, 1.5, .5); sung(v, h, -PI / 2 + .12, .3, u > .5); tay(v, 'armL', -.1, 1.45, .95); J.head.rotation.set(-.24, -.4, sin(t * 2.4) * .1); }
    else { const s = sin(t * 9), z = K(u, GIAT); v.g.position.y = z * .4; const h = tay(v, 'armR', -.95, .95 + z * .9, .35); sung(v, h, .5, -.5, 0); if (z > .1) tay(v, 'armL', 1.1, 2.1, .3); else tay(v, 'armL', .22 + s * .16, 1.78, .95); J.head.rotation.set(-.06, z ? 0 : s * .16, s * .06); nham(v, t); D.lem.visible = u < .93; }
  };
  C.npc({ id: 'ngarage3', name: 'Cô Chồn Sơn Xe', block: 'garage', at: [-7, -4.3], face: .1, areas: ['ve', 'tv'], face2: '🎨',
    viec: [{ at: [-7, -4.3], face: .1, anim: sonCua, s: 18, bong: '🎨' }, { at: [15.6, -6.6], face: 0, anim: khuay, s: 14, bong: '🪣' }, { at: [-3, -16.2], face: PI, anim: tac, s: 16, bong: '💨' }],
    hello: ['Chào con yêu! Đừng đụng tường nhé, sơn còn ướt nhẹp!', 'Áo cô trắng tinh đấy! À, đấy là hồi sáng thôi.', 'Súng sơn của cô hay hắt xì. Phụt! Mũi cô hồng choé!', 'Rùa đòi vẽ lửa lên ván cho nhanh. Ván đẹp, Rùa vẫn chậm!', 'Chú Lợn Rừng đứng yên một lúc, cô suýt sơn luôn chú!'],
    helloEn: [C.EN("Hello! I'm Weasel!"), C.EN('I paint cars!'), C.EN('Pink, blue, yellow!'), C.EN('Oops! Paint on my nose!')],
    look: { kind: 'duck', color: NAU, top: '#fffdf6', bottom: '#fffdf6', sleeve: '#fffdf6', shoes: '#7fd8c4', s: 1.12,
      extraHead(p) {
        // mặt chồn: mõm nhọn, má và cằm kem, ria, lông mi; khăn trùm tóc xanh ngọc thắt nút
        cau(p, 10, 4, 0, .34, .06, .6, .37, .59, KEM); p.cyl(0, .43, .42, .3, .5, KEM, { r2: .13, rx: PI / 2 + .04, seg: 8, open: 1 }); cau(p, 6, 4, 0, .47, .93, .09, .08, .07, INK); p.box(0, .27, .72, .2, .045, .05, '#c2455a');
        for (const s of [-1, 1]) { cau(p, 6, 3, s * .56, .92, .02, .17, .17, .12, NAU); tron(p, 6, s * .575, .925, .145, .095, '#ffb3a0'); cau(p, 6, 3, s * .235, .6, .435, .2, .16, .165, '#7a3d25', { rz: s * .25 }); for (let i = 0; i < 2; i++) p.raw(nho('p', T => new T.PlaneGeometry(1, 1)), s * .38, .43 - i * .09, .74, .34, .022, 1, '#8a5a40', { rz: s * (.14 - i * .25), ry: s * .3, flat: 1 }); p.box(s * .27, .74, .53, .15, .035, .04, INK, { rz: s * -.12 }); }
        vom(p, 11, 3, 0, .8, -.08, .6, .44, .6, '#19b5b0', { rx: -.12 }); p.cyl(0, .76, -.06, .615, .1, WHITE, { seg: 11, open: 1, rx: -.12 }); for (const s of [-1, 1]) p.cone(s * .05, .78, -.62, .13, .38, '#19b5b0', { seg: 4, rz: s * 2.3, rx: -.3 });
        for (const [x, y, z, i] of [[-.25, 1.12, .32, 0], [.2, 1.18, .24, 2], [.02, 1.02, .47, 1]]) tron(p, 6, x, y, z, .075, SON[i], { rx: -1 + z, ry: x }); tron(p, 6, .4, .45, .5, .075, SON[0], { ry: .7, rx: .1 });
      },
      extraBody(p) {
        // áo choàng trắng dài, cổ bẻ, cúc, lấm đủ màu; đuôi dài uốn cong chóp nâu đen
        p.cyl(0, .36, 0, .64, .6, '#fffdf6', { r2: .5, seg: 13, open: 1 }); for (const s of [-1, 1]) p.box(s * .13, 1.32, .37, .24, .09, .06, '#19b5b0', { rz: s * .6, rx: -.3 }); for (let i = 0; i < 3; i++) tron(p, 6, 0, .64 + i * .23, .6 - i * .06, .045, '#19b5b0', { rx: -.25 });
        for (let i = 0; i < 14; i++) { const a = i * 2.4 + .3, y = .46 + (i * 7 % 17) / 17 * .78, r = (y < .95 ? .645 - (y - .36) * .235 : .515 - (y - .9) * .24) + .012, s = .065 + (i % 3) * .024; p.raw(nho('t7', T => new T.CircleGeometry(1, 7)), sin(a) * r, y, cos(a) * r, s, s * 1.2, 1, SON[i % 4], { flat: 1, rx: -.24, ry: a }); }
        p.raw(nho('duoi', T => new T.TubeGeometry(new T.CatmullRomCurve3([[0, .62, -.4], [.08, .46, -.8], [.36, .62, -1.08], [.58, 1.02, -1.08], [.56, 1.36, -.98]].map(a => new T.Vector3(...a))), 7, .165, 5)), 0, 0, 0, 1, 1, 1, NAU, { flat: 1 }); cau(p, 6, 4, .54, 1.44, -.95, .19, .3, .19, '#5a2d22');
      },
      gaDo(them) {
        them('sung', p => {                                                 // súng sơn: gốc ở tay cầm, vòi hướng +z, bình sơn hồng trên lưng
          p.box(0, -.2, 0, .14, .3, .17, INK, { rx: .2 }); p.box(0, .06, .1, .2, .2, .5, '#ff8a3d'); p.cyl(0, .16, .34, .11, .2, STEEL, { r2: .075, rx: PI / 2, seg: 6 }); p.cyl(0, .24, .1, .07, .1, STEEL, { seg: 5, open: 1 }); p.cyl(0, .33, .1, .13, .34, '#ff6fae', { r2: .22, seg: 8 }); p.cyl(0, .67, .1, .235, .07, WHITE, { seg: 8 });
        });
        them('tia', p => [[0, .16, .64, .07, 0], [.04, .19, .78, .09, 1], [-.06, .11, .88, .1, 0], [.05, .22, .96, .11, 1]].forEach(([x, y, z, r, k]) => cau(p, 5, 3, x, y, z, r, r, r, k ? '#ffd3e6' : '#ff6fae', { flat: 1 })), 'sung');
        them('xo', p => { p.cyl(0, 0, 0, .25, .42, STEEL, { r2: .29, seg: 9, open: 1 }); tron(p, 9, 0, .42, 0, .285, SUN, { rx: -PI / 2 }); for (const [a, h] of [[.1, .24], [-.65, .16]]) p.box(sin(a) * .275, .44 - h, cos(a) * .275, .11, h, .04, SUN, { ry: a, flat: 1 }); p.raw(nho('quai', T => new T.TorusGeometry(1, .06, 3, 5, PI)), 0, .4, 0, .27, .14, .27, INK); });
        them('que', p => { p.box(0, -.8, 0, .09, .95, .05, '#d9a066'); p.box(0, -.85, 0, .11, .28, .07, SUN); });
        them('lem', p => { [[0, .5, .95, .13], [-.2, .5, .66, .1]].forEach(a => hat(p, a[0], a[1], a[2], a[3], a[3], a[3] * .75, '#ff6fae', { flat: 1 })); }, 'head');
        them('cua', p => {                                                  // cánh cửa xe trên giá
          p.box(0, .32, 0, 1.2, .95, .1, '#ffffff', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * .54, 1.27, 0, .1, .52, .09, '#ffffff', { flat: 1 }); p.box(s * .42, 0, 0, .1, .34, .55, '#c98a4b'); } p.box(0, 1.76, 0, 1.18, .1, .09, '#ffffff', { flat: 1 }); p.raw(nho('q', T => new T.PlaneGeometry(1, 1).translate(.5, .5, 0)), -.5, 1.27, 0, 1, .5, 1, '#a9e2fb', { flat: 1 });
        });
        for (let j = 0; j < 4; j++) them('vet' + j, p => { p.raw(nho('q', T => new T.PlaneGeometry(1, 1).translate(.5, .5, 0)), 0, 0, 0, 1.1, .2, 1, SON[j], { flat: 1 }); }, 'cua');
      },
      gaCam(v, a, t) {
        const D = v.ga; for (const k of AN) cat(D[k]); D.xo.scale.setScalar(1); for (let j = 0; j < 4; j++) D[VET[j]].position.set(-.55, .98 - j * .2, .055);
        if (a === 'walk') { const s = sin(t * 8), h = tay(v, 'armR', -.78, .95, .6); sung(v, h, .05, -.35, 0); const k = tay(v, 'armL', .92, .8, .2); xo(v, k.x + .04, k.y - .53, k.z, s * .12); }
        else {
          xo(v, .95, 0, .4); if (a !== 'cheer') { const h = tay(v, 'armR', -.95, .95, .5); sung(v, h, .05, -.5, 0); } else { const h = tay(v, 'armR', -1, 2.1, .3); sung(v, h, -.9, -.6, 0); }
          if (a === 'wave') tay(v, 'armL', 1.05, 2.05 + sin(t * 8.5) * .25, .45); else if (a === 'talk') tay(v, 'armL', .75, 1.35 + sin(t * 5.5) * .16, .7);
        }
      } } });
})();


// Bà Ngoại Bông: búi tóc bạc cài hoa và que đan, khăn choàng hồng, tạp dề trái tim, giỏ len
G.CITY.npc({ id: 'nhome', name: 'Bà Ngoại Bông', block: 'home', at: [-13, 3.6], face: .7, areas: ['kn', 'tv'], face2: '👵',
  look: { kind: 'grandma', top: '#8f6fd6', bottom: '#6b4fb0', hair: '#eeeaf4', shoes: '#ff7a6b', sleeve: '#a88be6',
    extraBody(p) {
      // khăn choàng len viền tua
      p.cyl(0, 1.16, 0, .69, .42, '#ff8fb0', { r2: .34, seg: 14 }); for (let i = 0; i < 14; i++) p.ball(Math.cos(i * .4488) * .68, 1.16, Math.sin(i * .4488) * .68, .08, '#ffd0dc', { seg: 5 });
      p.ball(0, 1.33, .53, .1, '#ffd23f', { seg: 8 });
      // tạp dề ôm theo váy, có trái tim
      { const k = .446, sn = Math.sin(k), cs = Math.cos(k), at = (v, n) => [.4 + v * cs + n * sn, .7 - v * sn + n * cs], A = .17, h = A / 2 * Math.SQRT1_2;
        p.cyl(0, .87, 0, .515, .1, '#fff6e6', { r2: .48, seg: 14 }); p.box(0, ...at(.03, 0), .72, .54, .07, '#fff6e6', { rx: -k }); p.box(0, ...at(.0, .005), .76, .07, .08, '#ffb3c8', { rx: -k });
        p.box(h, ...at(.27 - h, .045), A, A, .05, '#ff5d7a', { rx: -k, rz: Math.PI / 4, flat: 1 }); for (const e of [-1, 1]) p.cyl(e * h, ...at(.27 + h, .02), A / 2, .05, '#ff5d7a', { rx: Math.PI / 2 - k, seg: 12, flat: 1 }); }
      // giỏ len cầm tay
      p.cyl(-.78, .12, .08, .25, .34, '#c98a4b', { r2: .34, seg: 10 }); p.ring(-.78, .46, .08, .3, .035, '#a06a3c', { seg: 14 });
      p.ball(-.9, .5, .16, .17, '#ff7aa2', { seg: 9 }); p.ball(-.65, .5, .14, .16, '#5fc9f3', { seg: 9 }); p.ball(-.78, .52, -.06, .17, '#ffd23f', { seg: 9 });
    },
    extraHead(p) {
      // que đan gài búi tóc, bông hoa bên tai
      for (const a of [1.12, 1.72]) { p.cyl(Math.sin(a) * .42, 1.3 - Math.cos(a) * .42, -.1, .03, .88, '#c98a4b', { rz: a, seg: 5 }); p.ball(-Math.sin(a) * .47, 1.3 + Math.cos(a) * .47, -.1, .075, a < 1.5 ? '#ff7aa2' : '#5fc9f3', { seg: 6 }); }
      for (let i = 0; i < 5; i++) p.ball(.5 + Math.cos(i * 1.257) * .12, .92 + Math.sin(i * 1.257) * .12, .32, .085, '#ffffff', { seg: 6 }); p.ball(.51, .92, .39, .075, '#ffb800', { seg: 6 });
    } },
  hello: ['Con về nhà rồi à? Bà nhớ con lắm!', 'Bà đang đan khăn len ấm cho con đây.', 'Con giúp bà một việc nhỏ nhé?'] });


// Người dân khu Nhà Của Con: Ông Ngoại Râu Bạc (tưới cây, kể chuyện), Bạn Mèo Lười (ôm gối tìm nắng), Cô Gà Mái Hàng Xóm (xách giỏ trứng, hay lo)
// Đồ nghề là một p.part trong extraBody, gốc ở chỗ tay cầm. Lúc đi bộ tay phải giữ yên và đồ nghề theo tay, nên không cắm đất, không xuyên mặt.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, asin = Math.asin, atan2 = Math.atan2, EN = C.EN;

  // ---------- khớp: mọi góc nằm trong mảng Q rồi ghi vào người, chạy mềm từ dáng trước sang dáng sau
  // 0-3 tay trái x z, tay phải x z; 4-7 chân trái x z, chân phải x z; 8 độ cao người; 9-11 đầu x y z; 12-14 chỗ đồ nghề; 15-17 góc đồ nghề
  const NQ = 18, Q = new Float32Array(NQ);
  const read = v => { const J = v.J; Q[0] = J.armL.rotation.x; Q[1] = J.armL.rotation.z; Q[2] = J.armR.rotation.x; Q[3] = J.armR.rotation.z; Q[4] = J.legL.rotation.x; Q[5] = J.legL.rotation.z; Q[6] = J.legR.rotation.x; Q[7] = J.legR.rotation.z; Q[8] = v.g.position.y; Q[9] = J.head.rotation.x; Q[10] = J.head.rotation.y; Q[11] = J.head.rotation.z; };
  const write = (v, d) => {
    const J = v.J, c = d.c; for (let i = 0; i < NQ; i++) c[i] = d.p[i] + (Q[i] - d.p[i]) * d.k;
    J.armL.rotation.x = c[0]; J.armL.rotation.z = c[1]; J.armR.rotation.x = c[2]; J.armR.rotation.z = c[3]; J.legL.rotation.x = c[4]; J.legL.rotation.z = c[5]; J.legR.rotation.x = c[6]; J.legR.rotation.z = c[7]; v.g.position.y = c[8]; J.head.rotation.x = c[9]; J.head.rotation.y = c[10]; J.head.rotation.z = c[11];
    d.o.position.set(c[12], c[13], c[14]); d.o.rotation.set(c[15], c[16], c[17]);
  };
  // tay chỉ về hướng (x, y, z) tính từ vai; i = 0 tay trái, 2 tay phải
  const aim = (i, x, y, z) => { const n = Math.hypot(x, y, z) || 1; Q[i + 1] = asin(x / n); Q[i] = atan2(-z, -y); };
  const head = (x, y, z) => { Q[9] = x; Q[10] = y; Q[11] = z || 0; };
  const put = (x, y, z, rx, ry, rz) => { Q[12] = x; Q[13] = y; Q[14] = z; Q[15] = rx || 0; Q[16] = ry || 0; Q[17] = rz || 0; };
  const inHand = (rx, ry, rz) => { const a = Q[2], b = Q[3], q = .7 * cos(b); put(-.46 + .7 * sin(b), 1.42 - q * cos(a), -q * sin(a), rx, ry, rz); };      // đồ nghề ở đúng bàn tay phải
  const soft = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }, pulse = (t, T, a, b) => { const u = t % T; return soft((u - a) / .4) * soft((b - u) / .4); };   // 1 trong khoảng a..b của mỗi T giây

  // việc: hàm đặt dáng gọi mỗi hình, sau dáng 'idle'
  const job = f => (v, t) => { const d = v.dan; if (!d) return; read(v); f(t, v, d); write(v, d); };
  const shut = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                     // nhắm mắt

  // ---------- ÔNG NGOẠI: bình tưới
  const canCarry = () => { aim(2, -.3, -1, .08); inHand(); };
  const waterNow = (v, d, t, on) => { const w = d.x; if (!w) return; w.visible = on && d.c[15] > .38; if (!w.visible) return; const a = d.c[15], y = -.2, z = .78; w.position.set(d.c[12], d.c[13] + y * cos(a) - z * sin(a), d.c[14] + y * sin(a) + z * cos(a)); const s = (t * 1.6) % 1 * .26; w.position.y -= s; w.position.z += s * .32; };
  const tuoi = (v, t) => { const d = v.dan; if (!d) return; read(v); const u = sin(t * .9); aim(2, .2 + u * .14, -.34, .74); aim(0, .3, -.95, .12); inHand(.62 + sin(t * 1.8) * .06, -u * .12); head(.2, -.1 - u * .16, sin(t * 1.8) * .05); write(v, d); waterNow(v, d, t, true); };
  // kể chuyện: đặt bình xuống, dang tay "con cá to chừng này", rồi vuốt râu, rồi thì thầm
  const ke = job(t => {
    const u = t % 9; put(-.95, .62, .22, 0, .5);
    if (u < 3.6) { const w = .35 + .6 * soft(u / 2.2); aim(0, w, -.12 + sin(t * 5) * .06, .62); aim(2, -w, -.12 - sin(t * 5) * .06, .62); head(-.08, sin(t * 1.7) * .25, sin(t * 3) * .07); }
    else if (u < 6) { aim(2, .42, -.38 - .16 * sin(t * 3), .6); aim(0, .28, -1, .1); head(.02, .12, .1); }
    else { aim(0, .42, .72 + sin(t * 4) * .12, .5); aim(2, -.4, -.5, .5); head(.08, sin(t * 2.2) * .35, -.06); }
  });

  // ---------- MÈO LƯỜI: cái gối
  const yawn = (d, k) => { if (d.x) { d.x.visible = k > .04; d.x.scale.set(.6 + k * .4, Math.max(.05, k), 1); } };
  const hug = () => { aim(2, .3, -.62, .62); aim(0, -.3, -.62, .62); put(0, .98, .62, -.12); };
  const sit = () => { Q[8] = -.43; Q[4] = Q[6] = -1.42; Q[5] = .2; Q[7] = -.2; };
  // ngồi bệt phơi nắng: gật gù ngủ, chốc chốc giật mình ngáp một cái thật to
  const phoi = (v, t) => {
    const d = v.dan; if (!d) return; read(v); sit(); const y = pulse(t, 8, 5.6, 7.8), nod = (1 - y) * soft((t % 8) / 5);
    hug(); if (y > .02) aim(0, .1 + .2 * (1 - y), -.6 + .5 * y, .7);
    head(.3 * nod + sin(t * 1.6) * .04 - .3 * y, 0, .16 * nod); write(v, d); yawn(d, y); if (t % 8 > 1) shut(v, t);
  };
  // vươn vai: gối để dưới đất, hai tay giơ cao, nghiêng qua nghiêng lại
  const vuon = (v, t) => {
    const d = v.dan; if (!d) return; read(v); const y = pulse(t, 6, 1, 4.6), s = sin(t * 1.3) * .2; put(-1.05, .3, .1, -PI / 2 + .02, 0, .3);
    aim(0, .5 + s * y + .1, -.9 + 1.7 * y, .25); aim(2, -.5 + s * y - .1, -.9 + 1.7 * y, .25); head(-.26 * y, 0, s * y); v.J.body.rotation.z = -s * .5 * y; write(v, d); yawn(d, y); if (y > .3) shut(v, t);
  };
  // tìm nắng: một tay che mắt ngó quanh, một tay cắp gối
  const timNang = (v, t) => { const d = v.dan; if (!d) return; read(v); const y = pulse(t, 9, 6.5, 8.6), s = sin(t * .9); hug(); aim(0, .36 - .3 * y, .5 - .6 * y, .62); head(-.2, s * .6 * (1 - y), 0); write(v, d); yawn(d, y); if (y > .3) shut(v, t); };

  // ---------- CÔ GÀ MÁI: giỏ trứng
  const basket = () => { aim(2, -.62, -.9, .16); inHand(0, .3); };
  // hốt hoảng: vỗ cánh trái phành phạch, lắc đầu
  const flap = (t, k) => { if (k <= 0) return; Q[1] += (1.5 + sin(t * 22) * .45 - Q[1]) * k; Q[0] *= 1 - k; Q[10] += (sin(t * 13) * .4 - Q[10]) * k; Q[9] *= 1 - k; };
  const dem = job(t => { const u = t % 8, i = Math.floor(u / .8) % 5; aim(2, .2, -.62, .72); put(-.16, .92, .86, .16); aim(0, -.36 + (i % 3) * .1, -.38 + .1 * Math.abs(sin(u / .8 * PI)), .68); head(.3 + .05 * sin(u / .8 * PI * 2), -.14 + (i - 2) * .05); flap(t, pulse(t, 8, 6.1, 7.7)); });
  const timTrung = job(t => { basket(); aim(0, .34, .5, .62); head(.24 + sin(t * 3.4) * .1, sin(t * 1.2) * .55); flap(t, pulse(t, 7, 5.2, 6.6)); });
  const thu = job(t => { const u = t % 7, k = u < 3.4 ? Math.abs(sin(u * 6)) * .16 : 0; basket(); aim(0, .02, -.12, .7 - k); head(u < 3.4 ? .08 : .2, u < 3.4 ? -.05 : sin(t * 2) * .3, u < 3.4 ? .12 : 0); flap(t, pulse(t, 7, 5.2, 6.7)); });
  const troi = job(t => { basket(); aim(0, .5, -.05 + sin(t * 2.4) * .05, .62); head(-.32, sin(t * .8) * .35, .08); flap(t, pulse(t, 7, 4.8, 6.4)); });

  // ---------- hình dáng
  // hạt 20 mặt, hạt 8 mặt (giọt nước): nhẹ hơn quả cầu nhiều lần
  const gem = {}, bit = (p, k, x, y, z, a, c, o = {}) => { const T = window.THREE, g = gem[k] || (gem[k] = k ? new T.OctahedronGeometry(1, 0) : new T.IcosahedronGeometry(1, 0)); if (!g.ok) { g.setAttribute('normal', g.attributes.position.clone()); g.ok = 1; } return p.raw(g, x, y, z, a, a * (o.sy || 1), a * (o.sz || 1), c, o); };
  const dot = (p, ...a) => bit(p, 0, ...a);
  const flat = { flat: 1 }, BR = '#b9773c', SILVER = '#f3f1f7';
  C.npc({
    id: 'nhome1', name: 'Ông Ngoại Râu Bạc', block: 'home', at: [-12.6, .6], face: -PI / 2, areas: ['tv', 'kh'], face2: '👴',
    look: { kind: 'man', top: '#7a9e3f', sleeve: '#fff6e0', bottom: '#8a6a4a', shoes: '#e8604c', hair: SILVER, s: 1.1,
      extraBody(p) {
        // yếm làm vườn có túi, dây đeo
        p.box(0, .56, .37, .7, .62, .12, '#8a6a4a', { rx: -.1 }); for (const s of [-1, 1]) p.box(s * .24, 1.12, .34, .1, .4, .07, '#8a6a4a', { rx: -.2 }); p.box(0, .66, .42, .42, .26, .07, '#a88660', { rx: -.1 });
        // bình tưới to màu xanh da trời
        p.part(-.66, .74, .04, q => {
          q.cyl(0, -.6, 0, .28, .4, '#3fa9f5', { r2: .23, seg: 9 }); q.cyl(0, -.46, 0, .285, .08, '#ffd23f', { r2: .275, seg: 9, flat: 1, open: true });
          q.box(0, -.06, 0, .08, .07, .42, '#2b7fc4'); for (const s of [-1, 1]) q.box(0, -.24, s * .18, .08, .22, .07, '#2b7fc4'); q.cyl(0, -.48, .18, .08, .6, '#3fa9f5', { rx: 1.1, seg: 5, r2: .055, open: true }); q.cyl(0, -.24, .67, .06, .13, '#ffd23f', { rx: 1.1, seg: 7, r2: .17 });
        });
      },
      extraHead(p) {
        // râu bạc dài tới bụng, ria vểnh, lông mày rậm
        p.cyl(0, .3, .47, .35, .86, SILVER, { rx: PI - .06, seg: 9, r2: .11, flat: 1 }); for (const s of [-1, 1]) { dot(p, s * .26, .22, .42, .2, SILVER, { sy: 1.2, sz: .7 }); dot(p, s * .16, .37, .64, .18, '#ffffff', { sy: .5, sz: .6, rz: s * .35 }); dot(p, s * .24, .82, .56, .16, '#ffffff', { sy: .42, sz: .6, rz: -s * .2 }); } dot(p, 0, .47, .66, .1, '#f0b48c');
        // nón lá quai đỏ
        p.cone(0, .88, -.04, .98, .62, '#f3dfa2', { seg: 13, top: '#e0bf6c' }); p.cyl(0, 1.06, -.04, .71, .05, '#d9b45f', { seg: 13, r2: .63, open: true }); for (const s of [-1, 1]) p.box(s * .59, .2, .04, .05, .72, .07, '#ff5d6c');
      } },
    viec: [
      { at: [-12.6, .6], face: -PI / 2, anim: tuoi, s: 13, bong: '🌼' },
      { at: [-13.45, -6.85], face: 3.6, anim: tuoi, s: 15, bong: '🥕' },
      { at: [-12.7, 9.7], face: -PI / 2, anim: tuoi, s: 12, bong: '🌳' },
      { at: [-12.8, 6.7], face: PI / 2, anim: ke, s: 18, bong: '📖' }],
    hello: ['Ngày xửa ngày xưa, ông câu được con cá to bằng cái nhà!', 'Bà Bông bảo râu ông dài quá, quét nhà được luôn!', 'Suỵt! Bạn Mèo Lười ngủ gật ngay giữa chuyện của ông đấy.', 'Hôm qua ông tưới nhầm vào giỏ trứng của cô Gà Mái.', 'Cái cây có nhà kia, ngày xưa chỉ bé bằng ngón tay ông.'],
    helloEn: [EN('Once upon a time...'), EN('My beard is so long!'), EN('Drink up, little flowers!'), EN('Shh! Lazy Cat is sleeping.')],
  });

  const GREY = '#9aa3b5', DARK = '#6d768a', PJ = '#ffb27a';
  C.npc({
    id: 'nhome2', name: 'Bạn Mèo Lười', block: 'home', at: [13.6, 6.8], face: -.5, areas: ['en', 'rb'], face2: '😺',
    look: { kind: 'cat', color: GREY, top: PJ, bottom: PJ, sleeve: PJ, shoes: '#ffffff', tail: false, s: 1.02,
      extraBody(p) {
        // đồ ngủ sọc, cổ trắng, nút to; đuôi dài khoang đậm cong lên
        for (const [y, r] of [[.66, .52], [.88, .475], [1.1, .435]]) p.cyl(0, y, 0, r, .07, '#fff1dc', { r2: r - .012, seg: 14, open: true }); p.cyl(0, 1.44, 0, .43, .13, '#ffffff', { r2: .36, seg: 12, open: true }); for (const y of [.8, 1.02, 1.24]) dot(p, 0, y, .47 - (y - .8) * .16, .07, '#7a5fc9');
        for (let i = 0; i < 9; i++) dot(p, .1 * sin(i * .9), .62 + (i < 3 ? 0 : (i - 2) * .13), -.5 - Math.min(i, 3) * .13 + (i > 5 ? (i - 5) * .05 : 0), .14, i % 2 ? DARK : GREY);
        // gối to: gốc ở giữa gối
        p.part(0, .98, .62, q => { q.soft(0, -.29, 0, .92, .58, .28, '#7fc8f5', { b: .13 }); for (const x of [-1, 1]) for (const y of [-1, 1]) dot(q, x * .44, y * .25, 0, .09, '#ffffff'); q.cyl(0, 0, .13, .18, .03, '#fff3b0', { rx: PI / 2, seg: 10, flat: 1, r2: .17 }); q.cyl(.08, .05, .14, .14, .03, '#7fc8f5', { rx: PI / 2, seg: 9, flat: 1 }); });
      },
      extraHead(p) {
        for (const s of [-1, 1]) { p.cone(s * .37, .99, .07, .13, .28, '#ffb3c4', { seg: 4, rz: -s * .25 }); for (const y of [.36, .46]) p.box(s * .54, y, .46, .4, .025, .025, '#ffffff', { rz: s * (y > .4 ? .16 : -.12), ry: s * .5 }); p.box(s * .58, .6, .06, .1, .07, .3, DARK, { rz: -s * .2 }); }
        // mũ ngủ dài rủ xuống một bên, có quả bông
        p.cyl(0, .96, -.06, .46, .15, '#ffffff', { seg: 12, r2: .41, open: true }); let x = 0, y = 1.08; const P = [[.4, .3, .1], [.33, .26, .45], [.25, .26, 1.05], [.18, .26, 1.8], [.12, .24, 2.45]]; P.forEach(([r, h, a], i) => { p.cyl(x, y, -.08, r, h + .04, i % 2 ? '#fff1dc' : '#7a5fc9', { rz: -a, r2: r * .8, seg: 9, open: true }); x += sin(a) * h; y += cos(a) * h; }); p.ball(x, y - .06, -.08, .15, '#ffd23f', { seg: 7 });
      } },
    viec: [
      { at: [13.6, 6.8], face: -.5, anim: phoi, s: 18, bong: '😴' },
      { at: [-5.4, -.95], face: 0, anim: phoi, s: 18, bong: '☀️' },
      { at: [5.3, -8.6], face: PI, anim: timNang, s: 12, bong: '🔍' },
      { at: [-2.5, -15.1], face: PI, anim: vuon, s: 12, bong: '🥱' }],
    hello: ['Oáp... Chào bạn... Mình vừa ngủ dậy để đi ngủ tiếp.', 'Bạn đứng xích ra chút nhé, bạn che mất nắng của mình rồi.', 'Chỗ nắng ngon nhất là cạnh hố cát. Ấm như bánh mì!', 'Chuyện ông Râu Bạc hay lắm, mà mình toàn ngủ mất khúc cuối.', 'Cô Gà Mái đếm trứng to tiếng quá, mình đếm cừu lộn hết.'],
    helloEn: [EN('Yawn... Hello, friend!'), EN('I love the warm sun.'), EN('Five more minutes, please!'), EN('My pillow is so soft.')],
  });

  const HEN = '#c8703a', HEN2 = '#a4552a', CREAM = '#ffe9c9', RED = '#ef3e4a';
  C.npc({
    id: 'nhome3', name: 'Cô Gà Mái Hàng Xóm', block: 'home', at: [-12.7, 14.4], face: PI / 2, areas: ['toan', 'so'], face2: '🐔',
    look: { kind: 'duck', color: HEN, top: '#2fa7a0', bottom: '#2fa7a0', sleeve: HEN, shoes: '#ffb52e', s: 1.1,
      extraBody(p) {
        // váy chấm bi xoè, khăn quàng, chùm lông đuôi
        p.cyl(0, .42, 0, .7, .5, '#2fa7a0', { r2: .46, seg: 14 }); p.cyl(0, .4, 0, .73, .08, '#ffffff', { r2: .71, seg: 14, open: true }); for (let i = 0; i < 9; i++) { const a = i * .698 + .35, h = i % 2; dot(p, sin(a) * (h ? .54 : .62), h ? .78 : .62, cos(a) * (h ? .54 : .62), .08, '#ffffff'); }
        p.cyl(0, 1.28, 0, .5, .17, '#ffd23f', { r2: .4, seg: 12, open: true }); for (const s of [-1, 1]) p.cone(s * .03, 1.36, .44, .12, .32, '#ffd23f', { rz: s * 2.5, rx: .1, seg: 5 }); dot(p, 0, 1.35, .47, .09, '#ffb52e');
        for (const [a, l, c] of [[-.75, .5, HEN2], [-.38, .62, '#e08a4c'], [0, .7, HEN2], [.38, .62, '#e08a4c'], [.75, .5, HEN2]]) dot(p, sin(a) * l * .7, .98 + cos(a) * l * .5, -.47 - .1 * cos(a), .19, c, { sy: l * 3.6, sz: .6, rz: -a, rx: -.3 });
        // giỏ trứng: gốc ở quai
        p.part(-.86, .85, .1, q => {
          q.cyl(0, -.62, 0, .29, .32, BR, { r2: .4, seg: 11 }); for (const [y, r] of [[-.55, .32], [-.43, .355]]) q.cyl(0, y, 0, r, .045, '#e2a868', { r2: r + .015, seg: 11, open: true }); q.cyl(0, -.35, 0, .42, .08, '#8a5328', { seg: 11, open: true }); q.ring(0, -.32, 0, .34, .035, '#8a5328', { seg: 9 });
          for (const [x, z, y, c] of [[-.17, .14, 0, '#fff8ea'], [.17, .15, 0, '#ffd9b0'], [.16, -.16, 0, '#fff8ea'], [-.17, -.15, 0, '#ffd9b0'], [0, .02, .1, '#fff8ea']]) q.ball(x, -.26 + y, z, .15, c, { seg: 6, sy: 1.28 });
        });
      },
      extraHead(p) {
        // mào đỏ, mỏ nhọn, yếm đỏ, má lông kem, lông mày lo lắng
        for (const [y, z, r] of [[1.16, .3, .15], [1.27, .1, .19], [1.25, -.14, .18], [1.12, -.35, .15]]) dot(p, 0, y, z, r * 1.12, RED, { sy: 1.3, sz: .85 }); dot(p, 0, .42, .5, .3, CREAM, { sy: .8, sz: .5 });
        p.cone(0, .5, .56, .2, .46, '#ffb52e', { rx: PI / 2 + .12, seg: 8 }); for (const s of [-1, 1]) { dot(p, s * .09, .22, .63, .11, RED, { sy: 1.5, sz: .7 }); p.box(s * .25, .78, .55, .22, .05, .05, HEN2, { rz: -s * .42 }); }
      } },
    viec: [
      { at: [-12.7, 14.4], face: PI / 2, anim: dem, s: 14, bong: '🥚' },
      { at: [-10.4, -6.85], face: PI - .12, anim: timTrung, s: 12, bong: '❓' },
      { at: [15, 13.2], face: -PI / 2, anim: thu, s: 12, bong: '📮' },
      { at: [-9.3, -15.1], face: -2.1, anim: troi, s: 12, bong: '🌧️' }],
    hello: ['Cục tác! Con có thấy quả trứng nào lăn qua đây không?', 'Một, hai, ba, bốn... Ối, cô đếm cả cái nút áo rồi!', 'Trời nắng thế này, lỡ lát nữa mưa thì sao hả con?', 'Ông Râu Bạc tưới cây mà ướt cả đuôi cô đây này!', 'Bạn Mèo Lười ngủ lâu quá, cô phải sang xem ba lần rồi.'],
    helloEn: [EN('Cluck, cluck! Where is my egg?'), EN('One, two, three... Oh no!'), EN('Is it going to rain?'), EN('Careful! Eggs can break!')],
  });

  // ---------- gắn đồ nghề vào tay lúc đứng, đi, nói, vẫy
  const catHold = a => { const c0 = Q[0], c1 = Q[1]; hug(); if (a === 'wave' || a === 'talk' || a === 'cheer') { Q[0] = c0; Q[1] = c1; } };
  const SET = {
    nhome1: [canCarry, v => { const p = new C.Paint(); for (let i = 0; i < 4; i++) for (const s of [-1, 0, 1]) bit(p, 1, s * (.07 + i * .035), -i * .26 - (s ? 0 : .13), i * .083, .075, i % 2 ? '#8fdcff' : '#4fb8fa', { sy: 1.7, flat: 1 }); const m = p.mesh(); v.g.add(m); return m; }],
    nhome2: [catHold, v => { const p = new C.Paint(); p.ball(0, 0, 0, .16, '#8f2f45', { seg: 8, sy: 1.15, sz: .5, flat: 1 }); dot(p, 0, -.07, .05, .1, '#ff8fa3', { sy: .8, sz: .5, flat: 1 }); const m = p.mesh(); m.position.set(0, .25, .62); v.J.head.add(m); return m; }],
    nhome3: [basket, null],
  };
  C.sys({ id: 'dannha', lines: () => [], init() {
    for (const id of Object.keys(SET)) {
      const n = C.who(id), v = n && n.v; if (!v) continue; const [carry, extra] = SET[id], o = v.J.body.children[v.J.body.children.length - 1], f = v.pose, d = (v.dan = { o, x: null, c: new Float32Array(NQ), p: new Float32Array(NQ), k: 1, t: -99 });
      v.g.add(o); if (extra) { d.x = extra(v); d.x.visible = false; }
      v.pose = (a, t) => { f(a, t); const dt = t - d.t; d.t = t; d.k = dt >= 0 && dt < .3 ? 1 - Math.exp(-dt * 12) : 1; for (let i = 0; i < NQ; i++) d.p[i] = d.c[i]; read(v); carry(a); write(v, d); if (d.x) d.x.visible = false; };
    }
  } });
})();


// Bác sĩ Gấu Trúc của bệnh viện thú nhồi bông: áo trắng, ống nghe, đèn soi trên trán
G.CITY.npc({ id: 'nhospital', name: 'Bác sĩ Bông Gòn', block: 'hospital', at: [-13, 4], face: .5, areas: ['kh', 'kn'], face2: '🐼',
  hello: ['Chào con! Bác chữa cho các bạn thú bông đấy.', 'Con nghe này. Tim gấu bông đập thình thịch!', 'Bạn thỏ bông hết đau rồi. Con giỏi quá!'],
  look: { kind: 'panda', top: '#ffffff', sleeve: '#2b2140', bottom: '#ffffff', shoes: '#2b2140',
    extraBody(p) {
      const I = '#2b2140', PI = Math.PI;
      p.cyl(0, .42, 0, .6, .75, '#ffffff', { r2: .43, seg: 16 });                                                  // vạt áo dài
      p.ball(0, 1.33, .28, .2, '#7fd8be', { seg: 10, sy: 1.2, sz: .8 });
      for (const s of [-1, 1]) { p.ball(s * .41, 1.38, 0, .23, '#ffffff', { seg: 9 }); p.box(s * .06, 1, .47, .15, .5, .05, '#d9e2f0', { rz: -s * .42, rx: -.16 }); p.soft(s * .3, .56, .47, .26, .24, .08, '#e6ebf5', { b: .03, ry: s * .5 }); }
      for (let i = 0; i < 3; i++) p.ball(0, .54 + i * .17, .585 - i * .036, .045, '#ff8fab', { seg: 6 });
      for (let i = 0; i <= 18; i++) { const a = PI * i / 18; p.ball(Math.cos(a) * .3, 1.45 - Math.sin(a) * .36, .3 + Math.sin(a) * .2, .045, '#4a6fc4', { seg: 5 }); }   // ống nghe
      p.cyl(0, 1.03, .48, .13, .08, '#dfe6ee', { rx: PI / 2, seg: 12 }); p.cyl(0, 1.03, .55, .08, .03, '#ff6f91', { rx: PI / 2, seg: 10 });
      p.ball(.32, .86, .46, .1, '#dd9f63', { seg: 8 }); for (const s of [-1, 1]) p.ball(.32 + s * .08, .95, .46, .045, '#dd9f63', { seg: 6 }); p.ball(.32, .85, .55, .03, I, { seg: 5 });   // gấu con trong túi áo
      p.ball(0, .7, -.6, .15, I, { seg: 8 });
    },
    extraHead(p) {
      for (const s of [-1, 1]) { p.ball(s * .225, .61, .6, .073, '#2b2140', { seg: 9 }); p.ball(s * .225 + .025, .64, .66, .025, '#ffffff', { seg: 5 }); }   // mắt to hiền
      p.cyl(0, .84, 0, .57, .11, '#7fd8be', { r2: .53, seg: 18, open: true });
      p.cyl(0, .93, .5, .2, .07, '#dfe6ee', { rx: Math.PI / 2, seg: 14 }); p.cyl(0, .93, .56, .13, .03, '#8fd9ff', { rx: Math.PI / 2, seg: 12, flat: 1 });
    } } });


// Ba người dân Bệnh Viện Thú Nhồi Bông: Cô Y Tá Bồ Câu (mũ trắng, nhiệt kế to, túi cứu thương), Bạn Heo Băng Tay (tay treo khăn, bút sáp to), Ông Dê Tập Đi (sừng cong, râu dài, gậy, chân quấn băng)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, max = Math.max, INK = '#2b2140', HONG = '#ff7d9c', TRANG = '#ffffff';
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k);                    // nhip: đi rồi về, 0 tới 1
  const me = (u, a, b) => { const k = Math.min(1, max(0, (u - a) / (b - a))); return k * k * (3 - 2 * k); };      // me: chuyển êm từ 0 lên 1 khi u đi từ a tới b
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };

  // ---------- đồ nghề: mỗi p.part cuối extraBody ứng với một dòng look.nghe { o: khớp, dung: gắn chết, an: chỉ hiện khi cần, x y z: chỗ đặt, goc: góc nghỉ so với thân người }
  const goc = C.villager, them = C.addNpc; let q, e;
  C.villager = look => {
    const v = goc(look), N = look.nghe; if (!N) return v;
    const T = window.THREE, J = v.J, kids = J.body.children; if (!q) { q = new T.Quaternion(); e = new T.Euler(); }
    v.nghe = kids.slice(kids.length - N.length); N.forEach((d, i) => { if (d.o !== 'body') J[d.o].add(v.nghe[i]); v.nghe[i].position.set(0, 0, 0); });
    v.xoay = (i, x, y, z) => { v.nghe[i].quaternion.copy(J[N[i].o].quaternion).invert().multiply(q.setFromEuler(e.set(x, y, z))); };      // hướng đồ nghề theo thân người, tay vung cũng không lệch
    v.hien = (...k) => { N.forEach((d, i) => { if (!d.dung) v.nghe[i].visible = k.includes(i); }); };
    v.nghi = anim => {
      if (look.giu) look.giu(v, anim);
      for (let i = 0; i < N.length; i++) { const d = N[i], o = v.nghe[i]; if (d.dung) continue; o.visible = !d.an; o.position.set(d.x || 0, d.y || 0, d.z || 0); if (d.goc) v.xoay(i, d.goc[0], d.goc[1], d.goc[2]); }
    };
    v.nghi('idle'); return v;
  };
  C.addNpc = def => {
    const n = them(def), v = n.v; if (!v.nghi) return n; const pose = v.pose;
    v.pose = (anim, t) => { v.g.position.x = v.g.position.z = 0; v.g.rotation.y = 0; pose(anim, t); v.nghi(v.nv && v.nv.joy > C.now && anim !== 'walk' ? 'cheer' : anim); }; return n;
  };
  // ngồi lên ghế viên thuốc: ghế ở phía tây chỗ đứng. Dời cả khung người (kèm bóng dưới đất) về ghế nên xoay người mà mông vẫn trên ghế; khung thành phố đặt lại vị trí mỗi khung hình
  const ngoi = (v, t, n, y) => { const w = n.viec[n.wi % n.viec.length]; n.x = w.x - .4; n.g.position.x = w.x - 1.5; v.g.position.y = y; v.J.legL.rotation.x = -1.35 + sin(t * 4) * .22; v.J.legR.rotation.x = -1.35 - sin(t * 4) * .22; };

  // ---------- cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const cau = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [4, 2] : r < .15 ? [5, 3] : r < .22 ? [6, 4] : r < .35 ? [8, 5] : r < .5 ? [10, 6] : [12, 7]), g = cau[a + '_' + b] || (cau[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + r + k + seg, g = cau[id] || (cau[id] = new p.T.TorusGeometry(r, k, 3, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };
  const que = (p, x1, y1, x2, y2, z, r, c, seg = 5) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { seg, open: true, rz: -Math.atan2(x2 - x1, y2 - y1) });
  // bỏ mặt tam giác của mõm, tai có sẵn trong đầu (đã có mõm, tai mới che kín); giữ nguyên mắt để vẫn chớp được. giu: số tam giác mỗi bên mặt còn giữ, tai: số tam giác của tai
  const boMom = (p, tai) => { const a = 432, b = 176 + tai; if (p.I.length < (a + 2 * b) * 3) return; p.I.length = (a + 2 * b) * 3; if (tai) { p.I.splice((a + b + 176) * 3, tai * 3); p.I.splice((a + 176) * 3, tai * 3); } };
  // trái tim dẹt, mặt hướng nam, rộng 2s
  const tim = (p, x, y, z, s, c, o = {}) => {
    const g = cau.tim || (cau.tim = (T => { const h = new T.Shape(); h.moveTo(0, -.95); h.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); h.bezierCurveTo(-1, .95, -.2, 1, 0, .48); h.bezierCurveTo(.2, 1, 1, .95, 1, .32); h.bezierCurveTo(1, -.2, .35, -.55, 0, -.95); return new T.ShapeGeometry(h, 2); })(window.THREE));
    return p.raw(g, x, y, z, s, s, 1, c, { flat: 1, ...o });
  };
  const bangDan = (p, x, y, z, w, o = {}) => { p.box(x, y, z, w, w * .36, .05, '#f7b98a', { flat: 1, ...o }); p.box(x, y, z + .015, w * .34, w * .36, .05, '#fff1da', { flat: 1, ...o }); };

  // ================= Cô Y Tá Bồ Câu =================
  const XAM = '#a9b8d2', XAM2 = '#8495b6', DAM = '#5a6788', SAN = '#ff9a8a';
  const chai = (v, t) => { const J = v.J, u = sin(t * 5), k = sin(t * .8); v.hien(3); tay(J.armR, -.1 + k * .3, .3 + u * .22, .85); v.xoay(3, 1.0 - u * .25, 0, -k * .15); tay(J.armL, .28, .25, .8); J.head.rotation.x = -.2; J.head.rotation.y = -k * .2; J.head.rotation.z = k * .08; };
  const doNhiet = (v, t) => { const J = v.J, u = max(0, sin(t * 1.1)); v.hien(2, 4); tay(J.armR, -.16, em(-.16, 0, u), .85); v.xoay(2, -1.15 - u * .15, 0, .1); tay(J.armL, .34, -.75, .12); v.xoay(4, 0, 0, 0); J.head.rotation.x = .16 - u * .06; J.head.rotation.z = .14 * u; J.head.rotation.y = -.1; };
  const danBang = (v, t) => { const J = v.J, u = nhip(t, 2.6); v.hien(5); for (const m of [-1, 1]) tay(m > 0 ? J.armL : J.armR, m * -.08, -.34, .75); v.nghe[5].position.z = u * .05; v.g.position.z = u * .3; J.legL.rotation.x = -u * .3; J.body.rotation.x = u * .06; J.head.rotation.x = .12 + u * .06; J.head.rotation.z = sin(t * 1.3) * .1; J.head.rotation.y = 0; };
  const ruNgu = (v, t) => { const J = v.J, k = sin(t * 1.8), f = sin(t * 3.6); v.hien(); for (const m of [-1, 1]) tay(m > 0 ? J.armL : J.armR, m * .9, .16 + f * .4, .25); J.head.rotation.x = -.34 + f * .05; J.head.rotation.z = k * .14; J.head.rotation.y = 0; J.body.rotation.z = k * .07; v.g.position.y = max(0, f) * .1; };
  C.npc({ id: 'nhospital1', name: 'Cô Y Tá Bồ Câu', block: 'hospital', at: [14.3, -1.0], face: PI, areas: ['kh', 'en'], face2: '🕊️',
    viec: [{ at: [14.3, -1.0], face: PI, anim: chai, s: 13, bong: '🧸' }, { at: [14.35, 7.7], face: 3.05, anim: doNhiet, s: 14, bong: '🌡️' }, { at: [10.4, -.65], face: -2.6, anim: danBang, s: 12, bong: '🩹' }, { at: [1.5, -6.3], face: -2.7, anim: ruNgu, s: 13, bong: '💤' }],
    hello: ['Gù gù… Cô nói khẽ thôi, các bạn thú bông đang ngủ.', 'Bạn thỏ bông vừa tắm xong, giờ đang đu đưa phơi nắng.', 'Nhiệt kế to thế này là để đo cho bạn gấu khổng lồ.', 'Ông Dê kể chuyện cười, cô phải lấy cánh che mỏ lại.', 'Bạn Heo sắp khỏi rồi, mà cứ khoe cái băng tay mãi thôi.'],
    helloEn: [C.EN('Coo, coo! Hello, sweetie!'), C.EN('Shh! The teddies are sleeping.'), C.EN('Bunny feels much better now.'), C.EN('A soft hug for you!')],
    look: { kind: 'duck', color: XAM, top: '#ffd3de', bottom: '#ffb3c6', sleeve: XAM, shoes: SAN, s: 1.0,
      giu(v, anim) { if (anim === 'walk' || anim === 'idle') { const J = v.J; J.armL.rotation.x *= .5; J.armL.rotation.z = .42; J.armR.rotation.x = -.5 + J.armR.rotation.x * .3; J.armR.rotation.z = -.38; } },
      nghe: [{ o: 'armL', dung: 1 }, { o: 'armR', dung: 1 }, { o: 'armR', y: -.7, goc: [.05, 0, .2] }, { o: 'armR', y: -.7, an: 1, goc: [0, 0, 0] }, { o: 'armL', y: -.74, x: .06, goc: [0, 0, 0] }, { o: 'body', an: 1 }],
      extraHead(p) {
        nhe(p); boMom(p, 0);
        // mỏ bồ câu: ngắn, nhọn, hai cục trắng trên gốc mỏ
        p.ball(0, .46, .63, .215, SAN, { sy: .52, sz: 1.22, q: [8, 5] }); p.cone(0, .47, .8, .1, .24, '#e8766a', { seg: 6, rx: 1.95 }); for (const s of [-1, 1]) p.ball(s * .075, .575, .68, .09, TRANG, { sz: 1.2, q: [6, 4] });
        for (const s of [-1, 1]) for (const k of [0, 1]) p.box(s * (.325 + k * .015), .665 - k * .06, .56 - k * .005, .11, .022, .03, INK, { rz: s * (.55 - k * .4), ry: s * .5, flat: 1 });     // lông mi
        // cổ óng ánh xanh, tím
        p.cyl(0, -.04, 0, .47, .17, '#4fb99a', { r2: .5, seg: 12, open: true }); p.cyl(0, -.16, 0, .42, .15, '#9a78d6', { r2: .47, seg: 12, open: true });
        // mũ y tá trắng có trái tim
        p.cyl(0, .93, -.02, .5, .13, TRANG, { r2: .53, seg: 12, open: true }); p.cyl(0, .92, -.02, .515, .05, HONG, { seg: 12, open: true, flat: 1 }); p.cyl(0, 1.04, -.04, .52, .29, TRANG, { r2: .61, seg: 12 }); tim(p, 0, 1.19, .55, .14, HONG, { rx: .3 });
        for (const s of [-1, 1]) p.ball(s * .2, .98, -.52, .15, HONG, { q: [5, 3], sy: .7, sz: .5, rz: s * .4 }); p.ball(0, .98, -.54, .07, '#e85d80');
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .4, 0, .68, .46, '#ffd3de', { r2: .55, seg: 12, open: true }); p.cyl(0, .4, 0, .71, .09, TRANG, { r2: .685, seg: 12, open: true });
        p.ball(0, 1.12, .2, .36, '#c9d4e8', { sy: .95, sz: .9, q: [7, 4] });                                                                              // ức chim phồng
        p.box(0, .44, .64, .74, .5, .06, TRANG, { rx: -.36 }); p.box(0, .92, .5, .5, .3, .07, TRANG, { rx: -.12 }); tim(p, 0, 1.07, .575, .1, HONG, { rx: -.12 }); for (const s of [-1, 1]) p.box(s * .19, .53, .645, .2, .16, .05, '#ffe6ec', { rx: -.36 });   // tạp dề
        for (const s of [-1, 1]) p.ball(s * .16, .98, -.47, .15, TRANG, { sx: 1.4, sz: .5, rz: s * .4 }); p.ball(0, .98, -.5, .07, HONG);
        for (const s of [-2, -1, 0, 1, 2]) { p.box(s * .13, .56, -.42, .2, .74, .05, s % 2 ? XAM2 : XAM, { top: DAM, rx: -1.0, rz: -s * .2 }); }                                    // đuôi xoè
        // 0, 1: cánh gắn vào hai tay, có hai vạch sẫm của bồ câu
        for (const s of [1, -1]) p.part(0, 0, 0, w => { nhe(w); w.ball(s * .09, -.32, -.05, .3, XAM, { sx: .42, sy: 1.35, sz: .95, q: [6, 4] }); w.ball(s * .1, -.58, -.12, .2, XAM2, { sx: .45, sy: 1.5, sz: .9, q: [5, 3] }); for (const y of [-.36, -.52]) w.box(s * .13, y, -.06, .16, .06, .5, DAM, { rx: .25 }); });
        // 2: nhiệt kế khổng lồ
        p.part(0, 0, 0, w => { nhe(w); w.cyl(0, -.3, 0, .11, 1.22, TRANG, { seg: 8, open: true }); w.ball(0, .92, 0, .11, TRANG, { q: [8, 2] }); w.ball(0, -.38, 0, .19, '#ff4d5e', { q: [7, 4] }); w.box(0, -.25, .1, .07, .85, .05, '#ff4d5e', { flat: 1 }); for (let i = 0; i < 3; i++) w.box(.055, .14 + i * .24, .105, i % 2 ? .06 : .09, .03, .03, DAM, { flat: 1 }); });
        // 3: bàn chải lông mềm
        p.part(0, 0, 0, w => { nhe(w); w.cyl(0, -.22, 0, .055, .62, '#c98a4b', { seg: 6 }); w.box(0, .36, 0, .34, .5, .12, '#ff9db5'); for (const [a, b] of [[-.09, .45], [.09, .53], [-.08, .64], [.09, .73]]) w.ball(a, b, .13, .13, '#fff6e0', { q: [5, 2] }); });
        // 4: túi cứu thương
        p.part(0, 0, 0, w => { nhe(w); vong(w, 0, 0, 0, .14, .035, '#e85d80', 6); w.box(0, -.46, 0, .62, .4, .3, HONG); tim(w, 0, -.25, .16, .13, TRANG); tim(w, 0, -.25, -.16, .13, TRANG, { ry: PI }); });
        // 5: miếng băng dán to cầm hai tay
        p.part(0, 0, 0, w => { nhe(w); w.box(0, .95, .82, 1.0, .36, .06, '#f7b98a', { flat: 1 }); for (const s of [-1, 1]) w.cyl(s * .5, 1.13, .79, .18, .06, '#f7b98a', { rx: PI / 2, seg: 7, flat: 1 }); w.box(0, .955, .81, .36, .35, .09, '#fff1da', { flat: 1 }); tim(w, 0, 1.13, .91, .1, HONG); tim(w, 0, 1.13, .8, .1, HONG, { ry: PI }); });
      } } });

  // ================= Bạn Heo Băng Tay =================
  const HEO = '#ffbccb', AO = '#ffe07a', SOC = '#ff9f5a', KHAN = '#5fb8e8';
  const kyTen = (v, t) => { const J = v.J, a = t * 3; tay(J.armR, -.3 + cos(a) * .16, -.3 + sin(a) * .16, .85); v.xoay(1, 1.4, 0, cos(a) * .1); J.head.rotation.x = .1; J.head.rotation.y = -.12; J.head.rotation.z = sin(t * 1.5) * .16; J.body.rotation.z = cos(a) * .03; };
  const cocXe = (v, t) => { const J = v.J, a = t * 5; v.hien(2); tay(J.armR, -.42 + cos(a) * .34, .16 + sin(a) * .28, .85); v.xoay(2, 0, 0, 0); J.body.rotation.y = cos(a) * .1; J.head.rotation.x = .02; J.head.rotation.z = sin(a * .5) * .12; J.head.rotation.y = 0; v.g.position.y = max(0, sin(a * .5)) * .06; };
  const veTranh = (v, t, n) => { const J = v.J, a = t * 3.4; ngoi(v, t, n, .52); v.hien(1, 3); tay(J.armR, .02 + cos(a) * .14, -.34 + sin(a) * .05, .52); v.xoay(1, -.35, 0, .25 + cos(a) * .1); J.head.rotation.x = .24; J.head.rotation.y = -.1; J.head.rotation.z = sin(t * 1.7) * .14; };
  const hatXi = (v, t) => {                                                                 // cúi ngửi hoa, ngứa mũi, rồi hắt xì nảy cả người
    const J = v.J, u = t % 6; v.hien(); const x = u < 3.4 ? 0 : u < 4.4 ? (u - 3.4) : 0, s = u > 4.4 && u < 5.3 ? 1 - (u - 4.4) / .9 : 0;
    const c = me(u, 0, .5) * (1 - me(u, 3, 3.4)), k = max(x, s); J.head.rotation.x = c * (.26 + sin(t * 8) * .04) - .42 * x + .42 * s; J.body.rotation.x = .1 * c - .1 * x + .14 * s; tay(J.armR, em(-.5, -.95, k), em(-.6, .1, k), em(-.1, .3, k));
    J.head.rotation.y = 0; v.g.position.y = (s > .5 ? 1 - s : s) * .5; v.g.position.z = -s * .22; };
  C.npc({ id: 'nhospital2', name: 'Bạn Heo Băng Tay', block: 'hospital', at: [2.95, -5.1], face: PI / 2, areas: ['rb', 'kn'], face2: '🐷',
    viec: [{ at: [2.95, -5.1], face: PI / 2, anim: kyTen, s: 13, bong: '🖍️' }, { at: [-10.3, -1.45], face: PI, anim: cocXe, s: 14, bong: '🧽' }, { at: [-11.9, 11], face: PI / 2, anim: veTranh, s: 15, bong: '🎨' }, { at: [13.1, 13.1], face: 1.85, anim: hatXi, s: 13, bong: '🌸' }],
    hello: ['Ụt ịt! Tớ sắp khỏi rồi, mai là tháo băng đấy!', 'Tớ vẽ trái tim lên chân bó bột của bạn gấu to nè.', 'Tớ ngửi hoa rồi hắt xì, bay luôn một chiếc dép!', 'Cô Bồ Câu băng tay cho tớ nhẹ như gió thổi ấy.', 'Tớ thi đi bộ với Ông Dê, ông toàn trốn đi ngửi hoa.'],
    helloEn: [C.EN('Oink! My arm feels better!'), C.EN('Look! I drew a heart!'), C.EN('Achoo! Funny flower!'), C.EN('One arm can still wave!')],
    look: { kind: 'pig', color: HEO, top: AO, bottom: AO, sleeve: AO, shoes: '#7ccf8a', s: .92,
      // tay trái luôn nằm trong khăn treo; vẫy, mừng, nói chuyện đều dùng tay phải
      giu(v, anim) {
        const J = v.J, t = C.now || 0; if (anim === 'wave') tay(J.armR, -.72 + sin(t * 7) * .24, .7, .4); else if (anim === 'talk') tay(J.armR, -.5, -.2 + sin(t * 4) * .15, .55); else if (anim !== 'cheer') { J.armR.rotation.x = -.45 + J.armR.rotation.x * .35; J.armR.rotation.z = -.4; }
        tay(J.armL, -.5, -.46, .72);
      },
      nghe: [{ o: 'armL', dung: 1 }, { o: 'armR', y: -.7, goc: [.05, 0, .22] }, { o: 'armR', y: -.7, an: 1, goc: [0, 0, 0] }, { o: 'body', an: 1 }],
      extraHead(p) {
        nhe(p); boMom(p, 16);
        p.ball(0, .43, .6, .24, '#ff93ad', { sy: .8, sz: .75, q: [9, 6] }); p.box(0, .24, .585, .2, .045, .05, '#a8434f'); for (const s of [-1, 1]) p.ball(s * .085, .44, .775, .05, '#c94f75', { sy: 1.4, sz: .5, q: [5, 4] });                // mũi heo to
        for (const s of [-1, 1]) p.cone(s * .4, .93, .1, .2, .34, '#ff93ad', { seg: 4, rz: -s * .65, rx: .5 });                                                                               // tai gập
        bangDan(p, .27, .87, .5, .34, { rx: -.6, rz: .5, ry: .3 });
        // mũ ngủ có quả bông
        p.cyl(0, .98, -.12, .47, .13, TRANG, { seg: 12, rx: -.12 }); p.cone(0, 1.08, -.13, .42, .5, KHAN, { seg: 10, rx: -.15 }); p.ball(-.1, 1.5, -.22, .13, KHAN); p.ball(-.26, 1.42, -.26, .12, KHAN); p.ball(-.42, 1.26, -.26, .15, TRANG, { q: [6, 4] });
        for (const [x, y, z] of [[.18, 1.18, .2], [-.12, 1.26, .16]]) p.ball(x, y, z, .055, AO);
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .92, .1, .5, AO, { sy: .82, sz: .95, q: [9, 5] }); for (const y of [.62, .82, 1.02, 1.22]) { const r = y < .7 ? .545 : y < .9 ? .56 : y < 1.1 ? .545 : .47; p.cyl(0, y, .06, r, .07, SOC, { r2: r - .012, seg: 11, open: true }); }
        vong(p, 0, .82, -.56, .11, .04, '#ff93ad', 8, { ry: .5 }); vong(p, .06, .9, -.62, .07, .035, '#ff93ad', 6, { ry: 1.2 });                                                                   // đuôi xoắn
        // khăn treo tay màu xanh chấm trắng, vắt qua cổ
        p.ball(.07, .98, .55, .36, KHAN, { sy: .68, sz: .6, rz: .12, q: [8, 5] }); for (const [x, y] of [[-.06, .85], [.12, .82], [.28, .93], [.03, .98]]) p.ball(x, y, .755 - Math.abs(x - .07) * .3, .035, TRANG);
        p.box(.3, .95, .44, .14, .62, .06, KHAN, { rx: -.3, rz: .12 }); p.box(-.16, 1.0, .5, .13, .52, .06, KHAN, { rx: -.28, rz: -.08 }); p.box(0, 1.36, -.36, .5, .13, .07, KHAN); p.ball(-.16, 1.4, -.41, .1, KHAN, { q: [5, 4] });
        // 0: tay bó bột trắng có chữ kí của bạn bè
        p.part(0, 0, 0, w => { nhe(w); w.cyl(0, -.62, 0, .2, .5, TRANG, { r2: .21, seg: 10 }); w.cyl(0, -.5, 0, .21, .05, '#dfe4f2', { seg: 10, open: true }); w.cyl(0, -.3, 0, .213, .05, '#dfe4f2', { seg: 10, open: true }); });
        // 1: bút sáp khổng lồ
        p.part(0, 0, 0, w => { nhe(w); w.cyl(0, -.26, 0, .12, .84, '#ff5d6e', { seg: 8 }); w.cyl(0, -.14, 0, .126, .06, INK, { seg: 8, open: true }); w.cyl(0, .4, 0, .126, .06, INK, { seg: 8, open: true }); w.cyl(0, .02, 0, .124, .3, '#ffe6ea', { seg: 8, open: true }); w.cyl(0, .58, 0, .1, .2, '#ff5d6e', { r2: .035, seg: 6 }); });
        // 2: miếng bọt biển đầy bọt
        p.part(0, 0, 0, w => { nhe(w); w.box(0, -.2, .1, .52, .4, .22, '#ffd23f'); for (const [x, y] of [[-.12, -.1], [.14, .02]]) w.box(x, y, .2, .08, .08, .03, '#e8a92e'); for (const [x, y, r] of [[-.22, .2, .14], [0, .25, .17], [.2, .18, .13], [.28, -.02, .1], [-.3, -.04, .11]]) w.ball(x, y, .14, r, TRANG, { q: [6, 3] }); });
        // 3: tập giấy vẽ để trên đùi
        p.part(0, 0, 0, w => { nhe(w); w.box(-.06, .72, .74, .86, .07, .66, '#7ccf8a', { rx: .3 }); w.box(-.06, .775, .745, .76, .03, .57, TRANG, { rx: .3, flat: 1 }); tim(w, -.2, .845, .66, .13, HONG, { rx: -PI / 2 + .3 }); w.cyl(.15, .75, .85, .11, .02, '#ffb52e', { rx: .3, seg: 9, flat: 1 }); });
      } } });

  // ================= Ông Dê Tập Đi =================
  const DE = '#f1e8da', SUNG = '#a27c55', SUNG2 = '#86623f', LEN = '#4f9f8c', GO = '#a8662f';
  const tapDi = (v, t, n) => {                                                              // bước tới, bước lui, chống gậy, xong thì khoái chí
    const J = v.J, u = t % 8, w = n.viec[n.wi % n.viec.length], s = sin(t * 5); if (u < 6) { n.x = w.x; n.z = w.z + sin(u * PI / 3) * .36; J.legL.rotation.x = s * .5; J.legR.rotation.x = -s * .5; J.armR.rotation.x = -.62 - s * .14; tay(J.armL, .75, -.25 + s * .15, .1); J.body.rotation.z = s * .07; J.head.rotation.x = .16; J.head.rotation.z = -s * .06; v.g.position.y = Math.abs(cos(t * 5)) * .05; }
    else { const k = sin((u - 6) * PI / 2); tay(J.armR, em(-.3, -.6, k), em(-.78, .8, k), em(.55, .3, k)); tay(J.armL, em(.75, .6, k), em(-.25, .8, k), em(.1, .3, k)); J.head.rotation.x = em(.16, -.14, k); v.g.position.y = Math.abs(sin(u * 6)) * .1 * k; }
    n.g.position.z = n.z; J.head.rotation.y = 0; v.xoay(1, 0, 0, 0); };
  const keChuyen = (v, t, n) => {                                                            // ngồi kể chuyện cười, tự cười trước, vỗ đùi
    const J = v.J, u = t % 7, c = me(u, 3.8, 4.2) * (1 - me(u, 6.6, 7)), d = 1 - c, h = sin(t * 16); ngoi(v, t, n, .5); tay(J.armR, -.02, -.62, .62); v.xoay(1, 0, .12, 1.45);
    tay(J.armL, d * (.55 + sin(t * 2.6) * .25) + c * .1, d * (.1 + sin(t * 3.7) * .25) + c * (-.55 + max(0, sin(t * 9)) * .45), .6 + c * .1);
    J.head.rotation.x = d * sin(t * 7) * .04 + c * (-.24 + h * .05); J.head.rotation.y = d * sin(t * 1.4) * .3; J.body.rotation.x = -.06 * c; v.g.position.y = .5 + c * Math.abs(h) * .035; };
  const soGay = (v, t) => { const J = v.J, u = nhip(t, 1.3); tay(J.armR, -.4, em(-.45, .42, u), .72); v.xoay(1, em(0, .3, u), 0, em(0, .2, u)); tay(J.armL, .5, em(-.75, -.1, u), .4); J.head.rotation.x = -.12 - u * .1; J.head.rotation.z = sin(t * 1.3) * .12; J.head.rotation.y = 0; };
  const ngamHoa = (v, t) => {                                                               // ngó quanh xem có ai không, rồi cúi xuống bông hoa, nhai nhai
    const J = v.J, u = t % 8; J.armR.rotation.x = -.6; v.xoay(1, 0, 0, 0);
    const c = me(u, 2.3, 2.9) * (1 - me(u, 4.8, 5.3)), k = me(u, 4.8, 5.3) * (1 - me(u, 7.5, 8)), o = 1 - c - k;                      // c: cúi, k: nhai, o: ngó
    J.head.rotation.y = sin(u * 2.4) * .75 * (1 - me(u, 2, 2.6)); J.head.rotation.x = -.04 * o + .32 * c + k * (-.06 + sin(t * 11) * .06); J.head.rotation.z = k * sin(t * 5.5) * .1; J.body.rotation.x = .12 * c;
    tay(J.armL, .1 * o + .45 * c + .3 * k, .1 * o - .7 * c - .6 * k, .7 * o - .3 * c + .45 * k); };
  // sừng cong liền một ống thon dần ra sau; le: 0, 1 là hai màu khoang xen kẽ
  const sung = (s, le) => cau['sung' + s + le] || (cau['sung' + s + le] = (T => {
    const S = 7, R = 5, g = new T.TubeGeometry(new T.CatmullRomCurve3([[.22, .9, .06], [.3, 1.2, -.04], [.4, 1.4, -.22], [.53, 1.44, -.46], [.62, 1.3, -.64]].map(a => new T.Vector3(s * a[0], a[1], a[2]))), S, 1, R), c = g.parameters.path, a = g.attributes.position, m = g.attributes.normal, o = new T.Vector3(), I = [];
    for (let i = 0; i <= S; i++) { c.getPointAt(i / S, o); const r = .165 * (1 - i / S * .8); for (let j = 0; j <= R; j++) { const k = i * (R + 1) + j; a.setXYZ(k, o.x + m.getX(k) * r, o.y + m.getY(k) * r, o.z + m.getZ(k) * r); } }
    for (let i = 0; i < g.index.count; i++) if ((Math.floor(Math.floor(i / 3) / (2 * R)) % 2) === le) I.push(g.index.getX(i)); g.setIndex(I); return g;
  })(window.THREE));
  C.npc({ id: 'nhospital3', name: 'Ông Dê Tập Đi', block: 'hospital', at: [12.7, 9.7], face: 0, areas: ['tv', 'toan'], face2: '🐐',
    viec: [{ at: [12.7, 9.7], face: 0, anim: tapDi, s: 16, bong: '👣' }, { at: [-11.9, 8], face: PI / 2, anim: keChuyen, s: 14, bong: '😄' }, { at: [2.0, -1.9], face: 2.2, anim: ngamHoa, s: 16, bong: '🌼' }, { at: [13.6, -5.2], face: 2.9, anim: soGay, s: 12, bong: '🪡' }],
    hello: ['Be be! Ông có ba chân: hai chân thật, một chân gậy!', 'Ông chỉ ngửi hoa thôi nhé. Ai bảo ông ăn đâu nào!', 'Hôm nay ông đi được mười bước, rồi ngồi cười mười phút.', 'Bạn Heo đi nhanh như gió, ông thì nhanh như… con ốc!', 'Cô Bồ Câu nhắc ông cười khẽ thôi, mà ông nhịn không nổi.'],
    helloEn: [C.EN('Baa! I have three legs!'), C.EN('Step, step! Look at me!'), C.EN('I only smelled the flower!'), C.EN('Ha ha! That is funny!')],
    look: { kind: 'monkey', tail: false, color: DE, top: LEN, bottom: '#6a6f9c', sleeve: LEN, shoes: '#7b5a48', s: 1.04,
      giu(v, anim) { const J = v.J; if (anim !== 'cheer') { J.armR.rotation.x = -.62 + (anim === 'walk' ? J.armR.rotation.x * .3 : 0); J.armR.rotation.z = -.3; } },     // tay phải luôn chống gậy, mũi gậy không cắm xuống đất
      nghe: [{ o: 'legL', dung: 1 }, { o: 'armR', y: -.7, goc: [0, 0, 0] }],
      extraHead(p) {
        nhe(p); boMom(p, 80);
        p.ball(0, .4, .56, .31, '#fffaf0', { sy: .84, sz: 1.05, q: [9, 6] }); p.ball(0, .52, .83, .11, '#d98f8f', { sx: 1.3, sy: .75, sz: .6, q: [6, 4] }); p.box(0, .31, .84, .24, .04, .05, '#a8434f'); for (const s of [-1, 1]) p.box(s * .125, .335, .82, .04, .07, .05, '#a8434f', { rz: -s * .5 });
        p.cone(0, .16, .62, .2, .72, '#ffffff', { seg: 7, open: true, rx: PI - .12 }); for (const s of [-1, 1]) p.cone(s * .1, .16, .6, .12, .5, '#e9e4ee', { seg: 5, open: true, rx: PI - .1, rz: -s * .16 });                 // râu dài
        for (const s of [-1, 1]) {
          p.ball(s * .78, .5, 0, .3, DE, { sy: .42, sz: .55, rz: -s * .5, q: [7, 4] }); p.ball(s * .79, .485, .07, .22, '#f0b9b0', { sy: .36, sz: .5, rz: -s * .5, q: [5, 3] });                     // tai cụp
          for (const le of [0, 1]) p.raw(sung(s, le), 0, 0, 0, 1, 1, 1, le ? SUNG2 : SUNG);   // sừng cong ra sau
          p.ball(s * .23, .83, .5, .14, '#ffffff', { sy: .42, sz: .6, rz: -s * .3, q: [6, 3] }); vong(p, s * .225, .6, .665, .175, .024, '#d9862e', 9);                                            // lông mày rậm, kính tròn
        }
        p.box(0, .6, .67, .1, .03, .03, '#d9862e'); p.ball(0, 1.08, .22, .17, '#ffffff', { sy: .8 }); p.ball(.1, 1.12, .1, .13, '#ffffff');
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, 1.28, 0, .47, .2, '#ff7a5c', { r2: .4, seg: 11, open: true }); p.box(.2, .78, .47, .19, .58, .07, '#ff7a5c', { rx: -.13, rz: -.1 }); for (const y of [.82, .98]) p.box(.215, y, .51, .2, .06, .06, '#ffe0a3', { rx: -.13, rz: -.1 });     // khăn len
        p.box(0, .56, .47, .05, .7, .06, '#37786a', { rx: -.14 }); for (const y of [.62, .82, 1.0]) p.ball(-.09, y, .53 - (y - .6) * .13, .045, '#ffd76e'); p.box(-.3, .62, .42, .24, .22, .07, '#69b9a6', { ry: -.5 }); p.cyl(0, .5, 0, .545, .09, '#37786a', { seg: 13, open: true });
        p.box(-.3, .8, -.34, .24, .24, .06, '#ffd76e', { ry: .7 }); p.cone(0, .72, -.5, .14, .4, '#ffffff', { seg: 6, open: true, rx: -.7 });                                                                       // miếng vá sau lưng, đuôi ngắn
        // 0: chân quấn băng trắng
        p.part(0, 0, 0, w => { nhe(w); w.box(0, -.575, .09, .42, .2, .56, TRANG); w.ball(0, -.38, .13, .25, TRANG, { sx: .84, sy: .55, sz: 1.15, q: [8, 4] }); w.box(0, -.5, .09, .43, .05, .57, '#dfe4f2', { flat: 1 }); w.cyl(0, -.4, 0, .19, .32, TRANG, { seg: 8, open: true }); w.cyl(0, -.22, 0, .197, .04, '#dfe4f2', { seg: 8, open: true }); tim(w, 0, -.23, .24, .09, HONG, { rx: -PI / 2 }); });
        // 1: gậy cong bằng gỗ, buộc nơ
        p.part(0, 0, 0, w => { nhe(w); w.cyl(0, -.74, 0, .055, 1.12, GO, { seg: 7 }); w.cyl(0, -.76, 0, .085, .12, INK, { seg: 7 }); const r = .17; for (let i = 0; i < 5; i++) { const a = i * .68, b = a + .76; que(w, r * cos(a) - r, .37 + r * sin(a), r * cos(b) - r, .37 + r * sin(b), 0, .055, GO, 5); } w.ball(0, .2, .06, .07, HONG); for (const s of [-1, 1]) w.ball(s * .1, .22, .06, .08, HONG, { sy: .7 }); });
      } } });
})();


// Chú Gấu trắng bán kem: mũ thuyền giấy sọc, nơ hồng, khay kem đeo trước bụng
(function () {
  const PI = Math.PI, PINK = '#ff6f9c', WAFER = '#e8ae5f', CREAM = '#fffaf0', MINT = '#4fc9ab';
  const cone = (p, x, y, z, s, a, b) => { p.cone(x, y + s, z, .3 * s, s, WAFER, { seg: 9, rx: PI }); p.cyl(x, y + s * .88, z, .28 * s, s * .16, '#c98442', { seg: 9, r2: .33 * s }); p.ball(x, y + 1.2 * s, z, .36 * s, a, { seg: 10 }); if (b) { p.ball(x, y + 1.62 * s, z, .29 * s, b, { seg: 9 }); p.ball(x, y + 1.95 * s, z, .1 * s, '#f2384f', { seg: 6 }); } };
  G.CITY.npc({ id: 'nicecream', name: 'Chú Gấu Tuyết Mát Lạnh', block: 'icecream', at: [-13.4, 3.4], face: .9, areas: ['toan', 'en'], face2: '🐻‍❄️',
    hello: ['Kem đây, kem mát lạnh đây! Chào con!', 'Con thích kem dâu hay kem sô cô la?', 'Chú ở xứ tuyết, nên kem không bao giờ chảy!'],
    look: { kind: 'bear', color: '#f7faff', top: MINT, bottom: '#ffffff', sleeve: MINT, shoes: PINK, s: 1.2,
      extraBody(p) {
        // áo sọc bạc hà trắng, bụng tròn
        p.ball(0, .92, .04, .53, MINT, { seg: 16, sy: .92 });
        for (const [y, r, r2] of [[.62, .53, .555], [.88, .56, .555], [1.14, .52, .48]]) p.cyl(0, y, .03, r, .11, '#ffffff', { seg: 18, r2 });
        // nơ cổ
        for (const s of [-1, 1]) p.cone(s * .3, 1.42, .4, .17, .3, PINK, { seg: 8, rz: s * PI / 2 }); p.ball(0, 1.42, .42, .1, '#ffd23f', { seg: 8 });
        // khay kem đeo bằng dây
        p.box(0, .74, .82, 1.3, .1, .64, '#ffffff'); p.box(0, .68, 1.14, 1.36, .26, .06, PINK); for (const s of [-1, 1]) { p.box(s * .66, .68, .82, .06, .26, .64, PINK); p.box(s * .4, .84, .6, .07, .68, .05, '#c98442', { rx: -.42 }); }
        for (let i = 0; i < 5; i++) p.ball(-.5 + i * .25, .81, 1.18, .055, '#ffffff', { seg: 6 });
        cone(p, -.42, .72, .84, .42, '#ff8fb0'); cone(p, 0, .72, .86, .46, '#ffe08a', '#7d4a2f'); cone(p, .42, .72, .84, .42, '#b9a2f2');
        p.ball(0, .62, -.56, .17, '#ffffff', { seg: 8 });
      },
      extraHead(p) {
        for (const s of [-1, 1]) { p.ball(s * .45, 1.03, .09, .12, '#ffb3c8', { seg: 8, sz: .5 }); p.raw(new p.T.TorusGeometry(.085, .018, 4, 7, Math.PI), s * .23, .77, .545, 1, .8, 1, '#5a5f7a', { flat: 1, rx: -.35 }); }
        // mõm lớn, môi cười
        p.ball(0, .44, .53, .27, '#ffffff', { seg: 12, sy: .74, sz: .7 }); p.ball(0, .53, .72, .09, '#2b2140', { seg: 9, sy: .75 });
        const T = p.T; p.raw(new T.TorusGeometry(.13, .022, 5, 10, Math.PI), 0, .43, .705, 1, .8, 1, '#a8434f', { rz: Math.PI, flat: 1 });
        // mũ thuyền giấy
        const h = new T.Shape(); h.moveTo(-.46, 0); h.lineTo(.46, 0); h.lineTo(.58, .34); h.quadraticCurveTo(0, .5, -.58, .34); h.lineTo(-.46, 0);
        p.at(0, 1, -.02, 0, q => { q.raw(new T.ExtrudeGeometry(h, { depth: .5, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -.25), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }); for (let i = 0; i < 4; i++) q.box(-.33 + i * .22, .07, .25, .1, .27, .03, PINK, { flat: 1 }); q.box(0, 0, 0, .96, .08, .56, MINT); });
        cone(p, .1, 1.38, 0, .3, '#ff8fb0');
      } } });
})();


// Ba người dân khu Tiệm Kem: Cánh Cụt Trượt Chân (cây lau sàn, gối buộc sau mông), Cô Cừu Mây Trắng (khăn hồng, quạt xếp lớn, túi đá trên đầu), Gấu Trúc Ba Viên (cây kem ba viên đeo lưng)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const PINK = '#ff7fae', WHITE = '#ffffff', INK = '#2b2140', GOLD = '#ffd23f', WAFER = '#eab061', WAFER2 = '#bf7a35', CHOCO = '#7d4a2f', VANI = '#ffe9a0', WOOD = '#c98a4b';
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => (v = clamp(v), v * v * (3 - 2 * v)), seg = (u, a, b) => ease((u - a) / (b - a));

  // ---------- đồ nghề là một phần rời gắn vào thân. Khi đi bộ nó đeo sau lưng (hình đã vẽ nghiêng sẵn góc `rz`), khi làm việc thì cầm ra trước.
  const DO = {};
  const deo = (id, p, x, y, z, rz, draw) => {
    p.part(x, y, z, q => { const old = q.M; q.M = old.clone().multiply(new q.T.Matrix4().makeRotationZ(rz)); draw(q); q.M = old; });
    DO[id] = { a: p.parts[p.parts.length - 1], x, y, z, rz };
  };
  const cam = (id, x, y, z, rx, ry, rz) => { const d = DO[id]; d.a.g.position.set(x, y, z); d.a.g.rotation.set(rx, ry, rz - d.rz); };
  // lần làm việc đầu tiên: nhớ trả đồ nghề và cả người về chỗ cũ trước mỗi dáng chung (đi, vẫy, nói)
  const lam = (id, f) => (v, t, n) => {
    if (!v.cat) { const p0 = v.pose, d = DO[id]; v.cat = true; v.pose = (a, s) => { d.a.g.position.set(d.x, d.y, d.z); d.a.g.rotation.set(0, 0, 0); v.g.position.x = v.g.position.z = 0; v.g.rotation.set(0, 0, 0); p0(a, s); }; v.pose('idle', t); }
    f(v, v.J, t, n);
  };
  // bỏ các tam giác nằm lọt hẳn trong các quả cầu (không ai thấy) cho nhẹ máy. E0: các quả cầu khung đã vẽ sẵn; bo(x, y, z): vùng của khung bị che kín nên bỏ hẳn; day: bỏ cả mặt úp xuống đất
  const gon = (p, E0, draw, bo, day) => {
    if (bo) { const I = [], v = i => bo(p.P[i * 3], p.P[i * 3 + 1], p.P[i * 3 + 2]); for (let t = 0; t < p.I.length; t += 3) if (!(v(p.I[t]) && v(p.I[t + 1]) && v(p.I[t + 2]))) I.push(p.I[t], p.I[t + 1], p.I[t + 2]); p.I = I; }
    const E = E0.slice(), ball = p.ball; p.ball = (x, y, z, r, c, o = {}) => { if (!o.rz && !o.rx) { const k = o.seg > 11 ? .96 : o.seg > 8 ? .92 : .87; E.push([x, y, z, r * k, r * (o.sy || 1) * k, r * (o.sz || 1) * k]); } return ball.call(p, x, y, z, r, c, o); };
    draw(p); delete p.ball; const P = p.P, I = [], kin = (x, y, z) => E.some(e => { const a = (x - e[0]) / e[3], b = (y - e[1]) / e[4], c = (z - e[2]) / e[5]; return a * a + b * b + c * c < 1; });
    const lot = (...v) => [0, 1, 2].map(k => v.reduce((n, i) => n + P[i * 3 + k], 0) / v.length), che = (...v) => kin(...lot(...v));
    for (let t = 0; t < p.I.length; t += 3) {
      const [a, b, c] = p.I.slice(t, t + 3), g = k => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]], [A, B, D] = [g(a), g(b), g(c)], nx = (B[1] - A[1]) * (D[2] - A[2]) - (B[2] - A[2]) * (D[1] - A[1]), ny = (B[2] - A[2]) * (D[0] - A[0]) - (B[0] - A[0]) * (D[2] - A[2]), nz = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]);
      if ((day && ny < -.8 * hyp(nx, ny, nz)) || (che(a) && che(b) && che(c) && che(a, b) && che(b, c) && che(a, c) && che(a, b, c))) continue; I.push(a, b, c);
    }
    p.I = I;
  };
  const DAU = [[0, .56, 0, .605, .57, .605]];
  // miệng cười
  const cuoi = (p, y, z, r) => p.raw(new p.T.TorusGeometry(1, .2, 3, 6, PI), 0, y, z, r, r * .8, r, '#a8343f', { rz: PI, flat: 1 });
  // đưa tay (s = -1 phải, 1 trái) về phía điểm (x, y, z) tính theo thân người
  const tay = (J, s, x, y, z) => { const a = s < 0 ? J.armR : J.armL, dx = x - s * .46, dy = y - 1.42, l = hyp(dx, dy, z) || 1; a.rotation.z = Math.asin(dx / l); a.rotation.x = Math.atan2(-z, -dy); };
  const dau = (J, x, y, z) => J.head.rotation.set(x, y, z);

  // ================= 1. Bạn Cánh Cụt Trượt Chân
  const NAVY = '#33436b', ORANGE = '#ff9a2e', A1 = 'nicecream1';
  const lau = (J, t, k = 1) => { const s = sin(t * 3.2) * k; cam(A1, .42 * s, .03, .98, -.2, 0, .27 * s); tay(J, -1, .08 * s, 1.38, .7); tay(J, 1, .1 * s, 1.08, .76); J.body.rotation.y = s * .12; dau(J, .02, s * .22, s * .06); };
  C.npc({
    id: A1, name: 'Bạn Cánh Cụt Trượt Chân', block: 'icecream', at: [-.8, -5.9], face: 2.2, face2: '🐧', areas: ['kn', 'tv'],
    hello: ['Hi hi, tớ lại té rồi! May mà có cái gối!', 'Kem chảy ở đâu, tớ trượt tới lau ở đó!', 'Sàn đâu có trơn, tại chân tớ thích trượt!', 'Cô Cừu Mây Trắng thấy nắng là chạy mất tiêu!', 'Vũng kem hồng của cây kem khổng lồ, tớ lau hoài không hết!'],
    helloEn: [C.EN('Oops! I slipped again!'), C.EN('My pillow is so soft!'), C.EN('I mop up the ice cream!'), C.EN('Slide with me! Whee!')],
    look: {
      kind: 'duck', color: NAVY, top: NAVY, bottom: NAVY, sleeve: NAVY, shoes: ORANGE, s: .88,
      extraBody: p0 => gon(p0, [], p => {
        p.ball(0, .9, -.02, .6, NAVY, { seg: 13, sy: 1.02 }); p.ball(0, .84, .25, .44, WHITE, { seg: 12, sy: 1.1 });
        // gối vàng buộc sau mông
        p.ring(0, .66, 0, .6, .05, '#e8573f', { rx: PI / 2, seg: 14 }); p.soft(0, .3, -.72, 1.05, .72, .4, GOLD, { b: .17 });
        for (const [x, y] of [[-.28, .5], [.28, .5], [0, .68], [-.28, .84], [.28, .84]]) p.box(x, y - .05, -.92, .1, .1, .03, '#e8573f', { flat: 1 });
        // cây lau sàn lớn
        deo(A1, p, -.8, 2.3, -.72, -2.45, q => {
          q.cyl(0, .3, 0, .05, 1.16, '#4fc3ee', { seg: 6 }); q.ball(0, 1.48, 0, .085, GOLD, { seg: 6 }); q.cyl(0, .27, 0, .2, .16, '#e8573f', { seg: 8, r2: .1 });
          for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; q.cyl(sin(a) * .25, 0, cos(a) * .25, .125, .36, i % 2 ? '#ffb3cf' : WHITE, { seg: 4, r2: .07, rx: -cos(a) * .4, rz: sin(a) * .4 }); } q.cyl(0, 0, 0, .18, .32, WHITE, { seg: 6 });
        });
      }, () => true),
      extraHead: p0 => gon(p0, DAU, p => {
        for (const s of [-1, 1]) { p.ball(s * .18, .51, .2, .38, WHITE, { seg: 10, sz: 1.06 }); p.ball(s * .4, .38, .47, .1, '#ff9fb2', { seg: 7, sz: .5 }); }
        p.cyl(0, .5, .56, .17, .36, ORANGE, { seg: 9, rx: PI / 2, r2: .02 });                                             // mỏ nhọn
        p.ball(0, .27, .5, .2, '#a8343f', { seg: 8, sy: .62, sz: .8 }); p.ball(0, .21, .59, .1, '#ff8fa3', { seg: 6, sy: .55 });   // miệng cười toe
        // mũ len
        p.ball(0, .9, -.03, .58, '#4fc3ee', { seg: 12, sy: .55 }); p.cyl(0, .8, -.03, .63, .17, WHITE, { seg: 14, r2: .6 }); p.ball(0, 1.24, -.03, .17, WHITE, { seg: 7 });
      }, (x, y) => y > .93),
    },
    viec: [
      { at: [-.8, -5.9], face: 2.2, s: 14, bong: '🧹', anim: lam(A1, (v, J, t) => lau(J, t)) },
      // vừa lau vừa trượt chân: bịch xuống gối, cười, rồi đứng dậy
      { at: [5, -3.6], face: .15, s: 16, bong: '🙃', anim: lam(A1, (v, J, t) => {
        const u = t % 5.6, k = seg(u, 1.8, 2.25) * (1 - seg(u, 4.5, 5.2)), b = u > 2.25 && u < 4.5 ? Math.abs(sin((u - 2.25) * 5)) * Math.exp(-(u - 2.25) * 2) * .25 : 0;
        lau(J, t, 1 - k); if (k > .02) { cam(A1, 1.47 * k, .03 + .5 * k, .98 - .27 * k, -.2, 0, .6 * k); }
        v.g.rotation.x = -.95 * k; v.g.position.y = .42 * k + b + sin(k * PI) * .15; v.g.position.z = .5 * k;
        if (k > .4) { const w = sin(t * 13) * .12; tay(J, -1, -1.1, 1.75 + w, .4); tay(J, 1, .95, 1.35 - w, .6); dau(J, .3 + w * .6, 0, w); J.legL.rotation.x = -.45 + sin(t * 9) * .3; J.legR.rotation.x = -.45 - sin(t * 9) * .3; }
      }) },
      // nằm bụng trượt tới trượt lui
      { at: [12.3, 14.1], face: 0, s: 12, bong: '🧊', anim: lam(A1, (v, J, t) => {
        v.g.rotation.x = 1.36; v.g.position.y = .45; v.g.position.z = -.85 + sin(t * 1.9) * .5; const w = sin(t * 7) * .15;
        J.armL.rotation.x = J.armR.rotation.x = .5; J.armL.rotation.z = 1.15 + w; J.armR.rotation.z = -1.15 - w; dau(J, -1, 0, sin(t * 1.9) * .15); J.legL.rotation.x = .2 + w * 2; J.legR.rotation.x = .2 - w * 2;
      }) },
      { at: [-12, 9.2], face: .1, s: 13, bong: '🧽', anim: lam(A1, (v, J, t) => lau(J, t * 1.3)) },
    ],
  });

  // ================= 2. Cô Cừu Mây Trắng
  const WOOL = '#fffdf8', SKIN = '#f3c9ae', A2 = 'nicecream2';
  C.npc({
    id: A2, name: 'Cô Cừu Mây Trắng', block: 'icecream', at: [11.9, 5.5], face: -PI / 2 + .5, face2: '🐑', areas: ['kh', 'en'],
    hello: ['Ôi nóng quá! Con quạt cho cô một cái đi!', 'Cô mặc áo len cả ngày, muốn cởi mà không được!', 'Cô quạt cho cây kem khổng lồ khỏi chảy đấy!', 'Bạn Cánh Cụt vừa té cái bịch, mà vẫn cười toe!', 'Gấu Trúc cầm kem ba viên, cô đứng ké cho mát!'],
    helloEn: [C.EN('Phew! It is so hot!'), C.EN('Look at my big fan!'), C.EN('I am a fluffy sheep!'), C.EN('Ice cream keeps me cool!')],
    look: {
      kind: 'cow', color: SKIN, top: WOOL, bottom: WOOL, sleeve: WOOL, shoes: '#8a5f74', tail: false, s: 1.02,
      extraBody: p0 => gon(p0, [], p => {
        // áo len xù như mây
        p.ball(0, .95, 0, .56, WOOL, { seg: 9 });
        for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI; p.ball(sin(a) * .47, .68, cos(a) * .45, .27, i % 2 ? WOOL : '#f3eefb', { seg: 6 }); if (i % 2 || cos(a) > 0) p.ball(sin(a + .4) * .42, 1.06, cos(a + .4) * .4, .25, i % 2 ? '#f3eefb' : WOOL, { seg: 5 }); }
        // khăn quàng hồng
        p.ring(0, 1.46, .02, .43, .13, PINK, { rx: PI / 2, seg: 10 }); p.box(.2, .82, .6, .25, .62, .1, PINK, { rx: -.16 }); p.box(.2, .93, .61, .26, .09, .1, WHITE, { rx: -.16, flat: 1 }); p.box(.2, 1.09, .585, .26, .09, .1, WHITE, { rx: -.16, flat: 1 }); p.ball(.2, 1.44, .5, .15, '#ff5f98', { seg: 7 });
        for (let i = 0; i < 2; i++) p.box(.14 + i * .12, .72, .625, .08, .13, .06, '#ff5f98');
        // quạt xếp lớn
        deo(A2, p, .12, 1, -.84, -.85, q => {
          for (let i = 0; i < 7; i++) { const a = (i - 3) * .37, z = (i % 2) * .02; if (i % 2 === 0) q.box(-sin(a) * .1, cos(a) * .1, z, .1, .5, .035, WOOD, { rz: a }); q.box(-sin(a) * .48, cos(a) * .48, z, .4, .52, .035, i % 2 ? WHITE : PINK, { rz: a, flat: 1 }); q.box(-sin(a) * .95, cos(a) * .95, z, .42, .09, .05, '#ff5f98', { rz: a, flat: 1 }); }
          q.cyl(0, -.24, .01, .07, .42, WOOD, { seg: 6 }); q.ball(0, .1, .02, .1, GOLD, { seg: 6 });
        });
      }, () => true, true),
      extraHead: p0 => gon(p0, DAU, p => {
        for (const s of [-1, 1]) { p.ball(s * .76, .62, 0, .3, SKIN, { seg: 7, sy: .58, sz: .55, rz: -s * .3 }); p.ball(s * .79, .6, .1, .19, '#ff9fb2', { seg: 5, sy: .5, sz: .5, rz: -s * .3 }); for (const k of [0, 1]) p.box(s * (.29 + k * .05), .66 + k * -.03, .6, .1, .022, .03, INK, { rz: s * (.7 - k * .35) }); }
        cuoi(p, .33, .63, .11); p.ball(0, .62, -.2, .57, WOOL, { seg: 8 });
        // lông xù trên đầu, sau gáy
        for (const [x, y, z, r] of [[0, 1.08, .24, .27], [-.33, 1.02, .2, .25], [.33, 1.02, .2, .25], [-.5, .9, -.1, .25], [.5, .9, -.1, .25], [0, 1.16, -.1, .3], [-.3, 1.0, -.38, .28], [.3, 1.0, -.38, .28], [0, .72, -.52, .32], [-.42, .55, -.38, .27], [.42, .55, -.38, .27]]) p.ball(x, y, z, r, WOOL, { seg: z > .1 ? 6 : 5 });
        // túi đá chườm mát, giọt mồ hôi
        p.ball(0, 1.42, .02, .34, '#7fcdf7', { seg: 7, sy: .52 }); p.cyl(0, 1.54, .02, .12, .16, '#3f9fe0', { seg: 6 });
        p.ball(-.36, .84, .5, .06, '#6cc8ff', { seg: 6, sy: 1.6 });
      }, (x, y, z) => z < -.1 || y > 1 || Math.abs(x) > .6, true),
    },
    viec: [
      // tự quạt mặt, tay kia phẩy phẩy
      { at: [11.9, 5.5], face: -PI / 2 + .5, s: 14, bong: '🥵', anim: lam(A2, (v, J, t) => { const f = sin(t * 8); cam(A2, -1.06, 1.12, .42, 0, .55 + f * .5, .45); tay(J, -1, -1.06, 1.12, .42); tay(J, 1, .72, 1.5 + f * .08, .5); dau(J, -.1, -.28, .12 + sin(t * 1.5) * .06); }) },
      // hai tay quạt cho cây kem khổng lồ
      { at: [4.6, -6.6], face: -2.3, s: 16, bong: '💨', anim: lam(A2, (v, J, t) => { const f = sin(t * 5); cam(A2, 0, 1.2, .74, .62 + f * .5, 0, 0); tay(J, -1, -.05, 1.12, .72); tay(J, 1, .05, 1.12, .72); dau(J, -.22 + f * .06, 0, 0); v.g.position.y = Math.max(0, f) * .05; }) },
      // quạt cho mấy thùng kem trên quầy
      { at: [-9.2, -3.4], face: 2.95, s: 14, bong: '🍨', anim: lam(A2, (v, J, t) => { const f = sin(t * 6); cam(A2, -.5, 1.25, .66, .58 + f * .3, 0, .12); tay(J, -1, -.5, 1.22, .66); tay(J, 1, .3, .95, .6); dau(J, .12, sin(t * .9) * .4, .05); }) },
      // núp cạnh cây kem, ngước lên xua tay với ông mặt trời
      { at: [-12.8, -2.6], face: .5, s: 12, bong: '☀️', anim: lam(A2, (v, J, t) => { const f = sin(t * 4); cam(A2, -1.02, 1.0, .45, .1, .35 + f * .35, .5); tay(J, -1, -1.02, 1, .45); tay(J, 1, .92 + sin(t * 6) * .22, 2, .5); dau(J, -.3, sin(t * .8) * .3, .1); }) },
    ],
  });

  // ================= 3. Bạn Gấu Trúc Ba Viên
  const A3 = 'nicecream3', MINT = '#3dbb9b';
  C.npc({
    id: A3, name: 'Bạn Gấu Trúc Ba Viên', block: 'icecream', at: [11.9, 8.9], face: -PI / 2 + .6, face2: '🐼', areas: ['toan', 'rb'],
    hello: ['Một viên thì ít, hai viên thì thiếu, ba viên vừa xinh!', 'Dâu, vani, sô cô la, xếp hàng vào bụng tớ nào!', 'Tớ chỉ nếm thử thôi mà. Ủa, kem đâu hết rồi?', 'Cánh Cụt lau sàn, tớ lau mép. Ai cũng bận!', 'Cô Cừu quạt cho kem của tớ khỏi chảy, sướng ghê!'],
    helloEn: [C.EN('One, two, three scoops!'), C.EN('Yummy! My tummy is happy!'), C.EN('Oh no! It is melting!'), C.EN('My ice cream is tall!')],
    look: {
      kind: 'panda', top: MINT, bottom: '#2c8f78', sleeve: INK, shoes: INK, s: 1.1,
      extraBody: p0 => gon(p0, [], p => {
        p.ball(0, .9, .02, .6, MINT, { seg: 13, sy: .98 }); p.ball(0, .66, -.58, .14, INK, { seg: 5 });
        for (const s of [-1, 1]) p.ball(s * .46, 1.4, 0, .19, INK, { seg: 6 });
        // yếm ăn kem có ba chấm kem và vết dính
        p.ball(0, 1.0, .29, .41, WHITE, { seg: 10, sy: .9 }); p.ring(0, 1.48, .02, .38, .06, '#ff6f61', { rx: PI / 2, seg: 10 });
        [[-.2, '#ff8fb0'], [0, VANI], [.2, CHOCO]].forEach(([x, c]) => { p.ball(x, 1.09, .66, .09, c, { seg: 6, sz: .7 }); p.cone(x, 1.05, .67, .075, .2, WAFER, { seg: 4, rx: PI }); });
        // bao đeo cây kem sau lưng
        p.cyl(.3, .72, -.66, .27, .6, '#a5643a', { seg: 6, r2: .36, rz: -.26 });
        // cây kem ba viên khổng lồ
        deo(A3, p, .27, .7, -.68, -.26, q => {
          q.cyl(0, .84, 0, .34, .84, WAFER, { seg: 10, rx: PI, r2: .03, open: 1 }); q.cyl(0, .74, 0, .33, .16, WAFER2, { seg: 10, r2: .38, open: 1 });
          for (let i = 0; i < 5; i++) { const a = i * PI / 2.5; q.box(sin(a) * .2, .34, cos(a) * .2, .035, .42, .035, WAFER2, { ry: a, rz: .3, rx: .34 }); }
          for (const [y, r, c] of [[1.1, .4, '#ff8fb0'], [1.6, .36, VANI], [2.03, .32, CHOCO]]) { q.ball(0, y, 0, r, c, { seg: 8 }); q.cyl(0, y - r * .62, 0, r * 1.12, r * .4, c, { seg: 8, r2: r * .84, open: 1 }); }
          q.ball(0, 2.4, 0, .11, '#f2384f', { seg: 6 }); for (let i = 0; i < 3; i++) q.box(sin(i * 2.4) * .3, 1.72 + (i % 2) * .08, cos(i * 2.4) * .3, .1, .04, .04, ['#ff4f82', '#4db8f0', '#7ed957'][i % 3], { ry: i, rz: i });
        });
      }, () => true, true),
      extraHead: p0 => gon(p0, DAU, p => {
        cuoi(p, .33, .63, .11);
        // kem dính trên mép, trên mũi; nón ốc quế bé xíu trên đầu
        p.ball(.2, .3, .59, .065, '#ff8fb0', { seg: 5, sz: .6 }); p.ball(-.2, .34, .59, .05, CHOCO, { seg: 5, sz: .6 });
        p.cone(-.1, 1.06, .06, .25, .52, WAFER, { seg: 8, rz: .16, open: 1 }); p.cyl(-.1, 1.04, .06, .3, .1, '#ff8fb0', { seg: 8, rz: .16 });
      }, () => false, true),
    },
    viec: [
      // liếm kem, xoa bụng
      { at: [11.9, 8.9], face: -PI / 2 + .6, s: 15, bong: '🍦', anim: lam(A3, (v, J, t) => { const l = sin(t * 4); cam(A3, -.8, .62, .52, 0, .1, -.02); tay(J, -1, -.8, 1.2, .52); tay(J, 1, .14 + cos(t * 5) * .1, .92 + sin(t * 5) * .1, .74); dau(J, .06 + l * .13, -.62, .16); }) },
      // giơ cây kem lên khoe
      { at: [12.9, -2.8], face: -.25, s: 11, bong: '😋', anim: lam(A3, (v, J, t) => { const h = Math.abs(sin(t * 3.4)); cam(A3, -.98, .95 + h * .15, .3, 0, 0, .1 + sin(t * 3.4) * .05); tay(J, -1, -.98, 1.5 + h * .15, .3); tay(J, 1, .95, 2.05, .3); dau(J, -.12, -.2, sin(t * 3.4) * .12); v.g.position.y = h * .16; }) },
      // cây kem lung lay, giữ cho khỏi đổ
      { at: [-12.4, 12.3], face: .35, s: 13, bong: '😮', anim: lam(A3, (v, J, t) => { const w = sin(t * 2.3), q = sin(t * 9) * .04; cam(A3, -.84, .68, .55, 0, 0, .19 + w * .17 + q); tay(J, -1, -.84, 1.25, .55); tay(J, 1, 1.05, 1.5 - w * .4, .3); dau(J, 0, -.4, -.06 - w * .08); v.g.position.x = -w * .3; J.body.rotation.z = -w * .07; J.legL.rotation.z = Math.max(0, w) * .25; J.legR.rotation.z = -Math.max(0, -w) * .25; }) },
      // so kem của mình với cây kem khổng lồ
      { at: [-.6, -3.2], face: 2.76, s: 13, bong: '🤔', anim: lam(A3, (v, J, t) => { const u = seg(sin(t * 1.1), -.3, .3); cam(A3, .95, .8, .42, 0, 0, -.06); tay(J, 1, .95, 1.38, .42); tay(J, -1, -.75, 2.2 + sin(t * 5) * .05, .75); dau(J, -.38 + u * .3, -.3 + u * .85, -.1); }) },
    ],
  });
})();


// Người ở Thung Lũng Khủng Long: Bác Đô Đô Dẫn Đường (nhân vật chính, cờ dấu chân); Cô Tê Tê Phủi Xương (chổi, hay giật mình cuộn tròn), Bạn Kỳ Giông Bong Bóng (vòng thổi, nói thì thầm),
// Chú Thú Mỏ Vịt Đan Mũ (đan mũ len cho trứng, đếm nhầm hoài), Cậu Chuồn Chuồn Đo Đạc (thước dài, lúc nào cũng vội)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', KEM = '#fff3df';

  // ---------- cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const hinh = {}, B = (p, x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .115 ? [4, 2] : r < .2 ? [5, 3] : r < .34 ? [7, 4] : [9, 5]), k = a + '_' + b; return p.raw(hinh[k] || (hinh[k] = new p.T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); };
  const N = (p, x, y, z, r, h, c, seg, o = {}) => p.cone(x, y, z, r, h, c, { seg, open: true, ...o });
  const O = (p, x, y, z, r, h, c, seg, o = {}) => p.cyl(x, y, z, r, h, c, { seg, open: true, ...o });
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + (k / r).toFixed(2) + seg; return p.raw(hinh[id] || (hinh[id] = new p.T.TorusGeometry(1, k / r, 3, seg)), x, y, z, r, r, r, c, o); };
  const mat = (p, x, y, z, r) => { for (const s of [-1, 1]) { B(p, s * x, y, z, r, '#ffffff', { sz: .7, q: [6, 4] }); B(p, s * x * .97, y - .01, z + r * .45, r * .62, INK, { sz: .6, q: [5, 3] }); B(p, s * x + r * .2, y + r * .28, z + r * .82, r * .2, '#ffffff', { q: [4, 2], flat: 1 }); } };
  const cuoi = (p, y, z, w, c = '#a8434f') => { for (let i = 0; i < 5; i++) { const a = PI + (i + .5) * PI / 5; B(p, cos(a) * w, y + sin(a) * w * .5, z - abs(cos(a)) * w * .3, .035, c, { q: [4, 3] }); } };

  // ---------- dáng: tay chỉ về hướng (x, y, z) tính từ vai, z ra trước
  const aim = (j, x, y, z) => { j.rotation.x = Math.atan2(-z, -y); j.rotation.z = Math.asin(x / Math.hypot(x, y, z)); }, dau = (v, x, y, z) => { v.J.head.rotation.set(x, y, z); }, em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k);
  const lam = (v, x = 0) => { v.dangLam = true; v.g.rotation.x = x; };
  const co = (v, i, r) => { const d = v.doNghe && v.doNghe[i]; if (d) d.rotation.x = r; };                                  // xoay món đồ thứ i trong tay

  // ---------- đồ cầm tay (gắn vào bàn tay) và cánh. Vẽ quanh bàn tay: z ra trước khi tay buông
  const chan3 = (p, x, y, z, s, c) => { B(p, x, y, z, .13 * s, c, { sz: .3 }); for (const k of [-1, 0, 1]) B(p, x + k * .12 * s, y + (.2 - abs(k) * .04) * s, z, .055 * s, c, { sy: 1.8, sz: .5, rz: -k * .4 }); };
  const DO = {
    nkhunglong: { armR(p) { O(p, 0, 0, -.7, .045, 2.7, '#a8662f', 5, { rx: PI / 2 }); p.box(.42, -.03, 1.6, .8, .06, .56, '#ff7a6b'); for (const s of [-1, 1]) p.at(.4, s * .05 + (s > 0 ? 0 : 0), 1.5, 0, q => { B(q, 0, 0, 0, .13, KEM, { sy: .3 }); for (const k of [-1, 0, 1]) B(q, k * .12, 0, .2 - abs(k) * .04, .055, KEM, { sy: .4, sz: 1.8, ry: k * .4 }); }); B(p, 0, 0, 2.03, .09, '#ffd23f'); } },
    nkhunglong1: { armR(p) { O(p, 0, 0, -.12, .05, .55, '#ffcb45', 6, { rx: PI / 2 }); p.box(0, -.05, .5, .34, .1, .14, '#c9603f'); for (let i = -1; i <= 1; i++) O(p, i * .11, 0, .56, .06, .26, '#fff6e2', 4, { rx: PI / 2 }); }, armL(p) { O(p, 0, -.1, .1, .16, .22, '#5fb8f3', 8, { r2: .2 }); } },
    nkhunglong2: { armR(p) { O(p, 0, 0, -.1, .045, .7, '#a98be8', 5, { rx: PI / 2 }); vong(p, 0, 0, .86, .28, .05, '#ffcb45', 9, { rx: PI / 2 }); } },
    nkhunglong3: { armR(p) { O(p, 0, 0, -.15, .035, .85, '#ffcb45', 5, { rx: PI / 2 + .25 }); B(p, 0, .05, -.18, .07, '#ff5d5d'); }, armL(p) { O(p, 0, 0, -.15, .035, .8, '#ffcb45', 5, { rx: PI / 2 + .25 }); B(p, 0, .05, -.18, .07, '#ff5d5d'); O(p, 0, -.32, .3, .27, .26, '#ff8fb0', 9, { r2: .2 }); O(p, 0, -.38, .3, .29, .1, KEM, 9); } },
    nkhunglong4: { armR(p) { for (let i = 0; i < 6; i++) p.box(0, -.05, -.45 + i * .36, .16, .06, .37, i % 2 ? '#ffffff' : '#ff8a3d'); }, armL(p) { p.box(0, -.05, .1, .34, .06, .44, '#fffdf4'); p.box(0, -.07, .1, .4, .04, .5, '#4377c9'); } },
  };
  C.sys({
    id: 'dan_khunglong', lines: () => [],
    init() {
      const T = window.THREE, trong = (c, o) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: T.DoubleSide, depthWrite: false });
      for (const id in DO) { const n = C.who(id); if (!n) continue; const v = n.v; v.doNghe = []; for (const k in DO[id]) { const p = new C.Paint(); DO[id][k](p); const m = p.mesh(); m.position.y = -.72; v.J[k].add(m); v.doNghe.push(m); } }
      const a = C.who('nkhunglong2'); if (a) { const g = new T.SphereGeometry(1, 6, 4), L = ['#bfe9ff', '#ffc9e2', '#d8ccff'].map(c => trong(c, .6)); a.v.bb = L.map(q => { const m = new T.Mesh(g, q); m.visible = false; a.v.g.add(m); return m; }); }
      const b = C.who('nkhunglong4'); if (b) { const g = new T.CircleGeometry(1, 10).translate(1, 0, 0), q = trong('#c9f6ff', .7); b.v.canh = [[1, .95, .3], [-1, .95, .3], [1, .75, -.25], [-1, .75, -.25]].map(([s, l, r]) => { const m = new T.Mesh(g, q); m.position.set(s * .12, 1.3, -.42); m.scale.set(s * l, .24, 1); m.r0 = s * r; v_add(b.v, m); return m; }); }
    },
    tick(now) {
      for (const id in DO) { const n = C.who(id); if (!n) continue; const v = n.v; if (!v.dangLam) { v.g.rotation.x = 0; for (const d of v.doNghe || []) d.rotation.x = -.5; if (v.bb) for (const m of v.bb) m.visible = false; } if (v.canh && n.g.visible) v.canh.forEach((m, i) => { m.rotation.z = m.r0 + sin(now * 38 + i * 2) * .22; m.rotation.y = (i % 2 ? -1 : 1) * .35; }); v.dangLam = false; }
    },
  });
  const v_add = (v, m) => v.J.body.add(m);

  // ==================== Bác Đô Đô: chim đô đô mập, mỏ khoằm to, mũ thám hiểm
  C.npc({ id: 'nkhunglong', name: 'Bác Đô Đô Dẫn Đường', block: 'khunglong', at: [18.6, -10], face: .35, areas: ['kh', 'tv'], face2: '🦤',
    hello: ['Chào con! Bác Đô Đô biết mọi lối trong thung lũng này!', 'Khủng long ở đây hiền khô, chỉ mê gặm lá thôi.', 'Đi theo dấu chân ba ngón là không bao giờ lạc!'],
    helloEn: [EN('Hello! Welcome to Dino Valley!'), EN('The dinosaurs are very gentle.'), EN('Follow the big footprints!')],
    look: { kind: 'duck', color: '#9db4d6', top: '#c9a15a', bottom: '#7d6a3e', sleeve: '#9db4d6', shoes: '#ffb52e', s: 1.16,
      extraHead(p) {
        B(p, 0, .42, .62, .33, '#f7ead0', { sy: .72 }); B(p, 0, .46, .92, .25, '#ffcf6b', { sy: .85, sz: 1.2 }); N(p, 0, .5, 1.18, .19, .42, '#e8883c', 8, { rx: PI - .45 }); B(p, 0, .25, .78, .19, '#f0a94a', { sy: .4, sz: 1.3 }); for (const s of [-1, 1]) { B(p, s * .1, .58, 1.1, .03, '#8a5a34', { q: [4, 2] }); B(p, s * .42, .36, .48, .1, '#ff9fb2', { sz: .5 }); }
        mat(p, .27, .72, .47, .17); for (const s of [-1, 1]) B(p, s * .27, .92, .5, .11, '#ffffff', { sy: .35, rz: -s * .25 });
        O(p, 0, .93, 0, .86, .07, '#e8cf94', 13, { r2: .8 }); p.cyl(0, .92, 0, .84, .03, '#d9bd7c', { seg: 13 }); B(p, 0, .97, 0, .57, '#f3dfae', { sy: .75 }); O(p, 0, .98, 0, .59, .13, '#ff7a6b', 12, { r2: .55 }); B(p, 0, 1.42, 0, .08, '#ff7a6b'); B(p, .5, 1.25, -.1, .13, '#4fae58', { sy: 2.6, sz: .4, rz: -.4 }); B(p, .62, 1.18, -.15, .1, '#97d968', { sy: 2.4, sz: .4, rz: -.75 });
      },
      extraBody(p) {
        B(p, 0, .82, .2, .52, '#dfe9f7', { sy: .9, sz: .75 }); for (const s of [-1, 1]) { p.box(s * .36, .62, .42, .2, 0.62, .12, '#c9a15a', { ry: s * .6 }); p.box(s * .4, .74, .5, .2, .18, .08, '#a8823f', { ry: s * .6 }); }
        p.box(0, .68, -.6, .72, .72, .38, '#8a5a34'); p.box(0, 1.05, -.81, .74, .3, .05, '#a8703f'); O(p, 0, 1.44, -.6, .13, .95, '#f7ead0', 7, { rz: PI / 2, }); for (const [x, y, r] of [[0, .5, .2], [-.18, .42, .16], [.18, .42, .16]]) B(p, x, y, -.86, r, '#ffffff');
        for (const s of [-1, 1]) O(p, s * .26, .75, .38, .045, .75, '#6b4a35', 4, { rx: -.2 }); vong(p, 0, 1.38, .06, .34, .07, '#ff7a6b', 9, { rx: PI / 2 }); B(p, 0, 1.3, .46, .1, '#ff7a6b'); p.cyl(0, 1.02, .6, .13, .06, '#ffd23f', { seg: 9, rx: PI / 2 }); B(p, 0, 1.02, .66, .07, '#5fb8f3', { sz: .4 });
      } } });

  // ==================== Cô Tê Tê: vảy nâu xếp lớp từ trán tới đuôi, áo xanh ngọc, thắt lưng đồ nghề
  const quet = (v, t) => { lam(v, .16); const u = sin(t * 8), w = sin(t * .8); aim(v.J.armR, .04 + u * .22, -.3 + w * .16, .75); aim(v.J.armL, -.12, -.55, .4); dau(v, .2, w * .16, u * .02); co(v, 0, .25); co(v, 1, 0); };
  const thoiBui = (v, t) => { lam(v, .1); const k = (t * .38) % 1, u = k < .45 ? sin(k / .45 * PI / 2) : Math.max(0, 1 - (k - .45) * 4); aim(v.J.armL, .1, -.02, .7); aim(v.J.armR, .25, -.5, .4); dau(v, .12 - u * .3, .08, 0); v.J.body.scale.x = v.J.body.scale.z = 1 + u * .09; co(v, 0, -.4); co(v, 1, .8); };
  const cuon = (v, t) => { const k = (t * .16) % 1, u = k < .45 ? 0 : k < .5 ? (k - .45) * 20 : k < .85 ? 1 : k < .92 ? (.92 - k) / .07 : 0; lam(v, .12 + u * .6); const J = v.J; v.g.position.y = -.12 * u + (u > .9 ? sin(t * 26) * .015 : 0); J.legL.rotation.x = J.legR.rotation.x = -1.5 * u; aim(J.armL, em(-.05, -.35, u), em(-.5, .5, u), .6); aim(J.armR, em(.05 + sin(t * 8) * .2 * (1 - u), .35, u), em(-.3, .5, u), .7); dau(v, em(.15, .5, u), 0, u > .9 ? sin(t * 26) * .03 : 0); co(v, 0, 0); co(v, 1, 0); };      // đang quét thì giật mình, cuộn tròn run run, rồi hé ra
  const reo = (v, t) => { lam(v); const u = abs(sin(t * 4)); aim(v.J.armR, .35, .8, .3); aim(v.J.armL, -.2, -.4, .6); dau(v, -.12, sin(t * 2) * .25, sin(t * 4) * .08); v.g.position.y = u * .2; co(v, 0, .3); co(v, 1, 0); };
  C.npc({ id: 'nkhunglong1', name: 'Cô Tê Tê Phủi Xương', block: 'khunglong', at: [-51, -13], face: -2.2, areas: ['kh', 'kn'], face2: '🦴',
    hello: ['Ôi giật cả mình! À, là con, cô không cuộn tròn nữa đâu.', 'Cô phủi xương nhẹ như ru em bé ngủ ấy.', 'Bộ xương to này ngày xưa cao hơn cả ngôi nhà!', 'Núi lửa ợ một cái là cô cuộn lại thành quả bóng!', 'Cậu Chuồn Chuồn đo cái đuôi xương dài tới mỏi tay luôn.'],
    helloEn: [EN('Oh! You surprised me!'), EN('I brush the old bones.'), EN('This bone is so big!'), EN('I can roll like a ball!')],
    viec: [{ at: [-51, -13], face: -1.9, s: 15, bong: '🦴', anim: quet }, { at: [-53.3, -6.6], face: -.45, s: 11, bong: '🐚', anim: thoiBui }, { at: [-31.9, -13.9], face: PI, s: 14, bong: '😳', anim: cuon }, { at: [-57.4, -19.6], face: -.78, s: 10, bong: '🎉', anim: reo }],
    look: { kind: 'duck', color: '#f0d2ad', top: '#2fa89a', bottom: '#8a5a34', shoes: '#6b4a35', s: 1,
      extraHead(p) {
        B(p, 0, .43, .58, .3, '#f0d2ad', { sy: .78, sz: 1.2 }); B(p, 0, .42, .88, .19, '#f5dfc2', { sy: .85, sz: 1.3 }); B(p, 0, .47, 1.11, .09, INK); mat(p, .27, .68, .46, .15); cuoi(p, .33, .98, .11); for (const s of [-1, 1]) { B(p, s * .4, .4, .46, .1, '#ff9fb2', { sz: .5 }); B(p, s * .6, .5, .02, .14, '#f0d2ad', { q: [4, 2], sz: .5 }); }
        B(p, 0, .66, -.12, .62, '#a8643c', { sy: .92 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - (j === 0 ? 2 : 0); i++) { const n = 6 - (j === 0 ? 2 : 0), a = (i / (n - 1) - .5) * (j === 0 ? 1.5 : 2.6), b = .95 - j * .62, x = sin(a) * cos(b * .5) * .56, y = .72 + sin(PI / 2 - j * .62) * .55, z = .16 - j * .26 - abs(a) * .06; B(p, x * (j === 0 ? .8 : 1.05), y, z, .2, (i + j) % 2 ? '#c98350' : '#8f5230', { q: [4, 2], sy: 1.3, sz: .5, rx: -.5 - j * .45, rz: -a * .4 }); }
        vong(p, 0, .84, .02, .6, .05, '#ff7a6b', 11, { rx: PI / 2 - .35 }); for (const s of [-1, 1]) { vong(p, s * .2, 1.02, .5, .15, .04, '#ffcb45', 7, { rx: -.5 }); B(p, s * .2, 1.02, .49, .13, '#bfeaff', { q: [5, 2], sz: .3, rx: -.5 }); }
      },
      extraBody(p) {
        O(p, 0, .42, 0, .62, .42, '#2fa89a', 11, { r2: .5 }); O(p, 0, .82, 0, .505, .13, '#8a5a34', 11, { r2: .49 }); p.box(0, .82, .49, .17, .15, .06, '#ffcb45'); for (const s of [-1, 1]) p.box(s * .36, .66, .38, .22, .24, .12, '#a8703f', { ry: s * .7 }); B(p, 0, 1.12, .24, .28, KEM, { sy: .9, sz: .7 }); for (const s of [-1, 1]) p.box(s * .16, 1.2, .4, .22, .16, .06, '#ffffff', { rz: s * .5 });
        for (let i = 0; i < 5; i++) { const u = i / 4, r = .34 - u * .22, y = .62 - u * .32, z = -.42 - i * .28; B(p, 0, y, z, r, i % 2 ? '#c98350' : '#a8643c', { sy: .75, q: [6, 3] }); N(p, 0, y + r * .5, z, .13, .26, '#8f5230', 4, { rx: -1.9 }); }
      } } });

  // ==================== Bạn Kỳ Giông: hồng, mang xoè như lông vũ, áo phao xanh, thổi bong bóng
  const bay = (v, t, tu) => { if (v.bb) v.bb.forEach((m, i) => { const u = (t * .32 + i / 3) % 1; m.visible = tu; m.position.set(-.15 + sin(u * 6 + i * 2) * .28, 1.75 + u * 1.7, 1.05 + u * 1.5); m.scale.setScalar(.1 + Math.min(1, u * 4) * (.14 + i * .05)); }); };
  const thoi = (v, t) => { lam(v); const u = nhip(t, 2); aim(v.J.armR, -.36, .3, .55); aim(v.J.armL, -.2, -.5, .5); dau(v, -.1 - u * .08, sin(t * .7) * .2, 0); v.J.body.scale.x = v.J.body.scale.z = 1 + u * .06; co(v, 0, 1.1); bay(v, t, true); };
  const khuay = (v, t) => { lam(v, .22); aim(v.J.armR, .02 + cos(t * 3.4) * .2, -.55, .55 + sin(t * 3.4) * .14); aim(v.J.armL, -.25, -.55, .35); dau(v, .22, cos(t * 3.4) * .1, sin(t * 1.1) * .07); co(v, 0, -.3); bay(v, t, false); };
  const ngua = (v, t) => { lam(v); const k = sin(t * 1.6); aim(v.J.armL, .55, .7 + k * .12, .25); aim(v.J.armR, -.55, .7 - k * .12, .25); dau(v, -.3, k * .18, k * .1); v.J.body.rotation.z = k * .08; v.g.position.y = Math.max(0, sin(t * 3.2)) * .1; co(v, 0, 0); bay(v, t, false); };
  C.npc({ id: 'nkhunglong2', name: 'Bạn Kỳ Giông Bong Bóng', block: 'khunglong', at: [28.2, -49], face: 1.1, areas: ['en', 'rb'], face2: '🫧',
    hello: ['Suỵt… nói khẽ thôi, bong bóng của tớ hay vỡ lắm.', 'Bùn hồng này ấm ơi là ấm, sôi ục ục kìa.', 'Tớ thổi được bong bóng to bằng quả trứng khổng lồ!', 'Núi lửa ở đây không phun lửa, chỉ phun bong bóng thôi.', 'Tớ tặng Cô Tê Tê một quả, cô ấy cuộn tròn luôn!'],
    helloEn: [EN('Shh! My bubbles are sleepy.'), EN('Pop! Oh no! One more!'), EN('Look at the big volcano!'), EN('Bubbles, bubbles, up you go!')],
    viec: [{ at: [28.2, -49], face: 1.05, s: 13, bong: '🥣', anim: khuay }, { at: [28.4, -55.6], face: -.7, s: 16, bong: '🫧', anim: thoi }, { at: [28.8, -66.4], face: 1.5, s: 11, bong: '🌋', anim: ngua }, { at: [27.4, -76], face: -.6, s: 14, bong: '🫧', anim: thoi }],
    look: { kind: 'duck', color: '#ffb8cd', top: '#5fc4e8', bottom: '#4a8fd6', sleeve: '#ffb8cd', shoes: '#ffcb45', s: .92,
      extraHead(p) {
        B(p, 0, .5, .1, .68, '#ffb8cd', { sy: .8, sz: .92, q: [9, 5] }); B(p, 0, .42, .56, .42, '#ffd3e0', { sy: .62, sz: .85 }); mat(p, .36, .68, .56, .15); for (let i = 0; i < 5; i++) { const u = (i - 2) / 2; B(p, u * .3, .33 + u * u * .1, .88 - u * u * .1, .035, '#c94f75', { q: [4, 3] }); } for (const s of [-1, 1]) B(p, s * .48, .44, .56, .11, '#ff8fb0', { sz: .5 });
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = .75 - i * .62; O(p, s * .55, .62 - i * .12, -.08, .07, .62, '#ff7fa3', 4, { rz: -s * (PI / 2 - a), r2: .035 }); for (let k = 0; k < 3; k++) { const d = .22 + k * .19, x = s * (.55 + cos(a) * d), y = .62 - i * .12 + sin(a) * d; B(p, x, y, -.08, .13 - k * .015, k % 2 ? '#ff5f8f' : '#f0487c', { q: [4, 2], sy: 1.6, sz: .5, rz: s * a }); } }
        B(p, 0, 1.02, .1, .2, '#ffcb45', { sy: .5, q: [6, 3] }); B(p, 0, 1.14, .1, .1, '#ff7a6b');
      },
      extraBody(p) {
        for (const [y, r] of [[.72, .56], [.96, .53], [1.18, .47]]) vong(p, 0, y, 0, r - .1, .12, y > .9 && y < 1 ? '#ffffff' : '#ff8a5c', 8, { rx: PI / 2 }); p.box(0, .62, .5, .08, .68, .1, '#ffcb45');
        O(p, .46, .5, .3, .15, .34, '#a98be8', 8); O(p, .46, .84, .3, .09, .08, '#ffffff', 6); for (let i = 0; i < 5; i++) B(p, 0, .55 - i * .06, -.5 - i * .2, .2 - i * .025, '#ffb8cd', { sx: .5, sy: 1.5, q: [4, 3] }); B(p, 0, .72, -.95, .3, '#ff8fb0', { sx: .15, sy: .8, sz: 1.5, q: [5, 3] });
      } } });

  // ==================== Chú Thú Mỏ Vịt: mỏ dẹt xanh đá, đuôi mái chèo, áo len vàng, đan mũ cho trứng
  const dan = (v, t) => { lam(v); const u = sin(t * 9); aim(v.J.armR, -.32, -.34 + u * .1, .7); aim(v.J.armL, .3, -.36 - u * .1, .7); dau(v, .2, sin(t * .6) * .1, sin(t * 1.4) * .05); v.J.legR.rotation.x = -Math.max(0, sin(t * 4.5)) * .2; co(v, 0, .35 + u * .25); co(v, 1, .35 - u * .25); };
  const apTai = (v, t) => { lam(v, .14); const u = sin(t * 1.2); aim(v.J.armL, .4, .42, .3); aim(v.J.armR, .25, .05, .75); dau(v, .05, .75, .24 + u * .05); const g = (t * .25) % 1; if (g > .7) v.J.head.rotation.x += abs(sin(t * 7)) * .12; co(v, 0, -.6); co(v, 1, -1); };                      // áp tai nghe trứng cựa, thỉnh thoảng gật đầu
  const dem = (v, t) => { lam(v); const k = Math.floor(t * 1.1) % 5, u = sin((t * 1.1 % 1) * PI); if (k === 4) { aim(v.J.armR, .1, .75, .1); dau(v, .05, sin(t * 7) * .22, .15); } else { aim(v.J.armR, .45 - k * .3, -.05 + u * .16, .85); dau(v, .02 + u * .1, .4 - k * .26, 0); } aim(v.J.armL, -.2, -.5, .5); co(v, 0, .1); co(v, 1, -.3); };       // chỉ đếm từng quả, tới quả thứ tư thì gãi đầu
  C.npc({ id: 'nkhunglong3', name: 'Chú Thú Mỏ Vịt Đan Mũ', block: 'khunglong', at: [38.2, -26.4], face: 1.7, areas: ['toan', 'so'], face2: '🧶',
    hello: ['Chào con! Chú đang đan mũ len cho mấy quả trứng.', 'Một, hai, ba… ơ, chú đếm tới đâu rồi nhỉ?', 'Suỵt! Con nghe không? Trong trứng có tiếng gõ cốc cốc!', 'Có quả trứng nghịch lắm, cứ trốn chú ra bãi cỏ nhảy!', 'Bạn Kỳ Giông tặng chú bong bóng, chú đan mũ tặng lại!'],
    helloEn: [EN('Hello! I knit tiny hats!'), EN('One, two, three… oops!'), EN('Listen! Knock, knock, knock!'), EN('Good night, little eggs.')],
    viec: [{ at: [38.2, -26.4], face: 1.7, s: 14, bong: '👂', anim: apTai }, { at: [47.4, -17.3], face: PI + .3, s: 14, bong: '🥚', anim: dem }, { at: [35, -12.6], face: .1, s: 16, bong: '🧶', anim: dan }, { at: [59.2, -22.6], face: -1.8, s: 12, bong: '🥚', anim: dem }],
    look: { kind: 'duck', color: '#8f6242', top: '#f2b134', bottom: '#8f6242', shoes: '#4c5a78', s: 1.08,
      extraHead(p) {
        B(p, 0, .44, .5, .36, '#a9785a', { sy: .7 }); B(p, 0, .43, .84, .37, '#5b6c92', { sy: .27, sz: 1.15, q: [9, 4] }); B(p, 0, .33, .8, .33, '#7f90b5', { sy: .22, sz: 1.1, q: [8, 4] }); for (const s of [-1, 1]) { B(p, s * .1, .53, 1.08, .035, INK, { q: [4, 2] }); B(p, s * .42, .42, .46, .1, '#ff9fb2', { sz: .5 }); } mat(p, .23, .74, .47, .16);
        for (const s of [-1, 1]) vong(p, s * .23, .74, .6, .2, .028, '#3b3f58', 8); p.box(0, .73, .62, .1, .035, .03, '#3b3f58');
        B(p, 0, .84, -.04, .62, '#6cc5b0', { sy: .72, q: [9, 5] }); O(p, 0, .86, -.04, .66, .2, KEM, 14, { r2: .62 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; B(p, sin(a) * .55, 1.13, -.04 + cos(a) * .55, .07, i % 2 ? '#ff8fb0' : '#ffffff', { q: [4, 2] }); } B(p, 0, 1.38, -.04, .2, '#ff8fb0', { q: [6, 4] });
      },
      extraBody(p) {
        O(p, 0, .55, 0, .56, .5, '#f2b134', 14, { r2: .47 }); for (const [y, c] of [[.66, '#ff7a6b'], [.86, KEM], [1.06, '#ff7a6b']]) O(p, 0, y, 0, .555 - (y - .55) * .2, .08, c, 14, { r2: .54 - (y - .55) * .2 }); vong(p, 0, 1.4, .02, .3, .09, KEM, 8, { rx: PI / 2 });
        B(p, 0, .5, -.95, .36, '#6f4a30', { sy: .28, sz: 1.75, rx: .25 }); for (let i = 0; i < 3; i++) p.box(0, .6 - i * .06, -.7 - i * .25, .5 - i * .05, .04, .05, '#54361f', { rx: .25 });
        B(p, -.46, .62, .34, .26, '#ff8fb0', { q: [7, 4] }); for (const a of [.4]) vong(p, -.46, .62, .34, .255, .025, '#f0588f', 7, { ry: a, rx: a }); p.box(.18, .45, .52, .5, .42, .1, '#5b8f7a', { rx: -.15 }); B(p, .18, .9, .54, .15, '#fff0cf', { sy: 1.3 }); B(p, .24, .96, .66, .04, '#ff7a6b', { q: [4, 2] });
      } } });

  // ==================== Cậu Chuồn Chuồn: mắt to tím, bốn cánh rung, đuôi khoanh vàng xanh, thước dài
  const doDai = (v, t) => { lam(v, .06); const k = (t * .3) % 1, u = k < .6 ? 0 : sin((k - .6) / .4 * PI); aim(v.J.armR, .15, -.1 + sin(t * 1.8) * .3 * (1 - u), .85); aim(v.J.armL, em(-.3, .1, u), em(-.45, -.1, u), .55); dau(v, u > .3 ? .22 : .02, sin(t * 1.8) * .16 * (1 - u), 0); co(v, 0, .1); co(v, 1, .9); };
  const bayDo = (v, t) => { lam(v, .16); const J = v.J; v.g.position.y = .75 + sin(t * 3) * .14; J.legL.rotation.x = .5 + sin(t * 4) * .12; J.legR.rotation.x = .5 - sin(t * 4) * .12; aim(J.armR, .1 + sin(t * 1.3) * .3, -.35, .8); aim(J.armL, -.2, -.4, .6); dau(v, .1, sin(t * 1.3) * .3, 0); co(v, 0, 0); co(v, 1, .7); };       // bay lơ lửng mà đo
  const ghi = (v, t) => { lam(v); aim(v.J.armL, .12, -.18, .7); aim(v.J.armR, -.22 + sin(t * 11) * .05, -.2, .66); dau(v, .24, sin(t * 11) * .03, 0); v.J.legR.rotation.x = -Math.max(0, sin(t * 10)) * .3; co(v, 0, -1.2); co(v, 1, 1); };            // ghi sổ, chân nhịp sốt ruột
  C.npc({ id: 'nkhunglong4', name: 'Cậu Chuồn Chuồn Đo Đạc', block: 'khunglong', at: [-30.4, 10.8], face: -1.2, areas: ['toan', 've'], face2: '📏',
    hello: ['Vù vù! Tớ đang vội, còn bao nhiêu thứ phải đo!', 'Cổ bạn Cổ Cong dài bằng mười cái thước của tớ đó!', 'Tớ đo cái hồ xong rồi, giờ đo tới con suối.', 'Ngày xưa, chuồn chuồn họ nhà tớ to như con chim!', 'Chú Mỏ Vịt nhờ tớ đo đầu trứng để đan mũ.'],
    helloEn: [EN('Buzz! I am so busy!'), EN('How long is it?'), EN('Wow! A very long neck!'), EN('Zoom! Catch me!')],
    viec: [{ at: [-30.4, 10.8], face: -1.3, s: 13, bong: '📏', anim: doDai }, { at: [-29, 25.6], face: -1.9, s: 12, bong: '📝', anim: ghi }, { at: [-34.6, 44.6], face: 1.1, s: 12, bong: '📏', anim: bayDo }, { at: [-46, 43.6], face: -.8, s: 12, bong: '🌼', anim: bayDo }],
    look: { kind: 'duck', color: '#43c6bd', top: '#ff9f43', bottom: '#2d7f9e', sleeve: '#43c6bd', shoes: '#2d5f8a', s: .96,
      extraHead(p) {
        B(p, 0, .4, .56, .33, '#c4f3e6', { sy: .62, sz: 1.05 }); cuoi(p, .4, .9, .13); for (const s of [-1, 1]) { B(p, s * .4, .74, .2, .42, '#8a5fe0', { sy: 1.08, sz: .95 }); B(p, s * .37, .76, .52, .17, INK, { sz: .55, sy: 1.15 }); B(p, s * .37 + .06, .85, .62, .06, '#ffffff', { flat: 1 }); B(p, s * .52, 1, .42, .09, '#d9c4ff', { sz: .4, flat: 1 }); B(p, s * .3, .38, .72, .08, '#ff9fb2', { sz: .5 }); O(p, s * .12, 1.1, .1, .025, .5, '#2d5f8a', 4, { rz: -s * .45 }); B(p, s * .35, 1.57, .1, .07, '#ffcb45'); }
        O(p, 0, .97, -.08, .4, .16, '#4377c9', 11, { r2: .3 }); p.cyl(0, 1.12, -.08, .3, .05, '#4377c9', { seg: 11 }); B(p, 0, 1.2, -.08, .07, '#ffcb45');
      },
      extraBody(p) {
        for (const s of [-1, 1]) p.box(s * .3, .66, .4, .26, .66, .1, '#ff8420', { ry: s * .6 }); for (const s of [-1, 1]) p.box(s * .33, .9, .47, .22, .06, .05, '#fff7b0', { ry: s * .6, flat: 1 }); B(p, 0, 1.02, .2, .3, '#c4f3e6', { sz: .8 });
        for (let i = 0; i < 8; i++) { const y = .72 - i * .012 + i * i * .009, z = -.42 - i * .19; B(p, 0, y, z, .19 - i * .009, i % 2 ? '#ffcb45' : '#2fa8a0', { sz: .75, q: [7, 4] }); }
        O(p, -.3, .75, .38, .03, .8, '#6b4a35', 4, { rz: -.55, rx: -.2 }); p.box(.46, .42, .2, .16, .34, .42, '#8a5a34'); for (let i = 0; i < 2; i++) O(p, .46, .74, .1 + i * .18, .05, .34, i ? '#fff6e2' : '#ff8fb0', 5);
      } } });
})();


// Năm nhân vật Làng Quê: Cụ Cóc Gọi Mưa (khăn đóng, áo dài, quạt mo), Cô Cò Cấy Lúa (nón lá, gùi mạ), Bạn Dế Thổi Sáo (càng to, sáo trúc), Bà Tằm Dệt Lụa (kén trên đầu, khăn lụa), Bạn Dơi Sợ Nắng (kính râm, mũ lá chuối)
(function () {
  const C = window.G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', TRE = '#a9b957', TRE2 = '#d9b566';
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k);
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const kho = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .06 ? [4, 2] : r < .1 ? [5, 3] : r < .22 ? [6, 4] : r < .35 ? [8, 5] : [10, 6]), k = a + '_' + b, g = kho[k] || (kho[k] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = `v${r}_${k}_${seg}`, g = kho[id] || (kho[id] = new p.T.TorusGeometry(r, k, 4, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };
  // đầu nhẹ thay cho đầu mặc định của người: cùng cỡ, cùng chỗ, mắt có hai kiểu
  const dau = (p, da, mat = 1) => { p.P.length = p.N.length = p.K.length = p.I.length = 0; nhe(p); p.ball(0, .56, 0, .62, da, { q: [14, 9], sy: .94 }); if (mat) for (const s of [-1, 1]) { p.ball(s * .22, .61, .6, .085, INK, { q: [6, 4] }); p.ball(s * .245, .64, .675, .03, '#ffffff', { q: [4, 2] }); } };
  // thanh tròn nối hai điểm
  const que = (p, a, b, r, c, r2) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; return p.cyl(a[0], a[1], a[2], r, L, c, { seg: r > .1 ? 6 : 4, open: true, r2: r2 == null ? r : r2, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  // tấm mỏng nhiều góc, thấy được cả hai mặt
  const tam = (p, P, c, o = {}) => { const n = P.length, g = new p.T.BufferGeometry(), I = []; for (let i = 1; i < n - 1; i++) I.push(0, i, i + 1, n, n + i + 1, n + i); const u = P[1].map((v, k) => v - P[0][k]), w = P[2].map((v, k) => v - P[0][k]), N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; g.setAttribute('position', new p.T.Float32BufferAttribute([...P, ...P].flat(), 3)); g.setAttribute('normal', new p.T.Float32BufferAttribute([...P.flatMap(() => N), ...P.flatMap(() => N.map(v => -v))], 3)); g.setIndex(I); return p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1, ...o }); };

  // ---------- Cụ Cóc Gọi Mưa, trưởng làng, đứng đón khách cạnh sân
  const COC = '#b58a55', COC2 = '#8c6538', AO = '#2f5fa8', VANG = '#f6c945';
  C.npc({ id: 'nlang', name: 'Cụ Cóc Gọi Mưa', block: 'lang', at: [-13.2, -25.6], face: .8, areas: ['tv', 'kh'], face2: '🐸',
    hello: ['Ộp ộp! Chào con về làng! Cụ là trưởng làng đây.', 'Cụ nghiến răng một cái là trời đổ mưa đó con!', 'Con ra cọn nước lớn chơi đi, mát lắm!'], helloEn: [C.EN('Ribbit! Welcome to my village!'), C.EN('I can call the rain!'), C.EN('See the big water wheel!')],
    look: { kind: 'man', color: COC, hair: COC, top: AO, bottom: '#ffffff', shoes: '#3a2c50', s: 1.12,
      extraHead(p) {
        dau(p, COC, 0);
        p.ball(0, .3, .2, .6, '#e6cb98', { sy: .5, sz: .82 }); p.box(0, .315, .685, .4, .055, .06, '#7d3b34'); for (const s of [-1, 1]) { p.box(s * .28, .35, .645, .22, .055, .06, '#7d3b34', { rz: s * .45, ry: s * .3 }); p.ball(s * .45, .45, .55, .1, '#ff9a7a', { sz: .4 }); }                      // miệng rộng
        for (const s of [-1, 1]) { p.ball(s * .27, .76, .3, .27, COC); p.ball(s * .27, .77, .47, .16, '#fff4c4'); p.ball(s * .26, .77, .59, .085, INK); p.ball(s * .23, .81, .66, .03, '#ffffff'); p.ball(s * .27, .95, .36, .19, COC2, { sy: .3, sz: .8 }); }
        for (const [x, y, z, r] of [[.55, .62, .2, .1], [-.55, .56, .24, .11], [.5, .3, -.3, .12], [-.52, .75, -.1, .1], [.2, .35, -.6, .12], [-.25, .55, -.58, .13], [.58, .45, -.05, .09], [0, .78, -.55, .1]]) p.ball(x, y, z, r, COC2);                                                          // mụn cóc
        for (const [y, r] of [[1.0, .47], [1.1, .49], [1.2, .47]]) vong(p, 0, y, -.08, r, .085, '#26345f', 11, { rx: PI / 2 - .12 }); p.ball(0, 1.12, -.08, .42, '#1d2849', { sy: .3 }); p.ball(0, 1.12, .47, .08, VANG);        // khăn đóng
        for (const [x, l] of [[-.09, .5], [0, .62], [.09, .5]]) p.cone(x, .12, .56, .075, l, '#ffffff', { seg: 5, rx: PI - .25 });                                                                        // râu ba chòm
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .22, 0, .66, .45, AO, { seg: 14, r2: .53, open: true }); p.cyl(0, 1.45, 0, .4, .16, '#ffffff', { seg: 12, r2: .36, open: true });
        for (const [x, y, z] of [[-.2, 1.2, .42], [.22, 1, .47], [-.24, .72, .51], [.26, .55, .55]]) { p.ball(x, y, z, .11, VANG, { sz: .35, q: [5, 3] }); p.ball(x, y, z + .03, .05, AO, { sz: .5 }); }
        for (let i = 0; i < 3; i++) p.ball(.06, 1.34 - i * .24, .42 + i * .04, .045, VANG);
        // gậy trúc có bầu nước
        que(p, [.98, -.5, .28], [.92, 2.05, .2], .065, TRE2); for (const y of [.1, .7, 1.3]) p.cyl(.955, y, .24, .085, .06, '#b98d3f', { seg: 6 }); p.ball(.92, 2.1, .2, .13, '#b98d3f'); p.ball(.93, 1.62, .37, .17, '#e39a3c'); p.ball(.93, 1.86, .34, .1, '#e39a3c'); p.cyl(.93, 1.93, .33, .04, .08, '#7a4a2c', { seg: 5 });
        // quạt mo giắt lưng
        p.ball(-.42, 1.05, -.52, .48, '#e7c98a', { sz: .12, sy: 1.15, rz: .5 }); que(p, [-.2, .62, -.52], [.02, .22, -.5], .06, '#b98d3f');
      } } });

  // ---------- Cô Cò Cấy Lúa
  const CAM = '#ffa52e', MA = '#8ed24a', MA2 = '#5da63a';
  const cayLua = (v, t) => { const J = v.J, u = nhip(t, 2.4); tay(J.armR, .1, em(-.5, -.95, u), em(.7, .75, u)); tay(J.armL, -.28, -.45, .7); J.body.rotation.x = em(.3, .46, u); J.head.rotation.x = em(.3, .44, u); J.head.rotation.y = 0; J.legL.rotation.x = .05; J.legR.rotation.x = -.05; };
  const motChan = (v, t) => { const J = v.J, k = sin(t * 1.1); J.legR.rotation.x = -1.25; tay(J.armL, .9, .1 + k * .12, .1); tay(J.armR, -.9, .1 - k * .12, .1); J.body.rotation.z = k * .06; J.head.rotation.z = -k * .1; J.head.rotation.x = .2; J.head.rotation.y = 0; };
  const omLua = (v, t) => { const J = v.J, u = nhip(t, 1.9); tay(J.armL, em(-.2, .2, u), em(-.75, .75, u), em(.65, .4, u)); tay(J.armR, em(.2, -.2, u), em(-.75, .75, u), em(.65, .4, u)); J.body.rotation.x = em(.3, -.05, u); J.head.rotation.x = em(.3, -.1, u); };
  const vayCanh = (v, t) => { const J = v.J, k = sin(t * 6); tay(J.armR, -.6, .75 + k * .3, .25); tay(J.armL, .55, -.6, .3); J.head.rotation.y = sin(t * 1.2) * .25; J.head.rotation.x = -.05; v.g.position.y = abs(sin(t * 3)) * .08; };
  C.npc({ id: 'nlang1', name: 'Cô Cò Cấy Lúa', block: 'lang', at: [-109.5, 53.2], face: 0, areas: ['so', 'kh'], face2: '🪿',
    viec: [{ at: [-109.5, 53.2], face: 0, anim: cayLua, s: 16, bong: '🌱' }, { at: [-104.3, 61], face: .5, anim: motChan, s: 11, bong: '😌' }, { at: [-97.4, 52.2], face: -PI / 2, anim: omLua, s: 13, bong: '🌾' }, { at: [-106.4, 34], face: -PI / 2, anim: vayCanh, s: 9, bong: '👋' }],
    hello: ['Chào con! Cô cấy từng cây mạ, thẳng như kẻ chỉ.', 'Cô đứng một chân cả buổi mà không ngã đâu nhé!', 'Ngày xưa cánh đồng này chỉ có một bông lúa thôi đó.', 'Bù nhìn là bạn cô, hôm nào cô cũng vẫy chào.', 'Cụ Cóc gọi mưa thì lúa của cô lớn nhanh lắm!'],
    helloEn: [C.EN('Hello! I plant baby rice.'), C.EN('Look! I stand on one leg!'), C.EN('Grow, little rice, grow!'), C.EN('I have a long, long beak!')],
    look: { kind: 'duck', color: '#ffffff', top: '#d8486b', bottom: INK, sleeve: '#ffffff', shoes: CAM, s: 1.12,
      extraHead(p) {
        nhe(p);
        p.cone(0, .46, .66, .15, 1.15, CAM, { seg: 7, rx: PI / 2 + .1 }); p.cone(0, .4, .66, .11, .95, '#e5832a', { seg: 6, rx: PI / 2 + .16 });                                    // mỏ dài
        for (const s of [-1, 1]) for (const i of [0, 1, 2]) que(p, [s * .3, .7 - i * .01, .5], [s * (.42 + i * .05), .78 - i * .09, .5], .018, INK);                              // mi cong
        p.cone(0, .86, 0, 1.02, .68, '#f3dc9a', { seg: 14, top: '#fff6d2' }); p.cyl(0, .855, 0, 1.03, .05, '#d9b566', { seg: 14 }); vong(p, 0, 1.12, 0, .62, .022, '#d9b566', 12, { rx: PI / 2 });       // nón lá
        for (const s of [-1, 1]) { que(p, [s * .56, .86, .05], [s * .52, .16, .3], .035, '#ff6f9f'); } p.ball(0, .06, .42, .13, '#ff6f9f', { sx: 1.7, sy: .7 });
        for (const i of [-1, 0, 1]) que(p, [i * .06, .62, -.55], [i * .22, .2, -1.05], .05, INK, .01);                                                                                         // chỏm lông sau gáy
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .5, 0, .58, .22, '#d8486b', { seg: 14, r2: .5, open: true }); p.box(0, .78, .43, .1, .62, .07, '#ffd9e3', { rx: -.13 }); for (let i = 0; i < 3; i++) p.ball(0, .82 + i * .22, .49 - i * .03, .045, VANG);
        for (const s of [-1, 0, 1]) p.cone(s * .17, .62, -.42, .13, .62, s ? INK : '#ffffff', { seg: 5, rx: -2, rz: -s * .3 });                                                         // đuôi
        // gùi mạ sau lưng
        p.cyl(0, .72, -.72, .3, .62, '#c99c46', { seg: 9, r2: .44, open: true, top: '#e6c06a' }); vong(p, 0, 1.33, -.72, .44, .05, '#a87a30', 10, { rx: PI / 2 }); vong(p, 0, 1.02, -.72, .38, .035, '#a87a30', 10, { rx: PI / 2 });
        for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .1 + (i % 3) * .1; p.cone(cos(a) * r, 1.25, -.72 + sin(a) * r, .08, .75 + (i % 3) * .14, i % 2 ? MA : MA2, { seg: 4, rz: -cos(a) * .35, rx: sin(a) * .35, top: '#d6f58a' }); }
        for (const s of [-1, 1]) que(p, [s * .34, .75, -.55], [s * .3, 1.5, -.2], .045, '#a87a30');
      } } });

  // ---------- Bạn Dế Thổi Sáo
  const DE = '#8a4a26', DE2 = '#5e2f1a', CANH = '#e7a53c';
  const thoiSao = (v, t) => { const J = v.J, k = sin(t * 2.6); tay(J.armR, -.02, .22 + sin(t * 9) * .03, .8); tay(J.armL, .42, .24 + cos(t * 11) * .03, .72); J.body.rotation.z = k * .07; J.head.rotation.z = -k * .13; J.head.rotation.x = -.05 + sin(t * 5.2) * .05; J.head.rotation.y = 0; v.g.position.y = Math.max(0, sin(t * 5.2)) * .06; };
  const nhayTung = (v, t) => { const J = v.J, u = (t % 1.5) / 1.5, h = u < .55 ? sin(u / .55 * PI) : 0, n = u >= .55 ? sin((u - .55) / .45 * PI) : 0; v.g.position.y = h * 1.1 - n * .07; J.legL.rotation.x = -h * .8; J.legR.rotation.x = h * .7; tay(J.armL, .7, -.5 + h * 1.2, .3); tay(J.armR, -.7, -.5 + h * 1.2, .3); J.head.rotation.x = -h * .15 + n * .2; };
  const nghiNgoi = (v, t) => { const J = v.J, k = sin(t * 1.3); tay(J.armR, .24, .18 + sin(t * 4) * .04, .7); tay(J.armL, -.35, -.55, .6); J.head.rotation.x = .3; J.head.rotation.y = k * .3; J.head.rotation.z = k * .1; J.body.rotation.x = .16; };
  const uongTra = (v, t) => { const J = v.J, u = Math.max(0, sin(t * 1.4)); tay(J.armL, em(.05, -.16, u), em(-.45, .16, u), .75); tay(J.armR, em(-.05, .16, u), em(-.45, .16, u), .75); J.head.rotation.x = em(.12, -.22, u); J.head.rotation.y = 0; J.body.rotation.z = sin(t * 2.2) * .03; };
  C.npc({ id: 'nlang2', name: 'Bạn Dế Thổi Sáo', block: 'lang', at: [-39.4, -17], face: .4, areas: ['phonics', 'rb'], face2: '🦗',
    viec: [{ at: [-39.4, -17], face: .4, anim: thoiSao, s: 15, bong: '🎶' }, { at: [-33, -29.9], face: PI, anim: nghiNgoi, s: 12, bong: '🤔' }, { at: [-20.6, -39.4], face: 2.4, anim: uongTra, s: 11, bong: '🍵' }, { at: [-28.5, -40], face: .2, anim: nhayTung, s: 9, bong: '💨' }],
    hello: ['Re re re! Tớ là Dế, tớ thổi sáo suốt ngày!', 'Tớ nhảy một cái là qua luôn cái giếng đấy nhé!', 'Cây đa này già lắm, tối nào cũng rì rầm kể chuyện.', 'Bạn Dơi khen sáo của tớ hay, rồi bạn ấy ngủ luôn!', 'Tớ đang nghĩ nước ô ăn quan này, khó ghê!'],
    helloEn: [C.EN('Chirp, chirp! I am Cricket!'), C.EN('Listen to my little flute!'), C.EN('I can jump so high!'), C.EN('Do you hear the music?')],
    look: { kind: 'kid', color: DE, hair: DE, top: '#3f9d5a', bottom: DE2, sleeve: DE, shoes: DE2, s: 1.02,
      extraHead(p) {
        dau(p, DE, 0);
        p.ball(0, .3, .16, .5, '#d99a5e', { sy: .5, sz: .92 }); for (const s of [-1, 1]) { p.ball(s * .27, .66, .45, .2, '#ffffff', { sy: 1.2, sz: .6 }); p.ball(s * .24, .65, .57, .11, INK, { sy: 1.2, sz: .6 }); p.ball(s * .2, .71, .64, .035, '#ffffff'); p.ball(s * .46, .42, .43, .1, '#ff9a7a', { sz: .5 }); }
        for (const s of [-1, 1]) { let a = [s * .16, 1.08, .2]; for (const b of [[.3, 1.5, .32], [.52, 1.82, .3], [.86, 1.98, .16], [1.2, 1.94, 0]]) { const c = [s * b[0], b[1], b[2]]; que(p, a, c, .034, DE2, .028); a = c; } p.ball(a[0], a[1], a[2], .07, CANH); }                              // râu dài
        vong(p, 0, .84, 0, .54, .065, '#ff5d5d', 14, { rx: PI / 2 - .15 }); p.ball(.5, .78, -.25, .1, '#ff5d5d'); for (const k of [-.5, .2]) p.box(.58, .42 + k * .1, -.32, .11, .4, .05, '#ff5d5d', { rz: .3 + k * .5 });     // khăn đỏ
        // sáo trúc kề miệng, đưa sang bên trái
        que(p, [-.32, .27, .74], [1.14, .33, .72], .062, TRE2); for (let i = 0; i < 5; i++) p.ball(.28 + i * .17, .355, .775, .026, INK, { q: [4, 2] }); for (const x of [-.3, 1.1]) p.ball(x, .27 + (x > 0 ? .06 : 0), .73, .08, '#a7772f'); que(p, [1.08, .3, .72], [1.12, -.05, .72], .03, '#ff5d5d', .06);
      },
      extraBody(p) {
        nhe(p);
        for (const s of [-1, 1]) p.box(s * .15, .62, .43, .26, .8, .1, '#4fb56c', { rx: -.13, rz: s * .05 }); p.cyl(0, .88, 0, .5, .13, VANG, { seg: 14, r2: .48, open: true });
        p.ball(0, .85, -.62, .42, DE, { sy: .8, sz: 1.35, rx: .35 }); for (let i = 0; i < 3; i++) p.ball(0, .74 - i * .07, -.8 - i * .17, .33 - i * .05, i % 2 ? DE : '#b06a38', { sy: .85, sz: .5 });                              // bụng
        for (const s of [-1, 1]) {
          p.ball(s * .2, 1.14, -.72, .3, CANH, { sx: .5, sy: .35, sz: 2.1, rx: .3, rz: s * -.4 }); p.ball(s * .22, 1.2, -.74, .2, '#ffd685', { sx: .3, sy: .3, sz: 2.2, rx: .3, rz: s * -.4 });                                                   // cánh
          que(p, [s * .42, .62, -.2], [s * .86, 1.62, -.72], .2, DE, .11); p.ball(s * .86, 1.64, -.72, .13, DE2); que(p, [s * .86, 1.62, -.72], [s * .8, -.38, -.98], .075, DE2, .05); p.ball(s * .8, -.42, -.9, .11, DE2, { sy: .6, sz: 1.8 }); for (const y of [.3, .75, 1.15]) p.cone(s * .83, y, -.86, .035, .2, CANH, { seg: 4, rx: -2 });      // càng to
        }
      } } });

  // ---------- Bà Tằm Dệt Lụa
  const TAM = '#fdf4da', TAM2 = '#f0dcae', LUA = '#ff86b0', DAU = '#57ad46';
  const quayTo = (v, t) => { const J = v.J, a = t * 4.2; tay(J.armR, .1 + cos(a) * .3, -.1 + sin(a) * .3, .8); tay(J.armL, -.2, -.35 + sin(t * 2.1) * .1, .75); J.head.rotation.x = .16; J.head.rotation.z = sin(t * 2.1) * .06; J.head.rotation.y = 0; J.body.rotation.y = cos(a) * .05; };
  const phoiLua = (v, t) => { const J = v.J, u = nhip(t, 1.5), k = sin(t * 1.5); tay(J.armL, em(.1, .5, u), em(-.4, .85, u), .5); tay(J.armR, em(-.1, -.5, u), em(-.4, .85, u), .5); J.head.rotation.x = em(.15, -.2, u); J.head.rotation.y = k * .12; J.body.rotation.z = k * .03; };
  const giuLua = (v, t) => { const J = v.J, s = sin(t * 5); tay(J.armL, -.1, -.6 + s * .22, .75); tay(J.armR, .1, -.6 - s * .22, .75); J.body.rotation.x = .24; J.head.rotation.x = .2; J.head.rotation.z = s * .04; };
  const anLa = (v, t) => { const J = v.J, u = nhip(t, 1.1), n = Math.max(0, u - .6) * 2.5; tay(J.armR, em(-.1, .3, u), em(.75, .22, u), .65); tay(J.armL, em(.2, -.3, u), em(-.4, .18, u), .7); J.head.rotation.x = em(-.18, .06, u) + sin(t * 17) * .05 * n; J.head.rotation.y = 0; };
  C.npc({ id: 'nlang3', name: 'Bà Tằm Dệt Lụa', block: 'lang', at: [22, 42.6], face: 0, areas: ['ve', 'kn'], face2: '🐛',
    viec: [{ at: [22, 42.6], face: .2, anim: quayTo, s: 15, bong: '🧵' }, { at: [31.8, 45.2], face: 0, anim: phoiLua, s: 13, bong: '🧣' }, { at: [33.2, 38], face: PI, anim: giuLua, s: 11, bong: '🫧' }, { at: [10.6, 38.8], face: .4, anim: anLa, s: 12, bong: '🍃' }],
    hello: ['Chào cháu! Bà nhả tơ, bà dệt lụa mềm như mây.', 'Bà ăn lá dâu rào rào, nghe như mưa rơi ấy!', 'Hồi bé, bà cuộn tròn ngủ trong cái kén trên đầu này.', 'Cái khăn đỏ của Bạn Dế là bà dệt tặng đó cháu.', 'Bà đi chậm thôi, mà việc nào cũng xong!'],
    helloEn: [C.EN('Hello, dear! I make silk.'), C.EN('Soft, soft, soft! Touch it!'), C.EN('Munch, munch! Yummy green leaf!'), C.EN('I slept in this cocoon!')],
    look: { kind: 'kid', color: TAM, hair: TAM, top: TAM, bottom: TAM2, sleeve: TAM, shoes: '#c97b9a', s: 1.06,
      extraHead(p) {
        dau(p, TAM);
        p.box(0, .33, .6, .2, .045, .05, '#a8434f'); for (const s of [-1, 1]) { vong(p, s * .22, .61, .64, .17, .024, INK, 9); p.ball(s * .4, .4, .46, .12, '#ffb0c4', { sz: .5 }); p.ball(s * .22, .86, .42, .09, TAM2, { sx: 1.6, sy: .4 }); }
        p.ball(0, .98, -.12, .5, DAU, { q: [8, 4], sy: .22, sz: .95 }); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.ball(cos(a) * .5, .95, -.12 + sin(a) * .48, .24, i % 2 ? DAU : '#74c65a', { q: [6, 4], sy: .22, sx: 1.4, ry: -a }); }                    // vành lá dâu
        p.ball(0, 1.3, -.12, .34, '#fff6c9', { sy: 1.3, top: '#ffffff' }); for (const [y, r] of [[1.2, .34], [1.42, .32]]) vong(p, 0, y, -.12, r, .024, VANG, 8, { rx: PI / 2 + (y - 1.3) }); que(p, [.62, 1.05, .1], [-.55, 1.62, -.3], .028, '#b9774a'); p.ball(.62, 1.05, .1, .08, '#ff5d5d'); p.ball(-.55, 1.62, -.3, .08, '#ff5d5d');                  // kén vàng cài hai kim
      },
      extraBody(p) {
        nhe(p);
        for (const [y, r] of [[.6, .57], [.84, .55], [1.08, .5]]) p.ball(0, y, 0, r, y === .84 ? TAM2 : TAM, { sy: .34, q: [9, 4] });
        // mình tằm nhiều đốt phía sau, đuôi vểnh
        for (const [y, z, r] of [[.5, -.45, .5], [.32, -.85, .47], [.22, -1.22, .42], [.3, -1.55, .35], [.52, -1.78, .26]]) { p.ball(0, y, z, r, TAM, { sz: .62, q: [8, 5] }); p.ball(0, y + r * .55, z + .02, r * .5, '#ffd59a', { sy: .8, sz: .5, q: [5, 3] }); } p.cone(0, .7, -1.84, .08, .34, LUA, { seg: 5, rx: -.5 });
        for (const s of [-1, 1]) for (const y of [.62, .86]) p.ball(s * .3, y, .5, .1, '#c97b9a', { sz: 1.4, q: [5, 3] });                                                                              // các chân bé xíu trước bụng
        // khăn lụa quàng vai
        vong(p, 0, 1.36, 0, .43, .14, LUA, 9, { rx: PI / 2 }); p.box(.24, .72, .5, .26, .66, .06, LUA, { rx: -.16, rz: .08 }); p.box(-.3, .92, -.46, .28, .5, .06, '#ffb6cf', { rx: .3 });
        // guồng tơ bên hông
        p.cyl(-.66, .5, .34, .2, .08, '#b9774a', { seg: 6 }); p.cyl(-.66, .58, .34, .14, .4, '#fff0a8', { seg: 8, r2: .17 }); p.cyl(-.66, .96, .34, .2, .08, '#b9774a', { seg: 6 }); que(p, [-.66, 1.02, .34], [-.66, 1.24, .34], .04, '#b9774a');
      } } });

  // ---------- Bạn Dơi Sợ Nắng
  const DOI = '#6d5a9c', DOI2 = '#4b3d78', CHUOI = '#ffd84a';
  const haiChuoi = (v, t) => { const J = v.J, u = nhip(t, 1.8); tay(J.armL, em(-.2, .22, u), em(-.4, .95, u), .5); tay(J.armR, em(.2, -.1, u), em(-.4, .7, u), .55); J.head.rotation.x = em(.1, -.24, u); J.legL.rotation.x = J.legR.rotation.x = 0; v.g.position.y = u * .16; };
  const demGa = (v, t) => { const J = v.J, i = Math.floor(t * 1.6) % 5, k = abs(sin(t * 1.6 * PI)); tay(J.armR, -.35 + i * .17, -.12 + k * .16, .8); tay(J.armL, -.3, -.6, .55); J.head.rotation.y = .3 - i * .15; J.head.rotation.x = .12 + k * .06; };
  const nguGat = (v, t) => { const J = v.J, u = nhip(t, 1), g = Math.pow(Math.max(0, sin(t * .9)), 6); tay(J.armL, -.4, -.35, .6); tay(J.armR, .4, -.35, .6); J.head.rotation.x = em(.18, .5, u) - g * .5; J.head.rotation.z = .16; J.head.rotation.y = 0; J.body.scale.y = 1 + u * .05; J.body.rotation.z = sin(t * .5) * .05; };
  const tapBay = (v, t) => { const J = v.J, k = sin(t * 9), h = .5 - .5 * cos(t * 1.2); tay(J.armL, .9, k * .75, .1); tay(J.armR, -.9, k * .75, .1); v.g.position.y = h * .75 + k * -.05; J.legL.rotation.x = h * .5; J.legR.rotation.x = h * .4; J.head.rotation.x = -.08; J.body.rotation.x = h * .12; };
  C.npc({ id: 'nlang4', name: 'Bạn Dơi Sợ Nắng', block: 'lang', at: [-59, 26], face: -1.3, areas: ['toan', 'en'], face2: '🦇',
    viec: [{ at: [-59, 26], face: -1.3, anim: haiChuoi, s: 13, bong: '🍌' }, { at: [-56, 58.4], face: PI, anim: demGa, s: 12, bong: '🐥' }, { at: [-46.6, 41.2], face: -.6, anim: nguGat, s: 14, bong: '💤' }, { at: [-50.4, 29.6], face: .3, anim: tapBay, s: 10, bong: '💨' }],
    hello: ['Ối, nắng quá! May mà tớ có kính râm với lá chuối.', 'Ban ngày tớ buồn ngủ lắm, tối tớ mới tỉnh như sáo.', 'Suỵt! Tớ trông đàn gà con cho gà mẹ đi chợ.', 'Chuối chín thơm quá, tớ để dành cho Cô Cò một quả.', 'Đêm qua tớ bay một vòng quanh cọn nước to đùng!'],
    helloEn: [C.EN('Oh no! Too sunny!'), C.EN('Bananas! Yum, yum, yum!'), C.EN('One, two, three little chicks!'), C.EN('I sleep all day. Yawn!')],
    look: { kind: 'kid', color: DOI, hair: DOI, top: '#ff8a5c', bottom: DOI2, sleeve: DOI, shoes: DOI2, s: 1.0,
      extraHead(p) {
        dau(p, DOI, 0);
        for (const s of [-1, 1]) { p.cone(s * .46, .82, -.05, .27, .85, DOI, { seg: 7, rz: -s * .42 }); p.cone(s * .47, .86, .1, .17, .62, '#ff9fc0', { seg: 5, rz: -s * .42 }); p.cone(s * .12, .31, .6, .045, -.13, '#ffffff', { seg: 4 }); p.ball(s * .42, .38, .42, .11, '#ff9fc0', { sz: .5 }); }
        p.box(0, .27, .6, .24, .045, .05, '#7d3b5a'); p.ball(0, .42, .62, .11, '#ff9fc0', { sy: .8, sz: .7 }); p.ball(0, .34, .38, .3, '#a898d4', { sy: .55, sz: .75 });
        for (const s of [-1, 1]) { p.cyl(s * .28, .63, .55, .235, .09, '#ffffff', { seg: 10, rx: PI / 2 }); p.cyl(s * .28, .63, .6, .19, .07, '#2a2350', { seg: 9, rx: PI / 2 }); p.box(s * .22, .69, .672, .12, .05, .01, '#8fd9ff', { rz: .6, flat: 1 }); que(p, [s * .5, .64, .55], [s * .62, .62, .02], .03, '#ffffff'); } p.box(0, .62, .6, .14, .06, .05, '#ffffff');              // kính râm
        // tàu lá chuối che đầu
        for (const [z, y, w, c] of [[-.7, .95, .4, '#5fbb4a'], [-.35, 1.12, .54, '#6cc653'], [.08, 1.17, .6, '#7ccf55'], [.5, 1.08, .52, '#6cc653'], [.85, .94, .36, '#5fbb4a']]) p.ball(0, y, z, w, c, { sy: .13, sz: .78 }); que(p, [0, .96, -1.15], [0, 1.24, -.1], .05, '#c7e88a'); que(p, [0, 1.24, -.1], [0, .98, 1.02], .045, '#c7e88a', .02);
      },
      extraBody(p) {
        nhe(p);
        for (const [x, y, z, c] of [[-.24, 1.18, .4, '#fff'], [.2, 1.02, .45, VANG], [-.16, .78, .49, VANG], [.28, .7, .47, '#fff'], [0, 1.32, .4, '#fff']]) for (let i = 0; i < 4; i++) p.ball(x + cos(i * PI / 2) * .06, y + sin(i * PI / 2) * .06, z, .05, c, { sz: .4, q: [4, 2] });       // áo hoa
        // đôi cánh da xoè sau lưng
        for (const s of [-1, 1]) { const V = (x, y, z = -.42) => [s * x, y, z], c = [V(.12, 1.4), V(.8, 1.95, -.6), V(1.5, 1.55, -.72), V(1.34, 1.08, -.66), V(1.08, 1.12, -.6), V(.92, .72, -.56), V(.66, .84, -.5), V(.42, .5, -.46), V(.1, .72)]; tam(p, c, '#8d76c4'); que(p, c[0], c[1], .06, DOI2, .05); que(p, c[1], c[2], .05, DOI2, .02); for (const k of [3, 5, 7]) que(p, c[1], c[k], .028, DOI2, .015); p.ball(c[1][0], c[1][1] + .04, c[1][2], .08, '#ffb0cc'); }
        // nải chuối đeo hông
        for (let i = 0; i < 5; i++) { const a = -.6 + i * .3; p.ball(.56 + sin(a) * .1, .62, .28 + i * .06 - .1, .11, CHUOI, { sy: 2.1, rz: .25 + a * .3, rx: a }); p.ball(.62 + sin(a) * .12, .4, .28 + i * .06 - .1 , .05, '#7a5236'); } p.ball(.54, .86, .32, .1, '#8a9a3c'); que(p, [.52, .88, .3], [-.3, 1.48, .28], .04, '#8a5a34');
      } } });
})();


// Bà Thỏ Bông, thủ thư: tai dài, búi tóc bạc, kính đỏ tròn, khăn choàng, ôm quyển sách
G.CITY.npc({ id: 'nlibrary', name: 'Bà Thỏ Bông', block: 'library', at: [-13.2, 3], face: .5, areas: ['tv', 'phonics'], face2: '🐰',
  look: { kind: 'rabbit', color: '#f1e4dc', top: '#8a6fc9', bottom: '#5f4a9e', sleeve: '#8a6fc9', shoes: '#c9603f',
    extraBody(p) {
      p.cyl(0, .22, 0, .68, .72, '#5f4a9e', { r2: .47, seg: 16 }); p.cyl(0, .22, 0, .7, .1, '#ffd766', { seg: 16 });
      p.cyl(0, 1.12, 0, .62, .48, '#ffb3c8', { r2: .44, seg: 14 }); p.ring(0, 1.13, 0, .59, .05, '#fff4d8', { rx: Math.PI / 2, seg: 18 }); p.ball(0, 1.3, .44, .09, '#ffd23f', { seg: 8 });
      p.box(0, .52, .6, .62, .56, .05, '#2b8c98'); p.box(0, .55, .67, .56, .5, .1, '#fff4d8'); p.box(0, .52, .74, .62, .56, .05, '#2b8c98'); p.sign(0, .6, .8, '⭐', { w: .4, h: .4, bg: 'none', board: false }); p.box(-.26, .52, .775, .06, .56, .03, '#ffd766');
    },
    extraHead(p) {
      const y = .56, hair = '#d9d3e6';
      for (const s of [-1, 1]) {
        p.ball(s * .215, y + .97, .1, .085, '#ffb3c8', { seg: 8, sy: 3.4, sz: .7, rz: -s * .15 });
        p.ball(s * .27, y + .47, .24, .27, hair, { seg: 9, sy: .7 }); p.ball(s * .5, y + .3, .12, .2, hair, { seg: 8, sy: 1.1 });
        p.ring(s * .23, y + .05, .67, .2, .035, '#e8404f', { seg: 16 }); p.box(s * .5, y + .06, .42, .04, .05, .5, '#e8404f', { ry: -s * .35 });
      }
      p.ball(0, y + .1, -.13, .62, hair, { seg: 14, sy: .92 }); for (const s of [-1, 1]) p.box(s * .12, y - .255, .6, .1, .045, .05, '#a8434f', { rz: s * .7 });
      p.box(0, y + .05, .68, .1, .05, .05, '#e8404f'); p.ball(0, y + .62, -.3, .3, hair, { seg: 10 }); p.ring(0, y + .5, -.3, .26, .05, '#ff7aa2', { rx: Math.PI / 2 - .35, seg: 14 });
      p.cyl(.5, y + .45, -.34, .05, .95, '#ffc23f', { seg: 6, rz: 1.1 }); p.cone(.5, y + .45, -.34, .05, .14, '#3a2f55', { seg: 6, rz: 1.1 + Math.PI });
    } },
  hello: ['Suỵt, sách đang ngủ. Bà cháu mình đánh thức nhé!', 'Chào con! Mỗi quyển sách là một chuyến đi.', 'Con mọt sách trên mái thích nghe con đọc lắm!'] });

