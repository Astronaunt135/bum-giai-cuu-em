// Nhiệm vụ "Người báo thời tiết và chiếc bồn tắm lạ": xem mây, xoay chong chóng vịt đón gió, đặt cốc đo mưa, chọn đồ cho các bạn thú.
// Rồi trời nắng chang chang mà cốc đo mưa lại đầy: hoá ra Ếch Con đang tắm trong đó! Bé đọc bản đồ thời tiết, chở Ếch tới đúng nơi có mưa.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WATER = '#3fa9f0', DEEP = '#2f6fd8', SUN = '#ffd23f', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n), quiet = p => { if (p && p.catch) p.catch(() => {}); };

  // ---------- câu nói
  const T = {
    toi: 'Con chạy tới lều thời tiết nhé.',
    may1: 'Mỗi đám mây báo cho mình một điều.', may2: 'Con mang mây tới đúng ô thời tiết nhé.', mayOk: 'Con đọc được mây rồi đó!', mayOk2: 'Có giông thì mình vào nhà ngay con nhé.',
    l_dep: 'Mây trắng xốp là trời đẹp.', l_mua: 'Mây xám dày là sắp có mưa.', l_giong: 'Có chớp, có sấm là trời đang có giông.',
    vong1: 'Con có biết mưa từ đâu tới không?', vong2: 'Con đi theo thứ tự, bắt đầu từ mặt trời nhé.', vongOk: 'Mưa xong, nước lại chảy ra biển.', vongSom: 'Vẫn còn một chuyện xảy ra trước đó.',
    gio1: 'Con nhìn lá và cờ đang bay về đâu.', gio2: 'Con xoay cho mặt chong chóng nhìn về phía gió tới.', gio3: 'Lần này chỉ có lá cờ báo gió thôi.', gio4: 'Lá cờ cho biết gió hôm nay.', gio5: 'Ngày mai, gió sẽ thổi ngược lại.', gio6: 'Con xoay chong chóng để đón gió ngày mai.',
    gioS: 'Chong chóng đang nhìn về phía con.', gioN: 'Chong chóng đang nhìn về phía tên lửa.', gioE: 'Chong chóng đang nhìn về phía ngôi nhà.', gioW: 'Chong chóng đang nhìn về phía cái cây.',
    tuE: 'Cờ bay về phía cây, nên gió tới từ phía nhà.', tuW: 'Cờ bay về phía nhà, nên gió tới từ phía cây.', maiE: 'Vậy ngày mai gió tới từ phía cây.', maiW: 'Vậy ngày mai gió tới từ phía nhà.', gioOk: 'Vù vù! Chong chóng vịt quay tít rồi!',
    coc1: 'Đây là cốc đo mưa, để biết mưa nhiều hay ít.', coc2: 'Con chọn chỗ đặt cốc để hứng mưa cho đúng.', cocMai: 'Mái che hết mưa, cốc sẽ khô queo.', cocCay: 'Lá cây che mất nhiều giọt mưa.', cocMep: 'Nước trên mái dồn xuống đây, cốc đầy quá mức.', cocTrong: 'Mình cần chỗ trống, mưa rơi thẳng vào cốc.',
    mua: 'Mưa rồi! Con xem nước trong cốc dâng lên kìa!',
    do1: 'Đây là mưa của mấy ngày qua.', do2: 'Con đi từ cốc ít nước nhất đến cốc nhiều nhất.', do3: 'Xanh đậm là mưa sáng, xanh nhạt là mưa chiều.', do4: 'Con cộng lại, rồi đi từ ít đến nhiều nhé.', doSai: 'Vẫn còn cốc ít nước hơn.', doOk: 'Cốc nào nhiều nước nhất là hôm đó mưa to nhất.',
    ban: 'Con mang đồ tới bạn đang cần nhé.', ban3: 'Con xem mây, cốc và chong chóng ở chỗ mỗi bạn.', banOk: 'Ai cũng có đồ hợp thời tiết rồi!',
    b_mua: 'Bạn Mèo đang ở chỗ có mưa.', b_nang: 'Bạn Heo đang ở chỗ nắng chang chang.', b_lanh: 'Bạn Thỏ đang ở chỗ gió lạnh.',
    d_mua: 'Mây đen, cốc đầy nước, nên chỗ Mèo có mưa.', d_nang: 'Trời không mây, cốc khô, nên chỗ Heo có nắng.', d_lanh: 'Chong chóng quay tít, có tuyết, nên chỗ Thỏ gió lạnh.',
    la: 'Ơ kìa! Trời nắng mà cốc đo mưa lại đầy!', la2: 'Con lại gần xem ai ở trong đó nhé.', ech1: 'Ộp! Đừng nhìn, tớ đang tắm mà!', ech2: 'Tớ nhảy vào cốc nên nước dâng lên đó.', ech3: 'Tớ thích mưa lắm, mà ở đây tạnh mất rồi.',
    xe: 'Con lên xe, chở Ếch đi tìm mưa nhé!', di1: 'Con lái tới chỗ mây đang mưa nhé.', di2: 'Con nhìn mây, rồi lái tới chỗ có mưa nhé.', di3: 'Ếch thích mưa, nhưng sợ sấm chớp lắm.', di4: 'Con lái tới chỗ hợp với Ếch nhé.',
    o_dep: 'Chỗ này mây trắng, nên không có mưa.', o_nang: 'Chỗ này trời nắng, nên không có mưa.', o_giong: 'Chỗ này có mưa, nhưng có cả sấm chớp.', o_tim: 'Con tìm chỗ có mây xám dày nhé.', o_tim3: 'Con tìm mây đang mưa mà không có chớp.',
    toiNoi: 'Tới nơi rồi! Con mang Ếch vào sân nhé.', nha: 'Ộp ộp! Cả nhà tớ ở đây nè!', nhay: 'Con nhảy vào vũng nước cùng nhà Ếch nhé!', ton: 'Ha ha! Ướt hết cả rồi!', tanh: 'Mưa tạnh, nắng lên rồi!', vuon: 'Nhà Ếch tặng con cả vườn chong chóng nè!',
  };
  const MAY = {
    dep: ['Mây trắng, xốp như bông gòn.', 'Mây trắng nhỏ, bay thong thả.'], mua: ['Mây xám dày, che kín mặt trời.', 'Mây xám nặng trĩu nước.'], giong: ['Mây đen cao như tháp, có tia chớp.', 'Mây đen kêu ầm ầm, có tia chớp.'],
  };
  const VONG = [['mặt trời làm nước ấm lên', 'Mặt trời làm nước biển ấm lên.'], ['hơi nước bay lên trời', 'Nước biến thành hơi, bay lên cao.'], ['hơi nước tụ thành mây', 'Hơi nước gặp lạnh, tụ lại thành mây.'], ['mưa rơi xuống', 'Mây nặng quá thì mưa rơi xuống.']];
  const DO = { ao: ['mua', 'chiếc áo mưa', 'Áo mưa giữ cho người khô ráo.'], ung: ['mua', 'đôi ủng', 'Ủng giúp chân không bị ướt.'], mu: ['nang', 'chiếc mũ rộng vành', 'Mũ rộng vành để che nắng.'], kinh: ['nang', 'cái kính râm', 'Kính râm giúp mắt đỡ chói nắng.'], khan: ['lanh', 'chiếc khăn len', 'Khăn len giữ ấm cổ khi trời lạnh.'], len: ['lanh', 'chiếc mũ len', 'Mũ len giữ ấm đầu khi trời lạnh.'] };
  const S = {
    day: i => `Đây là lúc ${VONG[i][0]}.`, toi: i => `Bây giờ tới lúc ${VONG[i][0]}.`, vach: n => `Cốc này có ${N[n]} vạch nước.`, tong: (a, b) => `${cap(N[a])} vạch thêm ${N[b]} vạch là ${N[a + b]} vạch.`, mon: k => `Đây là ${DO[k][1]}.`,
  };
  const story = h => [`${h} ơi, chú đoán thời tiết bằng đuôi, mà toàn đoán sai!`, 'Hôm nay con làm người báo thời tiết giúp chú nhé?'], end = 'Con báo thời tiết giỏi quá! Từ nay đuôi chú chỉ để vẫy thôi.';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const sun = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${range(0, 7).map(i => `<path d="M0 -31V-44" transform="rotate(${i * 45})" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M0 -31V-44" transform="rotate(${i * 45})" stroke="#ff9f2e" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle r="25" fill="${SUN}" ${st}/></g>`;
  const may = (x, y, k, c) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-42 24C-64 24 -64 -6 -42 -8C-40 -32 -8 -38 2 -20C16 -34 42 -22 38 -4C60 -4 60 24 40 24Z" fill="${c}" ${st}/>`;
  const giot = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -14C7 -4 11 1 11 7A11 11 0 0 1 -11 7C-11 1 -7 -4 0 -14Z" fill="${WATER}" stroke="${INK}" stroke-width="4"/>`, chop = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M6 -26L-16 6H-2L-8 32L18 -4H4L14 -26Z" fill="${SUN}" ${st}/>`;
  const cardS = {
    dep: svg(140, 130, 140, sun(92, 46, .85) + may(62, 84, .95, '#ffffff')), nang: svg(140, 130, 140, sun(70, 65, 1.3)), may: svg(140, 130, 140, may(70, 66, 1.2, '#ffffff')),
    mua: svg(140, 130, 140, may(70, 46, 1.15, '#8a97b0') + giot(38, 96) + giot(70, 108) + giot(102, 96)), giong: svg(140, 130, 140, may(70, 44, 1.15, '#5b5f82') + chop(72, 92, 1) + giot(34, 96) + giot(108, 96)),
  };
  const bien = (c = WATER) => `<path d="M6 108Q20 96 34 108T62 108T90 108T118 108T144 108V144H6Z" fill="${c}" ${st}/>`;
  const vong = [svg(150, 150, 140, bien() + sun(75, 50, 1.05)), svg(150, 150, 140, bien() + [36, 75, 114].map(x => `<path d="M${x} 92C${x - 16} 78 ${x + 16} 66 ${x} 52C${x - 12} 42 ${x + 6} 34 ${x} 26" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 92C${x - 16} 78 ${x + 16} 66 ${x} 52C${x - 12} 42 ${x + 6} 34 ${x} 26" fill="none" stroke="#d8f4ff" stroke-width="7" stroke-linecap="round"/>`).join('')), svg(150, 150, 140, bien() + may(75, 48, 1.2, '#ffffff')), svg(150, 150, 140, bien() + may(75, 38, 1.15, '#8a97b0') + giot(42, 82) + giot(75, 88) + giot(108, 82))];
  const xoay = k => svg(100, 100, 84, `<g transform="${k > 0 ? '' : 'translate(100 0) scale(-1 1)'}"><path d="M86 34C88 84 22 88 21 50" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M86 34C88 84 22 88 21 50" fill="none" stroke="#ff7a3d" stroke-width="11" stroke-linecap="round"/><path d="M20 12L42 48H2Z" fill="#ff7a3d" ${st}/></g>`);   // vòng ra phía trước mặt bé rồi sang trái (k > 0) hoặc sang phải, đúng chiều vịt quay
  // ba dụng cụ báo thời tiết của mức 3
  const cocS = (x, l) => `<rect x="${x}" y="30" width="34" height="70" rx="5" fill="#ffffff" ${st}/>${l ? `<rect x="${x + 4}" y="${98 - l}" width="26" height="${l}" fill="${WATER}"/>` : ''}<path d="M${x + 22} 46h10M${x + 22} 60h10M${x + 22} 74h10" stroke="${INK}" stroke-width="3"/>`;
  const quat = (x, y, w) => `<g transform="translate(${x} ${y})"><path d="M0 0V46" ${st} stroke-width="8"/>${range(0, 3).map(i => `<path d="M0 0C6 -10 20 -14 26 -4C20 2 10 4 0 0Z" transform="rotate(${i * 90 + 20})" fill="${['#ff5d5d', SUN, '#4db8f5', '#7ed957'][i]}" stroke="${INK}" stroke-width="4"/>`).join('')}${w ? `<path d="M-36 -14A38 38 0 0 1 -8 -37M36 14A38 38 0 0 1 8 37" fill="none" stroke="#4d8fd8" stroke-width="6" stroke-linecap="round"/>` : ''}</g>`;
  const tuyet = (x, y) => range(0, 2).map(i => `<path d="M${x - 14} ${y}H${x + 14}" transform="rotate(${i * 60} ${x} ${y})" stroke="#4d9fe8" stroke-width="6" stroke-linecap="round"/>`).join('');
  const DUNG = { mua: svg(200, 124, 190, may(58, 56, .95, '#6f7a96') + cocS(144, 60)), nang: svg(200, 124, 190, sun(58, 62, 1.05) + cocS(144, 0)), lanh: svg(200, 124, 190, tuyet(44, 34) + tuyet(76, 82) + tuyet(26, 88) + quat(146, 52, true)) };

  // ---------- vật 3D
  const bolt = (p, x, y, z, s = 1) => { const T3 = p.T, sh = new T3.Shape([[.18, 1], [-.5, 0], [-.06, 0], [-.3, -.95], [.52, .22], [.08, .22], [.46, 1]].map(a => new T3.Vector2(a[0] * s, a[1] * s))); p.raw(new T3.ExtrudeGeometry(sh, { depth: .22, bevelEnabled: false }), x, y, z, 1, 1, 1, SUN, { flat: 1 }); };
  const TONE = { dep: ['#eaf4ff', '#ffffff'], mua: ['#7d8aa6', '#a9b4ca'], giong: ['#4b4f72', '#7a7fa3'] };
  // đám mây có mặt: đẹp thì cười, mưa thì phụng phịu, giông thì cau có
  const cloud = (k, big = 0) => p => {
    const [a, b] = TONE[k], l = [[0, 0, 0, .8], [-.85, -.12, 0, .58], [.85, -.12, 0, .6], [-.4, .42, -.12, .58], [.45, .5, -.12, .64], [0, -.22, .1, .66]]; if (k === 'giong') l.push([0, 1.05, -.15, .62], [.3, 1.5, -.15, .46]); if (big) l.push([-1.4, -.2, -.1, .4], [1.42, -.2, -.1, .42]);
    for (const [x, y, z, r] of l) p.ball(x, y, z, r, a, { seg: 12, top: b, flat: 1 });
    for (const s of [-1, 1]) { if (k === 'dep') p.raw(new p.T.TorusGeometry(.12, .042, 5, 8, PI), s * .3, .08, .74, 1, 1, 1, INK, { flat: 1 }); else p.ball(s * .3, .1, .74, .1, INK, { seg: 8, sy: 1.2 }); if (k !== 'dep') p.box(s * .32, .28, .76, .28, .06, .05, INK, { rz: s * (k === 'giong' ? .5 : -.4) }); p.ball(s * .56, -.1, .62, .12, '#ff9fb2', { seg: 7, sz: .4 }); }
    p.raw(new p.T.TorusGeometry(.13, .04, 5, 8, PI), 0, k === 'dep' ? -.08 : -.2, .78, 1, 1, 1, INK, { flat: 1, rz: k === 'dep' ? PI : 0 }); if (k === 'giong') { bolt(p, -.5, -1.15, .3, .72); bolt(p, .6, -1.1, .3, .58); }
    if (k === 'mua') for (const x of [-.7, 0, .7]) { p.ball(x, -1.08, .1, .12, WATER, { seg: 7, sy: 1.3 }); p.cone(x, -1.02, .1, .1, .28, WATER, { seg: 7 }); }
  };
  const R0 = .85, H0 = 2.7;                                                    // cốc đo mưa: bán kính, chiều cao
  const VK = H0 / 10.8, gauge = (a = 0, b = 0) => p => {
    p.cyl(0, 0, 0, 1.12, .24, '#ff8a3d', { seg: 22 }); p.raw(new p.T.CylinderGeometry(R0 + .05, R0 + .05, H0, 18, 1, true, PI / 2, PI), 0, .24 + H0 / 2, 0, -1, 1, 1, '#f2fbff', { flat: 1 }); p.raw(new p.T.CylinderGeometry(R0 + .06, R0 + .06, H0, 18, 1, true, PI / 2, PI), 0, .24 + H0 / 2, 0, 1, 1, 1, '#d5e6f2', { flat: 1 });
    p.ring(0, .24 + H0, 0, R0 + .06, .09, '#ff8a3d', { rx: PI / 2, seg: 22 }); if (a) p.cyl(0, .24, 0, R0, a * VK, DEEP, { seg: 20, top: '#4a8cf0' }); if (b) p.cyl(0, .24 + a * VK, 0, R0, b * VK, '#7fd6ff', { seg: 20, top: '#aee8ff' });
    p.at(0, .24, 0, .62, q => { q.box(0, 0, R0 + .02, .5, H0, .07, '#ffffff'); for (let i = 1; i <= 10; i++) q.box(i % 5 ? .1 : .04, i * VK - .03, R0 + .07, i % 5 ? .28 : .4, .06, .03, i % 5 ? INK : '#f0344b', { flat: 1 }); });
  };
  const glass = r => { const T3 = window.THREE, g = new T3.Mesh(new T3.CylinderGeometry(R0 + .04, R0 + .04, H0, 24, 1, true), new T3.MeshLambertMaterial({ color: '#e6f8ff', transparent: true, opacity: .25, depthWrite: false, side: T3.DoubleSide })); g.position.y = .24 + H0 / 2; r.g.add(g); return r; };
  // chong chóng hình vịt phi công, mặt nhìn về +z, cánh quạt ở mỏ. sp.v: tốc độ quay
  const duck = (sp, body = SUN) => p => {
    p.cyl(0, 0, 0, .85, .22, '#8a5a34', { seg: 16 }); p.cyl(0, .2, 0, .12, 1.7, '#fffaf0', { seg: 8 }); p.ball(0, 2.35, 0, .72, body, { seg: 14, sy: .82, sz: 1.35 }); p.ball(0, 3.05, .75, .55, body, { seg: 14 }); p.cone(0, 2.45, -.85, .4, .95, body, { seg: 8, rx: -1.15 });
    p.ring(0, 2.68, .62, .43, .12, '#ff5d5d', { rx: PI / 2 - .3, seg: 14 });
    for (const s of [-1, 1]) { p.ball(s * .72, 2.4, -.1, .42, '#ffb52e', { seg: 9, sx: 1, sy: .6, sz: 1.35 }); p.ball(s * .27, 3.22, 1.18, .16, '#ffffff', { seg: 9 }); p.ball(s * .27, 3.22, 1.3, .09, INK, { seg: 7 }); p.ring(s * .27, 3.22, 1.2, .2, .05, '#8a5a34', { seg: 12 }); }
    p.ball(0, 3.33, .68, .52, '#a8653a', { seg: 12, sy: .62 }); p.cone(0, 2.92, 1.18, .24, .42, '#ff8a2e', { seg: 10, rx: PI / 2 });
    let a = 0, last = 0; p.part(0, 2.92, 1.62, q => { q.ball(0, 0, 0, .19, '#f0344b', { seg: 9 }); for (let i = 0; i < 4; i++) { const b = i * PI / 2, c = ['#ff5d5d', '#4db8f5', '#7ed957', '#b48cff'][i]; q.ball(cos(b) * .72, sin(b) * .72, 0, .56, c, { seg: 9, sy: .46, sz: .16, rz: b }); q.ball(cos(b) * 1.02 - sin(b) * .1, sin(b) * 1.02 + cos(b) * .1, .04, .22, '#ffffff', { seg: 7, sy: .6, sz: .3, rz: b }); } }, (g, t) => { const d = Math.min(.1, t - last); last = t; a += d * sp.v; g.rotation.z = a; });
  };
  const sockPole = (to, sp) => p => { p.cyl(0, 0, 0, .55, .2, '#8d9bb8', { seg: 14 }); p.cyl(0, 0, 0, .11, 5.1, '#fffaf0', { seg: 8 }); p.ball(0, 5.15, 0, .2, '#f0344b', { seg: 8 }); p.part(0, 4.6, 0, q => { for (let i = 0; i < 5; i++) q.cyl(0, 0, .15 + i * .62, .56 - i * .06, .63, i % 2 ? '#ffffff' : '#ff6a2e', { rx: PI / 2, r2: .5 - i * .06, seg: 12 }); }, (g, t) => { g.rotation.set(.1 + sin(t * 5) * .07 * sp.v, to + sin(t * 3.1) * .1, 0); }); };
  const hut = p => { p.box(0, 0, 0, 2.6, 1.9, 2.2, '#ffe2b0'); p.roof(0, 1.9, 0, 3.1, 1.4, 2.7, '#ec4b4b'); p.box(-.45, 0, 1.12, .75, 1.3, .08, '#4f7fd8'); p.box(.6, .75, 1.12, .75, .7, .08, '#ffffff'); p.box(.6, .82, 1.16, .58, .56, .06, '#8fd9ff'); p.box(.75, 2.4, -.5, .4, 1.1, .4, '#c9603f'); };
  // lều khí tượng: hộp trắng nan chớp, mái cam
  const tent = p => { for (const x of [-.8, .8]) for (const z of [-.5, .5]) p.cyl(x, 0, z, .1, 1.2, '#fffaf0', { seg: 6 }); p.box(0, 1.15, 0, 2.3, 1.7, 1.6, '#ffffff'); for (let i = 0; i < 5; i++) p.box(0, 1.25 + i * .31, .82, 2, .1, .08, '#b9cfe0', { rx: .3 }); p.roof(0, 2.85, 0, 2.2, .9, 2.8, '#ff8a3d', { ry: PI / 2 }); p.sign(0, .25, .75, 'THỜI TIẾT', { w: 2.5, h: .75, bg: '#ffffff', fg: INK, frame: '#ff8a3d' }); };
  const cay = p => { p.cyl(0, 0, 0, .35, 2.2, '#8a5a34', { seg: 8 }); for (const [x, y, z, r] of [[0, 3.3, 0, 1.45], [-1, 2.8, .1, 1], [1.05, 2.8, .1, 1.05], [0, 2.7, .75, .9]]) p.ball(x, y, z, r, '#55b84c', { seg: 10, top: '#7ed968' }); };
  const mai = p => { for (const x of [-1.6, 1.6]) for (const z of [-1, 1]) p.cyl(x, 0, z, .13, 3.1, '#a8653a', { seg: 7 }); p.roof(0, 3, 0, 3, 1.3, 4.2, '#ec4b4b', { ry: PI / 2 }); p.box(0, 2.95, 1.45, 4.2, .14, .12, '#ffffff'); };

  const ANI = { mua: ['#ffab52', '#7a5fd8'], nang: ['#ffa9c2', '#4db8f5'], lanh: ['#f4eef4', '#57bf8a'] };
  const pet = k => p => {
    const [c, d] = ANI[k]; p.cyl(0, .22, 0, .52, .85, d, { r2: .36, seg: 14 }); p.ball(0, 1.5, 0, .62, c, { seg: 16, sy: .94 }); p.ball(0, 1.36, .5, .2, k === 'nang' ? '#ff7fa4' : '#fff6ea', { seg: 9, sy: .75, sz: .7 }); p.ball(0, 1.44, .66, .07, k === 'nang' ? '#c94f75' : INK, { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .22, 1.58, .55, .085, INK, { seg: 8 }); p.ball(s * .24, 1.62, .625, .03, '#ffffff', { seg: 5 }); p.ball(s * .4, 1.36, .44, .1, '#ff8fa3', { seg: 7, sz: .4 }); p.ball(s * .22, .12, .12, .2, c, { seg: 8, sy: .6, sz: 1.3 }); p.ball(s * .5, .72, .14, .15, c, { seg: 8 }); if (k === 'mua') p.cone(s * .36, 1.92, 0, .22, .44, c, { seg: 4, rz: -s * .25 }); if (k === 'nang') p.cone(s * .38, 1.9, .05, .2, .32, c, { seg: 4, rz: -s * .45 }); if (k === 'lanh') { p.ball(s * .22, 2.42, -.06, .16, c, { seg: 8, sy: 3, rz: -s * .15 }); p.ball(s * .22, 2.42, .06, .09, '#ffb3c4', { seg: 7, sy: 3.4, rz: -s * .15 }); } }
  };
  // thời tiết ngay trên đầu mỗi bạn
  const sky = k => p => {
    if (k === 'mua') { p.at(0, 4.5, -.3, 0, cloud('mua', 1), 1.15); p.part(0, 2.9, -.3, q => { for (let i = 0; i < 12; i++) q.ball(-1.5 + (i * 7 % 12) * .27, (i % 4) * .42, (i % 3) * .4 - .4, .075, WATER, { seg: 5, sy: 2.4 }); }, (g, t) => { g.position.y = 2.9 - (t * 1.6 % .42); }); }
    if (k === 'nang') p.part(0, 4.5, -.3, q => { q.ball(0, 0, 0, .85, SUN, { seg: 16, sz: .5, flat: 1 }); for (let i = 0; i < 10; i++) q.cone(cos(i * PI / 5) * .98, sin(i * PI / 5) * .98, 0, .2, .5, '#ff9f2e', { seg: 5, rz: i * PI / 5 - PI / 2, flat: 1 }); for (const s of [-1, 1]) q.ball(s * .28, .12, .4, .09, INK, { seg: 7 }); q.raw(new q.T.TorusGeometry(.24, .05, 5, 9, PI), 0, -.1, .42, 1, 1, 1, '#c9603f', { rz: PI, flat: 1 }); }, (g, t) => { g.rotation.z = sin(t * 1.3) * .18; });
    if (k === 'lanh') p.part(0, 3.9, -.3, q => { for (const [y, r, x] of [[.75, .36, .7], [.1, .46, 1], [-.5, .3, .5]]) { q.box(x / 2 - 1.1, y - r - .06, 0, x + 1.4, .2, .16, '#2f86e0', { flat: 1 }); q.raw(new q.T.TorusGeometry(r, .1, 5, 14, PI * 1.45), x + .3, y, 0, 1, 1, 1, '#2f86e0', { rz: -PI / 2, flat: 1 }); } for (const [x, y] of [[-1.25, .72], [-.6, -1], [1.75, -.35], [1.7, .85]]) for (let i = 0; i < 3; i++) q.box(x, y - .05, .1, .66, .12, .08, '#ffffff', { rz: i * PI / 3, flat: 1 }); }, (g, t) => { g.position.x = sin(t * 3) * .22; });
  };
  const GEAR = {
    ao: { b: p => { p.cyl(0, 0, 0, .86, 1.2, '#ffd21f', { r2: .45, seg: 16 }); for (let i = 0; i < 3; i++) p.ball(0, .3 + i * .32, .82 - i * .12, .08, '#f0344b', { seg: 6 }); for (const s of [-1, 1]) p.cyl(s * .62, .4, .05, .2, .75, '#ffe05a', { seg: 8, rz: s * .55 }); p.raw(new p.T.SphereGeometry(.7, 16, 10, 0, 2 * PI, .75, PI - .75).rotateX(PI / 2), 0, 1.6, 0, 1, 1, 1, '#ffd21f'); p.raw(new p.T.SphereGeometry(.69, 16, 10, 0, 2 * PI, .75, PI - .75).rotateX(PI / 2), 0, 1.6, 0, -1, 1, 1, '#c98a12', { flat: 1 }); }, at: [0, -.05, 0], s: 1 },
    ung: { b: p => { for (const s of [-1, 1]) { p.soft(s * .5, 0, .2, .68, .42, 1.15, '#ff4d5e', { b: .16 }); p.cyl(s * .5, .2, -.12, .33, 1, '#ff4d5e', { r2: .37, seg: 12 }); p.cyl(s * .5, 1.1, -.12, .42, .16, '#ffffff', { seg: 12 }); p.soft(s * .5, -.02, .2, .74, .12, 1.2, '#ffffff', { b: .05 }); } }, at: [0, 0, .18], s: .5 },
    mu: { b: p => { p.cyl(0, .1, 0, 1.25, .1, '#f0cf7a', { seg: 20, r2: 1.2 }); p.ball(0, .16, 0, .62, '#f7dc92', { seg: 14, sy: .85 }); p.ring(0, .24, 0, .62, .08, '#ff5d5d', { rx: PI / 2, seg: 16 }); }, at: [0, 1.88, -.02], s: .85 },
    kinh: { b: p => { for (const s of [-1, 1]) { p.cyl(s * .46, .5, 0, .42, .14, '#ff3f6e', { rx: PI / 2, seg: 16 }); p.cyl(s * .46, .5, .06, .32, .12, '#2f2b56', { rx: PI / 2, seg: 16 }); p.box(s * .46 - .1, .48, .19, .07, .24, .02, '#ffffff', { rz: -.6, flat: 1 }); p.box(s * .9, .5, -.35, .08, .1, .85, '#ff3f6e'); } p.box(0, .5, .05, .2, .1, .1, '#ff3f6e'); }, at: [0, 1.29, .58], s: .58 },
    khan: { b: p => { for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * .58, .5, cos(i * PI / 6) * .58, .25, i % 2 ? '#ffffff' : '#f0344b', { seg: 8 }); for (let i = 0; i < 4; i++) p.soft(.32, .12 - i * .28, .72, .4, .3, .16, i % 2 ? '#ffffff' : '#f0344b', { b: .05 }); }, at: [0, .62, 0], s: .9 },
    len: { b: p => { p.ball(0, .2, 0, .72, '#4d8ff0', { seg: 14, sy: .95 }); for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * .68, .16, cos(i * PI / 6) * .68, .19, i % 2 ? '#ffffff' : '#cfe4ff', { seg: 7 }); p.ball(0, 1, 0, .27, '#ffffff', { seg: 9 }); }, at: [0, 1.78, -.03], s: .9 },
  };
  const FROG = ['#6fd44a', '#4fbf6a', '#9be04f', '#5cc9a0'];
  const frog = (c, hat) => p => {
    p.ball(0, .5, 0, .62, c, { seg: 14, sy: .82 }); p.ball(0, .42, .28, .42, '#f2ffd0', { seg: 10, sz: .8 }); p.ball(0, 1.1, .05, .62, c, { seg: 16, sy: .72 });
    for (const s of [-1, 1]) { p.ball(s * .34, 1.5, .12, .25, c, { seg: 10 }); p.ball(s * .34, 1.53, .29, .16, '#ffffff', { seg: 9 }); p.ball(s * .34, 1.53, .42, .09, INK, { seg: 7 }); p.ball(s * .45, 1.02, .5, .1, '#ff8fa3', { seg: 6, sz: .5 }); p.ball(s * .62, .24, .1, .3, c, { seg: 8, sy: .7, sz: 1.3 }); p.ball(s * .58, .06, .5, .2, c, { seg: 7, sy: .4, sz: 1.4 }); }
    p.raw(new p.T.TorusGeometry(.3, .045, 5, 12, PI), 0, 1.14, .6, 1, .8, 1, '#8a2f45', { rz: PI, flat: 1 });
    if (hat) { p.ball(0, 1.74, -.1, .56, '#ff8fc0', { seg: 14, sy: .78 }); for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * .54, 1.64, cos(i * PI / 6) * .54 - .1, .12, '#ffffff', { seg: 6 }); for (const [x, y, z] of [[.2, 2.08, .22], [-.24, 2.02, .26], [0, 1.9, .42], [.4, 1.9, .1], [-.42, 1.88, .05]]) p.ball(x, y, z, .08, '#ffffff', { seg: 6 }); }
  };
  const foam = p => { for (let i = 0; i < 9; i++) p.ball(sin(i * .7) * .56, .02 + (i % 3) * .05, cos(i * .7) * .56, .2 + (i % 2) * .07, '#ffffff', { seg: 7, flat: 1 }); };
  const bath = p => p.at(0, 0, 0, 0, q => { gauge(9)(q); q.at(0, 1.72, 0, 0, frog(FROG[0], true), .82); q.at(0, 2.75, 0, 0, foam); }, .8);
  const flowerWheel = (c, d) => p => { p.cyl(0, 0, 0, .08, 1.9, '#ffffff', { seg: 6 }); p.part(0, 1.95, .14, q => { for (let i = 0; i < 6; i++) q.ball(cos(i * PI / 3) * .5, sin(i * PI / 3) * .5, 0, .4, i % 2 ? c : d, { seg: 7, sy: .55, sz: .2, rz: i * PI / 3 + .4 }); q.ball(0, 0, .06, .18, SUN, { seg: 7 }); }, (g, t) => { g.rotation.z = t * 5; }); };

  async function steps(m, lv) {
    const P = C.player, B = C.blocks.space, X = B.x, Z = B.z, L1 = lv === 1, giver = m.npc('nspace'), at = (x, z) => [X + x, 0, Z + z];
    m.clean(() => { if (giver) { giver.to = null; giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const scene = async (s, f) => { C.freeze(true); C.shot({ yaw: 0, y: 1.8, dist: 13, pitch: .34, ...s }); try { await f(); } finally { while (P.frozen) C.freeze(false); C.shot(null); } };
    // mưa: một lượt vẽ cho mọi giọt
    const rain = (x, z, w, d, h, n) => { const r = m.prop(() => {}, x, 0, z, { shadow: false }), T3 = window.THREE, q = new C.Paint(); q.ball(0, 0, 0, .05, '#6cc0f8', { seg: 5, sy: 5 }); const I = new T3.InstancedMesh(q.mesh().children[0].geometry, C.mat(), n), M = new T3.Matrix4(), l = range(1, n).map(() => [(Math.random() - .5) * w, Math.random() * h, (Math.random() - .5) * d]); I.frustumCulled = false; r.g.add(I); const k = t => { for (let i = 0; i < n; i++) { const a = l[i]; M.setPosition(a[0], h - (a[1] + t * 9) % h, a[2]); I.setMatrixAt(i, M); } I.instanceMatrix.needsUpdate = true; }; k(0); C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); r.stop = () => { off(); r.remove(); }; return r; };
    const leaves = (x, z, dir) => { const r = m.prop(() => {}, x, 0, z, { shadow: false }), T3 = window.THREE, q = new C.Paint(); q.ball(0, 0, 0, .24, '#ff9f2e', { seg: 7, sy: .22, sz: .6 }); const n = 16, I = new T3.InstancedMesh(q.mesh().children[0].geometry, C.mat(), n), M = new T3.Matrix4(), E = new T3.Euler(), l = range(1, n).map(i => [i / n * 22, 1 + Math.random() * 3.2, -3 + Math.random() * 8]); I.frustumCulled = false; r.g.add(I); const k = t => { for (let i = 0; i < n; i++) { const a = l[i], u = (a[0] + t * 5.5) % 22 - 11; M.makeRotationFromEuler(E.set(t * 2 + i, i, t * 3 + i)); M.setPosition(u * dir, a[1] + sin(t * 2 + i) * .4, a[2]); I.setMatrixAt(i, M); } I.instanceMatrix.needsUpdate = true; }; k(0); C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); r.stop = () => { off(); r.remove(); }; return r; };
    const splash = (x, z, n = 12) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, s = m.prop(p => p.ball(0, 0, 0, .2, i % 2 ? WATER : '#a5e4ff', { seg: 6 }), x, .2, z, { shadow: false }); quiet(s.move(x + sin(a) * (2.2 + i % 3), .05, z + cos(a) * (1.8 + i % 3), 650 + i * 25, 2.2 + (i % 4) * .6).then(() => s.remove())); } G.sfx('pop'); };

    m.prop(tent, ...at(-12.4, -4.4), { s: 1.15 }); await m.go({ x: X - 8.6, z: Z + .2 }, { say: T.toi, icon: '⛅' });
    // món đang đội luôn quay mặt về phía máy quay (phía nam), dù bé đang đi hướng nào
    let front = true; const face = () => { if (front && P.held) P.held.rotation.y = 0; }; C.W.ticks.add(face); m.clean(() => C.W.ticks.delete(face));

    // ---- 1. MÂY: mức 1, 2 mang mây tới ô thời tiết; mức 3 xếp vòng đời giọt mưa
    if (lv < 3) {
      const ks = L1 ? ['dep', 'mua'] : ['dep', 'mua', 'giong'], x = pick(ks), items = ks.flatMap(k => some([0, 1], !L1 && k === x ? 1 : 2).map(i => ({ bin: k, i, build: p => p.at(0, .75, 0, 0, cloud(k), 1.3 + i * .12) })));
      await m.sort({ key: 'may-' + ks.length, label: L1 ? 'Mây nào báo mưa' : 'Mây báo đẹp, mưa, giông', gap: L1 ? 8 : 7, bins: ks.map(k => ({ id: k, html: cardS[k] })), items, ask: () => m.say([T.may1, T.may2]), show: it => m.say(MAY[it.bin][it.i]), explain: it => [MAY[it.bin][it.i], T['l_' + it.bin]], brief: it => T['l_' + it.bin],
        placed: async it => { const s = m.prop(cloud(it.bin, 1), P.x, 4, P.z, { shadow: false }); quiet(s.move(P.x, 17, P.z - 7, 1700).then(() => s.remove())); await m.nap(450); }, after: L1 ? T.mayOk : T.mayOk2 });
    } else await m.order({ key: 'vong-nuoc', label: 'Nước bay lên thành mây rồi thành mưa', items: vong.map((html, i) => ({ html, i, pos: i })), ask: () => m.say([T.vong1, T.vong2]), explain: o => [S.day(o.i), T.vongSom], brief: (o, p) => [S.day(o.i), S.toi(p)], placed: o => m.say(VONG[o.i][1]), after: T.vongOk });

    // ---- 2. GIÓ: xoay chong chóng vịt nhìn về phía gió tới. hướng 0 nam (phía bé), 1 đông (ngôi nhà), 2 bắc (tên lửa), 3 tây (cái cây)
    const sp = { v: 0 }, from = pick([1, 3]), want = lv === 3 ? 4 - from : from, dir = from === 3 ? 1 : -1, yaw = [0, PI / 2, PI, -PI / 2]; let vane;
    {
      let d = L1 ? 0 : pick([0, 2]), leaf = null; const start = d, keep = [], set = async (v, ms = 380) => { const a = vane.g.rotation.y; let e = yaw[v] - a; e = ((e + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; d = v; sp.v = 0; await m.tween(ms, u => { vane.g.rotation.y = a + e * u; }); if (L1) sp.v = d === want ? 13 : 0; };
      vane = m.prop(duck(sp), X, 0, Z + 4.1, { sr: 1.4, s: 1.3 }); vane.g.rotation.y = yaw[d];
      await m.make({ key: `gio-${lv}-${from}`, label: lv === 3 ? 'Xoay chong chóng đón gió ngày mai' : 'Xoay chong chóng đón gió', shot: { x: 0, z: -1.7, y: 2.2, dist: 20.5, pitch: .42, yaw: .26 }, okAt: [8.8, 3.4],
        build: api => {
          keep.push(m.prop(cay, X - 9.4, 0, Z + 3.4), m.prop(hut, X + 9.4, 0, Z + 3.4, { s: 1.15, sr: 1.6 }), m.prop(sockPole(dir * PI / 2, { v: 1 }), X - dir * 4.4, 0, Z + 2.2)); if (L1) leaf = leaves(X, Z + 5, dir);
          api.pad(-3.7, .4, xoay(1), () => set((d + 3) % 4), { color: '#ffd97a' }); api.pad(3.7, .4, xoay(-1), () => set((d + 1) % 4), { color: '#8fd3ff' });
        },
        check: () => d === want || { d }, reset: () => quiet(set(start, 200)), wrong: () => quiet(set(4 - want, 60)), solve: async fast => { while (d !== want) { await set(d === 2 ? (want === 1 ? 1 : 3) : d === 0 ? want : (d + 1) % 4, fast ? 60 : 900); if (!fast) await m.nap(300); } },
        ask: () => m.say(L1 ? [T.gio1, T.gio2] : lv === 2 ? [T.gio3, T.gio2] : [T.gio4, T.gio5, T.gio6]),
        explain: r => [T['gio' + 'SENW'[r.d]], from === 1 ? T.tuE : T.tuW, ...(lv === 3 ? [from === 1 ? T.maiE : T.maiW] : [])], brief: () => [from === 1 ? T.tuE : T.tuW, ...(lv === 3 ? [from === 1 ? T.maiE : T.maiW] : [])],
        after: async () => { if (lv === 3) { keep.pop().remove(); keep.push(m.prop(sockPole(-dir * PI / 2, { v: 1 }), X + dir * 4.4, 0, Z + 2.2)); } if (!leaf) leaf = leaves(X, Z + 5, lv === 3 ? -dir : dir); sp.v = 16; await m.say(T.gioOk); } });
      keep.forEach(k => k.remove()); if (leaf) leaf.stop(); sp.v = 7; quiet(vane.move(X + 9.8, 0, Z + .4, 900, 3));
    }

    // ---- 3. CHỖ ĐẶT CỐC ĐO MƯA
    {
      const cup = (f, x = 0) => p => { p.at(0, 0, -2.6, 0, f); p.at(x, 0, -2.4, 0, gauge(), .78); }, grass = p => { p.cyl(0, 0, 0, 1.9, .1, '#7ed968', { seg: 20 }); for (const [x, z] of [[-1.4, .4], [1.4, .5], [-1.2, -.9], [1.2, -.9]]) { p.cyl(x, 0, z, .05, .5, '#4aa84e', { seg: 5 }); p.ball(x, .55, z, .2, '#ff7aa2', { seg: 7, sy: .7 }); p.ball(x, .64, z, .09, SUN, { seg: 5 }); } };
      const edge = p => { p.at(0, 0, -1.7, 0, mai); for (const x of [-1.5, -.75, 0, .75, 1.5]) for (const y of [2.6, 2.05, 1.5]) p.ball(x, y - Math.abs(x) * .2, .15, .1, WATER, { seg: 6, sy: 1.6 }); };
      const O = { trong: [cup(grass), true], mai: [cup(mai), false, T.cocMai], cay: [cup(q => q.at(0, 0, -1.1, 0, cay, 1.25)), false, T.cocCay], mep: [p => { p.at(0, 0, -2.8, 0, edge); p.at(0, 0, -2.5, 0, gauge(), .78); }, false, T.cocMep] }, ks = L1 ? ['trong', 'mai'] : lv === 2 ? ['trong', 'mai', 'cay'] : ['trong', 'cay', 'mep'];
      await m.choose({ key: 'dat-coc-' + lv, label: 'Đặt cốc đo mưa ở đâu', gap: L1 ? 8.4 : 7.4, shot: { y: 2.4, dist: L1 ? 18 : 20, pitch: .42 }, options: ks.map(k => ({ ok: O[k][1], k, build: O[k][0] })), ask: () => m.say([T.coc1, T.coc2]), explain: o => [O[o.k][2], T.cocTrong], brief: o => O[o.k][2] });
    }
    // mưa rơi vào cốc, nước dâng lên từng vạch
    const [gx, , gz] = at(-9.8, 4.2), water = () => m.prop(p => p.cyl(0, 0, 0, R0 - .02, 1, WATER, { seg: 20, top: '#7fd6ff' }), gx, .24, gz, { shadow: false }), level = v => { wat.g.scale.y = Math.max(.02, v * VK); }; let box = glass(m.prop(gauge(), gx, 0, gz)), wat = water(); level(0);
    await scene({ x: gx + 1.2, z: gz, y: 2.6, dist: 12, pitch: .26 }, async () => {
      C.pal.spot = { x: gx + 5.4, z: gz + 2 }; quiet(m.walk(gx + 3.4, gz + 1.6)); const c = m.prop(cloud('mua', 1), gx + 9, 5.6, gz - .4, { s: 1.7, shadow: false }); await c.move(gx, 5.6, gz - .4, 1100); const r = rain(gx, gz, 4, 2.6, 5, 60); await Promise.all([m.tween(3000, u => level(u * 6)), m.say(T.mua)]); r.stop(); quiet(c.move(gx - 4, 15, gz - 8, 1300).then(() => c.remove())); C.pal.spot = null;
    });

    const away = [vane, box, wat]; away.forEach(r => r.remove()); G.sfx('pop');                     // cất đi để sân gọn, không lẫn với cốc của câu sau
    // ---- 4. ĐO: đi từ cốc ít nước đến cốc nhiều nước
    {
      let its; if (L1) its = pick([[1, 4, 8], [2, 5, 9], [2, 6, 10], [1, 5, 9]]).map(n => [n, 0]); else if (lv === 2) { const a = pick([1, 2, 3]); its = [a, a + 2, a + 3, a + 6].map(n => [n, 0]); } else { const t = pick([4, 5, 6]); its = range(0, 3).map(i => { const s = t + i, a = 1 + rnd(s - 1); return [a, s - a]; }); }
      const num = (a, b) => (b ? `<span style="font-size:46px"><b style="color:${DEEP}">${a}</b> + <b style="color:#1f9fd8">${b}</b></span>` : `<span style="font-size:58px">${a}</span>`);
      await m.order({ key: `do-${lv}-` + its.map(v => v.join('v')).join('-'), label: lv === 3 ? 'Cộng vạch nước rồi xếp ít đến nhiều' : 'Xếp cốc ít nước đến nhiều nước', gap: L1 ? 6.4 : 5.2, shot: { y: 2.2, dist: L1 ? 17.5 : 20, pitch: .4 }, items: its.map(([a, b], i) => ({ pos: i, a, b, cls: 'item', y: L1 ? 3 : 4.5, html: L1 ? '' : num(a, b), build: p => p.at(0, 0, -2.3, 0, gauge(a, b), 1.12) })),
        ask: () => m.say(lv === 3 ? [T.do3, T.do4] : [T.do1, T.do2]), explain: o => [o.b ? S.tong(o.a, o.b) : S.vach(o.a), T.doSai], after: T.doOk });
    }

    // ---- 5. ĐỒ cho các bạn thú: món đúng thì bạn ấy mặc luôn
    {
      const co = some(['mua', 'nang', 'lanh'], L1 ? 2 : 3), ks = ['mua', 'nang', 'lanh'].filter(k => co.includes(k)), all = some(ks, ks.length).flatMap((k, i) => some(Object.keys(DO).filter(d => DO[d][0] === k), i < 2 ? 2 : 1));
      await m.sort({ key: 'do-mac-' + lv, label: lv === 3 ? 'Đọc dụng cụ, chọn đồ hợp thời tiết' : 'Chọn đồ hợp thời tiết', gap: L1 ? 8 : 7, shot: { y: 3.1, dist: 18.5, pitch: .34 }, bins: ks.map(k => ({ id: k, cls: lv === 3 ? 'item' : '', y: 4.5, html: lv === 3 ? DUNG[k].replace('style="width:190px;height:118px', 'style="width:176px;height:109px') : '', build: p => { p.at(0, 0, -2.1, 0, pet(k), 1.4); if (lv < 3) p.at(0, .55, -2.1, 0, sky(k), 1.05); } })),
        items: all.map(k => ({ k, bin: DO[k][0], build: p => p.at(0, .1, 0, 0, GEAR[k].b, 1.25) })), ask: () => m.say(lv === 3 ? [T.ban3, T.ban] : T.ban), show: it => m.say(S.mon(it.k)), explain: (it, b) => [DO[it.k][2], T[(lv === 3 ? 'd_' : 'b_') + b.id]], brief: it => [DO[it.k][2], T[(lv === 3 ? 'd_' : 'b_') + it.bin]],
        placed: async it => { const s = C.W.pads.find(s => s.o && s.o.id === it.bin), g = GEAR[it.k]; if (s) { const r = m.prop(p => p.at(g.at[0] * 1.4, g.at[1] * 1.4, g.at[2] * 1.4 - 2.1, 0, g.b, g.s * 1.4), 0, -.04, 0, { shadow: false }); s.pad.g.add(r.g); } m.carry(null); G.sfx('pop'); await m.nap(700); }, after: T.banOk });
    }

    // ---- BẤT NGỜ: trời nắng mà cốc đầy, vì Ếch Con đang tắm trong cốc
    m.prop(duck(sp), X + 9.8, 0, Z + .4, { s: 1.2 }); box = glass(m.prop(gauge(), gx, 0, gz)); wat = water();
    const fr = m.prop(frog(FROG[0], true), gx, .55, gz, { shadow: false, s: .95 }), fm = m.prop(foam, gx, 2.4, gz, { shadow: false }); level(8.8); fr.g.position.y = fr.y0 = 1.1;
    const bub = m.prop(p => p.part(0, 0, 0, q => { for (let i = 0; i < 7; i++) q.ball(sin(i * 2.3) * .75, (i % 4) * .38, cos(i * 1.7) * .4, .12 + (i % 3) * .05, '#ffffff', { seg: 7, flat: 1 }); }, (g, t) => { g.position.y = 2.9 + (t * .8 % 1); }), gx, 0, gz, { shadow: false }), sunny = m.prop(sky('nang'), gx + 3.6, 1.3, gz - 2.4, { shadow: false, s: 1.05 });
    await scene({ x: gx + 1.4, z: gz, y: 2.9, dist: 12, pitch: .24 }, () => m.say(T.la));
    let wob = true; const jig = t => { if (wob) box.g.rotation.z = wat.g.rotation.z = sin(t * 14) * .035; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig));
    await m.go({ x: gx + 2.4, z: gz + 3.2 }, { say: T.la2, icon: '❓', r: 2.4 }); wob = false; C.W.ticks.delete(jig); box.g.rotation.z = wat.g.rotation.z = 0;
    await scene({ x: gx + .9, z: gz, y: 2.9, dist: 10.5, pitch: .22 }, async () => {
      C.pal.spot = { x: gx + 5.2, z: gz + 2.2 }; await m.walk(gx + 3, gz + 1.8); P.yaw = -2.1; splash(gx, gz, 14); await fr.move(gx, 2.15, gz, 420, 1.3); quiet(m.play('cheer', 900)); await m.say([T.ech1, T.ech2, T.ech3], 'ech'); C.pal.spot = null;
    });
    [fr, fm, bub, sunny, box, wat].forEach(r => r.remove()); front = false; m.carry({ build: bath });

    // ---- 6. BẢN ĐỒ THỜI TIẾT: ba khu, ba kiểu trời; lái xe chở Ếch tới nơi có mưa
    const park = b => ({ x: C.blocks[b].x - 13, z: C.blocks[b].z + 17.6 }), ds = G.shuffle(['camp', 'museum', 'library']), kinds = L1 ? ['mua'] : lv === 2 ? ['mua', 'nang', 'may'] : ['mua', 'giong', 'dep'], dest = ds[0], D = C.blocks[dest], view = { x: X - 35, z: Z + 42, y: 0, yaw: 0, dist: 90, pitch: 1.02 };
    const heavens = kinds.map((k, i) => { const b = C.blocks[ds[i]], up = ds[i] === 'camp', c = m.prop(k === 'nang' ? p => p.at(0, -4.5, 0, 0, sky('nang')) : cloud(k === 'may' ? 'dep' : k, 1), b.x + 1, up ? 8 : 13, b.z + (up ? 16 : 8), { s: 5, shadow: false }); c.g.rotation.x = -.6; return c; }), wet = rain(D.x, D.z + 8, 24, 16, 12, 200);
    await m.ride('buggy', { say: T.xe });
    if (L1) await m.go(park(dest), { say: T.di1, icon: '🌧️' });
    else await m.choose({ key: 'ban-do-' + lv, label: lv === 3 ? 'Tìm nơi có mưa mà không có chớp' : 'Tìm nơi đang mưa', shot: view, options: kinds.map((k, i) => ({ ok: !i, k, html: cardS[k], y: 5.2, at: park(ds[i]) })), ask: async again => { if (again) { C.freeze(true); C.shot(view); } try { await m.nap(700); await m.say(lv === 3 ? [T.di3, T.di4] : T.di2); } finally { if (again) { C.shot(null); C.freeze(false); } } }, explain: o => [o.k === 'giong' ? T.o_giong : o.k === 'nang' ? T.o_nang : T.o_dep, lv === 3 ? T.o_tim3 : T.o_tim] });

    // ---- KẾT: cả nhà Ếch dưới mưa, nhảy vũng nước, rồi nắng lên và vườn chong chóng mọc ra
    heavens[0].remove(); const cx = D.x, cz = D.z + 6; const over = m.prop(cloud('mua', 1), cx, 6.3, cz - 4.4, { s: 1.6, shadow: false });
    m.unride(); m.prop(p => { for (const [x, z, k] of [[0, 0, 1], [1.9, .4, .66], [-1.9, .5, .68], [.4, -1, .8]]) p.cyl(x, 0, z, k * 2.3 + .14, .06, '#e6f8ff', { seg: 24, flat: 1 }); for (const [x, z, k] of [[0, 0, 1], [1.9, .4, .66], [-1.9, .5, .68], [.4, -1, .8]]) p.cyl(x, .04, z, k * 2.3, .05, '#58bdf5', { seg: 24, flat: 1 }); p.cyl(-.6, .1, -.4, .9, .02, '#9fe0ff', { seg: 16, flat: 1 }); }, cx, .2, cz, { shadow: false });
    await m.go({ x: cx, z: cz + 6.4 }, { say: T.toiNoi, icon: '🐸', r: 3 }); const fam = [];
    const see = { x: cx, z: cz + .4, y: 2.2, dist: 15.5, pitch: .36 };
    await scene(see, async () => {
      C.pal.spot = { x: cx + 6.4, z: cz + 3.6 }; await m.walk(cx + 4.4, cz + 4); P.yaw = -2.4; m.carry(null); const g = m.prop(gauge(5), cx + 6.2, 0, cz - 1.6, { s: .8 }); void g; const f0 = m.prop(frog(FROG[0], true), P.x, 2.6, P.z); fam.push(f0); await f0.move(cx, .1, cz - 1.5, 900, 2.4); splash(cx, cz);
      for (const [i, x, z, s] of [[1, -2.7, -.3, 1.35], [2, 2.6, -.4, 1.2], [3, -1.4, 1.1, .6], [1, 1.5, 1.2, .55]]) { const f = m.prop(frog(FROG[i]), cx + x, -2.6, cz + z, { s }); fam.push(f); quiet(f.move(cx + x, .1, cz + z, 480, 1.2)); G.sfx('pop'); await m.nap(170); } await m.say(T.nha, 'ech');
    });
    let hop = true; const hopT = t => { if (hop) fam.forEach((f, i) => { f.g.position.y = .32 + Math.abs(sin(t * 4 + i * 1.1)) * .55; }); }; C.W.ticks.add(hopT); m.clean(() => C.W.ticks.delete(hopT));
    await m.go({ x: cx, z: cz + 2.6 }, { say: T.nhay, icon: '💦', r: 1.7 });
    await scene(see, async () => {
      if (giver) { giver.to = null; giver.x = cx - 7.4; giver.z = cz + 2.6; giver.yaw = 1.2; } C.pal.spot = { x: cx + 2.2, z: cz + 3.4 }; await m.walk(cx - .2, cz + 3.1); P.yaw = 0; m.jump && m.jump(); await m.nap(420); splash(cx, cz + 2.4, 18); splash(cx, cz + 1, 12); quiet(m.play('cheer', 1500)); if (giver) giver.anim = 'cheer'; await m.say(T.ton, 'ech');
      wet.stop(); quiet(over.move(cx - 10, 19, cz - 12, 1500).then(() => over.remove())); const s = m.prop(sky('nang'), cx + 4.6, 9, cz - 4, { s: 1.6, shadow: false }); quiet(s.move(cx + 4.6, -.7, cz - 4, 1300)); if (giver) giver.anim = 'idle'; await m.say(T.tanh);
      const col = [['#ff5d8a', '#ffc4d6'], ['#3f9cff', '#bfe4ff'], ['#ff9f2e', '#ffe08a'], ['#57bf62', '#c9f2b0'], ['#9a6cf0', '#dccbff']]; range(0, 10).forEach(i => { const u = i / 10 * 2 - 1, x = cx + u * 8.4, z = cz - 3.4 + Math.abs(u) * 1.6 + (i % 2) * .8, w = m.prop(flowerWheel(...col[i % 5]), x, -2.8, z, { shadow: false, s: 1.15 }); quiet(m.nap(i * 90).then(() => { G.sfx('pop'); return w.move(x, 0, z, 500); })); });
      if (giver) giver.anim = 'cheer'; await m.say(T.vuon, 'ech'); await m.nap(500);
    });
    C.freeze(true); C.shot(see);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => { const o = [...Object.values(T), ...Object.values(MAY).flat(), ...VONG.map(v => v[1]), ...Object.values(DO).map(d => d[2]), ...Object.keys(DO).map(S.mon)]; for (const i of range(0, 3)) o.push(S.day(i), S.toi(i)); for (const n of range(1, 10)) o.push(S.vach(n)); for (const a of range(1, 8)) for (const b of range(1, 9 - a)) o.push(S.tong(a, b)); return [...new Set(o)]; };

  C.mission({ id: 'thoitiet', kid: 'bum', area: 'kh', skill: 'kh.traidat', title: 'Người báo thời tiết và bồn tắm lạ', icon: '⛅', giver: 'nspace', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Lá thư cuối cùng": con làm người đưa thư, đọc vần và tiếng trên phong thư để giao đúng nơi. Lá thư cuối lại là của chính bác Đốm
(function () {
  const C = G.CITY, PI = Math.PI, RED = '#ee4350', GOLD = '#ffcf45', INK = '#2b2140', BLUE = '#2f7fd0';
  const H = 'huyền', S = 'sắc', R = 'hỏi', NG = 'ngã', Z = 'nặng', MARK = { [H]: '\u0300', [S]: '\u0301', [R]: '\u0309', [NG]: '\u0303', [Z]: '\u0323' };
  const SND = { b: 'bờ', c: 'cờ', g: 'gờ', l: 'lờ', h: 'hờ', d: 'dờ', đ: 'đờ', m: 'mờ', v: 'vờ', r: 'rờ', nh: 'nhờ', th: 'thờ', ch: 'chờ', s: 'sờ', t: 'tờ', x: 'xờ', n: 'nờ', tr: 'trờ', ph: 'phờ' };
  // vần có âm cuối t, ch thì đọc kèm thanh sắc (át, ách)
  const STOP = { at: 'át', ach: 'ách' }, rim = r => STOP[r] || r;
  const put = (on, rime, tone) => on + (tone ? rime.replace(/[aăâeêioôơuư]/, v => (v + MARK[tone]).normalize('NFC')) : rime);

  // ---------- kho tiếng: [âm đầu, vần, dấu, hình]
  const W = {};
  [['g', 'a', '', '🚉'], ['x', 'e', '', '🚗'], ['nh', 'a', H, '🏠'], ['h', 'at', S, '🎤'], ['v', 'e', NG, '🎨'], ['s', 'ach', S, '📚'], ['t', 'ao', S, '🍎'], ['c', 'ây', '', '🌳'], ['b', 'anh', S, '🥐'], ['c', 'a', S, '🐟'], ['th', 'u', S, '🦁'],
    ['b', 'o', H, '🐄'], ['g', 'a', H, '🐔'], ['l', 'a', S, '🍃'], ['b', 'e', S, '👶'], ['th', 'o', R, '🐰'], ['nh', 'o', '', '🍇'], ['ch', 'o', S, '🐶'], ['d', 'ê', '', '🐐'], ['m', 'e', Z, '👩'], ['m', 'u', NG, '🧢'], ['tr', 'e', '', '🎋'],
    ['c', 'am', '', '🍊'], ['b', 'at', S, '🥣'], ['b', 'ong', S, '🎈'], ['s', 'ao', '', '⭐'], ['m', 'eo', H, '🐱'], ['h', 'eo', '', '🐷'], ['t', 'ôm', '', '🦐'], ['c', 'ua', '', '🦀'], ['v', 'oi', '', '🐘'], ['r', 'ua', H, '🐢'], ['g', 'âu', S, '🐻'], ['m', 'ây', '', '☁️'], ['t', 'ay', '', '✋'], ['n', 'âm', S, '🍄'], ['c', 'ao', S, '🦊'], ['tr', 'âu', '', '🐃'], ['đ', 'an', H, '🎸'], ['h', 'oa', '', '🌸'],
    ['t', 'am', S], ['l', 'am', H], ['b', 'an', H], ['b', 'an', Z], ['l', 'an', ''], ['m', 'an', H], ['s', 'ong', S], ['v', 'ong', H], ['ph', 'ong', H], ['d', 'ong', H], ['m', 'ong', ''], ['m', 'ay', S], ['b', 'ay', ''], ['v', 'ay', S], ['đ', 'ay', S], ['c', 'ay', H], ['tr', 'eo', ''], ['b', 'ao', S], ['đ', 'ao', H],
    ['c', 'a', H], ['m', 'eo', S], ['b', 'o', S], ['l', 'eo', ''], ['nh', 'o', R], ['đ', 'ôm', S],
  ].forEach(([on, rime, tone, pic]) => { const w = put(on, rime, tone); W[w] = { w, on, rime, tone, pic }; });
  // đánh vần: gờ, a, ga, huyền, gà
  const spell = w => { const p = W[w]; return [SND[p.on], rim(p.rime), ...(p.tone ? [...(STOP[p.rime] ? [] : [p.on + p.rime]), p.tone] : []), p.w]; };
  const parts = w => spell(w).slice(0, -1);

  // ---------- nơi nhận thư: chữ trên phong thư -> khu phố
  const AT = { ga: 'train', xe: 'garage', nhà: 'home', hát: 'music', vẽ: 'art', sách: 'library', táo: 'market', cây: 'park', bánh: 'bakery', cá: 'aqua', thú: 'zoo' };
  const HERE = { ga: 'Đây là nhà ga.', xe: 'Đây là gara xe.', nhà: 'Đây là nhà của con.', hát: 'Đây là nhà hát.', vẽ: 'Đây là xưởng vẽ.', sách: 'Đây là thư viện, có nhiều sách.', táo: 'Đây là chợ, có nhiều táo.', cây: 'Đây là công viên, có nhiều cây.', bánh: 'Đây là tiệm bánh.', cá: 'Đây là thủy cung, có nhiều cá.', thú: 'Đây là sở thú.' };
  const CLASH = ['ga xe', 'nhà hát', 'nhà ga', 'hát ga'], fight = (a, b) => CLASH.includes(a + ' ' + b) || CLASH.includes(b + ' ' + a);   // tên nơi này có chữ của nơi kia

  const P = {
    wind: 'Ôi, gió thổi bay hết thư rồi!', pick: 'Con chạy nhặt mọi lá thư có vần', noRime: 'Tiếng này có vần', wantRime: 'Mình cần vần', gotAll: 'Đủ thư rồi! Con nhanh quá!',
    andTone: 'Và có dấu', rimeOk: 'Vần đúng rồi, nhưng dấu thì chưa.', wantTone: 'Mình cần dấu',
    rain: 'Mưa làm nhòe mất tên trên thư này.', write: 'Con đi qua từng miếng để viết lại tiếng', order1: 'Âm đầu đi trước, vần đi sau nhé.', order2: 'Âm đầu, rồi vần, rồi tới dấu nhé.',
    isOn: 'Đây là âm', isRime: 'Đây là vần', isTone: 'Đây là dấu', wantOn: 'Mình cần âm', fixed: 'Tên hiện rõ rồi!',
    who: 'Thư này gửi cho bạn nào nhỉ?', blend: 'Con nghe từng phần, rồi ghép lại nhé.', you: 'Con chọn', slow: 'Mình ghép lại thật chậm nhé.', read: 'Con đọc tiếng trên phong thư to, rồi tìm đúng hình nhé.', right: 'Đúng rồi, thư gửi cho',
    odd: 'Có một phong thư ghi sai tên. Con so chữ với hình nhé.', fine: 'Phong thư này ghi đúng rồi.', pic: 'Hình là', but: 'mà thư lại ghi',
    make: 'Máy in tên bị rối rồi. Con chỉnh cho đúng tiếng', make2: 'Con vào từng ô để đổi âm đầu, vần và dấu.', make3: 'Máy in sai mất hai phần. Con sửa thành tiếng', need: 'Tiếng mình cần là', onIs: 'Âm đầu phải là', rimeIs: 'Vần phải là', toneIs: 'Dấu phải là', noTone: 'Tiếng này không có dấu.', out: 'Máy in ra rồi! Đây là chữ',
    ride: 'Thư xếp xong rồi. Con lên xe đưa thư nhé!', go: 'Con đọc phong thư rồi mang tới đúng nơi.', hear: 'Con nghe và ghép lại nhé.', self: 'Con đọc phong thư tiếp theo nhé.', again: 'Mình đọc lại phong thư nhé.',
    code: 'Thư này là mật mã hình. Con ghép chữ tìm nơi nhận nhé.', c1: 'Con lấy âm đầu của', c2: 'Rồi lấy vần và dấu của', got: 'Ghép lại là', change: 'Thư này phải đổi chữ mới ra nơi nhận.', says: 'Thư đang ghi', toOn: 'Con đổi âm đầu thành', toTone: 'Rồi đổi dấu thành', drop: 'Rồi bỏ dấu đi.', redo: 'Mình đổi lại từng bước nhé.',
    back: 'Giao xong rồi! Mình về bưu điện nhé.', last: 'Ơ, còn một lá thư cuối! Tên rơi thành từng miếng rồi.', sound: 'Con nghe tên này, rồi ghép lại nhé.', riddle: 'Người này đưa thư cho cả phố.', riddle3: 'Đó là ai? Con ghép tên người đó nhé.',
    me: 'Đốm! Thư gửi cho bác sao? Lần đầu bác được nhận thư!', party: 'Bất ngờ chưa! Cả phố mời bác dự tiệc đây!', gift: 'Cả phố tặng bác hòm thư vàng. Mũ này tặng con nhé!',
  };
  const SECRET = ['Suỵt! Đây là thư mời dự tiệc bí mật.', 'Con đừng kể cho bác Đốm biết nhé!', 'Tiệc này vui lắm. Mọi người sẽ tới ngay!'];

  // ---------- kho câu hỏi
  const PICK1 = [{ r: 'a', ok: ['gà', 'lá', 'cá', 'nhà'], no: ['bé', 'mũ', 'thỏ', 'voi', 'dê', 'bò'] }, { r: 'o', ok: ['bò', 'thỏ', 'nho', 'chó'], no: ['gà', 'lá', 'bé', 'mũ', 'cá'] }, { r: 'e', ok: ['bé', 'mẹ', 'xe', 'tre'], no: ['gà', 'bò', 'mũ', 'cá', 'nho'] }];
  const PICK2 = { am: ['cam', 'tám', 'làm'], ong: ['bóng', 'sóng', 'vòng'], an: ['bàn', 'bạn', 'lan', 'đàn'], ay: ['tay', 'máy', 'bay', 'cày'], eo: ['mèo', 'heo', 'treo'], ao: ['sao', 'táo', 'cáo', 'báo'] };
  const PICK3 = [{ r: 'an', t: H, ok: ['bàn', 'đàn', 'màn'], no: ['bạn', 'lan', 'làm', 'bò'] }, { r: 'ao', t: S, ok: ['táo', 'cáo', 'báo'], no: ['sao', 'đào', 'bóng', 'lá'] }, { r: 'ong', t: H, ok: ['vòng', 'phòng', 'dòng'], no: ['bóng', 'mong', 'bàn', 'gà'] }, { r: 'ay', t: S, ok: ['máy', 'váy', 'đáy'], no: ['tay', 'cày', 'cáo', 'lá'] }];
  const ORDER1 = { nho: 'b', dê: 'm', xe: 'b', tre: 'h', cua: 'm', voi: 't' }, ORDER2 = { mèo: S, bóng: H, gấu: H, cáo: Z, rùa: S, nấm: H, thỏ: S, bò: S };
  const WHO1 = [['bò', 'gà', 'voi'], ['gà', 'bò', 'mèo'], ['dê', 'cá', 'thỏ'], ['cá', 'dê', 'voi'], ['voi', 'gà', 'heo'], ['heo', 'cá', 'bò'], ['thỏ', 'gà', 'heo']];
  const WHO2 = [['cáo', 'cá', 'sao'], ['mèo', 'heo', 'mẹ'], ['heo', 'mèo', 'hoa'], ['cam', 'cua', 'cá'], ['gấu', 'gà', 'trâu'], ['bóng', 'bò', 'bát'], ['tôm', 'tay', 'táo'], ['rùa', 'cua', 'mũ']];
  const ODD = [['cá', 'cà'], ['mèo', 'méo'], ['bò', 'bó'], ['heo', 'leo'], ['nho', 'nhỏ'], ['tay', 'bay']], FINE = ['gà', 'voi', 'gấu', 'xe', 'bóng', 'táo', 'cam', 'rùa'];
  const MAKE2 = [['mèo', ['m', 'h', 'b'], ['eo', 'am', 'ong'], [H, S, '']], ['voi', ['v', 'b', 't'], ['oi', 'an', 'am'], ['', S, H]], ['gấu', ['g', 'm', 'b'], ['âu', 'am', 'ong'], [S, H, '']], ['tôm', ['t', 'c', 'h'], ['ôm', 'ay', 'am'], ['', H, S]], ['cáo', ['c', 'b', 's'], ['ao', 'am', 'ong'], [S, H, '']], ['cua', ['c', 'r', 'm'], ['ua', 'ôm', 'am'], ['', S, H]]];
  const MAKE3 = [['bóng', ['b', 'v', 'h', 't'], ['ong', 'am', 'ay', 'eo'], [S, H, Z, '']], ['nấm', ['n', 'b', 't', 'h'], ['âm', 'ong', 'oi', 'ay'], [S, H, Z, '']], ['đàn', ['đ', 'b', 'c', 'm'], ['an', 'ôm', 'oi', 'ong'], [H, S, Z, '']], ['rùa', ['r', 'c', 'b', 'm'], ['ua', 'am', 'oi', 'ong'], [H, S, Z, '']], ['trâu', ['tr', 'b', 'h', 'm'], ['âu', 'am', 'oi', 'ong'], ['', H, Z, S]]];
  const NEAR = ['ga', 'xe', 'nhà', 'hát', 'vẽ'], MID = ['xe', 'nhà', 'hát', 'vẽ', 'ga', 'sách', 'táo', 'cây', 'bánh'];
  const CODE = { nhà: ['nho', 'gà'], hát: ['hoa', 'bát'], cá: ['cam', 'lá'], cây: ['cua', 'mây'], táo: ['tay', 'cáo'] };                       // âm đầu của tiếng một + vần, dấu của tiếng hai
  const TURN = { xe: 'bé', nhà: 'cá', vẽ: 'mẹ', cá: 'gà', thú: 'mũ' };                                                                     // đổi cả âm đầu lẫn dấu

  // ---------- hình
  const toneSvg = t => `<svg viewBox="0 0 100 100"><circle cx="50" cy="${t === Z ? 42 : 66}" r="22" fill="none" stroke="#a08a5a" stroke-width="5" stroke-dasharray="8 7"/><g fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round">${{ [H]: '<path d="M30 10l26 22"/>', [S]: '<path d="M70 10L44 32"/>', [R]: '<path d="M40 10q22-8 20 6-2 8-12 9v6"/>', [NG]: '<path d="M24 28q11-20 25-9t26-8"/>', [Z]: '<path d="M50 86v.1" stroke-width="15"/>' }[t] || ''}</g></svg>`;
  const col = (p, big) => `<b style="font-size:${big}px;letter-spacing:1px"><span style="color:${BLUE}">${p.on}</span><span style="color:${RED}">${put('', p.rime, p.tone)}</span></b>`, plain = (w, big) => `<b style="font-size:${big}px;letter-spacing:1px">${w}</b>`;
  const env = html => `<div style="display:flex;align-items:center;gap:12px;padding:2px 6px"><span style="font-size:34px">✉️</span>${html}</div>`;
  const card = (w, txt) => `<span style="font-size:52px;line-height:1.05">${W[w].pic}</span>${txt || ''}`;
  const tri = (p, w, h, y, z, c) => { const T = p.T, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-w / 2, y, z, 0, y - h, z, w / 2, y, z], 3)); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
  const letter = (p, w = 1.5, h = 1, y = 0) => { p.box(0, y, 0, w, h, .1, '#fff6e6', { flat: 1 }); tri(p, w * .96, h * .56, y + h, .07, '#f0cfa0'); p.ball(0, y + h * .45, .08, h * .13, RED, { seg: 8, sz: .4 }); };
  const balloon = (p, x, z, c, h = 3.6) => { p.cyl(x, 0, z, .04, h, '#ffffff', { seg: 5 }); p.ball(x, h + .6, z, .72, c, { seg: 12, sy: 1.15 }); p.cone(x, h - .32, z, .16, .24, c, { seg: 6 }); };
  const hat = p => { p.cyl(0, 0, 0, .52, .2, '#2f4a86', { seg: 18 }); p.cyl(0, .18, 0, .55, .24, '#3aa3dc', { seg: 18, r2: .7 }); p.ball(0, .42, 0, .7, '#3aa3dc', { seg: 16, sy: .2 }); p.ball(0, .03, .45, .48, '#22365f', { seg: 14, sy: .14, sz: .8 }); p.ball(0, .3, .62, .17, GOLD, { seg: 10, sz: .4 }); };
  const goldBox = p => { p.cyl(0, 0, 0, 1.7, .4, '#fff6e6', { seg: 20 }); p.box(0, .4, 0, .5, 1.5, .5, '#e8a92e'); p.box(0, 1.9, 0, 2, 1, 2.4, GOLD); p.cyl(0, 2.9, -1.2, 1, 2.4, '#ffdb6b', { rx: PI / 2, seg: 18 }); p.box(0, 2.75, 1.22, 1.3, .16, .08, INK); p.box(1.12, 2.4, .2, .12, 1.7, .16, RED); p.box(1.12, 3.6, .55, .12, .55, .8, RED); p.ball(0, 2.35, 1.2, .22, RED, { seg: 10, sz: .4 }); p.ball(-.2, 4.25, 0, .34, '#ffffff', { seg: 9, sz: 1.3 }); p.ball(-.2, 4.6, .3, .22, '#ffffff', { seg: 9 }); p.cone(-.2, 4.58, .5, .07, .2, '#ff9f43', { rx: PI / 2, seg: 6 }); };

  const pickN = (l, n) => G.shuffle(l).slice(0, n), one = l => G.shuffle(l)[0];
  const places = (pool, n, must) => { let out = must ? [must] : []; for (const w of G.shuffle(pool)) if (out.length < n && !out.includes(w) && !out.some(x => fight(x, w))) out.push(w); return out; };

  C.mission({ id: 'thuthu', kid: 'bum', area: 'tv', skill: 'tv.van', title: 'Lá thư cuối cùng', icon: '💌', giver: 'npost', total: [5, 6, 6],
    story: h => [`Gâu gâu! ${h} ơi, bác là Đốm, người đưa thư.`, 'Hôm nay nhiều thư quá. Con làm người đưa thư cùng bác nhé?'],
    end: 'Con là người đưa thư giỏi nhất phố!',
    steps: async (m, lv) => {
      const B = C.blocks.post, X = B.x, ZZ = B.z, guests = [];
      // bảng phong bì khổng lồ giữa sân
      const board = html => {
        const pr = m.prop(p => { for (const s of [-1, 1]) p.box(s * 2.9, 0, -.15, .3, 5, .3, '#b9774a'); p.box(0, 4.6, -.12, 8.2, 4.3, .12, RED, { flat: 1 }); p.at(0, 0, 0, 0, q => letter(q, 7.8, 3.9, 4.8)); }, X, 0, ZZ + .2, { shadow: false });
        const e = G.el('div', '', ''); e.style.cssText = 'display:flex;gap:10px;align-items:center;justify-content:center;background:#fffaf0;border:6px solid ' + INK + ';border-radius:22px;padding:4px 22px;min-width:150px;min-height:92px;font-size:76px;font-weight:900;line-height:1.1;color:' + INK + ';white-space:nowrap;box-sizing:border-box';
        const l = m.label(e, { x: X, y: 5.4, z: ZZ + .5 }, { far: 300, ref: 26, min: .7, max: 1 }); const r = { set(h) { e.innerHTML = h; }, remove() { pr.remove(); l.remove(); } }; r.set(html); return r;
      };
      const slot = (h, on) => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:84px;height:88px;border-radius:14px;border:4px ${on ? 'solid #7ed957' : 'dashed #a08a5a'}">${h}</span>`, mini = t => toneSvg(t).replace('<svg', '<svg width="70" height="70"');
      const SEE = { panel: true, shot: { y: 4.4, dist: 22, pitch: .36 } };

      // ===== 1. gió thổi bay thư: nhặt đúng vần
      m.prop(p => { p.box(0, 0, 0, 2.2, .9, 1.6, '#c98a4b'); p.box(0, .1, .02, 2.3, .16, 1.64, '#8a5a34'); }, X - 12.6, 0, ZZ + 7.2); let np = 0;
      const drop = () => { const i = np++; m.prop(p => { p.at(0, 0, 0, 0, q => letter(q, 1.3, .85)); }, X - 12.6 + (i % 3 - 1) * .4, .75 + (i % 2) * .22, ZZ + 7.1 + (i % 3) * .18, { ry: .25 * (i % 3 - 1), shadow: false }); };
      const spots = n => (n < 6 ? [[-7.5, -3.6], [0, -4.6], [7.5, -3.6], [-6, 1.6], [6, 1.6]] : [[-8.4, -5.8], [0, -6], [8.4, -5.8], [-4.6, -1.8], [4.6, -1.8], [-8, 2.6], [8, 2.6]]).map(([a, b]) => ({ x: X + a + Math.random() * .8 - .4, z: ZZ + 8 + b }));
      const found = async o => { drop(); await m.say(o.w); };
      await m.say(P.wind);
      if (lv < 3) {
        const q = lv === 1 ? one(PICK1) : (r => ({ r, ok: PICK2[r], no: Object.keys(PICK2).filter(k => k !== r).map(k => one(PICK2[k])) }))(one(Object.keys(PICK2)));
        const html = w => env(lv === 1 ? W[w].pic + col(W[w], 44) : plain(w, 50));
        await m.collect({ spots: spots(lv === 1 ? 5 : 6), key: 'van-' + q.r, label: 'Nhặt thư có vần ' + q.r, items: [...pickN(q.ok, 3).map(w => ({ ok: true, w, html: html(w) })), ...pickN(q.no, lv + 1).map(w => ({ ok: false, w, html: html(w) }))],
          ask: () => m.say([P.pick, q.r]), explain: o => m.say([...spell(o.w), P.noRime, W[o.w].rime, P.wantRime, q.r]), found, after: P.gotAll });
      } else {
        const q = one(PICK3);
        await m.collect({ spots: spots(7), key: `van-dau-${q.r}`, label: `Nhặt thư vần ${q.r}, dấu ${q.t}`, items: [...q.ok.map(w => ({ ok: true, w, html: env(plain(w, 50)) })), ...q.no.map(w => ({ ok: false, w, html: env(plain(w, 50)) }))],
          ask: () => m.say([P.pick, q.r, P.andTone, q.t]), found, after: P.gotAll,
          explain: o => m.say(W[o.w].rime === q.r ? [...spell(o.w), P.rimeOk, P.wantTone, q.t] : [...spell(o.w), P.noRime, W[o.w].rime, P.wantRime, q.r]) });
      }

      // ===== ghép tên từ các miếng: âm đầu, vần, dấu (dùng cho thư bị nhòe và lá thư cuối)
      const spellIt = async (key, w, extra, ask, after) => {
        const p = W[w], up = w === 'đốm' ? 'Đ' : p.on, need = [['on', p.on], ['rime', p.rime], ...(p.tone ? [['tone', p.tone]] : [])];
        const face = (k, v) => k === 'tone' ? toneSvg(v) : `<span style="color:${k === 'on' ? BLUE : RED}">${k === 'on' && v === p.on ? up : v}</span>`;
        const show = n => need.map(([k, v], i) => slot(i < n ? (k === 'tone' ? mini(v) : face(k, v)) : '', i < n)).join(''), bd = board(show(0));
        const isa = (k, v) => k === 'on' ? [P.isOn, SND[v]] : k === 'rime' ? [P.isRime, v] : [P.isTone, v], want = (k, v) => k === 'on' ? [P.wantOn, SND[v]] : k === 'rime' ? [P.wantRime, v] : [P.wantTone, v];
        await m.order({ key, label: 'Ghép tiếng ' + w, ...SEE, items: [...need.map(([k, v], i) => ({ pos: i, y: 1.9, k, v, html: face(k, v) })), ...extra.map(([k, v]) => ({ y: 1.9, k, v, html: face(k, v) }))],
          ask, explain: (o, i) => m.say([...isa(o.k, o.v), ...want(...need[i]), p.tone ? P.order2 : P.order1]),
          placed: async (o, i) => { bd.set(show(i + 1)); await m.say(o.k === 'on' ? SND[o.v] : o.v); }, after: async () => { bd.set((p.pic ? p.pic + ' ' : '') + `<span style="color:${BLUE}">${up}</span><span style="color:${RED};margin-left:-10px">${put('', p.rime, p.tone)}</span>`); await after(); } });
        return bd;
      };
      // ===== máy in tên: tự chỉnh âm đầu, vần, dấu
      const printer = async ([w, ons, rs, ts]) => {
        const p = W[w], sets = [ons, rs, ts], n = ons.length, start = lv === 2 ? [1, 1, 1] : one([[1, 2, 0], [2, 0, 1], [0, 1, 2]]); let st = start.slice(), pads = [], bd = null;
        const face = i => { const v = sets[i][st[i]]; return i === 2 ? toneSvg(v) : `<span style="color:${i ? RED : BLUE}">${v}</span>`; };
        const draw = () => { pads.forEach((s, i) => { s.card.innerHTML = face(i) + '<small>🔄</small>'; }); bd.set((lv === 2 ? p.pic + ' ' : '🖨️ ') + `<span>${put(...sets.map((s, i) => s[st[i]]))}</span>`); };
        await m.make({ key: 'in-' + w, label: 'Chỉnh máy in tiếng ' + w, shot: { y: 4, z: -1.2, dist: 23.5, pitch: .4 },
          build(api) { bd = board(''); pads = [0, 1, 2].map(i => api.pad((i - 1) * 6, -2.6, '🔄', () => { st[i] = (st[i] + 1) % n; draw(); return m.nap(150); }, { y: 1.7 })); draw(); },
          check: () => ['on', 'rime', 'tone'].find((k, i) => st[i]) || true, reset() { st = start.slice(); draw(); }, wrong() { st = [0, 1, 0]; draw(); },
          async solve(fast) { for (let i = 0; i < 3; i++) while (st[i]) { st[i] = (st[i] + 1) % n; draw(); if (!fast) { G.sfx('pop'); await m.nap(650); } } },
          ask: again => m.say([lv === 2 ? P.make : P.make3, w, ...(again ? [] : [P.make2])]),
          explain: k => m.say([P.need, w, ...(k === 'on' ? [P.onIs, SND[p.on]] : k === 'rime' ? [P.rimeIs, p.rime] : p.tone ? [P.toneIs, p.tone] : [P.noTone])]), brief: () => m.say([P.need, ...spell(w)]),
          after: async () => { const a = m.prop(q => letter(q, 2.6, 1.7), X, 3.4, ZZ + .6, { shadow: false }); G.sfx('star'); await m.say([P.out, w]); await a.move(X - 12.6, 1.4, ZZ + 7.2, 800, 2); a.remove(); drop(); } });
        bd.remove();
      };

      if (lv < 3) {
        // ===== 2. mưa làm nhòe tên: viết lại
        const w = one(Object.keys(lv === 1 ? ORDER1 : ORDER2)); await m.say(P.rain);
        const bd = await spellIt('ghep-' + w, w, [lv === 1 ? ['on', ORDER1[w]] : ['tone', ORDER2[w]]], () => m.say([P.write, w, lv === 1 ? P.order1 : P.order2]), () => m.say([P.fixed, w])); bd.remove();
      }
      if (lv === 2) await printer(one(MAKE2)); if (lv === 3) await printer(one(MAKE3));

      // ===== đọc phong thư, tìm đúng hình
      if (lv < 3) {
        const [w, ...no] = one(lv === 1 ? WHO1 : WHO2), bd = board(lv === 1 ? col(W[w], 84) : plain(w, 84));
        await m.choose({ key: 'doc-' + w, label: 'Đọc tiếng ' + w, ...SEE, options: [w, ...no].map(x => ({ ok: x === w, w: x, y: 1.9, html: `<span style="font-size:88px">${W[x].pic}</span>` })),
          ask: () => m.say(lv === 1 ? [P.who, P.blend, ...parts(w)] : [P.who, P.read]), explain: o => m.say([P.you, o.w, P.slow, ...spell(w)]), after: () => m.say([P.right, w]) }); bd.remove();
      } else {
        const [w, bad] = one(ODD), no = pickN(FINE.filter(x => x !== w), 2);
        await m.choose({ key: 'sai-' + w, label: `Tìm thư ghi sai: ${bad} (hình ${w})`, options: [{ ok: true, w, html: card(w, plain(bad, 56)) }, ...no.map(x => ({ ok: false, w: x, html: card(x, plain(x, 56)) }))],
          ask: () => m.say(P.odd), explain: o => m.say([P.pic, o.w, ...spell(o.w), P.fine]), after: () => m.say([P.pic, w, P.but, bad]) });
      }

      // ===== lên xe, giao thư khắp phố
      const restore = n => { const h = n.home; m.clean(() => { if (h) { n.x = h.x; n.z = h.z; n.yaw = h.yaw; } n.anim = 'idle'; }); };
      const give = async w => {
        const b = C.blocks[AT[w]], n = C.W.npcs.find(k => k.def.block === AT[w]), k = guests.length; if (!n) return; restore(n); guests.push(n);
        m.shot({ x: b.x - 2.6, z: b.z + 8, y: 1.8, yaw: .25, dist: 13, pitch: .3 }); const a = m.prop(p => letter(p, 1.7, 1.15), C.player.x, 3, C.player.z, { shadow: false });
        await m.npcTo(n.id, b.x - 5, b.z + 8.6, 9); await a.move(n.x + .5, 2.6, n.z + .6, 700, 1.5); G.sfx('star'); n.anim = 'cheer';
        m.prop(p => { balloon(p, 0, 0, RED); balloon(p, .9, .3, GOLD, 3); balloon(p, -.8, .4, '#6cc4ee', 2.7); }, b.x - 9.5, 0, b.z + 4);
        await m.say(SECRET[Math.min(k, 2)], n.id); await m.nap(500); n.anim = 'idle'; a.remove(); m.shot(null);
      };
      const tour = async (ws, quiet) => { for (const w of ws) { const b = C.blocks[AT[w]]; m.shot({ x: b.x, z: b.z + 1, y: 4, yaw: 0, dist: 34, pitch: .45 }); await m.nap(quiet ? 1500 : 500); if (!quiet) await m.say(HERE[w]); } m.shot(null); };
      const pin = w => `<span style="font-size:84px">${W[w].pic}</span>`;
      await m.ride('buggy', { say: P.ride });
      const PL = lv === 1 ? places(NEAR, 2) : lv === 2 ? places(MID, 3) : places(Object.keys(CODE), 3), mail = lv === 3 ? PL.slice(0, 2) : PL, told = new Set(), code = w => env(`<span style="font-size:58px">${W[CODE[w][0]].pic}</span><b style="font-size:40px">+</b><span style="font-size:58px">${W[CODE[w][1]].pic}</span>`), codeSay = w => [P.c1, CODE[w][0], P.c2, CODE[w][1]];
      const fix = (it, o) => m.say([HERE[o.id], P.again, ...(lv === 3 ? codeSay(it.bin) : []), ...spell(it.bin)]);
      await m.sort({ key: 'giao-' + mail.slice().sort().join('-'), label: 'Giao thư: ' + mail.join(', '), bins: PL.map(w => ({ id: w, at: AT[w], y: 6.4, html: pin(w) })), items: mail.map(w => ({ bin: w, build: p => letter(p, 1.7, 1.15), html: lv === 1 ? env(col(W[w], 64)) : lv === 2 ? env(plain(w, 64)) : code(w) })),
        ask: async again => { if (!again) await tour(PL); await m.say(lv === 3 ? P.code : P.go); }, show: async it => { const n = told.size; told.add(it.bin); await m.say(lv === 1 ? [P.hear, ...parts(it.bin)] : lv === 3 ? codeSay(it.bin) : n && told.size > n ? P.self : []); }, explain: fix, placed: async it => { await m.say(it.bin); await give(it.bin); } });
      if (lv === 3) {
        // ===== phong thư đổi chữ: hai bước mới ra nơi nhận
        const w = one(Object.keys(TURN).filter(x => !mail.includes(x))), a = W[TURN[w]], p = W[w], opts = places(Object.keys(AT).filter(x => !mail.includes(x)), 3, w);
        const steps = [P.says, a.w, P.toOn, SND[p.on], ...(p.tone ? [P.toTone, p.tone] : [P.drop])], tn = t => t ? mini(t) : '<b style="font-size:44px">✖️</b>';
        m.carry({ build: q => letter(q, 1.7, 1.15), html: env(`${plain(a.w, 60)}<span style="font-size:36px;display:flex;align-items:center;gap:4px;color:${BLUE}">${a.on}➜${p.on}</span><span style="font-size:36px;display:flex;align-items:center">${mini(a.tone)}➜${tn(p.tone)}</span>`) });
        await m.choose({ key: 'doi-' + a.w + '-' + w, label: `Đổi ${a.w} thành ${w}, tìm nơi nhận`, options: opts.map(x => ({ ok: x === w, w: x, at: AT[x], y: 6.4, html: pin(x) })), ask: async again => { if (!again) { await m.say(P.change); await tour(opts, true); } await m.say(steps); },
          explain: o => m.say([HERE[o.w], P.redo, ...steps, P.got, ...spell(w)]), after: async () => { m.carry(null); await m.say([P.got, w]); await give(w); } });
      }

      // ===== về bưu điện: lá thư cuối cùng
      await m.go({ x: X - 8, z: ZZ + 21 }, { say: P.back, icon: '📮' }); m.unride(); await m.go('post');
      await m.say(P.last);
      const last = await spellIt('ghep-dom', 'đốm', lv === 1 ? [] : lv === 2 ? [['tone', H]] : [['rime', 'am'], ['tone', H]], () => m.say(lv === 3 ? [P.riddle, P.riddle3] : [P.sound, ...(lv === 1 ? parts('đốm') : ['đốm'])]), async () => { await m.say('đốm'); });

      // ===== tiệc bất ngờ
      const me = C.who('npost'); C.freeze(true); if (me) restore(me); last.remove();
      m.shot({ x: X, z: ZZ + 5.5, y: 2.6, yaw: 0, dist: 21, pitch: .36 }); await Promise.all([m.walk(X - 2.6, ZZ + 9.4), me && m.npcTo('npost', X - .2, ZZ + 7.4, 9)]); await m.say(P.me);
      for (const id of ['thitruong', 'nschool', 'nbakery', 'nlibrary', 'nmarket']) { const n = C.who(id); if (guests.length < 5 && n && !guests.includes(n)) { restore(n); guests.push(n); } }
      const spot = [[6.2, 7.6], [-7.4, 7.2], [8.6, 4.6], [-9, 4], [-5, 3.4]]; guests.slice(0, 5).forEach((n, i) => { const [a, b] = spot[i]; n.x = X + a * 1.9; n.z = ZZ + b; });
      G.sfx('win'); const col5 = [RED, GOLD, '#6cc4ee', '#7ed957', '#ff9fc4'];
      m.prop(p => { for (let i = 0; i < 15; i++) p.box(-9.8 + i * 1.4, 6.6 - Math.sin(i / 14 * PI) * 1.1, 0, .75, .8, .06, col5[i % 5]); for (let i = 0; i < 14; i++) p.box(-9.1 + i * 1.4, 7.25 - Math.sin((i + .5) / 14 * PI) * 1.1, 0, 1.5, .07, .07, '#ffffff'); for (const s of [-1, 1]) p.cyl(s * 10.2, 0, 0, .14, 7.4, '#ffffff', { seg: 8 }); }, X, 0, ZZ + .6, { shadow: false });
      const bal = [-1, 1].flatMap(s => [0, 1].map(i => m.prop(p => { balloon(p, 0, 0, col5[i + (s > 0 ? 2 : 0)], 3.2 + i * .7); balloon(p, .8, .2, col5[4 - i], 2.6 + i * .5); }, X + s * (7.4 + i * 2.2), -5, ZZ + 1.6 + i, { shadow: false }))); bal.forEach(b => { b.move(b.x, 0, b.z, 900).catch(() => {}); });
      await Promise.all(guests.slice(0, 5).map((n, i) => m.npcTo(n.id, X + spot[i][0], ZZ + spot[i][1], 7))); guests.forEach(n => { n.anim = 'cheer'; }); if (me) me.anim = 'cheer';
      await m.say(P.party, guests[0] && guests[0].id);
      const box = m.prop(goldBox, X + 3.1, 9, ZZ + 4.4, { ry: -.2, sr: 1.9 }); await box.move(X + 3.1, 0, ZZ + 4.4, 1000); G.sfx('star'); m.carry({ build: hat }); C.player.yaw = 0; await m.say(P.gift);
    },
    lines: () => {
      const out = [...Object.values(P), ...SECRET, ...Object.values(HERE), ...Object.values(SND), H, S, R, NG, Z];
      for (const w in W) out.push(...spell(w), W[w].rime); return [...new Set(out)];
    } });
})();


// Nhiệm vụ "Bác sĩ thú y nhỏ" (chặng 1 truyện Chấm): khám bụng đói, ghép miệng với bạn thú, đổi hộp cơm bị lẫn, đếm phần ăn,
// rồi lái xe cứu thương ra hồ, soi vết gặm trên đá rêu để biết bạn lạ ăn gì, và mời bạn ấy vào chậu nước hồ
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = n => Array.from({ length: n }, (_, i) => i), some = (l, n) => G.shuffle([...l]).slice(0, n);

  // ---------- câu nói. mỗi bạn: [phim có màu, việc của cái miệng, câu đố, vì sao, món ăn, cầm nhầm]
  const BAN = {
    meo: ['Ảnh này có răng nhọn và ria dài.', 'Miệng này xé cá và thịt.', 'Răng tớ nhọn, lưỡi ráp như bàn chải.', 'Mèo có răng nhọn, lưỡi lại ráp.', 'Món của Mèo là cá.', 'Mèo đang cầm nhầm hộp.'],
    tho: ['Ảnh này có hai răng cửa thật dài.', 'Miệng này gặm cỏ suốt cả ngày.', 'Răng cửa của tớ cứ mọc dài mãi.', 'Thỏ có hai răng cửa dài để gặm cỏ.', 'Món của Thỏ là cỏ khô.', 'Thỏ đang cầm nhầm hộp.'],
    khi: ['Ảnh này có hàm răng giống răng của con.', 'Miệng này cắn quả chín mềm.', 'Tớ dùng hai tay bóc vỏ rồi mới ăn.', 'Khỉ có tay khéo, răng giống răng của con.', 'Món của Khỉ là quả chuối.', 'Khỉ đang cầm nhầm hộp.'],
    ga: ['Ảnh này có cái mỏ nhọn.', 'Miệng này mổ từng hạt nhỏ.', 'Tớ chẳng có cái răng nào cả.', 'Gà có mỏ, không có răng.', 'Món của Gà là hạt thóc.', 'Gà đang cầm nhầm hộp.'],
    bo: ['Ảnh này có mũi to và lưỡi dài.', 'Lưỡi này cuốn từng bụi cỏ.', 'Tớ nuốt cỏ, rồi lại nhai thêm lần nữa.', 'Bò có lưỡi dài và hay nhai lại.', 'Món của Bò là cỏ tươi.', 'Bò đang cầm nhầm hộp.'],
    truc: ['Ảnh này có mũi đen và răng thật to.', 'Miệng này nhai được cả thân cây cứng.', 'Tớ nhai thân cây cứng nghe rôm rốp.', 'Gấu Trúc có răng to để nhai tre.', 'Món của Gấu Trúc là cây tre.', 'Gấu Trúc đang cầm nhầm hộp.'],
  };
  const S = {
    phan: n => `Bạn này cần thêm ${N[n]} phần nữa.`, lay: n => `Con lấy ${N[n]} phần.`, vua: n => `${cap(N[n])} phần mới vừa no.`,
    sang: a => `Buổi sáng bạn ăn ${N[a]} phần.`, chieu: b => `Buổi chiều bạn ăn ${N[b]} phần. Con lấy đủ cả ngày nhé.`,
    lon: a => `Bạn lớn ăn ${N[a]} phần.`, be: d => `Em bé ăn ít hơn ${N[d]} phần.`, bot: (a, d) => `${cap(N[a])} bớt ${N[d]} là ${N[a - d]}.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`,
    gao: n => `Con đổ ${N[n]} gáo nước hồ vào chậu.`, can: (t, h) => `Chậu cần ${N[t]} gáo nước, đã có ${N[h]} gáo.`, co: n => (n ? `Chậu đang có ${N[n]} gáo nước.` : 'Chậu chưa có gáo nước nào.'),
  };
  const T = {
    k1: 'Con tới nghe bụng từng bạn nhé.', b0: 'Rột rột rột!', b1: 'Ùng ục, ùng ục!', b2: 'Ọc ọc ọc!',
    m0: 'Mỗi cái miệng hợp với một món ăn.', m1: 'Con mang ảnh chụp miệng tới đúng bạn nhé.', m2: 'Ảnh này không có màu, con nhìn thật kỹ nhé.', m3: 'Các bạn sẽ đố con. Con tìm xem ai vừa nói.',
    h0: 'Xe giao cơm xóc quá, hộp cơm lẫn hết rồi!', h1: 'Con bước vào hai ô để đổi hai hộp cơm.', ho: 'Măm măm! Đúng món của tớ rồi!',
    c_tho: 'Bụng Thỏ hợp với cỏ, lá và rau.', c_bo: 'Bụng Bò hợp với cỏ, lá và rau.', c1: 'Con nhặt hết món hợp với bạn ấy nhé.', co: 'Đầy một giỏ rau cỏ tươi ngon!', c3: 'Ở đây lẫn mấy món không hợp với Mèo.', c4: 'Con nhặt hết món không hợp ra nhé.', c5: 'Hết món hại bụng Mèo rồi, giỏi quá!',
    n0: 'Ơ, vẫn còn một cái bụng kêu to nhất!', n1: 'Con lấy cho đủ nhé.', n3: 'Con lấy đủ cho cả hai bạn nhé.', n2: 'Ú oà! Có cả em bé trốn sau lưng nữa!', no: 'Ợ! Tớ no căng bụng rồi. Cám ơn bác sĩ!',
    g1: 'Ơ, ai kêu thế nhỉ? À, bụng của bác!', g2: 'Rôm rốp! Bác là gấu trúc nên bác ăn tre.',
    v0: 'Cạp cạp! Bác sĩ ơi, ở hồ có bạn lạ nhịn ăn!', v1: 'Con lái xe cứu thương nhé. Bác đạp xe theo sau.', v2: 'Mình đi cẩn thận, nhường đường cho mọi người.',
    d0: 'Bạn ấy đen đen, tròn tròn, lại có đuôi dài!', d1: 'Cô mời cá, mời cỏ, mời thóc, bạn ấy đều lắc đầu.', d2: 'Ọc ọc… Tớ đói mà chẳng món nào hợp cả!', d3: 'Mình tìm dấu vết, xem bạn ấy hay ăn gì.',
    q1b: 'Con tìm hòn đá có nhiều vết gặm nhỏ nhé.', q2: 'Bạn lạ bé tí, nên vết gặm cũng bé tí.', q3: 'Bạn lạ miệng bé tí, lại luôn ở dưới nước.', qb: 'Con tìm hòn đá bạn ấy đã gặm nhé.',
    x_nguyen: 'Rêu ở hòn này còn nguyên, chưa ai gặm.', x_tron: 'Hòn này nhẵn thín, chẳng có rêu.', x_to: 'Vết này to quá, miệng bạn ấy bé tí mà.', x_bo: 'Hòn này ở trên bờ, bạn ấy ở dưới nước cơ.', x_nho: 'Vết gặm bé tí, hòn đá lại ở dưới nước.',
    e1: 'Nhăm nhăm nhăm!', e2: 'À, bạn ấy gặm rêu và rong trên đá!',
    t0: 'Mình làm cho bạn ấy một cái chậu nhé.', t1: 'Rồi con thả món bạn ấy thích vào nhé.', t2: 'Con đổ thêm cho đủ, rồi thả món bạn ấy thích.', tx: 'Món này bạn ấy lắc đầu rồi mà.', t_k: 'Trong chậu chưa có gì để ăn.', ty: 'Con nhớ xem bạn ấy gặm gì trên đá nhé.', to: 'Nước mát, rong non. Chậu đẹp quá!',
    z0: 'Tõm! Rong non ngon tuyệt!', z2: 'Chào cậu! Tớ là cá đấy!', z3: 'Cá mà không có vây à? Mình quan sát tiếp nhé.', z4: 'Bạn tròn như dấu chấm. Mình gọi là Chấm nhé.', z5: 'Chấm! Tên hay quá! Tớ làm trợ lý cho cậu nhé!', z6: 'Có bác sĩ đi cùng, mình mới được chăm thú ngoài hồ.',
    r0: 'Mình đưa Chấm về phòng khám nhé.', r1: 'Oa! Có con cá nào được đi xe cứu thương chưa?',
    f1: 'Meo! Cậu là cá hả?', f2: 'Cá để làm bạn thôi, không phải cá trong đĩa!', f3: 'Từ nay bệnh viện khám cả thú thật nữa.', f4: 'Ơ, mà sao tớ tìm mãi chẳng thấy vây nhỉ?',
  };
  const HOP = { cokho: ['Cỏ khô giòn thơm.'], cotuoi: ['Cỏ tươi xanh mướt.'], rau: ['Rau cải xanh non.', '🥬'], la: ['Lá dâu mềm.'] };
  const KHONG = { ca: ['Cá là món của Mèo.'], thit: ['Bạn ấy không ăn thịt.', '🍖'], keo: ['Kẹo làm bụng bạn ấy khó chịu.', '🍬'], phomai: ['Phô mai làm từ sữa, không hợp bụng bạn ấy.', '🧀'] };
  const BO = { sua: ['Nhiều bạn mèo uống sữa là đau bụng.', '🥛'], socola: ['Sô cô la làm mèo bị ốm.', '🍫'], hanh: ['Củ hành làm mèo bị ốm.', '🧅'], nho: ['Quả nho không tốt cho mèo.', '🍇'] };
  const DE = { ca: ['Cá thì Mèo ăn được, mình để lại nhé.'], thit: ['Thịt thì Mèo ăn được, mình để lại nhé.', '🍖'], nuoc: ['Nước sạch thì Mèo rất cần, mình để lại nhé.'] };
  const story = h => [`${h} ơi, hôm nay con làm bác sĩ thú y nhé!`, 'Xưa nay bác chỉ chữa cho thú bông thôi.', 'Hôm nay có thú thật tới khám, bác hồi hộp quá!'], end = 'Con đúng là bác sĩ thú y nhỏ! Huy hiệu này là của con.';

  const TEN = { meo: 'Mèo', tho: 'Thỏ', khi: 'Khỉ', ga: 'Gà', bo: 'Bò', truc: 'Gấu Trúc' };
  // ---------- sáu bệnh nhân. vui: đã no (tay giơ cao, cười); chưa vui: tai cụp, mắt lim dim, tay ôm bụng
  const FURS = { meo: ['#ffa94d', '#fff3df', '#e07b1f'], tho: ['#c9cfdc', '#ffffff', '#ffb3c9'], khi: ['#a8683c', '#f6d2a6', '#8a5028'], ga: ['#fff1d6', '#ffffff', '#ff9a2e'], bo: ['#ffffff', '#ffc2cf', '#3a3346'], truc: ['#ffffff', '#ffffff', '#332c42'] };
  const than = (k, vui) => p => {
    const [c, b, d] = FURS[k], hy = vui ? 1.62 : 1.5, dark = k === 'truc' ? d : c;
    if (k === 'ga') {
      p.ball(0, .85, -.05, .74, c, { seg: 14, sy: .92, sz: 1.08 }); p.ball(0, .8, .3, .5, b, { seg: 11, sz: .85 });
      for (let i = -1; i <= 1; i++) p.ball(i * .2, 1.3 + (i ? 0 : .14), -.82, .2, i ? '#e8c48c' : '#c98a4b', { seg: 8, sy: 2.1, sz: .8, rx: -.55, rz: -i * .3 });
      for (const s of [-1, 1]) { p.ball(s * .74, vui ? 1.12 : .82, 0, .3, '#f0cf9a', { seg: 9, sy: 1.5, sz: 1.35, rz: s * (vui ? 2.3 : .2) }); p.cyl(s * .26, .04, .08, .07, .3, d, { seg: 6 }); for (const t of [-1, 0, 1]) p.ball(s * .26 + t * .11, .06, .26, .08, d, { seg: 6, sy: .5, sz: 1.7, ry: t * .4 }); }
      p.ball(0, hy + .12, .12, .5, c, { seg: 14 }); for (const [z, r] of [[.3, .15], [.08, .2], [-.14, .16]]) p.ball(0, hy + .62 + (r - .15) * 1.4, z, r, '#ff4d5e', { seg: 8, sy: 1.25, sz: .8 });
      p.cone(0, hy + .1, .56, .17, .4, d, { seg: 8, rx: PI / 2 }); if (vui) p.cone(0, hy - .06, .52, .12, .28, '#f07f1c', { seg: 7, rx: PI / 2 + .35 }); for (const s of [-1, 1]) p.ball(s * .09, hy - .16, .56, .1, '#ff4d5e', { seg: 7, sy: 1.6 });
    } else {
      p.ball(0, .68, 0, .66, k === 'truc' ? b : c, { seg: 14, sy: 1.04, sz: .9 }); p.ball(0, .64, .24, .47, b, { seg: 12, sy: 1.02, sz: .82 }); if (k === 'truc') p.cyl(0, .96, 0, .62, .32, d, { r2: .46, seg: 16 });
      for (const s of [-1, 1]) {
        p.ball(s * .38, .17, .4, .24, dark, { seg: 9, sy: .85, sz: 1.4 }); p.ball(s * .38, .19, .72, .13, k === 'bo' ? d : k === 'truc' ? '#6d6480' : k === 'khi' ? b : '#ff9db5', { seg: 8, sz: .4 });
        if (vui) { p.ball(s * .74, 1.24, .1, .17, dark, { seg: 8, sy: 2, rz: s * 2.45 }); p.ball(s * .93, 1.52, .13, .18, k === 'khi' ? b : k === 'bo' ? d : dark, { seg: 8 }); }
        else { p.ball(s * .55, .86, .3, .16, dark, { seg: 8, sy: 1.9, rz: s * .75, rx: -.5 }); p.ball(s * .26, .62, .66, .17, k === 'khi' ? b : k === 'bo' ? d : dark, { seg: 8 }); }
      }
      p.ball(0, hy + .1, .04, .62, k === 'khi' ? c : k === 'truc' ? b : c, { seg: 16, sy: .94 });
    }
    const y = hy + .12, ez = k === 'ga' ? .52 : .56, ex = k === 'ga' ? .2 : .25;
    if (k === 'khi') { for (const s of [-1, 1]) p.ball(s * .2, y + .08, .3, .31, b, { seg: 10, sz: 1.02 }); p.ball(0, y - .2, .4, .34, b, { seg: 11, sy: .8, sz: .95 }); }
    if (k === 'bo') { p.ball(0, y - .2, .46, .38, b, { seg: 12, sy: .74, sz: .8 }); p.ball(.3, y + .16, .28, .33, d, { seg: 10, sz: 1 }); p.ball(-.42, .85, .2, .3, d, { seg: 9 }); p.ball(.45, .5, .18, .28, d, { seg: 9 }); for (const s of [-1, 1]) p.ball(s * .14, y - .12, .76, .06, '#d9738c', { seg: 6 }); }
    if (k === 'meo' || k === 'tho' || k === 'truc') for (const s of [-1, 1]) p.ball(s * .12, y - .17, .54, .18, k === 'truc' ? '#f1ecf5' : b, { seg: 9, sy: .85, sz: .75 });
    if (k !== 'ga' && k !== 'bo') p.ball(0, y - .04, k === 'khi' ? .74 : .68, k === 'truc' ? .1 : .075, k === 'meo' || k === 'tho' ? '#ff6f91' : INK, { seg: 7, sy: .75 });
    for (const s of [-1, 1]) {
      if (k === 'truc') p.ball(s * .26, y + .06, .5, .2, d, { seg: 9, sy: 1.2, sz: .5, rz: -s * .5 });
      const e = k === 'bo' && s > 0 ? '#ffffff' : null; if (e) p.ball(s * ex, y + .1, ez - .02, .15, '#ffffff', { seg: 9, sz: .8 });
      p.ball(s * ex, y + .1, ez + .03, .115, INK, { seg: 9, sy: vui ? 1.15 : 1 }); p.ball(s * ex + .04, y + .15, ez + .125, .042, '#ffffff', { seg: 6 });
      if (k === 'truc') p.ring(s * ex, y + .1, ez + .06, .1, .018, '#ffffff', { seg: 12 });
      if (!vui) { p.ball(s * ex, y + .19, ez + .05, .135, k === 'truc' ? '#6d6480' : k === 'khi' ? '#e0b583' : k === 'ga' ? '#e8cfa0' : k === 'bo' && s > 0 ? '#5b5268' : k === 'bo' ? '#e3e0ea' : d === '#ffb3c9' ? '#a9b1c4' : d, { seg: 9, sy: .62 }); p.box(s * (ex + .01), y + .34, ez - .02, .22, .05, .05, INK, { rz: -s * .45 }); }
      p.ball(s * .42, y - .1, k === 'ga' ? .4 : .44, vui ? .12 : .09, vui ? '#ff8fa8' : '#f3b7bd', { seg: 7, sz: .45 });
      if (k === 'meo') { const up = vui ? 0 : .4; p.cone(s * .38, y + .32, 0, .25, .52, c, { seg: 4, rz: -s * (.22 + up) }); p.cone(s * .385, y + .36, .1, .14, .34, '#ff9db5', { seg: 4, rz: -s * (.22 + up) }); for (const q of [-.2, -.1]) p.box(s * .5, y + q, .52, .42, .025, .025, INK, { rz: s * (q + .15) * 2 }); p.box(s * .57, y + .16, .22, .22, .07, .2, d, { rz: s * .2 }); }
      if (k === 'tho') { if (vui) { p.ball(s * .22, y + .98, 0, .17, c, { seg: 9, sy: 3.1, rz: -s * .16 }); p.ball(s * .22, y + .98, .11, .1, d, { seg: 8, sy: 4, sz: .7, rz: -s * .16 }); } else { p.ball(s * .62, y + .22, .04, .17, c, { seg: 9, sy: 2.7, rz: s * .55 }); p.ball(s * .66, y + .18, .15, .09, d, { seg: 7, sy: 3.6, sz: .7, rz: s * .55 }); } p.box(s * .06 - .055, y - .42, .62, .105, .17, .05, '#ffffff'); }
      if (k === 'khi') { p.ball(s * .66, y + .06, 0, .24, c, { seg: 9, sz: .6 }); p.ball(s * .68, y + .06, .1, .15, b, { seg: 8, sz: .5 }); }
      if (k === 'bo') { p.ball(s * .72, y + (vui ? .2 : .04), 0, .2, s > 0 ? d : '#e9e4ef', { seg: 9, sy: .7, sz: .55, rz: s * (vui ? .3 : -.45) }); p.cone(s * .3, y + .48, 0, .11, .34, '#f0d9a8', { seg: 7, rz: -s * .3 }); }
      if (k === 'truc') p.ball(s * .47, y + .47, 0, .23, d, { seg: 10, sz: .65 });
    }
    // miệng
    if (k !== 'ga') { const my = y - (k === 'tho' ? .23 : .27), mz = k === 'khi' ? .72 : k === 'bo' ? .74 : .66; if (vui) { p.ball(0, my - .06, mz - .02, .13, '#8a2f45', { seg: 9, sy: .85, sz: .45 }); p.ball(0, my - .11, mz + .02, .075, '#ff7f9a', { seg: 7, sy: .6, sz: .45 }); if (k === 'tho') for (const s of [-1, 1]) p.box(s * .05, my - .1, mz + .03, .09, .12, .04, '#ffffff'); } else for (let i = -2; i <= 2; i++) p.ball(i * .055, my - .08 - i * i * .014, mz, .03, INK, { seg: 5 }); }
    // đuôi và đồ riêng
    if (k === 'meo') { for (let i = 0; i < 7; i++) p.ball(.45 + Math.sin(i * .5) * .5, .25 + i * .17, -.5 - Math.cos(i * .4) * .1, .13, i % 3 === 2 ? d : c, { seg: 7 }); for (const x of [-.14, 0, .14]) p.box(x, y + .4, .43 - Math.abs(x) * .3, .06, .2, .1, d, { rx: -.75 }); }
    if (k === 'tho') p.ball(0, .4, -.62, .22, '#ffffff', { seg: 8 });
    if (k === 'khi') { for (let i = 0; i < 9; i++) p.ball(-.5 - Math.sin(i * .42) * .42, .2 + i * .15, -.42, .09, d, { seg: 6 }); p.cone(0, y + .5, .1, .14, .26, d, { seg: 6 }); }
    if (k === 'bo') { p.ring(0, 1.08, .05, .5, .06, '#ff5d86', { rx: PI / 2, seg: 16 }); p.cyl(0, .82, .58, .17, .22, '#ffc933', { r2: .1, seg: 10 }); p.ball(0, .82, .58, .06, '#8a5a00', { seg: 6 }); p.ball(0, y + .52, .22, .17, d, { seg: 7, sy: .8 }); }
    if (k === 'truc') p.at(.93, vui ? 1.5 : .5, .2, 0, q => { if (vui) for (let i = 0; i < 3; i++) q.cyl(0, -.3 + i * .3, 0, .07, .28, '#7ed060', { seg: 7 }); });
  };
  // tt: { vui, lac }. hai dáng chồng nhau, đổi dáng khi no
  const thu = tt => p => { for (const v of [0, 1]) p.part(0, 0, 0, than(tt.k, v), (g, t) => { g.visible = !!tt.vui === !!v; if (!g.visible) return; const u = t * (v ? 6 : 1.7) + tt.i; g.scale.set(1 + Math.sin(u) * .02, 1 - Math.sin(u) * .025, 1 + Math.sin(u) * .02); g.rotation.z = tt.lac > t ? Math.sin(t * 38) * .1 : 0; }); };

  // ---------- món ăn đặt trước mặt
  const banana = (p, x, y, z, ry, s = 1) => p.at(x, y, z, ry, q => { for (let i = -6; i <= 6; i++) { const u = i / 6; q.ball(u * .56, u * u * .34, 0, .17 - Math.abs(u) ** 3 * .1, Math.abs(i) === 6 ? '#8a6420' : '#ffd93b', { seg: 7 }); } q.cyl(.6, .36, 0, .05, .2, '#a98a2c', { seg: 5, rz: -.5 }); }, s);
  const caDia = p => { p.cyl(0, 0, 0, .62, .1, '#ffffff', { r2: .86, seg: 20 }); p.cyl(0, .08, 0, .66, .04, '#cfeaff', { seg: 18, flat: 1 }); p.ball(-.08, .26, 0, .42, '#6fb7e8', { seg: 11, sy: .42, sz: .52 }); p.ball(-.12, .3, .03, .3, '#a5d8f7', { seg: 9, sy: .42, sz: .5 }); for (const s of [-1, 1]) p.ball(.46, .25, s * .11, .16, '#4f9bd0', { seg: 7, sy: .35, sz: .8, ry: s * .7 }); p.ball(-.34, .36, .12, .06, INK, { seg: 6 }); for (const x of [-.5, .1, .58]) p.ball(x, .13, .4, .07, '#7ed957', { seg: 5 }); };
  const coKho = p => { p.soft(0, 0, 0, 1.35, .72, .8, '#e8c65a', { b: .14 }); for (const x of [-.36, .36]) p.box(x, 0, 0, .09, .75, .84, '#c9603f'); for (let i = 0; i < 16; i++) p.cyl(-.6 + i * .08, .5 + (i % 4) * .05, .3 - (i * 7 % 5) * .15, .022, .42, i % 2 ? '#f7e08a' : '#cfa53a', { seg: 4, rz: (i % 5 - 2) * .35, rx: (i % 3 - 1) * .5 }); };
  const chuoiNai = p => { for (const [x, z, r] of [[0, .42, .12], [.02, .02, 0], [0, -.38, -.12]]) banana(p, x, .17, z, r, 1.1); };
  const thocBat = p => { p.cyl(0, 0, 0, .42, .42, '#ff8f6b', { r2: .72, seg: 18 }); p.ring(0, .42, 0, .71, .05, '#fff1d6', { rx: PI / 2, seg: 20 }); p.ball(0, .4, 0, .64, '#f2cf6a', { seg: 12, sy: .4 }); for (let i = 0; i < 16; i++) p.ball(Math.cos(i * 2.4) * (.12 + i * .03), .66 - i * .012, Math.sin(i * 2.4) * (.12 + i * .03), .065, i % 2 ? '#fff0b8' : '#d99e2f', { seg: 5, sy: .6, sz: 1.7, ry: i }); };
  const coTuoi = p => { for (let i = 0; i < 20; i++) { const a = i * 2.4, r = .1 + i * .022; p.cone(Math.cos(a) * r, 0, Math.sin(a) * r, .08, 1 + (i % 4) * .13, i % 3 ? '#5cc54a' : '#8fdc62', { seg: 4, rz: -Math.cos(a) * .42, rx: Math.sin(a) * .42 }); } p.cyl(0, .22, 0, .4, .12, '#ff8fab', { seg: 12 }); };
  const treKhuc = p => { for (const y of [0, .42]) { p.cyl(0, y, 0, .15, .4, '#8fd45a', { seg: 9 }); p.cyl(0, y, 0, .185, .07, '#5fa53a', { seg: 9 }); } p.cyl(0, .82, 0, .185, .07, '#5fa53a', { seg: 9 }); p.ball(.26, .74, 0, .2, '#4caf3a', { seg: 7, sy: .3, sz: .5, rz: .5 }); };
  const treBo = p => { for (const [x, z, r] of [[-.24, 0, .12], [.02, .12, 0], [.26, -.05, -.14]]) p.at(x, 0, z, r * 4, q => treKhuc(q), 1.15); };
  const MON3 = { meo: caDia, tho: coKho, khi: chuoiNai, ga: thocBat, bo: coTuoi, truc: treBo };

  // ---------- hồ nhỏ, đá rêu, rong
  const vung = p => { const D = (r, c, y) => p.cyl(0, y - .05, 0, r, .05, c, { seg: 30, flat: 1 }); D(3.15, '#ecd49a', .08); D(2.75, '#3fb4e4', .13); D(2.3, '#62cbf2', .16); D(1.3, '#8adcf8', .18);
    for (let i = 0; i < 15; i++) { const a = i * PI / 7.5 + .2, f = Math.sin(a) > .75; p.ball(Math.cos(a) * 2.95, f ? .04 : .12, Math.sin(a) * 2.95, f ? .2 : .36 + (i % 3) * .07, i % 2 ? '#c3c9d8' : '#e3e6ee', { seg: 7, sy: .7 }); }
    for (const [x, z, r] of [[-1.9, -.9, .52], [1.7, -1.3, .58], [2, .7, .4]]) { p.cyl(x, .13, z, r, .06, '#4fb356', { seg: 11, flat: 1 }); p.box(x + r * .5, .14, z + .05, r * .8, .07, .07, '#62cbf2', { ry: -.4 }); } for (let i = 0; i < 5; i++) p.ball(1.7 + Math.cos(i * 1.26) * .17, .32, -1.3 + Math.sin(i * 1.26) * .17, .15, '#ff9ec4', { seg: 6, sy: 1.3 });
    for (const [x, z] of [[-2.5, -1.7], [2.6, -1.8], [-3, .2]]) for (let i = 0; i < 3; i++) { p.cyl(x + i * .2, 0, z - i * .12, .05, 1.3 + i * .3, '#4aa84e', { seg: 5 }); p.cyl(x + i * .2, 1.2 + i * .3, z - i * .12, .13, .45, '#9a5f38', { seg: 7 }); } };
  // kieu: nho (vết gặm bé tí), to (vết cạp to), nguyen (rêu còn nguyên), tron (đá nhẵn)
  const da = (kieu, nuoc) => p => {
    if (nuoc) { p.cyl(0, 0, 0, 1.75, .07, '#ecd49a', { seg: 20, flat: 1 }); p.cyl(0, .02, 0, 1.5, .1, '#4dbdea', { seg: 20, flat: 1 }); }
    p.ball(0, .42, 0, 1, '#aab3c6', { seg: 14, sy: .72, sz: .85 }); p.ball(.62, .2, .3, .42, '#c3cad8', { seg: 9, sy: .7 }); p.ball(-.7, .18, .2, .36, '#8f99ad', { seg: 8, sy: .7 }); if (kieu === 'tron') { p.ball(-.25, .95, .35, .16, '#dfe4ee', { seg: 7, sy: .4 }); return; }
    p.ball(0, .56, .02, .97, '#4fae48', { seg: 14, sy: .66, sz: .86 }); for (let i = 0; i < 12; i++) p.ball(Math.cos(i * .52) * .9, .5 + (i % 2) * .1, Math.sin(i * .52) * .76, .17, i % 2 ? '#6cc95a' : '#3f9a3f', { seg: 6 });
    if (kieu === 'nguyen') for (let i = 0; i < 9; i++) p.ball((i % 3 - 1) * .4, 1.04 - Math.abs(i % 3 - 1) * .1, .4 - Math.floor(i / 3) * .3, .15, i % 2 ? '#8fdc62' : '#6cc95a', { seg: 6 });
    if (kieu === 'nho') for (let i = 0; i < 13; i++) { const x = (i % 5 - 2) * .25 + (i > 4 ? .06 : 0), z = .62 - Math.floor(i / 5) * .27; p.ball(x, .56 + .63 * Math.sqrt(Math.max(.05, 1 - x * x / .94 - z * z / .7)), z, .085, '#e6ebf4', { seg: 6, sy: .7, sz: 1.5, ry: i }); }
    if (kieu === 'to') for (const [x, z, y] of [[-.42, .42, .92], [.4, .34, .96]]) { p.ball(x, y, z, .34, '#dfe4ee', { seg: 9, sy: .5 }); }
  };
  const rong = p => { for (let i = 0; i < 7; i++) { const a = i * .9; for (let j = 0; j < 4; j++) p.ball(Math.cos(a) * (.12 + j * .13), .1 + j * .07 * (i % 3), Math.sin(a) * (.12 + j * .13), .13 - j * .015, j % 2 ? '#3f9a3f' : '#6cc95a', { seg: 6, sy: .7 }); } };
  // đáy chậu khi chưa có nước, và biển mới, huy hiệu
  const dayCan = p => p.cyl(0, .765, 0, 1.12, .02, '#d9edf8', { seg: 22, flat: 1 });
  // ---------- bạn Chấm lớn dần qua bốn chặng. b: 1 nòng nọc, 2 thêm hai chân sau, 3 đủ bốn chân và đuôi ngắn, 4 ếch con (cả bốn file dùng chung một dáng)
  const cham = b => p => {
    const c = ['', '#4b4468', '#4f5a5e', '#7d7a48', '#6ccf4e'][b], d = ['', '#5f5785', '#66757a', '#9c9a62', '#8be36a'][b], I = '#2b2140', y = b > 2 ? .72 : .62;
    p.ball(0, y, 0, .62, c, { seg: 14, sy: .86, sz: 1.08 }); p.ball(0, y - .12, .2, .46, ['', '#8d84b5', '#8d84b5', '#d9d3a0', '#f4ffd9'][b], { seg: 11, sy: .74 });
    if (b < 4) { const n = b === 3 ? 4 : 6; for (let i = 0; i < n; i++) p.ball(Math.sin(i * .8) * .12, y + i * .03, -.62 - i * .24, .3 - i * .035, c, { seg: 8, sy: 1.25, sz: .95 }); if (b < 3) for (const s of [-1, 1]) p.ball(-.12, y + .15 + s * .2, -1.75, .26, d, { seg: 7, sy: .7, sz: 1.3, rx: s * .5 }); }
    for (const s of [-1, 1]) {
      const ex = s * .3, ey = y + [0, .28, .28, .36, .56][b], ez = [0, .42, .42, .4, .22][b];
      if (b > 3) p.ball(ex, ey, ez - .06, .24, c, { seg: 9 }); p.ball(ex, ey, ez, .2, '#ffffff', { seg: 10 }); p.ball(ex * .95, ey, ez + .12, .125, I, { seg: 9 }); p.ball(ex * .95 + .05, ey + .06, ez + .22, .042, '#ffffff', { seg: 5 });
      p.ball(s * .42, y - .04, .46, .1, '#ff9fb2', { seg: 7, sz: .5 });
      if (b > 1) { p.ball(s * .56, .3, -.22, .23, d, { seg: 8, sy: .85, sz: 1.35 }); p.ball(s * .74, .09, .02, .16, d, { seg: 7, sy: .5, sz: 1.7 }); for (const k of [-1, 0, 1]) p.ball(s * .74 + k * .13, .06, .3, .075, d, { seg: 5 }); }
      if (b > 2) { p.ball(s * .48, .36, .42, .11, d, { seg: 7, sy: 2.1, rz: s * .25 }); for (const k of [-1, 0, 1]) p.ball(s * .55 + k * .1, .07, .56, .07, d, { seg: 5 }); }
    }
    for (let i = -4; i <= 4; i++) p.ball(i * .045, y - .1 + i * i * .0055, .672 - Math.abs(i) * .007, .036, '#a8434f', { seg: 5 });
    if (b === 4) for (const [x, z] of [[-.2, -.3], [.22, -.2], [0, -.5]]) p.ball(x, y + .47 - Math.abs(z) * .2, z, .1, '#4caf3a', { seg: 6, sy: .5 });
  };
  // chậu nước hồ có quai, Chấm ngồi trong (b = 0: chậu không). Đáy ở gốc, cao khoảng 1.9
  const chau = b => p => {
    p.cyl(0, 0, 0, .95, .72, '#a8e4ff', { r2: 1.18, seg: 20, top: '#dff6ff' }); p.ring(0, .76, 0, 1.17, .09, '#ffffff', { rx: Math.PI / 2, seg: 22 }); p.cyl(0, .7, 0, 1.14, .06, '#49b7e8', { seg: 20, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * 1.2, .62, 0, .15, '#ff8fab', { seg: 7 }); p.ball(s * .8, .78, -.45, .2, '#58b84c', { seg: 7, sy: .3 }); } p.ball(0, .34, 1.02, .16, '#ff8fab', { seg: 8, sz: .4 });
    if (b) p.at(0, .52, .08, 0, cham(b), .74);
  };

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, thin = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, svg = (s, px) => `<svg viewBox="0 0 100 100"${px ? ` style="width:${px}px;height:${px}px"` : ''}>${s}</svg>`, gom = (n, f) => range(n).map(f).join('');
  const drop = (x, y, k, c = '#4db8f5') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -34C14 -12 24 0 24 14A24 24 0 0 1 -24 14C-24 0 -14 -12 0 -34Z" fill="${c}" ${st}/><path transform="translate(${x} ${y}) scale(${k})" d="M-12 14A12 12 0 0 0 -2 25" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  const leaf = (x, y, r, c, k = 1) => `<ellipse cx="${x + 14 * k}" cy="${y}" rx="${16 * k}" ry="${7 * k}" transform="rotate(${r} ${x} ${y})" fill="${c}" ${thin}/>`;
  const MON = {
    meo: `<ellipse cx="50" cy="60" rx="47" ry="26" fill="#fff" ${st}/><ellipse cx="50" cy="58" rx="35" ry="17" fill="#cfeaff"/><path d="M68 54L90 38V72Z" fill="#4f9bd0" ${st}/><path d="M12 54C24 30 56 30 74 54C56 78 24 78 12 54Z" fill="#6fb7e8" ${st}/><path d="M34 40Q42 54 34 68" fill="none" ${thin}/><circle cx="25" cy="50" r="4.5" fill="${INK}"/><path d="M46 46q5 4 0 8M57 46q5 4 0 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    tho: gom(9, i => `<path d="M${16 + i * 8.5} 36L${8 + i * 10.5} ${12 + (i % 3) * 6}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${16 + i * 8.5} 36L${8 + i * 10.5} ${12 + (i % 3) * 6}" stroke="#f2d468" stroke-width="3.5" stroke-linecap="round"/>`) + `<rect x="8" y="34" width="84" height="50" rx="10" fill="#e8c65a" ${st}/><path d="M18 48h18M44 44h16M66 52h18M20 64h14M42 60h18M68 68h16M22 76h12M46 74h14" stroke="#b98f2c" stroke-width="3.5" stroke-linecap="round"/><path d="M30 34V84M70 34V84" stroke="#c9603f" stroke-width="6"/>`,
    khi: `<path d="M20 22C18 60 44 84 84 70C70 62 44 52 36 18Z" fill="#ffd93b" ${st}/><path d="M22 20C30 62 52 78 90 66C72 56 56 40 48 14Z" fill="#ffe467" ${st}/><path d="M22 22L48 14L44 6L26 10Z" fill="#a98a2c" ${st}/><circle cx="88" cy="67" r="4" fill="#7a5a20"/>`,
    ga: `<path d="M12 46Q50 6 88 46Z" fill="#f2cf6a" ${st}/>` + gom(13, i => `<ellipse cx="${26 + (i * 17) % 50}" cy="${42 - (i * 7) % 15}" rx="5.5" ry="3.2" transform="rotate(${i * 47} ${26 + (i * 17) % 50} ${42 - (i * 7) % 15})" fill="${i % 2 ? '#fff3c4' : '#d99e2f'}" stroke="${INK}" stroke-width="1.5"/>`) + `<path d="M8 46H92C92 76 74 90 50 90S8 76 8 46Z" fill="#ff8f6b" ${st}/><path d="M22 62q28 16 56 0" fill="none" stroke="#fff1d6" stroke-width="6" stroke-linecap="round"/>`,
    bo: gom(9, i => `<path d="M${40 + i * 2.6} 88C${36 + i * 3.4} 60 ${14 + i * 8} 46 ${4 + i * 11.5} ${20 - (i % 2) * 12}C${26 + i * 7.6} 38 ${42 + i * 4} 60 ${46 + i * 2.4} 88Z" fill="${i % 2 ? '#8fdc62' : '#4caf3a'}" ${thin}/>`) + `<rect x="34" y="66" width="34" height="11" rx="5" fill="#ff8fab" ${st}/>`,
    truc: gom(3, i => `<g transform="rotate(${-12 + i * 12} 50 90)"><rect x="${20 + i * 22}" y="${14 + (i % 2) * 6}" width="17" height="74" rx="5" fill="${i % 2 ? '#a5dd6c' : '#8fd45a'}" ${st}/><path d="M${20 + i * 22} ${40 + i * 3}h17M${20 + i * 22} ${64 - i * 2}h17" ${st}/></g>`) + leaf(76, 24, -30, '#4caf3a', 1.1) + leaf(24, 28, 205, '#4caf3a', 1),
  };
  // miệng của từng bạn. x: phim chụp (xanh xám), không thì có màu lông
  const mieng = (k, x) => {
    const [c, b] = FURS[k], F = x ? '#4a7fae' : c, B = x ? '#6fa3cf' : b, T = x ? '#f4fdff' : '#fff', M = x ? '#1c3a5c' : '#8a2f45', L = x ? '#9cc7e6' : '#ff7f9a', O = x ? '#8ab9dd' : '#ff9a2e', S = x ? `stroke="#dff4ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"` : st, S2 = x ? `stroke="#1c3a5c" stroke-width="2.5" stroke-linejoin="round"` : `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
    let s = `<rect x="2" y="2" width="96" height="96" rx="16" fill="${x ? '#17304d' : '#fff'}" ${x ? 'stroke="#8ab9dd" stroke-width="4"' : 'stroke="none"'}/>`;
    if (k === 'ga') s += `<path d="M4 30Q24 6 50 18V80Q26 92 4 70Z" fill="${F}" ${S}/><path d="M44 24Q76 22 94 46Q70 52 44 50Z" fill="${O}" ${S}/><path d="M44 56Q66 56 82 66Q62 76 44 72Z" fill="${O}" ${S}/><path d="M34 76q-8 18 4 18t10 -16z" fill="${x ? '#6fa3cf' : '#ff4d5e'}" ${S}/><circle cx="60" cy="36" r="2.6" fill="${INK}"/><circle cx="24" cy="38" r="6" fill="${INK}"/>`;
    if (k === 'meo') s += `<circle cx="50" cy="52" r="42" fill="${F}" ${S}/><path d="M18 54Q50 66 82 54Q78 92 50 92T18 54Z" fill="${M}" ${S}/><ellipse cx="50" cy="82" rx="14" ry="8" fill="${L}"/><path d="M27 58l5 19 7-17zM61 60l7 17 5-19z" fill="${T}" ${S2}/><path d="M34 88l4-13 6 15zM56 90l6-15 5 12z" fill="${T}" ${S2}/><ellipse cx="36" cy="46" rx="16" ry="12" fill="${B}" ${S}/><ellipse cx="64" cy="46" rx="16" ry="12" fill="${B}" ${S}/><path d="M42 30h16l-8 11z" fill="${L}" ${S}/><path d="M3 38l22 6M2 52l22-2M97 38l-22 6M98 52l-22-2" stroke="${x ? '#dff4ff' : INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (k === 'tho') s += `<circle cx="50" cy="48" r="42" fill="${F}" ${S}/><ellipse cx="50" cy="66" rx="20" ry="14" fill="${M}" ${S}/><path d="M38 58h12v29q0 5-6 5t-6-5zM50 58h12v29q0 5-6 5t-6-5z" fill="${T}" ${S2}/><ellipse cx="35" cy="50" rx="18" ry="14" fill="${B}" ${S}/><ellipse cx="65" cy="50" rx="18" ry="14" fill="${B}" ${S}/><path d="M40 30Q50 24 60 30L50 42Z" fill="${L}" ${S}/><circle cx="29" cy="50" r="2" fill="${INK}"/><circle cx="37" cy="54" r="2" fill="${INK}"/><circle cx="71" cy="50" r="2" fill="${INK}"/><circle cx="63" cy="54" r="2" fill="${INK}"/>`;
    if (k === 'bo') s += `<ellipse cx="50" cy="44" rx="46" ry="36" fill="${B}" ${S}/><ellipse cx="30" cy="36" rx="7" ry="9" fill="${M}"/><ellipse cx="70" cy="36" rx="7" ry="9" fill="${M}"/><path d="M20 56Q50 68 80 56Q80 82 50 82T20 56Z" fill="${M}" ${S}/>` + gom(6, i => `<rect x="${27 + i * 8}" y="${69 + (i > 0 && i < 5 ? 2 : 0)}" width="7" height="9" rx="2" fill="${T}" ${S2}/>`) + `<path d="M46 62Q44 80 62 84Q82 88 92 70Q98 58 88 58Q80 74 68 70Q60 68 62 60Z" fill="${L}" ${S}/>`;
    if (k === 'khi') s += `<circle cx="50" cy="48" r="44" fill="${F}" ${S}/><ellipse cx="50" cy="56" rx="40" ry="34" fill="${B}" ${S}/><circle cx="44" cy="32" r="3" fill="${INK}"/><circle cx="56" cy="32" r="3" fill="${INK}"/><path d="M18 46Q50 58 82 46Q80 84 50 84T18 46Z" fill="${M}" ${S}/>` + gom(6, i => `<rect x="${27 + i * 8}" y="${53 + (i > 0 && i < 5 ? 1.5 : 0)}" width="7.4" height="10" rx="2.5" fill="${T}" ${S2}/><rect x="${27 + i * 8}" y="${69 + (i > 0 && i < 5 ? 2 : 0)}" width="7.4" height="9" rx="2.5" fill="${T}" ${S2}/>`);
    if (k === 'truc') s += `<circle cx="50" cy="48" r="44" fill="${F}" ${S}/><path d="M36 20Q50 14 64 20Q60 34 50 34T36 20Z" fill="${INK}" ${S}/><path d="M10 42Q50 54 90 42Q92 90 50 90T10 42Z" fill="${M}" ${S}/>` + gom(4, i => `<path d="M${19 + i * 16} ${50 + (i % 3 ? 2 : 0)}h15v11q-4 5-7.500 0q-4 5-7.500 0z" fill="${T}" ${S2}/><path d="M${19 + i * 16} ${80 - (i % 3 ? 0 : 3)}h15v-11q-4 -5-7.500 0q-4 -5-7.500 0z" fill="${T}" ${S2}/>`);
    return svg(s);
  };
  // đá rêu nhìn qua kính lúp
  const daSvg = (kieu, nuoc, px = 150) => {
    const id = 'thuy1' + kieu + (nuoc ? 1 : 0), bg = nuoc === 0 ? '#ffe9b8' : '#8fdcf8'; let s = `<defs><clipPath id="${id}"><circle cx="50" cy="50" r="44"/></clipPath></defs><circle cx="50" cy="50" r="46" fill="${bg}"/><g clip-path="url(#${id})">`;
    s += nuoc === 0 ? `<path d="M0 74H100V100H0Z" fill="#e2bd74"/><circle cx="82" cy="18" r="10" fill="#ffd23f"/>` : `<path d="M0 78H100V100H0Z" fill="#e7cf98"/><path d="M4 14q8 -6 16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="34" r="4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="88" cy="38" r="3" fill="none" stroke="#fff" stroke-width="3"/>`;
    s += `<path d="M10 84C6 56 24 26 50 26S94 56 90 84Z" fill="#aab3c6" ${st}/>`; if (kieu === 'tron') s += `<path d="M30 50Q38 38 52 38" fill="none" stroke="#e6ebf4" stroke-width="7" stroke-linecap="round"/><path d="M62 60l8 8M58 74l6-6" stroke="#7f899e" stroke-width="4" stroke-linecap="round"/>`;
    else { s += `<path d="M10 78C6 54 24 24 50 24S94 54 90 78Q84 70 77 78T64 78T51 78T38 78T25 78T10 78Z" fill="#4fae48" ${st}/>`; if (kieu === 'nguyen') s += [[20, 67], [41, 68], [63, 67], [29, 56], [50, 57], [70, 55], [38, 45], [57, 44], [46, 34]].map(([x, y]) => `<path d="M${x} ${y}q4 -9 8 0" fill="none" stroke="#9be572" stroke-width="4" stroke-linecap="round"/>`).join('');
      if (kieu === 'nho') s += gom(15, i => { const r = Math.floor(i / 5), x = 24 + (i % 5) * 12 + (r % 2) * 5, y = 44 + r * 12 + (i % 2) * 3; return `<ellipse cx="${x}" cy="${y}" rx="4.200" ry="2.800" transform="rotate(${(i * 53) % 90 - 45} ${x} ${y})" fill="#f1f5fb" stroke="#2f7a34" stroke-width="1.500"/>`; });
      if (kieu === 'to') s += `<path d="M20 44q10 -4 14 4q12 -2 10 10q-2 12 -15 10q-13 -2 -13 -12z" fill="#e6ebf4" ${thin}/><path d="M58 34q12 -2 14 8q12 2 8 14q-6 10 -18 6q-12 -6 -10 -16z" fill="#e6ebf4" ${thin}/>`; }
    return svg(s + `</g><circle cx="50" cy="50" r="46" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="50" cy="50" r="46" fill="none" stroke="#ffd23f" stroke-width="3"/><path d="M24 26q8 -10 18 -11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`, px);
  };
  const RONG = `<path d="M50 92C44 70 58 60 48 40S54 18 48 8M32 92C28 76 38 66 28 50S32 34 28 26M68 92C72 74 60 68 70 48S66 32 74 22" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M50 92C44 70 58 60 48 40S54 18 48 8M32 92C28 76 38 66 28 50S32 34 28 26M68 92C72 74 60 68 70 48S66 32 74 22" fill="none" stroke="#4caf3a" stroke-width="7" stroke-linecap="round"/>` + leaf(50, 56, -20, '#8fdc62', .8) + leaf(47, 36, 200, '#8fdc62', .8) + leaf(28, 60, 200, '#6cc95a', .7) + leaf(69, 56, -15, '#6cc95a', .7);
  const GAO = drop(50, 26, .55) + `<path d="M14 52H72V64Q72 88 43 88T14 64Z" fill="#ff8fab" ${st}/><path d="M72 58H96" ${st} stroke-width="9"/><path d="M20 58Q32 52 43 58T66 58" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const HUY = `<path d="M30 58L18 96L36 88L46 98L54 62ZM70 58L82 96L64 88L54 98L46 62Z" fill="#ff5d86" ${st}/><circle cx="50" cy="42" r="36" fill="#ffd23f" ${st}/><circle cx="50" cy="42" r="27" fill="#fffaf0" ${thin}/><ellipse cx="50" cy="50" rx="12" ry="10" fill="#ff8f6b" ${thin}/><circle cx="34" cy="42" r="5.500" fill="#ff8f6b" ${thin}/><circle cx="43" cy="31" r="6" fill="#ff8f6b" ${thin}/><circle cx="57" cy="31" r="6" fill="#ff8f6b" ${thin}/><circle cx="66" cy="42" r="5.500" fill="#ff8f6b" ${thin}/>`;
  const BAT = `<path d="M8 46H92C92 76 74 90 50 90S8 76 8 46Z" fill="#b48cff" ${st}/><ellipse cx="50" cy="46" rx="42" ry="12" fill="#a8e2ff" ${st}/><path d="M30 46q8 -5 16 0t16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + drop(50, 22, .5);
  const LA = `<path d="M50 96V80" ${st} stroke-width="8"/><path d="M50 84C22 86 8 66 16 46C22 28 40 20 50 4C60 20 78 28 84 46C92 66 78 86 50 84Z" fill="#5cc54a" ${st}/><path d="M50 82V24M50 66L30 52M50 66L70 52M50 48L36 38M50 48L64 38" fill="none" stroke="#c8f2a4" stroke-width="4" stroke-linecap="round"/>`;
  const DOI = svg(`<path d="M10 14V34Q10 44 17 44V90M24 14V34Q24 44 17 44M17 14V40M88 90V14Q72 24 76 52H88" fill="none" ${st} stroke-width="7"/><circle cx="50" cy="54" r="25" fill="#b48cff" ${st}/><circle cx="50" cy="54" r="15" fill="#e6d8ff" ${thin}/>`, 64);

  // ---------- nhóm bệnh nhân: tự nhảy tới chỗ được giao, tự đi theo bệ của mình khi phân loại
  function phongKham(m, ks, x0, z0) {
    const L = ks.map((k, i) => { const tt = { k, i, vui: false, lac: 0 }, r = { k, tt, x: x0 + (i - (ks.length - 1) / 2) * 4.6, z: z0, s: 1.35 }; r.p = m.prop(thu(tt), r.x, 0, r.z, { s: r.s, sr: 1.25 }); r.g = r.p.g; r.cx = r.x; r.cz = r.z; r.nhay = 0; return r; });
    let last = C.now; const tick = now => {
      const dt = Math.min(.2, now - last); last = now;
      for (const r of L) {
        if (r.theo) { const s = C.W.pads.find(q => q.o.bn === r.k); if (s) { r.x = s.x; r.z = s.z - 2.3; } }
        const dx = r.x - r.cx, dz = r.z - r.cz, d = Math.hypot(dx, dz), u = Math.min(1, dt * 5); r.cx += dx * u; r.cz += dz * u; if (r.nhay > 0) r.nhay = Math.max(0, r.nhay - dt);
        const y = d > .15 ? Math.abs(Math.sin(now * 9)) * .5 : r.nhay > 0 ? Math.abs(Math.sin(r.nhay * 6)) * .9 : 0; r.g.position.set(r.cx, .14 + y, r.cz); r.g.rotation.y = d > .6 ? Math.atan2(dx, dz) * .5 : r.quay || 0;
      }
    };
    C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
    return { L, cua: k => L.find(r => r.k === k), hang: (cx, cz, gap) => L.forEach((r, i) => { r.x = cx + (i - (L.length - 1) / 2) * gap; r.z = cz; }), lac: r => { r.tt.lac = C.now + .9; }, nhay: (r, s = 1.6) => { r.nhay = s; }, theo: v => L.forEach(r => { r.theo = v; }) };
  }

  async function steps(m, lv) {
    const H = C.blocks.hospital, hx = H.x, hz = H.z, cz = hz + 8, K = C.blocks.park, px = K.x, pz = K.z, L1 = lv === 1, P = C.player, vx = px + 10.9, vz = pz - .5;
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); }, nen = p => { p.catch(() => {}); return p; };
    const bs = C.who('nhospital'), vit = C.who('npark'), dat = (n, x, z, yaw = 0) => { if (n) { n.x = x; n.z = z; n.yaw = yaw; } };
    m.clean(() => [bs, vit].forEach(n => n && dat(n, n.home.x, n.home.z, n.home.yaw)));

    const no = pick(['khi', 'truc']), an = pick(['tho', 'bo']), ks = L1 ? ['meo', no, pick(['tho', 'bo', 'ga'])] : lv === 2 ? ['meo', no, an] : ['meo', no, 'ga', an], n = ks.length, khach = phongKham(m, G.shuffle(ks), hx, cz - 5.6), to = khach.cua(no);

    // ---------- khám bụng: tới nghe từng bạn (chưa tính điểm)
    {
      hold(); const st = await m.stage({ at: 'hospital', shot: { z: cz - 2, y: 1.8, dist: 17.5, pitch: .42 } }, { n }); await m.say(T.k1);
      const Q = khach.L.map((r, i) => Object.assign(m.station({ html: '🩺', cls: 'item', y: .9 }, r.x, cz - 1.6, i), { r1: r })), keu = G.shuffle([T.b0, T.b1, T.b2, T.b0]); void st;
      for (const t of keu.slice(0, n)) {
        while (P.frozen) C.freeze(false); const s = await m.step(() => Q, { bot: l => l[0], nag: () => m.say(T.k1).catch(() => {}) }); C.freeze(true); G.sfx('pop'); khach.lac(s.r1); s.kill();
        const b = m.label(`<div class="CT-c item">${DOI}</div>`, { x: s.r1.x, y: 4.1, z: s.r1.z }, { far: 300, ref: 20, max: .9 }); await m.say(t, no); b.remove();
      }
      m.unstage();
    }

    // 1. PHIM CHỤP MIỆNG: mỗi cái miệng là của ai (mức 3: nghe câu đố)
    {
      khach.theo(true); const j = lv - 1;
      await m.sort({ key: 'mieng-' + ks.slice().sort().join('-'), label: (lv === 3 ? 'Câu đố về cái miệng: ' : 'Miệng này của ai: ') + ks.map(k => TEN[k]).join(', '), bins: khach.L.map(r => ({ id: r.k, bn: r.k })), items: some(ks, 3).map(k => ({ bin: k, html: lv === 3 ? '❓' : mieng(k, lv === 2) })), shot: { dist: 18.5 },
        ask: again => m.say(lv === 3 ? T.m3 : again ? T.m1 : [lv === 2 ? T.m2 : T.m0, T.m1]), show: it => (lv === 3 ? m.say(BAN[it.bin][j], 'do') : m.say(BAN[it.bin][j])), explain: async (it, b) => { khach.lac(khach.cua(b.id)); await m.say(BAN[b.id][3]); if (lv === 3) await m.say(BAN[it.bin][2], 'do'); }, brief: it => { it.roi = true; khach.nhay(khach.cua(it.bin), 1); return m.say(BAN[it.bin][3]); },
        placed: async it => { khach.nhay(khach.cua(it.bin)); if (it.roi) await m.nap(500); else await m.say(BAN[it.bin][3]); } });
      khach.theo(false);
    }

    // 2. HỘP CƠM BỊ LẪN: bước vào hai ô thì hai hộp đổi chỗ cho nhau
    const bua = [];
    {
      const ai = khach.L.map(r => r.k), gap = n > 3 ? 4.7 : 5.6; let co = [], lan = 0, pads = [], chon = null; khach.hang(hx, cz - 5.8, gap);
      const dao = () => { let l; if (L1) { const [a, b] = some(range(n), 2); l = ai.slice(); [l[a], l[b]] = [l[b], l[a]]; } else do l = G.shuffle(ai.slice()); while (l.some((k, i) => k === ai[i])); return l; };
      const ve = () => pads.forEach((s, i) => { s.card.innerHTML = svg(MON[co[i]], 88); s.cls('ok', chon === i); }), doi = (a, b) => { [co[a], co[b]] = [co[b], co[a]]; chon = null; ve(); G.sfx('star'); }; const dau = dao();
      const sai = () => co.findIndex((k, i) => k !== ai[i]);
      await m.make({ key: `com-${L1 ? 'mot' : 'moi'}-${ks.slice().sort().join('-')}`, label: 'Đổi hộp cơm cho đúng: ' + ks.map(k => TEN[k]).join(', '), at: 'hospital', okAt: [9.8, 4.6], shot: { z: -1.3, y: 1.6, dist: 21, pitch: .62 },
        build: api => { co = dau.slice(); pads = ai.map((k, i) => api.pad((i - (n - 1) / 2) * gap, .3, svg(MON[co[i]], 88), () => { if (chon === null) { chon = i; ve(); } else if (chon === i) { chon = null; ve(); } else doi(chon, i); }, { y: .7, r: 1.6 })); },
        check: () => (sai() < 0 ? true : { i: sai() }), reset: () => { co = dau.slice(); chon = null; ve(); }, wrong: () => { co = lan++ ? dao() : dau.slice(); ve(); }, solve: async fast => { chon = null; for (let i = 0; i < n; i++) if (co[i] !== ai[i]) { doi(i, co.indexOf(ai[i])); if (!fast) await m.nap(900); } },
        ask: again => m.say(again ? T.h1 : [T.h0, T.h1]), explain: r => { khach.lac(khach.L[r.i]); return m.say([BAN[ai[r.i]][5], BAN[ai[r.i]][3]]); }, brief: r => { khach.lac(khach.L[r.i]); return m.say(BAN[ai[r.i]][4]); } });
      hold(); m.shot({ x: hx, z: cz - 3.6, y: 1.6, yaw: 0, dist: n > 3 ? 16 : 14.5, pitch: .34 }); khach.L.forEach(r => bua.push(m.prop(MON3[r.k], r.x, 0, r.z + 2, { s: 1.05, sr: .9 })));
      for (const r of khach.L) { r.tt.vui = true; khach.nhay(r, 2.2); G.sfx('pop'); await m.nap(260); } await m.say(T.ho, no);
    }

    // 3 (mức 2, 3). NHẶT: món hợp với bạn ăn cỏ; mức 3 thì ngược lại, nhặt món không hợp ra khỏi đĩa của Mèo
    bua.forEach(b => b.remove()); const lui = () => { khach.hang(hx, cz - 7.7, n > 3 ? 4.8 : 5.6); khach.L.forEach(r => { r.quay = 0; }); };
    if (!L1) {
      const ai = khach.cua(lv === 2 ? an : 'meo'), hinh = (o, k) => o[1] || svg({ cokho: MON.tho, cotuoi: MON.bo, ca: MON.meo, nuoc: BAT, la: LA }[k], 92); lui(); const b = m.label('<div class="CT-c item">❓</div>', () => ({ x: ai.cx, y: 4, z: ai.cz }), { far: 300, ref: 20, max: .8 });
      const D1 = lv === 2 ? HOP : BO, D2 = lv === 2 ? KHONG : DE, k1 = lv === 2 ? some(Object.keys(D1), 3) : ['sua', ...some(Object.keys(D1).filter(k => k !== 'sua'), 2)], items = [...k1.map(k => ({ ok: true, k, html: hinh(D1[k], k), t: D1[k][0] })), ...some(Object.keys(D2), 3).map(k => ({ ok: false, k, html: hinh(D2[k], k), t: D2[k][0] }))];
      await m.collect({ key: lv === 2 ? 'hop-' + an : 'khong-hop-meo', label: lv === 2 ? `Món hợp với ${TEN[an]}` : 'Món không hợp với Mèo', at: 'hospital', items, spots: G.shuffle([[-9.3, 5], [-2.9, 3.8], [2.9, 3.8], [9.3, 5], [-5.6, 9.4], [5.6, 9.4]].map(([x, z]) => ({ x: hx + x + Math.random() * .6 - .3, z: hz + z + Math.random() * .5 }))), ask: lv === 2 ? [T['c_' + an], T.c1] : [T.c3, T.c4], explain: o => { khach.lac(ai); return m.say(o.t); }, found: lv === 2 ? () => { khach.nhay(ai, 1); } : o => { khach.nhay(ai, 1); return m.say(o.t); }, after: lv === 2 ? T.co : T.c5 });
      b.remove();
    }

    // 4. ĐẾM PHẦN ĂN cho cái bụng to nhất
    {
      lui(); hold(); to.tt.vui = false; m.shot({ x: to.x, z: cz - 7, y: 1.8, yaw: 0, dist: 10.5, pitch: .24 }); khach.lac(to); await m.say(T.n0); let be = null, sai = 0; const nut = no === 'khi' ? p => banana(p, 0, .5, 0, .2, 1.5) : p => p.at(0, .1, 0, 0, treKhuc, 1.5);
      if (lv === 3) { be = m.prop(thu({ k: no, i: 3, vui: true, lac: 0 }), to.x, 0, to.z - 1, { s: .75, sr: .8 }); G.sfx('star'); await Promise.all([be.move(to.x + 2, 0, to.z + 1.3, 700, 1.3), m.say(T.n2, no)]); }
      const a = L1 ? pick([3, 4, 5]) : pick([4, 5]), b = lv === 2 ? pick([2, 3]) : pick([1, 2]), can = L1 ? a : lv === 2 ? a + b : a + a - b, b0 = m.label(`<div class="CT-c item">${DOI}</div>`, { x: to.x, y: 4, z: to.z }, { far: 300, ref: 20, max: .8 });
      await m.count({ key: L1 ? 'phan-' + a : lv === 2 ? `phan-${a}+${b}` : `phan-${a}va${a - b}`, label: L1 ? `Lấy ${a} phần ăn` : lv === 2 ? `${a} + ${b}` : `${a}, ít hơn ${b}, tất cả ${can}`, at: 'hospital', n: can, item: { icon: svg(MON[no], 54), build: nut },
        ask: L1 ? again => m.say(again ? S.phan(a) : [S.phan(a), T.n1]) : lv === 2 ? [S.sang(a), S.chieu(b)] : [S.lon(a), S.be(b), T.n3], explain: g => (sai = 1, m.say)(L1 ? [S.lay(g), S.vua(a)] : lv === 2 ? [S.lay(g), S.them(a, b)] : [S.lay(g), S.bot(a, b)]), brief: () => m.say(L1 ? S.vua(a) : lv === 2 ? S.them(a, b) : [S.bot(a, b), S.them(a, a - b)]),
        after: async () => { m.shot({ x: to.x, z: cz - 6.6, y: 1.8, yaw: 0, dist: 11.5, pitch: .26 }); const tinh = !L1 && !sai ? nen(m.say(S.them(a, lv === 2 ? b : a - b))) : null, l = range(Math.min(can, 9)).map(i => m.prop(nut, P.x, 2.6, P.z, { s: .62, shadow: false })); await Promise.all(l.map((q, i) => m.nap(i * 130).then(() => q.move(to.x - 1.9 + i * .47, 0, to.z + 2 + (i % 2) * .5, 560, 2.2)))); to.tt.vui = true; khach.nhay(to, 2); await tinh; await m.say(T.no, no); l.forEach(q => q.remove()); } }); b0.remove(); if (be) khach.be = be;
    }

    // ---------- bất ngờ: bụng ai còn kêu? Bụng của bác sĩ!
    if (lv < 3) {
      hold(); m.shot({ x: hx, z: cz - 4, y: 2, yaw: 0, dist: 20, pitch: .36 }); await m.walk(bs.x + 3.4, bs.z + 2.2); P.yaw = -2; m.shot({ x: bs.x + 1.4, z: bs.z + .8, y: 1.7, yaw: .25, dist: 9, pitch: .22 }); await m.say(T.b0); await m.say(T.g1);
      const t = range(3).map(i => m.prop(p => p.at(0, 0, 0, 0, treKhuc, 1.1), P.x, 2.2, P.z, { shadow: false })); await Promise.all(t.map((q, i) => m.nap(i * 160).then(() => q.move(bs.x + .5 + i * .45, .2, bs.z + 1.1 - i * .3, 520, 1.6)))); G.sfx('star'); bs.anim = 'cheer'; await m.say(T.g2); bs.anim = 'idle'; t.forEach(q => q.remove());
    }

    // ---------- lái xe cứu thương ra hồ công viên
    const ho = m.prop(vung, vx, -.02, vz, { shadow: false }), nho = { nhai: 0, lac: 0, y: -.34 }, ban = m.prop(cham(1), vx, nho.y, vz, { s: 1.15, ry: .55, shadow: false }); void ho;
    const boi = t => { const g = ban.g; if (nho.tha) return; g.position.set(ban.x + Math.sin(t * .8) * .22, .14 + nho.y + Math.sin(t * 2.1) * .07, ban.z + Math.cos(t * .8) * .12); g.rotation.y = nho.lac > t ? .2 + Math.sin(t * 15) * .55 : (nho.ry == null ? .55 : nho.ry) + Math.sin(t * 1.3) * .12; g.rotation.x = nho.nhai > t ? .22 + Math.sin(t * 17) * .13 : 0; }; C.W.ticks.add(boi); m.clean(() => C.W.ticks.delete(boi));
    await m.say(T.v0, 'npark'); free(); await m.ride('cuuthuong', { say: T.v1, at: { x: hx + 2, z: hz + 11 } });
    dat(vit, px + 6.6, pz + 1.3, 1.2);
    await m.rings([{ x: hx + 3, z: hz + 23.5 }], { r: 5 }); await m.rings([{ x: C.road(1), z: C.road(3) + 24 }], { say: lv < 3 ? T.v2 : undefined, r: 5 }); dat(bs, px + 14, pz + 3.7, -2);
    await m.go({ x: px - 13, z: C.road(4) }, { icon: '🦆', r: 5.5 }); await m.go({ x: px + 1, z: pz + 20.5 }, { icon: '🦆', r: 5.5 }); m.unride(); await m.go({ x: px + 5.5, z: pz + 7.5 }, { icon: '🦆' });

    // ---------- gặp bạn lạ: chê cả cá, cỏ, thóc
    const toi = (d = 11.5, dx = 0, y = 1) => m.shot({ x: vx - 1 + dx, z: vz + .6, y, yaw: 0, dist: d, pitch: .4 });
    hold(); await m.walk(vx - 3.4, vz + 4.6); P.yaw = 2.6; toi(12.5); await m.say(T.d0, 'npark'); const moi = [caDia, coTuoi, thocBat].map((f, i) => m.prop(f, vit.x, 1.2, vit.z, { s: .8, sr: .7 })), noi = nen(m.say(T.d1, 'npark'));
    for (let i = 0; i < 3; i++) { await moi[i].move(vx - 1.9 + i * 1.9, 0, vz + 3.1, 520, 1.3); nho.lac = C.now + 1; await m.nap(420); } await noi; await m.say(T.d2, 'cham'); if (L1) await m.say(T.d3); moi.forEach(q => q.remove());

    // 5. SOI ĐÁ RÊU: vết gặm nào là của bạn lạ (mức 3: vừa bé tí, vừa ở dưới nước)
    const bo = { x: px - (lv === 3 ? 2.8 : 1.5), z: pz + 9.5 };
    {
      const O = L1 ? [['nho'], ['nguyen'], ['tron']] : lv === 2 ? [['nho'], ['to'], ['nguyen']] : [['nho', 1], ['nho', 0], ['to', 1], ['nguyen', 1]];
      await m.choose({ key: 'vet-gam-' + lv, label: L1 ? 'Hòn đá có vết gặm' : lv === 2 ? 'Vết gặm bé tí' : 'Vết gặm bé tí, đá ở dưới nước', at: bo, gap: lv === 3 ? 5.2 : 6, options: O.map(([k, w], i) => ({ ok: i === 0, k, w, html: daSvg(k, w, lv === 3 ? 140 : 156), build: p => p.at(0, 0, -2.2, 0, da(k, w), 1.15), y: 2.5 })), shot: { x: px + (lv === 3 ? 1.6 : 2.4), dist: 21.5, pitch: .46 },
        ask: L1 ? T.q1b : [lv === 2 ? T.q2 : T.q3, T.qb], explain: o => T['x_' + (o.k === 'nho' ? 'bo' : o.k)], brief: () => (L1 ? T.q1b : lv === 2 ? T.q2 : T.x_nho) });
      hold(); const r = m.prop(da('nho'), vx + 1.2, .02, vz + .15, { s: .95, shadow: false }); ban.x = vx - .35; ban.z = vz + .35; nho.ry = 1.15; await m.walk(vx - 3.6, vz + 4.4); P.yaw = 2.5; toi(8.8, .9, .8); nho.nhai = C.now + 9; await m.say(T.e1, 'cham'); await m.say(T.e2); nho.nhai = 0; khach.da = r;
    }

    // 6. CHUẨN BỊ CHẬU: đủ gáo nước hồ, thả đúng món
    const tx = px + 4, tz = pz + 4.4; let chauM;
    {
      const san = lv === 3 ? pick([2, 3]) : 0, can = L1 ? pick([2, 3, 4]) : lv === 2 ? pick([4, 5]) : san + pick([2, 3]), at = { x: tx, z: pz + 8 }; let w = san, mon = [], vat = [], lab, day = null, thaRong = null; await m.say(T.t0);
      const MA = { rong: [RONG, rong], thoc: [MON.ga, thocBat], ca: [MON.meo, caDia], co: [MON.bo, coTuoi] };
      const draw = () => { lab.el.firstChild.innerHTML = `<div style="display:grid;grid-template-columns:repeat(${Math.min(5, Math.max(1, w))},auto);gap:0">${w ? svg(drop(50, 52, 1.1), 40).repeat(w) : svg(`<path d="M10 40H90L80 90H20Z" fill="#fff" ${st} stroke-dasharray="9 9"/>`, 46)}</div>`; if (day) day.g.visible = !w; vat.forEach(v => v.remove()); vat = mon.map((k, i) => m.prop(MA[k][1], tx + (i - (mon.length - 1) / 2) * .8, 1.12, tz + .35, { s: k === 'rong' ? 1.1 : .55, shadow: false })); };
      const bay = async (f, s) => { if (C.auto) return; const q = m.prop(f, P.x, 2.4, P.z, { s, shadow: false }); await q.move(tx, 1.1, tz, 420, 1.6); q.remove(); };
      const nuoc = async () => { if (w >= 7) return; await bay(p => { p.ball(0, 0, 0, .3, '#4db8f5', { seg: 8 }); p.cone(0, .2, 0, .22, .4, '#4db8f5', { seg: 8 }); }, 1); w++; draw(); }, tha = async k => { if (mon.length > 2 || mon.includes(k)) return; await bay(MA[k][1], .6); mon.push(k); draw(); }, lai = () => { w = san; mon = []; draw(); };
      const O = L1 ? ['rong', pick(['thoc', 'ca'])] : ['rong', ...some(['thoc', 'ca', 'co'], 2)], ph = G.shuffle(O); let lan = 0; void thaRong;
      await m.make({ key: L1 || lv === 2 ? 'chau-' + can : `chau-${san}-${can}`, label: lv === 3 ? `Chậu ${can} gáo, đã có ${san}, thả rong` : `Chậu ${can} gáo nước, thả rong`, at, okAt: [7.6, 3.7], shot: { x: L1 ? .6 : -1.6, z: -1, y: 1.4, dist: L1 ? 21 : 22, pitch: .5 },
        build: api => { chauM = m.prop(chau(0), tx, 0, tz, { s: 1.55, sr: 1.6 }); day = m.prop(dayCan, tx, 0, tz, { s: 1.55, shadow: false }); lab = m.label('<div class="CT-c item"></div>', { x: tx, y: 3.1, z: tz }, { far: 300, ref: 20, max: 1 }); api.pad(L1 ? -8.4 : -12, -1.4, svg(GAO, 86), nuoc, { color: '#8fd3ff', y: 1 }); const g = L1 ? [-4.2, 4.2] : [-8.2, -4.4, 4.2]; ph.forEach((k, i) => api.pad(g[i], -1.4, svg(MA[k][0], 86), () => tha(k), { color: '#b7ec9c', y: 1 })); api.pad(-2.2, 5.2, '↩️', lai, { color: '#ffb98a', y: 1 }); draw(); },
        check: () => { const x = mon.find(k => k !== 'rong'); return w !== can ? { w } : x ? { x } : !mon.length ? { k: 1 } : true; }, reset: lai, wrong: () => { if (lan++) { w = can; mon = [O[1]]; } else { w = can - 1; mon = ['rong']; } draw(); },
        solve: async fast => { lai(); while (w < can) { w++; draw(); if (!fast) { G.sfx('pop'); await m.nap(380); } } mon = ['rong']; draw(); }, ask: lv === 3 ? [S.can(can, san), T.t2] : [S.gao(can), T.t1],
        explain: r => m.say(r.w != null ? [S.co(r.w), ...(lv === 3 ? [S.them(san, can - san)] : [S.gao(can)])] : [r.x ? T.tx : T.t_k, T.ty]), brief: r => m.say(r.w != null ? [S.co(r.w), lv === 3 ? S.them(san, can - san) : S.gao(can)] : T.e2), after: T.to });
      lab.remove(); vat.forEach(v => v.remove()); if (day) day.remove(); mon = [];
    }

    // ---------- bạn lạ nhảy vào chậu, có tên là Chấm
    {
      hold(); khach.da.remove(); C.pal.spot = { x: tx + 3.5, z: tz + 1.5 }; await m.walk(tx - 3.2, tz + 2); P.yaw = 1.6; const cam = (d = 10.5, x = 0) => m.shot({ x: tx + x, z: tz + .3, y: 1.7, yaw: 0, dist: d, pitch: .27 }); m.shot({ x: tx + 3, z: tz - 1.6, y: 1.8, yaw: 0, dist: 14, pitch: .34 }); nho.tha = true; G.sfx('win'); ban.g.rotation.y = -.6;
      ban.z = vz; ban.y0 = .14 + nho.y; await ban.move(tx, 1, tz, 1000, 3.6); ban.remove(); chauM.remove(); chauM = m.prop(chau(1), tx, 0, tz, { s: 1.55, sr: 1.6, ry: .25 }); const tia = range(8).map(i => m.prop(p => p.ball(0, 0, 0, .16, '#4db8f5', { seg: 7 }), tx, 1.3, tz, { shadow: false })); nen(Promise.all(tia.map((q, i) => q.move(tx + Math.cos(i * .8) * 2.3, -.3, tz + Math.sin(i * .8) * 2, 620, 1.7))).then(() => tia.forEach(q => q.remove())));
      cam(); const lacLu = (k = 1) => nen(m.tween(1100, u => { chauM.g.rotation.z = Math.sin(u * PI * 6) * .07 * k * (1 - u); chauM.g.position.y = .14 + Math.abs(Math.sin(u * PI * 3)) * .3 * k * (1 - u); })); lacLu(); await m.say(T.z0, 'cham'); nen(m.tween(1300, u => { chauM.g.rotation.y = .25 + u * PI * 2; })); await m.say(T.z2, 'cham'); await m.say(T.z3); cam(11.5); await m.say(T.z4); lacLu(1.4); nen(m.play('cheer', 1400)); await m.say(T.z5, 'cham'); await m.say(T.z6);
    }

    // ---------- đưa Chấm về phòng khám, các bạn ra đón
    chauM.remove(); C.pal.spot = null; free(); m.carry({ build: p => p.at(0, .1, 0, 0, chau(1), .72) }); await m.ride('cuuthuong', { say: T.r0, at: { x: px + 2, z: pz + 14 } }); if (khach.be) khach.be.remove();
    khach.L.sort((a, b) => (b.k === 'meo') - (a.k === 'meo')); khach.hang(hx + 3.2, hz + 2.4, n > 3 ? 4.1 : 4.6); khach.L.forEach(r => { r.tt.vui = true; }); const bang = m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 3.3, 0, 0, .14, 5, '#ffd76e', { seg: 8 }); p.soft(0, 4.1, -.05, 7.4, 1.6, .3, '#ff8fab', { b: .14 }); p.sign(0, 4.3, .13, 'KHÁM CẢ THÚ THẬT', { w: 6.6, h: 1.2, bg: '#fffaf0', fg: '#d6336c', frame: '#fffaf0' }); for (const s of [-1, 1]) { p.ball(s * 3.3, 5.15, 0, .3, '#ff5d86', { seg: 8 }); for (const [x, y] of [[-.2, .22], [0, .32], [.2, .22]]) p.ball(s * 2.9 + x, 5.75 + y, .1, .1, '#a8683c', { seg: 6 }); p.ball(s * 2.9, 5.78, .1, .19, '#a8683c', { seg: 8, sy: .85 }); } }, hx - 9, -7, hz + 2.6, { shadow: false, s: .82 });
    await m.go({ x: C.road(1), z: C.road(3) + 8 }, { icon: '🏥', r: 6 }); dat(bs, bs.home.x, bs.home.z, bs.home.yaw); dat(vit, vit.home.x, vit.home.z, vit.home.yaw); await m.say(T.r1, 'cham'); await m.go({ x: hx + 2, z: hz + 20.5 }, { icon: '🏥', r: 5.5 }); m.unride(); await m.go({ x: hx + 1, z: hz + 10 }, { icon: '🏥' });
    hold(); m.carry(null); const cx = hx - .6, cz2 = hz + 6.2; C.pal.spot = { x: cx + 5.4, z: cz2 + 1.5 }; chauM = m.prop(chau(1), P.x, 2.2, P.z, { s: 1.35, sr: 1.4, ry: .75 }); m.shot({ x: hx + .3, z: hz + 3.6, y: 2.4, yaw: 0, dist: 17, pitch: .27 }); await Promise.all([chauM.move(cx, 0, cz2, 700, 1), m.walk(cx + 3.4, cz2 + 1.6)]); P.yaw = -2.4; khach.L.forEach((r, i) => khach.nhay(r, 2 + i * .3)); await m.nap(1500);
    const meo = khach.cua('meo'), mx = meo.x, mz = meo.z; meo.x = cx - 2.7; meo.z = cz2 - .2; meo.quay = 1; await m.nap(500); m.shot({ x: cx - 1, z: cz2, y: 1.6, yaw: 0, dist: 9.5, pitch: .24 }); await m.say(T.f1, 'meo'); nen(m.tween(1000, u => { chauM.g.rotation.z = Math.sin(u * PI * 6) * .08 * (1 - u); })); await m.say(T.f2, 'cham'); meo.x = mx; meo.z = mz; meo.quay = 0;
    m.shot({ x: hx, z: hz + 3.6, y: 3, yaw: 0, dist: 18.5, pitch: .22 }); G.sfx('win'); await Promise.all([bang.move(hx - 9, 0, hz + 2.6, 900), m.say(T.f3)]); khach.L.forEach(r => khach.nhay(r, 3)); const huy = m.prop(p => { p.cyl(0, 1.25, -.1, 1.25, .14, INK, { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(0, 1.25, -.02, 1.12, .14, '#fffaf0', { rx: PI / 2, seg: 24, flat: 1 }); p.sign(0, .25, .15, svg(HUY), { w: 1.9, h: 1.9 }); }, P.x, .4, P.z, { shadow: false, s: 1.1 }); await huy.move(P.x + .6, 4.7, P.z, 900); nen(m.play('cheer', 1800));
    await m.say(T.f4, 'cham');
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(BAN).flat(), ...[KHONG, BO, DE].flatMap(d => Object.values(d).map(x => x[0]))]; for (const n of [3, 4, 5]) o.push(S.phan(n), S.vua(n)); for (const n of range(12)) o.push(S.lay(n + 1));
    for (const a of [4, 5]) { o.push(S.sang(a), S.lon(a)); for (const b of [2, 3]) o.push(S.them(a, b)); for (const d of [1, 2]) o.push(S.bot(a, d), S.them(a, a - d)); } for (const b of [2, 3]) o.push(S.chieu(b)); for (const d of [1, 2]) o.push(S.be(d));
    for (const n of [2, 3, 4, 5]) o.push(S.gao(n)); for (const h of [2, 3]) for (const d of [2, 3]) o.push(S.can(h + d, h), S.them(h, d)); for (const n of range(8)) o.push(S.co(n)); return [...new Set(o)];
  };

  C.mission({ id: 'thuy1', kid: 'bum', area: 'kh', skill: 'kh.dongvat', title: 'Bác sĩ thú y nhỏ', icon: '🩺', giver: 'nhospital', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Đội cứu hộ về nhà" (chặng 2 của truyện Bác sĩ thú y nhỏ): gió thổi bay biển tên, các bạn thú về nhầm nhà.
// Nhìn thân hình (màng chân, vây, vuốt, bướu…) để biết bạn nào ở đâu, dựng nhà, chở bằng xe kéo tới đúng nơi trong phố. Kết: Chấm mọc hai chân sau.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', W = C.W;
  const range = n => Array.from({ length: n }, (_, i) => i), pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle([...a]).slice(0, n);

  // ---------- câu nói (anh Sư Tử xưng anh, gọi con)
  const NAME = { canhcut: 'cánh cụt', khi: 'khỉ', ca: 'cá hề', vit: 'vịt', lacda: 'lạc đà', bo: 'bò', soc: 'sóc', cu: 'cú mèo', ga: 'gà', rua: 'rùa biển', bachtuoc: 'bạch tuộc', cua: 'cua', chui: 'chuột chũi' };
  const T = {
    chao: 'Chào bác sĩ! Tớ là Chấm, tớ lớn hơn rồi đấy!', gio: 'Ôi, gió lại nổi lên rồi! Con giữ chặt chậu nhé!', bay: 'Biển tên nhà bay mất tiêu rồi!',
    nham: 'Bạn nào đang ở nhầm nhà?', nhamB: 'Con chạy tới đón hết các bạn ấy nhé.', nhamOk: 'Đón đủ rồi! Mình tìm nhà cho các bạn thôi.', dung: 'Bạn nào đang ở đúng nhà?', dungB: 'Con tới treo biển tên cho các bạn ấy nhé.', dungOk: 'Các bạn ở nhầm nhà thì mình giúp tiếp nhé.',
    tung: 'Nhà của bạn này bị gió thổi tung rồi!', dung2: 'Con chọn hai thứ để dựng nhà nhé.', dungHop: 'Con chọn những thứ hợp với bạn ấy nhé.', thieu: 'Nhà vẫn còn thiếu một thứ.', nhaOk: 'Nhà mới đẹp quá! Ai cũng thích mê!', lan: 'Gió thổi lẫn đồ của hai nhà rồi!', lanB: 'Con đổi lại những thứ nhầm nhà nhé.',
    them: 'Lại thêm mấy bạn nữa bị gió cuốn tới!', mang: 'Con nhìn thân hình, rồi mang về đúng nhà nhé.', thung: 'Mấy bạn này sợ gió, trốn hết trong thùng.', thungB: 'Con nghe tả thân hình, rồi mang về đúng nhà nhé.', nhot: 'Sao bụng tớ cứ nhột nhột thế nhỉ?',
    vitme: 'Vịt mẹ có màng ở chân, bơi rất giỏi.', vithoi: 'Con chở vịt mẹ về nơi có hồ nước nhé.', xe: 'Con lên xe cứu hộ nhé. Chấm cũng đi đấy!', kem: 'Tiệm kem lạnh thật, nhưng không có hồ để bơi.', cuuhoa: 'Trạm cứu hỏa có vòi nước, chứ không có hồ.', ho: 'Hồ công viên rộng lắm, vịt tha hồ bơi.',
    vitoi: 'Quạc quạc! Về nhà rồi! Ơ, vịt út của bác đâu?', dau: 'Vịt út đi lạc, chỉ để lại dấu chân.', dauB: 'Con tìm dấu chân có màng nhé.', vitut: 'Chíp chíp! Con trốn tìm giỏi không mẹ?', hocu: 'Hồ cũ của tớ kìa! Tớ nhớ rong rêu quá!',
    lenxe: 'Mình mời từng bạn lên xe nhé.', lenOk: 'Đủ bạn rồi! Xe cứu hộ lên đường thôi!', bien: 'Biển tên nhà bay kìa! Con lái qua nhặt nhé.',
    aqua: 'Bì bõm! Các bạn biển về rồi, chú mừng quá!', tocua: 'Nhà tớ đây rồi! Tớ là cá mà!', man: 'Nước biển mặn lắm, Chấm quen nước hồ cơ.', quen: 'Nhìn Chấm quen lắm… Thôi, chú không nói đâu!', tha: 'Con thả thêm cho đủ đàn nhé.', caOk: 'Cả đàn cá đông đủ rồi!', mangca: 'Có bạn thở dưới nước nhờ mang.', mangcaB: 'Con tìm bạn không cần ngoi lên thở nhé.', ngoi: 'Cá hề là cá, nên có mang để thở.', caTho: 'Đúng rồi! Cá có mang để thở dưới nước.',
    cho: 'Con chở từng bạn về đúng nơi nhé.', choOk: 'Bạn nào cũng về tới nhà rồi!', leu: 'Suỵt! Có bạn lạ trốn trong lều của mình!', loai: 'Dấu của bạn ấy không có màng, không phải móng guốc.', loaiB: 'Con tìm dấu chân đó nhé.', cuctac: 'Cục tác! Túi ngủ êm như ổ rơm vậy!', gave: 'Cho tôi về nông trại với! Tôi nhớ rơm lắm.', gaOk: 'Cục tác! Cám ơn bác tài nhí!',
    ve: 'Xong việc rồi! Con lái xe về Sở Thú nhé.', langB: 'Con nhìn kìa, nhà nào cũng có biển tên mới!', huy: 'Tặng con huy hiệu Đội Cứu Hộ thật to!', oi: 'Ối! Có cái gì vừa mọc ra ở người tớ này!', chan: 'Chân! Tớ có hai cái chân sau!', cochan: 'Vậy tớ là… cá có chân?', dauco: 'Ơ, cá có vây, chứ đâu có chân nhỉ?', laqua: 'Lạ quá! Thế thì tớ là ai?',
  };
  // về nhầm nhà: [bạn, nhà đang ở, câu nói]; về đúng nhà
  const NHAM = { canhcut: ['cay', 'Cánh cụt không biết bay, cũng chẳng leo cây!'], khi: ['nuoc', 'Khỉ thích leo trèo, đâu có sống dưới hồ!'], lacda: ['bang', 'Lạc đà quen nắng nóng, ở băng lạnh run rồi!'], bo: ['cay', 'Bò có móng guốc, leo cây sao được!'], vit: ['cat', 'Vịt cần nước để bơi, sa mạc khô quá!'], gautrang: ['cat', 'Gấu trắng lông dày, ở sa mạc nóng lắm!'], ga: ['nuoc', 'Gà không có màng chân, đâu có ở dưới hồ!'] };
  const DUNG = { ca: ['bien', 'Cá hề bơi dưới biển. Đúng nhà rồi.'], soc: ['cay', 'Sóc leo trèo trên cây. Đúng nhà rồi.'], ga: ['co', 'Gà sống ở nông trại. Đúng nhà rồi.'], rua: ['bien', 'Rùa biển bơi ở biển. Đúng nhà rồi.'], lacda: ['cat', 'Lạc đà sống ở sa mạc. Đúng nhà rồi.'], canhcut: ['bang', 'Cánh cụt ở nơi băng lạnh. Đúng nhà rồi.'], chui: ['dat', 'Chuột chũi ở dưới đất. Đúng nhà rồi.'], bo: ['co', 'Bò sống ở nông trại. Đúng nhà rồi.'] };
  const HOME = { canhcut: 'bang', khi: 'cay', lacda: 'cat', bo: 'co', vit: 'nuoc', gautrang: 'bang', ga: 'co', ca: 'bien', soc: 'cay', cu: 'cay', rua: 'bien', bachtuoc: 'bien', cua: 'bien', chui: 'dat' };
  // dựng nhà: hai thứ cần, thứ không hợp
  const XAY = { canhcut: { need: ['bang', 'nuoc'], no: ['cat', 'cay', 'lau'], can: 'Cánh cụt cần băng lạnh và chỗ bơi.', goi: 'Cánh cụt bơi giỏi và chịu lạnh giỏi.' }, khi: { need: ['cay', 'day'], no: ['bang', 'cat', 'lau'], can: 'Khỉ cần cây cao và dây để đu.', goi: 'Khỉ có tay dài, thích leo và đu.' }, lacda: { need: ['cat', 'nang'], no: ['bang', 'lau', 'day'], can: 'Lạc đà quen nắng nóng và cát.', goi: 'Lạc đà có bướu, đi trên cát rất giỏi.' }, vit: { need: ['nuoc', 'lau'], no: ['bang', 'cat', 'day'], can: 'Vịt cần hồ nước và bụi lau.', goi: 'Vịt thích bơi, hay làm tổ trong bụi lau.' } };
  const MON = { nuoc: 'Hồ nước', bang: 'Băng lạnh', cay: 'Cây cao', cat: 'Cát nóng', nang: 'Nắng nóng', lau: 'Bụi lau', day: 'Dây đu' }, thua = k => `${MON[k]} không hợp với nhà này.`, kia = k => `${MON[k]} hợp với nhà bên kia hơn.`;
  // mang về nhà theo thân hình
  const KHONG = { nuoc: 'Ở chỗ có nước thì phải bơi giỏi.', cay: 'Ở trên cây thì phải leo hoặc bay giỏi.', co: 'Nông trại là nhà của các bạn vật nuôi.', dat: 'Ở dưới đất thì phải đào hang giỏi.' };
  const THAN = { ca: 'Cá hề có vây để bơi.', rua: 'Rùa biển có chân như mái chèo để bơi.', bachtuoc: 'Bạch tuộc thân mềm, phải ở trong nước.', khi: 'Khỉ có tay chân dài để leo trèo.', soc: 'Sóc có vuốt nhọn để bám vỏ cây.', cu: 'Cú mèo có vuốt cong để quắp cành cây.', bo: 'Bò có móng guốc, gặm cỏ trên đồng.', ga: 'Gà bay kém, hay bới đất tìm thóc.' };
  const VE = { ca: 'Nhà của cá hề là biển.', rua: 'Nhà của rùa biển là biển.', bachtuoc: 'Nhà của bạch tuộc là biển.', khi: 'Nhà của khỉ là rừng cây.', soc: 'Nhà của sóc là rừng cây.', cu: 'Nhà của cú mèo là rừng cây.', bo: 'Nhà của bò là nông trại.', ga: 'Nhà của gà là nông trại.' };
  // mức 3: chỉ nghe tả, chưa biết là ai. [nhà, câu tả, vì sao]
  const THUNG = { vit: ['nuoc', 'Bạn này có màng nối các ngón chân.', 'Màng chân giúp bơi nhanh.'], rua: ['bien', 'Bạn này có chân dẹt như mái chèo.', 'Chân mái chèo là để bơi.'], soc: ['cay', 'Bạn này có vuốt nhọn và đuôi xù to.', 'Vuốt nhọn để bám vỏ cây, đuôi giữ thăng bằng.'], khi: ['cay', 'Bạn này có tay dài và đuôi biết cuốn.', 'Tay dài và đuôi cuốn để đu cành.'], cu: ['cay', 'Bạn này có đôi cánh và vuốt cong.', 'Vuốt cong là để quắp cành.'], chui: ['dat', 'Bạn này có hai bàn tay như cái xẻng.', 'Tay xẻng là để đào đất.'] };
  const O_DAU = { nuoc: 'Nhà của bạn ấy ở chỗ có nước.', bien: 'Nhà của bạn ấy ở dưới biển.', cay: 'Nhà của bạn ấy ở trên cây.', dat: 'Nhà của bạn ấy ở dưới đất.' }, la = a => `A, bạn ấy là ${NAME[a]}!`;
  // lên xe: [câu mời, nhìn lại]
  const MOI = { rua: ['Mời bạn có chân như mái chèo lên xe.', 'Rùa biển có chân như mái chèo.'], bachtuoc: ['Mời bạn có tám cánh tay lên xe.', 'Bạch tuộc có tám cánh tay.'], ca: ['Mời bạn có vây và đuôi lên xe.', 'Cá hề có vây và đuôi.'], cua: ['Mời bạn có hai càng to lên xe.', 'Cua có hai càng to.'] };
  const MOI3 = { cu: ['Mời bạn không có bốn chân nhé.', 'Cú mèo có hai chân và biết bay.'], soc: ['Mời bạn có bốn chân mà không có sừng nhé.', 'Sóc có bốn chân, không có sừng, leo cây giỏi.'], bo: ['Mời bạn không biết bay, không biết leo cây nhé.', 'Bò có bốn chân, có sừng, không leo cây được.'] };
  const DAU = { mang: 'Dấu này có màng nối các ngón chân.', ga: 'Dấu này có ngón chân rời, không có màng.', guoc: 'Dấu này là móng guốc tách đôi.' };
  const THO = { rua: 'Rùa biển bơi giỏi, nhưng phải ngoi lên thở.', canhcut: 'Cánh cụt lặn giỏi, nhưng phải ngoi lên thở.', caheo: 'Cá heo cũng phải ngoi lên thở, giống mình đấy.' };
  const S = { co: a => `Trong bể tròn có ${N[a]} bạn cá hề.`, dan: t => `Cả đàn có ${N[t]} bạn.`, vi: (a, b) => `${N[a][0].toUpperCase() + N[a].slice(1)} thêm ${N[b]} là ${N[a + b]}.` };
  const story = h => [`${h} ơi, nhiều ngày rồi anh mới gặp con!`, 'Đêm qua gió to thổi bay hết biển tên nhà.', 'Các bạn thú về nhầm nhà, con giúp anh nhé!'];
  const end = ['Cám ơn đội cứu hộ! Ai cũng về đúng nhà rồi.', 'Mình quan sát Chấm thêm ít ngày nữa nhé.'];

  // ---------- hình trên nhãn (tự vẽ)
  const st = `stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`, svg = (s, px = 96) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block">${s}</svg>`;
  const wave = (y, c) => `<path d="M12 ${y}q9.5-12 19 0t19 0 19 0 19 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
  const lau = (x, h) => `<path d="M${x} 88V${h}" stroke="#3f9a44" stroke-width="5" stroke-linecap="round"/><rect x="${x - 6}" y="${h - 6}" width="12" height="28" rx="6" fill="#a8643a" ${st}/>`;
  const PIC = {
    nuoc: `<ellipse cx="50" cy="58" rx="45" ry="31" fill="#e9d3a4" ${st}/><ellipse cx="50" cy="57" rx="35" ry="22" fill="#4fc0ee"/><path d="M27 55q7-8 14 0t14 0 14 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M40 68q6-6 12 0t12 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    bien: `<rect x="6" y="12" width="88" height="76" rx="16" fill="#1f9fe0" ${st}/>${wave(34, '#fff')}${wave(54, '#a9e4ff')}${wave(74, '#fff')}`,
    bang: `<path d="M8 84L28 34 42 52 58 10 92 84Z" fill="#bfe9ff" ${st}/><path d="M58 10L47 41l9-6 8 8 7-6z" fill="#fff"/><path d="M28 34l-8 20 8-4 6 5z" fill="#fff"/><path d="M22 72H60M52 60l10 18" stroke="#8fc9ec" stroke-width="4" stroke-linecap="round"/>`,
    cay: `<path d="M43 90V52h14v38z" fill="#a06a40" ${st}/><circle cx="29" cy="46" r="21" fill="#4aa84e" ${st}/><circle cx="71" cy="46" r="21" fill="#4aa84e" ${st}/><circle cx="50" cy="31" r="25" fill="#6cc95a" ${st}/><g fill="#ff5d5d"><circle cx="40" cy="30" r="4.5"/><circle cx="61" cy="38" r="4.5"/><circle cx="27" cy="50" r="4.5"/><circle cx="74" cy="52" r="4.5"/></g>`,
    cat: `<path d="M4 86q22-50 44-24 20-36 48 24z" fill="#f4cf7c" ${st}/><path d="M18 78q12-8 24 0M54 72q10-8 20 0" fill="none" stroke="#d9a94e" stroke-width="4" stroke-linecap="round"/><path d="M68 58V22M68 44H56V32M68 38h12V26" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 58V22M68 44H56V32M68 38h12V26" fill="none" stroke="#4aa84e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    nang: `${range(8).map(i => `<path d="M50 14V4" transform="rotate(${i * 45} 50 50)" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M50 14V4" transform="rotate(${i * 45} 50 50)" stroke="#ff9f2e" stroke-width="6.5" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="26" fill="#ffd23f" ${st}/><circle cx="41" cy="46" r="3.5" fill="${INK}"/><circle cx="59" cy="46" r="3.5" fill="${INK}"/><path d="M41 57q9 8 18 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    lau: `<ellipse cx="50" cy="88" rx="42" ry="8" fill="#6cc95a" ${st}/>${lau(26, 34)}${lau(50, 18)}${lau(73, 40)}<path d="M38 86q-3-26-12-36M62 86q2-24 14-32" fill="none" stroke="#5bbf50" stroke-width="6" stroke-linecap="round"/>`,
    day: `<path d="M8 14H92" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M8 14H92" stroke="#a06a40" stroke-width="7" stroke-linecap="round"/>${[24, 52, 78].map((x, i) => `<path d="M${x} 18q-9 18 0 34t0 ${28 - i * 6}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} 18q-9 18 0 34t0 ${28 - i * 6}" fill="none" stroke="#5bbf50" stroke-width="5" stroke-linecap="round"/><ellipse cx="${x + 8}" cy="${40 + i * 5}" rx="9" ry="5" fill="#7ed36c" ${st} stroke-width="3" transform="rotate(25 ${x + 8} ${40 + i * 5})"/>`).join('')}`,
    co: `<path d="M12 46L50 14 88 46V88H12z" fill="#e8554d" ${st}/><path d="M36 88V56h28v32z" fill="#fffaf0" ${st}/><path d="M36 56l28 32M64 56L36 88" stroke="#e8554d" stroke-width="5"/><path d="M6 50L50 12 94 50" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 50L50 12 94 50" fill="none" stroke="#6980ad" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    dat: `<path d="M4 46h92v42q0 8-8 8H12q-8 0-8-8z" fill="#a06a42" ${st}/><path d="M4 46h92" stroke="#6cc95a" stroke-width="10" stroke-linecap="round"/><path d="M36 44c0 18 4 20 14 26h22c14 0 14 18 0 18H42C24 86 20 66 20 44z" fill="#3a2519" ${st}/>`,
  };
  // bàn chân, bàn tay, cái đuôi
  const THUNGPIC = {
    vit: `<path d="M50 12v20" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M50 12v20" stroke="#ff9f43" stroke-width="10" stroke-linecap="round"/><path d="M50 26L12 78q14-6 18 6 12-10 20 6 8-16 20-6 4-12 18-6z" fill="#ff9f43" ${st}/><path d="M50 34L30 76M50 34v44M50 34l20 42" stroke="#d9772a" stroke-width="4" stroke-linecap="round"/>`,
    rua: `<path d="M22 14C64 8 94 46 86 88 52 92 14 56 22 14z" fill="#7cc98f" ${st}/><g fill="#4fae74"><circle cx="42" cy="34" r="6"/><circle cx="56" cy="50" r="7"/><circle cx="70" cy="68" r="6"/><circle cx="46" cy="54" r="4"/></g>`,
    soc: `<path d="M62 92C22 88 14 52 36 34 24 22 40 4 60 12 88 20 92 54 74 68c-6 5-2 12 4 14z" fill="#d9702e" ${st}/><path d="M60 80C40 76 34 58 50 44 44 34 50 26 60 26" fill="none" stroke="#fff0dc" stroke-width="6" stroke-linecap="round"/><path d="M10 78l-4 14M20 80l-2 14M30 84l0 12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    khi: `<path d="M20 92C16 60 26 42 48 38 78 32 84 14 64 10 50 8 48 24 60 24" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M20 92C16 60 26 42 48 38 78 32 84 14 64 10 50 8 48 24 60 24" fill="none" stroke="#a0673c" stroke-width="11" stroke-linecap="round"/><path d="M58 94V66q0-9 7-9t7 9V56q0-8 6-8t6 8v11q0-7 5-7t5 7v16q0 11-10 11z" fill="#f5cfa2" ${st}/>`,
    cu: `<path d="M4 34C22 6 44 12 50 30 56 12 78 6 96 34 82 32 84 46 72 44 68 56 58 52 50 46 42 52 32 56 28 44 16 46 18 32 4 34z" fill="#8a68c4" ${st}/><path d="M50 56v10M50 66q-22 0-24 24M50 66v26M50 66q22 0 24 24" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M50 56v10M50 66q-22 0-24 24M50 66v26M50 66q22 0 24 24" fill="none" stroke="#ff9f43" stroke-width="6" stroke-linecap="round"/>`,
    chui: `<path d="M22 92V56q0-26 28-26t28 26v36z" fill="#ffb3c4" ${st}/>${[[24, -22], [41, -7], [59, 7], [76, 22]].map(([x, r]) => `<path d="M${x - 7} 42L${x} 6 ${x + 7} 42z" fill="#fff6ea" ${st} transform="rotate(${r} ${x} 42)"/>`).join('')}`,
  };
  const DAUPIC = {
    mang: `<path d="M50 90L10 26q16 0 21 8 10-16 19-20 9 4 19 20 5-8 21-8z" fill="#c98a4b" ${st}/><path d="M50 84L26 38M50 84V24M50 84l24-46" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/>`,
    ga: `<path d="M50 78V12M50 70L16 30M50 70l34-40M50 74v18" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M50 78V12M50 70L16 30M50 70l34-40M50 74v18" stroke="#c98a4b" stroke-width="10" stroke-linecap="round"/>`,
    guoc: `<path d="M45 12C16 20 12 62 26 88q18 4 19-12z" fill="#c98a4b" ${st}/><path d="M55 12c29 8 33 50 19 76q-18 4-19-12z" fill="#c98a4b" ${st}/>`,
  };
  const chu = (pic, t, px = 78) => `<div style="display:flex;flex-direction:column;align-items:center">${pic ? svg(pic, px) : ''}<small style="font-size:30px;line-height:1.1;padding:0 4px">${t}</small></div>`;

  // ---------- vật trong cảnh: các bạn thú (mặt nhìn về phía nam, chân ở gốc, cao khoảng 2)
  const eye = (p, x, y, z, r = .1) => { p.ball(x, y, z, r, INK, { seg: 9 }); p.ball(x + r * .35, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); };
  const cheek = (p, x, y, z, r = .1) => { for (const s of [-1, 1]) p.ball(s * x, y, z, r, '#ff9fb2', { seg: 6, sz: .45 }); };
  const smile = (p, y, z, w = .16, c = '#a8434f') => { for (let i = -4; i <= 4; i++) p.ball(i * w / 5, y + i * i * w * .02, z - i * i * w * .012, .03, c, { seg: 5 }); };
  const web = (p, x, z, c, k = 1) => { p.ball(x, .07, z, .2 * k, c, { seg: 7, sy: .35, sz: 1.35 }); for (const s of [-1, 0, 1]) p.ball(x + s * .13 * k, .06, z + .25 * k - Math.abs(s) * .05, .085 * k, c, { seg: 5, sy: .6, sz: 1.3 }); };
  const chain = (p, pts, r0, r1, c, seg = 7) => { const n = pts.length; pts.forEach(([x, y, z], i) => p.ball(x, y, z, r0 + (r1 - r0) * i / (n - 1), c, { seg })); };

  const A = {
    canhcut(p) {
      const N = '#2f3f6b'; p.ball(0, .85, 0, .64, N, { seg: 14, sy: 1.28 }); p.ball(0, .78, .24, .52, '#ffffff', { seg: 14, sy: 1.22, sz: .98 }); p.ball(0, 1.72, 0, .5, N, { seg: 14 });
      for (const s of [-1, 1]) { p.ball(s * .17, 1.68, .2, .33, '#ffffff', { seg: 10, sz: 1 }); eye(p, s * .19, 1.8, .5, .095); p.ball(s * .72, .92, .02, .17, N, { seg: 8, sy: 3, sz: 1.2, rz: s * .42 }); p.ball(s * .43, 1.5, .14, .13, '#ffc94d', { seg: 7, sy: 1.6 }); web(p, s * .27, .3, '#ff9f43', 1.15); }
      cheek(p, .33, 1.6, .42, .09); p.cone(0, 1.63, .5, .13, .32, '#ff9f43', { seg: 7, rx: PI / 2 }); p.ball(0, .3, -.6, .2, N, { seg: 7, sz: 1.3 });
    },
    khi(p) {
      const F = '#a0673c', K = '#f5cfa2'; p.ball(0, .72, 0, .5, F, { seg: 12, sy: 1.15 }); p.ball(0, .68, .2, .38, K, { seg: 10, sy: 1.15, sz: .95 }); p.ball(0, 1.62, 0, .58, F, { seg: 14 });
      for (const s of [-1, 1]) { p.ball(s * .18, 1.72, .27, .3, K, { seg: 10, sz: .95 }); eye(p, s * .19, 1.74, .56, .095); p.ball(s * .64, 1.64, -.02, .23, F, { seg: 9, sz: .6 }); p.ball(s * .66, 1.64, .06, .15, K, { seg: 8, sz: .6 }); chain(p, [[s * .5, 1.02, .05], [s * .72, 1.02, .1], [s * .92, 1.14, .14], [s * 1.04, 1.34, .16], [s * 1.1, 1.56, .16]], .15, .12, F); p.ball(s * 1.12, 1.72, .17, .17, K, { seg: 7 }); p.ball(s * .32, .17, .22, .2, F, { seg: 8, sy: .8, sz: 1.3 }); p.ball(s * .34, .12, .48, .15, K, { seg: 7, sy: .6, sz: 1.3 }); }
      p.ball(0, 1.45, .4, .31, K, { seg: 11, sy: .8, sz: .85 }); p.ball(0, 1.56, .66, .06, '#7a4a2b', { seg: 6, sy: .7 }); smile(p, 1.36, .66, .2); cheek(p, .38, 1.5, .47, .09); for (const x of [-.1, 0, .1]) p.ball(x, 2.2, .02, .08, F, { seg: 5, sy: 1.9, rz: -x * 4 });
      chain(p, [[0, .4, -.5], [.1, .3, -.75], [.3, .4, -.95], [.5, .7, -1], [.56, 1.05, -.95], [.42, 1.32, -.92], [.2, 1.3, -.95], [.2, 1.12, -.98]], .11, .09, F, 6);
    },
    ca(p) {                                                                                    // cá hề, bơi chếch cho thấy sọc và đuôi
      p.at(0, .85, 0, .75, q => { const O = '#ff8a2b', W = '#ffffff'; q.ball(0, 0, 0, .62, O, { seg: 15, sy: .9, sz: 1.35 }); for (const [z, r] of [[.38, .56], [-.18, .625], [-.66, .4]]) q.ball(0, 0, z, r, W, { seg: 14, sy: .93, sz: .17 });
        for (const s of [-1, 1]) { q.ball(s * .34, .16, .62, .17, W, { seg: 8 }); eye(q, s * .4, .17, .7, .1); q.ball(s * .66, -.1, .08, .3, '#ffab52', { seg: 8, sy: .85, sz: .35, ry: -s * .9 }); q.ball(0, s * .22, -1.02, .32, '#ff9a3d', { seg: 8, sy: .95, sz: 1, rx: s * .5 }); q.ball(0, s * .22, -1.24, .16, INK, { seg: 6, sy: 1.4, sz: .5 }); q.ball(s * .33, -.08, .68, .1, '#ff9fb2', { seg: 6 }); }
        for (const [z, y] of [[.12, .6], [-.2, .62], [-.48, .5]]) q.ball(0, y, z, .2, '#ffab52', { seg: 7, sz: 1.1 }); q.ball(0, -.12, .84, .09, '#a8434f', { seg: 7, sy: .6 }); });
    },
    vit(p, c = '#ffffff', b = '#ff9f43') {
      p.ball(0, .72, -.08, .62, c, { seg: 14, sy: .86, sz: 1.22 }); p.ball(0, 1.02, -.86, .24, c, { seg: 8, sy: 1.2, rx: .5 }); p.ball(0, 1.18, .34, .27, c, { seg: 9 }); p.ball(0, 1.58, .4, .46, c, { seg: 13 });
      for (const s of [-1, 1]) { eye(p, s * .2, 1.68, .8, .09); p.ball(s * .6, .78, -.12, .36, c === '#ffffff' ? '#e6eef8' : '#ffc93c', { seg: 9, sy: .75, sz: 1.3, rz: s * .25, ry: s * .12 }); web(p, s * .27, .16, b, 1.35); p.cyl(s * .27, .05, .08, .06, .3, b, { seg: 6 }); }
      p.ball(0, 1.5, .92, .22, b, { seg: 10, sy: .32, sz: 1.35 }); p.ball(0, 1.42, .88, .18, '#f0813a', { seg: 9, sy: .3, sz: 1.2 }); cheek(p, .34, 1.5, .7, .09); if (c === '#ffffff') { p.cyl(0, 1.16, .34, .34, .12, '#4db8f5', { seg: 14, r2: .32 }); for (const s of [-1, 1]) p.cone(s * .04, 1.2, .68, .13, .24, '#4db8f5', { seg: 6, rz: s * PI / 2 }); } else for (const x of [-.06, .06]) p.ball(x, 2.06, .36, .06, c, { seg: 5, sy: 2, rz: -x * 5 });
    },
    lacda(p) {
      const T = '#e0ac62', D = '#c48c45', L = '#f3d9a6'; for (const x of [-.36, .36]) for (const z of [-.62, .42]) { p.cyl(x, .1, z, .16, .72, T, { seg: 8, r2: .2 }); p.ball(x, .1, z + .06, .27, D, { seg: 8, sy: .42, sz: 1.2 }); }
      p.ball(0, 1.05, -.1, .62, T, { seg: 14, sy: .82, sz: 1.42 }); for (const z of [-.56, .22]) p.ball(0, 1.55, z, .36, D, { seg: 10, sy: 1.25 }); p.ball(0, 1.42, -.17, .5, '#ff6f61', { seg: 11, sy: .42, sz: .55 }); for (const s of [-1, 1]) { p.ball(s * .58, 1.1, -.17, .3, '#ff6f61', { seg: 9, sy: 1.1, sz: .8 }); for (const k of [-1, 0, 1]) p.ball(s * .72, .8, -.17 + k * .17, .06, '#ffd23f', { seg: 5 }); }
      chain(p, [[0, 1.05, .72], [0, 1.25, .95], [0, 1.52, 1.05], [0, 1.8, 1.08]], .32, .23, T, 9); p.ball(0, 2.1, 1.12, .36, T, { seg: 12 }); p.ball(0, 1.98, 1.42, .27, L, { seg: 10, sy: .78, sz: 1.05 }); smile(p, 1.9, 1.69, .18); for (const s of [-1, 1]) { eye(p, s * .21, 2.2, 1.4, .09); p.box(s * .25, 2.3, 1.4, .17, .04, .07, INK, { rz: -s * .3 }); p.ball(s * .1, 2.04, 1.68, .035, '#9a6a35', { seg: 5 }); p.ball(s * .34, 2.36, 1, .12, D, { seg: 6, sy: 1.4, rz: -s * .6 }); } p.ball(0, 2.45, 1.05, .16, D, { seg: 7 }); cheek(p, .27, 2.02, 1.34, .08);
      p.ball(0, 1, -1.02, .07, D, { seg: 5, sy: 4, rx: .3 }); p.ball(0, .68, -1.12, .11, '#8a5a2c', { seg: 6 });
    },
    bo(p) {
      const W = '#ffffff', B = '#8a5a40', K = '#ffb7bd'; for (const x of [-.36, .36]) for (const z of [-.6, .4]) { p.cyl(x, .16, z, .17, .6, W, { seg: 8 }); p.cyl(x, 0, z, .2, .2, '#5b4636', { seg: 8, r2: .18 }); }
      p.ball(0, 1.02, -.1, .66, W, { seg: 14, sy: .84, sz: 1.36 }); for (const [x, y, z, r] of [[.38, 1.2, -.3, .36], [-.42, 1.05, .2, .32], [-.3, 1.25, -.62, .3]]) p.ball(x, y, z, r, B, { seg: 9 });
      p.ball(0, 1.62, .72, .5, W, { seg: 14 }); p.ball(.27, 1.8, .84, .29, B, { seg: 9 }); p.ball(0, 1.42, 1.06, .34, K, { seg: 11, sy: .72, sz: .75 }); for (const s of [-1, 1]) { eye(p, s * .22, 1.74, 1.18, .095); p.ball(s * .13, 1.47, 1.31, .045, '#c96b78', { seg: 5 }); p.ball(s * .6, 1.72, .66, .21, s > 0 ? B : W, { seg: 8, sy: .62, sz: .5, rz: -s * .3 }); p.ball(s * .61, 1.71, .74, .12, K, { seg: 6, sy: .6, sz: .5 }); chain(p, [[s * .26, 2.06, .62], [s * .38, 2.2, .62], [s * .42, 2.36, .62]], .11, .06, '#f0dcb0', 6); } smile(p, 1.27, 1.29, .18);
      p.ring(0, 1.16, .74, .34, .06, '#ff5d5d', { rx: 1.1, seg: 12 }); p.ball(0, .98, 1.02, .14, '#ffd23f', { seg: 8 }); chain(p, [[0, 1.2, -.98], [0, 1, -1.12], [0, .75, -1.16]], .06, .05, W, 5); p.ball(0, .6, -1.16, .13, B, { seg: 6, sy: 1.3 });
    },
    soc(p) {
      const O = '#e07a35', D = '#b95a22', K = '#fff0dc'; p.ball(0, .6, 0, .44, O, { seg: 12, sy: 1.18 }); p.ball(0, .58, .18, .32, K, { seg: 10, sy: 1.2 }); p.ball(0, 1.4, .06, .48, O, { seg: 13 }); p.ball(0, 1.26, .34, .28, K, { seg: 9, sy: .8, sz: .85 });
      for (const s of [-1, 1]) { eye(p, s * .2, 1.5, .47, .1); p.cone(s * .28, 1.74, .02, .15, .42, O, { seg: 7, rz: -s * .2 }); p.ball(s * .33, 2.15, .02, .06, D, { seg: 5, sy: 1.6 }); p.ball(s * .32, .84, .3, .13, O, { seg: 7, sy: 1.6, rx: -.9 }); p.ball(s * .3, .18, .2, .22, O, { seg: 8, sy: .75, sz: 1.35 }); for (const k of [-1, 0, 1]) p.cone(s * .3 + k * .09, .1, .44, .035, .14, INK, { seg: 4, rx: PI / 2 }); }
      p.ball(0, 1.32, .6, .06, INK, { seg: 6 }); p.box(-.045, 1.08, .58, .08, .11, .04, '#ffffff'); p.box(.045, 1.08, .58, .08, .11, .04, '#ffffff'); cheek(p, .33, 1.3, .4, .09); p.ball(0, .82, .52, .15, '#b07a45', { seg: 8, sy: 1.15 }); p.ball(0, .95, .52, .165, '#6b4a2f', { seg: 8, sy: .5 });
      chain(p, [[.1, .35, -.45], [.3, .55, -.62], [.52, .9, -.7], [.62, 1.3, -.7], [.66, 1.68, -.62], [.84, 1.9, -.56]], .22, .36, D, 10); p.ball(1, 2, -.48, .25, K, { seg: 9 });
    },
    cu(p) {
      const B = '#8a68c4', D = '#6b4ba6', K = '#ecdcff'; p.ball(0, .9, 0, .62, B, { seg: 14, sy: 1.28 }); p.ball(0, .72, .22, .46, K, { seg: 11, sy: 1.15, sz: .95 }); for (const [x, y] of [[-.18, .9], [.18, .9], [0, .7], [-.2, .5], [.2, .5]]) p.ball(x, y, .62 - Math.abs(x) * .3, .07, '#b79be0', { seg: 5, sy: .7, sz: .5 });
      for (const s of [-1, 1]) { p.ball(s * .27, 1.42, .42, .3, '#fffaf0', { seg: 12, sz: .5 }); p.ball(s * .27, 1.42, .53, .19, '#ffc933', { seg: 10, sz: .5 }); eye(p, s * .26, 1.42, .6, .11); p.cone(s * .38, 1.78, .08, .17, .48, D, { seg: 6, rz: -s * .35 }); p.ball(s * .66, .88, -.02, .24, D, { seg: 9, sy: 2.1, sz: 1.3, rz: s * .15 }); for (const k of [-1, 0, 1]) p.ball(s * .25 + k * .1, .06, .36, .075, '#ff9f43', { seg: 6, sy: .9, sz: 1.7 }); }
      p.cone(0, 1.33, .52, .1, .28, '#ff9f43', { seg: 6, rx: 2.2 }); p.ball(0, .35, -.55, .28, D, { seg: 8, sy: .5, sz: 1.3, rx: .5 });
    },
    ga(p) {
      const W = '#fff6ea', R = '#f0463f', O = '#ff9f43'; p.ball(0, .78, -.05, .58, W, { seg: 13, sy: .92, sz: 1.2 }); p.ball(0, 1.24, .32, .32, W, { seg: 10 }); p.ball(0, 1.62, .38, .4, W, { seg: 12 }); for (const [y, z, r] of [[1.22, -.72, .26], [1.0, -.86, .26], [1.42, -.62, .2]]) p.ball(0, y, z, r, '#f0d6b4', { seg: 8, sy: 1.25, sz: .7 });
      for (const [y, z] of [[2, .58], [2.1, .38], [2, .18]]) p.ball(0, y, z, .14, R, { seg: 7, sy: 1.2, sz: .8 }); p.cone(0, 1.58, .72, .12, .28, O, { seg: 6, rx: PI / 2 }); p.ball(0, 1.36, .74, .1, R, { seg: 7, sy: 1.4 });
      for (const s of [-1, 1]) { eye(p, s * .19, 1.7, .7, .085); p.ball(s * .55, .84, -.1, .32, '#f3dcc0', { seg: 9, sy: .8, sz: 1.35 }); p.cyl(s * .22, .06, .06, .055, .32, O, { seg: 6 }); for (const k of [-1, 0, 1]) p.box(s * .22 + k * .1, .03, .24, .06, .06, .34, O, { ry: k * .5 }); } cheek(p, .3, 1.53, .62, .08);
    },
    rua(p) {
      const G2 = '#7cc98f', S = '#2f9a72', Y = '#ffe9a6'; p.ball(0, .58, -.12, .82, S, { seg: 15, sy: .62, sz: 1.12 }); p.cyl(0, .38, -.12, .92, .14, Y, { seg: 16, r2: .84 }); p.ball(0, 1.03, -.12, .3, '#8fe0a8', { seg: 8, sy: .35 }); for (const i of range(6)) p.ball(Math.cos(i * 1.047) * .5, .88, -.12 + Math.sin(i * 1.047) * .56, .21, '#5cc08a', { seg: 7, sy: .45 });
      p.ball(0, .76, .82, .26, G2, { seg: 9 }); p.ball(0, .98, 1.02, .4, G2, { seg: 13 }); for (const s of [-1, 1]) { eye(p, s * .19, 1.1, 1.34, .095); p.ball(s * .98, .34, .48, .52, G2, { seg: 9, sy: .2, sz: .5, ry: s * .55, rz: -s * .18 }); p.ball(s * .72, .28, -.86, .34, G2, { seg: 8, sy: .22, sz: .62, ry: -s * .7 }); for (const [a, b] of [[.98, .5], [1.2, .36]]) p.ball(s * a, .42 - (a - .98) * .3, b, .09, '#4fae74', { seg: 5, sy: .4 }); } smile(p, .86, 1.39, .18); cheek(p, .29, .96, 1.28, .08);
    },
    bachtuoc(p) {
      const V = '#d86fc4', D = '#b952a8', K = '#ffc4ee'; p.ball(0, 1.32, 0, .66, V, { seg: 15, sy: 1.12 }); p.ball(0, .72, 0, .5, V, { seg: 11, sy: .7 }); for (const [x, y, z, r] of [[-.3, 1.82, .2, .1], [.2, 1.95, .12, .12], [.42, 1.7, .22, .08]]) p.ball(x, y, z, r, K, { seg: 6, sy: .7, sz: .6 });
      for (const i of range(8)) { const a = i * PI / 4 + .39, c = Math.cos(a), s = Math.sin(a); chain(p, [[c * .42, .6, s * .42], [c * .66, .4, s * .66], [c * .88, .2, s * .88], [c * 1.1, .14, s * 1.1], [c * 1.26, .24, s * 1.26], [c * 1.3, .42, s * 1.3]], .2, .09, i % 2 ? V : D, 7); for (const k of [.72, .95]) p.ball(c * k, .36 - (k - .72) * .5, s * k + .08, .06, K, { seg: 5 }); }
      for (const s of [-1, 1]) { p.ball(s * .24, 1.3, .52, .2, '#ffffff', { seg: 9, sz: .7 }); eye(p, s * .23, 1.29, .65, .11); } smile(p, 1.03, .63, .24); cheek(p, .45, 1.1, .5, .1);
    },
    cua(p) {
      const R = '#ff5d4d', D = '#d93f35'; p.ball(0, .66, 0, .68, R, { seg: 14, sy: .66, sz: .82 }); p.ball(0, .54, .26, .46, '#ffb59a', { seg: 10, sy: .6, sz: .75 }); for (const s of [-1, 1]) { p.cyl(s * .24, .98, .22, .06, .34, R, { seg: 6 }); p.ball(s * .24, 1.4, .24, .17, '#ffffff', { seg: 9 }); eye(p, s * .24, 1.4, .36, .1); for (const k of [0, 1, 2]) chain(p, [[s * .55, .5, -.3 + k * .26], [s * .84, .5, -.36 + k * .3], [s * 1, .24, -.4 + k * .33], [s * 1.04, .06, -.42 + k * .34]], .1, .06, D, 5); chain(p, [[s * .55, .72, .36], [s * .82, .9, .5], [s * .94, 1.14, .54]], .13, .13, R, 7); p.ball(s * .98, 1.42, .56, .3, R, { seg: 10, sz: .65 }); p.ball(s * .84, 1.72, .56, .15, R, { seg: 7, sy: 1.7, sz: .6, rz: s * .25 }); p.ball(s * 1.16, 1.7, .56, .13, D, { seg: 7, sy: 1.7, sz: .6, rz: -s * .3 }); } smile(p, .62, .62, .24); cheek(p, .38, .66, .5, .09);
    },
    chui(p) {
      const F = '#5f4c63', K = '#ffb3c4'; p.ball(0, .7, 0, .62, F, { seg: 13, sy: 1.12 }); p.ball(0, .62, .3, .42, '#92809a', { seg: 12, sz: .92 }); p.ball(0, 1.48, .04, .54, F, { seg: 13 }); p.ball(0, 1.34, .46, .26, '#cbb6c2', { seg: 9, sz: 1.1 }); p.ball(0, 1.42, .76, .14, '#ff7f9f', { seg: 8 });
      for (const s of [-1, 1]) { eye(p, s * .21, 1.62, .5, .075); p.ball(s * .7, .92, .36, .34, K, { seg: 9, sz: .5 }); for (const k of [-1, 0, 1]) p.cone(s * .7 + k * .17, 1.16 - Math.abs(k) * .05, .4, .07, .28, '#fff6ea', { seg: 5, rz: -k * .25 }); p.ball(s * .28, .1, .28, .22, K, { seg: 7, sy: .5, sz: 1.4 }); } smile(p, 1.17, .66, .16); cheek(p, .34, 1.4, .42, .08);
      p.ball(0, 1.72, 0, .56, '#ffc933', { seg: 13, sy: .62 }); p.cyl(0, 1.7, .04, .64, .07, '#f0b020', { seg: 14 }); p.cyl(0, 1.88, .46, .16, .12, '#fffbe0', { rx: PI / 2, seg: 10 });
    },
    gautrang(p) {
      const W = '#ffffff', D = '#e3edf8'; p.ball(0, .78, 0, .66, W, { seg: 14, sy: 1.08 }); p.ball(0, .7, .34, .44, D, { seg: 10, sz: .9 }); p.ball(0, 1.72, .04, .58, W, { seg: 14 }); p.ball(0, 1.58, .5, .28, D, { seg: 10, sy: .78, sz: .9 }); p.ball(0, 1.68, .74, .1, INK, { seg: 7, sy: .8 }); smile(p, 1.5, .73, .18);
      for (const s of [-1, 1]) { p.ball(s * .42, 2.16, 0, .19, W, { seg: 8, sz: .6 }); p.ball(s * .42, 2.16, .08, .11, '#ffc4d0', { seg: 6, sz: .5 }); eye(p, s * .22, 1.84, .54, .09); p.ball(s * .66, .98, .18, .22, W, { seg: 8, sy: 1.6, rz: s * .5 }); p.ball(s * .36, .16, .36, .27, W, { seg: 9, sy: .8, sz: 1.2 }); p.ball(s * .36, .16, .66, .14, '#8b93a5', { seg: 7, sz: .4 }); } cheek(p, .38, 1.62, .46, .09);
    },
    caheo(p) {
      p.at(0, .95, 0, .8, q => { const B = '#6aa9e8', K = '#e8f5ff'; q.ball(0, 0, 0, .52, B, { seg: 15, sz: 1.9 }); q.ball(0, -.14, .1, .45, K, { seg: 12, sz: 1.8 }); q.ball(0, -.02, 1, .2, B, { seg: 9, sy: .7, sz: 1.7 }); q.ball(0, -.1, 1, .18, K, { seg: 8, sy: .5, sz: 1.6 }); q.cone(0, .4, -.15, .22, .55, B, { seg: 6, rx: -.5 }); chain(q, [[0, .02, -.85], [0, .1, -1.1], [0, .22, -1.3]], .28, .14, B, 8);
        for (const s of [-1, 1]) { eye(q, s * .34, .12, .68, .085); q.ball(s * .56, -.22, .28, .3, '#4f8fd0', { seg: 8, sy: .3, sz: .6, rz: -s * .6, ry: s * .5 }); q.ball(s * .3, .28, -1.42, .34, '#4f8fd0', { seg: 8, sy: .25, sz: .6, ry: s * .5 }); q.ball(s * .38, -.05, .74, .08, '#ff9fb2', { seg: 6 }); } });
    },
  };
  const vitCon = p => A.vit(p, '#ffd84d', '#ff9f43'), bucket = a => p => { p.cyl(0, 0, 0, .85, .72, '#4fb9d8', { r2: 1.02, seg: 16 }); p.ring(0, .74, 0, 1, .08, '#ffffff', { rx: PI / 2, seg: 18 }); p.cyl(0, .66, 0, .98, .05, '#8adcf9', { seg: 16, flat: 1 }); p.at(0, .42, 0, 0, A[a], .82); };
  const out = a => (a === 'ca' || a === 'bachtuoc' ? bucket(a) : A[a]);                           // bạn ở nước mà lên bờ thì ngồi trong xô

  // ---------- nhà của các bạn: bán kính khoảng 1.35; SEAT là chỗ con vật đứng [cao, lùi]
  const rim = (p, r, n, cs) => { for (const i of range(n)) { const a = i * 2 * PI / n; p.ball(Math.cos(a) * r, .12, Math.sin(a) * r, .2 + (i % 3) * .03, cs[i % cs.length], { seg: 6, sy: .85 }); } };
  const tuft = (p, x, z, k = 1) => { for (const s of [-1, 0, 1]) p.cone(x + s * .1 * k, 0, z, .07 * k, (.5 - Math.abs(s) * .12) * k, s ? '#5bbf50' : '#7ed36c', { seg: 5, rz: -s * .35 }); };
  const reed = (p, x, z, h = 1.3) => { p.cyl(x, 0, z, .045, h, '#4aa84e', { seg: 5 }); p.cyl(x, h - .1, z, .1, .42, '#9b5f35', { seg: 7 }); p.ball(x + .16, h * .45, z, .07, '#5bbf50', { seg: 5, sy: 5, rz: -.4 }); };
  const H = {
    nuoc(p) { p.cyl(0, 0, 0, 1.5, .12, '#e9d3a4', { seg: 18 }); p.cyl(0, .06, 0, 1.32, .12, '#4fc0ee', { seg: 18, flat: 1 }); p.cyl(-.25, .1, -.15, .75, .1, '#8adcf9', { seg: 14, flat: 1 }); rim(p, 1.42, 13, ['#c5cad8', '#a7aec0', '#dfe4ee']); for (const [x, z, h] of [[-1, -1, 1.7], [-.74, -1.18, 1.35], [1.08, -.92, 1.5]]) reed(p, x, z, h); p.ball(.92, .24, .62, .32, '#58b84c', { seg: 9, sy: .16 }); p.ball(.95, .34, .6, .13, '#ff9ec4', { seg: 7 }); },
    bien(p) { p.cyl(0, 0, 0, 1.5, .12, '#f3dfa8', { seg: 18 }); p.cyl(0, .06, 0, 1.34, .16, '#1f9fe0', { seg: 18, flat: 1 }); for (const [x, z] of [[-.5, .5], [.55, .15], [-.1, -.55]]) for (const s of [-1, 1]) p.ball(x + s * .17, .22, z, .19, '#d8f5ff', { seg: 6, sy: .4, sz: .5, rz: s * .25 }); for (const [x, z, c] of [[-1.05, -.95, '#ff6f91'], [1.1, -.85, '#ff9f43']]) for (const [a, h] of [[-.45, .95], [0, 1.4], [.45, 1.05]]) { p.cyl(x, 0, z, .14, h, c, { seg: 6, rz: -a }); p.ball(x + Math.sin(a) * h, Math.cos(a) * h, z, .21, c, { seg: 7 }); } p.ball(1.05, .22, .85, .26, '#ffd0c8', { seg: 8, sy: .6 }); for (const k of [-1, 0, 1]) p.box(1.05 + k * .1, .3, .95, .04, .1, .2, '#ff9f8f'); },
    cay(p) { p.cyl(0, 0, 0, 1.35, .1, '#8fd36a', { seg: 16 }); p.cyl(0, 0, -.1, .42, 1.5, '#9a6a40', { seg: 9, r2: .32 }); for (const i of range(4)) p.cone(Math.cos(i * 1.6 + .4) * .4, 0, -.1 + Math.sin(i * 1.6 + .4) * .4, .22, .6, '#8a5a34', { seg: 5 }); for (const [x, y, z, r, c] of [[-.85, 1.65, .1, .68, '#5bbf50'], [.85, 1.65, .1, .68, '#4aa84e'], [0, 1.45, .3, .62, '#6cc95a'], [-.95, 2.5, -.7, .78, '#4aa84e'], [.95, 2.55, -.7, .82, '#5bbf50'], [0, 3.05, -.95, .95, '#6cc95a']]) p.ball(x, y, z, r, c, { seg: 10, sy: .82 }); for (const [x, y, z] of [[-1.25, 1.75, .6], [1.2, 1.55, .62], [-.2, 1.42, .92], [1.45, 2.6, -.1], [-1.35, 2.75, -.15]]) p.ball(x, y, z, .13, '#ff5d5d', { seg: 7 }); tuft(p, .95, .8); },
    bang(p) { p.cyl(0, 0, 0, 1.55, .12, '#5fc9f3', { seg: 18, flat: 1 }); p.cyl(0, .04, 0, 1.4, .36, '#c5eaff', { seg: 9, r2: 1.28, top: '#ffffff' }); p.cone(-.85, .3, -.75, .52, 2, '#a9dcff', { seg: 6, top: '#ffffff' }); p.cone(.95, .3, -.8, .42, 1.45, '#b9e5ff', { seg: 6, top: '#ffffff' }); p.cone(.2, .3, -1.05, .4, 1.1, '#cdeeff', { seg: 5, top: '#ffffff' }); p.ball(1.02, .52, .35, .24, '#ffffff', { seg: 8 }); p.ball(1.02, .86, .35, .17, '#ffffff', { seg: 8 }); p.cone(1.02, .85, .5, .04, .16, '#ff8420', { seg: 5, rx: PI / 2 }); p.ball(-1.1, .38, .45, .26, '#ffffff', { seg: 7, sy: .6 }); },
    cat(p) { p.cyl(0, 0, 0, 1.5, .12, '#f0cd7e', { seg: 18 }); p.ball(0, .02, 0, 1.3, '#f7dc97', { seg: 14, sy: .3 }); p.ball(-.8, .1, -.7, .75, '#efc873', { seg: 10, sy: .62 }); p.at(1, .1, -.72, 0, q => { q.ball(0, .75, 0, .26, '#4aa84e', { seg: 9, sy: 2.9 }); for (const s of [-1, 1]) { q.ball(s * .33, .7 + s * .12, 0, .13, '#4aa84e', { seg: 7 }); q.ball(s * .45, .98 + s * .12, 0, .14, '#57b84a', { seg: 7, sy: 1.8 }); } q.ball(0, 1.55, 0, .14, '#ff7aa2', { seg: 7 }); }); for (const [x, z] of [[-1.1, .5], [.95, .75]]) p.ball(x, .16, z, .15, '#c9a35a', { seg: 6, sy: .7 }); },
    co(p) { p.cyl(0, 0, 0, 1.5, .12, '#8fd36a', { seg: 18 }); for (const x of [-1.05, -.35, .35, 1.05]) p.box(x, 0, -1 - (.35 - Math.abs(x) * .25) * .4, .16, 1.15, .12, '#fffaf0'); for (const y of [.4, .82]) p.box(0, y, -1.05, 2.4, .13, .1, '#fffaf0'); p.at(-.85, .06, -.45, .5, q => { q.cyl(-.36, .42, 0, .42, .74, '#ffd766', { rz: -PI / 2, seg: 12 }); q.cyl(-.37, .42, 0, .25, .76, '#e8b23c', { rz: -PI / 2, seg: 10, flat: 1 }); }); p.at(1.05, 0, -.55, -.35, q => { q.box(0, 0, 0, .8, .72, .6, '#e0503f'); q.roof(0, .7, 0, 1, .46, .75, '#566b95'); q.box(0, .02, .31, .3, .46, .04, '#fffaf0'); }); for (const [x, z] of [[-1.05, .65], [1.1, .6], [.4, 1.15]]) tuft(p, x, z, .9); p.ball(-.6, .3, 1.05, .12, '#ff7aa2', { seg: 6 }); p.cyl(-.6, 0, 1.05, .03, .28, '#4aa84e', { seg: 4 }); },
    dat(p) { p.cyl(0, 0, 0, 1.5, .12, '#8fd36a', { seg: 18 }); p.ball(0, .05, -.1, 1.2, '#9a6641', { seg: 14, sy: .72 }); p.ball(0, .42, .62, .56, '#3a2519', { seg: 11, sy: .85, sz: .6 }); p.ring(0, .42, .82, .56, .13, '#b98052', { seg: 14 }); for (const i of range(7)) p.ball(Math.cos(i * .9) * 1.25, .14, .1 + Math.sin(i * .9) * 1.15, .18, i % 2 ? '#a87650' : '#8f5f3e', { seg: 6 }); for (const [x, z] of [[-.75, -.35], [.7, -.4]]) tuft(p, x, z, 1.7); p.ball(.95, .3, .55, .14, '#ff8420', { seg: 6, sy: 1.6 }); },
  };
  const SEAT = { nuoc: [-.22, 0], bien: [-.2, 0], cay: [1.62, .3], bang: [.36, .15], cat: [.32, .12], co: [.08, .2], dat: [.1, .85] };
  // con vật a ở nhà k; x: đồ hoá trang buồn cười khi ở nhầm nhà
  const live = (a, k, s = 1) => p => { H[k](p); const [y, z] = SEAT[k], water = k === 'nuoc' || k === 'bien'; p.at(0, a === 'ca' && water ? -.1 : a === 'rua' && water ? .02 : y, z, a === 'lacda' || a === 'bo' ? -.5 : 0, q => {
    A[a](q); if (a === 'khi' && water || a === 'ga' && water) { q.ring(0, .62, 0, .78, .23, '#ff5d5d', { rx: PI / 2, seg: 16 }); for (const i of range(4)) q.ball(Math.cos(i * PI / 2 + .78) * .78, .62, Math.sin(i * PI / 2 + .78) * .78, .26, '#ffffff', { seg: 7 }); }
    if (a === 'lacda' && k === 'bang') { q.ring(0, 1.42, 1.02, .34, .13, '#4db8f5', { rx: PI / 2, seg: 12 }); q.box(.2, .85, 1.34, .24, .6, .1, '#4db8f5'); q.cyl(0, 2.42, 1.08, .3, .22, '#4db8f5', { seg: 10, r2: .22 }); q.ball(0, 2.72, 1.08, .13, '#ffffff', { seg: 7 }); }
    if (k === 'cat' && a !== 'lacda') { for (const t of [-1, 1]) q.ball(t * .2, a === 'vit' ? 1.7 : 1.84, a === 'vit' ? .84 : .62, .17, '#2b2140', { seg: 9, sy: .8, sz: .5 }); q.box(0, a === 'vit' ? 1.7 : 1.84, a === 'vit' ? .9 : .66, .2, .05, .05, '#2b2140'); }
  }, s); };
  // ---------- bạn Chấm lớn dần qua bốn chặng. b: 1 nòng nọc, 2 thêm hai chân sau, 3 đủ bốn chân và đuôi ngắn, 4 ếch con (cả bốn file dùng chung một dáng)
  const cham = b => p => {
    const c = ['', '#4b4468', '#4f5a5e', '#7d7a48', '#6ccf4e'][b], d = ['', '#5f5785', '#66757a', '#9c9a62', '#8be36a'][b], I = '#2b2140', y = b > 2 ? .72 : .62;
    p.ball(0, y, 0, .62, c, { seg: 14, sy: .86, sz: 1.08 }); p.ball(0, y - .12, .2, .46, ['', '#8d84b5', '#8d84b5', '#d9d3a0', '#f4ffd9'][b], { seg: 11, sy: .74 });
    if (b < 4) { const n = b === 3 ? 4 : 6; for (let i = 0; i < n; i++) p.ball(Math.sin(i * .8) * .12, y + i * .03, -.62 - i * .24, .3 - i * .035, c, { seg: 8, sy: 1.25, sz: .95 }); if (b < 3) for (const s of [-1, 1]) p.ball(-.12, y + .15 + s * .2, -1.75, .26, d, { seg: 7, sy: .7, sz: 1.3, rx: s * .5 }); }
    for (const s of [-1, 1]) {
      const ex = s * .3, ey = y + [0, .28, .28, .36, .56][b], ez = [0, .42, .42, .4, .22][b];
      if (b > 3) p.ball(ex, ey, ez - .06, .24, c, { seg: 9 }); p.ball(ex, ey, ez, .2, '#ffffff', { seg: 10 }); p.ball(ex * .95, ey, ez + .12, .125, I, { seg: 9 }); p.ball(ex * .95 + .05, ey + .06, ez + .22, .042, '#ffffff', { seg: 5 });
      p.ball(s * .42, y - .04, .46, .1, '#ff9fb2', { seg: 7, sz: .5 });
      if (b > 1) { p.ball(s * .56, .3, -.22, .23, d, { seg: 8, sy: .85, sz: 1.35 }); p.ball(s * .74, .09, .02, .16, d, { seg: 7, sy: .5, sz: 1.7 }); for (const k of [-1, 0, 1]) p.ball(s * .74 + k * .13, .06, .3, .075, d, { seg: 5 }); }
      if (b > 2) { p.ball(s * .48, .36, .42, .11, d, { seg: 7, sy: 2.1, rz: s * .25 }); for (const k of [-1, 0, 1]) p.ball(s * .55 + k * .1, .07, .56, .07, d, { seg: 5 }); }
    }
    for (let i = -4; i <= 4; i++) p.ball(i * .045, y - .1 + i * i * .0055, .672 - Math.abs(i) * .007, .036, '#a8434f', { seg: 5 });
    if (b === 4) for (const [x, z] of [[-.2, -.3], [.22, -.2], [0, -.5]]) p.ball(x, y + .47 - Math.abs(z) * .2, z, .1, '#4caf3a', { seg: 6, sy: .5 });
  };
  // chậu nước hồ có quai, Chấm ngồi trong (b = 0: chậu không). Đáy ở gốc, cao khoảng 1.9
  const chau = b => p => {
    p.cyl(0, 0, 0, .95, .72, '#a8e4ff', { r2: 1.18, seg: 20, top: '#dff6ff' }); p.ring(0, .76, 0, 1.17, .09, '#ffffff', { rx: Math.PI / 2, seg: 22 }); p.cyl(0, .7, 0, 1.14, .06, '#49b7e8', { seg: 20, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * 1.2, .62, 0, .15, '#ff8fab', { seg: 7 }); p.ball(s * .8, .78, -.45, .2, '#58b84c', { seg: 7, sy: .3 }); } p.ball(0, .34, 1.02, .16, '#ff8fab', { seg: 8, sz: .4 });
    if (b) p.at(0, .52, .08, 0, cham(b), .74);
  };

  // ---------- đồ trong cảnh
  const board = k => p => { p.cyl(0, 0, 0, .09, 1.5, '#8a5a34', { seg: 6 }); p.soft(0, 1.15, 0, 1.3, 1.2, .16, '#fffaf0', { b: .07 }); p.soft(0, 1.09, -.03, 1.44, 1.32, .12, '#ff9f43', { b: .06 }); p.sign(0, 1.23, .1, svg(PIC[k]), { w: 1.02, h: 1.02 }); };
  const flying = k => p => { p.soft(0, -.8, 0, 1.75, 1.6, .16, '#fffaf0', { b: .08 }); p.soft(0, -.88, 0, 1.95, 1.78, .1, '#ff9f43', { b: .08 }); for (const s of [1, -1]) p.sign(0, -.68, s * .1, svg(PIC[k]), { w: 1.36, h: 1.36, ry: s < 0 ? PI : 0 }); };
  // từng món để dựng nhà
  const PART = {
    nuoc(p) { p.cyl(0, 0, 0, 1.15, .14, '#e9d3a4', { seg: 16 }); p.cyl(0, .08, 0, .98, .12, '#4fc0ee', { seg: 16, flat: 1 }); p.cyl(-.15, .12, -.1, .55, .1, '#8adcf9', { seg: 12, flat: 1 }); rim(p, 1.08, 9, ['#c5cad8', '#a7aec0', '#dfe4ee']); },
    bang(p) { p.cyl(0, 0, 0, 1.2, .3, '#c5eaff', { seg: 8, r2: 1.1, top: '#ffffff' }); p.cone(-.5, .25, -.4, .55, 2.3, '#a9dcff', { seg: 6, top: '#ffffff' }); p.cone(.5, .25, -.5, .45, 1.6, '#b9e5ff', { seg: 6, top: '#ffffff' }); p.cone(.1, .25, .2, .3, .8, '#cdeeff', { seg: 5, top: '#ffffff' }); p.ball(.7, .4, .45, .3, '#ffffff', { seg: 8 }); },
    cay(p) { p.cyl(0, 0, 0, .3, 2, '#9a6a40', { seg: 8, r2: .22 }); for (const [x, y, z, r, c] of [[-.7, 2.2, .1, .7, '#4aa84e'], [.7, 2.2, .1, .7, '#5bbf50'], [0, 2.8, 0, .85, '#6cc95a'], [0, 2.1, .4, .55, '#5bbf50']]) p.ball(x, y, z, r, c, { seg: 9, sy: .85 }); for (const [x, y, z] of [[-.7, 2.3, .75], [.75, 2.1, .7], [.1, 2.8, .8]]) p.ball(x, y, z, .13, '#ff5d5d', { seg: 6 }); },
    cat(p) { p.ball(0, 0, 0, 1.25, '#f7dc97', { seg: 14, sy: .3 }); p.ball(-.45, .1, -.35, .7, '#efc873', { seg: 10, sy: .6 }); p.ball(.55, .75, -.3, .24, '#4aa84e', { seg: 9, sy: 2.7 }); for (const s of [-1, 1]) p.ball(.55 + s * .36, .95 + s * .12, -.3, .13, '#57b84a', { seg: 7, sy: 2 }); p.ball(.55, 1.45, -.3, .13, '#ff7aa2', { seg: 6 }); },
    nang(p) { p.ball(0, 3.1, 0, .72, '#ffd23f', { seg: 14 }); for (const i of range(10)) { const a = i * PI / 5; p.cone(Math.cos(a) * .8, 3.1 + Math.sin(a) * .8, 0, .2, .52, i % 2 ? '#ff9f2e' : '#ffb52e', { seg: 5, rz: a - PI / 2 }); } for (const s of [-1, 1]) eye(p, s * .25, 3.2, .64, .09); smile(p, 2.88, .7, .3); cheek(p, .46, 2.98, .56, .1); p.cyl(0, 0, 0, .95, .06, '#ffe9a0', { seg: 16, flat: 1 }); p.cyl(0, .05, 0, .6, .04, '#fff6cf', { seg: 14, flat: 1 }); },
    lau(p) { p.cyl(0, 0, 0, 1, .1, '#8fd36a', { seg: 14 }); for (const [x, z, h] of [[-.55, -.3, 2], [-.2, -.5, 2.4], [.2, -.45, 2.1], [.55, -.25, 1.7], [-.75, .1, 1.5]]) reed(p, x, z, h); p.ring(.15, .22, .4, .42, .17, '#d9a94e', { rx: PI / 2, seg: 14 }); p.ball(.15, .16, .4, .38, '#f0cf7a', { seg: 9, sy: .4 }); },
    day(p) { for (const s of [-1, 1]) p.cyl(s * 1.1, 0, 0, .14, 2.9, '#8fce5a', { seg: 7 }); p.cyl(-1.3, 2.75, 0, .12, 2.6, '#7dbb4c', { seg: 7, rz: -PI / 2 }); for (const [x, h] of [[-.6, 1.7], [0, 1.2], [.6, 1.9]]) { for (let i = 0; i < 7; i++) p.ball(x + Math.sin(i * 1.3) * .06, 2.7 - i * h / 6, .05, .09, i % 2 ? '#4aa84e' : '#5bbf50', { seg: 5, sy: 1.8 }); for (const i of [1, 3, 5]) p.ball(x + (i % 4 > 1 ? -.2 : .2), 2.65 - i * h / 6, .08, .16, '#7ed36c', { seg: 6, sy: .5, sz: .4 }); } for (const s of [-1, 0, 1]) p.ball(s * .12, 1.35 - Math.abs(s) * -.05, .12, .1, '#ffd23f', { seg: 6, sy: 2.6, rz: s * .4 }); },
  };
  const SLOT = { nuoc: [-1.5, .95], bang: [-1.35, -1.25], cay: [1.65, -1.2], cat: [1.55, 1.05], nang: [.1, -1.5], lau: [1.6, -.9], day: [-.1, -1.75] };
  const plot = r => p => { p.cyl(0, 0, 0, r + .16, .14, '#fffaf0', { seg: 28 }); p.cyl(0, .03, 0, r, .14, '#c9e79c', { seg: 28, flat: 1 }); for (const i of range(14)) { const a = i * PI / 7; p.ball(Math.cos(a) * (r + .02), .17, Math.sin(a) * (r + .02), .13, i % 2 ? '#ff9f43' : '#ffd23f', { seg: 6 }); } };
  // xe kéo cứu hộ: đầu hướng +z, thành thấp để thấy các bạn ngồi trên
  const SEATS = [[-.62, .92, -1.15], [.62, .92, -1.15], [-.62, .92, .1], [.62, .92, .1], [0, .92, 1.15]], CHAM = [0, .92, 1.15];
  const trailer = p => {
    const V = '#ffc933', X = '#2fa894'; p.soft(0, .5, 0, 2.5, .42, 3.9, X, { b: .12 }); p.box(0, .84, 0, 2.3, .1, 3.7, '#d79a58', { flat: 1 }); for (const z of [-1.2, 0, 1.2]) p.box(0, .93, z, 2.3, .02, .06, '#b9774a'); p.box(0, .52, 2.4, .18, .16, 1.1, '#5b6478'); p.ball(0, .62, 2.9, .16, '#5b6478', { seg: 7 });
    for (const s of [-1, 1]) { p.soft(s * 1.2, .9, 0, .12, .42, 3.8, V, { b: .05 }); p.sign(s * 1.275, .52, 0, `<svg viewBox="0 0 300 100"><rect width="300" height="100" rx="20" fill="#fffaf0"/><g fill="#ff6f61"><ellipse cx="50" cy="64" rx="22" ry="18"/><circle cx="24" cy="40" r="9"/><circle cx="42" cy="26" r="9"/><circle cx="62" cy="26" r="9"/><circle cx="78" cy="42" r="9"/></g><text x="190" y="68" font-size="50" font-weight="900" font-family="'Baloo 2',Nunito,Arial,sans-serif" text-anchor="middle" fill="#2b2140">CỨU HỘ</text></svg>`, { w: 2.3, h: .77, ry: s * PI / 2 }); for (const z of [-.95, .95]) { p.cyl(s * 1.12 - .16, .42, z, .42, .32, '#39324f', { rz: -PI / 2, seg: 14 }); p.cyl(s * 1.12 - .18, .42, z, .22, .36, V, { rz: -PI / 2, seg: 9 }); } }
    p.soft(0, .9, -1.92, 2.4, .34, .12, V, { b: .05 });
  };
  const crate = a => p => { p.soft(0, 0, 0, 1.7, 1.5, 1.5, '#d79a58', { b: .08 }); for (const y of [.02, 1.26]) p.soft(0, y, 0, 1.82, .22, 1.62, '#b9774a', { b: .06 }); for (const s of [-1, 1]) for (const z of [-1, 1]) p.box(s * .82, 0, z * .72, .16, 1.48, .16, '#b9774a'); for (const s of [1, -1]) p.sign(0, .27, s * .79, svg(`<rect width="100" height="100" rx="14" fill="#fff6e2"/><g transform="translate(9 9) scale(.82)">${THUNGPIC[a]}</g>`), { w: .96, h: .96, ry: s < 0 ? PI : 0 }); };
  // dấu chân trên đất, chạy từ bệ vào bụi cây
  const print = (p, k, x, z, w, y) => p.sign(x, y, z + w / 2, svg(DAUPIC[k]), { w, h: w, rx: -PI / 2 });
  const track = k => p => {                                                        // dấu to in trên bệ, dấu nhỏ chạy vào bụi cây
    print(p, k, 0, 0, 2.5, .24); for (let i = 0; i < 4; i++) print(p, k, i % 2 ? .42 : -.42, -2.5 - i * .8, .95, .13);
    for (const [x, y, z, r, g] of [[-.85, .55, -6.3, .9, '#4aa84e'], [.85, .55, -6.3, .9, '#5bbf50'], [0, .9, -6.5, 1, '#6cc95a']]) p.ball(x, y, z, r, g, { seg: 9 }); for (const [x, y] of [[-.7, .95], [.5, 1.15], [.95, .55]]) p.ball(x, y, -5.5, .12, '#ffffff', { seg: 6 });
  };
  const pool = p => { p.cyl(0, 0, 0, 3, .75, '#ffffff', { seg: 26, r2: 3.1 }); p.cyl(0, .3, 0, 3.08, .2, '#ff8fab', { seg: 26 }); p.ring(0, .78, 0, 3.02, .16, '#fffaf0', { rx: PI / 2, seg: 28 }); p.cyl(0, .66, 0, 2.95, .08, '#4fc0ee', { seg: 26, flat: 1 }); p.cyl(-.4, .7, -.3, 2, .06, '#7bd3f5', { seg: 22, flat: 1 }); };
  const medal = p => { for (const s of [-1, 1]) p.box(s * .5, -2.1, -.1, .7, 1.4, .1, s < 0 ? '#ff5d5d' : '#3f8cff', { rz: s * .3 }); p.cyl(0, 0, -.2, 1.65, .2, INK, { rx: PI / 2, seg: 28, flat: 1 }); p.cyl(0, 0, -.08, 1.5, .2, '#ffd23f', { rx: PI / 2, seg: 28, flat: 1 }); p.cyl(0, 0, .06, 1.22, .12, '#fff3b0', { rx: PI / 2, seg: 26, flat: 1 }); p.sign(0, -.95, .22, svg(`<path d="M8 48L50 10 92 48" fill="none" stroke="#ff6f61" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 46V90H80V46" fill="#fffaf0" stroke="#ff6f61" stroke-width="7"/><g fill="#2fa894"><ellipse cx="50" cy="73" rx="14" ry="11"/><circle cx="32" cy="59" r="6"/><circle cx="44" cy="50" r="6"/><circle cx="57" cy="50" r="6"/><circle cx="68" cy="60" r="6"/></g>`), { w: 1.9, h: 1.9 }); };

  async function steps(m, lv) {
    const Z = C.blocks.zoo, zx = Z.x, zz = Z.z, P = C.player, L1 = lv === 1, L2 = lv === 2, L3 = lv === 3;
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); };
    const grow = async (build, x, y, z, ms = 600, o = {}) => { const s = o.s || 1, r = m.prop(build, x, y, z, o); r.g.scale.setScalar(.05); await m.tween(ms, u => r.g.scale.setScalar(s * (.05 + .95 * u + Math.sin(u * PI) * .12))); return r; };
    const hop = (r, k = 1, ms = 550) => r.move(r.x, r.y0 - .14, r.z, ms, k);

    // ---------- xe kéo đi theo xe cứu hộ, các bạn ngồi quay mặt về phía sau cho bé thấy
    const tr = m.prop(trailer, zx - 9.4, 0, zz - .7, { ry: 1.15, sr: 2.3 }); let yaw = 1.15, car = null;
    const drag = (t, dt) => { if (P.car && P.car === car) { const hx = P.x - Math.sin(P.yaw) * 2.5, hz = P.z - Math.cos(P.yaw) * 2.5, L = 2.9; if (Math.hypot(hx - tr.x, hz - tr.z) > 16) { tr.x = hx - Math.sin(P.yaw) * L; tr.z = hz - Math.cos(P.yaw) * L; } yaw = Math.atan2(hx - tr.x, hz - tr.z); const k = Math.min(1, (dt || .016) * 14); tr.x += (hx - Math.sin(yaw) * L - tr.x) * k; tr.z += (hz - Math.cos(yaw) * L - tr.z) * k; } tr.g.position.set(tr.x, .14 + (P.car && P.v > 2 ? Math.abs(Math.sin(t * 11)) * .05 : 0), tr.z); tr.g.rotation.y = yaw; };
    W.ticks.add(drag); m.clean(() => W.ticks.delete(drag));
    const spot = l => [tr.x + l[0] * Math.cos(yaw) + l[2] * Math.sin(yaw), l[1], tr.z - l[0] * Math.sin(yaw) + l[2] * Math.cos(yaw)];
    const len = async (r, l, s = .62) => { await r.move(...spot(l), 750, 2.2); C.unshadow(r.g); tr.g.add(r.g); r.g.position.set(...l); r.g.rotation.y = PI; r.g.scale.setScalar(s); r.seat = l; G.sfx('pop'); };
    const xuong = async (r, x, y, z, s = 1, ms = 850) => { [r.x, r.y0, r.z] = spot(r.seat); C.scene.add(r.g); r.g.position.set(r.x, r.y0, r.z); C.shadow(r.g, .9); r.g.rotation.y = 0; r.g.scale.setScalar(s); r.seat = null; await r.move(x, y, z, ms, 2.6); G.sfx('pop'); };
    const lai = async say => {
      const at = car ? { x: car.x, z: car.z } : { x: zx - 5, z: zz + 10 }, was = car ? car.yaw : PI / 2; if (car) { const old = car; W.garage = W.garage.filter(c => c !== old); C.scene.remove(old.g); C.unshadow(old.g); }
      const go = m.ride('cuuthuong', { say, at }), c = W.garage[W.garage.length - 1]; c.yaw = was; c.g.rotation.y = was; car = c; await go;
    };
    const doXe = (x, z) => { m.unride(); car.x = x; car.z = z; car.yaw = yaw = PI / 2; car.g.position.set(x, .14, z); car.g.rotation.y = yaw; tr.x = x - 5.4; tr.z = z; };      // đỗ gọn ở lề đường, trả lại sân trống
    // lái qua nhặt các tấm biển đang bay
    const nhat = async (pts, say) => { const ks = some(['cay', 'bang', 'cat', 'bien', 'co', 'dat'], pts.length), F = pts.map(([x, z], i) => { const r = m.prop(flying(ks[i]), x, 2.7, z, { shadow: false, s: 1.5 }), k = t => { r.g.rotation.y = t * 1.7 + i; r.g.position.y = 2.9 + Math.sin(t * 2.6 + i) * .4; }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return { r, k }; }); for (let i = 0; i < pts.length; i++) { await m.go({ x: pts[i][0], z: pts[i][1] }, { say: i ? undefined : say, icon: '⭐', r: 5.5 }); W.ticks.delete(F[i].k); F[i].r.remove(); G.sfx('star'); } };
    // làng thú: mỗi bạn được giúp có một ngôi nhà nhỏ sau sân
    const V = [[4.7, -.5], [-4.7, -.5], [1.6, -1.1], [-1.6, -1.1]], lang = [], dan = []; const lapNha = async a => { const [x, z] = V[lang.length % 4], k = HOME[a]; dan.push(a); lang.push(await grow(live(a, k), zx + x, 0, zz + z, 600, { s: .82, sr: 1.3 })); };

    // ---------- mở màn: Chấm chào, rồi cơn gió cuốn các tấm biển đi
    hold(); const cham1 = m.prop(chau(1), zx + 9, 0, zz - .6, { s: 1.35, sr: 1.5, ry: -.25 }), signs = ['cay', 'bang', 'cat', 'bien', 'co', 'dat'].map((k, i) => m.prop(board(k), zx - 7.5 + i * 3, 0, zz + 3.2 + (i % 2) * 1.6, { sr: .6 }));
    m.shot({ x: zx + 7.6, z: zz + .6, y: 1.5, yaw: 0, dist: 8.5, pitch: .28 }); await Promise.all([m.say(T.chao, 'cham'), hop(cham1, .5)]);
    m.shot({ x: zx, z: zz + 3, y: 3, yaw: 0, dist: 19, pitch: .3 }); G.sfx('pop'); const rac = range(14).map(i => m.prop(p => p.ball(0, 0, 0, .22, ['#6cc95a', '#ffd23f', '#ff9f43'][i % 3], { seg: 6, sy: .25, sz: .6 }), zx - 14 - i, 1 + (i % 5) * 1.2, zz + 1 + (i % 7), { shadow: false }));
    const lay = m.tween(1100, u => { signs.forEach((s, i) => { s.g.rotation.z = Math.sin(u * 26 + i) * .3 * u; }); cham1.g.rotation.z = Math.sin(u * 22) * .12; }); await Promise.all([m.say(T.gio), lay]);
    await Promise.all([m.say(T.bay), ...rac.map((l, i) => l.move(zx + 18 + i, 3 + (i % 4), zz - 6 + i, 1500 + i * 40, 2)), ...signs.map((s, i) => Promise.all([m.tween(1600, u => { s.g.rotation.set(u * 5, u * 9 + i, u * 4); }), s.move(zx + 13 + i * 2, 8 + (i % 3) * 3, zz - 12 - i * 2, 1600, 2.5)]))]); [...rac, ...signs].forEach(s => s.remove()); cham1.g.rotation.z = 0; free();

    // 1. AI VỀ NHẦM NHÀ: chạy tới đón (mức 3 hỏi ngược: ai đang ở đúng nhà)
    const pair = pick([['canhcut', 'lacda'], ['khi', 'canhcut'], ['vit', 'lacda'], ['khi', 'lacda']]), a0 = L3 ? pair[0] : pick(L1 ? ['canhcut', 'khi', 'lacda'] : Object.keys(XAY)); let wrongs;
    {
      const rest = Object.keys(NHAM).filter(a => a !== a0 && !(L1 && (a === 'vit' || a === 'ga')) && !(L3 && a === pair[1])); do wrongs = L3 ? [...pair, ...some(rest, 1)] : [a0, ...some(rest, 2)]; while (wrongs.includes('canhcut') && wrongs.includes('gautrang'));      // cánh cụt và gấu trắng không ở cùng nơi, đừng dựng nhà cạnh nhau
      const rights = some(Object.keys(DUNG).filter(a => !wrongs.includes(a) && !(L1 && ['chui', 'canhcut', 'lacda', 'bo'].includes(a))), L1 ? 2 : 3), xy = [[-8.7, 4.4], [-3.1, 3.7], [3.1, 3.7], [8.7, 4.4], [-5.8, 9.4], [5.8, 9.4]].slice(0, L1 ? 4 : 6); if (L1) xy.push([0, 8.6]);
      const items = [...wrongs.map(a => ({ a, k: NHAM[a][0], t: NHAM[a][1], ok: !L3 })), ...rights.map(a => ({ a, k: DUNG[a][0], t: DUNG[a][1], ok: L3 }))].map(o => ({ ...o, build: live(o.a, o.k) })), treo = []; let w = 0;
      await m.collect({ key: (L3 ? 'dungnha-' : 'nhamnha-') + wrongs.concat(rights).join('-'), label: L3 ? 'Bạn nào ở đúng nhà' : 'Bạn nào ở nhầm nhà', items, spots: xy.map(([x, z]) => ({ x: zx + x, z: zz + z })), shot: { x: zx, z: zz + 6.4, y: 1.4, yaw: 0, dist: 21, pitch: .6 }, ask: L3 ? [T.dung, T.dungB] : [T.nham, T.nhamB], explain: o => o.t, brief: o => o.t,
        found: async o => {
          const x = P.x, z = P.z; if (L3) { const h = m.prop(live(o.a, o.k), x, 0, z - 1), b = m.prop(board(o.k), x + 1.7, 0, z - .4, { sr: .5 }); treo.push(h, b); await Promise.all([m.say(o.t), hop(h, .8), b.move(x + 1.7, 0, z - .4, 500, 1)]); return; }
          const r = m.prop(out(o.a), x, 1, z, { s: .9, sr: .9 }), i = w++; treo.push(r); await Promise.all([m.say(o.t), r.move(zx - 5.6 + i * 2.5, 0, zz + .4, 1000, 3)]);
        }, after: L3 ? T.dungOk : T.nhamOk });
      treo.forEach(r => r.remove());
    }

    // 2. DỰNG NHÀ: bật đúng hai thứ bạn ấy cần (mức 3: gió trộn đồ của hai nhà, đổi lại)
    if (!L3) {
      const q = XAY[a0], X = zx, Y = zz + 2.8, keys = G.shuffle([...q.need, ...some(q.no, L1 ? 2 : 3)]), on = {}, pads = {}, shown = {}, base = m.prop(plot(2.9), X, 0, Y, { sr: 3 }), me = m.prop(out(a0), X - 4.9, 0, Y + .3, { s: 1.05, ry: .5 });
      const set = (k, v) => { if (!!on[k] === v) return; on[k] = v; if (pads[k]) pads[k].cls('ok', v); if (v) { shown[k] = m.prop(PART[k], X + SLOT[k][0], .15, Y + SLOT[k][1], { shadow: false }); const g = shown[k].g; m.tween(450, u => g.scale.setScalar(.1 + .9 * u + Math.sin(u * PI) * .2)).catch(() => {}); } else { shown[k].remove(); delete shown[k]; } };
      hold(); m.shot({ x: X - 1.6, z: Y + 1, y: 1.6, yaw: 0, dist: 11, pitch: .32 }); await Promise.all([m.say(T.tung), hop(me, .5)]); free();
      await m.make({ key: 'dungnha-' + a0, label: `Dựng nhà cho ${NAME[a0]}`, okAt: [9.2, -2.6], shot: { x: 0, z: -.9, y: 1.7, dist: 19.5, pitch: .52 }, build: api => { keys.forEach((k, i) => { pads[k] = api.pad((i - (keys.length - 1) / 2) * (L1 ? 4 : 3.7), 2.1, svg(PIC[k], 84), () => set(k, !on[k]), { y: .9 }); }); },
        check: () => { const x = keys.find(k => on[k] && !q.need.includes(k)), y = q.need.find(k => !on[k]); return x ? { x } : y ? { y } : true; }, reset: () => keys.forEach(k => set(k, false)), wrong: () => { keys.forEach(k => set(k, false)); set(q.need[m.asked % 2], true); set(keys.find(k => !q.need.includes(k)), true); },
        solve: async fast => { keys.forEach(k => set(k, false)); for (const k of q.need) { set(k, true); if (!fast) { G.sfx('pop'); await m.nap(600); } } }, ask: L1 ? [q.can, T.dung2] : [q.goi, T.dungHop], explain: r => (r.x ? [thua(r.x), q.goi] : [T.thieu, L1 ? q.can : q.goi]), brief: q.can,
        after: async () => { m.shot({ x: X, z: Y, y: 1.8, yaw: 0, dist: 11, pitch: .32 }); await Promise.all([m.say(T.nhaOk), (async () => { await me.move(X, .15, Y + .5, 800, 2.6); me.g.rotation.y = 0; await Promise.all([hop(me, 1), m.tween(550, u => { me.g.rotation.y = u * 2 * PI; })]); })()]); } });
      base.remove(); me.remove(); Object.values(shown).forEach(r => r.remove());
    } else {
      const X = [zx - 4.6, zx + 4.6], Y = zz + 2.4, own = k => (XAY[pair[0]].need.includes(k) ? 0 : 1), keys = G.shuffle(pair.flatMap(a => XAY[a].need)), bad = some(keys, pick([2, 3])), first = Object.fromEntries(keys.map(k => [k, bad.includes(k) ? 1 - own(k) : own(k)])), now = { ...first }, bits = [];
      X.forEach((x, i) => { bits.push(m.prop(plot(2.7), x, 0, Y, { sr: 2.9 }), m.prop(out(pair[i]), x, .15, Y + .6, { s: .95, ry: pair[i] === 'lacda' ? -.5 : 0 })); }); const at = k => [X[now[k]] + SLOT[k][0] * .92, .15, Y + SLOT[k][1] * .92 - .1], thing = {}; keys.forEach(k => { thing[k] = m.prop(PART[k], ...at(k), { s: .86, shadow: false }); bits.push(thing[k]); });
      const put = (k, h) => { if (now[k] === h) return null; now[k] = h; return thing[k].move(...at(k), 600, 2.4); };
      await m.make({ key: 'doinha-' + pair.join('-'), label: `Trả đồ về đúng nhà: ${pair.map(a => NAME[a]).join(', ')}`, okAt: [10.2, -2], shot: { x: 0, z: -.9, y: 1.7, dist: 20.5, pitch: .52 }, build: api => keys.forEach((k, i) => api.pad(-7.2 + i * 4.8, 2.1, `<div style="display:flex;align-items:center;gap:2px">${svg(PIC[k], 74)}<span style="font-size:38px">🔁</span></div>`, () => put(k, 1 - now[k]), { y: .9 })),
        check: () => { const k = keys.find(k => now[k] !== own(k)); return k ? { k } : true; }, reset: () => keys.forEach(k => { const w = put(k, first[k]); if (w) w.catch(() => {}); }), wrong: () => { keys.forEach(k => put(k, own(k))); put(bad[m.asked % 2], 1 - own(bad[m.asked % 2])); },
        solve: async fast => { for (const k of keys) { const w = put(k, own(k)); if (w && !fast) { G.sfx('pop'); await w; await m.nap(350); } else if (w) w.catch(() => {}); } }, ask: [T.lan, T.lanB], explain: r => [kia(r.k), XAY[pair[own(r.k)]].goi], brief: r => [kia(r.k), XAY[pair[own(r.k)]].can], after: async () => { m.shot({ x: zx, z: Y, y: 1.8, yaw: 0, dist: 15, pitch: .34 }); await Promise.all([m.say(T.nhaOk), hop(bits[1], 1.4), hop(bits[3], 1.4)]); } });
      bits.forEach(r => r.remove());
    }
    hold(); m.shot({ x: zx, z: zz + 1, y: 1.6, yaw: 0, dist: 13, pitch: .3 }); for (const a of wrongs) { await lapNha(a); G.sfx('star'); } await m.nap(500); free(); const hien = v => lang.forEach(r => { r.g.visible = v; }); hien(false);

    // 3. THÂN HÌNH NÀO, NHÀ ẤY: mang từng bạn về nhà (mức 3: bạn trốn trong thùng, chỉ nghe tả)
    {
      const list = L1 ? [...some(['ca', 'rua', 'bachtuoc'], 2), ...some(['khi', 'soc', 'cu'], 2)] : L2 ? [pick(['ca', 'rua', 'bachtuoc']), pick(['khi', 'soc', 'cu']), pick(['bo', 'ga'])] : ['chui', pick(['vit', 'rua']), pick(['soc', 'khi', 'cu'])];
      const TEN = { bien: 'Biển', nuoc: 'Có nước', cay: 'Rừng cây', co: 'Nông trại', dat: 'Dưới đất' }, ids = L1 ? ['bien', 'cay'] : L2 ? ['bien', 'cay', 'co'] : [list.includes('rua') ? 'bien' : 'nuoc', 'cay', 'dat'], home = a => (L3 ? THUNG[a][0] : HOME[a]), no = k => KHONG[k === 'bien' ? 'nuoc' : k], n = {};
      await m.sort({ key: 'thanhinh-' + list.join('-'), label: 'Nhìn thân hình, đoán nơi ở: ' + list.map(a => NAME[a]).join(', '), gap: L1 ? 8 : 7.2, shot: { x: zx, z: zz + 7.6, y: 2.4, yaw: 0, dist: 19.5, pitch: .46 }, bins: ids.map(id => ({ id, html: chu(PIC[id], TEN[id], 58), cls: 'item', y: 4.9, build: p => p.at(0, 0, -2.6, 0, H[id], 1.05) })), items: list.map(a => (L3 ? { a, bin: home(a), build: p => p.at(0, .2, 0, 0, crate(a), .85) } : { a, bin: home(a), build: p => p.at(0, .1, 0, PI, out(a), .85) })),
        ask: again => m.say(L3 ? (again ? T.thungB : [T.thung, T.thungB]) : again ? T.mang : [T.them, T.mang]), show: it => (L3 ? m.say(THUNG[it.a][1]) : null), explain: (it, s) => (L1 ? [no(s.id), THAN[it.a]] : L3 ? THUNG[it.a][2] : THAN[it.a]), brief: it => (L3 ? O_DAU[it.bin] : VE[it.a]),
        placed: async it => {
          const s = W.pads.find(q => q.o && q.o.id === it.bin && !q.off), i = n[it.bin] = (n[it.bin] || 0) + 1, [y, z] = SEAT[it.bin], r = m.prop(A[it.a], 0, 0, 0, { shadow: false }); s.pad.g.add(r.g); const dx = it.bin === 'dat' ? 0 : [0, -.72, .72, 0][i], wet = it.a === 'ca' || it.a === 'rua'; const x = dx, yy = .1 + (wet ? -.05 : y * 1.05), zd = -2.6 + z + (i > 1 ? .25 : 0);
          G.sfx('star'); await Promise.all([m.tween(700, u => { r.g.position.set(x * u, 2.6 * (1 - u) + yy * u + Math.sin(u * PI) * 1.4, zd * u); r.g.scale.setScalar(.3 + .42 * u); r.g.rotation.y = u * 2 * PI; }), L3 ? m.say(la(it.a)) : m.nap(500)]);
        } });
    }
    hold(); m.shot({ x: zx + 7.6, z: zz + .6, y: 1.5, yaw: 0, dist: 9.5, pitch: .28 }); await Promise.all([m.say(T.nhot, 'cham'), m.tween(900, u => { cham1.g.rotation.z = Math.sin(u * 25) * .07; })]); cham1.g.rotation.z = 0; free();

    if (L1) {
      // 4. CHỞ VỊT MẸ: ba nơi thật ngay cạnh Sở Thú
      const K = C.blocks.park, me = m.prop(A.vit, zx - 6.4, 0, zz + 1.4, { s: 1.05, ry: .4 }); hold(); m.shot({ x: zx - 7.6, z: zz + .6, y: 1.5, yaw: 0, dist: 10.5, pitch: .32 }); await Promise.all([hop(me, 1), len(cham1, CHAM, .72)]); await len(me, SEATS[2], .8); hien(true); free(); await lai(T.xe);
      await m.choose({ key: 'cho-vit', label: 'Vịt sống ở đâu trong phố', options: [{ ok: true, k: 'ho', at: { x: K.x + 5, z: K.z + 11 }, html: chu(PIC.nuoc, 'Hồ công viên') }, { k: 'kem', at: { x: C.blocks.icecream.x, z: C.blocks.icecream.z + 11 }, html: `<span style="font-size:70px">🍦</span>${chu('', 'Tiệm kem')}` }, { k: 'cuuhoa', at: { x: C.blocks.fire.x + 3, z: C.blocks.fire.z + 11 }, html: `<span style="font-size:70px">🚒</span>${chu('', 'Trạm cứu hỏa')}` }], shot: { x: zx + 25, z: zz - 21, y: 0, yaw: 0, dist: 84, pitch: .9 }, ask: [T.vitme, T.vithoi], explain: o => T[o.k], brief: o => [T[o.k], T.ho], after: T.ho });
      hold(); m.shot({ x: K.x + 8, z: K.z - 1.5, y: 1.2, yaw: 0, dist: 14, pitch: .36 }); await xuong(me, K.x + 7.8, .25, K.z - 6, 1.05, 1300); await Promise.all([m.say(T.vitoi, 'vitme'), hop(me, .8)]); free(); doXe(K.x + 11, K.z + 20.6);

      // 5. DẤU CHÂN CÓ MÀNG
      await m.choose({ key: 'dauchan-mang', label: 'Tìm dấu chân có màng', at: 'park', shot: { x: K.x, z: K.z + 7.4, y: 1.6, yaw: 0, dist: 18.5, pitch: .55 }, options: ['mang', 'ga', 'guoc'].map(k => ({ ok: k === 'mang', k, y: 1.2, build: track(k) })), ask: [T.dau, T.dauB], explain: o => DAU[o.k], brief: o => [DAU[o.k], T.dauB],
        after: async () => { const x = P.x, z = P.z, r = m.prop(vitCon, x, 0, z - 5.6, { s: .75 }); m.shot({ x, z: z - 2, y: 1.2, yaw: 0, dist: 9.5, pitch: .34 }); G.sfx('star'); await Promise.all([r.move(x + 1.6, 0, z - 2.2, 900, 2.2), m.say(DAU.mang)]); await Promise.all([m.say(T.vitut, 'vitut'), hop(r, .8)]); m.shot({ x: K.x + 6, z: K.z - 1, y: 1.4, yaw: 0, dist: 14, pitch: .34 }); await r.move(K.x + 6, .25, K.z - 5.4, 1200, 2.4); } });
      await m.say(T.hocu, 'cham'); await lai(T.ve); await nhat([[C.road(1), zz - 26], [C.road(1), zz + 20]], T.bien);
    } else {
      // 4. MỜI LÊN XE: nghe tả thân hình (mức 3: tả bằng điều KHÔNG có)
      const D = L2 ? MOI : MOI3, all = L2 ? some(Object.keys(MOI), 3) : Object.keys(MOI3), seq = some(all, 3), ngoi = {}; let step = 0;
      await m.order({ key: 'lenxe-' + seq.join('-'), label: 'Lên xe theo lời tả: ' + seq.map(a => NAME[a]).join(', '), gap: 6.4, shot: { x: zx, z: zz + 6, y: 1.8, yaw: 0, dist: 19, pitch: .46 }, items: all.map(a => ({ a, ...(seq.includes(a) ? { pos: seq.indexOf(a) } : {}), build: p => p.at(0, .05, -2.1, 0, out(a), 1.1) })), ask: again => m.say(again ? D[seq[step]][0] : [T.lenxe, D[seq[step]][0]]), explain: o => D[o.a][1], brief: () => D[seq[step]][1], lift: false,
        placed: async (o, i) => { const s = W.pads.find(q => q.o === o), r = m.prop(out(o.a), s.x, 0, s.z - 2.1, { s: 1.05 }); s.pad.g.visible = false; await len(r, SEATS[i], .72); ngoi[o.a] = r; step = i + 1; if (step < seq.length) await m.say(D[seq[step]][0]); } });
      hold(); await len(cham1, CHAM, .72); hien(true); free(); await lai(T.lenOk);

      if (L2) {
        const Q = C.blocks.aqua, qx = Q.x, qz = Q.z; await nhat([[C.road(1), zz - 40], [C.road(1), zz - 92], [C.road(1) - 4, qz + 24]], T.bien); await m.go({ x: qx + 2, z: qz + 14.5 }, { icon: '🐠', r: 5 });
        hold(); m.shot({ x: qx, z: qz + .5, y: 2.2, yaw: 0, dist: 19, pitch: .28 }); const hi = m.say(T.aqua, 'naqua'); hi.catch(() => {}); let i = 0; for (const a of seq) { const r = ngoi[a]; await xuong(r, qx - 3.6 + i * 3.6, 0, qz + 2.4, 1, 900); r.remove(); const b = m.prop(A[a], qx - 3.6 + i * 3.6, 0, qz + 2.4, { s: .9 }); i++; const tx = i % 2 ? -8.4 + i * 1.6 : 7; b.move(qx + tx, 2.1, qz - 6.4, 1100, 3.6).catch(() => {}); } await hi;
        await xuong(cham1, qx + 4.4, 0, qz + 6, 1.35); m.shot({ x: qx + 6.6, z: qz + 6, y: 1.7, yaw: 0, dist: 11, pitch: .28 }); await Promise.all([m.say(T.tocua, 'cham'), hop(cham1, .9)]); await m.say([T.man, T.quen], 'naqua'); await cham1.move(qx + 11.6, 0, qz + .2, 700, 1.4); free(); doXe(qx + 11, qz + 20.6);

        // 5. ĐỦ ĐÀN CÁ HỀ
        const a = pick([4, 5]), b = pick([2, 3]), be = m.prop(pool, qx, 0, qz - .4, { sr: 3.2 }), pos = range(10).map(i => [qx - 2 + (i % 5) * 1, qz - 1.3 + Math.floor(i / 5) * 1.5]), con = range(a).map(i => m.prop(A.ca, pos[i][0], .35, pos[i][1], { s: .62, shadow: false })), boi = t => con.forEach((r, i) => { r.g.position.y = .5 + Math.sin(t * 2.4 + i) * .08; }); W.ticks.add(boi); m.clean(() => W.ticks.delete(boi));
        await m.count({ key: `danca-${a}-${b}`, label: `${a} + ? = ${a + b}`, at: 'aqua', n: b, item: { icon: '🐠', build: p => p.at(0, 0, 0, 0, bucket('ca'), .72) }, ask: again => m.say(again ? [S.co(a), S.dan(a + b)] : [S.co(a), S.dan(a + b), T.tha], 'naqua'), explain: g => m.say(S.vi(a, g), 'naqua'), brief: () => m.say(S.vi(a, b), 'naqua'), after: async () => { m.shot({ x: qx, z: qz + .4, y: 1.2, yaw: 0, dist: 12, pitch: .42 }); for (let i = 0; i < b; i++) { const [x, z] = pos[a + i], r = m.prop(A.ca, P.x, 1.5, P.z, { s: .62, shadow: false }); await r.move(x, .35, z, 600, 2.4); con.push(r); G.sfx('pop'); } await m.say([S.vi(a, b), T.caOk], 'naqua'); } });

        // 6. AI THỞ BẰNG MANG
        const os = ['ca', ...some(Object.keys(THO), 2)]; W.ticks.delete(boi); con.forEach(r => r.remove()); be.remove();
        await m.choose({ key: 'mang-' + os.slice(1).join('-'), label: 'Bạn nào thở dưới nước bằng mang', at: 'aqua', shot: { x: qx, z: qz + 6.6, y: 1.8, yaw: 0, dist: 17.5, pitch: .42 }, options: os.map(k => ({ ok: k === 'ca', k, build: p => p.at(0, .05, -2.5, 0, q => { H.bien(q); q.at(0, k === 'canhcut' ? .1 : -.05, .1, 0, A[k], 1.05); }, 1.1) })), ask: () => m.say([T.mangca, T.mangcaB], 'naqua'), explain: o => m.say(THO[o.k], 'naqua'), brief: () => m.say(T.ngoi, 'naqua'), after: () => m.say(T.caTho, 'naqua') });
        await lai(T.ve); hold(); await len(cham1, CHAM, .72); free(); await m.go({ x: C.road(1), z: zz - 60 }, { icon: '🦒', r: 6 });
      } else {
        const F = C.blocks.farm, K = C.blocks.camp, EMO = { bo: '🐄', soc: '🐿️', cu: '🦉' }; await nhat([[C.road(1), zz - 60], [C.road(1) + 5, C.road(1)], [C.road(3), C.road(1) + 3]], T.bien);
        // 5. CHỞ TỪNG BẠN VỀ NÔNG TRẠI hay KHU CẮM TRẠI
        const xe = G.shuffle(['bo', pick(['soc', 'cu'])]), den = { bo: [F.x - 7.4, 0, F.z + 1.5], soc: [K.x - 3.3, 0, K.z + .6], cu: [K.x + 3.3, 0, K.z + .6] };      // sóc và cú mèo cùng đường nên xuống chung
        await m.sort({ key: 'cho-' + xe.join('-'), label: 'Chở về Nông Trại hay Khu Cắm Trại', keep: true, bins: [{ id: 'co', at: { x: F.x + 1, z: F.z + 11 }, html: chu(PIC.co, 'Nông Trại', 70) }, { id: 'cay', at: { x: K.x + 1, z: K.z + 11 }, html: chu(PIC.cay, 'Khu Cắm Trại', 70) }], items: xe.map(a => ({ a, bin: HOME[a], html: `<span style="font-size:60px">${EMO[a]}</span>` })), ask: T.cho, show: it => m.say(THAN[it.a]), explain: (it, s) => KHONG[s.id], brief: it => VE[it.a],
          placed: async it => { const nhom = it.a === 'bo' ? ['bo'] : ['soc', 'cu']; m.shot({ x: it.a === 'bo' ? den.bo[0] : K.x, z: den[it.a][2] + 1.5, y: 1.6, yaw: 0, dist: 14, pitch: .34 }); for (const a of nhom) await xuong(ngoi[a], ...den[a], 1.15, 1100); await Promise.all(nhom.map(a => hop(ngoi[a], 1.2))); m.shot(null); }, after: T.choOk });
        await m.go({ x: K.x + 1, z: K.z + 12 }, { icon: '🏕️', r: 5 }); doXe(K.x + 11, K.z + 20.6); hold(); m.shot({ x: K.x + 9, z: K.z + 1, y: 1.8, yaw: 0, dist: 14, pitch: .3 }); await m.say(T.leu, 'ncamp'); free();

        // 6. DẤU CHÂN QUANH LỀU: loại trừ
        let ga = null; await m.choose({ key: 'dauchan-loaitru', label: 'Dấu chân không màng, không móng guốc', at: 'camp', shot: { x: K.x, z: K.z + 7.4, y: 1.6, yaw: 0, dist: 18.5, pitch: .55 }, options: ['ga', 'mang', 'guoc'].map(k => ({ ok: k === 'ga', k, y: 1.2, build: track(k) })), ask: () => m.say([T.loai, T.loaiB], 'ncamp'), explain: o => m.say(DAU[o.k], 'ncamp'), brief: o => m.say([DAU[o.k], T.loai], 'ncamp'),
          after: async () => { await m.say(DAU.ga, 'ncamp'); const x = K.x + 8; m.shot({ x, z: K.z - 2.6, y: 1.8, yaw: 0, dist: 12.5, pitch: .26 }); ga = m.prop(A.ga, x, .4, K.z - 7, { s: 1.15 }); G.sfx('star'); await ga.move(x, 0, K.z - 2.6, 1000, 2.4); await Promise.all([m.say(T.cuctac, 'ga'), hop(ga, 1)]); await m.say(T.gave, 'ga'); } });
        hold(); await len(ga, SEATS[2], .8); free(); await lai(T.ve); await m.go({ x: F.x + 1, z: F.z + 12 }, { icon: '🐔', r: 5 }); hold(); m.shot({ x: F.x - 5, z: F.z + 1.5, y: 1.6, yaw: 0, dist: 14, pitch: .34 }); await xuong(ga, F.x - 4.4, 0, F.z + 1.4, 1.05, 1200); await Promise.all([m.say(T.gaOk, 'ga'), hop(ga, 1)]); free(); dan.push('ga');
        await m.go({ x: C.road(1), z: C.road(2) }, { icon: '🦒', r: 6 });
      }
    }

    // ---------- về Sở Thú: cả làng treo biển mới
    lang.splice(0).forEach(r => r.remove()); await m.go({ x: zx + 1, z: zz + 20.4 }, { icon: '🦒', r: 5.5 }); m.unride(); await m.go({ x: zx + .5, z: zz + 13 }, { icon: '🦒' }); hold(); await m.walk(zx - 2.6, zz + 8.6); P.yaw = 0; C.pal.spot = { x: zx - 4.8, z: zz + 9 };
    const hat = [...new Set([...dan, L1 ? 'vit' : L2 ? 'ca' : 'soc', 'cu', 'rua'])].slice(0, 5), arc = [[-9, 3], [-4.6, 1.2], [-.2, .4], [4.2, 1.2], [9.2, 3]], cu = []; m.shot({ x: zx, z: zz + 3.4, y: 2, yaw: 0, dist: 19, pitch: .3 }); await xuong(cham1, zx + .4, 0, zz + 7.4, 1.35);
    const vui = m.say(T.langB); vui.catch(() => {}); for (let i = 0; i < hat.length; i++) { const [x, z] = arc[i], h = await grow(live(hat[i], HOME[hat[i]]), zx + x, 0, zz + z, 380, { s: 1.05, sr: 1.6 }), b = m.prop(board(HOME[hat[i]]), zx + x + (x > 5 ? -1.9 : 1.9), 6, zz + z + .9, { sr: .5 }); G.sfx('star'); b.move(b.x, 0, b.z, 420).catch(() => {}); cu.push(h); } await vui;
    m.play('cheer', 1600).catch(() => {}); G.sfx('win'); const huy = m.prop(medal, zx + 2.8, 9, zz + 6, { shadow: false }); await Promise.all([m.say(T.huy), huy.move(zx + 2.8, 4.4, zz + 5, 900), ...cu.map((h, i) => h.move(h.x, 0, h.z, 600 + i * 60, 1.3))]);

    // ---------- bất ngờ cuối: Chấm mọc hai chân sau
    m.shot({ x: zx + .9, z: zz + 7.4, y: 1.3, yaw: 0, dist: 7.6, pitch: .3 }); await Promise.all([huy.move(zx + 6.4, 12, zz - 3, 700), m.say(T.oi, 'cham'), m.tween(1300, u => { cham1.g.rotation.z = Math.sin(u * 34) * .1; })]); cham1.remove(); G.sfx('win');
    const chauK = m.prop(chau(0), zx + .4, 0, zz + 7.4, { s: 1.35, sr: 1.5 }), giot = range(9).map(i => m.prop(p => p.ball(0, 0, 0, .15, '#8adcf9', { seg: 7, sy: 1.3 }), zx + .4, 1.1, zz + 7.4, { shadow: false })), be2 = m.prop(cham(2), zx + .4, .8, zz + 7.4, { s: 1.15 });
    await Promise.all([be2.move(zx + 2.9, 0, zz + 7.9, 950, 2.2), m.tween(950, u => { be2.g.rotation.y = u * 2 * PI + .35 * u; }), ...giot.map((g, i) => g.move(zx + .4 + Math.cos(i * .7) * 2, -.4, zz + 7.4 + Math.sin(i * .7) * 1.6, 700 + i * 40, 1.6))]); giot.forEach(g => g.remove());
    m.shot({ x: zx + 2.2, z: zz + 7.8, y: 1, yaw: .12, dist: 6.2, pitch: .26 }); await Promise.all([m.say(T.chan, 'cham'), hop(be2, .7)]); await m.say(T.cochan, 'cham'); await m.say(T.dauco); await Promise.all([m.say(T.laqua, 'cham'), m.tween(900, u => { be2.g.rotation.z = Math.sin(u * PI * 2) * .18; })]);
    m.shot({ x: zx + .3, z: zz + 5, y: 2.6, yaw: 0, dist: 19.5, pitch: .22 }); m.play('cheer', 1500).catch(() => {}); huy.move(zx + 5.2, 5.2, zz + 1, 700).catch(() => {}); await Promise.all(cu.map((h, i) => h.move(h.x, 0, h.z, 650 + i * 60, 1.2))); void chauK;
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(KHONG), ...Object.values(THAN), ...Object.values(VE), ...Object.values(O_DAU), ...Object.values(DAU), ...Object.values(THO)], v = Object.values;
    for (const x of v(NHAM)) o.push(x[1]); for (const x of v(DUNG)) o.push(x[1]); for (const x of v(XAY)) o.push(x.can, x.goi, ...x.no.map(thua)); for (const k in MON) o.push(kia(k)); for (const a in THUNG) o.push(THUNG[a][1], THUNG[a][2], la(a)); for (const D of [MOI, MOI3]) for (const a in D) o.push(...D[a]);
    for (const a of [4, 5]) { o.push(S.co(a)); for (let g = 1; g < 7; g++) o.push(S.vi(a, g)); } for (let t = 6; t < 9; t++) o.push(S.dan(t)); return [...new Set(o)];
  };

  C.mission({ id: 'thuy2', kid: 'bum', area: 'kh', skill: 'kh.dongvat', title: 'Đội cứu hộ về nhà', icon: '🏡', giver: 'nzoo', after: 'thuy1', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Nhà trẻ thú con" (truyện Bác sĩ thú y nhỏ, chặng 3): bé làm bảo mẫu. Ghép con với mẹ, gom trứng, ấp trứng, lần theo lá bị gặm tìm bé sâu, xem nhộng nở; Chấm mọc đủ bốn chân
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- câu nói
  const S = {
    nhat: n => `Con nhặt đủ ${N[n]} quả trứng về ổ nhé.`, lay: g => `Con nhặt ${N[g]} quả.`, vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`,
    du: n => `Ổ này cần đủ ${N[n]} quả trứng.`, co: a => `Trong ổ có sẵn ${N[a]} quả, con nhặt thêm nhé.`,
    hai: (a, d) => `Gà trắng đẻ ${N[a]} quả, gà nâu nhiều hơn ${N[d]} quả.`, nau: b => `Gà nâu đẻ ${N[b]} quả, con cộng thêm trứng gà trắng nhé.`,
    vach: n => `Trứng cần ấm đúng ${N[n]} vạch.`, day: k => `Đây là ${LON[k].ten}.`,
  };
  const T = {
    viec: 'Hôm nay con làm bảo mẫu nhà trẻ thú con nhé.', phu: 'Tớ tới phụ đây! Cá có chân chạy nhanh lắm!', loan: 'Ôi, các bé chạy lung tung cả rồi!',
    tim: 'Bé nào cũng đang tìm mẹ.', ve: 'Con đưa từng bé về với mẹ nhé.', duMe: 'Nhà nào cũng đủ mẹ, đủ con rồi!',
    nham: 'Có bé đang đứng nhầm mẹ.', nhamB: 'Con tìm hết những bé đứng nhầm nhé.', nhamOk: 'Đúng rồi, bé này đứng nhầm mẹ!', khac: 'Nhà này đúng mẹ đúng con, mình tìm chỗ khác.',
    sau: 'Còn bé sâu này thì ăn lá suốt ngày!',
    gio: 'Ôi! Gió thổi trứng lăn khắp sân rồi!', demTung: 'Mỗi lần nhặt, con đếm thêm một quả nhé.', haiMe: 'Con nhặt đủ trứng của cả hai mẹ nhé.', to: 'Ơ, sao có một quả to thế này?', khongLo: 'Chắc là trứng của người khổng lồ!',
    dTrung: 'Con vật đẻ trứng thì mang tới ổ trứng.', dCon: 'Con vật đẻ con thì mang tới chiếc nôi.', bu: 'Bạn này cho con bú sữa mẹ.', khongBu: 'Bạn này không cho con bú sữa.', buOk: 'Con vật cho con bú sữa thì thường đẻ con.',
    am: 'Trứng cần ấm thì mới nở được.', den: 'Con bật đèn sưởi, đưa kim vào vạch xanh lá.', lich: 'Rồi con lật ba tờ lịch, mỗi tờ một tuần.', haiDen: 'Đèn nhỏ cho hai vạch ấm, đèn to cho ba vạch.', vua: 'Con bật đèn sao cho vừa đủ nhé.',
    lanh: 'Như vậy trứng còn bị lạnh.', nong: 'Như vậy trứng bị nóng quá.', duLich: 'Phải lật đúng ba tờ lịch con nhé.', baTuan: 'Một tuần, hai tuần, ba tuần trôi qua.',
    no: 'Tách, tách! Trứng nở rồi!', vitNo: 'Quả to cũng nở kìa! Ơ, mỏ dẹt?', vitNo2: 'À, vịt con! Trứng vịt nở lâu hơn trứng gà.',
    gaLon: 'Gà lớn lên từng bước như thế nào?', buomLon: 'Bướm lớn lên từng bước như thế nào?', dau: 'Con đi từ lúc đầu tiên đến lúc sau cùng.', som: 'Vẫn còn một lúc sớm hơn.', nguoc: 'Cuốn phim này đang chạy ngược.', nguocB: 'Con đi từ con bướm ngược về lúc đầu tiên.', ganBuom: 'Phim chạy ngược, nên còn lúc gần bướm hơn.',
    mat: 'Ơ, bé sâu đâu mất rồi?', gam: 'Nhìn kìa! Lá nào cũng bị gặm lỗ!', xe: 'Con lên xe nhé, nhớ mang tớ theo!', theo: 'Mình đi theo những chiếc lá bị gặm nhé.', suyt: 'Suỵt! Bé sâu ngủ trong cái nhộng kia kìa.',
    canh: 'Trong nhộng đang mọc ra đôi cánh.', doan: 'Con đoán xem, ai sẽ chui ra?', x_sau: 'Sâu đã hoá thành nhộng rồi, đang đổi khác.', x_ga: 'Gà con chui ra từ trứng, không phải nhộng.', x_meo: 'Mèo con do mẹ đẻ ra, không phải từ nhộng.', raBuom: 'Sâu hoá thành nhộng, rồi nhộng nở thành bướm.',
    rung: 'Cái nhộng rung rung kìa!', chao: 'Chào cậu! Tớ là bé sâu hôm trước đây!', la: 'Trời ơi! Khác hẳn luôn, tớ không nhận ra!', doiHan: 'Có con vật lớn lên là đổi hẳn hình dáng.', conTo: 'Thế còn tớ thì sao nhỉ?', veNha: 'Mình đưa các bạn bướm về nhà trẻ nhé.',
    chay: 'Ôi! Cái thúng kia biết chạy!', do: 'Đố cậu biết tớ là ai!', uoa: 'Ú oà! Cậu đoán đúng rồi!',
    ngua: 'Ơ, vai tớ ngứa quá! Có gì đang mọc ra!', bon: 'Bốn chân! Tớ biết rồi, tớ là thằn lằn!', dai: 'Thằn lằn có đuôi dài cơ mà.', ngan: 'Sao đuôi của Chấm ngày càng ngắn nhỉ?', lay: 'Ơ, ai lấy bớt đuôi của tớ thế?', cho: 'Mình chờ xem Chấm lớn lên thành ai nhé.',
  };
  const story = h => [`${h} ơi, nhiều ngày qua rồi, trại có bao nhiêu bé thú mới!`, T.viec], end = 'Cám ơn con! Con là bảo mẫu giỏi nhất nông trại!';
  // mẹ và con: me (nói về mẹ vừa chọn nhầm), goi (gợi ý nhìn bé), dap (đáp án kèm lý do)
  const NHA = {
    ga: { me: 'Gà mẹ có mỏ nhọn, mào đỏ.', goi: 'Bé này mỏ nhọn, kêu chiếp chiếp.', dap: 'Gà con lông vàng, lớn lên mới giống gà mẹ.' },
    vit: { me: 'Vịt mẹ có mỏ dẹt, chân có màng.', goi: 'Bé này mỏ dẹt, chân có màng.', dap: 'Vịt con mỏ dẹt, đúng là con của vịt mẹ.' },
    bo: { me: 'Bò mẹ có sừng, kêu ụm bò.', goi: 'Bé này lông trắng, có đốm nâu to.', dap: 'Bê là con của bò, trông rất giống mẹ.' },
    cuu: { me: 'Cừu mẹ có lông xoăn như đám mây.', goi: 'Bé này lông xoăn, kêu be be.', dap: 'Cừu con có bộ lông xoăn giống cừu mẹ.' },
    meo: { me: 'Mèo mẹ có ria dài, tai nhọn.', goi: 'Bé này có ria dài, kêu meo meo.', dap: 'Mèo con giống mèo mẹ, chỉ bé hơn thôi.' },
    tho: { me: 'Thỏ mẹ có hai tai thật dài.', goi: 'Bé này tai dài, đuôi như cục bông.', dap: 'Thỏ con tai dài, giống thỏ mẹ.' },
    buom: { me: 'Bướm mẹ có đôi cánh rực rỡ.', goi: 'Bé này chưa có cánh, chỉ bò trên lá.', dap: 'Sâu bướm khác hẳn mẹ, lớn lên mới thành bướm.' },
  };
  // đẻ trứng hay đẻ con
  const DE = { ga: [1, 'Gà đẻ trứng, rồi ấp cho trứng nở.'], ca: [1, 'Cá đẻ trứng ở trong nước.'], rua: [1, 'Rùa đẻ trứng ở trong cát.'], canhcut: [1, 'Cánh cụt là chim, nên đẻ trứng.'], buom: [1, 'Bướm đẻ trứng trên lá cây.'], bo: [0, 'Bò đẻ ra bê con.'], voi: [0, 'Voi đẻ ra voi con.'], doi: [0, 'Dơi biết bay, nhưng đẻ ra dơi con.'], caheo: [0, 'Cá heo sống ở biển, nhưng đẻ con.'] };
  // các bước lớn lên
  const LON = {
    trung: { ten: 'quả trứng', loi: 'Đầu tiên là quả trứng.' }, nut: { ten: 'trứng nứt vỏ', loi: 'Gà con mổ vỏ trứng chui ra.' }, con: { ten: 'gà con', loi: 'Gà con lông vàng, bé xíu.' }, lon: { ten: 'gà lớn', loi: 'Rồi gà con lớn lên, đẻ được trứng.' },
    btrung: { ten: 'trứng bướm', loi: 'Đầu tiên là trứng bướm trên lá.', ng: 'Trước khi là sâu, nó là quả trứng.' }, be: { ten: 'sâu bé tí', loi: 'Trứng nở ra bé sâu tí hon.', ng: 'Trước khi lớn, nó là sâu bé tí.' }, sau: { ten: 'con sâu to', loi: 'Sâu ăn lá, lớn thật nhanh.', ng: 'Trước khi là nhộng, nó là sâu to.' },
    nhong: { ten: 'cái nhộng', loi: 'Sâu hoá thành nhộng, nằm im.', ng: 'Trước khi là bướm, nó là cái nhộng.' }, buom: { ten: 'con bướm', loi: 'Nhộng nở ra bướm, xoè cánh bay!', ng: 'Phim bắt đầu từ con bướm.' },
  };
  // câu đố của bé trốn trong thúng: [bé, các điều, { bé khác: vì sao không phải }]
  const D = { tr: 'Tớ chui ra từ trứng.', kt: 'Tớ không chui ra từ trứng.', det: 'Mỏ của tớ dẹt.', nhon: 'Mỏ của tớ nhọn.', bon: 'Tớ có bốn chân.', co: 'Tớ thích ăn cỏ.', sung: 'Lớn lên tớ sẽ có sừng.', bong: 'Đuôi tớ tròn như cục bông.', se: 'Tớ chưa có cánh, nhưng lớn lên sẽ có.' };
  const V = { gaMo: 'Gà con mỏ nhọn, không dẹt.', vitMo: 'Vịt con mỏ dẹt, không nhọn.', meoTr: 'Mèo con do mẹ đẻ ra, không từ trứng.', gaChan: 'Gà con chỉ có hai chân.', meoCo: 'Mèo ăn cá, ăn thịt, không thích ăn cỏ.', vitTr: 'Vịt con chui ra từ trứng mà.', thoSung: 'Thỏ lớn lên cũng không có sừng.', beDuoi: 'Đuôi của bê thì dài, không tròn.', ruaCanh: 'Rùa lớn lên vẫn không có cánh.', gaCanh: 'Gà con có cánh rồi, bé xíu thôi.' };
  const DO = [null, null,
    [['vit', ['tr', 'det'], { ga: 'gaMo', meo: 'meoTr' }], ['ga', ['tr', 'nhon'], { vit: 'vitMo', meo: 'meoTr' }], ['rua', ['tr', 'bon'], { ga: 'gaChan', meo: 'meoTr' }], ['bo', ['kt', 'co'], { meo: 'meoCo', vit: 'vitTr' }]],
    [['bo', ['kt', 'co', 'sung'], { tho: 'thoSung', meo: 'meoCo', vit: 'vitTr' }], ['tho', ['kt', 'co', 'bong'], { bo: 'beDuoi', meo: 'meoCo', vit: 'vitTr' }], ['buom', ['tr', 'se'], { rua: 'ruaCanh', ga: 'gaCanh', meo: 'meoTr' }]]];

  // ---------- hình trên nhãn (tự vẽ)
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const EGG = px => svg(60, 74, px, `<path d="M30 5C48 5 56 32 56 46A26 24 0 0 1 4 46C4 32 12 5 30 5Z" fill="#ffeed6" ${st}/><path d="M17 30C19 22 23 17 28 16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);
  const lua = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -22C4 -10 15 -6 15 6A15 15 0 0 1 -15 6C-15 -2 -7 -4 -6 -12C-3 -10 0 -16 0 -22Z" fill="#ff8a2b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path transform="translate(${x} ${y}) scale(${k})" d="M0 0C4 5 8 7 6 12A6 6 0 0 1 -6 12C-7 7 -2 5 0 0Z" fill="#ffe45c"/>`;
  const denS = (k, big) => svg(130, 112, big ? 124 : 104, `<path d="M65 6V24" ${st}/><path d="M${65 - k * 14} 62C${65 - k * 12} 36 ${65 - k * 5} 24 65 24C${65 + k * 5} 24 ${65 + k * 12} 36 ${65 + k * 14} 62Z" fill="${big ? '#f0564a' : '#ffab4a'}" ${st}/>${range(1, k).map(i => lua(65 + (i - (k + 1) / 2) * 34, 90, .95)).join('')}`);
  const LICH = (px, n) => svg(80, 84, px, `<rect x="6" y="14" width="68" height="64" rx="9" fill="#fff" ${st}/><path d="M6 34V23A9 9 0 0 1 15 14H65A9 9 0 0 1 74 23V34Z" fill="#f0564a" ${st}/><path d="M24 6V20M56 6V20" ${st}/>${n ? `<text x="40" y="70" text-anchor="middle" font-size="36" font-weight="900" fill="${INK}">${n}</text>` : range(0, 6).map(i => `<circle cx="${19 + (i % 4) * 14}" cy="${i < 4 ? 47 : 64}" r="4.6" fill="#ffb03b"/>`).join('')}`);
  // nhiệt kế nằm ngang có 10 vạch. dich: vạch xanh lá (mức 1), không có thì chỉ tô vạch ấm
  const nhiet = (t, max, dich) => { const w = 30, W = max * w; return svg(W + 74, 92, (W + 74) * .82, `<circle cx="34" cy="54" r="27" fill="#ff5d4d" ${st}/><rect x="52" y="36" width="${W + 12}" height="36" rx="14" fill="#fff" ${st}/>${range(1, max).map(i => `<rect x="${58 + (i - 1) * w}" y="41" width="${w - 3}" height="26" rx="5" fill="${dich ? (i < dich ? '#9fd8ff' : i === dich ? '#63d13e' : '#ff9a8a') : i <= t ? '#ff8a3d' : '#f1e7d8'}"/>`).join('')}${dich ? `<path transform="translate(${t ? 58 + (t - .55) * w : 40} 0)" d="M0 38L-13 12H13Z" fill="${INK}"/><path transform="translate(${t ? 58 + (t - .55) * w : 40} 0)" d="M0 36V66" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : `<text x="34" y="66" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">${t}</text>`}`); };
  const MAT = k => svg(80, 92, 66, `<path d="M40 6C62 6 74 40 74 56A34 31 0 0 1 6 56C6 40 18 6 40 6Z" fill="${['#cfe9ff', '#ffeed6', '#ffb7a6'][k]}" ${st}/>${k === 1 ? `<path d="M22 50q6 -8 12 0M46 50q6 -8 12 0M30 62q10 10 20 0" fill="none" ${st}/>` : `<circle cx="28" cy="48" r="5" fill="${INK}"/><circle cx="52" cy="48" r="5" fill="${INK}"/>${k ? `<ellipse cx="40" cy="66" rx="7" ry="8" fill="#c9444f" ${st}/><path d="M66 18c5 8 8 11 8 16a8 8 0 0 1 -16 0c0 -5 3 -8 8 -16Z" fill="#4db8f5" stroke="${INK}" stroke-width="3"/>` : '<path d="M26 66l6 -6 6 6 6 -6 6 6" fill="none" stroke="#2b2140" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>'}`}`);

  // ---------- bạn Chấm lớn dần qua bốn chặng. b: 1 nòng nọc, 2 thêm hai chân sau, 3 đủ bốn chân và đuôi ngắn, 4 ếch con (cả bốn file dùng chung một dáng)
  const cham = b => p => {
    const c = ['', '#4b4468', '#4f5a5e', '#7d7a48', '#6ccf4e'][b], d = ['', '#5f5785', '#66757a', '#9c9a62', '#8be36a'][b], I = '#2b2140', y = b > 2 ? .72 : .62;
    p.ball(0, y, 0, .62, c, { seg: 14, sy: .86, sz: 1.08 }); p.ball(0, y - .12, .2, .46, ['', '#8d84b5', '#8d84b5', '#d9d3a0', '#f4ffd9'][b], { seg: 11, sy: .74 });
    if (b < 4) { const n = b === 3 ? 4 : 6; for (let i = 0; i < n; i++) p.ball(Math.sin(i * .8) * .12, y + i * .03, -.62 - i * .24, .3 - i * .035, c, { seg: 8, sy: 1.25, sz: .95 }); if (b < 3) for (const s of [-1, 1]) p.ball(-.12, y + .15 + s * .2, -1.75, .26, d, { seg: 7, sy: .7, sz: 1.3, rx: s * .5 }); }
    for (const s of [-1, 1]) {
      const ex = s * .3, ey = y + [0, .28, .28, .36, .56][b], ez = [0, .42, .42, .4, .22][b];
      if (b > 3) p.ball(ex, ey, ez - .06, .24, c, { seg: 9 }); p.ball(ex, ey, ez, .2, '#ffffff', { seg: 10 }); p.ball(ex * .95, ey, ez + .12, .125, I, { seg: 9 }); p.ball(ex * .95 + .05, ey + .06, ez + .22, .042, '#ffffff', { seg: 5 });
      p.ball(s * .42, y - .04, .46, .1, '#ff9fb2', { seg: 7, sz: .5 });
      if (b > 1) { p.ball(s * .56, .3, -.22, .23, d, { seg: 8, sy: .85, sz: 1.35 }); p.ball(s * .74, .09, .02, .16, d, { seg: 7, sy: .5, sz: 1.7 }); for (const k of [-1, 0, 1]) p.ball(s * .74 + k * .13, .06, .3, .075, d, { seg: 5 }); }
      if (b > 2) { p.ball(s * .48, .36, .42, .11, d, { seg: 7, sy: 2.1, rz: s * .25 }); for (const k of [-1, 0, 1]) p.ball(s * .55 + k * .1, .07, .56, .07, d, { seg: 5 }); }
    }
    for (let i = -4; i <= 4; i++) p.ball(i * .045, y - .1 + i * i * .0055, .672 - Math.abs(i) * .007, .036, '#a8434f', { seg: 5 });
    if (b === 4) for (const [x, z] of [[-.2, -.3], [.22, -.2], [0, -.5]]) p.ball(x, y + .47 - Math.abs(z) * .2, z, .1, '#4caf3a', { seg: 6, sy: .5 });
  };
  // chậu nước hồ có quai, Chấm ngồi trong (b = 0: chậu không). Đáy ở gốc, cao khoảng 1.9
  const chau = b => p => {
    p.cyl(0, 0, 0, .95, .72, '#a8e4ff', { r2: 1.18, seg: 20, top: '#dff6ff' }); p.ring(0, .76, 0, 1.17, .09, '#ffffff', { rx: Math.PI / 2, seg: 22 }); p.cyl(0, .7, 0, 1.14, .06, '#49b7e8', { seg: 20, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * 1.2, .62, 0, .15, '#ff8fab', { seg: 7 }); p.ball(s * .8, .78, -.45, .2, '#58b84c', { seg: 7, sy: .3 }); } p.ball(0, .34, 1.02, .16, '#ff8fab', { seg: 8, sz: .4 });
    if (b) p.at(0, .52, .08, 0, cham(b), .74);
  };
  // ---------- vật trong cảnh: tự vẽ, chân ở gốc, mặt hướng nam. be = true: bé con (đầu to, chân ngắn)
  const eyes = (p, x, y, z, r = .1) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 8, sy: 1.25, sz: .7 }); p.ball(s * x + r * .32, y + r * .5, z + r * .6, r * .38, '#ffffff', { seg: 5 }); } };
  const blush = (p, x, y, z, r = .1) => { for (const s of [-1, 1]) p.ball(s * x, y, z, r, '#ff9fb2', { seg: 6, sz: .45 }); };
  const smile = (p, y, z, w = .16) => { for (let i = -2; i <= 2; i++) p.ball(i * w / 2, y + i * i * w * .09, z - Math.abs(i) * .012, .03, '#a8434f', { seg: 5 }); };
  // con bốn chân. o: { c, m (mõm), foot, leg }
  const quad = (o, be) => p => {
    const L = be ? .42 : .72, r = be ? .43 : .64, by = L + r * .68, hy = be ? 1.26 : 1.95, hz = be ? .42 : .86, R = be ? .5 : .54;
    for (const x of [-1, 1]) for (const z of [-1, 1]) { p.cyl(x * r * .55, 0, z * r * .72 - .1, .15 * (be ? .85 : 1), L + .2, o.leg || o.c, { seg: 8 }); p.cyl(x * r * .55, 0, z * r * .72 - .08, .17 * (be ? .85 : 1), .15, o.foot || INK, { seg: 8 }); }
    p.ball(0, by, -.1, r, o.c, { seg: 13, sz: 1.42, sy: .95 }); if (o.m) p.ball(0, by - .12, -.05, r * .9, o.belly || '#fff6ea', { seg: 11, sz: 1.35, sy: .9 });
    p.cyl(0, by + r * .2, hz * .55, r * .5, hy - by - r * .3, o.c, { seg: 9, r2: r * .42, rx: .35 }); p.ball(0, hy, hz, R, o.c, { seg: 14, sy: .95 }); if (o.x) o.x(p, { L, r, by, hy, hz, R, be });
  };
  const COW = ({ c: '#fffaf3', foot: '#6b4a35', x(p, { by, r, hy, hz, R, be }) {
    p.ball(r * .55, by + r * .32, -.35, r * .62, '#8a5a40', { seg: 9, sz: 1.1 }); p.ball(-r * .6, by + r * .1, .1, r * .5, '#8a5a40', { seg: 9 }); p.ball(R * .45, hy + R * .28, hz + R * .22, R * .62, '#8a5a40', { seg: 10 });
    p.ball(0, hy - R * .42, hz + R * .55, R * .66, '#ffb7bd', { seg: 11, sy: .68, sz: .75 }); for (const s of [-1, 1]) { p.ball(s * R * .28, hy - R * .3, hz + R * 1, .05, '#c96b78', { seg: 5 }); p.ball(s * R * 1.12, hy + R * .22, hz - .05, R * .36, s > 0 ? '#8a5a40' : '#fffaf3', { seg: 8, sy: .6, sz: .5, rz: s * -.3 }); if (!be) p.cone(s * R * .55, hy + R * .78, hz, .11, .42, '#e6c488', { seg: 7, rz: -s * .4 }); else p.ball(s * R * .45, hy + R * .85, hz, .08, '#e6c488', { seg: 6 }); }
    eyes(p, R * .42, hy + R * .18, hz + R * .88, be ? .1 : .095); p.ball(0, by - r * .4, -.95 * r, .05, '#fff'); p.cyl(0, by - r * .1, -r * 1.45, .045, r * .95, '#fffaf3', { seg: 5, rx: -.45 }); p.ball(0, by - r * .15, -r * 1.42, .13, '#8a5a40', { seg: 7, sy: 1.5 });
    if (!be) { p.ball(0, .72, -.5, .27, '#ffb7bd', { seg: 8, sy: .7 }); p.ball(0, by + .2, hz + .1, .15, '#ffd23f', { seg: 8 }); } smile(p, hy - R * .66, hz + R * 1.02, .13);
  } });
  const CAT = c => ({ c, m: 1, foot: '#fff6ea', x(p, { by, r, hy, hz, R, be }) {
    const d = c === '#ffa54f' ? '#e07b2c' : '#7d86a0';
    for (const s of [-1, 1]) { p.cone(s * R * .6, hy + R * .55, hz - .04, R * .42, R * .85, c, { seg: 5, rz: -s * .25 }); p.cone(s * R * .6, hy + R * .58, hz + .07, R * .24, R * .6, '#ffb7c4', { seg: 5, rz: -s * .25 }); p.ball(s * R * .22, hy - R * .3, hz + R * .8, R * .32, '#fffaf0', { seg: 8, sy: .78 }); for (const y of [-.12, .02, .16]) p.box(s * R * .92, hy - R * .3 + y * .6, hz + R * .72, R * .85, .022, .022, INK, { rz: s * y * 1.4, flat: 1 }); }
    p.ball(0, hy - R * .1, hz + R * 1.02, .07, '#ff7f9a', { seg: 6 }); eyes(p, R * .42, hy + R * .15, hz + R * .86, be ? .12 : .1); blush(p, R * .68, hy - R * .22, hz + R * .66, .09);
    for (const x of [-.28, 0, .28]) p.ball(x * R, hy + R * .78, hz + R * .42, .055, d, { seg: 5, sz: 2.8, rx: -.6 }); for (let i = 0; i < 3; i++) p.ring(0, by, -r * .75 + i * r * .62, r * (.8 + (i === 1 ? .16 : i ? .1 : 0)), .05, d, { seg: 16 });
    for (let i = 0; i < 6; i++) p.ball(Math.sin(i * .7) * .16, by + r * .3 + i * r * .34, -r * 1.35 - Math.sin(i * .55) * .22, .13 - i * .008, i > 4 ? '#fff6ea' : i % 2 ? d : c, { seg: 7 });
  } });
  const PIG = { c: '#ffb0c2', foot: '#e07a98', x(p, { by, r, hy, hz, R, be }) {
    p.cyl(0, hy - R * .22, hz + R * .72, R * .42, R * .42, '#ff8fab', { seg: 12, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * R * .16, hy - R * .22, hz + R * 1.16, .055, '#b8496c', { seg: 6, sy: 1.4, sz: .5 }); p.cone(s * R * .62, hy + R * .55, hz + .05, R * .34, R * .7, '#ff8fab', { seg: 5, rz: -s * .5, rx: .5 }); }
    eyes(p, R * .46, hy + R * .2, hz + R * .82, be ? .11 : .095); blush(p, R * .75, hy - R * .25, hz + R * .6, .11); smile(p, hy - R * .68, hz + R * .78, .13);
    for (let i = 0; i < 8; i++) p.ball(Math.cos(i * 1.1) * .12, by + .12 + Math.sin(i * 1.1) * .12, -r * 1.42 - i * .035, .05, '#ff8fab', { seg: 5 });
  } };
  const SHEEP = { c: '#5b4a5e', leg: '#5b4a5e', foot: INK, x(p, { by, r, hy, hz, R, be }) {
    const w = '#fff8ee', n = be ? 11 : 16; p.ball(0, by + .05, -.1, r * 1.12, w, { seg: 12, sz: 1.4, sy: .95 }); for (let i = 0; i < n; i++) { const a = i * 2.4, u = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - u * u); p.ball(Math.cos(a) * q * r * .72, by + .06 + u * r * .62, -.1 + Math.sin(a) * q * r * 1.1, r * .52, i % 3 ? w : '#f1e6d6', { seg: 7 }); }
    for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * R * .5, hy + R * .72 + Math.abs(Math.sin(i * 1.7)) * .08, hz - .1 + Math.sin(i * .9) * R * .4, R * .36, w, { seg: 7 }); p.ball(0, hy - R * .3, hz + R * .5, R * .56, '#79657d', { seg: 9, sy: .8 });
    for (const s of [-1, 1]) { p.ball(s * R * 1.12, hy + R * .08, hz, R * .34, '#5b4a5e', { seg: 7, sy: .5, sz: .5, rz: -s * .5 }); p.ball(s * R * .42, hy + R * .2, hz + R * .78, .15, '#ffffff', { seg: 8, sz: .6 }); } eyes(p, R * .4, hy + R * .2, hz + R * .93, .085); blush(p, R * .66, hy - R * .15, hz + R * .72, .09); p.ball(0, hy - R * .12, hz + R * 1.02, .06, '#ff9fb2', { seg: 6 }); p.ball(0, by + .1, -r * 1.5, r * .3, w, { seg: 7 });
  } };
  const VOI = { c: '#9fb2ca', foot: '#dfe7f0', x(p, { by, r, hy, hz, R, be }) {
    for (const s of [-1, 1]) { p.ball(s * R * 1.35, hy, hz - .18, R * .98, '#9fb2ca', { seg: 11, sz: .2, ry: -s * .3 }); p.ball(s * R * 1.33, hy - .03, hz - .07, R * .7, '#ffc4d2', { seg: 9, sz: .2, ry: -s * .3 }); }
    for (let i = 0; i < 6; i++) p.ball(0, hy - R * .15 - i * R * .27, hz + R * .92 + (i > 3 ? (i - 3) * .12 : 0), R * (.3 - i * .022), i % 2 ? '#95a8c0' : '#9fb2ca', { seg: 8 }); eyes(p, R * .46, hy + R * .22, hz + R * .82, .1); blush(p, R * .7, hy - R * .15, hz + R * .66, .1); p.cyl(0, by - .2, -r * 1.45, .04, .5, '#8597ae', { seg: 5, rx: -.3 });
  } };
  const tho = be => p => {                                                          // thỏ ngồi, tai dài
    const c = be ? '#f3e3d3' : '#d9b99b', k = be ? .8 : 1.12; p.at(0, 0, 0, 0, () => {
      p.ball(0, .58, -.12, .56, c, { seg: 12, sz: 1.2 }); p.ball(0, .55, .22, .36, '#fff8ee', { seg: 10 }); p.ball(0, .55, -.85, .22, '#ffffff', { seg: 8 }); p.ball(0, 1.32, .22, .5, c, { seg: 13 });
      for (const s of [-1, 1]) { p.ball(s * .42, .42, -.2, .36, c, { seg: 9, sz: 1.2 }); p.ball(s * .36, .12, .32, .18, '#fff8ee', { seg: 7, sz: 1.7, sy: .7 }); p.ball(s * .2, 2.2, .08, .155, c, { seg: 9, sy: 3.6, rz: -s * .16 }); p.ball(s * .2, 2.18, .18, .09, '#ffb1c2', { seg: 8, sy: 4.4, sz: .7, rz: -s * .16 }); p.ball(s * .1, 1.17, .66, .13, '#fff8ee', { seg: 8 }); }
      eyes(p, .22, 1.42, .66, .1); blush(p, .36, 1.2, .56, .09); p.ball(0, 1.28, .75, .06, '#ff7f9a', { seg: 6 }); p.box(0, 1.03, .73, .1, .1, .03, '#ffffff');
    }, k);
  };
  const toes = (p, x, y, z, c, web) => { for (const s of [-1, 0, 1]) p.ball(x + s * .11, y, z + .12 - Math.abs(s) * .03, web ? .1 : .055, c, { seg: 5, sy: .45, sz: 2.1, ry: s * .35 }); if (web) p.ball(x, y, z + .1, .19, c, { seg: 7, sy: .25, sz: 1.1 }); };
  const hen = (c = '#fffaf0', d = '#efdcc2') => p => {                                // gà mẹ: mào đỏ, mỏ nhọn, đuôi xoè
    p.ball(0, .95, -.05, .68, c, { seg: 14, sy: .92, sz: 1.15 }); p.ball(0, 1.42, .38, .36, c, { seg: 10, sy: 1.5 }); p.ball(0, 1.92, .5, .37, c, { seg: 12 }); for (const x of [-.34, -.17, 0, .17, .34]) p.ball(x, 1.42 - Math.abs(x) * .5, -.9, .19, Math.abs(x) === .17 ? d : c, { seg: 7, sy: 2.4, rx: -.65, rz: -x * 1.2 });
    for (const s of [-1, 1]) { p.ball(s * .62, 1, -.05, .4, d, { seg: 9, sz: 1.35, sy: .85, rx: .25 }); p.ball(s * .68, .84, -.3, .24, d, { seg: 7, sz: 1.4 }); p.cyl(s * .25, .06, .02, .06, .36, '#ff9f43', { seg: 6 }); toes(p, s * .25, .06, .08, '#ff9f43'); }
    [[.46, 2.32, .17], [.64, 2.3, .15], [.28, 2.26, .14]].forEach(([z, y, r]) => p.ball(0, y, z, r, '#ef4444', { seg: 8, sy: 1.3, sz: .75 })); p.cone(0, 1.88, .82, .13, .36, '#ffac33', { seg: 8, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(s * .07, 1.66, .84, .1, '#ef4444', { seg: 7, sy: 1.5 }); eyes(p, .2, 2, .8, .085); blush(p, .28, 1.84, .74, .075);
  };
  const chick = p => {                                                               // gà con: tròn, vàng, mỏ nhọn bé xíu
    p.ball(0, .52, 0, .5, '#ffdb4d', { seg: 13 }); p.ball(0, .46, .16, .38, '#fff0a8', { seg: 10 }); p.ball(0, 1.16, .1, .43, '#ffdb4d', { seg: 13 }); for (const s of [-1, 1]) { p.ball(s * .48, .6, 0, .2, '#ffc933', { seg: 8, sy: 1.35, sz: 1.2, rz: s * .55 }); p.cyl(s * .18, .02, .08, .05, .14, '#ff9f43', { seg: 5 }); toes(p, s * .18, .05, .16, '#ff9f43'); } p.ball(0, .55, -.5, .15, '#ffc933', { seg: 6 });
    p.cone(0, 1.08, .47, .1, .26, '#ff9f43', { seg: 7, rx: PI / 2 }); eyes(p, .19, 1.24, .46, .09); blush(p, .3, 1.07, .4, .08); for (const s of [-1, 0, 1]) p.ball(s * .07, 1.62, .06, .05, '#ffc933', { seg: 5, sy: 2, rz: -s * .5 });
  };
  const bill = (p, y, z, k) => { p.ball(0, y, z, .24 * k, '#ff9a3c', { seg: 9, sy: .38, sz: 1.35 }); p.ball(0, y - .07 * k, z - .02, .2 * k, '#f07f22', { seg: 8, sy: .3, sz: 1.2 }); for (const s of [-1, 1]) p.ball(s * .08 * k, y + .07 * k, z + .02, .025, '#a8571a', { seg: 4 }); };
  const duck = p => {                                                                // vịt mẹ: trắng, mỏ dẹt, chân màng, nơ xanh
    p.ball(0, .82, -.12, .66, '#ffffff', { seg: 14, sy: .82, sz: 1.35 }); p.cone(0, .98, -.92, .32, .6, '#ffffff', { seg: 8, rx: -.95 }); p.cyl(0, 1.05, .42, .3, .75, '#ffffff', { seg: 10, r2: .24 }); p.ball(0, 1.95, .46, .42, '#ffffff', { seg: 13 }); p.ring(0, 1.42, .43, .28, .07, '#3fa9f5', { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) p.ball(s * .16, 1.4, .74, .12, '#3fa9f5', { seg: 7, sy: .8 });
    for (const s of [-1, 1]) { p.ball(s * .6, .92, -.15, .38, '#e6ebf5', { seg: 9, sz: 1.5, sy: .75, rx: .15 }); p.cyl(s * .28, .05, .02, .07, .3, '#ff9a3c', { seg: 6 }); toes(p, s * .28, .06, .12, '#ff9a3c', 1); } bill(p, 1.86, .94, 1.15); eyes(p, .2, 2.06, .82, .09); blush(p, .32, 1.86, .74, .08);
  };
  const duckling = p => {                                                            // vịt con: mình dài, mỏ dẹt to, chân màng
    p.ball(0, .48, -.12, .46, '#ffe163', { seg: 12, sy: .88, sz: 1.35 }); p.cone(0, .55, -.68, .2, .4, '#ffe163', { seg: 7, rx: -.9 }); p.ball(0, 1.14, .2, .41, '#ffe163', { seg: 12 }); p.ball(0, 1.42, .06, .27, '#b98a3a', { seg: 8, sy: .55, sz: 1.1 }); for (const s of [-1, 1]) { p.ball(s * .42, .54, -.15, .2, '#e8bf3a', { seg: 7, sz: 1.6 }); p.cyl(s * .2, .02, .06, .055, .16, '#ff9a3c', { seg: 5 }); toes(p, s * .2, .05, .14, '#ff9a3c', 1); } bill(p, 1.04, .66, 1.05); eyes(p, .2, 1.24, .53, .09); blush(p, .32, 1.06, .46, .075);
  };
  const turtle = p => {
    p.ball(0, .45, -.1, .78, '#4f9a4a', { seg: 14, sy: .72 }); p.cyl(0, .3, -.1, .86, .14, '#d9b95e', { seg: 18 }); p.ball(0, .93, -.1, .24, '#7fca62', { seg: 6, sy: .45 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .5, .8, -.1 + Math.sin(i * 1.047) * .5, .2, '#7fca62', { seg: 6, sy: .5 });
    for (const x of [-1, 1]) for (const z of [-1, 1]) p.ball(x * .62, .16, -.08 + z * .5, .2, '#a8dc7a', { seg: 7, sy: .75, sz: 1.3 }); p.ball(0, .72, .88, .36, '#a8dc7a', { seg: 11 }); p.cyl(0, .4, .5, .17, .35, '#a8dc7a', { seg: 7, rx: .7 }); eyes(p, .17, .8, 1.18, .08); blush(p, .26, .64, 1.1, .07); smile(p, .58, 1.21, .1); p.cone(0, .24, -.95, .1, .3, '#a8dc7a', { seg: 5, rx: -PI / 2 });
  };
  const fish = p => { p.disc(0, 0, 1.15, '#7ed3f7', .06); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * 1, .08, Math.sin(i * .9) * 1, .13, '#dff6ff', { seg: 5 }); p.at(0, .95, 0, PI / 2 - .6, () => {                      // cá nhảy khỏi mặt nước, nhìn nghiêng
    p.ball(0, 0, 0, .52, '#ff8a4c', { seg: 13, sz: 1.45, sy: 1.05 }); for (const z of [.18, -.32]) p.ring(0, 0, z, .53 - Math.abs(z) * .1, .075, '#ffffff', { seg: 16 }); for (const s of [-1, 1]) { p.ball(0, s * .28, -.95, .32, '#ffb347', { seg: 8, sy: 1.2, sz: .8, rx: s * .6 }); p.ball(s * .5, -.12, .1, .2, '#ffb347', { seg: 7, sy: .8, sz: 1.2 }); p.ball(s * .38, .14, .48, .13, '#ffffff', { seg: 8 }); p.ball(s * .44, .15, .53, .08, INK, { seg: 7 }); } p.ball(0, .55, -.05, .3, '#ffb347', { seg: 7, sz: 1.3, sy: .7 }); p.ball(0, -.1, .76, .09, '#e0592a', { seg: 6 }); }); };
  const dolphin = p => { p.disc(0, 0, 1.3, '#49b7e8', .06); for (let i = 0; i < 10; i++) p.ball(Math.cos(i * .63) * 1.05, .1 + (i % 2) * .12, Math.sin(i * .63) * 1.05, .19, '#e6f8ff', { seg: 6 }); p.at(0, 0, 0, PI / 2 - .5, () => {      // cá heo nhảy cong
    const n = 11; for (let i = 0; i < n; i++) { const a = -1.35 + i * .185, y = .42 + Math.cos(a) * 1.35, z = Math.sin(a) * 1.35, r = [.13, .19, .26, .33, .39, .43, .46, .47, .47, .45, .42][i]; p.ball(0, y, z, r, '#5a9fd6', { seg: 11, sz: 1.05 }); p.ball(0, y - .1, z + .04, r * .88, '#e8f5ff', { seg: 9 }); }
    p.ball(0, 1.42, 1.2, .16, '#5a9fd6', { seg: 8, sz: 2.1, rx: .2 }); p.ball(0, 2.22, -.1, .24, '#4888bd', { seg: 7, sy: 1.5, sz: .9, rx: -.6 }); for (const s of [-1, 1]) { p.ball(s * .3, .6, -1.42, .3, '#4888bd', { seg: 8, sy: .35, sz: .8, ry: s * .6 }); p.ball(s * .46, 1.2, .35, .22, '#4888bd', { seg: 7, sy: .5, sz: 1.5, rz: s * -.7 }); p.ball(s * .36, 1.68, .92, .085, INK, { seg: 7 }); p.ball(s * .41, 1.72, .95, .032, '#ffffff', { seg: 4 }); p.ball(s * .39, 1.5, .92, .075, '#ff9fb2', { seg: 5 }); } }); };
  const bat = p => { p.at(0, .55, 0, 0, () => {                                        // dơi xoè cánh
    p.ball(0, .75, 0, .42, '#7b5aa6', { seg: 11, sy: 1.15 }); p.ball(0, .7, .22, .28, '#cdb4ee', { seg: 9 }); p.ball(0, 1.42, .08, .44, '#7b5aa6', { seg: 12 }); for (const s of [-1, 1]) { p.cone(s * .28, 1.68, .04, .22, .6, '#7b5aa6', { seg: 6, rz: -s * .25 }); p.cone(s * .28, 1.7, .13, .12, .42, '#ffb1c2', { seg: 6, rz: -s * .25 }); for (let i = 0; i < 3; i++) p.ball(s * (.62 + i * .38), 1 - i * .02, -.05, .44 - i * .06, i % 2 ? '#6a4a94' : '#7350a0', { seg: 9, sz: .16, sy: 1.15 - i * .14 }); p.ball(s * .85, 1.32, 0, .5, '#59407f', { seg: 7, sy: .1, sz: .14, rz: s * .12 }); p.cone(s * .1, 1.17, .47, .04, .13, '#ffffff', { seg: 4, rx: PI }); p.ball(s * .15, .24, .05, .1, '#59407f', { seg: 6 }); } eyes(p, .18, 1.5, .46, .1); blush(p, .3, 1.32, .4, .08); p.ball(0, 1.36, .51, .07, '#3f2c60', { seg: 6 }); }); };
  const penguin = p => { p.ball(0, .85, 0, .66, '#34405e', { seg: 13, sy: 1.25 }); p.ball(0, .78, .2, .52, '#ffffff', { seg: 12, sy: 1.28 }); p.ball(0, 1.72, .04, .46, '#34405e', { seg: 13 }); for (const s of [-1, 1]) { p.ball(s * .17, 1.7, .25, .27, '#ffffff', { seg: 9 }); p.ball(s * .68, .92, .02, .18, '#34405e', { seg: 8, sy: 2.6, rz: s * .4 }); p.ball(s * .26, .07, .3, .2, '#ffa53c', { seg: 7, sy: .4, sz: 1.4 }); } p.cone(0, 1.6, .47, .12, .28, '#ffa53c', { seg: 7, rx: PI / 2 }); eyes(p, .18, 1.78, .49, .085); blush(p, .34, 1.58, .4, .08); };
  // bướm: hai cánh vỗ. c: màu cánh. fly: có phần cử động
  const wing = (p, s, c, d) => { p.ball(s * .72, .42, 0, .68, INK, { seg: 11, sz: .07, sy: .92, rz: s * .35 }); p.ball(s * .72, .42, .02, .6, c, { seg: 11, sz: .1, sy: .92, rz: s * .35 }); p.ball(s * .55, -.42, 0, .47, INK, { seg: 10, sz: .07, sy: 1.05, rz: -s * .4 }); p.ball(s * .55, -.42, .02, .4, d, { seg: 10, sz: .1, sy: 1.05, rz: -s * .4 }); for (const [x, y, r] of [[.92, .62, .17], [.6, .3, .13], [.62, -.5, .13]]) p.ball(s * x, y, .07, r, '#fff7d6', { seg: 7, sz: .25 }); p.ball(s * 1.12, .3, .07, .08, '#ffffff', { seg: 5, sz: .3 }); };
  const bodyB = p => { p.ball(0, 0, 0, .15, '#5b4a7a', { seg: 8, sy: 4 }); p.ball(0, .72, .06, .27, '#6d5a90', { seg: 11 }); eyes(p, .11, .78, .28, .07); blush(p, .18, .66, .26, .05); smile(p, .63, .32, .07); for (const s of [-1, 1]) { p.cyl(s * .1, .92, .05, .025, .4, INK, { seg: 5, rz: -s * .45 }); p.ball(s * .29, 1.3, .05, .07, '#ffd23f', { seg: 6 }); } };
  const butter = (c = '#ff8f3f', d = '#ffd23f', fly) => p => { const y = fly ? 0 : 1.15; if (!fly) { p.at(0, y, 0, 0, () => { bodyB(p); wing(p, -1, c, d); wing(p, 1, c, d); }); return; } bodyB(p); for (const s of [-1, 1]) p.part(0, 0, 0, q => wing(q, s, c, d), (g, t) => { g.rotation.y = s * (.15 + Math.sin(t * 11) * .75); }); };
  const leaf3 = (p, x, y, z, s = 1, ry = 0, c = '#5cc54a') => p.at(x, y, z, ry, () => { p.ball(0, 0, 0, .95, c, { seg: 12, sy: .08, sz: .6 }); p.box(0, .06, 0, 1.75, .04, .06, '#3f9a3a'); for (const k of [-.45, 0, .45]) for (const q of [-1, 1]) p.box(k + .1, .05, q * .22, .42, .04, .045, '#3f9a3a', { ry: q * .8 }); p.cyl(.9, 0, 0, .06, .35, '#3f9a3a', { seg: 5, rz: -PI / 2 }); }, s);
  const worm = (k = 1, onLeaf = true) => p => {                                       // sâu bướm: khúc xanh, chân bé xíu, râu cam. nằm ngang, mặt quay ra ngoài
    if (onLeaf) { leaf3(p, -.15, .1, 0, 1.5, .1); } const n = 6; p.at(0, .1, 0, 0, () => {
      for (let i = 0; i < n; i++) { const x = -.95 + i * .32, y = .34 + [0, .06, .24, .3, .14, 0][i]; p.ball(x, y, 0, .32, i % 2 ? '#a6e05a' : '#7fcb45', { seg: 10 }); p.ball(x, y + .3, .02, .07, '#ffd23f', { seg: 5 }); for (const s of [-1, 1]) if (i !== 2 && i !== 3) p.ball(x, y - .3, s * .16, .075, '#ff9f43', { seg: 5 }); }
      p.ball(1.02, .62, .1, .42, '#8fd64f', { seg: 13 }); p.at(1.02, .62, .1, .45, () => { eyes(p, .16, .08, .37, .095); blush(p, .27, -.08, .3, .08); smile(p, -.13, .4, .1); for (const s of [-1, 1]) { p.cyl(s * .14, .34, 0, .035, .3, '#5a9a30', { seg: 5, rz: -s * .3 }); p.ball(s * .24, .66, 0, .08, '#ff9f43', { seg: 6 }); } }); }, k); };
  const pupa = p => {                                                                // cái nhộng, gốc ở cành treo phía trên
    p.cyl(0, -.22, 0, .05, .24, '#8a5a34', { seg: 5 }); for (let i = 0; i < 7; i++) p.ball(0, -.38 - i * .2, 0, [.2, .3, .38, .41, .38, .29, .17][i], i % 2 ? '#a3d977' : '#8ccb62', { seg: 11, sy: .75 }); for (const s of [-1, 1]) { p.ball(s * .16, -1, .25, .22, '#c5ec9a', { seg: 8, sy: 2, sz: .7, rz: s * .22 }); p.ball(s * .18, -.52, .28, .05, '#ffd23f', { seg: 5 }); } for (let i = -2; i <= 2; i++) p.ball(i * .13, -.62, .37 - Math.abs(i) * .035, .045, '#ffd23f', { seg: 5 }); };
  const hang = p => { p.cyl(-1.1, 0, 0, .13, 2.75, '#8a5a34', { seg: 7 }); p.cyl(-1.25, 2.5, 0, .1, 1.95, '#8a5a34', { seg: 7, rz: -PI / 2 + .08 }); leaf3(p, .75, 2.72, .1, .42, -.4); leaf3(p, -1.1, 2.85, 0, .45, 2.4, '#6cc95a'); p.at(0, 2.5, .05, 0, pupa, 1.15); };     // nhộng treo cành cho bệ
  // chiếc lá to dựng đứng, trên mặt lá có trứng bướm hoặc bé sâu tí hon
  const laDung = p => { const T = p.T, s = new T.Shape(); s.moveTo(0, -1.25); s.bezierCurveTo(1.5, -.9, 1.45, .6, 0, 1.55); s.bezierCurveTo(-1.45, .6, -1.5, -.9, 0, -1.25); p.raw(new T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: false, curveSegments: 10 }), 0, 1.6, -.2, 1, 1, 1, '#4fb944', { top: '#8fe068' }); p.box(0, .4, -.1, .09, 2.5, .1, '#2f8a34'); for (const y of [.75, 1.25, 1.75]) for (const q of [-1, 1]) p.box(q * .4, y + .12, -.08, .72, .06, .06, '#2f8a34', { rz: q * .5 }); p.cyl(0, 0, -.12, .1, .5, '#2f8a34', { seg: 6 }); };
  const eggsLeaf = p => { laDung(p); for (const [x, y] of [[-.42, 1.72], [0, 1.85], [.42, 1.7], [-.22, 1.38], [.22, 1.36], [0, 1.02], [-.5, 1.12]]) { p.ball(x, y, .06, .21, '#fffbe6', { seg: 9, sy: 1.25 }); p.ball(x - .06, y + .1, .24, .05, '#ffffff', { seg: 4 }); } };
  const egg = (c = '#ffeed6', k = 1, spot) => p => { p.ball(0, .52 * k, 0, .4 * k, c, { seg: 13, sy: 1.3 }); p.ball(-.13 * k, .72 * k, .28 * k, .08 * k, '#ffffff', { seg: 6, sy: 1.5, sz: .5 }); if (spot) for (let i = 0; i < 7; i++) { const a = i * 2.4, y = (i - 3) * .125, q = .385 * Math.sqrt(1 - (y / .52) ** 2); p.ball(Math.cos(a) * q * k, (.52 + y) * k, Math.sin(a) * q * k, .05 * k, spot, { seg: 6 }); } };
  const nest = (r = 1.5) => p => { p.cyl(0, .02, 0, r * .95, .2, '#d9a441', { seg: 18 }); for (let k = 0; k < 3; k++) p.ring(0, .2 + k * .15, 0, r * (.92 + k * .05), .16, ['#e0b144', '#f5cf62', '#e9bb4e'][k], { rx: PI / 2, seg: 20 }); for (let i = 0; i < 22; i++) { const a = i * PI / 11; p.cyl(Math.cos(a) * r, .28 + (i % 3) * .12, Math.sin(a) * r, .035, .62, i % 2 ? '#f9dc82' : '#c98f35', { seg: 4, rz: 1.2 + (i % 2) * .5, ry: -a + PI / 2 + (i % 3) * .3 }); } };
  const crack = p => { p.at(0, 0, 0, 0, nest(.95)); p.cyl(0, .22, 0, .42, .4, '#ffeed6', { seg: 12, r2: .56 }); for (let i = 0; i < 9; i++) p.cone(Math.cos(i * .698) * .5, .6, Math.sin(i * .698) * .5, .16, .26, '#ffeed6', { seg: 4 }); p.at(0, .35, 0, 0, chick, .82); p.at(0, 1.62, .06, 0, () => { p.ball(0, .05, 0, .33, '#ffeed6', { seg: 11, sy: .7 }); for (let i = 0; i < 7; i++) p.cone(Math.cos(i * .9) * .27, .02, Math.sin(i * .9) * .27, .09, .16, '#ffeed6', { seg: 4, rx: PI }); }); };
  const eggNest = n => p => { p.at(0, 0, 0, 0, nest(.95)); for (let i = 0; i < n; i++) p.at(n > 1 ? Math.cos(i * 2.09 + .5) * .36 : 0, .2, n > 1 ? Math.sin(i * 2.09 + .5) * .32 : 0, 0, egg(), n > 1 ? .9 : 1.35); };
  const cradle = p => { for (const s of [-1, 1]) { p.ring(s * .85, .55, 0, .55, .09, '#c98a4b', { ry: PI / 2, seg: 16 }); } p.soft(0, .3, 0, 1.75, .62, 1.05, '#8fd3ff', { b: .16 }); p.soft(0, .78, .02, 1.55, .22, .88, '#ffffff', { b: .1 }); p.ball(-.42, 1.18, .05, .36, '#ffd9ec', { seg: 11 }); for (const s of [-1, 1]) p.ball(-.42 + s * .27, 1.46, 0, .13, '#ffd9ec', { seg: 7 }); for (const s of [-1, 1]) p.box(-.42 + s * .14, 1.2, .39, .12, .03, .03, INK, { rz: s * .2 }); p.ball(-.42, 1.1, .4, .05, '#ff7f9a', { seg: 5 }); p.soft(.35, .82, .02, .95, .42, .92, '#ff9fc4', { b: .16 }); for (const [x, z] of [[.1, .2], [.45, -.1], [.6, .3]]) p.ball(x, 1.24, z, .08, '#ffffff', { seg: 5, sy: .4 }); };
  const thung = p => { p.cyl(0, .1, 0, 1.08, 1.15, '#d99a5b', { seg: 18, r2: .82 }); p.cyl(0, 1.22, 0, .86, .1, '#b8773a', { seg: 18, r2: .8 }); for (const y of [.14, .45, .76, 1.06]) p.ring(0, y, 0, 1.09 - y * .22, .07, y === .45 || y === 1.06 ? '#f0bd7a' : '#b8773a', { rx: PI / 2, seg: 20 }); for (let i = 0; i < 12; i++) p.box(Math.cos(i * .524) * 1.02, .12, Math.sin(i * .524) * 1.02, .08, 1.1, .08, '#c4843f', { rz: Math.cos(i * .524) * .22, rx: -Math.sin(i * .524) * .22 }); };
  // lá bị gặm: hình phẳng dựng đứng, có lỗ và vết cắn
  const bite = p => {
    const T = p.T, s = new T.Shape(); s.moveTo(0, -1.4); s.bezierCurveTo(1.1, -.9, 1.5, -.3, 1.25, .1); s.absarc(1.02, .42, .4, -.95, 2.3, true); s.bezierCurveTo(.72, 1.1, .4, 1.5, 0, 1.9); s.bezierCurveTo(-.5, 1.5, -.85, 1.15, -1.02, .75); s.absarc(-1.05, .32, .4, 1.4, -1.5, true); s.bezierCurveTo(-1.3, -.5, -.9, -1.05, 0, -1.4);
    for (const [x, y, r] of [[.42, -.45, .26], [-.42, .6, .22], [-.4, -.55, .2]]) { const h = new T.Path(); h.absarc(x, y, r, 0, PI * 2, true); s.holes.push(h); }
    p.raw(new T.ExtrudeGeometry(s, { depth: .14, bevelEnabled: false, curveSegments: 8 }), 0, 1.75, -.07, 1, 1, 1, '#4fb944', { top: '#8fe068' }); p.box(0, .35, 0, .1, 2.8, .2, '#2f8a34'); p.cyl(0, 0, 0, .09, .5, '#2f8a34', { seg: 6 }); for (let i = 0; i < 4; i++) p.ball(-.6 + i * .42, .08, .4 + (i % 2) * .3, .1, '#8fe068', { seg: 5, sy: .4 });
  };
  const heat = (big, on = 1) => p => { const H = big ? 3.3 : 2.5, k = big ? 1.35 : .95, c = big ? '#e8554d' : '#ff9f43'; p.cyl(0, 0, 0, .4, .14, '#5b6478', { seg: 12 }); p.cyl(0, .1, 0, .08, H, '#5b6478', { seg: 6 }); p.box(.45, H, 0, 1, .09, .09, '#5b6478'); p.at(.95, H - .5 * k, 0, 0, () => { p.cyl(0, 0, 0, .55, .55, c, { seg: 14, r2: .2 }); p.ball(0, .02, 0, .3, on ? '#fff3a0' : '#b9b4a8', { seg: 9 }); if (on) for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.05) * .42, -.42 - (i % 2) * .22, Math.sin(i * 1.05) * .42, .075, '#ffd23f', { seg: 5, sy: 2.4 }); }, k); };
  const turn = (b, ry, k = 1) => p => p.at(0, 0, 0, ry, b, k), CATC = CAT('#ffa54f');
  const ME = { ga: turn(hen(), .3), vit: turn(duck, .35), bo: turn(quad(COW), .55), cuu: turn(quad(SHEEP), .55), meo: turn(quad(CATC), .55), tho: turn(tho(), .35), buom: butter() };
  const CON = { ga: turn(chick, .2), vit: turn(duckling, .3), bo: turn(quad(COW, 1), .5), cuu: turn(quad(SHEEP, 1), .5), meo: turn(quad(CATC, 1), .5), tho: turn(tho(1), .3), buom: worm(.8), rua: turn(turtle, .4, .85) };
  const VAT = { ...ME, ca: turn(fish, 0, .95), rua: turn(turtle, .5), canhcut: turn(penguin, .25), voi: turn(quad(VOI), .5), doi: bat, caheo: turn(dolphin, 0, .85) };
  const BUOC = { trung: eggNest(1), nut: crack, con: turn(chick, .25, 1.15), lon: turn(hen(), .35), btrung: eggsLeaf, be: p => { laDung(p); p.at(-.05, 1.15, .22, 0, worm(.56, false)); }, sau: worm(1), nhong: p => p.at(.5, 0, 0, 0, hang, .92), buom: turn(butter(), 0, .92) };
  const MAU = [['#ff8f3f', '#ffd23f'], ['#5cb8ff', '#b7e4ff'], ['#ff7ab0', '#ffd0e4'], ['#a57bff', '#dcc8ff'], ['#ffd23f', '#fff0a0'], ['#5fd0a0', '#c5f5dc']];

  async function steps(m, lv) {
    const F = C.blocks.farm, fx = F.x, fz = F.z, K = C.blocks.camp, cx = K.x, cz = K.z, L1 = lv === 1, P = C.player, W = C.W;
    const em = (x, z) => { C.pal.spot = { x, z }; }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); };
    const grow = async (build, x, y, z, ms = 700, o) => { const p = m.prop(build, x, y, z, o), k = (o && o.s) || 1; await m.tween(ms, u => p.g.scale.setScalar(k * (.08 + .92 * u))); return p; };
    const hop = (p, n = 2, h = .7) => (async () => { for (let i = 0; i < n; i++) await p.move(p.x, p.y0 - .14, p.z, 320, h); })().catch(() => {});
    const padOf = o => W.pads.find(s => s.o === o || (o.id && s.o.id === o.id)), held = (b, k = 1) => p => p.at(0, 0, 0, PI - .15, b, k);      // đồ đội trên đầu quay mặt về phía máy quay khi bé đi lên
    const nx = fx, nz = fz + 1, SLOT = [[-8.4, .3], [-5.6, -.3], [5.4, .1], [8.1, .5]], home = [];
    // một nhà: mẹ và con đứng ở mép sân, ở lại tới cuối truyện
    const family = async (k, i) => { const [x, z] = SLOT[i], a = await grow(ME[k], fx + x, 0, fz + z, 500, { s: .95 }), b = await grow(CON[k], fx + x + (k === 'buom' ? .3 : 1.3), 0, fz + z + 1.25, 350, { s: .85, sr: .7 }); a.k = b.k = k; home.push(a, b); hop(b, 3); return { a, b, k }; };

    // ---------- mở đầu: Chấm tới phụ, các bé chạy lung tung
    hold(); const px = fx + 11.4, pz = fz + .5; let pail = m.prop(chau(2), px, 0, pz, { ry: -.35, sr: 1.2 });
    m.shot({ x: px - .6, z: pz + .3, y: 1.2, yaw: -.1, dist: 7.5, pitch: .3 }); const phu = m.say(T.phu, 'cham'); phu.catch(() => {}); hop(pail, 3, .5); await phu;
    const kids = L1 ? some(['ga', 'vit', 'bo', 'cuu', 'meo', 'tho'], 3) : lv === 2 ? ['buom', ...pick([['ga', 'vit'], ['bo', 'cuu'], ['meo', 'tho']])] : [];
    { const l = some(['ga', 'vit', 'bo', 'cuu', 'meo', 'tho'], 5), run = l.map((k, i) => m.prop(CON[k], fx - 6 + i * 3, 0, fz + 2 + (i % 2) * 3, { sr: .7 })); m.shot({ x: fx, z: fz + 3.4, y: 1.2, yaw: 0, dist: 15, pitch: .34 }); const s = m.say(T.loan); s.catch(() => {}); await Promise.all(run.map(async (r, i) => { for (let j = 0; j < 4; j++) { r.g.rotation.y = rnd(5) - 2; await r.move(fx - 7 + rnd(15), 0, fz + 1.5 + rnd(5), 520 + i * 40, .5); } })); await s; run.forEach(r => r.remove()); }
    free();

    // 1. BÉ NÀO, MẸ NẤY (mức 3: tìm những bé đứng nhầm mẹ)
    if (lv < 3) {
      let last = null; const items = kids.map(k => ({ bin: k, k, build: held(CON[k]) }));
      await m.sort({ key: 'me-con-' + kids.slice().sort().join('-'), label: 'Ghép con với mẹ: ' + kids.map(k => ({ ga: 'gà', vit: 'vịt', bo: 'bò', cuu: 'cừu', meo: 'mèo', tho: 'thỏ', buom: 'sâu và bướm' })[k]).join(', '), bins: kids.map(k => ({ id: k, build: p => p.at(-.25, 0, -.45, 0, ME[k], 1.05) })), items, reask: [],
        ask: [T.tim, T.ve], explain: (it, b) => [NHA[b.id].me, NHA[it.k].goi], brief: it => { last = it; return NHA[it.k].dap; },
        placed: async it => { const s = padOf({ id: it.bin }), b = m.prop(CON[it.k], P.x, 2.4, P.z, { s: .9, shadow: false }); await b.move(s.x + 1.05, .1, s.z + .75, 500, 1.2); s.pad.g.add(b.g); b.g.position.set(1.05, .12, .75); if (last !== it) await m.say(NHA[it.k].dap); }, after: T.duMe });
      hold(); m.shot({ x: fx - .5, z: fz + 1.6, y: 1.4, yaw: 0, dist: 17, pitch: .32 }); await Promise.all(kids.map((k, i) => family(k, k === 'buom' ? 0 : L1 ? [1, 2, 3][i] : i + 1)));
    } else {
      const [a, b] = pick([['ga', 'vit'], ['bo', 'cuu'], ['meo', 'tho']]), ok = ['buom', ...some(['ga', 'vit', 'bo', 'cuu', 'meo', 'tho'].filter(k => k !== a && k !== b), 2)], pair = (me, con) => p => { p.at(-.5, 0, -.3, 0, ME[me], .95); p.at(con === 'buom' ? .3 : .95, 0, .95, 0, CON[con], .85); };
      await m.collect({ key: `nham-${a}-${b}`, label: 'Tìm bé đứng nhầm mẹ: ' + { ga: 'gà và vịt', bo: 'bò và cừu', meo: 'mèo và thỏ' }[a], spots: [[-8.6, 3.2], [0, 2.4], [8.4, 3.2], [-5, 8], [5, 8]].map(([x, z]) => ({ x: fx + x, z: fz + z })), items: [{ ok: true, build: pair(a, b) }, { ok: true, build: pair(b, a) }, ...ok.map(k => ({ ok: false, k, build: pair(k, k) }))].map(o => ({ y: 3.6, ...o })),
        ask: [T.nham, T.nhamB], explain: o => NHA[o.k].dap, brief: T.khac, found: T.nhamOk });
      hold(); m.shot({ x: fx - .5, z: fz + 1.6, y: 1.4, yaw: 0, dist: 17, pitch: .32 }); await Promise.all([m.say(T.duMe), family('buom', 0), family(a, 1), family(b, 2)]);
    }
    // bé sâu ngồi trên đống lá, ăn suốt ngày
    let sau = null; if (L1) { m.shot({ x: fx - 8.2, z: fz + 1.2, y: 1, yaw: 0, dist: 8, pitch: .34 }); sau = await grow(worm(1.05), fx - 8.4, 0, fz + 1, 500); hop(sau, 3, .4); await m.say(T.sau); }

    // 2. TRỨNG LĂN LUNG TUNG: đếm trứng về ổ
    const dep = [], ne = [], eggAt = i => { const a = i * 2 * PI / 8 + .3; return i < 8 ? [nx + Math.cos(a) * .98, .2, nz + Math.sin(a) * .9] : [nx + (i - 8.5) * .8, .72, nz - .15]; }, put = (i, x, y, z) => { const e = m.prop(egg('#ffeed6', .92), x, y, z, { shadow: false }); ne.push(e); return e.move(...eggAt(i), 480, 1.4); };
    let big;
    {
      hold(); m.shot({ x: nx, z: nz + 1.4, y: 1, yaw: 0, dist: 13, pitch: .42 }); const o0 = await grow(nest(1.5), nx, 0, nz, 500, { sr: 1.7 }); dep.push(o0); const a = L1 ? 0 : lv === 2 ? pick([4, 5]) : pick([3, 4]), d = a === 4 ? 1 : pick([1, 2]), n = L1 ? pick([5, 6]) : lv === 2 ? pick([2, 3]) : a + a + d, hens = [], tag = [], an = home.filter(h => h.k === 'ga'); let daVi = false;
      if (lv === 2) for (let i = 0; i < a; i++) await put(i, ...eggAt(i));
      if (lv === 3) { an.forEach(h => { h.g.visible = false; }); hens.push(await grow(turn(hen(), .4), nx - 2.7, 0, nz - .4, 350), await grow(turn(hen('#c98a55', '#a86c3c'), -.4), nx + 2.7, 0, nz - .4, 350)); tag.push(m.label(`<div class="CT-c item" style="flex-direction:row">${EGG(36)}<b style="font-size:44px">${a}</b></div>`, { x: nx - 2.7, y: 3.1, z: nz - .4 }, { far: 300, ref: 20, max: .8 }), m.label(`<div class="CT-c item" style="flex-direction:row">${EGG(36)}<b style="font-size:44px">?</b></div>`, { x: nx + 2.7, y: 3.1, z: nz - .4 }, { far: 300, ref: 20, max: .8 })); }
      const lan = range(0, 4).map(i => m.prop(egg(), nx - 1 + i * .5, .3, nz, { shadow: false })), s = m.say(T.gio); s.catch(() => {}); await Promise.all(lan.map((e, i) => Promise.all([e.move(fx - 9 + i * 4.5, 0, fz + 6 + (i % 2) * 2, 1100, .8), m.tween(1100, u => { e.g.rotation.z = -u * 9; })]))); await s; lan.forEach(e => e.remove()); free();
      await m.count({ key: L1 ? 'trung-' + n : lv === 2 ? `trung-${a}-them-${n}` : `trung-${a}-hon-${d}`, label: L1 ? `Nhặt đủ ${n} quả trứng` : lv === 2 ? `${a} + ? = ${a + n}` : `${a} và nhiều hơn ${d}: ${a} + ${a + d}`, n, spread: L1 ? n + 3 : n + 2, item: { icon: EGG(34), build: p => { p.at(0, 0, 0, 0, egg('#ffeed6', 1.15)); } },
        ask: L1 ? S.nhat(n) : lv === 2 ? [S.du(a + n), S.co(a)] : [S.hai(a, d), T.haiMe], explain: g => (lv < 3 ? S.lay(g) : [S.lay(g), S.nau(a + d)]), brief: () => { if (L1) return T.demTung; daVi = true; return S.vi(a, lv === 2 ? n : a + d); },
        after: async () => { m.shot({ x: nx, z: nz + 1.6, y: 1, yaw: 0, dist: 12, pitch: .42 }); for (let i = 0; i < n; i++) { G.sfx('pop'); await put(ne.length, P.x, 2.5, P.z); } if (!L1 && !daVi) await m.say(S.vi(a, lv === 2 ? n : a + d)); } });
      an.forEach(h => { h.g.visible = true; }); hens.forEach(h => h.remove()); tag.forEach(l => l.remove());
      hold(); m.shot({ x: nx, z: nz + 1.2, y: 1.2, yaw: 0, dist: 10, pitch: .36 }); big = m.prop(egg('#bfe3ea', 1.5, '#5f9db0'), nx + 6, 0, nz + 2.4, { sr: .7 }); await Promise.all([big.move(nx + 1.9, 0, nz + 1.5, 1000), m.tween(1000, u => { big.g.rotation.z = u * 2 * PI; })]); big.g.rotation.z = 0; await m.say(T.to); hop(big, 1, .3); await big.move(nx, .3, nz, 500, 1.3); await m.say(T.khongLo, 'cham'); free();
    }

    // 3. ĐẺ TRỨNG HAY ĐẺ CON (mức 2, 3)
    if (!L1) {
      const ks = lv === 2 ? [...some(['ga', 'ca', 'rua', 'buom'], 2), ...some(['bo', 'voi', 'doi'], 2)] : [...some(['canhcut', 'rua', 'ca', 'buom'], 2), 'doi', 'caheo'], seen = [0, 0]; let last = null; ne.forEach(e => { e.g.visible = true; });
      await m.sort({ key: 'de-' + ks.slice().sort().join('-'), label: 'Đẻ trứng hay đẻ con: ' + ks.map(k => ({ ga: 'gà', ca: 'cá', rua: 'rùa', canhcut: 'cánh cụt', buom: 'bướm', bo: 'bò', tho: 'thỏ', voi: 'voi', doi: 'dơi', caheo: 'cá heo' })[k]).join(', '), gap: 9, reask: [],
        bins: [{ id: 1, build: p => p.at(0, 0, -.2, 0, eggNest(3), 1.1), color: '#ffd97a' }, { id: 0, build: p => p.at(0, .1, -.1, 0, cradle, 1.05), color: '#cdb4ff' }], items: ks.map(k => ({ bin: DE[k][0], k, build: held(VAT[k], .9) })),
        ask: [T.dTrung, T.dCon], explain: it => (it.bin ? T.khongBu : T.bu), brief: it => { last = it; return DE[it.k][1]; },
        placed: async it => { const s = W.pads.find(q => q.o.id === it.bin && !q.off), dx = (seen[it.bin]++ ? 1 : -1) * 2.35, b = m.prop(VAT[it.k], P.x, 2.4, P.z, { s: .72, shadow: false }); await b.move(s.x + dx, 0, s.z - .2, 500, 1.4); s.pad.g.add(b.g); b.g.position.set(dx, 0, -.2); if (last !== it) await m.say(DE[it.k][1]); }, after: T.buOk });
    }

    // 4. ẤP TRỨNG: ấm vừa đủ (mức 2 thêm ba tuần, mức 3 ghép đèn nhỏ đèn to)
    {
      const need = L1 ? pick([4, 5]) : lv === 2 ? pick([5, 7]) : pick([5, 7, 8]), max = L1 ? 7 : lv === 2 ? 9 : 12, sol = { 5: [2, 3], 7: [2, 2, 3], 8: [2, 3, 3] }[need]; let t = 0, w = 0, lamps = [], lab = null, api0 = null; const den = [], tia = [];
      const sum = () => (lv === 3 ? lamps.reduce((a, b) => a + b, 0) : t);
      const draw = () => {
        const v = sum(); lab.el.firstChild.innerHTML = `<div style="display:flex;align-items:center;gap:8px">${L1 ? MAT(v < need ? 0 : v === need ? 1 : 2) : ''}${nhiet(v, max, L1 ? need : 0)}</div>${lv === 2 ? `<div style="display:flex;gap:4px;height:56px">${w ? range(1, w).map(i => LICH(50, i)).join('') : `<span style="opacity:.3">${LICH(50)}</span>`}</div>` : ''}`;
        tia.splice(0).forEach(q => q.remove()); if (lv < 3 && v) tia.push(m.prop(p => { for (let i = 0; i < v * 2; i++) { const a = i * 2.4; p.ball(Math.cos(a) * (.35 + (i % 3) * .22), -(i % 4) * .28, Math.sin(a) * (.35 + (i % 3) * .2), .07, i % 2 ? '#ffd23f' : '#ff8a3d', { seg: 5, sy: 2.6 }); } }, nx - .1, 2.35, nz - .6, { shadow: false }));
      };
      const bat = k => { const A = [PI * 1.02, -PI * .02, PI * 1.27, PI * 1.73, PI * 1.5][den.length], x = nx + Math.cos(A) * 2.7, z = nz + Math.sin(A) * 2.5; lamps.push(k); den.push(m.prop(p => p.at(0, 0, 0, PI - A, heat(k === 3)), x, 0, z)); draw(); }, tat = () => { lamps = []; den.splice(0).forEach(q => q.remove()); draw(); };
      if (lv < 3) dep.push(m.prop(p => p.at(0, 0, 0, -.28, heat(1), 1.12), nx - 2, 0, nz - 1.2)); hold(); m.shot({ x: nx, z: nz + 1.4, y: 1.6, yaw: 0, dist: 12, pitch: .36 }); await m.say(lv === 3 ? T.haiDen : T.am); free();
      const reset = () => { if (lv === 3) tat(); else { t = w = 0; draw(); } };
      const exp = r => (r.v !== need ? [r.v < need ? T.lanh : T.nong, L1 ? T.den : S.vach(need)] : T.duLich);
      await m.make({ key: 'ap-' + (L1 ? 'xanh-' : lv === 2 ? 'tuan-' : 'den-') + need, label: L1 ? 'Ấp trứng ấm vừa đủ' : lv === 2 ? `Ấp trứng ấm ${need} vạch, đủ 3 tuần` : `Ghép đèn 2 vạch và 3 vạch cho đủ ${need}`, okAt: lv === 2 ? [7.8, 3.6] : [7.4, 2.2], shot: { x: 0, z: lv === 2 ? -1.6 : -2.2, y: 1.9, dist: lv === 2 ? 22 : 20.5, pitch: .5 },
        build: api => {
          api0 = api; lab = m.label('<div class="CT-c item" style="gap:4px"></div>', { x: nx + (lv === 3 ? 0 : .5), y: lv === 2 ? 3.7 : 4.3, z: nz - .6 }, { far: 300, ref: 20, max: 1 }); draw(); const big2 = (a, b) => `<div style="display:flex;align-items:center;font-size:46px;gap:2px">${a}${b}</div>`, fire = svg(40, 50, 44, lua(20, 27, 1.1)), giu = f => s => { f(); clearTimeout(s.hen); s.hen = setTimeout(() => { s.armed = false; }, 900); }, set = f => giu(() => { f(); draw(); });      // đứng yên trên ô thì cứ gần một giây lại bấm thêm, không phải bước ra bước vào
          if (L1) { api.pad(-4, -2.9, big2(fire, '➖'), set(() => { t = Math.max(0, t - 1); }), { color: '#8fd3ff', y: 1.6 }); api.pad(4, -2.9, big2(fire, '➕'), set(() => { t = Math.min(max, t + 1); }), { color: '#ffb98a', y: 1.6 }); }
          else if (lv === 2) { api.pad(-7.4, -2.6, big2(fire, '➖'), set(() => { t = Math.max(0, t - 1); }), { color: '#8fd3ff', y: 1.6 }); api.pad(-3, -2.6, big2(fire, '➕'), set(() => { t = Math.min(max, t + 1); }), { color: '#ffb98a', y: 1.6 }); api.pad(3, -2.6, big2(LICH(46), '➕'), set(() => { w = Math.min(5, w + 1); }), { color: '#ffd97a', y: 1.6 }); api.pad(7.4, -2.6, big2(LICH(46), '➖'), set(() => { w = Math.max(0, w - 1); }), { color: '#cdb4ff', y: 1.6 }); }
          else { const on = k => giu(() => { if (den.length < 5 && sum() + k <= max) bat(k); }); api.pad(-5.6, -2.6, denS(2), on(2), { color: '#ffd97a', y: 1.6 }); api.pad(0, -2.4, denS(3, 1), on(3), { color: '#ffb98a', y: 1.6 }); api.pad(5.6, -2.6, '↩️', giu(() => { if (!den.length) return; lamps.pop(); den.pop().remove(); draw(); }), { color: '#8fd3ff', y: 1.6 }); }
        },
        check: () => (sum() === need && (lv !== 2 || w === 3)) || { v: sum(), w }, reset, wrong: () => { reset(); if (lv === 3) { bat(3); bat(3); } else { t = need - (m.asked % 2 ? 1 : 0); w = lv === 2 ? (t === need ? 2 : 3) : 0; if (L1) t = need + 1; draw(); } },
        solve: async fast => { reset(); if (lv === 3) for (const k of sol) { bat(k); if (!fast) await m.nap(600); } else { while (t < need) { t++; draw(); if (!fast) await m.nap(300); } while (lv === 2 && w < 3) { w++; draw(); if (!fast) await m.nap(500); } } },
        ask: L1 ? T.den : lv === 2 ? [S.vach(need), T.lich] : [S.vach(need), T.vua], explain: exp, brief: exp });

      // ba tuần trôi qua: ngày, đêm, ngày, đêm… rồi trứng nở
      hold(); em(nx + 5.4, nz + 1.6); await m.walk(nx + 3.6, nz + 2.8); P.yaw = -2.2; m.shot({ x: nx + .6, z: nz + .8, y: 1.7, yaw: 0, dist: 11.5, pitch: .3 }); lab.el.firstChild.innerHTML = LICH(72, 1); m.clean(() => C.sky(C.DAY));
      const qua = m.say(T.baTuan); qua.catch(() => {}); for (let i = 1; i <= 3; i++) { lab.el.firstChild.innerHTML = LICH(76, i); C.sky({ bg: '#2b3370', fog: '#3a4488', sun: '#9fb4ff', sunI: .8, hemi: '#aebcff', hemiI: 1 }); await m.nap(520); C.sky(C.DAY); G.sfx('pop'); await m.nap(480); } await qua; lab.remove(); tia.forEach(q => q.remove());
      const n = ne.length, rock = m.tween(900, u => { ne.forEach((e, i) => { e.g.rotation.z = Math.sin(u * 40 + i) * .18; }); }), s = m.say(T.no); s.catch(() => {}); await rock; G.sfx('star');
      const ga = await Promise.all(ne.map(async (e, i) => { await m.nap(i * 90); const A = PI * (.96 + 1.08 * (i + .5) / n), g = m.prop(turn(chick, .3 - (i / n) * .6), e.x, .4, e.z, { s: .3, sr: .6 }); e.remove(); await Promise.all([g.move(nx + Math.cos(A) * 2.55, 0, nz + Math.sin(A) * 2.1, 700, 1.5), m.tween(600, u => g.g.scale.setScalar(.3 + .32 * u))]); return g; })); ne.length = 0; home.push(...ga); await s;
      m.shot({ x: nx, z: nz + .8, y: 1.4, yaw: 0, dist: 8.5, pitch: .3 }); await m.tween(700, u => { big.g.rotation.z = Math.sin(u * 45) * .16; }); G.sfx('win'); big.remove(); const v = m.prop(turn(duckling, .3), nx, .3, nz, { s: 1.05, shadow: false }); hop(v, 2); await m.say(T.vitNo); await m.say(T.vitNo2); home.push(v); void api0; [...den, ...dep].forEach(q => q.remove()); const vx = lv < 3 ? 3.1 : 0; await Promise.all([v.move(nx + vx, 0, nz - .7, 400, .6), ...ga.map((g, i) => g.move(nx + (vx ? -3.6 + 5.2 * (i + .5) / n : -2.9 + 5.8 * (i + .5) / n), 0, nz - 1.9 + (i % 2) * .35, 500, .5))]); free();
    }

    // xếp thứ tự lớn lên. nguoc: phim chạy ngược
    const xep = (ks, o) => { let last = null; const items = (o.nguoc ? ks.slice().reverse() : ks).map((k, i) => ({ k, pos: i, build: BUOC[k] })), tags = [], loi = k => (o.nguoc ? LON[k].ng : LON[k].loi);
      return m.order({ key: (o.nguoc ? 'nguoc-' : 'lon-') + ks.join('-'), label: (o.nguoc ? 'Xếp ngược: ' : 'Lớn lên từng bước: ') + items.map(i => LON[i.k].ten).join(', '), at: o.at, items, reask: [], gap: ks.length > 4 ? 4.7 : undefined, ask: o.ask, explain: it => [S.day(it.k), o.nguoc ? T.ganBuom : T.som], brief: (it, p) => { last = items[p]; return loi(items[p].k); },
        placed: async (it, p) => { const s = padOf(it); if (s) tags.push(m.label(`<div class="CT-c item">${p + 1}</div>`, { x: s.x, y: 4.1, z: s.z }, { far: 300, ref: 20, max: .9 })); if (last !== it) await m.say(loi(it.k)); }, after: () => { tags.forEach(l => l.remove()); } }); };
    // 5 (mức 1). GÀ LỚN LÊN
    if (L1) await xep(pick([['trung', 'nut', 'con'], ['trung', 'con', 'lon'], ['nut', 'con', 'lon'], ['trung', 'nut', 'lon']]), { ask: [T.gaLon, T.dau] });

    // ---------- bé sâu biến mất: lần theo lá bị gặm sang Khu Cắm Trại
    hold(); if (!sau) sau = home.filter(h => h.k === 'buom')[1]; dep.length = 0; const [sx, sz] = [sau.x, sau.z]; sau.remove(); const la1 = [[0, .4, .75], [-1.7, 1.2, .55], [1.5, 1.6, .5]].map(([x, z, s]) => m.prop(bite, sx + x, 0, sz + z, { s, sr: .5 })); m.shot({ x: sx + .5, z: sz, y: 1.2, yaw: 0, dist: 9, pitch: .3 }); await m.say(T.mat); await m.say(T.gam, 'cham'); free();
    pail.remove(); m.carry({ build: p => p.at(0, -.1, 0, 0, chau(2), .8) });
    const way = [[fx + 4, fz + 23], [C.road(3), C.road(1)], [cx - 9, cz + 23.5]], la = way.map(([x, z], i) => m.prop(bite, x, 0, z + (i === 1 ? -4 : -3.4), { s: 1.15 }));
    await m.ride('buggy', { say: T.xe, at: { x: fx + 1, z: fz + 11.5 } }); for (let i = 0; i < 3; i++) { await m.go({ x: way[i][0], z: way[i][1] }, { icon: '🍃', r: 5, say: i ? undefined : T.theo }); la[i].remove(); G.sfx('star'); }
    await m.go({ x: cx - 1, z: cz + 20.5 }, { icon: '🏕️', r: 5.5 }); m.unride(); m.carry(null); pail = m.prop(chau(2), cx + 1.7, 0, cz + 1.4, { ry: .35, sr: 1.2 });
    const tx = cx + 4.4, tz = cz + .7, cay = m.prop(p => { p.at(0, 0, 0, 0, () => { p.cyl(1.9, 0, -.3, .42, 4.6, '#8a5a34', { seg: 9, r2: .3 }); p.cyl(2, 3.1, -.25, .17, 2.9, '#8a5a34', { seg: 7, rz: PI / 2 - .12 }); for (const [x, y, z, r] of [[2.1, 5, -.4, 1.5], [.9, 4.9, -.3, 1.05], [3.1, 4.7, -.3, 1.1], [1.9, 5.9, -.4, 1.1]]) p.ball(x, y, z, r, '#57b84a', { seg: 10, top: '#8fe068' }); for (const x of [-.6, .7]) leaf3(p, x, 3.35, 0, .42, x); }); }, tx, 0, tz, { sr: 1.6 }), nhong = m.prop(pupa, tx, 3.1, tz + .1, { s: 1.35, shadow: false });
    await m.go({ x: cx, z: cz + 9 }, { icon: '🐛' }); hold(); m.shot({ x: tx - .8, z: tz + .6, y: 2.1, yaw: 0, dist: 9.5, pitch: .2 }); await m.tween(900, u => { nhong.g.rotation.z = Math.sin(u * 14) * .12; }); await m.say(T.suyt, 'ncamp'); free();

    // 5 hoặc 6. TỪ TRỨNG TỚI BƯỚM
    if (L1) await m.choose({ key: 'nhong-no', label: 'Nhộng nở thành con gì', at: 'camp', options: [{ ok: true, k: 'buom', build: p => p.at(0, 0, -.3, 0, ME.buom) }, ...some([{ k: 'sau', build: p => p.at(0, 0, 0, 0, worm(.95)) }, { k: 'ga', build: CON.ga }, { k: 'meo', build: CON.meo }], 2)], ask: [T.canh, T.doan], explain: o => T['x_' + o.k], brief: T.raBuom });
    else if (lv === 2) await xep(['btrung', pick(['be', 'sau']), 'nhong', 'buom'], { at: 'camp', ask: [T.buomLon, T.dau] });
    else await xep(['btrung', 'be', 'sau', 'nhong', 'buom'], { at: 'camp', nguoc: true, ask: [T.nguoc, T.nguocB] });

    // ---------- bất ngờ: nhộng nở, cả đàn bướm bay ra
    hold(); em(cx - 3.4, cz + 4.4); await m.walk(cx - 1.6, cz + 5); P.yaw = 2.7; m.shot({ x: tx - 1.6, z: tz + 1.2, y: 2.3, yaw: 0, dist: 11.5, pitch: .2 }); const rg = m.say(T.rung); rg.catch(() => {}); await m.tween(1200, u => { nhong.g.rotation.z = Math.sin(u * 50) * .2 * u; }); await rg;
    G.sfx('win'); nhong.g.scale.set(1.1, .75, .7); const bs = [m.prop(butter(...MAU[0], 1), tx, 2.2, tz + .8, { s: .3, shadow: false })]; await Promise.all([bs[0].move(tx - .9, 2.9, tz + 2.2, 1300, 1), m.tween(1200, u => bs[0].g.scale.setScalar(.3 + .75 * u))]);
    await m.say(T.chao, 'buom'); const more = range(1, 7).map(i => m.prop(butter(...MAU[i % 6], 1), cx - 9 + i * 2.6, .5, cz - .5 + (i % 3), { s: .15, shadow: false })); bs.push(...more); m.shot({ x: cx + 1.4, z: cz + 2.5, y: 2.8, yaw: 0, dist: 15.5, pitch: .22 }); m.play('cheer', 1200).catch(() => {});
    await Promise.all([m.say(T.la, 'cham'), ...more.map((b, i) => Promise.all([b.move(cx - 7.5 + i * 2.3, 2.6 + (i % 3) * .95, cz + 1.5 + (i % 2) * 1.4, 1200 + i * 80, 1), m.tween(1000, u => b.g.scale.setScalar(.15 + .5 * u))]))]);
    await m.say(T.doiHan, 'ncamp'); m.shot({ x: cx + 1.7, z: cz + 1.6, y: 1.3, yaw: 0, dist: 7, pitch: .26 }); hop(pail, 1, .3); await m.say(T.conTo, 'cham');
    // đàn bướm bay theo bé về nông trại
    let u0 = 0; const bay = t => bs.forEach((b, i) => { const a = t * .7 + i * .785, r = 2.6 + (i % 2) * .8, k = u0 * u0 * (3 - 2 * u0), q = i % 2 ? 1 : -1, j = i >> 1, X = fx + q * (6.4 + j * 1.35), Y = 3.4 + (j % 2) * 1.15, Z = fz - 1.4; b.g.position.set((P.x + Math.cos(a) * r) * (1 - k) + (X + Math.sin(t + i) * .3) * k, (3.7 + (i % 3) * .5) * (1 - k) + Y * k + Math.sin(t * 2 + i) * .3, (P.z + Math.sin(a) * r) * (1 - k) + Z * k); }); W.ticks.add(bay); m.clean(() => W.ticks.delete(bay)); bs[0].g.scale.setScalar(.65); free();
    pail.remove(); m.carry({ build: p => p.at(0, -.1, 0, 0, chau(2), .8) }); await m.ride('buggy', { say: T.veNha, at: { x: cx - 4, z: cz + 20.8 } }); await m.go({ x: fx + 2, z: fz + 20.5 }, { icon: '🐣', r: 5.5 }); m.unride(); m.carry(null); pail = m.prop(chau(2), px, 0, pz, { ry: -.35, sr: 1.2 }); la1.forEach(l => l.remove()); await m.go({ x: fx + 1, z: fz + 9.5 }, { icon: '🐣' }); m.tween(1500, u => { u0 = u; bs.forEach(b => b.g.scale.setScalar(.65 - .1 * u)); }).catch(() => {});

    // 6 (mức 2, 3). AI TRỐN TRONG THÚNG: ghép các điều nghe được
    if (!L1) {
      const [k, cl, ex] = pick(DO[lv]), bx = lv === 2 ? 3.3 : 0, tb = m.prop(thung, fx - 7, 0, fz + 5.4, { sr: 1.2 }); hold(); m.shot({ x: fx - 1.5, z: fz + 5, y: 1.2, yaw: 0, dist: 13, pitch: .34 }); const s = m.say(T.chay); s.catch(() => {}); for (const [x, z] of [[-3.5, 6.6], [2.6, 4.6], [bx, 7.4]]) { await Promise.all([tb.move(fx + x, 0, fz + z, 620), m.tween(620, u => { tb.g.rotation.z = Math.sin(u * 22) * .14; })]); } tb.g.rotation.z = 0; await s; free();
      const ic = m.d.icon; m.d.icon = '❓'; m.clean(() => { m.d.icon = ic; });      // bạn giấu mặt nói thì hiện dấu hỏi, không hiện hình gà con (gà con là một lựa chọn)
      const q = m.label('<div class="CT-c item">❓</div>', { x: fx + bx, y: 2.7, z: fz + 7.4 }, { far: 300, ref: 20, max: .75 }), clues = cl.map(c => D[c]);
      await m.choose({ key: 'thung-' + k, label: 'Ai trong thúng: ' + clues.join(' '), options: [{ ok: true, k, build: CON[k] }, ...Object.keys(ex).map(e => ({ k: e, build: CON[e] }))], ask: () => m.say([...clues, T.do], 'be'), explain: o => V[ex[o.k]], brief: () => m.say(clues[clues.length - 1], 'be'),
        after: async () => { q.remove(); m.shot({ x: fx, z: fz + 7, y: 1.4, yaw: 0, dist: 11, pitch: .32 }); G.sfx('star'); const b = m.prop(CON[k], fx + bx, 0, fz + 7.4, { s: .95, sr: .7 }); home.push(b); await tb.move(fx + bx + 3.1, 0, fz + 6.4, 600, 2.2); await Promise.all([hop(b, 3), m.say(T.uoa, 'be')]); } }); m.d.icon = ic; tb.remove(); const b = home[home.length - 1]; await b.move(fx - .6, 0, fz + 3.4, 500, .8);
    }

    // ---------- kết: Chấm mọc đủ bốn chân
    hold(); em(fx - 3.8, fz + 7.2); await m.walk(fx - 2.2, fz + 8.2); P.yaw = 1.2; pail.remove(); pail = m.prop(chau(2), fx + 3.4, 0, fz + 6.2, { ry: -.2, sr: 1.2 }); m.shot({ x: fx + 1.4, z: fz + 6.6, y: 1.3, yaw: 0, dist: 8.5, pitch: .28 });
    const ng = m.say(T.ngua, 'cham'); ng.catch(() => {}); const bong = range(0, 9).map(i => m.prop(p => p.ball(0, 0, 0, .16 + (i % 3) * .06, i % 2 ? '#dff6ff' : '#8fdcff', { seg: 8 }), fx + 3.4 + Math.cos(i * 2.4) * .8, .7, fz + 6.2 + Math.sin(i * 2.4) * .8, { shadow: false })); await Promise.all([m.tween(1300, u => { pail.g.rotation.z = Math.sin(u * 44) * .09; }), ...bong.map((b, i) => b.move(b.x, 2.6 + (i % 4) * .5, b.z, 900 + i * 60))]); bong.forEach(b => b.remove()); await ng;
    pail.remove(); pail = m.prop(chau(0), fx + 3.4, 0, fz + 6.2, { ry: -.2, sr: 1.2 }); G.sfx('win'); const ch = m.prop(cham(3), fx + 3.4, .5, fz + 6.2, { s: 1.1, sr: .9, ry: -1.1 }); await ch.move(fx + 1.1, 0, fz + 7.6, 700, 2); m.play('cheer', 900).catch(() => {}); hop(ch, 2); await m.say(T.bon, 'cham');
    await m.tween(500, u => { ch.g.rotation.y = -1.1 - u; }); m.shot({ x: fx + .7, z: fz + 7.4, y: 1, yaw: 0, dist: 6.2, pitch: .28 }); await m.say([T.dai, T.ngan]); await m.tween(700, u => { ch.g.rotation.y = -2.1 - u * 2 * PI; }); await m.say(T.lay, 'cham'); await m.tween(300, u => { ch.g.rotation.y = -2.1 + u; });

    // biển nhà trẻ dựng lên, cả nhà nhảy múa, bướm bay thành vòng
    m.shot({ x: fx, z: fz + 3, y: 2.6, yaw: 0, dist: 17.5, pitch: .24 });
    const cong = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 4.4, 0, 0, .2, 4.5, '#fffaf0', { seg: 9 }); for (let i = 0; i < 5; i++) p.cyl(s * 4.4, .3 + i * .85, 0, .215, .4, ['#ff7aa2', '#5cb8ff'][i % 2], { seg: 9 }); p.ball(s * 4.4, 4.7, 0, .36, '#ffd23f', { seg: 10 }); } p.sign(0, 3.05, .1, 'NHÀ TRẺ THÚ CON', { w: 8, h: 1.35, bg: '#fff3cf', fg: '#e0507a', frame: '#ff9fc4' }); for (let i = 0; i < 13; i++) p.cone(-4.1 + i * .683, 2.92 - Math.sin(i / 12 * PI) * .3, .1, .27, .5, MAU[i % 6][0], { seg: 3, rx: PI }); }, fx, -4.8, fz - 1.1, { shadow: false });
    G.sfx('star'); await Promise.all([cong.move(fx, 0, fz - 1.1, 1200), m.say(T.cho)]); m.play('cheer', 1500).catch(() => {}); G.sfx('win'); const g = C.who('nfarm'); if (g) g.anim = 'cheer'; await Promise.all([...home.map((h, i) => (h.g.parent ? h.move(h.x, h.y0 - .14, h.z, 420 + (i % 4) * 90, .9) : null)), ch.move(ch.x, 0, ch.z, 700, 1.6)]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(D), ...Object.values(V), ...Object.values(NHA).flatMap(x => Object.values(x)), ...Object.values(DE).map(x => x[1]), ...Object.values(LON).flatMap(x => [x.loi, x.ng]).filter(Boolean), ...Object.keys(LON).filter(k => k !== 'trung').map(S.day)];
    for (const n of [5, 6]) o.push(S.nhat(n)); for (const g of range(1, 11)) o.push(S.lay(g)); for (const a of [4, 5]) { o.push(S.co(a)); for (const b of [2, 3]) o.push(S.du(a + b), S.vi(a, b)); } for (const [a, d] of [[3, 1], [3, 2], [4, 1]]) o.push(S.hai(a, d), S.nau(a + d), S.vi(a, a + d)); for (const n of [5, 7, 8]) o.push(S.vach(n));
    return [...new Set(o)];
  };

  C.mission({ id: 'thuy3', kid: 'bum', area: 'kh', skill: 'kh.dongvat', title: 'Nhà trẻ thú con', icon: '🐣', giver: 'nfarm', levels: 3, total: [5, 6, 6], after: 'thuy2', story, end, steps, lines });
})();

