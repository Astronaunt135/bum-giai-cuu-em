// Chủ khu Trường Vui: Thầy Voi Bi Bô, mũ cử nhân, kính tròn, cà vạt, cặp da
G.CITY.npc({ id: 'nschool', name: 'Thầy Voi Bi Bô', block: 'school', at: [-13, 4.5], areas: ['tv', 'phonics'], face2: '🐘',
  hello: ['Chào con! Thầy là Thầy Voi Bi Bô.', 'Cái vòi của thầy viết chữ đẹp lắm.', 'Con vào lớp chơi chữ với thầy nhé!'],
  look: { kind: 'elephant', color: '#9fb4d6', top: '#2f9e8f', bottom: '#4a3f73', sleeve: '#fff6e0', shoes: '#7a4a2c', s: 1.2,
    extraHead(p) {
      for (const s of [-1, 1]) {
        p.ball(s * .86, .66, -.1, .5, '#9fb4d6', { seg: 12, sz: .22, sy: 1.12 });                    // tai to, lòng tai hồng
        p.ball(s * .96, .64, .04, .34, '#ffb9c9', { seg: 14, sz: .24, sy: 1.15 });
        p.cone(s * .27, .26, .5, .08, .42, '#fffaf0', { seg: 8, rx: 1.15, rz: -s * .35 });                           // ngà bé
        p.ring(s * .22, .61, .67, .19, .035, '#e0752d', { seg: 16 });                               // kính tròn
        p.box(s * .52, .6, .4, .05, .05, .5, '#e0752d', { ry: -s * .4 });
      }
      p.box(0, .63, .69, .1, .05, .05, '#e0752d');
      p.cyl(0, 1, -.04, .43, .24, '#4a3f73', { seg: 14 });                                         // mũ cử nhân
      p.box(0, 1.22, -.04, 1.2, .08, 1.2, '#5b4d8f', { ry: Math.PI / 4 }); p.ball(0, 1.32, -.04, .07, '#ffd23f', { seg: 7 });
      p.box(.3, 1.3, .16, .74, .03, .04, '#ffd23f', { ry: -.6 }); p.cyl(.6, .92, .37, .025, .4, '#ffd23f', { seg: 5 }); p.cone(.6, .74, .37, .1, .24, '#ffb800', { seg: 7 });
    },
    extraBody(p) {
      p.box(0, .86, .5, .22, .6, .06, '#ff4d5e', { rx: -.13 }); p.cyl(0, .84, .5, .155, .07, '#ff4d5e', { seg: 4, rx: Math.PI / 2 }); for (let i = 0; i < 3; i++) p.box(0, .93 + i * .14, .525 - i * .019, .23, .055, .05, '#ffd23f', { rz: .4 });   // cà vạt sọc
      p.box(-.3, .92, .37, .26, .22, .07, '#23796d', { ry: -.6 }); p.cyl(-.3, 1.02, .39, .035, .26, '#ff9f43', { seg: 6 }); p.cone(-.3, 1.28, .39, .035, .09, '#ffe0b8', { seg: 6 });   // bút trong túi áo
      p.soft(.62, .42, -.12, .22, .5, .66, '#c9703a', { b: .07 }); p.box(.74, .7, -.12, .03, .24, .5, '#a85628'); p.box(.76, .62, -.12, .03, .14, .13, '#ffd23f');       // cặp da
      p.box(.08, .9, -.43, .1, 1.1, .05, '#a85628', { rz: .85 });
      for (let i = 0; i < 2; i++) p.ball(.24, .82 + i * .2, .4 - i * .03, .04, '#ffd23f', { seg: 6 });
    } } });


// Người dân khu Trường Vui: Bạn Hươu Cao Kều (khăn dài), Cô Lao Công Gấu Mèo (chổi), Bạn Thỏ Đá Cầu (quả cầu)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, KIT = {};
  // tay với tới đúng điểm (x, y, z) trong hệ của người; s = -1 tay phải, 1 tay trái
  const reach = (v, s, x, y, z) => {
    const a = s < 0 ? v.J.armR : v.J.armL, dx = x - s * .46, dy = y - a.position.y, dz = z, n = Math.hypot(dx, dy, dz) || 1;
    a.rotation.z = Math.asin(dx / n); a.rotation.x = Math.atan2(-dz, -dy); a.scale.y = Math.max(.75, Math.min(1.35, n / .7));
  };
  const show = (o, on) => { o.visible = !!on; };
  // đốm dẹt áp sát quả cầu tâm (cx, cy, cz), bán kính R, hướng a, độ cao e
  const dom = (p, cx, cy, cz, R, a, e, q, c) => p.at(cx, cy, cz, a, k => k.cone(0, sin(e) * R, cos(e) * R, q, .035, c, { seg: 7, open: 1, rx: PI / 2 - e, flat: 1 }));
  const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); };
  // vẽ một món đồ rồi gắn vào bộ phận `to`
  const prop = (v, name, to, x, y, z, draw) => { const p = new C.Paint(); draw(p); const m = p.mesh(); m.position.set(x, y, z); to.add(m); return (v.do2[name] = m); };
  // thêm bộ phận riêng sau khi khung dựng xong người, rồi nối dáng mang đồ vào sau dáng chung
  const add0 = C.addNpc;
  C.addNpc = d => {
    const n = add0(d), k = KIT[d.id]; if (!k) return n; const v = n.v, J = v.J, g = v.g, pose = v.pose, o = (v.cho = { x: 0, y: 0, z: 0, gx: 0, gy: 0, gz: 0, f: 0, k: 0, gk: 0, t: 0 }); v.do2 = {}; k.make(v, J, g);
    v.pose = (anim, t) => {
      pose.call(v, anim, t); const dt = Math.max(0, Math.min(.05, t - o.t)), e = 1 - Math.exp(-dt * 8); o.t = t;
      o.x += (o.gx - o.x) * e; o.y += (o.gy - o.y) * e; o.z += (o.gz - o.z) * e; o.k += (o.gk - o.k) * e; o.gx = o.gy = o.gz = o.gk = 0;      // dời chỗ và khoá hướng chạy mềm, việc nào không xin thì tự về 0
      n.g.position.x += o.x; n.g.position.z += o.z; const q = o.f - n.g.rotation.y; n.g.rotation.y += Math.atan2(sin(q), cos(q)) * o.k; g.position.y += o.y;
      g.position.x = g.position.z = 0; g.rotation.set(0, 0, 0); J.armL.scale.y = J.armR.scale.y = 1; J.body.rotation.x = 0; k.carry(v, anim, t, v.do2, J, g);
    };
    return n;
  };

  // việc gắn với đồ vật trong khu: giữ hướng của chỗ làm (khung quay người về phía bé khi bé lại gần), dời người (x, y, z) khỏi chỗ đứng
  const giu = (v, n, x = 0, y = 0, z = 0) => { const o = v.cho; o.f = n.viec[n.wi % n.viec.length].face || 0; o.gk = 1; o.gx = x; o.gy = y; o.gz = z; };

  // ================= Bạn Hươu Cao Kều
  const NAU = '#a8652e', VANG = '#ffcf5c', DO = '#e8475b', KEM = '#fff3d6', SOC = i => (i % 2 ? KEM : DO);
  KIT.nschool1 = {
    make(v, J, g) {
      const T = window.THREE, neck = (J.neck = new T.Group()); neck.position.set(0, 1.3, 0); g.add(neck);
      prop(v, 'co', neck, 0, 0, 0, p => {
        p.cyl(0, 0, 0, .31, 1.42, VANG, { r2: .2, seg: 10, open: 1 });
        for (const [a, y, r] of [[.5, .74, .11], [-.7, .92, .1], [1.9, .95, .11], [-2, .75, .11], [.1, 1.12, .08]]) { const q = .3 - y * .075; dom(p, 0, y, 0, q - .01, a, .07, r, NAU); }
        for (let i = 0; i < 4; i++) p.cone(0, .7 + i * .18, -.22 + i * .015, .1, .3, NAU, { seg: 4, rx: -.7, open: 1 });                       // bờm
        for (let i = 0; i < 3; i++) p.cyl(0, .06 + i * .17, 0, .46 - i * .025, .185, SOC(i), { r2: .41 - i * .025, seg: 10, rz: i % 2 ? .05 : -.05 });         // khăn quấn ba vòng
      });
      neck.add(J.head);
      prop(v, 'khan', g, .24, 1.46, .36, p => { for (let i = 0; i < 5; i++) p.box(0, -.2 * (i + 1), 0, .28, .2, .07, SOC(i)); for (const x of [-.08, .08]) p.box(x, -1.11, 0, .07, .11, .05, KEM); });
      prop(v, 'cap', g, 0, .62, -.56, p => { p.box(0, 0, 0, .74, .74, .34, '#3f86e0', { top: '#5fa0f2' }); p.box(0, .08, -.2, .5, .34, .12, '#ffd23f'); p.cyl(-.2, .7, 0, .07, .42, '#57c46a', { seg: 5, open: 1 }); p.cone(-.2, 1.12, 0, .07, .15, '#ffe0b8', { seg: 5, open: 1 }); p.box(.16, .7, 0, .16, .5, .05, '#ff9f43'); });
      prop(v, 'thuoc', g, 0, 0, 0, p => { p.box(0, 0, 0, .26, 3.3, .07, '#ffd23f'); for (let i = 1; i < 4; i++) p.box(.03, i * .82, .04, .2, .07, .03, '#e8475b'); });
      prop(v, 'kinh', g, 0, 0, 0, p => { p.cyl(0, -.55, 0, .065, .5, '#8a4f2c', { seg: 5 }); p.cyl(0, .24, -.04, .35, .08, '#e0752d', { rx: PI / 2, seg: 9 }); p.cyl(0, .24, -.055, .27, .11, '#c9efff', { rx: PI / 2, seg: 9, flat: 1 }); });
      prop(v, 'sach', g, 0, 0, 0, p => { p.box(0, 0, 0, .62, .8, .05, '#57c46a'); p.box(.02, .03, .07, .56, .74, .13, KEM); p.box(0, 0, .17, .62, .8, .05, '#57c46a'); p.box(0, .34, .19, .22, .22, .04, '#ffd23f'); });
      prop(v, 'mo', g, 0, 0, 0, p => { for (const s of [-1, 1]) { p.box(s * .33, 0, 0, .66, .05, .84, '#57c46a', { rz: s * .22 }); p.box(s * .32, .05, 0, .6, .05, .76, '#fffaf0', { rz: s * .22 }); p.box(s * .33, .125, 0, .36, .015, .3, s < 0 ? '#ff7aa2' : '#3fa9f5', { rz: s * .22 }); } });
      prop(v, 'la', J.head, 0, .3, .92, p => { p.cyl(0, 0, .02, .025, .34, '#7a5236', { seg: 4, rz: 1.2, open: 1 }); for (const [x, y, r] of [[-.12, .06, .4], [-.3, .13, -.2], [-.22, -.02, 1]]) p.cone(x, y - .1, .02, .1, .26, '#57b84a', { seg: 5, rz: r }); });
    },
    carry(v, anim, t, D, J) {
      const w = anim === 'walk'; J.neck.rotation.set(w ? .06 : 0, 0, sin(t * 1.2) * .035); J.head.position.set(0, 1.26, 0); J.head.scale.setScalar(.82);
      show(D.thuoc, 0); show(D.kinh, 0); show(D.mo, 0); show(D.la, 0); put(D.cap, 0, .62, -.56); put(D.khan, .24, 1.46, .36, -.1 + (w ? sin(t * 8) * .1 : sin(t * 1.6) * .03), 0, .05);
      put(D.sach, -.44, .72, .44, 0, -.35, .08); reach(v, -1, -.5, .84, .52);                                             // ôm quyển sách bên hông
    },
  };
  const doCao = (v, t) => {                                                                     // dựng thước, nhón chân đo xem đã cao bằng cột cờ chưa
    const D = v.do2, J = v.J, k = Math.max(0, sin(t * 1.5)); show(D.sach, 0); v.g.position.y = k * .16; J.neck.rotation.set(-.05, 0, -.04);
    put(D.thuoc, -.82, .03 - k * .16, .2, 0, .15, 0); reach(v, -1, -.72, 1.25 - k * .16, .28); reach(v, 1, .72, 2.05 + sin(t * 6) * .1, .25); J.head.rotation.set(-.22 * k, -.5 * (1 - k), .08);
  };
  const soiHoa = (v, t, n) => {                                                                 // cúi cái cổ dài xuống soi bông hoa qua kính lúp
    const D = v.do2, J = v.J, a = sin(t * .8), u = .92 + sin(t * 1.3) * .05; giu(v, n); show(D.sach, 0); J.neck.rotation.set(u, a * .22, 0); J.head.rotation.set(-.42, 0, a * .12);
    put(D.khan, .24, 1.42, .4, -.1, 0, .05); v.g.position.z = .5; put(D.kinh, a * .2 - .1, 1.1, 1.36, 1, 0, 0); reach(v, -1, a * .2 - .1, .86, .94); reach(v, 1, .62, .8, -.1);
  };
  const anLa = (v, t, n) => {
    giu(v, n); const D = v.do2, J = v.J, c = t % 5; show(D.la, c > 1.4); const u = c < 1.4 ? sin(c / 1.4 * PI) : 0;                     // vươn cổ ngậm lá rồi nhai
    J.neck.rotation.x = .02 + u * .56; J.head.rotation.set(-.12 - u * .2 + (c > 1.4 ? sin(t * 11) * .05 : 0), 0, c > 1.4 ? sin(t * 5.5) * .07 : 0);
    if (c > 1.4) { reach(v, 1, .16, .92 + sin(t * 4) * .06, .56); }
  };
  const docSach = (v, t, n) => {                                                                   // ngồi hẳn lên ghế, cả bóng đổ cũng theo
    const D = v.do2, J = v.J; giu(v, n, -1, .32); J.legL.rotation.x = -1.42 + sin(t * 2.6) * .16; J.legR.rotation.x = -1.42 - sin(t * 2.6) * .16;
    show(D.sach, 0); put(D.cap, .98, .28, .02); put(D.khan, .24, 1.46, .37, -.22, 0, .05); put(D.mo, -.04, 1.08, .74, .55); reach(v, -1, -.5, 1.02, .66); reach(v, 1, .44, 1.02, .66);
    J.neck.rotation.x = .14; J.head.rotation.set(.34 + sin(t * .7) * .05, sin(t * 1.1) * .16, 0);
  };
  C.npc({ id: 'nschool1', name: 'Bạn Hươu Cao Kều', block: 'school', at: [-13.6, -2.5], face: .5, areas: ['kh', 'tv'], face2: '🦒',
    hello: ['Chào bạn! Tớ là Cao Kều. Trên này mát lắm!', 'Mẹ đan khăn ba tháng mới quấn hết cổ tớ đấy!', 'Cầu của Thỏ mắc trên cây. Tớ thò cổ là lấy được!', 'Nhoàm! Lá này chỉ hươu mới ăn được thôi, bạn nhé!', 'Cô Gấu Mèo lau cả sừng tớ. Nhột ơi là nhột!'],
    helloEn: [C.EN('Hi! I am very tall!'), C.EN('My scarf is so long!'), C.EN('Yum, yum! Green leaves!'), C.EN('Look up! I am here!')],
    viec: [{ at: [-13.6, -2.5], face: .5, anim: doCao, s: 13, bong: '📏' }, { at: [-12.3, 7.1], face: -PI / 2, anim: soiHoa, s: 12, bong: '🔍' }, { at: [12.7, 2.3], face: PI / 2 - .1, anim: anLa, s: 15, bong: '🍃' }, { at: [-13.3, 9], face: PI / 2, anim: docSach, s: 18, bong: '📖' }],
    look: { kind: 'duck', color: VANG, top: '#fffaf0', bottom: '#3f6fc4', sleeve: '#fffaf0', shoes: '#ff6b5e', belly: null, tail: false, s: .86,
      extraHead(p) {
        p.ball(0, .4, .6, .3, '#ffe9bf', { seg: 8, sy: .85, sz: 1.15 }); for (const s of [-1, 1]) {
          p.cone(s * .52, .72, -.02, .15, .46, VANG, { seg: 6, rz: -s * 1.25 }); 
          dom(p, 0, .4, .6, .325, s * .33, .32, .045, '#6b4a35'); p.cyl(s * .2, 1.05, -.02, .07, .36, VANG, { seg: 5, open: 1, r2: .055, rz: -s * .12 }); p.ball(s * .245, 1.44, -.02, .115, NAU, { seg: 5 });   // sừng có nắm tròn
          dom(p, 0, .56, 0, .6, s * 1.15, .55, .14, NAU); dom(p, 0, .56, 0, .605, s * 2.1, .05, .16, NAU);
        }
        dom(p, 0, .56, 0, .585, 0, .95, .11, NAU); p.box(0, .27, .885, .18, .035, .04, '#a8434f', { rx: .3 });
      },
      extraBody(p) {
        p.cyl(0, .8, -.4, .04, .5, VANG, { seg: 4, rx: -2.3, open: 1 }); p.ball(0, .42, -.82, .1, NAU, { seg: 5, sy: 1.5 });                                                         // đuôi có túm lông
        for (const s of [-1, 1]) p.box(s * .27, .86, .33, .09, .62, .05, '#2f6fc4', { rx: -.13 });
      } } });

  // ================= Cô Lao Công Gấu Mèo
  const XAM = '#9ba2b2', DEN = '#373347', TIM = '#e65a9c', BM = 1.12;
  const cam = (v, s, o, L) => { const a = o.rotation.x, b = o.rotation.z; reach(v, s, o.position.x - sin(b) * L, o.position.y + cos(b) * cos(a) * L, o.position.z + cos(b) * sin(a) * L); };   // nắm cán chổi ở độ cao L
  KIT.nschool2 = {
    make(v, J, g) {
      prop(v, 'choi', g, 0, 0, 0, p => {
        p.cyl(0, .5, 0, .055, 1.2, '#d9a05b', { seg: 6, open: 1 }); p.cyl(0, 1.6, 0, .075, .14, '#ff6b5e', { seg: 6 }); p.cyl(0, 0, 0, .36, .55, '#ffcf4a', { r2: .11, seg: 9, top: '#e8a92e', open: 1 }); p.cyl(0, .36, 0, .215, .09, '#e8475b', { seg: 9, r2: .175, open: 1 });
      });
      v.do2.choi.scale.z = .62; v.do2.choi.scale.x = 1.1;
      for (const s of [-1, 1]) prop(v, 'gang' + s, s < 0 ? J.armR : J.armL, 0, 0, 0, p => { p.cyl(0, -.9, 0, .15, .17, '#ffd23f', { seg: 8, r2: .2 }); p.cyl(0, -.73, 0, .2, .35, '#ffd23f', { seg: 8, r2: .18, open: 1 }); });     // găng cao su vàng
      prop(v, 'khan', J.armR, 0, -.84, .08, p => { p.box(0, -.08, 0, .46, .16, .34, '#7fd8ff'); });
      prop(v, 'long', g, 0, 0, 0, p => { p.cyl(0, -.2, 0, .045, .55, '#d9a05b', { seg: 5, open: 1 }); for (let i = 0; i < 3; i++) p.cone(0, .28 + i * .2, 0, .25 - i * .03, .36, ['#ff7a4d', '#ffb02e', '#ff7a4d', '#a477e8'][i], { seg: 8, open: 1 }); });
      prop(v, 'xo', g, 0, 0, 0, p => { p.cyl(0, 0, 0, .27, .5, '#3fa9f5', { r2: .36, seg: 9, open: 1 }); p.cyl(0, .42, 0, .375, .08, '#d6f0ff', { seg: 9, open: 1 }); p.ball(0, .46, 0, .33, '#ffffff', { seg: 5, sy: .5 }); });
      prop(v, 'rac', g, 0, 0, 0, p => { for (const [x, z, c, r] of [[-.3, 0, '#ff9f43', .3], [0, .16, '#e8604c', 1.2], [.26, -.04, '#ffd23f', 2], [.1, -.2, '#b9783f', .8]]) p.cone(x, .02, z, .15, .07, c, { seg: 5, open: 1, ry: r }); });
    },
    carry(v, anim, t, D) {
      show(D.khan, 0); show(D.long, 0); show(D.xo, 0); show(D.rac, 0);
      put(D.choi, -.8, .16, .4, -.04, .2, .1); cam(v, -1, D.choi, .82);                                                       // cầm chổi đứng, chổi không chạm đất
    },
  };
  const quet = (v, t) => {
    const D = v.do2, J = v.J, u = sin(t * 3.4), x = u * .5; put(D.choi, x, .03, 1.02, -.3, 0, Math.asin((x + .06) / 1.5)); cam(v, -1, D.choi, 1.05); cam(v, 1, D.choi, 1.42);
    J.body.rotation.y = u * .1; J.head.rotation.set(.24, u * .14, 0); put(D.rac, x * .55, .02 + Math.max(0, cos(t * 3.4)) * .07, 1.5, 0, u * .35, 0);
  };
  const lauChi = (v, t, n) => {                                                                 // bước vào sát bút chì mà lau
    giu(v, n, .2, 0, -1.2); const D = v.do2, J = v.J, a = t * 5; v.g.position.z = .22; show(D.khan, 1); reach(v, -1, -.3 + cos(a) * .3, 1.45 + sin(a) * .26, .72); put(D.xo, -.98, 0, .1); put(D.choi, .8, .16, .4, -.04, -.2, -.1); cam(v, 1, D.choi, .82);      // lau bằng tay phải, phía bé nhìn thấy
    J.head.rotation.set(-.04, cos(a) * .06, -.12 + sin(t * 1.1) * .1); v.g.rotation.y = cos(a) * .03;
  };
  const phuiBui = (v, t, n) => {
    giu(v, n); const D = v.do2, J = v.J, u = sin(t * 7), k = sin(t * .7) * .3; put(D.xo, .98, 0, .1); put(D.choi, .98, .32, .1, 0, .3, -.1);
    put(D.long, -.35 + k, 1.85 + abs(u) * .1, .74, .04, 0, u * .4); reach(v, -1, -.35 + k, 1.75 + abs(u) * .1, .68); reach(v, 1, .62, .88, .12); J.head.rotation.set(-.14, k * .4, .06);
  };
  C.npc({ id: 'nschool2', name: 'Cô Lao Công Gấu Mèo', block: 'school', at: [-3.1, -3.5], face: .3, areas: ['kn'], face2: '🦝',
    hello: ['Chào con! Cô vừa quét xong, sạch bóng luôn!', 'Cái bút chì khổng lồ kia, sáng nào cô cũng lau.', 'Ơ, lại có cái lá rơi! Đợi cô tí, cô quét đã.', 'Khăn của Cao Kều dài quá, cô tưởng cái chổi mới!', 'Thỏ chạy qua là bụi bay. Cô lại quét, hì hì!'],
    helloEn: [C.EN('Hello! All clean now!'), C.EN('Sweep, sweep, sweep!'), C.EN('I love my big broom!'), C.EN('Oh no! One more leaf!')],
    viec: [{ at: [-3.1, -3.5], face: .3, anim: quet, s: 14, bong: '🧹' }, { at: [11.1, -5], face: 2.38, anim: lauChi, s: 14, bong: '✨' }, { at: [12.9, -1.05], face: PI, anim: phuiBui, s: 11, bong: '🧽' }, { at: [-12.5, 12.3], face: .5, anim: quet, s: 15, bong: '🍂' }],
    look: { kind: 'duck', color: XAM, top: '#22a39a', bottom: '#22a39a', sleeve: '#22a39a', shoes: '#ffb02e', s: 1.04,
      extraHead(p) {
        for (const s of [-1, 1]) {
          p.ball(s * .27, .59, .43, .2, DEN, { seg: 6, sz: .6, sy: .85, rz: -s * .5 }); p.ball(s * .22, .61, .5, .118, '#ffffff', { seg: 6 });                                     // mặt nạ đen, mắt to
          p.box(s * .27, .745, .5, .24, .07, .06, '#ffffff', { rz: -s * .28, ry: s * .5 }); p.cone(s * .5, .36, .16, .15, .3, '#ffffff', { seg: 5, rz: -s * 1.9, open: 1 });         // mày trắng, má xù
          p.cone(s * .4, 1.02, .02, .21, .42, DEN, { seg: 7, rz: -s * .4 }); p.cone(s * .04, 1.06, .5, .15, .32, '#ff9ccb', { seg: 5, rz: -s * 1.1, open: 1 });                                   // tai, nơ khăn trùm
        }
        p.ball(0, .4, .6, .28, '#ffffff', { seg: 8, sy: .85, sz: 1.1 }); p.ball(0, .54, .86, .09, DEN, { seg: 5, sy: .75 }); p.box(0, .28, .86, .16, .035, .04, '#a8434f', { rx: .3 });
        p.ball(0, .92, -.02, .56, TIM, { seg: 9, sy: .62 }); p.cyl(0, .84, -.01, .585, .14, '#ff9ccb', { seg: 13, r2: .56, open: 1 });                                      // khăn trùm đầu có viền
      },
      extraBody(p) {
        const Q = [[.6, -.42, .13], [.68, -.68, .21], [.86, -.88, .26], [1.09, -.98, .28], [1.33, -1, .26], [1.54, -.95, .19], [1.72, -.86, .02]];                                      // đuôi khoang
        for (let i = 0; i < 6; i++) { const [y, z, r] = Q[i], [y2, z2, r2] = Q[i + 1]; p.cyl(0, y, z, r, Math.hypot(y2 - y, z2 - z) + .01, i % 2 ? DEN : XAM, { r2, seg: 8, open: 1, rx: Math.atan2(z2 - z, y2 - y) }); }
        p.box(0, .48, .44, .62, .64, .12, '#fff3d6'); p.box(0, 1.08, .4, .5, .34, .1, '#fff3d6'); p.box(0, .56, .5, .44, .26, .06, '#ffd9a0');
      } } });

  // ================= Bạn Thỏ Đá Cầu
  KIT.nschool3 = {
    make(v, J, g) {
      prop(v, 'cau', g, 0, 0, 0, p => {
        p.cyl(0, 0, 0, .17, .06, '#ff5d6c', { seg: 10 }); p.cyl(0, .06, 0, .15, .05, '#ffd23f', { seg: 8 }); p.cyl(0, .11, 0, .1, .07, '#3c3560', { seg: 6 });
        for (let i = 0; i < 5; i++) { const a = i * PI / 2.5, c = ['#ff5d6c', '#ffd23f', '#3fa9f5', '#57c46a', '#ff8fd0', '#ffffff'][i]; p.ball(sin(a) * .17, .42, cos(a) * .17, .12, c, { seg: 5, sy: 2.5, sz: .35, ry: a, rx: 0 }); }
      });
    },
    carry(v, anim, t, D, J, g) {
      const w = anim === 'walk'; g.position.y += w ? abs(sin(t * 8)) * .1 : anim === 'cheer' ? 0 : abs(sin(t * 5)) * .09;                                                         // lúc nào cũng nhún
      put(D.cau, -.66, 1.12, .6, 0, t * 2, 0); reach(v, -1, -.66, 1.02, .6);
    },
  };
  const da = (v, t) => {                                                                        // tâng cầu bằng chân, cầu vòng ra bên cạnh nên không che mặt
    const D = v.do2, J = v.J, u = (t / 1.1) % 1, w = sin(u * PI), hit = Math.max(0, 1 - (u > .5 ? 1 - u : u) / .22);
    v.g.position.y = hit * .07; J.legR.rotation.x = -1.25 * hit; put(D.cau, -.26 - w * .62, .42 + 4 * u * (1 - u) * 2, .7 + w * .3, w * .3, t * 5, w * .2);
    reach(v, -1, -1.1, 1.05 + hit * .3, -.1); reach(v, 1, 1.05, 1.2 + hit * .25, .15); J.head.rotation.set(.16 - w * .3, -.35, hit * .1); J.body.rotation.x = -hit * .06;
  };
  const loCo = (v, t, n) => {                                                                   // nhảy lò cò giữa ô 1 và ô 2, cầu nằm yên trên đầu
    const D = v.do2, J = v.J, q = t / .7, i = Math.floor(q), u = q % 1, a = i % 2 ? 2 : .5, b = i % 2 ? .5 : 2, k = Math.max(0, Math.min(1, (u - .15) / .7)), h = sin(k * PI);      // chạm ô một nhịp rồi mới nhảy tiếp
    giu(v, n, 0, 0, -(a + (b - a) * k)); if (v.cho.k > .9) v.cho.z = v.cho.gz; v.g.position.y = h * .42; J.legL.rotation.x = 1.15; J.legR.rotation.x = 0; reach(v, -1, -1.1, 1.3 + h * .3, .1); reach(v, 1, 1.1, 1.3 + h * .3, .1); J.head.rotation.set(0, 0, 0);
    put(D.cau, 0, 2.62 + h * .05, .16, 0, 0, sin(t * 5) * .08);
  };
  const xoay = (v, t) => {                                                                      // đá thật cao rồi xoay một vòng đợi cầu
    const D = v.do2, J = v.J, u = (t / 1.9) % 1, u2 = u > .5 ? 1 - u : u, hit = Math.max(0, 1 - u2 / .12), k = Math.max(0, Math.min(1, (u - .15) / .55)), e = k * k * (3 - 2 * k);
    v.g.rotation.y = e * 2 * PI; const y = .45 + 4 * u * (1 - u) * 2.55, z = .72 + sin(u * PI) * .35, c = cos(v.g.rotation.y), s = sin(v.g.rotation.y), x = -.3 - sin(u * PI) * .35; put(D.cau, c * x - s * z, y, s * x + c * z, 0, t * 6, 0);
    J.legR.rotation.x = -1.35 * hit; v.g.position.y = sin(k * PI) * .3; reach(v, -1, -.95, 1.5 + sin(k * PI) * .5, .2); reach(v, 1, .95, 1.5 + sin(k * PI) * .5, .2); J.head.rotation.set(-sin(u * PI) * .3, 0, 0);
  };
  const tangDau = (v, t) => {                                                                    // tâng bằng đầu, chân chạy tại chỗ
    const D = v.do2, J = v.J, u = (t / .8) % 1, h = 4 * u * (1 - u), r = sin(t * 11); v.g.position.y = abs(sin(t / .8 * PI + PI / 2)) * .14; J.legL.rotation.x = r * .5; J.legR.rotation.x = -r * .5;
    put(D.cau, 0, 2.66 + h * .75, .14, 0, t * 6, 0); J.head.rotation.set(-.08 - h * .1, 0, 0); reach(v, -1, -.95, .95 + r * .15, .3); reach(v, 1, .95, .95 - r * .15, .3);
  };
  C.npc({ id: 'nschool3', name: 'Bạn Thỏ Đá Cầu', block: 'school', at: [-12.9, .9], face: .5, areas: ['so', 'toan'], face2: '🐇',
    hello: ['Một, hai, ba, hấp! Ơ, cầu đâu rồi?', 'Tớ là Thỏ. Tớ vừa nhảy vừa nói nhé!', 'Thầy Voi bảo ngồi yên. Tớ ngồi được đúng ba giây!', 'Cầu lại mắc lên cây rồi! Cao Kều ơi, cứu tớ!', 'Cô Gấu Mèo quét luôn cả cầu của tớ. Ối giời ơi!'],
    helloEn: [C.EN('Hop, hop, hop!'), C.EN('I kick it up high!'), C.EN('Look! It can fly!'), C.EN("I can't stop jumping!")],
    viec: [{ at: [-12.9, .9], face: 1, anim: da, s: 14, bong: '🦶' }, { at: [13.8, 14.9], face: PI, anim: loCo, s: 12, bong: '🎈' }, { at: [7.4, -.95], face: -.1, anim: xoay, s: 13, bong: '🌀' }, { at: [-6.6, -.95], face: .1, anim: tangDau, s: 11, bong: '⭐' }],
    look: { kind: 'rabbit', color: '#c08d62', top: '#ffd23f', bottom: '#e8475b', sleeve: '#ffd23f', shoes: '#ffffff', s: .84,
      extraHead(p) {
        for (const s of [-1, 1]) { p.ball(s * .2, 1.5, .1, .1, '#ffc2cf', { seg: 6, sy: 3, sz: .7, rz: -s * .15 }); p.box(s * .05, .33, .66, .085, .13, .04, '#ffffff'); }                    // lòng tai, răng cửa
        p.cyl(0, .8, 0, .575, .15, '#3fa9f5', { seg: 14, r2: .52, open: 1 }); p.cyl(0, .85, 0, .567, .045, '#ffffff', { seg: 14, r2: .55, open: 1 }); p.ball(0, 1.12, .2, .15, '#c08d62', { seg: 7, sy: .7 });        // băng đô thể thao
      },
      extraBody(p) {
        p.box(-.02, 1.2, .41, .26, .07, .04, '#e8475b', { rx: -.13 }); p.box(.05, .88, .45, .08, .34, .04, '#e8475b', { rx: -.13, rz: -.2 });                                                  // số 7
        for (const s of [-1, 1]) p.box(s * .5, .5, 0, .05, .3, .2, '#ffffff'); p.cyl(0, 1.47, 0, .41, .12, '#e8475b', { seg: 14, r2: .38, open: 1 });
      } } });
})();


// Chủ khu Trạm Vũ Trụ: chuột phi hành gia, mũ kính có hai chụp tai
(function () {
  const PI = Math.PI, W = '#ffffff', O = '#ff8a3d', SKY = '#7fd4ff';
  G.CITY.npc({ id: 'nspace', name: 'Phi Hành Gia Tí Sao', block: 'space', at: [-13.4, 3], face: .5, areas: ['kh', 'so'], face2: '🐭',
    look: { kind: 'mouse', color: '#c3bdd0', top: '#fbfaff', bottom: O, sleeve: '#fbfaff', shoes: O,
      extraHead(p) {
        const T = p.T, y = .56, R = .88, a = 1.04, ball = (r, ...k) => new T.SphereGeometry(r, ...k);
        p.raw(ball(R, 24, 12, 0, 2 * PI, a, PI - a).rotateX(PI / 2), 0, y, 0, 1, 1, 1, W); p.raw(ball(R - .02, 24, 12, 0, 2 * PI, a, PI - a).rotateX(PI / 2), 0, y, 0, -1, 1, 1, '#4a5fae', { flat: 1 });   // lòng mũ: lật gương để thấy từ bên trong
        for (const [t, l] of [[2.2, .55], [1.95, .12]]) p.raw(new T.TorusGeometry(.66, .032, 5, 8, l), 0, y, .52, 1, 1, 1, W, { rz: t, flat: 1 });   // vệt sáng trên kính
        p.ring(0, y, R * Math.cos(a), R * Math.sin(a), .075, O, { seg: 28 });
        p.raw(ball(R + .05, 16, 5, PI / 2 - .85, 1.7, .22, .5), 0, y, 0, 1, 1, 1, SKY, { top: '#d8f4ff', flat: 1 });   // kính lật lên trán
        for (const s of [-1, 1]) { p.ball(s * .72, y + .66, -.08, .4, W, { seg: 14, sz: .62 }); p.ball(s * .73, y + .66, .13, .25, '#ffb3c4', { seg: 10, sz: .4 }); p.cyl(s * .84, y - .08, 0, .22, .14, O, { rz: -s * PI / 2, seg: 12 }); }
        p.cyl(0, y + .84, -.12, .035, .42, '#8d9bb8', { seg: 5 }); p.ball(0, y + 1.32, -.12, .12, '#ffd23f', { seg: 8 });
      },
      extraBody(p) {
        p.ring(0, 1.46, 0, .36, .09, '#3b4c92', { rx: PI / 2, seg: 16 }); p.soft(0, .92, .4, .56, .38, .16, '#e3e8f6', { b: .06 });
        for (const [i, c] of [[-1, '#ff5d5d'], [0, '#ffd23f'], [1, '#6ed36a']]) p.ball(i * .16, 1.17, .56, .055, c, { seg: 7 }); p.box(0, .98, .55, .4, .1, .03, '#3b4c92');
        p.soft(0, .72, -.56, .8, .85, .36, '#dfe4f3', { b: .12 }); for (const s of [-1, 1]) { p.cyl(s * .2, .78, -.78, .16, .66, s < 0 ? O : SKY, { seg: 9 }); p.ball(s * .2, 1.44, -.78, .16, s < 0 ? O : SKY, { seg: 9 }); }
        p.cyl(0, .8, 0, .5, .09, '#3b4c92', { seg: 14, r2: .49 }); p.at(.4, .6, .3, .7, q => { q.roof(0, 0, 0, .3, .24, .14, '#ffd23f'); q.ball(.02, .09, .07, .035, '#eda52a', { seg: 5 }); });
      } },
    hello: ['Chào con! Chú là Tí Sao, chuột phi hành gia.', 'Tên lửa sẵn sàng rồi. Con thích bay tới đâu nào?', 'Trong túi chú có phô mai, để dành ăn trên mặt trăng đó.'] });
})();


// Người dân Trạm Vũ Trụ: Bạn Người Ngoài Hành Tinh Xanh (ba mắt, bảng XIN CHÀO, loa), Cô Cú Ngắm Sao (kính thiên văn, bản đồ sao), Chú Khỉ Tập Bay (ba lô phản lực bìa)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;

  // ---------- đồ nghề: look.vatSp(them) vẽ từng món them(tên, chỗ gắn, hàm vẽ); look.mangSp(v, anim, t) đặt dáng nghỉ và dáng đi mỗi hình, rồi `anim` của việc chỉnh lại
  const goc = C.villager, themNpc = C.addNpc; let q, e, a, b;
  C.villager = look => {
    const v = goc(look); if (!look.vatSp) return v; const T = window.THREE, J = v.J, M = (v.M = {});
    if (!q) { q = new T.Quaternion(); e = new T.Euler(0, 0, 0, 'YXZ'); a = new T.Vector3(); b = new T.Vector3(); }
    look.vatSp((ten, cha, ve) => { const p = new C.Paint(); ve(p); M[ten] = p.mesh(); (cha === 'g' ? v.g : J[cha] || M[cha]).add(M[ten]); });
    v.tro = (tay, x, y, z) => { J[tay].quaternion.setFromUnitVectors(b.set(0, -1, 0), a.set(x, y, z).normalize()); };                 // cánh tay chỉ về một hướng
    v.dat = (ten, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = M[ten]; o.visible = true; o.position.set(x, y, z); o.quaternion.setFromEuler(e.set(rx, ry, rz)); return o; };
    v.cam = (ten, tay, rx, ry, rz) => { a.set(0, -.7, 0).applyQuaternion(J[tay].quaternion).add(J[tay].position); return v.dat(ten, a.x, a.y, a.z, rx, ry, rz); };   // món đồ nằm đúng bàn tay, hướng theo thân người
    v.an = (...k) => { for (const n of k) M[n].visible = false; };
    look.mangSp(v, 'idle', 0); return v;
  };
  C.addNpc = def => {
    const n = themNpc(def), v = n.v; if (!def.look.mangSp) return n; const pose = v.pose, J = v.J;
    v.pose = (anim, t) => { J.armL.rotation.y = J.armR.rotation.y = v.g.rotation.x = v.g.rotation.y = J.body.rotation.x = J.body.position.y = 0; pose(anim, t); def.look.mangSp(v, anim, t); }; return n;
  };
  const muot = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); }, trong = (t, T, x, y, m = .35) => { const u = t % T; return muot((u - x) / m) * muot((y - u) / m); };   // 1 trong khoảng x..y của mỗi T giây
  const nham = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                    // nhắm mắt
  // hình ít mặt
  const kho = {}, lo = (p, x, y, z, r, col, o = {}) => { const n = o.seg || 6, h = o.rows || 4, k = n + '_' + h; return p.raw(kho[k] || (kho[k] = new window.THREE.SphereGeometry(1, n, h)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), col, o); };
  const cung = (p, x, y, z, R, k, goc1, n, col, o = {}) => p.raw(new p.T.TorusGeometry(R, k, o.day || 4, n, goc1), x, y, z, 1, 1, 1, col, o);
  const saoGeo = p => kho.sao || (kho.sao = new p.T.ShapeGeometry(new p.T.Shape(Array.from({ length: 10 }, (_, i) => { const f = PI / 2 + i * PI / 5, r = i % 2 ? .45 : 1; return new p.T.Vector2(cos(f) * r, sin(f) * r); }))));
  const sao = (p, x, y, z, r, col, o = {}) => p.raw(saoGeo(p), x, y, z, r, r, 1, col, { flat: 1, ...o });
  // vẽ đầu mới hẳn: bỏ mặt tam giác của cái đầu có sẵn
  const dauMoi = p => { p.I.length = 0; }, thanMoi = dauMoi;
  const tam = (p, x, y, z, r, col, o = {}) => p.raw(kho.tam || (kho.tam = new p.T.CircleGeometry(1, 10)), x, y, z, r, r, 1, col, { flat: 1, ...o });

  // ================= Bạn Người Ngoài Hành Tinh Xanh =================
  const GR = '#7fdc4f', GD = '#4fb53a', TIM = '#8a5cf0';
  C.npc({
    id: 'nspace1', name: 'Bạn Người Ngoài Hành Tinh Xanh', block: 'space', at: [-11.35, 12.7], face: -.45, areas: ['tv', 'en'], face2: '👽',
    hello: ['Xin chào! Tớ đang học nói, cậu nghe có rõ không?', 'Hôm qua tớ chào cái ghế. Nó chẳng thèm chào lại!', 'Tớ có ba mắt mà vẫn vấp cục phô mai hoài!', 'Cô Cú dạy tớ nói ngủ ngon. Tớ nói suốt buổi sáng!', 'Chú Khỉ gọi chuối là xăng. Tớ nói theo, ai cũng cười!'],
    helloEn: [C.EN('Hello! I am green!'), C.EN('I have three eyes!'), C.EN('I can say hello!'), C.EN('Owl is my teacher!')],
    viec: [
      { at: [-11.35, 12.7], face: -.45, s: 13, bong: '🧀', anim(v, t) {                          // chỉ cục phô mai, tập gọi tên, gọi đúng thì nhảy lên
        const u = trong(t, 5, 3.4, 4.8), h = abs(sin(t * 7)) * u; v.tro('armL', .95, -.25 + u * .45, .15); v.cam('bang', 'armL', 0, 0, -.16 - u * .1); v.tro('armR', -.85, .02 + sin(t * 5) * .08 + u * .7, .5); v.J.head.rotation.y = -.5 * (1 - u); v.J.head.rotation.x = .1 * (1 - u) + sin(t * 9) * .05; v.J.head.rotation.z = 0; v.g.position.y = h * .28; } },
      { at: [12.2, 11.2], face: .8, s: 14, bong: '👋', anim(v, t) {                         // tưởng xe thám hiểm là người, cúi chào rồi vẫy
        const k = trong(t, 6, .3, 2.2, .5); v.g.rotation.y = .55; v.J.head.rotation.x = k * .5; v.J.head.rotation.y = .4; v.J.head.rotation.z = (1 - k) * sin(t * 3) * .12; v.g.rotation.x = k * .22; v.tro('armL', .6 + (1 - k) * sin(t * 8) * .28, k ? -.8 * k + .75 * (1 - k) : .75, .5); } },
      { at: [-12.8, -5.4], face: .3, s: 13, bong: '📡', anim(v, t) {                          // cầm loa gọi về hành tinh nhà, xong ghé tai nghe
        const k = 1 - trong(t, 7, 4.6, 6.7, .4), n = sin(t * 9) * k; v.g.rotation.y = 0; v.J.head.rotation.x = -.2 * k; v.J.head.rotation.y = .8 * k - .3 * (1 - k); v.J.head.rotation.z = -.22 * (1 - k);
        if (k > .5) { v.tro('armL', .32, .3, .6); v.dat('loa', .76, 1.88, .66 + n * .02, -.3, .95, 0).scale.setScalar(1 + n * .05); } else { v.tro('armL', .5, .75, .2); v.an('loa'); } } },
      { at: [5.6, -1.4], face: -.35, s: 13, bong: '🔤', anim(v, t) {                           // so chữ trên biển lớn với chữ trên bảng của mình
        const u = trong(t, 6, .3, 2.8, .5), n = abs(sin(t * 4)) * (1 - u); v.J.head.rotation.y = -.75 * u; v.J.head.rotation.x = -.08; v.J.head.rotation.z = u * .12; v.tro('armR', -.75, -.1 + n * .25, .4); v.cam('bang', 'armR', 0, .1, .1); v.tro('armL', .35 - u * .2, .35 - n * .5 + u * .3, .8); v.g.position.y = n * .1; } }
    ],
    look: {
      kind: 'duck', s: .92, color: GR, top: TIM, bottom: '#6a41cf', sleeve: TIM, shoes: '#ffc93d', belly: TIM,
      mangSp(v, anim, t) {
        v.an('loa'); v.M.loa.scale.setScalar(1); v.tro('armR', -.84, -.42 + (anim === 'walk' ? sin(t * 8) * .05 : 0), .3); v.cam('bang', 'armR', 0, .1, .1);
        v.dat('mat', 0, 1.02, .5, -.35); v.dat('rau1', -.32, 1.15, -.05); v.dat('rau2', .32, 1.15, -.05); const Y = v.nv && v.nv.eyes, m = Y ? Y.mode : 0; v.M.mat.scale.y = m > 1 ? .12 : m ? .55 : 1;                                 // mắt giữa chớp cùng hai mắt kia
        const w = sin(t * 3.2) * .12; v.M.rau1.rotation.z = .35 + w; v.M.rau2.rotation.z = -.35 + w;
      },
      vatSp(them) {
        them('bang', 'g', p => {
          p.cyl(0, -.35, 0, .055, 1.05, '#c98a4b', { seg: 6 }); p.soft(-.12, .55, 0, .94, .98, .1, '#ffc93d', { b: .04 });
          p.sign(-.12, 1.06, .065, 'XIN', { w: .82, h: .4, bg: '#fffaf0', fg: '#6a41cf', board: false }); p.sign(-.12, .63, .065, 'CHÀO', { w: .82, h: .4, bg: '#fffaf0', fg: '#e0457b', board: false }); p.sign(-.12, .68, -.065, '👋', { w: .7, h: .7, bg: 'none', board: false, ry: PI });
        });
        them('loa', 'g', p => { p.cyl(0, 0, -.2, .1, .3, '#ffffff', { rx: PI / 2, seg: 7 }); p.cyl(0, 0, .08, .11, .62, '#ff8a3d', { rx: PI / 2, r2: .36, seg: 10, open: 1 }); p.cyl(0, 0, .09, .1, .6, '#c9502f', { rx: PI / 2, r2: .34, seg: 10 }); p.cyl(0, 0, .66, .37, .09, '#ffffff', { rx: PI / 2, seg: 10, open: 1 }); p.box(0, -.36, .02, .09, .32, .12, '#5b6478'); });
        them('mat', 'head', p => { lo(p, 0, 0, 0, .25, '#ffffff', { seg: 9, rows: 6 }); lo(p, 0, 0, .15, .14, INK, { seg: 8, rows: 5 }); lo(p, .05, .06, .275, .045, '#ffffff', { rows: 3, seg: 5 }); });
        for (const s of [-1, 1]) them(s < 0 ? 'rau2' : 'rau1', 'head', p => { p.cyl(0, 0, 0, .05, .5, GD, { seg: 6, r2: .035 }); lo(p, 0, .58, 0, .15, '#ff6fb0', { seg: 7, rows: 5, top: '#ffc2dd' }); });
      },
      extraBody(p) {
        // bụng tròn, thắt lưng sao, máy tập nói đeo trước ngực
        thanMoi(p); lo(p, 0, .88, .03, .6, TIM, { seg: 12, rows: 7, sy: .85 }); p.cyl(0, .62, .03, .58, .13, '#ffc93d', { seg: 14, r2: .6, open: 1 }); lo(p, 0, 1.33, 0, .4, GR, { seg: 10, rows: 4, sy: .35 });
        p.cyl(0, 1.24, .02, .48, .12, '#ffc93d', { seg: 12, r2: .4, open: 1 }); p.soft(0, .78, .56, .56, .42, .16, '#eef1fa', { b: .05 }); p.box(0, .98, .64, .42, .16, .02, '#2b3a78');
        for (let i = 0; i < 5; i++) p.box(-.15 + i * .075, 1.02 - (i % 2 ? .02 : 0), .65, .035, i % 2 ? .1 : .06, .02, '#7ff0c8', { flat: 1 }); for (const [x, c] of [[-.13, '#ff5d5d'], [0, '#ffd23f'], [.13, '#5fc9f3']]) lo(p, x, .87, .65, .045, c);
        // áo choàng nhỏ sau lưng có ngôi sao
        p.box(0, .45, -.7, .85, .85, .06, '#ff6fb0', { rx: .18 }); sao(p, 0, .86, -.675, .24, '#ffe45c', { ry: PI, rx: .18 }); for (const s of [-1, 1]) lo(p, s * .3, 1.28, -.3, .1, '#ffc93d');
      },
      extraHead(p) {
        dauMoi(p);
        lo(p, 0, .62, 0, .84, GR, { seg: 15, rows: 9, sy: .8, sz: .9, top: '#b4f27c' });
        for (const s of [-1, 1]) {
          lo(p, s * .27, .6, .66, .163, '#ffffff', { seg: 9, rows: 5 }); lo(p, s * .265, .6, .765, .1, INK, { seg: 7, rows: 5 }); lo(p, s * .265 + .035, .645, .845, .03, '#ffffff', { rows: 3, seg: 5 });
          lo(p, s * .55, .42, .5, .13, '#ff9fb2', { sz: .5, sy: .7, ry: s * .8 }); p.cone(s * .8, .6, 0, .16, .34, GR, { seg: 6, rz: -s * 1.3 }); for (const [x, y, r] of [[.52, .95, .07], [.64, .8, .05]]) lo(p, s * x, y, .36, r, GD, { rows: 3, seg: 5 });
        }
        // miệng há tập nói, một cái răng
        lo(p, 0, .3, .66, .17, '#8c2f4d', { seg: 8, rows: 5, sy: .75, sz: .5 }); lo(p, 0, .24, .715, .1, '#ff7f9f', { sy: .5, sz: .4 }); p.box(.05, .355, .71, .08, .075, .05, '#ffffff');
      }
    }
  });

  // ================= Cô Cú Ngắm Sao =================
  const NAVY = '#4b4a9e', ND = '#35357c', KEM = '#ffe9cf', HONG = '#ff7fa8', VANG = '#ffcf45';
  const giaBa = (v, x, z) => v.dat('chan', x, 0, z);
  C.npc({
    id: 'nspace2', name: 'Cô Cú Ngắm Sao', block: 'space', at: [12.7, .9], face: -.2, areas: ['kh', 'toan'], face2: '🦉',
    hello: ['Chào con. Suỵt, ngôi sao bé nhất vừa ngáp đấy!', 'Cô thức cả đêm ngắm sao, giờ mắt cứ díp lại.', 'Có hôm cô ngắm mãi, hoá ra là cái đèn đường!', 'Bạn Xanh có ba mắt, ngắm sao chắc sướng lắm!', 'Cô soi kính thấy Chú Khỉ đang bay. Bay được một gang!'],
    helloEn: [C.EN('Hello, little star!'), C.EN('I look at the stars.'), C.EN('I sleep in the day.'), C.EN('Monkey wants to fly!')],
    viec: [
      { at: [12.7, .9], face: -.2, s: 16, bong: '🔭', anim(v, t) {                            // kê kính lên giá, ghé mắt ngắm trời
        const u = trong(t, 8, 5.6, 7.7, .4), w = sin(t * .6) * .1; v.g.rotation.y = 1.65 + w; giaBa(v, -.2, 1.5); v.dat('kinh', -.2, 2.34, 1.5, -.42 + PI / 2, 0, 0); v.J.head.rotation.x = .06 - u * .1; v.J.head.rotation.y = -u * .7; v.J.head.rotation.z = -.05; v.tro('armR', .05, .45, .9); v.tro('armL', .1 + u * .45, .3 + u * (.3 + sin(t * 8) * .12), .9 - u * .4); } },
      { at: [9.4, -5.9], face: .8, s: 14, bong: '🗺️', anim(v, t) {                             // chỉ từng ngôi sao trên bản đồ sao
        const c = t / 1.4, i = Math.floor(c), f = muot((c - i) * 3), g = k => (k + 3) % 3, x = g(i - 1) + (g(i) - g(i - 1)) * f, y = 1 - abs(x - 1), n = abs(sin(c * PI)); v.g.rotation.y = -.15;
        giaBa(v, -1.15, .9); v.dat('kinh', -1.15, 1.72, .9, .75, -.5, 0); v.dat('ban', .68, .74, .72, -.06, 0, 0); v.tro('armL', .62, -.35, .6);
        v.tro('armR', -.05 + x * .22, -.2, .9); v.cam('but', 'armR', 0, -.42, -1.55 + y * .17 + n * .05).scale.setScalar(1.5); v.J.head.rotation.x = .16 - n * .05; v.J.head.rotation.y = .3; v.J.head.rotation.z = sin(t * 1.4) * .06; } },
      { at: [-12.7, -2.6], face: .5, s: 15, bong: '😴', anim(v, t) {                            // ôm kính ngủ gật, giật mình tỉnh rồi lại ngủ
        const u = trong(t, 9, 7, 8.6, .2), k = (1 - u) * muot((t % 9) / 4); v.tro('armR', -.05, -.5, .8); v.tro('armL', -.6, -.3, .75); v.dat('kinh', -.5, .95, .74, .02, 0, .2 - k * .06); v.J.head.rotation.x = .3 * k + abs(sin(t * 1.5)) * .08 * k - .1 * u; v.J.head.rotation.z = .14 * k; v.J.head.rotation.y = u * sin(t * 6) * .45; v.J.body.scale.y = 1 + sin(t * 1.6) * .03; v.g.position.y = u * abs(sin(t * 8)) * .06; if (u < .05) nham(v, t); } },
      { at: [13.6, 14], face: .15, s: 13, bong: '✨', anim(v, t) {                              // đếm sao, chỉ lên từng ngôi
        const i = Math.floor(t / .9), f = muot((t / .9 - i) * 3), g = k => sin(k * 2.4) * .4, x = g(i - 1) + (g(i) - g(i - 1)) * f; v.tro('armL', .72 + x * .6, .8 + (i % 2) * .15, .35); v.J.head.rotation.x = -.26; v.J.head.rotation.y = x * .7; v.J.head.rotation.z = -x * .2; v.g.position.y = abs(sin(t / .9 * PI)) * .05; } }
    ],
    look: {
      kind: 'duck', s: 1.02, color: NAVY, top: NAVY, bottom: ND, sleeve: ND, shoes: '#ff9f43', belly: KEM,
      mangSp(v, anim, t) { v.an('chan', 'ban', 'but'); v.tro('armR', -.8, -.42 + (anim === 'walk' ? sin(t * 8) * .04 : 0), .32); v.cam('kinh', 'armR', .06, 0, .1); },
      vatSp(them) {
        // kính thiên văn: ống dài 1.7, đầu vật kính ở phía +y, gốc ở chỗ tay cầm
        them('kinh', 'g', p => {
          p.cyl(0, -.78, 0, .1, .16, INK, { seg: 7 }); p.cyl(0, -.64, 0, .12, .5, '#ff9f43', { seg: 8, open: 1 }); p.cyl(0, -.18, 0, .175, .62, VANG, { seg: 10, open: 1 }); p.cyl(0, .42, 0, .23, .56, HONG, { seg: 10 });
          for (const [y, r] of [[-.2, .195], [.38, .25], [.92, .27]]) p.cyl(0, y, 0, r, .09, '#fffaf0', { seg: 10, open: y > 0 }); tam(p, 0, 1, 0, .25, '#8fe0ff', { rx: -PI / 2 }); sao(p, 0, .68, .232, .13, '#ffe45c'); sao(p, 0, .68, -.232, .13, '#ffe45c', { ry: PI });
        });
        them('chan', 'g', p => { for (let i = 0; i < 3; i++) { const f = i * 2.094 + .5, L = 1.68; p.cyl(sin(f) * .52, 0, cos(f) * .52, .06, L, '#a5673a', { seg: 5, open: 1, rx: -cos(f) * .3, rz: sin(f) * .3 }); } p.cyl(0, 1.52, 0, .12, .62, '#5b6478', { seg: 8 }); });
        them('ban', 'g', p => {
          p.box(0, 0, 0, 1.15, .86, .05, '#27327a'); for (const y of [-.05, .83]) p.cyl(-.65, y + .04, 0, .07, 1.3, '#c98a4b', { seg: 5, open: 1, rz: -PI / 2 });
          const S = [[-.4, .55], [-.18, .68], [.05, .5], [.3, .62], [.42, .34], [.12, .2]]; for (let i = 0; i < 5; i++) { const [x, y] = S[i], [u, w] = S[i + 1]; p.box((x + u) / 2, (y + w) / 2 - .012, .03, Math.hypot(u - x, w - y), .024, .012, '#a9c4ff', { rz: Math.atan2(w - y, u - x), flat: 1 }); } S.forEach(([x, y], i) => sao(p, x, y, .05, i % 2 ? .085 : .11, '#ffe45c')); tam(p, -.34, .2, .05, .12, '#ffb48f');
        });
        them('but', 'g', p => { p.cyl(0, -.12, 0, .04, .6, '#fffaf0', { seg: 6 }); sao(p, 0, .58, 0, .15, VANG); sao(p, 0, .58, -.01, .15, VANG, { ry: PI }); });
        for (const s of [-1, 1]) them(s < 0 ? 'canh1' : 'canh2', s < 0 ? 'armR' : 'armL', p => { lo(p, s * .05, -.36, -.03, .22, NAVY, { seg: 6, rows: 4, sy: 2, sz: .95 }); for (let i = 0; i < 2; i++) lo(p, s * .08, -.62 - i * .06, -.13 + i * .16, .12, i % 2 ? '#7c7bd0' : ND, { sy: 1.8, rows: 3, seg: 5 }); });
      },
      extraBody(p) {
        thanMoi(p); lo(p, 0, .88, 0, .62, NAVY, { seg: 11, rows: 6, sy: .92 }); lo(p, 0, .84, .22, .48, KEM, { seg: 9, rows: 5, sy: 1.02 });
        for (const [y, n] of [[.98, 3], [.8, 4], [.62, 3]]) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .2; p.cone(x, y, .695 - x * x * .7 - abs(y - .84) * .16, .07, .12, '#e0a878', { rx: PI, seg: 4, open: 1 }); }
        // khăn choàng cài sao, đuôi
        p.cyl(0, 1.12, 0, .62, .3, HONG, { seg: 14, r2: .42, open: 1 }); for (let i = 0; i < 7; i++) { const f = (i + .5) * 2 * PI / 7; lo(p, sin(f) * .6, 1.12, cos(f) * .6, .085, '#ffd0de', { rows: 3, seg: 4 }); } sao(p, 0, 1.24, .6, .15, VANG, { rx: -.3 });
        for (const x of [-.18, 0, .18]) lo(p, x, .42, -.72, .13, x ? ND : '#7c7bd0', { sy: .4, sz: 2.6, rx: -.5, rows: 3 });
      },
      extraHead(p) {
        dauMoi(p);
        lo(p, 0, .6, 0, .78, NAVY, { seg: 14, rows: 8, sy: .86, sz: .9, top: '#6a69c4' });
        for (const s of [-1, 1]) {
          lo(p, s * .27, .6, .52, .35, KEM, { seg: 10, rows: 5, sz: .55 }); lo(p, s * .24, .61, .64, .166, '#ffb52e', { seg: 9, rows: 5 }); lo(p, s * .235, .61, .745, .105, INK, { seg: 7, rows: 5 }); lo(p, s * .235 + .04, .66, .83, .035, '#ffffff', { rows: 3, seg: 4 });
          p.box(s * .3, .84, .68, .26, .05, .05, ND, { rz: -s * .3, ry: s * .35 }); p.cone(s * .56, .98, .05, .17, .5, ND, { seg: 6, rz: -s * .45 }); lo(p, s * .47, .36, .54, .1, '#ff9fb2', { sz: .5, sy: .7, ry: s * .6 });
        }
        p.cone(0, .5, .74, .12, .3, '#ff9f43', { seg: 6, rx: 2.75 });
        // mũ ngủ dài rủ sang bên, chấm sao, ngù bông
        p.cyl(0, 1.08, -.06, .5, .16, '#fffaf0', { seg: 12, r2: .47, open: 1 }); p.cyl(0, 1.2, -.06, .46, .36, '#8ad6f5', { seg: 12, r2: .3, open: 1 }); p.cyl(.02, 1.5, -.07, .32, .4, '#8ad6f5', { seg: 9, r2: .17, rz: -.75, open: 1 }); p.cyl(.28, 1.76, -.08, .18, .44, '#8ad6f5', { seg: 7, r2: .08, rz: -1.9 }); lo(p, .72, 1.58, -.08, .16, '#ffe45c', { seg: 6, rows: 4 });
        sao(p, 0, 1.36, .36, .1, '#fffaf0', { rx: -.35 }); sao(p, -.27, 1.36, .22, .08, '#fffaf0', { ry: -.9, rx: -.3 }); sao(p, 0, 1.36, -.48, .11, '#fffaf0', { ry: PI, rx: .35 });
      }
    }
  });

  // ================= Chú Khỉ Tập Bay =================
  const NAU = '#a5673a', BIA = '#d9a566', BIA2 = '#c08a4c', DO = '#f0503f';
  const deo = (v, y = 0) => v.dat('balo', 0, .95 + y, -.64);
  const lua = (v, k, t) => { v.M.lua.visible = k > .1; v.M.lua.position.y = -.5; v.M.lua.scale.set(1, k * (1 + sin(t * 31) * .12), 1); };
  C.npc({
    id: 'nspace3', name: 'Chú Khỉ Tập Bay', block: 'space', at: [-12.6, 6.4], face: .3, areas: ['kh', 'so'], face2: '🐵',
    hello: ['Xem này, chú cất cánh đây! Ơ, mới được một gang.', 'Ba lô này chú dán bằng bìa, tốn hết ba cuộn băng dính!', 'Ba lô của chú chạy bằng chuối. Chú cũng chạy bằng chuối!', 'Cô Cú soi kính bảo chú bay cao lắm. Cao bằng cái ghế!', 'Bạn Xanh hô bay thành bánh. Thế là chú đi ăn luôn!'],
    helloEn: [C.EN('Hi! I want to fly!'), C.EN('Up, up, up! Oops!'), C.EN('Bananas help me fly!'), C.EN('My backpack is a rocket!')],
    viec: [
      { at: [-12.6, 6.4], face: .3, s: 16, bong: '🚀', anim(v, t) {                            // lấy đà, phụt lên, lơ lửng quẫy chân rồi rơi cái bịch
        const u = t % 5, day = muot(u / 1.2) * (1 - muot((u - 1.2) / .15)), bay = muot((u - 1.25) / .5) * (1 - muot((u - 3.4) / .35)), bip = trong(u, 5, 3.75, 4.6, .15), J = v.J;
        v.g.rotation.y = 1; v.g.position.y = bay * (1.05 + sin(t * 9) * .08) - day * .12; J.body.scale.y = 1 - day * .1; J.head.position.y = 1.5 - day * .08; J.legL.rotation.x = -day * .35 + bay * sin(t * 16) * .7; J.legR.rotation.x = -day * .35 - bay * sin(t * 16) * .7; J.head.rotation.x = day * .15 - bay * .25; J.head.rotation.z = bip * sin(t * 18) * .16;
        v.tro('armL', .5 + bay * .3, -.6 - day * .2 + bay * 1.35, .3 - day * .7); v.tro('armR', -.5 - bay * .3, -.6 - day * .2 + bay * 1.35, .3 - day * .7); lua(v, bay * 1.5 + day * .5, t);
        const k = max(day * .7, bay * .8, bip); if (k > .05) { const o = v.dat('khoi', 0, .1, -.3); o.position.y = .1 - v.g.position.y; o.scale.set(.6 + k * .7, .3 + k * .7, .6 + k * .7); } } },
      { at: [-6.6, -3], face: .3, s: 14, bong: '🛠️', anim(v, t) {                             // cởi ba lô ra, quấn thêm băng dính
        const w = t * 3.2; v.g.rotation.y = -.55; v.dat('balo', .05, .57, 1.12, 0, PI + .35 + sin(t * 1.1) * .12, sin(w) * .03); lua(v, 0, 0); v.tro('armL', .32, -.45, .75); v.tro('armR', -.15 + cos(w) * .3, -.22 + sin(w) * .25, .85); v.cam('bangdinh', 'armR', 0, PI / 2 - .4, 0); v.J.head.rotation.x = .3; v.J.head.rotation.y = -cos(w) * .12; v.J.head.rotation.z = sin(t * 1.6) * .1; } },
      { at: [12.7, -2.1], face: .1, s: 13, bong: '✈️', anim(v, t) {                            // dang tay làm máy bay, lượn nghiêng, chạy tại chỗ
        const w = sin(t * 1.5), s = sin(t * 11), J = v.J; v.g.rotation.y = w * .7; v.tro('armL', .95, .12 - w * .38, .12); v.tro('armR', -.95, .12 + w * .38, .12); J.body.rotation.z = -w * .13; J.head.rotation.z = -w * .22; J.head.rotation.x = -.05; J.legL.rotation.x = s * .55; J.legR.rotation.x = -s * .55; v.g.position.y = abs(cos(t * 11)) * .1; lua(v, 1.1, t); } },
      { at: [-12.8, 15.1], face: .45, s: 13, bong: '🍌', anim(v, t) {                          // tiếp nhiên liệu: ăn chuối, nhai, rồi xoa bụng
        const n = trong(t, 5, .4, 2, .4), nhai = trong(t, 5, 2, 4.6, .3); v.tro('armR', .1 * n - .3 * (1 - n), -.38 + n * .38, .85); v.cam('chuoi', 'armR', .25 + n * .25, 0, .35 - n * .3); v.J.head.rotation.x = n * .1 + nhai * sin(t * 13) * .06; v.J.head.rotation.z = nhai * sin(t * 6.5) * .07; v.tro('armL', -.15 - cos(t * 5) * .12 * nhai, -.68 + sin(t * 5) * .1 * nhai, .6); } }
    ],
    look: {
      kind: 'monkey', s: 1, color: NAU, top: '#ffcb3d', bottom: '#3f7fd8', shoes: DO, tail: false,
      mangSp(v, anim, t) { v.an('khoi', 'bangdinh', 'chuoi'); deo(v, anim === 'walk' ? abs(cos(t * 8)) * .04 : 0); lua(v, 0, 0); },
      vatSp(them) {
        // ba lô phản lực bìa: thùng bìa, hai ống cuộn, chóp đỏ, băng dính, cánh bìa. Mặt sau quay về -z
        them('balo', 'g', p => {
          p.box(0, -.36, 0, .72, .9, .34, BIA); p.box(0, .1, 0, .75, .1, .37, '#e9eef7'); p.box(0, -.36, -.01, .1, .9, .36, '#e9eef7'); sao(p, 0, .32, -.185, .16, DO, { ry: PI });
          for (const s of [-1, 1]) {
            p.cyl(s * .36, -.4, -.24, .21, 1, BIA2, { seg: 8, open: 1 }); p.cyl(s * .36, .6, -.24, .25, .34, DO, { seg: 8, r2: .02 }); for (const y of [-.22, .3]) p.cyl(s * .36, y, -.24, .222, .1, y > 0 ? '#5fc9f3' : '#e9eef7', { seg: 8, open: 1 }); p.cyl(s * .36, -.56, -.24, .23, .17, '#8d9bb8', { seg: 8, r2: .15 });
            p.box(s * .82, -.12, -.12, .6, .42, .05, BIA, { rz: s * .28 }); p.box(s * .98, -.05, -.12, .1, .44, .06, DO, { rz: s * .28 });
          }
        });
        them('lua', 'balo', p => { for (const s of [-1, 1]) { p.cone(s * .36, 0, -.24, .15, .32, '#ff8a3d', { seg: 6, rx: PI, open: 1 }); p.cone(s * .36, .01, -.24, .09, .4, '#ffe45c', { seg: 4, rx: PI, open: 1 }); } });
        them('khoi', 'g', p => { for (let i = 0; i < 4; i++) { const f = i * PI / 2 + .4; lo(p, sin(f) * .6, .05, cos(f) * .6, .34 + (i % 2) * .08, '#ffffff', { seg: 6, rows: 3, sy: .75, flat: 1 }); } });
        them('bangdinh', 'g', p => { cung(p, 0, 0, 0, .19, .085, 2 * PI, 9, '#c9d3e6'); p.box(.3, .13, 0, .42, .02, .15, '#eef3fb', { rz: -.15 }); });
        them('chuoi', 'g', p => { cung(p, .16, .16, 0, .3, .085, 2.1, 6, '#ffe04a', { rz: PI * .72, day: 5 }); lo(p, -.1, .37, 0, .075, '#fff6d8', { seg: 5, rows: 3 }); for (const f of [0, 2.1, 4.2]) p.cone(-.02 + sin(f) * .1, .16, cos(f) * .1, .06, .26, '#ffd21f', { rx: PI + cos(f) * .7, rz: sin(f) * .7, seg: 4 }); });
        them('duoi', 'body', p => { cung(p, -.42, .5, -.62, .34, .065, 3.6, 8, NAU, { rz: -.3 }); });
      },
      extraBody(p) {
        lo(p, 0, .92, .24, .36, '#ffe9a8', { seg: 8, rows: 5, sz: .7 }); sao(p, 0, .95, .505, .17, DO); for (const s of [-1, 1]) p.box(s * .27, .62, .4, .1, .76, .06, BIA2, { rx: -.12 }); p.box(0, .56, .52, .74, .1, .06, BIA2);
        // khăn quàng phi công bay sau vai
        cung(p, 0, 1.4, 0, .38, .11, 2 * PI, 11, DO, { rx: PI / 2 }); p.box(.58, 1.12, -.35, .5, .2, .05, DO, { ry: .75, rz: -.12 }); p.box(.86, 1.04, -.62, .34, .2, .05, '#ff7a66', { ry: .9, rz: .2 });
      },
      extraHead(p) {
        // mặt khỉ: lông nâu, mảng mặt sáng hình trái tim, tai to vểnh hai bên, mõm rộng cười
        dauMoi(p); const DA = '#f6d3a8';
        lo(p, 0, .56, 0, .62, NAU, { seg: 13, rows: 7, sy: .94 });
        for (const s of [-1, 1]) {
          lo(p, s * .74, .58, -.02, .27, NAU, { seg: 7, rows: 4, sz: .45 }); lo(p, s * .75, .58, .08, .18, DA, { seg: 6, rows: 3, sz: .4 });
          lo(p, s * .19, .6, .44, .26, DA, { seg: 8, rows: 5, sz: .72, ry: s * .3 }); lo(p, s * .2, .61, .62, .085, INK, { seg: 7, rows: 4 }); lo(p, s * .2 + .03, .645, .69, .03, '#ffffff', { seg: 5, rows: 3 }); lo(p, s * .4, .38, .47, .09, '#ff9fb2', { seg: 5, rows: 3, sz: .5 });
        }
        lo(p, 0, .34, .46, .33, DA, { seg: 9, rows: 5, sy: .72, sz: .8 }); for (const s of [-1, 1]) lo(p, s * .05, .46, .715, .028, INK, { seg: 4, rows: 3 });
        for (let i = -2; i <= 2; i++) p.box(i * .075, .275 + i * i * .016, .715 - i * i * .012, .085, .035, .04, '#8c3b34', { rz: i * .28, ry: i * .16 });
        // mũ phi công có kính gạt lên trán
        p.raw(new p.T.SphereGeometry(.68, 12, 4, 0, 2 * PI, 0, 1.1), 0, .58, -.05, 1, 1, 1, '#c9502f', { top: '#e87a4c' }); p.cyl(0, .84, -.05, .645, .1, '#fff0d8', { seg: 12, r2: .62, open: 1 });
        p.cyl(0, .96, -.04, .6, .1, INK, { seg: 12, r2: .575, open: 1 }); for (const s of [-1, 1]) { p.cyl(s * .22, 1.02, .46, .19, .16, VANG, { rx: PI / 2 - .35, seg: 9 }); tam(p, s * .22, 1.079, .619, .145, '#8fe0ff', { rx: -.35 }); }
        p.box(0, 1, .56, .1, .06, .06, VANG); lo(p, 0, 1.28, -.05, .09, VANG, { seg: 5, rows: 3 });
      }
    }
  });
})();


// Người vùng Hồ và Thác Nước: Cô Thiên Nga Chèo Đò đứng cạnh sân đón; bốn người dân:
// Bác Chuột Lang Ngâm Chân (bến, đình giữa hồ), Bạn Bói Cá Vớt Cầu Vồng (bãi trại nhìn ra thác), Cô Ong Cắm Hoa (bãi tu líp, đồng hồ hoa), Chú Thú Mỏ Vịt Sửa Cầu (cầu đá, guồng nước)
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, INK = '#2b2140', WHITE = '#ffffff';
  // tay chỉ về hướng (x, y, z) tính từ vai: z ra trước, y lên trên
  const tay = (a, x, y, z) => { const n = Math.hypot(x, y, z) || 1; a.rotation.z = Math.asin(x / n); a.rotation.x = Math.atan2(-z, -y); };
  const em = (a, b, u) => a + (b - a) * u, nhip = (t, k) => .5 - .5 * cos(t * k), kep = (v, a, b) => max(a, Math.min(b, v));
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const kho = {}, nhe = p => { p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [4, 2] : r < .15 ? [5, 3] : r < .22 ? [6, 3] : r < .35 ? [7, 4] : r < .5 ? [8, 5] : [10, 6]), g = kho[a + '_' + b] || (kho[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }; return p; };
  const vong = (p, x, y, z, r, k, c, seg, o = {}) => { const id = 'v' + r + k + seg, g = kho[id] || (kho[id] = new p.T.TorusGeometry(r, k, 3, seg)); return p.raw(g, x, y, z, 1, 1, 1, c, o); };
  const que = (p, a, b, r1, r2, c, seg = 5) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const hoa = (p, x, y, z, s, c, o = {}) => { for (let i = 0; i < 5; i++) { const a = i * 1.257; p.ball(x + cos(a) * s, y + sin(a) * s, z, s * .62, c, { q: [4, 2], sz: .5, ...o }); } p.ball(x, y, z + s * .3, s * .5, '#ffcb45', { q: [4, 2] }); };
  // đồ cầm ở tay phải: gốc ở bàn tay. Dựng xong thì gắn vào cánh tay; thang: luôn đứng thẳng dù tay giơ kiểu nào
  const cam = (p, ve, thang) => p.part(-.585, .73, 0, q => {
    ve(nhe(q)); q.mesh = function () {
      const g = C.Paint.prototype.mesh.call(this), vai = []; queueMicrotask(() => { const v = g.parent && g.parent.parent; if (!v) return; const tp = v.children[3]; tp.add(g); g.position.set(0, -.7, 0); vai.push(tp); });
      if (thang) g.children[0].onBeforeRender = () => { if (vai[0]) g.quaternion.copy(vai[0].quaternion).invert(); }; return g;
    };
  });
  const NGOI = -.44, ngoi = (v, t, k = 1.4) => { v.g.position.y = NGOI; v.J.legL.rotation.x = -1.42 + sin(t * k) * .16; v.J.legR.rotation.x = -1.42 - sin(t * k) * .16; };

  // ===================== Cô Thiên Nga Chèo Đò
  const LAM = '#5fb8f3', SAN = '#ff7a6b';
  C.npc({ id: 'nthac', name: 'Cô Thiên Nga Chèo Đò', block: 'thac', at: [-26.6, -10.4], face: .25, areas: ['tv', 'kh'], face2: '🦢',
    hello: ['Chào con! Cô Thiên Nga chèo đò quanh hồ, êm như mây.', 'Thác ba tầng kia ào ào suốt ngày, không bao giờ mệt!', 'Có nắng, có bụi nước là có cầu vồng đó con.', 'Nhớ mặc áo phao trước khi lên thuyền nhé!'],
    helloEn: [C.EN('Hello! Welcome to the lake!'), C.EN('Look! A big, big waterfall!'), C.EN('Life jacket on, please!')],
    look: { kind: 'duck', color: WHITE, top: '#bfe6ff', bottom: '#bfe6ff', sleeve: WHITE, shoes: '#4b4058', s: 1.16,
      extraHead(p) {
        nhe(p);
        p.cone(0, .45, .72, .15, .4, '#ff9f43', { seg: 8, rx: PI / 2 + .12 }); p.ball(0, .54, .67, .075, INK);                      // mỏ cam, bướu đen
        for (const s of [-1, 1]) { que(p, [s * .29, .66, .56], [s * .42, .7, .5], .024, .01, INK, 3); que(p, [s * .28, .69, .57], [s * .39, .8, .5], .024, .01, INK, 3); }                // hàng mi
        p.ball(0, 1.12, -.12, .2, WHITE, { sz: 1.5, sy: .7 }); p.cone(0, 1.1, -.34, .13, .4, WHITE, { seg: 6, rx: -.9 });                                                                  // mào lông
        for (let i = 0; i < 6; i++) { const a = i * 1.047; p.ball(.42 + cos(a) * .17, 1.02 + sin(a) * .15, .26, .12, '#ff9ec4', { q: [5, 3], sz: .55, rz: a, sx: 1.25 }); } p.ball(.42, 1.02, .36, .1, '#ffcb45');      // hoa súng cài đầu
        p.ball(.24, 1.0, .36, .12, '#57b84a', { sy: .5, sz: .5, rz: .5 });
      },
      extraBody(p) {
        nhe(p);
        // váy xoè ba tầng lông
        p.cyl(0, .36, 0, .86, .26, WHITE, { seg: 14, r2: .5, open: true }); p.cyl(0, .5, 0, .74, .24, '#d9f1ff', { seg: 14, r2: .47, open: true }); p.cyl(0, .64, 0, .62, .2, WHITE, { seg: 14, r2: .45, open: true });
        for (const s of [-1, 1]) for (let k = 0; k < 3; k++) p.ball(s * (.5 - k * .05), 1.16 - k * .2, -.3 - k * .1, .3 - k * .04, k % 2 ? '#e6f3ff' : WHITE, { sx: .45, sz: 1.35, rx: .5, ry: s * .3 });           // cánh xếp sau lưng
        for (const s of [-1, 0, 1]) p.cone(s * .16, .76, -.62, .14, .5, WHITE, { seg: 6, rx: -.9, rz: -s * .35 });
        // phao bơi sọc đỏ trắng quanh eo
        vong(p, 0, .98, 0, .56, .15, SAN, 16, { rx: PI / 2 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; p.ball(sin(a) * .56, .98, cos(a) * .56, .175, WHITE, { q: [6, 4], sx: .75 }); }
        p.ball(0, 1.4, .34, .1, LAM); for (const s of [-1, 1]) p.ball(s * .15, 1.4, .33, .12, LAM, { sy: .75, sz: .5 });
        cam(p, q => { q.cyl(0, -.62, 0, .055, 2.7, '#c98a4b', { seg: 6 }); q.ball(0, 2.2, 0, .3, SAN, { sx: .75, sy: 1.5, sz: .28 }); q.ball(0, 2.42, 0, .2, WHITE, { sx: .8, sy: 1, sz: .45 }); q.cyl(0, 1.66, 0, .075, .12, '#ffcb45', { seg: 6 }); }, 1);     // mái chèo
      } } });

  // ===================== Bác Chuột Lang Ngâm Chân: lúc nào cũng thong thả
  const LANG = '#b07a4c', LANG2 = '#8d5c38', AO = '#4f7fc4';
  const ngam = (v, t) => { const J = v.J; ngoi(v, t, 1.7); tay(J.armL, .5, -.75, -.35); tay(J.armR, -.5, -.75, -.35); J.head.rotation.x = -.12 + sin(t * .8) * .05; J.head.rotation.z = sin(t * .6) * .1; J.head.rotation.y = 0; };
  const traMat = (v, t) => { const J = v.J, u = kep(sin(t * 1.1) * 1.7, 0, 1); tay(J.armR, em(.12, .42, u), em(-.42, .26, u), .8); tay(J.armL, em(-.15, -.4, u), em(-.5, .05, u), .78); J.head.rotation.x = em(.1, -.18, u); J.head.rotation.y = (1 - u) * sin(t * .7) * .25; };
  const choCa = (v, t) => { const J = v.J, w = t * .55 % 1, u = w < .45 ? w / .45 : 1 - (w - .45) / .55; tay(J.armL, em(-.1, .45, u), em(-.6, .35, u), em(.45, .85, u)); tay(J.armR, .22, -.4, .72); J.head.rotation.x = .2; J.head.rotation.y = sin(t * .9) * .25; J.body.rotation.y = -u * .18; };
  const guGat = (v, t) => { const J = v.J, w = t * .3 % 1, u = w < .85 ? w / .85 : 1 - (w - .85) / .15; ngoi(v, t, .5); tay(J.armL, -.22, -.62, .55); tay(J.armR, .22, -.62, .55); J.head.rotation.x = .04 + u * u * .42; J.head.rotation.z = sin(t * .5) * .08; J.head.rotation.y = 0; J.body.scale.y = 1 + sin(t * 1.4) * .03; };
  C.npc({ id: 'nthac1', name: 'Bác Chuột Lang Ngâm Chân', block: 'thac', at: [-31.4, -11.4], face: -2.6, areas: ['tv', 'kh'], face2: '🍊',
    viec: [{ at: [-31.4, -11.4], face: -2.6, anim: ngam, s: 16, bong: '🦶' }, { at: [-19.2, -25.6], face: 2.8, anim: choCa, s: 13, bong: '🐟' }, { at: [-34.7, -35], face: -PI / 2, anim: traMat, s: 14, bong: '🍵' }, { at: [-42, -3.4], face: .3, anim: guGat, s: 15, bong: '💤' }],
    hello: ['Chào con, bác ngâm chân từ sáng, nước mát ơi là mát.', 'Quả quýt trên đầu bác á? Nó thích nằm ở đó.', 'Bác chẳng vội gì cả. Hồ rộng, mây trôi, thế là vui.', 'Bạn Bói Cá nhảy tùm một cái, trà của bác đổ hết!', 'Cá ơi ra ăn nào! Mỗi bạn một miếng thôi nhé.'],
    helloEn: [C.EN('Hello. Sit down and relax.'), C.EN('An orange is on my head!'), C.EN('The water is so nice.'), C.EN('Shh! Listen to the water.')],
    look: { kind: 'duck', color: LANG, top: AO, bottom: AO, shoes: '#c98a4b', s: 1.18,
      extraHead(p) {
        nhe(p);
        // mõm vuông to, mũi rộng, mắt lim dim
        p.soft(0, .1, .5, .66, .45, .66, '#c08a5a', { b: .19 }); p.ball(0, .44, .8, .18, LANG2, { sx: 1.35, sy: .6, sz: .5 }); for (const s of [-1, 1]) p.ball(s * .11, .44, .89, .04, INK);
        p.box(0, .23, .82, .035, .13, .04, INK); p.box(0, .21, .82, .24, .035, .04, INK); for (const s of [-1, 1]) { p.box(s * .22, .655, .6, .22, .07, .1, LANG2, { rx: -.3 }); p.ball(s * .46, 1.0, -.1, .15, LANG2, { sz: .6 }); p.ball(s * .46, 1.0, -.03, .085, '#e8b08c', { sz: .6 }); p.ball(s * .43, .4, .5, .11, '#ff9f8a', { sz: .5 }); }
        // khăn tắm gấp và quả quýt trên đầu
        p.box(0, 1.1, .02, .62, .13, .46, WHITE); p.box(.18, 1.105, .02, .09, .135, .47, SAN); p.box(-.18, 1.105, .02, .09, .135, .47, SAN);
        p.ball(0, 1.42, .02, .23, '#ff9a2e', { q: [8, 5], sy: .88 }); p.cyl(0, 1.58, .02, .025, .1, '#5a7a35', { seg: 4 }); p.ball(.11, 1.66, .04, .12, '#57b84a', { sy: .3, sz: .55, rz: .35 });
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .86, .02, .56, AO, { sy: .92, sz: .98 }); p.cyl(0, .36, 0, .58, .4, AO, { seg: 12, r2: .53, open: true }); p.cyl(0, .36, 0, .595, .08, WHITE, { seg: 12, open: true });
        for (const s of [-1, 1]) p.box(s * .12, .98, .56, .12, .5, .05, WHITE, { rz: s * .4, rx: -.42 }); p.cyl(0, .72, 0, .575, .17, '#ffcb45', { seg: 14, open: true }); p.box(.18, .55, .57, .13, .3, .05, '#ffcb45', { rz: .2 }); p.box(.3, .55, .55, .13, .26, .05, '#f0b52e', { rz: -.25 });
        for (const [x, y, z, r] of [[-.36, 1.02, .42, 0], [.38, .5, .48, 1], [-.32, .5, .52, 1], [.4, 1.06, .36, 0]]) hoa(p, x, y, z, .075, WHITE);
        cam(p, q => { q.cyl(0, -.06, .1, .12, .2, '#7fcfae', { seg: 9, r2: .16 }); q.cyl(0, .12, .1, .14, .02, '#d8f0a0', { seg: 9, flat: 1 }); q.cyl(0, .02, .1, .148, .05, WHITE, { seg: 9, open: true }); }, 1);        // tách trà
      } } });

  // ===================== Bạn Bói Cá Vớt Cầu Vồng: lao như tên bắn
  const BIEC = '#1c93d8', BIEC2 = '#46c3ee', CAMB = '#ff8f3f', BAY = ['#ff5d5d', '#ffcb45', '#7ed957', '#5fb8f3', '#b48cff'];
  const vot = (v, t) => { const J = v.J, w = t * .8 % 1, u = w < .3 ? w / .3 : w < .5 ? 1 - (w - .3) / .2 * 1.5 : -.5 + (w - .5); tay(J.armR, -.35 + u * .3, em(-.1, .95, kep(u, 0, 1)), .7); tay(J.armL, .6, .1 + u * .3, .4); J.body.rotation.y = -u * .28; J.head.rotation.x = -.16; J.head.rotation.y = u * .2; v.g.position.y = max(0, u) * .5; J.legL.rotation.x = -max(0, u) * .6; J.legR.rotation.x = max(0, u) * .5; };
  const nuong = (v, t) => { const J = v.J, k = sin(t * 1.6); tay(J.armR, .1 + k * .12, -.28, .9); tay(J.armL, -.42, -.7, .3); J.head.rotation.x = .16 + max(0, sin(t * 3)) * .05; J.head.rotation.z = k * .12; J.body.rotation.z = k * .04; };
  const phoiKhan = (v, t) => { const J = v.J, u = nhip(t, 1.7), k = sin(t * 9) * .12 * u; tay(J.armL, .1 + k, em(-.5, .95, u), em(.8, .5, u)); tay(J.armR, -.1 + k, em(-.5, .75, u), em(.8, .6, u)); J.head.rotation.x = em(.18, -.24, u); J.head.rotation.y = k; v.g.position.y = max(0, u - .6) * .3; };
  const son = (v, t) => { const J = v.J, s = sin(t * 3.4); tay(J.armL, .06 + cos(t * .9) * .25, .5 + s * .4, .75); tay(J.armR, -.35, -.75, .25); J.head.rotation.x = -.18 - s * .07; J.head.rotation.y = .1 + cos(t * .9) * .12; J.body.rotation.y = cos(t * .9) * .1; };
  C.npc({ id: 'nthac2', name: 'Bạn Bói Cá Vớt Cầu Vồng', block: 'thac', at: [-15.4, -42.6], face: -2, areas: ['ve', 'en'], face2: '🐦',
    viec: [{ at: [-15.4, -42.6], face: -2, anim: vot, s: 14, bong: '🌈' }, { at: [-17.7, -51.9], face: .05, anim: nuong, s: 12, bong: '🔥' }, { at: [-16.2, -63.2], face: -PI / 2, anim: phoiKhan, s: 12, bong: '🧺' }, { at: [13.6, -54.8], face: 2.7, anim: son, s: 14, bong: '🎨' }],
    hello: ['Tớ vớt cầu vồng bằng vợt, sắp đầy một lọ rồi!', 'Cầu vồng nhiều màu quá, tớ mới vớt được màu đỏ thôi.', 'Tớ sơn nhà chim mỗi tầng một màu cho dễ nhớ.', 'Bác Chuột Lang ngồi yên quá, tớ tưởng là hòn đá!', 'Tớ lao xuống nước nhanh như mũi tên, tùm!'],
    helloEn: [C.EN('I can catch a rainbow!'), C.EN('Red, yellow, green and blue!'), C.EN('Splash! I love the water.'), C.EN('My net is full of colors!')],
    look: { kind: 'duck', color: BIEC, top: CAMB, bottom: BIEC, sleeve: BIEC, shoes: '#ff5d5d', s: .98,
      extraHead(p) {
        nhe(p);
        p.cone(0, .46, .62, .17, .98, '#3b3550', { seg: 7, rx: PI / 2 - .04 }); p.cone(0, .4, .62, .13, .8, CAMB, { seg: 6, rx: PI / 2 + .02 });                                                            // mỏ dài nhọn
        for (const s of [-1, 1]) { p.ball(s * .47, .42, .33, .2, WHITE, { q: [6, 4], sz: .8, sy: .8 }); p.ball(s * .53, .6, .2, .18, CAMB, { sz: 1.2, sy: .7, sx: .7 }); }
        p.ball(0, .3, .4, .27, WHITE, { sy: .6, sz: .8 });
        for (let i = 0; i < 5; i++) p.cone(0, 1.04 - i * .07, -.02 - i * .13, .13, .42 - i * .03, i % 2 ? BIEC2 : '#1579b8', { seg: 5, rx: -.35 - i * .32 });                                               // mào dựng
        for (const [x, y, z] of [[-.3, 1.02, .2], [.3, 1.02, .2], [-.42, .92, -.05], [.42, .92, -.05], [-.16, 1.1, .16], [.16, 1.1, .16]]) p.ball(x, y, z, .05, '#a8ecff', { q: [4, 2] });
        // kính bơi đẩy lên trán
        for (const s of [-1, 1]) { p.cyl(s * .19, .9, .4, .17, .1, '#ffcb45', { seg: 9, rx: PI / 2 - .5 }); p.cyl(s * .19, .925, .455, .125, .07, '#aef0ff', { seg: 9, rx: PI / 2 - .5, flat: 1 }); } p.box(0, .92, .47, .12, .05, .05, '#ffcb45');
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, 1.0, .24, .37, '#ffb072', { sz: .65, sy: 1.15 }); p.cyl(0, .5, 0, .53, .28, BIEC, { seg: 14, r2: .5, open: true });
        for (const s of [-1, 1]) { p.ball(s * .43, 1.0, -.2, .3, BIEC2, { sx: .4, sy: 1.35, sz: .9, rx: .25 }); } for (const s of [-1, 1]) p.box(s * .1, .36, -.6, .17, .5, .05, '#1579b8', { rx: .5, rz: s * .15 });
        // ba lô mây đựng lọ màu cầu vồng
        p.box(0, .74, -.6, .74, .52, .36, '#d9a35c'); for (const s of [-1, 1]) p.box(s * .27, .92, .34, .1, .58, .05, '#a5682f', { rx: -.2 });
        BAY.forEach((c, i) => { const x = (i - 2) * .16, h = .28 + (i % 2) * .1; p.cyl(x, 1.2, -.6, .08, h, c, { seg: 6, flat: 1, open: true }); p.cone(x, 1.2 + h, -.6, .09, .1, '#fff3da', { seg: 6, open: true }); });
        cam(p, q => { q.cyl(0, 0, -.35, .045, 1.75, '#c98a4b', { seg: 5, rx: PI / 2 }); vong(q, 0, .02, 1.72, .36, .045, '#ff5d5d', 12, { rx: PI / 2 }); q.cyl(0, -.5, 1.72, .1, .5, '#dff6ff', { seg: 9, r2: .34, open: true }); q.ball(0, -.28, 1.72, .19, '#b48cff', { sy: .5 }); q.ball(0, -.16, 1.72, .23, '#7ed957', { sy: .4 }); q.ball(0, -.04, 1.72, .28, '#ff7a8a', { sy: .35 }); });     // vợt có cầu vồng
      } } });

  // ===================== Cô Ong Cắm Hoa: bay là là, đếm hoa cả ngày
  const MAT = '#ffd24a', NAU = '#4b3527', bay = (v, t, h = .42) => { v.g.position.y = h + sin(t * 2.6) * .1; v.J.legL.rotation.x = .35 + sin(t * 2.6) * .1; v.J.legR.rotation.x = .35 - sin(t * 2.6) * .1; };
  const camHoa = (v, t) => { const J = v.J, u = nhip(t, 2.3); bay(v, t, .3); tay(J.armL, em(.35, -.12, u), em(-.65, .02, u), .75); tay(J.armR, .3, -.5, .7); J.head.rotation.x = .18; J.head.rotation.z = sin(t * 1.15) * .16; J.head.rotation.y = -.1; };
  const tuoi = (v, t) => { const J = v.J, k = sin(t * 1.1); bay(v, t, .5); tay(J.armR, -.1, -.3, .85); tay(J.armL, .5, -.2, .1); J.body.rotation.y = k * .5; J.head.rotation.y = k * .4; J.head.rotation.x = .25; };
  const demHoa = (v, t) => { const J = v.J, w = t * 1.4, k = Math.floor(w) % 5, u = abs(sin(w * PI)); bay(v, t); tay(J.armL, .5 - k * .22, .15 - u * .25, .9); tay(J.armR, .2, -.75, .3); J.head.rotation.y = .4 - k * .2; J.head.rotation.x = .08 + u * .1; };
  const ngui = (v, t) => { const J = v.J, u = kep(sin(t * 1.2) * 1.6, -.2, 1); bay(v, t, .36); tay(J.armL, .5 + u * .3, em(-.7, .1, u), .2); tay(J.armR, -.5 - u * .3, em(-.7, .1, u), .2); J.body.rotation.x = .12 * u; J.head.rotation.x = em(-.2, .22, u); J.head.rotation.y = 0; };
  C.npc({ id: 'nthac3', name: 'Cô Ong Cắm Hoa', block: 'thac', at: [33.1, 36.7], face: 2.95, areas: ['so', 'toan'], face2: '🐝',
    viec: [{ at: [33.1, 36.7], face: 2.95, anim: camHoa, s: 14, bong: '💐' }, { at: [45.2, 21], face: 1.4, anim: tuoi, s: 13, bong: '💧' }, { at: [42.6, 4.6], face: -.2, anim: demHoa, s: 12, bong: '🔢' }, { at: [15.6, 30.6], face: PI, anim: ngui, s: 12, bong: '⏰' }],
    hello: ['Vo ve vo ve! Cô Ong cắm hoa, mỗi lọ năm bông.', 'Hoa tu líp thích nắng, sáng ra là xoè cánh liền.', 'Cô đếm hoa cả ngày, đếm xong hoa lại nở thêm!', 'Đồng hồ hoa giờ nào cũng thơm, con ngửi thử đi.', 'Chú Thú Mỏ Vịt đóng xe gỗ cho cô chở hoa đó.'],
    helloEn: [C.EN('Buzz, buzz! Hello, sweetie!'), C.EN('One, two, three red tulips!'), C.EN('Water the flowers with me!'), C.EN('Mmm! Smell this flower.')],
    look: { kind: 'duck', color: MAT, top: MAT, bottom: NAU, sleeve: NAU, shoes: NAU, s: 1.02,
      extraHead(p) {
        nhe(p);
        p.ball(0, .4, .5, .3, '#fff1c4', { q: [8, 5], sy: .72, sz: .98 }); p.ball(0, .5, .77, .06, NAU); for (const s of [-1, 1]) que(p, [0, .35, .79], [s * .13, .41, .765], .022, .022, '#a8434f', 3);
        for (const s of [-1, 1]) { p.ball(s * .23, .64, .55, .13, INK, { q: [7, 4], sy: 1.2 }); p.ball(s * .23 + .04, .71, .665, .045, WHITE); que(p, [s * .16, 1.08, .1], [s * .34, 1.62, .22], .03, .025, NAU, 4); p.ball(s * .35, 1.68, .23, .1, '#ff9f43', { q: [4, 3] }); }
        // vòng hoa đội đầu
        for (let i = 0; i < 9; i++) { const a = i * .698, c = ['#ff5f57', '#ff9ec4', WHITE, '#a678f0'][i % 4]; p.ball(sin(a) * .5, .98 + cos(a) * .06, cos(a) * .47, .14, c, { q: [5, 3], sy: .85 }); }
      },
      extraBody(p) {
        nhe(p);
        p.ball(0, .82, -.12, .54, MAT, { q: [10, 6], sz: 1.12, sy: .95 }); for (const [z, r, q] of [[-.55, .42, .5], [-.31, .53, .57]]) p.cyl(0, .82, z, r, .14, NAU, { seg: 10, rx: PI / 2, r2: q, open: true }); p.cone(0, .8, -.68, .1, .26, NAU, { seg: 6, rx: -PI / 2 });
        for (let i = 0; i < 9; i++) { const a = i * .698; p.ball(sin(a) * .36, 1.42, cos(a) * .34, .14, '#fff1c4', { q: [4, 2] }); }                   // cổ lông tơ
        p.box(0, .42, .43, .64, .6, .1, '#ff9ec4'); p.box(0, .56, .49, .4, .24, .05, WHITE); for (const [x, c] of [[-.12, '#ff5f57'], [.02, '#ffcb45'], [.14, '#a678f0']]) { p.cyl(x, .74, .52, .02, .16, '#4aa84e', { seg: 3 }); p.ball(x, .95, .52, .08, c, { sy: 1.25, q: [5, 3] }); }
        // hai đôi cánh trong, vỗ liên tục
        for (const s of [-1, 1]) p.part(s * .14, 1.22, -.42, q => {
          nhe(q); q.ball(s * .62, .34, 0, .6, '#e4f8ff', { q: [8, 4], sy: .55, sz: .05, rz: s * .5, flat: 1 }); q.ball(s * .48, -.12, 0, .42, '#c4ecff', { q: [6, 4], sy: .5, sz: .05, rz: -s * .3, flat: 1 });
          q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); g.children[0].onBeforeRender = () => { g.rotation.y = s * (.25 + sin(performance.now() * .045) * .5); }; return g; };
        });
        cam(p, q => { q.cyl(0, -.5, .1, .24, .38, '#5fb8f3', { seg: 9, r2: .2 }); q.cyl(0, -.42, .1, .238, .07, WHITE, { seg: 9, open: true }); vong(q, 0, -.12, .1, .19, .03, '#3f8fd0', 10, { ry: PI / 2 }); que(q, [0, -.4, .3], [0, -.06, .68], .06, .04, '#5fb8f3'); q.cyl(0, -.1, .64, .05, .1, '#ffcb45', { seg: 7, r2: .13, rx: .85 }); }, 1);       // bình tưới
      } } });

  // ===================== Chú Thú Mỏ Vịt Sửa Cầu: đo ba lần, cưa một lần
  const THU = '#7b5a45', THU2 = '#a9826a', MO = '#4a5568', XANH = '#2fa58d';
  const goBua = (v, t) => { const J = v.J, w = t * 1.5 % 1, u = w < .6 ? w / .6 : 1 - (w - .6) / .4; tay(J.armR, .08, em(-.55, .75, u * u), em(.8, .5, u)); tay(J.armL, -.2, -.6, .72); J.head.rotation.x = .24 - u * .12; J.head.rotation.y = 0; J.body.rotation.x = .12 - u * .1; };
  const traDau = (v, t) => { const J = v.J, a = t * 2.4; tay(J.armR, .12 + cos(a) * .22, -.02 + sin(a) * .25, .85); tay(J.armL, -.3, -.4, .7); J.head.rotation.x = -.06; J.head.rotation.z = cos(a) * .08; J.head.rotation.y = 0; J.body.rotation.y = cos(a) * .06; };
  const cua = (v, t) => { const J = v.J, s = sin(t * 6); tay(J.armR, .16, -.5, .55 + s * .4); tay(J.armL, -.1, -.55, .75); J.body.rotation.x = .16; J.body.rotation.y = s * .14; J.head.rotation.x = .2; J.head.rotation.y = -s * .1; J.legL.rotation.x = -.25; J.legR.rotation.x = .25; };
  const lauMo = (v, t) => { const J = v.J, u = kep(sin(t * 1.4) * 1.7, 0, 1); tay(J.armL, em(.25, -.5, u), em(-.7, .42, u), em(.5, .7, u)); tay(J.armR, -.35, -.75, .2); J.head.rotation.x = em(.05, -.25, u) + u * sin(t * 12) * .03; J.head.rotation.y = (1 - u) * sin(t * .8) * .4; J.body.rotation.z = sin(t * 1.4) * .03; };
  C.npc({ id: 'nthac4', name: 'Chú Thú Mỏ Vịt Sửa Cầu', block: 'thac', at: [-51.2, 17.6], face: .1, areas: ['kn', 'rb'], face2: '🔨',
    viec: [{ at: [-51.2, 17.6], face: .1, anim: goBua, s: 14, bong: '🔨' }, { at: [-43.6, 37.6], face: PI, anim: traDau, s: 12, bong: '⚙️' }, { at: [-27.6, 45], face: .75, anim: cua, s: 13, bong: '🪵' }, { at: [-15.2, 33.2], face: PI, anim: lauMo, s: 11, bong: '🍉' }],
    hello: ['Cốc cốc cốc! Cầu chắc rồi, voi đi cũng không rung!', 'Mỏ giống vịt, đuôi giống hải ly, chú là thú mỏ vịt!', 'Guồng nước quay được là nhờ nước sông đẩy đó con.', 'Chú đo ba lần rồi mới cưa một lần.', 'Cô Ong cho chú hũ mật, chú ăn hết từ hôm qua!'],
    helloEn: [C.EN('Knock, knock! I fix the bridge.'), C.EN('Look! I have a duck bill!'), C.EN('The big wheel goes round.'), C.EN('Do you like my hammer?')],
    look: { kind: 'duck', color: THU, top: '#ffcb45', bottom: XANH, sleeve: '#ffcb45', shoes: '#ff9f43', s: 1.08,
      extraHead(p) {
        nhe(p);
        p.ball(0, .42, .78, .43, MO, { q: [12, 7], sy: .3, sz: 1.1 }); p.ball(0, .33, .74, .37, '#66738a', { q: [10, 6], sy: .26, sz: 1.05 }); p.ball(0, .5, .52, .3, MO, { sy: .55, sz: .6 }); for (const s of [-1, 1]) p.ball(s * .1, .54, .95, .035, INK);           // mỏ dẹt to
        for (const s of [-1, 1]) p.ball(s * .22, .74, .54, .1, THU2, { sy: .45, rz: s * .25 });
        // mũ len đỏ kẻ sọc, bút chì gài tai
        p.raw(kho.vom || (kho.vom = new p.T.SphereGeometry(1, 12, 5, 0, 2 * PI, 0, PI / 2)), 0, .74, -.03, .64, .56, .64, '#e8554d'); p.cyl(0, .72, -.03, .67, .17, WHITE, { seg: 13, open: true, r2: .64 }); p.cyl(0, .97, -.03, .6, .1, '#ffcb45', { seg: 12, open: true, r2: .53 }); p.ball(0, 1.36, -.03, .16, WHITE);
        que(p, [-.66, .62, -.2], [-.62, .86, .38], .045, .045, '#ffcb45', 5); que(p, [-.62, .86, .38], [-.61, .9, .48], .045, .005, '#f3d9b0', 5);
      },
      extraBody(p) {
        nhe(p);
        p.cyl(0, .48, 0, .55, .44, XANH, { seg: 14, r2: .49, open: true }); p.box(0, .82, .4, .58, .5, .1, XANH); for (const s of [-1, 1]) { p.box(s * .22, 1.2, .35, .11, .34, .06, XANH, { rx: -.2 }); p.ball(s * .22, 1.24, .46, .05, WHITE); }
        p.box(0, .93, .45, .3, .2, .05, '#26897a'); p.box(.07, 1.02, .48, .05, .22, .03, '#e8d3a0'); p.box(-.05, 1.0, .48, .05, .18, .03, '#ff7a6b');
        // đuôi dẹt có ô vuông
        p.ball(0, .5, -.86, .42, '#6b4a38', { q: [10, 6], sy: .2, sz: 1.35, rx: .22 }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) p.box(s * .1, .585 - i * .055, -.62 - i * .24, .34, .025, .035, THU2, { ry: s * .7, rx: .22 });
        // đai đồ nghề, thước cuộn
        p.cyl(0, .76, 0, .56, .13, '#8a5a34', { seg: 14, r2: .54, open: true }); p.box(0, .74, .56, .18, .16, .05, '#ffcb45'); p.cyl(.44, .58, .3, .15, .1, '#ffcb45', { seg: 9, rx: PI / 2, ry: .9 }); p.box(-.46, .44, .3, .24, .3, .16, '#8a5a34', { ry: -.9 }); for (const [x, c] of [[-.42, '#ff7a6b'], [-.5, '#5fb8f3']]) p.cyl(x, .7, .3, .03, .22, c, { seg: 5 });
        cam(p, q => { q.cyl(0, 0, -.14, .05, .86, '#c98a4b', { seg: 6, rx: PI / 2 }); q.box(0, -.3, .66, .17, .5, .19, '#8f97ad'); q.box(0, .16, .66, .2, .07, .22, '#d6dae5'); });        // búa
      } } });
})();


// Vùng Thảo Nguyên: Cô Ngựa Vằn Vi Vu (dẫn đường, cầm cờ), Anh Báo Chạy Vèo (chạy nhanh, hay quên đường), Bà Đà Điểu Ấp Dưa (tưởng quả dưa là trứng),
// Chú Linh Cẩu Khúc Khích (trông trại, chưa kể đã cười), Bạn Tê Tê Tròn Vo (dẹp đường cho đàn mối, giật mình là cuộn tròn)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, INK = '#2b2140', KEM = '#fff3d6', KIT = {};
  const ease = u => (u = max(0, min(1, u))) * u * (3 - 2 * u);
  // tay với tới điểm (x, y, z) trong hệ của người; s = -1 tay phải, 1 tay trái
  const reach = (v, s, x, y, z) => { const a = s < 0 ? v.J.armR : v.J.armL, dx = x - s * .46, dy = y - a.position.y, n = Math.hypot(dx, dy, z) || 1; a.rotation.z = Math.asin(dx / n); a.rotation.x = Math.atan2(-z, -dy); a.scale.y = max(.75, min(1.35, n / .7)); };
  const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); }, an = (...a) => { for (const o of a) o.visible = false; };
  const prop = (v, name, to, x, y, z, draw) => { const p = new C.Paint(); draw(p); const m = p.mesh(); m.position.set(x, y, z); to.add(m); return (v.do2[name] = m); };
  const add0 = C.addNpc;
  C.addNpc = d => {
    const n = add0(d), k = KIT[d.id]; if (!k) return n; const v = n.v, J = v.J, g = v.g, pose = v.pose; v.do2 = {}; k.make(v, J, g);
    v.pose = (anim, t) => { pose.call(v, anim, t); g.position.x = g.position.z = 0; g.rotation.set(0, 0, 0); J.armL.scale.y = J.armR.scale.y = 1; k.carry(v, anim, t, v.do2, J, g); }; return n;
  };
  // cọ ít mặt
  const geo = {}, G1 = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const ball = (p, x, y, z, r, c, a = 6, b = 4, o = {}) => p.raw(G1('b' + a + '_' + b, T => new T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const pipe = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 6, open: 1, ...o });
  const vong = (p, x, y, z, r, k, c, seg = 12, o = {}) => p.raw(G1('v' + (k / r).toFixed(2) + seg, T => new T.TorusGeometry(1, k / r, 3, seg)), x, y, z, r, r * (o.sy || 1), r, c, o);
  const dom = (p, cy, R, a, e, q, c, o = {}) => p.at(0, cy, 0, a, k => k.raw(G1('dom', T => new T.CircleGeometry(1, 6)), 0, sin(e) * R, cos(e) * R, q, q * (o.sy || 1), 1, c, { rx: -e, flat: 1 }));
  const sao = (p, a, y, R, r, c, d = '#ffd23f') => p.at(0, y, 0, a, k => { k.raw(G1('hoa5', T => { const P = [0, 0, .1], I = []; for (let i = 0; i < 10; i++) { const u = i * PI / 5, q = i % 2 ? .5 : 1; P.push(sin(u) * q, cos(u) * q, 0); I.push(0, 1 + (i + 1) % 10, 1 + i); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), 0, 0, R, r, r, r, c, { rx: -.14, flat: 1 }); k.raw(G1('dom', T => new T.CircleGeometry(1, 6)), 0, 0, R + r * .12, r * .32, r * .32, 1, d, { rx: -.14, flat: 1 }); });      // hoa in trên áo
  const ong = (p, pts, r, c, n, m) => { const T = p.T; return p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, m), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };   // đốm áp sát mặt cầu
  const mieng = (p, y, z, w, c = '#a8434f') => p.raw(G1('cuoi', T => new T.TorusGeometry(1, .13, 3, 7, PI)), 0, y, z, w, w * .7, w, c, { rz: PI, flat: 1 });

  // ================= Cô Ngựa Vằn Vi Vu: mũ thám hiểm, khăn đỏ, ống nhòm, cờ dẫn đường
  const TR = '#fffaf0', DEN = '#3b3350', KAKI = '#d9b36a', KAKI2 = '#b98d48';
  KIT.nthaonguyen = {
    make(v, J, g) {
      for (const [a, len] of [[J.armL, .62], [J.armR, .62]]) prop(v, 'soc', a, 0, 0, 0, p => { for (let i = 0; i < 3; i++) p.cyl(0, -.58 + i * .13, 0, .138, .065, DEN, { seg: 7, open: 1 }); p.cyl(0, -.3, 0, .165, .34, KAKI, { seg: 7, open: 1 }); });
      for (const l of [J.legL, J.legR]) prop(v, 'soc', l, 0, 0, 0, p => { for (let i = 0; i < 2; i++) p.cyl(0, -.28 + i * .13, 0, .155, .065, DEN, { seg: 7, open: 1 }); });
      prop(v, 'co', g, 0, 0, 0, p => { pipe(p, 0, -1.1, 0, .05, 3.1, '#a8662f'); ball(p, 0, 2.05, 0, .1, '#ffc84a', 4, 3); for (let i = 0; i < 3; i++) p.box(.16 + i * .24, 1.35 + sin(i * 1.4) * .04, sin(i * 1.7) * .06, .25, .6, .05, i % 2 ? '#fff3d6' : '#ff7a4d'); });
    },
    carry(v, anim, t, D) { put(D.co, -.78, 1.1, .3, .04, -.25 + sin(t * 1.4) * .12, .04); if (anim !== 'wave' && anim !== 'cheer') reach(v, -1, -.78, .98, .3); else reach(v, -1, -.78, 1.05, .3); },
  };
  C.npc({ id: 'nthaonguyen', name: 'Cô Ngựa Vằn Vi Vu', block: 'thaonguyen', at: [-27, -10], face: .3, areas: ['tv', 'kh'], face2: '🦓',
    hello: ['Chào con! Cô Ngựa Vằn dẫn con đi ngắm thú nhé!', 'Đi nhẹ, nói khẽ, kẻo Bác Sư Tử tỉnh giấc.', 'Không có hai con ngựa vằn nào sọc giống hệt nhau đâu.'],
    helloEn: [EN('Hello! Welcome to the savanna!'), EN('Look! A very tall giraffe!'), EN('Walk softly. The lion is sleeping.')],
    look: { kind: 'duck', color: TR, top: KAKI, bottom: '#8a6a3c', sleeve: TR, shoes: '#6b4a35', s: 1.14,
      extraHead(p) {
        for (const z of [-.36, -.1, .16]) vong(p, 0, .56, z, Math.sqrt(.62 * .62 - z * z) + .004, .04, DEN, 12, { sy: .94 });
        ball(p, 0, .36, .68, .34, '#564a68', 8, 5, { sy: .85, sz: 1.2 });  for (const s of [-1, 1]) ball(p, s * .13, .42, 1.02, .045, '#fff3e6', 5, 3); mieng(p, .3, 1.04, .13, '#ffb3a8');
        for (const s of [-1, 1]) { p.cone(s * .5, .82, -.05, .15, .58, TR, { seg: 6, rz: -s * .42, open: 1 }); p.cone(s * .505, .85, .03, .09, .44, '#ff9fb2', { seg: 4, rz: -s * .42, open: 1 }); pipe(p, s * .29, .7, .56, .012, .12, INK, { seg: 3, rz: -s * .5 }); }
        // mũ thám hiểm
        p.cyl(0, .88, .02, .84, .08, KAKI, { seg: 12, r2: .74, open: 1 }); ball(p, 0, .93, 0, .56, '#ecca86', 10, 4, { sy: .8 }); p.cyl(0, .95, 0, .575, .13, '#e8604c', { seg: 12, r2: .55, open: 1 }); ball(p, 0, 1.4, 0, .09, KAKI2, 4, 3); p.box(.34, 1.0, .46, .16, .2, .04, '#ffc84a', { ry: .6 });
        for (let i = 0; i < 5; i++) p.box(0, .1 + i * .17, -.63 + i * .012, .16, .19, .22, i % 2 ? TR : DEN);
      },
      extraBody(p) {
        p.cyl(0, 1.34, 0, .45, .16, '#e8604c', { seg: 10, r2: .38, open: 1 }); p.cone(0, 1.02, .4, .2, .36, '#e8604c', { seg: 3, rx: PI + .1, ry: PI });
        for (const s of [-1, 1]) { p.box(s * .25, .7, .47, .27, .26, .06, KAKI2, { rx: -.14 }); p.box(s * .25, .9, .475, .29, .08, .07, '#a3793a', { rx: -.14 }); pipe(p, s * .13, .96, .5, .1, .3, INK, { rx: PI / 2 - .2, seg: 7 }); p.cyl(s * .13, .93, .78, .13, .06, '#8fd4ff', { rx: PI / 2 - .2, seg: 6 }); }
        p.cyl(0, .56, 0, .53, .1, '#6b4a35', { seg: 12, open: 1 }); p.box(0, .55, .52, .2, .14, .05, '#ffc84a');
        pipe(p, 0, .72, -.46, .05, .62, TR, { rx: -2.5 }); ball(p, 0, .22, -.84, .12, DEN, 5, 3, { sy: 1.7 });
      } } });

  // ================= Anh Báo Chạy Vèo
  const BAO = '#ffc65a', DOM = '#4a3528', TS = '#2f9be8';
  KIT.nthaonguyen1 = {
    make(v, J, g) {
      for (const a of [J.armL, J.armR]) prop(v, 'dom', a, 0, 0, 0, p => { for (const [b, y] of [[.3, -.2], [2.1, -.33], [-1.6, -.42], [.9, -.5], [-2.6, -.2]]) p.at(0, y, 0, b, q => q.raw(G1('dom', T => new T.CircleGeometry(1, 6)), 0, 0, .152, .05, .06, 1, DOM, { flat: 1 })); p.cyl(0, -.62, 0, .16, .1, '#ff5d5d', { seg: 7 }); });
      const duoi = prop(v, 'duoi', g, 0, .72, -.42, p => { ong(p, [[0, 0, 0], [0, -.08, -.4], [0, .2, -.75], [0, .62, -.85]], .1, BAO, 7, 5); for (const [y, z, c] of [[-.08, -.4, DOM], [.2, -.75, DOM]]) ball(p, 0, y, z, .115, c, 5, 3); ong(p, [[0, .56, -.86], [0, .74, -.84], [0, .9, -.76]], .12, TR, 2, 5); ball(p, 0, .95, -.73, .13, DOM, 5, 4); });
      prop(v, 'dua', g, 0, 0, 0, p => { ball(p, 0, 0, 0, .24, '#7cbf4f', 7, 4); p.cyl(0, .16, 0, .15, .05, TR, { seg: 8 }); pipe(p, .04, .15, 0, .022, .36, '#ff5d7a', { rz: -.2, seg: 4 }); });
      prop(v, 'bando', g, 0, 0, 0, p => { p.box(0, -.32, 0, .92, .64, .03, '#fbe9c4'); p.box(0, -.34, -.012, .98, .04, .05, '#b98350'); p.box(0, .3, -.012, .98, .04, .05, '#b98350'); p.box(-.2, -.1, .02, .3, .2, .01, '#7cc8f7'); p.box(.2, .02, .02, .28, .18, .01, '#a9cf7e'); for (let i = 0; i < 3; i++) p.box(-.3 + i * .22, -.2 + (i % 2) * .08, .022, .07, .03, .01, '#e8475b'); for (const r of [.7, -.7]) p.box(.32, -.17, .024, .16, .035, .01, '#e8475b', { rz: r, y: 0 }); });
    },
    carry(v, anim, t, D, J, g) { an(D.dua, D.bando); D.duoi.rotation.set(anim === 'walk' ? -.15 : 0, sin(t * 2.3) * .4, 0); if (anim === 'walk') { g.rotation.x = .12; g.position.y = abs(cos(t * 8)) * .13; J.legL.rotation.x *= 1.5; J.legR.rotation.x *= 1.5; } },
  };
  const dayDa = (v, t) => {                                              // ép dẻo: chống tay vào tảng đá, đổi chân
    const J = v.J, c = (t * .25) % 1, s = c < .5 ? 1 : -1, k = ease(min(c % .5, .5 - c % .5) * 9), n = sin(t * 5) * .04; v.g.rotation.x = .26 + n * k; v.g.position.z = -.2;
    J.armL.rotation.x = J.armR.rotation.x = -1.72 - n * k; J.armL.rotation.z = .12; J.armR.rotation.z = -.12; (s > 0 ? J.legL : J.legR).rotation.x = .75 * k; (s > 0 ? J.legR : J.legL).rotation.x = -.38 * k; J.head.rotation.x = -.18;
  };
  const chayDua = (v, t) => {                                            // vào thế, rồi chạy tại chỗ vù vù bên Cụ Rùa
    const J = v.J, c = t % 7, chay = c > 2.2 && c < 6.2, k = chay ? ease(min(c - 2.2, 6.2 - c) * 4) : 0, h = c <= 2.2 ? ease(min(c, 2.2 - c) * 3) : 0, s = sin(t * 19);
    v.g.rotation.x = h * .62 + k * .22; v.g.position.y = h * -.02 + k * abs(cos(t * 19)) * .16; J.legL.rotation.x = k * s * 1.15 + h * .35; J.legR.rotation.x = -k * s * 1.15 - h * .75; J.armL.rotation.x = -k * s * 1.2 - h * .75; J.armR.rotation.x = k * s * 1.2 - h * .75;
    J.head.rotation.x = -h * .5 - k * .12; if (c > 6.2) { J.armL.rotation.z = 2.5; J.armR.rotation.z = -2.5; }
  };
  const uongDua = (v, t) => { const J = v.J, D = v.do2, c = t % 4, u = ease(min(c, 1)) * (1 - ease(c - 3)); put(D.dua, -.2 + .1 * u, 1.05 + .42 * u, .72 + .06 * u, u * .12, 0, 0); reach(v, -1, D.dua.position.x - .18, D.dua.position.y - .06, D.dua.position.z - .1); J.armL.rotation.z = .75; J.armL.rotation.x = .25; J.head.rotation.x = u * (.1 + sin(t * 9) * .03); J.head.rotation.z = (1 - u) * sin(t * 3) * .1; };
  const lacDuong = (v, t) => {                                           // xoay bản đồ đủ kiểu, ngó đông ngó tây
    const J = v.J, D = v.do2, c = t % 8, q = ease((c - 3) * 1.6) - ease((c - 6.6) * 1.6), tim = c < 3 ? sin(c * 2.1) * .7 : 0; put(D.bando, 0, 1.12, .78, -.45, 0, q * PI); reach(v, 1, .42, 1.08, .74); if (c < 3) reach(v, -1, -.42, 1.08, .74); else { J.armR.rotation.x = -2.3; J.armR.rotation.z = -.35 + sin(t * 13) * .1; J.armR.scale.y = 1.05; }
    J.head.rotation.x = c < 3 ? -.05 : .3; J.head.rotation.y = tim; J.head.rotation.z = c >= 3 ? .22 : 0;
  };
  C.npc({ id: 'nthaonguyen1', name: 'Anh Báo Chạy Vèo', block: 'thaonguyen', at: [17.6, -20], face: PI / 2, areas: ['so', 'kn'], face2: '🐆',
    viec: [{ at: [17.6, -20], face: PI / 2, anim: dayDa, s: 11, bong: '🤸' }, { at: [11.4, -9], face: 2.1, anim: chayDua, s: 14, bong: '🐢' }, { at: [2, 9.5], face: 0, anim: uongDua, s: 12, bong: '🥥' }, { at: [-12.4, -10], face: 2.2, anim: lacDuong, s: 16, bong: '🗺️' }],
    hello: ['Vèo! Anh Báo đây! Ơ, anh định đi đâu ấy nhỉ?', 'Anh chạy nhanh nhất thảo nguyên, nhưng mau mệt lắm.', 'Hôm qua anh đua với Cụ Rùa. Anh ngủ quên, thua luôn!', 'Bà Đà Điểu chạy cũng nhanh. Bà ôm dưa mà chạy đấy!', 'Chạy xong nhớ uống nước, rồi mới chạy tiếp em nhé.'],
    helloEn: [EN('Zoom! I run so fast!'), EN('Oops! Where am I going?'), EN('Turtle won the race. Wow!'), EN('Drink water. Then run again!')],
    look: { kind: 'duck', color: BAO, top: TS, bottom: '#26335f', sleeve: BAO, shoes: '#ff5d5d', s: 1.02,
      extraHead(p) {
        for (const s of [-1, 1]) {
          ball(p, s * .44, 1.0, -.04, .2, BAO, 6, 4, { sz: .6 }); ball(p, s * .44, 1.0, .05, .12, DOM, 5, 3, { sz: .5 }); 
          for (const [y, x, z, r] of [[.46, .27, .535, .15], [.32, .325, .5, .15]]) p.box(s * x, y - .06, z, .045, .16, .05, DOM, { rz: s * r, ry: s * .5 });        // vệt lệ của báo
          for (const [a, e, r] of [[.55, .75, .07], [1.05, .45, .08], [1.3, -.15, .075], [1.75, .25, .09], [2.3, .6, .08], [2.4, 0, .09], [2.9, .3, .08], [1.9, -.35, .07], [.2, .62, .055]]) dom(p, .56, .628, s * a, e, r, DOM);
        }
        ball(p, 0, .44, .64, .25, TR, 8, 5, { sy: .8, sz: 1.1 }); ball(p, 0, .54, .88, .085, INK, 5, 4, { sx: 1.3 }); mieng(p, .42, .915, .09);
        p.cyl(0, .82, -.01, .575, .15, '#ff5d5d', { seg: 14, r2: .5, open: 1 }); p.cyl(0, .87, -.01, .565, .04, TR, { seg: 14, r2: .545, open: 1 }); for (const r of [.5, -.1]) p.box(-.12 - r * .2, .66, -.66, .12, .34, .04, '#ff5d5d', { rz: r, rx: .5 });
      },
      extraBody(p) {
        p.box(0, .82, .42, .5, .42, .04, TR, { rx: -.14 }); p.sign(0, .84, .475, '7', { w: .36, h: .38, bg: 'none', fg: '#ff5d5d', board: false, rx: -.14 }); p.cyl(0, .52, 0, .532, .07, TR, { seg: 12, open: 1 });
        ball(p, .3, 1.3, .3, .06, '#ffd23f'); 
      } } });

  // ================= Bà Đà Điểu Ấp Dưa: cổ dài, chân cao, ôm quả dưa hấu như ôm trứng
  const LONG = '#4b3f5c', DA = '#ffc2ad', DUA = '#4fae57', CHAN = .5;
  KIT.nthaonguyen2 = {
    make(v, J, g) {
      const T = window.THREE, neck = (J.neck = new T.Group()); g.add(neck); J.body.position.y = CHAN; J.legL.position.y = J.legR.position.y = .55 + CHAN; J.legL.scale.set(.8, 1 + CHAN / .55, .8); J.legR.scale.copy(J.legL.scale); J.armL.position.y = J.armR.position.y = 1.42 + CHAN; neck.position.set(0, 1.32 + CHAN, .06);
      prop(v, 'co', neck, 0, 0, 0, p => { p.cyl(0, 0, 0, .24, 1.35, DA, { r2: .14, seg: 7, open: 1 }); p.cyl(0, -.02, 0, .42, .2, TR, { r2: .26, seg: 9, open: 1 }); for (let i = 0; i < 5; i++) ball(p, sin(i * 1.257) * .34, .06, cos(i * 1.257) * .34, .15, i % 2 ? TR : '#efe6f2', 4, 3); ball(p, 0, .22, .3, .085, '#ff5d8f', 4, 3); });
      neck.add(J.head);
      for (const [a, s] of [[J.armL, 1], [J.armR, -1]]) prop(v, 'canh', a, 0, 0, 0, p => { ball(p, s * .03, -.32, -.03, .24, LONG, 6, 4, { sy: 1.9, sx: .75 }); for (let i = 0; i < 3; i++) ball(p, s * .02, -.62 - (i % 2) * .1, -.2 + i * .17, .13, TR, 4, 3, { sy: 2, rx: (i - 1) * .2 }); });
      prop(v, 'dua', g, 0, 0, 0, p => { for (let i = 0; i < 12; i++) p.raw(G1('mui', TT => { const e = new TT.PlaneGeometry(1, 1, 1, 6), P = e.attributes.position, N = e.attributes.normal; for (let j = 0; j < P.count; j++) { const u = (P.getX(j) + .5) * PI / 6, w = P.getY(j) * PI, x = sin(u) * cos(w), y = sin(w), z = cos(u) * cos(w); P.setXYZ(j, x, y, z); N.setXYZ(j, x, y, z); } return e; }), 0, 0, 0, .44, .42, .44, i % 2 ? '#256b3a' : DUA, { ry: i * PI / 6 }); pipe(p, 0, .4, 0, .035, .14, '#8a6a3c', { rz: .4, seg: 4 }); for (const s of [-1, 1]) { ball(p, s * .12, .1, .4, .04, INK, 4, 3); } p.raw(G1('cuoi', TT => new TT.TorusGeometry(1, .13, 3, 7, PI)), 0, -.02, .43, .08, .06, .08, '#a8434f', { rz: PI, flat: 1 }); });
    },
    carry(v, anim, t, D, J) {
      const w = anim === 'walk'; J.neck.rotation.set(w ? .12 + sin(t * 8) * .09 : .03, 0, sin(t * 1.3) * .05); J.head.position.set(0, 1.18, 0); J.head.scale.setScalar(.78); D.dua.scale.setScalar(1);
      put(D.dua, -.12, 1.42, .68, 0, .1, sin(t * 1.5) * .05); reach(v, -1, -.5, 1.24, .72); if (!w) reach(v, 1, .34, 1.24, .74); else reach(v, 1, .34, 1.24, .74);
    },
  };
  const latTrung = (v, t) => {                                          // cúi hẳn cổ xuống ổ, lấy mỏ lật từng quả trứng
    const J = v.J, D = v.do2, c = t % 5, k = ease(min(c, 4.6 - c) * 1.8); v.g.rotation.x = k * .32; J.neck.rotation.set(.1 + k * 1.45, 0, k * sin(t * 1.9) * .3); J.head.rotation.x = k * .1 + k * sin(t * 6) * .12; put(D.dua, -.62, 1.4, -.02 + k * .1); reach(v, -1, -.72, 1.2, .2); J.armL.rotation.x = k * .9; J.armL.rotation.z = .5 + k * .35;
  };
  const apDua = (v, t) => {                                             // ngồi ấp quả dưa, gật gù, thỉnh thoảng nhấc lên ngó
    const J = v.J, D = v.do2, c = t % 7, k = ease((c - 5) * 3) - ease((c - 6.5) * 3), s = sin(t * 1.7); put(D.dua, 0, .42, .06); D.dua.rotation.y = s * .1; v.g.position.y = 0; const y = k * .55 - .24; J.body.position.y = CHAN + y; J.legL.position.y = J.legR.position.y = .72 + k * .33;
    J.legL.rotation.x = J.legR.rotation.x = -1.35 * (1 - k); J.armL.position.y = J.armR.position.y = 1.42 + CHAN + y; J.armL.rotation.set(0, 0, .55 + k * .7); J.armR.rotation.set(0, 0, -.55 - k * .7); J.neck.position.y = 1.32 + CHAN + y; J.neck.rotation.set(.05 + k * 1.6, 0, (1 - k) * s * .14); J.head.rotation.x = (1 - k) * (.12 + sin(t * 1.7) * .1) + k * .5;
  };
  const thang = v => { const J = v.J; J.body.position.y = CHAN; J.legL.position.y = J.legR.position.y = .55 + CHAN; J.armL.position.y = J.armR.position.y = 1.42 + CHAN; J.neck.position.y = 1.32 + CHAN; };
  const soiGuong = (v, t) => { const J = v.J, D = v.do2, s = sin(t * 1.4); v.g.rotation.x = .14; J.neck.rotation.set(.8 + sin(t * .9) * .06, 0, 0); J.head.rotation.set(.35, s * .45, s * .2); put(D.dua, -.62, 1.4, .1); reach(v, -1, -.72, 1.2, .28); J.armL.rotation.x = -1.7 - sin(t * 6) * .16; J.armL.rotation.z = .25; J.armL.scale.y = 1.25; };
  const muaCanh = (v, t) => {                                           // xoè cánh múa, dưa để dưới đất làm khán giả
    const J = v.J, D = v.do2, s = sin(t * 3), k = sin(t * 6); put(D.dua, .1, .42, 1.25, 0, 0, s * .16); J.armL.rotation.set(0, 0, 1.5 + s * .65); J.armR.rotation.set(0, 0, -1.5 + s * .65); J.armL.scale.y = J.armR.scale.y = 1.3; J.body.rotation.z = s * .1; J.neck.rotation.set(-.05, 0, -s * .32); J.head.rotation.z = s * .3; J.legL.rotation.x = s > 0 ? -s * .75 : 0; J.legR.rotation.x = s < 0 ? s * .75 : 0; v.g.position.y = abs(k) * .06; v.g.rotation.y = sin(t * .8) * .5;
  };
  const boc = f => (v, t, n) => { thang(v); f(v, t, n); };
  { const c0 = KIT.nthaonguyen2.carry; KIT.nthaonguyen2.carry = (v, ...a) => { thang(v); c0(v, ...a); }; }
  C.npc({ id: 'nthaonguyen2', name: 'Bà Đà Điểu Ấp Dưa', block: 'thaonguyen', at: [57, -46.4], face: 2, areas: ['toan', 'kh'], face2: '🐣',
    viec: [{ at: [57, -46.4], face: 1.95, anim: boc(latTrung), s: 14, bong: '🥚' }, { at: [43.4, -38.6], face: .3, anim: boc(apDua), s: 17, bong: '🍉' }, { at: [33.4, -49], face: PI, anim: boc(soiGuong), s: 11, bong: '🪞' }, { at: [53, -42], face: -.3, anim: boc(muaCanh), s: 13, bong: '💃' }],
    hello: ['Suỵt! Bà đang ấp trứng, con nói khẽ thôi.', 'Trứng của bà xanh, có sọc, to nhất thảo nguyên đấy!', 'Anh Báo bảo đây là quả dưa hấu. Vô lý quá!', 'Bà cúi xuống để lật trứng, chứ không giấu đầu vào cát đâu.', 'Bà không biết bay, nhưng bà múa cánh đẹp lắm.'],
    helloEn: [EN('Shh! My egg is sleeping.'), EN('My egg is big and green!'), EN('A watermelon? No, no, no!'), EN('Look! I can dance!')],
    look: { kind: 'duck', color: DA, top: LONG, bottom: LONG, sleeve: DA, shoes: '#e88f78', s: .92,
      extraHead(p) {
        p.box(0, .4, .74, .34, .07, .42, '#ff9f43'); p.box(0, .33, .7, .28, .05, .34, '#e8822a'); for (const s of [-1, 1]) { ball(p, s * .24, .62, .5, .15, TR, 6, 4, { sz: .7 }); ball(p, s * .24, .63, .6, .075, INK, 5, 3); ball(p, s * .215, .67, .66, .028, TR, 3, 2); p.box(s * .32, .77, .55, .03, .14, .03, INK, { rz: -s * .7 }); vong(p, s * .24, .62, .64, .2, .028, '#8d5bd6', 8); }
        p.box(0, .62, .66, .1, .03, .03, '#8d5bd6');
        for (let i = 0; i < 7; i++) p.cone((i - 3) * .09, 1.04, -.05, .055, .36 + (i % 2) * .12, LONG, { seg: 3, rz: -(i - 3) * .2, open: 1 }); sao(p, .5, .98, .48, .2, '#ff5d8f');
      },
      extraBody(p) {
        ball(p, 0, .92, -.08, .66, LONG, 9, 4, { sy: .74, sz: 1.08 }); for (let i = 1; i < 5; i++) ball(p, (i - 2.5) * .24, 1.06 - abs(i - 2.5) * .06, -.76, .2, i % 2 ? TR : '#f0e6f4', 4, 3, { sy: 1.7, rx: -.7, rz: -(i - 2.5) * .18 });
        // tạp dề hoa có túi
        p.cyl(0, .56, 0, .7, .3, '#8d5bd6', { r2: .68, seg: 10, open: 1 }); for (let i = 0; i < 4; i++) sao(p, (i - 1.5) * .7, .73, .7, .1, TR); p.cyl(0, .54, 0, .72, .08, TR, { seg: 10, open: 1 });
      } } });

  // ================= Chú Linh Cẩu Khúc Khích
  const CAT = '#d3b07e', NAU = '#6b4a3c', AO = '#1fa595';
  KIT.nthaonguyen3 = {
    make(v, J, g) {
      for (const a of [J.armL, J.armR]) prop(v, 'dom', a, 0, 0, 0, p => { p.cyl(0, -.34, 0, .19, .36, AO, { seg: 8, r2: .17, open: 1 }); for (const [b, y] of [[.4, -.44], [2.4, -.5], [-1.4, -.4]]) p.at(0, y, 0, b, q => q.raw(G1('dom', T => new T.CircleGeometry(1, 6)), 0, 0, .15, .05, .05, 1, NAU, { flat: 1 })); });
      prop(v, 'gie', g, 0, 0, 0, p => { p.box(0, -.16, 0, .4, .32, .07, '#ffd23f'); p.box(0, -.05, .01, .42, .06, .07, '#ff9f43'); });
      prop(v, 'sach', g, 0, 0, 0, p => { for (const s of [-1, 1]) { p.box(s * .24, 0, 0, .5, .04, .62, '#ff5d7a', { rz: s * .25 }); p.box(s * .24, .04, 0, .45, .04, .56, TR, { rz: s * .25 }); p.box(s * .24, .085, -.1, .22, .01, .18, s < 0 ? '#ffd23f' : '#7cc8f7', { rz: s * .25 }); } });
      prop(v, 'den', g, 0, 0, 0, p => { p.cyl(0, -.42, 0, .17, .08, '#e8604c', { seg: 7 }); p.cyl(0, -.34, 0, .12, .26, '#ffe88a', { seg: 7, flat: 1 }); p.cone(0, -.08, 0, .19, .14, '#e8604c', { seg: 7 }); vong(p, 0, .1, 0, .1, .02, INK, 7); });
    },
    carry(v, anim, t, D, J) { an(D.gie, D.sach); put(D.den, -.62, .72, .28, sin(t * 2) * .1, 0, sin(t * 1.6) * .1); reach(v, -1, -.62, .84, .28); if (anim === 'talk') { J.body.rotation.x = sin(t * 11) * .04; J.head.rotation.x = -.16 + sin(t * 11) * .07; } },
  };
  const cuoi = (v, t, k) => { const J = v.J, h = sin(t * 15); J.body.rotation.x = -k * .14 + k * h * .03; J.head.rotation.x = -k * .34 + k * h * .07; J.head.rotation.z = k * sin(t * 3) * .12; v.g.position.y = k * abs(h) * .07; reach(v, 1, .2, .95 + h * .03 * k, .6); reach(v, -1, -.2, .85 - h * .03 * k, .6); };
  const keVui = (v, t) => {                                             // kể được nửa câu thì ôm bụng cười
    const J = v.J, D = v.do2, c = t % 6.5; put(D.den, -.85, .44, .25); if (c < 2.8) { const s = sin(t * 4); J.armL.rotation.set(-1.1 + s * .3, 0, .6); J.armR.rotation.set(-1.1 - s * .3, 0, -.6); J.head.rotation.y = s * .2; J.body.rotation.y = s * .1; } else { cuoi(v, t, ease(min(c - 2.8, 6.5 - c) * 3)); if (c > 4.4 && c < 5.8) { J.legL.rotation.x = -abs(sin(t * 9)) * .7; } }
  };
  const docCuoi = (v, t) => { const J = v.J, D = v.do2, c = t % 5, k = c > 3 ? ease(min(c - 3, 5 - c) * 4) : 0, h = sin(t * 15) * k; put(D.den, -.85, .44, .1); put(D.sach, 0, 1.12 + h * .02, .72, .55); reach(v, 1, .4, 1.06, .68); reach(v, -1, -.4, 1.06, .68); J.head.rotation.x = .3 * (1 - k) - .25 * k + h * .06; J.head.rotation.y = (1 - k) * sin(t * 2.2) * .18; v.g.position.y = abs(h) * .05; };
  const duaVong = (v, t) => { const J = v.J, D = v.do2, s = sin(t * 1.6); put(D.den, .95, .44, .1); J.armL.rotation.set(-1.45 - s * .15, 0, .12); J.armR.rotation.set(-1.45 - s * .15, 0, -.12); v.g.rotation.x = .1 + s * .12; J.legL.rotation.x = -.3; J.legR.rotation.x = .35; J.head.rotation.z = sin(t * .8) * .15; J.head.rotation.x = .1; };
  const lauXe = (v, t) => { const J = v.J, D = v.do2, a = t * 4.4, x = -.12 + cos(a) * .3, y = 1.36 + sin(a) * .24; put(D.den, .85, .44, .1); put(D.gie, x, y, .82, -.1, 0, sin(a) * .3); reach(v, -1, x, y, .74); reach(v, 1, .5, .9, .3); J.body.rotation.y = -cos(a) * .1; J.head.rotation.y = -cos(a) * .15; J.head.rotation.x = .05; v.g.position.y = max(0, sin(a)) * .05; };
  C.npc({ id: 'nthaonguyen3', name: 'Chú Linh Cẩu Khúc Khích', block: 'thaonguyen', at: [44.6, 43.4], face: -PI / 2, areas: ['tv', 'en'], face2: '😆',
    viec: [{ at: [44.6, 43.4], face: -PI / 2, anim: keVui, s: 16, bong: '😂' }, { at: [52, 38.4], face: .1, anim: docCuoi, s: 13, bong: '📖' }, { at: [54.9, 60.6], face: 0, anim: duaVong, s: 12, bong: '😴' }, { at: [31, 42.6], face: -PI / 2, anim: lauXe, s: 13, bong: '🧽' }],
    hello: ['Khà khà! Chú Linh Cẩu trông trại đây. Mời con vào chơi!', 'Chú định kể chuyện cười, mà chưa kể đã buồn cười quá!', 'Đêm qua chú cười to quá, cả trại thức dậy cười theo.', 'Bạn Tê Tê nghe chú kể, cười tới cuộn tròn luôn!', 'Tối nay có lửa trại, con nhớ rủ cả nhà tới nhé.'],
    helloEn: [EN('Ha ha! Welcome to camp!'), EN('Ha ha! I love jokes!'), EN('Sit here. It is warm.'), EN('Ha ha! You are funny!')],
    look: { kind: 'duck', color: CAT, top: AO, bottom: '#c98a4b', sleeve: CAT, shoes: '#7a5236', s: 1.12,
      extraHead(p) {
        for (const s of [-1, 1]) {
          ball(p, s * .5, 1.0, -.05, .25, CAT, 6, 4, { sz: .5, sy: 1.1 }); ball(p, s * .5, .99, .05, .16, NAU, 5, 4, { sz: .4, sy: 1.1 });
          for (const [a, e, r] of [[1.0, .55, .07], [1.35, .05, .085], [1.8, .4, .08], [2.2, -.1, .09], [2.65, .35, .08], [1.3, -.45, .06]]) dom(p, .56, .628, s * a, e, r, NAU);
          pipe(p, s * .22, .75, .5, .03, .22, NAU, { rz: PI / 2 + s * .25, seg: 4 });
        }
        ball(p, 0, .36, .6, .33, '#5b4038', 8, 5, { sy: .78, sz: 1.1 }); ball(p, 0, .53, .9, .11, INK, 7, 4, { sx: 1.3 });
        p.box(0, .24, .87, .4, .13, .09, '#a8434f', { rx: .1 }); for (let i = -2; i < 3; i++) p.box(i * .078, .31, .915, .066, .07, .04, TR, { rx: .1 }); p.box(0, .22, .93, .2, .05, .05, '#ff8fa3');          // cười hở răng
        for (let i = 0; i < 8; i++) { const a = -.35 + i * .33; p.cone(0, .56 + cos(a) * .56, -sin(a) * .56, .12, .36, i % 2 ? NAU : '#8a6250', { seg: 4, rx: -a - .25, open: 1 }); }                       // bờm dựng
      },
      extraBody(p) {
        const hoa = (a, y, r, c) => sao(p, a, y, .515 - (y - .55) * .152, r * 1.7, c);
        hoa(-.55, .95, .09, '#ff7a6b'); hoa(.6, 1.12, .08, TR); hoa(.45, .74, .09, '#ff9f43'); hoa(1.8, .95, .1, '#ff7a6b'); hoa(-1.8, 1.05, .09, TR); hoa(2.8, .85, .1, '#ff9f43'); hoa(-2.6, 1.15, .08, '#ff7a6b');
        ball(p, 0, .98, .3, .26, '#efd9ae', 7, 5, { sy: 1.3, sz: .55 }); p.cyl(0, 1.36, 0, .44, .1, '#0f8577', { seg: 10, r2: .4, open: 1 });
        ball(p, 0, .72, -.58, .12, CAT, 6, 4, { sz: 2.2, rx: .5 }); ball(p, 0, .54, -.86, .14, NAU, 5, 4, { sy: 1.4 });
      } } });

  // ================= Bạn Tê Tê Tròn Vo
  const VAY = ['#b3743f', '#c98a4e', '#a5662f'], BUNG = '#ffe3bd';
  const vay = (p, x, y, z, s, ry, rx, c) => p.raw(G1('vay', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, .55, 0, .5, .55, 0, .5, -.1, .06, 0, -.62, .12, -.5, -.1, .06, 0, .1, .17], 3)); g.setIndex([0, 4, 5, 4, 3, 5, 3, 2, 5, 2, 1, 5, 1, 0, 5]); const n = g.toNonIndexed(); n.computeVertexNormals(); return n; }), x, y, z, s, s, s, c, { ry, rx, top: '#8a5226', flat: 1 });
  const vayCau = (p, cy, R, k, tu, den, s) => { for (let j = 0; j < k; j++) { const e = 1.35 - j * (den / k), n = max(3, Math.round(cos(e) * R * 2 * (tu < PI ? tu / PI : 1) * PI / (s * .86))); for (let i = 0; i < n; i++) { const a = PI + ((i + .5 * (j % 2 ? 1 : 0) + .25) / n - .5) * 2 * tu; p.at(0, cy, 0, a, q => vay(q, 0, sin(e) * R, cos(e) * R, s, 0, -e * .82, VAY[(i + j) % 3])); } } };
  KIT.nthaonguyen4 = {
    make(v, J, g) {
      prop(v, 'choi', g, 0, 0, 0, p => { pipe(p, 0, .5, 0, .05, 1.35, '#8d5bd6'); p.cyl(0, 0, 0, .34, .55, '#ffcf4a', { r2: .1, seg: 8, top: '#e0a52e', open: 1 }); p.cyl(0, .38, 0, .19, .09, '#ff5d7a', { seg: 8, r2: .16, open: 1 }); });
      prop(v, 'co', g, 0, 0, 0, p => { pipe(p, 0, -.2, 0, .035, .85, TR, { seg: 5 }); p.box(.2, .32, 0, .4, .32, .04, '#4fc36a'); });
      prop(v, 'coc', g, 0, 0, 0, p => { p.cyl(0, 0, 0, .11, .3, '#7cd3f7', { r2: .19, seg: 8, open: 1 }); p.cyl(0, 0, 0, .1, .03, '#4aa8d8', { seg: 8 }); });
      prop(v, 'cau', g, 0, 0, 0, p => { ball(p, 0, 0, 0, .62, '#a5662f', 8, 5); vayCau(p, 0, .6, 4, PI, 2.6, .52); }); an(v.do2.cau);
      prop(v, 'duoi', g, 0, .55, -.3, p => { for (let i = 0; i < 4; i++) { const y = -.12 - i * .065, z = -.2 - i * .3, r = .33 - i * .065; ball(p, 0, y, z, r, '#a5662f', 5, 3, { sz: 1.3, sy: .7 }); for (const s of [-1, 0, 1]) vay(p, s * r * .72, y + r * .5 - abs(s) * .07, z - .02, .3 - i * .035, PI + s * -.6, -1.15, VAY[(i + s + 1) % 3]); } });
    },
    carry(v, anim, t, D, J, g) {
      an(D.co, D.coc, D.cau); for (const k of ['body', 'head', 'armL', 'armR', 'legL', 'legR']) J[k].visible = true; D.duoi.visible = true; D.duoi.rotation.set(0, sin(t * (anim === 'walk' ? 8 : 1.6)) * .28, 0);
      put(D.choi, -.62, .42, -.05, 0, .3, .12); D.choi.position.y = anim === 'walk' ? .5 : .02; reach(v, -1, -.7, anim === 'walk' ? 1.36 : .98, .06); if (anim === 'walk') { D.choi.rotation.z = .25; }
    },
  };
  const dayMoi = (v, t) => {                                            // phất cờ cho đàn mối đi, giơ tay chặn
    const J = v.J, D = v.do2, c = t % 6; put(D.choi, .75, .02, -.3, 0, 0, -.12); if (c < 3.6) { const s = sin(t * 5); put(D.co, -.62 + s * .22, 1.62, .42, 0, 0, -s * .7); reach(v, -1, -.62 + s * .16, 1.5, .4); J.armL.rotation.set(-1.0 + s * .5, 0, .35); J.head.rotation.y = s * .25; } else { put(D.co, -.6, .95, .4, 0, 0, .1); reach(v, -1, -.6, .9, .36); J.armL.rotation.set(-1.75, 0, .15); J.head.rotation.x = -.05; J.head.rotation.y = 0; v.g.position.y = max(0, sin((c - 3.6) * 9)) * (c < 4.3 ? .1 : 0); }
  };
  const quetLa = (v, t) => { const J = v.J, D = v.do2, s = sin(t * 4.2), x = s * .42; put(D.choi, x, .04 + abs(cos(t * 4.2)) * .03, .72, -.24, 0, -s * .2); const a = -.24; reach(v, -1, x * .72 - .08, 1.0, .5); reach(v, 1, x * .55 + .1, 1.38, .4); J.body.rotation.y = s * .16; J.head.rotation.y = s * .2; J.head.rotation.x = .2; J.legL.rotation.x = -.12; J.legR.rotation.x = .12; };
  const cuonTron = (v, t) => {                                          // giật mình, cuộn thành quả bóng vảy, lăn một vòng rồi bung ra
    const J = v.J, D = v.do2, g = v.g, c = t % 8; if (c < 2.2) { const k = ease((c - 1.5) * 4); J.armL.rotation.z = .18 + k * 2; J.armR.rotation.z = -.18 - k * 2; J.armR.scale.y = 1; put(D.choi, -.85, .02, -.3, 0, 0, .1); g.position.y = k * sin(min(1, (c - 1.5) / .7) * PI) * .35; J.head.rotation.y = (1 - k) * sin(t * 3) * .3; return; }
    if (c > 7.2) { const k = (c - 7.2) / .8; J.armL.rotation.z = 2.5; J.armR.rotation.z = -2.5; put(D.choi, -.85, .02, -.3, 0, 0, .1); g.position.y = sin(k * PI) * .3; return; }
    for (const k of ['body', 'head', 'armL', 'armR', 'legL', 'legR']) J[k].visible = false; D.duoi.visible = false; put(D.choi, -.85, .02, -.3, 0, 0, .1); const u = (c - 2.2) / 5, e = ease((u - .08) / .84), a = e * 2 * PI, s = min(1, (c - 2.2) * 5, (7.2 - c) * 5);
    D.cau.visible = true; D.cau.position.set(sin(a) * .95, .64, .95 - cos(a) * .95); D.cau.rotation.order = 'YXZ'; D.cau.rotation.set(e * 11, a + PI / 2, 0); D.cau.scale.setScalar(.75 + .25 * s);
  };
  const ngheMoi = (v, t) => { const J = v.J, D = v.do2, c = sin(t * .9); put(D.choi, .8, .02, -.35, 0, 0, -.12); v.g.rotation.x = .16; put(D.coc, -.34, 1.85, .5, PI / 2, 0, 0); reach(v, -1, -.42, 1.8, .52); J.head.rotation.y = .55; J.head.rotation.z = -.16 + c * .05; reach(v, 1, .28, 1.5, .78 + c * .04); J.legL.rotation.x = max(0, sin(t * 2.4)) * .3; };
  C.npc({ id: 'nthaonguyen4', name: 'Bạn Tê Tê Tròn Vo', block: 'thaonguyen', at: [37, -8.5], face: PI, areas: ['kh', 'phonics'], face2: '🐜',
    viec: [{ at: [37, -8.5], face: PI, anim: dayMoi, s: 14, bong: '🚦' }, { at: [39.1, -14.9], face: -2.5, anim: ngheMoi, s: 11, bong: '👂' }, { at: [52.6, 9.8], face: .2, anim: cuonTron, s: 16, bong: '🏐' }, { at: [47.6, 19.6], face: .2, anim: quetLa, s: 13, bong: '🍂' }],
    hello: ['Chào cậu! Tớ nhát lắm, giật mình là tớ cuộn tròn.', 'Vảy của tớ cứng như áo giáp. Cậu gõ thử xem!', 'Tớ phất cờ dẹp đường cho đàn mối tha lá về nhà.', 'Cây bao báp trữ nước trong thân nên béo tròn thế đấy.', 'Chú Linh Cẩu cười một cái, tớ lăn đi ba vòng!'],
    helloEn: [EN('Hi! I am a pangolin!'), EN('Boo! Now I am a ball!'), EN('Stop! Let the bugs walk.'), EN('My scales are very hard.')],
    look: { kind: 'duck', color: BUNG, top: '#5fb95f', bottom: '#4a9a52', sleeve: '#ffd23f', shoes: '#ff8a5c', s: .88,
      extraHead(p) {
        ball(p, 0, .6, -.06, .635, '#a5662f', 8, 4, { sy: .96, sz: .94 }); ball(p, 0, .5, .16, .52, BUNG, 9, 5, { sy: .92, sz: .92 }); vayCau(p, .6, .62, 4, 1.95, 1.75, .42);
        p.cyl(0, .41, .5, .3, .52, BUNG, { r2: .12, rx: PI / 2 + .1, seg: 8, open: 1 }); ball(p, 0, .36, 1.02, .14, '#5b4038', 6, 4); mieng(p, .28, .86, .1);
        for (const s of [-1, 1]) { ball(p, s * .25, .62, .6, .1, INK, 6, 4); ball(p, s * .22, .66, .685, .036, TR, 3, 2); ball(p, s * .38, .42, .52, .1, '#ff9fb2', 6, 3, { sz: .5 }); ball(p, s * .56, .56, .12, .13, BUNG, 5, 3, { sz: .5 }); }
      },
      extraBody(p) {
        p.at(0, 0, 0, 0, q => { for (let j = 0; j < 4; j++) for (let i = 0; i < 5 - (j % 2); i++) { const a = PI + (i - (4 - (j % 2)) / 2) * .48; q.at(0, 0, 0, a, k => vay(k, 0, 1.25 - j * .2, .47 + j * .035, .34, 0, -.16, VAY[(i + j) % 3])); } });
        for (const s of [-1, 1]) { p.box(s * .24, .98, .4, .1, .5, .05, '#ffd23f', { rx: -.14 }); } p.box(0, .66, .5, .4, .28, .05, '#4a9a52', { rx: -.12 }); sao(p, 0, .8, .54, .1, '#ff5d7a');
        ball(p, 0, 1.24, .46, .075, '#e9eef5', 4, 3); pipe(p, 0, 1.24, .5, .035, .14, '#e9eef5', { rx: PI / 2, seg: 5 }); 
      } } });
})();


// Bác Voi Xình Xịch, trưởng ga: voi con màu tím phấn, mũ kê pi đỏ, áo hai hàng cúc, vòi phất cờ xanh, đồng hồ quả quýt
(function () {
  const PI = Math.PI, FUR = '#c9b8ec', PINK = '#ffb3cd', NAVY = '#34487f', RED = '#ee4b40', GOLD = '#ffcf3f', CREAM = '#fff6e2', INK = '#2b2140';
  G.CITY.npc({ id: 'ntrain', name: 'Bác Voi Xình Xịch', block: 'train', at: [-13.4, 4.2], face: .6, areas: ['so', 'toan'], face2: '🐘',
    hello: ['Xình xịch! Chào con, tàu sắp chạy rồi!', 'Con đếm toa tàu giúp bác nhé?', 'Tu tu! Mời con lên tàu đi chơi!'],
    look: { kind: 'elephant', color: FUR, top: NAVY, bottom: NAVY, sleeve: NAVY, shoes: INK, s: 1.08,
      extraHead(p) {
        for (const s of [-1, 1]) {
          p.ball(s * .84, .54, -.08, .52, FUR, { seg: 14, sz: .22, sy: 1.05, rz: s * .15 }); p.ball(s * .9, .52, .05, .37, PINK, { seg: 14, sz: .2, sy: 1.05, rz: s * .15 });   // tai to
          p.ball(s * .23, .79, .55, .09, '#8f7cc4', { seg: 7, sy: .3, sz: .5, rz: -s * .1 });                                                               // lông mày
        }
        // vòi cong sang bên, phất cờ xanh cho tàu chạy
        [[.09, -.11, .8, .125], [.23, -.12, .87, .12], [.37, -.07, .9, .12], [.49, .03, .9, .12], [.55, .15, .88, .125]].forEach(([x, y, z, r]) => p.ball(x, y, z, r, FUR, { seg: 8 }));
        p.cyl(.52, -.05, .9, .03, 1.05, '#b9774a', { seg: 6, rz: -.18 }); p.ball(.71, 1, .9, .05, GOLD, { seg: 6 }); p.box(.92, .55, .9, .5, .38, .04, '#4fc466', { rz: -.18 }); p.ball(.96, .74, .92, .1, CREAM, { seg: 8, sz: .3 });
        // mũ kê pi
        p.cyl(0, .9, -.04, .53, .24, NAVY, { seg: 18 }); p.cyl(0, .95, -.04, .55, .1, GOLD, { seg: 18 }); p.cyl(0, 1.12, -.04, .53, .2, RED, { seg: 18, r2: .7 }); p.cyl(0, 1.32, -.04, .7, .07, RED, { seg: 18, r2: .62 });
        p.cyl(0, .9, .22, .47, .06, INK, { seg: 16 }); p.cyl(0, 1.12, .62, .17, .05, GOLD, { rx: PI / 2, seg: 14 }); p.sign(0, 1, .69, '🚂', { w: .24, h: .24, bg: 'none', board: false });
      },
      extraBody(p) {
        p.cyl(0, .4, 0, .62, .5, NAVY, { r2: .5, seg: 16 }); p.cyl(0, .38, 0, .64, .08, GOLD, { seg: 16 }); p.cyl(0, .82, 0, .53, .12, RED, { seg: 16, r2: .51 }); p.box(0, .8, .5, .2, .17, .07, GOLD);
        p.cyl(0, 1.4, 0, .43, .14, CREAM, { seg: 14, r2: .4 }); for (const s of [-1, 1]) { p.cone(s * .13, 1.4, .42, .11, .2, RED, { seg: 6, rz: s * PI / 2 }); p.ball(s * .46, 1.5, 0, .17, GOLD, { seg: 8, sy: .45 }); for (let i = 0; i < 2; i++) p.ball(s * .22, 1.02 + i * .19, .45 - i * .045, .05, GOLD, { seg: 6 }); } p.ball(0, 1.4, .46, .07, GOLD, { seg: 6 });
        p.cyl(.3, .58, .52, .13, .06, GOLD, { rx: PI / 2, seg: 14 }); p.cyl(.3, .58, .57, .1, .03, '#ffffff', { rx: PI / 2, seg: 14 }); p.box(.3, .58, .61, .02, .07, .01, INK); p.box(.32, .57, .61, .06, .02, .01, INK);   // đồng hồ quả quýt
        // gậy hiệu lệnh giắt sau lưng, đuôi
        p.cyl(.28, .55, -.52, .045, 1.05, '#b9774a', { seg: 6, rz: -.5 }); p.cyl(.92, 1.68, -.55, .3, .07, RED, { rx: PI / 2, seg: 16 }); p.cyl(.92, 1.68, -.57, .2, .11, CREAM, { rx: PI / 2, seg: 14 });
        p.cyl(0, .42, -.86, .045, .5, FUR, { seg: 6, rx: .9 }); p.ball(0, .4, -.88, .1, '#8f7cc4', { seg: 7, sy: 1.3 });
      } } });
})();

