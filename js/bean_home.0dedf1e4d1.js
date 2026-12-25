// ===== Màn chọn trò của Bean: G.beanHome(el, { just }) vẽ vào khung trống phủ kín màn =====
// Hai lớp: khu vườn có 5 nơi (mỗi nơi một nhóm trò) và Teddy cầm trò gợi ý; chạm một nơi thì mở ra tối đa 8 trò mỗi trang.
// Nhóm lấy từ `zone` khi khai báo trò, thiếu thì tra OLD, không biết thì vào 'play'. Nhóm chưa có trò nào thì không vẽ.
// Nơi thứ sáu là nhà cây của Bean và Mina (truyện, tranh và màn chọn tập ở G.BK.house trong bean_mina.js).
// Chừa 110px trên cùng cho hàng nút chung và góc trái dưới 130x130 cho nút ôn bài.
(function () {
  const { A, S, K, el, p } = G.BK, N = '';
  const PER = 8, DEAF_MS = 450;                                       // số trò mỗi trang; vừa đổi màn thì lờ các chạm thừa một lúc
  const T = (t, s) => `<g transform="${t}">${s}</g>`;
  const rect = (x, y, w, h, r, f, x2 = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
  const txt = (x, y, s, t, f) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" text-anchor="middle" font-family="'Baloo 2',Arial" fill="${f}" stroke="${K}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const OLD = {};                                                     // nhóm của các trò có từ trước; thứ tự ở đây cũng là thứ tự bày ra
  for (const [z, s] of Object.entries({
    en: 'animals moo food colors hide garden dance', math: 'count shapes size line more blocks', world: 'home sense order',
    me: 'feel need body drum', play: 'turnip pairs puzzle' })) s.split(' ').forEach(i => { OLD['be_' + i] = z; });
  const RANK = Object.keys(OLD);

  // ---------- hình của 5 nơi, khung 300x260, chân ở y = 252
  const shade = (w = 118) => el(150, 246, w, 12, 'rgba(43,33,64,.18)', N);
  const cube = (x, y, c, d, t) => rect(x, y, 88, 88, 14, c) + rect(x + 11, y + 11, 66, 66, 9, d, N) + txt(x + 44, y + 66, 62, t, '#fff');
  const car = (x, c, d, load) => load + rect(x, 176, 62, 46, 8, c) + txt(x + 31, 213, 38, d, '#fff') + [16, 46].map(a => el(x + a, 230, 13, 13, '#5b4a7a') + el(x + a, 230, 4.5, 4.5, '#ffd23f', N)).join('');
  const box = (x, y, c) => rect(x, y, 26, 26, 5, c);
  const win = (x, a) => rect(x, 142, 66, 66, 12, '#fff3c4') + T(`translate(${x + 7} 148) scale(.54)`, A[a]) + p(`M${x - 6} 212h78v11h-78z`, '#ffb3c6');
  const tune = (x, y, c, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M0 0V-40L26-48V-8', 'none', S.replace('"3"', '"6"')) + el(-8, 1, 10, 8, c) + el(18, -7, 10, 8, c));
  const curtain = f => T(f, p('M40 66h62q-4 64-44 100l-2 62H40z', '#ff5a5a') + p('M58 70q-1 60-8 92M78 70q-4 46-20 80', 'none', S.replace(K, '#c93447')));
  const H = G.BK.house, HOUSE = 'mina';
  const ZONES = {
    en: { name: 'Tiếng Anh', sky: '#ffe9c2', hill: '#ffd08a', front: '#ffbd66', art: shade() +
      T('translate(8 74) scale(.98)', A.dog) + T('translate(196 82) scale(.92)', A.duck) + cube(60, 160, '#ff7f50', '#ff9a72', 'A') + cube(152, 160, '#3fa7f0', '#6cc0fa', 'B') + cube(106, 70, '#5fbf45', '#83d66a', 'C') +
      T('translate(119 6) scale(.62)', A.bird) },
    math: { name: 'Toán', sky: '#cfe8ff', hill: '#a5cdf7', front: '#86b8ee', art: shade(136) + p('M4 246h292', 'none', S.replace('"3"', '"7"')) +
      el(38, 84, 16, 13, '#fff') + el(66, 58, 21, 17, '#fff') + el(100, 34, 25, 19, '#fff') +
      p('M22 128l-6-22h36l-6 22z', '#ffd23f') + rect(23, 126, 22, 30, 3, '#5b4a7a') + rect(8, 150, 64, 66, 16, '#ff5a5a') + rect(58, 112, 44, 104, 8, '#ff7f8f') + rect(50, 98, 60, 18, 8, '#ffd23f') + rect(68, 126, 26, 30, 6, '#d8f1ff') +
      el(24, 176, 4, 5, K, N) + el(44, 176, 4, 5, K, N) + p('M26 189q8 8 16 0') + p('M4 214h104v10H4z', '#5b4a7a') + el(30, 228, 16, 16, '#5b4a7a') + el(30, 228, 5, 5, '#ffd23f', N) + el(80, 228, 16, 16, '#5b4a7a') + el(80, 228, 5, 5, '#ffd23f', N) +
      p('M106 216h8M174 216h8M240 216h6', 'none', S.replace('"3"', '"6"')) +
      car(113, '#3fa7f0', 1, box(131, 151, '#ffd23f')) + car(178, '#5fbf45', 2, box(181, 151, '#ff7f50') + box(211, 151, '#ff7f50')) + T('translate(1 0)', car(237, '#a06be0', 3, box(240, 151, '#3fa7f0') + box(270, 151, '#3fa7f0') + box(255, 126, '#3fa7f0'))) },
    world: { name: 'Khám Phá', sky: '#d6f5e4', hill: '#9fe0bd', front: '#7fcfa4', art:
      p('M112 168L124 206M188 168L176 206M150 176V206', 'none', S.replace('"3"', '"4"')) + el(150, 94, 88, 88, '#54b6f2') +
      p('M84 40q22-30 58-32q10 14-6 22q8 14-12 20q-6 22-22 14q-20 2-18-24z', '#6cc94f') + p('M170 14q46 10 60 48q-14 16-28 4q-24 2-20-16q-22-8-12-36z', '#6cc94f') + p('M72 104q24-14 44 6q10 18-8 30q-4 18-16 14q-20-22-20-50z', '#6cc94f') + p('M168 92q28-12 54 4q8 34-22 58q-14 4-16-16q-24-16-16-46z', '#6cc94f') +
      el(150, 94, 88, 88, 'none') + el(108, 46, 9, 15, 'rgba(255,255,255,.75)', N + 'transform="rotate(38 108 46)"') +
      T('translate(120 176) scale(.4)', A.frog) + T('translate(144 172) scale(.42)', A.rabbit) + p('M112 206h76l-8 42q-1 6-8 6h-44q-7 0-8-6z', '#d99a52') + p('M108 202h84v13h-84z', '#ffd23f') + p('M120 230h60M136 217l3 35M164 217l-3 35', 'none', S.replace('"3"', '"2.5"')) },
    me: { name: 'Con Và Bạn', sky: '#ffe0ec', hill: '#ffbdd3', front: '#ffa3c1', art: shade() +
      rect(212, 30, 26, 60, 4, '#c98a52') + rect(52, 112, 196, 134, 10, '#fffaf0') + p('M150 14L276 112q4 12-10 12H34q-14 0-10-12z', '#ff6f91') + p('M150 100q-30-18-30-38q2-16 17-16q9 0 13 9q4-9 13-9q15 0 17 16q0 20-30 38z', '#fff') +
      win(62, 'girl') + win(172, 'cat') + p('M134 246v-62q0-18 16-18t16 18v62z', '#5bb8f5') + el(158, 212, 3.5, 3.5, '#ffd23f') },
    play: { name: 'Truyện Và Nhạc', sky: '#eadcff', hill: '#cdb2f5', front: '#b796ec', art: shade(128) +
      rect(36, 60, 228, 172, 8, '#6a4bb0') + el(150, 150, 74, 74, '#ffe9a8', N) + curtain('') + curtain('translate(300 0) scale(-1 1)') +
      p('M24 66V42q0-10 10-10h72q14-26 44-26t44 26h72q10 0 10 10v24q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0z', '#ffd23f') + p('M150 14l6 12l13 2l-9 9l2 13l-12-6l-12 6l2-13l-9-9l13-2z', '#fff') +
      tune(112, 142, '#ff5a5a', .8) + tune(184, 136, '#3fa7f0', .8) + T('translate(128 90) scale(.46)', A.mouse || A.cat) +
      p('M150 168q-24-18-62-8v54q38-10 62 8q24-18 62-8v-54q-38-10-62 8zM150 168v54', '#fff') + p('M100 178q20-3 38 6M100 194q20-3 38 6', 'none', S.replace(K, '#9d86c9')) + T('translate(164 166) scale(.36)', A.apple) + rect(18, 228, 264, 20, 8, '#d99a52') },
  };
  const pic = (z, c = '') => `<svg class="${c}" viewBox="0 0 300 260" style="overflow:visible">${ZONES[z].art}</svg>`;

  // khu vườn: trời, đồi, lối đi dẫn từ Teddy tới từng nơi
  const bloom = ([x, y, f]) => T(`translate(${x} ${y})`, [0, 72, 144, 216, 288].map(a => `<circle cy="-9" r="7" fill="${f}" transform="rotate(${a})"/>`).join('') + '<circle r="5.5" fill="#ff9f2f"/>');
  const tree = (x, y, s) => T(`translate(${x} ${y}) scale(${s})`, p('M-9 0l3-50h12l3 50z', '#a8713f') + p('M-44-52q-18-34 14-48q4-40 36-34q34 0 30 36q26 18 6 46q-20 18-42 6q-26 14-44-6z', '#57b84a') + [[-20, -84], [12, -104], [18, -66]].map(a => el(a[0], a[1], 6, 6, '#ff5a5a')).join(''));
  const road = w => `fill="none" stroke-width="${w}" stroke-linecap="round"`;
  const WAY = 'M640 830Q640 700 640 560M640 640Q470 720 300 716M640 640Q800 720 990 716M640 600C480 590 440 450 210 430M640 600C800 590 840 450 1070 430';
  const GARDEN = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe9ff"/><circle cx="466" cy="172" r="64" fill="#ffe27a" opacity=".4"/><circle cx="466" cy="172" r="46" fill="#ffd95a"/>
<g fill="#fff" opacity=".9"><path d="M394 214q6-34 44-28q16-30 50-10q32-4 32 26q20 2 16 20H392q-10-3 2-8zM796 262q6-34 44-28q16-30 50-10q32-4 32 26q20 2 16 20H794q-10-3 2-8z"/></g>
<path d="M0 380q200-90 460-10t820-40v470H0z" fill="#b4ea98"/><path d="M0 470q330-90 640-10t640-30v370H0z" fill="#97dd7a"/><path d="M0 640q320-60 660-10t620-20v190H0z" fill="#7ccf62"/>
<path d="${WAY}" stroke="#d9b679" ${road(64)}/><path d="${WAY}" stroke="#f6dfae" ${road(52)}/>
${tree(30, 640, 1)}${tree(1256, 620, 1.05)}
${[[400, 560, '#fff'], [60, 690, '#ffb3c6'], [860, 570, '#ffe27a'], [470, 776, '#ffb3c6'], [812, 778, '#fff'], [1222, 740, '#ffe27a'], [930, 520, '#ffb3c6'], [180, 470, '#ffe27a']].map(bloom).join('')}</svg>`;

  const ARROW = (f, d) => `<svg viewBox="0 0 100 100">${T(d < 0 ? 'translate(100 0) scale(-1 1)' : '', p('M14 38h36V16l38 34l-38 34V62H14z', f, S.replace('"3"', '"6"')))}</svg>`;
  const CSS = `
.BH{position:absolute;inset:0;overflow:hidden;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:#2b2140}
.BH button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;color:inherit}
.BH-bg,.BH-bg>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.BH-w{position:absolute;left:0;right:0;top:110px;bottom:0;animation:BH-in .25s ease-out}
.BH-z{position:absolute;padding:0;border:0;background:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:130px;min-height:130px;transition:transform .12s}
.BH-z:active,.BH-z.go{transform:scale(1.07)}
.BH-z svg{flex:1;min-height:0;width:100%}
.BH-z i{flex:none;font-style:normal;font-weight:800;font-size:clamp(19px,3.3vh,27px);line-height:1.15;background:#fffaf0;border:4px solid #2b2140;border-radius:18px;padding:3px 16px 0;margin-top:-2px;white-space:nowrap}
.BH-z.en{left:1.5%;top:5%;width:22%;height:42%}.BH-z.world{left:54.5%;top:0;width:20%;height:41%}.BH-z.me{right:1.5%;top:5%;width:22%;height:42%}
.BH-z.mina{isolation:isolate;left:26%;top:0;width:26%;height:46%}
.BH-z.mina .m{position:absolute;right:-7%;bottom:15%;width:24%;height:34%}.BH-z.mina.on .m svg{animation:BH-n 1s ease-in-out infinite;transform-origin:50% 100%}
.BH-z.mina.on::before{content:"";position:absolute;inset:12% 12% 16%;z-index:-1;border-radius:50%;background:#fff3a8;box-shadow:0 0 40px 40px #fff3a8;animation:BH-glow 1.5s ease-in-out infinite}
.BH-z.mina .w{position:absolute;left:-2%;bottom:17%;display:flex;flex-direction:column;gap:3px;width:58px}
.BH-z.math{left:max(142px,12.5%);top:51%;width:25%;height:47%}.BH-z.play{right:7%;top:51%;width:25%;height:47%}
.BH-z.world svg{animation:BH-fly 5s ease-in-out infinite}
.BH-t{position:relative;border-radius:40px;border:6px solid #2b2140;box-shadow:0 9px 0 rgba(43,33,64,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:4px;min-width:0;min-height:0;transition:transform .1s}
.BH-t:active{transform:translateY(6px)}
.BH-t b{position:absolute;right:-10px;top:-16px;width:58px;height:58px}
.BH-t b svg{width:100%;height:100%;display:block;overflow:visible}
.BH-t.just b{animation:BH-s .9s ease-out .25s backwards}
.BH-now{position:absolute;left:50%;top:47%;bottom:1%;height:auto;aspect-ratio:200/240;transform:translateX(-50%);padding:0;border:0;border-radius:40px;box-shadow:none;background:none;display:block}
.BH-now:active{transform:translateX(-50%) scale(1.05)}
.BH-now>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.BH-now .c{position:absolute;left:18%;top:50%;width:64%;aspect-ratio:1/.9;border-radius:26px;border:5px solid #2b2140;box-shadow:0 0 0 7px #ffd23f;display:flex;align-items:center;justify-content:center}
.BH-now .c svg{width:78%;height:84%;overflow:visible}
.BH-now .g{position:absolute;left:18%;top:50%;width:64%;aspect-ratio:1/.9;border-radius:44px;background:#ffd23f;box-shadow:0 0 0 12px #ffd23f,0 0 34px 34px #fff3a8;animation:BH-glow 1.5s ease-in-out infinite}
.BH-g{position:absolute;left:166px;right:36px;top:14px;bottom:26px;display:grid;grid-template-columns:repeat(var(--c),minmax(0,var(--m)));grid-template-rows:repeat(var(--r),minmax(0,var(--h,1fr)));gap:26px 24px;align-content:center;justify-content:center}
.BH-w.more .BH-g{right:166px}
.BH-g .BH-t{animation:BH-pop .32s ease-out backwards}
.BH-g .BH-t>svg{flex:0 1 var(--a);min-height:0;width:84%;overflow:visible}
.BH-g .BH-t span{font-size:clamp(18px,1.75vw,25px);font-weight:800;line-height:1.1;text-wrap:balance;max-width:calc(100% - 26px);padding-bottom:6px}
.BH-g .BH-t.next>svg{animation:BH-n 1.4s ease-in-out infinite}
.BH-b{position:absolute;padding:0;width:134px;height:134px;border-radius:50%;border:6px solid #2b2140;box-shadow:0 8px 0 rgba(43,33,64,.85);transition:transform .1s}
.BH-b:active{transform:translateY(6px)}
.BH-b svg{width:74%;height:74%;display:block;margin:auto}
.BH-back{left:16px;top:12px;background:#ff9f5a}.BH-more{right:16px;top:50%;margin-top:-75px;background:#ffd23f}
.BH-id{position:absolute;left:8px;top:168px;width:150px;height:min(150px,calc(100% - 168px - 136px));pointer-events:none}
.BH-id svg{width:100%;height:100%}
.BH-d{position:absolute;right:16px;width:134px;top:50%;margin-top:78px;display:flex;justify-content:center;gap:10px;pointer-events:none}
.BH-d u{width:20px;height:20px;border-radius:50%;border:4px solid #2b2140;background:#fffaf0}.BH-d u.on{background:#ffd23f}
@keyframes BH-in{from{opacity:0;transform:scale(.96)}}
@keyframes BH-pop{from{opacity:0;transform:scale(.8)}}
@keyframes BH-fly{50%{transform:translateY(8px)}}
@keyframes BH-n{50%{transform:scale(1.1)}}
@keyframes BH-glow{50%{transform:scale(1.1);opacity:.6}}
@keyframes BH-s{0%{transform:scale(6);opacity:0}70%{transform:scale(.85)}}`;
  const STAR = `<svg viewBox="0 0 100 100">${p('M50 6l14 29l32 4l-24 22l6 32l-28-16l-28 16l6-32L4 39l32-4z', '#ffd23f', S.replace('"3"', '"7"'))}</svg>`;

  // Nhớ trong lúc mở máy: thứ tự bày (để ô không nhảy chỗ) và nơi bé đang đứng (null là khu vườn).
  let order = null, at = null;
  document.addEventListener('bum:kid', () => { order = at = null; });
  const played = i => ((G.state && G.state.keys) || []).includes(i);
  const zoneOf = g => { const z = g.zone || OLD[g.id]; return ZONES[z] ? z : 'play'; };

  function lists() {
    const by = Object.fromEntries(G.BK.games.map(g => [g.id, g])), rank = i => { const n = RANK.indexOf(i); return n < 0 ? RANK.length : n; };
    const ids = Object.keys(by).sort((a, b) => rank(a) - rank(b));
    if (!order) order = [...ids.filter(i => !played(i)), ...ids.filter(played)];   // trò chưa chơi đứng trước
    order = [...order, ...ids.filter(i => !order.includes(i))].filter(i => by[i]);
    const z = {}; for (const k of Object.keys(ZONES)) { const l = order.map(i => by[i]).filter(g => g.zone !== HOUSE && zoneOf(g) === k); if (l.length) z[k] = l; }
    return z;
  }
  // Trò gợi ý: trò chưa chơi của nơi kế tiếp sau nơi vừa chơi; chơi hết rồi thì mỗi ngày một nơi khác
  function today(Z) {
    const zs = Object.keys(Z), all = Object.values(Z).flat(), got = ((G.state && G.state.keys) || []).map(i => all.find(g => g.id === i)).filter(Boolean);
    const from = got.length ? zs.indexOf(zoneOf(got[got.length - 1])) + 1 : 0;
    for (let i = 0; i < zs.length; i++) { const g = Z[zs[(from + i) % zs.length]].find(x => !played(x.id)); if (g) return g; }
    const d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), l = Z[zs[day % zs.length]];
    return l && l.slice().sort((a, b) => (a.id < b.id ? -1 : 1))[Math.floor(day / zs.length) % l.length];
  }

  G.beanHome = (host, o = {}) => {
    const Z = lists(), root = G.el('div', 'BH'), bg = G.el('div', 'BH-bg'); let view = null, gone = false, deaf = 0, just = o.just;
    root.append(G.el('style', null, CSS), bg); host.innerHTML = ''; host.appendChild(root);
    const find = i => { for (const z in Z) { const n = Z[z].findIndex(g => g.id === i); if (n >= 0) return { z, pg: Math.floor(n / PER) }; } return null; };
    const free = () => !gone && performance.now() >= deaf;
    // đang tì tay lên màn thì trình duyệt không báo click cho ngón thứ hai: tự nhận khi ngón đó nhấc lên ngay trên nút
    const tap = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary && b.contains(document.elementFromPoint(e.clientX, e.clientY))) fn(); }; };
    const swap = (cls, back) => { bg.innerHTML = back; if (view) view.remove(); view = G.el('div', 'BH-w' + cls); root.appendChild(view); };
    const play = x => { if (!free()) return; gone = true; at = find(x.id); G.sfx('tap'); window.__shell.runLesson(x.lesson); };
    const go = to => { if (!free()) return; G.sfx('tap'); at = to; just = null; deaf = performance.now() + DEAF_MS; draw(); };
    const button = (cls, html, label, fn) => { const b = G.el('button', cls, html); b.setAttribute('aria-label', label); tap(b, fn); view.appendChild(b); return b; };

    function garden() {
      swap('', GARDEN);
      for (const z in Z) button('BH-z ' + z, pic(z) + `<i>${ZONES[z].name}</i>`, ZONES[z].name, () => go({ z, pg: 0 })).dataset.zone = z;
      if (H) {
        const on = H.ready(), n = H.done(), short = n > 0 && n < H.episodes.length && !on;
        button('BH-z mina' + (on ? ' on' : ''), `${H.icon()}<div class="m">${H.minaSvg()}</div>${short ? `<div class="w">${[1, 0].map(j => H.plank(H.wood() > j)).join('')}</div>` : ''}<i>Nhà Cây</i>`, 'Nhà cây', () => go({ z: HOUSE, pg: 0 })).dataset.zone = HOUSE;
      }
      const x = today(Z); if (!x) return;
      const b = button('BH-t BH-now next', `<div class="g"></div>${G.BK.body('happy')}<div class="c" style="background:${x.color || '#fffaf0'}">${G.BK.svg(x.art)}</div>
<svg viewBox="0 0 200 240">${el(37, 178, 13, 15, '#c98a52')}${el(163, 178, 13, 15, '#c98a52')}</svg>`, x.title, () => play(x));
      b.dataset.id = x.id;
    }
    function zone() {
      const { z, pg } = at, list = Z[z], c = ZONES[z], pages = Math.ceil(list.length / PER), show = list.slice(pg * PER, pg * PER + PER);
      swap(pages > 1 ? ' more' : '', G.BK.meadow(c.sky, c.hill, c.front));
      const g = G.el('div', 'BH-g'), n = pages > 1 ? PER : list.length;     // ít trò thì ô to ra
      g.style.cssText = `--c:${n > 6 ? 4 : n === 4 ? 2 : Math.min(3, n)};--r:${n > 3 ? 2 : 1};--m:${n > 6 ? '1fr' : '340px'};--a:${n > 6 ? 200 : 240}px${n > 3 ? '' : ';--h:380px'}`; view.appendChild(g);
      const next = show.find(x => !played(x.id));                      // chỉ một ô nhún nhảy
      show.forEach((x, i) => {
        const b = G.el('button', 'BH-t' + (x === next ? ' next' : '') + (x.id === just ? ' just' : ''), `${G.BK.svg(x.art)}<span>${x.title}</span>${played(x.id) || x.id === just ? `<b>${STAR}</b>` : ''}`);
        b.style.background = x.color || '#fffaf0'; b.style.animationDelay = i * .03 + 's'; b.dataset.id = x.id; tap(b, () => play(x)); g.appendChild(b);
      });
      button('BH-b BH-back', ARROW('#fffaf0', -1), 'Về khu vườn', () => go(null));
      view.appendChild(G.el('div', 'BH-id', pic(z)));
      if (pages > 1) {
        button('BH-b BH-more', ARROW('#fffaf0', 1), 'Trang khác', () => go({ z, pg: (pg + 1) % pages }));
        view.appendChild(G.el('div', 'BH-d', Array.from({ length: pages }, (_, i) => `<u class="${i === pg ? 'on' : ''}"></u>`).join('')));
      }
    }
    function house() {
      swap(' house', H.back()); view.style.top = '0'; deaf = Math.max(deaf, performance.now() + DEAF_MS);
      H.screen(view, { tap: (b, fn) => tap(b, () => { if (free()) fn(); }), play: i => { const x = G.BK.games.find(g => g.id === i); play(x); at = { z: HOUSE, pg: 0 }; } });
      button('BH-b BH-back', ARROW('#fffaf0', -1), 'Về khu vườn', () => { G.stop(); go(null); }).style.top = '122px';
    }
    function draw() { if (H && at && at.z === HOUSE) house(); else if (at && Z[at.z] && at.pg * PER < Z[at.z].length) zone(); else { at = null; garden(); } }
    if (just && find(just)) at = find(just);
    draw(); if (H && !(at && at.z === HOUSE)) H.call();
  };
})();
