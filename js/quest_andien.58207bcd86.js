// ===== Nhiệm vụ "Đội Canh Điện" (andien) — cắm điện hay dùng pin, chỗ nào nguy hiểm thì tránh xa và gọi người lớn, tắt đèn khi không dùng =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['kh.andien'] = 'An toàn điện, tiết kiệm điện';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], em = (e, x = 50, y = 80, s = 80) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`, g = (a, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`;
  const wire = (d, f = '#5fa8ff') => `<path d="${d}" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round"/>`;
  const BOLT = `<path d="M56 4L22 54H44L36 96 78 42H54Z" fill="#ffd23f" ${st}/>`, BAN = `<circle cx="50" cy="50" r="43" fill="none" stroke="${K}" stroke-width="15"/><path d="M20 20L80 80" stroke="${K}" stroke-width="15"/><circle cx="50" cy="50" r="43" fill="none" stroke="#e8313a" stroke-width="10"/><path d="M20 20L80 80" stroke="#e8313a" stroke-width="10"/>`;
  const PLUG = `<path d="M34 40V18M66 40V18" ${st} stroke-width="8"/><path d="M22 38H78V54Q78 74 58 76V96H42V76Q22 74 22 54Z" fill="#5fa8ff" ${st}/>`, PIN = `<rect x="38" y="6" width="24" height="12" rx="3" fill="#c9c4dd" ${st}/><rect x="24" y="16" width="52" height="78" rx="9" fill="#4fc46a" ${st}/><path d="M50 32v18M41 41h18M41 74h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  const socket = `<rect x="14" y="14" width="72" height="72" rx="12" fill="#fff" ${st}/><rect x="24" y="24" width="52" height="52" rx="10" fill="#eceaf5" ${st}/><circle cx="38" cy="50" r="6" fill="${K}"/><circle cx="62" cy="50" r="6" fill="${K}"/>`;
  const fray = wire('M4 30Q20 24 34 44') + wire('M66 58Q80 76 96 70') + `<path d="M36 46L46 44 52 52M36 50L44 56M64 56L56 48 54 56M62 62L54 64" fill="none" stroke="#e08a2f" stroke-width="4" stroke-linecap="round"/>${g(BOLT, 38, 2, .34)}<path d="M36 76l-6 8M50 78v11M64 82l6 8" stroke="#ff9d1f" stroke-width="5" stroke-linecap="round"/>`;
  const lampOn = (on, c = 1) => `${c ? wire('M52 88Q76 96 94 84') : ''}<path d="M50 46V84" ${st} stroke-width="7"/><path d="M28 92Q50 76 72 92Z" fill="#8d80ab" ${st}/>${on ? '<path d="M16 48L2 88H98L84 48Z" fill="#fff3a0" opacity=".7"/>' : ''}<path d="M34 8H66L82 48H18Z" fill="${on ? '#ffd23f' : '#b9b4cc'}" ${st}/>`;
  const fan = `<circle cx="50" cy="40" r="33" fill="#e8f6ff" ${st}/>${[0, 120, 240].map(a => `<ellipse cx="50" cy="24" rx="9" ry="15" fill="#5fa8ff" stroke="${K}" stroke-width="3" transform="rotate(${a} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="6" fill="#ffd23f" ${st}/><path d="M50 74v14M30 92h40" ${st} stroke-width="7"/>`;
  // đồ vật: [hình, câu, loại]
  const TH = {
    tulanh: [`<rect x="24" y="4" width="52" height="88" rx="8" fill="#bfe9ff" ${st}/><path d="M24 36H76M34 16v12M34 46v18" ${st} stroke-width="6"/>`, 'Tủ lạnh cần cắm điện.', 'cam'], tivi: [em('📺'), 'Tivi cần cắm điện.', 'cam'],
    noi: [`<path d="M12 42H88V74Q88 90 72 90H28Q12 90 12 74Z" fill="#fff" ${st}/><path d="M10 42Q12 18 50 18T90 42Z" fill="#ff8f8f" ${st}/><path d="M42 18V8H58V18" fill="#ff8f8f" ${st}/><rect x="36" y="56" width="28" height="18" rx="5" fill="#ffd23f" ${st}/><path d="M12 54H2M88 54H98" ${st} stroke-width="7"/>`, 'Nồi cơm cần cắm điện.', 'cam'],
    denpin: [em('🔦'), 'Đèn pin dùng pin.', 'pin'], khien: [`<g transform="rotate(16 50 50)"><rect x="30" y="4" width="40" height="92" rx="12" fill="#5c5578" ${st}/><circle cx="50" cy="20" r="7" fill="#ff5c6c"/><g fill="#fff"><circle cx="42" cy="42" r="5"/><circle cx="58" cy="42" r="5"/><circle cx="42" cy="58" r="5"/><circle cx="58" cy="58" r="5"/><circle cx="42" cy="74" r="5"/><circle cx="58" cy="74" r="5"/></g></g>`, 'Điều khiển tivi dùng pin.', 'pin'], robot: [em('🤖'), 'Robot đồ chơi dùng pin.', 'pin'],
    sach: [em('📖'), 'Sách không cần điện.', 'ko'], bong: [em('⚽'), 'Quả bóng không cần điện.', 'ko'], xe: [em('🚲'), 'Xe đạp không cần điện.', 'ko'], gau: [em('🧸'), 'Gấu bông không cần điện.', 'ko'],
  }, of = t => Object.keys(TH).filter(k => TH[k][2] === t);
  const P = {
    sort: 'Đồ này lấy điện ở đâu?', pinY: 'Pin cũng cho điện.', touch: 'Chỗ nào con không được chạm? Con tìm hết nhé.', safe: 'Đồ này an toàn, con chơi được.', t0: 'Ổ cắm có điện. Con không chọc tay vào.', t1: 'Dây hở có điện. Con tránh xa nhé.', t2: 'Phích đang cắm, con không giật dây.', adult: 'Con luôn gọi người lớn nhé.',
    lights: 'Phòng không có ai thì tắt đèn nhé.', lights2: 'Có người đang thức thì bật đèn nhé.', lights3: 'Bạn đang ngủ thì cũng tắt đèn.', tapL: 'Con chạm vào phòng để bật, tắt đèn.', waste: 'Phòng này không có ai, đèn sáng thì phí điện.', dark: 'Phòng này có người, tối quá.', asleep: 'Bạn này đang ngủ, đèn sáng thì khó ngủ.', save: 'Con tiết kiệm được nhiều điện rồi!',
    fray: 'Dây điện bị sờn rồi. Con làm gì?', oCall: 'Gọi người lớn tới ngay.', oPlay: 'Cứ ngồi chơi tiếp.', oTouch: 'Sờ vào dây.', wPlay: 'Để yên thì người khác có thể bị giật.', wTouch: 'Sờ vào dây hở sẽ bị điện giật.', callY: 'Thấy dây hỏng thì gọi người lớn.',
    who: 'Robot đồ chơi hết pin. Ai thay pin?', who2: 'Quạt chưa cắm điện. Ai cắm giúp?', baby: 'Em bé còn nhỏ, không được làm việc này.', cat: 'Bạn mèo không biết làm đâu.', whoY: 'Thay pin và cắm điện là việc của người lớn.',
    wet: 'Rửa tay xong, con muốn bật đèn. Con xếp nhé.', w0: 'Đầu tiên, khoá vòi nước lại.', w1: 'Tiếp theo, lau tay thật khô.', w2: 'Tay khô rồi mới bật đèn.', wetY: 'Tay ướt thì không chạm vào đồ điện.',
    see: 'Con thấy dây điện hỏng. Con xếp việc cần làm nhé.', s0: 'Dừng lại, không chạm vào.', s1: 'Lùi ra thật xa.', s2: 'Gọi người lớn tới.', s3: 'Người lớn sẽ lo việc sửa.', turn: 'Việc này chưa tới lượt.',
    sign: 'Hình nào nguy hiểm? Con dán dấu cấm nhé.', tapS: 'Chạm vào hình để dán, chạm lại để gỡ.', g0: 'Dây này bị hở.', g1: 'Ổ cắm này bị vỡ.', g2: 'Nước đổ gần ổ điện, nguy hiểm lắm.', good: 'Chỗ này vẫn tốt, không cần dán.', done: 'Thấy chỗ như vậy, con tránh xa nhé.',
    out: 'Mất điện rồi! Đồ nào vẫn chạy được?', outY: 'Mất điện thì đồ cắm điện tắt hết. Pin vẫn chạy.', kite: 'Mình thả diều ở đâu thì an toàn?', kP: 'Diều vướng dây điện thì rất nguy hiểm.', kR: 'Ngoài đường có nhiều xe chạy.', kY: 'Bãi cỏ rộng, không có dây điện.',
    riddle: 'Tôi cần điện, nhưng không cần cắm dây. Tôi là gì?', end: 'Cả nhà an toàn rồi! Con canh điện giỏi lắm!',
  };
  const wetFloor = `<path d="M8 84Q10 70 30 74T62 72 94 82 60 95 8 84Z" fill="#6cc7f5" ${st}/>${g(socket, 24, 0, .54)}<path d="M20 60q6 9 0 14-7-5 0-14zM86 54q6 9 0 14-7-5 0-14z" fill="#6cc7f5" stroke="${K}" stroke-width="3"/>`;
  const broken = socket + `<path d="M86 24L64 34 72 44 54 58 62 68 48 86" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M86 14V30L70 26 72 14Z" fill="#5c5578" ${st}/>${g(BOLT, -4, 58, .36)}`;
  const plugged = g(socket, 0, 0, .8) + `<rect x="24" y="28" width="34" height="26" rx="7" fill="#5fa8ff" ${st}/>` + wire('M42 54Q44 90 92 88');
  const field = `<rect x="2" y="2" width="96" height="96" rx="14" fill="#bfeaff" ${st}/>`, adult = `<path d="M14 98Q14 64 50 64T86 98Z" fill="#ff8f6b" ${st}/><circle cx="50" cy="38" r="25" fill="#ffd9b8" ${st}/><path d="M24 40Q18 8 50 8T76 40Q66 24 48 24T24 40Z" fill="#5a3a2a" ${st}/><circle cx="41" cy="41" r="3.500" fill="${K}"/><circle cx="59" cy="41" r="3.500" fill="${K}"/><path d="M41 51q9 8 18 0" fill="none" ${st}/>`;
  const CSS = `
.AD-gr{display:grid;grid-template-columns:repeat(3,186px);gap:16px}.AD-gr.t{margin-bottom:90px}.AD-gr button{position:relative;width:186px;height:186px;border-radius:30px;border:5px solid ${K};background:#fffaf0;padding:16px}.AD-gr button>svg{width:100%;height:100%;overflow:visible}.AD-ban{position:absolute;inset:14px;animation:K3-swap .3s}.AD-ban svg{width:100%;height:100%}
.AD-h{position:relative;padding-top:64px}.AD-h::before{content:"";position:absolute;left:-16px;right:-16px;top:0;height:66px;background:#ff6b5c;border:5px solid ${K};clip-path:none;border-radius:40px 40px 0 0;box-sizing:border-box}.AD-r{display:grid;gap:0;border:5px solid ${K};background:${K}}.AD-r button{width:206px;height:180px;border:4px solid ${K};background:#4a4675;position:relative;padding:0;transition:background .3s}.AD-r button.on{background:#ffeeb0}.AD-r button.Q-lit{outline:9px solid #ffb800;z-index:3}.AD-r i{position:absolute;left:8px;top:6px;width:92px;height:92px}.AD-r i svg{width:100%;height:100%;overflow:visible}.AD-r b{position:absolute;right:12px;bottom:4px;font-size:92px;line-height:1.1;font-weight:400}.AD-r button:not(.on) b{filter:brightness(.55)}
.q_andien3 .K3-card.pic .K3-p{width:176px;height:176px}.q_andien3 .K3-card.o{min-width:0;width:164px;height:164px;padding:6px}.q_andien3 .K3-card.o .K3-p,.q_andien3 .K3-slot .K3-p{width:128px;height:128px}.q_andien3 .Q-bin{font-size:30px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d5f0e4"/><g fill="#bfe5d4">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 160 + 40}" width="80" height="640"/>`).join('')}</g><rect y="640" width="1280" height="160" fill="#e0a868"/><path d="M0 640H1280M0 720H1280M200 640V720M620 640V720M1040 640V720M400 720V800M840 720V800" stroke="${K}" stroke-width="4"/><g transform="translate(1110 400) scale(1.500)"><rect x="4" y="8" width="84" height="104" rx="10" fill="#fff" ${st}/><g transform="translate(16 22) scale(.6)">${BOLT}</g></g></svg>`;

  function rounds(c, lv) {
    const scene = a => G.el('div', 'K3-panel', `<div style="width:230px;height:230px">${pic(a)}</div>`);
    const pickQ = (key, label, sc, ask, O, why) => c.choice({ key, label, scene: sc, options: O.map(([a, w, o], i) => ({ w, o, ok: !i, cls: 'pic', html: card(a) })), ask: async () => { await c.say(ask); for (const e of [...c.main.querySelectorAll('.K3-card')]) if (e._o.o) await c.lit(e, e._o.o); }, explain: async (o, e) => { await c.lit(e, o.w); await c.say(why); }, brief: () => c.say(why), after: () => c.say(why) });
    const sortQ = () => {
      const B = { cam: [PLUG, 'Cắm điện'], pin: [PIN, 'Dùng pin'], ko: [g(BOLT, 10, 10, .8).replace('#ffd23f', '#e4e2ee') + g(BAN, 0, 0, 1), 'Không cần'] }, ks = lv === 1 ? ['cam', 'ko'] : Object.keys(B);
      return c.sort({
        key: 'nguon-dien', label: 'Cắm điện, dùng pin hay không cần điện', bins: ks.map(k => ({ id: k, html: card(...B[k]) })), items: ks.flatMap(k => some(of(k), k === 'ko' && lv > 1 ? 1 : 2)).map(t => ({ t, bin: TH[t][2], html: card(TH[t][0]) })),
        ask: () => c.say(P.sort), explain: (it, b, api) => c.lit(api.el, TH[it.t][1]), placed: it => c.say(TH[it.t][1]), after: async () => { if (lv > 1) await c.say(P.pinY); },
      });
    };
    const stamp = e => e.insertAdjacentHTML('beforeend', `<span class="AD-ban"><svg viewBox="0 0 100 100">${BAN}</svg></span>`);
    const tapGrid = (list, q) => { const b = G.el('div', 'AD-gr t'), T = list.map(([a, ok, t]) => ({ el: G.el('button', '', pic(a)), ok, t })), lay = () => G.shuffle(T).forEach(t => b.append(t.el)); lay(); return c.tap({ ...q, scene: b, targets: T, reshuffle: lay }); };
    const touchQ = () => tapGrid([[socket, 1, P.t0], [fray, 1, P.t1], [plugged, 1, P.t2], ...some(['sach', 'bong', 'gau'], 3).map(k => [TH[k][0], 0])], { key: 'khong-cham', label: 'Chỗ có điện: không chạm vào', ask: () => c.say(P.touch), explain: t => c.lit(t.el, P.safe), found: async t => { stamp(t.el); await c.say(t.t); }, after: () => c.say(P.adult) });
    const outQ = () => tapGrid([...of('pin').map(k => [TH[k][0], 1, k]), ...some(of('cam'), 3).map(k => [TH[k][0], 0, k])], { key: 'mat-dien', label: 'Mất điện: đồ dùng pin vẫn chạy', ask: () => c.say(P.out), explain: t => c.lit(t.el, [TH[t.t][1], P.outY]), found: t => c.say(TH[t.t][1]), after: () => c.say(P.outY) });
    // bật tắt đèn: phòng trống hoặc có người ngủ thì tắt, có người thức thì bật
    const lightQ = n => () => {
      const who = G.shuffle(lv === 1 ? ['👧', '', ''] : lv === 2 ? ['👧', '👴', '', '', ''] : ['👧', '👵', '😴', '😴', '']); while (who.length < n) who.push(lv === 3 ? '👦' : lv === 2 ? '👦' : '👨'); const R = G.shuffle(who), need = R.map(w => !!w && w !== '😴');
      const st0 = lv === 1 ? R.map(() => true) : R.map((w, i) => i === need.indexOf(true) ? false : i === need.indexOf(false) || Math.random() < .7); let on, b;
      const paint = () => b.forEach((e, i) => { e.classList.toggle('on', on[i]); e.firstChild.innerHTML = pic(lampOn(on[i], 0)); }), set = l => { on = [...l]; paint(); }, kind = i => on[i] ? (R[i] ? 'asleep' : 'waste') : 'dark';
      return c.make({
        key: 'tat-den-' + n, label: lv === 3 ? 'Tắt đèn phòng trống và phòng có người ngủ' : 'Tắt đèn phòng không có ai',
        build(h, api) { const box = G.el('div', 'AD-h'), r = G.el('div', 'AD-r'); r.style.gridTemplateColumns = `repeat(${n / 2},206px)`; b = R.map((w, i) => { const e = G.el('button', '', `<i></i><b>${w}</b>`); e.setAttribute('aria-label', 'Phòng ' + (i + 1)); r.append(e); return api.on(e, () => { on[i] = !on[i]; paint(); }); }); box.append(r); h.append(box); set(st0); },
        check: () => { const i = R.findIndex((_, i) => on[i] !== need[i]); return i < 0 || { i }; }, reset: () => set(st0), wrong: () => set(st0), solve: async fast => { for (let i = 0; i < n; i++) if (on[i] !== need[i]) { on[i] = need[i]; paint(); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        ask: r => c.say([P.lights, ...(lv > 1 ? [P.lights2] : []), ...(lv > 2 ? [P.lights3] : []), ...(r ? [] : [P.tapL])]), explain: ({ i }) => c.lit(b[i], P[kind(i)]), brief: ({ i }) => c.say(P[kind(i)]), after: () => c.say(P.save),
      });
    };
    const hand = em('👆', 52, 100, 62);
    const frayQ = () => pickQ('day-son', 'Thấy dây điện sờn thì gọi người lớn', scene(fray), P.fray, [[g(adult, 4, 18, .8) + em('❗', 86, 40, 40), null, P.oCall], [em('🧸', 34, 84, 62) + em('⚽', 78, 88, 38), P.wPlay, P.oPlay], [g(fray, 0, -8, 1) + hand + `<g opacity=".9">${g(BAN, 0, 0, 1)}</g>`, P.wTouch, P.oTouch]], P.callY);
    const whoQ = k => () => pickQ('nguoi-lon-' + k, k === 'pin' ? 'Ai thay pin: người lớn' : 'Ai cắm điện: người lớn', scene(k === 'pin' ? em('🤖', 40, 76, 72) + g(PIN, 66, 42, .5) : g(fan, 0, 0, .84) + g(PLUG, 60, 48, .46)), P[k === 'pin' ? 'who' : 'who2'], [[adult], [em('👶'), P.baby], [em('🐱'), P.cat]], P.whoY);
    const riddleQ = () => { const t = one(['denpin', 'khien', 'robot']), a = one(of('cam')), b = one(of('ko')); return pickQ('do-pin-' + t, 'Cần điện mà không cắm dây: đồ dùng pin', scene(BOLT + `<circle cx="80" cy="20" r="17" fill="#ff5c6c" ${st}/><text x="80" y="31" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">?</text>`), P.riddle, [[TH[t][0]], [TH[a][0], TH[a][1]], [TH[b][0], TH[b][1]]], TH[t][1]); };
    const kiteQ = () => pickQ('tha-dieu', 'Thả diều xa dây điện', scene(`<path d="M52 4L88 40 50 74 20 34Z" fill="#ff7a9c" ${st}/><path d="M52 4L50 74M20 34L88 40" ${st}/><path d="M50 74Q30 84 46 98" fill="none" ${st}/>`), P.kite, [
      [field + `<path d="M2 66Q50 48 98 66V84Q98 98 84 98H16Q2 98 2 84Z" fill="#7ed35c" ${st}/>${em('🌼', 26, 88, 20)}${em('🌼', 70, 84, 20)}<circle cx="78" cy="22" r="11" fill="#ffd23f" ${st}/>`],
      [field + `<path d="M2 78H98V84Q98 98 84 98H16Q2 98 2 84Z" fill="#7ed35c" ${st}/><path d="M24 86V14M76 86V14M10 24H38M62 24H90M10 38H38M62 38H90" ${st} stroke-width="7"/><path d="M4 26Q18 30 24 24 50 42 76 24 86 30 96 26M4 40Q18 44 24 38 50 58 76 38 86 44 96 40" fill="none" ${st}/>`, P.kP],
      [field + `<path d="M2 50H98V84Q98 98 84 98H16Q2 98 2 84Z" fill="#8f93a8" ${st}/><path d="M8 74H92" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>${em('🚗', 32, 70, 36)}${em('🚌', 70, 94, 36)}`, P.kR]], P.kY);
    const stepQ = (key, label, ask, L, extra) => () => c.order({
      key, label, slots: L.map((_, i) => String(i + 1)), slotSize: [152, 138], items: L.map(([k, a], pos) => ({ k, pos, cls: 'o', html: card(a) })), ask: () => c.say(ask),
      explain: async (o, pos) => c.say([P.turn, ...(extra ? [extra] : []), P[L[pos][0]]]), brief: (o, pos) => c.say(P[L[pos][0]]), placed: o => c.say(P[o.k]), after: async () => { if (extra) await c.say(extra); },
    });
    const tapA = `<path d="M10 40H56Q76 40 76 60V68H58V60H10Z" fill="#c9c4dd" ${st}/><path d="M36 40V24M20 22H52" ${st} stroke-width="9"/><path d="M12 12L88 88" stroke="${K}" stroke-width="0"/><circle cx="78" cy="84" r="15" fill="#58c43a" ${st}/><path d="M71 84l6 7 9-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const towel = `<path d="M14 16H86" ${st} stroke-width="8"/><path d="M24 16H76V84H24Z" fill="#ffb3c8" ${st}/><path d="M24 64H76M24 74H76" stroke="#fff" stroke-width="5"/>${em('✋', 54, 62, 40)}`, sw = `<rect x="6" y="22" width="44" height="62" rx="8" fill="#fff" ${st}/><rect x="18" y="34" width="20" height="38" rx="5" fill="#7ed957" ${st}/>${em('💡', 74, 62, 46)}`;
    const wetQ = stepQ('tay-uot', 'Khoá vòi, lau khô tay, rồi mới bật đèn', P.wet, [['w0', tapA], ['w1', towel], ['w2', sw]], P.wetY);
    const seeQ = stepQ('gap-day-hong', 'Dừng lại, lùi xa, gọi người lớn, người lớn sửa', P.see, [['s0', `<path d="M32 6H68L94 32V68L68 94H32L6 68V32Z" fill="#e8313a" ${st}/>${em('✋', 50, 72, 58)}`], ['s1', g(fray, 54, 4, .44) + em('👣', 26, 92, 46) + `<path d="M62 62H34M44 50L32 62 44 74" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" transform="translate(16 12)"/>`], ['s2', em('📣', 28, 74, 46) + g(adult, 48, 28, .52)], ['s3', g(adult, 0, 6, .72) + em('🔧', 78, 90, 44)]]);
    // dán biển cấm vào chỗ hỏng
    const signQ = () => {
      const L = G.shuffle([[fray, 'g0'], [broken, 'g1'], [wetFloor, 'g2']].slice(0).concat(some([[lampOn(1, 0)], [TH.bong[0]], [TH.sach[0]], [fan], [TH.gau[0]]], 3))); let b;
      const has = e => !!e.querySelector('.AD-ban'), tog = e => { if (has(e)) e.querySelector('.AD-ban').remove(); else stamp(e); }, set = f => b.forEach((e, i) => { if (has(e) !== !!f(i)) tog(e); });
      return c.make({
        key: 'dan-bien', label: 'Dán biển cấm vào chỗ điện hỏng', build(h, api) { const m = G.el('div', 'AD-gr'); b = L.map(([a], i) => { const e = G.el('button', '', pic(a)); e.dataset.k = L[i][1] || 'tot'; m.append(e); return api.on(e, () => tog(e)); }); h.append(m); },
        ready: () => b.some(has), check: () => { const i = L.findIndex((x, i) => has(b[i]) !== !!x[1]); return i < 0 || { i }; }, reset: () => set(() => 0), wrong: () => set(i => i === L.findIndex(x => !x[1])), solve: async fast => { for (let i = 0; i < 6; i++) if (L[i][1]) { if (!has(b[i])) tog(b[i]); if (!fast) { G.sfx('pop'); await c.say(P[L[i][1]]); } } },
        ask: () => c.say([P.sign, P.tapS]), explain: ({ i }) => c.lit(b[i], P[L[i][1] || 'good']), brief: ({ i }) => c.say(P[L[i][1] || 'good']), after: () => c.say([P.done, P.adult]),
      });
    };
    if (lv === 1) return [sortQ, touchQ, lightQ(4), frayQ, whoQ('pin')];
    if (lv === 2) return [sortQ, wetQ, signQ, lightQ(6), whoQ('cam'), kiteQ];
    return [outQ, lightQ(6), seeQ, riddleQ, signQ, one([kiteQ, wetQ])];
  }

  G.Q.add({
    id: 'andien', fresh: true, area: 'kh', skill: 'kh.andien', trains: ['kn.nghe', 'kn.kehoach'],
    title: 'Đội Canh Điện', icon: '🔌', who: '🐱',
    story: h => `${h} ơi, đội canh điện cần con giúp cả nhà an toàn!`,
    goals: ['Mình xem đồ nào cần điện nhé.', 'Mình tìm chỗ nguy hiểm và tắt đèn nhé.', 'Thử thách khó đây! Con canh điện cho cả nhà nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, lines: () => [...Object.values(P), ...Object.values(TH).map(t => t[1])],
  });
})();


// ===== Nhiệm vụ "Nhật Ký Nhà Ếch" (aoech) — vòng đời của ếch, đọc chữ chú thích trên hình, ghi quan sát vào bảng =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), { card, pic } = G.K3, N = G.NUM, st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  Object.assign(G.learn.SKILLS, { 'kh.vongdoi': 'Vòng đời của con vật', 'kh.ghichep': 'Ghi quan sát bằng hình, bảng' });
  // nhìn từ trên xuống nên đếm được chân
  const body = (legs, tail, frog) => {
    const f = frog ? '#6cc24a' : '#6b6f55', leg = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    return (tail ? `<path d="${tail === 2 ? 'M42 58Q46 74 52 84Q56 72 58 58Z' : 'M40 56Q38 74 52 80Q44 88 50 97Q66 86 58 74Q56 66 60 56Z'}" fill="${f}" ${st}/>` : '')
      + (legs >= 2 ? leg('M36 54L16 56L24 76') + leg('M64 54L84 56L76 76') : '') + (legs === 4 ? leg('M36 32L18 30L14 14') + leg('M64 32L82 30L86 14') : '')
      + `<ellipse cx="50" cy="40" rx="${frog ? 22 : 19}" ry="${frog ? 27 : 23}" fill="${f}" ${st}/>${frog ? '<ellipse cx="44" cy="46" rx="4" ry="5" fill="#4a9a30"/><ellipse cx="57" cy="52" rx="4" ry="5" fill="#4a9a30"/>' : ''}`
      + [39, 61].map(x => `<circle cx="${x}" cy="22" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${x}" cy="21" r="3" fill="${K}"/>`).join('');
  };
  const EGG = [[34, 38], [54, 32], [70, 46], [44, 54], [62, 62], [30, 60], [48, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#e4f6ff" stroke="${K}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="${K}"/>`).join('');
  const S = {
    trung: { t: 'trứng ếch', a: EGG, s: 'Đây là trứng ếch, tròn và trong suốt.' }, nong: { t: 'nòng nọc', a: body(0, 1), legs: 0, tail: true, s: 'Đây là nòng nọc, có đuôi và chưa có chân.' },
    hai: { t: 'nòng nọc hai chân', a: body(2, 1), legs: 2, tail: true, s: 'Nòng nọc này đã mọc hai chân sau.' }, con: { t: 'ếch con', a: body(4, 2, 1), legs: 4, tail: true, s: 'Ếch con có bốn chân và còn chút đuôi.' }, ech: { t: 'ếch lớn', a: body(4, 0, 1), legs: 4, tail: false, s: 'Ếch lớn có bốn chân và không còn đuôi.' },
  };
  const SEQ = ['trung', 'nong', 'hai', 'con', 'ech'];
  const PLANT = `<path d="M8 66H92V96H8Z" fill="#c98a5a" ${st}/><path d="M50 66V26" stroke="#3f9a3a" stroke-width="7" stroke-linecap="round"/><path d="M50 66V90M50 72L34 88M50 72L66 88" stroke="#fff3d6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 52Q30 52 24 38Q46 34 50 52ZM50 46Q70 46 78 32Q54 28 50 46Z" fill="#6cc24a" ${st}/>${[[50, 9], [60, 16], [56, 27], [44, 27], [40, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff9fc8" stroke="${K}" stroke-width="2.5"/>`).join('')}<circle cx="50" cy="19" r="6" fill="#ffd23f" stroke="${K}" stroke-width="2.5"/>`;
  const FISH = `<path d="M70 50L94 30V70Z" fill="#ff9a3d" ${st}/><path d="M40 28Q52 8 62 32Z" fill="#ffd23f" ${st}/><ellipse cx="42" cy="50" rx="34" ry="23" fill="#ffb347" ${st}/><circle cx="24" cy="44" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="24" cy="44" r="2.6" fill="${K}"/>`;
  // hình có chú thích: chữ -> điểm mũi tên chỉ vào, và phía đặt mũi tên
  const LAB = {
    nong: { a: S.nong.a, w: { 'đuôi': [58, 84, 1], 'mắt': [32, 22, -1] } }, ech: { a: S.ech.a, w: { 'chân': [22, 68, -1], 'mắt': [69, 21, 1] } },
    cay: { a: PLANT, w: { 'rễ': [66, 86, 1], 'lá': [24, 42, -1], 'hoa': [64, 16, 1] } }, ca: { a: FISH, w: { 'đuôi': [92, 50, 1], 'vây': [40, 20, -1], 'mắt': [18, 44, -1] } },
  };
  const WORDS = ['đuôi', 'mắt', 'chân', 'rễ', 'lá', 'hoa', 'vây'];
  const P = {
    seq: 'Ếch lớn lên thế nào? Con xếp tranh nhé.', seqWhy: 'Trứng nở ra nòng nọc. Nòng nọc mọc chân rồi thành ếch.', next: 'Sau tranh này là gì?', grow: 'Ếch lớn dần, chân mọc thêm, đuôi ngắn lại.', loop: 'Ếch lớn rồi thì đẻ gì xuống nước?', loopWhy: 'Ếch con không ra ngay từ bụng mẹ.', loopA: 'Ếch đẻ trứng. Rồi trứng lại nở ra nòng nọc.',
    lab: 'Mũi tên chỉ vào đâu? Con đọc rồi chọn chữ.', arrow: 'Con nhìn đầu mũi tên nhé.', log: 'Con nhìn hình rồi ghi vào bảng.', legs: 'Có mấy chân? Có đuôi không?', badLegs: 'Số chân chưa đúng. Con đếm lại từng chân nhé.', badTail: 'Con nhìn phía sau lưng xem có đuôi không.',
    sort: 'Cái này của nòng nọc hay của ếch lớn?', read: 'Con đọc bảng rồi tìm bạn ấy nhé.', q42: 'Bạn nào có bốn chân mà không có đuôi?', q20: 'Bạn nào có hai chân và có đuôi?', q00: 'Bạn nào chưa có chân?', row: 'Con xem số chân trước, rồi xem đuôi.', wrongPic: 'Nhật ký dán nhầm một tranh. Con tìm tranh đó nhé.', fine: 'Tranh này dán đúng rồi.', wrongA: 'Con cá không phải lúc nhỏ của ếch.', end: 'Nhật ký xong rồi! Con quan sát giỏi như nhà khoa học!',
  };
  const TR = [['duoi', 'Đuôi dài', 0, `<path d="M20 44Q34 24 50 44T84 44L88 62Q66 74 50 60T18 60Z" fill="#6b6f55" ${st}/>`, 'Nòng nọc có đuôi dài để bơi.'], ['nhay', 'Nhảy trên bờ', 1, `<path d="M8 84Q50-10 92 84" fill="none" stroke-dasharray="9 9" ${st}/><g transform="translate(26 6) scale(.48)">${S.ech.a}</g>`, 'Ếch lớn có chân khoẻ nên nhảy được.'], ['chan', 'Bốn chân', 1, `<text x="50" y="76" text-anchor="middle" font-size="76" font-weight="900" fill="${K}">4</text>`, 'Ếch lớn có bốn chân.'], ['nuoc', 'Chỉ ở dưới nước', 0, `<path d="M4 40Q16 28 28 40T52 40T76 40T98 40V94H4Z" fill="#7fd3ff" ${st}/><circle cx="40" cy="64" r="6" fill="#fff"/><circle cx="60" cy="74" r="4" fill="#fff"/>`, 'Nòng nọc chỉ sống dưới nước như cá.']];
  const cho = w => `Con chọn chữ ${w}.`, la = w => `Chữ này là ${w}.`, here = w => `${w[0].toUpperCase() + w.slice(1)} ở chỗ này.`, none = w => `Hình này không có ${w}.`;
  const CSS = X.CSS + `
.AE-note{background:#fffdf3;border:6px solid ${K};border-radius:28px;box-shadow:0 9px 0 ${K};padding:12px;display:flex;align-items:center;gap:30px}
.AE-note .p{width:330px;height:330px}.AE-note .p svg{width:100%;height:100%;overflow:visible}
.AE-f{display:grid;gap:26px}.AE-f>div{display:flex;gap:14px;align-items:center;font-size:40px;font-weight:900}
.AE-f span{width:92px}.AE-f button{width:100px;height:100px;border-radius:26px;border:5px solid ${K};background:#eaf7ff;font-size:46px;font-weight:900;color:${K};padding:0}
.AE-f button.w{width:157px;font-size:34px}.AE-f button.on{background:#ffd23f}
.AE-t{display:grid;gap:10px;width:600px}
.AE-r{height:88px;border-radius:22px;border:5px solid ${K};background:#fffdf3;display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:42px;font-weight:900}
.AE-r.h{height:54px;background:#c9f2e6;font-size:28px}.AE-r .p{width:80px;height:80px;margin:auto}.AE-r .p svg{width:100%;height:100%}
.AE-g{display:flex;gap:22px}.AE-g button{width:190px;height:220px;border-radius:28px;border:6px solid ${K};background:#fffdf3;padding:8px}.AE-g svg{width:100%;height:100%}
.q_aoech3 .K3-card.pic .K3-p{width:176px;height:176px}
.q_aoech3 .K3-card.AE-sm{width:182px;height:196px}.q_aoech3 .K3-card.AE-sm .K3-p{width:150px;height:150px}
.q_aoech3 .Q-item{font-size:32px;min-width:230px}
.q_aoech3 .K3-slot .K3-p{width:150px;height:150px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d6f3ff"/><path d="M0 250Q300 190 640 240T1280 220V800H0Z" fill="#b5e39a"/><ellipse cx="640" cy="640" rx="720" ry="260" fill="#7fcdee" stroke="${K}" stroke-width="5"/><g stroke="${K}" stroke-width="4"><path d="M110 470a60 26 0 1 0 60-26l-10 24z" fill="#6cc24a"/><path d="M1100 700a70 28 0 1 0 70-28l-12 26z" fill="#6cc24a"/><path d="M60 420V250M90 430V280" fill="none" stroke="#3f9a3a" stroke-width="7"/><rect x="50" y="230" width="20" height="60" rx="10" fill="#9a6238"/><rect x="80" y="256" width="20" height="56" rx="10" fill="#9a6238"/><path d="M1200 430V270" fill="none" stroke="#3f9a3a" stroke-width="7"/><rect x="1190" y="240" width="20" height="60" rx="10" fill="#9a6238"/></g></svg>`;
  const arrow = ([x, y, s], c = '#e2403a') => `<g class="AE-a"><path d="M${x + s * 34} ${y}H${x + s * 9}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x + s * 3} ${y}l${s * 11}-7v14z" fill="${c}"/></g>`;
  const cell = k => `<span class="p">${pic(S[k].a)}</span><span>${S[k].legs}</span><span>${S[k].tail ? '✔️' : '✖️'}</span>`;

  function rounds(c, lv) {
    const xep = ks => () => c.order({
      key: 'vong-doi-' + ks.length, label: `Xếp ${ks.length} tranh ếch lớn lên`, skill: 'kh.vongdoi', slots: ks.map((_, i) => String(i + 1)), slotSize: ks.length > 3 ? [180, 176] : [210, 190], items: ks.map((k, pos) => ({ k, pos, cls: 'pic' + (ks.length > 3 ? ' AE-sm' : ''), html: card(S[k].a) })),
      ask: () => c.say(P.seq), explain: o => c.say([S[o.k].s, P.seqWhy]), brief: () => c.say(P.seqWhy), placed: o => c.say(S[o.k].s), after: () => c.say(P.grow),
    });
    const sau = i => () => {
      const k = SEQ[i], ok = SEQ[i + 1], bad = any(SEQ.filter(x => x !== k && x !== ok), 2);
      return c.choice({ key: 'sau-' + k, label: `Sau ${S[k].t} là gì`, skill: 'kh.vongdoi', scene: G.el('div', 'AE-note', `<div class="p">${pic(S[k].a)}</div>`), options: [ok, ...bad].map(x => ({ x, ok: x === ok, cls: 'pic', html: card(S[x].a) })), ask: () => c.say([S[k].s, P.next]), explain: o => c.say([S[o.x].s, P.seqWhy]), brief: () => c.say(P.seqWhy), after: () => c.say(S[ok].s) });
    };
    const vong = () => c.choice({ key: 'de-trung', label: 'Ếch lớn đẻ gì', skill: 'kh.vongdoi', scene: G.el('div', 'AE-note', `<div class="p">${pic(S.ech.a)}</div>`), options: ['trung', 'nong', 'ech'].map(x => ({ x, ok: x === 'trung', cls: 'pic', html: card(S[x].a) })), ask: () => c.say(P.loop), explain: () => c.say(P.loopWhy), brief: () => c.say(P.loopA), after: () => c.say(P.loopA) });
    // chú thích: đọc chữ, chọn chữ cho mũi tên
    const nhan = (id, w, n) => () => {
      const d = LAB[id], box = G.el('div', 'AE-note'), show = (x, col) => { box.innerHTML = `<div class="p">${pic(d.a + arrow(d.w[x], col))}</div>`; }; show(w);
      const own = Object.keys(d.w).filter(x => x !== w), bads = [...G.shuffle(own), ...G.shuffle(WORDS.filter(x => x !== w && !d.w[x]))].slice(0, n - 1);
      return c.choice({
        key: 'nhan-' + id + '-' + WORDS.indexOf(w), label: `Chú thích: ${w}`, skill: 'kh.ghichep', scene: box, options: [w, ...bads].map(x => ({ x, ok: x === w, html: x })),
        ask: () => c.say(P.lab), explain: async o => { await c.say(cho(o.x)); if (d.w[o.x]) { show(o.x, '#3f8fff'); await c.say(here(o.x)); show(w); } else await c.say(none(o.x)); await c.say(P.arrow); }, brief: () => c.say(here(w)), after: () => c.say(la(w)),
      });
    };
    // ghi bảng quan sát
    const ghi = k => () => {
      let n = null, t = null, B = [], T = []; const box = G.el('div', 'AE-note', `<div class="p">${pic(S[k].a)}</div>`);
      const show = () => { B.forEach((b, i) => b.classList.toggle('on', n === i * 2)); T.forEach((b, i) => b.classList.toggle('on', t === !i)); };
      return c.make({
        key: 'ghi-' + k, label: `Ghi bảng: ${S[k].t}`, skill: 'kh.ghichep',
        build(host, api) {
          const f = G.el('div', 'AE-f'), r1 = G.el('div', '', '<span>Chân</span>'), r2 = G.el('div', '', '<span>Đuôi</span>');
          B = [0, 2, 4].map(v => api.on(G.el('button', '', String(v)), () => { n = v; show(); })); T = [true, false].map(v => api.on(G.el('button', 'w', v ? 'Có' : 'Không'), () => { t = v; show(); }));
          r1.append(...B); r2.append(...T); f.append(r1, r2); box.append(f); host.append(box);
        },
        ready: () => n !== null && t !== null, check: () => n !== S[k].legs ? 'badLegs' : t !== S[k].tail ? 'badTail' : true, reset() { n = t = null; show(); }, wrong() { n = S[k].legs === 2 ? 4 : 2; t = S[k].tail; show(); },
        async solve(fast) { n = S[k].legs; show(); if (!fast) await c.nap(600); t = S[k].tail; show(); },
        ask: () => c.say([P.log, P.legs]), explain: r => c.lit(box.firstChild, P[r]), after: () => c.say(S[k].s),
      });
    };
    const phan = () => c.sort({
      key: 'cua-ai', label: 'Của nòng nọc hay của ếch', skill: 'kh.vongdoi', bins: [{ id: 0, html: `<span class="K3-p">${pic(S.nong.a)}</span>Nòng nọc` }, { id: 1, html: `<span class="K3-p">${pic(S.ech.a)}</span>Ếch lớn` }],
      items: TR.map(t => ({ bin: t[2], s: t[4], html: card(t[3], t[1]) })), ask: () => c.say(P.sort), explain: (it, b, api) => c.lit(api.el, it.s),
    });
    const bang = (q, ok) => () => {
      const ks = ['nong', 'hai', 'ech'], box = G.el('div', 'AE-t', `<div class="AE-r h"><span>🔍</span><span>Chân</span><span>Đuôi</span></div>` + ks.map(k => `<div class="AE-r" data-k="${k}">${cell(k)}</div>`).join(''));
      return c.choice({ key: 'bang-' + ok, label: `Đọc bảng: tìm ${S[ok].t}`, skill: 'kh.ghichep', scene: box, options: ks.map(k => ({ k, ok: k === ok, cls: 'pic', html: card(S[k].a) })), ask: () => c.say([P.read, P[q]]), explain: async o => { await c.lit(box.querySelector(`[data-k="${o.k}"]`), S[o.k].s); await c.say(P.row); }, brief: () => c.lit(box.querySelector(`[data-k="${ok}"]`), S[ok].s), after: () => c.say(S[ok].s) });
    };
    const nham = () => {
      const box = G.el('div', 'AE-g'), T = [['trung', S.trung.a], ['nong', S.nong.a], ['ca', FISH], ['ech', S.ech.a]].map(([k, a]) => ({ ok: k === 'ca', el: G.el('button', '', pic(a)) })), mix = () => G.shuffle(T).forEach(t => box.append(t.el)); mix();
      return c.tap({ key: 'dan-nham', label: 'Tìm tranh dán nhầm trong nhật ký ếch', skill: 'kh.vongdoi', scene: box, targets: T, reshuffle: mix, ask: () => c.say(P.wrongPic), explain: t => c.lit(t.el, P.fine), after: () => c.say(P.wrongA) });
    };
    const labs = Object.keys(LAB).flatMap(id => Object.keys(LAB[id].w).map(w => [id, w])), pick = n => { const o = []; for (const x of G.shuffle(labs)) if (!o.some(y => y[0] === x[0] || y[1] === x[1]) && o.length < n) o.push(x); return o; };
    if (lv === 1) { const [a, b] = pick(2); return [xep(['trung', 'nong', 'ech']), ghi('nong'), nhan(...a, 2), sau(0), nhan(...b, 2)]; }
    if (lv === 2) { const [a, b] = pick(2); return [xep(['trung', 'nong', 'hai', 'ech']), nhan(...a, 3), ghi(any(['hai', 'ech'], 1)[0]), phan, nhan(...b, 3), sau(any([1, 2], 1)[0])]; }
    const [a] = pick(1), q = any([['q42', 'ech'], ['q20', 'hai'], ['q00', 'nong']], 2);
    return [bang(...q[0]), ghi('con'), nham, nhan(...a, 3), vong, bang(...q[1])];
  }

  G.Q.add({
    id: 'aoech', fresh: true, area: 'kh', skill: 'kh.vongdoi', trains: ['kh.dongvat', 'kh.ghichep', 'tv.cau'],
    title: 'Nhật Ký Nhà Ếch', icon: '🐸', who: '🐸',
    story: h => `${h} ơi, nhật ký của mình bị gió thổi bay mất chữ rồi!`,
    goals: ['Mình xem ếch lớn lên thế nào nhé.', 'Mình đọc chú thích và ghi vào bảng nhé.', 'Thử thách khó đây! Mình đọc bảng và tìm chỗ sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(S).map(s => s.s), ...TR.map(t => t[4]), ...WORDS.flatMap(w => [cho(w), la(w), here(w), none(w)])],
  });
})();


// ===== Nhiệm vụ "Mèo Thủ Thư" (bangchu) — xếp sách theo thứ tự 29 chữ cái tiếng Việt: chữ trước, chữ sau, chữ lạc, chữ đầu của tên, họ hàng a ă â =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], rnd = n => Math.floor(Math.random() * n);
  G.learn.SKILLS['tv.bangchu'] = 'Bảng chữ cái tiếng Việt: thứ tự, âm đầu';
  const ABC = [...'aăâbcdđeêghiklmnoôơpqrstuưvxy'], at = x => ABC.indexOf(x), GUEST = ['f', 'j', 'w', 'z'];
  const NAME = { 'ă': 'á', 'â': 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', g: 'gờ', h: 'hờ', i: 'i ngắn', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', p: 'pờ', q: 'quờ', r: 'rờ', s: 'sờ', t: 'tờ', v: 'vờ', x: 'xờ', y: 'i dài' };
  const nm = x => `Chữ ${NAME[x] || x}.`, wd = w => `Từ này là ${w}.`;
  const ASC = { 'ă': 'aw', 'â': 'aa', 'đ': 'dd', 'ê': 'ee', 'ô': 'oo', 'ơ': 'ow', 'ư': 'uw' }, id = l => [].concat(l).map(x => ASC[x] || x).join('-');
  // từ: [hình, là con vật?]; chữ đầu là chữ đầu của từ
  const W = { 'bò': ['🐮', 1], 'cá': ['🐟', 1], 'cua': ['🦀', 1], 'dê': ['🐐', 1], 'ếch': ['🐸', 1], 'gà': ['🐔', 1], 'hổ': ['🐯', 1], 'mèo': ['🐱', 1], 'ong': ['🐝', 1], 'tôm': ['🦐', 1], 'voi': ['🐘', 1], 'vịt': ['🦆', 1], 'bóng': ['⚽'], 'mũ': ['🧢'], 'lá': ['🍁'], 'lê': ['🍐'], 'hoa': ['🌸'], 'đèn': ['💡'], 'táo': ['🍎'], 'nấm': ['🍄'] };
  const ini = w => w[0].normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
  const HEAR = ['b', 'm', 'c', 'l', 'h', 'v', 'đ', 't', 'g', 'n'], MIX = { m: 'n', n: 'ml', l: 'n', b: 'v', v: 'b', 'đ': 't', t: 'đ', c: 'g', g: 'c' };   // không đặt cạnh nhau khi hỏi bằng tai
  const HO = { a: ['ă', 'â'], o: ['ô', 'ơ'], e: ['ê'], u: ['ư'], d: ['đ'] };

  const P = {
    xep: 'Con xếp sách theo thứ tự bảng chữ nhé.', am: 'Từ này bắt đầu bằng chữ nào?', beg: 'Từ này bắt đầu bằng:', sot: 'Kệ sách thiếu một chữ. Đó là chữ nào?',
    sau: 'Chữ nào đứng ngay sau chữ này?', truoc: 'Chữ nào đứng ngay trước chữ này?', chose: 'Con chọn:', sing: 'Mình cùng đọc bảng chữ nhé.', need: 'Chỗ này cần:',
    lac: 'Một quyển sách đi lạc vào đây. Con tìm giúp nhé.', stay: 'Quyển này đứng đúng chỗ rồi.', far: 'Quyển này đi lạc từ xa tới.',
    la: 'Hai chữ nào không có trong bảng chữ tiếng Việt?', guest: 'Đúng rồi, đây là chữ của tiếng Anh.', has: 'Chữ này có trong bảng chữ tiếng Việt.',
    ho: 'Con đưa mỗi chữ về với họ hàng nhé.', root: 'Con che dấu phụ đi thì thấy:', near: 'Chữ họ hàng nhìn rất giống nhau.',
    doi: 'Hai quyển sách đứng nhầm chỗ. Con đổi lại nhé.', doi2: 'Con chạm quyển này, rồi chạm quyển kia.',
    thieu: 'Kệ sách thiếu hai chữ. Con tìm và đặt vào nhé.',
    vat: 'Con xếp các con vật theo chữ đầu của tên.', red: 'Con nhìn chữ màu đỏ nhé.', first: 'Chữ này đứng trước nhất.',
    chen: 'Sách mới này đặt vào chỗ nào?', right: 'Sách mới phải đứng sau chữ này.', left: 'Sách mới phải đứng trước chữ này.',
    nguoc: 'Bảng chữ đang đi ngược. Tiếp theo là chữ nào?', back: 'Đi ngược thì mình tìm chữ đứng trước.',
    end: 'Kệ sách ngăn nắp rồi! Con thuộc bảng chữ giỏi quá!',
  };

  const COL = ['#ff9f9f', '#ffd166', '#9be08a', '#8fd0ff', '#d3b2ff', '#ffb978'];
  const book = (x, cls = '') => `<span class="BA-b ${cls}" style="background:${COL[(at(x) + 6 + (at(x) < 0 ? GUEST.indexOf(x) : 0)) % 6]}"><b>${x}</b></span>`, hole = '<span class="BA-b no"><b>?</b></span>';
  const red = w => `<span class="BA-w"><u>${w[0]}</u>${w.slice(1)}</span>`, pet = w => `<span class="K3-p">${pic(W[w][0])}</span>${red(w)}`;

  const CSS = `
.BA-tb{display:grid;grid-template-columns:repeat(15,46px);gap:4px;padding:8px 10px;border-radius:20px;background:#fffaf0;border:5px solid ${K};transition:opacity .3s}
.BA-tb.off{opacity:0}.BA-tb i{font:900 32px/42px "Nunito",Arial,sans-serif;height:44px;text-align:center;border-radius:10px;color:${K};transition:background .2s,transform .2s}
.BA-tb i.seg{background:#fff1a8}.BA-tb i.now{background:#ff8f3f;color:#fff;transform:scale(1.25)}
.BA-sh{display:flex;gap:10px;align-items:flex-end;justify-content:center;padding:18px 26px 0;border-bottom:24px solid #a8682f;border-radius:0 0 14px 14px;box-shadow:0 6px 0 ${K};min-height:190px}
.BA-b{display:flex;align-items:center;justify-content:center;width:104px;height:164px;border:5px solid ${K};border-radius:14px 14px 6px 6px;position:relative;color:${K};box-sizing:border-box}
.BA-b b{font:900 74px/90px "Nunito",Arial,sans-serif}.BA-b:before,.BA-b:after{content:"";position:absolute;left:0;right:0;height:8px;background:rgba(255,255,255,.75);top:14px}.BA-b:after{top:auto;bottom:14px}
.BA-b.no{background:rgba(255,255,255,.75);border-style:dashed}.BA-b.no:before,.BA-b.no:after{display:none}
.BA-t{background:none;border:0;padding:0;display:flex;transition:transform .25s;border-radius:16px}.BA-t.up{transform:translateY(-26px)}.BA-t.over .BA-b{background:#fff1a8}.BA-t.used{visibility:hidden}
.BA-t.in,.BA-sh.hop>*{animation:BA-hop .5s ease-out}.BA-sh.hop>*:nth-child(2){animation-delay:.1s}.BA-sh.hop>*:nth-child(3){animation-delay:.2s}.BA-sh.hop>*:nth-child(4){animation-delay:.3s}.BA-sh.hop>*:nth-child(5){animation-delay:.4s}
@keyframes BA-hop{0%{transform:translateY(-50px)}60%{transform:translateY(8px)}100%{transform:none}}
.BA-tray{display:flex;gap:22px;justify-content:center;min-height:164px}.BA-gr{display:grid;grid-template-columns:repeat(4,150px);gap:22px;justify-items:center}
.BA-pic{gap:34px;padding:14px 44px}.BA-pic .K3-p{width:210px;height:210px}.BA-pic .BA-w{font-size:100px}
.BA-w u{text-decoration:none;color:#e0262f}
.BA-pet{display:flex;flex-direction:column;align-items:center;justify-content:center;width:130px;height:172px;border:5px solid ${K};border-radius:14px 14px 6px 6px;background:#fffaf0;font-size:40px;font-weight:900;line-height:46px}.BA-pet .K3-p{width:96px;height:96px}
.BA-sh.pets{gap:6px;padding:18px 12px 0;margin-bottom:34px}
.BA-pet.new{background:#fff1a8;animation:K3-swap .5s}
.BA-gap{width:78px;height:172px;border:5px dashed #8d80ab;border-radius:16px;background:rgba(255,255,255,.6);font-size:44px;font-weight:900;color:#6b5d8c;padding:0;display:flex;align-items:center;justify-content:center}.BA-gap.done{width:130px;border:0;background:none}
.q_bangchu3 .Q-stack{gap:20px}.q_bangchu3 .K3-card.bk{min-width:0;width:170px;height:196px}
.q_bangchu3 .K3-cards.wide .K3-card.bk{width:142px;padding:0;height:184px}
.q_bangchu3 .K3-card.pet{width:180px;min-width:0;padding:0;height:196px}.q_bangchu3 .pet .K3-p{width:116px;height:116px}
.q_bangchu3 .K3-slot .K3-p{width:100px;height:100px}.q_bangchu3 .K3-slot i{flex-direction:column;line-height:1.2;font-size:38px}
.q_bangchu3 .Q-item{height:190px;min-width:150px;background:none;border:0;box-shadow:none}.q_bangchu3 .Q-bin .BA-b{width:90px;height:140px}
`;
  const shelfBg = (x, y, w, s) => { let o = '', p = x + 10, k = s; while (p < x + w - 30) { const bw = 20 + (k * 7) % 18, h = 62 + (k * 13) % 34; o += `<rect x="${p}" y="${y - h}" width="${bw}" height="${h}" rx="3" fill="${COL[k % 6]}" opacity=".75"/>`; p += bw + 3 + (k % 5 === 0 ? 26 : 0); k++; } return o + `<rect x="${x}" y="${y}" width="${w}" height="16" fill="#b98350"/>`; };
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9c7"/><rect width="1280" height="800" fill="#8ec7b8" opacity=".45"/>${[180, 320, 460].map((y, i) => shelfBg(0, y, 215, i * 5 + 1) + (y > 300 ? shelfBg(1090, y, 190, i * 4 + 3) : '')).join('')}
<rect y="640" width="1280" height="160" fill="#d9a066"/><path d="M0 640H1280M0 700H1280M0 756H1280" stroke="#b98350" stroke-width="5"/><ellipse cx="660" cy="716" rx="460" ry="62" fill="#f28f79" opacity=".55"/>
<g transform="translate(1180 640)" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M-52 60Q-60 -30 0 -30Q60 -30 52 60z" fill="#f6a03c"/><path d="M-44 -62L-40 -112L-14 -92H14L40 -112L44 -62Q44 -16 0 -16Q-44 -16 -44 -62z" fill="#f6a03c"/><circle cx="-18" cy="-60" r="14" fill="#fff"/><circle cx="18" cy="-60" r="14" fill="#fff"/><path d="M-4 -60H4" fill="none"/><path d="M-10 -38Q0 -28 10 -38" fill="none"/><rect x="-36" y="4" width="72" height="46" rx="6" fill="#8fd0ff"/><path d="M0 4V50" fill="none"/></g></svg>`;

  // đoạn n chữ liền nhau
  const seg = (n, s = rnd(ABC.length - n + 1)) => ABC.slice(s, s + n), segs = (n, k) => { const r = []; while (r.length < k) { const s = rnd(ABC.length - n + 1); if (r.every(x => Math.abs(x - s) >= n)) r.push(s); } return r.map(s => seg(n, s)); };
  const opt3 = (ok, bad) => [ok, ...bad].map(x => ({ x, ok: x === ok, cls: 'bk', html: book(x) }));
  // ---- sinh dữ liệu (tách riêng để máy thử)
  const GEN = {
    sot() { const s = seg(3), bad = any(ABC.filter(x => Math.abs(at(x) - at(s[1])) > 3), 2); return { s, ok: s[1], bad }; },
    am(L) { const w = one(Object.keys(W).filter(w => HEAR.includes(ini(w)) && !L.includes(ini(w)))), k = ini(w); L.push(k); return { w, ok: k, bad: any(HEAR.filter(x => x !== k && !(MIX[k] || '').includes(x)), 2) }; },
    ke(d) { const i = 2 + rnd(ABC.length - 4), ok = ABC[i + d]; return { x: ABC[i], ok, bad: [ABC[i - d], ABC[i + 2 * d]] }; },
    lac() { const s = seg(4), m = one(ABC.filter(x => at(x) < at(s[0]) - 4 || at(x) > at(s[3]) + 4)); return { s, m }; },
    la: () => ({ bad: any(GUEST, 2), ok: any(ABC, 6) }),
    doi(n = 5) { const s = seg(n), i = rnd(n - 1), j = i + 1 + rnd(n - 1 - i), h = [...s]; [h[i], h[j]] = [h[j], h[i]]; return { s, h }; },
    thieu() { const s = seg(5), g = any([1, 2, 3], 2).sort(), out = ABC.filter(x => !s.includes(x)).sort((a, b) => Math.min(...s.map(y => Math.abs(at(y) - at(a)))) - Math.min(...s.map(y => Math.abs(at(y) - at(b))))); return { s, g, tray: [...g.map(i => s[i]), ...out.slice(0, 2)] }; },
    vat(n) { const by = {}; G.shuffle(Object.keys(W).filter(w => W[w][1])).forEach(w => { by[ini(w)] = w; }); return any(Object.values(by), n).sort((a, b) => at(ini(a)) - at(ini(b))); },
    nguoc() { const s = seg(4), out = [ABC[at(s[3]) + 1], ...any(ABC.filter(x => at(x) < at(s[0]) - 1 || at(x) > at(s[3]) + 2), 2)].filter(Boolean).slice(0, 2); return { s, ok: s[0], bad: out }; },
  };
  G.bangchuGen = { GEN, ABC, GUEST, W, ini };

  function rounds(c, lv) {
    // bảng chữ 29 ô: mức 1 luôn hiện, mức 2 và 3 chỉ hiện khi con cần giúp
    const table = on => { const e = G.el('div', 'BA-tb' + (on ? '' : ' off'), ABC.map(x => `<i>${x}</i>`).join('')); return e; };
    const start = () => { const tb = table(lv === 1), show = l => { tb.classList.remove('off'); [...tb.children].forEach((e, i) => { e.className = l.includes(ABC[i]) ? 'seg' : ''; }); };
      return { tb, show, async read(l, first = P.sing) { show(l); if (first) await c.say(first); for (const x of l) { const e = tb.children[at(x)]; e.classList.add('now'); await c.say(nm(x)); e.classList.remove('now'); } } }; };
    const stack = (...e) => { const h = G.el('div', 'Q-stack'); h.append(...e); return h; }, shelf = html => G.el('div', 'BA-sh', html);
    const hop = async s => { c.retrigger(s, 'hop'); await c.nap(800); };
    const by = l => [...l].sort((a, b) => at(a) - at(b));

    const xep = s => () => {
      const T = start();
      return c.order({
        key: 'xep-' + id(s), label: 'Xếp thứ tự: ' + s.join(' '), scene: T.tb, slots: s.map(() => ''), slotSize: [112, 172], items: s.map((x, pos) => ({ x, pos, cls: 'bk', html: book(x) })),
        ask: () => c.say(P.xep), placed: o => c.say(nm(o.x)), explain: () => T.read(s), brief: (o, k) => T.read([s[k]], P.need),
      });
    };
    const am = L => () => {
      const q = GEN.am(L), box = G.el('div', 'K3-panel BA-pic', card(W[q.w][0])), show = () => { if (!box.querySelector('.BA-w')) box.insertAdjacentHTML('beforeend', red(q.w)); };
      return c.choice({
        key: 'am-' + id(q.ok), label: `Chữ đầu của từ ${q.w}`, scene: box, options: opt3(q.ok, q.bad),
        ask: () => c.say([wd(q.w), P.am]), explain: async o => { await c.say([P.chose, nm(o.x)]); show(); await c.lit(box, [wd(q.w), P.beg, nm(q.ok)]); }, brief: () => c.say([P.beg, nm(q.ok)]), after: async () => { show(); await c.say([P.beg, nm(q.ok)]); },
      });
    };
    // kệ có một chỗ trống, chọn sách đặt vào
    const trong = (key, label, q, cells, ask, line, tip) => {
      const T = start(), sh = shelf(cells.map(x => x ? book(x) : hole).join(''));
      return c.choice({
        key, label, scene: stack(T.tb, sh), options: opt3(q.ok, q.bad), ask,
        explain: async o => { await c.say([P.chose, nm(o.x)]); if (tip) await c.say(tip); await T.read(line); }, brief: () => T.read([q.ok], P.need),
        after: async () => { sh.querySelector('.no').outerHTML = book(q.ok); await hop(sh); await c.say(nm(q.ok)); },
      });
    };
    const sot = () => { const q = GEN.sot(); return trong('sot-' + id(q.ok), 'Chữ còn thiếu: ' + q.s.join(' ').replace(q.ok, '…'), q, [q.s[0], null, q.s[2]], () => c.say(P.sot), q.s); };
    const ke = d => () => { const q = GEN.ke(d); return trong(`${d > 0 ? 'sau' : 'truoc'}-${id(q.x)}`, `Chữ đứng ngay ${d > 0 ? 'sau' : 'trước'} chữ ${q.x}`, q, d > 0 ? [q.x, null] : [null, q.x], () => c.say([nm(q.x), d > 0 ? P.sau : P.truoc]), by([q.x, q.ok])); };
    const nguoc = () => { const q = GEN.nguoc(), s = [...q.s].reverse(); return trong('nguoc-' + id(q.ok), `Đọc ngược: ${s.slice(0, 3).join(' ')} …`, q, [s[0], s[1], s[2], null], () => c.say(P.nguoc), q.s, P.back); };

    const lac = () => {
      const q = GEN.lac(), T = start(), sh = shelf(''), tg = x => ({ x, ok: x === q.m, el: G.el('button', 'BA-t', book(x)) }), S = q.s.map(tg), M = tg(q.m); let p = 0;
      const put = () => { p = one([1, 2, 3].filter(x => x !== p)); S.forEach(t => sh.append(t.el)); sh.insertBefore(M.el, S[p].el); }; put();
      return c.tap({
        key: 'lac-' + id(q.s), label: `Chữ đi lạc giữa ${q.s.join(' ')}`, scene: stack(T.tb, sh), targets: [...S, M], reshuffle: put,
        ask: () => c.say(P.lac), explain: async t => { await c.lit(t.el, [nm(t.x), P.stay]); await T.read(q.s); }, brief: () => T.read([q.m], P.far), found: () => c.say([nm(q.m), P.far]), after: async () => { M.el.remove(); await hop(sh); },
      });
    };
    const la = () => {
      const q = GEN.la(), T = start(), g = G.el('div', 'BA-gr'), A = [...q.bad, ...q.ok].map(x => ({ x, ok: q.bad.includes(x), el: G.el('button', 'BA-t', book(x)) })), put = () => G.shuffle([...A]).forEach(t => g.append(t.el)); put();
      return c.tap({
        key: 'la-' + [...q.bad].sort().join('-'), label: `Chữ không có trong bảng chữ tiếng Việt: ${q.bad.join(', ')}`, scene: stack(T.tb, g), targets: A, reshuffle: put,
        ask: () => c.say(P.la), explain: async t => { await T.read([t.x], P.chose); await c.say(P.has); }, found: () => c.say(P.guest),
      });
    };
    const ho = () => {
      const B = ['a', 'o', one(['e', 'u', 'd'])];
      return c.sort({
        key: 'ho-' + B.join('-'), label: 'Chữ họ hàng: ' + B.map(b => b + ' ' + HO[b].join(' ')).join(', '), bins: B.map(b => ({ id: b, html: book(b) })), items: B.flatMap(b => HO[b].map(x => ({ x, bin: b, html: book(x) }))),
        ask: () => c.say(P.ho), show: it => c.say(nm(it.x)), explain: async (it, b, api) => { await c.lit(api.el, [nm(it.x), P.root]); await c.lit(api.bins.find(e => e._o.id === it.bin), nm(it.bin)); }, after: () => c.say(P.near),
      });
    };

    // đổi chỗ hai quyển
    const doi = () => {
      const q = GEN.doi(), T = start(), sh = shelf(''); let S = [...q.h], up = -1, A;
      const els = () => [...sh.children], swap = (i, j) => { [S[i], S[j]] = [S[j], S[i]]; up = -1; paint(i, j); };
      const paint = (...hot) => { sh.innerHTML = ''; S.forEach((x, i) => { const e = G.el('button', 'BA-t' + (hot.includes(i) ? ' in' : ''), book(x)); sh.append(e); A.drag(e, { targets: () => els().filter(o => o !== e), drop: t => { if (t) swap(i, els().indexOf(t)); }, tap: () => { if (up < 0) { up = i; e.classList.add('up'); } else if (up === i) { up = -1; e.classList.remove('up'); } else swap(up, i); } }); }); };
      const bad = () => S.findIndex((x, i) => x !== q.s[i]);
      return c.make({
        key: 'doi-' + id(q.s), label: `Sửa kệ sách: ${q.h.join(' ')}`,
        build(h, api) { A = api; h.append(T.tb, sh); paint(); }, ready: () => S.join() !== q.h.join(), check: () => bad() < 0 || { i: bad() }, reset() { S = [...q.h]; up = -1; paint(); },
        wrong() { S = [...q.h]; const i = q.s.findIndex((x, k) => x === q.h[k]); swap(i, (i + 1) % 5); },
        async solve(fast) { while (bad() >= 0) { const i = bad(); swap(i, S.indexOf(q.s[i])); if (!fast) await c.nap(700); } },
        ask: async r => { await c.say(P.doi); if (!r) await c.say(P.doi2); }, explain: () => T.read(q.s), brief: r => T.read([q.s[r.i]], P.need), after: () => hop(sh),
      });
    };
    // đặt hai quyển còn thiếu
    const thieu = () => {
      const q = GEN.thieu(), T = start(), sh = shelf(''), tray = G.el('div', 'BA-tray'); let S, A, Y;
      const zero = () => { S = q.s.map((x, i) => q.g.includes(i) ? null : x); }, gaps = () => [...sh.querySelectorAll('.gp')];
      const put = (x, g) => { const i = g == null ? q.g.find(k => !S[k]) : g; if (i == null) return; S[i] = x; paint(i); };
      const paint = hot => {
        sh.innerHTML = ''; S.forEach((x, i) => { const free = q.g.includes(i), e = G.el(free ? 'button' : 'span', 'BA-t' + (free ? ' gp' : '') + (hot === i ? ' in' : ''), x ? book(x) : hole); e._i = i; sh.append(e); if (free && x) A.on(e, () => { S[i] = null; paint(); }); });
        Y.forEach(t => t.el.classList.toggle('used', S.includes(t.x)));
      };
      zero();
      return c.make({
        key: 'thieu-' + id(q.s), label: `Điền hai chữ thiếu: ${S.map(x => x || '…').join(' ')}`,
        build(h, api) { A = api; Y = G.shuffle(q.tray).map(x => { const el = G.el('button', 'BA-t', book(x)); tray.append(el); api.drag(el, { targets: gaps, can: () => !S.includes(x), drop: t => { if (t) put(x, t._i); }, tap: () => put(x) }); return { x, el }; }); h.append(T.tb, sh, tray); paint(); },
        ready: () => !S.includes(null), check: () => { const i = S.findIndex((x, k) => x !== q.s[k]); return i < 0 || { i }; }, reset() { zero(); paint(); }, wrong() { zero(); S[q.g[0]] = q.tray[2]; S[q.g[1]] = q.tray[3]; paint(); },
        async solve(fast) { zero(); paint(); for (const i of q.g) { put(q.s[i], i); if (!fast) await c.say(nm(q.s[i])); } },
        ask: () => c.say(P.thieu), explain: () => T.read(q.s), brief: r => T.read([q.s[r.i]], P.need), after: () => hop(sh),
      });
    };
    const vat = () => {
      const l = GEN.vat(4), T = start();
      return c.order({
        key: 'vat-' + id(l.map(ini)), label: 'Xếp theo chữ đầu: ' + l.join(', '), scene: T.tb, slots: l.map(() => ''), slotSize: [142, 168], items: l.map((w, pos) => ({ w, pos, cls: 'pet', html: pet(w) })),
        ask: () => c.say(P.vat), placed: o => c.say(wd(o.w)), explain: async (o, k) => { await T.read(l.slice(k).map(ini), P.red); await T.read([ini(l[k])], null); await c.say(P.first); }, brief: (o, k) => T.read([ini(l[k])], P.need),
      });
    };
    // chèn sách mới vào kệ con vật
    const chen = () => {
      const l = GEN.vat(4), k = rnd(4), w = l[k], rest = l.filter(x => x !== w), T = start(), sh = G.el('div', 'BA-sh pets'), fresh = G.el('div', 'BA-pet new', pet(w)), tg = [];
      for (let i = 0; i < 4; i++) { const el = G.el('button', 'BA-gap', '⬇'); tg.push({ i, ok: i === k, el }); sh.append(el); if (rest[i]) sh.append(G.el('div', 'BA-pet', pet(rest[i]))); }
      const why = async () => { await T.read([ini(w)], P.beg); if (k > 0) await T.read([ini(rest[k - 1])], P.right); if (k < 3) await T.read([ini(rest[k])], P.left); T.show(l.map(ini)); };
      return c.tap({
        key: 'chen-' + id(l.map(ini)) + '-' + id(ini(w)), label: `Đặt ${w} vào kệ: ${rest.join(', ')}`, scene: stack(T.tb, fresh, sh), targets: tg,
        ask: () => c.say([wd(w), P.chen]), explain: async () => { await c.say(P.red); await why(); }, brief: why, found: async t => { t.el.innerHTML = fresh.outerHTML; t.el.classList.add('done'); fresh.style.visibility = 'hidden'; await c.nap(500); }, after: () => hop(sh),
      });
    };

    if (lv === 1) { const [a, b] = segs(3, 2), L = []; return [xep(a), am(L), sot, am(L), xep(b)]; }
    if (lv === 2) return [xep(seg(4)), ke(1), la, ho, ke(-1), lac];
    return [doi, vat, thieu, chen, nguoc, chen];
  }

  G.Q.add({
    id: 'bangchu', fresh: true, area: 'tv', skill: 'tv.bangchu', trains: ['tv.chu'],
    title: 'Mèo Thủ Thư', icon: '📚', who: '🐱',
    story: h => `${h} ơi, sách chữ cái rơi hết xuống sàn rồi! Giúp mèo với!`,
    goals: ['Mình xếp sách theo thứ tự bảng chữ nhé.', 'Mình tìm chữ đứng trước, đứng sau và chữ đi lạc nhé.', 'Thử thách khó đây! Mình sửa kệ sách xếp sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ABC.map(nm), ...Object.keys(W).map(wd)],
  });
})();


// ===== Nhiệm vụ "Bảng Chiến Lợi Phẩm" (bieudo) — dựng, đọc, sửa biểu đồ cột; vòng Venn tròn / kim loại =====
(function () {
  const { card } = G.K3, K = '#2b2140', N = G.NUM, R = a => G.shuffle([...a])[0];
  const A = { ca: ['🐟', '#9fdcff', 'cá', 'Cá'], cua: ['🦀', '#ffb3b8', 'cua', 'Cua'], ech: ['🐸', '#b9ef9c', 'ếch', 'Ếch'], oc: ['🐌', '#ffe08a', 'ốc', 'Ốc'] }, KS = Object.keys(A);
  const con = k => `con ${A[k][2]}.`, home = k => `${A[k][3]} thì về cột ${A[k][2]}.`, howQ = k => `Có mấy con ${A[k][2]}?`;
  const moreQ = (a, b) => `${A[a][3]} nhiều hơn ${A[b][2]} mấy con?`, lessQ = (a, b) => `${A[b][3]} ít hơn ${A[a][2]} mấy con?`;
  const PAIRS = [['cua', 'ca'], ['ech', 'oc'], ['ca', 'oc'], ['ech', 'cua']];
  // manh mối: [con, hơn cá mấy, câu]
  const CLUES = [['cua', 1, 'Cua nhiều hơn cá một con.'], ['cua', 2, 'Cua nhiều hơn cá hai con.'], ['oc', -1, 'Ốc ít hơn cá một con.'], ['oc', -2, 'Ốc ít hơn cá hai con.'], ['ech', 0, 'Ếch nhiều bằng cá.']];
  const P = {
    build: 'Con xếp từng con vào đúng cột nhé.', how: 'Con kéo nó, hoặc chạm nó rồi chạm vào cột.', left: 'Trong lưới vẫn còn. Mình xếp hết nhé.', lost: 'Con này đứng nhầm cột rồi.', built: 'Mỗi loài một cột. Nhìn là biết ngay!',
    most: 'Con nào nhiều nhất? Con chạm vào cột đó nhé.', least: 'Con nào ít nhất? Con chạm vào cột đó nhé.', col: 'Cột này có', con: 'con.', none: 'Cột này chưa có con nào.', higher: 'Nhưng có cột khác cao hơn.', lower: 'Nhưng có cột khác thấp hơn.', mostA: 'Cột cao nhất là nhiều nhất.', leastA: 'Cột thấp nhất là ít nhất.',
    chose: 'Con chọn', floor: 'Mình đếm từng ô, từ dưới lên nhé.', board: 'Trên bảng có', net: 'Trong lưới có',
    count: 'Con đếm các con trong lưới, rồi chạm vào cột để xếp lên nhé.', minus: 'Muốn bớt một con thì chạm nút trừ.', noFit: 'Cột này chưa khớp với lưới.', fit: 'Mọi cột đều khớp với lưới.',
    has: 'Con tìm cột có đúng', pair: 'Mình ghép từng đôi, một đổi một.', extra: 'Phần không có đôi là phần nhiều hơn.', whole: 'Đó là cả một cột. Mình chỉ lấy phần thừa thôi.', know: 'Con biết vì phần thừa có',
    all: 'Cả bảng có tất cả mấy con?', few: 'Số này còn ít. Mình phải đếm đủ mọi cột.', many: 'Số này nhiều quá. Mỗi ô chỉ đếm một lần thôi.', whole2: 'Cả bảng có',
    bad: 'Có một cột bị xếp sai. Con đếm lại rồi chạm vào cột sai nhé.', okCol: 'Cột này khớp rồi, không sai đâu.', badA: 'Đúng là cột này sai rồi.', match: 'Bảng nào khớp với lưới?', look: 'Con nhìn cột đang sáng nhé.',
    hid: 'Cột bị che có mấy con?', others: 'Các cột kia có', then: 'Vậy cả bảng có', notTot: 'Chưa khớp với cả bảng.', on: 'Mình đếm tiếp nhé.',
    riddle: 'Con nghe manh mối, rồi xếp các cột nhé.', start: 'Mình xếp bằng cá trước, rồi thêm hoặc bớt nhé.',
    venn: 'Đồ tròn vào vòng đỏ. Đồ kim loại vào vòng xanh.', mid: 'Món vừa tròn, vừa bằng kim loại thì vào phần giữa.', vleft: 'Vẫn còn món chưa xếp.', vend: 'Phần giữa thuộc về cả hai vòng.',
    verr: 'Một món đang nằm sai chỗ. Con tìm món đó nhé.', vok: 'Nó nằm đúng chỗ rồi.', move: 'Vì vậy mình chuyển nó sang đây.',
    end: 'Bảng đẹp quá! Giờ cú thả các bạn về hồ nhé. Cảm ơn con!',
  };
  const ln = d => `<g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  // món đồ cho hai vòng: z = 0 chỉ tròn, 1 cả hai, 2 chỉ kim loại
  const V = {
    bong: [0, '⚽', 'Quả bóng tròn, nhưng không phải kim loại.'], cam: [0, '🍊', 'Quả cam tròn, nhưng không phải kim loại.'], banh: [0, '🍪', 'Bánh quy tròn, nhưng không phải kim loại.'],
    xu: [1, ln('<circle cx="50" cy="50" r="42" fill="#ffc93c"/><circle cx="50" cy="50" r="31" fill="#ffe08a"/><path d="M50 32l5.5 12 13 1.5-9.500 9 2.5 13-11.5-6.5-11.5 6.5 2.5-13-9.500-9 13-1.5z" fill="#ffb800"/>'), 'Đồng xu vừa tròn, vừa bằng kim loại.'],
    nap: [1, ln('<circle cx="50" cy="50" r="43" fill="#b9c4d2"/><circle cx="50" cy="50" r="33" fill="#dfe6ee"/><circle cx="50" cy="50" r="11" fill="#7d8a9c"/><path d="M27 42a26 26 0 0 1 15-15" fill="none" stroke="#fff"/>'), 'Nắp nồi vừa tròn, vừa bằng kim loại.'],
    nia: [2, `<g transform="rotate(28 50 50)">${ln('<path d="M33 6v26q0 14 11 16v42q0 6 6 6t6-6V48q11-2 11-16V6h-7v24h-6V6h-8v24h-6V6z" fill="#c9d3df"/>')}</g>`, 'Cái nĩa bằng kim loại, nhưng không tròn.'],
    dinh: [2, `<g transform="rotate(35 50 50)">${ln('<path d="M44 14h12v64l-6 16-6-16z" fill="#aab6c5"/><path d="M30 5h40v10H30z" fill="#8d9bad"/>')}</g>`, 'Cái đinh bằng kim loại, nhưng không tròn.'],
    khoa: [2, `<g transform="rotate(40 50 50)">${ln('<path d="M42 34h16v32h-16z" fill="#aab6c5"/><path d="M32 4v16l18 10 18-10V4q12 8 8 22-4 12-18 14H42Q28 38 24 26 20 12 32 4z" fill="#c9d3df"/><path d="M32 96V80l18-10 18 10v16q12-8 8-22-4-12-18-14H42Q28 62 24 74 20 88 32 96z" fill="#c9d3df"/>')}</g>`, 'Cờ lê bằng kim loại, nhưng không tròn.'],
  };

  const CSS = `
.BD-w{display:flex;align-items:center;justify-content:center;gap:26px;width:100%;box-sizing:border-box;padding-right:104px}
.BD-net{width:246px;flex:none;min-height:290px;box-sizing:border-box;padding:12px 4px 20px;border:8px solid #9a6a3c;border-radius:40px 40px 90px 90px;background:repeating-linear-gradient(45deg,#0000 0 24px,#c99a6266 24px 28px),repeating-linear-gradient(-45deg,#0000 0 24px,#c99a6266 24px 28px),#fff6e0;display:flex;flex-wrap:wrap;gap:4px;align-content:center;justify-content:center;box-shadow:0 8px 0 #6f4826}
.BD-net.drag{width:276px}
.BD-net.wide{width:700px;min-height:0;border-radius:36px;padding:10px 20px;gap:2px 10px}
.BD-net span,.BD-net .BD-a{width:68px;height:68px;font-size:52px;line-height:68px;text-align:center;border-radius:20px}
.BD-net .BD-a{width:78px;height:78px;line-height:78px}
.BD-net.over{background-color:#ffe9a0}
.BD-a{background:none;border:0;padding:0;position:relative;z-index:3}
.BD-a.sel{background:#ffd23f;box-shadow:0 0 0 5px ${K}}
.BD-ch{display:flex;align-items:flex-end;gap:12px;background:#fffaf0;border:7px solid ${K};border-radius:30px;padding:16px 18px 12px;box-shadow:0 9px 0 ${K}}
.BD-ax{display:flex;flex-direction:column-reverse;padding-bottom:77px;width:28px;font-size:26px;font-weight:900;color:#7a6d96}
.BD-ax b{height:var(--c);display:flex;align-items:center;justify-content:center}
.BD-v{display:flex;flex-direction:column;align-items:center;gap:8px}
.BD-col{width:112px;padding:0;border:0;background:none;border-radius:20px;display:block;position:relative}
.BD-st{height:calc(var(--c)*var(--m));display:flex;flex-direction:column-reverse;align-items:center;border-bottom:7px solid ${K};background:repeating-linear-gradient(0deg,#e4dbc8 0 2px,#f4eddd 2px var(--c));border-radius:14px 14px 0 0}
.BD-col.over .BD-st{background:#fff1a8}
.BD-st .BD-c,.BD-st .BD-a{width:96px;height:var(--c);line-height:calc(var(--c) - 8px);box-sizing:border-box;border:4px solid ${K};border-radius:14px;font-size:calc(var(--c)*.66);text-align:center;transition:transform .2s,opacity .2s}
.BD-st .BD-a{background:var(--k)}
.q_bieudo3 .Q-hit.g-locked{opacity:1;filter:none}
.BD-c.dim{opacity:.32}
.BD-lb{height:56px;margin:14px 10px 0;box-sizing:border-box;font-size:36px;line-height:46px;border-radius:28px;text-align:center;background:#c98f55;border:4px solid #6f4826}
.BD-m{width:96px;height:76px;border-radius:24px;background:#ffd0da;border:5px solid ${K};font-size:50px;font-weight:900;line-height:60px;padding:0}
.BD-lock{height:76px;font-size:44px;line-height:76px}
.BD-hid{position:absolute;left:4px;right:4px;top:0;height:calc(var(--c)*var(--m));background:repeating-linear-gradient(90deg,#8e6bd1 0 18px,#7a57c0 18px 36px);border:5px solid ${K};box-sizing:border-box;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:66px}
.BD-tot{font-size:64px;font-weight:900;background:#ffd23f;border:6px solid ${K};border-radius:30px;padding:18px 22px;text-align:center;line-height:1.1}
.BD-tot small{display:block;font-size:40px}
.BD-cl{display:flex;flex:none;flex-direction:column;gap:16px;width:256px}
.BD-cl .K3-panel{padding:10px 8px;gap:6px;font-size:42px;white-space:nowrap}
.q_bieudo3 .K3-card.pic{width:240px;height:246px}
.q_bieudo3 .K3-card.pic .K3-p{width:216px;height:222px}
.BD-vn{display:flex;flex-direction:column;align-items:center;gap:6px;padding-right:90px}
.BD-tray{display:flex;gap:10px;min-height:98px;min-width:500px;justify-content:center;align-items:center;padding:4px 16px;border-radius:30px;background:#fffaf0;border:6px solid ${K}}
.BD-o{width:84px;height:84px;padding:4px;background:none;border:0;border-radius:22px;position:relative;z-index:3}
.BD-o svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.BD-o.sel{background:#ffd23f;box-shadow:0 0 0 5px ${K}}
.BD-tags{display:flex;gap:150px;font-size:34px;font-weight:900}
.BD-tags span{padding:2px 22px;border-radius:24px;border:5px solid ${K};background:#ffc2c8}
.BD-tags span+span{background:#b5dcff}
.BD-cs{position:relative;width:640px;height:370px;background:#fffaf0;border-radius:185px;box-shadow:0 0 0 7px #fffaf0}
.BD-cs i{position:absolute;top:0;width:370px;height:370px;border-radius:50%;box-sizing:border-box;border:8px solid #e2404e;background:#ff8a9466}
.BD-cs i+i{left:270px;border-color:#2b7fd0;background:#6cb8ff66}
.BD-z{position:absolute;top:35px;height:300px;width:220px;display:flex;flex-wrap:wrap;gap:8px;align-content:center;justify-content:center;border-radius:60px;background:none;border:0;padding:0}
.BD-z.over{background:#fff6b0aa}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bieudoS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9be3f2"/><stop offset="1" stop-color="#e3f8df"/></linearGradient></defs><rect width="1280" height="800" fill="url(#bieudoS)"/><circle cx="1130" cy="60" r="60" fill="#ffe27a"/><path d="M0 330q200-110 420-20t460-20 400 20v490H0z" fill="#a5dc8c"/><path d="M0 560q300-60 640-20t640-10v270H0z" fill="#5fb8e0"/><path d="M0 590q300-60 640-20t640-10" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/>${[[90, 640], [420, 740], [760, 690], [1120, 640], [1010, 770]].map(([x, y]) => `<path d="M${x} ${y}q20-14 40 0t40 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`).join('')}${[[1165, 720], [60, 500]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="62" ry="22" fill="#4fae55" stroke="${K}" stroke-width="4"/><circle cx="${x + 12}" cy="${y - 14}" r="15" fill="#ff9fc4" stroke="${K}" stroke-width="4"/>`).join('')}<g stroke="#3d8a45" stroke-width="9" stroke-linecap="round"><path d="M1225 640V430M1200 650V480M30 560V400"/></g><g fill="#8a5a3b"><rect x="1216" y="400" width="18" height="66" rx="9"/><rect x="1191" y="446" width="18" height="60" rx="9"/><rect x="21" y="360" width="18" height="66" rx="9"/></g></svg>`;

  const cell = k => `<span class="BD-c" style="background:${A[k][1]}">${A[k][0]}</span>`;
  // bảng cột: d = [[con, số]], m = số ô cao, c = cao mỗi ô
  function chart(d, { m = 5, h = 60, tag = 'div', axis = true } = {}) {
    const el = G.el('div', 'BD-ch', axis ? `<div class="BD-ax">${Array.from({ length: m }, (_, i) => `<b>${i + 1}</b>`).join('')}</div>` : ''), cols = {};
    el.style.setProperty('--c', h + 'px'); el.style.setProperty('--m', m);
    d.forEach(([k, n]) => {
      const v = G.el('div', 'BD-v'), b = G.el(tag, 'BD-col', `<div class="BD-st">${cell(k).repeat(n)}</div><div class="BD-lb">${A[k][0]}</div>`);
      v.appendChild(b); el.appendChild(v); cols[k] = { k, n, v, b, st: b.firstChild, cells: () => [...b.firstChild.children] };
    });
    return { el, cols };
  }
  const flat = d => G.shuffle(d.flatMap(([k, n]) => Array(n).fill(k)));
  const net = (d, wide) => { const el = G.el('div', 'BD-net' + (wide ? ' wide' : ''), flat(d).map(k => `<span data-k="${k}">${A[k][0]}</span>`).join('')); return { el, of: k => [...el.querySelectorAll(`[data-k="${k}"]`)] }; };
  const wrap = (...e) => { const w = G.el('div', 'BD-w'); w.append(...e); return w; };
  const mini = d => `<g>${d.map(([k, n], i) => { const x = 6 + i * 31; return Array.from({ length: n }, (_, j) => `<rect x="${x}" y="${68 - j * 13}" width="26" height="13" rx="2" fill="${A[k][1]}" stroke="${K}" stroke-width="2.5"/>`).join('') + `<text x="${x + 13}" y="100" font-size="19" text-anchor="middle">${A[k][0]}</text>`; }).join('')}<path d="M1 82.5H99" stroke="${K}" stroke-width="3.5"/></g>`;
  const some = (nums, ks) => { const k = ks || G.shuffle([...KS]), n = G.shuffle([...nums]); return n.map((x, i) => [k[i], x]); };

  function rounds(c, lv) {
    const colHas = n => n ? [P.col, N[n], P.con] : P.none;
    const count = async (els, from = 0) => { for (let i = 0; i < els.length; i++) await c.lit(els[i], N[from + i + 1]); };
    const point = async els => { for (const e of els) await c.lit(e); };          // chỉ từng ô, để bé tự đếm
    const shuf = ch => () => G.shuffle(Object.values(ch.cols)).forEach(o => ch.el.appendChild(o.v));

    // đồ chơi xếp chỗ: kéo món vào vùng, hoặc chạm món rồi chạm vùng
    function placer(api, items, zones, tray) {
      let sel = null;
      const pick = it => { if (sel) sel.el.classList.remove('sel'); sel = it; if (it) it.el.classList.add('sel'); };
      const put = (it, z) => { z.box.appendChild(it.el); it.at = z.id; pick(null); };
      const back = it => { tray.appendChild(it.el); it.at = null; };
      items.forEach(it => { it.at = null; api.drag(it.el, {
        targets: () => [...zones.map(z => z.el), tray], drop: t => { if (!t) return; pick(null); const z = zones.find(q => q.el === t); z ? put(it, z) : back(it); },
        tap: () => { const z = zones.find(q => q.id === it.at); if (sel && sel !== it && z) put(sel, z); else if (z) { pick(null); back(it); } else pick(sel === it ? null : it); },
      }); });
      zones.forEach(z => api.on(z.el, () => { if (sel) put(sel, z); }));
      return {
        reset: () => { pick(null); items.filter(i => i.at !== i.z).forEach(back); }, ready: () => items.some(i => i.at !== null),
        check: () => items.find(i => i.at !== null && i.at !== i.z) || (items.some(i => i.at === null) ? 'left' : true),
        wrong: () => items.forEach((it, i) => put(it, i ? zones.find(z => z.id === it.z) : zones.find(z => z.id !== it.z))),
        solve: async fast => { items.forEach(back); for (const it of items) { put(it, zones.find(z => z.id === it.z)); if (!fast) { G.sfx('pop'); await c.nap(320); } } },
      };
    }
    // kéo con vật từ lưới lên cột
    const buildQ = nums => () => {
      const d = some(nums); let p, ch;
      return c.make({
        key: 'xep-cot-' + nums.reduce((a, b) => a + b), label: 'Xếp vật vào biểu đồ cột',
        build(host, api) {
          ch = chart(d.map(([k]) => [k, 0]), { m: Math.max(...nums) + 1, h: 66, axis: false }); const tray = G.el('div', 'BD-net drag');
          const items = flat(d).map(k => { const el = G.el('button', 'BD-a', A[k][0]); el.style.setProperty('--k', A[k][1]); tray.appendChild(el); return { el, z: k }; });
          p = placer(api, items, Object.values(ch.cols).map(o => ({ id: o.k, el: o.b, box: o.st })), tray); host.appendChild(wrap(tray, ch.el));
        },
        ready: () => p.ready(), check: () => p.check(), reset: () => p.reset(), solve: f => p.solve(f), wrong: () => p.wrong(),
        ask: () => c.say([P.build, P.how]),
        explain: async r => { if (r === 'left') return c.say(P.left); await c.lit(r.el, P.lost); await c.lit(ch.cols[r.z].b.lastChild, home(r.z)); },
        after: async () => { for (const [k, n] of d) await c.lit(ch.cols[k].b, [P.board, N[n], con(k)]); await c.say(P.built); },
      });
    };
    // chạm cột nhiều nhất hoặc ít nhất
    const topQ = (sets, big) => () => {
      const nums = R(sets), d = some(nums), x = (big ? Math.max : Math.min)(...nums), ch = chart(d, { m: 6, h: 76, tag: 'button', axis: false });
      return c.tap({
        key: big ? 'nhieu-nhat' : 'it-nhat', label: big ? 'Đọc biểu đồ: nhiều nhất' : 'Đọc biểu đồ: ít nhất', skill: 'so.sosanh', scene: wrap(ch.el),
        targets: d.map(([k, n]) => ({ el: ch.cols[k].b, ok: n === x, n, k })), reshuffle: shuf(ch),
        ask: () => c.say(big ? P.most : P.least), explain: async t => { await c.lit(t.el, colHas(t.n)); await c.say(big ? P.higher : P.lower); },
        after: async () => { const [k, n] = d.find(e => e[1] === x); await c.lit(ch.cols[k].b, [P.board, N[n], con(k)]); await c.say(big ? P.mostA : P.leastA); },
      });
    };
    const opts = (x, list) => [x, ...G.shuffle([...new Set(list)].filter(n => n > 0 && n !== x)).slice(0, 2)].map(n => ({ x: n, ok: n === x, cls: 'num', html: n }));
    const howMany = nums => () => {
      const d = some(nums), [k, n] = d[0], ch = chart(d, { m: 6, h: 56 }), o = ch.cols[k];
      return c.choice({
        key: `cot-co-${n}`, label: `Đọc cột có ${n} con`, scene: wrap(ch.el), options: opts(n, [n - 1, n + 1, ...nums]),
        ask: () => c.lit(o.b.lastChild, howQ(k)),
        explain: async q => { await c.say([P.chose, N[q.x], P.floor]); await point(o.cells()); }, brief: () => count(o.cells()),
        after: () => c.lit(o.b, [P.board, N[n], con(k)]),
      });
    };
    // bảng chạm để thêm ô; given = cột cho sẵn; want = số đúng từng cột
    const tapBoard = (want, given, side) => {
      const st = {}; let ch;
      const draw = k => { ch.cols[k].st.innerHTML = cell(k).repeat(st[k]); };
      const each = f => want.forEach(([k, n]) => { if (k !== given) { st[k] = f(n, k); draw(k); } });
      return {
        st, get ch() { return ch; },
        build(host, api) {
          ch = chart(want.map(([k, n]) => [k, st[k] = k === given ? n : 0]), { m: 6, h: 48 }); ch.el.querySelector('.BD-ax').style.paddingBottom = '161px';
          want.forEach(([k]) => {
            const o = ch.cols[k]; if (k === given) { o.v.appendChild(G.el('div', 'BD-lock', '🔒')); return; }
            api.on(o.b, () => { if (st[k] < 6) { st[k]++; draw(k); } });
            const m = G.el('button', 'BD-m', '−'); o.v.appendChild(m); api.on(m, () => { if (st[k]) { st[k]--; draw(k); } });
          });
          host.appendChild(wrap(side, ch.el));
        },
        ready: () => want.some(([k]) => k !== given && st[k]), check: () => { const w = want.find(([k, n]) => st[k] !== n); return w ? { k: w[0], n: w[1] } : true; },
        reset: () => each((n, k) => st[k] === n ? n : 0), wrong: () => { let i = 0; each(n => i++ ? n : n > 1 ? n - 1 : n + 1); },
        solve: async fast => { each(() => 0); for (const [k, n] of want) if (k !== given) { if (fast) { st[k] = n; draw(k); } else for (; st[k] < n;) { st[k]++; draw(k); G.sfx('pop'); await c.say(N[st[k]]); } } },
      };
    };
    const countQ = nums => () => {
      const d = some(nums), nt = net(d), t = tapBoard(d, null, nt.el);
      return c.make({
        ...t, key: 'dem-' + [...nums].sort().join('-'), label: `Đếm rồi dựng biểu đồ (${nums.join(', ')})`,
        ask: () => c.say([P.count, P.minus]),
        explain: async r => { await c.lit(t.ch.cols[r.k].b, [P.noFit, ...[].concat(colHas(t.st[r.k]))]); await c.say(P.net); await count(nt.of(r.k)); await c.say(con(r.k)); },
        after: () => c.lit(t.ch.el, P.fit),
      });
    };
    const hasQ = () => {
      const nums = R([[2, 5, 3, 4], [1, 4, 6, 3], [6, 5, 2, 4], [3, 1, 5, 2]]), d = some(nums), x = nums[0], ch = chart(d, { m: 6, h: 74, tag: 'button' });
      return c.tap({
        key: 'tim-cot-' + x, label: `Tìm cột có ${x} con`, scene: wrap(ch.el), targets: d.map(([k, n]) => ({ el: ch.cols[k].b, ok: n === x, n, k })), reshuffle: shuf(ch),
        ask: () => c.say([P.has, N[x], P.con]), explain: async t => { await c.say(P.floor); await count(ch.cols[t.k].cells()); await c.lit(t.el, colHas(t.n)); }, brief: t => c.lit(t.el, colHas(t.n)),
        after: () => { const [k] = d.find(e => e[1] === x); return c.lit(ch.cols[k].b, [P.board, N[x], con(k)]); },
      });
    };
    // hơn, kém mấy con: ghép đôi
    const diffQ = (pair, less) => () => {
      const [a, b] = pair, [x, y] = R([[5, 3], [6, 2], [5, 2], [6, 4], [4, 3], [6, 3]]), z = R(KS.filter(k => k !== a && k !== b)), dif = x - y;
      const ch = chart(G.shuffle([[a, x], [b, y], [z, R([1, 2, 4])]]), { m: 6, h: 56 }), A1 = () => ch.cols[a].cells(), B1 = () => ch.cols[b].cells();
      const clear = () => [...A1(), ...B1()].forEach(e => e.classList.remove('dim'));
      return c.choice({
        key: `hon-${x}-${y}`, label: `${x} hơn ${y} mấy`, skill: 'so.sosanh', scene: wrap(ch.el), options: opts(dif, [x, y, dif + 1]),
        ask: () => c.say((less ? lessQ : moreQ)(a, b)),
        explain: async o => {
          await c.say([P.chose, N[o.x]]); if (o.x === x || o.x === y) await c.say(P.whole);
          await c.say(P.pair); for (let i = 0; i < y; i++) { await c.lit([A1()[i], B1()[i]]); A1()[i].classList.add('dim'); B1()[i].classList.add('dim'); }
          await c.lit(A1().slice(y), P.extra); clear();
        },
        brief: () => count(A1().slice(y)),
        after: async () => { await c.lit(A1().slice(y), [P.know, N[dif], P.con]); },
      });
    };
    const totalQ = sets => () => {
      const nums = R(sets), d = some(nums), T = nums.reduce((a, b) => a + b), ch = chart(d, { m: 6, h: 56 }), all = () => d.flatMap(([k]) => ch.cols[k].cells());
      return c.choice({
        key: 'tong-' + [...nums].sort().join('-'), label: `Cả bảng: ${nums.join(' + ')}`, skill: 'toan.cong', scene: wrap(ch.el), options: opts(T, [T - nums[2], T + 1, T - 1]),
        ask: () => c.say(P.all), explain: async o => { await c.say([P.chose, N[o.x], o.x < T ? P.few : P.many]); await point(all()); }, brief: () => count(all()),
        after: () => c.lit(ch.el, [P.whole2, N[T], P.con]),
      });
    };
    // tìm cột vẽ sai so với lưới
    const errQ = () => {
      const d = some(R([[5, 3, 4], [4, 2, 5], [3, 5, 2], [4, 5, 3]])), i = R([0, 1, 2]), [k, n] = d[i], bad = n + R(n < 5 ? [1, -1] : [-1]);
      const nt = net(d); nt.el.style.marginBottom = '130px'; const ch = chart(d.map((e, j) => j === i ? [k, bad] : e), { m: 6, h: 74, tag: 'button' });
      return c.tap({
        key: 'cot-sai', label: 'Tìm cột sai trong biểu đồ', scene: wrap(nt.el, ch.el), targets: d.map(([q, m], j) => ({ el: ch.cols[q].b, ok: j === i, k: q, n: m })), reshuffle: shuf(ch),
        ask: () => c.say(P.bad),
        explain: async t => { await c.say(P.net); await count(nt.of(t.k)); await c.say(con(t.k)); await c.lit(t.el, [...colHas(t.n), P.okCol]); }, brief: t => c.lit(t.el, P.okCol),
        after: async () => { await c.lit(ch.cols[k].b, [P.badA, ...colHas(bad)]); await c.lit(nt.of(k), [P.net, N[n], con(k)]); },
      });
    };
    // chọn bảng khớp với lưới
    const matchQ = () => {
      const d = some(R([[4, 2, 3], [5, 3, 1], [2, 5, 4], [3, 1, 4]])), [a, b, e] = d, nt = net(d, true);
      const swap = [[a[0], b[1]], [b[0], a[1]], e], off = [a, b, [e[0], e[1] + 1]];
      return c.choice({
        key: 'bang-khop', label: 'Chọn biểu đồ khớp với hình', scene: wrap(nt.el), options: [d, swap, off].map((g, i) => ({ g, ok: !i, cls: 'pic', html: card(mini(g)) })),
        ask: () => c.say(P.match),
        explain: async (o, el) => {
          const j = o.g.findIndex((q, i) => q[1] !== d[i][1]), k = d[j][0], at = o.g.slice(0, j).reduce((s, q) => s + q[1], 0), rc = [...el.querySelectorAll('rect')].slice(at, at + o.g[j][1]);
          rc.forEach(r => r.setAttribute('fill', '#ffd23f')); await c.say([P.look, ...colHas(o.g[j][1])]); await c.say(P.net); await count(nt.of(k)); await c.say(con(k)); rc.forEach(r => r.setAttribute('fill', A[k][1]));
        },
        after: () => c.say(P.fit),
      });
    };
    // biết tổng, tìm cột bị che
    const hiddenQ = () => {
      const [p, q, x] = R([[4, 3, 3], [5, 2, 3], [3, 5, 4], [2, 4, 4], [5, 5, 2], [6, 2, 2], [4, 5, 3], [3, 3, 5]]), v = p + q, T = v + x, d = some([p, q, 0].slice(0, 3)), h = d.find(e => !e[1])[0];
      const ch = chart(d, { m: 6, h: 56 }), o = ch.cols[h]; o.b.appendChild(G.el('div', 'BD-hid', '❓')); const cover = o.b.lastChild;
      const more = async () => { cover.style.display = 'none'; await c.say(P.on); for (let i = 1; i <= x; i++) { o.st.insertAdjacentHTML('beforeend', cell(h)); await c.lit(o.st.lastChild, N[v + i]); } };
      const seen = () => d.filter(e => e[1]).flatMap(([k]) => ch.cols[k].cells());
      return c.choice({
        key: `che-${T}-${v}`, label: `${v} + mấy = ${T}`, skill: 'so.tach', scene: wrap(G.el('div', 'BD-tot', `<small>📊</small>${T}`), ch.el), options: opts(x, [x + 1, x - 1, x + 2]),
        ask: async () => { await c.say([P.whole2, N[T], P.con]); await c.lit(o.b, P.hid); },
        explain: async s => { await c.say([P.chose, N[s.x]]); await c.lit(seen(), [P.others, N[v], P.con]); await c.say([P.then, N[v + s.x], P.con, P.notTot]); },
        brief: more,
        after: async () => { if (!o.st.children.length) { await c.lit(seen(), [P.others, N[v], P.con]); await more(); } await c.say([P.whole2, N[T], P.con]); },
      });
    };
    // xếp cột theo manh mối
    const riddleQ = () => {
      const n = R([3, 4]), one = R(CLUES), two = R(CLUES.filter(q => q[0] !== one[0])), cl = [one, two], sign = v => v > 0 ? ` + ${v}` : v < 0 ? ` − ${-v}` : '';
      const side = G.el('div', 'BD-cl', cl.map(([k, v]) => `<div class="K3-panel">${A[k][0]} = ${A.ca[0]}${sign(v)}</div>`).join('')), t = tapBoard([['ca', n], ...cl.map(([k, v]) => [k, n + v])], 'ca', side);
      const tell = async () => { for (let i = 0; i < 2; i++) await c.lit(side.children[i], cl[i][2]); };
      return c.make({
        ...t, key: `manh-moi-${cl.map(q => q[0] + q[1]).sort().join('-')}`, label: 'Dựng biểu đồ theo manh mối',
        ask: async re => { if (!re) await c.say([P.riddle, P.minus]); await c.lit(t.ch.cols.ca.b, [P.board, N[n], con('ca')]); await tell(); },
        explain: async r => { await c.lit(t.ch.cols[r.k].b, colHas(t.st[r.k])); await c.lit(t.ch.cols.ca.b, [P.board, N[n], con('ca')]); const i = cl.findIndex(q => q[0] === r.k); await c.lit(side.children[i], cl[i][2]); await c.say(P.start); },
        after: tell,
      });
    };
    // hai vòng: tròn, kim loại
    const pickV = () => { const g = z => G.shuffle(Object.keys(V).filter(k => V[k][0] === z)); return G.shuffle([...g(0).slice(0, 2), ...g(1).slice(0, R([1, 2])), ...g(2).slice(0, 2)]); };
    const thing = k => { const el = G.el('button', 'BD-o', G.K3.pic(V[k][1])); return { el, z: V[k][0], say: V[k][2] }; };
    const circles = () => { const el = G.el('div', 'BD-cs', '<i style="left:0"></i><i></i>'), zones = [[0, 26, 226], [1, 275, 90], [2, 388, 226]].map(([id, x, w]) => { const z = G.el('div', 'BD-z'); z.style.left = x + 'px'; z.style.width = w + 'px'; el.appendChild(z); return { id, el: z, box: z }; }); return { el, zones }; };
    const TAGS = '<span>Tròn</span><span>Kim loại</span>';
    const vennQ = () => {
      let p; const items = pickV().map(thing);
      return c.make({
        key: 'venn-xep', label: 'Xếp vào hai vòng: tròn, kim loại',
        build(host, api) { const v = circles(), tray = G.el('div', 'BD-tray'), w = G.el('div', 'BD-vn'); items.forEach(i => tray.appendChild(i.el)); p = placer(api, items, v.zones, tray); w.append(tray, G.el('div', 'BD-tags', TAGS), v.el); host.appendChild(w); },
        ready: () => p.ready(), check: () => p.check(), reset: () => p.reset(), solve: f => p.solve(f), wrong: () => p.wrong(),
        ask: () => c.say([P.venn, P.mid]), explain: r => r === 'left' ? c.say(P.vleft) : c.lit(r.el, r.say),
        after: async () => { await c.lit(items.filter(i => i.z === 1).map(i => i.el), P.vend); },
      });
    };
    const vErrQ = () => {
      const items = pickV().map(thing), v = circles(), bad = R(items.filter((i, _, l) => i.z !== 1 || l.filter(j => j.z === 1).length > 1)), to = bad.z === 1 ? R([0, 2]) : R([1, 2 - bad.z]);
      const lay = () => G.shuffle(items).forEach(i => v.zones[i === bad ? to : i.z].box.appendChild(i.el)); lay();
      const w = G.el('div', 'BD-vn'); w.append(G.el('div', 'BD-tags', TAGS), v.el);
      return c.tap({
        key: 'venn-sai', label: 'Tìm món sai chỗ trong hai vòng', skill: 'kh.vatlieu', scene: w, targets: items.map(i => ({ el: i.el, ok: i === bad, i })), reshuffle: lay,
        ask: () => c.say(P.verr), explain: t => c.lit(t.el, [t.i.say, P.vok]),
        after: async () => { await c.lit(bad.el, bad.say); v.zones[bad.z].box.appendChild(bad.el); G.sfx('pop'); await c.lit(bad.el, P.move); },
      });
    };
    const pr = G.shuffle([...PAIRS]);
    if (lv === 1) return [buildQ([3, 2, 1]), topQ([[5, 3, 1], [6, 3, 2], [4, 2, 1]], true), topQ([[5, 4, 1], [3, 5, 1], [6, 4, 2]], false), buildQ(R([[4, 1, 2], [4, 3, 1], [4, 2, 1]])), howMany(R([[3, 1, 5], [4, 2, 1], [2, 4, 5]]))];
    if (lv === 2) return [countQ(R([[4, 2, 3], [5, 1, 3], [2, 5, 3]])), hasQ, diffQ(pr[0]), totalQ([[4, 3, 2], [5, 2, 3], [3, 4, 1], [5, 1, 2]]), countQ(R([[4, 5, 1], [2, 5, 4], [3, 5, 2]])), diffQ(pr[1], true)];
    return [errQ, riddleQ, hiddenQ, vennQ, matchQ, vErrQ];
  }

  G.Q.add({
    id: 'bieudo', area: 'toan', skill: 'toan.bieudo', trains: ['so.sosanh', 'kh.vatlieu'],
    title: 'Bảng Chiến Lợi Phẩm', icon: '📊', who: '🦉',
    story: (h, s) => `${h} ơi, ${s} ơi! Lưới của cú đầy ắp mà lộn xộn quá. Giúp cú xếp thành bảng với!`,
    goals: ['Mình xếp cột, rồi tìm cột cao và cột thấp nhé.', 'Mình đếm, dựng bảng và xem ai nhiều hơn nhé.', 'Thử thách khó đây! Mình làm thám tử tìm chỗ sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...KS.flatMap(k => [con(k), home(k), howQ(k)]), ...PAIRS.flatMap(([a, b]) => [moreQ(a, b), lessQ(a, b)]), ...CLUES.map(q => q[2]), ...Object.values(V).map(v => v[2])],
  });
})();


// ===== Nhiệm vụ "Kho Báu Bó Mười" (bomuoi) — số 10 đến 20 là túi mười và đồng lẻ =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM;
  const cap = s => s[0].toUpperCase() + s.slice(1), some = (a, n) => G.shuffle(a).slice(0, n), one = a => G.shuffle(a)[0];

  // ---------- câu đọc (số lấy trong G.NUM, đọc nối)
  const P = {
    bag: 'Con bỏ đúng mười đồng vàng vào túi nhé.', inBag: 'Trong túi đang có', few: 'Chưa đủ mười đồng. Con bỏ thêm vào nhé.', many: 'Quá mười đồng rồi. Con lấy bớt ra nhé.', ten: 'Một túi phải có đúng mười đồng.', tie: 'Đủ mười đồng, mình buộc túi lại.',
    count: 'Rồng Con có tất cả mấy đồng vàng?', only: 'Con mới đếm đồng lẻ. Trong túi còn mười đồng nữa.', from: 'Túi có mười đồng. Mình đếm tiếp từ mười nhé.', chose: 'Con chọn',
    more: 'Đống nào có nhiều vàng hơn?', noTen: 'Đống này chỉ có đồng lẻ, không có túi mười.', full: 'Bên kia có một túi mười, lại thêm đồng lẻ nữa.', find: 'Con tìm đống vàng có số đồng này nhé:', pile: 'Đống này có',
    build: 'Con lấy túi và đồng lẻ, xếp cho Rồng Con số này nhé:', got: 'Con đang xếp', noBag: 'Con chưa lấy túi mười nào.', short: 'Như vậy còn thiếu vàng.', extra: 'Như vậy thừa đồng lẻ rồi.', two: 'Hai túi là hai mươi, nhiều quá rồi.',
    digit: 'Chữ số đang sáng chỉ phần vàng nào?', eleven: 'Số mười một có hai chữ số một.', left: 'Chữ số bên trái cho biết số túi mười.', right: 'Chữ số bên phải cho biết số đồng lẻ.', pickBag: 'Con chọn túi mười.', pickCoin: 'Con chọn đồng lẻ.', pickOne: 'Con mới chọn một túi thôi.',
    sort: 'Ít hơn mười lăm hay nhiều hơn mười lăm? Con xếp từng đống nhé.', less5: 'Có một túi, và đồng lẻ ít hơn năm.', more5: 'Có một túi, và đồng lẻ nhiều hơn năm.', twoTen: 'Hai túi mười là hai mươi.',
    clue: 'Con mở hòm có số bí mật nhé. Nghe ba manh mối này.', c1: 'Số đó có đúng một túi mười.', c2: 'Số đồng lẻ nhiều hơn', c3: 'Số đồng lẻ ít hơn', n1: 'Số này không có túi mười nào.', n20: 'Số này có tới hai túi mười.', loose: 'Số này có số đồng lẻ là', notMore: 'Vậy là chưa nhiều hơn', notLess: 'Vậy là không ít hơn',
    label: 'Rồng Con dán nhầm số trên hai hòm. Con tìm hai hòm sai nhé.', good: 'Hòm này dán đúng số rồi.', fixed: 'Đúng là hòm này dán sai. Mình sửa lại nhé.',
    give: 'Rồng Con cần mua kem. Con đưa cho Rồng Con số đồng này nhé:', open: 'Thiếu đồng lẻ thì con chạm vào túi để mở ra.', gave: 'Con đã đưa', none: 'Con chưa đưa đồng nào.', over: 'Như vậy nhiều quá rồi.', opened: 'Mở một túi ra thì được mười đồng lẻ.',
    order: 'Con xếp từ ít vàng nhất đến nhiều vàng nhất nhé.', oNone: 'Không có túi mười nào thì ít nhất.', oSame: 'Cùng có một túi, mình so số đồng lẻ.', oTwo: 'Hai túi thì nhiều hơn một túi.', oKnow: 'Con biết vì mình so túi trước, rồi so đồng lẻ.',
    had: 'Rồng Con có', plus: 'rồi nhặt thêm được', minus: 'rồi làm rơi mất', now: 'Bây giờ có mấy đồng? Con xếp ra nhé.', start: 'Đó mới là số vàng lúc đầu.', step: 'Con bắt đầu từ số lúc đầu, rồi thêm hoặc bớt từng đồng.',
    know: 'Con biết vì', gt: 'lớn hơn', lt: 'nhỏ hơn', add: 'thêm', sub: 'bớt', is: 'là', rest: 'còn',
    end: 'Kho báu gọn gàng rồi! Con giỏi đếm túi mười lắm!',
  };
  const fact = n => n === 10 ? 'Mười là một túi mười, không có đồng lẻ.' : n === 20 ? 'Hai mươi là hai túi mười.' : `${cap(N[n])} là một túi mười và ${N[n - 10]} đồng lẻ.`;
  const unit = n => n === 20 ? 'Hai mươi gồm hai chục.' : `${cap(N[n])} gồm một chục và ${N[n - 10]} đơn vị.`;
  const calc = (a, d) => [N[a], d > 0 ? P.add : P.sub, N[Math.abs(d)], d > 0 ? P.is : P.rest, N[a + d]];

  // ---------- hình: đồng vàng, túi mười, đống vàng (khung 100x100)
  const coin = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 50})"><circle r="46" fill="#ffc928" stroke="${K}" stroke-width="8"/><circle r="31" fill="#ffe27a" stroke="#d98f00" stroke-width="5"/><path d="M0-20 6-7 20-6 9 4 12 18 0 10-12 18-9 4-20-6-6-7z" fill="#d98f00"/></g>`;
  const bag = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 100})" stroke="${K}" stroke-linejoin="round"><path d="M34 28 24 6q12 7 18 0 8 8 16 0 6 7 18 0L66 28z" fill="#c9793f" stroke-width="5"/><path d="M34 28C10 44 2 66 8 82q4 14 20 14h44q16 0 20-14C98 66 90 44 66 28z" fill="#e39a55" stroke-width="5"/><path d="M20 58q6-14 14-20" stroke="#ffc88f" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="28" y="23" width="44" height="12" rx="6" fill="#e2403a" stroke-width="4"/><text x="50" y="83" text-anchor="middle" font-size="42" font-weight="900" fill="#fff" stroke-width="7" paint-order="stroke">10</text></g>`;
  const pile = n => {
    if (n === 20) return bag(-3, 24, 54) + bag(49, 24, 54);
    const b = n >= 10, k = b ? n - 10 : n, x0 = b ? (k > 5 ? 65 : 74) : k > 5 ? 38 : 50;
    return (b ? bag(k ? -4 : 12, k ? 20 : 12, k ? 58 : 76) : '') + Array.from({ length: k }, (_, i) => coin(x0 + (i > 4 ? 22 : 0), 50 - (Math.min(k, 5) - 1) * 10.25 + (i % 5) * 20.5, 10.5)).join('');
  };
  const svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`, COIN = svg(coin(50, 50, 50)), BAG = svg(bag(0, 0, 100));
  const numeral = n => `<text x="50" y="76" text-anchor="middle" font-size="76" font-weight="900" fill="${K}">${n}</text>`;
  const chest = (lab, open) => `<svg viewBox="0 0 150 140"><g stroke="${K}" stroke-width="6" stroke-linejoin="round">${open ? `<path d="M14 50 24 8q51-14 102 0l10 42z" fill="#8a4b24"/>${[34, 58, 82, 106].map((x, i) => coin(x + 5, 48 - i % 2 * 8, 17)).join('')}` : '<path d="M10 58V44Q12 12 46 12h58q34 0 36 32v14z" fill="#c0713a"/><path d="M38 13v45M112 13v45" stroke="#ffc928" stroke-width="9"/>'}<rect x="10" y="56" width="130" height="78" rx="8" fill="#a85c2c"/></g><rect x="33" y="64" width="84" height="62" rx="12" fill="#fffaf0" stroke="${K}" stroke-width="5"/><text x="75" y="113" text-anchor="middle" font-size="52" font-weight="900" fill="${K}">${lab}</text></svg>`;

  const CSS = `
.q_bomuoi3 .K3-card.pic{width:226px;height:226px}
.q_bomuoi3 .K3-card.pic .K3-p{width:186px;height:186px}
.q_bomuoi3 .K3-cards.wide .K3-card.pic{width:174px;height:182px}
.q_bomuoi3 .K3-cards.wide .K3-card.pic .K3-p,.q_bomuoi3 .K3-slot .K3-p{width:148px;height:148px}
.q_bomuoi3 .Q-item{height:210px}.q_bomuoi3 .Q-item .K3-p{width:180px;height:180px}
.BM-st{position:relative;width:800px;height:400px;margin-bottom:112px;flex:none}
.BM-c{position:absolute;border-radius:50%;width:76px;height:76px;padding:5px;box-sizing:border-box;background:none;border:0;transition:left .3s,top .3s;z-index:3}
.BM-c svg,.BM-b svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.BM-fl{position:absolute;left:0;top:0;width:340px;height:400px;border-radius:40px;background:rgba(255,226,150,.28);border:5px dashed rgba(255,226,150,.7);box-sizing:border-box}
.BM-sk{position:absolute;left:364px;top:0;width:436px;height:400px}
.BM-sk>svg{width:100%;height:100%;overflow:visible}
.BM-sk.over>svg,.BM-tray.over{filter:brightness(1.15)}
.BM-sk.tied{border-radius:60px;display:flex;align-items:center;justify-content:center;animation:K3-swap .5s}
.BM-sk.tied>svg{width:330px;height:330px}
.BM-see{gap:34px;padding:22px 34px;background:#fff3cf}
.BM-b{width:190px;height:190px;border-radius:26px;transition:transform .3s,background .3s;flex:none}
.BM-lo{display:grid;grid-template-columns:repeat(5,68px);gap:8px}
.BM-lo span{width:68px;height:68px;border-radius:50%;transition:transform .3s}
.BM-big{font-size:150px;line-height:1.1;gap:6px;padding:4px 50px}
.BM-big span{padding:0 14px;border-radius:26px}
.BM-big .on{background:#ffd23f;box-shadow:0 0 0 6px ${K}}
.BM-tray{width:790px;height:216px;box-sizing:border-box;border-radius:34px;background:#8a4b24;border:7px solid ${K};box-shadow:inset 0 14px 0 #5f3013;display:flex;align-items:center;justify-content:center;gap:12px;padding:16px 10px 4px;position:relative}
.BM-tray:before,.BM-tray:after{content:"";position:absolute;top:-7px;bottom:-7px;width:20px;left:34px;background:#ffc928;border:5px solid ${K};box-sizing:border-box}
.BM-tray:after{left:auto;right:34px}
.BM-tray .BM-b{width:160px;height:160px;padding:0;background:none;border:0}
.BM-fly{display:grid;grid-template-columns:repeat(5,76px);gap:4px}
.BM-fly .BM-c,.BM-own .BM-c,.BM-dish .BM-c{position:relative;animation:K3-swap .3s}
.BM-low{display:flex;gap:22px;align-items:center;margin-right:100px}
.BM-src{width:142px;height:142px;padding:12px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K}}
.BM-src svg{width:100%;height:100%;pointer-events:none;overflow:visible}
.BM-num{min-width:150px;height:130px;padding:0 24px;font-size:92px;box-sizing:border-box}
.BM-num .BM-t{display:flex;flex-wrap:wrap;width:92px;gap:4px;justify-content:center}.BM-t svg{width:42px;height:42px}
.BM-pl{display:flex;gap:18px;margin-bottom:112px}
.BM-own{width:500px;height:400px;box-sizing:border-box;border-radius:36px;background:rgba(255,243,207,.93);border:6px solid ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:4px;padding:8px}
.BM-own .BM-b{width:150px;height:150px;background:none;border:0;padding:0;margin:0 12px}
.BM-side{width:290px;height:400px;display:flex;flex-direction:column;align-items:center;gap:8px}
.BM-ask{font-size:60px;height:112px;box-sizing:border-box;gap:12px;padding:0 20px}.BM-ask svg{width:58px;height:58px}.BM-ask svg:first-child{width:88px;height:80px;overflow:hidden}.BM-ask b{font-size:80px;line-height:1}
.BM-dish{width:290px;height:280px;box-sizing:border-box;border-radius:50% 50% 44px 44px;background:#bfe9ff;border:6px solid ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center;padding:10px 20px}
.BM-dish.over{background:#e2f7ff}
.BM-dish .BM-c{width:76px;height:76px;margin:-3px}
.BM-hero svg{width:270px;height:330px}
.BM-cl{display:flex;gap:18px}
.BM-cl .K3-panel{height:128px;padding:0 24px;gap:12px;box-sizing:border-box;font-size:72px}.BM-cl svg{width:84px;height:84px}
.BM-ch{display:flex;gap:12px}
.BM-ch button{width:152px;height:146px;padding:0;background:none;border:0;border-radius:26px}.BM-ch svg{width:100%;height:100%;overflow:visible}
.BM-gr{display:grid;grid-template-columns:repeat(3,214px);gap:18px;margin-right:64px}
.BM-ch button.g-locked,.BM-gr button.g-locked{opacity:.9;filter:none}
.BM-gr button{width:214px;height:296px;border-radius:32px;background:#fff3cf;border:6px solid ${K};padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.BM-gr svg{width:178px;height:178px;overflow:visible}
.BM-gr b{width:130px;height:86px;border-radius:18px;background:#a85c2c;color:#fff;border:5px solid ${K};font-size:64px;box-sizing:border-box;line-height:74px}
.BM-gr b.new{background:#58c43a;animation:K3-swap .4s}
`;
  const heap = (x, y, n, w) => Array.from({ length: n }, (_, i) => coin(x + (i * 37) % w, y - ((i * 23) % 34) * (1 - Math.abs(((i * 37) % w) / w - .5) * 1.6), 19)).join('');
  const gem = (x, y, s, f) => `<path d="M${x} ${y}l${14 * s} ${-60 * s} ${16 * s} ${-14 * s} ${14 * s} ${16 * s} ${8 * s} ${58 * s}z" fill="${f}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M${x + 30 * s} ${y - 70 * s}l${-6 * s} ${66 * s}" stroke="#fff" stroke-width="4" opacity=".6"/>`;
  const DRAGON = `<g stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M128 150q52 0 44-54-20 20-46 8z" fill="#3fae7a"/><path d="M18 92Q-14 60 6 30q14 24 38 22zM140 92q32-32 12-62-14 24-38 22z" fill="#ffb35c"/><ellipse cx="80" cy="150" rx="58" ry="54" fill="#58cf96"/><ellipse cx="80" cy="160" rx="35" ry="40" fill="#fff0b8"/><path d="M52 16 44-12l26 18zM108 16l8-28L90 6z" fill="#ffd23f"/><ellipse cx="80" cy="56" rx="60" ry="50" fill="#58cf96"/><ellipse cx="80" cy="78" rx="36" ry="22" fill="#a6efc6"/><circle cx="56" cy="46" r="13" fill="#fff"/><circle cx="104" cy="46" r="13" fill="#fff"/><g stroke="none" fill="${K}"><circle cx="58" cy="48" r="7"/><circle cx="102" cy="48" r="7"/><circle cx="70" cy="72" r="3"/><circle cx="90" cy="72" r="3"/></g><path d="M66 84q14 12 28 0" fill="none"/>${coin(80, 156, 26)}<path d="M30 128q22 34 34 28M130 128q-22 34-34 28" fill="none" stroke-width="17" stroke-linecap="round"/><path d="M30 128q22 34 34 28M130 128q-22 34-34 28" fill="none" stroke="#3fae7a" stroke-width="9" stroke-linecap="round"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="bomuoiG" cx=".52" cy=".45" r=".65"><stop offset="0" stop-color="#b98ad6"/><stop offset=".6" stop-color="#7a55a8"/><stop offset="1" stop-color="#4b3377"/></radialGradient></defs><rect width="1280" height="800" fill="url(#bomuoiG)"/><path d="M0 0h1280v60q-40 70-70 4-30 100-74 6-40 50-80-20-300-30-620 0-50 80-100 14-40 110-90 6-50 130-104 10-60 60-142 0z" fill="#3a2760"/><path d="M0 660q160-50 330-14 300-40 560 4 220-40 390 0v150H0z" fill="#5d3f86"/><path d="M0 720q300-40 640-6 340-34 640 6v80H0z" fill="#4b3377"/>${gem(30, 470, 1.5, '#7fe3ff')}${gem(100, 480, 1, '#ff9fd0')}${gem(1200, 500, 1.1, '#9dffb0')}${gem(1150, 508, .7, '#7fe3ff')}<path d="M10 478q90-26 180 4zM1130 508q70-22 150 0v8h-150z" fill="#3a2760"/>${heap(300, 790, 34, 760)}<g transform="translate(1092 566)">${DRAGON}</g></svg>`;

  function rounds(c, lv) {
    const see = n => { const el = G.el('div', 'K3-panel BM-see', `<div class="BM-b">${BAG}</div><div class="BM-lo">${`<span>${COIN}</span>`.repeat(n - 10)}</div>`); return { el, b: el.firstChild, lo: [...el.querySelectorAll('span')] }; };
    const btn = (cls, h) => G.el('button', cls, h);

    // Bỏ mười đồng vào túi rồi buộc; đồng thừa là đồng lẻ
    const bagQ = n => () => {
      let coins, sack, floor, st, turn = 0; const cell = G.shuffle(Array.from({ length: 16 }, (_, i) => i)), inn = () => coins.filter(b => b._in).sort((a, b) => a._in - b._in);
      const put = () => {
        const go = (b, x, y) => { b.style.left = x + 'px'; b.style.top = y + 'px'; };
        coins.forEach((b, i) => { const g = cell[i]; if (!b._in) go(b, 12 + g % 4 * 80 + g * 7 % 5, 22 + (g >> 2) * 90 + g * 5 % 9); });
        inn().forEach((b, k) => go(b, 390 + k % 5 * 77, [196, 286, 100][k / 5 | 0]));
      };
      const set = (b, v) => { if (!!b._in !== v) b._in = v ? ++turn : 0; put(); };
      return c.make({
        key: 'bo-tui-' + n, label: `Bó mười từ ${n} đồng`,
        build(host, api) {
          st = G.el('div', 'BM-st'); floor = G.el('div', 'BM-fl');
          sack = G.el('div', 'BM-sk', `<svg viewBox="0 0 436 400"><path d="M20 176Q-6 290 22 360q10 32 50 32h292q40 0 50-32 28-70 2-184z" fill="#e39a55" stroke="${K}" stroke-width="7"/><path d="M10 160q208-34 416 0l-8 30q-200-26-400 0z" fill="#e2403a" stroke="${K}" stroke-width="6"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${64 + i % 5 * 77}" cy="${234 + (i / 5 | 0) * 90}" r="33" fill="#b56a30" stroke="#7d4417" stroke-width="4" stroke-dasharray="9 7"/>`).join('')}</svg>`);
          st.append(floor, sack); host.append(st);
          coins = Array.from({ length: n }, () => { const b = btn('BM-c', COIN); st.append(b); return api.drag(b, { targets: () => [sack, floor], drop: t => { if (t) set(b, t === sack); }, tap: () => set(b, !b._in) }); });
          put();
        },
        check: () => inn().length === 10 || (inn().length < 10 ? 'few' : 'many'), reset: put,        // giữ công bé đã làm, chỉ sửa tiếp
        wrong: () => { coins.forEach((b, i) => { b._in = i < 8 ? i + 1 : 0; }); put(); },
        solve: async fast => { while (inn().length !== 10) { const less = inn().length < 10; set(coins.find(b => !b._in === less), less); if (!fast) { G.sfx('pop'); await c.nap(260); } } put(); },
        ask: () => c.say(P.bag),
        explain: async r => { await c.say([P.inBag, N[inn().length]]); await c.say(P[r]); }, brief: () => c.say(P.ten),
        after: async () => {
          const lo = coins.filter(b => !b._in); inn().forEach(b => b.remove()); sack.className = 'BM-sk tied'; sack.innerHTML = BAG; G.sfx('pop');
          lo.forEach((b, i) => { b.style.left = 50 + i % 3 * 82 + 'px'; b.style.top = 110 + (i / 3 | 0) * 90 + 'px'; });
          await c.say(P.tie); await c.lit(sack, N[10]); for (let i = 0; i < lo.length; i++) await c.lit(lo[i], N[11 + i]); await c.say(fact(n));
        },
      });
    };
    // Nhìn túi và đồng lẻ, chọn số
    const numQ = n => () => {
      const s = see(n), k = n - 10, opts = lv === 1 ? [n, k] : [n, k, n === 19 || Math.random() < .5 ? n - 1 : n + 1];
      return c.choice({
        key: 'dem-' + n, label: `Một túi mười và ${k} đồng lẻ`, scene: s.el, options: opts.map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say(P.count),
        explain: async o => { await c.say([P.chose, N[o.x]]); if (o.x === k) await c.lit(s.b, P.only); await c.say(P.from); await c.lit(s.b, N[10]); for (let i = 0; i < k; i++) await c.lit(s.lo[i], i < k - 1 ? N[11 + i] : ''); },        // đồng cuối chỉ sáng, bé tự đếm nốt
        brief: () => c.say(fact(n)), after: () => c.say(lv === 1 ? fact(n) : [fact(n), unit(n)]),
      });
    };
    // Một túi mười so với nhiều đồng lẻ
    const moreQ = ([a, b]) => () => c.choice({
      key: `hon-${a}-${b}`, label: `${a} và ${b}, bên nào nhiều hơn`, skill: 'so.sosanh', scene: G.el('div', 'BM-hero', `<svg viewBox="-6 -18 182 224">${DRAGON}</svg>`), options: [a, b].map(n => ({ ok: n === a, cls: 'pic', html: card(pile(n)) })),
      ask: () => c.say(P.more), explain: async (o, el) => { await c.lit(el, P.noTen); await c.say(P.full); }, brief: () => c.say([N[a], P.gt, N[b]]), after: () => c.say([fact(a), N[a], P.gt, N[b]]),
    });
    // Nghe số, tìm đống vàng
    const findQ = n => () => c.choice({
      key: 'tim-' + n, label: `Tìm đống vàng ${n} đồng`, scene: G.el('div', 'K3-panel BM-big', n), options: [n, n - 10, n > 13 ? n - 3 : n + 3].map(x => ({ x, ok: x === n, cls: 'pic', html: card(pile(x)) })),
      ask: () => c.say([P.find, N[n]]), explain: async (o, el) => { await c.lit(el, [P.pile, N[o.x]]); if (o.x < 10) await c.say(P.noTen); await c.say(fact(n)); }, brief: () => c.say(fact(n)), after: () => c.say(fact(n)),
    });
    // Tự lập số bằng túi mười và đồng lẻ (đủ mười đồng lẻ thì tự thành túi). base, d: bài hai bước ở mức 3
    const buildQ = (n, base, d) => () => {
      let tray, A, bags = 0, lo = 0; const need = n / 10 | 0, sum = () => bags * 10 + lo;
      const add = v => { if (sum() + v > 20) { G.sfx('wrong'); return; } if (v === 10) bags++; else lo++; if (lo === 10) { lo = 0; bags++; G.sfx('win'); } draw(); };
      const draw = () => {
        tray.innerHTML = '';
        for (let i = 0; i < bags; i++) tray.append(A.on(btn('BM-b', BAG), () => { bags--; draw(); }));
        if (lo) { const f = G.el('div', 'BM-fly'); for (let i = 0; i < lo; i++) f.append(A.on(btn('BM-c', COIN), () => { lo--; draw(); })); tray.append(f); }
      };
      return c.make({
        key: base ? `lap-${base}-${d > 0 ? 'them' : 'bot'}-${Math.abs(d)}` : 'lap-' + n, label: base ? `Xếp ${base} ${d > 0 ? '+' : '−'} ${Math.abs(d)}` : `Xếp số ${n} bằng túi mười và đồng lẻ`,
        build(host, api) {
          A = api; tray = G.el('div', 'BM-tray'); const low = G.el('div', 'BM-low'), src = [[10, BAG], [1, COIN]].map(([v, h]) => api.drag(btn('BM-src', h), { targets: () => [tray], drop: t => { if (t) add(v); }, tap: () => add(v) }));
          low.append(G.el('div', 'K3-panel BM-num', base ? `${base}<span>${d > 0 ? '+' : '−'}</span><span class="BM-t">${COIN.repeat(Math.abs(d))}</span>` : n), ...src); host.append(tray, low);
        },
        ready: () => sum() > 0, check: () => sum() === n || (base && sum() === base ? 'start' : !bags ? 'noBag' : sum() < n ? 'short' : bags > need ? 'two' : 'extra'),
        reset: () => { bags = lo = 0; draw(); }, wrong: () => { bags = 1; lo = n > 18 ? 3 : n - 9; draw(); },
        solve: async fast => { bags = lo = 0; draw(); for (const v of [...Array(need).fill(10), ...Array(n % 10).fill(1)]) { add(v); if (!fast) { G.sfx('pop'); await c.nap(380); } } },
        ask: () => c.say(base ? [P.had, N[base], d > 0 ? P.plus : P.minus, N[Math.abs(d)], P.now] : [P.build, N[n]]),
        explain: async r => { await c.lit(tray, [P.got, N[sum()]]); await c.say(P[r]); await c.say(base ? P.step : [P.left, P.right]); }, brief: () => c.say(base ? calc(base, d) : fact(n)),
        after: async () => { await c.lit(tray, base ? [P.know, ...calc(base, d)] : fact(n)); if (!base && n > 10) await c.say(unit(n)); },
      });
    };
    // Chữ số đang sáng nghĩa là gì
    const digitQ = ([n, side]) => () => {
      const L = side === 'left', k = n % 10, s = G.el('div', 'K3-panel BM-big', [...String(n)].map((x, i) => `<span class="${(i === 0) === L ? 'on' : ''}">${x}</span>`).join(''));
      const opts = n === 20 ? [20, 2, 10] : L ? [10, 1, k > 1 ? k : 2] : [k, 10, k > 1 ? 1 : 2];
      return c.choice({
        key: `chu-so-${n}-${L ? 'trai' : 'phai'}`, label: `Chữ số bên ${L ? 'trái' : 'phải'} của số ${n}`, scene: s, options: opts.map((x, i) => ({ x, ok: !i, cls: 'pic', html: card(pile(x)) })),
        ask: () => c.say(n === 11 ? [P.eleven, P.digit] : P.digit),
        explain: async (o, el) => { await c.lit(el, o.x < 10 ? (L ? P.pickCoin : [P.chose, N[o.x]]) : n === 20 ? P.pickOne : P.pickBag); await c.lit(s.querySelector('.on'), P[side]); },
        brief: () => c.say(P[side]), after: () => c.say([P[side], fact(n), unit(n)]),
      });
    };
    // So với mười lăm
    const sortQ = () => c.sort({
      key: 'hon-kem-15', label: 'Ít hơn hay nhiều hơn 15', skill: 'so.sosanh',
      bins: [{ id: 0, html: `<span class="K3-p">${pic(coin(50, 72, 20))}</span>Ít hơn 15` }, { id: 1, html: `<span class="K3-p">${pic([[20, 78], [50, 78], [80, 78], [35, 50], [65, 50], [50, 22]].map(([x, y]) => coin(x, y, 18)).join(''))}</span>Nhiều hơn 15` }],
      items: [one([7, 8, 9]), one([11, 12, 13, 14]), ...some([16, 17, 18, 19], 2), 20].map(n => ({ n, bin: n > 15 ? 1 : 0, html: card(pile(n)) })),
      ask: () => c.say(P.sort), explain: async (it, b, api) => { await c.lit(api.el, it.n < 10 ? P.noTen : it.n === 20 ? P.twoTen : it.bin ? P.more5 : P.less5); await c.say([N[it.n], it.bin ? P.gt : P.lt, N[15]]); },
      brief: it => c.say([N[it.n], it.bin ? P.gt : P.lt, N[15]]), placed: it => c.say(N[it.n]),
    });
    // Ba manh mối, một hòm
    const clueQ = ([k, a, b, low, high]) => () => {
      const s = G.el('div', 'Q-stack'), cl = G.el('div', 'BM-cl', `<div class="K3-panel">${BAG}<span>1</span></div><div class="K3-panel">${COIN}<span>&gt; ${a}</span></div><div class="K3-panel">${COIN}<span>&lt; ${b}</span></div>`), row = G.el('div', 'BM-ch'), chip = [...cl.children];
      s.style.paddingBottom = '120px'; s.style.boxSizing = 'border-box'; s.style.gap = '56px'; s.append(cl, row);
      const T = G.shuffle([10 + k, k, 10 + low, 10 + high, 20]).map(n => { const el = btn('', chest(n)); row.append(el); return { el, n, ok: n === 10 + k }; });
      const why = async t => {
        if (t.n < 10) return c.lit([t.el, chip[0]], P.n1); if (t.n === 20) return c.lit([t.el, chip[0]], P.n20);
        const m = t.n - 10 <= a; await c.say([P.loose, N[t.n - 10]]); await c.lit([t.el, chip[m ? 1 : 2]], m ? [P.notMore, N[a]] : [P.notLess, N[b]]);
      };
      return c.tap({
        key: 'manh-moi-' + (10 + k), label: `Manh mối: 1 túi, đồng lẻ hơn ${a}, kém ${b}`, scene: s, targets: T, reshuffle: () => G.shuffle(T).forEach(t => row.append(t.el)),
        ask: async () => { await c.say(P.clue); await c.lit(chip[0], P.c1); await c.lit(chip[1], [P.c2, N[a]]); await c.lit(chip[2], [P.c3, N[b]]); },
        explain: async t => { await c.say([P.chose, N[t.n]]); await why(t); }, brief: why, found: t => { t.el.innerHTML = chest(t.n, true); return c.nap(400); }, after: () => c.say(fact(10 + k)),
      });
    };
    // Hai hòm dán sai số: một hòm quên túi, một hòm lệch một đồng
    const labelQ = () => {
      const g = G.el('div', 'BM-gr'), L = some([12, 13, 14, 15, 16, 17, 18], 6), T = L.map((n, i) => ({ n, ok: i < 2, lab: i === 0 ? n - 10 : i === 1 ? n + one([-1, 1]) : n, el: btn('', '') }));
      T.forEach(t => { t.el.innerHTML = svg(pile(t.n)) + `<b>${t.lab}</b>`; }); G.shuffle(T).forEach(t => g.append(t.el));
      return c.tap({
        key: 'nhan-sai', label: 'Tìm hai hòm dán sai số', scene: g, targets: T, reshuffle: () => G.shuffle(T).forEach(t => g.append(t.el)),
        ask: () => c.say(P.label), explain: async t => { await c.lit(t.el, P.good); await c.say(fact(t.n)); }, brief: t => c.say(fact(t.n)),
        found: async t => { await c.say(P.fixed); const b = t.el.querySelector('b'); b.textContent = t.n; b.className = 'new'; await c.say(fact(t.n)); },
      });
    };
    // Phải mở túi mới đủ đồng lẻ để đưa
    const giveQ = ([s, g]) => () => {
      let own, dish, A, bags, lo, out;
      const draw = () => {
        own.innerHTML = dish.innerHTML = '';
        for (let i = 0; i < bags; i++) own.append(A.on(btn('BM-b', BAG), () => { bags--; lo += 10; draw(); }));
        const mk = (box, n, to, mv) => { for (let i = 0; i < n; i++) box.append(A.drag(btn('BM-c', COIN), { targets: () => [to], drop: t => { if (t) mv(); }, tap: mv })); };
        mk(own, lo, dish, () => { if (out < 9) { lo--; out++; draw(); } }); mk(dish, out, own, () => { lo++; out--; draw(); });
      };
      const reset = () => { bags = s / 10 | 0; lo = s % 10; out = 0; draw(); };
      return c.make({
        key: `mo-tui-${s}-${g}`, label: `Mở túi: ${s} − ${g}`,
        build(host, api) { A = api; own = G.el('div', 'BM-own'); dish = G.el('div', 'BM-dish'); const side = G.el('div', 'BM-side', `<div class="K3-panel BM-ask"><svg viewBox="0 -14 160 124">${DRAGON}</svg><b>${g}</b>${COIN}</div>`), pl = G.el('div', 'BM-pl'); side.append(dish); pl.append(own, side); host.append(pl); reset(); },
        check: () => out === g || (!out ? 'none' : out < g ? 'short' : 'over'), reset, wrong: () => { reset(); bags--; lo += 9; out = 1; draw(); },
        solve: async fast => { reset(); if (lo < g) { if (!fast) await c.say(P.opened); bags--; lo += 10; draw(); } while (out < g) { lo--; out++; draw(); if (!fast) { G.sfx('pop'); await c.nap(350); } } },
        ask: () => c.say([P.give, N[g], P.open]), explain: async r => { await c.say(r === 'none' ? P.none : [P.gave, N[out]]); if (r !== 'none') await c.say(P[r]); if (r !== 'over') await c.say(P.open); }, brief: () => c.say([P.give, N[g]]),
        after: () => c.lit(own, calc(s, -g)),
      });
    };
    // Xếp ít đến nhiều, lẫn hình và chữ số
    const orderQ = () => {
      const v = [one([7, 8, 9]), one([11, 12, 13]), one([14, 15, 16, 17]), 20], num = one([1, 2]);
      return c.order({
        key: 'xep-' + v.slice(0, 3).join('-'), label: 'Xếp ' + v.join(', ') + ' từ ít đến nhiều', skill: 'so.sosanh', slots: ['', '', '', ''], slotSize: [160, 160], items: v.map((n, pos) => ({ n, pos, cls: 'pic', html: card(pos === num ? numeral(n) : pile(n)) })),
        ask: () => c.say(P.order), explain: async (it, pos) => { await c.say([P.chose, N[it.n]]); await c.say(!pos ? P.oNone : it.n === 20 ? P.oTwo : P.oSame); }, brief: (it, pos) => c.say([N[it.n], P.gt, N[v[pos]]]),
        placed: it => c.say(N[it.n]), after: () => c.say(P.oKnow),
      });
    };

    if (lv === 1) return [bagQ(one([11, 12, 13])), numQ(one([12, 13, 14, 15])), moreQ(one([[11, 8], [12, 9], [13, 7], [11, 9], [12, 7]])), findQ(one([11, 12, 13, 14, 15])), bagQ(one([14, 15]))];
    if (lv === 2) return [buildQ(one([12, 13, 14, 15])), numQ(one([16, 17, 18, 19])), digitQ([one([12, 13, 14, 15, 16, 17]), one(['left', 'right'])]), sortQ, buildQ(one([16, 17, 18, 19])), buildQ(one([10, 11, 20]))];
    return [labelQ, clueQ(one([[5, 3, 6, 2, 8], [4, 2, 6, 1, 7], [6, 4, 7, 3, 9], [7, 5, 8, 4, 9], [3, 1, 5, 1, 8], [8, 6, 9, 5, 9]])), digitQ(one([[11, 'left'], [11, 'right'], [20, 'left']])), giveQ(one([[20, 3], [20, 4], [20, 6], [12, 5], [13, 6], [11, 4], [12, 4]])), orderQ, (([b, d]) => buildQ(b + d, b, d))(one([[14, 2], [15, 3], [12, 4], [16, 2], [18, 2], [20, -1], [20, -2], [17, -3]]))];
  }

  G.Q.add({
    id: 'bomuoi', area: 'so', skill: 'so.chuc', trains: ['so.chuc', 'so.sosanh'],
    title: 'Kho Báu Bó Mười', icon: '💰', who: '🐲',
    story: (h, s) => `${h} ơi, ${s} ơi! Vàng rơi khắp hang rồi. Giúp Rồng Con xếp lại với!`,
    goals: ['Mình gom mười đồng vào một túi nhé.', 'Mình xếp số bằng túi mười và đồng lẻ nhé.', 'Thử thách khó đây! Mình tìm hòm sai và số bí mật nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].flatMap(n => n === 10 ? [fact(n)] : [fact(n), unit(n)])],
  });
})();


// ===== Nhiệm vụ "Rạp Bóng Nắng" (bong) — ngày đêm, thời tiết và quần áo, bóng nắng, Trái Đất quay =====
(function () {
  const { EN, card, stars } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const pick = a => a[Math.random() * a.length | 0];

  // ---- Diễn viên: chân ở (0,0), cao khoảng 130. Bóng là chính hình này tô một màu rồi ngả xuống đất.
  const beast = (col, ears, tail) => `${tail || ''}${ears}<ellipse cx="0" cy="-30" rx="30" ry="32" fill="${col}" ${S}/><circle cx="0" cy="-78" r="29" fill="${col}" ${S}/><circle cx="-11" cy="-82" r="4.5" fill="${K}"/><circle cx="11" cy="-82" r="4.5" fill="${K}"/><path d="M-9 -68q9 9 18 0" fill="none" ${S}/><ellipse cx="0" cy="-26" rx="15" ry="18" fill="#fff" opacity=".7"/>`;
  const ACT = {
    meo: beast('#ffb14d', `<path d="M-28 -86L-26 -126L-4 -104zM28 -86L26 -126L4 -104z" fill="#ffb14d" ${S}/>`, `<path d="M22 -8q42 4 34 -44q-1 -10 -10 -6q4 32 -22 30z" fill="#ffb14d" ${S}/>`),
    tho: beast('#f3e9ff', `${[-1, 1].map(d => `<ellipse cx="${d * 19}" cy="-120" rx="11" ry="31" fill="#f3e9ff" ${S} transform="rotate(${d * 13} ${d * 19} -120)"/>`).join('')}`),
    gau: beast('#b9855a', `<circle cx="-23" cy="-102" r="13" fill="#b9855a" ${S}/><circle cx="23" cy="-102" r="13" fill="#b9855a" ${S}/>`),
    cay: `<path d="M-9 0V-60H9V0z" fill="#8b5a35" ${S}/><path d="M-30 -48a27 27 0 0 1-8 -50a30 30 0 0 1 40 -32a29 29 0 0 1 40 34a26 26 0 0 1-12 48z" fill="#4fbf4a" ${S}/>`,
    thong: `<path d="M-8 0V-30H8V0z" fill="#8b5a35" ${S}/><path d="M0 -134L26 -92H14L36 -58H20L44 -22H-44L-20 -58H-36L-14 -92H-26z" fill="#2f8f5a" ${S}/>`,
    hoa: `<path d="M-4 0V-80H4V0z" fill="#3f9a4a" ${S}/><path d="M0 -22q-34 2 -38 -26q32 -4 38 26zM0 -22q34 2 38 -26q-32 -4 -38 26z" fill="#63c755" ${S}/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-22" r="16" fill="#ff8fb8" ${S} transform="translate(0 -96) rotate(${a})"/>`).join('')}<circle cx="0" cy="-96" r="13" fill="#ffd23f" ${S}/>`,
  };
  const SETS = [['meo', 'tho', 'gau'], ['cay', 'thong', 'hoa']];
  const len = s => { const a = Math.abs(s); return -Math.sign(s) * (a <= 1 ? .9 * a : .9 + (a - 1)); };           // s: -2 Mặt Trời thấp bên trái, 0 trên cao, 2 thấp bên phải
  const shM = (s, f = 1, d = .3) => `matrix(1 0 ${(-len(s) * f).toFixed(3)} -${d} 0 0)`;
  const shade = (k, s, f, d) => `<g class="BO-sh" transform="${shM(s, f, d)}">${ACT[k]}</g>`;
  const SUN = `${Array.from({ length: 12 }, (_, i) => `<path d="M50 3v11" stroke="#ff9d00" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="31" fill="#ffd23f" stroke="${K}" stroke-width="4"/>`;
  const MOON = `<path d="M58 12a38 38 0 1 0 30 58a32 32 0 0 1-30 -58z" fill="#fff3c4" stroke="${K}" stroke-width="4"/><path d="M76 14l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="#ffd23f" stroke="${K}" stroke-width="2.5"/>`;
  const svg = (w, h, a) => `<svg viewBox="0 0 ${w} ${h}"${w > 400 ? ' preserveAspectRatio="xMidYMid slice"' : ''}>${a}</svg>`, at = (a, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${a}</g>`;
  const box = (sky, a) => `<rect x="1" y="1" width="98" height="98" rx="15" fill="${sky}"/>${a}`;
  const GR = (c = '#8fd977') => `<path d="M1 66q49-10 98 0v18a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="${c}"/>`;
  // cảnh nhỏ trên thẻ; sh = vị trí Mặt Trời tạo ra bóng (null: không có bóng)
  const mini = (k, s, sh, noSun) => box('#bfe9ff', GR() + (noSun ? '' : at(SUN, 50 + s * 18 - 13, 1 + s * s * 5, .26)) + (sh == null ? '' : at(shade(k, sh, .52), 50, 76, .33)) + at(ACT[k], 50, 76, .33));

  // ---- Thời tiết và quần áo (búp bê 200x300)
  const flake = (x, y) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#fff" stroke-width="2.4"/>`;
  const cloud = (x, y, k, c) => at(`<path d="M10 40a16 16 0 0 1 4-31a22 22 0 0 1 40-2a17 17 0 0 1 8 33z" fill="${c}" stroke="${K}" stroke-width="3"/>`, x, y, k);
  const WX = {
    nang: { art: box('#8fdcff', at(SUN, 60, 5, .34) + GR('#ffe39a')), now: 'Trời đang nắng to.', need: 'Trời nắng to thì cần mũ rộng vành và kính râm.', wear: ['mu', 'kinh'], bad: ['aoam', 'khan'], label: 'nắng' },
    mua: { art: box('#8ea3c0', cloud(16, 8, 1, '#dfe6f2') + [18, 34, 50, 66, 82].map((x, i) => `<path d="M${x} ${54 + i % 2 * 8}l-5 14" stroke="#2f7fe0" stroke-width="5" stroke-linecap="round"/>`).join('') + `<ellipse cx="50" cy="88" rx="36" ry="7" fill="#4aa0ee"/>`), now: 'Trời đang mưa to.', need: 'Trời mưa thì cần áo mưa và ủng.', wear: ['aomua', 'ung'], bad: ['kinh', 'mu'], label: 'mưa' },
    lanh: { art: box('#7f9ed6', [[18, 18], [44, 12], [74, 20], [30, 40], [60, 38], [86, 46], [14, 58]].map(p => flake(...p)).join('') + GR('#fff') + at(ACT.thong, 81, 82, .36) + `<path d="M81 34l5 8h-10z" fill="#fff"/>`), now: 'Trời đang rất lạnh, có tuyết rơi.', need: 'Trời lạnh thì cần áo ấm và khăn len.', wear: ['aoam', 'khan'], bad: ['mu', 'kinh'], label: 'lạnh' },
  };
  const coat = (c, more) => `<path d="M66 136L34 206l20 10 16-30-6 60h72l-6-60 16 30 20-10-32-70q-34-14-68 0z" fill="${c}" ${S}/><path d="M100 134v112" ${S}/>${more}`;
  const boot = x => `<path d="M${x} 244h26v34h${x > 90 ? 14 : 0}q4 14-4 16H${x > 90 ? x : x - 14}q-6-12 4-16h${x > 90 ? 0 : 10}z" fill="#e2403a" ${S}/>`;
  const WEAR = {
    mu: { say: 'Mũ rộng vành để che nắng.', art: `<ellipse cx="100" cy="50" rx="74" ry="15" fill="#ffe08a" ${S}/><path d="M62 48q0-44 38-44t38 44q-38 12-76 0z" fill="#ffe08a" ${S}/><path d="M62 40q38 12 76 0" fill="none" stroke="#ff7a9c" stroke-width="9"/>`, vb: '20 -20 160 100' },
    kinh: { say: 'Kính râm để đỡ chói nắng.', art: `<path d="M54 78h92" ${S}/><rect x="60" y="70" width="34" height="25" rx="10" fill="#3b3360" ${S}/><rect x="106" y="70" width="34" height="25" rx="10" fill="#3b3360" ${S}/><path d="M68 76l8 0M114 76l8 0" stroke="#fff" stroke-width="4"/>`, vb: '46 40 108 86' },
    aomua: { say: 'Áo mưa giữ cho người khô.', art: coat('#ffd23f', `<path d="M50 142V76q0-60 50-60t50 60v66h-16V80q-2-34-34-34t-34 34v62z" fill="#ffd23f" ${S}/><circle cx="108" cy="166" r="4" fill="${K}"/><circle cx="108" cy="196" r="4" fill="${K}"/>`), vb: '10 10 180 245' },
    ung: { say: 'Ủng giữ cho chân khô.', art: boot(70) + boot(104), vb: '44 222 112 92' },
    aoam: { say: 'Áo khoác dày giữ ấm cho người.', art: coat('#5b7fe0', `<path d="M58 168h84M58 204h84" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>`), vb: '20 116 160 140' },
    khan: { say: 'Khăn len giữ ấm cho cổ.', art: `<path d="M106 140l28 4 4 66h-26z" fill="#ff6b8a" ${S}/><path d="M112 172h25M114 190h24" stroke="#fff" stroke-width="6"/><rect x="60" y="122" width="80" height="26" rx="13" fill="#ff6b8a" ${S}/>`, vb: '46 108 108 114' },
  };
  const LAYER = ['ung', 'aoam', 'aomua', 'khan', 'kinh', 'mu'];
  const doll = on => svg(200, 300, `<path d="M76 210h20v76H72zM104 210h20l4 76h-24z" fill="#ffd3ad" ${S}/><path d="M66 206h68l6 44h-36l-4-18-4 18H60z" fill="#6bb8ff" ${S}/><path d="M66 138L42 200l16 6 14-26-4 34h64l-4-34 14 26 16-6-24-62q-34-12-68 0z" fill="#8fe08a" ${S}/><circle cx="50" cy="204" r="10" fill="#ffd3ad" ${S}/><circle cx="150" cy="204" r="10" fill="#ffd3ad" ${S}/><circle cx="100" cy="84" r="46" fill="#ffd3ad" ${S}/><path d="M55 78q-2-46 45-46t45 46q-18-22-45-22T55 78z" fill="#4b3426" ${S}/><circle cx="83" cy="86" r="5" fill="${K}"/><circle cx="117" cy="86" r="5" fill="${K}"/><path d="M86 104q14 14 28 0" fill="none" ${S}/>${LAYER.filter(k => on.includes(k)).map(k => WEAR[k].art).join('')}`);

  // ---- Ngày và đêm
  const NIGHT = a => box('#2d2a63', [[14, 16], [34, 10], [60, 22], [84, 12], [88, 38], [20, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('') + a);
  const TIME = [
    { k: 'nangcao', d: 1, say: 'Mặt Trời chiếu sáng ngôi nhà.', art: box('#9fe0ff', at(SUN, 54, 2, .42) + GR() + `<path d="M20 78V54l20-16 20 16v24z" fill="#ff9f6b" ${S}/>`) },
    { k: 'dieu', d: 1, say: 'Các bạn thả diều dưới trời xanh.', art: box('#9fe0ff', GR() + `<path d="M62 10l20 22-20 26-18-26z" fill="#ff6b8a" ${S}/><path d="M62 58q-20 10-32 26" stroke="${K}" stroke-width="2.5" fill="none"/>` + at(ACT.gau, 26, 92, .32)) },
    { k: 'phoi', d: 1, say: 'Mẹ phơi quần áo dưới nắng.', art: box('#9fe0ff', at(SUN, 4, 2, .34) + GR() + `<path d="M10 42h80M12 40v48M88 40v48" ${S}/><path d="M24 42h22v26H24z" fill="#ff8fb8" ${S}/><path d="M56 42h20v32h-8V54h-4v20h-8z" fill="#5b7fe0" ${S}/>`) },
    { k: 'sao', d: 0, say: 'Bầu trời đầy sao.', art: NIGHT(GR('#3f6d5a') + at(MOON, 34, 12, .42)) },
    { k: 'den', d: 0, say: 'Đèn đường bật sáng vì trời tối.', art: NIGHT(GR('#3f6d5a') + `<path d="M50 40L24 88h52z" fill="#fff3a0" opacity=".75"/><path d="M80 92V28H50v10" fill="none" stroke="#c9c3dd" stroke-width="6"/><circle cx="50" cy="42" r="8" fill="#ffe14d" ${S}/>`) },
    { k: 'cu', d: 0, say: 'Cú mèo bay đi tìm mồi.', art: NIGHT(at(MOON, 62, 6, .3) + `<path d="M4 48q22-14 34 8M96 52q-22-14-34 6" stroke="#8a6a4a" stroke-width="13" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="60" rx="20" ry="26" fill="#a9805a" ${S}/><circle cx="42" cy="50" r="8" fill="#fff" ${S}/><circle cx="58" cy="50" r="8" fill="#fff" ${S}/><circle cx="42" cy="50" r="3" fill="${K}"/><circle cx="58" cy="50" r="3" fill="${K}"/><path d="M46 60h8l-4 7z" fill="#ffb000"/>`) },
  ];
  const WAKE = [
    { k: 'ga', d: 1, e: '🐓', say: 'Gà trống muốn gáy chào buổi sáng.' }, { k: 'ong', d: 1, e: '🐝', say: 'Bạn ong muốn đi hút mật ban ngày.' },
    { k: 'cu', d: 0, e: '🦉', say: 'Cú mèo muốn đi tìm mồi ban đêm.' }, { k: 'dom', d: 0, e: '🏮', say: 'Bạn đèn lồng muốn toả sáng trong đêm.' },
  ];
  const FEAT = { meo: 'Bóng của mèo có hai tai nhọn và cái đuôi.', tho: 'Bóng của thỏ có hai tai dài.', gau: 'Bóng của gấu có hai tai tròn.', cay: 'Bóng của cây này có tán tròn.', thong: 'Bóng của cây thông nhọn ở trên.', hoa: 'Bóng của hoa có thân mảnh và cánh tròn.' };

  const P = {
    eyes: 'Con nhớ nhé, đừng bao giờ nhìn thẳng vào Mặt Trời, hại mắt lắm.',
    pull: 'Con kéo Mặt Trời hoặc trăng sao lên bầu trời nhé.', sunDay: 'Có Mặt Trời chiếu sáng thì là ban ngày.', starNight: 'Trăng sao sáng, trời tối thì là ban đêm.',
    sort: 'Con xếp tranh vào rổ ban ngày hoặc ban đêm nhé.', dayWhy: 'Trong tranh trời sáng, nên là ban ngày.', nightWhy: 'Trong tranh trời tối, nên là ban đêm.',
    dress: 'Con chọn hai món hợp nhất, mặc cho bạn nhé.', unfit: 'Món này chưa hợp lúc này.', less: 'Bạn còn thiếu một món nữa.', guess: 'Con nhìn quần áo của bạn. Ngoài trời đang thế nào?', again: 'Con nhìn lại quần áo của bạn nhé.',
    cat: 'Mèo nóng quá! Con kéo Mặt Trời để bóng cây che mát cho mèo nhé.', noon: 'Con kéo Mặt Trời để bóng cây ngắn nhất nhé.',
    opp: 'Bóng luôn nằm phía đối diện Mặt Trời.', block: 'Cây chặn ánh nắng, nên phía sau cây có bóng.', same: 'Mặt Trời đang ở cùng phía với mèo, nên bóng đổ sang bên kia.', shortOf: 'Bóng còn ngắn, chưa tới chỗ mèo.',
    low: 'Mặt Trời ở thấp thì bóng dài.', high: 'Mặt Trời ở trên cao thì bóng ngắn.', mid: 'Mặt Trời ở lưng chừng thì bóng dài vừa.', cool: 'Mèo mát rồi! Mặt Trời một bên, bóng ở bên kia.',
    side: 'Mặt Trời ở đây. Bóng cây nào đúng?', sameCard: 'Bóng này nằm cùng phía với Mặt Trời, nên chưa đúng.', noCard: 'Trời nắng thì cây phải có bóng chứ.',
    who: 'Mặt Trời ở bên này. Bóng cây sẽ che mát cho bạn nào?', hot: 'Bạn này đứng cùng phía với Mặt Trời, nên vẫn bị nắng.',
    long: 'Mặt Trời ở đâu thì bóng cây dài nhất?', shape: 'Trên màn là bóng của ai?', notIt: 'Con so với bóng trên màn, hai bóng chưa giống nhau.', dark: 'Bóng giống hình viền của vật, nhưng không có màu.',
    ghost: 'Bóng này dài lắm. Con đặt Mặt Trời vào đúng chỗ tạo ra bóng nhé.', ghostSame: 'Mặt Trời và bóng đang ở cùng một phía. Phải đối diện mới đúng.', ghostHigh: 'Mặt Trời còn cao nên bóng chỉ tới đây. Bóng kia dài hơn.', ghostOk: 'Con biết vì bóng dài, Mặt Trời ở thấp phía đối diện.',
    toNight: 'Con quay Trái Đất để nhà mình vào ban đêm nhé.', toDay: 'Con quay Trái Đất để nhà mình vào ban ngày nhé.', isDay: 'Nhà mình đang hướng về Mặt Trời, nên là ban ngày.', isNight: 'Nhà mình đang quay lưng lại Mặt Trời, nên là ban đêm.', spin: 'Trái Đất tự quay, nên có ngày rồi có đêm.',
    farN: 'Nhà mình đang là ban ngày. Nhà bạn gấu ở phía bên kia thì sao?', farD: 'Nhà mình đang là ban đêm. Nhà bạn gấu ở phía bên kia thì sao?', half: 'Mặt Trời chỉ chiếu sáng một nửa Trái Đất.', gauLook: 'Con nhìn xem nhà gấu ở nửa sáng hay nửa tối.', gauN: 'Nhà gấu quay lưng lại Mặt Trời, nên là ban đêm.', gauD: 'Nhà gấu hướng về Mặt Trời, nên là ban ngày.',
    why: 'Vì sao có ngày và đêm?', w1: 'Vì Trái Đất tự quay.', w2: 'Vì mây che Mặt Trời.', w3: 'Vì Mặt Trời tắt đi.', w2no: 'Mây che thì trời âm u, nhưng vẫn là ban ngày.', w3no: 'Mặt Trời không tắt. Nó vẫn sáng ở phía bên kia Trái Đất.',
    order: 'Con xếp bóng cây theo thứ tự buổi sáng, buổi trưa, buổi chiều nhé.', o0: 'Buổi sáng, Mặt Trời ở thấp bên trái, nên bóng đổ sang phải.', o1: 'Buổi trưa, Mặt Trời ở trên cao, nên bóng rất ngắn.', o2: 'Buổi chiều, Mặt Trời ở thấp bên phải, nên bóng đổ sang trái.', s0: 'Buổi sáng, Mặt Trời ở thấp bên trái.', s1: 'Buổi trưa, Mặt Trời ở trên cao.', s2: 'Buổi chiều, Mặt Trời ở thấp bên phải.', c0: 'Bóng con chọn đổ sang phải.', c1: 'Bóng con chọn rất ngắn.', c2: 'Bóng con chọn đổ sang trái.',
    find: 'Có hai cái bóng bị vẽ sai. Con tìm giúp mình nhé.', fine: 'Bóng này đúng rồi. Nó đối diện Mặt Trời và giống hình.', badSide: 'Con tìm đúng rồi! Bóng này nằm cùng phía với Mặt Trời.', badShape: 'Con tìm đúng rồi! Bóng này là của bạn khác.',
    end: 'Màn diễn thành công! Con hiểu về nắng và bóng rồi đấy!',
  };
  const DAY = EN('day'), NGT = EN('night'), PART = [EN('morning'), EN('noon'), EN('afternoon')];

  const CSS = `
.BO-yard{position:relative;border:7px solid ${K};border-radius:30px;overflow:hidden;margin-right:112px;box-shadow:0 9px 0 rgba(43,33,64,.5);flex:none;background:#bfe9ff}
.BO-yard>svg{width:100%;height:100%;display:block}
.BO-yard.big{width:690px;height:476px;margin-right:76px}.BO-yard.mid{width:600px;height:414px}
.BO-sh{opacity:.5}.BO-lot .BO-sh{opacity:.72}.BO-sh *{fill:#2f3a5c!important;stroke:#2f3a5c!important;opacity:1!important}
.BO-sun{position:absolute;width:15.5%;height:22.4%;margin:-7.7% 0 0 -7.7%;padding:0;background:none;border:0;z-index:6}
.BO-sun svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 12px #fff2a0)}
button.BO-sun{cursor:grab}
.BO-who{position:absolute;width:112px;height:150px;background:none;border:0;padding:0;border-radius:26px}
.BO-who svg{width:100%;height:100%;overflow:visible}
.BO-rays{opacity:0;transition:opacity .4s}.BO-rays.on{opacity:1}
.BO-prop{width:124px;height:124px;border-radius:26px;background:#fffaf0;border:6px solid ${K};padding:8px;box-shadow:0 7px 0 ${K}}
.BO-prop svg{width:100%;height:100%;display:block}.BO-prop.on{opacity:.3!important}
.BO-dress{display:flex;gap:20px;align-items:center;margin-right:60px}.BO-col{display:flex;flex-direction:column;gap:26px}
.BO-room{position:relative;width:430px;height:500px;border-radius:30px;border:7px solid ${K};overflow:hidden;flex:none}
.BO-room>svg{position:absolute;inset:-4px;width:calc(100% + 8px);height:calc(100% + 8px)}.BO-room>div{position:absolute;left:50%;bottom:6px;width:300px;height:440px;transform:translateX(-50%)}.BO-room>div svg{width:100%;height:100%}
.BO-room.sm{width:380px;height:424px}.BO-room.sm>div{height:400px}
.BO-room.over,.BO-yard.over{box-shadow:0 0 0 12px #ffd23f}
.BO-guest{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);font-size:150px;line-height:1}
.BO-got{position:absolute;left:50%;top:14px;width:170px;height:170px;transform:translateX(-50%)}
.BO-screen{display:flex;gap:26px;align-items:center;justify-content:center;width:560px;height:390px;margin-right:100px;border-radius:24px;border:16px solid #8b4a2b;outline:6px solid ${K};background:radial-gradient(circle,#fffbe0 30%,#ffd98a)}
.BO-screen svg{height:330px;width:240px;overflow:visible}.BO-screen .BO-sh{opacity:.95}.BO-screen .alt{opacity:.45}
.K3-card.BO-spin{width:170px;min-width:0;height:112px;background:#8fd8ff;font-size:80px;line-height:1}
.BO-turn{transition:transform .5s}
.q_bong3 .K3-card.pic{width:226px;height:222px}.q_bong3 .K3-card.pic .K3-p{width:190px;height:190px}.q_bong3 .K3-card.pic.txt .K3-p{width:148px;height:148px}
.q_bong3 .K3-slot .K3-p{width:138px;height:138px}.q_bong3 .Q-item .K3-p{width:210px;height:210px}.q_bong3 .Q-item{height:250px;background:#fffaf0}
.BO-path{width:480px;height:206px;margin-right:60px;border:6px solid ${K};border-radius:26px;overflow:hidden;flex:none}.BO-path svg{width:100%;height:100%}.BO-path .s{opacity:.8;transition:opacity .3s}.BO-path .s.on{opacity:1}
.BO-lot{position:relative;width:690px;height:640px;border:7px solid ${K};border-radius:30px;overflow:hidden;margin-right:76px;flex:none}.BO-lot>svg{position:absolute;inset:0;width:100%;height:100%}
.BO-cells{position:absolute;left:14px;right:14px;top:170px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px}.BO-cells button{height:210px;background:none;border:0;padding:0;border-radius:26px}.BO-cells svg{width:100%;height:100%}
`;
  const drape = f => `<g ${f ? 'transform="translate(1280 0) scale(-1 1)"' : ''}><path d="M0 60h236q-10 260-120 420q-30 90-20 320H0z" fill="#d8344f" stroke="${K}" stroke-width="5"/>${[50, 104, 160].map(x => `<path d="M${x} 80q-4 260-${x * .5 | 0} 400V800" fill="none" stroke="#a81f3b" stroke-width="10" opacity=".6"/>`).join('')}<path d="M0 470q70 26 134-10" fill="none" stroke="#ffd23f" stroke-width="16"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="boBg" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#ffe9b0"/><stop offset="1" stop-color="#f0a860"/></radialGradient></defs><rect width="1280" height="800" fill="url(#boBg)"/><path d="M0 690h1280v110H0z" fill="#a9643a" stroke="${K}" stroke-width="5"/><path d="M0 726h1280M0 764h1280" stroke="#8b4a2b" stroke-width="4"/>${drape(0)}${drape(1)}${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 128} 0h128v50a64 44 0 0 1-128 0z" fill="${i % 2 ? '#e8506a' : '#d8344f'}" stroke="${K}" stroke-width="5"/>`).join('')}<path d="M0 6h1280" stroke="#ffd23f" stroke-width="14"/></svg>`;

  // ---- Sân khấu có Mặt Trời chạy theo vòng cung và bóng đổi theo (khung 710x490)
  const X0 = 355, Y0 = 356, sunX = s => X0 + s * 138, sunY = s => 64 + s * s * 38;
  function yard(c, kind, o = {}) {
    const el = G.el('div', 'BO-yard ' + (o.cls || 'mid'), svg(710, 490, `<rect width="710" height="490" fill="#8fdcff"/><linearGradient id="boDk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3c4" stop-opacity=".25"/><stop offset=".62" stop-color="#ffb066"/></linearGradient><rect class="dusk" width="710" height="490" fill="url(#boDk)" opacity="0"/>${cloud(200, 130, 1, '#fff')}${cloud(440, 150, .9, '#fff')}<path d="M0 316q355-44 710 0v174H0z" fill="#a6e082"/><path d="M0 316q355-44 710 0" fill="none" stroke="#5fae4a" stroke-width="6"/>
${o.path ? `<path d="M${[-2, -1.5, -1, -.5, 0, .5, 1, 1.5, 2].map(s => `${sunX(s)} ${sunY(s)}`).join('L')}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>${[-2, -1, 0, 1, 2].map(s => `<circle cx="${sunX(s)}" cy="${sunY(s)}" r="17" fill="#fff" opacity=".8"/>`).join('')}` : ''}
<g class="BO-rays"></g><g transform="translate(${X0} ${Y0}) scale(1.05)"><g class="sh"></g><g class="gh"></g>${ACT[kind]}</g>`));
    const sun = G.el(o.drag ? 'button' : 'div', 'BO-sun', svg(100, 100, SUN)); el.appendChild(sun);
    const q = x => el.querySelector(x), y = { el, sun, s: 0, shown: o.shown !== false };
    q('.sh').innerHTML = shade(kind, 0);
    y.set = s => {
      y.s = s; sun.style.left = sunX(s) / 7.1 + '%'; sun.style.top = sunY(s) / 4.9 + '%'; q('.dusk').setAttribute('opacity', (s * s * .24).toFixed(2));
      q('.sh').style.display = y.shown ? '' : 'none'; q('.sh .BO-sh').setAttribute('transform', shM(s)); if (y.moved) y.moved(s);
    };
    y.show = v => { y.shown = v; y.set(y.s); };
    y.ghost = s => { q('.gh').innerHTML = shade(kind, s); };
    y.go = async s => { const a = y.s; for (let i = 1; i <= 14; i++) { y.set(a + (s - a) * i / 14); await c.nap(40); } };
    y.rays = v => { const r = q('.BO-rays'), a = sunX(y.s), b = sunY(y.s); r.innerHTML = [-60, -30, 0].map(d => { const tx = X0 - Math.sign(y.s) * -44, ty = Y0 - 50 + d; return `<path d="M${a} ${b}L${tx} ${ty}" stroke="#fff6a8" stroke-width="8" stroke-linecap="round" stroke-dasharray="18 12"/>`; }).join(''); r.classList.toggle('on', v); };
    y.set(o.s || 0); return y;
  }
  // kéo Mặt Trời dọc vòng cung; thả tay thì về chấm gần nhất; chạm thì nhảy sang chấm kế
  function sunDrag(y, api) {
    api.drag(y.sun, { targets: () => [], drop: () => y.set(Math.round(y.s)), tap: () => y.set(y.s >= 2 ? -2 : Math.round(y.s) + 1) });
    y.sun.addEventListener('pointermove', e => { if (!y.sun.classList.contains('Q-drag')) return; y.sun.style.transform = ''; const r = y.el.getBoundingClientRect(); y.set(Math.max(-2, Math.min(2, ((e.clientX - r.left) / r.width * 710 - X0) / 138))); });
  }
  // Trái Đất nhìn từ phía trên Bắc Cực, quay ngược chiều kim đồng hồ. a = 0: nhà hướng về Mặt Trời (bên trái)
  function globe(cls, bear, lit) {
    const home = (c, r) => `<g transform="rotate(${r}) translate(0 -148)"><path d="M-30 6V-30L0 -58L30 -30V6z" fill="${c}" ${S}/><path d="M-8 6v-22H8V6z" fill="#6b4a2f"/></g>`;
    const el = G.el('div', 'BO-yard ' + cls, svg(710, 490, `<rect width="710" height="490" fill="#1c1b4d"/>${stars(60, 490, 11)}${at(SUN, -30, 135, 2.2)}<g class="lt">${(bear ? [] : [150, 200, 245, 290, 340]).map(v => `<path d="M206 ${v}H250" stroke="#ffe680" stroke-width="8" stroke-linecap="round"/>`).join('')}</g><g transform="translate(450 245) scale(${bear ? .84 : 1})"><g class="BO-turn"><circle r="150" fill="#3fa9f5" ${S}/><path d="M-90-70q40-50 90-40 26 40-16 60-8 50-50 44-40-24-24-64zM30 20q54-30 90 6 0 60-54 86-46-20-36-92zM-70 60q40-10 60 30-16 40-44 28-30-24-16-58z" fill="#63c755" ${S}/>${home('#ff9f6b', -90)}${bear ? home('#b9855a', 90) + `<g transform="rotate(90) translate(0 -208) scale(.56)">${ACT.gau}</g>` : ''}</g><path class="nt" d="M0-216a216 216 0 0 1 0 432z" fill="#0d0b33" opacity="${lit ? .62 : 0}" style="transition:opacity .5s"/></g>`));
    const y = { el, a: 0, set(a) { y.a = a; el.querySelector('.BO-turn').style.transform = `rotate(${a}deg)`; }, day: () => Math.cos(y.a * Math.PI / 180) > 0, lit: v => { el.querySelector('.nt').style.opacity = v ? .62 : 0; } };
    return y;
  }

  function rounds(c, lv) {
    // ---- Mức 1
    const skyQ = () => {
      const T = pick(WAKE); let up = null, st, props;
      const put = v => { up = v; st.innerHTML = svg(100, 69, `<rect width="100" height="69" fill="${v === 1 ? '#8fdcff' : v === 0 ? '#2d2a63' : '#b9b2cc'}"/>${v === 0 ? [[10, 10], [24, 24], [80, 9], [90, 26], [70, 30], [32, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join('') : ''}<path d="M0 52q50-9 100 0v17H0z" fill="${v === 1 ? '#8fd977' : v === 0 ? '#3f6d5a' : '#8f9a90'}"/>`) + (v == null ? '' : `<div class="BO-got">${svg(100, 100, v ? SUN : MOON)}</div>`) + `<div class="BO-guest">${T.e}</div>`; props.forEach((p, i) => p.classList.toggle('on', (i ? 0 : 1) === v)); };
      return c.make({
        key: 'troi-' + T.k, label: T.d ? 'Làm trời ban ngày' : 'Làm trời ban đêm',
        build(host, api) {
          st = G.el('div', 'BO-yard mid'); const row = G.el('div', 'BO-col'); row.style.cssText = 'flex-direction:row;margin-right:112px';
          props = [SUN, MOON].map((a, i) => { const p = G.el('button', 'BO-prop', svg(100, 100, a)), v = i ? 0 : 1; return api.drag(p, { targets: () => [st], drop: t => t && put(v), tap: () => put(v) }); });
          row.append(...props); host.append(st, row); put(null);
        },
        ready: () => up !== null, check: () => up === T.d || 'sai', reset: () => put(null),
        solve: async f => { put(T.d); if (!f) await c.nap(900); }, wrong: () => put(1 - T.d),
        ask: () => c.say([T.say, P.pull]),
        explain: () => c.say([up ? P.sunDay : P.starNight, T.say]), brief: () => c.say(T.d ? P.sunDay : P.starNight),
        after: () => c.say([T.d ? P.sunDay : P.starNight, T.d ? DAY : NGT]),
      });
    };
    const room = (w, on, sm) => G.el('div', 'BO-room' + (sm ? ' sm' : ''), `<svg viewBox="4 4 92 92" preserveAspectRatio="none">${w ? WX[w].art : `<rect width="100" height="100" fill="#ffe6f0"/><path d="M0 84h100v16H0z" fill="#d9a06b"/>`}</svg><div>${doll(on)}</div>`);
    const dressQ = w => () => {
      const W = WX[w], ids = G.shuffle([...W.wear, ...W.bad]); let on = [], rm, btn;
      const draw = () => { rm.lastChild.innerHTML = doll(on); btn.forEach((b, i) => b.classList.toggle('on', on.includes(ids[i]))); };
      const flip = k => { on = on.includes(k) ? on.filter(x => x !== k) : [...on, k]; draw(); };
      return c.make({
        key: 'mac-' + w, label: `Chọn đồ khi trời ${W.label}`,
        build(host, api) {
          rm = room(w, []); btn = ids.map(k => { const [x, y, a, b] = WEAR[k].vb.split(' '); return api.drag(G.el('button', 'BO-prop', `<svg viewBox="${x} ${y} ${a} ${b}">${WEAR[k].art}</svg>`), { targets: () => [rm], drop: t => { if (t && !on.includes(k)) flip(k); }, tap: () => flip(k) }); });
          const L = G.el('div', 'BO-dress'), a = G.el('div', 'BO-col'), b = G.el('div', 'BO-col'); a.append(btn[0], btn[1]); b.append(btn[2], btn[3]); L.append(a, rm, b); host.append(L);
        },
        ready: () => on.length > 0, check: () => on.find(k => !W.wear.includes(k)) || on.length === 2 || 'less', reset: () => { on = []; draw(); },
        solve: async f => { on = []; draw(); for (const k of W.wear) { flip(k); if (!f) { G.sfx('pop'); await c.say(WEAR[k].say); } } }, wrong: () => { on = [W.wear[0], W.bad[0]]; draw(); },
        ask: () => c.say([W.now, P.dress]),
        explain: async r => { if (r === 'less') await c.say(P.less); else await c.lit(btn[ids.indexOf(r)], [WEAR[r].say, W.now, P.unfit]); }, brief: () => c.say(W.need),
        after: () => c.say(w === 'nang' ? [W.need, P.eyes] : W.need),
      });
    };
    const guessQ = w => () => c.choice({
      key: 'doan-' + w, label: `Nhìn quần áo đoán trời ${WX[w].label}`, scene: Object.assign(room(null, WX[w].wear, true), { style: 'margin-right:60px' }),
      options: ['nang', 'mua', 'lanh'].map(k => ({ k, ok: k === w, cls: 'pic', html: card(WX[k].art) })),
      ask: () => c.say(P.guess), explain: o => c.say([WX[o.k].need, P.again]), brief: () => c.say(WX[w].need), after: () => c.say([WX[w].now, WX[w].need]),
    });
    const sortQ = () => {
      const of = d => G.shuffle(TIME.filter(t => t.d === d)).slice(0, 2), why = it => it.bin ? P.dayWhy : P.nightWhy;
      return c.sort({
        key: 'ngaydem', label: 'Xếp tranh ban ngày, ban đêm',
        bins: [{ id: 1, html: card(SUN, 'Ngày') }, { id: 0, html: card(MOON, 'Đêm') }], items: [...of(1), ...of(0)].map(t => ({ bin: t.d, t, html: card(t.art) })),
        ask: () => c.say(P.sort), show: it => c.say(it.t.say), explain: (it, b, api) => c.lit(api.el, why(it)), after: () => c.say([DAY, NGT]),
      });
    };

    // ---- Mức 2
    const catQ = () => {
      const k = pick([-2, 2]), cx = X0 - Math.sign(k) * 178; let y, cat;
      return c.make({
        key: 'chemeo-' + (k < 0 ? 'phai' : 'trai'), label: 'Kéo Mặt Trời để bóng che mèo',
        build(host, api) {
          y = yard(c, 'cay', { cls: 'big', path: 1, drag: 1 }); host.append(y.el);
          cat = G.el('div', 'BO-who'); cat.style.cssText = `left:${cx / 7.1 - 7}%;top:56%;width:100px;height:134px`; y.el.appendChild(cat);
          y.moved = s => { const ok = Math.abs(s - k) < .4; if (cat._ok === ok) return; cat._ok = ok; cat.innerHTML = svg(120, 150, at(ACT.meo, 60, 142, 1) + (ok ? '<text x="84" y="34" font-size="40">💙</text>' : '<text x="84" y="40" font-size="40">💦</text>')); };
          sunDrag(y, api); y.set(0);
        },
        check: () => { const s = Math.round(y.s); return s === k || (s * k < 0 ? 'same' : 'shortOf'); }, reset: () => { y.rays(false); y.set(0); },
        solve: async f => { if (f) y.set(k); else await y.go(k); }, wrong: () => y.set(pick([-k, 0, k / 2])),
        ask: () => c.say(P.cat),
        explain: async r => { if (r === 'same') { y.rays(true); await c.say([P.same, P.opp]); } else await c.say([P.shortOf, P.low]); }, brief: () => c.say([P.opp, P.low]),
        after: async () => { y.rays(true); await c.say([P.cool, P.eyes]); },
      });
    };
    const noonQ = () => {
      const kind = pick(['cay', 'thong']), s0 = pick([-2, 2]); let y;
      return c.make({
        key: 'ngan', label: 'Kéo Mặt Trời để bóng ngắn nhất', build(host, api) { y = yard(c, kind, { cls: 'big', path: 1, drag: 1, s: s0 }); host.append(y.el); sunDrag(y, api); },
        check: () => Math.round(y.s) === 0 || Math.abs(Math.round(y.s)), reset: () => y.set(s0), solve: async f => { if (f) y.set(0); else await y.go(0); }, wrong: () => y.set(pick([-1, 1, s0])),
        ask: () => c.say(P.noon), explain: r => c.say([r === 2 ? P.low : P.mid, P.high]), brief: () => c.say(P.high), after: () => c.say([P.high, PART[1]]),
      });
    };
    const sideQ = () => {
      const s = pick([-1.6, 1.6]), kind = pick(['cay', 'thong']), y = yard(c, kind, { s, shown: false });
      const teach = async t => { y.show(true); y.rays(true); await c.say(t); };
      return c.choice({
        key: 'doidien-' + (s < 0 ? 'trai' : 'phai'), label: 'Bóng nằm phía đối diện Mặt Trời', scene: y.el,
        options: [{ sh: s, ok: true }, { sh: -s, t: 'sameCard' }, { sh: null, t: 'noCard' }].map(o => ({ ...o, cls: 'pic', html: card(mini(kind, s, o.sh)) })),
        ask: () => c.say(P.side), explain: async o => { await c.say(P[o.t]); y.rays(true); await c.say(P.block); y.rays(false); }, brief: () => teach(P.opp), after: () => teach([P.block, P.opp]),
      });
    };
    const shadeQ = () => {
      let s = pick([-2, 2]); const y = yard(c, 'cay', { cls: 'big', s, shown: false }), ks = G.shuffle(['meo', 'tho', 'gau']);
      const T = [170, -130, -262].map((d, i) => { const el = G.el('button', 'BO-who', svg(120, 160, at(ACT[ks[i]], 60, 152, .95))); y.el.appendChild(el); return { el, d, ok: !i }; });
      const place = () => T.forEach(t => { t.el.style.left = `calc(${(X0 - Math.sign(s) * t.d) / 7.1}% - 56px)`; t.el.style.top = '54%'; }); place();
      return c.tap({
        key: 'bongram', label: 'Đoán ai được bóng cây che', scene: y.el, targets: T, reshuffle: () => { s = -s; y.rays(false); y.show(false); y.set(s); place(); },
        ask: () => c.say(P.who), explain: async t => { await c.lit(t.el, P.hot); y.show(true); y.rays(true); await c.say(P.opp); }, after: async () => { y.show(true); y.rays(true); await c.say(P.block); },
      });
    };
    const longQ = () => {
      const d = pick([-1, 1]), kind = pick(['cay', 'thong']), y = yard(c, kind, { shown: false }), W = [P.high, P.mid, P.low]; y.sun.style.visibility = 'hidden';
      const demo = async n => { y.sun.style.visibility = ''; y.show(true); await y.go(n * d); await c.say(W[n]); };
      return c.choice({
        key: 'dainhat', label: 'Mặt Trời thấp thì bóng dài nhất', scene: y.el, options: [2, 1, 0].map(n => ({ n, ok: n === 2, cls: 'pic', html: card(mini(kind, n * d, null)) })),
        ask: () => c.say(P.long), explain: async o => { await demo(o.n); await c.nap(400); y.show(false); y.sun.style.visibility = 'hidden'; }, brief: () => demo(2), after: () => demo(2),
      });
    };
    const shapeQ = () => {
      const set = pick(SETS), k = pick(set), sil = (x, cls = '') => `<svg class="${cls}" viewBox="-60 -160 120 165"><g class="BO-sh">${ACT[x]}</g></svg>`, sc = G.el('div', 'BO-screen', sil(k));
      return c.choice({
        key: 'bongai-' + k, label: 'Nhận ra bóng của vật', scene: sc, options: set.map(x => ({ x, ok: x === k, cls: 'pic', html: card(at(ACT[x], 50, 93, .58)) })),
        ask: () => c.say(P.shape), explain: async o => { sc.innerHTML = sil(k) + sil(o.x, 'alt'); await c.say([FEAT[o.x], P.notIt]); sc.innerHTML = sil(k); }, brief: () => c.say(FEAT[k]), after: () => c.say([FEAT[k], P.dark]),
      });
    };

    // ---- Mức 3
    const ghostQ = () => {
      const k = pick([-2, 2]), kind = pick(['cay', 'thong', 'hoa', 'gau']); let y;
      return c.make({
        key: 'timnang-' + (k < 0 ? 'trai' : 'phai'), label: 'Nhìn bóng, đặt Mặt Trời', build(host, api) { y = yard(c, kind, { cls: 'big', path: 1, drag: 1, shown: false }); y.ghost(k); host.append(y.el); sunDrag(y, api); },
        check: () => { const s = Math.round(y.s); return s === k || (s * k < 0 ? 'ghostSame' : 'ghostHigh'); }, reset: () => { y.rays(false); y.show(false); y.set(0); },
        solve: async f => { if (f) y.set(k); else await y.go(k); }, wrong: () => y.set(pick([-k, 0, k / 2])),
        ask: () => c.say(P.ghost), explain: async r => { y.show(true); y.rays(true); await c.say(P[r]); }, brief: () => c.say([P.opp, P.low]), after: async () => { y.rays(true); await c.say([P.ghostOk, P.eyes]); },
      });
    };
    const spinQ = () => {
      const want = pick([0, 1]), a0 = want ? 180 : 0; let y;
      return c.make({
        key: 'quay-' + (want ? 'ngay' : 'dem'), label: `Quay Trái Đất tới ban ${want ? 'ngày' : 'đêm'}`,
        build(host, api) { y = globe('big', false, true); y.set(a0); host.append(y.el); const b = G.el('button', 'K3-card BO-spin', '↺'); b.setAttribute('aria-label', 'Quay'); api.row.appendChild(api.on(b, () => y.set(y.a - 60))); },
        check: () => +y.day() === want || 'sai', reset: () => y.set(a0), solve: async f => { if (f) return y.set(a0 - 180); y.set(a0); for (let i = 1; i < 4; i++) { y.set(a0 - 60 * i); await c.nap(650); } }, wrong: () => y.set(a0 - 60),
        ask: () => c.say(want ? P.toDay : P.toNight), explain: () => c.say(want ? P.isNight : P.isDay), brief: () => c.say(P.half), after: () => c.say([want ? P.isDay : P.isNight, P.spin]),
      });
    };
    const farQ = () => {
      const me = pick([0, 1]), y = globe('mid', true, false); y.set(me ? 0 : -180);
      const teach = async () => { y.lit(true); await c.say([P.half, me ? P.gauN : P.gauD]); };
      return c.choice({
        key: 'benkia-' + (me ? 'dem' : 'ngay'), label: 'Bên kia Trái Đất là ngày hay đêm', scene: y.el, options: [1, 0].map(d => ({ d, ok: d !== me, cls: 'pic txt', html: card(TIME[d ? 0 : 3].art, d ? 'Ngày' : 'Đêm') })),
        ask: () => c.say(me ? P.farN : P.farD), explain: async () => { y.lit(true); await c.say([P.half, P.gauLook]); }, brief: teach, after: async () => { await teach(); await c.say(me ? NGT : DAY); },
      });
    };
    const orderQ = () => {
      const kind = pick(['cay', 'thong']), sc = G.el('div', 'BO-path', svg(480, 206, `<rect width="480" height="206" fill="#9fe0ff"/><path d="M0 160q240-26 480 0v46H0z" fill="#a6e082"/><path d="M84 116Q240-40 396 116" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/>${[[40, 78], [198, 2], [356, 78]].map(([x, y]) => `<g class="s">${at(SUN, x, y, .84)}</g>`).join('')}${at(ACT[kind], 240, 192, .74)}`)), suns = [...sc.querySelectorAll('.s')];
      const lit = async (p, t) => { suns[p].classList.add('on'); await c.say(t); suns[p].classList.remove('on'); };
      return c.order({
        key: 'bongngay', label: 'Bóng sáng, trưa, chiều', scene: sc, slots: ['morning', 'noon', 'afternoon'], slotSize: [150, 146], items: [-2, 0, 2].map((s, pos) => ({ pos, cls: 'pic', html: card(mini(kind, s, s, true)) })),
        ask: () => c.say(P.order), explain: async (it, p) => { await c.say(P['c' + it.pos]); await lit(p, P['s' + p]); }, brief: (it, p) => lit(p, P['o' + p]), placed: (it, p) => lit(p, PART[p]), after: () => c.say([P.o0, P.o1, P.o2]),
      });
    };
    const wrongQ = () => {
      const s = pick([-1, 1]), box = G.el('div', 'BO-lot', svg(700, 640, `<rect width="700" height="640" fill="#9fe0ff"/><path d="M0 178q350-40 700 0v462H0z" fill="#a6e082"/>${cloud(300, 40, 1.3, '#fff')}${at(SUN, s < 0 ? 24 : 536, 8, 1.4)}`)), cells = G.el('div', 'BO-cells'); box.appendChild(cells);
      const ks = G.shuffle(Object.keys(ACT)), swap = { meo: 'thong', tho: 'thong', gau: 'thong', cay: 'tho', thong: 'tho', hoa: 'meo' };
      const T = ks.map((k, i) => { const why = ['badSide', 'badShape'][i], el = G.el('button', '', svg(220, 210, at(shade(i === 1 ? swap[k] : k, i ? s : -s, .62, .6) + ACT[k], 110, 128, .8))); return { el, ok: !!why, why }; });
      const place = () => G.shuffle(T).forEach(t => cells.appendChild(t.el)); place();
      return c.tap({
        key: 'bongsai', label: 'Tìm hai cái bóng sai', scene: box, targets: T, reshuffle: place,
        ask: () => c.say(P.find), explain: t => c.lit(t.el, P.fine), found: t => c.say(P[t.why]), after: () => c.say([P.opp, P.dark]),
      });
    };
    const whyQ = () => {
      const E = `<circle cx="50" cy="52" r="32" fill="#3fa9f5" ${S}/><path d="M30 40q14-16 26-8 4 14-12 20-14 0-14-12zM54 60q16-8 20 4-4 16-18 14z" fill="#63c755"/><path d="M10 40a42 42 0 0 1 76-8" fill="none" stroke="#ff7a3c" stroke-width="7" stroke-linecap="round"/><path d="M4 28l6 20 16-12z" fill="#ff7a3c"/>`;
      const OFF = at(SUN, 8, 8, .84).replace(/#ff9d00/g, '#9a95ab').replace('#ffd23f', '#b9b4c8') + `<path d="M34 48q5 5 10 0M56 48q5 5 10 0" fill="none" ${S}/>`;
      return c.choice({
        key: 'visao', label: 'Vì sao có ngày và đêm', options: [{ t: 'w1', a: E, ok: true }, { t: 'w2', a: at(SUN, 22, 0, .76) + cloud(6, 36, 1.2, '#fff') }, { t: 'w3', a: OFF }].map(o => ({ ...o, cls: 'pic', html: card(o.a) })),
        ask: async () => { await c.say(P.why); for (const e of [...c.main.querySelectorAll('.K3-cards .K3-card')]) await c.lit(e, P[e._o.t]); },
        explain: o => c.say(P[o.t + 'no']), brief: () => c.say(P.spin), after: () => c.say([P.w1, P.spin]),
      });
    };

    if (lv === 1) { const [a, b] = G.shuffle(['mua', 'lanh']); return [skyQ, dressQ('nang'), guessQ(a), dressQ(b), sortQ]; }
    if (lv === 2) return [catQ, sideQ, shadeQ, noonQ, longQ, shapeQ];
    return [ghostQ, spinQ, farQ, orderQ, wrongQ, whyQ];
  }

  G.Q.add({
    id: 'bong', area: 'kh', skill: 'kh.traidat', trains: ['kh.traidat', 'en.ngay'],
    title: 'Rạp Bóng Nắng', icon: '🌞', who: '🌞',
    story: (h, s) => `${h} ơi, ${s} ơi! Rạp Bóng Nắng sắp mở màn. Giúp mình dựng sân khấu nhé!`,
    goals: ['Mình tìm hiểu ngày, đêm và thời tiết nhé.', 'Mình khám phá bóng nắng nằm ở đâu, dài hay ngắn nhé.', 'Thử thách khó đây! Mình quay Trái Đất và tìm bóng sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(FEAT), ...Object.values(WX).flatMap(w => [w.now, w.need]), ...Object.values(WEAR).map(w => w.say), ...TIME.map(t => t.say), ...WAKE.map(t => t.say), DAY, NGT, ...PART],
  });
})();


// ===== Nhiệm vụ "Cân Kẹo Thăng Bằng" (cankeo) — tách gộp số trên chiếc cân nghiêng thật theo số kẹo =====
(function () {
  const { card } = G.K3, K = '#2b2140', N = G.NUM, W = 830, H = 420, ARM = 190, PY = 350;      // PY: độ cao trục cân
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (a, n) => G.shuffle([...a]).slice(0, n), sum = g => g.reduce((x, y) => x + y, 0);

  // ---------- câu đọc (số và phép tính là mảnh riêng, đọc nối)
  const P = {
    left: 'Số kẹo bên trái là', right: 'Số kẹo bên phải là', leftX: 'Bên trái là', rightX: 'Bên phải là', chose: 'Con chọn', less: 'Số viên còn thiếu là', more: 'Số viên bị thừa là',
    heavyL: 'Bên trái nhiều kẹo hơn nên nặng hơn.', heavyR: 'Bên phải nhiều kẹo hơn nên nặng hơn.', even: 'Hai bên bằng nhau nên cân thăng bằng.', see: 'Mình đặt lên cân xem nhé.',
    add: 'Con thêm kẹo vào bên phải cho hai bên bằng nhau nhé.', lock: 'Khối gỗ đang giữ cân. Con làm xong thì mình rút gỗ ra.', bag: 'Thêm túi kẹo nào thì cân thăng bằng?',
    miss: 'Thêm mấy viên nữa thì cân thăng bằng?', take: 'Bên phải bớt mấy viên thì cân thăng bằng?', sort: 'Đặt đĩa này lên cân thì cân thăng bằng hay nghiêng?',
    many: 'Con tìm hết những đĩa làm cân thăng bằng nhé.', ways: 'Có nhiều cách để được cùng một số.', own: 'Con xếp mười viên theo cách khác, có cả đỏ và xanh nhé.',
    zero: 'Phải có cả kẹo đỏ và kẹo xanh nhé.', same: 'Cách này giống hệt bên trái. Con đổi số kẹo mỗi màu nhé.', down: 'Kẹo đỏ bớt một viên thì kẹo xanh thêm một viên.', up: 'Kẹo đỏ thêm một viên thì kẹo xanh bớt một viên.',
    which: 'Rút gỗ ra thì cân sẽ thế nào?', bags: 'Mỗi túi to có mười viên kẹo.', end: 'Cân thăng bằng hết rồi! Con tách số và gộp số giỏi quá!',
  };
  const plus = (a, b) => `${N[a]} cộng ${N[b]}`, minus = (a, b) => `${N[a]} trừ ${N[b]}`, is = n => `bằng ${N[n]}.`, fact = (a, b) => [plus(a, b), is(a + b)];

  // ---------- kho câu
  const FIVE = [[1, 4], [2, 3], [3, 2], [4, 1]], EASY10 = [[7, 3], [8, 2], [9, 1]], OFF5 = [[1, 1], [2, 1], [3, 3], [4, 3]];
  const TEN = [[9, 1], [8, 2], [7, 3], [6, 4], [5, 5], [4, 6], [3, 7]], OFF10 = [[7, 2], [5, 4], [8, 3], [7, 5]], GAP = [[5, 3], [6, 3], [7, 2], [4, 3], [5, 4]], TAKE = [[9, 3], [8, 3], [10, 4], [7, 2], [9, 4]];
  const EQ = [[7, 3, 6, 4], [8, 2, 9, 1], [6, 4, 7, 3], [5, 5, 6, 4], [9, 2, 8, 3], [8, 4, 9, 3]], EQM = [[8, 5, 9, 4], [7, 5, 8, 4], [9, 3, 8, 4], [8, 3, 9, 2], [9, 4, 8, 5]];
  const WHICH = [[8, 5, 8, 3], [7, 3, 8, 2], [6, 4, 7, 5], [9, 3, 9, 4], [8, 4, 7, 5], [8, 4, 7, 3]], TW = [[14, 6], [15, 5], [16, 4], [17, 3], [18, 2], [13, 7]];
  const WAYS = { 10: [[[9, 1], [8, 2], [7, 3], [6, 4], [4, 6], [3, 7]], [[7, 2], [5, 4], [8, 3], [7, 5]]], 12: [[[9, 3], [8, 4], [7, 5], [6, 6]], [[8, 3], [9, 4], [7, 3], [9, 2]]] };
  const OWN = range(1, 9).map(a => [a, 10 - a]);

  // ---------- hình
  const RED = ['#ff5d73', '#ffb3bf'], BLUE = ['#3b9bf0', '#b5dcff'], GOLD = ['#ff9d2e', '#ffdc9c'];
  const sweet = ([a, b]) => `<path d="M12 18L2 8Q0 18 2 28zM28 18L38 8Q40 18 38 28z" fill="${b}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="18" r="11.5" fill="${a}" stroke="${K}" stroke-width="2.6"/><path d="M13 21Q20 12 27 15" stroke="${b}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const candy = c => `<svg viewBox="0 0 40 36">${sweet(c)}</svg>`, sack = `<svg viewBox="0 0 66 76"><path d="M18 20Q-2 44 6 66Q33 80 60 66Q68 44 48 20z" fill="#ffd23f" stroke="${K}" stroke-width="4"/><path d="M18 20L12 4Q33 12 54 4L48 20z" fill="#ffe99a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M16 21h34" stroke="#e2403a" stroke-width="6"/><text x="33" y="59" text-anchor="middle" font-size="29" font-weight="900" fill="${K}">10</text></svg>`;
  const bagPic = n => `<path d="M24 18Q0 50 10 88Q50 102 90 88Q100 50 76 18z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M24 18L18 2Q50 10 82 2L76 18z" fill="#b5dcff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${range(0, n - 1).map(i => { const cols = n > 4 ? 3 : 2, s = n > 4 ? .62 : .8; return `<g transform="translate(${50 + (i % cols - (Math.min(n, cols) - 1) / 2) * 42 * s - 20 * s} ${88 - 36 * s - Math.floor(i / cols) * 38 * s}) scale(${s})">${sweet(BLUE)}</g>`; }).join('')}`;
  const plate = (a, b) => `<svg viewBox="0 0 190 100">${[[a, RED, 0], [b, BLUE, 100]].map(([n, c, x]) => range(0, n - 1).map(i => `<g transform="translate(${x + (n === 1 ? 24 : 2) + i % 2 * 43} ${n < 3 ? 26 : 52 - Math.floor(i / 2) * 44}) scale(1.05)">${sweet(c)}</g>`).join('')).join('')}</svg>`;
  // cân nhỏ trên thẻ: t = 1 nghiêng phải, -1 nghiêng trái, 0 thăng bằng
  const mini = t => { const y = 46, d = 15 * t, dish = (x, dy) => `<path d="M${x - 19} ${y - 18 + dy}h38q-3 14 -19 14t-19 -14z" fill="#ffd23f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`; return `<path d="M50 ${y}L34 92h32z" fill="#8e6bd6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M20 ${y - d}L80 ${y + d}" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M20 ${y - d}L80 ${y + d}" stroke="#ff9d5c" stroke-width="5" stroke-linecap="round"/>${dish(20, -d)}${dish(80, d)}<circle cx="50" cy="${y}" r="9" fill="#fff" stroke="${K}" stroke-width="4"/>`; };

  const CSS = `
.CK{position:relative;flex:none}
.CK-in{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
.CK-in>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.CK .bm{transform-origin:${W / 2}px ${PY}px;transition:transform .7s cubic-bezier(.3,1.7,.5,1)}
.CK .blk{transition:transform .4s,opacity .4s;opacity:0;transform:translateY(40px)}
.CK.held .blk{opacity:1;transform:none}
.CK .m1{display:none}.CK.eq .m1{display:inline}.CK.eq .m0{display:none}
.CK.eq .hd{fill:#b6f08a}
.CK-t{position:absolute;width:250px;bottom:${H - PY + 24}px;margin-left:-125px;min-height:66px;display:flex;align-items:flex-end;justify-content:center;gap:8px;transition:transform .7s cubic-bezier(.3,1.7,.5,1)}
.CK-t:before{content:"";position:absolute;left:0;right:0;bottom:0;height:62px;background:#ffd23f;border:5px solid ${K};border-radius:16px 16px 46px 46px;box-sizing:border-box}
.q_cankeo3 .CK-t.Q-lit{background:none!important;filter:drop-shadow(0 0 5px #fff) drop-shadow(0 0 12px #ff7a00)}
.CK-t:after{content:"";position:absolute;left:50%;bottom:-17px;width:18px;height:20px;margin-left:-9px;background:#ff9d5c;border:solid ${K};border-width:0 5px;box-sizing:border-box}
.CK-t.over:before{background:#fff1a8}
.CK-t.over{outline:6px dashed #58c43a;outline-offset:8px;border-radius:30px}
.CK-g{position:relative;display:flex;flex-direction:column;align-items:center}
.CK-c{display:flex;flex-wrap:wrap-reverse;align-items:flex-end;align-content:flex-start;justify-content:flex-start}
.CK-c svg{width:var(--c);height:calc(var(--c)*.9);display:block}
.CK-c .sk{width:64px;height:74px}
.CK-c .new{animation:CK-in .4s ease-out}
.CK-c .off{opacity:.22}
.CK-n{min-width:52px;height:48px;margin:7px 0 7px;padding:0 6px;border-radius:14px;background:#fffaf0;border:4px solid ${K};box-sizing:border-box;font-size:34px;line-height:40px;font-weight:900;text-align:center}
.CK-n.r{color:#d92e48}.CK-n.b{color:#1c6fc0}
.CK-q{width:96px;height:96px;border-radius:24px;border:5px dashed ${K};background:rgba(255,255,255,.75);font-size:62px;line-height:86px;font-weight:900;text-align:center;box-sizing:border-box;margin-bottom:10px}
.q_cankeo3 .CK-b{min-width:0;width:136px;height:112px;padding:8px 16px;background:#fff}
.CK-b svg{width:100%;height:100%;pointer-events:none}
.q_cankeo3 .CK-b.min{background:#ffd9c2;font-size:92px;line-height:80px}
.q_cankeo3 .Q-item{height:142px;min-width:230px;font-size:66px}
.q_cankeo3 .Q-item .CK-pl{width:200px;height:112px}
.CK-pl svg{width:100%;height:100%;overflow:visible}
.CK-gr{display:grid;grid-template-columns:repeat(3,190px);gap:18px}
.CK-d{height:112px;border-radius:30px 30px 56px 56px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};font-size:50px;font-weight:900;white-space:nowrap}
.CK-d b,.Q-item b{color:#d92e48}.CK-d i,.Q-item i{color:#1c6fc0;font-style:normal}
@keyframes CK-in{from{transform:translateY(-70px) scale(.5);opacity:0}}
`;
  const jar = (x, y, c, s) => `<g transform="translate(${x} ${y})"><rect x="6" y="0" width="68" height="18" rx="6" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="0" y="16" width="80" height="84" rx="16" fill="#fff" fill-opacity=".75" stroke="${K}" stroke-width="4"/>${range(0, 5).map(i => `<circle cx="${20 + i % 3 * 20}" cy="${84 - Math.floor(i / 3) * 21}" r="10" fill="${i % 2 ? c : s}" stroke="${K}" stroke-width="2.5"/>`).join('')}</g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d8f3ec"/>${range(0, 15).map(i => `<rect x="${i * 86}" y="0" width="43" height="640" fill="#c6ebe2"/>`).join('')}${range(0, 15).map(i => `<path d="M${i * 80} 0h80v64a40 34 0 0 1-80 0z" fill="${i % 2 ? '#fff' : '#ff8fb0'}" stroke="${K}" stroke-width="4"/>`).join('')}<g opacity=".8"><path d="M30 330h190v16H30zM1090 440h170v16h-170z" fill="#b9793f" stroke="${K}" stroke-width="4"/>${jar(42, 228, '#ff5d73', '#ffd23f')}${jar(134, 228, '#3b9bf0', '#ffb3bf')}${jar(1098, 338, '#8e6bd6', '#ff9d2e')}${jar(1186, 338, '#58c43a', '#ff5d73')}</g><path d="M0 640h1280v160H0z" fill="#f2b27a"/><path d="M0 632h1280v22H0z" fill="#c9804a" stroke="${K}" stroke-width="4"/>${range(0, 8).map(i => `<circle cx="${80 + i * 140}" cy="726" r="26" fill="#ffd0a3"/>`).join('')}</svg>`;

  // ---------- chiếc cân: set(bên, [nhóm]) với nhóm là số kẹo hoặc '?'; held = khối gỗ đang kê
  function scale(z = 1, held = false) {
    const mid = W / 2, el = G.el('div', 'CK' + (held ? ' held' : '')); el.style.cssText = `width:${W * z}px;height:${H * z}px`;
    const block = x => `<g class="blk"><rect x="${x - 62}" y="327" width="124" height="77" rx="8" fill="#c98a5a" stroke="${K}" stroke-width="5"/><path d="M${x - 44} 350h88M${x - 44} 378h60" stroke="#9c6238" stroke-width="5" stroke-linecap="round"/></g>`;
    el.innerHTML = `<div class="CK-in" style="transform:scale(${z})"><svg viewBox="0 0 ${W} ${H}"><rect x="70" y="402" width="${W - 140}" height="18" rx="9" fill="#a9643a" stroke="${K}" stroke-width="4"/><path d="M${mid - 24} ${PY}L${mid - 70} 403h140L${mid + 24} ${PY}z" fill="#8e6bd6" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g class="bm"><rect x="${mid - ARM - 16}" y="${PY - 9}" width="${ARM * 2 + 32}" height="18" rx="9" fill="#ff9d5c" stroke="${K}" stroke-width="5"/></g>${block(mid - ARM)}${block(mid + ARM)}<circle class="hd" cx="${mid}" cy="${PY - 12}" r="44" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="${mid - 15}" cy="${PY - 20}" r="5.5" fill="${K}"/><circle cx="${mid + 15}" cy="${PY - 20}" r="5.5" fill="${K}"/><path class="m0" d="M${mid - 11} ${PY + 6}h22" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path class="m1" d="M${mid - 17} ${PY - 2}q17 22 34 0z" fill="#e2403a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></div>`;
    const inner = el.firstChild, bm = el.querySelector('.bm'), tray = [mid - ARM, mid + ARM].map(x => { const t = G.el('div', 'CK-t'); t.style.left = x + 'px'; inner.appendChild(t); return t; });
    const S = {
      el, tray, g: [[], []], held,
      total: s => sum(S.g[s].map(n => n === '?' ? 0 : n)),
      set(side, groups, cut = 0) {      // cut: số viên mờ đi (đã bớt)
        const old = S.g[side], t = tray[side], lone = groups.length < 2; S.g[side] = groups.map(n => n === '?' ? n : n - cut); t.innerHTML = '';
        groups.forEach((n, i) => {
          const few = S.total(0) <= 5, z = few ? 47 : 39, col = lone ? GOLD : i ? BLUE : RED, d = G.el('div', 'CK-g'); t.appendChild(d);
          if (n === '?') { d.innerHTML = '<div class="CK-q">?</div>'; return; }
          const tens = n > 10 ? Math.floor(n / 10) : 0, loose = n - tens * 10, big = groups.some(x => x > 10), cols = tens ? 2 : lone ? 5 : big || few ? 2 : 3, was = old[i] > 0 ? old[i] : 0;
          const w = (tens ? 64 * tens : 0) + (loose ? Math.min(cols, loose) * z : 0);
          const sweets = range(1, loose).map(k => candy(col).replace('<svg', `<svg class="${k + tens * 10 > n - cut ? 'off' : k + tens * 10 > was ? 'new' : ''}"`)).join('');
          d.innerHTML = `<div style="display:flex;align-items:flex-end;width:${w}px">${sack.replace('<svg', '<svg class="sk"').repeat(tens)}<div class="CK-c" style="--c:${z}px;width:${Math.min(cols, loose) * z}px">${sweets}</div></div><div class="CK-n ${lone ? '' : i ? 'b' : 'r'}">${n - cut}</div>`;
          if (tens) d.querySelectorAll('.sk').forEach(s => { s.style.cssText = 'width:64px;height:74px;flex:none'; });
        });
        S.tilt();
      },
      tilt() {
        const d = S.total(1) - S.total(0), a = S.held ? 0 : Math.sign(d) * [0, 4, 6, 8, 10][Math.min(4, Math.abs(d))], y = ARM * Math.sin(a * Math.PI / 180);
        bm.style.transform = `rotate(${a}deg)`; tray[0].style.transform = `translateY(${-y}px)`; tray[1].style.transform = `translateY(${y}px)`; el.classList.toggle('eq', !S.held && !d);
      },
      hold(on) { S.held = on; el.classList.toggle('held', on); S.tilt(); },
    };
    return S;
  }

  function rounds(c, lv) {
    // cân nghiêng ra sao, và lệch mấy viên
    const talk = async (S, gap = true) => {
      const d = S.total(1) - S.total(0); await c.nap(750);
      if (!d) return c.say(P.even);
      await c.say(d > 0 ? P.heavyR : P.heavyL); if (gap) await c.say([d > 0 ? P.more : P.less, N[Math.abs(d)]]);
    };
    const drop = async (S, groups) => { S.set(1, groups); G.sfx('pop'); await c.nap(400); };
    const sideAsk = (g, s) => g.length > 1 && g[1] !== '?' ? [s ? P.rightX : P.leftX, plus(g[0], g[1])] : [s ? P.right : P.left, N[g[0]]];
    const near = n => [n, n + 1, n > 1 ? n - 1 : n + 2];

    // thiếu mấy: bên trái L (một hoặc hai nhóm), bên phải có a và chỗ trống. bags = thẻ là túi kẹo
    const missQ = (L, a, o = {}) => () => {
      const t = sum(L), b = t - a, S = scale(), blank = () => S.set(1, [a, '?']), txt = L.join('+'); S.set(0, L); blank();
      const opts = o.bags ? [b, b > 2 ? b - 2 : b + 2] : near(b);
      return c.choice({
        key: `thieu-${L.join('-')}-${a}`, label: `${txt} = ${a} + ?`, skill: o.skill, scene: S.el,
        options: opts.map(x => ({ x, ok: x === b, cls: o.bags ? 'pic' : 'num', html: o.bags ? card(bagPic(x)) : x })),
        ask: async () => { await c.lit(S.tray[0], sideAsk(L, 0)); if (L[0] === 20) await c.say(P.bags); await c.lit(S.tray[1], sideAsk([a], 1)); await c.say(o.bags ? P.bag : P.miss); },
        explain: async x => { await c.say([P.chose, N[x.x]]); await drop(S, [a, x.x]); await talk(S); if (L.length > 1) await c.say(a < L[0] ? P.down : P.up); blank(); },
        brief: () => c.say(fact(a, b)),
        after: async () => { await drop(S, [a, b]); await c.say([...fact(a, b), P.even]); },
      });
    };
    // bớt b viên ở bên phải
    const takeQ = ([a, b]) => () => {
      const S = scale(); S.set(0, [a - b]); S.set(1, [a]);
      return c.choice({
        key: `bot-${a}-${b}`, label: `${a} bớt mấy còn ${a - b}`, skill: 'toan.tru', scene: S.el,
        options: near(b).map(x => ({ x, ok: x === b, cls: 'num', html: x })),
        ask: async () => { await c.lit(S.tray[0], sideAsk([a - b], 0)); await c.lit(S.tray[1], sideAsk([a], 1)); await c.say(P.take); },
        explain: async o => { await c.say([P.chose, N[o.x]]); S.set(1, [a], o.x); G.sfx('pop'); await talk(S); S.set(1, [a]); },
        brief: () => c.say([minus(a, b), is(a - b)]),
        after: async () => { S.set(1, [a], b); G.sfx('pop'); await c.nap(500); await c.say([minus(a, b), is(a - b), P.even]); },
      });
    };
    // tự thêm kẹo. Mức 1 cân nghiêng ngay, mức 2 và 3 có khối gỗ giữ cân tới khi bấm ✔
    const fillQ = (L, a) => () => {
      const live = lv === 1, b = sum(L) - a, S = scale(1, !live); let n = 0;
      const put = k => { n = Math.max(0, Math.min(10, k)); S.set(1, n ? [a, n] : [a, '?']); };
      S.set(0, L); put(0);
      return c.make({
        key: `them-${L.join('-')}-${a}`, label: `Thêm kẹo: ${L.join('+')} = ${a} + ?`, skill: L.length > 1 ? 'toan.cong' : undefined,
        build(host, api) {
          host.appendChild(S.el); const add = G.el('button', 'K3-card CK-b', candy(BLUE)), min = G.el('button', 'K3-card CK-b min', '−');
          add.setAttribute('aria-label', 'Thêm một viên'); min.setAttribute('aria-label', 'Bớt một viên');
          api.drag(add, { targets: () => [S.tray[1]], drop: t => t && put(n + 1), tap: () => put(n + 1) }); api.on(min, () => put(n - 1)); api.row.append(min, add);
        },
        ready: () => n > 0, check: () => n === b || (n < b ? 'less' : 'more'), reset: () => { S.hold(!live); put(0); }, wrong: () => put(b > 1 ? b - 1 : b + 1),
        solve: async fast => { put(0); for (let i = 1; i <= b; i++) { put(i); if (!fast) { G.sfx('pop'); await c.nap(420); } } if (!fast) await c.say(fact(a, b)); },
        ask: async again => { await c.lit(S.tray[0], sideAsk(L, 0)); await c.lit(S.tray[1], sideAsk([a], 1)); await c.say(P.add); if (!live && !again) await c.say(P.lock); },
        explain: async () => { S.hold(false); await talk(S); if (L.length > 1) await c.say(a < L[0] ? P.down : P.up); },
        brief: async () => { S.hold(false); await c.nap(700); },
        after: async () => { S.hold(false); await c.nap(700); await c.say([...fact(a, b), P.even]); },
      });
    };
    // tự tách mười theo cách khác bên trái
    const ownQ = L => () => {
      const S = scale(1, true); let r = 0, b = 0, hist = [];
      const show = () => S.set(1, [r || '?', b || '?']), put = (x, y) => { r = x; b = y; show(); };
      S.set(0, L); show();
      return c.make({
        key: `tach-10-khac-${L.join('-')}`, label: `Tách 10 khác cách ${L.join(' + ')}`, skill: 'so.tach',
        build(host, api) {
          host.appendChild(S.el); const mk = (col, k, name) => { const e = G.el('button', 'K3-card CK-b', candy(col)), go = () => { if ((k ? b : r) < 10) { hist.push(k); put(r + !k, b + k); } }; e.setAttribute('aria-label', name); api.drag(e, { targets: () => [S.tray[1]], drop: t => t && go(), tap: go }); return e; };
          const min = G.el('button', 'K3-card CK-b min', '−'); min.setAttribute('aria-label', 'Bớt viên vừa thêm'); api.on(min, () => { if (hist.length) { const k = hist.pop(); put(r - !k, b - k); } });
          api.row.append(min, mk(RED, 0, 'Thêm kẹo đỏ'), mk(BLUE, 1, 'Thêm kẹo xanh'));
        },
        ready: () => r + b > 0, check: () => r + b !== 10 ? 'tilt' : !r || !b ? 'zero' : r === L[0] ? 'same' : true, reset: () => { hist = []; S.hold(true); put(0, 0); }, wrong: () => put(L[0], L[1] - 1),
        solve: async fast => { const x = L[0] - 1; put(0, 0); for (let i = 1; i <= 10; i++) { put(Math.min(i, x), Math.max(0, i - x)); if (!fast) { G.sfx('pop'); await c.nap(300); } } if (!fast) await c.say(fact(r, b)); },
        ask: async again => { await c.lit(S.tray[0], [P.leftX, ...fact(...L)]); await c.say(P.own); if (!again) await c.say(P.lock); },
        explain: async e => { S.hold(false); if (e === 'tilt') await talk(S); else { await c.nap(700); await c.say(P[e]); } },
        brief: async () => { S.hold(false); await c.nap(700); },
        after: async () => { S.hold(false); await c.nap(700); await c.say([...fact(r, b), P.even, P.ways]); },
      });
    };
    // phân loại đĩa kẹo: thăng bằng hay nghiêng
    const sortQ = (t, good, bad) => () => {
      const S = scale(.64); S.set(0, [t]);
      return c.sort({
        key: 'xep-' + t, label: `Đĩa nào bằng ${t}`, scene: S.el,
        bins: [{ id: 1, html: card(mini(0), 'Thăng bằng') }, { id: 0, html: card(mini(1), 'Nghiêng') }],
        items: [...some(good, 2), ...some(bad, 2)].map(([a, b]) => ({ a, b, bin: a + b === t ? 1 : 0, html: lv === 1 ? `<span class="CK-pl">${plate(a, b)}</span>` : `<span><b>${a}</b> + <i>${b}</i></span>` })),
        ask: async () => { await c.lit(S.tray[0], sideAsk([t], 0)); await c.say(P.sort); },
        show: async it => { S.set(1, []); await c.say(plus(it.a, it.b)); },
        explain: async it => { await c.say(P.see); await drop(S, [it.a, it.b]); await talk(S, false); await c.say(fact(it.a, it.b)); S.set(1, []); },
        brief: it => c.say(fact(it.a, it.b)),
        placed: async it => { await drop(S, [it.a, it.b]); await c.nap(1000); },
        after: () => c.say(P.ways),
      });
    };
    // tìm hết các cách
    const waysQ = t => () => {
      const S = scale(.8), box = G.el('div', 'Q-stack'), gr = G.el('div', 'CK-gr'); S.set(0, [t]); box.append(S.el, gr);
      const T = G.shuffle([...some(WAYS[t][0], 3), ...some(WAYS[t][1], 3)]).map(([a, b]) => { const el = G.el('button', 'CK-d', `<b>${a}</b> + <i>${b}</i>`); gr.appendChild(el); return { el, a, b, ok: a + b === t }; });
      return c.tap({
        key: 'nhieu-cach-' + t, label: `Tìm mọi cách bằng ${t}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(x => gr.appendChild(x.el)),
        ask: async () => { await c.lit(S.tray[0], sideAsk([t], 0)); await c.say(P.many); },
        explain: async x => { await drop(S, [x.a, x.b]); await c.say(fact(x.a, x.b)); await talk(S); S.set(1, []); },
        found: async x => { await drop(S, [x.a, x.b]); await c.say(fact(x.a, x.b)); S.set(1, []); },
        after: () => c.say(P.ways),
      });
    };
    // đoán cân nghiêng về đâu trước khi rút gỗ
    const whichQ = ([a, b, x, y]) => () => {
      const S = scale(1, true), d = Math.sign(x + y - a - b); S.set(0, [a, b]); S.set(1, [x, y]);
      const both = async () => { await c.lit(S.tray[0], [P.leftX, ...fact(a, b)]); await c.lit(S.tray[1], [P.rightX, ...fact(x, y)]); };
      return c.choice({
        key: `doan-${a}-${b}-${x}-${y}`, label: `So ${a}+${b} với ${x}+${y}`, skill: 'toan.cong', scene: S.el,
        options: [-1, 0, 1].map(t => ({ t, ok: t === d, cls: 'pic', html: card(mini(t)) })),
        ask: async () => { await c.lit(S.tray[0], sideAsk([a, b], 0)); await c.lit(S.tray[1], sideAsk([x, y], 1)); await c.say(P.which); },
        explain: both, brief: () => c.say(d ? d > 0 ? P.heavyR : P.heavyL : P.even),
        after: async () => { S.hold(false); await talk(S, false); await both(); },
      });
    };
    const one = a => some(a, 1)[0];
    if (lv === 1) { const f = some(FIVE, 2), t = some(EASY10, 2); return [fillQ([5], f[0][0]), missQ([5], f[1][0], { bags: 1 }), sortQ(5, FIVE, OFF5), fillQ([10], t[0][0]), missQ([10], t[1][0], { bags: 1 })]; }
    if (lv === 2) { const t = some(TEN, 2), g = some(GAP, 2); return [fillQ([10], t[0][0]), missQ([10], t[1][0]), sortQ(10, TEN, OFF10), fillQ([sum(g[0])], g[0][0]), takeQ(one(TAKE)), missQ([sum(g[1])], g[1][0])]; }
    const e = one(EQ), m = one(EQM), w = one(TW);
    return [missQ(e.slice(0, 2), e[2], { skill: 'toan.cong' }), ownQ(one([[7, 3], [6, 4], [8, 2], [5, 5]])), waysQ(one([10, 12])), fillQ(m.slice(0, 2), m[2]), whichQ(one(WHICH)), missQ([20], w[0])];
  }

  G.Q.add({
    id: 'cankeo', area: 'so', skill: 'so.tach', trains: ['so.tach', 'toan.cong', 'toan.tru'],
    title: 'Cân Kẹo Thăng Bằng', icon: '⚖️', who: '🐻',
    story: (h, s) => `${h} ơi, ${s} ơi! Cân kẹo của bác Gấu cứ nghiêng hoài. Giúp bác với!`,
    goals: ['Mình thêm kẹo cho hai bên bằng nhau nhé.', 'Mình tìm số còn thiếu để cân thăng bằng nhé.', 'Thử thách khó đây! Con nghĩ kỹ rồi mới thả cân nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => {
      const pairs = [...FIVE, ...OFF5, ...TEN, ...OFF10, ...GAP, ...[...EQ, ...EQM, ...WHICH].flatMap(q => [q.slice(0, 2), q.slice(2)]), ...TW, ...Object.values(WAYS).flat(2), ...OWN];
      return [...new Set([...Object.values(P), ...pairs.flatMap(([a, b]) => fact(a, b)), ...TAKE.flatMap(([a, b]) => [minus(a, b), is(a - b)]), ...N.slice(1)])];
    },
  });
})();


// ===== Nhiệm vụ "Vũ Hội Có Đôi" (chanle) — ghép đôi để biết chẵn lẻ, gấp đôi, gần gấp đôi, chẵn cộng lẻ, thứ tự =====
(function () {
  const K = '#2b2140', N = G.NUM, S4 = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const cap = s => s[0].toUpperCase() + s.slice(1), one = l => G.shuffle([...l])[0], even = n => n % 2 === 0, range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ---------- bạn nhảy (khung 100x120): tai, màu, mặt. Tay xuôi khi đứng một mình, tay dang khi có đôi
  const KIND = {
    tho: { fill: '#fff', cloth: '#ff7aa8', ears: '<path d="M34 26Q22-2 34 0q11 2 11 26zM66 26Q78-2 66 0q-11 2-11 26z"/>' },
    gau: { fill: '#c98a5a', cloth: '#5cb8ff', ears: '<circle cx="26" cy="22" r="11"/><circle cx="74" cy="22" r="11"/>' },
    meo: { fill: '#ffb14d', cloth: '#8d6bff', ears: '<path d="M22 34L20 6l24 14zM78 34L80 6 56 20z"/>' },
    ech: { fill: '#7ed957', cloth: '#ffd23f', ears: '<circle cx="34" cy="17" r="12"/><circle cx="66" cy="17" r="12"/>' },
    heo: { fill: '#ffb3cc', cloth: '#3fc9b0', ears: '<path d="M22 30Q14 8 26 8q14 2 18 14zM78 30Q86 8 74 8q-14 2-18 14z"/>' },
    ga: { fill: '#ffe45e', cloth: '#ff6a4d', ears: '<path d="M42 16Q38 0 47 4q3-8 8 0 9-3 4 12z" fill="#ff5a4e"/>' },
  }, KINDS = Object.keys(KIND);
  const FACE = {
    ech: `<circle cx="34" cy="16" r="5" fill="${K}"/><circle cx="66" cy="16" r="5" fill="${K}"/><path d="M34 44q16 14 32 0" fill="none" ${S4}/>`,
    heo: `<circle cx="35" cy="36" r="4.5" fill="${K}"/><circle cx="65" cy="36" r="4.5" fill="${K}"/><ellipse cx="50" cy="47" rx="11" ry="8" fill="#ff8fb3" stroke="${K}" stroke-width="3"/><path d="M46 45v4M54 45v4" stroke="${K}" stroke-width="3"/>`,
    ga: `<circle cx="36" cy="37" r="4.5" fill="${K}"/><circle cx="64" cy="37" r="4.5" fill="${K}"/><path d="M42 45h16l-8 11z" fill="#ff9a2e" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
  };
  const face = `<circle cx="36" cy="37" r="4.5" fill="${K}"/><circle cx="64" cy="37" r="4.5" fill="${K}"/><path d="M46 45h8l-4 5z" fill="${K}"/><path d="M40 52q10 8 20 0" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const body = k => { const d = KIND[k]; return `<g fill="${d.fill}" ${S4}><path d="M40 104v12M60 104v12" stroke-width="7"/><g class="CLE-dn"><path d="M30 78L17 96M70 78L83 96" stroke-width="7"/></g><g class="CLE-out"><path d="M32 78L3 72M68 78L97 72" stroke-width="7"/></g>${d.ears}<path d="M36 62h28l12 44q-26 9-52 0z" fill="${d.cloth}"/><circle cx="50" cy="40" r="28"/></g><g fill="#ff8fa8" opacity=".6"><circle cx="29" cy="47" r="5"/><circle cx="71" cy="47" r="5"/></g>${FACE[k] || face}<path d="M50 68l-9-5v10zM50 68l9-5v10z" fill="#fff" stroke="${K}" stroke-width="2.5"/>`; };
  const solo = k => `<svg viewBox="0 0 100 120">${body(k)}</svg>`;
  const at = (k, x, y, s, hold) => `<g class="${hold ? 'CLE-hold' : ''}" transform="translate(${x} ${y}) scale(${s})">${body(k)}</g>`;
  const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-16-3-9-15 0-7 9-15 16-3 0 9z" fill="#ff4f7b" stroke="${K}" stroke-width="2.5"/>`;
  const EVEN = `<span class="K3-p CLE-sg"><svg viewBox="0 0 180 110">${at('tho', 0, 6, .86, 1)}${at('gau', 86, 6, .86, 1)}${heart(87, 22, 1.3)}</svg></span>`;
  const ODD = `<span class="K3-p CLE-sg"><svg viewBox="0 0 180 110">${at('tho', -2, 22, .68, 1)}${at('gau', 62, 22, .68, 1)}${heart(63, 28, 1)}${at('meo', 126, 34, .56)}<text x="154" y="28" text-anchor="middle" font-size="32" font-weight="900" fill="#e2403a">?</text></svg></span>`;

  // hình thu nhỏ của một nhóm: mỗi khung hồng là một đôi, bạn dư có viền đỏ đứt
  const TINT = ['#ffb14d', '#7ed957', '#5cc8ff', '#ff9fc4', '#c9a6ff'];
  const team = n => {
    const col = Math.ceil(n / 2), dot = (x, y, i) => `<circle cx="${x}" cy="${y}" r="15" fill="${TINT[i % 5]}" stroke="${K}" stroke-width="3"/><circle cx="${x - 5}" cy="${y - 2}" r="2" fill="${K}"/><circle cx="${x + 5}" cy="${y - 2}" r="2" fill="${K}"/><path d="M${x - 5} ${y + 5}q5 4 10 0" fill="none" stroke="${K}" stroke-width="2"/>`;
    return `<svg viewBox="0 0 ${col * 44} 88">${range(0, col - 1).map(c => { const x = c * 44 + 22, lone = c * 2 + 1 === n; return `<rect x="${x - 20}" y="3" width="40" height="${lone ? 41 : 82}" rx="20" fill="${lone ? '#fff' : '#ffd0e0'}" stroke="${lone ? '#e2403a' : '#ff7aa8'}" stroke-width="3" ${lone ? 'stroke-dasharray="6 5"' : ''}/>${dot(x, 24, c)}${lone ? '' : dot(x, 64, c + 2)}`; }).join('')}</svg>`;
  };

  // ---------- câu đọc (số đọc nối bằng G.NUM)
  const P = {
    pair: 'Con ghép từng hai bạn thành một đôi nhé. Chạm một bạn, rồi chạm bạn kia.', sign: 'Ai cũng có đôi là số chẵn. Dư một bạn là số lẻ. Con chọn biển nhé.',
    more: 'Vẫn còn hai bạn chưa có đôi. Con ghép tiếp nhé.', none: 'Con nhìn xem, không còn ai đứng một mình.', lone: 'Con nhìn xem, còn một bạn đứng một mình.',
    par: 'Số bạn ở đây là số chẵn hay số lẻ?', try2: 'Mình ghép từng đôi để xem nhé.', kE: 'Con biết vì ai cũng có đôi.', kO: 'Con biết vì dư một bạn.',
    sort: 'Nhóm nào đủ đôi thì vào cửa chẵn. Nhóm dư một bạn thì vào cửa lẻ.', sort2: 'Con đưa số vào cửa chẵn hoặc cửa lẻ nhé.',
    need: 'Số bạn vũ hội cần là', guests: 'Mỗi lần con chạm là một đôi bước vào.', byTwo: 'Mình đếm theo đôi nhé.', need2: 'Số bạn mình cần là', few: 'Vẫn còn thiếu bạn.', many: 'Đông quá rồi. Con mời bớt đôi ra nhé.',
    row: 'Số bạn trong mỗi hàng là', dbl: 'Hai hàng đông bằng nhau. Tất cả có mấy bạn?', hide: 'Hàng sau trốn sau màn, nhưng đông bằng hàng trước. Tất cả có mấy bạn?',
    chose: 'Con chọn', noOdd: 'Hai hàng bằng nhau thì ai cũng có đôi. Vậy không thể là số lẻ.', less: 'Như vậy còn thiếu một đôi.', over: 'Như vậy bị thừa một đôi.',
    find0: 'Con tìm hết các vé có số chẵn nhé.', find1: 'Con tìm hết các vé có số lẻ nhé.',
    forgot: 'Con quên mất bạn đứng một mình rồi.', extra: 'Ở đây chỉ dư một bạn thôi, không phải hai.', plus: 'Thêm một bạn nữa thì được mấy?', near: 'Con biết vì gấp đôi rồi thêm một.',
    join: 'Hai nhóm này nhập lại làm một. Lúc đó là số chẵn hay số lẻ?', oo: 'Mỗi nhóm đều dư một bạn.', ooQ: 'Hai bạn dư có ghép với nhau được không?', ooA: 'Hai bạn dư nắm tay nhau, thế là đủ đôi.',
    eo: 'Một nhóm đủ đôi, còn một nhóm dư một bạn.', eoQ: 'Bạn dư có tìm được ai để ghép không?', eoA: 'Bạn dư vẫn đứng một mình.', ee: 'Cả hai nhóm đều đủ đôi rồi.', eeQ: 'Nhập lại thì có ai bị dư không?', eeA: 'Nhập lại vẫn không ai bị dư.',
    pick: 'Con chọn hai nhóm, để khi nhập lại thì ai cũng có đôi.', bad: 'Có hai tấm biển treo nhầm. Con tìm cả hai nhé.', okSign: 'Biển này treo đúng rồi.', badSign: 'Biển này treo nhầm.',
    line: 'Các bạn xếp hàng vào cửa. Con nghe rồi xếp cho đúng nhé.', rest: 'Bạn còn lại thì đứng vào chỗ trống.', lineOk: 'Hàng xếp đúng rồi. Mời các bạn vào nhảy!',
    end: 'Nhạc lên rồi! Ai cũng được nhảy vui. Con giỏi tìm đôi lắm!',
  };
  const parity = n => `${cap(N[n])} là số ${even(n) ? 'chẵn' : 'lẻ'}.`, know = n => even(n) ? P.kE : P.kO, sum = (a, b) => `${cap(N[a])} và ${N[b]} là ${N[a + b]}.`, sumQ = (a, b) => `${cap(N[a])} và ${N[b]} là mấy?`;
  const ORD = ['nhất', 'hai', 'ba', 'tư'].map(x => `Ô đang sáng là chỗ thứ ${x}.`);
  // thứ tự đúng từ cửa; mỗi manh mối: [bạn được nói tới, câu đọc, hình]
  const LINES = [
    { id: 'a', seq: ['ech', 'meo', 'gau', 'tho'], clues: [['meo', 'Mèo đứng thứ hai.', '2'], ['ech', 'Ếch đứng ngay trước Mèo.', '<meo'], ['tho', 'Thỏ đứng cuối hàng.', '4']] },
    { id: 'b', seq: ['gau', 'tho', 'heo', 'ga'], clues: [['heo', 'Heo đứng thứ ba.', '3'], ['ga', 'Gà đứng ngay sau Heo.', '>heo'], ['gau', 'Gấu đứng thứ nhất.', '1']] },
    { id: 'c', seq: ['heo', 'meo', 'tho', 'ech'], clues: [['tho', 'Thỏ đứng thứ ba.', '3'], ['heo', 'Heo đứng đầu hàng.', '1'], ['ech', 'Ếch đứng ngay sau Thỏ.', '>tho']] },
  ];

  const CSS = `
.CLE-fl{position:relative;flex:none;margin-bottom:96px}
.CLE-stage{position:absolute;border-radius:60px;background:rgba(255,190,220,.55);border:5px solid #fff}
.CLE-d{position:absolute;padding:0;background:none;border:0;transition:left .45s,top .45s;z-index:2}
.CLE-d svg,.CLE-pic svg{width:100%;height:100%;overflow:visible;display:block}
.CLE-out,.CLE-hold .CLE-dn{display:none}.CLE-hold .CLE-out{display:inline}
.K3-root .CLE-d.Q-lit,.K3-root .CLE-d.sel{background:radial-gradient(#ffe14d 45%,transparent 72%)!important;transform:translateY(-8px) scale(1.1)}
.CLE-d.lone:before{content:'?';position:absolute;top:-34px;left:0;right:0;text-align:center;font-size:44px;line-height:1;font-weight:900;color:#ffe14d;-webkit-text-stroke:2px ${K}}
.CLE-d.lone{animation:CLE-bob .7s infinite}
.CLE-h{position:absolute;font-size:34px;line-height:1;z-index:3;animation:CLE-bob 1s infinite}
@keyframes CLE-bob{50%{margin-top:-9px}}
.CLE-n{position:absolute;width:84px;height:84px;border-radius:50%;background:#ffd23f;border:5px solid ${K};font-size:48px;font-weight:900;display:flex;align-items:center;justify-content:center;z-index:4}
.CLE-pill{position:absolute;border-radius:44px;background:rgba(255,190,220,.5);border:4px solid rgba(255,255,255,.7);transition:background .2s}
.CLE-pill.on{background:#ffe14d;border-color:${K}}
.CLE-cur{position:absolute;z-index:5;border-radius:12px 12px 30px 30px;border:5px solid ${K};background:repeating-linear-gradient(90deg,#c8284f 0 26px,#e8456b 26px 52px);transition:transform .6s;transform-origin:top;display:flex;align-items:center;justify-content:center;font-size:84px;font-weight:900;color:#fff}
.CLE-cur.up{transform:scaleY(.06)}
.q_chanle3 .K3-card.CLE-s{width:270px;height:176px;padding:4px;font-size:38px;line-height:1.05}
.q_chanle3 .K3-card.CLE-s .K3-p{width:200px;height:114px}.q_chanle3 .K3-card.sel{background:#fff1a8;box-shadow:0 0 0 9px #ffd23f,0 9px 0 ${K}}
.q_chanle3 .K3-card.CLE-s.pulse{animation:K3-glow .5s 3}
.q_chanle3 .Q-bin{width:290px;font-size:38px}.q_chanle3 .Q-bin>.K3-p{width:200px;height:116px}.q_chanle3 .Q-got .K3-p{width:46px;height:28px}
.q_chanle3 .Q-item{min-width:260px;height:216px;font-size:112px;line-height:1}.q_chanle3 .Q-item .K3-p{width:300px;height:180px}.q_chanle3 .Q-item b+.K3-p{height:84px}
.CLE-gr{display:grid;grid-template-columns:repeat(3,232px);gap:22px;margin-bottom:90px}
.CLE-t{width:232px;height:206px;border-radius:26px;background:#fffaf0;border:6px solid ${K};font-size:88px;font-weight:900;line-height:1;color:${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:4px;transition:background .2s}
.CLE-t .CLE-pic{width:200px;height:0;transition:height .3s;overflow:hidden}.CLE-t.show .CLE-pic{height:76px}
.CLE-t.sign{font-size:64px}.CLE-t.sign .K3-p{width:150px;height:82px}.CLE-t.sign em{font:900 30px/1 inherit;font-style:normal;font-size:30px}.CLE-t.sign.show .K3-p{display:none}
.q_chanle3 .K3-card.CLE-g{width:240px;min-width:0;height:300px;font-size:84px;line-height:1;gap:18px}.CLE-g .CLE-pic{width:190px;height:130px}
.CLE-gs{display:flex;gap:26px;margin-bottom:30px}
.CLE-in{gap:18px}.q_chanle3 .K3-card.CLE-b{width:236px;min-width:0;height:150px;flex-direction:row;gap:8px;font-size:62px;padding:0 8px}.CLE-b .K3-p{width:120px;height:92px}
.CLE-cl{display:flex;gap:18px;margin-right:70px}.q_chanle3 .K3-slots{margin-right:70px}.CLE-cl .K3-panel{padding:6px 16px;gap:8px;height:118px;box-sizing:border-box;font-size:60px;border-radius:26px;box-shadow:none;transition:transform .2s}.CLE-cl .CLE-pic,.CLE-cl u{width:76px;height:92px}.CLE-cl u{text-decoration:none;border:5px dashed #8d80ab;border-radius:18px;box-sizing:border-box}
.q_chanle3 .K3-card.CLE-w{width:160px;min-width:0;height:180px;padding:8px}.CLE-w .CLE-pic,.K3-slot .CLE-pic{width:122px;height:148px}.q_chanle3 .K3-slot>span{background:#ffd23f;border:4px solid ${K};border-radius:50%;width:54px;height:54px;font-size:36px;line-height:46px;text-align:center;box-sizing:border-box}
.CLE-dance{animation:CLE-sway 1s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes CLE-sway{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cleW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a78"/><stop offset="1" stop-color="#8a5fc4"/></linearGradient><linearGradient id="cleL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8" stop-opacity=".55"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></linearGradient></defs><rect width="1280" height="800" fill="url(#cleW)"/>${[330, 560, 790, 1000].map(x => `<path d="M${x - 60} 470V230a60 60 0 0 1 120 0v240z" fill="#241a54" stroke="#ffd98a" stroke-width="7" opacity=".55"/>`).join('')}<path d="M0 560h1280v240H0z" fill="#f0c48a"/>${range(-8, 8).map(i => `<path d="M${640 + i * 90} 560h45L${640 + (i * 2 + 1) * 95} 800H${640 + i * 190}z" fill="#e0a868"/>`).join('')}<path d="M0 552h1280v14H0z" fill="${K}"/><path d="M420 0L170 640h330zM860 0l250 640H780z" fill="url(#cleL)"/><g stroke="${K}" stroke-width="5"><path d="M0 0h180q-10 230-180 420z" fill="#d1335b"/><path d="M1280 0h-180q10 230 180 420z" fill="#d1335b"/><path d="M0 0h1280v34q-80 44-160 0-80 44-160 0-80 44-160 0-80 44-160 0-80 44-160 0-80 44-160 0-80 44-160 0-80 44-160 0z" fill="#e8456b"/></g><g fill="#ffe14d">${[[230, 170], [1050, 420], [250, 480], [1060, 90], [450, 110], [700, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g></svg>`;

  const put = (e, x, y, w, h) => { Object.assign(e.style, { left: x + 'px', top: y + 'px' }); if (w) e.style.width = w + 'px'; if (h) e.style.height = h + 'px'; return e; };
  const kinds = n => { const l = G.shuffle(KINDS); return range(0, n - 1).map(i => l[i % 6]); };
  const mk = (k, w) => { const e = G.el('button', 'CLE-d', solo(k)); e.style.width = w + 'px'; e.style.height = w * 1.2 + 'px'; e.w = w; return e; };
  const floor = (w, h) => { const f = G.el('div', 'CLE-fl'); f.style.width = w + 'px'; f.style.height = h + 'px'; return f; };
  const hearts = f => f.querySelectorAll('.CLE-h').forEach(e => e.remove());
  const link = (f, a, b, x, y) => { put(a, x, y); put(b, x + a.w * .9, y); [a, b].forEach(e => { e.classList.add('CLE-hold'); e.classList.remove('sel', 'lone'); }); f.appendChild(put(G.el('div', 'CLE-h', '💗'), x + a.w * .95 - 21, y - 22)); };

  // đám đông ở trên, sàn nhảy ở dưới
  function crowd(n) {
    const w = n > 8 ? 84 : 98, f = floor(800, 372), st = put(G.el('div', 'CLE-stage'), 0, 252, 800, 118), ds = kinds(n).map(k => mk(k, w)); let pairs = [];
    f.append(st, put(G.el('div', 'CLE-n', n), 0, 60), ...ds);
    const top = Math.ceil(n / 2), step = Math.min(140, 640 / top), home = i => { const r = i < top ? 0 : 1; return [130 + (i - r * top) * step + r * step / 2, r * 112 + (i % 2) * 12]; };
    const draw = () => { hearts(f); ds.forEach((d, i) => { d.classList.remove('CLE-hold', 'lone', 'sel'); put(d, ...home(i)); }); const pw = w * 1.9 + 6, x0 = 400 - pairs.length * pw / 2; pairs.forEach(([a, b], i) => link(f, a, b, x0 + i * pw, 362 - w * 1.2)); };
    const F = { f, ds, free: () => ds.filter(d => !pairs.some(p => p.includes(d))), add(a, b) { pairs.push([a, b]); draw(); }, split(a) { pairs = pairs.filter(p => !p.includes(a)); draw(); }, reset() { pairs = []; draw(); },
      async all(c, slow) { for (let l; (l = F.free()).length > 1;) { F.add(l[0], l[1]); if (slow) { G.sfx('pop'); await c.nap(480); } } F.free().forEach(d => d.classList.add('lone')); } };
    draw(); return F;
  }
  // hai hàng: hàng trên a bạn, hàng dưới b bạn; mỗi cột là một đôi
  function rows(a, b, max, noNum) {
    const m = max || Math.max(a, b), x0 = noNum ? 10 : 96, cw = Math.min(108, (790 - x0) / m), w = cw * .94, h = w * 1.2, f = floor(x0 + m * cw + 6, h * 2 + 44), R = { f, cols: [], h, x0, cw };
    const ks = [kinds(m), kinds(m)];
    R.add = i => { const pill = i < Math.min(a, b) || max ? f.appendChild(put(G.el('div', 'CLE-pill'), x0 + i * cw, 0, cw - 4, h * 2 + 40)) : null; const d = [a, b].flatMap((n, r) => i < n || max ? [f.appendChild(put(mk(ks[r][i], w), x0 + i * cw + 1, 8 + r * (h + 20)))] : []); R.cols.push({ pill, d }); };
    R.pop = () => { const c = R.cols.pop(); [c.pill, ...c.d].forEach(e => e.remove()); };
    if (!max) range(0, m - 1).forEach(R.add);
    if (!noNum) f.append(put(G.el('div', 'CLE-n', a), 0, h / 2 - 34), put(G.el('div', 'CLE-n', b), 0, h * 1.5 - 14));
    R.off = () => R.cols.forEach(c => c.pill && c.pill.classList.remove('on'));
    R.count = async (c, quiet) => {      // quiet: đôi cuối chỉ sáng lên, bé tự đếm nốt
       await c.say(P.byTwo); for (let i = 0; i < R.cols.length; i++) if (R.cols[i].pill) { R.cols[i].pill.classList.add('on'); if (quiet && i === R.cols.length - 1) await c.nap(900); else await c.say(N[2 * i + 2]); } };
    return R;
  }
  const signs = () => [{ e: true, cls: 'CLE-s', html: EVEN + '<span>chẵn</span>' }, { e: false, cls: 'CLE-s', html: ODD + '<span>lẻ</span>' }];
  const tk = (n, extra = '') => `<span>${n}</span>${extra}<span class="CLE-pic">${team(n)}</span>`;

  function rounds(c, lv) {
    // tự ghép đôi rồi chọn biển
    const pairQ = n => () => {
      let F, sel, sign, btn;
      const mark = v => { sign = v; btn.forEach(b => b.classList.toggle('sel', b._e === v)); };
      const reset = () => { sel = null; mark(null); F.reset(); };
      return c.make({
        key: 'ghep-' + n, label: `Ghép đôi ${n} bạn, chọn chẵn hay lẻ`,
        build(host, api) {
          F = crowd(n); host.append(F.f);
          btn = signs().map(o => { const b = G.el('button', 'K3-card CLE-s', o.html); b._e = o.e; api.row.appendChild(b); return api.on(b, () => mark(o.e)); });
          const free = d => F.free().includes(d), hit = d => { if (!free(d)) { sel = null; F.split(d); } else if (sel === d) { sel = null; d.classList.remove('sel'); } else if (sel) { const s = sel; sel = null; F.add(s, d); } else { sel = d; d.classList.add('sel'); } };
          F.ds.forEach(d => api.drag(d, { targets: () => F.free().filter(x => x !== d), drop: t => { sel = null; if (!free(d)) F.split(d); else if (t) F.add(d, t); }, tap: () => hit(d) }));
        },
        ready: () => { if (sign == null) btn.forEach(b => c.retrigger(b, 'pulse')); return sign != null; },
        check: () => F.free().length > 1 ? 'more' : sign === even(n) || 'sign',
        reset, wrong: () => { reset(); F.all(c); mark(!even(n)); },
        solve: async fast => { reset(); await F.all(c, !fast); mark(even(n)); if (!fast) await c.say(parity(n)); },
        ask: () => c.say([P.pair, P.sign]),
        explain: async r => { if (r === 'more') return c.lit(F.free(), P.more); await F.all(c); await c.say([even(n) ? P.none : P.lone, P.sign]); },
        brief: r => c.say(r === 'more' ? P.more : even(n) ? P.none : P.lone),
        after: async () => { await F.all(c); await c.say([parity(n), know(n)]); },
      });
    };
    const parQ = n => () => {
      const F = crowd(n);
      return c.choice({
        key: 'chanle-' + n, label: `${n} là chẵn hay lẻ`, scene: F.f, options: signs().map(o => ({ ...o, ok: o.e === even(n) })),
        ask: () => c.say(P.par),
        explain: async () => { await c.say(P.try2); await F.all(c, true); await c.say([even(n) ? P.none : P.lone, P.sign]); },
        after: async () => { await F.all(c); await c.say([parity(n), know(n)]); },
      });
    };
    const sortQ = (ns, num) => () => c.sort({
      key: num ? 'xep-so' : 'xep-nhom', label: num ? 'Xếp số chẵn, số lẻ tới 20' : 'Xếp nhóm đủ đôi, nhóm dư một',
      bins: signs().map(o => ({ id: +o.e, html: o.html })), items: ns.map(n => ({ n, bin: +even(n), html: num ? `<b>${n}</b>` : `<span class="K3-p">${team(n)}</span>` })),
      ask: () => c.say(num ? P.sort2 : P.sort), show: it => num ? c.say(N[it.n]) : null,
      explain: async (it, b, api) => { if (num) { api.el.innerHTML = `<b style="font-size:84px">${it.n}</b><span class="K3-p">${team(it.n)}</span>`; await c.say(P.try2); } await c.lit(api.el, even(it.n) ? P.none : P.lone); },
      placed: it => c.say(parity(it.n)),
    });
    // mời từng đôi cho tới khi đủ số khách (đếm cách hai)
    const inviteQ = t => () => {
      let R; const set = k => { while (R.cols.length > k) R.pop(); while (R.cols.length < k) R.add(R.cols.length); R.off(); };
      return c.make({
        key: 'moi-' + t, label: `Mời từng đôi cho đủ ${t} bạn`,
        build(host, api) {
          R = rows(0, 0, 10, true); R.f.style.marginBottom = '40px'; const p = G.el('div', 'K3-panel', `<span>💌</span><span>${t}</span>`); p.style.padding = '0 34px'; host.append(p, R.f); host.classList.add('CLE-in');
          [['+', 1], ['−', -1]].forEach(([s, d]) => { const b = G.el('button', 'K3-card CLE-b', `<span>${s}</span>${EVEN}`); api.row.appendChild(b); api.on(b, () => set(Math.max(0, Math.min(10, R.cols.length + d)))); });
        },
        ready: () => R.cols.length > 0, check: () => { const k = R.cols.length * 2; return k === t || (k < t ? 'few' : 'many'); },
        reset: () => R.off(), wrong: () => set(t / 2 - 1),
        solve: async fast => { if (fast) return set(t / 2); set(0); for (let i = 1; i <= t / 2; i++) { set(i); G.sfx('pop'); await c.say(N[2 * i]); } },
        ask: () => c.say([P.need, N[t], P.guests]),
        explain: async r => { await R.count(c); await c.say([P.need2, N[t], P[r]]); }, brief: r => c.say(P[r]), reask: 'Con sửa lại nhé.',
        after: () => c.say([sum(t / 2, t / 2), parity(t)]),
      });
    };
    // gấp đôi; hide: hàng sau đứng sau màn
    const dblQ = (n, hide) => () => {
      const R = rows(n, n), t = 2 * n, s = t + 2 <= 20 && Math.random() < .5 ? 1 : -1;
      const cur = hide && R.f.appendChild(put(G.el('div', 'CLE-cur', '?'), 0, R.h + 20, R.x0 + n * R.cw + 6, R.h + 24));
      const open = async () => { if (cur) { cur.textContent = ''; cur.classList.add('up'); await c.nap(600); } };
      return c.choice({
        key: 'gapdoi-' + n, label: `Gấp đôi: ${n} + ${n}`, scene: R.f, options: [t, t + s, t + 2 * s].map(x => ({ x, ok: x === t, cls: 'num', html: x })),
        ask: () => c.say([P.row, N[n], hide ? P.hide : P.dbl]),
        explain: async o => { await c.say([P.chose, N[o.x], even(o.x) ? (o.x < t ? P.less : P.over) : P.noOdd]); await open(); await R.count(c, true); R.off(); },
        brief: () => c.say(sum(n, n)), after: async () => { await open(); await c.say([sum(n, n), parity(t)]); },
      });
    };
    // tìm vé chẵn (hoặc lẻ)
    const findQ = () => {
      const o = +(Math.random() < .5), E = G.shuffle(range(4, 20).filter(even)), D = G.shuffle(range(5, 19).filter(n => !even(n))), g = G.el('div', 'CLE-gr');
      const T = G.shuffle([...E.slice(0, 3), ...D.slice(0, 3)]).map(n => { const el = G.el('button', 'CLE-t', tk(n)); g.appendChild(el); return { n, el, ok: even(n) === !o }; });
      return c.tap({
        key: o ? 'tim-le' : 'tim-chan', label: o ? 'Tìm số lẻ tới 20' : 'Tìm số chẵn tới 20', scene: g, targets: T, reshuffle: () => G.shuffle(T).forEach(t => g.appendChild(t.el)), ask: () => c.say(P['find' + o]),
        explain: async t => { t.el.classList.add('show'); await c.lit(t.el, even(t.n) ? P.none : P.lone); await c.say(parity(t.n)); }, found: t => { t.el.classList.add('show'); return c.say(parity(t.n)); },
      });
    };
    // gần gấp đôi: n + (n + 1)
    const nearQ = n => () => {
      const flip = Math.random() < .5, a = flip ? n + 1 : n, b = flip ? n : n + 1, R = rows(a, b), t = a + b, last = R.cols[n].d[0];
      const pairs = async () => { R.cols.forEach(k => k.pill && k.pill.classList.add('on')); await c.say(sum(n, n)); last.classList.add('lone'); };
      return c.choice({
        key: 'gangapdoi-' + n, label: `${a} + ${b}`, scene: R.f, options: [t, t - 1, t + 1].map(x => ({ x, ok: x === t, cls: 'num', html: x })),
        ask: () => c.say(sumQ(n, n + 1)),
        explain: async o => { await c.say([P.chose, N[o.x]]); await c.lit(last, o.x < t ? P.forgot : P.extra); await pairs(); await c.say(P.plus); },
        brief: () => c.say(sum(n, n + 1)), after: async () => { await pairs(); await c.say([sum(n, n + 1), P.near]); },
      });
    };
    const kind = (a, b) => even(a) && even(b) ? 'ee' : even(a + b) ? 'oo' : 'eo';
    // hai nhóm nhập lại
    const joinQ = (a, b) => () => {
      const f = floor(810, 374), w = 84, k = kind(a, b), lone = [], ds = [];
      [a, b].forEach((n, g) => { const x = g * 420; f.append(put(G.el('div', 'CLE-stage'), x, 0, 390, 236), put(G.el('div', 'CLE-n', n), x + 153, 192)); const l = kinds(n), m = Math.ceil(n / 2), x0 = x + 195 - m * 45; range(0, n - 1).forEach(i => { const d = put(mk(l[i], w), x0 + (i >> 1) * 90 + 3, i % 2 ? 100 : 2); if (i === n - 1 && !even(n)) lone.push(d); f.appendChild(d); ds.push(d); }); });
      const merge = async () => { hearts(f); if (lone.length === 2) link(f, ...lone, 325, 268); else lone.forEach(d => { put(d, 363, 268); d.classList.add('lone'); }); await c.nap(500); await c.say(P[k + 'A']); };
      return c.choice({
        key: `nhap-${a}-${b}`, label: `${a} + ${b} là chẵn hay lẻ`, scene: f, options: signs().map(o => ({ ...o, ok: o.e === even(a + b) })),
        ask: () => c.say(P.join), explain: async () => { await c.lit(lone.length ? lone : ds, P[k]); await c.say(P[k + 'Q']); }, brief: merge, after: async () => { await merge(); await c.say(parity(a + b)); },
      });
    };
    const pickQ = ns => () => {
      let B, sel = []; const draw = () => B.forEach(b => b.classList.toggle('sel', sel.includes(b))), set = l => { sel = l; draw(); }, good = () => { const e = ns.filter(even), o = ns.filter(n => !even(n)), g = e.length === 2 ? e : o; return B.filter(b => g.includes(b._n)); };
      return c.make({
        key: 'chonnhom', label: `Chọn hai nhóm gộp lại thành số chẵn (${ns.join(', ')})`,
        build(host, api) { const g = G.el('div', 'CLE-gs'); host.append(g); B = G.shuffle(ns).map(n => { const b = G.el('button', 'K3-card CLE-g', tk(n)); b._n = n; g.appendChild(b); return api.on(b, () => set(sel.includes(b) ? sel.filter(x => x !== b) : [...sel, b].slice(-2))); }); },
        ready: () => sel.length === 2, check: () => even(sel[0]._n + sel[1]._n) || 'eo', reset: () => set([]), wrong: () => set([B.find(b => even(b._n)), B.find(b => !even(b._n))]),
        solve: async fast => { const g = good(); if (fast) return set(g); for (const b of g) { set([...sel, b]); G.sfx('pop'); await c.nap(500); } },
        ask: () => c.say(P.pick), explain: async () => { await c.lit(sel, P.eo); await c.say(P.eoA); }, brief: () => c.say(P.eoA),
        after: () => { const [a, b] = sel.map(x => x._n); return c.say([P[kind(a, b) + 'A'], parity(a + b)]); },
      });
    };
    const signQ = () => {
      const g = G.el('div', 'CLE-gr'), T = G.shuffle(range(5, 20)).slice(0, 6).map((n, i) => { const ok = i < 2, e = even(n) !== ok; return { n, ok, el: G.el('button', 'CLE-t sign', tk(n, (e ? EVEN : ODD) + `<em>${e ? 'chẵn' : 'lẻ'}</em>`)) }; }), mix = () => G.shuffle(T).forEach(t => g.appendChild(t.el));
      mix();
      return c.tap({
        key: 'bien-sai', label: 'Tìm biển chẵn lẻ treo nhầm', scene: g, targets: T, reshuffle: mix, ask: () => c.say(P.bad),
        explain: async t => { t.el.classList.add('show'); await c.lit(t.el, even(t.n) ? P.none : P.lone); await c.say([parity(t.n), P.okSign]); }, found: t => { t.el.classList.add('show'); t.el.querySelector('em').textContent = even(t.n) ? 'chẵn' : 'lẻ'; return c.say([P.badSign, parity(t.n)]); },
      });
    };
    const lineQ = L => () => {
      const box = G.el('div', 'CLE-cl'), im = k => `<span class="CLE-pic">${solo(k)}</span>`;
      const CL = L.clues.map(([k, text, v]) => { const el = box.appendChild(G.el('div', 'K3-panel', v[0] === '<' ? im(k) + im(v.slice(1)) : v[0] === '>' ? im(v.slice(1)) + im(k) : im(k) + `<span>${v}</span>`)); return { k, text, el }; });
      const clue = k => CL.find(x => x.k === k), tell = async (x, pos, api) => { const s = api.slots[pos]; s.classList.add('lit'); await c.say(ORD[pos]); await (x ? c.lit(x.el, x.text) : c.say(P.rest)); s.classList.remove('lit'); };
      return c.order({
        key: 'thutu-' + L.id, label: 'Xếp thứ tự: thứ nhất, thứ hai, ngay trước, ngay sau', skill: 'so.tia', scene: box, slots: ['1', '2', '3', '4'], slotSize: [150, 164], items: L.seq.map((k, pos) => ({ k, pos, cls: 'CLE-w', html: im(k) })),
        ask: async () => { await c.say(P.line); for (const x of CL) await c.lit(x.el, x.text); },
        explain: (it, pos, api) => tell(clue(it.k) || clue(L.seq[pos]), pos, api), brief: (it, pos, api) => tell(clue(L.seq[pos]), pos, api), after: () => c.say(P.lineOk),
      });
    };
    const E = G.shuffle([4, 6, 8]), O = G.shuffle([5, 7, 9]), first = Math.random() < .5;
    if (lv === 1) return [pairQ(first ? E[0] : O[0]), sortQ([...G.shuffle([2, 4, 6, 8]).slice(0, 2), ...G.shuffle([3, 5, 7]).slice(0, 2)]), pairQ(first ? O[0] : E[0]), parQ(first ? E[1] : O[1]), parQ(one([10, O[2], E[2]]))];
    if (lv === 2) { const d = G.shuffle([6, 7, 8, 9, 10]); return [inviteQ(one([8, 10, 12])), dblQ(d[0]), sortQ([...G.shuffle([10, 12, 14, 16, 18, 20]).slice(0, 2), ...G.shuffle([9, 11, 13, 15, 17, 19]).slice(0, 2)], true), dblQ(d[1], true), findQ, inviteQ(one([14, 16, 18]))]; }
    const m = G.shuffle([5, 6, 7, 8, 9]), j = one([[3, 5], [5, 7], [3, 7], [4, 5], [6, 3], [4, 7], [4, 6]]);
    return [nearQ(m[0]), joinQ(...j), lineQ(one(LINES)), pickQ(one([[3, 5, 6], [5, 7, 4], [4, 6, 7], [4, 8, 5], [3, 7, 8], [6, 8, 3]])), signQ, nearQ(m[1])];
  }

  const finale = () => { const b = G.el('div', 'K3-panel'); b.style.cssText = 'margin:auto;background:none;border:0;box-shadow:none;gap:30px'; b.innerHTML = [['tho', 'gau'], ['meo', 'ech'], ['heo', 'ga']].map(([x, y], i) => `<svg class="CLE-dance" style="animation-delay:-${i * .5}s;overflow:visible" width="240" height="180" viewBox="0 -20 190 145">${at(x, 0, 0, 1, 1)}${at(y, 92, 0, 1, 1)}${heart(96, 0, 1.6)}</svg>`).join(''); return b; };
  G.Q.add({
    id: 'chanle', area: 'so', skill: 'so.chanle', trains: ['so.tach', 'toan.cong', 'so.sosanh'],
    title: 'Vũ Hội Có Đôi', icon: '🕺', who: '🦉',
    story: (h, s) => `${h} ơi, ${s} ơi! Vũ hội sắp mở mà các bạn chưa có đôi. Giúp cô Cú nhé!`,
    goals: ['Mình ghép đôi để tìm số chẵn và số lẻ nhé.', 'Mình đếm theo đôi và tính gấp đôi nhé.', 'Thử thách khó đây! Mình tính gần gấp đôi và nhập các nhóm lại nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, finale,
    lines: () => [...Object.values(P), 'Con sửa lại nhé.', ...ORD, ...LINES.flatMap(l => l.clues.map(x => x[1])), ...range(2, 20).map(parity), ...range(4, 10).map(n => sum(n, n)), ...range(5, 9).flatMap(n => [sum(n, n + 1), sumQ(n, n + 1)])],
  });
})();

