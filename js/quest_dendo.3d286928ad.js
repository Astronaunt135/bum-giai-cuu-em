// ===== Nhiệm vụ "Đèn Xanh Đèn Đỏ" (dendo) — dừng lại, đổi luật: theo màu, theo hình, làm ngược, chỉ làm khi "Quái Mây nói" =====
(function () {
  const { pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const two = f => f(-1) + f(1), any = l => G.shuffle([...l])[0], take = (l, n) => G.shuffle([...l]).slice(0, n);

  // ---- đồ chơi: 3 màu x 4 hình, khung 100x100
  const COL = { do: ['#f0453f', 'đỏ.'], vang: ['#ffc928', 'vàng.'], xanh: ['#3f8cff', 'xanh dương.'] };
  const SHP = {
    oto: ['ô tô.', f => `<path d="M24 46L34 24H66L78 46z" fill="${f}" ${L}/><path d="M35 44L40 31H49V44zM55 44V31H63L69 44z" fill="#e6f8ff" ${L}/><path d="M8 72V54q0 -10 12 -10H80q12 0 12 12V72z" fill="${f}" ${L}/><circle cx="29" cy="73" r="11" fill="#55506b" ${L}/><circle cx="71" cy="73" r="11" fill="#55506b" ${L}/><circle cx="29" cy="73" r="4" fill="#fff"/><circle cx="71" cy="73" r="4" fill="#fff"/>`],
    thuyen: ['thuyền.', f => `<path d="M50 62V10" ${L}/><path d="M55 14L88 56H55z" fill="${f}" ${L}/><path d="M45 22L18 56H45z" fill="#fff" ${L}/><path d="M8 63H92L78 86H22z" fill="${f}" ${L}/><path d="M6 94q11 -8 22 0t22 0 22 0 22 0" fill="none" stroke="#5cc8ff" stroke-width="5" stroke-linecap="round"/>`],
    maybay: ['máy bay.', f => `<path d="M14 48L4 22H18L34 42z" fill="${f}" ${L}/><path d="M10 50q2 -14 24 -14H72q20 2 22 16q-2 12 -24 12H34q-22 0 -24 -14z" fill="${f}" ${L}/><path d="M40 54H62L46 86H34z" fill="#fff" ${L}/><path d="M42 36L36 18H46L60 36z" fill="#fff" ${L}/><path d="M76 40q12 2 14 10H76z" fill="#e6f8ff" ${L}/>`],
    bong: ['bóng bay.', f => `<path d="M50 70q-10 12 2 26" fill="none" ${L}/><ellipse cx="50" cy="38" rx="29" ry="33" fill="${f}" ${L}/><path d="M43 76L50 68L57 76z" fill="${f}" ${L}/><path d="M33 34q2 -13 12 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
  };
  const toy = (c, s) => SHP[s][1](COL[c][0]), P3 = h => `<span class="K3-p">${pic(h)}</span>`;
  const at = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  // nhà để xe: mái và tường màu f, bên trong là hình mẫu
  const house = (f, inn) => `<span class="DEN-h"><svg viewBox="0 0 190 160"><path d="M18 58H172V154H18z" fill="${f}" ${L}/><path d="M6 60L95 6L184 60z" fill="${f}" ${L}/><path d="M40 154V66H150V154z" fill="#fffdf6" ${L}/>${inn ? at(52, 66, .86, inn) : `<path d="M42 88H148M42 110H148M42 132H148" stroke="#c9c2da" stroke-width="4"/>`}</svg></span>`;

  // ---- nhân vật, khung 200x240: tay up|down|clap, mat (mở?), mu (đội?), co (màu cờ), nhay, ngoi
  const limb = (d, f) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="16" stroke-linecap="round"/>`;
  const face = (mat, y) => (mat ? two(d => `<circle cx="${100 + d * 21}" cy="${y}" r="10" fill="#fff" ${L}/><circle cx="${100 + d * 20}" cy="${y + 1}" r="5" fill="${K}"/>`) : two(d => `<path d="M${100 + d * 21 - 10} ${y}q10 9 20 0" fill="none" ${L}/>`)) + two(d => `<circle cx="${100 + d * 37}" cy="${y + 17}" r="7" fill="#ff8fa3" opacity=".7"/>`) + `<path d="M88 ${y + 20}q12 14 24 0z" fill="#b8324a" ${L}/>`;
  const HAT = y => `<path d="M76 ${y}V${y - 34}H124V${y}z" fill="#e2403a" ${L}/><path d="M76 ${y - 9}H124" stroke="#ffd23f" stroke-width="10"/><path d="M60 ${y}H140" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M61 ${y}H139" stroke="#e2403a" stroke-width="6" stroke-linecap="round"/>`;
  const arms = (tay, f, y) => tay === 'clap' ? limb(`M58 ${y}Q66 ${y + 34} 94 ${y + 12}`, f) + limb(`M142 ${y}Q134 ${y + 34} 106 ${y + 12}`, f) + `<path d="M100 ${y - 14}v-13M80 ${y - 8}l-9 -10M120 ${y - 8}l9 -10" stroke="#ff9f1f" stroke-width="7" stroke-linecap="round"/>` : two(d => limb(tay === 'up' ? `M${100 + d * 42} ${y}L${100 + d * 78} ${y - 62}` : `M${100 + d * 42} ${y}L${100 + d * 60} ${y + 38}`, f));
  const bear = ({ tay = 'down', mat = true, mu, nhay, ngoi } = {}) => {
    const f = '#c98a55', feet = ngoi ? two(d => limb(`M${100 + d * 22} 196H${100 + d * 48}V216`, f)) : two(d => `<ellipse cx="${100 + d * 22}" cy="222" rx="21" ry="13" fill="${f}" ${L}/>`);
    const b = `<ellipse cx="100" cy="178" rx="45" ry="42" fill="${f}" ${L}/><ellipse cx="100" cy="184" rx="26" ry="27" fill="#f7dcb4"/>${feet}${two(d => `<circle cx="${100 + d * 42}" cy="58" r="18" fill="${f}" ${L}/><circle cx="${100 + d * 42}" cy="58" r="8" fill="#f7dcb4"/>`)}<ellipse cx="100" cy="92" rx="56" ry="50" fill="${f}" ${L}/><ellipse cx="100" cy="108" rx="27" ry="20" fill="#f7dcb4"/>${face(mat, 86)}${arms(tay, f, 160)}${mu ? HAT(48) : ''}`;
    if (nhay) return `<ellipse cx="100" cy="230" rx="46" ry="8" fill="${K}" opacity=".3"/>${at(14, -14, .86, b)}<path d="M70 208v14M100 210v12M130 208v14" stroke="#ff9f1f" stroke-width="7" stroke-linecap="round"/>`;
    if (ngoi) return `<path d="M34 204V112q0 -16 16 -16H150q16 0 16 16V204z" fill="#5cc8ff" ${L}/><rect x="26" y="194" width="148" height="18" rx="8" fill="#2f9be0" ${L}/><path d="M38 214V238M162 214V238" stroke="${K}" stroke-width="10" stroke-linecap="round"/>${at(12, -6, .88, b)}`;
    return b;
  };
  const may = ({ tay = 'down', mat = true, mu, co, f = '#c9b8ff', horn = '#ffc94a' } = {}) => {
    const C = [[100, 84, 46], [56, 118, 36], [144, 118, 36], [70, 156, 36], [130, 156, 36], [100, 150, 44], [66, 92, 30], [134, 92, 30]], cs = x => C.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" ${x}/>`).join('');
    return two(d => limb(`M${100 + d * 24} 186V218`, f)) + (co ? `<path d="M198 ${tay === 'up' ? 84 : 188}v-86" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M200 ${tay === 'up' ? -4 : 100}h62l-15 24 15 24h-62z" fill="${co}" ${L}/>` : '') + two(d => limb(`M${100 + d * 68} 134L${100 + d * 98} ${tay === 'up' ? 74 : 178}`, f)) + two(d => `<path d="M${100 + d * 48} 66L${100 + d * 56} 18L${100 + d * 18} 48z" fill="${horn}" ${L}/>`) + cs(`fill="${f}" stroke="${K}" stroke-width="8"`) + cs(`fill="${f}"`) + `<ellipse cx="82" cy="58" rx="16" ry="8" fill="#fff" opacity=".55" transform="rotate(-24 82 58)"/>` + face(mat, 104) + (mu ? HAT(44) : '');
  };
  const fig = (h, w = 200) => `<svg viewBox="0 -14 ${w} 256">${h}</svg>`;

  // ---- bảng luật, đèn, trời
  const SIGN = {
    mau: Object.values(COL).map(([f], i) => `<path d="M${36 + i * 54} 22q24 30 24 46a24 24 0 0 1 -48 0q0 -16 24 -46z" fill="${f}" ${L}/>`).join(''),
    hinh: at(-2, 8, .92, SHP.oto[1]('#fff')) + at(98, 6, .88, SHP.thuyen[1]('#fff')),
    co: at(4, 44, .36, SHP.oto[1]('#fff')) + at(40, 22, .6, SHP.oto[1]('#fff')) + at(94, 0, .94, SHP.oto[1]('#fff')),
  };
  const sign = k => `<svg viewBox="0 0 184 104">${SIGN[k]}</svg>`;
  const LAMP = ['do', 'vang', 'xanh'], LIT = { do: '#ff3b30', vang: '#ffc928', xanh: '#35d04f' };
  const lights = on => `<svg class="DEN-l" viewBox="0 0 260 100"><rect x="4" y="4" width="252" height="92" rx="34" fill="#4a4660" ${L}/>${LAMP.map((k, i) => `<circle cx="${52 + i * 78}" cy="50" r="33" fill="${on === k ? LIT[k] : '#6d6884'}" ${L}/>${on === k ? `<path d="M${36 + i * 78} 42q4 -12 15 -14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` : ''}`).join('')}</svg>`;
  const duck = `<ellipse cx="0" cy="0" rx="20" ry="14" fill="#ffd23f" ${L}/><circle cx="15" cy="-18" r="12" fill="#ffd23f" ${L}/><path d="M26 -19l12 4 -12 5z" fill="#ff8a1f" ${L}/><circle cx="17" cy="-21" r="2.5" fill="${K}"/><path d="M-6 13v9M6 13v9" stroke="#ff8a1f" stroke-width="5" stroke-linecap="round"/>`;
  const SKY = {
    nang: `<circle cx="50" cy="50" r="24" fill="#ffd23f" ${L}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M50 16V6" transform="rotate(${a} 50 50)" stroke="#ff9f1f" stroke-width="8" stroke-linecap="round"/>`).join('')}`,
    mua: `<path d="M24 58a18 18 0 0 1 2 -35a26 24 0 0 1 48 -2a19 19 0 0 1 2 37z" fill="#a9b8d0" ${L}/><path d="M28 70l-5 14M50 70l-5 20M72 70l-5 14" stroke="#2f8fe0" stroke-width="7" stroke-linecap="round"/>`,
    cho: `<path d="M22 24Q4 30 10 62q12 6 18 -12zM78 24q18 6 12 38q-12 6 -18 -12z" fill="#8a5a3b" ${L}/><ellipse cx="50" cy="50" rx="31" ry="33" fill="#e6b06b" ${L}/><ellipse cx="50" cy="65" rx="17" ry="13" fill="#fff3dc"/><circle cx="38" cy="44" r="5" fill="${K}"/><circle cx="62" cy="44" r="5" fill="${K}"/><ellipse cx="50" cy="58" rx="7" ry="5" fill="${K}"/><path d="M45 70h10v9q-5 7 -10 0z" fill="#ff6f86" ${L}/>`,
    meo: `<path d="M20 48L18 12L42 26zM80 48L82 12L58 26z" fill="#ff9f3f" ${L}/><ellipse cx="50" cy="54" rx="34" ry="30" fill="#ffb95c" ${L}/><circle cx="37" cy="50" r="5" fill="${K}"/><circle cx="63" cy="50" r="5" fill="${K}"/><path d="M46 60h8l-4 5zM50 65q-6 8 -11 2M50 65q6 8 11 2" fill="#ff6f86" ${L}/><path d="M24 60L4 56M24 67L6 72M76 60l20 -4M76 67l18 5" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,
    vui: `<circle cx="50" cy="50" r="38" fill="#ffd23f" ${L}/><circle cx="36" cy="42" r="5" fill="${K}"/><circle cx="64" cy="42" r="5" fill="${K}"/><path d="M28 56q22 32 44 0z" fill="#b8324a" ${L}/>`,
    buon: `<circle cx="50" cy="50" r="38" fill="#8fb8ff" ${L}/><path d="M26 34l14 -6M74 34l-14 -6" ${L}/><circle cx="36" cy="44" r="5" fill="${K}"/><circle cx="64" cy="44" r="5" fill="${K}"/><path d="M34 72q16 -18 32 0" fill="none" ${L}/><path d="M70 52q9 12 0 16q-9 -4 0 -16z" fill="#fff" ${L}/>`,
    ngu: `<circle cx="46" cy="54" r="36" fill="#d9c8ff" ${L}/><path d="M24 50q7 7 14 0M54 50q7 7 14 0M40 70h12" fill="none" ${L}/><text x="72" y="26" font-size="30" font-weight="900" fill="#5c4bd0">Z</text>`,
    ngay: `<rect x="6" y="6" width="88" height="88" rx="14" fill="#9fe0ff" ${L}/><circle cx="50" cy="42" r="20" fill="#ffd23f" ${L}/><path d="M8 78q40 -18 84 0v2q0 12 -12 12H20q-12 0 -12 -12z" fill="#7ed957"/>`,
    dem: `<rect x="6" y="6" width="88" height="88" rx="14" fill="#2f2f78" ${L}/><path d="M58 20a24 24 0 1 0 18 38a21 21 0 0 1 -18 -38z" fill="#ffe680" ${L}/><circle cx="24" cy="28" r="3.5" fill="#fff"/><circle cx="76" cy="28" r="3.500" fill="#fff"/><circle cx="22" cy="74" r="3" fill="#fff"/>`,
    vong: `<rect x="6" y="6" width="88" height="88" rx="14" fill="#e8f7ff" ${L}/>${['#f0453f', '#ffc928', '#35c04f', '#3f8cff'].map((f, i) => `<path d="M${17 + i * 8} 78a${33 - i * 8} ${40 - i * 8} 0 0 1 ${66 - i * 16} 0" fill="none" stroke="${f}" stroke-width="8"/>`).join('')}`,
    len: `<path d="M50 6L88 46H66V94H34V46H12z" fill="#7ed957" ${L}/>`, xuong: `<path d="M50 94L12 54H34V6H66V54H88z" fill="#ff8a5c" ${L}/>`, ngang: `<path d="M94 50L54 88V66H6V34H54V12z" fill="#c9b8ff" ${L}/>`,
  };

  // ---- câu đọc
  const P = {
    den: 'Đèn xanh thì chạm Đi. Đèn đỏ thì chạm Dừng.', go: 'Đèn xanh thì xe được đi.', stop: 'Đèn đỏ thì xe phải dừng.', slow: 'Đèn vàng là đi chậm, chuẩn bị dừng.', bat: 'Con bật đèn nào cho xe?', safe: 'Xe đứng yên, ai cũng qua đường an toàn.', run: 'Đường trống rồi, xe chạy bon bon!',
    home: 'Con đưa từng món về đúng nhà nhé.', mau: 'Bây giờ mình xếp theo màu.', hinh: 'Bây giờ mình xếp theo hình.', change: 'Đổi luật rồi!', isC: 'Món này màu', isS: 'Món này là', binC: 'Nhà con chọn màu', onlyS: 'Nhà đó giống hình, nhưng khác màu.', onlyC: 'Nhà đó giống màu, nhưng khác hình.', sw: 'Con đổi luật nhanh quá!',
    tap: 'Con chạm hết các món màu', seek: 'Mình đang tìm', seekC: 'Mình đang tìm màu', not: 'Con chạm hết, nhưng đừng chạm màu', all: 'Con chạm hết các', but: 'Nhưng đừng chạm màu', dont: 'Màu này thì con đừng chạm nhé.', found: 'Con tìm đủ rồi!',
    opp: 'Hôm nay chơi trò làm ngược nhé!', same: 'Hình này giống hệt rồi. Mình cần hình ngược lại.', third: 'Hình này chưa phải là ngược lại.', oppGood: 'Làm ngược khó thế mà con làm được!',
    g2: 'Gấu phải làm ngược với Quái Mây.', btn: 'Con chạm nút để đổi cho Gấu nhé.', flag: 'Con nhìn lá cờ trước nhé.', fSame: 'Cờ xanh dương thì làm giống.', fOpp: 'Cờ đỏ thì làm ngược.', qm: 'Quái Mây', bearDo: 'Gấu phải', gOk: 'Gấu làm đúng luật rồi!',
    v1: 'Thẻ có viền tím thì xếp theo hình.', v0: 'Thẻ không có viền tím thì xếp theo màu.', x1: 'Thẻ này có viền tím, nên xếp theo hình.', x0: 'Thẻ này không có viền tím, nên xếp theo màu.',
    luat: 'Ba món này ở chung một nhà. Chúng giống nhau ở điểm nào?', luat2: 'Giống màu, giống hình, hay giống cỡ?', nmau: 'Màu của chúng khác nhau.', nhinh: 'Hình của chúng khác nhau.', nco: 'Có món to, có món nhỏ.', ymau: 'Chúng cùng một màu.', yhinh: 'Chúng cùng một hình.', yco: 'Chúng to bằng nhau.',
    say1: 'Nghe Quái Mây nói thì mình mới làm.', say2: 'Không có Quái Mây nói thì đứng im.', gio: 'Lần này có Quái Gió trêu mình. Con đừng làm theo nhé.', may: 'Quái Mây nói:', gioN: 'Quái Gió nói:', noMay: 'Con không nghe Quái Mây nói. Vậy mình đứng im.', isGio: 'Đó là Quái Gió. Mình đứng im.', yesMay: 'Có Quái Mây nói. Vậy mình làm theo.', other: 'Quái Mây bảo làm việc khác.', ears: 'Tai con thính thật!',
  };
  const BAT = [
    { id: 'vit', ok: 'do', q: 'Đàn vịt muốn qua đường.' }, { id: 'gau', ok: 'do', q: 'Bạn Gấu muốn qua đường.' }, { id: 'trong', ok: 'xanh', q: 'Không có ai qua đường. Ô tô muốn đi tiếp.' },
  ];
  const TRO = {
    troi: { a: 'nang', b: 'mua', q: ['Thấy mưa thì chạm nắng.', 'Thấy nắng thì chạm mưa.'], xa: 'Đây là nắng. Làm ngược thì chạm mưa.', xb: 'Đây là mưa. Làm ngược thì chạm nắng.' },
    thu: { a: 'cho', b: 'meo', q: ['Thấy chó thì chạm mèo.', 'Thấy mèo thì chạm chó.'], xa: 'Đây là chó. Làm ngược thì chạm mèo.', xb: 'Đây là mèo. Làm ngược thì chạm chó.' },
  };
  const TRAI = [
    { p: ['vui', 'buon', 'ngu'], q: 'Mặt này đang vui. Mặt nào ngược lại?', a: 'Vui ngược với buồn.' }, { p: ['ngay', 'dem', 'vong'], q: 'Đây là ban ngày. Hình nào ngược lại?', a: 'Ban ngày ngược với ban đêm.' }, { p: ['len', 'xuong', 'ngang'], q: 'Mũi tên này chỉ lên. Mũi tên nào ngược lại?', a: 'Lên ngược với xuống.' },
  ];
  const FEAT = { tay: ['🙌', 'giơ tay lên.', 'bỏ tay xuống.'], mat: ['👀', 'mở mắt ra.', 'nhắm mắt lại.'], mu: ['🎩', 'đội mũ.', 'bỏ mũ ra.'] };
  const ACT = { votay: ['vỗ tay!', { tay: 'clap' }], nhay: ['nhảy lên!', { tay: 'up', nhay: 1 }], gio: ['giơ tay!', { tay: 'up' }], ngoi: ['ngồi xuống!', { ngoi: 1 }] };

  const CSS = `
.DEN-h{width:200px;height:162px;display:block}.DEN-h svg,.DEN-f svg,.DEN-sg svg,.DEN-rd svg,.DEN-box svg{width:100%;height:100%;overflow:visible;display:block}
.q_dendo3 .K3-card.Q-bin.DEN-pic .K3-p{width:128px;height:128px}
.q_dendo3 .Q-item .K3-p{width:150px;height:150px}
.DEN-l{width:270px;height:104px;display:block}
.q_dendo3 .Q-item.DEN-v{border:16px solid #a03cf0;box-shadow:0 0 0 5px ${K},0 14px 0 ${K}}
.DEN-rule{display:flex;align-items:center;gap:14px}
.DEN-f{width:176px;height:222px;flex:none}
.DEN-sg{width:270px;height:150px;padding:14px;box-sizing:border-box;background:#fffaf0;border:7px solid ${K};border-radius:26px;box-shadow:0 8px 0 ${K}}
.DEN-sg.flip{animation:DEN-flip .6s}
@keyframes DEN-flip{0%{transform:rotateY(180deg) scale(1.2)}100%{transform:none}}
.DEN-leg{display:flex;flex-direction:column;gap:12px}
.DEN-leg div{display:flex;align-items:center;gap:14px;background:#fffaf0;border:5px solid ${K};border-radius:22px;padding:8px 16px;height:94px;box-sizing:border-box}
.DEN-leg i{width:62px;height:62px;border-radius:16px;background:#fff;border:5px solid ${K};box-sizing:border-box}.DEN-leg i.v{border:11px solid #a03cf0}
.DEN-leg b{font-size:42px}.DEN-leg svg{width:138px;height:76px}
.DEN-rd{width:620px;height:232px;border:6px solid ${K};border-radius:28px;overflow:hidden;box-sizing:border-box;background:#8fd86f}
.DEN-rd g.mv{transition:transform .9s ease-in-out}
.DEN-bat{display:flex;gap:22px;align-items:center;margin-right:110px}
.DEN-bat .DEN-rd{width:530px;height:404px}
.DEN-pole{background:#4a4660;border:6px solid ${K};border-radius:50px;padding:14px;display:flex;flex-direction:column;gap:12px}
.DEN-b{width:112px;height:112px;border-radius:50%;border:6px solid ${K};padding:0;opacity:.42}
.DEN-b.on{opacity:1!important;box-shadow:0 0 0 7px #fff,0 0 34px 12px var(--c)}
.DEN-gr{display:grid;grid-template-columns:repeat(4,154px);gap:26px}
.DEN-box{width:154px;height:160px;border-radius:26px;background:#fffaf0;border:6px solid ${K};padding:12px;box-sizing:border-box;box-shadow:0 7px 0 ${K}}
.DEN-two{display:flex;gap:54px;align-items:flex-end}.DEN-two .DEN-f{width:250px;height:320px}
.DEN-two .DEN-f.co{width:330px}
.DEN-ct{display:flex;gap:24px}.DEN-ct button{width:116px;height:104px;font-size:62px;line-height:1;border-radius:28px;background:#ffe9a8;border:6px solid ${K};box-shadow:0 7px 0 ${K};padding:0}
.q_dendo3 .K3-card.DEN-act svg{width:150px;height:160px}.DEN-act .Q-got{display:none!important}
.q_dendo3 .K3-card.Q-bin.DEN-act{padding-bottom:6px;gap:0}
.DEN-big{width:240px;height:240px}.DEN-big svg{width:100%;height:100%}
.DEN-ups{transform:rotate(180deg)}
.DEN-in{display:flex;align-items:flex-end;gap:16px;height:262px;padding:86px 44px 14px;box-sizing:border-box;position:relative}
.DEN-in>svg.bg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.DEN-in span svg{width:100%;height:100%;display:block}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#b8e8ff"/><g fill="#fff" opacity=".8"><ellipse cx="330" cy="120" rx="90" ry="28"/><ellipse cx="900" cy="90" rx="110" ry="30"/><ellipse cx="960" cy="70" rx="56" ry="30"/></g>${[[0, 250, 170, '#ffc2b0'], [170, 330, 150, '#ffe19a'], [320, 280, 180, '#c7e8b4'], [500, 350, 150, '#d9ccff'], [650, 270, 170, '#ffd0e0'], [820, 330, 160, '#bfe0ff'], [980, 260, 150, '#ffe19a'], [1130, 320, 150, '#ffc2b0']].map(([x, y, w, f]) => `<path d="M${x} ${y}h${w}v400h-${w}z" fill="${f}"/>${[0, 1, 2].map(r => [0, 1, 2].map(k => `<rect x="${x + 18 + k * (w - 36) / 3}" y="${y + 26 + r * 84}" width="${(w - 66) / 3}" height="46" rx="6" fill="#fff" opacity=".6"/>`).join('')).join('')}`).join('')}<path d="M0 560h1280v50H0z" fill="#e8dcc8"/><path d="M0 604h1280v196H0z" fill="#8a879c"/><path d="M0 604h1280" stroke="${K}" stroke-width="5" opacity=".5"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${20 + i * 150}" y="696" width="84" height="13" rx="6" fill="#fff" opacity=".8"/>`).join('')}</svg>`;
  const road = (w, h, y, rh, cx, inn) => `<svg viewBox="0 0 ${w} ${h}"><path d="M0 ${y}h${w}v${rh}h-${w}z" fill="#8a879c" stroke="${K}" stroke-width="4"/><path d="M12 ${y + rh / 2}h${w}" stroke="#ffd23f" stroke-width="7" stroke-dasharray="34 26"/>${cx.map(x => `<rect x="${x}" y="${y + 2}" width="84" height="${rh - 4}" fill="#8a879c"/>` + Array.from({ length: Math.floor(rh / 26) }, (_, i) => `<rect x="${x + 6}" y="${y + 9 + i * 26}" width="72" height="14" fill="#fff"/>`).join('')).join('')}${inn}</svg>`;

  function rounds(c, lv) {
    const move = (el, x, y) => { el.style.transform = `translate(${x}px,${y}px)`; };
    // đèn xanh đèn đỏ: xe chạy tới, vịt qua đường
    const denQ = () => {
      const sc = G.el('div', 'DEN-rd', road(620, 232, 62, 112, [118, 320, 522], `<g class="mv ca">${at(0, 66, .98, toy('do', 'oto'))}</g><g class="mv du">${at(0, 0, 1, duck)}</g>`)), ca = sc.querySelector('.ca'), du = sc.querySelector('.du');
      let k = 0, y = 36; const X = [14, 216, 418], duckAt = () => move(du, X[k] + 146, y); move(ca, X[0], 0); duckAt();
      return c.sort({
        key: 'den', label: 'Đèn xanh đi, đèn đỏ dừng', scene: sc,
        bins: [{ id: 'xanh', cls: 'DEN-pic', html: P3(toy('do', 'oto') + '<path d="M4 20h20M2 34h14" stroke="#35c04f" stroke-width="7" stroke-linecap="round"/>') + 'Đi' }, { id: 'do', cls: 'DEN-pic', html: P3(`<path d="M34 6H66L94 34V66L66 94H34L6 66V34z" fill="#f0453f" ${L}/><rect x="24" y="42" width="52" height="17" rx="5" fill="#fff"/>`) + 'Dừng' }],
        items: any([['do', 'xanh', 'do', 'xanh'], ['xanh', 'do', 'xanh', 'do'], ['do', 'xanh', 'xanh', 'do'], ['xanh', 'do', 'do', 'xanh']]).map(b => ({ bin: b, html: lights(b) })), keep: true,
        ask: () => c.say(P.den),
        explain: it => c.say(it.bin === 'do' ? P.stop : P.go),
        placed: async it => {      // xanh: xe chạy tới vạch sau; đỏ: xe đứng yên, vịt qua đường
          if (it.bin === 'xanh') { move(ca, X[++k], 0); await c.nap(950); du.style.transition = 'none'; duckAt(); await c.nap(60); du.style.transition = ''; }
          else { y = 242 - y; duckAt(); await c.nap(950); }
        },
        after: () => c.say(P.stop),
      });
    };
    // tự bật đèn cho hợp với chuyện trên đường
    const batQ = () => {
      const B = any(BAT); let on = null, btns, ca, wk;
      const set = k => { on = k; btns.forEach(b => b.classList.toggle('on', b._k === k)); };
      return c.make({
        key: 'bat-' + B.id, label: `Bật đèn: ${B.q}`,
        build(host, api) {
          const w = G.el('div', 'DEN-bat'), pole = G.el('div', 'DEN-pole');
          btns = LAMP.map(k => { const b = G.el('button', 'DEN-b'); b._k = k; b.style.background = LIT[k]; b.style.setProperty('--c', LIT[k]); pole.appendChild(b); api.on(b, () => set(k)); return b; });
          const walk = B.id === 'vit' ? at(0, 0, 1.5, duck) + at(-50, 6, .9, duck) + at(-86, 6, .9, duck) : B.id === 'gau' ? at(-66, -96, .56, bear()) : '';
          w.append(pole, G.el('div', 'DEN-rd', road(530, 404, 140, 176, [310], `<g opacity=".9"><circle cx="60" cy="64" r="36" fill="#4fb558" ${L}/><path d="M60 100v24" ${L}/><circle cx="470" cy="360" r="28" fill="#4fb558" ${L}/></g><g class="mv ca">${at(0, 142, 1.7, toy('xanh', 'oto'))}</g><g class="mv wk">${walk}</g>`))); host.appendChild(w);
          ca = w.querySelector('.ca'); wk = w.querySelector('.wk'); move(ca, 110, 0); move(wk, 360, 98);
        },
        ready: () => !!on, check: () => on === B.ok || on, reset: () => set(null), wrong: () => set(B.ok === 'do' ? 'xanh' : 'do'),
        solve: async fast => { set(B.ok); if (!fast) await c.say(B.ok === 'do' ? P.stop : P.go); },
        ask: () => c.say([B.q, P.bat]),
        explain: async r => { await c.say(r === 'vang' ? P.slow : r === 'do' ? P.stop : P.go); await c.say(B.q); },
        after: async () => { if (B.ok === 'do') move(wk, 360, 366); else move(ca, 420, 0); await c.say(B.ok === 'do' ? P.safe : P.run); },
      });
    };
    // chỉ theo màu, 2 hoặc 3 nhà
    const mauQ = n => () => {
      const cs = take(Object.keys(COL), n), ss = take(Object.keys(SHP), 4), sc = rule('mau');
      return c.sort({
        key: 'mau-' + n, label: `Xếp theo màu, ${n} nhà`, scene: sc.el,
        bins: cs.map(k => ({ id: k, html: house(COL[k][0]) })),
        items: ss.map((s, i) => ({ bin: cs[i % n], html: P3(toy(cs[i % n], s)) })),
        ask: () => c.say([P.home, P.mau]),
        explain: async (it, b, api) => { await c.lit(api.el, [P.isC, COL[it.bin][1]]); await c.say([P.binC, COL[b.id][1]]); },
        brief: it => c.say([P.isC, COL[it.bin][1]]),
      });
    };
    // Quái Mây cầm bảng luật
    const rule = k => {
      const el = G.el('div', 'DEN-rule', `<div class="DEN-f">${fig(may({ tay: 'up' }))}</div><div class="DEN-sg">${sign(k)}</div>`), sg = el.lastChild;
      return { el, set: async r => { sg.innerHTML = sign(r); c.retrigger(sg, 'flip'); G.sfx('pop'); await c.nap(350); } };
    };
    const tell = (it, api, r) => c.lit(api.el, r === 'mau' ? [P.isC, COL[it.c][1]] : [P.isS, SHP[it.s][0]]);
    // đổi luật giữa chừng: nhà mẫu luôn giống món theo một luật và khác theo luật kia
    const doiQ = (r1, r2) => () => {
      const [c1, c2] = take(Object.keys(COL), 2), [s1, s2] = take(Object.keys(SHP), 2), sc = rule(r1); let cur = r1, last = null;
      const kinds = [{ c: c1, s: s2 }, { c: c2, s: s1 }], mk = (k, r) => ({ ...k, r, bin: r === 'mau' ? k.c : k.s === s1 ? c1 : c2, html: P3(toy(k.c, k.s)) });
      return c.sort({
        key: `doi-${r1}-${r2}`, label: r1 === 'mau' ? 'Đổi luật: màu rồi hình' : 'Đổi luật: hình rồi màu', scene: sc.el, keep: true,
        bins: [{ id: c1, html: house('#ffd9a0', toy(c1, s1)) }, { id: c2, html: house('#ffd9a0', toy(c2, s2)) }],
        items: [...G.shuffle([...kinds]).map(k => mk(k, r1)), ...G.shuffle([...kinds, any(kinds)]).map(k => mk(k, r2))],
        ask: () => c.say(P.home),
        show: async it => { const again = it === last; last = it; if (it.r !== cur) { cur = it.r; await sc.set(cur); await c.say([P.change, P[cur]]); } else if (again || it.r === r1) await c.say(P[cur]); },
        explain: async (it, b, api) => { await c.say(P[it.r]); await c.say(it.r === 'mau' ? P.onlyS : P.onlyC); await tell(it, api, it.r); },
        brief: (it, b, api) => tell(it, api, it.r),
        after: () => c.say(P.sw),
      });
    };
    // viền tím: theo hình; không viền: theo màu
    const vienQ = () => {
      const cs = G.shuffle(Object.keys(COL)), ss = take(Object.keys(SHP), 3);
      const sc = G.el('div', 'DEN-rule', `<div class="DEN-f">${fig(may({ tay: 'up' }))}</div><div class="DEN-leg"><div><i class="v"></i><b>➜</b>${sign('hinh')}</div><div><i></i><b>➜</b>${sign('mau')}</div></div>`), leg = sc.querySelectorAll('.DEN-leg div');
      const V = any([[1, 0, 1, 1, 0], [0, 1, 0, 0, 1], [1, 0, 0, 1, 0], [0, 1, 1, 0, 1]]);
      return c.sort({
        key: 'vien', label: 'Có viền xếp theo hình, không viền theo màu', scene: sc, keep: true,
        bins: cs.map((k, i) => ({ id: i, html: house('#ffd9a0', toy(k, ss[i])) })),
        items: V.map((v, n) => { const i = n % 3, j = (i + 1 + (n > 2)) % 3; return { v, c: cs[i], s: ss[j], bin: v ? j : i, cls: v ? 'DEN-v' : '', html: P3(toy(cs[i], ss[j])) }; }),
        ask: async () => { await c.lit(leg[0], P.v1); await c.lit(leg[1], P.v0); },
        explain: async (it, b, api) => { await c.lit(leg[it.v ? 0 : 1], it.v ? P.x1 : P.x0); await tell(it, api, it.v ? 'hinh' : 'mau'); },
        brief: (it, b, api) => tell(it, api, it.v ? 'hinh' : 'mau'),
        after: () => c.say(P.sw),
      });
    };
    // chạm hết, có điều cấm
    const timQ = () => {
      const [a, b, d] = G.shuffle(Object.keys(COL)), [s, s2, s3] = G.shuffle(Object.keys(SHP)), S = Object.keys(SHP), box = G.el('div', 'DEN-gr');
      const list = lv === 1 ? [...take(S, 3).map(x => [a, x, 1]), ...take(S, 3).map(x => [b, x]), ...take(S, 2).map(x => [d, x])]
        : lv === 2 ? [...take(S, 3).map(x => [b, x, 1]), ...take(S, 2).map(x => [d, x, 1]), ...take(S, 3).map(x => [a, x])]
          : [[b, s, 1], [d, s, 1], [b, s, 1], [a, s], [a, s], [a, s2], [b, s2], [d, s3]];
      const T = G.shuffle(list).map(([k, x, ok]) => { const el = G.el('button', 'DEN-box', pic(toy(k, x))); box.appendChild(el); return { el, ok: !!ok, k, x }; });
      return c.tap({
        key: 'tim-' + lv, label: ['Tìm hết món cùng màu', 'Chạm hết, trừ một màu', 'Tìm một loại, trừ một màu'][lv - 1], scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)),
        ask: () => c.say(lv === 1 ? [P.tap, COL[a][1]] : lv === 2 ? [P.not, COL[a][1]] : [P.all, SHP[s][0], P.but, COL[a][1]]),
        explain: t => lv === 3 && t.x !== s ? c.lit(t.el, [P.isS, SHP[t.x][0], P.seek, SHP[s][0]]) : c.lit(t.el, [P.isC, COL[t.k][1], ...(lv === 1 ? [P.seekC, COL[a][1]] : [P.dont])]),
        after: () => c.say(P.found),
      });
    };
    // thấy cái này thì chạm cái kia
    const nguocQ = () => {
      const id = any(Object.keys(TRO)), T = TRO[id], { a, b } = T, sc = G.el('div', 'DEN-f DEN-ups', fig(may({ tay: 'up' })));
      return c.sort({
        key: 'nguoc-' + id, label: id === 'troi' ? 'Làm ngược: mưa và nắng' : 'Làm ngược: chó và mèo', scene: sc, keep: true,
        bins: [a, b].map(k => ({ id: k, cls: 'DEN-pic', html: P3(SKY[k]) })),
        items: any([[a, b, b, a, b], [b, a, a, b, a], [a, a, b, a, b], [b, b, a, b, a]]).map(k => ({ k, bin: k === a ? b : a, html: `<svg width="156" height="156" viewBox="0 0 100 100">${SKY[k]}</svg>` })),
        ask: () => c.say([P.opp, ...T.q]),
        explain: (it, x, api) => c.lit(api.el, it.k === a ? T.xa : T.xb),
        after: () => c.say(P.oppGood),
      });
    };
    const traiQ = () => {
      const T = any(TRAI), [me, ok] = T.p;
      return c.choice({
        key: 'trai-' + me, label: T.a, scene: G.el('div', 'DEN-rule', `<div class="DEN-f">${fig(may({ tay: 'up' }))}</div><div class="K3-panel DEN-big">${pic(SKY[me])}</div>`),
        options: T.p.map(k => ({ k, ok: k === ok, cls: 'pic DEN-o', html: P3(SKY[k]) })),
        ask: () => c.say(T.q),
        explain: async (o, el) => { await c.lit(el, o.k === me ? P.same : P.third); await c.say(T.q); },
        brief: () => c.say(T.a), after: () => c.say(T.a),
      });
    };
    // chỉnh Gấu giống hoặc ngược Quái Mây
    const guongQ = () => {
      const F = lv === 3 ? Object.keys(FEAT) : take(Object.keys(FEAT), 2), opp = lv < 3 || Math.random() < .5, flip = () => Math.random() < .5;
      const m = { tay: false, mat: true, mu: false }; F.forEach(f => { m[f] = flip(); });
      const want = { ...m }; F.forEach(f => { want[f] = opp ? !m[f] : m[f]; });
      const init = { ...want }, bad = take(F, 2); bad.forEach(f => { init[f] = !want[f]; });
      let b = { ...init }, bEl, mEl, btn = {};
      const args = o => ({ tay: o.tay ? 'up' : 'down', mat: o.mat, mu: o.mu }), draw = () => { bEl.innerHTML = fig(bear(args(b))); }, word = (f, v) => FEAT[f][v ? 1 : 2];
      return c.make({
        key: `guong-${lv}-${opp ? 'nguoc' : 'giong'}`, label: opp ? 'Gấu làm ngược Quái Mây' : 'Gấu làm giống Quái Mây',
        build(host, api) {
          const t = G.el('div', 'DEN-two'), ct = G.el('div', 'DEN-ct');
          mEl = G.el('div', 'DEN-f' + (lv === 3 ? ' co' : ''), fig(may({ ...args(m), co: lv === 3 && COL[opp ? 'do' : 'xanh'][0] }), lv === 3 ? 264 : 200)); bEl = G.el('div', 'DEN-f'); t.append(mEl, bEl);
          F.forEach(f => { btn[f] = G.el('button', '', FEAT[f][0]); ct.appendChild(btn[f]); api.on(btn[f], () => { b[f] = !b[f]; draw(); }); });
          host.append(t, ct); draw();
        },
        check: () => { const f = F.find(x => b[x] !== want[x]); return f || true; },
        reset: () => { b = { ...init }; draw(); }, wrong: () => { b = { ...want, [F[0]]: !want[F[0]] }; draw(); },
        solve: async fast => { for (const f of F) if (b[f] !== want[f]) { b[f] = want[f]; draw(); if (!fast) { G.sfx('pop'); await c.say([P.bearDo, word(f, want[f])]); } } },
        ask: () => c.say(lv === 3 ? [P.flag, P.fSame, P.fOpp, P.btn] : [P.g2, P.btn]),
        explain: async f => { await c.say(lv < 3 ? P.g2 : opp ? P.fOpp : P.fSame); await c.say([P.qm, word(f, m[f])]); await c.lit(btn[f], [P.bearDo, word(f, want[f])]); },
        brief: () => c.say(lv < 3 ? P.g2 : opp ? P.fOpp : P.fSame),
        after: () => c.say(P.gOk),
      });
    };
    // ba món chung nhà: đoán luật
    const luatQ = () => {
      const d = any(['mau', 'hinh', 'co']), cs = G.shuffle(Object.keys(COL)), ss = take(Object.keys(SHP), 3), z = G.shuffle([78, 112, 158]);
      const inn = [0, 1, 2].map(i => { const w = d === 'co' ? 124 : z[i]; return `<span style="width:${w}px;height:${w}px">${pic(toy(cs[d === 'mau' ? 0 : i], ss[d === 'hinh' ? 0 : i]))}</span>`; }).join('');
      return c.choice({
        key: 'luat-' + d, label: { mau: 'Đoán luật: cùng màu', hinh: 'Đoán luật: cùng hình', co: 'Đoán luật: cùng cỡ' }[d],
        scene: G.el('div', 'DEN-in', `<svg class="bg" viewBox="0 0 480 262" preserveAspectRatio="none"><path d="M20 84H460V258H20z" fill="#fffaf0" ${L}/><path d="M4 86L240 6L476 86z" fill="#ff9f6b" ${L}/></svg>${inn}`),
        options: ['mau', 'hinh', 'co'].map(k => ({ k, ok: k === d, cls: 'DEN-lu', html: `<svg width="168" height="95" viewBox="0 0 184 104">${SIGN[k]}</svg><span>${{ mau: 'màu', hinh: 'hình', co: 'cỡ' }[k]}</span>` })),
        ask: () => c.say([P.luat, P.luat2]),
        explain: (o, el) => c.lit(el, P['n' + o.k]), brief: () => c.say(P['y' + d]), after: () => c.say(P['y' + d]),
      });
    };
    // chỉ làm khi nghe "Quái Mây nói"
    const noiQ = gio => () => {
      const pair = gio ? ['gio', 'ngoi'] : ['votay', 'nhay'], who = gio ? any([['m', 'g', 'm', 'g', ''], ['g', 'm', '', 'm', 'g'], ['m', '', 'g', 'g', 'm']]) : any([['m', '', 'm', 'm', ''], ['m', 'm', '', 'm', ''], ['m', '', '', 'm', 'm']]);
      const acts = any([[0, 1, 1, 0, 1], [1, 0, 0, 1, 0], [0, 0, 1, 1, 0], [1, 1, 0, 0, 1]]), cmd = it => c.say([...(it.w ? [it.w === 'm' ? P.may : P.gioN] : []), ACT[it.a][0]]);
      const sc = G.el('div', 'DEN-rule', `<div class="DEN-f">${fig(may())}</div><div class="DEN-f be">${fig(bear())}</div>${gio ? `<div class="DEN-f">${fig(may({ f: '#8fe3cc', horn: '#ff8fa3' }))}</div>` : ''}`), be = sc.querySelector('.be');
      return c.sort({
        key: gio ? 'noi-gio' : 'noi-may', label: gio ? 'Nghe Quái Mây, không nghe Quái Gió' : 'Chỉ làm khi Quái Mây nói', skill: 'kn.dungdi', scene: sc, keep: true,
        bins: [...pair.map(a => ({ id: a, cls: 'DEN-act', html: fig(bear(ACT[a][1])) + ACT[a][0].slice(0, -1) })), { id: 'im', cls: 'DEN-act', html: fig(bear() + `<circle cx="166" cy="40" r="30" fill="#f0453f" ${L}/><rect x="149" y="33" width="34" height="14" rx="4" fill="#fff"/>`) + 'đứng im' }],
        items: who.map((w, i) => ({ w, a: pair[acts[i]], bin: w === 'm' ? pair[acts[i]] : 'im', html: '<span style="font-size:104px;line-height:1.1">👂</span>' })),
        ask: () => c.say([P.say1, P.say2, ...(gio ? [P.gio] : [])]),
        show: cmd,
        explain: async (it, b) => { await c.say(it.w === 'g' ? P.isGio : !it.w ? P.noMay : b.id === 'im' ? P.yesMay : P.other); await cmd(it); },
        placed: async it => { if (it.bin !== 'im') { be.innerHTML = fig(bear(ACT[it.a][1])); await c.nap(800); be.innerHTML = fig(bear()); } else await c.nap(600); },
        after: () => c.say(P.ears),
      });
    };
    if (lv === 1) return [denQ, mauQ(2), batQ, timQ, mauQ(3)];
    if (lv === 2) return [doiQ('mau', 'hinh'), nguocQ, guongQ, doiQ('hinh', 'mau'), traiQ, timQ];
    return [vienQ, luatQ, noiQ(false), guongQ, timQ, noiQ(true)];
  }

  G.Q.add({
    id: 'dendo', area: 'kn', skill: 'kn.dungdi', trains: ['kn.nghe', 'kn.nho'],
    title: 'Đèn Xanh Đèn Đỏ', icon: '🚦', who: '👮',
    story: (h, s) => `${h} ơi, ${s} ơi! Quái Mây cứ đổi luật làm cả phố rối tung. Giúp chú với!`,
    goals: ['Mình nhìn đèn, nhìn màu rồi mới chạm nhé.', 'Luật sẽ đổi giữa chừng đấy. Con nhìn kỹ nhé.', 'Thử thách khó đây! Con dừng lại, nghĩ rồi mới làm nhé.'],
    end: 'Cả phố hết rối rồi! Con biết dừng lại và đổi luật thật giỏi!', css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...[COL, SHP].flatMap(o => Object.values(o).map(v => v[v.length === 2 && v[0][0] === '#' ? 1 : 0])), ...BAT.map(b => b.q), ...Object.values(TRO).flatMap(t => [...t.q, t.xa, t.xb]), ...TRAI.flatMap(t => [t.q, t.a]), ...Object.values(FEAT).flatMap(f => f.slice(1)), ...Object.values(ACT).map(a => a[0])],
  });
})();


// ===== Nhiệm vụ "Trạm Cân Đo" (do) — dài ngắn, nặng nhẹ, nhiều ít nước; đo bằng khối vuông =====
(function () {
  const K = '#2b2140', N = G.NUM, U = 76;
  const one = a => G.shuffle(a)[0], some = (a, n) => G.shuffle(a).slice(0, n), flip = () => Math.random() < .5;
  const st = (w = 4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`;
  const pc = s => `<span class="K3-p">${s}</span>`;

  // ---------- câu đọc (số lấy trong G.NUM, đọc nối)
  const P = {
    long: 'Chiếc nào dài hơn?', short: 'Chiếc nào ngắn hơn?', stopS: 'Chiếc này dừng lại trước, nên ngắn hơn.', stopL: 'Chiếc này vươn xa hơn, nên dài hơn.', line: 'Con biết vì hai chiếc bắt đầu thẳng hàng nhau.',
    heavy: 'Bên nào nặng hơn?', light: 'Bên nào nhẹ hơn?', down: 'Bên này nặng nên trĩu xuống.', up: 'Bên này nhẹ nên được nâng lên.', isH: 'nặng hơn.', isL: 'nhẹ hơn.',
    stick: 'Con so với cây gậy của bác Gấu. Ngắn hơn hay dài hơn?', sLong: 'Nó vượt qua vạch cuối gậy, nên dài hơn.', sShort: 'Nó chưa tới vạch cuối gậy, nên ngắn hơn.', bShort: 'Ngắn hơn', bLong: 'Dài hơn', stickEnd: 'Con đặt thẳng hàng rồi mới so. Giỏi quá!',
    most: 'Ba cốc giống nhau. Cốc nào nhiều nước nhất?', least: 'Ba cốc giống nhau. Cốc nào ít nước nhất?', hi: 'Vẫn có cốc nước cao hơn cốc này.', lo: 'Vẫn có cốc nước thấp hơn cốc này.', okMost: 'Nước cao nhất, nên nhiều nhất.', okLeast: 'Nước thấp nhất, nên ít nhất.',
    pour: 'Con rót nước cho bằng cốc của bác Gấu nhé.', pLess: 'Cốc của con còn ít nước hơn.', pMore: 'Cốc của con nhiều nước hơn rồi.', pLook: 'Con nhìn hai mặt nước cho ngang nhau nhé.', pOk: 'Hai mặt nước ngang nhau. Nước bằng nhau rồi!',
    meas: 'Con xếp khối vuông để đo nhé. Xếp từ đầu này đến đầu kia.', gap: 'Giữa các khối có chỗ hở. Mình phải đặt sát nhau.', start: 'Khối đầu tiên phải đặt sát đầu bên trái.', few: 'Các khối chưa tới đầu bên kia.', out: 'Có khối thò ra ngoài rồi.', eq: 'dài bằng', cubes: 'khối vuông.', how: 'Vật này dài mấy khối vuông?', chose: 'Con chọn', cnt: 'Mình đếm từng khối nhé.',
    weigh: 'Con đặt khối lên cân cho hai bên thăng bằng nhé.', wLess: 'Bên khối còn nhẹ, nên bị nâng lên.', wMore: 'Bên khối nặng quá, nên trĩu xuống.', wEq: 'nặng bằng', flat: 'Cân này thăng bằng. Hai bên nặng bằng nhau.', rev: 'Con nhìn bên trĩu xuống. Bên đó mới nặng hơn.', know: 'Con biết vì bên đó trĩu xuống.',
    ord: 'Con xếp từ chiếc ngắn nhất đến chiếc dài nhất nhé.', still: 'Vẫn còn một chiếc ngắn hơn chiếc này.', stairs: 'Ngắn, dài hơn, rồi dài nhất. Giống bậc thang!',
    jug: 'Mỗi bình rót ra từng này cốc. Bình nào chứa nhiều nước hơn?', here: 'Bình này có', cups: 'cốc nước.', byCup: 'Nhiều cốc hơn là nhiều nước hơn.',
    top: 'Hộp nào nặng nhất?', low: 'Hộp nào nhẹ nhất?', gH: 'nặng hơn', gL: 'nhẹ hơn', two: 'Con ghép hai cái cân lại mà nghĩ nhé.', gTop: 'nặng nhất.', gLow: 'nhẹ nhất.',
    bad: 'Có hai bảng đo sai. Con tìm cả hai nhé.', fine: 'Bảng này đo đúng. Các khối sát nhau, vừa khít.', wGap: 'Đúng rồi, ở giữa có chỗ hở.', wOff: 'Đúng rồi, khối đầu đặt lệch mất rồi.', wLap: 'Đúng rồi, có khối đè lên nhau.', rule: 'Đo đúng là bắt đầu từ đầu, đặt sát, không đè.',
    big: 'Nặng hơn hay nhẹ hơn quả táo? Con đoán rồi xem cân nhé.', bH: 'Nặng hơn', bL: 'Nhẹ hơn', bigEnd: 'Vật to chưa chắc nặng. Phải cân mới biết!',
    worm: 'Con ghép con sâu dài hơn dây đỏ, nhưng ngắn hơn dây xanh.', wmS: 'Con sâu chưa dài hơn dây đỏ.', wmL: 'Con sâu chưa ngắn hơn dây xanh.', wmSt: 'Con sâu phải bắt đầu thẳng hàng với hai dây.', wmGap: 'Con sâu bị đứt rồi. Mình ghép sát nhau nhé.', wmOk: 'Con sâu ở giữa: dài hơn dây đỏ, ngắn hơn dây xanh.',
    tall: 'Bình nào nhiều nước hơn, hay là bằng nhau? Con nghe số cốc nhé.', tTall: 'Bình cao nhưng hẹp, nên nước dâng cao.', tWide: 'Bình rộng, nên nước dàn ra và thấp xuống.', same: 'Số cốc bằng nhau, nên nước bằng nhau.', wide: 'Bình rộng được rót nhiều cốc hơn, nên nhiều nước hơn.',
    one: 'Một quả cam nặng bằng', cube: 'khối.', twoO: 'Cân đang khoá. Con đặt khối cho bằng hai quả cam nhé.', each: 'Mỗi quả cam cần', twoEq: 'Hai quả cam nặng bằng',
    end: 'Trạm cân đo mở cửa rồi! Con đo và cân giỏi lắm!',
  };
  const LEN = { but: 'Bút chì', ruy: 'Dải ruy băng', sau: 'Con sâu', ca: 'Củ cà rốt' };
  const TH = { dua: ['🍉', 'Quả dưa hấu', 84], dau: ['🍓', 'Quả dâu', 42], meo: ['🐱', 'Con mèo', 84], ga: ['🐥', 'Con gà con', 50], thom: ['🍍', 'Quả dứa', 86], tao: ['🍎', 'Quả táo', 58], cam: ['🍊', 'Quả cam', 58], le: ['🍐', 'Quả lê', 64] };
  const READ = [['thom', 'tao', 'Cân nào cho biết quả dứa nặng hơn quả táo?'], ['dua', 'cam', 'Cân nào cho biết quả dưa hấu nặng hơn quả cam?'], ['tao', 'dau', 'Cân nào cho biết quả táo nặng hơn quả dâu?']];
  const BOX = { do: ['#ff6b6b', 'Hộp đỏ'], xanh: ['#4d9dff', 'Hộp xanh'], vang: ['#ffd23f', 'Hộp vàng'] };

  // ---------- hình
  const emo = (e, s, x = 0) => `<text x="${x}" y="${-s * .1}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const cube = (x, y, s, f = '#ffa94d') => `<g transform="translate(${x} ${y})"><rect x="2" y="2" width="${s - 4}" height="${s - 4}" rx="${s * .12}" fill="${f}" ${st(s > 50 ? 4 : 3)}/><path d="M${s * .2} ${s * .3}V${s * .2}H${s * .5}" stroke="#fff" stroke-width="${s * .07}" fill="none" stroke-linecap="round"/></g>`;
  const cubeS = f => `<svg viewBox="0 0 76 76">${cube(0, 0, 76, f)}</svg>`;
  const seg = head => `<svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="35" fill="#8fdc5a" ${st()}/>${head ? `<circle cx="28" cy="32" r="6" fill="${K}"/><circle cx="50" cy="32" r="6" fill="${K}"/><path d="M26 48q13 12 26 0" fill="none" ${st()} stroke-linecap="round"/>` : '<circle cx="38" cy="38" r="12" fill="#c8f5a0"/>'}</svg>`;
  // vật dài w px, cao 70
  const bar = (k, w, f) => {
    let s;
    if (k === 'but') s = `<path d="M${w - 46} 12L${w - 3} 35L${w - 46} 58z" fill="#ffe0b8" ${st()}/><path d="M${w - 18} 27L${w - 3} 35L${w - 18} 43z" fill="${K}"/><rect x="26" y="12" width="${w - 72}" height="46" fill="${f || '#4d9dff'}" ${st()}/><path d="M28 35H${w - 48}" stroke="#fff" stroke-width="6" opacity=".6"/><rect x="2" y="12" width="26" height="46" rx="8" fill="#ff9fc4" ${st()}/>`;
    else if (k === 'ruy') s = `<path d="M2 12H${w - 3}L${w - 24} 35L${w - 3} 58H2z" fill="${f || '#ff7aa8'}" ${st()}/><path d="M14 23H${w - 34}M14 47H${w - 34}" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;
    else if (k === 'sau') { const m = Math.max(3, Math.round(w / 44)), d = (w - 58) / (m - 1); s = Array.from({ length: m }, (_, i) => `<circle cx="${29 + i * d}" cy="35" r="27" fill="${f || (i % 2 ? '#b8ec7a' : '#7ed957')}" ${st()}/>`).join('') + `<circle cx="${w - 38}" cy="29" r="5" fill="${K}"/><circle cx="${w - 20}" cy="29" r="5" fill="${K}"/><path d="M${w - 40} 43q11 9 22 0" fill="none" ${st()}/>`; }
    else if (k === 'ca') s = `<path d="M44 34C20 4 8 12 4 20C16 24 4 32 3 36C14 38 6 48 8 54C22 58 34 46 44 36z" fill="#58c43a" ${st()}/><path d="M42 12C60 4 ${w * .6} 14 ${w - 3} 35C${w * .6} 56 60 66 42 58C34 46 34 24 42 12z" fill="#ff8f3f" ${st()}/><path d="M${w * .4} 18v12M${w * .55} 54V42M${w * .7} 26v8" ${st()} opacity=".5"/>`;
    else s = `<rect x="2" y="22" width="${w - 4}" height="26" rx="13" fill="${f}" ${st()}/><path d="M16 35H${w - 16}" stroke="#fff" stroke-width="5" stroke-dasharray="10 9" opacity=".7"/>`;
    return `<svg class="DO-bar" width="${w}" height="70" viewBox="0 0 ${w} 70">${s}</svg>`;
  };
  // cốc, bình trong: rộng w, cao h, nước cao v; m = vạch chia
  const glass = (w, h, v, m = 0) => `<svg width="${w + 12}" height="${h + 12}" viewBox="-6 -6 ${w + 12} ${h + 12}"><path d="M0 0V${h - 12}q0 12 12 12H${w - 12}q12 0 12 -12V0" fill="#fff" fill-opacity=".85"/><g class="DO-w" style="transform:scaleY(${v / h})"><rect x="3" y="0" width="${w - 6}" height="${h - 3}" rx="8" fill="#4db8ff"/><rect x="3" y="0" width="${w - 6}" height="7" fill="#b5e4ff"/></g>${Array.from({ length: m }, (_, i) => `<path d="M0 ${h - (i + 1) * h / (m + 1)}h20" ${st(3)}/>`).join('')}<path d="M0 0V${h - 12}q0 12 12 12H${w - 12}q12 0 12 -12V0" fill="none" ${st(6)} stroke-linecap="round"/></svg>`;
  const cup = `<svg width="42" height="48" viewBox="0 0 42 48"><path d="M4 4h34l-5 40H9z" fill="#fff" ${st()}/><path d="M7 14h28l-4 27H11z" fill="#4db8ff"/></svg>`;
  const jug = f => `<svg viewBox="0 0 120 120"><path d="M88 34q28 2 24 30t-28 26" fill="none" stroke="${K}" stroke-width="16"/><path d="M88 34q28 2 24 30t-28 26" fill="none" stroke="${f}" stroke-width="8"/><path d="M20 12H84L98 6L90 34V100q0 14-14 14H30q-14 0-14-14z" fill="${f}" ${st(5)}/><path d="M32 34v54" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/></svg>`;
  const gift = (f, s = 78) => `<g transform="translate(${-s / 2} ${-s})"><rect x="2" y="16" width="${s - 4}" height="${s - 18}" rx="7" fill="${f}" ${st()}/><rect x="${s / 2 - 8}" y="16" width="16" height="${s - 18}" fill="#fff" ${st(3)}/><path d="M${s / 2} 16q-26-22-24 0zM${s / 2} 16q26-22 24 0z" fill="#fff" ${st(3)}/></g>`;
  const thing = k => emo(TH[k][0], TH[k][2]);
  const pile = n => Array.from({ length: n }, (_, i) => { const r = Math.floor(i / 4), c = Math.min(4, n - r * 4); return cube((i % 4 - c / 2) * 34, -34 * (r + 1), 34); }).join('');

  // cân đĩa: a > 0 là bên phải trĩu xuống
  const at = (s, a) => { const r = a * Math.PI / 180; return `translate(${280 + s * 190 * Math.cos(r)}px,${66 + s * 190 * Math.sin(r)}px)`; };
  const bal = (a, L, R) => `<svg class="DO-bal" viewBox="0 0 560 320"><path d="M190 312q0-26 60-28h60q60 2 60 28z" fill="#8a6fd1" ${st(5)}/><rect x="268" y="62" width="24" height="226" fill="#b39df0" ${st(5)}/><g class="b" style="transform:rotate(${a}deg)"><rect x="78" y="56" width="404" height="20" rx="10" fill="#ffd23f" ${st(5)}/></g><circle cx="280" cy="66" r="19" fill="#ff7a9c" ${st(5)}/>${[-1, 1].map((s, i) => `<g class="s" style="transform:${at(s, a)}"><g class="DO-pan"><path d="M0 0L-76 146M0 0L76 146" ${st()} fill="none"/><g class="c" transform="translate(0 146)">${i ? R : L}</g><path class="p" d="M-88 144H88Q74 178 0 178Q-74 178-88 144z" fill="#9be7ff" ${st(5)}/></g></g>`).join('')}</svg>`;
  const tilt = (el, a) => { el.querySelector('.b').style.transform = `rotate(${a}deg)`; el.querySelectorAll('.s').forEach((g, i) => { g.style.transform = at(i ? 1 : -1, a); }); };
  const load = (el, i, s) => { el.querySelectorAll('.c')[i].innerHTML = s; };
  const pan = (el, i) => el.querySelectorAll('.DO-pan')[i];
  const lean = d => Math.max(-11, Math.min(11, d * 4));

  const ART = {
    feather: '<path d="M-52 -8C-46 -60 0 -104 54 -112C62 -66 24 -18 -32 -14z" fill="#d9f0ff" ' + st() + '/><path d="M-60 0L34 -92M-20 -38l-6-26M4 -60l-4-24M-8 -50l30 4" fill="none" ' + st() + '/>',
    iron: `<path d="M-14 -44a14 14 0 1 1 28 0" fill="none" ${st(7)}/><path d="M-20 -44H20L28 0H-28z" fill="#7d8597" ${st()}/><path d="M-12 -34l-4 24" stroke="#fff" stroke-width="5" opacity=".6"/>`,
  };
  const OBJ = [
    { k: 'bong', a: emo('🎈', 124), n: 'Quả bóng bay', f: 'Quả bóng bay to mà nhẹ, vì chỉ có không khí.' }, { k: 'long', a: ART.feather, n: 'Chiếc lông chim', f: 'Chiếc lông chim dài nhưng rất nhẹ.' }, { k: 'la', a: emo('🍁', 104), n: 'Chiếc lá', f: 'Chiếc lá to nhưng mỏng, nên rất nhẹ.' },
    { k: 'ta', h: 1, a: ART.iron, n: 'Quả tạ sắt', f: 'Quả tạ nhỏ mà nặng, vì làm bằng sắt.' }, { k: 'bua', h: 1, a: emo('🔨', 62), n: 'Cái búa', f: 'Cái búa có đầu sắt nên nặng.' }, { k: 'gach', h: 1, a: emo('🧱', 66), n: 'Viên gạch', f: 'Viên gạch đặc và cứng nên nặng.' },
  ];
  const icon = o => pc(`<svg viewBox="-66 -124 132 132">${o.a}</svg>`);

  const CSS = `
.DO-bar{display:block;flex:none}
.DO-row{display:flex;align-items:center;width:640px;height:124px;background:#fffaf0;border:6px solid ${K};border-radius:28px;padding:0 0 0 34px;box-shadow:0 8px 0 ${K};position:relative}
.DO-row:before{content:"";position:absolute;left:30px;top:8px;bottom:8px;width:6px;background:#e2403a;border-radius:3px}
.DO-bal{overflow:visible}.DO-bal .b{transform-origin:280px 66px}.DO-bal .b,.DO-bal .s{transition:transform .6s cubic-bezier(.3,1.5,.6,1)}
.DO-pan{transform-box:fill-box;transform-origin:center}.K3-root .DO-pan.Q-lit{transform:none}.DO-pan.Q-lit .p{fill:#ffd23f}
.DO-w{transform-box:fill-box;transform-origin:50% 100%;transition:transform .5s}
.q_do3 .DO-long{width:600px;height:118px;padding:0 0 0 24px;align-items:flex-start;box-sizing:border-box}
.q_do3 .DO-long .K3-p{width:auto;height:70px}.q_do3 .Q-got .K3-p{width:52px;height:28px}.q_do3 .Q-got svg{width:100%;height:100%}
.DO-ref{width:600px;height:112px;padding:0 0 0 24px;box-sizing:border-box;display:flex;align-items:center;position:relative;background:#e4d3ff;border:6px solid ${K};border-radius:28px}
.DO-ref:after{content:"";position:absolute;left:321px;top:4px;height:240px;border-left:6px dashed #e2403a;z-index:30;pointer-events:none}
.q_do3 .K3-card.DO-g{width:200px;height:262px}.q_do3 .K3-card.DO-g .K3-p{width:auto;height:auto}
.q_do3 .K3-card.DO-bc{width:228px;min-width:0;height:206px;padding:4px}.q_do3 .K3-card.DO-bc .K3-p{width:214px;height:166px}
.q_do3 .K3-card.DO-rib{width:264px;min-width:0;height:112px;padding:0 10px;align-items:flex-start}
.q_do3 .K3-slots{flex-direction:column;gap:12px}.q_do3 .K3-slot i{justify-content:flex-start;padding:0 10px;box-sizing:border-box}
.DO-two{display:flex;gap:44px;align-items:flex-end;justify-content:center}
.DO-v{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:52px;padding:10px 14px;border-radius:26px;transition:.3s}
.DO-cups{display:flex;gap:4px;height:52px}.DO-cups svg{transition:opacity .3s}
.DO-lay{position:relative;width:${U * 8 + 12}px;padding:14px 0;background:#fffaf0;border:6px solid ${K};border-radius:28px;box-shadow:0 8px 0 ${K}}
.DO-lay .o{margin-left:${U}px;margin-bottom:4px}
.DO-cells{display:flex}.DO-cell{width:${U}px;height:${U}px;box-sizing:border-box;border:3px dashed #cfc4e4;border-radius:12px;flex:none}
.DO-cell.over{background:#fff1a8}.DO-cell .DO-c{margin:-3px}
.DO-c{width:${U}px;height:${U}px;background:none;border:0;padding:0;display:block;border-radius:14px}.DO-c svg{width:100%;height:100%;display:block}
.q_do3 .DO-btn{min-width:0;width:158px;height:112px;flex-direction:row;gap:6px;font-size:60px;padding:0 8px}.DO-btn .DO-c{width:66px;height:66px}
.DO-wr{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.DO-wb{width:344px;height:206px;background:#fffaf0;border:6px solid ${K};border-radius:26px;display:flex;align-items:center;justify-content:center}
.DO-lock{position:absolute;left:50%;top:52px;font-size:52px;transform:translateX(-50%)}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9f0e4"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 0v650" stroke="#b4e4d5" stroke-width="26"/>`).join('')}<path d="M0 0h1280v40H0z" fill="#ffd23f"/>${Array.from({ length: 64 }, (_, i) => `<path d="M${i * 20 + 10} 40v-${i % 5 ? 14 : 26}" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M0 40h1280" stroke="${K}" stroke-width="5"/><path d="M0 650h1280v150H0z" fill="#e0b384"/><path d="M0 650h1280" stroke="#a9743f" stroke-width="10"/>
<g transform="translate(66 150)"><rect width="104" height="390" rx="16" fill="#fff6d8" ${st(5)}/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${30 + i * 30}h${i % 2 ? 24 : 42}" ${st()}/>`).join('')}<text x="66" y="136" font-size="70" text-anchor="middle">🦒</text><text x="66" y="250" font-size="54" text-anchor="middle">🐻</text><text x="70" y="352" font-size="40" text-anchor="middle">🐰</text></g>
<g transform="translate(1108 420)"><rect y="90" width="150" height="16" fill="#a9743f" ${st()}/><rect y="216" width="150" height="16" fill="#a9743f" ${st()}/><text x="40" y="80" font-size="66" text-anchor="middle">📏</text><text x="108" y="80" font-size="58" text-anchor="middle">🧺</text>${cube(10, 168, 46, '#ff9fc4')}${cube(56, 168, 46, '#8fd3ff')}${cube(33, 122, 46, '#ffd23f')}</g></svg>`;

  function rounds(c, lv) {
    const say = (...a) => c.say(a);
    const box = (cls, html) => G.el('div', cls, html);
    // ----- mức 1
    const lenQ = (kind, big) => () => {
      const sc = box('Q-stack'), T = G.shuffle([1, 0]).map(l => { const el = G.el('button', 'DO-row', bar(kind, l ? 540 : one([260, 320]), one(['#4d9dff', '#ff7aa8', '#ffb03b']))); sc.appendChild(el); return { el, l, ok: !!l === big }; });
      const why = big ? P.stopL : P.stopS;
      return c.tap({
        key: (big ? 'dai-' : 'ngan-') + kind, label: `${big ? 'Dài' : 'Ngắn'} hơn: ${LEN[kind].toLowerCase()}`, scene: sc, targets: T, reshuffle: () => sc.appendChild(sc.firstChild),
        ask: () => c.say(big ? P.long : P.short), explain: t => c.lit(t.el, t.l ? P.stopL : P.stopS), brief: () => c.lit(T.find(t => t.ok).el, why), found: t => c.lit(t.el, why), after: () => c.say(P.line),
      });
    };
    const heavyQ = ([a, b], big) => () => {
      const L = flip() ? [a, b] : [b, a], sc = box('Q-stack', bal(0, '', '')), s = sc.firstChild, w = big ? a : b, g = lean(L[1] === a ? 3 : -3); s.style.width = '560px';
      const part = k => pan(s, L.indexOf(k));
      return c.choice({
        key: (big ? 'nang-' : 'nhe-') + a + '-' + b, label: `${big ? 'Nặng' : 'Nhẹ'} hơn: ${TH[a][1].toLowerCase()} hay ${TH[b][1].toLowerCase()}`, scene: sc,
        options: L.map(k => ({ k, ok: k === w, cls: 'pic', html: G.K3.card(TH[k][0]) })),
        ask: async re => { if (!re) { await c.nap(300); L.forEach((k, i) => load(s, i, thing(k))); G.sfx('pop'); await c.nap(350); tilt(s, g); await c.nap(650); } await c.say(big ? P.heavy : P.light); },
        explain: o => c.lit(part(o.k), o.k === a ? P.down : P.up), brief: () => c.lit(part(w), big ? P.down : P.up),
        after: async () => { await c.lit(part(w), [TH[w][1], big ? P.isH : P.isL]); await c.say(big ? P.down : P.up); },
      });
    };
    const stickQ = () => {
      const it = [['but', 440], ['ruy', 180], ['ca', 200], ['sau', 460], ['ruy', 420], ['but', 170]], long = some(it.filter(x => x[1] > 300), 2), short = some(it.filter(x => x[1] < 300), 2);
      return c.sort({
        key: 'so-gay', label: 'So dài ngắn với cây gậy', scene: box('DO-ref', bar('gay', 300, '#a9743f')),
        bins: [{ id: 's', html: pc(bar('gay', 60, '#8fd3ff')) + P.bShort }, { id: 'l', html: pc(bar('gay', 200, '#ff9fc4')) + P.bLong }],
        items: [...long, ...short].map(([k, w]) => ({ bin: w > 300 ? 'l' : 's', cls: 'DO-long', html: pc(bar(k, w)) })),
        ask: () => c.say(P.stick), explain: it => c.say(it.bin === 'l' ? P.sLong : P.sShort), after: () => c.say(P.stickEnd),
      });
    };
    const waterQ = big => () => {
      const V = G.shuffle([30, 80, 140]), w = big ? 140 : 30;
      return c.choice({
        key: big ? 'nuoc-nhieu' : 'nuoc-it', label: big ? 'Cốc nhiều nước nhất' : 'Cốc ít nước nhất', options: V.map(v => ({ v, ok: v === w, cls: 'DO-g', html: pc(glass(110, 180, v)) })),
        ask: () => c.say(big ? P.most : P.least), explain: (o, el) => c.lit(el, big ? P.hi : P.lo), brief: () => c.say(big ? P.okMost : P.okLeast), after: () => c.say(big ? P.okMost : P.okLeast),
      });
    };
    const button = (api, html, fn) => { const b = G.el('button', 'K3-card DO-btn', html); api.row.appendChild(b); return api.on(b, fn); };
    const pourQ = k => () => {
      let v = 0, me, host; const H = 220, set = n => { v = Math.max(0, Math.min(5, n)); me.style.transform = `scaleY(${v / 6})`; };
      return c.make({
        key: 'rot-' + k, label: 'Rót nước cho bằng nhau',
        build(h, api) {
          host = h; h.appendChild(box('DO-two', `<div class="DO-v">${glass(150, H, H * k / 6, 5)}<span>🐻</span></div><div class="DO-v">${glass(150, H, 0, 5)}<span>🧒</span></div>`)); me = h.querySelectorAll('.DO-w')[1];
          button(api, '💧<b>+</b>', () => set(v + 1)); button(api, '💧<b>−</b>', () => set(v - 1));
        },
        ready: () => v > 0, check: () => v === k || (v < k ? 'pLess' : 'pMore'), reset: () => set(0), wrong: () => set(k + 1),
        solve: async fast => { set(fast ? k : 0); while (v < k) { set(v + 1); G.sfx('pop'); await c.nap(450); } },
        ask: () => c.say(P.pour), explain: async r => { await c.say(P[r]); await c.say(P.pLook); }, after: () => c.lit([...host.querySelectorAll('.DO-v')], P.pOk),
      });
    };

    // ----- xếp khối dọc theo vật: ô 0 là ngoài bên trái, ô 1..n là đúng
    const layQ = o => () => {
      const { n } = o; let cells, api;
      const full = i => !!cells[i].firstChild, on = () => cells.map((_, i) => i).filter(full), last = () => Math.max(0, ...on());
      const skin = () => o.worm && on().forEach(i => { cells[i].firstChild.innerHTML = seg(i === last()); });
      const put = i => {
        if (i > 7 || full(i)) return; const b = G.el('button', 'DO-c', o.worm ? seg() : cubeS()); b.setAttribute('aria-label', 'Khối'); cells[i].appendChild(b); skin();
        api.drag(b, { targets: () => cells, drop: t => { if (t && !t.firstChild) t.appendChild(b); else if (!t) b.remove(); skin(); }, tap: () => { b.remove(); skin(); } });
      };
      const reset = () => cells.forEach(e => { e.innerHTML = ''; });
      const check = () => { const s = on(); if (s[0] === 0) return 'start'; if (s.some(i => i > n)) return 'out'; if (s[0] !== 1) return 'start'; if (last() !== s.length) return 'gap'; return s.length === n || 'few'; };
      return c.make({
        key: o.key, label: o.label,
        build(host, a) {
          api = a; const lay = box('DO-lay', o.top), row = box('DO-cells'); cells = Array.from({ length: 8 }, () => row.appendChild(box('DO-cell'))); lay.appendChild(row); host.appendChild(lay);
          const src = G.el('button', 'K3-card DO-btn', `<span class="DO-c">${o.worm ? seg() : cubeS()}</span><b>+</b>`); a.row.appendChild(src);
          a.drag(src, { targets: () => cells, drop: t => { if (t) put(cells.indexOf(t)); }, tap: () => put(last() + 1) });
        },
        ready: () => on().length > 0, check, reset, wrong: () => { reset(); put(1); put(3); },
        solve: async fast => { reset(); for (let i = 1; i <= n; i++) { put(i); if (!fast) { G.sfx('pop'); await c.nap(330); } } },
        ask: () => c.say(o.ask), explain: r => c.say(o.msg[r]), after: () => o.after(cells),
      });
    };
    const count = async (els, k, n) => { for (let i = 0; i < n; i++) await c.lit(els[i], N[i + 1]); await say(LEN[k], P.eq, N[n], P.cubes); };
    const measQ = (k, n) => layQ({ n, key: `do-${k}-${n}`, label: `Đo ${LEN[k].toLowerCase()} dài ${n} khối`, top: `<div class="o">${bar(k, n * U)}</div>`, ask: P.meas, msg: P, after: cells => count(cells.slice(1), k, n) });
    const wormQ = a => layQ({ n: a + 1, worm: 1, key: 'giua-' + a, label: 'Ghép con sâu dài ở giữa hai dây', top: `<div class="o">${bar('day', a * U, '#ff5d5d')}</div><div class="o">${bar('day', (a + 2) * U, '#4d9dff')}</div>`, ask: P.worm, msg: { few: P.wmS, out: P.wmL, gap: P.wmGap, start: P.wmSt }, after: () => c.say(P.wmOk) });
    const readLen = (k, n) => () => {
      const s = 66, sc = box('K3-panel', `<div>${bar(k, n * s)}<div class="DO-cells" style="margin-top:10px">${`<span class="DO-c" style="width:${s}px;height:${s}px">${cubeS('#8fd3ff')}</span>`.repeat(n)}</div></div>`), els = [...sc.querySelectorAll('.DO-c')];
      return c.choice({
        key: 'doc-' + n, label: `Đọc số đo ${n} khối`, scene: sc, options: [n, n + 1, n - 1].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say(P.how), explain: async o => { await say(P.chose, N[o.x]); await c.say(P.cnt); for (let i = 0; i < n; i++) await c.lit(els[i], N[i + 1]); },
        brief: () => say(LEN[k], P.eq, N[n], P.cubes), after: () => say(LEN[k], P.eq, N[n], P.cubes),
      });
    };

    // ----- cân bằng khối. lock: cân khoá tới khi bấm ✔; k khối cho mỗi quả, m quả
    const weighQ = (id, k, m = 1) => () => {
      const n = k * m, lock = m > 1; let v = 0, s, small, lk;
      const set = x => { v = Math.max(0, Math.min(12, x)); load(s, 1, pile(v)); if (!lock) tilt(s, lean(v - n)); }, free = () => { if (lk) lk.style.display = 'none'; tilt(s, lean(v - n)); };
      return c.make({
        key: lock ? `hai-cam-${k}` : `can-${id}-${k}`, label: lock ? `1 quả cam bằng ${k} khối, 2 quả bằng mấy` : `Cân ${TH[id][1].toLowerCase()} bằng ${k} khối`,
        build(host, api) {
          const w = box('DO-two', lock ? `<div class="DO-v">${bal(0, emo(TH[id][0], 66), pile(k))}</div><div class="DO-v" style="position:relative">${bal(0, emo(TH[id][0], 60, -32) + emo(TH[id][0], 60, 32), '')}<div class="DO-lock">🔒</div></div>` : `<div class="DO-v">${bal(0, thing(id), '')}</div>`);
          host.appendChild(w); const B = w.querySelectorAll('.DO-bal'); s = B[lock ? 1 : 0]; small = w.firstChild; lk = w.querySelector('.DO-lock');
          B.forEach(e => { e.style.width = lock ? '370px' : '580px'; }); if (lock) { w.style.gap = '10px'; small.style.background = '#fff6d8'; }
          const src = G.el('button', 'K3-card DO-btn', `<span class="DO-c">${cubeS()}</span><b>+</b>`); api.row.appendChild(src);
          api.drag(src, { targets: () => [s.parentNode], drop: t => { if (t) set(v + 1); }, tap: () => set(v + 1) });
          button(api, `<span class="DO-c">${cubeS('#d8d2e4')}</span><b>−</b>`, () => set(v - 1)); set(0);
        },
        ready: () => v > 0, check: () => v === n || (v < n ? 'wLess' : 'wMore'), wrong: () => set(n - 1),
        reset: () => { if (lk) { lk.style.display = ''; tilt(s, 0); } set(0); }, solve: async fast => { set(fast ? n : 0); while (v < n) { set(v + 1); G.sfx('pop'); await c.nap(330); } },
        ask: async () => { if (lock) { await c.lit(small, [P.one, N[k], P.cube]); await c.say(P.twoO); } else await c.say(P.weigh); },
        explain: async r => { free(); await c.nap(500); await c.lit(pan(s, 1), P[r]); if (lock) await c.lit(small, [P.each, N[k], P.cube]); },
        after: async () => { free(); await c.lit([pan(s, 0), pan(s, 1)], [lock ? P.twoEq : TH[id][1], ...(lock ? [] : [P.wEq]), N[n], P.cube]); },
      });
    };
    const readBal = ([a, b, ask]) => () => {
      const l = flip(), mk = g => bal(l ? -g : g, thing(l ? a : b), thing(l ? b : a));
      return c.choice({
        key: 'doc-can-' + a + '-' + b, scene: box('K3-panel', `<span style="font-size:170px;line-height:1.1">${TH[a][0]}</span><span style="font-size:${a === 'tao' ? 80 : 110}px">${TH[b][0]}</span>`), label: `Cân cho biết ${TH[a][1].toLowerCase()} nặng hơn ${TH[b][1].toLowerCase()}`,
        options: [[11, 1], [-11], [0]].map(([g, ok]) => ({ g, ok: !!ok, cls: 'DO-bc', html: pc(mk(g)) })),
        ask: () => c.say(ask), explain: (o, el) => c.lit(el, o.g ? P.rev : P.flat), brief: () => say(TH[a][1], P.isH), after: () => say(TH[a][1], P.isH, P.know),
      });
    };
    const orderQ = k => () => c.order({
      key: 'xep-' + k, label: 'Xếp từ ngắn đến dài', slots: ['', '', ''], slotSize: [264, 92],
      items: [100, 165, 232].map((w, pos) => ({ pos, cls: 'DO-rib', html: bar(k, w, k === 'sau' || k === 'ca' ? '' : ['#ff7aa8', '#ffb03b', '#4d9dff'][pos]) })),
      ask: () => c.say(P.ord), explain: () => c.say(P.still), after: () => c.say(P.stairs),
    });
    const cups = n => `<div class="DO-cups">${cup.repeat(n)}</div>`;
    const tell = async (els, ns) => { for (const i of [0, 1]) await c.lit(els[i], [P.here, N[ns[i]], P.cups]); };
    const jugQ = (a, b) => () => {
      const F = G.shuffle(['#ff7a7a', '#5cc8a8']), ns = [a, b], sc = box('DO-two', ns.map((n, i) => `<div class="DO-v" style="background:#fffaf0;border:5px solid ${K}"><span style="width:180px;height:180px">${jug(F[i])}</span>${cups(n)}</div>`).join('')), v = [...sc.children], w = a > b ? 0 : 1;
      return c.choice({
        key: `binh-${a}-${b}`, label: `Bình ${a} cốc hay ${b} cốc`, scene: sc, options: [0, 1].map(i => ({ i, ok: i === w, cls: 'pic', html: pc(jug(F[i])) })),
        ask: () => c.say(P.jug), explain: () => tell(v, ns), brief: () => c.lit(v[w], P.byCup), after: () => c.lit(v[w], [P.here, N[ns[w]], P.cups, P.byCup]),
      });
    };

    // ----- mức 3
    const giftQ = big => () => {
      const [a, b, d] = G.shuffle(Object.keys(BOX)), g = k => gift(BOX[k][0]), w = big ? a : d;          // a nặng hơn b, b nặng hơn d
      const pairs = [[a, b], [b, d]], sc = box('DO-two', pairs.map(([x, y]) => { const l = flip(); return `<div class="DO-v" style="background:#fffaf0;border:5px solid ${K}">${bal(l ? -10 : 10, g(l ? x : y), g(l ? y : x))}</div>`; }).join('')), v = [...sc.children];
      sc.style.gap = '14px'; sc.style.marginBottom = '64px'; v.forEach(e => { e.firstChild.style.width = '350px'; }); if (flip()) sc.appendChild(v[0]);
      const tellP = i => c.lit(v[i], [BOX[pairs[i][0]][1], P.gH, BOX[pairs[i][1]][1]]);
      return c.choice({
        key: big ? 'hop-nang-nhat' : 'hop-nhe-nhat', label: big ? 'Suy luận: hộp nặng nhất' : 'Suy luận: hộp nhẹ nhất', scene: sc,
        options: [a, b, d].map(k => ({ k, ok: k === w, cls: 'pic', html: pc(`<svg viewBox="-44 -84 88 88">${g(k)}</svg>`) })),
        ask: () => c.say(big ? P.top : P.low),
        explain: async o => { const i = big ? (o.k === b ? 0 : 1) : (o.k === a ? 0 : 1); await c.lit(v[i], [BOX[o.k][1], big ? P.gL : P.gH, BOX[pairs[i][big ? 0 : 1]][1]]); await c.say(P.two); },
        brief: () => say(BOX[w][1], big ? P.gTop : P.gLow), after: async () => { await tellP(0); await tellP(1); await say(BOX[w][1], big ? P.gTop : P.gLow); },
      });
    };
    const wrongQ = () => {
      const s = 62, n = 4, X = { ok: [0, 1, 2, 3], gap: [0, 1, 3], off: [.55, 1.55, 2.55, 3.55], lap: [0, .55, 1.55, 2.2, 3] }, ks = G.shuffle(Object.keys(LEN)), sc = box('DO-wr');
      const T = G.shuffle(['ok', 'ok', ...some(['gap', 'off', 'lap'], 2)]).map((t, i) => {
        const el = G.el('button', 'DO-wb', `<div style="width:${s * 4.6}px">${bar(ks[i], n * s)}<svg width="${s * 4.6}" height="${s + 8}" viewBox="0 -4 ${s * 4.6} ${s + 8}">${X[t].map((x, j) => cube(x * s, t === 'lap' && j % 2 ? 4 : 0, s, j % 2 ? '#8fd3ff' : '#ffa94d')).join('')}<path d="M2 -4V${s + 4}M${n * s - 2} -4V${s + 4}" stroke="#e2403a" stroke-width="4" stroke-dasharray="6 6"/></svg></div>`);
        sc.appendChild(el); return { el, t, ok: t !== 'ok' };
      });
      return c.tap({
        key: 'do-sai', label: 'Tìm bảng đo sai', scene: sc, targets: T, reshuffle: () => G.shuffle(T).forEach(t => sc.appendChild(t.el)),
        ask: () => c.say(P.bad), explain: t => c.lit(t.el, P.fine), found: t => c.lit(t.el, { gap: P.wGap, off: P.wOff, lap: P.wLap }[t.t]), after: () => c.say(P.rule),
      });
    };
    const bigQ = () => {
      const sc = box('', bal(0, thing('tao'), '')), s = sc.firstChild; s.style.width = '400px'; s.style.marginTop = '-10px';
      const show = async o => { load(s, 1, o.a); await c.nap(250); tilt(s, o.h ? 11 : -11); await c.nap(600); }, clear = () => { load(s, 1, ''); tilt(s, 0); };
      return c.sort({
        key: 'to-ma-nhe', label: 'Nặng hay nhẹ hơn quả táo (to mà nhẹ)', scene: sc,
        bins: [{ id: 1, html: pc(bal(11, thing('tao'), emo('❓', 90))) + P.bH }, { id: 0, html: pc(bal(-11, thing('tao'), emo('❓', 90))) + P.bL }],
        items: [...some(OBJ.filter(o => !o.h), 2), ...some(OBJ.filter(o => o.h), 2)].map(o => ({ o, bin: o.h || 0, cls: 'DO-it', html: icon(o) })),
        ask: () => c.say(P.big), show: it => { clear(); return c.say(it.o.n); },
        explain: async it => { await show(it.o); await c.say(it.o.f); }, placed: async it => { await show(it.o); await c.say(it.o.f); }, after: () => c.say(P.bigEnd),
      });
    };
    const tallQ = (a, b) => () => {
      const sc = box('DO-two', [[a, glass(76, 220, 0)], [b, glass(210, 150, 0)]].map(([n, g]) => `<div class="DO-v" style="width:260px">${cups(n)}${g}</div>`).join('')), v = [...sc.children], ns = [a, b], w = a === b ? 'eq' : 'wide', H = [220, 150], up = [40, 14.5];
      const fill = async () => { for (const i of [0, 1]) { const cs = v[i].querySelectorAll('.DO-cups svg'), y = v[i].querySelector('.DO-w'); for (let j = 0; j < ns[i]; j++) { cs[j].style.opacity = .35; y.style.transform = `scaleY(${up[i] * (j + 1) / H[i]})`; G.sfx('pop'); await c.nap(380); } await c.lit(v[i], [P.here, N[ns[i]], P.cups]); } };
      const mini = (x, y, W, h, z) => `<svg viewBox="0 0 100 100"><rect x="${x}" y="${y + h - z}" width="${W}" height="${z}" fill="#4db8ff"/><path d="M${x} ${y}v${h}h${W}v-${h}" fill="none" ${st(6)}/></svg>`;
      const why = w === 'eq' ? P.same : P.wide;
      return c.choice({
        key: `cao-rong-${a}-${b}`, label: `Bình cao ${a} cốc, bình rộng ${b} cốc`, scene: sc,
        options: [['tall', pc(mini(34, 6, 32, 88, 0))], ['wide', pc(mini(6, 42, 88, 52, 0))], ['eq', '<span style="font-size:120px;line-height:1">=</span>']].map(([k, html]) => ({ k, ok: k === w, cls: 'pic', html })),
        ask: async re => { await c.say(P.tall); if (re) await tell(v, ns); else await fill(); },
        explain: async o => { if (o.k !== 'eq') await c.lit(v[o.k === 'tall' ? 0 : 1], o.k === 'tall' ? P.tTall : P.tWide); await tell(v, ns); },
        brief: () => c.say(why), after: () => c.say(why),
      });
    };

    if (lv === 1) return [lenQ(one(['but', 'ruy']), flip()), heavyQ(one([['dua', 'dau'], ['meo', 'ga'], ['thom', 'dau']]), flip()), stickQ, waterQ(flip()), pourQ(one([2, 3, 4]))];
    if (lv === 2) { const k = G.shuffle(Object.keys(LEN)); return [measQ(k[0], one([4, 5, 6])), readBal(one(READ)), weighQ(...one([['tao', 3], ['cam', 4], ['le', 5]])), orderQ(k[1]), jugQ(...one([[5, 4], [3, 5], [4, 3], [2, 4]])), readLen(k[2], one([5, 6, 7]))]; }
    return [giftQ(flip()), wrongQ, bigQ, wormQ(one([2, 3, 4])), tallQ(...one([[3, 3], [4, 4], [3, 5], [2, 4]])), weighQ('cam', one([2, 3, 4]), 2)];
  }

  G.Q.add({
    id: 'do', area: 'toan', skill: 'toan.do', trains: ['so.sosanh'],
    title: 'Trạm Cân Đo', icon: '📏', who: '🐻',
    story: (h, s) => `${h} ơi, ${s} ơi! Bác Gấu mới mở trạm cân đo. Hai con giúp bác nhé!`,
    goals: ['Mình tập so dài ngắn, nặng nhẹ, nhiều ít nhé.', 'Mình đo bằng khối vuông và dùng cân nhé.', 'Thử thách khó đây! Mình nghĩ kỹ và tìm chỗ đo sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(LEN), ...Object.values(TH).map(t => t[1]), ...READ.map(r => r[2]), ...Object.values(BOX).map(b => b[1]), ...OBJ.flatMap(o => [o.n, o.f])],
  });
})();


// ===== Nhiệm vụ "Ai Ở Sau Bụi Cây?" (doanvat) — nghe manh mối tiếng Anh, đoán con vật hoặc đồ vật đang nấp =====
(function () {
  const { EN, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const pick = (a, n) => G.shuffle([...a]).slice(0, n);
  const eye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x + 1}" cy="${y - 1.2}" r="${r * .35}" fill="#fff"/>`;
  const tube = (d, w, col) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const legs = (xs, y, h, w, col) => xs.map(x => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2.6}" fill="${col}" ${S}/>`).join('');
  const smile = (x, y) => `<path d="M${x} ${y}q4 4 8 0" fill="none" ${S} stroke-width="2.6"/>`;

  // ---- hình các bạn, khung 100x100 ----
  const ART = {
    elephant: tube('M88 50q8 8 5 18', 2, '#9aa3b5') + legs([38, 50, 64, 76], 66, 27, 12, '#8d96a9') + `<ellipse cx="62" cy="52" rx="30" ry="24" fill="#9aa3b5" ${S}/>` + tube('M20 46q-9 8-9 24t-6 12', 8, '#9aa3b5') + `<circle cx="29" cy="40" r="19" fill="#9aa3b5" ${S}/><path d="M40 24q20-2 18 18-2 20-16 16-10-12-2-34z" fill="#c3c9d6" ${S}/>${eye(24, 38)}`,
    mouse: `<g transform="translate(20 34) scale(.6)">${tube('M82 70q22 6 14-26', 3, '#e8a4b4')}${legs([36, 66], 80, 12, 14, '#8d96a9')}<path d="M8 74q14-34 46-32 34 4 32 32-2 14-20 14H24Q10 88 8 74z" fill="#9aa3b5" ${S} stroke-width="5"/><circle cx="44" cy="38" r="15" fill="#e8a4b4" ${S} stroke-width="5"/>${eye(28, 64, 5)}<circle cx="8" cy="74" r="5" fill="#ff7a9c" ${S}/><path d="M18 78l-12 8M22 82l-8 10" ${S}/></g>`,
    frog: `<path d="M14 84q-10-2-6-10l16-14M86 84q10-2 6-10L76 60" fill="#5fb84a" ${S}/><ellipse cx="50" cy="64" rx="32" ry="24" fill="#7ed957" ${S}/><ellipse cx="50" cy="74" rx="19" ry="12" fill="#dcf7c4"/><circle cx="32" cy="34" r="13" fill="#7ed957" ${S}/><circle cx="68" cy="34" r="13" fill="#7ed957" ${S}/><circle cx="32" cy="33" r="7" fill="#fff"/><circle cx="68" cy="33" r="7" fill="#fff"/>${eye(32, 34, 4.4)}${eye(68, 34, 4.4)}<path d="M32 54q18 12 36 0" fill="none" ${S}/><path d="M30 88l-12 4M30 88l-4 6M70 88l12 4M70 88l4 6" ${S}/>`,
    snake: tube('M90 84q-14 8-28 0t-28 0-18-14 20-14 26-10-6-20', 11, '#6cc24a') + `<ellipse cx="50" cy="24" rx="17" ry="12" fill="#7ed957" ${S}/>${eye(44, 21)}<path d="M34 28l-14 3m-5-4l5 4-4 5" fill="none" stroke="#e2403a" stroke-width="3.4" stroke-linecap="round"/><path d="M26 84h1M46 87h1M72 88h1M44 57h1" stroke="#3f8f2c" stroke-width="7" stroke-linecap="round"/>`,
    turtle: legs([24, 38, 58, 72], 68, 20, 12, '#7ed957') + `<path d="M88 70l10 4-8 6z" fill="#7ed957" ${S}/><path d="M26 66Q4 66 6 50q2-12 14-10 12 2 12 20z" fill="#7ed957" ${S}/>${eye(14, 49)}${smile(9, 57)}<path d="M22 72q2-42 34-42t34 42z" fill="#3f9a4e" ${S}/><path d="M42 72l6-22h18l6 22M48 50L40 36M66 50l8-13" fill="none" stroke="#256b34" stroke-width="3.5"/>`,
    rabbit: `<ellipse cx="37" cy="22" rx="7.5" ry="20" transform="rotate(-8 37 22)" fill="#fff" ${S}/><ellipse cx="56" cy="22" rx="7.5" ry="20" transform="rotate(10 56 22)" fill="#fff" ${S}/><path d="M37 34V12M55 34l3-22" stroke="#ffb3c7" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="76" r="9" fill="#fff" ${S}/><ellipse cx="58" cy="74" rx="26" ry="19" fill="#fff" ${S}/><circle cx="44" cy="52" r="20" fill="#fff" ${S}/>${eye(37, 49)}${eye(52, 49)}<path d="M42 57h6l-3 4z" fill="#ff7a9c" ${S} stroke-width="2"/><ellipse cx="38" cy="91" rx="11" ry="5" fill="#fff" ${S}/><ellipse cx="66" cy="92" rx="14" ry="5" fill="#fff" ${S}/>`,
    bird: `<path d="M72 58l24-10-4 20z" fill="#c22f3a" ${S}/><path d="M44 80v14M56 80v14M38 94h10M50 94h10" ${S}/><ellipse cx="50" cy="58" rx="28" ry="24" fill="#f0525c" ${S}/><circle cx="34" cy="34" r="18" fill="#f0525c" ${S}/><path d="M18 34L2 40l17 5z" fill="#ffc23c" ${S}/>${eye(29, 31)}<path d="M44 50q30-6 32 6-8 18-26 14-8-6-6-20z" fill="#c22f3a" ${S}/>`,
    fish: `<path d="M70 50l26-22q-8 22 0 44z" fill="#ff8a2b" ${S}/><path d="M36 28q14-16 28 4zM42 72q8 14 20-2z" fill="#ff8a2b" ${S}/><path d="M4 52q32-44 72-2-40 44-72 2z" fill="#ffab4a" ${S}/><path d="M34 32q10 18 0 38" fill="none" stroke="#fff" stroke-width="6"/>${eye(20, 47, 4)}<path d="M46 52q10 6 14-4" fill="none" ${S}/>`,
    giraffe: tube('M84 58q10 6 6 16', 2, '#ffd25a') + legs([42, 52, 70, 79], 66, 29, 8, '#ffd25a') + `<ellipse cx="65" cy="60" rx="25" ry="14" fill="#ffd25a" ${S}/>` + tube('M48 58L32 20', 11, '#ffd25a') + `<path d="M29 10V2M37 10V2" ${S}/><path d="M42 12q-8-6-18 0L10 21q0 9 12 8l18-3z" fill="#ffd25a" ${S}/>${eye(28, 16, 3)}<path d="M36 34h2M43 45h1M56 56h2M69 54h3M80 62h1M64 67h2" stroke="#b8702c" stroke-width="7" stroke-linecap="round"/>`,
    bat: `<path d="M50 46Q34 22 4 26q4 16 2 34 12-6 18 4 8-6 14 6l12-6 12 6q6-12 14-6 6-10 18-4-2-18 2-34-30-4-46 20z" fill="#5d4a86" ${S}/><path d="M38 34l1-19 11 10 11-10 1 19z" fill="#7a63ab" ${S}/><ellipse cx="50" cy="50" rx="16" ry="22" fill="#7a63ab" ${S}/><circle cx="44" cy="42" r="4.5" fill="#fff"/><circle cx="56" cy="42" r="4.5" fill="#fff"/>${eye(44, 42, 2.6)}${eye(56, 42, 2.6)}<path d="M43 53h14M46 53l2 5 2-5M51 53l2 5 2-5" fill="#fff" ${S} stroke-width="2"/>`,
    butterfly: `<path d="M50 48Q30 4 8 20 0 48 46 56zM50 48Q70 4 92 20q8 28-38 36z" fill="#c58bff" ${S}/><path d="M48 54Q12 56 20 80q18 14 30-22zM52 54q36 2 28 26-18 14-30-22z" fill="#ff9fd0" ${S}/><circle cx="24" cy="32" r="7" fill="#fff"/><circle cx="76" cy="32" r="7" fill="#fff"/><circle cx="32" cy="72" r="5" fill="#fff"/><circle cx="68" cy="72" r="5" fill="#fff"/><path d="M48 32Q44 16 36 12M52 32q4-16 12-20" fill="none" ${S}/><rect x="45" y="32" width="10" height="46" rx="5" fill="#6a4a8f" ${S}/>`,
    penguin: `<path d="M24 48Q8 60 12 76l14-8zM76 48q16 12 12 28l-14-8z" fill="#2f3a5c" ${S}/><path d="M32 90q8-8 16 2H28zM68 90q-8-8-16 2h20z" fill="#ffb020" ${S}/><path d="M50 6q26 0 28 44 2 40-28 40T22 50Q24 6 50 6z" fill="#3b4870" ${S}/><path d="M50 26q8-10 16 0 8 58-16 58T34 26q8-10 16 0z" fill="#fff"/>${eye(42, 32)}${eye(58, 32)}<path d="M43 39h14l-7 9z" fill="#ffb020" ${S}/>`,
    chair: `<path d="M26 6h40v46H26z" fill="#e09a55" ${S}/><path d="M39 10v38M53 10v38" stroke="#a9643a" stroke-width="4"/>` + legs([24, 66], 58, 34, 8, '#b8702c') + legs([36, 78], 54, 30, 8, '#a9643a') + `<path d="M22 50h52l14 10H30z" fill="#ffbf78" ${S}/>`,
    plane: `<path d="M72 40l12-24h12l-8 28z" fill="#ff7a5c" ${S}/><path d="M42 42L58 14h12l-8 30z" fill="#a8d4f5" ${S}/><path d="M6 54q4-16 26-16h54q10 2 8 12-4 14-30 16H22Q6 66 6 54z" fill="#f4f8ff" ${S}/><path d="M12 46q6-6 16-7v10H11z" fill="#5fb4e8" ${S}/><path d="M40 48h1M52 48h1M64 48h1" stroke="#5fb4e8" stroke-width="8" stroke-linecap="round"/><path d="M44 58L60 90h13l-6-34z" fill="#a8d4f5" ${S}/>`,
  };
  // tên: [Anh, Việt, những manh mối đúng]
  const WHO = {
    elephant: ['an elephant', 'con voi', 'big grey trunk fourLegs noWings noFly notBird notGreen'], mouse: ['a mouse', 'con chuột', 'small grey fourLegs noWings noFly notBird notGreen'],
    frog: ['a frog', 'con ếch', 'small green jump swim fourLegs noWings noFly notBird'], snake: ['a snake', 'con rắn', 'green noLegs noWings noFly noWalk notBird'],
    turtle: ['a turtle', 'con rùa', 'green shell swim fourLegs noWings noFly notBird'], rabbit: ['a rabbit', 'con thỏ', 'small white ears jump fourLegs noWings noFly notBird notGreen'],
    bird: ['a bird', 'con chim', 'small red wings fly notGreen'], fish: ['a fish', 'con cá', 'small swim noLegs noWings noFly noWalk notBird notGreen'],
    giraffe: ['a giraffe', 'con hươu cao cổ', 'big neck fourLegs noWings noFly notBird notGreen'], bat: ['a bat', 'con dơi', 'small wings fly notBird notGreen'],
    butterfly: ['a butterfly', 'con bướm', 'small wings fly notBird notGreen'], penguin: ['a penguin', 'con chim cánh cụt', 'wings swim noFly notGreen'],
    chair: ['a chair', 'cái ghế', 'fourLegs noWings noFly noWalk notAnimal notBird notGreen'], plane: ['a plane', 'cái máy bay', 'big wings fly noWalk notAnimal notBird notGreen'],
  };
  const fits = (id, k) => WHO[id][2].split(' ').includes(k), isIt = id => EN(`It is ${WHO[id][0]}.`), chose = id => `Con chọn ${WHO[id][1]}.`;

  // ---- manh mối: [câu Anh, nghĩa, vì sao bạn này không khớp] ----
  const M = 'Câu này nghĩa là bạn ấy ', col = (en, vi) => [`It is ${en}.`, `${M}màu ${vi}. Bạn này màu khác.`], notCol = (en, vi) => [`It is not ${en}.`, `${M}không phải màu ${vi}. Bạn này lại màu ${vi}.`];
  const has = (en, vi) => [`It has ${en}.`, `${M}có ${vi}.`, `Bạn này không có ${vi}.`], can = (en, vi) => [`It can ${en}.`, `${M}biết ${vi}.`, `Bạn này không biết ${vi}.`], one = ([a, b, d]) => [a, `${b} ${d}`];
  const CLUE = {
    big: ['It is big.', M + 'to.', 'Bạn này thì nhỏ.'], small: ['It is small.', `${M}nhỏ. Bạn này thì to.`],
    grey: col('grey', 'xám'), green: ['It is green.', M + 'màu xanh lá.', 'Bạn này màu khác.'], white: ['It is white.', M + 'màu trắng.', 'Bạn này màu khác.'], red: col('red', 'đỏ'), blue: col('blue', 'xanh dương'),
    notGreen: notCol('green', 'xanh lá'), notRed: notCol('red', 'đỏ'), notBlue: notCol('blue', 'xanh dương'),
    trunk: one(has('a long trunk', 'cái vòi dài')), ears: has('long ears', 'tai dài'), shortEars: ['It has short ears.', `${M}có tai ngắn. Bạn này lại có tai dài.`], neck: one(has('a long neck', 'cái cổ dài')), shell: one(has('a hard shell', 'cái mai cứng')),
    wings: has('wings', 'cánh'), noWings: ['It has no wings.', `${M}không có cánh. Bạn này lại có cánh.`], fourLegs: has('four legs', 'bốn chân'), noLegs: ['It has no legs.', M + 'không có chân.', 'Bạn này có chân.'],
    fly: can('fly', 'bay'), swim: can('swim', 'bơi'), jump: can('jump', 'nhảy'), noFly: ['It cannot fly.', `${M}không biết bay. Bạn này lại biết bay.`], noWalk: ['It cannot walk.', `${M}không biết đi. Bạn này biết đi.`],
    notBird: ['It is not a bird.', `${M}không phải là chim. Bạn này là chim.`], notAnimal: ['It is not an animal.', `${M}không phải con vật. Bạn này là con vật.`],
  };
  const en = k => EN(CLUE[k][0]), why = k => CLUE[k].slice(1);

  // ---- hình nhỏ của manh mối, và phần ló ra khỏi bụi ----
  const splat = f => `<path d="M50 10q14-6 18 10 16-6 18 10 14 8 2 20 10 14-6 20-2 18-18 12-10 14-22 2-18 6-20-10Q4 68 14 54 2 40 16 32q0-18 18-12 4-12 16-10z" fill="${f}" ${S}/>`;
  const slash = a => `<g transform="translate(10 10) scale(.8)">${a}</g><path d="M12 88L88 12" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M12 88L88 12" stroke="#e2403a" stroke-width="9" stroke-linecap="round"/>`;
  const PART = {
    ears: `<ellipse cx="34" cy="54" rx="13" ry="46" transform="rotate(-7 34 54)" fill="#fff" ${S}/><ellipse cx="66" cy="54" rx="13" ry="46" transform="rotate(7 66 54)" fill="#fff" ${S}/><path d="M34 84l-4-54M66 84l4-54" stroke="#ffb3c7" stroke-width="9" stroke-linecap="round"/>`,
    trunk: tube('M56 100Q62 60 44 46T30 16q8-8 18-2', 15, '#9aa3b5') + '<path d="M50 78l12-2M48 62l10-6M38 48l10-8" stroke="#6f788c" stroke-width="3" stroke-linecap="round"/>',
    neck: tube('M66 100L52 26', 20, '#ffd25a') + `<path d="M46 12V2M58 11V2" ${S}/><path d="M66 14q-12-8-28 0L16 28q0 14 18 12l30-6z" fill="#ffd25a" ${S}/>${eye(44, 21, 4)}<path d="M57 50h2M64 66h1M58 78h2M68 90h1" stroke="#b8702c" stroke-width="9" stroke-linecap="round"/>`,
    shell: `<path d="M4 100q0-66 46-66t46 66z" fill="#3f9a4e" ${S}/><path d="M28 100l10-34h24l10 34M38 66L26 46M62 66l12-20" fill="none" stroke="#256b34" stroke-width="5"/>`,
    wings: `<path d="M54 98C52 62 66 26 99 16q3 14-6 21 6 11-6 18 3 12-10 15-4 16-23 28z" fill="#f0525c" ${S}/><path d="M54 98C52 62 66 26 99 16q3 14-6 21 6 11-6 18 3 12-10 15-4 16-23 28z" transform="matrix(-1 0 0 1 100 0)" fill="#f0525c" ${S}/><path d="M92 37q-14 2-24 16M86 55q-12 1-22 13M76 70q-8 2-14 11M8 37q14 2 24 16M14 55q12 1 22 13M24 70q8 2 14 11" fill="none" stroke="#a8242f" stroke-width="5" stroke-linecap="round"/>`,
  };
  const legArt = `<path d="M10 20h80v26H10z" fill="#ffd9a8" ${S}/>` + legs([12, 32, 54, 74], 44, 46, 13, '#ffbf78'), flyArt = `<path d="M22 92q-20-2-16-18 4-12 18-8 6-16 24-10 14 4 12 16 20 0 16 14-2 6-10 6z" fill="#fff" ${S}/>` + tube('M50 50V16M34 30l16-16 16 16', 8, '#ffb800');
  const swimArt = [26, 50, 74].map((y, i) => tube(`M10 ${y}q13-14 27 0t27 0 27 0`, 8, i % 2 ? '#8fd4ff' : '#3fa9f5')).join(''), jumpArt = `<path d="M6 88h88" ${S} stroke-width="6"/>` + tube('M16 78Q34-8 78 62M80 40l-1 24-22-6', 8, '#ff7a5c');
  const foot = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="19" fill="#c98a5a" ${S}/><circle cx="${x - 10}" cy="${y - 25}" r="5" fill="#c98a5a"/><circle cx="${x}" cy="${y - 28}" r="5" fill="#c98a5a"/><circle cx="${x + 10}" cy="${y - 25}" r="5" fill="#c98a5a"/>`, paw = `<ellipse cx="50" cy="66" rx="24" ry="20" fill="#8a5a3b"/><ellipse cx="20" cy="42" rx="9" ry="13" fill="#8a5a3b"/><ellipse cx="40" cy="26" rx="9" ry="13" fill="#8a5a3b"/><ellipse cx="61" cy="26" rx="9" ry="13" fill="#8a5a3b"/><ellipse cx="81" cy="42" rx="9" ry="13" fill="#8a5a3b"/>`;
  const size = (a, b) => `<circle cx="38" cy="58" r="34" fill="${a}" ${S}/><circle cx="84" cy="80" r="12" fill="${b}" ${S}/>`, shortE = `<path d="M10 96q0-40 40-40t40 40z" fill="#eee" ${S}/><circle cx="24" cy="52" r="15" fill="#fff" ${S}/><circle cx="76" cy="52" r="15" fill="#fff" ${S}/>`;
  const RED = '#f0525c', BLUE = '#4a90f0', GREEN = '#6fd04c';
  const ICON = {
    ...PART, big: size('#ffb800', '#eee'), small: size('#eee', '#ffb800'), grey: splat('#9aa3b5'), green: splat(GREEN), white: splat('#fff'), red: splat(RED), blue: splat(BLUE), notGreen: slash(splat(GREEN)), notRed: slash(splat(RED)), notBlue: slash(splat(BLUE)),
    shortEars: shortE, noWings: slash(PART.wings), fourLegs: legArt, noLegs: slash(legArt), fly: flyArt, swim: swimArt, jump: jumpArt, noFly: slash(flyArt), noWalk: slash(foot(28, 66) + foot(68, 52)), notBird: slash(ART.bird), notAnimal: slash(paw),
  };

  // ---- kho câu: [bạn đang nấp, manh mối, các bạn khác] ----
  const EASY = [['elephant', 'big grey', 'mouse frog'], ['mouse', 'small grey', 'elephant frog'], ['frog', 'green jump', 'snake rabbit'], ['rabbit', 'white ears', 'mouse frog'], ['snake', 'green noLegs', 'turtle rabbit'], ['giraffe', 'big neck', 'elephant mouse'], ['turtle', 'green shell', 'snake rabbit']];
  const MID = [['penguin', 'wings swim noFly', 'fish bird'], ['turtle', 'green swim shell', 'frog fish'], ['frog', 'green swim jump', 'turtle rabbit'], ['giraffe', 'big fourLegs neck', 'elephant rabbit'], ['elephant', 'big fourLegs trunk', 'giraffe mouse'], ['bird', 'red wings fly', 'butterfly plane'], ['rabbit', 'jump white ears', 'frog elephant']];
  const HARD = [['bat', 'fly notBird', 'bird mouse'], ['plane', 'fly notAnimal', 'bird chair'], ['chair', 'fourLegs noWalk', 'elephant fish'], ['penguin', 'wings noFly', 'bird turtle'], ['fish', 'swim notGreen noLegs', 'turtle penguin'], ['rabbit', 'jump notGreen', 'frog elephant']];
  const OUT = [['penguin', 'wings noFly', 'bird butterfly mouse fish'], ['frog', 'green jump', 'snake turtle rabbit elephant'], ['bat', 'fly notBird', 'bird penguin fish turtle'], ['chair', 'fourLegs noWalk', 'elephant rabbit snake fish'], ['rabbit', 'jump notGreen', 'frog turtle elephant plane']];
  const ALL = [['fourLegs', 'elephant chair turtle giraffe', 'bird fish snake butterfly'], ['wings', 'bird bat butterfly penguin', 'mouse fish snake rabbit'], ['fly', 'bird bat butterfly plane', 'penguin rabbit turtle giraffe']];
  const LIE = [['elephant', 'big fourLegs', 'fly'], ['frog', 'green jump', 'wings'], ['fish', 'swim noLegs', 'fly'], ['rabbit', 'white ears', 'wings'], ['penguin', 'swim wings', 'fly'], ['turtle', 'swim fourLegs', 'fly'], ['giraffe', 'big fourLegs', 'wings']];
  const PEEK = { ears: 'rabbit', trunk: 'elephant', neck: 'giraffe', shell: 'turtle', wings: 'bird' };

  const P = {
    who: 'Ai đang nấp sau bụi cây? Con nghe manh mối nhé.', hint: 'Mình nghe lại câu này nhé.', fit: 'Các manh mối đều khớp rồi!',
    peek: 'Ba bụi cây đang rung rinh! Con tìm đúng bụi nhé.', all: 'Con tìm hết các bạn đúng với câu này nhé.',
    sort: 'Con đưa mỗi bạn về đúng chỗ nhé. Ai biết bay? Ai biết bơi?',
    draw: 'Có một bạn lạ lắm! Con nghe rồi vẽ bạn ấy nhé.', drawn: 'Giống quá! Đúng là bạn ấy rồi!',
    out: 'Ai không khớp thì con chạm để mời về nhà. Con giữ lại một bạn thôi nhé.', stay: 'Bạn này khớp hết các câu. Mình giữ bạn này lại nhé.',
    lie: 'Bác cú nói ba câu, có một câu sai. Con tìm câu sai nhé.', yes: 'Câu này nói đúng rồi. Mình tìm câu sai cơ.',
    end: 'Tìm được hết các bạn rồi! Tai con thính như thám tử vậy!',
  };

  const bush = `<path d="M14 118Q-6 96 14 80q-8-26 20-30 6-26 34-20 20-22 44-4 26-10 38 14 30-4 30 26 22 6 14 30 10 14-6 24z" fill="#4fae5a" ${S} stroke-width="4"/><path d="M34 74q8-12 20-6M88 50q10-10 20-2M140 66q12-8 20 2M60 98q10-10 22-2M118 94q10-10 20 0" fill="none" stroke="#2f8a42" stroke-width="5" stroke-linecap="round"/><g fill="#ff9fc4"><circle cx="46" cy="94" r="5"/><circle cx="104" cy="74" r="5"/><circle cx="160" cy="92" r="5"/><circle cx="76" cy="58" r="5"/></g>`;
  const bushSvg = eyes => `<svg viewBox="0 0 200 124">${bush}${eyes ? `<g class="DVT-eyes"><ellipse cx="86" cy="80" rx="13" ry="15" fill="#fff" ${S}/><ellipse cx="118" cy="80" rx="13" ry="15" fill="#fff" ${S}/><circle cx="89" cy="82" r="6" fill="${K}"/><circle cx="121" cy="82" r="6" fill="${K}"/></g>` : ''}</svg>`;
  const CSS = `
.q_doanvat3 .K3-card.pic{width:222px;height:218px}
.q_doanvat3 .K3-card.pic .K3-p{width:184px;height:184px}
.q_doanvat3 .Q-bin>.K3-p{width:150px;height:150px}
.q_doanvat3 .Q-item .K3-p{width:150px;height:150px}
.DVT-row{display:flex;gap:22px;justify-content:center;align-items:center}
.DVT-tok{width:104px;height:104px;border-radius:50%;background:#fffaf0;border:5px solid ${K};padding:16px;box-sizing:border-box;transition:transform .3s,background .3s;position:relative;z-index:3}
.DVT-tok svg{width:100%;height:100%;overflow:visible}
.DVT-tok .b,.DVT-tok.open .a{display:none}.DVT-tok.open .b{display:block}
.DVT-hide{position:relative;width:440px;height:290px}
.DVT-hide .an,.DVT-hide .bu{position:absolute;left:0;right:0;margin:auto;bottom:0}
.DVT-hide .an{width:230px;height:230px;transform:translateY(60px) scale(.5);opacity:0;transition:transform .5s cubic-bezier(.3,1.6,.6,1),opacity .15s}
.DVT-hide .bu{width:440px;transform-origin:50% 100%;animation:DVT-rust 2.4s infinite;transition:width .4s}
.DVT-hide.up .an{transform:translateY(-52px);opacity:1}
.DVT-hide.up .bu{animation:none;width:250px}.DVT-hide.up .DVT-eyes{display:none}
.DVT-eyes{animation:DVT-blink 3.2s infinite;transform-origin:100px 80px}
@keyframes DVT-rust{0%,60%,100%{transform:none}68%,84%{transform:rotate(-2deg)}76%,92%{transform:rotate(2deg)}}
@keyframes DVT-blink{0%,92%,100%{transform:none}96%{transform:scaleY(.1)}}
.DVT-spot{position:relative;width:226px;height:330px;background:none;border:0;padding:0;border-radius:26px}
.DVT-spot .pt,.DVT-spot .an{position:absolute;left:33px;width:160px;height:160px;bottom:112px;transition:transform .45s,opacity .2s}
.DVT-spot .an{width:200px;height:200px;left:13px;opacity:0;transform:translateY(80px)}
.DVT-spot .bu{position:absolute;left:0;bottom:0;width:226px;animation:DVT-rust 2.4s infinite;transform-origin:50% 100%}
.DVT-spot svg{width:100%;height:100%;overflow:visible}
.DVT-spot.up .an{opacity:1;transform:none}.DVT-spot.up .pt{opacity:0}
.DVT-gr{display:grid;grid-template-columns:repeat(3,200px);gap:22px;justify-content:center}
.DVT-gr.five{display:flex;flex-wrap:wrap;width:660px}
.DVT-an{width:200px;height:200px;border-radius:30px;background:#fffaf0;border:6px solid ${K};padding:12px;box-sizing:border-box;transition:transform .4s,opacity .4s}
.DVT-an svg{width:100%;height:100%}
.q_doanvat3 .DVT-an.g-locked,.q_doanvat3 .DVT-spot.g-locked{opacity:.88;filter:none}
.q_doanvat3 .DVT-an.Q-lit,.q_doanvat3 .DVT-spot.up{opacity:1}
.q_doanvat3 .DVT-gr.five .found{outline:none;opacity:.16;transform:scale(.55) rotate(-8deg)}
.DVT-lab{display:flex;gap:26px;align-items:center}
.DVT-pad{width:300px;height:330px}.DVT-pad svg{width:100%;height:100%;overflow:visible}
.DVT-col{display:flex;flex-direction:column;gap:16px}
.DVT-btn{width:100px;height:100px;border-radius:26px;background:#fffaf0;border:5px solid ${K};padding:12px;box-sizing:border-box}
.DVT-btn.sel{background:#ffe680;box-shadow:0 0 0 7px #ffb800}
.DVT-btn svg{width:100%;height:100%;overflow:visible}
.DVT-star{width:250px;height:250px}.DVT-star svg{width:100%;height:100%}
`;
  const tree = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 0q6-60 0-120h28q-6 60 0 120z" fill="#9a6a42" stroke="${K}" stroke-width="4"/><path d="M-90-110q-24-50 24-66 6-60 66-54 60-6 66 54 48 16 24 66-40 30-90 14-50 16-90-14z" fill="${f}" stroke="${K}" stroke-width="4"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dvtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f4"/><stop offset="1" stop-color="#fff3cf"/></linearGradient></defs><rect width="1280" height="800" fill="url(#dvtSky)"/><circle cx="1010" cy="90" r="50" fill="#ffe27a"/><g fill="#fff" opacity=".85"><ellipse cx="330" cy="80" rx="80" ry="24"/><ellipse cx="380" cy="60" rx="50" ry="24"/><ellipse cx="800" cy="70" rx="70" ry="20"/></g><path d="M0 380q220-120 480-20t480-10 320 0v450H0z" fill="#b9e59a"/>${tree(110, 500, 1.15, '#6cc06a')}${tree(1190, 520, 1.25, '#5cb565')}${tree(250, 420, .6, '#8ed07f')}${tree(1040, 420, .6, '#8ed07f')}<path d="M0 520q300-70 640-20t640-10v310H0z" fill="#93d673"/><path d="M0 690q320-50 660 0t620-10v120H0z" fill="#74c257"/><g stroke="#4f9f3c" stroke-width="5" stroke-linecap="round" fill="none"><path d="M330 640l-6-16M338 640l2-20M346 640l8-14M940 610l-6-16M948 610l2-20M956 610l8-14M1100 730l-6-16M1108 730l2-20M180 740l-6-16M188 740l2-20"/></g></svg>`;

  // bạn lạ để bé vẽ
  const HUE = { red: RED, blue: BLUE, green: GREEN };
  const creature = s => { const f = HUE[s.col] || '#f1ece2'; return pic(`${s.wings === 'wings' ? `<path d="M26 66Q-6 62-4 32q18 0 32 20zM74 66q32-4 30-34-18 0-32 20z" fill="#fff1a8" ${S}/>` : ''}${s.ears === 'ears' ? `<ellipse cx="36" cy="20" rx="8" ry="24" transform="rotate(-10 36 20)" fill="${f}" ${S}/><ellipse cx="64" cy="20" rx="8" ry="24" transform="rotate(10 64 20)" fill="${f}" ${S}/>` : s.ears ? `<circle cx="31" cy="34" r="10" fill="${f}" ${S}/><circle cx="69" cy="34" r="10" fill="${f}" ${S}/>` : ''}<ellipse cx="38" cy="95" rx="11" ry="6" fill="${f}" ${S}/><ellipse cx="62" cy="95" rx="11" ry="6" fill="${f}" ${S}/><path d="M50 28q30 0 30 36 0 30-30 30T20 64q0-36 30-36z" fill="${f}" ${S}/><ellipse cx="50" cy="78" rx="17" ry="12" fill="#fff" opacity=".6"/><circle cx="40" cy="50" r="8" fill="#fff" ${S}/><circle cx="60" cy="50" r="8" fill="#fff" ${S}/>${eye(41, 51, 4)}${eye(59, 51, 4)}<path d="M42 65q8 8 16 0" fill="none" ${S}/>`); };

  function rounds(c, lv) {
    const row = (keys, show = lv === 1) => { const r = G.el('div', 'DVT-row'); r.toks = keys.map(k => { const t = G.el('div', 'DVT-tok' + (show ? ' open' : ''), `<span class="a">${pic(paw)}</span><span class="b">${pic(ICON[k])}</span>`); r.appendChild(t); return t; }); return r; };
    const read = async (r, keys) => { for (let i = 0; i < keys.length; i++) { await c.lit(r.toks[i], en(keys[i])); await c.nap(200); } };
    const hush = async (r, keys, k) => { const t = r.toks[keys.indexOf(k)]; t.classList.add('open'); await c.lit(t, [P.hint, en(k), ...why(k)]); };   // giảng một manh mối: hiện hình, đọc lại, nói nghĩa
    const miss = (id, keys) => keys.find(k => !fits(id, k));

    // nghe hết manh mối, chọn ai đang nấp
    const guess = ([id, ks, others], n = 3) => () => {
      const keys = ks.split(' '), r = row(keys), hide = G.el('div', 'DVT-hide', `<div class="an">${pic(ART[id])}</div><div class="bu">${bushSvg(1)}</div>`), box = G.el('div', 'Q-stack'); box.append(r, hide);
      return c.choice({
        key: `doan-${id}-${keys.length}${lv}`, label: `Nghe ${keys.map(k => CLUE[k][0]).join(' ')} → ${WHO[id][1]}`, scene: box,
        options: [id, ...pick(others.split(' '), n - 1)].map(a => ({ a, ok: a === id, cls: 'pic', html: `<span class="K3-p">${pic(ART[a])}</span>` })),
        ask: async again => { if (!again) await c.say(P.who); await read(r, keys); },
        explain: async o => { await c.say(chose(o.a)); await hush(r, keys, miss(o.a, keys)); },
        brief: () => read(r, keys),
        after: async () => { hide.classList.add('up'); G.sfx('pop'); await c.nap(500); await c.say([isIt(id), P.fit]); },
      });
    };
    // ba bụi cây, mỗi bụi ló ra một phần
    const peek = k => () => {
      const r = row([k], false), line = G.el('div', 'DVT-row'), box = G.el('div', 'Q-stack'); line.style.gap = '14px'; line.style.marginRight = '70px'; r.style.marginRight = '70px'; box.append(r, line);
      const T = G.shuffle([k, ...pick(Object.keys(PEEK).filter(x => x !== k), 2)]).map(x => { const el = G.el('button', 'DVT-spot', `<span class="an">${pic(ART[PEEK[x]])}</span><span class="pt">${pic(PART[x])}</span><span class="bu">${bushSvg()}</span>`); line.appendChild(el); return { el, x, ok: x === k }; });
      return c.tap({
        key: 'lo-' + k, label: `${CLUE[k][0]} Tìm bụi cây có ${WHO[PEEK[k]][1]}`, scene: box, targets: T,
        reshuffle: () => { const i = T.findIndex(t => t.ok), kids = [...line.children], at = kids.indexOf(T[i].el); line.insertBefore(T[i].el, at === 2 ? kids[0] : null); },
        ask: async again => { if (!again) await c.say(P.peek); await read(r, [k]); },
        explain: async t => { t.el.classList.add('up'); await c.say(chose(PEEK[t.x])); await hush(r, [k], k); t.el.classList.remove('up'); },
        brief: () => read(r, [k]),
        found: async t => { t.el.classList.add('up'); await c.say(isIt(PEEK[k])); },
      });
    };
    // một manh mối, tìm mọi bạn khớp
    const findAll = ([k, yes, no]) => () => {
      const r = row([k]), g = G.el('div', 'DVT-gr'), box = G.el('div', 'Q-stack'); box.append(r, g);
      const T = G.shuffle([...pick(yes.split(' '), 3), ...pick(no.split(' '), 3)]).map(a => { const el = G.el('button', 'DVT-an', pic(ART[a])); g.appendChild(el); return { el, a, ok: fits(a, k) }; });
      return c.tap({
        key: 'tim-' + k, label: `Tìm hết các bạn: ${CLUE[k][0]}`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => g.appendChild(t.el)),
        ask: async again => { if (!again) await c.say(P.all); await read(r, [k]); },
        explain: async t => { await c.lit(t.el, chose(t.a)); await hush(r, [k], k); }, brief: () => read(r, [k]),
      });
    };
    const home = () => c.sort({
      key: 'bay-boi', label: 'Phân loại: It can fly / It can swim',
      bins: ['fly', 'swim'].map(id => ({ id, html: `<span class="K3-p">${pic(ICON[id])}</span>` })),
      items: [...pick(['bird', 'butterfly', 'bat', 'plane'], 2), ...pick(['fish', 'turtle', 'frog', 'penguin'], 2)].map(a => ({ a, bin: fits(a, 'fly') ? 'fly' : 'swim', html: `<span class="K3-p">${pic(ART[a])}</span>` })),
      ask: async () => { await c.say(P.sort); for (const id of ['fly', 'swim']) await c.lit([...c.main.querySelectorAll('.Q-bin')].filter(e => e._o.id === id), en(id)); },
      show: it => c.say(isIt(it.a)),
      explain: (it, b, api) => c.lit(api.bins.filter(e => e._o.id === b.id), [en(b.id), ...why(b.id)]),
      brief: it => c.say(en(it.bin)),
    });
    // nghe rồi vẽ bạn lạ: chọn màu, tai, cánh
    const draw = (keys, col) => () => {
      const goal = { col, ears: keys.find(k => /ears/i.test(k)), wings: keys.find(k => /wings/i.test(k)) }, use = ['col', 'ears', 'wings'].filter(p => goal[p]);
      const CH = { col: ['red', 'blue', 'green'], ears: ['ears', 'shortEars'], wings: ['wings', 'noWings'] }, r = row(keys); let s = {}, pad, btn = {};
      const show = () => { pad.innerHTML = creature(s); Object.values(btn).forEach(b => b.classList.toggle('sel', s[b._p] === b._v)); }, set = (p, v) => { s[p] = v; show(); };
      const holds = k => k.startsWith('not') ? s.col !== k.slice(3).toLowerCase() : Object.values(s).includes(k);
      return c.make({
        key: 've-' + keys.join('-').toLowerCase(), label: `Nghe rồi vẽ: ${keys.map(k => CLUE[k][0]).join(' ')}`,
        build(host, api) {
          const lab = G.el('div', 'DVT-lab'), side = p => { const d = G.el('div', 'DVT-col'); CH[p].forEach(v => { const b = btn[v] = G.el('button', 'DVT-btn', pic(ICON[v])); b._p = p; b._v = v; api.on(b, () => set(p, v)); d.appendChild(b); }); return d; };
          pad = G.el('div', 'DVT-pad'); lab.append(side('col'), pad, ...use.slice(1).map(side)); host.append(r, lab); show();
        },
        ready: () => use.every(p => s[p]), check: () => { const k = keys.find(x => !holds(x)); return k || true; }, reset: () => { s = {}; show(); },
        solve: async fast => { for (const p of use) { set(p, goal[p]); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        wrong: () => { use.forEach(p => set(p, goal[p])); const p = use[use.length - 1]; if (lv === 3) set('col', keys[0].slice(3).toLowerCase()); else set(p, CH[p].find(v => v !== goal[p])); },
        ask: async again => { if (!again) await c.say(P.draw); await read(r, keys); },
        explain: k => hush(r, keys, k), brief: () => read(r, keys), after: () => c.say(P.drawn),
      });
    };
    // loại dần: mời về các bạn không khớp, chỉ giữ lại một bạn
    const clear = ([id, ks, others]) => () => {
      const keys = ks.split(' '), r = row(keys), g = G.el('div', 'DVT-gr five'), box = G.el('div', 'Q-stack'); box.append(r, g);
      const T = G.shuffle([id, ...others.split(' ')]).map(a => { const el = G.el('button', 'DVT-an', pic(ART[a])); g.appendChild(el); return { el, a, ok: a !== id }; });
      return c.tap({
        key: 'loai-' + id, label: `Loại dần: ${keys.map(k => CLUE[k][0]).join(' ')} → ${WHO[id][1]}`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => g.appendChild(t.el)),
        ask: async again => { if (!again) await c.say(P.out); await read(r, keys); },
        explain: async t => { await c.lit(t.el, chose(t.a)); await read(r, keys); await c.lit(t.el, P.stay); }, brief: () => read(r, keys),
        after: async () => { await c.lit(T.find(t => !t.ok).el, [isIt(id), P.fit]); },
      });
    };
    // tìm câu sai về một bạn
    const lie = ([id, ks, bad]) => () => c.choice({
        key: `sai-${id}`, label: `Tìm câu sai về ${WHO[id][1]}: ${CLUE[bad][0]}`, scene: G.el('div', 'K3-panel DVT-star', pic(ART[id])),
        options: [...ks.split(' '), bad].map(k => ({ k, ok: k === bad, cls: 'pic', html: `<span class="K3-p">${pic(ICON[k])}</span>` })),
        ask: async again => { if (!again) await c.say([P.lie, isIt(id)]); for (const e of [...c.main.querySelectorAll('.K3-cards .K3-card')]) await c.lit(e, en(e._o.k)); },
        explain: (o, el) => c.lit(el, [en(o.k), why(o.k)[0], P.yes]), brief: () => c.say(en(bad)),
        after: el => c.lit(el, why(bad)[1]),
      });
    const hue = pick(Object.keys(HUE), 3), ear = pick(['ears', 'shortEars'], 2), wing = pick(['wings', 'noWings'], 2);
    if (lv === 1) { const g = pick(EASY, 2), p = pick(Object.keys(PEEK), 2); return [guess(g[0], 2), peek(p[0]), draw([hue[0], ear[0]], hue[0]), peek(p[1]), guess(g[1])]; }
    if (lv === 2) { const g = pick(MID, 2); return [guess(g[0]), findAll(pick(ALL, 1)[0]), draw([hue[0], ear[0], wing[0]], hue[0]), home, guess(g[1]), draw([hue[1], ear[1], wing[1]], hue[1])]; }
    const not = h => 'not' + h[0].toUpperCase() + h.slice(1), o = pick(OUT, 2), g = pick(HARD.filter(q => !o.some(x => x[0] === q[0])), 2);
    return [guess(g[0]), clear(o[0]), lie(pick(LIE, 1)[0]), draw([not(hue[1]), not(hue[2]), pick([ear[0], wing[0]], 1)[0]], hue[0]), clear(o[1]), guess(g[1])];
  }

  G.Q.add({
    id: 'doanvat', area: 'en', skill: 'en.manhmoi', trains: ['en.ngay', 'kh.giacquan'],
    title: 'Ai Ở Sau Bụi Cây?', icon: '🌳', who: '🦉',
    story: (h, s) => `${h} ơi, ${s} ơi! Các bạn đang chơi trốn tìm trong rừng. Giúp bác cú tìm với!`,
    goals: ['Con nghe tiếng Anh, nhìn hình gợi ý rồi đoán nhé.', 'Lần này con nghe thật kỹ ba manh mối nhé.', 'Thử thách khó đây! Con nghe và loại dần như thám tử nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.keys(CLUE).flatMap(k => [en(k), ...why(k)]), ...Object.keys(WHO).flatMap(a => [isIt(a), chose(a)])])],
    _dvt: { ART, ICON, WHO, CLUE, fits, EASY, MID, HARD, OUT, ALL, LIE },
  });
})();


// ===== Nhiệm vụ "Biển Báo Kho Báu" (docanh) — bé TỰ đọc biển tiếng Anh (từ, cụm từ, câu) rồi làm theo để tìm kho báu =====
// Chữ trên biển không được đọc hộ khi hỏi. Mức 1, 2: chạm loa thì nghe từng âm; sai thì đánh vần đúng từ cần đọc lại.
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', x: 'ks' };
  const parts = w => w.match(/ck|ll|./g), pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0];

  // ---- hình (khung 100x100); đồ có màu nhận mã màu ----
  const HUE = { red: '#ef4444', black: '#3d3a4a', pink: '#ff9ccb' };
  const ART = {
    bus: f => `<rect x="4" y="22" width="92" height="54" rx="12" fill="${f}" ${L}/><path d="M13 32h20v18H13zM39 32h20v18H39zM65 32h22v34H65z" fill="#d6f3ff" ${L}/><circle cx="26" cy="78" r="11" fill="#777" ${L}/><circle cx="72" cy="78" r="11" fill="#777" ${L}/><path d="M9 62h48" stroke="#fff" stroke-width="5"/>`,
    hat: f => `<path d="M24 66Q22 18 50 18T76 66z" fill="${f}" ${L}/><path d="M23 52h54l2 14H21z" fill="#ffd23f" ${L}/><ellipse cx="50" cy="70" rx="46" ry="12" fill="${f}" ${L}/>`,
    cup: f => `<path d="M70 38h10q16 0 14 16t-26 16" fill="none" stroke="${K}" stroke-width="13"/><path d="M70 38h10q16 0 14 16t-26 16" fill="none" stroke="${f}" stroke-width="6"/><path d="M12 24h62l-6 54q-1 10-12 10H30q-11 0-12-10z" fill="${f}" ${L}/><ellipse cx="43" cy="25" rx="31" ry="9" fill="#fff" ${L}/><path d="M24 44l3 28" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>`,
    sock: f => `<path d="M34 8h36v44q0 8-8 14L42 84Q24 98 14 84T24 60l10-10z" fill="${f}" ${L}/><path d="M32 8h40v16H32z" fill="#fff" ${L}/><path d="M34 34h36M34 44h36" stroke="#fff" stroke-width="5"/>`,
    bag: f => `<path d="M32 36V24q0-14 18-14t18 14v12" fill="none" stroke="${K}" stroke-width="6"/><path d="M14 34h72l6 48q0 10-10 10H18Q8 92 8 82z" fill="${f}" ${L}/><path d="M36 54h28v16H36z" fill="#ffd23f" ${L}/>`,
    fish: f => `<path d="M66 50L95 26v48z" fill="${f}" ${L}/><ellipse cx="42" cy="50" rx="36" ry="25" fill="${f}" ${L}/><path d="M38 34q14 16 0 32" fill="none" stroke="#fff" stroke-width="4"/><circle cx="23" cy="45" r="6.5" fill="#fff" ${L}/><path d="M36 26q12-16 22 2z" fill="${f}" ${L}/>`,
    bed: () => `<path d="M6 22v64M94 46v40" ${L} stroke-width="9"/><path d="M8 54h84v22H8z" fill="#5aa9ff" ${L}/><path d="M12 42h26q6 0 6 12H10z" fill="#fff" ${L}/>`,
    box: () => `<path d="M12 36h76v52H12z" fill="#d9a066" ${L}/><path d="M12 36L4 20h38l8 16zM88 36l8-16H58l-8 16z" fill="#efc08a" ${L}/><path d="M42 36h16v18H42z" fill="#fff3d6"/>`,
    rock: () => `<path d="M8 84Q2 54 24 40Q36 14 60 22Q86 26 88 54Q100 66 94 84z" fill="#a3a6b8" ${L}/><path d="M30 52l16-10M58 40l14 8M60 68l18-6" stroke="#74768a" stroke-width="5" stroke-linecap="round"/>`,
    hill: () => `<path d="M2 86Q22 22 50 22T98 86z" fill="#6cc644" ${L}/><path d="M30 58q6-12 14-16M62 64q8 2 14 10" stroke="#418f2c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="52" cy="48" r="4" fill="#fff"/><circle cx="42" cy="72" r="4" fill="#ffd23f"/>`,
    log: () => `<path d="M24 34h58a14 22 0 0 1 0 44H24z" fill="#a9764a" ${L}/><ellipse cx="24" cy="56" rx="15" ry="22" fill="#e6bd8a" ${L}/><ellipse cx="24" cy="56" rx="7" ry="11" fill="none" stroke="#a9764a" stroke-width="4"/><path d="M52 46h20M56 60h24" stroke="#7a5030" stroke-width="4"/>`,
    hut: () => `<path d="M20 48h60v42H20z" fill="#ffd9a0" ${L}/><path d="M4 52L50 8l46 44z" fill="#e0a83e" ${L}/><path d="M28 44l10-18M50 46V20M72 44L62 26" stroke="#a87418" stroke-width="4"/><path d="M41 62h18v28H41z" fill="#8a5a3b" ${L}/>`,
    net: () => `<path d="M58 36L92 94" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M58 36L92 94" stroke="#e0a45c" stroke-width="6" stroke-linecap="round"/><path d="M6 26Q10 82 30 92Q52 80 62 26z" fill="#e2f5ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M20 34Q22 70 30 90M34 36V90M48 34Q44 66 32 90M9 48Q34 60 58 48M14 66Q32 76 52 66" fill="none" stroke="#5a9cc8" stroke-width="3"/><ellipse cx="34" cy="26" rx="29" ry="12" fill="#c4e6f7" stroke="${K}" stroke-width="6"/>`,
    doll: () => `<path d="M30 58q20-14 40 0l14 36H16z" fill="#ff7f8f" ${L}/><path d="M22 54q-4-46 28-46t28 46z" fill="#a9643a" ${L}/><circle cx="50" cy="38" r="20" fill="#ffd9b8" ${L}/><circle cx="43" cy="37" r="3.4" fill="${K}"/><circle cx="57" cy="37" r="3.4" fill="${K}"/><path d="M43 46q7 6 14 0" fill="none" ${L}/>`,
  };
  const EMO = { cat: '🐱', dog: '🐶', pig: '🐷', hen: '🐔', fox: '🦊', sun: '☀️', map: '🗺️', duck: '🦆', lock: '🔒', bell: '🔔' }, BASE = { bus: 'red', hat: 'black', cup: 'pink', sock: 'red', bag: 'pink' };
  const art = (w, col) => EMO[w] || ART[w](HUE[col || BASE[w]]);

  const PETS = ['cat', 'dog', 'pig', 'hen', 'fox'], THINGS = ['hat', 'cup', 'bag', 'bed', 'bus', 'map', 'sun', 'box'];
  const PHR = ['red bus', 'black hat', 'pink cup', 'red sock', 'black bag', 'pink hat', 'red cup', 'pink bag'].map(s => s.split(' ')), COLS = Object.keys(HUE), OBJ = ['bus', 'hat', 'cup', 'sock', 'bag'];
  const TWO = [['duck', 'sock', 'lock', 'rock'], ['bell', 'hill', 'doll']];
  // chỗ trong phòng: x, y là tâm trong khung 800x340
  const SPOT = [['on', 'bed', 235, 105], ['under', 'bed', 235, 262], ['on', 'box', 630, 88], ['in', 'box', 630, 246]].map(([p, n, x, y]) => ({ p, n, x, y, t: `${p} the ${n}` }));
  const CAST = ['cat', 'pig', 'hen'], HAS = ['cat', 'dog', 'pig'];
  const CLUE = { fish: ['It has a fin.', 'fin'], bus: ['I can sit in it.', 'sit'], hat: ['A man has it on.', 'man'] };
  const STEP = { hut: 'Run to the hut.', log: 'Hop on the log.', bell: 'Hit the bell.', net: 'Get the net.', rock: 'Dig at the rock.', hill: 'Dig at the hill.' };

  const P = {
    read: 'Con tự đọc biển nhé. Kho báu nấp sau hình nào?', hint: 'Khó quá thì con chạm loa để nghe từng âm nhé.', you: 'Con chọn', spell: 'Trên biển là từ khác. Mình đọc từng âm nhé.', blend: 'Con nối các âm lại nhé.', is: 'Từ này đọc là',
    kind: 'Con đọc từ, rồi đưa vào rổ con vật hay rổ đồ vật nhé.', kindX: 'Từ này không thuộc rổ đó. Mình đọc từng âm nhé.',
    list: 'Con đọc danh sách, rồi kéo đúng hai món vào rương nhé.', extra: 'Danh sách không ghi món này.', miss: 'Rương còn thiếu món ở dòng đang sáng.',
    col: 'Màu chưa khớp. Mình đọc từ chỉ màu nhé.', obj: 'Màu đúng rồi, nhưng đồ vật chưa khớp.',
    two: 'Biển nào ghi đúng tên của hình này?', pair: 'Hai chữ màu xanh chỉ đọc một âm.', need: 'Mình cần từ',
    put2: 'Con đọc biển, rồi đưa Vẹt tới đúng chỗ nhé.', put3: 'Con đọc câu, rồi đưa đúng bạn tới đúng chỗ nhé.', at: 'Con đã đặt ở', who: 'Chưa đúng bạn rồi. Mình đọc tên bạn ấy nhé.',
    on: 'nghĩa là ở trên.', in: 'nghĩa là ở trong.', under: 'nghĩa là ở dưới.',
    clue: 'Con đọc hai câu. Hình nào hợp với cả hai câu?', half: 'Màu đúng rồi, nhưng câu thứ hai chưa hợp.', fish: 'nghĩa là nó có vây.', bus: 'nghĩa là mình ngồi vào trong được.', hat: 'nghĩa là có người đang đội nó.',
    yn: 'Con đọc câu và nhìn hình. Đúng thì chọn dấu tích, sai thì chọn dấu chéo.', cmp: 'Con so từng từ trên biển với hình nhé.',
    bug: 'Vẹt viết nhầm một từ rồi! Con nhìn hình và tìm từ sai nhé.', fine: 'Từ này đúng với hình rồi.', fix: 'Sửa lại là đúng rồi!',
    go: 'Con đọc ba câu, rồi chạm các nơi theo đúng thứ tự nhé.', line: 'Mình đọc lại chỗ đang sáng nhé.', dig: 'Đào thôi! Kho báu đây rồi!',
    end: 'Con tự đọc biển và tìm ra kho báu rồi! Con đọc giỏi lắm!',
  };

  const wood = 'repeating-linear-gradient(0deg,#ffe9bd 0 26px,#fbdca2 26px 29px)';
  const CSS = `
.DA-sign,.q_docanh3 .Q-item.DA-line{background:${wood};border:6px solid #7a4a22;border-radius:22px;box-shadow:0 8px 0 #7a4a22;padding:6px 34px 10px;font-weight:900;font-size:60px;line-height:1.25;color:${K};display:flex;gap:.3em;align-items:center;justify-content:center;position:relative;white-space:nowrap}
.DA-sign.xl{font-size:124px;padding:8px 64px 16px;letter-spacing:4px}
.DA-sign.post{margin-bottom:90px}
.DA-sign.post:after{content:"";position:absolute;left:50%;top:100%;width:34px;height:110px;margin-left:-17px;background:#9a6233;border:6px solid #7a4a22;border-top:0;box-sizing:border-box;border-radius:0 0 8px 8px}
.q_docanh3 .gem{position:absolute;right:-46px;top:-56px;z-index:9;font-size:96px;letter-spacing:0;animation:K3-swap .5s}
.DA-w{border-radius:14px;padding:0 6px;transition:background .2s;display:inline-flex}
.DA-w b{font-weight:900;transition:transform .2s,color .2s;display:inline-block}
.DA-w b.t{color:#1467c4}
.DA-w.on,.DA-sign.on{background:#ffe14d}
.DA-w b.on{color:#d81e5b;transform:translateY(-8px) scale(1.25)}
.q_docanh3 .Q-item.DA-line{height:100px;min-width:0;font-size:46px;flex-direction:row;padding:0 22px;margin-right:104px}
.q_docanh3 .Q-item.DA-line.bad{background:#ffd0da}
.q_docanh3 .Q-item.DA-word{height:150px;min-width:260px;flex-direction:row;font-size:96px;background:${wood};border-color:#7a4a22;box-shadow:0 9px 0 #7a4a22}
.q_docanh3 .K3-card.pic{width:226px;height:216px}
.q_docanh3 .K3-card.pic .K3-p{width:178px;height:178px}
.q_docanh3 .K3-card.DA-txt{font-size:74px;background:${wood};border-color:#7a4a22;box-shadow:0 9px 0 #7a4a22}
.q_docanh3 .K3-card.DA-txt.ok{background:#d9ffc9}.q_docanh3 .K3-card.DA-txt.bad{background:#ffd0da}
.DA-top{display:flex;gap:44px;align-items:center;justify-content:center}
.DA-list{flex-direction:column;gap:14px;background:#fff8e4;border-color:${K};box-shadow:0 8px 0 ${K};padding:22px 26px;border-radius:14px 30px 14px 30px}
.DA-list .DA-sign{background:none;border:0;box-shadow:none;padding:0 12px;border-bottom:5px dashed #cdb88a;border-radius:10px;min-width:210px}
.DA-list .DA-sign.on{background:#ffe14d}
.DA-chest{width:370px;height:300px;position:relative}
.DA-chest>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.DA-in{position:absolute;left:28px;right:28px;top:98px;height:118px;display:flex;align-items:center;justify-content:center;gap:0}
.DA-chest.over>svg{filter:drop-shadow(0 0 14px #ffe14d)}
.DA-it{width:124px;height:124px;border-radius:26px;background:#fffaf0;border:5px solid ${K};padding:8px;box-sizing:border-box;position:relative;z-index:20;transition:background .2s}
.DA-it svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.DA-in .DA-it{width:102px;height:108px;background:none;border:0;padding:3px}
.DA-it.sel{background:#ffe14d;outline:7px solid #ff8a2b}
.DA-shelf{display:flex;gap:14px;align-items:center;padding:0 16px;min-height:136px;min-width:180px;border-radius:26px;background:rgba(122,74,34,.35);border:5px solid rgba(43,33,64,.5)}
.DA-room{position:relative;width:700px;height:298px;border-radius:26px;border:6px solid ${K};overflow:hidden;background:#cdeaf5;flex:none;margin-right:104px}
.DA-room>svg{position:absolute;inset:0;width:100%;height:100%}
.DA-sp{position:absolute;width:118px;height:98px;transform:translate(-50%,-50%);border:5px dashed transparent;border-radius:22px;background:none;padding:0;display:flex;align-items:center;justify-content:center}
button.DA-sp{border-color:#fff;background:rgba(255,255,255,.35)}
.DA-sp.over{background:#ffe14d}
.DA-sp svg,.DA-sp .DA-it{width:88px;height:88px;background:none;border:0;padding:0;outline:0}
.DA-sp.Q-lit{transform:translate(-50%,-50%) scale(1.08)!important}
.DA-pal{display:flex;align-items:center;gap:0;width:auto;padding:4px 26px}
.DA-pal svg{width:200px;height:200px;overflow:visible}.DA-pal svg+svg{width:170px;height:170px;margin-left:-12px}
.DA-plate{background:#fffaf0;border:5px solid ${K};border-radius:20px;padding:0 16px;min-width:92px;height:96px;font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;transition:background .2s}
.DA-plate.bad{background:#ffb3c2}
.DA-steps{display:flex;gap:10px;margin-right:30px}
.DA-steps .DA-sign{font-size:33px;padding:12px 8px 14px;gap:.1em}
.DA-steps .DA-w{padding:0 2px}
.DA-isle{position:relative;width:700px;height:326px;margin-right:104px;flex:none}
.DA-isle>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.DA-lm{position:absolute;width:112px;height:112px;margin:-56px;border:0;background:none;padding:0;border-radius:26px}
.DA-lm svg{width:100%;height:100%;overflow:visible}
.DA-lm i{position:absolute;right:-10px;top:-12px;width:46px;height:46px;border-radius:50%;background:#e2403a;border:4px solid #fff;color:#fff;font:900 30px/38px Nunito,Arial,sans-serif;text-align:center}
.DA-lm.on{background:rgba(255,255,255,.75)}
.q_docanh3 .g-locked:not(.K3-card){opacity:1;filter:none}
.DA-yn{font-size:92px;line-height:1}
`;
  const palm = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 0q10-90 34-150l16 6Q24-80 14 0z" fill="#b97a45" ${L}/>${[[-80, -120], [-60, -190], [40, -220], [120, -180], [120, -110]].map(([a, b]) => `<path d="M34-146Q${(a + 34) / 2} ${b - 34} ${a} ${b}Q${(a + 34) / 2 + 8} ${b + 8} 34-146z" fill="#3fa65a" ${L}/>`).join('')}<circle cx="28" cy="-138" r="10" fill="#7a4a22" ${L}/><circle cx="44" cy="-134" r="10" fill="#7a4a22" ${L}/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="docanhSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6ff"/><stop offset="1" stop-color="#e6f9ff"/></linearGradient></defs><rect width="1280" height="800" fill="url(#docanhSky)"/><circle cx="330" cy="120" r="46" fill="#ffe27a"/><path d="M0 330h1280v200H0z" fill="#38b2d8"/><path d="M0 380q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" stroke="#8fe0f2" stroke-width="6"/>
<g transform="translate(1110 330)"><path d="M-60 0h150l-24 46H-34z" fill="#a9643a" ${L}/><path d="M14 0v-104" ${L}/><path d="M20-98q52 20 50 78H20z" fill="#fff" ${L}/><path d="M8-84Q-34-60-36-20H8z" fill="#ffd9d9" ${L}/><path d="M14-104h34l-10 10 10 10H14z" fill="${K}"/></g>
<path d="M0 480Q320 410 640 450T1280 440V800H0z" fill="#ffe2a0"/><path d="M0 620q500-60 1280 10v170H0z" fill="#f7cf82"/>${palm(110, 520, 1.05)}${palm(1190, 690, 1.2)}<path d="M200 720l14-8 12 10 12-10 14 8-10 14h-32z" fill="#ff8f6b" ${L}/></svg>`;
  const ROOM = `<svg viewBox="0 0 800 340" preserveAspectRatio="none"><rect width="800" height="250" fill="#cdeaf5"/><path d="M0 250h800v90H0z" fill="#e0b27c"/><path d="M0 250h800" ${L}/><circle cx="430" cy="82" r="44" fill="#8fd3f0" ${L} stroke-width="9"/><path d="M388 92q21-12 42 0t42 0" stroke="#fff" stroke-width="6" fill="none"/>
<path d="M48 58h30v262H48zM396 128h26v192h-26z" fill="#a9643a" ${L}/><path d="M74 158h326v48H74z" fill="#4f8ff0" ${L}/><path d="M76 158q0-26 26-26h50q24 0 24 26z" fill="#fff" ${L}/><path d="M200 158v48M260 158v48M320 158v48" stroke="#9cc4ff" stroke-width="8"/><path d="M78 210h318v106H78z" fill="${K}" opacity=".16"/>
<path d="M530 142l-42 26v166l42-14zM730 142l42 26v166l-42-14z" fill="#f0c78f" ${L}/><path d="M530 142h200v178H530z" fill="#dba563" ${L}/><path d="M544 160h172v148H544z" fill="#7d5530" ${L}/><path d="M544 308l22-22h128l22 22z" fill="#a87642" ${L}/><path d="M612 142h36v18h-36z" fill="#fff3d6" ${L}/></svg>`;
  const CHEST = `<svg viewBox="0 0 370 300"><path d="M22 96Q20 10 80 10h210q60 0 58 86z" fill="#b8743c" ${L} stroke-width="6"/><path d="M80 12v84M290 12v84" stroke="#ffd23f" stroke-width="16"/><path d="M14 92h342v128H14z" fill="#5a3517" ${L} stroke-width="6"/><path d="M8 214h354v78H8z" fill="#c98446" ${L} stroke-width="6"/><path d="M80 216v74M290 216v74" stroke="#ffd23f" stroke-width="16"/><path d="M160 204h50v44q-25 18-50 0z" fill="#ffd23f" ${L}/><circle cx="185" cy="226" r="7" fill="${K}"/></svg>`;

  // chữ: mỗi từ một ô, mỗi âm một thẻ b (ck, ll chung một thẻ)
  const word = w => `<span class="DA-w" data-w="${w.replace(/\W/g, '').toLowerCase()}">${parts(w).map(x => `<b${/^(ck|ll)$/.test(x) ? ' class="t"' : ''}>${x}</b>`).join('')}</span>`;
  const text = s => s.split(' ').map(word).join(''), sign = (s, cls = '') => G.el('div', 'DA-sign ' + cls, text(s));
  const wEl = (box, w) => box.querySelector(`[data-w="${w}"]`), stack = (...e) => { const b = G.el('div', 'Q-stack'); b.append(...e); return b; };
  const gem = el => { el.insertAdjacentHTML('beforeend', `<span class="gem">${one(['💎', '👑', '💰', '💍'])}</span>`); G.sfx('pop'); };
  const room = tag => { const r = G.el('div', 'DA-room', ROOM), at = {}; SPOT.forEach(s => { const e = G.el(tag, 'DA-sp'); e.style.left = s.x / 8 + '%'; e.style.top = s.y / 3.4 + '%'; e._s = s; r.appendChild(e); at[s.t] = e; }); return { r, at }; };

  function rounds(c, lv) {
    let hinted = false;
    const hint = async re => { if (!re && !hinted) { hinted = true; await c.say(P.hint); } };
    // đánh vần một từ: từng âm sáng lên; không đọc cả từ (để bé tự nối)
    const spell = async (box, w) => {
      const el = wEl(box, w), bs = [...el.children]; el.classList.add('on');
      const ps = parts(w); for (let i = 0; i < ps.length; i++) { bs[i].classList.add('on'); await c.say(EN(SND[ps[i]])); await c.nap(220); bs[i].classList.remove('on'); }
      el.classList.remove('on');
    };
    const flash = async (box, w, t) => { const e = wEl(box, w); e.classList.add('on'); await c.say(t); e.classList.remove('on'); };
    const lineOn = async (el, t) => { el.classList.add('on'); await c.say(t); el.classList.remove('on'); };
    const isW = (box, w) => flash(box, w, [P.is, EN(w)]);

    // 1) biển một từ -> chọn hình
    const wordQ = w => () => {
      const s = sign(w, 'xl post'), far = G.shuffle([...PETS, ...THINGS].filter(x => x[0] !== w[0] && x.slice(-2) !== w.slice(-2))), a = far[0], b = far.find(x => x[0] !== a[0]);
      return c.choice({
        key: 'tu-' + w, label: 'Tự đọc từ ' + w, scene: s, options: [w, a, b].map(x => ({ x, ok: x === w, cls: 'pic', html: card(art(x)) })),
        ask: async re => { await c.say(P.read); await hint(re); if (re) await spell(s, w); },
        explain: async o => { await c.say([P.you, EN(o.x)]); await c.say(P.spell); await spell(s, w); await c.say(P.blend); },
        brief: () => isW(s, w), after: async el => { gem(el); await c.say(EN(w)); },
      });
    };
    // 2) đọc từ, cho vào rổ con vật / đồ vật
    const kindQ = () => {
      const bin = (id, l, t) => ({ id, html: `<span style="display:flex;gap:4px">${l.map(w => `<span class="K3-p" style="width:100px;height:100px">${pic(art(w))}</span>`).join('')}</span>${t}` });
      return c.sort({
        key: 'loai-tu', label: 'Đọc từ, phân loại con vật và đồ vật', bins: [bin(1, ['cat', 'dog'], 'Con vật'), bin(0, ['hat', 'cup'], 'Đồ vật')],
        items: [...pick(['pig', 'hen', 'fox'], 2), ...pick(['bag', 'bed', 'bus', 'map'], 2)].map(w => ({ w, bin: PETS.includes(w) ? 1 : 0, cls: 'DA-word', html: word(w) })),
        ask: async re => { await c.say(P.kind); if (re) { const e = c.main.querySelector('.Q-item .DA-w'); await spell(e.parentNode, e.dataset.w); } },
        explain: async (it, bin, api) => { await c.say(P.kindX); await spell(api.el, it.w); await c.say(P.blend); },
        brief: (it, bin, api) => isW(api.el, it.w), placed: async (it, api) => { const g = api.bins.find(e => e._o.id === it.bin).querySelector('.Q-got'), e = G.el('span', 'K3-p', pic(art(it.w))); g.lastChild.replaceWith(e); await c.say(EN(it.w)); },
      });
    };
    // 3) đọc danh sách, bỏ đúng hai món vào rương. want, more: [[màu | null, tên]]
    const listQ = (want, more) => () => {
      const name = x => (x[0] ? `a ${x[0]} ${x[1]}` : x[1]), said = x => x.filter(Boolean).map(EN), id = x => x.filter(Boolean).join('-');
      let chest, bag, shelf, its, lines;
      const inside = () => [...bag.children], home = () => its.forEach(e => shelf.appendChild(e)), get = x => its.find(e => e._x === x);
      const move = (e, t) => { if (t === chest && inside().length < 2) bag.appendChild(e); else if (t === shelf) shelf.appendChild(e); };
      const lack = () => want.findIndex(x => get(x).parentNode !== bag);
      // từ đầu tiên giúp phân biệt món thiếu với món lấy nhầm
      const key = (x, y) => (x[0] && (!y || y[0] !== x[0] || y[1] === x[1]) ? x[0] : x[1]);
      return c.make({
        key: 'ruong-' + want.map(id).join('-'), label: 'Đọc danh sách: ' + want.map(name).join(', '),
        build(host, api) {
          lines = want.map(x => sign(name(x))); const list = G.el('div', 'DA-sign DA-list'); list.append(...lines);
          chest = G.el('div', 'DA-chest', CHEST); bag = G.el('div', 'DA-in'); chest.appendChild(bag);
          const top = G.el('div', 'DA-top'); top.append(list, chest); top.style.marginRight = '104px'; host.append(top); shelf = G.el('div', 'DA-shelf');
          its = G.shuffle([...want, ...more]).map(x => { const e = G.el('button', 'DA-it', pic(art(x[1], x[0]))); e._x = x; return api.drag(e, { targets: () => [chest, shelf], drop: t => move(e, t), tap: () => move(e, e.parentNode === bag ? shelf : chest) }); });
          home(); api.row.style.alignItems = 'center'; api.row.appendChild(shelf);
        },
        ready: () => inside().length === 2, check: () => (lack() < 0 ? true : { i: lack(), e: inside().find(e => !want.includes(e._x)) }), reset: () => inside().forEach(e => { if (!want.includes(e._x)) shelf.appendChild(e); }),
        solve: async fast => { for (const x of want) { inside().forEach(e => { if (!want.includes(e._x)) shelf.appendChild(e); }); if (get(x).parentNode !== bag) bag.appendChild(get(x)); if (!fast) { G.sfx('pop'); await lineOn(lines[want.indexOf(x)], said(x)); } } },
        wrong: () => { home(); bag.append(get(want[0]), get(more[0])); },
        ask: async re => { await c.say(P.list); await hint(re); if (re) for (let i = 0; i < 2; i++) for (const w of want[i].filter(Boolean)) await spell(lines[i], w); },
        explain: async r => { await c.lit(r.e, [P.you, ...said(r.e._x)]); await c.say(P.extra); const x = want[r.i], k = key(x, r.e._x); await lineOn(lines[r.i], P.miss); await spell(lines[r.i], k); await c.say(P.blend); },
        brief: r => lineOn(lines[r.i], P.miss),
        after: async () => { for (let i = 0; i < 2; i++) await lineOn(lines[i], EN(name(want[i]))); gem(lines[0].parentNode); await c.nap(500); },
      });
    };
    // 4) cụm từ có màu -> chọn hình
    const phraseQ = ([col, n]) => () => {
      const t = `a ${col} ${n}`, s = sign(t, 'xl post'), c2 = one(COLS.filter(x => x !== col)), n2 = one(OBJ.filter(x => x !== n)); s.style.fontSize = '100px'; s.style.padding = '8px 40px 16px';
      return c.choice({
        key: `cum-${col}-${n}`, label: 'Tự đọc cụm từ ' + t, scene: s, options: [[col, n], [c2, n], [col, n2]].map((x, i) => ({ x, ok: !i, cls: 'pic', html: card(art(x[1], x[0])) })),
        ask: async re => { await c.say(P.read); await hint(re); if (re) { await spell(s, col); await spell(s, n); } },
        explain: async o => { await c.say([P.you, ...o.x.map(EN)]); const bad = o.x[0] !== col; await c.say(bad ? P.col : P.obj); await spell(s, bad ? col : n); await c.say(P.blend); },
        brief: async o => isW(s, o.x[0] !== col ? col : n), after: async el => { gem(el); await c.say(EN(t)); },
      });
    };
    // 5) hình -> chọn biển viết đúng (ck, ll)
    const twoQ = set => () => {
      const [w, ...o] = pick(set, 3), box = G.el('div', 'K3-panel', `<span class="K3-p" style="width:230px;height:230px">${pic(art(w))}</span>`);
      return c.choice({
        key: 'haichu-' + w, label: `Tìm chữ ${w} (hai chữ một âm)`, skill: 'ph.doi', scene: box, options: [w, ...o].map(x => ({ x, ok: x === w, cls: 'DA-txt', html: word(x) })),
        ask: async re => { await c.say([P.two, ...(re ? [EN(w)] : [])]); await c.say(P.pair); },
        explain: async (x, el) => { await spell(el, x.x); await c.say([P.is, EN(x.x)]); await c.say([P.need, EN(w)]); for (const p of parts(w)) { await c.say(EN(SND[p])); await c.nap(200); } },
        brief: () => c.say([P.need, EN(w)]), after: async el => { await spell(el, w); await c.say(EN(w)); },
      });
    };
    // 6) đọc rồi đặt đúng chỗ. who = null: cụm từ, chỉ có Vẹt; who = tên: câu, phải chọn đúng bạn
    const putQ = (sp, who) => () => {
      const s = sign(who ? `The ${who} is ${sp.t}.` : sp.t), cast = who ? G.shuffle(CAST) : ['vet'], full = who ? [EN(`The ${who} is`), EN(sp.t)] : [EN(sp.t)]; s.style.fontSize = who ? '56px' : '68px'; let R, shelf, its, sel;
      const placed = () => its.find(e => e.parentNode !== shelf), home = () => its.forEach(e => shelf.appendChild(e)), mark = e => { sel = e; its.forEach(x => x.classList.toggle('sel', who && x === e)); };
      const put = (e, t) => { if (!t) return; const p = placed(); if (p && p !== e) shelf.appendChild(p); t.appendChild(e); mark(null); };
      const need = () => its.find(e => e._w === (who || 'vet')), bad = SPOT.find(x => x !== sp && (x.p === sp.p || x.n === sp.n));
      const whereX = async g => { const k = g.n !== sp.n ? sp.n : sp.p; if (k === sp.p) await flash(s, k, [EN(k), P[k]]); else { await spell(s, k); await c.say(P.blend); } };
      return c.make({
        key: `dat-${who ? who + '-' : ''}${sp.p}-${sp.n}`, label: 'Đọc và đặt đúng chỗ: ' + (who ? `The ${who} is ${sp.t}` : sp.t),
        build(host, api) {
          R = room('button'); shelf = G.el('div', 'DA-shelf'); host.append(s, R.r); s.style.marginRight = '104px'; const spots = Object.values(R.at);
          its = cast.map(w => { const e = G.el('button', 'DA-it', pic(w === 'vet' ? '🦜' : art(w))); e._w = w; return api.drag(e, { targets: () => [...spots, shelf], drop: t => put(e, t), tap: () => (e.parentNode === shelf ? mark(e) : put(e, shelf)) }); });
          spots.forEach(t => api.on(t, () => { const e = sel || (who ? placed() : its[0]); if (e && e.parentNode !== t) put(e, t); }));
          home(); api.row.style.alignItems = 'center'; api.row.appendChild(shelf);
        },
        ready: () => !!placed(), check: () => { const p = placed(), g = p.parentNode._s; return p !== need() ? { w: p._w } : g === sp || { g }; }, reset: () => { home(); mark(null); },
        solve: async fast => { home(); if (!fast) await c.say(full); put(need(), R.at[sp.t]); if (!fast) { G.sfx('pop'); await c.nap(500); } }, wrong: () => { home(); put(need(), R.at[bad.t]); },
        ask: async re => { await c.say(who ? P.put3 : P.put2); if (!who) await hint(re); if (re) { if (who) await spell(s, who); if (sp.p === 'under') await isW(s, 'under'); else await spell(s, sp.p); await spell(s, sp.n); } },
        explain: async r => { if (r.w) { await c.say([P.you, EN(r.w)]); await c.say(P.who); await spell(s, who); await c.say(P.blend); return; } await c.say([P.at, EN(r.g.t)]); await c.say(P.line); await whereX(r.g); },
        brief: r => (r.w ? isW(s, who) : flash(s, r.g.n !== sp.n ? sp.n : sp.p, [P.is, EN(r.g.n !== sp.n ? sp.n : sp.p)])),
        after: async () => { gem(s); await lineOn(s, full); },
      });
    };
    // 7) hai manh mối -> suy ra đồ vật
    const clueQ = () => {
      const col = one(COLS), n = one(Object.keys(CLUE)), a = sign(`It is ${col}.`), b = sign(CLUE[n][0]), n2 = one(Object.keys(CLUE).filter(x => x !== n)), c2 = one(COLS.filter(x => x !== col)), t1 = EN(`It is ${col}.`), t2 = EN(CLUE[n][0]);
      [a, b].forEach(e => { e.style.fontSize = '72px'; });
      return c.choice({
        key: `manhmoi-${col}-${n}`, label: `It is ${col}. ${CLUE[n][0]}`, scene: stack(a, b), options: [[col, n], [c2, n], [col, n2]].map((x, i) => ({ x, ok: !i, cls: 'pic', html: card(art(x[1], x[0])) })),
        ask: async re => { await c.say(P.clue); if (re) { await spell(a, col); await flash(b, CLUE[n][1], t2); } },
        explain: async o => { if (o.x[0] !== col) { await c.say(P.col); await spell(a, col); await c.say(P.blend); } else { await c.say(P.half); await lineOn(b, t2); await lineOn(b, P[n]); } },
        brief: async o => (o.x[0] !== col ? isW(a, col) : lineOn(b, [t2, P[n]])), after: async el => { gem(el); await lineOn(a, t1); await lineOn(b, t2); },
      });
    };
    // 8) câu đúng hay sai so với hình
    const ynQ = () => {
      const { r, at } = room('div'), sp = pick(SPOT, 3), pos = Object.fromEntries(CAST.map((w, i) => [w, sp[i]])), S = (w, p) => ({ w, p, bin: p === pos[w] ? 'y' : 'n', cls: 'DA-line', html: text(`The ${w} is ${p.t}.`) }), real = w => [EN(`The ${w} is`), EN(pos[w].t)];
      CAST.forEach(w => { at[pos[w].t].innerHTML = pic(art(w)); });
      const w = G.shuffle([...CAST]), no = x => S(x, one(SPOT.filter(p => p !== pos[x] && (p.n === pos[x].n || p.p === pos[x].p))));
      return c.sort({
        key: 'dung-sai', label: 'Câu đúng hay sai so với hình (Yes / No)', scene: r, bins: [{ id: 'y', html: '<span class="DA-yn" style="color:#2f9e2f">✔</span>Yes' }, { id: 'n', html: '<span class="DA-yn" style="color:#d8302b">✖</span>No' }],
        items: [S(w[0], pos[w[0]]), S(w[1], pos[w[1]]), no(w[2]), no(w[0])],
        ask: () => c.say(P.yn), explain: async it => { await c.lit(at[pos[it.w].t], EN(pos[it.w].t)); await c.say(P.cmp); },
        brief: async (it, bin, api) => { await lineOn(api.el, [EN(`The ${it.w} is`), EN(it.p.t)]); await c.lit(at[pos[it.w].t], real(it.w)); },
        placed: async it => { await c.say(EN(it.bin === 'y' ? 'Yes!' : 'No!')); await c.lit(at[pos[it.w].t], real(it.w)); },
      });
    };
    // 9) tìm từ viết nhầm: The [dog] has a [red] [hat]
    const bugQ = ([col, n], at) => () => {
      const who = one(HAS), ok = [who, col, n], alt = [one(HAS.filter(x => x !== who)), one(COLS.filter(x => x !== col)), one(OBJ.filter(x => x !== n))], show = ok.map((x, i) => (i === at ? alt[i] : x)), full = [EN(`The ${who} has`), EN(`a ${col} ${n}`)];
      const s = G.el('div', 'DA-sign'), T = show.map((w, i) => { const el = G.el('button', 'DA-plate', word(w)); return { el, w, ok: i === at }; }), plain = t => G.el('span', '', t);
      s.append(plain('The'), T[0].el, plain('has'), plain('a'), T[1].el, T[2].el); s.style.padding = '14px 22px'; s.style.fontSize = '54px'; s.style.gap = '12px';
      const p = G.el('div', 'K3-panel DA-pal', pic(art(who)) + pic(art(n, col))), sc = stack(p, s); sc.style.paddingBottom = '60px';
      return c.tap({
        key: `loi-${show.join('-')}`, label: `Tìm từ sai: The ${show[0]} has a ${show[1]} ${show[2]}`, scene: sc, targets: T,
        ask: async re => { await c.say(P.bug); if (re) for (const w of show) await spell(s, w); },
        explain: async t => { await c.lit(t.el, [P.is, EN(t.w)]); await c.say(P.fine); await c.say(P.cmp); }, brief: () => c.say(full),
        found: async t => { await c.say([P.is, EN(t.w)]); t.el.innerHTML = word(ok[at]); G.sfx('pop'); await c.say(P.fix); }, after: async () => { await c.say(full); gem(s); },
      });
    };
    // 10) làm theo ba câu chỉ dẫn trên đảo
    const routeQ = () => {
      const path = [...pick(['hut', 'log', 'bell', 'net'], 2), one(['rock', 'hill'])], XY = G.shuffle([[118, 92], [350, 78], [580, 96], [130, 236], [360, 226], [590, 238]]), lines = path.map(w => sign(STEP[w]));
      let lm, trail, way = [];
      const draw = () => { Object.values(lm).forEach(e => { e.classList.remove('on'); const i = e.querySelector('i'); if (i) i.remove(); }); way.forEach((w, k) => { lm[w].classList.add('on'); lm[w].insertAdjacentHTML('beforeend', `<i>${k + 1}</i>`); }); trail.setAttribute('d', way.map((w, k) => (k ? 'L' : 'M') + lm[w]._p.join(' ')).join('')); };
      const set = l => { way = l; draw(); };
      return c.make({
        key: 'duong-' + path.join('-'), label: 'Làm theo ba câu: ' + path.map(w => STEP[w]).join(' '),
        build(host, api) {
          const st = G.el('div', 'DA-steps'); st.append(...lines);
          const m = G.el('div', 'DA-isle', `<svg viewBox="0 0 700 326"><path d="M30 60Q80-6 220 8T520 6Q690 0 692 130T640 306Q520 334 350 318T60 312Q-24 220 30 60z" fill="#bfe58f" stroke="#fff" stroke-width="10"/><path class="tr" fill="none" stroke="#e2403a" stroke-width="9" stroke-dasharray="4 18" stroke-linecap="round"/></svg>`); trail = m.querySelector('.tr'); lm = {};
          Object.keys(STEP).forEach((w, i) => { const e = lm[w] = G.el('button', 'DA-lm', pic(art(w))); e._p = XY[i]; e.style.left = XY[i][0] + 'px'; e.style.top = XY[i][1] + 'px'; m.appendChild(e); api.on(e, () => { if (way.includes(w)) set(way.slice(0, way.indexOf(w))); else if (way.length < 3) set([...way, w]); }); });
          host.append(st, m);
        },
        ready: () => way.length === 3, check: () => { const i = path.findIndex((w, k) => way[k] !== w); return i < 0 || { i, got: way[i] }; }, reset: () => set(way.slice(0, Math.max(0, path.findIndex((w, k) => way[k] !== w)))),
        solve: async fast => { set([]); for (const w of path) { if (!fast) await lineOn(lines[path.indexOf(w)], EN(STEP[w])); set([...way, w]); if (!fast) G.sfx('pop'); } }, wrong: () => set([path[1], path[0], path[2]]),
        ask: async re => { await c.say(P.go); if (re) for (let i = 0; i < 3; i++) await spell(lines[i], path[i]); },
        explain: async r => { await c.lit(lm[r.got], [P.you, EN(r.got)]); await lineOn(lines[r.i], P.line); await spell(lines[r.i], path[r.i]); await c.say(P.blend); }, brief: r => lineOn(lines[r.i], EN(STEP[path[r.i]])),
        after: async () => { for (let i = 0; i < 3; i++) { lm[path[i]].classList.add('Q-lit'); await lineOn(lines[i], EN(STEP[path[i]])); lm[path[i]].classList.remove('Q-lit'); } lm[path[2]].innerHTML = pic('💰'); G.sfx('pop'); await c.say(P.dig); },
      });
    };

    if (lv === 1) {
      const w = G.shuffle(['cat', 'dog', 'pig', 'hen', 'fox', 'hat', 'cup', 'bag', 'bed', 'bus', 'map', 'sun']), use = w.splice(0, 2), one1 = () => { const l = w.splice(0, 2), m = w.filter(x => x[0] !== l[0][0] && x[0] !== l[1][0]).slice(0, 2); return listQ(l.map(x => [null, x]), m.map(x => [null, x])); };
      return [wordQ(use[0]), one1(), kindQ, wordQ(use[1]), one1()];
    }
    const ph = G.shuffle([...PHR]);
    if (lv === 2) {
      const sp = G.shuffle([...SPOT]), a = ph[2], b = ph.slice(3).find(x => x[0] !== a[0] && x[1] !== a[1]);
      return [phraseQ(ph[0]), putQ(sp[0]), twoQ(one(TWO)), listQ([a, b], [[b[0], a[1]], [a[0], b[1]]]), phraseQ(ph[1]), putQ(sp.find(x => x.n !== sp[0].n))];
    }
    const at = pick([0, 1, 2], 2);
    return [clueQ, putQ(one(SPOT), one(CAST)), bugQ(ph[0], at[0]), ynQ, bugQ(ph[1], at[1]), routeQ];
  }

  G.Q.add({
    id: 'docanh', area: 'phonics', skill: 'ph.cau', trains: ['ph.cau', 'ph.doi'], title: 'Biển Báo Kho Báu', icon: '🏴‍☠️', who: '🦜',
    story: (h, s) => `${h} ơi, ${s} ơi! Biển báo chỉ đường tới kho báu, mà Vẹt chưa biết đọc. Giúp Vẹt nhé!`,
    goals: ['Mỗi biển có một từ. Mình tự đọc từng từ nhé.', 'Biển dài hơn rồi. Mình tự đọc cả cụm từ nhé.', 'Thử thách khó đây! Mình đọc cả câu rồi làm theo nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(SND).map(EN), ...[...PETS, ...THINGS, ...TWO[0], ...TWO[1], 'hut', 'net', 'log', ...COLS, 'on', 'in', 'under'].map(EN),
      ...PHR.map(x => EN(`a ${x.join(' ')}`)), ...SPOT.map(s => EN(s.t)), ...CAST.map(w => EN(`The ${w} is`)), ...HAS.map(w => EN(`The ${w} has`)), ...COLS.map(x => EN(`It is ${x}.`)), ...Object.values(CLUE).map(x => EN(x[0])), ...Object.values(STEP).map(EN), EN('Yes!'), EN('No!')])],
  });
})();

