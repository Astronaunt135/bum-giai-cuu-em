// Nhiệm vụ "Chấm biến mất" (chặng cuối của truyện Bác sĩ thú y nhỏ): theo dấu chân ướt từ Thủy Cung tới hồ công viên,
// ghép manh mối món ăn, chỗ ở, thân hình, tìm ra Chấm là ếch, xếp vòng đời, rồi mở hội đồng ca trên lá súng.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (a, n) => G.shuffle([...a]).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);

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

  // ---------- câu nói
  const S = { la: t => `Đây là ${t}.`, luc: k => `Đây là lúc ${GD[k].ten}.`, tim: k => `Mình tìm lúc ${GD[k].ten}.`, lay: g => `Con lấy ${N[g]} chiếc ủng.`, cong: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`, du: n => `Đủ ${N[n]} chiếc ủng rồi. Vừa khít luôn!` };
  const T = {
    trong: 'Con nhìn này. Quanh chậu có nhiều dấu chân lạ!', dau: 'Dấu của Chấm có ngón tròn xoè ra.', dau3: 'Dấu của Chấm vừa ướt, vừa có ngón tròn xoè.', nhat: 'Con tìm hết dấu chân của Chấm nhé.', dauW: 'Mình tìm dấu có ngón tròn xoè ra.', dauW3: 'Mình tìm dấu ướt, có ngón tròn xoè.', dauOk: 'Đúng là Chấm rồi! Dấu chân dẫn ra đường kìa.',
    di: 'Con mang chậu theo, mình đi theo dấu ướt nhé.',
    chay: 'Ơ, cái chậu biết đi kìa!', vit1: 'Cạp! Tớ mượn chậu làm mũ thôi mà.', bong1: 'Chấm vừa ghé đây. Bác mời rong, Chấm lắc đầu!', bong2: 'Chấm cứ nhảy theo đàn muỗi mãi.',
    an: 'Lớn lên, Chấm đổi món ăn rồi.', an1: 'Con mang món tới Chấm hồi bé, hoặc Chấm bây giờ nhé.', an2: 'Món nào hồi bé, món nào bây giờ, món nào không ăn?', so: 'Đây là sổ ghi chép về Chấm.', so1: 'Điều nào hồi bé, điều nào bây giờ?',
    be: 'Hồi bé, Chấm gặm rong rêu.', lon: 'Bây giờ, Chấm đớp côn trùng nhỏ.', khong: 'Bánh kẹo của người, Chấm không ăn được.', anOk: 'Manh mối thứ nhất: món ăn đã đổi!', soOk: 'Vậy là Chấm đã đổi rất nhiều!',
    vit2: 'Tớ thấy Chấm nhảy về phía hồ công viên!', xe: 'Con lên xe, chở vịt con đi theo vũng nước nhé.', gan: 'Dấu còn ướt, Chấm ở gần đây thôi.',
    vitme: 'Cạp cạp! Vịt con của cô đây rồi!', thay: 'Cô thấy một bạn xanh, lúc bơi, lúc ngồi trên bờ.', moi: 'Mình dựng chỗ Chấm thích, Chấm sẽ tới.',
    nha1: 'Chấm cần nước để bơi và bờ để ngồi.', nha2: 'Chấm cần chỗ bơi, chỗ ngồi và chỗ núp mát.', nha: 'Con dựng góc nhà cho Chấm nhé.', nha3: 'Góc nhà này có hai thứ làm Chấm khó chịu.', nha3b: 'Con cất đi, rồi thêm một thứ còn thiếu nhé.', nhaOk: 'Manh mối thứ hai: có cả nước lẫn bờ!',
    suyt: 'Suỵt! Có hai con mắt tròn trong bụi cỏ kìa!', ai: 'Bạn ấy là con gì?',
    k_duoi: 'Bạn ấy có bốn chân, và không còn đuôi.', k_mang: 'Bạn ấy hồi bé thở bằng mang, bây giờ có bốn chân.', k_khac: 'Bạn ấy lớn lên đổi hẳn thân hình, và không có cánh.',
    b_duoi: 'Con ếch có bốn chân và không có đuôi.', b_mang: 'Hồi bé ếch thở bằng mang, lớn lên có bốn chân.', b_khac: 'Ếch đổi hẳn thân hình, mà không có cánh.', la: 'Manh mối thứ ba: Chấm chính là một chú ếch!',
    ra2: 'Oa! Tớ hết đuôi rồi. Tớ là quả chanh à?', hut: 'Hụp! Ơ, hụt mất con muỗi rồi!', ra3: 'Nhưng hồi bé tớ đâu có giống ếch?', nong: 'Hồi bé, ếch là nòng nọc đấy.',
    doi: 'Chấm đã lớn lên như thế nào?', doi1: 'Con đi từ lúc bé nhất đến lúc lớn nhất nhé.', nguoc: 'Mình tua ngược câu chuyện của Chấm nhé.', nguoc1: 'Con đi từ con ếch về lúc bé nhất.', som: 'Vẫn còn một lúc sớm hơn.', muon: 'Vẫn còn một lúc lớn hơn.',
    doiOk: 'Ra thế! Tớ là ếch! Tớ là ếch!',
    chu1: 'Đây là ảnh chú hồi bé. Chú cũng y như thế!', chu2: 'Thật ra, chú biết từ đầu rồi.', chu3: 'Nhưng con tự tìm ra thì mới vui, đúng không?', cham1: 'Chú giấu kỹ quá đi mất!',
    hoi: 'Mình mở hội mừng Chấm nào!', ung: 'Các bạn ca sĩ muốn đi ủng cho oách.', ung1: 'Mỗi chân một chiếc. Con lấy đủ ủng nhé.', ung3: 'Con đếm chân của từng bạn, rồi lấy đủ ủng nhé.', khongchan: 'Bạn nòng nọc bé xíu chưa có chân nào.',
    toi: 'Những bạn được con giúp cũng tới dự hội!', chihuy: 'Con bước lên trống để ếch hát nhé.', op: 'Ộp ộp ộp!', solo: 'Đến lượt chú. Ộp ộp… khụ khụ! Quên lời rồi!', huy: 'Tặng con huy hiệu bác sĩ thú y to nhất phố!',
    vong: 'Có đám trứng mới! Rồi lại nở ra nòng nọc đấy.', nha4: 'Hồ này là nhà của tớ. Nhớ tới thăm tớ nhé!', xa: 'Mình ngắm Chấm từ xa, không bắt về con nhé.',
  };
  const story = h => [`${h} ơi, nhiều tuần đã trôi qua rồi.`, 'Sáng nay, cái chậu của Chấm trống không!', 'Con làm thám tử thú y giúp chú nhé.'], end = 'Cám ơn con, bác sĩ thú y nhỏ của cả thành phố!';

  // ---------- hình trên nhãn (tự vẽ)
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, thin = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (s, px = 104, w = 100, h = 100) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const WET = '<path d="M10 52C4 26 28 8 50 10C76 6 98 26 93 52C98 78 74 96 50 91C24 97 2 78 10 52Z" fill="#a9e3ff"/><ellipse cx="24" cy="24" rx="7" ry="5" fill="#fff"/><circle cx="90" cy="16" r="5" fill="#a9e3ff"/><circle cx="8" cy="88" r="6" fill="#a9e3ff"/>', MUD = '<path d="M10 52C4 26 28 8 50 10C76 6 98 26 93 52C98 78 74 96 50 91C24 97 2 78 10 52Z" fill="#ead2a8"/><path d="M14 34l10 7-4 11M84 66l-9 6 4 9M70 14l-5 9" fill="none" stroke="#c09a62" stroke-width="4" stroke-linecap="round"/>';
  const splay = c => [-62, -22, 22, 62].map(a => `<g transform="rotate(${a} 50 66)"><path d="M50 62V28" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="25" r="9" fill="${c}"/></g>`).join('') + `<ellipse cx="50" cy="68" rx="13" ry="11" fill="${c}"/>`;
  // dấu chân: [hình, lời giảng]
  const DAU = {
    cham: [WET + splay('#1f6fa8'), ''], kho: [MUD + splay('#8a5a2e'), 'Dấu này là bùn khô, dấu cũ từ hôm qua.'],
    ung: [WET + '<path d="M36 14C54 6 66 20 63 42L60 56H38C32 40 30 20 36 14Z" fill="#1f6fa8"/><path d="M39 64H60L58 82C54 90 44 90 41 82Z" fill="#1f6fa8"/><path d="M38 28H60M38 40H61" stroke="#a9e3ff" stroke-width="5"/>', 'Đây là dấu ủng, không có ngón nào.'],
    banh: [WET + '<path d="M40 8L30 92M70 8L60 92" stroke="#1f6fa8" stroke-width="7"/><path d="M41 20L66 30M39 36L64 46M37 52L62 62M35 68L60 78" stroke="#1f6fa8" stroke-width="7"/>', 'Đây là vết bánh xe, không phải dấu chân.'],
    ngua: [WET + '<path d="M36 82C20 52 26 18 50 18C74 18 80 52 64 82" fill="none" stroke="#1f6fa8" stroke-width="15" stroke-linecap="round"/><g fill="#a9e3ff"><circle cx="31" cy="52" r="3"/><circle cx="37" cy="30" r="3"/><circle cx="63" cy="30" r="3"/><circle cx="69" cy="52" r="3"/></g>', 'Đây là dấu móng ngựa, không có ngón.'],
    ga: [WET + '<path d="M50 66V14M50 64L20 30M50 64L80 30M50 64V88" stroke="#1f6fa8" stroke-width="6" stroke-linecap="round"/><path d="M50 8l-5 12h10ZM15 24l5 13 7-7ZM85 24l-5 13-7-7Z" fill="#1f6fa8"/>', 'Dấu chân gà có ngón gầy và nhọn.'],
    meo: [WET + '<path d="M50 48C66 48 76 66 70 76C64 84 58 77 50 77C42 77 36 84 30 76C24 66 34 48 50 48Z" fill="#1f6fa8"/><g fill="#1f6fa8"><ellipse cx="25" cy="46" rx="8" ry="10"/><ellipse cx="41" cy="29" rx="8" ry="11"/><ellipse cx="59" cy="29" rx="8" ry="11"/><ellipse cx="75" cy="46" rx="8" ry="10"/></g>', 'Dấu chân mèo tròn, ngón không xoè.'],
    vuot: [WET + [-66, -32, 0, 32, 66].map(a => `<g transform="rotate(${a} 50 64)"><path d="M50 62V32" stroke="#1f6fa8" stroke-width="7" stroke-linecap="round"/><path d="M45 32L50 12L55 32Z" fill="#1f6fa8"/></g>`).join('') + '<ellipse cx="50" cy="66" rx="13" ry="10" fill="#1f6fa8"/>', 'Dấu thằn lằn có móng nhọn.'],
  };
  const eyes = (x1, x2, y, r = 6) => [x1, x2].map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${thin}/><circle cx="${x + 1}" cy="${y}" r="${r * .45}" fill="${INK}"/>`).join('');
  const wing = (x, y, r, w = 20) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="9" transform="rotate(${r} ${x} ${y})" fill="#dff5ff" ${thin}/>`;
  // món ăn: [tên, nhóm, hình]
  const AN = {
    rong: ['rong xanh', 'be', '<path d="M30 92C18 72 42 62 30 42C22 28 32 18 30 8M52 92C40 70 64 58 52 38C44 24 56 14 52 6M74 92C64 74 84 62 74 44C68 32 76 22 74 14" fill="none" stroke="#2b2140" stroke-width="17" stroke-linecap="round"/><path d="M30 92C18 72 42 62 30 42C22 28 32 18 30 8M52 92C40 70 64 58 52 38C44 24 56 14 52 6M74 92C64 74 84 62 74 44C68 32 76 22 74 14" fill="none" stroke="#3fae5a" stroke-width="9" stroke-linecap="round"/>'],
    reu: ['rêu trên đá', 'be', `<path d="M8 78C6 48 28 28 54 30C80 30 96 52 92 78C88 92 12 92 8 78Z" fill="#aab3c2" ${st}/><path d="M12 58C18 34 38 24 56 28C76 28 88 44 90 60C82 54 78 66 70 58C62 50 58 66 48 58C40 50 34 66 26 58C20 54 16 62 12 58Z" fill="#6cc34e" ${st}/><g fill="#3f9a3a"><circle cx="34" cy="44" r="4"/><circle cx="54" cy="40" r="4"/><circle cx="72" cy="48" r="4"/></g>`],
    muoi: ['con muỗi', 'lon', `<path d="M44 56L26 90M50 58L46 94M56 56L74 90M40 50L14 72M60 50L86 72" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${wing(28, 34, 28)}${wing(72, 34, -28)}<ellipse cx="50" cy="56" rx="9" ry="22" fill="#7a7f95" ${st}/><path d="M42 58H58M43 68H57" stroke="#fff" stroke-width="4"/><path d="M50 24V4" ${st}/><circle cx="50" cy="29" r="12" fill="#9aa0b8" ${st}/>${eyes(45, 55, 28, 5)}`],
    ruoi: ['con ruồi', 'lon', `<path d="M30 66L12 82M36 76L26 94M70 66L88 82M64 76L74 94" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="62" rx="24" ry="27" fill="#5a6078" ${st}/>${wing(26, 54, 50, 26)}${wing(74, 54, -50, 26)}<circle cx="50" cy="30" r="19" fill="#5a6078" ${st}/><circle cx="37" cy="26" r="11" fill="#ff6b5e" ${thin}/><circle cx="63" cy="26" r="11" fill="#ff6b5e" ${thin}/><circle cx="34" cy="22" r="3" fill="#fff"/><circle cx="60" cy="22" r="3" fill="#fff"/>`],
    kien: ['con kiến', 'lon', `<path d="M42 56L28 80M50 56V84M58 56L74 80M22 34C18 20 10 18 6 20M28 32C28 18 24 12 18 10" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="25" cy="44" r="15" fill="#c9573a" ${st}/><ellipse cx="50" cy="50" rx="12" ry="10" fill="#c9573a" ${st}/><ellipse cx="77" cy="50" rx="19" ry="15" fill="#c9573a" ${st}/>${eyes(18, 28, 42, 5)}`],
    keo: ['viên kẹo', 'kg', `<path d="M28 50L6 32V68ZM72 50L94 32V68Z" fill="#ff9fc4" ${st}/><circle cx="50" cy="50" r="25" fill="#ff5d86" ${st}/><path d="M38 40C46 34 54 34 62 42" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`],
    banh: ['cái bánh quy', 'kg', `<circle cx="50" cy="50" r="38" fill="#e2a75c" ${st}/><g fill="#6b3f22"><circle cx="36" cy="36" r="6"/><circle cx="62" cy="34" r="6"/><circle cx="68" cy="58" r="6"/><circle cx="44" cy="64" r="7"/><circle cx="26" cy="54" r="5"/></g>`],
  };
  // sổ ghi chép (mức 3): [lời, nhóm, hình]
  const body = '<ellipse cx="38" cy="50" rx="26" ry="22" fill="#6f6796" #/><circle cx="26" cy="44" r="7" fill="#fff"/><circle cx="24" cy="44" r="3.5" fill="#2b2140"/>'.replace('#/', st + '/'), green = `<ellipse cx="46" cy="56" rx="30" ry="22" fill="#6ccf4e" ${st}/><circle cx="28" cy="34" r="11" fill="#6ccf4e" ${st}/><circle cx="27" cy="33" r="5" fill="${INK}"/>`;
  const SO = {
    duoi: ['Có đuôi dài để bơi.', 'be', `<path d="M58 50C70 38 76 62 94 46" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M58 50C70 38 76 62 94 46" fill="none" stroke="#ffb52e" stroke-width="13" stroke-linecap="round"/>${body}`],
    mang: ['Thở bằng mang dưới nước.', 'be', `<rect x="3" y="3" width="94" height="94" rx="18" fill="#8fd9ff"/>${body}<path d="M44 38C50 44 50 56 44 62M52 40C57 46 57 54 52 60" fill="none" stroke="#ff5d7a" stroke-width="6" stroke-linecap="round"/><g fill="#fff" ${thin}><circle cx="72" cy="38" r="8"/><circle cx="84" cy="20" r="6"/><circle cx="66" cy="16" r="5"/></g>`],
    rong: ['Gặm rong rêu trên đá.', 'be', AN.reu[2]],
    chua: ['Chưa có chân nào.', 'be', `<path d="M60 50L92 38V62Z" fill="#6f6796" ${st}/>${body}<path d="M22 82H70" stroke="#c7bfe0" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round"/>`],
    nhay: ['Nhảy thật xa.', 'lon', `<path d="M8 88C20 40 40 30 50 34" fill="none" stroke="#ffb52e" stroke-width="7" stroke-dasharray="3 13" stroke-linecap="round"/><g transform="translate(24 -8) rotate(-14 46 56)"><path d="M66 66C84 70 82 84 66 90" fill="none" ${st} stroke-width="13"/><path d="M66 66C84 70 82 84 66 90" fill="none" stroke="#8be36a" stroke-width="6"/>${green}</g>`],
    dop: ['Đớp muỗi và ruồi.', 'lon', AN.muoi[2]],
    bo: ['Ngồi chơi trên bờ được.', 'lon', `<rect x="3" y="62" width="94" height="35" rx="12" fill="#5fc4f0"/><path d="M2 76C10 58 60 56 72 74L78 97H6Z" fill="#d9a566" ${st}/><g transform="translate(-4 -4) scale(.9)">${green}</g>`],
    bon: ['Có bốn cái chân.', 'lon', `<path d="M26 66L16 88M40 72L38 92M56 72L60 92M70 64L86 86" ${st} stroke-width="14"/><path d="M26 66L16 88M40 72L38 92M56 72L60 92M70 64L86 86" stroke="#ffb52e" stroke-width="7" stroke-linecap="round"/>${green}`],
  };
  const VI = { duoi: 'Hồi bé đuôi dài, bây giờ đuôi ngắn rồi.', mang: 'Hồi bé thở bằng mang, như con cá.', rong: 'Hồi bé, Chấm gặm rong rêu.', chua: 'Bây giờ Chấm có chân rồi mà.', nhay: 'Có chân rồi mới nhảy được.', dop: 'Bây giờ, Chấm đớp côn trùng nhỏ.', bo: 'Hồi bé, Chấm chỉ ở dưới nước.', bon: 'Hồi bé, Chấm chưa có chân.' };
  // góc nhà: [nhãn, lời khi thừa hoặc thiếu]
  const NHA = {
    nuoc: [svg(`<path d="M50 8C70 36 82 50 82 64A32 32 0 0 1 18 64C18 50 30 36 50 8Z" fill="#4db8f5" ${st}/><path d="M32 66A18 18 0 0 0 46 82" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`, 74), 'Chưa có nước hồ để Chấm bơi.'],
    bo: [svg(`<path d="M4 84C8 50 34 40 54 44C78 42 94 60 96 84Z" fill="#c98f55" ${st}/><path d="M8 66C22 40 40 38 54 42C74 40 88 52 92 66C80 58 74 70 64 62C54 56 46 70 36 62C26 56 18 72 8 66Z" fill="#7ed060" ${st}/>`, 74), 'Chưa có bờ để Chấm leo lên ngồi.'],
    co: [svg(`<path d="M50 94C40 60 30 40 12 26C34 30 46 44 50 58C50 36 48 20 54 6C62 24 60 42 58 58C64 44 76 32 92 28C78 46 66 66 62 94Z" fill="#58b84c" ${st}/>`, 74), 'Chưa có bụi cỏ để Chấm núp cho mát.'],
    tuyet: [svg(`<circle cx="50" cy="68" r="26" fill="#f4fbff" ${st}/><circle cx="50" cy="32" r="19" fill="#f4fbff" ${st}/><circle cx="43" cy="29" r="3.5" fill="${INK}"/><circle cx="57" cy="29" r="3.5" fill="${INK}"/><path d="M50 34L68 39L50 41Z" fill="#ff9f43" ${thin}/><path d="M8 94H92" stroke="#bfe6ff" stroke-width="10" stroke-linecap="round"/>`, 74), 'Tuyết lạnh quá, Chấm không ở được.'],
    cat: [svg(`<path d="M2 92C20 66 44 76 56 72C74 66 88 78 98 92Z" fill="#ffcf6b" ${st}/><path d="M42 78V26C42 14 58 14 58 26V78Z" fill="#4aa84e" ${st}/><path d="M42 58H32C26 58 26 40 26 40M58 50H68C74 50 74 32 74 32" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M42 58H32C26 58 26 40 26 40M58 50H68C74 50 74 32 74 32" fill="none" stroke="#4aa84e" stroke-width="7" stroke-linecap="round"/>`, 74), 'Cát nóng làm da Chấm bị khô.'],
    bien: [svg(`<path d="M4 92V58C16 44 26 70 40 56C54 42 62 70 76 56C84 48 90 52 96 58V92Z" fill="#2f6fd0" ${st}/><path d="M34 4H66L70 46H30Z" fill="#fff" ${st}/><path d="M34 4H66V16H33Z" fill="#c3cbd9" ${st}/><path d="M42 28H58M42 36H58" stroke="#9fb0c8" stroke-width="5" stroke-linecap="round"/>`, 74), 'Nước biển mặn quá, Chấm cần nước hồ.'],
  };
  // nghi phạm: [emoji, lời cho từng bộ manh mối]
  const AI = {
    ech: ['🐸', {}], ca: ['🐟', { duoi: 'Con cá không có chân nào.', mang: 'Con cá không có chân nào.' }], thanlan: ['🦎', { duoi: 'Con thằn lằn có đuôi dài.', mang: 'Thằn lằn con không thở bằng mang.', khac: 'Thằn lằn con trông đã giống bố mẹ.' }],
    meo: ['🐱', { duoi: 'Con mèo có đuôi dài.' }], rua: ['🐢', { mang: 'Rùa con không thở bằng mang.', khac: 'Rùa con trông đã giống bố mẹ.' }], buom: ['🦋', { khac: 'Con bướm thì có cánh.' }],
  };
  // vòng đời
  const GD = {
    trung: { ten: 'còn nằm trong trứng', loi: 'Trứng ếch nằm thành đám trong nước.' }, duoi: { ten: 'còn là nòng nọc có đuôi', loi: 'Trứng nở ra nòng nọc có đuôi.' }, hai: { ten: 'mới mọc hai chân sau', loi: 'Nòng nọc mọc ra hai chân sau.' },
    bon: { ten: 'đủ bốn chân mà còn đuôi', loi: 'Đủ bốn chân thì đuôi ngắn dần.' }, ech: { ten: 'đã thành ếch con', loi: 'Hết đuôi, thành ếch con!' },
  }, DOI = ['trung', 'duoi', 'hai', 'bon', 'ech'];

  // ---------- vật trong cảnh
  const print = (p, x, z, ry, s = 1, y = .1) => p.at(x, y, z, ry, q => { q.disc(0, 0, .62, '#9bdcff', .02, { seg: 12 }); for (const a of [-.95, -.32, .32, .95]) { q.box(sin(a) * .2, .02, cos(a) * .2, .09, .03, .4, '#2f86c4', { ry: a, flat: 1 }); q.disc(sin(a) * .42, cos(a) * .42, .1, '#2f86c4', .055, { seg: 7 }); } q.disc(0, 0, .16, '#2f86c4', .055, { seg: 9 }); }, s);
  // một dải dấu chân dọc theo các điểm (toạ độ thành phố), hai chân so le
  const track = pts => p => { let k = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], L = Math.hypot(c - a, d - b), ry = Math.atan2(c - a, d - b), n = Math.floor(L / 1.9); for (let j = 0; j < n; j++) { const u = j / n, s = k++ % 2 ? .45 : -.45; print(p, a + (c - a) * u + cos(ry) * s, b + (d - b) * u - sin(ry) * s, ry, 1, .12); } } };
  const puddle = p => { p.disc(0, 0, 1.7, '#8fd6fb', .1, { seg: 16 }); p.disc(1.5, .7, .7, '#8fd6fb', .1, { seg: 10 }); p.disc(-1.3, -.8, .8, '#8fd6fb', .1, { seg: 10 }); p.disc(-.4, -.3, .8, '#d6f3ff', .115, { seg: 12 }); print(p, .5, .4, .3, 1.2, .12); };
  const vit = p => {
    p.ball(0, .72, 0, .55, '#ffd84d', { seg: 11, sy: .85, sz: 1.15 }); p.ball(0, .95, -.6, .2, '#ffd84d', { seg: 7, sy: 1.3 }); p.ball(0, 1.42, .18, .42, '#ffe06a', { seg: 11 }); p.ball(0, 1.34, .62, .19, '#ff9a2e', { seg: 8, sy: .45, sz: 1.2 });
    for (const s of [-1, 1]) { p.ball(s * .17, 1.52, .52, .08, INK, { seg: 7 }); p.ball(s * .19, 1.56, .59, .028, '#ffffff', { seg: 5 }); p.ball(s * .31, 1.32, .48, .08, '#ffab91', { seg: 6, sz: .5 }); p.ball(s * .52, .75, -.05, .26, '#ffc02e', { seg: 7, sy: .75, sz: 1.4 }); p.cyl(s * .22, .06, .08, .06, .3, '#ff9a2e', { seg: 5 }); p.ball(s * .22, .07, .22, .19, '#ff9a2e', { seg: 7, sy: .35, sz: 1.3 }); }
  };
  const hatUp = (p, y, s = .62) => { const old = p.M; p.M = old.clone().multiply(new p.T.Matrix4().makeRotationX(PI).setPosition(0, y, .12)); p.at(0, 0, 0, 0, chau(0), s); p.M = old; };   // chậu úp làm mũ
  const vitMu = p => { vit(p); hatUp(p, 2.16, .6); };
  const fly = (p, x, y, z, s) => p.at(x, y, z, 0, q => { q.ball(0, 0, 0, .13, '#4b4f63', { seg: 6, sz: 1.7 }); q.ball(0, .03, .22, .1, '#7a7f95', { seg: 6 }); for (const k of [-1, 1]) q.ball(k * .2, .12, -.02, .2, '#ffffff', { seg: 6, sy: .22, sz: .55, rz: k * .4 }); }, s);
  const swarm = (n = 5, R = 1.1) => p => { for (let j = 0; j < 2; j++) p.part(0, 0, 0, q => { for (let i = j; i < n; i += 2) { const a = i * 2 * PI / n; fly(q, cos(a) * R, 1.6 + (i % 3) * .4, sin(a) * R, 1.25); } }, (g, t) => { g.rotation.y = t * (j ? -2.3 : 1.9); g.position.y = sin(t * 3 + j) * .25; }); };
  const plate = p => { p.cyl(0, 0, 0, .5, .75, '#fffaf0', { seg: 12, r2: .4 }); p.cyl(0, .75, 0, .85, .14, '#8fd3ff', { seg: 16, r2: 1 }); for (let i = 0; i < 7; i++) p.ball(cos(i * 2.4) * .4, 1 + (i % 3) * .1, sin(i * 2.4) * .4, .3, i % 2 ? '#3fae5a' : '#6cc34e', { seg: 7, sy: .5 }); };

  // góc nhà của Chấm: khay tròn bán kính 3, mỗi thứ một mảnh
  const tray = p => { p.cyl(0, 0, 0, 3.15, .3, '#b9774a', { seg: 26 }); p.cyl(0, .12, 0, 2.95, .2, '#e2c593', { seg: 26, flat: 1 }); };
  const rock = (p, x, y, z, r, c) => p.ball(x, y, z, r, c, { seg: 7, sy: .7 });
  const cattail = (p, x, z, h) => { p.cyl(x, .2, z, .05, h, '#4aa84e', { seg: 5 }); p.cyl(x, h - .3, z, .14, .55, '#9a5f38', { seg: 7 }); };
  const blade = (p, x, z, h, a) => p.cone(x, .2, z, .16, h, a % 2 ? '#58b84c' : '#7ed060', { seg: 5, rz: (a % 5 - 2) * .16, rx: (a % 3 - 1) * .14 });
  const MANH = {
    nuoc: p => { p.cyl(-1, .2, .5, 1.75, .18, '#48bdea', { seg: 22, flat: 1 }); p.cyl(-1, .25, .5, 1.4, .16, '#7fd8f7', { seg: 20, flat: 1 }); p.cyl(-1.6, .4, .9, .45, .05, '#4fb356', { seg: 10 }); p.ball(-1.6, .55, .9, .16, '#ff9ec4', { seg: 7 }); p.ball(-.4, .42, .1, .12, '#ffffff', { seg: 5, sy: .3, sz: 2 }); },
    bo: p => { p.ball(1.45, .2, -.1, 1.25, '#c98f55', { seg: 12, sy: .5, sz: 1.5 }); p.ball(1.5, .42, -.15, 1.1, '#7ed060', { seg: 12, sy: .42, sz: 1.45 }); rock(p, .8, .4, 1.1, .4, '#c3c9d8'); rock(p, 1.35, .38, 1.55, .32, '#e3e6ee'); rock(p, .62, .36, .3, .3, '#aab3c2'); },
    co: p => { for (let i = 0; i < 16; i++) blade(p, -1.6 + (i % 8) * .36, -1.75 - (i > 7 ? .4 : 0), 1.5 + (i * 7 % 5) * .24, i); cattail(p, -1.9, -1.4, 2.5); cattail(p, .9, -2.1, 2.9); },
    tuyet: p => { for (const [x, z, r] of [[-1.7, -.7, .85], [.1, -1.1, 1.05], [1.9, .9, .75], [-.6, 1.8, .7]]) p.ball(x, .2, z, r, '#f4fbff', { seg: 10, sy: .55 }); p.ball(.1, .95, -1.1, .55, '#ffffff', { seg: 10 }); p.ball(.1, 1.65, -1.1, .38, '#ffffff', { seg: 10 }); p.cone(.1, 1.64, -.78, .08, .38, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(.1 + s * .14, 1.76, -.78, .05, INK, { seg: 5 }); p.cyl(.1, 1.95, -1.1, .3, .3, '#ff6f61', { seg: 9 }); },
    cat: p => { p.ball(1.7, .15, 1.3, 1.05, '#ffcf6b', { seg: 11, sy: .45 }); p.ball(-2, .15, -1, .85, '#ffc04d', { seg: 10, sy: .45 }); p.cyl(1.9, .4, 1.3, .24, 1.5, '#4aa84e', { seg: 8 }); p.ball(1.9, 1.9, 1.3, .24, '#4aa84e', { seg: 8 }); for (const s of [-1, 1]) { p.ball(1.9 + s * .4, 1.1 + s * .15, 1.3, .18, '#4aa84e', { seg: 7 }); p.ball(1.9 + s * .5, 1.38 + s * .15, 1.3, .17, '#57b84a', { seg: 7, sy: 1.6 }); } p.ball(1.9, 2.15, 1.3, .13, '#ff7aa2', { seg: 6 }); },
    bien: p => { for (let i = 0; i < 5; i++) { p.ball(-2.2 + i * 1.05, .3, 2.25 - Math.abs(i - 2) * .3, .62, '#2f6fd0', { seg: 9, sy: .75 }); p.ball(-2.2 + i * 1.05, .72, 2.3 - Math.abs(i - 2) * .3, .3, '#ffffff', { seg: 7, sy: .5 }); } p.cyl(-2.35, .3, 1.1, .42, 1.1, '#ffffff', { seg: 10, r2: .34 }); p.cyl(-2.35, 1.35, 1.1, .37, .3, '#aab3c2', { seg: 10, r2: .25 }); },
  };
  const eyesUp = p => { for (const s of [-1, 1]) { p.ball(s * .34, 0, 0, .28, '#6ccf4e', { seg: 9 }); p.ball(s * .34, .02, .12, .24, '#ffffff', { seg: 10 }); p.ball(s * .32, .02, .28, .14, INK, { seg: 8 }); p.ball(s * .32 + .06, .1, .39, .045, '#ffffff', { seg: 5 }); } };
  const thicket = p => { for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .3 + (i % 5) * .24; blade(p, cos(a) * r * 1.4, sin(a) * r * .7, 1.5 + (i * 7 % 5) * .22, i); } cattail(p, -1.2, -.4, 2.7); cattail(p, 1.1, -.5, 3); };

  // các bạn thú, mặt hướng +z
  const face = (p, y, z, w, o = {}) => { for (const s of [-1, 1]) { p.ball(s * w, y, z, .09, INK, { seg: 8 }); p.ball(s * w + .03, y + .04, z + .07, .03, '#ffffff', { seg: 5 }); p.ball(s * (w + .15), y - .2, z - .08, .09, '#ff9fb2', { seg: 6, sz: .4 }); } if (!o.no) p.ball(0, y - .13, z + .08, .07, o.nose || INK, { seg: 6 }); };
  const THU = {
    tho: p => { p.ball(0, .55, 0, .52, '#f7efe8', { seg: 11 }); p.ball(0, .7, .38, .2, '#ffffff', { seg: 8 }); p.ball(0, 1.35, .05, .5, '#f7efe8', { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .2, 2.1, 0, .14, '#f7efe8', { seg: 8, sy: 3.3, rz: -s * .16 }); p.ball(s * .2, 2.1, .1, .08, '#ff9db5', { seg: 7, sy: 4, sz: .6, rz: -s * .16 }); p.ball(s * .28, .12, .35, .18, '#f7efe8', { seg: 7, sz: 1.6 }); } face(p, 1.42, .48, .2, { nose: '#ff7f9a' }); p.box(0, 1.08, .5, .16, .14, .05, '#ffffff'); },
    meo: p => { p.ball(0, .55, 0, .52, '#ffa04d', { seg: 11 }); p.ball(0, .52, .32, .32, '#fff0dc', { seg: 9, sz: .8 }); p.ball(0, 1.3, .05, .52, '#ffa04d', { seg: 12 }); for (const s of [-1, 1]) { p.cone(s * .32, 1.62, .02, .2, .45, '#ffa04d', { seg: 4, rz: -s * .22 }); p.ball(s * .26, .1, .34, .17, '#fff0dc', { seg: 7, sz: 1.3 }); for (const y of [1.12, 1.22]) p.box(s * .52, y, .46, .36, .025, .025, INK); } for (const z of [-.05, .15]) p.box(0, 1.78 - z * .4, z, .1, .06, .3, '#d97a2a'); for (let i = 0; i < 5; i++) p.ball(.5 + i * .1, .35 + i * .22, -.35, .12, '#ffa04d', { seg: 6 }); face(p, 1.36, .5, .2, { nose: '#ff6f91' }); },
    khi: p => { p.ball(0, .6, 0, .5, '#a0673c', { seg: 11 }); p.ball(0, .58, .3, .32, '#f0c8a0', { seg: 9, sz: .8 }); p.ball(0, 1.35, .02, .5, '#a0673c', { seg: 12 }); p.ball(0, 1.3, .22, .4, '#f0c8a0', { seg: 11, sy: .85, sz: .8 }); for (const s of [-1, 1]) { p.ball(s * .55, 1.4, 0, .2, '#a0673c', { seg: 8, sz: .5 }); p.ball(s * .55, 1.4, .08, .12, '#f0c8a0', { seg: 7, sz: .5 }); p.ball(s * .62, 1.15, .1, .13, '#a0673c', { seg: 7, sy: 2.6, rz: -s * .9 }); p.ball(s * .28, .1, .3, .18, '#f0c8a0', { seg: 7, sz: 1.4 }); } face(p, 1.42, .52, .17, { nose: '#7a4a2c' }); },
    canhcut: p => { p.ball(0, .8, 0, .58, '#33415f', { seg: 12, sy: 1.25 }); p.ball(0, .75, .24, .45, '#ffffff', { seg: 11, sy: 1.25, sz: .85 }); p.ball(0, 1.62, 0, .45, '#33415f', { seg: 11 }); p.ball(0, 1.58, .18, .35, '#ffffff', { seg: 10, sy: .85 }); for (const s of [-1, 1]) { p.ball(s * .62, .85, 0, .16, '#33415f', { seg: 7, sy: 2.8, sz: 1.6, rz: s * .5 }); p.ball(s * .24, .08, .32, .2, '#ff9f43', { seg: 7, sy: .45, sz: 1.5 }); } p.cone(0, 1.52, .48, .12, .3, '#ff9f43', { rx: PI / 2, seg: 6 }); p.cyl(0, 1.17, 0, .5, .18, '#ff6f61', { seg: 12, r2: .44 }); face(p, 1.68, .47, .15, { no: 1 }); },
    be: p => { p.ball(0, .85, -.25, .62, '#ffffff', { seg: 11, sz: 1.35 }); p.ball(.38, 1, -.3, .32, '#8a5a34', { seg: 8 }); p.ball(-.35, .9, -.8, .3, '#8a5a34', { seg: 8 }); for (const x of [-.32, .32]) for (const z of [.2, -.75]) { p.cyl(x, 0, z, .14, .6, '#ffffff', { seg: 7 }); p.cyl(x, 0, z, .16, .16, '#6b4a35', { seg: 7 }); } p.ball(0, 1.6, .5, .46, '#ffffff', { seg: 11 }); p.ball(0, 1.42, .88, .27, '#ffc4d2', { seg: 9, sy: .75, sz: .7 }); for (const s of [-1, 1]) { p.ball(s * .52, 1.7, .45, .2, '#8a5a34', { seg: 7, sy: .6, sz: .5 }); p.ball(s * .1, 1.44, 1.06, .035, '#c94f75', { seg: 5 }); p.cone(s * .2, 1.98, .42, .08, .2, '#f0dcb4', { seg: 5 }); } face(p, 1.72, .9, .2, { no: 1 }); p.cyl(0, 1.1, .32, .2, .2, '#ffd23f', { seg: 8, r2: .1 }); },
    ga: p => { p.ball(0, .5, 0, .46, '#ffd84d', { seg: 11 }); p.ball(0, 1.05, .1, .36, '#ffe06a', { seg: 11 }); p.cone(0, 1.02, .42, .1, .22, '#ff9f43', { rx: PI / 2, seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .44, .52, 0, .2, '#ffc02e', { seg: 7, sz: 1.3 }); p.ball(s * .16, .06, .16, .13, '#ff9f43', { seg: 6, sy: .4, sz: 1.5 }); } p.ball(0, 1.42, .05, .08, '#ffb800', { seg: 5, sy: 1.8 }); face(p, 1.13, .4, .13, { no: 1 }); },
  };
  const buom = p => { p.ball(0, 0, 0, .12, '#4b3a63', { seg: 7, sy: 3.4 }); for (const s of [-1, 1]) { p.cyl(s * .06, .4, 0, .02, .3, INK, { seg: 4, rz: -s * .4 }); p.ball(s * .45, .22, -.02, .44, '#ff8fc0', { seg: 9, sy: .95, sz: .15, rz: s * .5 }); p.ball(s * .5, .24, .05, .2, '#ffe680', { seg: 7, sz: .2 }); p.ball(s * .36, -.3, -.02, .32, '#b48cff', { seg: 8, sz: .15 }); } };
  const ca = p => { p.ball(0, .95, 0, .7, '#ff8a3d', { seg: 13, sy: .85, sz: .55 }); for (const x of [.15, -.28]) p.ball(x, .95, 0, .1, '#ffffff', { seg: 9, sy: 5.2, sz: 3.7 }); for (const s of [-1, 1]) { p.ball(-1, .95 + s * .26, 0, .36, '#ffb52e', { seg: 8, sy: .55, sz: .25, rz: -s * .6 }); p.ball(.42, 1.1, s * .3, .14, '#ffffff', { seg: 8 }); p.ball(.46, 1.1, s * .4, .08, INK, { seg: 7 }); p.ball(.02, .82, s * .4, .22, '#ffb52e', { seg: 7, sy: .6, sz: .3 }); } p.ball(-.05, 1.6, 0, .34, '#ffb52e', { seg: 8, sy: .6, sz: .22 }); p.ball(.7, .8, 0, .09, '#c9512a', { seg: 6 }); for (const [x, y] of [[.9, 1.6], [1.1, 1.95]]) p.ball(x, y, 0, .12, '#d6f3ff', { seg: 6 }); };
  const thanlan = p => {
    p.ball(0, .42, 0, .46, '#3fae8a', { seg: 11, sy: .7, sz: 1.7 }); p.ball(0, .62, .95, .4, '#3fae8a', { seg: 11, sy: .8, sz: 1.15 }); for (let i = 0; i < 9; i++) p.ball(sin(i * .55) * .5, .36 - i * .018, -.7 - i * .24, .3 - i * .028, i % 2 ? '#2f8f70' : '#3fae8a', { seg: 7 });
    for (const s of [-1, 1]) { p.ball(s * .27, .88, 1.02, .16, '#ffe680', { seg: 8 }); p.ball(s * .29, .9, 1.13, .085, INK, { seg: 7 }); for (const z of [.45, -.5]) { p.ball(s * .48, .3, z + .04, .2, '#3fae8a', { seg: 7, sy: .95 }); p.ball(s * .64, .11, z + .12, .18, '#2f8f70', { seg: 7, sy: .45, sz: 1.3 }); for (const k of [-1, 0, 1]) p.cone(s * .64 + k * .1, .1, z + .3, .04, .2, '#fff6dc', { seg: 4, rx: PI / 2 }); } }
    for (let i = 0; i < 6; i++) p.cone(0, .68 - Math.abs(i - 2) * .03, .55 - i * .27, .1, .26, '#ffb52e', { seg: 4 }); p.box(0, .5, 1.38, .3, .04, .04, '#a8434f');
  };
  const rua = p => { p.ball(0, .55, -.05, .85, '#3fa66b', { seg: 13, sy: .7 }); p.cyl(0, .38, -.05, .92, .16, '#f2dc8f', { seg: 16, r2: .84 }); for (const [x, z] of [[0, -.05], [.42, .25], [-.42, .25], [.4, -.4], [-.4, -.4]]) p.ball(x, x || z > 0 ? .98 : 1.13, z, .2, '#8fe09a', { seg: 7, sy: .35 }); p.ball(0, .75, .98, .34, '#a6dc74', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .15, .84, 1.24, .08, INK, { seg: 7 }); p.ball(s * .24, .68, 1.2, .07, '#ff9fb2', { seg: 5, sz: .5 }); for (const z of [.5, -.55]) p.ball(s * .72, .2, z, .22, '#a6dc74', { seg: 7, sy: .9 }); } p.cone(0, .35, -.9, .1, .3, '#a6dc74', { seg: 5, rx: -1.6 }); p.box(0, .62, 1.29, .16, .04, .04, '#a8434f'); };
  const MAU = { ech: [cham(4), 1.6, .3], ca: [ca, 1.5, -.35], thanlan: [thanlan, 1.25, .95], meo: [THU.meo, 1.45, -.35], rua: [rua, 1.35, .4], buom: [p => { p.cyl(0, 0, 0, .06, 1, '#4aa84e', { seg: 5 }); p.ball(0, 1, 0, .22, '#ffd23f', { seg: 8 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .3, 1, sin(i * 1.047) * .3, .19, '#ff9f43', { seg: 6, sy: .5 }); p.at(0, 1.65, .1, .2, buom, 1.15); }, 1.35, 0] };
  const goc = (f, s, ry) => p => p.at(0, .2, 0, ry, f, s);
  // vòng đời trên bệ nước
  const trung = p => { const L = [[0, 0, 0], [.42, 0, .1], [-.42, 0, .05], [.2, 0, .42], [-.22, 0, .44], [.22, 0, -.36], [-.2, 0, -.38], [.62, 0, -.3], [-.62, 0, -.32], [.62, .02, .45], [-.62, .02, .42], [.02, .32, .05], [.38, .32, -.12], [-.36, .32, -.1], [.18, .34, .32], [-.2, .34, .3], [0, .6, .1]]; for (const [x, y, z] of L) { p.ball(x, .4 + y, z, .27, '#e4f6ff', { seg: 8 }); p.ball(x, .46 + y, z + .19, .13, INK, { seg: 6 }); } };
  const BAC = { trung: [trung, 1.15, 0, .15], duoi: [cham(1), 1, 1.05, .1], hai: [cham(2), 1, 1.05, .1], bon: [cham(3), 1.05, 1.05, .1], ech: [cham(4), 1.15, .3, .1] };
  const bac = (k, big) => p => { const [f, s, ry, y] = BAC[k]; if (k !== 'ech') { p.cyl(0, .12, 0, 1.62, .16, '#48bdea', { seg: 22, flat: 1 }); p.cyl(0, .16, 0, 1.3, .15, '#8fdcf8', { seg: 20, flat: 1 }); } else p.cyl(0, .12, 0, 1.5, .16, '#58b84c', { seg: 18, flat: 1 }); p.at(k === 'trung' || k === 'ech' ? 0 : .35, y + .14, 0, ry, f, s * (big ? 1.2 : 1)); };
  // ủng và ca sĩ
  const boot = (p, x, y, z, s, c = '#ffc928') => p.at(x, y, z, 0, q => { q.cyl(0, 0, 0, .3, .75, c, { seg: 10, r2: .34 }); q.cyl(0, .68, 0, .38, .16, '#ff9f43', { seg: 10 }); q.ball(0, .2, .3, .32, c, { seg: 9, sy: .7, sz: 1.25 }); q.box(0, -.04, .16, .62, .1, .98, '#a85a2a'); q.ball(-.12, .36, .52, .06, '#ffffff', { seg: 5 }); }, s);
  const caSi = (chan, on) => p => { const b = chan === 4 ? 4 : chan ? 2 : 1; p.at(0, on && chan ? .3 : 0, 0, 0, cham(b)); if (on && chan) for (const s of [-1, 1]) { boot(p, s * .8, 0, .06, .64, '#ff5d7a'); if (chan === 4) boot(p, s * .5, 0, .6, .56, '#ff5d7a'); } };
  const pad = p => { p.cyl(0, 0, 0, 1.45, .12, '#3f9a4a', { seg: 22 }); p.cyl(0, .06, 0, 1.36, .1, '#62c458', { seg: 22, flat: 1 }); for (let i = 0; i < 7; i++) p.box(sin(i * .9) * .65, .13, cos(i * .9) * .65, .05, .04, 1.1, '#8be36a', { ry: i * .9, flat: 1 }); };
  const sen = (p, x, y, z, s, c = '#ff9ec4') => p.at(x, y, z, 0, q => { for (let i = 0; i < 8; i++) q.ball(cos(i * .785) * .3, .16, sin(i * .785) * .3, .2, i % 2 ? c : '#ffd6e6', { seg: 6, sy: 1.5, rz: -cos(i * .785) * .5 }); q.ball(0, .24, 0, .17, '#ffd23f', { seg: 7 }); }, s);
  const singer = (c, belly, i) => p => {
    p.ball(0, .72, 0, .66, c, { seg: 13, sy: .9 }); p.ball(0, .6, .22, .5, belly, { seg: 11, sy: .85 }); p.ball(0, .92, .5, .22, '#fff6d6', { seg: 9 });
    for (const s of [-1, 1]) { p.ball(s * .32, 1.32, .14, .25, c, { seg: 9 }); p.ball(s * .32, 1.34, .24, .2, '#ffffff', { seg: 9 }); p.ball(s * .3, 1.34, .38, .11, INK, { seg: 8 }); p.ball(s * .34, 1.4, .46, .035, '#ffffff', { seg: 5 }); p.ball(s * .45, 1, .46, .1, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .6, .28, -.1, .28, c, { seg: 8, sz: 1.3 }); p.ball(s * .72, .1, .3, .2, c, { seg: 7, sy: .4, sz: 1.4 }); p.ball(s * .4, .34, .5, .12, c, { seg: 7, sy: 2 }); }
    p.ball(0, 1.02, .6, .16, '#a8434f', { seg: 8, sy: .7, sz: .5 });
    if (i === 0) { p.cyl(0, 1.5, 0, .42, .06, '#2b2140', { seg: 12 }); p.cyl(0, 1.55, 0, .27, .4, '#2b2140', { seg: 12 }); p.cyl(0, 1.58, 0, .285, .1, '#ff5d7a', { seg: 12 }); } if (i === 1) for (const s of [-1, 1]) p.ball(s * .2, 1.6, .05, .18, '#ff5d9e', { seg: 7, sy: .8, sz: .6 }); if (i === 2) { p.cone(0, 1.45, 0, .3, .7, '#ffd23f', { seg: 10 }); p.ball(0, 2.18, 0, .11, '#ff5d7a', { seg: 7 }); } if (i === 3) for (let k = 0; k < 6; k++) p.ball(cos(k * 1.047) * .4, 1.52, sin(k * 1.047) * .4, .13, ['#ff8fc0', '#ffd23f', '#ffffff'][k % 3], { seg: 6 });
    for (const s of [-1, 1]) p.cone(s * .16, .62, .74, .12, .2, i % 2 ? '#ff5d7a' : '#3f8cff', { seg: 5, rz: s * PI / 2 });
  };
  const drum = c => p => { p.cyl(0, .1, 0, 1.3, .5, c, { seg: 20 }); p.cyl(0, .58, 0, 1.36, .12, '#fffaf0', { seg: 20 }); for (let i = 0; i < 10; i++) p.box(cos(i * .628) * 1.31, .14, sin(i * .628) * 1.31, .12, .42, .12, '#ffd23f', { ry: -i * .628 }); };
  const pool = p => { p.cyl(0, 0, 0, 6.6, .3, '#ecd49a', { seg: 34 }); p.cyl(0, .16, 0, 6.15, .2, '#3fb0e0', { seg: 34, flat: 1 }); p.cyl(0, .22, 0, 5.3, .17, '#6fd0f5', { seg: 32, flat: 1 }); for (let i = 0; i < 22; i++) { const a = i * PI / 11; rock(p, cos(a) * 6.4, .2, sin(a) * 6.4, .42 + (i % 3) * .1, i % 2 ? '#c3c9d8' : '#e9ecf4'); } for (const [x, z] of [[-5.4, -1.6], [5.3, -1.9], [-3.2, -4.6], [3.4, -4.5]]) { cattail(p, x, z, 2.6); cattail(p, x + .35, z - .25, 3.1); cattail(p, x - .3, z - .2, 2.2); } };
  const note = c => p => { p.ball(-.16, 0, 0, .22, c, { seg: 8, sy: .75 }); p.box(.03, 0, 0, .08, .85, .08, c); p.box(.18, .68, 0, .36, .18, .08, c, { rz: -.35 }); };
  const paw = `<svg viewBox="0 0 100 100"><path d="M50 46C68 46 82 66 76 80C70 92 60 82 50 82C40 82 30 92 24 80C18 66 32 46 50 46Z" fill="#fff"/><g fill="#fff"><ellipse cx="20" cy="46" rx="10" ry="13"/><ellipse cx="39" cy="25" rx="10" ry="14"/><ellipse cx="61" cy="25" rx="10" ry="14"/><ellipse cx="80" cy="46" rx="10" ry="13"/></g><path d="M50 55V77M39 66H61" stroke="#ff4d5e" stroke-width="8" stroke-linecap="round"/></svg>`;
  const medal = p => p.part(0, 0, 0, q => {
    for (const s of [-1, 1]) { q.box(s * .85, -3.6, -.15, 1, 2.6, .12, s < 0 ? '#ff5d7a' : '#3f8cff', { rz: s * .22 }); q.box(s * .85, -3.6, -.08, .22, 2.6, .1, '#ffffff', { rz: s * .22 }); }
    for (let i = 0; i < 16; i++) { const a = i * PI / 8; q.ball(cos(a) * 2.05, sin(a) * 2.05, 0, .46, i % 2 ? '#ffb52e' : '#ffe07a', { seg: 8, sz: .5 }); }
    q.cyl(0, 0, -.2, 2.1, .42, '#ffcf3a', { rx: PI / 2, seg: 32 }); q.cyl(0, 0, .16, 1.72, .14, '#35b77a', { rx: PI / 2, seg: 30, flat: 1 }); q.ring(0, 0, .3, 1.74, .1, '#fff3b8', { seg: 30 }); q.sign(0, -1.12, .34, paw, { w: 2.24, h: 2.24 });
  }, (g, t) => { g.rotation.y = sin(t * 1.6) * .38; g.position.y = sin(t * 2) * .12; });
  const lua = c => p => { for (let i = 0; i < 18; i++) { const a = i * 2.399, y = 1 - (i + .5) / 9, r = Math.sqrt(Math.max(0, 1 - y * y)); p.ball(cos(a) * r, y, sin(a) * r, .11, i % 3 ? c : '#ffffff', { seg: 5, flat: 1 }); } };
  const domdom = p => { for (let j = 0; j < 3; j++) p.part(0, 0, 0, q => { for (let i = 0; i < 9; i++) q.ball(cos(i * 2.4 + j) * (3 + i * .95), 1.6 + ((i * 5 + j) % 7) * .6, sin(i * 2.4 + j) * (2 + i * .6), .1, '#fff59a', { seg: 5, flat: 1 }); }, (g, t) => { g.rotation.y = sin(t * .3 + j * 2) * .5; g.position.y = sin(t * 1.1 + j * 2) * .5; }); };
  const anh = `<svg viewBox="0 0 120 130"><rect x="3" y="3" width="114" height="124" rx="6" fill="#fffdf6" stroke="${INK}" stroke-width="4"/><rect x="12" y="12" width="96" height="86" fill="#8fdcf8"/><path d="M12 84C30 74 50 90 70 80C90 72 100 84 108 80V98H12Z" fill="#e8cc8a"/><path d="M66 58C80 44 84 72 102 54" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M66 58C80 44 84 72 102 54" fill="none" stroke="#6fbf52" stroke-width="10" stroke-linecap="round"/><ellipse cx="46" cy="58" rx="27" ry="23" fill="#7ed957" stroke="${INK}" stroke-width="4"/><circle cx="36" cy="54" r="7" fill="#fff"/><circle cx="56" cy="54" r="7" fill="#fff"/><circle cx="37" cy="55" r="3.6" fill="${INK}"/><circle cx="55" cy="55" r="3.6" fill="${INK}"/><path d="M38 67Q46 74 54 67" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><ellipse cx="46" cy="37" rx="28" ry="6" fill="#ffe6a8" stroke="${INK}" stroke-width="3.5"/><path d="M32 36C32 20 60 20 60 36Z" fill="#ffe6a8" stroke="${INK}" stroke-width="3.5"/><path d="M33 32H59" stroke="#ff6b6b" stroke-width="6"/><path d="M60 118C52 111 52 104 57 104C59 104 60 106 60 107C60 106 61 104 63 104C68 104 68 111 60 118Z" fill="#ff5d7a"/></svg>`;
  const frame = p => { p.soft(0, 0, -.16, 3.2, 3.4, .2, '#c98a4b', { b: .09 }); p.sign(0, .16, .02, anh, { w: 2.84, h: 3.08 }); };

  // tiếng ếch kêu tự tạo, không cần file
  let ac = null, keu = []; const croak = (f = 220, wait = 0) => { if (G.MUTE) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); for (const [d, l] of [[0, .09], [.11, .2]]) { const t = ac.currentTime + wait + d, o = ac.createOscillator(), g = ac.createGain(), w = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.12, t); o.frequency.exponentialRampToValueAtTime(f, t + l); w.type = 'bandpass'; w.frequency.value = f * 3; w.Q.value = 2.5; g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.32, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + l); o.connect(w).connect(g).connect(ac.destination); o.start(t); o.stop(t + l + .02); keu.push(o); } } catch (e) { } };

  async function steps(m, lv) {
    const L1 = lv === 1, L3 = lv === 3, P = C.player, A = C.blocks.aqua, H = C.blocks.hospital, K = C.blocks.park, ax = A.x, az = A.z, hx = H.x, hz = H.z, px = K.x, pz = K.z, pop = () => G.sfx('pop');
    const hold = () => { if (!P.frozen) C.freeze(true); }, unlock = () => { while (P.frozen) C.freeze(false); }, free = () => { m.shot(null); C.pal.spot = null; unlock(); }, bg = q => { q.catch(() => {}); return q; };
    const cam = (x, z, y, dist, pitch = .3, yaw = 0) => m.shot({ x, z, y, yaw, dist, pitch }), grow = async (b, x, y, z, ms = 700, o = {}) => { const p = m.prop(b, x, y, z, o), k = o.s || 1; pop(); await m.tween(ms, u => p.g.scale.setScalar(k * (.06 + .94 * u))); return p; };
    // chú Ếch, và các chủ khu, được dời tới đúng chỗ; xong việc thì về nhà
    const put = (id, x, z, yaw = 0) => { const n = C.who(id); if (!n) return; if (!n._cu4) { n._cu4 = 1; m.clean(() => { n._cu4 = 0; n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; }); } n.lead = false; n.to = null; n.x = x; n.z = z; n.yaw = yaw; };

    keu = []; m.clean(() => { for (const o of keu.splice(0)) try { o.stop(); } catch (e) { } });   // thoát giữa chừng thì ếch nín ngay

    // ---------- mở: cái chậu trống không
    hold(); const bx = ax + 1.5, bz = az + 6.6; let bowl = m.prop(chau(0), bx, 0, bz, { s: 1.25 }); const wet = m.prop(track([[bx + 1.6, bz + .4], [bx + 5.4, bz + 1.6]]), 0, 0, 0, { shadow: false });
    await m.walk(bx - 3, bz + 2.4); P.yaw = 1.9; cam(bx + .4, bz + .6, 1.2, 9.5, .42); await m.say(T.trong); wet.remove(); free();

    bg(bowl.move(ax - 10.4, 0, az + 6.8, 700, 1.5));
    // 1. DẤU CHÂN: tìm hết dấu của Chấm giữa nhiều dấu lạ
    {
      const no = L1 ? ['ung', 'banh', 'ngua'] : lv === 2 ? some(['ung', 'ngua', 'ga', 'meo'], 3) : ['kho', ...some(['ga', 'meo', 'vuot'], 2)], mk = k => ({ ok: k === 'cham', k, html: svg(DAU[k][0], 108), build: q => { q.disc(0, 0, .85, k === 'kho' ? '#e0c08c' : '#8fd6fb', .1, { seg: 16 }); q.disc(.7, .5, .3, k === 'kho' ? '#e0c08c' : '#8fd6fb', .1, { seg: 9 }); } });
      let nho = 0; const cho = G.shuffle([[-9, -.4], [-4.5, -.5], [0, -.6], [4.5, -.5], [9, -.4], [-7, 7.6], [-2.4, 7.2], [7.2, 7.4]]).map(([x, z]) => ({ x: ax + x, z: az + z })); await m.collect({ spots: cho, key: 'dau-' + (L3 ? 'uot-xoe' : 'xoe-' + lv), label: L3 ? 'Dấu chân vừa ướt vừa xoè ngón' : 'Tìm dấu chân ngón tròn xoè ra', items: [...range(L1 ? 3 : 4).map(() => mk('cham')), ...no.map(mk)], ask: [L3 ? T.dau3 : T.dau, T.nhat], explain: o => (nho++ ? DAU[o.k][1] : [DAU[o.k][1], L3 ? T.dauW3 : T.dauW]), brief: o => DAU[o.k][1] });
    }
    bowl.remove(); hold(); const road1 = [[ax + 7, az + 14], [ax + 11, az + 19.6], [-73.5, -22], [-73.5, -3], [hx + 14, hz + 8], [hx + 5, hz + 9]];
    m.prop(track([[ax + 1, az + 7], ...road1]), 0, 0, 0, { shadow: false }); G.sfx('star'); cam(ax + 5, az + 12, 1, 17, .55); await m.say(T.dauOk);

    // ---------- theo dấu ướt tới bệnh viện, đội chậu trên đầu, chú Ếch đi cùng
    free(); m.carry({ build: p => p.at(0, 0, 0, 0, chau(0), .9) }); C.noCar = m._walk = true; const chu = C.who('naqua'); if (chu) { put('naqua', chu.x, chu.z, chu.yaw); m.follow('naqua'); }
    await m.go({ x: road1[2][0], z: road1[2][1] }, { say: T.di, icon: '💦' }); await m.go({ x: road1[3][0], z: road1[3][1] }, { icon: '💦' });
    const chiec = m.prop(plate, hx - 8.6, 0, hz + 1.6, { s: 1.2 }), ruoi = m.prop(swarm(6, 1.5), hx + 8.4, 0, hz + 2.4, { shadow: false }); await m.go({ x: hx + 6, z: hz + 9 }, { icon: '🐼' });

    // ---------- bất ngờ 1: cái chậu biết đi
    hold(); m.carry(null); m.follow('naqua', false); put('naqua', hx + 12.3, hz + 5.4, -.6); await m.walk(hx + 3.6, hz + 8.4); P.yaw = -2; const cx = hx - .6, cz = hz + 6.6; bowl = m.prop(vitMu, cx, 0, cz, { s: 1.5 }); bowl.g.rotation.y = .3; cam(cx + .8, cz, 1.5, 10.5, .32);
    { const t = bg(m.say(T.chay)); await m.tween(1800, u => { bowl.g.position.x = cx + sin(u * PI * 2) * 1.5; bowl.g.position.y = .14 + Math.abs(sin(u * PI * 6)) * .3; bowl.g.rotation.z = sin(u * PI * 6) * .12; bowl.g.rotation.y = .3 + sin(u * PI * 2) * .7; }); await t; }
    bowl.g.rotation.set(0, .3, 0); await Promise.all([bowl.move(cx, 0, cz, 500, 1.1), m.say(T.vit1, 'vit')]); cam(hx - 9.6, hz + 3.6, 1.7, 11, .3); await m.say([T.bong1, T.bong2], 'nhospital');
    await bowl.move(hx + 9.6, 0, hz + 9.4, 500, 1.4); chiec.move(hx - 10.6, 0, hz + 1.2, 200).catch(() => {});

    // 2. ĐỔI MÓN ĂN: hồi bé gặm rong rêu, bây giờ đớp côn trùng (mức 3: cả sổ ghi chép)
    {
      const kid = [{ id: 'be', html: '👶', build: goc(cham(1), 1.35, 1) }, { id: 'lon', html: '💪', build: goc(cham(3), 1.45, .6) }, { id: 'kg', html: '🚫' }], why = id => ({ be: T.be, lon: T.lon, kg: T.khong }[id]);
      if (!L3) {
        const g = id => Object.keys(AN).filter(k => AN[k][1] === id), l = L1 ? G.shuffle([...g('be'), ...some(g('lon'), 2)]).slice(0, 3) : [...some(g('be'), 1), ...some(g('lon'), 1), ...some(g('kg'), 1)];
        await m.sort({ key: 'an-' + l.sort().join('-'), label: 'Món ăn của Chấm: ' + l.map(k => AN[k][0]).join(', '), at: 'hospital', bins: L1 ? kid.slice(0, 2) : kid, items: l.map(k => ({ bin: AN[k][1], k, html: svg(AN[k][2], 92) })), ask: again => m.say(again ? (L1 ? T.an1 : T.an2) : [T.an, L1 ? T.an1 : T.an2]), show: it => m.say(S.la(AN[it.k][0])), explain: it => why(it.bin), brief: it => why(it.bin), placed: () => { bowl.move(hx + 9.6, 0, hz + 9.4, 450, 1).catch(() => {}); return m.nap(300); }, after: T.anOk });
      } else {
        const g = id => Object.keys(SO).filter(k => SO[k][1] === id), n = pick([1, 2]), l = [...some(g('be'), n), ...some(g('lon'), 3 - n)];
        await m.sort({ key: 'so-' + l.sort().join('-'), label: 'Chấm hồi bé hay bây giờ: ' + l.map(k => SO[k][0]).join(' '), at: 'hospital', bins: kid.slice(0, 2), items: l.map(k => ({ bin: SO[k][1], k, html: svg(SO[k][2], 96) })), ask: again => m.say(again ? T.so1 : [T.so, T.so1]), show: it => m.say(SO[it.k][0]), explain: it => VI[it.k], brief: it => VI[it.k], placed: () => { bowl.move(hx + 9.6, 0, hz + 9.4, 450, 1).catch(() => {}); return m.nap(300); }, after: T.soOk });
      }
    }
    hold(); cam(hx + 8.4, hz + 8.6, 1.3, 10, .32); P.yaw = 1.2; await m.walk(hx + 5.4, hz + 10.6); await m.say(T.vit2, 'vit'); await bowl.move(P.x, 2, P.z, 450, 1.5); bowl.remove(); ruoi.remove(); chiec.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, vitMu, .95) }); free();

    // ---------- lái xe theo những vũng nước tới hồ công viên, vịt con đội chậu ngồi trên đầu
    const way = [[hx + 9, hz + 23.5], [-72, 25], [-72, 46], [-70, 70], [px - 9, 71.5]], pud = way.map(([x, z]) => m.prop(puddle, x, 0, z, { shadow: false }));
    m.prop(track([[hx + 9, hz + 13], ...way, [px - 1, pz + 19], [px + 1, pz + 13], [px + 7, pz + 6], [px + 8, pz + 1]]), 0, 0, 0, { shadow: false }); await m.ride('buggy', { say: T.xe });
    for (let i = 0; i < way.length; i++) { await m.go({ x: way[i][0], z: way[i][1] }, { say: i === 2 ? T.gan : undefined, icon: '💦', r: 5.5 }); pud[i].remove(); G.sfx('star'); }
    put('naqua', px - 10.2, pz + 2.2, .7); await m.go({ x: px, z: pz + 20.6 }, { icon: '🦆', r: 5 }); m.unride(); await m.go({ x: px - 8, z: pz + 7 }, { icon: '🦆' });
    hold(); m.carry(null); const vx = px - 11, vz = pz + 6.4, kid = m.prop(vitMu, P.x, 2, P.z, { s: 1.15 }); cam(px - 10.6, pz + 5, 1.7, 10.5, .3); await Promise.all([kid.move(vx, 0, vz, 700, 1.5), m.say(T.vitme, 'npark')]); await m.say(T.thay, 'npark'); await kid.move(px - 13.6, 0, pz + 7.2, 500, .8);

    // 3. ĐỔI CHỖ Ở: dựng góc nhà đúng thứ Chấm cần
    const hx0 = px, hz0 = pz + 1.7, gx = px + 11.1, gz = pz + .5; let parts = {}, need;
    {
      let sai = 0; const on = new Set(), pads = {}, all = L1 ? ['nuoc', 'bo', 'tuyet', 'cat'] : lv === 2 ? ['nuoc', 'bo', 'co', 'tuyet', 'cat'] : ['nuoc', 'bo', 'co', 'tuyet', 'cat', 'bien']; need = L1 ? ['nuoc', 'bo'] : ['nuoc', 'bo', 'co'];
      const bad = all.filter(k => !need.includes(k)), thieu = L3 ? pick(need) : null, first = L3 ? [...need.filter(k => k !== thieu), ...some(bad, 2)] : [];
      const set = (k, v) => { if (v === on.has(k)) return; v ? on.add(k) : on.delete(k); if (pads[k]) pads[k].cls('ok', v); if (parts[k]) { parts[k].remove(); parts[k] = null; } if (v) { const q = parts[k] = m.prop(MANH[k], hx0, .05, hz0, { shadow: false }); m.tween(350, u => q.g.scale.setScalar(.1 + .9 * u)).catch(() => {}); } };
      const to = l => all.forEach(k => set(k, l.includes(k))), khay = m.prop(tray, hx0, 0, hz0, { sr: 3.2 }); to(first); cam(hx0, hz0 + 1, 1.2, 15, .5); await m.say(T.moi);
      await m.make({ key: 'nha-' + (L3 ? 'sua-' + thieu : lv), label: L3 ? 'Sửa góc nhà: cất hai thứ sai, thêm một thứ' : 'Dựng nhà có ' + (L1 ? 'nước và bờ' : 'nước, bờ và bụi cỏ'), at: 'park', okAt: [9.6, 5.6], shot: { z: -1.4, y: 1.4, dist: 23, pitch: .62 },
        build: api => { const W = all.length === 4 ? 4.7 : all.length === 5 ? 4.1 : 3.55; G.shuffle(all).forEach((k, i) => { pads[k] = api.pad((i - (all.length - 1) / 2) * W, 1.9, NHA[k][0], () => set(k, !on.has(k)), { r: 1.45, y: 1.9 }); }); all.forEach(k => pads[k].cls('ok', on.has(k))); },
        check: () => { const x = bad.find(k => on.has(k)), y = need.find(k => !on.has(k)); return x ? { k: x } : y ? { k: y } : true; }, reset: () => to(first), wrong: () => to(sai++ ? need.slice(1) : [...need, pick(bad)]), solve: async fast => { for (const k of all) if (on.has(k) !== need.includes(k)) { set(k, need.includes(k)); if (!fast) { pop(); await m.nap(900); } } },
        ask: L3 ? [T.nha3, T.nha3b] : [L1 ? T.nha1 : T.nha2, T.nha], explain: r => NHA[r.k][1], after: T.nhaOk });
      // góc nhà bay về cạnh hồ
      hold(); cam(px + 4, pz + 3, 1.6, 17, .42); const nha = m.prop(p => { tray(p); need.forEach(k => MANH[k](p)); }, hx0, 0, hz0, { sr: 2.3 }); khay.remove(); Object.values(parts).forEach(q => q && q.remove()); parts = { nha };
      bg(m.tween(900, u => nha.g.scale.setScalar(1 - .26 * u))); await nha.move(gx, 0, gz, 900, 2.4); G.sfx('star');
    }
    const bui = await grow(thicket, gx, .2, gz - 1.5, 500, { shadow: false }), mat = m.prop(eyesUp, gx, .9, gz - 1.05, { shadow: false, s: 1.15 }), bay = m.prop(swarm(5, 1.2), gx - 2.6, 0, gz + 1.6, { shadow: false }); await m.walk(px + 4.2, pz + 6.4); P.yaw = 2.4; cam(gx - 1, gz + .4, 1.6, 9.5, .3); bg(mat.move(gx, 1.75, gz - 1.05, 500));
    { const t = bg(m.say(T.suyt)); await m.tween(1500, u => { bui.g.rotation.z = sin(u * 34) * .09; mat.g.position.x = gx + sin(u * 9) * .25; }); bui.g.rotation.z = 0; await t; } 

    // 4. NGHI PHẠM: loại trừ dần bằng manh mối
    {
      const v = L1 ? 'duoi' : lv === 2 ? 'mang' : 'khac', cl = [T['k_' + v]], o = ['ech', ...(L1 ? ['ca', pick(['thanlan', 'meo'])] : lv === 2 ? ['ca', pick(['thanlan', 'rua'])] : ['buom', 'thanlan', 'rua'])];
      await m.choose({ key: 'ai-' + v + '-' + o.slice(1).sort().join('-'), label: 'Bạn trốn là con gì? ' + cl.join(' '), at: 'park', gap: o.length > 3 ? 5.4 : 6.2, options: o.map(k => ({ ok: k === 'ech', k, html: AI[k][0], cls: 'item', y: 3.5, build: goc(...MAU[k]) })), ask: [...cl, T.ai], explain: x => AI[x.k][1][v], brief: () => T['b_' + v], after: T.la });
    }

    // ---------- bất ngờ 2: Chấm nhảy ra
    hold(); const kx = px + 5.2, kz = pz + 5; await m.walk(px + 1.4, pz + 7); P.yaw = 2; cam(gx - 2.4, gz + 2.2, 1.6, 12, .3); mat.remove(); const ch = m.prop(cham(4), gx, .6, gz - .8, { s: 1.7, sr: 1 }); ch.g.rotation.y = -.25; G.sfx('win'); m.play('cheer', 1000).catch(() => {}); await ch.move(kx, 0, kz, 900, 3.2);
    cam(kx - 1, kz, 1.5, 9.5, .26); await m.say(T.ra2, 'cham'); await bay.move(kx + 1.2, .6, kz - .6, 500); croak(260); await Promise.all([ch.move(kx + 1, 0, kz - .4, 750, 2.6), m.say(T.hut, 'cham')]); bg(bay.move(gx, .4, gz, 900)); await ch.move(kx, 0, kz, 400, .7); await m.say(T.ra3, 'cham'); await m.say(T.nong);

    // 5. VÒNG ĐỜI: xếp Chấm từ bé đến lớn (mức 3: tua ngược)
    {
      bg(ch.move(px + 11, 0, pz + 9.6, 700, 1.8)); const bo = 1 + rnd(3), ks = L1 ? ['trung', pick(['duoi', 'hai', 'bon']), 'ech'] : DOI.filter((k, i) => i !== bo), seq = L3 ? ks.slice().reverse() : ks;
      await m.order({ key: (L3 ? 'nguoc-' : 'doi-') + ks.join('-'), label: (L3 ? 'Tua ngược: ' : 'Lớn lên: ') + seq.map(k => GD[k].ten).join(', '), at: 'park', gap: L1 ? 5.6 : 5, shot: L1 ? { y: 1.6, dist: 16.5, pitch: .5 } : { y: 1.4, dist: 20, pitch: .52 }, items: seq.map((k, i) => ({ k, pos: i, build: bac(k, L1) })), ask: again => m.say(again ? (L3 ? T.nguoc1 : T.doi1) : L3 ? [T.nguoc, T.nguoc1] : [T.doi, T.doi1]),
        explain: o => S.luc(o.k), reask: L3 ? T.muon : T.som, brief: (o, p) => S.tim(seq[p]), placed: o => m.say(GD[o.k].loi) });
    }
    hold(); await m.walk(px + 1, pz + 8.2); P.yaw = 1.6; cam(px + 4, pz + 8, 1.6, 11, .28); croak(300); await Promise.all([m.say(T.doiOk, 'cham'), (async () => { await ch.move(px + 4.3, 0, pz + 7, 500, 1.5); await m.tween(900, u => { ch.g.rotation.y = -.25 + u * PI * 4; }); })()]); ch.g.rotation.y = -.25; m.play('cheer', 900).catch(() => {});

    // ---------- chú Ếch thú nhận: ảnh hồi bé
    put('naqua', px + 10.4, pz + 5.6, -.4); const tam = await grow(frame, px + 7.6, .2, pz + 4.6, 600, { shadow: false }); cam(px + 6.8, pz + 5.4, 1.9, 11, .2); await m.say([T.chu1, T.chu2, T.chu3]); await m.say(T.cham1, 'cham'); tam.remove(); put('naqua', px - 10.2, pz + 2.2, .7); await ch.move(gx - 1, .2, gz + .3, 600, 1.8);

    // 6. ỦNG CHO CA SĨ (mức 2, 3): mỗi chân một chiếc
    if (!L1) {
      const l = pick(L3 ? [[4, 2, 0], [4, 4, 2], [4, 0, 4], [2, 2, 4]] : [[4, 2], [4, 4], [2, 4]]), n = l.reduce((a, b) => a + b, 0), v = l.filter(Boolean), sum = v.length === 3 ? [S.cong(v[0], v[1]), S.vi(v[0] + v[1], v[2])] : [S.vi(v[0], v[1])], xs = l.map((_, i) => px + (i - (l.length - 1) / 2) * 5 - 1), band = l.map((c, i) => m.prop(caSi(c), xs[i], 0, pz + 1.1, { s: 1.6 })); band.forEach(b => { b.g.rotation.y = .45; });
      ch.g.visible = false; cam(px - 1, pz + 2, 1.4, 13, .34); await m.say(T.ung); await m.count({ key: 'ung-' + l.join('-'), skill: 'toan.cong', label: `Ủng cho ${l.length} bạn: ${l.join(' + ')} chân`, at: 'park', n, item: { icon: svg(`<path d="M26 8H60V52C74 54 92 58 92 74V84H26Z" fill="#ff5d7a" ${st}/><path d="M24 8H62V22H24Z" fill="#ff9f43" ${st}/><path d="M22 86H96" stroke="#a85a2a" stroke-width="9" stroke-linecap="round"/>`, 30), build: p => boot(p, 0, .15, 0, 1.15, '#ff5d7a') }, ask: L3 ? T.ung3 : T.ung1,
        explain: g => [S.lay(g), ...(l.includes(0) ? [T.khongchan] : []), ...sum], brief: () => sum[sum.length - 1], after: async () => { band.forEach((b, i) => { b.remove(); band[i] = m.prop(caSi(l[i], true), xs[i], 0, pz + 1.1, { s: 1.6 }); band[i].g.rotation.y = .45; }); cam(px - 1, pz + 2, 1.4, 12, .3); await Promise.all([m.say(S.du(n)), ...band.map((b, i) => b.move(xs[i], 0, pz + 1.1, 900, 1.2 + i * .3))]); } });
      band.forEach(b => b.remove()); ch.g.visible = true;
    }

    // ---------- KẾT: hoàng hôn, hội đồng ca trên lá súng trước vòng quay
    hold(); await m.walk(px, pz + 13); P.yaw = PI; C.pal.spot = { x: px + 2.2, z: pz + 13.6 }; parts.nha.remove(); bui.remove(); bay.remove(); cam(px, pz + 5.5, 3.6, 20, .3); m.clean(() => C.sky(C.DAY)); C.sky({ bg: '#8f7fd6', fog: '#a78ad8', near: 75, far: 190, sun: '#ffc58a', sunI: 2, hemi: '#f3e4ff', hemiI: 1.95 }); G.sfx('win'); const ho = m.prop(pool, px, 0, pz + 2.6, { shadow: false }), HY = .42;
    { const t = bg(m.say(T.hoi)); await m.tween(1100, u => ho.g.scale.set(.05 + .95 * u, 1, .05 + .95 * u)); await t; }
    m.prop(domdom, px, 0, pz + 3, { shadow: false }); const at = [[-4.4, 1.4], [4.4, 1.4], [-2.3, -1.6], [2.3, -1.6], [-2, 3.2], [2, 3.2]].map(([x, z]) => [px + x, pz + 2.6 + z]), COL = [['#5cc54a', '#efffd0'], ['#4fc3a1', '#e2fff2'], ['#ffb84d', '#fff3d0'], ['#7fb4ff', '#eaf3ff'], ['#a8d94a', '#fbffd6'], ['#ff9a7a', '#ffeadf']], bangca = [];
    for (let i = 0; i < 6; i++) { m.prop(pad, at[i][0], HY, at[i][1], { shadow: false }); const b = m.prop(singer(...COL[i], i), at[i][0], HY - 1.6, at[i][1], { s: i > 3 ? 1.02 : 1.2, shadow: false }); b.g.rotation.y = -(at[i][0] - px) * .05; bangca.push(b); bg(b.move(at[i][0], HY + .12, at[i][1], 500, 1.8)); pop(); await m.nap(130); }
    const lead = [px, pz + 3.1]; m.prop(p => { p.at(0, 0, 0, 0, pad, 1.15); sen(p, 1.2, .1, .5, .9); }, lead[0], HY, lead[1], { shadow: false }); [[-5, -1.2, .9], [5.1, -.6, .8], [0, -3.6, 1]].forEach(([x, z, s], i) => m.prop(p => { p.cyl(0, 0, 0, .7, .06, '#4fb356', { seg: 12 }); sen(p, 0, .06, 0, s, i % 2 ? '#ffffff' : '#ff9ec4'); }, px + x, HY, pz + 2.6 + z, { shadow: false })); ch.g.rotation.y = 0; await ch.move(lead[0], HY + .12, lead[1], 700, 3);
    // khách mời
    const KH = [['khi', -8.2, -1.4], ['tho', -8.7, 4.6], ['ga', -7.3, 7.4], ['canhcut', 9.4, 1], ['meo', 8.7, 4.6], ['be', 7.7, 8.1]], khach = KH.map(([k, x, z]) => { const g = m.prop(THU[k], px + x + Math.sign(x) * 7, 0, pz + z, { s: k === 'ga' ? 1.2 : 1.35 }); g.g.rotation.y = -Math.sign(x) * .7; return g; }), bb = m.prop(p => p.part(0, 0, 0, q => { q.at(0, 0, 0, 0, buom); }, (g, t) => { g.rotation.y = sin(t * 9) * .9; g.position.y = sin(t * 2.4) * .4; }), px - 6.5, 3.4, pz + 5.6, { shadow: false, s: 1.3 });
    put('naqua', px - 7.6, pz + 10.6, .7); await Promise.all([m.say(T.toi), ...khach.map((g, i) => g.move(px + KH[i][1], 0, pz + KH[i][2], 900 + i * 90, 1.4))]); kid.move(px - 10.4, 0, pz + 9.6, 600, 1).catch(() => {});

    // bé chỉ huy: mỗi trống gọi một nhóm ếch hát (không tính điểm)
    const TONE = [196, 247, 294, 392], nhom = [[0, 4], [2, 3], [1, 5]], hat = (l, k = 0) => { l.forEach((i, j) => { const b = bangca[i], [x, z] = at[i]; croak(TONE[(k + j) % 4], j * .18); bg(b.move(x, HY + .12, z, 520, 1.1)); const nt = m.prop(note(['#ffd23f', '#ff8fc0', '#7ae0ff', '#b7ec9c'][(k + j) % 4]), x, 2.6, z + .3, { shadow: false }); nt.move(x + (j ? .7 : -.7), 5.4, z, 1300).then(() => nt.remove()).catch(() => {}); }); };
    cam(px, pz + 7, 2.8, 21, .4); await m.say(T.chihuy); const TR = [-4.6, 0, 4.6].map((x, i) => { const s = m.station({ html: '🥁', build: drum(['#ff7a6b', '#ffd23f', '#6cb8ff'][i]), cls: 'item', y: 2, i }, px + x, pz + 11.3, i); s.armed = Math.hypot(P.x - s.x, P.z - s.z) < s.r; return s; }); unlock();
    for (let k = 0; k < 3; k++) { const s = await m.step(() => TR, { bot: l => l[0], nag: () => m.say(T.chihuy).catch(() => {}) }); hold(); s.cls('ok', true); hat(nhom[s.o.i], k); hat(nhom[s.o.i], k + 1); m.play('cheer', 700).catch(() => {}); await m.nap(1100); s.kill(); unlock(); }
    hold(); await m.walk(px, pz + 13); P.yaw = PI; cam(px, pz + 5, 3.4, 19, .28); const ca2 = bg(m.say(T.op, 'cham')); for (let k = 0; k < 3; k++) { hat(range(6).filter(i => i % 3 === k || k === 2), k); bg(ch.move(lead[0], HY + .12, lead[1], 500, 1.5)); bg(khach[k].move(px + KH[k][1], 0, pz + KH[k][2], 480, .8)); bg(khach[k + 3].move(px + KH[k + 3][1], 0, pz + KH[k + 3][2], 480, .8)); await m.nap(620); } await ca2;
    cam(px - 6.4, pz + 9.6, 1.9, 9, .22); croak(130); await m.say(T.solo);

    // huy hiệu to nhất phố, pháo hoa
    cam(px, pz + 5, 5, 20.5, .16); const huy = m.prop(medal, px, 15, pz + .4, { shadow: false, s: 1.05 }), phao = (x, y, z, c, w) => (async () => { await m.nap(w); const f = m.prop(lua(c), x, y, z, { shadow: false }); G.sfx('star'); await m.tween(1100, u => f.g.scale.setScalar(.3 + u * 3.2)); await m.tween(350, u => f.g.scale.setScalar(3.5 * (1 - u) + .01)); f.remove(); })(); bg(huy.move(px, 6.6, pz + .4, 1200)); m.play('cheer', 2500).catch(() => {}); C.pal.anim = 'cheer'; m.clean(() => { C.pal.anim = null; });
    await Promise.all([m.say(T.huy), ...[[-7, 9.5, '#ff8fc0', 200], [7, 10, '#ffd23f', 500], [-4.5, 12, '#7ae0ff', 900], [5, 12.4, '#b7ec9c', 1200], [-8.4, 7.4, '#ffb52e', 1500], [8.6, 7.6, '#c79bff', 1700]].map(([x, y, c, w]) => bg(phao(px + x, y, pz - 1, c, w)))]); C.pal.anim = null;
    await huy.move(P.x, 3.4, P.z - .4, 800); huy.remove(); G.sfx('star'); m.carry({ build: p => p.at(0, .65, 0, PI, q => { q.cyl(0, 0, 0, .78, .16, '#ffcf3a', { rx: PI / 2, seg: 22 }); q.cyl(0, 0, -.06, .8, .1, '#ffb52e', { rx: PI / 2, seg: 12 }); q.sign(0, -.42, .2, paw, { w: .84, h: .84 }); q.sign(0, -.42, -.1, paw, { w: .84, h: .84, ry: PI }); for (const s of [-1, 1]) q.box(s * .3, -.95, -.05, .3, .55, .08, s < 0 ? '#ff5d7a' : '#3f8cff', { rz: s * .2 }); }, .8) });

    // vòng đời quay lại, và lời chào
    await m.walk(px - 4.4, pz + 11); P.yaw = 2.2; const eggs = await grow(p => p.at(0, 0, 0, 0, trung, .85), px, HY + .02, pz + 7.6, 600, { shadow: false }); m.prop(p => p.at(0, 0, 0, 0, pad, .8), px, HY - .06, pz + 7.6, { shadow: false }); cam(px + 1, pz + 5.6, 1.5, 9.5, .36); await m.say(T.vong); void eggs;
    await m.walk(px - 1.9, pz + 10.2); P.yaw = 2.7; cam(px - .4, pz + 6.4, 2, 12, .27); croak(280); await Promise.all([m.say(T.nha4, 'cham'), ch.move(lead[0], HY + .12, lead[1], 700, 1.6)]); await m.say(T.xa); P.yaw = 0; cam(px - .4, pz + 7, 3, 15.5, .26); hat(range(6), 0); m.play('cheer', 1500).catch(() => {}); await ch.move(lead[0], HY + .12, lead[1], 700, 2);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(DAU).map(d => d[1]).filter(Boolean), ...Object.values(AN).map(a => S.la(a[0])), ...Object.values(SO).map(a => a[0]), ...Object.values(VI), ...Object.values(NHA).map(a => a[1]), ...Object.values(AI).flatMap(a => Object.values(a[1]))];
    for (const k of DOI) o.push(GD[k].loi, S.luc(k), S.tim(k)); for (const g of range(14)) if (g) o.push(S.lay(g)); for (const n of [6, 8, 10]) o.push(S.du(n)); for (const [a, b] of [[4, 2], [4, 4], [2, 4], [8, 2]]) o.push(S.vi(a, b)); o.push(S.cong(4, 4), S.cong(2, 2)); return [...new Set(o)];
  };

  C.mission({ id: 'thuy4', kid: 'bum', area: 'kh', skill: 'kh.dongvat', title: 'Chấm biến mất', icon: '🔎', giver: 'naqua', after: 'thuy3', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Vị khách cứ lùn dần": bán kem ngày nắng (xúc đúng số viên, trả bằng đồng 1, 2, 5), rồi cứu Ông Tuyết đang tan bằng cách đắp kem
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), add = l => l.reduce((x, y) => x + y, 0);
  const DAU = '#ff7fa8', VANI = '#ffdf7a', MINT = '#5fd3b0', CHOCO = '#8a5233', ALL = [DAU, VANI, MINT, CHOCO];

  // ---------- kho số
  const ORDER = { 1: [[2, 1], [1, 2], [2, 2], [3, 1], [2, 3], [3, 2]], 2: [[3, 4], [4, 3], [5, 2], [5, 3], [3, 5], [4, 4], [6, 3], [4, 5], [5, 4]], 3: [[2, 3], [3, 2], [3, 3], [4, 2], [2, 4], [4, 1]] };   // mức 3: [dâu, vani hơn dâu mấy viên]
  const GUESTS = { 1: [[3, 5], [4, 6], [3, 6], [4, 5]], 2: [[6, 8, 9], [7, 8, 10], [5, 7, 9], [6, 7, 9], [7, 9, 10]], 3: [[8, 10, 12], [9, 10, 11], [7, 9, 12], [8, 11, 12]] };
  const BOX = { 1: [[2, 2], [3, 1], [3, 2], [2, 3], [4, 2], [3, 3]], 2: [[4, 3], [5, 3], [4, 4], [6, 3], [5, 4], [7, 2], [6, 4], [7, 3]], 3: [[8, 3], [7, 4], [9, 3], [8, 4], [7, 5], [9, 4], [8, 5], [9, 5]] };
  const DU = { 2: [[[5], 7], [[5], 8], [[5], 9], [[5], 6]], 3: [[[5, 2], 10], [[5, 2], 11], [[5, 1], 10], [[5, 1], 9], [[5, 5], 13], [[5, 5], 14], [[5, 2], 12]] };    // [tiền đã có, giá ô]
  const BODY = { 1: [[2, 2], [1, 3], [2, 3], [1, 4]], 2: [[1, 2, 4], [1, 3, 4], [1, 3, 5], [2, 3, 4], [1, 2, 5]], 3: [[1, 2, 4], [2, 1, 4], [2, 1, 5], [1, 2, 5], [1, 1, 5]] };                                  // mức 1: [bụng, chân]; mức 2: [đầu, bụng, chân]; mức 3: [đầu, bụng hơn đầu, chân]
  const pairs = t => range(1, t - 1).map(a => [a, t - a]).filter(([a, b]) => a < 7 && b < 7);
  const trios = t => range(1, 5).flatMap(a => range(1, 5).map(b => [a, b, t - a - b])).filter(v => v[2] > 0 && v[2] < 6);
  const sets = (t, k) => { const o = []; for (let f = 0; f * 5 <= t; f++) for (let w = 0; f * 5 + w * 2 <= t; w++) { const u = t - f * 5 - w * 2; if (f + w + u <= k) o.push([...Array(f).fill(5), ...Array(w).fill(2), ...Array(u).fill(1)]); } return o; };   // mọi cách trả t đồng bằng tối đa k đồng xu

  // ---------- câu nói
  const S = {
    goi: (a, b) => `Cho mình ${N[a]} viên dâu và ${N[b]} viên vani.`, goi3: (a, d) => `Cho mình ${N[a]} viên dâu. Vani nhiều hơn dâu ${N[d]} viên.`,
    xuc: (a, b) => (a && b ? `Con xúc ${N[a]} viên dâu và ${N[b]} viên vani.` : a ? `Con mới xúc ${N[a]} viên dâu, chưa có vani.` : b ? `Con mới xúc ${N[b]} viên vani, chưa có dâu.` : 'Con chưa xúc viên kem nào.'), hon: (a, d) => `Dâu ${N[a]} viên, vani hơn dâu ${N[d]} viên.`, can: (a, b) => `Gấu Trúc cần ${N[a]} viên dâu và ${N[b]} viên vani.`, vani: (a, d) => `${cap(N[a])} thêm ${N[d]} là ${N[a + d]} viên vani.`,
    on: (a, b) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[b]}.`, sum: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, why: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`,
    bo: n => n ? `Con mới bỏ vào ${N[n]} đồng.` : 'Con chưa bỏ đồng nào.', boNhieu: n => `Con bỏ vào tới ${N[n]} đồng.`, tra: n => `${cap(N[n])} viên thì trả đúng ${N[n]} đồng.`, xu: k => `Con dùng đúng ${N[k]} đồng xu nhé.`, dungXu: k => `Đủ tiền rồi, mà con dùng ${N[k]} đồng xu.`, du: n => `Vừa đủ ${N[n]} đồng! Mình cám ơn nhé!`,
    ly: (a, b) => `${cap(N[a])} viên dâu, ${N[b]} viên bạc hà.`, ly3: (a, b, c) => `${cap(N[a])} dâu, ${N[b]} bạc hà, ${N[c]} vani.`, khach: n => `Khách này muốn ${N[n]} viên.`, ba: (a, b, c) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}, thêm ${N[c]} là ${N[a + b + c]}.`,
    hop: (a, b) => `Hộp này có ${N[a]} viên dâu và ${N[b]} viên sô cô la.`, co: n => `Bạn này có ${N[n]} đồng.`,
    gia: n => `Mình che ô cho ông nhé. Ô giá ${N[n]} đồng.`, da: l => `Đã có ${l.map(v => N[v] + ' đồng').join(' và ')}. Còn thiếu mấy đồng?`, chon: n => `Con chọn ${N[n]} đồng.`, oCan: n => `Ô cần đủ ${N[n]} đồng.`,
    than2: (b, c) => `Bụng cần ${N[b]} viên, chân cần ${N[c]} viên.`, than: (h, b, c) => `Đầu ${N[h]} viên, bụng ${N[b]} viên, chân ${N[c]} viên.`, than3: (h, d, c) => `Đầu ${N[h]} viên, bụng hơn đầu ${N[d]} viên, chân ${N[c]} viên.`, bung: (h, d) => `Bụng cần ${N[h]} thêm ${N[d]}, là ${N[h + d]} viên.`, lay: g => `Con lấy ${N[g]} viên.`,
  };
  const T = {
    chuong: 'Con ra rung chuông mở quầy nhé!', xuc: 'Con chạy lấy kem trên khay đá nhé.', tien: 'Mỗi viên một đồng. Con giúp Gấu Trúc trả đủ tiền nhé.',
    la: 'Ơ, ai mặc áo mưa giữa trời nắng thế? Con ra hỏi nhé.', uot: 'Ta không nóng đâu! Ta chỉ hơi ướt thôi!',
    dua: 'Con đưa ly kem cho khách có đúng số viên nhé.',
    lun: 'Ơ, ông khách cứ lùn dần kìa!', chay: 'Ông ấy chạy mất rồi, để lại toàn vũng nước!', xe: 'Con lên xe kem, đi theo vũng nước nhé!', mau: 'Mang hộp kem này ra biển luôn nhé, kẻo kem chảy!',
    ai: 'Mỗi viên một đồng. Ai trả đúng tiền?', vet: 'Vũng nước dẫn tới cái mũ kia. Con lại xem nhé!', cuu: 'Cứu với! Ta là Ông Tuyết, ta tan mất rồi!',
    dap: 'Con lấy đủ kem để đắp lại cho ông nhé.', vi: 'Oa, ta cao lại rồi! Mà bụng ta có vị dâu!', om: 'Con ôm ông một cái cho mát nhé!', xi: 'Hắt xì!', tuyet: 'Tuyết rơi trên bãi biển! Ông Mặt Trời cũng lạnh run kìa!',
  };
  const end = 'Cả phố mát rượi rồi! Cám ơn chủ quầy kem giỏi nhất!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, CC = { 1: ['#e09a5f', '#f7c799', 34], 2: ['#aebbd0', '#e9eff8', 40], 5: ['#f5b52a', '#ffe680', 47] };
  const xu = (v, px = 70) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block"><circle cx="50" cy="50" r="${CC[v][2]}" fill="${CC[v][0]}" ${st}/><circle cx="50" cy="50" r="${CC[v][2] - 9}" fill="${CC[v][1]}"/><text x="50" y="${v === 5 ? 69 : 67}" text-anchor="middle" font-size="${v === 5 ? 56 : 48}" font-weight="900" fill="${INK}">${v}</text></svg>`;
  const vien = (c, px = 46) => `<svg viewBox="0 0 60 60" style="width:${px}px;height:${px}px;display:block"><path d="M8 40C4 14 18 5 30 5S56 14 52 40C54 50 44 52 41 46C38 55 29 55 26 47C22 55 6 52 8 40Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M18 22C20 15 25 12 30 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`;
  const row = (s, gap = 4) => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px">${s}</div>`;
  const coins = l => l.length > 2 ? row(l.slice(0, 2).map(v => xu(v, 62)).join('')) + row(l.slice(2).map(v => xu(v, 62)).join('')) : row(l.map(v => xu(v, 78)).join(''));
  const mix = (l, pic) => pic ? l.map(([n, c]) => row(vien(c, 40).repeat(n), 1)).join('') : row(l.map(([n, c]) => `<span style="font-size:54px">${n}</span>${vien(c, 44)}`).join('<span style="font-size:36px">+</span>'), 5);
  // hình người tuyết ghi số viên từng phần
  const man = (h, b, c) => { const p = [[c, 128, 40], [b, 68, 31], ...(h ? [[h, 22, 22]] : [])]; return `<svg viewBox="0 ${h ? -4 : 32} 110 ${h ? 176 : 140}" style="width:${h ? 118 : 124}px;height:${h ? 188 : 158}px;display:block">${p.map(([n, y, r]) => `<circle cx="55" cy="${y}" r="${r}" fill="#fff" ${st}/><text x="55" y="${y + r * .42}" text-anchor="middle" font-size="${r * 1.25}" font-weight="900" fill="${n === '?' ? '#e23b6d' : INK}">${n}</text>`).join('')}</svg>`; };

  // ---------- vật trong cảnh
  const scoop = (p, x, y, z, r, c) => { p.ball(x, y + r * .72, z, r, c, { seg: 12 }); for (let i = 0; i < 9; i++) { const a = i * PI / 4.5; p.ball(x + sin(a) * r * .84, y + r * (.26 + (i % 2) * .08), z + cos(a) * r * .84, r * .27, c, { seg: 6 }); } p.ball(x - r * .3, y + r * 1.4, z + r * .5, r * .14, '#ffffff', { seg: 6, flat: 1 }); };
  const coin3 = (p, v, r) => { const [a, b] = CC[v]; p.cyl(0, r, -.12, r, .24, a, { rx: PI / 2, seg: 22 }); p.cyl(0, r, .1, r * .8, .05, b, { rx: PI / 2, seg: 20, flat: 1 }); p.sign(0, r * .36, .17, String(v), { w: r * 1.3, h: r * 1.3, bg: 'none', fg: INK, board: false }); };
  const R3 = { 1: .72, 2: .84, 5: .98 };
  const boat = p => {                                                                          // thuyền ốc quế có mười ô
    p.box(0, 0, 0, 7.4, .5, 2.6, '#fffaf0'); p.box(0, .1, 1.31, 7, .3, .05, DAU); p.soft(0, .5, 0, 7.4, .5, 3, '#e2a65a', { b: .2 }); for (const s of [-1, 1]) { p.box(0, .7, s * 1.5, 7.5, .55, .2, '#c98442', { rx: s * .25 }); p.box(s * 3.75, .7, 0, .2, .55, 3, '#c98442', { rz: -s * .25 }); }
    p.box(0, 1, -.8, 7.2, .58, 1.4, '#e2a65a'); for (let i = 0; i < 10; i++) p.disc((i % 5 - 2) * 1.4, (i < 5 ? -.8 : .75), .52, '#b8743a', i < 5 ? 1.63 : 1.03, { seg: 14 });
  };
  const slot = i => [(i % 5 - 2) * 1.4, i < 5 ? 1.55 : .95, i < 5 ? -.8 : .75];
  const cup = l => p => { p.cyl(0, 0, 0, .55, .75, '#ffffff', { r2: .85, seg: 14 }); p.cyl(0, .3, 0, .69, .16, DAU, { r2: .74, seg: 14 }); const c = l.flatMap(([n, k]) => Array(n).fill(k)), base = Math.min(5, c.length); c.forEach((k, i) => { const u = i < base ? 0 : i < base + 4 ? 1 : 2, a = i * (u ? 1.57 : 2 * PI / base) + u * .6; scoop(p, sin(a) * (.52 - u * .22), .55 + u * .5, cos(a) * (.52 - u * .22), .38, k); }); };
  const carton = p => { p.soft(0, 0, 0, 1.7, 1.1, 1.4, '#ffffff', { b: .12 }); p.box(0, .3, .71, 1.5, .4, .04, DAU); p.soft(0, 1.05, 0, 1.85, .25, 1.55, MINT, { b: .08 }); scoop(p, 0, 1.25, 0, .5, DAU); for (const [x, y] of [[-.6, .55], [-.2, .35], [.5, .5]]) p.ball(x, y + .3, .74, .12, '#ff9fc4', { seg: 7, sy: 2.2, sz: .4 }); };
  const bell = p => { for (const s of [-1, 1]) p.cyl(s * 1.3, 0, 0, .14, 3.6, '#c98a4b', { seg: 8 }); p.box(0, 3.5, 0, 3.1, .26, .4, '#a86c3a'); for (const s of [-1, 1]) p.ball(s * 1.55, 3.63, 0, .22, DAU, { seg: 8 }); };
  const bellTop = p => { p.cyl(0, -1.75, 0, 1, .25, '#f5b52a', { seg: 18, r2: .85 }); p.cyl(0, -1.5, 0, .82, 1, '#ffd23f', { seg: 18, r2: .5 }); p.ball(0, -.5, 0, .5, '#ffd23f', { seg: 14, sy: .6 }); p.ball(0, -1.82, 0, .24, '#7a5236', { seg: 9 }); };
  const table = p => { p.box(0, 0, 0, 13.4, .7, 1.9, '#fffaf0'); p.box(0, .12, .96, 13, .4, .04, MINT); p.soft(0, .66, 0, 13.8, .22, 2.3, DAU, { b: .08 }); };
  const pool = (p, x, z, r) => { p.disc(x, z, r, '#59bdf0', .07, { seg: 18 }); p.disc(x + r * .7, z + r * .4, r * .55, '#59bdf0', .075, { seg: 12 }); p.disc(x - r * .65, z + r * .35, r * .5, '#59bdf0', .08, { seg: 12 }); p.disc(x - r * .2, z - r * .2, r * .45, '#c4ecff', .1, { seg: 12 }); };
  const sun = p => { p.ball(0, 0, 0, 2.2, '#ffcf33', { seg: 20, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(sin(a) * 2.45, cos(a) * 2.45, 0, .5, 1.2, '#ff9f2e', { seg: 5, rz: -a, flat: 1 }); } for (const s of [-1, 1]) { p.ball(s * .75, .35, 1.95, .3, INK, { seg: 9 }); p.ball(s * .66, .5, 2.2, .1, '#ffffff', { seg: 6, flat: 1 }); p.ball(s * 1.3, -.3, 1.7, .35, '#ff8a5c', { seg: 8, sz: .4, flat: 1 }); } p.raw(new p.T.TorusGeometry(.6, .1, 6, 12, PI), 0, -.2, 2.08, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 }); };
  // đầu Ông Tuyết: mũ xô xanh, mũi cà rốt, ria mép
  const face = (p, dark) => {
    p.ball(0, .8, 0, .85, '#ffffff', { seg: 18 }); p.cyl(0, 1.32, 0, .95, .16, '#2f78d0', { seg: 18 }); p.cyl(0, 1.4, 0, .66, .85, '#4a9cf0', { r2: .8, seg: 18 }); p.cyl(0, 1.5, 0, .7, .18, '#ffd23f', { r2: .72, seg: 18 });
    p.cone(0, .78, .78, .17, .95, '#ff8a2e', { rx: PI / 2, seg: 10 }); for (const s of [-1, 1]) { if (dark) p.soft(s * .33, .84, .76, .52, .36, .14, INK, { b: .06 }); else { p.ball(s * .3, 1.02, .76, .12, INK, { seg: 9 }); p.ball(s * .27, 1.07, .87, .04, '#ffffff', { seg: 5 }); } p.ball(s * .24, .52, .8, .22, '#bcd9ef', { seg: 8, sy: .55, sz: .5, rz: s * .35 }); p.ball(s * .56, .68, .62, .13, '#ffb3c4', { seg: 7, sz: .5 }); }
    if (dark) p.box(0, .98, .84, .3, .07, .06, INK);
  };
  const scarf = p => { p.ring(0, 0, 0, .8, .24, '#35b56a', { rx: PI / 2, seg: 18 }); p.box(.45, -1, .85, .42, 1, .14, '#35b56a', { rx: -.12 }); p.box(.45, -.8, .87, .44, .16, .16, '#ffffff', { rx: -.12 }); };
  const coat = p => { p.cyl(0, .25, 0, 1.2, 2.9, '#ffc62e', { r2: .62, seg: 18 }); p.cyl(0, .25, 0, 1.26, .18, '#e09a12', { seg: 18 }); for (let i = 0; i < 4; i++) p.ball(0, .65 + i * .65, 1.14 - i * .13, .12, '#ffffff', { seg: 7 }); for (const s of [-1, 1]) { p.cyl(s * .98, 1.15, .1, .25, 1.5, '#ffc62e', { rz: s * .28, seg: 9 }); p.ball(s * 1.18, 1.1, .1, .24, '#ffffff', { seg: 8 }); p.soft(s * .5, 0, .25, .65, .35, .95, '#e23b6d', { b: .12 }); } };
  const lump = p => { p.ball(0, .1, 0, 1.25, '#ffffff', { seg: 14, sy: .45 }); p.ball(.9, .05, .35, .6, '#ffffff', { seg: 10, sy: .4 }); p.ball(-.85, .05, .4, .5, '#ffffff', { seg: 10, sy: .4 }); };
  const bigBall = (r, k) => p => { p.ball(0, r * .85, 0, r * .93, ALL[k % 4], { seg: 16 }); for (let i = 0; i < 26; i++) { const y = 1 - (i + .5) / 13, q = Math.sqrt(1 - y * y), a = i * 2.4; p.ball(cos(a) * q * r * .78, r * .85 + y * r * .78, sin(a) * q * r * .78, r * .36, ALL[(i + k) % 4], { seg: 9 }); } };
  const umbrella = p => { p.cyl(0, 0, 0, .1, 5, '#ffffff', { seg: 8 }); for (let i = 0; i < 8; i++) p.raw(new p.T.SphereGeometry(1, 4, 5, i * PI / 4, PI / 4, 0, PI / 2), 0, 4.6, 0, 3, 1.5, 3, i % 2 ? '#ffffff' : '#ff5d7c', { flat: 1 }); p.ball(0, 6.15, 0, .2, '#ffd23f', { seg: 8 }); };

  const LOOK = {
    truc: { kind: 'panda', top: '#ff8a3d', bottom: '#3f6fd8', hat: 'straw', hatColor: '#ff5d5d' }, heo: { kind: 'pig', top: '#6cc4f5', bottom: '#3f6fd8', hat: 'bow', hatColor: '#ffd23f' }, sutu: { kind: 'lion', top: '#57bf62', bottom: '#8a5a34' }, ech: { kind: 'frog', top: '#ffd23f', bottom: '#ff7a6b' },
    tho: { kind: 'rabbit', top: '#b48cff', bottom: '#ff9fc4', glasses: true }, voi: { kind: 'elephant', top: '#ff7a6b', bottom: '#3fc1c9', hat: 'straw', hatColor: '#3fa9f5' }, vit: { kind: 'duck', top: '#3fa9f5', bottom: '#ffffff', hat: 'cap', hatColor: '#ff5d7c' },
  };

  async function steps(m, lv) {
    const B = C.blocks.icecream, bx = B.x, bz = B.z, D = C.blocks.beach, dx = D.x, dz = D.z, L1 = lv === 1, quiet = p => { p.catch(() => {}); return p; };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 1.8, dist: 13, pitch: .34, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    // khách là thú biết đi. follow: đứng ngay sau bệ của mình, bệ đổi chỗ thì đi theo
    const guest = (look, x, z) => {
      const r = m.prop(() => { }, x, 0, z), v = C.villager(look), k = t => { v.pose(r.anim, t); if (r.at) { r.g.position.x += (r.at.x - r.g.position.x) * .15; r.g.position.z += (r.at.z - 2.1 - r.g.position.z) * .15; } }; r.anim = 'idle'; r.g.add(v.g); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); const kill = r.remove; r.remove = () => { C.W.ticks.delete(k); kill(); };
      r.go = async (tx, tz, ms = 1300) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = 0; r.anim = 'idle'; }; return r;
    };
    const stand = r => p => { p.part(0, 0, 0, () => { }, g => { r.at = g.parent.position; }); };
    const tell = async (g, l) => { g.anim = 'talk'; try { await m.say(l, 'khach'); } finally { g.anim = 'idle'; } };

    // ---- mở quầy: rung chuông, ông mặt trời ló ra
    const cx = bx + 2, cz = bz + 5; const sb = m.prop(bell, cx, 0, cz), bt = m.prop(bellTop, cx, 3.45, cz, { shadow: false }), mt = m.prop(sun, bx + 9, 4, bz - 14, { shadow: false, s: .9 });
    await m.go({ x: cx, z: cz + 1.6 }, { say: T.chuong, icon: '🔔', r: 2.2 });
    const truc = guest(LOOK.truc, bx + 15, bz + 6); G.sfx('win');
    await scene({ x: cx + 1, z: cz - 3, y: 4, dist: 17, pitch: .16 }, async () => { quiet(mt.move(bx + 9, 10.5, bz - 14, 1500)); quiet(truc.go(bx + 7.4, bz + 1.4, 1700)); await m.tween(1700, u => { bt.g.rotation.z = sin(u * 26) * .7 * (1 - u); }); });
    sb.remove(); bt.remove();

    // ---- 1. XÚC KEM: chạy dọc khay đá lấy đúng số viên từng vị, kem bay vào thuyền ốc quế
    const [a, k] = pick(ORDER[lv]), b = lv === 3 ? a + k : k, t = a + b; let held;
    const X0 = bx - .6, Z0 = bz - 4.3; held = m.prop(boat, X0, 0, Z0, { shadow: false });
    const bang = m.label(`<div class="CT-c item">${lv === 3 ? row(`<span>${a}</span>${vien(DAU, 50)}<span>+</span><span>?</span>${vien(VANI, 50)}`, 6) : mix([[a, DAU], [b, VANI]], L1)}</div>`, { x: bx + 7.6, y: 3.7, z: bz - 4 }, { far: 300, ref: 22, max: 1 });
    const ks = [], bag = []; quiet(truc.go(bx + 7.6, bz - 4, 800));
    const take = s => { const i = bag.length; if (i > 9) return; s.off = true; bag.push(s); const [x, y, z] = slot(i); s.pad.g.scale.setScalar(.8); quiet(s.pad.move(X0 + x, y, Z0 + z, 420, 2.2)); };
    const untake = () => { const s = bag.pop(); if (!s) return; s.off = false; s.armed = true; s.pad.g.scale.setScalar(1); s.pad.y0 = .14; s.to(s.hx, s.hz); s.pad.g.position.y = .14; }, empty = () => { while (bag.length) untake(); };
    const of = c => bag.filter(s => s.c === c).length, fill = (x, y) => { empty(); for (const [c, n] of [[DAU, x], [VANI, y]]) ks.filter(s => s.c === c).slice(0, n).forEach(take); };
    const ice = [[-1, '#ffb3cb'], [1, '#ffd24d']].map(([q, c]) => m.prop(p => { p.slab(0, 0, 9.9, 5.4, c, .08); p.slab(0, 0, 9.3, 4.8, '#e4f7ff', .1); }, bx + q * 5.6, 0, bz + .8, { shadow: false }));   // hai khay đá, mỗi vị một khay
    await m.make({ key: `goi-${a}-${b}`, label: lv === 3 ? `${a} viên dâu, vani nhiều hơn ${k} viên` : `${a} viên dâu và ${b} viên vani`,
      build(api) { [[DAU, -5.6], [VANI, 5.6]].forEach(([c, x]) => range(0, 6).forEach(i => { const s = api.pad(x + (i < 4 ? i - 1.5 : i - 5) * 2.35, i < 4 ? -6 : -8.4, '', take, { build: p => scoop(p, 0, .1, 0, .78, c), pad: false, r: 1.25 }); s.c = c; s.hx = s.x; s.hz = s.z; ks.push(s); })); api.pad(-10, 1.5, '↩️', untake, { color: '#ffb98a' }); },
      okAt: [10, 1.5], shot: { x: 0, z: -3, y: 1, dist: 22.5, pitch: .62 }, check: () => (of(DAU) === a && of(VANI) === b) || { x: of(DAU), y: of(VANI) }, reset: empty, wrong: () => fill(a, b > 6 ? b - 1 : b - 1 || b + 1),
      solve: async fast => { if (fast) return fill(a, b); empty(); for (const [c, n] of [[DAU, a], [VANI, b]]) for (const s of ks.filter(q => q.c === c).slice(0, n)) { G.sfx('pop'); take(s); await m.nap(450); } },
      ask: async () => { await tell(truc, lv === 3 ? S.goi3(a, k) : S.goi(a, b)); await m.say(T.xuc); },
      explain: r => (lv === 3 ? [S.xuc(r.x, r.y), S.hon(a, k), S.on(a, k)] : [S.xuc(r.x, r.y), S.can(a, b)]), brief: () => (lv === 3 ? [S.vani(a, k), S.can(a, b)] : [S.can(a, b)]), after: () => m.say(S.why(Math.max(a, b), Math.min(a, b))) });
    [bang, ...ice].forEach(x => x.remove()); ks.forEach(s => { if (!bag.includes(s)) s.kill(); });

    // ---- 2. TRẢ TIỀN: đặt đồng 1, 2, 5 lên khay cho vừa đủ
    held.remove(); bag.forEach(s => s.kill()); const thuyen = m.prop(p => { boat(p); range(0, t - 1).forEach(i => { const [x, y, z] = slot(i); scoop(p, x, y, z, .62, i < a ? DAU : VANI); }); }, bx + 5.4, 0, bz - 4.6, { s: .8 }); quiet(truc.go(bx + 9.7, bz - 3.6, 500));
    const tag = m.label(`<div class="CT-c item">${lv === 3 ? '' : mix([[a, DAU], [b, VANI]], L1)}${lv === 3 ? row(`<span>${a}</span>${vien(DAU, 46)}<span>+</span><span>${b}</span>${vien(VANI, 46)}`, 6) : ''}</div>`, { x: bx + 5.4, y: 2.3, z: bz - 5 }, { far: 300, ref: 20, max: .9 });
    const ways = lv === 3 ? [3, 4, 2].map(n => sets(t, n).filter(l => l.length === n)).filter(l => l.length) : [], kx = ways.length ? ways[0][0].length : 0, sol = lv === 3 ? ways[0][0] : sets(t, 5)[sets(t, 5).length - 1], tray = m.prop(table, bx - 1.5, 0, bz - 1.2), on = [];
    const place = () => on.forEach((c, i) => { quiet(c.move(bx - 1.5 + (i - (on.length - 1) / 2) * Math.min(1.95, 12.6 / on.length), .84, bz - 1.2, 380, c.lay ? 0 : 1.6)); c.lay = true; });
    const pay = v => { if (on.length >= 9 || val() + v > 20) return; const c = m.prop(p => coin3(p, v, R3[v]), C.player.x, 1.6, C.player.z, { shadow: false }); c.v = v; on.push(c); place(); }, unpay = () => { const c = on.pop(); if (c) { c.remove(); place(); } }, clear = () => { while (on.length) on.pop().remove(); }, val = () => add(on.map(c => c.v));
    await m.make({ key: `tra-${t}${kx ? '-' + kx + 'xu' : ''}`, label: kx ? `Trả ${t} đồng bằng ${kx} đồng xu` : `Trả ${t} đồng bằng đồng 1, 2, 5`, skill: 'toan.tien',
      build(api) { [1, 2, 5].forEach((v, i) => api.pad(-6 + i * 6, -4.6, '', () => pay(v), { build: p => p.at(0, .16, 0, 0, () => coin3(p, v, 1 + i * .16)), color: ['#ffd3b0', '#dfe8f5', '#fff0a8'][i] })); api.pad(-10.3, -1, '↩️', unpay, { color: '#ffb98a', y: 1.2 }); },
      okAt: [10.3, -1], shot: { x: 0, z: -3.6, y: 1.2, dist: 21, pitch: .54 }, check: () => (val() === t && (!kx || on.length === kx)) || { v: val(), n: on.length }, reset: clear, wrong: () => { clear(); [...sol.slice(0, -1), ...(sol[sol.length - 1] === 1 ? [2] : [1])].forEach(pay); },
      solve: async fast => { clear(); for (const v of sol) { pay(v); if (!fast) { G.sfx('pop'); await m.nap(650); } } },
      ask: () => m.say(kx ? [T.tien, S.xu(kx)] : T.tien), explain: r => (r.v === t ? [S.dungXu(r.n), S.xu(kx)] : [r.v > t ? S.boNhieu(r.v) : S.bo(r.v), S.tra(t)]), after: () => { truc.anim = 'cheer'; return m.say(S.du(t), 'khach'); } });

    // ---- ông khách áo mưa lạ lùng
    on.forEach(c => c.remove()); [tag, tray, thuyen].forEach(x => x.remove()); quiet(truc.go(bx - 14, bz + 15, 2200)).then(() => truc.remove(), () => { });
    const ox = bx + 10.2, oz = bz + 1.6; let high = 1; const vung = m.prop(p => pool(p, 0, 0, 1.5), ox, 0, oz, { shadow: false }), ao = m.prop(coat, ox + 6, 0, oz + 3), dau = m.prop(p => { face(p, true); p.at(0, .1, 0, 0, scarf); }, ox + 6, 2.95, oz + 3, { shadow: false }), wob = tt => { dau.g.rotation.z = sin(tt * 2.2) * .07; }; C.W.ticks.add(wob); m.clean(() => C.W.ticks.delete(wob));
    const lun = (h, ms = 900) => { const h0 = high; high = h; return m.tween(ms, u => { const q = h0 + (h - h0) * u; ao.g.scale.set(1 + (1 - q) * .25, q, 1 + (1 - q) * .25); dau.y0 = dau.g.position.y = .14 + 2.95 * q; vung.g.scale.set(1 + (1 - q) * 1.6, 1, 1 + (1 - q) * 1.6); }); };
    vung.g.scale.setScalar(.01); await Promise.all([ao.move(ox, 0, oz, 900), dau.move(ox, 2.95, oz, 900)]); vung.g.scale.setScalar(1); await m.go({ x: ox - 2.4, z: oz + 1.6 }, { say: T.la, icon: '❓', r: 2 });
    await scene({ x: ox - .8, z: oz, y: 2.1, dist: 9.5, pitch: .22 }, async () => { C.player.yaw = 2; await Promise.all([m.say(T.uot, 'khach'), lun(.88)]); });

    // ---- 3. KHÁCH ĐÔNG: đưa từng ly kem cho người giơ đúng tổng. Mỗi ly bán xong, ông khách lại lùn đi
    const ts = pick(GUESTS[lv]), who = G.shuffle([LOOK.heo, LOOK.sutu, LOOK.ech]).slice(0, ts.length).map((l, i) => guest(l, bx - 13 - i * 2, bz + 8));
    const once = ts.flatMap(n => G.shuffle(lv === 3 ? trios(n) : pairs(n).filter(v => !L1 || Math.max(...v) < 5)).slice(0, 2).map((v, i) => ({ v, n, i }))), first = once.filter(o => !o.i), its = [...first, ...G.shuffle(once.filter(o => o.i)).slice(0, (L1 ? 3 : 4) - first.length)];
    const F3 = [DAU, MINT, VANI]; let sold = 0;
    await m.sort({ key: 'khach-' + ts.join('-'), label: 'Cộng số viên kem: ' + ts.join(', '), gap: L1 ? 7.6 : 6.3, shot: { x: bx + 1.4, z: bz + 6.4, dist: 20 }, bins: ts.map((n, i) => ({ id: String(n), n, build: stand(who[i]), y: 4.3, html: `<span style="font-size:76px">${n}</span>` })),
      items: its.map(({ v, n }) => ({ v, bin: String(n), build: cup(v.map((x, i) => [x, F3[i]])), html: mix(v.map((x, i) => [x, F3[i]]), L1) })), ask: T.dua, show: it => m.say(lv === 3 ? S.ly3(...it.v) : S.ly(...it.v)),
      explain: (it, o) => (lv === 3 ? [S.khach(o.n), S.sum(it.v[0], it.v[1]), S.on(it.v[0] + it.v[1], it.v[2])] : [S.khach(o.n), S.on(Math.max(...it.v), Math.min(...it.v))]), brief: it => (lv === 3 ? S.ba(...it.v) : S.sum(...it.v)),
      placed: async it => { const g = who[ts.indexOf(+it.bin)]; g.anim = 'cheer'; await lun([.74, .6, .5, .42][sold++], 700); g.anim = 'idle'; } });
    await scene({ x: ox - .5, z: oz, y: 1.6, dist: 11, pitch: .26 }, async () => {
      who.forEach(g => { g.at = null; }); await m.say(T.lun); const path = [ox, oz]; const loi = quiet(m.say(T.chay)); for (const [x, z] of [[ox + 1.4, oz + 4], [ox - 1, oz + 9], [ox + 1.5, oz + 15]]) { m.prop(p => pool(p, 0, 0, .8), path[0], 0, path[1], { shadow: false }); m.shot({ x: x - 1, z, y: 1.6, yaw: 0, dist: 13, pitch: .32 }); await Promise.all([ao.move(x, 0, z, 520, .5), dau.move(x, 2.95 * high, z, 520, .5)]); path[0] = x; path[1] = z; } await m.nap(700); await loi;
    });
    [ao, dau, ...who].forEach(x => x.remove()); C.W.ticks.delete(wob);

    // ---- lái xe kem theo vệt nước ra biển
    const go = { x: dx + 12.5, z: dz + 20.6 }, way = C.path(ox + 1.5, bz + 22, go.x, go.z, true), drops = [[dx + 9, dz + 15.5], [dx + 5, dz + 13], [dx + 2.4, dz + 3.4], [dx + 1, dz + 1]]; let left = 3;
    for (let i = 1; i < way.length; i++) { const p = way[i - 1], q = way[i], L = Math.hypot(q.x - p.x, q.z - p.z); while (left < L) { drops.push([p.x + (q.x - p.x) * left / L, p.z + (q.z - p.z) * left / L]); left += 9; } left -= L; }
    m.prop(p => drops.forEach(([x, z], i) => pool(p, x - go.x, z - go.z, .9 + (i % 3) * .2)), go.x, 0, go.z, { shadow: false }); mt.remove();
    // Ông Tuyết chỉ còn cái đầu trên vũng nước
    const sx = dx, sz = dz - 1.6, nuoc = m.prop(p => pool(p, 0, 0, 2.3), sx, 0, sz, { shadow: false }), dong = m.prop(lump, sx, 0, sz, { shadow: false }), mat = m.prop(p => face(p), sx, .15, sz, { shadow: false }), nang = m.prop(sun, dx + 5.5, 11, dz - 15, { shadow: false }), lac = tt => { mat.g.rotation.z = sin(tt * 3) * .09; }; C.W.ticks.add(lac); m.clean(() => C.W.ticks.delete(lac)); mat.g.scale.setScalar(.9);
    const [c, d] = pick(BOX[lv]), tot = c + d; await m.ride('kem', { say: T.xe }); m.carry({ build: carton }); await m.go(go, { say: T.mau, icon: '🏖️', r: 5.5 }); m.unride();

    // ---- 4. GIAO HỘP KEM: tìm bạn cầm vừa đúng số tiền
    {
      const good = pick(sets(tot, 4).filter(l => l.length > 1)), bad = G.shuffle([tot - 1, tot + 1, tot + 2, tot - 2]).filter(n => n > 1).slice(0, 2).map(n => pick(sets(n, 4).filter(l => l.length > 1 || n < 2).concat(n === 2 ? [[2]] : []))), pal = [LOOK.tho, LOOK.voi, LOOK.vit].map((l, i) => guest(l, dx - 6 + i * 6, dz + 4));
      m.carry({ build: carton, html: mix([[c, DAU], [d, CHOCO]], L1) });
      await m.choose({ key: `dung-tien-${c}-${d}`, label: `${c} + ${d}, trả ${tot} đồng`, skill: 'toan.tien', at: { x: dx, z: dz + 10.6 }, gap: 6.6, shot: { y: 3.3, dist: 19.5 }, options: G.shuffle([good, ...bad]).map((l, i) => ({ ok: add(l) === tot, l, g: pal[i], build: stand(pal[i]), y: 4.3, html: coins(l) })),
        ask: [S.hop(c, d), T.ai], explain: o => [S.co(add(o.l)), S.on(Math.max(c, d), Math.min(c, d))], brief: o => [S.co(add(o.l)), S.sum(c, d)], after: async o => { m.carry(null); o.g.anim = 'cheer'; m.hop = m.prop(carton, o.g.g.position.x + 1.7, 0, o.g.g.position.z + .6, { s: .8 }); await m.say(S.why(c, d)); } });
      pal.forEach((g, i) => { g.at = null; g.x = g.g.position.x; g.z = g.g.position.z; g.anim = 'idle'; quiet(g.go(dx + [-11.8, 11.6, -9.6][i], dz + [3.4, 5, .8][i], 1500)); });
      m.pals = pal;
    }
    C.pal.spot = { x: sx + 4, z: sz + 1.3 }; await m.go({ x: sx + .4, z: sz + 2.6 }, { say: T.vet, icon: '❗', r: 2.2 });
    await scene({ x: sx, z: sz, y: 1.2, dist: 9, pitch: .3 }, async () => { C.pal.spot = { x: sx + 4, z: sz + 1.3 }; quiet(m.walk(sx + 2.6, sz + .5).then(() => { C.player.yaw = -1.9; })); await m.say(T.cuu, 'khach'); }); m.hop.remove();

    // ---- 5. MUA Ô (mức 2, 3): còn thiếu mấy đồng
    const moO = async () => { const o = m.prop(umbrella, sx - 2, 9, sz - .7, { s: 1.12 }); G.sfx('star'); await o.move(sx - 2, 0, sz - .7, 700); m.o = o; };
    if (L1) await moO();
    else {
      const [co, gia] = pick(DU[lv]), h = add(co), miss = gia - h, opt = [miss, ...G.shuffle([miss - 1, miss + 1, miss + 2]).filter(n => n > 0).slice(0, 2)], one = n => pick(sets(n, Math.max(2, sets(n, 9).reduce((x, l) => Math.min(x, l.length), 9))));
      const lb = m.label(`<div class="CT-c item">${row(`<span style="font-size:60px">☂️</span><span style="font-size:58px">${gia}</span>`, 8)}${row(co.map(v => xu(v, 56)).join('') + '<span style="font-size:44px">+ ?</span>', 6)}</div>`, { x: sx, y: 3, z: sz }, { far: 300, ref: 21, max: 1 });
      await m.choose({ key: `o-${h}-${gia}`, label: `${h} + ? = ${gia}`, skill: 'toan.tien', at: { x: dx, z: dz + 10.6 }, gap: 6.4, shot: { y: 2.4, z: dz + 9, dist: 20, pitch: .5 }, options: opt.map(n => ({ ok: n === miss, n, y: .9, html: coins(one(n)) })), ask: [S.gia(gia), S.da(co)], explain: o => [S.chon(o.n), S.sum(h, o.n), S.oCan(gia)], brief: () => S.sum(h, miss), after: async () => { lb.remove(); await Promise.all([moO(), m.say(S.why(h, miss))]); } });
    }

    // ---- 6. ĐẮP KEM: lấy đủ số viên cho cả người
    const V = pick(BODY[lv]), [hd, bg, ch] = L1 ? [0, ...V] : lv === 2 ? V : [V[0], V[0] + V[1], V[2]], n = hd + bg + ch; let ic = 0;
    const hinh = m.label(`<div class="CT-c item" style="background:#d8f1ff">${man(hd, lv === 3 ? '?' : bg, ch)}</div>`, { x: sx + 3.9, y: .3, z: sz }, { far: 300, ref: 21, max: 1 });
    const em = [bg, ch].sort((x, y) => y - x);
    await m.count({ key: `dap-${hd}-${bg}-${ch}`, label: (hd ? [hd, bg, ch] : [bg, ch]).join(' + '), at: 'beach', n, item: { icon: vien(DAU, 34), build: p => { p.disc(0, 0, .95, '#e4f7ff', .08, { seg: 16 }); scoop(p, 0, .08, 0, .8, ALL[ic++ % 4]); } },
      ask: [L1 ? S.than2(bg, ch) : lv === 2 ? S.than(hd, bg, ch) : S.than3(V[0], V[1], ch), T.dap], explain: g => [S.lay(g), ...(lv === 3 ? [S.bung(V[0], V[1])] : []), L1 ? S.on(...em) : S.ba(hd, bg, ch)], brief: () => (L1 ? S.sum(...em) : S.ba(hd, bg, ch)), after: () => m.say(L1 ? S.why(...em) : S.ba(hd, bg, ch)) });
    hinh.remove();

    // ---- Ông Tuyết mọc lại, đủ mọi vị kem
    const khan = []; const cao = { a: 0, b: 2.35, h: 3.95 };
    await scene({ x: sx, z: sz + .4, y: 2.9, dist: 13, pitch: .2 }, async () => {
      quiet(m.walk(sx + 4, sz + 2.6)); quiet(m.o.move(sx - 5.2, 0, sz + .6, 700, 1)); dong.remove(); nuoc.g.scale.setScalar(.8); const c1 = m.prop(bigBall(1.5, 0), sx, 7, sz, { sr: 1.6 }), c2 = m.prop(bigBall(1.08, 1), sx, 9, sz, { shadow: false }); quiet(mat.move(sx, 6.6, sz, 500)); await c1.move(sx, cao.a, sz, 500); G.sfx('pop'); await c2.move(sx, cao.b, sz, 450); G.sfx('pop'); await mat.move(sx, cao.h, sz, 400); G.sfx('star'); khan.push(m.prop(scarf, sx, cao.h + .15, sz, { shadow: false })); await m.say(T.vi, 'khach');
    });
    await m.go({ x: sx, z: sz + 3 }, { say: T.om, icon: '🤗', r: 1.7 });
    m.freeze(true); C.pal.spot = { x: sx + 4.4, z: sz + 2.2 }; quiet(m.walk(sx + 2.5, sz + 1.7).then(() => { C.player.yaw = -2; })); m.shot({ x: sx + .6, z: sz + .5, y: 4.6, yaw: 0, dist: 17, pitch: .1 }); quiet(m.play('cheer', 900));
    await m.tween(900, u => { mat.g.rotation.x = -.5 * u; }); C.W.ticks.delete(lac); const hx = m.say(T.xi, 'khach'); quiet(hx); G.sfx('win'); m.tween(250, u => { mat.g.rotation.x = -.5 + u * .9; }).then(() => m.tween(500, u => { mat.g.rotation.x = .4 * (1 - u); })).catch(() => { });
    // tuyết rơi khắp bãi biển, ông mặt trời quàng khăn
    m.prop(p => p.part(0, 0, 0, q => { for (let i = 0; i < 110; i++) { const x = (i * 7.31) % 30 - 15, y = (i * 3.77) % 13, z = (i * 5.13) % 20 - 12, r = .09 + (i % 4) * .035; for (const o of [0, 13]) q.ball(x, y + o, z, r, '#ffffff', { seg: 5, flat: 1 }); } }, (g, tt) => { g.position.y = -(tt * 2.4 % 13); g.position.x = sin(tt * .8) * .5; }), dx, 0, dz + 4, { shadow: false });
    const trang = m.prop(p => { for (let i = 0; i < 22; i++) p.disc(i * .618 % 1 * 26 - 13, i * .755 % 1 * 17 - 3, .9 + (i % 4) * .4, '#ffffff', .05 + i * .002, { seg: 14 }); }, dx, 0, dz, { shadow: false }); trang.g.scale.setScalar(.01); quiet(m.tween(1400, u => { trang.g.scale.set(Math.max(.01, u), 1, Math.max(.01, u)); })); await hx;
    const kc = m.prop(p => { p.ring(0, -1.75, 0, 1.7, .5, '#e23b6d', { rx: PI / 2, seg: 20 }); p.box(.9, -4, 1.7, .9, 2.2, .3, '#e23b6d'); p.box(.9, -3.6, 1.72, .94, .35, .34, '#ffffff'); p.ball(0, 2.2, 0, 1.35, '#4a9cf0', { seg: 14, sy: .75 }); p.ball(0, 3.35, 0, .45, '#ffffff', { seg: 9 }); }, dx + 5.5, 11, dz - 15, { shadow: false });
    const run = tt => { nang.g.position.x = dx + 5.5 + sin(tt * 34) * .11; kc.g.position.x = nang.g.position.x; }; C.W.ticks.add(run); m.clean(() => C.W.ticks.delete(run)); (m.pals || []).forEach(g => { g.anim = 'cheer'; }); quiet(m.play('cheer', 2600)); G.burst(innerWidth / 2, innerHeight * .4); await m.say(T.tuyet);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = new Set(Object.values(T)), p = (...l) => l.forEach(x => o.add(x)), big = (a, b) => [Math.max(a, b), Math.min(a, b)];
    for (const lv of [1, 2, 3]) for (const [a, k] of ORDER[lv]) { const b = lv === 3 ? a + k : k, t = a + b; if (lv === 3) p(S.goi3(a, k), S.vani(a, k), S.hon(a, k), S.on(a, k)); else p(S.goi(a, b)); p(S.can(a, b), S.why(...big(a, b)), S.tra(t), S.du(t)); }
    for (const a of range(0, 7)) for (const b of range(0, 7)) if (a + b <= 10) p(S.xuc(a, b));
    for (const n of range(0, 20)) p(S.bo(n), S.boNhieu(n)); for (const k of range(2, 4)) p(S.xu(k)); for (const k of range(1, 9)) p(S.dungXu(k));
    for (const lv of [1, 2]) for (const n of new Set(GUESTS[lv].flat())) { p(S.khach(n)); for (const v of pairs(n)) p(S.ly(...v), S.on(...v), S.sum(...v)); }
    for (const n of new Set(GUESTS[3].flat())) { p(S.khach(n)); for (const v of trios(n)) p(S.ly3(...v), S.ba(...v), S.sum(v[0], v[1]), S.on(v[0] + v[1], v[2])); }
    for (const lv of [1, 2, 3]) for (const [a, b] of BOX[lv]) { p(S.hop(a, b), S.on(...big(a, b)), S.sum(a, b), S.why(a, b)); for (const k of range(-2, 2)) p(S.co(a + b + k)); }
    for (const lv of [2, 3]) for (const [l, g] of DU[lv]) { const h = add(l), s = g - h; p(S.gia(g), S.oCan(g), S.da(l), S.why(h, s)); for (const n of range(Math.max(1, s - 1), s + 2)) p(S.chon(n), S.sum(h, n)); }
    for (const [b, c] of BODY[1]) p(S.than2(b, c), S.on(...big(b, c)), S.sum(...big(b, c)), S.why(...big(b, c))); for (const v of BODY[2]) p(S.than(...v), S.ba(...v)); for (const [h, d, c] of BODY[3]) p(S.than3(h, d, c), S.bung(h, d), S.ba(h, h + d, c));
    for (const g of range(1, 14)) p(S.lay(g)); return [...o];
  };

  Object.assign(G.learn.SKILLS, { 'toan.cong': G.learn.SKILLS['toan.cong'] || 'Phép cộng' });
  C.mission({ id: 'tiemkem2', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Vị khách cứ lùn dần', icon: '🍨', giver: 'nicecream', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, hôm nay nắng to, kem dễ chảy lắm!`, 'Con làm chủ quầy kem giúp chú nhé?'], end, steps, lines });
})();


// Nhiệm vụ "Kỹ sư âm thanh và tiếng khò khò": có tiếng trầm bí ẩn làm cả nhà hát rung lên. Bé chỉnh nhạc cụ, lần theo tiếng to dần, gặp Hà Mã ngáy khò và mời bạn về hát giọng trầm
(function () {
  const C = G.CITY, P = C.player, N = G.NUM, PI = Math.PI, K = '#2b2140', GOLD = '#ffcf40', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (l, n) => G.shuffle([...l]).slice(0, n), one = l => some(l, 1)[0], sin = Math.sin;

  // ---------- âm thanh tự tạo: ống dài hơn thì nốt trầm hơn, gõ mạnh hơn thì to hơn
  const note = (...a) => { if (!G.isSpeaking()) G.BK.note(...a); };
  const NOTE = [0, 784, 659, 523, 440, 349, 262], toot = k => { note(NOTE[k], .75, 'triangle', .32); note(NOTE[k] * 2, .5, 'sine', .08); }, ting = k => { note(NOTE[k], 1, 'sine', .32); note(NOTE[k] * 3, .25, 'sine', .08); };
  const boom = v => { note(210, .45, 'sine', v, 85); note(420, .09, 'triangle', v * .5, 160); }, snore = v => note(150, 1, 'sawtooth', v * .4, 95), chip = v => note(1250, .3, 'sine', v, 1700);
  const LOW = v => { note(150, .8, 'triangle', v, 130); note(75, .8, 'sine', v); }, HIGH = v => { note(1320, .6, 'sine', v); note(2640, .3, 'sine', v * .3); };

  // ---------- lời
  const L = {
    hear: 'Khò… khò… Con chạy tới sân khấu nghe thử nhé!', shake: 'Tiếng gì trầm thế? Cả sân khấu rung lên kìa!', job: 'Mình chỉnh nhạc cụ, rồi đi tìm tiếng lạ nhé.',
    rung: 'Vật nào đang rung là đang kêu.', rungAsk: 'Con nhặt hết các nhạc cụ đang rung nhé.', rungNo: 'Con tìm cái đang lắc qua lắc lại nhé.', rungOk: 'Vật rung thì phát ra âm thanh.', stage: 'Mình đặt lên sân khấu nào!',
    d1: 'Bạn ấy đang ngủ. Con gõ trống thật nhỏ để gọi êm thôi nhé.', d3: 'Bạn ấy ngủ say quá. Con gõ trống thật to nhé.', dStar: 'Con thử trống nhé. Gõ sao cho kẹo nhảy tới đúng ngôi sao.', dTry: 'Con đi vào từng cái dùi để thử nhé.',
    weak: 'Con gõ còn nhẹ, nên mặt trống rung ít.', strong: 'Con gõ hơi mạnh, nên mặt trống rung nhiều.', none: 'Con chưa gõ trống. Con đi vào một cái dùi nhé.', hard: 'Gõ mạnh thì rung nhiều, tiếng to.', soft: 'Gõ nhẹ thì rung ít, tiếng nhỏ.', upto: 'Kẹo phải nhảy tới đúng ngôi sao.',
    again: 'Khò… khò… Tiếng lạ lại kêu rồi!', horn: 'Con cầm cái loa nghe khổng lồ này nhé.', far2: 'Góc nào nghe tiếng khò to nhất?', far3: 'Tiếng khò là tiếng trầm. Góc nào nghe trầm và to nhất?', near: 'Nghe càng to là mình càng gần.', farther: 'Nghe nhỏ là mình còn ở xa.', most: 'Con tìm góc có nhiều vạch nhất nhé.', both: 'Mình cần tiếng vừa trầm vừa to.', go: 'Đúng hướng rồi! Con nghe tiếng to dần lên nhé.',
    cue: 'Hình gấu là tiếng trầm. Hình chim là tiếng cao.', tn: 'Góc này nghe tiếng trầm, nhưng nhỏ.', ct: 'Góc này nghe tiếng to, nhưng cao như chim.',
    found: 'Ơ kìa! Một bạn Hà Mã đang ngáy khò khò!', w1: 'Oáp! Tớ là Hà Mã. Tớ đợi xin hát nên ngủ quên.', w3: 'Giọng tớ trầm quá, chắc không ai thích đâu.', w4: 'Nhà hát đang thiếu giọng trầm đấy! Về hát với cô nhé!',
    gong: 'Tiếng ngáy làm cái chiêng rung và kêu hoài. Làm sao cho chiêng im?', hold: 'Giữ tay vào thì chiêng hết rung, nên hết kêu.', quiet: 'Hết rung thì hết kêu.', gAgain: 'Gõ nữa thì chiêng lại rung thêm.', gAway: 'Mình đi xa thì chiêng vẫn rung, vẫn kêu.', gBrief: 'Muốn hết kêu thì phải làm cho hết rung.',
    beat: 'Bạn ấy chỉ thức dậy khi nghe đúng nhịp này. Con nghe nhé.', turn: 'Bây giờ con gõ lại giống như vậy.', bT: 'Chỗ sáng này phải gõ to.', bN: 'Chỗ sáng này phải gõ nhỏ.', bMiss: 'Con gõ chưa đủ bốn tiếng.',
    back: 'Mình lái xe về nhà hát nào!', ring: 'Con lái qua các vòng vàng nhé.', park: 'Tới rồi! Con đi bộ vào sân nhé.',
    s1: 'Con đưa tiếng trầm về với Hà Mã, tiếng cao về với Chuột.', toLow: 'Con vừa đưa về đội trầm.', toHigh: 'Con vừa đưa về đội cao.', s1ok: 'Hai đội đủ rồi! Cả trầm cả cao đều hay.',
    s2: 'Nhạc cụ này phải gõ, gảy, hay thổi thì mới kêu?', s2ok: 'Cách nào cũng làm cho một thứ rung lên.', go_: 'Chỗ này dành cho nhạc cụ phải gõ.', gay: 'Chỗ này dành cho nhạc cụ phải gảy.', thoi: 'Chỗ này dành cho nhạc cụ phải thổi.',
    s3: 'Tiếng này trầm hay cao, to hay nhỏ? Con đưa về đúng chỗ nhé.', big: 'Nhạc cụ lớn thì tiếng trầm.', small: 'Nhạc cụ bé thì tiếng cao.', s3ok: 'Tiếng to chưa chắc đã cao đâu con.',
    oUp: 'Con đi từ ống trầm nhất tới ống cao nhất nhé.', oDown: 'Con đi từ ống cao nhất tới ống trầm nhất nhé.', gUp: 'Con gõ cốc từ tiếng trầm nhất tới cao nhất nhé.', gDown: 'Con gõ cốc từ tiếng cao nhất tới trầm nhất nhé.', gHint: 'Cốc nhiều nước rung chậm hơn, nên tiếng trầm hơn.', gHint2: 'Cốc ít nước rung nhanh hơn, nên tiếng cao hơn.',
    pLong: 'Ống dài thì tiếng trầm.', pShort: 'Ống ngắn thì tiếng cao.', stillLong: 'Còn ống dài hơn ống này nữa con.', stillShort: 'Còn ống ngắn hơn ống này nữa con.', stillMore: 'Còn cốc nhiều nước hơn cốc này nữa con.', stillLess: 'Còn cốc ít nước hơn cốc này nữa con.', oOk: 'Nghe như một cầu thang âm thanh!',
    pH: 'Hà Mã muốn ống sáo có tiếng trầm nhất. Con chỉnh ống nhé.', pM: 'Bạn Chuột muốn ống sáo có tiếng cao nhất. Con chỉnh ống nhé.', notLow: 'Ống này chưa phải trầm nhất. Con làm dài thêm nữa nhé.', notHigh: 'Ống này chưa phải cao nhất. Con làm ngắn thêm nữa nhé.',
    pSame: 'Con chỉnh ống xanh cho kêu giống hệt ống vàng nhé.', tooHigh: 'Ống xanh đang ngắn hơn, nên tiếng cao hơn ống vàng.', tooLow: 'Ống xanh đang dài hơn, nên tiếng trầm hơn ống vàng.',
    same0: 'Hai ống đang kêu giống nhau. Mỗi đốt là một bậc tiếng.', upTwo: 'Con chỉnh ống xanh kêu cao hơn hai bậc nhé.', downTwo: 'Con chỉnh ống xanh kêu trầm hơn hai bậc nhé.', noChange: 'Ống xanh vẫn giống ống vàng, chưa đổi bậc nào.', wrongUp: 'Con làm ống dài ra, nên tiếng lại trầm xuống.', wrongDown: 'Con làm ống ngắn lại, nên tiếng lại cao lên.', few: 'Đúng hướng rồi, nhưng mới đổi một bậc.', many: 'Đúng hướng rồi, nhưng đổi nhiều hơn hai bậc.', upHow: 'Muốn cao hơn hai bậc thì bớt đi hai đốt.', downHow: 'Muốn trầm hơn hai bậc thì thêm vào hai đốt.', pOk: 'Ống sáo kêu hay quá!',
    c3: 'Khán giả ngồi xa nghe nhỏ quá.', c3b: 'Con nhặt ba cách làm cho nghe to hơn nhé.', c3ok: 'Bây giờ ai cũng nghe rõ rồi!',
    f1: 'Khán giả tới rồi! Buổi diễn bắt đầu!', f2: 'Bùm bum! Bùm bum! Ồ ô ồ!', f3: 'Nghe kìa! Giọng trầm làm kẹo nhảy tưng tưng!', f4: 'Từ nay Hà Mã là ca sĩ của nhà hát mình!', f5: 'Khi nghe nhạc, con nhớ để vừa đủ nghe cho tai khỏe nhé.',
  };
  const bars1 = n => `Góc này chỉ nghe ${N[n]} vạch thôi.`;
  // nhạc cụ 3D
  const INS = {
    drum: { t: 'Cái trống', snd: () => boom(.4), art: p => { p.cyl(0, 0, 0, .95, 1.15, '#ff5d5d', { seg: 16 }); for (const y of [0, 1.05]) p.cyl(0, y, 0, 1.02, .16, GOLD, { seg: 16 }); p.cyl(0, 1.2, 0, .9, .06, '#fffaf0', { seg: 16, flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * .3, 1.38, .1, .06, 1, '#c98a4b', { seg: 6, rz: s * 1.1 }); p.ball(s * .3, 1.4, .1, .14, '#fff3df', { seg: 7 }); } } },
    bell: { t: 'Cái chuông', snd: () => HIGH(.25), art: p => { p.cyl(0, .35, 0, 1, .22, '#ffb52e', { seg: 16 }); p.cyl(0, .5, 0, .85, 1.1, GOLD, { r2: .45, seg: 16 }); p.ball(0, 1.6, 0, .46, GOLD, { seg: 12, sy: .7 }); p.ring(0, 2.05, 0, .2, .07, '#ff9f43', { seg: 10 }); p.ball(0, .26, 0, .26, '#ff7a6b', { seg: 9 }); } },
    guitar: { t: 'Cây đàn', snd: () => note(330, .9, 'triangle', .35), art: p => { p.ball(0, .85, 0, .85, '#ffb347', { seg: 14, sz: .3 }); p.ball(0, 1.65, 0, .62, '#ffb347', { seg: 12, sz: .4 }); p.cyl(0, 1.05, .2, .27, .1, K, { seg: 12, rx: PI / 2 }); p.box(0, 1.7, .12, .24, 1.6, .16, '#8a5a34'); p.soft(0, 3.2, .1, .5, .5, .2, '#ff7a6b', { b: .08 }); for (const s of [-1, 0, 1]) p.box(s * .07, .5, .32, .025, 2.7, .02, '#fffbe8', { flat: 1 }); p.box(0, .42, .28, .5, .1, .1, '#8a5a34'); } },
    gong: { t: 'Cái chiêng', snd: () => LOW(.35), art: p => { for (const s of [-1, 1]) { p.cyl(s * 1.1, 0, 0, .11, 2.4, '#c9603f', { seg: 8 }); p.soft(s * 1.1, 0, 0, .4, .16, 1, '#8f4e2b', { b: .06 }); } p.box(0, 2.35, 0, 2.7, .18, .2, '#c9603f'); for (const s of [-1, 1]) p.box(s * .4, 2, 0, .04, .4, .04, K); p.cyl(0, 1.2, -.08, .85, .16, '#e8a92e', { seg: 20, rx: PI / 2 }); p.cyl(0, 1.2, .05, .62, .08, GOLD, { seg: 18, rx: PI / 2 }); p.ball(0, 1.2, .14, .2, '#fff0b0', { seg: 9, sz: .6 }); } },
    xylo: { t: 'Đàn gõ', snd: () => { ting(3); setTimeout(() => ting(1), 160); }, art: p => { for (const s of [-1, 1]) p.box(0, .5, s * .4, 2.5, .14, .12, '#8a5a34', { ry: s * .12 }); for (const x of [-1, 1]) for (const s of [-1, 1]) p.cyl(x, 0, s * .4, .08, .55, '#8a5a34', { seg: 6 }); ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0'].forEach((c, i) => p.soft(-1.05 + i * .42, .64, 0, .34, .14, 1.7 - i * .17, c, { b: .05 })); p.cyl(.2, .95, .1, .05, 1.1, '#fff3df', { seg: 6, rz: 1.2 }); p.ball(.2, .98, .1, .15, '#ff7a6b', { seg: 8 }); } },
    pan: { t: 'Chùm sáo', snd: () => { toot(4); setTimeout(() => toot(2), 170); }, art: p => { for (let i = 0; i < 5; i++) { const h = 2.3 - i * .32; p.cyl(-.8 + i * .4, 2.35 - h, 0, .2, h, ['#5ecb6b', '#7ad67f'][i % 2], { seg: 10 }); p.cyl(-.8 + i * .4, 2.32, 0, .15, .05, K, { seg: 10, flat: 1 }); } p.box(0, 1.6, .02, 2.05, .2, .46, '#ff7a6b'); } },
  };
  const still = k => `${INS[k].t} đứng yên, nên không kêu.`, moves = k => `${INS[k].t} đang rung và kêu.`;
  // k: tên, live: hàm trả độ rung 0..1
  const ins = (k, live) => p => p.part(0, 0, 0, q => INS[k].art(q), live ? (g, t) => { const v = live(); g.position.x = sin(t * 38) * .13 * v; g.rotation.z = sin(t * 31) * .06 * v; } : null);
  // hình trên thẻ
  const svg = (a, w = 132) => `<svg viewBox="0 0 100 100" style="width:${w}px;height:${w}px">${a}</svg>`;
  const HIPPO = `<ellipse cx="26" cy="22" rx="9" ry="9" fill="#9a8fd0" ${S}/><ellipse cx="74" cy="22" rx="9" ry="9" fill="#9a8fd0" ${S}/><ellipse cx="50" cy="42" rx="32" ry="28" fill="#a99ee0" ${S}/><ellipse cx="50" cy="66" rx="38" ry="24" fill="#c3b8f0" ${S}/><circle cx="38" cy="36" r="5" fill="${K}"/><circle cx="62" cy="36" r="5" fill="${K}"/><circle cx="38" cy="58" r="4" fill="${K}"/><circle cx="62" cy="58" r="4" fill="${K}"/><path d="M28 72q22 14 44 0" fill="none" ${S}/>`;
  const MOUSE = `<circle cx="24" cy="30" r="19" fill="#c9c4d4" ${S}/><circle cx="76" cy="30" r="19" fill="#c9c4d4" ${S}/><circle cx="24" cy="30" r="10" fill="#ffb3c4"/><circle cx="76" cy="30" r="10" fill="#ffb3c4"/><ellipse cx="50" cy="58" rx="30" ry="28" fill="#dcd8e6" ${S}/><circle cx="39" cy="52" r="5" fill="${K}"/><circle cx="61" cy="52" r="5" fill="${K}"/><circle cx="50" cy="68" r="6" fill="#ff7fa0"/><path d="M42 76q8 7 16 0" fill="none" ${S}/>`;
  const DRUM = `<path d="M16 38v34q34 20 68 0V38" fill="#ff5d5d" ${S}/><path d="M18 48l16 26 16-24 16 24 16-26" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="50" cy="38" rx="34" ry="13" fill="#fffaf0" ${S}/>`, BELL = `<path d="M50 18q24 0 24 34v14l10 12H16l10-12V52q0-34 24-34Z" fill="${GOLD}" ${S}/><circle cx="50" cy="85" r="8" fill="#ff9f43" ${S}/><circle cx="50" cy="13" r="6" fill="#ff9f43" ${S}/>`;
  const GONG = `<path d="M12 94V8h76v86M4 94h18M78 94h18" fill="none" ${S}/><path d="M34 8v18M66 8v18" ${S}/><circle cx="50" cy="52" r="30" fill="#e8a92e" ${S}/><circle cx="50" cy="52" r="10" fill="#fff0b0" ${S}/>`, TRI = `<path d="M36 44L18 82H82L50 16L46 25" fill="none" stroke="${K}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 44L18 82H82L50 16L46 25" fill="none" stroke="#9fc3dc" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 14V2" ${S}/>`;
  const mal = (hard, x = 78, y = 26) => `<g transform="rotate(${hard ? -48 : -8} ${x} ${y})"><path d="M${x - 26} ${y}h26" stroke="${K}" stroke-width="8" stroke-linecap="round"/><circle cx="${x - 28}" cy="${y}" r="${hard ? 12 : 7}" fill="#ff8fab" ${S}/></g>`, hit = hard => (hard ? '<path d="M22 14l-9-10M36 9l-2-9M10 28L0 24" stroke="#e2403a" stroke-width="6" stroke-linecap="round"/>' : '<path d="M22 16l-5-6" stroke="#e2403a" stroke-width="5" stroke-linecap="round"/>');
  const PIPE = k => { const h = 20 + k * 12; return `<rect x="36" y="${96 - h}" width="28" height="${h}" rx="6" fill="#6fd07a" ${S}/><ellipse cx="50" cy="${98 - h}" rx="14" ry="5" fill="${K}"/>${Array.from({ length: k - 1 }, (_, i) => `<path d="M36 ${88 - i * 13}h28" ${S}/>`).join('')}`; };
  const GLASS = k => `<path d="M24 ${88 - k * 17}h52L70 92H30z" fill="#4db8f0"/><path d="M18 10L28 94h44L82 10" fill="none" ${S}/>`;
  const bars = (n, of = 4) => `<span class="TD-b">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}" style="height:${20 + i * 13}px"></i>`).join('')}</span>`;
  const card = (html, txt, cls = '') => G.el('div', 'CT-c TD-c ' + cls, html + (txt ? `<small>${txt}</small>` : ''));
  const CSS = `.TD-b{display:inline-flex;align-items:flex-end;gap:5px}.TD-b i{width:17px;border-radius:6px;background:#e4dccd;border:3px solid ${K};box-sizing:border-box}.TD-b i.on{background:#ff7a2f}
.CT-lab .TD-c small{font-size:32px;line-height:1.1}.CT-lab .TD-s small{font-size:27px}.CT-lab .TD-s svg{width:84px;height:84px}.TD-row{display:flex;align-items:center;gap:14px;font-size:62px;line-height:1}.TD-row svg{width:96px!important;height:96px!important}.TD-hi{background:#ffe98a!important}
.TD-beat{display:flex;gap:14px;background:#fffaf0;border:6px solid ${K};border-radius:34px;padding:12px 22px;box-shadow:0 8px 0 ${K};align-items:center;font-size:56px}.TD-beat span{width:92px;height:92px;border-radius:24px;border:5px dashed #b9accf;box-sizing:border-box;display:flex;align-items:center;justify-content:center}.TD-beat span.lit{background:#ffe680;border:5px solid #ffb800}.TD-beat b{border-radius:50%;border:6px solid ${K};display:block;box-sizing:border-box}.TD-beat .T{width:74px;height:74px;background:#ff5d5d}.TD-beat .N{width:34px;height:34px;background:#5db8ff}.TD-beat+.TD-beat{margin-top:10px}
.TD-pad{display:flex;flex-direction:column;align-items:center}.TD-pad small{font-size:30px!important;line-height:1}`;
  const css = () => { if (!document.getElementById('td-css')) { const s = document.createElement('style'); s.id = 'td-css'; s.textContent = CSS; document.head.appendChild(s); } };
  // chiếu sáng từng thẻ từ trái sang phải khi đọc
  const each = async (list, f) => { for (const o of [...list].sort((a, b) => a.dom.getBoundingClientRect().left - b.dom.getBoundingClientRect().left)) { o.dom.classList.add('TD-hi'); try { await f(o); } finally { o.dom.classList.remove('TD-hi'); } } };

  // ---------- Hà Mã: ngủ và thức
  const HC = '#9a8fd0', HL = '#c3b8f0';
  const head = (q, y, z, sleep) => {
    q.ball(0, y, z, .86, HC, { seg: 16, sy: .95 }); q.ball(0, y - .28, z + .62, .78, HL, { seg: 16, sy: .72, sz: .82 });
    for (const s of [-1, 1]) {
      q.ball(s * .6, y + .72, z - .1, .24, HC, { seg: 9 }); q.ball(s * .6, y + .72, z + .04, .14, '#ffb3c4', { seg: 8 }); q.ball(s * .27, y + .06, z + 1.2, .1, K, { seg: 7 });
      if (sleep) q.box(s * .36, y + .3, z + .76, .34, .06, .06, K, { rz: s * .15 }); else { q.ball(s * .34, y + .36, z + .68, .15, K, { seg: 9 }); q.ball(s * .34 + .05, y + .42, z + .8, .05, '#fff', { seg: 6 }); }
      q.ball(s * .62, y - .1, z + .85, .14, '#ff9fb2', { seg: 7, sz: .5 }); if (!sleep) q.soft(s * .22, y - .78, z + 1.02, .2, .22, .12, '#fffdf4', { b: .05 });
    }
    if (!sleep) q.ball(0, y - .6, z + 1.02, .34, '#a8434f', { seg: 10, sy: .42, sz: .6 });
  };
  const asleep = p => {
    p.soft(0, 0, .2, 3.3, .3, 4.6, '#ff9cc4', { b: .12 }); p.soft(0, .28, 1.7, 2.5, .42, 1.4, '#fffaf0', { b: .18 });
    p.part(0, .3, 0, q => { q.ball(0, .95, -.5, 1.3, HC, { seg: 16, sz: 1.15, sy: .85 }); q.ball(0, .95, -.5, 1.32, '#6cc4f5', { seg: 16, sz: 1, sy: .82 }); for (const s of [-1, 1]) q.ball(s * .95, .35, .9, .32, HC, { seg: 8, sz: 1.5 }); }, (g, t) => { g.scale.set(1 + sin(t * 2.4) * .04, 1 + sin(t * 2.4) * .1, 1); });
    p.part(0, .75, 1.1, q => { head(q, .55, .2, true); q.cone(.1, 1.2, 0, .55, 1.2, '#ff7a6b', { seg: 12, rz: -.5 }); q.ball(.75, 2.2, 0, .2, '#fffaf0', { seg: 8 }); }, (g, t) => { g.position.y = .75 + sin(t * 2.4) * .08; g.rotation.x = -Math.max(0, sin(t * 2.4)) * .1; });
  };
  const awake = p => p.part(0, 0, 0, q => {
    for (const s of [-1, 1]) { q.cyl(s * .5, 0, 0, .38, .6, HC, { seg: 10 }); q.ball(s * .5, .12, .22, .36, '#7f74b8', { seg: 9, sy: .5 }); q.ball(s * 1.12, 1.45, .3, .3, HC, { seg: 9, sy: 1.5, rz: s * .5 }); }
    q.ball(0, 1.35, 0, 1.15, HC, { seg: 16 }); q.ball(0, 1.25, .42, .9, HL, { seg: 14, sz: .85 }); head(q, 2.75, .1, false);
    for (const s of [-1, 1]) q.cone(s * .24, 2.02, 1.02, .24, .42, '#f2384f', { seg: 8, rz: s * PI / 2 }); q.ball(0, 2.02, 1.06, .13, GOLD, { seg: 8 }); q.cyl(.2, 3.5, 0, .42, .55, K, { seg: 12, rz: -.12 }); q.cyl(.2, 3.5, 0, .7, .08, K, { seg: 14, rz: -.12 }); q.cyl(.2, 3.56, 0, .44, .14, '#f2384f', { seg: 12, rz: -.12 });
  }, (g, t) => { g.scale.y = 1 + sin(t * 3) * .025; g.rotation.z = sin(t * 1.6) * .04; });
  // Hà Mã ở lại sân khấu sau buổi diễn (phần thưởng nhìn thấy trong phố)
  let stay = null; const unstay = () => { if (stay) { C.scene.remove(stay.g); C.W.ticks.delete(stay.k); stay = null; } };
  const keep = () => { unstay(); const b = C.blocks.music, p = new C.Paint(); awake(p); const g = p.mesh(); g.position.set(b.x - 4, 1.4, b.z - 5.8); C.scene.add(g); const k = t => p.parts.forEach(a => a.tick(a.g, t)); C.W.ticks.add(k); stay = { g, k }; };

  // ---------- đi trong phố
  const along = (to, car) => { const pts = [{ x: P.x, z: P.z }, ...C.path(P.x, P.z, to.x, to.z, car).slice(1)], seg = pts.slice(1).map((b, i) => Math.hypot(b.x - pts[i].x, b.z - pts[i].z)), sum = seg.reduce((a, b) => a + b, 0); return u => { let d = u * sum; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const k = d / (seg[i] || 1); return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, z: pts[i].z + (pts[i + 1].z - pts[i].z) * k }; } d -= seg[i]; } return pts[pts.length - 1]; }; };
  const DEST = { post: -1, robot: 1, art: 1 }, HX = 8.4, HZ = 1.9;                                          // hướng rẽ từ nhà hát, chỗ Hà Mã nằm trong khu
  const horn = p => p.at(0, .1, 0, 0, q => { q.cyl(0, 0, 0, .16, .9, GOLD, { r2: .2, seg: 10, rz: -.9 }); q.cyl(.62, .45, 0, .2, .9, '#ff9f43', { r2: .85, seg: 14, rz: -.9 }); });

  // lần theo tiếng ngáy: tới góc nghe to nhất, rồi đi tới tận nơi, càng gần vạch càng cao, tiếng càng to
  const hunt = async (m, lv) => {
    const b = C.blocks.music, dest = one(Object.keys(DEST)), d = C.blocks[dest], w = DEST[dest], at = [{ x: b.x + w * 9, z: b.z + 9.5 }, { x: b.x - w * 9, z: b.z + 9.5 }, { x: b.x, z: b.z + 2.6 }];
    C.freeze(true); snore(.4); await m.nap(700); await m.say(L.again); m.carry({ build: horn }); m.shot({ x: b.x, z: b.z + 6.5, y: 2.4, yaw: 0, dist: 24, pitch: .5 }); await Promise.all([m.walk(b.x, b.z + 11), m.say(L.horn)]); C.freeze(false);
    const low = v => () => snore(v * .14), O = lv === 3
      ? [{ ok: true, h: '🐻', n: 4, s: low(4) }, { h: '🐻', n: 1, s: low(1), t: L.tn }, { h: '🐦', n: 4, s: () => chip(.4), t: L.ct }]
      : (lv === 1 ? [4, 1] : [4, 2, 1]).map((n, i) => ({ ok: !i, n, s: low(n), t: i ? bars1(n) : '' }));
    O.forEach((o, i) => { o.at = at[i]; o.dom = card(`<div class="TD-row">${o.h || '👂'}${bars(o.n)}</div>`, lv === 3 ? (o.h === '🐻' ? 'trầm' : 'cao') : ''); });
    await m.choose({
      key: 'huong-' + lv, label: lv === 3 ? 'Tìm nơi nghe tiếng trầm và to nhất' : 'Tìm nơi nghe tiếng to nhất', options: O,
      ask: async () => { await m.say(lv === 3 ? [L.cue, L.far3] : L.far2); await each(O.filter(o => o.dom.isConnected), async o => { o.s(); await m.nap(1000); }); },
      explain: o => m.say(lv === 3 ? [o.t, L.both] : [o.t, L.farther]), brief: o => m.say(lv === 3 ? [o.t, L.both] : [o.t, L.most]), after: L.near,
    });
    // cảnh ở nơi tới
    const z = m.prop(asleep, d.x + HX, 0, d.z + HZ, { ry: -.35, sr: 2.2 }), zz = m.label('<div class="CT-c bare">💤</div>', { x: d.x + HX + 1, y: 4.4, z: d.z + HZ }, { far: 60 });
    let v = 1; const goal = { x: d.x, z: d.z + 8 }, far0 = Math.hypot(P.x - goal.x, P.z - goal.z), mt = m.label(`<div class="CT-c item"><div class="TD-row">👂<span></span></div></div>`, () => ({ x: P.x, y: 5.6, z: P.z }), { far: 300, ref: 20, max: .9 }), sp = mt.el.querySelector('span'); sp.innerHTML = bars(1);
    let next = 0; const tick = t => { const k = Math.max(1, Math.min(4, 4 - Math.floor(Math.hypot(P.x - goal.x, P.z - goal.z) / far0 * 3.4))); if (k !== v) { v = k; sp.innerHTML = bars(k); } if (t > next) { next = t + 2.4; snore([0, .08, .2, .36, .56][v]); } }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
    await m.go(dest, { say: L.go, icon: '👂' }); C.W.ticks.delete(tick); mt.remove(); m.carry(null);
    C.freeze(true); m.shot({ x: d.x + HX - 2, z: d.z + 4, y: 1.8, yaw: 0, dist: 13, pitch: .32 }); snore(.5); await m.nap(900); await m.say(L.found); m.shot(null); C.freeze(false);
    return { dest, d, z, zz };
  };
  // Hà Mã thức dậy, kể chuyện, rồi chạy theo bé
  const wake = async (m, h) => {
    const { d } = h; C.freeze(true); h.z.remove(); h.zz.remove(); const q = m.prop(awake, d.x + HX - .6, 0, d.z + HZ + .8, { ry: -.3, sr: 1.5 }), x = d.x + HX - 5; m.shot({ x: d.x + HX - 2.5, z: d.z + 4, y: 2.2, yaw: 0, dist: 13, pitch: .28 }); G.sfx('pop');
    await Promise.all([m.walk(x, d.z + 5), m.tween(700, u => { q.g.position.y = .14 + sin(u * PI) * 1.6; })]); LOW(.4); await m.say([L.w1, L.w3], 'hama'); await m.say(L.w4); LOW(.4); await m.tween(700, u => { q.g.position.y = .14 + sin(u * PI) * 1.6; }); m.shot(null); C.freeze(false);
    q.park = null; let hop = 0; const tick = (t, dt = .016) => { if (q.off) return; const g = q.g.position, to = q.park || { x: P.x - sin(P.yaw) * 2 + Math.cos(P.yaw) * (P.car ? 4.2 : 3.2), z: P.z - Math.cos(P.yaw) * 2 - sin(P.yaw) * (P.car ? 4.2 : 3.2) }, dx = to.x - g.x, dz = to.z - g.z, l = Math.hypot(dx, dz); if (l > 40) { g.x = to.x; g.z = to.z; } if (l > .4) { const s = Math.min(l, dt * Math.max(5, l * 1.8)); g.x += dx / l * s; g.z += dz / l * s; q.g.rotation.y = Math.atan2(dx, dz); hop += dt * 9; g.y = .14 + Math.abs(sin(hop)) * .3; } else { g.y = .14; if (q.park) q.g.rotation.y = -.35; } }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); return q;
  };
  const home = async (m, q, rings) => {
    const b = C.blocks.music, stop = { x: b.x, z: b.z + 20.5 }, seats = { npost: [-12.6, 12.4], nart: [12.6, 12.6], nrobot: [-12.5, 6.3] };
    for (const [id, [x, z]] of Object.entries(seats)) { const n = C.who(id); if (!n) continue; C.npcTo(id, b.x + x, b.z + z, 7); m.clean(() => { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; }); }
    await m.ride('buggy', { say: L.back }); if (rings) { const at = along(stop, true); await m.rings([at(.35), at(.68)], { say: L.ring }); }
    await m.go(stop); m.unride(); q.park = { x: b.x + 11.3, z: b.z + .4 }; await m.go('music', { say: L.park });
  };
  // nhạc cụ đã chỉnh xong thì hiện trên sân khấu
  const SLOT = [-10.6, -8.5, -6.4, -1.5, .5, 2.5], up = async (m, k0) => { const used = m.band.map(x => x.k), k = used.includes(k0) ? Object.keys(INS).find(x => !used.includes(x)) : k0, b = C.blocks.music, i = m.band.length; m.band.push(m.prop(ins(k), b.x + SLOT[i], 1.2, b.z - 5.5, { s: .82, shadow: false })); m.band[i].k = k; const g = m.band[i].g; G.sfx('star'); await m.tween(420, u => { g.position.y = 1.34 + sin(u * PI) * 1.4; }); };

  // ---------- các lượt chơi
  const shaking = async m => {
    const ks = G.shuffle(Object.keys(INS)), items = ks.map((k, i) => ({ k, ok: i < 3, build: ins(k, i < 3 ? () => 1 : null) }));
    await m.collect({ at: 'music', key: 'rung', label: 'Nhặt các nhạc cụ đang rung', items, spots: G.shuffle([[-8.6, -4.6], [-2.9, -5], [2.9, -5], [8.6, -4.6], [-5.4, 1.2], [5.4, 1.2]]).map(([x, z]) => ({ x: C.blocks.music.x + x, z: C.blocks.music.z + 8 + z })), ask: () => m.say([L.rung, L.rungAsk]), found: async o => { INS[o.k].snd(); await m.nap(450); await m.say(moves(o.k)); }, explain: o => m.say([still(o.k), L.rungNo]), after: [L.rungOk, L.stage] });
    for (const k of ks.slice(0, 3)) await up(m, k);
  };

  // trống và kẹo: gõ mạnh thì mặt trống rung nhiều, kẹo nhảy cao
  const drum = (m, blk, levels, goal, star) => {
    const c = C.place(blk), z = c.z - 6, top = 1.75, H = levels === 3 ? [0, .7, 2.2, 4.2] : [0, .6, 1.8, 3, 4.2], V = levels === 3 ? [0, .08, .22, .55] : [0, .07, .16, .32, .55]; let cur = 0, candy = [], lab = null, body = null, bar = null;
    const COLS = ['#ff6b6b', '#ffd23f', '#5ecb6b', '#4db8f0', '#ff7fb0', '#8a6be0', '#ff9f43', '#5ecb6b', '#ffd23f'], show = k => { if (lab) lab.el.querySelector('span').innerHTML = bars(k, levels); };
    const bang = async (l, slow) => { cur = l; show(l); boom(V[l]); body.g.scale.y = 1; await m.tween(slow ? 1000 : 620, u => { const s = sin(u * PI); candy.forEach((q, i) => { q.g.position.y = top + .14 + H[l] * s * (i === 4 ? 1 : .55 + (i * 7 % 5) * .1); }); body.g.scale.y = 1 - sin(u * PI * 3) * .03 * l * (1 - u); }); };
    return m.make({
      at: blk, key: `trong-${star ? 'sao' : goal === 1 ? 'nho' : 'to'}-${goal}`, label: star ? `Gõ trống vừa sức, kẹo nhảy tới sao (nấc ${goal}/${levels})` : goal === 1 ? 'Gõ trống thật nhỏ (gõ nhẹ)' : 'Gõ trống thật to (gõ mạnh)', okAt: [10, 3.6], shot: { x: 0, z: -2, y: 3.3, dist: 22, pitch: .36 },
      build(api) {
        body = api.prop(p => { p.cyl(0, 0, 0, 2.1, 1.5, '#ff5d5d', { seg: 22 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(sin(a) * 2.06, .25, Math.cos(a) * 2.06, .3, 1, '#fffaf0', { seg: 4 }); } for (const y of [0, 1.42]) p.cyl(0, y, 0, 2.22, .24, GOLD, { seg: 22 }); p.cyl(0, 1.62, 0, 2.02, .08, '#fffaf0', { seg: 22, flat: 1 }); }, 0, 0, -6, { sr: 2.4 });
        candy = COLS.map((col, i) => api.prop(p => p.ball(0, .18, 0, i === 4 ? .27 : .2, col, { seg: 8 }), i === 4 ? 0 : Math.cos(i * 1.7) * (.7 + i % 3 * .35), top, -6 + sin(i * 1.7) * (.6 + i % 3 * .3), { shadow: false }));
        if (star) { const y = top + H[goal]; bar = api.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 2.9, 0, 0, .1, y + .6, '#8a6be0', { seg: 7 }); p.ball(s * 2.9, y + .7, 0, .2, GOLD, { seg: 8 }); } for (let i = 0; i < 9; i++) p.box(-2.6 + i * .65, y + .28, 0, .36, .08, .08, '#ff9f43', { flat: 1 }); }, 0, 0, -6.2, { shadow: false }); m._star = m.label('<div class="CT-c bare" style="min-height:0">⭐</div>', { x: c.x + 3.6, y: y - .1, z }, { far: 200, ref: 26, max: 1 }); }
        lab = m.label('<div class="CT-c item"><div class="TD-row">🔊<span></span></div></div>', { x: c.x - 5.6, y: 3.4, z }, { far: 200, ref: 26, max: 1 }); show(0);
        for (let l = 1; l <= levels; l++) api.pad((l - (levels + 1) / 2) * 4.6, .2, svg(`<path d="M8 90h84" stroke="#ff5d5d" stroke-width="12" stroke-linecap="round"/><g transform="rotate(${-8 - l * (levels === 3 ? 19 : 14)} 14 78)"><path d="M14 78h50" stroke="${K}" stroke-width="9" stroke-linecap="round"/><circle cx="70" cy="78" r="${8 + l * 3}" fill="${GOLD}" ${S}/></g>`, 78), () => bang(l), { y: .9 });
      },
      check: () => cur === goal || (cur ? (cur < goal ? 'weak' : 'strong') : 'none'), reset: () => { cur = 0; show(0); }, wrong: () => bang(goal === 1 ? levels : goal - 1), solve: async fast => { await bang(goal, !fast); if (!fast) await m.nap(400); },
      ask: () => m.say(star ? [L.dStar, L.dTry] : [goal === 1 ? L.d1 : L.d3, L.dTry]), explain: r => m.say(r === 'none' ? L.none : [L[r], star ? L.upto : goal === 1 ? L.soft : L.hard]), brief: r => m.say(r === 'none' ? L.none : r === 'weak' ? L.hard : L.soft),
      after: async () => { await bang(goal, true); await m.say(star ? [L.hard, L.soft] : goal === 1 ? L.soft : L.hard); lab.remove(); if (m._star) m._star.remove(); [body, bar, ...candy].forEach(o => o && o.remove()); },
    });
  };

  // ống sáo tre: mỗi đốt là một bậc tiếng
  const pipe = (n, a, b) => p => { p.cyl(0, 0, 0, .95, .22, '#8f4e2b', { seg: 14 }); for (let i = 0; i < n; i++) { p.cyl(0, .22 + i * .74, 0, .5, .72, a, { seg: 14 }); p.cyl(0, .22 + i * .74, 0, .56, .12, b, { seg: 14 }); } p.cyl(0, .22 + n * .74, 0, .56, .12, b, { seg: 14 }); p.cyl(0, .3 + n * .74, 0, .4, .06, K, { seg: 14, flat: 1 }); }, GREEN = ['#6fd07a', '#2f9d55'], YEL = ['#ffd866', '#e09a1c'];
  const puff = (m, x, z, n, k) => { const y = .8 + n * .74, q = m.prop(p => { p.ball(0, 0, 0, .28, k, { seg: 8, sy: .8 }); p.box(.24, 0, 0, .08, .9, .08, k); p.box(.42, .75, 0, .4, .16, .08, k, { rz: -.4 }); }, x, y, z, { shadow: false }); q.move(x + .9, y + 2.2, z, 700).then(() => q.remove()).catch(() => {}); };
  const tune = (m, lv) => {
    const c = C.place('music'), max = lv === 3 ? 6 : 5, gx = 3.4, goalMode = lv === 1 ? one(['H', 'M']) : lv === 3 ? one(['up', 'down']) : 'same', model = lv === 2 ? one([1, 2, 4, 5]) : lv === 3 ? one([3, 4]) : 0;
    const goal = lv === 1 ? (goalMode === 'H' ? 5 : 1) : lv === 2 ? model : model + (goalMode === 'up' ? -2 : 2), from = lv === 1 ? 3 : lv === 2 ? (model > 3 ? model - 3 : model + 3) : model; let n = from, own = null, q0 = null;
    const draw = () => { if (own) own.remove(); own = m.prop(pipe(n, ...GREEN), c.x + gx, 0, c.z - 5.6, { sr: 1.2 }); }, blow = () => { toot(n); puff(m, c.x + gx, c.z - 5.6, n, '#4db8f0'); }, set = k => { n = Math.max(1, Math.min(max, k)); draw(); blow(); }, blow0 = () => { toot(model); puff(m, c.x - 3.4, c.z - 5.6, model, '#ff7a6b'); };
    const both = async () => { if (lv === 1) return; blow0(); await m.nap(900); blow(); await m.nap(900); }, pad = (a, t) => `<div class="TD-pad">${a}<small>${t}</small></div>`;
    const why = r => lv === 1 ? [goalMode === 'H' ? L.notLow : L.notHigh, goalMode === 'H' ? L.pLong : L.pShort] : lv === 2 ? (r > 0 ? [L.tooLow, L.pLong] : [L.tooHigh, L.pShort]) : !r0() ? [L.noChange, goalMode === 'up' ? L.pShort : L.pLong] : r0() < 0 ? [goalMode === 'up' ? L.wrongUp : L.wrongDown] : [r0() < 2 ? L.few : L.many];
    let last = 0; const r0 = () => (goalMode === 'up' ? model - last : last - model);                       // số bậc đã đổi theo đúng hướng
    return m.make({
      at: 'music', key: `ong-${lv}-${goalMode}${model || ''}`, label: lv === 1 ? (goalMode === 'H' ? 'Ống dài nhất cho tiếng trầm nhất' : 'Ống ngắn nhất cho tiếng cao nhất') : lv === 2 ? 'Chỉnh ống kêu giống ống mẫu' : `Chỉnh ống ${goalMode === 'up' ? 'cao' : 'trầm'} hơn hai bậc`, okAt: [10, 3.6], shot: { x: 0, z: -2, y: 3.3, dist: 22, pitch: .36 },
      build(api) {
        draw(); if (model) { q0 = m.prop(pipe(model, ...YEL), c.x - 3.4, 0, c.z - 5.6, { sr: 1.2 }); }
        api.pad(-7, .5, pad(svg(PIPE(1), 74), 'ngắn'), () => set(n - 1), { y: .9 }); api.pad(7, .5, pad(svg(PIPE(5), 74), 'dài'), () => set(n + 1), { y: .9 }); api.pad(0, .5, pad('👂', 'nghe'), both1, { y: .9 });
      },
      check: () => { last = n; return n === goal || (n - goal) || 1; }, reset: () => { n = from; draw(); }, wrong: () => set(lv === 3 ? (goalMode === 'up' ? model + 1 : model - 1) : from), solve: async fast => { if (fast) return set(goal); while (n !== goal) { set(n + Math.sign(goal - n)); await m.nap(800); } },
      ask: async () => { await m.say(lv === 1 ? L['p' + goalMode] : lv === 2 ? L.pSame : [L.same0, goalMode === 'up' ? L.upTwo : L.downTwo]); await both(); }, explain: r => m.say(why(r)), brief: r => m.say(lv === 3 ? (goalMode === 'up' ? L.upHow : L.downHow) : why(r)),
      after: async () => { await both(); if (lv === 1) blow(); await m.nap(500); await m.say(lv === 2 ? L.pOk : [L.pOk, L.pLong, L.pShort]); own.remove(); if (q0) q0.remove(); },
    });
    async function both1() { if (lv === 1) { blow(); await m.nap(400); } else await both(); }
  };

  // xếp ống hoặc cốc nước thành cầu thang âm thanh
  const cup = k => p => { p.cyl(0, 0, 0, .95, .16, '#bfe6f7', { seg: 18 }); p.cyl(0, .16, 0, .84, k * .62, '#3aa6ea', { seg: 18, top: '#7fd0ff' }); p.ring(0, 2.85, 0, .95, .06, '#ffffff', { rx: PI / 2, seg: 20 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; p.cyl(sin(a) * .92, .1, Math.cos(a) * .92, .035, 2.75, '#e6f7ff', { seg: 5, flat: 1 }); } };
  const stairs = async (m, glass) => {
    const rise = one([true, false]), ls = (glass ? [1, 2, 3, 4] : some([1, 2, 3, 4, 5], 4)).sort((a, b) => (rise ? b - a : a - b)), snd = k => (glass ? ting(k + 1) : toot(k));
    await m.order({
      at: 'music', key: `${glass ? 'coc' : 'ong'}-${rise ? 'len' : 'xuong'}`, label: `Xếp ${glass ? 'cốc nước' : 'ống sáo'} từ ${rise ? 'trầm đến cao' : 'cao đến trầm'}`, shot: { x: C.blocks.music.x, z: C.blocks.music.z + 6, y: 3, dist: 22, pitch: .42 },
      items: ls.map((k, pos) => ({ k, pos, build: p => p.at(0, 0, -1.3, 0, glass ? cup(k) : pipe(k, ...GREEN)), html: svg(glass ? GLASS(k) : PIPE(k), 74), cls: 'item', y: glass ? 3.3 : 1 + k * .74 })),
      ask: () => m.say(glass ? (rise ? L.gUp : L.gDown) : (rise ? L.oUp : L.oDown)), explain: () => m.say(glass ? (rise ? [L.gHint, L.stillMore] : [L.gHint2, L.stillLess]) : rise ? [L.pLong, L.stillLong] : [L.pShort, L.stillShort]),
      placed: async o => { snd(o.k); await m.nap(550); }, after: async () => { for (const k of ls) { snd(k); await m.nap(380); } await m.say([L.oOk, ...(glass ? [L.gHint, L.gHint2] : [L.pLong, L.pShort])]); },
    });
  };

  // chia đội trầm và cao; ba cách làm nhạc cụ kêu; bốn chỗ trầm, cao, to, nhỏ
  const VO = [
    { low: 1, h: svg(DRUM, 100), t: 'Trống lớn kêu bùm bùm.', why: 'Tiếng trống lớn rung chậm, nên trầm.', s: () => LOW(.4) }, { low: 1, h: '🐻', t: 'Bác gấu gầm gừ.', why: 'Giọng bác gấu rung chậm, nên trầm.', s: () => note(140, .9, 'sawtooth', .2, 100) }, { low: 1, h: '🐄', t: 'Cô bò kêu ùm bò.', why: 'Giọng cô bò rung chậm, nên trầm.', s: () => note(170, 1, 'sawtooth', .18, 130) },
    { h: svg(BELL, 100), t: 'Chuông nhỏ kêu leng keng.', why: 'Tiếng chuông nhỏ rung nhanh, nên cao.', s: () => HIGH(.25) }, { h: '🐦', t: 'Chim con hót líu lo.', why: 'Giọng chim con rung nhanh, nên cao.', s: () => { chip(.25); setTimeout(() => chip(.25), 260); } }, { h: '🐥', t: 'Gà con kêu chiếp chiếp.', why: 'Giọng gà con rung nhanh, nên cao.', s: () => { note(1500, .15, 'sine', .25, 1100); setTimeout(() => note(1500, .15, 'sine', .25, 1100), 220); } },
  ];
  const teams = m => m.sort({
    at: 'music', key: 'tram-cao', label: 'Phân loại tiếng trầm và tiếng cao', bins: [{ id: 1, html: svg(HIPPO, 104) + '<small>trầm</small>' }, { id: 0, html: svg(MOUSE, 104) + '<small>cao</small>' }], items: [...some(VO.filter(v => v.low), 2), ...some(VO.filter(v => !v.low), 2)].map(v => ({ v, bin: v.low ? 1 : 0, html: v.h })),
    ask: L.s1, show: async it => { it.v.s(); await m.nap(800); await m.say(it.v.t); }, explain: (it, b) => m.say([b.id ? L.toLow : L.toHigh, it.v.why]), after: L.s1ok,
  });
  const WAY = {
    go: { l: L.go_, name: 'gõ', art: `<path d="M12 84h76" stroke="#ff5d5d" stroke-width="16" stroke-linecap="round"/><path d="M84 16L48 56" stroke="${K}" stroke-width="10" stroke-linecap="round"/><circle cx="44" cy="60" r="13" fill="${GOLD}" ${S}/>` },
    gay: { l: L.gay, name: 'gảy', art: `<path d="M14 30h72M14 50q36 16 72 0M14 70h72" fill="none" stroke="#c98a4b" stroke-width="6" stroke-linecap="round"/><text x="54" y="98" text-anchor="middle" font-size="60">👆</text>` },
    thoi: { l: L.thoi, name: 'thổi', art: `<circle cx="28" cy="50" r="24" fill="#ffd0a6" ${S}/><circle cx="32" cy="42" r="4" fill="${K}"/><circle cx="48" cy="56" r="7" fill="#ff7a6b" ${S}/><path d="M62 42h26M62 56h32M62 70h22" stroke="#4db8f0" stroke-width="7" stroke-linecap="round"/>` },
  };
  const strings = n => Array.from({ length: n }, (_, i) => `<path d="M${22 + i * 10} ${70 - i * 2}L${34 + i * 12} ${30 + i * 1}" stroke="#fffaf0" stroke-width="3"/>`).join('');
  const TOOL = [
    { w: 'go', h: svg(DRUM, 100), t: 'Cái trống.', why: 'Trống phải gõ, thì mặt trống rung lên.', s: () => boom(.4) }, { w: 'go', h: svg(GONG, 100), t: 'Cái chiêng.', why: 'Chiêng phải gõ, thì cả cái chiêng rung lên.', s: () => LOW(.35) },
    { w: 'go', h: svg(['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0'].map((c, i) => `<rect x="${8 + i * 17}" y="${14 + i * 6}" width="15" height="${72 - i * 12}" rx="5" fill="${c}" ${S}/>`).join(''), 100), t: 'Cái mộc cầm.', why: 'Mộc cầm phải gõ, thì thanh gỗ rung lên.', s: () => ting(3) },
    { w: 'gay', h: '🎸', t: 'Đàn ghi ta.', why: 'Ghi ta phải gảy, thì dây đàn rung lên.', s: () => note(330, .9, 'triangle', .35) }, { w: 'gay', h: svg(`<path d="M6 78L26 22h62l6 56q-44 14-88 0z" fill="#d98a4a" ${S}/>${strings(5)}`, 100), t: 'Đàn tranh.', why: 'Đàn tranh phải gảy, thì dây đàn rung lên.', s: () => note(587, .9, 'triangle', .3) },
    { w: 'thoi', h: '🎺', t: 'Kèn đồng.', why: 'Kèn phải thổi, thì hơi trong kèn rung lên.', s: () => note(466, .6, 'square', .1) }, { w: 'thoi', h: svg(`<g transform="rotate(-28 50 50)"><rect x="2" y="42" width="96" height="16" rx="7" fill="#c9d66b" ${S}/>${[36, 50, 64, 78].map(x => `<circle cx="${x}" cy="50" r="4" fill="${K}"/>`).join('')}<path d="M16 42v16" ${S}/></g>`, 100), t: 'Cây sáo trúc.', why: 'Sáo phải thổi, thì hơi trong sáo rung lên.', s: () => toot(2) },
  ];
  const ways = async m => {
    const by = w => G.shuffle(TOOL.filter(t => t.w === w)), a = ['go', 'gay', 'thoi'].map(by), l = [...a.map(x => x[0]), ...some(a.flatMap(x => x.slice(1)), 2)];
    await m.sort({ at: 'music', key: 'cach-keu', label: 'Nhạc cụ phải gõ, gảy hay thổi', bins: Object.entries(WAY).map(([id, w]) => ({ id, html: svg(w.art, 104) + `<small>${w.name}</small>` })), items: l.map(t => ({ t, bin: t.w, html: t.h })), ask: L.s2, show: it => m.say(it.t.t), explain: (it, b) => m.say([WAY[b.id].l, it.t.why]), placed: async it => { it.t.s(); await m.nap(650); await m.say(it.t.why); }, after: L.s2ok });
    for (const k of ['drum', 'guitar', 'pan']) await up(m, k);
  };
  const BIG = [{ low: 1, a: DRUM, n: 'Trống lớn', s: v => { note(150, .6, 'sine', v, 75); } }, { low: 1, a: GONG, n: 'Chiêng lớn', s: LOW }, { a: BELL, n: 'Chuông nhỏ', s: HIGH }, { a: TRI, n: 'Kẻng nhỏ', s: v => note(1760, .9, 'sine', v) }];
  const four = m => {
    const items = [[1, 1], [1, 0], [0, 1], [0, 0]].map(([low, loud]) => { const b = one(BIG.filter(x => !!x.low === !!low)); return { b, low, loud, bin: `${low}${loud}`, html: svg(`<g transform="translate(${low ? 14 : 34} ${low ? 16 : 40}) scale(${low ? .84 : .56})">${b.a}</g>${mal(loud, 58, 24)}${hit(loud)}`, 118) }; });
    return m.sort({
      at: 'music', key: 'tram-cao-to-nho', label: 'Phân loại: trầm hay cao, to hay nhỏ', gap: 5.5, bins: items.map(i => ({ id: i.bin, low: i.low, loud: i.loud, cls: 'TD-c', html: `<div class="TD-row" style="gap:6px">${svg(i.low ? HIPPO : MOUSE, 96)}${bars(i.loud ? 3 : 1, 3)}</div><small>${i.low ? 'trầm' : 'cao'}, ${i.loud ? 'to' : 'nhỏ'}</small>` })), items,
      ask: L.s3, show: async it => { it.b.s(it.loud ? .5 : .09); await m.nap(800); await m.say(hits(it.b.n, it.loud)); }, explain: (it, b) => m.say([...(b.low !== it.low ? [it.low ? L.big : L.small] : []), ...(b.loud !== it.loud ? [it.loud ? L.hard : L.soft] : [])]), brief: it => m.say([it.low ? L.big : L.small, it.loud ? L.hard : L.soft]), after: L.s3ok,
    });
  };
  const hits = (n, loud) => `${n}, gõ ${loud ? 'thật mạnh' : 'thật nhẹ'}.`;

  // mức 3: những cách làm cho người ngồi xa nghe to hơn
  const PPL = '<text x="50" y="80" text-anchor="middle" font-size="66">', LOUD = [
    { ok: 1, x: 'gõ mạnh', t: 'Gõ trống mạnh hơn.', why: 'Đúng rồi, trống rung nhiều hơn.', a: `<g transform="translate(16 26) scale(.72)">${DRUM}</g>${mal(1, 66, 26)}${hit(1)}` },
    { ok: 1, x: 'lại gần', t: 'Mời khách ngồi lại gần.', why: 'Đúng rồi, ngồi gần thì nghe to hơn.', a: `<text x="24" y="66" text-anchor="middle" font-size="42">🧒</text><path d="M44 52h22M58 42l11 10-11 10" fill="none" stroke="#1f9d55" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(66 34) scale(.36)">${DRUM}</g>` },
    { ok: 1, x: 'dùng loa', t: 'Nói vào cái loa.', why: 'Đúng rồi, loa làm tiếng to hơn.', a: PPL + '📢</text>' },
    { x: 'gõ nhẹ', t: 'Gõ trống nhẹ hơn.', why: 'Gõ nhẹ thì trống rung ít, nghe nhỏ hơn.', a: `<g transform="translate(16 26) scale(.72)">${DRUM}</g>${mal(0, 72, 34)}` },
    { x: 'ra xa', t: 'Mời khách ngồi ra xa.', why: 'Ra xa thì nghe càng nhỏ đi.', a: `<text x="22" y="66" text-anchor="middle" font-size="42">🧒</text><path d="M66 52H44M52 42L41 52l11 10" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(66 34) scale(.36)">${DRUM}</g>` },
    { x: 'bịt tai', t: 'Bảo khách bịt tai lại.', why: 'Bịt tai lại thì nghe nhỏ hơn.', a: PPL + '🙉</text>' },
  ];
  const louder = async m => {
    const c = C.place('music'), spots = G.shuffle([[-9.4, -5.6], [-3.2, -5.6], [3.2, -5.6], [9.4, -5.6], [-6.4, 1.6], [6.4, 1.6]]).map(([x, z]) => ({ x: c.x + x, z: c.z + z })), items = LOUD.map(o => ({ o, ok: !!o.ok, dom: card(svg(o.a, 84), o.x, 'item TD-s') }));
    await m.collect({ at: 'music', key: 'to-hon', label: 'Tìm mọi cách làm cho nghe to hơn', spots, items, ask: async () => { await m.say([L.c3, L.c3b]); await each(items.filter(i => i.dom.isConnected), i => m.say(i.o.t)); }, found: i => m.say(i.o.why), explain: i => m.say(i.o.why), after: L.c3ok });
    for (const k of ['drum', 'xylo']) await up(m, k);
  };

  // tắt tiếng chiêng: làm cho hết rung
  const hush = async (m, h) => {
    let v = 1; const g = m.prop(ins('gong', () => v), h.d.x + HX - 5, 0, h.d.z + .2, { s: 1.5, sr: 1.5 }), a = `<g transform="translate(4 14) scale(.8)">${GONG}</g>`;
    const O = [{ ok: true, t: L.hold, h: a + '<text x="70" y="72" text-anchor="middle" font-size="50">✋</text>', x: 'giữ tay' }, { t: L.gAgain, h: a + mal(1, 88, 30) + hit(0), x: 'gõ nữa' }, { t: L.gAway, h: `<g transform="translate(0 40) scale(.48)">${GONG}</g><path d="M50 70h12" ${S} stroke-dasharray="3 7"/><text x="80" y="88" text-anchor="middle" font-size="40">🚶</text>`, x: 'đi xa' }];
    await m.choose({ at: h.dest, key: 'het-keu', label: 'Làm sao cho vật hết kêu', options: O.map(o => ({ ...o, html: '', dom: card(svg(o.h, 124), o.x) })), ask: async () => { LOW(.3); await m.nap(600); await m.say(L.gong); }, explain: o => m.say([o.t, L.gBrief]), brief: o => m.say([o.t, L.quiet]), after: async () => { v = 0; await m.say(L.hold); } }); g.remove();
  };

  // gõ lại nhịp to, nhỏ
  const rhythm = (m, h) => {
    let pat; do pat = Array.from({ length: 4 }, () => one(['T', 'N'])); while (new Set(pat).size < 2); let mine = [], lab = null; const c = C.place(h.dest), hitB = x => (x === 'T' ? boom(.55) : note(330, .18, 'sine', .1, 240)), dot = x => `<b class="${x}"></b>`;
    const rows = () => [...lab.el.querySelectorAll('.TD-beat')], cell = r => [...rows()[r].querySelectorAll('span')], draw = () => cell(1).forEach((e, i) => { e.innerHTML = mine[i] ? dot(mine[i]) : ''; });
    const demo = async () => { const s = cell(0); s.forEach(e => { e.innerHTML = ''; }); await m.nap(250); for (let i = 0; i < 4; i++) { s[i].innerHTML = dot(pat[i]); s[i].classList.add('lit'); hitB(pat[i]); await m.nap(700); s[i].classList.remove('lit'); } await m.nap(900); s.forEach(e => { e.textContent = '❓'; }); };
    const put = x => { if (mine.length < 4) { mine.push(x); hitB(x); draw(); } }, bad = () => pat.findIndex((x, i) => x !== mine[i]);
    return m.make({
      at: h.dest, key: 'nhip-' + pat.join('').toLowerCase(), label: 'Nhớ và gõ lại nhịp: ' + pat.map(x => (x === 'T' ? 'to' : 'nhỏ')).join(', '), okAt: [10, 3.6], shot: { x: 0, z: -2, y: 3.3, dist: 22, pitch: .36 },
      build(api) { lab = m.label(`<div>${['💤', '🧒'].map(e => `<div class="TD-beat">${e}${'<span></span>'.repeat(4)}</div>`).join('')}</div>`, { x: c.x - 2.4, y: 2.4, z: c.z - 7 }, { far: 200, ref: 25, max: .95 }); api.pad(-5.4, .4, svg(DRUM, 104), () => put('T'), { r: 2.1, y: .9 }); api.pad(0, .4, svg(DRUM.replace('#ff5d5d', '#5db8ff'), 54), () => put('N'), { y: .9 }); api.pad(5.4, .4, '↩️', () => { mine.pop(); draw(); }, { color: '#ffb98a', y: .9 }); },
      check: () => (mine.length < 4 ? { miss: 1 } : bad() < 0 || { i: bad() }), reset: () => { mine = []; draw(); }, wrong: () => { mine = pat.map((x, i) => (i === 3 ? (x === 'T' ? 'N' : 'T') : x)); draw(); }, solve: async fast => { mine = []; draw(); for (const x of pat) { put(x); if (!fast) await m.nap(600); } },
      ask: async () => { await m.say(L.beat); await demo(); await m.say(L.turn); }, explain: async r => { if (r.miss) return m.say(L.bMiss); const a = cell(0)[r.i]; a.innerHTML = dot(pat[r.i]); a.classList.add('lit'); await m.say(pat[r.i] === 'T' ? L.bT : L.bN); a.classList.remove('lit'); },
      after: async () => { cell(0).forEach((e, i) => { e.innerHTML = dot(pat[i]); }); for (let i = 0; i < 4; i++) { cell(0)[i].classList.add('lit'); hitB(pat[i]); await m.nap(380); } lab.remove(); },
    });
  };

  // ---------- mở màn, kết màn
  const open = async m => {
    const b = C.blocks.music, s = { x: b.x, z: b.z - 1, y: 4, yaw: 0, dist: 21, pitch: .3 }; snore(.5); await m.go({ x: b.x, z: b.z + 4 }, { say: L.hear, icon: '👂', r: 2.4 }); C.freeze(true); m.shot(s); await m.nap(600); snore(.5); m.tween(1400, u => m.shot({ ...s, x: s.x + sin(u * 70) * .35 * (1 - u) })).catch(() => {}); await m.nap(1100); await m.say([L.shake, L.job]); m.shot(null); C.freeze(false);
  };
  const TUNE = [[3, 6], [3], [2, 5], [2], [1, 4], [1], [2, 6], [], [1, 3], [2], [3, 5], [4], [3, 6], []];
  const show = async (m, q) => {
    const b = C.blocks.music, sx = b.x - 4; C.freeze(true); q.off = true; m.shot({ x: b.x - 2, z: b.z - 1, y: 3.6, yaw: 0, dist: 19, pitch: .24 }); const from = { x: q.g.position.x, z: q.g.position.z };
    await Promise.all([m.walk(b.x + 3.2, b.z + 4.2), m.say(L.f1), m.tween(1300, u => { q.g.position.set(from.x + (sx - from.x) * u, .14 + 1.26 * u + sin(u * PI) * 3, from.z + (b.z - 5.4 - from.z) * u); q.g.rotation.y = 0; })]);
    const candy = ['#ff6b6b', '#ffd23f', '#5ecb6b', '#4db8f0', '#ff7fb0', '#8a6be0', '#ff9f43'].map((c, i) => m.prop(p => p.ball(0, .3, 0, .32, c, { seg: 9 }), b.x - 11 + i * 2.4, 0, b.z + 1.4, { shadow: false })), folk = ['nmusic', 'npost', 'nart', 'nrobot'].map(C.who).filter(Boolean);
    const play = async (n, low) => { for (const [i, [a, z]] of TUNE.slice(0, n).entries()) { if (a) toot(a); if (z) { note(NOTE[z] / 2, .55, 'triangle', .4); } await m.tween(270, u => { const s = sin(u * PI); m.band.forEach((o, k) => { o.g.position.y = 1.34 + (k % 2 === i % 2 ? s * .7 : 0); }); if (z) q.g.position.y = 1.4 + s * .8; candy.forEach((o, k) => { o.g.position.y = .14 + (low ? s * (1 + (k * 5 % 4) * .45) : 0); }); }); } };
    folk.forEach(n => { n.anim = 'cheer'; }); P.anim = 'cheer'; LOW(.45); await m.say(L.f2, 'hama'); await play(14, true); await m.say(L.f3); await play(8, true); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say([L.f4, L.f5]); P.anim = 'idle'; m.shot(null); C.freeze(false); q.remove(); keep();
  };

  C.mission({
    id: 'tiengdan', kid: 'bum', area: 'kh', skill: 'kh.amthanh', title: 'Kỹ sư âm thanh và tiếng khò khò', icon: '🎶', giver: 'nmusic', total: [5, 6, 6],
    story: h => `${h} ơi, con làm kỹ sư âm thanh cho buổi diễn nhé?`, end: 'Buổi diễn hay tuyệt! Cô cám ơn kỹ sư âm thanh nhé!',
    steps: async (m, lv) => {
      css(); unstay(); m.band = []; await open(m); let h, q;
      if (lv === 1) {
        await shaking(m); h = await hunt(m, 1); await drum(m, h.dest, 3, one([1, 3])); q = await wake(m, h); await home(m, q); await teams(m); await up(m, one(['bell', 'xylo'])); await tune(m, 1); await up(m, 'pan');
      } else if (lv === 2) {
        await ways(m); await drum(m, 'music', 4, one([2, 3]), true); h = await hunt(m, 2); await hush(m, h); q = await wake(m, h); await home(m, q, true); await up(m, 'gong'); await stairs(m, false); await up(m, 'xylo'); await tune(m, 2); await up(m, 'bell');
      } else {
        await louder(m); await stairs(m, true); await up(m, 'bell'); h = await hunt(m, 3); await rhythm(m, h); q = await wake(m, h); await home(m, q, true); await four(m); await up(m, 'gong'); await tune(m, 3); await up(m, 'pan');
      }
      await show(m, q);
    },
    lines: () => [...Object.values(L), ...[1, 2, 4].map(bars1), ...Object.keys(INS).flatMap(k => [still(k), moves(k)]), ...VO.flatMap(v => [v.t, v.why]), ...TOOL.flatMap(t => [t.t, t.why]), ...BIG.flatMap(b => [hits(b.n, 1), hits(b.n, 0)]), ...LOUD.flatMap(o => [o.t, o.why])],
  });
})();


// Nhiệm vụ "Quả trứng đá không tên": Bum làm nhà khảo cổ. Đào mảnh đá có chữ, ghép xương thành chữ hoa, trứng nở ra bạn khủng long con tưởng Bum là mẹ,
// bạn ấy nuốt mất một mảnh chữ nên phải sang Xưởng Robot soi bụng, ăn lá, rồi ợ chữ ra; ghép tên cho bạn ấy và đọc tên đưa các em về đúng ổ
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', BONE = '#fff6df', STONE = '#b9ab98', up = s => s.toLocaleUpperCase('vi'), low = s => s.toLocaleLowerCase('vi');
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);
  const ascii = s => low(s).replace(/đ/g, 'dd').normalize('NFD').replace(/\u0302/g, 'z').replace(/\u031b/g, 'w').replace(/\u0306/g, 'y').replace(/\u0301/g, '1').replace(/\u0300/g, '2').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
  if (!G.learn.SKILLS['tv.hoa']) Object.assign(G.learn.SKILLS, { 'tv.hoa': 'Chữ hoa, chữ thường' });

  // ---------- kho chữ, kho tên. Tên tự đặt, ngắn, dễ đánh vần
  const NM = { a: 'a', 'ă': 'á', 'â': 'ớ', b: 'bờ', d: 'dờ', 'đ': 'đờ', e: 'e', 'ê': 'ê', h: 'hờ', i: 'i', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', o: 'o', 'ô': 'ô', 'ơ': 'ơ', r: 'rờ', s: 'sờ', t: 'tờ', u: 'u' };
  const MAIN = { 1: ['Be', 'Ti', 'La', 'Hê', 'Ni'], 2: ['Hên', 'Tôm', 'Lăn', 'Bơm', 'Nêm'], 3: ['Bi Tô', 'Ti Bơ', 'Na Lô', 'La Bô', 'Hê Lô'] };
  const KIN = { 1: ['Ba', 'Ti', 'Lu', 'Hô', 'Na', 'Mi'], 2: [['Tôm', 'Tăm', 'Tim'], ['Bim', 'Bơm', 'Bôm'], ['Lim', 'Lăm', 'Lôm']], 3: [['Bi Bô', 'Bô Bi', 'Bí Bo'], ['La Lô', 'Lô La', 'Lá Lo'], ['Ti Tô', 'Tô Ti', 'Tí To']] };
  const FAR = { b: ['M', 'e', 'S'], t: ['O', 'a', 'M'], l: ['O', 'e', 'S'], h: ['e', 'S', 'O'], n: ['o', 'E', 'S'] };                          // khác hẳn (mức 1)
  const NEAR = { b: ['d', 'D', 'đ', 'h'], t: ['l', 'L', 'đ', 'E'], l: ['t', 'h', 'E', 'đ'], h: ['n', 'N', 'k', 'M'], n: ['m', 'M', 'u', 'H'] };  // dễ nhầm (mức 2, 3)

  // chữ trong bụng: các đáp án dễ nhầm. Mức 3 chữ bị lộn ngược nên tiếng thứ hai của tên không bắt đầu bằng H (H lộn ngược vẫn là H)
  const BELLY = { a: ['H', 'M'], e: ['H', 'O'], 'ê': ['E', 'Â'], i: ['O', 'T'], 'ô': ['O', 'Ơ'], 'ă': ['A', 'Â'], 'ơ': ['O', 'Ô'], T: ['l', 'i'], B: ['d', 'h'], L: ['t', 'h'] };
  const HINT = { a: 'Chữ a hoa nhọn như mái nhà.', e: 'Chữ e hoa có ba nét ngang.', 'ê': 'Con tìm chữ có mũ nhọn, cùng ba nét ngang.', i: 'Chữ i hoa là một cột đứng thẳng.', 'ô': 'Con tìm chữ tròn đội mũ nhọn.', 'ă': 'Con tìm chữ đội mũ trăng khuyết.', 'ơ': 'Con tìm chữ tròn có râu.', T: 'Chữ tờ thường có gạch ngang ở cổ.', B: 'Chữ bờ thường có một cái bụng bên phải.', L: 'Chữ lờ thường chỉ là một nét cao.' };

  // ---------- khúc xương để ghép chữ hoa, trong khung rộng 1, cao 1.4
  const arc = (cy, rx) => range(9).map(i => { const t = i * PI / 8; return [.1 + rx * Math.pow(Math.sin(t), .75), cy + .35 * Math.cos(t)]; });
  const BN = {
    trai: ['xương đứng bên trái', [[.1, 0], [.1, 1.4]]], phai: ['xương đứng bên phải', [[.9, 0], [.9, 1.4]]], giua: ['xương đứng ở giữa', [[.5, 0], [.5, 1.36]]], tren: ['xương ngang ở trên', [[.02, 1.4], [.98, 1.4]]], ngang: ['xương ngang ở giữa', [[.12, .7], [.88, .7]]],
    duoi: ['xương ngang ở dưới', [[.12, 0], [.92, 0]]], cong1: ['xương cong ở trên', arc(1.05, .6)], cong2: ['xương cong ở dưới', arc(.35, .74)], cheo: ['xương chéo', [[.12, 1.38], [.88, .02]]],
  };
  const LET = {
    b: { need: ['trai', 'cong1', 'cong2'], no: ['cheo', 'phai', 'giua'], say: 'Chữ bờ hoa có một xương đứng và hai xương cong.' }, t: { need: ['tren', 'giua'], no: ['duoi', 'cong2', 'cheo', 'phai'], say: 'Chữ tờ hoa có xương ngang nằm trên đầu xương đứng.' },
    l: { need: ['trai', 'duoi'], no: ['tren', 'cheo', 'phai', 'cong1'], say: 'Chữ lờ hoa có xương đứng và xương ngang ở dưới.' }, h: { need: ['trai', 'phai', 'ngang'], no: ['cheo', 'tren', 'cong1'], say: 'Chữ hờ hoa có hai xương đứng và một xương ngang.' },
    n: { need: ['trai', 'phai', 'cheo'], no: ['ngang', 'tren', 'cong2'], say: 'Chữ nờ hoa có hai xương đứng và một xương chéo.' },
  };

  // ---------- câu nói
  const S = {
    is: c => `Đây là chữ ${NM[low(c)]} ${c === low(c) ? 'thường' : 'hoa'}.`, got: c => `Chữ ${NM[low(c)]} ${c === low(c) ? 'thường' : 'hoa'} đây rồi!`, dig: x => `Con đào hết mảnh có chữ ${NM[x]} nhé, cả hoa lẫn thường.`, dig2: (x, y) => `Con đào hết chữ ${NM[x]} và chữ ${NM[y]} nhé, cả hoa lẫn thường.`,
    look: x => `Mình chỉ tìm chữ ${NM[x]} thôi.`, look2: (x, y) => `Mình chỉ tìm chữ ${NM[x]} và chữ ${NM[y]} thôi.`, start: x => `Tên bạn ấy bắt đầu bằng chữ ${NM[x]} hoa.`, extra: (x, k) => `Chữ ${NM[x]} hoa không có ${BN[k][0]}.`, miss: (x, k) => `Chữ ${NM[x]} hoa còn thiếu ${BN[k][0]}.`,
    belly: c => `Trong bụng là chữ ${NM[low(c)]} ${c === low(c) ? 'thường' : 'hoa'}.`, word: w => `Rổ này ghi chữ ${low(w)}.`, name: n => `Con ghép tên bạn ${n} giúp cô nhé.`, need: c => `Bây giờ mình cần chữ ${NM[low(c)]} ${c === low(c) ? 'thường' : 'hoa'}.`, read: n => `Tên bạn ấy là ${n}. Con đọc được rồi!`,
    me: n => `Tớ tên là ${n}.`, nest: n => `Ổ này ghi tên ${n}.`, his: n => `Bạn này tên là ${n}.`, mid: n => `Tên bạn ấy có chữ ${NM[low(n[1])]} ở giữa.`, two: n => `Tiếng đầu là ${n.split(' ')[0]}, tiếng sau là ${n.split(' ')[1]}.`,
  };
  const T = {
    bone: 'Con chọn đúng khúc xương để ghép chữ đó nhé.', ma: 'Mẹ ơi! Mẹ ơi!', ma2: 'Ha ha, bạn ấy tưởng con là mẹ kìa!', eat: 'Ôi, bạn ấy nuốt mất một mảnh chữ rồi!', go: 'Mình dẫn bạn ấy sang Xưởng Robot soi bụng nhé.',
    ray: 'Bíp bốp! Máy soi bụng đây!', ray1: 'Con tìm chữ hoa cùng tên nhé.', ray2: 'Con nhìn chữ trong bụng, rồi tìm chữ hoa cùng tên nhé.', ray3: 'Chữ hoa trong bụng bị lộn ngược rồi! Con tìm chữ thường cùng tên nhé.', leaf: 'Bạn ấy phải ăn lá thì chữ mới chịu ra.', back: 'Mình về chỗ cô Khỉ tìm lá nhé.',
    la: 'Con nhặt hết rổ ghi chữ lá nhé, cả hoa lẫn thường.', la1: 'Chữ lá có lờ, a, và dấu sắc.', la2: 'Bạn ấy chỉ thích ăn lá thôi.', la0: 'Lá ngon đây! Ăn đi con!', no: 'Bụng bạn ấy tròn vo rồi! Con lùi lại nào!', burp: 'Ợ! Ôi, tớ xin lỗi nhé!', shoe: 'Chữ ra rồi! Ơ, cả chiếc dép của cô nữa!',
    cap: 'Đúng chữ rồi, nhưng chữ đầu của tên phải viết hoa.', cap2: 'Đúng chữ rồi, nhưng chữ đầu mỗi tiếng phải viết hoa.', left: 'Con ghép từ trái sang phải nhé.', kin: 'Lại có ba em nữa nở rồi! Con đọc tên trên ổ, đưa từng em về nhé.', bye: 'Mẹ ơi, mai mình chơi nữa nhé!',
  };

  // ---------- vật 3D
  const bone = (p, pts, W, H, r, c = BONE, z = 0) => {
    const q = pts.map(([x, y]) => [(x - .5) * W, y / 1.4 * H]), n = q.length;
    for (let i = 0; i < n - 1; i++) { const [a, b] = q[i], [x, y] = q[i + 1], d = Math.hypot(x - a, y - b); p.cyl(a, b, z, r, d, c, { seg: 9, rz: Math.atan2(a - x, y - b), flat: 1 }); if (i) p.ball(a, b, z, r, c, { seg: 8 }); }
    for (const [e, f] of [[q[0], q[1]], [q[n - 1], q[n - 2]]]) { const d = Math.hypot(e[0] - f[0], e[1] - f[1]), ux = (e[0] - f[0]) / d, uy = (e[1] - f[1]) / d; for (const s of [-1, 1]) p.ball(e[0] - uy * s * r * .8, e[1] + ux * s * r * .8, z, r * 1.12, c, { seg: 9 }); }
  };
  const BW = 3, BH = 4.1, piece = k => p => bone(p, BN[k][1], BW, BH, .27);
  const tile = (ch, c = '#efe0c0', s = 1) => p => { p.soft(0, 0, 0, 1.5 * s, 1.75 * s, .36 * s, c, { b: .1 * s }); p.box(0, .1 * s, .17 * s, 1.24 * s, 1.52 * s, .03, '#fff6e2', { flat: 1 }); if (ch) p.sign(0, .1 * s, .21 * s, ch, { w: 1.24 * s, h: 1.5 * s, bg: 'none', fg: '#6b3a1e', board: false }); };
  const mound = ch => p => {
    p.ball(0, .1, 0, 1.3, '#dca863', { seg: 14, sy: .5, sz: 1 }); p.ball(-.7, .05, .55, .6, '#e8bd7c', { seg: 9, sy: .55 }); p.ball(.75, .05, .5, .55, '#e8bd7c', { seg: 9, sy: .55 }); for (const [x, z] of [[-1.1, .9], [1.2, .85], [.1, 1.15]]) p.ball(x, .08, z, .15, '#b9a58a', { seg: 6 });
    p.soft(0, .42, .12, 1.95, 2, .42, '#cdbb9b', { b: .12, rx: -.28 }); p.sign(0, .5, .38, ch, { w: 1.7, h: 1.75, bg: '#fff6e2', fg: '#6b3a1e', board: false, rx: -.28 });
  };
  const shovel = p => { p.cyl(0, .7, 0, .08, 1.7, '#8a5a34', { seg: 7 }); p.box(0, 2.3, 0, .6, .14, .14, '#ff5d6c'); p.soft(0, 0, 0, .7, .85, .1, '#c3ccd8', { b: .04 }); };
  const pit = p => {
    p.slab(0, 0, 23, 12.4, '#d9a662', .11); p.slab(0, 0, 22.2, 11.6, '#ecc98d', .13); for (const [x, z] of [[-11.4, -6], [-3.8, -6], [3.8, -6], [11.4, -6]]) { p.cyl(x, 0, z, .11, 1.5, '#8a5a34', { seg: 6 }); p.cone(x + .36, 1.15, z, .24, .72, x % 1 > .5 || x < -4 ? '#ff5d6c' : '#4d9de0', { seg: 4, rz: -PI / 2 }); }
    for (let i = 0; i < 3; i++) p.box(-7.6 + i * 7.6, .85, -6, 7.6, .06, .06, '#fff6df'); for (let i = 0; i < 9; i++) p.disc(-9 + (i * 47 % 19), -4.6 + (i * 31 % 10), .28 + (i % 3) * .1, '#dcb67c', .145, { seg: 8 });
  };
  // trứng: nửa dưới và nắp
  const egg = (top, c = '#d8f0ff', dot = '#4db3e6', whole) => p => {
    const g = new p.T.SphereGeometry(1, 20, 7, 0, 2 * PI, top ? 0 : PI / 2, PI / 2), R = 1.55, y0 = top ? 0 : 1.4;
    p.raw(g, 0, y0, 0, R, top ? 2.1 : 1.4, R, c, { flat: 1 }); if (!top && !whole) { p.cyl(0, 1.3, 0, 1.5, .08, '#fff6df', { seg: 20, flat: 1 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.sin(a) * 1.46, 1.32, Math.cos(a) * 1.46, .42, .5, c, { seg: 4, flat: 1 }); } }
    for (const [a, h, r] of top ? [[-.5, .5, .3], [.45, .95, .26], [1.4, .5, .28], [-1.5, .9, .26], [.1, 1.5, .18], [3, .8, .3]] : [[-.1, -.45, .3], [.9, -.6, .26], [-1, -.6, .28], [2.4, -.5, .3]]) { const k = Math.sqrt(1 - (h / (top ? 2.1 : 1.4)) ** 2) * R; p.ball(Math.sin(a) * k, y0 + h, Math.cos(a) * k, r, dot, { seg: 9, sz: 1 }); }
  };
  const nestOf = (p, r = 1.5) => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.cos(a) * r, .24, Math.sin(a) * r, .42, i % 2 ? '#c98a4b' : '#a86d38', { seg: 7, sy: .7 }); } p.cyl(0, 0, 0, r, .2, '#e8bd7c', { seg: 16 }); };
  // khủng long con: đầu to, mắt tròn, gai lưng, đội mảnh vỏ trứng
  const dino = (c, c2, o = {}) => p => {
    p.ball(0, .82, 0, .68, c, { seg: 14, sy: 1.05 }); p.ball(0, .78, .26, .52, '#fff3cf', { seg: 12, sy: 1.05, sz: .92 }); p.ball(0, 1.95, .1, .82, c, { seg: 16, sy: .92 }); p.ball(0, 1.72, .62, .52, c, { seg: 12, sy: .66, sz: .9 }); p.ball(0, 1.58, .62, .46, '#fff3cf', { seg: 11, sy: .5, sz: .92 });
    for (const s of [-1, 1]) {
      p.ball(s * .36, 2.2, .62, .27, '#ffffff', { seg: 11 }); p.ball(s * .34, 2.19, .82, .155, INK, { seg: 9 }); p.ball(s * .29, 2.27, .94, .06, '#ffffff', { seg: 6 }); p.ball(s * .15, 1.86, 1.05, .05, INK, { seg: 6 }); p.ball(s * .56, 1.82, .64, .13, '#ff9fb2', { seg: 8, sz: .5 });
      p.ball(s * .4, .2, .16, .3, c, { seg: 9, sy: .7, sz: 1.35 }); for (const t of [-1, 0, 1]) p.ball(s * .4 + t * .15, .12, .52, .08, '#ffffff', { seg: 6 }); p.ball(s * .6, 1.08, .34, .17, c, { seg: 8, sz: 1.5 });
    }
    p.raw(new p.T.TorusGeometry(.2, .035, 6, 12, PI - .7).rotateZ(PI + .35), 0, 1.72, 1.08, 1, 1, 1, '#a8434f', { flat: 1 });
    for (let i = 0; i < 5; i++) p.ball(0, .62 - i * .06, -.55 - i * .28, .42 - i * .075, c, { seg: 9 }); for (const [y, z, r, a] of [[2.62, -.3, .2, -.3], [2.2, -.68, .2, -.9], [1.35, -.62, .19, -1.1], [.92, -.85, .16, -.7]]) p.cone(0, y, z, r, r * 2.1, c2, { seg: 6, rx: a });
    for (const [x, y, z] of [[.55, 1.15, -.28], [-.56, .9, -.25], [.6, 2.3, -.25], [-.62, 2.1, -.2]]) p.ball(x, y, z, .16, c2, { seg: 7 });
    if (o.hat) { p.ball(0, 2.62, .12, .56, '#d8f0ff', { seg: 12, sy: .66 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.cone(Math.sin(a) * .48, 2.72, .12 + Math.cos(a) * .48, .18, .3, '#d8f0ff', { seg: 4, rx: PI }); } p.ball(.2, 2.86, .42, .12, '#4db3e6', { seg: 7 }); }
  };
  const leafy = p => { p.cyl(0, 0, 0, .045, .35, '#3f8f3a', { seg: 5 }); p.ball(0, .62, 0, .33, '#5cc54a', { seg: 9, sy: 1.1, sz: .25 }); p.cone(0, .66, 0, .325, .78, '#5cc54a', { seg: 9 }); p.box(0, .3, .1, .05, .85, .1, '#c9f0a0', { flat: 1 }); for (const e of [-1, 1]) for (const y of [.5, .75]) p.box(e * .02, y, .1, .04, .28, .1, '#c9f0a0', { rz: -e * .9, flat: 1 }); };
  const basket = w => p => {
    p.cyl(0, 0, 0, 1, 1.1, '#c98a4b', { r2: 1.25, seg: 14 }); for (const y of [.12, .95]) p.cyl(0, y, 0, 1.08 + y * .16, .14, '#e8b06c', { seg: 14 }); p.cyl(0, 1.02, 0, 1.12, .1, '#7c5034', { seg: 12 });
    // khăn phủ kín: rổ nào cũng giống nhau, bé phải đọc nhãn mới biết rổ nào có lá
    p.ball(0, 1.02, 0, 1.16, '#ff8a7a', { seg: 14, sy: .55 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(Math.sin(a) * 1.14, 1.04, Math.cos(a) * 1.14, .2, i % 2 ? '#fff6df' : '#ff8a7a', { seg: 7, sy: .8 }); } p.ball(0, 1.72, 0, .2, '#fff6df', { seg: 8 });
    p.sign(0, .2, 1.34, w, { w: 2.3, h: 1.4, bg: '#fff6e2', fg: '#6b3a1e', frame: '#8a5a34' });
  };
  const slipper = p => { p.soft(0, 0, 0, .62, .16, 1.25, '#ff5d6c', { b: .07 }); p.soft(0, .13, -.02, .5, .05, 1.1, '#ffd0d6', { b: .02 }); for (const s of [-1, 1]) p.cyl(s * .28, .12, .02, .07, .52, '#4d9de0', { seg: 6, rz: s * .85, rx: .55 }); p.ball(0, .42, .3, .12, '#ffd23f', { seg: 7 }); };
  // máy soi: màn hình lớn có hình bộ xương bạn khủng long con
  const XRAY = `<svg viewBox="0 0 160 110"><rect width="160" height="110" fill="#123a63"/><g fill="#1f5f95"><ellipse cx="80" cy="74" rx="45" ry="35"/><ellipse cx="80" cy="22" rx="30" ry="20"/><path d="M118 80C140 84 150 74 156 60C154 88 140 104 112 98Z"/></g><g fill="none" stroke="#bfe9ff" stroke-width="4" stroke-linecap="round"><path d="M44 56C34 70 36 90 46 100M116 56C126 70 124 90 114 100M54 48C44 60 42 84 52 103M106 48C116 60 118 84 108 103"/><path d="M68 30H92"/></g><g fill="#bfe9ff"><circle cx="69" cy="18" r="6"/><circle cx="91" cy="18" r="6"/></g></svg>`;
  const machine = p => {
    for (const s of [-1, 1]) { p.cyl(s * 3.5, 0, -.1, .3, 9.7, '#5b6478', { seg: 9 }); p.ball(s * 3.5, 9.8, -.1, .48, s < 0 ? '#ff5d6c' : '#7ed957', { seg: 9 }); p.cyl(s * 3.5, 0, -.1, .7, .3, '#2b3560', { seg: 12 }); }
    p.soft(0, 4.8, -.2, 7.6, 5.1, .5, '#ffcb45', { b: .22 }); p.sign(0, 5.1, .1, XRAY, { w: 6.6, h: 4.54, board: false });
    p.part(0, 5.3, .32, q => q.box(0, 0, 0, 6.5, .1, .04, '#8dffb0', { flat: 1 }), (g, t) => { g.position.y = 7.35 + Math.sin(t * 1.5) * 2; });
  };
  const COL = [['#ff9f55', '#ffd23f'], ['#b48cff', '#ff9fc4'], ['#5fb8f3', '#ffe07a']], ME = ['#6fce6a', '#ff8a5c'];

  async function steps(m, lv) {
    const B = C.blocks.museum, bx = B.x, bz = B.z, R = C.blocks.robot, P = C.player, L1 = lv === 1, NAME = one(MAIN[lv]), x = low(NAME[0]), caps = [...NAME].filter(c => c !== ' ' && c === up(c)), x2 = lv === 3 ? low(caps[1]) : null;
    const eaten = lv === 3 ? caps[1] : [...NAME][1], hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, bg = p => { p.catch(() => {}); return p; };
    const puff = (a, z, y = .4, n = 9, c = '#e8bd7c', r = .24) => { for (let i = 0; i < n; i++) { const t = i / n * 2 * PI, q = m.prop(p => p.ball(0, 0, 0, r, c, { seg: 6 }), a, y, z, { shadow: false }); q.move(a + Math.cos(t) * 1.9, 0, z + Math.sin(t) * 1.5, 480 + i * 25, 1.5).then(() => q.remove()).catch(() => {}); } };
    const spin = (g, ms = 700, k = 1) => bg(m.tween(ms, u => { g.rotation.z = u * 2 * PI * k; }));
    // ---- cảnh: hố cát, trứng đá trên ổ, bàn để mảnh chữ
    const EX = bx - 7.6, EZ = bz + 1.2, sand = m.prop(pit, bx, 0, bz + 7.2, { shadow: false }), nest = m.prop(p => nestOf(p, 1.6), EX, 0, EZ, { shadow: false }), eg = [m.prop(egg(false, undefined, undefined, true), EX, .1, EZ, { sr: 1.7 }), m.prop(egg(true), EX, 1.5, EZ, { shadow: false })];
    const wob = (k = 1, ms = 600) => bg(m.tween(ms, u => { const a = Math.sin(u * 6 * PI) * .09 * k * (1 - u); eg.forEach(e => { e.g.rotation.z = a; }); eg[1].g.position.x = EX - a * 1.4; }));
    const table = m.prop(p => { for (const s of [-1, 1]) p.box(s * 2.5, 0, 0, .3, .9, 1, '#8a5a34'); p.soft(0, .85, 0, 6.4, .22, 1.5, '#c98a4b', { b: .08 }); }, bx + 7, 0, bz + .9), finds = [];
    hold(); m.shot({ x: EX + 1.5, z: EZ + .6, y: 1.7, yaw: 0, dist: 10.5, pitch: .3 }); await wob(1.8, 1500); free();

    // 1. ĐÀO: nhặt mọi mảnh có chữ x (hoa và thường); mức 3 tìm hai chữ
    {
      const good = lv === 3 ? [up(x), x, up(x2), x2] : L1 ? [up(x), x, x] : [up(x), x, up(x), x], bad = L1 ? FAR[x] : lv === 2 ? NEAR[x] : some([...new Set([...NEAR[x], ...NEAR[x2]])].filter(c => ![x, x2].includes(low(c)) && !(low(c) === 'l')), 4);
      const spots = G.shuffle([[-9, 5.4], [-4.5, 4.7], [0, 5.2], [4.5, 4.7], [9, 5.4], [-7, 9.4], [-2.6, 8.8], [2.6, 8.8], [7, 9.4]]).map(([a, c]) => ({ x: bx + a, z: bz + c }));
      await m.collect({ key: 'dao-' + ascii(x + (x2 || '')), label: `Đào mảnh có chữ ${[x, x2].filter(Boolean).map(c => up(c) + ' ' + c).join(', ')}`, spots, items: [...good.map(c => ({ ok: true, c, build: mound(c) })), ...bad.map(c => ({ ok: false, c, build: mound(c) }))], shot: { x: bx, z: bz + 7, y: 1.4, yaw: 0, dist: 22, pitch: .62 },
        ask: lv === 3 ? S.dig2(x, x2) : S.dig(x), explain: o => [S.is(o.c), lv === 3 ? S.look2(x, x2) : S.look(x)],
        found: async o => {
          const a = P.x, z = P.z - .9, sv = m.prop(shovel, a + 1, .5, z + .4, { shadow: false }), i = finds.length, t = m.prop(tile(o.c, '#efe0c0', .82), a, .2, z, { shadow: false }); finds.push(t); puff(a, z);
          bg(m.tween(420, u => { sv.g.rotation.z = Math.sin(u * PI * 3) * .5; }).then(() => sv.remove())); wob(.8); await Promise.all([t.move(bx + 4.9 + i * 1.4, 1.02, bz + .9, 700, 3), m.say(S.got(o.c))]);
        } });
    }

    // 2. GHÉP XƯƠNG THÀNH CHỮ HOA
    const def = LET[x], total = lv + 3, SX = bx, SZ = bz + 2.2, slab = m.prop(p => { p.soft(0, 0, 0, 5.4, 6, .8, STONE, { b: .3 }); p.box(0, .5, .38, 4.6, 5, .06, '#8f8170', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * 2.7, .2, .4, .5, '#c9b79c', { seg: 8, sy: .7 }); if (L1) def.need.forEach(k => { const pts = BN[k][1]; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], q = [(a - .5) * BW, b / 1.4 * BH, (c - .5) * BW, d / 1.4 * BH], len = Math.hypot(q[2] - q[0], q[3] - q[1]); p.box(q[0], 1 + q[1], .43, .34, len + .1, .04, '#5f5347', { rz: Math.atan2(q[0] - q[2], q[3] - q[1]), flat: 1 }); } }); }, SX, 0, SZ, { sr: 2.4 });
    const small = lv === 2 ? m.prop(tile(x, '#efe0c0', 1.25), SX - 4.6, 0, SZ + .2) : null, bones = {}; let on = new Set();
    const home = k => [bones[k].hx, .75, bones[k].hz], slot = [SX, 1, SZ + .62];
    const put = async (k, v, ms = 480) => { const b = bones[k]; v ? on.add(k) : on.delete(k); const s0 = b.g.scale.x, s1 = v ? 1 : .43, to = v ? slot : home(k); bg(m.tween(ms, u => b.g.scale.setScalar(s0 + (s1 - s0) * u))); await b.move(...to, ms, 1.4); };
    await m.make({ key: 'xuong-' + x, label: `Ghép chữ ${up(x)} bằng xương`, shot: { y: 2.3, z: -1.4, dist: 21, pitch: .44 },
      build: a => {
        const ks = G.shuffle([...def.need, ...some(def.no, total - def.need.length)]);
        ks.forEach((k, i) => { const px = (i - (ks.length - 1) / 2) * 3.7, pd = a.pad(px, .9, '', () => put(k, !on.has(k)), { build: p => { p.cyl(0, 0, 0, 1.6, .16, INK, { seg: 22 }); p.cyl(0, .06, 0, 1.45, .14, ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff', '#ffb98a'][i], { seg: 22, flat: 1 }); p.soft(0, .2, -.75, 2, 2.55, .24, STONE, { b: .1 }); p.box(0, .36, -.64, 1.7, 2.22, .04, '#6f6355', { flat: 1 }); }, pad: false, y: 2.2, r: 1.6 }); bones[k] = m.prop(piece(k), pd.x, .5, pd.z - .42, { s: .43, shadow: false }); bones[k].hx = pd.x; bones[k].hz = pd.z - .42; bones[k].y0 = .75 + .14; bones[k].g.position.y = .89; });
      },
      check: () => { const e = [...on].find(k => !def.need.includes(k)), f = def.need.find(k => !on.has(k)); return e ? { e } : f ? { f } : true; }, reset: () => { [...on].forEach(k => bg(put(k, false, 300))); },
      wrong: () => { const bad = Object.keys(bones).find(k => !def.need.includes(k)); bg(put(def.need[0], true, 60)); bg(put(bad, true, 60)); }, solve: async fast => { for (const k of def.need) if (!on.has(k)) { await put(k, true, fast ? 60 : 700); if (!fast) await m.nap(200); } },
      ask: [S.start(x), T.bone], explain: r => [r.e ? S.extra(x, r.e) : S.miss(x, r.f), def.say], brief: () => [def.say] });
    Object.keys(bones).forEach(k => on.has(k) || bones[k].remove()); if (small) small.remove();

    // ---------- trứng nở: bạn khủng long con tưởng bé là mẹ, rồi nuốt mất một mảnh chữ
    hold(); slab.remove(); Object.values(bones).forEach(b => b.remove()); C.pal.spot = { x: EX + 8, z: EZ + .6 }; m.shot({ x: EX + 2.8, z: EZ + 1, y: 2, yaw: 0, dist: 11, pitch: .28 }); await m.walk(EX + 5.6, EZ + 2.4); P.yaw = -1.7;
    G.sfx('pop'); await wob(2.4, 1100); G.sfx('star'); eg[0].remove(); eg[0] = m.prop(egg(false), EX, .1, EZ, { sr: 1.7 });
    const baby = m.prop(dino(...ME, { hat: true }), EX, .9, EZ, { shadow: false }), be = { mode: 'stay', x: EX, z: EZ, yaw: .4, s: 1, trail: [], hop: 0, lift: 0 }; baby.g.rotation.y = .4;
    eg[1].move(EX - 2.6, 0, EZ - 1.4, 700, 2.6).catch(() => {}); spin(eg[1].g, 700, .35); puff(EX, EZ, 2, 8, '#d8f0ff', .2); await baby.move(EX, 1.35, EZ, 500, 1.2);
    await m.say(T.ma, 'be'); await baby.move(EX + 2.3, 0, EZ + 1.4, 600, 1.8); be.x = EX + 2.3; be.z = EZ + 1.4;
    await Promise.all([m.say(T.ma2), m.tween(1200, u => { baby.g.position.y = .14 + Math.abs(Math.sin(u * PI * 3)) * .5; baby.g.rotation.y = .4 + u * .8; })]);
    const crumb = m.prop(tile('', '#efe0c0', .8), EX, 1.4, EZ, { shadow: false }); await crumb.move(EX + 1.2, 3.8, EZ + 1.4, 450, .8); G.sfx('pop');
    await Promise.all([crumb.move(EX + 2.5, 1.5, EZ + 2, 330), m.tween(330, u => crumb.g.scale.setScalar(1 - u * .85))]); crumb.remove(); bg(m.tween(700, u => { const k = 1 + Math.sin(u * PI * 3) * .14; baby.g.scale.set(k, 2 - k, k); }));
    await m.say(T.eat);
    // đi theo bé như vịt con: bước đúng dấu chân của bé
    const tick = () => {
      if (be.mode !== 'follow') return; const t = be.trail, e = t[t.length - 1]; if (!e || Math.hypot(P.x - e[0], P.z - e[1]) > .4) t.push([P.x, P.z]); let go = null; while (t.length > 7) go = t.shift(); if (go) be.to = go; if (!be.to) return;
      const dx = be.to[0] - be.x, dz = be.to[1] - be.z, d = Math.hypot(dx, dz); if (d > 14) { be.x = be.to[0]; be.z = be.to[1]; } else if (d > .1) { const v = Math.min(d, .05 + d * .16); be.x += dx / d * v; be.z += dz / d * v; be.yaw = Math.atan2(dx, dz); be.hop += .32; } else be.hop = 0;
      baby.g.position.set(be.x, .14 + Math.abs(Math.sin(be.hop)) * .38, be.z); baby.g.rotation.y = be.yaw; baby.x = be.x; baby.z = be.z; baby.y0 = .14;
    };
    C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); const follow = () => { be.trail = []; be.to = null; be.mode = 'follow'; }, sit = async (a, z, yaw = 0, ms = 500) => { be.mode = 'stay'; baby.x = be.x; baby.z = be.z; baby.y0 = .14; await baby.move(a, 0, z, ms, .8); be.x = a; be.z = z; be.yaw = yaw; baby.g.rotation.y = yaw; };
    C.pal.spot = null; eg.forEach(e => e.remove()); nest.remove(); finds.forEach(t => t.remove()); free();

    // 3. SOI BỤNG ở Xưởng Robot
    {
      follow(); const rx = R.x, rz = R.z, mc = m.prop(machine, rx, 0, rz + .6, { sr: 2.4 }), gl = m.prop(p => p.sign(0, -1.25, 0, eaten, { w: 2.5, h: 2.5, bg: 'none', fg: '#8dffb0', board: false }), rx, 6.3, rz + 1, { shadow: false }); if (lv === 3) gl.g.rotation.z = PI;
      await m.go('robot', { say: T.go, icon: '🩻' }); hold(); const view = { x: rx, z: rz + 5, y: 4.8, yaw: 0, dist: 21, pitch: .27 }; m.shot(view); await sit(rx + 5.4, rz + 1.2, -.2); const want = eaten === low(eaten) ? up(eaten) : low(eaten);
      await m.choose({ key: 'bung-' + ascii(eaten) + (lv === 3 ? '-hoa' : ''), label: `Chữ cùng tên với ${eaten}`, at: 'robot', shot: view, options: [want, ...BELLY[eaten]].map(c => ({ ok: c === want, c, html: c, y: 2.4 })),
        ask: again => m.say([...(again ? [] : [T.ray]), ...(L1 ? [S.belly(eaten), T.ray1] : [lv === 2 ? T.ray2 : T.ray3])], 'nrobot'), explain: o => m.say([S.is(o.c), S.belly(eaten), HINT[eaten]], 'nrobot'), brief: o => m.say([S.is(o.c), HINT[eaten]], 'nrobot'), after: () => m.say(T.leaf, 'nrobot') });
      mc.remove(); gl.remove(); follow(); await m.go('museum', { say: T.back, icon: '🌿' });
    }

    // 4. (mức 2, 3) NHẶT LÁ: đọc chữ "lá" viết hoa hay viết thường đều là lá
    const BX = bx - 3.4, BZ = bz + 2; hold(); await sit(BX, BZ, .35);
    const munch = async (n, k) => { for (let i = 0; i < n; i++) { const t = m.prop(leafy, P.x + (i - 1) * .5, 2.4, P.z, { s: 1.3, shadow: false }); bg(t.move(be.x + .2, 1.5, be.z + .8, 520 + i * 90, 1.6).then(() => t.remove())); } await m.nap(620); G.sfx('pop'); const s0 = be.s, s1 = be.s = Math.min(1.6, be.s + k); await m.tween(420, u => { const s = s0 + (s1 - s0) * u + Math.sin(u * PI) * .1; baby.g.scale.set(s, 1 + (s - 1) * .45, s); }); };
    if (!L1) {
      const good = lv === 2 ? ['LÁ', 'Lá', 'lá'] : ['LÁ', 'Lá', 'lá', 'LÁ'], bad = lv === 2 ? some(['cá', 'Đá', 'MÁ', 'LA'], 3) : some(['LẠ', 'la', 'Là', 'LẢ', 'Cá', 'ĐÁ'], 4);
      const spots = G.shuffle([[-8.8, 4.6], [.4, 4.2], [4.8, 4.2], [9.2, 4.6], [-6.8, 10], [-2.2, 10], [2.5, 10], [7, 10]]).map(([a, c]) => ({ x: bx + a, z: bz + c }));
      await m.collect({ key: 'la-' + lv, label: 'Tìm chữ LÁ, Lá, lá', spots, items: [...good.map(w => ({ ok: true, w })), ...bad.map(w => ({ ok: false, w }))].map(o => ({ ...o, build: basket(o.w) })), shot: { x: bx, z: bz + 6.4, y: 1.4, yaw: 0, dist: 22, pitch: .64 },
        ask: T.la, explain: o => [S.word(o.w), T.la1], brief: o => [S.word(o.w), T.la2], found: () => munch(3, .13) });
    }

    // ---------- ợ một tiếng thật to: chữ bay ra, cả chiếc dép của cô Khỉ
    hold(); m.shot({ x: BX + 1.6, z: BZ + .8, y: 1.9, yaw: 0, dist: 10.5, pitch: .26 }); C.pal.spot = { x: BX + 7, z: BZ + .2 }; await Promise.all([m.walk(BX + 4.8, BZ + 1.4), m.npcTo('nmuseum', BX - 3.6, BZ + 1.2, 7)]); P.yaw = -1.7; if (L1) await Promise.all([m.say(T.la0), munch(4, .3)]);
    be.s = Math.max(be.s, 1.45); bg(m.tween(500, u => baby.g.scale.set(1 + (be.s - 1) * u, 1 + (be.s - 1) * .45 * u, 1 + (be.s - 1) * u)));
    await Promise.all([m.say(T.no), m.tween(1500, u => { baby.g.rotation.z = Math.sin(u * 40) * .07 * u; baby.g.position.y = .14 + Math.abs(Math.sin(u * 22)) * .16 * u; })]); baby.g.rotation.z = 0; baby.g.position.y = .14;
    const boom = m.label('<div style="font-size:120px;font-weight:900;color:#ff5d6c;-webkit-text-stroke:6px #fffaf0;paint-order:stroke fill;transform:rotate(-8deg)">Ợ!</div>', { x: BX + 2.6, y: 2.7, z: BZ + .4 }, { far: 300, max: 1 }); G.sfx('win');
    const out = m.prop(tile(eaten, '#efe0c0', 1.15), be.x + .2, 1.7, be.z + 1, { shadow: false }), dep = m.prop(slipper, be.x, 1.7, be.z + 1, { shadow: false }); for (let i = 0; i < 7; i++) { const t = m.prop(leafy, be.x, 1.6, be.z + 1, { shadow: false }), a = i / 7 * 2 * PI; bg(t.move(be.x + Math.cos(a) * 4, 0, be.z + 1.4 + Math.sin(a) * 1.8, 900, 2.6).then(() => m.nap(700)).then(() => t.remove())); spin(t.g, 900); }
    bg(m.tween(260, u => baby.g.scale.set(be.s + (1 - be.s) * u, 1, be.s + (1 - be.s) * u))); spin(out.g, 900); spin(dep.g, 900, -2);
    await Promise.all([out.move(BX + 2, 0, BZ + 2.6, 900, 3), dep.move(BX - 2.6, 0, BZ + 2.4, 1000, 3.4), m.say(T.burp, 'be')]); boom.remove(); const cog = C.who('nmuseum'); if (cog) cog.anim = 'cheer'; await m.say(T.shoe); if (cog) cog.anim = 'idle';
    be.s = 1; baby.g.scale.setScalar(1); out.remove(); dep.remove(); C.pal.spot = null; bg(m.npcTo('nmuseum', bx - 12.6, bz + 6, 7));

    // 5. GHÉP TÊN lên bảng đá
    const cs = [...NAME].map((c, i) => ({ c, i })).filter(o => o.c !== ' '), NL = NAME.length, slotX = i => bx + (i - (NL - 1) / 2) * 1.75, BY = 5.3, NZ = bz + .3;
    const board = m.prop(p => { const w = Math.max(7, NL * 1.75 + 1.6); for (const s of [-1, 1]) { p.cyl(s * (w / 2 - .5), 0, -.1, .3, BY + .3, BONE, { seg: 9 }); for (const e of [-1, 1]) { p.ball(s * (w / 2 - .5) + e * .26, .2, -.1, .36, BONE, { seg: 8 }); p.ball(s * (w / 2 - .5) + e * .26, BY + 2.75, -.1, .36, BONE, { seg: 8 }); } } p.soft(0, BY - .3, 0, w, 2.9, .6, STONE, { b: .25 }); cs.forEach(o => p.box(slotX(o.i) - bx, BY + .1, .28, 1.5, 2, .05, '#8f8170', { flat: 1 })); }, bx, 0, NZ, { sr: 2.5 });
    await sit(bx - 10.9, bz + 2.6, .5); const extra = L1 ? up(one(['m', 'o', 's'])) : lv === 2 ? x : x2;
    await m.order({ key: 'ten-' + ascii(NAME), label: `Ghép tên ${NAME}`, panel: true, gap: L1 ? 6 : lv === 2 ? 5.2 : 4.4, items: [...cs.map((o, k) => ({ html: o.c, c: o.c, pos: k, i: o.i, y: 2.6 })), { html: extra, c: extra, y: 2.6 }], ask: S.name(NAME), explain: (o, k) => (o.c !== cs[k].c && low(o.c) === low(cs[k].c) ? (lv === 3 ? T.cap2 : T.cap) : [S.is(o.c), S.need(cs[k].c)]), brief: (o, k) => [S.need(cs[k].c), T.left],
      placed: async o => { const t = m.prop(tile(o.c, '#ffd97a'), P.x, 2.4, P.z, { shadow: false }); await t.move(slotX(o.i), BY + .18, NZ + .5, 520, 1.6); G.sfx('star'); }, after: S.read(NAME) });

    // 6. ĐỌC TÊN: đưa ba em về đúng ổ
    const kin = L1 ? (l => l.slice(0, 3))(G.shuffle(KIN[1].filter(n => low(n[0]) !== x))) : one(KIN[lv].filter(l => low(l[0][0]) !== x && low(l[0][0]) !== x2 && !l.includes(NAME))), look = Object.fromEntries(kin.map((n, i) => [n, COL[i]]));
    await m.sort({ key: 'doc-ten-' + kin.map(ascii).join('_'), label: `Đọc tên: ${kin.join(', ')}`, skill: 'tv.van', panel: true, gap: 7, bins: kin.map(n => ({ id: n, build: p => { p.at(0, 0, -2.3, 0, q => { nestOf(q, 1.35); q.at(0, .1, 0, 0, egg(false, '#fff1d8', '#ffb35c'), .72); }); p.sign(0, .22, -.75, n, { w: lv === 3 ? 4 : 3.2, h: 1.35, bg: '#fffaf0', fg: INK, frame: '#8a5a34' }); } })),
      items: kin.map(n => ({ n, bin: n, build: p => p.at(0, 0, 0, 0, dino(...look[n]), .52) })), ask: T.kin, show: o => m.say(S.me(o.n), 'be'), explain: (o, b) => [S.nest(b.id), S.his(o.n), L1 ? S.start(low(o.n[0])) : lv === 2 ? S.mid(o.n) : S.two(o.n)], brief: (o, b) => [S.nest(b.id), S.his(o.n)],
      placed: async o => { const t = m.prop(dino(...look[o.n]), P.x, 2.6, P.z, { s: .8, shadow: false }); t.kin = 1; finds.push(t); await t.move(P.x, .95, P.z - 2.4, 520, 1.4); } });
    finds.forEach(t => t.kin && t.remove());

    // ---------- kết: cả bốn bạn nhảy múa dưới bảng tên
    hold(); m.shot({ x: bx, z: bz + 2.4, y: 3.7, yaw: 0, dist: 17.5, pitch: .2 }); table.remove(); const dance = kin.map((n, i) => { const a = bx + [-6.6, 4, 7.4][i], z = bz + [4.4, 3, 4.6][i]; m.prop(p => p.sign(0, 0, 0, n, { w: lv === 3 ? 2.5 : 1.8, h: .85, bg: '#ffd23f', fg: INK, frame: '#8a5a34' }), a, .1, z + 1.3, { shadow: false }); return m.prop(dino(...look[n]), a, 0, z, { s: .85 }); });
    C.pal.spot = { x: bx - 9.6, z: bz + 3 }; await Promise.all([sit(bx - 2.4, bz + 3, .3, 700), m.walk(bx + .6, bz + 5)]); P.yaw = 0; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); bg(m.play('cheer', 2600));
    range(12).forEach(i => { const a = bx - 8 + i * 1.45, t = m.prop(i % 3 ? p => p.ball(0, 0, 0, .3, ['#ff5d6c', '#ffd23f', '#5fb8f3', '#7ed957'][i % 4], { seg: 7 }) : p => bone(p, [[.5, 0], [.5, 1.4]], 1, 1, .12), a, 9 + (i % 4), bz + 2 + (i % 3), { shadow: false }); spin(t.g, 1900); bg(t.move(a, .2, bz + 3 + (i % 3) * 1.4, 1700 + (i % 4) * 200)); });
    await Promise.all([m.say(T.bye, 'be'), m.tween(2400, u => { [baby, ...dance].forEach((d, i) => { d.g.position.y = .14 + Math.abs(Math.sin(u * PI * 5 + i * .8)) * .7; d.g.rotation.y = Math.sin(u * PI * 4 + i) * .5; }); })]); void sand; void board;
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = new Set([...Object.values(T), ...Object.values(HINT), ...Object.values(LET).map(l => l.say)]), add = (...l) => l.forEach(s => o.add(s)), all = Object.keys(NM);
    for (const c of all) for (const k of [c, up(c)]) add(S.is(k), S.got(k), S.need(k), S.belly(k));
    for (const c of Object.keys(LET)) { add(S.dig(c), S.look(c), S.start(c)); LET[c].no.forEach(k => add(S.extra(c, k))); LET[c].need.forEach(k => add(S.miss(c, k))); }
    for (const n of MAIN[3]) { const [a, b] = n.split(' ').map(w => low(w[0])); add(S.dig2(a, b), S.look2(a, b)); }
    for (const w of ['cá', 'đá', 'má', 'la', 'lạ', 'là', 'lả']) add(S.word(w));
    for (const n of Object.values(MAIN).flat()) add(S.name(n), S.read(n)); for (const n of [...KIN[1], ...KIN[2].flat(), ...KIN[3].flat()]) add(S.me(n), S.nest(n), S.his(n)); KIN[1].forEach(n => add(S.start(low(n[0])))); KIN[2].flat().forEach(n => add(S.mid(n))); KIN[3].flat().forEach(n => add(S.two(n)));
    return [...o];
  };

  C.mission({ id: 'timchu', kid: 'bum', area: 'tv', skill: 'tv.hoa', title: 'Quả trứng đá không tên', icon: '🦕', giver: 'nmuseum', levels: 3, total: [5, 6, 6], steps, lines,
    story: h => [`${h} ơi, cô đào được một quả trứng đá khổng lồ!`, 'Tên bạn ấy khắc trên các mảnh đá. Con làm nhà khảo cổ nhé?'], end: 'Cám ơn nhà khảo cổ tài ba! Bạn nào cũng có tên rồi.' });
})();


// ===== Truyện "Trạm vũ trụ gọi Trái Đất" (4 chặng: tramvutru1 tới tramvutru4), đồ dùng chung nằm ở đầu file này =====
// Trạm Sao Mai gọi về, lời nào cũng bị đứt thành ba âm, và cứ có ai gõ cốc cốc ngoài vách. Bí mật: sao chổi con tên Xẹt muốn rủ chơi, cái đuôi mắc vào ăng ten nên lời bị đứt.
// Mỗi chặng bắt được một âm của Xẹt: f, u, n. Chặng 4 ghép lại thành "fun".
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', NAVY = '#26336b', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffd23f', TEAL = '#3fc1c0', SKY = '#8fe0ff', GREY = '#8d9bb8', ICE = '#bdf3ff';
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', j: 'juh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', v: 'vvv', w: 'wuh', x: 'ks', y: 'yuh', z: 'zzz' };
  const K = (C.TVT = { SND, S: l => EN(SND[l]), CODE: ['f', 'u', 'n'] });
  const eyes = (p, y, z, d, r) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 9, sy: 1.15 }); p.ball(s * d + r * .3, y + r * .4, z + r * .75, r * .36, '#ffffff', { seg: 6, flat: 1 }); } };

  // ---------- Đội trưởng Tô Tô: chim cánh cụt phi hành gia trên trạm
  K.TOTO = { kind: 'duck', color: '#33427f', top: '#fbfaff', bottom: '#fbfaff', sleeve: '#fbfaff', shoes: '#ff9f43', tail: false,
    extraHead(p) {
      for (const s of [-1, 1]) p.ball(s * .2, .56, .3, .36, '#ffffff', { seg: 12, sz: .92 }); eyes(p, .64, .63, .2, .09); for (const s of [-1, 1]) p.ball(s * .38, .42, .55, .09, '#ff9fb2', { seg: 7, sz: .4 });
      p.ball(0, 1.08, -.02, .5, RED, { seg: 14, sy: .42 }); p.box(0, 1.04, .42, .5, .07, .34, RED, { rx: .15 }); p.sign(0, 1.06, .5, '⭐', { w: .26, h: .26, bg: 'none', board: false });   // mũ đội trưởng
      for (const s of [-1, 1]) p.cyl(s * .58, .56, 0, .19, .13, GOLD, { rz: -s * PI / 2, seg: 12 });   // tai nghe
    },
    extraBody(p) { p.ring(0, 1.46, 0, .36, .09, RED, { rx: PI / 2, seg: 16 }); p.soft(0, .86, .4, .54, .36, .15, '#dfe6f7', { b: .05 }); [RED, GOLD, '#6ed36a'].forEach((c, i) => p.ball((i - 1) * .16, 1.08, .56, .055, c, { seg: 7 })); p.cyl(0, .74, 0, .51, .1, NAVY, { seg: 14 }); } };

  // ---------- Xẹt: sao chổi con. Mặt hướng +z, đuôi kéo lên và ra sau. Cao chừng 2,4, giữa đầu ở y = 0,9
  K.xet = (p, o = {}) => {
    p.ball(0, .9, 0, .85, ICE, { seg: 18, top: '#ffffff' }); eyes(p, 1.02, .78, .28, .15); for (const s of [-1, 1]) p.ball(s * .52, .76, .62, .14, '#ff9fd0', { seg: 8, sz: .4 }); p.ball(0, .72, .8, .15, '#e0457b', { seg: 9, sy: .75, sz: .4 }); p.ball(0, .66, .84, .08, '#ff9fb2', { seg: 6, sz: .4 });
    for (const [a, b, r] of [[-.75, 1.35, .17], [.7, .5, .13], [.68, 1.45, .12]]) p.ball(a, b, .1, r, '#8fdcf5', { seg: 7 });
    if (o.tail !== false) [[0, '#7fe3ff', 5], [.5, '#c7a6ff', 4], [-.5, '#ffd76e', 4]].forEach(([dx, c, n]) => { for (let i = 0; i < n; i++) p.ball(dx * (1 + i * .35), 1.15 + i * .3, -.55 - i * .52, .46 - i * .075, c, { seg: 8, sz: 1.5 }); });
    for (let i = 0; i < 3; i++) p.ball((i - 1) * .24, 1.76 + (i === 1 ? .14 : 0), .05, .17, '#ffffff', { seg: 7, sy: 1.5 });
  };

  // ---------- Trạm Sao Mai (mô hình): rộng chừng 9, giữa trạm ở y = 2,2. o.stuck: đuôi Xẹt quấn ăng ten; o.dark: đèn cửa sổ tắt; o.num: [a, b, c] số trên ba cửa cập bến
  K.station = (p, o = {}) => {
    p.cyl(-2.1, 2.2, 0, .95, 4.2, CREAM, { rz: -PI / 2, seg: 18 }); for (const x of [-1.6, 0, 1.6]) p.cyl(x - .13, 2.2, 0, 1.01, .26, x ? TEAL : RED, { rz: -PI / 2, seg: 18 });
    p.ball(0, 2.2, 0, 1.45, '#ffffff', { seg: 18 }); p.ring(0, 2.2, .1, 1.42, .17, GOLD, { seg: 26 }); for (const s of [-1, 1]) p.ball(s * 2.2, 2.2, 0, 1, CREAM, { seg: 14 });
    p.cyl(0, 2.2, 1.18, .74, .3, NAVY, { rx: PI / 2, seg: 18 }); p.cyl(0, 2.2, 1.4, .6, .14, o.dark ? '#4a5380' : '#fff2b0', { rx: PI / 2, seg: 18, flat: 1 });
    for (const s of [-1, 1]) for (const k of [0, 1]) p.cyl(s * (1.65 + k * .62), 2.35, .84 - k * .02, .2, .16, o.dark ? '#4a5380' : SKY, { rx: PI / 2, seg: 10, flat: 1 });
    for (const s of [-1, 1]) { p.box(s * 3.55, 2.14, 0, 1.1, .12, .12, GREY); for (const k of [0, 1]) { p.box(s * (4 + k * .1), 2.2 + (k ? -1.75 : .15), .02, 1.7, 1.6, .1, '#3f63c9'); for (let i = 1; i < 3; i++) { p.box(s * (4 + k * .1), 2.2 + (k ? -1.75 : .15) + i * .53, .08, 1.7, .05, .04, '#a9c4ff'); p.box(s * (4 + k * .1) - .85 + i * .57, 2.2 + (k ? -1.75 : .15), .08, .05, 1.6, .04, '#a9c4ff'); } } }
    p.cyl(0, 3.5, 0, .09, 1.5, GREY, { seg: 6 }); p.ball(0, 5.05, 0, .2, RED, { seg: 8 }); p.cyl(.95, 3.1, 0, .07, .9, GREY, { seg: 6, rz: -.5 }); p.cyl(1.35, 3.85, 0, .12, .34, CREAM, { seg: 14, r2: .62, rz: -.5, rx: .3 });
    if (o.stuck) { for (let i = 0; i < 16; i++) { const a = i * .85; p.ball(sin(a) * .32, 3.6 + i * .085, cos(a) * .32, .16, ['#7fe3ff', '#c7a6ff', '#ffd76e'][i % 3], { seg: 6 }); } }
    if (o.num) o.num.forEach((n, i) => { const x = (i - 1) * 2.2; p.cyl(x, .35, .5, .55, .5, GOLD, { rx: PI / 2, seg: 14 }); p.sign(x, .02, 1.04, String(n), { w: .74, h: .66, board: false, bg: CREAM }); });
  };

  // ---------- màn hình gọi điện: khung to, trong có Tô Tô. Trả { talk(m.say của Tô Tô), v, anim, bug(v) làm nhiễu, g, remove }
  K.screen = p => { p.soft(0, 0, 0, 5.4, .5, 1.6, NAVY, { b: .14 }); p.soft(0, .4, -.45, 5, 4.4, .5, NAVY, { b: .2 }); p.box(0, .75, -.24, 4.4, 3.7, .1, '#1c2a66', { top: '#5b7fe0', flat: 1 }); for (const [x, y, r] of [[-1.7, 3.9, .07], [1.6, 3.6, .09], [-1.4, 2.4, .05], [1.8, 2.2, .06], [.9, 4.1, .05]]) p.ball(x, y, -.16, r, '#fff6c9', { seg: 5, flat: 1 }); for (let i = 0; i < 5; i++) p.ball(-1.6 + i * .8, .28, .82, .13, [RED, GOLD, '#6ed36a', SKY, '#b48cff'][i], { seg: 7 }); for (const s of [-1, 1]) { p.cyl(s * 1.6, 4.7, -.45, .06, 1.1, GREY, { seg: 5, rz: -s * .4 }); p.ball(s * 2.03, 5.72, -.45, .17, GOLD, { seg: 7 }); } };
  K.actor = (m, look, x, y, z, o = {}) => { const r = m.prop(() => { }, x, y, z, { ry: o.ry || 0, s: o.s || 1, shadow: o.shadow }), v = C.villager(look); r.v = v; r.anim = o.anim || 'idle'; r.g.add(v.g); const k = t => v.pose(r.anim, t); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); const rm = r.remove; r.remove = () => { C.W.ticks.delete(k); rm(); }; return r; };
  K.call = (m, x, z, o = {}) => {
    const y = o.y || 0, s = o.s || 1, ry = o.ry || 0, box = m.prop(K.screen, x, y, z, { ry, s }), t = K.actor(m, K.TOTO, x + sin(ry) * .35 * s, y + .62 * s, z + cos(ry) * .35 * s, { ry, s: s * 1.35, shadow: false }); let bug = false; const k = now => { t.g.position.x = t.x + (bug ? sin(now * 38) * .05 : 0); t.g.scale.x = s * 1.35 * (bug && sin(now * 9) > .7 ? .82 : 1); }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k));
    return { v: t, box, bug: b => { bug = b; }, async talk(l) { t.anim = 'talk'; try { await m.say(l, 'toto'); } finally { t.anim = 'idle'; } }, anim: a => { t.anim = a; }, remove() { C.W.ticks.delete(k); t.remove(); box.remove(); } };
  };

  // ---------- bảng mật mã ba ô: n ô đầu đã có chữ (f, u, n)
  K.board = (p, n = 0) => { p.box(0, 1.05, 0, 4.9, 1.9, .22, NAVY); p.box(0, 1.17, .08, 4.6, 1.66, .12, '#ffe9b8'); for (const s of [-1, 1]) p.cyl(s * 2, 0, 0, .12, 1.2, '#7a5236', { seg: 7 }); for (let i = 0; i < 3; i++) p.sign((i - 1) * 1.48, 1.34, .2, i < n ? K.CODE[i] : '?', { w: 1.26, h: 1.32, board: false, bg: i < n ? '#ffffff' : '#d9d2ea', fg: i < n ? '#e0457b' : '#8a7fb0' }); p.ball(-2.35, 3, 0, .2, GOLD, { seg: 7 }); p.ball(2.35, 3, 0, .2, GOLD, { seg: 7 }); };

  // ---------- tiếng: cốc cốc cốc ngoài vách, bíp của trạm, và một âm bí mật của Xẹt
  const note = (...a) => { if (!G.MUTE && G.BK && G.BK.note) G.BK.note(...a); };
  K.note = note; K.beep = async m => { for (const f of [880, 1175, 880]) { note(f, .12, 'sine', .14); await m.nap(170); } };
  K.knock = async m => { for (let i = 0; i < 3; i++) { note(190, .09, 'triangle', .5, 110); G.sfx('pop'); await m.nap(330); } };
  // đọc một từ bị đứt thành ba âm: await K.broken(m, 'map')
  K.broken = async (m, w) => { for (const l of w) await m.say(K.S(l), 'toto'); };
  // khai báo mọi câu tiếng Anh của một nhóm từ: ...K.enLines(['map', 'sun'])
  K.enLines = ws => [...new Set(ws.flatMap(w => [EN(w), ...[...w].map(K.S)]))];
  // tên lửa hàng nhỏ, cao 5,2, cửa mặt +z
  K.rocket = (p, o = {}) => { const c = o.color || TEAL; p.cyl(0, .7, 0, 1.05, 2.7, CREAM, { seg: 18, r2: 1 }); p.cyl(0, .95, 0, 1.09, .3, c, { seg: 18 }); p.cyl(0, 3.4, 0, 1, .95, c, { seg: 18, r2: .55 }); p.cyl(0, 4.35, 0, .55, .7, c, { seg: 18, r2: .05 }); p.ball(0, 5.08, 0, .14, GOLD, { seg: 7 }); p.cyl(0, 2.55, .82, .46, .24, GOLD, { rx: PI / 2, seg: 14 }); p.cyl(0, 2.55, .98, .34, .12, SKY, { rx: PI / 2, seg: 14, flat: 1 }); for (let i = 0; i < 3; i++) p.at(0, 0, 0, i * 2 * PI / 3 + PI, q => { q.box(0, .35, 1.12, .16, 1.35, .85, c, { rx: .3 }); q.box(0, 0, 1.3, .2, .55, .5, GOLD); }); p.cyl(0, .4, 0, .7, .34, GREY, { seg: 12, r2: .9 }); };
})();

// ===== Chặng 1: "Trạm vũ trụ gọi Trái Đất". Bum làm nhân viên tổng đài của chú Tí Sao =====
// Chỉnh sóng (make), nghe ba âm rồi nhặt vật trạm gọi (collect), chở trạm chuyển sóng đi dựng (lái xe; mức 2, 3 chọn đúng nơi có đủ khúc cột), xếp âm mở khoá (order), lấy pin cho hai hộp (count), tìm chữ của âm bí mật (choose).
// Mức 1 có vạch đích và chữ để nhìn; mức 2 chỉ nghe, tìm số còn thiếu; mức 3 vặn đúng hai lần, tự đọc chữ, tính hai bước.
(function () {
  const C = G.CITY, K = C.TVT, EN = C.EN, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', NAVY = '#26336b', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffd23f', TEAL = '#3fc1c0', SKY = '#8fe0ff', GREY = '#8d9bb8', GREEN = '#7ed957';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), cap = s => s[0].toUpperCase() + s.slice(1), quiet = p => { p.catch(() => {}); };
  const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ---------- bảy vật trạm gọi, mặt quay về +z, cao chừng 1,8
  const eyes = (p, y, z, d, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .75, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const W = {
    sun: ['☀️', p => { p.ball(0, 1.05, 0, .66, GOLD, { seg: 16, top: '#ffe680' }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(sin(a) * .74, 1.05 + cos(a) * .74, 0, .15, i % 2 ? .3 : .46, '#ff9f2e', { seg: 5, rz: -a }); } eyes(p, 1.15, .6, .22, .1); p.ball(0, .88, .61, .14, '#e8604c', { seg: 8, sy: .6, sz: .4 }); for (const s of [-1, 1]) p.ball(s * .4, .92, .5, .1, '#ff9fb2', { seg: 7, sz: .4 }); }],
    map: ['🗺️', p => { for (let i = 0; i < 4; i++) p.box(-.93 + i * .62, .15, 0, .64, 1.5, .06, i % 2 ? '#fff6dc' : '#ffe2a6', { ry: i % 2 ? .28 : -.28 }); for (const [x, y, r, c] of [[-.8, 1.2, .26, GREEN], [.9, .5, .28, GREEN], [.25, 1.3, .22, '#5fc9f3'], [-.35, .5, .24, '#5fc9f3']]) p.ball(x, y, .1, r, c, { sz: .25, seg: 9 }); for (let i = 0; i < 5; i++) p.ball(-.85 + i * .3, .72 + (i % 2) * .16, .15, .055, '#e8323f', { seg: 5 }); for (const s of [-1, 1]) p.box(.72 - s * .13, 1, .16, .4, .1, .05, '#e8323f', { rz: s * .8 }); }],
    hat: ['🎩', p => { p.cyl(0, .25, 0, 1.05, .1, '#4a3d8f', { seg: 22 }); p.cyl(0, .3, 0, .6, 1.25, '#5b4bb0', { r2: .7, seg: 20 }); p.cyl(0, .34, 0, .63, .3, RED, { seg: 20 }); p.cyl(0, 1.54, 0, .72, .06, '#4a3d8f', { seg: 20 }); p.ball(.42, .5, .5, .15, GOLD, { seg: 7 }); p.ball(.18, 1.1, .6, .1, '#a99be8', { seg: 6, sz: .3, sy: 2.4 }); }],
    cup: ['☕', p => { p.cyl(0, .08, 0, 1, .09, '#ffffff', { seg: 20, r2: 1.08 }); p.cyl(0, .16, 0, .42, .95, '#4db8f0', { r2: .75, seg: 18 }); p.cyl(0, .62, 0, .62, .16, '#ffffff', { r2: .67, seg: 18 }); p.cyl(0, 1.07, 0, .68, .05, '#8a5230', { flat: 1, seg: 18 }); p.ring(.84, .72, 0, .27, .09, '#4db8f0', { seg: 12 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.ball(s * .2 + sin(i * 2) * .08, 1.35 + i * .2, 0, .1 - i * .015, '#ffffff', { seg: 6 }); }],
    bag: ['👜', p => { p.soft(0, .1, 0, 1.6, 1.15, .75, '#e0589a', { b: .22 }); p.soft(0, .7, .1, 1.62, .58, .66, '#c2407f', { b: .14 }); p.ring(0, 1.25, 0, .45, .08, '#8f3767', { seg: 16 }); p.ball(0, .74, .46, .13, GOLD, { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .5, .4, .38, .1, '#ffc0dc', { seg: 6, sz: .3 }); }],
    bus: ['🚌', p => { p.soft(0, .3, 0, 2.5, 1.4, 1.1, '#ffc52e', { b: .2 }); for (let i = 0; i < 4; i++) p.box(-.84 + i * .56, .98, .54, .44, .46, .06, '#bfeaff'); p.box(0, .64, .55, 2.4, .1, .05, '#e8604c'); p.box(0, 1.7, 0, 1.6, .1, .7, CREAM); for (const x of [-.7, .7]) { p.cyl(x, .32, .46, .34, .2, INK, { rx: PI / 2, seg: 12 }); p.cyl(x, .32, .56, .16, .12, '#dfe6f2', { rx: PI / 2, seg: 8 }); } p.ball(1.22, .62, .35, .12, '#fffbe0', { seg: 7 }); }],
    dog: ['🐶', p => { const c = '#d39a5c', d = '#8a5230'; for (const x of [-.3, .3]) for (const z of [-.45, .3]) p.cyl(x, 0, z, .16, .5, c, { seg: 7 }); p.ball(0, .75, -.1, .55, c, { sz: 1.25 }); p.ball(0, 1.4, .4, .56, c); p.ball(.22, 1.52, .72, .22, '#fff3df', { sz: .5, seg: 8 }); p.ball(0, 1.24, .82, .25, '#fff3df', { sz: .7, sy: .75, seg: 9 }); p.ball(0, 1.36, 1, .1, INK, { seg: 7 }); eyes(p, 1.52, .9, .21); for (const s of [-1, 1]) p.ball(s * .56, 1.35, .35, .2, d, { sy: 2, seg: 8 }); p.box(0, 1, .95, .16, .2, .06, '#ff6f8a'); p.cyl(0, .93, .3, .42, .12, RED, { seg: 12, rx: .5 }); p.ball(0, 1.1, -.85, .1, d, { sy: 3, seg: 6, rx: -.4 }); }],
  };
  const KEYS = Object.keys(W), OUT = { sun: 'am', map: 'ut', hat: 'og', cup: 'ab', bag: 'us', bus: 'og', dog: 'at' };          // OUT: hai âm thừa của từng từ (một nguyên âm, một phụ âm)
  // mức 1: ba vật không giống âm nào ở cùng chỗ; mức 2, 3: nhiều vật chung âm giữa
  const EASY = [['sun', 'map'], ['dog', 'cup'], ['map', 'bus'], ['hat', 'sun'], ['bag', 'cup'], ['dog', 'hat']], NEAR = [['hat', 'cup', 'map', 'sun', 'bus'], ['map', 'bus', 'hat', 'bag', 'cup'], ['bag', 'sun', 'bus', 'hat', 'dog'], ['sun', 'bag', 'cup', 'bus', 'map'], ['bus', 'dog', 'sun', 'bag', 'hat'], ['cup', 'hat', 'bus', 'map', 'dog']];

  // ---------- đồ nghề
  // nhiễu trên màn hình: n sọc, chạy lên xuống
  const noise = n => p => { for (let k = 0; k < 3; k++) p.part(0, 0, 0, q => { for (let i = k; i < n; i += 3) { const y = 1 + i * 3.2 / Math.max(1, n - 1), w = [4.2, 2.6, 3.4][i % 3]; q.box((i % 2 ? 1 : -1) * (2.1 - w / 2), y, 1.28, w, [.2, .11, .3][(i + k) % 3], .03, ['#eef2ff', '#aab6d8', '#59659c'][(i % 5) % 3], { flat: 1 }); } }, (g, t) => { g.position.y = sin(t * (2 + k) + k) * .16; g.position.x = sin(t * 23 + k * 2) > .5 ? .12 : 0; g.visible = sin(t * 11 + k * 2.4) > -.8; }); };
  // giàn vạch sóng: 2 hàng 10 ô. a vạch có sẵn (xanh), tới b là vạch con thêm (vàng). goal: cắm ngôi sao ở vạch đích
  const rack = (a, b, goal) => p => {
    p.soft(0, .9, -.1, 9.3, goal ? 2.5 : 4.4, .5, NAVY, { b: .2 }); for (const s of [-1, 1]) { p.cyl(s * 3.6, 0, -.1, .17, 1, GREY, { seg: 7 }); p.ball(s * 4.65, goal ? 3.5 : 5.4, -.1, .2, s < 0 ? RED : TEAL, { seg: 8 }); }
    for (let i = 0; i < (goal ? 10 : 20); i++) { const x = (i % 10 - 4.5) * .84 + (i % 10 > 4 ? .16 : -.16), y = goal ? 1.25 : i < 10 ? 3.25 : 1.15, on = i < b; p.box(x, y, .14, .56, 1.72, .12, i < a ? SKY : on ? GOLD : '#3b4a8a', { flat: 1 }); if (on) p.box(x - .14, y + .2, .21, .08, 1.3, .03, '#ffffff', { flat: 1 }); }
    if (goal) { const x = ((goal - 1) % 10 - 4.5) * .84 + (goal > 5 ? .16 : -.16); p.cyl(x, 3.3, .1, .05, .5, CREAM, { seg: 5 }); p.sign(x, 3.6, .16, '⭐', { w: .9, h: .9, bg: 'none', board: false }); }
  };
  // trạm chuyển sóng: ba chân, hộp máy có mặt cười, chảo con
  const relay = p => { for (let i = 0; i < 3; i++) { const a = i * 2.094; p.cyl(sin(a) * .62, 0, cos(a) * .62, .08, .75, GREY, { seg: 6, rx: -cos(a) * .4, rz: sin(a) * .4 }); } p.soft(0, .55, 0, 1.25, .95, .9, TEAL, { b: .2 }); p.box(0, .72, .43, .9, .58, .06, NAVY); eyes(p, 1.12, .5, .2, .09); p.box(0, .86, .47, .3, .06, .04, '#ffffff'); p.cyl(0, 1.45, 0, .09, .4, GREY, { seg: 6 }); p.cyl(0, 1.8, .05, .1, .32, CREAM, { seg: 16, r2: .7, rx: .5 }); p.ball(0, 2.1, .3, .13, RED, { seg: 7 }); };
  // khúc cột ăng ten
  const seg = c => p => { for (const x of [-.36, .36]) for (const z of [-.36, .36]) p.box(x, 0, z, .12, .5, .12, c); p.box(0, .02, 0, .86, .09, .86, c); p.box(0, .42, 0, .86, .09, .86, CREAM); p.box(0, .22, .36, .8, .08, .08, CREAM, { rz: .5 }); };
  const pile = n => p => { for (let i = 0; i < n; i++) p.at((i % 5 - (Math.min(5, n) - 1) / 2) * 1, .1 + Math.floor(i / 5) * .52, -3.6, 0, seg(GOLD)); };
  const pin = p => { p.cyl(0, .1, 0, .34, .95, GREEN, { seg: 12 }); p.cyl(0, .8, 0, .345, .26, GOLD, { seg: 12 }); p.cyl(0, 1.05, 0, .14, .16, GREY, { seg: 8 }); p.box(0, .42, .33, .26, .07, .04, '#ffffff'); p.box(0, .33, .33, .07, .26, .04, '#ffffff'); };
  // hộp pin: n lỗ, k lỗ đã có pin
  const tray = (n, k, c) => p => { const w = 4.6, h = n > 5 ? 2.7 : 1.6; p.soft(0, .1, -.1, w, h, .8, c, { b: .2 }); for (const s of [-1, 1]) p.cyl(s * 2, h + .05, -.1, .1, .4, GREY, { seg: 6 }); for (const s of [-1, 1]) p.ball(s * 2, h + .55, -.1, .17, k >= n ? '#fff2a0' : '#5a6488', { seg: 8, flat: 1 }); for (let i = 0; i < n; i++) { const x = (i % 5 - 2) * .84, y = .38 + (n > 5 && i < 5 ? 1.12 : 0); p.box(x, y, .28, .62, .92, .1, '#33305a', { flat: 1 }); if (i < k) p.at(x, y - .02, .4, 0, pin, .72); } };
  // vòng sóng bay từ (0,0,0) lên trời
  const beam = p => { for (let i = 0; i < 4; i++) p.part(0, 0, 0, q => q.ring(0, 0, 0, 1, .1, [GOLD, SKY, '#ff9fd0', GREEN][i], { rx: PI / 2, seg: 20 }), (g, t) => { const u = (t * .45 + i / 4) % 1; g.position.y = u * 11; g.rotation.x = .4; const s = .4 + u * 2.4; g.scale.set(s, 1, s); }); };
  const cake = p => p.part(0, 0, 0, q => { q.ring(0, 0, 0, .34, .2, '#e0a35c', { seg: 16 }); q.ring(0, 0, .06, .34, .17, '#ff9fd0', { seg: 16 }); for (let i = 0; i < 7; i++) q.ball(sin(i * .9) * .34, cos(i * .9) * .34, .24, .045, [GOLD, SKY, '#ffffff'][i % 3], { seg: 5 }); q.ball(.42, .36, .05, .2, '#5b7fe0', { seg: 8 }); }, (g, t) => { g.rotation.z = t * .9; g.position.y = sin(t * 2.1) * .14; });
  const streak = p => { for (let i = 0; i < 7; i++) p.ball(-i * .2, 0, 0, .19 - i * .024, i ? '#ffe9a0' : '#ffffff', { seg: 8, flat: 1 }); };

  // ---------- lời
  const T = {
    s1: 'Trạm Sao Mai đang gọi, mà màn hình toàn sọc nhiễu!', s2: 'Con làm nhân viên tổng đài giúp chú nhé?',
    t0: 'Rè rè! Alô! Bánh! À không, xin chào!',
    m1: 'Con vào ô cộng để thêm vạch sóng nhé.', m3: 'Con vào ô cộng đúng hai lần nhé.', two: 'Đủ vạch rồi, nhưng phải đúng hai lần cộng.', mOk: 'Màn hình đỡ nhiễu rồi kìa!',
    c0: 'Ơ, lời trạm gửi về bị đứt thành ba âm!', c1: 'Trạm gọi hai thứ. Con ghép âm rồi nhặt nhé.', c3: 'Loa mất tiếng rồi! Con tự đọc rồi nhặt nhé.', here: 'Hình này là', call: 'Trạm gọi', brd: 'Chữ trên bảng đọc là', is: 'Ghép lại là', left: 'Còn một thứ nữa.', cOk: 'Tớ dán hết lên ăng ten rồi. Trông ngộ ghê!',
    r0: 'Sóng yếu quá! Phải dựng trạm chuyển sóng ở xa.', r1: 'Mình chở tới Khu Cắm Trại. Con lái qua các vòng nhé!', r2: 'Con lái tới nơi có đúng số khúc còn thiếu.', up: 'Cột đủ cao rồi! Giờ mình mở khoá trạm.',
    o1: 'Mã khoá là từ này.', o0: 'Con xếp ba âm theo thứ tự nhé.', o2: 'Con xếp ba âm theo thứ tự nhé. Có âm thừa đó.', o3: 'Con nhìn hình, tự tách ra ba âm nhé.', no: 'Âm này không có trong từ.', late: 'Âm này có, nhưng chưa tới lượt.', n0: 'Âm đầu là', n1: 'Âm giữa là', n2: 'Âm cuối là', oOk: 'Mở khoá rồi! Nhưng trạm chưa có pin.',
    p1: 'Con lấy đủ pin cho cả hai hộp nhé.', pOk: 'Sóng bay lên trời rồi! Mình về xem màn hình nào.',
    f1: 'Bánh ơi, đứng yên cho tớ ăn nào!', f2: 'Ơ, ai gõ vậy? Chắc bánh bao đi lạc!', f3: 'Có gì sáng sáng vừa vụt qua!', f4: 'Máy ghi được một âm bí mật.', f5: 'Âm này là chữ nào hả con?', mine: 'Chữ con chọn đọc là', rec: 'Còn máy ghi được', rec2: 'Máy ghi được', fOk: 'Gắn lên bảng mật mã nào! Còn hai ô nữa.', dark: 'Bạn ơi, đèn trạm hỏng, bánh cũng sắp hết rồi!',
    end: ['Mình cần tên lửa chở bánh và đèn lên trạm!', 'Kỹ sư Bíp Bốp biết làm đó. Cám ơn con nhé!'],
  };
  const S = {
    have: (a, b) => `Có ${N[a]} vạch sóng, cần đủ ${N[b]} vạch.`, now: n => `Con vặn thành ${N[n]} vạch.`, goal: (n, b) => (n > b ? `Mình chỉ cần ${N[b]} vạch thôi, nhiều quá rồi.` : `Mình cần ${N[b]} vạch, vẫn còn thiếu.`), on: (a, k) => `Từ ${N[a]}, đếm thêm ${N[k]} là ${N[a + k]}.`, know: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} bằng ${N[a + b]}.`,
    turn: (x, y) => `Còn thiếu ${N[x + y]}, là thêm ${N[x]} rồi thêm ${N[y]}.`, why: (t, c) => `Con biết vì ${N[t]} bớt ${N[c]} còn ${N[t - c]}.`,
    seg2: (a, t) => `Cột cần ${N[t]} khúc, mình có ${N[a]} khúc.`, seg3: (a, b, t) => `Cột cần ${N[t]} khúc, mình có ${N[a]} khúc và ${N[b]} khúc.`, took: n => `Ở đây có ${N[n]} khúc.`, sum: (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`,
    box: (a, b) => `Hộp đỏ cần ${N[a]} pin, hộp xanh cần ${N[b]} pin.`, has: c => `Có sẵn ${N[c]} pin rồi.`, pins: n => `Con lấy ${N[n]} pin.`, less: (t, c) => `${cap(N[t])} bớt ${N[c]} còn ${N[t - c]}.`,
    hi: h => `A, tớ thấy ${h} rồi! Tớ là đội trưởng Tô Tô!`,
  };
  // kho đề toán
  const M1 = { 1: [[3, 5], [4, 6], [3, 6], [5, 8], [6, 9], [4, 7]], 2: [[8, 12], [9, 13], [7, 12], [8, 13], [9, 14], [6, 11]], 3: [[8, 14], [9, 16], [7, 15], [8, 17], [10, 20], [9, 17]] };           // [có, cần]
  const M2 = { 2: [[6, 10], [7, 10], [5, 9], [6, 11], [8, 12], [7, 12]].map(([a, t]) => [a, 0, t]), 3: [[4, 3, 12], [5, 2, 11], [4, 4, 12], [6, 2, 13], [3, 5, 12], [6, 3, 14]] };                              // [có, có thêm, cần]
  const M3 = { 1: [[2, 3], [3, 3], [4, 2], [4, 3], [2, 5]].map(q => [...q, 0]), 2: [[5, 4], [6, 3], [5, 5], [7, 3], [6, 4], [8, 2]].map(q => [...q, 0]), 3: [[5, 6, 3], [7, 4, 3], [6, 6, 4], [7, 5, 4], [8, 4, 3], [6, 7, 4]] };   // [hộp đỏ, hộp xanh, có sẵn]

  C.mission({ id: 'tramvutru1', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Trạm vũ trụ gọi Trái Đất', icon: '🛰️', giver: 'nspace', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, mau lại đây!`, T.s1, T.s2], end: T.end,
    steps: async (m, lv) => {
      const { x: X, z: Z } = C.blocks.space, P = C.player, AT = { x: X + 3.2, z: Z + 8.4 }, SX = X - 7.7, SZ = Z + 4.4, RY = .3; m.at = AT;
      const call = K.call(m, SX, SZ, { ry: RY }), hold = async f => { C.freeze(true); try { return await f(); } finally { C.freeze(false); } }, spell = async w => { for (const l of w) { K.note(520, .08, 'square', .05); await m.say(K.S(l), 'toto'); } };
      const close = { x: SX + .6, z: SZ + .4, y: 2.7, yaw: .25, dist: 11, pitch: .12 };
      const duo = () => { quiet(m.walk(X - 3, Z + 5.6)); C.pal.spot = { x: X - 1, z: Z + 5 }; };          // hai bé đứng cạnh màn hình, không che Tô Tô
      let nz = null; const fuzz = n => { if (nz) nz.remove(); nz = n ? m.prop(noise(n), SX, 0, SZ, { ry: RY, shadow: false }) : null; call.bug(n > 4); };
      fuzz(12); quiet(call.box.move(SX, 0, SZ, 10));
      await hold(async () => { C.shot(close); duo(); await m.nap(900); await K.beep(m); await call.talk(T.t0); });

      // ---- 1. chỉnh sóng: thêm vạch cho đủ
      {
        const [a, b] = one(M1[lv]), miss = b - a, knobs = lv === 1 ? [1, 2] : lv === 2 ? [1, 2, 3] : [3, 4, 5], RZ = Z + 1.6; let now = a, turns = [], r = null;
        const draw = () => { if (r) r.remove(); r = m.prop(rack(a, now, lv === 1 ? b : 0), AT.x, 0, RZ, { shadow: false }); fuzz(Math.max(7, 12 - Math.round((Math.min(now, b) - a) / miss * 5))); }, add = k => { if (now + k > (lv === 1 ? 10 : 20)) return G.sfx('wrong'); now += k; turns.push(k); K.note(440 + now * 40, .12, 'sine', .14); draw(); }; draw();
        const sign = m.label(`<div class="CT-c item" style="flex-direction:row;gap:10px">📶 ${b}</div>`, { x: AT.x, y: lv === 1 ? 5 : 5.7, z: RZ }, { far: 300, min: .7, max: 1 });
        const pair = () => { for (const x of knobs) for (const y of knobs) if (x + y === miss) return [x, y]; }, plan = () => { if (lv === 3) return pair(); const o = []; let k = miss; while (k) { const x = Math.min(k, knobs[knobs.length - 1]); o.push(x); k -= x; } return o; }, zero = () => { now = a; turns = []; draw(); };
        await m.make({ key: `song-${a}-${b}`, label: `Có ${a}, thêm cho đủ ${b}`, skill: 'so.tia', shot: { x: -1.6, z: -1.4, y: 2.4, dist: 23, pitch: .5 }, okAt: [6.6, 4],
          build: api => { knobs.forEach((k, i) => api.pad((i - (knobs.length - 1) / 2) * 4.8, -.6, `+${k}`, () => add(k), { y: .9, color: [SKY, GOLD, '#ff9fd0'][i] })); api.pad(-6, 4, '↩️', zero, { y: 1, color: '#ffb98a' }); },
          check: () => (now !== b ? now : lv === 3 && turns.length !== 2 ? 'two' : true), reset: zero, wrong: () => { zero(); if (lv === 3) [knobs[0], miss === 6 ? 4 : 3].forEach(add); else { add(1); if (miss === 1) add(1); } }, solve: async fast => { zero(); for (const k of plan()) { add(k); if (!fast) await m.nap(800); } },
          ask: again => m.say(again || lv < 3 ? [S.have(a, b), lv === 3 ? T.m3 : T.m1] : [S.have(a, b), T.m3]), explain: g => (g === 'two' ? T.two : [S.now(g), S.goal(g, b)]), brief: () => (lv === 3 ? S.turn(...pair()) : S.on(a, miss)), after: () => [S.know(a, miss), T.mOk] });
        sign.remove(); await hold(async () => { quiet(r.move(AT.x, -7, RZ, 700)); await m.nap(500); }); r.remove();
      }

      // ---- 2. giải mã: ghép ba âm, nhặt hai vật trạm gọi
      let used, told = '';          // told: từ vừa được chỉ, khỏi đọc lại lần nữa khi bé nhặt đúng
      {
        const set = lv === 1 ? one(EASY) : one(NEAR), goal = set.slice(0, 2), left = [...goal], all = lv === 1 ? [...set, ...any(KEYS.filter(k => !set.includes(k)), 2)] : set; used = goal;
        const spots = G.shuffle([[-1.6, 4], [3.6, 3.4], [8.8, 4], [-2.2, 10.6], [8.8, 9.4]].slice(0, all.length)).map(([x, z]) => ({ x: X + x, z: Z + z }));
        const board = lv === 2 ? null : m.label('<div class="CT-c item"></div>', { x: SX + .2, y: 5.7, z: SZ }, { far: 300, min: .7, max: 1 }), show = () => { if (board) board.el.firstChild.innerHTML = left.map(w => `<div style="letter-spacing:${lv === 1 ? 14 : 4}px;font-size:54px">${w}</div>`).join(''); }; show();
        const cur = () => { const s = C.W.pads.find(s => !s.off && s.o.ok && s.o.w), w = s ? s.o.w : left[0]; if (left[1] === w) { left.reverse(); show(); } return w; }, calls = async () => { const w = cur(); if (lv < 3) await spell(w); };          // cur: vật mà khung sẽ chỉ khi bé sai hai lần, để lời gọi và chấm vàng cùng một vật
        await m.collect({ key: 'goi-' + goal.join('-'), label: lv === 3 ? `Đọc chữ, nhặt ${goal.join(', ')}` : `Nghe từng âm, nhặt ${goal.join(', ')}`, spots, shot: { x: X, z: Z + 7.6, y: 1.8, yaw: 0, dist: 23, pitch: .56 }, items: all.map(w => ({ ok: goal.includes(w), w, y: 2.7, build: p => p.at(0, .12, 0, 0, W[w][1], 1.25) })),
          ask: async again => { if (!again && lv < 3) await m.say(T.c0); await m.say(lv === 3 ? T.c3 : T.c1); await calls(); }, explain: async o => { await m.say([...(told ? [] : [T.here]), EN(o.w), lv === 3 ? T.brd : T.call]); told = '-'; await spell(cur()); }, brief: () => { told = cur(); return m.say([T.is, EN(told)]); },
          found: async o => { left.splice(left.indexOf(o.w), 1); show(); const a = m.prop(p => p.part(0, 0, 0, q => W[o.w][1](q), (g, t) => { g.rotation.y = t * 4; }), P.x, 2.6, P.z, { shadow: false }); quiet(a.move(X - 11.9, 24, Z - 10.8, 1700, 3).then(() => a.remove())); fuzz(left.length ? 6 : 5); if (told === o.w) await m.nap(700); else await m.say(EN(o.w)); if (left.length && lv < 3) { await m.say(T.left); await spell(cur()); } } });
        if (board) board.remove(); await hold(async () => { duo(); C.shot(close); await m.nap(500); call.anim('cheer'); await m.say(T.cOk, 'toto'); call.anim('idle'); fuzz(9); G.sfx('pop'); await m.say(T.r0); C.shot(null); C.pal.spot = null; });
      }

      // ---- 3. chở trạm chuyển sóng đi: mức 1 qua các vòng tới Khu Cắm Trại; mức 2, 3 lái tới nơi có đúng số khúc cột còn thiếu
      let dest = 'camp', own = 8, more = 0; const RB = Z + 24, park = b => ({ x: C.blocks[b].x - 13, z: C.blocks[b].z + 17.6 });
      m.carry({ build: relay });
      if (lv === 1) { await m.ride('buggy', { say: T.r1 }); await m.rings([{ x: X - 12, z: RB }, { x: X - 26, z: RB }, { x: X - 42, z: RB }], { ry: PI / 2 }); await m.go(park('camp'), { icon: '🏕️' }); }
      else {
        const [a, a2, t] = one(M2[lv]), have = a + a2; more = t - have; own = have; const ds = G.shuffle(['camp', 'museum', 'library']), ns = [more, more + 1, more - 1 || more + 2]; dest = ds[0];
        const note = m.label(`<div class="CT-c item" style="font-size:44px;flex-direction:row;white-space:pre">${a} + ${a2 ? a2 + ' + ' : ''}<b style="color:#e0457b">?</b> = ${t}</div>`, () => ({ x: P.x, y: ds.some(d => Math.hypot(park(d).x - P.x, park(d).z - P.z) < 9) ? -99 : P.car ? 5.4 : 4.9, z: P.z }), { far: 300, ref: 20, min: .8, max: 1 }), svg = n => `<svg viewBox="0 0 ${n * 17 + 4} 26" style="width:${n * 17 + 4}px;height:26px">${span(0, n - 1).map(i => `<rect x="${i * 17 + 3}" y="3" width="14" height="20" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`).join('')}</svg>`;
        await m.ride('buggy');
        await m.choose({ key: `khuc-${a}-${a2}-${t}`, label: `${a} + ${a2 ? a2 + ' + ' : ''}? = ${t}`, skill: 'so.tach', options: ds.map((d, i) => ({ ok: !i, n: ns[i], html: ns[i] + (lv === 2 ? svg(ns[i]) : ''), build: pile(ns[i]), y: 5.4, at: park(d) })),
          ask: () => m.say([a2 ? S.seg3(a, a2, t) : S.seg2(a, t), T.r2]), explain: o => (a2 ? [S.took(o.n), S.sum(a, a2), S.sum(have, o.n)] : [S.took(o.n), S.sum(have, o.n)]), brief: () => S.on(have, more), after: () => [S.know(have, more)] });
        note.remove();
      }
      m.unride(); m.at = dest; const D = C.blocks[dest], CX = D.x, CZ = D.z + 1; await m.walk(D.x, D.z + 11);

      // dựng cột: từng khúc nhô lên, trạm chuyển sóng ngồi trên đỉnh
      let head; const total = own + more, top = total * .5;
      await hold(async () => { m.carry(null); C.shot({ x: CX, z: CZ + 3, y: 3.2, yaw: 0, dist: 19, pitch: .3 }); head = m.prop(relay, CX, 0, CZ, { sr: 1.1 }); await m.nap(500); for (let i = 0; i < total; i++) { m.prop(seg(i < own ? '#ff9f43' : GOLD), CX, i * .5, CZ, { shadow: false }); quiet(head.move(CX, (i + 1) * .5, CZ, 160)); K.note(330 + i * 45, .1, 'sine', .14); await m.nap(170); } await m.say(T.up); });

      // ---- 4. mở khoá: xếp ba âm
      const w = one(KEYS.filter(k => !used.includes(k)));
      {
        const lab = m.label('<div class="CT-c item"></div>', { x: CX, y: top + 2.9, z: CZ }, { far: 300, min: .7, max: 1 }); let done = 0, shown = false; const show = () => { lab.el.firstChild.innerHTML = `<div style="display:flex;gap:8px;align-items:center;font-size:52px"><span style="font-size:60px">${W[w][0]}</span>${[...w].map((l, i) => `<span style="width:54px;height:64px;border:4px dashed #8a7fb0;border-radius:12px;line-height:62px;text-align:center;box-sizing:border-box">${i < done ? l : ''}</span>`).join('')}</div>`; }; show();
        const say = () => m.say(EN(w));
        await m.order({ key: 'xep-' + w, label: `Xếp âm thành ${w}`, skill: 'ph.xep', shot: { x: CX, z: D.z + 5.5, y: 3.1 + (top - 4) * .4, yaw: 0, dist: 22 + (top - 4) * 1.3, pitch: .36 }, items: [...[...w].map((l, i) => ({ html: l, l, pos: i })), ...[...OUT[w]].slice(0, lv - 1).map(l => ({ html: l, l }))],
          ask: async again => { if (lv === 3 && !again) return m.say(T.o3); if (!again) await m.say(T.o1); await say(); if (lv === 1) await spell(w); await m.say(lv === 1 ? T.o0 : T.o2); }, explain: (o, i) => m.say([K.S(o.l), o.pos == null ? T.no : T.late, EN(w)]), brief: (o, i) => { shown = true; return m.say([T['n' + i], K.S(w[i])]); }, placed: o => { done++; show(); if (shown) { shown = false; return m.nap(500); } return m.say(K.S(o.l)); }, after: () => m.say([EN(w), T.oOk]) });
        lab.remove();
      }

      // ---- 5. pin cho hai hộp
      {
        const [a, b, c] = one(M3[lv]), n = a + b - c, ca = Math.min(c, 2), cb = c - ca, bz = D.z + .9; let A = null, B = null; const boxes = (x, y) => { if (A) { A.remove(); B.remove(); } A = m.prop(tray(a, x, RED), CX - 4.6, 0, bz); B = m.prop(tray(b, y, '#5b7fe0'), CX + 4.6, 0, bz); }; boxes(ca, cb);
        await m.count({ key: `pin-${a}-${b}-${c}`, label: c ? `${a} + ${b} - ${c}` : `${a} + ${b}`, skill: 'toan.cong', n, item: { icon: '🔋', build: p => p.at(0, 0, 0, .3, pin, 1.2) },
          ask: again => m.say([S.box(a, b), ...(c ? [S.has(c)] : []), ...(again ? [] : [T.p1])]), explain: g => (c ? [S.pins(g), S.sum(a, b), S.less(a + b, c)] : [S.pins(g), S.sum(a, b)]), brief: () => (c ? S.less(a + b, c) : S.on(Math.max(a, b), Math.min(a, b))), after: () => (c ? S.why(a + b, c) : S.know(a, b)) });
        await hold(async () => { C.shot({ x: CX, z: CZ + 3, y: 3.6, yaw: 0, dist: 21, pitch: .22 }); let i = ca, j = cb; while (i < a || j < b) { if (i < a) i++; if (j < b) j++; boxes(i, j); G.sfx('pop'); await m.nap(170); } m.prop(beam, CX, top + 2.2, CZ, { shadow: false }); C.shot({ x: CX, z: CZ + 3, y: top + 2.5, yaw: 0, dist: 25, pitch: .1 }); G.sfx('win'); await K.beep(m); await m.say(T.pOk); C.shot(null); });
      }

      // ---- về tổng đài, qua các vòng sóng
      await m.ride('buggy'); const south = D.z + 24; if (south !== RB) await m.rings([{ x: dest === 'museum' ? D.x - 10 : D.x + 12, z: south }], { ry: PI / 2 }); if (south !== RB) await m.rings([{ x: C.road(4), z: (south + RB) / 2 }]); else await m.rings([{ x: D.x + 12, z: RB }], { ry: PI / 2 });
      await m.rings([{ x: X - 12, z: RB }], { ry: PI / 2 }); m.at = AT; await m.go({ x: X - 1, z: Z + 15.5 }, { icon: '🛰️' }); m.unride();

      // ---- 6. hình rõ nét, Tô Tô, rồi cốc cốc cốc
      const lx = (a, b, y = 0) => [SX + a * cos(RY) + b * sin(RY), y, SZ - a * sin(RY) + b * cos(RY)];         // toạ độ trong khung màn hình
      await hold(async () => {
        duo(); C.shot(close); for (const n of [6, 3, 0]) { await m.nap(450); G.sfx('pop'); fuzz(n); } G.sfx('win'); call.anim('cheer'); await m.say(S.hi(m.h), 'toto');
        const c = m.prop(cake, ...lx(1.5, 1.2, 2.9), { ry: RY, shadow: false }); G.sfx('pop'); await m.nap(500); quiet((async () => { await c.move(...lx(.55, 1.6, 2.5), 600); await c.move(...lx(-1.4, 1.3, 3.4), 500, .3); await c.move(...lx(-1.5, 1.2, 2), 800); await c.move(...lx(1.5, 1.2, 1.8), 900, .4); })()); await call.talk(T.f1);
        call.anim('idle'); await m.nap(300); const kx = call.box.g; for (let i = 0; i < 1; i++) { quiet(m.tween(1000, u => { kx.rotation.z = sin(u * PI * 6) * .025; })); await K.knock(m); } kx.rotation.z = 0; await call.talk(T.f2);
        const s = m.prop(streak, ...lx(-2, -.05, 3.2), { ry: RY, shadow: false }); K.note(900, .5, 'sine', .14, 1800); await s.move(...lx(2.1, -.05, 3.9), 900, .5); s.remove(); call.anim('cheer'); await m.say(T.f3, 'toto'); call.anim('idle'); c.remove();
      });
      const seen = () => m.say(K.S('f'));
      await m.choose({ key: 'am-f', label: 'Nghe âm f, tìm chữ f', skill: 'ph.dau', gap: lv === 3 ? 4.6 : 5.2, shot: { x: X, z: Z + 7, y: 2.4, yaw: 0, dist: 21, pitch: .42 }, options: ['f', ...(lv === 1 ? any('mtog', 2) : lv === 2 ? any('sbtp', 2) : ['s', 't', 'h'])].map(l => ({ ok: l === 'f', l, html: `<span style="font-size:84px">${l}</span>` })),
        ask: async again => { if (!again) await m.say(T.f4); await seen(); await m.say(T.f5); }, explain: async o => { await m.say([T.mine, K.S(o.l), T.rec]); await seen(); }, brief: async () => { await m.say(T.rec2); await seen(); } });
      // chữ f lên bảng mật mã; máy chiếu hình trạm với đèn chập chờn
      await hold(async () => {
        const bx = AT.x + .3, bz = Z + 5.4; C.shot({ x: bx, z: bz, y: 2, yaw: 0, dist: 11, pitch: .16 }); C.pal.spot = { x: X + 9.2, z: Z + 5.8 }; await m.walk(X + 7.2, Z + 6.2); let bd = m.prop(p => K.board(p, 0), bx, -3.4, bz); await bd.move(bx, 0, bz, 700, .8); await m.nap(300); bd.remove(); bd = m.prop(p => K.board(p, 1), bx, 0, bz); G.sfx('star'); quiet(m.tween(500, u => bd.g.scale.setScalar(1 + sin(u * PI) * .14))); await seen(); await m.say(T.fOk);
        let st = null; const hang = d => { const y = st ? st.g.position.y - .14 : 20; if (st) st.remove(); st = m.prop(p => K.station(p, { dark: d }), bx + 2.6, y, bz - 4, { s: .8, shadow: false }); }; hang(false); C.shot({ x: bx - .5, z: bz - 2, y: 5.2, yaw: .1, dist: 23, pitch: .1 }); quiet(m.nap(100)); await st.move(bx + 2.6, 6.6, bz - 4, 1500);
        for (const d of [true, false, true, false, true]) { await m.nap(d ? 420 : 260); hang(d); G.sfx('pop'); } call.anim('talk'); await m.say(T.dark, 'toto'); call.anim('wave'); await m.nap(500);
      });
    },
    lines: h => {
      const l = [...Object.values(T).flat(), S.hi(h), ...K.enLines([...KEYS, 'f']).filter(x => x !== EN('f'))].concat([...'abcdefghmnopstu'].map(K.S));
      for (const [x, y] of [[3, 3], [3, 4], [3, 5], [4, 5], [5, 5]]) l.push(S.turn(x, y));
      for (const k of [1, 2, 3]) for (const [a, b] of M1[k]) l.push(S.have(a, b), S.on(a, b - a), S.know(a, b - a), S.goal(0, b), S.goal(99, b));
      for (const n of span(3, 20)) l.push(S.now(n)); for (const n of span(1, 14)) l.push(S.pins(n), S.took(n));
      for (const k of [2, 3]) for (const [a, b, t] of M2[k]) { const s = a + b, d = t - s; l.push(b ? S.seg3(a, b, t) : S.seg2(a, t), S.on(s, d), S.know(s, d)); if (b) l.push(S.sum(a, b)); for (const x of [d, d + 1, d - 1 || d + 2]) l.push(S.sum(s, x)); }
      for (const k of [1, 2, 3]) for (const [a, b, c] of M3[k]) { l.push(S.box(a, b), S.sum(a, b), S.know(a, b), S.on(Math.max(a, b), Math.min(a, b))); if (c) l.push(S.has(c), S.less(a + b, c), S.why(a + b, c)); }
      return [...new Set(l)];
    } });
})();


// Truyện "Trạm vũ trụ gọi Trái Đất", chặng 2 "Kỹ sư tên lửa": Bum làm kỹ sư trưởng. Mỗi việc đúng là tên lửa hàng ở Xưởng Robot lớn thêm một phần:
// chồng khoang (thêm cho đủ), lắp pin hai ống đẩy (tách gộp), ra Gara tìm phụ tùng theo mật mã ba âm, mở khoá cửa khoang (xếp chữ), tính số lon dầu chú Bíp Bốp uống trộm (trừ), chỉnh sức đẩy trên tia số, rồi thử lửa.
(function () {
  const C = G.CITY, K = C.TVT, EN = C.EN, N = G.NUM, P = C.player, PI = Math.PI, sin = Math.sin, cos = Math.cos, cap = s => s[0].toUpperCase() + s.slice(1);
  const INK = '#2b2140', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffd23f', TEAL = '#3fc1c0', SKY = '#8fe0ff', GREY = '#8d9bb8', NAVY = '#26336b', BLUE = '#4a90e8', LIME = '#7ed957', FAR = '#ff9f43';
  const pick = l => l[Math.floor(Math.random() * l.length)], uniq = l => [...new Set(l)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), WHO = 'nrobot', THO = 'ngarage';

  // ---------- kho đề. T: đủ mấy; a, b: đang có
  const TANG = { 1: [[10, 6], [10, 7], [10, 8], [9, 6], [9, 7], [8, 5]].map(([T, a]) => ({ T, a })), 2: [[12, 8], [13, 8], [14, 8], [12, 9], [13, 9], [14, 9], [15, 9]].map(([T, a]) => ({ T, a })), 3: [[13, 5, 4], [14, 6, 3], [15, 5, 5], [15, 7, 3], [14, 4, 5], [16, 6, 4], [12, 3, 5], [13, 6, 2]].map(([T, a, b]) => ({ T, a, b })) };
  const PIN = { 1: [4, 5, 6, 7, 8].map(a => ({ T: 10, a })), 2: [[13, 8], [14, 9], [15, 8], [12, 7], [16, 9], [13, 6], [14, 8], [15, 9]].map(([T, a]) => ({ T, a })), 3: [[8, 5, 6], [9, 7, 6], [7, 4, 5], [10, 7, 8], [8, 4, 6], [9, 8, 5], [7, 5, 3], [10, 6, 7]].map(([e, a, b]) => ({ e, a, b })) };
  const DAU = { 2: [[12, 4], [13, 5], [14, 6], [15, 6], [11, 3], [12, 5], [16, 7]].map(([n, b]) => ({ n, b })), 3: [[15, 4, 3], [16, 5, 2], [14, 3, 5], [13, 4, 2], [17, 6, 3], [12, 3, 4]].map(([n, b, c]) => ({ n, b, c })) };
  const KIM = { 1: [[3, 4], [4, 3], [5, 3], [5, 4], [6, 3], [6, 4], [7, 3], [6, 2]].map(([s, k]) => ({ s, k })), 2: [[8, 5], [9, 4], [7, 5], [8, 6], [9, 5], [7, 6], [9, 6], [8, 4]].map(([s, k]) => ({ s, k })), 3: [[8, 6, 3], [9, 5, 2], [7, 7, 4], [9, 6, 2], [6, 7, 3], [8, 7, 5]].map(([s, k, j]) => ({ s, k, j })) };
  // tiếng Anh: pin (ghim) chỉ làm từ nhiễu bằng chữ, vì tiếng Việt "pin" ở nhiệm vụ này là cục pin
  const NEAR = { can: ['fan', 'pin', 'lid'], fan: ['can', 'pin', 'pot'], lid: ['red', 'pin', 'can'], pot: ['box', 'pin', 'fan'], box: ['pot', 'fan', 'lid'] }, REDS = ['box', 'can', 'pot', 'lid'], VOW = { box: 'o', pot: 'o', fan: 'a', can: 'a', lid: 'i' }, W5 = Object.keys(VOW);

  // ---------- lời
  const T = {
    toto: ['Trạm tối om! Tớ vừa cắn nhầm cục xà phòng!', 'Bạn gửi bánh và đèn lên cho tớ nhé!'], mu: 'Mũ kỹ sư trưởng của con đây!',
    goi: 'Con bước vào các gói khoang để lấy thêm nhé.', chua: 'Con chưa lấy khoang nào cả.',
    pin: 'Con nhặt cho đủ pin của ống bên phải nhé.', pin2: 'Con nhặt đủ số pin hai bên còn thiếu nhé.',
    lai: 'Con nhặt lại nhé.',
    gara: 'Ống đẩy còn thiếu mũ. Mình ra Gara tìm nhé!', tho: 'Phụ tùng nhiều quá, Thỏ quên hết tên rồi!', nghe: 'Con nghe Tô Tô đọc ba âm, rồi nhặt hết món đó.', nghe2: 'Tô Tô đọc hai từ. Con nghe, rồi nhặt hết món đúng.', khac: 'Món này chưa khớp. Con nghe lại này:', xanh: 'Món này không phải màu:', dung: 'Đúng màu rồi, nhưng mình cần:', can: 'Mình cần món này:', mon: 'Hai món giống nhau, vừa đủ hai ống đẩy!',
    ve: 'Mình chở phụ tùng về Xưởng Robot nhé!', ngo: 'Ống đẩy đội mũ, ngộ ghê chưa!', khoa: 'Con bước theo ba âm để mở khoá nhé.', khoa3: 'Con xếp chữ thành từ này để mở khoá nhé.', tat: 'Cửa mở rồi! Ơ, chiếc tất thối của chú đây mà!',
    conMay: 'Trong thùng còn mấy lon dầu?', mot: 'Đó là lúc chú mới uống một lần.', no: 'Chú no căng bụng! Phần còn lại cho tên lửa nhé.',
    kim: 'Kim sẽ chỉ số mấy? Con đứng vào số đó nhé.', chuaDung: 'Con đứng vào một số trước nhé.', chuaGiam: 'Con mới tăng thôi, chưa giảm.',
    lui: 'Mình thử lửa nào! Con lùi ra xa nhé.', bay: 'Sẵn sàng! Bay lên!', vui: 'Bíp bốp bíp! Chú nhảy rơi cả ốc rồi này!',
    goiLai: ['Bạn ơi, tớ thấy tên lửa rồi! Đẹp quá!', 'Ơ, ai gõ cửa thế? Bánh mì tới tìm tớ à?'], hat: 'Kìa, hạt lấp lánh xanh, tím, vàng! Con chạy tới bắt nhé!', bat: 'Con bắt được một âm bí mật:', 
  };
  const S = {
    can: t => `Tên lửa cần đủ ${N[t]} tầng.`, co: a => `Bây giờ mới có ${N[a]} tầng.`, hai: (a, b) => `Phần xanh có ${N[a]} tầng, phần tím có ${N[b]} tầng.`,
    gop: (a, b) => `${cap(N[a])} và ${N[b]} gộp lại là ${N[a + b]}.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, bot: (n, b) => `${cap(N[n])} bớt ${N[b]} còn ${N[n - b]}.`,
    lech: (g, n, u) => (g < n ? `Vẫn thiếu ${N[n - g]} ${u}.` : `Thừa mất ${N[g - n]} ${u}.`), dem: (a, b) => `Đếm tiếp từ ${N[a]}: ${range(a + 1, a + b).map(i => N[i]).join(', ')}.`, vay: (n, u) => `Vậy mình cần thêm ${N[n]} ${u}.`,
    vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`, viB: (n, b) => `Con biết vì ${N[n]} bớt ${N[b]} còn ${N[n - b]}.`,
    pinDu: t => `Hai ống đẩy cần tất cả ${N[t]} cục pin.`, pinTrai: a => `Ống bên trái đã có ${N[a]} cục.`, pinMoi: e => `Mỗi ống đẩy cần đủ ${N[e]} cục pin.`, pinHai: (a, b) => `Bên trái có ${N[a]}, bên phải có ${N[b]}.`, pinThieu: (a, b) => `Bên trái thiếu ${N[a]}, bên phải thiếu ${N[b]}.`, nhat: g => `Con mới nhặt được ${N[g]} cục.`, nhatQua: g => `Con nhặt tới ${N[g]} cục.`,
    thung: n => `Thùng này có ${N[n]} lon dầu.`, uong: b => `Chú khát quá, uống ${N[b]} lon nhé. Ực ực!`, uong2: c => `Ợ! Ngon ghê! Chú uống thêm ${N[c]} lon nữa.`, nho: (n, b) => `Có ${N[n]} lon, chú uống ${N[b]} lon.`, nho2: (n, b, c) => `Có ${N[n]} lon, chú uống ${N[b]}, rồi uống thêm ${N[c]}.`, dau: n => `Mà lúc đầu có ${N[n]} lon.`, lan2: c => `Chú còn uống thêm ${N[c]} lon nữa.`,
    dang: (s, k) => `Kim đang chỉ số ${N[s]}, chú tăng thêm ${N[k]}.`, giam: j => `Rồi chú giảm bớt ${N[j]}.`, yen: s => `Kim vẫn ở số ${N[s]}, chưa tăng gì cả.`, tu: (s, v) => `Từ ${N[s]} tới ${N[v]} là thêm ${N[v - s]}.`, ma: k => `Mà mình cần thêm ${N[k]}.`, nhoGiam: j => `Con nhớ giảm bớt ${N[j]} nhé.`,
    am: i => `Âm ${['đầu tiên', 'thứ hai', 'cuối cùng'][i]} là:`,
  };
  const story = h => [`Bíp bốp! ${h} ơi, Trạm Sao Mai gọi!`, 'Trạm hết bánh, lại hỏng cả đèn.', 'Con làm kỹ sư trưởng, lắp tên lửa chở hàng nhé?'];
  const end = 'Kỹ sư trưởng giỏi quá! Mình ra Bến Cảng chất hàng nhé!';
  // cộng cho bé thấy đường đi: nhỏ thì đếm tiếp, qua mười thì làm tròn mười trước
  const qua = (a, b) => b <= 4 && a + b <= 10 ? [S.dem(a, b)] : a < 10 && a + b > 10 ? [S.them(a, 10 - a), S.them(10, a + b - 10)] : [S.them(a, b)], quaTru = (n, b) => n > 10 && b > n - 10 ? [S.bot(n, n - 10), S.bot(10, b - n + 10)] : [S.bot(n, b)];
  const tang = { have: q => q.a + (q.b || 0), need: q => q.T - q.a - (q.b || 0), ask: q => [S.can(q.T), q.b ? S.hai(q.a, q.b) : S.co(q.a), T.goi], exp: (q, g) => (g ? [...(q.b ? [S.gop(q.a, q.b)] : []), S.them(tang.have(q), g), S.lech(g, tang.need(q), 'tầng')] : [T.chua, ...(q.b ? [S.gop(q.a, q.b)] : [])]), br: q => [...qua(tang.have(q), tang.need(q)), S.vay(tang.need(q), 'tầng')], af: q => [S.vi(tang.have(q), tang.need(q))] };
  const pin = { l: q => (q.e ? q.e - q.a : 0), r: q => (q.e ? q.e - q.b : q.T - q.a), need: q => pin.l(q) + pin.r(q), ask: q => (q.e ? [S.pinMoi(q.e), S.pinHai(q.a, q.b), T.pin2] : [S.pinDu(q.T), S.pinTrai(q.a), T.pin]), exp: (q, g) => (q.e ? [S.pinThieu(pin.l(q), pin.r(q)), g < pin.need(q) ? S.nhat(g) : S.nhatQua(g)] : [S.them(q.a, g), S.lech(g, pin.need(q), 'cục pin')]), br: q => [...(q.e ? [S.gop(pin.l(q), pin.r(q))] : qua(q.a, pin.need(q))), S.vay(pin.need(q), 'cục pin')], af: q => (q.e ? S.vi(pin.l(q), pin.r(q)) : S.vi(q.a, pin.need(q))) };
  const dau = { u: q => q.b + (q.c || 0), left: q => q.n - q.b - (q.c || 0), opts: q => (q.c ? [dau.left(q), q.n - q.b, dau.left(q) - 1] : [dau.left(q), dau.left(q) + 1, dau.left(q) - 1]), nho: q => (q.c ? S.nho2(q.n, q.b, q.c) : S.nho(q.n, q.b)), exp: (q, v) => (q.c && v === q.n - q.b ? [T.mot, S.lan2(q.c)] : [...(q.c ? [S.gop(q.b, q.c)] : []), S.them(v, dau.u(q)), S.dau(q.n)]), br: q => (q.c ? [S.bot(q.n, q.b), S.bot(q.n - q.b, q.c)] : quaTru(q.n, q.b)), af: q => [S.vi(dau.left(q), dau.u(q)), T.no] };
  const kim = { goal: q => q.s + q.k - (q.j || 0), ask: q => [S.dang(q.s, q.k), ...(q.j ? [S.giam(q.j)] : []), T.kim], exp: (q, v) => (v == null ? [T.chuaDung] : q.j ? (v === q.s + q.k ? [T.chuaGiam] : [S.them(q.s, q.k), S.nhoGiam(q.j)]) : v === q.s ? [S.yen(v)] : [S.tu(q.s, v), S.ma(q.k)]), br: q => (q.j ? [S.them(q.s, q.k), S.bot(q.s + q.k, q.j)] : qua(q.s, q.k)), af: q => (q.j ? S.viB(q.s + q.k, q.j) : S.vi(q.s, q.k)) };

  // ---------- hình: phụ tùng theo từ, mặt quay ra +z, cao chừng 1,7
  const W = {
    box: (p, c = '#d9a066') => { p.box(0, 0, 0, 1.7, 1.25, 1.4, c); p.box(0, .02, .02, .3, 1.26, 1.42, CREAM); for (const s of [-1, 1]) p.box(s * 1.02, 1.32, 0, .75, .09, 1.4, c, { rz: s * .7 }); },
    can: (p, c = '#4fc46a') => { p.cyl(0, 0, 0, .62, 1.6, c, { seg: 18 }); for (const y of [0, 1.5]) p.cyl(0, y, 0, .67, .12, '#dfe6ef', { seg: 18 }); p.cyl(0, .45, 0, .64, .65, CREAM, { seg: 18, flat: 1 }); p.ball(0, .78, .6, .2, c, { seg: 8, sz: .3 }); p.cyl(0, 1.62, 0, .5, .03, '#b9c6d6', { seg: 16, flat: 1 }); p.ring(0, 1.68, .15, .15, .05, GREY, { rx: PI / 2, seg: 10 }); },
    pot: (p, c = BLUE) => { p.cyl(0, .1, 0, .85, .95, c, { seg: 20, r2: .92 }); p.cyl(0, 1.02, 0, .98, .1, '#ffffff', { seg: 20 }); p.cyl(0, 1.08, 0, .8, .05, FAR, { seg: 18, flat: 1 }); for (const s of [-1, 1]) p.ring(s * 1.05, .75, 0, .22, .08, INK, { rx: PI / 2, seg: 10 }); for (const [x, y] of [[-.25, 1.45], [.2, 1.6], [0, 1.9]]) p.ball(x, y, 0, .17, '#ffffff', { seg: 7 }); p.cyl(.35, .95, .1, .06, 1.1, '#c98a4b', { seg: 6, rz: -.45 }); },
    lid: (p, c = '#b48cff') => { p.cyl(0, .04, 0, 1.08, .14, '#dfe6ef', { seg: 24 }); p.cyl(0, .18, 0, 1, .22, c, { seg: 24, r2: .9 }); p.cyl(0, .4, 0, .9, .2, c, { seg: 24, r2: .62 }); p.cyl(0, .6, 0, .62, .1, c, { seg: 24, r2: .22 }); p.cyl(0, .68, 0, .1, .22, INK, { seg: 8 }); p.ball(0, 1.02, 0, .24, INK, { seg: 11, sy: .8 }); p.ball(-.45, .52, .5, .12, '#ffffff', { seg: 7, sz: .4 }); },
    fan: p => { p.cyl(0, 0, 0, .6, .16, NAVY, { seg: 16 }); p.cyl(0, .1, -.1, .09, .8, GREY, { seg: 7 }); p.ring(0, 1.35, 0, .85, .06, NAVY, { seg: 22 }); p.part(0, 1.35, .02, q => { for (let i = 0; i < 4; i++) { const a = i * PI / 2; q.ball(sin(a) * .42, cos(a) * .42, 0, .22, i % 2 ? GOLD : SKY, { seg: 9, sy: 1.75, sz: .3, rz: -a }); } q.ball(0, 0, .08, .15, RED, { seg: 8 }); }, (g, t) => { g.rotation.z = t * 5; }); },
  };
  const HUE = { red: '#f0384f', blue: '#3a86f0' };
  const kien = p => { p.box(0, 0, 0, 1.7, 1.2, 1.3, '#c98a4b'); for (const y of [.05, 1.05]) p.box(0, y, 0, 1.8, .16, 1.4, '#a56c38'); for (const s of [-1, 1]) p.box(s * .8, 0, .02, .16, 1.2, 1.36, '#a56c38'); };
  const cell = (p, x, y, z, on, s = 1) => { p.box(x, y, z, .56 * s, .74 * s, .08, on ? '#ffffff' : '#4a5488', { flat: 1 }); if (!on) return; p.box(x, y + .08 * s, z + .05, .38 * s, .5 * s, .12, LIME); p.box(x, y + .58 * s, z + .05, .16 * s, .08 * s, .12, INK); p.box(x, y + .29 * s, z + .12, .2 * s, .07 * s, .06, CREAM, { flat: 1 }); p.box(x, y + .22 * s, z + .12, .07 * s, .2 * s, .06, CREAM, { flat: 1 }); };
  const cucPin = p => { p.cyl(0, 0, 0, .42, 1.1, LIME, { seg: 14 }); p.cyl(0, 0, 0, .44, .26, INK, { seg: 14 }); p.cyl(0, 1.1, 0, .19, .2, GREY, { seg: 9 }); p.box(0, .56, .4, .36, .11, .08, CREAM, { flat: 1 }); p.box(0, .43, .4, .11, .36, .08, CREAM, { flat: 1 }); };
  const tatThoi = p => { p.soft(0, .5, 0, .5, 1, .4, '#ff9fc4', { b: .12 }); p.soft(.28, .1, 0, 1, .5, .42, '#ff9fc4', { b: .16 }); for (const y of [.7, 1.05, 1.36]) p.box(0, y, 0, .53, .12, .43, CREAM); p.ball(.72, .34, .1, .16, '#ffdcb8', { seg: 7 }); };
  const COT = { h: 1.35, H: 6, r: 1.15 };          // thân tên lửa: chân ở y, cao tất cả, bán kính
  const vong = (p, y, h, c) => { p.cyl(0, y, 0, COT.r, h, c, { seg: 20 }); p.cyl(0, y + h - .05, 0, COT.r + .03, .06, INK, { seg: 20, flat: 1 }); };
  // tên lửa đang lắp dở. s: { T, rings: [màu], boost, l, r: số pin, slot: số ô pin mỗi ống, nose, hats: [[từ, màu]…], hatch: 'shut' | 'open' }
  const ship = s => p => {
    p.cyl(0, .55, 0, .62, .5, GREY, { r2: .8, seg: 14 }); p.cyl(0, 1, 0, 1.25, .36, RED, { seg: 20 }); for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * PI / 2 + PI / 4, q => { q.box(0, .5, 1.35, .18, 1.5, .75, RED, { rx: .25 }); q.box(0, .2, 1.55, .24, .4, .6, GOLD); });
    const h = COT.H / s.T; s.rings.forEach((c, i) => vong(p, COT.h + i * h, h, c)); const top = COT.h + s.rings.length * h;
    if (s.nose) { p.cyl(0, top, 0, COT.r, 1.1, RED, { seg: 20, r2: .72 }); p.cyl(0, top + 1.1, 0, .72, 1, RED, { seg: 20, r2: .08 }); p.ball(0, top + 2.15, 0, .2, GOLD, { seg: 9 }); }
    if (s.boost) for (const e of [-1, 1]) p.at(e * 2.05, 0, 0, 0, q => {
      q.cyl(0, .35, 0, .4, .4, GREY, { seg: 12, r2: .58 }); q.soft(0, .7, 0, 1.55, 4.7, 1.3, CREAM, { b: .3 }); q.box(0, .85, .6, 1.32, 4.35, .12, NAVY, { flat: 1 }); q.box(-e * .85, 2, 0, .4, .3, .5, GREY); q.box(-e * .85, 4.2, 0, .4, .3, .5, GREY);
      const n = e < 0 ? s.l : s.r; for (let i = 0; i < Math.max(n, s.slot); i++) cell(q, (i % 2 ? .31 : -.31), .95 + Math.floor(i / 2) * .84, .68, i < n); q.cyl(0, 5.35, 0, .72, .8, BLUE, { seg: 16, r2: .34 });
      const w = s.hats && s.hats[e < 0 ? 0 : 1]; if (w) q.at(0, 6.05, 0, 0, k => W[w[0]](k, w[1]), .78);
    });
    if (s.hatch) { const z = COT.r - .02; p.cyl(0, 3.6, z - .12, .78, .24, GOLD, { rx: PI / 2, seg: 22 }); if (s.hatch === 'open') { p.cyl(0, 3.6, z + .06, .62, .08, '#1c2246', { rx: PI / 2, seg: 20, flat: 1 }); p.at(-.8, 3.6, z + .5, -1.2, q => { q.cyl(0, 0, 0, .64, .14, SKY, { rx: PI / 2, seg: 20 }); }); } else { p.cyl(0, 3.6, z + .06, .62, .1, SKY, { rx: PI / 2, seg: 20 }); p.box(0, 3.35, z + .15, .46, .4, .14, INK); p.ring(0, 3.75, z + .2, .17, .06, INK, { seg: 12 }); p.ball(0, 3.55, z + .3, .07, GOLD, { seg: 6 }); } }
  };
  // giàn đỡ có cờ ghi số tầng cần đạt
  const gian = t => p => {
    p.cyl(0, 0, 0, 3.6, .22, '#5b6488', { seg: 26 }); p.cyl(0, .2, 0, 3.1, .06, '#8b95bd', { seg: 26, flat: 1 }); for (let i = 0; i < 8; i++) p.box(sin(i * PI / 4) * 3.3, .21, cos(i * PI / 4) * 3.3, .5, .05, .3, GOLD, { ry: i * PI / 4, flat: 1 });
    p.at(-3.5, 0, -1.7, 0, q => { for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * .4, .2, b * .4, .15, 10.6, .15, FAR); for (let i = 0; i < 9; i++) { q.box(0, .8 + i * 1.15, .4, .9, .1, .1, FAR); q.box(0, .8 + i * 1.15, .4, .1, 1.35, .08, FAR, { rz: i % 2 ? .72 : -.72 }); } q.box(1.9, 10.6, 0, 5.2, .3, .5, FAR); q.box(-.9, 10.3, 0, 1, .9, .9, GREY); q.box(3.5, 10.1, 0, .8, .5, .7, INK); });
    if (t) { p.box(-2.1, COT.h + COT.H - .06, -.6, 2.5, .12, .16, LIME); p.sign(-2.75, COT.h + COT.H + .1, -.3, String(t), { w: 1.5, h: 1.25, bg: LIME, fg: INK, frame: CREAM }); }
  };
  const nuts = (k, h) => p => { for (let i = 0; i < k; i++) vong(p, .1 + i * h, h, FAR); };
  const lua = k => p => { p.part(0, 0, 0, q => { q.cone(0, 0, 0, .62, 1.5 * k, FAR, { rx: PI, seg: 12, flat: 1 }); q.cone(0, .03, 0, .4, 1 * k, GOLD, { rx: PI, seg: 10, flat: 1 }); q.cone(0, .06, 0, .2, .6 * k, '#ffffff', { rx: PI, seg: 8, flat: 1 }); }, (g, t) => { g.scale.y = 1 + sin(t * 27) * .16; g.scale.x = 1 + sin(t * 21) * .08; }); };
  const khoi = (m, x, z, n = 9) => { for (let i = 0; i < n; i++) { const a = i * 2.4, r = m.prop(p => p.ball(0, .6, 0, .5 + (i % 3) * .25, i % 2 ? '#ffffff' : '#e8e4f2', { seg: 9 }), x + cos(a), 0, z + sin(a), { shadow: false }); r.move(x + cos(a) * (4 + i % 3), .3, z + sin(a) * (2.4 + i % 2), 1300, 1).then(() => m.tween(500, u => r.g.scale.setScalar(1 - u * .99))).then(() => r.remove()).catch(() => {}); } };
  const ke = n => p => { const rows = Math.ceil(n / 6); for (const s of [-1, 1]) p.box(s * 2.65, 0, 0, .2, rows * 1.05 + .5, 1, '#a56c38'); for (let j = 0; j <= rows; j++) p.box(0, .15 + j * 1.05, 0, 5.4, .13, 1, '#c98a4b'); };
  const lon = p => { p.cyl(0, 0, 0, .27, .72, FAR, { seg: 11 }); p.cyl(0, .22, 0, .285, .26, CREAM, { seg: 11, flat: 1 }); for (const y of [0, .68]) p.cyl(0, y, 0, .29, .06, '#dfe6ef', { seg: 11 }); };
  const rem = n => p => { const h = Math.ceil(n / 6) * 1.05 + .3; for (let i = 0; i < 9; i++) p.box(-2.44 + i * .61, .1, .1, .61, h, .1, i % 2 ? '#ffffff' : TEAL, { flat: 1 }); p.box(0, h, .1, 5.7, .22, .26, GOLD); p.sign(0, h / 2 - .6, .18, '?', { w: 1.3, h: 1.3, bg: 'none', board: false }); };
  const hat = p => { [[BLUE, 0], ['#a55df0', 1], [GOLD, 2]].forEach(([c, k]) => { p.part(0, 1.6, 0, q => { for (let i = 0; i < 5; i++) { const a = k * 2.1 + i * 1.26; const x = cos(a) * (.5 + i * .17), y = sin(a * 1.4) * .7, z = sin(a) * (.5 + i * .17), r = .2 - i * .016; q.cone(x, y, z, r, r * 1.9, c, { seg: 4, flat: 1 }); q.cone(x, y, z, r, r * 1.9, c, { seg: 4, rx: PI, flat: 1 }); } }, (g, t) => { g.rotation.y = t * (1.4 + k * .5); g.rotation.z = sin(t * 2 + k) * .4; }); }); };
  const mu = p => { p.ball(0, 0, 0, .7, GOLD, { seg: 16, sy: .8 }); p.cyl(0, -.06, 0, .82, .1, GOLD, { seg: 18 }); p.ball(0, 0, 0, .15, '#fff0b5', { seg: 14, sy: 4.05, sz: 4.85 }); p.sign(0, .1, .7, '🚀', { w: .42, h: .42, bg: 'none', board: false }); };
  // khoá mật mã: ba ô trên màn hình
  const oKhoa = l => `<div style="display:flex;gap:10px;background:${NAVY};border:6px solid ${INK};border-radius:26px;padding:10px 14px">${[0, 1, 2].map(i => `<span style="width:78px;height:84px;border-radius:16px;background:${l[i] ? '#d9ffc9' : '#fff'};border:5px solid ${INK};font-size:66px;font-weight:900;line-height:74px;text-align:center;color:${INK}">${l[i] || '?'}</span>`).join('')}</div>`;

  C.mission({ id: 'tramvutru2', after: 'tramvutru1', kid: 'bum', area: 'toan', skill: 'so.tach', title: 'Kỹ sư tên lửa', icon: '🔩', giver: WHO, levels: 3, total: [5, 6, 6], story, end,
    steps: async (m, lv) => {
      const B = C.blocks.robot, X = B.x, Z = B.z, RX = X - 3.2, RZ = Z + .4, chu = m.npc(WHO), hold = async f => { C.freeze(true); try { return await f(); } finally { if (song) { C.shot(null); C.freeze(false); } } }; let song = true; m.clean(() => { song = false; });   // đã thoát thì khung tự mở khoá, đừng mở nhầm của lượt sau
      const st = pick(TANG[lv]), sp = pick(PIN[lv]), sk = pick(KIM[lv]), s = { T: st.T, rings: [...Array(st.a).fill(TEAL), ...Array(st.b || 0).fill('#b48cff')], l: 0, r: 0 }, base = s.rings.slice(); let body = null, tower = m.prop(gian(st.T), RX, 0, RZ, { shadow: false });
      const draw = () => { if (body) body.remove(); body = m.prop(ship(s), RX, .2, RZ, { sr: 2.4 }); }; draw();
      const lift = y => { body.g.position.y = body.y0 + y; };
      const nhun = () => { m.tween(500, u => { body.g.scale.y = 1 + sin(u * PI * 3) * .035 * (1 - u); }).catch(() => {}); };

      // xuống xe, xe tự lui về góc sân cho khỏi choán chỗ chơi
      const xuong = async b => { const c = P.car; m.unride(); if (!c) return; const x = c.x, z = c.z, a = c.yaw; await m.tween(800, u => { c.x = x + (b.x - 9.5 - x) * u; c.z = z + (b.z + 16.8 - z) * u; c.yaw = a + (PI / 2 - a) * u; c.g.position.x = c.x; c.g.position.z = c.z; c.g.rotation.y = c.yaw; }); };

      // 0. Tô Tô gọi, chú Bíp Bốp đội mũ kỹ sư trưởng cho bé
      await hold(async () => {
        const c = K.call(m, X + 6.4, Z + 1, { ry: -.2 }); C.shot({ x: X + 2.6, z: Z + 3, y: 3.4, yaw: 0, dist: 17, pitch: .24 }); C.pal.spot = { x: X - .4, z: Z + 6.4 }; await m.walk(X + 2, Z + 5.4); await K.beep(m); c.bug(true); await m.nap(500); c.bug(false); await c.talk(T.toto);
        const o = C.hero.a.rig.head, q = new C.Paint(); mu(q); const g = q.mesh(); g.position.set(0, .62, 0); o.add(g); m.clean(() => { o.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); C.shot({ x: P.x, z: P.z, y: 1.9, yaw: 0, dist: 8, pitch: .2 }); P.yaw = 0; await m.say(T.mu); G.sfx('star'); await m.play('cheer', 900); c.remove();
      });

      // 1. chồng khoang: chọn các gói 1, 2, 3, 4 khoang cho đủ số tầng còn thiếu
      const need = tang.need(st), h = COT.H / st.T, px = X + 3.6, pz = Z + 1.6, sel = [], goi = [4, 2, 3, 1].map((k, i) => ({ k, x: X - 7.6 + i * 5, z: Z + 7.2 })); let cart = null;
      const xep = () => { let y = .5; for (const g of sel) { g.r.move(px, y, pz, 420, 2).catch(() => {}); y += g.k * h; } }, tong = () => sel.reduce((a, g) => a + g.k, 0), veCho = g => g.r.move(g.x, .12, g.z, 380, 1.5).catch(() => {}), xoa = () => { sel.splice(0).forEach(veCho); s.rings = base.slice(); draw(); };
      const lay = g => { const i = sel.indexOf(g); if (i < 0) sel.push(g); else { sel.splice(i, 1); veCho(g); } xep(); };
      const chong = async n => { goi.forEach(g => { if (sel.includes(g)) g.r.g.visible = false; }); for (let i = 0; i < n; i++) { const f = m.prop(p => vong(p, 0, h, FAR), px, 1.5, pz, { shadow: false }); await f.move(RX, COT.h + s.rings.length * h + .2, RZ, 330, 2.4); f.remove(); s.rings.push(FAR); draw(); G.sfx('pop'); } nhun(); goi.forEach(g => { g.r.g.visible = true; }); };
      await m.make({ key: `tang-${st.T}-${st.a}${st.b ? '-' + st.b : ''}`, label: st.b ? `${st.a} + ${st.b} + ? = ${st.T}` : `${st.a} + ? = ${st.T}`, skill: st.b ? 'toan.cong' : 'so.tach', shot: { x: -.4, z: -3, y: 3.2, dist: 23, pitch: .42 }, okAt: [9.7, 4.2],
        build: a => { cart = m.prop(p => { p.soft(0, .12, 0, 3.4, .36, 3, NAVY, { b: .1 }); for (const x of [-1.2, 1.2]) p.cyl(x, .22, 1.35, .3, .3, INK, { rx: PI / 2, seg: 12 }); p.box(1.6, .3, 0, .14, 1.6, 2.6, GOLD); }, px, 0, pz); goi.forEach(g => { g.r = m.prop(nuts(g.k, h), g.x, .12, g.z, { s: .92 }); a.pad(g.x - X, g.z - Z - 8, '', () => lay(g), { color: '#ffe0a8' }); }); },
        check: () => (tong() === need ? true : { g: tong() }), reset: xoa, wrong: () => { const n = tang.need(st), want = m._st ? n + 1 : n - 1; m._st = 1; sel.splice(0); let left = Math.max(1, want); for (const g of goi.slice().sort((a, b) => b.k - a.k)) if (g.k <= left) { left -= g.k; lay(g); } },
        solve: async fast => { let left = need; for (const g of goi.slice().sort((a, b) => b.k - a.k)) if (g.k <= left) { left -= g.k; lay(g); if (!fast) { G.sfx('pop'); await m.nap(700); } } },
        ask: tang.ask(st), explain: async r => { if (r.g) await chong(r.g); await m.say(tang.exp(st, r.g)); }, brief: tang.br(st), after: async () => { await chong(need); await m.say(tang.af(st)); } });
      goi.forEach(g => g.r.remove()); cart.remove(); tower.remove(); tower = m.prop(gian(0), RX, 0, RZ, { shadow: false });

      // 2. hai ống đẩy gắn vào hai bên, nhặt pin cho đủ
      s.boost = true; s.slot = sp.e || 10; s.l = sp.a; s.r = sp.b || 0; draw(); G.sfx('star'); nhun(); const canPin = pin.need(sp);
      await m.count({ key: `pin-${sp.e || sp.T}-${sp.a}${sp.b ? '-' + sp.b : ''}`, label: sp.e ? `Mỗi bên ${sp.e}: có ${sp.a} và ${sp.b}, thiếu mấy` : `${sp.a} + ? = ${sp.T}`, n: canPin, item: { icon: '🔋', build: cucPin }, ask: () => { const l = m._re === 2 ? [] : m._re ? T.lai : pin.ask(sp); m._re = 0; return m.say(l); }, explain: async g => { await m.say(pin.exp(sp, g)); m._re = 1; }, brief: async () => { await m.say(pin.br(sp)); m._re = 2; },
        after: async () => { const L0 = pin.l(sp); for (let i = 0; i < canPin; i++) { if (i < L0) s.l++; else s.r++; draw(); G.sfx('pop'); await m.nap(200); } s.slot = 0; draw(); nhun(); await m.say(pin.af(sp)); } });

      // 3. lái xe ra Gara, nghe mật mã ba âm, nhặt hai món giống nhau
      const ok = lv === 3 ? pick(REDS) : pick(lv === 1 ? W5 : Object.keys(NEAR)), GA = C.blocks.garage; let ds;
      if (lv === 1) ds = G.shuffle(W5.filter(w => w !== ok && VOW[w] !== VOW[ok])).slice(0, 3).map(w => ({ w, build: W[w] }));
      else if (lv === 2) ds = NEAR[ok].map(w => ({ w, html: w, y: 1.9, build: kien }));
      else { const [u, v] = G.shuffle(REDS.filter(w => w !== ok)); ds = [['blue', ok], ['red', u], ['blue', v]].map(([c, w]) => ({ w, c, build: p => W[w](p, HUE[c]) })); }
      const good = () => (lv === 1 ? { ok: true, w: ok, build: W[ok] } : lv === 2 ? { ok: true, w: ok, html: ok, y: 1.9, build: kien } : { ok: true, w: ok, c: 'red', build: p => W[ok](p, HUE.red) }), doc = async () => { if (lv === 3) await K.broken(m, 'red'); await K.broken(m, ok); };
      await m.ride('buggy', { say: T.gara }); await m.go({ x: GA.x, z: GA.z + 17.5 }, { icon: '🔧', r: 4 }); await xuong(GA); await m.walk(GA.x, GA.z + 11);
      await hold(async () => { const t = m.npc(THO); C.shot({ x: t.x, z: t.z, y: 1.8, yaw: .3, dist: 9, pitch: .26 }); await m.say(T.tho, THO); });
      await m.collect({ key: `mat-ma-${lv === 3 ? 'red-' : ''}${ok}`, label: `Nghe ba âm, tìm "${lv === 3 ? 'red ' : ''}${ok}"`, skill: 'ph.ghep', at: 'garage', items: [good(), good(), ...ds],
        ask: async () => { await m.say(lv === 3 ? T.nghe2 : T.nghe, THO); await doc(); },
        explain: async o => { if (o.c === 'blue') return m.say([T.xanh, EN('red')], THO); if (o.c) return m.say([T.dung, ...[...ok].map(K.S)], THO); if (m._nghe) return m.say([EN(o.w), T.can, EN(ok)], THO); m._nghe = 1; await m.say([EN(o.w), T.khac], THO); await K.broken(m, ok); }, brief: () => m.say(lv === 3 ? EN('red ' + ok) : EN(ok), THO), after: () => m.say([EN(lv === 3 ? 'red ' + ok : ok), T.mon], THO) });
      await m.ride('buggy', { say: T.ve }); await m.go({ x: X + 2, z: Z + 17.5 }, { icon: '🚀', r: 4 }); await xuong(B); await m.walk(X + 1, Z + 10);

      // 4. phụ tùng thành mũ của hai ống đẩy, tên lửa có mũi nhọn; mở khoá cửa khoang bằng ba chữ
      await hold(async () => {
        C.shot({ x: RX + 1, z: RZ + 2, y: 5, yaw: 0, dist: 19, pitch: .2 }); const col = lv === 3 ? HUE.red : undefined, two = [-1, 1].map(e => m.prop(p => W[ok](p, col), X + 2 + e, .5, Z + 9, { s: .78 })), top = m.prop(p => { p.cyl(0, 0, 0, COT.r, 1.1, RED, { seg: 20, r2: .72 }); p.cyl(0, 1.1, 0, .72, 1, RED, { seg: 20, r2: .08 }); p.ball(0, 2.15, 0, .2, GOLD, { seg: 9 }); }, RX + 7, 6, RZ, { shadow: false });
        await top.move(RX, COT.h + COT.H + .2, RZ, 900, 3); top.remove(); s.nose = true; draw(); G.sfx('star'); await Promise.all(two.map((r, i) => r.move(RX + (i ? 2.05 : -2.05), 6.25, RZ, 900, 4))); two.forEach(r => r.remove()); s.hats = [[ok, col], [ok, col]]; s.hatch = 'shut'; draw(); G.sfx('pop'); nhun(); await m.say(T.ngo); await m.nap(500);
      });
      const kw = pick(W5.filter(w => w !== ok)), seen = [], nhieu = [...G.shuffle([...'aei'].filter(c => !kw.includes(c))).slice(0, 1), ...G.shuffle([...'smtg'].filter(c => !kw.includes(c))).slice(0, 1)], khoa = m.label(oKhoa(seen), { x: X + 4.4, y: 6.4, z: RZ }, { far: 300, min: .7, max: 1 });
      await m.order({ key: `khoa-${kw}`, label: `Xếp chữ thành "${kw}"`, skill: lv === 3 ? 'ph.xep' : 'ph.ghep', items: [...[...kw].map((l, i) => ({ html: l, l, pos: i })), ...(lv > 1 ? nhieu.map(l => ({ html: l, l })) : [])], shot: { z: Z + 6, y: 4.2, dist: 23, pitch: .4 },
        ask: async () => { await m.say(lv === 3 ? T.khoa3 : T.khoa); if (lv === 3) await m.say(EN(kw)); else await K.broken(m, kw); }, explain: (o, p) => m.say([S.am(p), K.S(kw[p])]), brief: (o, p) => m.say(K.S(kw[p])), placed: async o => { seen.push(o.l); khoa.el.innerHTML = oKhoa(seen); G.sfx('star'); await m.nap(250); }, after: () => m.say(EN(kw)) });
      await hold(async () => { s.hatch = 'open'; draw(); G.sfx('star'); nhun(); C.shot({ x: RX + 1, z: RZ + 2, y: 3, yaw: .15, dist: 11, pitch: .18 }); await m.nap(500); const tt = m.prop(tatThoi, RX, 3.2, RZ + 1.4, { shadow: false }); G.sfx('pop'); tt.move(RX + 2.4, .1, RZ + 4, 900, 1.8).catch(() => {}); await m.say(T.tat); await m.nap(300); tt.remove(); }); khoa.remove();

      // 5. (mức 2, 3) chú Bíp Bốp uống mất dầu, còn mấy lon
      if (lv > 1) {
        const q = pick(DAU[lv]), KX = X + 4.6, KZ = Z + .6, at = i => [KX - 2.1 + (i % 6) * .84, .3 + Math.floor(i / 6) * 1.05, KZ], home = { x: chu.x, z: chu.z, yaw: chu.yaw }, all = []; m.clean(() => { Object.assign(chu, home); });
        const gia = m.prop(ke(q.n), KX, 0, KZ); for (let i = 0; i < q.n; i++) all.push(m.prop(lon, ...at(i), { shadow: false })); let man;
        const uong = async k => { for (let i = 0; i < k; i++) { const r = m.prop(lon, KX + 1.6, 1.4, KZ + .7, { shadow: false }); await r.move(chu.x - .5, 1.9, chu.z + .5, 240, .8); chu.anim = 'cheer'; await m.nap(90); G.sfx('pop'); const j = rac.length; rac.push(r); r.move(KX + 4.8 + (j % 4) * .85, .05, KZ + 2.8 + Math.floor(j / 4) * .85, 260, .6).catch(() => {}); } chu.anim = 'idle'; }, rac = [];
        await hold(async () => {
          C.shot({ x: KX + .6, z: KZ + 1, y: 2.4, yaw: 0, dist: 13, pitch: .22 }); m.walk(X - 1, Z + 8).catch(() => {}); await m.say(S.thung(q.n)); man = m.prop(rem(q.n), KX, 5.5, KZ + .62, { shadow: false }); await man.move(KX, 0, KZ + .62, 500); G.sfx('pop');
          await m.npcTo(WHO, KX + 5, KZ + 1); chu.yaw = -.2; const both = async (l, k) => { await Promise.all([m.say(l), uong(k)]); }; await both(S.uong(q.b), q.b); if (q.c) await both(S.uong2(q.c), q.c); for (let i = q.n - dau.u(q); i < q.n; i++) all[i].remove();
        });
        await m.choose({ key: `dau-${q.n}-${q.b}${q.c ? '-' + q.c : ''}`, label: `${q.n} − ${q.b}${q.c ? ' − ' + q.c : ''}`, skill: 'toan.tru', options: dau.opts(q).map((v, i) => ({ ok: i === 0, v, html: String(v) })), ask: again => m.say(again ? [dau.nho(q), T.conMay] : T.conMay), explain: o => m.say(dau.exp(q, o.v)), brief: () => m.say(dau.br(q)),
          after: async () => { C.shot({ x: KX, z: KZ + 1, y: 2.4, yaw: 0, dist: 12, pitch: .2 }); await man.move(KX, 6, KZ + .62, 700); man.remove(); await m.say(dau.af(q)); } });
        await hold(async () => { C.shot({ x: X, z: Z + 2, y: 3.4, yaw: 0, dist: 19, pitch: .26 }); for (const r of all.slice(0, dau.left(q))) { r.move(RX, 3.7, RZ + 1, 420, 2.5).then(() => r.remove()).catch(() => {}); G.sfx('pop'); await m.nap(110); } await m.nap(400); nhun(); await m.npcTo(WHO, home.x, home.z); chu.yaw = home.yaw; }); rac.forEach(r => r.remove()); gia.remove();
      }

      // 6. chỉnh sức đẩy: tia số nằm dưới đất, bé đứng vào số mà kim sẽ chỉ; lửa to dần theo số
      const goal = kim.goal(sk), o0 = sk.s, tx = v => X + (v - o0 - 3.5) * 2.5, tz = Z + 5.6; let sel2 = null, fire = null; const tia = m.prop(p => { p.soft(0, 0, 0, 20.6, .16, 2.7, NAVY, { b: .07 }); for (let i = 0; i < 8; i++) p.box((i - 3.5) * 2.5, .13, -1.12, 2.46, .06, .26, ['#7ed957', '#a5dc4a', '#cfe04a', '#ffe14d', '#ffd23f', '#ffb84a', '#ff9f43', '#ff7f4a'][i], { flat: 1 }); }, X, 0, tz, { shadow: false }), muiTen = m.prop(p => p.part(0, 0, 0, q => { q.cone(0, .9, 0, .5, .9, RED, { rx: PI, seg: 12 }); q.cyl(0, .9, 0, .2, .7, RED, { seg: 8 }); }, (g, t) => { g.position.y = sin(t * 4) * .15; }), tx(o0), 1.5, tz - .5, { shadow: false });
      const dot = v => { if (fire) fire.remove(); fire = v ? m.prop(lua(.35 + (v - o0) * .09), RX, .62, RZ, { shadow: false }) : null; }, toi = v => { sel2 = v; muiTen.move(tx(v == null ? o0 : v), 1.5, tz - .5, 260, .5).catch(() => {}); dot(v); };
      await m.make({ key: `kim-${sk.s}-${sk.k}${sk.j ? '-' + sk.j : ''}`, label: `${sk.s} + ${sk.k}${sk.j ? ' − ' + sk.j : ''}`, skill: 'toan.cong', shot: { z: -2.2, y: 2.6, dist: 23, pitch: .46 }, okAt: [10, 4.4],
        build: a => { for (let i = 0; i < 8; i++) a.pad(tx(o0 + i) - X, tz - Z - 8, String(o0 + i), () => toi(o0 + i), { r: 1.05, y: .4, pad: false, build: p => { p.cyl(0, .06, 0, 1.12, .14, INK, { seg: 22 }); p.cyl(0, .08, 0, .98, .16, i ? SKY : GOLD, { seg: 22, flat: 1 }); } }); },
        check: () => (sel2 === goal ? true : { v: sel2 }), reset: () => toi(null), wrong: () => { const v = m._kim ? goal + 1 : sk.j ? sk.s + sk.k : goal - 1; m._kim = 1; toi(v); },
        solve: async fast => { if (fast) return toi(goal); toi(o0); for (let v = o0 + 1; v <= o0 + sk.k; v++) { await m.nap(420); G.sfx('pop'); toi(v); } for (let v = o0 + sk.k - 1; v >= goal; v--) { await m.nap(520); G.sfx('pop'); toi(v); } }, ask: kim.ask(sk), explain: r => m.say(kim.exp(sk, r.v)), brief: kim.br(sk), after: kim.af(sk) });
      tia.remove(); muiTen.remove(); dot(null);

      // 7. thử lửa: nhấc lên một chút rồi hạ xuống
      await hold(async () => {
        C.shot({ x: X, z: Z + 4, y: 5, yaw: 0, dist: 23, pitch: .2 }); await Promise.all([m.walk(X + 4, Z + 10.5), m.say(T.lui)]); await m.say(T.bay); const fl = [-2.05, 0, 2.05].map((d, i) => ({ d, y: i === 1 ? .75 : .55, r: m.prop(lua(i === 1 ? 1.9 : 1.4), RX + d, .6, RZ, { shadow: false }) })), up = y => { lift(y); fl.forEach(f => { f.r.g.position.y = f.y + .2 + y; }); }; G.sfx('win'); khoi(m, RX, RZ, 10); K.note(90, 1.6, 'sawtooth', .12, 150);
        await m.tween(1700, u => { up(u * 3); body.g.rotation.z = sin(u * 9) * .03; }); await m.tween(700, u => up(3 + sin(u * PI * 2) * .25)); khoi(m, RX, RZ, 7); await m.tween(1500, u => up(3 - u * 3)); fl.forEach(f => f.r.remove()); lift(0); body.g.rotation.z = 0; G.sfx('star'); nhun(); await m.nap(700);
        C.shot({ x: chu.x, z: chu.z, y: 2, yaw: .35, dist: 9, pitch: .24 }); chu.anim = 'cheer'; for (let i = 0; i < 3; i++) { const n = m.prop(p => { p.cyl(0, 0, 0, .3, .2, GOLD, { seg: 6 }); p.cyl(0, .2, 0, .15, .03, INK, { seg: 10, flat: 1 }); }, chu.x, 1.6, chu.z + .3, { shadow: false }); n.move(chu.x + 1 + i * .6, .05, chu.z + 1.6 - i * .3, 600, 1.3).catch(() => {}); G.sfx('pop'); await m.nap(180); } await m.say(T.vui); chu.anim = 'idle';
      });

      // 8. Tô Tô gọi, cốc cốc cốc, hạt lấp lánh ba màu, bắt âm u
      const c2 = K.call(m, X + 6.4, Z + 1, { ry: -.2 }); let hx = null;
      await hold(async () => { C.shot({ x: X + 4, z: Z + 3, y: 3.4, yaw: 0, dist: 16, pitch: .22 }); C.pal.spot = { x: X + 3.8, z: Z + 5.6 }; await m.walk(X + 1.5, Z + 6); await K.beep(m); c2.anim('cheer'); await c2.talk(T.goiLai[0]); await K.knock(m); c2.bug(true); await c2.talk(T.goiLai.slice(1)); c2.bug(false);
        hx = m.prop(hat, X - 12, 7, Z - 1, { shadow: false }); C.shot({ x: X, z: Z + 5, y: 4, yaw: 0, dist: 22, pitch: .3 }); G.sfx('star'); await hx.move(X + 9, 5.5, Z + 1, 1300, 2.5); await hx.move(X - 5, .2, Z + 11, 1300, 3.5); });
      await m.go({ x: X - 5, z: Z + 11 }, { say: T.hat, icon: '✨', r: 2 });
      await hold(async () => { hx.remove(); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .45); let bd = m.prop(p => K.board(p, 1), X, 0, Z + 5, {}); C.shot({ x: X, z: Z + 5.4, y: 2.2, yaw: 0, dist: 11, pitch: .2 }); C.pal.spot = { x: X + 4.6, z: Z + 6 }; await m.walk(X - 3.6, Z + 7.4); await m.say([T.bat, K.S('u')]); bd.remove(); bd = m.prop(p => K.board(p, 2), X, 0, Z + 5, {}); G.sfx('star'); await m.say([K.S('f'), K.S('u')]); await m.play('cheer', 900); });
      C.shot({ x: RX + 1, z: RZ + 2, y: 4.4, yaw: .1, dist: 16, pitch: .2 });
    },
    lines: () => {
      const A = [1, 2, 3], st = A.flatMap(l => TANG[l]), sp = A.flatMap(l => PIN[l]), sd = [...DAU[2], ...DAU[3]], sk = A.flatMap(l => KIM[l]);
      return uniq([...Object.values(T).flat(), ...st.flatMap(q => [...tang.ask(q), ...range(0, 10).flatMap(g => tang.exp(q, g)), ...tang.br(q), ...tang.af(q)]), ...sp.flatMap(q => [...pin.ask(q), ...range(1, Math.min(14, pin.need(q) + 3)).flatMap(g => pin.exp(q, g)), ...pin.br(q), pin.af(q)]), ...sd.flatMap(q => [S.thung(q.n), S.uong(q.b), ...(q.c ? [S.uong2(q.c)] : []), dau.nho(q), ...dau.opts(q).slice(1).flatMap(v => dau.exp(q, v)), ...dau.br(q), ...dau.af(q)]),
        ...sk.flatMap(q => [...kim.ask(q), ...[null, ...range(q.s, q.s + 7)].flatMap(v => kim.exp(q, v)), ...kim.br(q), kim.af(q)]), ...[0, 1, 2].map(S.am), ...K.enLines(['box', 'fan', 'pin', 'can', 'lid', 'pot', 'red', 'f', 'u']).filter(l => l !== EN('f') && l !== EN('u')), ...REDS.map(w => EN('red ' + w))]);
    } });
})();

