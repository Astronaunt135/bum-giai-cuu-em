// Nhiệm vụ "Bưu tá gõ hộp và tổ keng keng": ai đó bóc hết nhãn bưu kiện. Bé gõ thử, xếp hàng lên xe gỗ, xe nhựa, xe kim loại, chở đồ kim loại tới gara,
// gặp Quạ mê đồ lấp lánh. Tổ Quạ toàn kim loại nên cứ kêu keng keng, con Quạ không ngủ được: bé lót tổ bằng đồ mềm không kêu, Quạ trả nhãn và được đóng dấu cho bưu điện
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle(a).slice(0, n);

  // ---------- kho đồ của bài Săn Đồ Vật: m là chất liệu; say là tiếng kêu; kho: mức 2, 3 mới gặp vì màu sơn dễ làm bé nhầm
  const MATS = { go: ['gỗ', 'Gỗ có vân, cầm nhẹ, gõ kêu cộc cộc.', 'Cộc cộc!'], nhua: ['nhựa', 'Nhựa nhẹ, nhiều màu, gõ kêu lộp bộp.', 'Lộp bộp!'], kl: ['kim loại', 'Kim loại sáng bóng, cứng, gõ kêu keng.', 'Keng!'] }, MK = ['go', 'nhua', 'kl'];
  const OBJ = {
    thia: { name: 'cái thìa', m: 'kl' }, khoa: { name: 'chìa khoá', m: 'kl', kho: 1 }, noi: { name: 'cái nồi', m: 'kl' }, dinh: { name: 'cái đinh', m: 'kl' },
    dua: { name: 'đôi đũa', m: 'go' }, khoi: { name: 'khối xếp hình', m: 'go' }, butchi: { name: 'cái bút chì', m: 'go', kho: 1 }, thuoc: { name: 'cái thước kẻ', m: 'go', kho: 1 },
    coc: { name: 'cái cốc', m: 'nhua', kho: 1 }, vit: { name: 'con vịt đồ chơi', m: 'nhua' }, chai: { name: 'cái chai nước', m: 'nhua' }, luoc: { name: 'cái lược', m: 'nhua', kho: 1 },
  };
  const SND = {
    chuong: { say: 'Chuông kêu leng keng!', w: 'leng keng', no: ['trong', 'khan'] }, trong: { say: 'Trống kêu tùng tùng!', w: 'tùng tùng', no: ['coi', 'gau'] }, coi: { say: 'Còi kêu tuýt tuýt!', w: 'tuýt tuýt', no: ['chuong', 'goi'] },
    lac: { say: 'Xúc xắc kêu xoạch xoạch!', w: 'xoạch xoạch' }, noi2: { say: 'Gõ nồi kêu keng keng!', w: 'keng keng' },
    goi: { say: 'Cái gối mềm, không kêu.', em: 1 }, khan: { say: 'Cái khăn mềm, không kêu.', em: 1 }, gau: { say: 'Gấu bông mềm, không kêu.', em: 1 },
  };
  const NOISY = Object.keys(SND).filter(k => !SND[k].em), SOFT = Object.keys(SND).filter(k => SND[k].em), of = (m, kho) => Object.keys(OBJ).filter(k => OBJ[k].m === m && (kho == null || !!OBJ[k].kho === kho));

  // ---------- câu nói. O: lấy nguyên văn từ bài cũ (đã có giọng); T: câu mới
  const O = {
    q: k => cap(OBJ[k].name) + ' làm bằng gì?', is: k => cap(OBJ[k].name) + ' làm bằng ' + MATS[OBJ[k].m][0] + '.', clue: m => MATS[m][1], not: m => 'Không phải ' + MATS[m][0] + ' đâu.', left: n => 'Còn ' + G.NUM[n] + ' cái nữa.', which: w => 'Đồ vật nào kêu ' + w + '?',
    soft: 'Đồ mềm thì không kêu. Mình tìm đồ cứng, gõ hay lắc được nhé.', pencil: 'Bút chì sơn màu ở ngoài, chỗ gọt nhọn thì thấy gỗ bên trong.',
  };
  const why = k => (k === 'butchi' ? O.pencil : O.clue(OBJ[k].m));
  const T = {
    nhan: 'Có ai bóc hết nhãn bưu kiện rồi!', xe: 'Con mang từng món tới đúng xe nhé.', di: 'Đủ hàng rồi! Xe đi thôi!', long: 'Ơ, có chiếc lông đen. Của ai thế nhỉ?',
    nham: 'Có ai xếp nhầm đồ rồi. Con nhặt món nằm nhầm xe nhé.', dung: 'Món này nằm đúng xe rồi con.',
    can: 'Bạn Thỏ ở gara cần đồ kim loại.', nhat: 'Con nhặt hết đồ kim loại nhé.',
    kin: 'Hộp đóng kín rồi. Con nghe tiếng gõ nhé.', dau: 'Gỗ, nhựa hay kim loại? Con đi tới con dấu nhé.', em: 'Hộp nào không kêu là đồ mềm.',
    cho: 'Con chở đồ kim loại tới gara nhé.', tho: 'Cám ơn con! Ở đây cũng có hộp mất nhãn này.', nua: 'Cám ơn con! Con tìm giúp một món nữa nhé.', go: 'Con tới gõ thử từng hộp nhé.', hop: 'Hộp nào đựng đồ kim loại?', do: 'Đồ nào làm bằng kim loại?', gi: 'Trong hộp có gì nhỉ? Con nghe tiếng gõ nhé.',
    qua: 'Quạ quạ! Đồ lấp lánh là của tớ!', duoi: 'Bạn Quạ kìa! Mình đuổi theo về bưu điện nhé.',
    suyt: 'Suỵt! Trong đống bưu kiện có tiếng kêu.', san: 'Con nhặt hết đồ phát ra tiếng nhé.', hai: 'Con nghe hai tiếng nhé. Món nào kêu trước, con tới trước.',
    do1: 'Tớ giả tiếng này, đố cậu biết!', do2: 'Tớ giấu nhãn trong một món. Đố cậu biết!', ay: 'Vậy là món nào nhỉ?',
    to: 'A, tổ của Quạ đây rồi! Toàn đồ kim loại.', ngu: 'Tổ cứ kêu keng keng, con tớ không ngủ được!', vao: 'Con mang đồ không kêu vào tổ nhé.', mem: 'Đồ mềm thì con để vào tổ.', cung: 'Đồ cứng thì con mang tới đúng xe.',
    ngon: 'Suỵt! Các bạn quạ con ngủ ngon rồi.', tra: 'Cám ơn cậu! Tớ xin lỗi, tớ trả hết nhãn đây.', lam: 'Quạ thích nhãn thế thì đóng dấu giúp bác nhé!',
  };
  const story = h => [`${h} ơi, con làm nhân viên bưu điện với bác nhé!`, T.nhan], end = 'Con phân loại giỏi quá! Bưu kiện nào cũng có nhãn rồi.';

  // ---------- tiếng gõ tự tạo. Không bao giờ phát khi giọng đang đọc
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const wood = () => { note(960, .07, 'triangle', .4, 700); note(620, .09, 'triangle', .3, 480); noise(.03, 1800, .16); }, plast = () => { note(300, .11, 'triangle', .5, 170); noise(.07, 600, .3); }, metal = () => { note(820, .8, 'square', .05); note(1270, .7, 'sine', .14); note(2110, .5, 'sine', .07); };
  const FX = {       // [các nhịp (ms), hàm phát, chữ hiện trong bong bóng]
    go: [[0, 260], wood, 'Cộc cộc!'], nhua: [[0, 150, 420, 570], plast, 'Lộp bộp!'], kl: [[0, 480], metal, 'Keng!'], em: [[0], () => noise(.12, 300, .05), '🤫'],
    chuong: [[0, 420], () => { note(1320, 1, 'sine', .2); note(2640, .7, 'sine', .06); note(1980, .5, 'sine', .05); }, 'Leng keng!'], trong: [[0, 320], () => { note(140, .35, 'sine', .5, 60); note(210, .22, 'triangle', .3, 110); noise(.08, 800, .15); }, 'Tùng tùng!'],
    lac: [[0, 170, 340, 510], () => noise(.09, 4200, .35), 'Xoạch xoạch!'], noi2: [[0, 400], metal, 'Keng keng!'], coi: [[0, 380], () => note(2400, .25, 'sine', .15, 2600), 'Tuýt tuýt!'],
  };
  const fxOf = k => (OBJ[k] ? OBJ[k].m : SND[k].em ? 'em' : k);
  let bub = null;
  const ring = async (m, k, at) => {                     // đợi giọng đọc xong, phát tiếng, hiện bong bóng (bong bóng cũ nhường chỗ)
    for (let i = 0; i < 80 && G.isSpeaking(); i++) await m.nap(60);
    if (bub) bub.remove(); const [ts, f, w] = FX[k], P = C.player, l = m.label(`<div class="CT-c item" style="background:#fff3b0">${w}</div>`, at || (() => ({ x: P.x, y: 5.4, z: P.z })), { far: 300, ref: 20, max: 1 }), id = ts.map(t => setTimeout(() => { if (!G.isSpeaking()) f(); }, t)), stop = () => id.forEach(clearTimeout); m.clean(stop); bub = l;
    setTimeout(() => l.remove(), 1500); await m.nap(ts[ts.length - 1] + (/^(kl|noi2|chuong)$/.test(k) ? 700 : 480));
  };

  // ---------- kim loại: vật liệu bóng (ảnh phản chiếu tự vẽ), nên nhìn là biết sáng bóng
  let mt = null;
  const shinyMat = () => {
    if (mt) return mt; const c = document.createElement('canvas'), S = c.width = c.height = 128, x = c.getContext('2d'), band = (g, l) => { l.forEach(([a, b]) => g.addColorStop(a, b)); x.fillStyle = g; x.fillRect(0, 0, S, S); };
    band(x.createLinearGradient(0, 0, 10, S), [[0, '#ffffff'], [.22, '#d4d6dc'], [.34, '#ffffff'], [.44, '#c9c9ce'], [.52, '#ffffff'], [.76, '#f0f2f6'], [.9, '#97908c'], [.95, '#d2cfcd'], [1, '#f6f6f8']]); x.globalCompositeOperation = 'multiply'; band(x.createLinearGradient(0, 0, S, 0), [[0, '#a39c98'], [.14, '#f4f5f8'], [.26, '#ffffff'], [.35, '#b9b3b0'], [.45, '#ffffff'], [.66, '#ffffff'], [.8, '#aea7a4'], [.9, '#eceef2'], [1, '#a39c98']]); x.globalCompositeOperation = 'source-over';
    const r = x.createRadialGradient(42, 34, 2, 42, 34, 26); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, S, S); const t = new window.THREE.CanvasTexture(c); t.colorSpace = window.THREE.SRGBColorSpace; return (mt = new window.THREE.MeshMatcapMaterial({ matcap: t, vertexColors: true }));
  };
  const shiny = (p, fn) => { const M = p.M; return p.part(0, 0, 0, q => { q.M = M.clone().setPosition(0, 0, 0); const f = q.mesh.bind(q); q.mesh = () => { const g = f(); g.traverse(o => { if (o.isMesh && o.material === C.mat()) o.material = shinyMat(); }); return g; }; fn(q); }); };
  // tia sáng lấp lánh trên đồ kim loại
  const spark = (p, x, y, z, s = .3) => { for (const a of [0, PI / 2]) p.raw(diamond(), x, y, z, s * .2, s, .02, '#ffffff', { rz: a, flat: 1 }); };
  let dia = null; const diamond = () => dia || (dia = new window.THREE.OctahedronGeometry(1, 0));
  const tilt = (p, x, y, z, rx, ry, rz, fn) => { const A = p.T, old = p.M; p.M = old.clone().multiply(new A.Matrix4().compose(new A.Vector3(x, y, z), new A.Quaternion().setFromEuler(new A.Euler(rx, ry, rz)), new A.Vector3(1, 1, 1))); fn(p); p.M = old; };

  // ---------- màu và nét của từng chất liệu
  const WD = '#c98a4b', WL = '#dca262', WK = '#8a5523', ST = '#eef3f9', SD = '#b7c3d3', GD = '#ffcf33';
  // mặt gỗ: khối nâu có vân sẫm ở mặt trước và trên
  const plank = (p, x, y, z, w, h, d, n = 3, c = WD) => { p.box(x, y, z, w, h, d, c); for (let i = 0; i < n; i++) { const v = (i + .5) / n; p.box(x + (i % 2 ? .1 : -.08) * w, y + h * v - .02, z + d / 2, w * (i % 2 ? .72 : .8), .045, .03, WK, { flat: 1 }); p.box(x + (i % 2 ? -.06 : .08) * w, y + h - .015, z + (v - .5) * d, w * .78, .03, .045, WK, { flat: 1 }); } if (h > .8) p.ball(x + w * .22, y + h * .5, z + d / 2, .11, WK, { seg: 7, sy: .6, sz: .25 }); };

  // ---------- đồ vật 3D: đứng trên mặt đất, mặt quay về bé, cao 1.3 tới 2
  const eyes = (p, y, z, dx, r = .07) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, r, INK, { seg: 7 }); };
  const ART = {
    thia: p => shiny(p, q => { q.soft(0, 0, 0, .24, 1.25, .16, ST, { b: .07 }); q.ball(0, 1.5, 0, .5, ST, { sy: 1.2, sz: .3, seg: 16 }); q.ball(0, 1.52, .1, .36, SD, { sy: 1.2, sz: .22, seg: 14 }); spark(q, -.3, 1.86, .22); }),
    khoa: p => shiny(p, q => { q.ring(0, 1.45, 0, .42, .17, GD, { seg: 22 }); q.soft(0, 0, 0, .26, 1.08, .24, GD, { b: .06 }); q.box(.3, .06, 0, .42, .2, .2, GD); q.box(.26, .42, 0, .34, .2, .2, GD); spark(q, -.34, 1.76, .24); }),
    noi: p => { shiny(p, q => { q.cyl(0, 0, 0, .86, .9, ST, { seg: 22, r2: .9 }); q.cyl(0, .9, 0, .98, .12, SD, { seg: 22 }); q.ball(0, 1, 0, .86, ST, { sy: .36, seg: 18 }); for (const s of [-1, 1]) q.ring(s * .98, .62, 0, .2, .07, SD, { seg: 12 }); spark(q, -.42, .62, .86, .34); }); p.ball(0, 1.38, 0, .15, INK, { seg: 9 }); },
    dinh: p => shiny(p, q => { q.cyl(0, 1.62, 0, .5, .18, ST, { seg: 18 }); q.cyl(0, .5, 0, .17, 1.14, ST, { seg: 12 }); q.cyl(0, 0, 0, .02, .52, SD, { r2: .17, seg: 12 }); spark(q, -.3, 1.82, .45); }),
    dua: p => { for (const s of [-1, 1]) tilt(p, s * .3, 0, 0, 0, 0, s * .1, q => { q.cyl(0, 0, 0, .09, 1.95, WD, { r2: .15, seg: 8 }); for (let i = 0; i < 5; i++) q.box(.02 * (i % 2 ? 1 : -1), .25 + i * .33, .105 + i * .008, .04, .24, .03, WK, { flat: 1 }); q.cyl(0, 1.72, 0, .165, .1, WK, { seg: 8 }); }); },
    khoi: p => { plank(p, -.42, 0, 0, .8, .8, .8, 3, WL); plank(p, .44, 0, 0, .8, .8, .8, 3, WD); plank(p, 0, .8, 0, .8, .62, .8, 2, WD); p.roof(0, 1.42, 0, .95, .55, .8, WL); p.box(0, 1.56, .4, .4, .04, .03, WK, { flat: 1 }); },
    butchi: p => tilt(p, -.42, .02, 0, 0, 0, -.42, q => { q.cyl(0, 0, 0, .2, .2, '#ff7aa2', { seg: 6 }); q.cyl(0, .2, 0, .21, 1.05, '#ffc928', { seg: 6 }); q.box(0, .24, .19, .07, .96, .02, '#e8a800', { flat: 1 }); q.cyl(0, 1.25, 0, .21, .5, '#e9b980', { seg: 6, r2: .05 }); q.box(-.03, 1.3, .17, .04, .24, .02, WK, { rx: -.3, flat: 1 }); q.cone(0, 1.72, 0, .065, .16, INK, { seg: 6 }); }),
    thuoc: p => tilt(p, -.62, .16, 0, 0, 0, -.72, q => { q.box(0, 0, 0, .56, 2, .14, WL); for (let i = 0; i < 9; i++) q.box(-.28 + (i % 2 ? .08 : .13), .14 + i * .21, .075, i % 2 ? .16 : .26, .045, .02, INK, { flat: 1 }); q.box(.12, .15, .075, .035, 1.3, .02, WK, { flat: 1 }); q.box(.2, .7, .075, .035, 1.1, .02, WK, { flat: 1 }); }),
    coc: p => { p.cyl(0, 0, 0, .52, 1.3, '#35b8f5', { r2: .7, seg: 20 }); p.cyl(0, .32, 0, .575, .2, '#ffd23f', { r2: .605, seg: 20, flat: 1 }); p.cyl(0, .76, 0, .635, .2, '#ff5d8f', { r2: .665, seg: 20, flat: 1 }); p.cyl(0, 1.29, 0, .6, .03, '#1b80b5', { seg: 20, flat: 1 }); p.ring(.78, .7, 0, .32, .09, '#35b8f5', { seg: 14 }); },
    vit: p => p.at(0, 0, 0, .5, q => { q.ball(0, .52, -.05, .62, '#ffd21f', { sy: .82, sz: 1.2, seg: 16 }); q.cone(0, .6, -.72, .26, .5, '#ffd21f', { seg: 8, rx: -.9 }); q.ball(0, 1.28, .35, .44, '#ffd21f', { seg: 16 }); q.ball(0, 1.18, .82, .2, '#ff8a1f', { sy: .45, sz: 1.1, seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .19, 1.4, .7, .075, INK, { seg: 8 }); q.ball(s * .56, .58, -.1, .3, '#ffb800', { sz: 1.3, sy: .7, seg: 9 }); } }),
    chai: p => { p.cyl(0, 0, 0, .5, 1.15, '#5fd0ff', { seg: 18 }); p.cyl(0, .36, 0, .52, .42, '#5fd350', { seg: 18, flat: 1 }); p.cyl(0, 1.15, 0, .5, .4, '#8fe0ff', { r2: .2, seg: 18 }); p.cyl(0, 1.55, 0, .19, .14, '#8fe0ff', { seg: 12 }); p.cyl(0, 1.66, 0, .26, .26, '#ff4f86', { seg: 14 }); p.box(-.26, .85, .42, .08, .28, .05, '#ffffff', { flat: 1 }); },
    luoc: p => { p.soft(0, .95, 0, 1.9, .5, .24, '#a04bff', { b: .11 }); for (let i = 0; i < 8; i++) p.box(-.77 + i * .22, .05, 0, .1, .95, .14, i % 7 ? '#a04bff' : '#8a35ea'); p.box(0, 1.2, .125, 1.3, .07, .02, '#e2c6ff', { flat: 1 }); },
    chuong: p => shiny(p, q => { q.cyl(0, .22, 0, .92, .24, GD, { r2: .74, seg: 22 }); q.cyl(0, .46, 0, .74, .78, GD, { r2: .5, seg: 22 }); q.ball(0, 1.22, 0, .51, GD, { sy: .6, seg: 18 }); q.ring(0, 1.66, 0, .18, .07, GD, { seg: 14 }); q.ball(0, .14, .1, .2, '#e09a1a', { seg: 10 }); spark(q, -.3, .95, .66, .34); }),
    trong: p => { p.cyl(0, 0, 0, .86, 1.02, '#ff4d4d', { seg: 22 }); for (const y of [0, .94]) p.cyl(0, y, 0, .9, .12, '#ffd23f', { seg: 22 }); p.cyl(0, 1.05, 0, .83, .04, '#fffaf0', { seg: 22, flat: 1 }); for (let i = 0; i < 6; i++) { const a = -1.05 + i * .42; p.box(Math.sin(a) * .87, .16, Math.cos(a) * .87, .06, .82, .04, '#ffffff', { ry: a, rz: i % 2 ? .38 : -.38, flat: 1 }); } for (const s of [-1, 1]) tilt(p, s * .2, 1.14, .1, .2, 0, s * -1.05, q => { q.cyl(0, 0, 0, .055, .95, WD, { seg: 6 }); q.ball(0, 0, 0, .12, WL, { seg: 7 }); }); },
    lac: p => { p.cyl(0, 0, 0, .13, .95, '#35b8f5', { seg: 10 }); p.ring(0, .14, 0, .2, .08, '#ffd23f', { seg: 14 }); p.ball(0, 1.35, 0, .56, '#ff5d8f', { seg: 18 }); p.cyl(0, 1.26, 0, .575, .16, '#ffd23f', { seg: 18 }); for (const [x, y] of [[-.22, 1.62], [.22, 1.62], [0, 1.72], [-.2, 1.05], [.22, 1.05]]) p.ball(x, y, .47, .075, '#ffffff', { seg: 6 }); },
    noi2: p => { ART.noi(p); tilt(p, .95, .75, .35, 0, 0, -.7, q => { q.cyl(0, 0, 0, .06, 1.1, WD, { seg: 7 }); q.ball(0, 1.12, 0, .17, WL, { seg: 8 }); }); },
    coi: p => { p.cyl(-.15, .8, -.3, .6, .6, '#2f8fe8', { rx: PI / 2, seg: 20 }); p.soft(.62, 1, 0, 1.15, .4, .58, '#2f8fe8', { b: .08 }); p.cyl(-.15, .8, .29, .4, .04, '#bfe3ff', { rx: PI / 2, seg: 18, flat: 1 }); p.ball(-.15, .72, .3, .2, '#ffd23f', { seg: 10 }); p.box(.28, 1.38, 0, .3, .05, .4, INK, { flat: 1 }); p.ring(-.78, 1.05, 0, .19, .06, '#ff5d5d', { seg: 12 }); p.box(-.15, 0, 0, .5, .24, .5, '#1f6fbd'); },
    goi: p => tilt(p, 0, .72, 0, -.35, 0, 0, q => { q.ball(0, 0, 0, .98, '#cfe6ff', { sy: .7, sz: .42, seg: 16 }); for (const a of [-1, 1]) for (const b of [-1, 1]) q.ball(a * .74, b * .5, 0, .28, '#b3d6ff', { seg: 8 }); q.ball(0, 0, .38, .11, '#ff7aa2', { seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .42, .18, .33, .1, '#ffffff', { seg: 6, sz: .5 }); q.ball(s * .42, -.22, .33, .1, '#ffffff', { seg: 6, sz: .5 }); } }),
    khan: p => tilt(p, 0, 0, 0, -.12, 0, 0, q => { q.soft(.12, .3, -.2, 1.75, 1.45, .16, '#3da53a', { b: .07 }); q.soft(0, .22, 0, 1.75, 1.45, .2, '#6ed463', { b: .09 }); q.box(0, 1.28, .1, 1.72, .12, .02, '#ffffff', { flat: 1 }); q.box(0, .46, .1, 1.72, .22, .02, '#ffffff', { flat: 1 }); q.ball(0, .98, .1, .17, '#ffffff', { sz: .15, seg: 10 }); q.ball(0, .98, .12, .09, '#ff7aa2', { sz: .2, seg: 8 }); for (let i = 0; i < 11; i++) q.box(-.78 + i * .156, 0, 0, .06, .26, .06, '#ffffff'); }),
    gau: p => { const c = '#c98a55', l = '#f6dcb8'; p.ball(0, .52, 0, .54, c, { sy: .95, seg: 14 }); p.ball(0, .52, .34, .32, l, { sz: .6, seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .42, .16, .42, .24, c, { seg: 9 }); p.ball(s * .42, .16, .62, .13, l, { seg: 7, sz: .4 }); p.ball(s * .56, .72, .16, .2, c, { seg: 8, sy: 1.4 }); p.ball(s * .4, 1.72, 0, .2, c, { seg: 9 }); } p.ball(0, 1.32, .04, .5, c, { seg: 14 }); p.ball(0, 1.2, .44, .21, l, { seg: 9, sy: .8 }); p.ball(0, 1.27, .64, .08, INK, { seg: 7 }); eyes(p, 1.42, .48, .19); p.ball(0, .9, .42, .12, '#ff5d8f', { seg: 7, sy: .7 }); },
  };
  const thing = (k, s = 1.15, z = 0, y = 0) => p => p.at(0, y, z, 0, ART[k], s), onPad = (k, s = 1.3) => thing(k, s, -2.05);
  const meshOf = (fn, x, y, z, s = 1) => { const p = new C.Paint(); fn(p); const g = p.mesh(); g.position.set(x, y, z); g.scale.setScalar(s); return g; };

  // ---------- ba chiếc xe thư: xe gỗ vân nâu, xe nhựa nhiều màu, xe kim loại sáng bóng. Đầu xe hướng sang phải
  const wheels = (p, c, h) => { for (const x of [-1.35, 1.4]) for (const s of [-1, 1]) { p.cyl(x, .45, s * .95 - .14, .47, .28, c, { rx: PI / 2, seg: 16 }); p.cyl(x, .45, s > 0 ? 1.1 : -1.14, .2, .04, h, { rx: PI / 2, seg: 10, flat: 1 }); } };
  const signs = { go: ['GỖ', '#fff0d2', '#6b3d12'], nhua: ['NHỰA', '#ffffff', '#d81f72'], kl: ['KIM LOẠI', '#f4f8fd', '#33425a'] };
  const TRUCK = {
    go: p => { wheels(p, WK, WL); plank(p, -.55, .62, 0, 3.1, .24, 2, 1); plank(p, -.55, .86, .96, 3.1, .72, .14, 3, WL); plank(p, -.55, .86, -.96, 3.1, 1.1, .14, 3, WL); plank(p, -2.06, .86, 0, .14, .8, 2, 2); plank(p, 1.6, .62, 0, 1.15, 1.75, 1.9, 5, WD); plank(p, 1.55, 2.37, 0, 1.45, .2, 2.1, 1, WL); p.box(1.65, 1.5, .96, .66, .6, .04, '#8fd9ff', { flat: 1 }); p.ball(2.2, .95, .6, .15, '#fff3b0', { seg: 8 }); },
    nhua: p => { wheels(p, '#4c4a78', '#ffd23f'); p.soft(-.55, .6, 0, 3.1, .3, 2, '#ffd21f', { b: .12 }); p.soft(-.55, .84, .92, 3.1, .76, .24, '#ff4f86', { b: .11 }); p.soft(-.55, .84, -.92, 3.1, 1.1, .24, '#35b8f5', { b: .11 }); p.soft(-2.05, .84, 0, .24, .85, 2, '#5fd350', { b: .11 }); p.soft(1.6, .6, 0, 1.2, 1.8, 1.95, '#35b8f5', { b: .3 }); p.soft(1.55, 2.32, 0, 1.4, .28, 2, '#ffd21f', { b: .13 }); p.soft(1.65, 1.45, .9, .72, .64, .16, '#e2f7ff', { b: .07 }); p.ball(2.2, .95, .6, .18, '#ff8a1f', { seg: 9 }); },
    kl: p => { wheels(p, '#3a3f52', '#dfe7f0'); shiny(p, q => { q.box(-.55, .62, 0, 3.1, .24, 2, SD); q.box(-.55, .86, .96, 3.1, .74, .12, '#b9c6d6'); q.box(-.55, .86, -.96, 3.1, 1.1, .12, SD); q.box(-2.06, .86, 0, .12, .85, 2, ST); q.soft(1.6, .62, 0, 1.15, 1.75, 1.9, '#c3cfdd', { b: .16 }); q.soft(1.55, 2.34, 0, 1.4, .18, 2.05, SD, { b: .08 }); for (let i = 0; i < 4; i++) q.cyl(2.2, .72 + i * .16, .3, .06, 1.2, SD, { rx: -PI / 2, seg: 7 }); for (const [x, w] of [[-1.8, .16], [.72, .16], [.95, .07]]) q.box(x, .88, 1.03, w, .7, .02, '#ffffff', { rz: -.35, flat: 1 }); for (const x of [1.3, 1.52]) q.box(x, .74, .97, .1, .6, .02, '#ffffff', { rz: -.35, flat: 1 }); spark(q, 2.05, 2.3, 1.06, .4); for (const x of [-1.95, .95]) for (const y of [.98, 1.45]) q.ball(x, y, 1.04, .07, '#8d9bb0', { seg: 7 }); }); p.box(1.65, 1.48, .96, .66, .6, .04, '#7cc8ef', { flat: 1 }); p.ball(2.2, .98, .62, .14, '#fff3b0', { seg: 8 }); },
  };
  const truck = k => p => { TRUCK[k](p); const [w, bg, fg] = signs[k]; p.sign(-.55, .95, 1.09, w, { w: k === 'kl' ? 2.3 : 1.7, h: .56, bg, fg, board: false }); };
  const cargo = (g, k, i) => g.add(meshOf(ART[k], -1.55 + (i % 3) * 1, .86, i > 2 ? -.5 : .05, .72));
  // xe đỗ sau bệ; b._t.g là nhóm hình của xe để chất hàng và lái đi
  const truckBin = k => { const b = { id: k, y: 2, n: 0, build: p => { p.part(0, 0, -3, truck(k)); b._t = p.parts[p.parts.length - 1]; } }; return b; };
  const drive = async (m, ts) => { G.sfx('star'); await m.tween(1500, u => ts.forEach((b, i) => { b._t.g.position.x = u * u * (34 + i * 3); })); };

  // ---------- bưu kiện
  const KR = '#d9a566', parcel = (w, h, d, c, r, lab) => p => { p.box(0, 0, 0, w, h, d, c); p.box(0, -.005, 0, .16, h + .02, d + .03, r); p.box(0, -.005, 0, w + .03, h + .02, .16, r); if (lab) { p.box(w * .27, h * .4, d / 2 + .02, w * .36, h * .36, .03, '#ffffff', { flat: 1 }); p.ball(w * .27, h * .58, d / 2 + .04, h * .09, '#ee4350', { seg: 7, sz: .3 }); } else p.box(w * .27, h * .42, d / 2 + .02, w * .34, h * .3, .02, '#f2d8ae', { flat: 1, rz: .12 }); };
  const pile = lab => p => [[-1, 0, .2, 1.5, 1.2, 1.4, KR, '#ee4350'], [.75, 0, .3, 1.5, 1, 1.3, '#8fdcc4', '#fff6e6'], [-.1, 0, -.8, 1.8, 1.7, 1.2, '#ffb0c4', '#ffd23f'], [-.85, 1.2, .1, 1.1, .9, 1, '#ffd76a', '#4aa9e0'], [.75, 1, .2, 1.15, .95, 1, KR, '#4aa9e0'], [0, 2, -.3, 1.1, .8, 1, '#b7a2f2', '#fff6e6']].forEach(([x, y, z, w, h, d, c, r], i) => p.at(x, y, z, [.1, -.12, 0, -.15, .2, .1][i], parcel(w, h, d, c, r, lab)));
  const crate = (c, r) => parcel(1.9, 1.6, 1.6, c, r), BOX = [['#ffb0c4', '#ee4350'], ['#8fc7ff', '#2f5fae'], ['#ffe08a', '#ff8a3d'], ['#a8e6a0', '#2f9a4a'], ['#c9b4ff', '#7a4fd0']];
  const mallet = p => { p.cyl(0, 0, 0, .09, 1.7, '#ff8a3d', { rz: PI / 2, seg: 8 }); p.cyl(-1.6, -.42, 0, .3, .84, '#5b6478', { seg: 12 }); };
  // búa gõ hai nhịp vào hộp g (nhóm hình), kèm tiếng của thứ ở trong
  const knock = async (m, g, k, y = 1.6) => { const x = g.position.x, z = g.position.z, h = m.prop(mallet, x + 1.7, y + .75, z + .5, { shadow: false }), r0 = g.rotation.z; await Promise.all([ring(m, k, { x, y: y + 2.4, z }), m.tween(900, u => { const a = Math.abs(Math.cos(u * PI * 2)); h.g.rotation.z = -a * .75; g.rotation.z = r0 + Math.sin(u * PI * 8) * .04; })]); g.rotation.z = r0; h.remove(); };

  // ---------- Quạ: lông xanh đen, mỏ vàng to, khăn đỏ, mắt tròn tinh nghịch
  const crow = (st, hat) => p => {
    const B = '#3d4478', D = '#2c3160'; p.ball(0, .92, 0, .64, B, { sy: 1.12, seg: 16 }); p.ball(0, .85, .28, .46, '#7079b8', { sy: 1.1, sz: .75, seg: 12 }); p.box(0, .62, -.85, .55, .12, .9, D, { rx: .35 }); p.ball(0, 1.85, .06, .54, B, { seg: 16 });
    for (const s of [-1, 1]) { p.ball(s * .21, 1.97, .46, .19, '#ffffff', { seg: 10, sz: .6 }); p.ball(s * .18, 1.97, .58, .09, INK, { seg: 8 }); p.ball(s * .19, .16, .1, .1, '#ff9f43', { seg: 6 }); p.box(s * .19, 0, .2, .3, .1, .42, '#ff9f43'); p.ball(s * .36, 1.72, .4, .1, '#ff9fc4', { seg: 7, sz: .4 }); }
    p.cone(0, 1.72, .5, .2, .62, '#ffc21f', { rx: PI / 2, seg: 9 }); p.ring(0, 1.38, .02, .4, .13, '#ff4d5e', { rx: PI / 2, seg: 16 }); p.box(.3, .92, .56, .2, .5, .07, '#ff4d5e', { rz: .2 }); shiny(p, q => q.ball(0, 1.24, .56, .13, GD, { seg: 9 }));
    if (hat) { p.cyl(0, 2.22, .04, .5, .2, '#2f4a86', { seg: 16 }); p.cyl(0, 2.4, .04, .5, .2, '#3aa3dc', { r2: .62, seg: 16 }); p.ball(0, 2.24, .48, .4, '#22365f', { sy: .14, sz: .7, seg: 12 }); p.ball(0, 2.48, .56, .14, GD, { seg: 9, sz: .4 }); } else for (const s of [-1, 0, 1]) p.cone(s * .1, 2.28, -.02, .1, .42, D, { rz: -s * .5, seg: 6 });
    for (const s of [-1, 1]) p.part(s * .56, 1.28, 0, q => { q.ball(s * .1, -.42, 0, .24, D, { sy: 2.1, sz: 1.5, seg: 10 }); q.ball(s * .08, -.75, -.16, .16, B, { sy: 1.7, seg: 7 }); }, (g, t) => { g.rotation.z = s * (st.fly ? 1.5 + Math.sin(t * 17) * .75 : st.joy ? 1.9 + Math.sin(t * 11) * .35 : .14 + Math.sin(t * 2.4) * .05); });
  };
  // Quạ cho khung đặt cạnh sân lúc hỏi: ít tam giác, đứng yên, ôm cái thìa, nhãn dính đầy mình
  const quai = p => {
    const B = '#3d4478', D = '#2c3160'; p.ball(0, .92, 0, .66, B, { sy: 1.1, seg: 10 }); p.ball(0, .84, .34, .5, '#7079b8', { sy: 1.1, sz: .75, seg: 7 }); p.box(0, .6, -.85, .55, .12, .8, D, { rx: .35 }); p.ball(0, 1.78, .04, .55, B, { seg: 10 }); p.cyl(0, 1.26, .03, .6, .24, '#ff4d5e', { seg: 10, r2: .54 }); p.box(-.28, .86, .7, .18, .42, .06, '#ff4d5e', { rz: -.2 }); p.cone(0, 1.66, .5, .2, .62, '#ffc21f', { rx: PI / 2, seg: 7 });
    for (const s of [-1, 1]) { p.ball(s * .22, 1.94, .44, s < 0 ? .22 : .18, '#ffffff', { seg: 7, sz: .6 }); p.ball(s * .17, 1.95, s < 0 ? .575 : .55, .09, INK, { seg: 5 }); p.box(s * .22, 0, .15, .32, .12, .46, '#ff9f43'); }
    p.ball(-.68, 1.25, .1, .24, D, { sy: 2.1, sz: 1.4, seg: 7, rz: .9 }); p.ball(.62, .92, .3, .22, D, { sy: 2, sz: 1.4, seg: 7, rz: .5 }); for (const s of [-1, 0, 1]) p.cone(s * .1, 2.16, -.02, .1, .38, D, { rz: -s * .5, seg: 4 });
    p.box(.78, .5, .62, .1, .95, .07, ST, { rz: -.25 }); p.ball(.98, 1.56, .62, .25, ST, { sy: 1.3, sz: .35, seg: 7 }); for (const [x, y, z, w, a] of [[.12, .62, .74, .34, .25], [-.36, 2.2, .26, .3, -.35]]) { p.box(x, y, z, w, w * .7, .04, '#ffffff', { rz: a, flat: 1 }); p.box(x, y + w * .2, z + .02, w * .45, w * .3, .04, '#ee4350', { rz: a, flat: 1 }); }
  };
  const chick = sleep => p => { for (const [x, s] of [[-.62, 1], [.62, .92]]) p.at(x, 0, 0, 0, q => { q.ball(0, .4, 0, .44, '#5a62a0', { seg: 12 }); q.ball(0, .95, .05, .36, '#5a62a0', { seg: 12 }); q.cone(0, .9, .34, .12, .32, '#ffc21f', { rx: PI / 2, seg: 7 }); for (const e of [-1, 1]) if (sleep) q.box(e * .15, 1, .37, .16, .045, .05, INK, { rz: e * .25, flat: 1 }); else { q.ball(e * .15, 1.03, .3, .13, '#ffffff', { seg: 8 }); q.ball(e * .15, 1.03, .4, .06, INK, { seg: 6 }); } for (const e of [-1, 0, 1]) q.cone(e * .06, 1.24, 0, .05, .2, '#2c3160', { rz: -e * .5, seg: 5 }); }, s); };
  const nest = p => { const c = ['#8a5a34', '#a8733f', '#6f4527', '#b98549']; p.cyl(0, 0, 0, 1.9, .3, '#6f4527', { seg: 20 }); p.cyl(0, .28, 0, 1.75, .06, '#d8b27a', { seg: 20, flat: 1 }); for (let i = 0; i < 4; i++) p.ring(0, .2 + i * .2, 0, 1.95 + (i % 2) * .12, .2, c[i], { rx: PI / 2 + (i % 2 ? .04 : -.04), seg: 22 }); for (let i = 0; i < 22; i++) { const a = i * PI / 11; p.cyl(Math.cos(a) * 2.05, .25 + (i * 7 % 5) * .11, Math.sin(a) * 2.05, .055, 1.1, c[(i * 3) % 4], { rz: PI / 2 * (i % 2 ? .8 : 1.2), ry: -a + PI / 2 + (i % 3 - 1) * .4, seg: 5 }); } };
  const junk = p => [['thia', -1, .5, -.5, .5], ['dinh', .95, .6, -.5, -.6], ['khoa', .1, .5, -.75, .2], ['noi', -.35, .3, -.95, 0], ['dinh', -1.4, .6, .2, .9]].forEach(([k, x, y, z, r]) => tilt(p, x, y, z, 0, 0, r, q => q.at(0, 0, 0, 0, ART[k], .72)));
  const feather = p => tilt(p, 0, .1, 0, -.3, 0, .5, q => { q.ball(0, .8, 0, .34, '#2c3160', { sy: 2.3, sz: .22, seg: 12 }); q.cyl(0, -.3, .06, .045, 1.8, '#8f98d8', { seg: 5 }); });
  // con dấu: khối đúng chất liệu, có tay cầm cùng chất
  const STAMP = {
    go: p => { plank(p, 0, 0, 0, 1.7, .95, 1, 3); p.cyl(0, .95, 0, .2, .5, WL, { seg: 10 }); p.ball(0, 1.6, 0, .36, WD, { seg: 12 }); p.ring(0, 1.6, 0, .36, .03, WK, { seg: 16 }); }, nhua: p => { p.soft(0, 0, 0, 1.7, .95, 1, '#ff4f86', { b: .2 }); p.box(0, .38, .5, 1.3, .2, .04, '#ffd21f', { flat: 1 }); p.cyl(0, .92, 0, .2, .5, '#35b8f5', { seg: 10 }); p.ball(0, 1.6, 0, .36, '#5fd350', { seg: 12 }); },
    kl: p => shiny(p, q => { q.soft(0, 0, 0, 1.7, .95, 1, '#c3cfdd', { b: .1 }); for (const [x, w] of [[-.5, .2], [-.22, .08], [.5, .14]]) q.box(x, .12, .5, w, .72, .02, '#ffffff', { rz: -.35, flat: 1 }); q.cyl(0, .92, 0, .2, .5, SD, { seg: 12 }); q.ball(0, 1.6, 0, .38, ST, { seg: 16 }); }), em: p => { p.ball(0, .5, 0, .95, '#cfe6ff', { sy: .56, sz: .62, seg: 14 }); for (const s of [-1, 1]) p.ball(s * .72, .3, .1, .3, '#b3d6ff', { seg: 8 }); p.ball(0, 1.3, 0, .46, '#ffffff', { seg: 10, sy: .85 }); p.ball(.3, 1.12, .1, .3, '#eef6ff', { seg: 8 }); p.ball(-.3, 1.12, .1, .3, '#eef6ff', { seg: 8 }); },
  };
  const table = p => { p.box(0, 0, 0, 2.6, .95, 1.3, '#fff6e6'); p.box(0, .95, 0, 2.9, .16, 1.6, '#ee4350'); p.box(0, .25, .66, 1.8, .45, .04, '#ffcf45'); };

  // ============ các lượt chơi. X, Z: tâm khu bưu điện
  // 1. gõ thử từng món rồi mang tới đúng xe (mức 1, 2)
  const loadTrucks = async (m, lv) => {
    const kho = lv === 2 ? { go: [some(of('go', true), 1), some(of('go', false), 1)], nhua: [some(of('nhua', true), 1), some(of('nhua', false), 1)], kl: [some(of('kl', false), 1), ['khoa']] } : null, two = [pick(MK)];
    const ids = MK.flatMap(k => (kho ? (two.includes(k) ? kho[k].flat() : pick(kho[k])) : some(of(k, false), two.includes(k) ? 2 : 1))), bins = MK.map(truckBin);
    await m.sort({ key: 'xep-xe-' + lv, label: 'Xếp đồ lên xe gỗ, nhựa, kim loại', skill: 'kh.vatlieu', gap: 7, bins, items: ids.map(k => ({ k, bin: OBJ[k].m, build: thing(k, 1.05) })),
      ask: again => m.say(T.xe), show: async o => { const f = C.player.frozen; await m.say(O.q(o.k)); if (!f && C.player.frozen) return; await ring(m, OBJ[o.k].m); },
      explain: async (o, b) => { await m.say(O.not(b.id)); await ring(m, o.bin); await m.say([O.is(o.k), why(o.k)]); }, brief: async o => { await ring(m, o.bin); await m.say(O.is(o.k)); },
      placed: async o => { const b = bins.find(x => x.id === o.bin); m.carry(null); cargo(b._t.g, o.k, b.n++); G.sfx('pop'); await m.say(o.k === 'butchi' ? [O.is(o.k), O.pencil] : O.is(o.k)); },
      after: async () => { await Promise.all([m.say(T.di), drive(m, bins)]); } });
  };
  // 1b. mức 3: hàng đã nằm sẵn trên thảm của từng xe, có món nằm nhầm
  const wrongTruck = async (m, X, Z) => {
    const COL = { go: '#e8c08c', nhua: '#ffd0e0', kl: '#d3dde9' }, pos = [-7.4, 0, 7.4], order = G.shuffle(MK), ts = order.map((k, i) => ({ id: k, n: 0, r: m.prop(p => p.part(0, 0, 0, truck(k)), X + pos[i], 0, Z + 1.3, { sr: 2 }) })), mats = order.map((k, i) => m.prop(p => { p.soft(0, -.06, 0, 6.7, .12, 6.6, COL[k], { b: .05 }); }, X + pos[i], 0, Z + 6.3, { shadow: false }));
    ts.forEach(t => { t._t = { g: t.r.g }; }); const stock = {}; MK.forEach(k => { stock[k] = [...some(of(k, true), k === 'kl' ? 1 : 2), ...some(of(k, false), 2)].slice(0, 3); });
    // mỗi xe hai món đúng, một món của xe kế bên
    const items = order.flatMap((k, i) => { const w = order[(i + 1) % 3]; return [{ k: stock[k][0], ok: false }, { k: stock[k][1], ok: false }, { k: stock[w][2], ok: true }].map(o => ({ ...o, on: k, i })); }), S3 = [[-1.75, 4.6], [1.75, 4.6], [0, 7.9]];
    order.forEach((k, i) => G.shuffle(S3).forEach(([x, z], j) => { const o = items.filter(q => q.on === k)[j]; o.sx = X + pos[i] + x; o.sz = Z + z; }));
    items.forEach(o => { o.build = thing(o.k, 1.12); o.y = .3; });
    await m.collect({ key: 'nham-xe', label: 'Tìm món xếp nhầm xe', skill: 'kh.vatlieu', items, spots: items.map(o => ({ x: o.sx, z: o.sz })), shot: { x: X, z: Z + 5.6, y: 1.4, yaw: 0, dist: 24, pitch: .68 },
      ask: again => { if (!again) C.W.pads.forEach(s => { if (s.o.sx != null) s.to(s.o.sx, s.o.sz); }); return m.say(T.nham); },
      explain: o => m.say([O.is(o.k), T.dung]), brief: o => m.say([O.is(o.k), T.nham]),
      found: async o => { const t = ts.find(a => a.id === OBJ[o.k].m), r = m.prop(ART[o.k], o.sx, 0, o.sz); await Promise.all([ring(m, OBJ[o.k].m, { x: o.sx, y: 3.6, z: o.sz }), r.move(t.r.x - .5, 1, t.r.z, 800, 2.5)]); r.remove(); cargo(t.r.g, o.k, t.n++); await m.say(O.is(o.k)); if (o.k === 'butchi') await m.say(O.pencil); }, after: T.di });
    mats.forEach(r => r.remove()); const x0 = ts.map(t => t.r.g.position.x); G.sfx('star'); await m.tween(1400, u => ts.forEach((t, i) => { t.r.g.position.x = x0[i] + u * u * 36; })); ts.forEach(t => t.r.remove());
  };
  // chiếc lông đen
  const clueFeather = async (m, X, Z) => { C.freeze(true); const f = m.prop(feather, X, 7, Z + 5); m.shot({ x: X, z: Z + 5, y: 1.5, yaw: 0, dist: 11, pitch: .38 }); await Promise.all([m.tween(1500, u => { f.g.position.set(X + Math.sin(u * 7) * .9 * (1 - u), .14 + 7 * (1 - u), Z + 5); f.g.rotation.z = Math.sin(u * 9) * .5 * (1 - u); }), m.say(T.long)]); f.remove(); m.shot(null); C.freeze(false); };

  // 2a. mức 1: nhặt đồ kim loại cho gara
  const metalHunt = async (m, X, Z) => {
    const items = [...of('kl', false).map(k => ({ k, ok: true })), ...some([...of('go', false), ...of('nhua', false)], 3).map(k => ({ k, ok: false }))].map(o => ({ ...o, y: .4, build: thing(o.k, 1.25) }));
    await m.collect({ key: 'nhat-kl', label: 'Nhặt đồ kim loại', skill: 'kh.vatlieu', items, spots: G.shuffle(SPOT.slice(0, 6)).map(([x, z]) => ({ x: X + x, z: Z + 8 + z })), ask: again => m.say(again ? [O.clue('kl'), T.nhat] : [T.can, O.clue('kl'), T.nhat]),
      explain: async o => { await ring(m, OBJ[o.k].m); await m.say([O.is(o.k), O.not('kl')]); }, brief: o => m.say(O.is(o.k)), found: async o => { await ring(m, 'kl'); await m.say(O.is(o.k)); } });
  };
  const SPOT = [[-8.6, -4.4], [-2.9, -4.8], [2.9, -4.8], [8.6, -4.4], [-5.6, .6], [5.6, .6], [0, -.6]];
  // 2b. mức 2, 3: băng chuyền hộp kín, búa gõ, bé chọn con dấu theo tiếng
  const stampBelt = async (m, lv, X, Z) => {
    const h = {}, kinds = lv === 2 ? MK : [...MK, 'em'], n = lv === 2 ? 4 : 5; let ks; do ks = G.shuffle([...kinds, pick(MK)]); while (ks.some((k, i) => k === ks[i - 1]));
    let put = [], cur = 0, box = [], z0 = 0, x0 = 0; const px = i => x0 + (cur - i) * 2.75, lay = () => box.forEach((b, i) => { b.x = px(i); b.g.position.x = b.x; }), slide = () => Promise.all(box.map((b, i) => b.move(px(i), .85, z0, 420)));
    const mark = (i, k) => { const g = meshOf(q => q.at(0, 0, 0, 0, STAMP[k], .42), -.45, .55, .95); g.name = 'dau'; box[i].g.add(g); put[i] = k; }, clear = () => { put = []; cur = 0; box.forEach(b => [...b.g.children].filter(c => c.name === 'dau').forEach(c => b.g.remove(c))); lay(); };
    const now = () => (cur < n ? knock(m, box[cur].g, ks[cur]) : null);
    await m.make({ key: 'dau-' + lv, label: 'Nghe tiếng gõ, đóng dấu chất liệu', skill: 'kh.vatlieu', shot: { z: -1.6, y: 2, dist: 23.5, pitch: .52 }, okAt: [9.4, 3.4],
      build: api => {
        x0 = api.at.x; z0 = api.at.z - 5.4; h.belt = api.prop(p => { p.box(0, 0, 0, 24, .62, 2.3, '#7f8ea3'); p.box(0, .62, 0, 24, .14, 2, '#3d4358'); for (let i = 0; i < 23; i++) p.box(-11.45 + i * 1.04, .77, 0, .1, .02, 1.9, '#5f6880', { flat: 1 }); for (let i = 0; i < 8; i++) p.cyl(-10.5 + i * 3, .32, 1.12, .24, .08, '#ffd23f', { rx: PI / 2, seg: 12 }); }, 0, 0, -5.4, { shadow: false });
        box = ks.map((k, i) => m.prop(crate(...BOX[i]), px(i), .85, z0, { shadow: false })); const g = lv === 2 ? 6 : 5.2;
        kinds.forEach((k, i) => api.pad((i - (kinds.length - 1) / 2) * g, -.2, '', async () => { if (cur >= n) return; G.sfx('pop'); mark(cur, k); cur++; await slide(); if (cur < n) await now(); else await m.say(C.T0.tick); }, { build: p => p.at(0, 0, -1.75, 0, STAMP[k], 1.05), y: 1.6 }));
        api.pad(lv === 2 ? -3.4 : -5.2, 5, '🔨', now, { color: '#fff3b0', y: 1.3 }); api.pad(-9.8, 3.4, '↩️', async () => { if (!cur) return; cur--; [...box[cur].g.children].filter(c => c.name === 'dau').forEach(c => box[cur].g.remove(c)); put.length = cur; await slide(); await now(); }, { color: '#ffb98a', y: 1.3 });
      },
      check: () => { const i = put.findIndex((k, j) => k !== ks[j]); return i >= 0 ? { i, k: put[i] } : put.length < n ? { few: n - put.length } : true; }, reset: clear,
      wrong: () => { clear(); ks.forEach((k, i) => mark(i, i === 1 ? kinds.find(x => x !== k) : k)); cur = n; lay(); }, solve: async fast => { clear(); for (let i = 0; i < n; i++) { if (!fast) await now(); mark(i, ks[i]); cur++; await slide(); } },
      ask: async again => { const f = C.player.frozen; await m.say(again ? T.dau : lv === 2 ? [T.kin, T.dau] : [T.kin, T.dau, T.em]); if (!f && C.player.frozen) return; await now(); },
      explain: async r => { if (r.few) return m.say(O.left(r.few)); cur = r.i; lay(); await knock(m, box[r.i].g, ks[r.i]); await m.say([...(r.k === 'em' ? [] : [O.not(r.k)]), ks[r.i] === 'em' ? T.em : O.clue(ks[r.i])]); } });
    box.forEach(b => b.remove()); h.belt.remove();
  };

  // chở đồ kim loại tới gara
  const toGarage = async m => {
    const g = C.blocks.garage, stop = { x: g.x, z: g.z + 20.6 }; await m.ride('truck'); const c = C.player.car; if (c) ['noi', 'thia', 'dinh'].forEach((k, i) => c.g.add(meshOf(ART[k], 0, 2.95, .1 - i * .95, .8)));
    await m.go(stop, { say: T.cho, icon: '🔧' }); m.unride(); m.car = c;
  };
  const talkRabbit = async (m, lv) => { const g = C.blocks.garage, n = C.who('ngarage'); C.freeze(true); m.npcTo('ngarage', g.x - 7.5, g.z + 2.6, 7).catch(() => {}); m.clean(() => { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; }); m.shot({ x: g.x - 4, z: g.z + 5, y: 1.8, yaw: 0, dist: 14, pitch: .36 }); await Promise.all([m.walk(g.x - .5, g.z + 9.5), m.say(lv === 2 ? T.nua : T.tho, 'ngarage')]); m.shot(null); C.freeze(false); };
  // 3a. mức 1: bé tự tới gõ hai hộp, rồi chọn hộp đựng đồ kim loại
  const twoBoxes = async m => {
    const ids = [pick(of('kl', false)), pick([...of('go', false), ...of('nhua', false)])], opt = ids.map((k, i) => ({ k, ok: !i, y: 2, c: BOX[i], build: p => p.at(0, 0, -2.05, 0, crate(...BOX[i]), 1.15) })), box = s => ({ position: { x: s.x, z: s.z - 2.05 }, get rotation() { return s.pad.g.rotation; } });
    const st = await m.stage({ at: 'garage' }, { n: 2 }), sp = G.shuffle(m.lay(2, st.at, {})), S = opt.map((o, i) => { o.sx = sp[i].x; o.sz = sp[i].z; return m.station(o, sp[i].x, sp[i].z, i); }); S.forEach(s => s.cls('off', true));
    await Promise.all([st.back(), m.say(T.go)]); while (C.player.frozen) C.freeze(false);
    while (S.some(s => !s.off)) { const s = await m.step(() => S, { bot: l => l[0], nag: () => m.say(T.go).catch(() => {}) }); C.freeze(true); s.off = true; await knock(m, box(s), fxOf(s.o.k)); while (C.player.frozen) C.freeze(false); }
    S.forEach(s => s.kill()); m.unstage();
    const each = async () => { const f = C.player.frozen, l = C.W.pads.filter(s => s.o.sx != null && s.o.k).sort((a, b) => a.x - b.x); for (const s of l) { if (!f && C.player.frozen) return; await knock(m, box(s), fxOf(s.o.k)); } };
    await m.choose({ at: 'garage', key: 'hop-kin', label: 'Nghe tiếng gõ, tìm hộp đồ kim loại', skill: 'kh.vatlieu', options: opt, ask: async again => { if (!again) C.W.pads.forEach(s => { if (s.o.sx != null) s.to(s.o.sx, s.o.sz); }); await m.say(T.hop); if (again) await each(); },
      explain: async o => { await knock(m, box(C.W.pads.find(s => s.o === o)), fxOf(o.k)); await m.say([O.not('kl'), O.clue('kl')]); }, brief: async o => { await knock(m, box(C.W.pads.find(s => s.o === o)), fxOf(o.k)); await m.say(O.clue('kl')); }, after: async o => { await open(m, o.k, C.W.pads.find(s => s.o === o)); } });
    return ids[0];
  };
  // hộp mở ra, đồ bên trong bật lên
  const open = async (m, k, s) => { const r = m.prop(thing(k, 1.2), s.x, .6, s.z - 1.2); G.sfx('star'); await Promise.all([r.move(s.x, 2.3, s.z - 1.6, 600, .8), m.say(O.is(k))]); r.remove(); };
  // 3b. mức 2: tìm đồ kim loại giữa những đồ sơn màu dễ nhầm
  const paint = async m => {
    const k = pick(['khoa', 'khoa', 'noi', 'thia', 'dinh']); await m.choose({ at: 'garage', key: 'kl-' + k, label: `${cap(OBJ[k].name)}: kim loại`, skill: 'kh.vatlieu', options: [k, pick(['butchi', 'thuoc']), pick(['coc', 'luoc'])].map((q, i) => ({ k: q, ok: !i, y: 2, build: onPad(q) })), ask: T.do,
      explain: async o => { await ring(m, OBJ[o.k].m); await m.say([O.not('kl'), why(o.k)]); }, brief: o => m.say([O.is(o.k), O.clue('kl')]), after: async o => { await ring(m, 'kl'); await m.say(O.is(o.k)); } }); return k;
  };
  // 3c. mức 3: nghe tiếng gõ trong hộp kín, suy ra chất liệu rồi suy ra món đồ
  const guess = async m => {
    const g = C.blocks.garage, ks = MK.map(q => pick(of(q, q !== 'kl' ? true : undefined))), k = pick(ks); let b = null; const box = () => b || (b = m.prop(crate(...BOX[4]), g.x + 5.2, 0, g.z + 11.6, { sr: 1.2 }));
    await m.choose({ at: 'garage', key: 'trong-hop-' + k, label: `Nghe tiếng gõ, đoán ${OBJ[k].name}`, skill: 'kh.vatlieu', options: ks.map(q => ({ k: q, ok: q === k, y: 2, build: onPad(q) })), ask: async () => { const f = C.player.frozen; box(); await m.say(T.gi); if (!f && C.player.frozen) return; await knock(m, box().g, OBJ[k].m); },
      explain: async o => { await m.say(O.is(o.k)); await knock(m, box().g, OBJ[k].m); await m.say(O.clue(OBJ[k].m)); }, brief: async () => { await knock(m, box().g, OBJ[k].m); await m.say(O.clue(OBJ[k].m)); }, after: async () => { await open(m, k, { x: b.x, z: b.z + 1.2 }); b.remove(); } }); return OBJ[k].m === 'kl' ? k : 'thia';
  };
  // Quạ sà xuống, gắp món kim loại lấp lánh rồi bay về phía bưu điện; bé lên xe đuổi theo
  const theft = async (m, k, X, Z) => {
    const g = C.blocks.garage, x = g.x + 1.5, z = g.z + 5.4, st = { fly: 1 }; C.freeze(true); const it = m.prop(thing(k, 1.1), x + 1.9, 0, z), q = m.prop(crow(st), x + 9, 7, z - 2, { s: 1.15 }); m.shot({ x: x + .6, z, y: 1.9, yaw: 0, dist: 12, pitch: .3 });
    await q.move(x, 0, z, 1200); st.fly = 0; G.sfx('pop'); await m.say(T.qua, 'qua'); st.fly = 1; await Promise.all([q.move(x + 16, 9, z - 1, 1500), it.move(x + 16.2, 7.6, z, 1500), m.say(T.duoi)]); q.remove(); it.remove();
    if (m.car) { const c = m.car; C.scene.remove(c.g); C.W.garage = C.W.garage.filter(a => a !== c); } m.shot(null); C.freeze(false);
    await m.ride('truck', { at: { x: g.x + 4, z: g.z + 15 } }); await m.go({ x: X, z: Z + 20.6 }, { icon: '🐦‍⬛' }); const xe = C.player.car; m.unride(); if (xe) { C.scene.remove(xe.g); C.W.garage = C.W.garage.filter(a => a !== xe); }
  };

  // 4a. săn đồ phát ra tiếng (mức 1, 2)
  const soundHunt = async (m, lv, X, Z) => {
    const items = [...some(NOISY, lv === 1 ? 3 : 4).map(k => ({ k, ok: true })), ...some(SOFT, lv === 1 ? 2 : 3).map(k => ({ k, ok: false }))].map(o => ({ ...o, y: .4, build: thing(o.k, 1.25) }));
    await m.collect({ at: 'post', key: 'san', label: 'Tìm đồ phát ra tiếng, không nhầm đồ mềm', skill: 'kh.amthanh', items, spots: G.shuffle(SPOT.slice(0, 7)).slice(0, items.length).map(([x, z]) => ({ x: X + x, z: Z + 8 + z })), ask: again => m.say(again ? T.san : [T.suyt, T.san]),
      explain: o => m.say([SND[o.k].say, O.soft]), brief: o => m.say(SND[o.k].say), found: async o => { await ring(m, o.k); await m.say(SND[o.k].say); } });
  };
  // 4b. mức 3: nghe hai tiếng liền, đi tới hai món theo đúng thứ tự
  const twoSounds = async m => {
    let ks; do ks = some(NOISY, 4); while (ks.includes('chuong') && ks.includes('noi2')); const seq = ks.slice(0, 2), play = async () => { const f = C.player.frozen; for (const k of seq) { if (!f && C.player.frozen) return; await ring(m, k); await m.nap(450); } };
    await m.order({ at: 'post', key: 'hai-tieng', label: 'Nghe hai tiếng, tìm đúng thứ tự', skill: 'kh.amthanh', items: ks.map((k, i) => ({ k, pos: i < 2 ? i : undefined, y: 2, build: onPad(k, 1.2) })), ask: async again => { const f = C.player.frozen; await m.say(again ? T.hai : [T.suyt, T.hai]); if (!f && C.player.frozen) return; await play(); },
      explain: async (o, p) => { await m.say(SND[o.k].say); await ring(m, seq[p]); }, brief: async (o, p) => { await ring(m, seq[p]); await m.say(SND[seq[p]].say); }, placed: async o => { await ring(m, o.k); await m.say(SND[o.k].say); } });
  };
  // Quạ nấp sau đống bưu kiện, thò đầu ra đố bé
  const peek = async (m, h, X, Z, line) => { C.freeze(true); const st = { joy: 1 }, q = m.prop(crow(st), X - 2.6, -2, Z - .8, { s: 1.15 }); m.shot({ x: X - .8, z: Z, y: 2, yaw: 0, dist: 12, pitch: .3 }); G.sfx('pop'); await q.move(X - 2.6, .2, Z - .2, 500); await m.say(line, 'qua'); await q.move(X - 2.6, -3.2, Z - .8, 350); q.remove(); await h.pile.move(X + 3.3, 0, Z - .7, 400, .5); m.shot(null); C.freeze(false); };
  // 5a. mức 2: Quạ giả tiếng, bé tìm món kêu như thế
  const mimic = async (m, h, X, Z) => {
    await peek(m, h, X, Z, T.do1); const k = pick(['chuong', 'trong', 'coi']); await m.choose({ at: 'post', key: 'keu-' + k, label: 'Đồ vật kêu ' + SND[k].w, skill: 'kh.amthanh', options: [k, ...SND[k].no].map((a, i) => ({ k: a, ok: !i, y: 2, build: onPad(a) })), ask: async () => { const f = C.player.frozen; await ring(m, k, { x: X + 3.3, y: 4.6, z: Z }); if (!f && C.player.frozen) return; await m.say(O.which(SND[k].w)); },
      explain: async o => { await m.say(SND[o.k].say); await ring(m, k, { x: X + 3.3, y: 4.6, z: Z }); }, brief: () => m.say(SND[k].say), after: async o => { await ring(m, o.k); await m.say(SND[o.k].say); } }); await h.pile.move(X, 0, Z - .7, 350, .5);
  };
  // 5b. mức 3: Quạ cho hai điều "không phải", bé suy ra món còn lại
  const riddle = async (m, h, X, Z) => {
    await peek(m, h, X, Z, T.do2); const ks = MK.map(a => pick(of(a))), k = pick(ks), no = MK.filter(a => a !== OBJ[k].m);
    await m.choose({ at: 'post', key: 'khong-phai-' + OBJ[k].m, label: `Không phải ${no.map(a => MATS[a][0]).join(', không phải ')}`, skill: 'kh.vatlieu', options: ks.map(a => ({ k: a, ok: a === k, y: 2, build: onPad(a) })), ask: async () => { const f = C.player.frozen; await m.say(no.map(O.not), 'qua'); if (!f && C.player.frozen) return; await m.say(T.ay); },
      explain: o => m.say([O.is(o.k), O.not(OBJ[o.k].m)]), brief: o => m.say([O.is(o.k), O.clue(OBJ[k].m)]), after: o => m.say(O.is(o.k)) }); await h.pile.move(X, 0, Z - .7, 350, .5);
  };

  // tổ Quạ lộ ra sau đống bưu kiện
  const reveal = async (m, h, X, Z) => {
    C.freeze(true); m.shot({ x: X + .8, z: Z + 2.4, y: 1.6, yaw: 0, dist: 13, pitch: .4 }); G.sfx('pop'); h.nest = m.prop(nest, X, 0, Z + 1.8, { sr: 2.2 }); h.junk = m.prop(junk, X, .3, Z + 1.9, { shadow: false }); h.kid = m.prop(chick(false), X, .35, Z + 2.5, { shadow: false }); mum(m, h, X, Z);
    C.pal.spot = { x: X - 7.4, z: Z + 5.6 }; await Promise.all([m.walk(X - 5, Z + 5.4), h.pile.move(X - 9.6, 0, Z - .2, 800, 1.6), m.say(T.to)]); await Promise.all([ring(m, 'kl', { x: X, y: 3.8, z: Z + 2 }), m.tween(900, u => { h.junk.g.rotation.z = Math.sin(u * PI * 8) * .05; h.kid.g.position.y = .49 + Math.abs(Math.sin(u * PI * 4)) * .25; })]); await m.say(T.ngu, 'qua'); C.pal.spot = null; m.shot(null); C.freeze(false);
  };
  const asleep = (m, h, X, Z) => { h.kid.remove(); h.kid = m.prop(chick(true), X, .35, Z + 2.5, { shadow: false }); h.zz = m.label('<div class="CT-c bare">💤</div>', { x: X + 1.6, y: 3.4, z: Z + 2 }, { far: 300, ref: 14, max: .7 }); };
  const mum = (m, h, X, Z) => { h.crow = m.prop(crow(h.st = {}), X + 3.9, 0, Z + 2.6, { s: 1.15, ry: -.4 }); };
  // 6a. mức 1, 2: chọn đồ lót tổ rồi bấm dấu tích để thử xem tổ còn kêu không
  const nestMake = async (m, h, lv, X, Z) => {
    const ks = G.shuffle([...some(SOFT, lv + 1), ...some(NOISY, lv + 1)]), n = ks.length, inn = new Set(), g = n > 4 ? 3.9 : 5, xs = ks.map((_, i) => (i - (n - 1) / 2) * g); let ps = [], at = null;
    const slot = i => [(i - (n - 1) / 2) * (n > 4 ? .62 : .85), .5, 1.05 - 7.3 + (i % 2) * .25], home = i => [xs[i], 0, -2.1 - .2], go = (i, to, ms = 520) => { const r = ps[i], [x, y, z] = to ? slot(i) : home(i), s0 = r.g.scale.x, s1 = to ? .72 : 1.2; return Promise.all([r.move(at.x + x, y, at.z + z, ms, 2.4), m.tween(ms, u => r.g.scale.setScalar(s0 + (s1 - s0) * u))]); };
    const set = (i, v, ms) => { if (v) inn.add(i); else inn.delete(i); return go(i, v, ms); }, wake = k => Promise.all([ring(m, k, { x: X, y: 3.9, z: Z + 2 }), m.tween(900, u => { h.kid.g.position.y = .49 + Math.abs(Math.sin(u * PI * 4)) * .3; })]);
    await h.junk.move(X - 9.6, 1, Z + 1.6, 600, 3); h.junk.remove(); h.crow.remove();
    await m.make({ at: 'post', key: 'lot-to-' + lv, label: 'Lót tổ bằng đồ không kêu', skill: 'kh.amthanh', okAt: [9.4, 6], shot: { z: -2, y: 1.8, dist: 23, pitch: .56 }, build: api => { at = api.at; ps = ks.map((k, i) => { const [x, y, z] = home(i); return api.prop(ART[k], x, y, z, { s: 1.2 }); }); ks.forEach((k, i) => api.pad(xs[i], -.2, '', async () => { const v = !inn.has(i); await set(i, v); if (v) await ring(m, fxOf(k), { x: X, y: 3.9, z: Z + 2 }); }, { build: () => {}, r: 1.6, y: 1.6 })); },
      check: () => { const bad = [...inn].find(i => !SND[ks[i]].em), miss = ks.findIndex((k, i) => SND[k].em && !inn.has(i)); return bad != null ? { bad: ks[bad] } : miss >= 0 ? { miss: ks[miss] } : true; }, reset: () => { [...inn].forEach(i => set(i, false).catch(() => {})); },
      wrong: () => { ks.forEach((k, i) => { if (!SND[k].em && !inn.size) set(i, true).catch(() => {}); }); }, solve: async fast => { for (let i = 0; i < n; i++) if (inn.has(i) !== !!SND[ks[i]].em) { const w = set(i, !!SND[ks[i]].em, fast ? 200 : 520); if (!fast) { await w; await m.nap(300); } else await w; } },
      ask: T.vao, explain: async r => { if (r.bad) await wake(r.bad); await m.say([SND[r.bad || r.miss].say, T.vao]); }, brief: r => m.say(SND[r.bad || r.miss].say), after: () => { G.sfx('star'); ps.forEach((r, i) => { if (!inn.has(i)) r.remove(); }); asleep(m, h, X, Z); } }); mum(m, h, X, Z);
  };
  // 6b. mức 3: đồ trong tổ đem chia, mềm thì ở lại tổ, cứng thì về đúng xe
  const nestSort = async (m, h, X, Z) => {
    [h.nest, h.junk, h.kid, h.crow].forEach(r => r.remove()); const bins = MK.map(truckBin), nb = { id: 'em', y: 2, n: 0, build: p => { p.part(0, 0, -3, q => { nest(q); q.at(0, .35, .7, 0, chick(false)); }); nb._t = p.parts[p.parts.length - 1]; } }, ks = [...some(SOFT, 2), ...some([pick(of('kl')), pick(of('go')), pick(of('nhua').filter(k => k !== 'vit'))], 2)]; const all = [nb, ...bins], got = [];
    await m.sort({ at: 'post', key: 'chia-to', label: 'Mềm để lại tổ, cứng về đúng xe', skill: 'kh.vatlieu', bins: all, items: ks.map(k => ({ k, bin: OBJ[k] ? OBJ[k].m : 'em', build: thing(k, 1.05) })), ask: () => m.say([T.mem, T.cung]), show: o => ring(m, fxOf(o.k)),
      explain: async (o, b) => { if (o.bin === 'em') return m.say([SND[o.k].say, T.mem]); await m.say(b.id === 'em' ? T.cung : O.not(b.id)); await ring(m, o.bin); await m.say([O.is(o.k), why(o.k)]); }, brief: o => m.say(o.bin === 'em' ? SND[o.k].say : O.is(o.k)),
      placed: async o => { const b = all.find(x => x.id === o.bin); m.carry(null); if (o.bin === 'em') { got.push(o.k); b._t.g.add(meshOf(ART[o.k], b.n++ ? 1 : -1, .4, -.45, .85)); } else cargo(b._t.g, o.k, b.n++); G.sfx('pop'); await m.say(o.bin === 'em' ? SND[o.k].say : O.is(o.k)); }, after: () => drive(m, bins) });
    h.nest = m.prop(p => { nest(p); got.forEach((k, i) => p.at(i ? 1 : -1, .4, -.45, 0, ART[k], .85)); }, X, 0, Z + 1.8, { sr: 2.2 }); mum(m, h, X, Z); h.kid = m.prop(chick(true), X, .35, Z + 2.5, { shadow: false }); asleep(m, h, X, Z);
  };
  // kết: quạ con ngủ, Quạ trả nhãn, đội mũ bưu tá, đóng dấu cho bưu kiện
  const finale = async (m, h, X, Z) => {
    C.freeze(true); const n = C.who('npost'); m.clean(() => { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; }); n.x = X - 5.4; n.z = Z + 4.6; n.yaw = .5; m.shot({ x: X + .4, z: Z + 3, y: 1.7, yaw: 0, dist: 14.5, pitch: .34 }); if (!C.auto) await m.walk(X - 2.6, Z + 5.6); else C.tp(X - 2.6, Z + 5.6);
    C.pal.spot = { x: X - 3.9, z: Z + 6.2 }; C.player.yaw = .3; await m.say(T.ngon); h.st.joy = 1; await m.say(T.tra, 'qua'); h.st.joy = 0;
    // nhãn bay về đống bưu kiện, bàn đóng dấu hiện ra
    G.sfx('star'); h.pile.remove(); h.pile = m.prop(pile(true), X - 9.6, 0, Z - .2, { sr: 2 }); h.crow.remove(); const st = {}; h.crow = m.prop(crow(st, true), X + 4.6, 0, Z + 2, { s: 1.15, ry: -.25 }); m.prop(table, X + 4.9, 0, Z + 4, { sr: 1.5 }); const s = m.prop(p => p.at(0, 0, 0, 0, STAMP.kl, .5), X + 5.9, 1.1, Z + 4.1, { shadow: false });
    await m.say(T.lam); st.joy = 1;
    for (let i = 0; i < 2; i++) { const b = m.prop(parcel(1.1, .8, .9, BOX[i + 1][0], BOX[i + 1][1], false), X + 4.4, 1.1, Z + 4.1, { shadow: false }); await s.move(X + 4.4, 1.95, Z + 4.1, 350, .7); G.sfx('pop'); const l = m.prop(parcel(1.1, .8, .9, BOX[i + 1][0], BOX[i + 1][1], true), X + 4.4, 1.1, Z + 4.1, { shadow: false }); b.remove(); await s.move(X + 5.9, 1.1, Z + 4.1, 300, .7); await l.move(X + 1.6 + i * 1.5, 0, Z + 5.4, 450, 1.4); }
    C.freeze(false);
  };

  const steps = async (m, lv) => {
    const b = C.blocks.post, X = b.x, Z = b.z, h = { pile: m.prop(pile(false), X + 13.2, 0, Z + 1.6, { sr: 2 }) };
    const face = () => { const P = C.player; if (P.held) P.held.children.forEach(c => { c.rotation.y = -P.yaw; }); }; C.W.ticks.add(face); m.clean(() => C.W.ticks.delete(face));      // món đội trên đầu luôn quay mặt về máy quay, không bị nhìn nghiêng thành sợi chỉ
    // khởi động: từng chất liệu có dấu hiệu gì, gõ kêu thế nào
    if (lv < 3) { C.freeze(true); const ts = MK.map((k, i) => m.prop(p => p.part(0, 0, 0, truck(k)), X + (i - 1) * 7, 0, Z + 1.5, { sr: 2 })); const di = m.walk(X, Z + 14); di.catch(() => {}); /* hai bé đứng sau máy quay, không che xe */ for (let i = 0; i < 3; i++) { m.shot({ x: X + (i - 1) * 7, z: Z + 2.4, y: 1.5, yaw: 0, dist: 11, pitch: .3 }); await m.say(O.clue(MK[i])); await ring(m, MK[i], { x: X + (i - 1) * 7, y: 4, z: Z + 1.5 }); } await di; ts.forEach(t => t.remove()); m.shot(null); C.freeze(false); await loadTrucks(m, lv); }
    else await wrongTruck(m, X, Z);
    await clueFeather(m, X, Z);
    if (lv === 1) await metalHunt(m, X, Z); else await stampBelt(m, lv, X, Z);
    await toGarage(m); h.pile.remove(); h.pile = m.prop(pile(false), X, 0, Z - .7, { sr: 2 });
    await talkRabbit(m, lv); const k = lv === 1 ? await twoBoxes(m) : lv === 2 ? await paint(m) : await guess(m); await theft(m, k, X, Z);
    if (lv < 3) await soundHunt(m, lv, X, Z); else await twoSounds(m);
    if (lv === 2) await mimic(m, h, X, Z); if (lv === 3) await riddle(m, h, X, Z);
    await reveal(m, h, X, Z); if (lv < 3) await nestMake(m, h, lv, X, Z); else await nestSort(m, h, X, Z);
    await finale(m, h, X, Z);
  };

  const lines = () => [...Object.values(T), O.soft, O.pencil, ...MK.flatMap(k => [O.clue(k), O.not(k)]), ...Object.keys(OBJ).flatMap(k => [O.q(k), O.is(k)]), ...Object.values(SND).map(s => s.say), ...['chuong', 'trong', 'coi'].map(k => O.which(SND[k].w)), ...[1, 2, 3, 4, 5].map(O.left)];
  C.mission({ id: 'c_sort', kid: 'bum', thay: 'ch_sort', area: 'kh', skill: 'kh.vatlieu', title: 'Tổ quạ keng keng', icon: '📦', giver: 'npost', levels: 3, total: [5, 6, 6], story, end, steps, lines, quai });
})();


// Nhiệm vụ "Máy Âm và chữ s chạy trốn" (c_sounds, thay bài Xưởng Âm ở Chương 3): Máy Âm kêu từng âm, bé ghép thành từ thì ra đồ thật.
// ck, ll, ss là MỘT viên hai mặt chung một miệng. Rắn Xì và Ong Vo giành nhau chữ s, vì s có lúc đọc /s/, có lúc đọc /z/. Bé đọc mẩu giấy để tìm hai bạn, chia từ cho đúng bạn, rồi ghép "kiss": Máy Âm thơm má Thỏ.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', SUN = '#ffcb45', CORAL = '#ff6f61', MINT = '#6fd3bd', CREAM = '#fff8e6', ROSE = '#e8457a', SKY = '#bfe6ff';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], VOW = 'aeiou', quiet = p => Promise.resolve(p).catch(() => {});
  // cách viết âm rời y như bài cũ (đã thu giọng)
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', ss: 'ssss', t: 'tuh', u: 'uh', z: 'zzzz' };
  const S = x => EN(SND[x]), cut = w => w.match(/ck|ll|ss|./g), same = (a, b) => SND[a] === SND[b];

  // ---------- kho từ, kho câu của bài cũ
  const NEAR = { duck: ['doll', 'bug'], bell: ['bed', 'doll'], doll: ['duck', 'log'], log: ['leg', 'lock'], leg: ['log', 'bed'], bug: ['bus', 'leg'], red: ['bed', 'leg'], sock: ['lock', 'kiss'] };
  const MISS = { duck: ['dock', 'doll'], bell: ['ball', 'back'], doll: ['dull', 'duck'], log: ['leg', 'lock'], leg: ['lag', 'log'], bug: ['bag', 'bat'], red: ['rod', 'bed'], sock: ['sack', 'lock'] };
  const ALL = ['duck', 'bell', 'doll', 'log', 'leg', 'bug', 'red', 'sock', 'bed', 'lock', 'bus'], TWO = ['duck', 'bell', 'doll', 'sock'], ONE = ['log', 'leg', 'bug', 'red'];
  const SENT = [
    { k: 'bug', t: 'The bug is red.', key: ['bug', 'red'], tip: 'Con nhìn màu của con bọ nhé.', ok: 'bugR', bad: ['bugB', 'hatR'], more: 'hatB' },
    { k: 'cat', t: 'The cat is on the bed.', key: ['cat', 'bed'], tip: 'Con tìm con vật và chỗ nằm của nó nhé.', ok: 'cat-bed', bad: ['dog-bed', 'cat-log'], more: 'dog-log' },
    { k: 'dog', t: 'The dog is on the log.', key: ['dog', 'log'], tip: 'Con tìm con vật và chỗ đứng của nó nhé.', ok: 'dog-log', bad: ['cat-log', 'dog-bed'], more: 'cat-bed' },
    { k: 'bus', t: 'I go to the bus.', key: ['bus'], ok: 'bus', bad: ['bed', 'log'] },          // "I" là chính bé: bé đi tới xe buýt
  ];
  const wordsOf = t => t.toLowerCase().replace('.', '').split(' '), TRICKY = ['i', 'the', 'to', 'no', 'go', 'into'];
  const SZ = [{ w: 'is', z: 1, p: ['i', 'z'] }, { w: 'has', z: 1, p: ['h', 'a', 'z'] }, { w: 'was', z: 1, p: [] }, { w: 'bus', p: ['b', 'u', 's'] }, { w: 'sit', p: ['s', 'i', 't'] }, { w: 'kiss', p: ['k', 'i', 'ss'] }];

  // ---------- lời: P lấy nguyên văn bài cũ, T là câu mới
  const P = {
    hear: 'Con nghe từng âm rồi chọn hình nhé.', two: 'Hai chữ trên một viên đọc chung một âm.', you: 'Con chọn', slow: 'Mình ghép lại thật chậm nhé.', sayIt: 'Con nói thử từ này trong đầu xem.',
    build: 'Con ghép các viên âm thành từ này nhé.', youTap: 'Con chọn âm', need: 'Mình cần âm', eachSound: 'Mình nghe từng âm nhé.',
    read: 'Con tự đọc câu này, rồi chọn hình đúng nhé. Cần giúp thì chạm vào cái loa.', self: 'Con tự đọc câu này nhé.', readSlow: 'Mình đọc chậm từng từ nhé.',
    sz: 'Chữ s trong từ này đọc giống con rắn hay con ong?', snake: 'Con rắn kêu', bee: 'Con ong kêu', neck: 'Con đặt tay lên cổ. Âm của con ong làm cổ rung lên.', again: 'Con nghe lại từ này.', word: 'Con nghe từ này.', spell: 'Con chọn cách viết đúng nhé.',
    end: 'Xưởng Âm chạy tốt rồi! Con ghép âm và đọc câu giỏi lắm!',
  };
  const T = {
    s2: 'Máy Âm kêu từng âm. Con ghép lại là ra đồ thật!', step: 'Con bước lên từng viên để nghe âm nhé.', none: 'Con chưa chọn món nào.', few: 'Xe chữ còn chỗ trống.',
    fix: 'Xe chữ này có một viên bị nhầm.', fix2: 'Con đội viên đúng tới đổi nhé.', now: 'Xe đang đọc là',
    gone: 'Ơ kìa! Chữ s bị ai kéo đi rồi!', note: 'Có mẩu giấy chỉ chỗ trốn. Mình ra công viên nhé!', three: 'Chỉ một mẩu giấy nói đúng. Con tìm nhé.', saw: 'Nhưng con nhìn xem, ở đây là',
    snake: 'Chữ s là của tớ! Tớ kêu xì xì mà!', bee: 'Của tớ chứ! Tớ kêu vo vo mà!', home: 'Con chở hai bạn về hỏi Máy Âm nhé.',
    share: 'Chữ s có lúc là rắn, có lúc là ong.', gift: 'Tụi tớ dùng chung nhé! Tặng cậu viên này.', order: 'Con đi qua từng viên, theo đúng thứ tự nhé.', kiss: 'Chụt! Máy Âm thơm má Thỏ rồi!',
  };

  // ---------- đồ vật 3D, cao chừng 1.7, mặt hướng nam
  const eye = (p, y, z, d, r = .1) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + r * .35, y + r * .4, z + r * .8, r * .35, '#ffffff', { seg: 5 }); } };
  let hg = null; const heartG = T3 => { if (!hg) { const h = new T3.Shape(); h.moveTo(0, -.9); h.bezierCurveTo(-.5, -.45, -1.15, 0, -1, .5); h.bezierCurveTo(-.85, 1, -.2, 1, 0, .5); h.bezierCurveTo(.2, 1, .85, 1, 1, .5); h.bezierCurveTo(1.15, 0, .5, -.45, 0, -.9); hg = new T3.ExtrudeGeometry(h, { depth: .3, bevelEnabled: true, bevelThickness: .18, bevelSize: .12, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -.15); } return hg; };
  const heart = (p, x, y, z, r, c = '#ff4d6d') => p.raw(heartG(p.T), x, y, z, r, r, r, c, { flat: 1 });
  const lips = (p, r = 1) => { for (const s of [-1, 1]) p.ball(s * r * .38, r * .2, 0, r * .46, '#e8283c', { seg: 10, sy: .55, sz: .6, rz: s * -.28 }); p.ball(0, -r * .2, .02, r * .72, '#f2465a', { seg: 11, sy: .42, sz: .5 }); p.ball(0, 0, r * .2, r * .3, '#7a1226', { seg: 8, sy: .22, sz: .5 }); };
  const beast = (p, c, muz) => { for (const x of [-.3, .3]) for (const z of [-.35, .35]) p.cyl(x, 0, z, .15, .4, c, { seg: 7 }); p.ball(0, .68, -.1, .5, c, { sz: 1.25, seg: 10 }); p.ball(0, 1.28, .3, .5, c, { seg: 11 }); p.ball(0, 1.14, .7, .23, muz, { sy: .75, sz: .7, seg: 8 }); eye(p, 1.4, .73, .2); };
  const bugP = c => p => { p.ball(0, .72, 0, .9, c, { sy: .85, seg: 13 }); p.box(0, 1.42, .05, .06, .1, 1, INK); for (const s of [-1, 1]) { p.ball(s * .45, 1.2, .42, .17, INK, { seg: 7 }); p.ball(s * .66, 1, -.1, .17, INK, { seg: 7 }); p.ball(s * .2, 1.05, 1.1, .15, '#ffffff', { seg: 7 }); p.ball(s * .2, 1.05, 1.22, .07, INK, { seg: 5 }); p.cyl(s * .16, 1.2, .85, .035, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .36, 1.68, .85, .1, INK, { seg: 5 }); } p.ball(0, .8, .75, .45, INK, { seg: 10 }); };
  const hatP = c => p => { p.cyl(0, .1, 0, 1.15, .12, c, { seg: 20 }); p.cyl(0, .2, 0, .66, 1, c, { r2: .56, seg: 16 }); p.cyl(0, .24, 0, .69, .28, CREAM, { r2: .66, seg: 16 }); };
  const W = {
    duck: p => { for (const s of [-1, 1]) p.ball(s * .28, .08, .2, .22, '#ff9a2e', { seg: 7, sy: .4, sz: 1.4 }); p.ball(0, .62, -.1, .68, '#ffd84d', { sz: 1.25, seg: 12 }); p.ball(0, .95, -.95, .24, '#ffd84d', { seg: 7 }); p.ball(0, 1.45, .4, .48, '#ffd84d', { seg: 12 }); p.ball(0, 1.32, .88, .24, '#ff9a2e', { seg: 8, sy: .4, sz: 1.2 }); eye(p, 1.58, .78, .2); for (const s of [-1, 1]) p.ball(s * .62, .72, -.15, .34, '#ffc42e', { seg: 8, sx: .4, sz: 1.3, sy: .7 }); },
    bell: p => { p.cyl(0, .3, 0, .95, .3, '#f5b41e', { r2: .72, seg: 18 }); p.cyl(0, .58, 0, .72, .75, SUN, { r2: .5, seg: 18 }); p.ball(0, 1.32, 0, .5, SUN, { seg: 14, sy: .65 }); p.ring(0, 1.78, 0, .17, .07, '#f5b41e', { seg: 10 }); p.ball(0, .24, .1, .24, '#c9702e', { seg: 9 }); heart(p, 0, .9, .62, .2, CORAL); },
    doll: p => { p.cyl(0, .3, 0, .72, .85, '#ff7f8f', { r2: .3, seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .2, 0, .05, .11, .35, '#ffd9b8', { seg: 7 }); p.ball(s * .5, .85, .08, .13, '#ffd9b8', { seg: 7, sy: 1.6, rz: s * .7 }); p.ball(s * .56, 1.3, -.05, .24, '#a9643a', { seg: 8, sy: 1.5 }); p.cone(s * .16, 2.05, .1, .15, .3, SUN, { seg: 7, rz: s * PI / 2 }); p.ball(s * .3, 1.36, .42, .09, '#ff9fb2', { seg: 6, sz: .5 }); } p.ball(0, 1.6, -.08, .58, '#a9643a', { seg: 12 }); p.ball(0, 1.5, .08, .5, '#ffd9b8', { seg: 12 }); eye(p, 1.55, .54, .18, .075); p.ball(0, 1.32, .55, .09, '#e8457a', { seg: 7, sy: .5, sz: .4 }); },
    kiss: p => { p.at(0, 1, 0, 0, q => lips(q, 1.15)); heart(p, .95, 1.6, 0, .22); heart(p, -.95, 1.75, 0, .17, '#ff8fab'); },
    log: p => { p.cyl(-1.1, .55, 0, .55, 2.2, '#a9764a', { rz: -PI / 2, seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * 1.1 - (s < 0 ? .04 : 0), .55, 0, .5, .04, '#e6bd8a', { rz: -PI / 2, seg: 14, flat: 1 }); p.cyl(s * 1.1 - (s < 0 ? .07 : 0), .55, 0, .26, .07, '#c08d56', { rz: -PI / 2, seg: 12, flat: 1 }); } for (const [x, y, w] of [[-.5, .85, .6], [.35, .62, .8], [-.3, .38, .7]]) p.box(x, y, .5 - Math.abs(y - .55) * .35, w, .06, .08, '#7a5030', { flat: 1 }); p.cyl(.45, .9, 0, .15, .4, '#8a5a34', { seg: 7, rz: -.4 }); p.ball(.66, 1.32, 0, .2, '#6cc95a', { seg: 7, sy: .5 }); },
    leg: p => { p.cyl(0, .35, -.15, .22, .75, '#ffcfa3', { r2: .34, seg: 12 }); p.ball(0, 1.12, -.12, .35, '#ffcfa3', { seg: 10 }); p.cyl(0, 1.15, -.15, .33, .6, '#ffcfa3', { r2: .43, seg: 12 }); p.cyl(0, 1.55, -.15, .5, .4, '#3f8fe0', { r2: .52, seg: 14 }); p.soft(0, 0, .22, .52, .42, 1.15, '#ffcfa3', { b: .18 }); for (let i = 0; i < 4; i++) p.ball(-.19 + i * .13, .17, .82, .1, '#ffb98a', { seg: 6 }); p.ball(0, 1.12, .2, .12, '#ff9f8a', { seg: 7, sz: .4 }); },
    bug: bugP('#a05cf0'),
    red: p => { p.cyl(0, 0, 0, .62, 1.05, '#dfe6f0', { r2: .74, seg: 16 }); p.cyl(0, .3, 0, .69, .45, '#e8283c', { r2: .73, seg: 16 }); p.cyl(0, 1.02, 0, .7, .08, '#e8283c', { seg: 16, flat: 1 }); for (const [x, h] of [[-.4, .55], [0, .8], [.36, .4]]) { p.cyl(x, 1.06 - h, .62 - Math.abs(x) * .3, .12, h, '#ff3b4f', { seg: 7 }); p.ball(x, 1.06 - h, .62 - Math.abs(x) * .3, .13, '#ff3b4f', { seg: 7 }); } p.disc(.2, .95, .85, '#e8283c', .07, { seg: 14 }); p.disc(1, .55, .35, '#e8283c', .07, { seg: 10 }); p.cyl(.2, .95, 0, .07, .95, '#b9824f', { seg: 6, rz: -.35 }); p.ball(.5, 1.85, 0, .24, '#e8283c', { seg: 8, sy: 1.4 }); },
    sock: p => { p.cyl(-.15, .5, -.1, .38, 1.15, '#4db8f0', { r2: .42, seg: 13 }); for (const y of [.75, 1.15]) p.cyl(-.15, y, -.1, .415, .17, CREAM, { seg: 13 }); p.cyl(-.15, 1.5, -.1, .47, .28, CORAL, { seg: 13 }); p.ball(-.12, .42, -.05, .42, CORAL, { seg: 10 }); p.ball(.35, .36, .15, .4, '#4db8f0', { seg: 10, sy: .85, sz: .9 }); p.ball(.72, .34, .3, .34, CORAL, { seg: 10, sy: .85 }); },
    bed: p => { p.box(0, .25, 0, 2.3, .3, 1.4, '#a8683c'); p.soft(0, .5, 0, 2.2, .32, 1.35, '#ffffff', { b: .1 }); p.soft(.33, .56, 0, 1.5, .34, 1.42, '#5aaeff', { b: .12 }); p.soft(-.78, .78, 0, .5, .24, .95, '#ffe08a', { b: .1 }); p.box(-1.15, 0, 0, .16, 1.5, 1.45, '#8a5a34'); p.box(1.15, 0, 0, .16, .9, 1.45, '#8a5a34'); },
    lock: p => { p.soft(0, 0, 0, 1.4, 1.15, .6, SUN, { b: .16 }); p.ring(0, 1.15, 0, .43, .11, '#b9c4d6', { seg: 16 }); p.ball(0, .68, .3, .17, INK, { seg: 9, sz: .3 }); p.box(0, .28, .3, .14, .36, .05, INK); },
    bus: p => { p.soft(0, .32, 0, 2.5, 1.4, 1.1, '#ffc52e', { b: .18 }); for (let i = 0; i < 4; i++) p.box(-.86 + i * .57, 1, .54, .45, .48, .06, '#bfeaff'); p.box(0, .66, .55, 2.4, .1, .05, CORAL); for (const x of [-.7, .7]) { p.cyl(x, .34, .46, .34, .2, INK, { rx: PI / 2, seg: 12 }); p.cyl(x, .34, .62, .15, .06, CREAM, { rx: PI / 2, seg: 8 }); } },
    bugR: bugP('#f0283a'), bugB: bugP('#3f9bf0'), hatR: hatP('#f0283a'), hatB: hatP('#3f9bf0'),
    cat: p => { beast(p, '#ffa63d', '#fff3df'); for (const s of [-1, 1]) { p.cone(s * .3, 1.62, .25, .2, .45, '#ffa63d', { seg: 5, rz: -s * .2 }); p.box(s * .4, 1.12, .74, .4, .03, .03, INK, { rz: s * .15 }); } p.ball(0, 1.22, .87, .07, '#ff6f8a', { seg: 6 }); p.ball(.2, 1.05, -.75, .12, '#ffa63d', { sy: 4, seg: 7 }); },
    dog: p => { beast(p, '#a8693c', '#fff0d8'); for (const s of [-1, 1]) p.ball(s * .5, 1.22, .26, .19, '#6b4226', { sy: 2.1, seg: 8 }); p.ball(0, 1.23, .88, .11, INK, { seg: 6 }); p.box(0, .88, .82, .17, .2, .06, '#ff6f8a'); p.ball(.1, 1, -.7, .11, '#a8693c', { sy: 2.6, seg: 7, rz: -.4 }); },
  };
  for (const a of ['cat', 'dog']) { W[a + '-bed'] = p => { p.at(0, 0, 0, 0, W.bed, 1.15); p.at(.2, .95, 0, 0, W[a], .95); }; W[a + '-log'] = p => { p.at(0, 0, 0, 0, q => { q.cyl(-1.3, .55, 0, .55, 2.6, '#a9764a', { rz: -PI / 2, seg: 14 }); for (const s of [-1, 1]) q.cyl(s * 1.3 - (s < 0 ? .05 : 0), .55, 0, .5, .05, '#e6bd8a', { rz: -PI / 2, seg: 14, flat: 1 }); for (const x of [-.6, .5]) q.box(x, .5, .53, .7, .06, .06, '#7a5030', { flat: 1 }); }); p.at(0, 1.02, 0, 0, W[a], .95); }; }

  // viên chữ: nguyên âm hồng; hai chữ một âm thì viên xanh, HAI mặt nhưng chung MỘT miệng
  const col = l => (VOW.includes(l) ? ROSE : INK), wide = l => l.length > 1;
  const tile = l => p => {
    const w = wide(l) ? 2.3 : 1.75, c = wide(l) ? SKY : '#fffaf0'; p.soft(0, 0, 0, w, 1.85, .75, c, { b: .2 }); p.sign(0, .16, .39, l, { w: w - .1, h: 1.7, bg: 'none', fg: col(l), board: false }); p.sign(0, .16, -.39, l, { w: w - .1, h: 1.7, bg: 'none', fg: col(l), board: false, ry: PI });
    for (const x of wide(l) ? [-.55, .55] : [0]) { p.ball(x, 1.85, 0, .42, c, { seg: 8, sy: .85 }); for (const s of [-1, 1]) { p.ball(x + s * .15, 1.97, .36, .075, INK, { seg: 5 }); p.box(x + s * .22, 0, .12, .2, .1, .5, CORAL); } }
    if (wide(l)) p.box(0, 1.82, .39, .5, .07, .05, '#e0405c'); else p.box(0, 1.8, .4, .16, .05, .04, '#e0405c');
  };
  const machine = p => {
    p.box(0, 0, 0, 6.6, .5, 3.4, '#5b6b8c'); for (let i = 0; i < 8; i++) p.box(-2.9 + i * .83, .14, 1.71, .42, .22, .05, i % 2 ? SUN : INK, { flat: 1 }); p.soft(0, .5, 0, 6, 4, 2.9, MINT, { b: .6, top: '#9be8d6' }); p.soft(0, .75, 1.28, 4.4, 1.25, .4, CREAM, { b: .15 });
    for (const s of [-1, 1]) { p.ball(s * 1.25, 3.65, 1.3, .72, '#ffffff', { seg: 11 }); p.ball(s * 1.12, 3.6, 1.88, .33, INK, { seg: 8 }); p.ball(s * 1.12 + .12, 3.76, 2.15, .11, '#ffffff', { seg: 5 }); p.ball(s * 2.2, 2.75, 1.42, .32, '#ff9fc4', { seg: 8, sz: .4 }); p.box(s * 1.35, 4.42, 1.5, 1, .18, .2, INK, { rz: -s * .18 }); p.cyl(s * 3, 1.6, 0, .3, .5, '#5b6b8c', { rz: -s * PI / 2, seg: 8 }); }
    for (let i = 0; i < 3; i++) p.cyl((i - 1) * 1.7, 4.4, -.2, .55, .22, '#5b6b8c', { seg: 12 });
    for (const s of [-1, 1]) p.part(s * 3.6, 1.6, .2, q => { q.cyl(0, 0, -.2, .85, .4, s > 0 ? SUN : CORAL, { rx: PI / 2, seg: 14, flat: 1 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.box(Math.cos(a) * .95, Math.sin(a) * .95 - .16, 0, .32, .32, .36, s > 0 ? SUN : CORAL, { rz: a, flat: 1 }); } q.cyl(0, 0, .16, .3, .12, INK, { rx: PI / 2, seg: 8 }); }, (g, t) => { g.rotation.z = s * t * 1.1; });
  };
  const horn = c => p => { p.cyl(0, 0, 0, .2, .8, SUN, { seg: 10 }); p.cyl(0, .75, 0, .24, .75, c, { r2: .8, seg: 16 }); p.cyl(0, 1.48, 0, .82, .1, SUN, { r2: .82, seg: 16 }); p.cyl(0, 1.56, 0, .62, .04, INK, { seg: 14, flat: 1 }); };
  const HC = ['#ff8fb5', '#8fd3ff', '#b48cff'], SX = [-3.5, 0, 3.5];
  const truck = p => {                                                        // xe chở chữ: đầu xe bên phải, thùng ba chỗ
    p.box(0, .55, 0, 11, .35, 1.9, '#4a94ea'); p.box(0, .88, 0, 10.6, .08, 1.7, '#cfe4fb', { flat: 1 }); for (const x of [-5.35, -1.75, 1.75, 5.2]) p.box(x, .88, 0, .14, .4, 1.8, SUN); p.soft(6.5, .5, 0, 2, 2.3, 1.95, CORAL, { b: .35 }); p.box(6.6, 1.75, .96, 1.1, .7, .06, '#bfeaff'); p.ball(7.45, 1, .55, .22, '#fff3b0', { seg: 7 });
    for (const x of [-4.4, -1.4, 1.8, 6.4]) p.cyl(x, .45, .75, .45, .35, INK, { rx: PI / 2, seg: 12 }).cyl(x, .45, 1.08, .2, .06, CREAM, { rx: PI / 2, seg: 8 });
  };
  const snake = p => {
    const g = '#58c04a', y = '#ffe066'; p.ring(0, .3, 0, .82, .3, g, { rx: PI / 2, seg: 12 }); p.ring(0, .72, 0, .58, .27, '#6fd45e', { rx: PI / 2, seg: 12 }); for (let i = 0; i < 7; i++) { const a = i * .9; p.ball(Math.cos(a) * 1.02, .42, Math.sin(a) * 1.02, .12, y, { seg: 5 }); }
    p.cyl(0, .85, 0, .28, .85, g, { r2: .25, seg: 10 }); p.ball(0, 2, .1, .56, g, { seg: 11, sz: 1.1 }); p.ball(0, 1.82, .5, .34, '#a8ea8f', { seg: 8, sy: .6 }); eye(p, 2.2, .6, .25, .12); for (const s of [-1, 1]) { p.ball(s * .42, 1.88, .42, .1, '#ff9fb2', { seg: 6 }); p.box(s * .07, 1.68, 1.05, .05, .05, .3, '#ff3b5c', { ry: s * .4 }); } p.box(0, 1.68, .85, .07, .05, .35, '#ff3b5c'); p.cone(-.18, 1.35, .3, .17, .32, CORAL, { seg: 7, rz: -PI / 2 }); p.cone(.18, 1.35, .3, .17, .32, CORAL, { seg: 7, rz: PI / 2 });
  };
  const bee = p => {
    p.ball(0, 1.15, -.1, .68, '#ffd23f', { seg: 11, sz: 1.2 }); for (const z of [-.45, -.05]) p.ring(0, 1.15, z, .62, .1, INK, { seg: 11 }); p.ball(0, 1.75, .5, .5, '#ffd23f', { seg: 10 }); eye(p, 1.85, .93, .19, .11); p.ball(0, 1.6, .95, .13, '#e0405c', { seg: 7, sy: .45, sz: .5 });
    for (const s of [-1, 1]) { p.cyl(s * .16, 2.15, .5, .035, .4, INK, { seg: 5, rz: -s * .35 }); p.ball(s * .32, 2.56, .5, .1, INK, { seg: 6 }); p.ball(s * .36, 1.62, .83, .1, '#ff9fb2', { seg: 6 }); p.ball(s * .28, .5, .2, .12, INK, { seg: 6, sy: 1.5 }); p.part(s * .45, 1.65, -.2, q => q.ball(s * .55, .3, 0, .55, '#eafaff', { seg: 7, sy: .55, sz: .25, rz: s * .45 }), (g, t) => { g.rotation.z = Math.sin(t * 28) * .35 * s; }); }
  };
  const minicar = c => p => { p.soft(0, .3, 0, 2.5, .85, 1.5, c, { b: .25 }); p.soft(0, 1, -.1, 1.6, .75, 1.3, '#dff4ff', { b: .22 }); p.box(0, 1.68, -.1, 1.5, .12, 1.2, c); for (const s of [-1, 1]) { p.ball(s * .85, .8, .74, .2, '#ffffff', { seg: 8 }); p.ball(s * .85, .8, .92, .09, INK, { seg: 6 }); p.cyl(s * .8, .32, .55, .32, .3, INK, { rx: PI / 2, seg: 10 }); } };
  // quái cho khung: bạn Mũi Kèn (cam, tai to, mũi là cái kèn). Rắn và ong đang là chỗ để chơi nên không dùng lại
  const muiKen = p => {
    const o = '#ff8a4c', h = '#ffd0a6', b = '#4fa8f0'; for (const s of [-1, 1]) { p.ball(s * .36, .16, .14, .26, b, { seg: 5, sy: .65, sz: 1.35 }); p.cyl(s * .88, 1.74, -.14, .54, .2, o, { rx: PI / 2, r2: .48, seg: 10 }); p.cyl(s * .88, 1.74, .05, .34, .05, '#ff9fc4', { rx: PI / 2, seg: 9, flat: 1 }); p.ball(s * .8, .82, .2, .2, o, { seg: 5, sy: 1.5, rz: s * .7 }); p.ball(s * .27, 1.62, .55, .22, '#ffffff', { seg: 6 }); p.ball(s * .24, 1.62, .73, .11, INK, { seg: 5 }); p.box(s * .09, .6, .84, .15, .17, .07, '#ffffff', { flat: 1 }); }
    p.ball(0, .98, 0, .8, o, { seg: 10, sy: 1.1 }); p.ball(0, .6, .34, .5, h, { seg: 7 }); p.box(0, .76, .84, .56, .07, .06, INK, { flat: 1 }); p.cyl(0, 1.2, .68, .09, .32, SUN, { rx: 1.25, seg: 7 }); p.cyl(0, 1.29, .96, .1, .3, SUN, { rx: 1.25, r2: .27, seg: 9 }); p.cyl(0, 1.385, 1.245, .19, .02, '#c9702e', { rx: 1.25, seg: 9, flat: 1 });
    p.cyl(0, 1.8, 0, .05, .38, INK, { seg: 5, rz: -.15 }); p.ball(.05, 2.24, 0, .16, CORAL, { seg: 6 });
  };
  const paper = p => { p.box(0, 0, 0, 1.3, .9, .05, CREAM); for (let i = 0; i < 3; i++) p.box(-.05, .2 + i * .2, .04, .9 - i * .15, .06, .02, '#8f7fb5', { flat: 1 }); };

  // ---------- chữ trên nhãn
  const word = (w, n = 66) => `<span style="font-size:${n}px;line-height:1.05;letter-spacing:3px">${cut(w).map(l => `<span style="color:${col(l)}${wide(l) ? ';background:#bfe6ff;border-radius:14px;padding:0 6px' : ''}">${l}</span>`).join('')}</span>`;
  const redS = w => `<span style="font-size:74px;line-height:1.05">${w.replace(/s+/, x => `<span style="color:#e23d4f;text-decoration:underline">${x}</span>`)}</span>`;
  const spans = t => t.split(' ').map(x => `<span style="padding:0 5px;border-radius:12px;color:${TRICKY.includes(x.toLowerCase()) ? '#7a4fd0' : INK}">${x}</span>`);

  async function steps(m, lv) {
    const B = C.blocks.garage, gx = B.x, gz = B.z, K = C.blocks.park, me = C.player, L1 = lv === 1, L3 = lv === 3, AT = { x: gx, z: gz + 10 }, VIEW = { x: gx, z: gz + 6.2, y: 2.7, yaw: 0, dist: 22, pitch: .44 }, REL = { z: -3.8, y: 2.7, dist: 22.5, pitch: .46 };
    const tho = m.npc('ngarage'), free = () => { m.shot(null); while (me.frozen) C.freeze(false); }, hold = () => { if (!me.frozen) C.freeze(true); };
    m.clean(() => { tho.x = tho.home.x; tho.z = tho.home.z; tho.yaw = tho.home.yaw; tho.anim = 'idle'; });

    // ---------- Máy Âm, ba cái kèn, đôi môi, xe chở chữ
    const mach = m.prop(machine, gx, 0, gz - .4, { sr: 3.2 }), horns = [0, 1, 2].map(i => m.prop(horn(HC[i]), gx + (i - 1) * 1.7, 4.55, gz - .6, { shadow: false })), mouth = m.prop(p => lips(p, .95), gx, 2.6, gz + 1.25, { shadow: false });
    const TZ = gz + 3.7, car = m.prop(truck, gx - .5, 0, TZ, { sr: 2.6 }); let load = [];                           // load: viên chữ đang ở trên xe
    const sx = i => gx - .5 + SX[i], bounce = (o, k = .3, ms = 320) => quiet(m.tween(ms, u => { const s = 1 + Math.sin(u * PI) * k; o.g.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); }));
    const talk = () => quiet(m.tween(420, u => mouth.g.scale.set(1 - Math.sin(u * PI) * .2, 1 + Math.abs(Math.sin(u * PI * 2)) * .7, 1)));
    // một âm: kèn thứ i thổi, viên chữ nhảy lên
    const toot = async (l, i, t) => { bounce(horns[i], .45); if (t) bounce(t, .28); talk(); await m.say(S(l)); };
    const spell = async (ls, ts = []) => { for (let i = 0; i < ls.length; i++) { await toot(ls[i], i, ts[i]); await m.nap(150); } }, speakW = async w => { horns.forEach(h => bounce(h, .45)); talk(); await m.say(EN(w)); };
    // đồ làm xong bày quanh máy
    let shown = 0; const SHOW = [[-7.6, 1.2], [8.6, 1], [-10, 2.6], [10.6, 2.6]], park = () => { const [x, z] = SHOW[shown++ % 4]; return [gx + x, 0, gz + z]; };
    const pop = async w => { const t = m.prop(W[w], gx, 5.6, gz - .4, { shadow: false }); G.sfx('star'); bounce(mach, .06); await t.move(...park(), 900, 2.4); bounce(t, .3); return t; };
    const drive = async () => { G.sfx('pop'); const go = [car, ...load], x0 = go.map(o => o.x); await m.tween(1100, u => go.forEach((o, i) => { o.g.position.x = x0[i] + u * u * 26; })); load.forEach(o => o.remove()); load = []; car.g.position.x = car.x; bounce(car, .2); };

    const used = new Set(), take = l => { const w = one(l.filter(x => !used.has(x))); used.add(w); return w; };

    // ---------- 1. SÀN ÂM: bé tự bước lên từng viên cho kêu, rồi chọn món đồ có tên ấy
    {
      car.g.visible = false; const w = take(L1 ? ONE : L3 ? ALL.filter(x => NEAR[x]) : TWO), ls = cut(w); let bad; if (L1) bad = some(ALL.filter(x => x !== w && cut(x).every((l, i) => !same(l, ls[i]))), 2); else bad = [...NEAR[w]]; if (L3) bad.push(one(ALL.filter(x => x !== w && !bad.includes(x) && cut(x).some((l, i) => same(l, ls[i])))));
      const set = G.shuffle([w, ...bad]), n = set.length, X = i => (i - (n - 1) / 2) * (n > 3 ? 5 : 6.4); let pick = null, ts = [], obs = [], told = false;
      const tray = m.prop(p => { p.cyl(0, 0, 0, 1.5, 1.2, SUN, { r2: 1.25, seg: 14 }); p.cyl(0, 1.15, 0, 1.12, .1, CREAM, { seg: 14, flat: 1 }); }, gx, 0, gz + 3.2, { sr: 1.4 });
      const home = i => [AT.x + X(i), 0, AT.z - 4.3], choose = (i, ms = 550) => { const old = pick; pick = i; const a = []; if (old != null && old !== i) a.push(obs[old].move(...home(old), ms, 1.5)); if (i != null && old !== i) a.push(obs[i].move(gx, 1.2, gz + 3.2, ms, 2.2)); return Promise.all(a); };
      await m.make({ key: 'san-' + w, label: `Nghe ${ls.join('-')}, chọn ${w}`, skill: ls.some(wide) ? 'ph.doi' : 'ph.ghep', at: AT, okAt: [10, 3.4], shot: REL,
        build: api => {
          ts = ls.map((l, i) => api.prop(tile(l), (i - 1) * 4.6, 0, 1.1, { sr: 1 })); ls.forEach((l, i) => api.pad((i - 1) * 4.6, 2.6, '', () => { quiet(toot(l, i, ts[i])); }, { y: .7, color: wide(l) ? SKY : HC[i], r: 1.6, snd: l }));
          obs = set.map((x, i) => m.prop(W[x], ...home(i))); set.forEach((x, i) => api.pad(X(i), -2.5, '', () => { quiet(choose(i)); }, { y: .7, color: '#ffe9a8', r: 1.6, k: x }));
        },
        check: () => (pick == null ? { no: 1 } : set[pick] === w || { x: set[pick] }), reset: () => { quiet(choose(null)); }, wrong: () => { quiet(choose(set.findIndex(x => x !== w), 60)); }, solve: async fast => { if (!fast) { told = true; await spell(ls, ts); await speakW(w); } await choose(set.indexOf(w), fast ? 60 : 800); },
        ask: async again => { if (again) return spell(ls, ts); await m.say(P.hear); await spell(ls, ts); await m.say(!L1 && ls.some(wide) ? P.two : T.step); },
        explain: async r => { if (r.no) await m.say(T.none); else { await m.say([P.you, EN(r.x)]); for (const l of cut(r.x)) await m.say(S(l)); } await m.say(P.slow); await spell(ls, ts); await m.say(P.sayIt); }, brief: r => m.say(r.no ? T.none : [P.you, EN(r.x)]),
        after: async () => { bounce(obs[pick], .3); if (!told) await speakW(w); } });
      tray.remove(); ts.forEach(t => t.remove()); for (const [i, o] of obs.entries()) if (i === pick) quiet(o.move(...park(), 800, 2)); else o.remove(); car.g.visible = true; bounce(car, .2);
    }

    // hình món đồ cần ghép: hiện nhỏ trên nóc xe chữ (bóng nghĩ của máy)
    const wish = w => m.prop(p => { p.ball(0, 1, -.95, 1.75, '#ffffff', { seg: 16, sz: .16 }); p.at(0, .15, 0, 0, W[w], .95); p.ball(-1.9, -.4, -.8, .3, '#ffffff', { seg: 8 }); p.ball(-2.5, -.8, -.8, .2, '#ffffff', { seg: 7 }); }, gx + 5.9, 4.6, gz + .6, { shadow: false });
    const put = (t, i, ms = 500) => t.move(sx(i), .95, TZ, ms, 2.4);

    if (!L3) {
      // ---------- 2. GHÉP XE CHỮ: bước vào viên nào thì viên ấy nhảy lên xe, bước lại thì nó nhảy xuống
      const w = take(TWO.concat(L1 ? [] : ONE)), ls = cut(w), pool = ['a', 'e', 'i', 'o', 'u', 's', 't', 'm', 'n', 'p', 'h', 'f'].filter(x => !ls.some(q => same(q, x))), v = one(pool.filter(x => VOW.includes(x))), k = one(pool.filter(x => !VOW.includes(x)));
      let set; do set = G.shuffle([...ls, v, ...(L1 ? [] : [k])]); while (ls.every((l, i) => set.indexOf(l) === i)); const n = set.length, X = i => (i - (n - 1) / 2) * (n > 4 ? 4.3 : 5), ic = wish(w); let on = [], ts = [];
      const lie = i => [AT.x + X(i), 0, AT.z - 1.5], sync = ms => Promise.all(ts.map((t, i) => { const a = on.indexOf(i); return a < 0 ? (t.at === -1 ? null : ((t.at = -1), t.move(...lie(i), ms, 1.6))) : t.at === a ? null : ((t.at = a), put(t, a, ms)); }));
      const flip = async i => { if (on.includes(i)) on = on.filter(x => x !== i); else if (on.length < 3) { on.push(i); quiet(toot(set[i], on.length - 1)); } else { bounce(ts[i], .3); return; } await sync(480); };
      await m.make({ key: 'xe-' + w, label: `Xếp chữ: ${w}`, skill: 'ph.xep', at: AT, okAt: [10, 3.4], shot: REL,
        build: api => { ts = set.map((l, i) => Object.assign(m.prop(tile(l), ...lie(i)), { at: -1 })); set.forEach((l, i) => api.pad(X(i), .3, '', () => { quiet(flip(i)); }, { y: .7, color: wide(l) ? SKY : '#ffe9a8', r: 1.7, k: l })); },
        check: () => { const i = [0, 1, 2].find(j => set[on[j]] !== ls[j]); return i == null || { i, x: set[on[i]] }; }, reset: () => { on = []; quiet(sync(300)); }, wrong: () => { on = [set.indexOf(ls[0]), set.indexOf(v), set.indexOf(ls[2])]; quiet(sync(60)); },
        solve: async fast => { for (const l of ls) { on.push(set.indexOf(l)); await sync(fast ? 60 : 650); if (!fast) await toot(l, on.length - 1); } },
        ask: async again => { if (!again) await m.say(P.build); await speakW(w); if (L1 || again) await spell(ls); },
        explain: async r => { await m.say(r.x ? [P.youTap, S(r.x)] : T.few); await m.say(P.eachSound); await spell(ls); await m.say([EN(w), P.need, S(ls[r.i])]); }, brief: async r => { await m.say([P.need, S(ls[r.i])]); },
        after: async () => { on.forEach(i => load.push(ts[i])); ts.forEach((t, i) => on.includes(i) || t.remove()); load.forEach(t => bounce(t, .3)); await speakW(w); if (L1) await m.say(P.two); } });
      ic.remove(); await Promise.all([pop(w), drive()]);
    } else {
      // ---------- 2 (mức 3). SỬA XE CHỮ: có một viên lắp nhầm. Bé đội viên khác tới đổi; đứng chỗ nào thì đổi viên trên đầu với viên ở chỗ ấy
      const w = take(Object.keys(MISS)), ls = cut(w), sai = cut(one(MISS[w].filter(x => cut(x).filter((l, i) => l !== ls[i]).length === 1))), bi = ls.findIndex((l, i) => l !== sai[i]), pool = (VOW.includes(ls[bi]) ? ['a', 'e', 'i', 'o', 'u'] : ['ck', 'll', 'ss', 't', 'm', 'p', 'g']).filter(x => ![...ls, sai[bi]].some(q => same(q, x)));
      const loose = G.shuffle([ls[bi], one(pool)]), start = [...sai, ...loose], ic = wish(w); let at = [...start], hand = null, ps = [], mis = 0;
      const spot = i => (i < 3 ? [sx(i), .95, TZ] : [AT.x + (i === 3 ? -5.4 : 5.4), 0, AT.z + .4]), draw = () => { ps.forEach(p => p && p.remove()); ps = at.map((l, i) => l && m.prop(tile(l), ...spot(i), { shadow: i > 2 })); }, held = l => { hand = l; m.carry(l ? { build: p => p.at(0, 0, 0, 0, tile(l), .8) } : null); };
      const swap = i => { const h = hand; held(at[i]); at[i] = h; draw(); if (h) { bounce(ps[i], .3); quiet(toot(h, i < 3 ? i : 1)); } };
      await m.make({ key: `sua-${sai.join('')}-${w}`, label: `Sửa ${sai.join('')} thành ${w}`, skill: 'ph.xep', at: AT, okAt: [10, 3.4], shot: REL,
        build: api => { draw(); at.forEach((l, i) => { const [x, , z] = spot(i); api.pad(x - AT.x, z - AT.z + (i < 3 ? 2.9 : 1.6), '', () => swap(i), { y: .7, color: i < 3 ? '#ffe9a8' : SKY, r: 1.45, k: l, slot: i }); }); },
        check: () => { const i = [0, 1, 2].find(j => at[j] !== ls[j]); return i == null || { i, x: at[i], is: at.slice(0, 3).join('') === sai.join('') }; }, reset: () => { held(null); at = [...start]; draw(); }, wrong: () => { at[bi] = at[3 + loose.indexOf(one(loose.filter(x => x !== ls[bi])))]; draw(); },
        solve: async fast => { const j = 3 + loose.indexOf(ls[bi]); swap(j); if (!fast) await m.nap(900); swap(bi); if (!fast) await m.nap(900); held(null); },
        ask: async again => { await m.say(again ? P.word : T.fix); await speakW(w); await m.say(T.fix2); },
        explain: async r => { mis++; if (r.x) await m.say([T.now, ...at.slice(0, 3).filter(Boolean).map(S)]); else await m.say(T.few); await m.say(P.eachSound); await spell(ls); await m.say([EN(w), P.need, S(ls[r.i])]); }, brief: async r => { await m.say([P.need, S(ls[r.i])]); },
        after: async () => { held(null); ps.slice(0, 3).forEach(p => { bounce(p, .3); load.push(p); }); if (!mis) await spell(ls, ps); await speakW(w); } });
      ps.slice(3).forEach(p => p && p.remove()); ic.remove(); await Promise.all([pop(w), drive()]);
    }

    // ---------- (mức 2) ba xe con mang ba biển chữ, chỉ một xe viết đúng
    if (lv === 2) {
      const w = take(Object.keys(MISS)), ls = cut(w), ic = wish(w), cs = G.shuffle([CORAL, '#5aaeff', '#b48cff']); car.g.visible = false;
      await m.choose({ key: 'bien-' + w, label: `Cách viết đúng: ${w}`, skill: 'ph.xep', at: AT, shot: VIEW, options: [w, ...MISS[w]].map((x, i) => ({ ok: x === w, x, y: 3.7, cls: 'item', html: word(x, 60), build: p => p.at(0, 0, -2.3, 0, minicar(cs[i]), 1.2) })),
        ask: async again => { if (!again) await m.say(P.word); await speakW(w); await m.say(P.spell); },
        explain: async o => { const xs = cut(o.x), i = ls.findIndex((l, j) => l !== xs[j]); await m.say([P.youTap, S(xs[i]), P.eachSound]); await spell(ls); await m.say([EN(w), P.need, S(ls[i])]); }, brief: async o => { await m.say([P.need, S(ls[ls.findIndex((l, j) => l !== cut(o.x)[j])])]); },
        after: async () => { G.sfx('star'); await speakW(w); } });
      ic.remove(); await pop(w);
    }

    // ---------- chữ s bị kéo đi, để lại mẩu giấy
    hold(); m.shot({ x: gx - 1.5, z: gz + 3, y: 2.6, yaw: 0, dist: 15, pitch: .3 }); car.g.visible = false;
    const run = m.prop(tile('s'), gx, 0, gz + 5.2), tail = m.prop(p => { p.ball(-1.5, .35, 0, .3, '#58c04a', { seg: 8, sz: .8 }); p.ball(-2.1, .3, 0, .22, '#58c04a', { seg: 7 }); p.ball(-2.6, .28, 0, .14, '#ffe066', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .35, 2.95, -.1, .32, '#eafaff', { seg: 8, sy: .4, rz: s * .4 }); p.ball(0, 2.65, 0, .3, '#ffd23f', { seg: 9 }); p.box(0, 2.5, .28, .5, .1, .05, INK); }, gx, 0, gz + 5.2, { shadow: false });
    await Promise.all([m.say(T.gone), m.tween(2400, u => { const x = gx - Math.max(0, u - .25) * 24, y = .14 + Math.abs(Math.sin(u * 30)) * .4; for (const o of [run, tail]) { o.g.position.set(x, y, gz + 5.2); o.g.rotation.z = Math.sin(u * 30) * .12; } })]); run.remove(); tail.remove();
    const pp = m.prop(paper, gx - 1, 6, gz + 5, { s: 1.6, shadow: false }); await Promise.all([m.tween(1500, u => { pp.g.position.set(gx - 1 + Math.sin(u * 9) * 1.3, 6.1 - u * 4.6, gz + 5); pp.g.rotation.z = Math.sin(u * 9) * .4; }), m.say(T.note)]); pp.remove();
    free(); m.carry({ build: p => p.at(0, 0, 0, 0, paper, 1.1) }); await m.ride('buggy', { at: { x: gx - 4, z: gz + 11 } }); await m.go({ x: K.x + 9, z: K.z + 20.6 }, { icon: '📜', r: 5.5 }); const c1 = me.car; m.unride(); m.carry(null); m.at = 'park';

    // ---------- 3. ĐỌC MẨU GIẤY: đi tới đúng cảnh thật trong công viên
    const kx = K.x, kz = K.z + 8, scene = k => p => p.at(0, 0, -2.5, 0, W[k], 1.25);
    const board = t => { const l = m.label(`<div class="CT-c" style="font-size:54px;flex-direction:row;min-height:0;padding:8px 22px">${spans(t).join('')}</div>`, { x: kx, y: 6.7, z: kz - 6 }, { far: 300, ref: 26, min: .8, max: 1 }); return { l, sp: [...l.el.querySelectorAll('span')] }; };
    const slowly = async (t, sp = []) => { const ws = wordsOf(t); for (let i = 0; i < ws.length; i++) { if (sp[i]) sp[i].style.background = '#ffe066'; await m.say(EN(ws[i])); await m.nap(120); if (sp[i]) sp[i].style.background = ''; } };
    const PV = { x: kx, z: kz - 1.6, y: 3, yaw: 0, dist: 20.5, pitch: .4 }, sent = G.shuffle(L3 ? SENT.slice(0, 3) : SENT);
    if (L3) {
      const s = sent.find(x => x.k !== 'bug'), [a, b] = s.key, o = a === 'cat' ? 'dog' : 'cat', q = b === 'bed' ? 'log' : 'bed', mk = (x, y) => `The ${x} is on the ${y}.`, real = m.prop(p => { p.cyl(0, 0, 0, 2.7, 2.3, CORAL, { seg: 22 }); p.cyl(0, 1.9, 0, 2.85, .3, SUN, { seg: 22 }); p.cyl(0, 2.2, 0, 2.6, .08, CREAM, { seg: 22, flat: 1 }); p.at(0, 2.3, 0, 0, W[s.ok], 1.55); }, kx, 0, kz - 7.4, { sr: 3 }); sent.splice(sent.indexOf(s), 1);
      await m.choose({ key: 'giay-' + s.k, label: `Câu đúng với cảnh: ${s.t}`, skill: 'ph.cau', at: 'park', gap: 7, shot: { ...PV, z: kz - 2.4 }, options: [mk(a, b), mk(o, b), mk(a, q)].map((t, i) => ({ ok: !i, t, y: .5, html: `<div style="font-size:40px;line-height:1.15">${spans(t).slice(0, 3).join('')}<br>${spans(t).slice(3).join('')}</div>` })),
        ask: T.three, explain: async (x, card) => { await m.say(P.readSlow); await slowly(x.t, [...card.querySelectorAll('span')]); await m.say([T.saw, EN(a), EN(b)]); }, brief: () => m.say([EN(a), EN(b)]), after: () => m.say(EN(s.t)) });
      real.remove();
    }
    {
      const s = sent[0], b = board(s.t), kinds = [s.ok, ...s.bad, ...(L3 ? [s.more] : [])];
      await m.choose({ key: 'cau-' + s.k, label: `Đọc: ${s.t}`, skill: 'ph.cau', at: 'park', gap: L3 ? 5 : 6.4, shot: PV, options: kinds.map((k, i) => ({ ok: !i, k, y: 1.2, build: scene(k) })),
        ask: async again => { if (!again && !L1) return m.say(L3 ? P.self : P.read); if (!again) await m.say(P.readSlow); await slowly(s.t, b.sp); },
        explain: async o => { const c = o.k.split('-').filter(x => ['cat', 'dog', 'bed', 'log'].includes(x)); if (c.length) await m.say([P.you, ...c.map(EN)]); if (!L1) await m.say(P.readSlow); await slowly(s.t, b.sp); await m.say([...(s.tip ? [s.tip] : []), ...(c.length && s.tip ? [] : s.key.map(EN))]); }, brief: () => m.say(s.key.map(EN)),
        after: () => m.say(EN(s.t)) });
      b.l.remove();
    }

    // ---------- bắt gặp hai bạn đang giành chữ s
    hold(); await m.walk(kx - 4.6, kz + 3); me.yaw = Math.atan2(4.6, -3); m.shot({ x: kx, z: kz, y: 1.7, yaw: 0, dist: 11.5, pitch: .3 }); C.pal.spot = { x: kx + 4.8, z: kz + 3.2 };
    const st = m.prop(tile('s'), kx, -3, kz, { shadow: false }), sn = m.prop(snake, kx - 2.6, -3.5, kz, { ry: .5 }), be = m.prop(bee, kx + 2.6, -3.5, kz, { ry: -.5 }); G.sfx('pop'); await Promise.all([st, sn, be].map((o, i) => o.move(o.x, 0, kz, 650 + i * 120, 1.6)));
    let tug = 1; quiet(m.tween(9000, u => { if (tug) { const d = Math.sin(u * 60) * .5; st.g.position.x = kx + d; st.g.rotation.z = -d * .25; sn.g.rotation.z = -d * .2; be.g.rotation.z = -d * .2; } }));
    await m.say(T.snake, 'ran'); await m.say(T.bee, 'ong'); tug = 0; await m.nap(60); st.g.rotation.z = sn.g.rotation.z = be.g.rotation.z = 0; [st, sn, be].forEach(o => o.remove());
    free(); C.pal.spot = null; m.carry({ build: p => { p.at(-.75, 0, 0, .2, snake, .55); p.at(.75, 0, 0, -.2, bee, .55); } }); m.at = AT;
    if (c1) { C.scene.remove(c1.g); C.W.garage = C.W.garage.filter(x => x !== c1); } await m.ride('buggy', { say: T.home, at: c1 || { x: kx + 9, z: K.z + 20.6 } }); await m.go({ x: gx - 7, z: gz + 20.6 }, { icon: '🔧', r: 5.5 }); const c2 = me.car; m.unride(); m.carry(null); if (c2) { C.W.garage = C.W.garage.filter(x => x !== c2); C.scene.remove(c2.g); }

    // ---------- 4. RẮN HAY ONG: mang từng từ tới đúng bạn
    {
      const nz = one(L3 ? [2, 3] : [1, 2]), zs = some(SZ.filter(x => x.z && (!L1 || x.p.length)), nz), ss = some(SZ.filter(x => !x.z && x.w !== 'kiss'), (L3 ? 4 : 3) - nz), call = async (api, id) => { const c = api && api.bins && api.bins[id === 's' ? 0 : 1]; if (c) c.style.background = '#ffe066'; await m.say(L1 ? [id === 's' ? P.snake : P.bee, S(id)] : S(id)); if (c) c.style.background = ''; }; let first = true, neck = false;
      await m.sort({ key: 'sz-' + [...zs, ...ss].map(x => x.w).join('-'), label: 'Chữ s đọc là s hay z: ' + [...zs, ...ss].map(x => x.w).join(', '), skill: 'ph.sz', at: AT, gap: 9, shot: VIEW,
        bins: [['s', snake, '#b7ec9c'], ['z', bee, '#ffe08a']].map(([id, b, color]) => ({ id, color, y: 4.7, cls: 'item', html: id.repeat(3), build: p => p.at(0, 0, -2.2, 0, b, 1.25) })), items: G.shuffle([...zs, ...ss]).map(x => ({ bin: x.z ? 'z' : 's', x, html: redS(x.w) })),
        ask: () => m.say(P.sz), show: async (it, api) => { if (first) { first = false; await call(api, 's'); await call(api, 'z'); } await speakW(it.x.w); if (L1) await m.say(EN(it.x.w)); },
        explain: async (it, b) => { await m.say([b.id === 's' ? P.snake : P.bee, S(b.id), ...(it.x.p.length ? [] : [P.again])]); await spell(it.x.p); await m.say(EN(it.x.w)); if (!neck) { neck = true; await m.say(P.neck); } }, brief: async it => { await m.say([it.bin === 's' ? P.snake : P.bee, S(it.bin)]); },
        placed: async it => { noteUp(me.x, me.z - 2, it.bin === 's' ? '#58c04a' : '#ffb21e'); if (L1) await m.say(S(it.bin)); else await m.nap(400); }, after: () => m.say(T.share) });
    }
    function noteUp(x, z, c) { const h = m.prop(p => { p.ball(-.2, 0, 0, .3, c, { seg: 8, sy: .8, rz: .3 }); p.box(.05, 0, 0, .09, 1, .09, c); p.box(.25, .8, 0, .45, .2, .09, c, { rz: -.4 }); }, x, 2.6, z, { s: 1.3, shadow: false }); quiet(h.move(x + Math.random() * 2 - 1, 6.6, z, 1500).then(() => h.remove())); }

    // ---------- hai bạn làm hoà, tặng viên ss
    hold(); const s2 = m.prop(snake, gx - 7.4, 0, gz + 4.6, { ry: .6, s: 1.15 }), b2 = m.prop(bee, gx + 8.6, 0, gz + 4.6, { ry: -.6, s: 1.15 }); car.g.visible = true; bounce(car, .2);
    m.shot(VIEW); const gf = m.prop(tile('ss'), gx - 6, 2.6, gz + 5, { shadow: false }); await Promise.all([gf.move(gx, .2, gz + 7.4, 1100, 3), m.say(T.gift, 'ran')]); gf.remove();

    // ---------- 5. GHÉP "kiss" theo thứ tự
    {
      const ls = ['k', 'i', 'ss'], pool = ['a', 'e', 'o', 'u', 't', 'm', 'n', 'p', 'h', 'll'], v = one(pool.slice(0, 4)), ex = L1 ? [v] : lv === 2 ? [v, one(['t', 'm', 'p'])] : [v, 'll', one(['t', 'm', 'p'])], n = 3 + ex.length, ic = L3 ? null : wish('kiss'); let mis = 0;
      await m.order({ key: 'kiss-' + lv, label: 'Ghép theo thứ tự: kiss', skill: 'ph.xep', at: { x: gx, z: gz + 11.6 }, shot: { ...VIEW, z: gz + 7.5, dist: 22.5 }, gap: n > 5 ? 3.9 : n > 4 ? 4.4 : 5.2, items: [...ls.map((l, pos) => ({ l, pos })), ...ex.map(l => ({ l }))].map(o => ({ ...o, y: .7, color: wide(o.l) ? SKY : '#ffe9a8', build: p => p.at(0, 0, -1.5, 0, tile(o.l)) })), lift: false,
        ask: async again => { if (!again) await m.say(T.order); await speakW('kiss'); if (L1 || again) await spell(ls); },
        explain: async (o, i) => { await m.say([P.youTap, S(o.l)]); if (!mis++) { await m.say(P.eachSound); await spell(ls); await m.say(EN('kiss')); } await m.say([P.need, S(ls[i])]); }, brief: (o, i) => m.say(S(ls[i])),
        placed: async (o, i) => { const q = C.W.pads.find(x => x.o === o); if (q) q.pad.g.visible = false; const t = m.prop(tile(o.l), me.x, 0, me.z - 1.5, { shadow: false }); load.push(t); await Promise.all([put(t, i, 600), toot(o.l, i)]); }, after: () => speakW('kiss') });
      if (ic) ic.remove();
    }

    // ---------- bất ngờ: Máy Âm làm ra một nụ hôn, thơm má Thỏ
    hold(); quiet(drive().then(() => { car.g.visible = false; })); tho.x = gx + 9; tho.z = gz + 3.4; quiet(m.walk(gx - 3.4, gz + 6.4)); m.shot({ x: gx + 1.6, z: gz + 1.5, y: 2.7, yaw: 0, dist: 15, pitch: .22 });
    await m.guard(C.npcTo('ngarage', gx + 4.4, gz + 3, 6)); tho.yaw = 0; const all = [mach, mouth, ...horns], p0 = all.map(o => ({ x: o.g.position.x, z: o.g.position.z }));
    const lean = (a, ms) => m.tween(ms, u => { const k = a ? u : 1 - u; all.forEach((o, i) => { o.g.position.x = p0[i].x + k * 1.9; o.g.position.z = p0[i].z + k * 1.5; }); mouth.g.position.z += k * .7; mouth.g.scale.setScalar(1 + k * .7); mach.g.rotation.y = k * .25; });
    await lean(true, 1100); G.sfx('pop');
    const mark = m.prop(p => lips(p, .3), 0, 0, 0, { shadow: false }), head = tho.v.J.head; C.scene.remove(mark.g); head.add(mark.g); mark.g.position.set(-.45, .5, .5); mark.g.rotation.y = -.7; m.clean(() => head.remove(mark.g));
    tho.anim = 'cheer'; const HC2 = ['#ff4d6d', '#ff8fab', '#ffc24d', '#b48cff'], hs = Array.from({ length: 12 }, (_, i) => m.prop(p => heart(p, 0, 0, 0, .5 + (i % 3) * .14, HC2[i % 4]), gx + 3, 2, gz + 3.4, { shadow: false })); hs.forEach((h, i) => { const a = i / 12 * 2 * PI; quiet(h.move(gx + 2 + Math.cos(a) * (4 + i % 3 * 1.6), 3 + (i % 4) * 1.1 + Math.sin(a), gz + 1.6 + Math.sin(a) * 1.6, 900 + i * 90, 1.5)); });
    G.sfx('win'); quiet(m.play('cheer', 2600)); quiet(s2.move(gx - 5.4, 0, gz + 5, 900, 1.2)); quiet(b2.move(gx - 7.4, .6, gz + 4.4, 1200, 2.4)); quiet(m.tween(3200, u => { s2.g.rotation.z = Math.sin(u * 24) * .14; b2.g.rotation.z = -Math.sin(u * 24) * .14; }));
    await Promise.all([m.say(T.kiss), lean(false, 900)]); await m.nap(700);
  }

  // ---------- mọi câu có thể đọc
  const story = h => [`Chào ${h}! Đây là Xưởng Âm.`, T.s2];
  const lines = () => [...new Set([...Object.values(P), ...Object.values(T), ...Object.keys(SND).map(S), ...ALL.map(EN), EN('kiss'), ...SZ.map(x => EN(x.w)), ...SENT.flatMap(s => [EN(s.t), ...(s.tip ? [s.tip] : []), ...wordsOf(s.t).map(EN)])])];

  C.mission({ id: 'c_sounds', thay: 'ch_sounds', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Máy Âm và chữ s chạy trốn', icon: '📯', giver: 'ngarage', levels: 3, total: [5, 6, 6], quai: muiKen, story, end: P.end, steps, lines });
})();

