// ===== Nhiệm vụ "Đài Quan Sát Cụ Rùa" (datda) — mặt đất: nước, đá, đất; Mặt Trời là ngôi sao; ngày xưa nghĩ gì, ngày nay biết gì =====
(function () {
  const { card, pic, stars } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], em = (e, x = 50, y = 80, s = 80) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`, g = (a, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`;
  const SUN = Array.from({ length: 12 }, (_, i) => `<path d="M50 3V13" stroke="#ff9d1f" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`).join('') + `<circle cx="50" cy="50" r="31" fill="#ffd23f" ${st}/>`;
  const EARTH = `<circle cx="50" cy="50" r="44" fill="#3fa9f5" ${st}/><path d="M20 32q12-16 28-12 6 10-6 16 2 12-10 12-10-6-12-16zM60 54q14-6 22 4 0 16-14 22-12-8-8-26zM28 68q10-2 14 8-6 8-16 0z" fill="#63c755" stroke="${K}" stroke-width="2.500" stroke-linejoin="round"/>`;
  const MOON = `<circle cx="50" cy="50" r="40" fill="#e9e6da" ${st}/><circle cx="36" cy="38" r="9" fill="#c3bda8"/><circle cx="64" cy="58" r="12" fill="#c3bda8"/><circle cx="60" cy="27" r="5" fill="#c3bda8"/>`;
  const STAR = `<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="#ffe14d" ${st}/>`;
  const FLAT = `<path d="M4 46V58Q50 92 96 58V46" fill="#a9643a" ${st}/><ellipse cx="50" cy="46" rx="46" ry="18" fill="#3fa9f5" ${st}/><path d="M22 44q14-12 30-8 14 2 10 10-14 8-30 6-10-2-10-8z" fill="#63c755" stroke="${K}" stroke-width="2.500"/>`;
  const CUBE = `<path d="M10 30L50 12 90 30 50 48Z" fill="#7fd0ff" ${st}/><path d="M10 30V74L50 94V48Z" fill="#3fa9f5" ${st}/><path d="M90 30V74L50 94V48Z" fill="#2f86cf" ${st}/><path d="M20 46q12 0 18 14-2 14-12 8-8-8-6-22zM60 60q10-12 20-10-2 14-12 18-8 0-8-8z" fill="#63c755" stroke="${K}" stroke-width="2.500"/>`;
  const ring = (a, b) => `<rect x="2" y="2" width="96" height="96" rx="16" fill="#33357e" ${st}/><circle cx="46" cy="54" r="34" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>${g(a, 27, 35, .38)}${g(b, 58, 12, .34)}`;
  const rock = `<path d="M8 90Q4 60 30 48Q48 30 68 46Q96 56 92 90Z" fill="#a3a3b0" ${st}/><path d="M32 62Q44 50 56 56M66 74L80 70" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  const THING = {
    soi: ['da', `<ellipse cx="30" cy="70" rx="24" ry="17" fill="#a3a3b0" ${st}/><ellipse cx="68" cy="74" rx="26" ry="16" fill="#c4bccb" ${st}/><ellipse cx="50" cy="46" rx="24" ry="16" fill="#8f93a8" ${st}/>`], chong: ['da', `<ellipse cx="50" cy="78" rx="42" ry="17" fill="#8f93a8" ${st}/><ellipse cx="50" cy="50" rx="30" ry="14" fill="#c4bccb" ${st}/><ellipse cx="50" cy="26" rx="19" ry="12" fill="#a3a3b0" ${st}/>`], tang: ['da', rock],
    dong: ['dat', `<path d="M4 92Q14 74 26 70 34 46 48 48 62 44 68 66 84 72 94 92Z" fill="#8a5630" ${st}/><g fill="#5f3719"><circle cx="32" cy="80" r="4"/><circle cx="48" cy="62" r="4"/><circle cx="60" cy="82" r="5"/></g><path d="M70 62L88 12M80 8L96 14" ${st} stroke-width="7"/><path d="M60 56L80 63Q76 88 62 88 52 78 60 56Z" fill="#c9c4dd" ${st}/>`], luong: ['dat', `<path d="M4 92Q8 58 22 58T40 74Q42 58 54 58T70 74Q74 58 84 58T96 92Z" fill="#8a5630" ${st}/>${[21, 54, 85].map(x => `<path d="M${x} 58V44M${x} 48q-12 0-12-14 12 0 12 14 0-14 12-14 0 14-12 14" fill="#6fd04e" ${st}/>`).join('')}`], giun: ['dat', `<path d="M4 40Q50 24 96 40V94H4Z" fill="#8a5630" ${st}/><path d="M22 72q12-22 24 0t26-6" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M22 72q12-22 24 0t26-6" fill="none" stroke="#ff9fb0" stroke-width="8" stroke-linecap="round"/>`],
    song: ['nuoc', em('🌊')], giot: ['nuoc', em('💧')], muasong: ['nuoc', `<rect x="4" y="14" width="92" height="78" rx="12" fill="#7ed06a" ${st}/><path d="M34 14Q70 34 42 54T54 92H84Q64 72 80 52T62 14Z" fill="#3fa9f5" ${st}/>`],
  };
  const P = {
    what: 'Mặt Trời thật ra là gì?', oStar: 'Một ngôi sao.', oBall: 'Một quả bóng.', oLamp: 'Một cái đèn.', wBall: 'Quả bóng không tự toả sáng.', wLamp: 'Đèn là do người làm ra.', starY: 'Mặt Trời là ngôi sao gần mình nhất.',
    sort: 'Đây là đá, đất hay nước?', da: 'Đây là đá, cứng lắm.', dat: 'Đây là đất, cây mọc được.', nuoc: 'Đây là nước, chảy được.',
    day: 'Con xoay Trái Đất cho nhà có ban ngày nhé.', night: 'Con xoay Trái Đất cho nhà có ban đêm nhé.', isDay: 'Nhà đang ở phía sáng.', isNight: 'Nhà đang ở phía tối.', half: 'Nhà đang ở giữa sáng và tối. Con xoay thêm nhé.', spin: 'Trái Đất tự xoay, nên có ngày và đêm.', face: 'Phía nhìn về Mặt Trời là ban ngày.',
    dig: 'Đào xuống thì gặp gì? Con xếp từ trên xuống nhé.', l0: 'Trên cùng là cỏ cây.', l1: 'Dưới cỏ là đất.', l2: 'Sâu bên dưới là đá.',
    ship: 'Con nhìn tàu đi xa dần nhé.', shape: 'Vậy Trái Đất hình gì?', curve: 'Thân tàu khuất trước, vì mặt biển cong.', wFlat: 'Nếu phẳng, tàu chỉ nhỏ dần thôi.', wCube: 'Trái Đất không có góc nhọn.', round: 'Trái Đất tròn như quả bóng.',
    p7: 'Bản đồ có mười ô. Con tô bảy ô nước nhé.', p3: 'Bản đồ mười ô chỉ có ba ô đất.', pr: 'Còn lại là nước. Con tô nước nhé.', less: 'Nước vẫn chưa đủ.', more: 'Nhiều nước quá, hết chỗ cho đất rồi.', sum: 'Bảy ô nước và ba ô đất là mười ô.', big: 'Trái Đất có nhiều nước hơn đất.',
    find: 'Nước ở những đâu? Con chạm hết nhé.', dry: 'Chỗ này là đất và đá.', f0: 'Sông có nước.', f1: 'Hồ có nước.', f2: 'Biển nhiều nước nhất.',
    wet: 'Áo bị ướt. Phơi ở đâu mau khô?', wBox: 'Trong hộp kín thì tối, áo khô lâu lắm.', wIce: 'Tủ lạnh thì lạnh, áo lâu khô.', warm: 'Mặt Trời cho ánh sáng và hơi ấm.',
    old: 'Điều này ngày xưa nghĩ, hay ngày nay biết?', a0: 'Trái Đất phẳng như cái đĩa.', a1: 'Mặt Trời quay quanh Trái Đất.', b1: 'Trái Đất quay quanh Mặt Trời.', b2: 'Mặt Trời là một ngôi sao.', wOld: 'Ngày xưa nhìn bằng mắt, có người nghĩ vậy.', wNew: 'Nhờ quan sát thật lâu, mình biết điều này.',
    model: 'Cái gì ở giữa? Con đặt vào vòng quay nhé.', mSun: 'Mặt Trời ở giữa.', mMoon: 'Mặt Trăng quay quanh Trái Đất.', full: 'Con đặt đủ cả ba nhé.',
    why: 'Vì sao Mặt Trời trông to hơn các ngôi sao khác?', oNear: 'Vì ở gần mình hơn.', oBig: 'Vì là ngôi sao to nhất.', oGrow: 'Vì ban ngày nó phồng lên.', wBig: 'Có nhiều ngôi sao còn to hơn Mặt Trời.', wGrow: 'Mặt Trời không phồng lên đâu.', near: 'Vật ở gần thì trông to hơn.',
    eyes: 'Con nhớ nhé, không nhìn thẳng vào Mặt Trời, vì sẽ hại mắt.',
    end: 'Cụ Rùa vui lắm! Con quan sát như nhà khoa học!',
  };
  const strip = [`<rect width="240" height="96" fill="#c8f0ff"/><path d="M0 60H240V96H0Z" fill="#7ed35c"/><path d="M0 60H240" ${st}/><path d="M50 60V34M120 60V44M190 60V34" ${st} stroke-width="7"/><circle cx="50" cy="26" r="18" fill="#4fb84a" ${st}/><circle cx="190" cy="26" r="18" fill="#4fb84a" ${st}/><circle cx="120" cy="38" r="11" fill="#ff8fc0" ${st}/>`,
    `<rect width="240" height="96" fill="#8a5630"/><g fill="#6b3f20"><circle cx="30" cy="24" r="6"/><circle cx="84" cy="66" r="7"/><circle cx="214" cy="30" r="7"/><circle cx="150" cy="22" r="5"/></g><path d="M112 56q14-20 28 0t30-6" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M112 56q14-20 28 0t30-6" fill="none" stroke="#ff9fb0" stroke-width="8" stroke-linecap="round"/>`,
    `<rect width="240" height="96" fill="#6f7389"/><g fill="#a3a7bd" ${st}><path d="M8 12L62 6 74 42 30 52 6 40Z"/><path d="M86 10L150 8 158 46 98 50Z"/><path d="M170 8L232 12 230 50 176 48Z"/><path d="M10 62L60 58 82 88 16 92Z"/><path d="M94 60L164 56 158 90 102 90Z"/><path d="M178 60L230 60 232 90 176 90Z"/></g>`].map(a => `<span class="K3-p"><svg viewBox="0 0 240 96" preserveAspectRatio="none">${a}</svg></span>`);
  const CSS = `
.DA-sky{position:relative;width:760px;height:400px;border:6px solid ${K};border-radius:32px;overflow:hidden;background:#20235c;box-sizing:border-box}.DA-sky>svg{position:absolute;inset:0;width:100%;height:100%}.DA-e{position:absolute;left:400px;top:54px;width:280px;height:280px;transition:transform .5s}.DA-e svg{width:100%;height:100%;overflow:visible}.DA-dark{position:absolute;left:540px;top:69px;width:125px;height:250px;border-radius:0 125px 125px 0;background:#0b0d33;opacity:.62;pointer-events:none}
.DA-ctl{display:flex;gap:22px}.DA-ctl button{width:150px;height:100px;border-radius:30px;border:6px solid ${K};background:#ffe27a;box-shadow:0 7px 0 ${K};padding:8px}.DA-ctl svg{width:80px;height:80px}
.DA-map{display:grid;grid-template-columns:repeat(5,128px);gap:0;border:6px solid ${K};border-radius:26px;overflow:hidden;background:${K}}.DA-map button{width:128px;height:150px;border:3px dashed #b9b4cc;background:#fffaf0;padding:0}.DA-map button.on{background:#3fa9f5;border-color:#8fd4ff}.DA-map button.land{background:#7ed06a;border-color:#b6eca0}.DA-map button svg{width:80%;height:80%;pointer-events:none}
.DA-ord{width:660px;height:384px;position:relative;border:6px solid ${K};border-radius:32px;background:#20235c;box-sizing:border-box}.DA-ord>svg{position:absolute;inset:0;width:100%;height:100%}.DA-s{position:absolute;border:5px dashed #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.12)}.DA-s.over,.DA-s.Q-lit{background:#fff1a8!important}.DA-s .DA-i{width:100%;height:100%}.DA-s:has(.DA-i){border-color:transparent}
.DA-i{width:104px;height:104px;cursor:grab;touch-action:none;border-radius:50%;position:relative}.DA-i svg{width:100%;height:100%;overflow:visible;pointer-events:none}.DA-i.sel{outline:7px solid #ffb800;background:#fff1a8}.DA-t{display:flex;gap:26px;align-items:center;justify-content:center;width:440px;height:122px;border:5px solid ${K};border-radius:30px;background:#fffaf0}
.DA-orb{position:absolute;left:0;top:0;width:0;height:0;animation:DA-o 5s linear infinite}@keyframes DA-o{to{transform:rotate(360deg)}}
.DA-sea{position:relative;margin-right:92px;width:700px;height:370px;border:6px solid ${K};border-radius:32px;overflow:hidden;background:#cdf0ff;box-sizing:border-box}.DA-sea svg{position:absolute;inset:0;width:100%;height:100%}.DA-boat{animation:DA-b 4.500s ease-in forwards}@keyframes DA-b{from{transform:translate(120px,96px) scale(1)}55%{transform:translate(470px,92px) scale(.62)}to{transform:translate(590px,230px) scale(.5)}}
.DA-land{position:relative;width:790px;height:430px;margin-bottom:180px;border:6px solid ${K};border-radius:32px;box-sizing:border-box;overflow:hidden}.DA-land>svg{width:100%;height:100%}.DA-land button{position:absolute;background:rgba(255,255,255,.2);border:5px dashed #fff;border-radius:30px}
.q_datda3 .K3-slots{flex-direction:column;gap:0}.q_datda3 .K3-slot i{border-radius:0;overflow:hidden;box-sizing:border-box}.q_datda3 .K3-card.l{width:240px;min-width:0;height:128px;padding:0;overflow:hidden}.q_datda3 .K3-card.l .K3-p,.q_datda3 .K3-slot .K3-p{width:100%;height:100%}
.q_datda3 .K3-card.pic .K3-p{width:176px;height:176px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#3a3f8f"/>${stars(70, 560, 31)}<path d="M0 640Q300 560 640 620T1280 600V800H0Z" fill="#5d6bb8" stroke="${K}" stroke-width="5"/><g ${st}><path d="M1096 640V560H1240V640Z" fill="#ffe0a8"/><path d="M1090 562A78 78 0 0 1 1246 562Z" fill="#ff8f6b"/><path d="M1150 500L1100 440 1120 424 1174 490Z" fill="#c9c3dd"/></g><path d="M0 710Q400 660 800 704T1280 690V800H0Z" fill="#7bc46a" stroke="${K}" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    const scene = a => G.el('div', 'K3-panel', `<div style="width:220px;height:220px">${pic(a)}</div>`);
    const pickQ = (key, label, sc, ask, O, why, more) => c.choice({ key, label, scene: sc, options: O.map(([a, w, o], i) => ({ w, o, ok: !i, cls: 'pic', html: card(a) })), ask: async () => { await c.say(ask); for (const e of [...c.main.querySelectorAll('.K3-card')]) if (e._o.o) await c.lit(e, e._o.o); }, explain: async (o, e) => { await c.lit(e, o.w); await c.say(why); }, brief: () => c.say(why), after: () => c.say(more ? [why, more] : why) });
    const starQ = () => pickQ('ngoi-sao', 'Mặt Trời là một ngôi sao', scene(SUN), P.what, [[STAR, null, P.oStar], [em('⚽'), P.wBall, P.oBall], [em('💡'), P.wLamp, P.oLamp]], P.starY, P.eyes);
    const bg = (f, a) => `<rect x="2" y="2" width="96" height="96" rx="16" fill="${f}" ${st}/>${a}`;
    const wetQ = () => pickQ('phoi-ao', 'Mặt Trời cho hơi ấm: phơi áo mau khô', scene(em('👕', 50, 70, 70) + em('💧', 26, 98, 26) + em('💧', 72, 98, 26)), P.wet, [[bg('#ffedb0', g(SUN, 54, 4, .42) + `<path d="M6 44H94" ${st}/>` + em('👕', 40, 88, 46)), null], [`<path d="M8 36H92V92H8Z" fill="#c98f4a" ${st}/><path d="M8 36L20 16H80L92 36Z" fill="#e0a860" ${st}/><path d="M42 16H58V52H42Z" fill="#f5dfae" ${st}/>`, P.wBox], [`<rect x="20" y="4" width="60" height="90" rx="8" fill="#bfe9ff" ${st}/><path d="M20 36H80M30 16v12M30 46v18" ${st} stroke-width="6"/>` + em('❄️', 56, 78, 28), P.wIce]], P.warm, lv === 2 && P.eyes);
    const whyQ = () => pickQ('gan-hon', 'Mặt Trời trông to vì ở gần', scene(SUN), P.why, [[bg('#33357e', g(SUN, 8, 26, .62) + g(EARTH, 70, 56, .24) + g(STAR, 78, 8, .14)), null, P.oNear], [bg('#33357e', g(SUN, 6, 6, .88)), P.wBig, P.oBig], [bg('#8fdcff', g(SUN, 4, 34, .34) + `<path d="M40 52H52M47 45L54 52 47 59" fill="none" ${st}/>` + g(SUN, 50, 26, .5)), P.wGrow, P.oGrow]], P.near, P.eyes);
    const sortQ = () => {
      const B = lv === 1 ? some(['da', 'dat', 'nuoc'], 2) : ['da', 'dat', 'nuoc'], N = { da: ['Đá', THING.tang[1]], dat: ['Đất', THING.giun[1]], nuoc: ['Nước', THING.giot[1]] };
      return c.sort({
        key: 'da-dat-nuoc', label: 'Phân loại đá, đất, nước', bins: B.map(b => ({ id: b, html: card(N[b][1], N[b][0]) })), items: B.flatMap(b => some(Object.values(THING).filter(t => t[0] === b), lv === 1 || b !== 'dat' ? 2 : 1)).map(t => ({ bin: t[0], html: card(t[1]) })),
        ask: () => c.say(P.sort), explain: (it, b, api) => c.lit(api.el, P[it.bin]),
      });
    };
    const home = `<path d="M-15 0V-22H15V0Z" fill="#fff" ${st}/><path d="M-21 -20L0 -40 21 -20Z" fill="#ff5c6c" ${st}/><rect x="-5" y="-14" width="10" height="14" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`;
    const sky = (r, two) => `<svg viewBox="0 0 748 388">${stars(26, 380, 11).replace(/cx="(\d+)"/g, (_, x) => `cx="${x * .58 | 0}"`)}<path d="M230 60L400 60M250 120L385 120M250 194L370 194M250 268L385 268M230 330L400 330" stroke="#ffe27a" stroke-width="9" stroke-dasharray="20 14" stroke-linecap="round"/>${g(SUN, 10, 74, 2.4)}</svg><div class="DA-e" style="transform:rotate(${r}deg)"><svg viewBox="0 0 100 100">${EARTH}<g transform="translate(50 6) scale(.62)">${home}</g>${two ? `<g transform="rotate(180 50 50) translate(50 6) scale(.62)">${home.replace('#ff5c6c', '#5fa8ff')}</g>` : ''}</svg></div><div class="DA-dark"></div>`;
    // xoay Trái Đất: nhà ở góc r (0 = trên cùng), Mặt Trời ở bên trái (-90)
    const spinQ = day => () => {
      const s0 = day ? 90 : -90; let r, e; const side = () => { const x = Math.sin(r * Math.PI / 180); return x < -.3 ? 'isDay' : x > .3 ? 'isNight' : 'half'; }, set = x => { r = x; e.style.transform = `rotate(${r}deg)`; }, want = day ? 'isDay' : 'isNight';
      return c.make({
        key: day ? 'xoay-ngay' : 'xoay-dem', label: `Xoay Trái Đất cho nhà có ban ${day ? 'ngày' : 'đêm'}`,
        build(h, api) { const b = G.el('div', 'DA-sky', sky(s0)), t = G.el('div', 'DA-ctl'); e = b.querySelector('.DA-e'); [[-45, 1], [45, -1]].forEach(([d, f]) => { const x = G.el('button', '', `<svg viewBox="0 0 100 100"><g transform="${f > 0 ? '' : 'translate(100 0) scale(-1 1)'}"><path d="M78 74A34 34 0 1 1 74 26" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round" transform="translate(100 0) scale(-1 1)"/><path d="M12 12L14 46 44 34Z" fill="#ff5c6c" ${st}/></g></svg>`); x.setAttribute('aria-label', d > 0 ? 'Xoay phải' : 'Xoay trái'); t.append(api.on(x, () => set(r + d))); }); h.append(b, t); set(s0); },
        check: () => side() === want || side(), reset: () => set(s0), wrong: () => set(s0), solve: async fast => { while (side() !== want) { set(r + 45); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        ask: () => c.say(P[day ? 'day' : 'night']), explain: s => c.say(s === 'half' ? P.half : [P[s], P.face]), brief: () => c.say(P.face), after: () => c.say([P[want], P.spin]),
      });
    };
    const farQ = () => { const b = G.el('div', 'DA-sky', sky(-90, 1)); b.style.zoom = '.9'; b.style.marginRight = '80px'; const t = (f, a) => bg(f, `<g transform="translate(50 90)">${home.replace('#ff5c6c', '#5fa8ff')}</g>` + a); return pickQ('phia-ben-kia', 'Bên này là ngày thì bên kia là đêm', b, P2.far, [[t('#1b1e52', g(MOON, 62, 8, .28) + g(STAR, 14, 14, .16) + g(STAR, 38, 8, .12)), null], [t('#9be0ff', g(SUN, 58, 4, .38)), P.isNight], [t('#ffb27a', g(SUN, 32, 14, .36)), P.isNight]].slice(0, 2), P.face); };
    const digQ = () => c.order({
      key: 'dao-dat', label: 'Từ trên xuống: cỏ, đất, đá', slots: ['', '', ''], slotSize: [400, 128], items: strip.map((html, pos) => ({ html, pos, cls: 'l' })),
      ask: () => c.say(P.dig), explain: async (o, pos) => c.say([P['l' + o.pos], P['l' + pos]]), brief: (o, pos) => c.say(P['l' + pos]), placed: o => c.say(P['l' + o.pos]),
    });
    const seaArt = `<svg viewBox="0 0 688 358"><circle cx="600" cy="60" r="34" fill="#ffd23f" ${st}/><g class="DA-boat"><path d="M0 -84V0" ${st} stroke-width="7"/><path d="M6 -84L62 -12H6Z" fill="#ff5c6c" ${st}/><path d="M-6 -70L-46 -12H-6Z" fill="#fff" ${st}/><path d="M-60 0H70L50 34H-40Z" fill="#a9643a" ${st}/></g><path d="M-20 150Q330 60 720 176V380H-20Z" fill="#3fa9f5" ${st} stroke-width="6"/><path d="M60 210q20-14 40 0t40 0M260 190q20-14 40 0t40 0M420 270q20-14 40 0t40 0M150 300q20-14 40 0t40 0" fill="none" stroke="#a9defc" stroke-width="7" stroke-linecap="round"/></svg>`;
    const shipQ = n => () => {
      const s = G.el('div', 'DA-sea', seaArt), sail = async () => { s.innerHTML = seaArt; await c.nap(4600); };
      return c.choice({
        key: 'tau-khuat', label: 'Tàu khuất dần: Trái Đất tròn', scene: s, options: [[EARTH, 'b'], [FLAT, 'wFlat'], [CUBE, 'wCube']].slice(0, n).map(([a, w], i) => ({ w, ok: !i, cls: 'pic', html: card(a) })),
        ask: async () => { await c.say(P.ship); await sail(); await c.say(P.shape); }, explain: async (o, e) => { await c.lit(e, P[o.w]); s.innerHTML = seaArt; await c.say(P.curve); await c.nap(2500); }, brief: () => c.say(P.curve), after: () => c.say([P.curve, P.round]),
      });
    };
    const LANDS = [2, 5, 6];
    const mapQ = think => () => {
      let cell; const n = () => cell.filter(e => e.classList.contains('on')).length, set = l => cell.forEach((e, i) => { e.classList.toggle('on', l.includes(i)); e.classList.remove('land'); }), good = [0, 1, 3, 4, 7, 8, 9];
      return c.make({
        key: think ? 'to-nuoc-nghi' : 'to-nuoc', label: think ? 'Mười ô, ba ô đất: tô mấy ô nước' : 'Tô bảy trong mười ô là nước',
        build(h, api) { const m = G.el('div', 'DA-map'); cell = Array.from({ length: 10 }, (_, i) => { const e = G.el('button', '', '<svg viewBox="0 0 100 100"><path d="M10 40q20-16 40 0t40 0M10 68q20-16 40 0t40 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'); e.setAttribute('aria-label', 'Ô ' + (i + 1)); m.append(api.on(e, () => e.classList.toggle('on'))); return e; }); h.append(m); },
        ready: () => n() > 0, check: () => n() === 7 || (n() < 7 ? 'less' : 'more'), reset: () => set([]), wrong: () => set(think ? [0, 1, 2] : [0, 1, 2, 3]), solve: async fast => { for (let k = 1; k <= 7; k++) { set(good.slice(0, k)); if (!fast) { G.sfx('pop'); await c.say(G.NUM[k]); } } },
        ask: () => c.say(think ? [P.p3, P.pr] : P.p7), explain: r => c.say([P[r], P.sum]), brief: () => c.say(P.sum), after: async () => { cell.forEach(e => { if (!e.classList.contains('on')) { e.classList.add('land'); } }); G.sfx('star'); await c.say([P.sum, P.big]); },
      });
    };
    const waterQ = () => {
      const l = G.el('div', 'DA-land', `<svg viewBox="0 0 778 418"><rect width="778" height="418" fill="#bfeaff"/><path d="M0 170L120 40 210 140 290 60 420 190H0Z" fill="#8f93a8" ${st}/><path d="M96 92L118 84 140 100M268 104L290 98 306 112" fill="none" ${st}/><path d="M0 180Q300 140 778 180V418H0Z" fill="#8fd672" ${st}/><path d="M250 176Q330 220 270 262T330 418H410Q330 330 370 270T290 172Z" fill="#3fa9f5" ${st}/><ellipse cx="140" cy="312" rx="100" ry="46" fill="#3fa9f5" ${st}/><path d="M530 418Q500 330 590 280T778 226V418Z" fill="#f7dfa4" ${st}/><path d="M590 418Q570 350 650 312T778 268V418Z" fill="#2f8fdc" ${st}/><path d="M640 370q16-12 32 0t32 0M700 330q14-10 28 0t28 0M80 312q16-12 32 0t32 0" fill="none" stroke="#bfe9ff" stroke-width="6" stroke-linecap="round"/><g ${st}><path d="M500 230v-34M560 214v-34M450 214v-30" stroke-width="10"/><circle cx="500" cy="170" r="32" fill="#4fb84a"/><circle cx="560" cy="156" r="30" fill="#5cc244"/><circle cx="450" cy="164" r="28" fill="#5cc244"/></g></svg>`);
      const T = [[272, 196, 116, 130, 1], [52, 262, 176, 100, 1], [612, 300, 158, 106, 1], [70, 60, 116, 100, 0], [440, 124, 156, 116, 0], [420, 262, 120, 110, 0]].map(([x, y, w, h, ok], i) => { const el = G.el('button'); el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; el.setAttribute('aria-label', 'Chỗ ' + (i + 1)); l.append(el); return { el, ok, i }; });
      return c.tap({ key: 'tim-nuoc', label: 'Nước ở sông, hồ, biển', scene: l, targets: T, ask: () => c.say(P.find), explain: t => c.lit(t.el, P.dry), found: t => c.say(P['f' + t.i]) });
    };
    const oldQ = () => c.sort({
      key: 'xua-nay', label: 'Ngày xưa nghĩ, ngày nay biết', bins: [{ id: 'old', html: card(em('📜'), 'Ngày xưa') }, { id: 'new', html: card(em('🔭'), 'Ngày nay') }],
      items: [['a0', FLAT, 'old'], ['a1', ring(EARTH, SUN), 'old'], ['round', EARTH, 'new'], ['b1', ring(SUN, EARTH), 'new'], ['b2', STAR, 'new']].map(([k, a, bin]) => ({ k, bin, html: card(a) })),
      ask: () => c.say(P.old), show: (it, api) => c.lit(api.el, P[it.k]), explain: (it, b, api) => c.lit(api.el, [P[it.k], it.bin === 'old' ? P.wOld : P.wNew]),
    });
    // mô hình: đặt Mặt Trời, Trái Đất, Mặt Trăng vào đúng chỗ
    const modelQ = () => {
      const A = { sun: SUN, earth: EARTH, moon: MOON }, S = { sun: [150, 94, 184], earth: [456, 206, 110], moon: [560, 122, 78] }, WHY = { sun: P.mSun, earth: P.b1, moon: P.mMoon }; let sel = null, sl, its, tray, box;
      const pick = e => { if (sel) sel.classList.remove('sel'); sel = sel === e ? null : e; if (sel) sel.classList.add('sel'); }, clear = () => { if (sel) pick(sel); }, at = e => e.parentNode._k || null;
      const put = (e, z) => { if (z !== tray && z.firstChild && z.firstChild !== e) tray.append(z.firstChild); z.append(e); }, slot = k => sl.find(z => z._k === k), it = k => its.find(e => e._k2 === k), set = l => { clear(); its.forEach(e => tray.append(e)); l.forEach(([k, z]) => put(it(k), slot(z))); };
      return c.make({
        key: 'mo-hinh', label: 'Mặt Trời ở giữa, Trái Đất quay quanh, Mặt Trăng quay quanh Trái Đất',
        build(h, api) {
          box = G.el('div', 'DA-ord', `<svg viewBox="0 0 648 372">${stars(20, 370, 5).replace(/cx="(\d+)"/g, (_, x) => `cx="${x >> 1}"`)}<path d="M242 -90A276 276 0 0 1 242 462" fill="none" stroke="#8fd4ff" stroke-width="5" stroke-dasharray="12 12"/><circle cx="511" cy="261" r="128" fill="none" stroke="#ffe27a" stroke-width="4" stroke-dasharray="7 10"/></svg>`); tray = G.el('div', 'DA-t');
          sl = Object.entries(S).map(([k, [x, y, w]]) => { const z = G.el('div', 'DA-s'); z._k = k; z.dataset.k = k; z.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${w}px`; box.append(z); return z; });
          its = G.shuffle(Object.keys(A)).map(k => { const e = G.el('div', 'DA-i', pic(A[k])); e._k2 = k; e.dataset.i = k; e.addEventListener('click', x => x.stopPropagation()); return api.drag(e, { targets: () => [...sl].reverse().concat(tray), drop: z => { if (z) put(e, z); clear(); }, tap: () => { if (sel && sel !== e && at(e)) { const s = sel, z = e.parentNode; clear(); put(s, z); } else pick(e); } }); });
          [...sl, tray].forEach(z => api.on(z, () => { if (sel) { const e = sel; clear(); put(e, z); } })); h.append(box, tray); set([]);
        },
        ready: () => { const r = its.every(at); if (!r) G.say(P.full); return r; }, check: () => { const e = its.find(e => at(e) !== e._k2); return e ? { e } : true; }, reset: () => set([]), wrong: () => set([['earth', 'sun'], ['sun', 'earth'], ['moon', 'moon']]),
        solve: async fast => { const l = []; for (const k of Object.keys(A)) { l.push([k, k]); set(l); if (!fast) { G.sfx('pop'); await c.say(WHY[k]); } } }, ask: () => c.say(P.model),
        explain: async () => { const e = it('sun'); if (at(e) !== 'sun') await c.lit(slot('sun'), [P.mSun, P.b1]); else await c.lit(slot('moon'), P.mMoon); }, brief: () => c.say([P.mSun, P.mMoon]),
        after: async () => { const o = slot('earth').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 700, iterations: 6 }); slot('moon').animate([{ transform: 'rotate(0) translateX(0)' }, { transform: 'rotate(360deg)' }], { duration: 3600 }); G.sfx('star'); await c.say([P.b1, P.mMoon]); o.cancel(); },
      });
    };
    if (lv === 1) return [starQ, sortQ, spinQ(true), digQ, wetQ];
    if (lv === 2) return [mapQ(false), sortQ, spinQ(false), waterQ, wetQ, shipQ(3)];
    return [mapQ(true), oldQ, farQ, modelQ, whyQ, one([shipQ(3), spinQ(false)])];
  }
  const P2 = { far: 'Nhà đỏ đang là ban ngày. Nhà xanh bên kia thì sao?' };

  G.Q.add({
    id: 'datda', fresh: true, area: 'kh', skill: 'kh.traidat', trains: ['kh.vatlieu', 'kn.nghe'],
    title: 'Đài Quan Sát Cụ Rùa', icon: '🔭', who: '🐢',
    story: h => `${h} ơi, cụ Rùa mời con lên đài ngắm trời đất nhé!`,
    goals: ['Mình tìm hiểu đất, đá và Mặt Trời nhé.', 'Mình xem Trái Đất có nhiều nước không nhé.', 'Thử thách khó đây! Con nghĩ như nhà khoa học nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, lines: () => [...Object.values(P), ...Object.values(P2), ...[1, 2, 3, 4, 5, 6, 7].map(n => G.NUM[n])],
  });
})();


// ===== Nhiệm vụ "Đạo Diễn Toán Học" (datde) — xem cảnh rồi ghép phép tính; cho phép tính rồi dựng cảnh; chọn câu hỏi hợp với cảnh =====
(function () {
  const K = '#2b2140', N = G.NUM, sh = G.shuffle, one = l => l[Math.floor(Math.random() * l.length)], rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  G.learn.SKILLS['toan.datde'] = 'Từ tranh ra phép tính, tự đặt đề toán';
  const S = `stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`, eye = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${x + 2}" cy="${y}" r="3.4" fill="${K}"/>`;
  const BLUE = ['#5fb4ff', '#d5ecff'], ORG = ['#ff9a3d', '#ffe3c2'];

  // diễn viên: xanh là nhóm có từ đầu, cam là nhóm mới đến. Hình quay sang phải.
  const ACT = {
    chim: { co: 'Trên cành có', chu: 'chú chim.', den: 'chú chim bay đến.', di: 'chú chim bay đi.', gh: 'Con ghép phép tính về các chú chim.', svg: ([a, b]) => `<path d="M24 56L4 42l4 22z" fill="${a}" ${S}/><path d="M42 86v9M56 86v9" ${S} stroke="#d9741a"/><ellipse cx="48" cy="58" rx="30" ry="28" fill="${a}" ${S}/><ellipse cx="54" cy="68" rx="18" ry="15" fill="${b}"/><path d="M76 48l18 8-18 8z" fill="#ffd23f" ${S}/><path class="DT-w" d="M22 54q14-8 28 6q-12 16-28-6z" fill="${b}" ${S}/>${eye(62, 46)}` },
    ca: { co: 'Dưới hồ có', chu: 'chú cá.', den: 'chú cá bơi đến.', di: 'chú cá bơi đi.', svg: ([a, b]) => `<path class="DT-w" d="M28 52L4 30q8 22 0 44z" fill="${a}" ${S}/><path d="M42 30q12-18 26 0z" fill="${a}" ${S}/><ellipse cx="56" cy="52" rx="36" ry="25" fill="${a}" ${S}/><path d="M46 32q12 20 0 40" fill="none" ${S} stroke="${b}" stroke-width="7"/><path d="M80 62q-6 4-11 0" fill="none" ${S}/>${eye(74, 46)}` },
    ech: { co: 'Trên bờ có', chu: 'chú ếch.', den: 'chú ếch nhảy đến.', di: 'chú ếch nhảy đi.', gh: 'Con ghép phép tính về các chú ếch.', svg: ([a, b]) => `<path class="DT-w" d="M20 62q-16 14-6 26h28M80 62q16 14 6 26H58" fill="${a}" ${S}/><ellipse cx="50" cy="62" rx="32" ry="26" fill="${a}" ${S}/><ellipse cx="50" cy="72" rx="20" ry="14" fill="${b}"/><circle cx="32" cy="32" r="13" fill="${a}" ${S}/><circle cx="68" cy="32" r="13" fill="${a}" ${S}/>${eye(33, 32)}${eye(69, 32)}<path d="M34 56q16 12 32 0" fill="none" ${S}/>` },
  };
  const IDS = Object.keys(ACT), body = (k, c) => `<svg viewBox="0 0 100 100">${ACT[k].svg(c)}</svg>`;

  const P = {
    roi: 'Rồi', cong: 'cộng', tru: 'trừ', bang: 'bằng', viCong: 'Con biết vì có thêm, nên mình cộng.', viTru: 'Con biết vì có bớt, nên mình trừ.',
    ghep: 'Con ghép phép tính cho cảnh này nhé.', dau: 'Đến thêm thì dấu cộng, đi bớt thì dấu trừ.', mine: 'Phép tính của con thì diễn thế này.', khac: 'Không giống cảnh lúc nãy rồi.', so: 'Có số chưa khớp với cảnh.', xem: 'Mình xem lại cảnh nhé.', thu: 'Số lúc đầu phải đứng trước dấu trừ.', kq: 'Số cuối là số chú sau khi diễn xong.',
    dung: 'Con dựng cảnh cho phép tính này nhé.', dir: 'Các chú đến hay đi?', may: 'Mấy chú vậy con?', dien: 'Diễn thôi!', dCong: 'Dấu cộng là có thêm, nên các chú đến.', dTru: 'Dấu trừ là bớt đi, nên các chú đi.', dDau: 'Số đứng trước là số chú lúc đầu.', dSau: 'Số đứng sau là số chú đến hoặc đi.', viDung: 'Con biết vì cảnh khớp với phép tính.',
    con: 'Còn lại mấy chú?', tat: 'Có tất cả mấy chú?', dadi: 'Mấy chú đã đi?', moi: 'Mấy chú mới đến?', hoi: 'Phép tính này trả lời câu hỏi nào?',
    xTat: 'Có chú đi rồi, nên mình không hỏi tất cả.', xCon: 'Không có chú nào đi cả.', xDi: 'Mấy chú đã đi thì mình biết rồi.', xMoi: 'Mấy chú mới đến thì mình biết rồi.', viCon: 'Con biết vì trừ là tìm số còn lại.', viTat: 'Con biết vì cộng là gộp tất cả.',
    xanh: 'Tranh này có', cX: 'chú xanh.', cC: 'chú cam.', va: 'Và có', haiC: 'Tranh đã có hai phép cộng.', timT: 'Con ghép một phép trừ cho tranh nhé.', cu: 'Đó là phép cộng. Mình cần dấu trừ.', trCa: 'Phép trừ bắt đầu từ cả đàn.', nho: 'Cả đàn bớt nhóm này thì còn nhóm kia.', bon: 'Một tranh kể được bốn phép tính!',
    co: 'Dưới cỏ có', rua: 'chú bọ rùa.', xRua: 'Bọ rùa không đến, không đi. Mình không dùng số đó.',
    sai: 'Cảnh này diễn sai phép tính rồi.', sua: 'Con sửa cảnh cho đúng nhé.',
    hai: 'Cảnh có hai việc. Con ghép theo thứ tự nhé.', viec: 'Việc nào xảy ra trước thì ghép trước.', viHai: 'Con biết vì mình kể lần lượt từng việc.',
    end: 'Các cảnh đều diễn đúng phép tính! Đạo diễn giỏi quá!',
  };

  const CSS = `
.DT{display:flex;flex-direction:column;align-items:center;gap:12px}
.DT-s{position:relative;width:800px;height:270px;border:6px solid ${K};border-radius:30px;overflow:hidden;box-shadow:0 8px 0 ${K};flex:none;box-sizing:content-box}
.DT-s>svg{position:absolute;inset:0;width:100%;height:100%}
.DT-a{position:absolute;width:72px;height:72px;transition:left .95s ease-in-out,top .95s ease-in-out,opacity .5s,transform .3s}
.DT-a svg{width:100%;height:100%;overflow:visible;display:block}
.DT-a .DT-w{transform-box:fill-box;transform-origin:60% 40%}
.DT-a.mv .DT-w{animation:DT-f .18s infinite alternate}.DT-a.mv svg{animation:DT-h .3s infinite alternate ease-out}
.DT-a.back{transform:scaleX(-1)}.DT-a.gone{opacity:.6}.DT-a.pick svg{animation:DT-h .4s infinite alternate}
.DT-a.hot{filter:drop-shadow(0 0 6px #fff200) drop-shadow(0 0 4px #ff9d00)}
@keyframes DT-f{to{transform:rotate(22deg) scaleY(.6)}}@keyframes DT-h{to{transform:translateY(-10px)}}
.DT-o{position:absolute;width:44px;height:44px;border:4px dashed #6b6390;border-radius:50%;opacity:.7;box-sizing:border-box}
.DT-ar{position:absolute;left:602px;top:158px;width:170px;height:44px;opacity:0;transition:opacity .3s}.DT-ar.on{opacity:1}.DT-ar.l{transform:scaleX(-1)}
.DT-b{position:absolute;font-size:36px;line-height:44px;top:216px}
.DT-eq{display:flex;gap:10px;align-items:center;justify-content:center;font-size:66px;font-weight:900;color:${K};line-height:1}
.DT-eq.pn{background:#fffaf0;border:5px solid ${K};border-radius:24px;padding:6px 34px;min-height:70px}
.DT-sl{width:92px;height:88px;border-radius:22px;border:5px dashed ${K};background:#ffe680;font:inherit;color:${K};padding:0;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.DT-sl.f{background:#fffaf0;border-style:solid}.DT-sl.sg{border-radius:50%;width:88px}
.DT-pl{display:flex;gap:14px;align-items:center;justify-content:center}
.DT-t{min-width:88px;height:84px;border-radius:20px;border:5px solid ${K};background:#d5ecff;box-shadow:0 6px 0 ${K};font-size:58px;font-weight:900;line-height:1;color:${K};padding:0 8px}
.DT-t.sg{background:#ffd9c2;border-radius:42px}.DT-t:active{transform:translateY(4px)}
.DT-st{display:flex;align-items:center;gap:6px;background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:5px;font-size:58px;font-weight:900;color:${K}}
.DT-st b{width:70px;text-align:center}.DT-st .DT-t{min-width:78px;height:78px;box-shadow:none;padding:0}
.DT-d{width:128px;height:92px;border-radius:26px;border:5px solid ${K};background:#fff;box-shadow:0 6px 0 ${K};padding:4px}
.DT-d svg{width:100%;height:100%}.DT-d.on{background:#ffe14d;box-shadow:0 0 0 6px #ff9d00}
.DT-full{gap:8px;transform:translateX(-32px)}.DT-full .DT-st{padding:3px;gap:0;font-size:46px}.DT-full .DT-st b{width:54px}.DT-full .DT-d{width:104px;height:88px}
.DT-two{display:flex;gap:14px}.DT-two .DT-eq{font-size:46px;min-height:54px;padding:4px 20px}
.q_datde3 .K3-card.DT-q{width:220px;min-width:0;height:180px;padding:6px;font-size:46px}.DT-q svg{width:196px;height:152px}
`;
  const arrow = `<svg viewBox="0 0 170 44"><path d="M4 14h112V2l50 20-50 20V30H4z" fill="#ff5c6c" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const SET = {
    chim: `<rect width="800" height="270" fill="#c9eeff"/><path d="M0 216h800v60H0z" fill="#9bdc6a"/><g stroke="#8a5a3b" stroke-width="13" stroke-linecap="round"><path d="M-10 84H556M-10 176H556"/></g><g fill="#5fb548"><ellipse cx="560" cy="80" rx="18" ry="9"/><ellipse cx="562" cy="172" rx="18" ry="9"/></g><path d="M0 216h800" stroke="#6fb544" stroke-width="5"/>`,
    ca: `<rect width="800" height="270" fill="#8fd8f5"/><path d="M0 14q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M0 236q200-26 400 0t400 0v40H0z" fill="#f5dc9a"/><g fill="none" stroke="#3fa866" stroke-width="9" stroke-linecap="round"><path d="M40 246q-14-20 0-38M64 246q12-16 0-30M756 246q-14-20 0-38"/></g>`,
    ech: `<rect width="800" height="270" fill="#c6f0df"/><path d="M572 0h228v216H590q-30-100-18-216z" fill="#8fd8f5"/><path d="M0 74h560v18H0zM0 166h566v18H0z" fill="#b98a56" stroke="${K}" stroke-width="3"/><path d="M0 216h800v60H0z" fill="#9bdc6a"/>`,
  };
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#fbe3b8"/><g fill="#f5d59b">${rep(8, i => `<circle cx="${i * 180 + 30}" cy="${230 + (i % 2) * 190}" r="26"/>`).join('')}</g><path d="M0 690H1280V800H0Z" fill="#c98a55"/><path d="M0 690H1280" stroke="${K}" stroke-width="5"/>${rep(9, i => `<path d="M${i * 160} 692L${i * 190 - 110} 800" stroke="#a96f3f" stroke-width="4"/>`).join('')}<g stroke="${K}" stroke-width="5"><path d="M-6 0H150Q130 330 30 560L-6 580z" fill="#e2485c"/><path d="M1286 0H1130Q1150 330 1250 560L1286 580z" fill="#e2485c"/><path d="M0 0H1280V44${rep(8, i => `Q${1200 - i * 160} 92 ${1120 - i * 160} 44`).join('')}z" fill="#c93449"/></g><path d="M44 60Q40 280 10 470M96 60Q84 260 44 440M1236 60Q1240 280 1270 470M1184 60Q1196 260 1236 440" stroke="#b22c40" stroke-width="9" fill="none"/></svg>`;

  function rounds(c, lv) {
    const say = c.say, sg = op => op > 0 ? '+' : '−', eqS = (a, op, b) => [N[a], op > 0 ? P.cong : P.tru, N[b], P.bang, N[a + op * b]], eqT = (a, op, b) => `${a} ${sg(op)} ${b} = ${a + op * b}`;

    // ---------- sân khấu
    function stage(k) {
      const A = ACT[k], el = G.el('div', 'DT-s', `<svg viewBox="0 0 800 270" preserveAspectRatio="none">${SET[k]}</svg>`), ar = G.el('div', 'DT-ar', arrow); el.append(ar);
      let blue = [], org = [], gone = [], seats = 0, junk = [];
      const seat = i => [12 + (i % 8) * 68, 8 + Math.floor(i / 8) * 92], wing = i => [588 + (i % 3) * 66, 4 + Math.floor(i / 3) * 72], at = (a, [x, y]) => { a.style.left = x + 'px'; a.style.top = y + 'px'; };
      const mk = (col, p) => { const a = G.el('div', 'DT-a', body(k, col)); at(a, p); el.append(a); return a; };
      const fly = async (l, to) => { l.forEach(a => a.classList.add('mv')); void el.offsetWidth; l.forEach((a, i) => { a.style.transitionDelay = i * .12 + 's'; at(a, to(i)); }); await c.nap(980 + l.length * 120); l.forEach(a => { a.classList.remove('mv', 'back'); a.style.transitionDelay = ''; }); };
      const arr = d => { ar.className = 'DT-ar' + (d ? ' on' : '') + (d > 0 ? ' l' : ''); };
      const F = {
        el, k, arr,
        set(a) { [...blue, ...org, ...gone, ...junk].forEach(e => e.remove()); org = []; gone = []; junk = []; arr(0); blue = rep(a, i => mk(BLUE, seat(i))); seats = a; },
        wait(n) { org = rep(n, i => { const a = mk(ORG, wing(i)); a.classList.add('back'); return a; }); arr(1); },              // đứng chờ ở cánh gà
        pick(n) { blue.slice(-n).forEach(a => a.classList.add('pick')); arr(-1); },
        async come(n) { if (!org.length) org = rep(n, i => { const a = mk(ORG, [810 + i * 20, 60]); a.classList.add('back'); return a; }); arr(1); const s = seats; seats += n; await fly(org, i => seat(s + i)); },
        async go(n) { arr(-1); const l = blue.splice(-n); l.forEach(a => { a.classList.remove('pick'); const o = G.el('div', 'DT-o'); at(o, [parseFloat(a.style.left) + 14, parseFloat(a.style.top) + 20]); el.insertBefore(o, ar); junk.push(o); }); gone = l; await fly(l, i => wing(i)); l.forEach(a => a.classList.add('gone')); },
        group(n) { org = rep(n, i => mk(ORG, seat(seats + i))); seats += n; },
        bugs(n) { rep(n, i => { const b = G.el('div', 'DT-b', '🐞'); b.style.left = 200 + i * 60 + 'px'; el.append(b); junk.push(b); }); },
        get who() { return { blue, org, gone }; },
        async hot(l, t) { l.forEach(a => a.classList.add('hot')); await say(t); l.forEach(a => a.classList.remove('hot')); },
      };
      // diễn cả chuyện: steps = [[op, n], …]
      F.play = async (a, steps, bug) => {
        F.set(a); if (bug) F.bugs(bug); await say([A.co, N[a], A.chu]); if (bug) await say([P.co, N[bug], P.rua]);
        for (const [op, n] of steps) { const m = op > 0 ? F.come(n) : F.go(n); await say([P.roi, N[n], op > 0 ? A.den : A.di]); await m; }
      };
      return F;
    }

    // ---------- bàn ghép thẻ: form ví dụ 'nsn' (số, dấu, số), 'nsnn' (có ô kết quả), 'nsnsn'
    function board(host, api, form, nums, tail) {
      const row = G.el('div', 'DT-eq'), pal = G.el('div', 'DT-pl'), v = [...form].map(() => null), sl = [];
      const paint = () => sl.forEach((e, i) => { e.textContent = v[i] == null ? '' : typeof v[i] === 'number' ? v[i] : v[i] === 'p' ? '+' : '−'; e.classList.toggle('f', v[i] != null); });
      [...form].forEach((t, i) => { if (form === 'nsnn' && i === 3) row.append(G.el('span', '', '=')); const e = G.el('button', 'DT-sl' + (t === 's' ? ' sg' : '')); e.setAttribute('aria-label', 'Ô trống'); sl.push(e); row.append(e); api.on(e, () => { v[i] = null; paint(); }); });
      const tl = G.el('span', '', tail || ''); row.append(tl);
      const add = (t, x, html, cls) => { const e = G.el('button', 'DT-t ' + cls, html); pal.append(e); api.on(e, () => { const i = [...form].findIndex((f, j) => f === t && v[j] == null); if (i < 0) { c.retrigger(e, 'bad'); return; } v[i] = x; paint(); }); };
      [...new Set(nums)].sort((x, y) => x - y).forEach(n => add('n', n, n, '')); add('s', 'p', '+', 'sg'); add('s', 'm', '−', 'sg');
      host.append(row, pal);
      return { v, sl, tl, full: () => v.every(x => x != null), put(l) { l.forEach((x, i) => { v[i] = x; }); paint(); }, clear() { v.fill(null); paint(); }, async slow(l) { this.clear(); for (let i = 0; i < l.length; i++) { v[i] = l[i]; paint(); G.sfx('pop'); await c.nap(420); } } };
    }
    const wrap = (...e) => { const w = G.el('div', 'DT'); w.append(...e.filter(Boolean)); return w; }, sym = op => op > 0 ? 'p' : 'm';
    const asm = (F, form, nums, tail, ans, bad, q) => { let B; return c.make({ build(host, api) { const w = wrap(F.el, q.top); host.append(w); B = board(w, api, form, nums, tail); if (q.init) q.init(); }, ready: () => B.full(), check: () => q.test(B.v), reset: () => B.clear(), wrong: () => B.put(bad), solve: async fast => { if (fast) B.put(ans); else await B.slow(ans); }, ...q, after: () => q.end(B) }); };
    const why = op => say(op > 0 ? P.viCong : P.viTru);

    // xem cảnh -> ghép phép tính (ex: số bọ rùa thừa)
    const ghep = (k, a, op, b, ex) => () => {
      const F = stage(k), r = a + op * b, big = lv > 1 && !ex, nums = [a, b]; if (big) nums.push(r); if (ex) nums.push(ex); else nums.push(sh([r + 1, r + 2, a + 1, b + 1]).find(x => !nums.includes(x) && x !== r));
      const ans = [a, sym(op), b, ...(big ? [r] : [])]; let mine;
      return asm(F, big ? 'nsnn' : 'nsn', nums, big ? '' : ex ? '= ?' : `= ${r}`, ans, [a, sym(-op), b, ...(big ? [r] : [])], {
        key: `${ex ? 'thua' : 'ghep'}-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `Xem cảnh, ghép ${a} ${sg(op)} ${b}${ex ? ` (thừa số ${ex})` : ''}`,
        test(v) { const [x, s, y, z] = mine = [...v]; if (ex && (x === ex || y === ex)) return 'rua'; if (s !== sym(op)) return 'dau'; if (op < 0 && x === b && y === a) return 'thu'; if (!(x === a && y === b) && !(op > 0 && x === b && y === a)) return 'so'; return !big || z === r ? true : 'kq'; },
        ask: async () => { await F.play(a, [[op, b]], ex); await say(ex ? ACT[k].gh : P.ghep); },
        explain: async e => {
          if (e === 'dau') { const [x, , y] = mine; if (op > 0 ? x >= y : x + y <= 16) { await say(P.mine); F.set(x); await (op > 0 ? F.go(y) : F.come(y)); await say(P.khac); } await F.play(a, [[op, b]], ex); await say(P.dau); return; }
          await say(e === 'rua' ? P.xRua : e === 'thu' ? P.thu : e === 'kq' ? P.kq : P.so); const w = F.who;
          if (e === 'kq') await F.hot([...w.blue, ...w.org], N[r]); else { await say(P.xem); await F.play(a, [[op, b]], ex); }
        },
        brief: () => say(eqS(a, op, b)),
        end: async B => { if (!big) B.tl.textContent = `= ${r}`; await say(eqS(a, op, b)); await why(op); },
      });
    };

    // hai việc nối nhau
    const hai = (k, a, op, b, d) => () => {
      const F = stage(k), r = a + op * b - op * d, st = [[op, b], [-op, d]], ans = [a, sym(op), b, sym(-op), d];
      return asm(F, 'nsnsn', [a, b, d], '= ?', ans, [a, sym(op), d, sym(-op), b], {
        key: `hai-${a}-${op > 0 ? 'cong' : 'tru'}-${b}-${d}`, label: `Hai việc: ${a} ${sg(op)} ${b} ${sg(-op)} ${d}`,
        test(v) { const ok = v.every((x, i) => x === ans[i]) || (op > 0 && v[0] === b && v[1] === 'p' && v[2] === a && v[3] === 'm' && v[4] === d); return ok || (v[1] === ans[1] && v[3] === ans[3] ? 'so' : v[1] === ans[3] && v[3] === ans[1] ? 'viec' : 'dau'); },
        ask: async () => { await F.play(a, st); await say(P.hai); }, explain: async e => { await say(e === 'so' ? P.so : e === 'dau' ? P.dau : P.viec); await say(P.xem); await F.play(a, st); }, brief: e => say(e === 'dau' ? P.dau : P.viec),
        end: async B => { B.tl.textContent = `= ${r}`; await say(eqS(a, op, b)); await say(eqS(a + op * b, -op, d)); await say(P.viHai); },
      });
    };

    // một tranh, nhiều phép tính
    const nhieu = (k, a, b) => () => {
      const F = stage(k), r = a + b, top = G.el('div', 'DT-two', [[a, b], [b, a]].map(([x, y]) => `<div class="DT-eq pn">${eqT(x, 1, y)}</div>`).join(''));
      const show = () => { F.set(a); F.group(b); };
      return asm(F, 'nsnn', [a, b, r, r + 1], '', [r, 'm', b, a], [a, 'p', b, r], {
        top, init: show, key: `nhieu-${a}-${b}`, label: `Tìm phép trừ trong tranh ${a} và ${b}`,
        test: ([x, s, y, z]) => s !== 'm' ? 'cu' : x !== r ? 'ca' : (y === a && z === b) || (y === b && z === a) ? true : 'nho',
        ask: async () => { show(); await F.hot(F.who.blue, [P.xanh, N[a], P.cX]); await F.hot(F.who.org, [P.va, N[b], P.cC]); await say([P.haiC, P.timT]); },
        explain: async e => { if (e === 'cu') await say(P.cu); if (e !== 'nho') { await F.hot([...F.who.blue, ...F.who.org], P.trCa); } await F.hot(F.who.blue, P.nho); }, brief: () => say(eqS(r, -1, b)),
        end: async B => { const y = B.v[2], z = B.v[3]; await say(eqS(r, -1, y)); top.innerHTML += `<div class="DT-eq pn">${eqT(r, -1, z)}</div>`; G.sfx('pop'); await say(eqS(r, -1, z)); await say(P.bon); },
      });
    };

    // cho phép tính -> dựng cảnh. bad = cảnh dựng sẵn bị sai, bé phải sửa
    const dung = (k, a, op, b, bad) => () => {
      const F = stage(k), all = lv > 1, first = bad || { a: all ? 1 : a, dir: 0, n: 1 }; let s, ui = {};
      const show = () => { F.set(s.a); if (s.dir > 0) F.wait(s.n); else if (s.dir < 0) F.pick(Math.min(s.n, s.a)); if (ui.a) ui.a.textContent = s.a; ui.n.textContent = s.n; ui.den.classList.toggle('on', s.dir > 0); ui.di.classList.toggle('on', s.dir < 0); };
      const tip = e => e === 'a' ? P.dDau : e === 'n' ? P.dSau : op > 0 ? P.dCong : P.dTru;
      const run = async () => { const m = Math.min(s.n, s.a); F.set(s.a); if (s.dir > 0) F.wait(s.n); await say([ACT[k].co, N[s.a], ACT[k].chu]); const n = s.dir > 0 ? s.n : m, mv = s.dir > 0 ? F.come(n) : F.go(n); await say([P.roi, N[n], s.dir > 0 ? ACT[k].den : ACT[k].di]); await mv; };
      return c.make({
        key: `${bad ? 'sua' : 'dung'}-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `${bad ? 'Sửa' : 'Dựng'} cảnh cho ${a} ${sg(op)} ${b}`,
        build(host, api) {
          const row = G.el('div', 'DT-pl' + (all ? ' DT-full' : '')), step = (key, lo, hi) => { const w = G.el('div', 'DT-st'), m = G.el('button', 'DT-t', '‹'), t = G.el('b'), p = G.el('button', 'DT-t', '›'); m.setAttribute('aria-label', 'Bớt'); p.setAttribute('aria-label', 'Thêm'); w.append(m, t, p); api.on(m, () => { s[key] = Math.max(lo, s[key] - 1); show(); }); api.on(p, () => { s[key] = Math.min(hi, s[key] + 1); show(); }); ui[key] = t; row.append(w); };
          const dirB = (id, d) => { const e = G.el('button', 'DT-d', `<svg viewBox="0 0 170 100"><g transform="translate(${d > 0 ? 0 : 0} 4)">${d > 0 ? `<g transform="translate(166 0) scale(-.92 .92)">${ACT[k].svg(ORG)}</g><path d="M66 40H34V26L4 50l30 24V60h32z" fill="#ff5c6c" ${S}/>` : `<g transform="scale(.92)">${ACT[k].svg(BLUE)}</g><path d="M104 40h32V26l30 24-30 24V60h-32z" fill="#ff5c6c" ${S}/>`}</g></svg>`); e.setAttribute('aria-label', d > 0 ? 'Đến' : 'Đi'); ui[id] = e; row.append(e); api.on(e, () => { s.dir = d; show(); }); };
          if (all) step('a', 1, 12); dirB('den', 1); dirB('di', -1); step('n', 1, 6);
          host.append(wrap(G.el('div', 'DT-eq pn', `${a} ${sg(op)} ${b}`), F.el, row)); s = { ...first }; show();
        },
        ready: () => s.dir !== 0, check: () => s.dir !== op ? 'dir' : (s.a === a && s.n === b) || (op > 0 && s.a === b && s.n === a) ? true : s.a !== a ? 'a' : 'n',
        reset() { s = { ...first }; show(); }, wrong() { s = { a, dir: -op, n: b }; show(); },
        async solve(fast) { if (!fast) { s.a = a; show(); await c.nap(500); s.dir = op; show(); await c.nap(500); while (s.n !== b) { s.n += s.n < b ? 1 : -1; show(); G.sfx('pop'); await c.nap(350); } } s = { a, dir: op, n: b }; show(); },
        ask: async () => { if (bad) { const was = s; s = { ...bad }; await say(P.sai); await run(); s = was; show(); await say([N[a], op > 0 ? P.cong : P.tru, N[b]]); await say(P.sua); } else { await say(P.dung); await say([N[a], op > 0 ? P.cong : P.tru, N[b]]); await say([P.dir, P.may]); } },
        explain: async e => { await run(); await say(P.khac.replace('cảnh lúc nãy', 'phép tính')); await say(tip(e)); }, brief: e => say(tip(e)),
        after: async () => { await say(P.dien); await run(); await say(eqS(s.a, op, s.n)); await say(P.viDung); },
      });
    };

    // chọn câu hỏi hợp với phép tính. Vòng tròn đỏ là nhóm được hỏi.
    const hoi = (k, a, op, b) => () => {
      const F = stage(k), pn = G.el('div', 'DT-eq pn', `${a} ${sg(op)} ${b} = ?`);
      const p = (x, y, col, o = 1) => `<g transform="translate(${x} ${y}) scale(.5)" opacity="${o}">${ACT[k].svg(col)}</g>`, ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#fff3a6" stroke="#e2403a" stroke-width="6"/>`;
      const L = (x, d) => `<path d="M${x} 28h22V18l18 16-18 16V40H${x}z" fill="#ff5c6c" stroke="${K}" stroke-width="3" ${d < 0 ? `transform="translate(${2 * x + 40} 0) scale(-1 1)"` : ''}/>`;
      const icon = { con: ring(4, 8, 116, 72) + p(10, 18, BLUE) + p(62, 18, BLUE) + L(126, 1) + p(168, 10, BLUE, .5), dadi: p(10, 18, BLUE) + p(58, 18, BLUE) + L(112, 1) + ring(156, 8, 62, 72) + p(162, 18, BLUE), tat: ring(6, 8, 208, 72) + p(12, 18, BLUE) + p(62, 18, BLUE) + p(112, 18, ORG) + p(160, 18, ORG), moi: p(6, 18, BLUE) + p(56, 18, BLUE) + L(110, -1) + ring(154, 8, 64, 72) + p(162, 18, ORG) };
      const X = { con: P.xCon, tat: P.xTat, dadi: P.xDi, moi: P.xMoi }, ok = op > 0 ? 'tat' : 'con', bads = op > 0 ? ['con', 'moi'] : ['tat', 'dadi'];
      return c.choice({
        key: `hoi-${a}-${op > 0 ? 'cong' : 'tru'}-${b}`, label: `Câu hỏi cho ${a} ${sg(op)} ${b}`, scene: wrap(F.el, pn), options: [ok, ...(lv > 1 ? bads : [bads[0]])].map((id, i) => ({ id, ok: !i, cls: 'DT-q', html: `<svg data-q="${id}" viewBox="0 0 224 130">${icon[id]}<text x="112" y="126" text-anchor="middle" font-size="46" font-weight="900" fill="${K}">?</text></svg>` })),
        ask: async () => { await F.play(a, [[op, b]]); await c.lit(pn, P.hoi); for (const e of [...c.main.querySelectorAll('[data-q]')]) await c.lit(e.closest('.K3-card'), P[e.dataset.q]); },
        explain: async o => { await say(X[o.id]); await c.lit(pn, op > 0 ? P.dCong : P.dTru); }, brief: () => say(P[ok]), after: async () => { pn.textContent = eqT(a, op, b); await say(P[ok]); await say(eqS(a, op, b)); await say(op > 0 ? P.viTat : P.viCon); },
      });
    };

    const [k1, k2, k3] = sh([...IDS]), land = sh(['chim', 'ech']);
    if (lv === 1) return [ghep(k1, ...one([[3, 1, 2], [4, 1, 1], [4, 1, 2], [2, 1, 3]])), dung(k2, ...one([[5, -1, 2], [4, -1, 3], [6, -1, 2], [5, -1, 3]])), ghep(k3, ...one([[5, -1, 1], [6, -1, 4], [5, -1, 2], [7, -1, 2]])), dung(k1, ...one([[3, 1, 2], [4, 1, 3], [5, 1, 2], [2, 1, 4]])), hoi(k2, ...one([[6, -1, 2], [5, -1, 2], [4, 1, 2], [5, 1, 3]]))];
    if (lv === 2) { const f = one([1, -1]); return [ghep(k1, ...one([[5, 1, 3], [6, 1, 2], [4, 1, 5], [7, 1, 3]])), dung(k2, ...one([[7, -1, 3], [8, -1, 5], [6, -1, 4], [9, -1, 4]])), hoi(k3, ...(f > 0 ? one([[5, 1, 4], [6, 1, 3], [7, 1, 2]]) : one([[7, -1, 3], [8, -1, 2], [9, -1, 5]]))), ghep(k2, ...one([[8, -1, 3], [9, -1, 5], [7, -1, 4], [10, -1, 3]])), dung(k3, ...one([[4, 1, 3], [6, 1, 2], [5, 1, 4], [3, 1, 5]])), hoi(k1, ...(f < 0 ? one([[4, 1, 5], [6, 1, 4], [3, 1, 4]]) : one([[10, -1, 4], [8, -1, 3], [7, -1, 5]])))]; }
    const [a, op, b] = one([[8, -1, 3], [9, 1, 4], [11, -1, 4], [7, 1, 5]]), [x, o2, y] = one([[10, -1, 4], [9, 1, 3], [8, 1, 5], [9, -1, 5]]);
    return [
      nhieu(k1, ...one([[7, 4], [8, 3], [6, 5], [9, 4], [8, 5]])), dung(k2, a, op, b, { a, dir: -op, n: b }),
      ghep(land[0], ...one([[9, -1, 4, 3], [11, -1, 5, 2], [8, 1, 4, 5], [9, 1, 3, 6], [12, -1, 4, 5]])), hai(k3, ...one([[7, 1, 4, 3], [8, 1, 5, 2], [9, 1, 5, 4], [10, 1, 3, 5]])),
      dung(k1, x, o2, y, { a: x, dir: o2, n: y + one([1, -1, -2]) }), hai(k2, ...one([[9, -1, 4, 3], [10, -1, 5, 2], [8, -1, 2, 5], [12, -1, 5, 3]])),
    ];
  }

  G.Q.add({
    id: 'datde', fresh: true, area: 'toan', skill: 'toan.datde', trains: ['toan.loivan', 'toan.cong', 'toan.tru'],
    title: 'Đạo Diễn Toán Học', icon: '🎬', who: '🎬',
    story: h => `${h} ơi, đoàn phim cần một đạo diễn giỏi toán!`,
    goals: ['Mình xem cảnh rồi ghép phép tính nhé.', 'Mình ghép phép tính và tự dựng cảnh nhé.', 'Thử thách khó đây! Có cảnh diễn sai, con sửa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), P.khac.replace('cảnh lúc nãy', 'phép tính'), ...IDS.flatMap(k => [ACT[k].co, ACT[k].chu, ACT[k].den, ACT[k].di, ACT[k].gh]).filter(Boolean)])],
  });
})();


// ===== Nhiệm vụ "Chợ Dấu Thanh" (dau) — gió thổi bay dấu trên biển hàng; nghe giọng lên xuống rồi gắn lại đúng dấu =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const Cap = s => s[0].toUpperCase() + s.slice(1), pick = (l, n) => G.shuffle([...l]).slice(0, n), one = l => pick(l, 1)[0];
  const T = [   // c: dấu ghép, m: nét dấu, w: đường giọng đi (khung 200x80), hint: giọng đi thế nào
    { id: 'ngang', name: 'Không dấu', col: '#7a7390', c: '', m: '<circle cx="50" cy="50" r="26" stroke-width="7" stroke-dasharray="11 10"/>', w: 'M14 32H186', hint: 'Giọng đi ngang, đều đều.' },
    { id: 'huyen', name: 'Dấu huyền', col: '#2f7de1', c: '\u0300', m: '<path d="M24 32L76 68"/>', w: 'M14 26C80 34 130 52 186 68', hint: 'Giọng đi xuống thấp dần.' },
    { id: 'sac', name: 'Dấu sắc', col: '#e2403a', c: '\u0301', m: '<path d="M24 68L76 32"/>', w: 'M14 52C80 50 130 38 186 10', hint: 'Giọng đi lên cao.' },
    { id: 'hoi', name: 'Dấu hỏi', col: '#1f9d55', c: '\u0309', m: '<path d="M32 34C38 16 70 18 70 38C70 54 50 52 50 74"/>', w: 'M14 28C60 34 70 70 105 70S150 48 186 32', hint: 'Giọng đi xuống rồi vòng lên.' },
    { id: 'nga', name: 'Dấu ngã', col: '#9a4fd0', c: '\u0303', m: '<path d="M18 60C28 26 44 38 52 50S76 66 82 36"/>', w: 'M14 40C50 42 70 48 88 62M112 50C140 38 160 24 186 8', hint: 'Giọng gãy một cái rồi vút lên.' },
    { id: 'nang', name: 'Dấu nặng', col: '#e07a10', c: '\u0323', m: '<circle cx="50" cy="56" r="13" fill="currentColor"/>', w: 'M14 32C50 36 80 46 104 70', hint: 'Giọng rơi xuống thật nhanh.' },
  ];
  const mark = t => `<g style="color:${T[t].col}" fill="none" stroke="${T[t].col}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${T[t].m}</g>`;
  const E = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // hình của từng tiếng: [cụm từ để đọc rõ nghĩa, hình]
  const RAW = {
    ba: ['số ba', `<rect x="12" y="10" width="76" height="80" rx="18" fill="#ffd23f" ${S}/><text x="50" y="76" font-size="72" font-weight="900" text-anchor="middle" fill="${K}">3</text>`],
    'bà': ['bà ngoại', '👵'], 'bò': ['con bò', '🐮'], 'bó': ['bó hoa', '💐'], 'gà': ['con gà', '🐔'], 'cá': ['con cá', '🐟'], 'cà': ['quả cà', '🍆'],
    ca: ['cái ca', `<path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="${K}" stroke-width="13"/><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="#5cc8f2" stroke-width="5"/><path d="M14 20h54v58q0 10-10 10H24q-10 0-10-10z" fill="#5cc8f2" ${S}/><ellipse cx="41" cy="21" rx="27" ry="8" fill="#e9f8ff" ${S}/>`],
    'lá': ['chiếc lá', `<path d="M14 88C10 40 40 12 88 12C92 60 62 92 14 88z" fill="#5fc34a" ${S}/><path d="M6 96L70 30M36 66V42M50 52V30M36 66H60" fill="none" ${S}/>`],
    
    'dê': ['con dê', '🐐'], hoa: ['bông hoa', '🌸'], 
    'dưa': ['quả dưa', '🍉'], 'dừa': ['quả dừa', '🥥'], 'dứa': ['quả dứa', '🍍'], 'mèo': ['con mèo', '🐱'], 'chó': ['con chó', '🐶'],
    'cò': ['con cò', `<path d="M46 66V96M58 66V96M46 96h-9M58 96h-9" fill="none" ${S}/><path d="M34 60C36 44 66 38 92 56C80 72 40 78 34 60z" fill="#fff" ${S}/><path d="M66 52L96 58L74 68z" fill="${K}"/><path d="M40 58C24 48 44 34 32 22" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M41 58C24 48 44 34 32 22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M26 16L0 30L28 28z" fill="#ff9d2e" ${S}/><circle cx="32" cy="19" r="10" fill="#fff" ${S}/><circle cx="30" cy="18" r="2.6" fill="${K}"/>`],
    'cỏ': ['bụi cỏ', `<ellipse cx="50" cy="86" rx="44" ry="9" fill="#a9743f" ${S}/>${[[16, 6, 34], [30, 22, 14], [44, 40, 4], [56, 62, 8], [68, 82, 18], [80, 96, 38]].map(([x, a, b]) => `<path d="M${x - 7} 84Q${x - 3} 50 ${a} ${b}Q${x + 11} 52 ${x + 8} 84z" fill="#58c43a" ${S}/>`).join('')}`],
    'cọ': ['cái cọ', `<path d="M92 8L44 56" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M92 8L44 56" stroke="#e0a45c" stroke-width="8" stroke-linecap="round"/><path d="M50 40L62 52L48 66L36 54z" fill="#c9d2dc" ${S}/><path d="M36 54L48 66C42 84 24 90 6 94C12 78 18 60 36 54z" fill="#e2403a" ${S}/>`],
    'hổ': ['con hổ', '🐯'],
    'hồ': ['hồ nước', `<path d="M0 46L26 16L46 40L66 22L100 46z" fill="#7cc66a" ${S}/><ellipse cx="50" cy="66" rx="48" ry="26" fill="#4db8f0" ${S}/><path d="M22 60q8-7 16 0t16 0M46 76q8-7 16 0t16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    'hố': ['cái hố', `<path d="M2 40h96v54H2z" fill="#c98a5a" ${S}/><path d="M2 40h96v12H2z" fill="#6cc04a" ${S}/><path d="M24 40h52L68 84H32z" fill="#3a2418" ${S}/><path d="M50 4v24M40 20l10 11l10-11" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`],
    'thỏ': ['con thỏ', '🐰'], 'khỉ': ['con khỉ', '🐵'],
    'tủ': ['cái tủ', `<path d="M24 88v8M76 88v8" ${S}/><rect x="14" y="6" width="72" height="82" rx="6" fill="#d99a55" ${S}/><path d="M50 6V62M14 62H86" ${S}/><circle cx="42" cy="36" r="4" fill="${K}"/><circle cx="58" cy="36" r="4" fill="${K}"/><path d="M42 75h16" ${S}/>`],
    'sửa': ['sửa xe', E('🚗', 44, 66, 74) + E('🔧', 72, 96, 48)], 'sữa': ['cốc sữa', '🥛'],
    'sứa': ['con sứa', `<path d="M26 54q-8 14 0 24t-2 18M42 54q-8 16 0 26t-1 18M58 54q8 16 0 26t1 18M74 54q8 14 0 24t2 18" fill="none" stroke="#c46bdc" stroke-width="7" stroke-linecap="round"/><path d="M10 54C8 -8 92 -8 90 54Q80 62 70 54Q60 62 50 54Q40 62 30 54Q20 62 10 54z" fill="#f0a8ff" ${S}/><circle cx="38" cy="34" r="4" fill="${K}"/><circle cx="62" cy="34" r="4" fill="${K}"/><path d="M42 42q8 7 16 0" fill="none" ${S}/>`],
    'mũ': ['cái mũ', '🧢'], 'đũa': ['đôi đũa', '🥢'], 'võ': ['tập võ', '🥋'],
    'vỏ': ['vỏ trứng', `<path d="M10 58l13-12l12 12l14-14l14 14l13-12l14 12C90 84 72 96 50 96S10 84 10 58z" fill="#fff3dc" ${S}/><path d="M24 34C28 14 44 4 58 6C74 8 84 22 86 36L74 28L62 38L48 26L36 38z" fill="#fff3dc" ${S}/>`],
    'gỗ': ['khúc gỗ', `<path d="M20 30H76V74H20z" fill="#a9683a"/><path d="M20 30H76M20 74H76M42 44H66M36 60H58" ${S}/><ellipse cx="78" cy="52" rx="15" ry="22" fill="#ffd9a0" ${S}/><ellipse cx="78" cy="52" rx="7" ry="11" fill="none" stroke="#a9683a" stroke-width="4"/><path d="M20 30C4 30 4 74 20 74" fill="#a9683a" ${S}/>`],
    'vẽ': ['vẽ tranh', `<rect x="6" y="10" width="74" height="80" rx="5" fill="#fff" ${S}/><circle cx="60" cy="30" r="9" fill="#ffc52e"/><path d="M18 78V54L34 38L50 54V78z" fill="#ff9f6b" ${S}/><path d="M96 34L66 64L60 80L76 74L104 44z" fill="#ffd23f" ${S}/>`],
    've': ['con ve', `<path d="M46 36L8 88Q36 96 50 60zM54 36L92 88Q64 96 50 60z" fill="#d5f2ff" ${S}/><ellipse cx="50" cy="54" rx="15" ry="34" fill="#7a8f3a" ${S}/><path d="M36 50h28M37 62h26M40 74h20" ${S}/><circle cx="34" cy="22" r="8" fill="#e2403a" ${S}/><circle cx="66" cy="22" r="8" fill="#e2403a" ${S}/>`],
    'vé': ['tấm vé', '🎫'], 'kẹo': ['viên kẹo', '🍬'], 'vịt': ['con vịt', '🦆'], 'lợn': ['con lợn', '🐷'],
  };
  const W = {};
  for (const k in RAW) {
    const l = [...k.normalize('NFC')], tone = ch => T.findIndex(t => t.c && ch.normalize('NFD').includes(t.c));
    let i = l.findIndex(ch => tone(ch) > 0); const t = i < 0 ? 0 : tone(l[i]); if (i < 0) i = l.findIndex(ch => /[aeiouưăâêôơ]/.test(ch));
    W[k] = { k, t, pre: l.slice(0, i).join(''), v: l[i].normalize('NFD').replace(T[t].c, '').normalize('NFC'), post: l.slice(i + 1).join(''), art: RAW[k][1], say: `${Cap(k)}. ${Cap(RAW[k][0])}.` };
    W[k].key = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('đ', 'd') + '-' + T[t].id;
  }
  const ws = s => s.split(' ').map(k => W[k]), of = (list, t) => list.filter(w => w.t === t);
  const put = (w, t) => w.pre + (w.v + T[t].c).normalize('NFC') + w.post, syl = (w, t) => Cap(put(w, t)) + '.';
  // chữ trên biển: t = null là biển mất dấu (vòng nét đứt), col = tô màu nguyên âm theo dấu
  const word = (w, t, col) => t == null ? `<b class="DAU-w">${w.pre}<i class="gap">${w.v}</i>${w.post}</b>` : `<b class="DAU-w">${w.pre}<i${col ? ` style="color:${T[t].col}"` : ''}>${(w.v + T[t].c).normalize('NFC')}</i>${w.post}</b>`;

  const POOL = {
    easy: ws('bà gà bò cò cá lá ba ca'), six: ws('hổ cỏ cọ thỏ'), six2: ws('sữa sứa võ vỏ'), fix: ws('hổ thỏ sữa võ vẽ'),
    all: ws('dê hoa dưa bà gà bò mèo dừa cá lá chó dứa hổ thỏ khỉ cỏ tủ mũ đũa sữa võ kẹo vịt lợn cọ'),
    hear1: ['dưa dừa dứa', 'ca cà cá', 'bò bó', 'ba bà'].map(ws), trio2: ['cò cỏ cọ', 'hồ hổ hố', 'dưa dừa dứa'].map(ws), trio3: ['sữa sửa sứa', 'võ vỏ', 'vẽ vé ve'].map(ws),
    signs: ws('cá gà bò hổ thỏ khỉ mũ dừa sữa gỗ'),
  };
  // Các tiếng đi theo họ (ba bà bá, co cò có cỏ cõ cọ…) để nhiều câu dùng chung giọng đọc.
  const BAD = { 'cá': 1, 'gà': 2, 'bò': 2, 'hổ': 1, 'thỏ': 5, 'khỉ': 2, 'mũ': 2, 'dừa': 2, 'sữa': 2, 'gỗ': 1 };   // biển viết sai thành dấu này
  const SIX = [0, 1, 2, 3, 4, 5], swap = t => 7 - t;

  const P = {
    put: 'Con nghe tiếng này, rồi kéo dấu lên biển cho đúng nhé.', trio: 'Các biển này viết giống nhau, chỉ khác dấu. Con gắn dấu cho đúng hình nhé.', fix: 'Biển này viết sai dấu rồi. Con đổi dấu khác cho đúng hình nhé.', now: 'Biển đang ghi là:', pic: 'Còn hình là:',
    hear: 'Con nghe nhé. Hình nào đúng với tiếng này?', this: 'Hình con chọn là:', need: 'Mình cần tiếng này:', note: 'Con để ý nhé.', read: 'Đọc là:', which: 'Tiếng nào có dấu này?', find: 'Con tìm hết các tiếng có dấu này nhé.', listen: 'Con nghe kĩ lại nhé.', sort: 'Con nghe từng tiếng, rồi cho vào rổ có đúng dấu nhé.',
    bad: 'Có hai biển viết sai dấu. Con nghe tên từng hình, rồi tìm nhé.', okSign: 'Biển này viết đúng rồi. Con đọc cùng mình nhé.', fixed: 'Đúng rồi, phải viết lại là:',
    seek: 'Mình đang tìm:', order: 'Con xếp mỗi hình vào ô có đúng dấu. Mình đi từ trái sang phải nhé.', slot: 'Ô đang sáng cần:', end: 'Biển hàng nào cũng có dấu rồi! Tai con thính lắm!',
  };
  // lời về dấu ghép từ tên dấu và đường giọng; gợi ý lần đầu chỉ nói đường giọng, không nói tên dấu
  const short = t => T[t].name + '.', feel = t => [short(t), T[t].hint], hint = t => [P.note, T[t].hint], has = t => [short(t), P.read];
  const which = t => [P.which, short(t)], find = t => [P.find, short(t), T[t].hint];

  const CSS = `
.DAU-w{white-space:nowrap;font-size:1em;line-height:1.35;font-weight:900;letter-spacing:1px}.DAU-w i{font-style:normal;position:relative;display:inline-block}
.DAU-w i.gap::before{content:"";position:absolute;left:50%;top:-.08em;width:.28em;height:.28em;margin-left:-.19em;border:max(3px,.045em) dashed #e2403a;border-radius:50%;background:#fffaf0}
.DAU-w i.new{animation:K3-swap .4s}
.DAU-row{display:flex;gap:20px;justify-content:center;margin-right:0}
.DAU-st{position:relative;padding:58px 16px 10px;background:#fffaf0;border:6px solid ${K};border-radius:20px;box-shadow:0 9px 0 ${K};display:flex;flex-direction:column;align-items:center;font-family:inherit;color:${K};font-size:88px}
.DAU-st::before{content:"";position:absolute;left:-16px;right:-16px;top:-10px;height:52px;border:5px solid ${K};border-radius:14px 14px 24px 24px;background:repeating-linear-gradient(90deg,var(--a) 0 34px,#fff 34px 68px)}
.DAU-st .K3-p{width:150px;height:150px}.DAU-st .DAU-w{line-height:1.25}
.DAU-st.act{background:#fff1a8}
.DAU-st.one{flex-direction:row;gap:34px;padding:62px 40px 12px;font-size:170px}.DAU-st.one .K3-p{width:210px;height:210px}
.DAU-side{display:flex;flex-direction:column;align-items:center;min-width:330px}.DAU-st.one .DAU-w{line-height:1.2}
.DAU-wave{width:210px;height:84px;background:#e8f6ff;border:4px solid ${K};border-radius:18px;padding:2px 6px;box-sizing:border-box}
.DAU-wave svg{display:block;width:100%;height:100%;overflow:visible}.DAU-wave path{fill:none;stroke-width:10;stroke-linecap:round;stroke-dasharray:260;animation:DAU-go 1.2s ease-out both}
@keyframes DAU-go{from{stroke-dashoffset:260}to{stroke-dashoffset:0}}
.DAU-tray{display:flex;gap:8px;justify-content:center;margin-right:110px;min-height:118px}
.DAU-m{width:100px;height:116px;border-radius:24px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};padding:0;font-family:inherit;font-size:25px;font-weight:900;color:${K};display:flex;flex-direction:column;align-items:center;white-space:nowrap}
.DAU-m svg{width:76px;height:76px;margin-top:2px}.DAU-m.used{visibility:hidden}
.DAU-say{display:flex;align-items:center;gap:26px}.DAU-say .big{font-size:150px;line-height:1.1}
.DAU-say .DAU-wave{width:380px;height:170px;border-width:6px;border-radius:40px;padding:12px 20px;background:#fffaf0}
.DAU-gr{display:grid;gap:34px 20px;margin-right:84px}
.DAU-gr .DAU-st{width:154px;height:216px;box-sizing:border-box;padding:46px 4px 4px;font-size:50px}.DAU-gr .DAU-st::before{height:38px;left:-12px;right:-12px}
.DAU-gr .DAU-st .K3-p{width:92px;height:92px}
.DAU-gr.g3 .DAU-st{width:200px;height:266px;font-size:68px}.DAU-gr.g3 .K3-p{width:122px!important;height:122px!important}
.q_dau3 .K3-card.pic{width:236px;height:248px;font-size:58px}.q_dau3 .K3-card.pic .DAU-w{line-height:1.2}
.q_dau3 .K3-card.pic.solo .K3-p{width:190px;height:190px}
.q_dau3 .K3-card.sm{width:182px;height:232px;font-size:52px}.q_dau3 .K3-slot .K3-p{width:112px;height:112px}.q_dau3 .K3-slot i{flex-direction:column;font-size:46px;font-weight:900}.q_dau3 .K3-slot i i{display:inline-block;border:0;background:none;border-radius:0}
.q_dau3 .K3-slot>span svg{width:84px;height:84px}.q_dau3 .K3-slot>span{background:#fffaf0;border:4px solid ${K};border-radius:20px;height:84px}
.q_dau3 .Q-item{height:226px;min-width:230px;font-size:66px}.q_dau3 .Q-item .DAU-w{line-height:1.2}.q_dau3 .Q-item .K3-p{width:124px;height:124px}
`;
  const roof = (x, w, a, y) => `<path d="M${x + 12} ${y}V640M${x + w - 12} ${y}V640" stroke="#8a5a3b" stroke-width="12"/><path d="M${x} ${y}l22-62h${w - 44}l22 62z" fill="${a}" ${S}/>${Array.from({ length: 4 }, (_, i) => `<path d="M${x + i * w / 4} ${y}h${w / 4}v10a${w / 8} 22 0 0 1-${w / 4} 0z" fill="${i % 2 ? '#fff' : a}" ${S}/>`).join('')}<path d="M${x - 4} 540h${w + 8}v100H${x - 4}z" fill="#d99a55" ${S}/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dauSky" x2="0" y2="1"><stop offset="0" stop-color="#8fdcff"/><stop offset="1" stop-color="#fff3d1"/></linearGradient></defs><rect width="1280" height="800" fill="url(#dauSky)"/><g fill="#fff" opacity=".85"><ellipse cx="330" cy="150" rx="90" ry="26"/><ellipse cx="380" cy="130" rx="54" ry="30"/><ellipse cx="960" cy="180" rx="100" ry="26"/><ellipse cx="910" cy="160" rx="50" ry="28"/></g><path d="M0 520Q200 400 430 490T860 470T1280 500V700H0z" fill="#a8dc8c"/><g opacity=".7">${roof(20, 210, '#ff8fa8', 380)}${roof(1090, 180, '#6cc5f0', 400)}</g><path d="M0 640h1280v160H0z" fill="#efc98f"/><path d="M0 640h1280" stroke="#c99a5c" stroke-width="8"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M250 250h170q36 0 36-26t-26-24t-20 20M860 330h150q30 0 30-24t-24-20"/></g><path d="M0 70Q320 130 640 84T1280 70" fill="none" stroke="${K}" stroke-width="4"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 100} ${86 + (i % 6 ? 8 : 0)}h40l-20 36z" fill="${['#ff7a9c', '#ffd23f', '#7ed957', '#6cc5f0'][i % 4]}" ${S}/>`).join('')}</svg>`;
  const ROOF = ['#ff7a9c', '#4db8f0', '#7ed957', '#ffb02e'];

  function rounds(c, lv) {
    const wave = () => { const e = G.el('div', 'DAU-wave'); e.play = t => { e.innerHTML = t == null ? '<svg viewBox="0 0 200 80"><text x="100" y="66" font-size="72" font-weight="900" text-anchor="middle" fill="#b9aed0">?</text></svg>' : `<svg viewBox="0 0 200 80"><path d="${T[t].w}" stroke="${T[t].col}"/></svg>`; }; e.play(null); return e; };
    const stall = (w, i, html, cls = '') => { const e = G.el('button', 'DAU-st ' + cls, `<span class="K3-p">${pic(w.art)}</span>${html}`); e.style.setProperty('--a', ROOF[i % 4]); return e; };
    const names = async list => { for (const [el, w] of list) await c.lit(el, w.say); };

    // gắn dấu lên một hay nhiều biển; start = dấu sai có sẵn trên biển
    const dress = (list, tones, start) => () => {
      const solo = list.length === 1, on = list.map(() => (start == null ? null : start)); let st, marks, act = 0, tell, wv;
      const draw = () => {
        list.forEach((w, i) => { const b = st[i].querySelector('.DAU-w'); b.outerHTML = word(w, on[i], 1); st[i].classList.toggle('act', !solo && i === act); });
        marks.forEach(m => m.classList.toggle('used', on.includes(m._t)));
      };
      const next = () => { const k = on.indexOf(null); act = k < 0 ? -1 : k; };
      const set = (i, t) => { const j = on.indexOf(t); if (j >= 0) on[j] = null; on[i] = t; next(); draw(); const v = st[i].querySelector('.DAU-w i'); if (v) v.classList.add('new'); if (wv) wv.play(t); };
      const place = async (i, t) => { if (i < 0) return; set(i, t); await tell(() => c.say(syl(list[i], t))); };
      const reset = () => { list.forEach((w, i) => { if (on[i] !== w.t) on[i] = start == null ? null : start; }); next(); draw(); if (wv) wv.play(start); };
      const ask = async () => {
        await c.say(start != null ? P.fix : solo ? P.put : P.trio);
        if (start != null) { const t = on[0] ?? start; wv.play(t); await c.say([P.now, syl(list[0], t), P.pic]); }
        await names(list.map((w, i) => [st[i], w]));
      };
      return c.make({
        key: (start != null ? 'sua-' : solo ? 'gan-' : 'bo-') + list.map(w => w.key).join('_'), label: `${start != null ? 'Sửa dấu' : 'Gắn dấu'}: ${list.map(w => w.k).join(', ')}`,
        build(host, api) {
          // khoá mọi nút trong lúc đọc tiếng bé vừa ghép
          tell = async f => { const all = [...api.ctl, api.row.querySelector('.Q-ok'), host.parentNode.querySelector('.K3-ear')]; c.lock(all, true); await f(); c.open(all); };
          const row = G.el('div', 'DAU-row'), tray = G.el('div', 'DAU-tray'); host.append(row, tray);
          st = list.map((w, i) => {
            const e = stall(w, i, word(w, on[i], 1), solo ? 'one' : ''); row.appendChild(e);
            if (solo) { const s = G.el('div', 'DAU-side'); wv = wave(); s.append(e.querySelector('.DAU-w'), wv); e.appendChild(s); }
            else api.on(e, () => { on[i] = null; act = i; draw(); });
            return e;
          });
          marks = tones.map(t => {
            const m = G.el('button', 'DAU-m', `<svg viewBox="0 0 100 100">${mark(t)}</svg>${T[t].name.split(' ')[t ? 1 : 0].toLowerCase()}`); m._t = t; tray.appendChild(m);
            const go = i => place(i, t).catch(() => {});      // rời bài giữa chừng thì thôi
            return api.drag(m, { targets: () => st, drop: s => s && go(st.indexOf(s)), tap: () => go(solo ? 0 : act) });
          });
          draw(); if (wv) wv.play(start);
        },
        ready: () => !on.includes(null),
        check: () => { const k = list.findIndex((w, i) => on[i] !== w.t); return k < 0 || { k, t: on[k] }; },
        reset, wrong: () => { if (solo) set(0, tones.find(t => t !== list[0].t)); else list.forEach((w, i) => set(i, list[(i + 1) % list.length].t)); },
        solve: async fast => { for (let i = 0; i < list.length; i++) { if (on[i] === list[i].t) continue; set(i, list[i].t); if (!fast) await c.say(syl(list[i], list[i].t)); } },
        ask,
        explain: async r => {
          const w = list[r.k], e = st[r.k];
          if (wv) wv.play(r.t); await c.say(has(r.t)); await c.lit(e, syl(w, r.t));
          await c.say(P.need); if (wv) wv.play(w.t); await c.lit(e, w.say); await c.say(hint(w.t));
        },
        after: async () => { for (let i = 0; i < list.length; i++) await c.lit(st[i], list[i].say); if (solo) await c.say(feel(list[0].t)); },
      });
    };

    // nghe một tiếng, chọn hình: các tiếng chỉ khác nhau ở dấu
    const hear = list => () => {
      const w = one(list), box = G.el('div', 'DAU-say', '<span class="big">👂</span>'), wv = wave(); box.appendChild(wv);
      return c.choice({
        key: 'nghe-' + w.key, label: `Nghe: ${w.k} (${list.map(x => x.k).join(', ')})`, scene: box,
        options: list.map(x => ({ x, ok: x === w, cls: 'pic' + (lv > 1 ? ' solo' : ''), html: card(x.art) + (lv > 1 ? '' : word(x, x.t, 1)) })),
        ask: async () => { await c.say(P.hear); if (lv === 1) wv.play(w.t); await c.say(syl(w, w.t)); },
        explain: async o => { wv.play(o.x.t); await c.say([P.this, o.x.say, P.need]); wv.play(w.t); await c.say([syl(w, w.t), ...hint(w.t)]); },
        after: async () => { wv.play(w.t); await c.say([w.say, ...feel(w.t)]); },
      });
    };

    const sort = (tones, n) => () => {
      const full = w => card(w.art) + word(w, w.t, 1), items = tones.flatMap(t => pick(of(POOL.all, t), Math.ceil(n / tones.length)));
      while (items.length > n) items.splice(Math.floor(Math.random() * items.length), 1);
      return c.sort({
        key: 'ro-' + tones.map(t => T[t].id).join('-'), label: 'Phân loại: ' + tones.map(t => T[t].name.toLowerCase()).join(', '),
        bins: tones.map(t => ({ id: t, html: card(mark(t), T[t].name) })),
        items: items.map(w => ({ w, bin: w.t, html: lv === 1 ? full(w) : card(w.art) + word(w, null) })),
        ask: async () => { await c.say(P.sort); for (const b of c.main.querySelectorAll('.Q-bin')) await c.lit(b, short(b._o.id)); },
        show: it => c.say(it.w.say),
        explain: async (it, bin, api) => { await c.lit(api.bins.find(b => b._o === bin), feel(bin.id)); await c.say(P.listen); await c.lit(api.el, it.w.say); await c.say(hint(it.bin)); },
        placed: async (it, api) => { api.el.innerHTML = full(it.w); api.el.style.visibility = ''; await c.nap(750); },
      });
    };

    const tapTone = t => () => {
      const list = G.shuffle([...pick(of(POOL.all, t), 3), ...pick(POOL.all.filter(w => w.t !== t), 5)]), box = G.el('div', 'DAU-gr'); box.style.gridTemplateColumns = 'repeat(4,154px)';
      const X = list.map((w, i) => { const el = stall(w, i, word(w, w.t)); box.appendChild(el); return { el, w, ok: w.t === t }; });
      return c.tap({
        key: 'tim-' + T[t].id, label: `Tìm tiếng có ${T[t].name.toLowerCase()}`, scene: box, targets: X, reshuffle: () => G.shuffle([...X]).forEach(x => box.appendChild(x.el)),
        ask: () => c.say(find(t)), found: x => c.say(x.w.say),
        explain: async x => { await c.lit(x.el, x.w.say); await c.say([...feel(x.w.t), P.seek, short(t)]); },
      });
    };

    // hai biển viết sai dấu so với hình
    const tapBad = () => {
      const list = pick(POOL.signs, 6), box = G.el('div', 'DAU-gr g3'); box.style.gridTemplateColumns = 'repeat(3,200px)';
      const X = list.map((w, i) => ({ w, ok: i < 2, t: i < 2 ? BAD[w.k] : w.t })); G.shuffle([...X]).forEach((x, i) => { x.el = stall(x.w, i, word(x.w, x.t)); box.appendChild(x.el); });
      return c.tap({
        key: 'bien-sai', label: 'Tìm biển viết sai dấu', scene: box, targets: X, reshuffle: () => G.shuffle([...X]).forEach(x => box.appendChild(x.el)),
        ask: async () => { await c.say(P.bad); await names([...box.children].map(e => [e, X.find(x => x.el === e).w])); },
        found: async x => { await c.say([...has(x.t), syl(x.w, x.t), P.fixed]); x.el.querySelector('.DAU-w').outerHTML = word(x.w, x.w.t, 1); await c.say(x.w.say); },
        explain: async x => { await c.say(P.okSign); await c.lit(x.el, x.w.say); await c.say(feel(x.w.t)); },
      });
    };

    // chỉ nghe tên, chữ không có dấu: tiếng nào mang dấu này?
    const nameQ = t => () => {
      const w = one(of(POOL.all, t)), near = one(of(POOL.all, swap(t))), far = one(POOL.all.filter(x => x.t === 1 || x.t === 5));
      const cards = () => [...c.main.querySelectorAll('.K3-card')];
      return c.choice({
        key: 'ten-' + w.key, label: `Tiếng nào có ${T[t].name.toLowerCase()}: ${w.k}, ${near.k}, ${far.k}`, scene: G.el('div', 'DAU-say', `<span class="K3-panel"><svg viewBox="0 0 100 100" width="190" height="190">${mark(t)}</svg></span>`),
        options: [w, near, far].map(x => ({ x, ok: x === w, cls: 'pic', html: card(x.art) + word(x, null) })),
        ask: async () => { await c.say(which(t)); await names(cards().map(e => [e, e._o.x])); },
        explain: async (o, el) => { await c.lit(el, o.x.say); await c.say([...feel(o.x.t), P.seek, ...feel(t)]); },
        after: async el => { el.querySelector('.DAU-w').outerHTML = word(w, t, 1); await c.say([w.say, ...feel(t)]); },
      });
    };

    const line = () => {
      const tones = pick([1, 2, 3, 4, 5].filter(t => t !== 3 && t !== 4), 1).concat(3, 4), list = G.shuffle(tones).map(t => one(of(POOL.all, t)));
      const light = k => c.main.querySelectorAll('.K3-slot').forEach((s, i) => s.classList.toggle('lit', i === k)); let at = 0;
      return c.order({
        key: 'xep-dau', label: 'Xếp tiếng theo dấu: ' + list.map(w => w.k).join(', '), slotSize: [170, 196], scene: G.el('div'),
        slots: list.map(w => `<svg viewBox="0 0 100 100">${mark(w.t)}</svg>`), items: list.map((w, pos) => ({ w, pos, cls: 'pic sm', html: card(w.art) + word(w, null) })),
        ask: async () => { await c.say(P.order); await names([...c.main.querySelectorAll('.K3-card')].map(e => [e, e._o.w])); light(at); await c.say([P.slot, short(list[at].t)]); },
        explain: async it => { await c.say([P.this, it.w.say, ...feel(it.w.t), P.slot, ...feel(list[at].t)]); },
        placed: async (it, k, api) => { const s = api.slots[k]; s.querySelector('.DAU-w').outerHTML = word(it.w, it.w.t, 1); at = k + 1; light(at); if (at < list.length) await c.say([P.slot, short(list[at].t)]); },
      });
    };

    const free = (list, ...l) => list.filter(w => !l.flat().includes(w));      // không hỏi lại từ vừa gặp
    if (lv === 1) { const h = pick(POOL.hear1, 2), a = one(free(POOL.easy, ...h)), b = one(free(POOL.easy, ...h).filter(w => w.t !== a.t)); return [dress([a], [0, 1, 2]), hear(h[0]), sort([1, 2], 4), dress([b], [0, 1, 2]), hear(h[1])]; }
    if (lv === 2) { const h = pick(POOL.trio2, 2); return [dress([one(free(POOL.six, ...h))], SIX), hear(h[0]), dress(h[1], G.shuffle(h[1].map(w => w.t))), sort(one([[1, 3, 5], [2, 3, 5]]), 5), tapTone(one([1, 2, 3, 5])), dress([one(POOL.six2)], SIX)]; }
    const l = one(POOL.trio3), f = one(free(POOL.fix, l)), ex = [2, 5, 3, 4].filter(t => !l.some(w => w.t === t)).slice(0, 4 - l.length);
    return [sort([3, 4], 5), dress([f], [2, 3, 4, 5], swap(f.t)), tapBad, dress(l, G.shuffle([...l.map(w => w.t), ...ex])), nameQ(one([3, 4])), line];
  }

  G.Q.add({
    id: 'dau', area: 'tv', skill: 'tv.dau', trains: ['tv.dau', 'tv.chu', 'tv.van'],
    title: 'Chợ Dấu Thanh', icon: '🛒', who: '👩‍🌾',
    story: (h, s) => `${h} ơi, ${s} ơi! Gió thổi bay hết dấu trên biển hàng rồi. Gắn lại giúp cô với!`,
    goals: ['Mình nghe giọng đi lên, đi xuống rồi gắn dấu nhé.', 'Hôm nay có đủ các dấu. Mình nghe thật kĩ nhé.', 'Thử thách khó đây! Dấu hỏi và dấu ngã nghe gần giống nhau.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...SIX.flatMap(feel), ...Object.values(W).map(w => w.say), ...POOL.easy.flatMap(w => [0, 1, 2].map(t => syl(w, t))), ...[...POOL.hear1, ...POOL.trio2, ...POOL.trio3].flat().map(w => syl(w, w.t)),
      ...[...POOL.six, ...POOL.six2].flatMap(w => SIX.map(t => syl(w, t))), ...POOL.fix.flatMap(w => [2, 3, 4, 5].map(t => syl(w, t))), ...POOL.trio3.flatMap(l => [2, 3, 4, 5].map(t => syl(l[0], t))), ...POOL.signs.map(w => syl(w, BAD[w.k]))],
  });
})();


// ===== Nhiệm vụ "Đẩy Hay Kéo?" (daykeo) — đẩy, kéo là lực; mạnh, nhẹ; dừng, rẽ; đoán rồi thử, thử nghiệm công bằng =====
(function () {
  const { card, pic, EN } = G.K3, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], coin = () => Math.random() < .5;
  G.learn.SKILLS['kh.luc'] = 'Lực đẩy và lực kéo';
  const st = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  // ---- hình: quái (gốc ở bàn chân, f = hướng nhìn), tay, mũi tên lực
  const mon = (x, y, s, col, f, lean = 0) => `<g transform="translate(${x} ${y}) rotate(${lean}) scale(${s})"><path d="M-7-12V-1h${f * 5}M7-12V-1h${f * 5}" fill="none" ${st}/><path d="M-10-42L-14-55L-2-46M10-42L14-55L2-46" fill="#fff3c9" ${st}/><path d="M-16-15Q-17-47 0-47T16-15Q15-8 0-8T-16-15Z" fill="${col}" ${st}/><circle cx="${f * 4}" cy="-32" r="7.5" fill="#fff" stroke="${K}" stroke-width="2.6"/><circle cx="${f * 7}" cy="-32" r="3.4" fill="${K}"/><path d="M${f * 1}-19q${f * 5} 5 ${f * 10} 0" fill="none" ${st}/></g>`;
  // tay: palm = lòng bàn tay áp vào vật (đẩy), không thì nắm lại (kéo)
  const arm = (x1, y1, x2, y2, col, palm, w = 1) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K}" stroke-width="${10 * w}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${4.6 * w}" stroke-linecap="round"/>${palm ? `<rect x="${x2 - 3 * w}" y="${y2 - 8 * w}" width="${6 * w}" height="${16 * w}" rx="${3 * w}" fill="${col}" stroke="${K}" stroke-width="${2.6 * w}"/>` : `<circle cx="${x2}" cy="${y2}" r="${5.4 * w}" fill="${col}" stroke="${K}" stroke-width="${2.6 * w}"/>`}`;
  const arr = (x1, y1, x2, y2, w = 1) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, h = 13 * w; return `<path transform="translate(${x1} ${y1}) rotate(${a})" d="M0 ${-4.5 * w}H${L - h}V${-10 * w}L${L} 0L${L - h} ${10 * w}V${4.5 * w}H0Z" fill="#ff3d4f" stroke="${K}" stroke-width="${2.6 * w}" stroke-linejoin="round"/>`; };
  const wh = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4a4560" ${st}/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#fff"/>`;
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const crate = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="3" fill="#e0a35e" ${st}/><path d="M${x} ${y}l${s} ${s}M${x + s} ${y}l${-s} ${s}" ${st}/>`;
  const A = '#7ed957', B = '#b58cff', C = '#5ec8ff', D = '#ff9fc8';

  // việc hằng ngày. p = 1 đẩy, 0 kéo; vi = lời giảng; en = câu tiếng Anh
  const IT = {
    thung: { p: 1, t: 'Thùng gỗ', vi: 'Tay đẩy cái thùng ra xa mình.', en: 'Push the box.', d: crate(48, 52, 40) + mon(20, 92, 1, A, 1, 9) + arm(30, 66, 45, 68, A, 1) + arr(46, 32, 88, 32) },
    xenoi: { p: 1, t: 'Xe nôi', vi: 'Tay đẩy xe nôi đi về phía trước.', en: 'Push the pram.', d: `${em('👶', 60, 53, 20)}<path d="M66 54V28A25 25 0 0 1 91 54Z" fill="#ff8fb3" ${st}/><path d="M46 53H92Q90 76 69 76T46 53Z" fill="#ffc2d6" ${st}/><path d="M46 54L36 44" ${st}/>${wh(57, 85)}${wh(81, 85)}` + mon(17, 92, 1, B, 1, 7) + arm(27, 66, 36, 48, B, 1) + arr(42, 14, 84, 14) },
    xichdu: { p: 1, t: 'Xích đu', vi: 'Tay đẩy lưng bạn ra xa.', en: 'Push the swing.', d: `<path d="M44 5H98" ${st} stroke-width="6"/><path d="M58 6L68 68M68 6L82 66" ${st}/>${mon(74, 71, .74, '#ffd23f', 1, -8)}<path d="M61 72L91 67" ${st} stroke-width="6"/>` + mon(20, 94, 1, D, 1, 7) + arm(31, 66, 58, 53, D, 1) + arr(52, 88, 92, 88) },
    bong: { p: 1, t: 'Đá bóng', vi: 'Chân đẩy quả bóng ra xa.', en: 'A kick is a push.', d: mon(24, 88, 1.1, A, 1, -8) + `<path d="M31 76L50 80" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M31 76L48 80" stroke="${A}" stroke-width="5" stroke-linecap="round"/><path d="M46 70L55 72L56 88H43Z" fill="#ff7a2f" ${st}/>${em('⚽', 73, 90, 30)}<path d="M6 94H96" ${st}/>` + arr(52, 48, 94, 48) },
    chuong: { p: 1, t: 'Chuông cửa', vi: 'Ngón tay đẩy cái nút vào trong.', en: 'Push the button.', d: `<path d="M76 6H98V94H76Z" fill="#ffe0a8" ${st}/><rect x="70" y="36" width="8" height="38" rx="2" fill="#dfe6ee" ${st}/><rect x="61" y="45" width="10" height="20" rx="4" fill="#ff5c6c" ${st}/>${em('🔔', 87, 34, 18)}<path d="M2 48H20V74H2Z" fill="${C}" ${st}/><path d="M20 46Q28 42 34 48L58 50Q63 55 58 60L42 61Q44 74 34 76H20Z" fill="#ffd3b0" ${st}/>` + arr(18, 24, 60, 24) },
    ngankeo: { p: 0, t: 'Tủ', vi: 'Tay kéo ngăn kéo về phía mình.', en: 'Pull the drawer.', d: `<path d="M4 26H42V92H4Z" fill="#c98a5a" ${st}/><path d="M42 48H62V66H42Z" fill="#e6b27a" ${st}/><path d="M42 48L48 42H62V48" fill="#fff3d6" ${st}/><path d="M4 47H42M4 69H42" ${st}/>${em('🧦', 53, 48, 14)}` + mon(85, 92, 1, B, -1, 7) + arm(74, 66, 66, 57, B, 0) + arr(48, 20, 90, 20) },
    khoa: { p: 0, t: 'Khoá áo', vi: 'Tay nắm khoá áo rồi kéo lên.', en: 'Pull up the zip.', d: `<path d="M32 16L42 8H58L68 16L92 50L78 60L72 50V94H28V50L22 60L8 50Z" fill="#3f8fff" ${st}/><path d="M41 9L50 56L59 9Z" fill="#fff7e0" ${st}/><path d="M50 56V94" stroke="${K}" stroke-width="8"/><path d="M50 58V94" stroke="#ffd23f" stroke-width="5" stroke-dasharray="3 2.4"/><rect x="46" y="50" width="8" height="11" rx="2" fill="#ffd23f" ${st}/>` + arm(16, 90, 44, 60, '#ffd3b0', 0, 1.25) + arr(67, 74, 67, 28) },
    keoco: { p: 0, t: 'Sợi dây', vi: 'Hai bạn cùng kéo dây về phía mình.', en: 'Pull the rope.', d: `<path d="M22 66H78" stroke="${K}" stroke-width="8"/><path d="M22 66H78" stroke="#f2cf8e" stroke-width="4"/><path d="M50 66V82L42 77Z" fill="#ff5c6c" ${st}/>` + mon(20, 92, 1, A, 1, -16) + mon(80, 92, 1, D, -1, 16) + arm(20, 64, 36, 66, A, 0) + arm(80, 64, 64, 66, D, 0) + arr(44, 22, 8, 22) + arr(56, 22, 92, 22) },
    vali: { p: 0, t: 'Va li', vi: 'Tay kéo va li đi theo mình.', en: 'Pull the suitcase.', d: `<path d="M30 52L50 62" stroke="${K}" stroke-width="5"/><g transform="rotate(-14 22 66)"><rect x="8" y="46" width="28" height="40" rx="6" fill="#ff9a3d" ${st}/><path d="M17 47V85M27 47V85" ${st}/></g>${wh(17, 91, 4.5)}${wh(34, 88, 4.5)}` + mon(78, 92, 1, C, 1, 8) + arm(69, 66, 52, 63, C, 0) + arr(12, 24, 54, 24) },
    carot: { p: 0, t: 'Cà rốt', vi: 'Tay kéo củ cà rốt lên khỏi đất.', en: 'Pull up the carrot.', d: `<path d="M0 72H100V100H0Z" fill="#a9743f" ${st}/><path d="M30 58H50L41 94Z" fill="#ff8a2f" ${st}/><path d="M34 68H42M39 78H45" ${st}/><path d="M40 58Q26 46 30 34Q38 40 40 56Q36 36 43 28Q49 38 42 56Q48 40 54 40Q54 52 42 58Z" fill="#4fc46a" ${st}/>` + mon(80, 73, 1, B, -1, 9) + arm(68, 47, 48, 47, B, 0) + arr(14, 66, 14, 22) },
  };
  const IDS = Object.keys(IT), DAY = IDS.filter(k => IT[k].p), KEO = IDS.filter(k => !IT[k].p);
  const KEOTHUNG = crate(6, 52, 38) + `<path d="M44 70H60" ${st}/>` + mon(82, 92, 1, A, -1, 9) + arm(72, 66, 60, 70, A, 0) + arr(46, 32, 88, 32);
  const art = (k, flip) => flip ? `<g transform="translate(100 0) scale(-1 1)">${IT[k].d}</g>` : IT[k].d;

  const P = {
    day: 'Đây là đẩy.', keo: 'Đây là kéo.', qday: 'Hình nào cũng đang đẩy?', qkeo: 'Hình nào cũng đang kéo?', rday: 'Đẩy là làm vật đi ra xa mình.', rkeo: 'Kéo là làm vật đi về phía mình.',
    flag: 'Mình đưa xe nhỏ tới lá cờ nhé.', dir: 'Con chọn đẩy hay kéo?', str: 'Mình đẩy xe. Con chọn nhẹ hay mạnh?', both: 'Con chọn hai nút rồi bấm Chạy nhé.', manh: 'Mạnh', nhe: 'Nhẹ',
    wday: 'Con đẩy, nên xe đi ra xa quái.', wkeo: 'Con kéo, nên xe lại gần quái.', side: 'Lá cờ lại ở phía bên kia.', over: 'Lực mạnh quá, xe đi qua cờ rồi.', under: 'Lực nhẹ quá, xe chưa tới cờ.', got: 'Xe tới đúng cờ rồi!',
    sort: 'Con nhìn mũi tên rồi chọn đẩy hay kéo nhé.', tday: 'Con tìm hết các hình đang đẩy nhé.', tkeo: 'Con tìm hết các hình đang kéo nhé.',
    force: 'Lực nào làm xe chạy như thế?', far: 'Xe đi xa là nhờ lực mạnh.', near: 'Xe đi một chút là do lực nhẹ.',
    pond: 'Bóng sắp lăn xuống nước. Đẩy thế nào để bóng dừng?', goal: 'Đẩy thế nào để bóng vào lưới nhanh hơn?', turn: 'Đẩy thế nào để bóng rẽ tới lá cờ?', bNguoc: 'Đẩy ngược lại thì bóng chậm dần rồi dừng.', bTheo: 'Đẩy từ phía sau thì bóng lăn nhanh hơn.', bBen: 'Đẩy từ bên cạnh thì bóng rẽ sang bên kia.',
    rule: 'Mạnh đi hai ô, nhẹ đi một ô.', first: 'Lần một.', then: 'Lần hai.', where: 'Xe dừng ở lá cờ màu nào?', mid: 'Sau lần một, xe mới ở đây.',
    fair: 'Mình thử xem đường nào xe đi xa hơn.', fair2: 'Muốn công bằng, chỉ con đường được khác nhau.', fair3: 'Con chỉnh xe ở dưới nhé.', fStr: 'Hai lực đẩy chưa giống nhau.', fLoad: 'Hai xe chở đồ chưa giống nhau.',
    same: 'Ba xe được đẩy mạnh như nhau.', qfar: 'Con đoán xem xe nào đi xa nhất?', qnear: 'Con đoán xem xe nào dừng sớm nhất?', go: 'Mình chạy thử nhé!', san: 'Sàn trơn nên bánh xe lăn dễ.', tham: 'Thảm xù xì, giữ bánh xe lại một chút.', cat: 'Cát mềm, bánh xe bị lún nên đi khó.',
    ramp: 'Mình thả ba xe từ trên dốc xuống.', cao: 'Dốc cao thì xe lao nhanh, đi rất xa.', vua: 'Dốc này cao vừa thôi.', thap: 'Dốc thấp thì xe chậm, dừng sớm.',
    end: 'Công trường xong việc rồi! Con dùng lực giỏi quá!',
  };
  const MV = { 2: ['Đẩy mạnh', 'A big push!'], 1: ['Đẩy nhẹ', 'A small push!'], '-1': ['Kéo nhẹ', 'A small pull!'], '-2': ['Kéo mạnh', 'A big pull!'] };
  // nút lệnh: bàn tay và mũi tên (quái đứng bên trái xe)
  const HAND = p => arm(4, 66, p ? 34 : 38, 66, A, p, 1.5) + (p ? crate(42, 46, 40) : `<path d="M44 66H56" ${st}/>` + crate(56, 46, 40));
  const mv = m => { const w = Math.abs(m) === 2; return HAND(m > 0) + (m > 0 ? arr(w ? 14 : 34, 24, w ? 92 : 64, 24, w ? 1.6 : .85) : arr(w ? 92 : 66, 24, w ? 14 : 36, 24, w ? 1.6 : .85)); };

  const CSS = `
.q_daykeo3 .K3-card.pic{width:238px;height:240px}.q_daykeo3 .K3-card.pic .K3-p{width:172px;height:172px}
.q_daykeo3 .Q-item{height:274px;min-width:250px}.q_daykeo3 .Q-item .K3-p{width:196px;height:196px}.q_daykeo3 .Q-bin>.K3-p{width:132px;height:132px}
.DK-box{width:826px;border:6px solid ${K};border-radius:30px;box-shadow:0 9px 0 ${K};overflow:hidden;background:#cfeeff;flex:none}.DK-box>svg{display:block;width:100%}
.q_daykeo3 .K3-card.DK-b{min-width:0;width:140px;height:144px;padding:4px;font-size:32px;gap:0}.DK-b svg{width:86px;height:86px}
.q_daykeo3 .K3-card.DK-b.on{background:#ffe680;transform:translateY(-8px)}
.q_daykeo3 .K3-card.DK-run{background:#7ed957;min-width:0;width:150px;height:144px;padding:4px;font-size:34px;color:${K}}.DK-run i{font-style:normal;font-size:56px;line-height:1}
.q_daykeo3 .DK-auto .Q-ok:not(.glow){display:none}.q_daykeo3 .K3-cards{gap:18px}
.DK-hint{display:flex;align-items:center;gap:24px}.DK-hint .K3-p{width:290px;height:290px}.DK-hint b{font-size:88px}
.DK-gr{display:grid;grid-template-columns:repeat(3,236px);gap:22px}.DK-gr button{height:236px;border:6px solid ${K};border-radius:30px;background:#fffaf0;padding:22px}.DK-gr svg{width:100%;height:100%;overflow:visible}
.DK-cmd{display:flex;gap:26px;justify-content:center}.DK-cmd div{height:118px;padding:0 18px 0 8px;border-radius:26px;border:6px solid ${K};background:#fffaf0;display:flex;align-items:center;gap:8px;font-size:34px;font-weight:900;transition:transform .2s}.DK-cmd svg{width:100px;height:100px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9b8"/><circle cx="1130" cy="200" r="60" fill="#ffc93d"/><path d="M0 520Q200 400 420 520T860 500T1280 520V800H0Z" fill="#f0b86c"/><g opacity=".75" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M70 640V150H96V640M70 210L96 250M96 210L70 250M70 330L96 370M96 330L70 370M70 450L96 490M96 450L70 490" fill="#ffd23f"/><path d="M20 150H330V172H20Z" fill="#ffd23f"/><path d="M290 172V260" fill="none"/><path d="M262 260H318V300H262Z" fill="#e0725c"/></g><path d="M0 660H1280V800H0Z" fill="#b9793f"/><path d="M0 660H1280" stroke="${K}" stroke-width="5"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 96 - 10} 690h48l-28 34h-48z" fill="${i % 2 ? '#ffd23f' : '#4a4560'}" opacity=".5"/>`).join('')}</svg>`;

  // ---- xe nhỏ (gốc ở giữa, sát đường)
  const cart = (full, col = '#ffc93d') => `${full ? `${crate(-34, -84, 30)}${crate(2, -84, 30)}` : ''}<path d="M-46-56H46L36-20H-36Z" fill="${col}" ${st} stroke-width="5"/><path d="M-46-48H-60" ${st} stroke-width="6"/>${wh(-22, -11, 11)}${wh(22, -11, 11)}`;
  const flagS = (x, y, f = '#ff3d4f') => `<path d="M${x} ${y}V${y - 128}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M${x} ${y - 126}L${x + 50} ${y - 106}L${x} ${y - 86}Z" fill="${f}" ${st}/>`;
  const X0 = 500, STEP = 116, GY = 262, sx = m => X0 + m * STEP;
  const ease = t => 1 - (1 - t) ** 2.4;
  // đường ray 5 ô: quái tay dài đứng bên trái. flags: [{ at, col }]; hide = giấu mũi tên lực
  function track(c, flags, hide) {
    const el = G.el('div', 'DK-box'); let pos = 0, hand = 0;
    el.innerHTML = `<svg viewBox="0 0 860 330"><path d="M0 ${GY}H860V330H0Z" fill="#c98f55"/><path d="M0 ${GY}H860" stroke="${K}" stroke-width="6"/>${[-2, -1, 0, 1, 2].map(m => `<rect x="${sx(m) - 50}" y="${GY + 14}" width="100" height="24" rx="12" fill="${m ? '#ffe9b8' : '#fff'}" stroke="${K}" stroke-width="4"/>`).join('')}${flags.map(f => flagS(sx(f.at) + 8, GY, f.col)).join('')}<g class="m"></g><g class="c">${cart(0)}</g><g class="a"></g></svg>`;
    const M = el.querySelector('.m'), T = el.querySelector('.c'), R = el.querySelector('.a');
    const draw = (m = 0, on = 0) => {
      const x = sx(pos), h = m > 0 ? hand : x - 60, lean = m > 0 ? 10 * on : m < 0 ? -12 * on : 0;
      M.innerHTML = mon(82, GY, 2.7, A, 1, lean);
      T.setAttribute('transform', `translate(${x} ${GY})`);
      R.innerHTML = arm(112, GY - 62, h - (m > 0 ? 4 : 0), GY - 48, A, m > 0, 1.9) + (on && !hide ? (w => m > 0 ? arr(x - (w ? 70 : 30), 92, x + (w ? 70 : 30), 92, w ? 2.6 : 1.5) : arr(x + (w ? 70 : 30), 92, x - (w ? 70 : 30), 92, w ? 2.6 : 1.5))(Math.abs(m) === 2) : '');
    };
    const go = async m => {
      const from = pos, to = pos + m, h0 = sx(from) - 60, n = 30; hand = h0;
      draw(m, .4); await c.nap(300); G.sfx('pop');
      for (let i = 1; i <= n; i++) { pos = from + (to - from) * ease(i / n); hand = Math.min(sx(pos) - 60, h0 + 46); draw(m, 1); await c.nap(30); }
      pos = to; draw(); await c.nap(200);
    };
    draw();
    return { el, go, set(p) { pos = p; draw(); } };
  }
  // các làn đường đua. L: [{ surf, big, full, d }]; dốc: { h, d }
  const SURF = {
    san: { t: 'Sàn trơn', f: '#ffd9a0', d: 590, deco: y => `<path d="M0 ${y + 22}H860M150 ${y}V${y + 22}M420 ${y}V${y + 22}M690 ${y}V${y + 22}" stroke="#d39a52" stroke-width="3"/><path d="M230 ${y + 11}h70M520 ${y + 11}h90" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` },
    tham: { t: 'Thảm dày', f: '#e2506a', d: 330, deco: y => `<path d="M0 ${y + 2}${Array.from({ length: 72 }, () => 'l6-9 6 9').join('')}" fill="#e2506a" stroke="#8f2238" stroke-width="2.5"/><path d="M0 ${y + 22}H860" stroke="#ffd23f" stroke-width="7" stroke-dasharray="16 12"/>` },
    cat: { t: 'Cát', f: '#f3cf6b', d: 140, deco: y => `<path d="M0 ${y + 4}${Array.from({ length: 18 }, () => 'q12-16 24 0t24 0').join('')}V${y + 30}H0Z" fill="#f3cf6b" stroke="#b98a25" stroke-width="2.5"/>${Array.from({ length: 44 }, (_, i) => `<circle cx="${i * 20 + 8}" cy="${y + 14 + (i * 7) % 16}" r="2.6" fill="#a87527"/>`).join('')}` },
  };
  const sPic = s => `<svg x="4" y="8" width="92" height="84" viewBox="120 40 150 137" style="overflow:hidden"><rect x="120" y="110" width="150" height="67" fill="${SURF[s].f}"/><g transform="translate(0 110)">${SURF[s].deco(0)}${s === 'san' ? '' : `<g transform="translate(0 26)">${SURF[s].deco(0)}</g>`}</g><g transform="translate(196 ${s === 'cat' ? 116 : 110})">${cart(0)}</g></svg>`;
  function lanes(c, L, H) {
    const el = G.el('div', 'DK-box'), y = i => H * (i + 1) - 34, X = 196; let k = 0;
    const at = (l, t) => l.h && !t ? [38, -l.h, 0] : l.h ? (t < .35 ? [70 + 200 * (t / .35) ** 1.6, -l.h * (1 - (t / .35) ** 1.6), Math.atan2(l.h, 200) * 57.3] : [270 + l.d * ease((t - .35) / .65), 0, 0]) : [X + l.d * ease(t), 0, 0];
    const draw = () => {
      el.innerHTML = `<svg viewBox="0 0 860 ${H * L.length}">${L.map((l, i) => {
        const [x, dy, r] = at(l, k), S = SURF[l.surf], Y = y(i);
        return `<rect y="${H * i}" width="860" height="${H}" fill="${i % 2 ? '#e2f5ff' : '#cfeeff'}"/><rect y="${Y}" width="860" height="34" fill="${S ? S.f : '#c9c4dd'}"/><path d="M0 ${Y}H860" stroke="${K}" stroke-width="4"/>${S ? S.deco(Y) : ''}${l.h ? `<path d="M0 ${Y}V${Y - l.h}H70L270 ${Y}Z" fill="${l.col}" ${st}/>` : mon(60, Y, 1.5, A, 1, k ? 8 : 0) + arm(78, Y - 34, k ? 146 : X - 48, Y - 32, A, 1, 1.2) + (k ? '' : arr(X + 60, Y - 40, X + (l.big ? 170 : 104), Y - 40, l.big ? 2 : 1))}<g transform="translate(${x} ${Y + dy + (l.surf === 'cat' ? 4 : 0)}) rotate(${r}) scale(${l.h ? .62 : .8})">${cart(l.full, l.cc)}</g>${i ? `<path d="M0 ${H * i}H860" stroke="${K}" stroke-width="5"/>` : ''}`;
      }).join('')}</svg>`;
    };
    draw();
    return { el, draw, async run() { G.sfx('pop'); for (let i = 1; i <= 46; i++) { k = i / 46; draw(); await c.nap(32); } await c.nap(250); } };
  }

  function rounds(c, lv) {
    const btn = (svg, t) => G.el('button', 'K3-card DK-b', pic(svg) + `<span>${t}</span>`);
    const BUT = () => ({ p: btn(HAND(1) + arr(28, 24, 76, 24, 1.3), 'Đẩy'), k: btn(HAND(0) + arr(76, 24, 28, 24, 1.3), 'Kéo'), n: btn('🪶', 'Nhẹ'), m: btn('💪', 'Mạnh') });
    // đưa xe tới cờ. mode: dir (chỉ chọn đẩy/kéo), str (chỉ chọn nhẹ/mạnh), both
    const chay = (goal, mode) => () => {
      const T = track(c, [{ at: goal, col: '#ff3d4f' }]), box = T.el; let d = 0, s = 0, B, run, row, busy = false, res = null;
      const fresh = () => { d = mode === 'str' ? 1 : 0; s = mode === 'dir' ? 2 : 0; res = null; paint(); T.set(0); };
      const paint = () => { B.p.classList.toggle('on', d === 1); B.k.classList.toggle('on', d === -1); B.n.classList.toggle('on', s === 1); B.m.classList.toggle('on', s === 2); };
      const fire = async () => { const ear = box.closest('.K3-scene').querySelector('.K3-ear'); busy = ear.disabled = true; await T.go(d * s); res = d * s; busy = ear.disabled = false; row.querySelector('.Q-ok').click(); };
      G.Q._saidDone = true;
      return c.make({
        key: `xe-${mode}-${goal}`, label: `Đưa xe tới cờ: ${MV[goal][0].toLowerCase()}`,
        build(host, api) {
          host.append(box); row = api.row; row.classList.add('DK-w'); row.parentNode.classList.add('DK-auto'); B = BUT();
          const pick = (b, f, say) => api.on(b, async () => { if (busy || res !== null) return; f(); paint(); G.say(say); if (mode !== 'both') await fire(); });
          pick(B.p, () => { d = 1; }, EN('push')); pick(B.k, () => { d = -1; }, EN('pull')); pick(B.n, () => { s = 1; }, P.nhe); pick(B.m, () => { s = 2; }, P.manh);
          if (mode !== 'str') row.append(B.p, B.k); if (mode !== 'dir') row.append(B.n, B.m);
          if (mode === 'both') {
            run = G.el('button', 'K3-card DK-run', '<i>▶</i>Chạy'); row.append(run);
            api.on(run, async () => { if (busy || res !== null) return; if (!d || !s) { G.sfx('wrong'); (d ? [B.n, B.m] : [B.p, B.k]).forEach(b => c.retrigger(b, 'bad')); return; } await fire(); });
          }
          fresh();
        },
        ready: () => res !== null, check: () => res === goal || { d, s, m: res }, reset: fresh,
        wrong() { d = mode === 'str' ? 1 : goal > 0 ? -1 : 1; s = mode === 'dir' ? 2 : 3 - Math.abs(goal); if (mode === 'both' && coin()) d = -d; res = d * s; paint(); T.set(res); },
        async solve(fast) { d = Math.sign(goal); s = Math.abs(goal); paint(); if (fast) T.set(goal); else { if (run) run.remove(); await T.go(goal); } res = goal; },
        ask: () => c.say([P.flag, P[mode]]),
        explain: async r => { await c.lit(r.d > 0 ? B.p : B.k, r.d > 0 ? P.wday : P.wkeo); await c.say(r.d !== Math.sign(goal) ? P.side : r.s > Math.abs(goal) ? P.over : P.under); },
        brief: r => c.say(r.d !== Math.sign(goal) ? P.side : r.s > Math.abs(goal) ? P.over : P.under),
        after: async () => { box.parentNode.closest('.DK-auto').classList.remove('DK-auto'); row.style.visibility = 'hidden'; await c.say([P.got, EN(MV[goal][1])]); },
      });
    };
    // chọn hình cùng loại với hình mẫu
    const chon = (p, k) => () => {
      const o = one(p ? KEO : DAY);
      return c.choice({
        key: `hinh-${p ? 'day' : 'keo'}-${k}`, label: `Chọn hình đang ${p ? 'đẩy' : 'kéo'}`, scene: G.el('div', 'K3-panel DK-hint', `<span class="K3-p">${pic(p ? IT.thung.d : KEOTHUNG)}</span><b>${p ? 'push' : 'pull'}</b>`),
        options: [k, o].map(x => ({ x, ok: x === k, cls: 'pic', html: card(art(x, coin()), IT[x].t) })),
        ask: () => c.say([p ? P.day : P.keo, EN(p ? 'push' : 'pull'), p ? P.qday : P.qkeo]), explain: async (e, el) => { await c.lit(el, IT[e.x].vi); await c.say(p ? P.rday : P.rkeo); }, brief: () => c.say(p ? P.rday : P.rkeo), after: () => c.say([IT[k].vi, EN(IT[k].en)]),
      });
    };
    const xep = ks => () => c.sort({
      key: 'phan-loai', label: 'Phân loại đẩy và kéo', bins: [{ id: 1, html: `<span class="K3-p">${pic(IT.thung.d)}</span>Đẩy` }, { id: 0, html: `<span class="K3-p">${pic(KEOTHUNG)}</span>Kéo` }],
      items: ks.map(k => ({ k, bin: IT[k].p, html: card(art(k, coin()), IT[k].t) })), ask: () => c.say(P.sort),
      explain: async (it, b, api) => { await c.lit(api.el, IT[it.k].vi); await c.say(it.bin ? P.rday : P.rkeo); }, brief: it => c.say(IT[it.k].vi), placed: it => c.say(EN(IT[it.k].en)),
    });
    const tim = p => () => {
      const box = G.el('div', 'DK-gr'), T = G.shuffle([...any(DAY, 3), ...any(KEO, 3)]).map(k => ({ k, ok: IT[k].p === p, el: G.el('button', '', pic(art(k, coin()))) })); T.forEach(t => box.append(t.el));
      return c.tap({ key: 'tim-' + (p ? 'day' : 'keo'), label: `Tìm hết hình đang ${p ? 'đẩy' : 'kéo'}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)), ask: () => c.say([p ? P.tday : P.tkeo, EN(p ? 'push' : 'pull')]), explain: async t => { await c.lit(t.el, IT[t.k].vi); await c.say(p ? P.rday : P.rkeo); }, found: t => c.say(EN(IT[t.k].en)) });
    };
    // xem xe chạy, đoán lực
    const doan = m => () => {
      const T = track(c, [], true), why = o => c.say(o.x === -m ? (m > 0 ? P.rday : P.rkeo) : Math.abs(m) === 2 ? P.far : P.near), show = async () => { T.set(0); await c.nap(250); await T.go(m); };
      return c.choice({
        key: 'doan-luc-' + m, label: `Xem xe chạy, đoán lực: ${MV[m][0].toLowerCase()}`, scene: T.el, options: [m, -m, Math.sign(m) * (3 - Math.abs(m))].map(x => ({ x, ok: x === m, cls: 'pic', html: card(mv(x), MV[x][0]) })),
        ask: async () => { await show(); await c.say(P.force); },
        explain: async o => { await show(); await why(o); }, brief: why, after: () => c.say(EN(MV[m][1])),
      });
    };
    // bóng đang lăn: dừng, nhanh hơn, rẽ
    const bong = kind => () => {
      const up = coin() ? -1 : 1, V = { nguoc: [-1, 0], theo: [1, 0], tren: [0, -1], duoi: [0, 1] }, side = up < 0 ? 'tren' : 'duoi', ok = { pond: 'nguoc', goal: 'theo', turn: side }[kind];
      const el = G.el('div', 'DK-box'), deco = kind === 'pond' ? `<path d="M650 60Q760 20 840 80T830 300Q740 350 670 290T650 60Z" fill="#4db4ff" ${st}/><path d="M700 130q20-14 40 0t40 0M690 220q20-14 40 0t40 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` : kind === 'goal' ? `<path d="M740 60H830V300H740" fill="#fff" fill-opacity=".6" ${st} stroke-width="9"/><path d="M765 60V300M790 60V300M812 60V300M740 100H830M740 140H830M740 180H830M740 220H830M740 260H830" stroke="${K}" stroke-width="2"/>` : flagS(400, up < 0 ? 134 : 352);
      el.innerHTML = `<svg viewBox="0 0 860 360"><rect width="860" height="360" fill="#8fdc6e"/>${[0, 2, 4].map(i => `<rect x="${i * 172}" width="172" height="360" fill="#7fd05e"/>`).join('')}${deco}<g class="t"><path d="M60 158H240M30 180H250M60 202H240" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="46 20"/></g><g class="b"></g></svg>`;
      const b = el.querySelector('.b'), at = (x, y, h) => { b.innerHTML = `<g transform="translate(${x} ${y})">${em('⚽', 0, 29, 80)}</g>${h || ''}`; };
      const START = 300; at(START, 180);
      const kick = (x, y, v) => { const [a, d] = V[v]; return arr(x - a * 150, y - d * 150, x - a * 48, y - d * 48, 2.4); };
      const run = async v => {
        for (let i = 0; i < 12; i++) { at(START + i * 8, 180); await c.nap(35); }
        const x0 = START + 96, [a, d] = V[v]; G.sfx('pop'); at(x0, 180, kick(x0, 180, v)); await c.nap(500);
        for (let i = 1; i <= 26; i++) { const t = i / 26; at(v === 'theo' ? x0 + (kind === 'goal' ? 390 : 260) * t : v === 'nguoc' ? x0 + 34 * ease(t) : x0 + 20 * t, 180 + d * 105 * t); await c.nap(v === 'theo' ? 18 : 32); }
      };
      const CP = v => { const [a, d] = V[v], hx = 50 - a * 40, hy = 50 - d * 40; return em('⚽', 50 + a * 26, 62 + d * 26, 36) + arr(hx - a * 6, hy - d * 6, 50 + a * 6, 50 + d * 6, 1.7); };
      const why = v => v === 'nguoc' ? P.bNguoc : v === 'theo' ? P.bTheo : P.bBen;
      return c.choice({
        key: `bong-${kind}`, label: `Đẩy bóng để ${{ pond: 'dừng lại', goal: 'nhanh hơn', turn: 'rẽ hướng' }[kind]}`, scene: el, options: (kind === 'turn' ? ['tren', 'duoi', 'theo'] : ['nguoc', 'theo', side]).map(v => ({ v, ok: v === ok, cls: 'pic', html: card(CP(v)) })),
        ask: () => c.say(P[kind]), explain: async o => { await run(o.v); await c.say(why(o.v)); at(START, 180); }, brief: o => c.say(why(o.v)), after: async () => { await run(ok); await c.say(why(ok)); },
      });
    };
    // hai lần lực: xe dừng ở đâu
    const hai = (a, b) => () => {
      const end = a + b, w = [end, a], rest = [b, -end, 1, -1, 2, -2].filter(x => !w.includes(x) && x); w.push(rest[0]);
      const FC = any(['#ff3d4f', '#3f8fff', '#ffd23f'], 3), T = track(c, w.map((at, i) => ({ at, col: FC[i] }))), box = G.el('div', 'Q-stack'), cmd = G.el('div', 'DK-cmd'), ch = [a, b].map(m => G.el('div', '', pic(mv(m)) + MV[m][0])); cmd.append(...ch); box.append(cmd, T.el);
      const tell = async () => { await c.say(P.first); await c.lit(ch[0], MV[a][0]); await c.say(P.then); await c.lit(ch[1], MV[b][0]); };
      return c.choice({
        key: `hai-${a}-${b}`, label: `${MV[a][0]} rồi ${MV[b][0].toLowerCase()}: xe dừng ở đâu`, scene: box, options: w.map((at, i) => ({ at, ok: !i, cls: 'num', html: `<svg viewBox="0 0 70 134" width="80" height="128"><g transform="translate(0 2)">${flagS(12, 130, FC[i])}</g></svg>` })),
        ask: async () => { await tell(); await c.say([P.rule, P.where]); }, explain: async () => { await T.go(a); await c.lit(ch[0], P.mid); await c.lit(ch[1], MV[b][0]); T.set(0); }, brief: () => c.say(P.rule), after: async () => { await T.go(a); await T.go(b); await c.say(P.got); },
      });
    };
    // thử nghiệm công bằng: chỉnh xe dưới giống xe trên, chỉ đường khác
    const congbang = s2 => () => {
      const top = { surf: 'san', big: coin(), full: coin() }, low = { surf: s2, big: !top.big, full: !top.full, cc: '#7fd3ff' }, start = { ...low }; let R, B;
      const dist = l => SURF[l.surf].d * (l.big ? 1 : .55); [top, low].forEach(l => { l.d = 0; });
      const set = o => { Object.assign(low, o); R.draw(); B.n.classList.toggle('on', !low.big); B.m.classList.toggle('on', low.big); B.e.classList.toggle('on', !low.full); B.f.classList.toggle('on', low.full); };
      return c.make({
        key: 'cong-bang-' + s2, label: 'Thử nghiệm công bằng: chỉ đổi mặt đường',
        build(host, api) {
          R = lanes(c, [top, low], 172); host.append(R.el); const svg = f => `<g transform="translate(50 92) scale(.86)">${cart(f, '#7fd3ff')}</g>`;
          B = { ...BUT(), e: btn(svg(0), 'Trống'), f: btn(svg(1), 'Chở đồ') };
          [[B.n, { big: false }], [B.m, { big: true }], [B.e, { full: false }], [B.f, { full: true }]].forEach(([b, o]) => { api.row.append(b); api.on(b, () => set(o)); }); set({});
        },
        check: () => low.big !== top.big ? 'fStr' : low.full !== top.full ? 'fLoad' : true, reset: () => set({ big: start.big, full: start.full }), wrong: () => set(coin() ? { big: top.big, full: !top.full } : { big: !top.big, full: top.full }),
        async solve(fast) { if (!fast) await c.nap(400); set({ big: top.big }); if (!fast) await c.nap(700); set({ full: top.full }); },
        ask: () => c.say([P.fair, P.fair2, P.fair3]), explain: r => c.say([P[r], P.fair2]), brief: r => c.say(P[r]),
        after: async () => { [top, low].forEach(l => { l.d = dist(l); }); await c.say(P.go); await R.run(); await c.say(P.san); await c.say(P[s2]); },
      });
    };
    // đoán trước rồi thử: ba mặt đường hoặc ba dốc
    const dua = (doc, far) => () => {
      const L = doc ? [['cao', 64, 500, '#ff9a3d'], ['vua', 40, 300, '#ffd23f'], ['thap', 18, 130, '#7ed957']].map(([id, h, d, col]) => ({ id, h, d, col })) : Object.keys(SURF).map(id => ({ id, surf: id, big: 1, d: SURF[id].d }));
      const ok = far ? L[0] : L[2], R = lanes(c, G.shuffle([...L]), doc ? 142 : 124);
      return c.choice({
        key: `${doc ? 'doc' : 'duong'}-${far ? 'xa' : 'gan'}`, label: `${doc ? 'Dốc' : 'Mặt đường'} nào xe ${far ? 'đi xa nhất' : 'dừng sớm nhất'}`, scene: R.el,
        options: L.map(l => ({ l, ok: l === ok, cls: 'pic', html: doc ? card(`<path d="M4 88V${88 - l.h * 1.05}H22L78 88Z" fill="${l.col}" ${st}/><path d="M2 88H98" ${st}/><g transform="translate(19 ${88 - l.h * 1.05}) scale(.28)">${cart(0)}</g>`) : card(sPic(l.surf), SURF[l.surf].t) })),
        ask: () => c.say([doc ? P.ramp : P.same, far ? P.qfar : P.qnear]), explain: (o, el) => c.lit(el, P[o.l.id]), brief: () => c.say(P[ok.id]), after: async () => { await c.say(P.go); await R.run(); await c.say(P[ok.id]); },
      });
    };
    const h2 = any([[2, -1], [-2, 1], [1, 1], [-1, -1], [1, -2], [-1, 2]], 2), g2 = one([[1, -2], [2, -1], [1, -1], [2, -2]]);
    if (lv === 1) return [chon(1, one(DAY.filter(k => k !== 'thung'))), chay(coin() ? 2 : -2, 'dir'), chay(one([1, 2]), 'str'), chon(0, one(KEO)), xep([...any(DAY, 2), ...any(KEO, 2)])];
    if (lv === 2) return [chay(g2[0], 'both'), xep(coin() ? [...any(DAY, 3), ...any(KEO, 2)] : [...any(DAY, 2), ...any(KEO, 3)]), doan(one([2, 1, -1, -2])), chay(g2[1], 'both'), tim(coin() ? 1 : 0), bong(one(['pond', 'goal']))];
    return [hai(...h2[0]), dua(0, coin()), congbang(one(['tham', 'cat'])), bong(one(['turn', 'pond'])), dua(1, coin()), hai(...h2[1])];
  }

  G.Q.add({
    id: 'daykeo', fresh: true, area: 'kh', skill: 'kh.luc', trains: ['kh.vatlieu', 'en.tu'],
    title: 'Đẩy Hay Kéo?', icon: '🛒', who: '👷',
    story: h => `${h} ơi, xe nhỏ cần tới đúng chỗ. Giúp quái với!`,
    goals: ['Mình tập đẩy và kéo nhé.', 'Mình chọn cả hướng và lực nhé.', 'Thử thách khó đây! Mình đoán trước rồi chạy thử nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...IDS.flatMap(k => [IT[k].vi, EN(IT[k].en)]), ...Object.values(MV).flatMap(([v, e]) => [v, EN(e)]), EN('push'), EN('pull')],
  });
})();

