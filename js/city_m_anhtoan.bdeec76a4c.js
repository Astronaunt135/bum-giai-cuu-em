// Nhiệm vụ "Đội trưởng dẫn đường": ba bé cánh cụt lần đầu ra phố. Đội mũ, tìm chỗ qua đường, nhìn đèn, nhìn trái nhìn phải (gặp Ốc Sên đua xe), nắm tay em, rồi qua đường thật sang công viên
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', WHITE = '#fffaf0', RED = '#f5334a', GREEN = '#1fc15a', SUN = '#ffd23f', ROAD = '#6d768a';
  Object.assign(G.learn.SKILLS, { 'kn.antoan': 'Đi đường an toàn' });
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n), rnd = n => Math.floor(Math.random() * n), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- câu nói
  const T = {
    viec: 'Con làm đội trưởng dẫn đường, đưa ba bé sang công viên nhé!', den: 'Kìa! Ba bé đi xe trượt mà chưa đội mũ!',
    mu1: 'Con nhặt ba mũ bảo hiểm cho ba bé nhé.', mu2: 'Ai đi xe mà chưa đội mũ? Con chạy tới đưa mũ nhé.', mu3: 'Mỗi bé cần đồ gì để đi an toàn?', mu3b: 'Đây là mũ bảo hiểm, dây an toàn và áo phao.',
    noi: 'Cái nồi để nấu canh, đội lên lỏng lẻo, rơi ngay.', non: 'Nón lá che nắng, nhưng không che được đầu khi ngã.', giay: 'Mũ giấy mỏng lắm, ngã là bẹp ngay.', muB: 'Mũ bảo hiểm cứng, tròn và có dây cài.',
    coMu: 'Bạn này đi xe và đã đội mũ rồi.', diBo: 'Bạn này đi bộ, nên không cần mũ bảo hiểm.', docSach: 'Bạn này ngồi đọc sách, không đi xe.', timXe: 'Con tìm bạn đứng trên xe mà đầu chưa có mũ.',
    truot: 'Bé đi xe trượt.', dap: 'Bé đi xe đạp.', may: 'Bé ngồi xe máy với mẹ.', oto: 'Bé ngồi trong ô tô.', thuyen: 'Bé đi thuyền trên sông.',
    e_mu: 'Đi xe hai bánh dễ ngã, nên cần mũ bảo hiểm.', e_day: 'Ngồi ô tô thì cần dây an toàn giữ mình lại.', e_phao: 'Đi thuyền thì cần áo phao để nổi trên nước.',
    cho1: 'Con dẫn các bé qua đường ở chỗ nào?', cho3: 'Con nhìn kỹ xem có gì che mất đường không nhé.', choOk: 'Đúng rồi! Vạch trắng là chỗ dành cho người đi bộ.',
    ngua: 'Đây là bạn Ngựa Vằn ngủ quên, không phải vạch qua đường!', xeDo: 'Chỗ này bị xe đỗ che, bác tài không thấy mình.', cua: 'Chỗ này là khúc cua, bụi cây che mất xe tới.', tai: 'Vạch này bị xe tải to che, mình không thấy xe tới.', choB: 'Con tìm vạch trắng mà hai bên đều trống nhé.',
    denAsk: 'Đi hay dừng? Con nhìn đèn rồi dẫn các bé nhé.', do_: 'Người trong đèn màu đỏ.', xanh: 'Người trong đèn màu xanh.', nhay: 'Đèn xanh nhấp nháy, sắp hết giờ rồi.', coi: 'Đèn xanh, mà xe cứu thương đang hú còi.', xeXanh: 'Đèn của ô tô màu xanh, ô tô đang chạy.', xeDung: 'Đèn của ô tô màu đỏ, ô tô đã dừng hẳn.',
    w_do: 'Người đỏ đứng yên, nên mình cũng đứng yên.', w_xanh: 'Người xanh bước đi, nên mình được đi.', w_nhay: 'Đèn sắp đổi sang đỏ, đi bây giờ không kịp đâu.', w_coi: 'Xe cứu thương vội lắm, mình nhường xe đi trước.', w_xeXanh: 'Đèn xanh này cho ô tô đi, nên mình phải dừng.', w_xeDung: 'Ô tô dừng hẳn rồi, nên mình được đi.',
    nhin1: 'Con bước vào mũi tên để nhìn trái, nhìn phải.', nhin1b: 'Hai bên trống xe thì con vào dấu tích nhé.', nhin2: 'Con nhìn trái, nhìn phải, rồi nhìn trái lần nữa.', nhin3: 'Đường này xe tới bất ngờ lắm.', nhin3b: 'Con nhìn tới khi cả hai bên đều trống nhé.',
    xeT: 'Bên trái có xe! Mình đợi xe qua.', xeP: 'Bên phải có xe! Mình đợi xe qua.', trongT: 'Bên trái trống rồi.', trongP: 'Bên phải trống rồi.',
    brum: 'Brừm! Brừm! Tránh ra, siêu xe tới đây!', oc: 'Ơ, siêu xe là bạn Ốc Sên bé xíu!', moi: 'Tớ dừng xe rồi. Mời các bạn qua!',
    c_L: 'Con chưa nhìn bên trái.', c_R: 'Con chưa nhìn bên phải.', c_L2: 'Con còn thiếu một lần nhìn trái nữa.', c_vi: 'Xe mới có thể vừa tới, nên mình nhìn lại cho chắc.', c_LT: 'Con chưa thấy bên trái trống xe.', c_RT: 'Con chưa thấy bên phải trống xe.', c_hai: 'Con nhìn đủ hai bên rồi mới đi nhé.', nhinOk: 'Qua đường an toàn rồi! Các bé học nhanh ghê.',
    dat: 'Bé Út hay chạy lung tung lắm.', dat2: 'Con dắt bé Út thế nào cho an toàn?', dat3: 'Con nhìn xem ai đi gần xe hơn nhé.', d_ngoai: 'Bé Út đang đi sát chỗ xe chạy.', d_chay: 'Bé Út chạy trước một mình, nguy hiểm lắm.', d_may: 'Mải xem điện thoại thì không thấy xe tới.', d_B: 'Con nắm tay em, và đi phía ngoài che cho em.', datOk: 'Nắm tay thật chặt, em đi phía trong. Giỏi quá!',
    that: 'Bây giờ mình ra đường thật nhé!', cho: 'Đèn đỏ. Mình nắm tay nhau đứng đợi nhé.', dongThanh: 'Nhìn trái, nhìn phải! Trống rồi, đội trưởng ơi!', diThoi: 'Đèn xanh rồi! Con dẫn các bé đi trên vạch nhé.', cv: 'Mình vào công viên chơi thôi!',
    oc1: 'Brừm! Tớ tới trước, vì tớ đi xe buýt!', oc2: 'Đội trưởng ơi, chỉ tớ cách qua đường với!',
    thuTu0: 'Qua đường thì việc nào trước, việc nào sau?', thuTu: 'Con đi qua các hình theo đúng thứ tự nhé.', thuTu3: 'Có một hình không an toàn, con đừng đi vào nhé.', truoc: 'Trước đó còn một việc nữa con ạ.',
    b_dung: 'Dừng lại ở mép đường.', b_den: 'Đợi đèn người đi bộ màu xanh.', b_nhin: 'Nhìn trái, nhìn phải.', b_di: 'Đi thẳng trên vạch trắng.', b_chay: 'Chạy ào ra đường thì xe không kịp dừng.',
    r_dung: 'Chưa dừng lại thì con dễ bước xuống lòng đường.', r_den: 'Đèn còn đỏ thì mình chưa được đi.', r_nhin: 'Chưa nhìn hai bên thì con không biết có xe tới.',
    n_dung: 'Bây giờ là lúc dừng lại ở mép đường.', n_den: 'Bây giờ là lúc đợi đèn xanh.', n_nhin: 'Bây giờ là lúc nhìn trái, nhìn phải.', n_di: 'Bây giờ là lúc đi trên vạch trắng.',
    nho: 'Tớ nhớ rồi! Tớ sẽ đi chậm thật chậm.', lon: 'Ngoài đời, con nhớ nắm tay người lớn khi qua đường nhé!', vui: 'Hoan hô đội trưởng dẫn đường!',
  };
  const story = h => [`${h} ơi, ba bé cánh cụt lần đầu ra phố!`, T.viec], end = 'Phố mình an toàn hơn nhờ có con. Huy hiệu này tặng con đó!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  // người hình que: đứng, đi, chạy. Khung 60x100
  const man = (kind, c, x = 0, y = 0, k = 1) => { const l = d => `<path d="${d}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`; return `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="${kind === 'run' ? 38 : 30}" cy="13" r="12" fill="${c}"/>${kind === 'stand' ? `<rect x="19" y="29" width="22" height="36" rx="8" fill="${c}"/>` + l('M15 34V60') + l('M45 34V60') + l('M24 64V94') + l('M36 64V94') : kind === 'walk' ? `<rect x="20" y="29" width="20" height="36" rx="8" fill="${c}"/>` + l('M21 34L8 54') + l('M39 34L52 52') + l('M26 64L12 93') + l('M34 64L50 93') : `<path d="M36 32L26 62" stroke="${c}" stroke-width="21" stroke-linecap="round"/>` + l('M34 34L12 38L6 52') + l('M38 36L52 48L62 40') + l('M26 64L44 74L40 94') + l('M24 64L10 78L-8 76')}</g>`; };
  const lampSvg = (kind, on) => { const c = kind === 'stand' ? RED : GREEN; return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="57" fill="${on ? (kind === 'stand' ? '#5a0f1f' : '#0c4527') : '#39335a'}"/>${man(kind, on ? (kind === 'stand' ? '#ff5b6e' : '#4dff8f') : '#524b76', 30, 12, .98)}</svg>`; };
  const BIN = { di: svg(150, 150, 140, `<circle cx="75" cy="56" r="53" fill="${GREEN}" ${st}/>${man('walk', '#fff', 45, 9, .96)}<text x="75" y="146" text-anchor="middle" font-size="38" font-weight="900" fill="${INK}">ĐI</text>`), dung: svg(150, 150, 140, `<path d="M53 3H97L128 34V78L97 109H53L22 78V34Z" fill="${RED}" ${st}/><g fill="#fff"><rect x="50" y="34" width="10" height="38" rx="5"/><rect x="62" y="24" width="10" height="46" rx="5"/><rect x="74" y="22" width="10" height="46" rx="5"/><rect x="86" y="28" width="10" height="42" rx="5"/><path d="M50 58H96V72Q96 95 74 95Q62 95 54 84L36 66Q34 58 42 58L52 66Z"/></g><text x="75" y="146" text-anchor="middle" font-size="38" font-weight="900" fill="${INK}">DỪNG</text>`) };
  const SAFE = {
    mu: svg(140, 120, 150, `<path d="M16 78Q14 16 72 16Q124 18 126 74L134 84H16Z" fill="${RED}" ${st}/><path d="M60 17Q52 44 54 82M92 21Q100 46 98 82" fill="none" stroke="#fff" stroke-width="9"/><path d="M34 86Q44 116 70 114Q92 112 102 86" fill="none" ${st} stroke-width="7"/><rect x="60" y="106" width="22" height="13" rx="4" fill="${SUN}" ${st}/>`),
    day: svg(140, 120, 150, `<rect x="36" y="4" width="68" height="112" rx="18" fill="#8fb4e8" ${st}/><circle cx="70" cy="36" r="19" fill="#ffdcb8" ${st}/><path d="M48 60H92L98 110H42Z" fill="${SUN}" ${st}/><path d="M92 58L46 108" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M42 102H98" stroke="${INK}" stroke-width="14"/><rect x="38" y="94" width="20" height="18" rx="4" fill="${RED}" ${st}/>`),
    phao: svg(140, 120, 150, `<path d="M36 8H56Q70 40 84 8H104L118 40V112H22V40Z" fill="#ff8a2e" ${st}/><path d="M70 34V112" ${st}/><path d="M24 62H116M24 90H116" stroke="#fff" stroke-width="9"/><rect x="58" y="54" width="24" height="16" rx="4" fill="${INK}"/><rect x="58" y="82" width="24" height="16" rx="4" fill="${INK}"/>`),
  };
  const zeb = (y0, n) => range(0, n - 1).map(i => `<rect x="${12 + i * 25}" y="${y0}" width="15" height="34" fill="#fff"/>`).join('');
  const STEP = {
    dung: svg(160, 140, 150, `<rect x="3" y="3" width="154" height="134" rx="18" fill="#d4f3ff" ${st}/><path d="M5 106H92V136H20Q5 136 5 122Z" fill="#e9d9bd"/><path d="M92 106H155V122Q155 136 140 136H92Z" fill="${ROAD}"/><path d="M92 104V136" ${st}/>${man('stand', '#2f7be0', 34, 14, .95)}<circle cx="120" cy="50" r="26" fill="${RED}" ${st}/><path d="M106 50H134" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`),
    den: svg(160, 140, 150, `<rect x="3" y="3" width="154" height="134" rx="18" fill="#d4f3ff" ${st}/><path d="M80 126V136" ${st} stroke-width="12"/><rect x="42" y="8" width="76" height="120" rx="16" fill="${INK}"/><circle cx="80" cy="38" r="24" fill="#5a4a6a"/><circle cx="80" cy="94" r="29" fill="${GREEN}"/>${man('walk', '#fff', 65, 70, .5)}`),
    nhin: svg(160, 140, 150, `<rect x="3" y="3" width="154" height="134" rx="18" fill="#d4f3ff" ${st}/><circle cx="80" cy="62" r="40" fill="#ffdcb8" ${st}/><path d="M42 52Q44 18 80 18Q116 18 118 52Q80 32 42 52Z" fill="#5a3a22" ${st}/><circle cx="64" cy="64" r="10" fill="#fff" ${st} stroke-width="4"/><circle cx="96" cy="64" r="10" fill="#fff" ${st} stroke-width="4"/><circle cx="60" cy="64" r="5" fill="${INK}"/><circle cx="100" cy="64" r="5" fill="${INK}"/><path d="M70 84Q80 92 90 84" fill="none" ${st}/><path d="M56 122H20M20 122L34 111M20 122L34 133M104 122H140M140 122L126 111M140 122L126 133" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`),
    di: svg(160, 140, 150, `<rect x="3" y="3" width="154" height="134" rx="18" fill="${ROAD}" ${st}/>${zeb(98, 6)}${man('walk', SUN, 50, 6, .98)}`),
    chay: svg(160, 140, 150, `<rect x="3" y="3" width="154" height="134" rx="18" fill="${ROAD}" ${st}/>${man('run', SUN, 30, 24, .9)}<path d="M6 44H22M6 64H18M6 118H24" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M104 96V72L114 52H152V96Z" fill="${RED}" ${st}/><path d="M118 58H152V74H112Z" fill="#cdefff" ${st}/><circle cx="126" cy="98" r="13" fill="${INK}"/><circle cx="126" cy="98" r="5" fill="#fff"/>`),
  };

  // ---------- vật trong cảnh
  const SC = ['#ff5d6c', '#ffc22e', '#35c49a'];
  // cánh cụt con (hoặc gà con: bird = true), cao chừng 1,75
  const chick = (p, scarf, o = {}) => {
    const main = o.bird ? '#ffd84d' : '#33416e', belly = o.bird ? '#fff3b8' : '#ffffff', beak = '#ff9a2e';
    p.ball(0, .66, 0, .52, main, { seg: 14, sy: 1.15 }); p.ball(0, .62, .15, .43, belly, { seg: 12, sy: 1.12 }); p.ball(0, 1.36, 0, .45, main, { seg: 16 });
    if (!o.bird) for (const s of [-1, 1]) p.ball(s * .15, 1.33, .19, .275, '#ffffff', { seg: 10 });
    for (const s of [-1, 1]) { p.ball(s * .17, 1.42, .42, .075, INK, { seg: 8 }); p.ball(s * .17 + .025, 1.45, .485, .026, '#ffffff', { seg: 5 }); p.ball(s * .3, 1.26, .36, .08, '#ff9fb2', { seg: 7, sz: .4 }); p.ball(s * .53, .78, .02, .17, main, { seg: 8, sy: 2.1, sz: .8, rz: s * (o.up ? 2.4 : .5) }); p.ball(s * .22, .08, .16, .2, beak, { seg: 8, sy: .45, sz: 1.35 }); }
    p.cone(0, 1.27, .42, .11, .26, beak, { seg: 8, rx: PI / 2 }); p.ball(0, 1.8, -.03, .09, main, { seg: 6, sy: 1.6 });
    p.ring(0, 1, 0, .4, .1, scarf, { rx: PI / 2, seg: 16 }); p.box(.2, .58, .47, .17, .42, .07, scarf, { rz: .12 });
  };
  const helmet = c => p => { p.ball(0, .02, -.02, .55, c, { seg: 16, sy: .82 }); p.cyl(0, -.1, 0, .57, .12, WHITE, { seg: 18 }); p.soft(0, -.08, .5, .62, .1, .34, c, { b: .04 }); for (const s of [-1, 1]) p.raw(new p.T.TorusGeometry(1, .09, 5, 20), s * .2, .02, -.02, .51, .42, .6, WHITE, { ry: PI / 2 }); p.ball(0, .3, .33, .11, SUN, { seg: 7, sz: .5 }); };
  const strap = p => { for (const s of [-1, 1]) p.box(s * .4, -.5, .1, .07, .48, .07, INK, { rz: s * -.3 }); p.box(0, -.54, .12, .54, .08, .09, INK); p.box(.1, -.58, .15, .18, .15, .1, SUN); };
  const bigHelmet = c => p => p.at(0, .72, 0, 0, q => { helmet(c)(q); strap(q); }, 1.25);
  const pot = p => { p.cyl(0, .15, 0, .62, .75, '#9fb0c6', { seg: 16, r2: .66 }); p.cyl(0, .88, 0, .7, .07, '#d5deea', { seg: 16 }); p.cyl(0, .94, 0, .5, .08, '#7f8ea3', { seg: 14 }); p.ball(0, 1.12, 0, .13, INK, { seg: 7 }); for (const s of [-1, 1]) p.box(s * .82, .58, 0, .34, .12, .3, INK); };
  const non = p => { p.cone(0, .15, 0, 1, .85, '#f2d68a', { seg: 20 }); p.ring(0, .17, 0, .98, .05, '#c99a4a', { rx: PI / 2, seg: 20 }); p.ring(0, .48, 0, .62, .025, '#c99a4a', { rx: PI / 2, seg: 18 }); for (const s of [-1, 1]) p.ball(s * .22, .42, .72, .13, '#ff7aa2', { seg: 7 }); };
  const party = p => { p.cone(0, .15, 0, .55, 1.25, '#b48cff', { seg: 14 }); for (const [y, r, c] of [[.35, .47, SUN], [.7, .33, '#ff7aa2'], [1, .2, '#7ed957']]) p.ring(0, y, 0, r, .05, c, { rx: PI / 2, seg: 14 }); p.ball(0, 1.45, 0, .17, SUN, { seg: 8 }); };
  const scooter = c => p => { p.soft(0, .14, 0, .56, .12, 1.5, c, { b: .05 }); for (const z of [-.72, .8]) { p.cyl(-.09, .18, z, .18, .18, INK, { rz: -PI / 2, seg: 10 }); p.cyl(-.1, .18, z, .08, .2, WHITE, { rz: -PI / 2, seg: 7 }); } p.cyl(0, .2, .82, .06, 1.1, '#d5deea', { seg: 7, rx: -.12 }); p.box(0, 1.24, .69, .95, .1, .1, INK); for (const s of [-1, 1]) p.ball(s * .47, 1.29, .69, .1, c, { seg: 7 }); };
  const rider = (c, hat, bird) => p => { p.at(0, 0, 0, .45, q => { scooter(c)(q); q.at(0, .24, -.12, 0, k => { chick(k, c, { bird }); if (hat) k.at(0, 1.52, 0, 0, h => { helmet(hat)(h); }); }); }, 1.15); };
  const walker = p => { p.at(0, 0, 0, .3, q => { chick(q, '#6cb8ff', { bird: 1 }); q.box(.62, .8, .1, .025, 1.5, .025, WHITE); q.ball(.62, 2.6, .1, .42, '#ff7aa2', { seg: 10, sy: 1.15 }); }, 1.1); };
  const reader = p => { p.soft(0, 0, -.1, 1.5, .4, 1.2, '#7ed957', { b: .15 }); p.at(0, .3, -.15, 0, q => { chick(q, '#b48cff', { bird: 1 }); for (const s of [-1, 1]) q.box(s * .27, .55, .68, .54, .66, .07, '#ff7a6b', { ry: s * .4, rx: -.4 }); for (const s of [-1, 1]) q.box(s * .26, .6, .64, .46, .56, .07, '#ffffff', { ry: s * .4, rx: -.4 }); }, 1.05); };
  // ô tô đồ chơi, đầu xe hướng +z, dài 2,9
  const car = (c, amb) => p => {
    p.soft(0, .3, 0, 1.55, .7, 2.9, c, { b: .25 }); if (amb) { p.soft(0, .85, -.35, 1.5, 1.05, 2, c, { b: .2 }); p.box(0, .62, 0, 1.58, .16, 2.6, RED); for (const s of [-1, 1]) { p.box(s * .77, 1.2, -.5, .05, .56, .18, RED); p.box(s * .77, 1.39, -.5, .05, .18, .56, RED); } p.box(0, 1.05, .67, 1.2, .6, .06, '#cdefff', { flat: 1 }); p.part(0, 2, -.1, q => { q.box(-.28, 0, 0, .4, .25, .3, RED); q.box(.28, 0, 0, .4, .25, .3, '#3f8cff'); }, (g, t) => { g.rotation.y = Math.floor(t * 5) % 2 * PI; g.scale.y = 1 + Math.sin(t * 20) * .3; }); }
    else { p.soft(0, .88, -.2, 1.3, .7, 1.55, c, { b: .22, top: WHITE }); p.box(0, 1, .56, 1.05, .42, .08, '#cdefff', { rx: -.2, flat: 1 }); for (const s of [-1, 1]) p.box(s * .64, 1, -.2, .06, .4, 1, '#cdefff', { flat: 1 }); }
    for (const s of [-1, 1]) { p.ball(s * .45, .72, 1.42, .2, '#ffffff', { seg: 9, sz: .5 }); p.ball(s * .45, .72, 1.51, .1, INK, { seg: 7, sz: .5 }); for (const z of [-.9, .9]) { p.cyl(s * .78 - .12, .33, z, .33, .24, INK, { rz: -PI / 2, seg: 12 }); p.cyl(s * .9 - .03, .33, z, .16, .06, WHITE, { rz: -PI / 2, seg: 8 }); } }
    p.box(0, .42, 1.45, .6, .08, .05, INK);
  };
  const truck = p => { p.soft(0, .45, -.6, 1.9, 2.1, 3, '#ffb13b', { b: .15 }); p.soft(0, .45, 1.5, 1.8, 1.4, 1.2, '#3f8cff', { b: .2 }); p.box(0, 1.1, 2.1, 1.4, .55, .06, '#cdefff', { flat: 1 }); for (const s of [-1, 1]) for (const z of [-1.4, 1.4]) p.cyl(s * .9 - .14, .42, z, .42, .28, INK, { rz: -PI / 2, seg: 12 }); };
  // ngựa vằn nằm ngủ
  const zebra = p => {
    p.ball(0, .62, 0, .62, '#ffffff', { seg: 14, sz: 1 }); p.raw(new p.T.SphereGeometry(1, 16, 11), 0, .6, 0, 1.45, .62, .72, '#ffffff');
    for (let i = -3; i <= 3; i++) { const x = i * .36, r = Math.sqrt(1 - (x / 1.47) ** 2); p.raw(new p.T.TorusGeometry(1, .09, 5, 18), x, .6, 0, .72 * r + .03, .62 * r + .03, .9, INK, { ry: PI / 2 }); }
    p.ball(1.55, .55, .35, .42, '#ffffff', { seg: 12 }); p.ball(1.9, .42, .55, .27, '#6b6480', { seg: 10 }); for (const s of [-1, 1]) { p.cone(1.45 + s * .16, .85, .35, .12, .4, '#ffffff', { seg: 6, rz: -s * .25 }); p.box(1.5 + s * .15, .62, .74, .17, .05, .04, INK); } for (let i = 0; i < 4; i++) p.box(1.2 - i * .28, 1.05 + (i ? .1 : 0), .1, .14, .3, .14, INK); p.box(1.52, .8, .62, .4, .07, .1, INK);
    for (const [x, z] of [[-.9, .75], [-.4, .85], [.4, .85], [.8, .75]]) { p.cyl(x, .16, z, .13, .55, '#ffffff', { rx: PI / 2, seg: 7 }); p.ball(x, .16, z + .58, .15, INK, { seg: 7 }); }
    p.sign(1.6, 1.5, .3, 'z', { w: .5, h: .5, bg: 'none', fg: '#3f6fd8', board: false }); p.sign(2, 1.95, .3, 'Z', { w: .75, h: .75, bg: 'none', fg: '#3f6fd8', board: false }); p.sign(2.5, 2.6, .3, 'Z', { w: 1, h: 1, bg: 'none', fg: '#3f6fd8', board: false });
  };
  const snail = p => {
    p.ball(0, .2, .1, .26, '#ffcf8a', { seg: 10, sy: .75, sz: 2.8 }); p.ball(0, .5, .72, .27, '#ffcf8a', { seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .12, .66, .74, .035, .4, '#ffcf8a', { seg: 5, rz: -s * .3 }); p.ball(s * .24, 1.1, .74, .12, '#ffffff', { seg: 8 }); p.ball(s * .24, 1.1, .84, .06, INK, { seg: 6 }); } p.box(0, .4, .97, .2, .05, .04, '#a8434f');
    p.ball(0, .66, .68, .24, RED, { seg: 12, sy: .75 }); p.box(0, .7, .86, .1, .12, .1, WHITE);
    p.cyl(-.26, .72, -.15, .58, .52, '#ff7a45', { rz: -PI / 2, seg: 18 }); for (const s of [-1, 1]) { p.ring(s * .27, .72, -.15, .44, .07, SUN, { ry: PI / 2, seg: 16 }); p.ring(s * .28, .72, -.15, .22, .06, WHITE, { ry: PI / 2, seg: 12 }); }
    for (const s of [-1, 1]) { p.cyl(s * .32, .3, -.55, .12, .5, '#9fb0c6', { rx: -PI / 2, seg: 8 }); p.part(s * .32, .3, -1.05, q => { q.cone(0, 0, 0, .13, .5, '#ff9a2e', { seg: 7, rx: -PI / 2 }); q.cone(0, 0, 0, .07, .3, SUN, { seg: 6, rx: -PI / 2 }); }, (g, t) => { g.scale.z = .7 + Math.abs(Math.sin(t * 17 + s)) * .8; }); }
    p.cyl(0, 1.2, -.3, .03, .9, INK, { seg: 5 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) p.box(0, 1.6 + j * .16, -.42 - i * .16, .04, .16, .16, (i + j) % 2 ? INK : WHITE, { flat: 1 });
  };
  // cụm đèn người đi bộ: hộp đen có mũ che, hai mặt đèn
  const pedLight = (red, green) => p => { p.cyl(0, 0, 0, .22, 1.6, INK, { seg: 9 }); p.cyl(0, 0, 0, .6, .2, SUN, { seg: 14 }); p.soft(0, 1.3, 0, 2.3, 4.3, .8, INK, { b: .28 }); p.soft(0, 5.45, 0, 2.6, .28, 1.2, SUN, { b: .1 }); p.sign(0, 3.45, .43, lampSvg('stand', red), { w: 1.9, h: 1.9, bg: 'none' }); p.sign(0, 1.45, .43, lampSvg('walk', green), { w: 1.9, h: 1.9, bg: 'none' }); };
  const carLight = on => p => { p.cyl(0, 0, 0, .2, 1.4, INK, { seg: 9 }); p.cyl(0, 0, 0, .6, .2, SUN, { seg: 14 }); p.soft(0, 1.1, 0, 1.75, 4.7, .8, INK, { b: .28 }); [['do', RED], ['vang', SUN], ['xanh', GREEN]].forEach(([k, c], i) => { p.cyl(0, 5 - i * 1.42, .4, .58, .08, k === on ? c : '#4a4468', { rx: PI / 2, seg: 20, flat: 1 }); p.box(0, 5.55 - i * 1.42, .62, 1.2, .08, .5, SUN); }); p.sign(0, 5.95, .1, '🚗', { w: 1.3, h: 1.3, bg: WHITE }); };
  const paddle = b => b.at(0, -.1, 0, 0, p => { p.cyl(0, -.7, 0, .07, 1.2, '#c98a4b', { seg: 7 }); p.cyl(0, 1.05, -.08, .72, .16, '#ff8a2e', { rx: PI / 2, seg: 22, flat: 1 }); p.cyl(0, 1.05, .06, .56, .06, WHITE, { rx: PI / 2, seg: 20, flat: 1 }); p.cyl(0, 1.05, -.14, .56, .06, WHITE, { rx: PI / 2, seg: 20, flat: 1 }); for (const s of [0, 1]) p.sign(0, .62, s ? -.18 : .14, '⭐', { w: .85, h: .85, bg: 'none', board: false, ry: s * PI }); }, .72);
  const bars = (p, z0, n, dz, w, y) => { for (let i = 0; i < n; i++) p.slab(0, z0 + i * dz, w, dz * .56, '#ffffff', y); };
  // bốn chỗ qua đường, vẽ phía sau bệ
  const Z = -3.1, tile = p => { p.slab(0, Z, 6, 3.6, ROAD, .1); for (const s of [-1, 1]) p.box(0, 0, Z + s * 1.9, 6, .2, .22, WHITE); }, sign2 = (p, x) => { p.cyl(x, 0, Z - 1.9, .07, 2.4, '#7f8ea3', { seg: 6 }); p.sign(x, 2.2, Z - 1.8, `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="14" fill="#2f7be0" stroke="#fff" stroke-width="5"/>${man('walk', '#fff', 24, 9, .85)}</svg>`, { w: 1.4, h: 1.4, bg: 'none' }); };
  const PLACE = {
    vach: p => { tile(p); bars(p, Z - 1.36, 5, .68, 3, .13); sign2(p, 2.2); },
    ngua: p => { tile(p); p.at(-.4, .05, Z + .1, 0, zebra, 1.05); },
    xeDo: p => { tile(p); p.at(-1.85, .08, Z + .7, PI / 2, car('#ff7a6b'), .95); p.at(1.85, .08, Z + .7, PI / 2, car('#6cb8ff'), .95); p.at(-.6, .08, Z - .95, PI / 2, car('#7ed957'), .85); },
    cua: p => { p.box(0, 0, Z, 6, .1, 3.8, '#8fd676'); for (let i = 0; i <= 10; i++) { const a = i / 10 * PI / 2; p.cyl(2.8 - Math.cos(a) * 3.4, .06, Z - 1.7 + Math.sin(a) * 2.7, .95, .06, ROAD, { seg: 14, flat: 1 }); } for (const [x, z, r] of [[1.2, -1, .95], [2, -.6, .8], [1.5, -.2, .75], [2.4, -1.3, .85]]) p.ball(x, .62, Z + z, r, '#4aa84e', { seg: 9 }); p.at(-.55, .1, Z - 1.35, .1, car('#ff5d6c'), .6); },
    tai: p => { tile(p); bars(p, Z - 1.36, 5, .68, 3, .13); p.at(-1.35, .08, Z + .55, PI / 2, truck, .98); },
  };
  // anh lớn dắt em: khung nhỏ có vỉa hè (trái) và lòng đường (phải)
  const big = (p, x, z, o = {}) => p.at(x, .2, z, o.ry || 0, q => { for (const s of [-1, 1]) q.cyl(s * .18, 0, 0, .13, .5, '#4b5d8c', { seg: 8 }); q.cyl(0, .45, 0, .44, .85, '#3fa9f5', { seg: 12, r2: .3 }); q.ball(0, 1.75, 0, .52, '#ffdcb8', { seg: 14 }); q.ball(0, 1.88, -.1, .54, '#3a2a22', { seg: 14, sy: .85 }); for (const s of [-1, 1]) { q.ball(s * .18, 1.72, .5, .065, INK, { seg: 7 }); q.ball(s * .31, 1.58, .42, .08, '#ff9fb2', { seg: 6, sz: .4 }); } q.box(0, 1.5, .5, .2, .045, .04, '#a8434f'); if (o.phone) { q.soft(0, 1.02, .62, .42, .62, .1, INK, { b: .04 }); for (const s of [-1, 1]) q.ball(s * .28, 1.05, .5, .16, '#ffdcb8', { seg: 7 }); } else for (const s of [-1, 1]) if (s !== o.hand) q.ball(s * .48, .8, .05, .14, '#3fa9f5', { seg: 7, sy: 2 }); });
  const side = p => { p.box(-1.05, 0, Z, 3.5, .2, 3.4, '#f3e2c2'); p.box(.78, 0, Z, .2, .26, 3.4, WHITE); p.slab(2, Z, 2.3, 3.4, ROAD, .1); for (const z of [-1, .3]) p.slab(2.9, Z + z, .14, .7, SUN, .13); p.at(2.05, .06, Z - .5, 0, car('#ff5d6c'), .72); };
  const hands = (p, x1, x2) => { const s = Math.sign(x2 - x1); p.cyl(x1 + s * .3, 1.32, Z + .75, .1, Math.abs(x2 - x1) - .55, '#3fa9f5', { rz: -s * PI * .56, seg: 7 }); p.ball((x1 + x2) / 2 + s * .08, 1.14, Z + .78, .17, '#ffdcb8', { seg: 7 }); };
  const HOLD = {
    trong: p => { side(p); big(p, 0, Z + .7, { hand: -1 }); p.at(-1.65, .2, Z + .7, 0, q => chick(q, SC[2]), .82); hands(p, 0, -1.65); },
    ngoai: p => { side(p); big(p, -1.75, Z + .7, { hand: 1 }); p.at(-.05, .2, Z + .7, 0, q => chick(q, SC[2]), .82); hands(p, -1.75, -.05); },
    chay: p => { side(p); big(p, -1.9, Z - .6); p.at(1.35, .15, Z + 1.05, .7, q => chick(q, SC[2], { up: 1 }), .82); for (let i = 0; i < 3; i++) p.box(.1 - i * .1, .45 + i * .35, Z + .8, .7, .07, .07, '#ffffff', { flat: 1 }); },
    may: p => { side(p); big(p, -1.75, Z + .5, { phone: 1 }); p.at(.35, .22, Z + .9, PI / 2, q => chick(q, SC[2]), .82); },
  };
  const badge = b => b.at(0, 1.3, 0, 0, p => { for (const s of [-1, 1]) p.box(s * .32, -1.3, -.06, .46, 1.3, .08, s < 0 ? RED : '#3f8cff', { rz: s * .2 }); p.cyl(0, 0, -.1, 1, .2, '#f2a900', { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(0, 0, .08, .82, .08, RED, { rx: PI / 2, seg: 24, flat: 1 }); p.sign(0, -.62, .2, '⭐', { w: 1.25, h: 1.25, bg: 'none', board: false }); });

  const tone = l => { if (G.MUTE || !G.BK) return; for (const [ms, f, d, k, v, to] of l) setTimeout(() => { if (C.on) G.BK.note(f, d, k, v, to); }, ms); };
  const ding = () => tone([[0, 880, .16, 'triangle', .16], [150, 1175, .25, 'triangle', .16]]), vroom = () => tone([[0, 90, .5, 'sawtooth', .06, 170], [420, 170, .5, 'sawtooth', .05, 80]]), siren = () => tone([[0, 660, .3, 'triangle', .1], [300, 880, .3, 'triangle', .1], [600, 660, .3, 'triangle', .1], [900, 880, .3, 'triangle', .1]]), slip = () => tone([[0, 300, .45, 'sine', .16, 1100]]), beep = () => tone([[0, 520, .12, 'square', .05], [170, 520, .16, 'square', .05]]);

  async function steps(m, lv) {
    const B = C.blocks.garage, K = C.blocks.park, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, giver = m.npc('ngarage');
    m.clean(() => { if (giver) { giver.to = null; giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };

    // ---------- ba bé cánh cụt: đi lạch bạch, xếp hàng theo sau đội trưởng
    const kids = SC.map((c, i) => { const r = m.prop(p => chick(p, c), bx + 13 + i * 1.6, 0, bz + 13); return { r, g: r.g, i, x: r.x, z: r.z, yaw: -PI / 2, hop: 0, tilt: 0, w: 0, follow: false }; });
    const put = k => { k.g.position.set(k.x, .14 + k.hop, k.z); k.g.rotation.set(k.tilt, k.yaw, k.w, 'YXZ'); };
    const train = (now, dt) => { for (const k of kids) { if (k.follow) { const o = k.i ? kids[k.i - 1] : P, dx = o.x - k.x, dz = o.z - k.z, d = Math.hypot(dx, dz), gap = k.i ? 1.35 : 2.5; if (d > 26) { k.x = o.x; k.z = o.z + 1; } else if (d > gap) { const s = Math.min(d - gap, clamp((d - gap) * 6, 1.5, 30) * dt); k.x += dx / d * s; k.z += dz / d * s; k.yaw = Math.atan2(dx, dz); k.w = Math.sin(now * 13 + k.i) * .2; } else k.w *= .8; } put(k); } };
    C.W.ticks.add(train); m.clean(() => C.W.ticks.delete(train));
    const go = (k, x, z, ms = 900, o = {}) => { const x0 = k.x, z0 = k.z, far = Math.hypot(x - x0, z - z0); k.follow = false; if (far > .1) k.yaw = Math.atan2(x - x0, z - z0); return m.tween(ms, u => { k.x = x0 + (x - x0) * u; k.z = z0 + (z - z0) * u; k.w = o.ride || o.slide ? 0 : Math.sin(u * far * 4) * .2; k.tilt = o.slide ? Math.min(1, Math.sin(u * PI) * 2.2) * 1.35 : 0; if (o.slide) k.hop = Math.sin(u * PI) * .25; }).then(() => { k.w = k.tilt = 0; if (o.slide) k.hop = 0; if (o.yaw != null) k.yaw = o.yaw; }); };
    const row = (z, ms = 800, o = {}) => Promise.all(kids.map((k, i) => go(k, bx + (i - 1) * 1.7, z, ms + i * 130, o))), follow = v => kids.forEach(k => { k.follow = v; }), hopAll = (n = 3) => m.tween(n * 330, u => kids.forEach((k, i) => { k.hop = Math.abs(Math.sin(u * PI * n + i * .5)) * .6 * (u < 1 ? 1 : 0); })).then(() => kids.forEach(k => { k.hop = 0; }));
    const wear = (k, r, y) => { k.g.add(r.g); r.g.position.set(0, y, 0); r.g.rotation.set(0, 0, 0); };
    const flatRoad = [];

    const to = f => p => p.at(0, 0, .1, 0, f, 1.16), near = { x: bx, z: bz + 5, y: 1.6, yaw: 0, dist: 18, pitch: .58 };
    const ZS = bz + 4.1, ZN = bz - 3.4;      // hai mép đường tập: nam, bắc
    // ---------- 1. ĐỘI MŨ
    const N1 = bz - 2.2, scoot = kids.map((k, i) => { const r = m.prop(scooter(SC[i]), k.x, 0, k.z, { shadow: false }); wear(k, r, -.24); k.hop = .24; return r; }), hats = [];
    const crown = (i, x, z) => { const h = m.prop(helmet(SC[(i + 1) % 3]), x, 1, z, { shadow: false }), k = kids[i]; hats[i] = h; G.sfx('star'); return h.move(k.x, 1.6, k.z, 650, 2.4).then(() => wear(k, h, 1.52)); };
    hold(); m.shot({ x: bx + 1, z: bz + 1, y: 1.3, yaw: 0, dist: 13, pitch: .34 });
    const inn = Promise.all(kids.map(async (k, i) => { await m.nap(i * 260); await go(k, bx + 5, bz + 4 - i * .6, 800, { ride: 1 }); await go(k, bx + (i - 1) * 3, N1, 900, { ride: 1, yaw: 0 }); })); inn.catch(() => { }); await m.say(T.den); await inn;
    if (L1) {
      let n = 0; await m.collect({ key: 'mu-bao-hiem', label: 'Nhặt đúng mũ bảo hiểm', items: [...SC.map((c, i) => ({ ok: true, build: bigHelmet(SC[(i + 1) % 3]) })), { build: pot, why: T.noi }, { build: non, why: T.non }, { build: party, why: T.giay }], ask: T.mu1, explain: o => [o.why, T.muB], found: async () => { await crown(n++, m._last.x, m._last.z); } });
    } else if (lv === 2) {
      kids.forEach(k => { k.g.visible = false; }); let n = 0;
      await m.collect({ key: 'ai-can-mu', label: 'Ai đi xe mà chưa đội mũ', items: [...SC.map((c, i) => ({ ok: true, i, build: rider(c) })), { build: rider('#6cb8ff', '#b48cff', 1), why: T.coMu }, { build: walker, why: T.diBo }, { build: reader, why: T.docSach }], ask: T.mu2, explain: o => [o.why, T.timXe],
        found: async o => { const k = kids[o.i]; k.x = m._last.x; k.z = m._last.z; k.yaw = .45; k.g.visible = true; await crown(o.i, P.x, P.z); if (++n < 3) go(k, bx + (o.i - 1) * 3, N1, 900, { ride: 1, yaw: 0 }).catch(() => { }); } });
      kids.forEach(k => { k.g.visible = true; }); await Promise.all(kids.map((k, i) => go(k, bx + (i - 1) * 3, N1, 500, { ride: 1, yaw: 0 })));
    } else {
      const it = (e, bin, say) => ({ html: `<span style="font-size:88px">${e}</span>`, bin, say }), two = some([it('🛴', 'mu', T.truot), it('🚲', 'mu', T.dap), it('🛵', 'mu', T.may)], 2);
      await m.sort({ key: 'do-an-toan', label: 'Mũ, dây an toàn hay áo phao', gap: 8.4, bins: ['mu', 'day', 'phao'].map(id => ({ id, html: SAFE[id] })), items: [...two, it('🚗', 'day', T.oto), it('🚤', 'phao', T.thuyen)], ask: [T.mu3, T.mu3b], show: o => m.say(o.say), explain: o => [o.say, T['e_' + o.bin]] });
      hold(); m.shot({ x: bx, z: bz, y: 1.3, yaw: 0, dist: 12, pitch: .34 }); await Promise.all(kids.map((k, i) => crown(i, bx + (i - 1) * 3, bz + 5)));
    }
    // chạy một vòng khoe mũ, rồi dựng xe sang bên
    hold(); m.shot({ x: bx, z: bz, y: 1.3, yaw: 0, dist: 14, pitch: .36 }); await Promise.all(kids.map((k, i) => { const x0 = k.x, z0 = k.z; return m.tween(1700, u => { const a = u * 2 * PI; k.x = x0 + Math.sin(a) * 1.5; k.z = z0 + (1 - Math.cos(a)) * 1.7; k.yaw = PI / 2 - a; }).then(() => { k.yaw = 0; }); }));
    scoot.forEach((s, i) => { const x = bx - 9.6 + i * 1.5, z = bz + 14.6; C.scene.add(s.g); s.g.position.set(x, .14, z); s.g.rotation.y = .5; s.g.add(hats[i].g); hats[i].g.position.set(0, 1.42, .69); kids[i].hop = 0; }); G.sfx('pop'); row(ZN, 700, { yaw: 0 }).catch(() => { }); free(); if (giver) m.npcTo('ngarage', bx - 6.6, bz - 4.3).catch(() => { });

    // ---------- 2. CHỖ QUA ĐƯỜNG
    {
      const bad = L1 ? ['ngua', 'xeDo'] : lv === 2 ? ['ngua', ...some(['xeDo', 'cua'], 1)] : ['tai', ...some(['xeDo', 'cua'], 1)];
      await m.choose({ key: 'cho-qua-' + bad.join('-'), label: 'Chọn chỗ qua đường an toàn', gap: 7.6, shot: near, options: ['vach', ...bad].map(k => ({ ok: k === 'vach', k, build: to(PLACE[k]) })), ask: lv === 3 ? [T.cho1, T.cho3] : T.cho1, explain: o => [T[o.k], T.choB], after: T.choOk });
    }

    // ---------- đường tập mọc ra giữa sân: vạch trắng, hai hầm xe
        const z0 = bz, W2 = 4.8;
    flatRoad.push(m.prop(p => { p.slab(0, 0, 22, W2, ROAD, .1); for (const s of [-1, 1]) p.box(0, .02, s * (W2 / 2 + .1), 22, .13, .2, WHITE); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) if (i > 0) p.slab(s * (1.2 + i * 1.35), 0, .75, .16, SUN, .13); bars(p, -1.9, 6, .76, 3.4, .13); }, bx, 0, z0, { shadow: false }));
    for (const s of [-1, 1]) flatRoad.push(m.prop(p => { p.soft(0, 0, 0, 2.2, 2.9, 5.6, s < 0 ? '#ff9f6b' : '#6cc7e8', { b: .35 }); p.box(-s * 1.08, .1, 0, .1, 2.2, 4.3, INK); p.box(0, 2.6, 0, 2.4, .5, 5.8, WHITE); for (let i = 0; i < 7; i++) p.box(0, 2.65, -2.5 + i * .84, 2.46, .4, .4, s < 0 ? '#ff5d6c' : '#3f8cff'); p.bush(s * .2, 3.2, 1); }, bx + s * 11, 0, z0, { sr: 1.8 }));
    // xe chạy dọc đường tập: chui ra từ hầm này, chui vào hầm kia
    const runs = (r, x1, ms) => { const x0 = r.cx; r.g.rotation.y = Math.sign(x1 - x0 || 1) * PI / 2; return m.tween(ms, u => { r.cx = x0 + (x1 - x0) * u; r.g.position.x = bx + r.cx; r.g.scale.setScalar(clamp((10.4 - Math.abs(r.cx)) / 1.1, .02, .95)); }); };
    const newCar = (c, s, amb) => { const r = m.prop(car(c, amb), bx + s * 10.4, 0, z0 - s * 1.15, { shadow: false }); r.cx = s * 10.4; r.g.scale.setScalar(.02); return r; };     // đi bên phải đường: xe từ trái tới chạy làn gần
    const CC = ['#ff7a6b', '#6cb8ff', '#ffd23f', '#b48cff', '#7ed957']; let ci = 0; const col = () => CC[ci++ % 5];

    // ---------- 3. ĐÈN: đi hay dừng
    {
      const LX = bx + 3.5, LZ = bz + 3, mk = f => { const r = m.prop(f, LX, 0, LZ, { shadow: false }); r.g.visible = false; flatRoad.push(r); return r; };
      const lights = { do_: mk(pedLight(1, 0)), xanh: mk(pedLight(0, 1)), tat: mk(pedLight(0, 0)), xeXanh: lv === 3 && mk(carLight('xanh')), xeDung: lv === 3 && mk(carLight('do')) }; let now = 'tat';
      const lit = k => { for (const n in lights) if (lights[n]) lights[n].g.visible = n === k; }, blink = t => { lit(now === 'nhay' ? (Math.floor(t * 3) % 2 ? 'xanh' : 'tat') : now === 'coi' ? 'xanh' : now); }; C.W.ticks.add(blink); m.clean(() => C.W.ticks.delete(blink));
      let south = true, cur = null; const cam = { x: bx, z: bz + 3.6, y: 2.4, yaw: 0, dist: 21, pitch: .42 }, IT = (k, bin) => ({ k, bin, build: paddle });
      follow(false); hold(); m.shot(cam); await row(ZS, 700, { yaw: PI });
      const set = L1 ? ['do_', 'xanh', 'do_', 'xanh'] : lv === 2 ? ['do_', 'xanh', 'nhay', 'coi'] : ['nhay', 'coi', 'xeXanh', 'xeDung', 'xanh'], WHY = { do_: T.w_do, xanh: T.w_xanh, nhay: T.w_nhay, coi: T.w_coi, xeXanh: T.w_xeXanh, xeDung: T.w_xeDung };
      await m.sort({ key: 'den-' + lv, label: L1 ? 'Đèn người đi bộ: đi hay dừng' : lv === 2 ? 'Đèn xanh, đỏ, nhấp nháy, còi cứu thương' : 'Đèn của ô tô và đèn người đi bộ', gap: 14.4, shot: cam, bins: [{ id: 'di', html: BIN.di, color: '#a9ecae' }, { id: 'dung', html: BIN.dung, color: '#ffb3bd' }], items: set.map(k => IT(k, k === 'xanh' || k === 'xeDung' ? 'di' : 'dung')), ask: T.denAsk,
        show: async it => { now = it.k; if (it !== cur) { cur = it; ding(); if (it.k === 'coi') siren(); const c = it.car = newCar(it.k === 'coi' ? WHITE : col(), -1, it.k === 'coi'); runs(c, it.k === 'xeXanh' ? 10.4 : -3.5, it.k === 'xeXanh' ? 2400 : 800).catch(() => { }); } await m.say(T[it.k]); },
        explain: it => [T[it.k], WHY[it.k]],
        placed: async it => { const c = it.car; if (it.bin === 'di') { south = !south; await Promise.all([row(south ? ZS : ZN, 1300, { yaw: PI }), m.nap(1300)]); kids.forEach(k => { k.yaw = south ? PI : 0; }); } else { if (it.k === 'coi') siren(); else vroom(); } if (it.k !== 'xeXanh') await runs(c, 10.4, 900); c.remove(); } });
      now = ''; follow(false); if (!south) row(ZS, 900, { yaw: PI }).catch(() => { });
    }

    // ---------- 4. NHÌN TRÁI, NHÌN PHẢI: siêu xe là… Ốc Sên
    let oc = null; {
      const cam = { x: 0, z: -4.4, y: 2, dist: 20.5, pitch: .45 }, abs = { yaw: 0, x: bx, z: bz + 8 + cam.z, y: cam.y, dist: cam.dist, pitch: cam.pitch }; let seq = []; const ev = L1 || lv === 2 ? { L: ['xe'], R: ['oc'] } : { L: Array(1 + rnd(2)).fill('xe'), R: ['oc'] }, clear = { L: false, R: false };
      const look = async side => {
        const s = side === 'L' ? -1 : 1; C.freeze(true); seq.push(side); P.yaw = s * PI / 2; kids.forEach(k => { k.yaw = s * PI / 2; }); m.shot({ x: bx + s * 5, z: bz + .8, y: 1.4, yaw: 0, dist: 12.5, pitch: .33 }); await m.nap(550); const e = ev[side].shift();
        if (e === 'xe') { const c = newCar(col(), s); beep(); vroom(); const r = runs(c, s * 3.2, 1100); r.catch(() => { }); await m.say(s < 0 ? T.xeT : T.xeP); await r; m.shot(abs); await runs(c, -s * 10.4, 1300); c.remove(); if (lv < 3) clear[side] = true; }
        else if (e === 'oc') {
          let sh = true; const jig = t => { if (sh) flatRoad[2].g.rotation.z = Math.sin(t * 40) * .025; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig)); vroom(); await m.say(T.brum, 'oc'); sh = false; C.W.ticks.delete(jig); flatRoad[2].g.rotation.z = 0;
          oc = m.prop(snail, bx + 9.7, 0, z0 - 1.15, { ry: -PI / 2, s: 1.1, sr: .7 }); m.shot({ x: bx + 7.6, z: z0 - .6, y: .9, yaw: 0, dist: 6.5, pitch: .24 }); const w = oc.move(bx + 6.6, 0, z0 - 1.15, 3200); w.catch(() => { }); await m.nap(500); hopAll(2).catch(() => { }); await m.say(T.oc); await w; beep(); await m.say(T.moi, 'oc'); if (lv < 3) clear.R = true;
        } else { clear[side] = true; G.sfx('pop'); await m.say(s < 0 ? T.trongT : T.trongP); }
        kids.forEach(k => { k.yaw = PI; }); m.shot(abs); await m.walk(bx + s * 3.4, bz + 7.6); C.freeze(false);
      };
      const lrl = () => { const a = seq.indexOf('L'), b = seq.indexOf('R', a + 1); return a < 0 ? 'L' : b < 0 ? 'R' : seq.indexOf('L', b + 1) < 0 ? 'L2' : true; };
      const test = () => (L1 ? (!seq.includes('L') ? 'L' : !seq.includes('R') ? 'R' : true) : lv === 2 ? lrl() : !clear.L ? 'LT' : !clear.R ? 'RT' : true);
      await m.make({ key: 'nhin-' + lv, label: L1 ? 'Nhìn trái, nhìn phải' : lv === 2 ? 'Nhìn trái, phải, rồi trái lần nữa' : 'Nhìn tới khi hai bên trống xe', shot: cam, okAt: [0, -1.6],
        build: a => { a.pad(-7.2, -2.4, '⬅️', () => look('L'), { color: '#8fd3ff' }); a.pad(7.2, -2.4, '➡️', () => look('R'), { color: '#ffd97a' }); },
        check: test, reset: () => { seq = []; }, wrong: () => { seq = ['L']; }, solve: async () => { if (lv < 3) for (const s of L1 ? ['L', 'R'] : ['L', 'R', 'L']) await look(s); else for (const s of ['L', 'R']) while (!clear[s]) await look(s); },
        ask: L1 ? [T.nhin1, T.nhin1b] : lv === 2 ? [T.nhin2, T.nhin1b] : [T.nhin3, T.nhin3b], explain: r => (r === 'L2' ? [T.c_L2, T.c_vi] : [T['c_' + r], T.c_hai]),
        after: async () => { hold(); m.shot({ x: bx, z: bz - .5, y: 1.6, yaw: 0, dist: 14, pitch: .36 }); C.pal.spot = { x: bx - 3.4, z: ZN }; await Promise.all([row(ZN, 1500, { yaw: 0 }), m.walk(bx + 3.2, ZN - .3)]); P.yaw = 0; await Promise.all([hopAll(3), m.say(T.nhinOk)]); C.pal.spot = null; } });
    }
    hold(); flatRoad.forEach(r => r.remove()); if (oc) oc.remove(); G.sfx('pop'); free();

    // ---------- 5. NẮM TAY EM (mức 2, 3)
    if (!L1) kids.forEach((k, i) => go(k, bx + 10 + i * 1.4, bz + 12, 900).catch(() => { }));   // đứng ngoài khung hình, không lẫn với ba mô hình
    if (!L1) await m.choose({ key: 'dat-em-' + lv, label: 'Dắt em đi đường', gap: 7.6, shot: near, options: ['trong', 'chay', lv === 2 ? 'may' : 'ngoai'].map(k => ({ ok: k === 'trong', k, build: to(HOLD[k]) })), ask: lv === 3 ? [T.dat2, T.dat3] : [T.dat, T.dat2], explain: o => [T['d_' + o.k], T.d_B], after: T.datOk });

    follow(true);
    // ---------- qua đường thật, từ gara sang công viên
    const X = C.road(2), RZ = bz + 8, quiet = () => { for (const c of C.W.traffic) { const d = Math.hypot(c.x - X, c.z - RZ); if (d < 30) c.v = 0; if (d < 16) c.g.visible = false; } }; C.W.ticks.add(quiet); m.clean(() => C.W.ticks.delete(quiet));
    m.prop(p => { for (let i = 0; i < 6; i++) p.slab(-4.7 + i * 1.88, 0, 1.05, 4.6, '#ffffff', .05); }, X, -.1, RZ, { shadow: false });
    const den = [pedLight(1, 0), pedLight(0, 1)].map((f, i) => { const r = m.prop(f, X - 7.1, 0, RZ - 5.6, { ry: 0, s: .92 }); r.g.visible = !i; return r; });
    m.carry({ build: paddle }); await m.go({ x: X + 6.6, z: RZ }, { say: T.that, icon: '🚸', r: 1.8 });
    hold(); const wide = { x: X, z: RZ, y: 1.5, yaw: -.34, dist: 18.5, pitch: .42 }; m.shot(wide); P.yaw = -PI / 2; if (giver) m.npcTo('ngarage', X + 9.6, RZ + 3, 9).catch(() => { });
    follow(false); await Promise.all(kids.map((k, i) => go(k, X + 6.5, RZ - 1.6 - i * 1.25, 600, { yaw: -PI / 2 })));
    const xe = m.prop(car('#ffb13b'), X - 3, 0, RZ - 24, { s: 1.4, sr: 1.9 }), xe2 = m.prop(car('#6cb8ff'), X + 3, 0, RZ + 26, { s: 1.4, sr: 1.9, ry: PI }); vroom(); const r1 = Promise.all([xe.move(X - 3, 0, RZ + 26, 3000), xe2.move(X + 3, 0, RZ - 26, 3000)]); r1.catch(() => { });
    await m.say(T.cho); await r1; xe.remove(); xe2.remove(); den[0].g.visible = false; den[1].g.visible = true; ding();
    for (const s of [-1, 1, 0]) { kids.forEach(k => { k.yaw = -PI / 2 - s * .9; }); P.yaw = -PI / 2 - s * .9; await m.nap(330); } await m.say(T.dongThanh, 'cc'); follow(true);
     C.freeze(false); await m.go({ x: X - 8, z: RZ }, { say: T.diThoi, icon: '🚸', r: 1.8 });
    if (giver) { giver.to = null; giver.x = X + 7; giver.z = RZ; m.npcTo('ngarage', X - 8, RZ, 6).then(() => m.npcTo('ngarage', K.x + 12, K.z + 5, 6)).catch(() => { }); }
    m.carry(null); m.shot(null); den[1].g.visible = false; oc = m.prop(snail, K.x, 0, K.z + 2.6, { s: 1.5, sr: .9, ry: .4 }); await m.go({ x: K.x, z: K.z + 9 }, { say: T.cv, icon: '🛝', r: 3 });

    // ---------- 6. CHỈ LẠI CHO ỐC SÊN
    hold(); follow(false); m.shot({ x: K.x, z: K.z + 3.6, y: 1.1, yaw: 0, dist: 11, pitch: .32 }); vroom(); await Promise.all([m.walk(K.x + 4.2, K.z + 4.8), ...kids.map((k, i) => go(k, K.x - 2.6 - i * 1.5, K.z + 3.6 + i * .3, 700, { yaw: 1 }))]); P.yaw = -2; await m.say([T.oc1, T.oc2], 'oc');
    oc.move(K.x + 9.4, 0, K.z + 1.2, 700, 1).catch(() => { }); kids.forEach((k, i) => go(k, K.x - 9.6 + i * 1.5, K.z + .6, 800, { yaw: .3 }).catch(() => { }));
    const ks = L1 ? ['dung', 'nhin', 'di'] : ['dung', 'den', 'nhin', 'di'];
    await m.order({ key: 'thu-tu-' + lv, label: 'Các bước qua đường', at: 'park', gap: L1 ? 6.6 : lv === 2 ? 5.6 : 4.9, items: [...ks.map((k, pos) => ({ k, pos, html: STEP[k] })), ...(lv === 3 ? [{ k: 'chay', html: STEP.chay }] : [])], ask: lv === 3 ? [T.thuTu0, T.thuTu, T.thuTu3] : [T.thuTu0, T.thuTu], explain: (o, p) => (o.k === 'chay' ? T.b_chay : [T['b_' + o.k], T.truoc, T['r_' + ks[p]]]), brief: (o, p) => [T['b_' + o.k], T['n_' + ks[p]]], placed: o => m.say(T['b_' + o.k]) });

    // ---------- mừng đội trưởng
    hold(); const fx = K.x, fz = K.z + 6; m.shot({ x: fx, z: fz - .6, y: 2.4, yaw: 0, dist: 13.5, pitch: .3 }); C.pal.spot = { x: fx + 2.4, z: fz + .4 };
    range(0, 11).forEach(i => { const a = i / 12 * 2 * PI, x = fx + Math.cos(a) * (4.6 + i % 3), z = fz - 2.6 + Math.sin(a) * 1.5, b = m.prop(p => { p.ball(0, 0, 0, .46, [RED, SUN, GREEN][i % 3], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .02, 1, '#ffffff', { seg: 4 }); }, x, .8, z, { shadow: false }); b.move(x, 3.4 + (i % 4) * .8, z, 1300 + i * 90).catch(() => { }); });
    oc.move(fx - 4.6, 0, fz + 2.2, 900, 1.2).catch(() => { }); await m.walk(fx, fz); P.yaw = 0; await m.say(T.nho, 'oc'); await m.say(T.lon);
    m.carry({ build: badge }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); m.play('cheer', 2600).catch(() => { }); slip();
    // ba bé nằm bụng trượt vòng quanh
    const ride = m.tween(3600, u => kids.forEach((k, i) => { const a = u * 4 * PI + i * 2.1, e = Math.min(1, u * 5, (1 - u) * 5); k.x = fx + Math.cos(a) * 4.2; k.z = fz - 1 + Math.sin(a) * 2; k.yaw = -a; k.tilt = 1.35 * e; k.hop = .22 * e; })); ride.catch(() => { }); await m.say(T.vui, 'cc'); await ride; kids.forEach((k, i) => { k.tilt = k.hop = 0; k.yaw = 0; }); hopAll(4).catch(() => { });
  }

  C.mission({ id: 'anhtoan', kid: 'bum', area: 'kn', skill: 'kn.antoan', title: 'Đội trưởng dẫn đường', icon: '🚸', giver: 'ngarage', levels: 3, total: [5, 6, 6], story, end, steps, lines: () => Object.values(T) });
})();


// Nhiệm vụ "Bản đồ bị giặt nhầm": tìm hình phẳng, hình khối trên công trình thật trong phố để vẽ lại bản đồ, rồi gặp quả bóng biết cười (bạn Tê Tê)
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', GOLD = '#ffc928', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], range = n => Array.from({ length: n }, (_, i) => i);
  if (!G.learn.SKILLS['toan.hinh']) Object.assign(G.learn.SKILLS, { 'toan.hinh': 'Hình khối' });

  // ---------- kiến thức: tên và đặc điểm của từng hình
  const FL = {
    tron: { ten: 'hình tròn', goc: 0, dd: 'Hình tròn cong đều, không có góc nào.', do: 'Khuôn này cong đều, không có góc nào.' },
    tam: { ten: 'hình tam giác', goc: 3, dd: 'Hình tam giác có ba cạnh, ba góc.', do: 'Khuôn này có ba cạnh, ba góc.' },
    vuong: { ten: 'hình vuông', goc: 4, dd: 'Hình vuông có bốn cạnh bằng nhau.' },
    nhat: { ten: 'hình chữ nhật', goc: 4, dd: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.', do: 'Khuôn này có hai cạnh dài, hai cạnh ngắn.' },
    ngu: { ten: 'hình năm cạnh', goc: 5, dd: 'Hình này có tới năm cạnh.' }, luc: { ten: 'hình sáu cạnh', goc: 6, dd: 'Hình này có tới sáu cạnh.' }, thang: { ten: 'hình thang', goc: 4 },
  };
  const KH = { hop: { ten: 'khối hộp', do: 'khối sáu mặt phẳng' }, tru: { ten: 'khối trụ', do: 'khối hai mặt tròn' }, cau: { ten: 'khối cầu', do: 'khối lăn mọi phía' } };
  const S = {
    khuon: k => `Khuôn này là ${FL[k].ten}.`, day: k => `Đây là ${FL[k].ten}.`, toi: k => `Trên bản đồ, bây giờ tới ${FL[k].ten}.`,
    seq: l => `${cap(FL[l[0]].ten)}, ${FL[l[1]].ten}, ${FL[l[2]].ten}, rồi ${FL[l[3]].ten}.`,
    goc: k => (FL[k].goc ? `${cap(FL[k].ten)} có ${N[FL[k].goc]} góc.` : 'Hình tròn không có góc nào.'),
    hai: ([a, b]) => `Ở dưới là ${KH[a].ten}, ở trên là ${KH[b].ten}.`, ba1: ([a, b]) => `Dưới cùng là ${KH[a].ten}, ở giữa là ${KH[b].ten}.`, ba2: c => `Trên cùng là ${KH[c].ten}.`,
    do1: ([a, b]) => `Dưới cùng là ${KH[a].do}, ở giữa là ${KH[b].do}.`, do2: c => `Trên cùng là ${KH[c].do}.`,
    dat: (w, k) => `Con vừa đặt ${KH[k].ten} ${w.toLowerCase()}.`, can: (w, k) => `${w} cần ${KH[k].ten} cơ.`, du: n => `Cột này cần đúng ${N[n]} khối.`,
  };
  const W2 = ['Ở dưới', 'Ở trên'], W3 = ['Dưới cùng', 'Ở giữa', 'Trên cùng'];
  const T = {
    trong: 'Bản đồ trắng tinh, chỉ còn dính một chiếc tất!', truong: 'Con chạy tới Trường Vui tìm hình nhé.',
    khuon: 'Con mang khuôn tới chỗ có hình giống thế.', dongho: 'Đồng hồ của trường là hình tròn.', mai: 'Mái nhà đỏ có hình tam giác.', bien: 'Tấm biển tên trường là hình chữ nhật.',
    gio: 'Ôi, gió thổi mảnh bản đồ bay tứ tung!', vuong: 'Con nhặt hết các hình vuông nhé.', bon: 'Con nhặt hết các hình có bốn cạnh nhé.', timVuong: 'Mình tìm hình có bốn cạnh bằng nhau.', timBon: 'Mình tìm hình có đúng bốn cạnh.', xoay: 'Hình vuông xoay nghiêng vẫn là hình vuông!', bonOk: 'Con đếm cạnh giỏi quá!',
    farm: 'Giờ mình tới nông trại tìm khối trụ nhé.', tru: 'Con tìm khối trụ trên nông trại nhé.', truB: 'Khối trụ có hai mặt tròn phẳng ở hai đầu.', truC: 'Khối trụ có thân tròn thẳng, giống lon nước.', truDo: 'Con tìm khối có hai mặt tròn phẳng nhé.', truDo2: 'Khối ấy nằm xuống thì lăn được.',
    x_kho: 'Nhà kho có các bức tường phẳng, không lăn được.', x_tao: 'Quả táo tròn khắp mọi phía, không có mặt phẳng.', x_thap: 'Thân tháp chứa lúa là khối trụ.', x_rom: 'Cuộn rơm là khối trụ nằm ngang.', ga: 'Ơ kìa! Gà làm xiếc trên khối trụ đang lăn!',
    cho: 'Con lái xe tới chợ tìm khối cầu nhé.', cau: 'Con nhặt hết các khối cầu nhé.', cauB: 'Khối cầu tròn như quả bóng.', cauDo: 'Con nhặt mọi khối lăn được về mọi phía.',
    n_hop: 'Hộp quà là khối hộp, các mặt đều phẳng.', n_lon: 'Cái lon là khối trụ, hai đầu phẳng.', n_non: 'Cái nón có một đầu nhọn.', n_dia: 'Bánh phô mai tròn nhưng dẹt, có hai mặt phẳng.', timCau: 'Mình tìm khối tròn đều khắp mọi phía.',
    te1: 'Hi hi hi! Nhột quá!', te2: 'Tớ là Tê Tê, đâu phải quả bóng!', te3: 'Tớ tới chơi phố mà bị lạc đường.', ve: 'Mình đưa bạn về quảng trường, dựng cột chỉ đường nhé!',
    lan: 'Khối cầu lăn tròn, không đỡ được khối khác.', lai: 'Con nghe lại rồi xếp từ dưới lên nhé.', cot: 'Ơ, khối cầu trên kia giống tớ quá!',
    dan: 'Con dẫn Tê Tê đi theo bản đồ nhé.', itgoc: 'Con dẫn Tê Tê đi từ hình ít góc đến nhiều góc.', itB: 'Vẫn còn hình ít góc hơn hình này.',
    het: 'Nhờ bản đồ của cậu, tớ hết lạc rồi!', tat: 'Ô, chiếc tất này làm mũ vừa đầu tớ luôn!',
  };
  const story = h => [`${h} ơi, bác lỡ giặt bản đồ chung với tất!`, 'Hình trôi hết rồi. Con vẽ lại bản đồ giúp bác nhé?'], end = 'Cám ơn người vẽ bản đồ giỏi nhất phố!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const gon = (n, r = 44, a0 = -PI / 2) => 'M' + range(n).map(i => `${(50 + Math.cos(a0 + i * 2 * PI / n) * r).toFixed(1)} ${(50 + Math.sin(a0 + i * 2 * PI / n) * r).toFixed(1)}`).join('L') + 'Z';
  const D = { tron: 'M50 8A42 42 0 1 1 49.9 8Z', tam: 'M50 8L94 86H6Z', vuong: 'M16 16H84V84H16Z', nhat: 'M4 27H96V73H4Z', ngu: gon(5), luc: gon(6, 44, 0), thang: 'M30 20H70L96 80H4Z' };
  const TINT = { tron: '#ff8fa8', tam: '#ffd23f', vuong: '#6ec6ff', nhat: '#8fdc7a', ngu: '#c7a5ff', luc: '#ffb06b', thang: '#7fe0d0' };
  const flat = (k, px = 118, rot = 0, col = TINT[k]) => svg(100, 100, px, `<path d="${D[k]}" transform="rotate(${rot} 50 50) translate(50 50) scale(${rot % 90 ? .86 : 1}) translate(-50 -50)" fill="${col}" ${st}/>`);
  // khuôn vàng rỗng ruột
  const mold = (k, rot = 0, px = 118) => svg(100, 100, px, `<g transform="rotate(${rot} 50 50)"><path d="${D[k]}" fill="#e2f6ff" stroke="${INK}" stroke-width="15" stroke-linejoin="round" transform="translate(50 50) scale(.9) translate(-50 -50)"/><path d="${D[k]}" fill="none" stroke="${GOLD}" stroke-width="8" stroke-linejoin="round" transform="translate(50 50) scale(.9) translate(-50 -50)"/></g>`);
  const quiz = svg(100, 100, 104, `<rect x="8" y="8" width="84" height="84" rx="24" fill="#c7a5ff" ${st}/><path d="M34 38C34 18 66 18 66 38C66 52 50 50 50 64" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="50" cy="79" r="6.500" fill="#fff"/>`);
  // mảnh bản đồ bay: hình cắt từ giấy bản đồ, có đường và bãi cỏ
  let uid = 0;
  const piece = (k, rot = 0) => { const id = 'bdh' + (++uid), t = `rotate(${rot} 50 50) translate(50 50) scale(${rot % 90 ? .88 : 1}) translate(-50 -50)`; return svg(100, 100, 100, `<defs><clipPath id="${id}"><path d="${D[k]}" transform="${t}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="100" fill="#fff0c4"/><circle cx="26" cy="74" r="27" fill="#a5e08a"/><circle cx="84" cy="22" r="22" fill="#8fd8ff"/><path d="M0 44H100M56 0V100" stroke="#ffffff" stroke-width="15"/><path d="M0 44H100M56 0V100" stroke="#b7a9c9" stroke-width="3" stroke-dasharray="8 6"/></g><path d="${D[k]}" transform="${t}" fill="none" ${st} stroke-width="6"/>`); };
  const PART = {
    dongho: svg(120, 120, 128, `<circle cx="60" cy="60" r="55" fill="#3d93dd" ${st}/><circle cx="60" cy="60" r="43" fill="#fff" ${st}/>${range(12).map(i => `<circle cx="${60 + Math.sin(i * PI / 6) * 34}" cy="${60 - Math.cos(i * PI / 6) * 34}" r="${i % 3 ? 2.5 : 4.5}" fill="${INK}"/>`).join('')}<path d="M60 60V34" ${st} stroke-width="6"/><path d="M60 60L78 68" stroke="#ff5d6c" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="${GOLD}" ${st} stroke-width="3"/>`),
    mai: svg(150, 120, 150, `<path d="M75 14L145 114H5Z" fill="#ff6b5e" ${st}/><path d="M52 50H98M34 76H116M20 98H130" stroke="#d94b40" stroke-width="4"/><path d="M75 -4l4.500 9 10 1.500-7 7 1.500 10-9-4.500-9 4.500 1.500-10-7-7 10-1.500z" fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`),
    bien: svg(200, 78, 200, `<path d="M5 5H195V73H5Z" fill="#ff6b5e" ${st}/><path d="M13 13H187V65H13Z" fill="none" stroke="#fff" stroke-width="4"/><text x="100" y="50" text-anchor="middle" font-size="29" font-weight="900" fill="#fff">TRƯỜNG VUI</text>`),
    thap: svg(120, 150, 118, `<path d="M26 46V132A34 12 0 0 0 94 132V46Z" fill="#fbe7bd" ${st}/><path d="M26 74A34 12 0 0 0 94 74M26 102A34 12 0 0 0 94 102" fill="none" stroke="#e6b866" stroke-width="7"/><path d="M22 44C26 8 94 8 98 44A38 13 0 0 1 22 44Z" fill="#46b3aa" ${st}/>`),
    rom: svg(150, 110, 144, `<path d="M42 10H112A26 45 0 0 1 112 100H42Z" fill="#f2c14e" ${st}/><path d="M62 12Q86 55 62 98M88 12Q112 55 88 98" fill="none" stroke="#d99a2b" stroke-width="5"/><ellipse cx="42" cy="55" rx="27" ry="45" fill="#ffe08a" ${st}/><ellipse cx="42" cy="55" rx="16" ry="28" fill="none" stroke="#d99a2b" stroke-width="5"/><ellipse cx="42" cy="55" rx="6" ry="11" fill="none" stroke="#d99a2b" stroke-width="5"/>`),
    kho: svg(150, 130, 144, `<path d="M20 58L42 24L75 8L108 24L130 58V124H20Z" fill="#d9483f" ${st}/><path d="M12 62L38 22L75 5L112 22L138 62" fill="none" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M12 62L38 22L75 5L112 22L138 62" fill="none" stroke="#5a74a8" stroke-width="8" stroke-linejoin="round"/><path d="M50 72H100V122H50Z" fill="#a8322c" stroke="#fff" stroke-width="6"/><path d="M50 72L100 122M100 72L50 122" stroke="#fff" stroke-width="6"/>`),
    tao: svg(120, 120, 122, `<circle cx="60" cy="68" r="46" fill="#ff4d4d" ${st}/><path d="M38 44A34 34 0 0 1 56 34" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M60 24C60 14 64 8 70 4" fill="none" ${st} stroke-width="8"/><path d="M66 18C78 4 96 6 102 14C94 26 78 28 66 18Z" fill="#5cc54a" ${st}/>`),
  };
  const solidPic = (k, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${{ hop: `<path d="M-32 -16L-14 -34H38L32 -16Z" fill="#ffd9d2" ${st}/><path d="M32 -16L38 -34V20L32 34Z" fill="#d95a4c" ${st}/><path d="M-32 -16H32V34H-32Z" fill="#ff7a6b" ${st}/>`, tru: `<path d="M-32 -24V26A32 10 0 0 0 32 26V-24Z" fill="#6cb8ff" ${st}/><ellipse cy="-24" rx="32" ry="10" fill="#d3ebff" ${st}/>`, cau: `<circle r="34" fill="#ffd23f" ${st}/><path d="M-18 -10A20 20 0 0 1 -4 -22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` }[k]}</g>`;
  const towerPic = l => svg(110, 20 + l.length * 68, 78, l.map((k, i) => solidPic(k, 52, 20 + (l.length - i - .5) * 68)).join(''));
  const route = l => `<div style="display:flex;align-items:center;gap:6px;font-size:40px">${l.map(k => flat(k, 74)).join('<span>➜</span>')}</div>`;

  // ---------- vật trong cảnh
  const beam = (p, x1, y1, x2, y2, w, c = GOLD) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1); p.box((x1 + x2) / 2 + Math.sin(a) * w / 2, (y1 + y2) / 2 - Math.cos(a) * w / 2, 0, L + w, w, w, c, { rz: a, flat: 1 }); };
  const loop = (p, P, w) => P.forEach((a, i) => { const b = P[(i + 1) % P.length]; beam(p, a[0], a[1], b[0], b[1], w); p.ball(a[0], a[1], 0, w * .85, '#ffe27a', { seg: 8 }); });
  const FRAME = {
    tron: p => { p.ring(0, 0, 0, 2.62, .24, GOLD, { seg: 30, flat: 1 }); range(8).forEach(i => p.ball(Math.cos(i * PI / 4) * 2.62, Math.sin(i * PI / 4) * 2.62, 0, .32, '#ffe27a', { seg: 7 })); },
    tam: p => loop(p, [[-4.1, -2.75], [4.1, -2.75], [0, 3]], .42), nhat: p => loop(p, [[-3.6, -1.05], [3.6, -1.05], [3.6, 1.05], [-3.6, 1.05]], .4),
  };
  const SPOT = { tron: [0, 9.6, -4.35, 0], tam: [0, 15.5, -6.1, -.68], nhat: [0, 5.2, -4.1, 0] };
  const scales = (p, x, y, z, r, k = 1, from = 0) => { for (let j = from; j < 6; j++) { const v = -PI / 2 + (j + .5) * PI / 6, n = Math.max(3, Math.round(Math.cos(v) * 11)); for (let i = 0; i < n; i++) { const a = (i + (j % 2) / 2) * 2 * PI / n; p.ball(x + Math.sin(a) * Math.cos(v) * r * .86, y + Math.sin(v) * r * .86 * k, z + Math.cos(a) * Math.cos(v) * r * .86, r * .3, (i + j) % 2 ? '#c98a4b' : '#dda262', { seg: 6 }); } } };
  const teBall = (r, y) => p => { p.ball(0, y, 0, r * .92, '#a86c38', { seg: 14 }); scales(p, 0, y, 0, r); };
  const te = p => {
    p.ball(0, .85, -.05, .72, '#a86c38', { seg: 12, sy: 1.15 }); scales(p, 0, .88, -.14, .8, 1.1, 1); p.ball(0, .8, .42, .5, '#ffe6c4', { seg: 12, sy: 1.25, sz: .75 });
    for (let i = 0; i < 9; i++) { const a = i * .3; p.ball(.45 + Math.sin(a) * 1.25, .34 + Math.max(0, i - 4) * .13, -.75 + (1 - Math.cos(a)) * .55, .42 - i * .036, i % 2 ? '#c98a4b' : '#dda262', { seg: 8 }); }
    p.ball(0, 1.95, .12, .5, '#ffe6c4', { seg: 14 }); p.ball(0, 1.84, .62, .23, '#ffe6c4', { seg: 9, sz: 1.5 }); p.ball(0, 1.78, .95, .17, '#ffd9ae', { seg: 9, sz: 1.5 }); p.ball(0, 1.82, 1.18, .1, INK, { seg: 8 });
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) p.ball((i - 2) * .2, 2.3 - Math.abs(i - 2) * .07 - j * .2, .2 - j * .28, .19, (i + j) % 2 ? '#c98a4b' : '#dda262', { seg: 7 });
    for (const s of [-1, 1]) { p.ball(s * .27, 2.03, .5, .11, INK, { seg: 9 }); p.ball(s * .25, 2.08, .6, .038, '#fff', { seg: 5 }); p.ball(s * .38, 1.84, .42, .11, '#ff9fb2', { seg: 7, sz: .5 }); p.ball(s * .48, 1.98, .02, .15, '#ffd3a6', { seg: 7, sz: .5 }); p.ball(s * .62, 1.05, .4, .19, '#dda262', { seg: 8, sy: 1.5, rz: s * .5 }); p.ball(s * .32, .14, .3, .25, '#dda262', { seg: 8, sy: .6, sz: 1.4 }); }
  };
  const sock = p => { p.cyl(0, 0, 0, .52, .9, '#6cb8ff', { seg: 12, r2: .42 }); p.cyl(0, -.05, 0, .6, .3, '#fffaf0', { seg: 12 }); p.cyl(0, .4, 0, .5, .16, '#ff7aa2', { seg: 12, r2: .48 }); p.ball(.18, .98, 0, .46, '#6cb8ff', { seg: 10 }); p.ball(.55, .98, 0, .4, '#6cb8ff', { seg: 10 }); p.ball(.84, .97, 0, .28, '#ff7aa2', { seg: 9 }); };
  // bảng bản đồ lớn ở quảng trường: sáu chỗ trống chờ sáu hình
  const SLOT = [[-2.5, 3.55], [0, 3.55], [2.5, 3.55], [-2.5, 1.75], [0, 1.75], [2.5, 1.75]], SHAPES = ['tron', 'tam', 'vuong', 'nhat', 'tru', 'cau'];
  const board = p => {
    for (const s of [-1, 1]) { p.cyl(s * 4.15, 0, 0, .22, 5.3, '#8a5a34', { seg: 8 }); p.ball(s * 4.15, 5.4, 0, .34, GOLD, { seg: 9 }); }
    p.box(0, .55, -.05, 8.4, 4.4, .2, '#a8703f'); p.box(0, .75, .08, 7.9, 4, .12, '#fff3cf', { flat: 1 }); p.box(0, 2.58, .15, 7.9, .3, .04, '#e4d8f0', { flat: 1 }); for (const x of [-1.25, 1.25]) p.box(x, .75, .15, .3, 4, .04, '#e4d8f0', { flat: 1 });
    for (const [x, y] of SLOT) p.cyl(x, y, .14, .72, .04, '#eadfbd', { rx: PI / 2, seg: 20, flat: 1 });
  };
  const icon = k => p => {
    const c = TINT[k], tri = (r, z, col, d) => p.cyl(0, 0, z, r, d, col, { rx: PI / 2, seg: 3, flat: 1, ry: 0 });
    if (k === 'tron') { p.cyl(0, 0, 0, .74, .2, INK, { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(0, 0, .04, .64, .22, c, { rx: PI / 2, seg: 24, flat: 1 }); }
    if (k === 'tam') { p.at(0, -.12, 0, 0, q => { const T = q.T, g = r => new T.ExtrudeGeometry(new T.Shape([[-r, -r * .62], [r, -r * .62], [0, r * 1.02]].map(a => new T.Vector2(...a))), { depth: .2, bevelEnabled: false }); q.raw(g(.95), 0, 0, 0, 1, 1, 1, INK, { flat: 1 }); q.raw(g(.76), 0, 0, .05, 1, 1, 1, c, { flat: 1 }); }); void tri; }
    if (k === 'vuong') { p.box(0, -.7, .1, 1.4, 1.4, .2, INK, { flat: 1 }); p.box(0, -.6, .15, 1.2, 1.2, .2, c, { flat: 1 }); }
    if (k === 'nhat') { p.box(0, -.52, .1, 2, 1.04, .2, INK, { flat: 1 }); p.box(0, -.42, .15, 1.8, .84, .2, c, { flat: 1 }); }
    if (k === 'tru') p.cyl(0, -.65, .55, .52, 1.3, '#6cb8ff', { seg: 18, rx: .3 }).cyl(0, .56, .95, .52, .06, '#d3ebff', { seg: 18, rx: .3, flat: 1 });
    if (k === 'cau') { p.ball(0, 0, .6, .68, '#ff9a3d', { seg: 18 }); p.ball(-.24, .28, 1.14, .1, '#fff', { seg: 7 }); }
  };
  const SOLID = {
    hop: p => { p.soft(0, 0, 0, 2.1, 1.7, 2.1, '#ff7a6b', { b: .1 }); for (const s of [-1, 1]) { p.box(s * .5, .5, 1.06, .5, .7, .04, '#ffe3dd', { flat: 1 }); p.box(s * 1.06, .5, 0, .04, .7, .6, '#ffe3dd', { flat: 1 }); } },
    tru: p => { p.cyl(0, 0, 0, 1.05, 1.7, '#6cb8ff', { seg: 24 }); for (const y of [.22, 1.24]) p.cyl(0, y, 0, 1.09, .22, '#ffffff', { seg: 24 }); p.cyl(0, 1.68, 0, .95, .04, '#d3ebff', { seg: 24, flat: 1 }); },
    cau: p => { p.ball(0, .95, 0, .96, '#ffd23f', { seg: 20 }); p.ring(0, .95, 0, .95, .07, '#ff9f43', { rx: PI / 2, seg: 26 }); },
  };
  const GOODS = {
    cam: p => { p.ball(0, .95, 0, .92, '#ff9a2e', { seg: 16 }); p.cyl(0, 1.8, 0, .07, .24, '#6b4a35', { seg: 6 }); p.ball(.28, 1.96, 0, .3, '#5cc54a', { seg: 8, sy: .25, sz: .6 }); },
    dua: p => { p.ball(0, 1.02, 0, 1, '#4fae4f', { seg: 16 }); for (let i = 0; i < 4; i++) p.ring(0, 1.02, 0, .98, .06, '#2f7d3a', { ry: i * PI / 4, seg: 22 }); p.cyl(0, 1.98, 0, .08, .25, '#6b4a35', { seg: 6 }); },
    bong: p => { p.ball(0, .95, 0, .93, '#ffffff', { seg: 16 }); p.ring(0, .95, 0, .9, .12, '#ff5d7a', { seg: 22, ry: .5 }); p.ring(0, .95, 0, .9, .12, '#3fa9f5', { seg: 22, ry: .5 + PI / 2 }); },
    te: teBall(1, 1), hop: p => { p.soft(0, 0, 0, 1.75, 1.5, 1.5, '#b48cff', { b: .08 }); p.box(0, 0, 0, .34, 1.53, 1.54, '#ffd23f'); p.box(0, 0, 0, 1.79, 1.53, .34, '#ffd23f'); for (const s of [-1, 1]) p.ball(s * .3, 1.68, 0, .3, '#ffd23f', { seg: 8, sy: .6, sz: .6 }); },
    lon: p => { p.cyl(0, 0, 0, .78, 1.75, '#ff5d6c', { seg: 20 }); p.cyl(0, .5, 0, .8, .7, '#ffffff', { seg: 20 }); for (const y of [0, 1.7]) p.cyl(0, y, 0, .8, .1, '#cfd8e6', { seg: 20 }); p.box(0, 1.8, .15, .22, .04, .5, '#8f9bb0'); },
    non: p => { p.cone(0, 0, 0, 1, 2, '#ff8fb0', { seg: 20 }); p.cyl(0, .5, 0, .78, .2, '#fffaf0', { seg: 20, r2: .7 }); p.ball(0, 2.02, 0, .2, '#ffd23f', { seg: 9 }); p.cyl(0, 0, 0, 1.05, .1, '#fffaf0', { seg: 20 }); },
    dia: p => { p.cyl(0, 0, 0, 1.15, .55, '#ffd34d', { seg: 26 }); p.cyl(0, .55, 0, 1.05, .04, '#ffe79a', { seg: 26, flat: 1 }); for (const [x, z, r] of [[-.4, .3, .2], [.45, -.1, .26], [0, -.55, .16], [.2, .6, .14]]) p.cyl(x, .58, z, r, .03, '#e5ab2c', { seg: 10, flat: 1 }); },
  };
  const bale = p => { p.cyl(0, 0, -1, 1.15, 2, '#f2c14e', { rx: PI / 2, seg: 20 }); for (const [r, c] of [[.95, '#e0a93a'], [.75, '#ffe08a'], [.5, '#e0a93a'], [.28, '#ffe08a']]) p.cyl(0, 0, -1.02 - (1 - r) * .03, r, 2.04 + (1 - r) * .06, c, { rx: PI / 2, seg: 16, flat: 1 }); p.box(.5, -.09, 1.04, .7, .18, .04, '#c4852a', { flat: 1 }); };
  const hen = p => { p.ball(0, .75, 0, .62, '#fffaf0', { seg: 12, sx: 1, sy: .9 }); p.ball(-.6, 1.05, 0, .3, '#fffaf0', { seg: 8, sy: 1.4 }); p.ball(.42, 1.35, 0, .36, '#fffaf0', { seg: 10 }); for (const k of [-.14, .06, .26]) p.ball(.4 + k, 1.72, 0, .13, '#ff4d5e', { seg: 7 }); p.cone(.74, 1.34, 0, .12, .3, '#ff9f43', { seg: 6, rz: -PI / 2 }); p.ball(.72, 1.14, 0, .1, '#ff4d5e', { seg: 6, sy: 1.4 }); for (const s of [-1, 1]) { p.ball(.6, 1.44, s * .22, .06, INK, { seg: 6 }); p.ball(-.05, .8, s * .55, .32, '#ffe9c7', { seg: 8, sz: .4 }); p.cyl(0, 0, s * .2, .05, .35, '#ff9f43', { seg: 5 }); } };

  async function steps(m, lv) {
    const P = C.player, L1 = lv === 1, sc = C.blocks.school, fa = C.blocks.farm, mk = C.blocks.market, pl = C.blocks.plaza;
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };

    // ---------- bản đồ trắng tinh dính chiếc tất
    const bx = pl.x + 8, bz = pl.z - .9; m.prop(board, bx, 0, bz, { sr: 3 }); const tat = m.prop(sock, bx - 3.1, 4.75, bz + .1, { shadow: false }); tat.g.rotation.z = .25;
    hold(); m.shot({ x: bx - .3, z: bz, y: 2.9, yaw: 0, dist: 11, pitch: .18 }); await m.say(T.trong); free();
    await m.go('school', { say: T.truong, icon: '🏫' });

    // 1. HÌNH PHẲNG trên ngôi trường thật: mang khuôn tới đúng chỗ, khuôn bay lên khớp vào ngôi trường
    {
      const rot = { tron: 0, tam: lv === 2 ? pick([90, 180, 35]) : 0, nhat: lv === 2 ? pick([90, 35]) : 0 }, OF = { tron: 'dongho', tam: 'mai', nhat: 'bien' };
      await m.sort({ key: 'truong', label: 'Hình tròn, tam giác, chữ nhật trên trường', at: 'school', gap: 7.4, shot: { x: sc.x, z: sc.z + 6, y: 8.1, dist: 28, pitch: .25 },
        bins: Object.entries(OF).map(([k, id]) => ({ id, k, html: PART[id] })), items: Object.entries(OF).map(([k, bin]) => ({ k, bin, html: lv === 3 ? quiz : mold(k, rot[k]) })),
        ask: T.khuon, show: it => m.say(lv === 3 ? FL[it.k].do : S.khuon(it.k)), explain: (it, b) => [T[b.id], lv === 3 ? FL[it.k].do : FL[it.k].dd],
        placed: async it => { const [x, y, z, rx] = SPOT[it.k], f = m.prop(FRAME[it.k], P.x, 3, P.z, { shadow: false }); f.g.scale.setScalar(.3); await Promise.all([m.tween(1000, u => { f.g.scale.setScalar(.3 + .7 * u); f.g.rotation.x = rx * u; f.g.rotation.z = (1 - u) * 5; }), f.move(sc.x + x, y, sc.z + z, 1000, 2)]); G.sfx('star'); await m.say(T[it.bin]); } });
    }

    // 2. HÌNH VUÔNG: gió thổi mảnh bản đồ bay khắp sân
    {
      const ok = lv === 3 ? [['vuong', 45], ['nhat', 25], ['thang', 0]] : lv === 2 ? [['vuong', 0], ['vuong', 45], ['vuong', 20]] : [['vuong', 0], ['vuong', 0], ['vuong', 0]];
      const no = lv === 3 ? [['tam', 180], ['ngu', 0], ['luc', 0], ['tron', 0]] : lv === 2 ? [['nhat', 0], ['nhat', 90], ['tam', 0], ['tron', 0]] : [['tron', 0], ['tam', 0]];
      await m.collect({ key: lv === 3 ? 'boncanh' : 'vuong', label: lv === 3 ? 'Hình có bốn cạnh' : 'Tìm hình vuông', at: 'school', spots: G.shuffle([[-8.6, 3.2], [-2.9, 2.6], [2.9, 2.6], [8.6, 3.2], [-6, 11], [6, 11], [0, 9.4]]).map(([x, z]) => ({ x: sc.x + x, z: sc.z + z })), shot: { x: sc.x, z: sc.z + 7.6, y: 2.6, yaw: 0, dist: 24, pitch: .55 }, items: [...ok.map(a => [a, true]), ...no.map(a => [a, false])].map(([[k, r], o]) => ({ ok: o, k, html: piece(k, r) })),
        ask: again => m.say(again ? [lv === 3 ? T.bon : T.vuong] : [T.gio, lv === 3 ? T.bon : T.vuong]), explain: o => [S.day(o.k), FL[o.k].dd], brief: () => (lv === 3 ? T.timBon : T.timVuong), after: lv === 3 ? T.bonOk : lv === 2 ? T.xoay : FL.vuong.dd });
    }
    await m.go('farm', { say: T.farm, icon: '🚜' });

    // 3. KHỐI TRỤ trên nông trại thật
    {
      const ans = L1 ? 'thap' : lv === 2 ? pick(['thap', 'rom']) : 'rom', tru = ans === 'thap' ? T.truC : T.truB; // nóc tháp cong nên đề có tháp không nói 'hai mặt tròn phẳng'
      await m.choose({ key: 'tru-' + ans, label: 'Tìm khối trụ', at: 'farm', gap: 6.8, shot: { x: fa.x, z: fa.z + 5.5, y: 4.4, dist: 25, pitch: .34 }, options: [ans, 'kho', 'tao'].map(k => ({ ok: k === ans, k, html: PART[k] })),
        ask: lv === 3 ? [T.truDo, T.truDo2] : [T.tru, tru], explain: o => [T['x_' + o.k], tru], after: async o => {
          const big = o.k === 'thap', x = fa.x + (big ? -11 : -14.6), z = fa.z + (big ? -12 : 3.6), r = big ? 2.35 : 1.05; m.shot({ x: x + (big ? 1.5 : 2), z, y: big ? 4.2 : 1.2, yaw: 0, dist: big ? 17 : 9, pitch: .3 });
          const f = m.prop(p => { if (big) for (const y of [-3.6, 3.6]) p.ring(0, y, 0, r, .2, GOLD, { rx: PI / 2, seg: 28, flat: 1 }); else p.at(0, 0, 0, .3, q => { for (const s of [-1, 1]) q.ring(s * .72, 0, 0, r, .12, GOLD, { ry: PI / 2, seg: 24, flat: 1 }); }); }, x, big ? 3.9 : .85, z, { shadow: false });
          await Promise.all([m.tween(700, u => f.g.scale.setScalar(1.7 - .7 * u)), m.say(T['x_' + o.k])]);
        } });
      // gà làm xiếc trên cuộn rơm đang lăn
      const z = fa.z + 10; hold(); C.pal.spot = { x: fa.x + 3.2, z: fa.z + 5.2 }; m.walk(fa.x + 1, fa.z + 5.5).catch(() => {}); const b = m.prop(bale, fa.x - 13, 1.15, z, { sr: 1.4 }), h = m.prop(hen, fa.x - 13, 2.3, z, { shadow: false }); m.shot({ x: fa.x, z, y: 1.8, yaw: 0, dist: 14, pitch: .3 });
      const say = m.say(T.ga); say.catch(() => {}); await m.tween(4200, u => { const x = fa.x - 11 + u * 19; b.g.position.x = h.g.position.x = x; b.g.rotation.z = -(u * 19) / 1.15; h.g.position.y = 2.42 + Math.abs(Math.sin(u * 30)) * .28; h.g.rotation.z = Math.sin(u * 30) * .16; }); G.sfx('pop'); await say; free(); C.pal.spot = null; b.remove(); h.remove();
    }

    // 4. KHỐI CẦU ở chợ. Một khối cầu biết cười!
    await m.ride('buggy', { say: T.cho }); await m.go({ x: mk.x + 12.5, z: mk.z + 20.6 }, { icon: '🍉', r: 5.5 }); m.unride();
    let ban = null; const roll = async (x, z, ms = 900) => { const q = m.prop(teBall(.95, 0), ban.x, .95, ban.z), d = x - ban.x; ban.g.visible = false; await Promise.all([q.move(x, .95, z, ms), m.tween(ms, u => { q.g.rotation.z = -d * u; q.g.rotation.x = (z - ban.z) * u * .5; })]); q.remove(); ban.g.visible = true; ban.x = x; ban.z = z; ban.g.position.set(x, .14, z); };
    {
      const wide = { x: mk.x, z: mk.z + 8, y: 1.6, yaw: 0, dist: 23, pitch: .62 }, no = L1 ? ['hop', 'lon'] : lv === 2 ? ['hop', 'lon', 'non'] : ['hop', 'lon', 'non', 'dia'];
      await m.collect({ key: 'cau', label: 'Tìm khối cầu', at: 'market', spots: G.shuffle([[-7.5, 2.8], [-2.5, 2.8], [2.5, 2.8], [7.5, 2.8], [-8.5, 9], [-3.1, 9.4], [3.1, 9.4], [8.5, 9]]).map(([x, z]) => ({ x: mk.x + x, z: mk.z + z })), shot: wide, items: [...G.shuffle(['cam', 'dua', 'bong']).slice(0, L1 ? 2 : 3), 'te'].map(k => ({ ok: true, k, build: GOODS[k] })).concat(no.map(k => ({ ok: false, k, build: GOODS[k] }))),
        ask: lv === 3 ? T.cauDo : [T.cau, T.cauB], explain: o => [T['n_' + o.k], T.timCau], brief: o => T['n_' + o.k],
        found: async o => {
          if (o.k !== 'te') return; const x = P.x, z = P.z, dx = x > mk.x ? -2.2 : 2.2, y = m.prop(teBall(1, 1), x + dx, 0, z + .3); m.shot({ x: x + dx / 2, z, y: 1.5, yaw: 0, dist: 9, pitch: .42 }); P.yaw = Math.atan2(dx, .6);
          const say = m.say(T.te1, 'te'); say.catch(() => {}); await m.tween(1100, u => { y.g.rotation.z = Math.sin(u * 40) * .16; y.g.position.y = .14 + Math.abs(Math.sin(u * 20)) * .3; }); await say; y.remove(); G.sfx('star');
          ban = m.prop(te, x + dx, 0, z + .3, { s: 1.05 }); ban.g.rotation.y = -Math.sign(dx) * .35; await m.tween(350, u => ban.g.scale.setScalar(.4 + .65 * u)); m.jump(); await m.say([T.te2, T.te3], 'te'); m.shot(wide); await roll(mk.x + 10.8, mk.z + 1.6, 900);
        } });
    }
    ban.g.visible = false; m.carry({ build: p => teBall(.8, .8)(p) }); await m.go('plaza', { say: T.ve, icon: '🗺️' }); m.carry(null);
    ban.x = pl.x - 8.5; ban.z = pl.z + 4; ban.g.position.set(ban.x, .14, ban.z); ban.g.rotation.y = .5; ban.g.visible = true;

    // ---------- hình bay về bản đồ
    hold(); m.shot({ x: bx - 1, z: bz + 1, y: 2.9, yaw: 0, dist: 13, pitch: .2 }); await m.walk(bx - 5.6, bz + 5.5); await m.nap(300);
    for (const [i, k] of SHAPES.entries()) { const t = m.prop(icon(k), P.x, 3, P.z, { shadow: false }); await t.move(bx + SLOT[i][0], SLOT[i][1] - .02, bz + .16, 480, 1.6); G.sfx('pop'); }
    await m.nap(500); free();

    // 5. DỰNG CỘT CHỈ ĐƯỜNG từ ba khối
    {
      const goal = L1 ? pick([['hop', 'cau'], ['tru', 'cau'], ['hop', 'tru']]) : pick([['hop', 'tru', 'cau'], ['tru', 'hop', 'cau']]), n = goal.length, w = L1 ? W2 : W3; let on = [], bits = [], pic = null; const cx = pl.x, cz = pl.z + 1.2;
      const put = (k, ms = 420) => { if (on.length >= 4) return; const i = on.length; on.push(k); const t = m.prop(SOLID[k], cx, 3.2 + i * 1.72, cz, { shadow: !i }); bits.push(t); return t.move(cx, i * 1.72 + .3, cz, ms).then(() => { G.sfx('pop'); }); };
      const off = () => { if (on.length) { on.pop(); bits.pop().remove(); } }, clear = () => { while (on.length) off(); };
      const foot = m.prop(p => { p.cyl(0, 0, 0, 1.75, .3, '#f7f1e6', { seg: 24 }); p.cyl(0, .02, 0, 1.95, .14, GOLD, { seg: 24 }); }, cx, 0, cz, { sr: 1.6 });
      await m.make({ key: 'cot-' + goal.join('-'), label: 'Xếp cột: ' + goal.map(k => KH[k].ten).join(', '), shot: { z: -1.5, y: 2.6, dist: 23, pitch: .46 },
        build: a => { a.pad(-6.4, -.6, '', () => put('hop'), { build: q => q.at(0, .12, 0, 0, SOLID.hop, .8) }); a.pad(0, .2, '', () => put('tru'), { build: q => q.at(0, .12, 0, 0, SOLID.tru, .8) }); a.pad(6.4, -.6, '', () => put('cau'), { build: q => q.at(0, .12, 0, 0, SOLID.cau, .8) }); a.pad(-10, 4, '↩️', off, { color: '#ffb98a' }); if (L1) pic = m.label(`<div class="CT-c item">${towerPic(goal)}</div>`, { x: cx - 4.8, y: 3.4, z: cz - 1 }, { far: 300, ref: 22, max: 1 }); },
        check: () => (on.length === n && on.every((k, i) => k === goal[i])) || { on: on.slice() }, reset: clear, wrong: () => { clear(); [...goal].reverse().forEach(k => put(k, 60).catch(() => {})); }, solve: async fast => { clear(); for (const k of goal) { await put(k, fast ? 60 : 700); if (!fast) await m.nap(300); } },
        ask: () => m.say(L1 ? S.hai(goal) : lv === 2 ? [S.ba1(goal), S.ba2(goal[2])] : [S.do1(goal), S.do2(goal[2])]),
        explain: r => { const l = r.on, c = l.indexOf('cau'); if (l.length !== n) return m.say([S.du(n), T.lai]); if (c >= 0 && c < n - 1) return m.say([S.dat(w[c], 'cau'), T.lan]); const i = l.findIndex((k, j) => k !== goal[j]); return m.say([S.dat(w[i], l[i]), S.can(w[i], goal[i])]); },
        after: async () => {
          if (pic) pic.remove(); m.shot({ x: cx - 1.5, z: cz, y: 3, yaw: 0, dist: 13, pitch: .2 }); const y = n * 1.72 + .3, arrow = (c, s) => p => { p.box(s * 1.2, 0, 0, 1.9, .6, .16, c); p.raw(new p.T.ConeGeometry(.55, .7, 3).rotateZ(-s * PI / 2), s * 2.45, .3, 0, 1, 1, .3, c, { flat: 1 }); };
          m.prop(arrow('#ff7aa2', 1), cx, .95 + (n - 2) * 1.72, cz + 1.15, { shadow: false }); m.prop(arrow('#7ed957', -1), cx, .5 + (n - 2) * 1.72, cz + 1.2, { shadow: false }); G.sfx('star'); void y;
          await roll(cx - 3.6, cz + 1.5, 800); if (goal[n - 1] === 'cau') await m.say(T.cot, 'te');
        } });
      void foot;
    }

    // 6. ĐI THEO BẢN ĐỒ HÌNH (mức 2: theo thứ tự trên bản đồ; mức 3: từ ít góc đến nhiều góc)
    if (!L1) {
      const seq = lv === 2 ? G.shuffle(['tron', 'tam', 'vuong', 'nhat']) : ['tron', 'tam', pick(['vuong', 'nhat']), pick(['ngu', 'luc'])], lab = lv === 2 ? m.label(`<div class="CT-c item">${route(seq)}</div>`, { x: pl.x, y: 7, z: pl.z + 2.6 }, { far: 300, ref: 30, max: 1 }) : null;
      await m.order({ key: lv === 2 ? 'duong-' + seq.join('-') : 'itgoc', label: lv === 2 ? 'Đi theo thứ tự hình trên bản đồ' : 'Từ ít góc đến nhiều góc', gap: 6, shot: { y: 4.2, dist: 24, pitch: .5 }, items: seq.map((k, pos) => ({ k, pos, html: flat(k) })),
        ask: lv === 2 ? [T.dan, S.seq(seq)] : T.itgoc, explain: (o, p) => (lv === 2 ? [S.day(o.k), S.toi(seq[p])] : [S.goc(o.k), T.itB]), placed: async () => { await roll(P.x, P.z + 2.2, 650); } });
      if (lab) lab.remove();
    }

    // ---------- kết: chiếc tất thành mũ, bong bóng hình khối bay lên
    hold(); C.pal.spot = { x: pl.x + 6.9, z: pl.z + 6.2 }; m.shot({ x: pl.x + 3, z: pl.z + 2, y: 3.4, yaw: 0, dist: 16, pitch: .2 }); await Promise.all([m.walk(pl.x - 2.8, pl.z + 6), roll(pl.x + 3.3, pl.z + 6, 900)]); ban.g.rotation.y = 0; P.yaw = .5;
    await m.say(T.het, 'te'); const cs = ['#ff8fa8', '#ffd23f', '#6ec6ff', '#8fdc7a', '#c7a5ff', '#ff9f6b'];
    range(12).forEach(i => { const c = cs[i % 6], x = pl.x + (i < 6 ? -10.5 + i * 1.15 : 5.2 + (i - 6) * 1.3), z = pl.z - .5 - (i % 3), t = m.prop(p => { [() => p.ball(0, 0, 0, .55, c, { seg: 14 }), () => p.box(0, -.45, 0, .9, .9, .9, c, { ry: .5 }), () => p.cyl(0, -.5, 0, .45, 1, c, { seg: 16 }), () => p.cone(0, -.5, 0, .55, 1.1, c, { seg: 16 })][i % 4](); p.cyl(0, -1.7, 0, .025, 1.2, '#ffffff', { seg: 4 }); }, x, .5, z, { shadow: false }); t.move(x, 5.6 + (i % 4) * .8, z, 1700 + i * 110).catch(() => {}); });
    G.sfx('win'); m.play('cheer', 1500).catch(() => {}); const g = C.who('thitruong'); if (g) g.anim = 'cheer';
    tat.g.rotation.z = 0; const say = m.say(T.tat, 'te'); say.catch(() => {}); await tat.move(ban.x + .02, 2.5, ban.z + .1, 1100, 1.6); G.sfx('pop'); await m.tween(700, u => { const y = Math.abs(Math.sin(u * 2 * PI)) * .5; ban.g.position.y = .14 + y; tat.g.position.y = 2.64 + y; }); await say; await m.nap(500);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(FL).flatMap(f => [f.dd, f.do].filter(Boolean)), ...Object.keys(FL).flatMap(k => [S.khuon(k), S.day(k), S.toi(k), S.goc(k)]), S.du(2), S.du(3)], ks = Object.keys(KH), f4 = ['tron', 'tam', 'vuong', 'nhat'];
    for (const a of ks) { for (const b of ks) if (a !== b) o.push(S.hai([a, b]), S.ba1([a, b]), S.do1([a, b])); o.push(S.ba2(a), S.do2(a)); for (const w of [...W2, ...W3]) o.push(S.dat(w, a), S.can(w, a)); }
    for (const a of f4) for (const b of f4) for (const c of f4) for (const d of f4) if (new Set([a, b, c, d]).size === 4) o.push(S.seq([a, b, c, d]));
    return [...new Set(o)];
  };

  C.mission({ id: 'bandohinh', kid: 'bum', area: 'toan', skill: 'toan.hinh', title: 'Bản đồ bị giặt nhầm', icon: '🗺️', giver: 'thitruong', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ của Bum: làm chủ sạp trái cây một ngày. Khách mua quả bằng phép cộng, rồi cả phố làm sinh nhật bất ngờ cho cô Mèo Mướp
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)];

  // ---------- kho số. Mọi câu đọc đều ghép từ các bảng này
  const POOL = {
    1: { apple: [3, 4, 5], two: [[2, 1], [1, 3], [2, 2], [3, 1], [3, 2], [2, 3]], line: [[1, 3, 5], [2, 4, 5], [1, 2, 4], [2, 3, 5], [1, 4, 5]], cake: [[2, 1], [3, 1], [3, 2], [2, 2]] },
    2: { apple: [[4, 2], [5, 2], [4, 3], [5, 3], [6, 2]], two: [[4, 3], [3, 4], [5, 2], [3, 3], [4, 4], [2, 5]], line: [[9, 12, 15], [8, 11, 20], [13, 16, 19], [10, 14, 17], [7, 12, 18]],
      box: [{ 6: [[2, 4], [5, 1], [3, 3]], 8: [[3, 5], [4, 4], [6, 2]] }, { 7: [[2, 5], [4, 3], [6, 1]], 9: [[4, 5], [6, 3], [7, 2]] }, { 5: [[2, 3], [4, 1], [1, 4]], 10: [[5, 5], [6, 4], [3, 7]] }], cake: [[6, 4], [7, 3], [8, 2], [5, 5]] },
    3: { apple: [[2, 1], [2, 2], [3, 1], [3, 2]], two: [[5, 3], [6, 3], [4, 3], [5, 4], [6, 2]], line: [[[5, 1], [3, 4], [2, 7]], [[6, 1], [4, 4], [3, 6]], [[4, 1], [2, 6], [3, 7]], [[3, 3], [6, 1], [4, 5]]],
      box: [{ 8: [[1, 3, 4], [2, 2, 4], [3, 3, 2]], 10: [[5, 2, 3], [4, 4, 2], [1, 4, 5]] }], cake: [[5, 4], [6, 4], [5, 3], [4, 4], [6, 3]] },
  };
  const S = {
    sum: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}.`, on: (a, b) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[b]}.`, why: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`,
    a1: n => `Mình muốn mua ${N[n]} quả táo.`, a1b: n => `Voi cần ${N[n]} quả táo.`, a2: a => `Cho mình ${N[a]} quả táo.`, a2b: b => `À, thêm ${N[b]} quả nữa! Con lấy đủ giúp mình nhé.`, a3: x => `Mình mua ${N[x]} quả táo.`, a3b: d => `Em mình mua nhiều hơn mình ${N[d]} quả.`, a3c: (x, d) => `Em của Voi mua ${N[x]} thêm ${N[d]}, là ${N[x + d]} quả.`,
    got: (n, k) => n ? `Con lấy ${N[n]} quả ${k}.` : `Con chưa lấy quả ${k} nào.`, want: (a, b) => `Khỉ cần ${N[a]} quả chuối và ${N[b]} quả cam.`, m1: (a, b) => `Cho mình ${N[a]} quả chuối và ${N[b]} quả cam nhé!`,
    m3: t => `Cho mình ${N[t]} quả cả thảy.`, m3b: a => `Có ${N[a]} quả chuối, còn lại là cam.`, upto: (a, t) => `Từ ${N[a]}, con đếm tiếp tới ${N[t]}.`, rest: b => `Vậy là cần ${N[b]} quả cam.`,
    pay: (a, b) => `Có ${N[a]} quả chuối và ${N[b]} quả cam.`, coin: n => `Con chọn ${N[n]} xu.`, bill: (a, b, t) => `Tờ này ghi ${N[a]} cộng ${N[b]} bằng ${N[t]}.`,
    num: n => `Con chọn bạn số ${N[n]}.`, less: n => `Vẫn còn số nhỏ hơn số ${N[n]}.`, least: n => `Bây giờ số ${N[n]} là nhỏ nhất.`,
    box: (a, b) => `Thùng này có ${N[a]} quả táo và ${N[b]} quả cam.`, box3: (a, b, c) => `Thùng này có ${N[a]} quả táo, ${N[b]} quả cam, ${N[c]} quả chuối.`, cart: n => `Con mang thùng tới xe số ${N[n]}.`,
    c1: a => `Tầng dưới cần ${N[a]} quả dâu.`, c1b: b => `Tầng trên cần ${N[b]} quả dâu.`, c2: a => `Bánh đã có ${N[a]} quả dâu rồi.`, c3: a => `Tầng dưới đã có ${N[a]} quả dâu.`, c3b: b => `Tầng trên đã có ${N[b]} quả dâu.`,
  };
  const L = {
    hiVoi: 'Tu tu! Chào chủ sạp!', a1c: 'Con lấy đúng số táo Voi mua nhé.', a3c: 'Con lấy đủ táo cho cả hai anh em nhé.',
    more: 'Như vậy là nhiều hơn Voi cần.', few: 'Như vậy vẫn còn thiếu con ạ.', voiOk: 'Cám ơn con! Suỵt, táo này để làm quà bất ngờ đó.',
    hiKhi: 'Khẹc khẹc! Tới lượt mình rồi!', khiOk: 'Đủ rồi! Khỉ thích quá, khẹc khẹc!',
    pay1: 'Mỗi quả giá một xu.', pay2: 'Khỉ phải trả tất cả mấy xu?', bill1: 'Máy tính tiền in ra ba tờ giấy.', bill2: 'Chỉ một tờ tính đúng. Con tìm tờ đó nhé.', billOk: 'Đúng tờ này rồi! Khỉ trả đủ xu nhé.',
    tall: 'Hừm, ta là ông Cao Kều. Bán cho ta trái cây!', wob: 'Ơ, sao áo khoác cứ rung rung? Con lại gần xem nhé.', out: 'Chít chít! Lộ mất rồi! Bọn mình là ba bạn chuột!',
    line: 'Con mời các bạn theo số từ nhỏ đến lớn nhé.', line3: 'Con cộng số quả mỗi bạn chuột mua nhé.', line3b: 'Mời bạn mua ít nhất trước, nhiều nhất sau cùng.', fewer: 'Vẫn còn bạn mua ít quả hơn.', secret: 'Hôm nay là sinh nhật cô Mèo Mướp đó!', secret2: 'Chuột mà tặng quà cho mèo, vui chưa kìa!',
    box: 'Con cộng số quả, rồi mang thùng tới xe có đúng số đó.', box3x: 'Con cộng hai loại trước, rồi thêm loại thứ ba.', boxOk: 'Xếp hàng xong rồi! Mình chở đi làm tiệc thôi.',
    go: 'Con mang trái cây ra Quảng Trường nhé.', cake: 'Bánh sinh nhật còn thiếu dâu tây kìa con!', c1c: 'Con lấy đủ dâu cho cả hai tầng nhé.', c2b: 'Bánh cần mười quả. Con lấy thêm cho đủ nhé.', c3c: 'Cả bánh cần mười hai quả. Con lấy phần còn thiếu nhé.', cakeOk: 'Chiếc bánh đẹp quá! Cô Mèo tới kìa!',
    c2more: 'Thêm bấy nhiêu thì bánh có nhiều hơn mười quả.', c2few: 'Thêm bấy nhiêu thì bánh chưa đủ mười quả.', c3few: 'Thêm bấy nhiêu thì bánh chưa đủ mười hai quả.', c3more: 'Thêm bấy nhiêu thì bánh nhiều hơn mười hai quả.', c1more: 'Như vậy là nhiều hơn bánh cần.',
    bday: 'Chúc mừng sinh nhật cô Mèo Mướp!', wow: 'Meo! Cả các bạn chuột cũng tới sao? Cô vui quá!',
  };

  // ---------- hình vẽ
  const apple = (p, s = 1) => { p.ball(0, .62 * s, 0, .56 * s, '#ff4d4d', { seg: 10, sy: .92 }); p.cyl(0, 1.05 * s, 0, .05 * s, .3 * s, '#6b4a35', { seg: 5 }); p.ball(.2 * s, 1.28 * s, 0, .19 * s, '#5cc54a', { sy: .4, seg: 7 }); };
  const orange = (p, s = 1) => { p.ball(0, .58 * s, 0, .55 * s, '#ff9a2e', { seg: 10 }); p.ball(0, 1.12 * s, 0, .1 * s, '#4aa84e', { seg: 6 }); p.ball(.18 * s, 1.16 * s, 0, .2 * s, '#5cc54a', { sy: .3, seg: 7 }); };
  const banana = (p, s = 1) => { for (let i = 0; i < 7; i++) { const a = PI * (1.12 + i * .127), r = i === 0 || i === 6 ? .13 : .25 - Math.abs(i - 3) * .022; p.ball(Math.cos(a) * .72 * s, (1.02 + Math.sin(a) * .72) * s, 0, r * s, i === 0 || i === 6 ? '#8a5a34' : '#ffd92e', { seg: 8, sz: .95 }); } };
  const straw = (p, s = 1) => { p.ball(0, .72 * s, 0, .46 * s, '#ff3f5e', { seg: 10, sy: .8 }); p.cyl(0, .08 * s, 0, .1 * s, .6 * s, '#ff3f5e', { seg: 10, r2: .45 * s }); for (let i = 0; i < 9; i++) { const a = i * 2.4; p.ball(Math.sin(a) * .43 * s, (.5 + (i % 3) * .16) * s, Math.cos(a) * .43 * s, .045 * s, '#ffe680', { seg: 4 }); } for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .2 * s, 1.08 * s, Math.sin(i * 1.257) * .2 * s, .2 * s, '#57bf62', { seg: 6, sy: .35 }); };
  const FR = { chuối: banana, cam: orange };
  const coin = p => { p.cyl(0, .36, -.05, .36, .1, '#ffd23f', { rx: PI / 2, seg: 14 }); p.cyl(0, .36, .03, .24, .06, '#ffb52e', { rx: PI / 2, seg: 12 }); };
  const mouse = (p, c, z = 0) => p.at(0, 0, z, 0, q => {
    q.cyl(0, .12, 0, .48, .8, c, { r2: .32, seg: 12 }); q.ball(0, 1.25, 0, .5, '#c9c4d6', { seg: 12 }); q.ball(0, 1.14, .46, .2, '#fff3df', { seg: 8 }); q.ball(0, 1.2, .64, .09, '#ff7aa2', { seg: 7 });
    for (const s of [-1, 1]) { q.ball(s * .46, 1.68, 0, .3, '#c9c4d6', { seg: 10, sz: .4 }); q.ball(s * .46, 1.68, .08, .19, '#ffb3c4', { seg: 8, sz: .4 }); q.ball(s * .19, 1.36, .44, .08, '#2b2140', { seg: 7 }); q.ball(s * .2, .1, .2, .18, '#ff9fb2', { seg: 7, sy: .6 }); q.ball(s * .45, .72, .2, .13, '#c9c4d6', { seg: 7 }); q.box(s * .35, 1.12, .56, .34, .02, .02, '#6b6480', { rz: s * .15 }); }
    q.ball(0, .3, -.55, .08, '#ff9fb2', { seg: 6, sz: 5 });
  });
  const COAT = ['#ff7a6b', '#5fb8f3', '#ffd23f'];
  const crate = p => { p.box(0, 0, 0, 1.9, .8, 1.3, '#d99a55'); for (const y of [.1, .48]) p.box(0, y, .66, 1.9, .24, .06, '#f3c587', { flat: 1 }); [[-.6, '#ff4d4d'], [0, '#ff9a2e'], [.6, '#ffd92e']].forEach(([x, c]) => { p.ball(x, .95, .1, .36, c, { seg: 8 }); p.ball(x * .8, .95, -.35, .33, c, { seg: 8 }); }); };
  // thùng đựng đúng số quả của câu hỏi
  const crateOf = v => p => { p.box(0, 0, 0, 2.6, .7, 1.5, '#d99a55'); for (const y of [.08, .42]) p.box(0, y, .76, 2.6, .22, .06, '#f3c587', { flat: 1 }); const l = v.flatMap((c, k) => Array(c).fill(['#ff4d4d', '#ff9a2e', '#ffe14d'][k])); l.forEach((c, i) => p.ball((2 - i % 5) * .5, i < 5 ? 1.3 : .84, i < 5 ? .32 : -.34, .27, c, { seg: 9 })); };
  const cart = color => p => p.at(0, 0, -1.6, 0, q => { q.box(0, .45, 0, 2.6, .8, 1.4, color); q.box(0, 1.25, 0, 2.8, .12, 1.6, '#fffaf0'); for (const s of [-1, 1]) { q.cyl(s * .8, .4, .65, .4, .18, '#2b2140', { rx: PI / 2, seg: 12 }); q.cyl(s * .8, .4, .72, .18, .16, '#ffd23f', { rx: PI / 2, seg: 8 }); } });
  const till = p => { p.soft(0, 0, 0, 2.2, 1.1, 1.4, '#6cb8ff', { b: .2 }); p.soft(0, 1, -.2, 1.6, 1.1, .8, '#5b8def', { b: .2 }); p.box(0, 1.25, .2, 1.2, .6, .06, '#fffaf0', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .28, 1.6, .26, .11, '#2b2140', { seg: 7 }); p.box(0, 1.36, .26, .4, .06, .04, '#ff5f5f', { flat: 1 }); for (let i = 0; i < 6; i++) p.ball(-.6 + (i % 3) * .6, .9 - Math.floor(i / 3) * .3, .7, .13, ['#ffd23f', '#ff9fc4', '#7ed957'][i % 3], { seg: 6 }); };
  // bánh hai tầng; chỗ đặt dâu thứ i trên tầng có n chỗ
  const cakeBody = p => { p.cyl(0, 0, 0, 2.7, .3, '#fffaf0', { seg: 28 }); p.cyl(0, .3, 0, 2.3, 1.3, '#ffcf8a', { seg: 28, top: '#ffe0b0' }); p.cyl(0, 1.4, 0, 2.4, .28, '#fff6ee', { seg: 28 }); p.cyl(0, 1.68, 0, 1.4, 1.1, '#ffb3c9', { seg: 24 }); p.cyl(0, 2.6, 0, 1.5, .26, '#fff6ee', { seg: 24 }); for (let i = 0; i < 18; i++) { const a = i * PI / 9; p.ball(Math.sin(a) * 2.32, 1.4, Math.cos(a) * 2.32, .22, '#fff6ee', { seg: 6 }); if (i % 2) p.ball(Math.sin(a) * 1.45, 2.6, Math.cos(a) * 1.45, .2, '#fff6ee', { seg: 6 }); } };
  const spot = (k, i, n) => { const w = Math.min(k ? .95 : .5, (k ? 2.7 : 2.9) / Math.max(1, n - 1)), a = (i - (n - 1) / 2) * w; return k ? [Math.sin(a) * 1.02, 2.86, Math.cos(a) * 1.02] : [Math.sin(a) * 1.92, 1.68, Math.cos(a) * 1.92]; };

  const LOOK = {
    voi: { kind: 'elephant', top: '#ff9fc4', bottom: '#b05fc9', hat: 'bow', hatColor: '#ffd23f' },
    khi: { kind: 'monkey', top: '#57bf62', bottom: '#3f6fd8', color: '#a0673c', extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .72, .62, 0, .27, '#a0673c', { seg: 10, sz: .5 }); p.ball(s * .73, .62, .08, .18, '#f0c8a0', { seg: 8, sz: .5 }); p.ball(s * .2, .66, .4, .24, '#f0c8a0', { seg: 10, sz: .72 }); p.ball(s * .2, .64, .575, .085, '#2b2140', { seg: 8 }); p.ball(s * .22, .68, .65, .03, '#fff', { seg: 5 }); } p.ball(0, .4, .4, .33, '#f0c8a0', { seg: 10, sy: .75, sz: .8 }); for (const s of [-1, 1]) p.ball(s * .06, .5, .65, .03, '#6b4a35', { seg: 5 }); p.box(0, .33, .64, .26, .045, .05, '#a8434f'); for (let i = 0; i < 3; i++) p.cone((i - 1) * .1, 1.08, 0, .09, .3, '#a0673c', { seg: 5, rz: -(i - 1) * .5 }); } },
  };

  async function steps(m, lv) {
    const B = C.blocks.market, Q = C.blocks.plaza, D = POOL[lv], giver = m.npc('nmarket'), at = (x, z) => [B.x + x, z + B.z]; let who = null;
    m.clean(() => { if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    // khách là vật tạm biết đi, biết nói
    const guest = (look, x, z) => {
      const r = m.prop(() => { }, x, 0, z), v = C.villager(look), k = t => v.pose(r.anim || 'idle', t); r.g.add(v.g); r.anim = 'idle'; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k));
      r.go = async (tx, tz, ms = 1500) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = 0; r.anim = 'idle'; }; return r;
    };
    const tell = async (l, g = who) => { if (g) g.anim = 'talk'; try { await m.say(l, 'khach'); } finally { if (g) g.anim = 'idle'; } };
    const bubble = html => { return m.label(`<div class="CT-c item" style="font-size:44px;text-align:center">${html}</div>`, () => ({ x: B.x + 5.6, y: 1, z: B.z - 1.6 }), { far: 300, ref: 25, max: 1 }); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 1.8, dist: 13, pitch: .32, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    let coins = 0; const pay = n => { for (let i = 0; i < n; i++) { const k = coins++, [x, z] = at(1 + Math.floor(k / 8) * .62, -.9), c = m.prop(p => p.cyl(0, 0, 0, .28, .1, k % 2 ? '#ffd23f' : '#ffb52e', { seg: 12 }), x, 4 + i * .4, z, { shadow: false }); c.move(x, 1.12 + (k % 8) * .1, z, 380 + i * 60).catch(() => { }); } G.sfx('star'); };

    // ---- mở sạp
    m.prop(p => { p.box(0, 0, 0, 7, 1, 1.1, '#e8b06c'); for (let i = 0; i < 10; i++) p.box(-3.15 + i * .7, .05, .56, .7, .95, .05, i % 2 ? '#fffaf0' : '#57bf62', { flat: 1 }); p.box(0, 1, 0, 7.3, .12, 1.4, '#fff0cf'); p.sign(0, .16, .72, 'SẠP CỦA CON', { w: 3.6, h: .74, bg: '#ff5f5f', fg: '#ffffff', frame: '#fffaf0' }); }, ...[at(-.6, -.9)].flatMap(([x, z]) => [x, 0, z]), { shadow: false });
    m.npcTo('nmarket', B.x + 12.9, B.z + 6).catch(() => { });

    // ---- 1. Voi mua táo
    const voi = who = guest(LOOK.voi, ...at(-10, 0)); let a, b, n, ask, first, second, tag;
    await scene({ x: B.x - 1.5, z: B.z - 1.5 }, async () => { await voi.go(...at(-1.8, -2.5)); await tell(L.hiVoi); });
    if (lv === 1) { n = pick(D.apple); ask = [S.a1(n), L.a1c]; first = [S.a1b(n)]; second = first; tag = `${n}<br>${'🍎'.repeat(n)}`; }
    else if (lv === 2) { [a, b] = pick(D.apple); n = a + b; ask = [S.a2(a), S.a2b(b)]; first = [S.on(a, b)]; second = [S.sum(a, b)]; tag = `${a}🍎 + ${b}🍎`; }
    else { [a, b] = pick(D.apple); n = a + a + b; ask = [S.a3(a), S.a3b(b), L.a3c]; first = [S.a3c(a, b)]; second = [S.a3c(a, b), S.sum(a, a + b)]; tag = `🐘 ${a}🍎<br>🐘 ? 🍎`; }
    let tg = bubble(tag); const n1 = n, f1 = first, s1 = second;
    await m.count({ key: `tao-${lv === 1 ? n : lv === 2 ? a + '-' + b : a + '-hon-' + b}`, label: lv === 1 ? `Lấy ${n} quả táo` : lv === 2 ? `Lấy ${a} + ${b} quả táo` : `${a} quả và nhiều hơn ${b} quả, cả hai là mấy`, n, item: { icon: '🍎', build: p => apple(p) }, ask: () => tell(ask),
      explain: g => [S.got(g, 'táo'), g > n1 ? L.more : L.few, ...f1], brief: g => [S.got(g, 'táo'), ...s1], after: lv === 1 ? undefined : lv === 2 ? S.why(a, b) : S.why(a, a + b) });
    tg.remove(); const apples = [];
    await scene({ x: B.x - 1, z: B.z - 1.2, dist: 11 }, async () => {
      for (let i = 0; i < n1; i++) { const [x, z] = at(-3.6 + (i % 4) * .62, i > 3 ? -.65 : -1.1); apples.push(m.prop(p => apple(p, .5), x, 1.1, z, { shadow: false })); G.sfx('pop'); await m.nap(110); }
      pay(n1); voi.anim = 'cheer'; await m.nap(700); await tell(L.voiOk); apples.forEach(s => s.remove()); G.sfx('pop'); await voi.go(...at(-5.2, -2.3), 900);
    });

    // ---- 2. Khỉ mua hai loại quả: chạy nhặt đúng số của từng loại
    const khi = who = guest(LOOK.khi, ...at(-10, 0)); [a, b] = pick(D.two); const A = a, O = b, T = a + b;
    await scene({ x: B.x - 1, z: B.z - 1.5 }, async () => { await khi.go(...at(-.6, -2.5)); await tell(L.hiKhi); });
    tg = bubble(lv === 1 ? `${'🍌'.repeat(A)}<br>${'🍊'.repeat(O)}` : lv === 2 ? `${A}🍌 + ${O}🍊` : `${T} = ${A}🍌 + ?🍊`);
    const bag = { chuối: [], cam: [] }, fruit = [], held = m.label('<div class="CT-c item"></div>', () => ({ x: C.player.x, y: 5.2, z: C.player.z }), { far: 300, ref: 20, min: .6, max: .85 });
    const draw = () => { const e = held.el.firstChild, row = (k, i) => bag[k].length ? `<div style="font-size:34px;letter-spacing:1px">${i.repeat(bag[k].length)}</div>` : ''; e.innerHTML = row('chuối', '🍌') + row('cam', '🍊') || '🧺'; };
    const take = s => { const l = bag[s.kind], [x, z] = at(s.kind === 'cam' ? .7 - l.length * .42 : -3.8 + l.length * .5, s.kind === 'cam' ? -.6 : -.9); s.off = true; l.push(s); s.pad.g.scale.setScalar(.5); s.pad.move(x, 1.1, z, 420, 2.5).catch(() => { }); draw(); };
    const empty = () => { for (const l of Object.values(bag)) for (const s of l.splice(0)) { s.off = false; s.pad.g.scale.setScalar(1); s.to(s.hx, s.hz); s.pad.y0 = .14; s.pad.g.position.y = .14; s.armed = true; } draw(); };
    const fill = (x, y) => { empty(); for (const [k, c] of [['chuối', x], ['cam', y]]) fruit.filter(s => s.kind === k).slice(0, c).forEach(take); };
    await m.make({ key: `hai-loai-${lv === 3 ? T + '-' + A : A + '-' + O}`, label: lv === 3 ? `${T} quả, có ${A} chuối, còn lại là cam` : `${A} chuối và ${O} cam`,
      build(api) {
        const cells = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) cells.push([-8.1 + i * 2.7 + (Math.random() - .5) * .6, -4.9 + j * 2.7 + (Math.random() - .5) * .5]); const sp = G.shuffle(cells); let i = 0;
        for (const [k, c] of [['chuối', A + 2], ['cam', O + 2]]) for (let j = 0; j < c; j++, i++) { const s = api.pad(sp[i][0], sp[i][1], '', take, { build: p => FR[k](p), pad: false, r: 1.35 }); s.kind = k; s.hx = s.x; s.hz = s.z; fruit.push(s); }
        api.pad(-10, 4, '↩️', () => { empty(); }, { color: '#ffb98a' }); draw();
      },
      check: () => (bag.chuối.length === A && bag.cam.length === O) || { x: bag.chuối.length, y: bag.cam.length }, reset: empty, wrong: () => fill(A, O + 1),
      solve: async fast => { if (fast) return fill(A, O); empty(); for (const [k, c] of [['chuối', A], ['cam', O]]) for (const s of fruit.filter(f => f.kind === k).slice(0, c)) { G.sfx('pop'); take(s); await m.nap(480); } },
      ask: () => tell(lv === 3 ? [S.m3(T), S.m3b(A)] : S.m1(A, O)),
      explain: r => [S.got(r.x, 'chuối'), S.got(r.y, 'cam'), ...(lv === 3 ? [S.m3(T), S.m3b(A)] : [S.want(A, O)])], brief: () => (lv === 3 ? [S.upto(A, T), S.rest(O)] : [S.want(A, O)]), after: () => (lv === 3 ? m.say(S.why(A, O)) : tell(L.khiOk)) });
    fruit.forEach(s => { if (!Object.values(bag).some(l => l.includes(s))) s.kill(); }); held.remove(); tg.remove();

    // ---- 3. Tính tiền: mỗi quả một xu
    const [mx, mz] = [B.x, B.z + 8.5], show = [];
    if (lv < 3) {
      show.push(m.prop(p => { p.box(0, 0, 0, Math.max(A, O) * 1.45 + 1, .1, 4.1, '#fffaf0', { flat: 1 }); p.box(0, .03, 0, Math.max(A, O) * 1.45 + .7, .1, 3.8, '#8fd3ff', { flat: 1 }); }, mx, 0, mz, { shadow: false }));
      [[banana, A, -1.3], [orange, O, .75]].forEach(([f, c, dz]) => { for (let i = 0; i < c; i++) show.push(Object.assign(m.prop(p => f(p, .82), mx + (i - (Math.max(A, O) - 1) / 2) * 1.45, 0, mz + dz, { shadow: false }), { fr: 1 })); });
      const opts = G.shuffle([T - 1, T + 1, T + 2, ...(T > 3 ? [T - 2] : [])]).slice(0, 2);
      await m.choose({ key: `xu-${A}-${O}`, label: `${A} + ${O}`, options: [T, ...opts].map(v => ({ ok: v === T, v, html: lv === 1 ? `${v}<div style="font-size:26px;letter-spacing:-2px">${'🪙'.repeat(v)}</div>` : `${v}<small>🪙</small>` })),
        ask: () => m.say([S.pay(A, O), L.pay1, L.pay2], 'khach'), explain: o => [S.coin(o.v), S.on(A, O)], brief: o => [S.coin(o.v), S.sum(A, O)],
        after: async () => { for (const f of show.filter(s => s.fr)) { const c = m.prop(coin, f.x + .3, 3, f.z + .35, { shadow: false }); show.push(c); G.sfx('pop'); await c.move(f.x + .3, 0, f.z + .35, 230); } await m.say(S.why(A, O)); } });
    } else {
      show.push(m.prop(till, mx - 9.8, 0, mz + .8)); const bills = [[A, O, T], [A, O, T + 1], [A, O + 1, T]];
      await m.choose({ key: `to-tinh-${A}-${O}`, label: `Tìm phép tính đúng: ${A} + ${O} = ${T}`, gap: 7.2, options: bills.map(v => ({ ok: v[0] + v[1] === v[2], v, html: `<span style="font-size:54px">${v[0]}+${v[1]}=${v[2]}</span><small>🧾</small>` })),
        ask: () => m.say([L.bill1, L.bill2], 'khach'), explain: o => [S.bill(...o.v), S.on(o.v[0], o.v[1])], brief: o => [S.bill(...o.v), S.sum(o.v[0], o.v[1])], after: () => m.say([S.why(A, O), L.billOk], 'khach') });
    }
    show.forEach(s => s.remove());
    await scene({ x: B.x - .5, z: B.z - 1.2, dist: 11 }, async () => { pay(T); khi.anim = 'cheer'; await m.nap(1100); Object.values(bag).flat().forEach(s => s.kill()); await khi.go(...at(-7.4, -.9), 1000); });

    // ---- 4. Ông Cao Kều là ba bạn chuột chồng lên nhau
    const [gx, gz] = at(-1, -2.6), tower = [0, 1, 2].map(i => m.prop(p => mouse(p, COAT[i]), gx - 9, i * 1.35, gz + 2.4, { shadow: !i })), coat = m.prop(p => { p.cyl(0, .1, 0, 1, 4.1, '#7a5fc0', { r2: .55, seg: 14, open: 1 }); for (let i = 0; i < 4; i++) p.ball(0, .8 + i * .8, .98 - i * .1, .11, '#ffd23f', { seg: 7 }); p.ring(0, 4.1, 0, .55, .16, '#ff7a6b', { rx: PI / 2, seg: 14 }); p.cyl(0, 4.95, 0, .95, .1, '#2b2140', { seg: 16 }); p.cyl(0, 5, 0, .55, .75, '#2b2140', { seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .75, 1.9, 0, .2, 1.5, '#7a5fc0', { seg: 8, rz: s * .25 }); }, gx - 9, 0, gz + 2.4, { shadow: false });
    await scene({ x: gx, z: gz + 1, y: 2.6, dist: 13.5 }, async () => {
      await Promise.all([...tower, coat].map((r, i) => r.move(gx, i < 3 ? i * 1.35 : 0, gz, 1700))); await tell(L.tall, null);
    });
    // bé tự chạy lại gần xem áo khoác rung
    let shake = true; const jig = t => { if (shake) coat.g.rotation.z = Math.sin(t * 18) * .06; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig));
    await m.go({ x: gx, z: gz + 3.6 }, { say: L.wob, icon: '❓', r: 2.6 }); shake = false; C.W.ticks.delete(jig);
    await scene({ x: gx, z: gz + 1, y: 2.6, dist: 13.5 }, async () => {
      C.pal.spot = { x: gx - 7.4, z: gz + 4.4 }; await m.walk(gx - 5.4, gz + 4.6); C.player.yaw = 2.2;
      G.sfx('pop'); m.tween(700, u => { coat.g.rotation.z = u * 2; coat.g.position.y = .14 + u * 6; coat.g.position.x = gx - u * 5; coat.g.scale.setScalar(1.001 - u); }).then(() => coat.remove()).catch(() => { });
      await Promise.all(tower.map((r, i) => r.move(gx + (i - 1) * 2, 0, gz, 700, 2))); await tell(L.out, null); await Promise.all(tower.map((r, i) => r.move(r.x, 0, r.z, 900, 1 + i * .4)));
    });
    tower.forEach(r => { r.g.visible = false; }); const line = pick(D.line);
    await m.order({ gap: lv === 3 ? 8.6 : 6.6, key: 'hang-' + line.map(v => Array.isArray(v) ? v.join('va') : v).join('-'), label: lv === 3 ? 'Xếp tổng: ' + line.map(v => v.join('+')).join(', ') : 'Xếp số: ' + line.join(', '), skill: lv === 3 ? 'toan.cong' : undefined,
      items: line.map((v, i) => ({ pos: i, v, html: lv === 3 ? `<span style="font-size:42px">${v[0]}🍎 + ${v[1]}🍊</span>` : `<span style="font-size:76px">${v}</span>`, build: p => mouse(p, COAT[i], -.9), y: 3.1 })),
      ask: lv === 3 ? [L.line3, L.line3b] : L.line, explain: o => (lv === 3 ? [S.on(...o.v), L.fewer] : [S.num(o.v), S.less(o.v)]), brief: (o, pos) => (lv === 3 ? [S.sum(...o.v), S.sum(...line[pos])] : [S.num(o.v), S.least(line[pos])]) });
    tower.forEach(r => { r.g.visible = true; });
    await scene({ x: gx, z: gz + 1, dist: 11 }, async () => { pay(3); await tell(L.secret, null); await Promise.all([m.say(L.secret2, 'khach'), ...tower.map((r, i) => r.move(r.x, 0, r.z, 900, 1 + i * .3))]); });

    // ---- 5. (mức 2, 3) cộng số quả từng thùng, mang tới xe có đúng tổng
    if (lv > 1) {
      const set = pick(D.box), ks = Object.keys(set).map(Number), items = ks.flatMap(k => G.shuffle(set[k]).slice(0, 2).map(v => ({ v, bin: String(k), build: crateOf(v), html: `<span style="font-size:40px">${v.map((c, i) => c + ['🍎', '🍊', '🍌'][i]).join(' + ')}</span>` })));
      await m.sort({ key: `thung-${ks.join('-')}-${lv}`, label: `Xếp thùng theo tổng ${ks.join(' và ')}`, gap: 9, bins: ks.map((k, i) => ({ id: String(k), html: `<span style="font-size:76px">${k}</span>`, build: cart(['#ff7a6b', '#6cb8ff'][i]) })), items, ask: L.box, show: it => m.say((lv === 3 ? S.box3 : S.box)(...it.v)),
        explain: (it, o) => [S.cart(+o.id), lv === 3 ? L.box3x : S.on(...it.v)], brief: it => (lv === 3 ? [S.sum(it.v[0], it.v[1]), S.sum(it.v[0] + it.v[1], it.v[2])] : [S.sum(...it.v)]), after: L.boxOk });
    }

    // ---- 6. chở ra Quảng Trường, đặt dâu lên bánh
    [voi, khi, ...tower].forEach(r => r.remove()); const kx = Q.x, kz = Q.z + .2; m.prop(cakeBody, kx, 0, kz, { sr: 2.6 }); let [c, d] = pick(D.cake.filter(v => lv > 1 || v[0] !== A || v[1] !== O)); const total = lv === 1 ? c + d : lv === 2 ? 10 : 12, need = lv === 1 ? total : lv === 2 ? d : 12 - c - d;
    const low = lv === 1 ? c : lv === 2 ? 6 : c, up = lv === 1 ? d : lv === 2 ? 4 : d, have = lv === 1 ? 0 : lv === 2 ? c : c + d, holes = [...Array.from({ length: low }, (_, i) => spot(0, i, low)), ...Array.from({ length: up }, (_, i) => spot(1, i, up))];
    const put = (h, s = .62) => m.prop(p => straw(p, s), kx + h[0], h[1], kz + h[2], { shadow: false }); holes.slice(0, have).forEach(h => put(h)); const rims = lv < 3 ? holes.slice(have).map(h => m.prop(p => { p.disc(0, 0, .34, '#ff9fb8', .06, { seg: 12 }); p.ring(0, .06, 0, .34, .06, '#c94f75', { rx: PI / 2, seg: 12 }); }, kx + h[0], h[1] - .1, kz + h[2], { shadow: false })) : [];
    m.carry({ build: crate }); await m.go('plaza', { say: L.go, icon: '🎂' }); m.carry(null); m.prop(crate, kx - 4.6, 0, kz - 1);
    await scene({ x: kx, z: kz, y: 1.8, dist: 12, pitch: .45 }, () => m.say(L.cake, 'khach'));
    const cAsk = lv === 1 ? [S.c1(c), S.c1b(d), L.c1c] : lv === 2 ? [S.c2(c), L.c2b] : [S.c3(c), S.c3b(d), L.c3c];
    await m.count({ key: `banh-${c}-${d}-${lv}`, label: lv === 1 ? `Dâu cho hai tầng: ${c} + ${d}` : lv === 2 ? `${c} + mấy = 10` : `${c} + ${d} + mấy = 12`, at: 'plaza', n: need, spread: Math.min(12, need + 4), item: { icon: '🍓', build: p => straw(p, 1.15) }, ask: () => m.say(cAsk, 'khach'),
      explain: g => [S.got(g, 'dâu'), lv === 1 ? (g > need ? L.c1more : L.few) : lv === 2 ? (g > need ? L.c2more : L.c2few) : g > need ? L.c3more : L.c3few, ...(lv === 1 ? [S.on(c, d)] : lv === 2 ? [S.upto(c, 10)] : [S.sum(c, d), S.upto(c + d, 12)])],
      brief: () => (lv === 1 ? [S.sum(c, d)] : lv === 2 ? [S.sum(c, d)] : [S.sum(c, d), S.sum(c + d, need)]), after: lv === 1 ? S.why(c, d) : lv === 2 ? S.why(c, d) : S.why(c + d, need) });

    // ---- tiệc bất ngờ
    rims.forEach(r => r.remove()); const pals = [guest(LOOK.voi, kx - 7.2, kz + 1.6), guest(LOOK.khi, kx + 4.6, kz + 1)], mice = [0, 1, 2].map(i => m.prop(p => mouse(p, COAT[i]), kx + 6.4 + i * 1.5, 0, kz + 1.8)); if (giver) { giver.to = null; giver.x = kx - 12; giver.z = kz + 8; }
    m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 7.5, 0, 0, .14, 6.2, '#fffaf0', { seg: 7 }); for (let i = 0; i < 15; i++) { const u = i / 14 * 2 - 1; p.cone(u * 7.3, 6 - (1 - u * u) * 1.1, 0, .4, .8, ['#ff5f5f', '#ffd23f', '#57bf62', '#5fb8f3'][i % 4], { seg: 3, rx: PI, flat: 1 }); } }, kx, 0, kz - 1.7, { shadow: false });
    await scene({ x: kx, z: kz + 1.5, y: 2.4, dist: 17, pitch: .36 }, async () => {
      m.walk(kx + 1.2, kz + 6).catch(() => { }); const left = holes.slice(have); while (left.length < need) { const i = left.length, t = i * 2 * PI / need; left.push([Math.sin(t) * .5, 2.86, Math.cos(t) * .5]); }
      for (const h of left) { const s = put(h); s.g.position.y += 3; const y = h[1]; s.y0 = y + 3; await s.move(s.x, y, s.z, 300); G.sfx('pop'); }
      m.prop(p => { p.cyl(0, 0, 0, .13, .9, '#6cb8ff', { seg: 8 }); p.part(0, 1.12, 0, q => { q.ball(0, 0, 0, .2, '#ffb52e', { seg: 8, sy: 1.6 }); q.ball(0, -.04, .08, .11, '#fff3b0', { seg: 6, sy: 1.5 }); }, (g, t) => { g.scale.set(1, 1 + Math.sin(t * 9) * .15, 1); }); }, kx, 2.86, kz, { shadow: false }); G.sfx('star');
      await m.say(L.cakeOk, 'khach'); if (giver) await m.npcTo('nmarket', kx - 3.4, kz + 4, 6); pals.forEach(p => { p.anim = 'cheer'; }); if (giver) giver.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4);
      await Promise.all([m.say(L.bday, 'khach'), ...mice.map((r, i) => r.move(r.x, 0, r.z, 1200, 1.2 + i * .3))]); if (giver) giver.anim = 'idle'; await m.say(L.wow);
    });
    m.freeze(true); m.shot({ x: kx, z: kz + 1.5, y: 2.4, yaw: 0, dist: 17, pitch: .36 });
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.forEach(x => o.add(x)), full = (a, b) => add(S.sum(a, b), S.on(a, b), S.why(a, b));
    for (const n of POOL[1].apple) add(S.a1(n), S.a1b(n)); for (const [a, b] of POOL[2].apple) { add(S.a2(a), S.a2b(b)); full(a, b); } for (const [a, b] of POOL[3].apple) { add(S.a3(a), S.a3b(b), S.a3c(a, b), S.sum(a, a + b), S.why(a, a + b)); }
    for (let n = 0; n < 15; n++) add(S.got(n, 'táo'), S.got(n, 'dâu')); for (let n = 0; n < 9; n++) add(S.got(n, 'chuối'), S.got(n, 'cam'));
    for (const lv of [1, 2]) for (const [a, b] of POOL[lv].two) { add(S.m1(a, b), S.want(a, b), S.pay(a, b)); for (let k = a + b - 2; k <= a + b + 2; k++) if (k > 0) add(S.coin(k)); full(a, b); }
    for (const [a, b] of POOL[3].two) { const t = a + b; add(S.m3(t), S.m3b(a), S.upto(a, t), S.rest(b), S.bill(a, b, t), S.bill(a, b, t + 1), S.bill(a, b + 1, t)); full(a, b); full(a, b + 1); }
    for (const lv of [1, 2]) for (const l of POOL[lv].line) for (const n of l) add(S.num(n), S.less(n), S.least(n)); for (const l of POOL[3].line) l.forEach(v => full(...v));
    for (const s of POOL[2].box) for (const k in s) { add(S.cart(+k)); for (const v of s[k]) { add(S.box(...v)); full(...v); } } for (const s of POOL[3].box) for (const k in s) { add(S.cart(+k)); for (const [a, b, c] of s[k]) add(S.box3(a, b, c), S.sum(a, b), S.sum(a + b, c)); }
    for (const [a, b] of POOL[1].cake) { add(S.c1(a), S.c1b(b)); full(a, b); } for (const [a, b] of POOL[2].cake) { add(S.c2(a), S.upto(a, 10)); full(a, b); } for (const [a, b] of POOL[3].cake) { add(S.c3(a), S.c3b(b), S.sum(a, b), S.upto(a + b, 12), S.sum(a + b, 12 - a - b), S.why(a + b, 12 - a - b)); }
    return [...o];
  };

  C.mission({ id: 'banhang', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Chủ Sạp Tí Hon', icon: '🧺', giver: 'nmarket', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, cô bán hàng cả sáng nên mỏi chân quá.`, 'Hôm nay con làm chủ sạp trái cây giúp cô nhé?'], end: 'Cám ơn chủ sạp tí hon! Đây là sinh nhật vui nhất của cô.', steps, lines });
})();

