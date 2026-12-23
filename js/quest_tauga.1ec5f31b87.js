// ===== Nhiệm vụ "Ga Tàu Đúng Giờ" (tauga) — tự quay kim cho đúng giờ tàu: giờ đúng, giờ rưỡi, một giờ sau và trước =====
// t = { h: 1..12, half }. Kim ngắn màu đỏ chỉ giờ, kim dài màu xanh. Kim ngắn nhích theo kim dài như đồng hồ thật.
(function () {
  const { EN, pic } = G.K3, K = '#2b2140', RED = '#e23d4f', BLUE = '#1f78d1', N = G.NUM;
  const EW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const hop = (h, k) => (h - 1 + k + 12) % 12 + 1, add = (t, k) => ({ h: hop(t.h, k), half: !!t.half });
  const vn = t => `${N[t.h]} giờ${t.half ? ' rưỡi' : ''}`, en = t => EN(t.half ? `half past ${EW[t.h]}` : `${EW[t.h]} o'clock`);
  const txt = t => `${t.h} giờ${t.half ? ' rưỡi' : ''}`, txe = t => t.half ? `half past ${t.h}` : `${t.h} o'clock`;
  const id = t => t.h + (t.half ? 'r' : ''), H = h => ({ h, half: false }), R = h => ({ h, half: true });
  const any = a => G.shuffle(a)[0];

  const P = {
    turn: 'Con quay kim đồng hồ tới giờ tàu chạy nhé.', runs: 'Tàu chạy lúc', first: 'Kim dài chỉ đúng rồi. Con chỉ quay kim ngắn màu đỏ thôi.', both: 'Con quay kim dài màu xanh trước, rồi quay kim ngắn màu đỏ.',
    swap: 'Con nhầm hai kim rồi. Kim ngắn màu đỏ mới chỉ giờ.', long: 'Kim dài màu xanh chưa đúng chỗ.', longO: 'Giờ đúng thì kim dài chỉ số mười hai.', longH: 'Giờ rưỡi thì kim dài chỉ số sáu.',
    now: 'Đồng hồ này đang chỉ', need: 'Mình cần', must: 'Kim ngắn phải chỉ đúng số', mid: 'Kim ngắn phải nằm giữa số', and: 'và số', means: 'nghĩa là',
    at: 'Kim ngắn chỉ đúng số', past: 'Kim ngắn đi qua số', notyet: 'nhưng chưa tới số', notAt: 'Kim ngắn không chỉ số', yet: 'Kim ngắn chưa tới số', tip: 'Con nhìn đầu mũi tên màu đỏ nhé.', chose: 'Con chọn', so: 'Vậy đây là',
    which: 'Đồng hồ ở ga đang chỉ mấy giờ? Con chọn tàu chạy đúng giờ đó nhé.', twelve: 'Số mười hai là chỗ của kim dài. Mình đọc giờ ở kim ngắn nhé.', clock: 'Con nghe giờ rồi chọn đồng hồ đúng nhé.', go: 'Tu tu! Tàu chạy đúng giờ rồi!',
    sort: 'Con xếp đồng hồ vào rổ giờ đúng hoặc giờ rưỡi nhé. Con nhìn kim dài.', sorted: 'Con biết vì kim dài chỉ cho mình giờ đúng hay giờ rưỡi.',
    isNow: 'Bây giờ là', later: 'Một giờ nữa tàu chạy. Con quay kim tới giờ tàu chạy nhé.', round: 'Sau một giờ, kim dài đi hết một vòng rồi về chỗ cũ.', plus: 'Thêm một giờ thì kim ngắn đi tới đúng một số.',
    arrive: 'Tàu tới ga lúc', before: 'Tàu đã đi hết một giờ. Con quay kim về lúc tàu bắt đầu đi nhé.', minus: 'Lùi một giờ thì kim ngắn lùi lại đúng một số.',
    order: 'Sáng nay có ba chuyến tàu. Con xếp tàu chạy sớm nhất lên trước nhé.', then: 'rồi mới tới', ordered: 'Con xếp từ sớm tới muộn rồi. Đúng lắm!',
    broken: 'Có hai đồng hồ hỏng, kim ngắn chỉ sai chỗ. Con tìm cả hai nhé.', fine: 'Đồng hồ này chạy đúng.', ruleO: 'Kim dài chỉ số mười hai thì kim ngắn chỉ đúng một số.', ruleH: 'Kim dài chỉ số sáu thì kim ngắn nằm giữa hai số.', fixed: 'Con tìm giỏi quá! Bác thợ sẽ sửa hai đồng hồ này.',
    halfQ: 'Nửa giờ nữa là mấy giờ?', halfWay: 'Nửa giờ thì kim dài đi nửa vòng, xuống tới số sáu.', hour: 'Vậy là một giờ rồi, nhiều hơn nửa giờ.', gone: 'Giờ này đã qua rồi.',
    next: 'Tàu nào sắp chạy tiếp theo?', left: 'Tàu này đã chạy mất rồi.', wait: 'Tàu này chạy muộn hơn. Có tàu khác chạy sớm hơn.', know: 'Con biết vì đó là giờ gần nhất sắp tới.',
    end: 'Tàu nào cũng chạy đúng giờ! Con chỉnh đồng hồ giỏi lắm!',
  };
  const mustAt = t => t.half ? [P.mid, N[t.h], P.and, N[hop(t.h, 1)]] : [P.must, N[t.h]];
  const isAt = t => t.half ? [P.past, N[t.h], P.notyet, N[hop(t.h, 1)]] : [P.at, N[t.h]];
  const longP = t => t.half ? P.longH : P.longO;

  // ---- hình ----
  const arrow = (w, tip, head, col) => `<path d="M${-w} 13V${head}H${-w * 2.2}L0 ${tip}L${w * 2.2} ${head}H${w}V13Z" fill="${col}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const SH = arrow(5.8, -45, -27, RED), LO = arrow(3.8, -66, -50, BLUE);
  // o: { sa, ma } góc kim; bỏ sa thì không vẽ kim ngắn
  function face(sa, ma) {
    let s = `<circle r="104" fill="${K}"/><circle r="99" fill="#ffc23d"/><circle r="91" fill="#fffdf4" stroke="${K}" stroke-width="3"/>`;
    for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6, x = Math.sin(a), y = -Math.cos(a); s += `<circle cx="${(x * 95).toFixed(1)}" cy="${(y * 95).toFixed(1)}" r="2.6" fill="${K}"/><text class="TG-n" data-n="${h}" x="${(x * 77).toFixed(1)}" y="${(y * 77 + 8).toFixed(1)}" text-anchor="middle" font-size="23" font-weight="900" fill="${K}">${h}</text>`; }
    return `<svg class="TG-face" viewBox="-106 -106 212 212">${s}<g class="TG-l" style="transform:rotate(${ma}deg)">${LO}</g>${sa == null ? '' : `<g class="TG-s" style="transform:rotate(${sa}deg)">${SH}</g>`}<circle r="7.5" fill="#ffd23f" stroke="${K}" stroke-width="3"/></svg>`;
  }
  const clock = t => face(t.h * 30 + (t.half ? 15 : 0), t.half ? 180 : 0), clk = t => `<span class="K3-p">${clock(t)}</span>`;
  const wheel = (x, r) => `<g class="TG-w"><circle cx="${x}" cy="${128 - r}" r="${r}" fill="#ffd23f" stroke="${K}" stroke-width="5"/><path d="M${x - r + 5} ${128 - r}h${2 * r - 10}M${x} ${133 - 2 * r}v${2 * r - 10}" stroke="${K}" stroke-width="4"/></g>`;
  const engine = col => `<g class="TG-puff" fill="#fff" stroke="${K}" stroke-width="3"><circle cx="146" cy="6" r="10"/><circle cx="124" cy="-6" r="7"/></g><path d="M134 24h24l-5 26h-14z" fill="${K}"/><path d="M70 48h88q22 0 22 28v30H70z" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M12 20h66v86H12z" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M4 10h82v14H4z" fill="${K}"/><rect x="24" y="34" width="40" height="32" rx="5" fill="#d6f1ff" stroke="${K}" stroke-width="4"/><path d="M180 104l22 14h-36z" fill="${RED}" stroke="${K}" stroke-width="4"/><circle cx="142" cy="70" r="5" fill="${K}"/><circle cx="163" cy="70" r="5" fill="${K}"/><path d="M144 82q8 9 17 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>${wheel(40, 22)}${wheel(98, 16)}${wheel(144, 16)}`;
  const car = (x, col, who) => `<g transform="translate(${x} 0)"><path d="M-14 100h20" stroke="${K}" stroke-width="7"/><rect x="4" y="36" width="142" height="70" rx="10" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M0 28h150v12H0z" fill="${K}"/>${who.map((w, i) => `<rect x="${18 + i * 62}" y="50" width="50" height="38" rx="6" fill="#d6f1ff" stroke="${K}" stroke-width="4"/><text x="${43 + i * 62}" y="83" text-anchor="middle" font-size="34">${w}</text>`).join('')}${wheel(38, 14)}${wheel(112, 14)}</g>`;
  const COL = ['#4fb3e8', '#7ed957', '#ff8a5c', '#c79bf2', '#ff9fc4'];
  const train = () => { const w = G.shuffle(['🐻', '🐰', '🐼', '🐸', '🐵', '🐱', '🦊']), q = G.shuffle(COL); return `<svg class="TG-train" viewBox="0 -18 520 150">${car(6, q[1], w.slice(0, 2))}${car(160, q[2], w.slice(2, 4))}<g transform="translate(314 0)">${engine(q[0])}</g></svg>`; };
  const trainCard = (t, i) => `<span class="K3-p"><svg viewBox="0 -18 208 150">${engine(COL[i])}</svg></span><span>${txt(t)}</span>`;

  const CSS = `
.q_tauga3 .TG-st{position:relative;width:100%;height:100%}
.q_tauga3 .TG-train{position:absolute;left:36px;bottom:-14px;height:136px;overflow:visible}
.q_tauga3 .TG-train.go{transition:transform 1.9s cubic-bezier(.5,0,.8,.6);transform:translateX(1150px)}
.q_tauga3 .TG-puff{animation:TG-puff 1.2s ease-in-out infinite alternate}
@keyframes TG-puff{to{transform:translate(-8px,-8px);opacity:.6}}
.q_tauga3 .TG-clk{position:absolute;left:215px;top:0;width:410px;height:410px;border-radius:50%;background:none;border:0;padding:0;touch-action:none;cursor:grab}
.q_tauga3 .TG-face{width:100%;height:100%;overflow:visible;display:block;pointer-events:none}
.q_tauga3 .TG-s,.q_tauga3 .TG-l{transition:transform .22s,opacity .25s}
.q_tauga3 .slow .TG-s,.q_tauga3 .slow .TG-l{transition:transform 1s}
.q_tauga3 .TG-dim{opacity:.18}
.q_tauga3 .TG-hot path{stroke:#ffb800;stroke-width:7px;paint-order:stroke}
.q_tauga3 .TG-n.r{fill:${RED};font-size:32px}.q_tauga3 .TG-n.b{fill:${BLUE};font-size:32px}
.q_tauga3 .TG-post{position:absolute;left:404px;top:400px;width:32px;height:160px;background:#6d5a8e;border:5px solid ${K};box-sizing:border-box}
.q_tauga3 .TG-bd{position:absolute;left:0;top:20px;width:200px;box-sizing:border-box;padding:12px 4px 16px;border-radius:24px;background:#2f3b63;border:6px solid ${K};box-shadow:0 8px 0 ${K};color:#fff;font-weight:900;font-size:40px;line-height:1.15;text-align:center}
.q_tauga3 .TG-bd b{display:block;font-size:92px;line-height:1;color:#ffd23f}
.q_tauga3 .TG-bd i{display:block;font-style:normal;font-size:44px}
.q_tauga3 .TG-bd hr{border:0;border-top:5px dashed #8b9bd0;margin:8px 14px}
.q_tauga3 .TG-pk{position:absolute;right:0;width:112px;height:150px;border-radius:26px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};padding:6px}
.q_tauga3 .TG-pk.sel{background:#ffe680;transform:scale(1.07)}
.q_tauga3 .TG-pk svg{width:100%;height:100%}
.q_tauga3 .TG-big{width:auto;height:100%;max-height:410px;aspect-ratio:1}
.q_tauga3 .K3-card.pic{width:240px;height:240px;font-size:34px}
.q_tauga3 .K3-card.pic .K3-p{width:204px;height:150px}
.q_tauga3 .K3-card.ck .K3-p{width:216px;height:216px}
.q_tauga3 .K3-card.ok .K3-p>svg:not(.TG-face){transition:transform 1s ease-in .2s;transform:translateX(1100px)}
.q_tauga3 .Q-bin .K3-p{width:128px;height:128px}.q_tauga3 .Q-bin .Q-got .K3-p{width:28px;height:28px}
.q_tauga3 .Q-item{height:316px;border-radius:50%;width:316px;box-sizing:border-box;padding:0}
.q_tauga3 .Q-item .K3-p{width:290px;height:290px}
.q_tauga3 .K3-card.sm{width:196px;height:196px;min-width:0;padding:0}.q_tauga3 .K3-card.sm .K3-p{width:176px;height:176px}
.q_tauga3 .K3-slot .K3-p{width:176px;height:176px}
.q_tauga3 .TG-gr{display:grid;grid-template-columns:repeat(3,216px);gap:26px}
.q_tauga3 .TG-gr button{width:216px;height:216px;border-radius:50%;background:none;border:0;padding:0}
.q_tauga3 .TG-gr .Q-hit.found,.q_tauga3 .TG-gr .Q-hit.glow{border-radius:50%}
.q_tauga3 .TG-gr .Q-lit{border-radius:50%}
.q_tauga3 .TG-gr .Q-hit.g-locked{opacity:1;filter:none}
.q_tauga3 .TG-gr .found::after{content:'🔧';position:absolute;right:-6px;bottom:-6px;font-size:66px}.q_tauga3 .TG-gr button{position:relative}
.q_tauga3 .TG-say{gap:18px;font-size:60px;padding:14px 34px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="taugaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6f7"/><stop offset="1" stop-color="#fff1cf"/></linearGradient></defs><rect width="1280" height="800" fill="url(#taugaSky)"/>
<g fill="#fff" opacity=".85"><ellipse cx="330" cy="150" rx="80" ry="24"/><ellipse cx="370" cy="130" rx="46" ry="26"/><ellipse cx="960" cy="110" rx="90" ry="24"/><ellipse cx="920" cy="92" rx="44" ry="26"/></g>
<path d="M0 520q200-120 420-30t420-40 440 60v290H0z" fill="#a9dc8b"/><path d="M0 590q320-70 660-10t620-20v240H0z" fill="#86c96c"/>
<g stroke="${K}" stroke-width="5"><path d="M20 610V330h190v280z" fill="#ffd9a8"/><path d="M4 336L115 236l112 100z" fill="#e8705c" stroke-linejoin="round"/><path d="M84 610V490a32 32 0 0 1 64 0v120z" fill="#8a5a3b"/><rect x="42" y="370" width="50" height="54" rx="6" fill="#d6f1ff"/><rect x="138" y="370" width="50" height="54" rx="6" fill="#d6f1ff"/><circle cx="115" cy="300" r="18" fill="#fffdf4"/><path d="M115 300v-11M115 300h8" stroke-width="4"/></g>
<g stroke="${K}" stroke-width="5"><path d="M1168 610V480" /><circle cx="1168" cy="440" r="56" fill="#5aa84e"/><path d="M1240 610V520"/><circle cx="1240" cy="490" r="42" fill="#6dbb58"/></g>
<path d="M0 646h1280v28H0z" fill="#b8a48c"/>${Array.from({ length: 27 }, (_, i) => `<rect x="${i * 48 + 6}" y="652" width="26" height="20" rx="4" fill="#8a5a3b"/>`).join('')}<path d="M0 652h1280" stroke="${K}" stroke-width="7"/><path d="M0 674h1280v126H0z" fill="#e5d3b8"/><path d="M0 674h1280v12H0z" fill="#ffd23f" stroke="${K}" stroke-width="3"/></svg>`;

  function rounds(c, lv) {
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')];
    // làm nổi một kim: 'l' | 's' | null
    const spot = (root, w) => { const q = k => root.querySelector('.TG-' + k); for (const k of ['l', 's']) { q(k).classList.toggle('TG-hot', w === k); q(k).classList.toggle('TG-dim', !!w && w !== k); } };
    const told = async (root, w, what) => { spot(root, w); await c.say(what); spot(root, null); };

    // ---- Tự quay kim. o: { t đích, from: { h, k } (k = số kim dài chỉ), lock (kim dài đứng yên), en, board, key, label, ask, teach(r, st), tail } ----
    const turnQ = o => () => {
      const t = o.t, goal = t.half ? 6 : 12; let st, act, box, svg, picks, ang = { s: 0, l: 0 }, grab = null;
      const sAng = () => st.h * 30 + (st.k % 12) * 2.5, near = (a, to) => a + ((to - a) % 360 + 540) % 360 - 180;
      const draw = () => {
        ang.s = near(ang.s, sAng()); ang.l = near(ang.l, st.k * 30);
        svg.querySelector('.TG-s').style.transform = `rotate(${ang.s}deg)`; svg.querySelector('.TG-l').style.transform = `rotate(${ang.l}deg)`;
        if (lv < 3) svg.querySelectorAll('.TG-n').forEach(n => { const v = +n.dataset.n; n.classList.toggle('b', v === st.k); n.classList.toggle('r', v !== st.k && v === st.h && st.k === 12); });
      };
      const sel = k => { act = k; picks.forEach(p => p.classList.toggle('sel', p.dataset.k === k)); };
      const reset = () => { st = { ...o.from }; draw(); sel(o.lock || o.from.k === goal ? 's' : 'l'); };
      const pt = e => { const r = box.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.hypot(x, y) / r.width * 212 }; };
      const gap = (a, b) => Math.abs(near(0, a - b));
      const move = e => { const { a, d } = pt(e); if (d < 12) return; const was = st.h + '/' + st.k; if (grab === 's') st.h = (Math.round((a - (st.k % 12) * 2.5) / 30) + 11) % 12 + 1; else st.k = (Math.round(a / 30) + 11) % 12 + 1; if (was !== st.h + '/' + st.k) { G.sfx('tap'); draw(); } };
      return c.make({
        key: o.key || `quay-${o.en ? 'en-' : ''}${id(t)}`, label: o.label || `Quay kim tới ${o.en ? txe(t) : txt(t)}`, skill: o.en ? 'en.ngay' : undefined,
        build(host, api) {
          const w = G.el('div', 'TG-st', `<div class="TG-post"></div>${train()}<div class="TG-bd">${o.board || (o.en ? (t.half ? `<i>half past</i><b>${t.h}</b>` : `<b>${t.h}</b><i>o'clock</i>`) : `<b>${t.h}</b><i>giờ${t.half ? ' rưỡi' : ''}</i>`)}</div>`); host.append(w);
          box = G.el('button', 'TG-clk', face(0, 0)); box.setAttribute('aria-label', 'Đồng hồ'); svg = box.firstChild; w.append(box);
          picks = [['s', RED, SH, -52], ['l', BLUE, LO, -72]].map(([k, , p, y], i) => { const b = G.el('button', 'TG-pk', `<svg viewBox="-34 ${y} 68 ${16 - y + 4}">${p}</svg>`); b.dataset.k = k; b.style.top = 10 + i * 176 + 'px'; b.setAttribute('aria-label', i ? 'Kim dài' : 'Kim ngắn'); if (o.lock && i) b.style.display = 'none'; w.append(b); return api.on(b, () => sel(k)); });
          api.on(box, () => {});
          // chạm gần kim nào thì cầm kim đó; chạm chỗ trống hoặc chạm số thì kim đang chọn quay tới
          let pid = null;   // ngón đang quay kim
          box.addEventListener('pointerdown', e => {
            if (box.disabled || grab) return; const { a, d } = pt(e), ns = gap(a, ang.s) < 20 && d < 56, nl = gap(a, ang.l) < 16 && d < 72 && !o.lock;
            const k = ns && nl ? (d > 48 ? 'l' : act) : ns ? 's' : nl ? 'l' : act; sel(k); grab = k; pid = e.pointerId; try { box.setPointerCapture(e.pointerId); } catch (x) {} if (!ns && !nl) move(e);
          });
          box.addEventListener('pointermove', e => { if (grab && e.pointerId === pid && !box.disabled) move(e); });
          ['pointerup', 'pointercancel'].forEach(n => box.addEventListener(n, e => { if (e.pointerId !== pid) return; if (grab === 'l' && lv < 3 && st.k === goal) sel('s'); grab = null; }));   // kim dài xong thì tới kim ngắn
          reset();
        },
        ready: () => st.h !== o.from.h || st.k !== o.from.k,
        check: () => st.h === t.h && st.k === goal ? true : st.k !== goal ? (st.k === t.h && st.h === 12 && !t.half ? 'swap' : 'long') : 'short',
        reset, wrong: () => { st = { h: hop(t.h, o.from.h === hop(t.h, 1) ? -1 : 1), k: goal }; draw(); },
        solve: async fast => {
          if (fast) { st = { h: t.h, k: goal }; draw(); return; }
          svg.classList.add('slow');
          if (st.k !== goal) { sel('l'); st.k = goal; draw(); await c.nap(1000); } await told(svg, 'l', longP(t));
          sel('s'); st.h = t.h; draw(); await c.nap(1000); await told(svg, 's', isAt(t)); svg.classList.remove('slow');
        },
        ask: o.ask || (async () => { await c.say(P.turn); await c.say([P.runs, (o.en ? en : vn)(t)]); if (o.en) await c.say(en(t)); if (lv === 1) await c.say(o.lock ? P.first : P.both); }),
        explain: async r => {
          if (o.teach && await o.teach(r, st, svg)) return;
          if (r === 'swap') return c.say(P.swap);
          if (o.en) await c.say([en(t), P.means, vn(t)]);
          if (r === 'long') { await told(svg, 'l', P.long); return c.say(longP(t)); }
          await told(svg, 's', [P.now, vn({ h: st.h, half: t.half })]); await c.say([P.need, vn(t)]); await c.say(mustAt(t));
        },
        after: async () => { G.sfx('star'); c.main.querySelector('.TG-train').classList.add('go'); await c.say([P.go, (o.en ? en : vn)(t)]); if (o.tail) await c.say(o.tail); await c.nap(600); },
      });
    };
    // ---- Đọc đồng hồ ga rồi chọn đoàn tàu ----
    const readQ = (t, others) => () => {
      const big = G.el('div', 'TG-big', clock(t));
      return c.choice({
        key: 'doc-' + id(t), label: `Đọc giờ: ${txt(t)}`, scene: big, options: [t, ...others].map((x, i) => ({ t: x, ok: !i, cls: 'pic', html: trainCard(x, i) })),
        ask: () => c.say(P.which),
        explain: async o => {
          await c.say([P.chose, vn(o.t)]);
          if (o.t.half !== t.half) return told(big, 'l', longP(t));
          if (o.t.h === 12) await told(big, 'l', P.twelve); else await told(big, 's', [t.half ? P.yet : P.notAt, N[o.t.h]]);
          await told(big, 's', P.tip);          // lần đầu chưa đọc hộ giờ đúng
        },
        brief: async () => { await told(big, 's', isAt(t)); await c.say([P.so, vn(t)]); },
        after: () => c.say(vn(t)),
      });
    };
    // ---- Nghe giờ rồi chọn đồng hồ ----
    const findQ = (t, others, eng) => () => c.choice({
      key: `tim-${eng ? 'en-' : ''}${id(t)}`, label: `Tìm đồng hồ ${eng ? txe(t) : txt(t)}`, skill: eng ? 'en.ngay' : undefined,
      scene: G.el('div', 'K3-panel TG-say', `🚂 <span>${eng ? txe(t) : txt(t)}</span>`), options: [t, ...others].map((x, i) => ({ t: x, ok: !i, cls: 'pic ck', html: clk(x) })),
      ask: async () => { await c.say(P.clock); await c.say((eng ? en : vn)(t)); if (eng) await c.say(en(t)); },
      explain: async (o, el) => {
        if (eng) await c.say([en(t), P.means, vn(t)]);
        await c.say([P.now, vn(o.t)]);
        if (o.t.half !== t.half) { spot(el, 'l'); await c.say([P.need, vn(t)]); await c.say(longP(t)); spot(el, null); } else { await c.say([P.need, vn(t)]); await c.say(mustAt(t)); }
      },
      brief: () => c.say([longP(t), ...mustAt(t)]), after: () => c.say((eng ? en : vn)(t)),
    });
    const sortQ = () => {
      const hs = G.shuffle([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      return c.sort({
        key: 'xep', label: 'Phân loại giờ đúng và giờ rưỡi',
        bins: [{ id: 0, html: `<span class="K3-p">${face(null, 0)}</span>Giờ đúng` }, { id: 1, html: `<span class="K3-p">${face(null, 180)}</span>Giờ rưỡi` }],
        items: hs.slice(0, 4).map((h, i) => ({ bin: i % 2, html: clk({ h, half: !!(i % 2) }) })),
        ask: () => c.say(P.sort), explain: (it, bin, api) => told(api.el, 'l', it.bin ? P.longH : P.longO), after: () => c.say(P.sorted),
      });
    };
    const orderQ = () => {
      const a = any([5, 6, 7, 8]), T = any([[H(a), R(a), H(a + 2)], [H(a), H(a + 1), R(a + 1)], [R(a), H(a + 1), R(a + 2)]]);
      return c.order({
        key: 'som-muon', label: 'Xếp giờ tàu từ sớm tới muộn', scene: G.el('div', '', `<svg viewBox="0 -18 208 150" height="150" style="overflow:visible">${engine(COL[0])}</svg>`),
        slots: ['1', '2', '3'], slotSize: [190, 190], items: T.map((t, pos) => ({ t, pos, cls: 'sm', html: clk(t) })),
        ask: () => c.say(P.order), explain: async (it, pos) => { await c.say([P.now, vn(it.t)]); await c.say([vn(T[pos]), P.then, vn(it.t)]); },
        brief: (it, pos) => c.say([vn(T[pos]), P.then, vn(it.t)]), placed: it => c.say(vn(it.t)), after: () => c.say(P.ordered),
      });
    };
    const brokenQ = () => {
      const h = G.shuffle([1, 2, 3, 4, 8, 9, 10]), box = G.el('div', 'TG-gr');
      const T = [{ ok: true, half: true, a: face(h[0] * 30, 180) }, { ok: true, half: false, a: face(h[1] * 30 + 15, 0) }, ...[H(h[2]), R(h[3]), R(h[4]), H(h[5])].map(t => ({ half: t.half, a: clock(t) }))].map(o => ({ ...o, el: G.el('button', '', o.a) }));
      const mix = () => G.shuffle(T).forEach(o => box.append(o.el)), rule = o => o.half ? P.ruleH : P.ruleO; mix();
      return c.tap({
        key: 'hong', label: 'Tìm đồng hồ có kim ngắn sai chỗ', scene: box, targets: T, reshuffle: mix,
        ask: () => c.say(P.broken), explain: t => c.lit(t.el, [P.fine, rule(t)]), found: t => told(t.el, 's', rule(t)), after: () => c.say(P.fixed),
      });
    };
    const halfQ = h => () => c.choice({
      key: 'nua-gio-' + h, label: `Nửa giờ sau ${h} giờ`, scene: G.el('div', 'TG-big', clock(H(h))), options: [R(h), H(h + 1), R(h - 1)].map((x, i) => ({ t: x, ok: !i, cls: 'pic ck', html: clk(x) })),
      ask: () => c.say([P.isNow, vn(H(h)), P.halfQ]),
      explain: async o => { await c.say([P.chose, vn(o.t)]); await c.say(o.t.half ? P.gone : P.hour); await c.say(P.halfWay); },
      brief: () => c.say(P.halfWay), after: () => c.say([vn(R(h)), P.halfWay]),
    });
    const nextQ = h => () => {
      const now = R(h), box = G.el('div', 'TG-big', clock(now));
      return c.choice({
        key: 'tiep-' + id(now), label: `Bây giờ ${txt(now)}, tàu nào chạy tiếp`, scene: box, options: [H(h + 1), H(h), H(h + 2)].map((x, i) => ({ t: x, ok: !i, cls: 'pic', html: trainCard(x, i) })),
        ask: async () => { await c.say([P.isNow, vn(now)]); for (const el of cards()) await c.lit(el, [P.runs, vn(el._o.t)]); await c.say(P.next); },
        explain: async o => { await c.say([P.chose, vn(o.t)]); await c.say([P.isNow, vn(now)]); await c.say(o.t.h === h ? P.left : P.wait); },
        after: () => c.say([vn(H(h + 1)), P.know]),
      });
    };
    // một giờ sau (k = 1), một giờ trước (k = -1)
    const shiftQ = (a, k) => {
      const t = add(a, k), back = k < 0, small = x => `<i>${x}</i>`;
      return turnQ({
        t, from: { h: a.h, k: a.half ? 6 : 12 }, key: `${back ? 'truoc' : 'sau'}-1-gio-${id(a)}`, label: `Một giờ ${back ? 'trước' : 'sau'} ${txt(a)}`,
        board: back ? `${small('🚂 ❓')}<hr>${small('1 giờ ⬇')}<hr>${small('🏁')}${small(txt(a))}` : `${small('🕒')}${small(txt(a))}<hr>${small('1 giờ ⬇')}<hr>${small('🚂 ❓')}`,
        ask: () => c.say(back ? [P.arrive, vn(a), P.before] : [P.isNow, vn(a), P.later]), tail: back ? P.minus : P.plus,
        teach: async (r, st, svg) => {
          if (r === 'short') { await told(svg, 's', [P.now, vn({ h: st.h, half: a.half })]); await c.say(back ? P.minus : P.plus); } else await told(svg, 'l', [P.long, P.round]);
          return true;
        },
      });
    };

    const h = G.shuffle([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), far = x => hop(x, any([4, 5, 7, 8])), side = x => hop(x, any([1, -1]));
    if (lv === 1) return [turnQ({ t: H(h[0]), from: { h: far(h[0]), k: 12 }, lock: true }), readQ(H(h[1]), [H(far(h[1]))]), turnQ({ t: H(h[2]), from: { h: far(h[2]), k: 4 } }), findQ(H(h[3]), [H(far(h[3]))]), turnQ({ t: H(h[4]), from: { h: far(h[4]), k: 3 } })];
    if (lv === 2) return [turnQ({ t: R(h[0]), from: { h: far(h[0]), k: 12 } }), sortQ, turnQ({ t: R(h[1]), from: { h: far(h[1]), k: 2 }, en: true }), findQ(R(h[2]), [H(h[2]), R(hop(h[2], 1))], true), turnQ({ t: H(h[3]), from: { h: far(h[3]), k: 4 }, en: true }), any([() => readQ(R(h[4]), [H(h[4]), R(hop(h[4], 1))]), () => readQ(H(h[4]), [H(12), H(h[4] === 1 ? 2 : h[4] === 11 ? 10 : side(h[4]))])])()];
    const p = G.shuffle([2, 3, 4, 7, 8, 9, 10]);
    return [shiftQ(H(p[0]), 1), orderQ, brokenQ, halfQ(p[1]), shiftQ(R(p[2]), -1), nextQ(p[3])];
  }

  const HS = Array.from({ length: 12 }, (_, i) => i + 1), EH = HS.filter(x => x !== 6 && x !== 12);
  G.Q.add({
    id: 'tauga', area: 'toan', skill: 'toan.gio', trains: ['toan.gio', 'en.ngay'],
    title: 'Ga Tàu Đúng Giờ', icon: '🚉', who: '👨‍✈️',
    story: (h, s) => `${h} ơi, ${s} ơi! Đồng hồ ở ga chạy lung tung. Giúp bác chỉnh giờ cho tàu nhé!`,
    goals: ['Mình quay kim tới giờ đúng cho tàu chạy nhé.', 'Mình tập quay giờ rưỡi, cả tiếng Anh nữa nhé.', 'Thử thách khó đây! Mình tính giờ tàu và tìm đồng hồ hỏng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    cover: () => G.el('div', 'TG-st', `<div class="TG-post"></div><div class="TG-clk">${clock(H(10))}</div>${train()}`),
    lines: () => [...Object.values(P), ...HS.flatMap(h => [vn(H(h)), vn(R(h))]), ...EH.flatMap(h => [en(H(h)), en(R(h))])],
  });
})();


// ===== Nhiệm vụ "Tàu Ghép Âm" (taughep) — mỗi toa một âm: xếp toa thành từ, sửa toa sai, đổi toa ra từ mới =====
// Hai chữ đọc một âm (ck ll ss sh ch th) nằm chung một toa. Âm sh, ch, th đọc rời nằm trong ipa.json (shhh, chh, thhh).
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140';
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', m: 'mmm', n: 'nnn',
    o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', ss: 'ssss', t: 'tuh', u: 'uh', x: 'ks', sh: 'shhh', ch: 'chh', th: 'thhh' };
  const S = x => EN(SND[x]), vow = x => 'aeiou'.includes(x), cls = x => (vow(x) ? 'v' : x.length > 1 ? 'two' : 'con');
  // các cặp âm dễ lẫn: không dùng làm toa nhiễu ở mức dễ
  const NEAR = ['pb', 'td', 'cg', 'kg', 'mn', 'ie', 'ei', 'ao', 'au', 'uo', 'ea', 'hf', 'sf', 'xs'], near = (a, b) => NEAR.some(p => p === a + b || p === b + a);

  // ---- hình tự vẽ (khung 100x100) ----
  const L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const DOLL = `<path d="M30 58q20-14 40 0l14 36H16z" fill="#ff7f8f" ${L}/><path d="M22 54q-4-46 28-46t28 46z" fill="#a9643a" ${L}/><circle cx="50" cy="38" r="20" fill="#ffd9b8" ${L}/><circle cx="43" cy="37" r="3.4" fill="${K}"/><circle cx="57" cy="37" r="3.4" fill="${K}"/><path d="M43 46q7 6 14 0" fill="none" ${L}/><path d="M38 8l12 7 12-7v15l-12-6-12 6z" fill="#ffd23f" ${L}/>`;
  const LOG = `<path d="M26 30h54a16 24 0 0 1 0 48H26z" fill="#a9764a" ${L}/><ellipse cx="26" cy="54" rx="17" ry="24" fill="#e6bd8a" ${L}/><ellipse cx="26" cy="54" rx="8" ry="12" fill="none" stroke="#a9764a" stroke-width="4"/><path d="M54 42h18M58 56h26M52 68h20" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`;
  const LEG = `<path d="M34 6h28l-5 56q24 8 35 16 5 13-8 15H34q-7-2-6-12z" fill="#ffcfa3" ${L}/><path d="M32 6h32l-2 22H34z" fill="#4f8ff0" ${L}/>`;
  const BUG = `<path d="M22 40L8 32M20 58H4M24 74L10 84M78 40l14-8M80 58h16M76 74l14 10" ${L}/><ellipse cx="50" cy="58" rx="32" ry="34" fill="#ff5a6e" ${L}/><path d="M24 38a28 24 0 0 1 52 0q-26 10-52 0z" fill="${K}"/><path d="M50 40v52" ${L}/>${[[36, 58], [64, 58], [38, 76], [62, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${K}"/>`).join('')}<circle cx="41" cy="29" r="4.5" fill="#fff"/><circle cx="59" cy="29" r="4.5" fill="#fff"/>`;
  const MOTH = `<path d="M47 44Q24 6 6 22q-6 26 40 36zM53 44Q76 6 94 22q6 26-40 36z" fill="#c9a77c" ${L}/><path d="M46 56Q14 60 22 82q18 14 26-16zM54 56q32 4 24 26-18 14-26-16z" fill="#e3c9a0" ${L}/><circle cx="24" cy="32" r="8" fill="#fff3d6" ${L}/><circle cx="76" cy="32" r="8" fill="#fff3d6" ${L}/><path d="M46 30Q40 14 30 10M54 30q6-16 16-20" fill="none" ${L}/><ellipse cx="50" cy="56" rx="8" ry="26" fill="#8a6446" ${L}/><circle cx="50" cy="34" r="9" fill="#8a6446" ${L}/><circle cx="46" cy="33" r="2.4" fill="#fff"/><circle cx="54" cy="33" r="2.4" fill="#fff"/>`;
  const THICK = `<path d="M16 24h72v58H16z" fill="#fff6dc" ${L}/><path d="M22 36h62M22 45h62M22 54h62M22 63h62M22 72h62" stroke="#c9b98e" stroke-width="3.5"/><path d="M94 14H20Q4 14 4 50t16 42h74V80H22q-8-6-8-30t8-24h72z" fill="#e8455a" ${L}/><path d="M66 26v30l7-7 7 7V26z" fill="#ffd23f" ${L}/>`;
  const HILL = `<path d="M2 86Q22 22 50 22T98 86z" fill="#6cc644" ${L}/><path d="M30 58q6-12 14-16M62 64q8 2 14 10" stroke="#418f2c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="52" cy="48" r="4" fill="#fff"/><circle cx="42" cy="72" r="4" fill="#ffd23f"/>`;
  const DISH = `<circle cx="50" cy="52" r="44" fill="#fff" ${L}/><circle cx="50" cy="52" r="28" fill="#e6f5ff" stroke="#6db7ea" stroke-width="5"/><path d="M18 40q6-18 22-24" stroke="#6db7ea" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  const WORDS = { cat: 'c,a,t 🐱', sun: 's,u,n ☀️', dog: 'd,o,g 🐶', pig: 'p,i,g 🐷', hat: 'h,a,t 👒', bus: 'b,u,s 🚌', cup: 'c,u,p ☕', bed: 'b,e,d 🛏️', fox: 'f,o,x 🦊', hen: 'h,e,n 🐔', map: 'm,a,p 🗺️', pen: 'p,e,n 🖊️',
    hot: 'h,o,t 🥵', pin: 'p,i,n 📌', cap: 'c,a,p 🧢', nut: 'n,u,t 🥜', box: 'b,o,x 📦', log: ['l,o,g', LOG], leg: ['l,e,g', LEG], bug: ['b,u,g', BUG],
    duck: 'd,u,ck 🦆', sock: 's,o,ck 🧦', lock: 'l,o,ck 🔒', bell: 'b,e,ll 🔔', doll: ['d,o,ll', DOLL], hill: ['h,i,ll', HILL], kiss: 'k,i,ss 😘', hiss: 'h,i,ss 🐍',
    ship: 'sh,i,p 🚢', shop: 'sh,o,p 🏪', shell: 'sh,e,ll 🐚', fish: 'f,i,sh 🐟', dish: ['d,i,sh', DISH], chick: 'ch,i,ck 🐥', chess: 'ch,e,ss ♟️', moth: ['m,o,th', MOTH], thick: ['th,i,ck', THICK] };
  const W = w => { const [s, art] = [].concat(WORDS[w]).length > 1 ? WORDS[w] : WORDS[w].split(' '); return { w, snd: s.split(','), art }; };
  const MEAN = { ship: 'Nghĩa là tàu thuỷ.', shop: 'Nghĩa là cửa hàng.', shell: 'Nghĩa là vỏ sò, vỏ ốc.', fish: 'Nghĩa là con cá.', dish: 'Nghĩa là cái đĩa.', chick: 'Nghĩa là gà con.', chess: 'Nghĩa là cờ vua.', moth: 'Nghĩa là con bướm đêm.', thick: 'Nghĩa là dày.' };
  const EASY = ['cat', 'sun', 'dog', 'pig', 'hat', 'bus', 'cup', 'bed', 'fox', 'hen', 'map', 'pen'], MID = ['log', 'leg', 'bug', 'pin', 'nut', 'box', 'cap'], DIG = ['duck', 'sock', 'lock', 'bell', 'doll', 'hill', 'kiss'], HARD = Object.keys(MEAN);
  const STORE = { ck: ['duck', 'sock', 'lock'], ll: ['bell', 'doll', 'hill'], ss: ['kiss', 'hiss'] };
  const CHAINS = [['cat', 'hat', 'hot'], ['pin', 'pen', 'hen'], ['cup', 'cap', 'map'], ['dog', 'log', 'leg']], LAST = [['bell', 'shell'], ['fish', 'dish'], ['chick', 'thick'], ['ship', 'shop']];
  const WRONG = [['ship', 0, 's'], ['shop', 0, 'ch'], ['shell', 0, 's'], ['fish', 2, 's'], ['dish', 1, 'a'], ['chick', 0, 't'], ['chess', 0, 'sh'], ['moth', 2, 't'], ['thick', 0, 's']];

  const P = {
    word: 'Từ của mình là', miss: 'Đoàn tàu thiếu một toa. Con chọn toa còn thiếu nhé.', order: 'Con chạm các toa theo thứ tự để nối tàu nhé.', hear: 'Con nghe từng toa, rồi đoán xem khách nào đi tàu nhé.', three: 'Mỗi toa là một âm. Mình nối ba âm lại nhé.',
    build: 'Con kéo ba toa đúng lên đường ray nhé. Có toa đi lạc đấy!', two: 'Toa xanh có hai chữ, nhưng chỉ đọc một âm.',
    you: 'Con chọn âm', youWord: 'Con chọn từ', reads: 'Đoàn tàu này đọc là', need: 'Mình cần từ', slow: 'Mình nghe thật chậm từng âm nhé.',
    p0: 'Toa đầu tiên phải là âm', p1: 'Toa ở giữa phải là âm', p2: 'Toa cuối cùng phải là âm',
    store: 'Từ này kết thúc bằng toa nào? Con đưa vào đúng toa nhé.', ends: 'Âm cuối của từ này là', noEnd: 'Từ này không kết thúc bằng âm',
    now: 'Đoàn tàu đang là từ', change: 'Con đổi một toa để thành từ', how: 'Con kéo toa mới đè lên toa cần đổi nhé.', c0: 'Hai từ chỉ khác nhau ở âm đầu tiên.', c1: 'Hai từ chỉ khác nhau ở âm giữa.', c2: 'Hai từ chỉ khác nhau ở âm cuối cùng.',
    fix: 'Có một toa bị gắn nhầm. Con tìm toa sai nhé.', good: 'Toa này đúng rồi, vì trong từ có âm', cmp: 'Con nghe từ này rồi so với các toa nhé.', fixed: 'Đổi toa sai đi, mình được từ',
    go: 'Tàu chạy rồi! Con đọc to theo nhé.', end: 'Tu tu! Các toa chữ về đúng tàu rồi. Con nối âm giỏi lắm!',
  };

  const wheels = `radial-gradient(circle at 28px 15px,#d8d3ea 4px,${K} 5px 14px,transparent 15px),radial-gradient(circle at calc(100% - 28px) 15px,#d8d3ea 4px,${K} 5px 14px,transparent 15px)`;
  const CSS = `
.TG-train,.q_taughep3 .K3-slots{display:flex;gap:12px;align-items:flex-end;justify-content:center;position:relative;padding-bottom:26px;transition:transform 1.5s cubic-bezier(.6,0,.9,.6)}
.TG-train.go,.q_taughep3 .K3-slots.go{transform:translateX(-1150px)}
.TG-rail{position:relative;width:100%;display:flex;justify-content:center}
.TG-rail:after,.q_taughep3 .K3-slots:after{content:"";position:absolute;left:36px;right:0;bottom:-10px;height:26px;z-index:-1;background:linear-gradient(${K} 0 6px,#b9b3da 6px 11px,transparent 11px),repeating-linear-gradient(90deg,#8a5a3b 0 22px,transparent 22px 46px)}
.q_taughep3 .K3-slots:after{left:-70px;right:-70px}
.TG-loco{width:178px;height:170px;flex:none;margin-bottom:-26px}
.TG-loco svg{width:100%;height:100%;overflow:visible}
.TG-slot{width:132px;height:124px;border-radius:22px;border:6px dashed #6f6390;background:rgba(255,255,255,.72);box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center}
.TG-slot:after,.TG-car:after,.q_taughep3 .K3-slot i:after,.q_taughep3 .TG-t:after{content:"";position:absolute;left:0;right:0;bottom:-26px;height:30px;background:${wheels};pointer-events:none}
.TG-slot:has(.TG-car){border-color:transparent;background:none}
.TG-slot:has(.TG-car):after{display:none}
.TG-slot.over{background:#fff1a8;border-color:#ffb800}
.TG-car,.q_taughep3 .K3-card.TG-t{width:132px;min-width:0;height:124px;padding:0 0 10px;box-sizing:border-box;border-radius:22px;border:6px solid ${K};background:#ffe9a8;box-shadow:none;font:900 88px/1 "Nunito","Baloo 2",Arial,sans-serif;color:${K};display:flex;align-items:center;justify-content:center;position:relative;flex:none;z-index:2;transition:transform .2s,background .2s}
.TG-slot .TG-car{margin:-6px}
.TG-car.v,.q_taughep3 .K3-card.TG-t.v,.q_taughep3 .K3-slot.full.v i{background:#ffc4d8;color:#c81e5e}
.TG-car.two,.q_taughep3 .K3-card.TG-t.two{background:#a9e0ff;color:#174a8c;font-size:76px}
.TG-car.TG-lit,.TG-slot.TG-lit,.q_taughep3 .K3-slot.lit i{background:#fff04d!important;transform:translateY(-14px) scale(1.06)}
.TG-car.sel{outline:8px solid #ff8a2b;outline-offset:3px;transform:translateY(-10px)}
.TG-car.over{background:#fff04d}
.TG-car.g-locked{opacity:1;filter:none}
.TG-car.bad{background:#ff9fb0;animation:K3-shake .45s}
.q_taughep3 .K3-slots{padding-bottom:30px}
.q_taughep3 .K3-slot{gap:0}
.q_taughep3 .K3-slot i{position:relative;box-sizing:border-box;border-radius:22px;font-size:88px;padding-bottom:10px;transition:transform .2s,background .2s}
.q_taughep3 .K3-slot.full i{background:#ffe9a8}
.q_taughep3 .K3-cards.wide{padding-bottom:42px;gap:26px}
.q_taughep3 .TG-t{margin-bottom:26px}
.q_taughep3 .K3-card.pic{width:226px;height:216px}
.q_taughep3 .K3-card.pic .K3-p{width:176px;height:176px}
.TG-sign{display:flex;align-items:center;gap:14px;padding:8px 22px}
.TG-sign .K3-p{width:148px;height:148px}
.TG-sign.sm .K3-p{width:126px;height:126px}
.TG-sign.sm .from{opacity:.55}
.TG-yard{display:flex;gap:9px;align-items:flex-start;justify-content:center;min-height:158px;min-width:520px;max-width:710px;box-sizing:border-box;padding:12px 10px 32px;border-radius:26px;background:rgba(122,84,58,.35);border:5px solid rgba(43,33,64,.55)}
.TG-yard.over{background:rgba(255,241,168,.7)}
.TG-yard .TG-car{width:112px;height:106px;font-size:78px}
.TG-yard .TG-car.two{font-size:66px}
.q_taughep3 .TG-bin{display:flex;align-items:center;justify-content:center;width:150px;height:112px;border-radius:20px;border:5px solid ${K};background:#a9e0ff;color:#174a8c;font-size:78px;line-height:1;padding-bottom:8px;box-sizing:border-box}
.TG-word{font-size:44px;letter-spacing:2px}
.TG-word u{text-decoration:none;color:#1f7bd0}
`;
  const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 0h16v44h-16z" fill="#8a5a3b" ${L}/><circle cx="0" cy="-26" r="40" fill="#4fae4a" ${L}/><circle cx="-12" cy="-36" r="12" fill="#7fd06a"/></g>`;
  const cloud = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40a26 26 0 0 1 8-50 38 38 0 0 1 70-8 30 30 0 0 1 34 58z" fill="#fff" opacity=".9"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="taughepSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0ff"/><stop offset="1" stop-color="#e2f6ff"/></linearGradient></defs><rect width="1280" height="800" fill="url(#taughepSky)"/>${cloud(120, 150, 1)}${cloud(900, 60, .8)}${cloud(1090, 340, .7)}
<path d="M0 470Q200 300 430 450T860 420T1280 440V800H0z" fill="#a6dd8a"/><path d="M0 560Q320 430 660 540T1280 520V800H0z" fill="#86cb6a"/><path d="M0 660q640-60 1280 0v140H0z" fill="#69b553"/>
<g transform="translate(40 330)"><path d="M0 60h160v130H0z" fill="#ffd9a0" ${L}/><path d="M-16 62L80 0l96 62z" fill="#e8604c" ${L}/><circle cx="80" cy="40" r="13" fill="#fff" ${L}/><path d="M80 40v-7M80 40h6" ${L}/><path d="M60 120h40v70H60z" fill="#8a5a3b" ${L}/><path d="M16 90h30v34H16zM114 90h30v34h-30z" fill="#bfeaff" ${L}/></g>${tree(1180, 520, 1.1)}${tree(1110, 560, .8)}${tree(230, 510, .6)}</svg>`;
  // đầu tàu quay sang trái, nên chữ đầu tiên nằm ngay sau đầu tàu
  const loco = () => G.el('div', 'TG-loco', `<svg viewBox="0 0 178 170"><g fill="#fff" ${L}><circle cx="44" cy="6" r="13"/><circle cx="66" cy="-12" r="17"/></g><path d="M34 26h34l-7 38H41z" fill="#5b4a8a" ${L}/><path d="M22 62h84v72H22q-12-36 0-72z" fill="#ff6b5b" ${L}/><path d="M96 20h68v114H96z" fill="#e2453f" ${L}/><path d="M88 10h84v16H88z" fill="#ffd23f" ${L}/><rect x="104" y="36" width="52" height="50" rx="8" fill="#d6f3ff" ${L}/><g class="who"></g><circle cx="28" cy="84" r="9" fill="#fff3a0" ${L}/><path d="M20 134L2 156h24z" fill="#ffd23f" ${L}/><path d="M164 122h16" ${L}/><circle cx="52" cy="142" r="20" fill="#b9b3da" ${L}/><circle cx="52" cy="142" r="6" fill="${K}"/><circle cx="96" cy="146" r="16" fill="#b9b3da" ${L}/><circle cx="138" cy="142" r="20" fill="#b9b3da" ${L}/><circle cx="138" cy="142" r="6" fill="${K}"/></svg>`);
  const board = (lc, art) => { lc.querySelector('.who').innerHTML = `<g transform="translate(107 38) scale(.46)">${/^</.test(art) ? art : `<text x="50" y="82" text-anchor="middle" font-size="88">${art}</text>`}</g>`; };
  const carEl = (s, tag = 'div') => { const e = G.el(tag, 'TG-car ' + cls(s), s); e._s = s; return e; };
  const sign = o => G.el('div', 'K3-panel TG-sign', card(o.art));
  const railOf = t => { const r = G.el('div', 'TG-rail'); r.appendChild(t); return r; };
  const stack = (...e) => { const b = G.el('div', 'Q-stack'); b.append(...e); return b; };
  const sk = o => (o.snd.some(s => s.length > 1) ? 'ph.doi' : 'ph.xep');

  function rounds(c, lv) {
    // đọc từng toa (els sáng lần lượt), rồi cả từ
    const spell = async (els, snd, word, slow, on = 'TG-lit') => {
      for (let i = 0; i < snd.length; i++) { els[i].classList.add(on); await c.say(S(snd[i])); await c.nap(slow ? 400 : 180); els[i].classList.remove(on); }
      if (word) { els.forEach(e => e.classList.add(on)); await c.say(EN(word)); await c.nap(200); els.forEach(e => e.classList.remove(on)); }
    };
    const twice = async w => { await c.say(EN(w)); await c.nap(300); await c.say(EN(w)); };
    // khách lên tàu, tàu chạy về bên trái
    const leave = async (train, lc, o) => { board(lc, o.art); G.sfx('pop'); await c.say(P.go); await c.say(EN(o.w)); if (MEAN[o.w]) await c.say(MEAN[o.w]); train.classList.add('go'); await c.nap(1100); };
    // toa nhiễu: không trùng âm với toa nào trong từ
    const strays = (snd, v, n, pool = 'a,e,i,o,u,s,t,m,n,p,h,f,b,d,g,r,l') => {
      const ok = G.shuffle(pool.split(',').filter(s => !snd.some(q => SND[q] === SND[s] || (lv === 1 && near(q, s)))));
      return [...ok.filter(vow).slice(0, v), ...ok.filter(s => !vow(s)).slice(0, n)];
    };

    // 1) thiếu một toa: chọn toa gắn vào chỗ trống
    const missQ = (w, at) => () => {
      const o = W(w), lc = loco(), train = G.el('div', 'TG-train'), slot = G.el('div', 'TG-slot'), right = o.snd[at];
      const els = o.snd.map((s, i) => (i === at ? slot : carEl(s))); train.append(lc, ...els);
      const put = s => { slot.innerHTML = ''; if (s) slot.appendChild(carEl(s)); }, lit = () => els.map(e => e.firstElementChild || e);
      return c.choice({
        key: `thieu-${w}-${at}`, label: `${w}: thiếu âm ${right}`, skill: sk(o), scene: stack(sign(o), railOf(train)),
        options: [right, ...(vow(right) ? strays([right], 2, 0) : strays(o.snd, 0, 2))].map(s => ({ s, ok: s === right, cls: 'TG-t ' + cls(s), html: s })),
        ask: async re => { if (!re) await c.say(P.miss); await c.say(P.word); await twice(w); },
        explain: async x => {
          await c.say([P.you, S(x.s)]); put(x.s); await c.say(P.reads); await spell(lit(), o.snd.map((s, i) => (i === at ? x.s : s)), null, true); put();
          await c.say([P.need, EN(w)]); await c.say(P.slow); await spell(els, o.snd, w, true);
        },
        brief: async () => { slot.classList.add('TG-lit'); await c.say([P['p' + at], S(right)]); slot.classList.remove('TG-lit'); },
        after: async () => { put(right); G.sfx('pop'); await spell(lit(), o.snd, null, false); await leave(train, lc, o); },
      });
    };

    // 2) nghe từng toa, đoán khách
    const hearQ = w => () => {
      const o = W(w), lc = loco(), train = G.el('div', 'TG-train'), els = o.snd.map(s => carEl(s)); train.append(lc, ...els);
      const far = G.shuffle(EASY.filter(x => x !== w && x[0] !== w[0] && x[1] !== w[1])), a = far[0], b = far.find(x => x[0] !== a[0]);
      return c.choice({
        key: 'nghe-' + w, label: `Nghe ${o.snd.join('-')}, chọn hình ${w}`, skill: 'ph.ghep', scene: railOf(train),
        options: [w, a, b].map(x => ({ x, ok: x === w, cls: 'pic', html: card(W(x).art) })),
        ask: async re => { if (!re) await c.say(P.hear); await spell(els, o.snd, null, true); await spell(els, o.snd, null, false); },
        explain: async x => { const y = W(x.x); await c.say([P.youWord, EN(x.x)]); for (const s of y.snd) await c.say(S(s)); await c.say(P.slow); await spell(els, o.snd, null, true); await c.say(P.three); await spell(els, o.snd, null, false); },
        brief: () => spell(els, o.snd, w, true),
        after: () => leave(train, lc, o),
      });
    };

    // 3) chạm ba toa theo thứ tự (không có toa nhiễu)
    const orderQ = w => () => {
      const o = W(w), lc = loco(), need = async (pos, api) => { api.slots[pos].classList.add('lit'); await c.say([P['p' + pos], S(o.snd[pos])]); api.slots[pos].classList.remove('lit'); };
      return c.order({
        key: 'xep-' + w, label: `Xếp ${o.snd.join('-')} thành ${w}`, skill: sk(o), scene: sign(o), slots: ['', '', ''], slotSize: [132, 124],
        items: o.snd.map((s, pos) => ({ s, pos, cls: 'TG-t ' + cls(s), html: s })),
        ask: async re => { if (!re) { c.main.querySelector('.K3-slots').prepend(lc); await c.say(P.order); } await c.say(P.word); await twice(w); },
        placed: async (x, k, api) => { api.slots[k].classList.add(cls(x.s)); await c.say(S(x.s)); },
        explain: async (x, pos, api) => { await c.say([P.you, S(x.s)]); await c.say(P.slow); await spell(api.slots, o.snd, w, true, 'lit'); await need(pos, api); },
        brief: (x, pos, api) => need(pos, api),
        after: async api => { await spell(api.slots, o.snd, null, false, 'lit'); await leave(api.row, lc, o); },
      });
    };

    // 4) bãi toa: from = null thì tự xếp cả từ; from = từ cũ thì đổi một toa để ra từ mới
    const yardQ = (w, extra, from) => () => {
      const o = W(w), old = from && W(from), ch = old ? o.snd.findIndex((s, i) => s !== old.snd[i]) : -1, start = old ? old.snd : [];
      let yard, slots, cars, spare, sel = null, train, lc;
      const inYard = e => e.parentNode === yard, at = i => slots[i].firstElementChild, now = () => slots.map((_, i) => at(i) && at(i)._s);
      const pickSel = e => { if (sel) sel.classList.remove('sel'); sel = e; if (e) e.classList.add('sel'); };
      const put = (e, s) => { const was = s.firstElementChild; if (was === e) return; if (was) { const m = G.el('i'); e.replaceWith(m); s.appendChild(e); m.replaceWith(was); } else s.appendChild(e); };
      const home = () => { pickSel(null); [...spare].forEach(e => yard.appendChild(e)); cars.forEach((e, i) => slots[i].appendChild(e)); };
      const find = s => [...spare, ...cars].find(e => e._s === s);
      // đọc âm của toa vừa đặt, khoá nút trong lúc đọc
      const hum = e => { const b = [...spare, ...cars, G.Q._make.ok, c.main.querySelector('.K3-ear')]; c.lock(b, true); c.say(S(e._s)).then(() => c.lock(b, false), () => {}); };
      const drop = (e, t) => {
        if (!t) return;
        if (old) { const y = inYard(e) ? e : t, tr = inYard(e) ? t : e; pickSel(null); put(y, tr.parentNode); hum(y); return; }
        if (t === yard) { yard.appendChild(e); return; }
        if (t.firstElementChild !== e) { put(e, t); hum(e); }
      };
      const tapCar = e => {
        if (!old) return drop(e, inYard(e) ? slots.find(s => !s.firstElementChild) : yard);
        if (sel && sel !== e && inYard(sel) !== inYard(e)) drop(sel, e); else { pickSel(sel === e ? null : e); hum(e); }
      };
      const say3 = async () => { slots.forEach(s => s.classList.remove('over')); await c.say(P.reads); await spell(slots.map((_, i) => at(i)), now(), null, true); };
      const need = async i => { slots[i].firstElementChild ? await c.say([P['p' + i], S(o.snd[i])]) : await c.lit(slots[i], [P['p' + i], S(o.snd[i])]); };
      const bad = () => o.snd.findIndex((s, i) => now()[i] !== s);
      const solve = async fast => { home(); for (let i = 0; i < 3; i++) { const e = find(o.snd[i]); if (at(i) === e) continue; put(e, slots[i]); if (!fast) { G.sfx('pop'); await c.say(S(o.snd[i])); await c.nap(250); } } if (!fast) await c.say(EN(w)); };
      return c.make({
        key: old ? `doi-${from}-${w}` : 'ghep-' + w, label: old ? `Đổi ${from} thành ${w}` : `Tự ghép từ ${w}`, skill: sk(o),
        build(host, api) {
          train = G.el('div', 'TG-train'); lc = loco(); yard = G.el('div', 'TG-yard'); slots = [0, 1, 2].map(() => G.el('div', 'TG-slot')); train.append(lc, ...slots);
          const top = old ? G.el('div', 'K3-panel TG-sign sm', `<span class="K3-p from">${pic(old.art)}</span><span>➜</span>${card(o.art)}`) : sign(o);
          const mk = s => { const e = carEl(s, 'button'); return api.drag(e, { targets: () => (!old ? [...slots, yard] : inYard(e) ? slots.map((_, i) => at(i)) : [...yard.children]), drop: t => drop(e, t), tap: () => tapCar(e) }); };
          cars = start.map(mk); spare = G.shuffle([...(old ? [o.snd[ch]] : o.snd), ...extra]).map(mk);
          host.append(top, railOf(train), yard); home();
          if (old) board(lc, old.art);
        },
        ready: () => now().every(Boolean) && (!old || now().join() !== start.join()),
        check: () => (bad() < 0 ? true : { i: bad() }),
        reset: () => { if (old) home(); else slots.forEach((s, i) => { if (at(i) && at(i)._s !== o.snd[i]) yard.appendChild(at(i)); }); },
        solve, wrong: () => { home(); if (old) put(find(extra[0]), slots[ch]); else [extra[0], o.snd[1], o.snd[2]].forEach((s, i) => put(find(s), slots[i])); },
        ask: async re => {
          if (old) { await c.say([P.now, EN(from)]); await c.say(P.change); await twice(w); if (!re && first) { first = false; await c.say(P.how); } return; }
          if (!re && first) { first = false; await c.say(P.build); if (sk(o) === 'ph.doi') await c.say(P.two); } await c.say(P.word); await twice(w);
        },
        explain: async r => { await say3(); await c.say(P.need); await c.say(EN(w)); if (old) await c.say(P['c' + ch]); await need(r.i); },
        brief: r => need(r.i),
        after: async () => { await spell(slots.map((_, i) => at(i)), o.snd, null, false); await leave(train, lc, o); },
      });
    };
    let first = true;

    // 5) đưa từ vào toa cuối ck, ll, ss
    const storeQ = () => c.sort({
      key: 'kho-cuoi', label: 'Âm cuối viết bằng ck, ll hay ss', skill: 'ph.doi',
      bins: Object.keys(STORE).map(id => ({ id, html: `<span class="TG-bin">${id}</span>` })),
      items: G.shuffle(Object.keys(STORE).flatMap(id => G.shuffle(STORE[id]).slice(0, 2).map(w => ({ w, bin: id })))).slice(0, 5).map(x => ({ ...x, html: card(W(x.w).art, `<span class="TG-word">${W(x.w).snd.slice(0, 2).join('')}<u>__</u></span>`) })),
      ask: () => c.say(P.store),
      show: it => c.say(EN(it.w)),
      explain: async (it, bin) => { await c.say([P.noEnd, S(bin.id)]); await c.say(P.slow); for (const s of W(it.w).snd) { await c.say(S(s)); await c.nap(300); } await c.say([P.ends, S(it.bin)]); },
      brief: it => c.say([P.ends, S(it.bin)]),
      placed: async (it, api) => { const u = api.el.querySelector('u'); u.textContent = it.bin; api.el.style.visibility = ''; await c.lit(api.el, EN(it.w)); api.el.style.visibility = 'hidden'; },
    });

    // 6) tìm toa gắn nhầm (ba toa phải đứng đúng chỗ nên không đổi vị trí)
    const fixQ = ([w, at, bad]) => () => {
      const o = W(w), lc = loco(), train = G.el('div', 'TG-train'), shown = o.snd.map((s, i) => (i === at ? bad : s)), els = shown.map(s => carEl(s, 'button')); train.append(lc, ...els);
      return c.tap({
        key: `loi-${w}-${bad}`, label: `${w}: tìm toa sai (${shown.join('-')})`, skill: 'ph.doi', scene: stack(sign(o), railOf(train)),
        targets: els.map((el, i) => ({ el, i, ok: i === at })),
        ask: async re => { if (!re) await c.say(P.fix); await c.say(P.word); await twice(w); if (re) { await c.say(P.reads); await spell(els, shown, null, true); } },
        explain: async t => { await c.lit(t.el, [P.good, S(shown[t.i])]); await c.say(P.reads); await spell(els, shown, null, true); await c.say(P.cmp); await twice(w); },
        brief: async () => { await c.say([P['p' + at], S(o.snd[at])]); },
        found: async t => { t.el.textContent = o.snd[at]; t.el.className = 'TG-car ' + cls(o.snd[at]); await c.say(P.fixed); await c.say(EN(w)); },
        after: async () => { await spell(els, o.snd, null, false); await leave(train, lc, o); },
      });
    };

    if (lv === 1) { const s = G.shuffle(EASY); return [missQ(s[0], 0), orderQ(s[1]), hearQ(s[2]), missQ(s[3], 2), orderQ(s[4])]; }
    const mine = (w, v, n, pool) => yardQ(w, G.shuffle(strays(W(w).snd, v, n, pool)));
    if (lv === 2) { const m = G.shuffle(MID), d = G.shuffle(DIG); return [mine(m[0], 1, 1), mine(d[0], 1, 1), storeQ, missQ(m[1], 1), mine(d[1], 1, 1), mine(d[2], 1, 1)]; }
    const two = 's,t,h,f,p,m,sh,ch,th,a,e,i,o,u', ch = G.shuffle(CHAINS)[0], last = G.shuffle(LAST)[0], free = G.shuffle(HARD.filter(w => !last.includes(w))), bad = G.shuffle(WRONG.filter(x => x[0] !== free[0] && x[0] !== free[1] && !last.includes(x[0])))[0];
    const swap = (a, b, pool) => yardQ(b, G.shuffle(strays([...W(a).snd, ...W(b).snd], 1, 1, pool)), a);
    return [fixQ(bad), swap(ch[0], ch[1]), swap(ch[1], ch[2]), mine(free[0], 1, 1, two), swap(...last, two), mine(free[1], 1, 1, two)];
  }

  G.Q.add({
    id: 'taughep', area: 'phonics', skill: 'ph.xep', trains: ['ph.ghep', 'ph.xep', 'ph.doi'],
    title: 'Tàu Ghép Âm', icon: '🚂', who: '🐻',
    story: (h, s) => `${h} ơi, ${s} ơi! Các toa chữ lạc nhau rồi. Giúp mình nối lại đoàn tàu nhé!`,
    goals: ['Mỗi toa là một âm. Mình nối ba toa thành từ nhé.', 'Có toa hai chữ và cả toa đi lạc. Mình tự ghép tàu nhé.', 'Thử thách khó đây! Mình tìm toa sai và đổi toa ra từ mới nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(MEAN), ...Object.keys(SND).map(S), ...Object.keys(WORDS).map(EN)],
  });
})();


// ===== Nhiệm vụ "Vòng Quay Mười Hai Tháng" (thang) — năm là vòng quay mười hai toa: quay tới tháng cần, tháng sau, tháng trước, hết tháng mười hai lại tới tháng một, dịp quen theo dương lịch =====
// Không hỏi Tết Nguyên đán, Trung thu (âm lịch đổi mỗi năm), không hỏi mùa (mỗi miền khác nhau). Trong mã, tháng là 1 đến 12.
(function () {
  const { pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`;
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), mod = m => ((m - 1) % 12 + 12) % 12 + 1;
  G.learn.SKILLS['toan.thang'] = 'Mười hai tháng trong năm';
  const M = ['', 'một', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'], ALL = range(1, 12);
  const COL = ['', '#ff8a80', '#ffab6b', '#ffd34d', '#c6e05a', '#7fd97a', '#5fd6b8', '#5cc8ff', '#86aaff', '#ab98ff', '#d995ff', '#ff9fd6', '#ff8fae'];
  const DIP = {
    nm: { m: 1, t: 'Năm mới', q: 'Ngày đầu năm mới dương lịch vào tháng mấy?', s: 'Năm mới dương lịch là ngày một tháng một.', e: '🎆' },
    tn: { m: 6, t: 'Thiếu nhi', q: 'Ngày Quốc tế Thiếu nhi vào tháng mấy?', s: 'Quốc tế Thiếu nhi là ngày một tháng sáu.', e: '🎈' },
    qk: { m: 9, t: 'Quốc khánh', q: 'Ngày Quốc khánh vào tháng mấy?', s: 'Quốc khánh là ngày hai tháng chín.', e: `<path d="M14 6V96" stroke="${K}" stroke-width="7" stroke-linecap="round"/><rect x="16" y="12" width="80" height="54" fill="#e3202b" ${S}/><path d="M56 21l4.5 13h14l-11 8.5 4 13.500-11.500-8-11.500 8 4-13.500-11-8.5h14z" fill="#ffe100"/>` },
    gs: { m: 12, t: 'Giáng Sinh', q: 'Lễ Giáng Sinh vào tháng mấy?', s: 'Lễ Giáng Sinh ở tháng mười hai.', e: '🎄' },
  };
  // sinh nhật Sóc ngay sau (1) hoặc ngay trước (-1) tháng có dịp quen
  const CLUE = [
    { d: 'gs', s: 1, t: 'Sinh nhật Sóc ngay sau tháng có Giáng Sinh.' }, { d: 'qk', s: 1, t: 'Sinh nhật Sóc ngay sau tháng có Quốc khánh.' },
    { d: 'tn', s: -1, t: 'Sinh nhật Sóc ngay trước tháng có Quốc tế Thiếu nhi.' }, { d: 'nm', s: -1, t: 'Sinh nhật Sóc ngay trước tháng có Năm mới dương lịch.' },
  ];
  const SAU = [2, 4, 5, 7, 8, 10, 12], TRUOC = [1, 3, 5, 6, 8, 9, 11], QUAY = [1, 4, 6, 8, 11], SINH = [2, 5, 7, 10, 12], NEXT = [1, 3, 4, 8, 11], NUA = ['', 'Một tháng.', 'Hai tháng.', 'Ba tháng.', 'Bốn tháng.'];
  const name = m => `Tháng ${M[m]}.`, now = m => `Bây giờ là tháng ${M[m]}.`, sauQ = m => `Ngay sau tháng ${M[m]} là tháng mấy?`, truocQ = m => `Ngay trước tháng ${M[m]} là tháng mấy?`, quayQ = m => `Con quay tới tháng ${M[m]} nhé.`, sinh = m => `Sinh nhật Sóc vào tháng ${M[m]}.`, nxt = m => `Tháng sau là tháng ${M[m]}.`;
  const P = {
    how: 'Con chạm mũi tên để quay.', look: 'Con nhìn số trên toa nhé.', lost: 'Toa này mất số. Đây là tháng mấy?', still: 'Tháng này vẫn còn đây.',
    here: 'Đây là tháng mình vừa nghe.', back: 'Mình đi ngược chiều rồi.', far: 'Mình đi hơi xa rồi.', find: 'Con tìm toa có hình này nhé.', up: 'Mình tiến lên một tháng.', down: 'Mình lùi lại một tháng.',
    whyS: 'Con biết vì nó đứng ngay sau.', whyT: 'Con biết vì nó đứng ngay trước.', wrap: 'Hết tháng mười hai lại tới tháng một.', year: 'Một năm có mười hai tháng.',
    line: 'Con xếp bốn tháng tiếp theo nhé.', wait: 'Tháng này chưa tới lượt.', count: 'Đi qua mỗi toa, con đếm một tháng.', hang: 'Con treo tranh vào đúng tháng nhé.',
    two: 'Hai tháng nữa là tháng mấy?', twoB: 'Hai tháng trước là tháng mấy?', only1: 'Mình mới đi một tháng thôi.', went3: 'Mình đi mất ba tháng rồi.',
    may: 'Mấy tháng nữa tới sinh nhật Sóc?', more: 'Con đếm thừa một tháng.', less: 'Con đếm thiếu một tháng.', skip: 'Tháng bây giờ thì mình không đếm.',
    fell: 'Rơi mất một tờ lịch. Đó là tháng mấy?', swap: 'Hai toa đứng nhầm chỗ. Con đổi lại nhé.', wrongAt: 'Toa này chưa đúng chỗ.', read: 'Mình đọc lần lượt từ tháng một.', nowQ: 'Vậy bây giờ là tháng mấy?', bday: 'Con quay tới tháng sinh nhật nhé.',
  };

  const CSS = `
.TH-w{position:relative;width:680px;height:476px;flex:none}
.TH-w>svg{position:absolute;left:120px;top:36px;width:440px;height:440px;overflow:visible}
.TH-w .TH-sp{transform-box:view-box;transform-origin:220px 220px;transition:transform .35s ease-out}
.TH-p{position:absolute;left:299px;top:215px;width:82px;height:82px;transition:transform .35s ease-out;z-index:3}
.TH-c{position:absolute;inset:0;box-sizing:border-box;width:82px;height:82px;padding:0;border:5px solid ${K};border-radius:50%;font-family:inherit;font-size:42px;font-weight:900;line-height:1;color:${K};display:flex;align-items:center;justify-content:center;transition:background .2s}
.TH-c.shut{background:#e4dff0!important;color:#8d80ab}
.TH-p.now{z-index:4}.TH-p.now .TH-c{box-shadow:0 0 0 7px #ffb800}
.TH-w .TH-c.found,.TH-w .TH-c.glow{border-radius:50%}
.TH-c.sel,.TH-t.sel{outline:8px solid #ffb800;outline-offset:2px}
.TH-c.over{background:#fff1a8!important}
.TH-c .TH-b{position:absolute;left:10px;top:10px;transform:translate(var(--bx,0),var(--by,0));width:52px;height:52px;border-radius:50%;background:#fffaf0;border:4px solid ${K};box-sizing:border-box;padding:3px}
.TH-c .TH-b svg{width:100%;height:100%;display:block}
.TH-w.pull .TH-p,.TH-w.pull .TH-sp{transition:none}
.TH-w.turn{touch-action:none;cursor:grab}
.TH-g{position:absolute;left:310px;top:-8px;width:60px;height:44px;z-index:5;pointer-events:none}
.TH-hub{position:absolute;left:265px;top:176px;width:150px;height:160px;z-index:2;display:flex;align-items:center;justify-content:center;pointer-events:none}
.TH-hub .K3-p{width:140px;height:140px}
.TH-m{display:flex;flex-direction:column;align-items:center;box-sizing:border-box;width:128px;height:128px;border:5px solid ${K};border-radius:20px;background:#fffdf6;overflow:hidden;color:${K};font-weight:900;flex:none}
.TH-m i{display:block!important;width:100%;height:36px;box-sizing:border-box;border:0!important;border-bottom:5px solid ${K}!important;border-radius:0!important;font-style:normal;font-size:23px;line-height:30px;text-align:center}
.TH-m b{font-size:66px;line-height:82px}
.TH-a{position:absolute;top:212px;width:92px;height:92px;padding:0;border:5px solid ${K};border-radius:50%;background:#ffd23f;box-shadow:0 6px 0 ${K};z-index:6;display:flex;align-items:center;justify-content:center}.TH-a svg{width:56px;height:56px}.TH-a.g-locked{opacity:.7!important}
.q_thang3 .K3-card.TH-k{width:176px;min-width:0;height:156px;padding:0}
.q_thang3 .K3-cards.wide .K3-card.TH-k{width:156px}
.q_thang3 .K3-slot .TH-m{width:124px;height:124px}
.TH-row{display:flex;align-items:center;gap:0;margin-left:-60px}
.TH-tray{display:flex;flex-direction:column;gap:14px;width:128px;min-height:380px;box-sizing:border-box;align-items:center;justify-content:center;background:rgba(255,250,240,.9);border:6px solid ${K};border-radius:32px;padding:10px;margin-right:-60px;z-index:7}
.TH-t{width:100px;height:100px;box-sizing:border-box;border:5px solid ${K};border-radius:26px;background:#fff;padding:8px;font-family:inherit}.TH-t svg{width:100%;height:100%;display:block}.TH-t .K3-p{width:100%;height:100%}
.TH-big{width:300px;height:300px;box-sizing:border-box;border:6px solid ${K};border-radius:44px;background:#fffaf0;padding:26px;box-shadow:0 9px 0 ${K}}.TH-big .K3-p{width:100%;height:100%}
.TH-grid{display:grid;grid-template-columns:repeat(6,104px);gap:22px 14px;margin-right:104px}
.TH-grid .TH-m{width:104px;height:116px}.TH-grid .TH-m b{font-size:58px;line-height:72px}.TH-grid .TH-m:nth-child(3n+1){rotate:-4deg}.TH-grid .TH-m:nth-child(3n){rotate:4deg}.TH-grid.ok .TH-m{rotate:0deg}
.TH-grid .TH-gone{width:104px;height:116px;box-sizing:border-box;border:6px dashed #8d80ab;border-radius:20px;background:rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font-size:60px;font-weight:900;color:#8d80ab}
.TH-in{animation:K3-swap .45s ease-out}
`;
  const tent = (x, y, a) => `<path d="M${x} ${y}h150v96h-150z" fill="#fff4e0" ${S}/><path d="M${x - 16} ${y}L${x + 75} ${y - 84}L${x + 166} ${y}z" fill="${a}" ${S}/><path d="M${x + 58} ${y + 96}v-52h34v52z" fill="${a}" ${S}/><path d="M${x + 75} ${y - 84}v-34l28 12-28 12" fill="#ffd23f" ${S}/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d9e6ff"/><circle cx="1130" cy="420" r="70" fill="#fff2b8"/><g fill="#fff" opacity=".9"><path d="M60 250q10-50 60-34 34-40 72 0 48-8 44 34z"/><path d="M1050 560q10-40 52-28 30-34 62 0 42-6 38 28z"/></g><path d="M0 600Q300 520 640 590T1280 560V800H0Z" fill="#c9e8a8"/><path d="M0 700Q340 640 700 690T1280 670V800H0Z" fill="#a5d888"/>${tent(30, 470, '#ff9fb4')}${tent(1112, 640, '#8fc4ff')}</svg>`;
  const face = m => `<span class="TH-m"><i style="background:${COL[m]}">Tháng</i><b>${m}</b></span>`, mCard = (m, ok, x) => ({ m, x, ok, cls: 'TH-k', html: face(m) }), dpic = d => pic(DIP[d].e), badge = html => G.el('span', 'TH-b', html);
  const arrow = f => `<svg viewBox="0 0 60 60"><path d="${f ? 'M20 8L46 30L20 52z' : 'M40 8L14 30L40 52z'}" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></svg>`;

  // Vòng quay mười hai toa, số tăng theo chiều kim đồng hồ. at: tháng đang ở cổng (đỉnh vòng). open: các toa mở số. order: chỗ ngồi của từng toa
  function Wheel({ at = 1, open = ALL, tag = 'div', gate = true, hub = '' } = {}) {
    const el = G.el('div', 'TH-w', `<svg viewBox="0 0 440 440"><g class="TH-sp"><circle cx="220" cy="220" r="178" fill="#fffaf0" fill-opacity=".72" stroke="#b98d62" stroke-width="16"/><circle cx="220" cy="220" r="178" fill="none" stroke="${K}" stroke-width="3"/>${ALL.map(i => `<path d="M220 124V52" transform="rotate(${i * 30} 220 220)" stroke="#b98d62" stroke-width="8"/>`).join('')}</g><circle cx="220" cy="220" r="100" fill="#fff6d6" ${S}/></svg>`);
    const sp = el.querySelector('.TH-sp'), hb = G.el('div', 'TH-hub', hub); el.append(hb);
    if (gate) el.append(G.el('div', 'TH-g', `<svg viewBox="0 0 60 44"><path d="M6 5H54L30 38z" fill="#ff5c6c" ${S}/></svg>`));
    const W = [], C = [], seat = [];
    ALL.forEach(m => { W[m] = G.el('div', 'TH-p'); C[m] = G.el(tag, 'TH-c'); seat[m] = m; W[m].append(C[m]); el.append(W[m]); });
    const T = {
      el, C, seat, hub: hb, pos: at,
      get at() { return mod(Math.round(T.pos)); },
      open(m) { C[m].classList.remove('shut'); C[m].style.background = COL[m]; C[m].textContent = m; C[m].setAttribute('aria-label', 'Tháng ' + M[m]); },
      shut(m) { C[m].classList.add('shut'); C[m].textContent = '?'; C[m].setAttribute('aria-label', 'Toa che số'); },
      show(l) { ALL.forEach(m => (l.includes(m) ? T.open(m) : T.shut(m))); },
      draw() { sp.style.transform = `rotate(${(1 - T.pos) * 30}deg)`; ALL.forEach(m => { const a = (seat[m] - T.pos) * 30; W[m].style.transform = `rotate(${a}deg) translateY(-178px) rotate(${-a}deg)`; const t = (a - 90) * Math.PI / 180; W[m].style.setProperty('--bx', Math.cos(t) * 54 + 'px'); W[m].style.setProperty('--by', Math.sin(t) * 54 + 'px'); W[m].classList.toggle('now', gate && m === T.at); }); },
      step(d) { T.pos = Math.round(T.pos) + d; T.draw(); },
      go(m) { let d = m - T.at; if (d > 6) d -= 12; if (d < -6) d += 12; T.step(d); },
    };
    T.show(open); T.draw();
    return T;
  }

  function rounds(c, lv) {
    const lit = (T, m, s) => { T.open(m); return c.lit(T.C[m], s || name(m)); };
    // đi từng tháng, đọc tên mỗi tháng (hoặc đếm số tháng)
    const walk = async (T, d, say) => { for (let k = 1; k <= Math.abs(d); k++) { T.step(Math.sign(d)); G.sfx('pop'); await c.nap(420); await lit(T, T.at, say && say(k)); } };
    const rule = s => (s > 0 ? P.up : P.down), whyOk = s => (s > 0 ? P.whyS : P.whyT);
    // vì sao tháng k chưa phải là tháng ngay sau (s = 1) hay ngay trước (s = -1) tháng m
    const whyNo = (k, m, s) => { const d = mod((k - m) * s + 1) - 1; return d === 0 ? P.here : d <= 6 ? P.far : P.back; };
    const wraps = (m, s) => (s > 0 ? m === 12 : m === 1);

    // tự quay bánh xe tới tháng cần
    const spin = q => {
      const T = Wheel({ at: q.from, open: q.open || ALL, hub: q.hub }), reset = () => { T.show(q.open || ALL); T.go(q.from); };
      return c.make({
        ...q, build(host, api) {
          const mk = (d, x) => { const b = G.el('button', 'TH-a', arrow(d > 0)); b.style.left = x + 'px'; b.setAttribute('aria-label', d > 0 ? 'Tháng sau' : 'Tháng trước'); T.el.append(b); api.on(b, () => T.step(d)); return b; }, L = mk(-1, 0), R = mk(1, 588);
          host.append(T.el); T.el.classList.add('turn');
          // kéo bánh xe bằng một ngón, thả ra thì dừng ở toa gần nhất
          let id = null, a0 = 0, r = null; const ang = e => Math.atan2(e.clientY - r.y, e.clientX - r.x) * 180 / Math.PI, end = e => { if (e.pointerId !== id) return; id = null; T.el.classList.remove('pull'); T.step(0); };
          T.el.addEventListener('pointerdown', e => { if (id !== null || L.disabled || R.disabled || e.target.closest('.TH-a')) return; const b = T.hub.getBoundingClientRect(); r = { x: b.left + b.width / 2, y: b.top + b.height / 2 }; id = e.pointerId; a0 = ang(e); try { T.el.setPointerCapture(id); } catch (x) {} T.el.classList.add('pull'); });
          T.el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const a = ang(e); let d = a - a0; if (d > 180) d -= 360; if (d < -180) d += 360; a0 = a; const was = T.at; T.pos -= d / 30; T.draw(); if (T.at !== was) G.sfx('pop'); });
          T.el.addEventListener('pointerup', end); T.el.addEventListener('pointercancel', end);
        },
        ready: () => T.at !== q.from, check: () => T.at === q.goal || { at: T.at }, reset, wrong: () => T.go(mod(q.goal + q.dir)),
        async solve(fast) { if (fast) { T.go(q.goal); return; } while (T.at !== q.goal) { T.step(q.dir); G.sfx('pop'); await c.nap(650); } },
        ask: r => q.ask(T, r), explain: r => q.explain(T, r.at), brief: () => q.brief(T), after: () => q.after(T),
      });
    };
    const quay = goal => () => { const dir = one([1, -1]), from = mod(goal - dir * one([2, 3])); return spin({ key: 'quay-' + goal, label: `Quay tới tháng ${goal}`, from, goal, dir, hub: `<span class="K3-p">${pic('🐿️')}</span>`, ask: (T, r) => c.say(r ? quayQ(goal) : [quayQ(goal), P.how]), reask: quayQ(goal), explain: async (T, k) => { await lit(T, k); await c.say(P.look); }, brief: () => c.say(P.look), after: T => lit(T, goal) }); };
    // các toa che số: phải đếm từng tháng
    const quayKin = goal => () => { const n = one([2, 3]), from = mod(goal - n); return spin({ key: 'quay-kin-' + goal, label: `Từ tháng ${from} quay tới tháng ${goal}, toa che số`, from, goal, dir: 1, open: [from], ask: async T => { await lit(T, from, now(from)); await c.say(quayQ(goal)); }, reask: quayQ(goal), explain: async (T, k) => { await lit(T, k); await c.say(P.count); }, brief: () => c.say(P.count), after: async T => { await lit(T, goal); if (from > goal) await c.say(P.wrap); } }); };
    // hai bước: tìm tháng có dịp quen, rồi tiến hoặc lùi một tháng
    const manhMoi = q => () => { const d = DIP[q.d], goal = mod(d.m + q.s), dir = -q.s, from = mod(goal - dir * one([4, 5])); return spin({ key: `manh-moi-${q.d}-${q.s > 0 ? 'sau' : 'truoc'}`, label: `Tháng ngay ${q.s > 0 ? 'sau' : 'trước'} tháng có ${d.t}`, from, goal, dir, hub: `<span class="K3-p">${dpic(q.d)}</span>`, ask: () => c.say([q.t, P.bday]), reask: q.t, explain: async (T, k) => { await lit(T, k); await c.say(k === d.m ? rule(q.s) : d.s); }, brief: () => c.say([d.s, rule(q.s)]), after: async T => { T.C[d.m].append(badge(dpic(q.d))); await c.lit(T.C[d.m], d.s); await lit(T, goal, whyOk(q.s)); } }); };

    const matSo = m => () => {
      const T = Wheel({ at: m, open: ALL.filter(i => i !== m) });
      return c.choice({ key: 'mat-so-' + m, label: `Toa mất số: tháng ${m}`, scene: T.el, options: [m, mod(m + 1), mod(m - 2)].map((i, n) => mCard(i, !n)), ask: () => c.say(P.lost), reask: P.lost, explain: async o => { await lit(T, o.m); await c.say(P.still); }, brief: () => c.lit(T.C[mod(m - 1)], [name(mod(m - 1)), P.up]), after: async () => { await lit(T, m); await c.say(P.year); } });
    };
    // mức 1: số mở, chạm vào toa ngay sau hoặc ngay trước
    const cham = (m, s) => () => {
      const T = Wheel({ at: m, tag: 'button' }), ok = mod(m + s), q = s > 0 ? sauQ(m) : truocQ(m);
      return c.tap({ key: (s > 0 ? 'sau-' : 'truoc-') + m, label: `Tháng ngay ${s > 0 ? 'sau' : 'trước'} tháng ${m}`, scene: T.el, targets: ALL.map(k => ({ el: T.C[k], k, ok: k === ok })), ask: () => c.lit(T.C[m], q), reask: q, explain: async t => { await lit(T, t.k); await c.say(whyNo(t.k, m, s)); }, brief: () => c.say(rule(s)), found: () => walk(T, s), after: () => c.say(whyOk(s)) });
    };
    const dipMo = d => () => {
      const T = Wheel({ at: one([3, 4, 8, 10]), tag: 'button', gate: false }), D = DIP[d]; Object.values(DIP).forEach(x => T.C[x.m].append(badge(pic(x.e)))); T.hub.innerHTML = `<span class="K3-p">${dpic(d)}</span>`;
      const own = k => Object.values(DIP).find(x => x.m === k);
      return c.tap({ key: 'dip-mo-' + d, label: `${D.t} ở tháng mấy (có hình)`, scene: T.el, targets: ALL.map(k => ({ el: T.C[k], k, ok: k === D.m })), ask: () => c.lit(T.hub.firstChild, D.q), reask: D.q, explain: t => (own(t.k) ? c.lit(t.el, own(t.k).s) : c.lit(t.el, [name(t.k), P.find])), brief: () => c.say(D.s), after: () => c.lit(T.C[D.m], D.s) });
    };
    // mức 2: toa che số, phải nhớ thứ tự
    const kin = (m, s) => () => {
      const T = Wheel({ at: m, open: [m] }), ok = mod(m + s), q = s > 0 ? sauQ(m) : truocQ(m);
      return c.choice({ key: (s > 0 ? 'sau-kin-' : 'truoc-kin-') + m, label: `Tháng ngay ${s > 0 ? 'sau' : 'trước'} tháng ${m}, toa che số`, scene: T.el, options: [ok, mod(m - s), mod(m + 2 * s)].map((i, n) => mCard(i, !n)), ask: () => c.lit(T.C[m], q), reask: q, explain: async o => { await lit(T, o.m); await c.say(whyNo(o.m, m, s)); }, brief: () => c.say(wraps(m, s) ? P.wrap : rule(s)), after: async () => { await walk(T, s); await c.say(wraps(m, s) ? P.wrap : whyOk(s)); } });
    };
    const xep = p => () => {
      const sc = G.el('div', '', face(p)), L = range(1, 4).map(k => mod(p + k));
      return c.order({ key: 'xep-sau-' + p, label: `Xếp bốn tháng sau tháng ${p}`, scene: sc, slots: ['', '', '', ''], slotSize: [138, 138], items: L.map((m, i) => ({ ...mCard(m), pos: i })), ask: async () => { await c.lit(sc.firstChild, now(p)); await c.say(P.line); }, reask: P.line, explain: it => c.say([name(it.m), P.wait]), brief: () => c.say(P.up), placed: it => c.say(name(it.m)), after: () => c.say(p > 8 ? P.wrap : P.year) });
    };
    const dipNho = d => () => {
      const D = DIP[d], bad = any(Object.keys(DIP).filter(x => x !== d), 2), sc = G.el('div', 'TH-big', `<span class="K3-p">${dpic(d)}</span>`);
      return c.choice({ key: 'dip-' + d, label: `${D.t} vào tháng mấy`, scene: sc, options: [mCard(D.m, true, d), ...bad.map(x => mCard(DIP[x].m, false, x))], ask: () => c.say(D.q), reask: D.q, explain: o => c.say(DIP[o.x].s), brief: () => c.say(D.s), after: () => c.say(D.s) });
    };
    // treo tranh ba dịp quen vào đúng toa
    const treo = ds => () => {
      const T = Wheel({ at: 1, tag: 'button', gate: false, hub: `<span class="K3-p">${pic('🐿️')}</span>` }), tray = G.el('div', 'TH-tray'); let sel = null, t0 = 0;
      const items = ds.map(d => { const el = G.el('button', 'TH-t', `<span class="K3-p">${dpic(d)}</span>`); el.setAttribute('aria-label', DIP[d].t); return { d, el, at: 0, b: badge(dpic(d)) }; });
      const pick = x => { sel = x; items.forEach(y => y.el.classList.toggle('sel', y === x)); }, home = x => { x.at = 0; x.b.remove(); tray.append(x.el); }, put = (x, m) => { const o = items.find(y => y.at === m); if (o) home(o); x.at = m; x.el.remove(); T.C[m].append(x.b); pick(null); }, reset = () => { pick(null); items.forEach(home); };
      return c.make({
        key: 'treo-' + [...ds].sort().join('-'), label: 'Treo tranh vào tháng: ' + ds.map(d => DIP[d].t).join(', '),
        build(host, api) {
          const w = G.el('div', 'TH-row'); w.append(tray, T.el); host.append(w); items.forEach(home);
          items.forEach(x => api.drag(x.el, { targets: () => ALL.map(m => T.C[m]), drop: t => { t0 = performance.now(); if (t) put(x, T.C.indexOf(t)); }, tap: () => pick(x) }));
          ALL.forEach(m => api.on(T.C[m], () => { if (performance.now() - t0 < 250) return; const o = items.find(x => x.at === m), l = items.filter(x => !x.at), x = sel || (l.length === 1 && l[0]); if (o) home(o); else if (x) put(x, m); }));
        },
        ready: () => items.every(x => x.at), reset, check: () => items.every(x => x.at === DIP[x.d].m) || items.find(x => x.at !== DIP[x.d].m), wrong: () => items.forEach((x, i) => put(x, DIP[ds[(i + 1) % ds.length]].m)),
        async solve(fast) { reset(); for (const x of items) { put(x, DIP[x.d].m); if (!fast) await c.nap(600); } },
        ask: async () => { await c.say(P.hang); for (const x of items) await c.lit(x.at ? x.b : x.el, DIP[x.d].q); }, reask: P.hang, explain: x => c.lit(T.C[x.at], DIP[x.d].s), brief: async () => { for (const x of items) await c.lit(x.b, DIP[x.d].s); }, after: async () => { for (const x of items) await c.lit(T.C[x.at], DIP[x.d].s); },
      });
    };
    // mức 3
    const hai = (m, s) => () => {
      const T = Wheel({ at: m, open: [m] }), q = s > 0 ? P.two : P.twoB;
      return c.choice({ key: `hai-thang-${s > 0 ? 'nua' : 'truoc'}-${m}`, label: `Bây giờ tháng ${m}, hai tháng ${s > 0 ? 'nữa' : 'trước'}`, scene: T.el, options: [2, 1, 3].map((k, n) => mCard(mod(m + k * s), !n, k)), ask: async () => { await lit(T, m, now(m)); await c.say(q); }, reask: [now(m), q], explain: async o => { await lit(T, o.m); await c.say(o.x === 1 ? P.only1 : P.went3); }, brief: () => c.say(P.count), after: async () => { await walk(T, 2 * s); if (s > 0 ? m > 10 : m < 3) await c.say(P.wrap); } });
    };
    const sinhNhat = (b, k) => () => {
      const a = mod(b - k), T = Wheel({ at: a, open: [a, b] }); T.C[b].append(badge(pic('🎂')));
      return c.choice({ key: `sinh-nhat-${a}-${b}`, label: `Từ tháng ${a} tới sinh nhật tháng ${b} còn mấy tháng`, scene: T.el, options: [k, k - 1, k + 1].map((n, i) => ({ n, ok: !i, cls: 'num', html: n })), ask: async () => { await c.lit(T.C[a], now(a)); await c.lit(T.C[b], sinh(b)); await c.say(P.may); }, reask: P.may, explain: o => c.say(o.n > k ? [P.more, P.skip] : [P.less, P.count]), brief: () => c.say(P.count), after: () => walk(T, k, j => NUA[j]) });
    };
    const roi = m => () => {
      const g = G.el('div', 'TH-grid'), pg = {}; G.shuffle(ALL.filter(i => i !== m)).forEach(i => { const w = G.el('div', '', face(i)); pg[i] = w.firstChild; g.append(pg[i]); }); g.append(G.el('div', 'TH-gone', '?'));
      const bad = any(ALL.filter(i => i !== m), 2);
      return c.choice({ key: 'roi-' + m, label: `Tờ lịch rơi mất: tháng ${m}`, scene: g, options: [m, ...bad].map((i, n) => mCard(i, !n)), ask: () => c.say(P.fell), reask: P.fell, explain: async o => { await c.lit(pg[o.m], name(o.m)); await c.say(P.still); }, brief: o => c.lit(pg[o.m], P.still), after: async () => { g.classList.add('ok'); g.innerHTML = ALL.map(face).join(''); [...g.children].forEach(x => x.classList.add('TH-in')); G.sfx('pop'); await c.nap(550); await c.lit(g.children[m - 1], name(m)); await c.say(P.year); } });
    };
    const doi = (x, y) => () => {
      const T = Wheel({ at: 1, tag: 'button', gate: false, hub: `<span class="K3-p">${pic('🔧')}</span>` }); let sel = 0, moved = false;
      const change = (a, b) => { [T.seat[a], T.seat[b]] = [T.seat[b], T.seat[a]]; T.draw(); }, pick = m => { sel = m; ALL.forEach(i => T.C[i].classList.toggle('sel', i === m)); };
      const start = () => { ALL.forEach(m => { T.seat[m] = m; }); change(x, y); pick(0); moved = false; }; start();
      return c.make({
        key: `doi-${x}-${y}`, label: `Vòng năm sai: tháng ${x} và tháng ${y} đổi chỗ`, build(host, api) { host.append(T.el); ALL.forEach(m => api.on(T.C[m], () => { if (!sel) pick(m); else if (sel === m) pick(0); else { change(sel, m); pick(0); moved = true; } })); },
        ready: () => moved, reset: start, check: () => ALL.every(m => mod(T.seat[m] + 1) === T.seat[mod(m + 1)]) || ALL.find(s => T.seat[s] !== s), wrong() { start(); change(x, mod(y + 1) === 1 || mod(y + 1) === x ? 1 : mod(y + 1)); moved = true; },
        async solve(fast) { start(); if (!fast) { pick(x); await c.nap(600); pick(y); await c.nap(500); } change(x, y); pick(0); moved = true; if (!fast) await c.nap(500); },
        ask: () => c.say(P.swap), reask: P.swap, explain: async m => { await c.lit(T.C[m], P.wrongAt); await c.say(P.read); }, brief: () => c.say(P.read), after: async () => { await lit(T, x); await lit(T, y); await c.say(P.year); },
      });
    };
    const nguoc = x => () => {
      const ok = mod(x - 1), T = Wheel({ at: ok, open: [x] });
      return c.choice({ key: 'nguoc-' + x, label: `Tháng sau là tháng ${x}, bây giờ là tháng mấy`, scene: T.el, options: [ok, mod(x + 1), mod(x - 2)].map((i, n) => mCard(i, !n)), ask: async () => { await c.lit(T.C[x], nxt(x)); await c.say(P.nowQ); }, reask: [nxt(x), P.nowQ], explain: async o => { await lit(T, o.m); await c.say(o.m === mod(x + 1) ? P.back : P.far); }, brief: () => c.say(P.down), after: async () => { await lit(T, ok, now(ok)); await walk(T, 1, () => nxt(x)); if (x === 1) await c.say(P.wrap); } });
    };

    if (lv === 1) return [quay(one(QUAY.filter(m => m > 3 && m < 11))), matSo(one(range(3, 10))), cham(one(SAU.filter(m => m < 11)), 1), dipMo(one(Object.keys(DIP))), cham(one(TRUOC.filter(m => m > 2)), -1)];
    if (lv === 2) { const w = Math.random() < .5, ds = G.shuffle(Object.keys(DIP)); return [xep(one(ALL)), kin(w ? 12 : one(SAU.filter(m => m < 12)), 1), dipNho(ds[3]), kin(w ? one(TRUOC.filter(m => m > 1)) : 1, -1), quayKin(one(QUAY)), treo(ds.slice(0, 3))]; }
    const s = one([1, -1]), a = one(range(2, 9)), b = a + one([1, 2, 3]);
    return [hai(one(s > 0 ? [4, 7, 8, 10, 11, 12] : [1, 2, 5, 6, 9, 10]), s), doi(a, b), sinhNhat(one(SINH), one([2, 3, 4])), roi(one(ALL)), manhMoi(one(CLUE)), nguoc(one(NEXT))];
  }

  G.Q.add({
    id: 'thang', fresh: true, area: 'toan', skill: 'toan.thang', trains: ['so.tia'],
    title: 'Vòng Quay Mười Hai Tháng', icon: '🎡', who: '🐿️',
    story: h => `${h} ơi, vòng quay này có mười hai toa. Chơi với Sóc nhé!`,
    goals: ['Mỗi toa là một tháng. Mình quay thử nhé.', 'Toa bị che số rồi. Mình nhớ thứ tự nhé.', 'Thử thách khó đây! Mình tìm tháng sinh nhật Sóc.'],
    end: 'Vòng quay đi hết một năm rồi. Con nhớ tháng giỏi lắm!', css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...ALL.flatMap(m => [name(m), now(m)]), ...SAU.map(sauQ), ...TRUOC.map(truocQ), ...QUAY.map(quayQ), ...SINH.map(sinh), ...NEXT.map(nxt), ...NUA.slice(1), ...CLUE.map(q => q.t), ...Object.values(DIP).flatMap(d => [d.q, d.s])])],
  });
})();


// ===== Nhiệm vụ "Taxi Thành Phố Tí Hon" (thanhpho) — nghe tiếng Anh: nơi chốn, xe cộ, chỉ đường; bé tự lái taxi =====
(function () {
  const K = '#2b2140', { card, pic, EN } = G.K3, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['en.chiduong'] = 'Nơi chốn, chỉ đường (tiếng Anh)';

  // ---------- nơi chốn: [tên Việt, hình 100x100]
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const win = (x, y, w = 13, h = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#bfe9ff" stroke="${K}" stroke-width="3"/>`;
  const tree = (x, y, r) => `<path d="M${x} ${y}V${y + r * 1.9}" stroke="#8a5a3b" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="#4fc46a" ${S}/>`;
  const PL = {
    school: ['trường học', `<path d="M50 22V3" ${S}/><path d="M51 4l20 6-20 7z" fill="#ff4d5e" ${S}/><path d="M5 50H95V94H5Z" fill="#ffd23f" ${S}/><path d="M28 48L50 22L72 48V94H28Z" fill="#ffe99a" ${S}/><circle cx="50" cy="49" r="11" fill="#fff" ${S}/><path d="M50 42V49H55" fill="none" stroke="${K}" stroke-width="3"/><path d="M41 94V70H59V94Z" fill="#c9653f" ${S}/>${win(10, 58)}${win(77, 58)}${win(10, 76)}${win(77, 76)}`],
    park: ['công viên', `<ellipse cx="50" cy="82" rx="47" ry="15" fill="#a8e66b" ${S}/>${tree(20, 34, 17)}<path d="M44 84V28M58 84V28M44 42H58M44 56H58M44 70H58" ${S} stroke-width="5" fill="none"/><path d="M42 28Q50 16 60 28" fill="#ff9f3f" ${S}/><path d="M58 32Q74 40 78 66Q80 78 94 78V88Q70 90 67 68Q65 50 58 46Z" fill="#ff5c8a" ${S}/><circle cx="26" cy="86" r="7" fill="#3f8fff" ${S}/>`],
    shop: ['cửa hàng', `<path d="M10 40H90V94H10Z" fill="#fff3dc" ${S}/><path d="M6 20H94V38H6Z" fill="#fff" ${S}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${5 + i * 15} 18h15v24a7.5 7.5 0 0 1-15 0z" fill="${i % 2 ? '#fff' : '#ff5c6c'}" ${S} stroke-width="3"/>`).join('')}<path d="M62 94V58H82V94Z" fill="#6cc0ff" ${S}/><rect x="16" y="56" width="40" height="26" fill="#dff6ff" ${S}/>${em('🍎', 26, 79, 15)}${em('🍌', 45, 79, 15)}`],
    hospital: ['bệnh viện', `<path d="M4 48H96V94H4Z" fill="#dff3ff" ${S}/><path d="M24 12H76V94H24Z" fill="#fff" ${S}/><path d="M44 20H56V30H66V42H56V52H44V42H34V30H44Z" fill="#f0323c" ${S} stroke-width="3"/><path d="M38 94V66H62V94M50 66V94" fill="#8fd3ff" ${S}/>${win(8, 58, 11)}${win(81, 58, 11)}${win(8, 76, 11)}${win(81, 76, 11)}`],
    zoo: ['sở thú', `<ellipse cx="50" cy="90" rx="46" ry="8" fill="#a8e66b"/>${em('🦒', 28, 56, 46)}${em('🐘', 70, 58, 42)}${em('🦁', 50, 84, 38)}<path d="M4 94V66M20 94V66M80 94V66M96 94V66M4 74H20M80 74H96M4 86H20M80 86H96" ${S} stroke="#8a5a3b" stroke-width="6"/>${[8, 22, 78, 92].map(x => `<path d="M${x} 95V70" stroke="#c98a5a" stroke-width="7" stroke-linecap="round"/>`).join('')}`],
    house: ['ngôi nhà', `<path d="M70 36V14H82V46" fill="#c9653f" ${S}/><path d="M16 46H84V94H16Z" fill="#fff0c9" ${S}/><path d="M4 52L50 12L96 52Z" fill="#ff7043" ${S}/><path d="M42 94V66H60V94Z" fill="#6b8cff" ${S}/><circle cx="55" cy="81" r="2" fill="${K}"/>${win(22, 62, 14, 15)}${win(66, 62, 14, 15)}`],
    library: ['thư viện', `<path d="M10 44H90V92H10Z" fill="#8a5a3b" ${S}/>${['#ff5c6c', '#ffd23f', '#3f8fff', '#4fc46a', '#ff9f3f', '#a06bff', '#ff8ac0'].map((f, i) => `<rect x="${15 + i * 10}" y="${50 - i % 2 * 2}" width="10" height="${17 + i % 2 * 2}" fill="${f}" stroke="${K}" stroke-width="2"/><rect x="${15 + (6 - i) * 10}" y="${73 + i % 2 * 2}" width="10" height="${17 - i % 2 * 2}" fill="${f}" stroke="${K}" stroke-width="2"/>`).join('')}<path d="M10 70H90" ${S}/><path d="M50 16Q30 4 8 12V40Q30 32 50 44Q70 32 92 40V12Q70 4 50 16Z" fill="#fff" ${S}/><path d="M50 16V44M18 19Q30 16 42 22M18 28Q30 25 42 31M82 19Q70 16 58 22M82 28Q70 25 58 31" fill="none" stroke="${K}" stroke-width="3"/>`],
    farm: ['nông trại', `<ellipse cx="50" cy="90" rx="47" ry="8" fill="#ffe07a"/><path d="M10 92V44L24 20L46 8L68 20L82 44V92Z" fill="#e2403a" ${S}/><path d="M6 46L22 18L46 5L70 18L86 46" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M28 92V56H64V92Z" fill="#c02f2f" stroke="#fff" stroke-width="4"/><path d="M28 56L64 92M64 56L28 92" stroke="#fff" stroke-width="4"/><rect x="37" y="26" width="18" height="16" fill="#ffd97a" stroke="#fff" stroke-width="3"/>${em('🐄', 78, 94, 36)}`],
  };
  const NAMES = Object.keys(PL), HOUSE = `<path d="M12 46H88V94H12Z" fill="#d5cbea" ${S}/><path d="M3 50L50 10L97 50Z" fill="#8d7bc4" ${S}/><text x="50" y="87" font-size="42" font-weight="900" text-anchor="middle" fill="${K}">?</text>`;
  const VH = { car: ['ô tô', '🚗'], bus: ['xe buýt', '🚌'], train: ['tàu hoả', '🚂'], boat: ['thuyền', '⛵'], bike: ['xe đạp', '🚲'], plane: ['máy bay', '✈️'] }, VS = Object.keys(VH);
  const WHO = ['👵', '👦', '👧', '👴', '👩'], guest = e => em(e, 40, 88, 76) + `<path d="M62 6H96V34H82L72 46V34H62Z" fill="#fff" ${S}/><path d="M71 20H87" ${S}/>`;
  const vpic = v => card(em(VH[v][1], 50, 80, 78));

  // ---------- lệnh lái
  const CM = { s: ['Go straight.', 'Nghĩa là đi thẳng.', '#58c43a', 0], l: ['Turn left.', 'Nghĩa là rẽ trái.', '#3f8fff', 3], r: ['Turn right.', 'Nghĩa là rẽ phải.', '#ff9f3f', 1], x: ['Stop.', 'Nghĩa là dừng lại.'] };
  const bend = `<path d="M66 82V50Q66 38 54 38H40" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M44 16V60L16 38Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
  const sign = k => k === 'x' ? `<path d="M32 6H68L94 32V68L68 94H32L6 68V32Z" fill="#f0323c" ${S}/><path d="M34 52V34a5 5 0 0 1 10 0V26a5 5 0 0 1 10 0V32a5 5 0 0 1 10 0V54Q70 44 76 50Q66 78 52 78Q34 78 34 52Z" fill="#fff"/><path d="M44 34V50M54 32V50" stroke="#f0323c" stroke-width="3"/>`
    : `<rect x="5" y="5" width="90" height="90" rx="22" fill="${CM[k][2]}" ${S}/>${k === 's' ? '<path d="M50 84V46" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M26 48H74L50 16Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' : k === 'l' ? bend : `<g transform="matrix(-1 0 0 1 100 0)">${bend}</g>`}`;
  const cmd = k => EN(CM[k][0]), path = q => [...q].map(cmd), words = q => [...q].map(k => CM[k][0]).join(' ');

  const say1 = n => EN(`The ${n}, please.`), take = n => EN(`Take me to the ${n}, please.`), isEn = n => EN(`This is the ${n}.`), whereQ = n => EN(`Where is the ${n}?`), itIs = (r, n) => EN(`It is ${r} the ${n}.`);
  const home = (r, n) => EN(`My house is ${r} the ${n}.`), park = r => EN(`The park is ${r} my house.`), by = v => EN(`I go by ${v}.`);
  const isVi = n => `Đây là ${PL[n][0]}.`, vVi = v => `Đây là ${VH[v][0]}.`, thanks = EN('Thank you!');
  const P = {
    tap: 'Khách muốn tới đâu? Con chạm vào nơi đó nhé.', two: 'Có hai nơi. Con tìm cả hai nhé.', sign: 'Con nghe rồi chọn đúng biển nhé.', drive: 'Con nghe khách rồi bấm nút lái xe nhé.', veh: 'Khách đi bằng gì? Con chọn nhé.',
    sort: 'Con đưa từng khách tới đúng nơi nhé.', order: 'Con nghe rồi xếp biển theo thứ tự nhé.', you: 'Con vừa chọn', hear: 'Khách nói là', again: 'Con nghe lại nhé.', short: 'Xe chưa tới nơi. Con nghe tiếp nhé.',
    light: 'Đèn xanh là bên trái xe. Đèn cam là bên phải xe.', self: 'Con tự tìm đường cho khách nhé.', goal: 'Khách muốn tới chỗ này.', guess: 'Xe chưa chạy. Con đoán xem xe sẽ tới đâu nhé.', first: 'Con xem xe đi lệnh đầu tiên nhé.', turn: 'Xe quay rồi thì trái phải cũng quay theo.',
    clue: 'Nơi khách tìm nấp sau một dấu hỏi.', next: 'Nghĩa là ngay bên cạnh, cùng phía đường.', opp: 'Nghĩa là đối diện, ở bên kia đường.', isNext: 'Nhà con chọn ở ngay bên cạnh.', isOpp: 'Nhà con chọn ở bên kia đường.', isFar: 'Nhà con chọn ở xa hơn.', from: 'Con nhìn từ chỗ này nhé.',
    chain: 'Con tìm nhà của khách trước, rồi tìm công viên.', myHome: 'Đây là nhà của khách. Con tìm tiếp nhé.', notPark: 'Đây là nhà của khách, chưa phải công viên.', end: 'Khách nào cũng tới nơi rồi! Con lái taxi giỏi quá!',
  };

  // ---------- bản đồ: ngã tư chữ hoa, điểm cuối chữ thường. Hướng 0 lên, 1 phải, 2 xuống, 3 trái
  const W = 760, H = 460, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const MAPS = {
    1: { at: { A: [380, 230], u: [380, 62], l: [120, 230], r: [640, 230], s: [380, 440] }, to: { A: ['u', 'r', 's', 'l'] } },
    2: { at: { A: [380, 325], B: [380, 172], u: [380, 54], a: [150, 325], b: [610, 325], c: [150, 172], d: [610, 172], s: [380, 440] }, to: { A: ['B', 'b', 's', 'a'], B: ['u', 'd', 'A', 'c'] } },
    3: { at: { A: [380, 230], B: [190, 230], C: [570, 230], u: [380, 60], a: [190, 60], b: [190, 402], c: [570, 60], d: [570, 402], w: [54, 230], e: [706, 230], s: [380, 402] }, to: { A: ['u', 'C', 's', 'B'], B: ['a', 'A', 'b', 'w'], C: ['c', 'e', 'd', 'A'] } },
  };
  const DEP = { s: ['A', 0], w: ['B', 1] };        // chỗ xuất phát: ngã tư đầu tiên, hướng
  const run = (m, from, q) => { let [n, d] = DEP[from]; for (const k of q) { d = (d + CM[k][3]) % 4; n = m.to[n][d]; } return n; };
  const TAXI = `<g><ellipse cx="3" cy="4" rx="28" ry="40" fill="#0003"/>${[[-29, -26], [21, -26], [-29, 14], [21, 14]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="17" rx="4" fill="${K}"/>`).join('')}<rect x="-25" y="-39" width="50" height="78" rx="19" fill="#ffd23f" ${S}/><path d="M-17 -10H17L13 4H-13Z" fill="#bfe9ff" ${S} stroke-width="3"/><path d="M-23 14h46v11h-46z" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-23 + i * 5.75}" y="${14 + i % 2 * 5.5}" width="5.75" height="5.5" fill="${K}"/>`).join('')}<circle cx="-10" cy="-26" r="10" fill="#fff" ${S} stroke-width="3"/><circle cx="10" cy="-26" r="10" fill="#fff" ${S} stroke-width="3"/><circle cx="-10" cy="-29" r="4.5" fill="${K}"/><circle cx="10" cy="-29" r="4.5" fill="${K}"/><path d="M-9 31Q0 36 9 31" fill="none" ${S} stroke-width="3"/><circle class="TP-lt" cx="-28" cy="-7" r="9" fill="#2f86ff" ${S} stroke-width="3"/><circle class="TP-lt" cx="28" cy="-7" r="9" fill="#ff8a1f" ${S} stroke-width="3"/></g>`;

  const CSS = `
.TP-out{position:relative;flex:none}.TP-m{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;border:6px solid ${K};border-radius:32px;background:#b9e88a;box-sizing:content-box}
.TP-m>svg{position:absolute;inset:0;width:100%;height:100%;border-radius:26px}.TP-m>.TP-top{z-index:3;pointer-events:none}
.TP-b{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;padding:0;border:0;background:radial-gradient(#d9f7b0 52%,#b9e88a 70%);border-radius:26px;z-index:2;transition:left .4s,top .4s}
.TP-b.big{width:158px;height:158px;margin:-79px 0 0 -79px}.TP-b svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.TP-b.joy{animation:TP-joy .5s 3}.TP-b.Q-lit{border-radius:26px;box-shadow:0 0 0 9px #ffe680}
@keyframes TP-joy{50%{transform:translateY(-16px) scale(1.1)}}
.TP-car{transition:transform .42s linear}.TP-car.still{transition:none}.TP-car.lamp .TP-lt{animation:TP-lt .4s 5}@keyframes TP-lt{50%{r:15px}}
.TP-who svg{width:250px;height:250px}
.TP-go{width:128px;height:116px;padding:4px;border:0;background:none;flex:none;transition:transform .15s}.TP-go:active{transform:scale(.92)}.TP-go svg{width:108px;height:108px}
.TP-go.back{width:92px}.TP-go.back svg{width:82px;height:82px}.TP-go.Q-lit{border-radius:28px}
.q_thanhpho3 .K3-card.pic{width:216px;height:210px}.q_thanhpho3 .K3-card.pic .K3-p{width:172px;height:172px}
.q_thanhpho3 .K3-card.pic.sg{width:176px;height:176px}.q_thanhpho3 .K3-card.pic.sg .K3-p{width:138px;height:138px}
.q_thanhpho3 .K3-slot .K3-p{width:112px;height:112px}.q_thanhpho3 .Q-bin .K3-p{width:150px;height:150px}.q_thanhpho3 .Q-bin .Q-got .K3-p{width:34px;height:34px}.q_thanhpho3 .Q-item{height:210px;min-width:240px}.q_thanhpho3 .Q-item .K3-p{width:170px;height:170px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bdeaff"/><circle cx="1150" cy="420" r="60" fill="#ffe27a"/><ellipse cx="150" cy="190" rx="90" ry="30" fill="#fff"/>${[[0, 330, '#ffc4d6'], [120, 400, '#cdbcff'], [1010, 420, '#ffc4d6'], [1130, 480, '#a9dcc5']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="105" height="400" rx="8" fill="${f}"/>${[0, 1, 2, 3].map(j => `<path d="M${x + 20} ${y + 25 + j * 50}h22v26h-22zM${x + 62} ${y + 25 + j * 50}h22v26h-22z" fill="#fff" opacity=".7"/>`).join('')}`).join('')}<path d="M0 650H1280V800H0z" fill="#8fd36a"/><path d="M0 690H1280V776H0z" fill="#6f6a86"/><path d="M0 733H1280" stroke="#fff" stroke-width="8" stroke-dasharray="50 36"/></svg>`;

  function rounds(c, lv) {
    // vẽ phố. o.put: { điểm: tên nơi }, o.from: chỗ xe đứng, o.k: thu phóng, o.street: phố hai dãy nhà
    const town = o => {
      const m = MAPS[o.map], k = o.k || 1, out = G.el('div', 'TP-out'), box = G.el('div', 'TP-m'); out.appendChild(box);
      out.style.width = (W + 12) * k + 'px'; out.style.height = (H + 12) * k + 'px'; box.style.transform = `scale(${k})`;
      const segs = m ? Object.entries(m.to).flatMap(([n, t]) => t.map(x => [m.at[n], m.at[x]])) : [[[0, 230], [W, 230]]];
      const line = (w, s) => segs.map(([a, b]) => `<path d="M${a}L${b}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"${w < 9 ? ' stroke-dasharray="14 16"' : ''}/>`).join('');
      const deco = { 1: [[60, 80], [230, 90], [530, 80], [700, 100], [90, 380], [250, 390], [520, 400], [690, 370]], 2: [[270, 60], [500, 60], [270, 415], [500, 415], [48, 240], [712, 240]], 3: [[285, 120], [475, 120], [285, 350], [475, 350], [50, 60], [712, 60], [50, 400], [712, 400]] }[o.map] || [];
      box.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${line(70, K)}${line(62, '#77728f')}${line(5, '#fff')}${deco.map(([x, y]) => tree(x, y, 19)).join('')}</svg><svg class="TP-top" viewBox="0 0 ${W} ${H}"><path class="TP-tr" fill="none" stroke="#ff4fa0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 17"/><g class="TP-car still">${o.from ? TAXI : ''}</g></svg>`;
      const T = { out, box, el: {}, typed: '', moving: false }, car = box.querySelector('.TP-car'), tr = box.querySelector('.TP-tr');
      T.place = (n, x, y, svg, big) => { const e = G.el('button', 'TP-b' + (big ? ' big' : ''), pic(svg)); e.style.left = x + 'px'; e.style.top = y + 'px'; box.appendChild(e); T.el[n] = e; return e; };
      if (o.put) for (const [e, n] of Object.entries(o.put)) T.place(n, ...m.at[e], PL[n][1]);
      if (!o.from) return T;
      let node, d, x, y, ang, tl;
      const show = () => { car.style.transform = `translate(${x}px,${y}px) rotate(${ang}deg)`; tr.setAttribute('d', tl); };
      T.home = () => { [node, d] = DEP[o.from]; const p = m.at[o.from]; [x, y] = o.from === 's' ? [380, 408] : [70, 230]; if (m === MAPS[3] && o.from === 's') y = p[1]; ang = d * 90; tl = `M${x} ${y}`; T.typed = ''; car.classList.add('still'); show(); };
      T.arrived = () => !m.to[node];
      const setTo = (nx, ny) => { x = nx; y = ny; tl += `L${x} ${y}`; show(); };
      // đi một lệnh: tới ngã tư, quay, rồi dừng giữa đoạn đường kế tiếp
      T.step = async (kk, fast) => {
        if (T.arrived()) return; T.typed += kk; T.moving = true;
        car.classList.toggle('still', !!fast); const nap = ms => fast ? 0 : c.nap(ms);
        const [ax, ay] = m.at[node]; setTo(ax, ay); await nap(430);
        const t = { s: 0, l: -90, r: 90 }[kk]; if (t) { ang += t; show(); await nap(430); }
        d = (d + CM[kk][3]) % 4; node = m.to[node][d]; const [bx, by] = m.at[node], f = m.to[node] ? .5 : 1 - 62 / Math.hypot(bx - ax, by - ay);
        setTo(Math.round(ax + (bx - ax) * f), Math.round(ay + (by - ay) * f)); await nap(450); T.moving = false;
      };
      T.go = async (q, fast) => { for (const kk of q) { if (fast) await T.step(kk, true); else await Promise.all([T.step(kk), c.say(cmd(kk))]); } };
      T.lamp = async t => { car.classList.add('lamp'); await c.say(t); car.classList.remove('lamp'); };
      T.home(); return T;
    };
    const joy = async (el, t) => { el.classList.add('joy'); await c.say(t); el.classList.remove('joy'); };
    const fill = (map, from) => { const ends = Object.keys(MAPS[map].at).filter(e => /[a-z]/.test(e) && e !== from), n = some(NAMES, ends.length); return Object.fromEntries(ends.map((e, i) => [e, n[i]])); };

    // nghe tên nơi, chạm trên bản đồ (mức 2: hai nơi)
    const noi = (map, many) => () => {
      const put = fill(map, 's'), names = Object.values(put), want = some(names, many), T = town({ map, put, from: 's' });
      const call = () => c.say(want.map(say1));
      return c.tap({
        key: 'noi-' + want.slice().sort().join('-'), label: 'Nghe và tìm: ' + want.join(', '), scene: T.out, targets: names.map(n => ({ n, el: T.el[n], ok: want.includes(n) })),
        reshuffle: () => { const pos = G.shuffle(Object.keys(put)).map(e => MAPS[map].at[e]); names.forEach((n, i) => { T.el[n].style.left = pos[i][0] + 'px'; T.el[n].style.top = pos[i][1] + 'px'; }); },
        ask: async () => { await c.say(P.tap); if (many > 1) await c.say(P.two); await call(); }, reask: P.again,
        explain: async t => { await c.lit(t.el, [isEn(t.n), isVi(t.n)]); await c.say(P.hear); await call(); },
        brief: async () => { const n = want.find(w => !T.el[w].disabled); await c.lit(T.el[n], [isEn(n), isVi(n)]); },
        found: t => joy(t.el, isEn(t.n)), after: () => c.say(thanks),
      });
    };
    // nghe lệnh, chọn biển; chọn đúng thì xe chạy theo
    const bien = k => () => {
      const T = town({ map: 1, from: 's', k: .82 }), o3 = [k, ...some(['s', 'l', 'r', 'x'].filter(x => x !== k), 2)];
      return c.choice({
        key: 'bien-' + k, label: 'Nghe lệnh: ' + CM[k][0], scene: T.out, options: o3.map(x => ({ x, ok: x === k, cls: 'pic sg', html: card(sign(x)) })), reask: P.again,
        ask: () => c.say([P.sign, cmd(k)]), explain: async (o, el) => { await c.lit(el, [cmd(o.x), CM[o.x][1]]); await c.say([P.hear, cmd(k)]); }, brief: () => c.say([cmd(k), CM[k][1]]),
        after: async () => { if (k === 'x') await T.lamp(cmd(k)); else await T.go(k); await c.say(CM[k][1]); },
      });
    };
    const xe = (v, long) => () => {
      const say = long ? by(v) : EN(v);
      return c.choice({
        key: (long ? 'di-' : 'xe-') + v, label: long ? `Nghe: I go by ${v}` : `Nghe từ: ${v}`, scene: G.el('div', 'TP-who', pic(guest(one(WHO)))), options: [v, ...some(VS.filter(x => x !== v), 2)].map(x => ({ x, ok: x === v, cls: 'pic', html: vpic(x) })), reask: P.again,
        ask: () => c.say([P.veh, say]), explain: async (o, el) => { await c.lit(el, [EN(o.x), vVi(o.x)]); await c.say([P.hear, say]); }, brief: () => c.say([EN(v), vVi(v)]), after: () => c.say([say, vVi(v)]),
      });
    };
    // lái xe theo lời khách; self = chỉ biết nơi tới, tự tìm đường
    const lai = (map, from, q, self) => () => {
      const put = fill(map, from), goal = put[run(MAPS[map], from, q)], T = town({ map, put, from }), B = {};
      const press = async k => { if (T.moving) return; if (T.arrived()) { c.retrigger(B[k], 'bad'); return; } T.moving = true; await T.go(k); };
      const word = () => self ? c.say(take(goal)) : c.say(path(q));
      return c.make({
        key: (self ? 'tudi-' : 'lai-') + from + '-' + q, label: (self ? 'Tự tìm đường: ' : 'Lái theo lời: ') + words(q), scene: null,
        build(host, api) {
          host.appendChild(T.out);
          const back = G.el('button', 'TP-go back', pic(`<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><path d="M30 40A24 24 0 1 1 27 58" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M20 20L26 48L52 38Z" fill="${K}"/>`)); back.setAttribute('aria-label', 'Về chỗ cũ'); api.row.appendChild(back); api.on(back, () => { if (!T.moving) T.home(); });
          for (const k of ['l', 's', 'r']) { B[k] = G.el('button', 'TP-go', pic(sign(k))); B[k].setAttribute('aria-label', CM[k][0]); api.row.appendChild(B[k]); api.on(B[k], () => press(k)); }
        },
        ready: () => !T.moving && T.typed.length > 0,
        check: () => { const i = [...q].findIndex((k, j) => T.typed[j] !== k); return i < 0 || { i, did: T.typed[i] }; },
        reset: () => T.home(), solve: async fast => { T.home(); await T.go(q, fast); }, wrong: async () => { T.home(); await T.go(q[0] === 'l' ? 'r' : 'l', true); },
        ask: async () => { await c.say(self ? P.self : P.drive); await word(); },
        explain: async r => {
          if (!r.did) await c.say(P.short); else { await c.say(P.you); await c.lit(B[r.did], [cmd(r.did), CM[r.did][1]]); }
          if (self) await c.lit(T.el[goal], P.goal);
          else if (r.did) { await c.say(P.hear); await c.lit(B[q[r.i]], cmd(q[r.i])); } else await c.lit(B[q[r.i]], cmd(q[r.i]));
          if (lv === 3) { T.home(); await T.lamp(P.light); if (r.i) await c.say(P.turn); }
        },
        brief: () => word(), after: () => joy(T.el[goal], [isEn(goal), thanks]),
      });
    };
    // từng khách nói nơi muốn tới, đưa vào đúng chỗ
    const khach = () => {
      const b = some(NAMES, 3), who = some(WHO, 4), list = [...b, one(b)];
      return c.sort({
        key: 'khach', label: 'Đưa khách tới: ' + b.join(', '), bins: b.map(n => ({ id: n, html: `<span class="K3-p">${pic(PL[n][1])}</span>` })), items: list.map((n, i) => ({ bin: n, html: card(guest(who[i])) })), reask: P.again,
        ask: () => c.say(P.sort), show: it => c.say(say1(it.bin)), explain: async (it, bin, api) => { await c.lit(api.bins.find(e => e._o === bin), [isEn(bin.id), isVi(bin.id)]); await c.say([P.hear, say1(it.bin)]); },
        brief: it => c.say([say1(it.bin), isVi(it.bin)]), placed: () => c.say(thanks),
      });
    };
    // nghe ba lệnh, xếp biển vào ô
    const xep = q => () => {
      const T = town({ map: q[0] === 's' ? 2 : 3, from: 's', k: .56 });   // bản đồ 3 đi thẳng là hết đường, không rẽ tiếp được
      return c.order({
        key: 'xep-' + q, label: 'Xếp lệnh: ' + words(q), scene: T.out, slots: ['', '', ''], slotSize: [124, 124], reask: P.again,
        items: ['s', 'l', 'r', 'x'].map(k => ({ k, cls: 'pic sg', html: card(sign(k)), ...(q.includes(k) ? { pos: q.indexOf(k) } : {}) })),
        ask: () => c.say([P.order, ...path(q)]), explain: async o => { await c.say([P.you, cmd(o.k), CM[o.k][1]]); await c.say([P.hear, ...path(q)]); }, brief: (o, pos) => c.say(q[pos] ? [cmd(q[pos]), CM[q[pos]][1]] : path(q)),
        placed: o => c.say(cmd(o.k)), after: async () => { await T.go(q.slice(0, 2)); await T.lamp(cmd('x')); },
      });
    };
    // nghe lệnh, đoán nơi xe sẽ tới
    const doan = (from, q) => () => {
      const put = fill(3, from), goal = put[run(MAPS[3], from, q)], T = town({ map: 3, put, from });
      return c.tap({
        key: `doan-${from}-${q}`, label: 'Đoán nơi xe tới: ' + words(q), scene: T.out, targets: Object.values(put).map(n => ({ n, el: T.el[n], ok: n === goal })), reask: P.again,
        ask: () => c.say([P.guess, ...path(q)]), explain: async t => { await c.lit(t.el, isEn(t.n)); await c.say(P.first); await T.go(q[0]); await T.lamp(P.light); T.home(); await c.say(path(q)); },
        brief: async () => { await T.go(q); await c.nap(300); }, after: async () => { T.home(); await T.go(q); await joy(T.el[goal], [isEn(goal), thanks]); },
      });
    };

    // phố hai dãy nhà: ô 0-2 dãy trên, 3-5 dãy dưới
    const rel = (a, b) => a % 3 === b % 3 ? 'opposite' : (a / 3 | 0) === (b / 3 | 0) && Math.abs(a - b) === 1 ? 'next to' : 'far';
    const XY = i => [150 + i % 3 * 230, i < 3 ? 100 : 360], six = [0, 1, 2, 3, 4, 5];
    const mean = r => [EN(r), r === 'opposite' ? P.opp : P.next], street = (hid, known) => { const T = town({}); T.q = hid.map(i => T.place('q' + i, ...XY(i), HOUSE, 1)); known.forEach(([i, n]) => { const e = T.place(n, ...XY(i), PL[n][1], 1); e.tabIndex = -1; e.style.pointerEvents = 'none'; }); return T; };
    const reveal = (el, n) => { el.firstChild.outerHTML = pic(PL[n][1]); };
    const canh = r => () => {
      let hid, ref; do { hid = some(six, 3); ref = one(six.filter(i => !hid.includes(i))); } while (hid.filter(i => rel(i, ref) === r).length !== 1 || hid.filter(i => rel(i, ref) !== 'far').length < 2);
      const ns = some(NAMES, 4), known = six.filter(i => !hid.includes(i)).map((i, j) => [i, ns[j]]), rn = known.find(x => x[0] === ref)[1], goal = ns[3], T = street(hid, known), ask = () => c.say([whereQ(goal), itIs(r, rn)]);
      return c.tap({
        key: `canh-${r.split(' ')[0]}-${goal}`, label: `The ${goal} is ${r} the ${rn}`, scene: T.out, targets: hid.map((i, j) => ({ i, el: T.q[j], ok: rel(i, ref) === r })), reask: P.again,
        ask: async () => { await c.say(P.clue); await ask(); }, explain: async t => { await c.lit(T.el[rn], P.from); await c.lit(t.el, { opposite: P.isOpp, 'next to': P.isNext, far: P.isFar }[rel(t.i, ref)]); await c.say(mean(r)); await ask(); },
        brief: async () => { await c.say(mean(r)); await c.lit(T.el[rn], itIs(r, rn)); }, found: async t => { reveal(t.el, goal); await joy(t.el, [isEn(goal), itIs(r, rn)]); }, after: () => c.say(thanks),
      });
    };
    // hai manh mối nối nhau: nhà khách ở đâu, rồi công viên ở đâu
    const chuoi = (r1, r2) => () => {
      let hid, ref, h, p; do { hid = some(six, 3); ref = one(six.filter(i => !hid.includes(i))); h = hid.filter(i => rel(i, ref) === r1); p = h.length === 1 ? hid.filter(i => i !== h[0] && rel(i, h[0]) === r2) : []; } while (p.length !== 1);
      h = h[0]; p = p[0];
      const ns = some(NAMES.filter(n => n !== 'house' && n !== 'park'), 3), known = six.filter(i => !hid.includes(i)).map((i, j) => [i, ns[j]]), rn = known.find(x => x[0] === ref)[1], T = street(hid, known), clue = () => c.say([home(r1, rn), park(r2)]), hel = T.q[hid.indexOf(h)];
      return c.tap({
        key: `chuoi-${r1.split(' ')[0]}-${r2.split(' ')[0]}`, label: `My house is ${r1} the ${rn}. The park is ${r2} my house`, scene: T.out, targets: hid.map((i, j) => ({ i, el: T.q[j], ok: i === p })), reask: P.again,
        ask: async () => { await c.say(P.chain); await clue(); await c.say(whereQ('park')); },
        explain: async t => { if (t.i === h) await c.lit(t.el, P.notPark); await c.lit(T.el[rn], home(r1, rn)); await c.say(mean(r1)); reveal(hel, 'house'); G.sfx('pop'); await c.lit(hel, P.myHome); await c.say(park(r2)); },
        brief: async () => { await c.say(mean(r2)); await c.say(park(r2)); }, found: async t => { reveal(hel, 'house'); reveal(t.el, 'park'); await joy(t.el, [isEn('park'), park(r2)]); }, after: () => c.say(thanks),
      });
    };

    if (lv === 1) { const [a, b, d] = some(['s', 'l', 'r'], 3); return [bien(a), lai(1, 's', b), noi(1, 1), xe(one(VS)), lai(1, 's', d)]; }
    if (lv === 2) return [noi(2, 2), lai(2, 's', one(['sl', 'sr'])), khach, xep(one(['slx', 'srx', 'lsx', 'rsx', 'lrx', 'rlx'])), xe(one(VS), true), lai(2, 's', one(['l', 'r', 'ss']))];
    const N2 = 'next to', O = 'opposite', [r, r2] = some([N2, O], 2), [t1, t2] = some(['ll', 'lr', 'rl', 'rr'], 2);
    return [canh(r), lai(3, 's', t1), canh(r2), doan('w', one(['sl', 'sr', 'ssl', 'ssr'])), chuoi(...one([[N2, N2], [N2, O], [O, N2]])), one([lai(3, 's', t2, true), lai(3, 'w', one(['ssl', 'ssr', 'sl', 'sr']), true)])];
  }

  const RF = NAMES.filter(n => n !== 'house' && n !== 'park'), RS = ['next to', 'opposite'];
  G.Q.add({
    id: 'thanhpho', fresh: true, area: 'en', skill: 'en.chiduong', trains: ['en.tu', 'en.vitri'],
    title: 'Taxi Thành Phố Tí Hon', icon: '🚕', who: '🚕',
    story: h => `${h} ơi, taxi quái cần một bác tài! Con lái giúp nhé!`,
    goals: ['Mình nghe tiếng Anh rồi lái taxi nhé.', 'Mình chở nhiều khách trong phố nhé.', 'Thử thách khó đây! Xe rẽ hai lần liền đấy.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...NAMES.map(isVi), ...VS.map(vVi), ...Object.values(CM).flatMap(x => [EN(x[0]), x[1]]), thanks, ...RS.map(EN), ...RS.map(park), ...RF.flatMap(n => RS.map(r => home(r, n))),
      ...NAMES.flatMap(n => [say1(n), take(n), isEn(n), whereQ(n), ...RS.map(r => itIs(r, n))]), ...VS.flatMap(v => [EN(v), by(v)])],
  });
})();

