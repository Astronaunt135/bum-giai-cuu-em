// Người dân khu Thư Viện: Nhím Mơ (vừa đi vừa đọc), Chú Cú Thủ Thư (đi khắp nơi nhắc nói khẽ), Lạc Đà Hỏi Hoài (cái gì cũng hỏi vì sao)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  // gai hoặc que từ điểm a chỉ theo hướng d, dài L
  const spike = (p, x, y, z, dx, dy, dz, r, L, c, seg = 5) => { const n = Math.hypot(dx, dy, dz) || 1; p.cone(x, y, z, r, L, c, { seg, rz: -Math.asin(dx / n), rx: Math.atan2(dz, dy) }); };
  const rod = (p, a, b, r, c, seg = 6) => { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d); p.cyl(a[0], a[1], a[2], r, L, c, { seg, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const S = ['#5f3d2a', '#8f6343'];                                         // hai màu gai
  // đưa bàn tay (s = 1 tay trái, -1 tay phải) tới điểm x, y, z trước người; q: góc người đang xoay
  const tay = (J, s, x, y, z, q = 0) => {
    const dx = x * cos(q) + z * sin(q) - s * .46, dy = y - 1.42, dz = z * cos(q) - x * sin(q), n = Math.hypot(dx, dy, dz) || 1, a = s > 0 ? J.armL : J.armR;
    a.rotation.z = Math.asin(dx / n); a.rotation.x = Math.atan2(-dz, -dy);
  };
  const dau = (J, x, y, z = 0) => { J.head.rotation.x = x; J.head.rotation.y = y; J.head.rotation.z = z; };

  // ---------- Nhím Mơ: giá đọc sách đeo ở cổ nên đi đâu cũng đọc được, gai cài đầy dải đánh dấu trang
  const lat = t => { const u = (t % 3.4) / 3.4; return u < .78 ? 0 : sin((u - .78) / .22 * PI); };          // thỉnh thoảng lật một trang
  const docSach = (v, t) => { const J = v.J, u = lat(t); tay(J, 1, .45, 1.1, .74); tay(J, -1, -.45 + u * .55, 1.1 + u * .25, .74); dau(J, .2, sin(t * 1.9) * .16); };
  C.npc({
    id: 'nlibrary1', name: 'Bạn Nhím Mơ', block: 'library', at: [-11.9, 9.4], face: .5, areas: ['tv'], face2: '🦔',
    look: {
      kind: 'duck', color: '#f3d3a4', top: '#ff9f55', bottom: '#5b7fc4', sleeve: '#ff9f55', shoes: '#e8505f', s: .92,   // kind duck: đầu trơn, mỏ nằm gọn trong mõm nhím
      extraBody(p) {
        p.ball(0, 1.0, -.2, .5, '#7a5238', { seg: 7, sy: 1.12, sz: .85 });
        for (let r = 0; r < 3; r++) { const n = r % 2 ? 5 : 4; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2.3, e = -.4 + r * .5, x = sin(a) * cos(e), y = sin(e), z = -cos(a) * cos(e); spike(p, x * .4, 1 + y * .45, -.2 + z * .34, x, y + .25, z, .13, .42, S[(i + r) % 2], 3); } }
        // giá đọc sách đeo cổ và quyển truyện đang mở: bìa quay ra ngoài, trang quay về phía bạn Nhím
        for (const s of [-1, 1]) rod(p, [s * .3, 1.44, .2], [s * .36, 1.02, .62], .03, '#6b4a9e', 4);
        p.box(0, .86, .68, .98, .1, .34, '#c98a4b');
        for (const s of [-1, 1]) { p.box(s * .23, .95, .66, .48, .6, .05, '#1fa39a', { rx: .8 }); p.box(s * .22, .99, .62, .42, .54, .07, '#fffaf0', { rx: .8, flat: 1 }); for (let i = 0; i < 2; i++) p.box(s * .22, 1.12 + i * .15, .69 + i * .154, .3, .05, .055, i ? '#8fa0c4' : '#ff7aa2', { rx: .8, flat: 1 }); p.sign(s * .23, 1.02, .77, s < 0 ? '⭐' : '🐢', { w: .34, h: .34, bg: 'none', board: false, rx: .8 }); }
        p.box(0, .94, .68, .07, .62, .06, '#ffd23f', { rx: .8 });
      },
      extraHead(p) {
        const y = .56, F = '#f3d3a4', M = ['#ff5d7a', '#ffd23f', '#38b6e8', '#6fcf5f'];
        p.ball(0, y + .03, -.13, .66, '#7a5238', { seg: 11, sy: .97 });
        for (let r = 0; r < 4; r++) { const n = [6, 8, 7, 5][r], e = -.3 + r * .46, w = r > 1 ? 3.7 : 3.1; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * w, x = sin(a) * cos(e), h = sin(e), z = -cos(a) * cos(e); spike(p, x * .58, y + .03 + h * .56, -.13 + z * .58, x, h + .12, z, .15, .46, S[(i + r) % 2], 3); } }
        // dải đánh dấu trang cài trên gai, quả mơ và chiếc lá rơi trúng đầu
        [[-.72, .95, -.5], [.75, .8, -.45], [-.35, 1.3, -.62], [.42, 1.28, -.6]].forEach(([a, b, c], i) => p.box(a, b - .1, c, .16, .44, .04, M[i], { rz: (i % 2 ? -1 : 1) * .25, ry: i % 2 ? .6 : -.6 }));
        p.ball(.12, y + .86, -.05, .2, '#ffb02e', { seg: 7 }); p.box(.25, y + 1.03, -.05, .24, .03, .13, '#5bbf50', { rz: .5 });
        // mõm nhọn, mũi đen, hai tai nhỏ
        p.ball(0, y - .11, .6, .24, '#ffe6c4', { seg: 8, sy: .85, sz: 1.6 }); p.ball(0, y - .06, .97, .1, '#2b2140', { seg: 5 });
        for (const s of [-1, 1]) { p.ball(s * .47, y + .4, .16, .2, F, { seg: 5, sz: .55 }); p.cyl(s * .47, y + .4, .2, .11, .09, '#ff9fb2', { seg: 5, rx: PI / 2 }); }
      },
    },
    viec: [
      { at: [-11.9, 9.4], face: .7, s: 16, bong: '📖', anim: docSach },
      { at: [-8.9, -3.4], face: 1.9, s: 12, bong: '🌼', anim: (v, t) => { const J = v.J, u = .5 + .5 * sin(t * 1.5); tay(J, 1, .45, 1.1, .74); tay(J, -1, -.45, 1.1, .74); dau(J, .3 - u * .42, .12 + sin(t * .7) * .1, -.1); } },          // cúi hít hương bồn hoa dưới cửa sổ rồi ngẩng lên mơ màng
      { at: [11.2, -9.2], face: .5, s: 16, bong: '💡', anim: docSach },                                                                                                                       // ngồi ké ánh đèn đọc sách to
      { at: [-12.6, 13], face: 1, s: 12, bong: '🤣', anim: (v, t) => { const J = v.J, u = abs(sin(t * 7)); tay(J, 1, .45, 1.1, .74); tay(J, -1, -.2, 1.42 + u * .06, .66); dau(J, -.16 + u * .1, sin(t * 1.1) * .15, sin(t * 3.5) * .08); v.g.position.y = u * .06; } },   // đọc tới đoạn buồn cười
    ],
    hello: ['Đợi tớ đọc nốt trang này nhé! Ơ, hết cả quyển rồi.', 'Hôm qua tớ mải đọc sách, chào nhầm cái cột đèn.', 'Gai của tớ dùng để cài đánh dấu trang, tiện lắm!', 'Chú Cú dặn đi phải nhìn đường. Tớ quên mất tiêu!', 'Lạc Đà hỏi vì sao gai tớ nhọn. Tớ đang tìm trong sách.'],
    helloEn: [EN('I love my book!'), EN('Read with me!'), EN('Oops! I bumped into a tree!'), EN('Look! So many books!')],
  });

  // ---------- Chú Cú Thủ Thư: kính tròn to, giá sách đeo lưng, biển "suỵt" cắm cao
  const N1 = '#9a6a42', N2 = '#7a5030', CREAM = '#ffeccb';
  C.npc({
    id: 'nlibrary2', name: 'Chú Cú Thủ Thư', block: 'library', at: [12.4, 9.6], face: PI / 2, areas: ['tv', 'en'], face2: '🦉',
    look: {
      kind: 'duck', color: N1, top: '#2f6f63', bottom: N2, sleeve: N1, shoes: '#ff9f43', s: 1.12,
      extraBody(p) {
        // ngực lông vũ, áo gi lê, nơ, cánh, đuôi
        p.ball(0, 1.0, .2, .36, CREAM, { seg: 8, sy: 1.15, sz: .8 }); for (const [x, y] of [[-.1, 1.12], [.1, 1.12], [-.18, .96], [0, .96], [.18, .96]]) p.cone(x, y, .475 - abs(x) * .3, .07, .12, '#d9a066', { seg: 3, rx: PI });
        for (const s of [-1, 1]) { p.cone(s * .19, 1.38, .46, .14, .22, '#e8404f', { seg: 4, rz: s * PI / 2 }); p.ball(s * .53, .98, -.1, .27, N2, { seg: 7, sy: 1.75, sz: .6 }); for (let i = 0; i < 2; i++) p.cone(s * (.58 - i * .14), .7 - i * .05, -.12 - i * .08, .13, .36, i % 2 ? N1 : N2, { seg: 4, rx: PI }); }
        p.box(0, 1.32, .47, .13, .13, .1, '#ffd23f'); for (const s of [-1, 0, 1]) p.box(s * .16, .2, -.5, .17, .5, .07, s ? N1 : N2, { rx: .5, rz: s * .15 });
        // giá sách đeo lưng
        const W = '#c98a4b'; p.box(0, .66, -.72, 1.06, .09, .46, W); p.box(0, 1.16, -.72, 1.06, .07, .46, W); p.box(0, .7, -.93, 1.06, .95, .05, '#a86f3a'); for (const s of [-1, 1]) { p.box(s * .52, .66, -.72, .08, 1.02, .46, W); p.box(s * .26, 1.42, -.2, .12, .06, .75, '#a86f3a'); }
        for (let i = 0; i < 4; i++) { p.box(-.35 + i * .235, .75, -.72, .2, .33 + (i % 2) * .05, .36, ['#ff6b57', '#54b6e8', '#ffc23f', '#7ccf5f'][i]); p.box(-.35 + i * .235, 1.23, -.72, .2, .36 + ((i * 2) % 3) * .08, .36, ['#9a86f0', '#ffc23f', '#ff6b57', '#54b6e8'][i]); }
        ['📕', '⭐', '📘'].forEach((c, i) => p.sign(-.32 + i * .32, .95, -.965, c, { w: .34, h: .34, bg: 'none', board: false, ry: PI }));
        // biển nhắc nói khẽ
        p.cyl(.6, .7, -.6, .045, 1.55, '#ffd23f', { seg: 4 }); p.cyl(.88, 2.42, -.65, .42, .08, '#e8404f', { seg: 14, rx: PI / 2 }); p.cyl(.88, 2.42, -.67, .35, .12, '#fffaf0', { seg: 14, rx: PI / 2, flat: 1 });
        p.sign(.88, 2.13, -.54, '🤫', { w: .58, h: .58, bg: 'none', board: false }); p.sign(.88, 2.13, -.68, '🤫', { w: .58, h: .58, bg: 'none', board: false, ry: PI });
      },
      extraHead(p) {
        const y = .56, T = p.T, coin = (x, a, z, r, c, n) => p.raw(new T.CircleGeometry(1, n), x, a, z, r, r, 1, c, { flat: 1 });
        for (const s of [-1, 1]) {
          p.cyl(s * .25, y + .05, .36, .31, .22, '#27a39a', { seg: 14, rx: PI / 2 }); coin(s * .25, y + .05, .584, .255, CREAM, 14); coin(s * .225, y + .05, .588, .165, '#ffcf3f', 12);      // kính tròn, mặt đĩa, mắt vàng
          p.box(s * .55, y + .06, .3, .05, .06, .5, '#27a39a', { ry: -s * .1 });
          p.cone(s * .4, y + .4, .02, .19, .55, N2, { seg: 5, rz: -s * .42 }); p.cone(s * .4, y + .42, .1, .1, .36, CREAM, { seg: 4, rz: -s * .42 });                                 // chỏm tai
          p.box(s * .28, y + .37, .54, .36, .08, .14, N2, { rz: -s * .16 });                                                                                                         // lông mày rậm, đuôi mày xuôi cho hiền
        }
        p.box(0, y + .1, .56, .1, .06, .06, '#27a39a'); p.cone(0, y - .02, .74, .17, .36, '#ffa62e', { seg: 7, rx: PI - .22 }); p.cone(0, y + .34, .5, .14, .28, N2, { seg: 4, rx: PI - .35 });
      },
    },
    viec: [
      { at: [12.3, 9.6], face: PI / 2, s: 16, bong: '📚', anim: (v, t) => { const J = v.J, u = .5 + .5 * sin(t * 1.7), w = .5 + .5 * sin(t * 1.7 + 1.6); tay(J, -1, -.3, .95 + u * .65, .5 + w * .35); tay(J, 1, .3, 1.6 - u * .65, .5 + w * .35); dau(J, .16 - u * .14, (u - .5) * .5); } },          // xếp sách lên xe đẩy
      { at: [-12.4, -5.2], face: 2.5, s: 13, bong: '🤫', anim: (v, t) => { const J = v.J, u = sin(t * 2.2); tay(J, -1, 0, 2.0, 1.0); tay(J, 1, .55, 1.0 + u * .1, .5); dau(J, .14 + u * .04, -.08, .08); v.g.position.y = .05 + .05 * sin(t * 1.4); } },                                  // kiễng chân, suỵt cho mèo ngủ
      { at: [2.3, -2.9], face: -.2, s: 13, bong: '🥱', anim: (v, t) => { const J = v.J, u = Math.max(0, sin(t * .9)), k = u * u; tay(J, 1, .5 + k * .35, 1.05 + k * 1.1, .5 - k * .3); tay(J, -1, -.3 + k * .2, 1 + k * .66, .55 + k * .28); dau(J, .22 - k * .45, 0, sin(t * .45) * .14); } },   // gác cửa, gật gù rồi vươn vai ngáp
      { at: [11.9, 5.2], face: 1.9, s: 14, bong: '🧐', anim: (v, t) => { const J = v.J, u = sin(t * 2.6); tay(J, -1, -.62, 1.95, .5); tay(J, 1, .3 + u * .22, 1.02, .8); dau(J, .24, sin(t * .8) * .22); } },                                                                                     // đẩy gọng kính, lướt tay đếm chồng sách
    ],
    hello: ['Suỵt! Nói khẽ thôi, kẻo mèo trên giá sách thức giấc.', 'Hú hu! Ấy chết, chú lỡ kêu to quá. Suỵt!', 'Chú tìm cái kính cả buổi. Hoá ra đang đeo trên mũi!', 'Nhím Mơ vừa đi vừa đọc, lạc sang tận tiệm bánh rồi.', 'Lạc Đà hỏi chú trăm câu. Chú mới trả lời được ba!'],
    helloEn: [EN('Shh! The cat is sleeping.'), EN('Hoo hoo! Hello!'), EN('Where are my glasses?'), EN("Let's whisper!")],
  });

  // ---------- Bạn Lạc Đà Hỏi Hoài: hai bướu, kính lúp to đeo cổ, dấu hỏi nhún trên mũ
  const D1 = '#e2ae68', D2 = '#c98d47', D3 = '#8a5a30';
  const soi = (v, t, x, y) => { const J = v.J, q = sin(t * 1.1) * .32; J.body.rotation.y = q; tay(J, -1, -.02, .92, .74, q); tay(J, 1, .2, .98, .76, q); dau(J, x, q * 1.1 + y, sin(t * .8) * .16); };
  C.npc({
    id: 'nlibrary3', name: 'Bạn Lạc Đà Hỏi Hoài', block: 'library', at: [6.4, -1.4], face: 2.4, areas: ['kh', 'kn'], face2: '🐫',
    look: {
      kind: 'duck', color: D1, top: '#4a8fe0', bottom: '#f4574f', sleeve: D1, shoes: D3, s: .88,                        // kind duck: đầu trơn, mỏ nằm gọn trong mõm dài
      extraBody(p) {
        p.cyl(0, .98, 0, .475, .13, '#fffaf0', { r2: .45, seg: 12 }); p.cyl(0, 1.3, 0, .42, .24, D2, { seg: 8, r2: .36 });
        // hai bướu, thảm tua rua, đuôi
        p.ball(0, 1.34, -.56, .46, D1, { seg: 8, sy: 1.1 }); p.ball(0, .66, -.52, .37, D1, { seg: 7 }); p.ball(0, 1.76, -.7, .19, D3, { seg: 5, sy: .8 }); p.ball(0, .84, -.86, .14, D3, { seg: 5, sy: .8 });
        p.box(0, 1.02, -.8, .84, .1, .34, '#f4574f', { rx: -.3 }); for (let i = 0; i < 3; i++) p.box(-.32 + i * .32, .86, -.99, .1, .16, .06, '#ffd23f');
        rod(p, [0, .5, -.75], [.08, .16, -1.0], .05, D2, 4); p.box(.09, .02, -1.02, .15, .2, .15, D3, { rz: .2 });
        // kính lúp to đeo dây
        for (const s of [-1, 1]) rod(p, [s * .27, 1.44, .3], [.04, 1.0, .74], .03, '#e8404f', 3);
        rod(p, [-.14, .7, .72], [.17, 1.06, .78], .08, '#6b5bd2', 5); p.cyl(.4, 1.3, .77, .39, .07, '#ffb52e', { seg: 14, rx: PI / 2 }); p.cyl(.4, 1.3, .765, .31, .09, '#c9f0ff', { seg: 14, rx: PI / 2, flat: 1 }); p.box(.32, 1.32, .85, .08, .22, .012, '#ffffff', { rz: -.6, flat: 1 });
      },
      extraHead(p) {
        const y = .56;
        p.ball(0, y - .17, .64, .29, '#f6dcae', { seg: 9, sy: .85, sz: 1.5 });                                                            // mõm dài, môi
        for (const s of [-1, 1]) {
          p.box(s * .1, y - .1, 1.0, .06, .05, .06, D3); p.box(s * .24, y + .14, .5, .25, .05, .18, D2, { rz: -s * .3 }); p.box(s * .33, y + .1, .56, .14, .035, .1, D3, { rz: s * .35 }); p.box(s * .07, y - .285, .985, .16, .04, .07, '#a8434f', { rz: s * .4 });   // lỗ mũi, mí mắt lim dim, hàng mi
          p.ball(s * .66, y + .32, 0, .13, D2, { seg: 5, sy: 1.8, sz: .6, rz: -s * 1.05 });
        }
        for (let i = -1; i < 2; i++) p.ball(i * .17, y + .57 - abs(i) * .05, .2, .17, D3, { seg: 5 });                                                                                         // tóc xoăn
        p.cyl(0, y + .58, -.1, .38, .07, '#ffd23f', { seg: 8 }); p.cyl(0, y + .62, -.1, .31, .2, '#4a8fe0', { seg: 8, r2: .25 }); p.cyl(0, y + .8, -.1, .03, .28, '#8d99ad', { seg: 3 }); p.cyl(0, y + .9, -.1, .09, .05, '#8d99ad', { seg: 6 });
        p.sign(0, y + .9, -.05, '❓', { w: .78, h: .78, bg: 'none', board: false });
      },
    },
    viec: [
      { at: [6.4, -1.5], face: 2.4, s: 15, bong: '🔤', anim: (v, t) => soi(v, t, -.2, 0) },                               // rình chữ bay trên sách khổng lồ
      { at: [-11.9, -1.2], face: -2.05, s: 12, bong: '✏️', anim: (v, t) => { const J = v.J, u = sin(t * 2); tay(J, -1, -.3, 1.5 + u * .28, .75); tay(J, 1, .2, .98, .76); dau(J, -.16 - u * .1, sin(t * .6) * .15, .14); } },              // chỉ cốc bút chì khổng lồ
      { at: [12.6, 13], face: 1.1, s: 14, bong: '🐜', anim: (v, t) => { soi(v, t, .3, .1); } },                                                                                                                                                             // soi đàn kiến dưới gốc cây
      { at: [10.4, -13.2], face: 1.2, s: 12, bong: '🤔', anim: (v, t) => { const J = v.J; tay(J, -1, -.12 + sin(t * 5) * .05, 1.85, .8); tay(J, 1, .2, .98, .76); dau(J, -.18, sin(t * .7) * .3, .16); } },                                       // gãi cằm nghĩ: đèn này ai tắt
    ],
    hello: ['Vì sao cậu tên là cậu? À quên, tớ chào cậu trước đã!', 'Vì sao chữ bay được? Tớ rình từ sáng mà chưa biết.', 'Chú Cú bảo suỵt. Vì sao suỵt lại phải nói khẽ nhỉ?', 'Bướu của tớ đựng gì? Đựng toàn câu hỏi thôi, hi hi!', 'Nhím Mơ đọc nhiều thế. Vì sao sách không hết chữ nhỉ?'],
    helloEn: [EN('Why? Why? Why?'), EN('Hello! What is that?'), EN('Why is it so big?'), EN('I can see you!')],
  });
})();


// Chủ Chợ Trái Cây: cô mèo mướp đội nón lá, áo xanh vỏ dưa, tạp dề miếng dưa
(function () {
  const PI = Math.PI, RED = '#ff5a62', DARK = '#d9803a', INK = '#3a2233';
  G.CITY.npc({ id: 'nmarket', name: 'Cô Mèo Mướp', block: 'market', at: [3.2, -3.2], areas: ['toan', 'so'], face2: '🐱',
    hello: ['Meo! Chào con, chợ cô có trái cây tươi lắm!', 'Con đếm giỏi thì giúp cô bán hàng nhé!', 'Dưa hấu nhà cô vừa to vừa ngọt đó con!'],
    look: { kind: 'cat', color: '#ffc27a', top: '#3fa552', sleeve: '#8fd66a', shoes: '#ff5f5f', apron: '#fffaf0', s: 1.12,
      extraBody(p) {
        // váy xoè sọc vỏ dưa
        const T = p.T, n = 14; for (let i = 0; i < n; i++) p.raw(new T.CylinderGeometry(.5, .8, .54, 2, 1, true, Math.PI * 2 * i / n, Math.PI * 2 / n), 0, .62, 0, 1, 1, 1, i % 2 ? '#8fd66a' : '#3fa552');
        // tạp dề ôm theo váy, thêu miếng dưa
        const th = .5, up = Math.cos(th), back = Math.sin(th), on = (x, u, o) => [x, .37 + u * up + o * back, .74 - u * back + o * up];
        p.soft(...on(0, 0, 0), .84, .66, .12, '#fffaf0', { b: .05, rx: -th }); p.box(...on(0, .56, .05), .84, .06, .04, RED, { rx: -th, flat: 1 });
        const half = k => new T.CircleGeometry(k, 12, PI, PI);
        [[.29, '#2f8f45', 0], [.25, '#f4ffdc', .008], [.215, RED, .016]].forEach(([k, c, e]) => p.raw(half(k), ...on(0, .44, .068 + e), 1, 1, 1, c, { flat: 1, rx: -th })); for (const x of [-.1, 0, .1]) p.ball(...on(x, x ? .37 : .31, .09), .024, INK, { seg: 5, sy: 1.6, rx: -th });
        // khăn cổ, nơ tạp dề sau lưng
        p.ring(0, 1.49, 0, .38, .08, RED, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .22, .98, -.52, .2, '#fffaf0', { seg: 8, sy: .7, sz: .4, rz: s * .4 }); p.box(s * .16, .56, -.72, .13, .45, .05, '#fffaf0', { rz: s * .25, rx: .5 }); } p.ball(0, .98, -.56, .1, RED, { seg: 7 });
      },
      extraHead(p) {
        // vằn mướp trên trán, má
        for (const x of [-.17, 0, .17]) p.box(x, .78 - Math.abs(x) * .15, .575 - Math.abs(x) * .35, .075, .2, .05, DARK, { rx: -.42, flat: 1 });
        for (const s of [-1, 1]) { for (const k of [0, 1]) p.box(s * .525, .47 + k * .14, .3, .05, .055, .2, DARK, { ry: -s * .5, flat: 1 }); for (const k of [-1, 1]) p.box(s * .42, .37 + k * .05, .6, .34, .022, .022, '#fffaf0', { rz: s * k * .16, ry: s * .5, flat: 1 }); }
        // nón lá, tai mèo chui qua nón, quai hồng
        p.cone(0, 1.0, -.04, 1.02, .72, '#f3dc9a', { seg: 24, top: '#fff0c2' }); for (const [r, y] of [[1, 1.01], [.72, 1.21], [.4, 1.44]]) p.ring(0, y, -.04, r, .022, '#d9b45f', { rx: PI / 2, seg: 24 });
        for (const s of [-1, 1]) { p.cone(s * .46, 1.2, .02, .24, .52, '#ffc27a', { seg: 4, rz: -s * .3 }); p.cone(s * .47, 1.24, .1, .14, .34, '#ff9fb2', { seg: 4, rz: -s * .3 }); p.cyl(s * .64, .5, .04, .035, .54, RED, { seg: 5 }); }
        p.raw(new p.T.TorusGeometry(.64, .035, 5, 14, PI), 0, .54, .04, 1, 1, 1, RED, { rz: PI });
        // bông hoa cài nón
        p.ball(.28, 1.28, .62, .1, '#ff7aa2', { seg: 7 }); for (let i = 0; i < 5; i++) p.ball(.28 + Math.cos(i * 1.257) * .13, 1.28 + Math.sin(i * 1.257) * .13, .6, .08, '#ffffff', { seg: 6 }); p.ball(.28, 1.28, .68, .07, '#ffd23f', { seg: 6 });
      } } });
})();


// Người dân Chợ Trái Cây: Bác Dê gánh rau (hay khen, hay ăn vụng), Bé Chuột xách giỏ to hơn người (hay quên), Chú Trâu hiền kéo xe dưa
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#3a2233', sin = Math.sin, abs = Math.abs;
  // viên 20 mặt cho đồ nhỏ; que nối hai điểm; chuỗi que thuôn dần (sừng, đuôi)
  let gem = null; const bead = (p, x, y, z, r, c, o = {}) => p.raw(gem || (gem = (T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; })(p.T)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const rod = (p, a, b, r, r2, c, seg = 4) => { const d = a.map((v, i) => b[i] - v), L = Math.hypot(...d); return p.cyl(a[0], a[1], a[2], r, L, c, { r2, seg, open: 1, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const chain = (p, pts, r0, r1, col, seg = 6) => { const n = pts.length - 1, r = i => r0 + (r1 - r0) * i / n; for (let i = 0; i < n; i++) rod(p, pts[i], pts[i + 1], r(i), r(i + 1), typeof col === 'function' ? col(i) : col, seg); };
  const flip = (pts, s) => pts.map(([x, y, z]) => [x * s, y, z]);
  // hình phẳng nhìn về nam: đĩa tròn, miếng chữ nhật; đai hở quanh thân; dưa sọc bằng múi xen kẽ
  const dia = (p, x, y, z, r, c, o = {}) => p.raw(new p.T.CircleGeometry(1, o.seg || 6), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const tam = (p, x, y, z, w, h, c, o = {}) => p.raw(new p.T.PlaneGeometry(1, 1), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const dai = (p, x, y, z, r, r2, h, c, seg) => p.cyl(x, y, z, r, h, c, { r2, seg, open: 1 });
  const nam = (p, x, y, z, r, c, seg) => dia(p, x, y, z, r, c, { rx: -PI / 2, seg });
  const gore = (T, a, d, h) => { const g = new T.PlaneGeometry(1, 1, 1, h), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const f = a + d * (P.getX(i) + .5), t = PI * (.5 - P.getY(i)); P.setXYZ(i, -Math.cos(f) * sin(t), Math.cos(t), sin(f) * sin(t)); } g.setAttribute('normal', P.clone()); const id = [...g.index.array]; g.setIndex([...id.slice(3, id.length - 3)]); return g; };
  const melon = (p, x, y, z, r) => { for (let i = 0; i < 8; i++) p.raw(gore(p.T, i * PI / 4, PI / 4, 4), x, y, z, r, r, r, i % 2 ? '#8fd66a' : '#2f8f45'); };
  const carrot = (p, x, y, z, rz) => { p.cone(x, y, z, .1, .44, '#ff8a2b', { seg: 6, rx: PI, rz, open: 1 }); for (const k of [-.25, .25]) p.cone(x, y - .03, z, .07, .32, '#4fae4b', { seg: 3, rz: rz * .4 + k, open: 1 }); };

  // đồ cầm tay: vẽ một lần cho mỗi người, chỉ hiện khi đang làm đúng việc đó
  const em = (a, b, u) => { u = Math.max(0, Math.min(1, (u - a) / (b - a))); return u * u * (3 - 2 * u); };
  const cam = (v, to, ve) => { if (!v.cho) { const p = new C.Paint(); ve(p); v.cho = p.mesh(); v.J[to].add(v.cho); } v.cho.visible = true; v.choT = C.now || 0; return v.cho; };
  C.sys({ id: 'dan_market2', tick(now) { for (const id of ['nmarket1', 'nmarket3']) { const n = C.who(id); if (n && n.v.cho && now - n.v.choT > .12) n.v.cho.visible = false; } } });
  const caRot = p => { p.cone(0, .02, 0, .11, .47, '#ff8a2b', { seg: 6, rx: PI, open: 1 }); for (const k of [-.3, .3]) p.cone(0, -.02, 0, .08, .36, '#4fae4b', { seg: 3, rz: k, open: 1 }); };
  const buom = p => { for (const s of [-1, 1]) { dia(p, s * .1, .03, 0, .11, '#ffb52e', { rz: s * .4 }); } tam(p, 0, .02, .02, .04, .2, INK); };

  // ================= BÁC DÊ BÁN RAU =================
  C.npc({
    id: 'nmarket1', name: 'Bác Dê Bán Rau', block: 'market', at: [-10.1, -1.2], face: .3, areas: ['kh', 'tv'], face2: '🐐',
    hello: ['Be be! Rau bác tươi tới mức bác cứ muốn ăn thử!', 'Bắp cải nhà bác tròn xoe, đẹp trai y như bác!', 'Ủa, ai ăn mất cà rốt của bác? À, bác ăn!', 'Bé Chuột xách giỏ to quá, bác tưởng cái giỏ biết đi!', 'Quả dưa to trên nóc chợ, Chú Trâu đòi kéo về kìa!'],
    helloEn: [EN('Baa! My carrots are yummy!'), EN('Look! Big green cabbage!'), EN('Oops! I ate one!'), EN('Hello! Fresh veggies here!')],
    viec: [
      // rao hàng trước sạp cam: tay che miệng gọi, tay kia mời
      { at: [-10.1, -1.2], face: .3, s: 13, bong: '📣', anim: (v, t) => { const J = v.J; J.armL.rotation.x = -2.05; J.armL.rotation.z = -.3; J.armR.rotation.x = -1.15 + sin(t * 3) * .35; J.armR.rotation.z = -.35; J.head.rotation.y = sin(t * .9) * .45; J.head.rotation.x = -.12 + abs(sin(t * 4)) * .08; J.body.rotation.z = sin(t * 1.5) * .03; } },
      // nghỉ gánh cạnh ghế miếng dưa: vuốt râu gật gù
      { at: [12.1, 6.9], face: -.5, s: 12, bong: '😌', anim: (v, t) => { const J = v.J; J.armR.rotation.x = -1.5 + sin(t * 2.4) * .22; J.armR.rotation.z = .55; J.head.rotation.x = .04 + sin(t * 1.2) * .07; J.head.rotation.z = sin(t * .8) * .07; } },
      // ăn vụng cà rốt: ngó trước ngó sau rồi nhai
      { at: [-7, 16.4], face: 0, s: 14, bong: '🥕', anim: (v, t) => { const J = v.J, u = t % 7, k = em(2.2, 2.8, u) * (1 - em(6.4, 7, u)), n = k * sin(t * 11); J.head.rotation.y = u < 2.2 ? sin(u / 2.2 * PI * 2) * .75 : 0; J.head.rotation.x = n * .05; J.head.rotation.z = 0; J.armL.rotation.x = -.3 - 1.62 * k + n * .04; J.armL.rotation.z = .5 - .67 * k; const c = cam(v, 'armL', caRot); c.position.set(0, -.7, .1); c.rotation.z = -.51 * k; } },
      // cúi ngửi luống hoa
      { at: [-12.5, 11.5], face: -1.35, s: 11, bong: '🌷', anim: (v, t) => { const J = v.J; J.body.rotation.x = .1; J.head.rotation.x = .22 + sin(t * 5) * .05; J.armL.rotation.x = -.7; J.armR.rotation.x = -.7 + sin(t * 2) * .1; } }],
    look: { kind: 'pig', color: '#f6ead6', top: '#3d86c6', sleeve: '#3d86c6', bottom: '#2f3b57', shoes: '#7a4a2c', s: 1.1, tail: false,
      extraBody(p) {
        for (const y of [.95, 1.15, 1.35]) dia(p, 0, y, .5 - (y - .9) * .15, .045, '#fffaf0', { rx: -.15 });                          // cúc áo bà ba
        dai(p, 0, .8, 0, .515, .5, .1, '#8a5a34', 14); p.box(.22, .62, .47, .28, .26, .12, '#ff9f43'); tam(p, .22, .8, .535, .28, .05, '#d97a22');   // túi tiền
        bead(p, 0, .85, -.52, .17, '#f6ead6', { sy: 1.3 });                                                                          // đuôi ngắn
        // đòn gánh vắt qua vai, hai đầu trĩu xuống, hai thúng mây
        for (const s of [-1, 1]) {
          rod(p, [0, 1.5, -.38], [s * .75, 1.49, -.38], .075, .07, '#c08a45', 5); rod(p, [s * .75, 1.49, -.38], [s * 1.5, 1.4, -.38], .07, .05, '#c08a45', 5);
          const X = s * 1.32, Z = -.3;
          for (let i = 0; i < 3; i++) { const a = PI / 3 + i * PI * 2 / 3; rod(p, [X + Math.cos(a) * .52, .8, Z + sin(a) * .52], [X, 1.45, -.38], .02, .02, '#8a5a34', 3); }
          dai(p, X, .34, Z, .38, .56, .4, '#d99a55', 11); dai(p, X, .7, Z, .57, .6, .12, '#f3c587', 11); nam(p, X, .76, Z, .59, '#4f8f3d', 11);
        }
        // thúng bên trái bác: bắp cải, cà rốt
        bead(p, 1.3, .96, -.1, .31, '#8fd66a', { sy: .9 }); for (let i = 0; i < 3; i++) bead(p, 1.3 + sin(i * 2.09 + .9) * .24, .84, -.12 + Math.cos(i * 2.09 + .9) * .24, .2, '#5fb84f', { sy: .9 });
        carrot(p, 1.62, 1.16, -.3, .35); carrot(p, 1.0, 1.14, -.36, -.3); carrot(p, 1.3, 1.24, -.5, 0);
        // thúng bên phải: cà chua, bí ngô, hành lá
        for (const [x, z] of [[-1.55, .02], [-1.25, .08]]) bead(p, x, .9, z, .18, '#ff4f4a');
        for (let i = 0; i < 2; i++) bead(p, -1.1, .93, -.36, .26, i ? '#ffa53a' : '#ff8f22', { sy: .85, sz: .7, ry: .5 + i * PI / 2 }); rod(p, [-1.1, 1.1, -.36], [-1.06, 1.28, -.36], .04, .03, '#4d7a35', 3);
        for (let i = 0; i < 4; i++) rod(p, [-1.42 - i * .05, .74, -.5], [-1.5 - i * .1, 1.4 - (i % 2) * .1, -.62 + i * .04], .045, .015, i % 2 ? '#7ed06a' : '#3fa552', 3);
      },
      extraHead(p) {
        // mõm dài, mũi hồng, miệng cười, chòm râu
        p.ball(0, .4, .6, .27, '#fffaf0', { seg: 8, sy: .85, sz: 1.05 }); for (const s of [-1, 1]) dia(p, s * .08, .47, .885, .035, '#c4707c', { seg: 5 }); tam(p, 0, .345, .89, .13, .03, '#a8434f'); for (const s of [-1, 1]) tam(p, s * .095, .36, .878, .08, .03, '#a8434f', { rz: s * .6, ry: s * .3 });
        p.cone(0, .27, .68, .18, .6, '#ffffff', { seg: 6, rx: PI - .12, open: 1 }); for (const s of [-1, 1]) p.cone(s * .1, .27, .64, .1, .42, '#e6dccb', { seg: 4, rx: PI - .05, rz: s * .15, open: 1 });
        for (const s of [-1, 1]) bead(p, s * .8, .58, 0, .3, '#d9a878', { sy: .4, sz: .4, rz: -s * .35 });
        // nón lá, sừng cong ra sau chui qua nón
        p.cone(0, .95, -.05, 1, .66, '#f0d48c', { seg: 18, top: '#fff0c2', rx: -.1 }); for (const y of [.06, .3]) p.raw(new p.T.CylinderGeometry(1.01 - (y + .05) / .66, 1.01 - y / .66, .05, 18, 1, true), 0, .975 + y, -.05 - y * .1, 1.01, 1, 1.01, '#c99a4b', { rx: -.1, flat: 1 });
        for (const s of [-1, 1]) { chain(p, flip([[.27, 1.0, .12], [.36, 1.46, .05], [.5, 1.76, -.2], [.66, 1.8, -.52], [.78, 1.6, -.76]], s), .15, .04, i => i % 2 ? '#a5815c' : '#8a6644', 5); chain(p, flip([[.68, .97, .1], [.66, .48, .2], [.3, .0, .46]], s), .03, .03, '#3d86c6', 3); }
      } },
  });

  // ================= BÉ CHUỘT XÁCH GIỎ =================
  const tua = J => { J.armR.rotation.z = -.8; J.armR.rotation.x = -.15; };                                                        // tay phải luôn khoác quai giỏ
  C.npc({
    id: 'nmarket2', name: 'Bé Chuột Xách Giỏ', block: 'market', at: [-5, -4.2], face: -.75, areas: ['so', 'kn'], face2: '🐭',
    hello: ['Chít chít! Mẹ dặn mua ba thứ, tớ nhớ được hai!', 'Giỏ này to lắm, tớ ngồi vào trong còn ngủ được!', 'Suỵt! Mèo con đang ngủ trên thùng, mình đi rón rén nhé!', 'Bác Dê khen rau suốt, khen xong lại lén nhai một lá!', 'Tớ mỏi tay thì Chú Trâu cho giỏ đi nhờ xe!'],
    helloEn: [EN('Squeak! My basket is so big!'), EN('Shh! The kitty is sleeping!'), EN('I love bananas!'), EN('Can you see me?')],
    viec: [
      // canh mèo con ngủ trên thùng: ra dấu suỵt với người qua lại, chốc chốc ngoái nhìn mèo
      { at: [-5, -4.2], face: -.75, s: 12, bong: '🤫', anim: (v, t) => { const J = v.J; tua(J); J.armL.rotation.x = -1.95; J.armL.rotation.z = -.55; { const u = t % 6; J.head.rotation.y = .1 - em(2.6, 3.4, u) * (1 - em(5, 5.8, u)); } J.head.rotation.x = .06; v.g.position.y = abs(sin(t * 1.6)) * .05; } },
      // đếm đồ trong giỏ trước sạp chuối
      { at: [10.7, -1.3], face: -.1, s: 14, bong: '🍌', anim: (v, t) => { const J = v.J; tua(J); J.armL.rotation.x = -1.25 + abs(sin(t * 3)) * .25; J.armL.rotation.z = -.95; J.head.rotation.y = -.6; J.head.rotation.x = .05 + abs(sin(t * 3)) * .12; } },
      // mỏi tay, đứng cạnh ghế miếng dưa lau mồ hôi
      { at: [-12.4, 8.2], face: .5, s: 11, bong: '😮‍💨', anim: (v, t) => { const J = v.J; tua(J); J.armL.rotation.x = -2.55; J.armL.rotation.z = -.25 + sin(t * 3.5) * .22; J.head.rotation.x = -.05; J.head.rotation.z = .1 + sin(t * 1.4) * .05; J.body.scale.y = 1 + abs(sin(t * 3)) * .03; } },
      // nhún nhảy cho cao để nhìn qua đường
      { at: [8.3, 15.7], face: 0, s: 10, bong: '👀', anim: (v, t) => { const J = v.J; tua(J); v.g.position.y = abs(sin(t * 3.4)) * .4; J.armL.rotation.z = 2.5 + sin(t * 6.8) * .25; J.head.rotation.y = sin(t * 1.1) * .4; } }],
    look: { kind: 'mouse', color: '#a9b3c9', top: '#ffcf3f', sleeve: '#fffaf0', shoes: '#ff5f7a', s: .86, tail: false,
      extraBody(p) {
        // váy yếm chấm bi, đuôi hồng cong vút
        dai(p, 0, .48, 0, .76, .46, .5, '#ffcf3f', 14); dai(p, 0, .46, 0, .78, .77, .08, '#ff7aa2', 14); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9, y = .64 + (i % 2) * .14, r = .775 - (y - .48) * .6; dia(p, sin(a) * r, y, Math.cos(a) * r, .06, '#fffaf0', { ry: a, seg: 5 }); }
        dai(p, 0, 1.4, 0, .46, .38, .12, '#ff7aa2', 12);
        chain(p, [[0, .72, -.5], [.05, .55, -.95], [.18, .62, -1.3], [.28, .95, -1.5], [.2, 1.3, -1.48], [.05, 1.42, -1.3]], .08, .03, '#ff9fb2', 4);
        // cái giỏ khổng lồ khoác bên tay phải
        p.at(-1.52, .16, .1, 0, q => {
          dai(q, 0, 0, 0, .66, .88, .98, '#d9964f', 14); nam(q, 0, .9, 0, .86, '#8a5a34', 12); for (const [y, r] of [[.12, .69], [.5, .775]]) dai(q, 0, y, 0, r, r + .025, .12, '#f3c587', 14); dai(q, 0, .9, 0, .92, .95, .14, '#f3c587', 14); q.raw(new q.T.RingGeometry(.86, .95, 14, 1), 0, 1.04, 0, 1, 1, 1, '#ffdca8', { rx: -PI / 2, flat: 1 });
          q.raw(new q.T.TorusGeometry(1, .07, 4, 9, PI), 0, 1, 0, .89, 1.2, .89, '#b87c3f');                                       // quai
          // dưa, thơm, chuối, cam, bánh mì
          melon(q, -.34, 1.16, .3, .4);
          bead(q, .1, 1.34, -.3, .3, '#f2a93b', { sy: 1.45 }); for (let i = 0; i < 5; i++) q.cone(.1 + sin(i * 1.257) * .08, 1.68, -.3 + Math.cos(i * 1.257) * .08, .09, .48, '#3f9f4a', { seg: 3, open: 1, rz: -sin(i * 1.257) * .45, rx: Math.cos(i * 1.257) * .45 });
          for (let i = 0; i < 3; i++) q.raw(new q.T.TorusGeometry(1, .24, 3, 4, 2), .3 + i * .1, .86, .44 - i * .07, .42, .44, .4, i % 2 ? '#ffe14d' : '#ffd02e', { ry: .5, rz: .5 });
          bead(q, .02, 1.08, .6, .18, '#ff9a2e'); rod(q, [-.3, .9, -.35], [-.5, 1.85, -.5], .13, .11, '#e0a052', 6); bead(q, -.5, 1.85, -.5, .115, '#eec07c');
          // tờ giấy mẹ dặn kẹp ở thành giỏ
          tam(q, 0, .56, .85, .48, .62, '#ffffff', { rx: .22 }); for (const [y, c] of [[.74, '#ff5f5f'], [.57, '#ff9a2e'], [.4, '#57b356']]) { const z = .865 + (y - .56) * .22; dia(q, -.13, y, z, .065, c, { rx: .22 }); tam(q, .07, y, z, .2, .04, '#8a7f99', { rx: .22 }); }
        }, 1.12);
      },
      extraHead(p) {
        for (const s of [-1, 1]) { dia(p, s * .56, .99, .135, .2, '#ffb3c6', { seg: 9 }); for (const k of [-1, 1]) tam(p, s * .42, .42 + k * .05, .62, .4, .022, '#5b6478', { rz: s * k * .16, ry: s * .5 }); }
        bead(p, 0, .52, .7, .1, '#ff6f91'); for (const s of [-1, 1]) tam(p, s * .046, .24, .64, .082, .13, '#ffffff');               // mũi hồng, hai răng cửa
        for (const s of [-1, 1]) p.cone(.5 + s * .3, 1.28, .22, .17, .3, '#ff5f7a', { seg: 5, rz: s * PI / 2 }); bead(p, .5, 1.28, .26, .09, '#ffd23f');
      } },
  });

  // ================= CHÚ TRÂU KÉO XE =================
  const SK = '#747c90';
  C.npc({
    id: 'nmarket3', name: 'Chú Trâu Kéo Xe', block: 'market', at: [-12.3, 3.8], face: 0, areas: ['toan', 'kn'], face2: '🐃',
    hello: ['Ậm ò! Chú đi chậm thôi, mà chở gì cũng tới.', 'Xe đầy dưa thế này, chú kéo một cái là đi!', 'Chú khoẻ lắm, nhưng bướm đậu lên mũi là chú đứng im.', 'Hôm qua Bé Chuột ngủ quên trong xe, chú kéo hai vòng chợ!', 'Khăn rằn này Bác Dê tặng chú, lau mồ hôi mát rượi!'],
    helloEn: [EN('Moo! I am very strong!'), EN('My cart is full!'), EN('I walk slowly. Come along!'), EN('So many watermelons!')],
    viec: [
      // với tay ngắm cam trên cây
      { at: [-12.3, 3.8], face: 0, s: 12, bong: '🍊', anim: (v, t) => { const J = v.J; J.armR.rotation.z = -2.25 + sin(t * 2.2) * .15; J.armR.rotation.x = -.1; J.armL.rotation.x = -.1; J.head.rotation.y = -.5; J.head.rotation.x = -.12 + sin(t * 1.1) * .04; } },
      // đỗ xe bên lề, lấy khăn rằn lau mồ hôi
      { at: [-11.6, 16.4], face: PI / 2, s: 13, bong: '💦', anim: (v, t) => { const J = v.J; J.armL.rotation.x = -2.3; J.armL.rotation.z = -.35 + sin(t * 3) * .22; J.armR.rotation.x = -.1; J.head.rotation.x = .06; J.head.rotation.z = sin(t * 1.5) * .06; } },
      // khoe bắp tay
      { at: [12.3, 14.6], face: 0, s: 10, bong: '💪', anim: (v, t) => { const J = v.J, k = abs(sin(t * 2.2)) * .35; J.armL.rotation.z = 1.75 + k; J.armR.rotation.z = -1.75 - k; J.head.rotation.y = sin(t * 1.1) * .45; J.head.rotation.x = -.06; } },
      // bướm đậu lên mũi: đứng im, mũi nhột nhúc nhích thì bướm bay lên rồi lại đậu
      { at: [12.3, 3.6], face: 0, s: 12, bong: '🦋', anim: (v, t) => { const J = v.J, u = t % 6, k = em(3.6, 4, u) * (1 - em(5.2, 6, u)), b = cam(v, 'head', buom); b.position.set(sin(u * 5) * .3 * k, .5 + k * .8, .9 + k * .1); b.scale.x = .62 + sin(t * (k > .02 ? 26 : 5)) * .38; b.rotation.x = -.25; J.armL.rotation.x = J.armR.rotation.x = -.12; J.head.rotation.x = .1; J.head.rotation.y = 0; J.head.rotation.z = em(3.2, 3.6, u) * (1 - em(4, 4.4, u)) * sin(t * 22) * .06; } }],
    look: { kind: 'cow', color: SK, top: '#d8643c', sleeve: SK, bottom: '#4a3f63', shoes: '#3b3542', s: 1.18, tail: false,
      extraBody(p) {
        // khăn rằn quấn cổ, hai đầu thả trước ngực
        for (let j = 0; j < 2; j++) for (const k of [0, 1]) for (let i = 0; i < 7; i++) p.raw(new p.T.CylinderGeometry(.43 - j * .03, .47 - j * .03, .11, 1, 1, true, (i * 2 + k) * PI / 7, PI / 7), 0, 1.4 + j * .1, 0, 1, 1, 1, (k + j) % 2 ? '#fffaf0' : INK, { flat: 1 });
        for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) tam(p, s * .16 + (i - .5) * .12, 1.3 - j * .12, .5 + j * .022, .12, .122, (i + j) % 2 ? '#fffaf0' : INK, { rx: -.17 });
        bead(p, 0, 1.38, .48, .12, '#fffaf0', { sy: .8 });
        // càng xe, thanh ngang trước bụng
        for (const s of [-1, 1]) rod(p, [s * .66, .72, -2.9], [s * .66, .74, .72], .065, .065, '#b87c3f', 5); rod(p, [-.76, .74, .68], [.76, .74, .68], .065, .065, '#a86f42', 5);
        // thùng xe gỗ, bánh tròn
        p.box(0, .74, -2.05, 1.62, .1, 1.8, '#c98a4b'); for (const s of [-1, 1]) { p.box(s * .8, .84, -2.05, .08, .34, 1.8, '#e8b06c'); p.box(0, .84, -2.05 + s * .88, 1.62, .34, .08, '#e8b06c'); tam(p, s * .85, 1, -2.05, 1.8, .1, '#ff5f5f', { ry: s * PI / 2 }); } tam(p, 0, 1, -2.98, 1.62, .1, '#ff5f5f', { ry: PI });
        for (const s of [-1, 1]) { p.cyl(s * .98 + .07, .56, -2.05, .54, .14, '#8a5a34', { seg: 12, rz: PI / 2 }); dia(p, s * 1.065, .56, -2.05, .42, '#ffcf6b', { seg: 11, ry: s * PI / 2 }); dia(p, s * 1.08, .56, -2.05, .15, '#ff5f5f', { seg: 6, ry: s * PI / 2 }); }
        // dưa hấu và bó mía
        melon(p, -.38, 1.2, -1.62, .37); melon(p, .4, 1.22, -1.7, .39); melon(p, .02, 1.2, -2.35, .38); melon(p, .04, 1.7, -1.95, .36);
        for (let i = 0; i < 3; i++) { rod(p, [-.6 + i * .1, .95, -2.7], [-.72 + i * .16, 2.15 - i * .12, -2.85], .055, .045, i % 2 ? '#b48cff' : '#8a5ad1', 4); p.cone(-.72 + i * .16, 2.12 - i * .12, -2.85, .1, .5, '#5fb84f', { seg: 3, open: 1, rz: .4 - i * .4 }); }
      },
      extraHead(p) {
        // mõm to xám nhạt, lỗ mũi, miệng cười hiền, tóc mái
        p.ball(0, .37, .52, .35, '#b9b6c4', { seg: 9, sy: .76, sz: .93 }); for (const s of [-1, 1]) { dia(p, s * .13, .44, .835, .055, INK, { rx: -.15 }); tam(p, s * .15, .3, .815, .12, .035, '#7d3440', { rz: s * .5, ry: s * .3 }); } tam(p, 0, .272, .835, .2, .035, '#7d3440');
        for (const [x, r] of [[-.12, .18], [.12, .19]]) bead(p, x, 1.08, .3, r, '#3b3542', { sy: .8 });
        for (const s of [-1, 1]) { bead(p, s * .84, .64, -.02, .3, SK, { sy: .45, sz: .4, rz: -s * .25 }); chain(p, flip([[.3, 1.0, -.05], [.78, 1.02, -.1], [1.16, 1.2, -.14], [1.3, 1.52, -.12], [1.16, 1.86, -.06]], s), .19, .035, i => i === 3 ? '#fff6e0' : i % 2 ? '#d9c8a6' : '#c9b58f', 5); }
      } },
  });
})();


// Nhà khảo cổ Khỉ Đào Đào: mũ cứng gắn đèn, áo ghi lê nhiều túi, ba lô có xẻng, kính lúp và khúc xương
(function () {
  const PI = Math.PI, BONE = '#fff6df', INK = '#2b2140', FACE = '#f8d8b2';
  G.CITY.npc({ id: 'nmuseum', name: 'Cô Khỉ Đào Đào', block: 'museum', at: [-13, 3.6], face: .5, areas: ['kh', 'kn'], face2: '🐵',
    hello: ['Chào con! Cô là Khỉ Đào Đào, nhà khảo cổ đây!', 'Con ngước lên xem, bạn cổ dài cao hơn cả nhà!', 'Suỵt! Có em bé khủng long đang ló đầu khỏi trứng.'],
    look: { kind: 'monkey', color: '#a8683a', top: '#fff3df', sleeve: '#fff3df', bottom: '#7a5a3c', shoes: '#d9663a', hat: 'hard', hatColor: '#ffc52e',
      extraHead(p) {
        // mặt sáng của khỉ, lòng tai hồng
        for (const s of [-1, 1]) {
          p.ball(s * .2, .66, .42, .27, FACE, { seg: 11, sz: .72, sy: 1.02 }); p.ball(s * .21, .67, .605, .1, INK, { seg: 9 }); p.ball(s * .21 + .032, .71, .685, .036, '#fff', { seg: 5 });
          p.ball(s * .78, .6, 0, .29, '#a8683a', { seg: 11, sz: .45 }); p.ball(s * .8, .6, .08, .19, '#f6b79a', { seg: 9, sz: .4 }); p.ball(s * .42, .42, .5, .1, '#ff9fb2', { seg: 7, sz: .5 });
          p.ball(s * .065, .5, .785, .03, '#6b3f22', { seg: 6 }); p.ball(s * .3, .39, .5, .2, FACE, { seg: 9, sy: .9 });
        }
        p.ball(0, .75, .46, .19, FACE, { seg: 9, sz: .8 }); p.ball(0, .53, .6, .16, FACE, { seg: 9 }); p.ball(0, .4, .5, .33, FACE, { seg: 13, sy: .72, sz: .86 });
        p.raw(new p.T.TorusGeometry(.175, .024, 6, 12, PI - 1).rotateZ(PI + .5), 0, .475, .757, 1, 1, 1, '#a8434f', { flat: 1 });
        // đèn mũ
        p.box(0, 1.0, .6, .3, .2, .1, '#5b6478'); p.cyl(0, 1.1, .64, .15, .1, '#5b6478', { seg: 10, rx: PI / 2 }); p.ball(0, 1.1, .75, .12, '#fff7c4', { seg: 9, sz: .5 }); p.box(0, 1.32, -.02, .14, .1, .85, '#f09a1a');
      },
      extraBody(p) {
        // áo ghi lê hở giữa
        for (const s of [-1, 1]) { p.soft(s * .29, .72, .28, .3, .78, .34, '#d8a24e', { b: .1, ry: s * .5 }); p.soft(s * .33, .8, .44, .22, .22, .1, '#b98032', { b: .04, ry: s * .5 }); p.box(s * .33, .98, .46, .24, .06, .1, '#8f5f22', { ry: s * .5 }); p.soft(s * .4, .7, -.06, .22, .8, .55, '#d8a24e', { b: .09 }); }
        p.cyl(0, .6, 0, .56, .13, '#7a4a28', { seg: 14 }); p.soft(0, .57, .53, .2, .18, .08, '#ffd23f', { b: .03 });
        // khăn cổ
        p.cyl(0, 1.42, .02, .43, .16, '#ff5d6c', { r2: .36, seg: 12 }); p.soft(0, 1.3, .4, .2, .16, .14, '#e8485a', { b: .06 }); for (const s of [-1, 1]) p.cone(s * .08, 1.05, .43, .1, .3, '#ff5d6c', { seg: 5, rz: s * -.3 });
        // kính lúp đeo hông
        p.ring(.56, .42, .34, .19, .045, '#4d9de0', { seg: 14, ry: .5 }); p.ball(.56, .42, .34, .17, '#d8f5ff', { seg: 9, sz: .2 }); p.cyl(.55, .56, .36, .045, .28, '#7a4a28', { seg: 6 });
        // ba lô, xẻng, khúc xương
        p.soft(0, .65, -.56, .85, .9, .46, '#2fa592', { b: .16 }); p.soft(0, .7, -.8, .56, .4, .16, '#1f8577', { b: .07 }); p.cyl(-.42, 1.55, -.56, .15, .84, '#ff8a5c', { seg: 9, rz: -PI / 2 });
        p.ball(0, .6, -.96, .27, '#4d9de0', { seg: 11, sz: .6 }); p.ball(0, .6, -1.1, .13, '#fff3df', { seg: 8, sz: .4 }); p.cyl(0, .84, -.96, .08, .12, '#7a4a28', { seg: 7 });
        p.cyl(.52, .55, -.62, .045, 1.3, '#8a5a34', { seg: 6, rz: -.22 }); p.soft(.84, 1.8, -.62, .3, .42, .08, '#c3ccd8', { b: .035, rz: -.22 });
        p.cyl(-.12, 1.2, -.62, .07, .85, BONE, { seg: 7, rz: .2 }); for (const s of [-1, 1]) p.ball(-.29 + s * .11, 2.05 + s * .02, -.62, .13, BONE, { seg: 8 });
        // đuôi dài cong
        for (let i = 0; i < 5; i++) p.ball(-.3 - i * .09, .56 - i * .012, -.52, .1, '#a8683a', { seg: 6 });
        for (let i = 0; i < 18; i++) { const u = i / 17, a = u * 4.5, r = .36 - u * .16; p.ball(-.75 - Math.sin(a) * r, .86 - Math.cos(a) * r, -.52, .1 - u * .02, '#a8683a', { seg: 6 }); }
      } } });
})();


// Ba người dân Nhà Khủng Long: Giáo Sư Chuột Chũi (đèn đầu, kính lúp), Bạn Khủng Long Nhỏ (sổ vẽ, bút màu), Chú Chó Bảo Vệ Ngủ Gật (chìa khoá to)
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140';

  // ---------- dáng: tay chỉ về hướng (x, y, z) tính từ vai, z ra trước
  const aim = (j, x, y, z) => { j.rotation.x = Math.atan2(-z, -y); j.rotation.z = Math.asin(x / Math.hypot(x, y, z)); };
  const head = (v, x, y, z) => { v.J.head.rotation.x = x; v.J.head.rotation.y = y; v.J.head.rotation.z = z; };
  const nham = (v, t) => { if (v.nv) v.nv.nb = t - .06; };                 // nhắm mắt
  const xoay = (v, x) => { const d = v.doNghe; if (v.the) cam(v, false); else if (d) for (const o of d) o.rotation.set(o === v.nang ? x : 0, 0, 0); };
  const thang = v => { v.g.position.z = 0; v.g.rotation.x = v.g.rotation.z = 0; v.J.legL.rotation.z = v.J.legR.rotation.z = 0; };
  const lam = v => { v.dangLam = true; thang(v); xoay(v, 0); };             // đang làm việc: đứng thẳng lại rồi động tác tự đặt dáng, tự xoay đồ nghề
  const nghi = v => { thang(v); xoay(v, -.5); };   // đi bộ, trò chuyện: hếch kính lúp, chìa khoá lên cho khỏi quét chân

  // ---------- hình ít tam giác: B = cầu (k: 0 = 20 tam giác, 1 = 42, 2 = 64, 3 = 90), O = hạt tám mặt, N = chóp hở đáy, V = vòng mảnh
  const unit = {}, geo = (T, k) => unit['b' + k] || (unit['b' + k] = k ? new T.SphereGeometry(1, ...[[7, 4], [8, 5], [9, 6]][k - 1]) : hat(T, new T.IcosahedronGeometry(1, 0)));
  const hat = (T, s) => { const A = s.attributes.position, P = [], I = [], m = {}, g = new T.BufferGeometry(); for (let i = 0; i < A.count; i++) { const v = [A.getX(i), A.getY(i), A.getZ(i)], k = v.map(a => Math.round(a * 1e3) + 0).join(); if (m[k] == null) { m[k] = P.length / 3; P.push(...v); } I.push(m[k]); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.slice(), 3)); g.setIndex(I); return g; };
  const B = (p, x, y, z, r, c, k = 0, o = {}) => p.raw(geo(p.T, k), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const O = (p, x, y, z, r, c, o = {}) => p.raw(unit.o || (unit.o = hat(p.T, new p.T.OctahedronGeometry(1, 0))), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const N = (p, x, y, z, r, h, c, seg, o = {}) => p.cone(x, y, z, r, h, c, { seg, open: true, ...o });
  const V = (p, x, y, z, r, k, c, seg, o = {}) => { const g = 'v' + (k / r).toFixed(2) + seg; return p.raw(unit[g] || (unit[g] = new p.T.TorusGeometry(1, k / r, 3, seg)), x, y, z, r, r, r, c, o); };

  // ---------- đồ nghề cầm tay: vẽ quanh bàn tay, z ra trước khi tay buông, z lên trên khi tay giơ ra trước
  const DO = {
    nmuseum1: {
      armR(p) { vuot(p); p.cyl(0, -.02, .1, .06, .44, '#7a4a28', { seg: 5, rx: PI / 2, open: true }); V(p, 0, -.02, .83, .31, .055, '#ffc94d', 13, { rx: PI / 2 }); },
      armL(p) { vuot(p); },
    },
    nmuseum2: {
      armL(p) { p.box(0, -.36, -.03, .95, .72, .06, '#ff7a3d'); p.raw(unit.giay || (unit.giay = new p.T.PlaneGeometry(.84, .62)), 0, 0, .008, 1, 1, 1, '#fffdf4', { flat: 1 }); },   // sổ vẽ mở, gốc ở giữa trang: bìa cam, giấy trắng
      armR(p) { p.cyl(0, 0, -.28, .06, .5, '#ff4f6d', { seg: 6, rx: PI / 2, open: true }); N(p, 0, 0, .22, .06, .16, '#ffe0b0', 6, { rx: PI / 2 }); },
    },
    nmuseum3: {
      armR(p) { const c = '#ffc52e'; V(p, 0, 0, .02, .19, .06, c, 10, { rx: PI / 2 }); p.cyl(0, 0, .18, .065, .72, c, { seg: 6, rx: PI / 2, open: true }); p.box(.14, -.05, .68, .24, .1, .1, c); p.box(.12, -.05, .84, .2, .1, .1, c); },
    },
  };
  // bàn tay chuột chũi: xẻng hồng, vuốt trắng
  function vuot(p) { B(p, 0, -.06, 0, .21, '#ff9fae', 1, { sz: .6 }); for (let i = -1; i < 2; i++) N(p, i * .11, -.2, .03, .05, .2, '#fff6df', 4, { rx: PI, rz: i * .3 }); }
  // trang sổ của Khủng Long Nhỏ: tranh bạn cổ dài xanh, mặt trời
  function tranh(p) {
    const f = (x, y, r, c, o = {}) => p.raw(unit.tron || (unit.tron = new p.T.CircleGeometry(1, 7)), x, y, .03, r, r * (o.sy || 1), 1, c, { flat: 1, rz: o.rz });
    f(0, -.36, .3, '#8fd06a', { sy: .12 }); f(.02, -.12, .17, '#35b79b', { sy: .7 }); f(.17, .06, .05, '#35b79b', { sy: 3.2 }); f(.2, .22, .085, '#35b79b', { sy: .75 }); for (const x of [-.08, .1]) f(x, -.26, .045, '#35b79b', { sy: 1.7 }); f(-.19, -.12, .05, '#35b79b', { sy: 2, rz: 1 }); f(-.2, .26, .08, '#ffc52e');
  }

  // hai thế cầm sổ, bút: `ve` = sổ nằm trước bụng, tay trái giữ góc, đầu bút chạm trang; bình thường = sổ dựng cạnh tay. Tính một lần lúc dựng
  const SO = [-.03, -.55, .46], BUT = [.28, -.26, .6];
  function theVe(T, v) {
    const [so, but] = v.doNghe, L = v.J.armL, R = v.J.armR, V3 = (...a) => new T.Vector3(...a), nghieng = .26;
    aim(L, ...SO); aim(R, ...BUT); const qL = L.quaternion.clone().invert(), qR = R.quaternion.clone().invert();
    const Y = V3(0, sin(nghieng), cos(nghieng)), Z = V3(0, cos(nghieng), -sin(nghieng)), giua = V3(0, .95, .9);
    v.the = { soP: giua.sub(V3(.46, 1.42, 0)).applyQuaternion(qL), soQ: qL.clone().multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V3(-1, 0, 0), Y, Z))),
      butQ: qR.clone().multiply(new T.Quaternion().setFromUnitVectors(V3(0, 0, 1), V3(.18, -.22, .2).normalize())) };
    so.position.set(.2, -.5, 0); so.rotation.set(0, -PI / 2, PI / 2);
  }
  const cam = (v, ve) => { const [so, but] = v.doNghe, k = v.the; if (ve) { so.position.copy(k.soP); so.quaternion.copy(k.soQ); but.quaternion.copy(k.butQ); } else { so.position.set(.2, -.5, 0); so.rotation.set(0, -PI / 2, PI / 2); but.rotation.set(0, 0, 0); } };

  C.sys({
    id: 'dan_museum', lines: () => [],
    init() {
      const T = window.THREE, glass = new T.MeshBasicMaterial({ color: '#c9f1ff', transparent: true, opacity: .45, side: T.DoubleSide, depthWrite: false });
      for (const id in DO) {
        const n = C.who(id); if (!n) continue; const v = n.v; v.doNghe = [];
        for (const k in DO[id]) { const p = new C.Paint(); DO[id][k](p); const m = p.mesh(); m.position.y = -.72; v.J[k].add(m); v.doNghe.push(m); if (k === 'armR' && id !== 'nmuseum2') v.nang = m; }
        if (id === 'nmuseum1') { const m = new T.Mesh(new T.CircleGeometry(.29, 12).rotateX(PI / 2), glass); m.position.set(0, -.02, .83); v.doNghe[0].add(m); }
        if (id === 'nmuseum2') { const p = new C.Paint(); tranh(p); const m = p.mesh(); m.position.set(0, .02, -.01); m.scale.setScalar(.84); v.doNghe[0].add(m); theVe(T, v); }
      }
    },
    tick() { for (const id in DO) { const n = C.who(id); if (!n) continue; if (!n.v.dangLam) nghi(n.v); n.v.dangLam = false; } },
  });

  // ==================== Giáo Sư Chuột Chũi
  const FUR = '#5d5876', FUR2 = '#776f94', PINK = '#ff9fae', COAT = '#d9614c';
  // cúi người soi kính lúp, kính đưa qua đưa lại, thỉnh thoảng gật gù
  const soi = (v, t) => { lam(v); const u = sin(t * .9), k = sin(t * .45) > .75 ? 1 : 0; v.g.rotation.x = .2; aim(v.J.armR, -.02 + u * .1, -.12, .7); aim(v.J.armL, -.1, -.55, .35); head(v, .24 + (k ? sin(t * 9) * .12 : 0), .05 + u * .12, u * .08); v.doNghe[0].rotation.x = .3; };
  // phủi bụi khúc xương: tay trái quạt nhanh, tay phải giơ kính
  const phui = (v, t) => { lam(v); const u = sin(t * 9); v.g.rotation.x = .16; aim(v.J.armL, -.12 + u * .28, -.42, .55); aim(v.J.armR, -.28, -.02, .6); head(v, .28, .12 + sin(t * .8) * .12, -.08); };
  C.npc({ id: 'nmuseum1', name: 'Giáo Sư Chuột Chũi', block: 'museum', at: [-12.3, -6.6], face: 0, areas: ['kh', 'toan'], face2: '🐹',
    hello: ['Chào con! Ông là Giáo Sư Chuột Chũi, chuyên gia đào hố!', 'Kính ông đâu rồi? À, nằm ngay trên mũi ông đây!', 'Suỵt! Bộ xương dưới hố đang ngủ, ngủ lâu lắm rồi.', 'Hôm qua ông đào nhầm, chui lên đúng gầm ghế chú Ngủ Gật!', 'Bạn Khủng Long Nhỏ vẽ ông đẹp lắm, mỗi tội quên vẽ kính!'],
    helloEn: [EN('Hello! I love digging!'), EN('Where are my glasses?'), EN('Look! A big, old bone!'), EN('Shh! The guard dog is sleeping!')],
    viec: [
      { at: [-12.3, -6.5], face: 0, s: 16, bong: '🔍', anim: soi },
      { at: [-13.3, .3], face: -1.3, s: 12, bong: '🦴', anim: phui },
      { at: [-12.4, 7], face: -PI / 2, s: 11, bong: '🐞', anim: soi },
      { at: [14.2, 1.4], face: 0, s: 14, bong: '🥚', anim: soi },
    ],
    look: { kind: 'duck', color: FUR, top: COAT, bottom: '#6b4a35', shoes: '#4a3426', s: 1.02,
      extraHead(p) {
        // mõm dài, mũi hồng to, ria bạc
        B(p, 0, .42, .55, .27, FUR2, 2, { sy: .85 }); B(p, 0, .43, .8, .18, FUR2, 1, { sy: .85, sz: 1.2 }); B(p, 0, .47, 1.02, .15, '#ff7f95', 1);
        for (const s of [-1, 1]) {
          B(p, s * .26, .28, .73, .17, '#f4f1f7', 0, { sy: .5, rz: -s * .45 });
          B(p, s * .22, .64, .47, .18, '#ffffff', 1, { sz: .55 }); V(p, s * .22, .64, .6, .19, .036, '#ffc94d', 9);
          B(p, s * .22, .89, .5, .11, '#f4f1f7', 0, { sy: .42, rz: s * .3 }); B(p, s * .6, .58, -.1, .19, '#f4f1f7'); B(p, s * .56, .34, -.15, .19, '#f4f1f7');
        }
        // đèn đầu
        p.cyl(0, .88, 0, .555, .16, '#3b3f58', { seg: 14, r2: .45, open: true }); p.box(0, 1.06, -.02, .13, .1, .86, '#3b3f58');
        p.cyl(0, 1.04, .42, .24, .2, '#ffc52e', { seg: 9, rx: PI / 2, r2: .3 }); B(p, 0, 1.04, .62, .21, '#fffbd6', 1, { rx: PI / 2, sy: .4, flat: 1 }); p.box(0, .92, -.52, .28, .2, .12, '#ffc52e');
      },
      extraBody(p) {
        // áo khoác hở, sơ mi, nơ, túi cắm chổi
        B(p, 0, .98, .22, .4, '#fffaf0', 2, { sz: .82, sy: .95 }); for (let i = 0; i < 2; i++) O(p, 0, .84 + i * .2, .54, .045, '#3b3f58');
        for (const s of [-1, 1]) { N(p, s * .26, 1.24, .44, .13, .26, '#ffc52e', 5, { rz: s * PI / 2 }); p.box(s * .4, .5, .3, .2, .22, .24, '#b34835', { ry: s * .5 }); }
        O(p, 0, 1.24, .46, .08, '#f09a1a'); for (const [x, c] of [[.36, '#4d9de0'], [.46, '#8a5a34']]) { p.cyl(x, .68, .36, .03, .26, c, { seg: 4, open: true }); p.box(x, .92, .36, .08, .13, .05, '#fff3df'); }
        // bản đồ cuộn đeo lưng, đuôi ngắn
        p.cyl(-.36, .62, -.56, .13, 1, '#fff1cf', { seg: 7, rz: -.5 }); p.cyl(-.16, .98, -.56, .145, .12, '#ff5d6c', { seg: 7, rz: -.5, open: true }); N(p, 0, .5, -.45, .09, .42, PINK, 5, { rx: -1.9 });
      } } });

  // ==================== Bạn Khủng Long Nhỏ
  const SKIN = '#6fce4e', SKIN2 = '#4fae38', GAI = '#ff9a3d', KEM = '#fff2b8';
  // ngước nhìn rồi cúi xuống vẽ lia lịa
  const veNhin = (v, t, cao) => { const nhin = (t * .28) % 1 < .32, u = nhin ? 0 : 1; aim(v.J.armL, SO[0], SO[1], SO[2]); aim(v.J.armR, BUT[0] + sin(t * 9) * .09 * u, BUT[1], BUT[2] + sin(t * 3.7) * .03 * u); head(v, nhin ? -cao : .2, nhin ? sin(t * 2) * .12 : sin(t * 9) * .03, nhin ? .1 : -.06); if (v.the) cam(v, true); };
  const ve = (v, t) => { lam(v); veNhin(v, t, .08); };
  const veCao = (v, t) => { lam(v); veNhin(v, t, .5); };
  const veNgoi = (v, t) => { lam(v); v.g.position.z = -1.3; v.g.position.y = .2; v.J.legL.rotation.x = -1.05 + sin(t * 3) * .15; v.J.legR.rotation.x = -1.05 - sin(t * 3) * .15; veNhin(v, t, .1); };
  // tập làm khủng long to: giậm chân, giơ vuốt, gầm
  const gam = (v, t) => { lam(v); const u = (t * .4) % 1, k = u < .55 ? 0 : sin((u - .55) / .45 * PI), s = sin(t * 5); v.J.legL.rotation.x = k > .05 ? 0 : -Math.max(0, s) * .8; v.J.legR.rotation.x = k > .05 ? 0 : -Math.max(0, -s) * .8; aim(v.J.armL, .5 + k * .3, .1 + k * .6, .5); aim(v.J.armR, -.5 - k * .3, .1 + k * .6, .5); head(v, -.35 * k, (1 - k) * s * .15, 0); v.g.position.y = k * .22; v.g.rotation.z = (1 - k) * s * .07; };
  C.npc({ id: 'nmuseum2', name: 'Bạn Khủng Long Nhỏ', block: 'museum', at: [11.8, 5.6], face: 1.9, areas: ['ve', 'en'], face2: '🦖',
    hello: ['Grào! Bạn có sợ không? Mình là Khủng Long Nhỏ đấy!', 'Mình vẽ bạn này! Ơ, lỡ vẽ thêm cái đuôi rồi!', 'Bạn cổ dài cao quá, mình vẽ mãi chưa tới cái đầu!', 'Em bé trong trứng cứ thụt xuống, mình chưa kịp vẽ!', 'Chú Ngủ Gật ngáy to lắm, mình tưởng có núi lửa!'],
    helloEn: [EN('Roar! I am a little dino!'), EN('I can draw you!'), EN('Look at the baby dino!'), EN('Oops! I drew a tail!')],
    viec: [
      { at: [11.8, 5.6], face: 1.9, s: 15, bong: '🎨', anim: ve },
      { at: [13.2, 9.6], face: -PI / 2, s: 17, bong: '🖍️', anim: veNgoi },
      { at: [12.6, 13.9], face: -.5, s: 10, bong: '🦖', anim: gam },
      { at: [10.6, -2.1], face: -2.4, s: 14, bong: '🦕', anim: veCao },
    ],
    look: { kind: 'duck', color: SKIN, top: SKIN, sleeve: SKIN, bottom: '#3f7fe0', shoes: SKIN2, s: .9,
      extraHead(p) {
        // mõm to, hàm kem, hai răng sữa, lỗ mũi
        B(p, 0, .38, .54, .41, SKIN, 3, { sy: .62 }); B(p, 0, .23, .5, .37, KEM, 2, { sy: .55 });
        for (const s of [-1, 1]) {
          O(p, s * .13, .56, .79, .045, '#2f7a24'); N(p, s * .17, .19, .8, .06, .15, '#ffffff', 4, { rx: PI }); B(p, s * .37, .42, .69, .085, '#ff9fb2', 0, { sz: .5 });
          B(p, s * .23, .74, .45, .2, '#ffffff', 1, { sz: .62 }); B(p, s * .22, .7, .57, .115, INK, 1, { sz: .7 }); O(p, s * .22 + .04, .75, .65, .045, '#ffffff');
        }
        // mũ nồi đỏ, gai sau đầu
        B(p, -.08, 1.06, .02, .5, '#ff4f6d', 3, { sy: .36, rz: .16 }); p.cyl(-.1, 1.2, .02, .035, .16, '#d93a58', { seg: 4, open: true });
        for (const [y, z, r] of [[.9, -.5, .15], [.6, -.62, .18], [.3, -.6, .17]]) N(p, 0, y, z, r, r * 2.1, GAI, 5, { rx: -1.25 + (y - .6) * .8 });
      },
      extraBody(p) {
        B(p, 0, 1, .22, .4, KEM, 2, { sz: .78 }); p.box(0, 1.1, .505, .3, .03, .03, '#e8cf7a');
        // quần yếm xanh dính màu vẽ
        p.cyl(0, .5, 0, .555, .3, '#3f7fe0', { seg: 12, r2: .53, open: true }); p.box(0, .68, .47, .5, .22, .12, '#3f7fe0'); for (const s of [-1, 1]) { p.box(s * .3, .76, .36, .09, .62, .06, '#3f7fe0', { rx: -.22 }); O(p, s * .2, .84, .54, .05, '#ffc52e'); }
        for (const [x, y, z, c] of [[-.12, .76, .535, '#ff4f6d'], [.36, .62, .42, '#ffc52e'], [-.38, .6, .4, '#ffffff']]) O(p, x, y, z, .06, c, { sz: .5 });
        // đuôi to, gai lưng
        for (const [y, z, r, k] of [[.62, -.5, .33, 2], [.5, -.8, .25, 1], [.44, -1.07, .17, 1]]) B(p, 0, y, z, r, SKIN, k); N(p, 0, .43, -1.12, .13, .46, SKIN, 6, { rx: -1.3 });
        for (const [y, z, r, a] of [[1.26, -.36, .15, -1.2], [.98, -.5, .17, -1], [.76, -.76, .15, -.7], [.6, -1.02, .12, -.4], [.54, -1.26, .085, -.2]]) N(p, 0, y, z, r, r * 2, GAI, 5, { rx: a });
        // hộp bút màu bên hông
        p.box(-.58, .5, .02, .16, .34, .34, '#8a5a34'); ['#ff4f6d', '#ffc52e', '#4d9de0'].forEach((c, i) => N(p, -.58, .8, -.09 + i * .11, .055, .28, c, 5));
      } } });

  // ==================== Chú Chó Bảo Vệ Ngủ Gật
  const LONG = '#f5eee2', XAM = '#9aa3b8', NAVY = '#34509a', VANG = '#ffc52e';
  // đứng gác: đầu gục dần, người nghiêng, rồi giật mình tỉnh, ngó hai bên
  const gac = (v, t) => {
    lam(v); const u = (t * .13) % 1, ngu = u < .72, k = ngu ? Math.min(1, u / .3) : Math.max(0, 1 - (u - .72) / .03); if (ngu && u > .1) nham(v, t);
    v.g.rotation.x = k * .12; v.g.rotation.z = k * sin(t * 1.1) * .07; head(v, k * (.42 + sin(t * 1.8) * .07), ngu ? 0 : sin(t * 5) * .5, k * .16); v.g.position.y = u > .72 && u < .78 ? sin((u - .72) / .06 * PI) * .25 : 0;
    aim(v.J.armR, -.2, ngu ? -.45 : -.05, .5); aim(v.J.armL, .15, -.7, .12);
  };
  // ngồi ghế ngủ khò, bụng phập phồng
  const nguNgoi = (v, t) => { lam(v); nham(v, t); const b = sin(t * 1.7); v.g.position.z = -1.35; v.g.position.y = .2; v.g.rotation.x = -.1; v.J.legL.rotation.x = v.J.legR.rotation.x = -1.35; v.J.body.scale.y = 1 + b * .03; head(v, .3 + b * .07, 0, .32); aim(v.J.armL, .12, -.6, .4); aim(v.J.armR, -.05, -.5, .5); v.doNghe[0].rotation.x = .5; };
  // dựa cột đèn ngủ
  const dua = (v, t) => { lam(v); nham(v, t); const b = sin(t * 1.6); v.g.rotation.z = .2 + b * .015; head(v, .22 + b * .06, .1, .28); v.J.legR.rotation.z = -.15; aim(v.J.armL, .2, -.7, .1); aim(v.J.armR, .12, -.5, .5); };
  // giơ chìa khoá lên soi, ngáp một cái
  const chia = (v, t) => { lam(v); const u = (t * .2) % 1, ng = u > .7 ? sin((u - .7) / .3 * PI) : 0; aim(v.J.armR, -.34 + sin(t * 1.3) * .06, .06, .6); v.doNghe[0].rotation.y = -.22 + sin(t * 2.2) * .2; aim(v.J.armL, -.06 * ng, -.7 + ng * .72, .15 + ng * .45); head(v, .02 - ng * .4, -.2 * (1 - ng), 0); if (ng > .25) nham(v, t); };
  C.npc({ id: 'nmuseum3', name: 'Chú Chó Bảo Vệ Ngủ Gật', block: 'museum', at: [.8, -2.9], face: 0, areas: ['kn', 'tv'], face2: '🐶',
    hello: ['Khò khò! Ơ, chú có ngủ đâu, chú nhắm mắt canh cửa đấy!', 'Chìa khoá đâu rồi nhỉ? À, chú đang cầm trên tay!', 'Chú canh đàn khủng long ở đây. Chẳng bạn nào trốn được!', 'Giáo Sư Chuột Chũi chui lên từ hố, chú giật cả mình!', 'Khủng Long Nhỏ vẽ chú lúc ngủ, tranh nào cũng thấy nước dãi!'],
    helloEn: [EN('I am not sleeping!'), EN('Yawn! Oh, hello there!'), EN('This is my big key!'), EN('The dinosaurs are safe with me!')],
    viec: [
      { at: [.8, -2.9], face: 0, s: 16, bong: '🥱', anim: gac },
      { at: [-13.2, 9.4], face: PI / 2, s: 18, bong: '💤', anim: nguNgoi },
      { at: [-14.35, 14.9], face: .3, s: 13, bong: '😴', anim: dua },
      { at: [13, -1.9], face: -.5, s: 11, bong: '🔑', anim: chia },
    ],
    look: { kind: 'duck', color: LONG, top: NAVY, bottom: '#26335f', shoes: '#fffaf0', s: 1.12,
      extraHead(p) {
        // lông dài: tai rủ, tóc mái, má, ria, râu
        for (const s of [-1, 1]) {
          B(p, s * .64, .36, -.02, .23, XAM, 1, { sy: 2.1, rz: s * .14 });
          B(p, s * .27, .77, .45, .17, s < 0 ? XAM : LONG, 0, { sy: .8, rz: -s * .5 }); B(p, s * .09, .8, .55, .12, LONG, 0, { sy: 1.1 });
          B(p, s * .2, .32, .52, .23, LONG, 0, { sy: .9 }); B(p, s * .36, .18, .36, .19, LONG, 0, { sy: 1.6 });
        }
        B(p, 0, .08, .44, .21, LONG, 0, { sy: 1.6 }); B(p, 0, .45, .6, .28, '#fffaf2', 1, { sy: .62, sz: 1.08 }); B(p, 0, .55, .85, .12, INK, 1, { sy: .75 }); B(p, .07, .24, .78, .09, '#ff8fa3', 0, { sy: 1.1, sz: .4 }); B(p, 0, .42, -.36, .42, XAM, 1, { sy: 1.2 });
        // mũ bảo vệ
        p.cyl(0, .88, 0, .6, .14, '#26335f', { seg: 8, r2: .63, open: true }); B(p, 0, 1.08, -.02, .68, NAVY, 2, { sy: .32 }); p.box(0, .9, .64, .66, .06, .36, '#26335f', { rx: .2 }); B(p, 0, 1.12, .6, .13, VANG, 0, { sz: .5 });
      },
      extraBody(p) {
        // áo bảo vệ: cúc, túi, thắt lưng, chùm chìa khoá
        for (let i = 0; i < 3; i++) O(p, 0, .78 + i * .17, .5 - i * .045, .055, VANG); p.box(.24, .98, .38, .2, .15, .07, '#26408a', { ry: .45 }); O(p, -.23, 1.08, .42, .11, VANG, { sz: .4 });
        p.cyl(0, .58, 0, .56, .12, '#7a4a28', { seg: 11, open: true }); p.box(0, .56, .53, .2, .16, .08, VANG);
        V(p, .58, .57, .24, .15, .03, '#c3ccd8', 8, { ry: 1.1 }); [['#ffc52e', -.4], ['#4fc3e8', 0], ['#ff7a8c', .4]].forEach(([c, a]) => p.at(.61, .43, .24, 1.1, q => { O(q, sin(a) * .1, -.02, .03, .075, c, { sz: .5 }); q.box(sin(a) * .2, -.24, .03, .05, .2, .04, c, { rz: a * .7 }); }));
        // lông xù viền dưới áo, đuôi chổi
        for (let i = 0; i < 5; i++) { const a = i * PI * .4 + .6; B(p, sin(a) * .4, .42, cos(a) * .38, .2, i % 3 ? LONG : XAM); }
        B(p, 0, .68, -.62, .19, LONG); B(p, 0, .88, -.76, .22, LONG, 0, { sy: 1.2 }); B(p, 0, 1.12, -.74, .13, XAM);
        // gối cổ hồng để ngủ mọi lúc
        p.raw(unit.goi || (unit.goi = new p.T.TorusGeometry(.42, .16, 5, 9, 4.6).rotateZ(PI / 2 + .84).rotateX(-PI / 2)), 0, 1.42, 0, 1, 1, 1, '#ff9fc0');
      } } });
})();


// Cô Mèo Đô Rê: ca sĩ mèo trắng đốm cam, nơ đỏ to, váy dạ hội lấp lánh, micro cài má, nốt nhạc vàng
(function () {
  const PI = Math.PI, ROSE = '#e8407f', PINK = '#ff9cc4', GOLD = '#ffcf40', RED = '#f2384f', INK = '#2b2140', PATCH = '#f2a257', FUR = '#fff4e8', VIO = '#8a6be0';
  G.CITY.npc({ id: 'nmusic', name: 'Cô Mèo Đô Rê', block: 'music', at: [-13.3, 2.6], face: .6, areas: ['en', 'phonics'], face2: '🐱',
    hello: ['Meo meo! Chào ca sĩ nhí của cô!', 'Con nghe thấy tiếng đàn không nào?', 'Mình cùng hát và nghe âm thật hay nhé!'],
    look: { kind: 'cat', color: FUR, top: ROSE, bottom: ROSE, sleeve: '#ffffff', shoes: RED, s: 1.15,
      extraBody(p) {
        // váy xoè hai tầng, viền bồng, kim tuyến
        p.cyl(0, .3, 0, .86, .5, ROSE, { r2: .55, seg: 18 }); p.cyl(0, .66, 0, .68, .34, PINK, { r2: .44, seg: 18 });
        for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.sin(a) * .82, .33, Math.cos(a) * .82, .16, i % 2 ? '#fff0f6' : PINK, { seg: 6, sy: .65 }); }
        for (let i = 0; i < 9; i++) { const a = (i - 4) * .42; p.ball(Math.sin(a) * .76, .5 + (i % 2) * .1, Math.cos(a) * .76, .045, GOLD, { seg: 5, flat: 1 }); }
        p.cyl(0, .96, 0, .47, .11, GOLD, { r2: .455, seg: 16 }); p.cyl(0, 1.47, 0, .39, .1, '#ffffff', { r2: .35, seg: 14 });
        // nốt nhạc vàng trước ngực
        p.ball(-.05, 1.12, .47, .1, GOLD, { seg: 8, sy: .8, sz: .5 }); p.box(.03, 1.13, .47, .045, .3, .05, GOLD); p.box(.1, 1.36, .455, .15, .07, .05, GOLD, { rz: -.5 });
        // nơ lớn và đuôi cong sau lưng
        for (const s of [-1, 1]) { p.cone(s * .36, .98, -.5, .24, .4, RED, { seg: 8, rz: s * PI / 2 }); p.box(s * .16, .5, -.62, .15, .5, .04, RED, { rz: s * .25, rx: .3 }); } p.ball(0, .98, -.52, .13, GOLD, { seg: 7 });
        for (let i = 0; i < 7; i++) { const u = i / 6; p.ball(.12 + Math.sin(u * 3) * .34, .55 + u * .95, -.82 - Math.sin(u * PI) * .3, .13 - u * .02, i > 4 ? PATCH : FUR, { seg: 7 }); }
      },
      extraHead(p) {
        // lòng tai, đốm cam ở tai và trán
        for (const s of [-1, 1]) {
          p.cone(s * .43, .9, .02, .3, .62, s > 0 ? PATCH : FUR, { seg: 5, rz: -s * .25 }); p.cone(s * .43, .93, .14, .19, .42, '#ff9fb8', { seg: 5, rz: -s * .25 });
          for (let i = 0; i < 3; i++) p.box(s * (.27 + i * .05), .69 - i * .035, .565 - i * .015, .13, .028, .03, INK, { rz: s * (.8 - i * .35) });                    // mi cong
          for (let i = 0; i < 2; i++) p.box(s * .58, .42 - i * .09, .42, .34, .02, .02, '#8f7f95', { rz: s * (.12 - i * .25), ry: s * .7 });                         // ria
          p.ball(s * .64, .4, .06, .1, GOLD, { seg: 7 });
        }
        p.ball(.24, .84, .3, .33, PATCH, { seg: 10, sz: .72, sy: .75 }); p.ball(-.3, .72, -.3, .38, PATCH, { seg: 9 });
        p.ball(0, .5, .69, .088, '#ff6f8a', { seg: 8, sy: .8 }); p.ball(0, .3, .57, .1, '#a8434f', { seg: 8, sy: .7, sz: .5 });
        // nơ to trên đầu
        for (const s of [-1, 1]) { p.cone(s * .2, 1.24, .24, .23, .36, RED, { seg: 9, rz: s * PI / 2 }); p.ball(s * .22, 1.27, .42, .045, '#ffffff', { seg: 5 }); p.ball(s * .3, 1.17, .42, .045, '#ffffff', { seg: 5 }); } p.ball(0, 1.24, .28, .13, GOLD, { seg: 9 });
        // micro cài má
        p.ball(-.6, .52, .05, .17, VIO, { seg: 9, sz: .8 }); p.box(-.5, .3, .32, .045, .045, .6, INK, { ry: .55, rx: .22 }); p.ball(-.3, .22, .62, .105, INK, { seg: 8 }); p.ball(-.3, .22, .62, .07, GOLD, { seg: 6, sz: 1.7 });
      } } });
})();


// Người dân Nhà Hát: Bạn Voi Thổi Kèn (áo đội kèn, thổi kèn bằng vòi), Cô Chim Sơn Ca (chim vàng, micro to), Anh Gấu Trống Bùm (đội cái nồi, đeo trống, gõ mọi thứ)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', GOLD = '#ffc933', sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max;
  const clamp = (v, a, b) => max(a, min(b, v)), mem = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

  // ---------- đồ nghề: mỗi p.part trong extraBody ứng với một dòng của look.nhac:
  //   { tay, goc: [rx, ry, rz], nam: [x, y, z] chỗ nắm }  cầm ở tay, giữ hướng theo thân người nên tay vung cũng không chọc đất
  //   { gan: 'armL' }  dính hẳn vào một bộ phận (cánh chim);   { an: 1 }  chỉ hiện khi việc cần (nốt nhạc, khăn lau)
  // part trong extraHead là v.dau. C.addNpc bọc pose sau cùng: mọi thứ về tư thế nghỉ trước khi `anim` của việc chỉnh lại.
  const goc = C.villager, them = C.addNpc; let q, a, b, c;
  C.villager = look => {
    const v = goc(look), ds = look.nhac; if (!ds) return v;
    const T = window.THREE, J = v.J; if (!q) { q = new T.Quaternion(); a = new T.Vector3(); b = new T.Vector3(); c = new T.Euler(); }
    const kids = J.body.children; v.do = kids.slice(kids.length - ds.length); v.dau = J.head.children.slice(1); ds.forEach((d, i) => (d.gan ? J[d.gan] : v.g).add(v.do[i]));
    v.toi = (tay, x, y, z) => { const m = J[tay]; a.set(x, y, z).sub(m.position); const d = a.length(); m.quaternion.setFromUnitVectors(b.set(0, -1, 0), a.normalize()); m.scale.y = clamp(d / .7, .8, 1.35); };     // với bàn tay tới một điểm (toạ độ thân người)
    v.cam = (i, rx, ry, rz, tay) => { const o = v.do[i], d = ds[i], m = J[tay || d.tay], n = d.nam; o.rotation.set(rx, ry, rz); o.position.set(0, -.7 * m.scale.y, 0).applyQuaternion(m.quaternion).add(m.position); if (n) o.position.sub(a.set(n[0], n[1], n[2]).applyQuaternion(o.quaternion)); };
    v.mieng = (i, x, y, z, rx, ry, rz) => { const o = v.do[i]; o.position.set(x, y, z).applyQuaternion(J.head.quaternion).add(J.head.position); o.quaternion.copy(J.head.quaternion).multiply(q.setFromEuler(c.set(rx, ry, rz))); };   // đồ nghề đi theo miệng
    v.nam = (tay, i, x, y, z) => { const o = v.do[i]; a.set(x, y, z).applyQuaternion(o.quaternion).add(o.position); v.toi(tay, a.x, a.y, a.z); };                                                                                  // tay nắm vào một chỗ trên đồ nghề
    v.not = (i, u, x, y, z, dx, dy, dz) => { const o = v.do[i]; o.visible = u > .02 && u < .98; o.position.set(x + dx * u + sin(u * 9) * .12, y + dy * u, z + dz * u); o.scale.setScalar(max(.01, min(1, u * 5, (1 - u) * 4))); o.rotation.set(0, 0, sin(u * 12) * .3); };   // nốt nhạc bay lên
    v.nghi = () => { for (let i = 0; i < ds.length; i++) { const d = ds[i], o = v.do[i]; o.visible = !d.an; if (d.tay) v.cam(i, d.goc[0], d.goc[1], d.goc[2]); } for (const o of v.dau) o.rotation.set(0, 0, 0); };
    v.nghi(); return v;
  };
  C.addNpc = def => {
    const n = them(def), v = n.v; if (!def.look.nhac || !v.nghi) return n; const pose = v.pose, J = v.J;
    v.pose = (anim, t) => { J.armL.rotation.y = J.armR.rotation.y = v.g.rotation.y = v.g.rotation.z = 0; J.armL.scale.y = J.armR.scale.y = 1; pose(anim, t); v.nghi(); }; return n;
  };

  // ---------- cọ nhẹ
  const cau = {}, lo = (p, x, y, z, r, col, o = {}) => { const n = o.seg || 6, h = o.rows || 4, k = n + '_' + h; return p.raw(cau[k] || (cau[k] = new window.THREE.SphereGeometry(1, n, h)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), col, o); };
  const dauMoi = p => { p.I.length = 0; };                                 // bỏ cái đầu có sẵn để vẽ đầu mới (giữ điểm cho hệ thống chớp mắt)
  const smile = (p, y, R, z0, n, step, col, k = .3) => { for (let i = -n; i <= n; i++) { const f = i * step; p.box(sin(f) * R, y + f * f * k, z0 + cos(f) * R, step * R * 1.15, .05, .1, col, { ry: f, rz: Math.atan(2 * k * f / R) }); } };
  const eye = (p, s, x, y, z, r) => { lo(p, s * x, y, z, r, INK, { seg: 7, sy: 1.2 }); lo(p, s * x + r * .3, y + r * .5, z + r * .82, r * .36, '#ffffff', { seg: 5, rows: 3 }); };
  const not = col => w => { lo(w, 0, 0, 0, .15, col, { sy: .8, sz: .7, rz: .35, rows: 3 }); w.box(.12, .02, 0, .05, .52, .05, col); w.box(.21, .42, 0, .22, .11, .05, col, { rz: -.5 }); };
  const rieng = (k, f) => cau[k] || (cau[k] = f(window.THREE)), star = (p, x, y, z, r, col, ry = 0) => p.raw(rieng('sao', T => new T.ShapeGeometry(new T.Shape(Array.from({ length: 10 }, (_, i) => new T.Vector2(sin(i * PI / 5) * (i % 2 ? .48 : 1), cos(i * PI / 5) * (i % 2 ? .48 : 1)))))), x, y, z, r, r, r, col, { ry, flat: 1 });
  const vong = (p, x, y, z, r, k, n, col, o = {}) => p.raw(rieng(`vong${(k / r).toFixed(2)}_${n}`, T => new T.TorusGeometry(1, k / r, 4, n)), x, y, z, r, r, r, col, o);

  // ================= Bạn Voi Thổi Kèn =================
  // thổi kèn: vòi ngậm kèn, hai tay bấm nút; ng = ngửa đầu, k = mức thổi 0..1
  const VOI = [0, .13, .9], thoi = (v, t, ng, k) => {
    const J = v.J; J.head.rotation.x = ng; v.mieng(0, VOI[0], VOI[1], VOI[2], -.12, 0, 0); const p = sin(t * 9) * .03; v.nam('armR', 0, -.1, .1 + p, .16); v.nam('armL', 0, .06, -.26, .1); J.body.scale.x = J.body.scale.z = 1 + k * .06;
  };
  const bay = (v, t, k, x, y, z, dx, dy, dz) => { for (let i = 0; i < 2; i++) { const u = (t * .55 + i * .5) % 1; if (k > .3) v.not(v.n0 + i, u, x, y, z, dx * (i ? 1 : .4), dy, dz); } };
  C.npc({ id: 'nmusic1', name: 'Bạn Voi Thổi Kèn', block: 'music', at: [-8, -.8], face: 0, areas: ['tv', 'kh'], face2: '🐘',
    hello: ['Tò te tí te! Tớ thổi kèn bằng vòi đấy, siêu chưa?', 'Hôm qua kiến chui vào kèn, tớ thổi ra tiếng "hắt xì"!', 'Cô Sơn Ca hát cao tít, tớ rướn cả vòi mới theo kịp.', 'Anh Gấu gõ bùm một cái, tớ giật mình nuốt luôn nốt Đồ!', 'Bạn đàn khổng lồ kia cứ cười tủm tỉm nhìn tớ hoài!'],
    helloEn: [C.EN('Toot toot! I am Baby Elephant!'), C.EN('My trunk plays the trumpet!'), C.EN('Listen! Toot, toot, toot!'), C.EN('Mr. Bear plays too loud!')],
    viec: [
      { at: [-8, -.8], face: .15, s: 14, bong: '🎺', anim(v, t) {                                   // biểu diễn trước sân khấu, lắc lư, xoay nghiêng ngửa cổ thổi nốt dài
        const u = t % 5, dai = mem(3, 3.4, u) * (1 - mem(4.6, 5, u)), w = sin(t * 3.2); thoi(v, t, -.06 - dai * .3 + w * .03, 1); v.J.body.rotation.y = 0; v.g.rotation.y = w * .22 * (1 - dai) - dai * .6; v.g.position.y = abs(cos(t * 3.2)) * .08 * (1 - dai); v.J.legL.rotation.x = max(0, w) * -.35 * (1 - dai); v.J.legR.rotation.x = max(0, -w) * -.35 * (1 - dai);
        bay(v, t, 1, .45, 1.9 + dai * .6, 1.9, 1.1, 1.3, .3); } },
      { at: [14.3, .9], face: -1.2, s: 13, bong: '👂', anim(v, t) {                                 // nghe máy hát loa kèn một câu rồi thổi nhại lại
        const u = t % 7, k = mem(3.2, 3.6, u) * (1 - mem(6.5, 7, u)); if (k > .5) { thoi(v, t, -.1 + sin(t * 4) * .05, 1); v.g.rotation.y = sin(t * 2) * .12; bay(v, t, 1, .45, 1.95, 1.9, 1, 1.2, .3); }
        else { v.J.head.rotation.y = .1; v.J.head.rotation.z = .2 + sin(t * 4) * .05; v.J.head.rotation.x = .04; v.toi('armR', -.95, 1.86, .34); v.toi('armL', .56, .85, .35); v.cam(0, -.4, .3, 0, 'armL'); v.J.legR.rotation.x = max(0, sin(t * 6)) * -.25; } } },
      { at: [12.6, 9.1], face: -.7, s: 13, bong: '✨', anim(v, t) {                                 // lau kèn cho bóng loáng rồi soi mặt mình
        const u = t % 6, soi = mem(4, 4.5, u) * (1 - mem(5.6, 6, u)), w = sin(t * 7) * (1 - soi); v.toi('armR', -.42, 1.02 + soi * .3, .5); v.cam(0, -.2 - soi * .15, 1.15, 0); v.do[3].visible = true; const x = .1 + w * .16; v.toi('armL', x, 1.1 + soi * .1, .86); v.do[3].position.set(x, 1.12 + soi * .1, .9); v.do[3].rotation.set(.2, 0, w * .3); v.J.head.rotation.x = .16 - soi * .1; v.J.head.rotation.y = .12; v.J.head.rotation.z = soi * .16; } },
      { at: [.4, -15.3], face: 2.9, s: 12, bong: '😤', anim(v, t) {                                 // tập lấy hơi sau cánh gà: hít thật sâu, phồng ngực, rồi "toét"
        const u = t % 4, hit = mem(0, 1.8, u) * (1 - mem(2, 2.2, u)), k = mem(2, 2.2, u) * (1 - mem(3.5, 3.9, u)); thoi(v, t, .06 - hit * .22 + k * .12 + k * sin(t * 34) * .012, hit * 3); v.J.body.scale.y = 1 + hit * .05; v.g.position.y = hit * .08; bay(v, t, k, .45, 1.6, 1.9, 1, 1, .4); } }
    ],
    look: { kind: 'elephant', s: .92, color: '#c4acec', top: '#e23b52', bottom: '#fffaf0', sleeve: '#e23b52', shoes: '#4a3580', nhac: [{ tay: 'armR', goc: [-.5, -.2, 0], nam: [0, -.12, .3] }, { an: 1 }, { an: 1 }, { an: 1 }],
      extraBody(p) {
        const SK = '#c4acec', RED = '#e23b52';
        // áo đội kèn: khuy vàng, tua ngực, cầu vai, đai trắng
        p.ball(0, .95, .04, .56, RED, { seg: 10, sy: .84 }); p.cyl(0, .55, 0, .56, .21, '#ffffff', { r2: .59, seg: 12, open: 1 }); p.box(0, .58, .58, .2, .15, .06, GOLD);
        for (let i = 0; i < 3; i++) { p.box(0, .84 + i * .15, .575 - abs(i - 1) * .02 - i * .025, .46 - i * .05, .045, .05, GOLD, { flat: 1 }); for (const s of [-1, 1]) p.box(s * (.22 - i * .025), .825 + i * .15, .575 - i * .035, .08, .08, .05, GOLD, { ry: s * .3 }); }
        for (const s of [-1, 1]) { lo(p, s * .46, 1.4, 0, .2, GOLD, { seg: 7, sy: .45 }); for (let i = 0; i < 3; i++) p.box(s * (.56 + (i % 2) * .03), 1.25, -.1 + i * .1, .04, .13, .05, GOLD); }
        p.cyl(0, 1.33, 0, .33, .13, '#ffffff', { r2: .3, seg: 8, open: 1 });
        // đuôi có chùm lông
        p.cyl(0, .8, -.5, .05, .42, SK, { rx: -2.3, seg: 4, open: 1 }); lo(p, 0, .5, -.82, .11, '#8a6be0', { sy: 1.4, seg: 5, rows: 3 });
        // kèn đồng: gốc ở miệng kèn, thân dọc trục z, loa ở đầu
        p.part(0, 0, 0, w => {
          const D = '#d99a1e', X = PI / 2; w.cyl(0, 0, -.06, .075, .1, '#fff0b8', { rx: X, r2: .045, seg: 6, open: 1 }); w.cyl(0, 0, 0, .045, .85, GOLD, { rx: X, seg: 6, open: 1 }); w.cyl(0, -.24, -.02, .045, .62, D, { rx: X, seg: 6, open: 1 }); vong(w, 0, -.12, .6, .12, .045, 6, GOLD, { ry: X }); vong(w, 0, -.12, 0, .12, .045, 6, GOLD, { ry: X });
          for (let i = 0; i < 3; i++) { w.cyl(0, -.32, .14 + i * .15, .068, .4, i % 2 ? '#ffe08a' : GOLD, { seg: 6, open: 1 }); w.box(0, .06, .14 + i * .15, .1, .13, .1, '#e23b52'); }
          w.cyl(0, 0, .72, .05, .26, GOLD, { rx: X, r2: .13, seg: 10, open: 1 }); w.cyl(0, 0, .98, .13, .2, GOLD, { rx: X, r2: .37, seg: 12, open: 1 }); w.raw(rieng('dia', T => new T.CircleGeometry(1, 12)), 0, 0, 1.15, .32, .32, 1, '#b9741f', { flat: 1 }); w.raw(rieng('dia'), 0, 0, 1.155, .14, .14, 1, '#7a4312', { flat: 1 }); vong(w, 0, 0, 1.18, .36, .04, 10, '#ffe08a');
        });
        p.part(0, 0, 0, not('#e23b52')); p.part(0, 0, 0, not('#2fa7e0'));
        p.part(0, 0, 0, w => { w.box(0, -.16, 0, .36, .34, .06, '#7fd8f5'); w.box(0, -.1, .02, .37, .06, .05, '#ffffff'); w.box(.05, -.3, .01, .2, .18, .05, '#a9e6fa', { rz: .3 }); });
      },
      extraHead(p) {
        dauMoi(p); const SK = '#c4acec', DK = '#ad90de', PK = '#ffb9d6';
        lo(p, 0, .56, 0, .66, SK, { seg: 12, rows: 7, sy: .96 });
        // tai to như hai cái quạt
        for (const s of [-1, 1]) { lo(p, s * .88, .58, -.1, .56, SK, { seg: 9, rows: 5, sz: .2, sy: 1.1, ry: -s * .35 }); lo(p, s * .9, .56, -.01, .42, PK, { seg: 8, rows: 4, sz: .16, sy: 1.1, ry: -s * .35 }); eye(p, s, .27, .66, .57, .105); lo(p, s * .45, .44, .47, .12, '#ff94bd', { seg: 5, rows: 3, sz: .4, sy: .75, ry: s * .7 }); p.box(s * .28, .84, .56, .17, .04, .04, '#7c5fb8', { rz: -s * .1, ry: s * .4 }); }
        smile(p, .3, .6, 0, 3, .16, '#8f3f77', .35);
        // vòi cong: chúi xuống rồi vểnh ra trước ngậm kèn
        for (const [y, z, r, i] of [[.5, .62, .2, 0], [.37, .71, .175, 1], [.25, .77, .155, 0], [.16, .82, .135, 1]]) lo(p, 0, y, z, r, i ? DK : SK, { seg: 6, rows: 4 }); p.cyl(0, .13, .8, .115, .12, SK, { rx: PI / 2, r2: .13, seg: 7 });
        // mũ đội kèn cao, vành đen, chùm lông đỏ, đội hơi lệch
        p.cyl(.05, 1.04, -.04, .41, .13, INK, { r2: .4, seg: 11, rz: -.1, open: 1 }); p.cyl(.06, 1.14, -.04, .37, .42, '#ffffff', { r2: .43, seg: 11, rz: -.1, open: 1 }); p.cyl(.1, 1.52, -.04, .45, .08, GOLD, { seg: 10, rz: -.1 }); p.box(.05, 1.06, .36, .5, .05, .26, INK, { rx: .3, rz: -.1 }); star(p, .08, 1.34, .4, .16, GOLD); for (let i = 0; i < 3; i++) lo(p, .13 + i * .03, 1.67 + i * .16, .1 - i * .03, .16 - i * .02, i % 2 ? '#ff7a8b' : '#e23b52', { sy: 1.15, seg: 5 });
      } } });

  // ================= Cô Chim Sơn Ca =================
  // hát: ha = mỏ mở 0..1, micro kề mỏ, cúi hay ngửa đầu thì micro theo
  const hat = (v, t, ha) => { const n = v.J.head.rotation.x + .04; v.dau[0].rotation.x = ha * .5; v.toi('armR', -.24, 1.27 - n * .9, .8 + n * .35); v.cam(0, .16, 0, -.3); };
  C.npc({ id: 'nmusic2', name: 'Cô Chim Sơn Ca', block: 'music', at: [-2, -.8], face: 0, areas: ['phonics', 'en'], face2: '🐤',
    hello: ['Là lá la! Con ơi, con hát với cô một câu đi nào!', 'Sáng nào cô cũng gọi ông mặt trời dậy bằng nốt cao vút!', 'Cô vừa hát xong, bông hoa kia nghiêng đầu nghe đấy con.', 'Voi Thổi Kèn tập chăm lắm, thổi cả lúc đang tắm cơ!', 'Có hôm Gấu Trống Bùm mượn micro của cô để... gõ thử!'],
    helloEn: [C.EN('La la la! Sing with me!'), C.EN('I am a little yellow bird!'), C.EN('I sing for the flowers.'), C.EN('Mr. Bear, not my microphone!')],
    viec: [
      { at: [-2, -.8], face: 0, s: 14, bong: '🎤', anim(v, t) {                                     // hát trước sân khấu, cánh trái xoè theo giai điệu, ngân nốt cao thì kiễng chân
        const u = t % 6, cao = mem(3.6, 4.1, u) * (1 - mem(5.4, 6, u)), w = sin(t * 2.4); v.J.head.rotation.x = -.04 - cao * .22; v.J.head.rotation.y = 0; v.J.head.rotation.z = w * .07 * (1 - cao); hat(v, t, cao ? .55 + cao * .4 : .25 + abs(sin(t * 5)) * .5);
        v.toi('armL', .95, 1.25 + cao * .75 + w * .16, .35); v.g.rotation.y = w * .18 * (1 - cao); v.g.position.y = cao * .12; v.not(v.n0, (t * .5) % 1, .75, 2.1, .8, .5, 1.1, .2); v.not(v.n0 + 1, (t * .5 + .5) % 1, -.75, 2.1, .8, -.6, 1, .2); } },
      { at: [-12.7, 11], face: -.75, s: 13, bong: '🌷', anim(v, t) {                                // cúi xuống hát ru khóm hoa, vỗ về bằng cánh
        const w = sin(t * 1.6); v.g.rotation.y = -.3 + w * .1; v.J.body.rotation.x = .1; v.J.head.rotation.x = .2 + w * .03; v.J.head.rotation.y = 0; v.J.head.rotation.z = w * .14; hat(v, t, .2 + abs(sin(t * 2.4)) * .35); v.toi('armL', .55 + w * .2, .95 + abs(w) * .1, .8); v.not(v.n0, (t * .35) % 1, -.75, 1.6, 1, -.3, .7, .5); } },
      { at: [-13.4, -.9], face: .7, s: 12, bong: '🎵', anim(v, t) {                                  // nhún chân theo máy gõ nhịp, đánh nhịp bằng cánh, ngân nga khẽ
        const f = t * 4, w = sin(f); v.toi('armL', .75 + w * .25, 1.35 + abs(cos(f)) * .5, .5); v.toi('armR', -.5, 1.15, .6); v.cam(0, .25, 0, -.1); v.J.legR.rotation.x = max(0, w) * -.4; v.J.head.rotation.z = w * .1; v.J.head.rotation.y = 0; v.dau[0].rotation.x = max(0, w) * .22; v.g.position.y = abs(w) * .05; } },
      { at: [5.3, -4.5], face: .1, s: 12, bong: '🔊', anim(v, t) {                                  // thử micro cạnh loa: gõ gõ, "a lô", rồi ghé tai nghe
        const u = t % 5; if (u < 1.8) { v.toi('armR', -.3, 1.4, .8); v.cam(0, .25, 0, -.1); const k = abs(sin(u * 7)); v.toi('armL', -.02 + k * .22, 1.95, .95); v.J.head.rotation.x = .12; v.J.head.rotation.y = -.2; }
        else if (u < 3.4) { v.J.head.rotation.x = 0; v.J.head.rotation.y = 0; v.J.head.rotation.z = 0; hat(v, t, abs(sin((u - 1.8) * 5.9)) * .8); v.toi('armL', .7, .95, .3); v.not(v.n0, (u - 1.8) / 1.6, .75, 2.1, .9, .4, .9, .3); }
        else { v.J.head.rotation.y = .1; v.J.head.rotation.x = 0; v.J.head.rotation.z = .24; v.toi('armR', -.55, 1.05, .5); v.cam(0, .3, 0, 0); v.toi('armL', .85, 1.95, .25); } } }
    ],
    look: { kind: 'duck', s: 1, color: '#ffd93b', top: '#ffd93b', bottom: '#6a4fd0', sleeve: '#ffd93b', shoes: '#ff8f3a', nhac: [{ tay: 'armR', goc: [.45, 0, .1] }, { gan: 'armR' }, { gan: 'armL' }, { an: 1 }, { an: 1 }],
      extraBody(p) {
        const Y = '#ffd93b', V = '#6a4fd0', V2 = '#8f78ea';
        // váy dạ hội tím lấp lánh sao, dây ngọc trai
        p.ball(0, .98, .03, .53, Y, { seg: 10, sy: .92 }); lo(p, 0, 1.14, .17, .42, '#fff3bf', { seg: 8, rows: 5, sy: .75 });
        p.cyl(0, .66, 0, .6, .38, V, { r2: .52, seg: 12, open: 1 }); p.cyl(0, .26, 0, .84, .42, V, { r2: .59, seg: 14, open: 1 }); p.cyl(0, .2, 0, .87, .1, V2, { r2: .84, seg: 14, open: 1 }); p.cyl(0, .98, 0, .55, .08, GOLD, { r2: .54, seg: 12, open: 1 });
        for (const [f, y] of [[-.5, .42], [.15, .6], [.75, .38], [2.3, .45], [-2.4, .5], [3.1, .4]]) { const R = .885 - (y - .2) * .58; star(p, sin(f) * R, y, cos(f) * R, .11, '#ffe89a', f); }
        for (let i = -3; i <= 3; i++) lo(p, sin(i * .34) * .43, 1.27 + i * i * .014, .1 + cos(i * .34) * .4, .055, '#ffffff', { seg: 5, rows: 3 });
        // đuôi lông xoè
        for (let i = -1; i <= 1; i++) lo(p, i * .22, .98 + (i ? 0 : .1), -.78, .16, i ? '#ffb52e' : '#ffc933', { sz: 2.6, sy: .4, rx: .5, ry: -i * .35, rows: 5 });
        // micro to: gốc ở bàn tay, dựng đứng
        p.part(0, 0, 0, w => { w.cyl(0, -.22, 0, .07, .56, '#4a3580', { r2: .1, seg: 8 }); w.cyl(0, .02, 0, .1, .05, '#ff5d9a', { seg: 8, open: 1 }); w.cyl(0, .32, 0, .15, .09, GOLD, { seg: 10 }); lo(w, 0, .52, 0, .2, '#cdd6e6', { seg: 9, rows: 6, top: '#f7faff' }); w.cyl(0, .5, 0, .207, .04, '#8f9ab3', { seg: 9, open: 1 }); });
        // cánh: lông xếp lớp trên mỗi cánh tay
        for (const s of [-1, 1]) p.part(0, 0, 0, w => { lo(w, s * .04, -.32, -.04, .2, Y, { sy: 1.9, sz: 1.3, seg: 7, rows: 5 }); for (let i = 0; i < 3; i++) lo(w, s * .05, -.38 - i * .13, -.2 + i * .03, .11, i % 2 ? '#ffc933' : '#ffb52e', { sy: 2, sz: 1.2, rx: .5 - i * .12, seg: 5 }); });
        p.part(0, 0, 0, not('#ff5d9a')); p.part(0, 0, 0, not('#8a5cf0'));
      },
      extraHead(p) {
        dauMoi(p); const Y = '#ffd93b', O = '#ff8f3a';
        lo(p, 0, .56, 0, .62, Y, { seg: 12, rows: 8, sy: .96 }); for (const s of [-1, 1]) { eye(p, s, .25, .66, .54, .105); for (const k of [0, 1]) p.box(s * (.36 + k * .035), .72 - k * .07, .53 - k * .02, .13, .03, .03, INK, { rz: s * (.55 - k * .35), ry: s * .5 }); lo(p, s * .41, .47, .44, .12, '#ff9a76', { sz: .4, sy: .7, ry: s * .7 }); lo(p, s * .62, .56, -.12, .13, '#ffb52e', { seg: 5, sy: 1.4, sz: 1.2 }); lo(p, s * .62, .38, .03, .07, '#ffffff', { seg: 5, rows: 3 }); }
        // mào lông dựng đứng
        for (const [x, y, z, k] of [[0, 1.27, .08, 0], [-.13, 1.2, .02, 1], [.13, 1.2, .02, 1], [0, 1.17, -.18, 1]]) lo(p, x, y, z, .1, k ? '#ff9f2e' : '#ffb52e', { seg: 5, sy: 2.3, rx: -.2 + z - .1, rz: -x * 3.4 });
        // nơ hồng
        for (const s of [-1, 1]) p.cone(.34 + s * .13, 1.08 - s * .05, .24, .13, .24, '#ff5d9a', { seg: 6, rz: s * PI / 2 - .4 }); lo(p, .34, 1.08, .25, .07, '#ffe08a', { seg: 5, rows: 3 });
        // mỏ trên cố định, họng đỏ; mỏ dưới mở ra khép vào khi hát
        p.cone(0, .5, .54, .17, .4, O, { rx: PI / 2 + .1, seg: 6, sy: .7 }); lo(p, 0, .43, .58, .11, '#c2354f', { sy: .7 });
        p.part(0, .42, .54, w => w.cone(0, 0, 0, .12, .3, '#f27a24', { rx: PI / 2 + .12, seg: 6 }));
      } } });

  // ================= Anh Gấu Trống Bùm =================
  // hai dùi: tay (x, y, z), góc dùi; h: 0 chạm, 1 giơ cao
  const HAI = [-1, 1], go = (t, f, le) => abs(sin(t * f + (le ? PI / 2 : 0)));
  const dui = (v, s, x, y, z, rx, rz) => { const L = s > 0; v.toi(L ? 'armL' : 'armR', x, y, z); v.cam(L ? 1 : 0, rx, 0, rz); };
  const trong = (v, t) => { for (const s of HAI) { const h = go(t, 7, s > 0); dui(v, s, s * .55, 1.08 + h * .3, .42, 1.55 - h * .8, s * .62); } };
  C.npc({ id: 'nmusic3', name: 'Anh Gấu Trống Bùm', block: 'music', at: [2.2, -.8], face: 0, areas: ['toan', 'rb'], face2: '🥁',
    hello: ['Bùm chát bùm! Anh là Gấu Trống Bùm, gõ gì cũng ra nhạc!', 'Anh đội cái nồi này để lúc nào cũng có trống mà gõ!', 'Anh gõ thử bánh mì rồi, nó kêu "xộp" một tiếng, chán ghê!', 'Anh bùm to quá, Voi con nhảy dựng, kèn kêu "toét" luôn!', 'Cô Sơn Ca giấu micro kỹ lắm, chắc sợ anh gõ tiếp đó.'],
    helloEn: [C.EN('Boom boom! I am Drummer Bear!'), C.EN('Look! A pot on my head!'), C.EN('I can drum on everything!'), C.EN('Baby Elephant, play with me!')],
    viec: [
      { at: [2.2, -.8], face: 0, s: 14, bong: '🥁', anim(v, t) {                                    // giữ nhịp cho cả ban nhạc, hết câu lại cốc hai cái lên nồi
        const u = t % 5; v.J.head.rotation.y = 0; v.J.head.rotation.x = .1; if (u < 3.6) { trong(v, t); v.J.head.rotation.z = sin(t * 7) * .1; v.J.legL.rotation.x = max(0, sin(t * 7)) * -.3; } else { for (const s of HAI) { const h = go(u, 9, s > 0); dui(v, s, s * .86, 2.15 + h * .1, .2, -.1, s * (.28 - h * .5)); } v.J.head.rotation.x = -.05; v.J.head.rotation.z = 0; v.g.position.y = abs(sin(u * 9)) * .06; }
        v.not(v.n0, (t * .6) % 1, .5, 1.4, .8, .8, 1.3, .2); } },
      { at: [13.2, -10.8], face: 3.4, s: 13, bong: '💥', anim(v, t) {                               // vung hết cỡ nện vào mép cái trống khổng lồ
        const u = (t * .8) % 1, h = u < .6 ? sin(u / .6 * PI / 2) : max(0, 1 - (u - .6) / .1), no = u > .7 ? 1 - (u - .7) / .3 : 0; v.g.rotation.y = 1.75; v.J.body.rotation.x = .1 - h * .16; v.J.head.rotation.x = .06 - h * .2; v.J.head.rotation.y = 0; for (const s of HAI) dui(v, s, s * (.3 + h * .32), 1.6 + h * .5, .84 - h * .22, 1.52 - h * 1.4, s * -.1); v.g.position.y = h * .06 + no * .1 * abs(sin(no * 9)); v.not(v.n0, no ? 1 - no : 0, .2, 2, 1.3, .2, 1.4, .2); } },
      { at: [-12.5, 8.2], face: .1, s: 12, bong: '🪑', anim(v, t) {                                  // một dùi gõ ghế băng "cộc", một dùi gõ trống "tùng", rồi nghiêng tai nghe
        const u = t % 4, nghe = mem(2.6, 2.9, u) * (1 - mem(3.7, 4, u)), h = nghe > .1 ? .9 : go(t, 5, 0), k = nghe > .1 ? .9 : go(t, 5, 1); v.J.body.rotation.z = .08; v.J.head.rotation.x = .16; v.J.head.rotation.y = -.55; v.J.head.rotation.z = nghe * .3; dui(v, -1, -.92, 1.06 + h * .38, .16, .1, 2.08 - h * .85); dui(v, 1, .55, 1.08 + k * .3, .42, 1.55 - k * .8, .62); } },
      { at: [13.9, 15.6], face: .5, s: 12, bong: '🔔', anim(v, t) {                                 // gõ cột đèn nốt nhạc: keng, keng, rồi nhún nhảy
        const h = go(t, 5, 0); v.J.head.rotation.y = .5; v.J.head.rotation.z = sin(t * 5) * .08; dui(v, 1, .85 - h * .2, 1.6, .15 + h * .15, .2, -1.05 + h * .75); dui(v, -1, -.62, 1.3 + sin(t * 5) * .15, .5, .5, .35); v.J.legR.rotation.x = max(0, sin(t * 5)) * -.35; v.g.position.y = abs(cos(t * 5)) * .05; v.not(v.n0, (t * .6) % 1, 1.2, 1.9, .3, -.2, 1.2, .3); } }
    ],
    look: { kind: 'bear', s: 1.16, color: '#9a5f38', top: '#ff9a2e', bottom: '#2f7fd0', sleeve: '#ff9a2e', shoes: '#e23b52', nhac: [{ tay: 'armR', goc: [.75, 0, .25] }, { tay: 'armL', goc: [.75, 0, -.25] }, { an: 1 }],
      extraBody(p) {
        const F = '#9a5f38';
        p.ball(0, .92, 0, .58, '#ff9a2e', { seg: 10, sy: .88 }); for (const [y, r] of [[.74, .565], [1.16, .53]]) p.cyl(0, y, 0, r, .09, '#fff3d8', { r2: r * .985, seg: 12, open: 1 }); lo(p, 0, .72, -.6, .16, F);
        // trống đeo trước bụng, quai chéo hai vai
        for (const s of [-1, 1]) for (const k of [-1, 1]) { p.box(s * .27, .7, k * .575, .11, .52, .05, '#2f7fd0', { rx: k * -.17 }); p.box(s * .27, 1.2, k * .485, .11, .32, .05, '#2f7fd0', { rx: k * -.535 }); }
        p.cyl(0, .56, .82, .4, .38, '#e23b52', { seg: 14, open: 1 }); for (const y of [.54, .88]) p.cyl(0, y, .82, .43, .08, GOLD, { seg: 14 }); p.cyl(0, .95, .82, .37, .025, '#fffaf0', { seg: 14, flat: 1 });
        for (let i = 0; i < 9; i++) { const f = -1.75 + i * .4375; p.at(sin(f) * .405, .61, .82 + cos(f) * .405, f, w => w.box(0, 0, 0, .04, .28, .025, '#fff3d8', { rz: i % 2 ? .4 : -.4 })); }
        // dùi trống to đầu tròn
        for (const col of ['#2fc1b8', '#ff5d9a']) p.part(0, 0, 0, w => { w.cyl(0, -.2, 0, .055, .82, '#f3d49a', { r2: .042, seg: 6 }); w.cyl(0, -.1, 0, .068, .2, col, { seg: 6, open: 1 }); lo(w, 0, .68, 0, .13, '#fff3d8', { seg: 7, rows: 5 }); });
        p.part(0, 0, 0, not('#e23b52'));
      },
      extraHead(p) {
        dauMoi(p); const F = '#9a5f38', M = '#aebdd2', D = '#7f90aa', K = '#ffe6c4';
        lo(p, 0, .54, 0, .64, F, { seg: 14, rows: 9, sy: .96 });
        for (const s of [-1, 1]) { lo(p, s * .6, .86, 0, .2, F, { seg: 7, rows: 5, sz: .6 }); lo(p, s * .61, .86, .07, .12, '#ffb58f', { sz: .5 }); eye(p, s, .24, .63, .56, .1); lo(p, s * .43, .42, .45, .12, '#ff8f7a', { sz: .4, sy: .75, ry: s * .7 }); p.box(s * .25, .81, .55, .2, .06, .06, '#5e3518', { rz: -s * .1, ry: s * .3 }); }
        // mõm kem, mũi to, cười toe toét
        lo(p, 0, .38, .5, .29, K, { seg: 9, rows: 6, sy: .78, sz: .75 }); lo(p, 0, .5, .7, .1, INK, { sy: .8 }); for (const [w, y, z, c] of [[.17, .355, .73, '#8f2636'], [.085, .27, .705, '#ff8f9c']]) p.raw(rieng('cuoi', T => new T.CircleGeometry(1, 9, PI, PI)), 0, y, z, w, w * .95, 1, c, { rx: .5, flat: 1 });
        // cái nồi úp trên đầu làm mũ: vành, đáy phẳng, cán dài chìa ra sau
        p.cyl(0, .92, -.03, .6, .1, D, { seg: 14 }); p.cyl(0, 1, -.03, .56, .42, M, { r2: .53, seg: 14, top: '#dfe8f4', open: 1 }); p.cyl(0, 1.41, -.03, .53, .04, '#eef4fb', { seg: 14, flat: 1 }); p.raw(rieng('nam', T => new T.CircleGeometry(1, 12).rotateX(-PI / 2)), 0, 1.455, -.03, .32, 1, .32, M, { flat: 1 });
        p.at(0, 1.15, -.03, PI + .75, w => { w.box(0, 0, .6, .17, .1, .24, D); w.cyl(0, .05, .66, .07, .62, '#3b2f52', { rx: PI / 2 - .12, r2: .09, seg: 7 }); }); star(p, 0, 1.21, .54, .17, GOLD);
      } } });
  // chỗ của hai nốt nhạc trong danh sách đồ nghề
  const f1 = C.villager; C.villager = look => { const v = f1(look); if (look.nhac && v.do) v.n0 = look.nhac.findIndex(d => d.an); return v; };
})();

