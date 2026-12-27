// Chủ khu Công Viên: Cô Vịt Lạch Bạch, mũ rơm có vịt con ngồi, khăn chấm bi, giỏ bánh mì, còi đeo cổ
(function () {
  const PI = Math.PI, WHITE = '#fffdf6', LEAF = '#4fb286', CORAL = '#ff6f61', STRAW = '#f3cd72', INK = '#2b2140', BEAK = '#ff9a2e';
  G.CITY.npc({ id: 'npark', name: 'Cô Vịt Lạch Bạch', block: 'park', at: [-13.4, 3.4], face: .8, areas: ['kn', 'en'], face2: '🦆',
    hello: ['Cạp cạp! Chào con tới công viên Lãm Làng!', 'Con ra chỗ cái loa to, nhảy cùng bạn Ếch nhé!', 'Vòng quay chạy êm lắm, con nhìn kìa!', 'Đàn vịt con đang bơi trong hồ đó con.'],
    look: { kind: 'duck', color: WHITE, top: LEAF, bottom: LEAF, sleeve: WHITE, shoes: BEAK, s: 1.14,
      extraBody(p) {
        p.cyl(0, .4, 0, .74, .5, LEAF, { r2: .5, seg: 16 }); p.cyl(0, .37, 0, .77, .1, '#fff0c4', { r2: .75, seg: 16 });                    // váy yếm xanh lá
        const T = p.T, wrap = (r2, r1, y, h, a, c) => p.raw(new T.CylinderGeometry(r2, r1, h, 9, 1, true, -a, a * 2).translate(0, h / 2, 0), 0, y, 0, 1, 1, 1, c, { flat: 1 });
        wrap(.435, .5, .86, .38, .72, '#fff0c4'); wrap(.52, .535, .88, .09, 1.1, '#ffd23f');                                                      // yếm kem, đai vàng
        for (const s of [-1, 1]) { p.soft(s * .27, .46, .66, .27, .24, .09, '#fff0c4', { b: .04, rx: -.45, ry: s * .35 }); p.ball(s * .27, .66, .6, .05, CORAL, { seg: 6 }); }   // túi váy, dây yếm
        p.cyl(0, 1.34, 0, .47, .17, CORAL, { r2: .42, seg: 16 }); p.ball(.2, 1.38, .4, .1, CORAL, { seg: 8 }); for (const [a, b] of [[.5, .3], [-.35, .36]]) p.cone(.2 - Math.sin(a) * -b, 1.37 - Math.cos(a) * b, .47, .12, b, '#ff8a7b', { seg: 7, rz: a });    // khăn cổ thắt nơ
        p.box(-.1, 1.02, .5, .025, .34, .025, INK, { rz: .3 }); p.cyl(-.2, 1, .54, .075, .16, '#ffd23f', { rz: PI / 2, seg: 9 }); p.ball(-.14, .95, .55, .095, '#ffd23f', { seg: 9 }); p.ball(-.14, .97, .635, .03, INK, { seg: 5 });      // còi
        for (const [y, z, r] of [[.82, -.62, .26], [.98, -.8, .19], [1.12, -.88, .12]]) p.ball(0, y, z, r, WHITE, { seg: 9 });                  // đuôi cong
        p.at(.86, .3, .2, .3, q => {                                                                                                            // giỏ bánh mì
          q.cyl(0, 0, 0, .25, .3, '#c98a4b', { r2: .33, seg: 12 }); q.cyl(0, .27, 0, .36, .07, '#a86a35', { seg: 12 }); q.ring(0, .33, 0, .3, .035, '#a86a35', { seg: 14 });
          for (const [x, z, a] of [[-.12, .05, .35], [.08, -.05, -.25], [.14, .12, -.5]]) q.ball(x, .42, z, .085, '#e8a95a', { seg: 7, sy: 2.6, rz: a }); q.ball(-.05, .33, .17, .1, '#f7d9a0', { seg: 7 });
        });
      },
      extraHead(p) {
        p.ball(0, .5, .72, .27, BEAK, { seg: 12, sy: .4, sz: 1.15 }); p.ball(0, .405, .68, .2, '#f07f1c', { seg: 10, sy: .35, sz: 1.1 }); for (const s of [-1, 1]) p.ball(s * .08, .59, .84, .025, '#c9620f', { seg: 5 });
        for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.box(s * (.31 + i * .025), .67 - i * .045, .555, .085, .022, .03, INK, { rz: s * (.75 - i * .4) });
        // mũ rơm rộng vành, ruy băng, hoa
        p.cyl(0, .93, -.06, 1.06, .07, STRAW, { r2: 1.0, seg: 22 }); p.cyl(0, .99, -.06, .82, .035, '#fae0a0', { seg: 20 }); p.cyl(0, 1, -.06, .53, .42, STRAW, { r2: .43, seg: 16 }); p.cyl(0, 1.01, -.06, .55, .15, CORAL, { r2: .52, seg: 16 });
        p.at(-.5, 1.1, .28, 0, q => { [['#ff9ec4', -.02, 0], ['#ffffff', .2, .16]].forEach(([c, x, z]) => { for (let i = 0; i < 5; i++) q.ball(x + Math.cos(i * 1.257) * .1, Math.sin(i * 1.257) * .1, z, .075, c, { seg: 6 }); q.ball(x, 0, z + .06, .06, '#ffd23f', { seg: 6 }); }); });
        // vịt con làm tổ trên nóc mũ
        p.cyl(0, 1.38, -.06, .36, .14, '#b9774a', { r2: .42, seg: 12 }); p.ball(0, 1.62, -.06, .29, '#ffd84d', { seg: 10, sy: .8, sz: 1.1 }); p.ball(0, 1.95, .04, .23, '#ffd84d', { seg: 10 }); p.ball(0, 1.91, .29, .09, BEAK, { seg: 7, sy: .5, sz: 1.2 }); p.cone(0, 2.13, .02, .05, .16, '#ffb800', { seg: 5, rx: -.4 });
        for (const s of [-1, 1]) { p.ball(s * .1, 2, .235, .037, INK, { seg: 6 }); p.ball(s * .28, 1.64, -.08, .13, '#ffc02e', { seg: 7, sy: .7, sz: 1.4 }); }
      } } });
})();


// Người dân khu Công Viên: Bác Bảo Vệ Chó Xù (còi vàng, biển ốc sên nhắc đi nhẹ), Cô Ong Trồng Hoa (bình tưới, hát ngân nga), Bạn Ếch Tập Nhảy (băng đô, dây nhảy, số đếm trên ngực)
(function () {
  const C = window.G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, INK = '#2b2140', GOLD = '#ffd23f', WHITE = '#fffdf6';

  // ---------- đồ cầm tay: look.doPark(v) gắn thêm hình vào khớp, nên đi bộ thì đồ đung đưa theo tay
  const f0 = C.villager; C.villager = look => { const v = f0(look); if (look.doPark) look.doPark(v); return v; };
  // 0 tới 1 rồi về 0, lên xuống êm trong khoảng u từ 0 tới d
  const em = (u, d, k = .35) => { const x = max(0, Math.min(1, u / k, (d - u) / k)); return x * x * (3 - 2 * x); };
  const gan = (cha, x, y, z, ve) => { const p = new C.Paint(); ve(p); const g = p.mesh(); g.position.set(x, y, z); cha.add(g); return g; };
  // hình g chỉ khác thường khi người dân đang làm việc: hết việc (quá 0,1 giây không ai gọi) thì nghi() trả về dáng thường
  const canh = (g, nghi) => { g.luc = -9; g.children[0].onBeforeRender = () => { if (abs(C.now - g.luc) > .1) nghi(); }; };
  // tay J[k] chỉ về hướng (x, y, z), z ra trước mặt
  const tay = (v, k, x, y, z) => { const j = v.J[k].rotation, n = Math.hypot(x, y, z) || 1; j.z = Math.asin(x / n); j.x = Math.atan2(-z, -y); };
  const dau = (v, x, y, z = 0) => v.J.head.rotation.set(x, y, z);
  const cuoi = (p, y, z, w, c = '#a8434f') => { for (const s of [-1, 1]) p.box(s * w, y, z - .01, w * 2.3, .042, .05, c, { rz: s * .5, ry: s * .3 }); };
  // cầu ít mặt cho nhẹ: k = 0 hạt 8 mặt, 1 vừa 32, 2 tròn 72
  const geo = {}, hinh = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const cau = (p, x, y, z, r, c, o = {}) => p.raw(hinh('cau' + (o.k == null ? 1 : o.k), T => new T.OctahedronGeometry(1, o.k == null ? 1 : o.k)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const ong = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { open: true, seg: 12, ...o });
  const tron = (p, x, y, z, r, c, n = 10, o) => p.raw(hinh('tron' + n, T => new T.CircleGeometry(1, n).rotateX(PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...o });   // đĩa quay mặt xuống dưới; rx: PI thì quay lên
  const canhHoa = (p, x, y, z, r, c) => p.raw(hinh('hoa', T => new T.CircleGeometry(1, 7)), x, y, z, r, r, 1, c, { flat: 1 });
  const bong = (p, x, y, z, r, c, n = 5) => { for (let i = 0; i < n; i++) canhHoa(p, x + cos(i * 2 * PI / n) * r * .75, y + sin(i * 2 * PI / n) * r * .75, z + (i % 2) * .012, r * .52, c); cau(p, x, y, z + .02, r * .48, GOLD, { k: 0, sz: .6 }); };   // bông hoa quay ra trước

  // ==================== Bác Bảo Vệ Chó Xù ====================
  const FUR = '#e3a869', XU = '#b9743c', NAVY = '#3558a8', NAVY2 = '#253c78', RED = '#f04f4f';
  // thổi còi, tay trái giơ biển ốc sên
  const thoiCoi = (v, t) => {
    const u = t % 3.2, th = u < 1.5, e = em(u, 1.5, .2); tay(v, 'armR', .15, .2, .62); tay(v, 'armL', .28, .12 + sin(t * 2.2) * .06, .66); dau(v, -.1 * e, e * sin(t * 26) * .025 + (1 - e) * sin(t * 1.4) * .25);
    v.J.body.scale.x = v.J.body.scale.z = 1 + e * .05; const g = v.tuyt; g.visible = th; g.luc = C.now; const k = .8 + (t * 5 % 1) * .5; g.scale.set(k, k, k);
  };
  // rón rén từng bước tại chỗ, giơ biển
  const ronRen = (v, t) => {
    const s = sin(t * 2.4), a = max(0, s), b = max(0, -s); v.J.legL.position.y = .55 + a * .24; v.J.legR.position.y = .55 + b * .24; v.J.legL.rotation.x = -a * .7; v.J.legR.rotation.x = -b * .7;
    tay(v, 'armL', .24, .2 + abs(s) * .1, .66); tay(v, 'armR', -.5, -.3 + s * .12, .3); v.J.body.rotation.z = s * .07; dau(v, .08, sin(t * .8) * .35, -s * .1); v.g.position.y = abs(s) * .05;
  };
  // ấn thử bập bênh, gật gù
  const anThu = (v, t) => { const u = max(0, sin(t * 3)); tay(v, 'armR', .12, -.62 - u * .1, .5 - u * .2); tay(v, 'armL', .35, -.5, .35); dau(v, .3 - u * .08, sin(t * .7) * .15); v.J.body.scale.y = 1 - u * .07; v.J.head.position.y = 1.5 - u * .08; };
  // giơ tay chào nghiêm
  const chaoNghiem = (v, t) => { const e = em(t % 5, 3.8, .45); tay(v, 'armR', -.3 - e * .12, -.6 + e * 1.22, .1 + e * .32 + e * (1 - e) * 1.6); dau(v, .18 - e * .26, 0); tay(v, 'armL', .22, .1, .66); v.J.body.scale.set(1.03, 1.02, 1.05); };

  C.npc({ id: 'npark1', name: 'Bác Bảo Vệ Chó Xù', block: 'park', at: [-5.7, -5.7], face: .2, areas: ['kn', 'tv'], face2: '🐩',
    viec: [{ at: [-5.7, -5.7], face: .2, anim: thoiCoi, s: 12, bong: '📢' }, { at: [8.3, -1.6], face: .1, anim: ronRen, s: 13, bong: '🤫' }, { at: [4.6, 16.3], face: -.4, anim: chaoNghiem, s: 10, bong: '🫡' }, { at: [-13.4, 8.6], face: -.35, anim: anThu, s: 11, bong: '🔧' }],
    hello: ['Tuýt! Đi nhẹ thôi con, đàn vịt con đang bơi kìa.', 'Bác nhắc đi nhẹ, mà còi của bác lại to nhất!', 'Bác đếm rồi, vòng quay có đúng tám cái ghế.', 'Bạn Ếch nhảy bịch bịch, bác tưởng voi chạy cơ!', 'Cô Ong cài hoa lên mũ bác, trông bác oai không?'],
    helloEn: [EN('Tweet! Walk softly, please!'), EN('Shh! The ducks are swimming.'), EN('Do you like my whistle?'), EN('Frog jumps so loudly!')],
    look: { kind: 'dog', color: FUR, top: NAVY, bottom: NAVY2, sleeve: NAVY, shoes: INK, s: 1.16,
      extraBody(p) {
        ong(p, 0, .8, 0, .505, .12, INK, { r2: .49 }); p.box(0, .79, .48, .2, .15, .05, GOLD);                                                     // thắt lưng
        ong(p, 0, 1.44, 0, .43, .12, WHITE, { r2: .395 }); p.box(0, 1.05, .42, .13, .36, .05, RED, { rx: -.17 }); p.box(0, 1.34, .39, .17, .1, .08, RED);   // cổ áo, cà vạt
        p.box(.24, 1.08, .37, .15, .17, .05, GOLD, { ry: .5, rx: -.15 }); for (const s of [-1, 1]) p.box(s * .37, 1.41, 0, .26, .06, .3, GOLD, { rz: -s * .2 });   // huy hiệu, cầu vai
        ong(p, 0, .72, -.5, .09, .5, FUR, { rx: -.75, seg: 5 }); cau(p, 0, 1.2, -.9, .27, XU);                                             // đuôi bông
      },
      extraHead(p) {
        for (const s of [-1, 1]) {                                                                                                                // tai xù, ria, lông mày
          for (const [x, y, z, r] of [[.64, .68, 0, .25], [.7, .22, .04, .29]]) cau(p, s * x, y, z, r, XU);
          cau(p, s * .17, .34, .57, .18, '#fff0d6', { sy: .75 }); p.box(s * .23, .79, .52, .24, .075, .07, XU, { rz: -s * .22 });
        }
        cau(p, 0, .27, .68, .07, '#ff7a8a', { k: 0, sz: .5 });                            // lưỡi
        ong(p, 0, .95, -.05, .56, .2, NAVY2, { r2: .58 }); p.cyl(0, 1.13, -.06, .6, .24, NAVY, { r2: .74, seg: 11 }); ong(p, 0, 1.06, -.05, .585, .07, GOLD);   // mũ kê-pi
        p.box(0, .97, .56, .78, .06, .4, INK, { rx: .22 }); p.cyl(0, 1.2, .6, .13, .06, GOLD, { rx: PI / 2 - .3, seg: 5 }); p.at(-.36, 1.21, .56, -.3, q => bong(q, 0, 0, .06, .17, '#ff8fc0'));   // lưỡi trai, huy hiệu, hoa cô Ong tặng
      },
      doPark(v) {
        gan(v.J.armR, 0, -.7, 0, p => p.at(0, -.14, .06, .5, q => {                                                                                // còi vàng to, quả bi đỏ
          q.cyl(0, -.07, .08, .17, .16, GOLD, { seg: 10 }); tron(q, 0, -.075, .08, .09, INK, 8); cau(q, .02, -.08, .07, .05, RED, { k: 0 }); q.box(-.06, -.06, .27, .14, .14, .3, GOLD); q.box(-.06, -.07, .3, .1, .02, .06, INK);
        }));
        gan(v.J.armL, 0, -.7, 0, p => {                                                                                                            // biển tròn ốc sên: đi chậm, đi nhẹ
          ong(p, 0, 0, -.12, .045, .62, WHITE, { rx: PI / 2, seg: 5 }); p.cyl(0, -.035, .82, .42, .07, RED, { seg: 13 }); tron(p, 0, -.05, .82, .34, WHITE, 13); [[.34, WHITE, 11], [.17, '#ff9f43', 8], [.08, '#ffe0a8', 6]].forEach(([r, c, n], i) => tron(p, 0, .045 + i * .008, .82, r, c, n, { rx: PI }));
          p.at(0, -.06, .7, 0, q => {                                                                                                              // ốc sên vẽ trên mặt biển (mặt biển quay xuống khi tay thả)
            q.box(-.02, -.005, -.02, .44, .02, .1, '#6cc94a', { flat: 1 }); tron(q, .2, -.01, .08, .08, '#6cc94a', 8); for (const x of [.16, .24]) q.box(x, -.005, .19, .025, .02, .12, '#5fae3f');
            tron(q, -.05, -.015, .13, .17, '#ff9f43', 12); tron(q, -.05, -.02, .13, .11, '#ffe0a8', 10); tron(q, -.05, -.025, .13, .055, '#ff9f43', 8);
          });
        });
        v.tuyt = gan(v.J.head, -.05, .36, .95, p => { for (let i = 0; i < 3; i++) { const a = -2.2 + i * .6; p.box(sin(a) * .5 - .1, cos(a) * .5 - .1, .08, .07, .24, .05, i % 2 ? GOLD : '#ff8a3d', { rz: -a, flat: 1 }); } });
        v.tuyt.visible = false; canh(v.tuyt, () => { v.tuyt.visible = false; });
      } } });

  // ==================== Cô Ong Trồng Hoa ====================
  const VANG = '#ffd23f', NAU = '#4a2f22', HONG = '#ff8fc0', BINH = '#35bcd6';
  // tưới: bình nghiêng, nước rơi, người lắc lư theo điệu hát
  const tuoi = (v, t) => {
    const s = sin(t * 1.5); tay(v, 'armR', -.1 + s * .16, -.02, .68); tay(v, 'armL', .5, -.25 + sin(t * 3) * .1, .25); dau(v, .2, -.15 + s * .12, sin(t * 3) * .09); v.J.body.rotation.z = s * .05; v.g.position.y = abs(sin(t * 3)) * .04;
    const b = v.binh, j = v.J.armR.rotation; b.luc = C.now; b.rotation.set(.62 - j.x, 0, 0); const n = v.nuoc; n.visible = true; n.luc = C.now; n.position.set(-.76 + s * .15, 0, 1.52); n.children[0].position.y = -(t * 1.9 % 1) * .26;
  };
  // hát ngân nga, dang tay nhún nhảy
  const hat = (v, t) => { const s = sin(t * 2.6); tay(v, 'armL', .66, .05 + s * .25, .05); tay(v, 'armR', -.06, -.6 + s * .06, .36); dau(v, -.12, s * .22, s * .16); v.J.body.rotation.z = -s * .09; v.J.body.rotation.y = s * .2; v.g.position.y = .06 + abs(s) * .14; v.J.legL.rotation.x = s * .2; v.J.legR.rotation.x = -s * .2; };

  C.npc({ id: 'npark2', name: 'Cô Ong Trồng Hoa', block: 'park', at: [-14.9, -3.4], face: -.3, areas: ['kh', 've'], face2: '🐝',
    viec: [{ at: [-14.9, -3.4], face: -.3, anim: tuoi, s: 14, bong: '💧' }, { at: [-4.2, -2.55], face: -1.52, anim: tuoi, s: 11, bong: '🐰' }, { at: [14.7, -2.8], face: 0, anim: tuoi, s: 14, bong: '🌼' }, { at: [-16.05, 9.05], face: .5, anim: hat, s: 12, bong: '🎶' }],
    hello: ['Vo ve vo ve, hoa ơi dậy uống nước nào!', 'Cô hát thì hoa nở, cô nín thì hoa ngáp đấy.', 'Hôm qua cô tưới nhầm mũ của Cô Vịt, ướt nhẹp!', 'Bác Chó Xù thổi còi làm nụ hoa giật mình nở luôn.', 'Con thỏ bằng lá kia, ngày nào cô cũng gội đầu cho.'],
    helloEn: [EN('Buzz buzz! Hello, sweetie!'), EN('I water the flowers.'), EN('Flowers love my song!'), EN('Smell this pink flower!')],
    look: { kind: 'duck', color: VANG, top: VANG, bottom: NAU, sleeve: NAU, shoes: HONG, s: 1.04,
      extraBody(p) {
        ong(p, 0, .4, 0, .72, .5, VANG, { r2: .47 }); for (const [y, r, r2] of [[.47, .7, .635], [.76, .54, .49], [1.1, .48, .45]]) ong(p, 0, y, 0, r, .14, NAU, { r2 });   // váy, sọc ong
        cau(p, 0, .86, -.66, .42, VANG, { sz: .75 }); cau(p, 0, .76, -.93, .39, NAU, { sz: .7 }); cau(p, 0, .66, -1.14, .31, VANG, { sz: .7 }); ong(p, 0, .57, -1.3, .11, .32, INK, { r2: 0, rx: -PI / 2 - .3, seg: 5 });   // bụng ong, kim
        p.box(0, .5, .5, .6, .46, .2, '#ff9ec8', { rx: -.32 }); p.box(0, .62, .6, .38, .2, .1, WHITE, { rx: -.2 }); for (const [x, c] of [[-.12, '#ff5f52'], [.01, WHITE], [.14, '#b48cff']]) cau(p, x, .88, .6, .085, c, { k: 0 });   // tạp dề, túi hoa
        ong(p, 0, 1.42, 0, .43, .1, WHITE, { r2: .405 });
      },
      extraHead(p) {
        p.raw(hinh('toc', T => new T.SphereGeometry(1, 12, 5, 0, PI * 2, 0, 1.72)), 0, .58, -.05, .665, .64, .665, NAU, { rx: -.62 });                 // mái tóc nâu
        for (const s of [-1, 1]) { ong(p, s * .2, 1.06, .1, .035, .5, NAU, { rz: -s * .35, rx: .15, seg: 4 }); cau(p, s * .39, 1.56, .18, .14, HONG); }   // râu
        cau(p, 0, .44, .6, .25, '#ffe99a', { k: 2, sx: 1.05, sy: .8, sz: 1.1 }); cau(p, 0, .56, .83, .065, NAU, { k: 0 }); cuoi(p, .355, .85, .062);       // mõm, mũi, miệng cười
        ong(p, 0, .93, -.07, .6, .12, '#7ed957', { r2: .54, rx: -.1 }); bong(p, 0, 1.06, .5, .21, WHITE, 6); p.at(.38, 1, .36, .7, q => bong(q, 0, 0, .06, .15, '#ff7a6b'));   // băng đô hoa
      },
      doPark(v) {
        v.binh = gan(v.J.armR, 0, -.7, 0, p => {                                                                                                   // bình tưới xanh, có mặt hoa
          p.at(-.3, -.52, .04, 0, q => {
            q.cyl(0, 0, 0, .27, .4, BINH, { r2: .23, seg: 10 }); ong(q, 0, .06, 0, .28, .07, WHITE); ong(q, 0, .08, .2, .055, .56, BINH, { rx: .95, seg: 5 }); q.cyl(0, .39, .63, .07, .11, GOLD, { r2: .15, rx: .95, seg: 8 });
            q.raw(hinh('quai', T => new T.TorusGeometry(.27, .04, 4, 7, PI)), 0, .4, 0, 1, .8, 1, '#1f93ab', { ry: PI / 2 });
          });
          p.box(-.15, .08, .04, .34, .07, .07, '#1f93ab');
        }); canh(v.binh, () => v.binh.rotation.set(0, 0, 0));
        v.nuoc = gan(v.g, 0, 0, 0, p => { for (let i = 0; i < 4; i++) for (const x of [-.08, .08]) cau(p, x * (1 + i * .3), .32 + i * .26 + x, (3 - i) * .06 + abs(x + .08) * .6, .05, '#62cdf7', { k: 0, sy: 1.8 }); });
        v.nuoc.visible = false; canh(v.nuoc, () => { v.nuoc.visible = false; });
        gan(v.J.armL, 0, -.7, 0, p => { ong(p, 0, -.06, -.05, .05, .32, '#ff8a3d', { rx: PI / 2, seg: 5 }); p.box(0, -.09, .38, .22, .06, .3, '#c9d4e0'); });   // bay xới đất
        const c = gan(v.J.body, 0, 1.28, -.36, p => { for (const s of [-1, 1]) { cau(p, s * .62, .28, -.08, .56, '#d9f4ff', { sy: .55, sz: .1, rz: s * .55 }); cau(p, s * .48, -.14, -.06, .36, '#bfeaf9', { sy: .6, sz: .12, rz: -s * .35 }); } });   // cánh vỗ vo ve
        c.children[0].onBeforeRender = () => { c.scale.x = .9 + sin(C.now * 22) * .13; };
      } } });

  // ==================== Bạn Ếch Tập Nhảy ====================
  const ECH = '#35b58b', BUNG = '#e2ffd0', CAM = '#ff7a3d', TIM = '#7a5cf0';
  // số trên ngực đổi theo từng bước nhảy: cùng một tấm, chỉ dời khung ảnh
  const so = (v, n) => { if (v.soN === n) return; v.soN = n; const a = v.so.geometry.attributes.uv, u = v.uv[n - 1]; a.setXY(0, u[0], u[1]); a.setXY(1, u[2], u[1]); a.setXY(2, u[2], u[3]); a.setXY(3, u[0], u[3]); a.needsUpdate = true; };
  const dem = (t, n) => Math.floor(t) % n + 1;
  // nhảy dây: dây qua dưới chân đúng lúc người bay lên
  const nhayDay = (v, t) => {
    const f = t * .8, a = f * 2 * PI, h = max(0, cos(a)); so(v, dem(f + .5, 10)); v.g.position.y = h * .5; v.J.legL.position.y = v.J.legR.position.y = .55 + h * .12; v.J.legL.rotation.x = v.J.legR.rotation.x = h * .35; v.J.body.scale.y = 1 - max(0, -cos(a)) * .06;
    const r = sin(a) * .08; tay(v, 'armL', .52, -.42 + r, .2); tay(v, 'armR', -.52, -.42 + r, .2); dau(v, -.05 + h * .08, 0, sin(a / 2) * .06);
    const d = v.day; d.visible = true; d.luc = C.now; d.rotation.x = -a; d.scale.set(1, 1.62 - cos(a) * .42, 1); v.cuon.visible = false;
  };
  // nhảy cóc: ngồi thụp, bật cao, giơ tay
  const nhayCoc = (v, t) => {
    const f = t * .62, u = f % 1, q = u < .4 ? sin(u / .4 * PI / 2) : u < .5 ? 1 - (u - .4) * 10 : u > .9 ? sin((u - .9) * 10 * PI) * .45 : 0, b = u > .48 && u < .92 ? sin((u - .48) / .44 * PI) : 0; so(v, dem(f + .5, 10));
    v.g.position.y = b * 1.05 - q * .2; for (const [k, s] of [['legL', 1], ['legR', -1]]) { const l = v.J[k]; l.position.y = .55 + q * .2 / .9; l.rotation.z = s * (q * .5 + b * .3); l.rotation.x = b * .5; } v.J.body.scale.set(1 + q * .1, 1 - q * .12, 1 + q * .1); v.J.head.position.y = 1.5 - q * .16;
    tay(v, 'armL', .35 + b * .2, -.5 + b * 1.2, .4 - b * .2); tay(v, 'armR', -.35 - b * .2, -.5 + b * 1.2, .4 - b * .2); dau(v, q * .1 - b * .2, 0);
  };
  // khởi động: nghiêng người vươn tay từng bên
  const vuonVai = (v, t) => { const s = sin(t * 1.6), k = Math.sign(s) * Math.sqrt(abs(s)); so(v, dem(t * 1.6 / PI, 4)); tay(v, 'armL', .4 - max(0, -k) * .05, -.3 + max(0, -k) * 1.1, .18); tay(v, 'armR', -.4 + max(0, k) * .75, -.3 + max(0, k) * 1.1, .18); v.J.body.rotation.z = -k * .13; dau(v, 0, 0, -k * .2); v.J.legL.rotation.z = .16; v.J.legR.rotation.z = -.16; };

  C.npc({ id: 'npark3', name: 'Bạn Ếch Tập Nhảy', block: 'park', at: [12.4, 7.8], face: -.35, areas: ['toan', 'so'], face2: '🐸',
    viec: [{ at: [12.4, 7.8], face: -.35, anim: nhayDay, s: 14, bong: '🔢' }, { at: [12, -1.4], face: -.2, anim: nhayCoc, s: 13, bong: '💪' }, { at: [12.6, 3], face: -.3, anim: vuonVai, s: 9, bong: '🤸' }, { at: [-14.6, 15], face: .4, anim: nhayCoc, s: 12, bong: '🔢' }],
    hello: ['Một, hai, ba, bịch! Tớ lại nhảy trúng vũng nước rồi.', 'Số trên áo tớ tự đếm hộ, tớ chỉ lo nhảy thôi!', 'Tớ nhảy qua được cái bóng của chú voi rồi đấy!', 'Bác Chó Xù bảo nhảy nhẹ thôi, chân tớ cứ kêu bịch.', 'Cô Ong hát nhanh thì tớ nhảy nhanh, mệt phờ luôn!'],
    helloEn: [EN('One, two, three, jump!'), EN('Ribbit! Jump with me!'), EN('Look at my number!'), EN('Oops! I jumped too high.')],
    look: { kind: 'frog', color: ECH, top: GOLD, bottom: TIM, sleeve: ECH, shoes: CAM, s: .94,
      extraBody(p) {
        ong(p, 0, .5, 0, .56, .36, TIM, { r2: .5 }); ong(p, 0, .84, 0, .51, .07, WHITE, { r2: .5 }); ong(p, 0, 1.47, 0, .425, .08, CAM, { r2: .4 });       // quần đùi, cổ áo
        for (const s of [-1, 1]) { p.box(s * .53, .52, 0, .06, .32, .12, WHITE); }
      },
      extraHead(p) {
        for (const s of [-1, 1]) { cau(p, s * .31, 1.13, .1, .19, WHITE, { k: 2 }); p.ball(s * .3, 1.13, .22, .115, INK, { seg: 6 }); p.ball(s * .3 + .035, 1.18, .315, .035, WHITE, { seg: 5 }); }
        p.ball(0, .36, .16, .54, BUNG, { seg: 9, sy: .62, sz: .97 }); p.box(0, .385, .665, .3, .04, .05, '#b03a4a'); for (const s of [-1, 1]) p.box(s * .2, .41, .635, .14, .04, .05, '#b03a4a', { rz: s * .6, ry: s * .45 });
        for (const [x, y, z, r] of [[.36, .92, -.24, .13], [-.12, .5, -.54, .16]]) cau(p, x, y, z, r, '#228a68');                                    // đốm lưng đầu
        ong(p, 0, .72, 0, .625, .17, CAM, { r2: .56, seg: 16 }); ong(p, 0, .775, 0, .618, .05, WHITE, { r2: .598, seg: 16 });                          // băng đô thể thao, nơ sau gáy
        for (const s of [-1, 1]) p.box(s * .13, .5, -.66, .13, .32, .05, CAM, { rz: s * .4, rx: .25 });
      },
      doPark(v) {
        for (const k of ['armL', 'armR']) gan(v.J[k], 0, -.7, 0, p => { ong(p, 0, .12, 0, .165, .15, CAM, { seg: 7 }); });
        const b = gan(v.J.body, 0, .92, .47, p => { p.box(0, -.03, -.03, .56, .54, .05, CAM, { rx: -.12 }); p.sign(0, 0, 0, '1', { w: .48, h: .48, bg: '#fffdf6', fg: '#e2503f', board: false, rx: -.12 }); });   // bảng số trên ngực
        v.so = b.children[1]; v.soN = 1; v.uv = []; for (let i = 1; i <= 10; i++) v.uv.push(C.atlas.put(String(i), { bg: '#fffdf6', fg: '#e2503f', board: false, rx: -.12, w: .48, h: .48 }));
        v.cuon = gan(v.J.armL, 0, -.7, 0, p => { for (const a of [-1, 1]) p.raw(hinh('cuon', T => new T.TorusGeometry(1, .13, 3, 12)), a * .05, -.21, a * .04, .25, .27, .25, '#ff5fa2', { ry: PI / 2 + a * .16 }); });   // dây cuộn hai vòng xách trong tay
        v.day = gan(v.J.body, 0, 1.0, .16, p => { p.raw(hinh('day', T => new T.TorusGeometry(1, .035, 3, 16, PI).rotateZ(PI)), 0, 0, 0, .96, .98, 1.3, '#ff5fa2'); for (const s of [-1, 1]) ong(p, s * .82, 0, 0, .06, .3, WHITE, { rz: -s * PI / 2, seg: 5 }); });
        v.day.visible = false; canh(v.day, () => { v.day.visible = false; v.cuon.visible = true; });
      } } });
})();


G.CITY.npc({ id: 'thitruong', name: 'Bác Gấu Thị Trưởng', block: 'plaza', at: [-13, 3.5], areas: ['tv', 'kn'], face2: '🐻', look: { kind: 'bear', top: '#3f6fd8', belly: '#ffffff', tie: '#ff4d5e', hat: 'top', hatColor: '#2b2140' }, hello: ['Chào con! Thành phố vui hơn vì có con đó.'] });


// Người dân Quảng Trường: Cô Sóc Bán Bóng (chùm bóng bay, nói liến thoắng), Ông Rùa Đồng Hồ (chìa lên dây cót cắm trên mai), Bạn Chuột Vĩ Cầm (mũ nồi, kéo đàn dạo)
// Đồ nghề nằm trong thân người (p.part). Mỗi hình, dáng nghỉ đặt đồ về chỗ cất trước, rồi việc đang làm mới lấy ra, nên đi bộ hay trò chuyện lúc nào đồ cũng đúng chỗ.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', GOLD = '#ffc933';
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), soft = u => { u = clamp(u); return u * u * (3 - 2 * u); };
  // tay (s = 1 trái, -1 phải) chỉ về hướng (x, y, z) tính từ vai; H là chỗ bàn tay
  const H = { x: 0, y: 0, z: 0 };
  const arm = (v, s, x, y, z, len = .72) => { const o = v.J[s > 0 ? 'armL' : 'armR'], n = Math.hypot(x, y, z) || 1; o.rotation.z = Math.asin(x / n); o.rotation.x = Math.atan2(-z, -y); H.x = s * .46 + x / n * len; H.y = 1.42 + y / n * len; H.z = z / n * len; };
  const to = (v, s, x, y, z) => arm(v, s, x - s * .46, y - 1.42, z);         // đưa tay tới một điểm
  const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); };
  const head = (v, x, y, z = 0) => { v.J.head.rotation.set(x, y, z); };
  const shut = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                   // nhắm mắt
  const nghieng = (x, y, z) => ({ rz: -Math.asin(x / Math.hypot(x, y, z)), rx: Math.atan2(z, y) });          // xoay trục đứng của khối về hướng (x, y, z)
  const vong = (q, x, y, z, r, k, c, o = {}) => q.raw(new q.T.TorusGeometry(r, k, 4, 8), x, y, z, 1, 1, 1, c, o);
  const job = f => (v, t) => { if (v.do) f(v, t, v.do); };

  // ================= Cô Sóc Bán Bóng =================
  const holdUp = (v, d, t, x, y, z, tilt = 0) => { arm(v, -1, x, y, z); at(d.chum, H.x, H.y, H.z, tilt + sin(t * 1.1) * .05, sin(t * .7) * .25, sin(t * 1.6) * .07); const b = d.moi; b.visible = d.day.visible = true; d.no.visible = false; b.scale.setScalar(1); d.day.scale.y = 1; b.rotation.set(d.chum.rotation.x, 0, d.chum.rotation.z + sin(t * 1.9) * .03); b.position.set(0, 2, 0).applyEuler(b.rotation).add(d.chum.position); };
  const soc = {
    rest(v, t, d, anim) { if (anim === 'cheer') holdUp(v, d, t, -.7, .6, .2); else holdUp(v, d, t, -.62, -.12, .6, anim === 'walk' ? -.16 : 0); },
    // rao hàng: nói liến thoắng, nhún nhún, tay trái chỉ hết bên này tới bên kia
    rao: job((v, t, d) => { const h = abs(sin(t * 6)); v.g.position.y = h * .1; holdUp(v, d, t, -.62, .05 + h * .25, .55); arm(v, 1, .55 + sin(t * 5) * .35, .3 + sin(t * 7.3) * .35, .6); head(v, sin(t * 13) * .06, sin(t * 2.2) * .4, sin(t * 4.4) * .1); }),
    // buộc một quả bóng vào lưng ghế
    buoc: job((v, t, d) => { const b = d.moi; d.no.visible = true; d.day.scale.y = .6; at(b, .5 + sin(t * 1.4) * .05, 2.5, 1.02, .02, 0, -sin(t * 1.4) * .06); to(v, 1, .5 + cos(t * 6) * .1, 1.36 + sin(t * 6) * .1, .8); v.J.body.rotation.x = .06; head(v, .24 + sin(t * 3) * .04, .08, .08 * sin(t * 1.7)); }),
    // gió thổi, chùm bóng nhấc bổng cô lên, hai chân đạp đạp
    bay: job((v, t, d) => { const u = t % 6, k = soft(u / 1.2) * soft((5.4 - u) / 1); holdUp(v, d, t, -.62 + k * .1, -.12 + k * 1.05, .6 - k * .4); v.g.position.y = k * (.62 + sin(t * 2.4) * .14); v.g.rotation.z = -k * (.1 + sin(t * 1.9) * .1); v.J.legL.rotation.x = k * sin(t * 11) * .75; v.J.legR.rotation.x = -k * sin(t * 11) * .75; arm(v, 1, .8, k * (.3 + sin(t * 10) * .5) - (1 - k) * .6, .3); head(v, -.15 * k, sin(t * 2) * .25, 0); }),
    // thổi bóng mới: to dần, to dần... tuột tay bay xì xì
    thoi: job((v, t, d) => { const u = t % 5.6, b = d.moi, g = clamp(u / 3.4), puff = u < 3.4 ? abs(sin(u * 3.2)) : 0; d.day.visible = false; b.visible = u < 4.7;
      if (u < 3.6) { b.scale.setScalar(.3 + g * .85 + puff * .05); at(b, 0, 1.76, .7, 1.95); arm(v, 1, -.2, .22, .66); head(v, .08 - puff * .1, 0, 0); v.J.body.scale.y = 1 + puff * .04; }
      else { const w = (u - 3.6) / 1.1; b.scale.setScalar(Math.max(.05, 1.15 - w)); at(b, sin(w * 9) * .7, 1.9 + w * 1.7, .8 + cos(w * 9) * .4, w * 14, 0, w * 9); arm(v, 1, .5, .75, .5); head(v, -.3, sin(w * 9) * .4, 0); } }),
  };
  C.npc({
    id: 'nplaza1', name: 'Cô Sóc Bán Bóng', block: 'plaza', at: [12.3, 6.9], face: -PI / 2, areas: ['toan', 'en'], face2: '🐿️',
    hello: ['Bóng đây bóng đây! Đỏ nè, xanh nè, vàng nè, tròn vo nè!', 'Cô nói hơi nhanh hả? Tại bóng cứ đòi bay đi hoài!', 'Hôm qua gió to quá, cô bay vèo qua đài phun nước!', 'Ông Rùa mua bóng từ sáng, giờ mới đi tới nơi đó!', 'Bạn Chuột kéo đàn là bóng của cô nhảy múa hết trơn!'],
    helloEn: [EN('Balloons! Red, blue, yellow!'), EN('Whoosh! I can fly!'), EN('Hold on tight, little balloon!'), EN('Mouse plays. My balloons dance!')],
    viec: [
      { at: [12.3, 6.9], face: -PI / 2, anim: soc.rao, s: 14, bong: '🎈' },
      { at: [10.6, -8], face: -PI / 2, anim: soc.buoc, s: 11, bong: '🎀' },
      { at: [9.8, -1], face: .2, anim: soc.bay, s: 18, bong: '💨' },
      { at: [-12.5, 12.3], face: 1.2, anim: soc.thoi, s: 17, bong: '😤' }],
    look: { kind: 'cat', color: '#b9642c', top: '#22a699', bottom: '#22a699', sleeve: '#fff6e0', shoes: '#ff5f7e', tail: false, s: 1.04,
      extraBody(p) {
        const F = '#b9642c', L = '#e59a55', CR = '#ffe9c8';
        // váy xoè viền vàng, tạp dề có túi, cổ hồng
        p.cyl(0, .4, 0, .72, .42, '#22a699', { r2: .5, seg: 12 }); p.cyl(0, .38, 0, .74, .1, '#ffd23f', { seg: 12, open: true }); p.box(0, .47, .68, .62, .74, .1, '#ffffff', { rx: -.36 }); p.box(0, .57, .71, .42, .26, .06, '#ff8fab', { rx: -.36 }); p.cyl(0, 1.36, 0, .45, .17, '#ff8fab', { r2: .4, seg: 14, open: true });
        // đuôi xù khổng lồ cong lên sau lưng
        for (const [x, y, z, r, c, g] of [[.05, .78, -.76, .32, F, 6], [.3, 1.2, -1.08, .47, F, 6], [.66, 1.8, -1.1, .54, L, 7], [.98, 2.36, -1.2, .38, CR, 6]]) p.ball(x, y, z, r, c, { seg: g });
        // chùm bóng: gốc ở bàn tay phải; quả vàng có dây riêng để buộc, để thổi
        p.part(-.97, 1.32, .5, q => { [[-.1, 2.5, -.55, '#ff4d5e', .46], [-.85, 2.1, -.2, '#a77bff', .43], [-.5, 1.5, .15, '#3fa9f5', .41], [.2, 1.62, -.8, '#ff8fd0', .4], [-.62, 1.6, -.8, '#7ed957', .42]].forEach(([x, y, z, c, r], i) => {
          const l = Math.hypot(x, y - r, z); q.ball(x, y, z, r, c, { seg: 7, sy: 1.15 }); q.cyl(0, 0, 0, .014, l, '#fffaf0', { seg: 3, flat: 1, ...nghieng(x, y - r, z) }); if (i < 4) q.box(x - r * .42, y + r * .45, z + r * .72, .07, .13, .03, '#ffffff', { flat: 1, rx: -.5, rz: -.5 }); }); });
        p.part(-.97, 3.32, .5, q => { q.ball(0, .46, 0, .42, '#ffd23f', { seg: 7, sy: 1.15 }); q.box(-.17, .62, .3, .07, .13, .03, '#ffffff', { flat: 1, rx: -.5, rz: -.5 }); q.part(0, 0, 0, w => w.cyl(0, -2, 0, .014, 2, '#fffaf0', { seg: 3, flat: 1 })); });
      },
      extraHead(p) {
        for (const s of [-1, 1]) { p.cone(s * .37, .98, .05, .13, .3, '#ffb59a', { seg: 4, rz: -s * .25 }); p.box(s * .045, .17, .67, .075, .13, .04, '#ffffff', { flat: 1 }); }      // lòng tai, hai răng
        // chó bóng bay xoắn làm cài tóc
        const B = '#ff5fa2'; p.ball(0, 1.32, .06, .1, B, { seg: 5, sz: 2.1 }); for (const z of [-.1, .2]) p.box(0, 1.1, z, .2, .16, .09, B); p.box(0, 1.36, .22, .1, .24, .1, B); p.box(0, 1.52, .32, .12, .11, .26, B); p.box(0, 1.36, -.16, .07, .22, .07, B, { rx: -.4 });
      } },
  });

  // ================= Ông Rùa Đồng Hồ =================
  const rua = {
    rest(v, t, d, anim) {
      d.khan.visible = false; at(d.chia, 0, 1.02, -.78, -PI / 2, t * (anim === 'walk' ? 1.6 : .5)); at(d.qua, -.2, .84, .53, -.12); v.J.legL.position.y = v.J.legR.position.y = .55;
      if (anim === 'walk') { const s = sin(t * 3.2), c = cos(t * 3.2), J = v.J; J.legL.rotation.x = s * .32; J.legR.rotation.x = -s * .32; J.armL.rotation.x = -s * .22; J.armR.rotation.x = s * .22; J.armL.rotation.z = .26; J.armR.rotation.z = -.26; J.legL.position.y = .55 + Math.max(0, -c) * .04; J.legR.position.y = .55 + Math.max(0, c) * .04; v.g.position.y = abs(c) * .03; J.body.rotation.set(.05, 0, s * .05); head(v, .08, 0, s * .06); }
    },
    // lên dây: cắm chìa vào hộp dưới đồng hồ, vặn từng nấc
    len: job((v, t, d) => { const n = Math.floor(t / .9), a = (n + soft((t / .9 - n) / .55)) * PI / 2, w = a % PI; d.quay = t; at(d.chia, 0, 1.13, 1.1, -PI / 2, a); const y = sin(w) * .1; to(v, 1, .17, 1.14 + y, .62); to(v, -1, -.17, 1.14 - y, .62); v.J.body.rotation.x = .05; head(v, .16 + y, sin(t * .5) * .08, sin(a * 2) * .04); }),
    // so giờ: nhìn đồng hồ quả quýt rồi ngước nhìn đồng hồ phố, gật gù
    so: job((v, t, d) => { const u = t % 7, k = soft((u - 3) / .7) * soft((6.7 - u) / .7); to(v, -1, -.12, 1.16, .62); at(d.qua, -.1, 1.22, .72, -.75); arm(v, 1, .35, -.9 + k * 1.15, .3 + k * .4); head(v, .32 - k * .62 + (u > 4 ? sin(t * 5) * .05 * k : 0), 0, .06); }),
    // lau hộp đồng hồ cho bóng
    lau: job((v, t, d) => { to(v, 1, .12 + cos(t * 3) * .17, 1.22 + sin(t * 3) * .13, .8); d.khan.visible = true; at(d.khan, H.x, H.y, H.z + .12, 0, 0, sin(t * 3) * .3); arm(v, -1, -.35, -.8, -.25); head(v, .12, cos(t * 3) * .1, .05); }),
    // ngủ gật, chốc chốc giật mình
    ngu: job((v, t, d) => { const u = t % 8, k = u < 6.6 ? soft(u / 2.5) : 0, j = u > 6.6 ? sin((u - 6.6) / 1.4 * PI) : 0; arm(v, 1, -.3, -.6, .45); arm(v, -1, .3, -.6, .45); head(v, .4 * k + sin(t * 1.4) * .04 * k - j * .2, j * sin(t * 9) * .3, .16 * k); v.J.body.rotation.x = .08 * k; v.J.body.scale.y = 1 + sin(t * 1.4) * .025 * k; v.g.position.y = j * .1; d.chia.rotation.y = sin(t * 1.4) * .25; if (u > .8 && u < 6.6) shut(v, t); }),
  };
  C.npc({
    id: 'nplaza2', name: 'Ông Rùa Đồng Hồ', block: 'plaza', at: [13.9, -9], face: PI / 2, areas: ['so', 'kn'], face2: '🐢',
    hello: ['Khoan... khoan đã con... ông đang... đi tới đây...', 'Cạch, cạch, cạch. Đồng hồ ăn no dây cót rồi đó!', 'Ông đi từ hàng cây kia, tới đây là hết buổi sáng.', 'Trên lưng ông có chìa khoá, con đừng vặn, ông chạy mất!', 'Cô Sóc nói nhanh quá, ông mới nghe kịp câu hôm qua.'],
    helloEn: [EN('Slow and steady, my dear.'), EN('Tick, tock! Tick, tock!'), EN('I wind the big clock.'), EN('Is it nap time yet?')],
    viec: [
      { at: [13.9, -9], face: PI / 2, anim: rua.len, s: 16, bong: '🔑' },
      { at: [13.9, 15.4], face: PI / 2, anim: rua.so, s: 14, bong: '⌚' },
      { at: [-13.9, 15.4], face: -PI / 2, anim: rua.lau, s: 12, bong: '✨' },
      { at: [-11.2, 7], face: 1.1, anim: rua.ngu, s: 18, bong: '💤' }],                // ngủ xong băng qua sân về cột đầu, không đi xuyên chỗ bác Thị Trưởng đứng
    look: { kind: 'duck', color: '#9ccc74', top: '#8c3b52', bottom: '#5b4a6b', sleeve: '#fff3dc', shoes: '#7a4a2c', s: 1.12,
      extraBody(p) {
        const S = '#6f8f3a', D = '#4f6d2c', R = '#e8c878';
        // mai rùa: vòm lớn, viền vàng, các ô
        p.ball(0, 1, -.3, .84, S, { seg: 10, sz: .62 }); p.cyl(0, 1, -.36, .9, .14, R, { rx: PI / 2, seg: 13 });
        for (let i = 0; i < 6; i++) { const a = i * PI * .4 + PI / 2, k = i < 5 ? .46 : 0; p.cyl(cos(a) * k, 1 + sin(a) * k, -.62 - (k ? 0 : .13), .22, .1, D, { seg: 6, r2: .15, ...nghieng(cos(a) * k * 1.1, sin(a) * k * 1.1 + 1e-4, -.75) }); }
        p.cyl(0, 1.36, .02, .27, .34, '#9ccc74', { seg: 7, open: true }); p.cone(0, .5, -.72, .1, .36, '#9ccc74', { rx: -1.9, seg: 4 });                           // cổ, đuôi ngắn
        // áo gi lê: yếm bụng, nơ
        p.ball(0, .92, .3, .36, '#f6e3a8', { seg: 7, sz: .8, sy: 1.1 }); for (const s of [-1, 1]) { p.box(s * .33, .66, .36, .16, .72, .1, '#8c3b52', { rz: s * .08, rx: -.12, ry: s * .5 }); p.cone(s * .12, 1.42, .4, .11, .2, '#ff9f43', { rz: s * PI / 2, seg: 4 }); }
        // chìa lên dây cót vàng: gốc ở mũi chìa, hai tai chìa ở đầu kia
        p.part(0, 1.02, -.78, q => { q.cyl(0, 0, 0, .06, .5, GOLD, { seg: 5 }); for (const s of [-1, 1]) vong(q, s * .2, .62, 0, .17, .06, GOLD); q.box(0, .47, 0, .16, .16, .1, '#e09a1c'); });
        // đồng hồ quả quýt to
        p.part(-.2, .84, .53, q => { q.cyl(0, 0, -.04, .2, .07, GOLD, { rx: PI / 2, seg: 9 }); q.cyl(0, 0, .02, .155, .02, '#fffdf4', { rx: PI / 2, seg: 9, flat: 1 }); q.box(0, 0, .05, .03, .12, .01, INK); q.box(.035, -.01, .05, .09, .03, .01, INK); });
      },
      extraHead(p) {
        const F = '#9ccc74';
        p.ball(0, .38, .6, .31, F, { seg: 8, sy: .72 }); for (let i = -1; i <= 1; i++) p.box(i * .13, .27 + i * i * .035, .88 - i * i * .045, .15, .035, .04, '#4f6d2c', { ry: i * .4, rz: i * .45, flat: 1 });
        for (const s of [-1, 1]) { p.box(s * .07, .48, .85, .035, .035, .04, '#4f6d2c', { flat: 1 }); p.box(s * .26, .8, .56, .3, .09, .1, '#ffffff', { rz: -s * .28, ry: s * .4 }); }     // mõm rùa, lông mày bạc
        // mũ quả dưa gắn bánh răng
        p.cyl(0, .94, -.05, .7, .06, '#6b4630', { seg: 14 }); p.ball(0, .98, -.05, .47, '#7d5238', { seg: 9, sy: .9 }); p.cyl(0, .98, -.05, .49, .12, '#ff9f43', { seg: 12, open: true }); p.cyl(.2, 1.06, .38, .13, .06, GOLD, { rx: PI / 2, seg: 7 });
      } },
  });

  // ================= Bạn Chuột Vĩ Cầm =================
  // đàn kê dưới cằm trái, ngả ra trước; vĩ kéo ngang qua dây. Hai hướng này cố định, chỉ bàn tay phải chạy dọc theo cây vĩ
  const V0 = [.2, 1.47, .33], VD = [.448, -.04, .893], BD = [.93, .22, -.295]; let qv = null, qb = null, qt = null;
  const kits = () => { const T = window.THREE, Y = new T.Vector3(...VD).normalize(), Z = new T.Vector3(-.35, 1, 0); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); qv = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(Y, Z), Y, Z)); qb = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...BD).normalize()); };
  const keo = (v, d, t, sp, amp = .26) => {                                 // kéo đàn: sp là nhịp tay
    if (!qv) kits(); d.dan.position.set(...V0); d.dan.quaternion.copy(qv); to(v, 1, .45, 1.44, .8); const s = .62 + sin(t * sp) * amp, x = .35 - BD[0] * s, y = 1.55 - BD[1] * s, z = .62 - BD[2] * s; to(v, -1, x, y, z); d.vi.position.set(x, y, z); d.vi.quaternion.copy(qb); head(v, .1, .2, -.16 + sin(t * sp * .5) * .06);
  };
  const not = (d, t) => { d.not.visible = true; d.not.children.forEach((o, i) => { const u = (t * .32 + i / 2) % 1; o.position.set(1 + sin(u * 7 + i * 2) * .22, 1.3 + u * 1.9, .5); o.scale.setScalar(Math.max(.01, sin(u * PI))); o.rotation.z = sin(t * 3 + i) * .25; }); };
  const chuot = {
    rest(v, t, d) { d.not.visible = d.gia.visible = false; at(d.dan, .3, .62, -.58, 0, PI, .55); at(d.vi, -.42, .6, -.7, 0, 0, -.62); },
    // say sưa kéo đàn cho cá trong đài phun nước nghe, có lúc nhắm tịt mắt
    say: job((v, t, d) => { keo(v, d, t, 3.2); not(d, t); v.J.body.rotation.z = sin(t * 1.6) * .06; v.g.rotation.z = sin(t * 1.6) * .05; if (t % 6 < 3.4) shut(v, t); }),
    // vừa kéo vừa nhảy, xoay một vòng rồi cúi chào
    nhay: job((v, t, d) => { const u = t % 8; if (u < 6.2) { keo(v, d, t, 9, .16); not(d, t); v.g.position.y = abs(sin(t * 5)) * .16; v.J.legL.rotation.x = Math.max(0, sin(t * 5)) * -.7; v.J.legR.rotation.x = Math.max(0, -sin(t * 5)) * -.7; v.g.rotation.y = soft((u - 3) / 1.6) * PI * 2 + sin(t * 2.5) * .15 * (1 - soft((u - 2.6) / .4)); }
      else { const k = sin((u - 6.2) / 1.8 * PI); at(d.dan, .62, .82, .3, .15, .3, -.1); to(v, 1, .72, 1.05, .3); arm(v, -1, .5 * k - .2, -.6, .6 * k + .15); at(d.vi, H.x, H.y, H.z, .5 + k * .5, 0, .35); v.g.rotation.x = k * .42; head(v, k * .3, 0, 0); } }),
    // tập bài mới với giá nhạc: kéo vài nốt, ghé mắt nhìn, gãi đầu
    tap: job((v, t, d) => { const u = t % 8; d.gia.visible = true; if (u < 5.2) { keo(v, d, t, 4.4, .2); not(d, t); head(v, .16, -.05, -.1); } else { const k = soft((u - 5.2) / .4) * soft((8 - u) / .4); at(d.dan, .62, .82, .3, .15, .3, -.1); to(v, 1, .72, 1.05, .3); at(d.vi, .9, 1.2, .4, .15, 0, -.1); arm(v, -1, -.62, k * 1.22 - .6 + sin(t * 14) * .05 * k, .1); head(v, .22 * k, sin(t * 2) * .12, .2 * k); } }),
    // chỉnh dây: ôm đàn trước bụng, gảy tưng tưng, ghé tai nghe
    chinh: job((v, t, d) => { const u = t % 2.2, p = u < .5 ? sin(u / .5 * PI) : 0; at(d.dan, -.36, .86, .6, -.1, -.12, -.95); at(d.vi, -.42, .6, -.5, 0, 0, -.62); to(v, 1, .4, 1.32, .66); to(v, -1, -.12, 1.08 - p * .14, .68 + p * .08); head(v, .22 + p * .05, .12, -.22 + sin(t * 1.4) * .05); }),
  };
  C.npc({
    id: 'nplaza3', name: 'Bạn Chuột Vĩ Cầm', block: 'plaza', at: [11.5, -5.6], face: .5, areas: ['phonics', 'tv'], face2: '🐭',
    hello: ['Suỵt! Cá trong đài phun nước đang nghe tớ kéo đàn.', 'Tớ kéo bài Con Mèo, mà chính tớ lại sợ quá chừng!', 'Mũ nồi này giúp tớ kéo hay hơn, tớ tin thế!', 'Ông Rùa vỗ tay chậm lắm, hết bài rồi mới tới tiếng vỗ!', 'Cô Sóc vừa bán bóng vừa hát, hát nhanh hơn cả đàn tớ!'],
    helloEn: [EN('Listen! This is my violin.'), EN('The fish love my music!'), EN('Dance with me! One, two!'), EN('Do you like my red hat?')],
    viec: [
      { at: [11.5, -5.6], face: .5, anim: chuot.say, s: 15, bong: '🎻' },
      { at: [12, -1.3], face: -.6, anim: chuot.nhay, s: 16, bong: '🎶' },
      { at: [-1.8, 16.2], face: PI, anim: chuot.tap, s: 16, bong: '🎼' },
      { at: [2.6, 16.2], face: PI, anim: chuot.chinh, s: 11, bong: '👂' }],
    look: { kind: 'mouse', color: '#b7a596', top: '#ffffff', bottom: '#33457d', sleeve: '#ffffff', shoes: '#33457d', tail: false, s: .84,
      extraBody(p) {
        const N = '#33457d', R = '#e8364f', PK = '#f3a6ac';
        for (const y of [.86, 1.04, 1.22]) p.cyl(0, y, 0, .535 - (y - .55) * .15, .08, N, { r2: .523 - (y - .55) * .15, seg: 14, flat: 1, open: true });       // áo kẻ
        p.cyl(0, 1.36, 0, .47, .19, R, { r2: .4, seg: 8 }); p.box(-.2, .94, .5, .18, .48, .06, R, { rz: -.12, rx: -.1 }); p.box(-.05, 1.02, .5, .15, .38, .06, '#c9243c', { rz: .2, rx: -.1 });          // khăn quàng
        [[0, .5, -.4, 0, .42, -.85], [0, .42, -.85, .2, .6, -1.15], [.2, .6, -1.15, .1, .95, -1.25], [.1, .95, -1.25, -.12, 1.15, -1.12]].forEach(([a, b, c, x, y, z], i) => p.cyl(a, b, c, .075 - i * .012, Math.hypot(x - a, y - b, z - c) + .03, PK, { seg: 4, r2: .063 - i * .012, ...nghieng(x - a, y - b, z - c) }));       // đuôi dài hồng
        // vĩ cầm to: gốc ở chỗ kê cằm, cần đàn hướng +y, mặt đàn hướng +z
        p.part(.3, .62, -.58, q => q.at(0, 0, 0, 0, () => { const W = '#a8441c', L = '#f39a4a'; q.cyl(0, .18, -.05, .25, .13, W, { rx: PI / 2, seg: 10, top: L, flat: 1 }); q.cyl(0, .46, -.05, .195, .13, W, { rx: PI / 2, seg: 9, top: L, flat: 1 }); q.box(0, .4, .07, .075, .62, .05, INK); q.box(0, 1, .03, .11, .17, .1, W); q.box(0, .95, .03, .26, .04, .04, INK); q.box(0, .3, .08, .15, .035, .07, '#fff3dc'); q.box(0, .1, .1, .04, .84, .02, '#fffaf0', { flat: 1 }); }, 1.2));
        // cây vĩ: gốc ở tay cầm
        p.part(-.42, .6, -.7, q => { q.box(0, -.1, 0, .045, 1.25, .045, '#7a3f22'); q.box(.055, -.02, 0, .02, 1.12, .035, '#fffaf0', { flat: 1 }); q.box(.03, -.06, 0, .09, .12, .05, INK); });
      },
      extraHead(p) {
        for (const s of [-1, 1]) { p.cyl(s * .56, .985, .1, .22, .05, '#f7b6bd', { rx: PI / 2, seg: 8, flat: 1 }); for (const y of [.36, .45]) p.box(s * .46, y, .52, .36, .02, .02, '#6d6058', { rz: s * (y > .4 ? .14 : -.1), ry: s * .5 }); }
        p.box(0, .42, .69, .15, .16, .13, '#f0637a'); p.box(0, .19, .62, .1, .1, .04, '#ffffff', { flat: 1 });
        // mũ nồi đỏ đội lệch
        p.cyl(.02, .98, -.03, .45, .1, '#b81f38', { seg: 10, rz: -.12, open: true }); p.ball(.12, 1.13, -.05, .56, '#e8364f', { seg: 8, sy: .32, rz: -.18 }); p.box(.14, 1.27, -.05, .06, .15, .06, '#b81f38', { rz: -.2 });
      } },
  });

  // ================= đồ dùng thêm, dáng nghỉ, và đồng hồ phố gắn trên bốn cột đèn sẵn có của quảng trường =================
  let pho = null, kim = null, ob = null, old = -1; const CLK = [], wound = [-9, -9, -9, -9];
  const make = (f, to) => { const p = new C.Paint(); f(p); const m = p.mesh(); to.add(m); return m; };
  const note = c => p => { p.cyl(0, 0, -.04, .16, .08, c, { rx: PI / 2, seg: 6, flat: 1 }); p.box(.13, 0, 0, .055, .52, .06, c, { flat: 1 }); p.box(.23, .38, 0, .22, .12, .06, c, { flat: 1, rz: -.5 }); };
  function dress(id, K, build) {
    const n = C.who(id); if (!n) return; const v = n.v, k = v.J.body.children.slice(1), d = build(v, k), pose = v.pose; v.do = d; let x = n.x, z = n.z;
    v.pose = (anim, t) => {
      if (K === rua) { if (anim === 'walk' && n.duong && !n.to && !n.lead) { const dx = n.x - x, dz = n.z - z; if (Math.hypot(dx, dz) < .5) { n.x = x + dx * .5; n.z = z + dz * .5; } } x = n.x; z = n.z; }     // ông rùa đi chậm bằng nửa người khác
      v.g.rotation.set(0, 0, 0); v.J.body.rotation.x = 0; v.J.head.rotation.y = 0; pose(anim, t); K.rest(v, t, d, anim);
    };
    v.pose('idle', 0);
  }
  C.sys({
    id: 'nplaza2', lines: () => [],
    init() {
      const T = window.THREE, b = C.blocks.plaza; kits();
      dress('nplaza1', soc, (v, k) => { const no = make(p => { for (const s of [-1, 1]) p.cone(s * .08, -1.18, 0, .08, .16, '#ff5f7e', { rz: s * PI / 2, seg: 4 }); }, k[1]); return { chum: k[0], moi: k[1], day: k[1].children[1], no }; });
      dress('nplaza2', rua, (v, k) => ({ chia: k[0], qua: k[1], khan: make(p => { p.box(0, -.15, 0, .36, .32, .07, '#ff5d5d'); }, v.J.body) }));
      dress('nplaza3', chuot, (v, k) => { const not = new T.Group(); v.J.body.add(not); ['#8f6ae0', '#ff5f7e'].forEach(c => make(note(c), not));
        const gia = make(p => { p.box(0, 0, 0, .05, 1.08, .05, '#5b6478'); p.box(0, 0, 0, .55, .06, .4, '#5b6478'); p.box(0, 1, 0, .92, .6, .05, '#8a5a34', { rx: .3 }); p.box(0, 1.06, -.04, .8, .48, .04, '#fffdf4', { rx: .3, flat: 1 }); }, v.g); gia.position.set(-.35, 0, 1.45); gia.rotation.y = -.2; return { dan: k[0], vi: k[1], not, gia }; });

      // đồng hồ phố: hai mặt bắc và nam, hộp dây cót bên dưới có lỗ chìa hướng vào chỗ ông rùa đứng
      const p = new C.Paint(); for (const [x, z] of [[15.4, -9], [15.4, 15.4], [-15.4, 15.4], [-15.4, -9]]) {
        CLK.push([x, z]); const s = -Math.sign(x);
        p.box(x, .98, z, .56, .62, .46, '#2f8f83', { top: '#3fb5a5' }); p.box(x, 1.58, z, .66, .08, .56, GOLD); p.box(x, .92, z, .66, .08, .56, GOLD); p.cyl(x + s * .27, 1.27, z, .13, .05, GOLD, { rz: -s * PI / 2, seg: 10 }); p.cyl(x + s * .3, 1.27, z, .05, .05, INK, { rz: -s * PI / 2, seg: 6 });
        p.cyl(x, 2.35, z - .19, .68, .38, '#2f8f83', { rx: PI / 2, seg: 22 }); p.cone(x, 2.96, z, .16, .26, GOLD, { seg: 6 });
        for (const r of [0, PI]) p.at(x, 2.35, z, r, q => { q.ring(0, 0, .19, .63, .07, GOLD, { seg: 22 }); q.cyl(0, 0, .19, .59, .02, '#fffdf4', { rx: PI / 2, seg: 22, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; if (i % 3) q.ball(sin(a) * .49, cos(a) * .49, .215, .035, '#ff7a6b', { seg: 5, sz: .4, flat: 1 }); } [['12', 0], ['3', 1], ['6', 2], ['9', 3]].forEach(([c, i]) => q.sign(sin(i * PI / 2) * .43, cos(i * PI / 2) * .43 - .13, .225, c, { w: .28, h: .26, bg: 'none', fg: INK, board: false })); });
      }
      pho = p.mesh(); pho.position.set(b.x, .14, b.z); const hand = (w, l, c) => { const h = new C.Paint(); h.box(0, -.06, 0, w, l, .02, c, { flat: 1 }); h.ball(0, 0, .01, .05, c, { seg: 6, sz: .4, flat: 1 }); const m = new T.InstancedMesh(h.mesh().children[0].geometry, C.mat(), 8); m.frustumCulled = false; pho.add(m); return m; };
      kim = [hand(.075, .32, INK), hand(.05, .46, '#e8364f')]; ob = new T.Object3D(); C.scene.add(pho);
    },
    tick(now) {
      if (!pho) return; const P = C.player, b = C.blocks.plaza; pho.visible = !C.in && Math.hypot(P.x - b.x, P.z - b.z) < 90; if (!pho.visible) return;
      // ông rùa đang vặn ở cột nào thì kim cột đó quay tít, xong lại về đúng giờ thật
      const n = C.who('nplaza2'), d = n && n.v.do, dang = d && d.quay !== d.cu; if (d) d.cu = d.quay; let live = false;
      for (let i = 0; i < 4; i++) { if (dang && Math.hypot(n.x - b.x - CLK[i][0], n.z - b.z - CLK[i][1]) < 2.4) { if (now - wound[i] > .4 || wound[i] > now) CLK[i][2] = now; wound[i] = now; } if (now - wound[i] < 1.2) live = true; }
      const D = new Date(), m = D.getHours() * 60 + D.getMinutes(); if (!live && old === m) return; old = live ? -1 : m;
      for (let i = 0; i < 4; i++) {
        const c = CLK[i], u = now - wound[i], sp = u < 1.2 && u >= 0 ? sin((now - c[2]) * 1.4) * 60 * (1 - soft(u / 1.2)) : 0, mm = m + sp;
        for (let f = 0; f < 2; f++) for (let k = 0; k < 2; k++) { ob.position.set(c[0], 2.35, c[1] + (f ? -1 : 1) * (.235 + k * .02)); ob.rotation.set(0, f ? PI : 0, 0); ob.rotateZ(-(k ? mm / 60 : mm / 720) * 2 * PI); ob.updateMatrix(); kim[k].setMatrixAt(i * 2 + f, ob.matrix); }
      }
      kim[0].instanceMatrix.needsUpdate = kim[1].instanceMatrix.needsUpdate = true;
    },
  });
})();


G.CITY.npc({ id: 'nport', name: 'Thuyền Trưởng Vịt Bơ', block: 'port', at: [13, 4], face: -.45, areas: ['so', 'en'], face2: '🦆',
  look: { kind: 'duck', color: '#ffe169', top: '#2c4f9e', bottom: '#ffffff', sleeve: '#2c4f9e', shoes: '#ff9440', s: 1.12,
    extraHead(p) {
      // mũ thuyền trưởng: vành xanh, chóp trắng phồng, lưỡi trai đen, mỏ neo vàng
      p.cyl(0, .92, -.03, .53, .22, '#22336b', { seg: 16, r2: .56 }); p.cyl(0, 1.12, -.05, .57, .2, '#ffffff', { seg: 16, r2: .8 }); p.ball(0, 1.32, -.05, .8, '#ffffff', { seg: 16, sy: .22 });
      p.ring(0, .95, -.03, .55, .035, '#ffd23f', { rx: Math.PI / 2, seg: 16 }); p.ball(0, .93, .4, .42, '#2b2140', { seg: 12, sy: .14, sz: .75 });
      p.at(0, .93, .62, 0, q => { q.box(0, 0, 0, .045, .21, .04, '#ffd23f'); q.box(0, .15, 0, .16, .04, .04, '#ffd23f'); q.ball(0, .23, 0, .04, '#ffd23f', { seg: 6 }); for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); q.ball(Math.cos(a) * .13, .11 + Math.sin(a) * .11, 0, .028, '#ffd23f', { seg: 5 }); } });
      for (const s of [-1, 1]) { p.ball(s * .4, .4, .42, .11, '#ff9fb2', { seg: 7, sz: .4 }); }
      p.ball(0, .43, .7, .25, '#ff9440', { seg: 12, sy: .3, sz: 1.15 }); p.ball(0, .37, .66, .2, '#e87a2c', { seg: 10, sy: .3, sz: 1.05 });
    },
    extraBody(p) {
      // áo khoác hai hàng khuy, khăn quàng đỏ, cầu vai, ống nhòm, đuôi vịt
      for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.ball(s * .15, .84 + i * .19, .47 - i * .05, .045, '#ffd23f', { seg: 6 }); p.soft(s * .42, 1.42, 0, .32, .1, .36, '#ffd23f', { b: .04 }); }
      p.ring(0, 1.52, 0, .33, .09, '#f0584c', { rx: Math.PI / 2, seg: 14 }); p.cone(0, 1.5, .36, .24, .42, '#f0584c', { seg: 4, rx: Math.PI - .15, sz: .6 });
      p.cyl(0, .58, 0, .535, .09, '#ffd23f', { seg: 14 });
      p.ball(0, .72, -.55, .24, '#ffe169', { seg: 9, sz: 1.3 }); p.cone(0, .75, -.7, .17, .42, '#ffe169', { seg: 7, rx: -.7 });
    } },
  hello: ['Cạp cạp! Chào mừng con lên bến cảng!', 'Tàu Vui vừa cập bến, nhiều hàng lắm con ơi!', 'Con làm thuỷ thủ giúp bác nhé!'] });


// ===== Người dân Bến Cảng: Bác Hải Âu Câu Cá, Bạn Bạch Tuộc Bốc Hàng, Cô Rái Cá Vá Lưới =====
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fff8ea', RED = '#f0584c', YEL = '#ffc93d', ORG = '#ff9440', WOOD = '#c98a4b';
  const cl = u => Math.max(0, Math.min(1, u)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };

  // ---------- đồ nghề rời: mỗi món là một p.part gắn vào thân. Lúc đi, lúc nói chuyện thì tự về chỗ đeo (nghi); lúc làm việc thì chạy mềm ra tay (dich).
  // Mỗi món: { nghi: [x,y,z,rx,ry,rz], ve(q), an: chỉ hiện khi làm việc, tay: 1 | -1 luôn treo dưới bàn tay trái | phải }
  function doNghe(p, ds) {
    const K = { on: -9, t: 0, w: 0, sz: 0, xoe: 0, J: null, e: [0, 0, 0], mon: ds.map(d => ({ d, h: null, dich: d.nghi.slice(), sy: 1, hien: !d.an })) };
    K.mon.forEach((m, i) => {
      p.part(m.d.nghi[0], m.d.nghi[1], m.d.nghi[2], m.d.ve); const q = p.parts[p.parts.length - 1].q, f = q.mesh;
      q.mesh = function () { const h = f.call(this), r = m.d.nghi; h.rotation.set(r[3], r[4], r[5]); h.userData.K = K; m.h = h; h.visible = !m.d.an; return h; };
    });
    return K;
  }
  // Khi không làm việc thì khung không gọi `anim`, nên thân người tự gọi hàm này trước lúc vẽ để cất đồ
  const canh = K => { const now = C.now || 0; if (now - K.on < .1 || now === K.t) return; dat(K, null, now); };
  function dat(K, v, now) {
    const dt = Math.min(.1, Math.max(0, now - K.t)); K.t = now; if (v) K.w = Math.min(1, K.w + dt * 3); else K.w = Math.max(0, K.w - dt * 4);
    const w = sm(K.w), root = K.mon[0].h.parent && K.mon[0].h.parent.parent; if (!root) return;
    for (const m of K.mon) {
      const h = m.h, a = m.d.nghi, b = m.dich; h.visible = m.d.an ? m.hien && w > .6 : true; h.scale.y = m.sy;
      if (m.d.tay) { const A = root.children[m.d.tay > 0 ? 4 : 3], x = A.rotation.x, z = A.rotation.z; h.position.set(A.position.x + .74 * sin(z), A.position.y - .74 * cos(z) * cos(x), -.74 * cos(z) * sin(x)); continue; }
      h.position.set(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w); h.rotation.set(a[3] + (b[3] - a[3]) * w, a[4] + (b[4] - a[4]) * w, a[5] + (b[5] - a[5]) * w);
    }
    root.position.z = K.sz * w; if (K.J) { K.J.legL.rotation.z = K.xoe * w; K.J.legR.rotation.z = -K.xoe * w; }   // khung không tự trả góc xoè của chân
  }
  const lay = v => { const c = v.J.body.children; return c[c.length - 1].userData.K; };
  const toi = (K, i, x, y, z, rx, ry, rz) => { const d = K.mon[i].dich; d[0] = x; d[1] = y; d[2] = z; d[3] = rx; d[4] = ry; d[5] = rz; };
  // tay chỉ về điểm (x, y, z) tính theo thân người
  function tay(v, K, s, x, y, z) { const A = s > 0 ? v.J.armL : v.J.armR, dx = x - s * .46, dy = y - 1.42, n = Math.hypot(dx, dy, z) || 1, w = sm(K.w), rz = Math.asin(dx / n), rx = Math.atan2(-z, -dy); A.rotation.z += (rz - A.rotation.z) * w; A.rotation.x += (rx - A.rotation.x) * w; }
  const dau = (v, K, x, y, z) => { const r = v.J.head.rotation, w = sm(K.w); r.x += (x - r.x) * w; r.y += (y - r.y) * w; r.z += (z - r.z) * w; };
  // một việc: f(v, t, K) đặt đích cho đồ nghề và tay
  const viec = f => (v, t) => { const K = lay(v), now = C.now || 0; for (const m of K.mon) { const a = m.d.nghi; for (let i = 0; i < 6; i++) m.dich[i] = a[i]; m.sy = 1; m.hien = !m.d.an; } K.sz = K.xoe = 0; K.J = v.J; f(v, t, K); K.on = now; dat(K, v, now); };
  const gan = (p, K) => { const f = p.mesh; p.mesh = function () { const g = f.call(this); g.children[0].onBeforeRender = () => canh(K); return g; }; };

  // ống cong qua các điểm, thuôn từ r0 tới r1
  function ong(p, P, r0, r1, c, seg = 6) {
    for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d), k = P.length - 1, r = r0 + (r1 - r0) * i / k, r2 = r0 + (r1 - r0) * (i + 1) / k; p.cyl(a[0], a[1], a[2], r, n * 1.06, c, { r2, seg, open: true, rx: Math.atan2(d[2], d[1]), rz: Math.asin(-d[0] / n), flat: 1 }); }
  }

  // ==================== BÁC HẢI ÂU CÂU CÁ
  const CAN = 2.9;
  const haiAu = { kind: 'duck', color: '#ffffff', top: '#ffffff', bottom: '#ffffff', sleeve: '#9db0ca', shoes: ORG, s: 1.1,
    extraHead(p) {
      // mỏ vàng dài, đầu mỏ quặp có chấm đỏ; lông mày rậm; mũ đi biển vành sau dài
      p.ball(0, .46, .72, .24, '#ffc22e', { seg: 8, sy: .62, sz: 1.75 }); p.cone(0, .5, 1.08, .12, .3, '#ffb01f', { seg: 6, rx: PI - .35 }); p.box(0, .33, 1.0, .13, .08, .1, RED);
      for (const s of [-1, 1]) p.box(s * .23, .73, .56, .27, .09, .12, '#8796ad', { rz: s * -.28 });
      p.cyl(0, .86, -.14, .86, .07, '#ffd23f', { seg: 13, rx: -.24, r2: .8 }); p.ball(0, .93, -.03, .6, '#ffd23f', { seg: 11, sy: .72 }); p.cyl(0, .93, -.03, .61, .1, '#e0672f', { seg: 12, open: true });
    },
    extraBody(p) {
      // áo gi-lê câu cá, cánh xám chóp đen, đuôi, giỏ cá sau hông
      p.cyl(0, .7, 0, .575, .8, '#5f9e58', { r2: .405, seg: 12, open: true }); p.box(0, .74, .43, .2, .74, .12, '#ffffff', { rx: -.13 });
      for (const s of [-1, 1]) { p.box(s * .28, .82, .41, .22, .2, .08, '#ffe9b0'); p.box(s * .28, .98, .42, .24, .06, .09, '#3f7a3c'); p.ball(s * .4, .95, -.3, .2, '#9db0ca', { seg: 7, sy: 2.1, sz: 1.2 }); p.cone(s * .42, .68, -.42, .13, .5, INK, { seg: 5, rx: PI + .5 }); }
      p.box(.25, 1.2, .4, .09, .09, .06, RED); p.cone(0, .7, -.42, .2, .5, '#ffffff', { seg: 5, rx: -1.9, sz: .5 });
      p.cyl(.5, .42, -.36, .2, .34, '#d9a45c', { seg: 8, r2: .25 }); p.cyl(.5, .7, -.36, .255, .07, '#a87343', { seg: 8 }); p.cone(.5, 1.12, -.36, .16, .3, '#5fb8f3', { seg: 4, rx: PI }); p.cyl(.5, .72, -.36, .08, .2, '#5fb8f3', { seg: 5 });
      const K = doNghe(p, [
        { nghi: [-.4, .72, -.72, -.1, 0, -.36], ve(q) { q.cyl(0, -.12, 0, .075, .55, WOOD, { seg: 6 }); q.cyl(0, .43, 0, .055, 1.35, '#e8493d', { seg: 6, r2: .04, open: true }); q.cyl(0, 1.78, 0, .04, CAN - 1.78, '#fff3df', { seg: 5, r2: .02 }); q.cyl(-.09, .36, .1, .14, .18, '#5b6b86', { seg: 8, rz: -PI / 2 }); q.box(.13, .32, .1, .05, .2, .05, INK); } },
        { nghi: [0, 1, .5, 0, 0, 0], an: 1, ve(q) { q.box(0, -1, 0, .022, 1, .022, '#ffffff', { flat: 1 }); } },
        { nghi: [0, 1, .5, 0, 0, 0], an: 1, ve(q) { q.cyl(0, 0, 0, .15, .14, '#ffffff', { seg: 8, r2: .12 }); q.cyl(0, -.1, 0, .08, .1, '#ffffff', { seg: 6, r2: .15 }); q.cyl(0, .14, 0, .12, .16, RED, { seg: 8, r2: .04 }); } },
        { nghi: [0, 1, .5, 0, 0, 0], an: 1, ve(q) { q.cyl(0, -.74, 0, .18, .7, '#3fa66b', { seg: 7 }); q.ball(0, -.72, .17, .21, '#3fa66b', { seg: 6, sy: .85, sz: 1.6 }); q.box(0, -.1, 0, .34, .1, .36, CREAM); q.box(0, -.92, .15, .35, .08, .7, INK); q.cone(.08, -1.18, .3, .05, .22, '#8fd9ff', { seg: 4 }); } },
      ]); gan(p, K);
    } };
  // cầm cần nghiêng `a`, dây dài tới `day` (cao của phao)
  function camCan(v, K, a, phao, lac) {
    const x = -.02, y = .98, z = .56; toi(K, 0, x, y, z, a, 0, 0); tay(v, K, 1, .08, y + .42 * cos(a), z + .42 * sin(a)); tay(v, K, -1, -.05, y, z);
    const ty = y + CAN * cos(a), tz = z + CAN * sin(a); K.mon[1].sy = Math.max(.1, ty - phao); toi(K, 1, x, ty, tz, 0, 0, lac); K.e[0] = x + sin(lac) * (ty - phao); K.e[1] = phao; K.e[2] = tz; return K.e;
  }
  const cauNgu = viec((v, t, K) => {                                        // câu mãi chẳng có gì, gật gù ngủ, giật mình tỉnh
    const u = t % 8, ngu = sm((u - 1.5) / 3) * (1 - sm((u - 6.6) / .25)), e = camCan(v, K, .98 + ngu * .08, .06 + sin(t * 2.3) * .05, sin(t * 1.1) * .02); K.mon[1].hien = K.mon[2].hien = true; K.mon[3].hien = false;
    toi(K, 2, e[0], e[1], e[2], sin(t * 1.7) * .2, 0, sin(t * 2.1) * .2); dau(v, K, .08 + ngu * (.3 + sin(t * 2) * .05), 0, ngu * .16);
  });
  const cauUng = viec((v, t, K) => {                                        // cá cắn! giật cần lên… lại là chiếc ủng
    const u = t % 9, can = u > 2.6 && u < 4 ? 1 : 0, len = sm((u - 4) / .5) * (1 - sm((u - 8.2) / .6)), e = camCan(v, K, .98 - len * .42 + can * (.1 + sin(t * 30) * .03), .06 + sin(t * 2.3) * .05 - can * .16 + len * 1.75, len * sin(t * 3) * .1);
    K.mon[1].hien = true; K.mon[2].hien = len < .3; K.mon[3].hien = !K.mon[2].hien; toi(K, 2, e[0], e[1], e[2], sin(t * 2) * .2, 0, 0); toi(K, 3, e[0], e[1] + .05, e[2], 0, PI / 2 + sin(t * 1.4) * .5, 0);
    dau(v, K, .1 - len * .2, len > .8 ? sin(t * 9) * .22 : 0, 0);
  });
  const keChuyen = viec((v, t, K) => {                                      // con cá to bằng ngần này… không, ngần này cơ!
    const u = t % 7, r = .12 + sm(u / 1.1) * .22 + sm((u - 2) / 1) * .3 + sm((u - 4) / .8) * .75 - sm((u - 6.4) / .6) * 1.27, y = 1.18 + sm((u - 4) / .8) * .3 * (1 - sm((u - 6.4) / .6)) + sin(t * 9) * .03;
    tay(v, K, 1, .2 + r, y, .62); tay(v, K, -1, -.2 - r, y, .62); dau(v, K, sin(t * 8) * .06 - .05, sin(t * 1.6) * .25, sin(t * 2.2) * .08);
  });
  const ngoBien = viec((v, t, K) => {                                       // che cánh lên trán ngó biển, tay kia chống hông
    tay(v, K, 1, .5, 1.98, .55); tay(v, K, -1, -.95, .95, .1); dau(v, K, -.05, sin(t * .9) * .5, 0); v.g.position.y = Math.max(0, sin(t * .9 * 2)) * .05;
  });
  C.npc({ id: 'nport1', name: 'Bác Hải Âu Câu Cá', block: 'port', at: [.2, -2.95], face: 2.55, areas: ['kh', 'tv'], face2: '🎣', look: haiAu,
    viec: [
      { at: [.2, -2.95], face: 2.55, s: 18, bong: '🎣', anim: cauUng },
      { at: [7.5, -2.9], face: 3.1, s: 17, bong: '💤', anim: cauNgu },
      { at: [-12, 7.3], face: .7, s: 14, bong: '🐋', anim: keChuyen },
      { at: [8.4, -.9], face: .5, s: 10, bong: '👀', anim: ngoBien },
    ],
    hello: ['Suỵt! Cá đang nghe đấy, con nói nhỏ thôi nhé!', 'Sáng nay bác câu được một chiếc ủng. Lại là ủng!', 'Hồi trẻ, bác gặp con cá to bằng cái tàu kia kìa!', 'Bạch Tuộc tám tay mà chẳng chịu cầm hộ bác cần câu.', 'Lưới của Cô Rái Cá bắt cá giỏi, bắt cả bác nữa!'],
    helloEn: [C.EN('Shh! The fish can hear us!'), C.EN('I caught a boot again!'), C.EN('The sea is so big!'), C.EN('Do you like fish?')] });

  // ==================== BẠN BẠCH TUỘC BỐC HÀNG: hai tay, hai chân, bốn vòi. Sáu thùng hàng
  const TIM = '#a873e8', TIM2 = '#c79bf5', HONG = '#ffb3d6';
  function thung(p, x, y, z, s, c, tren) {                                  // thùng gỗ sơn màu, (x, y, z) là tâm đáy
    p.box(x, y, z, s, s * .86, s, c); for (const k of tren ? [.06, .62] : [.62]) p.box(x, y + s * k, z, s * 1.08, s * .17, s * 1.08, '#ffe2ae'); if (tren) tren(p, x, y + s * .86, z, s);
  }
  const tao = (p, x, y, z, s) => { for (const [a, b, c] of [[-.21, .1, '#f2384f'], [.21, -.05, '#7ac74a']]) p.ball(x + a * s, y + .06, z + b * s, s * .27, c, { seg: 5, flat: 1 }); };
  const chuoi = (p, x, y, z, s) => { for (const a of [-1, 0, 1]) p.box(x + a * s * .2, y - .02, z, s * .16, s * .42, s * .2, '#ffd93b', { rz: a * -.45 }); };
  const ca = (p, x, y, z, s) => { p.cyl(x, y - .03, z, s * .2, s * .32, '#5fb8f3', { seg: 5, r2: s * .1 }); p.cone(x, y + s * .7, z, s * .32, s * .5, '#5fb8f3', { seg: 4, rx: PI }); };
  const voi = s => ({ nghi: [s * .3, 1.12, -.26, 0, 0, 0], ve(q) {          // vòi trên: vươn ra ngoài rồi cong lên, đội thùng
    ong(q, [[0, 0, 0], [s * .38, -.02, -.1], [s * .72, .12, -.12], [s * .92, .42, -.08], [s * .95, .76, 0]], .19, .11, TIM); for (const [x, y] of [[.48, .16], [.72, .34], [.8, .58]]) q.box(s * x, y - .05, .02, .11, .11, .11, HONG);
    thung(q, s * .95, .83, 0, .56, s > 0 ? '#2fb8ac' : '#f0584c', s > 0 ? tao : chuoi);
  } });
  const xach = (s, c) => ({ nghi: [s * .6, .73, 0, 0, 0, 0], tay: s, ve(q) { q.box(0, -.24, 0, .16, .26, .06, '#e9c98f'); thung(q, 0, -.6, 0, .44, c); } });
  const bachTuoc = { kind: 'duck', color: TIM, top: TIM, bottom: '#8c57cf', sleeve: TIM, shoes: '#8c57cf', s: 1.02,
    extraHead(p) {
      // đầu to như quả bóng, miệng chu, đốm, mũ len lệch
      p.ball(0, 1.0, -.16, .7, TIM, { seg: 11, sy: 1.02 }); p.cyl(0, .46, .5, .235, .42, HONG, { seg: 9, rx: PI / 2, r2: .2 }); p.cyl(0, .46, .915, .13, .02, '#8a2f55', { seg: 6, rx: PI / 2, flat: 1 });
      for (const [x, y, z, r] of [[.42, 1.28, .22, .13], [-.42, 1.08, .32, .11]]) p.ball(x, y, z, r, TIM2, { seg: 5, flat: 1 });
      p.at(.18, 1.58, -.18, 0, q => { q.cyl(0, 0, 0, .42, .14, CREAM, { seg: 7, rz: -.24 }); q.ball(.03, .13, 0, .39, '#2f7fd6', { seg: 7, sy: .8 }); q.ball(.13, .5, 0, .13, YEL, { seg: 5 }); });
    },
    extraBody(p) {
      // áo gi-lê cam phản quang, còi, hai vòi sau lưng cũng ôm thùng
      p.cyl(0, .74, 0, .55, .74, ORG, { r2: .41, seg: 12, open: true }); p.cyl(0, .92, 0, .535, .13, '#fff176', { r2: .51, seg: 12, open: true }); for (const s of [-1, 1]) p.box(s * .2, .8, .43, .1, .66, .08, '#fff176', { rx: -.14 }); p.box(0, 1.14, .47, .13, .13, .08, '#5b6b86');
      for (const s of [-1, 1]) { ong(p, [[s * .22, .68, -.36], [s * .42, .5, -.68], [s * .46, .58, -.96], [s * .44, .84, -1.02]], .17, .1, TIM); thung(p, s * .4, .84, -.98, .5, s > 0 ? '#ffc22e' : '#62bf55', s > 0 ? ca : null); }
      const K = doNghe(p, [voi(1), voi(-1), xach(1, '#ff7fa8'), xach(-1, '#5fb8f3')]); gan(p, K);
    } };
  const vay = (K, a, b) => { const l = K.mon[0].d.nghi, r = K.mon[1].d.nghi; toi(K, 0, l[0], l[1], l[2], 0, 0, a); toi(K, 1, r[0], r[1], r[2], 0, 0, -b); };
  const xep = viec((v, t, K) => {                                           // nhấc từng thùng lên chồng hàng rồi lại xách thùng khác
    const u = (t % 5) / 5, a = sm(u / .3) * (1 - sm((u - .55) / .25)), b = sm((((t + 2.5) % 5) / 5) / .3) * (1 - sm(((((t + 2.5) % 5) / 5) - .55) / .25));
    tay(v, K, 1, .5, .72 + a * 1.05, .1 + a * .7); tay(v, K, -1, -.5, .72 + b * 1.05, .1 + b * .7); vay(K, sin(t * 2) * .06, sin(t * 2 + 1) * .06); dau(v, K, .05, (a - b) * .35, 0); v.g.position.y = -Math.min(a, b) * .02;
  });
  const cuTa = viec((v, t, K) => {                                          // nâng tất cả các thùng như cử tạ, một hai, một hai
    const a = .5 + .5 * sin(t * 2.6); tay(v, K, 1, 1.15, 1.0 + a * .75, .2); tay(v, K, -1, -1.15, 1.0 + a * .75, .2); vay(K, .02 - a * .22, .02 - a * .22); dau(v, K, -.12 * a, 0, sin(t * 1.3) * .08); v.J.body.scale.y = 1 + a * .03;
  });
  const NGO = [.55, .3, -.3, -.55];
  const demThung = viec((v, t, K) => {                                      // đếm thùng: từng vòi nhún một cái, đầu ngó theo, rồi gãi… không được, tay bận
    const i = Math.floor(t * 1.1) % 4, k = Math.abs(sin((t * 1.1 % 1) * PI)); vay(K, i === 0 ? k * .25 : 0, i === 3 ? k * .25 : 0); tay(v, K, 1, .62 + (i === 1 ? k * .2 : 0), .75 + (i === 1 ? k * .5 : 0), .15 + (i === 1 ? k * .5 : 0)); tay(v, K, -1, -.62 - (i === 2 ? k * .2 : 0), .75 + (i === 2 ? k * .5 : 0), .15 + (i === 2 ? k * .5 : 0));
    dau(v, K, i === 0 || i === 3 ? -.12 : .16, NGO[i], 0);
  });
  const nhun = viec((v, t, K) => {                                          // nhún nhảy cho đỡ mỏi, thùng lắc theo nhịp
    const s = sin(t * 4.2); tay(v, K, 1, .85 + s * .2, .85, .15); tay(v, K, -1, -.85 + s * .2, .85, .15); vay(K, s * .16, -s * .16); dau(v, K, 0, 0, s * .16); v.J.body.rotation.z = s * .05; v.g.position.y = Math.abs(s) * .08; v.J.legL.rotation.x = Math.max(0, s) * -.35; v.J.legR.rotation.x = Math.max(0, -s) * -.35;
  });
  C.npc({ id: 'nport2', name: 'Bạn Bạch Tuộc Bốc Hàng', block: 'port', at: [11.8, 8.6], face: 1.2, areas: ['toan', 'kn'], face2: '🐙', look: bachTuoc,
    viec: [
      { at: [11.8, 8.6], face: 1.2, s: 15, bong: '📦', anim: xep },
      { at: [11.4, -2.3], face: .25, s: 12, bong: '💪', anim: cuTa },
      { at: [-8, -.9], face: .2, s: 14, bong: '🔢', anim: demThung },
      { at: [12.6, 12.2], face: -.5, s: 10, bong: '🎵', anim: nhun },
    ],
    hello: ['Tớ bốc hàng đây! Né ra kẻo vướng tay tớ nhé!', 'Một, hai, ba… ơ, tớ lại quên đếm tay nào rồi!', 'Tớ ngứa mũi quá mà tay nào cũng bận mất rồi!', 'Bác Hải Âu kể chuyện hay lắm, tớ nghe suýt rơi thùng.', 'Cô Rái Cá mắc lưới cho tớ nằm võng, êm ơi là êm!'],
    helloEn: [C.EN('Hello! I have eight arms!'), C.EN('So many boxes! So many arms!'), C.EN('Oh no, my nose is itchy!'), C.EN('Boxes go up, up, up!')] });

  // ==================== CÔ RÁI CÁ VÁ LƯỚI
  const NAU = '#8f5f3f', KEM = '#ffe9cc', KHAN = '#ff6f91', XANH = '#2596a3';
  // tấm lưới: sợi dẹt hai mặt, mép trên ở y = 0, võng ở giữa, có một lỗ thủng; mặt quay +z
  let LUOI = null; const luoi = T => LUOI || (LUOI = (() => {
    const W = 1.7, H = 1.02, P = [], at = (u, v) => [(u - .5) * W * (1 - v * .12), -v * H - sin(u * PI) * .13, sin(v * 2.2) * .16 + sin(u * PI) * .1], g = new T.BufferGeometry();
    const soi = (u0, v0, u1, v1) => { const a = at(u0, v0), b = at(u1, v1), dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), e = .021, px = -dy / n * e, py = dx / n * e, A = [a[0] + px, a[1] + py, a[2]], B = [a[0] - px, a[1] - py, a[2]], D = [b[0] + px, b[1] + py, b[2]], E = [b[0] - px, b[1] - py, b[2]]; P.push(...A, ...B, ...E, ...A, ...E, ...D, ...A, ...E, ...B, ...A, ...D, ...E); };
    const nu = 6, nv = 4, lo = (i, j) => i === 4 && j === 1; for (let i = 0; i <= nu; i++) for (let j = 0; j < nv; j++) if (!lo(i, j)) soi(i / nu, j / nv, i / nu, (j + 1) / nv); for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i += 2) soi(i / nu, j / nv, (i + 2) / nu, j / nv);
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
  })());
  const raiCa = { kind: 'monkey', color: NAU, top: XANH, bottom: '#1d7682', sleeve: XANH, shoes: '#6e4630', tail: false, s: 1.04,
    extraHead(p) {
      // má mõm to màu kem, mũi rộng, ria dài, răng cửa; khăn trùm hồng chấm trắng thắt nút dưới cằm
      for (const s of [-1, 1]) { p.ball(s * .15, .4, .5, .2, KEM, { seg: 7, sy: .8, sz: .85, flat: 1 }); for (const k of [-1, 1]) p.box(s * .42, .4 + k * .05, .6, .4, .024, .024, INK, { rz: s * k * .16, flat: 1 }); }
      p.ball(0, .52, .68, .12, INK, { seg: 5, sy: .75, sz: .7 }); p.box(0, .24, .62, .13, .1, .04, '#ffffff', { flat: 1 });
      p.ball(0, .61, -.2, .72, KHAN, { seg: 11, sy: .98 }); p.cone(0, .72, -.72, .34, .62, KHAN, { seg: 5, rx: -2.35, sz: .6 });
      for (const [x, y, z] of [[0, 1.24, .1], [.36, 1.08, .19], [-.36, 1.08, .19], [.62, .72, .1], [-.62, .72, .1], [.36, 1.12, -.55], [-.36, 1.12, -.55]]) p.box(x, y - .06, z, .12, .12, .12, '#ffffff', { rx: .6, rz: .78, flat: 1 });
      for (const s of [-1, 1]) p.cone(s * .05, .02, .46, .11, .32, KHAN, { seg: 5, rx: .25, rz: s * 2.1 }); p.box(0, -.05, .48, .15, .15, .13, '#e0486f');
    },
    extraBody(p) {
      // tạp dề kem, đuôi dày dẹt, cuộn chỉ ở túi
      p.box(0, .52, .38, .62, .62, .22, KEM, { rx: -.1 }); p.box(.1, .74, .52, .12, .16, .1, '#ff9440');
      ong(p, [[0, .62, -.34], [0, .42, -.7], [0, .34, -1.12], [0, .56, -1.6]], .24, .07, NAU, 6);
      const K = doNghe(p, [
        { nghi: [0, 1.42, -.55, .2, PI, 0], ve(q) { q.raw(luoi(q.T), 0, 0, 0, 1, 1, 1, '#fff6d8', { flat: 1 }); for (let i = 0; i < 4; i++) { const u = i / 3; q.cyl((u - .5) * 1.7 + .1, -sin(u * PI) * .13, sin(u * PI) * .1, .09, .2, i % 2 ? '#2f7fd6' : '#ff8a3d', { seg: 5, rz: PI / 2 }); } } },
        { nghi: [-.16, .72, .56, 0, 0, .25], ve(q) { q.box(0, 0, 0, .11, .42, .045, '#e0a04c'); q.cone(0, .42, 0, .078, .18, '#e0a04c', { seg: 4 }); q.box(0, .1, 0, .13, .22, .07, '#ff9440'); } },
      ]); gan(p, K);
    } };
  const kim = (K, x, y, z, a) => toi(K, 1, x, y, z, 0, 0, a);
  const vaNgoi = viec((v, t, K) => {                                        // ngồi ghế, lưới trải trên đùi, kim đưa lên kéo xuống, vừa vá vừa lắc lư hát
    const a = t * 3, x = -.16 + cos(a) * .2, y = 1.1 + sin(a) * .2; K.sz = -.98; v.g.position.y = sm(K.w) * .17; v.J.legL.rotation.x = v.J.legR.rotation.x = -1.45 * sm(K.w); K.xoe = .12;
    toi(K, 0, .06, 1.13, .78, -.12, 0, 0); tay(v, K, 1, .42, 1.12, .8); tay(v, K, -1, x - .1, y, .85); kim(K, x, y - .06, .98, .9 + sin(a) * .3); dau(v, K, .2, -.08, sin(t * 1.9) * .09);
  });
  const giu = viec((v, t, K) => {                                           // giũ lưới phần phật
    const s = sin(t * 5), y = 1.42 + s * .22; toi(K, 0, 0, y, .82, -.16 - cos(t * 5) * .34, 0, sin(t * 2.5) * .03); tay(v, K, 1, .72, y, .74); tay(v, K, -1, -.72, y, .74); dau(v, K, -.06, .1, sin(t * 2.5) * .06);
  });
  const soiLo = viec((v, t, K) => {                                         // giơ lưới lên soi, ngó qua lỗ thủng
    const s = sin(t * 1.4); toi(K, 0, s * .1, 2.1, .98, .05, 0, s * .05); tay(v, K, 1, .72 + s * .1, 2.08, .8); tay(v, K, -1, -.72 + s * .1, 2.08, .8); dau(v, K, -.02, s * .22, s * -.14);
  });
  C.npc({ id: 'nport3', name: 'Cô Rái Cá Vá Lưới', block: 'port', at: [-13.1, 4.6], face: PI / 2, areas: ['ve', 'tv'], face2: '🦦', look: raiCa,
    viec: [
      { at: [-13.1, 4.6], face: PI / 2, s: 18, bong: '🧵', anim: vaNgoi },
      { at: [-12.4, -1.2], face: .35, s: 12, bong: '💨', anim: giu },
      { at: [-12, 11.6], face: .5, s: 12, bong: '🔍', anim: soiLo },
    ],
    hello: ['Lại thủng một lỗ nữa! Con cua nào cắp thế không biết?', 'Cô vá lưới nhanh lắm, vừa vá vừa hát cơ!', 'Bác Hải Âu ngồi câu mà ngủ gật, cô thấy hết rồi!', 'Bạch Tuộc mượn kim của cô, giờ quên mất ở tay nào.', 'Lưới cô phơi thơm mùi biển, con ngửi thử xem nào!'],
    helloEn: [C.EN('Oh dear, another hole!'), C.EN('In and out goes my needle!'), C.EN('The net smells like the sea!'), C.EN('I love to sing and sew!')] });
})();


// Bác Đốm Đưa Thư: chó đốm, mũ bưu tá có huy hiệu lá thư, túi da đeo chéo đầy thư, khăn đỏ
(function () {
  const PI = Math.PI, SKY = '#3aa3dc', NAVY = '#2f4a86', INK = '#3a3040', RED = '#ee4350', GOLD = '#ffcf45', BAG = '#b8683a', CREAM = '#fff6e6';
  G.CITY.npc({ id: 'npost', name: 'Bác Đốm Đưa Thư', block: 'post', at: [-13.3, 3.6], face: .9, areas: ['tv', 'so'], face2: '🐶',
    hello: ['Gâu gâu! Chào con, có thư đây!', 'Bác đọc số nhà để giao thư cho đúng.', 'Con đi đưa thư cùng bác nhé?'],
    look: { kind: 'dog', color: '#ffffff', top: SKY, bottom: NAVY, shoes: NAVY, s: 1.15,
      extraBody(p) {
        const T = p.T, rAt = y => .52 - .16 * (y - .55) / 1.05;
        const note = (x, y, z, w, h, ry, c, rz = 0) => { p.box(x, y, z, w, h, .035, c, { ry, rz, flat: 1 }); };
        // khăn quàng, khuy áo, thắt lưng
        p.ring(0, 1.45, 0, .36, .1, RED, { rx: PI / 2, seg: 16 }); p.cone(0, 1.4, .4, .2, .34, RED, { seg: 4, rx: PI + .2, ry: 0 }); p.ball(0, 1.42, .43, .09, '#c92f40', { seg: 7 });
        p.cyl(0, .8, 0, .505, .11, NAVY, { r2: .495, seg: 16 }); p.box(0, .79, .5, .22, .15, .08, GOLD);
        // quai túi vòng chéo người, từ vai phải xuống hông trái
        const P = [], I = [], N = 28; for (let i = 0; i <= N; i++) { const a = i / N * 2 * PI, y = 1.07 - Math.sin(a) * .36, r = rAt(y) + .035; for (const d of [-.055, .055]) P.push(Math.sin(a) * r, y + d, Math.cos(a) * r); if (i < N) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, '#8a4a28', { flat: 1 });
        // túi thư da ở hông, thư thò ra
        p.at(.5, .28, .34, .75, q => {
          q.soft(0, 0, 0, .74, .56, .3, BAG, { b: .08 }); q.box(-.14, .44, -.03, .4, .34, .04, CREAM, { rz: .14 }); q.box(.15, .42, .03, .36, .3, .04, '#cfe8f8', { rz: -.16 }); q.box(.02, .44, .07, .34, .26, .04, '#ffe1e6', { rz: .04 });
          q.soft(0, .24, .1, .78, .34, .16, '#cf7f4a', { b: .06 }); q.box(0, .3, .18, .2, .15, .03, CREAM); q.ball(0, .37, .2, .045, RED, { seg: 6 });
        });
        // đuôi đốm vểnh
        for (let i = 0; i < 6; i++) p.ball(0, .68 + i * .1, -.5 - i * .07 + (i > 4 ? .05 : 0), .125 - i * .007, i === 2 || i === 5 ? INK : '#ffffff', { seg: 8 });
      },
      extraHead(p) {
        // tai đen rủ trùm tai nâu của khung
        for (const s of [-1, 1]) p.ball(s * .635, .52, .01, .215, INK, { seg: 10, sy: 1.95, rz: s * .2 });
        // đốm trên mặt và sau đầu: hạt dẹt ôm theo quả đầu
        const spot = (a, e, r) => { const x = Math.sin(a) * Math.cos(e), y = Math.sin(e), z = Math.cos(a) * Math.cos(e); const k = .63 - r * .8; p.ball(x * k, .56 + y * k * .94, z * k, r, INK, { seg: 9 }); };
        p.ball(.25, .63, .475, .205, INK, { seg: 11 }); spot(-.72, .42, .09); spot(-.95, .08, .075); spot(2.4, .2, .16); spot(-2.6, -.1, .14); spot(3, .55, .12); spot(-2, .4, .1); spot(1.9, -.4, .11);
        p.ball(.225, .615, .65, .115, '#ffffff', { seg: 10, sz: .55 }); p.ball(.22, .615, .68, .083, '#2b2140', { seg: 9, sz: .7 }); p.ball(.248, .645, .73, .028, '#ffffff', { seg: 5 });
        // mõm, mũi to, lưỡi
        for (const s of [-1, 1]) { p.ball(s * .1, .39, .59, .16, '#fffaf0', { seg: 9, sy: .8, sz: .8 }); p.ball(s * .13, .38, .715, .018, INK, { seg: 4 }); }
        p.ball(0, .49, .72, .1, '#2b2140', { seg: 9, sy: .75 }); p.ball(0, .26, .63, .09, '#ff7f93', { seg: 8, sy: 1.2, sz: .45 });
        // mũ bưu tá
        p.cyl(0, .92, -.02, .53, .2, NAVY, { seg: 18, r2: .55 }); p.cyl(0, 1.1, -.02, .56, .2, SKY, { seg: 18, r2: .7 }); p.ball(0, 1.3, -.02, .7, SKY, { seg: 16, sy: .2 }); p.cyl(0, 1.08, -.02, .565, .05, GOLD, { seg: 18 });
        p.ball(0, .93, .42, .5, '#22365f', { seg: 14, sy: .13, sz: .86, rx: .2 });
        p.ball(0, 1.2, .6, .2, GOLD, { seg: 12, sz: .35, rx: .3 }); p.box(0, 1.12, .64, .27, .18, .06, '#ffffff', { rx: .3, flat: 1 }); p.ball(0, 1.215, .71, .05, RED, { seg: 7 });
      } } });
})();


// ===== Người dân Bưu Điện: Bạn Bồ Câu Lạc Đường, Cô Kangaroo Bưu Kiện, Ông Mèo Đợi Thư =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', CREAM = '#fff8ea', RED = '#ee4350', GOLD = '#ffcf45', KRAFT = '#dda465', WOOD = '#b9774a', PINK = '#ff9fb2';
  const cl = u => Math.max(0, Math.min(1, u)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, nhip = (u, a, b, c, d) => sm((u - a) / (b - a)) * (1 - sm((u - c) / (d - c)));   // lên từ a tới b, xuống từ c tới d

  // ---------- đồ nghề: look.mon = [{ nghi: [x,y,z,rx,ry,rz], ve(p), an: chỉ hiện khi làm việc, tay: 1 | -1 lúc nghỉ treo ở bàn tay trái | phải }], look.gan = { armL(p)… } vẽ thêm lên tay, chân
  // Mỗi việc chỉ ghi ĐÍCH vào K; `dat` đưa cả người và đồ nghề chạy mềm tới đích, hết việc thì chạy mềm về chỗ nghỉ.
  const goc = C.villager, them = C.addNpc;
  C.villager = look => {
    const v = goc(look); if (!look.mon) return v; const K = v.bd = { t: 0, dt: 0, w: 0, x: 0, y: 0, z: 0, ry: 0, tw: 0, H: [0, 0, 0], L: { on: 0, rx: 0, rz: 0, p: [0, 0, 0] }, R: { on: 0, rx: 0, rz: 0, p: [0, 0, 0] }, lL: 0, lR: 0, chan: 0, body: 0, dy: 0, db: 0, gan: {}, mon: [] };
    const ve = (f, to) => { const p = new C.Paint(); f(p); const h = p.mesh(); to.add(h); return h; };
    for (const k in look.gan) K.gan[k] = ve(look.gan[k], v.J[k]);
    K.mon = look.mon.map(d => { const h = ve(d.ve, v.g), r = d.nghi; h.position.set(r[0], r[1], r[2]); h.rotation.set(r[3], r[4], r[5]); h.visible = !d.an; if (d.tay) h.position.set(d.tay * .585, .73, 0); return { d, h, b: r.slice(), on: 0, tat: 0, sc: 1 }; });
    return v;
  };
  const nan = (A, a, e) => { if (a.on) { A.rotation.x += (a.rx - A.rotation.x) * e; A.rotation.z += (a.rz - A.rotation.z) * e; } };
  function dat(v) {
    const K = v.bd, J = v.J, e = sm(K.w), g = v.g;
    nan(J.armL, K.L, e); nan(J.armR, K.R, e);
    const r = J.head.rotation; if (K.w > 0) { r.x += (K.H[0] - r.x) * e; r.y += (K.H[1] - r.y) * e; r.z += (K.H[2] - r.z) * e; }
    if (K.chan) { J.legL.rotation.x += (K.lL - J.legL.rotation.x) * e; J.legR.rotation.x += (K.lR - J.legR.rotation.x) * e; J.legL.rotation.z = .1 * e; J.legR.rotation.z = -.1 * e; }
    g.position.x = K.x * e; g.position.z = K.z * e; g.rotation.y = K.ry * e;
    const dy = K.y * 2 * e, db = K.body * 2 * e; g.position.y += dy - K.dy; J.body.rotation.z += db - K.db; K.dy = dy; K.db = db;   // dat chạy hai lần mỗi khung: chỉ bù phần chênh, không cộng chồng
    if (K.gan.armL) { K.gan.armL.rotation.y = -K.tw * e; K.gan.armR.rotation.y = K.tw * e; }
    for (const m of K.mon) {
      const h = m.h, a = m.d.nghi, b = m.b;
      if (!m.on) {
        h.visible = !m.d.an && !(m.tat && K.w > .5); h.rotation.set(a[3], a[4], a[5]); h.scale.setScalar(1);
        if (m.d.tay) { const A = m.d.tay > 0 ? J.armL : J.armR, x = A.rotation.x, z = A.rotation.z; h.position.set(A.position.x + .7 * sin(z), A.position.y - .7 * cos(z) * cos(x), -.7 * cos(z) * sin(x)); } else h.position.set(a[0], a[1], a[2]);
      } else {
        h.visible = m.sc > .02 && (!m.d.an || K.w > .25); h.scale.setScalar(Math.max(.01, m.sc * (m.d.an ? e : 1)));
        h.position.set(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e); h.rotation.set(a[3] + (b[3] - a[3]) * e, a[4] + (b[4] - a[4]) * e, a[5] + (b[5] - a[5]) * e);
      }
    }
  }
  C.addNpc = def => {
    const n = them(def), v = n.v, K = v.bd; if (!K) return n; const pose = v.pose;
    v.pose = (anim, t) => { const d = t - K.t; K.t = t; K.gap = !(d >= 0 && d < .4); K.dt = K.gap ? .016 : d; K.w = K.gap ? 0 : Math.max(0, K.w - K.dt * 3.5); v.J.head.position.z = 0; pose(anim, t); K.dy = K.db = 0; if (anim === 'walk' && def.look.di) def.look.di(v, t); dat(v); }; return n;
  };
  const viec = f => (v, t) => {
    const K = v.bd; K.w = K.gap ? 1 : Math.min(1, K.w + K.dt * 7); K.L.on = K.R.on = K.chan = K.x = K.y = K.z = K.ry = K.tw = K.body = K.lL = K.lR = 0; K.H[0] = K.H[1] = K.H[2] = 0; for (const m of K.mon) { m.on = m.tat = 0; m.sc = 1; }
    f(K, t, v); dat(v);
  };
  // tay s (1 trái, -1 phải) vươn về điểm (x, y, z); trả về chỗ bàn tay thật
  const tay = (K, s, x, y, z) => { const a = s > 0 ? K.L : K.R, dx = x - s * .46, dy = y - 1.42, n = Math.hypot(dx, dy, z) || 1; a.on = 1; a.rz = Math.asin(dx / n); a.rx = Math.atan2(-z, -dy); a.p[0] = s * .46 + dx / n * .7; a.p[1] = 1.42 + dy / n * .7; a.p[2] = z / n * .7; return a.p; };
  const cam = (K, i, x, y, z, rx = 0, ry = 0, rz = 0, sc = 1) => { const m = K.mon[i], b = m.b; m.on = 1; m.sc = sc; b[0] = x; b[1] = y; b[2] = z; b[3] = rx; b[4] = ry; b[5] = rz; };
  const dau = (K, x, y, z) => { K.H[0] = x; K.H[1] = y; K.H[2] = z; };

  // ---------- cọ nhỏ
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const tri = () => own('tri', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, 0, -1, 0, .5, 0, 0], 3)); g.computeVertexNormals(); return g; });
  const tim = () => own('tim', T => { const s = new T.Shape(); s.moveTo(0, -.55); s.bezierCurveTo(-1.05, .2, -.55, .9, 0, .4); s.bezierCurveTo(.55, .9, 1.05, .2, 0, -.55); return new T.ShapeGeometry(s, 3); });
  const lo = (p, x, y, z, r, c, o = {}) => p.raw(own('lo', T => new T.SphereGeometry(1, 6, 3)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);   // hạt bé 24 tam giác
  const kinh = () => own('kinh', T => new T.TorusGeometry(1, .16, 4, 11));
  const ong = (p, P, r0, r1, c, seg = 6) => { const k = P.length - 1; for (let i = 0; i < k; i++) { const a = P[i], b = P[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d); p.cyl(a[0], a[1], a[2], r0 + (r1 - r0) * i / k, n * 1.07, c, { r2: r0 + (r1 - r0) * (i + 1) / k, seg, open: i < k - 1, rx: Math.atan2(d[2], d[1]), rz: Math.asin(-d[0] / n) }); } };
  const dauMoi = p => { p.I.length = 0; };                                  // vẽ đầu mới hẳn, bỏ các mặt của đầu có sẵn
  const mat = (p, x, y, z, r = .088) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 7, sy: 1.12 }); lo(p, s * x + .028, y + .036, z + r * .84, .032, '#ffffff'); } };
  // phong bì tâm ở gốc, thấy được cả hai mặt
  const thu = (p, w, h, c = CREAM, nap = '#f3d3ae') => { p.box(0, -h / 2, 0, w, h, .05, c, { flat: 1 }); p.raw(tri(), 0, h / 2, .035, w, h * .62, 1, nap, { flat: 1 }); p.raw(tim(), 0, -h * .05, .045, h * .2, h * .2, 1, RED, { flat: 1 }); p.box(w * .3, h * .08, -.02, w * .2, h * .28, .03, '#5fb8f3', { flat: 1 }); for (let i = 0; i < 2; i++) p.box(-w * .12, -h * .2 + i * h * .2, -.02, w * .4, h * .07, .03, '#7a6a8a', { flat: 1 }); };
  const hop = (p, x, y, z, s, c, no, ry = 0) => p.at(x, y, z, ry, q => { q.box(0, 0, 0, s, s * .86, s * .9, c); q.box(0, -.008, 0, s * .2, s * .86 + .025, s * .9 + .025, no); q.box(0, -.008, 0, s + .025, s * .86 + .025, s * .2, no); });

  // ==================== BẠN BỒ CÂU LẠC ĐƯỜNG
  const XAM = '#8ea4cf', XAMD = '#5f74a8', NHAT = '#c9d5ee', DAM = '#46527f', CHAN = '#ff8674';
  const canh = s => p => {                                                  // cánh: lông xếp lớp, hai vạch sẫm của bồ câu
    p.ball(s * .05, -.3, -.04, .25, NHAT, { seg: 9, sy: 1.6, sz: 1.15, ry2: .42 }); for (const y of [-.36, -.52]) p.box(s * .055, y, -.04, .27, .075, .5, DAM, { rz: s * .04 });
    for (let i = 0; i < 3; i++) p.cone(s * .05, -.52 + i * .05, -.02 - i * .14, .115, .38, i ? XAMD : DAM, { seg: 5, rx: PI + .16 + i * .16 });
  };
  const boCau = { kind: 'duck', color: XAM, top: XAM, bottom: XAMD, sleeve: XAM, shoes: CHAN, s: 1,
    di: (v, t) => { v.J.head.position.z = sin(t * 16) * .09 + .03; },       // đi gật gù như bồ câu thật
    gan: { armL: canh(1), armR: canh(-1), legL: p => p.cyl(0, -.42, 0, .155, .4, CHAN, { seg: 6, open: true }), legR: p => p.cyl(0, -.42, 0, .155, .4, CHAN, { seg: 6, open: true }) },
    extraHead(p) {
      dauMoi(p); p.ball(0, .56, 0, .58, XAM, { seg: 12, sy: .96 });
      for (const s of [-1, 1]) { p.ball(s * .22, .62, .455, .148, '#ff9a3d', { seg: 8, sz: .6 }); lo(p, s * .4, .43, .37, .09, PINK, { sz: .4 }); }
      mat(p, .22, .62, .515); p.cone(0, .47, .5, .125, .4, '#f0a24a', { seg: 7, rx: PI / 2 + .22 }); lo(p, 0, .54, .55, .11, '#ffffff', { sy: .6 }); p.box(0, .375, .54, .12, .05, .14, '#c9574a');
      // mũ phi công da, kính bay đẩy lên trán, chỏm lông rối
      p.ball(0, .68, -.09, .6, '#a8623a', { seg: 12, sy: .86, sz: .95 }); for (const s of [-1, 1]) { p.ball(s * .53, .42, -.06, .16, '#8a4c2b', { seg: 6, sy: 1.5, sz: 1.1 }); p.cyl(s * .2, .94, .36, .165, .12, GOLD, { seg: 9, open: true, rx: PI / 2 - .5 }); p.cyl(s * .2, .975, .425, .125, .06, '#aeeaff', { seg: 9, rx: PI / 2 - .5, flat: 1 }); }
      p.box(0, .95, .42, .1, .07, .06, GOLD); for (const a of [-.4, 0, .4]) p.cone(a * .2, 1.13, -.12, .07, .3, NHAT, { seg: 5, rz: -a, rx: -.35 });
    },
    extraBody(p) {
      p.ball(0, .98, .1, .47, XAM, { seg: 10, sy: .98, sz: 1.02 }); p.cyl(0, 1.21, .03, .53, .19, '#3dbb9b', { r2: .47, seg: 12, open: true }); p.cyl(0, 1.38, .02, .475, .17, '#a56fd8', { r2: .415, seg: 12, open: true });
      for (const a of [-1, 0, 1]) { p.box(a * .17, .62, -.68, .26, .06, .72, a ? '#7d92c0' : XAM, { rx: .2, ry: -a * .3 }); p.box(a * .26, .545, -1.0, .27, .065, .16, DAM, { rx: .2, ry: -a * .3 }); }
      // quai chéo ôm ngực, túi thư vàng to bên hông phải, thư và bản đồ cuộn thò ra
      const P = [], I = [], N = 22; for (let i = 0; i <= N; i++) { const a = i / N * 2 * PI, y = 1.0 + sin(a) * .37, r = (cos(a) > 0 ? .54 : .55) - Math.max(0, sin(a)) * .06, zz = cos(a) > 0 ? 1.1 : .98; for (const d of [-.06, .06]) P.push(sin(a) * r, y + d, cos(a) * r * zz + .02); if (i < N) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g = new p.T.BufferGeometry(); g.setAttribute('position', new p.T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, '#c8452f', { flat: 1 });
      p.at(-.46, .3, .46, -.6, q => {
        q.box(0, 0, 0, .84, .6, .32, '#ffc933'); q.box(0, .57, 0, .88, .07, .36, '#e59a1c'); q.raw(tri(), 0, .62, .19, .88, .42, 1, '#ff9f2e', { flat: 1 }); q.raw(tim(), 0, .24, .2, .12, .12, 1, RED, { flat: 1 });
        for (const [x, r, c, y] of [[-.24, .16, CREAM, .5], [.02, -.1, '#cfe8f8', .58], [.24, -.22, '#ffd9e1', .48]]) q.box(x, y, x * .2, .32, .36, .05, c, { rz: r, flat: 1 });
      });
    },
    mon: [
      { nghi: [0, 1.05, .7, 0, 0, 0], an: 1, ve(q) {                        // bản đồ to, nhìn được cả hai mặt
        q.box(0, -.42, 0, 1.3, .84, .03, '#fff1c4', { flat: 1 }); for (const [x, y, w, h, c, r] of [[-.4, .06, .36, .28, '#8bd06c', 0], [.42, -.34, .32, .3, '#8bd06c', 0], [.14, -.42, .13, .84, '#66c3ee', .12], [-.12, -.12, 1.0, .08, '#ffffff', -.12], [-.32, -.42, .08, .5, '#ffffff', 0], [.42, .1, .3, .08, RED, .78], [.42, .1, .08, .3, RED, .78], [-.44, -.3, .15, .15, '#ff9f43', 0]]) q.box(x + (r === .78 ? (w > h ? .1 : -.1) : 0), y, 0, w, h, .045 + (c === RED ? .02 : 0), c, { rz: r, flat: 1 });
        for (const s of [-1, 1]) q.box(s * .22, -.42, 0, .018, .84, .05, '#e0c98a', { flat: 1 });
      } },
      { nghi: [0, 1.05, .7, 0, 0, 0], an: 1, ve(q) { thu(q, .82, .56); } },
    ] };
  const xemBanDo = viec((K, t) => {                                         // xoay ngang, xoay ngược bản đồ, đầu nghiêng theo, vẫn không hiểu
    const u = t % 9, a = sm((u - 1.4) / .7) * PI / 2 + sm((u - 3.8) / .7) * PI / 2 + sm((u - 6.4) / .9) * PI, k = sm((u - 1.4) / .7) * .3 - sm((u - 3.8) / .7) * .62 + sm((u - 6.4) / .9) * .32;
    tay(K, 1, .52, 1.06, .72); tay(K, -1, -.52, 1.06, .72); cam(K, 0, 0, 1.0, .84, -.35, 0, a + sin(t * 2) * .03); dau(K, .16, sin(t * 1.4) * .12, k); K.body = sin(t * 1.7) * .02;
  });
  const doiThu = viec((K, t) => {                                           // giơ thư lên đọc, ngó sang hòm thư, gãi đầu
    const u = t % 6, d = nhip(u, 2.2, 2.7, 5.3, 5.8), h = tay(K, 1, .36, 1.28 - d * .1, .8); cam(K, 1, h[0] - .1, h[1] + .14, h[2] + .2, -.2, .1, .08 + sin(t * 2.4) * .05); if (d > .05) tay(K, -1, -.62, 1.5 + d * .6 + sin(t * 13) * .05 * d, .34); else tay(K, -1, -.4, .95, .6);
    dau(K, .12 - d * .1, d * -.55, d * .16 + sin(t * 2.4) * .04);
  });
  const boThu = viec((K, t) => {                                            // rút thư trong túi, ngắm nghía rồi tung vào bao, thư lộn mấy vòng
    const u = t % 3.6, a = sm((u - .3) / .6), b = nhip(u, 1.5, 1.75, 2.3, 3), n = cl((u - 1.7) / .75), h = tay(K, -1, -.5 + a * .25 + b * .2, .85 + a * .35 + b * .6, .5 + a * .3), x = h[0] - .02, y = h[1] + .14, z = h[2] + .24;
    cam(K, 1, x + (.1 - x) * n, y + (1.35 - y) * n + sin(n * PI) * .85, z + (2.3 - z) * n, -n * 2 * PI, 0, a * .15, sm((u - .25) / .3) * (1 - sm((u - 2.5) / .2))); tay(K, 1, .8 + b * .25, 1.0 + b * .6, .45); dau(K, .12 - sin(n * PI) * .3, a * -.12 * (1 - n), sin(t * 3) * .05); K.y = b * .08;
  });
  const tapBay = viec((K, t) => {                                           // tập cất cánh dưới chuồng: vỗ phành phạch, nhấc lên được một tí, rơi xuống, choáng váng
    const u = t % 5.5, b = nhip(u, .3, 1.5, 2.7, 3), c = nhip(u, 3, 3.2, 4.8, 5.3), v = sin(t * (b > .05 ? 24 : 5)) * (.12 + b * .5); K.tw = 1.35 * (1 - c * .5); tay(K, 1, 1.3, 1.5 + v - c * .5, .2); tay(K, -1, -1.3, 1.5 + v - c * .5, .2);
    K.y = b * (.85 + sin(t * 24) * .05); K.x = b * sin(t * 5) * .12; K.body = b * sin(t * 5) * .1 + c * sin(t * 4) * .08; K.chan = 1; K.lL = b * (.5 + sin(t * 18) * .4); K.lR = b * (.5 - sin(t * 18) * .4); dau(K, -.25 * b + c * .1, c * sin(t * 4) * .3, c * cos(t * 4) * .22);
  });
  C.npc({ id: 'npost1', name: 'Bạn Bồ Câu Lạc Đường', block: 'post', at: [-12.4, -5.6], face: .35, areas: ['so', 'en'], face2: '🕊️', look: boCau,
    viec: [
      { at: [-12.4, -5.6], face: .35, s: 18, bong: '🗺️', anim: xemBanDo },
      { at: [-9.5, -3.1], face: 1.3, s: 14, bong: '✉️', anim: boThu },
      { at: [-7, -8.3], face: .2, s: 12, bong: '💨', anim: tapBay },
      { at: [-11.9, 12.1], face: -1.1, s: 13, bong: '❓', anim: doiThu },
    ],
    hello: ['Cậu ơi, bưu điện ở đâu nhỉ? Ơ, tớ đang đứng đây rồi!', 'Bản đồ bảo rẽ trái. Mà trái là cánh nào nhỉ?', 'Hôm qua tớ bay lạc, ngủ nhờ trong chuồng gà luôn!', 'Cô Kangaroo vẽ đường lên cánh tớ, tắm xong trôi hết!', 'Suỵt! Tớ giữ thư của Ông Mèo, mà quên nhà ông rồi!'],
    helloEn: [C.EN('Excuse me! Where am I?'), C.EN('Is my map upside down?'), C.EN('Left? Right? Oh no!'), C.EN('I have so many letters!')] });

  // ==================== CÔ KANGAROO BƯU KIỆN
  const NAU = '#d08a52', NAUD = '#a9663a', KEM = '#ffe8cb', XANH = '#1fa7a0';
  const banChan = p => { p.ball(0, -.445, .22, .17, NAUD, { seg: 7, sy: .62, sz: 2.4 }); };
  const kangaroo = { kind: 'dog', color: NAU, top: NAU, bottom: NAU, sleeve: NAU, shoes: NAUD, s: 1.12,
    di: (v, t) => { const u = abs(sin(t * 4.4)), J = v.J; J.legL.rotation.x = J.legR.rotation.x = .1 + cos(t * 8.8) * .16; v.g.position.y = .06 + u * .42; J.armL.rotation.x = J.armR.rotation.x = -1.25; J.body.rotation.y = 0; },   // đi bằng cách nhảy hai chân
    gan: { legL: banChan, legR: banChan },
    extraHead(p) {
      dauMoi(p); p.ball(0, .6, -.02, .5, NAU, { seg: 12, sy: 1.02 }); p.ball(0, .42, .42, .27, KEM, { seg: 9, sy: .84, sz: 1.35 }); p.ball(0, .54, .74, .115, INK, { seg: 6, sy: .75 }); for (let i = -1; i < 2; i++) p.box(i * .085, .3 + abs(i) * .025, .7 - abs(i) * .03, .095, .035, .05, '#a8434f', { rz: i * .4 });
      mat(p, .23, .68, .42, .092); for (const s of [-1, 1]) {
        for (const k of [0, 1]) p.box(s * (.31 + k * .035), .74 - k * .05, .45, .11, .026, .03, INK, { rz: s * (.55 - k * .3) }); lo(p, s * .33, .5, .34, .09, PINK, { sz: .5 });
        p.ball(s * .27, 1.28, -.08, .165, NAU, { seg: 7, sy: 2.7, sz: .6, rz: -s * .22, ry2: .46 }); p.ball(s * .275, 1.29, .0, .1, '#ffb9a8', { seg: 5, sz: .6, rz: -s * .22, ry2: .35 });
      }
      // nơ xanh giữa hai tai, bút chì gài tai
      for (const s of [-1, 1]) p.cone(s * .25, 1.09, .22, .15, .25, XANH, { seg: 6, rz: s * PI / 2 }); lo(p, 0, 1.09, .23, .08, GOLD); p.cyl(-.5, .82, -.2, .045, .55, '#ffb52e', { seg: 6, rx: PI / 2 - .15 }); p.cone(-.5, .9, .34, .045, .13, '#3a3040', { seg: 6, rx: PI / 2 - .15 });
    },
    extraBody(p) {
      p.ball(0, .98, .2, .36, KEM, { seg: 7, sy: 1.15, sz: .75 }); for (const s of [-1, 1]) p.ball(s * .34, .5, -.04, .3, NAU, { seg: 7, sy: 1.1, sz: 1.2 });
      ong(p, [[0, .66, -.3], [0, .44, -.72], [0, .27, -1.12], [0, .2, -1.5], [0, .27, -1.84]], .3, .09, NAU, 7);
      // áo gi-lê xanh mở ngực, thước dây vàng quàng cổ
      for (const s of [-1, 1]) { p.box(s * .33, .84, .2, .2, .56, .34, XANH, { rx: -.1, rz: s * .16 }); p.box(s * .19, .98, .46, .11, .46, .04, '#ffe14d', { rx: -.2, flat: 1 }); for (let i = 0; i < 2; i++) p.box(s * .19 - .025, 1.08 + i * .18, .47 - i * .036, .06, .025, .035, INK, { rx: -.2, flat: 1 }); } p.box(0, .86, -.3, .72, .56, .3, XANH, { rx: .14 }); p.raw(tim(), 0, 1.14, -.47, .15, .15, 1, CREAM, { flat: 1, ry: PI });
      // túi trước căng phồng, hộp thò lên
      p.ball(0, .66, .38, .43, NAU, { seg: 9, sy: .82, sz: .92 }); p.cyl(0, .8, .42, .41, .12, KEM, { r2: .43, seg: 12 });
      hop(p, -.2, .82, .4, .36, PINK, CREAM, .25); hop(p, .2, .84, .38, .34, '#7fdcc0', RED, -.2); hop(p, .02, .84, .64, .29, GOLD, '#4aa9e0', .1);
    },
    mon: [
      { nghi: [0, .9, .5, 0, 0, 0], an: 1, ve(q) { hop(q, 0, -.24, 0, .56, KRAFT, RED); for (const s of [-1, 1]) lo(q, s * .11, .3, 0, .1, RED, { sy: .6 }); } },
      { nghi: [0, .9, .5, 0, 0, 0], an: 1, ve(q) { hop(q, 0, -.24, 0, .52, '#b48cff', CREAM); } },
      { nghi: [0, .9, .5, 0, 0, 0], an: 1, ve(q) { hop(q, 0, -.24, 0, .52, '#5fc9f3', GOLD); } },
      { nghi: [0, 1, .6, 0, 0, 0], an: 1, ve(q) { q.box(0, -.08, 0, 1.7, .16, .03, '#ffe14d', { flat: 1 }); for (let i = 0; i < 7; i++) q.box(-.72 + i * .24, -.08, 0, .024, i % 3 ? .07 : .12, .05, INK, { flat: 1 }); for (const s of [-1, 1]) q.box(s * .86, -.11, 0, .06, .22, .06, '#8b98ac'); } },
    ] };
  const chatHang = viec((K, t) => {                                         // thò tay vào túi, lôi hộp ra, tung lên xe đẩy
    const u = t % 3.2, i = Math.floor(t / 3.2) % 3, a = sm((u - .35) / .7), n = cl((u - 1.45) / .6), b = nhip(u, 1.25, 1.5, 2, 2.6), y = 1.0 + a * .32 + b * .45, z = .55 + a * .2;
    tay(K, 1, .3, y, z); tay(K, -1, -.3, y, z); cam(K, i, 0, 1.0 + a * .42 + n * .6 + sin(n * PI) * .55, .6 + a * .22 + n * .62, 0, n * 1.6, 0, sm((u - .15) / .3) * (1 - sm((u - 2.7) / .25))); dau(K, .26 - a * .2 - sin(n * PI) * .22, 0, sin(t * 2) * .04); K.y = b * .1;
  });
  const lacHop = viec((K, t) => {                                           // lắc hộp sát tai nghe lục cục, rồi nâng lên trước mắt soi, nghiêng đầu nghĩ
    const u = t % 6.4, d = nhip(u, 3, 3.6, 5.6, 6.2), l = 1 - d, r = sin(t * 22) * .035 * l * (sin(t * 2.6) > -.2 ? 1 : 0), h = tay(K, 1, .98 - d * .72, 1.72 - d * .28, .3 + d * .55);
    cam(K, 0, h[0] + r - d * .22, h[1] + .32 + r - d * .02, h[2] + d * .3 + .02, 0, d * .2, r * 2); tay(K, -1, -.62 + d * .36, .82 + d * .62, .3 + d * .55); dau(K, d * .1, l * .1, l * -.26 + d * sin(t * 2) * .05);
  });
  const tungHop = viec((K, t) => {                                          // tung hứng ba hộp quà
    const T = 1.8; for (let i = 0; i < 3; i++) { const u = (t / T + i / 3) % 1, k = Math.floor(t / T + i / 3) % 2 ? 1 : -1, f = cl(u / .78), g = u > .78 ? (u - .78) / .22 : 0; cam(K, i, k * (.76 - f * 1.52), 1.3 + 4 * f * (1 - f) * 2.2 - sin(g * PI) * .16, .98, 0, f * PI, f * k * PI); }
    tay(K, 1, .76, 1.12 + sin(t / T * 6 * PI) * .13, .72); tay(K, -1, -.76, 1.12 - sin(t / T * 6 * PI) * .13, .72); dau(K, -.24, sin(t / T * 2 * PI) * .16, sin(t * 3.4) * .06); K.y = abs(sin(t * 3.4)) * .05;
  });
  const doDay = viec((K, t) => {                                            // kéo thước dây đo xe đạp, ngang rồi chéo, gật gù
    const u = t % 6, k = nhip(u, 1.8, 2.4, 4.6, 5.2), a = k * .55, x = .78 * cos(a), y = .78 * sin(a), l = tay(K, 1, x, 1.14 + y, .62), lx = l[0], ly = l[1], lz = l[2], r = tay(K, -1, -x, 1.14 - y, .62);
    cam(K, 3, (lx + r[0]) / 2, (ly + r[1]) / 2 + .02, Math.max(lz, r[2]) + .2, 0, 0, Math.atan2(ly - r[1], lx - r[0])); dau(K, .2 + sin(t * 5) * .04, sin(t * 1.3) * .3, k * .12);
  });
  C.npc({ id: 'npost2', name: 'Cô Kangaroo Bưu Kiện', block: 'post', at: [5.3, -2.8], face: 1.25, areas: ['toan', 'kh'], face2: '🦘', look: kangaroo,
    viec: [
      { at: [5.3, -2.8], face: 1.25, s: 16, bong: '📦', anim: chatHang },
      { at: [10, -4.8], face: -.5, s: 14, bong: '👂', anim: lacHop },
      { at: [12.5, 4.15], face: .62, s: 12, bong: '📏', anim: doDay },
      { at: [-4.6, -2.3], face: .1, s: 12, bong: '🤹', anim: tungHop },
    ],
    hello: ['Boing boing! Tránh đường cho bưu kiện nào con ơi!', 'Túi cô đựng được mười hộp, với cả nửa cái bánh mì.', 'Hộp này kêu lục cục. Cô tò mò quá mà không dám mở!', 'Bồ Câu lại lạc à? Có lần bạn ấy ngủ trong túi cô!', 'Ngày nào Ông Mèo cũng hỏi cô: có thư chưa, có thư chưa?'],
    helloEn: [C.EN('Boing! Boing! Here I come!'), C.EN('My pocket is full of boxes!'), C.EN('What is in this box?'), C.EN('Can you hop like me?')] });

  // ==================== ÔNG MÈO ĐỢI THƯ
  const LONG = '#aab0c2', SOC = '#7c839b', TRANG = '#ffffff', LEN = '#3e8f63', MU = '#8a5a3c';
  const soc = (p, y, h) => { for (let i = 0; i < 3; i++) p.box((i - 1) * .27, y, 0, .27, h, .05, i % 2 ? '#ffffff' : '#e8604c', { flat: 1 }); };   // vải sọc của ghế
  const ongMeo = { kind: 'cat', color: LONG, top: LEN, bottom: '#6b5a4c', sleeve: LEN, shoes: '#c4564e', tail: false, s: 1.06,
    extraHead(p) {
      dauMoi(p); p.ball(0, .56, 0, .61, LONG, { seg: 12, sy: .92 }); for (const s of [-1, 1]) { p.cone(s * .42, .92, -.02, .24, .46, LONG, { seg: 4, rz: -s * .32 }); p.cone(s * .42, .93, .07, .14, .32, PINK, { seg: 4, rz: -s * .32 }); }
      // má phệ trắng, mũi hồng, ria dài rủ, râu cằm, lông mày rậm
      for (const s of [-1, 1]) { p.ball(s * .15, .38, .5, .2, TRANG, { seg: 6, sy: .85, sz: .85 }); for (const k of [0, 1]) { p.box(s * .43, .37 - k * .1, .56, .46, .03, .03, TRANG, { rz: s * -(.2 + k * .22), flat: 1 }); p.box(s * .59, .62 - k * .16, .12, .05, .06, .34, SOC); } lo(p, s * .24, .86, .47, .15, TRANG, { sy: .5, sz: .6, rz: s * -.25 }); }
      lo(p, 0, .47, .68, .075, '#ff7f93', { sy: .75 }); p.cone(0, .27, .5, .17, .42, TRANG, { seg: 5, rx: PI - .15, sz: .7 }); mat(p, .22, .63, .53, .08);
      for (const s of [-1, 1]) p.raw(kinh(), s * .22, .6, .66, .175, .175, .175, '#c98a1c'); p.box(0, .61, .67, .1, .03, .03, '#c98a1c');
      // mũ nồi kẻ, lệch một bên
      p.at(.03, 1.03, .04, 0, q => { q.ball(0, .03, 0, .46, MU, { seg: 9, sy: .42, rz: .1 }); q.ball(0, -.03, .32, .34, '#6d4329', { seg: 7, sy: .2, sz: .75, rx: .2 }); lo(q, 0, .21, 0, .07, '#d9a86a'); });
    },
    extraBody(p) {
      // áo len cài khuy, khuỷu vá, khăn quàng vàng mù tạt, đuôi sọc vểnh sang bên
      p.box(0, .62, .45, .09, .82, .07, '#2c6b48', { rx: -.13 }); for (let i = 0; i < 3; i++) p.box(0, .7 + i * .2, .5 - i * .03, .09, .09, .06, GOLD, { rx: -.13 }); for (const s of [-1, 1]) p.box(s * .28, .68, .42, .22, .2, .07, '#2c6b48', { ry: s * .4 }); p.cyl(0, .54, 0, .55, .1, '#2c6b48', { seg: 14, r2: .54, open: true });
      p.cyl(0, 1.32, 0, .42, .2, '#f0b33c', { seg: 12, r2: .4, open: true }); p.box(.2, .88, .42, .2, .5, .09, '#f0b33c', { rx: -.12, rz: .08 }); for (let i = 0; i < 1; i++) p.box(.19, .95, .455, .21, .06, .09, '#c94f45', { rx: -.12, rz: .08 });
      ong(p, [[.3, .6, -.34], [.62, .52, -.56], [.88, .68, -.62], [.98, 1.0, -.56], [.9, 1.28, -.5]], .12, .09, LONG, 5); lo(p, .89, 1.31, -.5, .12, SOC); lo(p, .93, .84, -.59, .15, SOC, { sy: .5 });
    },
    mon: [
      { nghi: [0, .62, -.62, .1, 0, .22], ve(q) { for (const s of [-1, 1]) q.box(s * .44, 0, 0, .08, 1.12, .1, WOOD); for (const y of [.12, 1.02]) q.box(0, y, 0, .88, .08, .08, WOOD); soc(q, .22, .78); } },              // ghế gấp đeo sau lưng
      { nghi: [0, 0, 0, 0, 0, 0], an: 1, ve(q) {                            // ghế mở ra
        for (const s of [-1, 1]) { q.box(s * .5, 0, .34, .1, .6, .1, WOOD); q.box(s * .5, 0, -.42, .1, 1.5, .1, WOOD, { rx: -.1 }); q.box(s * .5, .48, -.04, .1, .09, .84, WOOD); } q.box(0, .5, -.04, .94, .07, .8, '#e8604c'); q.box(0, .5, -.02, .95, .075, .3, CREAM); q.at(0, 0, -.52, 0, r => { soc(r, .82, .58); r.box(0, 1.38, 0, 1.06, .1, .1, WOOD); }); } },
      { nghi: [0, 0, 0, 0, 0, 0], tay: -1, ve(q) { q.cyl(0, -.7, 0, .045, .84, '#7d4a2a', { seg: 6 }); ong(q, [[0, .12, 0], [0, .25, .06], [0, .27, .17], [0, .18, .25]], .05, .045, '#7d4a2a', 5); q.box(0, -.7, 0, .12, .08, .12, INK); } },   // gậy
      { nghi: [0, 1.1, .7, 0, 0, 0], an: 1, ve(q) {                         // thư cũ của cháu: mặt ngoài là tranh bút sáp mèo con và trái tim
        q.box(0, -.4, 0, 1.06, .8, .035, '#fffdf4', { flat: 1 }); q.box(0, -.4, .02, 1.06, .14, .012, '#8fd676', { flat: 1 }); q.cyl(-.2, -.04, .02, .19, .02, '#ff9f43', { rx: PI / 2, seg: 9, flat: 1 }); for (const s of [-1, 1]) { q.raw(tri(), -.2 + s * .12, .1, .03, .15, -.2, 1, '#ff9f43', { flat: 1 }); q.box(-.2 + s * .07, -.02, .035, .035, .06, .02, INK, { flat: 1 }); q.box(-.2 + s * .08, -.33, .02, .05, .13, .02, '#ff9f43', { flat: 1 }); } q.box(-.2, -.24, .02, .2, .16, .015, '#5fb8f3', { flat: 1 }); q.box(-.2, -.1, .035, .1, .03, .02, RED, { flat: 1 }); q.raw(tim(), .26, .06, .03, .2, .2, 1, RED, { flat: 1 }); q.box(.41, .2, .02, .14, .14, .012, GOLD, { flat: 1 });
        for (let i = 0; i < 3; i++) q.box((i % 2) * .06 - .05, .18 - i * .18, -.02, .74 - (i % 2) * .12, .04, .02, '#6f7fd0', { flat: 1 }); } },
      { nghi: [0, .9, .7, 0, 0, 0], an: 1, ve(q) { q.box(0, -.04, 0, .92, .05, .62, WOOD); q.box(0, .01, 0, .7, .025, .5, '#fffdf4', { flat: 1 }); for (let i = 0; i < 3; i++) q.box(-.04 - (i === 2 ? .1 : 0), .035, -.15 + i * .12, .5 - (i === 2 ? .2 : 0), .01, .035, '#6f7fd0', { flat: 1 }); q.box(.38, .01, -.2, .13, .13, .13, '#35548f'); } },   // bàn viết đặt trên đùi
      { nghi: [0, 1, .7, 0, 0, 0], an: 1, ve(q) { q.cyl(0, 0, 0, .012, .22, INK, { seg: 5, r2: .03 }); lo(q, 0, .52, 0, .12, '#5fb8f3', { sy: 3, sz: .3 }); q.box(0, .15, 0, .025, .7, .035, CREAM); } },   // bút lông ngỗng
      { nghi: [0, 1, .7, 0, 0, 0], an: 1, ve(q) { q.cyl(0, 0, -.05, .25, .1, GOLD, { rx: PI / 2, seg: 8 }); q.cyl(0, 0, -.065, .2, .13, TRANG, { rx: PI / 2, seg: 9, flat: 1 }); q.box(0, 0, .07, .03, .16, .015, INK, { flat: 1 }); q.box(.05, -.015, .07, .12, .03, .015, RED, { flat: 1 }); q.box(0, .23, 0, .1, .11, .1, '#d99a1c'); } },   // đồng hồ quả quýt
    ] };
  const ngoi = (K, t, ghe) => { K.chan = 1; K.lL = -1.32 + sin(t * 2.2) * .07; K.lR = -1.32 - sin(t * 2.2) * .07; if (ghe) { K.y = .06; K.mon[0].tat = 1; cam(K, 1, 0, -.06, 0); } };
  const doiO = viec((K, t) => {                                             // ngồi cạnh hòm thư: xem đồng hồ, ngó hòm thư, thở dài
    ngoi(K, t, 1); const u = t % 8, d = nhip(u, .3, .9, 2.8, 3.3), n = nhip(u, 3.2, 3.8, 6, 6.5), th = nhip(u, 6.5, 6.9, 7.3, 7.8), h = tay(K, 1, .4 - d * .12, 1.0 + d * .28, .72); cam(K, 6, h[0], h[1] + .3, h[2] + .16, -.12, 0, sin(t * 2) * .08);
    tay(K, -1, -.36, 1.02, .6); cam(K, 2, K.R.p[0], K.R.p[1] - .02, K.R.p[2] + .02); K.body = n * .1; dau(K, .04 + d * .1 + th * .26, n * -.95 + d * .1, n * .12);
  });
  const docThu = viec((K, t) => {                                           // ngồi ghế băng đọc lại thư cũ của cháu, gật gù cười
    ngoi(K, t); K.z = -1.12; K.y = .17; const l = sin(t * 1.5) * .02; tay(K, 1, .5, 1.16 + l, .74); tay(K, -1, -.5, 1.16 + l, .74); cam(K, 3, 0, 1.08 + l, .84, -.3, 0, sin(t * .9) * .03); cam(K, 2, -.78, .7 - .17 + .02, .3, .12, 0, -.05); K.mon[0].tat = 1; dau(K, .2 + abs(sin(t * 2.4)) * .05, sin(t * 1.1) * .2, sin(t * 1.6) * .07);
  });
  const vietThu = viec((K, t) => {                                          // ngồi viết thư cho cháu, chốc chốc ngẩng lên nghĩ
    ngoi(K, t, 1); const u = t % 7, n = nhip(u, 4.2, 4.8, 6.2, 6.8), x = -.2 + ((t * .55) % 1) * .4, w = sin(t * 14) * .025; cam(K, 4, 0, .98, .84, .16, 0, 0); tay(K, 1, .42, 1.0, .72);
    const h = tay(K, -1, x * (1 - n) - .5 * n, 1.16 + w + n * .42, .8); cam(K, 5, h[0] + .06, h[1] - .1, h[2] + .12, -.25, 0, -.3 + w * 3); cam(K, 2, -.78, .7, .1, .1, 0, -.04); dau(K, .24 - n * .42, x * .35 * (1 - n) + n * .3, n * .14);
  });
  const ngongTroi = viec((K, t) => {                                        // chống gậy, che tay ngóng đàn bồ câu, rồi vẫy
    const u = t % 7, k = nhip(u, 3.8, 4.4, 6.3, 6.8); tay(K, 1, .46 + k * (.42 + sin(t * 8) * .22), 2.02 + k * .3, .62 - k * .25); const h = tay(K, -1, -.62, .95, .38); cam(K, 2, h[0], h[1], h[2]); dau(K, -.24, sin(t * .9) * .4, sin(t * 1.3) * .06);
  });
  C.npc({ id: 'npost3', name: 'Ông Mèo Đợi Thư', block: 'post', at: [-12, 8.1], face: -.1, areas: ['tv', 'kn'], face2: '🐱', look: ongMeo,
    viec: [
      { at: [-12, 8.1], face: -.1, s: 18, bong: '📬', anim: doiO },
      { at: [-8.1, -6.1], face: .3, s: 11, bong: '🕊️', anim: ngongTroi },
      { at: [-12.6, 15.1], face: 1.2, s: 16, bong: '✍️', anim: vietThu },
      { at: [13.2, 10.6], face: -PI / 2, s: 16, bong: '💌', anim: docThu },
    ],
    hello: ['Con có thấy lá thư nào đi ngang qua đây không?', 'Cháu ông viết bằng bút sáp, chữ to như quả dưa!', 'Ông đợi từ sáng, râu ông dài thêm một đốt rồi này.', 'Bồ Câu bay qua ba lần, vẫy ông ba lần, rồi lại lạc!', 'Cô Kangaroo nhảy một cái, kính ông tụt xuống tận mũi!'],
    helloEn: [C.EN('Is there a letter for me?'), C.EN('My grandson draws so well!'), C.EN('Meow! Is that the postman?'), C.EN('I can wait. I like waiting.')] });
})();


// Kỹ sư Bíp Bốp: robot thợ máy, mũ bảo hộ có đèn, bảng nút trên ngực, chìa lên dây cót sau lưng
(function () {
  const PI = Math.PI, SUN = '#ffcb45', CREAM = '#fff3dc', INK = '#2b3560', CORAL = '#ff7a6b', STEEL = '#cbd6e4';
  G.CITY.npc({ id: 'nrobot', name: 'Kỹ sư Bíp Bốp', block: 'robot', at: [-13.4, 1.8], face: .5, areas: ['rb', 'toan'], face2: '🤖',
    look: { kind: 'robot', color: '#7fd8d4', top: CORAL, shoes: INK, s: 1.15,
      extraHead(p) {
        p.soft(0, .98, .06, 1.36, .12, 1.2, SUN, { b: .05 }); p.ball(0, 1.06, 0, .6, SUN, { seg: 16, sy: .62, sz: .84 }); p.soft(0, 1.05, 0, .2, .42, 1.06, '#ffe08a', { b: .09 });   // mũ bảo hộ vừa đầu vuông
        p.cyl(0, 1.2, .5, .19, .16, INK, { rx: PI / 2, seg: 12 }); p.cyl(0, 1.2, .62, .14, .08, '#fffbd0', { rx: PI / 2, seg: 12, flat: 1 });       // đèn mũ
        for (const s of [-1, 1]) { p.cyl(s * .58, .5, 0, .23, .14, CREAM, { rz: -s * PI / 2, seg: 12 }); p.cyl(s * .7, .5, 0, .13, .12, CORAL, { rz: -s * PI / 2, seg: 6 }); p.ball(s * .36, .36, .56, .07, '#ff9fb2', { seg: 7, sz: .4 }); p.box(s * .15, .345, .56, .06, .09, .03, '#7ae0ff', { rz: s * .5 }); }
      },
      extraBody(p) {
        p.soft(0, .95, .34, .74, .46, .12, CREAM, { b: .05 }); p.cyl(-.17, 1.18, .39, .12, .06, SUN, { rx: PI / 2, seg: 12 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.box(-.17 + Math.cos(a) * .13, 1.18 + Math.sin(a) * .13 - .03, .42, .06, .06, .05, SUN); } p.cyl(-.17, 1.18, .43, .05, .04, INK, { rx: PI / 2, seg: 8 });
        [['#7ed957', 1.26], ['#5fc9f3', 1.1]].forEach(([c, y]) => { p.ball(.1, y, .42, .055, c, { seg: 7 }); p.ball(.25, y, .42, .055, c === '#7ed957' ? CORAL : '#b48cff', { seg: 7 }); });
        p.box(0, .66, 0, 1.12, .15, .82, '#8a5a34'); p.box(0, .64, .42, .24, .2, .05, SUN);                                                      // thắt lưng đồ nghề
        p.box(.38, .42, .44, .09, .36, .06, STEEL); for (const s of [-1, 1]) p.box(.38 + s * .06, .76, .45, .06, .13, .07, STEEL); p.soft(-.36, .46, .43, .26, .24, .12, '#a86f42', { b: .04 }); p.cyl(-.36, .68, .44, .045, .2, '#5fc9f3', { seg: 7 });
        p.cyl(0, 1.12, -.36, .07, .4, STEEL, { rx: -PI / 2, seg: 8 }); for (const s of [-1, 1]) p.ring(s * .21, 1.12, -.76, .17, .055, SUN, { seg: 14 });   // chìa dây cót
      } },
    hello: ['Bíp bốp! Chào kỹ sư nhí!', 'Xưởng của chú có thật nhiều bánh răng đó con.', 'Con giúp chú lắp robot nhé!'] });
})();


// Người dân Xưởng Robot: Robot Quét Sân Cọt Kẹt (thấp lè tè, hai chổi xoay, tóc giẻ lau), Robot Bán Nước Xì Xụp (tròn vo, khay cốc, ly cam trên đầu), Bạn Sóc Nhặt Ốc (cần nam châm, túi ốc, mũ chong chóng)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, EN = C.EN;
  const INK = '#2b2140', NAVY = '#2b3560', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff6f61', STEEL = '#b9c6d6', WHITE = '#ffffff', WOOD = '#a8683a';
  const ss = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); };

  // ---------- đồ nghề: look.ro = { do: [{ o: khớp (bỏ trống: cả người), p, an }], ha: { khớp: [x, y, z] }, giau: [khớp vẽ lại], dang(v, anim, t) }
  // Mỗi p.part trong extraBody là một món (v.P). Mỗi hình, sau khi khung đặt dáng, mọi món về chỗ nghỉ rồi `dang` cho tay cầm lấy; `anim` của việc chỉnh sau cùng.
  const goc = C.villager, them = C.addNpc; let dn = null, a, h;
  C.villager = look => {
    const v = goc(look), R = look.ro; if (!R) return v;
    const T = window.THREE, J = v.J, kids = J.body.children, off = {}; if (!dn) { dn = new T.Vector3(0, -1, 0); a = new T.Vector3(); h = new T.Vector3(); }
    for (const k of R.giau || []) J[k].clear();                          // xoá trước, rồi mới gắn chân mới vào khớp
    v.P = kids.slice(kids.length - R.do.length); R.do.forEach((d, i) => (J[d.o] || v.g).add(v.P[i]));
    for (const k in R.ha || {}) { const s = new T.Group(); s.position.set(...R.ha[k]); s.add(J[k]); v.g.add(s); off[k] = s.position; }          // dời hẳn một khớp (robot thấp, vai rộng)
    v.tay = (k, x, y, z) => {                                             // tay chỉ tới (x, y, z) tính từ chân, trả về chỗ bàn tay (một chỗ nhớ dùng chung)
      const p = J[k].position, o = off[k], sx = p.x + (o ? o.x : 0), sy = p.y + (o ? o.y : 0), sz = p.z + (o ? o.z : 0);
      a.set(x - sx, y - sy, z - sz).normalize(); J[k].quaternion.setFromUnitVectors(dn, a); return h.set(sx + a.x * .7, sy + a.y * .7, sz + a.z * .7);
    };
    v.dat = (i, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = v.P[i]; o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); };
    v.nghi = (anim, t) => {
      v.g.position.x = v.g.position.z = 0; v.g.rotation.set(0, 0, 0); J.armL.rotation.y = J.armR.rotation.y = 0; J.body.scale.x = J.body.scale.z = 1;
      for (let i = 0; i < R.do.length; i++) { const d = R.do[i], o = v.P[i]; o.visible = !d.an; o.position.set(d.p[0], d.p[1], d.p[2]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); } R.dang(v, anim, t);
    };
    v.nghi('idle', 0); return v;
  };
  C.addNpc = def => { const n = them(def), v = n.v; if (!v.P || !v.nghi || !def.look.ro) return n; const pose = v.pose; v.pose = (anim, t) => { v.J.armL.rotation.y = v.J.armR.rotation.y = 0; pose(anim, t); v.nghi(anim, t); }; return n; };

  // ---------- cọ nhỏ
  const geo = {}, lo = (p, x, y, z, r, c, o = {}) => { const n = o.seg || 5, w = o.rows || 3, k = n + '_' + w; return p.raw(geo[k] || (geo[k] = new window.THREE.SphereGeometry(1, n, w)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o); };
  const ong = (p, A, B, r, c, o = {}) => { const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], L = Math.hypot(dx, dy, dz); return p.cyl(A[0], A[1], A[2], r, L, c, { seg: 6, open: 1, rz: -Math.asin(dx / L), rx: Math.atan2(dz, dy), ...o }); };   // ống nối hai điểm
  const oc = (p, x, y, z, k, c, o = {}) => p.at(x, y, z, o.ry || 0, q => { q.cyl(0, 0, 0, .05, .24, STEEL, { seg: 5, open: 1, rz: o.rz || 0 }); q.cyl(-sin(o.rz || 0) * .24, .24 * cos(o.rz || 0), 0, .11, .08, c, { seg: 6, rz: o.rz || 0 }); }, k);   // con ốc, mũ sáu cạnh ở trên
  const LA = ['#ff9f43', '#ffd23f', '#e8604c', '#7cc84f'];

  // ================= Robot Quét Sân Cọt Kẹt =================
  const LIME = '#93d64b', LEAF = '#5fae3a';
  const choi = (q, c) => { for (let i = 0; i < 8; i++) { const f = i * PI / 4; q.box(sin(f) * .29, .02, cos(f) * .29, .16, .1, .34, i % 2 ? c : CREAM, { ry: f, rx: .22, flat: 1 }); } q.cyl(0, .1, 0, .2, .12, NAVY, { seg: 6 }); q.cyl(0, .22, 0, .1, .08, SUN, { seg: 4 }); };
  C.npc({ id: 'nrobot1', name: 'Robot Quét Sân Cọt Kẹt', block: 'robot', at: [-12.5, 11.2], face: .8, areas: ['kn', 'tv'], face2: '🧹',
    hello: ['Cọt kẹt, cọt kẹt! Chú quét đây, nhấc chân lên nào!', 'Chú vừa quét xong thì lá lại rụng. Cái cây trêu chú đấy!', 'Cổ chú kêu to quá, mèo tưởng chuột, rình cả buổi!', 'Cô Xì Xụp lại làm đổ nước. Chú trượt một vòng, vui phết!', 'Sóc ơi, chú quét được ba con ốc của cháu này!'],
    helloEn: [EN('Squeak, squeak! Here I come!'), EN('Feet up! I am sweeping!'), EN('My brushes go round and round!'), EN('Bye-bye, little leaves!')],
    viec: [
      { at: [-12.5, 11.2], face: .8, s: 15, bong: '🍂', anim(v, t) {                             // quét lá dưới gốc cây, lá bay tung theo chổi
        const w = sin(t * 1.6); v.g.rotation.y = w * .55; v.g.position.x = w * .35; v.g.position.z = cos(t * 1.6) * .2; v.dat(4, 0, .02, 1.35, 0, t * 2.2); v.P[4].scale.set(1, 1 + sin(t * 9) * .25, 1);
        v.tay('armL', .95, 1.1 + sin(t * 3.2) * .25, .6); v.tay('armR', -.95, 1.1 - sin(t * 3.2) * .25, .6); v.J.head.rotation.x = .16; v.J.head.rotation.y = w * -.35; } },
      { at: [8.4, -1.2], face: .4, s: 13, bong: '💨', anim(v, t) {                              // phóng tới phóng lui trước băng chuyền rồi xoay tít một vòng
        const u = t % 6, k = u < 4 ? 0 : ss((u - 4) / 1.6); v.g.position.x = u < 4 ? sin(u * PI) * .8 : 0; v.g.rotation.z = u < 4 ? -cos(u * PI) * .07 : 0; v.g.rotation.y = k * 2 * PI;
        v.tay('armL', 1.5, 1 + k, .3); v.tay('armR', -1.5, 1 + k, .3); v.J.head.rotation.x = .1; v.J.head.rotation.z = u < 4 ? cos(u * PI) * .16 : 0; } },
      { at: [11.6, .5], face: 1.2, s: 12, bong: '✨', anim(v, t) {                              // phủi bụi cho chú robot tí hon
        const w = sin(t * 8), H = v.tay('armR', -1.15 + w * .18, 1.1 + sin(t * 1.3) * .2, 1); v.dat(2, H.x, H.y, H.z, .85, 0, .1 - w * .45); v.tay('armL', .95, .8, .45); v.J.head.rotation.x = -.04; v.J.head.rotation.z = sin(t * 1.5) * .14; } },
      { at: [-12, -1.5], face: .75, s: 13, bong: '💧', anim(v, t) {                             // tra dầu vào con ốc bên tai cho hết kêu, rồi lắc thử: vẫn cọt kẹt
        const u = t % 6, k = ss(u * 2) * (1 - ss((u - 3.2) * 2)), r = u > 4 && u < 5.6 ? 1 : 0, H = v.tay('armR', -1.4 + k * .2, .75 + k * .79, .5 - k * .2); v.dat(3, H.x, H.y, H.z, 0, .5, -k * .9); v.tay('armL', .95, .75, .35);
        v.J.head.rotation.z = -.14 * k + r * sin(t * 16) * .12; v.J.head.rotation.y = r * sin(t * 8) * .5; v.g.position.y = r * abs(sin(t * 8)) * .06; } }
    ],
    look: { kind: 'robot', s: 1.12, color: '#ffe9b8', top: LIME,
      ro: { ha: { head: [0, -.52, 0], armL: [.4, -.5, 0], armR: [-.4, -.5, 0] }, giau: ['legL', 'legR'],
        do: [{ p: [.52, -.03, .86] }, { p: [-.52, -.03, .86] }, { p: [0, 1, 1], an: 1 }, { p: [0, 1, 1], an: 1 }, { p: [0, 0, 1.3], an: 1 }],
        dang(v, anim, t) {                                                // chạy bằng bánh: không nhún, chỉ rung; hai chổi luôn xoay
          const w = anim === 'walk', s = w ? 9 : 4.5; v.P[0].rotation.y = -t * s; v.P[1].rotation.y = t * s; if (anim !== 'cheer') v.g.position.y = w ? abs(sin(t * 14)) * .025 : 0; v.J.body.rotation.y = 0;
          if (w) { v.g.rotation.z = sin(t * 14) * .018; v.J.head.rotation.z = sin(t * 7) * .12; v.tay('armL', 1, .75 + sin(t * 7) * .06, .5); v.tay('armR', -1, .75 - sin(t * 7) * .06, .5); } } },
      extraBody(p) {
        p.I.length = 0;
        for (const s of [-1, 1]) { p.cyl(s * .74, .3, -.18, .31, .2, NAVY, { rz: -s * PI / 2, seg: 9 }); p.cyl(s * .93, .3, -.18, .16, .04, SUN, { rz: -s * PI / 2, seg: 6 }); ong(p, [s * .3, .34, .5], [s * .52, .22, .86], .06, STEEL); }
        p.cyl(0, .16, 0, .78, .14, NAVY, { seg: 14, open: 1 }); p.cyl(0, .28, 0, .84, .4, LIME, { seg: 18, open: 1 }); p.cyl(0, .68, 0, .84, .2, LIME, { r2: .2, seg: 18, open: 1, top: '#c2ee84' });
        for (let i = -3; i <= 3; i++) p.box(sin(i * .27) * .83, .34, cos(i * .27) * .83, .2, .13, .05, i % 2 ? NAVY : SUN, { ry: i * .27, flat: 1 });                                   // sọc vàng đen trước bụng
        for (const s of [-1, 1]) { p.cyl(s * .33, .59, .72, .1, .1, '#fff6a8', { rx: PI / 2, seg: 7, flat: 1 }); lo(p, s * .8, .92, 0, .17, SUN); }
        for (let i = 0; i < 4; i++) p.cyl(0, .8 + i * .08, 0, .23, .05, i % 2 ? NAVY : STEEL, { seg: 8, open: 1 });                                                                             // cổ lò xo
        // thùng rác sau lưng, lá thò ra
        p.box(0, .42, -.8, .92, .74, .56, '#7fd0d6'); p.box(0, 1.1, -.8, 1, .1, .64, CREAM); p.box(0, .62, -1.09, .5, .3, .03, CREAM); for (let i = 0; i < 3; i++) p.box(-.14 + i * .14, .68, -1.11, .06, .18, .03, LEAF);
        for (let i = 0; i < 5; i++) lo(p, -.3 + i * .15, 1.24 + (i % 3) * .07, -.8 + (i % 2 ? .13 : -.12), .15, LA[i % 4], { sy: 1.25, sz: .3, rz: (i - 3) * -.3, ry: i });
        // 0, 1: chổi xoay; 2: phất trần; 3: bình dầu; 4: đống lá đang bị quét
        p.part(0, 0, 0, q => choi(q, CORAL)); p.part(0, 0, 0, q => choi(q, '#4fa8f0'));
        p.part(0, 0, 0, q => { q.cyl(0, -.16, 0, .05, .6, WOOD, { seg: 6 }); for (let i = 0; i < 4; i++) lo(q, sin(i * 1.57) * .12, .58, cos(i * 1.57) * .12, .17, i % 2 ? '#ff8fc0' : '#ffd0e6', { sy: 1.5 }); lo(q, 0, .82, 0, .17, '#ff8fc0'); });
        p.part(0, 0, 0, q => { q.cyl(0, -.12, 0, .2, .26, CORAL, { seg: 8 }); q.cyl(0, .14, 0, .2, .16, '#ff9a83', { r2: .04, seg: 8, open: 1 }); ong(q, [0, .26, 0], [.36, .5, 0], .045, STEEL, { r2: .02 }); q.box(-.28, -.08, 0, .05, .2, .08, STEEL); q.box(-.23, .1, 0, .12, .05, .08, STEEL); lo(q, .42, .42, 0, .06, SUN, { sy: 1.4 }); });
        p.part(0, 0, 0, q => { for (let i = 0; i < 7; i++) { const f = i * 2.4, r = .18 + (i % 4) * .13; lo(q, sin(f) * r, .1 + (i % 3) * .17, cos(f) * r, .16, LA[i % 4], { sy: .3, sz: 1.3, ry: f, rz: .5, rx: i }); } });
      },
      extraHead(p) {
        p.I.length = 0;
        // cái đầu như chiếc xô úp ngược, tóc là giẻ lau
        p.cyl(0, .06, 0, .56, .78, '#ffe9b8', { r2: .6, seg: 16 , open: 1 }); p.cyl(0, .04, 0, .6, .1, LEAF, { seg: 14, r2: .56 }); p.cyl(0, .8, 0, .64, .1, LEAF, { seg: 14, open: 1 }); lo(p, 0, .88, 0, .63, LIME, { sy: .48, seg: 14, rows: 4 });
        for (let i = 0; i < 8; i++) { const f = i * .785 + .39; ong(p, [sin(f) * .1, 1.26, cos(f) * .1], [sin(f) * .5, 1.02 + (i % 2) * .06, cos(f) * .5], .1, i % 2 ? '#8fd8ff' : WHITE, { r2: .12, seg: 5 }); lo(p, sin(f) * .53, .98 + (i % 2) * .06, cos(f) * .53, .13, i % 2 ? '#8fd8ff' : WHITE); } lo(p, 0, 1.28, 0, .15, CORAL);
        // mắt to mắt bé
        p.cyl(.23, .57, .5, .23, .12, NAVY, { rx: PI / 2, seg: 12 }); p.cyl(.23, .57, .6, .18, .05, WHITE, { rx: PI / 2, seg: 11, flat: 1 }); p.ball(.22, .56, .64, .11, INK, { seg: 7, sz: .5 }); lo(p, .26, .61, .69, .035, WHITE);
        p.cyl(-.23, .55, .5, .17, .11, NAVY, { rx: PI / 2, seg: 10 }); p.cyl(-.23, .55, .59, .125, .05, WHITE, { rx: PI / 2, seg: 10, flat: 1 }); p.ball(-.22, .55, .63, .08, INK, { seg: 7, sz: .5 }); lo(p, -.19, .585, .67, .027, WHITE);
        p.box(.26, .78, .62, .3, .07, .08, WOOD, { rz: .2 }); p.box(-.24, .73, .62, .24, .06, .08, WOOD, { rz: .12 });
        // ria bàn chải
        p.box(0, .34, .6, .74, .1, .14, CORAL); for (let i = -3; i <= 3; i++) p.box(i * .1, .17, .63 - abs(i) * .008, .085, .19, .09, i % 2 ? WOOD : '#c98a4b', { rz: i * .07, flat: 1 }); p.box(0, .1, .58, .2, .05, .05, '#a8434f');
        for (const s of [-1, 1]) { p.cyl(s * .54, .42, 0, .17, .14, SUN, { rz: -s * PI / 2, seg: 7 }); p.cyl(s * .66, .42, 0, .09, .08, NAVY, { rz: -s * PI / 2, seg: 6 }); lo(p, s * .45, .33, .43, .09, '#ff9fb2', { sz: .5 }); }
      } } });

  // ================= Robot Bán Nước Xì Xụp =================
  const PINK = '#ff7fa6', DEEP = '#e85585', CAM = '#ffa02e', LY = ['#ff5d5d', '#ffd23f', '#4fa8f0', '#7ed957', '#b48cff'];
  const coc = (q, x, y, z, c, k = 1) => q.at(x, y, z, 0, w => { w.cyl(0, 0, 0, .11, .27, c, { r2: .145, seg: 7, open: 1 }); w.cyl(0, .27, 0, .155, .035, WHITE, { seg: 6 }); w.cyl(.04, .28, 0, .022, .22, c === '#ff5d5d' ? '#4fa8f0' : '#ff5d5d', { seg: 4, open: 1, rz: -.25 }); }, k);
  C.npc({ id: 'nrobot2', name: 'Robot Bán Nước Xì Xụp', block: 'robot', at: [11.8, 6.6], face: -.7, areas: ['toan', 'so'], face2: '🥤',
    hello: ['Xì xụp! Nước cam mát lạnh đây! Ai khát nào?', 'Cô rót cho khách một ly, lại lỡ uống hết hai ly.', 'Bụng cô tròn vì toàn nước thôi. Nghe này, ọc ọc ọc!', 'Chú Cọt Kẹt xin cốc nước chanh để rửa chổi. Eo ôi!', 'Bạn Sóc xin hết nắp cốc. Bạn ấy làm bánh xe đấy!'],
    helloEn: [EN('Slurp, slurp! Yummy orange juice!'), EN('My tummy goes glug, glug!'), EN('Red cup, yellow cup, blue cup!'), EN('Oops! I drank it all!')],
    viec: [
      { at: [11.8, 6.6], face: -.7, s: 14, bong: '🥤', anim(v, t) {                              // giơ khay lên cao rao hàng, lắc lư
        const w = sin(t * 2.4), H = v.tay('armR', -1.15, 2.1, .35); v.dat(0, H.x - .08, H.y + .12, H.z + .1, 0, t * .6, w * .05); v.tay('armL', 1.3 + sin(t * 6) * .25, 2, .5); v.J.body.rotation.z = w * .06; v.J.head.rotation.z = -w * .1; v.g.position.y = abs(w) * .06; } },
      { at: [.4, -1.3], face: .35, s: 13, bong: '🍹', anim(v, t) {                                 // lắc bình pha nước, cả người lắc theo
        const u = t % 5, k = u < 3.6 ? 1 : 0, w = sin(t * 17) * k, up = sin(t * 2.1) * .28, y = 1.45 + up + w * .07; v.P[0].visible = false; v.tay('armR', -.2, y, 1); v.tay('armL', .2, y, 1); v.dat(1, 0, y + (k ? 0 : .35 * sin((u - 3.6) / 1.4 * PI)) - .1, .98, 0, 0, k ? w * .3 : (u - 3.6) / 1.4 * 2 * PI);
        v.J.body.rotation.z = w * .04; v.J.head.rotation.z = -w * .05; v.J.head.rotation.x = k ? .05 : -.2; } },
      { at: [-12.4, 6.9], face: .9, s: 14, bong: '😋', anim(v, t) {                               // hút một hơi dài, bụng phình ra, rồi giật mình nấc
        const u = t % 6, k = ss(u * 1.6) * (1 - ss((u - 4.2) * 5)), f = u < 4.2 ? ss((u - .6) / 3.4) : 1 - ss((u - 4.6) * 2), hop = u > 4.6 && u < 5.4 ? sin((u - 4.6) / .8 * PI) : 0; v.P[0].visible = false;
        const H = v.tay('armR', -.22 - .2 * (1 - k), 1.15 + k * .35, 1.05); v.dat(2, H.x + .16, H.y - .12, H.z + .14, -.1 * k); v.tay('armL', .5, .95, .95); v.J.body.scale.set(1 + f * .09, 1 + f * .02, 1 + f * .09);
        v.J.head.rotation.x = k * .05 - hop * .2; v.J.head.rotation.z = k * sin(t * 12) * .012; v.g.position.y = hop * .3; } },
      { at: [12.2, 3.5], face: -.5, s: 13, bong: '🍊', anim(v, t) {                               // rót nước từ bình vào từng cốc trên khay
        const u = t % 4, k = ss(u * 2) * (1 - ss((u - 2.8) * 2)); let H = v.tay('armR', -.6, 1.05, 1); v.dat(0, H.x + .1, H.y + .06, H.z + .25, 0, Math.floor(t / 4) * 1.257); H = v.tay('armL', .5, 1.75 + k * .12, .75); const x = H.x, y = H.y, z = H.z; v.dat(1, x, y - .1, z + .12, 0, 0, .35 + k * 1.35);
        v.J.head.rotation.x = .12; v.J.head.rotation.y = -.14; if (k > .9) { v.dat(3, x - .56, v.P[0].position.y + .3, z + .16); v.P[3].scale.y = max(.1, y - .06 - v.P[3].position.y); } } }
    ],
    look: { kind: 'robot', s: 1.12, color: CREAM, top: PINK, shoes: DEEP,
      ro: { ha: { head: [0, .22, 0], armL: [.3, -.02, .05], armR: [-.3, -.02, .05] }, giau: ['legL', 'legR'], do: [{ p: [0, 1, 1.15] }, { p: [0, 1, 1], an: 1 }, { p: [0, 1, 1], an: 1 }, { p: [0, 1, 1], an: 1 }, { o: 'legL', p: [.13, 0, .16] }, { o: 'legR', p: [-.13, 0, .16] }],
        dang(v, anim, t) {                                                // luôn giữ khay thăng bằng: đi thì hai tay bưng, nói chuyện thì một tay
          v.J.body.rotation.y = 0; const w = anim === 'walk';
          if (w || anim === 'idle') { const y = 1.02 + (w ? sin(t * 16) * .015 : 0); v.tay('armR', -.42, y, 1); v.tay('armL', .42, y, 1); v.dat(0, 0, y + .04, 1.2, 0, 0, w ? sin(t * 8) * .04 : 0); if (w) v.J.body.rotation.z = sin(t * 8) * .06; }
          else { const H = v.tay('armR', -1.15, 1.32, .75); v.dat(0, H.x - .1, H.y + .1, H.z + .2); } } },
      extraBody(p) {
        p.I.length = 0;
        lo(p, 0, .98, 0, .86, PINK, { seg: 14, rows: 8, sy: .9, top: '#ffabc4' }); p.cyl(0, .66, 0, .795, .1, DEEP, { r2: .83, seg: 14, open: 1 });
        // cửa sổ tròn nhìn thấy nước cam bên trong
        p.cyl(0, 1.02, .84, .32, .07, DEEP, { rx: PI / 2, seg: 13 }); p.cyl(0, 1.02, .88, .26, .05, '#d9f4ff', { rx: PI / 2, seg: 13, flat: 1 }); p.box(0, .83, .93, .36, .16, .02, CAM, { flat: 1 }); p.box(0, .98, .93, .47, .06, .02, CAM, { flat: 1 });
        // cổ áo mái hiên sọc như quầy nước
        for (let i = 0; i < 12; i++) { const f = i * PI / 6; p.box(sin(f) * .6, 1.52, cos(f) * .6, .34, .07, .46, i % 2 ? WHITE : CORAL, { ry: f, rx: .55, flat: 1 }); } p.cyl(0, 1.6, 0, .4, .16, DEEP, { seg: 10, open: 1 });
        // thùng đá sau lưng
        p.box(0, .72, -.84, .72, .7, .4, '#8fd8ff'); p.box(0, 1.4, -.84, .78, .09, .46, WHITE); for (const [x, y, r] of [[-.16, .92, .3], [.15, 1.1, -.2]]) p.box(x, y, -1.05, .19, .19, .05, WHITE, { rz: r }); for (const s of [-1, 1]) lo(p, s * .78, 1.38, .05, .2, DEEP, { seg: 6, rows: 4 });
        // 0: khay năm cốc; 1: bình lắc; 2: ly to có ống hút; 3: dòng nước
        p.part(0, 0, 0, q => { q.cyl(0, -.04, 0, .5, .08, '#c98a4b', { r2: .54, seg: 13 }); q.cyl(0, -.04, 0, .52, .13, WOOD, { r2: .6, seg: 13, open: 1 }); LY.forEach((c, i) => coc(q, sin(i * 1.257) * .34, .03, cos(i * 1.257) * .34, c, 1.15)); });
        p.part(0, 0, 0, q => { q.cyl(0, -.2, 0, .2, .46, '#ffc76b', { r2: .24, seg: 9, top: CAM }); q.cyl(0, .26, 0, .25, .1, STEEL, { seg: 9 }); q.cyl(0, .36, 0, .2, .16, STEEL, { r2: .06, seg: 9, open: 1 }); lo(q, 0, .56, 0, .08, CORAL); q.cyl(0, .0, 0, .235, .1, WHITE, { r2: .25, seg: 9, open: 1 }); });
        p.part(0, 0, 0, q => { q.cyl(0, -.2, 0, .19, .5, '#4fa8f0', { r2: .27, seg: 9 }); q.cyl(0, .3, 0, .29, .06, WHITE, { seg: 9 }); lo(q, 0, .06, .235, .1, WHITE, { sz: .3 }); ong(q, [.02, .3, -.02], [.05, .6, -.16], .035, CORAL); });
        p.part(0, 0, 0, q => q.cyl(0, 0, 0, .04, 1, CAM, { seg: 5, open: 1, flat: 1 })); for (const s of [0, 1]) p.part(0, 0, 0, q => lo(q, 0, -.38, .1, .25, DEEP, { seg: 6, rows: 4, sy: .7, sz: 1.5 }));
      },
      extraHead(p) {
        p.I.length = 0;
        lo(p, 0, .5, 0, .62, '#fff8ea', { seg: 14, rows: 8, sy: .9 }); p.cyl(0, .5, .36, .5, .24, DEEP, { rx: PI / 2, r2: .47, seg: 14 }); p.cyl(0, .5, .59, .43, .03, NAVY, { rx: PI / 2, seg: 14, flat: 1 });
        for (const s of [-1, 1]) { p.ball(s * .19, .57, .62, .115, '#7ff0ff', { seg: 8, sy: 1.2, sz: .4 }); lo(p, s * .19 + .04, .63, .665, .035, WHITE); lo(p, s * .29, .38, .62, .07, '#ff8fb0', { sz: .4 }); p.cyl(s * .56, .5, 0, .2, .13, DEEP, { rz: -s * PI / 2, seg: 8 }); lo(p, s * .72, .5, 0, .11, SUN); }
        lo(p, .02, .36, .62, .075, '#ff8fb0', { sz: .5 });                                                                                                                       // miệng chu ra hút
        // ly nước cam khổng lồ đội trên đầu, ống hút vòng xuống tận miệng
        p.cyl(0, .94, -.04, .34, .54, '#ffd08a', { r2: .46, seg: 12, open: 1, top: CAM }); p.cyl(0, 1.12, -.04, .4, .16, WHITE, { r2: .432, seg: 12, open: 1 }); p.cyl(0, 1.48, -.04, .5, .08, WHITE, { seg: 12 });
        const S = [[.12, 1.5, .02], [.2, 1.86, .1], [.5, 1.86, .4], [.68, 1.5, .62], [.66, .7, .8], [.36, .34, .84], [.03, .36, .64]]; for (let i = 0; i < 6; i++) { ong(p, S[i], S[i + 1], .055, i % 2 ? WHITE : CORAL); lo(p, ...S[i + 1], .06, i % 2 ? WHITE : CORAL, { seg: 5, rows: 3 }); }
        // lát cam cài miệng ly
        p.cyl(-.42, 1.62, .1, .3, .07, CAM, { rx: PI / 2, seg: 12, flat: 1 }); p.cyl(-.42, 1.62, .12, .25, .07, '#fff0c4', { rx: PI / 2, seg: 12, flat: 1 }); for (let i = 0; i < 4; i++) { const f = i * 1.571 + .4; p.box(-.42 + cos(f) * .05, 1.62 + sin(f) * .05, .19, .1, .17, .02, '#ffb84d', { rz: f - PI / 2, flat: 1 }); }
      } } });

  // ================= Bạn Sóc Nhặt Ốc =================
  const FUR = '#8791ab', DUOI = '#6f7894', KEM = '#fff1de', TIM = '#7a5bd0';
  C.npc({ id: 'nrobot3', name: 'Bạn Sóc Nhặt Ốc', block: 'robot', at: [-2.7, -1.3], face: 1.1, areas: ['kh', 'rb'], face2: '🐿️',
    hello: ['Suỵt! Tớ nghe tiếng ốc vít lăn đâu đây. Keng keng!', 'Mũ của tớ bay được đấy! Bay cao bằng con kiến nhảy.', 'Tớ chế máy gãi lưng, mà nó toàn gãi cái bàn!', 'Chú Cọt Kẹt quét mất ốc của tớ. Tớ chạy theo mãi!', 'Cô Xì Xụp cho ống hút, tớ lắp thành kính ngắm sao!'],
    helloEn: [EN('Look! I found a shiny screw!'), EN('My hat can fly! Whee!'), EN('I make funny machines!'), EN('Click, clack! Is it working?')],
    viec: [
      { at: [-2.7, -1.3], face: 1.1, s: 14, bong: '🧲', anim(v, t) {                             // câu ốc vít bằng cần nam châm
        const u = t % 5, k = ss((u - 3) * 4) * (1 - ss((u - 4.4) * 2.2)), w = sin(t * 1.9) * (1 - k), H = v.tay('armR', -.35 - k * .75 + w * .3, 1.05 + k * .45, 1 - k * .4); v.dat(0, H.x, H.y, H.z, 2.05 - k * 1.75, 0, -w * .4 + k * .5); v.tay('armL', .5 - k * .1, .8 + k * 1.3, .7);
        v.J.head.rotation.x = .26 - k * .4; v.J.head.rotation.y = -.15 + w * .3; v.J.body.rotation.x = .1 * (1 - k); v.g.position.y = k * abs(sin(t * 10)) * .16; } },
      { at: [-11, -4.5], face: 1.18, s: 13, bong: '🪛', anim(v, t) {                             // vặn ốc cho robot tí hon, ghé tai nghe
        const u = t % 5, k = u < 3.4 ? 1 : 0, H = v.tay('armR', -.15, 1.1, 1); v.P[0].visible = false; v.dat(3, H.x, H.y, H.z, PI / 2 - .1, 0, 0); v.P[3].rotation.y = k * sin(t * 5) * 1.4; v.tay('armL', .4, 1.15, 1); v.J.body.rotation.x = .08; v.J.head.rotation.x = k ? .14 : .05; v.J.head.rotation.y = k ? 0 : -.5; v.J.head.rotation.z = k ? sin(t * 5) * .05 : .3; } },
      { at: [-12.2, 14.6], face: .5, s: 14, bong: '💡', anim(v, t) {                               // máy gãi lưng chạy loạn, rung cả hai tay
        const u = t % 5, on = u > 1.2 ? 1 : 0, r = on * sin(t * 32) * .025; v.P[0].visible = false; v.tay('armR', -.34, .85, .8); v.tay('armL', .34, .85, .8); v.dat(2, r, .86 + abs(r), .98, 0, 0, r * 2); v.P[2].children[1].rotation.z = on ? sin(t * 9) * .7 : .5;
        v.J.head.rotation.x = on ? -.06 : .2; v.J.head.rotation.y = on ? sin(t * 4.5) * .22 : 0; v.J.body.rotation.x = on * -.07; } },
      { at: [12.2, 11.2], face: -.6, s: 14, bong: '🚁', anim(v, t) {                              // bật mũ chong chóng, nhấc lên khỏi đất được một tí
        const u = t % 6, k = ss((u - .8) * 1.2) * (1 - ss((u - 4.6) * 1.6)); v.P[0].visible = false; v.P[1].rotation.y = t * 24; v.g.position.y = k * (.5 + sin(t * 3) * .1); v.g.rotation.z = k * sin(t * 2.2) * .12; v.tay('armL', 1.4, 1.5 + sin(t * 13) * .45 * k, .2); v.tay('armR', -1.4, 1.5 + sin(t * 13) * .45 * k, .2);
        v.J.legL.rotation.x = k * sin(t * 9) * .6; v.J.legR.rotation.x = -k * sin(t * 9) * .6; v.J.head.rotation.x = -.12 * k; } }
    ],
    look: { kind: 'fox', s: .94, color: FUR, top: TIM, bottom: TIM, sleeve: SUN, shoes: CORAL, tail: false,
      ro: { do: [{ p: [-.6, 1, .5] }, { o: 'head', p: [0, 1.38, -.06] }, { p: [0, 1, 1], an: 1 }, { p: [0, 1, 1], an: 1 }, { o: 'legL', p: [0, 0, 0] }, { o: 'legR', p: [0, 0, 0] }], giau: ['legL', 'legR'],
        dang(v, anim, t) {                                                // cần nam châm vác chếch ra ngoài, tay trái giữ túi
          const w = anim === 'walk'; v.P[1].rotation.y = t * (w ? 11 : 2.5); const H = v.tay('armR', -.8, 1.02, .62); v.dat(0, H.x, H.y, H.z, .12, 0, .5 + (w ? sin(t * 8) * .05 : 0)); if (w || anim === 'idle') v.tay('armL', .85, .75, .35); } },
      extraBody(p) {
        p.box(0, 1.1, .32, .46, .24, .14, KEM, { rx: -.25 }); p.box(0, .74, .38, .56, .4, .16, TIM); p.box(0, .82, .46, .34, .2, .03, '#a48bea'); for (const s of [-1, 1]) { p.box(s * .22, 1.14, .35, .1, .34, .08, TIM, { rx: -.35 }); lo(p, s * .22, 1.15, .45, .06, SUN); }
        // đuôi xù to cuộn ngược lên sau lưng
        [[-.1, .66, -.62, .32], [-.34, .9, -.92, .44], [-.62, 1.42, -1.08, .54], [-.84, 2.06, -1.02, .56]].forEach(([x, y, z, r], i) => lo(p, x, y, z, r, i % 2 ? DUOI : FUR, { seg: i ? 7 : 5, rows: i ? 6 : 4 })); lo(p, -1.12, 2.52, -.96, .42, KEM, { seg: 7, rows: 5 }); lo(p, -1.42, 2.3, -.94, .24, KEM);
        p.cyl(-.44, 1.12, -1.02, .53, .11, CORAL, { seg: 10, open: 1, rz: .4 });                                                                                                          // dây buộc đuôi
        // túi ốc vít đeo chéo
        ong(p, [-.36, 1.36, .24], [.5, .84, .46], .05, WOOD, { seg: 5 }); ong(p, [-.36, 1.36, .2], [-.3, 1.3, -.3], .05, WOOD, { seg: 5 }); ong(p, [-.3, 1.3, -.3], [.56, .84, -.16], .05, WOOD, { seg: 5 });
        p.box(.72, .38, .2, .42, .5, .66, '#c98a4b'); p.box(.95, .56, .2, .03, .2, .3, SUN); p.box(.72, .84, .2, .46, .07, .7, WOOD);
        oc(p, .66, .86, .4, 1.25, SUN, { rz: .3 }); oc(p, .78, .86, .22, 1.4, CORAL, { rz: -.35 }); oc(p, .68, .86, .02, 1.25, '#5fc9f3', { rz: .1 });
        // 0: cần nam châm hút đầy ốc; 1: cánh chong chóng trên mũ; 2: máy gãi lưng; 3: tua vít to
        p.part(0, 0, 0, q => {
          q.cyl(0, -.42, 0, .055, 1.3, WOOD, { seg: 6, open: 1 }); q.cyl(0, -.44, 0, .08, .2, SUN, { seg: 6 }); q.box(0, .86, 0, .3, .12, .17, '#f2384f');
          for (const s of [-1, 1]) { ong(q, [s * .1, .9, 0], [s * .24, 1.04, 0], .09, '#f2384f', { seg: 6 }); q.box(s * .24, 1, 0, .17, .24, .17, '#f2384f'); q.box(s * .24, 1.24, 0, .17, .13, .17, WHITE); }
          oc(q, -.24, 1.35, 0, 1, SUN, { rz: .25 }); oc(q, .24, 1.35, 0, 1, '#5fc9f3', { rz: -.3 });
        });
        p.part(0, 0, 0, q => { q.cyl(0, 0, 0, .04, .2, STEEL, { seg: 5, open: 1 }); for (const s of [-1, 1]) lo(q, s * .32, .2, 0, .32, s < 0 ? CORAL : '#5fc9f3', { sy: .12, sz: .42, rx: s * .3, seg: 6 }); lo(q, 0, .22, 0, .08, SUN); });
        p.part(0, 0, 0, q => {
          q.box(0, -.22, 0, .56, .42, .44, '#5fc9f3'); q.box(0, -.12, .22, .36, .2, .03, CREAM); q.cyl(-.08, -.02, .235, .07, .03, CORAL, { rx: PI / 2, seg: 7 }); q.cyl(.09, -.02, .235, .05, .03, SUN, { rx: PI / 2, seg: 6 }); q.cyl(-.2, .2, 0, .06, .1, STEEL, { seg: 6 }); lo(q, -.2, .38, 0, .11, '#fff59a', { flat: 1 }); q.cyl(.12, .2, 0, .07, .1, NAVY, { seg: 6 });
          q.part(.12, .3, 0, w => { ong(w, [0, 0, 0], [0, .3, 0], .04, STEEL); w.box(0, .28, 0, .26, .16, .1, SUN); for (let i = -1; i <= 1; i++) w.box(i * .09, .42, .03, .06, .18, .07, SUN, { rz: -i * .2 }); });                       // bàn tay nhựa
        });
        p.part(0, 0, 0, q => { q.cyl(0, -.22, 0, .1, .4, CORAL, { seg: 7 }); q.cyl(0, .16, 0, .07, .06, SUN, { seg: 7 }); q.cyl(0, .22, 0, .04, .42, STEEL, { seg: 5, open: 1 }); q.box(0, .6, 0, .1, .08, .03, STEEL); });
        for (const s of [0, 1]) p.part(0, 0, 0, q => { q.cyl(0, -.42, 0, .15, .42, FUR, { seg: 6, open: 1 }); lo(q, 0, -.42, .1, .22, CORAL, { seg: 6, sy: .65, sz: 1.4 }); });
      },
      extraHead(p) {
        p.I.length = 0; lo(p, 0, .56, 0, .62, FUR, { seg: 13, rows: 8, sy: .94 }); lo(p, 0, .44, .52, .2, KEM, { seg: 7, rows: 4, sy: .75, sz: .8 }); lo(p, 0, .52, .68, .075, '#b8476a', { seg: 6, rows: 4 });
        for (const s of [-1, 1]) {
          lo(p, s * .33, .35, .4, .26, KEM, { seg: 7, rows: 5 }); lo(p, s * .47, .4, .57, .08, '#ff8fa3', { sz: .5 }); p.ball(s * .22, .63, .56, .1, INK, { seg: 7, sy: 1.15 }); lo(p, s * .22 + .03, .68, .645, .036, WHITE);
          lo(p, s * .5, 1.14, .02, .2, FUR, { seg: 7, rows: 5, sy: 1.6, sz: .55, rz: -s * .3 }); lo(p, s * .49, 1.12, .09, .12, '#ffc3b0', { sy: 1.6, sz: .5, rz: -s * .3 }); p.cone(s * .58, 1.36, .02, .08, .3, DUOI, { seg: 4, open: 1, rz: -s * .35 });                    // tai tròn có chỏm lông
        }
        p.box(0, .13, .66, .16, .15, .05, WHITE, { flat: 1 }); p.box(0, .13, .665, .015, .15, .05, '#c9a98a', { flat: 1 });
        // mũ bảo hộ da có kính thợ và trục chong chóng
        lo(p, 0, .92, -.06, .47, WOOD, { seg: 10, rows: 5, sy: .85 }); p.cyl(0, .92, -.05, .5, .09, '#7a4a28', { r2: .46, seg: 12, open: 1 }); p.cyl(0, 1.28, -.06, .1, .12, SUN, { seg: 6 });
        for (const s of [-1, 1]) { p.cyl(s * .19, .97, .36, .17, .13, SUN, { rx: PI / 2 - .3, seg: 9 }); p.cyl(s * .19, .985, .47, .125, .05, '#9be4fa', { rx: PI / 2 - .3, seg: 8, flat: 1 }); } p.box(0, .98, .45, .1, .06, .06, SUN);
      } } });
})();


// Người Rừng Cổ Thụ: Bác Nai Gác Rừng (tổ chim trên sừng) đứng cạnh sân đón;
// bốn người dân: Bạn Chuột Chũi Trồng Củ (làng nấm), Bác Gõ Kiến Khám Cây (đường lá đỏ, Cây Canh Gác), Cô Đom Đóm Thắp Đèn (hồ, vòng đá), Chú Lười Quét Lá (đường lá đỏ phía đông)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', WHITE = '#ffffff';
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  // bàn tay bên s (1 trái, -1 phải) nắm vào điểm (x, y, z) của một vật gắn trên thân, thân đang xoay góc b
  const nam = (J, s, x, y, z, b) => tay(s > 0 ? J.armL : J.armR, x * cos(b) + z * sin(b) - s * .46, y - 1.42, z * cos(b) - x * sin(b));
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k), kep = (v, a, b) => Math.max(a, Math.min(b, v));
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const kho = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [4, 2] : r < .15 ? [5, 3] : r < .22 ? [6, 3] : r < .35 ? [7, 4] : r < .5 ? [8, 5] : [10, 6]), g = kho[a + '_' + b] || (kho[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + r + k + seg, g = kho[id] || (kho[id] = new p.T.TorusGeometry(r, k, 3, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };
  const que = (p, a, b, r1, r2, c, seg = 5) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const mat = (p, x, y, z, r, k = .4) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { q: [7, 4] }); p.ball(s * x + r * .3, y + r * .4, z + r * .75, r * k, WHITE, { q: [4, 2] }); } };
  const la = (p, x, y, z, s, c, o = {}) => p.ball(x, y, z, s, c, { q: [5, 3], sy: .3, sz: 1.7, ...o });

  // ===================== Bác Nai Gác Rừng
  const NAI = '#c98a52', NAI2 = '#f6e0bd', SUNG = '#8a6242';
  C.npc({ id: 'nrung', name: 'Bác Nai Gác Rừng', block: 'rung', at: [-34.9, -5.2], face: 1.05, areas: ['tv', 'kh'], face2: '🦌',
    hello: ['Chào con! Bác Nai gác rừng từ hồi sừng còn bé xíu.', 'Đi nhẹ, nói khẽ nhé, anh Gấu đang ngủ trong hang.', 'Có chú chim làm tổ trên sừng bác, bác chẳng dám lắc đầu!', 'Nghe cốc cốc chưa? Bác Gõ Kiến đang khám cây đó.'],
    helloEn: [C.EN('Hello! Welcome to my forest!'), C.EN('Shh! The bear is sleeping.'), C.EN('A bird lives on my head!')],
    look: { kind: 'monkey', color: NAI, top: '#4f8f4a', bottom: '#7a5a3c', shoes: '#4a3428', tail: false, s: 1.2,
      extraHead(p) {
        nhe(p);
        p.ball(0, .4, .5, .33, NAI2, { q: [9, 5], sy: .8, sz: 1.05 }); p.ball(0, .52, .82, .11, INK, { q: [6, 3], sy: .8 }); for (const s of [-1, 1]) p.box(s * .06, .3, .83, .15, .045, .04, '#a8434f', { rz: s * .42 });
        for (const s of [-1, 1]) { p.ball(s * .68, .66, 0, .2, NAI, { sx: 1.5, sy: .7, sz: .5, rz: s * .25 }); p.ball(s * .7, .65, .07, .13, '#ffc9b0', { q: [4, 2], sx: 1.5, sy: .6, sz: .4, rz: s * .25 }); }
        // mũ kiểm lâm vành rộng
        p.cyl(0, .95, 0, .84, .07, '#3b7a45', { seg: 10 }); p.cyl(0, 1.0, 0, .5, .34, '#4b9a56', { seg: 10, r2: .4 }); p.cyl(0, 1.01, 0, .515, .1, '#ffd23f', { seg: 10, open: true, r2: .49 }); la(p, 0, 1.14, .5, .11, '#ff7a3d', { q: [4, 2], rx: PI / 2 - .2, sz: 1.4 });
        // sừng nhiều nhánh, lá non mọc trên sừng
        for (const s of [-1, 1]) {
          que(p, [s * .42, .92, 0], [s * .72, 1.5, -.05], .1, .085, SUNG, 4); que(p, [s * .72, 1.48, -.05], [s * .68, 2.12, 0], .085, .05, SUNG, 4); que(p, [s * .7, 1.44, -.05], [s * 1.18, 1.86, .06], .075, .04, SUNG, 4); que(p, [s * .7, 1.8, -.02], [s * .95, 2.22, .05], .055, .03, SUNG, 4); que(p, [s * .55, 1.16, 0], [s * .92, 1.24, .2], .06, .03, SUNG, 4);
          la(p, s * 1.24, 1.94, .08, .12, '#8fd65c', { q: [4, 2], rz: s * .6 }); la(p, s * .98, 2.32, .06, .11, '#ff8450', { q: [4, 2], rx: .8 }); la(p, s * .98, 1.24, .28, .1, '#8fd65c', { q: [4, 2] });
        }
        // tổ chim và chú chim xanh
        p.cyl(-.68, 2.04, 0, .2, .2, '#a9794a', { seg: 8, r2: .33, top: '#d9ab6a' });
        p.ball(-.68, 2.4, 0, .23, '#4db8f0', { q: [6, 4] }); p.ball(-.68, 2.36, .1, .17, '#fff3df', { q: [5, 3] }); p.ball(-.68, 2.66, .05, .17, '#4db8f0', { q: [6, 4] }); p.cone(-.68, 2.63, .2, .05, .15, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(-.68 + s * .08, 2.7, .19, .03, INK, { q: [4, 2] }); p.cone(-.68, 2.8, .02, .05, .14, '#ffd23f', { seg: 4 });
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, 1.38, 0, .46, .16, '#ff7a3d', { seg: 10, r2: .4, open: true }); p.ball(.12, 1.36, .46, .1, '#ff7a3d', {}); p.box(.2, 1.02, .5, .16, .34, .05, '#ff7a3d', { rz: .12 });   // khăn quàng lá thu
        p.cyl(0, .8, 0, .505, .12, '#6b4630', { seg: 12, r2: .49, open: true }); p.box(0, .79, .49, .2, .15, .05, '#ffd23f');
        p.ball(-.24, 1.16, .42, .1, '#ffd23f', { q: [6, 3], sz: .4 }); la(p, -.24, 1.16, .47, .055, '#4aa84e', { rx: PI / 2 });       // huy hiệu lá
        p.ball(0, .72, -.52, .16, '#ffffff', { sy: 1.3 });
        // ống nhòm đeo trước ngực
        for (const s of [-1, 1]) { p.cyl(s * .1, .98, .44, .085, .24, '#5b6478', { seg: 5, rx: .25 }); que(p, [s * .12, 1.2, .5], [s * .26, 1.48, .3], .025, .025, '#6b4630', 3); }
        // đèn lồng treo bên hông
        p.at(.62, .42, .12, 0, q => { q.cyl(0, 0, 0, .15, .28, '#ffe27a', { seg: 5, flat: 1, open: true }); q.cyl(0, .27, 0, .21, .14, '#c9483b', { seg: 5, r2: .05 }); q.cyl(0, -.05, 0, .18, .07, '#c9483b', { seg: 5 }); });
      } } });

  // ===================== Bạn Chuột Chũi Trồng Củ
  const CHUI = '#6a5673', CHUI2 = '#8d7796', HONG = '#ff9fb2';
  const dao = (v, t) => { const J = v.J, s = sin(t * 9); tay(J.armL, -.12, -.5 + s * .42, .85); tay(J.armR, .12, -.5 - s * .42, .85); J.head.rotation.x = .2 + abs(s) * .05; J.head.rotation.y = s * .07; J.body.rotation.y = s * .16; v.g.position.y = abs(s) * .06; };
  const phoi = (v, t) => { const J = v.J, u = nhip(t, 1.6), k = sin(t * 5) * .1 * u; tay(J.armL, em(-.25, .02, u) + k, em(-.5, .85, u), em(.8, .5, u)); tay(J.armR, em(.25, -.02, u) + k, em(-.5, .85, u), em(.8, .5, u)); J.head.rotation.x = em(.2, -.28, u); J.head.rotation.y = k; v.g.position.y = Math.max(0, u - .7) * .25; };
  const uong = (v, t) => { const J = v.J, u = kep(sin(t * 1.3) * 1.6, 0, 1); tay(J.armR, em(.05, .34, u), em(-.45, .3, u), .75); tay(J.armL, em(-.05, -.34, u), em(-.45, .3, u), .75); J.head.rotation.x = em(.08, -.2, u); J.head.rotation.y = (1 - u) * sin(t * .9) * .3; };
  const nho = (v, t) => { const J = v.J, w = (t * .42) % 1, k = w < .7 ? w / .7 : 0, r = w < .7 ? sin(t * 30) * .03 * k : 0, bat = w >= .7 ? sin((w - .7) / .3 * PI) : 0;   // gồng nhổ củ, bật ra thì nhảy lên khoe
    tay(J.armL, -.3 + bat * .4, em(-.72, -.45, k) + bat * 1.5, .7); tay(J.armR, .3 - bat * .4, em(-.72, -.45, k) + bat * 1.5, .7); J.body.rotation.x = -.07 * k; J.body.rotation.z = r; J.head.rotation.x = em(.28, -.05, k) - bat * .2; J.head.rotation.y = r * 2; J.legL.rotation.x = -.2 * k; J.legR.rotation.x = .2 * k; v.g.position.y = bat * .55; };
  C.npc({ id: 'nrung1', name: 'Bạn Chuột Chũi Trồng Củ', block: 'rung', at: [58.1, 50.2], face: 1.5, areas: ['so', 'kh'], face2: '🥕',
    viec: [{ at: [58.1, 50.2], face: 1.5, anim: nho, s: 15, bong: '🥕' }, { at: [54.9, 36.1], face: PI, anim: phoi, s: 13, bong: '👕' }, { at: [49.5, 48.6], face: -PI / 2, anim: uong, s: 11, bong: '🍵' }, { at: [54, 41], face: .4, anim: dao, s: 12, bong: '🕳️' }],
    hello: ['Chào bạn! Tớ đào hầm từ nhà nấm tới vườn cà rốt đó!', 'Tớ nhìn hơi mờ, nhưng mũi tớ ngửi thấy cà rốt liền!', 'Có lần tớ đào lạc, chui lên đúng giữa bàn trà!', 'Chú Lười phơi áo từ hôm qua, giờ mới kẹp xong một cái.', 'Nhổ củ to phải gồng thật chặt, rồi bật một cái: bụp!'],
    helloEn: [C.EN('Hi! I dig, dig, dig!'), C.EN('Look! A big orange carrot!'), C.EN('My nose can smell carrots.'), C.EN('Pull, pull, pop!')],
    look: { kind: 'duck', color: CHUI, top: '#ffb52e', bottom: '#3f7fd0', sleeve: '#ffcf66', shoes: '#ff7a6b', s: .94,
      extraHead(p) {
        nhe(p);
        p.ball(0, .42, .5, .31, CHUI2, { q: [10, 6], sy: .82, sz: 1.35 }); p.ball(0, .47, .95, .15, HONG, { q: [7, 5], sy: .85 }); p.ball(-.05, .53, 1.06, .035, WHITE, { q: [4, 2] }); p.box(0, .22, .87, .16, .16, .05, WHITE, { rx: -.2 });
        for (const s of [-1, 1]) for (const k of [-.12, .1]) que(p, [s * .17, .42 + k * .4, .8], [s * .52, .42 + k * 1.6, .86], .012, .012, '#cdbfd4', 3);
        for (const s of [-1, 1]) { vong(p, s * .225, .64, .6, .19, .035, '#ffffff', 9); p.ball(s * .225, .63, .55, .16, '#d5f2ff', { q: [8, 3], sz: .4 }); p.ball(s * .215, .63, .62, .06, INK, { q: [6, 3], sz: .6 }); p.ball(s * .215 + .02, .655, .655, .022, WHITE, { q: [4, 2] }); }   // kính tròn dày
        // mũ thợ mỏ có đèn
        p.raw(kho.vom || (kho.vom = new p.T.SphereGeometry(1, 11, 3, 0, PI * 2, 0, PI / 2)), 0, .87, -.02, .62, .5, .62, '#ff5d5d'); p.cyl(0, .84, -.02, .76, .07, '#e2453c', { seg: 11 }); p.box(0, 1.33, -.02, .14, .07, .7, '#ffe9c4');
        p.cyl(0, 1.08, .48, .17, .16, '#5b6478', { seg: 7, rx: PI / 2 - .2 }); p.ball(0, 1.11, .66, .14, '#fff59a', { q: [7, 3], sz: .5, flat: 1 });
      },
      extraBody(p) {
        nhe(p);
        p.box(0, .72, .43, .56, .5, .1, '#3f7fd0', { rx: -.14 }); for (const s of [-1, 1]) { p.box(s * .24, 1.16, .37, .12, .32, .06, '#3f7fd0', { rx: -.2 }); p.ball(s * .24, 1.17, .45, .055, '#ffd23f'); } p.box(0, .74, .49, .32, .24, .05, '#7fb0ee', { rx: -.14 });
        for (const x of [-.08, .06]) { p.cone(x, .98, .53, .045, .16, '#5cab3f', { seg: 4 }); p.ball(x, .95, .53, .05, '#ff8420'); }
        p.ball(0, .62, -.52, .08, CHUI2, { sy: 1.2, sz: 1.7 });
        // gùi đầy cà rốt, củ cải tím trên lưng
        p.cyl(0, .66, -.68, .3, .62, '#c98a4b', { seg: 9, r2: .42 }); vong(p, 0, 1.28, -.68, .42, .05, '#8a5a34', 9, { rx: PI / 2 });
        for (const [x, z, c, g] of [[-.2, -.6, '#ff8420', 1], [.2, -.62, '#ff9f43', 1], [0, -.86, '#ff8420', 1], [.05, -.5, '#a263d0', 0]]) { p.ball(x, 1.34, z, .15, c, { q: [6, 3], sy: g ? 1.2 : .9 }); for (const k of [-1, 1]) p.cone(x, 1.45, z, .06, .34, '#5cab3f', { seg: 4, rz: k * .3, rx: k * .15 }); }
      } } });

  // ===================== Bác Gõ Kiến Khám Cây
  const DEN = '#343a5c', DO = '#ff4d4d';
  const go = (v, t) => { const J = v.J, w = (t * .5) % 1, k = w < .5 ? sin(t * 34) : 0, n = w < .5 ? 0 : sin((w - .5) * 2 * PI); J.head.rotation.x = k * .15 + .02 - n * .06; J.head.rotation.y = n * .5; J.head.rotation.z = n * .16; tay(J.armL, -.02, -.12, .9); tay(J.armR, .02, -.12, .9); J.body.rotation.x = k * .025; };   // gõ một tràng rồi nghiêng đầu nghe
  const nghe = (v, t) => { const J = v.J, k = sin(t * 1.2); tay(J.armR, .16, .02 + k * .22, .95); tay(J.armL, .1, .42, .45); J.head.rotation.y = .75; J.head.rotation.z = -.14 + sin(t * 3) * .03; J.head.rotation.x = .06; J.body.rotation.y = -.12; };
  const ghi = (v, t) => { const J = v.J, u = kep(sin(t * .9) * 2, 0, 1); tay(J.armL, -.34, -.32, .8); tay(J.armR, .34 + sin(t * 13) * .07 * (1 - u), -.26 + sin(t * 9) * .05 * (1 - u), .78); J.head.rotation.x = em(.26, -.34, u); J.head.rotation.y = u * sin(t * .6) * .3; };
  const nhoThuoc = (v, t) => { const J = v.J, u = nhip(t, 2.2); tay(J.armR, .12, em(-.05, -.3, u), .85); tay(J.armL, -.2, -.7, .45); J.armR.rotation.z += sin(t * 16) * .07 * u; J.head.rotation.x = .24; J.head.rotation.z = u * .12; J.head.rotation.y = -.08; };
  C.npc({ id: 'nrung2', name: 'Bác Gõ Kiến Khám Cây', block: 'rung', at: [-4.4, -21.5], face: -PI / 2, areas: ['kn', 'en'], face2: '🐦',
    viec: [{ at: [-4.4, -21.5], face: -PI / 2, anim: go, s: 14, bong: '🔨' }, { at: [6.2, -18.9], face: -2.33, anim: nghe, s: 12, bong: '👂' }, { at: [7.6, -42.2], face: -2.2, anim: ghi, s: 12, bong: '📝' }, { at: [-5, -26], face: -2.55, anim: nhoThuoc, s: 11, bong: '💧' }, { at: [-17, -44.9], face: -1.95, anim: go, s: 13, bong: '🔨' }],
    hello: ['Cốc cốc cốc! Bác gõ để hỏi cây có khoẻ không.', 'Cây này đau bụng, có chú sâu nghịch ngợm ở bên trong!', 'Cây Cụ già nhất rừng, mà gõ vẫn kêu vang lắm.', 'Bác lỡ gõ nhầm cửa nhà Cô Đom Đóm, ngại quá đi!', 'Mỏ bác là búa, là kim tiêm, là cả cái trống nữa.'],
    helloEn: [C.EN('Knock, knock! Hello, tree!'), C.EN('I am a tree doctor.'), C.EN('Shh! Listen to the tree.'), C.EN('This tree is happy!')],
    look: { kind: 'duck', color: DEN, top: '#f7fbff', bottom: '#5fc9b0', sleeve: '#f7fbff', shoes: '#ff9f43', s: 1.12,
      extraHead(p) {
        nhe(p);
        for (const s of [-1, 1]) { p.ball(s * .24, .56, .22, .39, WHITE, { q: [10, 6], sy: 1.02, sz: 1 }); p.ball(s * .225, .66, .6, .1, INK, { q: [7, 4] }); p.ball(s * .225 + .035, .7, .685, .038, WHITE); p.ball(s * .43, .44, .5, .085, '#ff9fb2', { q: [6, 3], sz: .5 }); }
        p.ball(0, .47, .62, .22, '#ffb52e', { q: [9, 4], sy: .72, sz: 1.2 }); p.cone(0, .48, .7, .17, .92, '#ffb52e', { seg: 8, rx: PI / 2 }); p.box(0, .455, .8, .3, .025, .3, '#d9862a');            // mỏ dài
        for (const [y, z, r, h, a] of [[.98, .22, .19, .5, .15], [1.06, -.02, .21, .66, -.35], [.98, -.28, .2, .62, -.85], [.78, -.48, .17, .5, -1.35]]) p.cone(0, y, z, r, h, DO, { seg: 5, rx: a, top: '#ff8a6b', open: true });    // mào đỏ
        p.cyl(.0, .86, .02, .635, .1, '#cfd6e2', { seg: 12, open: true, rx: .12 }); p.cyl(0, .92, .6, .15, .06, '#ffffff', { seg: 8, rx: PI / 2 - .1 }); p.cyl(0, .92, .64, .09, .05, '#8fd9ff', { seg: 6, rx: PI / 2 - .1 });   // gương soi của bác sĩ
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .42, 0, .6, .52, '#f7fbff', { seg: 13, r2: .48, open: true }); p.box(0, .46, .53, .04, .72, .06, '#c9d6e6', { rx: -.13 });
        for (const y of [.62, .86, 1.08]) p.ball(.09, y, .58 - (y - .6) * .22, .04, '#5fc9b0');
        // ống nghe
        vong(p, 0, 1.36, .06, .4, .035, '#ff7a6b', 9, { rx: PI / 2 - .25 }); que(p, [.18, 1.26, .4], [.24, .95, .52], .03, .03, '#ff7a6b', 4); p.cyl(.24, .87, .5, .1, .05, '#8f9db5', { seg: 7, rx: PI / 2 - .15 });
        // túi thuốc in hình lá
        p.box(-.5, .42, .28, .16, .36, .46, '#8a5a34'); p.box(-.59, .5, .28, .03, .2, .26, '#ffe9c4'); la(p, -.61, .6, .28, .06, '#4aa84e', { rz: PI / 2 }); que(p, [-.44, .74, .28], [.3, 1.44, .22], .035, .035, '#6b4630', 4);
        // cánh gập, đuôi
        for (const s of [-1, 1]) { p.ball(s * .3, .98, -.34, .34, DEN, { q: [7, 4], sy: 1.35, sz: .5, rz: s * .22 }); for (let i = 0; i < 3; i++) p.ball(s * (.34 + (i % 2) * .1), .74 + i * .23, -.5, .055, WHITE, { sz: .6 }); }
        for (const s of [-1, 0, 1]) p.box(s * .14, .12, -.62, .16, .62, .06, s ? DEN : DO, { rx: .4, rz: s * .16 });
      } } });

  // ===================== Cô Đom Đóm Thắp Đèn
  const VANG = '#ffe066', TIM = '#5a4a9c';
  const lauDen = (v, t) => { const J = v.J; tay(J.armR, .1 + cos(t * 5) * .22, .12 + sin(t * 5) * .2, .85); tay(J.armL, -.16, -.12, .85); J.head.rotation.x = -.06; J.head.rotation.z = sin(t * 1.4) * .12; J.head.rotation.y = 0; v.g.position.y = .28 + sin(t * 2.2) * .08; J.legL.rotation.x = .3; J.legR.rotation.x = .45; };
  const mua = (v, t, n) => { const J = v.J, a = t * 1.7, k = sin(t * 3.4); n.yaw = a % (2 * PI); n.g.rotation.y = n.yaw; tay(J.armL, .8, .3 + k * .35, .2); tay(J.armR, -.8, .3 - k * .35, .2); J.head.rotation.z = k * .14; J.head.rotation.x = -.1; J.body.rotation.z = -k * .06; J.legL.rotation.x = .35 + k * .3; J.legR.rotation.x = .35 - k * .3; v.g.position.y = .5 + sin(t * 1.7) * .25; };
  const thap = (v, t) => { const J = v.J, u = nhip(t, 1.1); v.g.position.y = u * .75; tay(J.armR, .14, .95, .42 + sin(t * 8) * .04); tay(J.armL, .5, -.35, .3); J.head.rotation.x = -.34 * u - .08; J.head.rotation.y = 0; J.legL.rotation.x = u * .5; J.legR.rotation.x = u * .25; };
  const thiTham = (v, t) => { const J = v.J, u = nhip(t, 1.3), k = sin(t * 2.6); tay(J.armL, em(.1, .75, u), em(-.1, .35, u), .7); tay(J.armR, -em(.1, .75, u), em(-.1, .35, u), .7); J.head.rotation.x = em(.16, -.2, u); J.head.rotation.z = k * .06; v.g.position.y = .15 + u * .3; };
  C.npc({ id: 'nrung3', name: 'Cô Đom Đóm Thắp Đèn', block: 'rung', at: [-34.9, 27.2], face: -.65, areas: ['en', 'phonics'], face2: '✨',
    viec: [{ at: [-34.9, 27.2], face: -.65, anim: lauDen, s: 13, bong: '🏮' }, { at: [-25.4, 28.2], face: 0, anim: mua, s: 12, bong: '💃' }, { at: [-33.9, 53.5], face: -2.5, anim: thap, s: 12, bong: '💡' }, { at: [-48.6, 55.5], face: -2.15, anim: thiTham, s: 12, bong: '💎' }],
    hello: ['Chào con! Tối nào cô cũng thắp đèn cho cả khu rừng.', 'Mông cô biết phát sáng đó, con đừng cười nha!', 'Viên ngọc ở vòng đá thích nghe kể chuyện thì thầm.', 'Bạn Chuột Chũi mượn cô ánh sáng để đào hầm đấy.', 'Cô vừa bay vừa múa, đàn đom đóm nhỏ bắt chước liền!'],
    helloEn: [C.EN('Hello! I am a firefly!'), C.EN('Look! My tail can glow!'), C.EN('Dance with me! Turn around!'), C.EN('Little lights, good night!')],
    look: { kind: 'duck', color: '#ffd9a8', top: '#ff7aa8', bottom: '#8f7be0', sleeve: '#ffb3cf', shoes: '#ffd23f', s: 1.02,
      extraHead(p) {
        nhe(p);
        p.ball(0, .46, .56, .235, '#ffd9a8', { q: [10, 5], sx: 1.12, sy: .66, sz: 1.3 }); p.ball(0, .54, .845, .055, '#ff8fab', { q: [5, 3] }); for (let i = 0; i < 3; i++) p.box((i - 1) * .075, .4 + (i === 1 ? -.02 : 0), .86, .085, .035, .03, '#d9486a', { rz: (i - 1) * .4 });
        p.ball(0, .63, -.13, .66, TIM, { q: [11, 6], sy: .95, sz: .9 }); p.ball(0, 1.02, .24, .3, TIM, { q: [6, 3], sy: .5, sz: .8 });                                             // mái tóc như mũ trùm
        for (const s of [-1, 1]) {
          p.ball(s * .225, .62, .58, .12, INK, { q: [7, 4] }); p.ball(s * .225 + .035, .67, .68, .045, WHITE); for (const k of [0, 1]) p.box(s * (.34 + k * .02), .67 - k * .07, .56, .13, .025, .03, INK, { rz: s * (.55 - k * .4) }); p.ball(s * .4, .44, .5, .1, '#ff8fab', { q: [6, 3], sz: .4 });
          que(p, [s * .18, 1.14, .05], [s * .34, 1.62, .1], .035, .03, TIM, 4); que(p, [s * .34, 1.6, .1], [s * .62, 1.86, .3], .03, .025, TIM, 4); p.ball(s * .64, 1.9, .32, .14, VANG, { q: [6, 4], flat: 1 });                      // râu có đốm sáng
        }
        for (let i = 0; i < 5; i++) { const a = -.9 + i * .45; p.ball(sin(a) * .6, .98 + cos(a) * .1, cos(a) * .42 - .05, .1, ['#ff9ec4', '#ffffff', '#ffd23f', '#ffffff', '#ff9ec4'][i], { q: [5, 2] }); }                         // vòng hoa
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .4, 0, .76, .46, '#ff7aa8', { seg: 13, r2: .47, open: true, top: '#ffa3c4' }); for (let i = 0; i < 8; i++) { const a = i * .785; p.ball(cos(a) * .72, .43, sin(a) * .72, .1, VANG, { q: [4, 2], flat: 1 }); }
        // bụng sáng phía sau
        for (const [y, z, r, c] of [[.86, -.5, .34, TIM], [.72, -.78, .4, '#d9f06a'], [.6, -1.1, .37, '#f4ff8a'], [.52, -1.38, .27, '#ffffb8']]) p.ball(0, y, z, r, c, { q: [7, 5], flat: z < -.6 ? 1 : 0 });
        // hai đôi cánh
        for (const s of [-1, 1]) { p.ball(s * .72, 1.42, -.46, .62, '#cfeeff', { q: [8, 3], sy: .42, sz: .1, rz: s * .55, top: '#ffffff', flat: 1 }); p.ball(s * .62, 1.0, -.44, .46, '#e2d6ff', { q: [7, 3], sy: .4, sz: .1, rz: -s * .3, top: '#ffffff', flat: 1 }); }
        p.ball(0, 1.2, .4, .09, VANG, { q: [5, 3], sz: .5, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .13, 1.22, .39, .1, '#fff3df', { q: [4, 2], sx: 1.3, sz: .5, rz: s * .4 });
      } } });

  // ===================== Chú Lười Quét Lá
  const LUOI = '#a98a68', KEM = '#f4e2c2', CHOI1 = [.2, 1.3, .58], CHOI2 = [-.02, .86, .74];
  const cam = (J, b) => { nam(J, -1, ...CHOI1, b); nam(J, 1, ...CHOI2, b); };
  const quet = (v, t) => { const J = v.J, b = sin(t * 1.05) * .5; J.body.rotation.y = b; cam(J, b); J.head.rotation.y = sin(t * 1.05 - .7) * .4; J.head.rotation.x = .2; J.head.rotation.z = sin(t * .5) * .06; };
  const ngu = (v, t) => { const J = v.J, w = (t * .11) % 1, day = w > .88 ? sin((w - .88) / .12 * PI) : 0, k = sin(t * 1.4) * .04; cam(J, 0); J.head.rotation.x = em(.34 + k, -.12, day); J.head.rotation.z = em(.3, 0, day); J.head.rotation.y = day * sin(t * 9) * .3; J.body.scale.y = 1 + sin(t * 1.4) * .025; J.body.rotation.z = em(-.05, 0, day); };   // ngủ gật, giật mình ngó quanh, ngủ tiếp
  const haiLa = (v, t) => { const J = v.J, u = kep(nhip(t, .62) * 1.3 - .1, 0, 1); nam(J, 1, ...CHOI2, 0); tay(J.armR, em(.36, -.1, u), em(.14, .95, u), em(.8, .35, u)); J.head.rotation.x = em(u < .15 ? sin(t * 8) * .06 : .04, -.32, u); J.head.rotation.y = -u * .15; };
  const vayCham = (v, t) => { const J = v.J, k = sin(t * 1.1); nam(J, 1, ...CHOI2, 0); tay(J.armR, -.62 + k * .34, .75, .25); J.head.rotation.z = k * .16; J.head.rotation.x = -.05; J.body.rotation.z = k * .05; };
  C.npc({ id: 'nrung4', name: 'Chú Lười Quét Lá', block: 'rung', at: [14.6, -17.9], face: -2.4, areas: ['kn', 've'], face2: '🦥',
    viec: [{ at: [14.6, -17.9], face: -2.4, anim: quet, s: 16, bong: '🧹' }, { at: [31.6, -20.4], face: .4, anim: ngu, s: 18, bong: '💤' }, { at: [25.6, -18.6], face: .3, anim: quet, s: 15, bong: '🍁' }, { at: [39.3, -19.2], face: -2.3, anim: haiLa, s: 14, bong: '🍃' }, { at: [21.6, -23.4], face: .2, anim: vayCham, s: 11, bong: '👋' }],
    hello: ['Chào… con… Chú nói… hơi… chậm… xíu… thôi…', 'Chú quét được ba chiếc lá rồi, nghỉ một chút đã.', 'Quét xong thì lá lại rụng, thế là chú ngủ thêm.', 'Bác Gõ Kiến gõ cốc cốc, chú tưởng đồng hồ báo thức!', 'Mùa thu năm ngoái chú vẫn chưa quét xong đâu con ạ.'],
    helloEn: [C.EN('Hello… I am so slow…'), C.EN('One leaf… two leaves… nap time!'), C.EN('Red leaves! So pretty!'), C.EN('Yawn! Good night, little friend.')],
    look: { kind: 'duck', color: LUOI, top: '#7ab8d8', bottom: '#5b6f96', sleeve: LUOI, shoes: '#d9a05c', s: 1.1,
      extraHead(p) {
        nhe(p);
        p.ball(0, .5, .05, .645, KEM, { q: [11, 6], sx: .86, sy: .84 });
        for (const s of [-1, 1]) { p.ball(s * .27, .55, .5, .2, '#6b4c38', { q: [8, 5], sx: 1.45, sy: .62, sz: .85, rz: -s * .62 }); p.ball(s * .22, .58, .635, .09, INK, { q: [7, 4] }); p.ball(s * .22 + .025, .59, .72, .03, WHITE); p.ball(s * .22, .635, .63, .105, '#8a664c', { q: [7, 3], sy: .62 }); }           // mí mắt lim dim
        p.ball(0, .43, .62, .235, KEM, { q: [9, 5], sx: 1.1, sy: .8, sz: 1.08 }); p.ball(0, .52, .85, .1, '#3d2c28', { q: [6, 3], sx: 1.35, sy: .8 }); for (let i = 0; i < 4; i++) p.box((i - 1.5) * .1, .345 + abs(i - 1.5) * .022, .87 - abs(i - 1.5) * .035, .11, .035, .04, '#7a4a3a', { rz: (i - 1.5) * .22, ry: (i - 1.5) * .3 });
        // mũ ngủ sọc, lá đỏ dính trên mũ
        p.cyl(0, .96, -.06, .585, .17, '#fffaf0', { seg: 12, r2: .52 }); que(p, [0, 1.12, -.08], [.24, 1.5, -.16], .49, .3, '#ff8a5c', 9); que(p, [.23, 1.46, -.16], [.66, 1.62, -.2], .29, .13, '#ffd23f', 7); que(p, [.62, 1.62, -.2], [.92, 1.3, -.18], .13, .07, '#ff8a5c', 6); p.ball(.94, 1.24, -.18, .14, '#fffaf0', { q: [6, 4] });
        la(p, -.3, 1.32, .22, .15, '#e2453c', { ry: .6, rx: .7 }); la(p, .1, 1.42, .26, .12, '#ffb52e', { ry: -.8, rx: .8 });
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .93, .2, .36, KEM, { q: [7, 5], sy: 1.05, sz: .75 }); for (const s of [-1, 1]) p.box(s * .33, .62, .32, .24, .8, .16, '#7ab8d8', { rx: -.14, rz: s * .1, ry: s * .35 });
        for (let i = 0; i < 4; i++) p.ball(Math.cos(i * 1.9 + 2.4) * .46, .72 + i * .16, sin(i * 1.9 + 2.4) * .42 - .02, .06, WHITE);
        // chổi cành ôm trước người
        que(p, [.28, 1.72, .5], [-.16, .42, .86], .05, .05, '#a8662f', 6); p.at(-.2, 0, .9, 0, q => { q.cyl(0, .02, .04, .4, .5, '#e0b144', { seg: 9, r2: .1, top: '#c98a2f' }); q.cyl(0, .42, .01, .13, .1, '#ff5d5d', { seg: 8 }); }); for (const [x, z, c] of [[-.52, 1.12, '#e2453c'], [.12, 1.2, '#ff9a4d'], [-.2, 1.34, '#ffb52e']]) la(p, x, .06, z, .14, c, { ry: x * 5 });
        // giỏ lá sau lưng
        p.cyl(0, .7, -.62, .27, .5, '#c98a4b', { seg: 9, r2: .37 }); vong(p, 0, 1.2, -.62, .37, .045, '#8a5a34', 8, { rx: PI / 2 }); for (let i = 0; i < 6; i++) la(p, cos(i * 1.05) * .2, 1.26 + (i % 2) * .08, -.62 + sin(i * 1.05) * .2, .15, ['#e2453c', '#ff7a3d', '#ffb52e'][i % 3], { ry: i, rz: .4, q: [4, 2] });
      } } });
})();

