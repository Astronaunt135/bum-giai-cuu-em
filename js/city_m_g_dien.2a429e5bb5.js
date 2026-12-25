// Nhiệm vụ "Đêm mất điện và xe Ù Ù": cả phố tối om. Bé làm thợ điện nhí: tìm đồ dùng pin, tránh dây hỏng, khép vòng dây cho robot sáng mắt, đuổi theo tiếng ù ù, giữ cho bụng xe hút bụi hết rung để nó ợ ra đèn của cả phố, rồi dạy nó luật nếu, thì
// Thay bốn trò cũ: Thắp Sáng Robot (mach), Robot Nếu Thì (neuthi), Đội Canh Điện (andien), Dàn Nhạc Rung Rung (amthanh). Câu nói lấy nguyên văn từ các trò ấy
(function () {
  const C = G.CITY, W = C.W, P = C.player, PI = Math.PI, INK = '#2b2140', CREAM = '#fff6e2', STEEL = '#b9c6d6', SUN = '#ffd23f', WHO = 'nrobot', UU = '🚛';
  const any = (l, n) => G.shuffle([...l]).slice(0, n), one = l => any(l, 1)[0], quiet = p => { if (p && p.catch) p.catch(() => {}); }, sin = Math.sin, cos = Math.cos, bien = o => ({ rx: PI / 2, flat: 1, ...o });

  // ---------- câu của trò cũ, giữ nguyên từng chữ (đã có giọng thu)
  const A = {                                                             // an toàn điện
    out: 'Mất điện rồi! Đồ nào vẫn chạy được?', outY: 'Mất điện thì đồ cắm điện tắt hết. Pin vẫn chạy.', touch: 'Chỗ nào con không được chạm? Con tìm hết nhé.', adult: 'Con luôn gọi người lớn nhé.', done: 'Thấy chỗ như vậy, con tránh xa nhé.', 
    g0: 'Dây này bị hở.', g1: 'Ổ cắm này bị vỡ.', g2: 'Nước đổ gần ổ điện, nguy hiểm lắm.', fray: 'Dây điện bị sờn rồi. Con làm gì?', wPlay: 'Để yên thì người khác có thể bị giật.', wTouch: 'Sờ vào dây hở sẽ bị điện giật.', callY: 'Thấy dây hỏng thì gọi người lớn.',
    see: 'Con thấy dây điện hỏng. Con xếp việc cần làm nhé.', s0: 'Dừng lại, không chạm vào.', s1: 'Lùi ra thật xa.', s2: 'Gọi người lớn tới.', s3: 'Người lớn sẽ lo việc sửa.', turn: 'Việc này chưa tới lượt.', oCall: 'Gọi người lớn tới ngay.', oPlay: 'Cứ ngồi chơi tiếp.', oTouch: 'Sờ vào dây.',
    lights: 'Phòng không có ai thì tắt đèn nhé.', lights2: 'Có người đang thức thì bật đèn nhé.', lights3: 'Bạn đang ngủ thì cũng tắt đèn.', tapL: 'Con chạm vào phòng để bật, tắt đèn.', waste: 'Phòng này không có ai, đèn sáng thì phí điện.', dark: 'Phòng này có người, tối quá.', asleep: 'Bạn này đang ngủ, đèn sáng thì khó ngủ.', save: 'Con tiết kiệm được nhiều điện rồi!',
  };
  const M = {                                                             // mạch điện
    safe: 'Pin nhỏ thì an toàn. Ổ điện thì con không chạm vào nhé.', close: 'Nối dây thành một vòng kín.', stuck: 'Điện đi tới đây thì bị tắc.', spin: 'Con xoay mảnh dây này nhé.', find: 'Dây bị hở ở đâu? Con chạm vào nhé.', ok: 'Dây chỗ này vẫn liền.',
    metal: 'Vật nào cho điện đi qua?', which: 'Lấp chỗ hở bằng gì thì robot sáng mắt?', rule: 'Kim loại cho điện đi qua.', plast: 'Gỗ, nhựa và cao su không cho điện đi qua.', yes: 'Sáng rồi! Điện chạy hết một vòng.', end: 'Cả xưởng sáng trưng! Con là thợ điện robot tài giỏi!',
  };
  const S = {                                                             // âm thanh là rung
    which: 'Vật nào đang rung và kêu?', still: 'Vật này đứng yên, nên không có tiếng.', shake: 'Vật rung thì phát ra âm thanh.', near: 'Đến gần thì nghe to.', stopQ: 'Vật này đang kêu. Làm sao cho hết kêu?', again: 'Gõ nữa thì nó lại rung thêm.', away: 'Đi xa thì nó vẫn rung, vẫn kêu.', hold: 'Giữ tay vào thì hết rung.', quiet: 'Hết rung thì hết tiếng.',
    car: 'Con nghe còi xe nhé.', carQ: 'Xe đang làm gì?', car1: 'Tiếng to dần là xe lại gần.', car2: 'Tiếng nhỏ dần là xe đi xa.', car0: 'Tiếng không đổi là xe đứng yên.', carL: 'Con nhìn các vạch xem to dần hay nhỏ dần.',
  };
  const R = { rule: 'Đây là luật của robot.', else_: 'Nếu không, cho vào hộp trắng.', now: 'Robot làm gì bây giờ?', look: 'Con nhìn lại luật nhé.', gone: 'Con nhớ luật nhé, luật sắp giấu đi rồi.', both: 'Phải đúng cả hình lẫn màu nhé.', yes: 'Robot làm đúng luật rồi!' };
  // ---------- câu mới
  const T = {
    good: 'Chỗ này vẫn tốt, không cần biển cấm.',
    find: 'Con nhặt hết đồ dùng pin nhé.', den: 'Đèn pin sáng rồi! Mình đi tìm chỗ hỏng nào.', sign: 'Con giẫm ô vàng để cắm biển cấm nhé.', step: 'Con giẫm vào ô tròn để xoay dây nhé.',
    dark: 'Ơ, xưởng sáng rồi mà cả phố vẫn tối!', hum: 'Ù ù ù! Xe nào có cái bụng sáng thế kia?', chase: 'Xe hút bụi hút hết đèn rồi! Mình đuổi theo nào.', ring: 'Con lái qua các vòng vàng nhé.', park: 'Tới rồi! Con đi bộ vào sân nhé.',
    burp: 'Ợ! Tớ là Ù Ù. Tớ lỡ hút hết đèn của phố rồi!', pants: 'Ơ, cả quần đùi của chú cũng ở trong đó!', nut: 'Con giẫm nút to để cả phố bật đèn nhé.',
  };
  if (G.learn && G.learn.SKILLS && !G.learn.SKILLS['kh.andien']) G.learn.SKILLS['kh.andien'] = 'An toàn điện, tiết kiệm điện';
  const day = h => `${h} ơi, robot chưa biết khi nào làm gì. Con dạy robot nhé!`;

  // ---------- luật nếu, thì
  const HINH = { tron: 'hình tròn', vuong: 'hình vuông', tam: 'hình tam giác' }, MAU = { do: ['màu đỏ', '#ff4a5e'], vang: ['màu vàng', '#ffd23f'], duong: ['màu xanh dương', '#3f8fff'] }, KS = Object.keys(HINH), KC = Object.keys(MAU), ALL = KS.flatMap(s => KC.map(k => [s, k]));
  const fit = (r, [s, k]) => { const a = (!r.s || r.s === s) && (!r.k || r.k === k); return r.no ? !a : a; }, ten = r => (r.s && r.k ? `${HINH[r.s]} ${MAU[r.k][0]}` : r.s ? HINH[r.s] : MAU[r.k][0]);
  const ifS = r => `Nếu ${r.no ? 'không phải' : 'là'} ${ten(r)}, cho vào hộp tím.`, thingS = ([s, k]) => `Đây là ${HINH[s]} ${MAU[k][0]}.`, whyS = (r, ok) => `Món này ${ok !== !!r.no ? 'đúng là' : 'không phải'} ${ten(r)}.`;
  const SEE = { mua: ['🌧️', 'trời mưa'], toi: ['🌙', 'trời tối'], ban: [`<svg viewBox="0 0 100 100" style="width:80px;height:80px;display:block"><path d="M18 62Q2 46 24 40 24 16 46 26 62 6 72 28 98 28 86 50 100 72 76 74 64 96 48 80 24 92 18 62Z" fill="#8a5a34" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M36 48q12-12 26-4M44 64q12 4 22-6" fill="none" stroke="#6b4226" stroke-width="7" stroke-linecap="round"/></svg>`, 'sàn nhà bẩn'], nang: ['☀️', 'trời nắng'] }, DOI = { mua: ['☂️', 'mở ô'], toi: ['🔦', 'bật đèn'], ban: ['🧹', 'quét nhà'], nang: ['🧢', 'đội mũ'] }, when = k => `Nếu ${SEE[k][1]}, robot ${DOI[k][1]}.`;
  const ACT = { nhay: 'nhảy lên', xoay: 'xoay tròn', vo: 'vỗ tay' }, cw = (k, a) => `Thấy ${MAU[k][0]} thì ${ACT[a]}.`, sees = k => `Robot thấy ${MAU[k][0]}.`, nowS = k => `Bây giờ ${SEE[k][1]}.`;

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`, svg = (a, w = 92) => `<svg viewBox="0 0 100 100" style="width:${w}px;height:${w}px;display:block;overflow:visible">${a}</svg>`;
  const SHP = { tron: '<circle cx="50" cy="50" r="38"', vuong: '<rect x="14" y="14" width="72" height="72" rx="8"', tam: '<path d="M50 10L90 84H10Z"' }, BOX = c => `<path d="M10 36H90L82 92H18Z" fill="${c}" ${st}/><path d="M4 22H96V38H4Z" fill="${c}" ${st}/>`, TIM = '#9a63e0', DAU = '<b style="font-size:46px;line-height:1">➜</b>';
  const mat = r => (r.s ? `${SHP[r.s]} fill="${r.k ? MAU[r.k][1] : '#ffffff'}" ${st}/>` : `<path d="M50 8Q88 6 90 44T56 92Q14 94 10 54T50 8Z" fill="${MAU[r.k][1]}" ${st}/>`) + (r.no ? '<path d="M8 92L92 8" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M8 92L92 8" stroke="#ff2f45" stroke-width="13" stroke-linecap="round"/>' : '');
  const hang = l => `<div class="CT-c item" style="flex-direction:row;gap:22px;padding:8px 18px">${l.map(x => `<div style="display:flex;align-items:center;gap:8px">${x}</div>`).join('<i style="width:5px;height:70px;background:#d9cdb8;border-radius:3px"></i>')}</div>`, em = e => `<span style="font-size:66px;line-height:1.1">${e}</span>`;
  const VIEC = { nhay: `<path d="M50 6L82 44H62V70H38V44H18Z" fill="#4aa8ff" ${st}/><path d="M20 90H80" ${st} stroke-width="9"/>`, xoay: `<path d="M78 30A34 34 0 1 0 84 58" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M78 30A34 34 0 1 0 84 58" fill="none" stroke="#58c43a" stroke-width="10" stroke-linecap="round"/><path d="M90 8L86 42L56 28Z" fill="#58c43a" ${st}/>`, vo: '<text x="50" y="82" text-anchor="middle" font-size="86">👏</text>' };
  const vach = n => [0, 1, 2].map(i => `<rect x="${i * 22}" y="${46 - i * 20}" width="16" height="${26 + i * 20}" rx="5" fill="${i < n ? '#ff7a2f' : '#e4dccd'}" stroke="${INK}" stroke-width="4"/>`).join(''), bang = (l, i) => `<div class="CT-c item" style="flex-direction:row;gap:16px;padding:10px 18px">${l.map((n, k) => `<svg viewBox="-6 0 72 78" style="width:92px;height:96px;border-radius:14px;background:${k === i ? '#ffe680' : 'none'}">${k <= i ? vach(n) : ''}</svg>`).join('')}</div>`;
  const XE = `<path d="M8 74V44Q8 26 28 26H52Q70 26 70 44V74Z" fill="#35c3d6" ${st}/><circle cx="30" cy="46" r="9" fill="#fff" ${st}/><circle cx="52" cy="46" r="9" fill="#fff" ${st}/><circle cx="24" cy="78" r="10" fill="#4a4560" ${st}/><circle cx="56" cy="78" r="10" fill="#4a4560" ${st}/>`;
  const EAR = `<path d="M116 66Q104 52 108 36 116 16 136 18q22 4 22 28 0 14-12 24-6 6-7 14-3 10-15 8" fill="#ffd0a6" ${st}/>`, muiTen = r => `<path d="${r ? 'M22 108H84M68 92L88 108 68 124' : 'M88 108H26M42 92L22 108 42 124'}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${r ? 'M22 108H84M68 92L88 108 68 124' : 'M88 108H26M42 92L22 108 42 124'}" fill="none" stroke="#ff4a5e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  const DI = [`<path d="M40 94V122M66 94V122" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M40 94V122M66 94V122" stroke="#ff4a5e" stroke-width="10" stroke-linecap="round"/>`, muiTen(1), muiTen(0)], dang = k => `<svg viewBox="0 0 166 132" style="width:142px;height:113px">${XE}${EAR}${DI[k]}</svg>`;

  // ---------- vật 3D. (chân ở gốc, mặt quay về nam)
  const day3 = (p, pts, c = '#5fa8ff', r = .13) => pts.slice(1).forEach((b, i) => { const a = pts[i], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); p.box((a[0] + b[0]) / 2, .04, (a[1] + b[1]) / 2, L + r, r * 1.7, r * 2, c, { ry: -Math.atan2(dz, dx) }); });
  const phich = (p, x, z) => p.at(x, .05, z, 0, q => { q.soft(0, 0, 0, .7, .42, .6, '#fffaf0', { b: .1 }); for (const s of [-1, 1]) q.box(s * .17, .16, .45, .1, .1, .42, '#8fa0b8'); });
  const duoi = p => { day3(p, [[.5, -.5], [1.35, -.35], [1.5, .5], [1, 1]]); phich(p, .95, 1.1); };       // dây có phích, rút khỏi ổ
  const VAT = {
    denpin: p0 => p0.at(0, 0, 0, 1.05, p => { p.cyl(0, 1.15, -.95, .4, 1.4, '#ff5c6c', { rx: PI / 2, seg: 16 }); p.cyl(0, 1.15, .4, .42, .55, '#ff5c6c', { rx: PI / 2, r2: .78, seg: 18 }); p.cyl(0, 1.15, .93, .68, .06, '#fff7b0', bien({ seg: 18 })); for (const [x, y] of [[0, 1.75], [0, 1.1], [0, .45]]) p.box(x, y - .07 + (y - 1.1) * .5, 1.55, .15, .15, .75, SUN, { flat: 1, rx: -(y - 1.1) * .9 }); p.soft(0, 1.5, -.3, .3, .16, .5, SUN, { b: .06 }); for (const z of [-.7, 0]) p.box(0, 0, z, .7, .8, .2, INK); }),
    khien: p => { p.at(0, .1, 0, 0, q => { q.soft(0, 0, 0, 1.25, 2.6, .45, '#5c5578', { b: .16 }); q.cyl(0, 2.18, .2, .2, .1, '#ff4a5e', bien({ seg: 12 })); for (const x of [-1, 0, 1]) for (const y of [0, 1, 2]) q.cyl(x * .33, .5 + y * .48, .2, .13, .09, ['#ffffff', SUN, '#8df0ff'][y], bien({ seg: 9 })); }); },
    robot: p => { for (const s of [-1, 1]) { p.box(s * .32, 0, 0, .36, .45, .5, INK); p.cyl(s * .82, .75, 0, .14, .75, STEEL, { seg: 7 }); p.ball(s * .82, .7, 0, .2, SUN, { seg: 8 }); } p.soft(0, .4, 0, 1.35, 1.05, .85, '#ff9a3d', { b: .15 }); p.soft(0, 1.45, 0, 1.25, .95, .85, '#7fd8d4', { b: .16 }); for (const s of [-1, 1]) { p.ball(s * .3, 1.98, .42, .19, '#ffffff', { seg: 10 }); p.ball(s * .3, 1.98, .57, .09, INK, { seg: 7 }); } p.box(0, 1.6, .43, .4, .09, .05, INK); p.cyl(0, 2.35, 0, .05, .35, STEEL, { seg: 6 }); p.ball(0, 2.78, 0, .16, '#ff4a5e', { seg: 8 }); p.box(0, .68, .43, .5, .5, .05, '#4fc46a', { flat: 1 }); p.box(0, .87, .46, .3, .1, .04, '#fff', { flat: 1 }); p.box(0, .77, .46, .1, .3, .04, '#fff', { flat: 1 }); },
    tulanh: p => { p.soft(0, 0, 0, 1.7, 3, 1.4, '#d6f2ff', { b: .2 }); p.box(0, 1.85, .7, 1.6, .07, .04, INK); for (const [y, h] of [[2.05, .55], [.9, .75]]) p.box(-.55, y, .76, .12, h, .12, INK); p.soft(.35, 1.1, .7, .36, .36, .08, '#ff9fc4', { b: .04 }); duoi(p); },
    tivi: p => { p.box(0, 0, 0, 1.3, .16, .8, INK); p.box(0, .1, 0, .3, .5, .3, INK); p.soft(0, .5, 0, 2.7, 1.75, .35, '#3c3a5e', { b: .12 }); p.box(0, .68, .17, 2.35, 1.38, .05, '#1c2145', { flat: 1 }); p.box(-.7, 1.45, .21, .5, .35, .02, '#4a5590', { flat: 1 }); duoi(p); },
    noi: p => { p.cyl(0, .05, 0, 1, 1.15, '#ffffff', { seg: 20, r2: 1.05 }); p.ball(0, 1.18, 0, 1.03, '#ff8f8f', { seg: 18, sy: .5 }); p.cyl(0, 1.62, 0, .2, .22, INK, { seg: 10 }); p.soft(0, .35, .92, .8, .5, .22, SUN, { b: .08 }); for (const s of [-1, 1]) p.soft(s * 1.1, .75, 0, .4, .2, .55, '#ff8f8f', { b: .07 }); duoi(p); },
    chia: p => { p.at(0, 1.5, 0, 0, q => { q.ring(-.75, 0, 0, .5, .17, '#cfd8e6', { seg: 18 }); q.box(.5, -.13, 0, 1.6, .26, .26, '#cfd8e6'); for (const x of [.75, 1.15]) q.box(x, -.55, 0, .22, .48, .22, '#cfd8e6'); }); p.cyl(0, 0, 0, .5, .9, '#7a6ad0', { seg: 12, r2: .3 }); },
    thia: p => { p.at(0, 1.5, 0, 0, q => { q.ball(-.85, 0, 0, .52, '#cfd8e6', { seg: 14, sz: .4, sy: .8 }); q.ball(-.85, .02, .14, .36, '#eef3fa', { seg: 12, sz: .3, sy: .8 }); q.box(.45, -.09, 0, 1.8, .18, .18, '#cfd8e6'); }); p.cyl(0, 0, 0, .5, .9, '#7a6ad0', { seg: 12, r2: .3 }); },
    xu: p => { p.cyl(0, 1.75, -.12, .85, .24, SUN, { rx: PI / 2, seg: 24 }); p.ring(0, 1.75, .13, .68, .06, '#c99a1e', { seg: 24 }); p.box(0, 1.35, .13, .24, .8, .06, '#c99a1e', { flat: 1 }); p.cyl(0, 0, 0, .5, .9, '#7a6ad0', { seg: 12, r2: .3 }); },
    go: p => { p.cyl(-1.05, .6, 0, .55, 2.1, '#a8703f', { rz: -PI / 2, seg: 14 }); for (const [r, c, d] of [[.55, '#e9c08a', .02], [.36, '#c98a4b', .04], [.18, '#e9c08a', .06]]) p.cyl(1.04 + d, .6, 0, r, .03, c, { rz: -PI / 2, seg: 14, flat: 1 }); p.cyl(-.1, 1, .1, .16, .6, '#a8703f', { seg: 8, rz: .5 }); },
    vit: p => { p.ball(0, .72, 0, .95, '#ffe14d', { seg: 16, sy: .72, sz: .85 }); p.ball(.35, 1.62, 0, .56, '#ffe14d', { seg: 14 }); p.cone(-.95, .75, 0, .35, .7, '#ffe14d', { seg: 8, rz: .7 }); p.ball(.55, 1.55, .5, .22, '#ff8a2f', { seg: 9, sy: .5 }); for (const x of [.2, .68]) p.ball(x, 1.78, .46, .085, INK, { seg: 7 }); p.ball(-.1, .8, .7, .4, '#ffc62e', { seg: 10, sy: .6, sz: .4 }); },
    tay: p => { p.soft(-.55, .3, 0, 1.1, 1, 1, '#ff9fc8', { b: .2 }); p.soft(.5, .28, 0, 1.3, 1.05, 1.05, '#3f8fff', { b: .1 }); p.box(.1, .28, 0, .16, 1.07, 1.07, '#ffffff'); },
  };
  const CAU = { denpin: 'Đèn pin dùng pin.', khien: 'Điều khiển tivi dùng pin.', robot: 'Robot đồ chơi dùng pin.', tulanh: 'Tủ lạnh cần cắm điện.', tivi: 'Tivi cần cắm điện.', noi: 'Nồi cơm cần cắm điện.' };
  const DAN = { chia: 'Chìa khoá kim loại cho điện đi qua.', thia: 'Thìa kim loại cho điện đi qua.', xu: 'Đồng xu cho điện đi qua.', go: 'Khúc gỗ không cho điện đi qua.', vit: 'Vịt nhựa không cho điện đi qua.', tay: 'Cục tẩy không cho điện đi qua.' }, KL = ['chia', 'thia', 'xu'], KO = ['go', 'vit', 'tay'];
  // tia lửa nhấp nháy
  const lua = (p, x, y, z, s = 1) => p.part(x, y, z, q => { for (let i = 0; i < 7; i++) q.cone(cos(i * .9) * .28 * s, sin(i * .9) * .28 * s, 0, .13 * s, .62 * s, i % 2 ? '#fff6a8' : '#ffb52e', { rz: i * .9 - PI / 2, seg: 4, flat: 1 }); q.ball(0, 0, 0, .27 * s, '#fffbe0', { seg: 8, flat: 1 }); }, (g, t) => { const k = sin(t * 23) + sin(t * 37); g.scale.setScalar(k > -.7 ? .75 + .25 * k : .15); g.rotation.z = Math.floor(t * 9); });
  const oDien = (p, z = 0) => { p.box(0, 0, z - .1, .35, 1, .3, '#8a94ad'); p.soft(0, .7, z, 1.75, 1.75, .4, '#ffffff', { b: .16 }); p.soft(0, .92, z + .16, 1.3, 1.3, .12, '#dfe3f2', { b: .05 }); for (const s of [-1, 1]) p.cyl(s * .28, 1.57, z + .2, .14, .06, INK, bien({ seg: 10 })); };
  const HONG = {
    g0: p => { p.cyl(-1.6, 0, 0, .3, 1.5, '#8a94ad', { seg: 10 }); day3(p, [[-1.5, .1], [-.9, .5], [-.35, .15]], '#5fa8ff', .2); day3(p, [[.5, .5], [1, .1], [1.7, .4]], '#5fa8ff', .2); for (const [x, z, a] of [[-.3, .15, .5], [-.28, .1, -.3], [.44, .5, 2.8], [.42, .5, 3.5]]) p.cyl(x, .2, z, .05, .5, '#ff9a3d', { rz: -PI / 2 * cos(a), rx: sin(a), seg: 5 }); lua(p, .08, .75, .4, 1.15); },
    g1: p => { oDien(p); for (const [x, y, a] of [[.5, 2.1, .7], [.25, 1.8, -.5], [.42, 1.45, .6], [.2, 1.12, -.4]]) p.box(x, y - .2, .25, .1, .48, .05, INK, { rz: a, flat: 1 }); p.box(.85, .1, .5, .6, .16, .5, '#ffffff', { ry: .5 }); lua(p, .55, 2.35, .4, .9); },
    g2: p => { oDien(p, -.5); for (const [x, z, r] of [[0, .5, 1.15], [1, .7, .7], [-1, .6, .75]]) p.disc(x, z, r, '#3fb4f5', .1, { seg: 18 }); for (const [x, z, r] of [[0, .45, .8], [.95, .7, .4]]) p.disc(x, z, r, '#9fe0ff', .13, { seg: 16 }); p.at(-1.5, 0, .2, 0, q => { q.cyl(0, .35, -.4, .5, .95, '#ff9f43', { rx: PI / 2, r2: .62, seg: 14 }); q.cyl(0, .35, .52, .5, .05, '#b8621b', bien({ seg: 14 })); }); },
  };
  const TOT = {
    vit: VAT.vit,
    bong: p => { p.ball(0, .85, 0, .85, '#ff6f61', { seg: 16 }); p.ring(0, .85, 0, .84, .08, '#fff', { seg: 20 }); p.ring(0, .85, 0, .84, .08, '#fff', { rx: PI / 2, seg: 20 }); },
    sach: p => { ['#4fc46a', '#3f8fff', '#ffb52e'].forEach((c, i) => { p.soft(0, i * .45, 0, 1.9 - i * .2, .42, 1.4, c, { b: .06, ry: i * .25 }); p.box(.06, i * .45 + .08, .08, 1.8 - i * .2, .26, 1.36, '#fffaf0', { ry: i * .25 }); }); },
    gau: p => { p.ball(0, .65, 0, .68, '#c98a4b', { seg: 12 }); p.ball(0, 1.55, 0, .58, '#c98a4b', { seg: 12 }); p.ball(0, 1.42, .45, .24, '#ffe2b0', { seg: 9 }); p.ball(0, 1.5, .66, .08, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .42, 2, 0, .2, '#c98a4b', { seg: 8 }); p.ball(s * .2, 1.66, .5, .07, INK, { seg: 6 }); p.ball(s * .62, .85, .2, .25, '#c98a4b', { seg: 8 }); p.ball(s * .35, .2, .45, .28, '#ffe2b0', { seg: 8 }); } },
  };
  const cam3 = p => { p.box(0, 0, -.1, .22, 1.4, .18, '#8a5a34'); p.cyl(0, 2, -.1, 1.02, .16, '#e8313a', { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(0, 2, -.02, .74, .1, '#ffffff', bien({ seg: 22 })); p.box(0, 1.88, .1, 1.7, .26, .06, '#e8313a', { rz: 0, flat: 1 }); };
  const BUOC = {
    s0: p => { p.box(0, 0, -.1, .24, 1.2, .2, STEEL); p.cyl(0, 2, -.12, 1.15, .22, '#ffffff', { rx: PI / 2, seg: 8, ry: 0, flat: 1 }); p.cyl(0, 2, 0, 1.02, .14, '#e8313a', bien({ seg: 8 })); p.soft(0, 1.4, .12, .78, .65, .14, '#fff', { b: .06 }); for (let i = 0; i < 4; i++) p.soft(-.29 + i * .195, 1.95, .12, .16, .62 - Math.abs(i - 1.5) * .1, .13, '#fff', { b: .05 }); p.soft(.5, 1.6, .12, .17, .5, .13, '#fff', { b: .05, rz: -.6 }); },
    s1: p => { for (const [x, z] of [[-.45, .7], [.45, .1], [-.45, -.6]]) { p.disc(x, z, .32, '#6b4a35', .22, { seg: 12 }); p.disc(x, z + .45, .22, '#6b4a35', .22, { seg: 10 }); } p.at(0, 1.5, -.9, 0, q => { q.box(.35, -.16, 0, 1.5, .4, .2, '#4fc46a'); q.cone(-.35, .04, 0, .62, .8, '#4fc46a', { rz: PI / 2, seg: 4 }); }); p.box(0, 0, -.95, .16, 1.4, .14, '#8a5a34'); },
    s2: p => { p.cyl(-.2, 1.2, 0, .24, .5, '#fffaf0', { rz: -PI / 2, seg: 12 }); p.cyl(.2, 1.2, 0, .28, 1.05, '#ff5c6c', { rz: -PI / 2, r2: .92, seg: 18 }); p.cyl(1.24, 1.2, 0, .8, .06, '#ffd0a6', { rz: -PI / 2, seg: 18, flat: 1 }); p.box(-.1, .4, 0, .24, .8, .24, INK); for (const [y, a] of [[1.95, .5], [1.2, 0], [.5, -.5]]) p.box(1.75, y, .1, .5, .13, .12, SUN, { rz: a, flat: 1 }); },
    s3: p => { p.box(0, .4, 0, .42, 1.7, .26, STEEL); p.cyl(0, 2.25, -.13, .55, .28, STEEL, { rx: PI / 2, seg: 14 }); p.box(0, 2.35, 0, .4, .6, .34, '#fffaf0'); p.cyl(0, .45, -.13, .42, .28, STEEL, { rx: PI / 2, seg: 14 }); p.cyl(0, .45, .16, .2, .04, INK, bien({ seg: 6 })); p.box(-1, 0, 0, .5, .55, .6, '#ff5c6c'); p.box(1, 0, 0, .5, .8, .6, '#3f8fff'); },
  };
  const DO = {
    toi: VAT.denpin, mua: p => { p.cyl(0, 0, 0, .07, 2.2, '#8a5a34', { seg: 7 }); p.ball(0, 1.75, 0, 1.25, '#ff5c8a', { seg: 16, sy: .55 }); for (let i = 0; i < 4; i++) p.ball(cos(i * PI / 2 + .6) * .8, 2.1, sin(i * PI / 2 + .6) * .8, .2, '#fff', { seg: 7, sy: .5 }); p.cone(0, 2.35, 0, .1, .35, SUN, { seg: 6 }); },
    ban: p => { p.cyl(0, .8, 0, .09, 2, '#c98a4b', { seg: 7 }); p.cyl(0, .55, 0, .32, .35, '#ff5c6c', { seg: 12, r2: .18 }); p.cyl(0, 0, 0, .8, .62, '#ffd97a', { seg: 14, r2: .34 }); }, nang: p => { p.cyl(0, 0, 0, .3, .8, '#8d80ab', { seg: 10 }); p.ball(0, .85, 0, .85, '#3f8fff', { seg: 16, sy: .7 }); p.soft(0, .82, .8, 1, .12, .85, '#2f6fd0', { b: .05 }); p.ball(0, 1.45, 0, .12, SUN, { seg: 6 }); },
  };
  const NGUNG = {
    hold: p => { p.soft(0, .7, 0, 1.35, 1.2, .5, '#ffd0a6', { b: .2 }); for (let i = 0; i < 4; i++) p.soft(-.5 + i * .335, 1.75, 0, .28, 1.05 - Math.abs(i - 1.4) * .16, .42, '#ffd0a6', { b: .12 }); p.soft(.9, 1.05, 0, .3, .85, .42, '#ffd0a6', { b: .12, rz: -.7 }); p.soft(0, .1, 0, 1.1, .7, .55, '#3fa9f5', { b: .12 }); },
    again: p => { p.cyl(0, .2, 0, .14, 1.7, '#c98a4b', { seg: 8, rz: .25 }); p.cyl(-1.15, 2.05, 0, .52, 1.4, '#ff5c6c', { rz: -PI / 2 + .25, seg: 16 }); for (const [x, y, a] of [[-1.5, 2.9, .8], [-1.85, 2.1, 0]]) p.box(x, y, 0, .5, .13, .12, SUN, { rz: -a, flat: 1 }); },
    away: p => { for (const s of [-1, 1]) { p.soft(s * .5, .1, .1 - s * .35, .62, .45, 1.4, '#ff8f2e', { b: .18 }); p.soft(s * .5, .3, -.25 - s * .35, .56, .75, .7, '#ff8f2e', { b: .16 }); p.box(s * .5, .06, .1 - s * .35, .66, .14, 1.45, '#fff'); } p.at(0, 1.9, -.6, 0, q => { q.box(-.35, -.16, 0, 1.4, .36, .2, '#4fc46a'); q.cone(.35, .02, 0, .58, .75, '#4fc46a', { rz: -PI / 2, seg: 4 }); }); p.box(0, 0, -.65, .14, 1.8, .14, '#8a5a34'); },
  };
  // đèn lồng ba hình, phẳng, dày; sáng rực nên không tô bóng
  const long = ([s, k]) => p => { const c = MAU[k][1], F = { flat: 1 }; if (s === 'tron') { p.cyl(0, 1, -.22, 1, .44, INK, { rx: PI / 2, seg: 26, flat: 1 }); p.cyl(0, 1, -.26, .88, .52, c, { rx: PI / 2, seg: 26, flat: 1 }); } if (s === 'vuong') { p.box(0, .06, 0, 1.86, 1.86, .44, INK, F); p.box(0, .18, 0, 1.62, 1.62, .52, c, F); } if (s === 'tam') { p.roof(0, 0, 0, 2.3, 1.98, .44, INK, F); p.roof(0, .14, 0, 1.94, 1.66, .52, c, F); } p.ball(-.28, s === 'tam' ? .7 : 1.3, .27, .15, '#ffffff', { seg: 7, sz: .3, flat: 1 }); };
  // hộp biết ăn: nhai khi vừa được cho đèn
  const hop = (c, an, id) => p => { p.part(0, 0, -2.6, q => { q.soft(0, .1, 0, 3.4, 2.1, 1.9, c, { b: .3 }); q.soft(0, .5, .86, 2.4, 1, .25, INK, { b: .1 }); q.box(0, 1.28, .99, 2.1, .2, .06, '#fff', { flat: 1 }); q.soft(0, .52, .95, 1.2, .34, .2, '#ff6f91', { b: .08 }); }); p.part(0, 2.1, -2.6, q => { q.soft(0, 0, 0, 3.7, .42, 2.2, c, { b: .16 }); for (const s of [-1, 1]) { q.ball(s * .75, .72, .5, .48, '#ffffff', { seg: 14 }); q.ball(s * .7, .74, .9, .22, INK, { seg: 10 }); q.ball(s * .64, .84, 1.08, .07, '#fff', { seg: 5 }); } }, (g, t) => { const u = t - (an[id] || -9); g.position.y = 2.1 + (u < 1 ? Math.abs(sin(u * 13)) * .5 : sin(t * 2 + id) * .05); }); };
  // xe hút bụi Ù Ù
  const xe = s => p => {
    const thanXe = q => {
      const c = '#35c3d6', d = '#1f93a8';
      q.soft(0, .55, -.3, 2.7, .75, 3.6, d, { b: .25 }); q.ball(0, 1.75, -.2, 1.45, c, { seg: 20, sy: .95, sz: 1.15 }); q.ring(0, 1.35, -.2, 1.5, .1, CREAM, { rx: PI / 2, seg: 24 });
      for (const e of [-1, 1]) { q.ball(e * .55, 2.65, .85, .5, '#ffffff', { seg: 14 }); q.ball(e * .5, 2.66, 1.24, .24, INK, { seg: 10 }); q.ball(e * .42, 2.78, 1.44, .08, '#fff', { seg: 6 }); q.box(e * .58, 3.2, .85, .7, .14, .3, INK, { rz: -e * .25 }); q.ball(e * 1.05, 1.85, 1.12, .22, '#ff9fb2', { seg: 8, sz: .5 }); for (const z of [-1.4, .9]) { q.cyl(e * 1.32 - .2, .48, z, .5, .4, '#39324f', { rz: -PI / 2, seg: 16 }); q.cyl(e * 1.54 - .02, .48, z, .24, .05, SUN, { rz: -PI / 2, seg: 10, flat: 1 }); } }
      for (let i = 0; i < 7; i++) { const u = i / 6; q.ball(sin(u * 3) * .25, 1.7 - u * 1.15 + sin(u * PI) * .15, 1.5 + u * 1.15, .3 - u * .04, i % 2 ? '#5a5478' : '#8d86ad', { seg: 10 }); } q.cyl(.03, .08, 2.75, .85, .5, SUN, { r2: .3, seg: 16 }); q.cyl(.03, .06, 2.75, .88, .12, INK, { seg: 16 });
      q.cyl(0, 3, -.5, .3, .22, INK, { seg: 10 }); q.ball(0, 3.32, -.5, .28, '#ff8a2f', { seg: 10, flat: 1 });
    };
    p.part(0, 0, 0, thanXe, (g, t) => { const v = s.rung; g.position.x = sin(t * 41) * .11 * v; g.rotation.z = sin(t * 33) * .035 * v; g.position.y = Math.abs(sin(t * 29)) * .06 * v; });
    p.part(0, 1.35, -.1, q => { q.ball(0, 0, 0, 1.6, '#fff2a0', { seg: 18, sy: .72, sz: 1.14, flat: 1 }); for (const [a, k] of [[-.6, 0], [0, 1], [.6, 2], [1.4, 0], [-1.4, 1]]) q.ball(sin(a) * 1.5, .15 * (k - 1), cos(a) * 1.72, .22, ['#ff4a5e', '#3f8fff', '#ff9a3d'][k], { seg: 8, flat: 1 }); }, (g, t) => { const v = s.bung; g.visible = v > .05; g.scale.setScalar(Math.max(.05, v) * (1 + sin(t * 31) * .035 * s.rung)); });
  };
  const quan = p => { p.soft(0, 1, 0, 1.7, .6, .95, '#ff5c8a', { b: .16 }); for (const s of [-1, 1]) p.soft(s * .46, .35, 0, .84, .85, .92, '#ff5c8a', { b: .14, rz: s * .1 }); p.box(0, 1.48, 0, 1.72, .16, .98, '#ffffff'); for (const [x, y] of [[-.55, .75], [0, 1.1], [.5, .7], [.62, 1.2], [-.62, 1.25]]) p.ball(x, y, .46, .13, '#ffffff', { seg: 7, sz: .3 }); };
  const nutTo = p => { p.cyl(0, 0, 0, 2, .3, INK, { seg: 24 }); p.cyl(0, .06, 0, 1.85, .28, SUN, { seg: 24 }); p.cyl(0, .3, 0, 1.35, .42, '#4fdc5a', { seg: 24, r2: 1.2, top: '#b6ff9c' }); };
  const rBot = on => p => { const c = on ? '#ffe14d' : '#8b93ad'; for (const s of [-1, 1]) { p.box(s * .38, 0, 0, .4, .5, .6, INK); p.cyl(s * .98, .85, 0, .15, .85, STEEL, { seg: 7, rz: on ? s * 2.6 : 0 }); } p.soft(0, .45, 0, 1.6, 1.15, 1, on ? '#ff9a3d' : '#767e9a', { b: .18 }); p.soft(0, 1.6, 0, 1.75, 1.3, 1.1, c, { b: .22 }); p.soft(0, 1.85, .48, 1.4, .85, .16, '#26335f', { b: .06 }); for (const s of [-1, 1]) if (on) { p.ball(s * .34, 2.32, .58, .23, '#8df0ff', { seg: 10, flat: 1 }); p.ball(s * .34, 2.32, .77, .08, '#ffffff', { seg: 6, flat: 1 }); } else p.box(s * .34, 2.22, .6, .4, .09, .04, '#7784b8', { flat: 1 }); if (on) for (let i = -2; i < 3; i++) p.box(i * .12, 1.96 + i * i * .025, .6, .12, .08, .04, '#8df0ff', { flat: 1 }); p.cyl(0, 2.85, 0, .06, .4, STEEL, { seg: 6 }); p.ball(0, 3.35, 0, .22, on ? '#ff4a5e' : '#5a6280', { seg: 9 }); };
  const pinTo = p => { p.cyl(-1.1, .75, 0, .72, 2, '#4fc46a', { rz: -PI / 2, seg: 18 }); p.cyl(-1.12, .75, 0, .74, .5, INK, { rz: -PI / 2, seg: 18 }); p.cyl(.88, .75, 0, .3, .26, STEEL, { rz: -PI / 2, seg: 10 }); for (const [w, h] of [[.6, .18], [.18, .6]]) p.box(.25, .75 - h / 2, .7, w, h, .1, '#fff', { flat: 1 }); for (const s of [-1, 1]) p.ball(-.02 + s * .22 + .22, 1.42, .3, .1, INK, { seg: 6 }); };

  async function steps(m, lv) {
    const tatDen = lv === 1 || (lv === 3 && Math.random() < .5);          // mức 3: câu cuối đổi giữa nhớ luật màu và luật tắt đèn
    const B = C.blocks.robot, c = { x: B.x, z: B.z + 8 }, TH = window.THREE, L1 = lv === 1, at = (x, z) => ({ x: c.x + x, z: c.z + z }), prop = (f, x, y, z, o) => m.prop(f, c.x + x, y, c.z + z, o), bb = C.who(WHO), note = (...a) => { if (!G.isSpeaking()) G.BK.note(...a); };
    const hold = () => { if (!P.frozen) C.freeze(true); C.san = { x: c.x, z: c.z }; }, free = () => { C.san = null; m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, cam = (x, z, dist, y = 2, pitch = .36) => m.shot({ x: c.x + x, z: c.z + z, y, yaw: 0, dist, pitch });
    let live = true; const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }; m.clean(() => { live = false; });
    const di = (x, z) => m.npcTo(WHO, c.x + x, c.z + z, 9);

    // ---------- trời tối, đèn đường tắt: giữ giờ ban ngày rồi hạ ánh sáng. Cuối truyện chuyển sang đêm thật thì đèn cả phố tự bật
    const h0 = C.time ? C.time() : null, D = C.DAY, DK = { bg: '#222a63', fog: '#222a63', near: 50, far: 150, sun: '#a9b8ff', sunI: .85, hemi: '#a9b4ff', hemiI: 1.35 }, mix = (a, b, u) => '#' + new TH.Color(a).lerp(new TH.Color(b), u).getHexString();
    const troi = u => { if (!live) return; const o = {}; for (const k in DK) o[k] = typeof DK[k] === 'number' ? D[k] + (DK[k] - D[k]) * u : mix(D[k], DK[k], u); C.sky(o); C.atlas.mat().color.set(mix('#ffffff', '#7f88c0', u)); };
    m.clean(() => { C.sky(D); C.atlas.mat().color.set('#ffffff'); if (h0 != null) C.setTime(h0); }); if (C.setTime) C.setTime(10);

    // ---------- vật của nhiệm vụ sáng hơn phố tối, để bé nhìn rõ màu. Đèn và tia lửa thì tự phát sáng
    const mR = new TH.MeshLambertMaterial({ vertexColors: true }), mS = new TH.MeshBasicMaterial({ vertexColors: true }), ro = (g, k = mR) => g.traverse(o => { if (o.isMesh && (o.material === C.mat() || o.material === mR)) o.material = k; }), mo = v => mR.color.setRGB(1 + 1.35 * v, 1 + 1.2 * v, 1 + .6 * v), veCu = m.prop; mo(1);
    m.prop = (...a) => { const x = veCu(...a); ro(x.g); return x; }; m.clean(() => { m.prop = veCu; });
    // ---------- quầng sáng dưới đất
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; { const x = cv.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,236,150,.85)'); g.addColorStop(.55, 'rgba(255,220,110,.4)'); g.addColorStop(1, 'rgba(255,210,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
    const tex = new TH.CanvasTexture(cv), geo = new TH.PlaneGeometry(2, 2).rotateX(-PI / 2), vet = []; m.clean(() => { vet.forEach(v => { C.scene.remove(v); v.material.dispose(); }); tex.dispose(); geo.dispose(); });
    const sang = (x, z, r, col = '#ffffff') => { const v = new TH.Mesh(geo, new TH.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, color: col, fog: false })); v.position.set(x, .33, z); v.scale.set(r, 1, r); v.renderOrder = 1; C.scene.add(v); vet.push(v); return v; };
    const puff = (x, y, z, col = '#ffffff', n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, q = prop(p => p.ball(0, 0, 0, .4, i % 2 ? col : '#fff3d6', { seg: 7, flat: 1 }), x, y, z, { shadow: false }); quiet(m.tween(650, u => { q.g.position.set(c.x + x + cos(a) * u * 2.3, y + .14 + sin(a) * u * 1.4 + u, c.z + z + .3); q.g.scale.setScalar(1.05 - u); }).then(() => q.remove())); } };

    // ---------- toà nhà robot khổng lồ ngủ gục: đầu cúi, mắt nhắm, bánh răng đứng im
    const dau = B.parts.find(a => a.y > 8), may = B.parts.map(a => [a, a.tick]); let ngu = 1, vui = 0; may.forEach(([a, f]) => { a.tick = (g, t, dt) => { if (ngu && a !== dau) return; f(g, t, dt); if (a === dau) { g.rotation.x = ngu * .3; if (ngu) g.rotation.y *= .15; if (vui) { g.rotation.z = sin(t * 7) * .16; g.position.y = 9 + Math.abs(sin(t * 7)) * .55; } } }; });
    const mi = new C.Paint(); mi.soft(0, 1.24, 3.05, 5.5, 2.75, .7, '#1b2145', { b: .15 }); for (const s of [-1, 1]) for (let i = -3; i < 4; i++) mi.box(s * 1.35 + i * .2, 2.62 + i * i * .045, 3.42, .22, .16, .06, '#7f8fd0', { flat: 1, rz: i * .16 }); mi.box(0, 1.7, 3.42, .7, .14, .06, '#7f8fd0', { flat: 1 });
    const man = mi.mesh(); dau.g.add(man); const matMo = () => { if (man.parent) { man.parent.remove(man); man.traverse(o => o.geometry && o.geometry.dispose()); } }; m.clean(() => { matMo(); may.forEach(([a, f]) => { a.tick = f; }); dau.g.rotation.x = 0; dau.g.position.y = dau.y; });

    // ================= mở màn: phụt, tối om
    hold(); quiet(di(-13.6, -6.4)); cam(0, -10, 27, 6, .2); await m.tween(700, u => troi(u)); G.sfx('wrong'); await m.nap(500);

    // ================= HỒI 1. Đêm mất điện: đồ nào chạy bằng pin?
    if (lv < 3) {
      const pin = any(['denpin', 'khien', 'robot'], L1 ? 2 : 3), camD = any(['tulanh', 'tivi', 'noi'], L1 ? 2 : 3), spots = G.shuffle([[-8.4, -4.8], [0, -5.4], [8.2, -4.8], ...(L1 ? [[7, 1.4]] : [[-8, 1.4], [7.6, 1.4]]), ...(L1 ? [] : [[-3.6, -1.4]])]).map(([x, z]) => at(x, z)), giu = [];
      await m.collect({ key: 'mat-dien', label: 'Mất điện: đồ dùng pin vẫn chạy', skill: 'kh.andien', spots, shot: { ...at(0, -1), y: 1.6, yaw: 0, dist: 22, pitch: .55 }, items: [...pin, ...camD].map(k => ({ k, ok: pin.includes(k), build: VAT[k] })), ask: L1 ? [A.out, T.find] : A.out, explain: o => [CAU[o.k], A.outY],
        found: async o => { const x = P.x, z = P.z, r = m.prop(VAT[o.k], x + 1.6, 0, z - .4), q = sang(x + 1.6, z - .4, 3.4); giu.push([r, q]); quiet(m.tween(1100, u => { r.g.position.y = .14 + Math.abs(sin(u * PI * 3)) * .9; r.g.rotation.y = sin(u * PI * 4) * .5; })); await m.say(CAU[o.k]); }, after: A.outY });
      giu.forEach(([r, q]) => { r.remove(); q.visible = false; });
    }
    // đèn pin trong tay: vùng sáng đi theo bé
    const soi = sang(P.x, P.z, 6.5); tick(() => { soi.position.x = P.x + sin(P.yaw) * 1.2; soi.position.z = P.z + cos(P.yaw) * 1.2; }); G.sfx('star'); await m.say(T.den);

    // ================= HỒI 2. Chỗ nguy hiểm: tránh xa, gọi người lớn
    const sua = async l => { hold(); quiet(m.walk(c.x + 4, c.z + 5)); cam(0, -3, 19); for (const [r, x, z] of l) { await di(x + 1.9, z + 1.2); bb.anim = 'cheer'; G.sfx('pop'); await m.nap(350); r.remove(); puff(x, 1, z, '#8df0ff', 7); G.sfx('star'); bb.anim = 'idle'; } quiet(di(-13.6, -6.4)); };
    if (L1) {
      hold(); const day0 = prop(HONG.g0, 0, 0, -7.4, { s: 1.3 }), ld = sang(c.x, c.z - 7.2, 3.4, '#ffc070'), VIEC1 = { so: A.oTouch, choi: A.oPlay, goi: A.oCall };
      const doc = async () => { await m.say(A.fray); for (const k of any(Object.keys(VIEC1), 3)) { const s = W.pads.find(x => x.o && x.o.k === k), sang0 = s && s.lab.el.classList.contains('glow'); if (s && !sang0) s.cls('glow', true); await m.say(VIEC1[k]); if (s && !sang0) s.cls('glow', false); } };      // đọc tới việc nào thì thẻ việc đó sáng lên, vì bé chưa đọc được
      await m.choose({ key: 'day-son', label: 'Thấy dây điện sờn thì gọi người lớn', skill: 'kh.andien', shot: { ...at(0, -1), y: 2.4, yaw: 0, dist: 20, pitch: .46 }, options: [{ k: 'goi', ok: true, html: '📣' }, { k: 'choi', html: '🧸' }, { k: 'so', html: '👆' }], ask: doc, explain: o => [o.k === 'so' ? A.wTouch : A.wPlay, A.callY], brief: A.callY, after: A.callY });
      await sua([[day0, 0, -7.4]]); ld.visible = false;
    } else if (lv === 2) {
      hold(); const L = G.shuffle([...['g0', 'g1', 'g2'].map(k => [k, HONG[k], 1]), ...any(Object.keys(TOT), 3).map(k => [k, TOT[k], 0])]), X = L.map((_, i) => -8.6 + i * 3.7), vat = L.map(([, f], i) => prop(f, X[i], 0, -5.6)), bi = [], co = i => !!bi[i];
      const tog = i => { if (bi[i]) { bi[i].remove(); bi[i] = null; } else { bi[i] = prop(cam3, X[i], 0, -3.4, { s: .82 }); quiet(m.tween(260, u => { if (bi[i]) bi[i].g.scale.setScalar(.82 * (.3 + .7 * u)); })); } }, set = f => L.forEach((_, i) => { if (co(i) !== !!f(i)) tog(i); });
      await m.make({ key: 'cam-bien', label: 'Cắm biển cấm ở chỗ điện hỏng', skill: 'kh.andien', shot: { x: .8, y: 1.8, z: -1.6, dist: 23, pitch: .46 }, build: a => L.forEach((_, i) => a.pad(X[i], -.9, '', () => tog(i), { color: SUN, r: 1.6 })), check: () => { const i = L.findIndex((x, i) => co(i) !== !!x[2]); return i < 0 || { i }; }, reset: () => set(() => 0), wrong: () => set(i => i === L.findIndex(x => !x[2])),
        solve: async f => { for (let i = 0; i < 6; i++) if (co(i) !== !!L[i][2]) { tog(i); if (!f) { G.sfx('pop'); if (L[i][2]) await m.say(A[L[i][0]]); } } }, ask: [A.touch, T.sign], explain: ({ i }) => m.say(L[i][2] ? A[L[i][0]] : T.good), after: [A.done, A.adult] });
      L.forEach((x, i) => { if (!x[2]) vat[i].remove(); }); bi.forEach(b => b && b.remove()); await sua(L.map((x, i) => [vat[i], X[i], -5.6, x[2]]).filter(x => x[3]));
    } else {
      hold(); const day0 = prop(HONG.g0, 0, 0, -7.2, { s: 1.3 }), ld = sang(c.x, c.z - 7, 3.4, '#ffc070');
      await m.order({ key: 'gap-day-hong', label: 'Dừng lại, lùi xa, gọi người lớn, người lớn sửa', skill: 'kh.andien', shot: { ...at(0, -1), y: 2, yaw: 0, dist: 21, pitch: .46 }, items: ['s0', 's1', 's2', 's3'].map((k, pos) => ({ k, pos, build: BUOC[k] })), ask: A.see, explain: (o, pos) => [A.turn, A['s' + pos]], brief: (o, pos) => A['s' + pos], placed: o => A[o.k] });
      await sua([[day0, 0, -7.2]]); ld.visible = false;
    }

    // ================= HỒI 3. Khép vòng dây cho robot sáng mắt
    const Z = 3.3, RZ = -5.7;
    const mach = wd => {
      const H = 3, r = []; for (let x = 0; x < wd; x++) r.push([x, 0]); for (let y = 1; y < H; y++) r.push([wd - 1, y]); for (let x = wd - 2; x >= 0; x--) r.push([x, H - 1]); for (let y = H - 2; y > 0; y--) r.push([0, y]);
      const px = x => (x - (wd - 1) / 2) * Z, pz = y => RZ + y * Z, k0 = r.findIndex(([x, y]) => !x && y === 1), order = r.map((_, i) => r[(k0 + 1 + i) % r.length]), T = [], keep = []; keep.push(prop(p => { p.box(0, -.06, RZ + Z, wd * Z + 1.1, .16, 3 * Z + 1.1, INK, { flat: 1 }); p.box(0, -.02, RZ + Z, wd * Z + .6, .16, 3 * Z + .6, '#3a5a80', { flat: 1 }); }, 0, 0, 0, { shadow: false }));
      const nua = (p, x, z, w, d, col) => { p.box(x, .12, z, w + (w > d ? 0 : .22), .3, d + (d > w ? 0 : .22), INK, { flat: 1 }); p.box(x, .14, z, w, .34, d, col, { flat: 1 }); }, seg = (k, on, cut) => p => { const col = on ? '#ffe14d' : '#ff5c6c', h = Z / 2; if (k === 'goc' && cut) { nua(p, h - .5, 0, 1, .42, col); nua(p, 0, h - .5, .42, 1, col); for (const e of [-1, 0, 1]) { p.cyl(.66, .3, e * .1, .05, .42, '#ffb52e', { rz: PI / 2 + e * .3, seg: 5, flat: 1 }); p.cyl(e * .1, .3, .66, .05, .42, '#ffb52e', { rx: -PI / 2 + e * .3, seg: 5, flat: 1 }); } } else if (k === 'goc') { nua(p, h / 2, 0, h, .42, col); nua(p, 0, h / 2, .42, h, col); p.cyl(0, .14, 0, .34, .36, col, { seg: 12, flat: 1 }); } else if (cut) for (const s of [-1, 1]) { nua(p, s * (h - .5), 0, 1, .42, col); for (const e of [-1, 0, 1]) p.cyl(s * .66, .3, e * .1, .05, .42, '#ffb52e', { rz: s * PI / 2 + e * .3, ry: e * .4, seg: 5, flat: 1 }); } else nua(p, 0, 0, Z, .42, col); };
      const rob = [0, 1].map(on => prop(rBot(on), px(wd - 1), .1, pz(1) + .75, { s: on ? .82 : .78 })); rob[1].g.visible = false; keep.push(...rob, prop(pinTo, px(0), .1, pz(1), { s: .95 }));
      const ben = ['#ff5c6c', '#ffe14d'].map((col, k) => [0, wd - 1].map(x => { const b = prop(p => nua(p, 0, 0, .42, Z, col), px(x), .08, pz(1), { shadow: false }); b.g.visible = !k; keep.push(b); return b; })), benSang = v => ben.forEach((l, k) => l.forEach(b => { b.g.visible = !!k === v; }));
      const V = { wd, T, px, pz, good: t => !t.cut && (t.k === 'goc' ? (t.r - t.want) % 4 === 0 : (t.r - t.want) % 2 === 0), ve: t => { const k = [t.k, !!t.on, !!t.cut].join(); if (t.key !== k) { if (t.p) t.p.remove(); t.key = k; t.p = prop(seg(t.k, t.on, t.cut), t.x, .1, t.z, { shadow: false }); } t.p.g.rotation.y = -t.r * PI / 2; },
        xoay: async t => { const a = -t.r * PI / 2; t.r++; await m.tween(200, u => { t.p.g.rotation.y = a - u * PI / 2; }); }, off: () => { benSang(false); T.forEach(t => { t.on = false; V.ve(t); }); rob[0].g.visible = true; rob[1].g.visible = false; tia.g.visible = false; },
        flow: async () => { V.off(); tia.g.visible = true; tia.g.position.set(c.x + px(0), .9, c.z + pz(1)); for (const t of T) { const a = tia.g.position.clone(); await m.tween(190, u => tia.g.position.set(a.x + (c.x + t.x - a.x) * u, .8 + sin(u * PI) * .3, a.z + (c.z + t.z - a.z) * u)); if (!V.good(t)) { G.sfx('wrong'); quiet(m.tween(700, u => { tia.g.position.y = .8 + Math.abs(sin(u * PI * 4)) * .8; })); return t; } t.on = true; V.ve(t); note(300 + T.indexOf(t) * 60, .16, 'triangle', .16); }
          if (T.indexOf(T[T.length - 1]) >= 0) { benSang(true); rob[0].g.visible = false; rob[1].g.visible = true; tia.g.visible = false; G.sfx('star'); await m.tween(600, u => { rob[1].g.position.y = .24 + Math.abs(sin(u * PI * 2)) * .8; }); } return null; },
        kill: () => { keep.forEach(k => k.remove()); T.forEach(t => t.p.remove()); tia.remove(); } };
      const tia = prop(p => { p.ball(0, 0, 0, .52, '#fff27a', { seg: 14, flat: 1 }); for (let i = 0; i < 8; i++) p.cone(cos(i * .785) * .45, sin(i * .785) * .45, -.05, .15, .42, '#ffb52e', { rz: i * .785 - PI / 2, seg: 4, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .18, .12, .46, .1, INK, { seg: 7 }); p.ball(s * .3, -.08, .42, .08, '#ff8fa8', { seg: 6 }); } p.box(0, -.12, .5, .2, .06, .05, INK); }, 0, .9, 0, { s: 1.15, shadow: false }); ro(tia.g, mS); tia.g.visible = false;
      // dây đi từ pin: lên trên, sang phải, tới robot, rồi vòng về
      order.forEach(([x, y]) => { if (y === 1 && (x === 0 || x === wd - 1)) return; const cx = x === 0 || x === wd - 1, g = cx ? { k: 'goc', w: x === 0 ? (y === 0 ? 0 : 3) : (y === 0 ? 1 : 2) } : { k: 'thang', w: 0 }; const t = { k: g.k, want: g.w, r: g.w, x: px(x), z: pz(y) }; T.push(t); V.ve(t); }); return V;
    };
    const dia = p => { p.cyl(0, .05, 0, 1.42, .1, '#ffffff', { seg: 22, flat: 1 }); p.cyl(0, .07, 0, 1.25, .1, '#6f8fc4', { seg: 22, flat: 1 }); }, SHOT = { ...at(0, -.6), y: 1.4, yaw: 0, dist: 21.5, pitch: .74 };
    const xoayQ = async (V, n) => {
      const roi = any(V.T, n), dao = () => roi.forEach(t => { do t.r = t.want + 1 + Math.floor(Math.random() * 3); while (V.good(t)); V.ve(t); }); dao();
      await m.make({ key: `xoay-${V.wd}-${n}`, label: `Xoay ${n} mảnh dây cho kín mạch`, skill: 'rb.mach', shot: { y: 1.4, z: -.6, dist: 21.5, pitch: .72 }, build: a => roi.forEach(t => { a.pad(t.x, t.z, '', () => V.xoay(t), { build: dia, pad: false, r: 1.45 }); }), check: () => V.T.every(V.good) || 'ho', reset: () => V.off(), wrong: dao,
        solve: async f => { for (const t of roi) while (!V.good(t)) { await V.xoay(t); if (!f) { G.sfx('pop'); await m.nap(200); } } }, ask: again => m.say(L1 || again ? [M.close, T.step] : M.close), explain: async () => { await V.flow(); await m.say([M.stuck, M.spin]); }, after: async () => { await V.flow(); await m.say(M.yes); } });
    };
    const lapDay = async (t, k) => { const r = m.prop(VAT[k], P.x, 1.6, P.z, { s: .72, shadow: false }); await r.move(c.x + t.x, .1, c.z + t.z, 700, 3); t.cut = false; V.ve(t); lap.push(r); r.g.scale.setScalar(.62); G.sfx('pop'); };
    const lap = [], V = mach(L1 ? 3 : 4); hold(); quiet(m.walk(c.x, c.z + 4.6)); C.pal.spot = at(3.2, 5.6); m.shot(SHOT); puff(0, 1, -2.4, '#8df0ff', 8); await m.say(M.safe); if (bb.x > c.x - 8.5) { bb.x = c.x - 13.6; bb.z = c.z - 6.4; bb.yaw = .5; if (bb.to) { const f = bb.to.res; bb.to = null; if (f) f(); } }
    if (L1) await xoayQ(V, 2);
    else if (lv === 2) {
      let ho = null; const dat1 = () => { if (ho) return; const o = W.pads.find(x => x.o && x.o.ho && x.o.ok); ho = V.T.find(t => Math.hypot(c.x + t.x - o.x, c.z + t.z - o.z) < .1); ho.cut = true; V.ve(ho); };      // máy tự xáo chỗ, nên xem ô đúng rơi vào đâu rồi mới làm hở dây ở đó
      await m.collect({ key: 'tim-ho', label: 'Tìm chỗ dây bị hở', skill: 'rb.mach', shot: SHOT, spots: V.T.map(t => at(t.x, t.z)), items: V.T.map((_, i) => ({ ho: 1, ok: !i, build: dia })), ask: () => { dat1(); return m.say(M.find); }, explain: async () => { await m.say(M.ok); await V.flow(); await m.say(M.stuck); V.off(); }, after: async () => { await V.flow(); await m.say(M.stuck); } });
      const g = one(KL); V.off();
      await m.collect({ key: 'lap-' + g, label: 'Lấp chỗ hở bằng đồ kim loại', skill: 'rb.mach', shot: SHOT, spots: G.shuffle([[-9.6, -3], [9.6, -3], [-6, 4.6]]).map(([x, z]) => at(x, z)), items: [g, ...any(KO, 2)].map(k => ({ k, ok: k === g, build: VAT[k] })), ask: M.which, explain: o => [DAN[o.k], M.rule], found: async o => { await lapDay(ho, o.k); await m.say(DAN[o.k]); await V.flow(); }, after: M.yes });
    } else {
      const ho = [V.T.filter(t => t.k === 'thang' && t.z < -4), V.T.filter(t => t.k === 'thang' && t.z > -1)]; const cho = [ho[0][0], ho[0][1], one(ho[1])]; cho.forEach(t => { t.cut = true; V.ve(t); }); let i = 0;
      await m.collect({ key: 'dan-dien', label: 'Tìm vật cho điện đi qua', skill: 'rb.mach', shot: SHOT, spots: G.shuffle([[-9.7, -6], [9.7, -6], [-9.7, -1], [9.7, -1], [-6, 4.7], [6.2, 4.7]]).map(([x, z]) => at(x, z)), items: [...KL, ...KO].map(k => ({ k, ok: KL.includes(k), build: VAT[k] })), ask: M.metal, explain: o => [DAN[o.k], M.plast], found: async o => { await lapDay(cho[i++], o.k); await Promise.all([V.flow(), m.say(DAN[o.k])]); }, after: M.rule });
      hold(); m.shot(SHOT); await m.nap(300); lap.forEach(r => r.remove()); V.off(); G.sfx('wrong'); await xoayQ(V, 6);
    }

    // robot khổng lồ tỉnh dậy, nhưng phố vẫn tối
    hold(); cam(0, -12, 26, 7.4, .16); await m.nap(300); matMo(); G.sfx('win'); await m.tween(900, u => { ngu = 1 - u; }); ngu = 0; const nha = [sang(c.x, c.z - 12, 11, '#ffe9a0')]; vui = 1; await m.nap(500); vui = 0; dau.g.position.y = dau.y; await m.say(T.dark); V.kill(); lap.forEach(r => r.remove());

    // ================= HỒI 4. Tiếng ù ù: vật rung thì kêu
    const s = { rung: 1, bung: 1 }, u = prop(xe(s), -26, 0, 6, { sr: 2 }), lb = sang(0, 0, 4.6, '#ffe9a0'); let kieu = 0, nhip = 0; tick(t => { lb.position.x = u.g.position.x; lb.position.z = u.g.position.z; lb.visible = s.bung > .1 && u.g.visible; if (kieu && s.rung && t - nhip > .55) { nhip = t; const d = Math.hypot(P.x - u.g.position.x, P.z - u.g.position.z); note(92, .6, 'sawtooth', Math.max(.03, .2 - d * .005), 84); } });
    const chay = async (x, z, v = 15) => { const dx = x - u.x, dz = z - u.z, L = Math.hypot(dx, dz); if (L < .2) return; u.g.rotation.y = Math.atan2(dx, dz); await u.move(x, 0, z, L / v * 1000); }, dat = (x, z, yaw = 0) => { u.x = x; u.z = z; u.g.position.set(x, .14, z); u.g.rotation.y = yaw; };
    kieu = 1;
    if (lv === 3) {                                                        // chỉ nghe còi, chưa thấy xe
      u.g.visible = false; const k = Math.floor(Math.random() * 3), L = [[2, 2, 2], [1, 2, 3], [3, 2, 1]][k]; hold(); let lb2 = m.label(bang(L, -1), { x: c.x, y: 5.3, z: c.z - 6 }, { far: 300, ref: 24, max: 1.1 });
      const coi = async () => { for (let i = 0; i < 3; i++) { lb2.el.innerHTML = bang(L, i); const v = [0, .06, .18, .42][L[i]]; note(700, .26, 'triangle', v); setTimeout(() => { if (live) note(520, .3, 'triangle', v); }, 260); await m.nap(800); } lb2.el.innerHTML = bang(L, 3); }; kieu = 0;
      await m.choose({ key: 'coi-xe-' + ['yen', 'gan', 'xa'][k], label: 'Nghe còi xe: ' + ['không đổi, xe đứng yên', 'to dần, xe lại gần', 'nhỏ dần, xe đi xa'][k], skill: 'kh.amthanh', gap: 7.4, at: at(0, 3), shot: { ...at(0, -.6), y: 3.2, yaw: 0, dist: 21.5, pitch: .4 }, options: [0, 1, 2].map(i => ({ i, ok: i === k, y: 2.3, html: dang(i) })), ask: async () => { await m.say(S.car); await coi(); await m.say(S.carQ); }, explain: async o => { await m.say([S['car' + o.i], S.carL]); await coi(); }, brief: S.carL, after: S['car' + k] }); lb2.remove(); u.g.visible = true; kieu = 1;
    }
    hold(); quiet(m.walk(c.x + 2, c.z + 1)); C.pal.spot = at(4.4, 1.8); cam(0, 2, 20, 2, .36); dat(c.x - 24, c.z + 5); const toi = chay(c.x - 3.5, c.z + 4.6, 13); quiet(toi); await m.say(T.hum); await toi; u.g.rotation.y = .5; await m.nap(400); const chuon = chay(c.x + 24, c.z + 5.4, 17); quiet(chuon); await m.say(T.chase); await chuon; dat(c.x - 14, c.z + 16, -PI / 2);
    // lái xe đuổi theo cái bụng sáng, đi hết một vòng quanh xưởng
    free(); await m.ride('buggy'); const rx = [C.road(4), C.road(5)], rz = [B.z - 24, B.z + 24], V5 = [[rx[0] + 3, rz[1]], [rx[0], B.z], [rx[0] + 4, rz[0]], [rx[1] - 4, rz[0]], [rx[1], B.z - 2]], cx = V5.map(([x, z]) => ({ x, z }));
    for (let i = 0; i < 5; i++) { const q = cx[i + 1] || { x: rx[1], z: rz[1] - 2 }; quiet(chay(q.x, q.z, 24)); await m.rings([cx[i]], { say: i === 0 ? T.ring : i === 3 ? S.near : null, ry: i % 2 && i !== 3 ? 0 : i === 4 ? 0 : PI / 2 }); }
    m.unride(); u.g.visible = false; await m.go(at(1, 4.6), { say: T.park, icon: '👣', r: 3 });

    if (L1) {                                                              // Ù Ù trốn trong thùng: thùng nào rung thì có tiếng
      hold(); const CO = ['#ff9f43', '#58c46a', '#b48cff'], thung = (col, ok) => p => p.part(0, 0, 0, q => { q.soft(0, 0, 0, 2.7, 2.3, 2.3, col, { b: .14 }); q.box(0, 0, 0, .4, 2.34, 2.36, CREAM); q.box(0, 2.2, 0, 2.9, .25, 2.5, col); q.box(0, 2.26, 0, 2.94, .1, .4, CREAM); }, ok ? (g, t) => { g.position.x = sin(t * 38) * .12; g.rotation.z = sin(t * 29) * .06; g.position.y = Math.abs(sin(t * 23)) * .1; } : null); let cho = null;
      await m.choose({ key: 'thung-rung', label: 'Tìm thùng đang rung và kêu', skill: 'kh.amthanh', options: CO.map((col, i) => ({ ok: !i, build: thung(col, !i) })), ask: S.which, explain: S.still, brief: S.shake, after: async () => { cho = { x: P.x, z: P.z }; await m.say(S.shake); } });
      hold(); dat(cho.x, cho.z); u.g.visible = true; puff(cho.x - c.x, 1.6, cho.z - c.z, '#ff9f43', 12); G.sfx('pop'); quiet(u.move(c.x, 0, c.z - 4, 700, 2.5)); await m.nap(500); u.g.rotation.y = 0;
    } else { dat(c.x, c.z - (lv === 2 ? 5.6 : 4.4)); u.g.visible = true; puff(0, 1.5, -4.4, '#fff', 8); G.sfx('pop'); }
    if (lv === 2) await m.choose({ key: 'het-keu', label: 'Giữ tay cho hết rung thì hết kêu', skill: 'kh.amthanh', at: at(0, 2.6), shot: { ...at(0, 0), y: 2, yaw: 0, dist: 20, pitch: .42 }, options: ['hold', 'again', 'away'].map(k => ({ k, ok: k === 'hold', build: NGUNG[k] })), ask: S.stopQ, explain: o => [S[o.k], S.quiet], brief: S.quiet });
    // giữ tay vào bụng xe: hết rung, hết tiếng, rồi… ợ
    hold(); if (lv === 2) quiet(u.move(c.x, 0, c.z - 4.4, 400)); cam(0, -3, 15.5, 2.2, .3); C.pal.spot = at(-4.6, -1.2); await m.walk(c.x + 2.7, c.z - 3.2); P.yaw = -PI / 2; const giu = m.say([S.hold, S.quiet]); quiet(giu); await m.tween(1500, v => { s.rung = 1 - v; }); s.rung = 0; kieu = 0; await giu; quiet(di(-6.4, -3.6)); await m.nap(500);
    note(170, .9, 'sawtooth', .3, 60); await m.tween(700, v => { s.bung = 1 + sin(v * PI) * .55; }); G.sfx('pop'); const bay = any(ALL, 7).map((t, i) => { const r = prop(long(t), 0, 2, -2.6, { s: .8, shadow: false }); ro(r.g, mS); quiet(m.tween(900 + i * 60, v => { const x = -9 + i * 3; r.g.position.set(c.x + x * v, 2 + sin(v * PI) * 4.6 - 1.9 * v, c.z - 2.6 + (i % 2 ? 2.7 : 3.8) * v); r.g.rotation.z = (1 - v) * 9; })); return r; }); quiet(m.tween(900, v => { s.bung = 1 - v; })); await m.say(T.burp, UU);
    const q = prop(quan, 0, 2, -2.6, { s: 1.05, shadow: false }), qx = bb.x - c.x, qz = bb.z - c.z; await m.tween(900, v => { q.g.position.set(c.x + qx * v, 2 + sin(v * PI) * 5 + 1.25 * v, c.z - 2.6 + (qz + 2.6) * v); q.g.rotation.z = (1 - v) * 8; }); G.sfx('pop'); const offQ = tick(() => q.g.position.set(bb.x, 3.05, bb.z)); m.shot({ x: bb.x + 2, z: bb.z + 1, y: 2.4, yaw: 0, dist: 11, pitch: .26 }); await m.say(T.pants);

    // ================= HỒI 5. Dạy Ù Ù luật nếu, thì
    s.bung = 0; free(); quiet(di(-12, -1)); await m.go(at(0, 3.4), { say: day(m.h), icon: '🎓', r: 2.6 }); hold(); offQ(); q.remove(); bay.forEach(r => { r.remove(); }); puff(0, 1.6, 2, SUN, 9); bb.x = c.x - 12.6; bb.z = c.z - 5; if (bb.to) { const r = bb.to.res; bb.to = null; r && r(); }
    const nhan = (h, y = 4.9, x = 0, z = -6) => m.label(h, { x: c.x + x, y, z: c.z + z }, { far: 300, ref: 25, max: 1.05, min: .5 });
    const xep = async r => {
      const yes = any(ALL.filter(t => fit(r, t)), 2), no = r.s && r.k ? [one(ALL.filter(t => t[0] === r.s && t[1] !== r.k)), one(ALL.filter(t => t[0] !== r.s && t[1] === r.k))] : any(ALL.filter(t => !fit(r, t)), 2), an = {}, bg = nhan(hang([svg(mat(r)) + DAU + svg(BOX(TIM)), em('?') + DAU + svg(BOX('#ffffff'))])), xoay0 = tick(() => { if (P.held) { P.held.rotation.y = 0; ro(P.held, mS); } }); u.g.visible = false;
      await m.sort({ key: 'xep-' + (r.no ? 'khong-' : '') + [r.s, r.k].filter(Boolean).join('-'), label: `Nếu ${r.no ? 'không phải' : 'là'} ${ten(r)} thì vào hộp tím`, skill: 'rb.neu', gap: 8.6, shot: { ...at(0, .6), y: 3, yaw: 0, dist: 20, pitch: .42 }, bins: [{ id: 1, build: hop(TIM, an, 1), color: '#cdb4ff' }, { id: 0, build: hop('#f6f7ff', an, 0), color: '#ffffff' }], items: [...yes, ...(yes.length < 2 ? yes : []), ...no].map(t => ({ t, bin: fit(r, t) ? 1 : 0, build: long(t) })),
        ask: [R.rule, ifS(r), R.else_], explain: it => [thingS(it.t), whyS(r, !!it.bin), ...(r.s && r.k && !it.bin ? [R.both] : []), it.bin ? ifS(r) : R.else_], brief: it => (it.bin ? ifS(r) : R.else_), placed: async it => { an[it.bin] = C.now; note(240, .12, 'square', .08, 160); await m.nap(700); G.sfx('star'); }, after: R.yes }); xoay0(); bg.remove(); u.g.visible = true;
    };
    const nhay = async a => { if (a === 'xoay') await m.tween(1300, v => { u.g.rotation.y = v * PI * 4; }); else await m.tween(1300, v => { u.g.position.y = .14 + Math.abs(sin(v * PI * 3)) * (a === 'nhay' ? 2.6 : .9); if (a === 'vo') u.g.rotation.z = sin(v * PI * 6) * .2; }); u.g.rotation.set(0, 0, 0); u.g.position.y = .14; };
    if (L1) {
      const now = one(['toi', 'mua', 'ban']), kia = one({ toi: ['mua', 'ban', 'nang'], mua: ['ban', 'nang'], ban: ['mua', 'nang'] }[now]), ks = G.shuffle([now, kia]), them = one(Object.keys(DOI).filter(k => !ks.includes(k))), bg = nhan(hang(ks.map(k => em(SEE[k][0]) + DAU + em(DOI[k][0]))), 5.3); dat(c.x, c.z - 5.4);
      const canh = now === 'mua' ? prop(p => { for (const [x, y, r] of [[0, 5.6, 1.2], [1.2, 5.4, .9], [-1.2, 5.4, .95]]) p.ball(x, y, 0, r, '#c9d6f2', { seg: 12, sy: .7 }); p.part(0, 0, 0, g => { for (let i = 0; i < 14; i++) g.ball(sin(i * 2.4) * 1.8, 2 + (i % 5) * .7, cos(i * 1.7) * 1.4, .11, '#7fd4ff', { seg: 6, sy: 2.4, flat: 1 }); }, (g, t) => { g.position.y = -(t * 4 % .7); }); }, 0, 0, -5.4, { shadow: false }) : now === 'ban' ? prop(p => { for (const [x, z, r] of [[-3.4, 1.8, .7], [-2.6, 2.6, .5], [3.2, 1.6, .75], [2.6, 2.7, .45], [0, 3.1, .55], [-1.4, 3.4, .35]]) { p.disc(x, z, r, '#8a5a34', .1, { seg: 14 }); p.disc(x + .15, z - .1, r * .55, '#6b4226', .13, { seg: 12 }); } }, 0, 0, -5.4, { shadow: false }) : null, bn = nhan(`<div class="CT-c item" style="border-radius:50%;padding:10px">${em(SEE[now][0])}</div>`, 1.5, 4.5, -5.4);
      await m.choose({ key: 'lam-' + now, label: when(now).slice(0, -1), skill: 'rb.neu', at: at(0, 3), shot: { ...at(0, -.6), y: 2.6, yaw: 0, dist: 21, pitch: .4 }, options: [...ks, them].map(k => ({ k, ok: k === now, build: DO[k] })), ask: [when(ks[0]), when(ks[1]), nowS(now), R.now], explain: () => [nowS(now), when(now)], brief: when(now) });
      hold(); cam(0, -3, 17, 2.6, .34); const mon = m.prop(DO[now], P.x, 1.4, P.z, { shadow: false }); await mon.move(c.x + (now === 'mua' ? 0 : 2.3), now === 'mua' ? 3 : .6, c.z - (now === 'mua' ? 5.4 : 4), 700, 2.4); if (canh && now === 'ban') { quiet(m.tween(1100, v => { u.g.position.x = c.x + sin(v * PI * 4) * 3; canh.g.scale.setScalar(1 - v * .98); })); } else quiet(nhay('vo')); await m.say(R.yes); if (canh) canh.remove(); mon.remove(); bg.remove(); bn.remove(); dat(c.x, c.z - 5.4);
    } else if (lv === 2) await xep(one([() => ({ s: one(KS) }), () => ({ k: one(KC) }), () => ({ s: one(KS), no: 1 }), () => ({ k: one(KC), no: 1 })])());
    else {
      await xep({ s: one(KS), k: one(KC) });
      if (!tatDen) {
      hold(); dat(c.x, c.z - 5.4); const ks = any(KC, 2), ac = any(Object.keys(ACT), 3), now = one(ks), viec = k => ac[ks.indexOf(k)], the = hang(ks.map(k => svg(mat({ k })) + DAU + svg(VIEC[viec(k)]))), bg = nhan(the, 5.3); let bong = null; const tat = () => { if (bong) { bong.remove(); bong = null; } }, hien = v => { bg.el.innerHTML = v ? the : ''; if (bong) { bong.g.position.x = c.x + (v ? 5 : 0); bong.g.position.y = v ? -1.9 : .14; } };      // giấu luật thì đèn màu đứng đúng chỗ tấm bảng
      await m.choose({ key: 'nho-' + now, label: cw(now, viec(now)).slice(0, -1), skill: 'rb.neu', at: at(0, 3), shot: { ...at(0, -.6), y: 2.6, yaw: 0, dist: 21, pitch: .4 }, options: ac.map(a => ({ a, ok: a === viec(now), y: 2.3, html: svg(VIEC[a], 116) })), ask: async () => { tat(); hien(1); await m.say([...ks.map(k => cw(k, viec(k))), R.gone]); hien(0); G.sfx('pop'); bong = prop(p => { p.cyl(0, 0, 0, .7, .2, INK, { seg: 14 }); p.cyl(0, .1, 0, .14, 4.2, STEEL, { seg: 8 }); p.ball(0, 5.2, 0, 1.2, MAU[now][1], { seg: 20, flat: 1 }); p.ball(-.35, 5.65, .95, .22, '#fff', { seg: 7, flat: 1 }); }, 0, 0, -7.6); ro(bong.g, mS); await m.say([sees(now), R.now]); }, explain: async () => { hien(1); await m.say([R.look, cw(now, viec(now))]); }, brief: () => { hien(1); return m.say(cw(now, viec(now))); } });
      hold(); hien(1); cam(0, -3, 17, 2.6, .34); quiet(nhay(viec(now))); await m.say(R.yes); tat(); bg.remove();
      }
    }

    // ================= kết: đèn bay lên thành dây đèn, cả phố sáng
    hold(); cam(0, -4, 25, 4.6, .3); const N = 9, dl = any(ALL, N).map((t, i) => { const x = -10 + i * 2.5, y = 7.6 - cos((i - 4) / 4.6 * 1.4) * 1.5, r = prop(long(t), 0, 1, -4, { s: .72, shadow: false }); ro(r.g, mS); quiet(m.tween(900 + i * 70, v => { r.g.position.set(c.x + x * v, 1 + (y - 1) * v + sin(v * PI) * 1.5, c.z - 4 - 3.4 * v); r.g.rotation.y = (1 - v) * 7; })); return r; }); G.sfx('star'); const nt = prop(nutTo, 3.2, 0, 2.6); await m.nap(700); free(); await m.go(at(3.2, 2.6), { say: T.nut, icon: '💡', r: 1.8 });
    hold(); C.jump(); nt.g.scale.y = .5; cam(0, -8, 31, 6, .2); C.pal.spot = at(5, 3.4); await m.nap(450); G.sfx('win'); if (C.setTime) C.setTime(20.5); C.sky(D); C.atlas.mat().color.set('#ffffff'); soi.visible = false; vui = 1; dl.forEach((r, i) => sang(c.x - 10 + i * 2.5, c.z - 5, 3, '#8f8f8f')); mo(.12); nha.push(sang(c.x, c.z, 13, '#5a4a28'));
    if (tatDen) {                                                          // điện có lại rồi thì dùng cho khéo: phòng không có ai, phòng có bạn ngủ thì tắt đèn
      u.g.visible = false; nt.remove(); puff(0, 1.4, -5, '#8df0ff', 8); const R4 = G.shuffle(L1 ? ['be', 'ong', '', ''] : [one(['be', 'ong']), 'ngu', '', one(['be', 'ngu', ''])]), can = R4.map(w => w === 'be' || w === 'ong'), X = i => (i - 1.5) * 4.9, on0 = L1 ? R4.map(() => true) : R4.map((w, i) => (i === can.indexOf(true) ? false : i === can.indexOf(false) || Math.random() < .7)); let on = [...on0];
      const nhaP = R4.map((w, i) => [0, 1].map(k => { const r = prop(phong(w, k), X(i), 0, -5.6, { shadow: false }); if (k) ro(r.g, mS); return r; })), veP = () => nhaP.forEach((l, i) => l.forEach((r, k) => { r.g.visible = !!k === on[i]; })), nhun = i => m.tween(700, v => nhaP[i].forEach(r => r.g.scale.setScalar(1 + Math.abs(sin(v * PI * 2)) * .1))), loi = i => (!on[i] ? A.dark : R4[i] ? A.asleep : A.waste), giang = ({ i }) => { quiet(nhun(i)); return m.say(loi(i)); }; veP();
      await m.make({ key: 'tat-den', label: L1 ? 'Tắt đèn phòng không có ai' : 'Tắt đèn phòng trống và phòng có người ngủ', skill: 'kh.andien', shot: { x: .8, y: 1.8, z: -1.6, dist: 23, pitch: .42 }, build: a => R4.forEach((_, i) => a.pad(X(i), -2, '', () => { on[i] = !on[i]; veP(); }, { color: SUN, r: 1.7 })), check: () => { const i = on.findIndex((v, i) => v !== can[i]); return i < 0 || { i }; }, reset: () => { on = [...on0]; veP(); }, wrong: () => { on = [...on0]; veP(); },
        solve: async f => { for (let i = 0; i < 4; i++) if (on[i] !== can[i]) { on[i] = can[i]; veP(); if (!f) { G.sfx('pop'); await m.nap(600); } } }, ask: () => m.say([A.lights, ...(L1 ? [] : [A.lights2, A.lights3]), A.tapL]), explain: giang, brief: giang, after: A.save });
      hold(); cam(0, -8, 31, 6, .2); nhaP.flat().forEach(r => r.remove()); u.g.visible = true; quiet(m.walk(c.x + 3.2, c.z + 2.6)); C.pal.spot = at(5, 3.4);
    }
    const off = tick(t => dl.forEach((r, i) => { r.g.rotation.z = sin(t * 3 + i) * .16; })); bb.anim = 'cheer'; quiet(di(-7, -1)); quiet(m.play('cheer', 2200)); await nhay('nhay'); await nhay('xoay'); off(); vui = 0; dau.g.position.y = dau.y; quiet(m.npcTo(WHO, c.x - 7, c.z - 1, 9));
  }
  // phòng búp bê: có người thức, có bạn ngủ, hoặc trống
  const phong = (who, on) => p => {
    const w = on ? '#ffe48a' : '#454d80', n = on ? '#e9b06c' : '#343a63', mat = (x, y, z, r, toc, ngu) => { p.ball(x, y, z, r, '#ffd9b8', { seg: 14 }); p.ball(x, y + r * .3, z - r * .28, r * 1.04, toc, { seg: 14 }); for (const e of [-1, 1]) if (ngu) p.box(x + e * r * .4, y - r * .08, z + r * .9, r * .4, r * .12, .05, INK, { flat: 1 }); else p.ball(x + e * r * .38, y, z + r * .92, r * .15, INK, { seg: 7 }); };
    p.box(0, 0, -1, 4, 3.3, .2, w, { flat: 1 }); for (const e of [-1, 1]) p.box(e * 2, 0, 0, .2, 3.3, 2.1, n, { flat: 1 }); p.box(0, 0, 0, 4.2, .2, 2.2, n, { flat: 1 }); p.box(0, 3.3, 0, 4.5, .3, 2.4, '#ff6b5c');
    p.cyl(0, 2.95, .3, .05, .4, INK, { seg: 6 }); p.cyl(0, 2.6, .3, .5, .4, on ? '#ff9a3d' : '#7a80a8', { r2: .2, seg: 14 }); p.ball(0, 2.55, .3, .27, on ? '#fffbe0' : '#9aa0c4', { seg: 10, flat: 1 });
    if (who === 'be') { p.soft(0, .2, .2, .95, .95, .7, '#ff5c8a', { b: .2 }); mat(0, 1.55, .2, .55, '#5a3a2a'); for (const e of [-1, 1]) p.ball(e * .6, 1.75, 0, .24, '#5a3a2a', { seg: 9 }); p.soft(0, .55, .7, .8, .5, .12, '#3f8fff', { b: .04 }); }
    if (who === 'ong') { p.soft(0, .2, .2, 1.1, 1, .75, '#4fc46a', { b: .2 }); mat(0, 1.6, .2, .55, '#f2f2f7'); for (const e of [-1, 1]) p.ring(e * .22, 1.6, .74, .17, .03, INK, { seg: 14 }); p.ball(0, 1.36, .68, .2, '#f2f2f7', { seg: 9, sy: .5 }); }
    if (who === 'ngu') { p.soft(0, .2, .1, 3.4, .5, 1.5, '#a8703f', { b: .1 }); p.soft(-1.05, .65, .1, 1.1, .3, 1.2, '#ffffff', { b: .12 }); mat(-1, 1.2, .3, .46, '#3a2a22', 1); p.soft(.55, .62, .15, 2.1, .62, 1.45, '#5fa8ff', { b: .18 }); for (const [x, y, k] of [[-.2, 1.6, .7], [.45, 2.05, 1]]) { p.box(x, y + .4 * k, .5, .42 * k, .1, .08, on ? '#3f6fd0' : '#ffffff', { flat: 1 }); p.box(x, y, .5, .42 * k, .1, .08, on ? '#3f6fd0' : '#ffffff', { flat: 1 }); p.box(x - .16 * k, y + .04 * k, .5, .1, .5 * k, .08, on ? '#3f6fd0' : '#ffffff', { flat: 1, rz: -.65 }); } }
    if (!who) { p.box(-.55, .2, 0, .75, .7, .7, '#c98a4b'); p.box(-.55, .9, -.32, .75, .8, .12, '#c98a4b'); p.box(.85, .95, .1, 1.3, .12, .9, '#a8703f'); for (const e of [-1, 1]) p.box(.85 + e * .5, .2, .1, .12, .75, .12, '#a8703f'); }
  };
  const lines = h => {
    const o = [...Object.values(A), ...Object.values(M), ...Object.values(S), ...Object.values(R), ...Object.values(T), day(h), ...Object.values(CAU), ...Object.values(DAN), ...ALL.map(thingS)], don = [...KS.map(s => ({ s })), ...KC.map(k => ({ k }))];
    for (const r of [...don, ...don.map(r => ({ ...r, no: 1 })), ...ALL.map(([s, k]) => ({ s, k }))]) o.push(ifS(r), whyS(r, true), whyS(r, false));
    for (const k in SEE) o.push(when(k), nowS(k)); for (const k of KC) o.push(sees(k)); for (const k of KC) for (const a in ACT) o.push(cw(k, a)); return [...new Set(o)];
  };
  C.mission({ id: 'g_dien', kid: 'bum', area: 'rb', skill: 'rb.mach', title: 'Đêm mất điện và xe Ù Ù', icon: '💡', giver: WHO, thay: ['q_mach', 'q_neuthi', 'q_andien', 'q_amthanh'], levels: 3, total: [6, 6, 6], story: h => `${h} ơi, đèn trong xưởng tắt hết rồi! Nối dây giúp chú nhé.`, end: M.end, steps, lines });
})();


// Nhiệm vụ "Bác tài xe rác háu đói" (g_dioto), thay q_sansang, q_dendo, q_taiche, q_quannho. Bum làm bác tài xe rác một ngày:
// soạn đồ theo trời mưa, trời lạnh thật; bật đèn cho xe và đàn vịt; cho xe rác ăn đồ cũ đúng cửa, xe nhả ra đồ mới; rửa tay thì xe nuốt mất cục xà phòng,
// sủi bong bóng khắp quảng trường; đồ mới dựng thành quán trà, con nhớ lời khách dặn rồi bưng ra.
(function () {
  const C = G.CITY, PI = Math.PI, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], quiet = p => { if (p && p.catch) p.catch(() => {}); return p; }, seq = n => Array.from({ length: n }, (_, i) => i);
  Object.assign(G.learn.SKILLS, { 'kn.tuquan': 'Tự chuẩn bị, tự quản lý', 'kh.moitruong': 'Giữ sạch Trái Đất, tái chế' });

  // ---------- câu của bốn trò cũ, nguyên văn (đã có giọng)
  const S = { bag: 'Con chọn đồ cần mang nhé.', no: 'Món này hôm nay chưa cần.', ready: 'Con soạn đủ đồ rồi!', step: 'Con làm việc này trước thì chưa được.', tay: 'Con rửa tay thế nào cho sạch?' };
  const why = t => `Con cần mang ${t}.`, isS = t => `Đây là ${t}.`, nth = (i, n, t) => (i === 0 ? `Đầu tiên là ${t}.` : i === n - 1 ? `Cuối cùng là ${t}.` : `Tiếp theo là ${t}.`);
  const TAY = ['làm ướt tay', 'chà xà phòng lên tay', 'xả nước cho sạch', 'lau khô tay'];
  const TROI = { mua: 'Trời đang mưa to.', lanh: 'Hôm nay trời rất lạnh.' };
  const D = {
    go: 'Đèn xanh thì xe được đi.', stop: 'Đèn đỏ thì xe phải dừng.', slow: 'Đèn vàng là đi chậm, chuẩn bị dừng.', bat: 'Con bật đèn nào cho xe?', safe: 'Xe đứng yên, ai cũng qua đường an toàn.', run: 'Đường trống rồi, xe chạy bon bon!',
    home: 'Con đưa từng món về đúng nhà nhé.', mau: 'Bây giờ mình xếp theo màu.', hinh: 'Bây giờ mình xếp theo hình.', change: 'Đổi luật rồi!', isC: 'Món này màu', isS: 'Món này là', onlyS: 'Nhà đó giống hình, nhưng khác màu.', onlyC: 'Nhà đó giống màu, nhưng khác hình.', sw: 'Con đổi luật nhanh quá!',
  };
  const BAT = { vit: 'Đàn vịt muốn qua đường.', gau: 'Bạn Gấu muốn qua đường.', trong: 'Không có ai qua đường. Ô tô muốn đi tiếp.' };
  const COL = { do: ['#f0453f', 'đỏ.'], vang: ['#ffc928', 'vàng.'], xanh: ['#3f8cff', 'xanh dương.'] }, SHP = { oto: 'ô tô.', thuyen: 'thuyền.', maybay: 'máy bay.', bong: 'bóng bay.' };
  const R = { sort: 'Con đưa từng món vào đúng cửa nhé.', two: 'Con tháo ra, bỏ mỗi phần vào đúng cửa nhé.', again: 'Dùng lại nhiều lần thì ít rác.', end: 'Trạm tái chế sạch bong rồi! Trái Đất cảm ơn con!' };
  const VI = { giay: 'giấy', nhua: 'nhựa', kl: 'kim loại', tt: 'thuỷ tinh' }, ENM = { giay: 'paper', nhua: 'plastic', kl: 'metal', tt: 'glass', huuco: 'compost' }, DRY = Object.keys(VI), MS = [...DRY, 'huuco'];
  const is = m => (m === 'huuco' ? 'Cái này là rác hữu cơ.' : `Cái này bằng ${VI[m]}.`), door = m => `Cửa này nhận ${m === 'huuco' ? 'rác hữu cơ' : VI[m]}.`;
  const BORN = { giay: 'Giấy cũ thành đồ giấy mới.', nhua: 'Nhựa cũ thành đồ nhựa mới.', kl: 'Kim loại cũ thành đồ kim loại mới.', tt: 'Thuỷ tinh cũ thành đồ thuỷ tinh mới.', huuco: 'Rác hữu cơ thành phân bón cho cây.' };
  const Q = {
    think: 'Con nói thầm lại trong đầu nhé.', serve: 'Con lấy đúng món khách gọi, đặt lên khay nhé.', order: 'Con đặt lên khay theo đúng thứ tự khách gọi nhé.', rev: 'Bạn Khỉ thích chơi ngược. Món gọi cuối thì mang ra trước nhé!', revGo: 'Con đặt từ món cuối, ngược về món đầu nhé.',
    chg: 'À, mình đổi ý! Mình không lấy món này nữa:', to: 'Mình đổi sang món này:', again: 'Con nghe lại này.', took: 'Con đã lấy:', extra: 'Khách không gọi món này.', old: 'Khách đổi ý rồi, không lấy món này nữa.', late: 'Món này khách gọi sau, nên chưa đến lượt.', early: 'Món này khách gọi trước, nên mang ra sau.',
    tip: 'Mẹo nhỏ: nghe xong, con nói thầm lại từng món.', tipOrd: 'Mẹo nhỏ: con nói thầm từng món, theo đúng thứ tự.', tipRev: 'Mẹo nhỏ: con nói thầm từ đầu, rồi lấy từ cuối.', tipChg: 'Mẹo nhỏ: con quên món cũ đi, rồi nói thầm món mới.',
    y1: 'Đúng món khách gọi rồi! Con nhớ giỏi quá!', y2: 'Khách vui lắm. Cảm ơn con nhé!', y3: 'Gọi cuối mà mang ra trước. Con nhớ ngược giỏi quá!', y4: 'Đúng thứ tự khách gọi rồi!',
  };
  const V = { glass: 'Cốc thuỷ tinh vỡ rồi! Con làm gì?', sharp: 'Mảnh vỡ sắc lắm. Con gọi người lớn nhé.' };
  // ---------- câu mới của truyện
  const M = {
    viec: 'Xe rác đang đói. Nó chỉ thích ăn đồ cũ thôi!', xe: 'Con lên xe rác nhé. Mình tới quảng trường!', den: 'Đèn ở đây hỏng rồi. Con làm người bật đèn nhé.', hai: 'Con bật đèn cho xe, rồi bật đèn cho vịt nhé.', vitDi: 'Đèn xanh thì vịt được đi.', vitCho: 'Đèn đỏ thì vịt phải đứng chờ.', truoc: 'Vịt đợi được. Mình cho xe rác đi trước nhé!',
    doi: 'Ọt ọt! Bác đói quá! Cho bác ăn với!', choi: 'Đồ chơi này còn tốt. Mình tặng lại các bạn nhé.', tay: 'Con vừa cầm đồ cũ. Mình đi rửa tay đã.', nuot: 'Ơ kìa! Xe rác nuốt luôn cục xà phòng rồi!', boc: 'Ục ục! Bụng bác sủi bọt rồi!', bay: 'Vịt con bay lên trời kìa!',
    quan: 'Đồ cũ đã thành quán trà. Khách tới rồi!', end: 'Con là bác tài xe rác giỏi nhất phố!',
  };

  // ---------- hình vẽ: đồ mang theo
  const pair = f => { for (const s of [-1, 1]) f(s); };
  const DO = {
    o: ['cái ô', p => { p.cyl(0, 0, 0, .07, 2.1, '#8a5a34', { seg: 8 }); p.ring(.2, .06, 0, .2, .07, '#8a5a34', { seg: 10 }); p.cyl(0, 1.5, 0, 1.45, .95, '#ff5d6c', { r2: .08, seg: 8 }); p.cyl(0, 1.48, 0, 1.5, .1, '#ffd23f', { seg: 8 }); p.ball(0, 2.5, 0, .12, '#ffd23f', { seg: 6 }); }],
    ao: ['áo khoác', p => { p.soft(0, .15, 0, 1.25, 1.55, .6, '#3f8cff', { b: .2 }); pair(s => p.soft(s * .82, .55, 0, .42, 1.15, .46, '#3f8cff', { b: .15, rz: s * .3 })); p.ring(0, 1.7, 0, .36, .16, '#ffffff', { rx: PI / 2, seg: 14 }); p.box(0, .2, .31, .08, 1.4, .04, '#ffd23f'); for (let i = 0; i < 3; i++) p.ball(.16, .5 + i * .4, .33, .08, '#ffd23f', { seg: 6 }); }],
    khan: ['khăn len', p => { p.ring(0, .85, 0, .62, .25, '#ff5d6c', { rx: PI / 2 - .35, seg: 18 }); for (let i = 0; i < 5; i++) p.box(.42, -.1 + i * .24, .55, .5, .25, .2, i % 2 ? '#ffffff' : '#ff5d6c'); for (let i = -1; i <= 1; i++) p.box(.42 + i * .16, -.2, .55, .08, .16, .1, '#ffd23f'); }],
    gang: ['găng tay', p => pair(s => { p.cyl(s * .55, .1, 0, .3, .35, '#ffffff', { seg: 12 }); p.ball(s * .55, .85, 0, .45, '#7ed957', { seg: 12, sy: 1.15, sz: .6 }); p.ball(s * .1, .72, 0, .18, '#7ed957', { seg: 8, sy: 1.5, rz: s * .5 }); p.ball(s * .55, .9, .27, .13, '#ffffff', { seg: 6, sz: .4 }); })],
    kinh: [0, p => { pair(s => { p.cyl(s * .48, .8, -.05, .42, .12, K, { rx: PI / 2, seg: 18 }); p.ball(s * .48 - .12, .95, .1, .1, '#8fd9ff', { seg: 6, sz: .4 }); p.box(s * .9, .85, -.45, .08, .1, .9, '#ff5d6c'); }); p.box(0, .85, 0, .3, .12, .1, '#ff5d6c'); }, 'Kính râm để đeo khi trời nắng to.'],
    quan: [0, p => { p.box(0, 1.5, 0, 1.3, .2, .42, '#ffffff'); p.box(0, 1.08, 0, 1.3, .44, .4, '#ff7a3d'); pair(s => { p.box(s * .5, .2, 0, .56, 1.05, .4, '#ff7a3d', { rz: s * .2 }); p.box(s * .56, .32, .21, .56, .14, .03, '#ffffff', { rz: s * .2 }); p.box(s * .1, 1.12, .22, .06, .32, .04, '#3f8cff', { rz: s * .35 }); }); }, 'Quần bơi để mặc khi đi bơi.'],
    dieu: [0, p => { p.box(0, .55, 0, 1.15, 1.15, .1, '#b48cff', { rz: PI / 4 }); p.box(0, .35, .06, .08, 1.6, .06, '#ffffff'); p.box(0, 1.1, .06, 1.6, .08, .06, '#ffffff'); for (let i = 0; i < 3; i++) p.box(.15 * (i % 2 ? 1 : -1), .02 + i * .13, .1, .3, .1, .05, '#ffd23f'); }, 'Diều là đồ chơi, để hôm khác con nhé.'],
    kem: [0, p => { p.cyl(0, 0, 0, .1, 1, '#e0a45c', { r2: .42, seg: 12 }); p.ball(0, 1.15, 0, .48, '#ff9fc4', { seg: 12 }); p.ball(0, 1.65, 0, .36, '#fff3d6', { seg: 12 }); p.ball(0, 2.02, 0, .13, '#f2384f', { seg: 7 }); }, 'Kem lạnh lắm, ăn vào càng lạnh thêm.'],
    dep: [0, p => pair(s => { p.soft(s * .42, .02, 0, .6, .16, 1.35, '#4fcabf', { b: .07 }); pair(k => p.box(s * .42 + k * .13, .15, -.1, .1, .12, .6, '#ff5d6c', { ry: k * .4 })); }), 'Dép hở ngón, chân con sẽ bị lạnh.'],
  };
  const CAN = { mua: ['o', 'ao'], lanh: ['khan', 'gang', 'ao'] }, THUA = { mua: ['kinh', 'quan', 'dieu'], lanh: ['quan', 'kem', 'dep', 'dieu'] };

  // ---------- đồ cũ: [chất liệu, tên Anh, tên Việt, hình]
  const PA = '#d9a868', PD = '#bd8b4c', MT = '#aab6c6', ML = '#eaf1f8', GL = '#b5ecf5', GW = '#f4fdff';
  const spoon = c => p => { p.cyl(0, 0, 0, .11, 1.25, c, { seg: 8 }); p.ball(0, 1.5, 0, .42, c, { seg: 12, sy: 1.3, sz: .35 }); p.ball(0, 1.52, .1, .27, c === MT ? ML : '#ffc2dd', { seg: 10, sy: 1.3, sz: .25 }); };
  const carton = p => { p.box(0, 0, 0, 1.6, 1.05, 1.15, PA); p.box(0, 0, .59, .3, 1.05, .02, '#f3dfb0'); p.box(0, 1.03, 0, 1.64, .05, 1.19, '#c8965a'); p.box(-.5, .2, .59, .35, .35, .02, PD); };
  const jar = p => { p.cyl(0, 0, 0, .58, 1.15, GL, { seg: 16 }); p.cyl(0, 1.12, 0, .45, .16, GW, { seg: 16 }); p.box(-.27, .25, .5, .14, .7, .05, '#ffffff', { ry: -.5 }); }, lid = p => { p.cyl(0, 0, 0, .56, .3, MT, { seg: 16 }); p.cyl(0, .3, 0, .42, .04, ML, { seg: 14 }); };
  const bottle = p => { p.cyl(0, 0, 0, .42, 1.1, '#6fd19b', { seg: 14 }); p.cyl(0, 1.1, 0, .42, .4, '#6fd19b', { r2: .16, seg: 14 }); p.cyl(0, 1.45, 0, .16, .5, '#6fd19b', { seg: 10 }); p.cyl(0, 1.9, 0, .2, .1, '#c9f5dc', { seg: 10 }); p.box(-.2, .2, .36, .11, .8, .05, '#eafff2', { ry: -.4 }); };
  const quai = p => { p.ring(0, 0, 0, .5, .13, '#ff5c6c', { seg: 16 }); pair(s => p.soft(s * .5, -.12, 0, .3, .2, .3, '#ff5c6c', { b: .06 })); }, the = p => { p.box(0, 0, 0, .95, .7, .06, '#ffffff'); p.ball(-.3, .52, .04, .08, '#e2403a', { seg: 6 }); for (let i = 0; i < 2; i++) p.box(.08, .16 + i * .2, .04, .6, .07, .02, '#8fb2dd'); };
  const T = {
    tui: ['giay', 'a paper bag', 'Túi giấy.', p => { p.box(0, 0, 0, 1.2, 1.35, .7, PA); p.box(0, 1.2, 0, 1.24, .16, .74, PD); pair(s => p.ring(0, 1.4, s * .3, .28, .06, PD, { seg: 12 })); }],
    mbg: ['giay', 'a paper plane', 'Máy bay giấy.', p => p.at(0, .55, 0, .5, q => { q.roof(0, 0, -1, 1.9, 2.2, .07, '#ffffff', { rx: PI / 2, flat: 1 }); q.roof(0, -.05, -1, .5, 2.2, .3, '#cfe3ff', { rx: PI / 2, flat: 1 }); })],
    hop: ['giay', 'a paper box', 'Hộp giấy.', carton],
    chai: ['nhua', 'a plastic bottle', 'Chai nhựa.', p => { p.cyl(0, 0, 0, .42, 1.2, '#8fd0ff', { seg: 14 }); p.cyl(0, .45, 0, .44, .4, '#ffffff', { seg: 14 }); p.cyl(0, 1.2, 0, .42, .38, '#8fd0ff', { r2: .17, seg: 14 }); p.cyl(0, 1.56, 0, .22, .25, '#ff5c6c', { seg: 12 }); }],
    vit: ['nhua', 'a plastic duck', 'Con vịt nhựa.', p => { p.ball(0, .5, 0, .68, '#ffd23f', { seg: 14, sy: .75, sz: 1 }); p.ball(.3, 1.15, 0, .43, '#ffd23f', { seg: 12 }); p.ball(.76, 1.08, 0, .2, '#ff8a3d', { seg: 8, sy: .45 }); p.ball(.48, 1.28, .34, .08, K, { seg: 6 }); p.cone(-.6, .55, 0, .25, .5, '#ffd23f', { seg: 8, rz: .7 }); }],
    thian: ['nhua', 'a plastic spoon', '', spoon('#ff6fae')],
    lon: ['kl', 'a metal can', 'Lon kim loại.', p => { p.cyl(0, 0, 0, .5, 1.25, MT, { seg: 16 }); p.cyl(0, .35, 0, .515, .5, '#ff5c6c', { seg: 16 }); p.cyl(0, 1.25, 0, .5, .08, ML, { r2: .42, seg: 16 }); p.box(0, 1.33, .1, .14, .05, .3, '#7d8a9d'); }],
    khoa: ['kl', 'a metal key', 'Chìa khoá kim loại.', p => { p.ring(0, 1.5, 0, .36, .14, MT, { seg: 16 }); p.box(0, 0, 0, .2, 1.2, .16, MT); p.box(.25, .05, 0, .34, .2, .16, MT); p.box(.22, .42, 0, .28, .18, .16, MT); }],
    thia: ['kl', 'a metal spoon', 'Thìa kim loại.', spoon(MT)],
    lo: ['tt', 'a glass jar', 'Lọ thuỷ tinh.', jar],
    coc: ['tt', 'a glass cup', 'Cốc thuỷ tinh.', p => { p.cyl(0, 0, 0, .4, 1.15, GL, { r2: .55, seg: 16 }); p.cyl(0, 1.12, 0, .56, .07, GW, { seg: 16 }); p.cyl(0, 1.17, 0, .46, .03, '#8fdcff', { seg: 14 }); p.box(-.25, .2, .43, .13, .75, .05, '#ffffff', { ry: -.5 }); }],
    chait: ['tt', 'a glass bottle', 'Chai thuỷ tinh.', bottle],
    chuoi: ['huuco', 'a banana skin', 'Vỏ chuối.', p => { for (let i = 0; i < 4; i++) p.ball(Math.cos(i * 1.57 + .4) * .5, .35, Math.sin(i * 1.57 + .4) * .5, .55, '#ffd93d', { seg: 9, sy: .28, sz: .42, ry: -(i * 1.57 + .4), rz: -.55 }); p.cyl(0, .55, 0, .2, .4, '#ffe680', { r2: .1, seg: 8 }); p.cyl(0, .92, 0, .1, .18, '#8a6a2a', { seg: 7 }); }],
    tao: ['huuco', 'an apple core', 'Lõi táo.', p => { p.ball(0, .28, 0, .48, '#e2403a', { seg: 12, sy: .5 }); p.cyl(0, .3, 0, .25, .8, '#fff3c9', { seg: 12 }); p.ball(0, 1.15, 0, .5, '#e2403a', { seg: 12, sy: .5 }); p.cyl(0, 1.3, 0, .06, .38, '#7a4a2a', { seg: 6 }); p.ball(0, .7, .24, .07, '#7a4a2a', { seg: 6, sy: 1.5 }); }],
    la: ['huuco', 'a dry leaf', 'Lá cây khô.', p => { p.ball(0, .95, 0, .6, '#d98a3d', { seg: 10, sy: 1.35, sz: .5 }); p.cyl(0, 0, 0, .06, 1.5, '#8a4f1c', { seg: 6 }); for (let i = 0; i < 3; i++) pair(s => pair(z => p.box(s * .2, .6 + i * .32, z * .27, .42, .06, .05, '#8a4f1c', { rz: s * .6 }))); }],
  };
  const of = (m, vi) => Object.keys(T).filter(k => T[k][0] === m && (!vi || T[k][2]));
  const NEW = {
    nhua: p => { p.soft(0, .72, 0, 1.3, .18, 1.2, '#ff5c6c', { b: .07 }); p.soft(0, .85, -.52, 1.3, 1.15, .18, '#ff7a88', { b: .07 }); pair(s => pair(k => p.box(s * .5, 0, k * .45, .15, .75, .15, '#d93a4c'))); },
    giay: p => { p.box(0, 0, 0, 1.05, 1.35, .22, '#7ed957'); p.box(.05, .05, 0, 1.02, 1.25, .16, '#ffffff'); p.box(0, .75, .12, .7, .35, .02, '#ffffff'); p.box(-.45, 0, 0, .16, 1.35, .25, '#3f9a2f'); },
    kl: p => { p.cyl(0, .02, 0, .75, .28, '#6d7a90', { r2: .85, seg: 18 }); p.cyl(0, .28, 0, .74, .04, MT, { seg: 18 }); p.box(1.3, .16, 0, 1.1, .14, .2, K); p.ball(-.18, .4, 0, .3, '#ffffff', { seg: 9, sy: .25 }); p.ball(-.15, .47, 0, .14, '#ffb800', { seg: 7, sy: .5 }); },
    tt: p => { p.cyl(0, 0, 0, .35, .9, GL, { r2: .5, seg: 14 }); p.cyl(0, .88, 0, .5, .07, GW, { seg: 14 }); for (const [x, c] of [[-.3, '#ff7aa2'], [0, '#ffd23f'], [.3, '#b48cff']]) { p.cyl(x * .6, .8, 0, .05, .7, '#4aa84e', { seg: 5, rz: -x * .8 }); p.ball(x * 1.7, 1.6 - Math.abs(x) * .4, 0, .25, c, { seg: 8 }); } },
    huuco: p => { p.cyl(0, 0, 0, .5, .75, '#c9703f', { r2: .7, seg: 14 }); p.cyl(0, .74, 0, .62, .1, '#7a4a2a', { seg: 14 }); p.cyl(0, .8, 0, .06, .8, '#4aa84e', { seg: 6 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .3, 1.75 + Math.sin(i * 1.047) * .3, 0, .2, '#ff7aa2', { seg: 7, sz: .5 }); p.ball(0, 1.75, .06, .2, '#ffd23f', { seg: 8, sz: .6 }); },
  };
  const HAI = { hopquai: ['Hộp giấy có quai nhựa.', ['giay', carton, 0, 0, 0], ['nhua', quai, 0, 1.15, 0]], lonap: ['Lọ thuỷ tinh có nắp kim loại.', ['tt', jar, 0, 0, 0], ['kl', lid, 0, 1.27, 0]], chaithe: ['Chai thuỷ tinh có thẻ giấy.', ['tt', bottle, 0, 0, 0], ['giay', the, .25, .5, .48]] };
  const DCOL = { giay: '#6fb4ff', nhua: '#ffcf3f', kl: '#a9b4c9', tt: '#5fdcc8', huuco: '#8ed45a' };
  const st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, sp = (d, f) => `<path d="${d}" fill="${f}" ${st}/>`, ln = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const SIGN = {
    giay: sp('M20 8H64L82 26V92H20Z', '#fff') + sp('M64 8V26H82Z', '#cfe3ff') + ln('M32 42H70M32 56H70M32 70H58', '#8fb2dd', 5),
    nhua: sp('M40 8H60V22H40Z', '#ff5c6c') + sp('M40 22H60Q74 34 74 48V92H26V48Q26 34 40 22Z', '#8fd0ff') + ln('M36 50V80', '#fff', 7),
    kl: sp('M26 16H74V88H26Z', '#b9c3d1') + sp('M26 38H74V66H26Z', '#ff5c6c') + ln('M36 24V82', '#fff', 6),
    tt: sp('M24 12H76L68 90H32Z', '#c9f1ff') + ln('M38 24L42 76', '#fff', 8),
    huuco: sp('M10 88Q18 64 50 64T90 88Z', '#7a4a2a') + ln('M50 66V34', '#3f9a2f', 6) + sp('M50 38Q24 40 20 16Q46 14 50 38Z', '#7ed957') + sp('M50 34Q52 10 80 10Q80 34 50 34Z', '#7ed957'),
  };
  const hatch = m => p => {       // cửa ăn đồ cũ: thùng có miệng, có mắt, có hình chất liệu
    const c = DCOL[m], z = -2.5; p.soft(0, .1, z, 3.5, 4.1, 1.5, c, { b: .3 }); p.box(0, 0, z, 3.7, .35, 1.7, K); p.soft(0, 2.45, z + .7, 2.6, 1.05, .16, K, { b: .06 }); p.box(0, 2.5, z + .78, 1.5, .3, .06, '#ff7a88'); for (let i = -1; i <= 1; i++) p.box(i * .65, 3.24, z + .8, .42, .24, .06, '#ffffff');
    pair(s => { p.ball(s * .75, 4.35, z + .35, .42, '#ffffff', { seg: 12 }); p.ball(s * .7, 4.36, z + .7, .19, K, { seg: 9 }); });
    p.box(0, .4, z + .74, 1.95, 1.95, .06, '#fffaf0'); p.sign(0, .47, z + .8, `<svg viewBox="0 0 100 100">${SIGN[m]}</svg>`, { w: 1.8, h: 1.8, board: false });
  };

  // ---------- xe rác: buồng lái mui trần, hai mắt to, miệng cười, bụng xanh lá
  const GR = '#4fbf6a', OR = '#ff9f43';
  const truck = p => {
    p.box(0, .42, 0, 1.9, .28, 4.6, '#5b6478'); p.soft(0, .5, 1.6, 2.3, .75, 1.7, OR, { b: .18 }); p.soft(0, .6, 2.1, 2.3, .95, .65, OR, { b: .2, top: '#ffc078' }); p.box(0, 1.4, 1.72, 2, .3, .08, '#bfefff', { flat: 1 }); p.soft(0, 1.05, .55, 2, .7, .25, '#7a4b2f', { b: .08 });
    pair(s => { p.ball(s * .55, 1.72, 2.15, .36, '#ffffff', { seg: 12 }); p.ball(s * .5, 1.75, 2.44, .17, K, { seg: 9 }); p.ball(s * .54, 1.82, 2.58, .05, '#ffffff', { seg: 5 }); p.ball(s * .85, 1, 2.38, .16, '#ff9fb2', { seg: 7, sz: .4 }); });
    p.soft(0, .72, 2.36, 1.15, .4, .16, K, { b: .07 }); p.box(0, .74, 2.45, .7, .14, .03, '#ff7a88'); p.box(0, .98, 2.45, .5, .12, .03, '#ffffff');
    p.soft(0, .62, -1.05, 2.4, 2.45, 2.75, GR, { b: .4, top: '#7bdc8d' }); p.box(0, 1, -1.05, 2.44, .22, 2.3, '#ffd23f'); p.soft(0, .7, -2.28, 1.9, 1.5, .4, K, { b: .12 }); p.box(0, 2.2, -2.36, 2, .2, .3, '#ffd23f'); p.cyl(0, 3.05, -.3, .2, .28, '#ff5d5d', { r2: .14, seg: 9 }); p.cyl(-.8, 2.9, -.1, .14, .75, '#5b6478', { seg: 8 });
    pair(s => p.sign(s * 1.24, 1.3, -1.1, '♻️', { w: 1.5, h: 1.5, bg: 'none', board: false, ry: s * PI / 2 }));
  };
  const WH = [[1.05, 1.55], [-1.05, 1.55], [1.05, -1.35], [-1.05, -1.35]];
  C.car({ id: 'xerac', name: 'Xe rác', icon: '🚛', speed: 19, seat: [-.48, .82, .95], seat2: [.48, .82, .95], build(p, wheel) { truck(p); for (const [x, z] of WH) wheel(x, z, .5, '#ffffff'); } });
  const parked = p => { truck(p); for (const [x, z] of WH) { p.cyl(x - .18, .5, z, .5, .36, '#39324f', { rz: -PI / 2, seg: 14 }); p.cyl(x + (x > 0 ? .1 : -.22), .5, z, .25, .12, '#ffffff', { rz: -PI / 2, seg: 8 }); } };

  // ---------- đồ chơi cũ, vịt, xà phòng
  const TOY = {
    oto: c => p => { p.soft(0, .25, 0, 1.9, .6, 1, c, { b: .15 }); p.soft(-.05, .75, 0, 1.05, .55, .85, c, { b: .15 }); p.box(-.05, .85, .43, .75, .32, .04, '#e6f8ff'); pair(s => pair(k => p.cyl(s * .55, .28, k * .5 - .08, .28, .16, K, { rx: PI / 2, seg: 12 }))); },
    thuyen: c => p => { p.cyl(0, 0, 0, .55, .5, c, { r2: .95, seg: 14 }); p.cyl(0, .5, 0, .06, 1.6, '#7a4a2a', { seg: 6 }); p.roof(.4, .75, 0, .8, 1.2, .08, c, { flat: 1 }); p.roof(-.38, .75, 0, .65, .9, .08, '#ffffff', { flat: 1 }); },
    maybay: c => p => { p.ball(0, .7, 0, .42, c, { seg: 12, sz: 1, ry2: .4, rz: 0 }); p.ball(0, .7, 0, 1.05, c, { seg: 12, sy: .36, sz: .36 }); p.box(.1, .68, 0, .5, .1, 2.2, '#ffffff'); p.box(-.9, .75, 0, .3, .6, .1, c); p.box(-.88, .8, 0, .3, .08, .8, '#ffffff'); p.ball(.62, .9, 0, .22, '#e6f8ff', { seg: 8 }); },
    bong: c => p => { p.cyl(0, 0, 0, .03, .8, K, { seg: 5 }); p.cone(0, .7, 0, .14, .22, c, { seg: 8 }); p.ball(0, 1.5, 0, .66, c, { seg: 14, sy: 1.15 }); p.ball(-.24, 1.8, .48, .13, '#ffffff', { seg: 6, sz: .5 }); },
  };
  const home = b => p => { const z = -2.3; p.box(0, 0, z, 3.4, 2, 1.8, '#ffe2b0'); p.box(0, .05, z + .9, 2.3, 1.5, .06, K); p.box(0, 2, z, 3.8, .28, 2.2, '#b48cff'); p.at(0, 2.3, z, 0, b, 1.15); };
  const duck = p => { p.ball(0, .5, 0, .42, '#ffd84d', { seg: 12, sy: .85, sz: 1.15 }); p.ball(0, 1.08, .2, .34, '#ffd84d', { seg: 12 }); p.ball(0, 1.02, .55, .16, '#ff8a3d', { seg: 8, sy: .45, sz: 1.2 }); pair(s => { p.ball(s * .15, 1.18, .48, .06, K, { seg: 6 }); p.ball(s * .4, .52, -.05, .2, '#ffc62e', { seg: 7, sy: .8, sz: 1.5 }); p.box(s * .16, 0, .1, .2, .1, .3, '#ff8a3d'); }); p.cone(0, .5, -.4, .16, .35, '#ffd84d', { seg: 7, rx: -.9 }); };
  const soap = p => { p.soft(0, 0, 0, 1.3, .55, .85, '#ff9fc4', { b: .2 }); for (const [x, y, z, r] of [[-.4, .65, .1, .26], [0, .75, -.1, .32], [.4, .62, .15, .22], [.2, .5, .45, .17], [-.3, .45, .45, .15]]) p.ball(x, y, z, r, '#f4fdff', { seg: 9 }); };
  const RUA = [
    p => { p.box(-.35, 0, -.2, .3, 1.7, .3, MT); p.box(0, 1.5, -.2, 1, .26, .28, MT); p.cyl(.42, 1.25, -.2, .14, .3, MT, { seg: 8 }); p.ball(-.35, 1.85, -.2, .22, '#3f8cff', { seg: 8, sy: .6 }); p.ball(.42, .8, -.2, .2, '#4fb8ff', { seg: 8, sy: 1.3 }); p.cone(.42, .95, -.2, .16, .32, '#4fb8ff', { seg: 8 }); },
    p => p.at(0, .15, 0, 0, soap, 1.15),
    p => { p.cyl(0, 1.75, 0, .75, .25, MT, { r2: .3, seg: 16 }); p.cyl(0, 1.95, 0, .1, .4, MT, { seg: 8 }); for (let i = 0; i < 9; i++) p.box(((i % 3) - 1) * .4, .15 + (i % 2) * .15, (Math.floor(i / 3) - 1) * .35, .08, 1.4, .08, '#4fb8ff'); },
    p => { pair(s => p.box(s * .8, 0, 0, .12, 1.9, .12, '#8a5a34')); p.box(0, 1.8, 0, 1.75, .12, .12, '#8a5a34'); p.box(0, .5, .02, 1.2, 1.35, .16, '#ffffff'); p.box(0, .7, .11, 1.2, .16, .02, '#ff7aa2'); p.box(0, .95, .11, 1.2, .16, .02, '#8fd3ff'); },
  ];

  // ---------- món ở quán
  const cup = (c, h = .9) => p => { p.cyl(0, 0, 0, .4, h, c, { r2: .5, seg: 14 }); };
  const I = {
    tra: ['trà nóng', p => { p.cyl(0, 0, 0, .75, .1, '#ffffff', { seg: 16 }); p.cyl(0, .1, 0, .38, .65, '#6cb8ff', { r2: .55, seg: 14 }); p.cyl(0, .74, 0, .48, .04, '#b5652a', { seg: 14 }); p.ring(.62, .45, 0, .2, .06, '#6cb8ff', { seg: 10 }); pair(s => p.ball(s * .18, 1.1 + s * .12, 0, .11, '#ffffff', { seg: 7, sy: 2 })); }],
    sua: ['chai sữa', p => { p.cyl(0, 0, 0, .42, 1, '#ffffff', { seg: 14 }); p.cyl(0, 1, 0, .42, .3, '#ffffff', { r2: .2, seg: 14 }); p.cyl(0, 1.28, 0, .24, .2, '#3f8cff', { seg: 12 }); p.cyl(0, .35, 0, .435, .32, '#8fd3ff', { seg: 14 }); }],
    cam: ['nước cam', p => { cup('#ff9f2e', 1.05)(p); p.cyl(0, 1.04, 0, .5, .06, '#ffffff', { seg: 14 }); p.cyl(.12, .8, 0, .06, .95, '#ff5d6c', { seg: 6, rz: -.2 }); p.cyl(-.42, 1, .1, .32, .1, '#ffb800', { rx: PI / 2, seg: 14 }); }],
    dua: ['quả dừa', p => { p.ball(0, .6, 0, .68, '#7ec850', { seg: 14 }); p.cyl(0, 1.08, 0, .42, .12, '#ffffff', { seg: 14 }); p.cyl(.1, 1, 0, .06, .8, '#ff5d6c', { seg: 6, rz: -.25 }); }],
    quy: ['bánh quy', p => { p.cyl(0, .72, -.12, .75, .24, '#d99a4e', { rx: PI / 2, seg: 18 }); for (const [x, y] of [[-.3, .3], [.25, .35], [0, 0], [-.38, -.15], [.38, -.12], [.05, -.42]]) p.ball(x, .72 + y, .13, .1, '#5a3420', { seg: 6, sz: .5 }); }],
    bao: ['bánh bao', p => { p.ball(0, .4, 0, .75, '#fffaf0', { seg: 14, sy: .72 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .2, .88, Math.sin(i * 1.257) * .2, .14, '#f3e3c8', { seg: 6 }); p.ball(0, .98, 0, .09, '#ff5d6c', { seg: 6 }); p.cyl(0, 0, 0, .6, .06, '#7ec850', { seg: 12 }); }],
    mi: ['bánh mì', p => { p.ball(0, .5, 0, 1.05, '#e0963e', { seg: 14, sy: .42, sz: .46 }); for (let i = -1; i <= 1; i++) p.box(i * .42, .84, 0, .12, .1, .5, '#ffe0a0', { ry: .5 }); }],
    kem: ['que kem', p => { p.box(0, 0, 0, .18, .6, .1, '#e8c48a'); p.soft(0, .5, 0, .85, 1.25, .36, '#ff7aa2', { b: .17 }); p.soft(0, 1.15, 0, .87, .62, .38, '#fff3d6', { b: .17 }); }],
    chuoi: ['quả chuối', p => { for (let i = 0; i < 6; i++) { const a = -2.5 + i * .37; p.ball(Math.cos(a) * .8, 1.15 + Math.sin(a) * .85, 0, .27 - Math.abs(i - 2.5) * .03, '#ffd93d', { seg: 9 }); } p.box(.75, .85, 0, .14, .35, .14, '#8a6a2a', { rz: -.5 }); }],
    tao: ['quả táo', p => { p.ball(0, .6, 0, .65, '#ff4d4d', { seg: 14, sy: .92 }); p.cyl(0, 1.1, 0, .06, .35, '#6b4a35', { seg: 5 }); p.ball(.24, 1.36, 0, .2, '#5cc54a', { seg: 7, sy: .4 }); }],
    hau: ['miếng dưa hấu', p => { p.roof(0, .12, 0, 1.75, 1.35, .3, '#ff5468', { flat: 1 }); p.box(0, 0, 0, 1.85, .2, .34, '#3f9a3a'); p.box(0, .16, 0, 1.68, .08, .32, '#eaffd0'); for (const [x, y] of [[-.35, .45], [.3, .45], [0, .75], [0, .35]]) p.ball(x, y, .16, .06, K, { seg: 5, sy: 1.5 }); }],
    dau: ['quả dâu', p => { p.cone(0, 1.05, 0, .55, 1, '#ff3d5a', { rx: PI, seg: 14 }); p.ball(0, 1.05, 0, .55, '#ff3d5a', { seg: 14, sy: .5 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .3, 1.32, Math.sin(i * 1.257) * .3, .2, '#4aa84e', { seg: 6, sy: .35 }); for (const [x, y] of [[-.2, .9], [.2, .9], [0, .65]]) p.ball(x, y, .42 - (1 - y) * .5, .05, '#ffe680', { seg: 5 }); }],
  };
  const nm = k => I[k][0] + '.', big = (b, s = 1.3) => p => p.at(0, 0, 0, 0, b, s);
  const KH = {
    tho: ['Bạn Thỏ gọi món:', '🐰', { kind: 'rabbit', color: '#fff4ee', top: '#ff8fb0', bottom: '#ffd1de', s: 1.3 }], gau: ['Bạn Gấu gọi món:', '🐻', { kind: 'bear', color: '#c08552', top: '#5c9bff', s: 1.35 }], meo: ['Bạn Mèo gọi món:', '🐱', { kind: 'cat', color: '#ffb24d', top: '#7ed957', s: 1.3 }],
    voi: ['Bạn Voi gọi món:', '🐘', { kind: 'elephant', color: '#a3bbe0', top: '#ffd23f', s: 1.35 }], khi: ['Bạn Khỉ gọi món:', '🐵', { kind: 'monkey', color: '#a86b42', top: '#ff7a4d', s: 1.3 }],
  };
  const deal = n => { const out = []; for (const k of G.shuffle(Object.keys(I))) if (out.length < n && !(/^bánh/.test(nm(k)) && out.some(x => /^bánh/.test(nm(x)))) && !(k === 'dau' && out.includes('tao')) && !(k === 'tao' && out.includes('dau'))) out.push(k); return out; };
  const cloche = p => { p.cyl(0, 0, 0, .95, .12, MT, { seg: 18 }); p.cyl(0, .1, 0, .88, .75, ML, { seg: 18 }); p.ball(0, .83, 0, .86, ML, { seg: 18, sy: .85 }); p.ball(0, 1.62, 0, .15, '#ffd23f', { seg: 8 }); };

  // ========== CÁC HỒI
  async function steps(m, lv) {
    const A = C.blocks.garage, B = C.blocks.plaza, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, TH = window.THREE;
    const hold = () => { if (!P.frozen) C.freeze(true); if (m.at === 'plaza') C.san = { x: bx, z: bz + 8 }; }, tick = f => { const k = (t, dt) => f(t, dt); C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); return off; };
    const fly = async (b, to, o = {}) => { const r = m.prop(b, o.x == null ? P.x : o.x, o.y == null ? 2.4 : o.y, o.z == null ? P.z : o.z, { shadow: false, s: o.s || 1 }); await r.move(to[0], to[1], to[2], o.ms || 650, o.arc == null ? 2.2 : o.arc); return r; };
    const shake = (r, ms = 700, k = .06) => m.tween(ms, u => { r.g.rotation.z = Math.sin(u * 40) * k * (1 - u); r.g.scale.y = 1 + Math.sin(u * 30) * .05 * (1 - u); }).then(() => { r.g.rotation.z = 0; r.g.scale.y = 1; });
    const folk = (look, x, z, yaw = 0) => { const r = m.prop(() => {}, x, 0, z), v = C.villager(look); r.g.add(v.g); r.g.rotation.y = yaw; r.anim = 'idle'; tick(t => v.pose(r.anim, t + x)); return r; };

    // ---------- HỒI 1. SOẠN ĐỒ LÊN XE (q_sansang): trời mưa thật, tuyết rơi thật
    {
      const ids = lv === 3 ? ['lanh', 'mua'] : L1 ? [one(['mua', 'lanh'])] : ['lanh'], need = [...new Set(ids.flatMap(i => CAN[i]))], bad = any([...new Set(ids.flatMap(i => THUA[i]))], lv === 3 ? 4 : 3);
      const x0 = A.x, z0 = A.z + 8, tr = m.prop(parked, x0, 0, z0 - 8.4, { sr: 2 });
      ids.forEach(id => { m.prop(p => p.part(0, 0, 0, q => { for (let i = 0; i < 46; i++) for (const y of [0, 9]) { const x = ((i * 37) % 47) / 47 * 28 - 14, z = ((i * 23) % 41) / 41 * 18 - 8, h = ((i * 17) % 29) / 29 * 9 + y; if (id === 'mua') q.box(x, h, z, .07, .75, .07, '#5aa9f0', { flat: 1 }); else q.ball(x, h, z, .15, '#ffffff', { seg: 5, flat: 1 }); } }, (g, t) => { const v = id === 'mua' ? 11 : 2.4; g.position.y = -((t * v) % 9); }), x0, 0, z0, { shadow: false }); });
      if (ids.includes('lanh')) m.prop(p => { for (let i = 0; i < 9; i++) p.disc(((i * 37) % 9) / 9 * 24 - 11, ((i * 5) % 9) / 9 * 15 - 6, 1 + (i % 3) * .5, '#ffffff', .1 + i * .003, { seg: 14 }); }, x0, 0, z0, { shadow: false }); else m.prop(p => { for (let i = 0; i < 7; i++) p.disc(((i * 5) % 7) / 7 * 22 - 9, ((i * 3) % 7) / 7 * 14 - 5, .9 + (i % 3) * .4, '#8fd0f5', .1 + i * .003, { seg: 14 }); }, x0, 0, z0, { shadow: false });
      const sp = G.shuffle([[-8, -3], [-4, -2.2], [4, -2.2], [8, -3], [-8.4, 2.2], [-4.6, 3.6], [4.6, 3.6], [8.4, 2.2]]).map(([x, z]) => ({ x: x0 + x, z: z0 + z }));
      await m.collect({ key: 'soan-' + ids.join('-'), skill: 'kn.tuquan', label: 'Soạn đồ: ' + ids.map(i => TROI[i]).join(' '), spots: sp, items: [...need.map(k => ({ ok: true, k, build: big(DO[k][1], 1.25) })), ...bad.map(k => ({ ok: false, k, build: big(DO[k][1], 1.25) }))],
        ask: [...ids.map(i => TROI[i]), S.bag], explain: o => [S.no, ...(o.ok ? [] : [DO[o.k][2]]), ...(ids.length > 1 ? [] : [TROI[ids[0]]])],
        found: async o => { const r = await Promise.all([fly(big(DO[o.k][1]), [x0, 1.6, z0 - 7.6]), m.say(why(DO[o.k][0]))]); r[0].remove(); G.sfx('pop'); await shake(tr, 400); }, after: S.ready });
      tr.remove();
    }
    // ---------- lái xe rác tới quảng trường
    await m.ride('xerac', { at: { x: A.x, z: A.z - .4 }, say: M.xe }); await m.go({ x: bx + 12.5, z: bz + 20.6 }, { icon: '♻️', r: 5.5 }); const car = P.car; m.unride(); m.at = 'plaza'; hold(); car.g.visible = false; C.W.garage = C.W.garage.filter(c => c !== car);
    const LZ = bz + 1.2, xe = m.prop(parked, bx - 8.6, 0, LZ, { ry: PI / 2, sr: 2 });
    const drive = (x, z, yaw, ms) => { const y0 = xe.g.rotation.y; quiet(m.tween(ms * .3, u => { xe.g.rotation.y = y0 + (yaw - y0) * u; })); return xe.move(x, 0, z, ms); };

    // người đi dạo tạm tránh khỏi sân khấu, xong thì hiện lại
    const tranh = new Set(); tick(() => { for (const n of C.W.npcs) if (n.walk || n.viec) { const gan = !!C.san && Math.hypot(n.x - C.san.x, n.z - C.san.z) < 17 && n.z > C.san.z - 8; if (gan && !n.hidden) { n.hidden = true; tranh.add(n); } else if (!gan && tranh.delete(n)) n.hidden = false; } }); m.clean(() => tranh.forEach(n => { n.hidden = false; }));

    // ---------- HỒI 2. NGƯỜI BẬT ĐÈN (q_dendo)
    const vits = [];
    {
      const LIT = { do: '#ff3b30', vang: '#ffc928', xanh: '#35d04f' }, DIM = { do: '#7a3a3c', vang: '#7a6a3a', xanh: '#35603f' };
      const road = m.prop(p => { p.slab(0, 0, 24, 5.4, '#6f7690', .1); pair(s => { p.box(0, .02, s * 2.8, 24, .14, .22, '#ffffff'); for (let i = 0; i < 4; i++) p.slab(s * (3.9 + i * 2.1), 0, 1.1, .2, '#ffffff', .13); }); for (let i = 0; i < 5; i++) p.slab(0, -2 + i, 4, .55, '#ffffff', .14); p.slab(-2.9, 0, .3, 5, '#ffd23f', .14); }, bx, 0, LZ, { shadow: false });
      const pole = (cs, x, z, icon) => { const y0 = 2.1, H = cs.length, r = m.prop(p => { p.cyl(0, 0, 0, .18, 2.2, K, { seg: 8 }); p.soft(0, y0, 0, 1.5, H * 1.25 + .3, .8, K, { b: .2 }); cs.forEach((c, i) => { p.cyl(0, y0 + .75 + (H - 1 - i) * 1.25, .38, .5, .08, DIM[c], { rx: PI / 2, seg: 16, flat: 1 }); }); p.sign(0, y0 + H * 1.25 + .4, 0, icon, { w: 1.2, h: 1.2, bg: 'none', board: false }); }, x, 0, z), on = {}; cs.forEach((c, i) => { on[c] = m.prop(p => { p.cyl(0, 0, 0, .56, .16, LIT[c], { rx: PI / 2, seg: 18, flat: 1 }); p.ring(0, 0, .1, .66, .09, '#ffffff', { seg: 20, flat: 1 }); }, x, y0 + .75 + (H - 1 - i) * 1.25, z + .44, { shadow: false }); on[c].g.visible = false; }); return { set: k => cs.forEach(c => { on[c].g.visible = c === k; }), remove: () => { r.remove(); cs.forEach(c => on[c].remove()); } }; };
      const den = pole(['do', 'vang', 'xanh'], bx - 3.9, LZ - 3.3, '🚛'), den2 = L1 ? null : pole(['do', 'xanh'], bx + 3.6, LZ - 3.3, '🦆');
      const ai = L1 ? one(['vit', 'gau', 'trong']) : 'vit', S0 = LZ + 3.6, N0 = LZ - 3.1; let gau = null;
      if (ai === 'gau') gau = folk(KH.gau[2], bx, S0, PI); for (let i = 0; i < 3; i++) vits.push(m.prop(big(duck, i ? .85 : 1.35), ai === 'vit' ? bx - 1.3 + i * 1.3 : bx + 12.8 + (i % 2) * .5, 0, ai === 'vit' ? S0 : bz + 5.2 + i * 1.2, { ry: PI, sr: .7 }));
      const waddle = async (r, x, z, ms) => { r.g.rotation.y = Math.atan2(x - r.x, z - r.z); await Promise.all([r.move(x, 0, z, ms), m.tween(ms, u => { r.g.rotation.z = Math.sin(u * 30) * .16; })]); r.g.rotation.z = 0; };
      const cross = async () => {
        if (gau) { gau.anim = 'walk'; await gau.move(bx, 0, N0, 1700); gau.anim = 'wave'; gau.g.rotation.y = 0; }
        else { await Promise.all([waddle(vits[0], vits[0].x, N0, 1500), waddle(vits[1], vits[1].x, N0, 1700), waddle(vits[2], vits[2].x, LZ, 1000)]); vits[2].g.rotation.y = -PI / 2; await Promise.all([shake(xe, 500), vits[2].move(vits[2].x, 0, LZ, 400, 1.1)]); await waddle(vits[2], vits[2].x, N0, 700); vits.forEach(v => { v.g.rotation.y = 0; }); }
      };
      const pass = () => drive(bx + 8.6, LZ, PI / 2, 1700);
      const cam = { x: 0, z: -3.6, y: 2, dist: 22, pitch: .5 }, dot = (e, c) => `<div style="display:flex;align-items:center;gap:6px">${e ? `<span style="font-size:36px">${e}</span>` : ''}<svg viewBox="0 0 60 60" style="width:50px;height:50px"><circle cx="30" cy="30" r="25" fill="${LIT[c]}" stroke="${K}" stroke-width="5"/></svg></div>`;
      const ask1 = async (id, key) => {
        const s = { xe: null, vit: null }, ok = { xe: id === 'trong' ? 'xanh' : 'do', vit: id === 'trong' ? 'do' : 'xanh' }, put = (k, v) => { s[k] = v; (k === 'xe' ? den : den2).set(v); }, zero = () => { put('xe', null); if (den2) put('vit', null); };
        const lines = L1 ? [BAT[id], D.bat] : [id === 'trong' ? M.truoc : BAT[id], M.hai];
        await m.make({ key, skill: 'kn.dungdi', label: `Bật đèn: ${lines[0]}`, shot: cam, okAt: [9.6, 2],
          build: a => { const cs = lv === 2 ? ['do', 'xanh'] : ['do', 'vang', 'xanh'], xs = L1 ? [-4, 0, 4] : lv === 2 ? [-8.4, -4.7] : [-9.6, -6, -2.4]; cs.forEach((c, i) => a.pad(xs[i], 2, dot(L1 ? '' : '🚛', c), () => put('xe', c), { color: LIT[c], y: 1.5 })); if (den2) ['do', 'xanh'].forEach((c, i) => a.pad((lv === 2 ? [.8, 4.5] : [2, 5.6])[i], 2, dot('🦆', c), () => put('vit', c), { color: LIT[c], y: 1.5 })); },
          check: () => (s.xe !== ok.xe ? { k: 'xe' + s.xe } : den2 && s.vit !== ok.vit ? { k: 'vit' + s.vit } : true), reset: zero, wrong: () => { put('xe', ok.xe === 'do' ? 'xanh' : 'do'); if (den2) put('vit', ok.vit); },
          solve: async fast => { put('xe', ok.xe); if (!fast) await m.say(ok.xe === 'do' ? D.stop : D.go); if (den2) { put('vit', ok.vit); if (!fast) await m.say(ok.vit === 'do' ? M.vitCho : M.vitDi); } },
          ask: () => m.say(lines), explain: r => { const say = { xevang: D.slow, xedo: D.stop, xexanh: D.go, vitdo: M.vitCho, vitxanh: M.vitDi }[r.k]; return m.say(say ? [say, ...lines] : lines); },
          after: async () => { hold(); m.shot({ x: bx, z: LZ + .8, y: 1.4, yaw: 0, dist: 15, pitch: .38 }); if (id === 'trong') await Promise.all([pass(), m.say(D.run)]); else await Promise.all([cross(), m.say(D.safe)]); } });
      };
      hold(); m.shot({ x: bx, z: LZ, y: 2, yaw: 0, dist: 19, pitch: .42 }); quiet(m.tween(1500, u => { const c = ['do', 'vang', 'xanh'][Math.floor(u * 14) % 3]; if (u < 1) den.set(c); else den.set(null); })); await Promise.all([m.say(M.den), m.walk(bx + 1, bz + 12.6)]); den.set(null);
      if (L1) {
        await ask1(ai, 'bat-' + ai); hold(); m.shot({ x: bx, z: LZ + .8, y: 1.4, yaw: 0, dist: 16, pitch: .38 });
        if (ai === 'trong') { den.set('do'); await xe.move(bx - 11.2, 0, LZ, 10); await xe.move(bx - 8.6, 0, LZ, 800); await Promise.all([m.say(D.stop), ...vits.map((v, i) => waddle(v, bx - 1.3 + i * 1.3, S0, 1700))]); await cross(); } else { den.set('xanh'); await Promise.all([pass(), m.say(D.go)]); }
      }
      else { const id = lv === 2 ? 'vit' : one(['vit', 'trong']); await ask1(id, 'bat2-' + id); hold(); m.shot({ x: bx, z: LZ + .8, y: 1.4, yaw: 0, dist: 16, pitch: .38 }); if (id === 'vit') { den.set('xanh'); den2.set('do'); await Promise.all([pass(), m.say(D.run)]); } else { den.set('do'); den2.set('xanh'); await cross(); } }
      road.remove(); den.remove(); if (den2) den2.remove(); if (gau) gau.remove(); vits.forEach((v, i) => { v.g.rotation.y = -.5; quiet(v.move(bx + 11.4 + (i % 2) * .6, 0, bz + 6.6 + i * 1.5, 700, .8)); });
    }

    // ---------- HỒI 3. CHO XE ĂN ĐỒ CŨ (q_taiche): đúng cửa thì xe nhả ra đồ mới
    const moi = [], CHO = [[-11.8, 7.2], [-12, 9.6], [-11.6, 12], [-12, 14]], GX = lv === 1 ? 0 : 3.7;
    hold(); await drive(bx + GX, bz + .2, PI / 2, 700); m.shot({ x: bx + GX, z: bz + 1, y: 1.6, yaw: 0, dist: 12, pitch: .3 }); xe.g.rotation.y = .25; const lac = shake(xe, 1500, .08); await m.say(M.doi, '🚛'); await lac; xe.g.rotation.y = PI / 2;
    const nha = async mt => {       // xe nghiền rồi nhả đồ mới
      await shake(xe, 500, .07); if (moi.some(x => x.mt === mt)) return; const at = CHO[moi.length % 4], r = m.prop(big(NEW[mt], 1.15), bx + GX, 2.9, bz + .2, { sr: .7 }); moi.push({ mt, r }); G.sfx('star'); await r.move(bx + at[0], 0, bz + at[1], 800, 3.2);
    };
    const an = async (b, mt) => { const s = m._last, r = await fly(b, [s.x, 2.6, s.z - 1.8], { ms: 450, arc: 1.4 }); r.remove(); G.sfx('pop'); };
    if (lv < 3) {
      const ms = L1 ? (Math.random() < .5 ? ['huuco', one(DRY)] : any(DRY, 2)) : any(DRY, 3), x2 = one(ms), its = ms.flatMap(k => any(of(k, L1), L1 || k === x2 ? 2 : 1)), seen = {};
      await m.sort({ key: 'cua-' + ms.join('-'), skill: 'kh.moitruong', label: 'Bỏ vào đúng cửa: ' + ms.map(k => VI[k] || 'hữu cơ').join(', '), gap: L1 ? 8 : 7.4, bins: ms.map(id => ({ id, build: hatch(id), color: DCOL[id] })), items: its.map(k => ({ k, bin: T[k][0], build: big(T[k][3], 1.1) })),
        ask: async () => { await m.say(R.sort); for (const b of ms) await m.say(L1 ? door(b) : m.EN(ENM[b])); }, show: o => m.say(L1 ? T[o.k][2] : m.EN(T[o.k][1])), explain: (o, b) => [is(o.bin), door(b.id)],
        placed: async o => { await an(big(T[o.k][3], 1.1), o.bin); if (seen[o.bin]) await nha(o.bin); else { seen[o.bin] = 1; await Promise.all([nha(o.bin), m.say(BORN[o.bin])]); } } });
    } else {
      const ks = G.shuffle(['chaithe', one(['hopquai', 'lonap'])]), cua = G.shuffle([...new Set(ks.flatMap(k => [HAI[k][1][0], HAI[k][2][0]]))]), ban = m.prop(p => { p.cyl(0, 0, 0, .25, .8, '#c98a4b', { seg: 8 }); p.cyl(0, .8, 0, 1.4, .18, '#ffe2b0', { seg: 20 }); }, bx + 7, 0, bz + 10.4), Y = 1; let show = [];
      const items = ks.flatMap(k => [1, 2].map(i => ({ k, i, bin: HAI[k][i][0], build: big(HAI[k][i][1], 1.1) }))); let now = null;
      await m.sort({ key: 'thao-' + ks.join('-'), skill: 'kh.moitruong', keep: true, label: 'Tháo hai phần: ' + ks.map(k => HAI[k][0].replace('.', '')).join(', '), gap: 7.4, bins: cua.map(id => ({ id, build: hatch(id), color: DCOL[id] })), items,
        ask: async again => { if (again) for (const b of cua) await m.say(door(b)); await m.say(R.two); }, show: async o => {
          if (o === now) return m.say(HAI[o.k][0]); now = o; if (o.i === 2) { if (show[1]) show[1].remove(); return; }
          show = [1, 2].map(i => { const h = HAI[o.k][i]; return m.prop(h[1], bx + 7 + h[2], Y + h[3], bz + 10.4 + h[4], { shadow: false }); }); await m.say(HAI[o.k][0]); G.sfx('pop'); await Promise.all([show[1].move(bx + 7.6, Y + .1, bz + 10.8, 500, 1), show[0].move(P.x, 2.6, P.z, 600, 1.5)]); show[0].remove();
        },
        explain: (o, b) => [is(o.bin), door(b.id)], placed: async o => { await an(big(HAI[o.k][o.i][1], 1.1), o.bin); await Promise.all([nha(o.bin), m.say(is(o.bin))]); } });
      ban.remove();
    }

    // ---------- cốc vỡ thì gọi người lớn (q_taiche)
    if (L1) {
      hold(); const vo = m.prop(p => { p.cyl(0, 0, 0, .42, .5, GL, { r2: .5, seg: 9 }); for (let i = 0; i < 5; i++) p.cone(Math.cos(i * 1.26) * .42, .48, Math.sin(i * 1.26) * .42, .16, .2 + (i % 3) * .16, GL, { seg: 4 }); [[-1, .3], [.9, .5], [-.5, .95], [.5, 1.1], [1.2, -.3], [-1.1, -.5]].forEach(([x, z], i) => p.cone(x, .04, z, .24, .42, i % 2 ? GL : '#8fdcff', { seg: 3, ry: i })); }, bx - 3.3, 0, bz + 3.4, { sr: .8 });
      const vi = '<svg viewBox="0 0 100 100">', e = (t, x, y, z) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${t}</text>`, manh = sp('M8 88L22 62L34 90Z', GL) + sp('M38 92L52 66L62 92Z', GL) + sp('M68 90L84 64L94 90Z', GL);
      await m.choose({ key: 'vo-coc', skill: 'kn.tuquan', label: 'Cốc thuỷ tinh vỡ: gọi người lớn', options: [{ ok: true, html: `${vi}${e('👩', 36, 74, 70)}${e('🧹', 74, 90, 52)}</svg>` }, { html: `${vi}${manh}${e('✋', 50, 56, 56)}</svg>` }, { html: `${vi}${manh}${e('🦶', 50, 58, 56)}</svg>` }], ask: V.glass, explain: V.sharp,
        after: async () => { const g = folk({ kind: 'bear', color: '#b98a62', top: '#ff8f6b', apron: '#ffffff', s: 1.55 }, bx - 11, bz + 3.2, PI / 2), choi = p => { p.cyl(0, .5, 0, .07, 2.2, '#8a5a34', { seg: 6 }); p.cyl(0, 0, 0, .5, .6, '#ffd23f', { r2: .18, seg: 9 }); }; g.anim = 'walk'; const c = m.prop(choi, bx - 9.8, 0, bz + 4, { shadow: false }); hold(); m.shot({ x: bx - 4, z: bz + 3.4, y: 1.6, yaw: 0, dist: 14, pitch: .36 }); quiet(c.move(bx - 4.2, 0, bz + 4.1, 1200)); await Promise.all([g.move(bx - 5.4, 0, bz + 3.2, 1200), m.say(V.sharp)]); g.anim = 'idle'; await m.tween(900, u => { c.g.rotation.z = Math.sin(u * 19) * .3; }); vo.remove(); G.sfx('star'); g.anim = 'wave'; g.g.rotation.y = 0; await m.nap(700); c.remove(); g.remove(); } });
    }

    // ---------- đồ chơi cũ còn tốt thì tặng lại: xếp theo màu, rồi đổi luật (q_dendo)
    if (lv === 2) {
      hold(); quiet(drive(bx, bz + .2, PI / 2, 700)); m.shot({ x: bx, z: bz + 4, y: 1.6, yaw: 0, dist: 14, pitch: .4 }); const [c1, c2] = any(Object.keys(COL), 2), [s1, s2] = any(Object.keys(SHP), 2), kinds = [{ c: c1, s: s2 }, { c: c2, s: s1 }], b0 = o => TOY[o.s](COL[o.c][0]);
      const heap = kinds.map((k, i) => m.prop(big(b0(k), 1.3), bx, 2.5, bz + .2, { shadow: false })); quiet(Promise.all(heap.map((h, i) => h.move(bx - 2 + i * 4, 0, bz + 5, 800, 2.6)))); await m.say(M.choi); heap.forEach(h => h.remove());
      const mk = (k, r) => ({ ...k, r, bin: r === 'mau' ? k.c : k.s === s1 ? c1 : c2, build: big(b0(k), 1.15) }); let cur = null, last = null;
      await m.sort({ key: 'doi-mau-hinh', skill: 'kn.dungdi', label: 'Đổi luật: màu rồi hình', keep: true, gap: 8, bins: [[c1, s1], [c2, s2]].map(([c, s]) => ({ id: c, build: home(TOY[s](COL[c][0])) })), items: [...G.shuffle(kinds).map(k => mk(k, 'mau')), ...G.shuffle(kinds).map(k => mk(k, 'hinh'))],
        ask: () => m.say(D.home), show: it => { const l = it === last || !cur ? [D[it.r]] : it.r !== cur ? [D.change, D[it.r]] : null; last = it; cur = it.r; return l ? m.say(l) : null; },
        explain: it => [D[it.r], it.r === 'mau' ? D.onlyS : D.onlyC, ...(it.r === 'mau' ? [D.isC, COL[it.c][1]] : [D.isS, SHP[it.s]])], placed: async it => { const s = m._last, r = await fly(big(b0(it)), [s.x, .3, s.z - 1.7], { ms: 550, arc: 1.2 }); r.remove(); }, after: [D.sw, R.again] });
    }

    // ---------- HỒI 4. RỬA TAY (q_sansang), rồi xe nuốt mất cục xà phòng
    hold(); quiet(drive(bx - 8.4, bz + .6, .45, 900)); m.shot({ x: bx - 3, z: bz + 3, y: 1.6, yaw: 0, dist: 16, pitch: .4 }); await m.say(M.tay);
    {
      const off = L1 ? 1 : 0, n = 4; if (L1) { const v = m.prop(big(RUA[0], 1.4), bx + 1.4, 0, bz + 7, { shadow: false }); await m.say(nth(0, 4, TAY[0])); v.remove(); }
      await m.order({ key: 'buoc-tay', skill: 'kn.tuquan', label: S.tay, items: TAY.slice(off).map((x, pos) => ({ x, pos, build: big(p => p.at(0, .15, -.2, 0, RUA[pos + off]), 1.25) })), gap: 5.6, ask: S.tay, explain: (o, pos) => [isS(o.x), S.step, nth(pos + off, n, TAY[pos + off])], brief: (o, pos) => nth(pos + off, n, TAY[pos + off]), placed: (o, pos) => m.say(nth(pos + off, n, o.x)) });
    }
    hold(); m.shot({ x: bx - 6.6, z: bz + 3, y: 1.9, yaw: .12, dist: 11.5, pitch: .24 }); C.pal.spot = { x: bx - .9, z: bz + 3.4 }; await m.walk(bx - 2.6, bz + 5); P.yaw = -1.9; const cuc = m.prop(big(soap, 1.3), bx - 3.2, 2.2, bz + 4, { shadow: false }); quiet(m.say(M.nuot)); await m.nap(900); await cuc.move(bx - 7.6, .9, bz + 2.6, 900, 2); cuc.remove(); G.sfx('pop'); await shake(xe, 900, .1);
    // bong bóng trong veo bay khắp quảng trường
    const geo = new TH.SphereGeometry(1, 16, 12), mat = new TH.MeshLambertMaterial({ color: '#c8f3ff', emissive: '#3a6f9a', transparent: true, opacity: .42, depthWrite: false }), bong = seq(24).map(i => { const g = new TH.Mesh(geo, mat); g.scale.setScalar(.01); C.scene.add(g); return { g, i, r: .3 + (i % 5) * .13, d: i * .17 }; }); let t0 = null;
    m.clean(() => { bong.forEach(b => C.scene.remove(b.g)); geo.dispose(); mat.dispose(); });
    tick(t => { if (t0 == null) t0 = t; for (const b of bong) { const u = t - t0 - b.d, k = u < 0 ? 0 : (u % 8) / 8, a = b.i * 2.4; b.g.visible = u > 0; b.g.position.set(bx - 7.9 + Math.cos(a) * k * (4 + b.i % 7) + (3 + b.i % 9) * k * 1.3, 3 + k * 7.5, bz + .4 + Math.sin(a) * k * 4 + Math.sin(t * 2 + b.i) * .2); b.g.scale.setScalar(Math.max(.01, b.r * Math.min(1, k * 9))); } });
    const phinh = m.tween(1300, u => { const s = 1 + Math.sin(u * PI) * .22; xe.g.scale.set(s, s, s); }); quiet(phinh); await m.say(M.boc, '🚛'); await phinh; xe.g.scale.set(1, 1, 1);
    { const v = vits[2], bao = new TH.Mesh(geo, mat); bao.scale.setScalar(1.25); bao.position.y = .75; v.g.add(bao); v.g.rotation.y = 0; quiet(v.move(bx - 6.4, .3, bz + 4, 10)); await m.nap(60); m.shot({ x: bx - 5, z: bz + 3, y: 3, yaw: .1, dist: 14, pitch: .16 }); const len = v.move(bx - 3.4, 4.2, bz + 3.4, 2200); quiet(len); quiet(m.tween(2200, u => { v.g.rotation.y = u * 5; })); await m.say(M.bay); await len; G.sfx('pop'); v.g.remove(bao); await v.move(bx - 8.2, 3, bz - .3, 700, .8); v.g.rotation.y = .4; G.sfx('star'); }     // vịt con đáp xuống nóc xe

    // ---------- HỒI 5. QUÁN TRÀ DỰNG TỪ ĐỒ MỚI (q_quannho): nhớ lời khách dặn
    hold(); C.pal.spot = { x: bx + 5.2, z: bz + 4 }; m.shot({ x: bx, z: bz + 1.6, y: 1.9, yaw: 0, dist: 15, pitch: .34 }); const TZ = bz + 1.1, TB = 1.02;
    m.prop(p => { p.box(0, 0, 0, 7.4, .9, 1.7, '#fff6e6'); p.soft(0, .84, 0, 7.8, .2, 2, '#ff8f6b', { b: .08 }); for (let i = 0; i < 9; i++) p.box(-3.5 + i * .875, .15, .87, .44, .6, .04, i % 2 ? '#ffd23f' : '#7fd8c4'); pair(s => p.cyl(s * 4.5, 0, -1, .13, 5, '#8a5a34', { seg: 8 })); p.box(0, 4.1, -1, 9.4, 1.35, .16, '#ff8f6b'); p.sign(0, 4.18, -.9, '🍵 QUÁN TRÀ', { w: 6.4, h: 1.2, bg: '#fffaf0', board: false }); }, bx, 0, TZ, { sr: 1.6 });
    quiet(Promise.all(moi.map((x, i) => x.r.move(bx + [-6, 6, 7.9, -4.9][i], 0, bz + [2.4, 1, 2.6, 3.4][i], 900, 2.4)))); quiet(Promise.all([0, 1].map(i => vits[i].move(bx + 12.6 + i * .5, 0, bz + 5.8 + i * 1.6, 600, .6)))); await m.say(M.quan);
    const TOI = async who => { const g = folk(KH[who][2], bx + 7, TZ - 1.75, -PI / 2); g.anim = 'walk'; await g.move(bx, 0, TZ - 1.75, 1100); g.g.rotation.y = 0; g.anim = 'idle'; return g; };
    // đơn của khách: món nằm dưới nắp, mở từng nắp khi khách gọi rồi đậy lại
    const don = async (who, list, ch) => {
      const fin = list.map((k, i) => (ch && ch[0] === i ? ch[1] : k)), n = list.length, X = i => bx + (i - (n - 1) / 2) * 2.3, lids = seq(n).map(i => m.prop(cloche, X(i), TB, TZ + .1, { shadow: false })), mon = {}, put = (i, k) => { if (mon[i]) mon[i].remove(); mon[i] = m.prop(big(I[k][1], .84), X(i), TB, TZ + .1, { shadow: false }); mon[i].g.visible = false; }, isUp = {};
      const lift = (i, v) => { if (!!isUp[i] === v) return m.nap(1); isUp[i] = v; if (v) mon[i].g.visible = true; return lids[i].move(X(i), v ? TB + 2 : TB, TZ - (v ? .7 : -.1), 260).then(() => { lids[i].g.visible = !v; if (!v) mon[i].g.visible = false; }); };
      const mo = async (i, k) => { lids[i].g.visible = true; G.sfx('pop'); await Promise.all([lift(i, true), m.say(nm(k), KH[who][1])]); await m.nap(300); };
      const dong = i => { lids[i].g.visible = true; return lift(i, false); };
      list.forEach((k, i) => put(i, k)); const g = await TOI(who);
      const nghe = async () => {
        const daMo = seq(n).filter(i => isUp[i]); await Promise.all(daMo.map(dong)); list.forEach((k, i) => put(i, k)); g.anim = 'talk'; await m.say(KH[who][0]); for (let i = 0; i < n; i++) await mo(i, list[i]); await m.nap(700); await Promise.all(seq(n).map(dong));
        if (ch) { await m.say(Q.chg, KH[who][1]); await mo(ch[0], list[ch[0]]); await dong(ch[0]); put(ch[0], fin[ch[0]]); await m.say(Q.to, KH[who][1]); await mo(ch[0], fin[ch[0]]); await m.nap(400); await dong(ch[0]); }
        g.anim = 'idle'; await Promise.all(daMo.map(i => lift(i, true)));
      };
      const noi = () => m.say([Q.again, KH[who][0], ...list.map(nm), ...(ch ? [Q.chg, nm(list[ch[0]]), Q.to, nm(ch[1])] : [])]);
      const bung = async i => { const r = await fly(big(I[fin[i]][1], .84), [X(i), TB, TZ + .1], { ms: 600 }); r.remove(); lids[i].g.visible = true; quiet(lift(i, true)); G.sfx('pop'); };
      return { fin, g, nghe, noi, bung, gone: ch ? list[ch[0]] : null, xong: () => { g.anim = 'cheer'; }, don: () => { lids.forEach(l => l.remove()); Object.values(mon).forEach(x => x.remove()); } };
    };
    const cam = lai => { hold(); C.pal.spot = { x: bx + 5.2, z: bz + 4 }; m.shot({ x: bx, z: TZ, y: 2, yaw: 0, dist: 12.5, pitch: lai ? .52 : .3 }); }, khach = G.shuffle(['tho', 'meo', 'voi', 'gau']);
    const goiMon = async (nn, ke, doi) => {       // nhặt đúng món khách gọi, thứ tự nào cũng được
      const ks = deal(ke), list = ks.slice(0, nn), o = await don(khach[0], list, doi ? [Math.floor(Math.random() * nn), ks[nn]] : null), tip = doi ? Q.tipChg : Q.tip; cam(); await m.walk(bx + 3, bz + 5.4); P.yaw = -2.6; await o.nghe(); await m.say(Q.think);
      const sp = G.shuffle([[-8, -2.4], [-4.2, -.6], [4.2, -.6], [8, -2.4], [-7.6, 3.4], [7.6, 3.4]]).map(([x, z]) => ({ x: bx + x, z: bz + 8 + z }));
      await m.collect({ key: doi ? 'doi-y-3' : 'nho-' + nn, skill: doi ? 'kn.nghe' : 'kn.nho', label: doi ? `${nn} món, khách đổi ý một món` : `Nhớ ${nn} món`, spots: sp, shot: { x: bx, z: bz + 5.6, y: 1.6, yaw: 0, dist: 21, pitch: .52 }, items: ks.map(k => ({ k, ok: o.fin.includes(k), build: big(I[k][1], 1.35) })),
        ask: async again => { if (again) await o.noi(); await m.say(Q.serve); }, explain: async x => { await m.say([Q.took, nm(x.k), x.k === o.gone ? Q.old : Q.extra]); cam(true); await o.nghe(); m.shot({ x: bx, z: bz + 5.6, y: 1.6, yaw: 0, dist: 21, pitch: .52 }); await m.say(tip); }, found: x => o.bung(o.fin.indexOf(x.k)), after: async () => { o.xong(); await m.say(doi ? Q.y2 : Q.y1); } });
      return o;
    };
    const thuTu = async (who, nn, ke, nguoc) => {       // đi lấy đúng thứ tự, hoặc ngược từ món cuối
      const ks = deal(ke), list = ks.slice(0, nn), o = await don(who, list), pos = i => (nguoc ? nn - 1 - i : i), tip = nguoc ? Q.tipRev : Q.tipOrd; cam(); await m.walk(bx + 3, bz + 5.4); P.yaw = -2.6; if (nguoc) await m.say(Q.rev); await o.nghe(); if (!nguoc) await m.say(Q.think);
      const goc = { x: bx, z: bz + 4.6, y: 1.8, yaw: 0, dist: 20, pitch: .48 };
      await m.order({ key: (nguoc ? 'nguoc-' : 'thu-tu-') + nn, skill: 'kn.nho', label: nguoc ? `Nhớ ngược ${nn} món` : `Nhớ ${nn} món đúng thứ tự`, shot: goc, items: ks.map((k, i) => ({ k, ...(i < nn ? { pos: pos(i) } : {}), build: big(p => p.at(0, .12, 0, 0, I[k][1]), 1.2) })),
        ask: async again => { if (again) await o.noi(); await m.say(nguoc ? Q.revGo : Q.order); }, explain: async x => { await m.say([Q.took, nm(x.k), x.pos == null ? Q.extra : nguoc ? Q.early : Q.late]); cam(true); await o.nghe(); m.shot(goc); await m.say(tip); }, brief: x => [Q.took, nm(x.k), x.pos == null ? Q.extra : nguoc ? Q.early : Q.late], placed: (x, k) => o.bung(pos(k)), after: async () => { o.xong(); await m.say(nguoc ? Q.y3 : Q.y4); } });
      return o;
    };
    let cuoi; if (L1) cuoi = await goiMon(2, 4); else if (lv === 2) cuoi = await thuTu(khach[0], 3, 5); else { const a = await goiMon(3, 6, true); a.don(); quiet(a.g.move(bx - 5.4, 0, TZ - .6, 900)); cuoi = await thuTu('khi', 3, 5, true); }

    // ---------- tiệc bong bóng trước quán
    hold(); m.shot({ x: bx - 1.6, z: bz + 2.6, y: 2.3, yaw: 0, dist: 17, pitch: .3 }); cuoi.xong(); khach.slice(1, 3).forEach((k, i) => { const f = folk(KH[k][2], bx + 4.8 + i * 2.4, bz + 3.2 + i * .8, -.3); f.anim = 'cheer'; }); C.pal.spot = { x: bx + 2.6, z: bz + 5.8 };
    [0, 1].forEach(i => vits[i].move(bx - 4.4 + i * 1.5, 0, bz + 5.2, 900, 1.2).catch(() => {})); await m.walk(bx + .8, bz + 5.4); P.yaw = 0; quiet(shake(xe, 1600, .08)); G.sfx('win'); quiet(m.play('cheer', 1500)); await m.nap(1400);
  }

  const lines = () => [...[S, TROI, D, BAT, SHP, R, BORN, Q, V, M].flatMap(o => Object.values(o)), ...Object.values(COL).map(c => c[1]), ...Object.values(DO).filter(d => d[0]).map(d => why(d[0])), ...Object.values(DO).filter(d => d[2]).map(d => d[2]), ...TAY.flatMap((x, i) => [isS(x), nth(i, 4, x)]), ...MS.flatMap(k => [is(k), door(k), C.EN(ENM[k])]), ...Object.values(T).flatMap(t => [t[2], C.EN(t[1])]).filter(Boolean), ...Object.values(HAI).map(h => h[0]), ...Object.keys(I).map(nm), ...Object.values(KH).map(k => k[0])];
  C.mission({ id: 'g_dioto', kid: 'bum', area: 'kn', skill: 'kn.nho', title: 'Bác tài xe rác háu đói', icon: '🚛', giver: 'ngarage', levels: 3, total: [6, 6, 6], thay: ['q_dendo', 'q_sansang', 'q_taiche', 'q_quannho'],
    story: h => [`${h} ơi, hôm nay con làm bác tài xe rác nhé!`, M.viec], end: [R.end, M.end], steps, lines });
})();

