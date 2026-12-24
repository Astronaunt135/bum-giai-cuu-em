// ===== Nhiệm vụ "Đoán Rồi Thả" (noichim) — đoán, thả vào chậu, xem nổi hay chìm, rồi rút ra điều vừa thấy =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', W = 620;
  const pick = (a, n) => G.shuffle(a).slice(0, n), one = a => pick(a, 1)[0], S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const spoon = f => `<path d="M40 46h52a5 5 0 0 1 0 11H40z" fill="${f}" ${S}/><ellipse cx="26" cy="51" rx="22" ry="14" fill="${f}" ${S}/><ellipse cx="25" cy="49" rx="13" ry="7" fill="#fff" opacity=".45"/>`;
  const rock = 'M10 70Q8 44 30 32Q52 14 74 32Q94 46 90 72Q86 84 50 84Q14 84 10 70z';

  // Món đồ: f = nổi; mat = làm bằng gì; w = 1 nặng, 0 nhẹ; y = mực nước khi nổi; b = mép dưới của hình (trên 100)
  const I = {
    bong: { n: 'Quả bóng', f: 1, mat: 'air', y: 72, b: 90, a: `<circle cx="50" cy="50" r="38" fill="#fff" ${S}/><path d="M50 12Q18 50 50 88A38 38 0 0 1 50 12z" fill="#ff5d5d" ${S}/><path d="M50 12Q82 50 50 88A38 38 0 0 0 50 12z" fill="#3fa7ff" ${S}/><circle cx="50" cy="13" r="6" fill="#ffd23f" ${S}/>` },
    vit: { n: 'Con vịt đồ chơi', f: 1, mat: 'air', y: 68, b: 86, a: `<path d="M8 50Q20 58 34 52H62Q94 52 90 66Q84 86 48 86Q12 86 8 50z" fill="#ffd23f" ${S}/><circle cx="66" cy="34" r="23" fill="#ffd23f" ${S}/><path d="M86 32l12 5-12 7z" fill="#ff8a3c" ${S}/><circle cx="72" cy="29" r="4.5" fill="${K}"/><path d="M30 64q14 12 28 0" fill="none" ${S}/>` },
    la: { n: 'Chiếc lá', f: 1, w: 0, y: 58, b: 68, a: `<path d="M6 54Q34 22 90 48Q50 82 6 54z" fill="#6cc644" ${S}/><path d="M2 55Q40 50 82 49M36 52l10-12M54 50l10-9M40 52l12 11M58 50l10 8" fill="none" stroke="#2f7d2b" stroke-width="4" stroke-linecap="round"/>` },
    long: { n: 'Chiếc lông vũ', f: 1, w: 0, y: 58, b: 66, a: `<path d="M20 56Q36 26 94 38Q74 70 20 56z" fill="#bfe6ff" ${S}/><path d="M4 62Q40 52 84 42M44 52l4-12M60 48l5-10M50 51l10 10" fill="none" stroke="#4a7fb5" stroke-width="4" stroke-linecap="round"/>` },
    tao: { n: 'Quả táo', f: 1, mat: 'fruit', y: 42, b: 90, a: `<path d="M50 30Q28 16 14 38Q6 68 32 88Q42 92 50 87Q58 92 68 88Q94 68 86 38Q72 16 50 30z" fill="#e8403a" ${S}/><path d="M50 30Q50 18 58 8" fill="none" ${S}/><path d="M56 18Q72 4 84 14Q72 26 56 18z" fill="#6cc644" ${S}/><ellipse cx="28" cy="46" rx="6" ry="11" fill="#fff" opacity=".5"/>` },
    que: { n: 'Que gỗ', f: 1, mat: 'go', w: 0, y: 61, b: 62, a: `<rect x="3" y="40" width="94" height="21" rx="10" fill="#e8b877" ${S}/><path d="M16 48h34M44 54h38" stroke="#b9804a" stroke-width="3" stroke-linecap="round"/>` },
    thiago: { n: 'Thìa gỗ', f: 1, mat: 'go', y: 62, b: 67, a: spoon('#d99a5b') },
    khoi: { n: 'Khối gỗ', f: 1, mat: 'go', y: 52, b: 88, a: `<path d="M14 34L34 16H88V68L70 86H14z" fill="#c98a4e" ${S}/><rect x="14" y="34" width="56" height="54" fill="#f0c283" ${S}/><path d="M70 34L88 16" ${S}/><path d="M24 48q18-8 36 0M24 62q18 8 36 0M24 76q18-6 36 0" fill="none" stroke="#b9804a" stroke-width="4"/>` },
    khuc: { n: 'Khúc gỗ to', f: 1, mat: 'go', w: 1, y: 52, b: 82, a: `<path d="M16 24H84Q98 24 98 53T84 82H16z" fill="#a5683a" ${S}/><ellipse cx="17" cy="53" rx="15" ry="29" fill="#f0c283" ${S}/><ellipse cx="17" cy="53" rx="7" ry="15" fill="none" stroke="#b9804a" stroke-width="4"/><path d="M44 38h36M52 54h34M42 69h34" stroke="#6f4122" stroke-width="4" stroke-linecap="round"/>` },
    dua: { n: 'Quả dưa hấu', f: 1, mat: 'fruit', w: 1, y: 36, b: 90, a: `<ellipse cx="50" cy="52" rx="47" ry="38" fill="#4fb04a" ${S}/><path d="M22 24q-12 28 0 56M40 15q-8 37 0 74M60 15q8 37 0 74M78 24q12 28 0 56" fill="none" stroke="#1f6b2c" stroke-width="7"/><path d="M50 14q2-10 12-10" fill="none" ${S}/>` },
    bi: { n: 'Quả bí ngô', f: 1, mat: 'fruit', w: 1, y: 44, b: 90, a: `<ellipse cx="26" cy="56" rx="23" ry="32" fill="#ff9a3c" ${S}/><ellipse cx="74" cy="56" rx="23" ry="32" fill="#ff9a3c" ${S}/><ellipse cx="50" cy="56" rx="24" ry="34" fill="#ffae55" ${S}/><path d="M46 24q-2-14 8-20l8 5q-6 6-5 15z" fill="#4f9a3c" ${S}/>` },
    nap: { n: 'Nắp chai nhựa', f: 1, mat: 'nhua', w: 0, y: 58, b: 74, a: `<path d="M20 42V64Q50 82 80 64V42z" fill="#2f8fe6" ${S}/><ellipse cx="50" cy="42" rx="30" ry="12" fill="#7cc4ff" ${S}/><path d="M32 57v12M44 60v13M56 60v13M68 57v12" stroke="${K}" stroke-width="3"/>` },
    chai: { n: 'Chai nhựa rỗng', f: 1, mat: 'air', y: 60, b: 72, a: `<path d="M6 34Q6 30 12 30H62Q74 32 80 43H86V59H80Q74 70 62 72H12Q6 72 6 68z" fill="#d6f3ff" ${S}/><rect x="86" y="40" width="11" height="22" rx="3" fill="#ff5d5d" ${S}/><rect x="22" y="31" width="26" height="40" fill="#58c43a" ${S}/><path d="M56 40h10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
    da: { n: 'Viên đá', mat: 'da', b: 86, a: `<path d="${rock}" fill="#a7a9b8" ${S}/><path d="M30 44l14-8M62 60l14-6M28 66l12 4" stroke="#74768a" stroke-width="5" stroke-linecap="round"/>` },
    tang: { n: 'Tảng đá to', mat: 'da', w: 1, b: 94, a: `<path d="M3 88Q0 50 20 38Q28 8 56 10Q84 10 86 42Q102 56 97 92z" fill="#8f92a6" ${S}/><path d="M24 44l18 8M58 26l12 12M66 62l16-6M26 72l20-4" stroke="#62657a" stroke-width="5" stroke-linecap="round"/>` },
    soi: { n: 'Viên sỏi nhỏ', mat: 'da', w: 0, b: 66, a: `<ellipse cx="50" cy="52" rx="23" ry="14" fill="#c9b9a6" ${S}/><path d="M38 49q8-6 16-4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    khoa: { n: 'Chìa khoá', mat: 'kl', b: 74, a: `<path d="M40 44H94V56H86V68H76V56H68V64H58V56H40z" fill="#c3c9d8" ${S}/><circle cx="25" cy="50" r="21" fill="#c3c9d8" ${S}/><circle cx="21" cy="50" r="8" fill="#fffaf0" ${S}/>` },
    xu: { n: 'Đồng xu', mat: 'kl', w: 0, b: 78, a: `<circle cx="50" cy="52" r="24" fill="#f3bd3c" ${S}/><circle cx="50" cy="52" r="15" fill="none" stroke="#b97f12" stroke-width="4"/><path d="M50 44v16" stroke="#b97f12" stroke-width="6" stroke-linecap="round"/>` },
    thia: { n: 'Thìa kim loại', mat: 'kl', b: 67, a: spoon('#b9c2d4') },
    kep: { n: 'Kẹp giấy', mat: 'kl', w: 0, b: 66, a: `<path d="M74 40H28a11 11 0 0 0 0 22H78a8 8 0 0 0 0-15H34" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M74 40H28a11 11 0 0 0 0 22H78a8 8 0 0 0 0-15H34" fill="none" stroke="#b9c2d4" stroke-width="5" stroke-linecap="round"/>` },
    oc: { n: 'Con ốc sắt', mat: 'kl', w: 0, b: 76, a: `<path d="M50 26L74 39V63L50 76L26 63V39z" fill="#aab3c6" ${S}/><circle cx="50" cy="51" r="11" fill="#fffaf0" ${S}/>` },
    ta: { n: 'Quả tạ sắt', mat: 'kl', w: 1, b: 92, a: `<path d="M32 46Q22 10 50 10T68 46" fill="none" stroke="${K}" stroke-width="17"/><path d="M32 46Q22 10 50 10T68 46" fill="none" stroke="#7d86a0" stroke-width="9"/><path d="M50 34a30 29 0 0 1 24 48L68 92H32L26 82A30 29 0 0 1 50 34z" fill="#5f6884" ${S}/><path d="M34 54q4-8 12-10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>` },
  };
  const ids = f => Object.keys(I).filter(k => f(I[k]));
  // đất nặn (khung 200x110): union nhiều mảnh, vẽ viền trước rồi tô sau
  const clay = o => {
    const m = o.ball ? ['<circle cx="100" cy="62" r="42"/>'] : o.roll ? ['<rect x="22" y="68" width="156" height="34" rx="17"/>'] : ['<rect x="22" y="80" width="156" height="24" rx="11"/>', o.l && '<path d="M8 22Q20 14 30 24L46 92 34 103 24 96z"/>', o.r && '<path d="M192 22Q180 14 170 24L154 92 166 103 176 96z"/>'].filter(Boolean);
    const u = m.join('');
    return `<svg viewBox="0 0 200 110">${o.l && o.r ? '<path d="M28 28H172L158 88H42z" fill="#ffe9d6"/>' : ''}<g fill="${K}" stroke="${K}" stroke-width="9" stroke-linejoin="round">${u}</g><g fill="#ff8a5c">${u}</g>${o.ball ? '<path d="M76 46q8-12 20-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>' : ''}</svg>`;
  };
  // hình nhỏ: chấm vàng ở trên mặt nước hoặc dưới đáy
  const mini = f => `<path d="M6 40H94V82Q94 94 82 94H18Q6 94 6 82z" fill="#7fd0ff"/><path d="M6 40q11-9 22 0t22 0 22 0 22 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M6 18V82Q6 94 18 94H82Q94 94 94 82V18" fill="none" ${S}/><circle cx="50" cy="${f ? 34 : 77}" r="14" fill="#ffd23f" ${S}/><path d="${f ? 'M80 76V54M71 63l9-10 9 10' : 'M80 50V74M71 65l9 10 9-10'}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- câu đọc
  const P = {
    guess: 'Con đoán xem, thả vào nước thì nổi hay chìm?', free: 'Đoán thử thôi, đoán sao cũng được.', drop: 'Con chạm vào món đồ để thả nhé.', same: 'Đúng như con đoán!', diff: 'Ồ, khác với mình đoán! Thế là mình biết thêm một điều.',
    f: 'nổi trên mặt nước.', s: 'chìm xuống đáy.', now: 'đang nổi hay đã chìm?', isF: 'Nổi là ở trên mặt nước.', isS: 'Chìm là xuống tận đáy.', look: 'Con nhìn vào chậu nhé.',
    gduo: 'Con đoán xem, món nào sẽ chìm?', whoS: 'Món nào đã chìm xuống đáy?', whoF: 'Món nào đang nổi trên mặt nước?', more: 'Con thả nốt món kia nhé.',
    sort: 'Món nổi vào rổ Nổi, món chìm vào rổ Chìm nhé.',
    bath: 'Em bé chỉ thích đồ chơi nổi. Con thả thử từng món vào chậu nhé.', bath2: 'Món nào chìm thì con chạm để vớt ra.', sinkIn: 'Còn món chìm trong chậu. Mình phải vớt ra.', floatOut: 'Còn món nổi chưa được vào chậu.',
    blind: 'Lần này con chọn trước, rồi mới được thả. Con chọn hết những món sẽ nổi nhé.', sinkB: 'Có món con chọn sẽ bị chìm.', floatB: 'Còn món nổi mà con chưa chọn.',
    likeF: 'Món nào khác cũng sẽ nổi như thế?', likeS: 'Món nào khác cũng sẽ chìm như thế?',
    rec: 'Con thả từng món, rồi chạm ô bên dưới để ghi nổi hay chìm.', recBad: 'Có ô ghi chưa đúng với chậu nước.',
    odd: 'Bức tranh này vẽ nhầm rồi! Con tìm hai món đang ở sai chỗ nhé.', oddOk: 'Món này ở đúng chỗ rồi.', tab: 'Vịt ghi bảng kết quả, nhưng nhầm hai ô. Con tìm giúp Vịt nhé.', tabOk: 'Ô này Vịt ghi đúng rồi.',
    sign: 'Hình voi là nặng, hình kiến là nhẹ.', hv: 'rất nặng.', lt: 'rất nhẹ.', hf: 'Món nào nặng mà vẫn nổi?', ls: 'Món nào nhẹ mà vẫn chìm?', weigh: 'Nặng hay nhẹ thôi thì chưa đủ. Mình phải thả thử mới biết.',
    sayH: 'Vịt nói: Món nào nặng cũng chìm!', sayL: 'Vịt nói: Món nào nhẹ cũng nổi!', counter: 'Món nào cho thấy Vịt nói sai?', agree: 'Như vậy là giống lời Vịt nói.', notH: 'Nhưng Vịt đang nói về món nặng cơ.', notL: 'Nhưng Vịt đang nói về món nhẹ cơ.',
    clay: 'Cục đất nặn', shape: 'Vẫn chỗ đất đó, nặn kiểu nào thì sẽ nổi?', ball: 'Cục đất đặc thì chìm.', roll: 'Khúc đất này vẫn đặc, nên chìm.', flat: 'Tấm đất phẳng bị nước tràn lên trên, nên chìm.', leak: 'Một bên chưa có thành, nước tràn vào nên chìm.', boat: 'Thuyền có thành cao, bên trong chứa không khí, nên nổi.',
    mold: 'Con nặn cục đất này thành thuyền nổi để chở Vịt nhé. Con chạm vào mũi tên để nặn.', ride: 'Vịt lên thuyền rồi! Đổi hình dạng, đất nặn nổi được.',
    end: 'Mình đoán, mình thả, mình xem. Con đúng là nhà khoa học nhí!',
  };
  const MAT = { go: 'Đồ gỗ này nổi được, vì gỗ nhẹ hơn nước.', kl: 'Đồ này làm bằng kim loại đặc, nên chìm.', da: 'Đá đặc và nặng hơn nước, nên chìm.', nhua: 'Đồ nhựa này nhẹ hơn nước, nên nổi.', air: 'Bên trong có nhiều không khí, nên nổi.', fruit: 'Trong quả có chứa không khí, nên nổi.' };
  const res = k => [I[k].n, I[k].f ? P.f : P.s], why = k => I[k].mat ? [...res(k), MAT[I[k].mat]] : res(k), wt = k => [I[k].n, I[k].w ? P.hv : P.lt];

  const CSS = `
.NOI-tub{position:relative;width:${W}px;flex:none}
.NOI-tub>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.NOI-tub>svg.w{z-index:4}
.NOI-it{position:absolute;z-index:3;background:none;border:0;padding:0;transition:top .75s cubic-bezier(.45,.05,.6,1)}
.NOI-it.slow{transition:top 1.5s cubic-bezier(.3,.2,.5,1)}
.NOI-it>span{display:block;width:100%;height:100%}
.NOI-it svg{width:100%;height:100%;overflow:visible;display:block}
.NOI-it.fl>span{animation:NOI-bob 1.9s ease-in-out infinite}
.NOI-it.on>span{filter:drop-shadow(0 0 7px #ffb800) drop-shadow(0 0 7px #ffb800)}
.K3-root .NOI-it.Q-lit{background:rgba(255,230,128,.75)!important;border-radius:26px;z-index:6}
.K3-root .NOI-it.g-locked{opacity:1;filter:none}
@keyframes NOI-bob{50%{transform:translateY(8px) rotate(3deg)}}
.NOI-bub{position:absolute;z-index:5;width:16px;height:16px;border-radius:50%;border:4px solid #fff;animation:NOI-up 1.2s ease-out forwards;pointer-events:none}
@keyframes NOI-up{to{transform:translateY(-110px);opacity:0}}
.K3-card.NOI-my{background:#ffe680;opacity:1!important;filter:none!important}
.NOI-gap{width:96px;display:flex;justify-content:center}
.NOI-gap i{width:32px}
.NOI-w{font-size:52px;line-height:60px}
.K3-card.pic .K3-p.NOI-cl{width:180px;height:100px}
.NOI-cell{width:112px;height:120px;border-radius:26px;background:#fffaf0;border:6px solid ${K};font-size:60px;font-weight:900;padding:6px;box-shadow:0 7px 0 ${K}}
.NOI-cell svg{width:88px;height:88px}
.NOI-row{position:relative;width:${W}px;height:128px}
.NOI-row .NOI-cell{position:absolute;top:0}
.NOI-tab{display:flex;gap:10px}
.NOI-tab button{width:116px;height:216px;border-radius:26px;background:#fffaf0;border:6px solid ${K};padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.NOI-tab svg{width:92px;height:92px}
.NOI-say{position:absolute;right:6px;top:0;display:flex;align-items:center;gap:8px;z-index:7}
.NOI-say>svg{width:112px;height:112px;transform:scaleX(-1)}
.NOI-say .K3-panel{padding:4px 18px;font-size:46px;gap:8px;border-radius:28px;box-shadow:none}
.NOI-say .K3-panel svg{width:74px;height:74px}
.NOI-ar{position:absolute;z-index:7;width:96px;height:96px;border-radius:50%;background:#ffd23f;border:5px solid ${K};font-size:50px;font-weight:900;line-height:1;padding:0}
.q_noichim3 .K3-card.pic{width:206px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9c9"/><path d="M0 330h1280v320H0z" fill="#ffd3b0"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 80} 330v320" stroke="#fff" stroke-width="5" opacity=".7"/>`).join('')}<path d="M0 410h1280M0 490h1280M0 570h1280" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M0 322h1280v18H0z" fill="#ff9f7a" stroke="${K}" stroke-width="4"/><path d="M0 650h1280v150H0z" fill="#b98adf"/><path d="M0 640h1280v20H0z" fill="#8f63b8" stroke="${K}" stroke-width="4"/><g stroke="${K}" stroke-width="5"><circle cx="1180" cy="430" r="62" fill="#c9efff"/><path d="M1180 368v124M1118 430h124" fill="none"/></g><g fill="#fff" opacity=".75"><circle cx="70" cy="300" r="26"/><circle cx="120" cy="250" r="16"/><circle cx="60" cy="210" r="12"/><circle cx="1190" cy="600" r="20"/><circle cx="1230" cy="560" r="12"/></g></svg>`;

  // Chậu kính. o: { h cao, surf mặt nước, s cỡ món, n số chỗ, shelf có kệ }
  function tub(o) {
    const { h, surf, s, n } = o, el = G.el('div', 'NOI-tub'), floor = h - 16, top = surf - (o.rim || 34), wave = `M12 ${surf}` + 'q18.6 -12 37.25 0t37.25 0'.repeat(8);
    el.style.height = h + 'px';
    el.innerHTML = `<svg viewBox="0 0 ${W} ${h}">${o.shelf ? `<rect x="6" y="${s + 4}" width="${W - 12}" height="16" rx="8" fill="#c98a4e" ${S}/>` : ''}<path d="M12 ${top}V${h - 40}Q12 ${h - 8} 44 ${h - 8}H${W - 44}Q${W - 12} ${h - 8} ${W - 12} ${h - 40}V${top}" fill="#eafaff"/><path d="${wave}V${h - 40}Q${W - 12} ${h - 8} ${W - 44} ${h - 8}H44Q12 ${h - 8} 12 ${h - 40}z" fill="#8fd8fb"/></svg>
<svg class="w" viewBox="0 0 ${W} ${h}"><path d="${wave}V${h - 40}Q${W - 12} ${h - 8} ${W - 44} ${h - 8}H44Q12 ${h - 8} 12 ${h - 40}z" fill="#3fb2f5" opacity=".2"/><path d="${wave}" fill="none" stroke="#fff" stroke-width="7"/><path d="M12 ${top}V${h - 40}Q12 ${h - 8} 44 ${h - 8}H${W - 44}Q${W - 12} ${h - 8} ${W - 12} ${h - 40}V${top}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M34 ${surf + 26}V${h - 60}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></svg>`;
    const x = i => 24 + (W - 48) * (i + .5) / n - s / 2;
    const t = {
      el, x,
      set(e, m) {      // m: 'home' | 'f' | 's'
        const it = e._it; e._m = m; e.classList.toggle('fl', m === 'f'); e.classList.toggle('slow', m === 's');
        e.style.top = (m === 'home' ? (o.home || 0) + (e._hh ? s - e._hh : 0) : m === 'f' ? surf - (e._hh || s) * (it.y || 60) / 100 : floor - (e._hh || s) * it.b / 100) + 'px';
      },
      add(k, i, m = 'home', tag = 'button') { const e = G.el(tag, 'NOI-it', `<span>${pic(I[k].a)}</span>`); e._it = I[k]; e._k = k; e.style.cssText = `left:${x(i)}px;width:${s}px;height:${s}px`; t.set(e, m); el.appendChild(e); return e; },
      real(e, f = e._it.f) {      // thả thật: kết quả đúng như ngoài đời
        t.set(e, f ? 'f' : 's'); G.sfx('pop');
        const L = parseFloat(e.style.left) + (parseFloat(e.style.width) / 2);
        for (let j = 0; j < (f ? 3 : 7); j++) setTimeout(() => { const b = G.el('i', 'NOI-bub'); b.style.left = L - 40 + Math.random() * 70 + 'px'; b.style.top = (f ? surf + 20 : surf + 30 + j * (floor - surf - 50) / 7) + 'px'; el.appendChild(b); setTimeout(() => b.remove(), 1200); }, 420 + j * 130);
      },
    };
    return t;
  }

  function rounds(c, lv) {
    // Lượt thử tự do, không chấm. Ngón tay chỉ vào khoảng giữa để không mách đáp án.
    async function tapOne(els, ear, ask, handAt) {
      const all = [...els, ear]; let busy = true;
      c.lock(all, true); await c.say(ask); c.lock(all, false); c.open(all); busy = false; if (handAt) c.showHand(handAt);
      return c.guard(new Promise((ok, no) => {
        ear.onclick = async () => { try { if (busy || c.tooFast(all)) return; busy = true; c.lock(all, true); await c.say(ask); busy = false; c.open(all); } catch (e) { no(e); } };
        els.forEach(e => { e.onclick = () => { if (busy || e.disabled || c.tooFast(all)) return; busy = true; G.sfx('tap'); c.hideHand(); c.lock(all, true); els.forEach(x => { delete x.dataset.ok; x.onclick = null; }); ok(e); }; });
        els.forEach(e => { e.dataset.ok = '1'; });
      }));
    }
    // đoán (opts: [{ v, html }]), rồi tự tay thả từng món
    async function guess(t, items, ask, opts, truth) {
      c.main.innerHTML = ''; c.hideHand();
      const sc = G.el('div', 'K3-scene'), ear = G.el('button', 'K3-ear', '🔊'), row = G.el('div', 'K3-cards'), gap = G.el('span', 'NOI-gap', '<i></i>');
      sc.append(t.el, ear); c.main.append(sc, row);
      const cards = opts.map(o => { const e = G.el('button', 'K3-card pic', o.html); e._v = o.v; return e; });
      row.append(cards[0], gap, cards[1]);
      const g = await tapOne(cards, ear, ask, gap.firstChild);
      g.classList.add('NOI-my'); cards.forEach(e => { if (e !== g) e.style.visibility = 'hidden'; });
      let left = items;
      while (left.length) {
        left.forEach(e => e.classList.add('K3-tap'));
        const e = await tapOne(left, ear, left === items ? P.drop : P.more, left[0]);
        e.classList.remove('K3-tap'); t.real(e); await c.nap(1700); left = left.filter(x => x !== e);
      }
      items.forEach(e => { e.disabled = true; e.classList.remove('K3-tap'); });
      await c.say(g._v === truth ? P.same : P.diff);
    }
    const FS = [{ v: 1, html: card(mini(1), 'Nổi') }, { v: 0, html: card(mini(0), 'Chìm') }];
    const TUB = n => tub({ h: 430, surf: 178, s: 132, n });
    const guess1 = (t, e, k) => guess(t, [e], [I[k].n, P.guess, P.free], FS, I[k].f ? 1 : 0);
    const itemCard = k => card(I[k].a), wCard = k => card(I[k].a, '<b class="NOI-w">' + (I[k].w ? '🐘' : '🐜') + '</b>');

    // đoán một món, thả, rồi hỏi điều vừa thấy
    const expQ = k => async () => {
      const t = TUB(1), e = t.add(k, 0); await guess1(t, e, k);
      return c.choice({
        key: 'thay-' + k, label: `${I[k].n}: ${I[k].f ? 'nổi' : 'chìm'}`, scene: t.el,
        options: FS.map(o => ({ ...o, ok: o.v === (I[k].f ? 1 : 0), cls: 'pic' })),
        ask: () => c.say([I[k].n, P.now]),
        explain: async o => { await c.say(o.v ? P.isF : P.isS); await c.lit(e, P.look); await c.say(res(k)); },
        brief: () => c.lit(e, res(k)), after: () => c.say(why(k)),
      });
    };
    // thả hai món, hỏi món nào nổi / chìm
    const duoQ = (a, b) => async () => {
      const t = TUB(2), [p, q] = G.shuffle([a, b]), E = [t.add(p, 0), t.add(q, 1)], wantF = Math.random() < .5, of = k => E.find(e => e._k === k);
      await guess(t, E, [P.gduo, P.free], [p, q].map(k => ({ v: k, html: itemCard(k) })), b);
      return c.choice({
        key: `doi-${a}-${b}`, label: `${I[a].n} nổi, ${I[b].n.toLowerCase()} chìm`, scene: t.el,
        options: [a, b].map(k => ({ k, ok: !!I[k].f === wantF, cls: 'pic', html: itemCard(k) })),
        ask: () => c.say(wantF ? P.whoF : P.whoS),
        explain: async o => { await c.lit(of(o.k), res(o.k)); await c.say(wantF ? P.isF : P.isS); }, brief: o => c.lit(of(o.k), res(o.k)),
        after: async () => { await c.say(res(a)); await c.say(res(b)); },
      });
    };
    // đoán một vật liệu, thả, rồi suy ra món khác cùng vật liệu
    const matQ = (k, same, diff) => async () => {
      const t = TUB(2), e = t.add(k, 0), f = !!I[k].f; await guess1(t, e, k); await c.say(why(k));
      return c.choice({
        key: 'giong-' + k, label: `Cùng ${f ? 'nổi' : 'chìm'} như ${I[k].n.toLowerCase()}`, skill: 'kh.vatlieu', scene: t.el,
        options: [same, ...diff].map(x => ({ k: x, ok: x === same, cls: 'pic', html: itemCard(x) })),
        ask: () => c.say(f ? P.likeF : P.likeS),
        explain: o => c.say(why(o.k)), brief: o => c.say(res(o.k)),
        after: async () => { const z = t.add(same, 1, 'home', 'div'); await c.nap(400); t.real(z); await c.nap(1500); await c.say(why(same)); },
      });
    };
    const sortQ = L => () => {
      const t = tub({ h: 236, surf: 78, s: 84, n: L.length, rim: 26 }); let i = 0;
      return c.sort({
        key: 'xep-' + lv, label: 'Xếp món nổi và món chìm', scene: t.el,
        bins: FS.map(o => ({ id: o.v, html: o.html })), items: L.map(k => ({ k, bin: I[k].f ? 1 : 0, html: itemCard(k) })),
        ask: () => c.say(P.sort), show: it => c.say(I[it.k].n),
        explain: async (it, bin, api) => { await c.lit(api.el, why(it.k)); }, brief: it => c.say(res(it.k)),
        placed: async it => { const e = t.add(it.k, i++, 'home', 'div'); await c.nap(60); t.real(e); await c.nap(it.bin ? 900 : 1500); },
      });
    };
    // chọn đồ chơi nổi cho em bé tắm. blind: chọn trước, bấm ✔ mới thả
    const bathQ = (L, blind) => () => {
      const t = tub({ h: 536, surf: 250, s: L.length > 5 ? 96 : 112, n: L.length, shelf: 1, rim: 44 }); let E = [];
      const isIn = e => blind ? e.classList.contains('on') : e._m !== 'home';
      const put = (e, v) => { if (blind) { e.classList.toggle('on', v); if (!v) t.set(e, 'home'); } else if (v) { if (!isIn(e)) t.real(e); } else t.set(e, 'home'); };
      return c.make({
        key: (blind ? 'chon-' : 'tam-') + lv, label: blind ? 'Chọn trước các món sẽ nổi' : 'Thử và giữ lại món nổi',
        build(host, api) {
          host.appendChild(t.el);
          E = G.shuffle(L).map((k, i) => { const e = t.add(k, i); if (blind) return api.on(e, () => put(e, !isIn(e))); return api.drag(e, { targets: () => [t.el], drop: () => put(e, !isIn(e)), tap: () => put(e, !isIn(e)) }); });
        },
        ready: () => E.some(isIn),
        check: () => E.some(e => isIn(e) && !e._it.f) ? 'sink' : E.some(e => !isIn(e) && e._it.f) ? 'float' : true,
        reset: () => E.forEach(e => put(e, false)), wrong: () => E.forEach(e => put(e, !e._it.f)),
        solve: async fast => { for (const e of E) if (e._it.f) { put(e, true); if (!fast) { G.sfx('pop'); await c.say(res(e._k)); } } },
        ask: () => c.say(blind ? P.blind : [P.bath, P.bath2]),
        explain: async r => {
          const e = E.find(x => r === 'sink' ? isIn(x) && !x._it.f : !isIn(x) && x._it.f);
          await c.say(r === 'sink' ? (blind ? P.sinkB : P.sinkIn) : blind ? P.floatB : P.floatOut);
          if (blind || r === 'float') { t.real(e); await c.nap(1500); } await c.lit(e, why(e._k));
        },
        after: async () => { if (!blind) return; for (const e of E.filter(isIn)) { e.classList.remove('on'); t.real(e); await c.nap(350); } await c.nap(900); await c.say(P.weigh); },
      });
    };
    // thả rồi ghi bảng kết quả
    const recQ = L => () => {
      const t = tub({ h: 400, surf: 176, s: 112, n: L.length }), v = L.map(() => -1); let E = [], C = [];
      const show = i => { C[i].innerHTML = v[i] < 0 ? '?' : pic(mini(v[i])); }, down = i => { if (E[i]._m === 'home') t.real(E[i]); };
      const bad = () => L.findIndex((k, i) => v[i] !== (I[k].f ? 1 : 0)), all = f => L.forEach((k, i) => { down(i); v[i] = f(k) ? 1 : 0; show(i); });
      return c.make({
        key: 'ghi-bang', label: 'Thả thử và ghi bảng kết quả',
        build(host, api) {
          const row = G.el('div', 'NOI-row'); host.append(t.el, row);
          E = L.map((k, i) => { const e = t.add(k, i); return api.on(e, () => down(i)); });
          C = L.map((k, i) => { const b = G.el('button', 'NOI-cell', '?'); b.style.left = t.x(i) + 'px'; row.appendChild(b); return api.on(b, () => { if (E[i]._m === 'home') { down(i); return; } v[i] = v[i] === 1 ? 0 : 1; show(i); }); });
        },
        ready: () => v.every(x => x >= 0), check: () => bad() < 0 || 'bad',
        reset: () => L.forEach((k, i) => { v[i] = -1; show(i); }), wrong: () => all(k => k === L[0] ? !I[k].f : I[k].f),
        solve: async fast => { if (fast) { all(k => I[k].f); return; } for (let i = 0; i < L.length; i++) { down(i); await c.say(res(L[i])); v[i] = I[L[i]].f ? 1 : 0; show(i); G.sfx('pop'); } },
        ask: () => c.say(P.rec),
        explain: async () => { const i = bad(); await c.say(P.recBad); C[i].classList.add('Q-lit'); await c.lit(E[i], res(L[i])); C[i].classList.remove('Q-lit'); },
      });
    };
    // tranh vẽ nhầm: hai món ở sai chỗ, tìm ra thì món đó về đúng chỗ
    const oddQ = () => {
      const F = pick(['bong', 'vit', 'khoi', 'tao', 'chai'], 3), X = pick(['da', 'khoa', 'thia', 'ta'], 2), bad = [F[0], X[0]], t = tub({ h: 560, surf: 190, s: 114, n: 5, rim: 50 });
      const T = G.shuffle([...F, ...X]).map((k, i) => ({ k, ok: bad.includes(k), el: t.add(k, i, !!I[k].f !== bad.includes(k) ? 'f' : 's') }));
      T.forEach(({ el, k }) => { if (el._m === 'f' && !I[k].f) t.set(el, 'f'); });
      return c.tap({
        key: 'tranh-nham', label: 'Tìm món vẽ sai chỗ', scene: t.el, targets: T,
        reshuffle: () => G.shuffle(T).forEach((x, i) => { x.el.style.left = t.x(i) + 'px'; }),
        ask: () => c.say(P.odd), explain: async x => { await c.lit(x.el, why(x.k)); await c.say(P.oddOk); }, brief: x => c.say([...res(x.k), P.oddOk]),
        found: async x => { t.real(x.el); await c.nap(1400); await c.say(res(x.k)); },
      });
    };
    // bảng Vịt ghi có hai ô nhầm
    const tabQ = () => {
      const L = G.shuffle([one(['dua', 'bi', 'khuc']), one(['nap', 'que', 'tao']), one(['kep', 'xu', 'oc']), one(['tang', 'ta']), one(['thiago', 'chai'])]), bad = [one(L.filter(k => I[k].f)), one(L.filter(k => !I[k].f))];
      const t = tub({ h: 400, surf: 160, s: 112, n: 5 }), row = G.el('div', 'NOI-tab'), box = G.el('div', 'Q-stack'); box.append(t.el, row);
      const T = L.map((k, i) => { const m = !!I[k].f !== bad.includes(k) ? 1 : 0, el = G.el('button', '', pic(I[k].a) + pic(mini(m))); row.appendChild(el); return { k, i, ok: bad.includes(k), el }; });
      const test = async x => { if (!x.e) { x.e = t.add(x.k, x.i, 'home', 'div'); await c.nap(60); t.real(x.e); await c.nap(1500); } };
      return c.tap({
        key: 'bang-nham', label: 'Tìm ô ghi sai trong bảng kết quả', scene: box, targets: T,
        ask: () => c.say(P.tab), explain: async x => { await test(x); await c.lit(x.el, res(x.k)); await c.say(P.tabOk); },
        reshuffle: () => G.shuffle(T).forEach(x => row.appendChild(x.el)),
        found: async x => { await test(x); x.el.lastChild.outerHTML = pic(mini(I[x.k].f ? 1 : 0)); await c.say(why(x.k)); },
      });
    };
    // nặng mà nổi, nhẹ mà chìm: đoán một món, thả cả ba, hỏi hai điều kiện
    const weightQ = heavy => async () => {
      const a = one(['dua', 'khuc', 'bi']), b = one(['kep', 'xu', 'soi', 'oc']), d = heavy ? one(['tang', 'ta']) : one(['la', 'long', 'nap']), okK = heavy ? a : b, first = one([a, b]);   // món đoán trước không phải lúc nào cũng là đáp án
      const t = TUB(3), L = G.shuffle([a, b, d]), E = L.map((k, i) => t.add(k, i)), of = k => E.find(e => e._k === k);
      await c.nap(50); E.forEach(e => { if (e._k !== first) e.style.opacity = .35; });
      await guess(t, [of(first)], [...wt(first), P.guess, P.free], FS, I[first].f ? 1 : 0);
      for (const e of E) if (e._k !== first) { e.style.opacity = 1; await c.say(wt(e._k)); t.real(e); await c.nap(1300); }
      return c.choice({
        key: (heavy ? 'nang-noi-' : 'nhe-chim-') + okK, label: `${I[okK].n}: ${heavy ? 'nặng mà nổi' : 'nhẹ mà chìm'}`, scene: t.el,
        options: L.map(k => ({ k, ok: k === okK, cls: 'pic', html: wCard(k) })),
        ask: () => c.say([P.sign, heavy ? P.hf : P.ls]),
        explain: async o => { await c.lit(of(o.k), [...wt(o.k), ...res(o.k)]); await c.say(heavy ? P.hf : P.ls); }, brief: o => c.say([...wt(o.k), ...res(o.k)]),
        after: async () => { await c.lit(of(okK), [...wt(okK), ...res(okK)]); await c.say(P.weigh); },
      });
    };
    // Vịt nói một luật sai, con tìm món cãi lại được
    const counterQ = heavy => () => {
      const good = heavy ? one(['dua', 'khuc', 'bi']) : one(['kep', 'xu', 'soi', 'oc']), agree = heavy ? one(['tang', 'ta']) : one(['la', 'long', 'que']), off = heavy ? one(['la', 'long', 'que']) : one(['tang', 'ta']);
      const t = TUB(1); t.el.appendChild(G.el('div', 'NOI-say', `<div class="K3-panel">${heavy ? '🐘' : '🐜'}<span>➜</span>${pic(mini(heavy ? 0 : 1))}</div>${pic(I.vit.a)}`));
      const drop = async k => { const e = t.add(k, 0, 'home', 'div'); e.style.left = '70px'; await c.nap(500); t.real(e); await c.nap(1500); return e; };
      return c.choice({
        key: (heavy ? 'cai-nang-' : 'cai-nhe-') + good, label: heavy ? 'Tìm món nặng mà nổi để sửa lời Vịt' : 'Tìm món nhẹ mà chìm để sửa lời Vịt', scene: t.el,
        options: [good, agree, off].map(k => ({ k, ok: k === good, cls: 'pic', html: wCard(k) })),
        ask: () => c.say([heavy ? P.sayH : P.sayL, P.sign, P.counter]),
        explain: async o => { const e = await drop(o.k); await c.say([...wt(o.k), ...res(o.k)]); await c.say(o.k === agree ? P.agree : heavy ? P.notH : P.notL); e.remove(); },
        brief: o => c.say(o.k === agree ? P.agree : heavy ? P.notH : P.notL),
        after: async () => { await drop(good); await c.say([...wt(good), ...res(good)]); await c.say(P.weigh); },
      });
    };
    // đất nặn: món 230x126 trong chậu
    const CH = 126, clayEl = (t, o, m = 'home') => { const e = G.el('div', 'NOI-it'); e._hh = CH; e._it = { f: o.l && o.r, y: 66, b: o.ball ? 97 : 98 }; e.style.cssText = `left:${(W - 230) / 2}px;width:230px;height:${CH}px`; e.innerHTML = `<span>${clay(o)}</span>`; e.style.zIndex = o.l && o.r ? 5 : 3; t.set(e, m); t.el.appendChild(e); return e; };
    const clayQ = async () => {
      const t = TUB(1), e = clayEl(t, { ball: 1 }); await guess(t, [e], [P.clay, P.guess, P.free], FS, 0); await c.say(P.ball);
      const bad = pick([{ ball: 1, w: 'ball' }, { roll: 1, w: 'roll' }, { w: 'flat' }, { l: 1, w: 'leak' }], 2);
      return c.choice({
        key: 'dat-hinh', label: 'Đất nặn hình nào thì nổi', skill: 'kh.vatlieu', scene: t.el,
        options: [{ l: 1, r: 1, ok: true }, ...bad].map(o => ({ ...o, cls: 'pic', html: `<span class="K3-p NOI-cl">${clay(o)}</span>` })),
        ask: () => c.say(P.shape),
        explain: async o => { e.remove(); const z = clayEl(t, o); await c.nap(400); t.real(z); await c.nap(1500); await c.say(P[o.w]); z.remove(); t.el.appendChild(e); }, brief: o => c.say(P[o.w]),
        after: async () => { e.remove(); const z = clayEl(t, { l: 1, r: 1 }); await c.nap(400); t.real(z); await c.nap(1200); await c.say(P.boat); },
      });
    };
    const moldQ = () => {
      const t = tub({ h: 536, surf: 296, s: 200, n: 1, rim: 40 }); let o, e, A; const START = { ball: 1 };
      const draw = () => { e.firstChild.innerHTML = clay(o); e.style.zIndex = o.l && o.r ? 5 : 3; e._it = { f: o.l && o.r, y: 66, b: 98 }; A[1].style.visibility = o.ball ? '' : 'hidden'; [A[0], A[2]].forEach((b, i) => { b.style.visibility = o.ball ? 'hidden' : ''; b.textContent = o[i ? 'r' : 'l'] ? '⬇' : '⬆'; }); };
      const to = n => { o = { ...n }; t.set(e, 'home'); draw(); };
      return c.make({
        key: 'dat-thuyen', label: 'Nặn đất thành thuyền nổi', skill: 'kh.vatlieu',
        build(host, api) {
          host.appendChild(t.el); e = clayEl(t, START);
          A = [70, W / 2 - 48, W - 166].map((x, i) => { const b = G.el('button', 'NOI-ar', '⬇'); b.style.left = x + 'px'; b.style.top = i === 1 ? '0px' : '96px'; t.el.appendChild(b); return api.on(b, () => { if (i === 1) o = {}; else { const k = i ? 'r' : 'l'; o[k] = !o[k]; } draw(); }); });
          to(START);
        },
        check: () => o.ball ? 'ball' : o.l && o.r ? true : o.l || o.r ? 'leak' : 'flat',
        reset: () => to(START), wrong: () => to({ l: 1 }),
        solve: async fast => { for (const s of fast ? [{ l: 1, r: 1 }] : [{}, { l: 1 }, { l: 1, r: 1 }]) { to(s); if (!fast) { G.sfx('pop'); await c.nap(800); } } if (!fast) await c.say(P.boat); },
        ask: () => c.say(P.mold),
        explain: async r => { t.real(e); await c.nap(1700); await c.say(P[r]); },
        after: async () => {
          A.forEach(b => b.remove()); t.real(e); await c.nap(1000); await c.say(P.boat);
          const d = G.el('div', '', pic(I.vit.a)); d.style.cssText = 'position:absolute;left:60px;top:-4px;width:110px;height:110px'; e.firstChild.style.position = 'relative'; e.firstChild.append(d); G.sfx('pop'); await c.say(P.ride);
        },
      });
    };

    const CF = ['bong', 'vit', 'la', 'khoi'], CS = ['da', 'khoa', 'thia', 'xu'];
    if (lv === 1) {
      const f = G.shuffle(CF), s = G.shuffle(CS);
      return [...G.shuffle([expQ(f[0]), expQ(s[0])]), duoQ(f[1], s[1]), sortQ([f[2], f[3], s[2], s[3]]), bathQ([...pick(CF, 2), ...pick(CS, 2)])];
    }
    if (lv === 2) {
      const wood = pick(['que', 'thiago', 'khoi'], 2), metal = pick(['khoa', 'thia', 'xu', 'oc'], 2), st = one(['da', 'soi']), pl = one(['nap', 'chai']);
      return [matQ(wood[0], wood[1], [metal[0], st]), matQ(metal[0], metal[1], [wood[1], pl]), recQ(G.shuffle([one(['nap', 'chai']), one(['tao', 'khoi']), one(['da', 'soi']), one(['thia', 'khoa'])])),
        oddQ, sortQ([...pick(['que', 'thiago', 'nap', 'chai', 'tao'], 3), ...pick(['khoa', 'thia', 'soi', 'oc', 'da'], 2)]), bathQ([...pick(['khoi', 'thiago', 'chai', 'nap', 'tao', 'vit'], 3), ...pick(['khoa', 'oc', 'thia', 'da'], 2)])];
    }
    const h = Math.random() < .5;
    return [weightQ(h), clayQ, moldQ, tabQ, counterQ(!h), bathQ([...pick(['dua', 'khuc', 'bi'], 2), one(['long', 'nap']), ...pick(['kep', 'xu', 'soi'], 2), one(['tang', 'ta'])], true)];
  }

  G.Q.add({
    id: 'noichim', area: 'kh', skill: 'kh.noichim', trains: ['kh.vatlieu', 'kh.giacquan'],
    title: 'Đoán Rồi Thả', icon: '🛁', who: '🧑‍🔬',
    story: (h, s) => `${h} ơi, ${s} ơi! Chậu nước này có nhiều điều bất ngờ. Giúp mình thí nghiệm nhé!`,
    goals: ['Mình đoán, thả vào nước, rồi xem món nào nổi, món nào chìm.', 'Mình thử đồ gỗ, kim loại, nhựa và đá nhé.', 'Thử thách khó đây! Có món nặng mà nổi, có món nhẹ mà chìm.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(MAT), ...ids(() => 1).map(k => I[k].n)],
  });
})();


// ===== Nhiệm vụ "Bầu Trời Nối Số" (noiso) — nối các chấm theo thứ tự số thành hình: đếm tiếp, đếm lùi, đếm cách hai =====
(function () {
  const X = G.XK, K = X.K, N = G.NUM, any = (a, n) => G.shuffle(a).slice(0, n);
  const star = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 45; return [50 + r * Math.cos(a), 52 + r * Math.sin(a)]; });
  // đỉnh theo vòng, khung 100x100; hai chấm gần nhất cách nhau từ 14
  const F = {
    nha: { t: 'ngôi nhà', f: '#ffb347', p: [[50, 8], [92, 46], [78, 46], [78, 92], [22, 92], [22, 46], [8, 46]], x: '<path d="M42 90V66H58V90" fill="#9a6238"/>' },
    thuyen: { t: 'chiếc thuyền', f: '#7fd3ff', p: [[44, 8], [86, 52], [60, 54], [60, 68], [94, 68], [78, 92], [24, 92], [8, 68], [44, 68]], x: '' },
    vuong: { t: 'vương miện', f: '#ffd23f', p: [[50, 14], [68, 52], [92, 28], [86, 88], [62, 88], [38, 88], [14, 88], [8, 28], [32, 52]], x: '<circle cx="50" cy="70" r="6" fill="#ff5c6c"/>' },
    sao: { t: 'ngôi sao', f: '#ffe14d', p: star, x: '<circle cx="42" cy="48" r="3" fill="#2b2140"/><circle cx="58" cy="48" r="3" fill="#2b2140"/><path d="M43 57q7 7 14 0" fill="none"/>' },
    tenlua: { t: 'tên lửa', f: '#ff8a7a', p: [[50, 5], [66, 22], [68, 44], [68, 62], [88, 76], [88, 94], [62, 84], [38, 84], [12, 94], [12, 76], [32, 62], [32, 44], [34, 22]], x: '<circle cx="50" cy="40" r="9" fill="#a9e4ff"/>' },
    ca: { t: 'con cá', f: '#ffb347', p: [[6, 50], [20, 32], [42, 22], [60, 28], [74, 42], [94, 24], [90, 50], [94, 76], [74, 58], [60, 72], [42, 78], [20, 68]], x: '<circle cx="26" cy="46" r="4" fill="#2b2140"/>' },
    thong: { t: 'cây thông', f: '#4fc46a', p: [[50, 6], [74, 34], [60, 37], [84, 63], [64, 65], [92, 92], [64, 92], [36, 92], [8, 92], [36, 65], [16, 63], [40, 37], [26, 34]], x: '<circle cx="50" cy="36" r="3.5" fill="#ff5c6c"/><circle cx="42" cy="58" r="3.5" fill="#ffd23f"/><circle cx="60" cy="78" r="3.5" fill="#ff5c6c"/>' },
    long: { t: 'chú khủng long', f: '#8fd46a', p: [[6, 22], [18, 7], [35, 14], [37, 32], [42, 49], [57, 42], [72, 43], [84, 55], [96, 42], [93, 67], [78, 74], [80, 93], [64, 93], [61, 76], [46, 76], [44, 93], [28, 93], [28, 74], [22, 55], [21, 36]], x: '<circle cx="20" cy="17" r="3" fill="#2b2140"/>' },
    robot: { t: 'con robot', f: '#a9d6ff', p: [[50, 5], [67, 5], [67, 23], [92, 32], [92, 50], [74, 50], [74, 72], [84, 93], [59, 93], [50, 77], [41, 93], [16, 93], [26, 72], [26, 50], [8, 50], [8, 32], [33, 23], [33, 5]], x: '<circle cx="43" cy="15" r="3" fill="#2b2140"/><circle cx="57" cy="15" r="3" fill="#2b2140"/><rect x="38" y="36" width="24" height="18" rx="4" fill="#fff"/>' },
  };
  const P = { up: 'Con nối các số theo thứ tự nhé.', from: 'Bắt đầu từ số một.', down: 'Lần này mình đếm lùi.', two: 'Lần này mình đếm cách hai.', first: 'Con tìm số đầu tiên trước nhé.', next: 'Số nào đến tiếp theo?', lost: 'Số nào bị rơi mất?', end: 'Bầu trời đầy hình đẹp rồi! Con đếm giỏi lắm!' };
  const st = n => `Bắt đầu từ số ${N[n]}.`, this_ = n => `Đây là số ${N[n]}.`, after = (a, b) => `Sau số ${N[a]} là số ${N[b]}.`, back = (a, b) => `Đếm lùi, sau ${N[a]} là ${N[b]}.`, skip = (a, b) => `Đếm cách hai, sau ${N[a]} là ${N[b]}.`, made = t => `A, ra ${t} rồi!`;
  const rule = (a, b) => (b === a + 1 ? after : b < a ? back : skip)(a, b);

  function rounds(c, lv) {
    // nums: dãy số gắn vào các đỉnh
    const noi = (id, mk, kind) => () => {
      const f = F[id], nums = f.p.map((_, i) => mk(i)), z = 6.3, box = G.el('div', 'NS-b'); let k = 0;
      box.innerHTML = `<svg viewBox="0 0 100 100"><path class="NS-f" d="M${f.p.map(p => p.join(' ')).join('L')}Z" fill="${f.f}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><g class="NS-x" stroke="${K}" stroke-width="1.4" stroke-linecap="round">${f.x}</g><polyline fill="none" stroke="#fff27a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const T = f.p.map(([x, y], i) => { const el = G.el('button', 'NS-d', nums[i]); el.style.left = x * z + 'px'; el.style.top = y * z + 'px'; box.appendChild(el); return { el, i, ok: i === 0 }; });
      const line = () => box.querySelector('polyline').setAttribute('points', f.p.slice(0, k).concat(k === f.p.length ? [f.p[0]] : []).map(p => p.join(',')).join(' '));
      // rê tay qua chấm kế tiếp cũng tính là nối
      box.addEventListener('pointermove', e => { if (!e.buttons) return; const t = T[k]; if (!t || !k || t.el.disabled) return; const r = t.el.getBoundingClientRect(); if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < 38) t.el.click(); });
      return c.tap({
        key: `${kind}-${id}`, label: `${kind === 'xuoi' ? 'Nối số' : kind === 'lui' ? 'Nối số đếm lùi' : 'Nối số cách hai'} ${nums[0]} đến ${nums[nums.length - 1]}`, skill: 've.noi', scene: box, targets: T, quick: true,
        ask: async () => { await c.say(kind === 'xuoi' ? P.up : kind === 'lui' ? P.down : P.two); await c.say(k ? rule(nums[k - 1], nums[k]) : st(nums[0])); },
        found: async () => { k++; line(); G.say(N[nums[k - 1]]); if (T[k]) { T[k].ok = true; T[k].el.dataset.ok = '1'; } },
        explain: async t => { await c.say(this_(nums[t.i])); await c.say(k ? rule(nums[k - 1], nums[k]) : P.first); },
        brief: () => c.say(k ? rule(nums[k - 1], nums[k]) : st(nums[0])),
        after: async () => { box.classList.add('done'); await c.say(made(f.t)); await c.nap(500); },
      });
    };
    // dãy sao: số nào tiếp theo, hoặc số nào bị rơi
    const day = (a, d, hole) => () => {
      const s = [0, 1, 2, 3, 4].map(i => a + d * i), x = s[hole], box = G.el('div', 'NS-r', s.map((n, i) => `<i>${i === hole ? '❓' : n}</i>`).join('')), bad = G.shuffle([x + 1, x - 1, x + 2, x - 2].filter(n => n >= 0 && n <= 20 && !s.includes(n)).concat([s[(hole + 1) % 5], s[(hole + 3) % 5]])).slice(0, 2), p = hole ? s[hole - 1] : 0;
      return c.choice({
        key: `day-${a}-${d}-${hole}`, label: `Dãy ${s.map((n, i) => i === hole ? '?' : n).join(', ')}`, skill: 've.noi', scene: box,
        options: [x, ...bad].map(n => ({ n, ok: n === x, cls: 'num', html: n })),
        ask: async () => { await c.say(hole === 4 ? P.next : P.lost); }, explain: async o => { await c.say(this_(o.n)); await c.say(rule(p, x)); }, brief: () => c.say(rule(p, x)),
        after: async () => { box.children[hole].innerHTML = x; await c.say(rule(p, x)); },
      });
    };
    const r = n => Math.floor(Math.random() * n), up = i => i + 1;
    if (lv === 1) { const [a, b, e] = any(['nha', 'thuyen', 'vuong', 'sao'], 3); return [noi(a, up, 'xuoi'), day(1 + r(4), 1, 4), noi(b, up, 'xuoi'), day(3 + r(4), 1, 2), noi(e, up, 'xuoi')]; }
    if (lv === 2) { const [a, b] = any(['tenlua', 'ca', 'thong'], 2); return [noi(a, up, 'xuoi'), day(9 + r(5), 1, 4), noi(b, i => i + 6, 'xuoi'), day(11 + r(5), 1, 2), noi(any(['long', 'robot'], 1)[0], up, 'xuoi')]; }
    const [a] = any(['tenlua', 'ca', 'thong'], 1);
    return [noi('sao', i => 10 - i, 'lui'), day(14 + r(6), -1, 4), noi(a, i => 20 - i, 'lui'), day(2 + 2 * r(5), 2, 4), noi(any(['vuong', 'thuyen'], 1)[0], i => 2 * i + 2, 'hai'), day(2 + 2 * r(5), 2, 2)];
  }
  const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  G.Q.add({
    id: 'noiso', kid: 'bum', area: 've', skill: 've.noi', trains: ['so.tia'],
    title: 'Bầu Trời Nối Số', icon: '✨', who: '🌙',
    story: h => `${h} ơi, các ngôi sao đang giấu hình. Con nối lại giúp mình nhé!`,
    goals: ['Mình nối từ số một nhé.', 'Hình lớn hơn, nhiều số hơn nhé.', 'Thử thách đây! Mình đếm lùi và đếm cách hai nhé.'],
    end: P.end, rounds,
    bg: `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="nsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1f57"/><stop offset="1" stop-color="#5a4fa8"/></linearGradient></defs><rect width="1280" height="800" fill="url(#nsSky)"/>${G.K3.stars(110, 700)}<path d="M150 150a52 52 0 1 0 52 74 44 44 0 0 1-52-74z" fill="#ffe9a3"/><path d="M0 720Q320 640 640 710T1280 690V800H0Z" fill="#2c2a63"/></svg>`,
    css: X.CSS + `
.NS-b{position:relative;width:630px;height:640px;flex:none}
.NS-b svg{position:absolute;inset:0 0 10px 0;width:630px;height:630px;overflow:visible}
.NS-f,.NS-x{opacity:0;transition:opacity .6s}.NS-b.done .NS-f,.NS-b.done .NS-x{opacity:1}
.NS-b.done .NS-d{opacity:0!important}
.K3-root .NS-d{position:absolute;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:#fff;border:5px solid ${K};font-size:36px;font-weight:900;line-height:1;padding:0;color:${K};z-index:2;opacity:1;filter:none}
.K3-root .NS-d.found{background:#ffe14d;outline:none;transform:scale(.72);transition:transform .2s}
.K3-root .NS-d.glow{border-radius:50%}
.NS-r{display:flex;gap:18px}.NS-r i{font-style:normal;width:128px;height:128px;border-radius:50%;background:#ffe14d;border:6px solid ${K};font-size:62px;font-weight:900;display:flex;align-items:center;justify-content:center}
`,
    lines: () => [...Object.values(P), ...R(1, 20).map(n => N[n]), ...[1, 2, 6, 10, 20].map(st), ...R(0, 20).map(this_), ...R(0, 19).map(n => after(n, n + 1)), ...R(1, 20).map(n => back(n, n - 1)), ...R(1, 9).map(n => skip(2 * n, 2 * n + 2)), ...Object.values(F).map(f => made(f.t))],
  });
})();


// ===== Nhiệm vụ "Tiệm Bánh Một Nửa" (nua) — chia hai phần bằng nhau, một nửa của hình và của một nhóm =====
(function () {
  const one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);
  const { card, pic } = G.K3, K = '#2b2140', N = G.NUM;
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // bánh cắt làm hai: at = tỉ lệ phần bên trái (0.5 là một nửa)
  const CAKES = {
    pizza: { name: 'bánh pizza', cut: at => { const x = 8 + 84 * at; return `<clipPath id="nuaA${at * 100 | 0}"><rect x="0" y="0" width="${x}" height="100"/></clipPath><circle cx="50" cy="50" r="42" fill="#ffd27a" stroke="${K}" stroke-width="4"/><circle cx="50" cy="50" r="42" fill="#ff9f6b" clip-path="url(#nuaA${at * 100 | 0})" stroke="${K}" stroke-width="4"/>${[[30, 34], [66, 32], [36, 66], [68, 64], [50, 50]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="#e2403a"/>`).join('')}<path d="M${x} 2V98" stroke="#fff" stroke-width="7"/><path d="M${x} 2V98" stroke="${K}" stroke-width="3" stroke-dasharray="7 5"/>`; } },
    keo: { name: 'thanh sô-cô-la', cut: at => { const x = 6 + 88 * at; return `<rect x="6" y="26" width="88" height="48" rx="7" fill="#8a5a3b" stroke="${K}" stroke-width="4"/><rect x="6" y="26" width="${88 * at}" height="48" rx="7" fill="#c98a5a" stroke="${K}" stroke-width="4"/><path d="M${x} 14V86" stroke="#fff" stroke-width="7"/><path d="M${x} 14V86" stroke="${K}" stroke-width="3" stroke-dasharray="7 5"/>`; } },
    kem: { name: 'bánh kem', cut: at => { const x = 10 + 80 * at; return `<rect x="10" y="20" width="80" height="66" rx="10" fill="#ffd9ea" stroke="${K}" stroke-width="4"/><rect x="10" y="20" width="${80 * at}" height="66" rx="10" fill="#ff9fc4" stroke="${K}" stroke-width="4"/>${[24, 50, 76].map(a => `<circle cx="${a}" cy="20" r="7" fill="#e2403a" stroke="${K}" stroke-width="3"/>`).join('')}<path d="M${x} 8V96" stroke="#fff" stroke-width="7"/><path d="M${x} 8V96" stroke="${K}" stroke-width="3" stroke-dasharray="7 5"/>`; } },
  };
  const even = at => Math.abs(at - .5) < .01;
  const P = {
    same: 'Bánh nào được cắt thành hai phần bằng nhau?', look: 'Con nhìn đường cắt nhé.', big: 'Phần này to, phần kia nhỏ. Như vậy chưa công bằng.', half: 'Hai phần bằng nhau. Mỗi phần là một nửa.',
    sort: 'Bánh nào chia công bằng thì cho vào rổ Bằng nhau nhé.', eq: 'Bằng nhau', ne: 'Không bằng',
    share: 'Con chia hết dâu cho hai đĩa, mỗi đĩa bằng nhau nhé. Chạm vào quả dâu để đưa sang đĩa.', uneven: 'Hai đĩa chưa bằng nhau.', left: 'Dâu vẫn còn trên bàn. Mình phải chia hết.', one: 'Mình chia lần lượt, đĩa này một quả, rồi đĩa kia một quả.',
    find: 'Con tìm hết các hình đã tô màu đúng một nửa nhé.', notHalf: 'Hình này tô chưa đúng một nửa. Con so phần tô màu với phần màu trắng nhé.',
    rows: 'Mình xếp bánh thành hai hàng bằng nhau nhé.', row: 'Con đếm xem mỗi hàng có mấy cái bánh.',
    twice: 'Hai nửa ghép lại thì được cả nhóm.', know: 'Con biết vì hai phần bằng nhau.', end: 'Tiệm bánh chia công bằng rồi! Con giỏi chia một nửa lắm!',
  };
  const halfQ = n => `Một nửa của ${N[n]} là mấy?`, halfA = n => `Một nửa của ${N[n]} là ${N[n / 2]}.`, pairA = n => `${cap(N[n / 2])} và ${N[n / 2]} là ${N[n]}.`, each = n => `Mỗi đĩa ${N[n]} quả.`;
  const backQ = n => `Một nửa số bánh là ${N[n]} cái. Cả hộp có mấy cái bánh?`, chose = n => `Con chọn ${N[n]}.`;

  const CSS = `
.q_nua3 .K3-card.pic{width:226px;height:222px}
.q_nua3 .K3-card.pic .K3-p{width:176px;height:176px}
.NUA-pl{display:flex;gap:30px}
.NUA-dish{width:290px;height:190px;border-radius:50%;background:#fff;border:6px solid ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center;padding:8px 24px;box-sizing:border-box}
.NUA-tray{display:flex;flex-wrap:wrap;align-content:center;box-sizing:content-box;gap:4px;justify-content:center}
.NUA-b{width:76px;height:76px;font-size:50px;background:none;border:0;padding:0;line-height:76px}
.NUA-dish .NUA-b{width:54px;height:54px;font-size:42px;line-height:54px}
.NUA-box{width:150px;height:150px;border-radius:22px;background:#fffaf0;border:6px solid ${K};padding:12px;box-sizing:border-box}
.NUA-box svg{width:100%;height:100%}
.NUA-gr{display:grid;grid-template-columns:repeat(4,150px);gap:20px}
.NUA-row{display:flex;gap:10px;font-size:46px;padding:10px 22px}
.NUA-row span{transition:transform .3s;border-radius:16px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe3c4"/><path d="M0 0h1280v120H0z" fill="#ff9fb5"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 90h80v30a40 40 0 0 1-80 0z" fill="${i % 2 ? '#fff' : '#ff7a9c'}" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M0 640h1280v160H0z" fill="#c98a5a"/><path d="M0 626h1280v26H0z" fill="#a9643a" stroke="${K}" stroke-width="4"/><g opacity=".5"><rect x="60" y="230" width="150" height="14" fill="#a9643a"/><circle cx="100" cy="206" r="24" fill="#e6b06b"/><circle cx="160" cy="206" r="24" fill="#d99a55"/></g></svg>`;

  // hình tô màu một phần: k trên n ô
  const grid = (cols, rows, on) => { const w = 88 / cols, h = 88 / rows; return `<svg viewBox="0 0 100 100">${Array.from({ length: cols * rows }, (_, i) => `<rect x="${6 + (i % cols) * w}" y="${6 + Math.floor(i / cols) * h}" width="${w}" height="${h}" fill="${on.includes(i) ? '#ff8a5c' : '#fff'}" stroke="${K}" stroke-width="4"/>`).join('')}</svg>`; };
  const SHAPES = [
    { ok: 1, a: grid(2, 1, [0]) }, { ok: 1, a: grid(1, 2, [1]) }, { ok: 1, a: grid(2, 2, [0, 3]) }, { ok: 1, a: grid(4, 1, [0, 2]) },
    { a: grid(2, 2, [0]) }, { a: grid(3, 1, [0]) }, { a: grid(2, 2, [0, 1, 2]) }, { a: grid(4, 1, [3]) }, { a: grid(1, 3, [0, 1]) },
  ];

  function rounds(c, lv) {
    // chọn bánh cắt đều: mức 1 lệch rõ, mức 3 lệch ít
    const cakeQ = (id, off) => () => {
      const C = CAKES[id];
      return c.choice({
        key: 'deu-' + id, label: `Chọn ${C.name} cắt đôi đều`,
        options: [.5, .5 - off, .5 + off].slice(0, lv === 1 ? 2 : 3).map(at => ({ at, ok: even(at), cls: 'pic', html: card(C.cut(at)) })),
        ask: () => c.say(P.same),
        explain: async (o, el) => { await c.lit(el, P.look); await c.say(P.big); },
        after: () => c.say(P.half),
      });
    };
    const sortQ = () => c.sort({
      key: 'xep', label: 'Phân loại bánh cắt đều và không đều',
      bins: [{ id: 1, html: `<span class="K3-p">${pic(CAKES.pizza.cut(.5))}</span>${P.eq}` }, { id: 0, html: `<span class="K3-p">${pic(CAKES.pizza.cut(.25))}</span>${P.ne}` }],
      items: [['kem', .5], ['kem', .3], ['keo', .5], ['keo', .7]].map(([id, at]) => ({ bin: even(at) ? 1 : 0, html: card(CAKES[id].cut(at)) })),
      ask: () => c.say(P.sort),
      explain: async (it, bin, api) => { await c.lit(api.el, P.look); await c.say(it.bin ? P.half : P.big); },
    });
    // tự chia n quả dâu vào hai đĩa rồi bấm ✔
    const shareQ = n => () => {
      let berries = [], tray, dishes;
      const count = d => d.children.length, home = b => tray.appendChild(b);
      const solve = async fast => { berries.forEach(home); for (let i = 0; i < n; i++) { dishes[i % 2].appendChild(berries[i]); if (!fast) { G.sfx('pop'); await c.nap(300); } } if (!fast) await c.say(each(n / 2)); };
      return c.make({
        key: 'chia-' + n, label: `Chia ${n} quả dâu làm hai phần`,
        build(host, api) {
          tray = G.el('div', 'K3-panel NUA-tray'); tray.style.width = Math.min(n, 6) * 80 + 'px'; tray.style.height = Math.ceil(n / 6) * 80 + 'px'; const row = G.el('div', 'NUA-pl'); dishes = [G.el('div', 'NUA-dish'), G.el('div', 'NUA-dish')]; row.append(...dishes); host.append(tray, row);
          berries = Array.from({ length: n }, () => {
            const b = G.el('button', 'NUA-b', '🍓');
            const go = t => (t && t !== b.parentNode ? t : b.parentNode === tray ? dishes[count(dishes[0]) <= count(dishes[1]) ? 0 : 1] : tray).appendChild(b);
            return api.drag(b, { targets: () => [...dishes, tray], drop: t => t && go(t), tap: () => go(null) });
          });
          berries.forEach(home);
        },
        ready: () => count(tray) < n,
        check: () => count(tray) ? 'left' : count(dishes[0]) === count(dishes[1]) || 'uneven',
        reset: () => berries.forEach(home), solve, wrong: () => berries.forEach((b, i) => dishes[i ? 0 : 1].appendChild(b)),
        ask: () => c.say(P.share),
        explain: async r => { await c.say(P[r]); await c.say(P.one); },
        after: async () => { await c.lit(dishes, halfA(n)); },
      });
    };
    // một nửa của n, có hình hai hàng
    const numQ = n => () => {
      const h = n / 2, box = G.el('div', 'Q-stack', `<div class="K3-panel NUA-row">${'<span>🧁</span>'.repeat(n)}</div>`), sp = [...box.querySelectorAll('span')];
      if (n > 10) box.firstChild.style.fontSize = '32px', box.firstChild.style.gap = '4px';
      return c.choice({
        key: 'nua-' + n, label: `Một nửa của ${n}`, scene: box,
        options: [h, h + 1, h - 1].map(x => ({ x, ok: x === h, cls: 'num', html: x })),
        ask: () => c.say(halfQ(n)),
        explain: async o => { await c.say(chose(o.x)); const p = box.firstChild; p.style.display = 'grid'; p.style.fontSize = '46px'; sp.forEach((e, i) => { e.style.gridArea = `${i % 2 + 1} / ${(i >> 1) + 1}`; e.style.opacity = .15; }); await c.say(P.rows); for (const e of sp) { e.style.opacity = 1; G.sfx('pop'); await c.nap(180); } await c.say(P.row); },
        brief: () => c.say(pairA(n)),
        after: () => c.say([halfA(n), pairA(n)]),
      });
    };
    // cho biết một nửa, hỏi cả nhóm
    const backwards = h => () => c.choice({
      key: 'nguoc-' + h, label: `Một nửa là ${h}, cả nhóm là mấy`,
      scene: G.el('div', 'K3-panel NUA-row', `${'<span>🧁</span>'.repeat(h)}<span>+</span><span>❓</span>`),
      options: [2 * h, h, 2 * h - 1].map(x => ({ x, ok: x === 2 * h, cls: 'num', html: x })),
      ask: () => c.say(backQ(h)),
      explain: async o => { await c.say(chose(o.x)); await c.say(P.twice); },
      brief: () => c.say(pairA(2 * h)),
      after: () => c.say([pairA(2 * h), P.know]),
    });
    const findQ = () => {
      const box = G.el('div', 'NUA-gr'), list = G.shuffle([...G.shuffle(SHAPES.filter(s => s.ok)).slice(0, 3), ...G.shuffle(SHAPES.filter(s => !s.ok)).slice(0, 5)]);
      const T = list.map(s => { const el = G.el('button', 'NUA-box', s.a); box.appendChild(el); return { el, ok: !!s.ok }; });
      return c.tap({
        key: 'tim-hinh', label: 'Tìm hình tô đúng một nửa', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)),
        ask: () => c.say(P.find),
        explain: t => c.lit(t.el, P.notHalf),
        after: () => c.say(P.half),
      });
    };
    if (lv === 1) return [cakeQ('pizza', .25), cakeQ('kem', .22), shareQ(4), shareQ(6), sortQ];
    if (lv === 2) return [cakeQ('keo', .18), sortQ, shareQ(one([8, 10])), ...some([6, 8, 10, 12], 2).sort((a, b) => a - b).map(numQ), findQ];
    const [a, b] = some([14, 16, 18], 2), [p, q] = some([4, 6, 7, 8], 2);
    return [findQ, shareQ(12), numQ(a), backwards(Math.min(p, q)), backwards(Math.max(p, q)), numQ(b)];
  }

  G.Q.add({
    id: 'nua', area: 'toan', skill: 'toan.nua', trains: ['toan.cong', 'so.tach'],
    title: 'Tiệm Bánh Một Nửa', icon: '🍰', who: '👩‍🍳',
    story: (h, s) => `${h} ơi, ${s} ơi! Khách nào cũng muốn chia bánh thật công bằng. Giúp cô với!`,
    goals: ['Mình tập chia làm hai phần bằng nhau nhé.', 'Mình tìm một nửa của bánh và của một nhóm nhé.', 'Thử thách khó đây! Mình tính nhanh một nửa và cả nhóm nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...[4, 6, 8, 10, 12, 14, 16, 18].flatMap(n => [halfA(n), ...(n > 4 ? [halfQ(n), pairA(n)] : []), ...(n < 14 ? [each(n / 2)] : [])]), ...[4, 6, 7, 8].map(backQ), ...Array.from({ length: 14 }, (_, i) => chose(i + 2))],
  });
})();


// ===== Nhiệm vụ "Phòng Pha Màu" (phamau) — trộn hai màu ra màu mới, tự pha màu theo tranh, đậm nhạt; kèm từ màu tiếng Anh =====
(function () {
  const X = G.XK, K = X.K, C = X.COL, EN = G.K3.EN, any = (a, n) => G.shuffle(a).slice(0, n);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // tranh cần tô: vật có màu quen thuộc (p: svg khung 100x100, chữ F là màu)
  const MIX = {
    cam: { a: 'do', b: 'vang', o: 'quả cam', p: `<circle cx="50" cy="56" r="34" fill="F"/><path d="M50 22V12" fill="none"/><path d="M52 16q14-12 26-2-12 10-26 2z" fill="#4fc46a"/>` },
    la: { a: 'vang', b: 'duong', o: 'chiếc lá', p: `<path d="M14 82Q8 26 84 14Q90 76 30 80Z" fill="F"/><path d="M10 92L66 34" fill="none"/>` },
    tim: { a: 'do', b: 'duong', o: 'chùm nho', p: `<path d="M50 24V8" fill="none"/>${[[30, 34], [50, 34], [70, 34], [40, 52], [60, 52], [50, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="F"/>`).join('')}` },
    hong: { a: 'do', b: 'trang', o: 'bông hoa', p: `${[0, 72, 144, 216, 288].map(r => `<ellipse cx="50" cy="26" rx="14" ry="18" fill="F" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="12" fill="#ffd23f"/>` },
    nhat: { a: 'duong', b: 'trang', o: 'bầu trời', p: `<rect x="8" y="12" width="84" height="76" rx="14" fill="F"/><path d="M26 62a11 11 0 0 1 4-21 16 16 0 0 1 30-3 13 13 0 0 1 12 24z" fill="#fff"/>` },
    xam: { a: 'den', b: 'trang', o: 'con voi', p: `<ellipse cx="60" cy="52" rx="30" ry="24" fill="F"/><path d="M42 68v20h11V72M68 72v16h11V66" fill="F"/><circle cx="30" cy="44" r="19" fill="F"/><path d="M16 52Q6 72 14 86" fill="none" stroke-width="11"/><path d="M16 52Q6 72 14 86" fill="none" stroke="F" stroke-width="5"/><circle cx="27" cy="40" r="3" fill="#2b2140"/>` },
    nau: { a: 'do', b: 'la', o: 'con gấu', p: `<circle cx="26" cy="28" r="13" fill="F"/><circle cx="74" cy="28" r="13" fill="F"/><circle cx="50" cy="54" r="34" fill="F"/><ellipse cx="50" cy="66" rx="14" ry="10" fill="#ffe7c7"/><circle cx="38" cy="48" r="4" fill="#2b2140"/><circle cx="62" cy="48" r="4" fill="#2b2140"/><circle cx="50" cy="62" r="4" fill="#2b2140"/>` },
  }, KEYS = Object.keys(MIX), EASY = ['cam', 'la', 'tim', 'hong'];
  const TUBES = ['do', 'vang', 'duong', 'trang'];
  const thing = (k, col) => `<svg viewBox="0 0 100 100"><g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${MIX[k].p.replace(/F(?=")/g, col || '#fff')}</g></svg>`;
  const P = {
    guess: 'Trộn lại thì ra màu gì?', two: 'Con chọn hai lọ màu để trộn nhé.', have: 'Mình có một màu rồi.', miss: 'Con thêm màu nào nữa?', one: 'Con cần đủ hai màu.', dark: 'Con xếp từ nhạt đến đậm nhé.', white: 'Càng nhiều màu trắng thì càng nhạt.', lightest: 'Bây giờ mình cần màu nhạt hơn.',
    end: 'Phòng tranh rực rỡ rồi! Con pha màu tài quá!',
  };
  const and = (a, b) => `${cap(C[a].t)} và ${C[b].t}.`, mix = k => `${cap(C[MIX[k].a].t)} trộn ${C[MIX[k].b].t} ra ${C[k].t}.`, need = k => `Mình cần ${C[k].t} để tô ${MIX[k].o}.`, chose = k => `Con chọn ${C[k].t}.`, first = k => `Đây là ${C[k].t}.`;
  // màu hiện trong cốc khi trộn bất kỳ hai lọ
  const blend = (a, b) => { const k = KEYS.find(x => (MIX[x].a === a && MIX[x].b === b) || (MIX[x].a === b && MIX[x].b === a)); if (a === b) return C[a].h; return k ? C[k].h : { 'trang,vang': '#fff0a0' }[[a, b].sort().join()] || '#8a7a6a'; };
  const made = (a, b) => KEYS.find(x => (MIX[x].a === a && MIX[x].b === b) || (MIX[x].a === b && MIX[x].b === a));

  function rounds(c, lv) {
    const cup = () => { const e = G.el('div', 'PM-cup', `<svg viewBox="0 0 160 170"><clipPath id="pmCup"><path d="M22 24H138L126 152Q124 160 114 160H46Q36 160 34 152Z"/></clipPath><g clip-path="url(#pmCup)"><rect class="PM-1" x="0" y="170" width="160" height="60"/><rect class="PM-2" x="0" y="170" width="160" height="60"/></g><path d="M22 24H138L126 152Q124 160 114 160H46Q36 160 34 152Z" fill="#fff" fill-opacity=".25" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M14 24H146" stroke="${K}" stroke-width="9" stroke-linecap="round"/></svg>`); return e; };
    const pour = (e, a, b) => { const [x, y] = [e.querySelector('.PM-1'), e.querySelector('.PM-2')]; x.setAttribute('fill', a ? C[a].h : '#fff'); y.setAttribute('fill', b ? C[b].h : '#fff'); x.style.transform = `translateY(${a ? -62 : 0}px)`; y.style.transform = `translateY(${b ? -112 : 0}px)`; };
    const stir = async (e, col) => { e.classList.add('PM-stir'); await c.nap(650); e.querySelectorAll('rect').forEach(r => r.setAttribute('fill', col)); G.sfx('star'); await c.nap(450); e.classList.remove('PM-stir'); };
    const scene = (...xs) => { const s = G.el('div', 'PM-s'); s.append(...xs); return s; }, art = k => G.el('div', 'XK-paper PM-art', thing(k)), fill = (e, k) => { e.innerHTML = thing(k, C[k].h); };
    // đoán màu trộn ra
    const doan = k => () => {
      const m = MIX[k], e = cup(), a = art(k), bads = any([...KEYS.filter(x => x !== k), m.a].filter(x => x !== m.b), 2); pour(e, m.a, m.b);
      return c.choice({
        key: 'doan-' + k, label: `Trộn ${C[m.a].t.slice(4)} với ${C[m.b].t.slice(4)}`, skill: 've.mau', scene: scene(e, a),
        options: [k, ...bads].map(x => ({ x, ok: x === k, html: X.sw(x) })),
        ask: async () => { await c.say(and(m.a, m.b)); await c.say(P.guess); },
        explain: async o => { await c.say(chose(o.x)); await stir(e, C[k].h); await c.say(mix(k)); pour(e, m.a, m.b); }, brief: () => c.say(mix(k)),
        after: async () => { await stir(e, C[k].h); fill(a, k); await c.say(EN(C[k].en)); },
      });
    };
    // tự pha: chọn hai lọ rồi bấm ✔
    const pha = (k, tubes) => () => {
      const m = MIX[k], e = cup(), a = art(k); let got = [], B = [];
      const show = () => { pour(e, got[0], got[1]); B.forEach(b => b.classList.toggle('sel', got.includes(b._k))); };
      return c.make({
        key: 'pha-' + k, label: `Pha ${C[k].t}`, skill: 've.mau',
        build(host, api) { host.append(scene(e, a)); const w = G.el('div', 'PM-want', X.sw(k)); a.appendChild(w); B = G.shuffle(tubes).map(x => { const b = G.el('button', 'PM-t', `<svg viewBox="0 0 80 110"><rect x="28" y="4" width="24" height="18" rx="5" fill="${K}"/><path d="M14 34Q14 22 28 22H52Q66 22 66 34V96Q66 106 56 106H24Q14 106 14 96Z" fill="${C[x].h}" stroke="${K}" stroke-width="6"/><path d="M25 40V84" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></svg>`); b._k = x; b.setAttribute('aria-label', C[x].t); api.row.appendChild(api.on(b, () => { got = got.includes(x) ? got.filter(y => y !== x) : got.length < 2 ? [...got, x] : [got[1], x]; show(); })); return b; }); show(); },
        ready: () => got.length === 2, check: () => made(...got) === k || 'bad', reset: () => { got = []; show(); },
        async solve(fast) { got = fast ? [m.a, m.b] : [m.a]; show(); if (!fast) { await c.nap(400); got = [m.a, m.b]; show(); await c.nap(400); } },
        wrong() { do got = any(tubes, 2); while (made(...got) === k); show(); },
        ask: async () => { await c.say(need(k)); await c.say(P.two); },
        explain: async () => { const r = made(...got); await stir(e, blend(...got)); if (r) await c.say(mix(r)); else await c.say(and(...got)); await c.say(need(k)); await c.say(mix(k)); },
        brief: () => c.say(mix(k)),
        after: async () => { await stir(e, C[k].h); fill(a, k); await c.say(mix(k)); await c.say(EN(C[k].en)); },
      });
    };
    // còn thiếu màu nào
    const thieu = k => () => {
      const m = MIX[k], [h, x] = G.shuffle([m.a, m.b]), e = cup(), a = art(k); fill(a, k); pour(e, h);
      return c.choice({
        key: `thieu-${k}-${x}`, label: `${cap(C[h].t.slice(4))} và gì ra ${C[k].t.slice(4)}`, skill: 've.mau', scene: scene(e, a),
        options: [x, ...any(['do', 'vang', 'duong', 'trang', 'den', 'la'].filter(y => y !== x && y !== h), 2)].map(y => ({ y, ok: y === x, html: X.sw(y) })),
        ask: async () => { await c.say(need(k)); await c.say(first(h)); await c.say(P.miss); },
        explain: async o => { pour(e, h, o.y); await stir(e, blend(h, o.y)); await c.say(chose(o.y)); await c.say(mix(k)); pour(e, h); }, brief: () => c.say(mix(k)),
        after: async () => { pour(e, h, x); await stir(e, C[k].h); await c.say(mix(k)); },
      });
    };
    // xếp nhạt đến đậm
    const dam = k => () => { const sh = [.72, .38, 0].map(t => '#' + [1, 3, 5].map(i => Math.round(parseInt(C[k].h.slice(i, i + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, '0')).join('')); return c.order({ key: 'dam-' + k, label: `Xếp ${C[k].t} từ nhạt đến đậm`, skill: 've.mau', slots: ['', '', ''], slotSize: [170, 150], items: sh.map((h, i) => ({ pos: i, html: `<span class="XK-sw" style="background:${h}"></span>` })), ask: () => c.say(P.dark), explain: async () => { await c.say(P.white); await c.say(P.lightest); }, after: () => c.say(P.white) }); };
    if (lv === 1) { const o = any(EASY, 4); return [doan(o[0]), doan(o[1]), pha(o[0], [MIX[o[0]].a, MIX[o[0]].b, TUBES.find(t => t !== MIX[o[0]].a && t !== MIX[o[0]].b)]), doan(o[2]), pha(o[1], [MIX[o[1]].a, MIX[o[1]].b, TUBES.find(t => t !== MIX[o[1]].a && t !== MIX[o[1]].b)])]; }
    if (lv === 2) { const o = any(['cam', 'la', 'tim', 'hong', 'nhat'], 4); return [pha(o[0], TUBES), doan('xam'), pha(o[1], TUBES), thieu(o[3]), pha(o[2], TUBES), dam(any(['do', 'duong', 'la', 'tim'], 1)[0])]; }
    const o = any(['cam', 'la', 'tim', 'hong', 'nhat', 'xam'], 5), T5 = [...TUBES, 'den'];
    return [thieu(o[0]), pha(o[1], T5), dam(any(['do', 'duong', 'la', 'tim'], 1)[0]), pha(o[2], T5), doan('nau'), thieu(o[3])];
  }
  const pairs = ['do', 'vang', 'duong', 'trang', 'den'];
  G.Q.add({
    id: 'phamau', kid: 'bum', area: 've', skill: 've.mau', trains: ['en.tu'],
    title: 'Phòng Pha Màu', icon: '🎨', who: '🧑‍🔬',
    story: h => `${h} ơi, tranh của mình mất hết màu rồi! Con pha màu giúp nhé.`,
    goals: ['Mình trộn hai màu xem ra gì nhé.', 'Con tự pha màu cho tranh nhé.', 'Thử thách đây! Con tìm màu còn thiếu nhé.'],
    end: P.end, bg: X.BG.ve, rounds,
    css: X.CSS + `
.PM-s{display:flex;align-items:center;gap:40px}
.PM-cup{width:290px;height:310px}.PM-cup svg{width:100%;height:100%;overflow:visible}
.PM-cup rect{transition:transform .45s ease-out,fill .5s}.PM-2{height:52px}
.PM-stir{animation:PM-stir .22s 5 alternate ease-in-out}@keyframes PM-stir{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.PM-art{width:290px;height:290px;padding:16px;box-sizing:border-box;overflow:visible}
.PM-want{position:absolute;right:-22px;top:-22px}.PM-want .XK-sw{display:block;width:78px;height:78px}
.PM-t{width:108px;height:138px;background:none;padding:4px;border-radius:26px;transition:transform .15s}.PM-t svg{width:100%;height:100%}
.PM-t.sel{transform:translateY(-14px);background:#fff1a8;box-shadow:0 0 0 6px #ffb800}
.q_phamau3 .K3-card:not(.Q-ok){min-width:180px}
`,
    lines: () => [...Object.values(P), ...KEYS.flatMap(k => [mix(k), need(k), EN(C[k].en), and(MIX[k].a, MIX[k].b)]), ...pairs.flatMap(a => pairs.filter(b => b !== a).map(b => and(a, b))), ...pairs.map(first), ...Object.keys(C).map(chose)],
  });
})();


// ===== Nhiệm vụ "Tủ Đồ Ngăn Nắp" (phanloai) — bảng hàng và cột: đặt đồ vào ô giao, tìm món đúng hai điều kiện, món "không phải", đoán cách xếp, tìm món sai ô, đếm trong bảng =====
(function () {
  const X = G.XK, K = X.K, N = G.NUM, any = (a, n) => G.shuffle(a).slice(0, n), one = a => any(a, 1)[0];
  G.learn.SKILLS['toan.phanloai'] = 'Phân loại theo hai điều kiện';
  // Ba tính chất của mỗi món: t loại đồ, k màu (mỗi màu có hoạ tiết riêng, không chỉ dựa vào màu), z cỡ
  const T = {
    ao: { t: 'áo', d: 'M34 14L8 30L18 50L28 45V88H72V45L82 50L92 30L66 14Q50 28 34 14Z', m: [[42, 42], [60, 42], [42, 59], [60, 59], [42, 76], [60, 76]] },
    quan: { t: 'quần', d: 'M24 10H76L84 90H58L50 40L42 90H16Z', m: [[37, 25], [63, 25], [32, 48], [68, 48], [29, 72], [71, 72]] },
    mu: { t: 'mũ', d: 'M14 64Q14 18 50 18Q86 18 86 64H98V78H4V64Z', m: [[50, 32], [33, 41], [67, 41], [27, 58], [50, 54], [73, 58]] },
  }, TS = Object.keys(T), CO = ['do', 'vang', 'duong'], ZS = ['to', 'nho'];
  const mark = { do: (x, y) => `<path d="M${x - 7} ${y}H${x + 7}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`, vang: (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${K}"/>`, duong: (x, y) => `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>` };
  const ln = `stroke="${K}" stroke-width="5" stroke-linejoin="round"`, svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const draw = i => svg(`<g transform="${i.z === 'nho' ? 'translate(24 44) scale(.52)' : ''}"><path d="${T[i.t].d}" fill="${X.COL[i.k].h}" ${ln}/>${T[i.t].m.map(p => mark[i.k](...p)).join('')}</g>`);
  const FACE = {
    t: v => svg(`<path d="${T[v].d}" fill="#fff" ${ln}/>`),
    k: v => svg(`<circle cx="50" cy="50" r="42" fill="${X.COL[v].h}" ${ln}/>${[[34, 34], [64, 34], [50, 52], [34, 70], [66, 70]].map(p => mark[v](...p)).join('')}`),
    z: v => svg(`<rect x="8" y="8" width="84" height="84" rx="12" fill="none" stroke="#8d80ab" stroke-width="4" stroke-dasharray="9 8"/><rect ${v === 'to' ? 'x="16" y="16" width="68" height="68"' : 'x="36" y="56" width="28" height="28"'} rx="8" fill="#b9b3c9" ${ln}/>`),
  };
  const VAL = { t: TS, k: CO, z: ZS }, zt = { to: 'to', nho: 'nhỏ' }, col = k => X.COL[k].t, id = i => [i.t, i.k, i.z].join('-');
  const rowS = (d, v) => d === 't' ? `Hàng này để ${T[v].t}.` : `Hàng này để đồ ${zt[v]}.`, colS = v => `Cột này để đồ ${col(v)}.`;
  const nameT = i => `Đây là ${T[i.t].t} ${col(i.k)}.`, nameZ = i => `Đây là đồ ${zt[i.z]}, ${col(i.k)}.`;
  const bothT = (t, k) => `Con tìm hết món vừa là ${T[t].t}, vừa ${col(k)}.`, bothZ = (z, k) => `Con tìm hết món vừa ${zt[z]}, vừa ${col(k)}.`;
  const what = (d, v) => d === 't' ? `là ${T[v].t}` : col(v), notS = (d, v) => `Con tìm hết món không phải ${d === 't' ? T[v].t : col(v)}.`, butS = (t, k) => `Con tìm hết ${T[t].t} không phải ${col(k)}.`;
  const isnt = (d, v) => `Món này không phải ${d === 't' ? T[v].t : col(v)}.`, howS = (d, v) => `Có mấy món ${what(d, v)}?`, howN = k => `Có mấy món không phải ${col(k)}?`, tot = n => `Có tất cả ${N[n]} món.`;
  const SAME = { k: ['Giống màu.', 'Chúng không giống màu.'], t: ['Giống loại đồ.', 'Chúng không cùng loại đồ.'], z: ['Giống cỡ to nhỏ.', 'Chúng không giống cỡ.'] };
  const P = {
    put: 'Con xếp đồ vào đúng ô nhé.', two: 'Mỗi ô phải đúng cả hàng, đúng cả cột.', why: 'Con biết vì nó đúng cả hàng, đúng cả cột.', gap: 'Ô trống cần món nào?', no: 'Món này không vào ô đó được.', rav: 'Tủ này mất nhãn. Ô trống cần món nào?', row: 'Con xem hàng ngang này.', colu: 'Con xem cột dọc này.',
    same: 'Các món đang sáng giống nhau ở điểm nào?', bug: 'Có một món nằm sai ô. Con tìm nhé.', fine: 'Món này nằm đúng ô rồi.', home: 'Món này phải về ô kia.', cnt: 'Con đếm các món đang sáng nhé.', yes: 'Đúng hết rồi! Con xem kỹ quá!', end: 'Tủ đồ ngăn nắp quá! Con xếp đồ giỏi thật!',
  };
  const CSS = X.CSS + `
.PL-w{display:flex;gap:34px;align-items:center;justify-content:center;margin-right:40px}
.PL-g{display:grid;gap:8px;background:#c98a4b;border:6px solid ${K};border-radius:28px;padding:12px;box-shadow:0 9px 0 ${K};flex:none}
.PL-g>div{border-radius:18px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;transition:background .2s,transform .2s,box-shadow .2s}
.PL-h{background:#ffe9c7;border:4px dashed #7a4d20}.PL-h svg{width:70px;height:70px;display:block}
.PL-c{background:#fffaf0;border:4px solid ${K};position:relative}.PL-c.over{background:#fff1a8}.PL-c.PL-hl{background:#fff1a8;box-shadow:0 0 0 7px #ffd23f}
.K3-root .PL-g .Q-lit{transform:scale(1.04)}
.PL-low .PL-i{width:78px;height:78px}
.PL-q{font-size:70px;font-weight:900;color:#c4552d}
.PL-i{width:100px;height:100px;position:relative;z-index:3;border-radius:20px}.PL-i svg,.PL-s svg{width:100%;height:100%;display:block;pointer-events:none}
.PL-i.PL-sel{background:#ffe680;box-shadow:0 0 0 6px #ffb020}.PL-s{width:58px;height:58px;border-radius:12px}
.PL-tray{display:grid;grid-template-columns:repeat(2,116px);grid-auto-rows:112px;gap:8px;flex:none}.PL-tray>div{display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.55);border-radius:22px}
.PL-shelf{display:grid;gap:14px 16px;background:#c98a4b;border:6px solid ${K};border-radius:28px;padding:18px;box-shadow:0 9px 0 ${K};margin-right:40px}
.PL-shelf button{width:134px;height:134px;border-radius:22px;border:4px solid ${K};background:#fffaf0;padding:10px}.PL-shelf svg{width:100%;height:100%;display:block}
.K3-root .PL-g .g-locked,.K3-root .PL-shelf .g-locked{opacity:1;filter:none}
.PL-c.K3-tap.bad{background:#ffd0da}
.PL-3{display:flex;gap:2px}.PL-3 svg{width:58px;height:58px;display:block}.K3-card.pic .PL-3+span{font-size:30px}
.PL-fly{animation:K3-swap .5s ease-out}
.q_phanloai3 .Q-lit{border-radius:18px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d6f0e4"/><g fill="#c1e4d4">${[60, 220, 380, 540, 700, 860, 1020, 1180].map(x => `<rect x="${x}" y="0" width="40" height="670"/>`).join('')}</g><path d="M0 670H1280V800H0Z" fill="#e0a76b"/><path d="M0 670H1280M0 735H1280" stroke="${K}" stroke-width="4"/><g stroke="${K}" stroke-width="5"><path d="M40 330H200" stroke-width="10" stroke-linecap="round"/><path d="M120 330V306Q120 292 134 292" fill="none"/><path d="M120 330L70 366H170Z" fill="none" stroke-linejoin="round"/></g></svg>`;

  // bảng: rd 't' | 'z' là hàng, cột luôn là màu; tính chất thứ ba giữ nguyên cho cả bảng
  const spec = (rd, nr, nc) => ({ rd, R: any(VAL[rd], nr), C: any(CO, nc), rest: rd === 't' ? { z: 'to' } : { t: one(TS) } });
  const at = (s, r, k) => ({ ...s.rest, [s.rd]: s.R[r], k: s.C[k] });
  const every = s => s.R.flatMap((_, r) => s.C.map((_, k) => [r, k]));
  // hai món sai: cùng hàng khác cột, cùng cột khác hàng
  const near = (s, r, k) => [at(s, r, one(s.C.map((_, i) => i).filter(i => i !== k))), at(s, one(s.R.map((_, i) => i).filter(i => i !== r)), k)];
  const shelfOf = (test, yes, no) => { const all = TS.flatMap(t => CO.flatMap(k => ZS.map(z => ({ t, k, z })))); return G.shuffle([...any(all.filter(test), yes), ...no(all.filter(i => !test(i)))]); };

  function rounds(c, lv) {
    const grid = (s, bare, cw = 132, ch = 120) => {
      const el = G.el('div', 'PL-g' + (ch < 100 ? ' PL-low' : '')), rows = [], cols = [], cells = [];
      el.style.gridTemplateColumns = (bare ? '' : '96px ') + `repeat(${s.C.length},${cw}px)`; el.style.gridTemplateRows = (bare ? '' : '84px ') + `repeat(${s.R.length},${ch}px)`;
      if (!bare) { el.append(G.el('div')); s.C.forEach(k => { const h = G.el('div', 'PL-h', FACE.k(k)); cols.push(h); el.append(h); }); }
      s.R.forEach((v, r) => { if (!bare) { const h = G.el('div', 'PL-h', FACE[s.rd](v)); rows.push(h); el.append(h); } cells.push(s.C.map((_, k) => { const e = G.el('div', 'PL-c'); e._r = r; e._k = k; el.append(e); return e; })); });
      return { el, rows, cols, cells, flat: cells.flat(), row: r => c.lit(rows[r], rowS(s.rd, s.R[r])), col: k => c.lit(cols[k], colS(s.C[k])) };
    };
    const wrap = (...e) => { const w = G.el('div', 'PL-w'); w.append(...e); return w; }, item = i => G.el('div', 'PL-i', draw(i)), name = (s, i) => s.rd === 't' ? nameT(i) : nameZ(i), tag = s => `${s.rd === 't' ? 'loại' : 'cỡ'} và màu`;

    // xếp đồ vào ô giao của hàng và cột
    const keo = (rd, nr, nc, n) => () => {
      const s = spec(rd, nr, nc), put = any(every(s), n), g = grid(s), tray = G.el('div', 'PL-tray'); let sel = null;
      const its = put.map(([r, k]) => { const i = at(s, r, k), e = item(i), home = G.el('div'); e._i = i; e._r = r; e._k = k; e._home = home; home.append(e); tray.append(home); return e; });
      const cell = e => e.parentNode._r != null ? e.parentNode : null, good = e => { const p = cell(e); return p && p._r === e._r && p._k === e._k; };
      const pick = e => { if (sel) sel.classList.remove('PL-sel'); sel = sel === e ? null : e; if (sel) sel.classList.add('PL-sel'); };
      const go = (e, p) => { const old = p.firstChild; if (old && old !== e) old._home.append(old); p.append(e); e.classList.remove('PL-sel'); if (sel === e) sel = null; };
      return c.make({
        key: `xep-${rd}-${nr}x${nc}`, label: `Xếp ${n} món vào bảng: ${tag(s)}`,
        build(host, api) {
          const w = wrap(tray, g.el); w.style.marginBottom = '44px'; host.append(w);
          its.forEach(e => { api.drag(e, { targets: () => g.flat, drop: t => { if (t) go(e, t); }, tap: () => pick(e) }); e.addEventListener('click', v => v.stopPropagation()); });
          g.flat.forEach(p => p.addEventListener('click', () => { if (sel && G.Q._make && G.Q._make.open && !G.Q._make.guided) { G.sfx('pop'); go(sel, p); } }));
        },
        ready: () => its.every(cell), check: () => its.find(e => !good(e)) || true,
        reset() { if (sel) pick(sel); its.forEach(e => { if (!good(e)) e._home.append(e); }); },
        async solve(fast) { for (const e of its) if (!good(e)) { go(e, g.cells[e._r][e._k]); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        wrong() { its.forEach(e => go(e, g.cells[e._r][e._k])); const e = its[0], p = g.flat.find(q => !q.firstChild); if (p) go(e, p); else { const o = its[1], a = cell(e), b = cell(o); b.append(e); a.append(o); } },
        ask: async r => { if (!r && lv === 1) { await g.row(0); await g.col(0); } else await c.say(P.two); await c.say(P.put); },
        explain: async e => { const p = cell(e); await c.lit(e, name(s, e._i)); if (p._r !== e._r) await g.row(p._r); if (p._k !== e._k) await g.col(p._k); await c.say(P.no); }, brief: () => c.say(P.two), after: () => c.say(P.why),
      });
    };
    // ô trống cần món nào (bare: tủ mất nhãn, bé tự tìm ra cách xếp)
    const trong = (rd, nr, nc, bare) => () => {
      const s = spec(rd, nr, nc), [r, k] = one(every(s)), ok = at(s, r, k), g = grid(s, bare, bare ? 138 : 132, bare ? 142 : nr > 2 ? 88 : 120), hole = g.cells[r][k];
      every(s).forEach(([a, b]) => { if (a !== r || b !== k) g.cells[a][b].append(item(at(s, a, b))); }); hole.innerHTML = '<b class="PL-q">?</b>';
      const others = () => [g.cells[r].filter(e => e !== hole), g.cells.map(x => x[k]).filter(e => e !== hole)];
      const clue = async () => { if (bare) { const [a, b] = others(); await c.lit(a, P.row); await c.lit(b, P.colu); } else { await g.row(r); await g.col(k); } };
      return c.choice({
        key: `trong-${bare ? 'an-' : ''}${id(ok)}`, label: `Ô trống: ${name(s, ok).slice(7, -1)}${bare ? ' (không có nhãn)' : ''}`, scene: wrap(g.el), options: [ok, ...near(s, r, k)].map((i, n) => ({ i, ok: !n, cls: 'pic', html: `<span class="K3-p">${draw(i)}</span>` })),
        ask: async re => { if (!bare && !re) await clue(); await c.lit(hole, bare ? P.rav : P.gap); }, explain: async o => { await c.say(name(s, o.i)); await clue(); await c.say(P.no); }, brief: clue,
        after: async () => { hole.innerHTML = ''; const e = item(ok); e.classList.add('PL-fly'); hole.append(e); G.sfx('pop'); await c.say(P.why); },
      });
    };
    // tìm trên kệ: vừa … vừa …, không phải …, … nhưng không phải …
    const tim = (key, label, cond, neg, ask, yes, no, cols) => () => {
      const test = i => Object.entries(cond).every(([d, v]) => i[d] === v) && Object.entries(neg).every(([d, v]) => i[d] !== v), list = shelfOf(test, yes, no), box = G.el('div', 'PL-shelf'); box.style.gridTemplateColumns = `repeat(${cols},134px)`;
      const TT = list.map(i => { const el = G.el('button', '', draw(i)); box.append(el); return { el, i, ok: test(i) }; });
      return c.tap({
        key, label, scene: box, targets: TT, reshuffle: () => G.shuffle(TT).forEach(t => box.append(t.el)), ask: () => c.say(ask),
        explain: async t => { await c.lit(t.el, cond.z ? nameZ(t.i) : nameT(t.i)); const bad = Object.entries(cond).find(([d, v]) => d !== 'z' && t.i[d] !== v); if (bad) await c.say(isnt(...bad)); await c.say(ask); }, brief: () => c.say(ask), after: () => c.say(P.yes),
      });
    };
    // món sai: đủ loại sai "chỉ đúng một điều kiện"
    const va = (a, b, n) => l => { const x = any(l.filter(i => i[a[0]] === a[1]), 2), y = any(l.filter(i => i[b[0]] === b[1]), 2), z = any(l.filter(i => !x.includes(i) && !y.includes(i)), n - 4); return [...x, ...y, ...z]; };
    const timT = n => { const t = one(TS), k = one(CO); return tim(`vua-${t}-${k}`, `Vừa là ${T[t].t}, vừa ${col(k)}`, { t, k }, {}, bothT(t, k), 2, va(['t', t], ['k', k], n - 2), n / 2); };
    const timZ = n => { const z = one(ZS), k = one(CO); return tim(`vua-${z}-${k}`, `Vừa ${zt[z]}, vừa ${col(k)}`, { z, k }, {}, bothZ(z, k), 2, va(['z', z], ['k', k], n - 2), n / 2); };
    const timN = (d, yes, n) => { const v = one(VAL[d]); return tim(`khong-${v}`, `Không phải ${d === 't' ? T[v].t : col(v)}`, {}, { [d]: v }, notS(d, v), yes, l => any(l, n - yes), n / 2); };
    const timB = () => { const t = one(TS), k = one(CO); return tim(`tru-${t}-${k}`, `Là ${T[t].t} nhưng không phải ${col(k)}`, { t }, { k }, butS(t, k), 3, l => [...l.filter(i => i.t === t), ...any(l.filter(i => i.t !== t && i.k === k), 1), ...any(l.filter(i => i.t !== t && i.k !== k), 2)], 4); };
    // đếm trong bảng, mỗi ô có một đến hai món
    const dem = mode => () => {
      const s = spec('t', 2, 3), g = grid(s, false, 146, 128); let n;
      const num = s.R.map(() => s.C.map(() => 0)); do { every(s).forEach(([r, k]) => { num[r][k] = one([1, 1, 2, 2, 3]); }); n = num.flat().reduce((a, b) => a + b); } while (n > 11 || n < 9);
      every(s).forEach(([r, k]) => { for (let j = 0; j < num[r][k]; j++) g.cells[r][k].append(G.el('div', 'PL-s', draw(at(s, r, k)))); });
      const i = one((mode === 'row' ? s.R : s.C).map((_, x) => x)), inn = g.flat.filter(e => mode === 'row' ? e._r === i : mode === 'col' ? e._k === i : e._k !== i), sum = l => l.reduce((a, e) => a + num[e._r][e._k], 0), ok = sum(inn), v = (mode === 'row' ? s.R : s.C)[i];
      const bads = [...new Set([mode === 'not' ? n - ok : num[0][0], ok + 1, ok - 1, ok + 2])].filter(x => x > 0 && x !== ok).slice(0, 2), q = mode === 'not' ? howN(v) : howS(mode === 'row' ? 't' : 'k', v);
      const light = async text => { inn.forEach(e => e.classList.add('PL-hl')); await c.say(text); inn.forEach(e => e.classList.remove('PL-hl')); };
      return c.choice({
        key: `dem-${mode}-${v}`, label: `Đếm trong bảng: ${q}`, scene: wrap(g.el), options: [ok, ...bads].map(x => ({ x, ok: x === ok, cls: 'num', html: x })), ask: () => c.say(q),
        explain: async () => { if (mode === 'row') await g.row(i); else await g.col(i); if (mode === 'not') await c.say(q); await light(P.cnt); }, brief: () => light(P.cnt),
        after: async () => { inn.forEach(e => e.classList.add('PL-hl')); for (const e of inn.flatMap(x => [...x.children])) { e.classList.add('Q-lit'); G.sfx('pop'); await c.nap(260); } await c.say(tot(ok)); },
      });
    };
    // tủ mất nhãn: một cột (hoặc hàng) đang sáng giống nhau ở điểm nào; hai tính chất kia luôn khác nhau
    const doan = d => () => {
      const vert = Math.random() < .5, [a, b] = G.shuffle(['t', 'k', 'z'].filter(x => x !== d)), two = VAL[d].length === 2 ? VAL[d] : any(VAL[d], 2), A = any(VAL[a], 3), B = any(VAL[b], 3);
      // mỗi nhóm có 3 món, cùng giá trị ở d; a và b thay đổi trong nhóm
      const g0 = two.map((v, r) => [0, 1, 2].map(j => ({ [d]: v, [a]: A[(j + r) % A.length], [b]: B[(j + r + 1) % B.length] })));
      const s = vert ? { R: [0, 1, 2], C: [0, 1] } : { R: [0, 1], C: [0, 1, 2] }, g = grid(s, true, vert ? 170 : 138, vert ? 112 : 142), get = (r, k) => vert ? g0[k][r] : g0[r][k];
      g.flat.forEach(e => e.append(item(get(e._r, e._k)))); const p = one([0, 1]), hl = g.flat.filter(e => (vert ? e._k : e._r) === p); hl.forEach(e => e.classList.add('PL-hl'));
      const pic = { k: CO.map(FACE.k), t: TS.map(FACE.t), z: ZS.map(FACE.z) }, word = { k: 'màu', t: 'loại đồ', z: 'cỡ' };
      return c.choice({
        key: `doan-${d}`, label: `Đoán cách xếp: cùng ${word[d]}`, scene: wrap(g.el), options: [d, ...G.shuffle([a, b])].map(x => ({ x, ok: x === d, cls: 'pic', html: `<span class="PL-3" data-d="${x}">${pic[x].join('')}</span><span>${word[x]}</span>` })),
        ask: async () => { await c.lit(hl, P.same); for (const e of c.main.querySelectorAll('.PL-3')) await c.lit(e.closest('.K3-card'), SAME[e.dataset.d][0]); },
        explain: o => c.lit(hl, SAME[o.x][1]), brief: () => c.lit(hl, SAME[d][0]), after: () => c.lit(hl, SAME[d][0]),
      });
    };
    // một món nằm sai ô: ô đúng của nó đang trống
    const nham = rd => () => {
      const s = spec(rd, 2, 3), [r, k] = one(every(s)), w = at(s, r, k), [r2, k2] = one(every(s).filter(([a, b]) => (a === r) !== (b === k))), empty2 = one(every(s).filter(([a, b]) => (a !== r || b !== k) && (a !== r2 || b !== k2))), g = grid(s, false, 140, 142);
      every(s).forEach(([a, b]) => { if ((a === r && b === k) || (a === empty2[0] && b === empty2[1])) return; g.cells[a][b].append(item(a === r2 && b === k2 ? w : at(s, a, b))); });
      return c.tap({
        key: `sai-${rd}-${id(w)}`, label: `Tìm món sai ô: ${tag(s)}`, scene: wrap(g.el), targets: g.flat.filter(e => e.firstChild).map(el => ({ el, ok: el._r === r2 && el._k === k2 })),
        ask: () => c.say(P.bug), explain: async t => { await c.lit(t.el, name(s, at(s, t.el._r, t.el._k))); await g.row(t.el._r); await g.col(t.el._k); await c.say(P.fine); }, brief: () => c.say(P.two),
        after: async () => { const e = g.cells[r2][k2].firstChild; await c.lit(g.cells[r][k], P.home); e.classList.add('PL-fly'); g.cells[r][k].append(e); G.sfx('pop'); await g.row(r); await g.col(k); },
      });
    };
    if (lv === 1) return [keo('t', 2, 2, 3), trong('t', 2, 2), timT(6), keo('z', 2, 2, 4), trong('z', 2, 2)];
    if (lv === 2) return [keo('t', 2, 3, 5), timN('k', 4, 8), dem(one(['row', 'col'])), one([timT, timZ])(8), trong('t', 3, 3), one([() => timN('t', 4, 8), () => keo('z', 2, 3, 5)])()];
    const D = any(['t', 'k', 'z'], 2);
    return [doan(D[0]), nham('t'), trong(one(['t', 'z']), 2, 3, true), dem('not'), timB(), one([() => doan(D[1]), () => nham('z')])()];
  }

  const pairs = (a, b, f) => a.flatMap(x => b.map(y => f(x, y)));
  G.Q.add({
    id: 'phanloai', fresh: true, area: 'toan', skill: 'toan.phanloai', trains: ['toan.bieudo', 'toan.quyluat', 'rb.neu'],
    title: 'Tủ Đồ Ngăn Nắp', icon: '🗄️', who: '🧺',
    story: h => `${h} ơi, tủ quần áo lộn xộn quá! Con xếp giúp nhé!`,
    goals: ['Mình xếp đồ theo hàng và theo cột nhé.', 'Tủ to hơn rồi. Mình xếp tiếp nhé.', 'Thử thách khó đây! Mình đoán cách xếp tủ nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(SAME).flat(), ...TS.map(t => rowS('t', t)), ...ZS.map(z => rowS('z', z)), ...CO.map(colS), ...pairs(TS, CO, (t, k) => nameT({ t, k })), ...pairs(ZS, CO, (z, k) => nameZ({ z, k })), ...pairs(TS, CO, bothT), ...pairs(ZS, CO, bothZ), ...pairs(TS, CO, butS),
      ...TS.flatMap(v => [notS('t', v), isnt('t', v), howS('t', v)]), ...CO.flatMap(v => [notS('k', v), isnt('k', v), howS('k', v), howN(v)]), ...[2, 3, 4, 5, 6, 7, 8, 9].map(tot)])],
  });
})();

